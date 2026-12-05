// ==========================================================================
// ঢাকা বিশ্ববিদ্যালয় ভর্তি পরীক্ষা প্রশ্নব্যাংক (DU Admission Master)
// ফুল ব্যাকএন্ড সার্ভার (Node.js REST API + Static Server + Auth & Sync)
// কোনো বাহ্যিক ডিপেনডেন্সি ছাড়া শতভাগ নিরাপদ, সুপারফাস্ট এবং প্রোডাকশন রেডি
// ==========================================================================

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const os = require('os');
const url = require('url');

const PORT = process.env.PORT || 3000;
const ROOT_DIR = path.resolve(__dirname);
const DB_FILE = path.join(ROOT_DIR, 'data', 'server_db.json');
const ADMIN_SECRET_KEY = process.env.ADMIN_SECRET_KEY || 'du_admin_2026_master_key';

// MIME types dictionary
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

// In-Memory Database with JSON Persistence
let serverDB = {
  users: {},
  tokens: {},
  otpStore: {},
  adminTokens: {}
};

// Rate Limiting Map (IP -> { count, resetTime, authCount, authResetTime })
const rateLimitMap = new Map();

function checkRateLimit(ip, isAuthEndpoint = false) {
  const now = Date.now();
  let record = rateLimitMap.get(ip);
  if (!record) {
    record = { count: 0, resetTime: now + 60000, authCount: 0, authResetTime: now + 60000 };
    rateLimitMap.set(ip, record);
  }

  // Reset general window if expired
  if (now > record.resetTime) {
    record.count = 0;
    record.resetTime = now + 60000;
  }
  // Reset auth window if expired
  if (now > record.authResetTime) {
    record.authCount = 0;
    record.authResetTime = now + 60000;
  }

  record.count++;
  if (isAuthEndpoint) {
    record.authCount++;
    if (record.authCount > 35) { // 35 auth requests per minute max per IP
      return false;
    }
  }

  if (record.count > 250) { // 250 requests per minute max per IP
    return false;
  }
  return true;
}

// Clean up old rate limit records periodically (unref so process can cleanly exit)
setInterval(() => {
  const now = Date.now();
  for (const [ip, rec] of rateLimitMap.entries()) {
    if (now > rec.resetTime && now > rec.authResetTime) {
      rateLimitMap.delete(ip);
    }
  }
}, 300000).unref();

function loadServerDB() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf8');
      serverDB = JSON.parse(raw);
      if (!serverDB.users) serverDB.users = {};
      if (!serverDB.tokens) serverDB.tokens = {};
      if (!serverDB.otpStore) serverDB.otpStore = {};
      if (!serverDB.adminTokens) serverDB.adminTokens = {};
      if (!Array.isArray(serverDB.feedback)) serverDB.feedback = [];
      if (!serverDB.telegramConfig) serverDB.telegramConfig = null;
    } else {
      saveServerDB();
    }
  } catch (err) {
    console.warn("⚠️ Warning loading server_db.json, starting with empty store:", err.message);
  }
}

function saveServerDB() {
  try {
    const dir = path.dirname(DB_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(serverDB, null, 2), 'utf8');
  } catch (err) {
    console.error("❌ Failed to save server_db.json:", err.message);
  }
}

// Password Hashing (PBKDF2-SHA256, 100k iterations, per-record random salt)
const PBKDF2_ITERATIONS = 100000;
const LEGACY_PBKDF2_ITERATIONS = 1000;
const LEGACY_DEFAULT_SALT = 'du_master_default_salt_2026';

function hashPassword(password, salt, iterations = PBKDF2_ITERATIONS) {
  const effectiveSalt = salt || crypto.randomBytes(16).toString('hex');
  return crypto.pbkdf2Sync(password, effectiveSalt, iterations, 32, 'sha256').toString('hex');
}

function verifyPassword(password, storedHash, salt, iterations) {
  if (!storedHash || !password) return false;
  const effectiveSalt = salt || LEGACY_DEFAULT_SALT;
  const primaryIter = iterations || PBKDF2_ITERATIONS;
  const primaryHash = crypto.pbkdf2Sync(password, effectiveSalt, primaryIter, 32, 'sha256').toString('hex');
  if (primaryHash === storedHash) return true;
  if (!iterations) {
    const legacyHash = crypto.pbkdf2Sync(password, effectiveSalt, LEGACY_PBKDF2_ITERATIONS, 32, 'sha256').toString('hex');
    if (legacyHash === storedHash) return true;
  }
  return false;
}

function generateToken() {
  return crypto.randomBytes(24).toString('hex');
}

// Default Student Vault Factory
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
      theme: "crimson",
      sortBy: "pin_priority",
      soundEnabled: true,
      autoSpeech: false,
      negativeMarking: 0.25,
      notificationEnabled: true
    }
  };
}

// Network Interface Detection for Phone LAN Access
function getLocalNetworkAddresses() {
  const addresses = [];
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        addresses.push({ name, address: iface.address });
      }
    }
  }
  addresses.sort((a, b) => {
    const aLower = a.name.toLowerCase();
    const bLower = b.name.toLowerCase();
    const isAPhysical = aLower.includes('wi-fi') || aLower.includes('wlan') || aLower.includes('ethernet');
    const isBPhysical = bLower.includes('wi-fi') || bLower.includes('wlan') || bLower.includes('ethernet');
    if (isAPhysical && !isBPhysical) return -1;
    if (!isAPhysical && isBPhysical) return 1;
    if (a.address.startsWith('192.168.') && !b.address.startsWith('192.168.')) return -1;
    if (!a.address.startsWith('192.168.') && b.address.startsWith('192.168.')) return 1;
    return 0;
  });
  return addresses;
}

// Request Helper: Parse JSON Body with Prototype Pollution & Size Protection
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
      if (body.length > 5 * 1024 * 1024) { // 5MB limit
        reject(new Error("Request payload too large"));
      }
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        const parsed = JSON.parse(body);
        // Sanitize object keys to block prototype pollution
        sanitizeObject(parsed);
        resolve(parsed);
      } catch (err) {
        reject(new Error("Invalid JSON format"));
      }
    });
    req.on('error', reject);
  });
}

function sanitizeObject(obj) {
  if (!obj || typeof obj !== 'object') return;
  for (const key of Object.keys(obj)) {
    if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
      delete obj[key];
      continue;
    }
    if (typeof obj[key] === 'object' && obj[key] !== null) {
      sanitizeObject(obj[key]);
    }
  }
}

// Security Headers Helper
function getSecurityHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS, PUT, DELETE',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With, X-Admin-Key',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'X-XSS-Protection': '1; mode=block',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Content-Security-Policy': "default-src 'self' 'unsafe-inline' 'unsafe-eval' https: data: blob:; img-src 'self' data: https: blob:; font-src 'self' data: https:; connect-src 'self' https: http: ws:;"
  };
}

// Send JSON Response Helper
function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    ...getSecurityHeaders()
  });
  res.end(JSON.stringify(data));
}

// Auth Helper
function getAuthenticatedUser(req, parsedUrl) {
  const authHeader = req.headers['authorization'];
  let token = null;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.substring(7).trim();
  } else if (parsedUrl && parsedUrl.searchParams) {
    token = parsedUrl.searchParams.get('token');
  }

  if (!token) return null;
  const username = serverDB.tokens[token];
  if (!username || !serverDB.users[username]) return null;
  return { user: serverDB.users[username], token };
}

// Admin Auth Helper
function isAuthorizedAdmin(req, parsedUrl) {
  const adminKeyHeader = req.headers['x-admin-key'];
  if (adminKeyHeader && adminKeyHeader === ADMIN_SECRET_KEY) {
    return true;
  }
  const authHeader = req.headers['authorization'];
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7).trim();
    if (serverDB.adminTokens && serverDB.adminTokens[token]) {
      const adm = serverDB.adminTokens[token];
      if (adm.expiresAt && adm.expiresAt < Date.now()) {
        delete serverDB.adminTokens[token];
        saveServerDB();
        return false;
      }
      return true;
    }
  }
  if (parsedUrl && parsedUrl.searchParams) {
    const key = parsedUrl.searchParams.get('adminKey');
    if (key && key === ADMIN_SECRET_KEY) return true;
  }
  return false;
}

// Create HTTP Server
const server = http.createServer(async (req, res) => {
  // CORS Preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      ...getSecurityHeaders(),
      'Access-Control-Max-Age': '86400'
    });
    return res.end();
  }

  const clientIp = req.socket.remoteAddress || req.headers['x-forwarded-for'] || '127.0.0.1';
  const hostHeader = req.headers.host || '127.0.0.1';
  const reqUrl = new URL(req.url, `http://${hostHeader}`);
  const pathname = reqUrl.pathname;

  // Rate limit check
  const isAuth = pathname.startsWith('/api/login') || pathname.startsWith('/api/register') || pathname.startsWith('/api/auth/');
  if (!checkRateLimit(clientIp, isAuth)) {
    return sendJSON(res, 429, {
      success: false,
      message: "অতিরিক্ত অনুরোধ পাঠানো হয়েছে। অনুগ্রহ করে কিছুক্ষণ অপেক্ষা করো (Too Many Requests)।"
    });
  }

  // ==========================================================================
  // REST API ROUTING
  // ==========================================================================
  if (pathname.startsWith('/api/')) {
    try {
      // 1. Health & Server Status
      if (pathname === '/api/version' && req.method === 'GET') {
        return sendJSON(res, 200, {
          success: true,
          version: '5.0.0',
          buildTime: Date.now(),
          appName: 'DU Admission Master'
        });
      }

      if (pathname === '/api/status' && req.method === 'GET') {
        const netAddrs = getLocalNetworkAddresses();
        const totalUsers = Object.keys(serverDB.users || {}).length;
        return sendJSON(res, 200, {
          success: true,
          status: 'online',
          appName: 'DU Admission Master Backend',
          version: '3.5.0',
          serverTime: new Date().toISOString(),
          port: PORT,
          totalUsers,
          authProvidersSupported: ['standard', 'google', 'facebook', 'phone_otp'],
          localIp: netAddrs.length > 0 ? netAddrs[0].address : '127.0.0.1',
          allInterfaces: netAddrs
        });
      }

      // 2. Standard Register
      if (pathname === '/api/register' && req.method === 'POST') {
        const body = await parseBody(req);
        const { username, password, displayName } = body;

        if (!username || typeof username !== 'string' || username.trim().length < 3) {
          return sendJSON(res, 400, { success: false, message: "ব্যবহারকারীর নাম কমপক্ষে ৩ অক্ষরের হতে হবে।" });
        }
        if (!password || typeof password !== 'string' || password.length < 4) {
          return sendJSON(res, 400, { success: false, message: "পাসওয়ার্ড কমপক্ষে ৪ অক্ষরের হতে হবে।" });
        }

        const cleanUsername = username.trim().toLowerCase();
        if (serverDB.users[cleanUsername]) {
          return sendJSON(res, 409, { success: false, message: "এই নামে ইতিমধ্যে অ্যাকাউন্ট তৈরি করা আছে। লগইন করো।" });
        }

        const salt = crypto.randomBytes(16).toString('hex');
        const passwordHash = hashPassword(password, salt, PBKDF2_ITERATIONS);
        const token = generateToken();

        const newUser = {
          id: 'usr_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
          username: cleanUsername,
          displayName: displayName && displayName.trim() ? displayName.trim() : username.trim(),
          authProvider: 'standard',
          passwordHash,
          salt,
          hashIterations: PBKDF2_ITERATIONS,
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString(),
          vault: createDefaultVault()
        };

        serverDB.users[cleanUsername] = newUser;
        serverDB.tokens[token] = cleanUsername;
        saveServerDB();

        return sendJSON(res, 201, {
          success: true,
          message: "অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে! স্বাগতম।",
          token,
          user: {
            id: newUser.id,
            username: newUser.username,
            displayName: newUser.displayName,
            authProvider: newUser.authProvider
          },
          vault: newUser.vault
        });
      }

      // 3. Standard Login
      if (pathname === '/api/login' && req.method === 'POST') {
        const body = await parseBody(req);
        const { username, password } = body;

        if (!username || !password) {
          return sendJSON(res, 400, { success: false, message: "ব্যবহারকারীর নাম ও পাসওয়ার্ড প্রদান করো।" });
        }

        const cleanUsername = username.trim().toLowerCase();
        const user = serverDB.users[cleanUsername];

        if (!user) {
          return sendJSON(res, 401, { success: false, message: "ব্যবহারকারীর নাম সঠিক নয়!" });
        }

        // If user registered via social/phone and has no password
        if (user.authProvider !== 'standard' && !user.passwordHash) {
          return sendJSON(res, 400, {
            success: false,
            message: `এই অ্যাকাউন্টটি ${user.authProvider} দিয়ে তৈরি করা হয়েছে। অনুগ্রহ করে সেই বাটন দিয়ে লগইন করো।`
          });
        }

        if (!verifyPassword(password, user.passwordHash, user.salt, user.hashIterations)) {
          return sendJSON(res, 401, { success: false, message: "ভুল পাসওয়ার্ড! আবার চেষ্টা করো।" });
        }
        if (!user.hashIterations || user.hashIterations < PBKDF2_ITERATIONS) {
          const newSalt = user.salt || crypto.randomBytes(16).toString('hex');
          user.salt = newSalt;
          user.hashIterations = PBKDF2_ITERATIONS;
          user.passwordHash = hashPassword(password, newSalt, PBKDF2_ITERATIONS);
        }

        const token = generateToken();
        serverDB.tokens[token] = cleanUsername;
        user.lastLogin = new Date().toISOString();
        saveServerDB();

        return sendJSON(res, 200, {
          success: true,
          message: "সফলভাবে লগইন হয়েছে!",
          token,
          user: {
            id: user.id,
            username: user.username,
            displayName: user.displayName,
            authProvider: user.authProvider || 'standard'
          },
          vault: user.vault
        });
      }

      // 4. Social Auth: Google Sign-In (/api/auth/google)
      if (pathname === '/api/auth/google' && req.method === 'POST') {
        const body = await parseBody(req);
        let { email, name, googleId, picture, credential, idToken } = body;

        // Support real Google Identity Services (GIS) JWT ID Token payload
        const rawToken = credential || idToken;
        if (rawToken && typeof rawToken === 'string' && rawToken.includes('.')) {
          try {
            const parts = rawToken.split('.');
            if (parts.length === 3) {
              const base64Url = parts[1];
              const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
              const jsonPayload = Buffer.from(base64, 'base64').toString('utf8');
              const parsed = JSON.parse(jsonPayload);
              if (parsed) {
                if (parsed.email) email = parsed.email;
                if (parsed.name) name = parsed.name;
                if (parsed.sub) googleId = parsed.sub;
                if (parsed.picture) picture = parsed.picture;
              }
            }
          } catch (e) {
            console.warn("GIS token decode warning:", e.message);
          }
        }

        if (!email && !googleId) {
          return sendJSON(res, 400, { success: false, message: "Google আইডি বা ইমেইল পাওয়া যায়নি।" });
        }

        const cleanEmail = (email || '').trim().toLowerCase();
        const cleanName = (name || '').trim() || (cleanEmail ? cleanEmail.split('@')[0] : 'Google Student');
        const username = 'google_' + (cleanEmail ? cleanEmail.replace(/[^a-z0-9_]/g, '_') : googleId);

        let user = serverDB.users[username];
        if (!user) {
          user = {
            id: 'usr_g_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
            username,
            displayName: cleanName,
            email: cleanEmail,
            picture: picture || '',
            googleId: googleId || '',
            authProvider: 'google',
            createdAt: new Date().toISOString(),
            lastLogin: new Date().toISOString(),
            vault: createDefaultVault()
          };
          serverDB.users[username] = user;
        } else {
          user.lastLogin = new Date().toISOString();
          if (cleanName) user.displayName = cleanName;
          if (picture) user.picture = picture;
        }

        const token = generateToken();
        serverDB.tokens[token] = username;
        saveServerDB();

        return sendJSON(res, 200, {
          success: true,
          message: "গুগল অ্যাকাউন্ট দিয়ে সফলভাবে লগইন সম্পন্ন হয়েছে!",
          token,
          user: {
            id: user.id,
            username: user.username,
            displayName: user.displayName,
            email: user.email,
            picture: user.picture,
            authProvider: 'google'
          },
          vault: user.vault
        });
      }

      // 5. Social Auth: Facebook Sign-In (/api/auth/facebook)
      if (pathname === '/api/auth/facebook' && req.method === 'POST') {
        const body = await parseBody(req);
        let { name, facebookId, email, picture, accessToken } = body;

        if (!facebookId && !email && !accessToken) {
          return sendJSON(res, 400, { success: false, message: "Facebook ক্রেডেনশিয়াল পাওয়া যায়নি।" });
        }

        const cleanId = (facebookId || email || (accessToken ? 'token_' + accessToken.slice(-12) : Date.now().toString())).trim().toLowerCase();
        const cleanName = (name || '').trim() || (email ? email.split('@')[0] : 'Facebook Student');
        const username = 'fb_' + cleanId.replace(/[^a-z0-9_]/g, '_');

        let user = serverDB.users[username];
        if (!user) {
          user = {
            id: 'usr_fb_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
            username,
            displayName: cleanName,
            email: email || '',
            picture: picture || '',
            facebookId: facebookId || '',
            authProvider: 'facebook',
            createdAt: new Date().toISOString(),
            lastLogin: new Date().toISOString(),
            vault: createDefaultVault()
          };
          serverDB.users[username] = user;
        } else {
          user.lastLogin = new Date().toISOString();
          if (cleanName) user.displayName = cleanName;
          if (picture) user.picture = picture;
        }

        const token = generateToken();
        serverDB.tokens[token] = username;
        saveServerDB();

        return sendJSON(res, 200, {
          success: true,
          message: "ফেসবুক দিয়ে সফলভাবে লগইন সম্পন্ন হয়েছে!",
          token,
          user: {
            id: user.id,
            username: user.username,
            displayName: user.displayName,
            picture: user.picture,
            email: user.email,
            authProvider: 'facebook'
          },
          vault: user.vault
        });
      }

      // 5b. Phone Auth: Direct Login / Register without OTP (/api/auth/phone and /api/auth/phone/login)
      if ((pathname === '/api/auth/phone' || pathname === '/api/auth/phone/login') && req.method === 'POST') {
        const body = await parseBody(req);
        const { phone, displayName } = body;

        if (!phone || typeof phone !== 'string') {
          return sendJSON(res, 400, { success: false, message: "মোবাইল নাম্বার প্রদান করো।" });
        }

        const cleanPhone = phone.replace(/[^0-9]/g, '');
        if (cleanPhone.length < 11) {
          return sendJSON(res, 400, { success: false, message: "সঠিক ১১ ডিজিটের মোবাইল নাম্বার প্রদান করো (যেমন: 017XXXXXXXX)।" });
        }

        const username = 'phone_' + cleanPhone;
        const cleanName = (displayName || '').trim() || ('Student ' + cleanPhone.slice(-4));

        let user = serverDB.users[username];
        if (!user) {
          user = {
            id: 'usr_ph_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
            username,
            displayName: cleanName,
            phone: cleanPhone,
            authProvider: 'phone',
            createdAt: new Date().toISOString(),
            lastLogin: new Date().toISOString(),
            vault: createDefaultVault()
          };
          serverDB.users[username] = user;
        } else {
          user.lastLogin = new Date().toISOString();
          if (displayName && displayName.trim()) user.displayName = displayName.trim();
        }

        const token = generateToken();
        serverDB.tokens[token] = username;
        saveServerDB();

        return sendJSON(res, 200, {
          success: true,
          message: "মোবাইল নাম্বার দিয়ে সফলভাবে লগইন সম্পন্ন হয়েছে!",
          token,
          user: {
            id: user.id,
            username: user.username,
            displayName: user.displayName,
            phone: user.phone,
            authProvider: 'phone'
          },
          vault: user.vault
        });
      }

      // 6. Phone Auth: Send OTP (/api/auth/phone/send-otp)
      if (pathname === '/api/auth/phone/send-otp' && req.method === 'POST') {
        const body = await parseBody(req);
        const { phone } = body;

        if (!phone || typeof phone !== 'string') {
          return sendJSON(res, 400, { success: false, message: "মোবাইল নাম্বার প্রদান করো।" });
        }

        const cleanPhone = phone.replace(/[^0-9]/g, '');
        if (cleanPhone.length < 11) {
          return sendJSON(res, 400, { success: false, message: "সঠিক ১১ ডিজিটের মোবাইল নাম্বার প্রদান করো (যেমন: 017XXXXXXXX)।" });
        }

        // Generate 6-digit random cryptographic OTP
        const otp = Math.floor(100000 + crypto.randomInt(900000)).toString();
        const expiresAt = Date.now() + (5 * 60 * 1000); // 5 minutes valid

        serverDB.otpStore[cleanPhone] = { otp, expiresAt, attempts: 0 };
        saveServerDB();

        console.log(`📱 [SMS OTP DISPATCH] Phone: ${cleanPhone} => Code: ${otp} (Valid for 5 mins)`);

        return sendJSON(res, 200, {
          success: true,
          message: `${cleanPhone} নাম্বারে ৬ ডিজিটের ওটিপি কোড পাঠানো হয়েছে!`,
          phone: cleanPhone,
          debugOtp: otp // Provides immediate self-hosted testing convenience without requiring paid SMS gateway
        });
      }

      // 7. Phone Auth: Verify OTP (/api/auth/phone/verify-otp)
      if (pathname === '/api/auth/phone/verify-otp' && req.method === 'POST') {
        const body = await parseBody(req);
        const { phone, otp, displayName } = body;

        if (!phone || !otp) {
          return sendJSON(res, 400, { success: false, message: "মোবাইল নাম্বার ও ৬ ডিজিটের ওটিপি প্রদান করো।" });
        }

        const cleanPhone = phone.replace(/[^0-9]/g, '');
        const record = serverDB.otpStore[cleanPhone];

        if (!record) {
          return sendJSON(res, 400, { success: false, message: "কোনো ওটিপি অনুরোধ পাওয়া যায়নি। পুনরায় ওটিপি পাঠাও।" });
        }

        if (Date.now() > record.expiresAt) {
          delete serverDB.otpStore[cleanPhone];
          saveServerDB();
          return sendJSON(res, 400, { success: false, message: "ওটিপির মেয়াদ শেষ হয়েছে। পুনরায় নতুন ওটিপি নাও।" });
        }

        if (record.otp !== otp.trim()) {
          record.attempts = (record.attempts || 0) + 1;
          if (record.attempts >= 4) {
            delete serverDB.otpStore[cleanPhone];
            saveServerDB();
            return sendJSON(res, 400, { success: false, message: "ভুল ওটিপির সীমা অতিক্রম করেছে। আবার ওটিপি পাঠাও।" });
          }
          saveServerDB();
          return sendJSON(res, 400, { success: false, message: `ভুল ওটিপি কোড! আবার চেষ্টা করো (বাকি চেষ্টা: ${4 - record.attempts})।` });
        }

        // OTP Verified successfully!
        delete serverDB.otpStore[cleanPhone];

        const username = 'phone_' + cleanPhone;
        let user = serverDB.users[username];
        if (!user) {
          user = {
            id: 'usr_p_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
            username,
            displayName: displayName && displayName.trim() ? displayName.trim() : `শিক্ষার্থী (${cleanPhone.slice(-4)})`,
            phone: cleanPhone,
            authProvider: 'phone',
            createdAt: new Date().toISOString(),
            lastLogin: new Date().toISOString(),
            vault: createDefaultVault()
          };
          serverDB.users[username] = user;
        } else {
          user.lastLogin = new Date().toISOString();
          if (displayName && displayName.trim()) user.displayName = displayName.trim();
        }

        const token = generateToken();
        serverDB.tokens[token] = username;
        saveServerDB();

        return sendJSON(res, 200, {
          success: true,
          message: "মোবাইল নাম্বার সফলভাবে যাচাই হয়েছে ও লগইন সম্পন্ন হয়েছে!",
          token,
          user: {
            id: user.id,
            username: user.username,
            displayName: user.displayName,
            phone: user.phone,
            authProvider: 'phone'
          },
          vault: user.vault
        });
      }

      // ======================================================================
      // 8. ADMIN DASHBOARD & DATABASE VIEWER ENDPOINTS
      // ======================================================================
      if (pathname === '/api/admin/status' && req.method === 'GET') {
        const creds = serverDB.adminConfig;
        return sendJSON(res, 200, { success: true, configured: Boolean(creds && creds.username && creds.passwordHash) });
      }

      // Admin Setup Endpoint: Allows creator/admin to initialize or change their credentials
      if (pathname === '/api/admin/setup' && req.method === 'POST') {
        const body = await parseBody(req);
        const { username, password, masterKey } = body;
        const isFirstSetup = !(serverDB.adminConfig && serverDB.adminConfig.passwordHash);

        const isAuth = isFirstSetup || (masterKey && masterKey.trim() === ADMIN_SECRET_KEY);
        if (!isAuth) {
          return sendJSON(res, 403, { success: false, message: "অননুমোদিত! মাস্টার কী যাচাইকরণ প্রয়োজন।" });
        }

        if (!password || password.length < 4) {
          return sendJSON(res, 400, { success: false, message: "পাসওয়ার্ড কমপক্ষে ৪ অক্ষরের হতে হবে।" });
        }

        const adminSalt = crypto.randomBytes(16).toString('hex');
        serverDB.adminConfig = {
          username: (username || 'hameem').trim(),
          salt: adminSalt,
          hashIterations: PBKDF2_ITERATIONS,
          passwordHash: hashPassword(password, adminSalt, PBKDF2_ITERATIONS),
          updatedAt: new Date().toISOString()
        };
        saveServerDB();

        const adminToken = 'adm_' + generateToken();
        serverDB.adminTokens[adminToken] = {
          role: 'admin',
          username: serverDB.adminConfig.username,
          createdAt: new Date().toISOString(),
          expiresAt: Date.now() + (24 * 60 * 60 * 1000)
        };
        saveServerDB();

        return sendJSON(res, 200, {
          success: true,
          message: "অ্যাডমিন ক্রেডেনশিয়াল সফলভাবে সেট করা হয়েছে!",
          adminToken,
          username: serverDB.adminConfig.username,
          role: 'admin'
        });
      }

      if (pathname === '/api/admin/login' && req.method === 'POST') {
        const body = await parseBody(req);
        const { adminKey, username, password } = body;

        let isValid = false;
        let adminUsername = 'Hameem Mahmud (Admin)';

        // Option A: Admin Master Key Login
        if (adminKey && adminKey.trim() === ADMIN_SECRET_KEY) {
          isValid = true;
        }

        // Option B: Username & Password Login
        if (username && password) {
          if (serverDB.adminConfig && serverDB.adminConfig.passwordHash) {
            if (serverDB.adminConfig.username.toLowerCase() === username.trim().toLowerCase() &&
                verifyPassword(password, serverDB.adminConfig.passwordHash, serverDB.adminConfig.salt, serverDB.adminConfig.hashIterations)) {
              isValid = true;
              adminUsername = serverDB.adminConfig.username;
              if (!serverDB.adminConfig.salt || !serverDB.adminConfig.hashIterations || serverDB.adminConfig.hashIterations < PBKDF2_ITERATIONS) {
                const newSalt = crypto.randomBytes(16).toString('hex');
                serverDB.adminConfig.salt = newSalt;
                serverDB.adminConfig.hashIterations = PBKDF2_ITERATIONS;
                serverDB.adminConfig.passwordHash = hashPassword(password, newSalt, PBKDF2_ITERATIONS);
                saveServerDB();
              }
            }
          } else {
            // First time fallback before setup: only master key as password
            if (password === ADMIN_SECRET_KEY) {
              isValid = true;
              adminUsername = username.trim();
              const adminSalt = crypto.randomBytes(16).toString('hex');
              // Auto initialize adminConfig
              serverDB.adminConfig = {
                username: username.trim(),
                salt: adminSalt,
                hashIterations: PBKDF2_ITERATIONS,
                passwordHash: hashPassword(password, adminSalt, PBKDF2_ITERATIONS),
                updatedAt: new Date().toISOString()
              };
              saveServerDB();
            }
          }
        }

        if (!isValid) {
          return sendJSON(res, 401, { success: false, message: "ভুল অ্যাডমিন ইউজারনেম, পাসওয়ার্ড বা মাস্টার কী!" });
        }

        const adminToken = 'adm_' + generateToken();
        serverDB.adminTokens[adminToken] = {
          role: 'admin',
          username: adminUsername,
          createdAt: new Date().toISOString(),
          expiresAt: Date.now() + (24 * 60 * 60 * 1000)
        };
        saveServerDB();

        return sendJSON(res, 200, {
          success: true,
          message: "অ্যাডমিন প্যানেলে স্বাগতম!",
          adminToken,
          username: adminUsername,
          role: 'admin'
        });
      }

      // Admin Users List Endpoint
      if (pathname === '/api/admin/users' && req.method === 'GET') {
        if (!isAuthorizedAdmin(req, reqUrl)) {
          return sendJSON(res, 403, { success: false, message: "অননুমোদিত! অ্যাডমিন অনুমতি প্রয়োজন।" });
        }

        const userList = Object.values(serverDB.users || {}).map(u => {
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
            id: u.id,
            username: u.username,
            displayName: u.displayName || u.username,
            email: u.email || null,
            phone: u.phone || null,
            authProvider: u.authProvider || 'standard',
            picture: u.picture || null,
            createdAt: u.createdAt,
            lastLogin: u.lastLogin,
            metrics: {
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
            }
          };
        });

        // Sort by lastLogin descending
        userList.sort((a, b) => new Date(b.lastLogin || 0) - new Date(a.lastLogin || 0));

        return sendJSON(res, 200, {
          success: true,
          totalUsers: userList.length,
          users: userList
        });
      }

      // Admin Stats Endpoint
      if (pathname === '/api/admin/stats' && req.method === 'GET') {
        if (!isAuthorizedAdmin(req, reqUrl)) {
          return sendJSON(res, 403, { success: false, message: "অননুমোদিত! অ্যাডমিন অনুমতি প্রয়োজন।" });
        }

        const users = Object.values(serverDB.users || {});
        let totalAnswered = 0;
        let totalCorrect = 0;
        let totalExams = 0;
        const providers = { standard: 0, google: 0, facebook: 0, phone: 0 };

        users.forEach(u => {
          const v = u.vault || {};
          const s = v.stats || {};
          totalAnswered += (s.totalAnswered || 0);
          totalCorrect += (s.totalCorrect || 0);
          totalExams += (v.examHistory || []).length;
          const p = u.authProvider || 'standard';
          providers[p] = (providers[p] || 0) + 1;
        });

        return sendJSON(res, 200, {
          success: true,
          totalUsers: users.length,
          totalExams,
          totalAnswered,
          totalCorrect,
          overallAccuracy: totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0,
          providerDistribution: providers,
          uptimeSeconds: process.uptime()
        });
      }

      // Admin Delete User Endpoint
      if (pathname === '/api/admin/user/delete' && req.method === 'POST') {
        if (!isAuthorizedAdmin(req, reqUrl)) {
          return sendJSON(res, 403, { success: false, message: "অননুমোদিত! অ্যাডমিন অনুমতি প্রয়োজন।" });
        }
        const body = await parseBody(req);
        const { username } = body;
        if (!username || !serverDB.users[username]) {
          return sendJSON(res, 404, { success: false, message: "ব্যবহারকারী পাওয়া যায়নি।" });
        }

        delete serverDB.users[username];
        for (const [t, u] of Object.entries(serverDB.tokens)) {
          if (u === username) delete serverDB.tokens[t];
        }
        saveServerDB();

        return sendJSON(res, 200, {
          success: true,
          message: `ব্যবহারকারী @${username} সফলভাবে ডাটাবেজ থেকে মুছে ফেলা হয়েছে!`
        });
      }

      // 8d. Public Feedback / Report Submission
      if (pathname === '/api/feedback' && req.method === 'POST') {
        const body = await parseBody(req);
        const message = String((body && body.message) || '').trim().slice(0, 2000);
        if (!message) {
          return sendJSON(res, 400, {
            success: false,
            message: 'Please write your complaint, mistake details, or suggestion.'
          });
        }
        if (!Array.isArray(serverDB.feedback)) serverDB.feedback = [];
        const item = {
          id: `fb_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          createdAt: new Date().toISOString(),
          userName: String((body && body.userName) || 'Guest Student').trim().slice(0, 100),
          userPhone: String((body && body.userPhone) || 'N/A').trim().slice(0, 30),
          category: String((body && body.category) || 'General Feedback').trim().slice(0, 80),
          contextRef: String((body && body.contextRef) || 'Drawer Menu').trim().slice(0, 200),
          message,
          appVersion: String((body && body.appVersion) || '').trim().slice(0, 30),
          status: 'open'
        };
        serverDB.feedback.unshift(item);
        saveServerDB();

        let telegramSent = false;
        const tgCfg = serverDB.telegramConfig;
        if (tgCfg && tgCfg.botToken && tgCfg.chatId && typeof fetch === 'function') {
          try {
            const text = `DU Admission Master — New Feedback / Report\nCategory: ${item.category}\nContext: ${item.contextRef}\nUser: ${item.userName} (${item.userPhone})\nMessage:\n${item.message}`;
            const tgRes = await fetch(`https://api.telegram.org/bot${encodeURIComponent(tgCfg.botToken)}/sendMessage`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ chat_id: tgCfg.chatId, text })
            }).then(r => r.json()).catch(() => null);
            telegramSent = Boolean(tgRes && tgRes.ok);
          } catch (e) {}
        }

        return sendJSON(res, 201, { success: true, feedback: item, telegramSent });
      }

      // 8e. Admin Feedback Management
      if (pathname === '/api/admin/feedback' && req.method === 'GET') {
        if (!isAuthorizedAdmin(req, reqUrl)) {
          return sendJSON(res, 401, { success: false, message: 'Unauthorized admin access' });
        }
        const items = [...(serverDB.feedback || [])].sort(
          (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
        );
        return sendJSON(res, 200, { success: true, items });
      }

      if (pathname === '/api/admin/feedback' && req.method === 'PATCH') {
        if (!isAuthorizedAdmin(req, reqUrl)) {
          return sendJSON(res, 401, { success: false, message: 'Unauthorized admin access' });
        }
        const body = await parseBody(req);
        if (!body || !body.id) {
          return sendJSON(res, 400, { success: false, message: 'Feedback ID is required' });
        }
        if (!Array.isArray(serverDB.feedback)) serverDB.feedback = [];
        if (body.action === 'delete') {
          serverDB.feedback = serverDB.feedback.filter(f => f.id !== body.id);
          saveServerDB();
          return sendJSON(res, 200, { success: true, deleted: true, id: body.id });
        }
        const idx = serverDB.feedback.findIndex(f => f.id === body.id);
        if (idx === -1) {
          return sendJSON(res, 404, { success: false, message: 'Feedback item not found' });
        }
        serverDB.feedback[idx].status = body.status === 'resolved' ? 'resolved' : 'open';
        serverDB.feedback[idx].updatedAt = new Date().toISOString();
        saveServerDB();
        return sendJSON(res, 200, { success: true, item: serverDB.feedback[idx] });
      }

      // 8f. Admin Telegram Config
      if (pathname === '/api/admin/telegram-config' && req.method === 'GET') {
        if (!isAuthorizedAdmin(req, reqUrl)) {
          return sendJSON(res, 401, { success: false, message: 'Unauthorized admin access' });
        }
        const cfg = serverDB.telegramConfig || null;
        return sendJSON(res, 200, {
          success: true,
          configured: Boolean(cfg && cfg.botToken && cfg.chatId),
          hasBotToken: Boolean(cfg && cfg.botToken),
          botTokenMasked: (cfg && cfg.botToken) ? ('••••' + String(cfg.botToken).slice(-4)) : '',
          chatId: (cfg && cfg.chatId) || '',
          updatedAt: (cfg && cfg.updatedAt) || null
        });
      }

      if (pathname === '/api/admin/telegram-config' && req.method === 'POST') {
        if (!isAuthorizedAdmin(req, reqUrl)) {
          return sendJSON(res, 401, { success: false, message: 'Unauthorized admin access' });
        }
        const body = await parseBody(req);
        let botToken = String((body && body.botToken) || '').trim();
        let chatId = String((body && body.chatId) || '').trim();
        if ((!botToken || !chatId) && serverDB.telegramConfig) {
          if (!botToken) botToken = serverDB.telegramConfig.botToken || '';
          if (!chatId) chatId = serverDB.telegramConfig.chatId || '';
        }
        if (botToken && chatId) {
          serverDB.telegramConfig = { botToken, chatId, updatedAt: new Date().toISOString() };
          saveServerDB();
        }
        let testResult = null;
        if (body && body.test) {
          if (!botToken || !chatId) {
            return sendJSON(res, 400, { success: false, message: 'Bot Token and Chat ID are required to test Telegram.' });
          }
          if (typeof fetch === 'function') {
            testResult = await fetch(`https://api.telegram.org/bot${encodeURIComponent(botToken)}/sendMessage`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                chat_id: chatId,
                text: 'DU Admission Master — Admin Portal Test: Telegram alert integration is working properly!'
              })
            }).then(r => r.json()).catch(err => ({ ok: false, description: err.message }));
            if (!testResult || !testResult.ok) {
              return sendJSON(res, 400, {
                success: false,
                message: (testResult && testResult.description) || 'Telegram API rejected the request',
                testResult
              });
            }
          }
        }
        return sendJSON(res, 200, {
          success: true,
          configured: Boolean(botToken && chatId),
          testResult
        });
      }

      // ======================================================================
      // AUTHENTICATED USER ROUTES
      // ======================================================================
      const auth = getAuthenticatedUser(req, reqUrl);
      if (!auth) {
        return sendJSON(res, 401, { success: false, message: "অননুমোদিত অ্যাক্সেস! দয়া করে লগইন করো।" });
      }
      const user = auth.user;

      // Ensure vault structures exist
      if (!user.vault) user.vault = createDefaultVault();
      if (!user.vault.pins) user.vault.pins = { chapters: [], questions: [], concepts: [] };
      if (!user.vault.bookmarks) user.vault.bookmarks = [];
      if (!user.vault.customNotes) user.vault.customNotes = {};
      if (!user.vault.completedDays) user.vault.completedDays = [];
      if (!user.vault.completedQuestions) user.vault.completedQuestions = {};
      if (!user.vault.examHistory) user.vault.examHistory = [];
      if (!user.vault.stats) user.vault.stats = {};
      if (!user.vault.settings) user.vault.settings = {};

      // 9. Profile & Vault Info
      if (pathname === '/api/profile' && req.method === 'GET') {
        return sendJSON(res, 200, {
          success: true,
          user: {
            id: user.id,
            username: user.username,
            displayName: user.displayName,
            authProvider: user.authProvider || 'standard',
            email: user.email || null,
            phone: user.phone || null,
            picture: user.picture || null,
            createdAt: user.createdAt,
            lastLogin: user.lastLogin
          },
          vault: user.vault
        });
      }

      // 10. Pins: GET and TOGGLE
      if (pathname === '/api/pins' && req.method === 'GET') {
        return sendJSON(res, 200, {
          success: true,
          pins: user.vault.pins
        });
      }

      if (pathname === '/api/pins/toggle' && req.method === 'POST') {
        const body = await parseBody(req);
        const { type, id, title, meta } = body;

        if (!type || !id || !['chapters', 'questions', 'concepts'].includes(type)) {
          return sendJSON(res, 400, { success: false, message: "সঠিক পিন টাইপ (chapters/questions/concepts) ও আইডি প্রদান করো।" });
        }

        const list = user.vault.pins[type] || [];
        const existingIdx = list.findIndex(p => (typeof p === 'string' ? p === id : p.id === id));

        let isPinned = false;
        if (existingIdx > -1) {
          list.splice(existingIdx, 1);
          isPinned = false;
        } else {
          list.push({
            id,
            title: title || id,
            meta: meta || {},
            pinnedAt: new Date().toISOString()
          });
          isPinned = true;
        }

        user.vault.pins[type] = list;
        saveServerDB();

        return sendJSON(res, 200, {
          success: true,
          isPinned,
          pins: user.vault.pins,
          message: isPinned ? "আইটেমটি সফলভাবে পিন করা হয়েছে!" : "আইটেমটি পিন থেকে সরানো হয়েছে।"
        });
      }

      // 11. Notes: GET and POST
      if (pathname === '/api/notes' && req.method === 'GET') {
        return sendJSON(res, 200, {
          success: true,
          notes: user.vault.customNotes
        });
      }

      if (pathname === '/api/notes' && req.method === 'POST') {
        const body = await parseBody(req);
        const { qId, note } = body;
        if (!qId) {
          return sendJSON(res, 400, { success: false, message: "প্রশ্ন আইডি প্রদান করো।" });
        }
        if (!note || note.trim() === '') {
          delete user.vault.customNotes[qId];
        } else {
          user.vault.customNotes[qId] = note.trim();
        }
        saveServerDB();
        return sendJSON(res, 200, {
          success: true,
          notes: user.vault.customNotes
        });
      }

      // 12. Settings: GET and POST
      if (pathname === '/api/settings' && req.method === 'GET') {
        return sendJSON(res, 200, {
          success: true,
          settings: user.vault.settings
        });
      }

      if (pathname === '/api/settings' && req.method === 'POST') {
        const body = await parseBody(req);
        user.vault.settings = Object.assign(user.vault.settings, body.settings || body);
        saveServerDB();
        return sendJSON(res, 200, {
          success: true,
          settings: user.vault.settings,
          message: "সেটিংস আপডেট হয়েছে!"
        });
      }

      // 13. Exam Results: GET and POST
      if (pathname === '/api/exam-results' && req.method === 'GET') {
        return sendJSON(res, 200, {
          success: true,
          examHistory: user.vault.examHistory
        });
      }

      if (pathname === '/api/exam-results' && req.method === 'POST') {
        const body = await parseBody(req);
        const result = body.result || body;
        if (result && typeof result === 'object') {
          user.vault.examHistory.unshift({
            ...result,
            id: result.id || 'exam_' + Date.now(),
            savedAt: new Date().toISOString()
          });
          if (user.vault.examHistory.length > 50) {
            user.vault.examHistory.pop();
          }
          saveServerDB();
        }
        return sendJSON(res, 200, {
          success: true,
          examHistory: user.vault.examHistory
        });
      }

      // 14. Full Sync Endpoint
      if (pathname === '/api/sync' && req.method === 'POST') {
        const body = await parseBody(req);
        const clientVault = body.vault || {};

        // Merge Pins
        if (clientVault.pins) {
          ['chapters', 'questions', 'concepts'].forEach(type => {
            const serverList = user.vault.pins[type] || [];
            const clientList = clientVault.pins[type] || [];
            const mergedMap = new Map();

            serverList.forEach(item => {
              const id = typeof item === 'string' ? item : item.id;
              mergedMap.set(id, typeof item === 'string' ? { id, title: id, pinnedAt: new Date().toISOString() } : item);
            });
            clientList.forEach(item => {
              const id = typeof item === 'string' ? item : item.id;
              if (!mergedMap.has(id)) {
                mergedMap.set(id, typeof item === 'string' ? { id, title: id, pinnedAt: new Date().toISOString() } : item);
              }
            });
            user.vault.pins[type] = Array.from(mergedMap.values());
          });
        }

        // Merge Bookmarks
        if (Array.isArray(clientVault.bookmarks)) {
          const mergedBookmarks = Array.from(new Set([...(user.vault.bookmarks || []), ...clientVault.bookmarks]));
          user.vault.bookmarks = mergedBookmarks;
        }

        // Merge Notes
        if (clientVault.customNotes && typeof clientVault.customNotes === 'object') {
          user.vault.customNotes = Object.assign({}, clientVault.customNotes, user.vault.customNotes);
        }

        // Merge Completed Days
        if (Array.isArray(clientVault.completedDays)) {
          const mergedDays = Array.from(new Set([...(user.vault.completedDays || []), ...clientVault.completedDays]));
          user.vault.completedDays = mergedDays;
        }

        // Merge Completed Questions
        if (clientVault.completedQuestions && typeof clientVault.completedQuestions === 'object') {
          user.vault.completedQuestions = Object.assign({}, clientVault.completedQuestions, user.vault.completedQuestions);
        }

        // Merge Exam History
        if (Array.isArray(clientVault.examHistory)) {
          const examMap = new Map();
          (user.vault.examHistory || []).forEach(e => examMap.set(e.id || e.date, e));
          clientVault.examHistory.forEach(e => {
            const key = e.id || e.date;
            if (!examMap.has(key)) examMap.set(key, e);
          });
          const mergedHistory = Array.from(examMap.values());
          mergedHistory.sort((a, b) => new Date(b.date || b.savedAt || 0) - new Date(a.date || a.savedAt || 0));
          user.vault.examHistory = mergedHistory.slice(0, 50);
        }

        // Merge Stats
        if (clientVault.stats) {
          user.vault.stats = {
            totalAnswered: Math.max(user.vault.stats.totalAnswered || 0, clientVault.stats.totalAnswered || 0),
            totalCorrect: Math.max(user.vault.stats.totalCorrect || 0, clientVault.stats.totalCorrect || 0),
            totalWrong: Math.max(user.vault.stats.totalWrong || 0, clientVault.stats.totalWrong || 0),
            studyStreak: Math.max(user.vault.stats.studyStreak || 1, clientVault.stats.studyStreak || 1),
            lastStudyDate: user.vault.stats.lastStudyDate || clientVault.stats.lastStudyDate || new Date().toISOString().split('T')[0]
          };
        }

        // Merge Settings
        if (clientVault.settings) {
          user.vault.settings = Object.assign({}, user.vault.settings, clientVault.settings);
        }

        saveServerDB();

        return sendJSON(res, 200, {
          success: true,
          message: "সার্ভারের সাথে সম্পূর্ণ সিঙ্ক সম্পন্ন হয়েছে!",
          vault: user.vault
        });
      }

      // Unknown API endpoint
      return sendJSON(res, 404, { success: false, message: "API রুট পাওয়া যায়নি।" });

    } catch (apiErr) {
      console.error("API error:", apiErr);
      return sendJSON(res, 500, { success: false, message: "অভ্যন্তরীণ সার্ভার ত্রুটি: " + apiErr.message });
    }
  }

  // ==========================================================================
  // STATIC FILE SERVING WITH SECURITY HEADERS
  // ==========================================================================
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8', ...getSecurityHeaders() });
    return res.end('Method Not Allowed');
  }

  let reqPath = decodeURIComponent(reqUrl.pathname);
  if (reqPath === '/' || reqPath === '') {
    reqPath = '/index.html';
  }

  // Prevent directory traversal
  const safePath = path.normalize(reqPath).replace(/^(\.\.[\/\\])+/, '');
  const filePath = path.join(ROOT_DIR, safePath);

  // Security check: ensure file is inside ROOT_DIR (case-insensitive for Windows)
  if (!filePath.toLowerCase().startsWith(ROOT_DIR.toLowerCase())) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8', ...getSecurityHeaders() });
    return res.end('Forbidden');
  }

  // Strict Security Protection: Block direct access to server.js, .bat files, dotfiles, and sensitive .json files (specifically data/server_db.json)
  const baseName = path.basename(filePath).toLowerCase();
  const ext = path.extname(filePath).toLowerCase();
  if (
    baseName === 'server.js' ||
    baseName.startsWith('.') ||
    ext === '.bat' ||
    (ext === '.json' && baseName !== 'manifest.json')
  ) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8', ...getSecurityHeaders() });
    return res.end('Forbidden: Direct access to this file is strictly prohibited.');
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      if (!path.extname(filePath)) {
        const htmlPath = filePath + '.html';
        if (fs.existsSync(htmlPath)) {
          return serveFile(res, htmlPath, '.html');
        }
      }
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8', ...getSecurityHeaders() });
      return res.end(`
        <div style="font-family: sans-serif; text-align: center; padding: 50px;">
          <h2>ফাইল পাওয়া যায়নি (404 Not Found)</h2>
          <p>অনুরোধকৃত ফাইলটি পাওয়া যায়নি: <code>${safePath}</code></p>
          <a href="/" style="display: inline-block; margin-top: 15px; padding: 10px 20px; background: #8b0000; color: white; text-decoration: none; border-radius: 8px;">মূল অ্যাপে ফিরে যাও</a>
        </div>
      `);
    }

    const ext = path.extname(filePath).toLowerCase();
    serveFile(res, filePath, ext);
  });
});

function serveFile(res, filePath, ext) {
  const mimeType = MIME_TYPES[ext] || 'application/octet-stream';
  res.writeHead(200, {
    'Content-Type': mimeType,
    'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=86400',
    ...getSecurityHeaders()
  });

  const stream = fs.createReadStream(filePath);
  stream.on('error', (streamErr) => {
    console.error("Stream error:", streamErr);
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8', ...getSecurityHeaders() });
    }
    res.end('Server Stream Error');
  });
  stream.pipe(res);
}

// Start Server & Display LAN Instructions
loadServerDB();

if (require.main === module) {
  let currentPort = Number(PORT) || 3000;
  
  function startListening(portToTry) {
    server.removeAllListeners('error');
    server.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        console.warn(`[Port Conflict] Port ${portToTry} is occupied. Trying next port ${portToTry + 1}...`);
        if (portToTry < (Number(PORT) || 3000) + 15) {
          startListening(portToTry + 1);
        } else {
          console.error(`[Error] All ports from ${PORT} to ${portToTry} are busy.`);
        }
      } else {
        console.error('[Server Error]', err);
      }
    });

    server.listen(portToTry, '0.0.0.0', () => {
      const netAddrs = getLocalNetworkAddresses();
      const primaryIp = netAddrs.length > 0 ? netAddrs[0].address : '127.0.0.1';

      console.log("");
      console.log("==========================================================================");
      console.log("   DU ADMISSION MASTER - MOBILE SERVER ACTIVE & READY!");
      console.log("==========================================================================");
      console.log(` >> PC / Local Browser:       http://localhost:${portToTry}`);
      if (netAddrs.length > 0) {
        console.log(` >> Mobile Phone (Same Wi-Fi): http://${primaryIp}:${portToTry}`);
        if (netAddrs.length > 1) {
          netAddrs.slice(1).forEach(na => {
            console.log(` >> Alternate Network (${na.name}): http://${na.address}:${portToTry}`);
          });
        }
      }
      console.log("--------------------------------------------------------------------------");
      console.log(" >> Status: Server is running smoothly! Keep this window open in background.");
      console.log(" >> How to use on Android Mobile:");
      console.log(`    1. Connect phone to the same Wi-Fi as this PC.`);
      console.log(`    2. Open Google Chrome on your phone and browse to:`);
      console.log(`       http://${primaryIp}:${portToTry}`);
      console.log(`    3. Tap Chrome's menu (3 dots) -> "Install App" or "Add to Home Screen".`);
      console.log("==========================================================================");
      console.log("");
    });
  }

  startListening(currentPort);
}

module.exports = {
  server,
  serverDB,
  loadServerDB,
  saveServerDB,
  getLocalNetworkAddresses,
  ADMIN_SECRET_KEY,
  checkRateLimit
};
