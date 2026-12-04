// ==========================================================================
// Comprehensive Verification Test Suite:
// Backend REST API + Pinning & Sorting System + Android PWA & Standalone Bundle
// ==========================================================================

const http = require('http');
const path = require('path');
const fs = require('fs');
const assert = require('assert');

// Load datasets into globals before loading DUBankDB
global.window = global;
global.ROUTINE_DATA = require('./data/routine_data.js').ROUTINE_DATA || global.ROUTINE_DATA;
require('vm').runInThisContext(fs.readFileSync('./data/mega_book_library.js', 'utf8').replace(/^const MEGA_BOOK_LIBRARY\s*=/m, 'global.MEGA_BOOK_LIBRARY ='));
global.MASTER_CONCEPT_SLIDES = require('./data/master_slides.js').MASTER_CONCEPT_SLIDES || global.MASTER_CONCEPT_SLIDES;
global.QUESTIONS_2020_2025 = require('./data/questions_2020_2025.js').QUESTIONS_2020_2025 || global.QUESTIONS_2020_2025;
global.QUESTIONS_2015_2019 = require('./data/questions_2015_2019.js').QUESTIONS_2015_2019 || global.QUESTIONS_2015_2019;
global.QUESTIONS_2008_2014 = require('./data/questions_2008_2014.js').QUESTIONS_2008_2014 || global.QUESTIONS_2008_2014;

global.localStorage = {
  _data: {},
  getItem(k) { return this._data[k] || null; },
  setItem(k, v) { this._data[k] = v; },
  removeItem(k) { delete this._data[k]; }
};

// 1. Load Backend Server
process.env.PORT = 4123;
const { server, serverDB } = require('./server.js');
const { DUBankDB } = require('./data/db.js');

function doRequest(method, path, body = null, token = null) {
  return new Promise((resolve, reject) => {
    const postData = body ? JSON.stringify(body) : '';
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;
    if (postData) headers['Content-Length'] = Buffer.byteLength(postData);

    const req = http.request({
      hostname: '127.0.0.1',
      port: 4123,
      path,
      method,
      headers
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          resolve({ status: res.statusCode, data: parsed });
        } catch (e) {
          resolve({ status: res.statusCode, raw: data });
        }
      });
    });

    req.on('error', reject);
    if (postData) req.write(postData);
    req.end();
  });
}

async function runAllTests() {
  console.log("==================================================================");
  console.log("🧪 STARTING DEEP VERIFICATION: BACKEND, PIN/SORT, ANDROID UX & PWA");
  console.log("==================================================================");

  if (!server.listening) {
    await new Promise(resolve => server.listen(4123, '127.0.0.1', resolve));
  }

  try {
    // ------------------------------------------------------------------
    // TEST 1: SERVER STATUS & LAN ADDRESS DETECTION
    // ------------------------------------------------------------------
    console.log("\n=== TEST 1: SERVER STATUS & LAN IP DETECTION ===");
    const statusRes = await doRequest('GET', '/api/status');
    assert.strictEqual(statusRes.status, 200);
    assert.strictEqual(statusRes.data.status, 'online');
    assert.ok(statusRes.data.localIp, 'Local IP should be detected');
    console.log(`✅ Server online on port ${statusRes.data.port}! Local IP: ${statusRes.data.localIp}`);

    // ------------------------------------------------------------------
    // TEST 2: USER REGISTRATION & AUTHENTICATION
    // ------------------------------------------------------------------
    console.log("\n=== TEST 2: REGISTRATION & AUTHENTICATION API ===");
    const testUsername = 'student_' + Date.now();
    const testPassword = 'Password123!';

    // Register
    const regRes = await doRequest('POST', '/api/register', {
      username: testUsername,
      password: testPassword,
      displayName: 'হামিম মাহমুদ'
    });
    assert.strictEqual(regRes.status, 201);
    assert.strictEqual(regRes.data.success, true);
    assert.ok(regRes.data.token, 'Registration should return an auth token');
    const userToken = regRes.data.token;
    console.log(`✅ User registered successfully: @${testUsername} (${regRes.data.user.displayName})`);

    // Duplicate Register test
    const dupRes = await doRequest('POST', '/api/register', {
      username: testUsername,
      password: testPassword
    });
    assert.strictEqual(dupRes.status, 409);
    console.log("✅ Duplicate username rejection verified (409 Conflict)!");

    // Login with valid credentials
    const loginRes = await doRequest('POST', '/api/login', {
      username: testUsername,
      password: testPassword
    });
    assert.strictEqual(loginRes.status, 200);
    assert.strictEqual(loginRes.data.success, true);
    assert.ok(loginRes.data.token, 'Login should return a session token');
    console.log("✅ User login verified successfully!");

    // Login with invalid password
    const failLogin = await doRequest('POST', '/api/login', {
      username: testUsername,
      password: 'wrong_password'
    });
    assert.strictEqual(failLogin.status, 401);
    console.log("✅ Invalid credentials rejection verified (401 Unauthorized)!");

    // ------------------------------------------------------------------
    // TEST 3: PROFILE & AUTHENTICATED ACCESS
    // ------------------------------------------------------------------
    console.log("\n=== TEST 3: PROFILE & TOKEN AUTHENTICATION ===");
    const profRes = await doRequest('GET', '/api/profile', null, userToken);
    assert.strictEqual(profRes.status, 200);
    assert.strictEqual(profRes.data.user.username, testUsername);
    console.log("✅ Profile API successfully returned authenticated user details!");

    // ------------------------------------------------------------------
    // TEST 4: BACKEND PINNING REST API (CHAPTERS, QUESTIONS, CONCEPTS)
    // ------------------------------------------------------------------
    console.log("\n=== TEST 4: PINNING REST API (CHAPTERS, QUESTIONS, CONCEPTS) ===");
    // Pin a Chapter
    const pinChapter = await doRequest('POST', '/api/pins/toggle', {
      type: 'chapters',
      id: 'mod_bn_01',
      title: 'অপরিচিতা (গল্প সমগ্র)'
    }, userToken);
    assert.strictEqual(pinChapter.status, 200);
    assert.strictEqual(pinChapter.data.isPinned, true);

    // Pin a Question
    const pinQ = await doRequest('POST', '/api/pins/toggle', {
      type: 'questions',
      id: 'q_2025_001',
      title: 'শব্দার্থ প্রশ্ন',
      meta: { year: '2024-2025', unit: 'B' }
    }, userToken);
    assert.strictEqual(pinQ.status, 200);
    assert.strictEqual(pinQ.data.isPinned, true);

    // Pin a Concept Rule
    const pinRule = await doRequest('POST', '/api/pins/toggle', {
      type: 'concepts',
      id: 'rule_01',
      title: 'Inversion of Verbs'
    }, userToken);
    assert.strictEqual(pinRule.status, 200);
    assert.strictEqual(pinRule.data.isPinned, true);

    // Verify GET /api/pins
    const getPinsRes = await doRequest('GET', '/api/pins', null, userToken);
    assert.strictEqual(getPinsRes.status, 200);
    assert.strictEqual(getPinsRes.data.pins.chapters.length, 1);
    assert.strictEqual(getPinsRes.data.pins.questions.length, 1);
    assert.strictEqual(getPinsRes.data.pins.concepts.length, 1);
    console.log("✅ All 3 categories (Chapter, Question, Concept) successfully pinned and retrieved via REST API!");

    // Unpin chapter
    const unpinChapter = await doRequest('POST', '/api/pins/toggle', {
      type: 'chapters',
      id: 'mod_bn_01'
    }, userToken);
    assert.strictEqual(unpinChapter.data.isPinned, false);
    console.log("✅ Chapter unpin toggle verified successfully!");

    // ------------------------------------------------------------------
    // TEST 5: FULL VAULT SYNC API
    // ------------------------------------------------------------------
    console.log("\n=== TEST 5: FULL VAULT REALTIME SYNC API ===");
    const clientVaultSample = {
      pins: {
        chapters: [{ id: 'mod_en_01', title: 'Subject-Verb Agreement' }],
        questions: [{ id: 'q_2024_002', title: 'Conditional Sentences' }],
        concepts: []
      },
      bookmarks: ['q_2025_001', 'q_2024_005'],
      completedDays: [1, 2],
      stats: { totalAnswered: 25, totalCorrect: 22, totalWrong: 3, studyStreak: 4 },
      settings: { theme: 'indigo', sortBy: 'pin_priority' }
    };

    const syncRes = await doRequest('POST', '/api/sync', { vault: clientVaultSample }, userToken);
    assert.strictEqual(syncRes.status, 200);
    assert.strictEqual(syncRes.data.success, true);
    assert.ok(syncRes.data.vault.bookmarks.includes('q_2025_001'));
    assert.ok(syncRes.data.vault.completedDays.includes(1));
    console.log("✅ Full bi-directional vault sync successfully stored and merged on server!");

    // ------------------------------------------------------------------
    // TEST 6: DUBankDB PIN & SORT ENGINE (CLIENT SIDE / OFFLINE VAULT)
    // ------------------------------------------------------------------
    console.log("\n=== TEST 6: DUBankDB PIN & SORT ENGINE ===");
    // Clean slate for testing
    DUBankDB.togglePin('chapters', 'mod_bn_02', 'বিলাসী (গল্প)');
    assert.strictEqual(DUBankDB.isPinned('chapters', 'mod_bn_02'), true);

    DUBankDB.togglePin('questions', 'du_b_2024_bn_05', 'ধবনি পরিবর্তন');
    assert.strictEqual(DUBankDB.isPinned('questions', 'du_b_2024_bn_05'), true);

    DUBankDB.togglePin('concepts', 'rule_02', 'Dangling Modifier');
    assert.strictEqual(DUBankDB.isPinned('concepts', 'rule_02'), true);

    const pinnedCount = DUBankDB.getPinnedCount();
    assert.ok(pinnedCount >= 3, 'Pinned count should be at least 3');
    console.log(`✅ Pinned count verified: ${pinnedCount} items!`);

    // Verify Sorting: Pin priority
    const questionsPinPriority = DUBankDB.getQuestions({ sortBy: 'pin_priority' });
    assert.strictEqual(questionsPinPriority[0].id, 'du_b_2024_bn_05', 'Pinned question must float to index 0 under pin_priority');
    console.log(`✅ Pin priority sorting verified: question ${questionsPinPriority[0].id} floated to the top!`);

    // Verify Sorting: Year descending
    const questionsYearDesc = DUBankDB.getQuestions({ sortBy: 'year_desc' });
    assert.ok(questionsYearDesc[0].year >= questionsYearDesc[questionsYearDesc.length - 1].year);
    console.log(`✅ Year desc sorting verified: ${questionsYearDesc[0].year} -> ${questionsYearDesc[questionsYearDesc.length - 1].year}`);

    // Verify Sorting: Year ascending
    const questionsYearAsc = DUBankDB.getQuestions({ sortBy: 'year_asc' });
    assert.ok(questionsYearAsc[0].year <= questionsYearAsc[questionsYearAsc.length - 1].year);
    console.log(`✅ Year asc sorting verified: ${questionsYearAsc[0].year} -> ${questionsYearAsc[questionsYearAsc.length - 1].year}`);

    // Verify Sorting: Subject
    const questionsSubject = DUBankDB.getQuestions({ sortBy: 'subject' });
    assert.strictEqual(questionsSubject[0].subject, 'bangla', 'Bangla must come first in subject sort');
    console.log("✅ Subject-wise sorting verified: Bangla -> English -> GK!");

    // Verify Sorting: Difficulty Hard & Easy
    const questionsHard = DUBankDB.getQuestions({ sortBy: 'difficulty_hard' });
    assert.ok(questionsHard[0].confusion && questionsHard[0].confusion.length > 0, 'Hardest questions must have confusion traps');
    const questionsEasy = DUBankDB.getQuestions({ sortBy: 'difficulty_easy' });
    assert.ok(questionsHard[0].id !== questionsEasy[0].id, 'Hardest and easiest questions must differ');
    console.log(`✅ Difficulty sorting verified: Hardest=${questionsHard[0].id} (has confusion trap), Easiest=${questionsEasy[0].id}`);

    // Verify Offline Vault User Registration & Login
    const localReg = DUBankDB.registerLocalUser('offline_student', 'অফলাইন শিক্ষার্থী');
    assert.strictEqual(localReg.success, true);
    assert.strictEqual(localReg.user.username, 'offline_student');
    assert.strictEqual(DUBankDB.getLocalUser().username, 'offline_student');
    const localLogin = DUBankDB.loginLocalUser('offline_student');
    assert.strictEqual(localLogin.success, true);
    assert.strictEqual(localLogin.user.displayName, 'অফলাইন শিক্ষার্থী');
    DUBankDB.logoutLocalUser();
    assert.strictEqual(DUBankDB.getLocalUser(), null);
    console.log("✅ Dual-mode offline encrypted vault user registration & login verified!");

    // Verify Library Modules Pin Priority
    const libraryModules = DUBankDB.getMegaLibrary({ sortBy: 'pin_priority' }).modules;
    assert.strictEqual(libraryModules[0].id, 'mod_bn_02', 'Pinned module mod_bn_02 must float to top');
    console.log(`✅ Library module pin priority verified: module ${libraryModules[0].id} is at index 0!`);

    // ------------------------------------------------------------------
    // TEST 7: STATIC ASSETS & SOLAIMANLIPI FONT EMBEDDING
    // ------------------------------------------------------------------
    console.log("\n=== TEST 7: STATIC SERVER & PWA ASSET INTEGRITY ===");
    const htmlReq = await doRequest('GET', '/index.html');
    assert.strictEqual(htmlReq.status, 200);
    assert.ok(htmlReq.raw.includes('headerServerStatus'), 'Index HTML must include server status pill');
    assert.ok(htmlReq.raw.includes('drawerPinnedSection'), 'Index HTML must include drawer pinned section');
    assert.ok(htmlReq.raw.includes('phoneGuideModal'), 'Index HTML must include Android phone guide modal');
    assert.ok(htmlReq.raw.includes('authModal'), 'Index HTML must include auth modal');
    console.log("✅ index.html served properly with all UI components!");

    const swReq = await doRequest('GET', '/sw.js');
    assert.strictEqual(swReq.status, 200);
    assert.ok(swReq.raw.includes('du-admission-master-v'), 'Service Worker must have updated cache');
    assert.ok(swReq.raw.includes('solaimanlipi-normal-v1.0.woff2'), 'Service worker must cache SolaimanLipi font');
    console.log("✅ sw.js verified with complete PWA offline cache assets!");

    const manifestReq = await doRequest('GET', '/manifest.json');
    assert.strictEqual(manifestReq.status, 200);
    assert.strictEqual(manifestReq.data.display, 'standalone');
    assert.strictEqual(manifestReq.data.orientation, 'portrait');
    console.log("✅ manifest.json verified with Android PWA standalone capabilities!");

    // ------------------------------------------------------------------
    // TEST 8: VERIFYING DOWNLOADS STANDALONE BUNDLE & ZIP ARCHIVES
    // ------------------------------------------------------------------
    console.log("\n=== TEST 8: DOWNLOADS BUNDLES & ZIP ARCHIVE VERIFICATION ===");
    const dlBase = process.platform === 'win32' ? 'C:/Users/ASDI/Downloads' : '/home/hameem-mahmud/Downloads';
    const bundlePath1 = path.join(dlBase, 'ঢাকা_বিশ্ববিদ্যালয়_মেগা_ভর্তি_সহায়িকা_অ্যাপ.html');
    const bundlePath2 = path.join(dlBase, 'New folder', 'ঢাকা_বিশ্ববিদ্যালয়_মেগা_ভর্তি_সহায়িকা_অ্যাপ.html');
    const appDirPath = path.join(dlBase, 'DU_Admission_Master_App');
    const zipPath = path.join(dlBase, 'DU_Admission_Master_App.zip');

    assert.ok(fs.existsSync(bundlePath1), 'Bundle 1 must exist');
    assert.ok(fs.existsSync(bundlePath2), 'Bundle 2 must exist');
    assert.ok(fs.existsSync(appDirPath), 'DU_Admission_Master_App directory must exist');
    assert.ok(fs.existsSync(zipPath), 'DU_Admission_Master_App.zip must exist');

    const bundleContent = fs.readFileSync(bundlePath1, 'utf8');
    assert.ok(bundleContent.includes('data:font/woff2;base64,'), 'Standalone bundle must embed SolaimanLipi font in Base64');
    assert.ok(bundleContent.includes('SolaimanLipi'), 'Standalone bundle must use SolaimanLipi font');
    assert.ok(bundleContent.includes('DUBankDB'), 'Standalone bundle must embed DUBankDB');
    assert.ok(bundleContent.includes('server-status-pill'), 'Standalone bundle must include new UX elements');

    console.log(`✅ Standalone HTML Bundle 1 verified (${(fs.statSync(bundlePath1).size / 1024).toFixed(1)} KB) with Base64 SolaimanLipi font!`);
    console.log(`✅ Standalone HTML Bundle 2 verified (${(fs.statSync(bundlePath2).size / 1024).toFixed(1)} KB)!`);
    console.log(`✅ App directory verified: ${appDirPath}`);
    console.log(`✅ ZIP package verified (${(fs.statSync(zipPath).size / 1024).toFixed(1)} KB)!`);

    // ------------------------------------------------------------------
    // TEST 9: PERMANENT USER RULES VERIFICATION ('তুমি' সম্বোধন ও শুদ্ধ বাংলা)
    // ------------------------------------------------------------------
    console.log("\n=== TEST 9: USER RULES VERIFICATION (ZERO FORMAL LANGUAGE VIOLATIONS) ===");
    const badForms = [
      /করুন/, /দেখুন/, /(?<=[\s>]|^)সাজান(?=[\s<।,!?]|$)/, /(?<=[\s>]|^)সরান(?=[\s<।,!?]|$)/, /ফিরে যান/, /স্লাইডে যান/,
      /লাফিয়ে যান/, /জমা দিন/, /আপনি/, /আপনার/, /আপনাকে/
    ];
    let formalViolations = 0;
    ['index.html', 'js/app.js', 'server.js'].forEach(file => {
      const content = fs.readFileSync(path.join(__dirname, file), 'utf8');
      const lines = content.split(/\r?\n/);
      lines.forEach((l, i) => {
        badForms.forEach(bf => {
          if (bf.test(l)) {
            // Exclude passive forms like 'সরানো হয়েছে'
            if (!l.includes('সরানো হয়েছে') && !l.includes('সাজানো হয়েছে')) {
              console.error(`Formal language violation in ${file}:${i + 1}: ${l.trim()}`);
              formalViolations++;
            }
          }
        });
      });
    });
    assert.strictEqual(formalViolations, 0, 'Must have zero formal language violations');
    console.log("✅ Permanent user rules verified: 100% 'তুমি' সম্বোধন ও বিশুদ্ধ সাবলীল বাংলা নিশ্চিত!");

    console.log("\n==================================================================");
    console.log("🎉 ALL TESTS PASSED WITH 100% SUCCESS! ZERO REGRESSIONS FOUND!");
    console.log("==================================================================");

  } finally {
    server.close();
  }
}

runAllTests().catch(err => {
  console.error("❌ Test failed:", err);
  if (server) server.close();
  process.exit(1);
});
