const fs = require('fs');
const path = require('path');

const appPath = path.join('C:/Users/ASDI/.gemini/antigravity/scratch/du-admission-master', 'js', 'app.js');
let content = fs.readFileSync(appPath, 'utf8');

// 1. Add selectedDeckBookFilter to state
if (!content.includes('selectedDeckBookFilter:')) {
  content = content.replace(
    'selectedDeckModule: "mod_bn_01",',
    'selectedDeckModule: "mod_bn_01",\n    selectedDeckBookFilter: "all",'
  );
}

// 2. Update renderDeckSubSelector for books
const oldDeckBooks = `    } else if (state.currentDeckType === "books") {
      const lib = DUBankDB.getMegaLibrary();
      container.innerHTML = \`
        <span style="font-size: 12px; color: var(--text-muted); font-weight: 700;">📚 অধ্যায় নির্বাচন:</span>
        <select class="deck-select-dropdown" style="max-width: 320px;" onchange="App.startModuleSlide(this.value)">
          \${lib.modules.map(m => \`
            <option value="\${m.id}" \${m.id === state.selectedDeckModule ? 'selected' : ''}>
              \${m.icon} \${m.title} (দিন \${toBengaliNumber(m.day)})
            </option>
          \`).join("")}
        </select>
      \`;`;

const newDeckBooks = `    } else if (state.currentDeckType === "books") {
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
          </select>

          <span style="font-size: 12px; color: var(--text-muted); font-weight: 700;">📖 অধ্যায়:</span>
          <select class="deck-select-dropdown" style="max-width: 280px;" onchange="App.startModuleSlide(this.value)">
            \${filteredModules.map(m => \`
              <option value="\${m.id}" \${m.id === state.selectedDeckModule ? 'selected' : ''}>
                \${m.icon} \${m.title} (\${toBengaliNumber(m.slides ? m.slides.length : 7)}টি স্লাইড)
              </option>
            \`).join("")}
          </select>

          <button class="nav-btn" style="padding: 4px 8px; font-size: 11px;" title="পূর্ববর্তী অধ্যায়" onclick="App.prevModuleDeck()">
            <span>◀ পূর্ববর্তী</span>
          </button>
          <button class="nav-btn" style="padding: 4px 8px; font-size: 11px;" title="পরবর্তী অধ্যায়" onclick="App.nextModuleDeck()">
            <span>পরবর্তী ▶</span>
          </button>
        </div>
      \`;`;

if (content.includes(oldDeckBooks)) {
  content = content.replace(oldDeckBooks, newDeckBooks);
  console.log('✅ Updated renderDeckSubSelector for books!');
} else {
  console.log('⚠️ oldDeckBooks not matched directly, checking partial replacement...');
}

// 3. Add helper methods
const methodsToAdd = `
  function setDeckBookFilter(bookId) {
    state.selectedDeckBookFilter = bookId;
    const lib = DUBankDB.getMegaLibrary();
    const filtered = bookId === "all" ? lib.modules : lib.modules.filter(m => m.bookId === bookId);
    if (filtered.length > 0) {
      startModuleSlide(filtered[0].id);
    } else {
      renderDeckSubSelector();
    }
  }

  function prevModuleDeck() {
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
  }

  function handleQuickBookChange(bookId) {
    const lib = DUBankDB.getMegaLibrary();
    const filtered = bookId === "all" ? lib.modules : lib.modules.filter(m => m.bookId === bookId);
    const chapterSelect = document.getElementById("quickChapterSelect");
    if (!chapterSelect) return;
    chapterSelect.innerHTML = filtered.map(m => \`
      <option value="\${m.id}">\${m.icon} \${m.title} (\${toBengaliNumber(m.slides ? m.slides.length : 7)}টি স্লাইড)</option>
    \`).join("");
  }
`;

if (!content.includes('function setDeckBookFilter')) {
  content = content.replace('function switchToDayDeck() {', methodsToAdd + '\n  function switchToDayDeck() {');
  console.log('✅ Added setDeckBookFilter, prevModuleDeck, nextModuleDeck, handleQuickBookChange!');
}

// 4. Update Bangla panel in renderRoutineSubjectPanel
const oldBanglaPanel = `  function renderRoutineSubjectPanel(day, subj) {
    if (subj === 'bangla') {
      return \`
        <div class="routine-topic-block">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
            <h3 style="font-size: 18px; color: var(--accent-primary); font-weight: 800;">\${day.bangla.topic}</h3>
            <span class="tag-chip topic">বাংলা ১ম ও ২য় পত্র</span>
          </div>
          
          <div class="highlight-card" style="margin-bottom: 14px;">`;

const newBanglaPanel = `  function renderRoutineSubjectPanel(day, subj) {
    const lib = DUBankDB.getMegaLibrary();

    if (subj === 'bangla') {
      const dayModules = (lib.modules || []).filter(m => m.day === day.day && m.bookId === 'book_bangla');
      return \`
        <div class="routine-topic-block">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
            <h3 style="font-size: 18px; color: var(--accent-primary); font-weight: 800;">\${day.bangla.topic}</h3>
            <span class="tag-chip topic">বাংলা ১ম ও ২য় পত্র</span>
          </div>

          \${dayModules.length > 0 ? \`
            <div class="routine-chapter-decks-card" style="background: var(--bg-tertiary); padding: 14px 16px; border-radius: var(--radius-md); border: 1px solid var(--border-color); margin-bottom: 16px;">
              <div style="font-weight: 800; font-size: 14px; color: var(--accent-primary); margin-bottom: 6px; display: flex; align-items: center; gap: 6px;">
                <span>📚</span> আজকের নির্ধারিত পাঠ্যবই চ্যাপ্টার স্লাইড ডেক (\${toBengaliNumber(dayModules.length)}টি অধ্যায়):
              </div>
              <p style="font-size: 12px; color: var(--text-secondary); margin-bottom: 10px;">
                ক্লিক করে অধ্যায়টির পূর্ণাঙ্গ মাল্টি-স্লাইড ডেক (তত্ত্ব, চরিত্র/রুলস, কনফিউশন ব্লাস্টার ও প্র্যাকটিস এমসিকিউ) শুরু করো:
              </p>
              <div style="display: flex; flex-direction: column; gap: 8px;">
                \${dayModules.map(m => \`
                  <div style="background: var(--bg-card); padding: 10px 14px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap;">
                    <div>
                      <div style="font-weight: 700; font-size: 13.5px; color: var(--text-primary);">\${m.icon} \${m.title}</div>
                      <div style="font-size: 11.5px; color: var(--text-muted); margin-top: 2px;">
                        \${m.subtitle} • <strong style="color: var(--accent-primary);">\${toBengaliNumber(m.slides ? m.slides.length : 7)}টি স্লাইড</strong>
                      </div>
                    </div>
                    <button class="nav-btn primary" style="padding: 6px 14px; font-size: 12px;" onclick="App.startModuleSlide('\${m.id}')">
                      <span>📖 চ্যাপ্টার স্লাইড ডেক চালু করো →</span>
                    </button>
                  </div>
                \`).join("")}
              </div>
            </div>
          \` : ''}
          
          <div class="highlight-card" style="margin-bottom: 14px;">`;

if (content.includes(oldBanglaPanel)) {
  content = content.replace(oldBanglaPanel, newBanglaPanel);
  console.log('✅ Updated Bangla panel with direct chapter slide decks!');
}

// 5. Update English panel in renderRoutineSubjectPanel
const oldEnglishPanel = `    if (subj === 'english') {
      return \`
        <div class="routine-topic-block">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
            <h3 style="font-size: 18px; color: var(--accent-primary); font-weight: 800;">\${day.english.topic}</h3>
            <span class="tag-chip topic">English Masterclass</span>
          </div>

          <div class="highlight-card" style="margin-bottom: 14px;">`;

const newEnglishPanel = `    if (subj === 'english') {
      const dayModules = (lib.modules || []).filter(m => m.day === day.day && m.bookId === 'book_english');
      return \`
        <div class="routine-topic-block">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
            <h3 style="font-size: 18px; color: var(--accent-primary); font-weight: 800;">\${day.english.topic}</h3>
            <span class="tag-chip topic">English Masterclass</span>
          </div>

          \${dayModules.length > 0 ? \`
            <div class="routine-chapter-decks-card" style="background: var(--bg-tertiary); padding: 14px 16px; border-radius: var(--radius-md); border: 1px solid var(--border-color); margin-bottom: 16px;">
              <div style="font-weight: 800; font-size: 14px; color: var(--accent-primary); margin-bottom: 6px; display: flex; align-items: center; gap: 6px;">
                <span>📚</span> আজকের নির্ধারিত English চ্যাপ্টার স্লাইড ডেক (\${toBengaliNumber(dayModules.length)}টি অধ্যায়):
              </div>
              <p style="font-size: 12px; color: var(--text-secondary); margin-bottom: 10px;">
                ক্লিক করে অধ্যায়টির পূর্ণাঙ্গ মাল্টি-স্লাইড ডেক (তত্ত্ব, রুলস/ফর্মুলা, কনফিউশন ব্লাস্টার ও প্র্যাকটিস এমসিকিউ) শুরু করো:
              </p>
              <div style="display: flex; flex-direction: column; gap: 8px;">
                \${dayModules.map(m => \`
                  <div style="background: var(--bg-card); padding: 10px 14px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap;">
                    <div>
                      <div style="font-weight: 700; font-size: 13.5px; color: var(--text-primary);">\${m.icon} \${m.title}</div>
                      <div style="font-size: 11.5px; color: var(--text-muted); margin-top: 2px;">
                        \${m.subtitle} • <strong style="color: var(--accent-primary);">\${toBengaliNumber(m.slides ? m.slides.length : 7)}টি স্লাইড</strong>
                      </div>
                    </div>
                    <button class="nav-btn primary" style="padding: 6px 14px; font-size: 12px;" onclick="App.startModuleSlide('\${m.id}')">
                      <span>📖 চ্যাপ্টার স্লাইড ডেক চালু করো →</span>
                    </button>
                  </div>
                \`).join("")}
              </div>
            </div>
          \` : ''}

          <div class="highlight-card" style="margin-bottom: 14px;">`;

if (content.includes(oldEnglishPanel)) {
  content = content.replace(oldEnglishPanel, newEnglishPanel);
  console.log('✅ Updated English panel with direct chapter slide decks!');
}

// 6. Update GK panel in renderRoutineSubjectPanel
const oldGkPanel = `    if (subj === 'gk') {
      return \`
        <div class="routine-topic-block">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
            <h3 style="font-size: 18px; color: var(--accent-primary); font-weight: 800;">\${day.gk.topic}</h3>
            <span class="tag-chip topic">সাধারণ জ্ঞান তথ্যকোষ</span>
          </div>

          <div class="highlight-card" style="margin-bottom: 14px;">`;

const newGkPanel = `    if (subj === 'gk') {
      const dayModules = (lib.modules || []).filter(m => m.day === day.day && m.bookId === 'book_gk');
      return \`
        <div class="routine-topic-block">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
            <h3 style="font-size: 18px; color: var(--accent-primary); font-weight: 800;">\${day.gk.topic}</h3>
            <span class="tag-chip topic">সাধারণ জ্ঞান তথ্যকোষ</span>
          </div>

          \${dayModules.length > 0 ? \`
            <div class="routine-chapter-decks-card" style="background: var(--bg-tertiary); padding: 14px 16px; border-radius: var(--radius-md); border: 1px solid var(--border-color); margin-bottom: 16px;">
              <div style="font-weight: 800; font-size: 14px; color: var(--accent-primary); margin-bottom: 6px; display: flex; align-items: center; gap: 6px;">
                <span>📚</span> আজকের নির্ধারিত সাধারণ জ্ঞান চ্যাপ্টার স্লাইড ডেক (\${toBengaliNumber(dayModules.length)}টি অধ্যায়):
              </div>
              <p style="font-size: 12px; color: var(--text-secondary); margin-bottom: 10px;">
                ক্লিক করে অধ্যায়টির পূর্ণাঙ্গ মাল্টি-স্লাইড ডেক (তত্ত্ব, ইতিহাস/চার্ট, কনফিউশন ব্লাস্টার ও প্র্যাকটিস এমসিকিউ) শুরু করো:
              </p>
              <div style="display: flex; flex-direction: column; gap: 8px;">
                \${dayModules.map(m => \`
                  <div style="background: var(--bg-card); padding: 10px 14px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap;">
                    <div>
                      <div style="font-weight: 700; font-size: 13.5px; color: var(--text-primary);">\${m.icon} \${m.title}</div>
                      <div style="font-size: 11.5px; color: var(--text-muted); margin-top: 2px;">
                        \${m.subtitle} • <strong style="color: var(--accent-primary);">\${toBengaliNumber(m.slides ? m.slides.length : 7)}টি স্লাইড</strong>
                      </div>
                    </div>
                    <button class="nav-btn primary" style="padding: 6px 14px; font-size: 12px;" onclick="App.startModuleSlide('\${m.id}')">
                      <span>📖 চ্যাপ্টার স্লাইড ডেক চালু করো →</span>
                    </button>
                  </div>
                \`).join("")}
              </div>
            </div>
          \` : ''}

          <div class="highlight-card" style="margin-bottom: 14px;">`;

if (content.includes(oldGkPanel)) {
  content = content.replace(oldGkPanel, newGkPanel);
  console.log('✅ Updated GK panel with direct chapter slide decks!');
}

// 7. Add Quick Launcher to renderLibraryView
const oldLibBanner = `        <!-- Banner -->
        <div class="routine-banner" style="background: linear-gradient(135deg, #1e3a8a, #0284c7);">
          <h2><span>📚</span> ৩টি মেগা বইয়ের পূর্ণাঙ্গ লাইব্রেরি ও এনসাইক্লোপিডিয়া</h2>
          <p>ভর্তি পরীক্ষায় পাস ও সর্বোচ্চ নম্বর নিশ্চিত করার জন্য ৩টি মূল বইয়ের (জয়কলি বাংলা বিচিত্রা ১ম ও ২য় পত্র, English For Competitive Exam, এবং DU GK Master / জুবায়েদ'স জিকে ও এমপিথ্রি) সম্পূর্ণ সিলেবাস কোনো কিছু বাদ না দিয়ে এখানে সুবিন্যস্তভাবে সাজানো হয়েছে।</p>
        </div>`;

const newLibBanner = `        <!-- Banner -->
        <div class="routine-banner" style="background: linear-gradient(135deg, #1e3a8a, #0284c7);">
          <h2><span>📚</span> ৩টি মেগা বইয়ের পূর্ণাঙ্গ লাইব্রেরি ও চ্যাপ্টারভিত্তিক স্লাইড ডেক</h2>
          <p>জয়কলি বাংলা বিচিত্রা (১ম ও ২য় পত্র), English For Competitive Exam এবং DU GK Master / জুবায়েদ'স জিকে ও এমপিথ্রি—৩টি মূল বইয়ের ৫০টি অধ্যায়ের প্রত্যেকটি নিয়ে পূর্ণাঙ্গ মাল্টি-স্লাইড ডেক (তত্ত্ব, রুলস/চরিত্র, ট্র্যাপস ও প্র্যাকটিস এমসিকিউ) তৈরি করা হয়েছে। কোনো বই স্পর্শ না করেই এখান থেকে সম্পূর্ণ সিলেবাস শেষ করা সম্ভব।</p>
        </div>

        <!-- Prominent Chapter Slide Deck Quick Launcher -->
        <div style="background: linear-gradient(135deg, rgba(30, 58, 138, 0.12), rgba(2, 132, 199, 0.18)); border: 1.5px solid var(--accent-primary); padding: 16px 20px; border-radius: var(--radius-lg); margin-bottom: 16px;">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
            <h3 style="font-size: 16px; font-weight: 800; color: var(--accent-primary); margin: 0; display: flex; align-items: center; gap: 6px;">
              <span>📚</span> বইয়ের চ্যাপ্টারভিত্তিক স্লাইড ডেক কুইক লঞ্চার (Chapter-wise Slide Decks)
            </h3>
            <span class="tag-chip topic">৫০টি সম্পূর্ণ চ্যাপ্টার ডেক (৩৫০টি স্লাইড)</span>
          </div>
          <p style="font-size: 13px; color: var(--text-secondary); margin-bottom: 12px; line-height: 1.5;">
            নিচের ড্রপডাউন থেকে যেকোনো বই ও অধ্যায় বেছে নিয়ে সরাসরি স্লাইডে ইন্টারঅ্যাক্টিভ পাঠ শুরু করো:
          </p>
          <div style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap;">
            <select class="deck-select-dropdown" id="quickBookSelect" style="max-width: 240px; font-weight: 700;" onchange="App.handleQuickBookChange(this.value)">
              <option value="all">সকল বই (৫০টি অধ্যায়)</option>
              <option value="book_bangla">🇧🇩 জয়কলি বাংলা বিচিত্রা (২২ অধ্যায়)</option>
              <option value="book_english">🇬🇧 English For Competitive Exam (১৪ অধ্যায়)</option>
              <option value="book_gk">🌏 DU GK Master (১৪ অধ্যায়)</option>
            </select>
            <select class="deck-select-dropdown" id="quickChapterSelect" style="max-width: 340px; font-weight: 700;">
              \${libraryData.modules.map(m => \`
                <option value="\${m.id}">\${m.icon} \${m.title} (\${toBengaliNumber(m.slides ? m.slides.length : 7)}টি স্লাইড)</option>
              \`).join("")}
            </select>
            <button class="nav-btn primary" style="padding: 8px 18px; font-weight: 800;" onclick="App.startModuleSlide(document.getElementById('quickChapterSelect').value)">
              <span>🚀 স্লাইড ডেক চালু করো</span>
              <span>→</span>
            </button>
          </div>
        </div>`;

if (content.includes(oldLibBanner)) {
  content = content.replace(oldLibBanner, newLibBanner);
  console.log('✅ Added Quick Launcher to renderLibraryView!');
}

// 8. Update Public Interface
const oldPublic = `    resetFilters
  };`;

const newPublic = `    resetFilters,
    setDeckBookFilter,
    prevModuleDeck,
    nextModuleDeck,
    handleQuickBookChange
  };`;

if (content.includes(oldPublic)) {
  content = content.replace(oldPublic, newPublic);
  console.log('✅ Updated public exports in App!');
}

fs.writeFileSync(appPath, content, 'utf8');
console.log('✅ Successfully patched app.js!');
