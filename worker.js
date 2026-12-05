// ==========================================================================
// DU Admission Master — Cloudflare Worker (Static Assets + KV Feedback + Telegram)
// ==========================================================================

const DEFAULT_ADMIN_KEY = 'du_admin_2026_master_key';

function getCorsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, x-admin-key, X-Admin-Key, Cache-Control',
    'Access-Control-Max-Age': '86400'
  };
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...getCorsHeaders()
    }
  });
}

async function isAuthorizedAdmin(request, env) {
  const headerKey = (request.headers.get('x-admin-key') || '').trim();
  const expectedKey = (env.ADMIN_SECRET_KEY || DEFAULT_ADMIN_KEY).trim();
  if (headerKey && headerKey === expectedKey) return true;

  const authHeader = (request.headers.get('Authorization') || '').trim();
  if (authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();
    if (token && token === expectedKey) return true;
    if (token && env.FEEDBACK_KV) {
      const sess = await env.FEEDBACK_KV.get(`admin_sess:${token}`, 'json').catch(() => null);
      if (sess && sess.username) return true;
    }
  }
  return false;
}

function toHex(buf) {
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function randomHex(byteLen = 16) {
  const arr = new Uint8Array(byteLen);
  crypto.getRandomValues(arr);
  return toHex(arr);
}

async function hashPasswordWorker(password, salt) {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    enc.encode(String(password || '')),
    { name: 'PBKDF2' },
    false,
    ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: enc.encode(String(salt || '')),
      iterations: 10000,
      hash: 'SHA-256'
    },
    keyMaterial,
    256
  );
  return toHex(bits);
}

async function issueAdminSession(kv, username) {
  const token = `adm_cf_${randomHex(24)}`;
  if (kv) {
    await kv.put(`admin_sess:${token}`, JSON.stringify({
      username: username || 'admin',
      createdAt: new Date().toISOString()
    }), { expirationTtl: 86400 });
  }
  return token;
}

async function listKvUsers(kv) {
  if (!kv) return [];
  const users = [];
  let cursor = undefined;
  do {
    const page = await kv.list({ prefix: 'user:', cursor, limit: 1000 });
    const values = await Promise.all(
      page.keys.map(k => kv.get(k.name, 'json').catch(() => null))
    );
    for (const u of values) {
      if (u && u.username) {
        const { passwordHash, passwordSalt, ...safeUser } = u;
        users.push(safeUser);
      }
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  return users;
}

function escapeTelegramHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function sendTelegramAlert(botToken, chatId, item) {
  if (!botToken || !chatId) {
    return { ok: false, skipped: true, description: 'Telegram not configured' };
  }
  const text = [
    '<b>DU Admission Master — New Feedback / Report</b>',
    '',
    `<b>Category:</b> ${escapeTelegramHtml(item.category || 'General Feedback')}`,
    `<b>Context:</b> ${escapeTelegramHtml(item.contextRef || 'Drawer Menu')}`,
    `<b>User:</b> ${escapeTelegramHtml(item.userName || 'Anonymous')} (${escapeTelegramHtml(item.userPhone || 'N/A')})`,
    `<b>Message:</b>`,
    escapeTelegramHtml(item.message || ''),
    '',
    `<i>ID: ${escapeTelegramHtml(item.id)} • ${escapeTelegramHtml(item.createdAt)}</i>`
  ].join('\n');

  const url = `https://api.telegram.org/bot${encodeURIComponent(botToken)}/sendMessage`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: 'HTML',
      disable_web_page_preview: true
    })
  });
  const data = await res.json().catch(() => ({ ok: false, description: `HTTP ${res.status}` }));
  return data;
}

async function listAllFeedback(kv) {
  if (!kv) return [];
  const items = [];
  let cursor = undefined;
  do {
    const page = await kv.list({ prefix: 'fb:', cursor, limit: 1000 });
    const values = await Promise.all(
      page.keys.map(k => kv.get(k.name, 'json').catch(() => null))
    );
    for (const val of values) {
      if (val && val.id) items.push(val);
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);

  items.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
  return items;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    // Handle CORS preflight for API routes
    if (request.method === 'OPTIONS' && pathname.startsWith('/api/')) {
      return new Response(null, { status: 204, headers: getCorsHeaders() });
    }

    // 0. Admin Portal Auth & Status
    if (pathname === '/api/admin/status' && request.method === 'GET') {
      const creds = env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('admin_credentials', 'json').catch(() => null) : null;
      return jsonResponse({ success: true, configured: Boolean(creds && creds.username && creds.hash) });
    }

    if (pathname === '/api/admin/setup' && request.method === 'POST') {
      const body = await request.json().catch(() => null);
      if (!body || typeof body !== 'object') {
        return jsonResponse({ success: false, message: 'Invalid JSON payload' }, 400);
      }
      const username = String(body.username || 'admin').trim().slice(0, 64);
      const password = String(body.password || '');
      const masterKey = String(body.masterKey || '').trim();
      const expectedKey = (env.ADMIN_SECRET_KEY || DEFAULT_ADMIN_KEY).trim();

      if (!masterKey || masterKey !== expectedKey) {
        return jsonResponse({ success: false, message: 'ভুল মাস্টার এক্সেস কী! সঠিক মাস্টার কী প্রদান করো।' }, 403);
      }
      if (!username || password.length < 4) {
        return jsonResponse({ success: false, message: 'ইউজারনেম ও কমপক্ষে ৪ অক্ষরের পাসওয়ার্ড প্রয়োজন।' }, 400);
      }

      const salt = randomHex(16);
      const hash = await hashPasswordWorker(password, salt);
      if (env.FEEDBACK_KV) {
        await env.FEEDBACK_KV.put('admin_credentials', JSON.stringify({
          username,
          salt,
          hash,
          updatedAt: new Date().toISOString()
        }));
      }
      const adminToken = await issueAdminSession(env.FEEDBACK_KV, username);
      return jsonResponse({ success: true, adminToken, username });
    }

    if (pathname === '/api/admin/login' && request.method === 'POST') {
      const body = await request.json().catch(() => null);
      if (!body || typeof body !== 'object') {
        return jsonResponse({ success: false, message: 'Invalid JSON payload' }, 400);
      }
      const username = String(body.username || '').trim();
      const password = String(body.password || '');
      const adminKey = String(body.adminKey || '').trim();
      const expectedKey = (env.ADMIN_SECRET_KEY || DEFAULT_ADMIN_KEY).trim();

      if (adminKey && adminKey === expectedKey) {
        const adminToken = await issueAdminSession(env.FEEDBACK_KV, username || 'admin');
        return jsonResponse({ success: true, adminToken, username: username || 'admin' });
      }

      const creds = env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('admin_credentials', 'json').catch(() => null) : null;
      if (!creds || !creds.username || !creds.hash || !creds.salt) {
        return jsonResponse({ success: false, message: 'সার্ভারে এখনো অ্যাডমিন পাসওয়ার্ড সেট করা হয়নি! নিচের সেটআপ লিংকে ক্লিক করে নতুন পাসওয়ার্ড সেট করো।' }, 401);
      }
      const checkHash = await hashPasswordWorker(password, creds.salt);
      if (username === creds.username && checkHash === creds.hash) {
        const adminToken = await issueAdminSession(env.FEEDBACK_KV, creds.username);
        return jsonResponse({ success: true, adminToken, username: creds.username });
      }

      return jsonResponse({ success: false, message: 'ভুল ইউজারনেম বা পাসওয়ার্ড! সঠিক তথ্য প্রদান করো।' }, 401);
    }

    if (pathname === '/api/admin/users' && request.method === 'GET') {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const users = await listKvUsers(env.FEEDBACK_KV);
      return jsonResponse({ success: true, users });
    }

    if (pathname === '/api/admin/stats' && request.method === 'GET') {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const users = await listKvUsers(env.FEEDBACK_KV);
      const feedback = await listAllFeedback(env.FEEDBACK_KV);
      const today = new Date().toISOString().slice(0, 10);
      const activeToday = users.filter(u => String(u.lastLogin || u.updatedAt || '').startsWith(today)).length;
      return jsonResponse({
        success: true,
        totalUsers: users.length,
        activeToday,
        totalFeedback: feedback.length,
        openFeedback: feedback.filter(f => f.status !== 'resolved').length
      });
    }

    if (pathname === '/api/admin/user/delete' && (request.method === 'POST' || request.method === 'DELETE')) {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const body = await request.json().catch(() => null);
      const username = String((body && body.username) || '').trim();
      if (!username) {
        return jsonResponse({ success: false, message: 'Username is required' }, 400);
      }
      if (env.FEEDBACK_KV) {
        await env.FEEDBACK_KV.delete(`user:${username}`);
      }
      return jsonResponse({ success: true, deleted: true, username });
    }

    // 1. Public: Submit Feedback / Report
    if (pathname === '/api/feedback' && request.method === 'POST') {
      try {
        const body = await request.json().catch(() => null);
        if (!body || typeof body !== 'object') {
          return jsonResponse({ success: false, message: 'Invalid JSON payload' }, 400);
        }
        const message = String(body.message || '').trim().slice(0, 2000);
        if (!message) {
          return jsonResponse({ success: false, message: 'Please write your complaint, mistake details, or suggestion.' }, 400);
        }

        const item = {
          id: `fb_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          createdAt: new Date().toISOString(),
          userName: String(body.userName || 'Guest Student').trim().slice(0, 100),
          userPhone: String(body.userPhone || 'N/A').trim().slice(0, 30),
          category: String(body.category || 'General Feedback').trim().slice(0, 80),
          contextRef: String(body.contextRef || 'Drawer Menu').trim().slice(0, 200),
          message,
          appVersion: String(body.appVersion || '').trim().slice(0, 30),
          status: 'open'
        };

        if (env.FEEDBACK_KV) {
          await env.FEEDBACK_KV.put(`fb:${item.id}`, JSON.stringify(item));
        }

        let telegramSent = false;
        try {
          const tgCfg = env.FEEDBACK_KV
            ? await env.FEEDBACK_KV.get('telegram_config', 'json')
            : null;
          if (tgCfg && tgCfg.botToken && tgCfg.chatId) {
            const tgRes = await sendTelegramAlert(tgCfg.botToken, tgCfg.chatId, item);
            telegramSent = Boolean(tgRes && tgRes.ok);
          }
        } catch (tgErr) {
          console.error('Telegram send error:', tgErr);
        }

        return jsonResponse({ success: true, feedback: item, telegramSent }, 201);
      } catch (err) {
        return jsonResponse({ success: false, message: err.message || 'Server error' }, 500);
      }
    }

    // 2. Admin: Get All Feedback
    if (pathname === '/api/admin/feedback' && request.method === 'GET') {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const items = await listAllFeedback(env.FEEDBACK_KV);
      return jsonResponse({ success: true, items });
    }

    // 3. Admin: Update (resolve/reopen) or Delete Feedback
    if (pathname === '/api/admin/feedback' && request.method === 'PATCH') {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const body = await request.json().catch(() => null);
      if (!body || !body.id) {
        return jsonResponse({ success: false, message: 'Feedback ID is required' }, 400);
      }
      const key = `fb:${body.id}`;
      if (body.action === 'delete') {
        if (env.FEEDBACK_KV) await env.FEEDBACK_KV.delete(key);
        return jsonResponse({ success: true, deleted: true, id: body.id });
      }
      const existing = env.FEEDBACK_KV ? await env.FEEDBACK_KV.get(key, 'json') : null;
      if (!existing) {
        return jsonResponse({ success: false, message: 'Feedback item not found' }, 404);
      }
      existing.status = body.status === 'resolved' ? 'resolved' : 'open';
      existing.updatedAt = new Date().toISOString();
      if (env.FEEDBACK_KV) {
        await env.FEEDBACK_KV.put(key, JSON.stringify(existing));
      }
      return jsonResponse({ success: true, item: existing });
    }

    // 4. Admin: Get Telegram Config
    if (pathname === '/api/admin/telegram-config' && request.method === 'GET') {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const cfg = env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('telegram_config', 'json') : null;
      return jsonResponse({
        success: true,
        configured: Boolean(cfg && cfg.botToken && cfg.chatId),
        hasBotToken: Boolean(cfg && cfg.botToken),
        botTokenMasked: (cfg && cfg.botToken) ? ('••••' + String(cfg.botToken).slice(-4)) : '',
        chatId: (cfg && cfg.chatId) || '',
        updatedAt: (cfg && cfg.updatedAt) || null
      });
    }

    // 5. Admin: Save / Test Telegram Config
    if (pathname === '/api/admin/telegram-config' && request.method === 'POST') {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const body = await request.json().catch(() => null);
      if (!body) {
        return jsonResponse({ success: false, message: 'Invalid JSON' }, 400);
      }

      let botToken = String(body.botToken || '').trim();
      let chatId = String(body.chatId || '').trim();

      if ((!botToken || !chatId) && env.FEEDBACK_KV) {
        const existing = await env.FEEDBACK_KV.get('telegram_config', 'json');
        if (existing) {
          if (!botToken) botToken = existing.botToken || '';
          if (!chatId) chatId = existing.chatId || '';
        }
      }

      if (botToken && chatId && env.FEEDBACK_KV) {
        await env.FEEDBACK_KV.put('telegram_config', JSON.stringify({
          botToken,
          chatId,
          updatedAt: new Date().toISOString()
        }));
      }

      let testResult = null;
      if (body.test) {
        if (!botToken || !chatId) {
          return jsonResponse({ success: false, message: 'Bot Token and Chat ID are required to test Telegram.' }, 400);
        }
        testResult = await sendTelegramAlert(botToken, chatId, {
          id: 'test_' + Date.now(),
          createdAt: new Date().toISOString(),
          userName: 'Admin Portal Test',
          userPhone: 'System',
          category: 'Connection Test',
          contextRef: 'Admin Portal -> Telegram Alerts',
          message: 'Telegram alert integration is working properly!'
        });
        if (!testResult || !testResult.ok) {
          return jsonResponse({
            success: false,
            message: (testResult && testResult.description) || 'Telegram API rejected the request',
            testResult
          }, 400);
        }
      }

      return jsonResponse({
        success: true,
        configured: Boolean(botToken && chatId),
        testResult
      });
    }

    // 6. Serve Static Assets for all non-API requests
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }
    return new Response('Not Found', { status: 404 });
  }
};
