const fs = require('fs');
const path = require('path');

const appPath = path.join(__dirname, '..', 'js', 'app.js');
let app = fs.readFileSync(appPath, 'utf8');

// Replace showToast icon default
app = app.replace('function showToast(message, icon = "ℹ️")', 'function showToast(message, icon = "")');

// Replace DOM.toggleExplainBtn
app = app.replace(/<span>📖 Lecture Notes<\/span>/g, '<span>Lecture Notes</span>');
app = app.replace(/<span>💡 Explanation<\/span>/g, '<span>Explanation</span>');
app = app.replace(/<span>💡 Hide Explanation<\/span>/g, '<span>Hide Explanation</span>');

// Replace slide chips
app = app.replace(/\$\{q\.badgeIcon \|\| '📖'\}\s*/g, '');
app = app.replace(/📌 মূল হাইলাইটস ও টেক্সটবুক তথ্য:/g, 'মূল হাইলাইটস ও টেক্সটবুক তথ্য:');
app = app.replace(/📐 ১০০% কমন গ্রামার ফর্মুলা চার্ট:/g, '১০০% কমন গ্রামার ফর্মুলা চার্ট:');
app = app.replace(/📊 ১০০% নিশ্চিত রিভিশন ফ্যাক্টস চার্ট:/g, '১০০% নিশ্চিত রিভিশন ফ্যাক্টস চার্ট:');
app = app.replace(/⚠️ ঢাকা বিশ্ববিদ্যালয় ভর্তি পরীক্ষার শীর্ষ ফাঁদ:/g, 'ঢাকা বিশ্ববিদ্যালয় ভর্তি পরীক্ষার শীর্ষ ফাঁদ:');
app = app.replace(/💡 শর্টকাট হ্যাক:/g, 'শর্টকাট হ্যাক:');
app = app.replace(/📅 \$\{q\.year\}/g, '${q.year}');
app = app.replace(/📚 \$\{q\.subjectBn \|\| 'ঢাবি প্রশ্ন'\}/g, "${q.subjectBn || 'ঢাবি প্রশ্ন'}");
app = app.replace(/<span>💡<\/span>\s*<span>সহজ ব্যাখ্যা ও মূল কারণ<\/span>/g, '<span>সহজ ব্যাখ্যা ও মূল কারণ</span>');
app = app.replace(/<span>⚠️<\/span>\s*<span>পার্থক্য, কনফিউশন ও শর্টকাট কৌশল<\/span>/g, '<span>পার্থক্য, কনফিউশন ও শর্টকাট কৌশল</span>');

// Replace pinned items types
app = app.replace(/typeBn: '📖 অধ্যায়'/g, "typeBn: 'অধ্যায়'");
app = app.replace(/typeBn: '🏛️ প্রশ্ন'/g, "typeBn: 'প্রশ্ন'");
app = app.replace(/typeBn: '🧠 রুলস'/g, "typeBn: 'রুলস'");
app = app.replace(/<div style="font-size: 24px; margin-bottom: 4px;">📌<\/div>/g, '');
app = app.replace(/Tap 📌 while studying/g, 'Tap Pin while studying');

// Active filter badge
app = app.replace(/<span>📅 Day \$\{dayNum\} Mega Slides<\/span>/g, '<span>Day ${dayNum} Mega Slides</span>');
app = app.replace(/<span>📚 \$\{topicName\}<\/span>/g, '<span>${topicName}</span>');
app = app.replace(/<span>🧠 মাস্টার কনসেপ্টস<\/span>/g, '<span>মাস্টার কনসেপ্টস</span>');
app = app.replace(/<span>📅 Day \$\{dayNum\} Practice<\/span>/g, '<span>Day ${dayNum} Practice</span>');

// Model test
app = app.replace(/state\.exam\.title = "📝 বাংলা স্পেশাল মডেল টেস্ট";/g, 'state.exam.title = "বাংলা স্পেশাল মডেল টেস্ট";');
app = app.replace(/state\.exam\.title = "📝 English Masterclass মডেল টেস্ট";/g, 'state.exam.title = "English Masterclass মডেল টেস্ট";');
app = app.replace(/state\.exam\.title = "📝 সাধারণ জ্ঞান স্পেশাল মডেল টেস্ট";/g, 'state.exam.title = "সাধারণ জ্ঞান স্পেশাল মডেল টেস্ট";');
app = app.replace(/state\.exam\.title = "📝 ঢাবি পূর্ণাঙ্গ মডেল টেস্ট";/g, 'state.exam.title = "ঢাবি পূর্ণাঙ্গ মডেল টেস্ট";');
app = app.replace(/timerElem\.innerText = `⏱️ /g, 'timerElem.innerText = `');
app = app.replace(/"📝 ঢাবি পূর্ণাঙ্গ মডেল টেস্ট"/g, '"ঢাবি পূর্ণাঙ্গ মডেল টেস্ট"');
app = app.replace(/<div class="exam-timer-box" id="examTimerDisplay">⏱️ /g, '<div class="exam-timer-box" id="examTimerDisplay">');
app = app.replace(/<span>⏱️<\/span> ঢাকা বিশ্ববিদ্যালয় মডেল টেস্ট হাব/g, 'ঢাকা বিশ্ববিদ্যালয় মডেল টেস্ট হাব');
app = app.replace(/📊 সম্পন্ন পরীক্ষা:/g, 'সম্পন্ন পরীক্ষা:');
app = app.replace(/<span>🚀 পূর্ণাঙ্গ টেস্ট শুরু করো/g, '<span>পূর্ণাঙ্গ টেস্ট শুরু করো');
app = app.replace(/<span>🚀 বাংলা টেস্ট শুরু করো/g, '<span>বাংলা টেস্ট শুরু করো');
app = app.replace(/<span>🚀 ইংরেজি টেস্ট শুরু করো/g, '<span>ইংরেজি টেস্ট শুরু করো');
app = app.replace(/<span>🚀 জিকে টেস্ট শুরু করো/g, '<span>জিকে টেস্ট শুরু করো');
app = app.replace(/📊 বিগত পরীক্ষার ফলাফল/g, 'বিগত পরীক্ষার ফলাফল');
app = app.replace(/🎉 পরীক্ষার ফলাফল/g, 'পরীক্ষার ফলাফল');

// Written modal
app = app.replace(/✍️ \$\{mod \? mod\.title : 'অধ্যায়'\}: লিখিত প্রশ্ন ও সমাধান/g, "${mod ? mod.title : 'অধ্যায়'}: লিখিত প্রশ্ন ও সমাধান");
app = app.replace(/<div style="font-size: 32px; margin-bottom: 8px;">📝<\/div>/g, '');
app = app.replace(/উত্তর দেখো 👁️/g, 'উত্তর দেখো');
app = app.replace(/উত্তর লুকাও 🙈/g, 'উত্তর লুকাও');

// Share template
app = app.replace(/🎓 ঢাবি/g, 'ঢাবি');
app = app.replace(/❓ /g, '');
app = app.replace(/✅ সঠিক উত্তর:/g, 'সঠিক উত্তর:');
app = app.replace(/💡 ব্যাখ্যা:/g, 'ব্যাখ্যা:');
app = app.replace(/⚠️ কনফিউশন হ্যাক:/g, 'কনফিউশন হ্যাক:');

// Theme toggle
app = app.replace(
  'DOM.themeToggle.innerHTML = (themeName === "dark" || themeName === "indigo" || themeName === "emerald") ? "☀️" : "🌙";',
  'DOM.themeToggle.innerHTML = (themeName === "dark" || themeName === "indigo" || themeName === "emerald") ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>` : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;'
);

// Server status
app = app.replace(/🟢 Server Connected/g, 'Server Connected');
app = app.replace(/🔄 Sync to Cloud/g, 'Sync to Cloud');
app = app.replace(/🔄 Connect & Sync/g, 'Connect & Sync');

// Strip all emojis from app.js using comprehensive emoji regex EXCEPT standard UI glyphs (✓, ✗, ➔, ←, →, ◀, ▶)
const fullEmojiRegex = /[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F1E6}-\u{1F1FF}\u{1FA00}-\u{1FAFF}\u{FE00}-\u{FE0F}\u{200D}\u{20E3}]/gu;

// Replace emojis from strings
app = app.replace(fullEmojiRegex, '');

fs.writeFileSync(appPath, app, 'utf8');
console.log('✅ app.js cleaned completely!');
