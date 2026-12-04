const http = require('http');
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const { chromium } = require('/home/hameem-mahmud/.npm-global/lib/node_modules/playwright');

const ROOT = __dirname;
const PORT = 4917;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml'
};

function startServer() {
  const server = http.createServer((req, res) => {
    const cleanUrl = (req.url || '/').split('?')[0];
    const relPath = cleanUrl === '/' ? 'index.html' : cleanUrl.replace(/^\/+/, '');
    const fullPath = path.join(ROOT, relPath);
    if (!fullPath.startsWith(ROOT) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(fullPath);
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(fullPath).pipe(res);
  });
  return new Promise(resolve => server.listen(PORT, '127.0.0.1', () => resolve(server)));
}

async function run() {
  // Verify bundle.js has feature.pull.refresh=false
  const bundleSrc = fs.readFileSync(path.join(ROOT, 'bundle.js'), 'utf8');
  assert(bundleSrc.includes("'feature.pull.refresh=false'"), 'bundle.js must contain feature.pull.refresh=false');
  console.log('✅ bundle.js has feature.pull.refresh=false');

  const server = await startServer();
  const browser = await chromium.launch({
    headless: true,
    executablePath: '/usr/bin/google-chrome',
    args: ['--no-sandbox', '--disable-dev-shm-usage']
  });

  try {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true
    });
    const page = await context.newPage();
    const client = await context.newCDPSession(page);

    let reloadCount = 0;
    page.on('framenavigated', (frame) => {
      if (frame === page.mainFrame()) reloadCount++;
    });

    await page.goto(`http://127.0.0.1:${PORT}/index.html`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);

    // Bypass login gate if visible so we can test main slides + drawer
    await page.evaluate(() => {
      const gate = document.getElementById('appLoginGate');
      if (gate) gate.classList.add('hidden');
      const splash = document.getElementById('appSplashScreen');
      if (splash) splash.classList.add('fade-out');
      const ota = document.getElementById('otaUpdateModal');
      if (ota) ota.classList.add('hidden');
      window.__scrollSessionToken = 'NO_RELOAD_TOKEN';
    });

    reloadCount = 0;

    // 1. Check CSS properties
    const cssCheck = await page.evaluate(() => {
      const htmlCs = getComputedStyle(document.documentElement);
      const bodyCs = getComputedStyle(document.body);
      const drawerCs = getComputedStyle(document.querySelector('.drawer-body'));
      return {
        htmlOverscrollY: htmlCs.overscrollBehaviorY,
        bodyOverscrollY: bodyCs.overscrollBehaviorY,
        drawerOverscrollY: drawerCs.overscrollBehaviorY,
        drawerTouchAction: drawerCs.touchAction
      };
    });
    console.log('CSS check:', cssCheck);
    assert.strictEqual(cssCheck.htmlOverscrollY, 'none', 'html overscroll-behavior-y should be none');
    assert.strictEqual(cssCheck.bodyOverscrollY, 'none', 'body overscroll-behavior-y should be none');
    assert.strictEqual(cssCheck.drawerOverscrollY, 'contain', '.drawer-body overscroll-behavior-y should be contain');

    // 2. Test Main Page & Slides Touch Scroll DOWN and UP
    const preMetrics = await page.evaluate(() => {
      const conceptsTab = document.querySelector('[data-mode="concepts"]');
      if (conceptsTab) conceptsTab.click();
      window.scrollTo(0, 0);
      const el = document.elementFromPoint(195, 450);
      return {
        docScrollHeight: document.documentElement.scrollHeight,
        docClientHeight: document.documentElement.clientHeight,
        bodyScrollHeight: document.body.scrollHeight,
        bodyClientHeight: document.body.clientHeight,
        hitTag: el ? el.tagName + '.' + el.className : null
      };
    });
    console.log('Pre-scroll metrics:', preMetrics);
    await page.waitForTimeout(300);

    const initialMainScroll = await page.evaluate(() => window.scrollY);
    assert.strictEqual(initialMainScroll, 0, 'Initial main scrollY should be 0');

    async function touchSwipe(x, startY, endY, steps = 15) {
      await client.send('Input.dispatchTouchEvent', {
        type: 'touchStart',
        touchPoints: [{ x, y: startY, radiusX: 5, radiusY: 5, force: 1, id: 1 }]
      });
      for (let i = 1; i <= steps; i++) {
        const y = Math.round(startY + ((endY - startY) * i) / steps);
        await client.send('Input.dispatchTouchEvent', {
          type: 'touchMove',
          touchPoints: [{ x, y, radiusX: 5, radiusY: 5, force: 1, id: 1 }]
        });
        await page.waitForTimeout(15);
      }
      await client.send('Input.dispatchTouchEvent', {
        type: 'touchEnd',
        touchPoints: []
      });
    }

    // Touch scroll DOWN (swipe finger UP from y=650 to y=150)
    await touchSwipe(195, 650, 150, 20);
    await page.waitForTimeout(400);

    const downMainScroll = await page.evaluate(() => window.scrollY);
    console.log('Main scrollY after touch scroll DOWN:', downMainScroll);
    assert(downMainScroll > 100, `Expected main scrollY > 100 after scroll down, got ${downMainScroll}`);

    // Touch scroll UP (swipe finger DOWN from y=150 to y=750, overscrolling past 0)
    await touchSwipe(195, 150, 750, 20);
    await page.waitForTimeout(500);

    const upMainScroll = await page.evaluate(() => window.scrollY);
    const tokenAfterMain = await page.evaluate(() => window.__scrollSessionToken);
    console.log('Main scrollY after touch scroll UP:', upMainScroll, 'token:', tokenAfterMain);
    assert.strictEqual(upMainScroll, 0, `Expected main scrollY to return to 0 on scroll up, got ${upMainScroll}`);
    assert.strictEqual(tokenAfterMain, 'NO_RELOAD_TOKEN', 'Page reloaded during main scroll up!');
    assert.strictEqual(reloadCount, 0, 'Page navigation/reload detected during main scroll up!');

    // 3. Test Control Menu (.drawer-body) Scroll DOWN and UP (in fresh mobile context so CDP touchSwipe state doesn't interfere with mouse.wheel)
    const drawerContext = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true
    });
    const drawerPage = await drawerContext.newPage();
    let drawerReloadCount = 0;
    drawerPage.on('framenavigated', (frame) => {
      if (frame === drawerPage.mainFrame()) drawerReloadCount++;
    });
    await drawerPage.goto(`file://${ROOT}/index.html`, { waitUntil: 'domcontentloaded' });
    await drawerPage.waitForTimeout(1500);
    drawerReloadCount = 0;
    await drawerPage.evaluate(() => {
      const gate = document.getElementById('appLoginGate');
      if (gate) gate.classList.add('hidden');
      const splash = document.getElementById('appSplashScreen');
      if (splash) splash.classList.add('fade-out');
      const ota = document.getElementById('otaUpdateModal');
      if (ota) ota.classList.add('hidden');
      window.__scrollSessionToken = 'NO_RELOAD_TOKEN';
      const btn = document.getElementById('menuToggleBtn');
      if (btn) btn.click();
      const db = document.querySelector('.drawer-body');
      if (db) db.scrollTop = 0;
    });
    await drawerPage.waitForTimeout(500);

    const drawerMetrics = await drawerPage.evaluate(() => {
      const db = document.querySelector('.drawer-body');
      const rect = db.getBoundingClientRect();
      return {
        scrollHeight: db.scrollHeight,
        clientHeight: db.clientHeight,
        scrollTop: db.scrollTop,
        x: Math.round(rect.left + rect.width / 2),
        y: Math.round(rect.top + rect.height / 2)
      };
    });
    console.log('Drawer metrics:', drawerMetrics);
    assert(drawerMetrics.scrollHeight > drawerMetrics.clientHeight, 'Drawer body should be scrollable on 390x844');

    // Scroll DOWN inside .drawer-body via Playwright mouse wheel hit-test at drawer center
    await drawerPage.mouse.move(drawerMetrics.x, drawerMetrics.y);
    await drawerPage.mouse.wheel(0, 300);
    await drawerPage.waitForTimeout(300);

    const downDrawerScroll = await drawerPage.evaluate(() => document.querySelector('.drawer-body').scrollTop);
    console.log('Drawer scrollTop after scroll DOWN:', downDrawerScroll);
    assert(downDrawerScroll > 100, `Expected drawer scrollTop > 100 after scroll down, got ${downDrawerScroll}`);

    // Scroll back UP inside .drawer-body
    await drawerPage.mouse.wheel(0, -400);
    await drawerPage.waitForTimeout(300);

    const upDrawerScroll = await drawerPage.evaluate(() => document.querySelector('.drawer-body').scrollTop);
    console.log('Drawer scrollTop after scroll UP:', upDrawerScroll);
    assert.strictEqual(upDrawerScroll, 0, `Expected drawer scrollTop to return to 0 on scroll up, got ${upDrawerScroll}`);

    // Touch swipe UP & DOWN inside .drawer-body to confirm zero page reload and zero scroll leak to window
    const drawerClient = await drawerContext.newCDPSession(drawerPage);
    await drawerClient.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: drawerMetrics.x, y: 200, radiusX: 5, radiusY: 5, force: 1, id: 1 }] });
    for (let i = 1; i <= 20; i++) {
      const y = Math.round(200 + (550 * i) / 20);
      await drawerClient.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: drawerMetrics.x, y, radiusX: 5, radiusY: 5, force: 1, id: 1 }] });
      await drawerPage.waitForTimeout(15);
    }
    await drawerClient.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await drawerPage.waitForTimeout(300);
    assert.strictEqual(await drawerPage.evaluate(() => window.scrollY), 0, 'Drawer touch swipe must not leak scroll to main window');

    const tokenAfterDrawer = await drawerPage.evaluate(() => window.__scrollSessionToken);
    assert.strictEqual(tokenAfterDrawer, 'NO_RELOAD_TOKEN', 'Page reloaded during drawer scroll up!');
    assert.strictEqual(drawerReloadCount, 0, 'Page navigation/reload detected during drawer scroll up!');

    console.log('✅ ALL MOBILE TOUCH-SCROLL (DOWN & UP) TESTS PASSED WITH ZERO RELOADS!');
  } finally {
    await browser.close();
    server.close();
  }
}

run().catch(err => {
  console.error('❌ TEST FAILED:', err);
  process.exit(1);
});
