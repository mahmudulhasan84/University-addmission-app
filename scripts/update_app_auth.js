const fs = require('fs');

const appPath = 'C:/Users/ASDI/.gemini/antigravity/scratch/du-admission-master/js/app.js';
let app = fs.readFileSync(appPath, 'utf8');

// Update auth modal HTML inside js/app.js
app = app.replace('<span>গুগল দিয়ে লগইন করো (Google)</span>', '<span>Continue with Google</span>');
app = app.replace('<span>ফেসবুক দিয়ে লগইন করো (Facebook)</span>', '<span>Continue with Facebook</span>');
app = app.replace('<span>মোবাইল নাম্বার দিয়ে লগইন করো (OTP)</span>', '<span>Continue with Phone (OTP)</span>');
app = app.replace(
  '১১ ডিজিটের মোবাইল নাম্বার প্রদান করো। ফোনে একটি ওটিপি (OTP) পাঠানো হবে।',
  'Enter your 11-digit mobile number. A 6-digit verification code will be sent.'
);
app = app.replace('মোবাইল নাম্বার (Phone):', 'Phone Number:');
app = app.replace('তোমার নাম (ঐচ্ছিক):', 'Full Name (Optional):');
app = app.replace('<span>ওটিপি কোড পাঠাও</span> <span>➔</span>', '<span>Send Verification Code</span> <span>➔</span>');
app = app.replace('<span>যাচাই ও প্রবেশ করো</span> <span>➔</span>', '<span>Verify & Sign In</span> <span>➔</span>');
app = app.replace('পুনরায় ওটিপি পাঠাও', 'Resend Code');
app = app.replace('ফিরে যাও</button>', 'Back</button>');
app = app.replace('← অন্যান্য লগইন মাধ্যমে ফিরে যাও', '← Back to all sign in options');
app = app.replace('বা ইউজারনেম ও পাসওয়ার্ড দিয়ে', 'or continue with username & password');
app = app.replace('Full Name (নাম):', 'Full Name:');
app = app.replace('Username (ব্যবহারকারীর নাম):', 'Username:');
app = app.replace('Password (পাসওয়ার্ড):', 'Password:');
app = app.replace('Student Profile (শিক্ষার্থী প্রোফাইল)', 'Student Profile');

fs.writeFileSync(appPath, app, 'utf8');
console.log('✅ Updated auth modal strings in js/app.js');
