const { spawn } = require('child_process');
const http = require('http');

const chromePath = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const htmlPath = 'C:/Users/ASDI/Downloads/ঢাকা_বিশ্ববিদ্যালয়_মেগা_ভর্তি_সহায়িকা_অ্যাপ.html';

async function runBrowserTest() {
  console.log('🚀 Launching Chrome Headless with the bundled HTML...');
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9222',
    '--disable-gpu',
    '--no-sandbox',
    '--allow-file-access-from-files',
    'file:///' + htmlPath.replace(/\\/g, '/')
  ]);

  try {
    // Wait for Chrome to listen
    await new Promise(r => setTimeout(r, 2000));

    // Get page target websocket
    const targets = await new Promise((resolve, reject) => {
      http.get('http://127.0.0.1:9222/json', (res) => {
        let d = '';
        res.on('data', c => d += c);
        res.on('end', () => resolve(JSON.parse(d)));
      }).on('error', reject);
    });

    const pageTarget = targets.find(t => t.type === 'page');
    if (!pageTarget) throw new Error('No page target found');

    console.log('Connecting to page WebSocket:', pageTarget.title);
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

    // Enable Runtime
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

    console.log('\n=== BROWSER TEST 1: VERIFY INITIAL PAGE STATE ===');
    const title = await evalCode('document.title');
    console.log('Page Title:', title);
    const routineDisplay = await evalCode('document.getElementById("routineWorkspace").style.display');
    console.log('Initial routineWorkspace display:', routineDisplay || 'default (visible)');

    console.log('\n=== BROWSER TEST 2: SWITCH TO 3 BOOKS LIBRARY ===');
    await evalCode('App.switchMode("library")');
    const libDisplay = await evalCode('document.getElementById("libraryWorkspace").style.display');
    console.log('libraryWorkspace display:', libDisplay);
    if (libDisplay !== 'block') throw new Error('libraryWorkspace did not switch to block');

    console.log('\n=== BROWSER TEST 3: SELECT STORY (অপরিচিতা) FROM LIBRARY DROPDOWN ===');
    // Change dropdown value and fire change event - verify it STAYS in library view
    await evalCode(`
      const sel = document.getElementById("quickChapterSelect");
      sel.value = "mod_bn_01";
      sel.dispatchEvent(new Event("change"));
    `);

    const libStayDisplay = await evalCode('document.getElementById("libraryWorkspace").style.display');
    console.log('libraryWorkspace display after dropdown selection:', libStayDisplay);
    if (libStayDisplay !== 'block') throw new Error('libraryWorkspace did not remain block after selecting story');

    // Launch slide workspace from library chapter card
    await evalCode('App.startModuleSlide("mod_bn_01")');

    // Verify slide workspace opened
    const slideDisplay = await evalCode('document.getElementById("slideWorkspace").style.display');
    console.log('slideWorkspace display:', slideDisplay);
    if (slideDisplay !== 'block') throw new Error('slideWorkspace not block after starting module slide');

    const slideCounter = await evalCode('document.getElementById("slideCounter").innerText');
    console.log('Slide counter:', slideCounter);
    if (!slideCounter.includes('1 / 7') && !slideCounter.includes('১ / ৭')) {
      throw new Error('Invalid slide counter: ' + slideCounter);
    }

    const heroTitle = await evalCode('document.querySelector(".lecture-title")?.innerText');
    console.log('Slide Hero Title:', heroTitle);
    if (!heroTitle || !heroTitle.includes('অপরিচিতা')) {
      throw new Error('Slide does not show অপরিচিতা title! Found: ' + heroTitle);
    }

    console.log('\n=== BROWSER TEST 4: CLICK NEXT THROUGH SLIDES ===');
    // Click Next slide button
    await evalCode('App.nextSlide()');
    const slide2Title = await evalCode('document.querySelector(".lecture-title")?.innerText');
    console.log('Slide 2 Title:', slide2Title);
    if (!slide2Title || !slide2Title.includes('চরিত্র')) {
      throw new Error('Slide 2 is not character analysis! Found: ' + slide2Title);
    }

    console.log('\n=== BROWSER TEST 5: SELECT ANOTHER STORY (বিলাসী) FROM SLIDE DECK DROPDOWN ===');
    await evalCode(`
      const chapterSelect = document.querySelector("#deckSubSelector select[onchange*='startModuleSlide']");
      chapterSelect.value = "mod_bn_02";
      chapterSelect.dispatchEvent(new Event("change"));
    `);

    const bilashiTitle = await evalCode('document.querySelector(".lecture-title")?.innerText');
    console.log('Bilashi Slide Title:', bilashiTitle);
    if (!bilashiTitle || !bilashiTitle.includes('বিলাসী')) {
      throw new Error('Bilashi not loaded from deck dropdown! Found: ' + bilashiTitle);
    }

    console.log('\n=== BROWSER TEST 6: SELECT ENGLISH CHAPTER FROM SLIDE DECK ===');
    await evalCode('App.setDeckBookFilter("book_english")');
    const englishTitle = await evalCode('document.querySelector(".lecture-title")?.innerText');
    console.log('English Chapter Title:', englishTitle);
    if (!englishTitle || (!englishTitle.includes('Noun') && !englishTitle.includes('Parts of Speech'))) {
      throw new Error('English chapter not loaded! Found: ' + englishTitle);
    }

    console.log('\n=== BROWSER TEST 7: SELECT GK CHAPTER FROM SLIDE DECK ===');
    await evalCode('App.setDeckBookFilter("book_gk")');
    const gkTitle = await evalCode('document.querySelector(".lecture-title")?.innerText');
    console.log('GK Chapter Title:', gkTitle);
    if (!gkTitle || !gkTitle.includes('প্রাচীন বাংলা')) {
      throw new Error('GK chapter not loaded! Found: ' + gkTitle);
    }

    console.log('\n🎉 ALL REAL HEADLESS CHROME BROWSER TESTS PASSED 100% SUCCESSFULLY!');
    ws.close();
  } finally {
    chrome.kill();
  }
}

runBrowserTest().catch(err => {
  console.error('❌ Browser Test Failed:', err);
  process.exit(1);
});
