const assert = require('assert');
const fs = require('fs');
const path = require('path');
const http = require('http');
const { chromium } = require('/home/hameem-mahmud/.npm-global/lib/node_modules/playwright');
const { buildDist } = require('./build_dist');

(async () => {
  const rootDir = __dirname;
  buildDist();

  const distOta = JSON.parse(fs.readFileSync(path.join(rootDir, 'dist', 'ota_bundle.json'), 'utf8'));
  assert(distOta.standaloneHtml && distOta.standaloneHtml.length > 500000, 'dist/ota_bundle.json must contain standaloneHtml');

  // Create simulated OLD v3.0.0 offline APK HTML file
  const tempOldHtmlPath = path.join(rootDir, '.temp_old_apk_sim.html');
  let oldHtml = distOta.standaloneHtml.replace('<head>', '<head>\n<script>window.__DU_BUNDLED_VERSION__="3.0.0";window.__DU_BUNDLED_BUILD__=300;</script>');
  oldHtml = oldHtml.replace('Admission Portal', 'OLD_APK_MARKER');
  fs.writeFileSync(tempOldHtmlPath, oldHtml, 'utf8');

  // Create simulated NEW v9.9.9 OTA server
  const newHtml = distOta.standaloneHtml.replace('Admission Portal', 'NEW_OTA_APPLIED_MARKER');
  const remoteBundle = Object.assign({}, distOta, {
    version: '9.9.9',
    build: 999,
    standaloneHtml: newHtml
  });
  const remoteVersion = {
    version: '9.9.9',
    build: 999,
    releaseTitle: 'New Update Available!',
    releaseSubtitle: 'Explore New Features',
    releaseNotes: 'Test full HTML+CSS+JS+Data OTA',
    bundleUrl: 'ota_bundle.json'
  };

  const server = http.createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    if (req.url.startsWith('/version.json')) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(remoteVersion));
    }
    if (req.url.startsWith('/ota_bundle.json')) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(remoteBundle));
    }
    res.writeHead(404);
    res.end('Not found');
  });

  await new Promise(r => server.listen(4922, '127.0.0.1', r));
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  const context = await browser.newContext();
  const page = await context.newPage();
  page.on('pageerror', e => console.log('PAGEERR:', e.message));
  page.on('console', m => { if (m.type() === 'error') console.log('CONSOLE ERR:', m.text()); });

  // Pre-seed login gate & override OTA URL to local mock server
  await page.addInitScript(() => {
    localStorage.setItem('du_direct_login_user_v1', JSON.stringify({ name: 'Test User', phone: '01711223344', loggedInAt: Date.now() }));
    localStorage.setItem('du_ota_base_url', 'http://127.0.0.1:4922');
  });

  try {
    console.log('1️⃣ Opening simulated old v3.0.0 APK file:// URL...');
    await page.goto(`file://${tempOldHtmlPath}`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1100);
    if (await page.isVisible('#gateFullName')) {
      await page.fill('#gateFullName', 'Test User');
      await page.fill('#gatePhoneNumber', '01711223344');
      await page.click('#loginGateSubmitBtn');
    }
    await page.waitForSelector('#otaUpdateModal.open', { timeout: 10000 });
    const oldMarkerPresent = await page.evaluate(() => document.body.innerText.includes('OLD_APK_MARKER'));
    assert(oldMarkerPresent, 'Old bundled HTML should initially show OLD_APK_MARKER');
    console.log('✅ PASS: Old v3.0.0 file:// APK detected update v9.9.9.');

    console.log('2️⃣ Clicking Update Now and waiting for full HTML+CSS+JS+Data OTA reboot...');
    await page.click('#otaUpdateNowBtn');
    await page.waitForFunction(() => document.body && document.body.innerText.includes('NEW_OTA_APPLIED_MARKER'), { timeout: 15000 });
    await page.waitForTimeout(800);

    const modalVisibleAfterUpdate = await page.evaluate(() => {
      const m = document.getElementById('otaUpdateModal');
      return m && m.classList.contains('open') && m.style.display !== 'none';
    });
    assert(!modalVisibleAfterUpdate, 'Update popup must NOT appear again after updating to v9.9.9');
    console.log('✅ PASS: Full HTML+CSS+JS+Data OTA updated to v9.9.9 and suppressed spurious popup!');

    console.log('3️⃣ Reloading file:// URL again to verify persistence across app restarts...');
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => document.body && document.body.innerText.includes('NEW_OTA_APPLIED_MARKER'), { timeout: 10000 });
    await page.waitForTimeout(1000);
    await page.click('#menuToggleBtn');
    const drawerVer = await page.textContent('#drawerAppVersionText');
    assert(drawerVer && drawerVer.includes('9.9.9'), 'Expected v9.9.9 in drawer after OTA reboot, got ' + drawerVer);
    const modalVisibleOnRestart = await page.evaluate(() => {
      const m = document.getElementById('otaUpdateModal');
      return m && m.classList.contains('open') && m.style.display !== 'none';
    });
    assert(!modalVisibleOnRestart, 'Update popup must NOT reappear on restart when already on v9.9.9');
    console.log('✅ PASS: Persisted v9.9.9 full OTA UI across file:// restart with zero spurious popups!');

    console.log('\n🎉 ALL FILE:// ANDROID APK OTA TESTS PASSED 100%!');
  } finally {
    await browser.close();
    server.close();
    if (fs.existsSync(tempOldHtmlPath)) fs.unlinkSync(tempOldHtmlPath);
  }
})();
