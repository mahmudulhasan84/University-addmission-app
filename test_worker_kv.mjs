import assert from 'node:assert';
import worker from './worker.js';

function createMockKV() {
  const store = new Map();
  return {
    _store: store,
    async get(key, type) {
      if (!store.has(key)) return null;
      const val = store.get(key);
      if (type === 'json') {
        try { return JSON.parse(val); } catch { return null; }
      }
      return val;
    },
    async put(key, value) {
      store.set(key, typeof value === 'string' ? value : JSON.stringify(value));
    },
    async delete(key) {
      store.delete(key);
    },
    async list({ prefix = '', limit = 1000 } = {}) {
      const keys = [];
      for (const k of store.keys()) {
        if (!prefix || k.startsWith(prefix)) keys.push({ name: k });
        if (keys.length >= limit) break;
      }
      return { keys, list_complete: true, cursor: undefined };
    }
  };
}

async function callWorker(env, method, path, body = null, headers = {}, ip = '1.2.3.4') {
  const reqHeaders = new Headers({
    'CF-Connecting-IP': ip,
    'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) Chrome/125.0.0.0 Safari/537.36',
    ...headers
  });
  const init = { method, headers: reqHeaders };
  if (body !== null) {
    reqHeaders.set('Content-Type', 'application/json');
    init.body = JSON.stringify(body);
  }
  const req = new Request(`https://du.mahmod.workers.dev${path}`, init);
  const res = await worker.fetch(req, env);
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch {}
  return { status: res.status, headers: res.headers, json, text };
}

async function main() {
  const kv = createMockKV();
  const env = { FEEDBACK_KV: kv };
  let passed = 0;

  async function test(name, fn) {
    await fn();
    passed++;
    console.log(`  ✅ [PASS] ${name}`);
  }

  console.log('\n🧪 Testing worker.js directly against KV mock...\n');

  await test('1. Master key du_admin_2026_master_key rejected (401) & initial status unconfigured', async () => {
    const st = await callWorker(env, 'GET', '/api/admin/status');
    assert.strictEqual(st.status, 200);
    assert.strictEqual(st.json.configured, false);

    const r = await callWorker(env, 'POST', '/api/admin/login', { adminKey: 'du_admin_2026_master_key' });
    assert.strictEqual(r.status, 401);
  });

  let adminToken = '';
  await test('2. Admin PBKDF2 setup & login + lockout 429 with Retry-After', async () => {
    const setup = await callWorker(env, 'POST', '/api/admin/setup', { username: 'superadmin', password: 'StrongPassword123' });
    assert.strictEqual(setup.status, 200);
    assert.ok(setup.json.adminToken);
    adminToken = setup.json.adminToken;

    // 5 failed attempts from IP 9.9.9.9
    for (let i = 0; i < 5; i++) {
      const fail = await callWorker(env, 'POST', '/api/admin/login', { username: 'superadmin', password: 'wrong' }, {}, '9.9.9.9');
      assert.strictEqual(fail.status, 401);
    }
    const locked = await callWorker(env, 'POST', '/api/admin/login', { username: 'superadmin', password: 'StrongPassword123' }, {}, '9.9.9.9');
    assert.strictEqual(locked.status, 429);
    assert.ok(locked.headers.get('Retry-After'));

    // Fresh IP succeeds
    const ok = await callWorker(env, 'POST', '/api/admin/login', { username: 'superadmin', password: 'StrongPassword123' }, {}, '10.10.10.10');
    assert.strictEqual(ok.status, 200);
    assert.ok(ok.json.adminToken);
    adminToken = ok.json.adminToken;
  });

  let studentToken = '';
  await test('3. Student register, login, and password recovery + re-login with NEW password', async () => {
    const reg = await callWorker(env, 'POST', '/api/register', { username: 'worker_stu', password: 'oldpass123', displayName: 'Worker Student' });
    assert.strictEqual(reg.status, 201);
    studentToken = reg.json.token;

    const reqOtp = await callWorker(env, 'POST', '/api/recovery/request', { accountType: 'student', identifier: 'worker_stu' });
    assert.strictEqual(reqOtp.status, 200);

    const pending = await callWorker(env, 'GET', '/api/admin/recovery-requests', null, { Authorization: `Bearer ${adminToken}` });
    assert.strictEqual(pending.status, 200);
    const rec = pending.json.requests.find(r => r.username === 'worker_stu');
    assert.ok(rec && /^\d{6}$/.test(rec.otp));

    const reset = await callWorker(env, 'POST', '/api/recovery/verify-reset', {
      accountType: 'student',
      identifier: 'worker_stu',
      otp: rec.otp,
      newPassword: 'newpass456'
    });
    assert.strictEqual(reset.status, 200);
    assert.strictEqual(reset.json.success, true);

    // Crucial: login with NEW password must succeed (verifies user.salt vs user.passwordSalt)
    const loginNew = await callWorker(env, 'POST', '/api/login', { username: 'worker_stu', password: 'newpass456' });
    assert.strictEqual(loginNew.status, 200, `Login after reset failed: ${loginNew.text}`);
    assert.ok(loginNew.json.token);
    studentToken = loginNew.json.token;
  });

  await test('4. Admin change-password (requires previous password) & Gmail-only recovery', async () => {
    const badChange = await callWorker(env, 'POST', '/api/admin/change-password', {
      currentPassword: 'WrongPreviousPassword',
      newPassword: 'AnotherPass999'
    }, { Authorization: `Bearer ${adminToken}` });
    assert.strictEqual(badChange.status, 403);

    const okChange = await callWorker(env, 'POST', '/api/admin/change-password', {
      currentPassword: 'StrongPassword123',
      newPassword: 'StrongPass456!',
      recoveryEmail: 'mahmudulhasan18484@gmail.com'
    }, { Authorization: `Bearer ${adminToken}` });
    assert.strictEqual(okChange.status, 200);
    assert.ok(okChange.json.adminToken);
    adminToken = okChange.json.adminToken;

    const emailSave = await callWorker(env, 'POST', '/api/admin/email-config', {
      currentPassword: 'StrongPass456!',
      recoveryEmail: 'mahmudulhasan18484@gmail.com',
      appsScriptUrl: 'https://script.google.com/macros/s/mock-test/exec'
    }, { Authorization: `Bearer ${adminToken}` });
    assert.strictEqual(emailSave.status, 200);

    const badGmailReq = await callWorker(env, 'POST', '/api/recovery/request', { accountType: 'admin', identifier: 'attacker@gmail.com' });
    assert.strictEqual(badGmailReq.status, 403);

    let sentPayload = null;
    const origFetch = globalThis.fetch;
    globalThis.fetch = async (url, opts) => {
      sentPayload = JSON.parse(opts.body);
      return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    };
    try {
      const reqOtp = await callWorker(env, 'POST', '/api/recovery/request', { accountType: 'admin', identifier: 'mahmudulhasan18484@gmail.com' });
      assert.strictEqual(reqOtp.status, 200);
      assert.strictEqual(sentPayload.to, 'mahmudulhasan18484@gmail.com');
    } finally {
      globalThis.fetch = origFetch;
    }

    const rec = await kv.get('recovery:admin:superadmin', 'json');
    assert.ok(rec && /^\d{6}$/.test(rec.otp));

    const reset = await callWorker(env, 'POST', '/api/recovery/verify-reset', {
      accountType: 'admin',
      identifier: 'mahmudulhasan18484@gmail.com',
      otp: rec.otp,
      newPassword: 'NewAdminPass999'
    });
    assert.strictEqual(reset.status, 200);

    // Old adminToken must be revoked after recovery reset
    const oldCheck = await callWorker(env, 'GET', '/api/admin/users', null, { Authorization: `Bearer ${adminToken}` });
    assert.strictEqual(oldCheck.status, 401);

    const loginNew = await callWorker(env, 'POST', '/api/admin/login', { username: 'superadmin', password: 'NewAdminPass999' }, {}, '10.10.10.11');
    assert.strictEqual(loginNew.status, 200);
    adminToken = loginNew.json.adminToken;
  });

  await test('5. CMS CRUD (/api/admin/cms + /api/cms)', async () => {
    const addQ = await callWorker(env, 'POST', '/api/admin/cms', {
      type: 'questions',
      item: { subject: 'bangla', year: '2024-2025', type: 'mcq', question: 'CMS Test Q?', options: ['A', 'B', 'C', 'D'], answer: 1 }
    }, { Authorization: `Bearer ${adminToken}` });
    assert.strictEqual(addQ.status, 200);
    const qId = addQ.json.item.id;

    const pub = await callWorker(env, 'GET', '/api/cms');
    assert.strictEqual(pub.status, 200);
    assert.ok(pub.json.cms.questions.some(q => q.id === qId));

    const del = await callWorker(env, 'DELETE', '/api/admin/cms', { type: 'questions', id: qId }, { Authorization: `Bearer ${adminToken}` });
    assert.strictEqual(del.status, 200);
    assert.strictEqual(del.json.cms.questions.some(q => q.id === qId), false);
  });

  await test('6. Notice Board CRUD (/api/admin/notices + /api/notices)', async () => {
    const addN = await callWorker(env, 'POST', '/api/admin/notices', { title: 'Test Notice', body: 'Exam soon', priority: 'urgent' }, { Authorization: `Bearer ${adminToken}` });
    assert.strictEqual(addN.status, 201);
    const nId = addN.json.notice.id;

    const pub = await callWorker(env, 'GET', '/api/notices');
    assert.strictEqual(pub.status, 200);
    assert.ok(pub.json.notices.some(n => n.id === nId));

    const del = await callWorker(env, 'DELETE', '/api/admin/notices', { id: nId }, { Authorization: `Bearer ${adminToken}` });
    assert.strictEqual(del.status, 200);
    assert.strictEqual(del.json.notices.some(n => n.id === nId), false);
  });

  await test('7. OAuth Settings (/api/admin/oauth-config + /api/oauth-config)', async () => {
    const save = await callWorker(env, 'POST', '/api/admin/oauth-config', { googleClientId: 'g-123.apps.googleusercontent.com', facebookAppId: '987654321' }, { Authorization: `Bearer ${adminToken}` });
    assert.strictEqual(save.status, 200);
    const pub = await callWorker(env, 'GET', '/api/oauth-config');
    assert.strictEqual(pub.status, 200);
    assert.strictEqual(pub.json.googleClientId, 'g-123.apps.googleusercontent.com');
    assert.strictEqual(pub.json.facebookAppId, '987654321');
  });

  await test('8. Student & Admin Session Management + Revoke', async () => {
    const s2 = await callWorker(env, 'POST', '/api/login', { username: 'worker_stu', password: 'newpass456' }, { 'User-Agent': 'iPhone Safari' });
    assert.strictEqual(s2.status, 200);
    const list = await callWorker(env, 'GET', '/api/sessions', null, { Authorization: `Bearer ${studentToken}` });
    assert.strictEqual(list.status, 200);
    assert.ok(list.json.sessions.length >= 2);
    const other = list.json.sessions.find(s => !s.isCurrent);
    assert.ok(other);
    const rev = await callWorker(env, 'POST', '/api/sessions/revoke', { sessionId: other.sessionId }, { Authorization: `Bearer ${studentToken}` });
    assert.strictEqual(rev.status, 200);
    const afterRev = await callWorker(env, 'GET', '/api/sessions', null, { Authorization: `Bearer ${s2.json.token}` });
    assert.strictEqual(afterRev.status, 401);

    const admList = await callWorker(env, 'GET', '/api/admin/sessions', null, { Authorization: `Bearer ${adminToken}` });
    assert.strictEqual(admList.status, 200);
    assert.ok(admList.json.sessions.length >= 1);
  });

  await test('9. Backup, Restore, Audit Logs & Stats', async () => {
    const bkp = await callWorker(env, 'GET', '/api/admin/backup', null, { Authorization: `Bearer ${adminToken}` });
    assert.strictEqual(bkp.status, 200);
    assert.strictEqual(bkp.json.backup.schema, 'du-admission-master-backup-v1');

    const rst = await callWorker(env, 'POST', '/api/admin/restore', { backup: bkp.json.backup }, { Authorization: `Bearer ${adminToken}` });
    assert.strictEqual(rst.status, 200);
    assert.ok(rst.json.restoredUsers >= 1);

    const logs = await callWorker(env, 'GET', '/api/admin/audit-logs', null, { Authorization: `Bearer ${adminToken}` });
    assert.strictEqual(logs.status, 200);
    assert.ok(logs.json.logs.some(l => l.action === 'DB_RESTORE'));

    const stats = await callWorker(env, 'GET', '/api/admin/stats', null, { Authorization: `Bearer ${adminToken}` });
    assert.strictEqual(stats.status, 200);
    assert.ok(Array.isArray(stats.json.dailySeries) && stats.json.dailySeries.length === 7);
    assert.ok(stats.json.passFailStats);
  });

  await test('10. Feedback Rate Limiting returns 429 with Retry-After', async () => {
    for (let i = 0; i < 10; i++) {
      const ok = await callWorker(env, 'POST', '/api/feedback', { message: `fb ${i}` }, {}, '5.6.7.8');
      assert.strictEqual(ok.status, 201);
    }
    const limited = await callWorker(env, 'POST', '/api/feedback', { message: 'fb 11' }, {}, '5.6.7.8');
    assert.strictEqual(limited.status, 429);
    assert.ok(limited.headers.get('Retry-After'));
  });

  console.log(`\n📊 WORKER KV TEST RESULTS: ${passed} PASSED, 0 FAILED\n`);
}

main().catch(err => {
  console.error('❌ WORKER KV TEST FAILED:', err);
  process.exit(1);
});
