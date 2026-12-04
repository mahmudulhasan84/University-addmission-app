const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const chromePath = process.platform === 'win32'
  ? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
  : (fs.existsSync('/opt/google/chrome/chrome') ? '/opt/google/chrome/chrome' : 'google-chrome');

const dlBase = process.platform === 'win32' ? 'C:/Users/ASDI/Downloads' : '/home/hameem-mahmud/Downloads';
const appHtmlPath = path.join(dlBase, 'DU_Admission_Master.html');
const adminHtmlPath = path.join(dlBase, 'DU_Admission_Admin_Portal.html');
const screenshotDir = path.join(__dirname);

function delay(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function runVerification() {
  console.log('================================================================');
  console.log('🚀 STARTING DEEP BROWSER CDP VERIFICATION: CREATOR, AUTH & ADMIN');
  console.log('================================================================\n');

  // Launch Chrome on client app
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9225',
    '--disable-gpu',
    '--no-sandbox',
    '--window-size=1280,950',
    '--allow-file-access-from-files',
    'file:///' + appHtmlPath.replace(/\\/g, '/')
  ]);

  try {
    await delay(2500);

    const targets = await new Promise((resolve, reject) => {
      http.get('http://127.0.0.1:9225/json', (res) => {
        let d = '';
        res.on('data', c => d += c);
        res.on('end', () => resolve(JSON.parse(d)));
      }).on('error', reject);
    });

    const pageTarget = targets.find(t => t.type === 'page');
    if (!pageTarget) throw new Error('No Chrome page target found');

    const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);

    let msgId = 1;
    const pending = new Map();

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && pending.has(msg.id)) {
        const { resolve, reject } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      }
    };

    await new Promise(r => ws.onopen = r);

    function sendCmd(method, params = {}) {
      return new Promise((resolve, reject) => {
        const id = msgId++;
        pending.set(id, { resolve, reject });
        ws.send(JSON.stringify({ id, method, params }));
      });
    }

    async function evalCode(expr) {
      const res = await sendCmd('Runtime.evaluate', {
        expression: expr,
        returnByValue: true,
        awaitPromise: true
      });
      return res.result ? res.result.value : undefined;
    }

    async function captureScreenshot(filename) {
      const res = await sendCmd('Page.captureScreenshot', { format: 'png' });
      const fullPath = path.join(screenshotDir, filename);
      fs.writeFileSync(fullPath, Buffer.from(res.data, 'base64'));
      console.log(`  📸 Screenshot captured: ${filename} (${(fs.statSync(fullPath).size / 1024).toFixed(1)} KB)`);
    }

    // 1. Check Admin Button is REMOVED from Header
    console.log('--- TEST 1: Admin Database Button Removed from Client App ---');
    const headerAdminBtn = await evalCode('document.getElementById("headerAdminBtn")');
    console.log('headerAdminBtn exists:', headerAdminBtn !== null);
    assert.strictEqual(headerAdminBtn, null, 'headerAdminBtn must be completely removed from header!');

    const drawerAdminItem = await evalCode('Array.from(document.querySelectorAll(".drawer-nav-item span")).some(s => s.innerText.includes("Admin Database"))');
    console.log('Drawer has Admin Database nav item:', drawerAdminItem);
    assert.strictEqual(drawerAdminItem, false, 'Admin Database item must be removed from drawer menu!');
    console.log('✅ Admin Database successfully removed from main client app!\n');

    // 2. Open Drawer & Verify Creator Section (Hameem Mahmud)
    console.log('--- TEST 2: Drawer Creator Section (Hameem Mahmud) Verification ---');
    await evalCode('App.openDrawer()');
    await delay(600);

    const creatorInfo = await evalCode(`(() => {
      const card = document.querySelector(".drawer-creator-section");
      if (!card) return null;
      const label = card.querySelector(".creator-label") ? card.querySelector(".creator-label").innerText : "";
      const name = card.querySelector(".creator-name") ? card.querySelector(".creator-name").innerText : "";
      const img = card.querySelector(".creator-avatar-img");
      const hasImg = !!img && (img.src.length > 50);
      return { found: true, label, name, hasImg };
    })()`);

    console.log('Creator Section Details:', creatorInfo);
    assert.ok(creatorInfo && creatorInfo.found, 'Creator section not found in drawer!');
    assert.strictEqual(creatorInfo.label, 'CREATED BY', 'Creator label should be "Created by"');
    assert.strictEqual(creatorInfo.name, 'Hameem Mahmud', 'Creator name must be "Hameem Mahmud"');
    assert.ok(creatorInfo.hasImg, 'Creator avatar photo must be present and loaded!');

    // Scroll drawer to bottom to highlight creator section
    await evalCode('document.querySelector(".slide-drawer .drawer-body").scrollTop = 9999');
    await delay(300);
    await captureScreenshot('verify_drawer_creator_hameem.png');
    console.log('✅ Creator Section verified with Hameem Mahmud photo and styling!\n');

    // 3. Test Direct Phone Login (NO OTP)
    console.log('--- TEST 3: Direct Phone Login without OTP Verification ---');
    await evalCode('App.closeDrawer()');
    await delay(300);
    await evalCode('App.handleLogout()');
    await delay(300);
    await evalCode('App.openAuthModal()');
    await delay(400);

    // Switch to phone login view
    await evalCode('App.showPhoneLoginView()');
    await delay(400);

    const phoneViewDetails = await evalCode(`(() => {
      const view = document.getElementById("phoneAuthView");
      const isVisible = view && window.getComputedStyle(view).display !== 'none';
      const otpStep = document.getElementById("phoneStepOtp");
      const hasOtpInput = !!document.getElementById("otpInputField");
      const phoneInput = !!document.getElementById("phoneInput");
      return { isVisible, hasOtpStep: !!otpStep, hasOtpInput, hasPhoneInput: phoneInput };
    })()`);

    console.log('Phone View Details:', phoneViewDetails);
    assert.ok(phoneViewDetails.isVisible, 'Phone login view should be visible');
    assert.strictEqual(phoneViewDetails.hasOtpInput, false, 'OTP input field must be completely removed from phone view!');
    assert.ok(phoneViewDetails.hasPhoneInput, 'Phone input must be present');

    await captureScreenshot('verify_phone_direct_login_modal.png');

    // Fill phone number and name, then login
    await evalCode(`
      document.getElementById("phoneInput").value = "01812345678";
      document.getElementById("phoneDisplayName").value = "হামিম মাহমুদ (টেস্ট)";
      App.handleDirectPhoneLogin();
    `);
    await delay(800);

    const loggedInUser = await evalCode('App.getState().auth.user');
    console.log('Logged in user via direct phone:', loggedInUser);
    assert.ok(loggedInUser, 'User should be logged in via phone');
    assert.strictEqual(loggedInUser.phone, '01812345678');
    assert.strictEqual(loggedInUser.displayName, 'হামিম মাহমুদ (টেস্ট)');
    assert.strictEqual(loggedInUser.authProvider, 'phone');
    console.log('✅ Direct Phone Login without OTP verified successfully!\n');

    // 4. Verify Standalone Admin Portal (with live backend server)
    console.log('--- TEST 4: Standalone Admin Portal Verification ---');
    const { server: adminTestServer } = require('./server.js');
    await new Promise((r, rej) => {
      if (adminTestServer.listening) return r();
      adminTestServer.once('error', rej);
      adminTestServer.listen(0, '127.0.0.1', r);
    });
    const adminPort = adminTestServer.address().port;

    // Navigate page to standalone admin portal
    await sendCmd('Page.navigate', { url: 'file:///' + adminHtmlPath.replace(/\\/g, '/') });
    await delay(2500);

    // Point admin portal API_BASE to local test server & reload
    await evalCode(`localStorage.setItem('du_api_base', 'http://127.0.0.1:${adminPort}')`);
    await sendCmd('Page.reload');
    await delay(2000);

    // Check login gate
    const gateVisible = await evalCode('window.getComputedStyle(document.getElementById("adminLoginGate")).display !== "none" || window.getComputedStyle(document.getElementById("adminSetupGate")).display !== "none"');
    console.log('Admin gate visible on load:', gateVisible);
    assert.ok(gateVisible, 'Admin setup or login gate must be displayed on portal entry');

    // Submit admin setup or login depending on which gate is visible
    await evalCode(`
      if (window.getComputedStyle(document.getElementById("adminLoginGate")).display !== "none") {
        document.getElementById("loginUsername").value = "hameem";
        document.getElementById("loginPassword").value = "du_admin_2026_master_key";
        document.querySelector("#adminLoginGate form").dispatchEvent(new Event('submit', { cancelable: true }));
      } else {
        document.getElementById("setupUsername").value = "hameem";
        document.getElementById("setupMasterKey").value = "du_admin_2026_master_key";
        document.getElementById("setupPassword").value = "du_admin_2026_master_key";
        document.getElementById("setupConfirmPassword").value = "du_admin_2026_master_key";
        document.querySelector("#adminSetupGate form").dispatchEvent(new Event('submit', { cancelable: true }));
      }
    `);
    await delay(1500);
    adminTestServer.close();

    const portalUnlocked = await evalCode('window.getComputedStyle(document.getElementById("adminMainContent")).display !== "none"');
    console.log('Portal dashboard unlocked:', portalUnlocked);
    assert.ok(portalUnlocked, 'Admin portal dashboard must be unlocked');

    const adminStats = await evalCode(`(() => {
      return {
        totalUsersText: document.getElementById("kpiTotalUsers") ? document.getElementById("kpiTotalUsers").innerText : "",
        tableRowsCount: document.querySelectorAll("#adminTableBody tr").length
      };
    })()`);
    console.log('Admin portal stats & table rows:', adminStats);
    assert.ok(adminStats.totalUsersText.length > 0, 'KPI users text should be rendered');

    await captureScreenshot('verify_standalone_admin_portal.png');
    console.log('✅ Standalone Admin Portal verified 100% successfully!\n');

    console.log('================================================================');
    console.log('🎉 ALL DEEP VERIFICATIONS PASSED 100%! ALL TASKS VERIFIED!');
    console.log('================================================================');
    ws.close();
  } finally {
    chrome.kill();
  }
}

runVerification().catch(err => {
  console.error('❌ Verification failed:', err);
  process.exit(1);
});
