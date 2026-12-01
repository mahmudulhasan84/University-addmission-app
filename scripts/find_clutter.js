const fs = require('fs');
const path = require('path');

const baseDir = 'C:/Users/ASDI/.gemini/antigravity/scratch/du-admission-master';
const files = [
  path.join(baseDir, 'data/routine_data.js'),
  path.join(baseDir, 'js/app.js'),
  path.join(baseDir, 'index.html'),
  path.join(baseDir, 'data/mega_book_library.js'),
  path.join(baseDir, 'data/master_slides.js')
];

const patterns = [
  'ফাউন্ডেশন',
  'উচ্চ নম্বর',
  'ভীতি',
  'সেলফ পেজ',
  'Self-Paced',
  'ক্লিক করে দিনের',
  'দিন নির্বাচন করো',
  '২০ দিনের মধ্যে',
  'সুশৃঙ্খল সিলেবাস',
  'রোডম্যাপ',
  '১২ ঘণ্টা',
  'সকাল/দুপুর'
];

files.forEach(f => {
  if (!fs.existsSync(f)) return;
  const content = fs.readFileSync(f, 'utf8');
  const lines = content.split('\n');
  lines.forEach((l, idx) => {
    patterns.forEach(p => {
      if (l.includes(p)) {
        console.log(`${path.basename(f)}:${idx+1} [${p}] => ${l.trim().slice(0, 120)}`);
      }
    });
  });
});
