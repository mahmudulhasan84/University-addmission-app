const fs = require('fs');
const path = require('path');

const srcDir = 'C:/Users/ASDI/.gemini/antigravity/scratch/du-admission-master';
const libPath = path.join(srcDir, 'data', 'mega_book_library.js');

const { MEGA_BOOK_LIBRARY } = require(libPath);
const { newEnglishModules, newGkModules } = require('./build_missing_12_chapters.js');

console.log('Original modules count:', MEGA_BOOK_LIBRARY.modules.length);

// Update book metadata
MEGA_BOOK_LIBRARY.books.forEach(b => {
  if (b.id === 'book_bangla') b.modulesCount = 22;
  if (b.id === 'book_english') b.modulesCount = 20;
  if (b.id === 'book_gk') b.modulesCount = 20;
});

// Update multi-day mappings for comprehensive routine coverage
MEGA_BOOK_LIBRARY.modules.forEach(m => {
  if (m.id === 'mod_bn_13') m.days = [15, 16];
  if (m.id === 'mod_bn_14') m.days = [17, 18];
  if (m.id === 'mod_bn_21') m.days = [14, 20];
  if (m.id === 'mod_bn_22') m.days = [16, 19];
  if (m.id === 'mod_en_05') m.days = [5, 6];
});

// Remove any existing duplicate definitions of the new modules if present
const newIds = new Set([...newEnglishModules.map(m => m.id), ...newGkModules.map(m => m.id)]);
MEGA_BOOK_LIBRARY.modules = MEGA_BOOK_LIBRARY.modules.filter(m => !newIds.has(m.id));

// Append new modules
MEGA_BOOK_LIBRARY.modules.push(...newEnglishModules);
MEGA_BOOK_LIBRARY.modules.push(...newGkModules);

console.log('Updated modules count:', MEGA_BOOK_LIBRARY.modules.length);

// Count slides
let totalSlides = 0;
let banglaCount = 0;
let englishCount = 0;
let gkCount = 0;

MEGA_BOOK_LIBRARY.modules.forEach(m => {
  if (m.bookId === 'book_bangla') banglaCount++;
  if (m.bookId === 'book_english') englishCount++;
  if (m.bookId === 'book_gk') gkCount++;
  totalSlides += (m.slides ? m.slides.length : 0);
});

console.log(`Bangla: ${banglaCount} modules, English: ${englishCount} modules, GK: ${gkCount} modules`);
console.log(`Total Slides across all chapters: ${totalSlides}`);

if (banglaCount !== 22 || englishCount !== 20 || gkCount !== 20 || totalSlides !== 434) {
  console.error('❌ Count mismatch!');
  process.exit(1);
}

const fileContent = `// ==========================================================================
// ঢাকা বিশ্ববিদ্যালয় ভর্তি পরীক্ষা: ৩টি মূল বইয়ের পূর্ণাঙ্গ মেগা লাইব্রেরি
// ১. জয়কলি বাংলা বিচিত্রা (১ম ও ২য় পত্র সম্পূর্ণ - ২২টি অধ্যায়)
// ২. English For Competitive Exam (সকল গ্রামার ও ভোকাবুলারি - ২০টি অধ্যায়)
// ৩. DU GK Master / Jubayer's GK & MP3 (বাংলাদেশ ও আন্তর্জাতিক সমগ্র - ২০টি অধ্যায়)
// সর্বমোট ৬২টি অধ্যায়ের প্রতিটিতে পূর্ণাঙ্গ ৭-স্লাইড ইন্টারঅ্যাক্টিভ ডেক (মোট ৪৩৪টি স্লাইড)
// ==========================================================================

const MEGA_BOOK_LIBRARY = ${JSON.stringify(MEGA_BOOK_LIBRARY, null, 2)};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { MEGA_BOOK_LIBRARY };
}
`;

fs.writeFileSync(libPath, fileContent, 'utf8');
console.log(`✅ Successfully updated ${libPath} with full 62 modules (434 slides)!`);
