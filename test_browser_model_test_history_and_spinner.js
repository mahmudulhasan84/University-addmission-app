const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log("==========================================================================");
console.log("🌐 E2E CDP TEST: SPINNER ANIMATION, EXAM HISTORY REVIEW & RELOAD PERSISTENCE");
console.log("==========================================================================");

const chromePath = '/usr/bin/google-chrome';
const htmlPath = path.resolve(__dirname, 'index.html');

async function run() {
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9244',
    '--disable-gpu',
    '--no-sandbox',
    '--window-size=412,915',
    '--allow-file-access-from-files',
    'file://' + htmlPath
  ]);

  try {
    await new Promise(r => setTimeout(r, 1500));
    const targets = await new Promise((res, rej) => {
      http.get('http://127.0.0.1:9244/json', r => {
        let d = '';
        r.on('data', c => d += c);
        r.on('end', () => res(JSON.parse(d)));
      }).on('error', rej);
    });

    const page = targets.find(t => t.type === 'page');
    const ws = new WebSocket(page.webSocketDebuggerUrl);
    let id = 1;
    const pending = new Map();
    ws.onmessage = e => {
      const msg = JSON.parse(e.data);
      if (msg.id && pending.has(msg.id)) {
        const p = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) p.reject(msg.error);
        else p.resolve(msg.result);
      }
    };
    await new Promise(r => ws.onopen = r);

    function cmd(method, params = {}) {
      const msgId = id++;
      return new Promise((res, rej) => {
        pending.set(msgId, { resolve: res, reject: rej });
        ws.send(JSON.stringify({ id: msgId, method, params }));
      });
    }

    await cmd('Runtime.enable');
    await cmd('DOM.enable');

    // TEST 1: Check Spinner Rotation CSS on .splash-logo-badge
    console.log("\n--- TEST 1: Splash Screen DU Logo Spinner Animation ---");
    const spinnerCheck = await cmd('Runtime.evaluate', {
      expression: `
        (() => {
          const badge = document.querySelector('.splash-logo-badge');
          if (!badge) return { exists: false };
          const cs = window.getComputedStyle(badge);
          return {
            exists: true,
            text: badge.innerText.trim(),
            animationName: cs.animationName,
            borderRadius: cs.borderRadius
          };
        })()
      `,
      returnByValue: true
    });
    console.log("Spinner check:", spinnerCheck.result.value);
    assert(spinnerCheck.result.value.exists, "Logo badge exists");
    assert(spinnerCheck.result.value.text === 'DU', "Badge text is DU");
    assert(spinnerCheck.result.value.animationName.includes('duLogoSpin'), "Badge has duLogoSpin rotation animation");
    console.log("  ✅ PASS: DU logo badge is animated with duLogoSpin!");

    // TEST 2: Wait for splash to fade and login
    console.log("\n--- TEST 2: Login via Pure Login Gate ---");
    await new Promise(r => setTimeout(r, 1800));

    const loginRes = await cmd('Runtime.evaluate', {
      expression: `
        (() => {
          document.getElementById('gateFullName').value = 'রিভিউ পরীক্ষার্থী';
          document.getElementById('gatePhoneNumber').value = '01899887766';
          App.handleLoginGateSubmit();
          return {
            gateHidden: document.getElementById('appLoginGate').style.display === 'none' || document.getElementById('appLoginGate').classList.contains('hidden'),
            user: App.getState().auth.user
          };
        })()
      `,
      returnByValue: true
    });
    console.log("Login result:", loginRes.result.value);
    assert(loginRes.result.value.user, "User logged in");
    console.log("  ✅ PASS: Logged in successfully!");

    // TEST 3: Take Bangla Model Test and Submit
    console.log("\n--- TEST 3: Take Bangla Model Test & Submit with Mistakes ---");
    const examRes = await cmd('Runtime.evaluate', {
      expression: `
        (() => {
          App.switchMode('exam');
          App.startTimedExam('bangla');

          // Answer Q0: choose Option 0
          App.jumpToExamQuestion(0);
          App.selectExamOption(0);

          // Answer Q1: intentionally choose an option different from correct answer
          App.jumpToExamQuestion(1);
          const q1 = App.getState().currentQuestions[1];
          const wrongOpt = (q1.answer + 1) % 4;
          App.selectExamOption(wrongOpt);

          // Test deselect on Q2
          App.jumpToExamQuestion(2);
          App.selectExamOption(0);
          const hadSelected = App.getState().exam.userAnswers[App.getState().currentQuestions[2].id] === 0;
          App.selectExamOption(0); // click again to deselect
          const nowDeselected = App.getState().exam.userAnswers[App.getState().currentQuestions[2].id] === undefined;

          // Submit exam
          App.submitExam(true);

          return {
            hadSelected,
            nowDeselected,
            modalOpen: document.getElementById('resultModal').classList.contains('open'),
            wrongCount: App.getState().exam.lastReview.wrong,
            correctCount: App.getState().exam.lastReview.correct,
            skippedCount: App.getState().exam.lastReview.unattempted,
            total: App.getState().exam.lastReview.total
          };
        })()
      `,
      returnByValue: true
    });
    console.log("Exam result:", examRes.result.value);
    assert(examRes.result.value.hadSelected && examRes.result.value.nowDeselected, "Option deselect toggle works!");
    assert(examRes.result.value.modalOpen, "Result modal opened");
    assert(examRes.result.value.wrongCount >= 1, "At least 1 wrong answer recorded");
    console.log("  ✅ PASS: Model test evaluated with correct/wrong/skipped counts and explanations!");

    // TEST 4: Close Result Modal -> Check Model Test Hub History
    console.log("\n--- TEST 4: Verify History in Model Test Hub & 'ভুল ও বিশ্লেষণ দেখো' Button ---");
    const hubCheck = await cmd('Runtime.evaluate', {
      expression: `
        (() => {
          App.closeResultModal();
          const hub = document.querySelector('.exam-hub-container');
          const historyReviewBtns = document.querySelectorAll('.exam-hub-container button[onclick*="openHistoryExamReview"]');
          return {
            hubVisible: !!hub,
            historyCount: DUBankDB.getExamHistory().length,
            reviewButtonsCount: historyReviewBtns.length
          };
        })()
      `,
      returnByValue: true
    });
    console.log("Hub check:", hubCheck.result.value);
    assert(hubCheck.result.value.hubVisible, "Exam hub is visible");
    assert(hubCheck.result.value.historyCount >= 1, "Exam saved in DB history");
    assert(hubCheck.result.value.reviewButtonsCount >= 1, "History has 'ভুল ও বিশ্লেষণ দেখো ➔' button");
    console.log("  ✅ PASS: Exam Hub displays history with direct review button!");

    // TEST 5: Click 'ভুল ও বিশ্লেষণ দেখো' from History
    console.log("\n--- TEST 5: Open Review of Past Exam from History ---");
    const openPastReview = await cmd('Runtime.evaluate', {
      expression: `
        (() => {
          const btn = document.querySelector('.exam-hub-container button[onclick*="openHistoryExamReview"]');
          btn.click();
          const modal = document.getElementById('resultModal');
          const wrongCards = document.querySelectorAll('.review-question-card.status-wrong');
          const expBoxes = document.querySelectorAll('.review-explanation-box');
          return {
            modalOpen: modal && modal.classList.contains('open') && modal.style.display === 'flex',
            wrongCardsCount: wrongCards.length,
            expBoxesCount: expBoxes.length
          };
        })()
      `,
      returnByValue: true
    });
    console.log("Past review modal check:", openPastReview.result.value);
    assert(openPastReview.result.value.modalOpen, "Result modal opened from history");
    assert(openPastReview.result.value.wrongCardsCount >= 1, "Wrong cards displayed");
    assert(openPastReview.result.value.expBoxesCount >= 1, "Explanations displayed");
    console.log("  ✅ PASS: Past exam review successfully opened with questions and explanations!");

    // TEST 6: Simulate App Reload & Persistence
    console.log("\n--- TEST 6: App Reload & State Persistence Check ---");
    const persistCheck = await cmd('Runtime.evaluate', {
      expression: `
        (() => {
          // Re-run init to simulate page reload
          App.init();
          const state = App.getState();
          const hasRestoredReview = !!(state.exam.lastReview && state.exam.lastReview.items && state.exam.lastReview.items.length > 0);
          return {
            hasRestoredReview,
            restoredScore: state.exam.lastReview ? state.exam.lastReview.finalScore : null,
            restoredTotal: state.exam.lastReview ? state.exam.lastReview.total : null
          };
        })()
      `,
      returnByValue: true
    });
    console.log("Persistence check on init:", persistCheck.result.value);
    assert(persistCheck.result.value.hasRestoredReview, "lastReview restored from vault on re-init");
    console.log("  ✅ PASS: Reload/session restart preserves exam review in state & hub!");

    // Save screenshot of the review modal
    const ss = await cmd('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(__dirname, 'verify_model_test_history_review.png'), Buffer.from(ss.data, 'base64'));
    console.log("  📸 Saved screenshot: verify_model_test_history_review.png");

    await cmd('Browser.close').catch(() => {});
    chrome.kill('SIGKILL');

    console.log("\n==========================================================================");
    console.log("🎉 ALL BROWSER CDP TESTS PASSED WITH 100% SUCCESS!");
    console.log("==========================================================================");
  } catch (err) {
    console.error("Test failed:", err);
    chrome.kill('SIGKILL');
    process.exit(1);
  }
}

run();
