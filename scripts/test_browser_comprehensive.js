const { spawn } = require('child_process');
const http = require('http');

const chromePath = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const htmlPath = 'C:/Users/ASDI/Downloads/ঢাকা_বিশ্ববিদ্যালয়_মেগা_ভর্তি_সহায়িকা_অ্যাপ.html';

async function runRealBrowserVerification() {
  console.log('🚀 Launching Headless Chrome to test real browser behavior on bundle...');
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9224',
    '--disable-gpu',
    '--no-sandbox',
    '--allow-file-access-from-files',
    'file:///' + htmlPath.replace(/\\/g, '/')
  ]);

  try {
    await new Promise(r => setTimeout(r, 2200));

    const targets = await new Promise((resolve, reject) => {
      http.get('http://127.0.0.1:9224/json', (res) => {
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

    console.log('\n--- VERIFICATION 1: INITIAL APP LOAD & TAB LABELS ---');
    const tabsText = await evalCode(`
      Array.from(document.querySelectorAll('.mode-tab-btn')).map(t => t.innerText.trim())
    `);
    console.log('Mode Tabs:', tabsText);
    const hasMainBooksTab = tabsText.some(t => t.includes('৩টি মূল বই সমগ্র') || t.includes('মূল বই'));
    if (!hasMainBooksTab) throw new Error('Main books tab missing or improperly labeled');

    console.log('\n--- VERIFICATION 2: SWITCH TO MAIN BOOKS (LIBRARY) ---');
    await evalCode(`
      const btn = Array.from(document.querySelectorAll('.mode-tab-btn')).find(t => t.dataset.mode === 'library');
      btn.click();
    `);
    const libDisplay = await evalCode('document.getElementById("libraryWorkspace").style.display');
    if (libDisplay !== 'block') throw new Error('libraryWorkspace is not block');
    console.log('✅ Library Workspace displayed successfully!');

    console.log('\n--- VERIFICATION 3: QUICK LAUNCHER PLACEHOLDER & SELECT STORY (অপরিচিতা) ---');
    const selectState = await evalCode(`({
      firstOptionText: document.getElementById('quickChapterSelect')?.options[0]?.text,
      firstOptionDisabled: document.getElementById('quickChapterSelect')?.options[0]?.disabled,
      selectedValue: document.getElementById('quickChapterSelect')?.value
    })`);
    console.log('quickChapterSelect Initial State:', selectState);
    if (!selectState.firstOptionDisabled) {
      throw new Error('First option in quickChapterSelect must be a disabled placeholder prompt');
    }

    // Now select অপরিচিতা from dropdown
    await evalCode(`
      const sel = document.getElementById('quickChapterSelect');
      sel.value = 'mod_bn_01';
      sel.dispatchEvent(new Event('change'));
    `);

    const slide1State = await evalCode(`({
      slideDisplay: document.getElementById('slideWorkspace').style.display,
      libDisplay: document.getElementById('libraryWorkspace').style.display,
      counter: document.getElementById('slideCounter')?.innerText.trim(),
      heroTitle: document.querySelector('.lecture-title')?.innerText.trim()
    })`);
    console.log('After selecting অপরিচিতা from dropdown:', slide1State);
    if (slide1State.slideDisplay !== 'block' || slide1State.libDisplay !== 'none') {
      throw new Error('Slide workspace not visible after story select');
    }
    if (!slide1State.heroTitle.includes('অপরিচিতা')) {
      throw new Error('Slide hero title does not contain অপরিচিতা');
    }
    console.log('✅ Story অপরিচিতা slides opened and rendered successfully!');

    console.log('\n--- VERIFICATION 4: QUICK CATEGORY FILTER IN LIBRARY (গল্প ও কবিতা) ---');
    await evalCode('App.switchMode("library")');
    await evalCode('App.filterLibrarySubCategory("bangla_story")');
    const storyModules = await evalCode(`({
      count: document.querySelectorAll('.module-card').length,
      firstTitle: document.querySelector('.module-card h3')?.innerText.trim(),
      dropdownCount: document.getElementById('quickChapterSelect')?.options.length - 1
    })`);
    console.log('Bangla Story Filter Result:', storyModules);
    if (storyModules.count !== 14 || storyModules.dropdownCount !== 14) {
      throw new Error(`Expected exactly 14 stories and poems, got cards: ${storyModules.count}, dropdown: ${storyModules.dropdownCount}`);
    }
    console.log('✅ Filtered to exactly 14 stories/poems (অপরিচিতা, বিলাসী, সিরাজউদ্দৌলা, লালসালু etc.)!');

    console.log('\n--- VERIFICATION 5: CLICKING STORY CARD DIRECTLY LAUNCHES SLIDES ---');
    // Click on সিরাজউদ্দৌলা card header
    await evalCode(`
      const cards = Array.from(document.querySelectorAll('.module-card'));
      const sirajCard = cards.find(c => c.innerText.includes('সিরাজউদ্দৌলা'));
      if (!sirajCard) throw new Error('সিরাজউদ্দৌলা card not found');
      sirajCard.querySelector('.module-card-header').click();
    `);
    const sirajSlide = await evalCode(`({
      slideDisplay: document.getElementById('slideWorkspace').style.display,
      heroTitle: document.querySelector('.lecture-title')?.innerText.trim()
    })`);
    console.log('Siraj-ud-Daulah Slide:', sirajSlide);
    if (!sirajSlide.heroTitle.includes('সিরাজউদ্দৌলা')) {
      throw new Error('Clicking সিরাজউদ্দৌলা card did not open সিরাজউদ্দৌলা slides');
    }
    console.log('✅ Direct story card click immediately launched multi-slide deck!');

    console.log('\n--- VERIFICATION 6: SLIDE DECK SUB-SELECTOR PRESERVES ALL BOOKS ---');
    await evalCode('App.setDeckBookFilter("all")');
    const allDeckState = await evalCode(`({
      currentFilter: document.querySelector('#deckSubSelector select:first-of-type')?.value,
      optionsCount: document.querySelector('#deckSubSelector select:nth-of-type(2)')?.options.length
    })`);
    console.log('All Books Deck Filter:', allDeckState);
    if (allDeckState.currentFilter !== 'all' || allDeckState.optionsCount !== 62) {
      throw new Error('Selecting all books in sub-selector failed to retain 62 modules');
    }
    console.log('✅ All 62 chapters accessible in Slide Deck sub-selector without forced resets!');

    console.log('\n--- VERIFICATION 7: ROUTINE VIEW SUBJECT BUTTON LAUNCHES CHAPTER SLIDES ---');
    await evalCode('App.switchMode("routine")');
    await evalCode('App.selectRoutineDay(1)');
    await evalCode('App.selectRoutineSubject("bangla")');
    
    // Click button to read today's bangla chapter slides
    await evalCode(`
      const banglaBtn = Array.from(document.querySelectorAll('#routineWorkspace button')).find(b => b.innerText.includes('আজকের বাংলা চ্যাপ্টার'));
      if (!banglaBtn) throw new Error('Today bangla chapter button not found in routine');
      banglaBtn.click();
    `);

    const routineSlideState = await evalCode(`({
      slideDisplay: document.getElementById('slideWorkspace').style.display,
      heroTitle: document.querySelector('.lecture-title')?.innerText.trim(),
      deckType: document.querySelector('.slide-deck-pill.active')?.innerText.trim()
    })`);
    console.log('From Routine Bangla to Slides:', routineSlideState);
    if (!routineSlideState.heroTitle.includes('অপরিচিতা')) {
      throw new Error('Routine Bangla button did not launch অপরিচিতা chapter slides');
    }
    console.log('✅ Routine subject button correctly launched the chapter slide deck!');

    console.log('\n--- VERIFICATION 8: ENGLISH & GK CHAPTER DECKS FROM ROUTINE ---');
    await evalCode('App.switchMode("routine")');
    await evalCode('App.selectRoutineSubject("english")');
    await evalCode(`
      const engBtn = Array.from(document.querySelectorAll('#routineWorkspace button')).find(b => b.innerText.includes('আজকের English চ্যাপ্টার'));
      if (!engBtn) throw new Error('Today English chapter button not found');
      engBtn.click();
    `);
    const engSlide = await evalCode('document.querySelector(".lecture-title")?.innerText.trim()');
    console.log('English Slide Title:', engSlide);
    if (!engSlide.includes('Noun')) throw new Error('English slide did not load Noun');

    await evalCode('App.switchMode("routine")');
    await evalCode('App.selectRoutineSubject("gk")');
    await evalCode(`
      const gkBtn = Array.from(document.querySelectorAll('#routineWorkspace button')).find(b => b.innerText.includes('আজকের সাধারণ জ্ঞান চ্যাপ্টার'));
      if (!gkBtn) throw new Error('Today GK chapter button not found');
      gkBtn.click();
    `);
    const gkSlide = await evalCode('document.querySelector(".lecture-title")?.innerText.trim()');
    console.log('GK Slide Title:', gkSlide);
    if (!gkSlide.includes('প্রাচীন বাংলা')) throw new Error('GK slide did not load প্রাচীন বাংলা');
    console.log('✅ English and GK chapter slide launches from routine verified 100%!');

    console.log('\n🎉 ALL REAL HEADLESS CHROME BROWSER TESTS PASSED 100% SUCCESSFULLY!');

  } finally {
    chrome.kill();
  }
}

runRealBrowserVerification().catch(err => {
  console.error('❌ Browser Test Failed:', err);
  process.exit(1);
});
