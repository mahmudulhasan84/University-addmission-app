// ==========================================================================
// Comprehensive Verification Suite: 20-Day Routine & 3 Mega Books Library
// ==========================================================================

const fs = require('fs');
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

console.log('=== TEST 1: VERIFYING 20-DAY ROUTINE COMPLETENESS ===');
const routine = DUBankDB.get20DayRoutine();
console.log(`Total Days in Routine: ${routine.length}`);
if (routine.length !== 20) {
  console.error('❌ Expected exactly 20 days in routine, found:', routine.length);
  process.exit(1);
}

for (let d = 1; d <= 20; d++) {
  const day = DUBankDB.getDayRoutine(d);
  if (!day) {
    console.error(`❌ Missing Day ${d}`);
    process.exit(1);
  }
  if (!day.title || !day.schedule || !day.bangla || !day.english || !day.gk) {
    console.error(`❌ Incomplete structure in Day ${d}`);
    process.exit(1);
  }
  if (!day.schedule.morning || !day.schedule.midday || !day.schedule.evening || !day.schedule.night) {
    console.error(`❌ Incomplete schedule phases in Day ${d}`);
    process.exit(1);
  }
}
console.log('✅ All 20 days verified with 4-phase schedules, Bangla, English & GK modules!');

console.log('\n=== TEST 2: TESTING DAY COMPLETION & PROGRESS TRACKING ===');
const initialCompleted = DUBankDB.getCompletedDaysCount();
console.log('Initial completed days:', initialCompleted);

const toggle1 = DUBankDB.toggleDayCompleted(1);
if (!toggle1 || !DUBankDB.isDayCompleted(1)) {
  console.error('❌ Failed to mark Day 1 as completed');
  process.exit(1);
}
console.log('Day 1 completed status:', DUBankDB.isDayCompleted(1));

const toggle2 = DUBankDB.toggleDayCompleted(1);
if (toggle2 || DUBankDB.isDayCompleted(1)) {
  console.error('❌ Failed to unmark Day 1');
  process.exit(1);
}
console.log('Day 1 unmark status verified:', DUBankDB.isDayCompleted(1));

console.log('\n=== TEST 3: VERIFYING 3 MEGA BOOKS LIBRARY ===');
const lib = DUBankDB.getMegaLibrary();
console.log(`Total Books: ${lib.books.length}`);
console.log(`Total Modules across all 3 books: ${lib.modules.length}`);

if (lib.books.length !== 3) {
  console.error('❌ Expected 3 books in Mega Library, found:', lib.books.length);
  process.exit(1);
}

const bookIds = lib.books.map(b => b.id);
['book_bangla', 'book_english', 'book_gk'].forEach(expectedId => {
  if (!bookIds.includes(expectedId)) {
    console.error(`❌ Missing book: ${expectedId}`);
    process.exit(1);
  }
});
console.log('✅ All 3 books (Joykoli Bangla Bichitra, English For Competitive Exam, DU GK Master) are present!');

console.log('\n=== TEST 4: VERIFYING BOOK SEARCH & FILTERING ===');
const banglaFilter = DUBankDB.getMegaLibrary({ bookId: 'book_bangla' });
console.log(`Bangla modules: ${banglaFilter.modules.length}`);
if (banglaFilter.modules.length === 0) {
  console.error('❌ No Bangla modules found');
  process.exit(1);
}

const englishFilter = DUBankDB.getMegaLibrary({ bookId: 'book_english' });
console.log(`English modules: ${englishFilter.modules.length}`);
if (englishFilter.modules.length === 0) {
  console.error('❌ No English modules found');
  process.exit(1);
}

const gkFilter = DUBankDB.getMegaLibrary({ bookId: 'book_gk' });
console.log(`GK modules: ${gkFilter.modules.length}`);
if (gkFilter.modules.length === 0) {
  console.error('❌ No GK modules found');
  process.exit(1);
}

// Search test
const sirajSearch = DUBankDB.getMegaLibrary({ search: 'সিরাজউদ্দৌলা' });
console.log(`Search for সিরাজউদ্দৌলা returned: ${sirajSearch.modules.length} modules`);
if (sirajSearch.modules.length === 0) {
  console.error('❌ Search for সিরাজউদ্দৌলা failed');
  process.exit(1);
}

const inversionSearch = DUBankDB.getMegaLibrary({ search: 'Inversion' });
console.log(`Search for Inversion returned: ${inversionSearch.modules.length} modules`);
if (inversionSearch.modules.length === 0) {
  console.error('❌ Search for Inversion failed');
  process.exit(1);
}

const muktijuddhoSearch = DUBankDB.getMegaLibrary({ search: 'বীরশ্রেষ্ঠ' });
console.log(`Search for বীরশ্রেষ্ঠ returned: ${muktijuddhoSearch.modules.length} modules`);
if (muktijuddhoSearch.modules.length === 0) {
  console.error('❌ Search for বীরশ্রেষ্ঠ failed');
  process.exit(1);
}

console.log('\n=== TEST 5: VERIFYING DAY-TO-QUESTION BANK MAPPING ===');
for (let d = 1; d <= 20; d++) {
  const dayQs = DUBankDB.getQuestionsForDay(d);
  if (!dayQs || dayQs.length === 0) {
    console.error(`❌ No questions mapped for Day ${d}`);
    process.exit(1);
  }
}
console.log('✅ Every single day from Day 1 to Day 20 has active questions mapped for instant slide practice!');

console.log('\n🎉 ALL 20-DAY ROUTINE & 3 MEGA BOOKS VERIFICATION TESTS PASSED 100% SUCCESSFULLY!');
