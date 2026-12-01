const path = require('path');
const fs = require('fs');

const libraryPath = path.join(__dirname, 'data', 'mega_book_library.js');
const dbPath = path.join(__dirname, 'data', 'db.js');
const routinePath = path.join(__dirname, 'data', 'routine_data.js');

global.MEGA_BOOK_LIBRARY = require(libraryPath).MEGA_BOOK_LIBRARY;
global.ROUTINE_DATA = require(routinePath).ROUTINE_DATA;

// Mock localStorage
global.localStorage = {
  _store: {},
  getItem(k) { return this._store[k] || null; },
  setItem(k, v) { this._store[k] = v; },
  removeItem(k) { delete this._store[k]; }
};

const { DUBankDB } = require(dbPath);

console.log('=== TEST 1: VERIFYING ALL 62 CHAPTER SLIDE DECKS ACROSS 3 BOOKS ===');
const lib = DUBankDB.getMegaLibrary();
if (!lib.modules || lib.modules.length !== 62) {
  console.error(`❌ Expected 62 modules, got ${lib.modules ? lib.modules.length : 0}`);
  process.exit(1);
}

let totalChapterSlides = 0;
let banglaDeckCount = 0;
let englishDeckCount = 0;
let gkDeckCount = 0;

lib.modules.forEach((mod, idx) => {
  const slides = DUBankDB.getModuleMegaSlides(mod.id);
  if (!slides || slides.length < 7) {
    console.error(`❌ Module ${mod.id} (${mod.title}) has insufficient slides: ${slides ? slides.length : 0}`);
    process.exit(1);
  }

  // Slide 1 must be theory lecture
  if (slides[0].type !== 'lecture' || !slides[0].title) {
    console.error(`❌ Module ${mod.id} Slide 1 is not a valid theory lecture!`);
    process.exit(1);
  }

  // Slide 2 must be deep dive / rules / characters / facts
  if (slides[1].type !== 'lecture' || !slides[1].title) {
    console.error(`❌ Module ${mod.id} Slide 2 is not a valid deep dive!`);
    process.exit(1);
  }

  // Slide 3 must be traps / confusion buster
  if (slides[2].type !== 'lecture' || !slides[2].title) {
    console.error(`❌ Module ${mod.id} Slide 3 is not a valid trap resolver!`);
    process.exit(1);
  }

  // Slide 4 must be DU high yield
  if (slides[3].type !== 'lecture' || !slides[3].title) {
    console.error(`❌ Module ${mod.id} Slide 4 is not a valid DU special!`);
    process.exit(1);
  }

  // Slide 5, 6, 7 must be MCQs
  for (let s = 4; s < slides.length; s++) {
    const q = slides[s];
    if (q.type !== 'mcq' || !q.question || !Array.isArray(q.options) || q.options.length !== 4 || typeof q.answer !== 'number') {
      console.error(`❌ Module ${mod.id} Slide ${s + 1} has invalid MCQ format!`);
      process.exit(1);
    }
  }

  if (mod.bookId === 'book_bangla') banglaDeckCount++;
  if (mod.bookId === 'book_english') englishDeckCount++;
  if (mod.bookId === 'book_gk') gkDeckCount++;

  totalChapterSlides += slides.length;
});

console.log(`✅ All 62 chapter slide decks verified!`);
console.log(`   - Bangla chapters: ${banglaDeckCount}/22 (Total slides: ${banglaDeckCount * 7})`);
console.log(`   - English chapters: ${englishDeckCount}/20 (Total slides: ${englishDeckCount * 7})`);
console.log(`   - GK chapters: ${gkDeckCount}/20 (Total slides: ${gkDeckCount * 7})`);
console.log(`   - Grand Total Chapter Slides: ${totalChapterSlides}`);

if (banglaDeckCount !== 22 || englishDeckCount !== 20 || gkDeckCount !== 20 || totalChapterSlides !== 434) {
  console.error(`❌ Chapter or slide count mismatch!`);
  process.exit(1);
}

console.log('\n=== TEST 2: VERIFYING 20-DAY ROUTINE FULL 3-SUBJECT CHAPTER COVERAGE ===');
let fullCoverageDays = 0;
for (let d = 1; d <= 20; d++) {
  const bn = lib.modules.filter(m => (m.day === d || (m.days && m.days.includes(d))) && m.bookId === 'book_bangla');
  const en = lib.modules.filter(m => (m.day === d || (m.days && m.days.includes(d))) && m.bookId === 'book_english');
  const gk = lib.modules.filter(m => (m.day === d || (m.days && m.days.includes(d))) && m.bookId === 'book_gk');

  if (bn.length === 0 || en.length === 0 || gk.length === 0) {
    console.error(`❌ Day ${d} is missing chapter slide decks! Bangla=${bn.length}, English=${en.length}, GK=${gk.length}`);
    process.exit(1);
  }
  fullCoverageDays++;
}
console.log(`✅ All ${fullCoverageDays}/20 routine days have 100% active chapter slide decks across Bangla, English & GK!`);

console.log('\n=== TEST 3: VERIFYING STANDALONE BUNDLES IN DOWNLOADS ===');
const bundlePath1 = 'C:/Users/ASDI/Downloads/ঢাকা_বিশ্ববিদ্যালয়_মেগা_ভর্তি_সহায়িকা_অ্যাপ.html';
const bundlePath2 = 'C:/Users/ASDI/Downloads/ঢাকা_বিশ্ববিদ্যালয়_ভর্তি_প্রশ্নব্যাংক_২০০৮_২০২৫.html';

[bundlePath1, bundlePath2].forEach(p => {
  if (!fs.existsSync(p)) {
    console.error(`❌ Bundle file missing: ${p}`);
    process.exit(1);
  }
  const content = fs.readFileSync(p, 'utf8');
  if (!content.includes('mod_en_20') || !content.includes('mod_gk_20') || !content.includes('mod_en_15_s1_theory')) {
    console.error(`❌ Bundle ${p} is missing updated 62-chapter slide data!`);
    process.exit(1);
  }
  console.log(`✅ Verified standalone bundle: ${path.basename(p)} (${(fs.statSync(p).size / 1024).toFixed(1)} KB) with complete 62-chapter (434-slide) textbook system!`);
});

console.log('\n🎉 ALL 3 TEXTBOOKS CHAPTER SLIDE DECK TESTS PASSED WITH 100% SUCCESS!');
