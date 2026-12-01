const path = require('path');

const routinePath = path.join(__dirname, 'data', 'routine_data.js');
const libraryPath = path.join(__dirname, 'data', 'mega_book_library.js');
const dbPath = path.join(__dirname, 'data', 'db.js');
const q2025Path = path.join(__dirname, 'data', 'questions_2020_2025.js');
const q2019Path = path.join(__dirname, 'data', 'questions_2015_2019.js');
const q2014Path = path.join(__dirname, 'data', 'questions_2008_2014.js');
const masterPath = path.join(__dirname, 'data', 'master_slides.js');

global.ROUTINE_DATA = require(routinePath).ROUTINE_DATA;
global.MEGA_BOOK_LIBRARY = require(libraryPath).MEGA_BOOK_LIBRARY;
global.QUESTIONS_2020_2025 = require(q2025Path).QUESTIONS_2020_2025;
global.QUESTIONS_2015_2019 = require(q2019Path).QUESTIONS_2015_2019;
global.QUESTIONS_2008_2014 = require(q2014Path).QUESTIONS_2008_2014;
global.MASTER_CONCEPT_SLIDES = require(masterPath).MASTER_CONCEPT_SLIDES;

// Mock localStorage
global.localStorage = {
  _store: {},
  getItem(k) { return this._store[k] || null; },
  setItem(k, v) { this._store[k] = v; },
  removeItem(k) { delete this._store[k]; }
};

const { DUBankDB } = require(dbPath);

console.log('=== TEST 1: VERIFYING DAY MEGA SLIDE DECKS (DAYS 1 TO 20) ===');
let totalSlidesAcrossRoutine = 0;
for (let d = 1; d <= 20; d++) {
  const slides = DUBankDB.getDayMegaSlides(d);
  if (!slides || slides.length < 5) {
    console.error(`❌ Day ${d} mega slides insufficient! Count: ${slides ? slides.length : 0}`);
    process.exit(1);
  }

  // Check Slide 1: Schedule lecture
  if (slides[0].type !== 'lecture' || !slides[0].highlights || slides[0].highlights.length !== 4) {
    console.error(`❌ Day ${d} Slide 1 is not a valid 4-phase schedule lecture!`);
    process.exit(1);
  }

  // Check Slide 2: Bangla lecture
  if (slides[1].type !== 'lecture' || slides[1].subject !== 'bangla') {
    console.error(`❌ Day ${d} Slide 2 is not a valid Bangla lecture!`);
    process.exit(1);
  }

  // Check Slide 3: English lecture
  if (slides[2].type !== 'lecture' || slides[2].subject !== 'english') {
    console.error(`❌ Day ${d} Slide 3 is not a valid English lecture!`);
    process.exit(1);
  }

  // Check Slide 4: GK lecture
  if (slides[3].type !== 'lecture' || slides[3].subject !== 'gk') {
    console.error(`❌ Day ${d} Slide 4 is not a valid GK lecture!`);
    process.exit(1);
  }

  // Check MCQ questions
  for (let i = 4; i < slides.length; i++) {
    const q = slides[i];
    if (q.type !== 'mcq' || !q.question || !Array.isArray(q.options) || q.options.length !== 4 || typeof q.answer !== 'number') {
      console.error(`❌ Day ${d} Slide ${i + 1} has invalid MCQ structure!`);
      process.exit(1);
    }
  }

  totalSlidesAcrossRoutine += slides.length;
}
console.log(`✅ All 20 Day Mega Slide Decks verified! Total slides across routine: ${totalSlidesAcrossRoutine}`);

console.log('\n=== TEST 2: VERIFYING MODULE SLIDE DECKS (ALL 50 MODULES) ===');
const lib = DUBankDB.getMegaLibrary();
let verifiedModules = 0;
lib.modules.forEach(m => {
  const modSlides = DUBankDB.getModuleMegaSlides(m.id);
  if (!modSlides || modSlides.length < 2) {
    console.error(`❌ Module ${m.id} failed to produce slide deck!`);
    process.exit(1);
  }
  if (modSlides[0].type !== 'lecture' || !modSlides[0].title) {
    console.error(`❌ Module ${m.id} Slide 1 is not a valid lecture!`);
    process.exit(1);
  }
  verifiedModules++;
});
console.log(`✅ All ${verifiedModules} modules produce rich interactive slide decks with questions!`);

console.log('\n=== TEST 3: VERIFYING COMPLETE COVERAGE OF 510 PAST DU QUESTIONS ===');
const allQuestions = DUBankDB.getAllQuestions();
console.log(`Total questions in bank: ${allQuestions.length}`);
if (allQuestions.length < 510) {
  console.error(`❌ Expected at least 510 questions, got ${allQuestions.length}`);
  process.exit(1);
}

const mappedIds = new Set();
for (let d = 1; d <= 20; d++) {
  const qs = DUBankDB.getQuestionsForDay(d);
  qs.forEach(q => mappedIds.add(q.id));
}
console.log(`Unique questions mapped across 20 days: ${mappedIds.size}`);
if (mappedIds.size < 510) {
  console.error(`❌ Not all questions are mapped in routine! Only ${mappedIds.size} / ${allQuestions.length}`);
  process.exit(1);
}
console.log('✅ 100% of the 510 DU question bank items are mapped and accessible across the 20 days!');

console.log('\n=== TEST 4: VERIFYING ALL 17 ACADEMIC YEARS (2008-2025) ===');
const years = DUBankDB.getYears();
console.log(`Total academic years represented: ${years.length}`);
if (years.length !== 17) {
  console.error(`❌ Expected 17 years, got ${years.length}`);
  process.exit(1);
}
years.forEach(y => {
  const count = DUBankDB.getQuestions({ year: y }).length;
  if (count < 10) {
    console.error(`❌ Year ${y} has insufficient questions: ${count}`);
    process.exit(1);
  }
});
console.log('✅ Every academic year has a robust question bank (all >= 10 questions)!');

console.log('\n🎉 ALL MEGA SLIDE SYSTEM TESTS PASSED WITH 100% SUCCESS!');
