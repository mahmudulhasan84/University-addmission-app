const assert = require('assert');
const fs = require('fs');
const path = require('path');
const http = require('http');

const rootDir = path.resolve(__dirname);
const { server, serverDB } = require('./server.js');

const PORT = 4911;

function req(method, urlPath, body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const opts = {
      hostname: '127.0.0.1',
      port: PORT,
      path: urlPath,
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers
      }
    };
    if (data) opts.headers['Content-Length'] = Buffer.byteLength(data);
    const r = http.request(opts, res => {
      let raw = '';
      res.on('data', c => raw += c);
      res.on('end', () => {
        let json = null;
        try { json = JSON.parse(raw); } catch (e) {}
        resolve({ status: res.statusCode, headers: res.headers, body: json, raw });
      });
    });
    r.on('error', reject);
    if (data) r.write(data);
    r.end();
  });
}

async function run() {
  let passed = 0;
  let failed = 0;
  async function test(name, fn) {
    try {
      await fn();
      console.log(`  ✅ [PASS] ${name}`);
      passed++;
    } catch (e) {
      console.error(`  ❌ [FAIL] ${name}: ${e.message}`);
      failed++;
    }
  }

  await new Promise(resolve => server.listen(PORT, '127.0.0.1', resolve));
  console.log(`\n🧪 Testing all 10 new features on http://127.0.0.1:${PORT}\n`);

  // Item 9: Hardcoded master key removed everywhere
  await test('9. Hardcoded master key du_admin_2026_master_key completely removed', async () => {
    for (const f of ['worker.js', 'server.js', 'admin_portal.html', 'build_dist.js']) {
      const txt = fs.readFileSync(path.join(rootDir, f), 'utf8');
      assert.strictEqual(txt.includes('du_admin_2026_master_key'), false, `${f} still contains du_admin_2026_master_key`);
    }
    const r = await req('POST', '/api/admin/login', { adminKey: 'du_admin_2026_master_key' });
    assert.strictEqual(r.status, 401);
  });

  // Setup & Login admin
  serverDB.adminConfig = null;
  let adminToken = '';
  await test('Admin PBKDF2 setup & login works without master key', async () => {
    const s = await req('POST', '/api/admin/setup', { username: 'hameem_admin', password: 'StrongPassword#2026' });
    assert.strictEqual(s.status, 200);
    assert.ok(s.body.adminToken);
    const l = await req('POST', '/api/admin/login', { username: 'hameem_admin', password: 'StrongPassword#2026' });
    assert.strictEqual(l.status, 200);
    adminToken = l.body.adminToken;
  });

  const admHdr = () => ({ Authorization: `Bearer ${adminToken}` });

  // Item 1: #themeBtn UI fix
  await test('1. Admin #themeBtn UI has clear text label and Crimson/Dark/Light themes', () => {
    const html = fs.readFileSync(path.join(rootDir, 'admin_portal.html'), 'utf8');
    assert.ok(html.includes('id="themeBtn"'), 'themeBtn missing');
    assert.ok(html.includes('Theme: Crimson'), 'Theme: Crimson label missing');
    assert.ok(html.includes('[data-theme="light"]'), 'light theme CSS missing');
    assert.ok(html.includes('updateThemeButton'), 'updateThemeButton helper missing');
  });

  // Item 2: Dynamic CMS
  await test('2. Dynamic CMS Add, Edit, Get, Delete (/api/admin/cms + /api/cms)', async () => {
    const addRes = await req('POST', '/api/admin/cms', {
      type: 'questions',
      item: { id: 'cms_q_test_1', subject: 'bangla', year: '2024-2025', type: 'mcq', question: 'Test CMS Q?', options: ['A', 'B', 'C', 'D'], answer: 0 }
    }, admHdr());
    assert.strictEqual(addRes.status, 200);
    assert.strictEqual(addRes.body.success, true);

    const pubRes = await req('GET', '/api/cms');
    assert.strictEqual(pubRes.status, 200);
    assert.ok(pubRes.body.cms.questions.some(q => q.id === 'cms_q_test_1'));

    const delRes = await req('DELETE', '/api/admin/cms', { type: 'questions', id: 'cms_q_test_1' }, admHdr());
    assert.strictEqual(delRes.status, 200);
    assert.strictEqual(delRes.body.cms.questions.some(q => q.id === 'cms_q_test_1'), false);
  });

  // Item 3: Notice Board & Bell icon
  await test('3. Notice Board CRUD & Bell icon in index.html', async () => {
    const pub = await req('POST', '/api/admin/notices', { title: 'DU Exam Notice', body: 'Exam starts at 10 AM', priority: 'urgent' }, admHdr());
    assert.strictEqual(pub.status, 201);
    const noticeId = pub.body.notice.id;

    const list = await req('GET', '/api/notices');
    assert.strictEqual(list.status, 200);
    assert.ok(list.body.notices.some(n => n.id === noticeId));

    const del = await req('DELETE', '/api/admin/notices', { id: noticeId }, admHdr());
    assert.strictEqual(del.status, 200);

    const idxHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
    assert.ok(idxHtml.includes('id="noticeBellBtn"'), 'noticeBellBtn missing in index.html');
    assert.ok(idxHtml.includes('id="noticeBoardModal"'), 'noticeBoardModal missing in index.html');
  });

  // Item 4: Visual Analytics Charts
  await test('4. Visual Analytics Charts in admin_portal.html & /api/admin/stats', async () => {
    const stats = await req('GET', '/api/admin/stats', null, admHdr());
    assert.strictEqual(stats.status, 200);
    assert.ok(stats.body.passFailStats, 'passFailStats missing');
    assert.ok(Array.isArray(stats.body.dailySeries), 'dailySeries missing');
    const html = fs.readFileSync(path.join(rootDir, 'admin_portal.html'), 'utf8');
    assert.ok(html.includes('id="chartDailyUsers"'));
    assert.ok(html.includes('id="chartExamAccuracy"'));
    assert.ok(html.includes('id="chartProviderBreakdown"'));
  });

  // Item 5: Backup, Restore & Audit Logs
  await test('5. Database Backup, Restore & Audit Logs', async () => {
    const bkp = await req('GET', '/api/admin/backup', null, admHdr());
    assert.strictEqual(bkp.status, 200);
    assert.strictEqual(bkp.body.backup.schema, 'du-admission-master-backup-v1');

    const rst = await req('POST', '/api/admin/restore', { backup: bkp.body.backup }, admHdr());
    assert.strictEqual(rst.status, 200);
    assert.strictEqual(rst.body.success, true);

    const aud = await req('GET', '/api/admin/audit-logs', null, admHdr());
    assert.strictEqual(aud.status, 200);
    assert.ok(aud.body.logs.some(l => l.action === 'DB_BACKUP_EXPORT'));
    assert.ok(aud.body.logs.some(l => l.action === 'DB_RESTORE'));
  });

  // Item 6: OAuth Settings (No hardcoded dummy IDs)
  await test('6. OAuth Settings API & zero hardcoded dummy IDs in client', async () => {
    const appJs = fs.readFileSync(path.join(rootDir, 'js', 'app.js'), 'utf8');
    const idxHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
    assert.strictEqual(appJs.includes('712834918234-admissiondu.apps.googleusercontent.com'), false);
    assert.strictEqual(idxHtml.includes('1092837465928374'), false);

    const save = await req('POST', '/api/admin/oauth-config', { googleClientId: 'real-g-id.apps.googleusercontent.com', facebookAppId: '9988776655' }, admHdr());
    assert.strictEqual(save.status, 200);
    const pub = await req('GET', '/api/oauth-config');
    assert.strictEqual(pub.status, 200);
    assert.strictEqual(pub.body.googleClientId, 'real-g-id.apps.googleusercontent.com');
    assert.strictEqual(pub.body.facebookAppId, '9988776655');
  });

  // Item 7: Forgot Password / Account Recovery (6-Digit OTP)
  let studentToken = '';
  const stuUsername = `rec_stu_${Date.now()}`;
  await test('7. Student & Admin Forgot Password / 6-digit OTP Recovery', async () => {
    const reg = await req('POST', '/api/register', { username: stuUsername, password: 'oldPass123', displayName: 'Recovery Student' });
    assert.strictEqual(reg.status, 201);
    studentToken = reg.body.token;

    const reqOtp = await req('POST', '/api/recovery/request', { accountType: 'student', identifier: stuUsername });
    assert.strictEqual(reqOtp.status, 200);
    assert.strictEqual(reqOtp.body.otp, undefined, 'OTP must not be leaked in public response');

    const admReqs = await req('GET', '/api/admin/recovery-requests', null, admHdr());
    assert.strictEqual(admReqs.status, 200);
    const found = admReqs.body.requests.find(r => r.username === stuUsername);
    assert.ok(found && /^\d{6}$/.test(found.otp), 'Admin portal must see 6-digit OTP');

    const reset = await req('POST', '/api/recovery/verify-reset', {
      accountType: 'student',
      identifier: stuUsername,
      otp: found.otp,
      newPassword: 'newPass456'
    });
    assert.strictEqual(reset.status, 200);

    const loginNew = await req('POST', '/api/login', { username: stuUsername, password: 'newPass456' });
    assert.strictEqual(loginNew.status, 200);
    studentToken = loginNew.body.token;
  });

  // Item 8: Session & Device Management
  await test('8. Session & Device Management (Student & Admin)', async () => {
    const login2 = await req('POST', '/api/login', { username: stuUsername, password: 'newPass456' }, { 'User-Agent': 'Mozilla/5.0 (Android 14) Chrome/120' });
    assert.strictEqual(login2.status, 200);

    const sessRes = await req('GET', '/api/sessions', null, { Authorization: `Bearer ${login2.body.token}` });
    assert.strictEqual(sessRes.status, 200);
    assert.ok(sessRes.body.sessions.length >= 2, 'Should track multiple student sessions');

    const revAll = await req('POST', '/api/sessions/revoke-all', {}, { Authorization: `Bearer ${login2.body.token}` });
    assert.strictEqual(revAll.status, 200);

    const sessAfter = await req('GET', '/api/sessions', null, { Authorization: `Bearer ${login2.body.token}` });
    assert.strictEqual(sessAfter.body.sessions.length, 1);

    const admSess = await req('GET', '/api/admin/sessions', null, admHdr());
    assert.strictEqual(admSess.status, 200);
    assert.ok(admSess.body.sessions.length >= 1);
  });

  // Item 10: Brute-Force Lockout & Rate Limiting (429 + Retry-After)
  await test('10. Brute-force lockout returns 429 Too Many Requests with Retry-After', async () => {
    let lockedRes = null;
    for (let i = 0; i < 7; i++) {
      lockedRes = await req('POST', '/api/admin/login', { username: 'hameem_admin', password: 'WrongPassword!' });
      if (lockedRes.status === 429) break;
    }
    assert.ok(lockedRes && lockedRes.status === 429, `Expected 429, got ${lockedRes && lockedRes.status}`);
    assert.ok(lockedRes.headers['retry-after'], 'Retry-After header missing');
  });

  server.close();
  console.log(`\n📊 NEW 10 FEATURES TEST RESULTS: ${passed} PASSED, ${failed} FAILED\n`);
  if (failed > 0) process.exit(1);
}

run().catch(e => {
  console.error(e);
  process.exit(1);
});
