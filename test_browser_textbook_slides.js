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

function delay(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function runTest() {
  console.log('================================================================');
  console.log('📖 BROWSER CDP VERIFICATION: FULL TEXTBOOK SLIDE READER');
  console.log('================================================================\n');

  // Launch Chrome headless
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9227',
    '--disable-gpu',
    '--no-sandbox',
    '--window-size=412,915', // Modern mobile viewport
    '--allow-file-access-from-files',
    'file:///' + appHtmlPath.replace(/\\/g, '/')
  ]);

  try {
    await delay(3000);

    const targets = await new Promise((resolve, reject) => {
      http.get('http://127.0.0.1:9227/json', (res) => {
        let d = '';
        res.on('data', chunk => d += chunk);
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

    async function evaluate(expr) {
      const res = await send('Runtime.evaluate', {
        expression: expr,
        returnByValue: true,
        awaitPromise: true
      });
      if (res.exceptionDetails) {
        throw new Error(res.exceptionDetails.exception.description);
      }
      return res.result.value;
    }

    async function takeScreenshot(filename) {
      const res = await send('Page.captureScreenshot', { format: 'png' });
      const buffer = Buffer.from(res.data, 'base64');
      fs.writeFileSync(path.join(__dirname, filename), buffer);
      console.log(`  📸 Screenshot saved: ${filename} (${(buffer.length / 1024).toFixed(1)} KB)`);
    }

    // 1. Switch to Books/Library Tab
    console.log('--- TEST 1: Switch to Books / Library Section ---');
    await evaluate("App.switchMode('library')");
    await delay(1000);

    const isLibVisible = await evaluate("document.getElementById('libraryWorkspace').style.display === 'block'");
    console.log(`Library workspace visible: ${isLibVisible}`);
    assert.strictEqual(isLibVisible, true, 'Library workspace must be visible');

    // 2. Select Prose 1: অপরিচিতা
    console.log('\n--- TEST 2: Select Prose 1 (অপরিচিতা) & Verify Full Textbook Slide Reader ---');
    await evaluate("App.selectDedicatedChapter('mod_bn_01')");
    await delay(1000);

    const proseReaderState = await evaluate(`(() => {
      const authorCard = document.querySelector('.story-author-card');
      const authorHeader = authorCard ? authorCard.querySelector('.author-card-header').innerText : null;
      const contextCard = document.querySelector('.story-context-card');
      const contextHeader = contextCard ? contextCard.querySelector('.context-card-header').innerText : null;
      const pageTitle = document.querySelector('.story-slide-page-title') ? document.querySelector('.story-slide-page-title').innerText : null;
      const pageIndicator = document.querySelector('.story-page-indicator') ? document.querySelector('.story-page-indicator').innerText : null;
      const highlights = Array.from(document.querySelectorAll('.story-page-highlights li')).map(li => li.innerText);
      const paragraphs = document.querySelectorAll('.story-slide-page-text p').length;
      const glossaries = document.querySelectorAll('.glossary-item').length;
      const currentTab = App.getState().storyViewTab;

      return {
        currentTab,
        authorHeader,
        contextHeader,
        pageTitle,
        pageIndicator,
        highlightsCount: highlights.length,
        firstHighlight: highlights[0],
        paragraphsCount: paragraphs,
        glossariesCount: glossaries
      };
    })()`);

    console.log('Prose Reader State:', proseReaderState);
    assert.strictEqual(proseReaderState.currentTab, 'full_story', 'Story view tab should be full_story');
    assert(proseReaderState.authorHeader.includes('লেখক'), 'Author header must mention লেখক');
    assert(proseReaderState.contextHeader.includes('উৎস ও পাঠ-পরিচিতি'), 'Context header must mention উৎস ও পাঠ-পরিচিতি');
    assert(proseReaderState.pageTitle.includes('অনুপম') && proseReaderState.pageTitle.includes('পৃষ্ঠা ১'), 'Page title should be correct for Page 1 of অপরিচিতা');
    assert.strictEqual(proseReaderState.pageIndicator, 'Page 1 / 8', 'Should indicate Page 1 / 8');
    assert(proseReaderState.paragraphsCount >= 3, 'Page 1 should have multiple paragraphs');
    assert(proseReaderState.glossariesCount >= 20, 'Should have comprehensive glossaries');
    console.log('✅ Prose 1 (অপরিচিতা) Full Story Reader verified successfully!');

    await takeScreenshot('verify_prose_aporichita_reader.png');

    // 3. Test Slide Pagination: Click Next Page
    console.log('\n--- TEST 3: Pagination - Advance to Page 2 of Story ---');
    await evaluate("App.changeStoryPage(1)");
    await delay(600);

    const page2State = await evaluate(`(() => {
      return {
        pageTitle: document.querySelector('.story-slide-page-title').innerText,
        pageIndicator: document.querySelector('.story-page-indicator').innerText,
        hasPrevBtnDisabled: document.querySelector('.story-page-pagination button').disabled
      };
    })()`);

    console.log('Page 2 State:', page2State);
    assert.strictEqual(page2State.pageIndicator, 'Page 2 / 8', 'Should indicate Page 2 / 8');
    assert.strictEqual(page2State.hasPrevBtnDisabled, false, 'Previous button should be enabled on Page 2');
    console.log('✅ Page 2 pagination verified successfully!');

    // 4. Test Tab Switching: Switch to "Summary Slides" and back to "Full Story Reader"
    console.log('\n--- TEST 4: Tab Switching - Summary Slides vs Full Story Reader ---');
    await evaluate("App.setStoryViewTab('slides')");
    await delay(600);

    const isSlidesActive = await evaluate("document.querySelector('.story-slides-inline-view') !== null");
    assert.strictEqual(isSlidesActive, true, 'Inline summary lecture deck should be visible');
    console.log('✅ Switched to Summary Slides successfully!');

    await evaluate("App.setStoryViewTab('full_story')");
    await delay(600);
    const isFullStoryRestored = await evaluate("document.querySelector('.full-story-reader') !== null");
    assert.strictEqual(isFullStoryRestored, true, 'Full Story Reader should be restored');
    console.log('✅ Switched back to Full Story Reader successfully!');

    // 5. Select Poetry 13: সোনার তরী
    console.log('\n--- TEST 5: Select Poetry 13 (সোনার তরী) & Verify Stanza Formatting ---');
    await evaluate("App.selectDedicatedChapter('mod_bn_13')");
    await delay(1000);

    const poemReaderState = await evaluate(`(() => {
      const pageTitle = document.querySelector('.story-slide-page-title') ? document.querySelector('.story-slide-page-title').innerText : '';
      const pageIndicator = document.querySelector('.story-page-indicator') ? document.querySelector('.story-page-indicator').innerText : '';
      const stanzas = document.querySelectorAll('.story-slide-page-text .poem-stanza').length;
      const stanzaSample = document.querySelector('.poem-stanza') ? document.querySelector('.poem-stanza').innerText.substring(0, 50) : '';
      const authorIntro = document.querySelector('.story-author-card') ? document.querySelector('.story-author-card').innerText.substring(0, 50) : '';

      return {
        pageTitle,
        pageIndicator,
        stanzasCount: stanzas,
        stanzaSample,
        authorIntroSample: authorIntro
      };
    })()`);

    console.log('Poem Reader State:', poemReaderState);
    assert(poemReaderState.stanzasCount >= 1, 'Poem must render with .poem-stanza CSS classes');
    assert(poemReaderState.stanzaSample.includes('গগনে গরজে মেঘ'), 'Poem stanza must contain first lines of সোনার তরী');
    assert.strictEqual(poemReaderState.pageIndicator, 'Page 1 / 4', 'Poem should have 4 reading pages');
    console.log('✅ Poetry 13 (সোনার তরী) verified with stanzas and slides!');

    await takeScreenshot('verify_poetry_sonartori_reader.png');

    // 6. Select Co-text 25: লালসালু
    console.log('\n--- TEST 6: Select Co-text 25 (লালসালু উপন্যাস) ---');
    await evaluate("App.selectDedicatedChapter('mod_bn_25')");
    await delay(1000);

    const lalsaluState = await evaluate(`(() => {
      return {
        pageTitle: document.querySelector('.story-slide-page-title').innerText,
        pageIndicator: document.querySelector('.story-page-indicator').innerText,
        glossariesCount: document.querySelectorAll('.glossary-item').length
      };
    })()`);

    console.log('Lalsalu State:', lalsaluState);
    assert(lalsaluState.pageTitle.includes('পৃষ্ঠা ১') && lalsaluState.pageTitle.includes('মজিদ'), 'Page 1 must cover মজিদ in লালসালু');
    assert.strictEqual(lalsaluState.pageIndicator, 'Page 1 / 10', 'Lalsalu should have 10 episode pages');
    console.log('✅ Co-text 25 (লালসালু) verified across 10 reading episodes!');

    await ws.close();
    chrome.kill();

    console.log('\n================================================================');
    console.log('🎉 ALL BROWSER CDP TEXTBOOK & SLIDE-READER TESTS PASSED 100%!');
    console.log('================================================================');
  } catch (err) {
    console.error('❌ Test failed:', err);
    chrome.kill();
    process.exit(1);
  }
}

runTest();
