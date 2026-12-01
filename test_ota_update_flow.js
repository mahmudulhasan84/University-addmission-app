const http = require('http');
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const { chromium } = require('/home/hameem-mahmud/.npm-global/lib/node_modules/playwright');

const rootDir = path.resolve(__dirname);
const distDir = path.join(rootDir, 'dist');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml'
};

function createStaticServer(baseDir, opts = {}) {
  return http.createServer((req, res) => {
    const reqPath = (req.url || '/').split('?')[0];
    if (opts.customHandler && opts.customHandler(reqPath, req, res)) return;

    const rel = reqPath === '/' ? 'index.html' : reqPath.replace(/^\/+/, '');
    const filePath = path.join(baseDir, rel);
    if (!filePath.startsWith(baseDir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.writeHead(404, { 'Access-Control-Allow-Origin': '*' });
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'no-store'
    });
    fs.createReadStream(filePath).pipe(res);
  });
}

async function run() {
  let appServer;
  let cfServer;
  let browser;
  try {
    appServer = createStaticServer(rootDir);
    await new Promise(resolve => appServer.listen(0, '127.0.0.1', resolve));
    const appPort = appServer.address().port;

    const distBundle = JSON.parse(fs.readFileSync(path.join(distDir, 'ota_bundle.json'), 'utf8'));
    assert(Array.isArray(distBundle.data.MASTER_CONCEPT_SLIDES) && distBundle.data.MASTER_CONCEPT_SLIDES.length >= 18, 'dist/ota_bundle.json must include MASTER_CONCEPT_SLIDES');
    assert(Array.isArray(distBundle.data.ROUTINE_DATA) && distBundle.data.ROUTINE_DATA.length >= 20, 'dist/ota_bundle.json must include ROUTINE_DATA');
    assert(distBundle.data.BANGLA_FULL_TEXTS && Object.keys(distBundle.data.BANGLA_FULL_TEXTS).length > 0, 'dist/ota_bundle.json must include BANGLA_FULL_TEXTS');

    distBundle.version = '3.1.0';
    distBundle.build = 310;
    // Inject verifiable OTA content patches across datasets
    distBundle.data.ROUTINE_DATA[0].title = 'OTA Updated Day 1 Title';
    distBundle.data.MASTER_CONCEPT_SLIDES[0].title = 'OTA Updated Master Slide 1';
    distBundle.data.MEGA_BOOK_LIBRARY.modules[0].title = 'OTA Updated Module 1';
    const firstStoryKey = Object.keys(distBundle.data.BANGLA_FULL_TEXTS)[0];
    distBundle.data.BANGLA_FULL_TEXTS[firstStoryKey].title = 'OTA Updated Full Story';
    distBundle.data.QUESTIONS_2020_2025.unshift({
      id: 'ota_q_test_310',
      year: '2024-2025',
      subject: 'bangla',
      subjectBn: 'বাংলা',
      type: 'mcq',
      question: 'OTA Test Question v3.1.0?',
      options: ['A', 'B', 'C', 'D'],
      answer: 0,
      explanation: 'OTA test explanation'
    });
    const remoteVersion = {
      version: '3.1.0',
      build: 310,
      releaseTitle: 'নতুন আপডেট পাওয়া গেছে!',
      releaseSubtitle: 'Explore New Features',
      releaseNotes: 'নতুন ফিচার এক্সপেরিয়েন্সের জন্য অ্যাপটি আপডেট করুন।',
      bundleUrl: 'ota_bundle.json',
      updatedAt: new Date().toISOString()
    };

    cfServer = createStaticServer(distDir, {
      customHandler: (reqPath, req, res) => {
        if (reqPath === '/version.json') {
          res.writeHead(200, {
            'Content-Type': 'application/json; charset=utf-8',
            'Access-Control-Allow-Origin': '*',
            'Cache-Control': 'no-store'
          });
          res.end(JSON.stringify(remoteVersion));
          return true;
        }
        if (reqPath === '/ota_bundle.json') {
          res.writeHead(200, {
            'Content-Type': 'application/json; charset=utf-8',
            'Access-Control-Allow-Origin': '*',
            'Cache-Control': 'no-store'
          });
          res.end(JSON.stringify(distBundle));
          return true;
        }
        return false;
      }
    });
    await new Promise(resolve => cfServer.listen(0, '127.0.0.1', resolve));
    const cfPort = cfServer.address().port;
    const cfBaseUrl = `http://127.0.0.1:${cfPort}`;

    browser = await chromium.launch({
      headless: true,
      executablePath: '/usr/bin/google-chrome',
      args: ['--no-sandbox', '--disable-dev-shm-usage']
    });
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await context.newPage();

    const consoleErrors = [];
    page.on('pageerror', err => consoleErrors.push(err.message));

    await page.addInitScript((otaUrl) => {
      localStorage.setItem('du_auth_user', JSON.stringify({
        username: '01712345678',
        displayName: 'Test Student',
        phone: '01712345678'
      }));
      localStorage.setItem('du_ota_base_url', otaUrl);
    }, cfBaseUrl);

    console.log('1️⃣ Opening app and waiting for splash + update popup...');
    await page.goto(`http://127.0.0.1:${appPort}/index.html`, { waitUntil: 'domcontentloaded' });

    await page.waitForSelector('#otaUpdateModal.open', { state: 'visible', timeout: 8000 });
    const eyebrow = await page.textContent('#otaModalEyebrow');
    assert(eyebrow.includes('Explore New Features'), `Expected "Explore New Features", got: ${eyebrow}`);

    const nowBox = await page.locator('#otaUpdateNowBtn').boundingBox();
    const laterBox = await page.locator('#otaUpdateLaterBtn').boundingBox();
    assert(nowBox && laterBox && nowBox.y < laterBox.y, 'Expected "Update Now" button to be above "Later" button');
    console.log('✅ PASS: Update popup appeared with "Explore New Features" and "Update Now" above "Later".');

    console.log('2️⃣ Clicking "Later" and checking ☰ menu top placement...');
    await page.click('#otaUpdateLaterBtn');
    await page.waitForSelector('#otaUpdateModal', { state: 'hidden', timeout: 3000 });

    await page.click('#menuToggleBtn');
    await page.waitForSelector('#drawerOtaUpdateCard', { state: 'visible', timeout: 3000 });
    const otaCardBox = await page.locator('#drawerOtaUpdateCard').boundingBox();
    const acctBox = await page.locator('#drawerAccountSection').boundingBox();
    assert(otaCardBox && acctBox && otaCardBox.y < acctBox.y, 'Expected OTA card at the very top of ☰ drawer menu');
    console.log('✅ PASS: "Later" dismissed modal for session and pinned Update Card at top of ☰ menu.');

    console.log('3️⃣ Reloading app (re-entry) to verify popup appears again...');
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#otaUpdateModal.open', { state: 'visible', timeout: 8000 });
    console.log('✅ PASS: Update popup re-appeared immediately on fresh app re-entry!');

    console.log('4️⃣ Clicking "Update Now" to download & apply OTA update...');
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 10000 }),
      page.click('#otaUpdateNowBtn')
    ]);

    // Wait past splash screen and confirm modal does NOT appear now that v3.1.0 is active
    await page.waitForTimeout(2200);
    const modalVisibleAfterUpdate = await page.locator('#otaUpdateModal').isVisible();
    assert.strictEqual(modalVisibleAfterUpdate, false, 'Update modal should NOT appear after updating to v3.1.0');

    const meta = await page.evaluate(() => JSON.parse(localStorage.getItem('du_ota_meta') || '{}'));
    assert.strictEqual(meta.version, '3.1.0', `Expected du_ota_meta version 3.1.0, got ${meta.version}`);

    await page.click('#menuToggleBtn');
    const drawerVerText = await page.textContent('#drawerAppVersionText');
    assert(drawerVerText.includes('v3.1.0'), `Expected drawer version v3.1.0, got ${drawerVerText}`);
    const drawerCardVisible = await page.locator('#drawerOtaUpdateCard').isVisible();
    assert.strictEqual(drawerCardVisible, false, 'Drawer OTA card should be hidden after updating');

    // Verify all patched datasets actually took effect in DUBankDB after reload!
    const patchedState = await page.evaluate((storyKey) => {
      return {
        day1Title: DUBankDB.getDayRoutine(1)?.title,
        slide1Title: DUBankDB.getMasterSlides('all')[0]?.title,
        mod1Title: DUBankDB.getMegaLibrary().modules[0]?.title,
        storyTitle: DUBankDB.getFullStory(storyKey)?.title,
        hasOtaQuestion: Boolean(DUBankDB.getQuestionById('ota_q_test_310'))
      };
    }, firstStoryKey);

    assert.strictEqual(patchedState.day1Title, 'OTA Updated Day 1 Title', 'Routine data should reflect OTA patch');
    assert.strictEqual(patchedState.slide1Title, 'OTA Updated Master Slide 1', 'Master concept slides should reflect OTA patch');
    assert.strictEqual(patchedState.mod1Title, 'OTA Updated Module 1', 'Mega book library should reflect OTA patch');
    assert.strictEqual(patchedState.storyTitle, 'OTA Updated Full Story', 'Bangla full texts should reflect OTA patch');
    assert.strictEqual(patchedState.hasOtaQuestion, true, 'Questions dataset should include OTA-added question');

    assert.strictEqual(consoleErrors.length, 0, `Unexpected page errors: ${consoleErrors.join('; ')}`);
    console.log('✅ PASS: "Update Now" fetched & applied v3.1.0 + all dataset patches and persisted across reload!');
    console.log('\n🎉 ALL E2E OTA UPDATE TESTS PASSED 100%!');
  } finally {
    if (browser) await browser.close();
    if (appServer) appServer.close();
    if (cfServer) cfServer.close();
  }
}

run().catch(err => {
  console.error('❌ E2E OTA test failed:', err);
  process.exit(1);
});
