const { spawn } = require('child_process');
const http = require('http');
const path = require('path');

const chromePath = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const htmlPath = path.resolve(__dirname, 'index.html').replace(/\\/g, '/');

const viewports = [
  { width: 360, height: 800, name: 'Samsung Galaxy / Android standard' },
  { width: 375, height: 667, name: 'iPhone SE' },
  { width: 390, height: 844, name: 'iPhone 12/13/14' },
  { width: 412, height: 915, name: 'Pixel 7' }
];

async function testViewport(vp) {
  console.log(`\n==================================================`);
  console.log(`Testing Viewport: ${vp.name} (${vp.width}x${vp.height})`);
  console.log(`==================================================`);

  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9223',
    '--disable-gpu',
    '--no-sandbox',
    `--window-size=${vp.width},${vp.height}`,
    '--allow-file-access-from-files',
    '--user-data-dir=' + path.join(__dirname, '.temp_chrome_profile_' + vp.width),
    'file:///' + htmlPath
  ]);

  try {
    await new Promise(r => setTimeout(r, 2000));

    const targets = await new Promise((resolve, reject) => {
      http.get('http://127.0.0.1:9223/json', (res) => {
        let d = '';
        res.on('data', c => d += c);
        res.on('end', () => resolve(JSON.parse(d)));
      }).on('error', reject);
    });

    const pageTarget = targets.find(t => t.type === 'page');
    if (!pageTarget) throw new Error('No page target found');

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

    await sendCommand('Runtime.enable');
    await sendCommand('Emulation.setDeviceMetricsOverride', {
      width: vp.width,
      height: vp.height,
      deviceScaleFactor: 2,
      mobile: true
    });

    async function evalCode(expression) {
      const res = await sendCommand('Runtime.evaluate', {
        expression,
        returnByValue: true,
        awaitPromise: true
      });
      if (res.exceptionDetails) {
        throw new Error('Evaluation error: ' + JSON.stringify(res.exceptionDetails));
      }
      return res.result ? res.result.value : undefined;
    }

    // Give page time to layout
    await new Promise(r => setTimeout(r, 800));

    // Check Theme
    const currentTheme = await evalCode('document.documentElement.getAttribute("data-theme")');
    const rootBg = await evalCode('getComputedStyle(document.body).backgroundColor');
    console.log(`Current theme: ${currentTheme}, Body background: ${rootBg}`);

    // Check document scroll dimensions
    const docDimensions = await evalCode(`({
      windowInnerWidth: window.innerWidth,
      docClientWidth: document.documentElement.clientWidth,
      docScrollWidth: document.documentElement.scrollWidth,
      bodyClientWidth: document.body.clientWidth,
      bodyScrollWidth: document.body.scrollWidth,
      hasHorizontalOverflow: document.documentElement.scrollWidth > window.innerWidth
    })`);
    console.log('Doc dimensions:', docDimensions);

    // Find any overflowing elements
    const overflowingElements = await evalCode(`
      Array.from(document.querySelectorAll('*'))
        .filter(el => {
          const rect = el.getBoundingClientRect();
          return rect.right > window.innerWidth + 1 || (el.scrollWidth > el.clientWidth && getComputedStyle(el).overflowX !== 'auto' && getComputedStyle(el).overflowX !== 'scroll');
        })
        .map(el => ({
          tag: el.tagName,
          id: el.id,
          className: el.className,
          rect: { left: el.getBoundingClientRect().left, right: el.getBoundingClientRect().right, width: el.getBoundingClientRect().width },
          scrollWidth: el.scrollWidth,
          clientWidth: el.clientWidth,
          overflowX: getComputedStyle(el).overflowX
        }))
        .slice(0, 15)
    `);
    console.log('Overflowing elements count:', overflowingElements.length);
    if (overflowingElements.length > 0) {
      console.log('Sample overflowing elements:', JSON.stringify(overflowingElements, null, 2));
    }

    // Check padding symmetry on main containers
    const symmetry = await evalCode(`
      ['.app-container', '.main-content', '.routine-banner', '.day-selector-section', '.active-day-card'].map(sel => {
        const el = document.querySelector(sel);
        if (!el) return { sel, found: false };
        const cs = getComputedStyle(el);
        const rect = el.getBoundingClientRect();
        return {
          sel,
          found: true,
          paddingLeft: cs.paddingLeft,
          paddingRight: cs.paddingRight,
          rectLeft: rect.left,
          rectRight: rect.right,
          rectWidth: rect.width,
          windowWidth: window.innerWidth,
          spaceLeft: rect.left,
          spaceRight: window.innerWidth - rect.right
        };
      })
    `);
    console.log('Padding and alignment symmetry:', JSON.stringify(symmetry, null, 2));

    // Also check other tabs/modes
    console.log('Testing other views: library, study, concepts, exam...');
    for (const mode of ['library', 'study', 'concepts', 'exam']) {
      await evalCode(`App.switchMode("${mode}")`);
      await new Promise(r => setTimeout(r, 400));
      const modeOverflow = await evalCode(`({
        mode: "${mode}",
        scrollWidth: document.documentElement.scrollWidth,
        windowInnerWidth: window.innerWidth,
        overflow: document.documentElement.scrollWidth > window.innerWidth
      })`);
      console.log(`Mode [${mode}] overflow check:`, modeOverflow);
    }

    ws.close();
  } finally {
    chrome.kill();
  }
}

async function runAll() {
  for (const vp of viewports) {
    try {
      await testViewport(vp);
    } catch (e) {
      console.error(`Error testing ${vp.name}:`, e);
    }
  }
}

runAll();
