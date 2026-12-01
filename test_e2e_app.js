const fs = require('fs');
const path = require('path');

const srcDir = __dirname;

// Load all datasets
global.ROUTINE_DATA = require(path.join(srcDir, 'data', 'routine_data.js')).ROUTINE_DATA;
global.MEGA_BOOK_LIBRARY = require(path.join(srcDir, 'data', 'mega_book_library.js')).MEGA_BOOK_LIBRARY;
global.BANGLA_FULL_TEXTS = require(path.join(srcDir, 'data', 'bangla_full_texts.js')).BANGLA_FULL_TEXTS;
global.MASTER_CONCEPT_SLIDES = require(path.join(srcDir, 'data', 'master_slides.js')).MASTER_CONCEPT_SLIDES;
global.QUESTIONS_2020_2025 = require(path.join(srcDir, 'data', 'questions_2020_2025.js')).QUESTIONS_2020_2025;
global.QUESTIONS_2015_2019 = require(path.join(srcDir, 'data', 'questions_2015_2019.js')).QUESTIONS_2015_2019;
global.QUESTIONS_2008_2014 = require(path.join(srcDir, 'data', 'questions_2008_2014.js')).QUESTIONS_2008_2014;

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
if (!domElements.slideCounter.innerText.includes('1 / 7') && !domElements.slideCounter.innerText.includes('১ / ৭')) {
  throw new Error('Expected 1 / 7 in slide counter, got: ' + domElements.slideCounter.innerText);
}

console.log('\n=== TEST 3: NAVIGATING THROUGH ALL 7 SLIDES OF APORICHITA ===');
// Slide 2: Character analysis
App.nextSlide();
if (!domElements.slideCard.innerHTML.includes('অনুপম') && !domElements.slideCard.innerHTML.includes('কল্যাণী')) {
  throw new Error('Slide 2 failed to render characters!');
}
console.log('✅ Slide 2 (Character analysis) verified!');

// Slide 3: Traps
App.nextSlide();
if (!domElements.slideCard.innerHTML.includes('ফাঁদ') && !domElements.slideCard.innerHTML.includes('কনফিউশন')) {
  throw new Error('Slide 3 failed to render traps!');
}
console.log('✅ Slide 3 (Traps and confusion) verified!');

// Slide 4: DU repeated lines
App.nextSlide();
if (!domElements.slideCard.innerHTML.includes('বিগত') && !domElements.slideCard.innerHTML.includes('তথ্য')) {
  throw new Error('Slide 4 failed to render DU repeated lines!');
}
console.log('✅ Slide 4 (DU repeated lines) verified!');

// Slide 5: MCQ 1
App.nextSlide();
if (!domElements.slideCard.innerHTML.includes('খাঁটি সোনা বটে')) {
  throw new Error('Slide 5 MCQ 1 failed to render question!');
}
console.log('✅ Slide 5 (MCQ 1) verified!');

// Slide 6: MCQ 2
App.nextSlide();
if (!domElements.slideCard.innerHTML.includes('ভাগ্যদেবতার প্রধান এজেন্ট')) {
  throw new Error('Slide 6 MCQ 2 failed to render question!');
}
console.log('✅ Slide 6 (MCQ 2) verified!');

// Slide 7: MCQ 3
App.nextSlide();
if (!domElements.slideCard.innerHTML.includes('না, আমরা নামিব না')) {
  throw new Error('Slide 7 MCQ 3 failed to render question!');
}
console.log('✅ Slide 7 (MCQ 3) verified!');
console.log('   Next button text on last slide:', domElements.nextSlideBtn.innerHTML);

// Next on slide 7 -> moves to next chapter (বিলাসী)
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
if ((!domElements.slideCounter.innerText.includes('৭') && !domElements.slideCounter.innerText.includes('7')) || !domElements.slideCard.innerHTML.includes('lecture-hero')) {
  throw new Error('Books deck failed to re-open book slide! Counter: ' + domElements.slideCounter.innerText);
}
console.log('✅ Switch back to Books Deck restored chapter slides properly!');

console.log('\n🎉 ALL END-TO-END APP SLIDE TESTS PASSED 100% SUCCESSFULLY!');
