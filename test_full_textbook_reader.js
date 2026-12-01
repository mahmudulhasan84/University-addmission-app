// ==========================================================================
// Deep Verification Test Suite for NCTB Full Textbook Reader & Slides
// ==========================================================================

const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log("==========================================================================");
console.log("📚 STARTING FULL TEXTBOOK & SLIDE-READER DEEP VERIFICATION");
console.log("==========================================================================");

// Load BANGLA_FULL_TEXTS & MEGA_BOOK_LIBRARY
const { BANGLA_FULL_TEXTS } = require('./data/bangla_full_texts.js');
const { MEGA_BOOK_LIBRARY } = require('./data/mega_book_library.js');

assert(BANGLA_FULL_TEXTS, "BANGLA_FULL_TEXTS must be defined on window!");
assert(MEGA_BOOK_LIBRARY, "MEGA_BOOK_LIBRARY must be defined on window!");

const banglaBook = MEGA_BOOK_LIBRARY.books.find(b => b.id === 'book_bangla');
assert(banglaBook, "Bangla book must exist in library!");

console.log(`\n=== 1. VERIFYING ALL 34 MODULES PRESENT IN BANGLA_FULL_TEXTS ===`);
console.log(`Total modules found in BANGLA_FULL_TEXTS: ${Object.keys(BANGLA_FULL_TEXTS).length}`);

assert.strictEqual(Object.keys(BANGLA_FULL_TEXTS).length, 34, "Expected exactly 34 modules in BANGLA_FULL_TEXTS");

// Verify 12 Prose (mod_bn_01 to mod_bn_12)
const expectedProse = [
  { id: "mod_bn_01", author: "রবীন্দ্রনাথ ঠাকুর" },
  { id: "mod_bn_02", author: "শরৎচন্দ্র চট্টোপাধ্যায়" },
  { id: "mod_bn_03", author: "বঙ্কিমচন্দ্র চট্টোপাধ্যায়" },
  { id: "mod_bn_04", author: "প্রমথ চৌধুরী" },
  { id: "mod_bn_05", author: "মানিক বন্দ্যোপাধ্যায়" },
  { id: "mod_bn_06", author: "রোকেয়া সাখাওয়াত হোসেন" },
  { id: "mod_bn_07", author: "আখতারুজ্জামান ইলিয়াস" },
  { id: "mod_bn_08", author: "কাজী নজরুল ইসলাম" },
  { id: "mod_bn_09", author: "মোতাহের হোসেন চৌধুরী" },
  { id: "mod_bn_10", author: "সৈয়দ মুজতবা আলী" },
  { id: "mod_bn_11", author: "শওকত আলী" },
  { id: "mod_bn_12", author: "গী দ্য মোপাসাঁ" }
];

console.log(`\n=== 2. VERIFYING 12 UNABRIDGED PROSE (গদ্য) ===`);
for (const prose of expectedProse) {
  const mod = BANGLA_FULL_TEXTS[prose.id];
  assert(mod, `Module ${prose.id} must exist in BANGLA_FULL_TEXTS`);
  assert(mod.title && mod.title.length > 2, `Title missing for ${prose.id}`);
  assert(mod.author.includes(prose.author) || prose.author.includes(mod.author), `Author mismatch for ${prose.id}: ${mod.author}`);
  assert(mod.authorIntro && mod.authorIntro.length > 50, `Author intro missing or too short for ${prose.id}`);
  assert(mod.context && mod.context.length > 50, `Context missing or too short for ${prose.id}`);
  assert(Array.isArray(mod.glossary) && mod.glossary.length >= 3, `Glossary missing or too small for ${prose.id}`);
  assert(Array.isArray(mod.pages) && mod.pages.length >= 3, `Pages missing or too few for ${prose.id} (found ${mod.pages ? mod.pages.length : 0})`);
  
  let totalLength = mod.pages.reduce((acc, p) => acc + p.content.length, 0);
  console.log(`  ✅ [PROSE] ${prose.id}: ${mod.title} | ${mod.pages.length} Pages | ${totalLength} chars | ${mod.glossary.length} Glossaries`);
}

// Verify 12 Poetry (mod_bn_13 to mod_bn_24)
const expectedPoetry = [
  { id: "mod_bn_13", author: "রবীন্দ্রনাথ ঠাকুর" },
  { id: "mod_bn_14", author: "কাজী নজরুল ইসলাম" },
  { id: "mod_bn_15", author: "জসীমউদ্দীন" },
  { id: "mod_bn_16", author: "সুফিয়া কামাল" },
  { id: "mod_bn_17", author: "সুকান্ত ভট্টাচার্য" },
  { id: "mod_bn_18", author: "শামসুর রাহমান" },
  { id: "mod_bn_19", author: "আবু জাফর ওবায়দুল্লাহ" },
  { id: "mod_bn_20", author: "আলাওল" },
  { id: "mod_bn_21", author: "মাইকেল মধুসূদন দত্ত" },
  { id: "mod_bn_22", author: "জীবনানন্দ দাশ" },
  { id: "mod_bn_23", author: "ফররুখ আহমদ" },
  { id: "mod_bn_24", author: "আল মাহমুদ" }
];

console.log(`\n=== 3. VERIFYING 12 FULL POETRY (পদ্য) WITH STANZAS ===`);
for (const poem of expectedPoetry) {
  const mod = BANGLA_FULL_TEXTS[poem.id];
  assert(mod, `Module ${poem.id} must exist in BANGLA_FULL_TEXTS`);
  assert(mod.title && mod.title.length > 2, `Title missing for ${poem.id}`);
  assert(mod.authorIntro && mod.authorIntro.length > 30, `Author intro missing for ${poem.id}`);
  assert(mod.context && mod.context.length > 30, `Context missing for ${poem.id}`);
  assert(Array.isArray(mod.glossary) && mod.glossary.length >= 2, `Glossary missing for ${poem.id}`);
  assert(Array.isArray(mod.pages) && mod.pages.length >= 1, `Pages missing for ${poem.id}`);
  
  let totalLength = mod.pages.reduce((acc, p) => acc + p.content.length, 0);
  console.log(`  ✅ [POETRY] ${poem.id}: ${mod.title} | ${mod.pages.length} Pages | ${totalLength} chars | ${mod.glossary.length} Glossaries`);
}

// Verify Co-texts (লালসালু & সিরাজউদ্দৌলা)
console.log(`\n=== 4. VERIFYING CO-TEXTS (লালসালু & সিরাজউদ্দৌলা) ===`);
const lalsalu = BANGLA_FULL_TEXTS["mod_bn_25"];
assert(lalsalu, "mod_bn_25 (লালসালু) must exist!");
assert.strictEqual(lalsalu.pages.length, 10, "Expected 10 episodes in Lalsalu!");
console.log(`  ✅ [NOVEL] mod_bn_25: ${lalsalu.title} | ${lalsalu.pages.length} Episodes | ${lalsalu.glossary.length} Glossaries`);

const siraj = BANGLA_FULL_TEXTS["mod_bn_26"];
assert(siraj, "mod_bn_26 (সিরাজউদ্দৌলা) must exist!");
assert.strictEqual(siraj.pages.length, 12, "Expected 12 Scenes across 4 Acts in Sirajuddaula!");
console.log(`  ✅ [DRAMA] mod_bn_26: ${siraj.title} | ${siraj.pages.length} Scenes (4 Acts) | ${siraj.glossary.length} Glossaries`);

// Verify 8 Grammar Modules (mod_bn_27 to mod_bn_34)
console.log(`\n=== 5. VERIFYING 8 GRAMMAR MODULES ===`);
for (let i = 27; i <= 34; i++) {
  const gid = `mod_bn_${i}`;
  const gmod = BANGLA_FULL_TEXTS[gid];
  assert(gmod, `${gid} must exist in BANGLA_FULL_TEXTS`);
  assert(gmod.pages.length >= 2, `${gid} must have multiple pages`);
  console.log(`  ✅ [GRAMMAR] ${gid}: ${gmod.title} | ${gmod.pages.length} Pages | ${gmod.glossary.length} Terms`);
}

// Verify Total Character Count
let grandTotalChars = 0;
let grandTotalPages = 0;
for (const key of Object.keys(BANGLA_FULL_TEXTS)) {
  const m = BANGLA_FULL_TEXTS[key];
  grandTotalPages += m.pages ? m.pages.length : 0;
  grandTotalChars += (m.pages || []).reduce((acc, p) => acc + (p.content ? p.content.length : 0), 0);
}

console.log(`\n==========================================================================`);
console.log(`📊 SUMMARY OF BANGLA FULL TEXTBOOK INTEGRATION:`);
console.log(`Total Modules: ${Object.keys(BANGLA_FULL_TEXTS).length}`);
console.log(`Total Reading Slide Pages: ${grandTotalPages}`);
console.log(`Total Text Characters: ${grandTotalChars.toLocaleString()} chars`);
const fileSizeKB = (fs.statSync(path.join(__dirname, 'data', 'bangla_full_texts.js')).size / 1024).toFixed(1);
console.log(`File Size of data/bangla_full_texts.js: ${fileSizeKB} KB`);
console.log(`==========================================================================`);
console.log(`🎉 ALL FULL TEXTBOOK DEEP VERIFICATION CHECKS PASSED 100%!`);
