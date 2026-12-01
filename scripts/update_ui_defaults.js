const fs = require('fs');
const path = require('path');

const appPath = 'C:/Users/ASDI/.gemini/antigravity/scratch/du-admission-master/js/app.js';
let app = fs.readFileSync(appPath, 'utf8');

// 1. In renderRoutineView():
// Remove Self-Paced Study tag
app = app.replace(
  '<span class="tag-chip year">⏱️ Self-Paced Study</span>',
  ''
);

// Remove day-main-subtitle
app = app.replace(
  '<p class="day-main-subtitle">${currentDay.subtitle}</p>',
  '${currentDay.subtitle ? `<p class="day-main-subtitle">${currentDay.subtitle}</p>` : ""}'
);

// Standardize routine header
app = app.replace(
  '📅 20-Day Routine Roadmap',
  '📅 20-Day Study Routine'
);

app = app.replace(
  '${completedDaysCount} / ${routine.length} Days Read (${progressPct}%)',
  '${completedDaysCount} of ${routine.length} Days Completed (${progressPct}%)'
);

app = app.replace(
  "${d.day}${done ? ' [Read]' : ''}:",
  "${d.day}${done ? ' [Completed]' : ''}:"
);

app = app.replace(
  "${isCompleted ? 'Read ✅' : 'Mark as Read ⚪'}",
  "${isCompleted ? 'Completed ✅' : 'Mark as Complete ⚪'}"
);

// 2. In renderRoutineSubjectPanel():
// Bangla labels
app = app.replace(
  '<span>📚</span> আজকের নির্ধারিত পাঠ্যবই চ্যাপ্টার (${toBengaliNumber(dayModules.length)}টি অধ্যায়):',
  '<span>📚</span> Assigned Chapters (${dayModules.length} Chapters):'
);

app = app.replace(
  '${toBengaliNumber(m.slides ? m.slides.length : 7)}টি স্লাইড',
  '${m.slides ? m.slides.length : 7} Slides'
);

app = app.replace(
  '<h4>📌 আজকের মূল আলোচ্য বিষয় ও টেক্সটবুক হাইলাইটস:</h4>',
  '<h4>📌 Key Highlights & Concepts:</h4>'
);

app = app.replace(
  '<h4>⚠️ ঢাকা বিশ্ববিদ্যালয় ভর্তি পরীক্ষার শীর্ষ ফাঁদ ও কনফিউশন এড়ানোর উপায়:</h4>',
  '<h4>⚠️ DU Admission Traps & Avoidance Tips:</h4>'
);

app = app.replace(
  '<span>📖 আজকের বাংলা চ্যাপ্টার স্লাইড ডেকে পড়ো (${toBengaliNumber(dayModules.length)}টি অধ্যায়) →</span>',
  '<span>📖 Start Bangla Chapter Slides (${dayModules.length} Chapters) →</span>'
);

app = app.replace(
  '<span>📖 Day ${day.day} মেগা স্লাইড ডেকে পড়ো</span>',
  '<span>📖 Start Day ${day.day} Slides →</span>'
);

// English labels
app = app.replace(
  '<span>📚</span> আজকের নির্ধারিত English চ্যাপ্টার (${toBengaliNumber(dayModules.length)}টি অধ্যায়):',
  '<span>📚</span> Assigned Chapters (${dayModules.length} Chapters):'
);

app = app.replace(
  '<h4>📌 আজকের গ্রামার ও ভোকাবুলারি হাইলাইটস:</h4>',
  '<h4>📌 Grammar & Vocabulary Highlights:</h4>'
);

app = app.replace(
  '<h4 style="font-size: 15px; font-weight: 700; color: var(--text-primary); margin-bottom: 8px;">📐 ১০০% কমন গ্রামার ফর্মুলা চার্ট:</h4>',
  '<h4 style="font-size: 15px; font-weight: 700; color: var(--text-primary); margin-bottom: 8px;">📐 High-Yield Grammar Formulas Chart:</h4>'
);

app = app.replace(
  '<span>📖 আজকের English চ্যাপ্টার স্লাইড ডেকে পড়ো (${toBengaliNumber(dayModules.length)}টি অধ্যায়) →</span>',
  '<span>📖 Start English Chapter Slides (${dayModules.length} Chapters) →</span>'
);

// GK labels
app = app.replace(
  '<span>📚</span> আজকের নির্ধারিত সাধারণ জ্ঞান চ্যাপ্টার (${toBengaliNumber(dayModules.length)}টি অধ্যায়):',
  '<span>📚</span> Assigned Chapters (${dayModules.length} Chapters):'
);

app = app.replace(
  '<h4>📌 আজকের ঐতিহাসিক ও আন্তর্জাতিক হাইলাইটস:</h4>',
  '<h4>📌 GK Highlights & Chronology:</h4>'
);

app = app.replace(
  '<h4 style="font-size: 15px; font-weight: 700; color: var(--text-primary); margin-bottom: 8px;">📊 ১০০% নিশ্চিত রিভিশন ফ্যাক্টস চার্ট:</h4>',
  '<h4 style="font-size: 15px; font-weight: 700; color: var(--text-primary); margin-bottom: 8px;">📊 Rapid Revision Facts Chart:</h4>'
);

app = app.replace(
  '<span>📖 আজকের সাধারণ জ্ঞান চ্যাপ্টার স্লাইড ডেকে পড়ো (${toBengaliNumber(dayModules.length)}টি অধ্যায়) →</span>',
  '<span>📖 Start GK Chapter Slides (${dayModules.length} Chapters) →</span>'
);

// Practice tab labels
app = app.replace(
  '<h3 style="font-size: 18px; color: var(--text-primary); margin-bottom: 6px;">দিন ${toBengaliNumber(day.day)}-এর জন্য নির্ধারিত প্রশ্নব্যাংক ড্রিল</h3>',
  '<h3 style="font-size: 18px; color: var(--text-primary); margin-bottom: 6px;">Day ${day.day} Practice Questions (${dayQuestions.length})</h3>'
);

app = app.replace(
  `আজকের পড়া বিষয়গুলোর ওপর ভিত্তি করে বিগত ১৭ বছরের ঢাকা বিশ্ববিদ্যালয়ের প্রশ্নব্যাংক থেকে বাছাইকৃত \${toBengaliNumber(dayQuestions.length)}টি প্রশ্ন সাজানো হয়েছে।`,
  `Selected \${dayQuestions.length} practice questions from DU question bank covering today's topics.`
);

app = app.replace(
  '<span>🚀 ইন্টারঅ্যাক্টিভ স্লাইড স্টাডি শুরু করো (${toBengaliNumber(dayQuestions.length)}টি প্রশ্ন)</span>',
  '<span>🚀 Launch Practice Slides (${dayQuestions.length} Questions)</span>'
);

app = app.replace(
  'সঠিক উত্তর: অপশন ${[\'A\',\'B\',\'C\',\'D\'][q.answer]}',
  'Correct: Option ${[\'A\',\'B\',\'C\',\'D\'][q.answer]}'
);

// 3. In Library View:
app = app.replace(
  '<span>বাংলা (Bangla)</span>',
  '<span>Bangla</span>'
);

app = app.replace(
  '<span>ইংলিশ (English)</span>',
  '<span>English</span>'
);

app = app.replace(
  '<span>জিকে (GK)</span>',
  '<span>General Knowledge</span>'
);

app = app.replace(
  '<span>Full Book Story (মূল বইয়ের পাঠ)</span>',
  '<span>Full Book Story</span>'
);

app = app.replace(
  '<span>Admission Slides (সারমর্ম ও লেকচার)</span>',
  '<span>Summary Slides</span>'
);

app = app.replace(
  '<span>পাঠ পরিচিতি ও মূল উৎস পটভূমি</span>',
  '<span>Context & Source</span>'
);

fs.writeFileSync(appPath, app, 'utf8');
console.log('✅ Updated js/app.js successfully');
