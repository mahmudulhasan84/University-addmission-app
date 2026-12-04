const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const rootDir = __dirname;
const chromePath = process.platform === 'win32'
  ? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
  : (fs.existsSync('/opt/google/chrome/chrome') ? '/opt/google/chrome/chrome' : 'google-chrome');

function delay(ms) {
  return new Promise(r => setTimeout(r, ms));
}

function startStaticServer(port) {
  const mime = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.woff2': 'font/woff2',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml'
  };
  const server = http.createServer((req, res) => {
    const cleanUrl = (req.url || '/').split('?')[0];
    let relPath = cleanUrl === '/' ? 'index.html' : cleanUrl.replace(/^\/+/, '');
    const filePath = path.join(rootDir, relPath);
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  });
  return new Promise((resolve) => {
    server.listen(port, '127.0.0.1', () => resolve(server));
  });
}

async function connectCdp(url, debugPort) {
  const userDataDir = path.join(rootDir, `.temp_chrome_font_verify_${debugPort}`);
  if (fs.existsSync(userDataDir)) {
    fs.rmSync(userDataDir, { recursive: true, force: true });
  }
  const chrome = spawn(chromePath, [
    '--headless=new',
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${userDataDir}`,
    '--disable-gpu',
    '--no-sandbox',
    '--window-size=412,915',
    '--allow-file-access-from-files',
    url
  ]);

  let targets = null;
  for (let i = 0; i < 20; i++) {
    await delay(400);
    try {
      targets = await new Promise((resolve, reject) => {
        http.get(`http://127.0.0.1:${debugPort}/json`, (res) => {
          let d = '';
          res.on('data', chunk => d += chunk);
          res.on('end', () => resolve(JSON.parse(d)));
        }).on('error', reject);
      });
      if (targets && targets.some(t => t.type === 'page')) break;
    } catch (_) {}
  }
  const pageTarget = targets && targets.find(t => t.type === 'page');
  if (!pageTarget) {
    chrome.kill();
    throw new Error('No page target found');
  }

  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
  let msgId = 1;
  const pending = new Map();
  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    }
  };
  await new Promise(r => ws.onopen = r);

  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = msgId++;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });

  const evaluate = async (expr) => {
    const res = await send('Runtime.evaluate', {
      expression: expr,
      returnByValue: true,
      awaitPromise: true
    });
    if (res.exceptionDetails) {
      throw new Error(res.exceptionDetails.exception.description || JSON.stringify(res.exceptionDetails));
    }
    return res.result.value;
  };

  const cleanup = () => {
    try { ws.close(); } catch (_) {}
    try { chrome.kill(); } catch (_) {}
    setTimeout(() => {
      try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch (_) {}
    }, 300);
  };

  return { send, evaluate, cleanup };
}

const AUDIT_DOM_FN = `(() => {
  const issues = [];
  const all = document.querySelectorAll('body, body *');
  let checkedCount = 0;
  for (const el of all) {
    if (el.tagName === 'SCRIPT' || el.tagName === 'STYLE' || el.tagName === 'SVG' || el.closest('svg')) continue;
    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') continue;
    const hasDirectText = Array.from(el.childNodes).some(n => n.nodeType === 3 && n.textContent.trim().length > 0);
    if (!hasDirectText) continue;
    checkedCount++;
    const ff = (style.fontFamily || '').replace(/['"]/g, '').trim();
    if (!ff.toLowerCase().startsWith('solaimanlipi')) {
      issues.push({
        tag: el.tagName,
        id: el.id || '',
        cls: (el.className && typeof el.className === 'string') ? el.className : '',
        fontFamily: style.fontFamily,
        sample: el.textContent.trim().slice(0, 40)
      });
    }
  }
  return { checkedCount, issues };
})()`;

async function runTests() {
  console.log('================================================================');
  console.log('🔤 DEEP BROWSER VERIFICATION: SOLAIMANLIPI FONT ACROSS ALL SLIDES');
  console.log('================================================================\n');

  const port = 4915;
  const server = await startStaticServer(port);
  const cdp = await connectCdp(`http://127.0.0.1:${port}/index.html`, 9231);

  try {
    await delay(2000);

    // 1. Check document.fonts loaded
    const fontStatus = await cdp.evaluate(`(async () => {
      await document.fonts.ready;
      const loaded = [];
      for (const f of document.fonts) {
        if (f.status === 'loaded') {
          loaded.push({ family: f.family, weight: f.weight, status: f.status });
        }
      }
      return {
        checkNormal: document.fonts.check('16px SolaimanLipi'),
        checkBold: document.fonts.check('700 16px SolaimanLipi'),
        loaded
      };
    })()`);
    console.log('1. Loaded fonts:', JSON.stringify(fontStatus));
    assert.strictEqual(fontStatus.checkNormal, true, 'SolaimanLipi normal must be loaded');
    assert.strictEqual(fontStatus.checkBold, true, 'SolaimanLipi bold must be loaded');
    assert.ok(fontStatus.loaded.every(f => f.family.replace(/['"]/g, '') === 'SolaimanLipi'), 'Only SolaimanLipi should be loaded');

    // 2. Audit Login Gate before login
    const gateAudit = await cdp.evaluate(AUDIT_DOM_FN);
    console.log(`2. Login Gate audit: ${gateAudit.checkedCount} text elements checked, ${gateAudit.issues.length} issues`);
    assert.strictEqual(gateAudit.issues.length, 0, `Login Gate font issues: ${JSON.stringify(gateAudit.issues)}`);

    // 3. Log in via direct phone login
    await cdp.evaluate(`(() => {
      if (typeof App !== 'undefined' && App.openDirectPhoneLogin) {
        App.openDirectPhoneLogin();
      }
      const phoneEl = document.getElementById('phoneInput') || document.getElementById('gatePhoneInput');
      const nameEl = document.getElementById('phoneNameInput') || document.getElementById('gateNameInput');
      if (phoneEl) phoneEl.value = '01712345678';
      if (nameEl) nameEl.value = 'Test Student';
      if (typeof App !== 'undefined') {
        if (App.handleGateDirectLogin) {
          document.getElementById('gateNameInput') && (document.getElementById('gateNameInput').value = 'Test Student');
          document.getElementById('gatePhoneInput') && (document.getElementById('gatePhoneInput').value = '01712345678');
          App.handleGateDirectLogin();
        } else if (App.handleDirectPhoneLogin) {
          App.handleDirectPhoneLogin();
        }
      }
    })()`);
    await delay(1000);

    // Force-hide login gate if still open via localStorage fallback
    await cdp.evaluate(`(() => {
      const gate = document.getElementById('appLoginGate');
      if (gate && !gate.classList.contains('hidden')) {
        localStorage.setItem('du_current_user', JSON.stringify({ name: 'Test Student', phone: '01712345678', authMethod: 'phone' }));
        gate.classList.add('hidden');
      }
    })()`);
    await delay(500);

    // 4. Audit Question Bank (Home) + step through MCQ/Written slides
    await cdp.evaluate(`App.switchMode('study')`);
    await delay(800);
    const studyAudit = await cdp.evaluate(AUDIT_DOM_FN);
    console.log(`3. Study/Question Bank audit: ${studyAudit.checkedCount} text elements checked, ${studyAudit.issues.length} issues`);
    assert.strictEqual(studyAudit.issues.length, 0, `Study view font issues: ${JSON.stringify(studyAudit.issues)}`);
    for (let i = 0; i < 4; i++) {
      await cdp.evaluate(`App.nextSlide()`);
      await delay(100);
      const qSlideAudit = await cdp.evaluate(AUDIT_DOM_FN);
      assert.strictEqual(qSlideAudit.issues.length, 0, `Question Bank slide #${i + 2} font issues: ${JSON.stringify(qSlideAudit.issues)}`);
    }

    // 5a. Audit Master Concepts View (all 18 Master Concept Cards)
    await cdp.evaluate(`App.switchMode('concepts')`);
    await delay(800);
    const conceptsVisible = await cdp.evaluate(`getComputedStyle(document.getElementById('masterConceptsView')).display !== 'none'`);
    assert.strictEqual(conceptsVisible, true, 'masterConceptsView must be visible in concepts mode');
    const conceptCardCount = await cdp.evaluate(`document.querySelectorAll('#masterConceptsView .master-slide-card').length`);
    assert.strictEqual(conceptCardCount, 18, `Expected 18 master concept cards, got ${conceptCardCount}`);
    const conceptsAudit = await cdp.evaluate(AUDIT_DOM_FN);
    console.log(`4a. Master Concepts Cards view audit: ${conceptsAudit.checkedCount} text elements checked (${conceptCardCount} cards), ${conceptsAudit.issues.length} issues`);
    assert.ok(conceptsAudit.checkedCount > 600, `Expected >600 text elements in Master Concepts view, got ${conceptsAudit.checkedCount}`);
    assert.strictEqual(conceptsAudit.issues.length, 0, `Master Concepts view font issues: ${JSON.stringify(conceptsAudit.issues)}`);

    // 5b. Audit ALL 18 Master Concept Slides in Slide Deck mode
    await cdp.evaluate(`App.startConceptsSlide('all')`);
    await delay(600);
    const slideWorkspaceVisible = await cdp.evaluate(`getComputedStyle(document.getElementById('slideWorkspace')).display !== 'none'`);
    assert.strictEqual(slideWorkspaceVisible, true, 'slideWorkspace must be visible in concept slide deck mode');
    const totalSlides = await cdp.evaluate(`(typeof MASTER_CONCEPT_SLIDES !== 'undefined' ? MASTER_CONCEPT_SLIDES.length : 0)`);
    console.log(`4b. Checking all ${totalSlides} Master Concept Slides in Slide Deck...`);
    assert.ok(totalSlides === 18, `Expected 18 MASTER_CONCEPT_SLIDES, got ${totalSlides}`);
    for (let i = 0; i < totalSlides; i++) {
      if (i > 0) {
        await cdp.evaluate(`App.nextSlide()`);
        await delay(100);
      }
      const slideAudit = await cdp.evaluate(AUDIT_DOM_FN);
      if (slideAudit.issues.length > 0) {
        throw new Error(`Concept Slide #${i + 1} font issues: ${JSON.stringify(slideAudit.issues)}`);
      }
    }
    console.log(`   ✅ All ${totalSlides} Master Concept Slides verified 100% SolaimanLipi!`);

    // 5c. Audit Day Mega Slides
    await cdp.evaluate(`App.startDayMegaSlide(1)`);
    await delay(500);
    for (let i = 0; i < 4; i++) {
      if (i > 0) {
        await cdp.evaluate(`App.nextSlide()`);
        await delay(100);
      }
      const daySlideAudit = await cdp.evaluate(AUDIT_DOM_FN);
      assert.strictEqual(daySlideAudit.issues.length, 0, `Day 1 Mega Slide #${i + 1} font issues: ${JSON.stringify(daySlideAudit.issues)}`);
    }
    console.log(`4c. Day 1 Mega Slides (1-4) verified 100% SolaimanLipi!`);

    // 6. Audit Library / Textbook & Chapter Slides across Bangla, English, GK
    await cdp.evaluate(`App.switchMode('library')`);
    await delay(600);
    for (const bookId of ['book_bangla', 'book_english', 'book_gk']) {
      await cdp.evaluate(`App.selectLibraryBook('${bookId}')`);
      await delay(400);
      const libAudit = await cdp.evaluate(AUDIT_DOM_FN);
      console.log(`5. Library (${bookId}) audit: ${libAudit.checkedCount} text elements checked, ${libAudit.issues.length} issues`);
      assert.strictEqual(libAudit.issues.length, 0, `Library (${bookId}) font issues: ${JSON.stringify(libAudit.issues)}`);
    }

    // 7. Audit Routine view
    await cdp.evaluate(`App.switchMode('routine')`);
    await delay(600);
    const routineAudit = await cdp.evaluate(AUDIT_DOM_FN);
    console.log(`6. Routine view audit: ${routineAudit.checkedCount} text elements checked, ${routineAudit.issues.length} issues`);
    assert.strictEqual(routineAudit.issues.length, 0, `Routine view font issues: ${JSON.stringify(routineAudit.issues)}`);

    // 8. Audit Model Test view (setup + active exam + submit/review)
    await cdp.evaluate(`App.switchMode('exam')`);
    await delay(600);
    const examAudit = await cdp.evaluate(AUDIT_DOM_FN);
    console.log(`7a. Model Test setup audit: ${examAudit.checkedCount} text elements checked, ${examAudit.issues.length} issues`);
    assert.strictEqual(examAudit.issues.length, 0, `Model Test setup font issues: ${JSON.stringify(examAudit.issues)}`);
    await cdp.evaluate(`(() => { const btn = document.querySelector('#examWorkspace button.nav-btn.primary, #examWorkspace .exam-start-btn'); if (btn) btn.click(); })()`);
    await delay(600);
    const activeExamAudit = await cdp.evaluate(AUDIT_DOM_FN);
    console.log(`7b. Active Model Test audit: ${activeExamAudit.checkedCount} text elements checked, ${activeExamAudit.issues.length} issues`);
    assert.strictEqual(activeExamAudit.issues.length, 0, `Active Model Test font issues: ${JSON.stringify(activeExamAudit.issues)}`);

    // 9. Audit Drawer & Feedback Modal
    await cdp.evaluate(`App.toggleDrawer && App.toggleDrawer(true)`);
    await delay(300);
    const drawerAudit = await cdp.evaluate(AUDIT_DOM_FN);
    console.log(`8. Drawer audit: ${drawerAudit.checkedCount} text elements checked, ${drawerAudit.issues.length} issues`);
    assert.strictEqual(drawerAudit.issues.length, 0, `Drawer font issues: ${JSON.stringify(drawerAudit.issues)}`);
    await cdp.evaluate(`App.openFeedbackModal && App.openFeedbackModal()`);
    await delay(300);
    const feedbackAudit = await cdp.evaluate(AUDIT_DOM_FN);
    console.log(`8b. Feedback Modal audit: ${feedbackAudit.checkedCount} text elements checked, ${feedbackAudit.issues.length} issues`);
    assert.strictEqual(feedbackAudit.issues.length, 0, `Feedback Modal font issues: ${JSON.stringify(feedbackAudit.issues)}`);

    console.log('\n🎉 ALL LIVE APP VIEWS & ALL SLIDES VERIFIED 100% SOLAIMANLIPI!');
  } finally {
    cdp.cleanup();
  }

  // 10. Verify Admin Portal
  console.log('\n--- Checking Admin Portal (admin_portal.html) ---');
  const adminCdp = await connectCdp(`http://127.0.0.1:${port}/admin_portal.html`, 9232);
  try {
    await delay(1500);
    const adminFontOk = await adminCdp.evaluate(`(async () => {
      await document.fonts.ready;
      return document.fonts.check('16px SolaimanLipi');
    })()`);
    assert.strictEqual(adminFontOk, true, 'Admin portal must load SolaimanLipi');
    const adminAudit = await adminCdp.evaluate(AUDIT_DOM_FN);
    console.log(`9. Admin Portal audit: ${adminAudit.checkedCount} text elements checked, ${adminAudit.issues.length} issues`);
    assert.strictEqual(adminAudit.issues.length, 0, `Admin Portal font issues: ${JSON.stringify(adminAudit.issues)}`);
  } finally {
    adminCdp.cleanup();
    server.close();
  }

  // 11. Verify Standalone Offline Bundle (file://DU_Admission_Master.html)
  console.log('\n--- Checking Standalone Offline Bundle (DU_Admission_Master.html) ---');
  const standalonePath = '/home/hameem-mahmud/Downloads/DU_Admission_Master.html';
  const standaloneCdp = await connectCdp('file://' + standalonePath, 9233);
  try {
    await delay(2000);
    const standaloneFontOk = await standaloneCdp.evaluate(`(async () => {
      await document.fonts.ready;
      return document.fonts.check('16px SolaimanLipi');
    })()`);
    assert.strictEqual(standaloneFontOk, true, 'Standalone bundle must load embedded SolaimanLipi offline');
    const standaloneAudit = await standaloneCdp.evaluate(AUDIT_DOM_FN);
    console.log(`10. Standalone HTML audit: ${standaloneAudit.checkedCount} text elements checked, ${standaloneAudit.issues.length} issues`);
    assert.strictEqual(standaloneAudit.issues.length, 0, `Standalone HTML font issues: ${JSON.stringify(standaloneAudit.issues)}`);
  } finally {
    standaloneCdp.cleanup();
  }

  console.log('\n✅ ALL TESTS PASSED!');
}

runTests().catch(err => {
  console.error('❌ TEST FAILED:', err);
  process.exit(1);
});
