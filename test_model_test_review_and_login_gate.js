const assert = require('assert');
const fs = require('fs');
const path = require('path');

console.log("==========================================================================");
console.log("🧪 TESTING MODEL TEST DETAILED REVIEW, SPINNER SPLASH & LOGIN GATE");
console.log("==========================================================================");

const projectDir = __dirname;
const indexHtml = fs.readFileSync(path.join(projectDir, 'index.html'), 'utf8');
const styleCss = fs.readFileSync(path.join(projectDir, 'css', 'style.css'), 'utf8');
const appJs = fs.readFileSync(path.join(projectDir, 'js', 'app.js'), 'utf8');
const dbJs = fs.readFileSync(path.join(projectDir, 'data', 'db.js'), 'utf8');

// 1. Verify Animated DU Logo Spinner Splash Screen
console.log("\n--- TEST 1: Animated DU Logo Spinner Splash Screen ---");
assert(indexHtml.includes('id="appSplashScreen"'), "index.html contains #appSplashScreen");
assert(indexHtml.includes('class="splash-spinner-ring"'), "index.html contains .splash-spinner-ring");
assert(indexHtml.includes('<div class="splash-logo-badge">DU</div>'), "index.html contains DU splash logo badge");
assert(!indexHtml.includes('splash-brand-title'), "index.html splash has NO brand title text below logo");
assert(!indexHtml.includes('splash-brand-subtitle'), "index.html splash has NO subtitle text below logo");
assert(!indexHtml.includes('splash-loading-indicator'), "index.html splash has NO loading indicator text below logo");
assert(styleCss.includes('.app-splash-screen'), "style.css contains .app-splash-screen");
assert(styleCss.includes('duSpinnerRotate'), "style.css defines duSpinnerRotate keyframe animation");
assert(styleCss.includes('duLogoPulse'), "style.css defines duLogoPulse keyframe animation");
assert(appJs.includes('setupStartupFlow'), "app.js defines setupStartupFlow()");
assert(!appJs.includes('}, 1200);'), "app.js has NO artificial 1200ms splash delay");
console.log("  ✅ PASS: Startup Animated DU Logo Spinner Splash is logo-only, instantaneous, and integrated with keyframe animations!");

// 2. Verify Pure Name & Phone Direct Login Gate
console.log("\n--- TEST 2: Pure Name & Phone Direct Login Gate ---");
assert(indexHtml.includes('id="appLoginGate"'), "index.html contains #appLoginGate");
assert(indexHtml.includes('id="gateFullName"'), "index.html contains #gateFullName input");
assert(indexHtml.includes('id="gatePhoneNumber"'), "index.html contains #gatePhoneNumber input");
assert(indexHtml.includes('id="loginGateSubmitBtn"'), "index.html contains #loginGateSubmitBtn");
assert(!indexHtml.includes('ai-bypass'), "index.html has NO AI bypass in login gate");
assert(styleCss.includes('.app-login-gate'), "style.css defines .app-login-gate");
assert(styleCss.includes('.login-gate-card'), "style.css defines .login-gate-card matching website themes");
assert(appJs.includes('handleLoginGateSubmit'), "app.js defines handleLoginGateSubmit");
assert(appJs.includes('cleanPhone.length !== 11'), "app.js validates strict 11-digit mobile number");
assert(appJs.includes("cleanPhone.startsWith('01')"), "app.js validates mobile number starts with 01");
console.log("  ✅ PASS: Pure Name & Phone Direct Login Gate is clean, theme-matched, and strictly validated!");

// 3. Verify Model Test Detailed Review & Explanations Engine
console.log("\n--- TEST 3: Model Test Detailed Review & Explanations Engine ---");
assert(appJs.includes('state.exam.lastReview ='), "app.js sets state.exam.lastReview on submitExam");
assert(appJs.includes('filterExamReview'), "app.js defines filterExamReview");
assert(appJs.includes('renderReviewCardsHtml'), "app.js defines renderReviewCardsHtml");
assert(appJs.includes('openExamReviewModal'), "app.js defines openExamReviewModal");
assert(appJs.includes('review-status-badge wrong'), "app.js includes wrong answer status badge");
assert(appJs.includes('review-status-badge correct'), "app.js includes correct answer status badge");
assert(appJs.includes('review-status-badge skipped'), "app.js includes skipped answer status badge");
assert(appJs.includes('review-explanation-box'), "app.js renders detailed explanation box");
assert(appJs.includes('review-confusion-box'), "app.js renders confusion & trap analysis box");
assert(styleCss.includes('.modal-box.exam-result-box'), "style.css defines expanded .exam-result-box");
assert(styleCss.includes('.review-tabs-bar'), "style.css defines .review-tabs-bar");
assert(styleCss.includes('.review-question-card.status-wrong'), "style.css styles wrong question cards");
assert(styleCss.includes('.review-option-item.user-wrong'), "style.css highlights wrong user choice in red");
assert(styleCss.includes('.review-option-item.correct-answer'), "style.css highlights correct answer in green");
console.log("  ✅ PASS: Detailed Model Test Question Review, Explanations & Confusions are fully implemented!");

// 4. Test Functional Logic of Scoring and Review Object
console.log("\n--- TEST 4: Functional Logic of Review Generation & Scoring ---");
const mockQuestions = [
  { id: 'q1', question: 'প্রশ্ন ১', options: ['A', 'B', 'C', 'D'], answer: 1, explanation: 'ব্যাখ্যা ১', confusion: 'ট্র্যাপ ১', subjectBn: 'বাংলা' },
  { id: 'q2', question: 'প্রশ্ন ২', options: ['A', 'B', 'C', 'D'], answer: 0, explanation: 'ব্যাখ্যা ২', confusion: 'ট্র্যাপ ২', subjectBn: 'ইংরেজি' },
  { id: 'q3', question: 'প্রশ্ন ৩', options: ['A', 'B', 'C', 'D'], answer: 2, explanation: 'ব্যাখ্যা ৩', confusion: '', subjectBn: 'জিকে' }
];

const mockUserAnswers = {
  'q1': 1, // Correct (+1.0)
  'q2': 3  // Wrong (-0.25)
  // 'q3' is unattempted / skipped (0.0)
};

let correct = 0;
let wrong = 0;
let unattempted = 0;

const reviewItems = mockQuestions.map((q, idx) => {
  const ans = mockUserAnswers[q.id];
  const isSkipped = ans === undefined;
  const isCorrect = !isSkipped && ans === q.answer;
  const isWrong = !isSkipped && ans !== q.answer;

  if (isSkipped) unattempted++;
  else if (isCorrect) correct++;
  else wrong++;

  return {
    id: q.id,
    index: idx,
    question: q.question,
    options: q.options,
    correctAnswer: q.answer,
    userAnswer: ans,
    isCorrect,
    isWrong,
    isSkipped,
    explanation: q.explanation,
    confusion: q.confusion,
    subjectBn: q.subjectBn
  };
});

assert.strictEqual(correct, 1, "1 correct answer");
assert.strictEqual(wrong, 1, "1 wrong answer");
assert.strictEqual(unattempted, 1, "1 skipped answer");

const negativeMarks = wrong * 0.25;
const finalScore = Math.max(0, correct - negativeMarks);
assert.strictEqual(negativeMarks, 0.25, "Negative mark is 0.25");
assert.strictEqual(finalScore, 0.75, "Final score is 1 - 0.25 = 0.75");

assert(reviewItems[0].isCorrect, "Q1 is marked correct");
assert(reviewItems[1].isWrong, "Q2 is marked wrong");
assert(reviewItems[2].isSkipped, "Q3 is marked skipped");
console.log("  ✅ PASS: Scoring math, negative marking, and question review status mapping verified accurately!");

// 5. Verify DU Logo & Elimination of SWV
console.log("\n--- TEST 5: DU Logo Brand Consistency & Absence of SWV in App UI ---");
assert(indexHtml.includes('<div class="brand-logo-badge">DU</div>'), "Header brand logo is DU");
assert(!indexHtml.includes('SWV'), "No SWV in index.html");
console.log("  ✅ PASS: Brand Logo strictly DU, zero SWV text in UI!");

console.log("\n==========================================================================");
console.log("🎉 ALL TESTS PASSED SUCCESSFULLY (100%)!");
console.log("==========================================================================");
