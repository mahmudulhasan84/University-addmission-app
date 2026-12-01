const fs = require('fs');
const path = require('path');

const appPath = 'C:/Users/ASDI/.gemini/antigravity/scratch/du-admission-master/js/app.js';
let content = fs.readFileSync(appPath, 'utf8');

// 1. Update renderDeckSubSelector for books deck
const oldSubSelectorTarget = `    } else if (state.currentDeckType === "books") {
      const lib = DUBankDB.getMegaLibrary();
      const currentMod = lib.modules.find(m => m.id === state.selectedDeckModule) || lib.modules[0];
      const selectedBookId = state.selectedDeckBookFilter || "all";

      const filteredModules = selectedBookId === "all"
        ? lib.modules
        : lib.modules.filter(m => m.bookId === selectedBookId);

      container.innerHTML = \`
        <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
          <span style="font-size: 12px; color: var(--text-muted); font-weight: 700;">📚 বই নির্বাচন:</span>
          <select class="deck-select-dropdown" style="max-width: 180px;" onchange="App.setDeckBookFilter(this.value)">
            <option value="all" \${selectedBookId === 'all' ? 'selected' : ''}>সকল বই (৫০টি অধ্যায়)</option>
            <option value="book_bangla" \${selectedBookId === 'book_bangla' ? 'selected' : ''}>🇧🇩 জয়কলি বাংলা বিচিত্রা (২২)</option>
            <option value="book_english" \${selectedBookId === 'book_english' ? 'selected' : ''}>🇬🇧 English Master (১৪)</option>
            <option value="book_gk" \${selectedBookId === 'book_gk' ? 'selected' : ''}>🌏 DU GK Master (১৪)</option>
          </select>`;

const newSubSelectorReplacement = `    } else if (state.currentDeckType === "books") {
      const lib = DUBankDB.getMegaLibrary();
      const currentMod = lib.modules.find(m => m.id === state.selectedDeckModule) || lib.modules[0];
      let selectedBookId = state.selectedDeckBookFilter || "all";

      // If active filter excludes currently selected module, auto-sync
      let filteredModules = selectedBookId === "all"
        ? lib.modules
        : lib.modules.filter(m => m.bookId === selectedBookId);

      if (state.selectedDeckModule && !filteredModules.some(m => m.id === state.selectedDeckModule)) {
        selectedBookId = currentMod.bookId;
        state.selectedDeckBookFilter = selectedBookId;
        filteredModules = lib.modules.filter(m => m.bookId === selectedBookId);
      }

      container.innerHTML = \`
        <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
          <span style="font-size: 12px; color: var(--text-muted); font-weight: 700;">📚 বই নির্বাচন:</span>
          <select class="deck-select-dropdown" style="max-width: 180px;" onchange="App.setDeckBookFilter(this.value)">
            <option value="all" \${selectedBookId === 'all' ? 'selected' : ''}>সকল বই (৬২টি অধ্যায়)</option>
            <option value="book_bangla" \${selectedBookId === 'book_bangla' ? 'selected' : ''}>🇧🇩 জয়কলি বাংলা বিচিত্রা (২২)</option>
            <option value="book_english" \${selectedBookId === 'book_english' ? 'selected' : ''}>🇬🇧 English Master (২০)</option>
            <option value="book_gk" \${selectedBookId === 'book_gk' ? 'selected' : ''}>🌏 DU GK Master (২০)</option>
          </select>`;

if (!content.includes(oldSubSelectorTarget)) {
  console.error('❌ Could not find oldSubSelectorTarget');
  process.exit(1);
}
content = content.replace(oldSubSelectorTarget, newSubSelectorReplacement);

// 2. Update prevModuleDeck and nextModuleDeck
const oldNavDeckTarget = `  function prevModuleDeck() {
    const lib = DUBankDB.getMegaLibrary();
    const bookId = state.selectedDeckBookFilter || "all";
    const filtered = bookId === "all" ? lib.modules : lib.modules.filter(m => m.bookId === bookId);
    const currIdx = filtered.findIndex(m => m.id === state.selectedDeckModule);
    if (currIdx > 0) {
      startModuleSlide(filtered[currIdx - 1].id);
    } else {
      showToast("এটি তালিকার প্রথম অধ্যায়!", "ℹ️");
    }
  }

  function nextModuleDeck() {
    const lib = DUBankDB.getMegaLibrary();
    const bookId = state.selectedDeckBookFilter || "all";
    const filtered = bookId === "all" ? lib.modules : lib.modules.filter(m => m.bookId === bookId);
    const currIdx = filtered.findIndex(m => m.id === state.selectedDeckModule);
    if (currIdx >= 0 && currIdx < filtered.length - 1) {
      startModuleSlide(filtered[currIdx + 1].id);
    } else {
      showToast("এটি তালিকার শেষ অধ্যায়!", "ℹ️");
    }
  }`;

const newNavDeckReplacement = `  function prevModuleDeck() {
    const lib = DUBankDB.getMegaLibrary();
    const bookId = state.selectedDeckBookFilter || "all";
    const filtered = bookId === "all" ? lib.modules : lib.modules.filter(m => m.bookId === bookId);
    let currIdx = filtered.findIndex(m => m.id === state.selectedDeckModule);
    if (currIdx === -1) {
      currIdx = lib.modules.findIndex(m => m.id === state.selectedDeckModule);
      if (currIdx > 0) {
        startModuleSlide(lib.modules[currIdx - 1].id);
        return;
      }
    }
    if (currIdx > 0) {
      startModuleSlide(filtered[currIdx - 1].id);
    } else {
      showToast("এটি তালিকার প্রথম অধ্যায়!", "ℹ️");
    }
  }

  function nextModuleDeck() {
    const lib = DUBankDB.getMegaLibrary();
    const bookId = state.selectedDeckBookFilter || "all";
    const filtered = bookId === "all" ? lib.modules : lib.modules.filter(m => m.bookId === bookId);
    let currIdx = filtered.findIndex(m => m.id === state.selectedDeckModule);
    if (currIdx === -1) {
      currIdx = lib.modules.findIndex(m => m.id === state.selectedDeckModule);
      if (currIdx >= 0 && currIdx < lib.modules.length - 1) {
        startModuleSlide(lib.modules[currIdx + 1].id);
        return;
      }
    }
    if (currIdx >= 0 && currIdx < filtered.length - 1) {
      startModuleSlide(filtered[currIdx + 1].id);
    } else {
      showToast("এটি তালিকার শেষ অধ্যায়!", "ℹ️");
    }
  }`;

if (!content.includes(oldNavDeckTarget)) {
  console.error('❌ Could not find oldNavDeckTarget');
  process.exit(1);
}
content = content.replace(oldNavDeckTarget, newNavDeckReplacement);

// 3. Update startModuleSlide to auto-sync book filter if needed
const oldStartModuleTarget = `  function startModuleSlide(moduleId) {
    SoundFX.playClick();
    const slides = DUBankDB.getModuleMegaSlides(moduleId);
    if (!slides || slides.length === 0) {
      showToast("মডিউল স্লাইড লোড করা যায়নি!", "⚠️");
      return;
    }
    state.currentQuestions = slides;
    state.currentIndex = 0;
    state.currentDeckType = "books";
    state.selectedDeckModule = moduleId;`;

const newStartModuleReplacement = `  function startModuleSlide(moduleId) {
    SoundFX.playClick();
    const slides = DUBankDB.getModuleMegaSlides(moduleId);
    if (!slides || slides.length === 0) {
      showToast("মডিউল স্লাইড লোড করা যায়নি!", "⚠️");
      return;
    }
    const lib = DUBankDB.getMegaLibrary();
    const mod = (lib.modules || []).find(m => m.id === moduleId);
    if (mod && mod.bookId && state.selectedDeckBookFilter && state.selectedDeckBookFilter !== "all" && state.selectedDeckBookFilter !== mod.bookId) {
      state.selectedDeckBookFilter = mod.bookId;
    }
    state.currentQuestions = slides;
    state.currentIndex = 0;
    state.currentDeckType = "books";
    state.selectedDeckModule = moduleId;`;

if (!content.includes(oldStartModuleTarget)) {
  console.error('❌ Could not find oldStartModuleTarget');
  process.exit(1);
}
content = content.replace(oldStartModuleTarget, newStartModuleReplacement);

// 4. Update toggleExplanation to avoid dead clicks on lecture slides
const oldToggleExplainTarget = `  function toggleExplanation() {
    const explainSec = document.getElementById("explanationSection");
    if (!explainSec) return;
    SoundFX.playClick();
    const isOpen = explainSec.classList.toggle("open");
    if (DOM.toggleExplainBtn) {
      DOM.toggleExplainBtn.innerHTML = isOpen ? \`<span>📖 ব্যাখ্যা সংবরণ</span>\` : \`<span>💡 ব্যাখ্যা দেখুন</span>\`;
    }
  }`;

const newToggleExplainReplacement = `  function toggleExplanation() {
    const q = state.currentQuestions[state.currentIndex];
    if (q && q.type === "lecture") {
      switchMode("library");
      showToast("বইয়ের পূর্ণাঙ্গ লাইব্রেরি নোটস খোলা হয়েছে!", "📚");
      return;
    }
    const explainSec = document.getElementById("explanationSection");
    if (!explainSec) return;
    SoundFX.playClick();
    const isOpen = explainSec.classList.toggle("open");
    if (DOM.toggleExplainBtn) {
      DOM.toggleExplainBtn.innerHTML = isOpen ? \`<span>📖 ব্যাখ্যা সংবরণ</span>\` : \`<span>💡 ব্যাখ্যা দেখুন</span>\`;
    }
  }`;

if (!content.includes(oldToggleExplainTarget)) {
  console.error('❌ Could not find oldToggleExplainTarget');
  process.exit(1);
}
content = content.replace(oldToggleExplainTarget, newToggleExplainReplacement);

// 5. Update renderRoutineSubjectPanel to support multi-day (days array) matching for all 3 subjects
content = content.replace(
  `const dayModules = (lib.modules || []).filter(m => m.day === day.day && m.bookId === 'book_bangla');`,
  `const dayModules = (lib.modules || []).filter(m => (m.day === day.day || (Array.isArray(m.days) && m.days.includes(day.day))) && m.bookId === 'book_bangla');`
);

content = content.replace(
  `const dayModules = (lib.modules || []).filter(m => m.day === day.day && m.bookId === 'book_english');`,
  `const dayModules = (lib.modules || []).filter(m => (m.day === day.day || (Array.isArray(m.days) && m.days.includes(day.day))) && m.bookId === 'book_english');`
);

content = content.replace(
  `const dayModules = (lib.modules || []).filter(m => m.day === day.day && m.bookId === 'book_gk');`,
  `const dayModules = (lib.modules || []).filter(m => (m.day === day.day || (Array.isArray(m.days) && m.days.includes(day.day))) && m.bookId === 'book_gk');`
);

// 6. Update renderLibraryView numbers & dropdowns
content = content.replace(
  `৫০টি অধ্যায়ের প্রত্যেকটি নিয়ে পূর্ণাঙ্গ মাল্টি-স্লাইড ডেক (তত্ত্ব, রুলস/চরিত্র, ট্র্যাপস ও প্র্যাকটিস এমসিকিউ) তৈরি করা হয়েছে।`,
  `৬২টি অধ্যায়ের প্রত্যেকটি নিয়ে পূর্ণাঙ্গ মাল্টি-স্লাইড ডেক (তত্ত্ব, রুলস/চরিত্র, ট্র্যাপস ও প্র্যাকটিস এমসিকিউ) তৈরি করা হয়েছে।`
);

content = content.replace(
  `<span class="tag-chip topic">৫০টি সম্পূর্ণ চ্যাপ্টার ডেক (৩৫০টি স্লাইড)</span>`,
  `<span class="tag-chip topic">৬২টি সম্পূর্ণ চ্যাপ্টার ডেক (৪৩৪টি স্লাইড)</span>`
);

content = content.replace(
  `<option value="all">সকল বই (৫০টি অধ্যায়)</option>
              <option value="book_bangla">🇧🇩 জয়কলি বাংলা বিচিত্রা (২২ অধ্যায়)</option>
              <option value="book_english">🇬🇧 English For Competitive Exam (১৪ অধ্যায়)</option>
              <option value="book_gk">🌏 DU GK Master (১৪ অধ্যায়)</option>`,
  `<option value="all">সকল বই (৬২টি অধ্যায়)</option>
              <option value="book_bangla">🇧🇩 জয়কলি বাংলা বিচিত্রা (২২ অধ্যায়)</option>
              <option value="book_english">🇬🇧 English For Competitive Exam (২০ অধ্যায়)</option>
              <option value="book_gk">🌏 DU GK Master (২০ অধ্যায়)</option>`
);

fs.writeFileSync(appPath, content, 'utf8');
console.log('✅ app.js successfully patched with improvements!');
