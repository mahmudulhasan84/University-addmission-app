// ==========================================================================
// DU Admission Master — Cloudflare Worker (Static Assets + KV Database + Telegram)
// ==========================================================================

const LOCKED_ADMIN_GMAIL = 'mahmudulhasan18484@gmail.com';

function getCorsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, x-admin-key, X-Admin-Key, Cache-Control',
    'Access-Control-Max-Age': '86400'
  };
}

function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...getCorsHeaders(),
      ...extraHeaders
    }
  });
}

function getClientIp(request) {
  return (
    request.headers.get('CF-Connecting-IP') ||
    request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ||
    'unknown'
  );
}

function getDeviceSummary(request) {
  const ua = (request.headers.get('User-Agent') || 'Unknown Device').slice(0, 180);
  let label = 'Web Browser';
  if (/Android/i.test(ua)) label = 'Android Device';
  else if (/iPhone|iPad|iPod/i.test(ua)) label = 'iOS Device';
  else if (/Windows/i.test(ua)) label = 'Windows PC';
  else if (/Macintosh|Mac OS/i.test(ua)) label = 'Mac';
  else if (/Linux/i.test(ua)) label = 'Linux PC';
  if (/Edg\//i.test(ua)) label += ' (Edge)';
  else if (/Chrome\//i.test(ua)) label += ' (Chrome)';
  else if (/Firefox\//i.test(ua)) label += ' (Firefox)';
  else if (/Safari\//i.test(ua)) label += ' (Safari)';
  return { ua, label };
}

async function checkRateLimitKV(env, bucket, ip, maxRequests, windowSeconds) {
  if (!env.FEEDBACK_KV) return { allowed: true, retryAfter: 0 };
  const nowSec = Math.floor(Date.now() / 1000);
  const windowId = Math.floor(nowSec / windowSeconds);
  const kvKey = `rl:${bucket}:${ip}:${windowId}`;
  const current = parseInt((await env.FEEDBACK_KV.get(kvKey).catch(() => null)) || '0', 10) || 0;
  if (current >= maxRequests) {
    const retryAfter = Math.max(1, (windowId + 1) * windowSeconds - nowSec);
    return { allowed: false, retryAfter };
  }
  await env.FEEDBACK_KV.put(kvKey, String(current + 1), { expirationTtl: Math.max(60, windowSeconds + 30) }).catch(() => {});
  return { allowed: true, retryAfter: 0 };
}

async function isLockedOutKV(env, key) {
  if (!env.FEEDBACK_KV) return { locked: false, retryAfter: 0 };
  const rec = await env.FEEDBACK_KV.get(`lock:${key}`, 'json').catch(() => null);
  if (!rec || !rec.lockedUntil) return { locked: false, retryAfter: 0 };
  const now = Date.now();
  if (now < rec.lockedUntil) {
    return { locked: true, retryAfter: Math.ceil((rec.lockedUntil - now) / 1000) };
  }
  return { locked: false, retryAfter: 0 };
}

async function recordAuthFailureKV(env, key, maxAttempts = 5, lockSeconds = 900) {
  if (!env.FEEDBACK_KV) return;
  const kvKey = `fail:${key}`;
  const rec = (await env.FEEDBACK_KV.get(kvKey, 'json').catch(() => null)) || { count: 0 };
  rec.count = (rec.count || 0) + 1;
  if (rec.count >= maxAttempts) {
    await env.FEEDBACK_KV.put(`lock:${key}`, JSON.stringify({
      lockedUntil: Date.now() + lockSeconds * 1000
    }), { expirationTtl: Math.max(60, lockSeconds + 30) }).catch(() => {});
    await env.FEEDBACK_KV.delete(kvKey).catch(() => {});
  } else {
    await env.FEEDBACK_KV.put(kvKey, JSON.stringify(rec), { expirationTtl: 900 }).catch(() => {});
  }
}

async function clearAuthFailureKV(env, key) {
  if (!env.FEEDBACK_KV) return;
  await env.FEEDBACK_KV.delete(`fail:${key}`).catch(() => {});
  await env.FEEDBACK_KV.delete(`lock:${key}`).catch(() => {});
}

async function addAuditLogKV(env, actor, action, target, details = '') {
  if (!env.FEEDBACK_KV) return;
  const logs = (await env.FEEDBACK_KV.get('audit_logs', 'json').catch(() => null)) || [];
  logs.unshift({
    id: `aud_${Date.now()}_${randomHex(3)}`,
    timestamp: new Date().toISOString(),
    actor: String(actor || 'admin').slice(0, 64),
    action: String(action || '').slice(0, 80),
    target: String(target || '').slice(0, 120),
    details: String(details || '').slice(0, 240)
  });
  if (logs.length > 250) logs.length = 250;
  await env.FEEDBACK_KV.put('audit_logs', JSON.stringify(logs)).catch(() => {});
}

async function isAuthorizedAdmin(request, env) {
  const envKey = String(env.ADMIN_SECRET_KEY || '').trim();
  const headerKey = (request.headers.get('x-admin-key') || '').trim();
  if (envKey && headerKey && headerKey === envKey) return true;

  const authHeader = (request.headers.get('Authorization') || '').trim();
  if (authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();
    if (envKey && token && token === envKey) return true;
    if (token && env.FEEDBACK_KV) {
      const sess = await env.FEEDBACK_KV.get(`admin_sess:${token}`, 'json').catch(() => null);
      if (sess && sess.username) return true;
    }
  }
  return false;
}

async function getAdminSessionInfo(request, env) {
  const authHeader = (request.headers.get('Authorization') || '').trim();
  if (authHeader.startsWith('Bearer ') && env.FEEDBACK_KV) {
    const token = authHeader.slice(7).trim();
    if (token) {
      const sess = await env.FEEDBACK_KV.get(`admin_sess:${token}`, 'json').catch(() => null);
      if (sess && sess.username) return { token, ...sess };
    }
  }
  return null;
}

function toHex(buf) {
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function randomHex(byteLen = 16) {
  const arr = new Uint8Array(byteLen);
  crypto.getRandomValues(arr);
  return toHex(arr);
}

function constantTimeEqual(a, b) {
  const s1 = String(a || '');
  const s2 = String(b || '');
  if (s1.length !== s2.length) return false;
  let diff = 0;
  for (let i = 0; i < s1.length; i++) {
    diff |= s1.charCodeAt(i) ^ s2.charCodeAt(i);
  }
  return diff === 0;
}

async function hashPasswordWorker(password, salt, iterations = 100000) {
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
      iterations: Number(iterations) || 100000,
      hash: 'SHA-256'
    },
    keyMaterial,
    256
  );
  return toHex(bits);
}

async function revokeAllAdminSessions(kv) {
  if (!kv) return;
  let cursor = undefined;
  do {
    const page = await kv.list({ prefix: 'admin_sess:', cursor, limit: 1000 });
    await Promise.all(page.keys.map(k => kv.delete(k.name).catch(() => {})));
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
}

function maskEmailAddress(email) {
  const s = String(email || '').trim();
  const at = s.indexOf('@');
  if (at <= 1) return s ? '***' + s.slice(at) : '';
  return s[0] + '***' + s.slice(at - 1);
}

async function sendAdminRecoveryEmail(env, toEmail, subject, htmlBody, textBody) {
  const cfg = (env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('admin_email_config', 'json').catch(() => null) : null) || {};
  const webhookUrl = String(env.EMAIL_WEBHOOK_URL || cfg.appsScriptUrl || '').trim();
  const resendKey = String(env.RESEND_API_KEY || cfg.resendApiKey || '').trim();
  const fromEmail = String(env.RESEND_FROM_EMAIL || cfg.fromEmail || 'onboarding@resend.dev').trim();

  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ to: toEmail, subject, html: htmlBody, text: textBody })
      });
      const rawText = await res.text().catch(() => '');
      let data = null;
      try { data = JSON.parse(rawText); } catch (e) {}
      if (res.ok && data && data.ok === true) {
        return { ok: true, provider: 'apps_script' };
      }
      const isHtml = /<html|<!doctype/i.test(rawText);
      const titleMatch = rawText.match(/<title[^>]*>([^<]+)<\/title>/i);
      const htmlTitle = titleMatch ? titleMatch[1].trim() : '';
      const plainBody = rawText.replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 180);
      const hint = isHtml
        ? `Apps Script error (${htmlTitle || 'HTML'}): ${plainBody}`
        : ((data && data.error) || `Apps Script HTTP ${res.status}: ${rawText.slice(0, 120)}`);
      return { ok: false, error: hint };
    } catch (err) {
      return { ok: false, error: err.message || 'Apps Script request failed' };
    }
  }

  if (resendKey) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${resendKey}`
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          subject,
          html: htmlBody,
          text: textBody
        })
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data && data.id) {
        return { ok: true, provider: 'resend', id: data.id };
      }
      return { ok: false, error: (data && data.message) || `Resend HTTP ${res.status}` };
    } catch (err) {
      return { ok: false, error: err.message || 'Resend request failed' };
    }
  }

  return { ok: false, notConfigured: true, error: 'Gmail delivery is not configured (Apps Script URL or Resend API Key required).' };
}

async function issueAdminSession(kv, username, request = null) {
  const token = `adm_cf_${randomHex(24)}`;
  const sessionId = `asid_${randomHex(8)}`;
  const dev = request ? getDeviceSummary(request) : { ua: 'Unknown', label: 'Web Browser' };
  const ip = request ? getClientIp(request) : 'unknown';
  const nowIso = new Date().toISOString();
  if (kv) {
    await kv.put(`admin_sess:${token}`, JSON.stringify({
      sessionId,
      username: username || 'admin',
      device: dev.label,
      userAgent: dev.ua,
      ip,
      createdAt: nowIso,
      lastActiveAt: nowIso
    }), { expirationTtl: 86400 });

    const list = (await kv.get('admin_sessions_list', 'json').catch(() => null)) || [];
    const filtered = list.filter(s => s && s.expiresAt > Date.now()).slice(0, 29);
    filtered.unshift({
      sessionId,
      token,
      username: username || 'admin',
      device: dev.label,
      userAgent: dev.ua,
      ip,
      createdAt: nowIso,
      lastActiveAt: nowIso,
      expiresAt: Date.now() + 86400 * 1000
    });
    await kv.put('admin_sessions_list', JSON.stringify(filtered)).catch(() => {});
  }
  return token;
}

function createDefaultVault() {
  return {
    pins: { chapters: [], questions: [], concepts: [] },
    bookmarks: [],
    customNotes: {},
    completedDays: [],
    completedQuestions: {},
    examHistory: [],
    stats: {
      totalAnswered: 0,
      totalCorrect: 0,
      totalWrong: 0,
      studyStreak: 1,
      lastStudyDate: new Date().toISOString().split('T')[0]
    },
    settings: {
      theme: 'crimson',
      sortBy: 'pin_priority',
      soundEnabled: true,
      autoSpeech: false,
      negativeMarking: 0.25,
      notificationEnabled: true
    }
  };
}

function ensureUserVault(user) {
  if (!user.vault || typeof user.vault !== 'object') {
    user.vault = createDefaultVault();
  }
  if (!user.vault.pins) user.vault.pins = { chapters: [], questions: [], concepts: [] };
  if (!Array.isArray(user.vault.pins.chapters)) user.vault.pins.chapters = [];
  if (!Array.isArray(user.vault.pins.questions)) user.vault.pins.questions = [];
  if (!Array.isArray(user.vault.pins.concepts)) user.vault.pins.concepts = [];
  if (!Array.isArray(user.vault.bookmarks)) user.vault.bookmarks = [];
  if (!user.vault.customNotes || typeof user.vault.customNotes !== 'object') user.vault.customNotes = {};
  if (!Array.isArray(user.vault.completedDays)) user.vault.completedDays = [];
  if (!user.vault.completedQuestions || typeof user.vault.completedQuestions !== 'object') user.vault.completedQuestions = {};
  if (!Array.isArray(user.vault.examHistory)) user.vault.examHistory = [];
  if (!user.vault.stats || typeof user.vault.stats !== 'object') user.vault.stats = createDefaultVault().stats;
  if (!user.vault.settings || typeof user.vault.settings !== 'object') user.vault.settings = createDefaultVault().settings;
  return user.vault;
}

function computeUserMetrics(u) {
  const vault = u.vault || {};
  const pins = vault.pins || {};
  const stats = vault.stats || {};
  const pinsCount = (pins.chapters || []).length + (pins.questions || []).length + (pins.concepts || []).length;
  const completedDaysCount = (vault.completedDays || []).length;
  const bookmarksCount = (vault.bookmarks || []).length;
  const examsCount = (vault.examHistory || []).length;
  const notesCount = Object.keys(vault.customNotes || {}).length;
  const answered = stats.totalAnswered || 0;
  const correct = stats.totalCorrect || 0;
  const wrong = stats.totalWrong || 0;
  const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;

  return {
    completedDaysCount,
    pinsCount,
    bookmarksCount,
    notesCount,
    examsCount,
    totalAnswered: answered,
    totalCorrect: correct,
    totalWrong: wrong,
    accuracyPercent: accuracy,
    studyStreak: stats.studyStreak || 1
  };
}

async function issueUserToken(kv, username, request = null) {
  const token = `usr_cf_${randomHex(24)}`;
  const sessionId = `usid_${randomHex(8)}`;
  const dev = request ? getDeviceSummary(request) : { ua: 'Unknown', label: 'Web Browser' };
  const ip = request ? getClientIp(request) : 'unknown';
  const nowIso = new Date().toISOString();
  if (kv) {
    await kv.put(`tok:${token}`, JSON.stringify({
      sessionId,
      username,
      device: dev.label,
      userAgent: dev.ua,
      ip,
      createdAt: nowIso,
      lastActiveAt: nowIso
    }), { expirationTtl: 60 * 60 * 24 * 30 }); // 30 days

    const listKey = `user_sessions:${username}`;
    const list = (await kv.get(listKey, 'json').catch(() => null)) || [];
    const filtered = list.filter(s => s && s.expiresAt > Date.now()).slice(0, 19);
    filtered.unshift({
      sessionId,
      token,
      device: dev.label,
      userAgent: dev.ua,
      ip,
      createdAt: nowIso,
      lastActiveAt: nowIso,
      expiresAt: Date.now() + 60 * 60 * 24 * 30 * 1000
    });
    await kv.put(listKey, JSON.stringify(filtered)).catch(() => {});
  }
  return token;
}

function getBearerToken(request) {
  const authHeader = (request.headers.get('Authorization') || '').trim();
  if (!authHeader.startsWith('Bearer ')) return null;
  return authHeader.slice(7).trim() || null;
}

async function getAuthUser(request, env) {
  if (!env.FEEDBACK_KV) return null;
  const authHeader = (request.headers.get('Authorization') || '').trim();
  if (!authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice(7).trim();
  if (!token) return null;
  const tokRec = await env.FEEDBACK_KV.get(`tok:${token}`, 'json').catch(() => null);
  if (!tokRec || !tokRec.username) return null;
  const user = await env.FEEDBACK_KV.get(`user:${tokRec.username}`, 'json').catch(() => null);
  if (!user) return null;
  ensureUserVault(user);
  return user;
}

function sanitizePublicUser(u) {
  return {
    id: u.id,
    username: u.username,
    displayName: u.displayName || u.username,
    authProvider: u.authProvider || 'standard',
    email: u.email || null,
    phone: u.phone || null,
    picture: u.picture || null,
    createdAt: u.createdAt,
    lastLogin: u.lastLogin
  };
}

async function listKvUsersRaw(kv) {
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
        users.push(u);
      }
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  return users;
}

async function listKvUsers(kv) {
  const rawUsers = await listKvUsersRaw(kv);
  const list = rawUsers.map(u => ({
    ...sanitizePublicUser(u),
    metrics: computeUserMetrics(u)
  }));
  list.sort((a, b) => new Date(b.lastLogin || 0).getTime() - new Date(a.lastLogin || 0).getTime());
  return list;
}

function escapeTelegramHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function sendTelegramRawText(botToken, chatId, htmlText) {
  if (!botToken || !chatId) {
    return { ok: false, skipped: true, description: 'Telegram not configured' };
  }
  const url = `https://api.telegram.org/bot${encodeURIComponent(botToken)}/sendMessage`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: htmlText,
      parse_mode: 'HTML',
      disable_web_page_preview: true
    })
  });
  return res.json().catch(() => ({ ok: false, description: `HTTP ${res.status}` }));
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

  return sendTelegramRawText(botToken, chatId, text);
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

function decodeJwtPayload(rawToken) {
  if (!rawToken || typeof rawToken !== 'string' || !rawToken.includes('.')) return null;
  try {
    const parts = rawToken.split('.');
    if (parts.length !== 3) return null;
    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const pad = base64.length % 4;
    const padded = pad ? base64 + '='.repeat(4 - pad) : base64;
    const bin = atob(padded);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const jsonStr = new TextDecoder().decode(bytes);
    return JSON.parse(jsonStr);
  } catch (e) {
    return null;
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    // Handle CORS preflight for API routes
    if (request.method === 'OPTIONS' && pathname.startsWith('/api/')) {
      return new Response(null, { status: 204, headers: getCorsHeaders() });
    }

    // ----------------------------------------------------------------------
    // Rate Limiting & Brute-Force Guard for Sensitive Endpoints
    // ----------------------------------------------------------------------
    if (pathname.startsWith('/api/') && request.method === 'POST') {
      const clientIp = getClientIp(request);
      let rlRule = null;
      if (pathname === '/api/admin/login') rlRule = { bucket: 'adm_login', max: 10, win: 300 };
      else if (pathname === '/api/login') rlRule = { bucket: 'stu_login', max: 15, win: 300 };
      else if (pathname === '/api/register') rlRule = { bucket: 'stu_reg', max: 10, win: 600 };
      else if (pathname.startsWith('/api/auth/')) rlRule = { bucket: 'soc_auth', max: 20, win: 300 };
      else if (pathname.startsWith('/api/recovery/')) rlRule = { bucket: 'recovery', max: 6, win: 600 };
      else if (pathname === '/api/feedback') rlRule = { bucket: 'feedback', max: 10, win: 300 };

      if (rlRule) {
        const rl = await checkRateLimitKV(env, rlRule.bucket, clientIp, rlRule.max, rlRule.win);
        if (!rl.allowed) {
          return jsonResponse(
            {
              success: false,
              message: `Too many requests. Please wait ${rl.retryAfter} seconds and try again.`,
              retryAfter: rl.retryAfter
            },
            429,
            { 'Retry-After': String(rl.retryAfter) }
          );
        }
      }
    }

    // ----------------------------------------------------------------------
    // A. Public Status & Version
    // ----------------------------------------------------------------------
    if (pathname === '/api/version' && request.method === 'GET') {
      return jsonResponse({
        success: true,
        version: '3.0.21',
        appName: 'DU Admission Master'
      });
    }

    if (pathname === '/api/status' && request.method === 'GET') {
      return jsonResponse({
        success: true,
        status: 'online',
        appName: 'DU Admission Master Backend',
        version: '3.5.0',
        serverTime: new Date().toISOString(),
        authProvidersSupported: ['standard', 'google', 'facebook', 'phone_otp']
      });
    }

    // ----------------------------------------------------------------------
    // B. Student Auth: Register, Login, Google, Facebook, Phone
    // ----------------------------------------------------------------------
    if (pathname === '/api/register' && request.method === 'POST') {
      const body = await request.json().catch(() => null);
      if (!body || typeof body !== 'object') {
        return jsonResponse({ success: false, message: 'Invalid JSON payload' }, 400);
      }
      const { username, password, displayName } = body;
      if (!username || typeof username !== 'string' || username.trim().length < 3) {
        return jsonResponse({ success: false, message: 'ব্যবহারকারীর নাম কমপক্ষে ৩ অক্ষরের হতে হবে।' }, 400);
      }
      if (!password || typeof password !== 'string' || password.length < 4) {
        return jsonResponse({ success: false, message: 'পাসওয়ার্ড কমপক্ষে ৪ অক্ষরের হতে হবে।' }, 400);
      }
      if (!env.FEEDBACK_KV) {
        return jsonResponse({ success: false, message: 'Database KV not configured' }, 500);
      }

      const cleanUsername = username.trim().toLowerCase().replace(/[^a-z0-9_.-]/g, '_');
      const existing = await env.FEEDBACK_KV.get(`user:${cleanUsername}`, 'json').catch(() => null);
      if (existing) {
        return jsonResponse({ success: false, message: 'এই নামে ইতিমধ্যে অ্যাকাউন্ট তৈরি করা আছে। লগইন করো।' }, 409);
      }

      const salt = randomHex(16);
      const passwordHash = await hashPasswordWorker(password, salt);
      const newUser = {
        id: 'usr_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
        username: cleanUsername,
        displayName: (displayName && String(displayName).trim()) ? String(displayName).trim().slice(0, 80) : username.trim().slice(0, 80),
        authProvider: 'standard',
        passwordHash,
        salt,
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
        vault: createDefaultVault()
      };

      await env.FEEDBACK_KV.put(`user:${cleanUsername}`, JSON.stringify(newUser));
      const token = await issueUserToken(env.FEEDBACK_KV, cleanUsername, request);

      return jsonResponse({
        success: true,
        message: 'অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে! স্বাগতম।',
        token,
        user: sanitizePublicUser(newUser),
        vault: newUser.vault
      }, 201);
    }

    if (pathname === '/api/login' && request.method === 'POST') {
      const body = await request.json().catch(() => null);
      if (!body || typeof body !== 'object') {
        return jsonResponse({ success: false, message: 'Invalid JSON payload' }, 400);
      }
      const { username, password } = body;
      if (!username || !password) {
        return jsonResponse({ success: false, message: 'ব্যবহারকারীর নাম ও পাসওয়ার্ড প্রদান করো।' }, 400);
      }
      if (!env.FEEDBACK_KV) {
        return jsonResponse({ success: false, message: 'Database KV not configured' }, 500);
      }

      const cleanUsername = String(username).trim().toLowerCase().replace(/[^a-z0-9_.-]/g, '_');
      const user = await env.FEEDBACK_KV.get(`user:${cleanUsername}`, 'json').catch(() => null);
      if (!user) {
        return jsonResponse({ success: false, message: 'ব্যবহারকারীর নাম সঠিক নয়!' }, 401);
      }
      if (user.authProvider !== 'standard' && !user.passwordHash) {
        return jsonResponse({
          success: false,
          message: `এই অ্যাকাউন্টটি ${user.authProvider} দিয়ে তৈরি করা হয়েছে। অনুগ্রহ করে সেই বাটন দিয়ে লগইন করো।`
        }, 400);
      }

      const checkHash = await hashPasswordWorker(password, user.salt || '');
      if (checkHash !== user.passwordHash) {
        return jsonResponse({ success: false, message: 'ভুল পাসওয়ার্ড! আবার চেষ্টা করো।' }, 401);
      }

      user.lastLogin = new Date().toISOString();
      ensureUserVault(user);
      await env.FEEDBACK_KV.put(`user:${cleanUsername}`, JSON.stringify(user));
      const token = await issueUserToken(env.FEEDBACK_KV, cleanUsername, request);

      return jsonResponse({
        success: true,
        message: 'সফলভাবে লগইন হয়েছে!',
        token,
        user: sanitizePublicUser(user),
        vault: user.vault
      });
    }

    if (pathname === '/api/auth/google' && request.method === 'POST') {
      const body = await request.json().catch(() => null);
      if (!body || typeof body !== 'object') {
        return jsonResponse({ success: false, message: 'Invalid JSON payload' }, 400);
      }
      let { email, name, googleId, picture, credential, idToken } = body;
      const parsed = decodeJwtPayload(credential || idToken);
      if (parsed) {
        if (parsed.email) email = parsed.email;
        if (parsed.name) name = parsed.name;
        if (parsed.sub) googleId = parsed.sub;
        if (parsed.picture) picture = parsed.picture;
      }
      if (!email && !googleId) {
        return jsonResponse({ success: false, message: 'Google আইডি বা ইমেইল পাওয়া যায়নি।' }, 400);
      }
      if (!env.FEEDBACK_KV) {
        return jsonResponse({ success: false, message: 'Database KV not configured' }, 500);
      }

      const cleanEmail = String(email || '').trim().toLowerCase();
      const cleanName = String(name || '').trim() || (cleanEmail ? cleanEmail.split('@')[0] : 'Google Student');
      const username = 'google_' + (cleanEmail ? cleanEmail.replace(/[^a-z0-9_]/g, '_') : String(googleId).replace(/[^a-z0-9_]/g, '_'));

      let user = await env.FEEDBACK_KV.get(`user:${username}`, 'json').catch(() => null);
      if (!user) {
        user = {
          id: 'usr_g_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
          username,
          displayName: cleanName.slice(0, 80),
          email: cleanEmail,
          picture: picture || '',
          googleId: googleId || '',
          authProvider: 'google',
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString(),
          vault: createDefaultVault()
        };
      } else {
        user.lastLogin = new Date().toISOString();
        if (cleanName) user.displayName = cleanName.slice(0, 80);
        if (picture) user.picture = picture;
        ensureUserVault(user);
      }

      await env.FEEDBACK_KV.put(`user:${username}`, JSON.stringify(user));
      const token = await issueUserToken(env.FEEDBACK_KV, username, request);

      return jsonResponse({
        success: true,
        message: 'গুগল অ্যাকাউন্ট দিয়ে সফলভাবে লগইন সম্পন্ন হয়েছে!',
        token,
        user: sanitizePublicUser(user),
        vault: user.vault
      });
    }

    if (pathname === '/api/auth/facebook' && request.method === 'POST') {
      const body = await request.json().catch(() => null);
      if (!body || typeof body !== 'object') {
        return jsonResponse({ success: false, message: 'Invalid JSON payload' }, 400);
      }
      const { name, facebookId, email, picture, accessToken } = body;
      if (!facebookId && !email && !accessToken) {
        return jsonResponse({ success: false, message: 'Facebook ক্রেডেনশিয়াল পাওয়া যায়নি।' }, 400);
      }
      if (!env.FEEDBACK_KV) {
        return jsonResponse({ success: false, message: 'Database KV not configured' }, 500);
      }

      const cleanId = String(facebookId || email || (accessToken ? 'token_' + accessToken.slice(-12) : Date.now())).trim().toLowerCase();
      const cleanName = String(name || '').trim() || (email ? String(email).split('@')[0] : 'Facebook Student');
      const username = 'fb_' + cleanId.replace(/[^a-z0-9_]/g, '_');

      let user = await env.FEEDBACK_KV.get(`user:${username}`, 'json').catch(() => null);
      if (!user) {
        user = {
          id: 'usr_fb_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
          username,
          displayName: cleanName.slice(0, 80),
          email: email || '',
          picture: picture || '',
          facebookId: facebookId || '',
          authProvider: 'facebook',
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString(),
          vault: createDefaultVault()
        };
      } else {
        user.lastLogin = new Date().toISOString();
        if (cleanName) user.displayName = cleanName.slice(0, 80);
        if (picture) user.picture = picture;
        ensureUserVault(user);
      }

      await env.FEEDBACK_KV.put(`user:${username}`, JSON.stringify(user));
      const token = await issueUserToken(env.FEEDBACK_KV, username, request);

      return jsonResponse({
        success: true,
        message: 'ফেসবুক দিয়ে সফলভাবে লগইন সম্পন্ন হয়েছে!',
        token,
        user: sanitizePublicUser(user),
        vault: user.vault
      });
    }

    if ((pathname === '/api/auth/phone' || pathname === '/api/auth/phone/login') && request.method === 'POST') {
      const body = await request.json().catch(() => null);
      if (!body || typeof body !== 'object') {
        return jsonResponse({ success: false, message: 'Invalid JSON payload' }, 400);
      }
      const { phone, displayName } = body;
      if (!phone || typeof phone !== 'string') {
        return jsonResponse({ success: false, message: 'মোবাইল নাম্বার প্রদান করো।' }, 400);
      }
      const cleanPhone = phone.replace(/[^0-9]/g, '');
      if (cleanPhone.length < 11) {
        return jsonResponse({ success: false, message: 'সঠিক ১১ ডিজিটের মোবাইল নাম্বার প্রদান করো (যেমন: 017XXXXXXXX)।' }, 400);
      }
      if (!env.FEEDBACK_KV) {
        return jsonResponse({ success: false, message: 'Database KV not configured' }, 500);
      }

      const username = 'phone_' + cleanPhone;
      const cleanName = String(displayName || '').trim() || ('Student ' + cleanPhone.slice(-4));

      let user = await env.FEEDBACK_KV.get(`user:${username}`, 'json').catch(() => null);
      if (!user) {
        user = {
          id: 'usr_ph_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
          username,
          displayName: cleanName.slice(0, 80),
          phone: cleanPhone,
          authProvider: 'phone',
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString(),
          vault: createDefaultVault()
        };
      } else {
        user.lastLogin = new Date().toISOString();
        if (displayName && String(displayName).trim()) {
          user.displayName = String(displayName).trim().slice(0, 80);
        }
        ensureUserVault(user);
      }

      await env.FEEDBACK_KV.put(`user:${username}`, JSON.stringify(user));
      const token = await issueUserToken(env.FEEDBACK_KV, username, request);

      return jsonResponse({
        success: true,
        message: 'মোবাইল নাম্বার দিয়ে সফলভাবে লগইন সম্পন্ন হয়েছে!',
        token,
        user: sanitizePublicUser(user),
        vault: user.vault
      });
    }

    // ----------------------------------------------------------------------
    // C. Authenticated Student Vault & Sync Endpoints
    // ----------------------------------------------------------------------
    if (pathname === '/api/profile' && request.method === 'GET') {
      const user = await getAuthUser(request, env);
      if (!user) return jsonResponse({ success: false, message: 'অননুমোদিত অ্যাক্সেস!' }, 401);
      return jsonResponse({
        success: true,
        user: sanitizePublicUser(user),
        vault: user.vault
      });
    }

    if (pathname === '/api/pins' && request.method === 'GET') {
      const user = await getAuthUser(request, env);
      if (!user) return jsonResponse({ success: false, message: 'অননুমোদিত অ্যাক্সেস!' }, 401);
      return jsonResponse({ success: true, pins: user.vault.pins });
    }

    if (pathname === '/api/pins/toggle' && request.method === 'POST') {
      const user = await getAuthUser(request, env);
      if (!user) return jsonResponse({ success: false, message: 'অননুমোদিত অ্যাক্সেস!' }, 401);
      const body = await request.json().catch(() => null);
      if (!body || !body.type || !body.id || !['chapters', 'questions', 'concepts'].includes(body.type)) {
        return jsonResponse({ success: false, message: 'সঠিক পিন টাইপ ও আইডি প্রদান করো।' }, 400);
      }
      const list = user.vault.pins[body.type] || [];
      const existingIdx = list.findIndex(p => (typeof p === 'string' ? p === body.id : p.id === body.id));
      let isPinned = false;
      if (existingIdx > -1) {
        list.splice(existingIdx, 1);
      } else {
        list.push({
          id: body.id,
          title: body.title || body.id,
          meta: body.meta || {},
          pinnedAt: new Date().toISOString()
        });
        isPinned = true;
      }
      user.vault.pins[body.type] = list;
      await env.FEEDBACK_KV.put(`user:${user.username}`, JSON.stringify(user));
      return jsonResponse({
        success: true,
        isPinned,
        pins: user.vault.pins,
        message: isPinned ? 'আইটেমটি সফলভাবে পিন করা হয়েছে!' : 'আইটেমটি পিন থেকে সরানো হয়েছে।'
      });
    }

    if (pathname === '/api/notes' && request.method === 'GET') {
      const user = await getAuthUser(request, env);
      if (!user) return jsonResponse({ success: false, message: 'অননুমোদিত অ্যাক্সেস!' }, 401);
      return jsonResponse({ success: true, notes: user.vault.customNotes });
    }

    if (pathname === '/api/notes' && request.method === 'POST') {
      const user = await getAuthUser(request, env);
      if (!user) return jsonResponse({ success: false, message: 'অননুমোদিত অ্যাক্সেস!' }, 401);
      const body = await request.json().catch(() => null);
      if (!body || !body.qId) {
        return jsonResponse({ success: false, message: 'প্রশ্ন আইডি প্রদান করো।' }, 400);
      }
      if (!body.note || String(body.note).trim() === '') {
        delete user.vault.customNotes[body.qId];
      } else {
        user.vault.customNotes[body.qId] = String(body.note).trim();
      }
      await env.FEEDBACK_KV.put(`user:${user.username}`, JSON.stringify(user));
      return jsonResponse({ success: true, notes: user.vault.customNotes });
    }

    if (pathname === '/api/settings' && request.method === 'GET') {
      const user = await getAuthUser(request, env);
      if (!user) return jsonResponse({ success: false, message: 'অননুমোদিত অ্যাক্সেস!' }, 401);
      return jsonResponse({ success: true, settings: user.vault.settings });
    }

    if (pathname === '/api/settings' && request.method === 'POST') {
      const user = await getAuthUser(request, env);
      if (!user) return jsonResponse({ success: false, message: 'অননুমোদিত অ্যাক্সেস!' }, 401);
      const body = await request.json().catch(() => null);
      if (body && typeof body === 'object') {
        user.vault.settings = Object.assign(user.vault.settings, body.settings || body);
        await env.FEEDBACK_KV.put(`user:${user.username}`, JSON.stringify(user));
      }
      return jsonResponse({ success: true, settings: user.vault.settings, message: 'সেটিংস আপডেট হয়েছে!' });
    }

    if (pathname === '/api/exam-results' && request.method === 'GET') {
      const user = await getAuthUser(request, env);
      if (!user) return jsonResponse({ success: false, message: 'অননুমোদিত অ্যাক্সেস!' }, 401);
      return jsonResponse({ success: true, examHistory: user.vault.examHistory });
    }

    if (pathname === '/api/exam-results' && request.method === 'POST') {
      const user = await getAuthUser(request, env);
      if (!user) return jsonResponse({ success: false, message: 'অননুমোদিত অ্যাক্সেস!' }, 401);
      const body = await request.json().catch(() => null);
      const result = (body && body.result) || body;
      if (result && typeof result === 'object') {
        user.vault.examHistory.unshift({
          ...result,
          id: result.id || 'exam_' + Date.now(),
          savedAt: new Date().toISOString()
        });
        if (user.vault.examHistory.length > 50) {
          user.vault.examHistory.pop();
        }
        await env.FEEDBACK_KV.put(`user:${user.username}`, JSON.stringify(user));
      }
      return jsonResponse({ success: true, examHistory: user.vault.examHistory });
    }

    if (pathname === '/api/sync' && request.method === 'POST') {
      const user = await getAuthUser(request, env);
      if (!user) return jsonResponse({ success: false, message: 'অননুমোদিত অ্যাক্সেস!' }, 401);
      const body = await request.json().catch(() => null);
      const clientVault = (body && body.vault) || {};

      if (clientVault.pins) {
        ['chapters', 'questions', 'concepts'].forEach(type => {
          const serverList = user.vault.pins[type] || [];
          const clientList = clientVault.pins[type] || [];
          const mergedMap = new Map();
          serverList.forEach(item => {
            const id = typeof item === 'string' ? item : item.id;
            if (id) mergedMap.set(id, typeof item === 'string' ? { id, title: id, pinnedAt: new Date().toISOString() } : item);
          });
          clientList.forEach(item => {
            const id = typeof item === 'string' ? item : item.id;
            if (id && !mergedMap.has(id)) {
              mergedMap.set(id, typeof item === 'string' ? { id, title: id, pinnedAt: new Date().toISOString() } : item);
            }
          });
          user.vault.pins[type] = Array.from(mergedMap.values());
        });
      }

      if (Array.isArray(clientVault.bookmarks)) {
        user.vault.bookmarks = Array.from(new Set([...(user.vault.bookmarks || []), ...clientVault.bookmarks]));
      }

      if (clientVault.customNotes && typeof clientVault.customNotes === 'object') {
        user.vault.customNotes = Object.assign({}, clientVault.customNotes, user.vault.customNotes);
      }

      if (Array.isArray(clientVault.completedDays)) {
        user.vault.completedDays = Array.from(new Set([...(user.vault.completedDays || []), ...clientVault.completedDays]));
      }

      if (clientVault.completedQuestions && typeof clientVault.completedQuestions === 'object') {
        user.vault.completedQuestions = Object.assign({}, clientVault.completedQuestions, user.vault.completedQuestions);
      }

      if (Array.isArray(clientVault.examHistory)) {
        const examMap = new Map();
        (user.vault.examHistory || []).forEach(e => examMap.set(e.id || e.date, e));
        clientVault.examHistory.forEach(e => {
          const key = e.id || e.date;
          if (key && !examMap.has(key)) examMap.set(key, e);
        });
        const mergedHistory = Array.from(examMap.values());
        mergedHistory.sort((a, b) => new Date(b.date || b.savedAt || 0) - new Date(a.date || a.savedAt || 0));
        user.vault.examHistory = mergedHistory.slice(0, 50);
      }

      if (clientVault.stats && typeof clientVault.stats === 'object') {
        user.vault.stats = {
          totalAnswered: Math.max(user.vault.stats.totalAnswered || 0, clientVault.stats.totalAnswered || 0),
          totalCorrect: Math.max(user.vault.stats.totalCorrect || 0, clientVault.stats.totalCorrect || 0),
          totalWrong: Math.max(user.vault.stats.totalWrong || 0, clientVault.stats.totalWrong || 0),
          studyStreak: Math.max(user.vault.stats.studyStreak || 1, clientVault.stats.studyStreak || 1),
          lastStudyDate: user.vault.stats.lastStudyDate || clientVault.stats.lastStudyDate || new Date().toISOString().split('T')[0]
        };
      }

      if (clientVault.settings && typeof clientVault.settings === 'object') {
        user.vault.settings = Object.assign({}, user.vault.settings, clientVault.settings);
      }

      user.lastLogin = new Date().toISOString();
      await env.FEEDBACK_KV.put(`user:${user.username}`, JSON.stringify(user));

      return jsonResponse({
        success: true,
        message: 'সার্ভারের সাথে সম্পূর্ণ সিঙ্ক সম্পন্ন হয়েছে!',
        vault: user.vault
      });
    }

    // ----------------------------------------------------------------------
    // D. Admin Portal Auth & Stats/Users
    // ----------------------------------------------------------------------
    if (pathname === '/api/admin/status' && request.method === 'GET') {
      const creds = env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('admin_credentials', 'json').catch(() => null) : null;
      return jsonResponse({
        success: true,
        configured: Boolean(creds && creds.username && creds.hash),
        hasRecoveryEmail: Boolean((creds && creds.recoveryEmail) || LOCKED_ADMIN_GMAIL)
      });
    }

    if (pathname === '/api/admin/setup' && request.method === 'POST') {
      const body = await request.json().catch(() => null);
      if (!body || typeof body !== 'object') {
        return jsonResponse({ success: false, message: 'Invalid JSON payload' }, 400);
      }
      const existingCreds = env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('admin_credentials', 'json').catch(() => null) : null;
      const isFirstSetup = !(existingCreds && existingCreds.hash);
      const envKey = String(env.ADMIN_SECRET_KEY || '').trim();
      const masterKey = String(body.masterKey || '').trim();
      const currentPassword = String(body.currentPassword || '');

      let currentPwValid = false;
      if (!isFirstSetup && currentPassword && existingCreds && existingCreds.salt && existingCreds.hash) {
        const curHash = await hashPasswordWorker(currentPassword, existingCreds.salt, existingCreds.iterations || 10000);
        currentPwValid = constantTimeEqual(curHash, existingCreds.hash);
      }

      const authorized = isFirstSetup || currentPwValid || (envKey && masterKey && constantTimeEqual(masterKey, envKey));
      if (!authorized) {
        return jsonResponse({
          success: false,
          message: isFirstSetup ? 'Unauthorized setup request.' : 'Current password verification is required to change admin credentials.'
        }, 403);
      }

      const username = String(body.username || (existingCreds && existingCreds.username) || 'admin').trim().slice(0, 64);
      const password = String(body.password || '');
      const requestedEmail = String(body.recoveryEmail || '').trim().toLowerCase();
      if (requestedEmail && requestedEmail !== LOCKED_ADMIN_GMAIL) {
        return jsonResponse({ success: false, message: 'Only the owner\'s locked Gmail address is permitted for admin recovery.' }, 403);
      }
      const recoveryEmail = LOCKED_ADMIN_GMAIL;

      if (!username || password.length < 6) {
        return jsonResponse({ success: false, message: 'Username and a strong password (minimum 6 characters) are required.' }, 400);
      }

      const salt = randomHex(16);
      const iterations = 100000;
      const hash = await hashPasswordWorker(password, salt, iterations);
      if (env.FEEDBACK_KV) {
        if (!isFirstSetup) await revokeAllAdminSessions(env.FEEDBACK_KV);
        await env.FEEDBACK_KV.put('admin_credentials', JSON.stringify({
          username,
          salt,
          hash,
          iterations,
          recoveryEmail,
          updatedAt: new Date().toISOString()
        }));
      }
      const adminToken = await issueAdminSession(env.FEEDBACK_KV, username, request);
      await addAuditLogKV(env, username, isFirstSetup ? 'ADMIN_SETUP' : 'ADMIN_PASSWORD_CHANGE', username, 'Admin credentials configured');
      return jsonResponse({ success: true, adminToken, username, hasRecoveryEmail: Boolean(recoveryEmail) });
    }

    if (pathname === '/api/admin/change-password' && request.method === 'POST') {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const body = await request.json().catch(() => null);
      if (!body || typeof body !== 'object') {
        return jsonResponse({ success: false, message: 'Invalid JSON payload' }, 400);
      }
      const currentPassword = String(body.currentPassword || '');
      const newPassword = String(body.newPassword || '');
      const recoveryEmailRaw = body.recoveryEmail !== undefined ? String(body.recoveryEmail || '').trim().toLowerCase() : undefined;

      const creds = env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('admin_credentials', 'json').catch(() => null) : null;
      if (!creds || !creds.hash || !creds.salt) {
        return jsonResponse({ success: false, message: 'Admin credentials are not configured yet.' }, 400);
      }
      const curHash = await hashPasswordWorker(currentPassword, creds.salt, creds.iterations || 10000);
      if (!currentPassword || !constantTimeEqual(curHash, creds.hash)) {
        return jsonResponse({ success: false, message: 'Current password is incorrect!' }, 403);
      }
      if (newPassword.length < 6) {
        return jsonResponse({ success: false, message: 'New password must be at least 6 characters long.' }, 400);
      }
      if (recoveryEmailRaw && recoveryEmailRaw !== LOCKED_ADMIN_GMAIL) {
        return jsonResponse({ success: false, message: 'Only the owner\'s locked Gmail address is permitted.' }, 403);
      }

      const salt = randomHex(16);
      const iterations = 100000;
      const hash = await hashPasswordWorker(newPassword, salt, iterations);
      const nextEmail = LOCKED_ADMIN_GMAIL;

      if (env.FEEDBACK_KV) {
        await revokeAllAdminSessions(env.FEEDBACK_KV);
        await env.FEEDBACK_KV.put('admin_credentials', JSON.stringify({
          username: creds.username,
          salt,
          hash,
          iterations,
          recoveryEmail: nextEmail,
          updatedAt: new Date().toISOString()
        }));
      }
      const adminToken = await issueAdminSession(env.FEEDBACK_KV, creds.username, request);
      await addAuditLogKV(env, creds.username, 'ADMIN_PASSWORD_CHANGE', creds.username, 'Password updated after verifying previous password');
      return jsonResponse({ success: true, adminToken, username: creds.username, message: 'Admin password updated successfully! All previous sessions were revoked.' });
    }

    if (pathname === '/api/admin/email-config' && request.method === 'GET') {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const creds = env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('admin_credentials', 'json').catch(() => null) : null;
      const cfg = (env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('admin_email_config', 'json').catch(() => null) : null) || {};
      const hasWebhook = Boolean(env.EMAIL_WEBHOOK_URL || cfg.appsScriptUrl);
      const hasResend = Boolean(env.RESEND_API_KEY || cfg.resendApiKey);
      const recEmail = (creds && creds.recoveryEmail) || LOCKED_ADMIN_GMAIL;
      return jsonResponse({
        success: true,
        hasRecoveryEmail: Boolean(recEmail),
        recoveryEmailMasked: maskEmailAddress(recEmail),
        configured: Boolean(recEmail && (hasWebhook || hasResend)),
        hasAppsScriptUrl: hasWebhook,
        hasResendApiKey: hasResend
      });
    }

    if (pathname === '/api/admin/email-config' && request.method === 'POST') {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const body = await request.json().catch(() => null);
      if (!body || typeof body !== 'object') {
        return jsonResponse({ success: false, message: 'Invalid JSON payload' }, 400);
      }
      const creds = env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('admin_credentials', 'json').catch(() => null) : null;
      if (!creds || !creds.hash || !creds.salt) {
        return jsonResponse({ success: false, message: 'Admin credentials not found.' }, 400);
      }
      const currentPassword = String(body.currentPassword || '');
      const curHash = await hashPasswordWorker(currentPassword, creds.salt, creds.iterations || 10000);
      if (!currentPassword || !constantTimeEqual(curHash, creds.hash)) {
        return jsonResponse({ success: false, message: 'Current admin password is required to update Gmail recovery settings.' }, 403);
      }

      const reqEmail = body.recoveryEmail !== undefined ? String(body.recoveryEmail || '').trim().toLowerCase() : LOCKED_ADMIN_GMAIL;
      if (reqEmail && reqEmail !== LOCKED_ADMIN_GMAIL) {
        return jsonResponse({ success: false, message: 'Only the owner\'s locked Gmail address is permitted.' }, 403);
      }
      const nextEmail = LOCKED_ADMIN_GMAIL;

      const existingCfg = (env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('admin_email_config', 'json').catch(() => null) : null) || {};
      const appsScriptUrl = body.appsScriptUrl ? String(body.appsScriptUrl).trim() : (existingCfg.appsScriptUrl || '');
      const resendApiKey = body.resendApiKey ? String(body.resendApiKey).trim() : (existingCfg.resendApiKey || '');

      if (appsScriptUrl && !/^https:\/\/script\.(google|googleusercontent)\.com\//i.test(appsScriptUrl)) {
        return jsonResponse({ success: false, message: 'Apps Script URL must start with https://script.google.com/ or https://script.googleusercontent.com/' }, 400);
      }

      if (env.FEEDBACK_KV) {
        await env.FEEDBACK_KV.put('admin_credentials', JSON.stringify({
          ...creds,
          recoveryEmail: nextEmail,
          updatedAt: new Date().toISOString()
        }));
        await env.FEEDBACK_KV.put('admin_email_config', JSON.stringify({
          appsScriptUrl,
          resendApiKey,
          updatedAt: new Date().toISOString()
        }));
      }

      let testResult = null;
      if (body.test) {
        testResult = await sendAdminRecoveryEmail(
          env,
          nextEmail,
          'DU Admission Master — Admin Gmail Recovery Test',
          '<p>Your Admin Gmail Recovery integration is active and working properly.</p>',
          'Your Admin Gmail Recovery integration is active and working properly.'
        );
        if (!testResult.ok) {
          return jsonResponse({ success: false, message: testResult.error || 'Failed to send test email to Gmail.' }, 400);
        }
      }

      await addAuditLogKV(env, creds.username, 'ADMIN_EMAIL_CONFIG', maskEmailAddress(nextEmail), body.test ? 'Saved & tested Gmail recovery' : 'Saved Gmail recovery settings');
      return jsonResponse({
        success: true,
        hasRecoveryEmail: true,
        recoveryEmailMasked: maskEmailAddress(nextEmail),
        configured: Boolean(appsScriptUrl || resendApiKey || env.EMAIL_WEBHOOK_URL || env.RESEND_API_KEY),
        testResult
      });
    }

    if (pathname === '/api/admin/login' && request.method === 'POST') {
      const clientIp = getClientIp(request);
      const lockCheck = await isLockedOutKV(env, `adm:${clientIp}`);
      if (lockCheck.locked) {
        return jsonResponse(
          { success: false, message: `Too many failed login attempts. Locked for ${lockCheck.retryAfter} seconds.`, retryAfter: lockCheck.retryAfter },
          429,
          { 'Retry-After': String(lockCheck.retryAfter) }
        );
      }

      const body = await request.json().catch(() => null);
      if (!body || typeof body !== 'object') {
        return jsonResponse({ success: false, message: 'Invalid JSON payload' }, 400);
      }
      const username = String(body.username || '').trim();
      const password = String(body.password || '');
      const adminKey = String(body.adminKey || '').trim();
      const envKey = String(env.ADMIN_SECRET_KEY || '').trim();

      if (envKey && adminKey && constantTimeEqual(adminKey, envKey)) {
        await clearAuthFailureKV(env, `adm:${clientIp}`);
        const adminToken = await issueAdminSession(env.FEEDBACK_KV, username || 'admin', request);
        await addAuditLogKV(env, username || 'admin', 'ADMIN_LOGIN', 'Admin Portal', 'Authenticated via environment key');
        return jsonResponse({ success: true, adminToken, username: username || 'admin' });
      }

      const creds = env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('admin_credentials', 'json').catch(() => null) : null;
      if (!creds || !creds.username || !creds.hash || !creds.salt) {
        return jsonResponse({ success: false, message: 'No admin password is configured on the server yet! Click the setup link below to set a new password.' }, 401);
      }
      const iter = creds.iterations || 10000;
      const checkHash = await hashPasswordWorker(password, creds.salt, iter);
      if (username === creds.username && constantTimeEqual(checkHash, creds.hash)) {
        await clearAuthFailureKV(env, `adm:${clientIp}`);
        if (iter < 100000 && env.FEEDBACK_KV) {
          const newSalt = randomHex(16);
          const newHash = await hashPasswordWorker(password, newSalt, 100000);
          await env.FEEDBACK_KV.put('admin_credentials', JSON.stringify({
            ...creds,
            salt: newSalt,
            hash: newHash,
            iterations: 100000,
            updatedAt: new Date().toISOString()
          })).catch(() => {});
        }
        const adminToken = await issueAdminSession(env.FEEDBACK_KV, creds.username, request);
        await addAuditLogKV(env, creds.username, 'ADMIN_LOGIN', 'Admin Portal', `IP: ${clientIp}`);
        return jsonResponse({ success: true, adminToken, username: creds.username });
      }

      await recordAuthFailureKV(env, `adm:${clientIp}`, 5, 900);
      return jsonResponse({ success: false, message: 'Invalid username or password! Please try again.' }, 401);
    }

    if (pathname === '/api/admin/users' && request.method === 'GET') {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const users = await listKvUsers(env.FEEDBACK_KV);
      return jsonResponse({ success: true, totalUsers: users.length, users });
    }

    if (pathname === '/api/admin/stats' && request.method === 'GET') {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const rawUsers = await listKvUsersRaw(env.FEEDBACK_KV);
      const feedback = await listAllFeedback(env.FEEDBACK_KV);
      const today = new Date().toISOString().slice(0, 10);

      let totalAnswered = 0;
      let totalCorrect = 0;
      let totalExams = 0;
      let activeToday = 0;
      let passExams = 0;
      let failExams = 0;
      const providerDistribution = { standard: 0, google: 0, facebook: 0, phone: 0 };
      const dailyMap = {};
      for (let d = 6; d >= 0; d--) {
        const dt = new Date(Date.now() - d * 86400000).toISOString().slice(0, 10);
        dailyMap[dt] = { date: dt, registrations: 0, active: 0 };
      }

      for (const u of rawUsers) {
        const v = u.vault || {};
        const s = v.stats || {};
        totalAnswered += (s.totalAnswered || 0);
        totalCorrect += (s.totalCorrect || 0);
        const exams = v.examHistory || [];
        totalExams += exams.length;
        for (const ex of exams) {
          const pct = ex.total > 0 ? ((ex.score || ex.correct || 0) / ex.total) * 100 : 0;
          if (pct >= 40) passExams++;
          else failExams++;
        }
        const regDay = String(u.createdAt || '').slice(0, 10);
        if (dailyMap[regDay]) dailyMap[regDay].registrations++;
        const actDay = String(u.lastLogin || u.updatedAt || '').slice(0, 10);
        if (dailyMap[actDay]) dailyMap[actDay].active++;
        if (actDay === today) {
          activeToday++;
        }
        const p = u.authProvider || 'standard';
        providerDistribution[p] = (providerDistribution[p] || 0) + 1;
      }

      return jsonResponse({
        success: true,
        totalUsers: rawUsers.length,
        activeToday,
        totalExams,
        totalAnswered,
        totalCorrect,
        overallAccuracy: totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0,
        passFailStats: { passed: passExams, failed: failExams },
        dailySeries: Object.values(dailyMap),
        providerDistribution,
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
        await env.FEEDBACK_KV.delete(`user_sessions:${username}`);
      }
      const sessInfo = await getAdminSessionInfo(request, env);
      await addAuditLogKV(env, sessInfo?.username || 'admin', 'USER_DELETE', username, 'Deleted student account');
      return jsonResponse({ success: true, deleted: true, username });
    }

    // ----------------------------------------------------------------------
    // E. Feedback & Reports + Telegram Alerts
    // ----------------------------------------------------------------------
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

    if (pathname === '/api/admin/feedback' && request.method === 'GET') {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const items = await listAllFeedback(env.FEEDBACK_KV);
      return jsonResponse({ success: true, items });
    }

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
        const sessInfo = await getAdminSessionInfo(request, env);
        await addAuditLogKV(env, sessInfo?.username || 'admin', 'FEEDBACK_DELETE', body.id, 'Deleted feedback item');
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
      const sessInfo = await getAdminSessionInfo(request, env);
      await addAuditLogKV(env, sessInfo?.username || 'admin', 'FEEDBACK_STATUS', body.id, `Marked as ${existing.status}`);
      return jsonResponse({ success: true, item: existing });
    }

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
        const sessInfo = await getAdminSessionInfo(request, env);
        await addAuditLogKV(env, sessInfo?.username || 'admin', 'TELEGRAM_CONFIG_UPDATE', chatId, 'Updated Telegram bot settings');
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

    // ----------------------------------------------------------------------
    // F. Dynamic CMS (Questions, Book Modules, Routine Days, Concept Slides)
    // ----------------------------------------------------------------------
    if (pathname === '/api/cms' && request.method === 'GET') {
      const cms = (env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('cms_data', 'json').catch(() => null) : null) || {
        questions: [],
        books: [],
        routine: [],
        slides: [],
        deletedIds: { questions: [], books: [], routine: [], slides: [] },
        updatedAt: null
      };
      return jsonResponse({ success: true, cms });
    }

    if (pathname === '/api/admin/cms' && request.method === 'GET') {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const cms = (env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('cms_data', 'json').catch(() => null) : null) || {
        questions: [],
        books: [],
        routine: [],
        slides: [],
        deletedIds: { questions: [], books: [], routine: [], slides: [] },
        updatedAt: null
      };
      return jsonResponse({ success: true, cms });
    }

    if (pathname === '/api/admin/cms' && request.method === 'POST') {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const body = await request.json().catch(() => null);
      const validTypes = ['questions', 'books', 'routine', 'slides'];
      if (!body || !validTypes.includes(body.type) || !body.item || typeof body.item !== 'object') {
        return jsonResponse({ success: false, message: 'Valid CMS type and item object are required.' }, 400);
      }
      const cms = (env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('cms_data', 'json').catch(() => null) : null) || {
        questions: [],
        books: [],
        routine: [],
        slides: [],
        deletedIds: { questions: [], books: [], routine: [], slides: [] },
        updatedAt: null
      };
      if (!Array.isArray(cms[body.type])) cms[body.type] = [];
      if (!cms.deletedIds) cms.deletedIds = { questions: [], books: [], routine: [], slides: [] };

      const item = Object.assign({}, body.item);
      if (!item.id) item.id = `cms_${body.type}_${Date.now()}_${randomHex(3)}`;
      item.cmsUpdatedAt = new Date().toISOString();

      const idx = cms[body.type].findIndex(x => String(x.id) === String(item.id));
      if (idx >= 0) cms[body.type][idx] = item;
      else cms[body.type].unshift(item);

      if (Array.isArray(cms.deletedIds[body.type])) {
        cms.deletedIds[body.type] = cms.deletedIds[body.type].filter(d => String(d) !== String(item.id));
      }
      cms.updatedAt = new Date().toISOString();

      if (env.FEEDBACK_KV) {
        await env.FEEDBACK_KV.put('cms_data', JSON.stringify(cms));
      }
      const sessInfo = await getAdminSessionInfo(request, env);
      await addAuditLogKV(env, sessInfo?.username || 'admin', idx >= 0 ? 'CMS_EDIT' : 'CMS_ADD', `${body.type}:${item.id}`, item.title || item.question || item.topic || '');
      return jsonResponse({ success: true, item, cms });
    }

    if (pathname === '/api/admin/cms' && request.method === 'DELETE') {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const body = await request.json().catch(() => null);
      const validTypes = ['questions', 'books', 'routine', 'slides'];
      if (!body || !validTypes.includes(body.type) || !body.id) {
        return jsonResponse({ success: false, message: 'Valid CMS type and id are required.' }, 400);
      }
      const cms = (env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('cms_data', 'json').catch(() => null) : null) || {
        questions: [],
        books: [],
        routine: [],
        slides: [],
        deletedIds: { questions: [], books: [], routine: [], slides: [] },
        updatedAt: null
      };
      if (!cms.deletedIds) cms.deletedIds = { questions: [], books: [], routine: [], slides: [] };
      if (!Array.isArray(cms.deletedIds[body.type])) cms.deletedIds[body.type] = [];

      const beforeLen = (cms[body.type] || []).length;
      cms[body.type] = (cms[body.type] || []).filter(x => String(x.id) !== String(body.id));
      if (cms[body.type].length === beforeLen && !cms.deletedIds[body.type].includes(String(body.id))) {
        cms.deletedIds[body.type].push(String(body.id));
      }
      cms.updatedAt = new Date().toISOString();
      if (env.FEEDBACK_KV) {
        await env.FEEDBACK_KV.put('cms_data', JSON.stringify(cms));
      }
      const sessInfo = await getAdminSessionInfo(request, env);
      await addAuditLogKV(env, sessInfo?.username || 'admin', 'CMS_DELETE', `${body.type}:${body.id}`, 'Removed/hidden CMS item');
      return jsonResponse({ success: true, cms });
    }

    // ----------------------------------------------------------------------
    // G. Notice Board & Push Notifications
    // ----------------------------------------------------------------------
    if (pathname === '/api/notices' && request.method === 'GET') {
      const notices = (env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('notices_list', 'json').catch(() => null) : null) || [];
      return jsonResponse({ success: true, notices });
    }

    if (pathname === '/api/admin/notices' && request.method === 'GET') {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const notices = (env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('notices_list', 'json').catch(() => null) : null) || [];
      return jsonResponse({ success: true, notices });
    }

    if (pathname === '/api/admin/notices' && request.method === 'POST') {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const body = await request.json().catch(() => null);
      const title = String((body && body.title) || '').trim().slice(0, 140);
      const message = String((body && (body.body || body.message)) || '').trim().slice(0, 2000);
      const priority = ['info', 'important', 'urgent'].includes(body && body.priority) ? body.priority : 'info';
      if (!title || !message) {
        return jsonResponse({ success: false, message: 'Notice title and body are required.' }, 400);
      }
      const notices = (env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('notices_list', 'json').catch(() => null) : null) || [];
      const notice = {
        id: `ntc_${Date.now()}_${randomHex(3)}`,
        title,
        body: message,
        priority,
        createdAt: new Date().toISOString()
      };
      notices.unshift(notice);
      if (notices.length > 50) notices.length = 50;
      if (env.FEEDBACK_KV) {
        await env.FEEDBACK_KV.put('notices_list', JSON.stringify(notices));
      }
      const sessInfo = await getAdminSessionInfo(request, env);
      await addAuditLogKV(env, sessInfo?.username || 'admin', 'NOTICE_PUBLISH', notice.id, title);
      return jsonResponse({ success: true, notice, notices }, 201);
    }

    if (pathname === '/api/admin/notices' && request.method === 'DELETE') {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const body = await request.json().catch(() => null);
      const id = String((body && body.id) || '').trim();
      if (!id) return jsonResponse({ success: false, message: 'Notice ID is required.' }, 400);
      let notices = (env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('notices_list', 'json').catch(() => null) : null) || [];
      notices = notices.filter(n => String(n.id) !== id);
      if (env.FEEDBACK_KV) {
        await env.FEEDBACK_KV.put('notices_list', JSON.stringify(notices));
      }
      const sessInfo = await getAdminSessionInfo(request, env);
      await addAuditLogKV(env, sessInfo?.username || 'admin', 'NOTICE_DELETE', id, 'Deleted notice');
      return jsonResponse({ success: true, notices });
    }

    // ----------------------------------------------------------------------
    // H. OAuth Settings (Google Client ID & Facebook App ID)
    // ----------------------------------------------------------------------
    if (pathname === '/api/oauth-config' && request.method === 'GET') {
      const cfg = (env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('oauth_config', 'json').catch(() => null) : null) || {};
      return jsonResponse({
        success: true,
        googleClientId: cfg.googleClientId || '',
        facebookAppId: cfg.facebookAppId || ''
      });
    }

    if (pathname === '/api/admin/oauth-config' && request.method === 'GET') {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const cfg = (env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('oauth_config', 'json').catch(() => null) : null) || {};
      return jsonResponse({
        success: true,
        googleClientId: cfg.googleClientId || '',
        facebookAppId: cfg.facebookAppId || '',
        updatedAt: cfg.updatedAt || null
      });
    }

    if (pathname === '/api/admin/oauth-config' && request.method === 'POST') {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const body = await request.json().catch(() => null);
      if (!body || typeof body !== 'object') {
        return jsonResponse({ success: false, message: 'Invalid JSON payload' }, 400);
      }
      const googleClientId = String(body.googleClientId || '').trim().slice(0, 200);
      const facebookAppId = String(body.facebookAppId || '').trim().slice(0, 100);
      const cfg = {
        googleClientId,
        facebookAppId,
        updatedAt: new Date().toISOString()
      };
      if (env.FEEDBACK_KV) {
        await env.FEEDBACK_KV.put('oauth_config', JSON.stringify(cfg));
      }
      const sessInfo = await getAdminSessionInfo(request, env);
      await addAuditLogKV(env, sessInfo?.username || 'admin', 'OAUTH_CONFIG_UPDATE', 'OAuth', `Google: ${googleClientId ? 'set' : 'cleared'}, FB: ${facebookAppId ? 'set' : 'cleared'}`);
      return jsonResponse({ success: true, ...cfg });
    }

    // ----------------------------------------------------------------------
    // I. Account Recovery (6-Digit OTP via Telegram & Admin Portal)
    // ----------------------------------------------------------------------
    if (pathname === '/api/recovery/request' && request.method === 'POST') {
      const body = await request.json().catch(() => null);
      const accountType = (body && body.accountType === 'admin') ? 'admin' : 'student';
      const identifier = String((body && body.identifier) || '').trim();
      if (!identifier) {
        return jsonResponse({ success: false, message: accountType === 'admin' ? 'Your registered Admin Gmail is required.' : 'Username, email, or phone is required.' }, 400);
      }

      let targetUsername = null;
      let adminRecoveryEmail = '';
      if (accountType === 'admin') {
        const creds = env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('admin_credentials', 'json').catch(() => null) : null;
        const allowedEmail = (creds && creds.recoveryEmail) ? creds.recoveryEmail.toLowerCase() : LOCKED_ADMIN_GMAIL;
        if (!creds || !creds.username) {
          return jsonResponse({ success: false, message: 'Admin account is not configured.' }, 403);
        }
        if (identifier.toLowerCase() === allowedEmail && identifier.toLowerCase() === LOCKED_ADMIN_GMAIL) {
          targetUsername = creds.username;
          adminRecoveryEmail = LOCKED_ADMIN_GMAIL;
        } else {
          return jsonResponse({ success: false, message: 'This Gmail does not match the registered Admin Recovery Gmail.' }, 403);
        }
      } else {
        const rawUsers = await listKvUsersRaw(env.FEEDBACK_KV);
        const found = rawUsers.find(u =>
          u.username === identifier.toLowerCase() ||
          (u.email && u.email.toLowerCase() === identifier.toLowerCase()) ||
          (u.phone && u.phone === identifier)
        );
        if (found) targetUsername = found.username;
      }

      if (!targetUsername) {
        return jsonResponse({ success: false, message: 'No matching account found.' }, 404);
      }

      const otpArr = new Uint32Array(1);
      crypto.getRandomValues(otpArr);
      const otp = String(100000 + (otpArr[0] % 900000));
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString();

      if (accountType === 'admin') {
        const emailRes = await sendAdminRecoveryEmail(
          env,
          adminRecoveryEmail,
          'DU Admission Master — Admin Password Reset OTP',
          `<div style="font-family:sans-serif;padding:16px;"><h2>DU Admission Master — Admin Recovery</h2><p>Your 6-digit password reset verification code is:</p><div style="font-size:28px;font-weight:800;letter-spacing:4px;color:#8b0000;margin:12px 0;">${otp}</div><p>This code expires in 10 minutes. If you did not request this, ignore this email.</p></div>`,
          `DU Admission Master Admin Password Reset OTP: ${otp} (valid for 10 minutes)`
        );
        if (!emailRes.ok) {
          return jsonResponse({
            success: false,
            message: emailRes.notConfigured
              ? 'Gmail OTP delivery is not configured yet! Admin password recovery is blocked for security.'
              : (`Failed to send OTP to Gmail: ${emailRes.error}`)
          }, 400);
        }
      }

      if (env.FEEDBACK_KV) {
        await env.FEEDBACK_KV.put(`recovery:${accountType}:${targetUsername}`, JSON.stringify({
          accountType,
          username: targetUsername,
          identifier: accountType === 'admin' ? adminRecoveryEmail : identifier,
          otp,
          attempts: 0,
          createdAt: new Date().toISOString(),
          expiresAt
        }), { expirationTtl: 600 });

        if (accountType === 'student') {
          const reqs = (await env.FEEDBACK_KV.get('recovery_requests_list', 'json').catch(() => null)) || [];
          const filtered = reqs.filter(r => r && new Date(r.expiresAt).getTime() > Date.now() && r.username !== targetUsername).slice(0, 29);
          filtered.unshift({
            username: targetUsername,
            identifier,
            otp,
            createdAt: new Date().toISOString(),
            expiresAt
          });
          await env.FEEDBACK_KV.put('recovery_requests_list', JSON.stringify(filtered)).catch(() => {});

          const tgCfg = await env.FEEDBACK_KV.get('telegram_config', 'json').catch(() => null);
          if (tgCfg && tgCfg.botToken && tgCfg.chatId) {
            const tgText = [
              `<b>DU Admission Master — Password Reset OTP (STUDENT)</b>`,
              '',
              `<b>Account:</b> ${escapeTelegramHtml(targetUsername)}`,
              `<b>Identifier:</b> ${escapeTelegramHtml(identifier)}`,
              `<b>6-Digit OTP:</b> <code>${otp}</code>`,
              `<i>Expires in 10 minutes (${escapeTelegramHtml(expiresAt)})</i>`
            ].join('\n');
            await sendTelegramRawText(tgCfg.botToken, tgCfg.chatId, tgText).catch(() => {});
          }
        }
      }

      return jsonResponse({
        success: true,
        accountType,
        username: targetUsername,
        message: accountType === 'admin'
          ? 'A 6-digit verification code has been sent to your registered Gmail. Valid for 10 minutes.'
          : '6-digit recovery code generated and dispatched to Admin Telegram / Portal. Valid for 10 minutes.'
      });
    }

    if (pathname === '/api/recovery/verify-reset' && request.method === 'POST') {
      const body = await request.json().catch(() => null);
      const accountType = (body && body.accountType === 'admin') ? 'admin' : 'student';
      const identifier = String((body && body.identifier) || '').trim();
      const otp = String((body && body.otp) || '').trim();
      const newPassword = String((body && body.newPassword) || '');

      const minLen = accountType === 'admin' ? 6 : 4;
      if (!identifier || !otp || newPassword.length < minLen) {
        return jsonResponse({ success: false, message: `Gmail/Identifier, 6-digit OTP, and a new password (min ${minLen} chars) are required.` }, 400);
      }

      let targetUsername = identifier;
      if (accountType === 'admin') {
        const creds = env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('admin_credentials', 'json').catch(() => null) : null;
        const allowedEmail = (creds && creds.recoveryEmail) ? creds.recoveryEmail.toLowerCase() : LOCKED_ADMIN_GMAIL;
        if (creds && identifier.toLowerCase() === allowedEmail && identifier.toLowerCase() === LOCKED_ADMIN_GMAIL) {
          targetUsername = creds.username;
        } else {
          return jsonResponse({ success: false, message: 'This Gmail does not match the registered Admin Recovery Gmail.' }, 403);
        }
      } else {
        const rawUsers = await listKvUsersRaw(env.FEEDBACK_KV);
        const found = rawUsers.find(u =>
          u.username === identifier.toLowerCase() ||
          (u.email && u.email.toLowerCase() === identifier.toLowerCase()) ||
          (u.phone && u.phone === identifier)
        );
        if (found) targetUsername = found.username;
      }

      const recKey = `recovery:${accountType}:${targetUsername}`;
      const rec = env.FEEDBACK_KV ? await env.FEEDBACK_KV.get(recKey, 'json').catch(() => null) : null;
      if (!rec || new Date(rec.expiresAt).getTime() < Date.now()) {
        return jsonResponse({ success: false, message: 'Recovery code expired or not found.' }, 400);
      }
      if ((rec.attempts || 0) >= 5) {
        await env.FEEDBACK_KV.delete(recKey).catch(() => {});
        return jsonResponse({ success: false, message: 'Too many invalid OTP attempts. Please request a new code.' }, 429);
      }
      if (!constantTimeEqual(rec.otp, otp)) {
        rec.attempts = (rec.attempts || 0) + 1;
        await env.FEEDBACK_KV.put(recKey, JSON.stringify(rec), { expirationTtl: 600 }).catch(() => {});
        return jsonResponse({ success: false, message: 'Invalid 6-digit recovery code.' }, 400);
      }

      const salt = randomHex(16);
      const iterations = 100000;
      const hash = await hashPasswordWorker(newPassword, salt, iterations);
      if (accountType === 'admin') {
        const creds = await env.FEEDBACK_KV.get('admin_credentials', 'json').catch(() => null);
        await revokeAllAdminSessions(env.FEEDBACK_KV);
        await env.FEEDBACK_KV.put('admin_credentials', JSON.stringify({
          username: (creds && creds.username) || targetUsername,
          salt,
          hash,
          iterations,
          recoveryEmail: (creds && creds.recoveryEmail) || identifier.toLowerCase(),
          updatedAt: new Date().toISOString()
        }));
        await addAuditLogKV(env, targetUsername, 'ADMIN_RECOVERY_RESET', targetUsername, 'Admin password reset via Gmail 6-digit OTP');
      } else {
        const user = await env.FEEDBACK_KV.get(`user:${targetUsername}`, 'json').catch(() => null);
        if (!user) return jsonResponse({ success: false, message: 'User not found.' }, 404);
        user.salt = salt;
        user.passwordHash = hash;
        user.updatedAt = new Date().toISOString();
        await env.FEEDBACK_KV.put(`user:${targetUsername}`, JSON.stringify(user));
        const reqs = (await env.FEEDBACK_KV.get('recovery_requests_list', 'json').catch(() => null)) || [];
        await env.FEEDBACK_KV.put('recovery_requests_list', JSON.stringify(reqs.filter(r => r.username !== targetUsername))).catch(() => {});
        await addAuditLogKV(env, targetUsername, 'STUDENT_RECOVERY_RESET', targetUsername, 'Student password reset via 6-digit OTP');
      }

      await env.FEEDBACK_KV.delete(recKey).catch(() => {});
      return jsonResponse({ success: true, message: 'Password reset successfully! You can now log in with your new password.' });
    }

    if (pathname === '/api/admin/recovery-requests' && request.method === 'GET') {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const reqs = (env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('recovery_requests_list', 'json').catch(() => null) : null) || [];
      const active = reqs.filter(r => r && new Date(r.expiresAt).getTime() > Date.now());
      return jsonResponse({ success: true, requests: active });
    }

    // ----------------------------------------------------------------------
    // J. Session & Device Management (Student & Admin)
    // ----------------------------------------------------------------------
    if (pathname === '/api/sessions' && request.method === 'GET') {
      const user = await getAuthUser(request, env);
      if (!user) return jsonResponse({ success: false, message: 'Unauthorized' }, 401);
      const currentToken = getBearerToken(request);
      const list = (await env.FEEDBACK_KV.get(`user_sessions:${user.username}`, 'json').catch(() => null)) || [];
      const active = list.filter(s => s && s.expiresAt > Date.now()).map(s => ({
        sessionId: s.sessionId,
        device: s.device,
        userAgent: s.userAgent,
        ip: s.ip,
        createdAt: s.createdAt,
        lastActiveAt: s.lastActiveAt,
        isCurrent: s.token === currentToken
      }));
      return jsonResponse({ success: true, sessions: active });
    }

    if (pathname === '/api/sessions/revoke' && request.method === 'POST') {
      const user = await getAuthUser(request, env);
      if (!user) return jsonResponse({ success: false, message: 'Unauthorized' }, 401);
      const body = await request.json().catch(() => null);
      const sessionId = String((body && body.sessionId) || '').trim();
      if (!sessionId) return jsonResponse({ success: false, message: 'sessionId is required' }, 400);
      const listKey = `user_sessions:${user.username}`;
      const list = (await env.FEEDBACK_KV.get(listKey, 'json').catch(() => null)) || [];
      const target = list.find(s => s.sessionId === sessionId);
      if (target && target.token) {
        await env.FEEDBACK_KV.delete(`tok:${target.token}`).catch(() => {});
      }
      await env.FEEDBACK_KV.put(listKey, JSON.stringify(list.filter(s => s.sessionId !== sessionId)));
      return jsonResponse({ success: true, revoked: sessionId });
    }

    if (pathname === '/api/sessions/revoke-all' && request.method === 'POST') {
      const user = await getAuthUser(request, env);
      if (!user) return jsonResponse({ success: false, message: 'Unauthorized' }, 401);
      const currentToken = getBearerToken(request);
      const listKey = `user_sessions:${user.username}`;
      const list = (await env.FEEDBACK_KV.get(listKey, 'json').catch(() => null)) || [];
      for (const s of list) {
        if (s.token && s.token !== currentToken) {
          await env.FEEDBACK_KV.delete(`tok:${s.token}`).catch(() => {});
        }
      }
      await env.FEEDBACK_KV.put(listKey, JSON.stringify(list.filter(s => s.token === currentToken)));
      return jsonResponse({ success: true, message: 'All other devices logged out.' });
    }

    if (pathname === '/api/logout' && request.method === 'POST') {
      const currentToken = getBearerToken(request);
      if (currentToken && env.FEEDBACK_KV) {
        const tokRec = await env.FEEDBACK_KV.get(`tok:${currentToken}`, 'json').catch(() => null);
        await env.FEEDBACK_KV.delete(`tok:${currentToken}`).catch(() => {});
        if (tokRec && tokRec.username) {
          const listKey = `user_sessions:${tokRec.username}`;
          const list = (await env.FEEDBACK_KV.get(listKey, 'json').catch(() => null)) || [];
          await env.FEEDBACK_KV.put(listKey, JSON.stringify(list.filter(s => s.token !== currentToken))).catch(() => {});
        }
      }
      return jsonResponse({ success: true });
    }

    if (pathname === '/api/admin/sessions' && request.method === 'GET') {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const currentToken = getBearerToken(request);
      const list = (env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('admin_sessions_list', 'json').catch(() => null) : null) || [];
      const active = list.filter(s => s && s.expiresAt > Date.now()).map(s => ({
        sessionId: s.sessionId,
        username: s.username,
        device: s.device,
        userAgent: s.userAgent,
        ip: s.ip,
        createdAt: s.createdAt,
        lastActiveAt: s.lastActiveAt,
        isCurrent: s.token === currentToken
      }));
      return jsonResponse({ success: true, sessions: active });
    }

    if (pathname === '/api/admin/sessions/revoke' && request.method === 'POST') {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const body = await request.json().catch(() => null);
      const sessionId = String((body && body.sessionId) || '').trim();
      const list = (env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('admin_sessions_list', 'json').catch(() => null) : null) || [];
      const target = list.find(s => s.sessionId === sessionId);
      if (target && target.token && env.FEEDBACK_KV) {
        await env.FEEDBACK_KV.delete(`admin_sess:${target.token}`).catch(() => {});
      }
      if (env.FEEDBACK_KV) {
        await env.FEEDBACK_KV.put('admin_sessions_list', JSON.stringify(list.filter(s => s.sessionId !== sessionId)));
      }
      const sessInfo = await getAdminSessionInfo(request, env);
      await addAuditLogKV(env, sessInfo?.username || 'admin', 'ADMIN_SESSION_REVOKE', sessionId, 'Revoked admin session');
      return jsonResponse({ success: true, revoked: sessionId });
    }

    if (pathname === '/api/admin/logout' && request.method === 'POST') {
      const currentToken = getBearerToken(request);
      if (currentToken && env.FEEDBACK_KV) {
        await env.FEEDBACK_KV.delete(`admin_sess:${currentToken}`).catch(() => {});
        const list = (await env.FEEDBACK_KV.get('admin_sessions_list', 'json').catch(() => null)) || [];
        await env.FEEDBACK_KV.put('admin_sessions_list', JSON.stringify(list.filter(s => s.token !== currentToken))).catch(() => {});
      }
      return jsonResponse({ success: true });
    }

    // ----------------------------------------------------------------------
    // K. Audit Logs & Full Database Backup / Restore
    // ----------------------------------------------------------------------
    if (pathname === '/api/admin/audit-logs' && request.method === 'GET') {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const logs = (env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('audit_logs', 'json').catch(() => null) : null) || [];
      return jsonResponse({ success: true, logs });
    }

    if (pathname === '/api/admin/backup' && request.method === 'GET') {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const users = await listKvUsersRaw(env.FEEDBACK_KV);
      const feedback = await listAllFeedback(env.FEEDBACK_KV);
      const cms = (await env.FEEDBACK_KV.get('cms_data', 'json').catch(() => null)) || {};
      const notices = (await env.FEEDBACK_KV.get('notices_list', 'json').catch(() => null)) || [];
      const oauthConfig = (await env.FEEDBACK_KV.get('oauth_config', 'json').catch(() => null)) || {};
      const auditLogs = (await env.FEEDBACK_KV.get('audit_logs', 'json').catch(() => null)) || [];
      const sessInfo = await getAdminSessionInfo(request, env);
      await addAuditLogKV(env, sessInfo?.username || 'admin', 'DB_BACKUP_EXPORT', 'Full Database', `Users: ${users.length}, Feedback: ${feedback.length}`);
      return jsonResponse({
        success: true,
        backup: {
          schema: 'du-admission-master-backup-v1',
          exportedAt: new Date().toISOString(),
          users,
          feedback,
          cms,
          notices,
          oauthConfig,
          auditLogs
        }
      });
    }

    if (pathname === '/api/admin/restore' && request.method === 'POST') {
      if (!(await isAuthorizedAdmin(request, env))) {
        return jsonResponse({ success: false, message: 'Unauthorized admin access' }, 401);
      }
      const body = await request.json().catch(() => null);
      const data = (body && body.backup) ? body.backup : body;
      if (!data || typeof data !== 'object' || (!Array.isArray(data.users) && !Array.isArray(data.feedback) && !data.cms)) {
        return jsonResponse({ success: false, message: 'Invalid backup JSON payload.' }, 400);
      }
      let restoredUsers = 0;
      if (Array.isArray(data.users) && env.FEEDBACK_KV) {
        for (const u of data.users) {
          if (u && u.username) {
            await env.FEEDBACK_KV.put(`user:${u.username}`, JSON.stringify(u));
            restoredUsers++;
          }
        }
      }
      let restoredFeedback = 0;
      if (Array.isArray(data.feedback) && env.FEEDBACK_KV) {
        for (const fb of data.feedback) {
          if (fb && fb.id) {
            await env.FEEDBACK_KV.put(`fb:${fb.id}`, JSON.stringify(fb));
            restoredFeedback++;
          }
        }
      }
      if (data.cms && typeof data.cms === 'object' && env.FEEDBACK_KV) {
        await env.FEEDBACK_KV.put('cms_data', JSON.stringify(data.cms));
      }
      if (Array.isArray(data.notices) && env.FEEDBACK_KV) {
        await env.FEEDBACK_KV.put('notices_list', JSON.stringify(data.notices));
      }
      if (data.oauthConfig && typeof data.oauthConfig === 'object' && env.FEEDBACK_KV) {
        await env.FEEDBACK_KV.put('oauth_config', JSON.stringify(data.oauthConfig));
      }
      const sessInfo = await getAdminSessionInfo(request, env);
      await addAuditLogKV(env, sessInfo?.username || 'admin', 'DB_RESTORE', 'Full Database', `Restored ${restoredUsers} users, ${restoredFeedback} feedback`);
      return jsonResponse({ success: true, restoredUsers, restoredFeedback });
    }

    // Serve Static Assets for all non-API requests
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }
    return new Response('Not Found', { status: 404 });
  }
};
