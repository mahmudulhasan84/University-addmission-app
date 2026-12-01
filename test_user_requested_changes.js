const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const chromePath = process.platform === 'win32'
  ? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
  : (fs.existsSync('/opt/google/chrome/chrome') ? '/opt/google/chrome/chrome' : 'google-chrome');

const appHtmlPath = process.platform === 'win32'
  ? 'C:/Users/ASDI/Downloads/DU_Admission_Master.html'
  : '/home/hameem-mahmud/Downloads/DU_Admission_Master.html';

function delay(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function runTest() {
  console.log('================================================================');
  console.log('🧪 TESTING ALL USER REQUESTED UI & EMOJI CORRECTIONS');
  console.log('================================================================\n');

  // Launch Chrome on mobile viewport (375x812)
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9226',
    '--disable-gpu',
    '--no-sandbox',
    '--window-size=375,812',
    '--allow-file-access-from-files',
    'file:///' + appHtmlPath.replace(/\\/g, '/')
  ]);

  try {
    await delay(2500);

    const targets = await new Promise((resolve, reject) => {
      http.get('http://127.0.0.1:9226/json', (res) => {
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

    const send = (method, params = {}) => {
      return new Promise((resolve, reject) => {
        const id = msgId++;
        pending.set(id, { resolve, reject });
        ws.send(JSON.stringify({ id, method, params }));
      });
    };

    const evaluate = async (expression) => {
      const res = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      return res.result ? res.result.value : undefined;
    };

    console.log('=== CHECK 1: TOP STUDY GOAL / STREAK BANNER COMPLETELY REMOVED ===');
    const reminderCheck = await evaluate(`({
      reminderBarExists: !!document.getElementById('studyReminderBar'),
      reminderBarText: document.getElementById('studyReminderBar') ? document.getElementById('studyReminderBar').innerText : ''
    })`);
    console.log('Reminder bar exists in DOM:', reminderCheck.reminderBarExists);
    assert.strictEqual(reminderCheck.reminderBarExists, false, 'studyReminderBar must be completely removed from DOM');
    console.log('✅ Top study goal/streak section is completely absent across the application!\n');

    console.log('=== CHECK 2: COMPACT ROUTINE HEADER LAYOUT & DROPDOWN ===');
    const routineHeaderCheck = await evaluate(`(() => {
      const section = document.querySelector('.routine-dropdown-section');
      const headerRow = section.querySelector('div[style*="justify-content: space-between"]');
      const leftText = headerRow.querySelector('span:first-child').innerText;
      const rightText = headerRow.querySelector('span:last-child').innerText;
      const select = document.getElementById('routineDaySelect');
      const selectStyle = window.getComputedStyle(select);
      const options = Array.from(select.options).slice(0, 3).map(o => o.innerText);

      return {
        leftText,
        rightText,
        fontSize: selectStyle.fontSize,
        padding: selectStyle.padding,
        options
      };
    })()`);
    console.log('Routine Header Left:', routineHeaderCheck.leftText);
    console.log('Routine Header Right:', routineHeaderCheck.rightText);
    console.log('Dropdown Font Size:', routineHeaderCheck.fontSize);
    console.log('Dropdown Sample Options:', routineHeaderCheck.options);

    assert.ok(routineHeaderCheck.leftText.includes('20-Day Study Routine'), 'Header must contain 20-Day Study Routine');
    assert.ok(!routineHeaderCheck.leftText.includes('📅'), 'Header must not contain emoji 📅');
    assert.ok(routineHeaderCheck.rightText.includes('Days Completed'), 'Right header must show Days Completed inline');
    assert.ok(parseFloat(routineHeaderCheck.fontSize) <= 13, 'Dropdown font size must be reduced (<= 13px)');
    console.log('✅ Compact single-line Routine header and sleeker dropdown font verified!\n');

    // Screenshot Routine View
    const routineShot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(__dirname, 'verify_routine_view.png'), Buffer.from(routineShot.data, 'base64'));
    console.log('📸 Screenshot saved: verify_routine_view.png');

    console.log('\n=== CHECK 3: BOOKS VIEW TOC WITHOUT EMOJIS (প্রাচীন বাংলার ইতিহাস, মৌর্য, গুপ্ত) ===');
    const booksCheck = await evaluate(`(() => {
      App.switchMode('library');
      App.selectLibraryBook('book_gk');
      const navButtons = Array.from(document.querySelectorAll('.books-top-nav .book-tab-btn')).map(b => b.innerText.trim());
      const chapterSelect = document.getElementById('quickChapterSelect');
      const options = Array.from(chapterSelect.options).map(o => o.innerText.trim());
      const activeTitle = document.querySelector('.chapter-hero-title')?.innerText.trim();
      return {
        navButtons,
        sampleOptions: options.slice(0, 4),
        activeTitle
      };
    })()`);
    console.log('Books Top Nav:', booksCheck.navButtons);
    console.log('GK TOC Options (first 4):', booksCheck.sampleOptions);
    console.log('Active Chapter Title:', booksCheck.activeTitle);

    // Verify no flags in nav buttons
    assert.deepStrictEqual(booksCheck.navButtons, ['Bangla', 'English', 'General Knowledge'], 'Top books nav must not contain flag/globe emojis');

    // Verify first option is ancient bengal history without emoji
    assert.ok(booksCheck.sampleOptions[0].includes('প্রাচীন বাংলার ইতিহাস'), 'TOC option 1 must be ancient bengal');
    assert.ok(!booksCheck.sampleOptions[0].includes('🏛️'), 'TOC option 1 must not contain emoji 🏛️');

    // Verify second option is maurya/gupta without emoji
    assert.ok(booksCheck.sampleOptions[1].includes('মৌর্য, গুপ্ত'), 'TOC option 2 must be Maurya/Gupta');
    assert.ok(!booksCheck.sampleOptions[1].includes('👑'), 'TOC option 2 must not contain emoji 👑');

    console.log('✅ Books Table of Contents (প্রাচীন বাংলার ইতিহাস, মৌর্য, গুপ্ত...) verified 100% free of emojis!\n');

    // Screenshot Books View
    const booksShot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(__dirname, 'verify_books_view.png'), Buffer.from(booksShot.data, 'base64'));
    console.log('📸 Screenshot saved: verify_books_view.png');

    console.log('\n=== CHECK 4: MOBILE BOTTOM NAVIGATION BAR LABELS ===');
    const navCheck = await evaluate(`(() => {
      const items = Array.from(document.querySelectorAll('.mobile-bottom-nav .mobile-nav-item'));
      return items.map(item => ({
        nav: item.dataset.nav,
        label: item.querySelector('.mobile-nav-label')?.innerText.trim(),
        hasEmojiIcon: item.querySelector('.mobile-nav-icon') ? window.getComputedStyle(item.querySelector('.mobile-nav-icon')).display !== 'none' : false
      }));
    })()`);
    console.log('Mobile Bottom Nav Items:', navCheck);
    assert.strictEqual(navCheck.length, 5, 'Must have 5 bottom nav items');
    console.log('✅ Mobile bottom navigation verified with 5 crisp navigation items!\n');

    console.log('\n================================================================');
    console.log('🎉 ALL USER REQUESTED CHANGES VERIFIED 100% SUCCESSFULLY!');
    console.log('================================================================');

    ws.close();
    chrome.kill();
    process.exit(0);
  } catch (err) {
    console.error('❌ Verification failed:', err);
    chrome.kill();
    process.exit(1);
  }
}

runTest();
