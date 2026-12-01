const { spawn } = require('child_process');
const http = require('http');

const chromePath = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const htmlPath = 'C:/Users/ASDI/Downloads/ঢাকা_বিশ্ববিদ্যালয়_মেগা_ভর্তি_সহায়িকা_অ্যাপ.html';

async function run() {
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9223',
    '--disable-gpu',
    '--no-sandbox',
    '--allow-file-access-from-files',
    'file:///' + htmlPath.replace(/\\/g, '/')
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
      if (msg.method === 'Runtime.consoleAPICalled') {
        console.log('[BROWSER CONSOLE]', msg.params.type, msg.params.args.map(a => a.value || a.description).join(' '));
      }
      if (msg.method === 'Runtime.exceptionThrown') {
        console.error('[BROWSER EXCEPTION]', msg.params.exceptionDetails);
      }
      if (msg.id && pending.has(msg.id)) {
        const { resolve, reject } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) reject(msg.error);
        else resolve(msg.result);
      }
    };

    await new Promise(resolve => ws.onopen = resolve);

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

    console.log('Testing Scenario 1: Initial state and clicking Library mode tab...');
    await evalCode(`
      const tabs = document.querySelectorAll(".mode-tab-btn");
      const libTab = Array.from(tabs).find(t => t.dataset.mode === 'library');
      if (libTab) libTab.click();
    `);

    const libState = await evalCode(`({
      mode: window.App ? 'app_exists' : 'no_app',
      libraryDisplay: document.getElementById('libraryWorkspace').style.display,
      slideDisplay: document.getElementById('slideWorkspace').style.display,
      booksCount: document.querySelectorAll('.book-card').length,
      quickBookValue: document.getElementById('quickBookSelect')?.value,
      quickChapterValue: document.getElementById('quickChapterSelect')?.value,
      quickChapterOptionsCount: document.getElementById('quickChapterSelect')?.options.length
    })`);
    console.log('Library State:', libState);

    console.log('\nTesting Scenario 2: User clicks "জয়কলি বাংলা বিচিত্রা" book card...');
    await evalCode(`
      const bookCards = Array.from(document.querySelectorAll('.book-card'));
      const banglaCard = bookCards.find(c => c.innerText.includes('বাংলা বিচিত্রা'));
      if (banglaCard) banglaCard.click();
    `);

    const afterCardClick = await evalCode(`({
      libraryDisplay: document.getElementById('libraryWorkspace').style.display,
      slideDisplay: document.getElementById('slideWorkspace').style.display,
      quickBookValue: document.getElementById('quickBookSelect')?.value,
      quickChapterValue: document.getElementById('quickChapterSelect')?.value,
      quickChapterOptionsCount: document.getElementById('quickChapterSelect')?.options.length,
      firstOptionText: document.getElementById('quickChapterSelect')?.options[0]?.text
    })`);
    console.log('After Book Card Click:', afterCardClick);

    console.log('\nTesting Scenario 3: Now what happens if user tries to select the first chapter (অপরিচিতা) in quickChapterSelect?');
    // What if the user clicks on the dropdown and selects the first option (which was already value='mod_bn_01')?
    const changeResult = await evalCode(`(() => {
      const sel = document.getElementById('quickChapterSelect');
      const prevVal = sel.value;
      // In a real browser, selecting the already-selected option does NOT fire 'change'.
      // But let's check what value it has:
      return { value: sel.value, text: sel.options[sel.selectedIndex]?.text };
    })()`);
    console.log('quickChapterSelect current state:', changeResult);

    console.log('\nTesting Scenario 4: User clicks "স্লাইড স্টাডি" (Slide Study) mode tab directly...');
    await evalCode(`
      const tabs = document.querySelectorAll(".mode-tab-btn");
      const studyTab = Array.from(tabs).find(t => t.dataset.mode === 'study');
      if (studyTab) studyTab.click();
    `);

    const studyState = await evalCode(`({
      slideDisplay: document.getElementById('slideWorkspace').style.display,
      activePill: document.querySelector('.slide-deck-pill.active')?.innerText.trim(),
      deckSubSelectorHTML: document.getElementById('deckSubSelector')?.innerHTML.trim().slice(0, 150),
      slideCounter: document.getElementById('slideCounter')?.innerText.trim(),
      heroTitle: document.querySelector('.lecture-title')?.innerText.trim() || document.querySelector('.question-text')?.innerText.trim()
    })`);
    console.log('Study Tab State:', studyState);

    console.log('\nTesting Scenario 5: User in Slide Study clicks "বইয়ের চ্যাপ্টারভিত্তিক স্লাইড ডেক" pill...');
    await evalCode(`
      document.getElementById('deckPillBooks').click();
    `);

    const booksPillState = await evalCode(`({
      slideDisplay: document.getElementById('slideWorkspace').style.display,
      activePill: document.querySelector('.slide-deck-pill.active')?.innerText.trim(),
      slideCounter: document.getElementById('slideCounter')?.innerText.trim(),
      heroTitle: document.querySelector('.lecture-title')?.innerText.trim(),
      subSelectorBook: document.querySelector('#deckSubSelector select:first-of-type')?.value,
      subSelectorChapter: document.querySelector('#deckSubSelector select:nth-of-type(2)')?.value,
      subSelectorChapterText: document.querySelector('#deckSubSelector select:nth-of-type(2)')?.options[document.querySelector('#deckSubSelector select:nth-of-type(2)').selectedIndex]?.text
    })`);
    console.log('Books Pill State:', booksPillState);

  } finally {
    chrome.kill();
  }
}

run().catch(console.error);
