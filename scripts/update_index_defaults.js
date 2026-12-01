const fs = require('fs');

const htmlPath = 'C:/Users/ASDI/.gemini/antigravity/scratch/du-admission-master/index.html';
let html = fs.readFileSync(htmlPath, 'utf8');

// 1. Study reminder
html = html.replace(
  '<span class="study-reminder-text" id="studyReminderText">আজকের স্টাডি রুটিন শেষ করো!</span>',
  '<span class="study-reminder-text" id="studyReminderText">Daily Study Goal: Keep your study streak active today!</span>'
);
html = html.replace(
  '<button class="study-reminder-btn" onclick="App.dismissReminder()">ঠিক আছে</button>',
  '<button class="study-reminder-btn" onclick="App.dismissReminder()">Got It</button>'
);

// 2. Auth Modal
html = html.replace(
  '<span>গুগল দিয়ে লগইন করো (Google)</span>',
  '<span>Continue with Google</span>'
);
html = html.replace(
  '<span>ফেসবুক দিয়ে লগইন করো (Facebook)</span>',
  '<span>Continue with Facebook</span>'
);
html = html.replace(
  '<span>মোবাইল নাম্বার দিয়ে লগইন করো (OTP)</span>',
  '<span>Continue with Phone (OTP)</span>'
);
html = html.replace(
  '১১ ডিজিটের মোবাইল নাম্বার প্রদান করো। ফোনে একটি ওটিপি (OTP) পাঠানো হবে।',
  'Enter your 11-digit mobile number. A 6-digit OTP code will be sent to your phone.'
);
html = html.replace(
  '<label style="font-size: 12px; font-weight: 600; color: var(--text-secondary); display: block; margin-bottom: 4px;">মোবাইল নাম্বার:</label>',
  '<label style="font-size: 12px; font-weight: 600; color: var(--text-secondary); display: block; margin-bottom: 4px;">Phone Number:</label>'
);
html = html.replace(
  '<label style="font-size: 12px; font-weight: 600; color: var(--text-secondary); display: block; margin-bottom: 4px;">তোমার পুরো নাম (ঐচ্ছিক):</label>',
  '<label style="font-size: 12px; font-weight: 600; color: var(--text-secondary); display: block; margin-bottom: 4px;">Full Name (Optional):</label>'
);
html = html.replace(
  '<span>ওটিপি কোড পাঠাও</span> <span>➔</span>',
  '<span>Send Verification Code</span> <span>➔</span>'
);
html = html.replace(
  '<span>যাচাই ও প্রবেশ করো</span> <span>➔</span>',
  '<span>Verify & Sign In</span> <span>➔</span>'
);
html = html.replace(
  'পুনরায় ওটিপি পাঠাও',
  'Resend Code'
);
html = html.replace(
  'মোবাইল নম্বর পরিবর্তন করো',
  'Change Phone Number'
);
html = html.replace(
  'অন্য মাধ্যমে লগইন করো',
  'Back to All Sign In Options'
);
html = html.replace(
  '<div class="auth-divider" id="authStandardDivider">বা ইউজারনেম ও পাসওয়ার্ড দিয়ে</div>',
  '<div class="auth-divider" id="authStandardDivider">or continue with username & password</div>'
);
html = html.replace(
  '<label style="font-size: 12px; font-weight: 600; color: var(--text-secondary); display: block; margin-bottom: 4px;">তোমার নাম (Name):</label>',
  '<label style="font-size: 12px; font-weight: 600; color: var(--text-secondary); display: block; margin-bottom: 4px;">Full Name:</label>'
);
html = html.replace(
  '<label style="font-size: 12px; font-weight: 600; color: var(--text-secondary); display: block; margin-bottom: 4px;">ইউজারনেম (Username):</label>',
  '<label style="font-size: 12px; font-weight: 600; color: var(--text-secondary); display: block; margin-bottom: 4px;">Username:</label>'
);
html = html.replace(
  '<label style="font-size: 12px; font-weight: 600; color: var(--text-secondary); display: block; margin-bottom: 4px;">পাসওয়ার্ড (Password):</label>',
  '<label style="font-size: 12px; font-weight: 600; color: var(--text-secondary); display: block; margin-bottom: 4px;">Password:</label>'
);

// 3. Admin Modal
html = html.replace(
  '<span>ঢাকা বিশ্ববিদ্যালয় ভর্তি অ্যাপ — অ্যাডমিন ডাটাবেজ ভিউয়ার</span>',
  '<span>DU Admission Master — Admin Database & Analytics</span>'
);
html = html.replace(
  'সরাসরি ব্যাকএন্ড ডাটাবেজ পর্যবেক্ষণ, ইউজার ট্র্যাকিং ও রেজাল্ট বিশ্লেষণ',
  'Real-time database tracking, user activity & performance analytics'
);
html = html.replace(
  '<h4 style="font-size: 16px; font-weight: 800; margin-bottom: 6px;">অ্যাডমিন মাস্টার কী প্রদান করো</h4>',
  '<h4 style="font-size: 16px; font-weight: 800; margin-bottom: 6px;">Enter Admin Access Key</h4>'
);
html = html.replace(
  'নিরাপত্তা কারণে শুধুমাত্র অ্যাডমিনিস্ট্রেটর এই ডাটাবেজ ও ইউজার তালিকা দেখতে পারবেন।',
  'Authorized administrator access only.'
);
html = html.replace(
  '<span>প্রবেশ করো (Unlock Admin)</span>',
  '<span>Unlock Admin Console</span>'
);
html = html.replace(
  'placeholder="🔍 নাম, ইউজারনেম বা ফোন দিয়ে খোঁজো..."',
  'placeholder="🔍 Search by student name, username or phone..."'
);
html = html.replace(
  '<option value="all">সকল মাধ্যম (All Auth)</option>',
  '<option value="all">All Providers</option>'
);
html = html.replace(
  '<option value="google">গুগল (Google)</option>',
  '<option value="google">Google</option>'
);
html = html.replace(
  '<option value="facebook">ফেসবুক (Facebook)</option>',
  '<option value="facebook">Facebook</option>'
);
html = html.replace(
  '<option value="phone">মোবাইল ওটিপি (Phone)</option>',
  '<option value="phone">Phone OTP</option>'
);
html = html.replace(
  '<option value="standard">স্ট্যান্ডার্ড / লোকাল</option>',
  '<option value="standard">Standard Account</option>'
);
html = html.replace(
  '<span>🔄 রিফ্রেশ</span>',
  '<span>🔄 Refresh</span>'
);
html = html.replace(
  '<th>শিক্ষার্থী</th>',
  '<th>Student</th>'
);
html = html.replace(
  '<th>লগইন মাধ্যম</th>',
  '<th>Provider</th>'
);
html = html.replace(
  '<th>যোগদান ও শেষ সক্রিয়</th>',
  '<th>Joined & Active</th>'
);
html = html.replace(
  '<th>রুটিন অগ্রগতি</th>',
  '<th>Routine Progress</th>'
);
html = html.replace(
  '<th>প্রশ্ন সমাধান</th>',
  '<th>Questions Solved</th>'
);
html = html.replace(
  '<th>ধারাবাহিকতা</th>',
  '<th>Study Streak</th>'
);
html = html.replace(
  '<th>পিন ও নোটস</th>',
  '<th>Pins & Notes</th>'
);
html = html.replace(
  '<th>অ্যাকশন</th>',
  '<th>Actions</th>'
);

// 4. Written Modal & Phone Guide
html = html.replace(
  '✍️ ঢাকা বিশ্ববিদ্যালয় লিখিত প্রশ্ন ও সমাধান',
  '✍️ DU Written Questions & Solutions'
);
html = html.replace(
  'জ্ঞানমূলক, অনুধাবনমূলক ও সংক্ষিপ্ত প্রশ্নোত্তর',
  'Knowledge, Comprehension & Short Answer Models'
);
html = html.replace(
  '<span>বন্ধ করো (Close)</span>',
  '<span>Close</span>'
);
html = html.replace(
  '<span>অ্যান্ড্রয়েড ফোনে ব্যবহারের গাইড</span>',
  '<span>Android Installation Guide</span>'
);
html = html.replace(
  '<span>বুঝেছি, ধন্যবাদ!</span>',
  '<span>Got It, Thanks!</span>'
);

fs.writeFileSync(htmlPath, html, 'utf8');
console.log('✅ Updated index.html successfully');
