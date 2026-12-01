const fs = require('fs');

function replaceAuthStrings(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  content = content.replace(
    'নতুন একাউন্ট (Register)',
    'Create Account'
  );
  content = content.replace(
    'নতুন অ্যাকাউন্ট (Register)',
    'Create Account'
  );
  content = content.replace(
    'ইউজারনেম (Username):',
    'Username:'
  );
  content = content.replace(
    'যেমন: student_du2026',
    'e.g. student_du2026'
  );
  content = content.replace(
    'পাসওয়ার্ড (Password):',
    'Password:'
  );
  content = content.replace(
    'কমপক্ষে ৪ অক্ষর',
    'Min 4 characters'
  );
  content = content.replace(
    '🔒 লোকাল সুরক্ষিত ভল্ট ও সার্ভার ক্লাউড সিঙ্ক সক্রিয়',
    '🔒 Secure Offline Vault & Cloud Sync Active'
  );
  content = content.replace(
    'পূর্ণ নাম (Full Name):',
    'Full Name:'
  );
  content = content.replace(
    'যেমন: তানভীর আহমেদ',
    'e.g. Hameem Mahmud'
  );
  content = content.replace(
    'যেমন: হামিম মাহমুদ',
    'e.g. Hameem Mahmud'
  );

  fs.writeFileSync(filePath, content, 'utf8');
  console.log('Cleaned:', filePath);
}

replaceAuthStrings('C:/Users/ASDI/.gemini/antigravity/scratch/du-admission-master/index.html');
replaceAuthStrings('C:/Users/ASDI/.gemini/antigravity/scratch/du-admission-master/js/app.js');
