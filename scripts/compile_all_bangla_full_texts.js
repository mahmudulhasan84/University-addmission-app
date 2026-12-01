const fs = require('fs');
const path = require('path');

const { prosePart1 } = require('./data_prose_part1');
const { prosePart2 } = require('./data_prose_part2');
const { poetryPart1 } = require('./data_poetry_part1');
const { poetryPart2 } = require('./data_poetry_part2');
const { cotextData } = require('./data_cotext');
const { grammarData } = require('./data_grammar');

const BANGLA_FULL_TEXTS = {
  ...prosePart1,
  ...prosePart2,
  ...poetryPart1,
  ...poetryPart2,
  ...cotextData
};

const BANGLA_GRAMMAR_TEXTS = {
  ...grammarData
};

const fullLibrary = {
  ...BANGLA_FULL_TEXTS,
  ...BANGLA_GRAMMAR_TEXTS
};

console.log('Total Bangla Full Text Modules:', Object.keys(BANGLA_FULL_TEXTS).length);
console.log('Total Grammar Modules:', Object.keys(BANGLA_GRAMMAR_TEXTS).length);
console.log('Total Combined:', Object.keys(fullLibrary).length);

for (const [k, v] of Object.entries(fullLibrary)) {
  console.log(`${k} -> ${v.title} (${(v.pages||[]).length} pages, ${(v.glossary||[]).length} glossary)`);
}

const targetPath = path.join(__dirname, '..', 'data', 'bangla_full_texts.js');

const fileContent = `// ==========================================================================
// ঢাকা বিশ্ববিদ্যালয় ভর্তি পরীক্ষা: এইচএসসি বাংলা ১ম ও ২য় পত্রের মূল বইয়ের পূর্ণাঙ্গ পাঠ
// NCTB ২০২৬-২৭ সাহিত্যপাঠ ও সহপাঠ: হুবহু মূল গল্প, কবিতা, উপন্যাস, নাটক ও ব্যাকরণ
// ==========================================================================

const BANGLA_FULL_TEXTS = ${JSON.stringify(fullLibrary, null, 2)};

const BANGLA_GRAMMAR_TEXTS = ${JSON.stringify(BANGLA_GRAMMAR_TEXTS, null, 2)};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { BANGLA_FULL_TEXTS, BANGLA_GRAMMAR_TEXTS };
}
if (typeof window !== 'undefined') {
  window.BANGLA_FULL_TEXTS = BANGLA_FULL_TEXTS;
  window.BANGLA_GRAMMAR_TEXTS = BANGLA_GRAMMAR_TEXTS;
}
`;

fs.writeFileSync(targetPath, fileContent, 'utf8');
console.log('✅ Successfully compiled and saved data/bangla_full_texts.js with size:', fileContent.length);
