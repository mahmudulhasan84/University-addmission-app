const fs = require('fs');

const htmlPath = 'C:/Users/ASDI/.gemini/antigravity/scratch/du-admission-master/index.html';
const appPath = 'C:/Users/ASDI/.gemini/antigravity/scratch/du-admission-master/js/app.js';

let html = fs.readFileSync(htmlPath, 'utf8');
let app = fs.readFileSync(appPath, 'utf8');

// 1. Remove 2008-2025 • B+D Unit • All Subjects from header in index.html
html = html.replace(
  /<div class="header-center-info" id="activeFilterBadge">[\s\S]*?<\/div>/,
  '<div class="header-center-info" id="activeFilterBadge" style="display: none;"></div>'
);

// 2. In js/app.js, make updateHeaderPill not display anything
app = app.replace(
  /function updateHeaderPill\(\) \{[\s\S]*?\n  \}/,
  `function updateHeaderPill() {
    if (DOM.activeFilterBadge) {
      DOM.activeFilterBadge.style.display = 'none';
      DOM.activeFilterBadge.innerHTML = '';
    }
  }`
);

// 3. In js/app.js, fix updateAuthUI to remove offline vault description and use pure English
app = app.replace(
  /<p style="font-size: 12px; color: var\(--text-secondary\); margin: 6px 0 10px 0; line-height: 1\.4;">[\s\S]*?<\/p>/,
  ''
);

app = app.replace(
  "${state.auth.isOnline ? '🟢 সার্ভার কানেক্টেড' : '🔒 লোকাল এনক্রিপ্টেড ভল্ট'}",
  "${state.auth.isOnline ? '🟢 Cloud Server Connected' : '🔒 Secure Offline Vault'}"
);

app = app.replace(
  '<span>👤 লগইন / রেজিস্টার</span>',
  '<span>👤 Sign In / Register</span>'
);

app = app.replace(
  "${isOnline ? '🟢 ক্লাউড সিঙ্ক চালু' : '🔒 অফলাইন ভল্ট সিঙ্ক'}",
  "${isOnline ? '🟢 Cloud Sync Active' : '🔒 Offline Vault'}"
);

app = app.replace(
  '🚪 লগআউট',
  '🚪 Sign Out'
);

app = app.replace(
  'ইউজার আইডি:',
  'User ID:'
);

app = app.replace(
  '• অফলাইন ভল্ট',
  '• Offline'
);

app = app.replace(
  "<span>${isOnline ? '🔄 এখনই ক্লাউডে সিঙ্ক করো' : '🔄 সার্ভার কানেক্ট ও সিঙ্ক করো'}</span>",
  "<span>${isOnline ? '🔄 Sync to Cloud' : '🔄 Connect & Sync'}</span>"
);

// 4. In js/app.js, fix pinned empty state to pure English
app = app.replace(
  '<div>কোনো বিষয় এখনও পিন করা হয়নি।</div>',
  '<div>No items pinned yet.</div>'
);

app = app.replace(
  '<div style="font-size: 11px; margin-top: 3px;">পড়ার সময় 📌 আইকনে চাপ দিয়ে গুরুত্বপূর্ণ বিষয় পিন করে রাখো!</div>',
  '<div style="font-size: 11px; margin-top: 3px;">Tap 📌 while studying to bookmark important chapters or questions!</div>'
);

app = app.replace(
  ">দেখো ▶</button>",
  ">View ▶</button>"
);

app = app.replace(
  'title="আনপিন করো">✕</button>',
  'title="Unpin">✕</button>'
);

// 5. In js/app.js, fix renderUnauthenticatedModal to pure English
app = app.replace(
  '<span id="authModalTitle">অ্যাকাউন্টে প্রবেশ ও নিবন্ধন</span>',
  '<span id="authModalTitle">Account Authentication</span>'
);

app = app.replace(
  '<span>Google দিয়ে প্রবেশ</span>',
  '<span>Continue with Google</span>'
);

app = app.replace(
  '<span>Facebook দিয়ে প্রবেশ</span>',
  '<span>Continue with Facebook</span>'
);

app = app.replace(
  '<span>মোবাইল নাম্বার দিয়ে প্রবেশ</span>',
  '<span>Continue with Phone Number</span>'
);

app = app.replace(
  'তোমার ১১ ডিজিটের মোবাইল নাম্বার দিয়ে সরাসরি একাউন্ট তৈরি বা লগইন করো। কোনো ওটিপি কোডের প্রয়োজন নেই।',
  'Enter your 11-digit mobile number to sign in or create an account instantly. No OTP needed.'
);

app = app.replace(
  '<label style="font-size: 12px; font-weight: 600; color: var(--text-secondary); display: block; margin-bottom: 4px;">মোবাইল নাম্বার (Phone Number):</label>',
  '<label style="font-size: 12px; font-weight: 600; color: var(--text-secondary); display: block; margin-bottom: 4px;">Phone Number:</label>'
);

app = app.replace(
  '<label style="font-size: 12px; font-weight: 600; color: var(--text-secondary); display: block; margin-bottom: 4px;">পূর্ণ নাম (ঐচ্ছিক / Optional):</label>',
  '<label style="font-size: 12px; font-weight: 600; color: var(--text-secondary); display: block; margin-bottom: 4px;">Full Name (Optional):</label>'
);

app = app.replace(
  'placeholder="তোমার পূর্ণ নাম (যেমন: হামিম মাহমুদ)"',
  'placeholder="e.g. Hameem Mahmud"'
);

app = app.replace(
  '<span>লগইন / একাউন্ট খোলো</span> <span>➔</span>',
  '<span>Sign In / Register</span> <span>➔</span>'
);

app = app.replace(
  '← সব লগইন অপশনে ফিরে যাও',
  '← Back to all options'
);

fs.writeFileSync(htmlPath, html, 'utf8');
fs.writeFileSync(appPath, app, 'utf8');
console.log('✅ Updated index.html and js/app.js header, drawer and modal strings');
