const assert = require('assert');
const path = require('path');
const { spawn } = require('child_process');
const { chromium } = require('/home/hameem-mahmud/.npm-global/lib/node_modules/playwright');

const rootDir = path.resolve(__dirname);
const TEST_PORT = 4899;
const BASE_URL = `http://127.0.0.1:${TEST_PORT}`;
const ADMIN_KEY = process.env.TEST_ADMIN_ENV_KEY || 'test_env_admin_secret_2026';

async function waitForServer(url, timeoutMs = 8000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${url}/api/status`);
      if (res.ok) return true;
    } catch (e) {}
    await new Promise(r => setTimeout(r, 200));
  }
  throw new Error('Server did not start in time');
}

async function run() {
  let serverProc;
  let browser;
  const createdIds = [];

  try {
    serverProc = spawn('node', ['server.js'], {
      cwd: rootDir,
      env: { ...process.env, PORT: String(TEST_PORT), ADMIN_SECRET_KEY: ADMIN_KEY },
      stdio: ['ignore', 'pipe', 'pipe']
    });

    await waitForServer(BASE_URL);
    console.log('✅ Test server started on', BASE_URL);

    // 1. Backend API Validation & Auth Tests
    console.log('1️⃣ Testing /api/feedback validation and admin auth...');
    const emptyRes = await fetch(`${BASE_URL}/api/feedback`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: '   ' })
    });
    assert.strictEqual(emptyRes.status, 400, 'Empty feedback message must return 400');

    const unauthRes = await fetch(`${BASE_URL}/api/admin/feedback`);
    assert.strictEqual(unauthRes.status, 401, 'GET /api/admin/feedback without x-admin-key must return 401');

    // 2. Playwright Browser E2E Tests
    browser = await chromium.launch({
      headless: true,
      executablePath: '/usr/bin/google-chrome',
      args: ['--no-sandbox', '--disable-dev-shm-usage']
    });
    const context = await browser.newContext({ viewport: { width: 412, height: 892 } });
    const page = await context.newPage();

    // Seed logged-in user in localStorage so Login Gate is bypassed cleanly
    await page.addInitScript(() => {
      localStorage.setItem('du_auth_user', JSON.stringify({
        id: 'usr_test_fb',
        username: 'test_student',
        displayName: 'Test Student',
        phone: '01711223344',
        authProvider: 'phone'
      }));
      localStorage.setItem('du_auth_token', 'test_token');
    });

    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);

    // Dismiss OTA modal if shown
    const laterBtn = await page.$('#otaUpdateLaterBtn');
    if (laterBtn && await laterBtn.isVisible()) {
      await laterBtn.click();
    }

    // 2a. Open Drawer Menu -> Feedback & Report Box
    console.log('2️⃣ Testing Drawer Menu Feedback & Report Box...');
    await page.click('#menuToggleBtn');
    await page.waitForSelector('#drawerFeedbackBtn', { state: 'visible' });
    const drawerText = await page.textContent('#drawerFeedbackBtn');
    assert(drawerText.includes('Feedback & Report Box'), 'Drawer must have Feedback & Report Box');
    await page.click('#drawerFeedbackBtn');

    await page.waitForSelector('#feedbackModal', { state: 'visible' });
    const promptText = (await page.textContent('#feedbackPromptLabel')).trim();
    assert.strictEqual(
      promptText,
      'Write your complaint, mistake details, or suggestion here...',
      'Top instruction text must match exact requirement'
    );
    const textareaVal = await page.inputValue('#feedbackMessageInput');
    assert.strictEqual(textareaVal, '', 'Textarea must initially be empty');
    const submitBtnText = (await page.textContent('#feedbackSubmitBtn')).trim();
    assert.strictEqual(submitBtnText, 'Submit', 'Submit button must be labeled Submit');

    // Submit feedback from drawer
    const drawerMsg = `E2E Menu Feedback ${Date.now()}`;
    await page.fill('#feedbackMessageInput', drawerMsg);
    await page.click('#feedbackSubmitBtn');
    await page.waitForFunction(() => {
      const m = document.getElementById('feedbackModal');
      return !m || m.style.display === 'none';
    }, { timeout: 5000 });
    console.log('✅ PASS: Drawer Feedback & Report Box submitted and closed.');

    // 2b. Routine Card Report button
    console.log('3️⃣ Testing Report button on Routine, Books, Question Bank, and Master Concepts...');
    const routineReportBtn = await page.waitForSelector('#routineWorkspace .card-report-btn');
    assert.strictEqual((await routineReportBtn.textContent()).trim(), 'Report');
    await routineReportBtn.click();
    await page.waitForSelector('#feedbackModal', { state: 'visible' });
    const routineCtx = await page.textContent('#feedbackContextPill');
    assert(routineCtx.includes('Routine Day'), 'Routine Report button must pre-tag Routine Day context');
    await page.click('#feedbackModal .drawer-close-btn');

    // 2c. Books (Library) slide Report button
    await page.evaluate(() => App.switchMode('library'));
    const bookReportBtn = await page.waitForSelector('#libraryWorkspace .card-report-btn');
    assert.strictEqual((await bookReportBtn.textContent()).trim(), 'Report');
    await bookReportBtn.click();
    await page.waitForSelector('#feedbackModal', { state: 'visible' });
    const bookCtx = await page.textContent('#feedbackContextPill');
    assert(bookCtx.includes('Reporting:'), 'Library slide Report button must pre-tag slide context');
    await page.click('#feedbackModal .drawer-close-btn');

    // 2d. Question Bank Question Card Report button + submission
    await page.evaluate(() => { App.switchMode('study'); App.switchToBankDeck(); });
    const qReportBtn = await page.waitForSelector('#slideWorkspace .card-report-btn');
    assert.strictEqual((await qReportBtn.textContent()).trim(), 'Report');
    await qReportBtn.click();
    await page.waitForSelector('#feedbackModal', { state: 'visible' });
    const qCtx = await page.textContent('#feedbackContextPill');
    assert(qCtx.includes('Question') || qCtx.includes('Written Q'), 'Question card Report button must pre-tag question context');
    const qMsg = `E2E Question Report ${Date.now()}`;
    await page.fill('#feedbackMessageInput', qMsg);
    await page.click('#feedbackSubmitBtn');
    await page.waitForFunction(() => {
      const m = document.getElementById('feedbackModal');
      return !m || m.style.display === 'none';
    }, { timeout: 5000 });

    // 2e. Master Concepts Slide Report button
    await page.evaluate(() => App.switchMode('concepts'));
    const conceptReportBtn = await page.waitForSelector('#masterConceptsView .card-report-btn');
    assert.strictEqual((await conceptReportBtn.textContent()).trim(), 'Report');
    await conceptReportBtn.click();
    await page.waitForSelector('#feedbackModal', { state: 'visible' });
    const conceptCtx = await page.textContent('#feedbackContextPill');
    assert(conceptCtx.includes('Master Concept'), 'Master Concept Report button must pre-tag concept context');
    await page.click('#feedbackModal .drawer-close-btn');
    console.log('✅ PASS: Compact Report button verified on Routine, Books, Question Bank, and Master Concepts.');

    // 3. Offline Queue & Auto-Flush test
    console.log('4️⃣ Testing offline queue & online auto-flush...');
    const offlineMsg = `E2E Offline Queued ${Date.now()}`;
    await context.setOffline(true);
    await page.evaluate(() => App.openFeedbackModal({ category: 'App Bug / Technical Issue', contextRef: 'Offline Test' }));
    await page.waitForSelector('#feedbackModal', { state: 'visible' });
    await page.fill('#feedbackMessageInput', offlineMsg);
    await page.click('#feedbackSubmitBtn');
    await page.waitForTimeout(500);

    const queuedRaw = await page.evaluate(() => localStorage.getItem('du_pending_feedback_queue'));
    assert(queuedRaw && queuedRaw.includes(offlineMsg), 'Offline feedback must be queued in localStorage');

    await context.setOffline(false);
    const flushedCount = await page.evaluate(() => App.flushPendingFeedback());
    assert(flushedCount >= 1, 'Online flush must send queued feedback');
    const afterQueue = await page.evaluate(() => localStorage.getItem('du_pending_feedback_queue'));
    assert(!afterQueue, 'Queue must be cleared after flush');
    console.log('✅ PASS: Offline queue & auto-flush verified.');

    // 4. Verify persistence via Admin API
    console.log('5️⃣ Verifying backend persistence & Admin Portal UI...');
    const listRes = await fetch(`${BASE_URL}/api/admin/feedback`, {
      headers: { 'x-admin-key': ADMIN_KEY }
    }).then(r => r.json());
    assert(listRes.success && Array.isArray(listRes.items), 'Admin feedback list must succeed');

    const foundDrawer = listRes.items.find(i => i.message === drawerMsg);
    const foundQ = listRes.items.find(i => i.message === qMsg);
    const foundOffline = listRes.items.find(i => i.message === offlineMsg);
    assert(foundDrawer && foundDrawer.userName === 'Test Student' && foundDrawer.userPhone === '01711223344', 'Drawer feedback with user identity must persist');
    assert(foundQ, 'Question report feedback must persist');
    assert(foundOffline, 'Flushed offline feedback must persist');
    createdIds.push(foundDrawer.id, foundQ.id, foundOffline.id);

    // 5. Admin Portal UI test (authenticate via /api/admin/login for real adminToken)
    const loginRes = await fetch(`${BASE_URL}/api/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ adminKey: ADMIN_KEY })
    }).then(r => r.json());
    assert(loginRes.success && loginRes.adminToken, 'Admin login must return real adminToken');
    const adminPage = await context.newPage();
    await adminPage.addInitScript((tok) => {
      sessionStorage.setItem('du_portal_admin_token', tok);
    }, loginRes.adminToken);
    await adminPage.goto(`${BASE_URL}/admin_portal.html`, { waitUntil: 'networkidle' });
    await adminPage.waitForSelector('#tabBtnFeedback', { state: 'visible' });
    await adminPage.click('#tabBtnFeedback');
    await adminPage.waitForSelector('.feedback-card', { state: 'visible' });
    const adminFeedText = await adminPage.textContent('#adminFeedbackList');
    assert(adminFeedText.includes(drawerMsg), 'Admin Portal must display submitted feedback');

    await adminPage.click('#tabBtnTelegram');
    await adminPage.waitForSelector('#tgBotToken', { state: 'visible' });
    await adminPage.waitForSelector('#tgChatId', { state: 'visible' });

    // Test PATCH resolve & delete
    const patchRes = await fetch(`${BASE_URL}/api/admin/feedback`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', 'x-admin-key': ADMIN_KEY },
      body: JSON.stringify({ id: foundDrawer.id, status: 'resolved' })
    }).then(r => r.json());
    assert(patchRes.success && patchRes.item.status === 'resolved', 'PATCH must mark feedback resolved');

    for (const id of createdIds) {
      await fetch(`${BASE_URL}/api/admin/feedback`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', 'x-admin-key': ADMIN_KEY },
        body: JSON.stringify({ id, action: 'delete' })
      });
    }
    console.log('✅ PASS: Admin Portal UI, PATCH resolve/delete, and Telegram Settings verified.');
    console.log('\n🎉 ALL FEEDBACK & REPORT E2E TESTS PASSED 100%!');
  } finally {
    if (browser) await browser.close();
    if (serverProc) serverProc.kill('SIGTERM');
  }
}

run().catch(err => {
  console.error('❌ Test failed:', err);
  process.exit(1);
});
