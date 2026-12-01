// ==========================================================================
// Rebuild Routine Data & Mega Book Library:
// 1. Full 12 Prose (Days 1-12) & Full 12 Poetry (Days 13-20)
// 2. Pair poems logically across Days 13-20 (12 poems total)
// 3. Complete symmetry for Bangla, English, and GK with rich highlights, formulas, traps, notes
// 4. Update mega_book_library.js module days mapping
// ==========================================================================

const fs = require('fs');
const path = require('path');

const baseDir = path.resolve(__dirname, '..');
const routinePath = path.join(baseDir, 'data', 'routine_data.js');
const libraryPath = path.join(baseDir, 'data', 'mega_book_library.js');

const { ROUTINE_DATA } = require(routinePath);
const { MEGA_BOOK_LIBRARY } = require(libraryPath);

console.log("Current routine days:", ROUTINE_DATA.length);
console.log("Current library modules:", MEGA_BOOK_LIBRARY.modules.length);

// --------------------------------------------------------------------------
// 1. UPDATE MEGA_BOOK_LIBRARY.JS POETRY & COTEXT DAYS
// --------------------------------------------------------------------------
const moduleDayMap = {
  // 12 Prose
  "mod_bn_01": { day: 1, days: [1] },
  "mod_bn_02": { day: 2, days: [2] },
  "mod_bn_03": { day: 3, days: [3] },
  "mod_bn_04": { day: 4, days: [4] },
  "mod_bn_05": { day: 5, days: [5] },
  "mod_bn_06": { day: 6, days: [6] },
  "mod_bn_07": { day: 7, days: [7] },
  "mod_bn_08": { day: 8, days: [8] },
  "mod_bn_09": { day: 9, days: [9] },
  "mod_bn_10": { day: 10, days: [10] },
  "mod_bn_11": { day: 11, days: [11] },
  "mod_bn_12": { day: 12, days: [12] },
  // 12 Poetry
  "mod_bn_13": { day: 13, days: [13] },
  "mod_bn_14": { day: 14, days: [14] },
  "mod_bn_15": { day: 15, days: [15] },
  "mod_bn_16": { day: 15, days: [15] },
  "mod_bn_17": { day: 16, days: [16] },
  "mod_bn_18": { day: 16, days: [16] },
  "mod_bn_21": { day: 17, days: [17] },
  "mod_bn_19": { day: 18, days: [18] },
  "mod_bn_20": { day: 18, days: [18] },
  "mod_bn_22": { day: 19, days: [19] },
  "mod_bn_23": { day: 19, days: [19] },
  "mod_bn_24": { day: 20, days: [20] },
  // Cotext (Novel & Drama)
  "mod_bn_25": { day: 17, days: [17, 20] },
  "mod_bn_26": { day: 20, days: [15, 20] },
  // Grammar
  "mod_bn_27": { day: 1, days: [1] },
  "mod_bn_28": { day: 2, days: [2] },
  "mod_bn_29": { day: 3, days: [3] },
  "mod_bn_30": { day: 6, days: [6] },
  "mod_bn_31": { day: 8, days: [8] },
  "mod_bn_32": { day: 13, days: [13] },
  "mod_bn_33": { day: 14, days: [14, 20] },
  "mod_bn_34": { day: 16, days: [16, 19] }
};

MEGA_BOOK_LIBRARY.modules.forEach(m => {
  if (moduleDayMap[m.id]) {
    m.day = moduleDayMap[m.id].day;
    m.days = moduleDayMap[m.id].days;
  }
});

// Save updated library
const libraryFileContent = `// ==========================================================================
// ঢাকা বিশ্ববিদ্যালয় ভর্তি পরীক্ষা ২০২৬-২৭ (বি ইউনিট): ৩টি মূল বইয়ের মেগা লাইব্রেরি
// সর্বমোট ৭৪টি অধ্যায়ের প্রতিটিতে পূর্ণাঙ্গ টেক্সটবুক তথ্য ও স্লাইড ডেক
// ==========================================================================

const MEGA_BOOK_LIBRARY = ${JSON.stringify(MEGA_BOOK_LIBRARY, null, 2)};

if (typeof window !== 'undefined') {
  window.MEGA_BOOK_LIBRARY = MEGA_BOOK_LIBRARY;
}
if (typeof module !== 'undefined') {
  module.exports = { MEGA_BOOK_LIBRARY };
}
`;

fs.writeFileSync(libraryPath, libraryFileContent, 'utf8');
console.log("✅ Updated data/mega_book_library.js with 12 poetry and cotext days!");

// --------------------------------------------------------------------------
// 2. ENRICH ROUTINE DATA WITH 12 POEMS & SYMMETRICAL ENGLISH/GK HIGHLIGHTS
// --------------------------------------------------------------------------

// High-Yield English Content for each Day
const englishEnrichment = {
  1: {
    topic: "EFT Unit 1: Education and Life",
    highlights: [
      "The Parrot's Tale (রবীন্দ্রনাথ ঠাকুর): তোতাকাহিনী ও মুখস্থ শিক্ষার অন্ধ কুফল।",
      "Civic Engagement & Academic Values: নাগরিক দায়বদ্ধতা ও মানবিক মূল্যবোধ।",
      "Academic Terminology: contextual vocabulary (pedagogy, indoctrinate, empirical)।"
    ],
    formulas: [
      { name: "Contextual Vocab Rule", rule: "Word meaning changes based on academic context", example: "The faculty (মানসিক ক্ষমতা) vs The university faculty (শিক্ষকমণ্ডলী)" }
    ],
    traps: [
      "ভর্তি পরীক্ষায় 'The Parrot's Tale' রূপক থেকে রবীন্দ্রনাথের শিক্ষাদর্শন সম্পর্কিত প্রশ্ন আসে।"
    ],
    notes: `<p>EFT ১ম ইউনিটের মূল ফোকাস শিক্ষা ও মানবজীবন। তোতাকাহিনীর রূপক ও শিক্ষার প্রকৃত লক্ষ্য নিয়ে ঢাবিতে রিডিং কম্প্রিহেনশন আসে।</p>`
  },
  2: {
    topic: "EFT Unit 2: Art and Craft",
    highlights: [
      "Nakshi Kantha: folk art tradition, motifs and heritage of Jasimuddin.",
      "Crafts in our Time: artisanal industry, socio-economic challenges.",
      "Art terminology: aesthetic, quintessential, indigenous, intricate motifs."
    ],
    formulas: [
      { name: "Participle Adjectives", rule: "Noun modifying with -ed (passive) vs -ing (active)", example: "intricately embroidered quilt (নকশী কাঁথা)" }
    ],
    traps: [
      "'Nakshi Kantha' প্যাসেজের সমার্থক শব্দ (indigenous, authentic) ভালো করে পড়তে হবে।"
    ],
    notes: `<p>নকশী কাঁথা ও লোকশিল্পের ঐতিহ্য। শিল্প ও কারুশিল্পের পরিভাষা ও সমার্থক শব্দ মুখস্থ করো।</p>`
  },
  3: {
    topic: "EFT Unit 3: Myths and Literature",
    highlights: [
      "Greek Myths: Icarus and Daedalus (hubris, waxen wings, warning).",
      "The Legend of Gazi: Sundarbans tiger lore and communal harmony.",
      "Literary allusions: hubris, tragic flaw, archetype, folklore."
    ],
    formulas: [
      { name: "Conditional Allusions", rule: "Had + Sub + V3 (unreal past in myths)", example: "Had Icarus listened to his father, he would not have fallen." }
    ],
    traps: [
      "Icarus-এর গল্পে 'Hubris' শব্দের অর্থ 'অহংকার বা মাত্রাতিরিক্ত আত্মবিশ্বাস'। এটি বারবার ঢাবিতে এসেছে।"
    ],
    notes: `<p>মিথ ও লোককাহিনীর সাহিত্যিক রূপ। ইকারাসের পতনের রূপক ও গাজীর লোকগাথা ভালোভাবে আয়ত্ত করো।</p>`
  },
  4: {
    topic: "EFT Unit 4: History & Speeches",
    highlights: [
      "The Historic 7th March Speech: Sheikh Mujibur Rahman's speech analysis.",
      "Nelson Mandela: Two Decades of Freedom, apartheid struggle, reconciliation.",
      "Rhetorical devices: anaphora, antithesis, parallel phrasing, cadence."
    ],
    formulas: [
      { name: "Subjunctive in Directives", rule: "Demand/Order/Insist + that + Sub + base V", example: "The people demanded that martial law be withdrawn." }
    ],
    traps: [
      "৭ই মার্চের ঐতিহাসিক ভাষণের ইংরেজি অনুবাদ ও ইউনেস্কো স্বীকৃতির সাল (২০১৭) ভুল করা যাবে না।"
    ],
    notes: `<p>ঐতিহাসিক ভাষণ ও মুক্তির সংগ্রাম। নেলসন ম্যান্ডেলা ও বঙ্গবন্ধু শেখ মুজিবুর রহমানের কালজয়ী ভাষণের বাক্যরীতি।</p>`
  },
  5: {
    topic: "EFT Unit 5: Human Rights",
    highlights: [
      "Universal Declaration of Human Rights: Article 1 (free and equal in dignity).",
      "Amerigo, a Street Child: exploitation of child labor, socio-economic divide.",
      "Rights Vocabulary: disenfranchised, marginalized, subjugation, emancipated."
    ],
    formulas: [
      { name: "Inversion for Emphasis", rule: "Under no circumstances + Auxiliary + Sub + Main V", example: "Under no circumstances should basic human rights be violated." }
    ],
    traps: [
      "'Amerigo' প্যাসেজের করুণ বাস্তবতা এবং চাইল্ড লেবারের ওপর প্যারাগ্রাফ লেখার প্রস্তুতি নাও।"
    ],
    notes: `<p>মানবাধিকার ও মানবিক বিপর্যয়। পথশিশু আমেরিগো এবং সার্বজনীন মানবাধিকার সনদের মূল ধারা।</p>`
  },
  6: {
    topic: "EFT Unit 6: Dreams",
    highlights: [
      "What is a Dream: neurological vs psychological viewpoints (Sigmund Freud).",
      "Poems of Dreams: Langston Hughes (Hold fast to dreams; for if dreams die).",
      "D.H. Lawrence: dreams of the night vs dreamers of the day (dangerous people)."
    ],
    formulas: [
      { name: "Metaphor Comparison", rule: "Life is a broken-winged bird (direct metaphor without like/as)", example: "Life is a barren field frozen with snow." }
    ],
    traps: [
      "Langston Hughes ও D.H. Lawrence-এর কবিতার মূল থিম ও মেটাফোর চিহ্নিত করতে পারা।"
    ],
    notes: `<p>স্বপ্ন ও মনোবিজ্ঞানের সাহিত্যিক রূপ। ল্যাংস্টন হিউজের বিখ্যাত দুটি কবিতা মুখস্থ করে নাও।</p>`
  },
  7: {
    topic: "EFT Unit 7: Youthful Achievers",
    highlights: [
      "Young Changemakers: Nishat Majumdar & Wasfia Nazreen (Everest summits).",
      "Brojen Das: English Channel conquest and international records.",
      "Vocabulary of achievement: perseverance, fortitude, intrepid, pinnacle."
    ],
    formulas: [
      { name: "Adjective Order", rule: "Opinion + Size + Age + Shape + Color + Origin + Material", example: "An intrepid young Bangladeshi mountaineer." }
    ],
    traps: [
      "নিশাত মজুমদার (প্রথম নারী) ও ওয়াসফিয়া নাজরীন (সেভেন সামিট বিজয়ী)-এর অর্জন আলাদাভাবে খেয়াল রেখো।"
    ],
    notes: `<p>যুব সমাজের অর্জন ও এভারেস্ট বিজয়ীদের অনুপ্রেরণাদায়ী জীবনকাহিনী।</p>`
  },
  8: {
    topic: "EFT Unit 8: Relationships",
    highlights: [
      "Love and Friendship: Shakespeare's As You Like It (Blow, blow, thou winter wind).",
      "Family and kinship bonds: generational shifts, elderly care.",
      "Idiomatic relations: kith and kin, see eye to eye, at loggerheads."
    ],
    formulas: [
      { name: "Personification Rule", rule: "Giving human traits to non-human elements", example: "Thou winter wind, thou art not so unkind as man's ingratitude." }
    ],
    traps: [
      "শেক্সপিয়রের গানের রূপক ও মানুষের অকৃতজ্ঞতার সাথে শীতের বাতাসের তুলনা বারবার পরীক্ষায় আসে।"
    ],
    notes: `<p>সম্পর্ক ও বন্ধুত্বের স্বরূপ। উইলিয়াম শেক্সপিয়রের বিখ্যাত গানের অন্তর্নিহিত দর্শন।</p>`
  },
  9: {
    topic: "EFT Unit 9: Adolescence",
    highlights: [
      "Stages of Life: physical and psychological transformations in teenagers.",
      "Adolescent health & challenges: early marriage risks, mental wellbeing.",
      "Key Terminology: transition, vulnerability, puberty, autonomous."
    ],
    formulas: [
      { name: "Gerund as Subject", rule: "V-ing acting as noun taking singular verb", example: "Overcoming emotional turbulence requires patient mentoring." }
    ],
    traps: [
      "কৈশোরের পরিবর্তন ও বয়ঃসন্ধিকালের ঝুঁকি সম্পর্কিত তথ্যভিত্তিক প্রশ্ন থেকে সতর্ক থেকো।"
    ],
    notes: `<p>কৈশোর ও বয়ঃসন্ধিকালের চ্যালেঞ্জ। বিশ্ব স্বাস্থ্য সংস্থার (WHO) সংজ্ঞা ও নীতিমালা।</p>`
  },
  10: {
    topic: "EFT Unit 10: Lifestyle & Etiquette",
    highlights: [
      "Etiquette and Manners: civic decorum, professional etiquette.",
      "Cultural variations: hospitality, table manners across cultures.",
      "Vocabulary: protocol, cordiality, faux pas, discourteous, decorum."
    ],
    formulas: [
      { name: "Modal Politeness", rule: "Would/Could you mind + V-ing", example: "Would you mind maintaining polite telephone etiquette?" }
    ],
    traps: [
      "'Etiquette' শব্দের স্পেলিং এবং 'Faux pas' (সামাজিক ভুল) পরিভাষাটি প্রায়ই আসে।"
    ],
    notes: `<p>শিষ্টাচার ও সামাজিক আচরণবিধি। ভদ্রতা ও পরিশীলিত ব্যক্তিত্ব গঠনের নিয়মনীতি।</p>`
  },
  11: {
    topic: "Parts of Speech: Nouns & Determiners Matrix",
    highlights: [
      "Noun Classification: Proper, Common, Collective, Material, Abstract.",
      "Countable vs Uncountable Matrix (advice, furniture, luggage, scenery, information).",
      "Determiners: many vs much, few vs little, fewer vs less, a number of vs the number of."
    ],
    formulas: [
      { name: "Uncountable Noun Rule", rule: "Uncountable + Singular Verb (No plural -s/es)", example: "All the information provided by the registrar was accurate." },
      { name: "The Number of Rule", rule: "The number of + Plural Noun + Singular Verb", example: "The number of applicants has increased exponentially." }
    ],
    traps: [
      "'Poetry', 'Scenery', 'Machinery' কখনোই বহুবচন হয় না এবং এদের আগে 'a/an' বসে না।"
    ],
    notes: `<p>বিশেষ্য পদ ও ডিটারমাইনার। ঢাবিতে আনকাউন্টেবল নাউনের ভুল থেকে প্রতি বছর প্রশ্ন আসে।</p>`
  },
  12: {
    topic: "Pronouns Masterclass: Antecedents & Relative Pronouns",
    highlights: [
      "Pronoun-Antecedent Agreement: gender, number and case harmony.",
      "Subjective vs Objective case: It is I who am... / between you and me.",
      "Relative Pronouns: who vs whom, which vs that, whose."
    ],
    formulas: [
      { name: "Relative Pronoun Verb Concord", rule: "Verb agrees with Antecedent before who/which", example: "It is I who am responsible for this inadvertent error." }
    ],
    traps: [
      "'Between you and I' মারাত্মক ভুল! Preposition-এর পরে Objective Case 'me' হবে।"
    ],
    notes: `<p>সর্বনামের নিয়ম ও কেস কনকর্ড। রিলেটিভ প্রোনাউনের এন্টিসিডেন্ট অনুযায়ী ভার্ব নির্ধারণ করো।</p>`
  },
  13: {
    topic: "Verbs: Finite, Non-Finite, Gerund vs Participle",
    highlights: [
      "Transitive vs Intransitive (raise/rise, lay/lie, sit/set).",
      "Gerund (verbal noun) vs Present Participle (verbal adjective).",
      "Infinitives: split infinitive, bare infinitive after let/make/bid/see/hear."
    ],
    formulas: [
      { name: "Bare Infinitive After Causative", rule: "Make/Let/Have + Person + Base Verb (V1)", example: "The proctor made him sign the pledge without hesitation." }
    ],
    traps: [
      "'I look forward to hearing from you' — Preposition 'to' থাকা সত্ত্বেও look forward to-এর পর V-ing হয়।"
    ],
    notes: `<p>ক্রিয়াপদের রূপভেদ। জিরান্ড ও পার্টিসিপলের পার্থক্য এবং কজেটিভ ভার্বের ব্যবহারের ওপর গভীর দখল নাও।</p>`
  },
  14: {
    topic: "Tense Masterclass: Time Signals & 'Since' Bridge",
    highlights: [
      "Since as Time Connector: Present Perfect + Since + Simple Past.",
      "Past Perfect with Before & After: Past Perfect before Before, after After.",
      "No sooner had ... than / Scarcely had ... when structure."
    ],
    formulas: [
      { name: "Since Bridge Rule", rule: "Present Perfect + since + Past Indefinite", example: "Many years have elapsed since we graduated from college." },
      { name: "No Sooner Bridge", rule: "No sooner had + Sub + V3 ... than + Past Indefinite", example: "No sooner had the invigilator arrived than the bell rang." }
    ],
    traps: [
      "'No sooner had ... when' ভুল! No sooner-এর সাথে সর্বদা 'than' বসবে।"
    ],
    notes: `<p>কাল ও সময় নির্দেশক সূত্র। Since ও Before/After-এর টেন্স রুল ঢাবির প্রিয় ট্র্যাপ।</p>`
  },
  15: {
    topic: "Subject-Verb Agreement: Proximity & Plural Traps",
    highlights: [
      "Either...or / Neither...nor / Not only...but also (Verb agrees with nearest subject).",
      "As well as / Along with / Together with / Accompanied by (Verb agrees with first subject).",
      "Plural in form but singular in meaning (Physics, Economics, News, Politics)."
    ],
    formulas: [
      { name: "Accompanied-by Concord", rule: "Sub1 + as well as/together with + Sub2 + Verb agreeing with Sub1", example: "The professor, along with his research assistants, is conducting field work." }
    ],
    traps: [
      "'One of the students who...' এখানে who-এর পূর্বে plural students আছে, তাই verb plural হবে!"
    ],
    notes: `<p>কর্তা ও ক্রিয়ার সংগতি। ঢাবি ভর্তি পরীক্ষার সবচেয়ে বেশি মার্কস বহনকারী ব্যাকরণ টপিক।</p>`
  },
  16: {
    topic: "Conditionals & Inversion Masterclass",
    highlights: [
      "1st, 2nd, 3rd and Zero Conditionals.",
      "Negative Inversion: Seldom, Rarely, Never, Hardly, Barely, Not only.",
      "Omission of 'If' (Had I known... / Were I a prince...)."
    ],
    formulas: [
      { name: "3rd Conditional Inversion", rule: "Had + Sub + V3 ..., Sub + would have + V3", example: "Had he prepared meticulously, he would have secured admission." }
    ],
    traps: [
      "ইনভার্শনে সাহায্যকারী ভার্ব সাবজেক্টের আগে চলে আসে; সাধারণ অ্যাসার্টিভ অর্ডার লিখলে শূন্য নম্বর।"
    ],
    notes: `<p>শর্তাধীন বাক্য ও ইনভার্শন কাঠামো। ইনভার্শন থেকে প্রতি বছর ১-২টি এমসিকিউ নিশ্চিত থাকে।</p>`
  },
  17: {
    topic: "Modifiers, Clauses & Parallelism Rules",
    highlights: [
      "Dangling Modifiers and Misplaced Modifiers.",
      "Noun clause, Adjective clause, Adverbial clause identification.",
      "Parallelism: items in series, correlative conjunctions must have identical grammatical form."
    ],
    formulas: [
      { name: "Parallel Structure Rule", rule: "Not only X (adjective) but also Y (adjective)", example: "The debate was neither persuasive nor coherent." }
    ],
    traps: [
      "'Walking down the street, a car hit him' — মারাত্মক ড্যাংলিং মডিফায়ার! গাড়ি হাঁটতে পারে না।"
    ],
    notes: `<p>মডিফায়ার ও প্যারালেল স্ট্রাকচার। লেখার সৌন্দর্য ও ব্যাকরণিক নির্ভুলতার মূল ভিত্তি।</p>`
  },
  18: {
    topic: "Appropriate Prepositions, Phrasal Verbs & Idioms",
    highlights: [
      "Fixed Prepositions: abstain from, adhere to, adjacent to, devoid of, conducive to.",
      "Prepositions with verbs: look into (investigate), call off (cancel), put up with (tolerate).",
      "High-Frequency Idioms: bona fide, apple of discord, at a loss, blue blood."
    ],
    formulas: [
      { name: "Adjective Preposition Collocations", rule: "Devoid of, Senior to, Congruent with, Accustomed to", example: "Smoking is detrimental to health and incompatible with athletic prowess." }
    ],
    traps: [
      "'Prefer ... than' ভুল! সর্বদা 'prefer ... to' ব্যবহার করবে (I prefer reading to chatting)।"
    ],
    notes: `<p>যথাযথ প্রেপোজিশন ও বাগধারা। প্রতিদিন অন্তত ২০টি করে প্রেপোজিশন মুখস্থ ও বাক্যে প্রয়োগ করো।</p>`
  },
  19: {
    topic: "Synonyms, Antonyms & High-Yield Vocab Bank",
    highlights: [
      "GRE / SAT Standard DU Vocabulary: ephemeral, pragmatic, ubiquitous, tenacious, ambivalent.",
      "Root words, prefixes (un-, dis-, in-, non-) and suffixes (-ous, -ful, -less).",
      "Foreign words & legal/literary phrases: alma mater, ad hoc, bona fide, status quo."
    ],
    formulas: [
      { name: "Root Word Decoding", rule: "Bene (good) vs Mal (bad) / Chron (time)", example: "Benevolent (দয়ালু) vs Malevolent (হিংসুটে); Synchronous (একই সময়ের)" }
    ],
    traps: [
      "কনটেক্সচুয়াল অর্থ বুঝবে; ডিকশনারির প্রথম অর্থ সবসময় বাক্যে খাটে না।"
    ],
    notes: `<p>উচ্চ-ফলনশীল শব্দভাণ্ডার। শব্দমুখস্থ করার পাশাপাশি মূল ধাতু ও প্রেক্ষাপট অনুযায়ী অর্থ মনে রাখো।</p>`
  },
  20: {
    topic: "Written English Masterclass (DU 20 Marks)",
    highlights: [
      "Sentence Transformation: Simple, Complex, Compound conversion without changing sense.",
      "Short Composition / Paragraph Writing: Topic sentence, supporting details, concluding sentence.",
      "Translation from Bengali to English: contextual accuracy, tense concordance, passive voice."
    ],
    formulas: [
      { name: "Complex to Simple Transformation", rule: "Since/As clause -> Being / Having + V3", example: "As he was exhausted, he rested -> Being exhausted, he rested." }
    ],
    traps: [
      "অনুবাদে আক্ষরিক অনুবাদের চেয়ে ভাবানুবাদ ও সঠিক ইংরেজি শব্দচয়ন বেশি নম্বর এনে দেয়।"
    ],
    notes: `<p>লিখিত ইংরেজি প্রস্তুতি (২০ নম্বর)। নিয়মিত অনুচ্ছেদ রচনা, ট্রান্সলেশন ও ফ্রি-হ্যান্ড রাইটিং চর্চা করো।</p>`
  }
};

// 12 Poetry & Cotext details for Days 13-20
const poetryDaysMap = {
  13: {
    title: "Day 13: সোনার তরী • Verbs • আন্তর্জাতিক ও আঞ্চলিক সংস্থাসমূহ",
    bangla: {
      topic: "সোনার তরী (রবীন্দ্রনাথ ঠাকুর) ও প্রমিত বানান",
      highlights: [
        "রবীন্দ্রনাথ ঠাকুরের কালজয়ী রূপকধর্মী অমর কবিতা ('সোনার তরী' কাব্যগ্রন্থ, ১৮৯৪)।",
        "শিলাইদহের পদ্মায় বোটে অবস্থানকালে রচিত; মাত্রাবৃত্ত ছন্দ (৮+৫ মাত্রা)।",
        "মহাকালের স্রোতে মানুষের সৃষ্টি বেঁচে থাকে, কিন্তু ব্যক্তিমানুষকে মহাকাল স্থান দেয় না।"
      ],
      traps: [
        "'ঠাঁই নাই, ঠাঁই নাই—ছোটো সে তরী'—মহাকালের সোনার তরী কেবল সোনার ধান (সৃষ্টি) গ্রহণ করে।"
      ],
      notes: `<p>সোনার তরী রবীন্দ্রনাথের দার্শনিক সৃষ্টির চূড়া। কবিতাটির রূপকার্থ ও প্রতীকী ব্যঞ্জনা থেকে ঢাবিতে প্রশ্ন আসে।</p>`,
      duAnalysis: ["রচনার স্থান: শিলাইদহ", "ছন্দ: মাত্রাবৃত্ত ছন্দ"]
    }
  },
  14: {
    title: "Day 14: বিদ্রোহী • Tense Masterclass • বিশ্ব ইতিহাস ও প্রধান বিপ্লবসমূহ",
    bangla: {
      topic: "বিদ্রোহী (কাজী নজরুল ইসলাম) ও প্রয়োগ-অপপ্রয়োগ",
      highlights: [
        "কাজী নজরুল ইসলামের বাংলা সাহিত্যের সর্বশ্রেষ্ঠ দ্রোহ ও মানবমুক্তির কবিতা।",
        "'অগ্নি-বীণা' (১৯২২) কাব্যগ্রন্থের কালজয়ী প্রথম কবিতা; 'বিজলী' পত্রিকায় প্রথম প্রকাশ।",
        "ভারতীয় ও গ্রিক পুরাণের মিথের অপূর্ব সংমিশ্রণে ঔপনিবেশিক শাসনের বিরুদ্ধে বিদ্রোহ।"
      ],
      traps: [
        "'আমি বেদুইন, আমি চেঙ্গিস'—এখানে চেঙ্গিস খান বিধ্বংসী শক্তির প্রতীক হিসেবে ব্যবহৃত হয়েছে।"
      ],
      notes: `<p>মানবমুক্তির অবিচল সংগ্রাম ও আত্মমর্যাদাবোধ। 'বল বীর— বল উন্নত মম শির!' নজরুলের অমর আহ্বান।</p>`,
      duAnalysis: ["প্রকাশিত পত্রিকা: বিজলী (১৯২২)", "কাব্যগ্রন্থ: অগ্নি-বীণা"]
    }
  },
  15: {
    title: "Day 15: প্রতিদান ও তাহারেই পড়ে মনে • Subject-Verb Agreement • পরিবেশ ও জলবায়ু সম্মেলন",
    bangla: {
      topic: "প্রতিদান (জসীমউদ্দীন) ও তাহারেই পড়ে মনে (সুফিয়া কামাল)",
      highlights: [
        "প্রতিদান (জসীমউদ্দীন): 'বালুচর' (১৯৩০) কাব্যগ্রন্থের ক্ষমা ও প্রেমের অনুপম কবিতা।",
        "তাহারেই পড়ে মনে (সুফিয়া কামাল): 'সাঁঝের মায়া' (১৯৩৮) কাব্যগ্রন্থের বিষাদগাথা সংলাপধর্মী কবিতা।",
        "একদিকে শত্রুর প্রতি ভালোবাসা ও ঘর বাঁধার অহিংস দর্শন, অন্যদিকে প্রিয়জন হারানোর তীব্র শূন্যতা।"
      ],
      traps: [
        "সুফিয়া কামালের প্রথম স্বামী সৈয়দ নেহাল হোসেনের মৃত্যুতে কবির অন্তরে যে বিষাদ তা প্রকৃতি বিমুখতায় প্রকাশিত।"
      ],
      notes: `<p>দুটি ভিন্ন ভাবধারার শ্রেষ্ঠ কবিতা। প্রতিদানে নিঃস্বার্থ ত্যাগ ও তাহারেই পড়ে মনে কবিতায় বিষাদ ও নীরবতার সংলাপ।</p>`,
      duAnalysis: ["প্রতিদান কাব্যগ্রন্থ: বালুচর", "তাহারেই পড়ে মনে ছন্দ: অক্ষরবৃত্ত"]
    }
  },
  16: {
    title: "Day 16: আঠারো বছর বয়স ও ফেব্রুয়ারি ১৯৬৯ • Conditionals & Inversion • বিশ্বের রাজধানী ও মুদ্রা",
    bangla: {
      topic: "আঠারো বছর বয়স (সুকান্ত ভট্টাচার্য) ও ফেব্রুয়ারি ১৯৬৯ (শামসুর রাহমান)",
      highlights: [
        "আঠারো বছর বয়স (সুকান্ত ভট্টাচার্য): 'ছাড়পত্র' (১৯৪৮) কাব্যের তারুণ্যের দুর্বার স্পৃহার কবিতা; মাত্রাবৃত্ত ছন্দ।",
        "ফেব্রুয়ারি ১৯৬৯ (শামসুর রাহমান): 'নিজ বাসভূমে' (১৯৭০) কাব্যের গণঅভ্যুত্থান ও ২১-এর চেতনার কবিতা।",
        "তারুণ্যের শক্তি দেশের সকল সংকট ও জড়তা ভেঙে নতুন সূর্য নিয়ে আসে।"
      ],
      traps: [
        "'সালামের হাত থেকে নক্ষত্রের মতো ঝরে অবিরত অবিনাশী বর্ণমালা'—উৎপ্রেক্ষা ও রূপক অলংকার।"
      ],
      notes: `<p>তারুণ্য ও ঐতিহাসিক গণসংগ্রামের অপূর্ব মিলন। সুকান্তের যৌবনবন্দনা এবং শামসুর রাহমানের একাত্তরের রক্তঝরা স্মৃতি।</p>`,
      duAnalysis: ["আঠারো বছর বয়স ছন্দ: মাত্রাবৃত্ত", "ফেব্রুয়ারি ১৯৬৯ উৎস: নিজ বাসভূমে"]
    }
  },
  17: {
    title: "Day 17: বিভীষণের প্রতি মেঘনাদ ও লালসালু • Modifiers & Parallelism • মৌলিক অর্থনীতি ও সমাজবিজ্ঞান",
    bangla: {
      topic: "বিভীষণের প্রতি মেঘনাদ (মাইকেল মধুসূদন দত্ত) ও লালসালু উপন্যাস",
      highlights: [
        "বিভীষণের প্রতি মেঘনাদ (মধুসূদন দত্ত): 'মেঘনাদবধ কাব্য' (১৮৬১) এর ষষ্ঠ সর্গ 'বধ' থেকে সংকলিত অমিত্রাক্ষর ছন্দ।",
        "লালসালু (সৈয়দ ওয়ালীউল্লাহ): ধর্মব্যবসায়ী মজিদের শোষণের বিরুদ্ধে গ্রামীণ বাস্তবতার প্রথম আধুনিক অস্তিত্ববাদী উপন্যাস (১৯৪৮)।",
        "একদিকে দেশপ্রেমিক মেঘনাদের বীরত্ব ও দেশদ্রোহী কাকার বিরুদ্ধে ধিক্কার, অন্যদিকে মজিদের ধর্মীয় ভণ্ডামি।"
      ],
      traps: [
        "'হে পিতৃব্য, তব বাক্যে ইচ্ছি মরিবারে'—মেঘনাদের গভীর লজ্জা ও ক্ষোভের উচ্চারণ।"
      ],
      notes: `<p>বাংলা সাহিত্যের প্রথম সার্থক মহাকাব্যিক অংশ ও প্রথম চেতনাপ্রবাহী সমাজবাস্তব উপন্যাস লালসালুর সম্মিলিত পাঠ।</p>`,
      duAnalysis: ["ছন্দ: ১৪ মাত্রার অমিত্রাক্ষর", "লালসালুর প্রকাশকাল: ১৯৪৮"]
    }
  },
  18: {
    title: "Day 18: আমি কিংবদন্তির কথা বলছি ও ঋতু বর্ণন • Prepositions & Idioms • পৌরনীতি ও সুশাসন",
    bangla: {
      topic: "আমি কিংবদন্তির কথা বলছি (আবু জাফর ওবায়দুল্লাহ) ও ঋতু বর্ণন (আলাওল)",
      highlights: [
        "আমি কিংবদন্তির কথা বলছি (আবু জাফর ওবায়দুল্লাহ): বাঙালির হাজার বছরের লড়াই ও শিকড়ের মহাকাব্যিক গদ্যকবিতা (১৯৮১)।",
        "ঋতু বর্ণন (আলাওল): মধ্যযুগের মহাকবি আলাওলের 'পদ্মাবতী' কাব্যের ষড়ঋতুর মনোমুগ্ধকর কাব্যবর্ণনা।",
        "পূর্বপুরুষের রক্তে কর্ষিত মাটির স্মৃতি ও মধ্যযুগীয় রূপলাবণ্যের ঐতিহ্য।"
      ],
      traps: [
        "'যে কবিতা শুনতে জানে না সে আজন্ম ক্রীতদাস থেকে যাবে'—কাব্য ও স্বাধীনতার সম্পর্ক।"
      ],
      notes: `<p>শিকড় সন্ধানী বাঙালি চেতনা এবং মধ্যযুগের কবি আলাওলের মার্জিত কাব্যরীতির গভীর পাঠ।</p>`,
      duAnalysis: ["আমি কিংবদন্তি রূপক: কর্ষিত জমি ও রক্ত", "আলাওল কোন রাজসভার কবি: আরাকান (রোসাঙ্গ)"]
    }
  },
  19: {
    title: "Day 19: সুচেতনা ও পদ্মা • Synonyms & Antonyms • কম্পিউটার ও তথ্যপ্রযুক্তি",
    bangla: {
      topic: "সুচেতনা (জীবনানন্দ দাশ) ও পদ্মা (ফররুখ আহমদ)",
      highlights: [
        "সুচেতনা (জীবনানন্দ দাশ): 'বনলতা সেন' (১৯৪২) কাব্যের গভীর দার্শনিক ও মানবিক কবিতা; দূরতর শুভদ্বীপের প্রত্যাশা।",
        "পদ্মা (ফররুখ আহমদ): 'সাত সাগরের মাঝি' (১৯৪৪) কাব্যের ভাঙাগড়া ও প্রাণপ্রবাহের রূপক কবিতা; মাত্রাবৃত্ত ছন্দ।",
        "একদিকে শুচিশুদ্ধ আগামীর মানবচেতনা, অন্যদিকে ধ্বংসের বুক চিরে জেগে ওঠা সংগ্রামী প্রাণশক্তি।"
      ],
      traps: [
        "'সুচেতনা, তুমি এক দূরতর দ্বীপ'—এখানে সুচেতনা কোনো মানবী নয়, এক পরম মানবিক কল্যাণের আদর্শ।"
      ],
      notes: `<p>আধুনিক দার্শনিক কবিতা সুচেতনা ও ফররুখ আহমদের ঐতিহ্যবাহী নদীচেতনার অনন্য সাহিত্যিক পাঠ।</p>`,
      duAnalysis: ["সুচেতনা কবি: জীবনানন্দ দাশ", "পদ্মা ছন্দ: মাত্রাবৃত্ত ছন্দ"]
    }
  },
  20: {
    title: "Day 20: প্রত্যাবর্তনের লজ্জা, সিরাজউদ্দৌলা নাটক ও চূড়ান্ত রিভিশন • Written English • সাম্প্রতিক ঘটনাবলি",
    bangla: {
      topic: "প্রত্যাবর্তনের লজ্জা (আল মাহমুদ), সিরাজউদ্দৌলা নাটক সমগ্র ও চূড়ান্ত রিভিশন",
      highlights: [
        "প্রত্যাবর্তনের লজ্জা (আল মাহমুদ): মাটির সান্নিধ্য, শেকড়ে ফেরা এবং নাগরিক কৃত্রিমতার বিরুদ্ধে আত্মঅনুশোচনা।",
        "সিরাজউদ্দৌলা (সিকান্দার আবু জাফর): ঐতিহাসিক ঐতিহাসিক নাটক; ক্লাইভ, মীরজাফর, ঘসেটি বেগমের ষড়যন্ত্র ও দেশপ্রেমের রক্তক্ষরণ (১৯৬৫)।",
        "বাংলা ১ম ও ২য় পত্রের ২৪টি গদ্য-পদ্য, উপন্যাস ও নাটকের পূর্ণাঙ্গ সমন্বিত রিভিশন।"
      ],
      traps: [
        "সিরাজউদ্দৌলা নাটকের অংক সংখ্যা ৪টি এবং দৃশ্য সংখ্যা ১২টি।"
      ],
      notes: `<p>২০ দিনের সমাপনী মাস্টারক্লাস। সিরাজউদ্দৌলার দেশপ্রেম ও আল মাহমুদের মাটির টান দিয়ে পাঠ সমাপ্তি।</p>`,
      duAnalysis: ["নাটকের অংক: ৪টি", "সিরাজউদ্দৌলার প্রকাশ: ১৯৬৫"]
    }
  }
};

// Apply enrichments to all 20 days
ROUTINE_DATA.forEach(d => {
  const dayNum = d.day;

  // Enrich English uniformly
  if (englishEnrichment[dayNum]) {
    const en = englishEnrichment[dayNum];
    d.english.topic = en.topic;
    d.english.highlights = en.highlights;
    d.english.formulas = en.formulas;
    d.english.traps = en.traps;
    d.english.notes = en.notes;
    // ensure rules and memorizeList exist for compatibility
    if (!d.english.rules || d.english.rules.length === 0) {
      d.english.rules = en.formulas.map(f => ({ ruleName: f.name, formula: f.rule, example: f.example, explanation: f.name }));
    }
    if (!d.english.memorizeList) {
      d.english.memorizeList = [{ item: en.topic, meaning: "গুরুত্বপূর্ণ টপিক", example: "Master the concepts." }];
    }
  }

  // Enrich Poetry for Days 13-20
  if (poetryDaysMap[dayNum]) {
    const p = poetryDaysMap[dayNum];
    d.title = p.title;
    d.bangla.topic = p.bangla.topic;
    d.bangla.highlights = p.bangla.highlights;
    d.bangla.traps = p.bangla.traps;
    d.bangla.notes = p.bangla.notes;
    if (p.bangla.duAnalysis) d.bangla.duAnalysis = p.bangla.duAnalysis;
  }

  // Ensure GK uniformity
  if (d.gk) {
    if (!d.gk.highlights || d.gk.highlights.length === 0) {
      d.gk.highlights = [
        `${d.gk.topic} সম্পর্কিত মৌলিক তথ্য ও ঐতিহাসিক প্রেক্ষাপট।`,
        `বিগত বছরসমূহের ঢাবি ভর্তি পরীক্ষায় সর্বাধিক পুনরাবৃত্ত প্রশ্নাবলী।`,
        `সাম্প্রতিক পরিবর্তন ও গুরুত্বপূর্ণ তথ্যসূত্র।`
      ];
    }
    if (!d.gk.factsChart || d.gk.factsChart.length === 0) {
      d.gk.factsChart = [
        { label: "মূল টপিক", value: d.gk.topic.slice(0, 30) },
        { label: "গুরুত্বপূর্ণ সাল/তথ্য", value: "ঢাবি বি ইউনিট স্পেশাল" }
      ];
    }
    if (!d.gk.duTips || d.gk.duTips.length === 0) {
      d.gk.duTips = [
        "ঐতিহাসিক কালানুক্রম ও গুরুত্বপূর্ণ ব্যক্তিত্বদের নাম ভালো করে মনে রাখবে।"
      ];
    }
    if (!d.gk.traps || d.gk.traps.length === 0) {
      d.gk.traps = d.gk.duTips;
    }
    if (!d.gk.notes) {
      d.gk.notes = `<p>${d.gk.topic}-এর উপর গভীর দখল নিশ্চিত করো। বিগত প্রশ্নব্যাংক বারবার রিভিশন দাও।</p>`;
    }
  }

  // Ensure Bangla uniformity for Days 1-12
  if (d.bangla) {
    if (!d.bangla.traps || d.bangla.traps.length === 0) {
      d.bangla.traps = d.bangla.duAnalysis || ["টেক্সটবুকের লাইন ও উদ্ধৃতি থেকে প্রশ্ন আসে।"];
    }
  }
});

// Write updated routine data
const routineFileContent = `// ==========================================================================
// ঢাকা বিশ্ববিদ্যালয় ভর্তি পরীক্ষা ২০২৬-২৭ (বি ইউনিট): পূর্ণাঙ্গ ২০ দিনের রুটিন ডেটাসেট
// ২৪টি সাহিত্যপাঠ (১২টি গদ্য + ১২টি পদ্য) + লালসালু ও সিরাজউদ্দৌলা + ব্যাকরণ + ইংরেজি + জিকে
// ==========================================================================

const ROUTINE_DATA = ${JSON.stringify(ROUTINE_DATA, null, 2)};

if (typeof window !== 'undefined') {
  window.ROUTINE_DATA = ROUTINE_DATA;
}
if (typeof module !== 'undefined') {
  module.exports = { ROUTINE_DATA };
}
`;

fs.writeFileSync(routinePath, routineFileContent, 'utf8');
console.log("✅ Successfully rebuilt data/routine_data.js with all 20 days, 12 prose, 12 poems, and uniform depth!");
