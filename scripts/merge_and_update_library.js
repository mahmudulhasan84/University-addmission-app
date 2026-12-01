const fs = require('fs');
const path = require('path');

const srcDir = 'C:/Users/ASDI/.gemini/antigravity/scratch/du-admission-master';
const libPath = path.join(srcDir, 'data', 'mega_book_library.js');

const { BANGLA_SLIDES } = require('./generate_bangla_slides.js');
const { banglaModulesData } = require('./build_full_bangla_slides.js');
const { banglaGrammarData } = require('./build_bangla_grammar_slides.js');
const { englishModulesData } = require('./build_english_slides.js');
const { gkModulesData } = require('./build_gk_slides.js');

const rawLib = fs.readFileSync(libPath, 'utf8');

// Load original MEGA_BOOK_LIBRARY
const { MEGA_BOOK_LIBRARY } = require(libPath);

function buildSlideDeckFromDefinition(modId, def, bookId, day) {
  const isBangla = bookId === 'book_bangla';
  const isEnglish = bookId === 'book_english';
  const isGk = bookId === 'book_gk';
  
  const subject = isBangla ? 'bangla' : (isEnglish ? 'english' : 'gk');
  const subjectBn = isBangla ? 'জয়কলি বাংলা বিচিত্রা সমগ্র' : (isEnglish ? 'English For Competitive Exam' : "DU GK Master / Jubayer's GK");

  const slides = [];

  // Slide 1: Theory & Overview
  slides.push({
    id: `${modId}_s1_theory`,
    type: "lecture",
    badgeIcon: "📖",
    badgeText: "মূল তত্ত্ব ও প্রেক্ষাপট",
    dayTag: `দিন ${day} • অধ্যায় ডেক`,
    subject: subject,
    subjectBn: subjectBn,
    topic: def.title,
    title: `📖 ${def.title}: মূল বিষয়বস্তু ও সারসংক্ষেপ`,
    subtitle: def.sub || "ভর্তি পরীক্ষার জন্য অধ্যায়ভিত্তিক প্রস্তুতি",
    highlights: def.s1.highlights || [],
    bodyHtml: def.s1.body ? `<div style="line-height: 1.7; font-size: 14px;"><p>${def.s1.body}</p></div>` : '',
    tips: "💡 প্রথম ধাপ: এই অধ্যায়ের মূল তত্ত্ব ও প্রেক্ষাপট ভালোভাবে আয়ত্ত করো।"
  });

  // Slide 2: Rules / Characters / Facts
  slides.push({
    id: `${modId}_s2_deep`,
    type: "lecture",
    badgeIcon: isBangla ? "🎭" : (isEnglish ? "📐" : "📊"),
    badgeText: isBangla ? "চরিত্র ও মূল বিশ্লেষণ" : (isEnglish ? "১০০% কমন ফর্মুলা চার্ট" : "ঐতিহাসিক ফ্যাক্টস চার্ট"),
    dayTag: `দিন ${day} • গভীর বিশ্লেষণ`,
    subject: subject,
    subjectBn: subjectBn,
    topic: def.title,
    title: isBangla ? `🎭 চরিত্র, ঘটনা ও কাঠামো বিশ্লেষণ` : (isEnglish ? `📐 গ্রামার রুলস ও স্ট্রাকচার চার্ট` : `📊 ঐতিহাসিক ঘটনা ও গুরুত্বপূর্ণ তালিকা`),
    subtitle: "ভর্তি পরীক্ষায় সর্বোচ্চ প্রশ্ন আসা মূল উপাদানসমূহ",
    highlights: def.s2.highlights || [],
    factsChart: def.s2.facts || [],
    formulas: def.s2.formulas || [],
    tips: "💡 এই চার্ট ও পয়েন্টগুলো রিভিশনের সময় দ্রুত চোখ বুলিয়ে নেবে।"
  });

  // Slide 3: Confusion Busters & Traps
  slides.push({
    id: `${modId}_s3_traps`,
    type: "lecture",
    badgeIcon: "⚠️",
    badgeText: "ভর্তি পরীক্ষার ফাঁদ ও সতর্কতা",
    dayTag: `দিন ${day} • ট্র্যাপ সমাধান`,
    subject: subject,
    subjectBn: subjectBn,
    topic: def.title,
    title: `⚠️ শীর্ষ কনফিউশন ও ভর্তি পরীক্ষার ফাঁদ`,
    subtitle: "যেসব বিষয়ে শিক্ষার্থীরা সবচেয়ে বেশি ভুল করে",
    traps: def.s3.traps || [],
    tips: def.s3.tips || "💡 সতর্কতা: সূক্ষ্ম পার্থক্যগুলো মনে রাখলে নেগেটিভ মার্কিং এড়ানো যায়।"
  });

  // Slide 4: DU Past High-Yield Analysis
  slides.push({
    id: `${modId}_s4_du_repeat`,
    type: "lecture",
    badgeIcon: "🏛️",
    badgeText: "ঢাবি বিগত বছরের প্রশ্ন ট্রেন্ড",
    dayTag: `দিন ${day} • ঢাবি স্পেশাল`,
    subject: subject,
    subjectBn: subjectBn,
    topic: def.title,
    title: `🏛️ বিগত ২০ বছরের মোস্ট রিপিটেড তথ্য ও লাইন`,
    subtitle: "ঢাকা বিশ্ববিদ্যালয় ভর্তি পরীক্ষায় বিগত ২০ বছরে বারবার আসা প্রশ্ন পয়েন্ট",
    highlights: def.s4.highlights || [],
    tips: "⭐ এই পয়েন্টগুলো থেকে প্রতি বছর প্রশ্ন রিপিট হয়!"
  });

  // Slide 5: MCQ 1
  if (def.q1) {
    slides.push({
      id: `${modId}_q1`,
      type: "mcq",
      year: isBangla ? "জয়কলি বিচিত্রা ড্রিল" : (isEnglish ? "English Master Drill" : "GK Master Drill"),
      unit: "DU স্পেশাল",
      subject: subject,
      subjectBn: subjectBn,
      topic: def.title,
      dayTag: `${def.title} • প্র্যাকটিস ১/৩`,
      question: def.q1.q,
      options: def.q1.opts,
      answer: def.q1.a,
      explanation: def.q1.exp
    });
  }

  // Slide 6: MCQ 2
  if (def.q2) {
    slides.push({
      id: `${modId}_q2`,
      type: "mcq",
      year: isBangla ? "জয়কলি বিচিত্রা ড্রিল" : (isEnglish ? "English Master Drill" : "GK Master Drill"),
      unit: "DU স্পেশাল",
      subject: subject,
      subjectBn: subjectBn,
      topic: def.title,
      dayTag: `${def.title} • প্র্যাকটিস ২/৩`,
      question: def.q2.q,
      options: def.q2.opts,
      answer: def.q2.a,
      explanation: def.q2.exp
    });
  }

  // Slide 7: MCQ 3
  if (def.q3) {
    slides.push({
      id: `${modId}_q3`,
      type: "mcq",
      year: isBangla ? "জয়কলি বিচিত্রা ড্রিল" : (isEnglish ? "English Master Drill" : "GK Master Drill"),
      unit: "DU স্পেশাল",
      subject: subject,
      subjectBn: subjectBn,
      topic: def.title,
      dayTag: `${def.title} • প্র্যাকটিস ৩/৩`,
      question: def.q3.q,
      options: def.q3.opts,
      answer: def.q3.a,
      explanation: def.q3.exp
    });
  }

  return slides;
}

// Combine all definitions
const allDefs = {
  ...banglaModulesData,
  ...banglaGrammarData,
  ...englishModulesData,
  ...gkModulesData
};

let totalSlidesGenerated = 0;

MEGA_BOOK_LIBRARY.modules.forEach(mod => {
  if (mod.id === 'mod_bn_01' || mod.id === 'mod_bn_02') {
    mod.slides = BANGLA_SLIDES[mod.id];
  } else if (allDefs[mod.id]) {
    mod.slides = buildSlideDeckFromDefinition(mod.id, allDefs[mod.id], mod.bookId, mod.day);
  } else {
    console.warn(`⚠️ Warning: No definition found for module ${mod.id}!`);
  }

  if (mod.slides) {
    totalSlidesGenerated += mod.slides.length;
  }
});

console.log(`✅ Successfully generated slides for all ${MEGA_BOOK_LIBRARY.modules.length} modules! Total slides: ${totalSlidesGenerated}`);

// Write back to mega_book_library.js
const updatedContent = `// ==========================================================================
// ঢাকা বিশ্ববিদ্যালয় ভর্তি পরীক্ষা: ৩টি মূল বইয়ের পূর্ণাঙ্গ মেগা লাইব্রেরি
// ১. জয়কলি বাংলা বিচিত্রা (১ম ও ২য় পত্র সম্পূর্ণ)
// ২. English For Competitive Exam (সকল গ্রামার ও ভোকাবুলারি)
// ৩. DU GK Master / Jubayer's GK & MP3 (বাংলাদেশ ও আন্তর্জাতিক সমগ্র)
// প্রতিটি অধ্যায়ে পূর্ণাঙ্গ মাল্টি-স্লাইড ইন্টারঅ্যাক্টিভ ডেক সহ
// ==========================================================================

const MEGA_BOOK_LIBRARY = ${JSON.stringify(MEGA_BOOK_LIBRARY, null, 2)};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { MEGA_BOOK_LIBRARY };
}
`;

fs.writeFileSync(libPath, updatedContent, 'utf8');
console.log(`✅ Successfully updated ${libPath} with full chapter slide decks!`);
