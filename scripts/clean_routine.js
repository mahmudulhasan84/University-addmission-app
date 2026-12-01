const fs = require('fs');

const path = 'C:/Users/ASDI/.gemini/antigravity/scratch/du-admission-master/data/routine_data.js';
let content = fs.readFileSync(path, 'utf8');

// Replace titles
const cleanTitles = {
  1: "Day 1: অপরিচিতা • ধ্বনিতত্ত্ব • Noun & Determiners • প্রাচীন বাংলা ও জনপদ",
  2: "Day 2: বিলাসী • ণ-ত্ব ও ষ-ত্ব বিধান • Pronoun & Prepositions • প্রাচীন রাজবংশ",
  3: "Day 3: আমার পথ • সন্ধি ও বিচ্ছেদ • Verbs & Gerund • সুলতানি আমল ও বারো ভূঁইয়া",
  4: "Day 4: মানব-কল্যাণ • শব্দ ও পদ • Tenses & Prepositions • মোঘল আমল ও ব্রিটিশ শাসন",
  5: "Day 5: মাসি-পিসি • উপসর্গ ও অনুসর্গ • Subject-Verb Agreement • ভাষা আন্দোলন",
  6: "Day 6: বায়ান্নর দিনগুলো • সমাস পর্ব ১ • Subject-Verb Agreement Part 2 • ১৯৬৯ গণঅভ্যুত্থান",
  7: "Day 7: রেইনকোট • সমাস পর্ব ২ • Conditionals Master Matrix • মুক্তিযুদ্ধ ১৯৭১",
  8: "Day 8: সোনার তরী • প্রত্যয় সমগ্র • Subjunctive & Causative • মুজিবনগর সরকার ও সেক্টর",
  9: "Day 9: বিদ্রোহী • দ্বিরুক্ত শব্দ • Negative Inversion & Modifiers • ৭ জন বীরশ্রেষ্ঠ",
  10: "Day 10: প্রতিদান • বাক্য রূপান্তর • Voice & Narration • বাংলাদেশ সংবিধান",
  11: "Day 11: তাহারেই পড়ে মনে • বাচ্য পরিবর্তন • Clauses & Parallelism • সরকার ও সংসদ",
  12: "Day 12: আঠারো বছর বয়স • বিরাম চিহ্ন • Idioms & Phrases • অর্থনীতি ও মেগা প্রকল্প",
  13: "Day 13: ফেব্রুয়ারি ১৯৬৯ • প্রমিত বানান • Appropriate Prepositions • নদ-নদী ও সীমানা",
  14: "Day 14: আমি কিংবদন্তির কথা বলছি • প্রয়োগ-অপপ্রয়োগ • Confusing Words • জাতিসংঘ ও বিশ্ব",
  15: "Day 15: সিরাজউদ্দৌলা (অঙ্ক ১-২) • এককথায় প্রকাশ ও পরিভাষা • One Word Substitution • আন্তর্জাতিক সংস্থা",
  16: "Day 16: সিরাজউদ্দৌলা (অঙ্ক ৩-৪) • বাগধারা ও প্রবাদ • Figures of Speech • বিশ্ব সীমারেখা ও প্রণালী",
  17: "Day 17: লালসালু পর্ব ১ • সমার্থক শব্দ • Reading Comprehension • বিপ্লব ও বিশ্বযুদ্ধ",
  18: "Day 18: লালসালু সমাপ্তি • বিপরীত শব্দ • Synonyms & Antonyms • নোবেল ও বিশ্ব চুক্তি",
  19: "Day 19: বাংলা পূর্ণাঙ্গ রিভিশন • Special Traps & Rules • সাম্প্রতিক তথ্যকোষ ও মাইলফলক",
  20: "Day 20: ঢাবি ফাইনাল মেগা মডেল টেস্ট (DU Grand Final Model Test)"
};

// Evaluate ROUTINE_DATA in node
const routineModule = require(path);
const routine = routineModule.ROUTINE_DATA;

routine.forEach(d => {
  if (cleanTitles[d.day]) {
    d.title = cleanTitles[d.day];
  }
  // Remove slogan subtitles
  delete d.subtitle;
  // Remove Self-Paced Study duration
  delete d.duration;
});

const newContent = `// ==========================================================================
// 20-Day Study Routine Dataset (ROUTINE_DATA)
// Complete Syllabus + DU Admission Question Bank
// ==========================================================================

const ROUTINE_DATA = ${JSON.stringify(routine, null, 2)};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ROUTINE_DATA };
}
`;

fs.writeFileSync(path, newContent, 'utf8');
console.log('✅ Successfully updated and cleaned data/routine_data.js');
