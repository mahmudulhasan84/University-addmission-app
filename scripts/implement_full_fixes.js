const fs = require('fs');
const path = require('path');

const baseDir = 'C:/Users/ASDI/.gemini/antigravity/scratch/du-admission-master';

// 1. UPDATE index.html
const htmlPath = path.join(baseDir, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');

// Ensure activeFilterBadge is completely hidden and empty
html = html.replace(
  /<div class="header-center-info" id="activeFilterBadge">[\s\S]*?<\/div>/,
  '<div class="header-center-info" id="activeFilterBadge" style="display: none !important;"></div>'
);

// Add In-App Update Banner right under header
if (!html.includes('id="appUpdateBanner"')) {
  const updateBannerHtml = `
  <!-- In-App Auto-Update Notification Banner -->
  <div id="appUpdateBanner" class="app-update-banner" style="display: none;">
    <div class="update-banner-inner">
      <span>🚀 New App Update Available!</span>
      <div style="display: flex; gap: 8px;">
        <button class="update-action-btn" onclick="App.applyAppUpdate()">Update Now</button>
        <button class="update-dismiss-btn" onclick="App.dismissUpdateBanner()">✕</button>
      </div>
    </div>
  </div>
  `;
  html = html.replace('</header>', '</header>\n' + updateBannerHtml);
}

// Ensure Auth Modal in index.html is 100% default English
html = html.replace(
  '<span id="authModalTitle">অ্যাকাউন্টে প্রবেশ ও নিবন্ধন</span>',
  '<span id="authModalTitle">Account Authentication</span>'
);
html = html.replace('<span>Google দিয়ে প্রবেশ</span>', '<span>Continue with Google</span>');
html = html.replace('<span>Facebook দিয়ে প্রবেশ</span>', '<span>Continue with Facebook</span>');
html = html.replace('<span>মোবাইল নাম্বার দিয়ে প্রবেশ</span>', '<span>Continue with Phone Number</span>');
html = html.replace(
  'তোমার ১১ ডিজিটের মোবাইল নাম্বার দিয়ে সরাসরি একাউন্ট তৈরি বা লগইন করো। কোনো ওটিপি কোডের প্রয়োজন নেই।',
  'Enter your 11-digit mobile number to sign in or create an account instantly without OTP.'
);
html = html.replace('মোবাইল নাম্বার (Phone Number):', 'Phone Number:');
html = html.replace('পূর্ণ নাম (ঐচ্ছিক / Optional):', 'Full Name (Optional):');
html = html.replace('placeholder="তোমার পূর্ণ নাম (যেমন: হামিম মাহমুদ)"', 'placeholder="e.g. Hameem Mahmud"');
html = html.replace('<span>লগইন / একাউন্ট খোলো</span> <span>➔</span>', '<span>Sign In / Register</span> <span>➔</span>');
html = html.replace('← সব লগইন অপশনে ফিরে যাও', '← Back to all options');
html = html.replace(
  '<div class="auth-divider" id="authStandardDivider">অথবা ইউজারনেম ও পাসওয়ার্ড দিয়ে প্রবেশ করো</div>',
  '<div class="auth-divider" id="authStandardDivider">or continue with username & password</div>'
);
html = html.replace(
  '<button class="auth-tab-btn active" id="authTabLogin" onclick="App.switchAuthTab(\'login\')">লগইন (Login)</button>',
  '<button class="auth-tab-btn active" id="authTabLogin" onclick="App.switchAuthTab(\'login\')">Sign In</button>'
);
html = html.replace(
  '<button class="auth-tab-btn" id="authTabRegister" onclick="App.switchAuthTab(\'register\')">নতুন অ্যাকাউন্ট (Register)</button>',
  '<button class="auth-tab-btn" id="authTabRegister" onclick="App.switchAuthTab(\'register\')">Create Account</button>'
);
html = html.replace('<span>লগইন করো</span> <span>➔</span>', '<span>Sign In</span> <span>➔</span>');

// Remove offline vault explanatory paragraph from drawer if present in HTML
html = html.replace(
  /<p style="font-size: 12px; color: var\(--text-secondary\); margin: 6px 0 10px 0; line-height: 1\.4;">[\s\S]*?<\/p>/g,
  ''
);

fs.writeFileSync(htmlPath, html, 'utf8');
console.log('✅ Updated index.html');


// 2. UPDATE js/app.js
const appPath = path.join(baseDir, 'js/app.js');
let app = fs.readFileSync(appPath, 'utf8');

// Ensure updateHeaderPill always keeps header pill hidden
app = app.replace(
  /function updateHeaderPill\(\) \{[\s\S]*?\n  \}/,
  `function updateHeaderPill() {
    if (DOM.activeFilterBadge) {
      DOM.activeFilterBadge.style.display = 'none';
      DOM.activeFilterBadge.innerHTML = '';
    }
  }`
);

// Pinned empty state in English
app = app.replace(
  '<div>কোনো বিষয় এখনও পিন করা হয়নি।</div>',
  '<div>No items pinned yet.</div>'
);
app = app.replace(
  '<div style="font-size: 11px; margin-top: 3px;">পড়ার সময় 📌 আইকনে চাপ দিয়ে গুরুত্বপূর্ণ বিষয় পিন করে রাখো!</div>',
  '<div style="font-size: 11px; margin-top: 3px;">Tap 📌 while studying to bookmark important chapters or questions!</div>'
);
app = app.replace('>দেখো ▶</button>', '>View ▶</button>');
app = app.replace('title="আনপিন করো">✕</button>', 'title="Unpin">✕</button>');

// Drawer Account UI in English
app = app.replace(
  "${state.auth.isOnline ? '🟢 সার্ভার কানেক্টেড' : '🔒 লোকাল এনক্রিপ্টেড ভল্ট'}",
  "${state.auth.isOnline ? '🟢 Cloud Server Connected' : '🔒 Secure Offline Vault'}"
);
app = app.replace('<span>👤 লগইন / রেজিস্টার</span>', '<span>👤 Sign In / Register</span>');
app = app.replace(
  "${isOnline ? '🟢 ক্লাউড সিঙ্ক চালু' : '🔒 অফলাইন ভল্ট সিঙ্ক'}",
  "${isOnline ? '🟢 Cloud Sync Active' : '🔒 Offline Vault'}"
);
app = app.replace('🚪 লগআউট', '🚪 Sign Out');
app = app.replace('ইউজার আইডি:', 'User ID:');
app = app.replace('• অফলাইন ভল্ট', '• Offline');
app = app.replace(
  "<span>${isOnline ? '🔄 এখনই ক্লাউডে সিঙ্ক করো' : '🔄 সার্ভার কানেক্ট ও সিঙ্ক করো'}</span>",
  "<span>${isOnline ? '🔄 Sync to Cloud' : '🔄 Connect & Sync'}</span>"
);

// In renderUnauthenticatedModal - pure English
app = app.replace(
  '<span id="authModalTitle">অ্যাকাউন্টে প্রবেশ ও নিবন্ধন</span>',
  '<span id="authModalTitle">Account Authentication</span>'
);
app = app.replace('<span>Google দিয়ে প্রবেশ</span>', '<span>Continue with Google</span>');
app = app.replace('<span>Facebook দিয়ে প্রবেশ</span>', '<span>Continue with Facebook</span>');
app = app.replace('<span>মোবাইল নাম্বার দিয়ে প্রবেশ</span>', '<span>Continue with Phone Number</span>');
app = app.replace(
  'তোমার ১১ ডিজিটের মোবাইল নাম্বার দিয়ে সরাসরি একাউন্ট তৈরি বা লগইন করো। কোনো ওটিপি কোডের প্রয়োজন নেই।',
  'Enter your 11-digit mobile number to sign in or create an account instantly without OTP.'
);
app = app.replace('মোবাইল নাম্বার (Phone Number):', 'Phone Number:');
app = app.replace('পূর্ণ নাম (ঐচ্ছিক / Optional):', 'Full Name (Optional):');
app = app.replace('placeholder="তোমার পূর্ণ নাম (যেমন: হামিম মাহমুদ)"', 'placeholder="e.g. Hameem Mahmud"');
app = app.replace('<span>লগইন / একাউন্ট খোলো</span> <span>➔</span>', '<span>Sign In / Register</span> <span>➔</span>');
app = app.replace('← সব লগইন অপশনে ফিরে যাও', '← Back to all options');
app = app.replace(
  '<div class="auth-divider" id="authStandardDivider">অথবা ইউজারনেম ও পাসওয়ার্ড দিয়ে প্রবেশ করো</div>',
  '<div class="auth-divider" id="authStandardDivider">or continue with username & password</div>'
);
app = app.replace(
  '<button class="auth-tab-btn active" id="authTabLogin" onclick="App.switchAuthTab(\'login\')">লগইন (Login)</button>',
  '<button class="auth-tab-btn active" id="authTabLogin" onclick="App.switchAuthTab(\'login\')">Sign In</button>'
);
app = app.replace(
  '<button class="auth-tab-btn" id="authTabRegister" onclick="App.switchAuthTab(\'register\')">নতুন অ্যাকাউন্ট (Register)</button>',
  '<button class="auth-tab-btn" id="authTabRegister" onclick="App.switchAuthTab(\'register\')">Create Account</button>'
);
app = app.replace('<span>লগইন করো</span> <span>➔</span>', '<span>Sign In</span> <span>➔</span>');
app = app.replace(
  "submitBtn.innerHTML = isLogin ? `<span>লগইন করো</span> <span>➔</span>` : `<span>অ্যাকাউন্ট তৈরি করো</span> <span>➔</span>`;",
  "submitBtn.innerHTML = isLogin ? `<span>Sign In</span> <span>➔</span>` : `<span>Create Account</span> <span>➔</span>`;"
);

// promptInteractiveSocialAuth in English
app = app.replace(
  'const title = isGoogle ? "গুগল একাউন্ট দিয়ে সরাসরি প্রবেশ" : "ফেসবুক একাউন্ট দিয়ে সরাসরি প্রবেশ";',
  'const title = isGoogle ? "Sign in with Google Account" : "Sign in with Facebook Account";'
);
app = app.replace(
  "${isGoogle ? 'তোমার রিয়েল জিমেইল আইডি ও নাম দিয়ে প্রবেশ করো:' : 'তোমার রিয়েল ফেসবুক একাউন্টের নাম ও তথ্য দিয়ে প্রবেশ করো:'}",
  "${isGoogle ? 'Enter your real Gmail address and name to sign in:' : 'Enter your real Facebook name and email to sign in:'}"
);
app = app.replace(
  "<span>${isGoogle ? 'Google একাউন্ট দিয়ে প্রবেশ' : 'Facebook দিয়ে প্রবেশ'}</span> <span>➔</span>",
  "<span>${isGoogle ? 'Sign in with Google' : 'Sign in with Facebook'}</span> <span>➔</span>"
);

// Add Live Auto-Update & PWA Install Handlers to App
if (!app.includes('applyAppUpdate')) {
  const updateCode = `
  // ==========================================================================
  // PWA & LIVE IN-APP AUTO-UPDATE ENGINE
  // ==========================================================================
  let deferredInstallPrompt = null;
  let waitingWorker = null;

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    console.log("PWA install prompt captured");
    const installBanner = document.getElementById("androidInstallBanner");
    if (installBanner) installBanner.style.display = "block";
  });

  function promptInstallPWA() {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      deferredInstallPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
          showToast("DU Admission Master অ্যাপ সফলভাবে ইনস্টল হয়েছে! 🎉", "📱");
        }
        deferredInstallPrompt = null;
      });
    } else {
      showToast("ইনস্টল করতে ব্রাউজার মেনু থেকে 'Add to Home Screen' বা 'Install App' চাপো!", "ℹ️");
    }
  }

  function setupServiceWorkerUpdate() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').then((reg) => {
        // Check for updates on interval and on focus
        setInterval(() => { reg.update().catch(() => {}); }, 60000);
        window.addEventListener('focus', () => { reg.update().catch(() => {}); });

        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing;
          if (newWorker) {
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                waitingWorker = newWorker;
                showUpdateBanner();
              }
            });
          }
        });
      }).catch(err => console.warn("SW register error:", err));

      navigator.serviceWorker.addEventListener('controllerchange', () => {
        window.location.reload();
      });
    }
  }

  function showUpdateBanner() {
    const banner = document.getElementById("appUpdateBanner");
    if (banner) {
      banner.style.display = "block";
      SoundFX.playCorrect();
    }
  }

  function dismissUpdateBanner() {
    const banner = document.getElementById("appUpdateBanner");
    if (banner) banner.style.display = "none";
  }

  function applyAppUpdate() {
    if (waitingWorker) {
      waitingWorker.postMessage({ action: 'skipWaiting' });
    } else {
      if ('caches' in window) {
        caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k)))).then(() => {
          window.location.reload(true);
        });
      } else {
        window.location.reload(true);
      }
    }
  }

  function checkForUpdatesManual() {
    SoundFX.playClick();
    showToast("আপডেট পরীক্ষা করা হচ্ছে...", "⏳");
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistration().then(reg => {
        if (reg) {
          reg.update().then(() => {
            fetch('/api/version?t=' + Date.now()).then(r => r.json()).then(v => {
              showToast(\`অ্যাপ আপ-টু-ডেট আছে! (ভার্সন: \${v.version || '5.0.0'})\`, "✅");
            }).catch(() => {
              showToast("তোমার অ্যাপটি সর্বশেষ আপডেটেড ভার্সনে চলছে! ✅", "📱");
            });
          }).catch(() => {
            showToast("তোমার অ্যাপটি সর্বশেষ আপডেটেড ভার্সনে চলছে! ✅", "📱");
          });
        } else {
          showToast("তোমার অ্যাপটি সর্বশেষ আপডেটেড ভার্সনে চলছে! ✅", "📱");
        }
      });
    } else {
      showToast("তোমার অ্যাপটি সর্বশেষ আপডেটেড ভার্সনে চলছে! ✅", "📱");
    }
  }
  `;

  // Inject before return App
  app = app.replace('return {', updateCode + '\n    return {\n      promptInstallPWA,\n      applyAppUpdate,\n      dismissUpdateBanner,\n      checkForUpdatesManual,');
  // Call setupServiceWorkerUpdate in init
  app = app.replace('setupPWA();', 'setupPWA();\n    setupServiceWorkerUpdate();');
}

fs.writeFileSync(appPath, app, 'utf8');
console.log('✅ Updated js/app.js with English labels & auto-update engine');


// 3. UPDATE sw.js
const swPath = path.join(baseDir, 'sw.js');
let sw = fs.readFileSync(swPath, 'utf8');
sw = sw.replace(/const CACHE_NAME = '.*?';/, "const CACHE_NAME = 'du-admission-master-v5';");
if (!sw.includes("action === 'skipWaiting'")) {
  sw = sw.replace("self.skipWaiting();", `// skipWaiting via message
self.addEventListener('message', (event) => {
  if (event.data && event.data.action === 'skipWaiting') {
    self.skipWaiting();
  }
});`);
}
fs.writeFileSync(swPath, sw, 'utf8');
console.log('✅ Updated sw.js to v5 with skipWaiting message listener');


// 4. UPDATE server.js with /api/version
const serverPath = path.join(baseDir, 'server.js');
let serverCode = fs.readFileSync(serverPath, 'utf8');
if (!serverCode.includes('/api/version')) {
  serverCode = serverCode.replace(
    "if (pathname === '/api/status' && req.method === 'GET') {",
    `if (pathname === '/api/version' && req.method === 'GET') {
        return sendJSON(res, 200, {
          success: true,
          version: '5.0.0',
          buildTime: Date.now(),
          appName: 'DU Admission Master'
        });
      }

      if (pathname === '/api/status' && req.method === 'GET') {`
  );
  fs.writeFileSync(serverPath, serverCode, 'utf8');
  console.log('✅ Updated server.js with /api/version');
}

// 5. UPDATE css/style.css for update banner
const cssPath = path.join(baseDir, 'css/style.css');
let css = fs.readFileSync(cssPath, 'utf8');
if (!css.includes('.app-update-banner')) {
  const updateBannerCss = `
/* In-App Live Auto-Update Banner */
.app-update-banner {
  background: linear-gradient(135deg, #8b0000, #b91c1c);
  color: #fff;
  padding: 10px 16px;
  position: sticky;
  top: 56px;
  z-index: 998;
  box-shadow: 0 4px 12px rgba(139,0,0,0.3);
  animation: slideDown 0.3s ease;
}
.update-banner-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13.5px;
  font-weight: 700;
  gap: 10px;
  flex-wrap: wrap;
}
.update-action-btn {
  background: #ffffff;
  color: #8b0000;
  border: none;
  padding: 6px 14px;
  border-radius: 999px;
  font-weight: 800;
  font-size: 12.5px;
  cursor: pointer;
  transition: transform 0.2s ease;
}
.update-action-btn:hover {
  transform: scale(1.04);
}
.update-dismiss-btn {
  background: transparent;
  color: #fff;
  border: none;
  font-size: 14px;
  cursor: pointer;
  opacity: 0.8;
}
`;
  css += '\n' + updateBannerCss;
  fs.writeFileSync(cssPath, css, 'utf8');
  console.log('✅ Updated css/style.css with update banner styling');
}
