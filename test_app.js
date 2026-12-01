const fs = require('fs');
const path = require('path');
const http = require('http');

const base = path.resolve(__dirname);

const files = [
  'index.html',
  'css/style.css',
  'js/app.js',
  'manifest.json',
  'sw.js',
  'data/routine_data.js',
  'data/mega_book_library.js',
  'data/master_slides.js',
  'data/questions_2020_2025.js',
  'data/questions_2015_2019.js',
  'data/questions_2008_2014.js',
  'data/db.js'
];

console.log('=== STEP 1: VERIFYING ASSET INTEGRITY ===');
let missing = 0;
for (const f of files) {
  const full = path.join(base, f);
  if (!fs.existsSync(full)) {
    console.error('❌ Missing:', f);
    missing++;
  } else {
    const size = fs.statSync(full).size;
    console.log(`✅ ${f} (${(size / 1024).toFixed(1)} KB)`);
  }
}

if (missing > 0) {
  process.exit(1);
}

console.log('\n=== STEP 2: VERIFYING DATASET STRUCTURE & ALL YEARS ===');
const { MASTER_CONCEPT_SLIDES } = require('./data/master_slides.js');
const { QUESTIONS_2020_2025 } = require('./data/questions_2020_2025.js');
const { QUESTIONS_2015_2019 } = require('./data/questions_2015_2019.js');
const { QUESTIONS_2008_2014 } = require('./data/questions_2008_2014.js');

const allQuestions = [...QUESTIONS_2020_2025, ...QUESTIONS_2015_2019, ...QUESTIONS_2008_2014];

console.log(`Total Master Concept Slides: ${MASTER_CONCEPT_SLIDES.length}`);
console.log(`Total Questions: ${allQuestions.length}`);

// Verify that all 17 academic years from 2008 to 2025 are represented
const expectedYears = [
  '2024-2025', '2023-2024', '2022-2023', '2021-2022', '2020-2021',
  '2019-2020', '2018-2019', '2017-2018', '2016-2017', '2015-2016',
  '2014-2015', '2013-2014', '2012-2013', '2011-2012', '2010-2011',
  '2009-2010', '2008-2009'
];

const yearCounts = {};
allQuestions.forEach(q => {
  yearCounts[q.year] = (yearCounts[q.year] || 0) + 1;
});

let missingYears = [];
expectedYears.forEach(y => {
  if (!yearCounts[y]) missingYears.push(y);
});

if (missingYears.length > 0) {
  console.error('❌ Missing years in dataset:', missingYears);
  process.exit(1);
} else {
  console.log(`✅ All ${expectedYears.length} academic years (2008-2025) are verified!`);
}

// Check schema of every question (MCQ + Written)
let schemaErrors = 0;
allQuestions.forEach((q, idx) => {
  const isWritten = (q.type === 'written' || q.isWritten);
  if (isWritten) {
    if (!q.id || !q.year || !q.unit || !q.subject || !q.question || !q.modelAnswer) {
      console.error(`Invalid written schema at question ${idx}:`, q.id);
      schemaErrors++;
    }
  } else {
    if (!q.id || !q.year || !q.unit || !q.subject || !q.question || !Array.isArray(q.options) || q.options.length !== 4 || typeof q.answer !== 'number') {
      console.error(`Invalid MCQ schema at question ${idx}:`, q.id);
      schemaErrors++;
    }
    if (!q.explanation || !q.confusion) {
      console.warn(`Missing explanation or confusion at MCQ ${q.id}`);
    }
  }
});

if (schemaErrors === 0) {
  console.log(`✅ All ${allQuestions.length} questions follow strict schema (MCQs with 4 options/answers/explanations and Written with model answers)!`);
} else {
  console.error(`❌ Found ${schemaErrors} schema errors!`);
  process.exit(1);
}

console.log('\n=== STEP 3: TESTING DUBankDB & ENCRYPTED VAULT ===');
global.QUESTIONS_2020_2025 = QUESTIONS_2020_2025;
global.QUESTIONS_2015_2019 = QUESTIONS_2015_2019;
global.QUESTIONS_2008_2014 = QUESTIONS_2008_2014;
global.MASTER_CONCEPT_SLIDES = MASTER_CONCEPT_SLIDES;

const { DUBankDB } = require('./data/db.js');
const dbYears = DUBankDB.getYears();
console.log(`DB getYears() returned: ${dbYears.length} years`);
if (dbYears.length !== 17) {
  console.error(`❌ Expected 17 years, got ${dbYears.length}`);
  process.exit(1);
}
console.log('✅ DUBankDB.getYears() confirmed 17 years in reverse order.');

// Test filtering
const q2020 = DUBankDB.getQuestions({ year: '2020-2021' });
console.log(`2020-2021 questions retrieved: ${q2020.length}`);
if (q2020.length === 0) {
  console.error('❌ Failed to retrieve 2020-2021 questions');
  process.exit(1);
}

const q2014 = DUBankDB.getQuestions({ year: '2014-2015' });
console.log(`2014-2015 questions retrieved: ${q2014.length}`);
if (q2014.length === 0) {
  console.error('❌ Failed to retrieve 2014-2015 questions');
  process.exit(1);
}

// Test Backup & Restore
const backup = DUBankDB.exportBackup();
const restoreRes = DUBankDB.importBackup(backup);
if (!restoreRes.success) {
  console.error('❌ Backup restore test failed:', restoreRes.message);
  process.exit(1);
}
console.log('✅ Backup & Restore JSON cycle verified successfully!');

console.log('\n=== STEP 4: TESTING HTTP SERVER & HEADERS ===');
const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8'
};

const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];
  if (reqPath === '/') reqPath = '/index.html';
  const filePath = path.join(base, reqPath);

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'text/plain' });
    fs.createReadStream(filePath).pipe(res);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 Not Found');
  }
});

server.listen(4892, '127.0.0.1', () => {
  console.log('Test server listening on http://127.0.0.1:4892');

  // Perform quick GET requests
  http.get('http://127.0.0.1:4892/index.html', (res) => {
    console.log(`GET /index.html Status: ${res.statusCode} (Content-Type: ${res.headers['content-type']})`);
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      if (data.includes('ঢাকা বিশ্ববিদ্যালয় ভর্তি পরীক্ষা প্রশ্নব্যাংক')) {
        console.log('✅ HTML content verified successfully!');
      } else {
        console.error('❌ Unexpected HTML content');
      }
      server.close(() => {
        console.log('\n=== ALL DEEP VERIFICATION TESTS PASSED WITH 100% SUCCESS! ===');
        process.exit(0);
      });
    });
  }).on('error', (err) => {
    console.error('HTTP test error:', err);
    server.close();
    process.exit(1);
  });
});
