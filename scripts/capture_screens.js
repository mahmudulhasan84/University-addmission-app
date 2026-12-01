const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const htmlPath = path.resolve(__dirname, '../index.html').replace(/\\/g, '/');
const outDir = 'C:/Users/ASDI/.gemini/antigravity/brain/444a7945-12f1-4d3f-b495-ac9f045050a4';

async function main() {
  console.log('Starting Chrome to capture mobile viewports...');
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9225',
    '--disable-gpu',
    '--no-sandbox',
    '--window-size=375,812',
    '--allow-file-access-from-files',
    '--user-data-dir=' + path.resolve(__dirname, '../.temp_profile_shot2'),
    'file:///' + htmlPath
  ]);

  try {
    await new Promise(r => setTimeout(r, 2000));
    const targets = await new Promise((resolve, reject) => {
      http.get('http://127.0.0.1:9225/json', (res) => {
        let d = '';
        res.on('data', c => d += c);
        res.on('end', () => resolve(JSON.parse(d)));
      }).on('error', reject);
    });

    const page = targets.find(t => t.type === 'page');
    const ws = new WebSocket(page.webSocketDebuggerUrl);
    let id = 1;
    const pending = new Map();
    ws.onmessage = e => {
      const msg = JSON.parse(e.data);
      if (msg.id && pending.has(msg.id)) {
        const p = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) p.reject(msg.error);
        else p.resolve(msg.result);
      }
    };
    await new Promise(r => ws.onopen = r);

    function cmd(method, params = {}) {
      const msgId = id++;
      return new Promise((resolve, reject) => {
        pending.set(msgId, { resolve, reject });
        ws.send(JSON.stringify({ id: msgId, method, params }));
      });
    }

    await cmd('Runtime.enable');
    await cmd('Emulation.setDeviceMetricsOverride', {
      width: 375,
      height: 812,
      deviceScaleFactor: 2,
      mobile: true
    });

    await new Promise(r => setTimeout(r, 1000));

    // Capture Routine View
    const shot1 = await cmd('Page.captureScreenshot', { format: 'png' });
    const p1 = path.join(outDir, 'mobile_routine_375.png');
    fs.writeFileSync(p1, Buffer.from(shot1.data, 'base64'));
    console.log('Saved routine screenshot:', p1);

    // Switch to Books Library
    await cmd('Runtime.evaluate', { expression: "App.switchMode('library')" });
    await new Promise(r => setTimeout(r, 600));
    const shot2 = await cmd('Page.captureScreenshot', { format: 'png' });
    const p2 = path.join(outDir, 'mobile_library_375.png');
    fs.writeFileSync(p2, Buffer.from(shot2.data, 'base64'));
    console.log('Saved library screenshot:', p2);

    // Select a chapter (অপরিচিতা) to open slide deck
    await cmd('Runtime.evaluate', { expression: "App.startModuleSlide('mod_bn_01')" });
    await new Promise(r => setTimeout(r, 600));
    const shot3 = await cmd('Page.captureScreenshot', { format: 'png' });
    const p3 = path.join(outDir, 'mobile_slide_375.png');
    fs.writeFileSync(p3, Buffer.from(shot3.data, 'base64'));
    console.log('Saved slide screenshot:', p3);

    // Switch to Model Test
    await cmd('Runtime.evaluate', { expression: "App.switchMode('exam')" });
    await new Promise(r => setTimeout(r, 600));
    const shot4 = await cmd('Page.captureScreenshot', { format: 'png' });
    const p4 = path.join(outDir, 'mobile_exam_375.png');
    fs.writeFileSync(p4, Buffer.from(shot4.data, 'base64'));
    console.log('Saved exam screenshot:', p4);

    ws.close();
  } finally {
    chrome.kill();
  }
}

main().catch(console.error);
