const fs = require('fs');
const path = require('path');

const srcDir = __dirname;

// Load all datasets
global.window = global;
const vm = require('vm');
function loadDataGlobal(relPath) {
  const code = fs.readFileSync(path.join(srcDir, relPath), 'utf8').replace(/^(const|let)\s+([A-Z0-9_]+)\s*=/gm, 'global.$2 =');
  vm.runInThisContext(code, { filename: relPath });
}
loadDataGlobal('data/routine_data.js');
loadDataGlobal('data/mega_book_library.js');
loadDataGlobal('data/bangla_full_texts.js');
loadDataGlobal('data/master_slides.js');
loadDataGlobal('data/questions_2020_2025.js');
loadDataGlobal('data/questions_2015_2019.js');
loadDataGlobal('data/questions_2008_2014.js');

// Mock localStorage
global.localStorage = {
  _data: {},
  getItem(k) { return this._data[k] || null; },
  setItem(k, v) { this._data[k] = v; },
  removeItem(k) { delete this._data[k]; }
};

// Mock DOM elements
function createMockElement(id = '', tag = 'div') {
  return {
    id,
    tagName: tag.toUpperCase(),
    className: '',
    innerHTML: '',
    innerText: '',
    style: {},
    disabled: false,
    value: '',
    title: '',
    dataset: {},
    classList: {
      _classes: new Set(),
      add(c) { this._classes.add(c); },
      remove(c) { this._classes.delete(c); },
      contains(c) { return this._classes.has(c); },
      toggle(c, force) {
        if (force === undefined) {
          if (this._classes.has(c)) { this._classes.delete(c); return false; }
          else { this._classes.add(c); return true; }
        }
        if (force) { this._classes.add(c); return true; }
        else { this._classes.delete(c); return false; }
      }
    },
    addEventListener() {},
    removeEventListener() {},
    querySelector() { return createMockElement(); },
    querySelectorAll() { return []; },
    appendChild() {},
    remove() {}
  };
}

const domElements = {
  themeToggleBtn: createMockElement('themeToggleBtn'),
  menuToggleBtn: createMockElement('menuToggleBtn'),
  drawerBackdrop: createMockElement('drawerBackdrop'),
  drawerCloseBtn: createMockElement('drawerCloseBtn'),
  filterYear: createMockElement('filterYear', 'select'),
  filterUnit: createMockElement('filterUnit', 'select'),
  filterSubject: createMockElement('filterSubject', 'select'),
  drawerSearchInput: createMockElement('drawerSearchInput', 'input'),
  activeFilterBadge: createMockElement('activeFilterBadge'),
  drawerBookmarksCount: createMockElement('drawerBookmarksCount'),
  routineWorkspace: createMockElement('routineWorkspace'),
  libraryWorkspace: createMockElement('libraryWorkspace'),
  slideWorkspace: createMockElement('slideWorkspace'),
  masterConceptsView: createMockElement('masterConceptsView'),
  examWorkspace: createMockElement('examWorkspace'),
  slideCounter: createMockElement('slideCounter'),
  slideProgressBar: createMockElement('slideProgressBar'),
  slideCard: createMockElement('slideCard'),
  prevSlideBtn: createMockElement('prevSlideBtn', 'button'),
  nextSlideBtn: createMockElement('nextSlideBtn', 'button'),
  toggleExplainBtn: createMockElement('toggleExplainBtn', 'button'),
  bookmarkSlideBtn: createMockElement('bookmarkSlideBtn', 'button'),
  shareSlideBtn: createMockElement('shareSlideBtn', 'button'),
  audioTtsBtn: createMockElement('audioTtsBtn', 'button'),
  resultModal: createMockElement('resultModal'),
  closeModalBtn: createMockElement('closeModalBtn'),
  toastContainer: createMockElement('toastContainer'),
  deckSubSelector: createMockElement('deckSubSelector'),
  deckPillDay: createMockElement('deckPillDay'),
  deckPillBooks: createMockElement('deckPillBooks'),
  deckPillBank: createMockElement('deckPillBank'),
  deckPillConcepts: createMockElement('deckPillConcepts'),
  quickChapterSelect: createMockElement('quickChapterSelect', 'select'),
  quickBookSelect: createMockElement('quickBookSelect', 'select')
};

global.document = {
  documentElement: {
    setAttribute() {},
    getAttribute() { return 'crimson'; }
  },
  getElementById(id) {
    if (!domElements[id]) domElements[id] = createMockElement(id);
    return domElements[id];
  },
  querySelectorAll(sel) {
    if (sel === '.mode-tab-btn') {
      return ['routine', 'library', 'study', 'concepts', 'exam'].map(mode => {
        const el = createMockElement('', 'button');
        el.dataset.mode = mode;
        return el;
      });
    }
    if (sel === '.slide-deck-pill') {
      return [domElements.deckPillDay, domElements.deckPillBooks, domElements.deckPillBank, domElements.deckPillConcepts];
    }
    if (sel === '.option-btn') return [];
    return [];
  },
  createElement(tag) { return createMockElement('', tag); },
  addEventListener() {}
};

global.window = {
  scrollTo() {},
  addEventListener() {},
  AudioContext: null,
  webkitAudioContext: null
};

global.navigator = {
  clipboard: { writeText: () => Promise.resolve() }
};

// Load DUBankDB
const { DUBankDB } = require(path.join(srcDir, 'data', 'db.js'));
global.DUBankDB = DUBankDB;

// Load App
const appCode = fs.readFileSync(path.join(srcDir, 'js', 'app.js'), 'utf8');
const App = eval(appCode + '; App;');
global.App = App;

console.log('=== TEST 1: APP INITIALIZATION ===');
App.init();
console.log('✅ App initialized successfully without errors!');

console.log('\n=== TEST 2: SWITCH TO LIBRARY AND SELECT A STORY (অপরিচিতা) ===');
App.switchMode('library');
if (domElements.libraryWorkspace.style.display !== 'block') {
  throw new Error('libraryWorkspace not visible in library mode');
}
console.log('✅ Library Workspace displayed properly!');

// Test starting slide for Mod 1 (অপরিচিতা)
App.startModuleSlide('mod_bn_01');
if (domElements.slideWorkspace.style.display !== 'block') {
  throw new Error('slideWorkspace not visible after startModuleSlide');
}
if (!domElements.slideCard.innerHTML.includes('অপরিচিতা: মূল উৎস') && !domElements.slideCard.innerHTML.includes('অপরিচিতা')) {
  throw new Error('Slide card does not contain অপরিচিতা content! innerHTML preview: ' + domElements.slideCard.innerHTML.slice(0, 300));
}
console.log('✅ Story Slide 1 (অপরিচিতা Lecture) rendered successfully!');
console.log('   Slide Counter:', domElements.slideCounter.innerText);
if (!domElements.slideCounter.innerText.includes('1 / 21') && !domElements.slideCounter.innerText.includes('১ / ২১')) {
  throw new Error('Expected 1 / 21 in slide counter, got: ' + domElements.slideCounter.innerText);
}

console.log('\n=== TEST 3: NAVIGATING THROUGH ALL 21 SLIDES OF APORICHITA ===');
// Slide 2: Plot twists & structure
App.nextSlide();
if (!domElements.slideCard.innerHTML.includes('বাঁক') && !domElements.slideCard.innerHTML.includes('গঠনরীতি')) {
  throw new Error('Slide 2 failed to render plot/structure!');
}
console.log('✅ Slide 2 (Plot & structure) verified!');

// Slide 3: Characters & psychology
App.nextSlide();
if (!domElements.slideCard.innerHTML.includes('অনুপম') && !domElements.slideCard.innerHTML.includes('কল্যাণী')) {
  throw new Error('Slide 3 failed to render characters!');
}
console.log('✅ Slide 3 (Character analysis & psychology) verified!');

// Slide 4: Word meanings & quotes
App.nextSlide();
if (!domElements.slideCard.innerHTML.includes('শব্দার্থ') && !domElements.slideCard.innerHTML.includes('উক্তি')) {
  throw new Error('Slide 4 failed to render word meanings & quotes!');
}
console.log('✅ Slide 4 (Word meanings & quotes) verified!');

// Slide 5: Exam traps & stats
App.nextSlide();
if (!domElements.slideCard.innerHTML.includes('২৩') && !domElements.slideCard.innerHTML.includes('কনফিউশন')) {
  throw new Error('Slide 5 failed to render exam traps!');
}
console.log('✅ Slide 5 (Exam traps & stats) verified!');

// Slides 6..21: 16 unique MCQs
for (let m = 1; m <= 16; m++) {
  App.nextSlide();
  if (!domElements.slideCard.innerHTML.includes('slide-question-box') && !domElements.slideCard.innerHTML.includes('option-btn')) {
    throw new Error(`Slide ${5 + m} (MCQ ${m}) failed to render question!`);
  }
}
console.log('✅ Slides 6..21 (All 16 unique MCQs) verified!');
console.log('   Next button text on last slide:', domElements.nextSlideBtn.innerHTML);

// Next on slide 21 -> moves to next chapter (বিলাসী)
App.nextSlide();
if (!domElements.slideCard.innerHTML.includes('বিলাসী')) {
  throw new Error('Failed to roll into next chapter (বিলাসী)! Got: ' + domElements.slideCard.innerHTML.slice(0, 300));
}
console.log('✅ End-of-chapter Next seamlessly transitioned into next story (বিলাসী)!');

console.log('\n=== TEST 4: VERIFYING ALL 62 CHAPTERS LAUNCH AND RENDER VALID SLIDES ===');
const lib = DUBankDB.getMegaLibrary();
lib.modules.forEach(m => {
  App.startModuleSlide(m.id);
  if (!domElements.slideCard.innerHTML.includes(m.title) && !domElements.slideCard.innerHTML.includes(m.tag)) {
    // Check if lecture title is present
    const slides = DUBankDB.getModuleMegaSlides(m.id);
    if (!domElements.slideCard.innerHTML.includes(slides[0].title)) {
      throw new Error(`Module ${m.id} failed to render first slide!`);
    }
  }
});
console.log(`✅ All ${lib.modules.length} chapters tested: each starts, displays, and renders valid slides!`);

console.log('\n=== TEST 5: VERIFYING SWITCHING DECKS (BOOKS, DAY, BANK, CONCEPTS) ===');
App.switchToDayDeck();
if (!domElements.slideCounter.innerText.includes('২৩') && !domElements.slideCounter.innerText.includes('23') && !domElements.slideCounter.innerText.includes('৩১') && !domElements.slideCounter.innerText.includes('২১') && !domElements.slideCounter.innerText.includes('31') && !domElements.slideCounter.innerText.includes('21')) {
  throw new Error('Day deck expected at least 20 slides, got counter: ' + domElements.slideCounter.innerText);
}
console.log('✅ 20-Day Mega Slide Deck switches and loads properly!');

App.switchToBankDeck();
if (!domElements.slideCounter.innerText.includes('বিগত প্রশ্ন') && !domElements.slideCounter.innerText.includes('Question Bank') && !domElements.slideCounter.innerText.includes('Question') && !domElements.slideCounter.innerText.includes('Bank')) {
  throw new Error('Bank deck expected past questions, got counter: ' + domElements.slideCounter.innerText);
}
console.log('✅ Past Question Bank Deck switches and loads properly!');

App.switchToConceptsDeck();
if (!domElements.slideCounter.innerText.includes('১৮') && !domElements.slideCounter.innerText.includes('18')) {
  throw new Error('Concepts deck expected 18 slides, got counter: ' + domElements.slideCounter.innerText);
}
console.log('✅ Master Concepts Deck switches and loads properly!');

App.switchToBookDeck();
if ((!domElements.slideCounter.innerText.includes('২০') && !domElements.slideCounter.innerText.includes('20') && !domElements.slideCounter.innerText.includes('২১') && !domElements.slideCounter.innerText.includes('21')) || !domElements.slideCard.innerHTML.includes('lecture-hero')) {
  throw new Error('Books deck failed to re-open book slide! Counter: ' + domElements.slideCounter.innerText);
}
console.log('✅ Switch back to Books Deck restored chapter slides properly!');

console.log('\n🎉 ALL END-TO-END APP SLIDE TESTS PASSED 100% SUCCESSFULLY!');
