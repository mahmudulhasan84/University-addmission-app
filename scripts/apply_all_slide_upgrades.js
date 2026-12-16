const fs = require("fs");
const path = require("path");
const vm = require("vm");

const rootDir = path.resolve(__dirname, "..");
const libPath = path.join(rootDir, "data", "mega_book_library.js");
const drillsPath = path.join(rootDir, "data", "chapter_drills.js");

// Load MEGA_BOOK_LIBRARY
const libCode = fs.readFileSync(libPath, "utf8");
const libCtx = { window: {} };
vm.runInNewContext(libCode.replace(/^(const|let)\s+([A-Z0-9_]+)\s*=/gm, "var $2 ="), libCtx);
const lib = libCtx.MEGA_BOOK_LIBRARY;

// Load CHAPTER_DRILLS
const drillsCode = fs.readFileSync(drillsPath, "utf8");
const drillsCtx = { window: {} };
vm.runInNewContext(drillsCode, drillsCtx);
const drills = drillsCtx.window.CHAPTER_DRILLS;

// Load all upgrade packs
const bnPacks = [
  require("./data_bn_prose_1.js"),
  require("./data_bn_prose_2.js"),
  require("./data_bn_poetry_1.js"),
  require("./data_bn_poetry_2.js"),
  require("./data_bn_grammar.js")
];
const enGkPacks = [
  require("./data_en_1.js"),
  require("./data_en_2.js"),
  require("./data_gk_1.js"),
  require("./data_gk_2.js")
];

const bnMap = Object.assign({}, ...bnPacks);
const enGkMap = Object.assign({}, ...enGkPacks);

function getSubjectMeta(mod) {
  if (mod.bookId === "book_bangla") {
    return {
      subject: "bangla",
      subjectBn: mod.paper === "2nd" ? "বাংলা ২য় পত্র" : "বাংলা ১ম পত্র",
      year: "DU স্পেশাল",
      unit: "বি ইউনিট"
    };
  }
  if (mod.bookId === "book_english") {
    return {
      subject: "english",
      subjectBn: "English Masterclass",
      year: "DU স্পেশাল",
      unit: "বি ইউনিট"
    };
  }
  return {
    subject: "gk",
    subjectBn: "সাধারণ জ্ঞান",
    year: "DU স্পেশাল",
    unit: "বি ইউনিট"
  };
}

function buildLectureSlide(mod, raw, idx, meta) {
  return {
    id: `slide_${mod.id}_lec_${idx + 1}`,
    type: "lecture",
    badgeIcon: String(idx + 1),
    badgeText: raw.badgeText || `পর্ব ${idx + 1}`,
    subject: meta.subject,
    subjectBn: meta.subjectBn,
    topic: mod.title,
    title: raw.title,
    subtitle: raw.subtitle || mod.subtitle || "",
    highlights: Array.isArray(raw.highlights) ? raw.highlights : [],
    traps: Array.isArray(raw.traps) ? raw.traps : undefined,
    bodyHtml: raw.bodyHtml || (raw.highlights ? `<div class="deck-card-body"><ul>${raw.highlights.map(h => `<li>${h}</li>`).join("")}</ul></div>` : ""),
    tips: raw.tips || ""
  };
}

function buildMcqSlide(mod, raw, idx, total, meta) {
  return {
    id: `slide_${mod.id}_mcq_${idx + 1}`,
    type: "mcq",
    year: meta.year,
    unit: meta.unit,
    subject: meta.subject,
    subjectBn: meta.subjectBn,
    topic: mod.title,
    dayTag: `${mod.title} • প্রশ্ন ${idx + 1}/${total}`,
    question: raw.question,
    options: raw.options,
    answer: raw.answer,
    explanation: raw.explanation
  };
}

let updatedCount = 0;

for (const mod of lib.modules) {
  const meta = getSubjectMeta(mod);

  if (bnMap[mod.id]) {
    const pack = bnMap[mod.id];
    const lecs = pack.lectureSlides.map((s, i) => buildLectureSlide(mod, s, i, meta));
    const mcqs = pack.mcqs.map((q, i) => buildMcqSlide(mod, q, i, pack.mcqs.length, meta));
    mod.slides = [...lecs, ...mcqs];
    updatedCount++;
  } else if (enGkMap[mod.id]) {
    const pack = enGkMap[mod.id];
    const extraTitle = (pack.extraLectureSlide && pack.extraLectureSlide.title || "").trim();
    const seenLecTitles = new Set();
    const existingLecs = (mod.slides || [])
      .filter(s => s.type === "lecture")
      .filter(s => {
        const t = (s.title || "").trim();
        if (t === extraTitle || seenLecTitles.has(t)) return false;
        seenLecTitles.add(t);
        return true;
      })
      .map((s, i) => {
        // Ensure non-empty bodyHtml on existing lecture slides
        const clone = { ...s };
        if (!clone.bodyHtml || clone.bodyHtml.trim() === "") {
          const items = clone.highlights || clone.traps || [];
          if (items.length > 0) {
            clone.bodyHtml = `<div class="deck-card-body"><ul>${items.map(x => `<li>${x}</li>`).join("")}</ul></div>`;
          }
        }
        clone.badgeIcon = String(i + 1);
        return clone;
      });
    const extraLec = buildLectureSlide(mod, pack.extraLectureSlide, existingLecs.length, meta);
    const mcqs = pack.mcqs.map((q, i) => buildMcqSlide(mod, q, i, pack.mcqs.length, meta));
    mod.slides = [...existingLecs, extraLec, ...mcqs];
    updatedCount++;
  } else {
    throw new Error(`Missing upgrade pack for module: ${mod.id}`);
  }

  // Sync CHAPTER_DRILLS[mod.id].mcqs so there are no stale/wrong-chapter questions
  if (!drills[mod.id]) {
    drills[mod.id] = { mcqs: [], written: [] };
  }
  const modMcqs = mod.slides.filter(s => s.type === "mcq").map((q, idx) => ({
    id: `${mod.id}_drill_q${idx + 1}`,
    question: q.question,
    options: q.options,
    answer: q.answer,
    explanation: q.explanation,
    year: q.year || "DU স্পেশাল",
    unit: q.unit || "বি ইউনিট"
  }));
  drills[mod.id].mcqs = modMcqs;
}

// Validation
const bannedPhrases = [
  "কাহিনী/তত্ত্বের প্রধান প্রধান বাঁক ও গঠনরীতি",
  "চরিত্রসমূহের পারস্পরিক সম্পর্ক ও মনস্তত্ত্ব",
  "মানবকল্যাণ, সত্য ও আত্মমর্যাদাবোধের বিজয়",
  "পাঠের সবচেয়ে তাৎপর্যপূর্ণ অংশ।",
  "লেখকের মূল দর্শন এতেই প্রতিফলিত।"
];

const seenGlobalQuestions = new Set();
let totalSlides = 0;
let totalMcqs = 0;

for (const mod of lib.modules) {
  const str = JSON.stringify(mod.slides);
  for (const phrase of bannedPhrases) {
    if (str.includes(phrase)) {
      throw new Error(`Banned generic phrase found in ${mod.id}: ${phrase}`);
    }
  }
  const lecs = mod.slides.filter(s => s.type === "lecture");
  const mcqs = mod.slides.filter(s => s.type === "mcq");
  if (lecs.length < 5) {
    throw new Error(`Module ${mod.id} has fewer than 5 lecture slides (${lecs.length})`);
  }
  const seenModLecTitles = new Set();
  for (const l of lecs) {
    const lt = (l.title || "").trim();
    if (seenModLecTitles.has(lt)) {
      throw new Error(`Duplicate lecture slide in ${mod.id}: ${lt}`);
    }
    seenModLecTitles.add(lt);
  }
  if (mcqs.length < 15 || mcqs.length > 20) {
    throw new Error(`Module ${mod.id} MCQ count out of 15-20 range: ${mcqs.length}`);
  }
  for (const q of mcqs) {
    if (!q.question || !Array.isArray(q.options) || q.options.length !== 4) {
      throw new Error(`Invalid MCQ options in ${mod.id}: ${q.question}`);
    }
    if (typeof q.answer !== "number" || q.answer < 0 || q.answer > 3) {
      throw new Error(`Invalid MCQ answer in ${mod.id}: ${q.question}`);
    }
    if (!q.explanation || q.explanation.trim().length < 10) {
      throw new Error(`Missing explanation in ${mod.id}: ${q.question}`);
    }
    if (seenGlobalQuestions.has(q.question)) {
      throw new Error(`Duplicate question detected (${mod.id}): ${q.question}`);
    }
    seenGlobalQuestions.add(q.question);
  }
  totalSlides += mod.slides.length;
  totalMcqs += mcqs.length;
}

// Write updated data/mega_book_library.js
const newLibContent =
  "// ==========================================================================\n" +
  "// ঢাকা বিশ্ববিদ্যালয় ভর্তি পরীক্ষা (বি ইউনিট): মেগা বুক লাইব্রেরি\n" +
  "// ৭৪টি মডিউল • সমৃদ্ধ লেকচার স্লাইড ও অধ্যায়ভিত্তিক ১,১৪০+ বিশ্লেষণাত্মক MCQ\n" +
  "// ==========================================================================\n\n" +
  "const MEGA_BOOK_LIBRARY = " + JSON.stringify(lib, null, 2) + ";\n" +
  "if (typeof module !== 'undefined' && module.exports) {\n" +
  "  module.exports = { MEGA_BOOK_LIBRARY };\n" +
  "}\n";

fs.writeFileSync(libPath, newLibContent, "utf8");

// Write updated data/chapter_drills.js
const newDrillsContent =
  "// ==========================================================================\n" +
  "// ঢাকা বিশ্ববিদ্যালয় ভর্তি পরীক্ষা: অধ্যায়ভিত্তিক MCQ ও লিখিত ড্রিল ব্যাংক\n" +
  "// ==========================================================================\n\n" +
  "const CHAPTER_DRILLS = " + JSON.stringify(drills, null, 2) + ";\n" +
  "if (typeof window !== 'undefined') window.CHAPTER_DRILLS = CHAPTER_DRILLS;\n" +
  "if (typeof module !== 'undefined' && module.exports) {\n" +
  "  module.exports = { CHAPTER_DRILLS };\n" +
  "}\n";

fs.writeFileSync(drillsPath, newDrillsContent, "utf8");

console.log(`✅ Successfully upgraded ${updatedCount}/${lib.modules.length} modules!`);
console.log(`📊 Total slides: ${totalSlides} | Total unique MCQs in slides: ${totalMcqs}`);
