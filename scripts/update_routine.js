const fs = require('fs');
const path = require('path');

const routinePath = path.join(__dirname, '..', 'data', 'routine_data.js');
const { ROUTINE_DATA } = require(routinePath);

const dayUpdates = {
  1: {
    title: 'Day 1: অপরিচিতা (Bangla 1st) + ধ্বনিতত্ত্ব ও উচ্চারণ (Bangla 2nd) + Noun & Determiners (English) + প্রাচীন বাংলা ও জনপদ (GK)',
    badge: 'Day 1 • Foundation',
    schedule: {
      morning: 'Bangla (1st & 2nd): অপরিচিতা (গল্প সমগ্র) + বাংলা উচ্চারণ রীতি',
      midday: 'English: Noun Classification, Countable/Uncountable & Determiners',
      evening: 'GK: প্রাচীন বাংলা ও জনপদ (পুণ্ড্র, গৌড়, বঙ্গ, সমতট)',
      night: 'Practice: বিগত ঢাবি প্রশ্নব্যাংক সলভিং ও রিকল টেস্ট'
    }
  },
  2: {
    title: "Day 2: বিলাসী (Bangla 1st) + ণ-ত্ব ও ষ-ত্ব বিধান (Bangla 2nd) + Pronoun & Prepositions 'A' (English) + মৌর্য, গুপ্ত, পাল ও সেন বংশ (GK)",
    badge: 'Day 2 • Grammar & Empires',
    schedule: {
      morning: 'Bangla (1st & 2nd): বিলাসী (গল্প সমগ্র) + ণ-ত্ব ও ষ-ত্ব বিধান',
      midday: "English: Pronoun Masterclass, Relative Pronouns & Preposition 'A'",
      evening: 'GK: মৌর্য, গুপ্ত, পাল ও সেন বংশের গৌরবোজ্জ্বল ইতিহাস',
      night: 'Practice: বিগত ঢাবি প্রশ্নব্যাংক সলভিং ও রিকল টেস্ট'
    }
  },
  3: {
    title: 'Day 3: আমার পথ (Bangla 1st) + সন্ধি ও বিচ্ছেদ (Bangla 2nd) + Verbs & Gerund vs Participle (English) + সুলতানি আমল ও বারো ভূঁইয়া (GK)',
    badge: 'Day 3 • Verbs & Sultanate',
    schedule: {
      morning: 'Bangla (1st & 2nd): আমার পথ (প্রবন্ধ) + সন্ধি ও বিচ্ছেদ',
      midday: 'English: Verbs, Gerund vs Present Participle & Linking Verbs',
      evening: 'GK: সুলতানি আমল, বাংলার স্বর্ণযুগ ও বারো ভূঁইয়ার প্রতিরোধ',
      night: 'Practice: বিগত ঢাবি প্রশ্নব্যাংক সলভিং ও রিকল টেস্ট'
    }
  },
  4: {
    title: "Day 4: মানব-কল্যাণ (Bangla 1st) + শব্দ ও পদ (Bangla 2nd) + Tenses & Prepositions 'B' (English) + মোঘল আমল ও ব্রিটিশ শাসন (GK)",
    badge: 'Day 4 • Tenses & British Rule',
    schedule: {
      morning: 'Bangla (1st & 2nd): মানব-কল্যাণ (প্রবন্ধ) + শব্দ ও পদ প্রকরণ',
      midday: "English: Tense Mastery, Sequence of Tense & Prepositions 'B'",
      evening: 'GK: মোঘল আমল ও ব্রিটিশ শাসনের সূচনা (১৭৫৭-১৮৫৭)',
      night: 'Practice: বিগত ঢাবি প্রশ্নব্যাংক সলভিং ও রিকল টেস্ট'
    }
  },
  5: {
    title: 'Day 5: মাসি-পিসি (Bangla 1st) + উপসর্গ ও অনুসর্গ (Bangla 2nd) + Subject-Verb Agreement Part 1 (English) + বঙ্গভঙ্গ থেকে ১৯৫২ ভাষা আন্দোলন (GK)',
    badge: 'Day 5 • Language Movement & Grammar',
    schedule: {
      morning: 'Bangla (1st & 2nd): মাসি-পিসি (গল্প সমগ্র) + উপসর্গ ও অনুসর্গ',
      midday: 'English: Subject-Verb Agreement: Part 1 (The First 12 Golden Rules)',
      evening: 'GK: বঙ্গভঙ্গ, দেশভাগ ও ১৯৫২ সালের মহান ভাষা আন্দোলন',
      night: 'Practice: বিগত ঢাবি প্রশ্নব্যাংক সলভিং ও রিকল টেস্ট'
    }
  },
  6: {
    title: 'Day 6: বায়ান্নর দিনগুলো (Bangla 1st) + সমাস পর্ব ১ (Bangla 2nd) + Subject-Verb Agreement Part 2 (English) + যুক্তফ্রন্ট থেকে ১৯৬৯ গণঅভ্যুত্থান (GK)',
    badge: 'Day 6 • Samas & Mass Uprising',
    schedule: {
      morning: 'Bangla (1st & 2nd): বায়ান্নর দিনগুলো + সমাস (দ্বন্দ্ব, দ্বিগু, কর্মধারয়)',
      midday: 'English: Subject-Verb Agreement Part 2 & Right Form of Verbs Formulas',
      evening: 'GK: যুক্তফ্রন্ট, ৬ দফা আন্দোলন ও ১৯৬৯ সালের ঐতিহাসিক গণঅভ্যুত্থান',
      night: 'Practice: বিগত ঢাবি প্রশ্নব্যাংক সলভিং ও রিকল টেস্ট'
    }
  },
  7: {
    title: 'Day 7: রেইনকোট (Bangla 1st) + সমাস পর্ব ২ (Bangla 2nd) + Conditionals Master Matrix (English) + ১৯৭০ নির্বাচন, ৭ মার্চ ও কালরাত (GK)',
    badge: 'Day 7 • Liberation War & Conditionals',
    schedule: {
      morning: 'Bangla (1st & 2nd): রেইনকোট (গল্প সমগ্র) + সমাস (তৎপুরুষ, বহুব্রীহি, অব্যয়ীভাব)',
      midday: 'English: Conditionals Master Matrix (1st, 2nd, 3rd, Mixed & Inversion)',
      evening: 'GK: ১৯৭০ নির্বাচন, ৭ মার্চের ঐতিহাসিক ভাষণ ও কালরাত ২৫ মার্চ',
      night: 'Practice: বিগত ঢাবি প্রশ্নব্যাংক সলভিং ও রিকল টেস্ট'
    }
  },
  8: {
    title: 'Day 8: সোনার তরী (Bangla 1st) + প্রত্যয় সমগ্র (Bangla 2nd) + Subjunctive Mood & Causative Verbs (English) + মুজিবনগর সরকার ও ১১টি সেক্টর (GK)',
    badge: 'Day 8 • Sector Commanders & Pratyay',
    schedule: {
      morning: 'Bangla (1st & 2nd): সোনার তরী (কবিতা সমগ্র) + প্রত্যয় সমগ্র (কৃৎ ও তদ্ধিত)',
      midday: 'English: Subjunctive Mood & Causative Verbs (Masterclass)',
      evening: 'GK: প্রবাসী মুজিবনগর সরকার গঠন, শপথ ও ১১টি সেক্টর বিন্যাস',
      night: 'Practice: বিগত ঢাবি প্রশ্নব্যাংক সলভিং ও রিকল টেস্ট'
    }
  },
  9: {
    title: 'Day 9: বিদ্রোহী (Bangla 1st) + দ্বিরুক্ত শব্দ ও পদদ্বৈত (Bangla 2nd) + Negative Inversion & Modifiers (English) + ৭ জন বীরশ্রেষ্ঠ ও মুক্তিযুদ্ধ (GK)',
    badge: 'Day 9 • Seven Bir Shreshtha & Inversion',
    schedule: {
      morning: 'Bangla (1st & 2nd): বিদ্রোহী (কবিতা সমগ্র) + দ্বিরুক্ত শব্দ ও পদদ্বৈত',
      midday: 'English: Negative Inversion & Modifiers (Dangling & Misplaced)',
      evening: 'GK: বীরশ্রেষ্ঠ ৭ জন (সম্পূর্ণ জীবনী ও সমাধিস্থল), ১৪ ডিসেম্বর ও ১৬ ডিসেম্বর',
      night: 'Practice: বিগত ঢাবি প্রশ্নব্যাংক সলভিং ও রিকল টেস্ট'
    }
  },
  10: {
    title: 'Day 10: প্রতিদান (Bangla 1st) + বাক্য রূপান্তর (Bangla 2nd) + Voice & Narration (English) + গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধান (GK)',
    badge: 'Day 10 • Constitution & Voice',
    schedule: {
      morning: 'Bangla (1st & 2nd): প্রতিদান (কবিতা সমগ্র) + বাক্য রূপান্তর ও পদবিন্যাস',
      midday: 'English: Voice Change & Reported Speech (Narration Transformations)',
      evening: 'GK: গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধান (প্রস্তাবনা, মূলনীতি, অনুচ্ছেদ ও সংশোধনী)',
      night: 'Practice: বিগত ঢাবি প্রশ্নব্যাংক সলভিং ও রিকল টেস্ট'
    }
  },
  11: {
    title: 'Day 11: তাহারেই পড়ে মনে (Bangla 1st) + বাচ্য ও বাচ্য পরিবর্তন (Bangla 2nd) + Clauses & Parallelism (English) + শাসনব্যবস্থা, সংসদ ও জাতীয় প্রতীক (GK)',
    badge: 'Day 11 • Clauses & Governance',
    schedule: {
      morning: 'Bangla (1st & 2nd): তাহারেই পড়ে মনে (কবিতা সমগ্র) + বাচ্য ও বাচ্য পরিবর্তন',
      midday: 'English: Clauses (Noun, Adjective, Adverbial) & Parallelism Rules',
      evening: 'GK: বাংলাদেশের শাসনব্যবস্থা, জাতীয় সংসদ, বিচার বিভাগ ও জাতীয় প্রতীক',
      night: 'Practice: বিগত ঢাবি প্রশ্নব্যাংক সলভিং ও রিকল টেস্ট'
    }
  },
  12: {
    title: 'Day 12: আঠারো বছর বয়স (Bangla 1st) + বিরাম চিহ্ন (Bangla 2nd) + Idioms & Phrases Top 150 (English) + অর্থনীতি ও মেগা প্রকল্পসমূহ (GK)',
    badge: 'Day 12 • Economy & Idioms',
    schedule: {
      morning: 'Bangla (1st & 2nd): আঠারো বছর বয়স (কবিতা সমগ্র) + বিরাম চিহ্ন',
      midday: 'English: Top High-Frequency Idioms & Phrases (DU Repeated Bank)',
      evening: 'GK: বাংলাদেশের অর্থনীতি, বাজেট ও জাতীয় মেগা প্রকল্পসমূহ',
      night: 'Practice: বিগত ঢাবি প্রশ্নব্যাংক সলভিং ও রিকল টেস্ট'
    }
  },
  13: {
    title: 'Day 13: ফেব্রুয়ারি ১৯৬৯ (Bangla 1st) + প্রমিত বানান (Bangla 2nd) + Appropriate Prepositions (English) + নদ-নদী, উপজাতি ও সীমানা (GK)',
    badge: 'Day 13 • Geography & Prepositions',
    schedule: {
      morning: 'Bangla (1st & 2nd): ফেব্রুয়ারি ১৯৬৯ (কবিতা সমগ্র) + প্রমিত বাংলা বানান',
      midday: 'English: High-Frequency Appropriate Prepositions (Mega List from Exam Book)',
      evening: 'GK: বাংলাদেশের নদ-নদী, উৎপত্তিস্থল, উপজাতি ও সমুদ্রসীমা বিজয়',
      night: 'Practice: বিগত ঢাবি প্রশ্নব্যাংক সলভিং ও রিকল টেস্ট'
    }
  },
  14: {
    title: 'Day 14: আমি কিংবদন্তির কথা বলছি (Bangla 1st) + প্রয়োগ-অপপ্রয়োগ (Bangla 2nd) + Confusing Words & Spellings (English) + জাতিসংঘ ও আন্তর্জাতিক আদালত (GK)',
    badge: 'Day 14 • UN & Word Usage',
    schedule: {
      morning: 'Bangla (1st & 2nd): আমি কিংবদন্তির কথা বলছি + প্রয়োগ-অপপ্রয়োগ',
      midday: 'English: Tricky Spellings & Confusing Words (Competitive Exam Bank)',
      evening: 'GK: জাতিসংঘ সমগ্র, নিরাপত্তা পরিষদ, আন্তর্জাতিক আদালত (ICJ) ও অঙ্গসংগঠন',
      night: 'Practice: বিগত ঢাবি প্রশ্নব্যাংক সলভিং ও রিকল টেস্ট'
    }
  },
  15: {
    title: 'Day 15: সিরাজউদ্দৌলা অঙ্ক ১ ও ২ (Bangla 1st) + এককথায় প্রকাশ ও পরিভাষা (Bangla 2nd) + One Word Substitution & Analogies (English) + আন্তর্জাতিক সংস্থা ও জোট (GK)',
    badge: 'Day 15 • Sirajuddaula Act 1-2 & Analogies',
    schedule: {
      morning: 'Bangla (1st & 2nd): সিরাজউদ্দৌলা (অঙ্ক ১ ও ২) + এককথায় প্রকাশ ও পরিভাষা',
      midday: 'English: One Word Substitution & Analogies (DU Special Strategy)',
      evening: 'GK: আন্তর্জাতিক ও আঞ্চলিক সংস্থা (SAARC, ASEAN, BRICS, NATO, EU, BIMSTEC)',
      night: 'Practice: বিগত ঢাবি প্রশ্নব্যাংক সলভিং ও রিকল টেস্ট'
    }
  },
  16: {
    title: 'Day 16: সিরাজউদ্দৌলা অঙ্ক ৩ ও ৪ (Bangla 1st) + বাগধারা ও প্রবাদ (Bangla 2nd) + Figures of Speech (English) + আন্তর্জাতিক সীমারেখা ও প্রণালী (GK)',
    badge: 'Day 16 • Sirajuddaula Act 3-4 & Borders',
    schedule: {
      morning: 'Bangla (1st & 2nd): সিরাজউদ্দৌলা নাটক (অঙ্ক ৩ ও ৪) + বাগধারা ও প্রবাদ-প্রবচন',
      midday: 'English: Figures of Speech & Literary Devices (DU English Special)',
      evening: 'GK: আন্তর্জাতিক সীমারেখা, বিখ্যাত প্রণালী ও আন্তর্জাতিক জলবায়ু চুক্তি',
      night: 'Practice: বিগত ঢাবি প্রশ্নব্যাংক সলভিং ও রিকল টেস্ট'
    }
  },
  17: {
    title: 'Day 17: লালসালু পর্ব ১ (Bangla 1st) + সমার্থক শব্দ (Bangla 2nd) + Reading Comprehension (English) + প্রধান বিপ্লব ও বিশ্বযুদ্ধ (GK)',
    badge: 'Day 17 • Lalsalu Part 1 & World Wars',
    schedule: {
      morning: 'Bangla (1st & 2nd): লালসালু উপন্যাস (প্রথম অংশ) + সমার্থক ও প্রতিশব্দ',
      midday: 'English: Reading Comprehension Techniques & Question Types',
      evening: 'GK: বিশ্বের প্রধান বিপ্লবসমূহ, ১ম ও ২য় বিশ্বযুদ্ধ এবং স্নায়ুযুদ্ধ',
      night: 'Practice: বিগত ঢাবি প্রশ্নব্যাংক সলভিং ও রিকল টেস্ট'
    }
  },
  18: {
    title: 'Day 18: লালসালু সমাপ্তি (Bangla 1st) + বিপরীত শব্দ (Bangla 2nd) + Synonyms & Antonyms Elimination (English) + নোবেল পুরস্কার ও চুক্তি (GK)',
    badge: 'Day 18 • Lalsalu Part 2 & Nobel Prizes',
    schedule: {
      morning: 'Bangla (1st & 2nd): লালসালু উপন্যাস (শেষাংশ) + বিপরীতার্থক শব্দ',
      midday: 'English: Synonyms & Antonyms Strategy via Latin/Greek Roots',
      evening: 'GK: নোবেল পুরস্কার সমগ্র (ইতিহাস ও বিশিষ্ট বিজয়ী) এবং আন্তর্জাতিক চুক্তি',
      night: 'Practice: বিগত ঢাবি প্রশ্নব্যাংক সলভিং ও রিকল টেস্ট'
    }
  },
  19: {
    title: 'Day 19: বাংলা পূর্ণাঙ্গ রিভিশন (Bangla 1st & 2nd) + Special Traps & Rules (English) + সাম্প্রতিক তথ্যকোষ ও মেগা মাইলফলক (GK)',
    badge: 'Day 19 • Ultimate Revision Capsule',
    schedule: {
      morning: 'Bangla (1st & 2nd): বাংলা ১ম ও ২য় পত্রের আলটিমেট রিভিশন ক্যাপসুল',
      midday: 'English: DU English Top 20 Examination Traps & Rules',
      evening: 'GK: সাম্প্রতিক বাংলাদেশ ও আন্তর্জাতিক তথ্যকোষ ও মেগা মাইলফলক',
      night: 'Practice: বিগত ঢাবি প্রশ্নব্যাংক সলভিং ও রিকল টেস্ট'
    }
  },
  20: {
    title: 'Day 20: ঢাবি গ্র্যান্ড ফাইনাল মেগা মডেল টেস্ট (DU Grand Final Mega Model Test)',
    badge: 'Day 20 • Grand Final Exam',
    schedule: {
      morning: 'Bangla: বাংলা চূড়ান্ত পরীক্ষা কৌশল ও ওএমআর ফিলিং হ্যাকস',
      midday: 'English: English Strategy: Elimination & Time Management',
      evening: 'GK: সাধারণ জ্ঞান চূড়ান্ত কৌশল ও আত্মবিশ্বাস সেশন',
      night: 'Practice: পূর্ণাঙ্গ ১০০ নম্বরের গ্র্যান্ড ফাইনাল মেগা টেস্ট'
    }
  }
};

ROUTINE_DATA.forEach(d => {
  if (dayUpdates[d.day]) {
    const upd = dayUpdates[d.day];
    d.title = upd.title;
    d.badge = upd.badge;
    d.duration = 'Self-Paced Study';
    d.schedule = upd.schedule;
  }
});

const fileHeader = `// ==========================================================================
// ২০ দিনের পূর্ণাঙ্গ স্টাডি রুটিন ও মেগা রোডম্যাপ ডেটাসেট (ROUTINE_DATA)
// ৩টি বইয়ের ১০০% সিলেবাস + বিগত ১৭ বছরের ঢাবি প্রশ্নব্যাংক
// ==========================================================================

const ROUTINE_DATA = `;

const fileFooter = `;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ROUTINE_DATA };
}
`;

fs.writeFileSync(routinePath, fileHeader + JSON.stringify(ROUTINE_DATA, null, 2) + fileFooter, 'utf8');
console.log('✅ Updated ROUTINE_DATA successfully.');
