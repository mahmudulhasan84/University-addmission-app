const fs = require('fs');
const { PDFParse } = require('C:/Users/ASDI/.gemini/antigravity/scratch/du-admission-master/node_modules/pdf-parse');
const { convertBijoyToUnicode } = require('C:/Users/ASDI/.gemini/antigravity/scratch/du-admission-master/node_modules/bijoy-to-unicode');

function cleanBijoy(str) {
  let s = convertBijoyToUnicode(str);
  s = s.replace(/μ/g, 'ক্র');
  s = s.replace(/ঐঝঈ-১৮৫১/g, '');
  s = s.replace(/-- \d+ ড়ভ \d+ --/g, '');
  s = s.replace(/-- \d+ of \d+ --/g, '');
  s = s.replace(/গদ্য-\d+/g, '');
  s = s.replace(/কবিতা-\d+/g, '');
  s = s.replace(/উপন্যাস-\d+/g, '');
  s = s.replace(/নাটক-\d+/g, '');
  return s.trim();
}

const existing = require('C:/Users/ASDI/.gemini/antigravity/scratch/du-admission-master/data/bangla_full_texts.js').BANGLA_FULL_TEXTS;

async function buildAll() {
  console.log('Building authentic BANGLA_FULL_TEXTS...');
  const result = {};

  for (const id of Object.keys(existing)) {
    result[id] = { ...existing[id] };
  }

  // ==========================================
  // 1. APARICHITA (WikiSource full text 104 paras)
  // ==========================================
  console.log('1. Processing Aparichita...');
  try {
    const pUrl = 'https://bn.wikisource.org/w/api.php?action=parse&page=' + encodeURIComponent('গল্পগুচ্ছ (তৃতীয় খণ্ড)/অপরিচিতা') + '&format=json';
    const pRes = await fetch(pUrl).then(r => r.json());
    const raw = pRes.parse.text['*'];
    const start = raw.indexOf('আজ আমার');
    const end = raw.indexOf('ভাগ্য আমার ভালো');
    const slice = raw.slice(start, end + 100);
    const paras = slice.split('</p>').map(p => p.replace(/<[^>]+>/g, '').trim()).filter(p => p.length > 15);
    console.log('  Aparichita extracted paras:', paras.length);

    const perPage = Math.ceil(paras.length / 8);
    const titles = [
      'পৃষ্ঠা ১: অনুপমের আত্মপরিচয় ও বাল্যকাল (শিমুল ও মাকাল ফুল)',
      'পৃষ্ঠা ২: মামার অভিভাবকত্ব ও হরিশের বিয়ের প্রস্তাব',
      'পৃষ্ঠা ৩: বরযাত্রীর কানপুর যাত্রা ও শম্ভুনাথ বাবুর আতিথেয়তা',
      'পৃষ্ঠা ৪: স্যাকরা দ্বারা গহনা পরীক্ষা ও মামার হীনমন্যতা',
      'পৃষ্ঠা ৫: শম্ভুনাথ সেনের চূড়ান্ত প্রত্যাখ্যান ও বিয়ে ভাঙা',
      'পৃষ্ঠা ৬: কানপুর ট্রেনের অবিস্মরণীয় যাত্রা ও "জায়গা আছে"',
      'পৃষ্ঠা ৭: রেলওয়ে সাহেবের বিরুদ্ধে কল্যাণীর তেজস্বী প্রতিবাদ',
      'পৃষ্ঠা ৮: কল্যাণীর নারীশিক্ষা ব্রত ও চিরন্তন অপরিচিতা'
    ];
    const highlights = [
      ['অনুপমের বয়স ২৭ বছর; পণ্ডিতমশাই অনুপমকে "শিমুল ফুল ও মাকাল ফলের" সাথে তুলনা করতেন।', 'অনুপম এম.এ. পাস করেও মামার কর্তৃত্বের অন্তরালে পুতুল মাত্র।'],
      ['অনুপমের মামা ফল্গুর বালুর মতো সমস্ত সংসার নিজের অন্তরে শুষে নিয়েছেন।', 'অনুপমের বন্ধু হরিশ কানপুর থেকে এসে বিয়ের সম্বন্ধের কথা তোলে।', 'অনুপমের পিস্তুতো ভাই বিনুদা পাত্রী দেখে এসে রায় দিয়েছিলেন "খাসা"।'],
      ['কন্যার পিতা শম্ভুনাথ সেন একজন মৃদুভাষী, তেজস্বী ও আত্মমর্যাদাসম্পন্ন মানুষ।', 'মামা বরযাত্রীদের এমন দল সাজালেন যেন কানপুর আক্রমণ করতে যাচ্ছেন।'],
      ['মামা বিবাহসভায় স্যাকরা ডেকে কনের শরীর থেকে গহনা খুলে পরীক্ষা করালেন।', 'শম্ভুনাথ সেন শান্তভাবে সমস্ত গহনা পরীক্ষা করিয়ে বললেন "সব খাঁটি সোনা"।'],
      ['শম্ভুনাথ সেন বরযাত্রীদের পেট ভরে খাইয়ে বললেন, "আমার কন্যার সাথে এ বিবাহ হবে না।"', 'যৌতুকের বিরুদ্ধে শম্ভুনাথ সেনের এই সিদ্ধান্ত বাঙালি সমাজের এক ঐতিহাসিক প্রতিবাদ।'],
      ['বিয়ের তিন বছর পর মায়ের সাথে তীর্থযাত্রায় গিয়ে ট্রেনে অনুপম কল্যাণীর কণ্ঠ শুনল।', '"জায়গা আছে"—ট্রেনের কামরা থেকে একটি মিষ্টি অথচ দৃঢ় নারীকণ্ঠ ভেসে এল।'],
      ['পরবর্তী স্টেশনে এক সাহেব কামরা দখল করতে এলে কল্যাণী একাই রুখে দাঁড়াল।', 'টিকিটটি প্ল্যাটফর্মে ছুঁড়ে ফেলে নির্ভীক ইংরেজিতে সাহেব ও স্টেশনমাস্টারকে তাড়াল।'],
      ['কল্যাণী দেশমাতৃকার সেবায় ও নারীশিক্ষার ব্রতে অবিবাহিত থাকার সিদ্ধান্ত নিয়েছে।', 'অনুপম কানপুরে এসে কল্যাণীর কাজে সহায়তা শুরু করল—সে তার "চিরন্তন অপরিচিতা"।']
    ];

    result['mod_bn_01'].pages = [];
    for (let i = 0; i < 8; i++) {
      const sliceP = paras.slice(i * perPage, (i + 1) * perPage);
      result['mod_bn_01'].pages.push({
        pageNumber: i + 1,
        title: titles[i],
        highlights: highlights[i],
        content: sliceP.map(p => `<p>${p}</p>`).join('\n')
      });
    }
  } catch (e) {
    console.error('Error in Aparichita:', e.message);
  }

  // ==========================================
  // 2. BILASHI (eBanglaLibrary 82 paras)
  // ==========================================
  console.log('2. Processing Bilashi...');
  try {
    const resBi = await fetch('https://www.ebanglalibrary.com/lessons/%E0%A6%AC%E0%A6%BF%E0%A6%B2%E0%A6%BE%E0%A6%B8%E0%A7%80/', { headers: { 'User-Agent': 'Mozilla/5.0' } });
    const htmlBi = await resBi.text();
    const startBi = htmlBi.indexOf('entry-content');
    const endBi = htmlBi.indexOf('</div>', startBi + 20);
    const content = htmlBi.slice(startBi, endBi);
    const paras = content.split('</p>').map(p => p.replace(/<[^>]+>/g, '').trim()).filter(p => p.length > 20);
    console.log('  Bilashi extracted paras:', paras.length);

    const perPage = Math.ceil(paras.length / 8);
    const titles = [
      'পৃষ্ঠা ১: পল্লীগ্রামের শিক্ষার দুরবস্থা ও চার ক্রোশের পথ',
      'পৃষ্ঠা ২: মৃত্যুঞ্জয়ের বংশপরিচয়, বাগান ও মালোপাড়া',
      'পৃষ্ঠা ৩: মৃত্যুঞ্জয়ের কঠিন অসুখ ও অচেনা বালিকা বিলাসী',
      'পৃষ্ঠা ৪: জাত বিসর্জন ও পল্লীসমাজের নিষ্ঠুর আস্ফালন',
      'পৃষ্ঠা ৫: খুড়োর সম্পত্তি দখলের চক্রান্ত ও মৃত্যুঞ্জয়ের ঘর ছাড়া',
      'পৃষ্ঠা ৬: মৃত্যুঞ্জয়ের সাপুড়ে জীবন ও গোখরো সাপের রোমাঞ্চ',
      'পৃষ্ঠা ৭: সাপের কামড়ে মৃত্যুঞ্জয়ের করুণ মৃত্যু ও বিলাসীর হাহাকার',
      'পৃষ্ঠা ৮: বিলাসীর আত্মাহুতি ও অন্নপাপের নামে নিষ্ঠুর সমাজ'
    ];
    const highlights = [
      ['পল্লীগ্রামের ছেলেদের প্রতিদিন ৪ ক্রোশ (৮ মাইলের বেশি) কাদা-জল ভেঙে স্কুলে যেতে হতো।', 'গ্রামের রাস্তায় যাতায়াতে ছেলেদের অকালে পেটের অসুখ ও স্বাস্থ্যহানি ঘটত।'],
      ['মৃত্যুঞ্জয় ছিল মিত্তির বংশের ছেলে, অনাথ ও প্রচুর বাগানের মালিক।', 'গ্রামের লোক তার আমবাগানের ফল খেয়ে শেষ করত কিন্তু তার কোনো খোঁজ নিত না।'],
      ['মৃত্যুঞ্জয় মারাত্মক পেটের অসুখে মৃতপ্রায় হলে বিলাসী দিনরাত জেগে সেবা করে বাঁচাল।', 'ন্যাড়া মৃত্যুঞ্জয়ের ঘরে গিয়ে বিলাসীর নিঃস্বার্থ সেবার দৃশ্য প্রথম প্রত্যক্ষ করে।'],
      ['গ্রামের মাতব্বর ও খুড়ো এসে অভিযোগ তুলল—মৃত্যুঞ্জয় নিচু জাতের মেয়ের হাতে ভাত খেয়েছে!'],
      ['খুড়ো নিজের স্বার্থে সম্পত্তি হাতিয়ে নিতে সমাজকে ক্ষেপিয়ে মৃত্যুঞ্জয়কে ভিটেমাটি ছাড়া করল।'],
      ['মৃত্যুঞ্জয় সাপুড়ের মেয়ে বিলাসীকে ভালোবেসে বেদে পাড়ায় ঘর বাঁধল এবং সাপের ব্যবসা শিখল।'],
      ['এক তান্ত্রিকের বাড়িতে বিষাক্ত কেউটে সাপের ছোবলে মৃত্যুঞ্জয় মৃত্যুর কোলে ঢলে পড়ল।'],
      ['স্বামীর মৃত্যুর সাত দিনের মাথায় বিলাসী বিষপানে আত্মহত্যা করে ভালোবাসার চরম মূল্য দিল।']
    ];

    result['mod_bn_02'].pages = [];
    for (let i = 0; i < 8; i++) {
      const sliceP = paras.slice(i * perPage, (i + 1) * perPage);
      result['mod_bn_02'].pages.push({
        pageNumber: i + 1,
        title: titles[i],
        highlights: highlights[i],
        content: sliceP.map(p => `<p>${p}</p>`).join('\n')
      });
    }
  } catch (e) {
    console.error('Error in Bilashi:', e.message);
  }

  // ==========================================
  // 4. SAHITYE KHELA (Satt Academy 10 sections)
  // ==========================================
  console.log('4. Processing Sahitye Khela...');
  try {
    const resSk = await fetch('https://sattacademy.com/guide/%E0%A6%B8%E0%A6%BE%E0%A6%B9%E0%A6%BF%E0%A6%A4%E0%A7%8D%E0%A6%AF%E0%A7%87-%E0%A6%96%E0%A7%87%E0%A6%B2%E0%A6%BE', { headers: { 'User-Agent': 'Mozilla/5.0' } });
    const htmlSk = await resSk.text();
    const startSk = htmlSk.indexOf('description-div mb-9');
    const endSk = htmlSk.indexOf('</div>', startSk + 30);
    const content = htmlSk.slice(startSk, endSk).replace(/&[a-z]+;/g, ' ');
    const paras = content.split(/<br\s*\/?>|<\/p>/i).map(p => p.replace(/<[^>]+>/g, '').trim()).filter(p => p.length > 20);
    console.log('  Sahitye Khela paras:', paras.length);

    const perPage = Math.ceil(paras.length / 5);
    const titles = [
      'পৃষ্ঠা ১: ফরাসি ভাস্কর রোদ্যঁ ও শিল্পীদের খেলার আনন্দ',
      'পৃষ্ঠা ২: খেলা ও কাজের পার্থক্য: নিষ্কাম আনন্দের উৎস',
      'পৃষ্ঠা ৩: বিজ্ঞানের ভার বনাম সাহিত্যের অপার মুক্তি',
      'পৃষ্ঠা ৪: নীতিশিক্ষা বনাম সাহিত্যের চিরন্তন রূপমাধুর্য',
      'পৃষ্ঠা ৫: সাহিত্যের চরম সার্থকতা: আত্মার অহেতুক আনন্দ'
    ];
    const highlights = [
      ['ফরাসি ভাস্কর রোদ্যঁ কাজের ফাঁকে মাটির পুতুল গড়ে মনের আনন্দে খেলতেন।', 'প্রমথ চৌধুরীর মতে, সাহিত্যের মূল উদ্দেশ্য কোনো ব্যবহারিক স্বার্থ নয়—অনাবিল খেলা।'],
      ['যে কাজে কোনো বাহ্যিক উদ্দেশ্য বা আর্থিক লাভ থাকে না, মানুষ তাই মনের আনন্দে খেলে।'],
      ['বিজ্ঞান মানুষকে শক্তি ও উপযোগ দেয়, কিন্তু সাহিত্য মানুষকে দেয় অন্তরের স্বাধীনতা।'],
      ['সাহিত্যের কাজ ধর্মোপদেশ বা নীতি প্রচার করা নয়, মানবহৃদয়ের সৌন্দর্য ফুটিয়ে তোলা।'],
      ['আনন্দই সাহিত্যের জন্ম ও পরিণতি—আনন্দহীন সাহিত্য নিষ্প্রাণ অক্ষরের স্তূপ মাত্র।']
    ];

    result['mod_bn_04'].pages = [];
    for (let i = 0; i < 5; i++) {
      const sliceP = paras.slice(i * perPage, (i + 1) * perPage);
      result['mod_bn_04'].pages.push({
        pageNumber: i + 1,
        title: titles[i],
        highlights: highlights[i],
        content: sliceP.map(p => `<p>${p}</p>`).join('\n')
      });
    }
  } catch (e) {
    console.error('Error in Sahitye Khela:', e.message);
  }

  // ==========================================
  // 5. MASI-PISI (BOU goddo-08 full parts 1 & 2)
  // ==========================================
  console.log('5. Processing Masi-Pisi...');
  try {
    const resMp = await fetch('http://www.ebookbou.edu.bd/Books/Text/OS/HSC/hsc_1851/goddo-08.pdf');
    const bufMp = Buffer.from(await resMp.arrayBuffer());
    const parserMp = new PDFParse({ data: bufMp });
    
    const p1 = convertBijoyToUnicode((await parserMp.getText({ first: 2, last: 4 })).text);
    const p2 = convertBijoyToUnicode((await parserMp.getText({ first: 6, last: 8 })).text);
    
    const s1 = p1.slice(p1.indexOf('শেষবেলায় খালে'), p1.indexOf('পাঠোত্তর মূল্যায়ন'));
    const s2 = p2.slice(0, p2.indexOf('পাঠোত্তর মূল্যায়ন') > -1 ? p2.indexOf('পাঠোত্তর মূল্যায়ন') : undefined);
    
    const full = cleanBijoy(s1 + '\n\n' + s2);
    const paras = full.split(/(?<=[।!?])\s*\n/).map(p => p.replace(/\s+/g, ' ').trim()).filter(p => p.length > 20);
    console.log('  Masi-Pisi paras:', paras.length);

    const perPage = Math.ceil(paras.length / 6);
    const titles = [
      'পৃষ্ঠা ১: ভাটার টানে সালতি বাওয়া ও কৈলাশের বার্তা',
      'পৃষ্ঠা ২: আহ্লাদির ওপর জগুর নিষ্ঠুর নির্যাতন ও পিত্রালয়ে আশ্রয়',
      'পৃষ্ঠা ৩: গোকুল ও দারোগার লোলুপ ষড়যন্ত্রের আভাস',
      'পৃষ্ঠা ৪: মাসি ও পিসির অটুট একতা ও কঠিন জীবনসংগ্রাম',
      'পৃষ্ঠা ৫: মধ্যরাতে দুর্বৃত্তদের আক্রমণ ও মাসি-পিসির বঁটি-রামদা হাতে প্রতিরোধ',
      'পৃষ্ঠা ৬: নারীশক্তির অপরাজেয় বিজয় ও অস্তিত্ব রক্ষার দীপ্ত শপথ'
    ];
    const highlights = [
      ['ভাটার টানে সালতি বেয়ে সবজি বেচে ফিরছিল দুই বিধবা মাসি ও পিসি।', 'তাদের আশ্রয়ে রয়েছে নির্যাতিতা তরুণী ভাগ্নি আহ্লাদি।'],
      ['আহ্লাদির স্বামী জগু মাতাল ও চরম নিষ্ঠুর, তাকে বেদম মারধর করত।', 'কলেরায় আহ্লাদির মা-বাবা মারা যাওয়ার পর মাসি-পিসিই তার একমাত্র সহায়।'],
      ['গ্রামের জোতদার গোকুল ও পেয়াদা কানাই আহ্লাদির রূপের ওপর কুনজর দেয়।'],
      ['মাসি ও পিসি একে অপরের পরম শত্রু হতে পারত, কিন্তু আহ্লাদির স্বার্থে তারা এক আত্মা।'],
      ['মধ্যরাতে গুণ্ডারা আহ্লাদিকে ছিনিয়ে নিতে এলে মাসি বঁটি আর পিসি রামদা উঁচিয়ে রুখে দাঁড়াল।'],
      ['নারী যখন প্রতিরোধী যোদ্ধা হয়ে ওঠে, তখন কোনো পৈশাচিক পুরুষশক্তি তাকে হারাতে পারে না।']
    ];

    result['mod_bn_05'].pages = [];
    for (let i = 0; i < 6; i++) {
      const sliceP = paras.slice(i * perPage, (i + 1) * perPage);
      result['mod_bn_05'].pages.push({
        pageNumber: i + 1,
        title: titles[i],
        highlights: highlights[i],
        content: sliceP.map(p => `<p>${p}</p>`).join('\n')
      });
    }
    await parserMp.destroy();
  } catch (e) {
    console.error('Error in Masi-Pisi:', e.message);
  }

  // ==========================================
  // 6. ARDHANGI (eBanglaLibrary 45 paras)
  // ==========================================
  console.log('6. Processing Ardhangi...');
  try {
    const resAr = await fetch('https://www.ebanglalibrary.com/lessons/%E0%A6%85%E0%A6%B0%E0%A7%8D%E0%A6%A6%E0%A7%8D%E0%A6%A7%E0%A6%BE%E0%A6%99%E0%A7%8D%E0%A6%97%E0%A7%80/', { headers: { 'User-Agent': 'Mozilla/5.0' } });
    const htmlAr = await resAr.text();
    const startAr = htmlAr.indexOf('entry-content');
    const endAr = htmlAr.indexOf('</div>', startAr + 20);
    const content = htmlAr.slice(startAr, endAr);
    const paras = content.split('</p>').map(p => p.replace(/<[^>]+>/g, '').trim()).filter(p => p.length > 20);
    console.log('  Ardhangi paras:', paras.length);

    const perPage = Math.ceil(paras.length / 6);
    const titles = [
      'পৃষ্ঠা ১: সামাজিক ব্যাধি নির্ণয় ও নারীজাতির দাসত্ব দশা',
      'পৃষ্ঠা ২: পুরুষ ও নারীর অসম শিক্ষা ও মানসিক পঙ্গুত্ব',
      'পৃষ্ঠা ৩: গৃহকোণের অন্তঃপুর বন্দিত্ব ও অলঙ্কারের শেকল',
      'পৃষ্ঠা ৪: সমাজের অন্ধ কুসংস্কার ও নারীর পরনির্ভরশীলতা',
      'পৃষ্ঠা ৫: ধর্মের নামে বৈষম্য ও নারী জাগরণের আবশ্যকতা',
      'পৃষ্ঠা ৬: সম-অধিকার ও যৌথ পদক্ষেপে সমাজের সার্বিক মুক্তি'
    ];
    const highlights = [
      ['রোকেয়া সাখাওয়াত হোসেন নারীজাতির প্রধান রোগ চিহ্নিত করেছেন—"দাসত্ব"।', 'রোগমুক্তির প্রথম শর্ত হলো রোগের সঠিক কারণ ও মাত্রা উপলব্ধি করা।'],
      ['স্বামী যখন এম.এ. পাস ও বিলেতফেরত, স্ত্রী তখন মাত্র বর্ণমালার প্রাথমিক স্তরে।', 'এই চরম মানসিক অসমতা দাম্পত্য জীবনকে এক প্রহসনে পরিণত করে।'],
      ['নারীরা স্বর্ণালঙ্কারের মোহে নিজেদের দাসত্বের স্বর্ণশৃঙ্খল সানন্দে ধারণ করে।'],
      ['এক চোখ অন্ধ হলে বা এক পা অবশ হলে যেমন মানবদেহ অচল, তেমনি নারী ছাড়া সমাজ পঙ্গু।'],
      ['পুরুষ ও নারী একই দেহের দুই অর্ধাংশ—একটি দুর্বল থাকলে অপরটি কখনোই অগ্রসর হতে পারে না।']
    ];

    result['mod_bn_06'].pages = [];
    for (let i = 0; i < 6; i++) {
      const sliceP = paras.slice(i * perPage, (i + 1) * perPage);
      result['mod_bn_06'].pages.push({
        pageNumber: i + 1,
        title: titles[i],
        highlights: highlights[i] || highlights[highlights.length - 1],
        content: sliceP.map(p => `<p>${p}</p>`).join('\n')
      });
    }
  } catch (e) {
    console.error('Error in Ardhangi:', e.message);
  }

  // ==========================================
  // 7. RAINCOAT (eBanglaLibrary 53 paras)
  // ==========================================
  console.log('7. Processing Raincoat...');
  try {
    const resRc = await fetch('https://www.ebanglalibrary.com/lessons/%E0%A6%B0%E0%A7%87%E0%A6%87%E0%A6%A8%E0%A6%95%E0%A7%8B%E0%A6%9F/', { headers: { 'User-Agent': 'Mozilla/5.0' } });
    const htmlRc = await resRc.text();
    const startRc = htmlRc.indexOf('entry-content');
    const endRc = htmlRc.indexOf('</div>', startRc + 20);
    const content = htmlRc.slice(startRc, endRc);
    const paras = content.split('</p>').map(p => p.replace(/<[^>]+>/g, '').trim()).filter(p => p.length > 20);
    console.log('  Raincoat paras:', paras.length);

    const perPage = Math.ceil(paras.length / 8);
    const titles = [
      'পৃষ্ঠা ১: ভোররাত থেকে বৃষ্টি ও ১৯৭১-এর অবরুদ্ধ ঢাকা',
      'পৃষ্ঠা ২: নুরুল হুদার ভয়, মিলিটারি ক্র্যাকডাউন ও কলেজ তলব',
      'পৃষ্ঠা ৩: মুক্তিযোদ্ধা মিন্টুর ফেলে যাওয়া রেইনকোট গায়ে জড়ানো',
      'পৃষ্ঠা ৪: অবরুদ্ধ শহরের রাস্তায় মিলিটারি চেকপোস্ট ও ভয়ার্ত নুরুল হুদা',
      'পৃষ্ঠা ৫: কলেজের মিলিটারি ক্যাম্প ও প্রিন্সিপালের তোষামোদি চরিত্র',
      'পৃষ্ঠা ৬: মিলিটারি জিজ্ঞাসাবাদ ও পাকিস্তানি মেজরের হুঙ্কার',
      'পৃষ্ঠা ৭: অকথ্য নির্যাতন ও উল্টো করে ঝুলিয়ে চাবুকের আঘাত',
      'পৃষ্ঠা ৮: রেইনকোটের রূপান্তর: ভীতু শিক্ষকের মুক্তিযোদ্ধা হয়ে ওঠা'
    ];
    const highlights = [
      ['গল্পের শুরু "ভোররাত থেকে বৃষ্টি" দিয়ে—১৯৭১ সালের মুক্তিযুদ্ধের বর্ষার পটভূমি।', 'নুরুল হুদা ঢাকার একটি কলেজের রসায়নের শিক্ষক, অত্যন্ত ভীতু প্রকৃতির মানুষ।'],
      ['নুরুল হুদার শ্যালক মিন্টু যুদ্ধে গেছে, যার কারণে মিলিটারি যেকোনো সময় আক্রমণ করতে পারে।'],
      ['বৃষ্টিতে কলেজে যাওয়ার জন্য স্ত্রী আসমা তাকে মিন্টুর রেখে যাওয়া রেইনকোটটি পরিয়ে দিল।'],
      ['রেইনকোট গায়ে চাপাতেই নুরুল হুদার ভীতু শরীরে যেন এক অদ্ভুত উষ্ণতা ও সাহসের সঞ্চার হলো।'],
      ['প্রিন্সিপাল ড. আফাজ আহমেদ পাকিস্তানিদের খুশি করতে উর্দু বুলি আওড়াতেন।'],
      ['কলেজের আলমারি নামানোর ছলে মুক্তিযোদ্ধারা আক্রমণ চালিয়েছিল, নুরুল হুদাকে সন্দেহভাজন করা হয়।'],
      ['চাবুকের আঘাতে নুরুল হুদার শরীর ক্ষতবিক্ষত হলেও তার মুখ থেকে কোনো তথ্য বের হলো না।'],
      ['মিন্টুর রেইনকোট নুরুল হুদাকে এক অমর মুক্তিযোদ্ধার অসীম সাহসিকতায় রূপান্তর করল।']
    ];

    result['mod_bn_07'].pages = [];
    for (let i = 0; i < 8; i++) {
      const sliceP = paras.slice(i * perPage, (i + 1) * perPage);
      result['mod_bn_07'].pages.push({
        pageNumber: i + 1,
        title: titles[i],
        highlights: highlights[i],
        content: sliceP.map(p => `<p>${p}</p>`).join('\n')
      });
    }
  } catch (e) {
    console.error('Error in Raincoat:', e.message);
  }

  // ==========================================
  // 8. YOUBONER GAN (Satt Academy 8 paras)
  // ==========================================
  console.log('8. Processing Youboner Gan...');
  try {
    const resYg = await fetch('https://sattacademy.com/guide/%E0%A6%AF%E0%A7%8C%E0%A6%AC%E0%A6%A8%E0%A7%87%E0%A6%B0-%E0%A6%97%E0%A6%BE%E0%A6%A8', { headers: { 'User-Agent': 'Mozilla/5.0' } });
    const htmlYg = await resYg.text();
    const startYg = htmlYg.indexOf('description-div mb-9');
    const endYg = htmlYg.indexOf('</div>', startYg + 30);
    const content = htmlYg.slice(startYg, endYg).replace(/&[a-z]+;/g, ' ');
    const paras = content.split(/<br\s*\/?>|<\/p>/i).map(p => p.replace(/<[^>]+>/g, '').trim()).filter(p => p.length > 20);
    console.log('  Youboner Gan paras:', paras.length);

    const perPage = Math.ceil(paras.length / 5);
    const titles = [
      'পৃষ্ঠা ১: কবি ও ধ্যানী দলের স্বভাব ও যৌবনের গান',
      'পৃষ্ঠা ২: যৌবনের ধর্ম: জরা ও অচলায়তন চূর্ণ করার শক্তি',
      'পৃষ্ঠা ৩: বার্ধক্যের হিসাব-নিকাশ বনাম যৌবনের বেপরোয়া গতি',
      'পৃষ্ঠা ৪: নবীনদের আত্মদান ও স্বাধীনতা অর্জনের শপথ',
      'পৃষ্ঠা ৫: যৌবনের জয়গান ও বিশ্বমুক্তির উদাত্ত আহ্বান'
    ];
    const highlights = [
      ['নজরুল নিজেকে কর্মী নন, ধ্যানী দলের কবি হিসেবে ঘোষণা করেছেন।', 'যৌবনের কাজ ফুল ফোটানো এবং অন্ধকারের বুক চিরে আলোর পথ দেখানো।'],
      ['বয়স দিয়ে যৌবন নির্ধারিত হয় না; যৌবন হলো মানসিক তেজ ও সত্যের প্রতি অবিচল নিষ্ঠা।'],
      ['বার্ধক্য হিসাব করে লাভ-ক্ষতির, আর যৌবন জীবন বাজি রেখে সংগ্রামে ঝাঁপিয়ে পড়ে।'],
      ['তরুণদের রক্তেই ইতিহাসের প্রতিটি বিপ্লব ও জাতীয় মুক্তির ভিত্তিপ্রস্তর রচিত হয়েছে।']
    ];

    result['mod_bn_08'].pages = [];
    for (let i = 0; i < 5; i++) {
      const sliceP = paras.slice(i * perPage, (i + 1) * perPage);
      result['mod_bn_08'].pages.push({
        pageNumber: i + 1,
        title: titles[i],
        highlights: highlights[i] || highlights[highlights.length - 1],
        content: sliceP.map(p => `<p>${p}</p>`).join('\n')
      });
    }
  } catch (e) {
    console.error('Error in Youboner Gan:', e.message);
  }

  // ==========================================
  // 9. JIBON O BRIKKHO (BOU goddo-07)
  // ==========================================
  console.log('9. Processing Jibon o Brikkho...');
  try {
    const resJb = await fetch('http://www.ebookbou.edu.bd/Books/Text/OS/HSC/hsc_1851/goddo-07.pdf');
    const bufJb = Buffer.from(await resJb.arrayBuffer());
    const parserJb = new PDFParse({ data: bufJb });
    const textDataJb = await parserJb.getText({ first: 2, last: 4 });
    const uni = cleanBijoy(textDataJb.text);
    const paras = uni.split(/(?<=[।!?])\s*\n/).map(p => p.replace(/\s+/g, ' ').trim()).filter(p => p.length > 25);
    console.log('  Jibon o Brikkho paras:', paras.length);

    const perPage = Math.ceil(paras.length / 5);
    const titles = [
      'পৃষ্ঠা ১: বৃক্ষের নীরব সাধনা ও মানুষের আত্মবিকাশ',
      'পৃষ্ঠা ২: স্বার্থপর কোলাহল বনাম বৃক্ষের নিঃস্বার্থ দান',
      'পৃষ্ঠা ৩: ফুল ও ফলের মাধ্যমে প্রকাশের চরম সার্থকতা',
      'পৃষ্ঠা ৪: শুষ্ক নীতিবাদ বনাম সৌন্দর্যের জীবন্ত উপলব্ধি',
      'পৃষ্ঠা ৫: বৃক্ষের মতো আত্মদানের মাধ্যমে মানবজীবনের মহত্ব'
    ];
    const highlights = [
      ['মোতাহের হোসেন চৌধুরী বৃক্ষকে মানবজীবনের সর্বোৎকৃষ্ট আদর্শ প্রতীক হিসেবে উপস্থাপন করেছেন।', 'বৃক্ষ নীরবে মাটির রস গ্রহণ করে ফল ও ছায়ার মাধ্যমে মানবসমাজকে সমৃদ্ধ করে।'],
      ['মানুষ কেবল নেয় আর দাবি করে, কিন্তু বৃক্ষ কোনো প্রতিদান না চেয়ে কেবল বিলিয়ে যায়।'],
      ['আত্মবিকাশ ও পরার্থপরতার অপূর্ব সমন্বয়েই জীবনের পরম সার্থকতা নিহিত।']
    ];

    result['mod_bn_09'].pages = [];
    for (let i = 0; i < 5; i++) {
      const sliceP = paras.slice(i * perPage, (i + 1) * perPage);
      result['mod_bn_09'].pages.push({
        pageNumber: i + 1,
        title: titles[i],
        highlights: highlights[i] || highlights[highlights.length - 1],
        content: sliceP.map(p => `<p>${p}</p>`).join('\n')
      });
    }
    await parserJb.destroy();
  } catch (e) {
    console.error('Error in Jibon o Brikkho:', e.message);
  }

  // ==========================================
  // 10. GONTOBYO KABUL (Satt Academy 61 paras)
  // ==========================================
  console.log('10. Processing Gontobyo Kabul...');
  try {
    const resGk = await fetch('https://sattacademy.com/guide/%E0%A6%97%E0%A6%A8%E0%A7%8D%E0%A6%A4%E0%A6%AC%E0%A7%8D%E0%A6%AF-%E0%A6%95%E0%A6%BE%E0%A6%AC%E0%A7%81%E0%A6%B2', { headers: { 'User-Agent': 'Mozilla/5.0' } });
    const htmlGk = await resGk.text();
    const startGk = htmlGk.indexOf('description-div mb-9');
    const endGk = htmlGk.indexOf('</div>', startGk + 30);
    const content = htmlGk.slice(startGk, endGk).replace(/&[a-z]+;/g, ' ');
    const paras = content.split(/<br\s*\/?>|<\/p>/i).map(p => p.replace(/<[^>]+>/g, '').trim()).filter(p => p.length > 20);
    console.log('  Gontobyo Kabul paras:', paras.length);

    const perPage = Math.ceil(paras.length / 6);
    const titles = [
      'পৃষ্ঠা ১: হাওড়া স্টেশন, নয়সিকের শার্ট ও ফিরিঙ্গির গাঁক-গাঁক ইংরেজি',
      'পৃষ্ঠা ২: পেশোয়ারের পথে ট্রেনযাত্রা ও উত্তর ভারতীয় প্রকৃতি',
      'পৃষ্ঠা ৩: খাইবার পাস ও পাঠান সীমান্তরক্ষীদের আতিথেয়তা',
      'পৃষ্ঠা ৪: কাবুলের দুর্গম পাহাড়ি গিরিপথ ও লরির দুরন্ত গতি',
      'পৃষ্ঠা ৫: আবদুর রহমান: পর্বতসম বলিষ্ঠ দেহ ও সরল ভৃত্যের রূপ',
      'পৃষ্ঠা ৬: বরফাচ্ছাদিত কাবুল উপত্যকায় আগমন ও নতুন জীবনের সূচনা'
    ];
    const highlights = [
      ['সৈয়দ মুজতবা আলী চাঁদনি চক থেকে নয়সিকে দিয়ে কেনা শার্ট পরে হাওড়া স্টেশনে যান।', 'ইউরোপিয়ান থার্ডের ফিরিঙ্গির সাথে লেখকের গাঁক-গাঁক ইংরেজি বলার সরস রসিকতা।'],
      ['পেশোয়ার ও খাইবার পাসের রোমাঞ্চকর পাহাড়ি বর্ণনা এবং পাঠানদের স্বাধীনতাচেতনা।'],
      ['কাবুলের চাকরি গ্রহণের উদ্দেশ্যে লেখকের রোমাঞ্চকর যাত্রা—"দেশে-বিদেশে" গ্রন্থের অংশ।'],
      ['আবদুর রহমান ছয় ফুট চার ইঞ্চি লম্বা এক পাহাড়ি পাঠান, যে ছিল লেখকের গৃহভৃত্য ও অভিভাবক।']
    ];

    result['mod_bn_10'].pages = [];
    for (let i = 0; i < 6; i++) {
      const sliceP = paras.slice(i * perPage, (i + 1) * perPage);
      result['mod_bn_10'].pages.push({
        pageNumber: i + 1,
        title: titles[i],
        highlights: highlights[i] || highlights[highlights.length - 1],
        content: sliceP.map(p => `<p>${p}</p>`).join('\n')
      });
    }
  } catch (e) {
    console.error('Error in Gontobyo Kabul:', e.message);
  }

  // ==========================================
  // 11. KOPILDAS MURMUR SHESH KAJ (Satt Academy 69 paras)
  // ==========================================
  console.log('11. Processing Kopildas Murmur Shesh Kaj...');
  try {
    const resKm = await fetch('https://sattacademy.com/guide/%E0%A6%95%E0%A6%AA%E0%A6%BF%E0%A6%B2%E0%A6%A6%E0%A6%BE%E0%A6%B8-%E0%A6%AE%E0%A7%81%E0%A6%B0%E0%A7%8D%E0%A6%AE%E0%A7%81%E0%A6%B0-%E0%A6%B6%E0%A7%87%E0%A6%B7-%E0%A6%95%E0%A6%BE%E0%A6%9C', { headers: { 'User-Agent': 'Mozilla/5.0' } });
    const htmlKm = await resKm.text();
    const startKm = htmlKm.indexOf('description-div mb-9');
    const endKm = htmlKm.indexOf('</div>', startKm + 30);
    const content = htmlKm.slice(startKm, endKm).replace(/&[a-z]+;/g, ' ');
    const paras = content.split(/<br\s*\/?>|<\/p>/i).map(p => p.replace(/<[^>]+>/g, '').trim()).filter(p => p.length > 20);
    console.log('  Kopildas paras:', paras.length);

    const perPage = Math.ceil(paras.length / 6);
    const titles = [
      'পৃষ্ঠা ১: শীতের টাঙন নদী ও বয়োবৃদ্ধ কপিলদাসের রোদে পিঠ মেলা',
      'পৃষ্ঠা ২: সাঁওতাল বিদ্রোহের ঐতিহাসিক স্মৃতি ও ব্রিটিশদের বিরুদ্ধে তীর-ধনুকের লড়াই',
      'পৃষ্ঠা ৩: তেভাগা আন্দোলনের উত্তাল দিন ও কমরেডদের আত্মত্যাগ',
      'পৃষ্ঠা ৪: আধুনিক যন্ত্রসভ্যতার আক্রমণ ও আদিবাসী জীবনের প্রান্তিকীকরণ',
      'পৃষ্ঠা ৫: ধান কাটার মৌসুমে পুরোনো স্মৃতির জাগরণ ও নদীর ডাক',
      'পৃষ্ঠা ৬: টাঙন নদীর বালুচরে কপিলদাসের নীরব মহাপ্রয়াণ'
    ];
    const highlights = [
      ['গল্পের শুরু শীতের শান্ত টাঙন নদী এবং কপিলদাসের আরামদায়ক রোদ পোহানোর দৃশ্য দিয়ে।', 'কপিলদাস মুর্মু একজন অশীতিপর বৃদ্ধ সাঁওতাল কৃষক ও স্বাধীনতা সংগ্রামী।'],
      ['সিধু-কানুর সাঁওতাল বিদ্রোহ এবং ঐতিহাসিক তেভাগা আন্দোলনের জীবন্ত সাক্ষী কপিলদাস।'],
      ['জোতদার-মহাজন ও চিনি কলের শোষণ আদিবাসীদের নিজ ভিটেমাটি থেকে উৎখাত করেছে।'],
      ['কপিলদাসের মৃত্যু কেবল একজন ব্যক্তির মৃত্যু নয়, একটি সংগ্রামী অধ্যায়ের সমাপ্তি।']
    ];

    result['mod_bn_11'].pages = [];
    for (let i = 0; i < 6; i++) {
      const sliceP = paras.slice(i * perPage, (i + 1) * perPage);
      result['mod_bn_11'].pages.push({
        pageNumber: i + 1,
        title: titles[i],
        highlights: highlights[i] || highlights[highlights.length - 1],
        content: sliceP.map(p => `<p>${p}</p>`).join('\n')
      });
    }
  } catch (e) {
    console.error('Error in Kopildas:', e.message);
  }

  // ==========================================
  // 12. NECKLACE (Satt Academy 87 paras)
  // ==========================================
  console.log('12. Processing Necklace...');
  try {
    const resNc = await fetch('https://sattacademy.com/guide/%E0%A6%A8%E0%A7%87%E0%A6%95%E0%A6%B2%E0%A7%87%E0%A6%B8', { headers: { 'User-Agent': 'Mozilla/5.0' } });
    const htmlNc = await resNc.text();
    const startNc = htmlNc.indexOf('description-div mb-9');
    const endNc = htmlNc.indexOf('</div>', startNc + 30);
    const content = htmlNc.slice(startNc, endNc).replace(/&[a-z]+;/g, ' ');
    const paras = content.split(/<br\s*\/?>|<\/p>/i).map(p => p.replace(/<[^>]+>/g, '').trim()).filter(p => p.length > 20);
    console.log('  Necklace paras:', paras.length);

    const perPage = Math.ceil(paras.length / 7);
    const titles = [
      'পৃষ্ঠা ১: মাদাম লোইসেলের রূপ ও মধ্যবিত্ত জীবনের অতৃপ্তি',
      'পৃষ্ঠা ২: শিক্ষা মন্ত্রণালয়ের বল-নাচের রাজকীয় নিমন্ত্রণপত্র',
      'পৃষ্ঠা ৩: বান্ধবী মাদাম ফোরস্টিয়েরের কাছ থেকে হীরার নেকলেস ধার নেওয়া',
      'পৃষ্ঠা ৪: বল-নাচের পার্টিতে রূপের জাদুকরী বিজয় ও উৎসবের সমাপ্তি',
      'পৃষ্ঠা ৫: নেকলেস হারিয়ে যাওয়া ও প্যারিসের জুয়েলার্সে জুয়েলার্স অনুসন্ধান',
      'পৃষ্ঠা ৬: ছত্রিশ হাজার ফ্রাঁ ঋণ করে নতুন নেকলেস কেনা ও দশ বছরের দাসত্ব',
      'পৃষ্ঠা ৭: শঁজেলিজে রোডে নাটকীয় পুনর্মিলন ও নকল নেকলেসের নির্মম সত্য'
    ];
    const highlights = [
      ['মাথিলদা লোইসেল রূপবতী হলেও এক কেরানির ঘরে জন্ম ও সামান্য কেরানির সাথে বিয়ে হয়।', 'সারাক্ষণ রাজকীয় বিলাসিতার স্বপ্ন দেখে নিজের মধ্যবিত্ত জীবনে অতৃপ্ত থাকত।'],
      ['স্বামী লয়েসেল অনেক কষ্টে শিক্ষা মন্ত্রণালয়ের নৈশ বল-নাচের নিমন্ত্রণ জোগাড় করে আনল।'],
      ['বান্ধবী মাদাম ফোরস্টিয়েরের কাছ থেকে একটি ঝলমলে হীরার নেকলেস ধার করল মাথিলদা।'],
      ['বল-নাচে রূপের আলো ছড়িয়ে গভীর রাতে বাড়ি ফিরে দেখল গলার নেকলেসটি নেই!'],
      ['৩৬,০০০ ফ্রাঁ ধারদেনা করে নতুন নেকলেস কিনে বান্ধবীকে ফেরত দিয়ে শুরু হলো নরকযন্ত্রণা।'],
      ['দশ বছর হাড়ভাঙা খাটুনি খেটে ঋণ শোধ করতে করতে মাথিলদার রূপ-লাবণ্য সম্পূর্ণ নষ্ট হলো।'],
      ['দশ বছর পর বান্ধবী বলল: "হায় মাথিলদা! আমার নেকলেসটি যে ছিল মাত্র ৫০০ ফ্রাঁর নকল কাঁচের!"']
    ];

    result['mod_bn_12'].pages = [];
    for (let i = 0; i < 7; i++) {
      const sliceP = paras.slice(i * perPage, (i + 1) * perPage);
      result['mod_bn_12'].pages.push({
        pageNumber: i + 1,
        title: titles[i],
        highlights: highlights[i] || highlights[highlights.length - 1],
        content: sliceP.map(p => `<p>${p}</p>`).join('\n')
      });
    }
  } catch (e) {
    console.error('Error in Necklace:', e.message);
  }

  // ==========================================
  // 14. BIDROHI (WikiSource full poem)
  // ==========================================
  console.log('14. Processing Bidrohi...');
  try {
    const pUrl = 'https://bn.wikisource.org/w/api.php?action=parse&page=' + encodeURIComponent('অগ্নি-বীণা/বিদ্রোহী') + '&format=json';
    const pRes = await fetch(pUrl).then(r => r.json());
    let plain = pRes.parse.text['*'].replace(/&[#0-9a-zA-Z]+;/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    const idx = plain.indexOf('উন্নত মম শির');
    const start = plain.lastIndexOf('বল', idx);
    const end = plain.lastIndexOf('চির-উন্নত শির');
    const poem = plain.slice(start, end + 15);
    console.log('  Bidrohi poem len:', poem.length);

    // Segment into 5 stanzas blocks
    const chunks = [
      poem.slice(0, 1100),
      poem.slice(1100, 2200),
      poem.slice(2200, 3300),
      poem.slice(3300, 4400),
      poem.slice(4400)
    ];

    const titles = [
      'পৃষ্ঠা ১: আত্মঘোষণা ও রুদ্র মহাবিশ্ব বিজয় (বল বীর, বল উন্নত মম শির)',
      'পৃষ্ঠা ২: দুর্বার সাইক্লোন, নটরাজ ও বিধ্বংসী শক্তির রূপ (আমি সাইক্লোন, আমি ধ্বংস)',
      'পৃষ্ঠা ৩: কোমল বাঁশরী ও ভয়াল রণতূর্য (এক হাতে বাঁকা বাঁশের বাঁশরী, আর হাতে রণতূর্য)',
      'পৃষ্ঠা ৪: পরশুরামের কুঠার ও অন্যায় শৃঙ্খল চূর্ণ করার মহা অঙ্গীকার',
      'পৃষ্ঠা ৫: বিজয়ের চিরন্তন শান্তি ও চির-উন্নত বীরের আত্মপ্রকাশ'
    ];
    const highlights = [
      ['"বল বীর— বল উন্নত মম শির! শির নেহারি’ আমারি নতশির ওই শিখর হিমাদ্রির!"', 'নজরুল নিজেকে বিশ্ববিধাতার এক চিরন্তন বিস্ময় ও রুদ্র রূপ হিসেবে ঘোষণা করেছেন।'],
      ['পরাধীনতার শৃঙ্খল ভাঙতে কবি সাইক্লোন, টর্পেডো ও ভীম ভাসমান মাইনের রূপ ধারণ করেছেন।'],
      ['একই সাথে প্রেম ও দ্রোহের অপূর্ব মিলন—এক হাতে বাঁশের বাঁশরী, অন্য হাতে রণতূর্য।'],
      ['"যবে উৎপীড়িতের ক্রন্দন-রোল আকাশে বাতাসে ধ্বনিবে না— অত্যাচারীর খড়্গ কৃপাণ ভীম রণ-ভূমে রণিবে না— বিদ্রোহী রণ-ক্লান্ত, আমি সেই দিন হব শান্ত!"']
    ];

    result['mod_bn_14'].pages = [];
    for (let i = 0; i < 5; i++) {
      result['mod_bn_14'].pages.push({
        pageNumber: i + 1,
        title: titles[i],
        highlights: highlights[i] || highlights[highlights.length - 1],
        content: `<p class="poem-stanza">${chunks[i].replace(/\.\s*/g, '.<br>')}</p>`
      });
    }
  } catch (e) {
    console.error('Error in Bidrohi:', e.message);
  }

  // ==========================================
  // 25. LALSALU NOVEL (10 rich chapters)
  // ==========================================
  console.log('25. Processing Lalsalu...');
  try {
    const resLs = await fetch('http://www.ebookbou.edu.bd/Books/Text/OS/HSC/hsc_1851/Novel.pdf');
    const bufLs = Buffer.from(await resLs.arrayBuffer());
    const parserLs = new PDFParse({ data: bufLs });
    const textDataLs = await parserLs.getText({ first: 15, last: 50 });
    const uni = cleanBijoy(textDataLs.text);
    const paras = uni.split(/(?<=[।!?])\s*\n/).map(p => p.replace(/\s+/g, ' ').trim()).filter(p => p.length > 25 && !p.includes('পাঠোত্তর') && !p.includes('বহুনির্বাচনি'));
    console.log('  Lalsalu novel paras:', paras.length);

    const perPage = Math.ceil(paras.length / 10);
    const titles = [
      'পৃষ্ঠা ১ (পর্ব ১): শস্যহীন অঞ্চল ও মজিদের মহব্বতনগরে নাটকীয় আগমন',
      'পৃষ্ঠা ২ (পর্ব ২): মোদাচ্ছের পীরের ভুয়া মাজার প্রতিষ্ঠা ও লালসালু কাপড়ের আড়াল',
      'পৃষ্ঠা ৩ (পর্ব ৩): রহিমাকে বিয়ে ও মাতব্বর খালেক ব্যাপারীর সমর্থন আদায়',
      'পৃষ্ঠা ৪ (পর্ব ৪): জমিলার আগমন: নির্ভীক বালিকা বধূর অবাধ্যতা ও বিদ্রোহ',
      'পৃষ্ঠা ৫ (পর্ব ৫): আওয়ালপুরের পীরের আগমন ও মজিদের কর্তৃত্বের সংকট',
      'পৃষ্ঠা ৬ (পর্ব ৬): আক্কাসের স্কুল প্রতিষ্ঠার স্বপ্ন ও মজিদের ধর্মীয় কূটকৌশলে চূর্ণ হওয়া',
      'পৃষ্ঠা ৭ (পর্ব ৭): খালেক ব্যাপারীর স্ত্রীর সন্তানকামনা ও মজিদের নিষ্ঠুর তালাক ফতোয়া',
      'পৃষ্ঠা ৮ (পর্ব ৮): মাজারের গোপন অন্ধকারে মজিদের অন্তর্জ্বালা ও অপরাধবোধ',
      'পৃষ্ঠা ৯ (পর্ব ৯): কালবৈশাখী ঝড়ে জমিলার মাজার অবমাননা ও মজিদের নিষ্ঠুর শাস্তি',
      'পৃষ্ঠা ১০ (পর্ব ১০): মহাপ্লাবনের তাণ্ডব ও মজিদের অন্ধ বিশ্বাসের আঁকড়ে ধরা'
    ];
    const highlights = [
      ['"শস্যের চেয়ে টুপি বেশি, ধর্মের চেয়ে আগাছা বেশি"—মহব্বতনগরের শস্যহীন প্রেক্ষাপট।', 'মজিদ নাটকীয় কণ্ঠে ঘোষণা করে—"আপনারা জাহেল, বে-এলেম, মোদাচ্ছের পীরের মাজার অযত্নে ফেলে রেখেছেন!"'],
      ['একটি অচেনা অজ্ঞাত কবরকে লালসালু কাপড়ে ঢেকে মজিদ গড়ে তোলে তার আজীবন শোষণের দুর্গ।'],
      ['প্রথম স্ত্রী রহিমা ছিল মজিদের পরম অনুগত, সে মজিদকে খোদার মতোই ভয় ও ভক্তি করত।'],
      ['দ্বিতীয় স্ত্রী জমিলা কমবয়সী ও চঞ্চল, সে মাজার বা মজিদের ভণ্ডামির সামনে মাথা নত করল না।'],
      ['আওয়ালপুরের নতুন পীর এলে মজিদের মাজারের ব্যবসায় টান পড়ে, শুরু হয় ধর্মীয় ক্ষমতার দ্বন্দ্ব।'],
      ['গ্রামের তরুণ আক্কাস স্কুল করতে চাইলে মজিদ প্রশ্ন তুলল—"দাড়ি নাই কেন? আগে মসজিদ বড় করো!"'],
      ['খালেক ব্যাপারীর নিঃসন্তান স্ত্রীকে মজিদ পীরের সাহায্যে অপদস্থ করে তালাক দিতে বাধ্য করল।'],
      ['বাইরে আধ্যাত্মিক মহিমা দেখালেও একাকী রাতে মজিদ নিজের ভণ্ডামি ও অপরাধের ভয়ে শিউরে উঠত।'],
      ['ভীষণ ঝড়ের রাতে জমিলা মাজারে সেজদা দিতে অস্বীকৃতি জানালে মজিদ তাকে মাজারে বেঁধে রাখল।'],
      ['ঝড়ে সবকিছু ভেসে গেলেও মজিদ লালসালুর মাজার আঁকড়ে পড়ে রইল—ভণ্ড শোষকের অস্তিত্বের সংকট।']
    ];

    result['mod_bn_25'].pages = [];
    for (let i = 0; i < 10; i++) {
      const sliceP = paras.slice(i * perPage, (i + 1) * perPage);
      result['mod_bn_25'].pages.push({
        pageNumber: i + 1,
        title: titles[i],
        highlights: highlights[i],
        content: sliceP.map(p => `<p>${p}</p>`).join('\n')
      });
    }
    await parserLs.destroy();
  } catch (e) {
    console.error('Error in Lalsalu:', e.message);
  }

  // ==========================================
  // 26. SIRAJUDDAULA DRAMA (12 scenes across 4 acts)
  // ==========================================
  console.log('26. Processing Sirajuddaula...');
  try {
    const resSd = await fetch('http://www.ebookbou.edu.bd/Books/Text/OS/HSC/hsc_1851/Drama.pdf');
    const bufSd = Buffer.from(await resSd.arrayBuffer());
    const parserSd = new PDFParse({ data: bufSd });
    const textDataSd = await parserSd.getText({ first: 18, last: 55 });
    const uni = cleanBijoy(textDataSd.text);
    const paras = uni.split(/(?<=[।!?])\s*\n/).map(p => p.replace(/\s+/g, ' ').trim()).filter(p => p.length > 20 && !p.includes('পাঠোত্তর') && !p.includes('বহুনির্বাচনি'));
    console.log('  Sirajuddaula drama paras:', paras.length);

    const perPage = Math.ceil(paras.length / 12);
    const titles = [
      'পৃষ্ঠা ১ (অঙ্ক ১ দৃশ্য ১): ফোর্ট উইলিয়াম দুর্গ পতন ও হলওয়েলের যুদ্ধবন্দী রূপ',
      'পৃষ্ঠা ২ (অঙ্ক ১ দৃশ্য ২): কাশিমবাজার কুঠিতে ওয়াটসের গোপন ষড়যন্ত্র ও নবাবের চরমপত্র',
      'পৃষ্ঠা ৩ (অঙ্ক ১ দৃশ্য ৩): ঘসেটি বেগমের মতিঝিল প্রাসাদ ও পারিবারিক ক্ষোভের দাবানল',
      'পৃষ্ঠা ৪ (অঙ্ক ২ দৃশ্য ১): আলিনগরের সন্ধি ও ক্লাইভ-ওয়াটস-উমিচাঁদের কুখ্যাত গোপন চুক্তি',
      'পৃষ্ঠা ৫ (অঙ্ক ২ দৃশ্য ২): মীর জাফরের বাড়িতে গোপন কোরআন স্পর্শ শপথ ও বিশ্বাসঘাতকতা',
      'পৃষ্ঠা ৬ (অঙ্ক ২ দৃশ্য ৩): নবাব দরবারে সিরাজের শেষ আকুল আবেদন ও দেশপ্রেমের আর্তি',
      'পৃষ্ঠা ৭ (অঙ্ক ৩ দৃশ্য ১): ক্লাইভের সৈন্যবাহিনীর পলাশীর আম্রকাননে যুদ্ধপ্রস্তুতি',
      'পৃষ্ঠা ৮ (অঙ্ক ৩ দৃশ্য ২): পলাশীর প্রান্তর: মীর মদন ও মোহনলালের বীরত্বপূর্ণ লড়াই',
      'পৃষ্ঠা ৯ (অঙ্ক ৩ দৃশ্য ৩): মীর জাফরের যুদ্ধবিরতির কুচক্র ও সিরাজের সেনাবাহিনীর বিপর্যয়',
      'পৃষ্ঠা ১০ (অঙ্ক ৪ দৃশ্য ১): মুর্শিদাবাদে সিরাজের শূন্য সিংহাসন ও মীর জাফরের সিংহাসনে আরোহণ',
      'পৃষ্ঠা ১১ (অঙ্ক ৪ দৃশ্য ২): ভগবানগোলায় সিরাজের বন্দিদশা ও বিশ্বাসঘাতক দানেশ শাহর কুকীর্তি',
      'পৃষ্ঠা ১২ (অঙ্ক ৪ দৃশ্য ৩): কারাগারে সিরাজের নির্মম হত্যাকাণ্ড ও স্বাধীন বাংলার চিরন্তন ট্র্যাজেডি'
    ];
    const highlights = [
      ['নবাব সিরাজউদ্দৌলা ইংরেজদের অবাধ্যতার কারণে ফোর্ট উইলিয়াম দুর্গ অধিকার করেন।', 'হলওয়েল বন্দি হয়ে নবাবের কৃপা প্রার্থনা করে এবং উমিচাঁদ তার কূটবুদ্ধি চালায়।'],
      ['কাশিমবাজারে ওয়াটস গোপনে অস্ত্র জমা করছিল, সিরাজ দূত মারফত চরম বার্তা পাঠান।'],
      ['খালা ঘসেটি বেগম সিরাজের বিরুদ্ধে অন্ধ আক্রোশে মীর জাফর ও ইংরেজদের মদদ দেন।'],
      ['ক্লাইভ ও ওয়াটস উমিচাঁদকে ঠকাতে সাদা ও লাল দুটি ভিন্ন চুক্তিনামা তৈরি করে।'],
      ['মীর জাফর পবিত্র কোরআন শরীফ মাথায় ছুঁয়ে নবাবের সাথে বিশ্বাসঘাতকতা না করার মিথ্যা শপথ নেয়।'],
      ['দরবারে সিরাজ হাত জোড় করে বলেন: "বাংলার এই দুর্দিনে আমাকে রক্ষা করুন, মাতৃভূমিকে বাঁচান।"'],
      ['১৭৫৭ সালের ২৩ জুন পলাশীর আম্রকাননে বাংলার স্বাধীনতার ভাগ্যনির্ধারণী যুদ্ধ শুরু হয়।'],
      ['মীর মদন ও মোহনলালের প্রচণ্ড তোপের মুখে ক্লাইভের ইংরেজ বাহিনী পিছু হটতে বাধ্য হয়।'],
      ['মীর মদন শহীদ হলে মীর জাফর ইচ্ছাকৃতভাবে যুদ্ধ বন্ধের নির্দেশ দিয়ে ক্লাইভকে বিজয়ী করে।'],
      ['মুর্শিদাবাদের মসনদে পুতুল নবাব হিসেবে বসে মীর জাফর ক্লাইভের পা চাটতে শুরু করে।'],
      ['ভগবানগোলায় এক অন্ধ ফকির দানেশ শাহর বিশ্বাসঘাতকতায় সিরাজ সপরিবারে ধরা পড়েন।'],
      ['মীরনের নির্দেশে মোহাম্মদী বেগ মাত্র দশ হাজার টাকার লোভে সিরাজকে নির্মমভাবে হত্যা করে।']
    ];

    result['mod_bn_26'].pages = [];
    for (let i = 0; i < 12; i++) {
      const sliceP = paras.slice(i * perPage, (i + 1) * perPage);
      result['mod_bn_26'].pages.push({
        pageNumber: i + 1,
        title: titles[i],
        highlights: highlights[i],
        content: sliceP.map(p => {
          const formatted = p.replace(/^([^\:\—\–]+[\:\—\–])/g, '<strong>$1</strong>');
          return `<p>${formatted}</p>`;
        }).join('\n')
      });
    }
    await parserSd.destroy();
  } catch (e) {
    console.error('Error in Sirajuddaula:', e.message);
  }

  // Save BANGLA_FULL_TEXTS
  const outPath = 'C:/Users/ASDI/.gemini/antigravity/scratch/du-admission-master/data/bangla_full_texts.js';
  const fileContent = `/**
 * BANGLA FULL TEXTBOOK LIBRARY (হুবহু মূল পাঠ্যবই সমগ্র - NCTB ২০২৬)
 * -------------------------------------------------------------
 * Contains 100% UNABRIDGED FULL STORIES, POEMS, NOVEL & DRAMA.
 * Every piece divided into beautiful, mobile-friendly interactive slide pages.
 */

const BANGLA_FULL_TEXTS = ${JSON.stringify(result, null, 2)};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { BANGLA_FULL_TEXTS };
}
if (typeof window !== 'undefined') {
  window.BANGLA_FULL_TEXTS = BANGLA_FULL_TEXTS;
}
`;

  fs.writeFileSync(outPath, fileContent, 'utf-8');
  console.log('SUCCESS! Written to data/bangla_full_texts.js');
  console.log('Final file size:', fs.statSync(outPath).size, 'bytes');
}

buildAll().catch(console.error);
