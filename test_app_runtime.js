// Runtime test for App controller and DUBankDB methods
const fs = require('fs');
const path = require('path');

const masterPath = path.join(__dirname, 'data', 'master_slides.js');
const q2025Path = path.join(__dirname, 'data', 'questions_2020_2025.js');
const q2019Path = path.join(__dirname, 'data', 'questions_2015_2019.js');
const q2014Path = path.join(__dirname, 'data', 'questions_2008_2014.js');
const dbPath = path.join(__dirname, 'data', 'db.js');

global.MASTER_CONCEPT_SLIDES = require(masterPath).MASTER_CONCEPT_SLIDES;
global.QUESTIONS_2020_2025 = require(q2025Path).QUESTIONS_2020_2025;
global.QUESTIONS_2015_2019 = require(q2019Path).QUESTIONS_2015_2019;
global.QUESTIONS_2008_2014 = require(q2014Path).QUESTIONS_2008_2014;

// Mock window, localStorage and AudioContext
global.localStorage = {
  _data: {},
  getItem(k) { return this._data[k] || null; },
  setItem(k, v) { this._data[k] = v; },
  removeItem(k) { delete this._data[k]; }
};

const { DUBankDB } = require(dbPath);

console.log('Testing DUBankDB full suite...');
const allQ = DUBankDB.getAllQuestions();
console.log('All questions count:', allQ.length);
if (allQ.length < 510) throw new Error('Expected at least 510 questions, found: ' + allQ.length);

// Test bookmark toggling
const firstId = allQ[0].id;
console.log('Initial bookmark status:', DUBankDB.isBookmarked(firstId));
DUBankDB.toggleBookmark(firstId);
console.log('After toggle 1:', DUBankDB.isBookmarked(firstId));
if (!DUBankDB.isBookmarked(firstId)) throw new Error('Bookmark toggle failed');
DUBankDB.toggleBookmark(firstId);
console.log('After toggle 2:', DUBankDB.isBookmarked(firstId));
if (DUBankDB.isBookmarked(firstId)) throw new Error('Bookmark remove failed');

// Test answer recording & stats
DUBankDB.recordAnswer(firstId, true);
DUBankDB.recordAnswer(allQ[1].id, false);
const stats = DUBankDB.getStats();
console.log('User stats:', stats.userStats);
if (stats.userStats.totalCorrect < 1 || stats.userStats.totalWrong < 1) throw new Error('Stats recording failed');

// Test exam result save
DUBankDB.saveExamResult({
  score: 45.25,
  total: 60,
  correct: 48,
  wrong: 11,
  negativeMarks: 2.75,
  timeTaken: 1800,
  year: '2024-2025',
  unit: 'B',
  subject: 'all'
});
const history = DUBankDB.getExamHistory();
console.log('Exam history count:', history.length);
if (history.length !== 1 || history[0].score !== 45.25) throw new Error('Exam history failed');

// Test notes
DUBankDB.saveCustomNote(firstId, 'Test note on this question');
const note = DUBankDB.getCustomNote(firstId);
if (note !== 'Test note on this question') throw new Error('Note failed');

// Test search filter
const banglaMatches = DUBankDB.getQuestions({ search: 'মধুসূদন' });
console.log('Search matches for মধুসূদন:', banglaMatches.length);
if (banglaMatches.length === 0) throw new Error('Search failed');

const englishMatches = DUBankDB.getQuestions({ search: 'Conditional' });
console.log('Search matches for Conditional:', englishMatches.length);
if (englishMatches.length === 0) throw new Error('English keyword search failed');

// Test Master Concepts categories
const allSlides = DUBankDB.getMasterSlides('all');
const banglaSlides = DUBankDB.getMasterSlides('bangla');
const englishSlides = DUBankDB.getMasterSlides('english');
const gkSlides = DUBankDB.getMasterSlides('gk');
console.log(`Master concepts counts: all=${allSlides.length}, bangla=${banglaSlides.length}, english=${englishSlides.length}, gk=${gkSlides.length}`);
if (allSlides.length !== 18 || banglaSlides.length !== 8 || englishSlides.length !== 6 || gkSlides.length !== 4) {
  throw new Error('Master slides category counts mismatch');
}

// Test Streak tracking
const streakRes = DUBankDB.updateStreak();
console.log('Streak result:', streakRes);
if (!streakRes || typeof streakRes.streak !== 'number') {
  throw new Error('Streak tracking test failed');
}

console.log('🎉 ALL RUNTIME & DATABASE TESTS PASSED WITH 100% SUCCESS!');
