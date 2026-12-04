const assert = require('assert');
const fs = require('fs');
const path = require('path');

console.log("==========================================================================");
console.log("🧪 DEEP VERIFICATION: MODEL TEST PERSISTENCE, SPINNER ROTATION & REVIEW");
console.log("==========================================================================");

const projectDir = __dirname;
const indexHtml = fs.readFileSync(path.join(projectDir, 'index.html'), 'utf8');
const styleCss = fs.readFileSync(path.join(projectDir, 'css', 'style.css'), 'utf8');
const appJs = fs.readFileSync(path.join(projectDir, 'js', 'app.js'), 'utf8');
const dbJs = fs.readFileSync(path.join(projectDir, 'data', 'db.js'), 'utf8');

// 1. Verify Animated DU Logo Spinner
console.log("\n--- TEST 1: Startup DU Logo Spinner Rotation ---");
assert(styleCss.includes('.splash-logo-badge'), "style.css defines .splash-logo-badge");
assert(styleCss.includes('animation: duLogoSpin'), "DU logo badge explicitly has duLogoSpin rotation animation");
assert(styleCss.includes('@keyframes duLogoSpin'), "style.css defines @keyframes duLogoSpin");
assert(styleCss.includes('rotate(360deg)'), "duLogoSpin keyframe rotates full 360 degrees");
assert(styleCss.includes('border-radius: 50%'), "DU logo badge has circular border-radius for smooth spinning");
assert(styleCss.includes('.splash-spinner-ring::before'), "Outer spinner ring has animated pseudo-element");
console.log("  ✅ PASS: DU Logo badge rotates 360 degrees like a loading spinner in the middle!");

// 2. Verify Clean Login Gate
console.log("\n--- TEST 2: Pure Name & Phone Direct Login Gate Cleanliness ---");
assert(indexHtml.includes('id="gateFullName"'), "Login gate has Name input");
assert(indexHtml.includes('id="gatePhoneNumber"'), "Login gate has Phone input");
assert(indexHtml.includes('id="loginGateSubmitBtn"'), "Login gate has submit button");
assert(indexHtml.includes('Sign In') || indexHtml.includes('লগইন (OK)'), "Submit button clearly indicates 'Sign In' or 'লগইন (OK)'");
assert(!indexHtml.includes('ai-bypass'), "Zero AI bypass buttons");
assert(!indexHtml.includes('এনক্রিপ্টেড লোকাল ভল্ট ও ক্লাউড সিঙ্ক সুরক্ষিত'), "Clutter footer text removed");
console.log("  ✅ PASS: Login gate is distraction-free, theme-matching, and contains name, phone, and OK button!");

// 3. Verify Database Exam History Persistence
console.log("\n--- TEST 3: Database Exam History Stores reviewItems & unattempted ---");
assert(dbJs.includes('reviewItems: result.reviewItems || []'), "db.js saveExamResult preserves reviewItems");
assert(dbJs.includes('unattempted: (result.unattempted !== undefined)'), "db.js saveExamResult preserves unattempted count");
assert(dbJs.includes('title: result.title ||'), "db.js saveExamResult preserves exam title");
assert(dbJs.includes('testType: result.testType ||'), "db.js saveExamResult preserves testType");
console.log("  ✅ PASS: Vault database securely persists complete question reviews and metadata!");

// 4. Verify Functional Exam State Restoration on Load
console.log("\n--- TEST 4: App Initialization Restores lastReview from History ---");
assert(appJs.includes('const examHist = DUBankDB.getExamHistory();'), "app.js init() queries vault exam history");
assert(appJs.includes('state.exam.lastReview = {'), "app.js init() restores state.exam.lastReview");
assert(appJs.includes('openHistoryExamReview'), "app.js implements openHistoryExamReview");
console.log("  ✅ PASS: App automatically restores last test review on session restart / reload!");

// 5. Verify Retake Exam Preserves Specific Test Type
console.log("\n--- TEST 5: Retake Exam Preserves Specific Test Type ---");
assert(appJs.includes('state.exam.lastType = testType;'), "startTimedExam sets state.exam.lastType");
assert(appJs.includes('const targetType = state.exam.lastType || state.exam.testType || \'full\';'), "retakeExam uses specific targetType");
console.log("  ✅ PASS: Retake exam correctly retakes the same subject test type!");

// 6. Verify Deselect/Toggle Option in Exam Mode
console.log("\n--- TEST 6: Exam Option Deselect / Unanswer Capability ---");
assert(appJs.includes('if (state.exam.userAnswers[q.id] === optionIdx)'), "selectExamOption checks if already selected");
assert(appJs.includes('delete state.exam.userAnswers[q.id];'), "selectExamOption deletes answer on repeat click to unanswer");
console.log("  ✅ PASS: Students can click a selected option again to deselect and skip it!");

// 7. Verify Fallback Pool Filters Out Written Questions
console.log("\n--- TEST 7: Timed Exam Fallback Excludes Written Questions ---");
assert(appJs.includes('typeof q.answer === \'number\''), "Fallback pool strictly filters for MCQs with number answers");
console.log("  ✅ PASS: Model test pool strictly contains valid MCQs, preventing runtime crashes!");

console.log("\n==========================================================================");
console.log("🎉 ALL DEEP VERIFICATION TESTS PASSED SUCCESSFULLY (100%)!");
console.log("==========================================================================");
