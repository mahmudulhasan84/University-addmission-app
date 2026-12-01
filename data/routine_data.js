// ==========================================================================
// ঢাকা বিশ্ববিদ্যালয় ভর্তি পরীক্ষা ২০২৬-২৭ (বি ইউনিট): পূর্ণাঙ্গ ২০ দিনের রুটিন ডেটাসেট
// ২৪টি সাহিত্যপাঠ (১২টি গদ্য + ১২টি পদ্য) + লালসালু ও সিরাজউদ্দৌলা + ব্যাকরণ + ইংরেজি + জিকে
// ==========================================================================

const ROUTINE_DATA = [
  {
    "day": 1,
    "title": "Day 1: অপরিচিতা • EFT Unit 1 • প্রাচীন বাংলার ইতিহাস, ভূপ্রকৃতি ও বঙ্গ জনপদ সমগ্র",
    "badge": "Day 1 • Target 100",
    "schedule": {
      "morning": "Bangla: অপরিচিতা (রবীন্দ্রনাথ ঠাকুর) (মূল পাঠ, স্লাইড ও সংলাপ)",
      "midday": "English: EFT Unit 1: Education and Life (নোটস ও প্র্যাকটিস)",
      "evening": "GK: প্রাচীন বাংলার ইতিহাস, ভূপ্রকৃতি ও বঙ্গ জনপদ সমগ্র (তথ্য ও অতীত প্রশ্ন)",
      "night": "Practice: বিগত বছরের ঢাবি বি ইউনিট প্রশ্ন সলভিং ও রিকল টেস্ট"
    },
    "bangla": {
      "topic": "অপরিচিতা (রবীন্দ্রনাথ ঠাকুর)",
      "highlights": [
        "যৌতুকপ্রথার বিরুদ্ধে কল্যাণীর বলিষ্ঠ আত্মমর্যাদাবোধ ও অনুপমের আত্মদহন।",
        "রবীন্দ্রনাথ ঠাকুরের 'সবুজ পত্র' পত্রিকায় ১৩২১ বঙ্গাব্দে (১৯১৬) প্রথম প্রকাশিত।",
        "অনুপম, মামা, শম্ভুনাথ সেন, হরিশ, বিনু দাদা ও কল্যাণীর মানসিকতার দ্বন্দ্ব।"
      ],
      "notes": "<div class=\"routine-topic-block\"><h4>১. অপরিচিতা (রবীন্দ্রনাথ ঠাকুর) - মূল বিষয়বস্তু:</h4><p>যৌতুকপ্রথার বিরুদ্ধে এক তেজস্বিনী তরুণী কল্যাণীর আত্মমর্যাদাবোধ ও অনুপমের আত্মদহনের আধুনিক ছোটগল্প।</p></div>",
      "duAnalysis": [
        "অনুপমের বয়স বিয়ের সময় ছিল ২৩, বর্তমানে ২৭ বছর।",
        "শম্ভুনাথ সেন কানপুরের বিখ্যাত ও আত্মমর্যাদাবান চিকিৎসক ছিলেন।"
      ],
      "traps": [
        "অনুপমের বয়স বিয়ের সময় ছিল ২৩, বর্তমানে ২৭ বছর।",
        "শম্ভুনাথ সেন কানপুরের বিখ্যাত ও আত্মমর্যাদাবান চিকিৎসক ছিলেন।"
      ]
    },
    "english": {
      "topic": "EFT Unit 1: Education and Life",
      "rules": [
        {
          "ruleName": "EFT Unit 1: Education and Life",
          "formula": "The Parrot's Tale, Civic Engagement & Academic Values",
          "explanation": "Reading comprehension on Rabindranath's The Parrot's Tale, education systems, humanistic values and civil rights.",
          "example": "Identify the correct contextual usage in DU admission questions."
        }
      ],
      "memorizeList": [
        {
          "item": "Contextual Vocab",
          "meaning": "প্রাসঙ্গিক শব্দকোষ",
          "example": "Master the academic terminology."
        }
      ],
      "duTraps": [
        "Avoid common traps in sentence transformation and preposition collocations."
      ],
      "highlights": [
        "The Parrot's Tale (রবীন্দ্রনাথ ঠাকুর): তোতাকাহিনী ও মুখস্থ শিক্ষার অন্ধ কুফল।",
        "Civic Engagement & Academic Values: নাগরিক দায়বদ্ধতা ও মানবিক মূল্যবোধ।",
        "Academic Terminology: contextual vocabulary (pedagogy, indoctrinate, empirical)।"
      ],
      "formulas": [
        {
          "name": "Contextual Vocab Rule",
          "rule": "Word meaning changes based on academic context",
          "example": "The faculty (মানসিক ক্ষমতা) vs The university faculty (শিক্ষকমণ্ডলী)"
        }
      ],
      "traps": [
        "ভর্তি পরীক্ষায় 'The Parrot's Tale' রূপক থেকে রবীন্দ্রনাথের শিক্ষাদর্শন সম্পর্কিত প্রশ্ন আসে।"
      ],
      "notes": "<p>EFT ১ম ইউনিটের মূল ফোকাস শিক্ষা ও মানবজীবন। তোতাকাহিনীর রূপক ও শিক্ষার প্রকৃত লক্ষ্য নিয়ে ঢাবিতে রিডিং কম্প্রিহেনশন আসে।</p>"
    },
    "gk": {
      "topic": "প্রাচীন বাংলার ইতিহাস, ভূপ্রকৃতি ও বঙ্গ জনপদ সমগ্র",
      "highlights": [
        "মহাস্থানগড়ের ব্রাহ্মী শিলালিপি, প্রাচীন বাংলার ১৬টি জনপদ, শশাঙ্কের কর্ণসুবর্ণ ও ভূপ্রকৃতি।",
        "Alal's GK Final Suggestion থেকে সংকলিত উচ্চমূল্যের প্রশ্নোত্তর।"
      ],
      "factsChart": [
        {
          "label": "মূল বিষয়",
          "value": "প্রাচীন বাংলার ইতিহাস, ভূপ্রকৃতি ও বঙ্গ জনপদ সমগ্র"
        },
        {
          "label": "ফোকাস এরিয়া",
          "value": "পুণ্ড্র, গৌড়, বঙ্গ, সমতট, হরিকেল ও মহাস্থানগড়"
        }
      ],
      "duTips": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "traps": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "notes": "<p>প্রাচীন বাংলার ইতিহাস, ভূপ্রকৃতি ও বঙ্গ জনপদ সমগ্র-এর উপর গভীর দখল নিশ্চিত করো। বিগত প্রশ্নব্যাংক বারবার রিভিশন দাও।</p>"
    },
    "dayQuizIds": [
      "du_b_2024_bn_03",
      "du_b_2024_bn_08",
      "du_b_2024_gk_02",
      "du_b_2024_gk_03",
      "du_b_2023_bn_01",
      "du_b_2023_bn_13",
      "du_b_2023_gk_22",
      "du_b_2022_bn_05",
      "du_b_2021_bn_12",
      "du_b_2021_bn_15",
      "du_b_2020_gk_13",
      "du_b_2019_bn_04",
      "du_b_2017_bn_05",
      "du_b_2015_bn_01",
      "du_d_2019_bn_01",
      "du_b_2011_bn_02",
      "du_d_2012_bn_01",
      "du_d_2009_bn_01",
      "du_b_2008_gk_04"
    ]
  },
  {
    "day": 2,
    "title": "Day 2: বিলাসী • EFT Unit 2 • মৌর্য, গুপ্ত, পাল ও সেন রাজবংশ এবং মুসলিম শাসন",
    "badge": "Day 2 • Target 100",
    "schedule": {
      "morning": "Bangla: বিলাসী (শরৎচন্দ্র চট্টোপাধ্যায়) (মূল পাঠ, স্লাইড ও সংলাপ)",
      "midday": "English: EFT Unit 2: Art and Craft (নোটস ও প্র্যাকটিস)",
      "evening": "GK: মৌর্য, গুপ্ত, পাল ও সেন রাজবংশ এবং মুসলিম শাসন (তথ্য ও অতীত প্রশ্ন)",
      "night": "Practice: বিগত বছরের ঢাবি বি ইউনিট প্রশ্ন সলভিং ও রিকল টেস্ট"
    },
    "bangla": {
      "topic": "বিলাসী (শরৎচন্দ্র চট্টোপাধ্যায়)",
      "highlights": [
        "শরৎচন্দ্র চট্টোপাধ্যায়ের কালজয়ী সমাজবাস্তবতা ও প্রেমের ছোটগল্প।",
        "'ভারতী' পত্রিকায় প্রথম প্রকাশিত (১৩২৫ বঙ্গাব্দ)।",
        "ন্যুড়া চরিত্রের বয়ানে মৃত্যুঞ্জয় ও সাপুড়ের মেয়ে বিলাসীর আত্মত্যাগের কাহিনী।"
      ],
      "notes": "<div class=\"routine-topic-block\"><h4>১. বিলাসী (শরৎচন্দ্র চট্টোপাধ্যায়) - মূল বিষয়বস্তু:</h4><p>অস্পৃশ্যতা ও জাতপাতের ঊর্ধ্বে উঠে ভালোবাসার এক অবিস্মরণীয় আখ্যান।</p></div>",
      "duAnalysis": [
        "বিলাসীর আত্মাহুতি ও মৃত্যুঞ্জয়ের অকালমৃত্যু সমকালীন সমাজের নিষ্ঠুরতার দলিল।",
        "ন্যাড়া শরৎচন্দ্রের নিজের জীবনের ছায়া অবলম্বনে সৃষ্ট চরিত্র।"
      ],
      "traps": [
        "বিলাসীর আত্মাহুতি ও মৃত্যুঞ্জয়ের অকালমৃত্যু সমকালীন সমাজের নিষ্ঠুরতার দলিল।",
        "ন্যাড়া শরৎচন্দ্রের নিজের জীবনের ছায়া অবলম্বনে সৃষ্ট চরিত্র।"
      ]
    },
    "english": {
      "topic": "EFT Unit 2: Art and Craft",
      "rules": [
        {
          "ruleName": "EFT Unit 2: Art and Craft",
          "formula": "Folk Music, Traditional Crafts & Aesthetics",
          "explanation": "Artistic heritage of Bangladesh, Nakshi Kantha, terracotta, folk singers and cultural preservation.",
          "example": "Identify the correct contextual usage in DU admission questions."
        }
      ],
      "memorizeList": [
        {
          "item": "Contextual Vocab",
          "meaning": "প্রাসঙ্গিক শব্দকোষ",
          "example": "Master the academic terminology."
        }
      ],
      "duTraps": [
        "Avoid common traps in sentence transformation and preposition collocations."
      ],
      "highlights": [
        "Nakshi Kantha: folk art tradition, motifs and heritage of Jasimuddin.",
        "Crafts in our Time: artisanal industry, socio-economic challenges.",
        "Art terminology: aesthetic, quintessential, indigenous, intricate motifs."
      ],
      "formulas": [
        {
          "name": "Participle Adjectives",
          "rule": "Noun modifying with -ed (passive) vs -ing (active)",
          "example": "intricately embroidered quilt (নকশী কাঁথা)"
        }
      ],
      "traps": [
        "'Nakshi Kantha' প্যাসেজের সমার্থক শব্দ (indigenous, authentic) ভালো করে পড়তে হবে।"
      ],
      "notes": "<p>নকশী কাঁথা ও লোকশিল্পের ঐতিহ্য। শিল্প ও কারুশিল্পের পরিভাষা ও সমার্থক শব্দ মুখস্থ করো।</p>"
    },
    "gk": {
      "topic": "মৌর্য, গুপ্ত, পাল ও সেন রাজবংশ এবং মুসলিম শাসন",
      "highlights": [
        "বাংলার প্রাচীন সাম্রাজ্য, পাল বংশের ৪০০ বছরের শাসন, সেন বংশ ও ১২০৪ সালে মুসলিম বিজয়ের সূচনা।",
        "Alal's GK Final Suggestion থেকে সংকলিত উচ্চমূল্যের প্রশ্নোত্তর।"
      ],
      "factsChart": [
        {
          "label": "মূল বিষয়",
          "value": "মৌর্য, গুপ্ত, পাল ও সেন রাজবংশ এবং মুসলিম শাসন"
        },
        {
          "label": "ফোকাস এরিয়া",
          "value": "মাৎস্যন্যায়, গোপাল, ধর্মপাল, লক্ষণ সেন ও ইখতিয়ার উদ্দিন"
        }
      ],
      "duTips": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "traps": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "notes": "<p>মৌর্য, গুপ্ত, পাল ও সেন রাজবংশ এবং মুসলিম শাসন-এর উপর গভীর দখল নিশ্চিত করো। বিগত প্রশ্নব্যাংক বারবার রিভিশন দাও।</p>"
    },
    "dayQuizIds": [
      "du_b_2024_bn_03",
      "du_b_2024_bn_08",
      "du_b_2024_gk_02",
      "du_b_2024_gk_03",
      "du_b_2023_bn_01",
      "du_b_2023_bn_13",
      "du_b_2023_gk_22",
      "du_b_2022_bn_05",
      "du_b_2021_bn_12",
      "du_b_2021_bn_15",
      "du_b_2020_gk_13",
      "du_b_2019_bn_04",
      "du_b_2017_bn_05",
      "du_b_2015_bn_01",
      "du_d_2019_bn_01",
      "du_b_2011_bn_02",
      "du_d_2012_bn_01",
      "du_d_2009_bn_01",
      "du_b_2008_gk_04"
    ]
  },
  {
    "day": 3,
    "title": "Day 3: বাংলার নব লেখকদিগের প্রতি নিবেদন • EFT Unit 3 • ব্রিটিশ বিরোধী আন্দোলন, ১৯০৫ বঙ্গভঙ্গ ও স্বাধিকার",
    "badge": "Day 3 • Target 100",
    "schedule": {
      "morning": "Bangla: বাংলার নব লেখকদিগের প্রতি নিবেদন (বঙ্কিমচন্দ্র চট্টোপাধ্যায়) (মূল পাঠ, স্লাইড ও সংলাপ)",
      "midday": "English: EFT Unit 3: Myths and Literature (নোটস ও প্র্যাকটিস)",
      "evening": "GK: ব্রিটিশ বিরোধী আন্দোলন, ১৯০৫ বঙ্গভঙ্গ ও স্বাধিকার (তথ্য ও অতীত প্রশ্ন)",
      "night": "Practice: বিগত বছরের ঢাবি বি ইউনিট প্রশ্ন সলভিং ও রিকল টেস্ট"
    },
    "bangla": {
      "topic": "বাংলার নব লেখকদিগের প্রতি নিবেদন (বঙ্কিমচন্দ্র চট্টোপাধ্যায়)",
      "highlights": [
        "বঙ্কিমচন্দ্র চট্টোপাধ্যায় রচিত নবীন লেখকদের জন্য ১৩টি স্বর্ণসূত্র বা দিকনির্দেশনা।",
        "'বিবিধ প্রবন্ধ' (১৮৯২) গ্রন্থ থেকে সংকলিত।",
        "যশ বা অর্থের জন্য না লিখে মানবকল্যাণ ও সত্যনিষ্ঠার জন্য লেখার আহ্বান।"
      ],
      "notes": "<div class=\"routine-topic-block\"><h4>১. বাংলার নব লেখকদিগের প্রতি নিবেদন - মূল বিষয়বস্তু:</h4><p>বঙ্কিমচন্দ্রের কালজয়ী নির্দেশনামূলক প্রবন্ধ যা সাহিত্যের উদ্দেশ্য স্পষ্ট করে।</p></div>",
      "duAnalysis": [
        "প্রবন্ধে মোট উপদেশ কয়টি? উত্তর: ১৩টি।",
        "'যশের জন্য লিখিবেন না'—বঙ্কিমচন্দ্রের প্রথম উপদেশ।"
      ],
      "traps": [
        "প্রবন্ধে মোট উপদেশ কয়টি? উত্তর: ১৩টি।",
        "'যশের জন্য লিখিবেন না'—বঙ্কিমচন্দ্রের প্রথম উপদেশ।"
      ]
    },
    "english": {
      "topic": "EFT Unit 3: Myths and Literature",
      "rules": [
        {
          "ruleName": "EFT Unit 3: Myths and Literature",
          "formula": "Icarus & Daedalus, Gazi Pir & Legend of Hercules",
          "explanation": "Classical Greek myths and Bengali folklore, literary devices, symbolism and allegorical meanings.",
          "example": "Identify the correct contextual usage in DU admission questions."
        }
      ],
      "memorizeList": [
        {
          "item": "Contextual Vocab",
          "meaning": "প্রাসঙ্গিক শব্দকোষ",
          "example": "Master the academic terminology."
        }
      ],
      "duTraps": [
        "Avoid common traps in sentence transformation and preposition collocations."
      ],
      "highlights": [
        "Greek Myths: Icarus and Daedalus (hubris, waxen wings, warning).",
        "The Legend of Gazi: Sundarbans tiger lore and communal harmony.",
        "Literary allusions: hubris, tragic flaw, archetype, folklore."
      ],
      "formulas": [
        {
          "name": "Conditional Allusions",
          "rule": "Had + Sub + V3 (unreal past in myths)",
          "example": "Had Icarus listened to his father, he would not have fallen."
        }
      ],
      "traps": [
        "Icarus-এর গল্পে 'Hubris' শব্দের অর্থ 'অহংকার বা মাত্রাতিরিক্ত আত্মবিশ্বাস'। এটি বারবার ঢাবিতে এসেছে।"
      ],
      "notes": "<p>মিথ ও লোককাহিনীর সাহিত্যিক রূপ। ইকারাসের পতনের রূপক ও গাজীর লোকগাথা ভালোভাবে আয়ত্ত করো।</p>"
    },
    "gk": {
      "topic": "ব্রিটিশ বিরোধী আন্দোলন, ১৯০৫ বঙ্গভঙ্গ ও স্বাধিকার",
      "highlights": [
        "উপমহাদেশে ব্রিটিশ ঔপনিবেশিক শাসন, তিতুমীরের বাঁশের কেল্লা, বঙ্গভঙ্গ আন্দোলন ও মুসলমানদের জাগরণ।",
        "Alal's GK Final Suggestion থেকে সংকলিত উচ্চমূল্যের প্রশ্নোত্তর।"
      ],
      "factsChart": [
        {
          "label": "মূল বিষয়",
          "value": "ব্রিটিশ বিরোধী আন্দোলন, ১৯০৫ বঙ্গভঙ্গ ও স্বাধিকার"
        },
        {
          "label": "ফোকাস এরিয়া",
          "value": "সিপাহি বিদ্রোহ ১৮৫৭, লর্ড কার্জন, বঙ্গভঙ্গ রদ ১৯১১ ও লাহোর প্রস্তাব"
        }
      ],
      "duTips": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "traps": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "notes": "<p>ব্রিটিশ বিরোধী আন্দোলন, ১৯০৫ বঙ্গভঙ্গ ও স্বাধিকার-এর উপর গভীর দখল নিশ্চিত করো। বিগত প্রশ্নব্যাংক বারবার রিভিশন দাও।</p>"
    },
    "dayQuizIds": [
      "du_b_2024_bn_03",
      "du_b_2024_bn_08",
      "du_b_2024_gk_02",
      "du_b_2024_gk_03",
      "du_b_2023_bn_01",
      "du_b_2023_bn_13",
      "du_b_2023_gk_22",
      "du_b_2022_bn_05",
      "du_b_2021_bn_12",
      "du_b_2021_bn_15",
      "du_b_2020_gk_13",
      "du_b_2019_bn_04",
      "du_b_2017_bn_05",
      "du_b_2015_bn_01",
      "du_d_2019_bn_01",
      "du_b_2011_bn_02",
      "du_d_2012_bn_01",
      "du_d_2009_bn_01",
      "du_b_2008_gk_04"
    ]
  },
  {
    "day": 4,
    "title": "Day 4: সাহিত্যে খেলা • EFT Unit 4 • ১৯৪৭-১৯৭১: ভাষা আন্দোলন, যুক্তফ্রন্ট, ৬ দফা ও ৬৯-এর গণঅভ্যুত্থান",
    "badge": "Day 4 • Target 100",
    "schedule": {
      "morning": "Bangla: সাহিত্যে খেলা (প্রমথ চৌধুরী) (মূল পাঠ, স্লাইড ও সংলাপ)",
      "midday": "English: EFT Unit 4: History & Speeches (নোটস ও প্র্যাকটিস)",
      "evening": "GK: ১৯৪৭-১৯৭১: ভাষা আন্দোলন, যুক্তফ্রন্ট, ৬ দফা ও ৬৯-এর গণঅভ্যুত্থান (তথ্য ও অতীত প্রশ্ন)",
      "night": "Practice: বিগত বছরের ঢাবি বি ইউনিট প্রশ্ন সলভিং ও রিকল টেস্ট"
    },
    "bangla": {
      "topic": "সাহিত্যে খেলা (প্রমথ চৌধুরী)",
      "highlights": [
        "প্রমথ চৌধুরীর চলিত গদ্যরীতির অন্যতম প্রবক্তা ও সাহিত্যভাবনামূলক প্রবন্ধ।",
        "সাহিত্যের কাজ কাউকে উপদেশ দেওয়া নয়, আনন্দ দান ও মনের খেলা জাগানো।",
        "বীরবলি ধারার শাণিত বুদ্ধিদীপ্ত যুক্তি ও রস।"
      ],
      "notes": "<div class=\"routine-topic-block\"><h4>১. সাহিত্যে খেলা (প্রমথ চৌধুরী) - মূল বিষয়বস্তু:</h4><p>সাহিত্যচর্চাকে মানুষের মনের স্বাধীন খেলা ও মুক্তির উপায় হিসেবে চিহ্নিত করা হয়েছে।</p></div>",
      "duAnalysis": [
        "প্রমথ চৌধুরীর ছদ্মনাম ছিল 'বীরবল'।",
        "'সবুজ পত্র' (১৯১৪) পত্রিকার প্রতিষ্ঠাতা সম্পাদক ছিলেন তিনি।"
      ],
      "traps": [
        "প্রমথ চৌধুরীর ছদ্মনাম ছিল 'বীরবল'।",
        "'সবুজ পত্র' (১৯১৪) পত্রিকার প্রতিষ্ঠাতা সম্পাদক ছিলেন তিনি।"
      ]
    },
    "english": {
      "topic": "EFT Unit 4: History & Speeches",
      "rules": [
        {
          "ruleName": "EFT Unit 4: History & Speeches",
          "formula": "7th March Speech, 1971 Non-Cooperation & Nelson Mandela",
          "explanation": "Historical speeches that changed the world, freedom struggles, leadership and human emancipation.",
          "example": "Identify the correct contextual usage in DU admission questions."
        }
      ],
      "memorizeList": [
        {
          "item": "Contextual Vocab",
          "meaning": "প্রাসঙ্গিক শব্দকোষ",
          "example": "Master the academic terminology."
        }
      ],
      "duTraps": [
        "Avoid common traps in sentence transformation and preposition collocations."
      ],
      "highlights": [
        "The Historic 7th March Speech: Sheikh Mujibur Rahman's speech analysis.",
        "Nelson Mandela: Two Decades of Freedom, apartheid struggle, reconciliation.",
        "Rhetorical devices: anaphora, antithesis, parallel phrasing, cadence."
      ],
      "formulas": [
        {
          "name": "Subjunctive in Directives",
          "rule": "Demand/Order/Insist + that + Sub + base V",
          "example": "The people demanded that martial law be withdrawn."
        }
      ],
      "traps": [
        "৭ই মার্চের ঐতিহাসিক ভাষণের ইংরেজি অনুবাদ ও ইউনেস্কো স্বীকৃতির সাল (২০১৭) ভুল করা যাবে না।"
      ],
      "notes": "<p>ঐতিহাসিক ভাষণ ও মুক্তির সংগ্রাম। নেলসন ম্যান্ডেলা ও বঙ্গবন্ধু শেখ মুজিবুর রহমানের কালজয়ী ভাষণের বাক্যরীতি।</p>"
    },
    "gk": {
      "topic": "১৯৪৭-১৯৭১: ভাষা আন্দোলন, যুক্তফ্রন্ট, ৬ দফা ও ৬৯-এর গণঅভ্যুত্থান",
      "highlights": [
        "পাকিস্তানি শোষণের বিরুদ্ধে বাঙালির দীর্ঘ সংগ্রাম, ঐতিহাসিক ৬ দফা (বাঙালির ম্যাগনাকার্টা) ও ৬৯-এর অভ্যুত্থান।",
        "Alal's GK Final Suggestion থেকে সংকলিত উচ্চমূল্যের প্রশ্নোত্তর।"
      ],
      "factsChart": [
        {
          "label": "মূল বিষয়",
          "value": "১৯৪৭-১৯৭১: ভাষা আন্দোলন, যুক্তফ্রন্ট, ৬ দফা ও ৬৯-এর গণঅভ্যুত্থান"
        },
        {
          "label": "ফোকাস এরিয়া",
          "value": "বায়ান্নর শহীদ, চুয়ান্নর ২১ দফা, ৬৬-এর ৬ দফা ও শহীদ আসাদ"
        }
      ],
      "duTips": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "traps": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "notes": "<p>১৯৪৭-১৯৭১: ভাষা আন্দোলন, যুক্তফ্রন্ট, ৬ দফা ও ৬৯-এর গণঅভ্যুত্থান-এর উপর গভীর দখল নিশ্চিত করো। বিগত প্রশ্নব্যাংক বারবার রিভিশন দাও।</p>"
    },
    "dayQuizIds": [
      "du_b_2024_bn_03",
      "du_b_2024_bn_08",
      "du_b_2024_gk_02",
      "du_b_2024_gk_03",
      "du_b_2023_bn_01",
      "du_b_2023_bn_13",
      "du_b_2023_gk_22",
      "du_b_2022_bn_05",
      "du_b_2021_bn_12",
      "du_b_2021_bn_15",
      "du_b_2020_gk_13",
      "du_b_2019_bn_04",
      "du_b_2017_bn_05",
      "du_b_2015_bn_01",
      "du_d_2019_bn_01",
      "du_b_2011_bn_02",
      "du_d_2012_bn_01",
      "du_d_2009_bn_01",
      "du_b_2008_gk_04"
    ]
  },
  {
    "day": 5,
    "title": "Day 5: মাসি-পিসি • EFT Unit 5 • মুক্তিযুদ্ধ ১৯৭১: মুজিবনগর সরকার, ১১টি সেক্টর ও বীরশ্রেষ্ঠ ৭ জন",
    "badge": "Day 5 • Target 100",
    "schedule": {
      "morning": "Bangla: মাসি-পিসি (মানিক বন্দ্যোপাধ্যায়) (মূল পাঠ, স্লাইড ও সংলাপ)",
      "midday": "English: EFT Unit 5: Human Rights (নোটস ও প্র্যাকটিস)",
      "evening": "GK: মুক্তিযুদ্ধ ১৯৭১: মুজিবনগর সরকার, ১১টি সেক্টর ও বীরশ্রেষ্ঠ ৭ জন (তথ্য ও অতীত প্রশ্ন)",
      "night": "Practice: বিগত বছরের ঢাবি বি ইউনিট প্রশ্ন সলভিং ও রিকল টেস্ট"
    },
    "bangla": {
      "topic": "মাসি-পিসি (মানিক বন্দ্যোপাধ্যায়)",
      "highlights": [
        "মানিক বন্দ্যোপাধ্যায়ের গ্রামীণ নিঃস্ব দুই নারীর অস্তিত্ব রক্ষার লড়াইয়ের গল্প।",
        "বিধবা মাসি ও পিসি আহ্লাদী নামের পিতৃহারা মেয়েটিকে রক্ষা করতে একতাবদ্ধ।",
        "শালগ্রাম ও গোকুলের লালসা ও সামাজিক শোষণের বিরুদ্ধে বঁটি ও শালপাতার প্রতিরোধ।"
      ],
      "notes": "<div class=\"routine-topic-block\"><h4>১. মাসি-পিসি (মানিক বন্দ্যোপাধ্যায়) - মূল বিষয়বস্তু:</h4><p>দরিদ্র গ্রামীণ নারীদের সম্মিলিত শক্তি ও জীবিকা অর্জনের অবিচল সংগ্রামের গল্প।</p></div>",
      "duAnalysis": [
        "আহ্লাদী ছিল যৈবতী মেয়ে যাকে রক্ষার জন্য মাসি-পিসি ঐক্যবদ্ধ হয়েছিল।",
        "কৈলেশ ও গোকুল চরিত্র দুটির ভূমিকা মনে রাখবে।"
      ],
      "traps": [
        "আহ্লাদী ছিল যৈবতী মেয়ে যাকে রক্ষার জন্য মাসি-পিসি ঐক্যবদ্ধ হয়েছিল।",
        "কৈলেশ ও গোকুল চরিত্র দুটির ভূমিকা মনে রাখবে।"
      ]
    },
    "english": {
      "topic": "EFT Unit 5: Human Rights",
      "rules": [
        {
          "ruleName": "EFT Unit 5: Human Rights",
          "formula": "Universal Declaration, Frederick Douglass & Child Rights",
          "explanation": "Universal human rights charter, anti-slavery narratives, gender equality and global civic advocacy.",
          "example": "Identify the correct contextual usage in DU admission questions."
        }
      ],
      "memorizeList": [
        {
          "item": "Contextual Vocab",
          "meaning": "প্রাসঙ্গিক শব্দকোষ",
          "example": "Master the academic terminology."
        }
      ],
      "duTraps": [
        "Avoid common traps in sentence transformation and preposition collocations."
      ],
      "highlights": [
        "Universal Declaration of Human Rights: Article 1 (free and equal in dignity).",
        "Amerigo, a Street Child: exploitation of child labor, socio-economic divide.",
        "Rights Vocabulary: disenfranchised, marginalized, subjugation, emancipated."
      ],
      "formulas": [
        {
          "name": "Inversion for Emphasis",
          "rule": "Under no circumstances + Auxiliary + Sub + Main V",
          "example": "Under no circumstances should basic human rights be violated."
        }
      ],
      "traps": [
        "'Amerigo' প্যাসেজের করুণ বাস্তবতা এবং চাইল্ড লেবারের ওপর প্যারাগ্রাফ লেখার প্রস্তুতি নাও।"
      ],
      "notes": "<p>মানবাধিকার ও মানবিক বিপর্যয়। পথশিশু আমেরিগো এবং সার্বজনীন মানবাধিকার সনদের মূল ধারা।</p>"
    },
    "gk": {
      "topic": "মুক্তিযুদ্ধ ১৯৭১: মুজিবনগর সরকার, ১১টি সেক্টর ও বীরশ্রেষ্ঠ ৭ জন",
      "highlights": [
        "অপারেশন সার্চলাইট, মুজিবনগর সরকারের রাষ্ট্রপতি ও প্রধানমন্ত্রী, সেক্টর কমান্ডারগণ এবং বীরশ্রেষ্ঠদের আত্মত্যাগ।",
        "Alal's GK Final Suggestion থেকে সংকলিত উচ্চমূল্যের প্রশ্নোত্তর।"
      ],
      "factsChart": [
        {
          "label": "মূল বিষয়",
          "value": "মুক্তিযুদ্ধ ১৯৭১: মুজিবনগর সরকার, ১১টি সেক্টর ও বীরশ্রেষ্ঠ ৭ জন"
        },
        {
          "label": "ফোকাস এরিয়া",
          "value": "১০ এপ্রিল স্বাধীনতার ঘোষণাপত্র, ১৭ এপ্রিল শপথ ও যৌথ বাহিনী"
        }
      ],
      "duTips": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "traps": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "notes": "<p>মুক্তিযুদ্ধ ১৯৭১: মুজিবনগর সরকার, ১১টি সেক্টর ও বীরশ্রেষ্ঠ ৭ জন-এর উপর গভীর দখল নিশ্চিত করো। বিগত প্রশ্নব্যাংক বারবার রিভিশন দাও।</p>"
    },
    "dayQuizIds": [
      "du_b_2024_bn_03",
      "du_b_2024_bn_08",
      "du_b_2024_gk_02",
      "du_b_2024_gk_03",
      "du_b_2023_bn_01",
      "du_b_2023_bn_13",
      "du_b_2023_gk_22",
      "du_b_2022_bn_05",
      "du_b_2021_bn_12",
      "du_b_2021_bn_15",
      "du_b_2020_gk_13",
      "du_b_2019_bn_04",
      "du_b_2017_bn_05",
      "du_b_2015_bn_01",
      "du_d_2019_bn_01",
      "du_b_2011_bn_02",
      "du_d_2012_bn_01",
      "du_d_2009_bn_01",
      "du_b_2008_gk_04"
    ]
  },
  {
    "day": 6,
    "title": "Day 6: অর্ধাঙ্গী • EFT Unit 6 • গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধান",
    "badge": "Day 6 • Target 100",
    "schedule": {
      "morning": "Bangla: অর্ধাঙ্গী (রোকেয়া সাখাওয়াত হোসেন) (মূল পাঠ, স্লাইড ও সংলাপ)",
      "midday": "English: EFT Unit 6: Dreams (নোটস ও প্র্যাকটিস)",
      "evening": "GK: গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধান (১৫৩ অনুচ্ছেদ ও ১৭ সংশোধনী) (তথ্য ও অতীত প্রশ্ন)",
      "night": "Practice: বিগত বছরের ঢাবি বি ইউনিট প্রশ্ন সলভিং ও রিকল টেস্ট"
    },
    "bangla": {
      "topic": "অর্ধাঙ্গী (রোকেয়া সাখাওয়াত হোসেন)",
      "highlights": [
        "বেগম রোকেয়া সাখাওয়াত হোসেন রচিত নারী জাগরণের অগ্রণী প্রবন্ধ।",
        "'মতিচূর' (প্রথম খণ্ড, ১৯০৪) থেকে সংকলিত।",
        "সমাজরূপ গাড়ির দুই চাকা নারী ও পুরুষ; এক চাকা বিকলাঙ্গ থাকলে সমাজ এগোতে পারে না।"
      ],
      "notes": "<div class=\"routine-topic-block\"><h4>১. অর্ধাঙ্গী (রোকেয়া সাখাওয়াত হোসেন) - মূল বিষয়বস্তু:</h4><p>নারী-পুরুষের সমঅধিকার ও নারীর আত্মবিকাশের মৌলিক দাবি সংবলিত কালজয়ী প্রবন্ধ।</p></div>",
      "duAnalysis": [
        "উৎস গ্রন্থ: 'মতিচূর'।",
        "রোকেয়ার জন্ম: পায়রাবন্দ, রংপুর (১৮৮০)।"
      ],
      "traps": [
        "উৎস গ্রন্থ: 'মতিচূর'।",
        "রোকেয়ার জন্ম: পায়রাবন্দ, রংপুর (১৮৮০)।"
      ]
    },
    "english": {
      "topic": "EFT Unit 6: Dreams",
      "rules": [
        {
          "ruleName": "EFT Unit 6: Dreams",
          "formula": "What is a Dream, Romantic Literature & Scientific Outlook",
          "explanation": "Poetic perspectives of dreams by Langston Hughes and D.H. Lawrence alongside cognitive neurology.",
          "example": "Identify the correct contextual usage in DU admission questions."
        }
      ],
      "memorizeList": [
        {
          "item": "Contextual Vocab",
          "meaning": "প্রাসঙ্গিক শব্দকোষ",
          "example": "Master the academic terminology."
        }
      ],
      "duTraps": [
        "Avoid common traps in sentence transformation and preposition collocations."
      ],
      "highlights": [
        "What is a Dream: neurological vs psychological viewpoints (Sigmund Freud).",
        "Poems of Dreams: Langston Hughes (Hold fast to dreams; for if dreams die).",
        "D.H. Lawrence: dreams of the night vs dreamers of the day (dangerous people)."
      ],
      "formulas": [
        {
          "name": "Metaphor Comparison",
          "rule": "Life is a broken-winged bird (direct metaphor without like/as)",
          "example": "Life is a barren field frozen with snow."
        }
      ],
      "traps": [
        "Langston Hughes ও D.H. Lawrence-এর কবিতার মূল থিম ও মেটাফোর চিহ্নিত করতে পারা।"
      ],
      "notes": "<p>স্বপ্ন ও মনোবিজ্ঞানের সাহিত্যিক রূপ। ল্যাংস্টন হিউজের বিখ্যাত দুটি কবিতা মুখস্থ করে নাও।</p>"
    },
    "gk": {
      "topic": "গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধান (১৫৩ অনুচ্ছেদ ও ১৭ সংশোধনী)",
      "highlights": [
        "৪ নভেম্বর ১৯৭২ সংবিধান গৃহীত, ১৬ ডিসেম্বর কার্যকর। অনুচ্ছেদ ২৭ (আইনের দৃষ্টিতে সমতা), ৭ (সংবিধানের প্রাধান্য)।",
        "Alal's GK Final Suggestion থেকে সংকলিত উচ্চমূল্যের প্রশ্নোত্তর।"
      ],
      "factsChart": [
        {
          "label": "মূল বিষয়",
          "value": "গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধান (১৫৩ অনুচ্ছেদ ও ১৭ সংশোধনী)"
        },
        {
          "label": "ফোকাস এরিয়া",
          "value": "মৌলিক অধিকার, সংবিধানের ৪ মূলনীতি, ৭টি তফসিল ও অধ্যায়সমূহ"
        }
      ],
      "duTips": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "traps": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "notes": "<p>গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধান (১৫৩ অনুচ্ছেদ ও ১৭ সংশোধনী)-এর উপর গভীর দখল নিশ্চিত করো। বিগত প্রশ্নব্যাংক বারবার রিভিশন দাও।</p>"
    },
    "dayQuizIds": [
      "du_b_2024_bn_03",
      "du_b_2024_bn_08",
      "du_b_2024_gk_02",
      "du_b_2024_gk_03",
      "du_b_2023_bn_01",
      "du_b_2023_bn_13",
      "du_b_2023_gk_22",
      "du_b_2022_bn_05",
      "du_b_2021_bn_12",
      "du_b_2021_bn_15",
      "du_b_2020_gk_13",
      "du_b_2019_bn_04",
      "du_b_2017_bn_05",
      "du_b_2015_bn_01",
      "du_d_2019_bn_01",
      "du_b_2011_bn_02",
      "du_d_2012_bn_01",
      "du_d_2009_bn_01",
      "du_b_2008_gk_04"
    ]
  },
  {
    "day": 7,
    "title": "Day 7: রেইনকোট • EFT Unit 7 • বাংলাদেশের শাসনব্যবস্থা, বিচার বিভাগ, জাতীয় সংসদ ও জাতীয় প্রতীক",
    "badge": "Day 7 • Target 100",
    "schedule": {
      "morning": "Bangla: রেইনকোট (আখতারুজ্জামান ইলিয়াস) (মূল পাঠ, স্লাইড ও সংলাপ)",
      "midday": "English: EFT Unit 7: Youthful Achievers (নোটস ও প্র্যাকটিস)",
      "evening": "GK: বাংলাদেশের শাসনব্যবস্থা, বিচার বিভাগ, জাতীয় সংসদ ও জাতীয় প্রতীক (তথ্য ও অতীত প্রশ্ন)",
      "night": "Practice: বিগত বছরের ঢাবি বি ইউনিট প্রশ্ন সলভিং ও রিকল টেস্ট"
    },
    "bangla": {
      "topic": "রেইনকোট (আখতারুজ্জামান ইলিয়াস)",
      "highlights": [
        "আখতারুজ্জামান ইলিয়াসের মুক্তিযুদ্ধভিত্তিক প্রতীকধর্মী অমর ছোটগল্প।",
        "'জাল স্বপ্ন, স্বপ্নের জাল' (১৯৯৭) গল্পগ্রন্থ থেকে সংকলিত।",
        "শ্যালক মুক্তিযোদ্ধার রেইনকোট গায়ে দিয়ে ভীতু নুরুল হুদার অন্তরে মুক্তিযোদ্ধাদের অকুতোভয় সাহসের সঞ্চার।"
      ],
      "notes": "<div class=\"routine-topic-block\"><h4>১. রেইনকোট (আখতারুজ্জামান ইলিয়াস) - মূল বিষয়বস্তু:</h4><p>মুক্তিযুদ্ধের চেতনা কীভাবে সাধারণ ভীতু মানুষকেও দেশের জন্য আত্মত্যাগী বীর বানিয়ে তোলে তার রূপক।</p></div>",
      "duAnalysis": [
        "নুরুল হুদার শ্যালকের নাম ছিল আসহাক (মুক্তিযোদ্ধা)।",
        "প্রিন্সিপাল ডা. আফাজ আহমদ এবং মিলিটারির নির্যাতন।"
      ],
      "traps": [
        "নুরুল হুদার শ্যালকের নাম ছিল আসহাক (মুক্তিযোদ্ধা)।",
        "প্রিন্সিপাল ডা. আফাজ আহমদ এবং মিলিটারির নির্যাতন।"
      ]
    },
    "english": {
      "topic": "EFT Unit 7: Youthful Achievers",
      "rules": [
        {
          "ruleName": "EFT Unit 7: Youthful Achievers",
          "formula": "Brojen Das, Mountaineers & Extraordinary Feats",
          "explanation": "Inspiring triumphs of young Bengalis crossing English Channel, climbing Everest and scientific innovation.",
          "example": "Identify the correct contextual usage in DU admission questions."
        }
      ],
      "memorizeList": [
        {
          "item": "Contextual Vocab",
          "meaning": "প্রাসঙ্গিক শব্দকোষ",
          "example": "Master the academic terminology."
        }
      ],
      "duTraps": [
        "Avoid common traps in sentence transformation and preposition collocations."
      ],
      "highlights": [
        "Young Changemakers: Nishat Majumdar & Wasfia Nazreen (Everest summits).",
        "Brojen Das: English Channel conquest and international records.",
        "Vocabulary of achievement: perseverance, fortitude, intrepid, pinnacle."
      ],
      "formulas": [
        {
          "name": "Adjective Order",
          "rule": "Opinion + Size + Age + Shape + Color + Origin + Material",
          "example": "An intrepid young Bangladeshi mountaineer."
        }
      ],
      "traps": [
        "নিশাত মজুমদার (প্রথম নারী) ও ওয়াসফিয়া নাজরীন (সেভেন সামিট বিজয়ী)-এর অর্জন আলাদাভাবে খেয়াল রেখো।"
      ],
      "notes": "<p>যুব সমাজের অর্জন ও এভারেস্ট বিজয়ীদের অনুপ্রেরণাদায়ী জীবনকাহিনী।</p>"
    },
    "gk": {
      "topic": "বাংলাদেশের শাসনব্যবস্থা, বিচার বিভাগ, জাতীয় সংসদ ও জাতীয় প্রতীক",
      "highlights": [
        "গণতান্ত্রিক রাষ্ট্রকাঠামো, জাতীয় সংসদের ৩৫০ আসন, জাতীয় স্মৃতিসৌধের ৭টি ফলক ও জাতীয় মনোগ্রাম।",
        "Alal's GK Final Suggestion থেকে সংকলিত উচ্চমূল্যের প্রশ্নোত্তর।"
      ],
      "factsChart": [
        {
          "label": "মূল বিষয়",
          "value": "বাংলাদেশের শাসনব্যবস্থা, বিচার বিভাগ, জাতীয় সংসদ ও জাতীয় প্রতীক"
        },
        {
          "label": "ফোকাস এরিয়া",
          "value": "রাষ্ট্রপতি, প্রধানমন্ত্রী, সুপ্রিম কোর্ট, জাতীয় প্রতীক ও স্মৃতিস্তম্ভ"
        }
      ],
      "duTips": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "traps": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "notes": "<p>বাংলাদেশের শাসনব্যবস্থা, বিচার বিভাগ, জাতীয় সংসদ ও জাতীয় প্রতীক-এর উপর গভীর দখল নিশ্চিত করো। বিগত প্রশ্নব্যাংক বারবার রিভিশন দাও।</p>"
    },
    "dayQuizIds": [
      "du_b_2024_bn_03",
      "du_b_2024_bn_08",
      "du_b_2024_gk_02",
      "du_b_2024_gk_03",
      "du_b_2023_bn_01",
      "du_b_2023_bn_13",
      "du_b_2023_gk_22",
      "du_b_2022_bn_05",
      "du_b_2021_bn_12",
      "du_b_2021_bn_15",
      "du_b_2020_gk_13",
      "du_b_2019_bn_04",
      "du_b_2017_bn_05",
      "du_b_2015_bn_01",
      "du_d_2019_bn_01",
      "du_b_2011_bn_02",
      "du_d_2012_bn_01",
      "du_d_2009_bn_01",
      "du_b_2008_gk_04"
    ]
  },
  {
    "day": 8,
    "title": "Day 8: যৌবনের গান • EFT Unit 8 • বাংলাদেশের অর্থনীতি, ব্যাংকিং, জিআই পণ্য ও মেগা প্রকল্প",
    "badge": "Day 8 • Target 100",
    "schedule": {
      "morning": "Bangla: যৌবনের গান (কাজী নজরুল ইসলাম) (মূল পাঠ, স্লাইড ও সংলাপ)",
      "midday": "English: EFT Unit 8: Relationships (নোটস ও প্র্যাকটিস)",
      "evening": "GK: বাংলাদেশের অর্থনীতি, ব্যাংকিং, জিআই পণ্য ও মেগা প্রকল্প (তথ্য ও অতীত প্রশ্ন)",
      "night": "Practice: বিগত বছরের ঢাবি বি ইউনিট প্রশ্ন সলভিং ও রিকল টেস্ট"
    },
    "bangla": {
      "topic": "যৌবনের গান (কাজী নজরুল ইসলাম)",
      "highlights": [
        "কাজী নজরুল ইসলাম রচিত তারুণ্যের জয়গান ও উদ্দীপনামূলক অভিভাষণ।",
        "'দুর্দিনের যাত্রী' (১৯২৬) গ্রন্থ থেকে সংকলিত।",
        "যৌবন বয়সের মাপকাঠিতে নয়, কর্মশক্তি ও নতুন সৃষ্টির অদম্য স্পৃহা দিয়ে চিহ্নিত।"
      ],
      "notes": "<div class=\"routine-topic-block\"><h4>১. যৌবনের গান (কাজী নজরুল ইসলাম) - মূল বিষয়বস্তু:</h4><p>জরা ও স্থবিরতাকে ভেঙে নতুন দিন নির্মাণের জন্য যুবসমাজকে উজ্জীবিত করার উদাত্ত আহ্বান।</p></div>",
      "duAnalysis": [
        "নজরুল রচিত প্রবন্ধ সংকলন: দুর্দিনের যাত্রী, রুদ্র-মঙ্গল, ধূমকেতু।",
        "যৌবনকে তিনি অনন্ত যৌবনের প্রতীক হিসেবে দেখেছেন।"
      ],
      "traps": [
        "নজরুল রচিত প্রবন্ধ সংকলন: দুর্দিনের যাত্রী, রুদ্র-মঙ্গল, ধূমকেতু।",
        "যৌবনকে তিনি অনন্ত যৌবনের প্রতীক হিসেবে দেখেছেন।"
      ]
    },
    "english": {
      "topic": "EFT Unit 8: Relationships",
      "rules": [
        {
          "ruleName": "EFT Unit 8: Relationships",
          "formula": "Family Bonds, Interpersonal Dynamics & Loneliness",
          "explanation": "Emotional architecture of human society, filial devotion, adolescent angst and psychological bonding.",
          "example": "Identify the correct contextual usage in DU admission questions."
        }
      ],
      "memorizeList": [
        {
          "item": "Contextual Vocab",
          "meaning": "প্রাসঙ্গিক শব্দকোষ",
          "example": "Master the academic terminology."
        }
      ],
      "duTraps": [
        "Avoid common traps in sentence transformation and preposition collocations."
      ],
      "highlights": [
        "Love and Friendship: Shakespeare's As You Like It (Blow, blow, thou winter wind).",
        "Family and kinship bonds: generational shifts, elderly care.",
        "Idiomatic relations: kith and kin, see eye to eye, at loggerheads."
      ],
      "formulas": [
        {
          "name": "Personification Rule",
          "rule": "Giving human traits to non-human elements",
          "example": "Thou winter wind, thou art not so unkind as man's ingratitude."
        }
      ],
      "traps": [
        "শেক্সপিয়রের গানের রূপক ও মানুষের অকৃতজ্ঞতার সাথে শীতের বাতাসের তুলনা বারবার পরীক্ষায় আসে।"
      ],
      "notes": "<p>সম্পর্ক ও বন্ধুত্বের স্বরূপ। উইলিয়াম শেক্সপিয়রের বিখ্যাত গানের অন্তর্নিহিত দর্শন।</p>"
    },
    "gk": {
      "topic": "বাংলাদেশের অর্থনীতি, ব্যাংকিং, জিআই পণ্য ও মেগা প্রকল্প",
      "highlights": [
        "বাংলাদেশের অর্থনৈতিক অর্জন, বৈদেশিক মুদ্রার রিজার্ভ, জিআই পণ্যসমূহ (জামদানি, ইলিশ) এবং সমুদ্র সম্পদ।",
        "Alal's GK Final Suggestion থেকে সংকলিত উচ্চমূল্যের প্রশ্নোত্তর।"
      ],
      "factsChart": [
        {
          "label": "মূল বিষয়",
          "value": "বাংলাদেশের অর্থনীতি, ব্যাংকিং, জিআই পণ্য ও মেগা প্রকল্প"
        },
        {
          "label": "ফোকাস এরিয়া",
          "value": "পদ্মা সেতু, মেট্রোরেল, কর্ণফুলী টানেল, রূপপুর ও ব্লু ইকোনমি"
        }
      ],
      "duTips": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "traps": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "notes": "<p>বাংলাদেশের অর্থনীতি, ব্যাংকিং, জিআই পণ্য ও মেগা প্রকল্প-এর উপর গভীর দখল নিশ্চিত করো। বিগত প্রশ্নব্যাংক বারবার রিভিশন দাও।</p>"
    },
    "dayQuizIds": [
      "du_b_2024_bn_03",
      "du_b_2024_bn_08",
      "du_b_2024_gk_02",
      "du_b_2024_gk_03",
      "du_b_2023_bn_01",
      "du_b_2023_bn_13",
      "du_b_2023_gk_22",
      "du_b_2022_bn_05",
      "du_b_2021_bn_12",
      "du_b_2021_bn_15",
      "du_b_2020_gk_13",
      "du_b_2019_bn_04",
      "du_b_2017_bn_05",
      "du_b_2015_bn_01",
      "du_d_2019_bn_01",
      "du_b_2011_bn_02",
      "du_d_2012_bn_01",
      "du_d_2009_bn_01",
      "du_b_2008_gk_04"
    ]
  },
  {
    "day": 9,
    "title": "Day 9: জীবন ও বৃক্ষ • EFT Unit 9 • বাংলাদেশের নদ-নদী, ভৌগোলিক পরিচিতি, উপজাতি ও সমুদ্রসীমা বিজয়",
    "badge": "Day 9 • Target 100",
    "schedule": {
      "morning": "Bangla: জীবন ও বৃক্ষ (মোতাহের হোসেন চৌধুরী) (মূল পাঠ, স্লাইড ও সংলাপ)",
      "midday": "English: EFT Unit 9: Adolescence (নোটস ও প্র্যাকটিস)",
      "evening": "GK: বাংলাদেশের নদ-নদী, ভৌগোলিক পরিচিতি, উপজাতি ও সমুদ্রসীমা বিজয় (তথ্য ও অতীত প্রশ্ন)",
      "night": "Practice: বিগত বছরের ঢাবি বি ইউনিট প্রশ্ন সলভিং ও রিকল টেস্ট"
    },
    "bangla": {
      "topic": "জীবন ও বৃক্ষ (মোতাহের হোসেন চৌধুরী)",
      "highlights": [
        "মোতাহের হোসেন চৌধুরী রচিত মননশীল ভাবনামূলক প্রবন্ধ।",
        "'সংস্কৃতি কথা' (১৯৫৮) গ্রন্থ থেকে সংকলিত।",
        "বৃক্ষের সার্থক আত্মদান ও স্থৈর্য থেকে মানুষের আত্মবিকাশ ও জীবনের গভীর সাধনা শেখার উপদেশ।"
      ],
      "notes": "<div class=\"routine-topic-block\"><h4>১. জীবন ও বৃক্ষ (মোতাহের হোসেন চৌধুরী) - মূল বিষয়বস্তু:</h4><p>বৃক্ষ যেমন ফুল-ফল দিয়ে নিজেকে নিঃশেষে বিলিয়ে দেয়, মানুষের জীবনও তেমনই হওয়া উচিত।</p></div>",
      "duAnalysis": [
        "মোতাহের হোসেন চৌধুরী 'শিখা' গোষ্ঠী ও মুসলিম সাহিত্য সমাজের সাথে যুক্ত ছিলেন।",
        "তাঁর অপর বিখ্যাত অনুবাদ গ্রন্থ 'সুখ' ও 'সভ্যতা'।"
      ],
      "traps": [
        "মোতাহের হোসেন চৌধুরী 'শিখা' গোষ্ঠী ও মুসলিম সাহিত্য সমাজের সাথে যুক্ত ছিলেন।",
        "তাঁর অপর বিখ্যাত অনুবাদ গ্রন্থ 'সুখ' ও 'সভ্যতা'।"
      ]
    },
    "english": {
      "topic": "EFT Unit 9: Adolescence",
      "rules": [
        {
          "ruleName": "EFT Unit 9: Adolescence",
          "formula": "Challenges of Puberty in Bangladesh & Social Protection",
          "explanation": "Socio-economic hurdles confronting teenagers in Bangladesh, maternal health and education.",
          "example": "Identify the correct contextual usage in DU admission questions."
        }
      ],
      "memorizeList": [
        {
          "item": "Contextual Vocab",
          "meaning": "প্রাসঙ্গিক শব্দকোষ",
          "example": "Master the academic terminology."
        }
      ],
      "duTraps": [
        "Avoid common traps in sentence transformation and preposition collocations."
      ],
      "highlights": [
        "Stages of Life: physical and psychological transformations in teenagers.",
        "Adolescent health & challenges: early marriage risks, mental wellbeing.",
        "Key Terminology: transition, vulnerability, puberty, autonomous."
      ],
      "formulas": [
        {
          "name": "Gerund as Subject",
          "rule": "V-ing acting as noun taking singular verb",
          "example": "Overcoming emotional turbulence requires patient mentoring."
        }
      ],
      "traps": [
        "কৈশোরের পরিবর্তন ও বয়ঃসন্ধিকালের ঝুঁকি সম্পর্কিত তথ্যভিত্তিক প্রশ্ন থেকে সতর্ক থেকো।"
      ],
      "notes": "<p>কৈশোর ও বয়ঃসন্ধিকালের চ্যালেঞ্জ। বিশ্ব স্বাস্থ্য সংস্থার (WHO) সংজ্ঞা ও নীতিমালা।</p>"
    },
    "gk": {
      "topic": "বাংলাদেশের নদ-নদী, ভৌগোলিক পরিচিতি, উপজাতি ও সমুদ্রসীমা বিজয়",
      "highlights": [
        "ভারতের সাথে ১টি নদী ছাড়া ৫৪টি এবং মায়ানমারের সাথে ৩টি নদী। আইটিএলওএস আদালতে সমুদ্রসীমা জয়।",
        "Alal's GK Final Suggestion থেকে সংকলিত উচ্চমূল্যের প্রশ্নোত্তর।"
      ],
      "factsChart": [
        {
          "label": "মূল বিষয়",
          "value": "বাংলাদেশের নদ-নদী, ভৌগোলিক পরিচিতি, উপজাতি ও সমুদ্রসীমা বিজয়"
        },
        {
          "label": "ফোকাস এরিয়া",
          "value": "৫৭টি আন্তর্জাতিক নদী, ছিটমহল বিনিময়, রাখাইন-মারমা ও সমুদ্র জয়"
        }
      ],
      "duTips": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "traps": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "notes": "<p>বাংলাদেশের নদ-নদী, ভৌগোলিক পরিচিতি, উপজাতি ও সমুদ্রসীমা বিজয়-এর উপর গভীর দখল নিশ্চিত করো। বিগত প্রশ্নব্যাংক বারবার রিভিশন দাও।</p>"
    },
    "dayQuizIds": [
      "du_b_2024_bn_03",
      "du_b_2024_bn_08",
      "du_b_2024_gk_02",
      "du_b_2024_gk_03",
      "du_b_2023_bn_01",
      "du_b_2023_bn_13",
      "du_b_2023_gk_22",
      "du_b_2022_bn_05",
      "du_b_2021_bn_12",
      "du_b_2021_bn_15",
      "du_b_2020_gk_13",
      "du_b_2019_bn_04",
      "du_b_2017_bn_05",
      "du_b_2015_bn_01",
      "du_d_2019_bn_01",
      "du_b_2011_bn_02",
      "du_d_2012_bn_01",
      "du_d_2009_bn_01",
      "du_b_2008_gk_04"
    ]
  },
  {
    "day": 10,
    "title": "Day 10: গন্তব্য কাবুল • EFT Unit 10 • গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধান ও জুলাই বিপ্লব ২০২৪",
    "badge": "Day 10 • Target 100",
    "schedule": {
      "morning": "Bangla: গন্তব্য কাবুল (সৈয়দ মুজতবা আলী) (মূল পাঠ, স্লাইড ও সংলাপ)",
      "midday": "English: EFT Unit 10: Lifestyle & Etiquette (নোটস ও প্র্যাকটিস)",
      "evening": "GK: জুলাই বিপ্লব ২০২৪ (জুলাই-আগস্ট গণঅভ্যুত্থান, অন্তর্বর্তীকালীন সরকার ও জুলাই ৩৬) (তথ্য ও অতীত প্রশ্ন)",
      "night": "Practice: বিগত বছরের ঢাবি বি ইউনিট প্রশ্ন সলভিং ও রিকল টেস্ট"
    },
    "bangla": {
      "topic": "গন্তব্য কাবুল (সৈয়দ মুজতবা আলী)",
      "highlights": [
        "সৈয়দ মুজতবা আলীর রম্য ও ভ্রমণকাহিনীমূলক কালজয়ী সৃষ্টি।",
        "'দেশে-বিদেশে' (১৯৪৮) ভ্রমণকাহিনী গ্রন্থ থেকে সংকলিত।",
        "আফগানিস্তানের রাজধানী কাবুলে পৌঁছানোর স্মৃতি ও আব্দুর রহমান চরিত্রের অমায়িক সেবা।"
      ],
      "notes": "<div class=\"routine-topic-block\"><h4>১. গন্তব্য কাবুল (সৈয়দ মুজতবা আলী) - মূল বিষয়বস্তু:</h4><p>আফগান সংস্কৃতি, আব্দুর রহমানের বিশাল শরীর ও অতিথিপরায়ণ মনস্তত্ত্বের চমৎকার রসাত্মক বিবরণ।</p></div>",
      "duAnalysis": [
        "সৈয়দ মুজতবা আলীকে বাংলা রম্যরচনার জনক বলা হয়।",
        "আব্দুর রহমান পানশির উপত্যকার মানুষ ছিল।"
      ],
      "traps": [
        "সৈয়দ মুজতবা আলীকে বাংলা রম্যরচনার জনক বলা হয়।",
        "আব্দুর রহমান পানশির উপত্যকার মানুষ ছিল।"
      ]
    },
    "english": {
      "topic": "EFT Unit 10: Lifestyle & Etiquette",
      "rules": [
        {
          "ruleName": "EFT Unit 10: Lifestyle & Etiquette",
          "formula": "Netiquette, Dining Ethics & Global Cultural Codes",
          "explanation": "Modern digital civility, social etiquette, cross-cultural diplomacy and healthy lifestyle habits.",
          "example": "Identify the correct contextual usage in DU admission questions."
        }
      ],
      "memorizeList": [
        {
          "item": "Contextual Vocab",
          "meaning": "প্রাসঙ্গিক শব্দকোষ",
          "example": "Master the academic terminology."
        }
      ],
      "duTraps": [
        "Avoid common traps in sentence transformation and preposition collocations."
      ],
      "highlights": [
        "Etiquette and Manners: civic decorum, professional etiquette.",
        "Cultural variations: hospitality, table manners across cultures.",
        "Vocabulary: protocol, cordiality, faux pas, discourteous, decorum."
      ],
      "formulas": [
        {
          "name": "Modal Politeness",
          "rule": "Would/Could you mind + V-ing",
          "example": "Would you mind maintaining polite telephone etiquette?"
        }
      ],
      "traps": [
        "'Etiquette' শব্দের স্পেলিং এবং 'Faux pas' (সামাজিক ভুল) পরিভাষাটি প্রায়ই আসে।"
      ],
      "notes": "<p>শিষ্টাচার ও সামাজিক আচরণবিধি। ভদ্রতা ও পরিশীলিত ব্যক্তিত্ব গঠনের নিয়মনীতি।</p>"
    },
    "gk": {
      "topic": "গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধান ও জুলাই বিপ্লব ২০২৪",
      "highlights": [
        "সংবিধান প্রণয়ন কমিটি, ৪ মূলনীতি, মৌলিক অধিকারের অনুচ্ছেদ ও ১৭টি সংশোধনী সমগ্র।",
        "জুলাই-আগস্ট গণঅভ্যুত্থান ২০২৪: শহীদ আবু সাঈদ ও মুগ্ধর আত্মত্যাগ, ৫ আগস্টের বিজয় ও ড. ইউনূসের অন্তর্বর্তীকালীন সরকার।"
      ],
      "factsChart": [
        {
          "label": "মূল বিষয়",
          "value": "জুলাই বিপ্লব ২০২৪ (জুলাই-আগস্ট গণঅভ্যুত্থান, অন্তর্বর্তীকালীন সরকার ও জুলাই ৩৬)"
        },
        {
          "label": "ফোকাস এরিয়া",
          "value": "কোটা সংস্কার আন্দোলন, বৈষম্যবিরোধী ছাত্র আন্দোলন ও ঐতিহাসিক পরিবর্তন"
        }
      ],
      "duTips": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "traps": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "notes": "<p>গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধান ও জুলাই বিপ্লব ২০২৪-এর উপর গভীর দখল নিশ্চিত করো। বিগত প্রশ্নব্যাংক বারবার রিভিশন দাও।</p>"
    },
    "dayQuizIds": [
      "du_b_2024_bn_03",
      "du_b_2024_bn_08",
      "du_b_2024_gk_02",
      "du_b_2024_gk_03",
      "du_b_2023_bn_01",
      "du_b_2023_bn_13",
      "du_b_2023_gk_22",
      "du_b_2022_bn_05",
      "du_b_2021_bn_12",
      "du_b_2021_bn_15",
      "du_b_2020_gk_13",
      "du_b_2019_bn_04",
      "du_b_2017_bn_05",
      "du_b_2015_bn_01",
      "du_d_2019_bn_01",
      "du_b_2011_bn_02",
      "du_d_2012_bn_01",
      "du_d_2009_bn_01",
      "du_b_2008_gk_04"
    ]
  },
  {
    "day": 11,
    "title": "Day 11: কপিলদাস মুমুর শেষ কাজ • Parts of Speech • বিশ্ব ভূগোল: মহাদেশ, মহাসাগর, বিখ্যাত প্রণালী ও সীমারেখা",
    "badge": "Day 11 • Target 100",
    "schedule": {
      "morning": "Bangla: কপিলদাস মুমুর শেষ কাজ (শওকত আলী) (মূল পাঠ, স্লাইড ও সংলাপ)",
      "midday": "English: Parts of Speech: Nouns & Determiners Matrix (নোটস ও প্র্যাকটিস)",
      "evening": "GK: বিশ্ব ভূগোল: মহাদেশ, মহাসাগর, বিখ্যাত প্রণালী ও সীমারেখা (তথ্য ও অতীত প্রশ্ন)",
      "night": "Practice: বিগত বছরের ঢাবি বি ইউনিট প্রশ্ন সলভিং ও রিকল টেস্ট"
    },
    "bangla": {
      "topic": "কপিলদাস মুমুর শেষ কাজ (শওকত আলী)",
      "highlights": [
        "শওকত আলী রচিত সাঁওতাল জনগোষ্ঠীর বঞ্চনা ও অধিকার আদায়ের মর্মস্পর্শী গল্প।",
        "তেভাগা আন্দোলন ও সাঁওতাল বিদ্রোহের ঐতিহাসিক প্রেক্ষাপট।",
        "কপিলদাস মুমুর আত্মত্যাগ ও মাটির প্রতি আদিবাসী মানুষের আজীবন মমত্ব।"
      ],
      "notes": "<div class=\"routine-topic-block\"><h4>১. কপিলদাস মুমুর শেষ কাজ (শওকত আলী) - মূল বিষয়বস্তু:</h4><p>শোষিত আদিবাসী মানুষের আত্মপরিচয় রক্ষা ও মাটির সাথে নারীর রক্তের বন্ধনের গল্প।</p></div>",
      "duAnalysis": [
        "শওকত আলীর বিখ্যাত ত্রয়ী উপন্যাস: 'প্রদোষে প্রাকৃতজন', 'উত্তরের খেপ'।",
        "সাঁওতাল জীবনের সংগ্রামের চিত্র এতে স্পষ্ট।"
      ],
      "traps": [
        "শওকত আলীর বিখ্যাত ত্রয়ী উপন্যাস: 'প্রদোষে প্রাকৃতজন', 'উত্তরের খেপ'।",
        "সাঁওতাল জীবনের সংগ্রামের চিত্র এতে স্পষ্ট।"
      ]
    },
    "english": {
      "topic": "Parts of Speech: Nouns & Determiners Matrix",
      "rules": [
        {
          "ruleName": "Parts of Speech: Nouns & Determiners Matrix",
          "formula": "Countable vs Uncountable, Collective & Abstract Nouns",
          "explanation": "Classification of nouns, non-count noun traps (advice, information, furniture), quantifiers (few, little, a lot of).",
          "example": "Identify the correct contextual usage in DU admission questions."
        }
      ],
      "memorizeList": [
        {
          "item": "Contextual Vocab",
          "meaning": "প্রাসঙ্গিক শব্দকোষ",
          "example": "Master the academic terminology."
        }
      ],
      "duTraps": [
        "Avoid common traps in sentence transformation and preposition collocations."
      ],
      "highlights": [
        "Noun Classification: Proper, Common, Collective, Material, Abstract.",
        "Countable vs Uncountable Matrix (advice, furniture, luggage, scenery, information).",
        "Determiners: many vs much, few vs little, fewer vs less, a number of vs the number of."
      ],
      "formulas": [
        {
          "name": "Uncountable Noun Rule",
          "rule": "Uncountable + Singular Verb (No plural -s/es)",
          "example": "All the information provided by the registrar was accurate."
        },
        {
          "name": "The Number of Rule",
          "rule": "The number of + Plural Noun + Singular Verb",
          "example": "The number of applicants has increased exponentially."
        }
      ],
      "traps": [
        "'Poetry', 'Scenery', 'Machinery' কখনোই বহুবচন হয় না এবং এদের আগে 'a/an' বসে না।"
      ],
      "notes": "<p>বিশেষ্য পদ ও ডিটারমাইনার। ঢাবিতে আনকাউন্টেবল নাউনের ভুল থেকে প্রতি বছর প্রশ্ন আসে।</p>"
    },
    "gk": {
      "topic": "বিশ্ব ভূগোল: মহাদেশ, মহাসাগর, বিখ্যাত প্রণালী ও সীমারেখা",
      "highlights": [
        "৭টি মহাদেশ, ৫টি মহাসাগর, আন্তর্জাতিক সীমারেখা ও বিশ্বের গুরুত্বপূর্ণ ভূরাজনৈতিক জলপথ।",
        "Alal's GK Final Suggestion থেকে সংকলিত উচ্চমূল্যের প্রশ্নোত্তর।"
      ],
      "factsChart": [
        {
          "label": "মূল বিষয়",
          "value": "বিশ্ব ভূগোল: মহাদেশ, মহাসাগর, বিখ্যাত প্রণালী ও সীমারেখা"
        },
        {
          "label": "ফোকাস এরিয়া",
          "value": "হরমুজ, বেরিং, জিব্রাল্টার প্রণালী, র্যাডক্লিফ ও ডুরান্ড লাইন"
        }
      ],
      "duTips": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "traps": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "notes": "<p>বিশ্ব ভূগোল: মহাদেশ, মহাসাগর, বিখ্যাত প্রণালী ও সীমারেখা-এর উপর গভীর দখল নিশ্চিত করো। বিগত প্রশ্নব্যাংক বারবার রিভিশন দাও।</p>"
    },
    "dayQuizIds": [
      "du_b_2024_bn_03",
      "du_b_2024_bn_08",
      "du_b_2024_gk_02",
      "du_b_2024_gk_03",
      "du_b_2023_bn_01",
      "du_b_2023_bn_13",
      "du_b_2023_gk_22",
      "du_b_2022_bn_05",
      "du_b_2021_bn_12",
      "du_b_2021_bn_15",
      "du_b_2020_gk_13",
      "du_b_2019_bn_04",
      "du_b_2017_bn_05",
      "du_b_2015_bn_01",
      "du_d_2019_bn_01",
      "du_b_2011_bn_02",
      "du_d_2012_bn_01",
      "du_d_2009_bn_01",
      "du_b_2008_gk_04"
    ]
  },
  {
    "day": 12,
    "title": "Day 12: নেকলেস • Pronouns Masterclass • জাতিসংঘ সমগ্র, নিরাপত্তা পরিষদ",
    "badge": "Day 12 • Target 100",
    "schedule": {
      "morning": "Bangla: নেকলেস (গী দ্য মোপাসাঁ) (মূল পাঠ, স্লাইড ও সংলাপ)",
      "midday": "English: Pronouns Masterclass: Antecedents & Relative Pronouns (নোটস ও প্র্যাকটিস)",
      "evening": "GK: জাতিসংঘ সমগ্র, নিরাপত্তা পরিষদ (ভেটো), শান্তিরক্ষা ও আদালত (তথ্য ও অতীত প্রশ্ন)",
      "night": "Practice: বিগত বছরের ঢাবি বি ইউনিট প্রশ্ন সলভিং ও রিকল টেস্ট"
    },
    "bangla": {
      "topic": "নেকলেস (গী দ্য মোপাসাঁ)",
      "highlights": [
        "ফরাসি ছোটগল্পের রাজপুত্র গী দ্য মোপাসাঁর বিশ্বখ্যাত ছোটগল্প 'La Parure'।",
        "অনুবাদ করেছেন পূর্ণেন্দু দস্তিদার।",
        "মাদাম মাথিল্ডা লোইসেলের এক রাতের কৃত্রিম অহংকার এবং তার বিনিময়ে ১০ বছরের কঠোর জীবনের দাসত্ব।"
      ],
      "notes": "<div class=\"routine-topic-block\"><h4>১. নেকলেস (গী দ্য মোপাসাঁ) - মূল বিষয়বস্তু:</h4><p>কৃত্রিম আভিজাত্যের মোহ কীভাবে মানুষের জীবনকে ধ্বংস করতে পারে এবং সত্যভাষণের গুরুত্ব।</p></div>",
      "duAnalysis": [
        "আসল নেকলেসটি ছিল কাঁচের তৈরি নকল হীরা (দাম ছিল মাত্র ৫০০ ফ্রাঁ)।",
        "মোপাসাঁর গল্পের ক্লাইম্যাক্স ও টুইস্ট।"
      ],
      "traps": [
        "আসল নেকলেসটি ছিল কাঁচের তৈরি নকল হীরা (দাম ছিল মাত্র ৫০০ ফ্রাঁ)।",
        "মোপাসাঁর গল্পের ক্লাইম্যাক্স ও টুইস্ট।"
      ]
    },
    "english": {
      "topic": "Pronouns Masterclass: Antecedents & Relative Pronouns",
      "rules": [
        {
          "ruleName": "Pronouns Masterclass: Antecedents & Relative Pronouns",
          "formula": "Who vs Whom, Whose, Which, That & Case Concord",
          "explanation": "Agreement between pronoun and antecedent, subjective vs objective cases, reciprocal and reflexive pronouns.",
          "example": "Identify the correct contextual usage in DU admission questions."
        }
      ],
      "memorizeList": [
        {
          "item": "Contextual Vocab",
          "meaning": "প্রাসঙ্গিক শব্দকোষ",
          "example": "Master the academic terminology."
        }
      ],
      "duTraps": [
        "Avoid common traps in sentence transformation and preposition collocations."
      ],
      "highlights": [
        "Pronoun-Antecedent Agreement: gender, number and case harmony.",
        "Subjective vs Objective case: It is I who am... / between you and me.",
        "Relative Pronouns: who vs whom, which vs that, whose."
      ],
      "formulas": [
        {
          "name": "Relative Pronoun Verb Concord",
          "rule": "Verb agrees with Antecedent before who/which",
          "example": "It is I who am responsible for this inadvertent error."
        }
      ],
      "traps": [
        "'Between you and I' মারাত্মক ভুল! Preposition-এর পরে Objective Case 'me' হবে।"
      ],
      "notes": "<p>সর্বনামের নিয়ম ও কেস কনকর্ড। রিলেটিভ প্রোনাউনের এন্টিসিডেন্ট অনুযায়ী ভার্ব নির্ধারণ করো।</p>"
    },
    "gk": {
      "topic": "জাতিসংঘ সমগ্র, নিরাপত্তা পরিষদ (ভেটো), শান্তিরক্ষা ও আদালত",
      "highlights": [
        "জাতিসংঘের মহাসচিবগণ, নিরাপত্তা পরিষদের ৫ স্থায়ী সদস্য (ভেটো শক্তি), আন্তর্জাতিক আদালত ও বাংলাদেশ শান্তিরক্ষী।",
        "Alal's GK Final Suggestion থেকে সংকলিত উচ্চমূল্যের প্রশ্নোত্তর।"
      ],
      "factsChart": [
        {
          "label": "মূল বিষয়",
          "value": "জাতিসংঘ সমগ্র, নিরাপত্তা পরিষদ (ভেটো), শান্তিরক্ষা ও আদালত"
        },
        {
          "label": "ফোকাস এরিয়া",
          "value": "২৪ অক্টোবর ১৯৪৫ জাতিসংঘ প্রতিষ্ঠা, সাধারণ পরিষদ ও ICJ"
        }
      ],
      "duTips": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "traps": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "notes": "<p>জাতিসংঘ সমগ্র, নিরাপত্তা পরিষদ (ভেটো), শান্তিরক্ষা ও আদালত-এর উপর গভীর দখল নিশ্চিত করো। বিগত প্রশ্নব্যাংক বারবার রিভিশন দাও।</p>"
    },
    "dayQuizIds": [
      "du_b_2024_bn_03",
      "du_b_2024_bn_08",
      "du_b_2024_gk_02",
      "du_b_2024_gk_03",
      "du_b_2023_bn_01",
      "du_b_2023_bn_13",
      "du_b_2023_gk_22",
      "du_b_2022_bn_05",
      "du_b_2021_bn_12",
      "du_b_2021_bn_15",
      "du_b_2020_gk_13",
      "du_b_2019_bn_04",
      "du_b_2017_bn_05",
      "du_b_2015_bn_01",
      "du_d_2019_bn_01",
      "du_b_2011_bn_02",
      "du_d_2012_bn_01",
      "du_d_2009_bn_01",
      "du_b_2008_gk_04"
    ]
  },
  {
    "day": 13,
    "title": "Day 13: সোনার তরী (১ম পদ্য) ও প্রমিত বানান • Verbs • আন্তর্জাতিক সংস্থাসমূহ",
    "badge": "Day 13 • Target 100",
    "schedule": {
      "morning": "Bangla: সোনার তরী (রবীন্দ্রনাথ ঠাকুর - ১ম পদ্য) ও প্রমিত বানান (মূল পাঠ, স্লাইড ও সংলাপ)",
      "midday": "English: Verbs: Finite, Non-Finite, Gerund vs Participle (নোটস ও প্র্যাকটিস)",
      "evening": "GK: আন্তর্জাতিক ও আঞ্চলিক সংস্থাসমূহ (BRICS, NATO, SAARC, ASEAN, EU) (তথ্য ও অতীত প্রশ্ন)",
      "night": "Practice: বিগত বছরের ঢাবি বি ইউনিট প্রশ্ন সলভিং ও রিকল টেস্ট"
    },
    "bangla": {
      "topic": "সোনার তরী (রবীন্দ্রনাথ ঠাকুর) ও প্রমিত বানান",
      "highlights": [
        "রবীন্দ্রনাথ ঠাকুরের কালজয়ী রূপকধর্মী অমর কবিতা ('সোনার তরী' কাব্যগ্রন্থ, ১৮৯৪)।",
        "শিলাইদহের পদ্মায় বোটে অবস্থানকালে রচিত; মাত্রাবৃত্ত ছন্দ (৮+৫ মাত্রা)।",
        "মহাকালের স্রোতে মানুষের সৃষ্টি বেঁচে থাকে, কিন্তু ব্যক্তিমানুষকে মহাকাল স্থান দেয় না।"
      ],
      "notes": "<p>সোনার তরী রবীন্দ্রনাথের দার্শনিক সৃষ্টির চূড়া। কবিতাটির রূপকার্থ ও প্রতীকী ব্যঞ্জনা থেকে ঢাবিতে প্রশ্ন আসে।</p>",
      "duAnalysis": [
        "রচনার স্থান: শিলাইদহ",
        "ছন্দ: মাত্রাবৃত্ত ছন্দ"
      ],
      "traps": [
        "'ঠাঁই নাই, ঠাঁই নাই—ছোটো সে তরী'—মহাকালের সোনার তরী কেবল সোনার ধান (সৃষ্টি) গ্রহণ করে।"
      ]
    },
    "english": {
      "topic": "Verbs: Finite, Non-Finite, Gerund vs Participle",
      "rules": [
        {
          "ruleName": "Verbs: Finite, Non-Finite, Gerund vs Participle",
          "formula": "Causative Verbs, Subjunctive & Linking Verbs",
          "explanation": "Distinguishing verbal nouns from participles, bare infinitives, verbs followed by gerunds, causative make/have/get.",
          "example": "Identify the correct contextual usage in DU admission questions."
        }
      ],
      "memorizeList": [
        {
          "item": "Contextual Vocab",
          "meaning": "প্রাসঙ্গিক শব্দকোষ",
          "example": "Master the academic terminology."
        }
      ],
      "duTraps": [
        "Avoid common traps in sentence transformation and preposition collocations."
      ],
      "highlights": [
        "Transitive vs Intransitive (raise/rise, lay/lie, sit/set).",
        "Gerund (verbal noun) vs Present Participle (verbal adjective).",
        "Infinitives: split infinitive, bare infinitive after let/make/bid/see/hear."
      ],
      "formulas": [
        {
          "name": "Bare Infinitive After Causative",
          "rule": "Make/Let/Have + Person + Base Verb (V1)",
          "example": "The proctor made him sign the pledge without hesitation."
        }
      ],
      "traps": [
        "'I look forward to hearing from you' — Preposition 'to' থাকা সত্ত্বেও look forward to-এর পর V-ing হয়।"
      ],
      "notes": "<p>ক্রিয়াপদের রূপভেদ। জিরান্ড ও পার্টিসিপলের পার্থক্য এবং কজেটিভ ভার্বের ব্যবহারের ওপর গভীর দখল নাও।</p>"
    },
    "gk": {
      "topic": "আন্তর্জাতিক ও আঞ্চলিক সংস্থাসমূহ (BRICS, NATO, SAARC, ASEAN, EU)",
      "highlights": [
        "ন্যাটো সদর দপ্তর ব্রাসেলস, ব্রিকসের সম্প্রসারণ, সার্ক কাঠমান্ডু, আসিয়ান জাকার্তা, ইউরোপীয় ইউনিয়নের সদস্য রাষ্ট্র।",
        "Alal's GK Final Suggestion থেকে সংকলিত উচ্চমূল্যের প্রশ্নোত্তর।"
      ],
      "factsChart": [
        {
          "label": "মূল বিষয়",
          "value": "আন্তর্জাতিক ও আঞ্চলিক সংস্থাসমূহ (BRICS, NATO, SAARC, ASEAN, EU)"
        },
        {
          "label": "ফোকাস এরিয়া",
          "value": "সামরিক ও অর্থনৈতিক জোটসমূহ, সদর দপ্তর ও সম্মেলন"
        }
      ],
      "duTips": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "traps": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "notes": "<p>আন্তর্জাতিক ও আঞ্চলিক সংস্থাসমূহ (BRICS, NATO, SAARC, ASEAN, EU)-এর উপর গভীর দখল নিশ্চিত করো। বিগত প্রশ্নব্যাংক বারবার রিভিশন দাও।</p>"
    },
    "dayQuizIds": [
      "du_b_2024_bn_03",
      "du_b_2024_bn_08",
      "du_b_2024_gk_02",
      "du_b_2024_gk_03",
      "du_b_2023_bn_01",
      "du_b_2023_bn_13",
      "du_b_2023_gk_22",
      "du_b_2022_bn_05",
      "du_b_2021_bn_12",
      "du_b_2021_bn_15",
      "du_b_2020_gk_13",
      "du_b_2019_bn_04",
      "du_b_2017_bn_05",
      "du_b_2015_bn_01",
      "du_d_2019_bn_01",
      "du_b_2011_bn_02",
      "du_d_2012_bn_01",
      "du_d_2009_bn_01",
      "du_b_2008_gk_04"
    ]
  },
  {
    "day": 14,
    "title": "Day 14: বিদ্রোহী (২য় পদ্য) ও প্রয়োগ-অপপ্রয়োগ • Tense Masterclass • বিশ্ব ইতিহাস ও বিপ্লব",
    "badge": "Day 14 • Target 100",
    "schedule": {
      "morning": "Bangla: বিদ্রোহী (কাজী নজরুল ইসলাম - ২য় পদ্য) ও প্রয়োগ-অপপ্রয়োগ (মূল পাঠ, স্লাইড ও সংলাপ)",
      "midday": "English: Tense Masterclass: Time Signals & 'Since' Bridge (নোটস ও প্র্যাকটিস)",
      "evening": "GK: বিশ্ব ইতিহাস, প্রধান বিপ্লবসমূহ ও দুই বিশ্বযুদ্ধ সমগ্র (তথ্য ও অতীত প্রশ্ন)",
      "night": "Practice: বিগত বছরের ঢাবি বি ইউনিট প্রশ্ন সলভিং ও রিকল টেস্ট"
    },
    "bangla": {
      "topic": "বিদ্রোহী (কাজী নজরুল ইসলাম) ও প্রয়োগ-অপপ্রয়োগ",
      "highlights": [
        "কাজী নজরুল ইসলামের বাংলা সাহিত্যের সর্বশ্রেষ্ঠ দ্রোহ ও মানবমুক্তির কবিতা।",
        "'অগ্নি-বীণা' (১৯২২) কাব্যগ্রন্থের কালজয়ী প্রথম কবিতা; 'বিজলী' পত্রিকায় প্রথম প্রকাশ।",
        "ভারতীয় ও গ্রিক পুরাণের মিথের অপূর্ব সংমিশ্রণে ঔপনিবেশিক শাসনের বিরুদ্ধে বিদ্রোহ।"
      ],
      "notes": "<p>মানবমুক্তির অবিচল সংগ্রাম ও আত্মমর্যাদাবোধ। 'বল বীর— বল উন্নত মম শির!' নজরুলের অমর আহ্বান।</p>",
      "duAnalysis": [
        "প্রকাশিত পত্রিকা: বিজলী (১৯২২)",
        "কাব্যগ্রন্থ: অগ্নি-বীণা"
      ],
      "traps": [
        "'আমি বেদুইন, আমি চেঙ্গিস'—এখানে চেঙ্গিস খান বিধ্বংসী শক্তির প্রতীক হিসেবে ব্যবহৃত হয়েছে।"
      ]
    },
    "english": {
      "topic": "Tense Masterclass: Time Signals & 'Since' Bridge",
      "rules": [
        {
          "ruleName": "Tense Masterclass: Time Signals & 'Since' Bridge",
          "formula": "Sequence of Tenses, Present Perfect vs Past Simple",
          "explanation": "Tense consistency rules, past perfect conjunctions (before/after), conditional time clauses.",
          "example": "Identify the correct contextual usage in DU admission questions."
        }
      ],
      "memorizeList": [
        {
          "item": "Contextual Vocab",
          "meaning": "প্রাসঙ্গিক শব্দকোষ",
          "example": "Master the academic terminology."
        }
      ],
      "duTraps": [
        "Avoid common traps in sentence transformation and preposition collocations."
      ],
      "highlights": [
        "Since as Time Connector: Present Perfect + Since + Simple Past.",
        "Past Perfect with Before & After: Past Perfect before Before, after After.",
        "No sooner had ... than / Scarcely had ... when structure."
      ],
      "formulas": [
        {
          "name": "Since Bridge Rule",
          "rule": "Present Perfect + since + Past Indefinite",
          "example": "Many years have elapsed since we graduated from college."
        },
        {
          "name": "No Sooner Bridge",
          "rule": "No sooner had + Sub + V3 ... than + Past Indefinite",
          "example": "No sooner had the invigilator arrived than the bell rang."
        }
      ],
      "traps": [
        "'No sooner had ... when' ভুল! No sooner-এর সাথে সর্বদা 'than' বসবে।"
      ],
      "notes": "<p>কাল ও সময় নির্দেশক সূত্র। Since ও Before/After-এর টেন্স রুল ঢাবির প্রিয় ট্র্যাপ।</p>"
    },
    "gk": {
      "topic": "বিশ্ব ইতিহাস, প্রধান বিপ্লবসমূহ ও দুই বিশ্বযুদ্ধ সমগ্র",
      "highlights": [
        "বিশ্ব বদলে দেওয়া মহান বিপ্লবসমূহ, ভার্সাই চুক্তি, হিরোশিমা-নাগাসাকির পরমাণু ট্র্যাজেডি ও কোল্ড ওয়ার।",
        "Alal's GK Final Suggestion থেকে সংকলিত উচ্চমূল্যের প্রশ্নোত্তর।"
      ],
      "factsChart": [
        {
          "label": "মূল বিষয়",
          "value": "বিশ্ব ইতিহাস, প্রধান বিপ্লবসমূহ ও দুই বিশ্বযুদ্ধ সমগ্র"
        },
        {
          "label": "ফোকাস এরিয়া",
          "value": "ফরাসি বিপ্লব ১৭৮৯, রুশ বিপ্লব ১৯১৭, ১ম ও ২য় বিশ্বযুদ্ধ ও স্নায়ুযুদ্ধ"
        }
      ],
      "duTips": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "traps": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "notes": "<p>বিশ্ব ইতিহাস, প্রধান বিপ্লবসমূহ ও দুই বিশ্বযুদ্ধ সমগ্র-এর উপর গভীর দখল নিশ্চিত করো। বিগত প্রশ্নব্যাংক বারবার রিভিশন দাও।</p>"
    },
    "dayQuizIds": [
      "du_b_2024_bn_03",
      "du_b_2024_bn_08",
      "du_b_2024_gk_02",
      "du_b_2024_gk_03",
      "du_b_2023_bn_01",
      "du_b_2023_bn_13",
      "du_b_2023_gk_22",
      "du_b_2022_bn_05",
      "du_b_2021_bn_12",
      "du_b_2021_bn_15",
      "du_b_2020_gk_13",
      "du_b_2019_bn_04",
      "du_b_2017_bn_05",
      "du_b_2015_bn_01",
      "du_d_2019_bn_01",
      "du_b_2011_bn_02",
      "du_d_2012_bn_01",
      "du_d_2009_bn_01",
      "du_b_2008_gk_04"
    ]
  },
  {
    "day": 15,
    "title": "Day 15: প্রতিদান ও তাহারেই পড়ে মনে (৩য় ও ৪র্থ পদ্য) • Subject-Verb Agreement • পরিবেশ ও জলবায়ু",
    "badge": "Day 15 • Target 100",
    "schedule": {
      "morning": "Bangla: প্রতিদান (জসীমউদ্দীন - ৩য় পদ্য) ও তাহারেই পড়ে মনে (সুফিয়া কামাল - ৪র্থ পদ্য) (মূল পাঠ, স্লাইড ও সংলাপ)",
      "midday": "English: Subject-Verb Agreement: Proximity & Plural Traps (নোটস ও প্র্যাকটিস)",
      "evening": "GK: পরিবেশ, জলবায়ু সম্মেলন (COP/Paris), গ্রিনহাউস ও আন্তর্জাতিক দিবস (তথ্য ও অতীত প্রশ্ন)",
      "night": "Practice: বিগত বছরের ঢাবি বি ইউনিট প্রশ্ন সলভিং ও রিকল টেস্ট"
    },
    "bangla": {
      "topic": "প্রতিদান (জসীমউদ্দীন) ও তাহারেই পড়ে মনে (সুফিয়া কামাল)",
      "highlights": [
        "প্রতিদান (জসীমউদ্দীন): 'বালুচর' (১৯৩০) কাব্যগ্রন্থের ক্ষমা ও প্রেমের অনুপম কবিতা।",
        "তাহারেই পড়ে মনে (সুফিয়া কামাল): 'সাঁঝের মায়া' (১৯৩৮) কাব্যগ্রন্থের বিষাদগাথা সংলাপধর্মী কবিতা।",
        "একদিকে শত্রুর প্রতি ভালোবাসা ও ঘর বাঁধার অহিংস দর্শন, অন্যদিকে প্রিয়জন হারানোর তীব্র শূন্যতা।"
      ],
      "notes": "<p>দুটি ভিন্ন ভাবধারার শ্রেষ্ঠ কবিতা। প্রতিদানে নিঃস্বার্থ ত্যাগ ও তাহারেই পড়ে মনে কবিতায় বিষাদ ও নীরবতার সংলাপ।</p>",
      "duAnalysis": [
        "প্রতিদান কাব্যগ্রন্থ: বালুচর",
        "তাহারেই পড়ে মনে ছন্দ: অক্ষরবৃত্ত"
      ],
      "traps": [
        "সুফিয়া কামালের প্রথম স্বামী সৈয়দ নেহাল হোসেনের মৃত্যুতে কবির অন্তরে যে বিষাদ তা প্রকৃতি বিমুখতায় প্রকাশিত।"
      ]
    },
    "english": {
      "topic": "Subject-Verb Agreement: Proximity & Plural Traps",
      "rules": [
        {
          "ruleName": "Subject-Verb Agreement: Proximity & Plural Traps",
          "formula": "Neither/Nor, Either/Or, As well as, Together with",
          "explanation": "Concord with expressions of quantity, compound subjects joined by conjunctions, fractional numbers and collective nouns.",
          "example": "Identify the correct contextual usage in DU admission questions."
        }
      ],
      "memorizeList": [
        {
          "item": "Contextual Vocab",
          "meaning": "প্রাসঙ্গিক শব্দকোষ",
          "example": "Master the academic terminology."
        }
      ],
      "duTraps": [
        "Avoid common traps in sentence transformation and preposition collocations."
      ],
      "highlights": [
        "Either...or / Neither...nor / Not only...but also (Verb agrees with nearest subject).",
        "As well as / Along with / Together with / Accompanied by (Verb agrees with first subject).",
        "Plural in form but singular in meaning (Physics, Economics, News, Politics)."
      ],
      "formulas": [
        {
          "name": "Accompanied-by Concord",
          "rule": "Sub1 + as well as/together with + Sub2 + Verb agreeing with Sub1",
          "example": "The professor, along with his research assistants, is conducting field work."
        }
      ],
      "traps": [
        "'One of the students who...' এখানে who-এর পূর্বে plural students আছে, তাই verb plural হবে!"
      ],
      "notes": "<p>কর্তা ও ক্রিয়ার সংগতি। ঢাবি ভর্তি পরীক্ষার সবচেয়ে বেশি মার্কস বহনকারী ব্যাকরণ টপিক।</p>"
    },
    "gk": {
      "topic": "পরিবেশ, জলবায়ু সম্মেলন (COP/Paris), গ্রিনহাউস ও আন্তর্জাতিক দিবস",
      "highlights": [
        "বৈশ্বিক উষ্ণায়ন, গ্রিনহাউস গ্যাস, জলবায়ু তহবিল এবং শীর্ষ আন্তর্জাতিক দিবসসমূহ।",
        "Alal's GK Final Suggestion থেকে সংকলিত উচ্চমূল্যের প্রশ্নোত্তর।"
      ],
      "factsChart": [
        {
          "label": "মূল বিষয়",
          "value": "পরিবেশ, জলবায়ু সম্মেলন (COP/Paris), গ্রিনহাউস ও আন্তর্জাতিক দিবস"
        },
        {
          "label": "ফোকাস এরিয়া",
          "value": "IPCC, UNEP, কিয়োটো প্রটোকল, প্যারিস চুক্তি ও বিশ্ব ধরিত্রী"
        }
      ],
      "duTips": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "traps": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "notes": "<p>পরিবেশ, জলবায়ু সম্মেলন (COP/Paris), গ্রিনহাউস ও আন্তর্জাতিক দিবস-এর উপর গভীর দখল নিশ্চিত করো। বিগত প্রশ্নব্যাংক বারবার রিভিশন দাও।</p>"
    },
    "dayQuizIds": [
      "du_b_2024_bn_03",
      "du_b_2024_bn_08",
      "du_b_2024_gk_02",
      "du_b_2024_gk_03",
      "du_b_2023_bn_01",
      "du_b_2023_bn_13",
      "du_b_2023_gk_22",
      "du_b_2022_bn_05",
      "du_b_2021_bn_12",
      "du_b_2021_bn_15",
      "du_b_2020_gk_13",
      "du_b_2019_bn_04",
      "du_b_2017_bn_05",
      "du_b_2015_bn_01",
      "du_d_2019_bn_01",
      "du_b_2011_bn_02",
      "du_d_2012_bn_01",
      "du_d_2009_bn_01",
      "du_b_2008_gk_04"
    ]
  },
  {
    "day": 16,
    "title": "Day 16: আঠারো বছর বয়স ও ফেব্রুয়ারি ১৯৬৯ (৫ম ও ৬ষ্ঠ পদ্য) • Conditionals & Inversion • বিশ্বের রাজধানী ও মুদ্রা",
    "badge": "Day 16 • Target 100",
    "schedule": {
      "morning": "Bangla: আঠারো বছর বয়স (সুকান্ত ভট্টাচার্য - ৫ম পদ্য) ও ফেব্রুয়ারি ১৯৬৯ (শামসুর রাহমান - ৬ষ্ঠ পদ্য) (মূল পাঠ, স্লাইড ও সংলাপ)",
      "midday": "English: Conditionals & Inversion Masterclass (নোটস ও প্র্যাকটিস)",
      "evening": "GK: বিশ্বের রাজধানী, মুদ্রা, পার্লামেন্ট ও ভৌগোলিক উপনাম সমগ্র (তথ্য ও অতীত প্রশ্ন)",
      "night": "Practice: বিগত বছরের ঢাবি বি ইউনিট প্রশ্ন সলভিং ও রিকল টেস্ট"
    },
    "bangla": {
      "topic": "আঠারো বছর বয়স (সুকান্ত ভট্টাচার্য) ও ফেব্রুয়ারি ১৯৬৯ (শামসুর রাহমান)",
      "highlights": [
        "আঠারো বছর বয়স (সুকান্ত ভট্টাচার্য): 'ছাড়পত্র' (১৯৪৮) কাব্যের তারুণ্যের দুর্বার স্পৃহার কবিতা; মাত্রাবৃত্ত ছন্দ।",
        "ফেব্রুয়ারি ১৯৬৯ (শামসুর রাহমান): 'নিজ বাসভূমে' (১৯৭০) কাব্যের গণঅভ্যুত্থান ও ২১-এর চেতনার কবিতা।",
        "তারুণ্যের শক্তি দেশের সকল সংকট ও জড়তা ভেঙে নতুন সূর্য নিয়ে আসে।"
      ],
      "notes": "<p>তারুণ্য ও ঐতিহাসিক গণসংগ্রামের অপূর্ব মিলন। সুকান্তের যৌবনবন্দনা এবং শামসুর রাহমানের একাত্তরের রক্তঝরা স্মৃতি।</p>",
      "duAnalysis": [
        "আঠারো বছর বয়স ছন্দ: মাত্রাবৃত্ত",
        "ফেব্রুয়ারি ১৯৬৯ উৎস: নিজ বাসভূমে"
      ],
      "traps": [
        "'সালামের হাত থেকে নক্ষত্রের মতো ঝরে অবিরত অবিনাশী বর্ণমালা'—উৎপ্রেক্ষা ও রূপক অলংকার।"
      ]
    },
    "english": {
      "topic": "Conditionals & Inversion Masterclass",
      "rules": [
        {
          "ruleName": "Conditionals & Inversion Masterclass",
          "formula": "Zero, 1st, 2nd, 3rd Conditionals & Negative Adverb Inversion",
          "explanation": "Had I known / Were I a king inversion structures, mixed conditionals, unless, provided that.",
          "example": "Identify the correct contextual usage in DU admission questions."
        }
      ],
      "memorizeList": [
        {
          "item": "Contextual Vocab",
          "meaning": "প্রাসঙ্গিক শব্দকোষ",
          "example": "Master the academic terminology."
        }
      ],
      "duTraps": [
        "Avoid common traps in sentence transformation and preposition collocations."
      ],
      "highlights": [
        "1st, 2nd, 3rd and Zero Conditionals.",
        "Negative Inversion: Seldom, Rarely, Never, Hardly, Barely, Not only.",
        "Omission of 'If' (Had I known... / Were I a prince...)."
      ],
      "formulas": [
        {
          "name": "3rd Conditional Inversion",
          "rule": "Had + Sub + V3 ..., Sub + would have + V3",
          "example": "Had he prepared meticulously, he would have secured admission."
        }
      ],
      "traps": [
        "ইনভার্শনে সাহায্যকারী ভার্ব সাবজেক্টের আগে চলে আসে; সাধারণ অ্যাসার্টিভ অর্ডার লিখলে শূন্য নম্বর।"
      ],
      "notes": "<p>শর্তাধীন বাক্য ও ইনভার্শন কাঠামো। ইনভার্শন থেকে প্রতি বছর ১-২টি এমসিকিউ নিশ্চিত থাকে।</p>"
    },
    "gk": {
      "topic": "বিশ্বের রাজধানী, মুদ্রা, পার্লামেন্ট ও ভৌগোলিক উপনাম সমগ্র",
      "highlights": [
        "নিশীথ সূর্যের দেশ, উদীয়মান সূর্যের দেশ, বিশ্বের দীর্ঘতম নদ-নদী, গভীরতম হ্রদ ও বৃহত্তম মরুভূমি।",
        "Alal's GK Final Suggestion থেকে সংকলিত উচ্চমূল্যের প্রশ্নোত্তর।"
      ],
      "factsChart": [
        {
          "label": "মূল বিষয়",
          "value": "বিশ্বের রাজধানী, মুদ্রা, পার্লামেন্ট ও ভৌগোলিক উপনাম সমগ্র"
        },
        {
          "label": "ফোকাস এরিয়া",
          "value": "শীর্ষ দেশসমূহের মুদ্রা, আইনসভা, কেন্দ্রীয় ব্যাংক ও উপনাম"
        }
      ],
      "duTips": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "traps": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "notes": "<p>বিশ্বের রাজধানী, মুদ্রা, পার্লামেন্ট ও ভৌগোলিক উপনাম সমগ্র-এর উপর গভীর দখল নিশ্চিত করো। বিগত প্রশ্নব্যাংক বারবার রিভিশন দাও।</p>"
    },
    "dayQuizIds": [
      "du_b_2024_bn_03",
      "du_b_2024_bn_08",
      "du_b_2024_gk_02",
      "du_b_2024_gk_03",
      "du_b_2023_bn_01",
      "du_b_2023_bn_13",
      "du_b_2023_gk_22",
      "du_b_2022_bn_05",
      "du_b_2021_bn_12",
      "du_b_2021_bn_15",
      "du_b_2020_gk_13",
      "du_b_2019_bn_04",
      "du_b_2017_bn_05",
      "du_b_2015_bn_01",
      "du_d_2019_bn_01",
      "du_b_2011_bn_02",
      "du_d_2012_bn_01",
      "du_d_2009_bn_01",
      "du_b_2008_gk_04"
    ]
  },
  {
    "day": 17,
    "title": "Day 17: বিভীষণের প্রতি মেঘনাদ (৭ম পদ্য) ও লালসালু উপন্যাস • Modifiers • মৌলিক অর্থনীতি ও সমাজবিজ্ঞান",
    "badge": "Day 17 • Target 100",
    "schedule": {
      "morning": "Bangla: বিভীষণের প্রতি মেঘনাদ (মাইকেল মধুসূদন দত্ত - ৭ম পদ্য) ও লালসালু উপন্যাস সমগ্র (মূল পাঠ, স্লাইড ও সংলাপ)",
      "midday": "English: Modifiers, Clauses & Parallelism Rules (নোটস ও প্র্যাকটিস)",
      "evening": "GK: মৌলিক অর্থনীতি ও সমাজবিজ্ঞান (DU B Unit Basic) (তথ্য ও অতীত প্রশ্ন)",
      "night": "Practice: বিগত বছরের ঢাবি বি ইউনিট প্রশ্ন সলভিং ও রিকল টেস্ট"
    },
    "bangla": {
      "topic": "বিভীষণের প্রতি মেঘনাদ (মাইকেল মধুসূদন দত্ত) ও লালসালু উপন্যাস",
      "highlights": [
        "বিভীষণের প্রতি মেঘনাদ (মধুসূদন দত্ত): 'মেঘনাদবধ কাব্য' (১৮৬১) এর ষষ্ঠ সর্গ 'বধ' থেকে সংকলিত অমিত্রাক্ষর ছন্দ।",
        "লালসালু (সৈয়দ ওয়ালীউল্লাহ): ধর্মব্যবসায়ী মজিদের শোষণের বিরুদ্ধে গ্রামীণ বাস্তবতার প্রথম আধুনিক অস্তিত্ববাদী উপন্যাস (১৯৪৮)।",
        "একদিকে দেশপ্রেমিক মেঘনাদের বীরত্ব ও দেশদ্রোহী কাকার বিরুদ্ধে ধিক্কার, অন্যদিকে মজিদের ধর্মীয় ভণ্ডামি।"
      ],
      "notes": "<p>বাংলা সাহিত্যের প্রথম সার্থক মহাকাব্যিক অংশ ও প্রথম চেতনাপ্রবাহী সমাজবাস্তব উপন্যাস লালসালুর সম্মিলিত পাঠ।</p>",
      "duAnalysis": [
        "ছন্দ: ১৪ মাত্রার অমিত্রাক্ষর",
        "লালসালুর প্রকাশকাল: ১৯৪৮"
      ],
      "traps": [
        "'হে পিতৃব্য, তব বাক্যে ইচ্ছি মরিবারে'—মেঘনাদের গভীর লজ্জা ও ক্ষোভের উচ্চারণ।"
      ]
    },
    "english": {
      "topic": "Modifiers, Clauses & Parallelism Rules",
      "rules": [
        {
          "ruleName": "Modifiers, Clauses & Parallelism Rules",
          "formula": "Dangling Modifiers, Adjective/Adverb Clauses & Symmetry",
          "explanation": "Eliminating misplaced and dangling participles, coordinating structures with correlative conjunctions.",
          "example": "Identify the correct contextual usage in DU admission questions."
        }
      ],
      "memorizeList": [
        {
          "item": "Contextual Vocab",
          "meaning": "প্রাসঙ্গিক শব্দকোষ",
          "example": "Master the academic terminology."
        }
      ],
      "duTraps": [
        "Avoid common traps in sentence transformation and preposition collocations."
      ],
      "highlights": [
        "Dangling Modifiers and Misplaced Modifiers.",
        "Noun clause, Adjective clause, Adverbial clause identification.",
        "Parallelism: items in series, correlative conjunctions must have identical grammatical form."
      ],
      "formulas": [
        {
          "name": "Parallel Structure Rule",
          "rule": "Not only X (adjective) but also Y (adjective)",
          "example": "The debate was neither persuasive nor coherent."
        }
      ],
      "traps": [
        "'Walking down the street, a car hit him' — মারাত্মক ড্যাংলিং মডিফায়ার! গাড়ি হাঁটতে পারে না।"
      ],
      "notes": "<p>মডিফায়ার ও প্যারালেল স্ট্রাকচার। লেখার সৌন্দর্য ও ব্যাকরণিক নির্ভুলতার মূল ভিত্তি।</p>"
    },
    "gk": {
      "topic": "মৌলিক অর্থনীতি ও সমাজবিজ্ঞান (DU B Unit Basic)",
      "highlights": [
        "ঢাকা বিশ্ববিদ্যালয় বি ইউনিটের সমাজবিজ্ঞান ও অর্থনীতি অংশের জন্য মৌলিক ধারণাসমূহ।",
        "Alal's GK Final Suggestion থেকে সংকলিত উচ্চমূল্যের প্রশ্নোত্তর।"
      ],
      "factsChart": [
        {
          "label": "মূল বিষয়",
          "value": "মৌলিক অর্থনীতি ও সমাজবিজ্ঞান (DU B Unit Basic)"
        },
        {
          "label": "ফোকাস এরিয়া",
          "value": "চাহিদা-জোগান, মুদ্রাস্ফীতি, জিডিপি, সামাজিক স্তরবিন্যাস ও প্রত্যয়"
        }
      ],
      "duTips": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "traps": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "notes": "<p>মৌলিক অর্থনীতি ও সমাজবিজ্ঞান (DU B Unit Basic)-এর উপর গভীর দখল নিশ্চিত করো। বিগত প্রশ্নব্যাংক বারবার রিভিশন দাও।</p>"
    },
    "dayQuizIds": [
      "du_b_2024_bn_03",
      "du_b_2024_bn_08",
      "du_b_2024_gk_02",
      "du_b_2024_gk_03",
      "du_b_2023_bn_01",
      "du_b_2023_bn_13",
      "du_b_2023_gk_22",
      "du_b_2022_bn_05",
      "du_b_2021_bn_12",
      "du_b_2021_bn_15",
      "du_b_2020_gk_13",
      "du_b_2019_bn_04",
      "du_b_2017_bn_05",
      "du_b_2015_bn_01",
      "du_d_2019_bn_01",
      "du_b_2011_bn_02",
      "du_d_2012_bn_01",
      "du_d_2009_bn_01",
      "du_b_2008_gk_04"
    ]
  },
  {
    "day": 18,
    "title": "Day 18: আমি কিংবদন্তির কথা বলছি ও ঋতু বর্ণন (৮ম ও ৯ম পদ্য) • Prepositions & Idioms • পৌরনীতি ও সুশাসন",
    "badge": "Day 18 • Target 100",
    "schedule": {
      "morning": "Bangla: আমি কিংবদন্তির কথা বলছি (আবু জাফর ওবায়দুল্লাহ - ৮ম পদ্য) ও ঋতু বর্ণন (আলাওল - ৯ম পদ্য) (মূল পাঠ, স্লাইড ও সংলাপ)",
      "midday": "English: Appropriate Prepositions, Phrasal Verbs & Idioms (নোটস ও প্র্যাকটিস)",
      "evening": "GK: পৌরনীতি, রাষ্ট্রবিজ্ঞান, যুক্তিবিদ্যা ও সুশাসন (তথ্য ও অতীত প্রশ্ন)",
      "night": "Practice: বিগত বছরের ঢাবি বি ইউনিট প্রশ্ন সলভিং ও রিকল টেস্ট"
    },
    "bangla": {
      "topic": "আমি কিংবদন্তির কথা বলছি (আবু জাফর ওবায়দুল্লাহ) ও ঋতু বর্ণন (আলাওল)",
      "highlights": [
        "আমি কিংবদন্তির কথা বলছি (আবু জাফর ওবায়দুল্লাহ): বাঙালির হাজার বছরের লড়াই ও শিকড়ের মহাকাব্যিক গদ্যকবিতা (১৯৮১)।",
        "ঋতু বর্ণন (আলাওল): মধ্যযুগের মহাকবি আলাওলের 'পদ্মাবতী' কাব্যের ষড়ঋতুর মনোমুগ্ধকর কাব্যবর্ণনা।",
        "পূর্বপুরুষের রক্তে কর্ষিত মাটির স্মৃতি ও মধ্যযুগীয় রূপলাবণ্যের ঐতিহ্য।"
      ],
      "notes": "<p>শিকড় সন্ধানী বাঙালি চেতনা এবং মধ্যযুগের কবি আলাওলের মার্জিত কাব্যরীতির গভীর পাঠ।</p>",
      "duAnalysis": [
        "আমি কিংবদন্তি রূপক: কর্ষিত জমি ও রক্ত",
        "আলাওল কোন রাজসভার কবি: আরাকান (রোসাঙ্গ)"
      ],
      "traps": [
        "'যে কবিতা শুনতে জানে না সে আজন্ম ক্রীতদাস থেকে যাবে'—কাব্য ও স্বাধীনতার সম্পর্ক।"
      ]
    },
    "english": {
      "topic": "Appropriate Prepositions, Phrasal Verbs & Idioms",
      "rules": [
        {
          "ruleName": "Appropriate Prepositions, Phrasal Verbs & Idioms",
          "formula": "High-Yield DU Past Year Idiomatic Matrix",
          "explanation": "Fixed prepositions, verb-preposition collocations, high-frequency idioms and proverb meanings.",
          "example": "Identify the correct contextual usage in DU admission questions."
        }
      ],
      "memorizeList": [
        {
          "item": "Contextual Vocab",
          "meaning": "প্রাসঙ্গিক শব্দকোষ",
          "example": "Master the academic terminology."
        }
      ],
      "duTraps": [
        "Avoid common traps in sentence transformation and preposition collocations."
      ],
      "highlights": [
        "Fixed Prepositions: abstain from, adhere to, adjacent to, devoid of, conducive to.",
        "Prepositions with verbs: look into (investigate), call off (cancel), put up with (tolerate).",
        "High-Frequency Idioms: bona fide, apple of discord, at a loss, blue blood."
      ],
      "formulas": [
        {
          "name": "Adjective Preposition Collocations",
          "rule": "Devoid of, Senior to, Congruent with, Accustomed to",
          "example": "Smoking is detrimental to health and incompatible with athletic prowess."
        }
      ],
      "traps": [
        "'Prefer ... than' ভুল! সর্বদা 'prefer ... to' ব্যবহার করবে (I prefer reading to chatting)।"
      ],
      "notes": "<p>যথাযথ প্রেপোজিশন ও বাগধারা। প্রতিদিন অন্তত ২০টি করে প্রেপোজিশন মুখস্থ ও বাক্যে প্রয়োগ করো।</p>"
    },
    "gk": {
      "topic": "পৌরনীতি, রাষ্ট্রবিজ্ঞান, যুক্তিবিদ্যা ও সুশাসন",
      "highlights": [
        "রাষ্ট্রের উপাদান ৪টি, প্লেটো ও এরিস্টটলের রাষ্ট্রদর্শন, সুশাসনের মূল ভিত্তি ও নৈতিকতা।",
        "Alal's GK Final Suggestion থেকে সংকলিত উচ্চমূল্যের প্রশ্নোত্তর।"
      ],
      "factsChart": [
        {
          "label": "মূল বিষয়",
          "value": "পৌরনীতি, রাষ্ট্রবিজ্ঞান, যুক্তিবিদ্যা ও সুশাসন"
        },
        {
          "label": "ফোকাস এরিয়া",
          "value": "নাগরিক অধিকার, সার্বভৌমত্ব, গণতন্ত্রের রূপরেখা ও নৈতিক মূল্যবোধ"
        }
      ],
      "duTips": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "traps": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "notes": "<p>পৌরনীতি, রাষ্ট্রবিজ্ঞান, যুক্তিবিদ্যা ও সুশাসন-এর উপর গভীর দখল নিশ্চিত করো। বিগত প্রশ্নব্যাংক বারবার রিভিশন দাও।</p>"
    },
    "dayQuizIds": [
      "du_b_2024_bn_03",
      "du_b_2024_bn_08",
      "du_b_2024_gk_02",
      "du_b_2024_gk_03",
      "du_b_2023_bn_01",
      "du_b_2023_bn_13",
      "du_b_2023_gk_22",
      "du_b_2022_bn_05",
      "du_b_2021_bn_12",
      "du_b_2021_bn_15",
      "du_b_2020_gk_13",
      "du_b_2019_bn_04",
      "du_b_2017_bn_05",
      "du_b_2015_bn_01",
      "du_d_2019_bn_01",
      "du_b_2011_bn_02",
      "du_d_2012_bn_01",
      "du_d_2009_bn_01",
      "du_b_2008_gk_04"
    ]
  },
  {
    "day": 19,
    "title": "Day 19: সুচেতনা ও পদ্মা (১০ম ও ১১তম পদ্য) • Synonyms & Antonyms • কম্পিউটার ও তথ্যপ্রযুক্তি",
    "badge": "Day 19 • Target 100",
    "schedule": {
      "morning": "Bangla: সুচেতনা (জীবনানন্দ দাশ - ১০ম পদ্য) ও পদ্মা (ফররুখ আহমদ - ১১তম পদ্য) (মূল পাঠ, স্লাইড ও সংলাপ)",
      "midday": "English: Synonyms, Antonyms & High-Yield Vocab Bank (নোটস ও প্র্যাকটিস)",
      "evening": "GK: কম্পিউটার ও তথ্যপ্রযুক্তি (ICT Fundamentals) (তথ্য ও অতীত প্রশ্ন)",
      "night": "Practice: বিগত বছরের ঢাবি বি ইউনিট প্রশ্ন সলভিং ও রিকল টেস্ট"
    },
    "bangla": {
      "topic": "সুচেতনা (জীবনানন্দ দাশ) ও পদ্মা (ফররুখ আহমদ)",
      "highlights": [
        "সুচেতনা (জীবনানন্দ দাশ): 'বনলতা সেন' (১৯৪২) কাব্যের গভীর দার্শনিক ও মানবিক কবিতা; দূরতর শুভদ্বীপের প্রত্যাশা।",
        "পদ্মা (ফররুখ আহমদ): 'সাত সাগরের মাঝি' (১৯৪৪) কাব্যের ভাঙাগড়া ও প্রাণপ্রবাহের রূপক কবিতা; মাত্রাবৃত্ত ছন্দ।",
        "একদিকে শুচিশুদ্ধ আগামীর মানবচেতনা, অন্যদিকে ধ্বংসের বুক চিরে জেগে ওঠা সংগ্রামী প্রাণশক্তি।"
      ],
      "notes": "<p>আধুনিক দার্শনিক কবিতা সুচেতনা ও ফররুখ আহমদের ঐতিহ্যবাহী নদীচেতনার অনন্য সাহিত্যিক পাঠ।</p>",
      "duAnalysis": [
        "সুচেতনা কবি: জীবনানন্দ দাশ",
        "পদ্মা ছন্দ: মাত্রাবৃত্ত ছন্দ"
      ],
      "traps": [
        "'সুচেতনা, তুমি এক দূরতর দ্বীপ'—এখানে সুচেতনা কোনো মানবী নয়, এক পরম মানবিক কল্যাণের আদর্শ।"
      ]
    },
    "english": {
      "topic": "Synonyms, Antonyms & High-Yield Vocab Bank",
      "rules": [
        {
          "ruleName": "Synonyms, Antonyms & High-Yield Vocab Bank",
          "formula": "Etymology, Word Roots & Contextual Lexicon",
          "explanation": "Advanced academic vocabulary frequently tested in DU B Unit, spelling error patterns and antonym matrices.",
          "example": "Identify the correct contextual usage in DU admission questions."
        }
      ],
      "memorizeList": [
        {
          "item": "Contextual Vocab",
          "meaning": "প্রাসঙ্গিক শব্দকোষ",
          "example": "Master the academic terminology."
        }
      ],
      "duTraps": [
        "Avoid common traps in sentence transformation and preposition collocations."
      ],
      "highlights": [
        "GRE / SAT Standard DU Vocabulary: ephemeral, pragmatic, ubiquitous, tenacious, ambivalent.",
        "Root words, prefixes (un-, dis-, in-, non-) and suffixes (-ous, -ful, -less).",
        "Foreign words & legal/literary phrases: alma mater, ad hoc, bona fide, status quo."
      ],
      "formulas": [
        {
          "name": "Root Word Decoding",
          "rule": "Bene (good) vs Mal (bad) / Chron (time)",
          "example": "Benevolent (দয়ালু) vs Malevolent (হিংসুটে); Synchronous (একই সময়ের)"
        }
      ],
      "traps": [
        "কনটেক্সচুয়াল অর্থ বুঝবে; ডিকশনারির প্রথম অর্থ সবসময় বাক্যে খাটে না।"
      ],
      "notes": "<p>উচ্চ-ফলনশীল শব্দভাণ্ডার। শব্দমুখস্থ করার পাশাপাশি মূল ধাতু ও প্রেক্ষাপট অনুযায়ী অর্থ মনে রাখো।</p>"
    },
    "gk": {
      "topic": "কম্পিউটার ও তথ্যপ্রযুক্তি (ICT Fundamentals)",
      "highlights": [
        "কম্পিউটার সংগঠন, মেমোরি ক্লাসিফিকেশন, আইপি অ্যাড্রেস, কৃত্রিম বুদ্ধিমত্তা ও ক্লাউড কম্পিউটিং।",
        "Alal's GK Final Suggestion থেকে সংকলিত উচ্চমূল্যের প্রশ্নোত্তর।"
      ],
      "factsChart": [
        {
          "label": "মূল বিষয়",
          "value": "কম্পিউটার ও তথ্যপ্রযুক্তি (ICT Fundamentals)"
        },
        {
          "label": "ফোকাস এরিয়া",
          "value": "হার্ডওয়্যার, সফটওয়্যার, বাইনারি, ইন্টারনেট, সাইবার নিরাপত্তা ও AI"
        }
      ],
      "duTips": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "traps": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "notes": "<p>কম্পিউটার ও তথ্যপ্রযুক্তি (ICT Fundamentals)-এর উপর গভীর দখল নিশ্চিত করো। বিগত প্রশ্নব্যাংক বারবার রিভিশন দাও।</p>"
    },
    "dayQuizIds": [
      "du_b_2024_bn_03",
      "du_b_2024_bn_08",
      "du_b_2024_gk_02",
      "du_b_2024_gk_03",
      "du_b_2023_bn_01",
      "du_b_2023_bn_13",
      "du_b_2023_gk_22",
      "du_b_2022_bn_05",
      "du_b_2021_bn_12",
      "du_b_2021_bn_15",
      "du_b_2020_gk_13",
      "du_b_2019_bn_04",
      "du_b_2017_bn_05",
      "du_b_2015_bn_01",
      "du_d_2019_bn_01",
      "du_b_2011_bn_02",
      "du_d_2012_bn_01",
      "du_d_2009_bn_01",
      "du_b_2008_gk_04"
    ]
  },
  {
    "day": 20,
    "title": "Day 20: প্রত্যাবর্তনের লজ্জা (১২তম পদ্য), সিরাজউদ্দৌলা নাটক ও চূড়ান্ত রিভিশন • Written English • সাম্প্রতিক ঘটনাবলি",
    "badge": "Day 20 • Target 100",
    "schedule": {
      "morning": "Bangla: প্রত্যাবর্তনের লজ্জা (আল মাহমুদ - ১২তম পদ্য), সিরাজউদ্দৌলা নাটক সমগ্র ও পূর্ণাঙ্গ সাহিত্য রিভিশন (মূল পাঠ, স্লাইড ও সংলাপ)",
      "midday": "English: Written English Masterclass (DU 20 Marks) (নোটস ও প্র্যাকটিস)",
      "evening": "GK: সাম্প্রতিক বাংলাদেশ ও আন্তর্জাতিক ঘটনাবলি (২০২৫-২০২৬) (তথ্য ও অতীত প্রশ্ন)",
      "night": "Practice: বিগত বছরের ঢাবি বি ইউনিট প্রশ্ন সলভিং ও রিকল টেস্ট"
    },
    "bangla": {
      "topic": "প্রত্যাবর্তনের লজ্জা (আল মাহমুদ), সিরাজউদ্দৌলা নাটক সমগ্র ও চূড়ান্ত রিভিশন",
      "highlights": [
        "প্রত্যাবর্তনের লজ্জা (আল মাহমুদ): মাটির সান্নিধ্য, শেকড়ে ফেরা এবং নাগরিক কৃত্রিমতার বিরুদ্ধে আত্মঅনুশোচনা।",
        "সিরাজউদ্দৌলা (সিকান্দার আবু জাফর): ঐতিহাসিক ঐতিহাসিক নাটক; ক্লাইভ, মীরজাফর, ঘসেটি বেগমের ষড়যন্ত্র ও দেশপ্রেমের রক্তক্ষরণ (১৯৬৫)।",
        "বাংলা ১ম ও ২য় পত্রের ২৪টি গদ্য-পদ্য, উপন্যাস ও নাটকের পূর্ণাঙ্গ সমন্বিত রিভিশন।"
      ],
      "notes": "<p>২০ দিনের সমাপনী মাস্টারক্লাস। সিরাজউদ্দৌলার দেশপ্রেম ও আল মাহমুদের মাটির টান দিয়ে পাঠ সমাপ্তি।</p>",
      "duAnalysis": [
        "নাটকের অংক: ৪টি",
        "সিরাজউদ্দৌলার প্রকাশ: ১৯৬৫"
      ],
      "traps": [
        "সিরাজউদ্দৌলা নাটকের অংক সংখ্যা ৪টি এবং দৃশ্য সংখ্যা ১২টি।"
      ]
    },
    "english": {
      "topic": "Written English Masterclass (DU 20 Marks)",
      "rules": [
        {
          "ruleName": "Written English Masterclass (DU 20 Marks)",
          "formula": "Passage Comprehension, Short Paragraphs & Translation",
          "explanation": "Strategies for passage reading, thematic short paragraphs, sentence rearrangement, punctuation and accurate translation.",
          "example": "Identify the correct contextual usage in DU admission questions."
        }
      ],
      "memorizeList": [
        {
          "item": "Contextual Vocab",
          "meaning": "প্রাসঙ্গিক শব্দকোষ",
          "example": "Master the academic terminology."
        }
      ],
      "duTraps": [
        "Avoid common traps in sentence transformation and preposition collocations."
      ],
      "highlights": [
        "Sentence Transformation: Simple, Complex, Compound conversion without changing sense.",
        "Short Composition / Paragraph Writing: Topic sentence, supporting details, concluding sentence.",
        "Translation from Bengali to English: contextual accuracy, tense concordance, passive voice."
      ],
      "formulas": [
        {
          "name": "Complex to Simple Transformation",
          "rule": "Since/As clause -> Being / Having + V3",
          "example": "As he was exhausted, he rested -> Being exhausted, he rested."
        }
      ],
      "traps": [
        "অনুবাদে আক্ষরিক অনুবাদের চেয়ে ভাবানুবাদ ও সঠিক ইংরেজি শব্দচয়ন বেশি নম্বর এনে দেয়।"
      ],
      "notes": "<p>লিখিত ইংরেজি প্রস্তুতি (২০ নম্বর)। নিয়মিত অনুচ্ছেদ রচনা, ট্রান্সলেশন ও ফ্রি-হ্যান্ড রাইটিং চর্চা করো।</p>"
    },
    "gk": {
      "topic": "সাম্প্রতিক বাংলাদেশ ও আন্তর্জাতিক ঘটনাবলি (২০২৫-২০২৬)",
      "highlights": [
        "২০২৫-২০২৬ সালের আলোচিত বৈশ্বিক ঘটনা, ক্রীড়া আসর, পুরস্কার ও বাংলাদেশের আন্তর্জাতিক সাফল্য।",
        "Alal's GK Final Suggestion থেকে সংকলিত উচ্চমূল্যের প্রশ্নোত্তর।"
      ],
      "factsChart": [
        {
          "label": "মূল বিষয়",
          "value": "সাম্প্রতিক বাংলাদেশ ও আন্তর্জাতিক ঘটনাবলি (২০২৫-২০২৬)"
        },
        {
          "label": "ফোকাস এরিয়া",
          "value": "শীর্ষ সম্মেলন, বৈশ্বিক নির্বাচন, নোবেল পুরস্কার ও সাম্প্রতিক বিশ্ব"
        }
      ],
      "duTips": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "traps": [
        "বিগত বছরের ঢাবি বি ও ডি ইউনিটের প্রশ্নগুলো ভালো করে রিভাইজ দাও।"
      ],
      "notes": "<p>সাম্প্রতিক বাংলাদেশ ও আন্তর্জাতিক ঘটনাবলি (২০২৫-২০২৬)-এর উপর গভীর দখল নিশ্চিত করো। বিগত প্রশ্নব্যাংক বারবার রিভিশন দাও।</p>"
    },
    "dayQuizIds": [
      "du_b_2024_bn_03",
      "du_b_2024_bn_08",
      "du_b_2024_gk_02",
      "du_b_2024_gk_03",
      "du_b_2023_bn_01",
      "du_b_2023_bn_13",
      "du_b_2023_gk_22",
      "du_b_2022_bn_05",
      "du_b_2021_bn_12",
      "du_b_2021_bn_15",
      "du_b_2020_gk_13",
      "du_b_2019_bn_04",
      "du_b_2017_bn_05",
      "du_b_2015_bn_01",
      "du_d_2019_bn_01",
      "du_b_2011_bn_02",
      "du_d_2012_bn_01",
      "du_d_2009_bn_01",
      "du_b_2008_gk_04"
    ]
  }
];

if (typeof window !== 'undefined') {
  window.ROUTINE_DATA = ROUTINE_DATA;
}
if (typeof module !== 'undefined') {
  module.exports = { ROUTINE_DATA };
}
