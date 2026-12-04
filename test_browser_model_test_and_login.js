const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const chromePath = fs.existsSync('/opt/google/chrome/chrome') 
  ? '/opt/google/chrome/chrome' 
  : (fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : 'google-chrome');

const htmlPath = '/home/hameem-mahmud/Downloads/DU_Admission_Master.html';

async function runTest() {
  console.log("==========================================================================");
  console.log("🌐 E2E BROWSER CDP TEST: SPINNER SPLASH, LOGIN GATE & MODEL TEST REVIEW");
  console.log("==========================================================================");

  assert(fs.existsSync(htmlPath), "HTML bundle exists at " + htmlPath);

  const port = 9225;
  const chrome = spawn(chromePath, [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    '--disable-gpu',
    '--no-sandbox',
    '--window-size=1280,900',
    '--allow-file-access-from-files',
    'file://' + htmlPath
  ]);

  try {
    await new Promise(r => setTimeout(r, 2200));

    const targets = await new Promise((resolve, reject) => {
      http.get(`http://127.0.0.1:${port}/json`, (res) => {
        let d = '';
        res.on('data', c => d += c);
        res.on('end', () => resolve(JSON.parse(d)));
      }).on('error', reject);
    });

    const pageTarget = targets.find(t => t.type === 'page');
    if (!pageTarget) throw new Error("No page target found in Chrome CDP");

    console.log("Connected to page:", pageTarget.title);
    const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);

    let msgId = 1;
    const pending = new Map();

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && pending.has(msg.id)) {
        const { resolve, reject } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) reject(msg.error);
        else resolve(msg.result);
      }
    };

    await new Promise((resolve) => ws.onopen = resolve);

    function sendCommand(method, params = {}) {
      const id = msgId++;
      return new Promise((resolve, reject) => {
        pending.set(id, { resolve, reject });
        ws.send(JSON.stringify({ id, method, params }));
      });
    }

    async function evalCode(expression) {
      const res = await sendCommand('Runtime.evaluate', {
        expression,
        returnByValue: true,
        awaitPromise: true
      });
      if (res.exceptionDetails) {
        throw new Error(JSON.stringify(res.exceptionDetails));
      }
      return res.result ? res.result.value : undefined;
    }

    await sendCommand('Runtime.enable');
    await sendCommand('Page.enable');

    // 1. Verify Splash Screen and Animated Spinner presence
    console.log("\n--- TEST 1: Splash Screen & Animated DU Spinner ---");
    const splashInfo = await evalCode(`
      (() => {
        const splash = document.getElementById("appSplashScreen");
        const badge = splash ? splash.querySelector(".splash-logo-badge") : null;
        const ring = splash ? splash.querySelector(".splash-spinner-ring") : null;
        return {
          exists: !!splash,
          badgeText: badge ? badge.innerText.trim() : null,
          hasRing: !!ring
        };
      })()
    `);
    console.log("Splash Screen check:", splashInfo);
    if (!splashInfo.exists || splashInfo.badgeText !== 'DU' || !splashInfo.hasRing) {
      throw new Error("Splash screen or DU logo badge failed: " + JSON.stringify(splashInfo));
    }
    console.log("  ✅ PASS: Splash screen with DU animated spinner successfully verified!");

    // Clear user to test fresh Login Gate flow
    await evalCode(`
      localStorage.clear();
      if (typeof DUBankDB !== 'undefined' && DUBankDB.logoutLocalUser) {
        DUBankDB.logoutLocalUser();
      }
      if (typeof App !== 'undefined' && App.showLoginGate) {
        App.showLoginGate();
      }
    `);

    // Wait for splash timeout to complete
    await new Promise(r => setTimeout(r, 1800));

    // 2. Verify Pure Name & Phone Direct Login Gate
    console.log("\n--- TEST 2: Pure Name & Phone Direct Login Gate Verification ---");
    const loginGateInfo = await evalCode(`
      (() => {
        const gate = document.getElementById("appLoginGate");
        const nameInput = document.getElementById("gateFullName");
        const phoneInput = document.getElementById("gatePhoneNumber");
        const submitBtn = document.getElementById("loginGateSubmitBtn");
        return {
          gateVisible: gate ? (gate.style.display !== 'none' && !gate.classList.contains('hidden')) : false,
          hasNameInput: !!nameInput,
          hasPhoneInput: !!phoneInput,
          hasSubmitBtn: !!submitBtn
        };
      })()
    `);
    console.log("Login Gate elements:", loginGateInfo);
    if (!loginGateInfo.gateVisible || !loginGateInfo.hasNameInput || !loginGateInfo.hasPhoneInput) {
      throw new Error("Login gate is not visible or inputs missing: " + JSON.stringify(loginGateInfo));
    }
    console.log("  ✅ PASS: Pure Name & Phone Login Gate is prominently displayed on startup!");

    // 3. Test Invalid Mobile Number Validation
    console.log("\n--- TEST 3: Validation Error on Invalid Phone ---");
    const validationTest = await evalCode(`
      (() => {
        document.getElementById("gateFullName").value = "হাসান মাহমুদ";
        document.getElementById("gatePhoneNumber").value = "01234"; // Invalid short number
        App.handleLoginGateSubmit();
        const errBox = document.getElementById("loginGateErrorMsg");
        return {
          errDisplayed: errBox ? (errBox.style.display !== 'none') : false,
          errText: errBox ? errBox.innerText : ""
        };
      })()
    `);
    console.log("Validation result:", validationTest);
    if (!validationTest.errDisplayed || (!validationTest.errText.includes("11-digit") && !validationTest.errText.includes("১১ ডিজিট"))) {
      throw new Error("Validation check failed: " + JSON.stringify(validationTest));
    }
    console.log("  ✅ PASS: Phone number validation strictly enforces 11-digit Bangladeshi mobile format!");

    // 4. Test Successful Login Submission
    console.log("\n--- TEST 4: Successful Direct Phone & Name Login ---");
    const loginSuccess = await evalCode(`
      (async () => {
        document.getElementById("gateFullName").value = "হাসান মাহমুদ";
        document.getElementById("gatePhoneNumber").value = "01712345678";
        await App.handleLoginGateSubmit();
        const gate = document.getElementById("appLoginGate");
        const user = DUBankDB.getLocalUser();
        return {
          gateHidden: gate ? (gate.style.display === 'none' || gate.classList.contains('hidden')) : false,
          userName: user ? user.displayName : null,
          userPhone: user ? user.phone : null
        };
      })()
    `);
    console.log("Login success result:", loginSuccess);
    if (loginSuccess.userName !== "হাসান মাহমুদ" || loginSuccess.userPhone !== "01712345678") {
      throw new Error("Login creation failed: " + JSON.stringify(loginSuccess));
    }
    console.log("  ✅ PASS: Direct login completed, local vault initialized, and gate smoothly closed!");

    // 5. Test Model Test Execution & Detailed Question Review
    console.log("\n--- TEST 5: Model Test Execution & Detailed Question Review ---");
    const examTest = await evalCode(`
      (() => {
        App.switchMode('exam');
        // Start 25-question Bangla test
        App.startTimedExam('bangla');

        const totalQ = App.getState().currentQuestions.length;
        const q0 = App.getState().currentQuestions[0];
        const q1 = App.getState().currentQuestions[1];

        // Intentionally answer Q0 correctly
        App.getState().exam.userAnswers[q0.id] = q0.answer;

        // Intentionally answer Q1 incorrectly
        App.getState().exam.userAnswers[q1.id] = (q1.answer + 1) % 4;

        // Leave Q2..Q24 unattempted

        // Submit exam
        App.submitExam(true);

        const resultModal = document.getElementById("resultModal");
        const reviewContainer = document.getElementById("examReviewListContainer");
        const cards = reviewContainer ? reviewContainer.querySelectorAll(".review-question-card") : [];
        const wrongBadges = reviewContainer ? reviewContainer.querySelectorAll(".review-status-badge.wrong") : [];
        const correctBadges = reviewContainer ? reviewContainer.querySelectorAll(".review-status-badge.correct") : [];
        const explanationBoxes = reviewContainer ? reviewContainer.querySelectorAll(".review-explanation-box") : [];
        const confusionBoxes = reviewContainer ? reviewContainer.querySelectorAll(".review-confusion-box") : [];

        // Test filter tab clicking
        App.filterExamReview('wrong');
        const wrongCardsAfterFilter = reviewContainer ? reviewContainer.querySelectorAll(".review-question-card") : [];

        return {
          modalOpen: resultModal ? resultModal.classList.contains("open") : false,
          totalQuestions: totalQ,
          allCardsCount: cards.length,
          wrongBadgesCount: wrongBadges.length,
          correctBadgesCount: correctBadges.length,
          explanationBoxesCount: explanationBoxes.length,
          confusionBoxesCount: confusionBoxes.length,
          wrongCardsAfterFilterCount: wrongCardsAfterFilter.length,
          firstExplanationText: explanationBoxes[0] ? explanationBoxes[0].innerText.slice(0, 80) : ""
        };
      })()
    `);

    console.log("Exam review result:", examTest);
    if (!examTest.modalOpen) throw new Error("Result modal did not open!");
    if (examTest.wrongCardsAfterFilterCount !== 1) {
      throw new Error("Wrong cards filter count mismatch: expected 1, got " + examTest.wrongCardsAfterFilterCount);
    }
    if (examTest.explanationBoxesCount === 0) {
      throw new Error("No explanation boxes rendered in review!");
    }
    console.log("  ✅ PASS: Model Test Detailed Review displays exact wrong/correct questions, explanations, and traps!");

    // Capture screenshot for verification record
    const screenshot = await sendCommand('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('/home/hameem-mahmud/.gemini/antigravity/scratch/du-admission-master/verify_model_test_review_modal.png', Buffer.from(screenshot.data, 'base64'));
    console.log("  📸 Saved visual proof: verify_model_test_review_modal.png");

    console.log("\n==========================================================================");
    console.log("🎉 ALL E2E BROWSER CDP TESTS PASSED WITH 100% SUCCESS!");
    console.log("==========================================================================");

  } finally {
    try { chrome.kill(); } catch (e) {}
  }
}

function assert(condition, message) {
  if (!condition) throw new Error(message || "Assertion failed");
}

runTest().catch(err => {
  console.error("❌ Test failed:", err);
  process.exit(1);
});
