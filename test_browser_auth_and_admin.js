const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const htmlPath = 'C:/Users/ASDI/Downloads/ঢাকা_বিশ্ববিদ্যালয়_মেগা_ভর্তি_সহায়িকা_অ্যাপ.html';
const artifactDir = 'C:/Users/ASDI/.gemini/antigravity/brain/444a7945-12f1-4d3f-b495-ac9f045050a4';

async function runBrowserTest() {
  console.log('🚀 Launching Chrome Headless for Auth & Admin verification...');
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9223',
    '--disable-gpu',
    '--no-sandbox',
    '--window-size=1200,900',
    '--allow-file-access-from-files',
    'file:///' + htmlPath.replace(/\\/g, '/')
  ]);

  try {
    await new Promise(r => setTimeout(r, 2200));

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

    async function takeScreenshot(filename) {
      const shot = await sendCommand('Page.captureScreenshot', { format: 'png' });
      const buffer = Buffer.from(shot.data, 'base64');
      const outPath = path.join(artifactDir, filename);
      fs.writeFileSync(outPath, buffer);
      console.log(`📸 Screenshot saved: ${filename} (${(buffer.length / 1024).toFixed(1)} KB)`);
    }

    console.log('\n=== TEST 1: OPEN AUTH MODAL WITH SOCIAL & PHONE OPTIONS ===');
    await evalCode('App.openAuthModal()');
    const authDisplay = await evalCode('document.getElementById("authModal").style.display');
    console.log('Auth modal display:', authDisplay);
    if (authDisplay !== 'flex') throw new Error('Auth modal did not display');

    const socialCount = await evalCode('document.querySelectorAll(".social-auth-btn").length');
    console.log('Social auth buttons found:', socialCount);
    if (socialCount < 3) throw new Error('Expected at least 3 social auth buttons');

    await takeScreenshot('verify_social_auth_modal.png');

    console.log('\n=== TEST 2: TEST SOCIAL GOOGLE SIGN-IN ===');
    await evalCode('App.handleGoogleLogin()');
    const authUser = await evalCode('App.getState().auth.user');
    console.log('Logged in user:', authUser ? authUser.displayName : 'none');
    if (!authUser) throw new Error('Google sign in failed to set user');

    console.log('\n=== TEST 3: OPEN ADMIN MODAL & UNLOCK WITH MASTER KEY ===');
    await evalCode('App.openAdminModal()');
    const adminDisplay = await evalCode('document.getElementById("adminModal").style.display');
    console.log('Admin modal display:', adminDisplay);
    if (adminDisplay !== 'flex') throw new Error('Admin modal did not display');

    await evalCode(`
      document.getElementById("adminKeyInput").value = "du_admin_2026_master_key";
      App.unlockAdminDashboard();
    `);

    // Give it a moment to refresh and render
    await new Promise(r => setTimeout(r, 800));

    const contentDisplay = await evalCode('document.getElementById("adminDashboardContent").style.display');
    console.log('Admin content display:', contentDisplay);
    if (contentDisplay !== 'flex') throw new Error('Admin dashboard failed to unlock');

    const userCount = await evalCode('document.querySelectorAll("#adminUserTableBody tr").length');
    console.log('Admin table rows rendered:', userCount);

    await takeScreenshot('verify_admin_dashboard.png');

    console.log('\n🎉 HEADLESS CHROME BROWSER AUTH & ADMIN VERIFICATION COMPLETED SUCCESSFULLY!');
    ws.close();
  } finally {
    chrome.kill();
  }
}

runBrowserTest().catch(err => {
  console.error("Browser test failed:", err);
  process.exit(1);
});
