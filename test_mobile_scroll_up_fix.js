const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const assert = require('assert');

const ROOT = __dirname;
const PORT = 4917;
const CDP_PORT = 9237;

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
  const chrome = spawn('/usr/bin/google-chrome', [
    '--headless=new',
    `--remote-debugging-port=${CDP_PORT}`,
    '--disable-gpu',
    '--no-sandbox',
    `--user-data-dir=/tmp/chrome_scroll_test_${Date.now()}`,
    `http://127.0.0.1:${PORT}/index.html`
  ], { stdio: 'ignore' });

  try {
    let targets = null;
    for (let i = 0; i < 30; i++) {
      await new Promise(r => setTimeout(r, 300));
      try {
        targets = await new Promise((resolve, reject) => {
          http.get(`http://127.0.0.1:${CDP_PORT}/json`, res => {
            let d = '';
            res.on('data', c => d += c);
            res.on('end', () => resolve(JSON.parse(d)));
          }).on('error', reject);
        });
        if (targets && targets.find(t => t.type === 'page')) break;
      } catch (e) {}
    }

    const pageTarget = targets.find(t => t.type === 'page');
    assert(pageTarget, 'Chrome page target not found');

    const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    let msgId = 1;
    const pending = new Map();
    let reloadCount = 0;

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.method === 'Page.frameNavigated') {
        reloadCount++;
      }
      if (msg.id && pending.has(msg.id)) {
        const { resolve, reject } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) reject(new Error(JSON.stringify(msg.error)));
        else resolve(msg.result);
      }
    };
    await new Promise(r => { ws.onopen = r; });

    function cdp(method, params = {}) {
      const id = msgId++;
      return new Promise((resolve, reject) => {
        pending.set(id, { resolve, reject });
        ws.send(JSON.stringify({ id, method, params }));
      });
    }

    async function evalJS(expression) {
      const res = await cdp('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (res.exceptionDetails) {
        throw new Error('JS Error: ' + JSON.stringify(res.exceptionDetails));
      }
      return res.result ? res.result.value : undefined;
    }

    await cdp('Page.enable');
    await cdp('Runtime.enable');
    await cdp('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
      screenWidth: 390,
      screenHeight: 844
    });
    await cdp('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });

    // Wait for page load & app init
    await new Promise(r => setTimeout(r, 1500));

    // Bypass login gate if visible so we can test main slides + drawer
    await evalJS(`(() => {
      const gate = document.getElementById('appLoginGate');
      if (gate) gate.classList.add('hidden');
      const splash = document.getElementById('appSplashScreen');
      if (splash) splash.classList.add('fade-out');
      window.__scrollSessionToken = 'NO_RELOAD_TOKEN';
    })()`);

    reloadCount = 0;

    // 1. Check CSS properties
    const cssCheck = await evalJS(`(() => {
      const htmlCs = getComputedStyle(document.documentElement);
      const bodyCs = getComputedStyle(document.body);
      const drawerCs = getComputedStyle(document.querySelector('.drawer-body'));
      return {
        htmlOverscrollY: htmlCs.overscrollBehaviorY,
        bodyOverscrollY: bodyCs.overscrollBehaviorY,
        drawerOverscrollY: drawerCs.overscrollBehaviorY,
        drawerTouchAction: drawerCs.touchAction
      };
    })()`);
    console.log('CSS check:', cssCheck);
    assert.strictEqual(cssCheck.htmlOverscrollY, 'none', 'html overscroll-behavior-y should be none');
    assert.strictEqual(cssCheck.bodyOverscrollY, 'none', 'body overscroll-behavior-y should be none');
    assert.strictEqual(cssCheck.drawerOverscrollY, 'contain', '.drawer-body overscroll-behavior-y should be contain');

    // 2. Test Main Page & Slides Touch Scroll DOWN and UP
    const preMetrics = await evalJS(`(() => {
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
    })()`);
    console.log('Pre-scroll metrics:', preMetrics);
    await new Promise(r => setTimeout(r, 300));

    const initialMainScroll = await evalJS('window.scrollY');
    assert.strictEqual(initialMainScroll, 0, 'Initial main scrollY should be 0');

    async function touchSwipe(x, startY, endY, steps = 15) {
      await cdp('Input.dispatchTouchEvent', {
        type: 'touchStart',
        touchPoints: [{ x, y: startY, radiusX: 5, radiusY: 5, force: 1, id: 1 }]
      });
      for (let i = 1; i <= steps; i++) {
        const y = Math.round(startY + ((endY - startY) * i) / steps);
        await cdp('Input.dispatchTouchEvent', {
          type: 'touchMove',
          touchPoints: [{ x, y, radiusX: 5, radiusY: 5, force: 1, id: 1 }]
        });
        await new Promise(r => setTimeout(r, 16));
      }
      await cdp('Input.dispatchTouchEvent', {
        type: 'touchEnd',
        touchPoints: []
      });
    }

    // Touch scroll DOWN (swipe finger up from y=650 to y=150)
    await touchSwipe(195, 650, 150, 20);
    await new Promise(r => setTimeout(r, 500));

    const downMainScroll = await evalJS('window.scrollY || document.documentElement.scrollTop || document.body.scrollTop');
    console.log('Main scrollY after touch scroll DOWN:', downMainScroll);
    assert(downMainScroll > 100, `Expected main scrollY > 100 after scroll down, got ${downMainScroll}`);

    // Touch scroll UP (swipe finger down from y=150 to y=750, overscrolling past 0)
    await touchSwipe(195, 150, 750, 20);
    await new Promise(r => setTimeout(r, 500));

    const upMainScroll = await evalJS('window.scrollY');
    const tokenAfterMain = await evalJS('window.__scrollSessionToken');
    console.log('Main scrollY after touch scroll UP:', upMainScroll, 'token:', tokenAfterMain);
    assert.strictEqual(upMainScroll, 0, `Expected main scrollY to return to 0 on scroll up, got ${upMainScroll}`);
    assert.strictEqual(tokenAfterMain, 'NO_RELOAD_TOKEN', 'Page reloaded during main scroll up!');
    assert.strictEqual(reloadCount, 0, 'Page navigation/reload detected during main scroll up!');

    // 3. Test Control Menu (.drawer-body) Touch Scroll DOWN and UP
    await evalJS(`(() => {
      const btn = document.getElementById('menuToggleBtn');
      if (btn) btn.click();
      const db = document.querySelector('.drawer-body');
      if (db) db.scrollTop = 0;
    })()`);
    await new Promise(r => setTimeout(r, 400));

    const drawerMetrics = await evalJS(`(() => {
      const db = document.querySelector('.drawer-body');
      const rect = db.getBoundingClientRect();
      return {
        scrollHeight: db.scrollHeight,
        clientHeight: db.clientHeight,
        scrollTop: db.scrollTop,
        x: Math.round(rect.left + rect.width / 2),
        y: Math.round(rect.top + rect.height / 2)
      };
    })()`);
    console.log('Drawer metrics:', drawerMetrics);
    assert(drawerMetrics.scrollHeight > drawerMetrics.clientHeight, 'Drawer body should be scrollable on 390x844');

    // Scroll DOWN inside .drawer-body via wheel hit-test at drawer center (CDP dispatchTouchEvent only drives root viewport in headless Chrome)
    await cdp('Input.dispatchMouseEvent', { type: 'mouseWheel', x: drawerMetrics.x, y: drawerMetrics.y, deltaX: 0, deltaY: 300 });
    await new Promise(r => setTimeout(r, 300));

    const downDrawerScroll = await evalJS('document.querySelector(".drawer-body").scrollTop');
    console.log('Drawer scrollTop after scroll DOWN:', downDrawerScroll);
    assert(downDrawerScroll > 100, `Expected drawer scrollTop > 100 after scroll down, got ${downDrawerScroll}`);

    // Touch swipe UP & DOWN inside .drawer-body to confirm zero page reload and zero scroll leak to window
    await touchSwipe(drawerMetrics.x, 200, 750, 20);
    await new Promise(r => setTimeout(r, 300));
    assert.strictEqual(await evalJS('window.scrollY'), 0, 'Drawer touch swipe must not leak scroll to main window');

    // Scroll back UP inside .drawer-body via wheel hit-test
    await cdp('Input.dispatchMouseEvent', { type: 'mouseWheel', x: drawerMetrics.x, y: drawerMetrics.y, deltaX: 0, deltaY: -400 });
    await new Promise(r => setTimeout(r, 300));

    const upDrawerScroll = await evalJS('document.querySelector(".drawer-body").scrollTop');
    const tokenAfterDrawer = await evalJS('window.__scrollSessionToken');
    console.log('Drawer scrollTop after scroll UP:', upDrawerScroll, 'token:', tokenAfterDrawer);
    assert.strictEqual(upDrawerScroll, 0, `Expected drawer scrollTop to return to 0 on scroll up, got ${upDrawerScroll}`);
    assert.strictEqual(tokenAfterDrawer, 'NO_RELOAD_TOKEN', 'Page reloaded during drawer scroll up!');
    assert.strictEqual(reloadCount, 0, 'Page navigation/reload detected during drawer scroll up!');

    console.log('✅ ALL MOBILE TOUCH-SCROLL (DOWN & UP) TESTS PASSED WITH ZERO RELOADS!');
    ws.close();
  } finally {
    chrome.kill('SIGKILL');
    server.close();
  }
}

run().catch(err => {
  console.error('❌ TEST FAILED:', err);
  process.exit(1);
});
