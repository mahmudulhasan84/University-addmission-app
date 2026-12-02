const http = require('http');
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const { chromium } = require('/home/hameem-mahmud/.npm-global/lib/node_modules/playwright');

const rootDir = path.resolve(__dirname);
const distDir = path.join(rootDir, 'dist');
const homeDir = process.env.HOME || process.env.USERPROFILE || '';
const standaloneHtmlPath = path.join(homeDir, 'Downloads', 'DU_Admission_Master.html');

async function run() {
  let cfServer;
  let browser;
  const tempFileHtml = path.join(rootDir, '.temp_apk_v300_test.html');

  try {
    assert(fs.existsSync(standaloneHtmlPath), 'Standalone HTML must exist (run node bundle.js first)');
    const currentVersionJson = JSON.parse(fs.readFileSync(path.join(rootDir, 'version.json'), 'utf8'));
    const distBundle = JSON.parse(fs.readFileSync(path.join(distDir, 'ota_bundle.json'), 'utf8'));

    // Prepare a v3.0.8 remote bundle with verifiable HTML, CSS, JS, and Data changes
    const remoteBundle = JSON.parse(JSON.stringify(distBundle));
    remoteBundle.version = '3.0.8';
    remoteBundle.build = 308;
    remoteBundle.html = remoteBundle.html.replace(
      '<body>',
      '<body>\n  <div id="otaTestNewFeatureBanner">NEW UI v3.0.8 ACTIVE</div>'
    );
    remoteBundle.cssPatch = (remoteBundle.cssPatch || '') + '\n#otaTestNewFeatureBanner { background-color: rgb(139, 0, 0); color: rgb(255, 255, 255); padding: 4px; }\n';
    remoteBundle.appJs = (remoteBundle.appJs || '') + '\nif (typeof window !== "undefined") { window.__OTA_NEW_JS_ACTIVE__ = true; }\n';
    remoteBundle.data.ROUTINE_DATA[0].title = 'OTA APK Day 1 v3.0.8';

    let activeRemoteVersion = {
      version: currentVersionJson.version,
      build: currentVersionJson.build,
      releaseTitle: currentVersionJson.releaseTitle,
      releaseSubtitle: currentVersionJson.releaseSubtitle,
      releaseNotes: currentVersionJson.releaseNotes,
      bundleUrl: 'ota_bundle.json',
      updatedAt: new Date().toISOString()
    };

    cfServer = http.createServer((req, res) => {
      const reqPath = (req.url || '/').split('?')[0];
      if (reqPath === '/version.json') {
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=utf-8',
          'Access-Control-Allow-Origin': '*',
          'Cache-Control': 'no-store'
        });
        res.end(JSON.stringify(activeRemoteVersion));
        return;
      }
      if (reqPath === '/ota_bundle.json') {
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=utf-8',
          'Access-Control-Allow-Origin': '*',
          'Cache-Control': 'no-store'
        });
        res.end(JSON.stringify(remoteBundle));
        return;
      }
      res.writeHead(404, { 'Access-Control-Allow-Origin': '*' });
      res.end('Not found');
    });

    await new Promise(resolve => cfServer.listen(0, '127.0.0.1', resolve));
    const cfBaseUrl = `http://127.0.0.1:${cfServer.address().port}`;

    browser = await chromium.launch({
      headless: true,
      executablePath: '/usr/bin/google-chrome',
      args: ['--no-sandbox', '--disable-dev-shm-usage', '--allow-file-access-from-files']
    });

    // TEST 1: Same-version APK (file://) MUST NOT show spurious update popup
    console.log('1️⃣ Testing file:// APK on same version (no spurious popup)...');
    const ctx1 = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page1 = await ctx1.newPage();
    const errors1 = [];
    page1.on('pageerror', e => errors1.push(e.message));
    await page1.addInitScript((otaUrl) => {
      localStorage.setItem('du_auth_user', JSON.stringify({ username: '01712345678', displayName: 'Test', phone: '01712345678' }));
      localStorage.setItem('du_ota_base_url', otaUrl);
    }, cfBaseUrl);

    await page1.goto(`file://${standaloneHtmlPath}`, { waitUntil: 'domcontentloaded' });
    await page1.waitForSelector('#drawerAppVersionText', { state: 'attached', timeout: 8000 });
    await page1.waitForTimeout(2200);
    const spuriousVisible = await page1.locator('#otaUpdateModal').isVisible();
    assert.strictEqual(spuriousVisible, false, 'Update modal MUST NOT appear when APK is already on latest version');
    assert.strictEqual(errors1.length, 0, `Unexpected errors in Test 1: ${errors1.join('; ')}`);
    console.log('✅ PASS: No spurious update popup on same-version file:// APK.');
    await ctx1.close();

    // TEST 2: Older v3.0.0 file:// APK updates to v3.0.8 and swaps full HTML + CSS + JS + Data
    console.log('2️⃣ Testing older v3.0.0 file:// APK -> OTA update to v3.0.8 (full HTML+CSS+JS+Data swap)...');
    let olderHtml = fs.readFileSync(standaloneHtmlPath, 'utf8');
    olderHtml = olderHtml
      .replace(`var BUNDLED_VERSION = ${JSON.stringify(currentVersionJson.version)};`, 'var BUNDLED_VERSION = "3.0.0";')
      .replace(`var BUNDLED_BUILD = ${Number(currentVersionJson.build)};`, 'var BUNDLED_BUILD = 300;')
      .replace(new RegExp(`window\\.__DU_BUNDLED_VERSION__=${JSON.stringify(currentVersionJson.version)}`, 'g'), 'window.__DU_BUNDLED_VERSION__="3.0.0"')
      .replace(new RegExp(`window\\.__DU_BUNDLED_BUILD__=${Number(currentVersionJson.build)}`, 'g'), 'window.__DU_BUNDLED_BUILD__=300');
    fs.writeFileSync(tempFileHtml, olderHtml, 'utf8');

    activeRemoteVersion = {
      version: '3.0.8',
      build: 308,
      releaseTitle: 'নতুন আপডেট পাওয়া গেছে!',
      releaseSubtitle: 'Explore New Features',
      releaseNotes: 'Full HTML/CSS/JS/Data OTA v3.0.8',
      bundleUrl: 'ota_bundle.json',
      updatedAt: new Date().toISOString()
    };

    const ctx2 = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page2 = await ctx2.newPage();
    const errors2 = [];
    page2.on('pageerror', e => errors2.push(e.message));
    await page2.addInitScript((otaUrl) => {
      localStorage.setItem('du_auth_user', JSON.stringify({ username: '01712345678', displayName: 'Test', phone: '01712345678' }));
      localStorage.setItem('du_ota_base_url', otaUrl);
    }, cfBaseUrl);

    await page2.goto(`file://${tempFileHtml}`, { waitUntil: 'domcontentloaded' });
    await page2.waitForSelector('#otaUpdateModal.open', { state: 'visible', timeout: 8000 });
    console.log('✅ PASS: Update popup appeared on older v3.0.0 file:// APK.');

    await Promise.all([
      page2.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 12000 }),
      page2.click('#otaUpdateNowBtn')
    ]);

    await page2.waitForSelector('#otaTestNewFeatureBanner', { state: 'attached', timeout: 8000 });
    await page2.waitForTimeout(2200);

    const verify = await page2.evaluate(() => {
      const banner = document.getElementById('otaTestNewFeatureBanner');
      const modal = document.getElementById('otaUpdateModal');
      const verEl = document.getElementById('drawerAppVersionText');
      return {
        hasNewHtml: Boolean(banner && banner.textContent.includes('NEW UI v3.0.8 ACTIVE')),
        newCssBg: banner ? getComputedStyle(banner).backgroundColor : null,
        hasNewJs: window.__OTA_NEW_JS_ACTIVE__ === true,
        day1Title: typeof DUBankDB !== 'undefined' ? DUBankDB.getDayRoutine(1)?.title : null,
        drawerVer: verEl ? verEl.textContent : '',
        modalVisible: modal ? modal.classList.contains('open') : false
      };
    });

    assert.strictEqual(verify.hasNewHtml, true, 'New HTML element #otaTestNewFeatureBanner must be active after file:// reload');
    assert.strictEqual(verify.newCssBg, 'rgb(139, 0, 0)', `New CSS must be applied, got: ${verify.newCssBg}`);
    assert.strictEqual(verify.hasNewJs, true, 'New app.js logic must be active after file:// reload');
    assert.strictEqual(verify.day1Title, 'OTA APK Day 1 v3.0.8', 'New routine data must be active after file:// reload');
    assert(verify.drawerVer.includes('v3.0.8'), `Drawer version must be v3.0.8, got: ${verify.drawerVer}`);
    assert.strictEqual(verify.modalVisible, false, 'Update modal MUST NOT re-appear after updating to v3.0.8');
    assert.strictEqual(errors2.length, 0, `Unexpected page errors in Test 2: ${errors2.join('; ')}`);

    console.log('✅ PASS: file:// APK booted full v3.0.8 HTML + CSS + JS + Data with zero errors and no repeat popup!');
    await ctx2.close();
    console.log('\n🎉 ALL FILE:// APK FULL-OTA TESTS PASSED 100%!');
  } finally {
    if (fs.existsSync(tempFileHtml)) fs.unlinkSync(tempFileHtml);
    if (browser) await browser.close();
    if (cfServer) cfServer.close();
  }
}

run().catch(err => {
  console.error('❌ APK file:// OTA test failed:', err);
  process.exit(1);
});
