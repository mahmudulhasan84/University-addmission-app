const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const htmlPath = 'C:/Users/ASDI/Downloads/ঢাকা_বিশ্ববিদ্যালয়_মেগা_ভর্তি_সহায়িকা_অ্যাপ.html';
const artifactDir = 'C:/Users/ASDI/.gemini/antigravity/brain/444a7945-12f1-4d3f-b495-ac9f045050a4';

async function run() {
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9222',
    '--disable-gpu',
    '--no-sandbox',
    '--disable-cache',
    '--disk-cache-size=0',
    '--window-size=375,812',
    '--allow-file-access-from-files',
    'file:///' + htmlPath.replace(/\\/g, '/') + '?t=' + Date.now()
  ]);

  try {
    await new Promise(r => setTimeout(r, 2000));

    const targets = await new Promise((resolve, reject) => {
      http.get('http://127.0.0.1:9222/json', (res) => {
        let d = '';
        res.on('data', c => d += c);
        res.on('end', () => resolve(JSON.parse(d)));
      }).on('error', reject);
    });

    const pageTarget = targets.find(t => t.type === 'page');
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
    await sendCommand('Page.enable');
    await sendCommand('Emulation.setDeviceMetricsOverride', {
      width: 375,
      height: 812,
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

    async function takeScreenshot(filePath) {
      const { data } = await sendCommand('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(filePath, Buffer.from(data, 'base64'));
      console.log('Saved screenshot:', filePath);
    }

    await new Promise(r => setTimeout(r, 800));

    // 1. Header & Main view (Notice clean header without 2008-2025 badge)
    await takeScreenshot(path.join(artifactDir, 'verify_header_cleaned_375.png'));

    // 2. Open Auth Modal (Pure English)
    await evalCode('App.openAuthModal()');
    await new Promise(r => setTimeout(r, 400));
    await takeScreenshot(path.join(artifactDir, 'verify_auth_modal_english_375.png'));

    // 3. Close Auth Modal and Open Drawer (Notice clean drawer and creator card)
    await evalCode(`
      App.closeAuthModal();
      App.openDrawer();
    `);
    await new Promise(r => setTimeout(r, 500));
    await takeScreenshot(path.join(artifactDir, 'verify_drawer_cleaned_375.png'));

    ws.close();
  } finally {
    chrome.kill();
  }
}

run().catch(console.error);
