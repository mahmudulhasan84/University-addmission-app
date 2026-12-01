const fs = require('fs');
const path = require('path');

const backup = JSON.parse(JSON.stringify(require('./data/mega_book_library.backup.js').MEGA_BOOK_LIBRARY));
const current = JSON.parse(JSON.stringify(require('./data/mega_book_library.js').MEGA_BOOK_LIBRARY));

const bMods = backup.modules;
const cMods = current.modules;

const clone = (obj) => JSON.parse(JSON.stringify(obj));

// 12 Prose:
const newBanglaProse = [
  clone(bMods.find(m => m.id === 'mod_bn_01')), // অপরিচিতা
  clone(bMods.find(m => m.id === 'mod_bn_02')), // বিলাসী
  clone(cMods.find(m => m.title && m.title.includes('বাংলার নব লেখক'))),
  clone(cMods.find(m => m.title && m.title.includes('সাহিত্যে খেলা'))),
  clone(bMods.find(m => m.id === 'mod_bn_05')), // মাসি-পিসি
  clone(cMods.find(m => m.title && m.title.includes('অর্ধাঙ্গী'))),
  clone(bMods.find(m => m.id === 'mod_bn_07')), // রেইনকোট
  clone(cMods.find(m => m.title && m.title.includes('যৌবনের গান'))),
  clone(cMods.find(m => m.title && m.title.includes('জীবন ও বৃক্ষ'))),
  clone(cMods.find(m => m.title && m.title.includes('গন্তব্য কাবুল'))),
  clone(cMods.find(m => m.title && m.title.includes('কপিলদাস মুমু'))),
  clone(cMods.find(m => m.title && m.title.includes('নেকলেস')))
];

newBanglaProse.forEach((m, i) => {
  m.id = 'mod_bn_' + String(i + 1).padStart(2, '0');
  m.paper = '1st';
  m.subCategory = 'prose';
  m.bookId = 'book_bangla';
});

// 12 Poetry:
const newBanglaPoem = [
  clone(bMods.find(m => m.id === 'mod_bn_08')), // সোনার তরী
  clone(bMods.find(m => m.id === 'mod_bn_09')), // বিদ্রোহী
  clone(cMods.find(m => m.title && m.title.includes('প্রতিদান'))),
  clone(cMods.find(m => m.title && m.title.includes('তাহারেই পড়ে মনে'))),
  clone(cMods.find(m => m.title && m.title.includes('আঠারো বছর বয়স'))),
  clone(cMods.find(m => m.title && m.title.includes('ফেব্রুয়ারি ১৯৬৯'))),
  clone(bMods.find(m => m.id === 'mod_bn_12')), // আমি কিংবদন্তির কথা বলছি
  clone(cMods.find(m => m.title && m.title.includes('ঋতু বর্ণন'))),
  clone(cMods.find(m => m.title && m.title.includes('বিভীষণের প্রতি মেঘনাদ'))),
  clone(cMods.find(m => m.title && m.title.includes('সুচেতনা'))),
  clone(cMods.find(m => m.title && m.title.includes('পদ্মা'))),
  clone(cMods.find(m => m.title && m.title.includes('প্রত্যাবর্তনের লজ্জা')))
];

newBanglaPoem.forEach((m, i) => {
  m.id = 'mod_bn_' + String(i + 13).padStart(2, '0');
  m.paper = '1st';
  m.subCategory = 'poetry';
  m.bookId = 'book_bangla';
});

// 2 Co-Text:
const newBanglaCotext = [
  clone(bMods.find(m => m.id === 'mod_bn_14')), // লালসালু
  clone(bMods.find(m => m.id === 'mod_bn_13'))  // সিরাজউদ্দৌলা
];
newBanglaCotext[0].id = 'mod_bn_25';
newBanglaCotext[0].paper = '1st';
newBanglaCotext[0].subCategory = 'cotext';
newBanglaCotext[0].bookId = 'book_bangla';

newBanglaCotext[1].id = 'mod_bn_26';
newBanglaCotext[1].paper = '1st';
newBanglaCotext[1].subCategory = 'cotext';
newBanglaCotext[1].bookId = 'book_bangla';

// 8 Grammar:
const rawGrammar = bMods.filter(m => m.id >= 'mod_bn_15' && m.id <= 'mod_bn_22');
const newBanglaGrammar = rawGrammar.map(m => clone(m));
newBanglaGrammar.forEach((m, i) => {
  m.id = 'mod_bn_' + String(i + 27).padStart(2, '0');
  m.paper = '2nd';
  m.subCategory = (i === 7) ? 'written' : 'grammar';
  m.bookId = 'book_bangla';
});

const mergedBangla = [...newBanglaProse, ...newBanglaPoem, ...newBanglaCotext, ...newBanglaGrammar];
console.log('Merged Bangla modules count:', mergedBangla.length);

// English modules (20)
const mergedEnglish = bMods.filter(m => m.bookId === 'book_english').map(m => clone(m));
mergedEnglish.forEach((m, i) => {
  m.paper = i < 10 ? '1st' : '2nd';
  m.subCategory = i < 10 ? 'eft_text' : (i === 19 ? 'written' : 'grammar');
});

// GK modules (20)
const mergedGK = bMods.filter(m => m.bookId === 'book_gk').map(m => clone(m));
mergedGK.forEach((m, i) => {
  m.paper = 'general';
  m.subCategory = i < 10 ? 'bangladesh' : (i < 16 ? 'international' : 'basic_recent');
  // Enhance module 10 with July 24 Revolution
  if (i === 9) {
    m.title = 'গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধান ও জুলাই বিপ্লব ২০২৪';
    m.subtitle = '১৫৩ অনুচ্ছেদ, ১৭ সংশোধনী ও জুলাই-আগস্ট ঐতিহাসিক গণঅভ্যুত্থান';
    m.tag = 'বাংলাদেশ বিষয়াবলি (সংবিধান ও জুলাই বিপ্লব)';
  }
});

const finalLib = {
  books: current.books,
  modules: [...mergedBangla, ...mergedEnglish, ...mergedGK]
};

const fileCode = '// ==========================================================================\n' +
'// ঢাকা বিশ্ববিদ্যালয় ভর্তি পরীক্ষা ২০২৬-২৭ (বি ইউনিট): ৩টি মূল বইয়ের মেগা লাইব্রেরি\n' +
'// সর্বমোট ৭৪টি অধ্যায়ের প্রতিটিতে পূর্ণাঙ্গ ৭-স্লাইড ইন্টারঅ্যাক্টিভ ডেক (মোট ৫১৮টি স্লাইড)\n' +
'// অনুমোদিত: NCTB ২৮ সেপ্টেম্বর ২০২৬ সরকারি পাঠ্যসূচি ও ঢাবি কলা, আইন ও সামাজিক বিজ্ঞান নির্দেশিকা\n' +
'// ==========================================================================\n\n' +
'const MEGA_BOOK_LIBRARY = ' + JSON.stringify(finalLib, null, 2) + ';\n\n' +
'if (typeof module !== \'undefined\' && module.exports) {\n' +
'  module.exports = { MEGA_BOOK_LIBRARY };\n' +
'}\n';

fs.writeFileSync('data/mega_book_library.js', fileCode, 'utf8');
console.log('Successfully wrote merged data/mega_book_library.js with ' + finalLib.modules.length + ' modules!');
