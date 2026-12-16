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
    options: raw.options.slice(),
    answer: raw.answer,
    explanation: raw.explanation
  };
}

function hashString(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function deterministicShuffle(arr, seed) {
  const copy = arr.slice();
  const rand = mulberry32(seed);
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const POSITIONAL_OPTION_RE = /উপরের সব|কোনোটিই নয়|কোনটিই নয়|ক ও খ উভয়ই|খ ও গ উভয়ই|ক ও গ উভয়ই|সবগুলোই/;

function hasPositionalOption(mcq) {
  return Array.isArray(mcq.options) && mcq.options.some(opt => POSITIONAL_OPTION_RE.test(opt));
}

function maxConsecutiveRun(arr) {
  let maxRun = 0;
  let curRun = 0;
  let prev = -1;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === prev) {
      curRun++;
    } else {
      curRun = 1;
      prev = arr[i];
    }
    if (curRun > maxRun) maxRun = curRun;
  }
  return maxRun;
}

function balanceAllMcqOptions(modules) {
  let total = 0;
  let skippedCount = 0;

  // Assign which single index gets 3 (instead of 4) for 15-MCQ modules, balanced across all 4 indices
  const fifteenMods = modules.filter(
    m => m.slides.filter(s => s.type === "mcq").length % 4 === 3
  );
  const omitPool = [];
  for (let i = 0; i < fifteenMods.length; i++) {
    omitPool.push(i % 4);
  }
  const shuffledOmits = deterministicShuffle(
    omitPool,
    hashString("DU_ADMISSION_MCQ_OMIT_V2")
  );
  const omitByModId = new Map();
  fifteenMods.forEach((m, i) => omitByModId.set(m.id, shuffledOmits[i]));

  for (const mod of modules) {
    const modMcqs = [];
    let mcqIdx = 0;
    for (const slide of mod.slides) {
      if (slide.type === "mcq") {
        modMcqs.push({
          idx: mcqIdx++,
          slide,
          fixed: hasPositionalOption(slide)
        });
      }
    }
    total += modMcqs.length;

    const desired = [0, 0, 0, 0];
    const base = Math.floor(modMcqs.length / 4);
    const rem = modMcqs.length % 4;
    if (rem === 0) {
      desired.fill(base);
    } else if (rem === 3) {
      const omitIdx = omitByModId.get(mod.id);
      for (let k = 0; k < 4; k++) {
        desired[k] = k === omitIdx ? base : base + 1;
      }
    } else {
      for (let k = 0; k < 4; k++) {
        desired[k] = base + (k < rem ? 1 : 0);
      }
    }

    const modPool = [];
    const fixedCounts = [0, 0, 0, 0];
    for (const item of modMcqs) {
      if (item.fixed) {
        fixedCounts[item.slide.answer]++;
        skippedCount++;
      }
    }
    for (let k = 0; k < 4; k++) {
      const need = Math.max(0, desired[k] - fixedCounts[k]);
      for (let c = 0; c < need; c++) {
        modPool.push(k);
      }
    }

    const baseSeed = hashString(`DU_ADMISSION_MCQ_MOD_V2:${mod.id}`);
    let bestTargets = null;
    let bestRun = Infinity;
    for (let attempt = 0; attempt < 200; attempt++) {
      const candidate = deterministicShuffle(modPool, (baseSeed + attempt) >>> 0);
      const fullSeq = [];
      let p = 0;
      for (const item of modMcqs) {
        fullSeq.push(item.fixed ? item.slide.answer : candidate[p++]);
      }
      const run = maxConsecutiveRun(fullSeq);
      if (run < bestRun) {
        bestRun = run;
        bestTargets = candidate;
      }
      if (run <= 2) break;
    }

    let tIdx = 0;
    for (const item of modMcqs) {
      if (item.fixed) continue;
      const { idx, slide } = item;
      const targetAns = bestTargets[tIdx++];
      const correctOption = slide.options[slide.answer];
      const distractors = slide.options.filter((_, optIdx) => optIdx !== slide.answer);
      const shuffledDistractors = deterministicShuffle(
        distractors,
        hashString(`${mod.id}:${idx}:${slide.question}`)
      );
      const newOptions = new Array(4);
      let dIdx = 0;
      for (let pos = 0; pos < 4; pos++) {
        if (pos === targetAns) {
          newOptions[pos] = correctOption;
        } else {
          newOptions[pos] = shuffledDistractors[dIdx++];
        }
      }
      slide.options = newOptions;
      slide.answer = targetAns;
    }
  }

  return { total, skippedCount };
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
}

// Deterministically balance A/B/C/D answer distribution across all MCQs
const balanceStats = balanceAllMcqOptions(lib.modules);

// Sync CHAPTER_DRILLS[mod.id].mcqs so there are no stale/wrong-chapter questions
for (const mod of lib.modules) {
  if (!drills[mod.id]) {
    drills[mod.id] = { mcqs: [], written: [] };
  }
  const modMcqs = mod.slides.filter(s => s.type === "mcq").map((q, idx) => ({
    id: `${mod.id}_drill_q${idx + 1}`,
    question: q.question,
    options: q.options.slice(),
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
const ansDist = [0, 0, 0, 0];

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
    ansDist[q.answer]++;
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
console.log(`🎯 Answer distribution [A, B, C, D]: ${JSON.stringify(ansDist)} (skipped positional: ${balanceStats.skippedCount})`);
