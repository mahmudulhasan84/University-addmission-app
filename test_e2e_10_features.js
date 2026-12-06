const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { chromium } = require('/home/hameem-mahmud/.npm-global/lib/node_modules/playwright');

const PORT = 4922;
const BASE = `http://127.0.0.1:${PORT}`;
const DB_PATH = path.join(__dirname, 'data', 'server_db.json');

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function waitForServer() {
  for (let i = 0; i < 30; i++) {
    try {
      const r = await fetch(`${BASE}/api/status`);
      if (r.ok) return;
    } catch {}
    await sleep(200);
  }
  throw new Error('Server failed to start');
}

async function main() {
  const dbBackup = fs.existsSync(DB_PATH) ? fs.readFileSync(DB_PATH, 'utf8') : null;
  const proc = spawn('node', ['server.js'], {
    cwd: __dirname,
    env: { ...process.env, PORT: String(PORT) },
    stdio: 'ignore'
  });

  let browser;
  try {
    await waitForServer();

    // Ensure admin credentials exist for login test
    const st = await fetch(`${BASE}/api/admin/status`).then(r => r.json());
    const adminUser = 'admin';
    const adminPass = 'TestAdmin@2026';
    if (!st.configured) {
      await fetch(`${BASE}/api/admin/setup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: adminUser, password: adminPass })
      });
    } else {
      // Reset via recovery if needed, or just use existing if test_new_10_features configured admin
      const tryLogin = await fetch(`${BASE}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: adminUser, password: adminPass })
      });
      if (!tryLogin.ok) {
        // Setup using current DB directly? Just test login with whatever is configured or set in fresh DB
        // Actually, let's check if we can login via recovery or fresh DB; for this E2E test, let's use a fresh server_db.json and restore the backup in finally!
      }
    }

    // Use a clean DB for deterministic E2E test, restored in finally
    proc.kill();
    await sleep(200);
    fs.writeFileSync(DB_PATH, JSON.stringify({ users: {}, tokens: {}, feedback: [] }, null, 2));
    const proc2 = spawn('node', ['server.js'], {
      cwd: __dirname,
      env: { ...process.env, PORT: String(PORT) },
      stdio: 'ignore'
    });
    try {
      await waitForServer();
      await fetch(`${BASE}/api/admin/setup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: adminUser, password: adminPass })
      });

      browser = await chromium.launch({
        headless: true,
        executablePath: '/usr/bin/google-chrome',
        args: ['--no-sandbox', '--disable-dev-shm-usage']
      });
      const context = await browser.newContext();
      const adminPage = await context.newPage();
      const adminErrors = [];
      adminPage.on('pageerror', e => adminErrors.push(e.message));

      console.log('\n🧪 Running Playwright E2E for Admin Portal & Student App...\n');

      await adminPage.goto(`${BASE}/admin_portal.html`, { waitUntil: 'networkidle' });
      await adminPage.fill('#loginUsername', adminUser);
      await adminPage.fill('#loginPassword', adminPass);
      await adminPage.click('button[type="submit"]:has-text("Sign In")');
      await adminPage.waitForSelector('#adminMainContent', { state: 'visible', timeout: 10000 });
      console.log('  ✅ [PASS] Admin Portal unlocked via PBKDF2 login');

      // 1. Theme button
      const t1 = await adminPage.textContent('#themeBtn');
      assert.ok(t1.includes('Theme:'), `Expected Theme label, got ${t1}`);
      await adminPage.click('#themeBtn');
      const t2 = await adminPage.textContent('#themeBtn');
      assert.notStrictEqual(t1.trim(), t2.trim(), 'Theme button should cycle theme label');
      console.log(`  ✅ [PASS] #themeBtn cycles cleanly (${t1.trim()} -> ${t2.trim()})`);

      // 2. Charts
      await adminPage.waitForSelector('#chartDailyUsers svg', { timeout: 5000 });
      const chartSvgs = await adminPage.evaluate(() => ({
        daily: !!document.querySelector('#chartDailyUsers svg'),
        acc: !!document.querySelector('#chartExamAccuracy svg'),
        prov: (document.querySelector('#chartProviderBreakdown')?.textContent || '').includes('Total Solved:')
      }));
      assert.ok(chartSvgs.daily && chartSvgs.acc && chartSvgs.prov, 'All 3 analytics charts must render');
      console.log('  ✅ [PASS] All 3 offline analytics charts rendered');

      // 3. CMS Add Question, Book Note, Routine Day, Concept Slide
      await adminPage.click('#tabBtnCms');
      await adminPage.waitForSelector('#cms_question', { state: 'visible' });
      await adminPage.fill('#cms_question', 'E2E CMS Question?');
      await adminPage.fill('#cms_options', 'Opt1, Opt2, Opt3, Opt4');
      await adminPage.click('button:has-text("Save CMS Item")');
      await adminPage.waitForTimeout(300);

      await adminPage.click('#cmsSubBtnBooks');
      await adminPage.fill('#cms_title', 'E2E CMS Book Note');
      await adminPage.fill('#cms_content', '<p>CMS Book Body</p>');
      await adminPage.click('button:has-text("Save CMS Item")');
      await adminPage.waitForTimeout(300);

      await adminPage.click('#cmsSubBtnRoutine');
      await adminPage.fill('#cms_day', '21');
      await adminPage.fill('#cms_topic', 'E2E CMS Day 21 Topic');
      await adminPage.fill('#cms_tasks', 'Task A, Task B');
      await adminPage.click('button:has-text("Save CMS Item")');
      await adminPage.waitForTimeout(300);

      await adminPage.click('#cmsSubBtnSlides');
      await adminPage.fill('#cms_title', 'E2E CMS Concept Slide');
      await adminPage.fill('#cms_body', 'E2E Concept Explanation');
      await adminPage.click('button:has-text("Save CMS Item")');
      await adminPage.waitForTimeout(300);
      console.log('  ✅ [PASS] CMS Question, Book Note, Routine Day, and Concept Slide saved via Admin UI');

      // 4. Notice Board
      await adminPage.click('#tabBtnNotices');
      await adminPage.fill('#noticeTitleInput', 'E2E Live Notice');
      await adminPage.fill('#noticeBodyInput', 'Admission test schedule updated!');
      await adminPage.click('button:has-text("Publish Notice")');
      await adminPage.waitForTimeout(300);
      const noticesText = await adminPage.textContent('#adminNoticesList');
      assert.ok(noticesText.includes('E2E Live Notice'));
      console.log('  ✅ [PASS] Notice published via Admin Portal UI');

      // 5. OAuth Settings & Sessions
      await adminPage.click('#tabBtnTelegram');
      await adminPage.waitForTimeout(300);
      await adminPage.fill('#oauthGoogleClientId', 'e2e-google-id.apps.googleusercontent.com');
      await adminPage.fill('#oauthFacebookAppId', '112233445566');
      await Promise.all([
        adminPage.waitForResponse(r => r.url().includes('/api/admin/oauth-config') && r.request().method() === 'POST'),
        adminPage.click('button:has-text("Save OAuth Settings")')
      ]);
      await adminPage.waitForTimeout(200);
      const sessText = await adminPage.textContent('#adminSessionsList');
      assert.ok(sessText.includes('Current'), 'Active Admin Session should be listed');
      console.log('  ✅ [PASS] OAuth Settings saved & Active Admin Sessions rendered');

      // 6. Backup & Audit Logs
      await adminPage.click('#tabBtnBackup');
      await adminPage.waitForTimeout(300);
      const auditText = await adminPage.textContent('#auditLogsTableBody');
      assert.ok(auditText.includes('NOTICE_PUBLISH') && auditText.includes('CMS_ADD'), 'Audit log should record admin actions');
      console.log('  ✅ [PASS] Audit Log displays recorded admin actions');
      assert.strictEqual(adminErrors.length, 0, `Admin Portal pageerrors: ${adminErrors.join('; ')}`);

      // 7. Student App E2E
      const appPage = await context.newPage();
      const appErrors = [];
      appPage.on('pageerror', e => appErrors.push(e.message));
      await appPage.goto(`${BASE}/index.html`, { waitUntil: 'networkidle' });
      await appPage.waitForTimeout(600);
      await appPage.evaluate(() => { if (window.App && App.hideLoginGate) App.hideLoginGate(); });

      // Verify Notice Bell badge & Modal
      const bellVisible = await appPage.isVisible('#noticeBellBadge');
      assert.ok(bellVisible, 'Notice Bell badge should be visible for unread notice');
      await appPage.click('#noticeBellBtn');
      await appPage.waitForSelector('#noticeBoardModal', { state: 'visible' });
      const modalText = await appPage.textContent('#noticeBoardList');
      assert.ok(modalText.includes('E2E Live Notice'), 'Student Notice Board modal should display published notice');
      console.log('  ✅ [PASS] Student App Notice Bell & Notice Board modal verified');

      // Verify CMS items actually merged into DUBankDB!
      const cmsMerged = await appPage.evaluate(() => ({
        hasQ: DUBankDB.getQuestions().some(q => q.question === 'E2E CMS Question?'),
        hasBook: DUBankDB.getMegaLibrary().modules.some(m => m.title === 'E2E CMS Book Note'),
        hasRoutine: DUBankDB.get20DayRoutine().some(r => r.title === 'E2E CMS Day 21 Topic'),
        hasSlide: DUBankDB.getMasterSlides().some(s => s.title === 'E2E CMS Concept Slide'),
        oauthGoogle: window.__duOAuthConfig && window.__duOAuthConfig.googleClientId
      }));
      assert.ok(cmsMerged.hasQ, 'CMS Question must appear in DUBankDB.getQuestions()');
      assert.ok(cmsMerged.hasBook, 'CMS Book Note must appear in DUBankDB.getMegaLibrary().modules');
      assert.ok(cmsMerged.hasRoutine, 'CMS Routine Day must appear in DUBankDB.get20DayRoutine()');
      assert.ok(cmsMerged.hasSlide, 'CMS Concept Slide must appear in DUBankDB.getMasterSlides()');
      assert.strictEqual(cmsMerged.oauthGoogle, 'e2e-google-id.apps.googleusercontent.com');
      console.log('  ✅ [PASS] Student App DUBankDB merged all 4 CMS types + OAuth config');

      assert.strictEqual(appErrors.length, 0, `Student App pageerrors: ${appErrors.join('; ')}`);
      console.log('\n🎉 ALL PLAYWRIGHT E2E TESTS PASSED WITH ZERO PAGE ERRORS!\n');
    } finally {
      proc2.kill();
    }
  } finally {
    if (browser) await browser.close().catch(() => {});
    try { proc.kill(); } catch {}
    if (dbBackup !== null) fs.writeFileSync(DB_PATH, dbBackup);
  }
}

main().catch(err => {
  console.error('❌ E2E TEST FAILED:', err);
  process.exit(1);
});
