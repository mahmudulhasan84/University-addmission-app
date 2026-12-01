const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const htmlPath = 'C:/Users/ASDI/Downloads/ঢাকা_বিশ্ববিদ্যালয়_মেগা_ভর্তি_সহায়িকা_অ্যাপ.html';
const outDir = 'C:/Users/ASDI/.gemini/antigravity/brain/444a7945-12f1-4d3f-b495-ac9f045050a4';

async function testUI() {
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9227',
    '--disable-gpu',
    '--no-sandbox',
    '--window-size=375,812',
    '--allow-file-access-from-files',
    'file:///' + htmlPath
  ]);

  try {
    await new Promise(r => setTimeout(r, 2000));
    const targets = await new Promise((res, rej) => {
      http.get('http://127.0.0.1:9227/json', (r) => {
        let d = '';
        r.on('data', c => d += c);
        r.on('end', () => res(JSON.parse(d)));
      }).on('error', rej);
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
      return new Promise((res, rej) => {
        pending.set(msgId, { resolve: res, reject: rej });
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

    // 1. Screenshot Routine View
    await new Promise(r => setTimeout(r, 1000));
    const shotRoutine = await cmd('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(outDir, 'verify_routine_dropdown.png'), Buffer.from(shotRoutine.data, 'base64'));
    console.log('Saved verify_routine_dropdown.png');

    // 2. Switch to Books View
    await cmd('Runtime.evaluate', { expression: "App.switchMode('library')" });
    await new Promise(r => setTimeout(r, 800));
    const shotBooks = await cmd('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(outDir, 'verify_books_dedicated.png'), Buffer.from(shotBooks.data, 'base64'));
    console.log('Saved verify_books_dedicated.png');

    // 3. Switch to Full Story tab
    await cmd('Runtime.evaluate', { expression: "App.setStoryViewTab('full_story')" });
    await new Promise(r => setTimeout(r, 800));
    const shotFullStory = await cmd('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(outDir, 'verify_full_story.png'), Buffer.from(shotFullStory.data, 'base64'));
    console.log('Saved verify_full_story.png');

    ws.close();
  } finally {
    chrome.kill();
  }
}

testUI().catch(console.error);
