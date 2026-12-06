// ==========================================================================
// DU Admission Master — Cloudflare Worker (Static Assets + KV Database + Telegram)
// ==========================================================================

const DEFAULT_ADMIN_KEY = 'du_admin_2026_master_key';

function getCorsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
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

async function issueUserToken(kv, username) {
  const token = `usr_cf_${randomHex(24)}`;
  if (kv) {
    await kv.put(`tok:${token}`, JSON.stringify({
      username,
      createdAt: new Date().toISOString()
    }), { expirationTtl: 60 * 60 * 24 * 30 }); // 30 days
  }
  return token;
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
      const token = await issueUserToken(env.FEEDBACK_KV, cleanUsername);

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
      const token = await issueUserToken(env.FEEDBACK_KV, cleanUsername);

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
      const token = await issueUserToken(env.FEEDBACK_KV, username);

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
      const token = await issueUserToken(env.FEEDBACK_KV, username);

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
      const token = await issueUserToken(env.FEEDBACK_KV, username);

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
      return jsonResponse({ success: true, configured: Boolean(creds && creds.username && creds.hash) });
    }

    if (pathname === '/api/admin/setup' && request.method === 'POST') {
      const body = await request.json().catch(() => null);
      if (!body || typeof body !== 'object') {
        return jsonResponse({ success: false, message: 'Invalid JSON payload' }, 400);
      }
      const existingCreds = env.FEEDBACK_KV ? await env.FEEDBACK_KV.get('admin_credentials', 'json').catch(() => null) : null;
      const isFirstSetup = !(existingCreds && existingCreds.hash);
      const expectedKey = (env.ADMIN_SECRET_KEY || DEFAULT_ADMIN_KEY).trim();
      const masterKey = String(body.masterKey || '').trim();
      const authorized = isFirstSetup || (masterKey && masterKey === expectedKey) || (await isAuthorizedAdmin(request, env));
      if (!authorized) {
        return jsonResponse({ success: false, message: 'Unauthorized! Admin session or master key verification required.' }, 403);
      }

      const username = String(body.username || 'admin').trim().slice(0, 64);
      const password = String(body.password || '');

      if (!username || password.length < 4) {
        return jsonResponse({ success: false, message: 'Username and at least a 4-character password are required.' }, 400);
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
        return jsonResponse({ success: false, message: 'No admin password is configured on the server yet! Click the setup link below to set a new password.' }, 401);
      }
      const checkHash = await hashPasswordWorker(password, creds.salt);
      if (username === creds.username && checkHash === creds.hash) {
        const adminToken = await issueAdminSession(env.FEEDBACK_KV, creds.username);
        return jsonResponse({ success: true, adminToken, username: creds.username });
      }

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
      const providerDistribution = { standard: 0, google: 0, facebook: 0, phone: 0 };

      for (const u of rawUsers) {
        const v = u.vault || {};
        const s = v.stats || {};
        totalAnswered += (s.totalAnswered || 0);
        totalCorrect += (s.totalCorrect || 0);
        totalExams += (v.examHistory || []).length;
        if (String(u.lastLogin || u.updatedAt || '').startsWith(today)) {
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
      }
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

    // Serve Static Assets for all non-API requests
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }
    return new Response('Not Found', { status: 404 });
  }
};
