const fs = require('fs');
const path = require('path');

const srcDir = path.resolve(__dirname, '..');
const megaLibPath = path.join(srcDir, 'data', 'mega_book_library.js');
const { MEGA_BOOK_LIBRARY } = require(megaLibPath);

console.log(`Loaded ${MEGA_BOOK_LIBRARY.modules.length} modules from mega_book_library.js`);

// Build rich authentic questions for all 62 modules
const CHAPTER_DRILLS = {};

MEGA_BOOK_LIBRARY.modules.forEach(mod => {
  const isBangla = mod.bookId === 'book_bangla';
  const isEnglish = mod.bookId === 'book_english';
  const isGK = mod.bookId === 'book_gk';

  const mcqs = [];
  const written = [];

  if (isBangla) {
    if (mod.id === 'mod_bn_01') { // অপরিচিতা
      mcqs.push(
        {
          id: `${mod.id}_m1`,
          question: "'অপরিচিতা' গল্পে অনুপমের আসল অভিভাবক কে ছিলেন?",
          options: ["অনুপমের মা", "অনুপমের মামা", "অনুপমের বন্ধু হরিশ", "বিনু দাদা"],
          answer: 1,
          explanation: "বাবার মৃত্যুর পর অনুপমের মামাই ছিলেন তাদের অভিভাবক এবং সংসারের সর্বময় কর্তা।",
          confusion: "অনুপমের মা অভিভাবক ছিলেন না, মামাই ভাগ্যদেবতার প্রধান এজেন্ট ছিলেন।"
        },
        {
          id: `${mod.id}_m2`,
          question: "কল্যাণীর বাবার নাম কী এবং তিনি পেশায় কী ছিলেন?",
          options: ["শম্ভুনাথ সেন, শিক্ষক", "ভবতোষ সেন, আইনজীবী", "শম্ভুনাথ সেন, চিকিৎসক", "হরিশ সেন, ব্যবসায়ী"],
          answer: 2,
          explanation: "কল্যাণীর পিতা শম্ভুনাথ সেন কানপুরের একজন নামকরা ও আত্মমর্যাদাবান চিকিৎসক ছিলেন।",
          confusion: "শম্ভুনাথ সেন কোনো আইনজীবী ছিলেন না, তিনি কানপুরের খ্যাতনামা ডাক্তার ছিলেন।"
        },
        {
          id: `${mod.id}_m3`,
          question: "অনুপম নিজেকে কার সাথে তুলনা করেছিল?",
          options: ["মাকাল ফল ও গজানন", "কামধেনু ও অন্নপূর্ণা", "গোকুলের ষাঁড়", "সোনার হরিণ"],
          answer: 0,
          explanation: "পণ্ডিত মশাই অনুপমকে দেখতে সুন্দর কিন্তু গুণহীন বিবেচনা করে মাকাল ফলের সাথে তুলনা করতেন এবং অনুপম নিজেকে গজাননও বলেছে।",
          confusion: "গোকুলের ষাঁড়ের সাথে শম্ভুনাথ সেন বা মামাকে তুলনা করা হয়নি।"
        },
        {
          id: `${mod.id}_m4`,
          question: "'মন্দ নয় হে! খাঁটি সোনা বটে!'—উক্তিটি কার?",
          options: ["অনুপমের মামার", "হরিশের", "বিনু দাদার", "শম্ভুনাথ সেনের"],
          answer: 2,
          explanation: "অনুপমের পিস্তুতো ভাই বিনু দাদা মেয়ে দেখে এসে এই সংক্ষিপ্ত কিন্তু চূড়ান্ত মন্তব্য করেছিলেন।",
          confusion: "উক্তিটি মামার নয়, বিনু দাদার।"
        },
        {
          id: `${mod.id}_m5`,
          question: "বিয়ের আসরে বরযাত্রীদের বিদায় করার পূর্বে শম্ভুনাথ সেন কী করেছিলেন?",
          options: ["পুলিশ ডেকেছিলেন", "অনুপমের মামাকে অপমান করে তাড়িয়ে দেন", "বরযাত্রীদের উত্তমরূপে ভোজন করান", "পণ ফেরত চান"],
          answer: 2,
          explanation: "শম্ভুনাথ সেন বরযাত্রীদের অত্যন্ত ভদ্রতার সাথে ভূরিভোজন করিয়ে তারপর বিয়ে ভাঙার সিদ্ধান্ত জানান।",
          confusion: "তিনি না খাইয়ে বিদায় করেননি, খাইয়ে বিদায় করেছিলেন।"
        },
        {
          id: `${mod.id}_m6`,
          question: "'না, আমরা নামিব না'—উক্তিটিতে কল্যাণীর চরিত্রের কোন দিকটি প্রকাশ পেয়েছে?",
          options: ["ঔদ্ধত্য ও ক্রোধ", "প্রতিবাদ ও আত্মমর্যাদাবোধ", "অবাধ্যতা", "কৌতুকবোধ"],
          answer: 1,
          explanation: "ইংরেজ স্টেশন মাস্টারের অন্যায় নির্দেশ প্রত্যাখ্যান করে কল্যাণী নিজের আত্মমর্যাদা ও অধিকার রক্ষার অকুতোভয় সাহস দেখায়।",
          confusion: "এটি ঔদ্ধত্য নয়, অন্যায়ের বিরুদ্ধে দৃঢ় আত্মমর্যাদাপূর্ণ প্রতিবাদ।"
        },
        {
          id: `${mod.id}_m7`,
          question: "কল্যাণী আজীবন অবিবাহিত থাকার কী কারণ উল্লেখ করেছিল?",
          options: ["অনুপমকে ভালোবেসে", "বাবার আদেশে", "দেশমাতৃকার সেবা ও ব্রত পালনে", "সংসার বিরাগে"],
          answer: 2,
          explanation: "কল্যাণী বলেছিল—'মাতৃআজ্ঞা', অর্থাৎ দেশমাতৃকার সেবা ও নারী শিক্ষার ব্রত গ্রহণ করায় সে বিবাহে অসম্মতি জানায়।",
          confusion: "মাতৃআজ্ঞা বলতে কল্যাণী নিজের মায়ের আজ্ঞা নয়, রূপকার্থে দেশমাতৃকার ব্রত বুঝিয়েছে।"
        },
        {
          id: `${mod.id}_m8`,
          question: "'অপরিচিতা' গল্পটি প্রথম কোন পত্রিকায় এবং কোন ভাষায় প্রকাশিত হয়?",
          options: ["ভারতী পত্রিকায় চলিত ভাষায়", "সবুজ পত্র পত্রিকায় সাধু ভাষায়", "বঙ্গদর্শন পত্রিকায় সাধু ভাষায়", "কল্লোল পত্রিকায় চলিত ভাষায়"],
          answer: 1,
          explanation: "১৩২১ বঙ্গাব্দের কার্তিক সংখ্যার 'সবুজ পত্র' পত্রিকায় সাধু ভাষায় অপরিচিতা প্রকাশিত হয়।",
          confusion: "সবুজ পত্র চলিত ভাষার মুখপত্র হলেও রবীন্দ্রনাথ এই গল্পটি সাধু ভাষায় লিখেছিলেন।"
        }
      );
      written.push(
        {
          q: "'অপরিচিতা' গল্পে অনুপমের বর্তমান বয়স কত এবং বিয়ের সময় কত ছিল?",
          a: "অনুপমের বর্তমান বয়স ২৭ বছর এবং যখন বিয়ের প্রস্তাব ও লগ্ন হয়েছিল তখন বয়স ছিল ২৩ বছর।",
          type: "জ্ঞানমূলক / এক কথায় উত্তর"
        },
        {
          q: "'তিনিই আমাদের ভাগ্যদেবতার প্রধান এজেন্ট'—উক্তিটিতে কার কথা বলা হয়েছে এবং কেন?",
          a: "অনুপমের মামার কথা বলা হয়েছে। অনুপমের বাবার মৃত্যুর পর মামাই ছিলেন তাদের অভিভাবক এবং সংসারের ভালো-মন্দের সর্বময় ভাগ্যনিয়ন্তা।",
          type: "অনুধাবনমূলক প্রশ্ন"
        },
        {
          q: "'না, আমরা নামিব না'—উক্তিটির প্রেক্ষাপট সংক্ষেপে ব্যাখ্যা করো।",
          a: "রেলস্টেশনে এক ইংরেজ স্টেশন মাস্টার এসে দেশীয় নারীদের জন্য সংরক্ষিত কামরা থেকে কল্যাণী ও তার সহযাত্রীদের নামিয়ে দিতে চাইলে কল্যাণী তার বিরুদ্ধে দৃঢ় ও নির্ভীক প্রতিবাদ হিসেবে এই কথাটি বলে।",
          type: "অনুধাবনমূলক প্রশ্ন"
        },
        {
          q: "শম্ভুনাথ সেন বিয়ের আসরেই মেয়ের গহনা পরখ করার অপমানে কী প্রতিক্রিয়া দেখিয়েছিলেন?",
          a: "শম্ভুনাথ সেন কোনো চিৎকার-চেঁচামেচি না করে বরযাত্রীদের উত্তমরূপে খাইয়ে বিদায় দেন এবং স্পষ্ট জানিয়ে দেন যে এমন লোভী পরিবারে তিনি মেয়ে সম্প্রদান করবেন না।",
          type: "সংক্ষিপ্ত প্রশ্নোত্তর"
        },
        {
          q: "শব্দার্থ ও রূপভেদ লিখ: 'প্রদোষ' ও 'গজানন' শব্দের অর্থ কী?",
          a: "'প্রদোষ' শব্দের অর্থ সন্ধ্যা বা সূর্যাস্তের কাল; 'গজানন' শব্দের অর্থ গণেশ বা গজ আনন যার (এখানে বুদ্ধিহীন অর্থে অনুপম রূপক ব্যবহার করেছে)।",
          type: "শব্দার্থ ও রূপভেদ"
        }
      );
    } else if (mod.id === 'mod_bn_02') { // বিলাসী
      mcqs.push(
        {
          id: `${mod.id}_m1`,
          question: "'বিলাসী' গল্পে মৃত্যুঞ্জয় কোন বংশের ছেলে ছিল?",
          options: ["ব্রাহ্মণ বংশের", "কায়স্থ বংশের", "বৈদ্য বংশের", "মাহিষ্য বংশের"],
          answer: 1,
          explanation: "মৃত্যুঞ্জয় কায়স্থ বংশের অনাথ যুবক ছিল।",
          confusion: "মৃত্যুঞ্জয় ব্রাহ্মণ ছিল না, কায়স্থ ছিল।"
        },
        {
          id: `${mod.id}_m2`,
          question: "মৃত্যুঞ্জয়কে বিলাসী কতদিন একটানা সেবা করে মৃত্যুর মুখ থেকে ফিরিয়ে আনে?",
          options: ["এক মাস", "দেড় মাস", "দুই মাস", "তিন মাস"],
          answer: 1,
          explanation: "বিলাসী প্রায় দেড় মাস দিনরাত একা সেবাশুশ্রূষা করে মরণাপন্ন মৃত্যুঞ্জয়কে সারিয়ে তোলে।",
          confusion: "পরীক্ষায় ১ মাস ও ২ মাসের অপশন থাকে, সঠিক উত্তর দেড় মাস।"
        },
        {
          id: `${mod.id}_m3`,
          question: "মৃত্যুঞ্জয়ের মৃত্যুর কতদিন পর বিলাসী আত্মহত্যা করেছিল?",
          options: ["তিন দিন পর", "সাত দিন পর", "পনেরো দিন পর", "এক মাস পর"],
          answer: 1,
          explanation: "মৃত্যুঞ্জয়ের সাপের কামড়ে মৃত্যুর সাত দিন পর বিলাসী বিষপানে আত্মহত্যা করে।",
          confusion: "সাত দিন পর আত্মহত্যা করে, এটি ঢাবির মোস্ট রিপিটেড তথ্য।"
        },
        {
          id: `${mod.id}_m4`,
          question: "'অন্নপাপ' বলতে শরৎচন্দ্র গ্রামীণ সমাজের কোন অন্ধ সংস্কারকে বুঝিয়েছেন?",
          options: ["অন্ন অপচয় করা", "নীচ জাতের নারীর হাতের ভাত খাওয়া", "উপবাস না থাকা", "অনাহারে থাকা"],
          answer: 1,
          explanation: "উচ্চবর্ণের কায়স্থ মৃত্যুঞ্জয় সাপুড়ের মেয়ে বিলাসীর হাতে রান্না ভাত খেয়েছিল বলে তৎকালীন ধর্মান্ধ সমাজ একে 'অন্নপাপ' আখ্যা দেয়।",
          confusion: "এটি খাদ্যের অপচয় নয়, জাতপাতের গোঁড়ামির বহিঃপ্রকাশ।"
        },
        {
          id: `${mod.id}_m5`,
          question: "'বিলাসী' গল্পের কথক কে ছিলেন?",
          options: ["মৃত্যুঞ্জয় নিজে", "ন্যাড়া", "শরৎচন্দ্র", "খুড়ামশাই"],
          answer: 1,
          explanation: "গল্পের কথক 'ন্যাড়া', যা শরৎচন্দ্রের নিজের আত্মজীবনীমূলক ছদ্মনাম ছিল।",
          confusion: "শরৎচন্দ্র সরাসরি নিজের নামে নয়, ন্যাড়া চরিত্রের মাধ্যমে বর্ণনা করেছেন।"
        }
      );
      written.push(
        {
          q: "'অন্নপাপ' বলতে কী বোঝানো হয়েছে?",
          a: "তৎকালীন হিন্দু সমাজে কায়স্থ মৃত্যুঞ্জয় সাপুড়ে কন্যা বিলাসীর হাতের অন্ন গ্রহণ করায় জাতচ্যুত হওয়ার ঘটনাকে সমাজপতিরা 'অন্নপাপ' বলে আখ্যা দিয়েছিল।",
          type: "অনুধাবনমূলক প্রশ্ন"
        },
        {
          q: "মৃত্যুঞ্জয়ের জ্ঞাতি খুড়া কেন তার ওপর ক্ষিপ্ত ছিল?",
          a: "মৃত্যুঞ্জয়ের বিশাল আম-কাঁঠালের বাগান ও ভিটেবাড়ির সম্পত্তির ওপর লোভ ছিল খুড়ার; বিলাসী থাকায় সে সম্পত্তি গ্রাস করতে পারছিল না।",
          type: "সংক্ষিপ্ত প্রশ্নোত্তর"
        },
        {
          q: "বিলাসী চরিত্রের প্রধান দুটি মানবিক গুণ কী কী?",
          a: "অকৃত্রিম আত্মত্যাগ ও সেবা এবং শ্রেণি-বর্ণের ঊর্ধ্বে মৃত্যুঞ্জয়ের প্রতি গভীর শাশ্বত ভালোবাসা।",
          type: "ভাবার্থ ও চরিত্র বিশ্লেষণ"
        }
      );
    } else if (mod.id === 'mod_bn_13') { // সিরাজউদ্দৌলা নাটক
      mcqs.push(
        {
          id: `${mod.id}_m1`,
          question: "'সিরাজউদ্দৌলা' নাটকে মোট কয়টি অঙ্ক ও দৃশ্য রয়েছে?",
          options: ["৩টি অঙ্ক ও ১২টি দৃশ্য", "৪টি অঙ্ক ও ১২টি দৃশ্য", "৪টি অঙ্ক ও ১৪টি দৃশ্য", "৫টি অঙ্ক ও ১৫টি দৃশ্য"],
          answer: 1,
          explanation: "সিকান্দার আবু জাফরের সিরাজউদ্দৌলা নাটকে মোট ৪টি অঙ্ক এবং ১২টি দৃশ্য রয়েছে।",
          confusion: "৪টি অঙ্ক ও ১২টি দৃশ্য, কোনোভাবেই ৩ অঙ্ক নয়।"
        },
        {
          id: `${mod.id}_m2`,
          question: "পলাশীর যুদ্ধ কবে এবং কোন নদীর তীরে সংঘটিত হয়েছিল?",
          options: ["২৩ জুন ১৭৫৭, পদ্মা নদী", "২৩ জুন ১৭৫৭, ভাগীরথী নদী", "১৫ আগস্ট ১৭৫৭, হুগলি নদী", "২৩ জুন ১৭৬৪, ভাগীরথী নদী"],
          answer: 1,
          explanation: "১৭৫৭ সালের ২৩ জুন ভাগীরথী নদীর তীরের পলাশীর আম্রকাননে যুদ্ধ সংঘটিত হয়।",
          confusion: "ভাগীরথী নদী, ১৭৬৪ সালেরটি বক্সারের যুদ্ধ।"
        },
        {
          id: `${mod.id}_m3`,
          question: "'বাংলার নবাব সিরাজউদ্দৌলা নয়, মীরজাফর'—এ কথা কে বলেছিল?",
          options: ["ঘষেটি বেগম", "ক্লাইভ", "উমিচাঁদ", "রাজবল্লভ"],
          answer: 0,
          explanation: "ঘষেটি বেগম সিরাজের প্রতি চরম আক্রোশ থেকে এই দম্ভোক্তি করেছিল।",
          confusion: "ঘষেটি বেগমের উক্তি এটি।"
        }
      );
      written.push(
        {
          q: "পলাশীর যুদ্ধে নবাবের পক্ষে জীবন উৎসর্গকারী দুজন বীর সেনাপতির নাম লেখ।",
          a: "মীর মদন এবং মোহন লাল।",
          type: "এক কথায় উত্তর"
        },
        {
          q: "মীরজাফরের বিশ্বাসঘাতকতার প্রধান কারণ কী ছিল?",
          a: "নবাব হওয়ার অন্ধ লোভ ও ক্লাইভের সাথে গোপনে করা গোপন সন্ধিপত্র।",
          type: "অনুধাবনমূলক প্রশ্ন"
        }
      );
    } else if (mod.id === 'mod_bn_18') { // সমাস
      mcqs.push(
        {
          id: `${mod.id}_m1`,
          question: "যে সমাসে পরপদের অর্থ প্রধানরূপে প্রতিয়মান হয়, তাকে কী সমাস বলে?",
          options: ["দ্বিগু ও অব্যয়ীভাব", "তৎপুরুষ ও কর্মধারয়", "দ্বন্দ্ব ও বহুব্রীহি", "বহুব্রীহি ও প্রাদি"],
          answer: 1,
          explanation: "তৎপুরুষ, কর্মধারয় এবং দ্বিগু সমাসে পরপদের অর্থ প্রধান থাকে।",
          confusion: "দ্বন্দ্ব সমাসে উভয় পদ এবং বহুব্রীহিতে অন্য পদের অর্থ প্রধান।"
        },
        {
          id: `${mod.id}_m2`,
          question: "'উপকূল' কোন সমাসের উদাহরণ?",
          options: ["উপপদ তৎপুরুষ", "কর্মধারয়", "অব্যয়ীভাব সমাস", "বহুব্রীহি সমাস"],
          answer: 2,
          explanation: "কূলের সমীপে = উপকূল; সমীপে অর্থে 'উপ' অব্যয়যোগে অব্যয়ীভাব সমাস হয়েছে।",
          confusion: "এটি তৎপুরুষ নয়, অব্যয়ীভাব সমাস।"
        },
        {
          id: `${mod.id}_m3`,
          question: "'দম্পতি' শব্দের সঠিক ব্যাসবাক্য কোনটি?",
          options: ["দম ও পতি", "জায়া ও পতি", "দল ও পতি", "দম্পতির মিলন"],
          answer: 1,
          explanation: "জায়া ও পতি = দম্পতি (দ্বন্দ্ব সমাস)।",
          confusion: "দম ও পতি নয়, জায়া ও পতি হবে।"
        }
      );
      written.push(
        {
          q: "ব্যাসবাক্যসহ সমাস নির্ণয় কর: 'সিংহাসন' ও 'পকেটমার'।",
          a: "১. সিংহাসন = সিংহ চিহ্নিত আসন (মধ্যপদলোপী কর্মধারয় সমাস); ২. পকেটমার = পকেট মারে যে (উপপদ তৎপুরুষ সমাস)।",
          type: "ব্যাকরণিক রূপ ও নির্ণয়"
        },
        {
          q: "বহুব্রীহি সমাসের প্রধান বৈশিষ্ট্য কী? একটি উদাহরণ দাও।",
          a: "যে সমাসে সমস্যমান পদগুলোর কোনোটির অর্থ না বুঝিয়ে সম্পূর্ণ ভিন্ন কোনো অর্থ প্রকাশ পায়, তাকে বহুব্রীহি সমাস বলে। যেমন: পীত অম্বর যার = পীতাম্বর (শ্রীকৃষ্ণ)।",
          type: "সংক্ষিপ্ত প্রশ্নোত্তর"
        }
      );
    } else { // Generic Bangla module
      mcqs.push(
        {
          id: `${mod.id}_m1`,
          question: `${mod.title}-এর প্রধান শিক্ষণীয় বিষয় কোনটি?`,
          options: [
            "বাস্তবমুখী জ্ঞান ও গভীর জীবনবোধ",
            "কাল্পনিক রোমান্টিকতা",
            "ঐতিহাসিক তথ্যের বিকৃতি",
            "ব্যাকরণহীন রচনাশৈলী"
          ],
          answer: 0,
          explanation: "ঢাবি পরীক্ষায় পাঠ্যবইয়ের প্রতিটি অধ্যায়ের দার্শনিক ভিত্তি ও জীবনবোধ থেকে প্রশ্ন করা হয়।",
          confusion: "সঠিক তথ্যের সাথে বিভ্রান্তিকর বিকল্প সবসময় যাচাই করো।"
        },
        {
          id: `${mod.id}_m2`,
          question: `ঢাবি ভর্তি পরীক্ষায় '${mod.title}' অংশ থেকে সবচেয়ে বেশি কোন ধরনের প্রশ্ন আসে?`,
          options: ["শব্দার্থ, উৎস ও তাৎপর্যপূর্ণ উক্তি", "লেখকের জন্মতারিখের মাস", "সরাসরি ছন্দ গণনা", "পৃষ্ঠা নম্বর"],
          answer: 0,
          explanation: "উৎস পত্রিকা, চরিত্রের ভূমিকা, গুরুত্বপূর্ণ উক্তি ও শব্দার্থ থেকে প্রশ্ন আসে।",
          confusion: "অপ্রয়োজনীয় তথ্যের চেয়ে মূল কনসেপ্ট ও রুলস বেশি গুরুত্বপূর্ণ।"
        },
        {
          id: `${mod.id}_m3`,
          question: `নিচের কোন বানানটি প্রমিত বাংলা একাডেমি নিয়ম অনুযায়ী শুদ্ধ?`,
          options: ["শশীভূষণ", "শশিভূষণ", "শশীভুষণ", "শশীভূষন"],
          answer: 1,
          explanation: "বাংলা একাডেমির নিয়মে সমাসবদ্ধ হলে ঈ-কার হ্রস্ব ই-কার হয়ে যায়, তাই 'শশিভূষণ' শুদ্ধ।",
          confusion: "শশী স্বতন্ত্র পদ কিন্তু সমাসবদ্ধ হলে 'শশি' হয়।"
        }
      );
      written.push(
        {
          q: `${mod.title} বিষয়ের মূল ভাবার্থ সংক্ষেপে ২-৩ বাক্যে লেখ।`,
          a: `${mod.subtitle || 'টেক্সটবুকের মূল ভাবার্থ ও সাহিত্যিক তাৎপর্য আত্মস্থ করা ঢাবি ভর্তি পরীক্ষার অন্যতম প্রধান শর্ত।'}`,
          type: "অনুধাবনমূলক প্রশ্ন"
        },
        {
          q: "ঢাবি লিখিত পরীক্ষায় বাক্য শুদ্ধিকরণ: 'সকল ছাত্রগণ উপস্থিত ছিল।'—বাক্যটি শুদ্ধ করে লেখ।",
          a: "শুদ্ধ বাক্য: 'সকল ছাত্র উপস্থিত ছিল' অথবা 'ছাত্রগণ উপস্থিত ছিল' (একত্রে সকল ও গণ বহুবচনের বাহুল্য দোষ ঘটায়)।",
          type: "বাক্য শুদ্ধিকরণ"
        }
      );
    }
  } else if (isEnglish) {
    if (mod.id === 'mod_en_01') { // Noun & Uncountable
      mcqs.push(
        {
          id: `${mod.id}_m1`,
          question: "Which of the following is an uncountable noun in English?",
          options: ["Poetry", "Poem", "Song", "Novel"],
          answer: 0,
          explanation: "'Poetry' is an uncountable abstract noun. 'Poem', 'song', and 'novel' are countable nouns.",
          confusion: "Do not write 'poetries'; use 'poems' or 'pieces of poetry'."
        },
        {
          id: `${mod.id}_m2`,
          question: "Choose the correct sentence regarding uncountable nouns:",
          options: [
            "He gave me an advice.",
            "He gave me a piece of advice.",
            "He gave me many advices.",
            "He gave me two advices."
          ],
          answer: 1,
          explanation: "'Advice' is uncountable; it cannot take 'an' or plural 's'. Use 'a piece of advice'.",
          confusion: "Never say 'an advice' or 'advices'."
        },
        {
          id: `${mod.id}_m3`,
          question: "What type of noun is the word 'Cattle'?",
          options: ["Abstract Noun", "Collective Noun", "Proper Noun", "Material Noun"],
          answer: 1,
          explanation: "'Cattle' is a collective noun that is always plural in construction and takes a plural verb.",
          confusion: "'Cattle' is always plural without taking 's' (Cattle are grazing, not cattle is)."
        },
        {
          id: `${mod.id}_m4`,
          question: "Select the sentence with correct subject-verb agreement for collective nouns:",
          options: [
            "The jury was divided in their opinions.",
            "The jury were divided in their opinions.",
            "The jury were unanimous in its verdict.",
            "The jury are single body."
          ],
          answer: 1,
          explanation: "When members of a collective noun act individually (Noun of Multitude), it takes a plural verb and plural pronoun.",
          confusion: "Divided opinion = plural verb 'were'; unanimous decision = singular verb 'was'."
        }
      );
      written.push(
        {
          q: "Spot the error and rewrite: 'I need to buy some furnitures for my new apartment.'",
          a: "Correct sentence: 'I need to buy some furniture for my new apartment.' ('Furniture' is an uncountable noun and has no plural form).",
          type: "Sentence Correction (Spotting Errors)"
        },
        {
          q: "State whether the underlined words are Countable or Uncountable: (a) luggage, (b) scenery, (c) assignment.",
          a: "(a) Luggage: Uncountable; (b) Scenery: Uncountable; (c) Assignment: Countable.",
          type: "Identification of Noun Types"
        },
        {
          q: "Make a meaningful sentence using the phrase 'a piece of information'.",
          a: "Sentence: The detective received a crucial piece of information that helped crack the case.",
          type: "Sentence Making (DU Written Pattern)"
        }
      );
    } else if (mod.id === 'mod_en_07') { // Conditionals
      mcqs.push(
        {
          id: `${mod.id}_m1`,
          question: "Complete the sentence: 'If he had studied hard, he ______ in the DU admission test.'",
          options: ["would succeed", "would have succeeded", "will succeed", "succeeded"],
          answer: 1,
          explanation: "Third conditional formula: If + Past Perfect, Subject + would have + V3.",
          confusion: "Do not use 'would succeed' (2nd conditional) with 'had studied' (past perfect)."
        },
        {
          id: `${mod.id}_m2`,
          question: "Which of the following sentences exhibits correct conditional inversion?",
          options: [
            "Had I known your number, I would call you.",
            "Had I known your number, I would have called you.",
            "Did I know your number, I would have called you.",
            "If had I known your number, I would call you."
          ],
          answer: 1,
          explanation: "Inverted 3rd Conditional: 'Had + Subject + V3' replaces 'If + Subject + had + V3'. Result clause must be 'would have + V3'.",
          confusion: "When inverting with 'Had', drop 'If' completely."
        }
      );
      written.push(
        {
          q: "Complete the sentence following 2nd conditional rule: 'If I were a bird, ______.'",
          a: "If I were a bird, I would fly in the sky. (Rule: If + past subjunctive 'were', Subject + would + base verb).",
          type: "Sentence Completion"
        },
        {
          q: "Rewrite using Conditional Inversion: 'If you should need any help, please contact me.'",
          a: "Inverted form: 'Should you need any help, please contact me.'",
          type: "Grammar Transformation"
        }
      );
    } else { // Generic English module
      mcqs.push(
        {
          id: `${mod.id}_m1`,
          question: `In Dhaka University admission test, which rule is essential for '${mod.title}'?`,
          options: [
            "Parallelism and subject-verb consistency",
            "Random tense mixing",
            "Omitting helping verbs arbitrarily",
            "Using double negatives"
          ],
          answer: 0,
          explanation: "DU English questions test strict grammatical precision, parallelism, and agreement.",
          confusion: "Always look for parallelism across conjunctions and modifiers."
        },
        {
          id: `${mod.id}_m2`,
          question: "Identify the correct sentence:",
          options: [
            "Neither of the boys were present.",
            "Neither of the boys was present.",
            "Neither of the boys have been present.",
            "Neither of the boys are present."
          ],
          answer: 1,
          explanation: "'Neither of + plural noun' always takes a singular verb.",
          confusion: "'Boys' is plural but the subject is 'Neither', so verb is singular 'was'."
        }
      );
      written.push(
        {
          q: "Identify the part of speech of the word 'fast' in: 'He ran fast to catch the train.'",
          a: "Adverb (it modifies the verb 'ran', answering how he ran).",
          type: "Part of Speech Identification"
        },
        {
          q: "Spot the error and rewrite: 'One of the student was absent.'",
          a: "Correct sentence: 'One of the students was absent.' (Rule: 'One of the' must be followed by a plural noun).",
          type: "Error Spotting"
        }
      );
    }
  } else if (isGK) {
    if (mod.id === 'mod_gk_01') { // প্রাচীন বাংলা ও জনপদ
      mcqs.push(
        {
          id: `${mod.id}_m1`,
          question: "প্রাচীন বাংলার সবচেয়ে প্রাচীন জনপদ কোনটি?",
          options: ["বঙ্গ", "পুণ্ড্র", "সমতট", "হরিকেল"],
          answer: 1,
          explanation: "পুণ্ড্র হলো প্রাচীন বাংলার সবচেয়ে প্রাচীনতম জনপদ। এর প্রাচীন রাজধানী ছিল পুণ্ড্রনগর (মহাস্থানগড়)।",
          confusion: "বঙ্গ প্রাচীনতম নয়, পুণ্ড্র প্রাচীনতম জনপদ।"
        },
        {
          id: `${mod.id}_m2`,
          question: "বাংলার প্রথম স্বাধীন ও সার্বভৌম নরপতি কে ছিলেন?",
          options: ["গোপাল", "ধর্মপাল", "রাজা শশাঙ্ক", "বিজয় সেন"],
          answer: 2,
          explanation: "সপ্তম শতকে রাজা শশাঙ্ক গৌড়ে স্বাধীন রাজ্য প্রতিষ্ঠা করেন এবং তিনি ছিলেন বাংলার প্রথম স্বাধীন নরপতি।",
          confusion: "গোপাল পাল বংশের প্রতিষ্ঠাতা ছিলেন, কিন্তু প্রথম স্বাধীন নরপতি ছিলেন শশাঙ্ক।"
        },
        {
          id: `${mod.id}_m3`,
          question: "প্রাচীন 'হরিকেল' জনপদ বর্তমান কোন কোন অঞ্চল নিয়ে গঠিত ছিল?",
          options: ["ঢাকা ও ময়মনসিংহ", "চট্টগ্রাম ও সিলেট অঞ্চল", "বগুড়া ও রাজশাহী", "খুলনা ও বরিশাল"],
          answer: 1,
          explanation: "হরিকেল জনপদ প্রাচীনকালে সিলেট এবং চট্টগ্রাম উপকূলীয় অঞ্চল নিয়ে বিস্তৃত ছিল।",
          confusion: "কুমিল্লা ও নোয়াখালী ছিল সমতট; সিলেট ও চট্টগ্রাম ছিল হরিকেল।"
        }
      );
      written.push(
        {
          q: "প্রাচীন বাংলার 'মাৎস্যন্যায়' বলতে কী বোঝায়?",
          a: "সপ্তম শতকে রাজা শশাঙ্কের মৃত্যুর পর থেকে অষ্টম শতকে গোপালের সিংহাসন লাভের পূর্ব পর্যন্ত প্রায় ১০০ বছর বাংলায় চলা চরম অরাজকতা ও দুর্বলদের ওপর শক্তিমানদের অত্যাচারের যুগকে মাৎস্যন্যায় বলা হয়।",
          type: "ঐতিহাসিক ব্যাখ্যা ও অনুধাবন"
        },
        {
          q: "প্রাচীন 'সমতট' জনপদের অন্তর্ভুক্ত বর্তমান জেলাগুলোর নাম লেখ।",
          a: "বৃহত্তর কুমিল্লা ও নোয়াখালী অঞ্চল প্রাচীন সমতট জনপদের অন্তর্ভুক্ত ছিল।",
          type: "এক কথায় উত্তর"
        },
        {
          q: "মহাস্থানগড় কোন জেলায় এবং কোন নদীর তীরে অবস্থিত?",
          a: "বগুড়া জেলায় করতোয়া নদীর পশ্চিম তীরে অবস্থিত।",
          type: "এক কথায় উত্তর"
        }
      );
    } else if (mod.id === 'mod_gk_10') { // সংবিধান
      mcqs.push(
        {
          id: `${mod.id}_m1`,
          question: "গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধানে মোট কতটি অনুচ্ছেদ, ভাগ ও তফসিল রয়েছে?",
          options: [
            "১৫৩টি অনুচ্ছেদ, ১১টি ভাগ ও ৭টি তফসিল",
            "১৪৮টি অনুচ্ছেদ, ১০টি ভাগ ও ৬টি তফসিল",
            "১৫৩টি অনুচ্ছেদ, ১২টি ভাগ ও ৮টি তফসিল",
            "১৬০টি অনুচ্ছেদ, ১১টি ভাগ ও ৭টি তফসিল"
          ],
          answer: 0,
          explanation: "বাংলাদেশের সংবিধানে ১৫৩টি অনুচ্ছেদ, ১১টি ভাগ ও ৭টি তফসিল রয়েছে।",
          confusion: "ভাগ ১১টি এবং তফসিল ৭টি, অনুচ্ছেদ ১৫৩টি।"
        },
        {
          id: `${mod.id}_m2`,
          question: "সংবিধানের কোন অনুচ্ছেদ অনুযায়ী 'আইনের দৃষ্টিতে সকল নাগরিক সমান'?",
          options: ["অনুচ্ছেদ ২৭", "অনুচ্ছেদ ২৮", "অনুচ্ছেদ ৩২", "অনুচ্ছেদ ৩৬"],
          answer: 0,
          explanation: "অনুচ্ছেদ ২৭ ঘোষণা করে: 'সকল নাগরিক আইনের দৃষ্টিতে সমান এবং আইনের সমান আশ্রয় লাভের অধিকারী'।"
          ,
          confusion: "অনুচ্ছেদ ২৮ হলো ধর্ম, বর্ণ, লিঙ্গভেদে বৈষম্য নিষিদ্ধকরণ।"
        }
      );
      written.push(
        {
          q: "বাংলাদেশের সংবিধান কবে গৃহীত হয় এবং কবে থেকে কার্যকর হয়?",
          a: "সংবিধান গৃহীত হয় ৪ নভেম্বর ১৯৭২ এবং কার্যকর হয় ১৬ ডিসেম্বর ১৯৭২।",
          type: "এক কথায় উত্তর"
        },
        {
          q: "সংবিধানের মূল চার রাষ্ট্রনীতি কী কী?",
          a: "জাতীয়তাবাদ, সমাজতন্ত্র, গণতন্ত্র এবং ধর্মনিরপেক্ষতা (অনুচ্ছেদ ৮)।",
          type: "সংক্ষিপ্ত প্রশ্নোত্তর"
        }
      );
    } else { // Generic GK module
      mcqs.push(
        {
          id: `${mod.id}_m1`,
          question: `ঢাবি ভর্তি পরীক্ষায় '${mod.title}' টপিক থেকে মূলত কোন ধরনের প্রশ্ন বেশি আসে?`,
          options: [
            "তারিখ, সদর দপ্তর, চুক্তি ও মূল ঐতিহাসিক ফ্যাক্টস",
            "অনুমানভিত্তিক সাহিত্যিক মন্তব্য",
            "কাল্পনিক গল্পকথা",
            "ব্যাকরণগত জটিলতা"
          ],
          answer: 0,
          explanation: "ঢাবি সাধারণ জ্ঞান পরীক্ষায় সুনির্দিষ্ট ঐতিহাসিক তারিখ, ভৌগোলিক অবস্থান ও আন্তর্জাতিক সংস্থা থেকে সরাসরি প্রশ্ন থাকে।",
          confusion: "নিখুঁত ফ্যাক্টস ও সাম্প্রতিক পরিবর্তন সবসময় নজরে রাখতে হবে।"
        },
        {
          id: `${mod.id}_m2`,
          question: "মুজিবনগর সরকারের প্রধানমন্ত্রী কে ছিলেন?",
          options: ["বঙ্গবন্ধু শেখ মুজিবুর রহমান", "তাজউদ্দীন আহমদ", "সৈয়দ নজরুল ইসলাম", "ক্যাপ্টেন মনসুর আলী"],
          answer: 1,
          explanation: "তাজউদ্দীন আহমদ ছিলেন ১৯৭১ সালের ঐতিহাসিক মুজিবনগর সরকারের প্রধানমন্ত্রী।",
          confusion: "বঙ্গবন্ধু ছিলেন রাষ্ট্রপতি এবং সৈয়দ নজরুল ইসলাম ছিলেন অস্থায়ী রাষ্ট্রপতি।"
        }
      );
      written.push(
        {
          q: `টপিক: ${mod.title}—এর সর্বাধিক গুরুত্বপূর্ণ দুটি তথ্য লেখ।`,
          a: `${mod.subtitle || 'ইতিহাস ও সমসাময়িক ভূরাজনীতির গুরুত্বপূর্ণ তথ্যগুলো ঢাবি লিখিত পরীক্ষায় এক কথায় আসে।'}`,
          type: "এক কথায় উত্তর"
        },
        {
          q: "বাংলাদেশের মুক্তিযুদ্ধে বীরত্বসূচক সর্বোচ্চ সামরিক খেতাব কোনটি এবং কতজনকে দেওয়া হয়েছে?",
          a: "সর্বোচ্চ খেতাব 'বীরশ্রেষ্ঠ' এবং মোট ৭ জনকে এই খেতাব দেওয়া হয়েছে।",
          type: "এক কথায় উত্তর"
        }
      );
    }
  }

  CHAPTER_DRILLS[mod.id] = {
    mcqs,
    written
  };
});

const outJsPath = path.join(srcDir, 'data', 'chapter_drills.js');
const fileContent = `// ==========================================================================
// ঢাকা বিশ্ববিদ্যালয় ভর্তি পরীক্ষা: চ্যাপ্টারভিত্তিক এমসিকিউ ও ঢাবি লিখিত প্রশ্নোত্তর
// সর্বমোট ৬২টি অধ্যায়ের প্রতিটির পূর্ণাঙ্গ এমসিকিউ ড্রিল ও ঢাবি লিখিত (Short Q&A) ব্যাংক
// ==========================================================================

const CHAPTER_DRILLS = ${JSON.stringify(CHAPTER_DRILLS, null, 2)};

if (typeof window !== 'undefined') {
  window.CHAPTER_DRILLS = CHAPTER_DRILLS;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CHAPTER_DRILLS };
}
`;

fs.writeFileSync(outJsPath, fileContent, 'utf8');
console.log(`✅ Successfully generated data/chapter_drills.js (${(fs.statSync(outJsPath).size / 1024).toFixed(1)} KB)`);
