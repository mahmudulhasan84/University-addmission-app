// ==========================================================================
// Dhaka University Admission Master: Missing 12 Chapters Builder
// Completing all 20 English chapters and all 20 GK chapters (62 total modules)
// ==========================================================================

const newEnglishModules = [
  {
    id: "mod_en_15",
    bookId: "book_english",
    day: 11,
    title: "Clauses (Noun, Adjective, Adverbial) & Parallelism Rules",
    subtitle: "ক্লজ আইডেন্টিফিকেশন, মার্কার ও প্যারালেল স্ট্রাকচারের গোল্ডেন রুলস",
    icon: "🧩",
    tag: "English Masterclass",
    content: `
      <div class="library-content-block">
        <h3>Clauses & Parallelism Masterclass</h3>
        <p>A clause is a group of words having both a subject and a finite verb. Subordinate clauses are of three types: Noun Clause, Adjective Clause, and Adverbial Clause. Parallelism requires coordinated grammatical structures.</p>
        <div class="highlight-card">
          <h4>📌 Three Core Subordinate Clauses:</h4>
          <ul>
            <li><strong>Noun Clause:</strong> Acts as Subject, Object, or Complement. Shortcut: Replace the whole clause with 'it' or 'something'—if the sentence remains grammatical, it is a Noun Clause. (e.g. "I know <em>that he is honest</em>" → "I know <em>it</em>").</li>
            <li><strong>Adjective (Relative) Clause:</strong> Modifies a preceding noun/pronoun (antecedent) and begins with relative pronouns (who, which, that, whose, whom). (e.g. "The boy <em>who came here</em> is my brother").</li>
            <li><strong>Adverbial Clause:</strong> Modifies verbs, adjectives, or other adverbs, answering when, where, why, how, condition, or concession. (e.g. "Wait <em>until I return</em>", "<em>Though he is poor</em>, he is honest").</li>
          </ul>
        </div>
        <div class="highlight-card">
          <h4>📐 Parallelism Master Formula:</h4>
          <p>Elements connected by <em>and, but, or, either...or, neither...nor, not only...but also</em> must share identical grammatical forms:</p>
          <ul>
            <li>Gerund with Gerund: She likes <strong>swimming</strong>, <strong>dancing</strong>, and <strong>singing</strong>.</li>
            <li>Infinitive with Infinitive: To live is <strong>to struggle</strong> and <strong>to overcome</strong>.</li>
            <li>Adjective with Adjective: The lecture was <strong>informative</strong>, <strong>concise</strong>, and <strong>engaging</strong>.</li>
          </ul>
        </div>
      </div>
    `,
    slides: [
      {
        id: "mod_en_15_s1_theory",
        type: "lecture",
        badgeIcon: "📖",
        badgeText: "মূল তত্ত্ব ও সারসংক্ষেপ",
        dayTag: "দিন ১১ • ক্লজ ও প্যারালেলিজম",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Clauses & Parallelism Rules",
        title: "📖 Clauses & Parallelism: মূল ধারণা ও ক্লজ ক্লাসিফিকেশন",
        subtitle: "Finite Verb ও Subordinate Clause চেনার অব্যর্থ কৌশল",
        highlights: [
          "ক্লজ (Clause)-এর অপরিহার্য শর্ত: অবশ্যই একটি Subject এবং একটি Finite Verb থাকতে হবে।",
          "Principal Clause: স্বাধীনভাবে পূর্ণ অর্থ প্রকাশ করতে পারে (কোনো Subordinating Conjunction থাকে না)।",
          "Subordinate Clause: Principal Clause-এর ওপর নির্ভরশীল; তিন প্রকার: Noun, Adjective, ও Adverbial Clause।",
          "Noun Clause টেস্ট: সম্পূর্ণ ক্লজটিকে 'it' বা 'something' দিয়ে প্রতিস্থাপন করলে বাক্য শুদ্ধ থাকলে সেটি Noun Clause।",
          "Adjective Clause টেস্ট: পূর্বপদ (Antecedent Noun)-কে বিশেষায়িত করে এবং 'which/who/that' দিয়ে শুরু হয়।"
        ],
        bodyHtml: `
          <div style="background: var(--bg-tertiary); padding: 12px 16px; border-radius: var(--radius-md); font-size: 13.5px; line-height: 1.65;">
            <strong>📌 Noun Clause বনাম Adjective Clause চেনার হ্যাক:</strong><br>
            • "I know <em>where he lives</em>" → I know <em>it</em> (Noun Clause - Object of know).<br>
            • "I know the place <em>where he lives</em>" → 'where he lives' modifies 'the place' (Adjective Clause).
          </div>
        `,
        tips: "💡 ক্লজের শুরুতে antecedent (পূর্ববর্তী Noun) থাকলে সেটি Adjective Clause, আর antecedent না থাকলে সাধারণত Noun Clause।"
      },
      {
        id: "mod_en_15_s2_rules",
        type: "lecture",
        badgeIcon: "📐",
        badgeText: "১০০% কমন ফর্মুলা চার্ট",
        dayTag: "দিন ১১ • গ্রামার ফর্মুলা",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Clauses & Parallelism Rules",
        title: "📐 Parallel Structure & Clause Types Matrix",
        subtitle: "ভর্তি পরীক্ষায় আসা প্যারালেলিজমের ৫টি আবশ্যিক সূত্র",
        formulas: [
          {
            name: "Coordinated Series Parallelism",
            rule: "Noun + Noun + and + Noun / V+ing + V+ing + and + V+ing",
            example: "He enjoys reading poetry, writing essays, and playing chess."
          },
          {
            name: "Correlative Conjunction Parallelism",
            rule: "Not only + [X] + but also + [X] (X must be of same part of speech)",
            example: "She is not only talented (Adj) but also hardworking (Adj)."
          },
          {
            name: "Comparison Parallelism",
            rule: "That of (singular) / Those of (plural) in comparison",
            example: "The climate of Dhaka is hotter than that of Sylhet (NOT than Sylhet)."
          }
        ],
        tips: "💡 'than' বা 'as'-এর দুই পাশের তুলনামূলক উপাদান অবশ্যই সমজাতীয় (Parallel) হতে হবে।"
      },
      {
        id: "mod_en_15_s3_traps",
        type: "lecture",
        badgeIcon: "⚠️",
        badgeText: "ভর্তি পরীক্ষার ফাঁদ ও সতর্কতা",
        dayTag: "দিন ১১ • ট্র্যাপ সমাধান",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Clauses & Parallelism Rules",
        title: "⚡ Clauses & Parallelism: শীর্ষ ভর্তি ফাঁদ",
        subtitle: "যেসব ভুলে শিক্ষার্থীরা নেগেটিভ মার্কিং খায়",
        traps: [
          "ফাঁদ ১: 'Give the prize to whoever / whomever wins'. এখানে 'whoever' হবে! কারণ 'whoever' ক্লজটির Subject হিসেবে কাজ করে ('wins' ভার্বের Subject)। 'to' প্রিপজিশন দেখে 'whomever' দাগানো মারাত্মক ভুল!",
          "ফাঁদ ২: Faulty Parallelism: 'She likes swimming, dancing, and to cook' (ভুল) → 'swimming, dancing, and cooking' (শুদ্ধ)।",
          "ফাঁদ ৩: 'Because' (Adverbial Clause of Reason) বনাম 'Because of' (Prepositional Phrase followed by Noun/Gerund)।"
        ],
        tips: "💡 মনে রাখবে: Preposition-এর পরে ক্লজ বসলে পুরো ক্লজটিই Noun Clause হিসেবে Preposition-এর Object হয়।"
      },
      {
        id: "mod_en_15_s4_du_trends",
        type: "lecture",
        badgeIcon: "🏛️",
        badgeText: "ঢাবি বিগত বছরের প্রশ্ন ট্রেন্ড",
        dayTag: "দিন ১১ • ঢাবি স্পেশাল",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Clauses & Parallelism Rules",
        title: "🏛️ বিগত ২০ বছরের মোস্ট রিপিটেড ক্লজ ও প্যারালেলিজম প্রশ্ন",
        subtitle: "ঢাবি 'খ' ও 'গ' ইউনিটে বারবার আসা মূল প্যাটার্ন",
        highlights: [
          "'Strike while the iron is hot' — এখানে 'while the iron is hot' হলো Adverbial Clause of Time (ঢাবিতে ৩ বার এসেছে)।",
          "'That he is honest is known to all' — এখানে 'That he is honest' হলো Noun Clause (Subject of 'is').",
          "'This is the book which I lost yesterday' — এখানে 'which I lost yesterday' হলো Adjective Clause.",
          "Comparison of two things: 'The roads of Rajshahi are wider than Dhaka' ভুল, সঠিক: 'wider than those of Dhaka'."
        ],
        tips: "⭐ 'That' ক্লজের শুরুতে বসলে সেটি সাধারণত Noun Clause হিসেবে Subject-এর কাজ করে।"
      },
      {
        id: "mod_en_15_q1",
        type: "mcq",
        year: "DU B Unit Repeated",
        unit: "DU স্পেশাল",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Clauses & Parallelism Rules",
        dayTag: "Clauses & Parallelism • প্র্যাকটিস ১/৩",
        question: "In the sentence 'I know where he lives', the underlined part 'where he lives' is a/an —",
        options: ["Adjective Clause", "Noun Clause", "Adverbial Clause", "Prepositional Phrase"],
        answer: 1,
        explanation: "'I know where he lives' বাক্যে 'where he lives' অংশটি 'know' ট্রানজিটিভ ভার্বের অবজেক্ট হিসেবে বসেছে। এটিকে 'it' দ্বারা প্রতিস্থাপন করা যায় ('I know it')। সুতরাং এটি Noun Clause।",
        confusion: "যদি বাক্যটি হতো 'I know the place where he lives', তবে 'place' অ্যান্টিসিডেন্ট থাকায় এটি Adjective Clause হতো।"
      },
      {
        id: "mod_en_15_q2",
        type: "mcq",
        year: "English Master Drill",
        unit: "DU স্পেশাল",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Clauses & Parallelism Rules",
        dayTag: "Clauses & Parallelism • প্র্যাকটিস ২/৩",
        question: "Which of the following sentences maintains correct parallel structure?",
        options: [
          "He likes hiking, to swim, and bicycling.",
          "He likes hiking, swimming, and to ride a bicycle.",
          "He likes hiking, swimming, and bicycling.",
          "He likes to hike, swimming, and bicycling."
        ],
        answer: 2,
        explanation: "প্যারালেলিজমের নিয়মানুযায়ী সিরিজের প্রতিটি উপাদান একই ব্যাকরণিক কাঠামোর (এখানে তিনটিই Gerund: hiking, swimming, bicycling) হতে হবে।",
        confusion: "অপশন A, B ও D-তে Gerund ও Infinitive মিশ্রিত থাকায় প্যারালেলিজম লঙ্ঘিত হয়েছে।"
      },
      {
        id: "mod_en_15_q3",
        type: "mcq",
        year: "DU Admission Master",
        unit: "DU স্পেশাল",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Clauses & Parallelism Rules",
        dayTag: "Clauses & Parallelism • প্র্যাকটিস ৩/৩",
        question: "The prize will be awarded to ______ submits the best essay.",
        options: ["whomever", "whoever", "whom", "whosoever"],
        answer: 1,
        explanation: "এখানে 'whoever submits the best essay' একটি Noun Clause, যার মধ্যে 'submits' ভার্বের সাবজেক্ট হিসেবে Nominative form 'whoever' বসবে। সম্পূর্ণ ক্লজটি 'to' প্রিপজিশনের অবজেক্ট।",
        confusion: "অনেকে 'to' প্রিপজিশন দেখে অবজেক্টিভ 'whomever' ভুল করে দাগিয়ে ফেলে।"
      }
    ]
  },
  {
    id: "mod_en_16",
    bookId: "book_english",
    day: 15,
    title: "One Word Substitution & Group / Phrasal Verbs Master Bank",
    subtitle: "এককথায় প্রকাশ, মোস্ট কনফিউজিং গ্রুপ ভার্ব ও এপ্রোপ্রিয়েট পার্টিকেলস",
    icon: "📚",
    tag: "English Masterclass",
    content: `
      <div class="library-content-block">
        <h3>One Word Substitution & Group Verbs Toolkit</h3>
        <p>Mastering single-word replacements and compound verb idioms is essential for securing 100% marks in DU vocabulary and grammar sections.</p>
        <div class="highlight-card">
          <h4>📌 High-Frequency One Word Substitutions:</h4>
          <ul>
            <li><strong>Altruist:</strong> One who cares for the welfare of others unselfishly.</li>
            <li><strong>Philanthropist:</strong> A lover of mankind who donates generously. (Antonym: <em>Misanthrope</em>).</li>
            <li><strong>Polyglot:</strong> A person who knows and speaks many languages.</li>
            <li><strong>Omnipresent / Omnipotent / Omniscient:</strong> Present everywhere / All-powerful / Knowing everything.</li>
            <li><strong>Ephemeral:</strong> Lasting for a very short period of time (Transitory).</li>
            <li><strong>Fastidious:</strong> One who is very difficult to please; meticulous.</li>
          </ul>
        </div>
        <div class="highlight-card">
          <h4>📌 Essential Group Verbs:</h4>
          <ul>
            <li><strong>Call off:</strong> Cancel (e.g. The strike was called off).</li>
            <li><strong>Call on:</strong> Visit a person (e.g. I called on him yesterday).</li>
            <li><strong>Call at:</strong> Visit a place (e.g. The ship called at Chittagong).</li>
            <li><strong>Put up with:</strong> Tolerate (e.g. I cannot put up with such insolence).</li>
            <li><strong>Look into:</strong> Investigate (e.g. The police are looking into the matter).</li>
            <li><strong>Break out:</strong> Spread suddenly like disease/fire (e.g. Cholera broke out).</li>
          </ul>
        </div>
      </div>
    `,
    slides: [
      {
        id: "mod_en_16_s1_theory",
        type: "lecture",
        badgeIcon: "📖",
        badgeText: "মূল তত্ত্ব ও সারসংক্ষেপ",
        dayTag: "দিন ১৫ • এককথায় প্রকাশ ও গ্রুপ ভার্ব",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "One Word Substitution & Group Verbs",
        title: "📖 One Word Substitution & Group Verbs: মাস্টার গাইড",
        subtitle: "ভর্তি পরীক্ষায় বারবার আসা এককথায় প্রকাশ ও গ্রুপ ভার্ব সূত্র",
        highlights: [
          "One Word Substitution: দীর্ঘ বাক্য বা বর্ণনার ভাব একটি সুনির্দিষ্ট পরিশীলিত শব্দে প্রকাশ করা।",
          "Group Verbs / Phrasal Verbs: মূল Verb-এর সাথে Preposition বা Adverb যুক্ত হয়ে নতুন বিশিষ্ট অর্থ তৈরি করে।",
          "ব্যক্তিত্ব ও স্বভাব সম্পর্কিত পরিভাষা: Optimist (আশাবাদী), Pessimist (হতাশাবাদী), Introvert (অন্তর্মুখী), Extrovert (বহির্মুখী)।",
          "শাসন ও সরকার সম্পর্কিত পরিভাষা: Autocracy (একনায়কতন্ত্র), Plutocracy (ধনিতন্ত্র), Bureaucracy (আমলাতন্ত্র), Anarchy (নৈরাজ্য)।",
          "মৃত্যু ও সমাধি সম্পর্কিত পরিভাষা: Post-mortem / Autopsy (ময়নাতদন্ত), Epitaph (সমাধিলিপি), Mortuary (মর্গ)।"
        ],
        tips: "💡 রুট ওয়ার্ড (যেমন: 'Phil' = love, 'Mis' = hate, 'Cracy' = rule) জানলে অজানা শব্দও নির্ভুল উত্তর দেওয়া যায়।"
      },
      {
        id: "mod_en_16_s2_rules",
        type: "lecture",
        badgeIcon: "📐",
        badgeText: "১০০% কমন ফর্মুলা চার্ট",
        dayTag: "দিন ১৫ • রুলস চার্ট",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "One Word Substitution & Group Verbs",
        title: "📐 Top 10 Most Repeated Group Verbs Matrix",
        subtitle: "ঢাবি পরীক্ষায় প্রতি বছর আসা গ্রুপ ভার্বসমূহ",
        formulas: [
          {
            name: "Call off vs Call on vs Call at",
            rule: "Call off = Cancel; Call on = Visit a person; Call at = Visit a place",
            example: "The meeting was called off. I called on my teacher at his residence."
          },
          {
            name: "Put out vs Put off vs Put up with",
            rule: "Put out = Extinguish; Put off = Postpone; Put up with = Tolerate",
            example: "Put out the candle. Never put off till tomorrow what you can do today."
          },
          {
            name: "Look into vs Look down upon vs Look for",
            rule: "Look into = Investigate; Look down upon = Hate/despise; Look for = Search",
            example: "Do not look down upon the poor. A committee was formed to look into the scam."
          }
        ],
        tips: "💡 'Put up with' (সহ্য করা) ঢাবি ভর্তি পরীক্ষায় বিগত ২০ বছরে ৮ বার এসেছে!"
      },
      {
        id: "mod_en_16_s3_traps",
        type: "lecture",
        badgeIcon: "⚠️",
        badgeText: "ভর্তি পরীক্ষার ফাঁদ ও সতর্কতা",
        dayTag: "দিন ১৫ • ট্র্যাপ সমাধান",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "One Word Substitution & Group Verbs",
        title: "⚡ Group Verbs & Vocabulary: শীর্ষ ফাঁদ",
        subtitle: "কনফিউজিং প্রিমিয়াম ট্র্যাপসমূহ",
        traps: [
          "ফাঁদ ১: 'Look forward to', 'with a view to', 'accustomed to', 'object to'-এর পর মূল Verb নয়, সর্বদা Verb+ing বসে! (e.g. 'I am looking forward to seeing you', NOT see).",
          "ফাঁদ ২: 'Break into' (জোরপূর্বক প্রবেশ করা) বনাম 'Break out' (হঠাৎ ছড়িয়ে পড়া, যেমন মহামারী বা আগুন)।",
          "ফাঁদ ৩: 'Bring up' (লালনপালন করা) বনাম 'Bring about' (ঘটানো/কারণ হওয়া)।"
        ],
        tips: "💡 'A person who hates women' হলো 'Misogynist', আর 'A person who hates marriage' হলো 'Misogamist'।"
      },
      {
        id: "mod_en_16_s4_du_trends",
        type: "lecture",
        badgeIcon: "🏛️",
        badgeText: "ঢাবি বিগত বছরের প্রশ্ন ট্রেন্ড",
        dayTag: "দিন ১৫ • ঢাবি স্পেশাল",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "One Word Substitution & Group Verbs",
        title: "🏛️ বিগত ২০ বছরের মোস্ট রিপিটেড One Word ও Group Verbs",
        subtitle: "ঢাবি প্রশ্নব্যাংকের সেরা কালেকশন",
        highlights: [
          "'A person who leaves his own country to settle in another' — Emigrant (আর যে অন্য দেশ থেকে আসে সে Immigrant)।",
          "'A cure for all diseases' — Panacea (মহৌষধ — ঢাবিতে বারবার এসেছে)।",
          "'The strike was called ______' — off (বাতিল করা)।",
          "'Fire broke ______ in the slum' — out (আকস্মিক ছড়িয়ে পড়া)।",
          "'I cannot put ______ with such conduct' — up with (সহ্য করা)।"
        ],
        tips: "⭐ Emigrant = Exit (দেশ ত্যাগী); Immigrant = In (দেশে আগমনকারী)।"
      },
      {
        id: "mod_en_16_q1",
        type: "mcq",
        year: "DU B Unit Repeated",
        unit: "DU স্পেশাল",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "One Word Substitution & Group Verbs",
        dayTag: "One Word & Group Verbs • প্র্যাকটিস ১/৩",
        question: "A person who is indifferent to pleasure or pain is called a —",
        options: ["Stoic", "Cynic", "Epicurean", "Sadist"],
        answer: 0,
        explanation: "যে ব্যক্তি সুখ বা দুঃখ, আনন্দ বা বেদনায় নির্বিকার ও অবিচল থাকে তাকে 'Stoic' (নির্লিপ্ত/স্থিরপ্রজ্ঞ) বলা হয়।",
        confusion: "'Epicurean' মানে যে ইন্দ্রিয়সুখ বিলাসে মগ্ন থাকে; 'Cynic' মানে যে মানবপ্রকৃতির ভালো দিক অবিশ্বাস করে।"
      },
      {
        id: "mod_en_16_q2",
        type: "mcq",
        year: "English Master Drill",
        unit: "DU স্পেশাল",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "One Word Substitution & Group Verbs",
        dayTag: "One Word & Group Verbs • প্র্যাকটিস ২/৩",
        question: "Because of heavy rain, the football match was —",
        options: ["called in", "called out", "called off", "called up"],
        answer: 2,
        explanation: "'Call off' একটি জনপ্রিয় গ্রুপ ভার্ব যার অর্থ স্থগিত বা বাতিল করা (to cancel)। ভারী বৃষ্টির কারণে ম্যাচ বাতিল করা হয়েছিল।",
        confusion: "'Call in' মানে ডেকে আনা (যেমন: Call in a doctor); 'Call up' মানে স্মরণ করা।"
      },
      {
        id: "mod_en_16_q3",
        type: "mcq",
        year: "DU Admission Master",
        unit: "DU স্পেশাল",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "One Word Substitution & Group Verbs",
        dayTag: "One Word & Group Verbs • প্র্যাকটিস ৩/৩",
        question: "One who possesses many talents is called —",
        options: ["Versatile", "Gifted", "Prodigy", "Exceptional"],
        answer: 0,
        explanation: "যে ব্যক্তি বহুবিধ প্রতিভা ও দক্ষতাসম্পন্ন তাকে 'Versatile' (বহুমুখী প্রতিভাধর) বলা হয়।",
        confusion: "'Prodigy' মানে অসাধারণ প্রতিভাধর শিশু বা কিশোর; কিন্তু বহু ক্ষেত্রে পারদর্শী ব্যক্তিকে Versatile বলা হয়।"
      }
    ]
  },
  {
    id: "mod_en_17",
    bookId: "book_english",
    day: 17,
    title: "Reading Comprehension, Cloze Test & Passage Reading Hacks",
    subtitle: "ঢাবি রিডিং প্যাসেজ ট্রিকস, মেইন আইডিয়া, টোন ও স্কিমিং-স্ক্যানিং",
    icon: "📖",
    tag: "English Masterclass",
    content: `
      <div class="library-content-block">
        <h3>Reading Comprehension & Cloze Test Masterclass</h3>
        <p>In Dhaka University B and C Unit admission tests, the reading comprehension passage carries 5 to 6 marks. Tackling it requires time management, skimming for main ideas, scanning for specific details, and deducing contextual meanings.</p>
        <div class="highlight-card">
          <h4>📌 Essential Passage Question Types:</h4>
          <ul>
            <li><strong>Main Idea / Central Theme:</strong> Look at the first and last sentences of each paragraph. Avoid options that are too narrow or too broad.</li>
            <li><strong>Author's Tone:</strong> Objective (unbiased facts), Critical (finding faults), Optimistic (hopeful), Pessimistic (gloomy), Didactic (moral teaching), Sarcastic (mocking).</li>
            <li><strong>Inference / Suggestion:</strong> What is logically implied but NOT explicitly stated in verbatim words.</li>
            <li><strong>Vocabulary in Context:</strong> Infer meaning from surrounding context clues, not just dictionary definitions.</li>
          </ul>
        </div>
        <div class="highlight-card">
          <h4>📌 Cloze Test Elimination Hacks:</h4>
          <p>Read the whole sentence before looking at options. Identify part of speech required (Noun after adjective, Adverb modifying verb, Preposition fitting collocation).</p>
        </div>
      </div>
    `,
    slides: [
      {
        id: "mod_en_17_s1_theory",
        type: "lecture",
        badgeIcon: "📖",
        badgeText: "মূল তত্ত্ব ও সারসংক্ষেপ",
        dayTag: "দিন ১৭ • রিডিং প্যাসেজ স্ট্র্যাটেজি",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Reading Comprehension & Cloze Test",
        title: "📖 Reading Comprehension: ঢাবি প্যাসেজ সলভিং হ্যাকস",
        subtitle: "কম সময়ে নির্ভুলভাবে ৫-৬ নম্বর অর্জনের বিজ্ঞানসম্মত কৌশল",
        highlights: [
          "Skimming হ্যাক: প্যাসেজের প্রথম প্যারাগ্রাফের প্রথম দুই লাইন এবং শেষ প্যারাগ্রাফের শেষ দুই লাইন পড়লে ৮০% ক্ষেত্রে Main Idea নিশ্চিত হওয়া যায়।",
          "Scanning হ্যাক: প্রশ্নে কোনো সাল, ব্যক্তির নাম বা নির্দিষ্ট টার্ম থাকলে সরাসরি প্যাসেজে সেই কীওয়ার্ডটি স্ক্যান করো।",
          "প্রশ্নের ক্রম বনাম প্যাসেজের তথ্য: অধিকাংশ ক্ষেত্রে ঢাবি প্রশ্নে তথ্যের ক্রম প্যাসেজের প্যারাগ্রাফের ক্রম অনুসরণ করে।",
          "Author's Tone শনাক্তকরণ: লেখক যদি তথ্য উপস্থাপন করেন তবে 'Objective/Informative'; ত্রুটি বিশ্লেষণ করলে 'Critical'; উপদেশ দিলে 'Didactic'।",
          "Title নির্বাচন: Title অবশ্যই সম্পূর্ণ প্যাসেজের সারসংক্ষেপ হবে—কোনো নির্দিষ্ট প্যারাগ্রাফের একক তথ্য দিয়ে Title হয় না।"
        ],
        tips: "💡 প্যাসেজ পড়ার আগেই প্রশ্নগুলো একবার দ্রুত চোখ বুলিয়ে নাও; এতে প্যাসেজ পড়ার সময় উত্তর চোখে ভেসে উঠবে।"
      },
      {
        id: "mod_en_17_s2_rules",
        type: "lecture",
        badgeIcon: "📐",
        badgeText: "১০০% কমন ফর্মুলা চার্ট",
        dayTag: "দিন ১৭ • টেকনিক চার্ট",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Reading Comprehension & Cloze Test",
        title: "📐 Reading Question Types & Elimination Matrix",
        subtitle: "ভুল অপশন চেনার ৪টি মোক্ষম ফর্মুলা",
        formulas: [
          {
            name: "The Extreme Word Red Flag",
            rule: "Always, Never, Only, Completely, Solely, Exclusively → 95% cases WRONG",
            example: "Options claiming 'The author believes technology is solely harmful' are traps."
          },
          {
            name: "True But Irrelevant Trap",
            rule: "Factually true in real life, BUT not mentioned in the passage → WRONG",
            example: "Stick strictly to the author's boundary, not external knowledge."
          },
          {
            name: "Cloze Test Grammar Clue",
            rule: "Article/Prep + ______ + Noun → Blank MUST be an Adjective",
            example: "An extremely ______ phenomenon (Adjective required: remarkable)."
          }
        ],
        tips: "💡 চরমপন্থী শব্দ (All, None, Never, Only) সম্বলিত অপশনগুলো প্রায় সবসময়ই ভুল উত্তর হয়।"
      },
      {
        id: "mod_en_17_s3_traps",
        type: "lecture",
        badgeIcon: "⚠️",
        badgeText: "ভর্তি পরীক্ষার ফাঁদ ও সতর্কতা",
        dayTag: "দিন ১৭ • ট্র্যাপ সমাধান",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Reading Comprehension & Cloze Test",
        title: "⚡ Reading Comprehension: শীর্ষ ফাঁদ",
        subtitle: "যেসব কৌশলে শিক্ষার্থীকে বিভ্রান্ত করা হয়",
        traps: [
          "ফাঁদ ১: হুবহু লাইনের ফাঁদ (Verbatim Trap) — প্যাসেজের একটি লাইন অবিকল অপশনে তুলে দেওয়া হয়, কিন্তু প্রশ্নটি হয়তো চেয়েছে বিপরীত কথা বা অনুমান!",
          "ফাঁদ ২: 'Except' বা 'NOT' নজর এড়িয়ে যাওয়া — প্রশ্নে 'Which of the following is NOT true?' থাকলে অনেকেই সত্য বাক্যটিই দাগিয়ে ফেলে!",
          "ফাঁদ ৩: নিজের ব্যক্তিগত মতামত চাপিয়ে দেওয়া — প্যাসেজে লেখক যা বলেছেন ঠিক সেটাই সত্য; নিজের বাস্তব জ্ঞানের ভিত্তিতে উত্তর দেওয়া যাবে না।"
        ],
        tips: "💡 প্রশ্নে 'NOT', 'EXCEPT', 'LEAST' শব্দগুলোকে পেন্সিল দিয়ে গোল দাগ দিয়ে নাও।"
      },
      {
        id: "mod_en_17_s4_du_trends",
        type: "lecture",
        badgeIcon: "🏛️",
        badgeText: "ঢাবি বিগত বছরের প্রশ্ন ট্রেন্ড",
        dayTag: "দিন ১৭ • ঢাবি স্পেশাল",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Reading Comprehension & Cloze Test",
        title: "🏛️ বিগত ২০ বছরের ঢাবি রিডিং প্যাসেজ ট্রেন্ড অ্যানালাইসিস",
        subtitle: "ঢাবি পরীক্ষায় প্যাসেজের বিষয়বস্তু ও প্রশ্নপদ্ধতি",
        highlights: [
          "ঢাবি 'খ' ও 'গ' ইউনিটে পরিবেশ, জলবায়ু, শিক্ষা, ভাষা, শিল্পকলা বা বিজ্ঞান সম্পর্কিত ২০০-৩০০ শব্দের প্যাসেজ দেওয়া হয়।",
          "প্রতিটি প্যাসেজে সাধারণত থাকে: ১টি Main Idea প্রশ্ন, ১টি Vocabulary in context, ২টি Direct Detail এবং ১-২টি Inference/Tone প্রশ্ন।",
          "Cloze Test-এ প্রিপজিশন, কানেক্টর ও ভোকাবুলারির সমন্বিত জ্ঞানের ওপর ফিল ইন দ্য ব্ল্যাংকস আসে।",
          "প্যাসেজে কোনো শব্দের নিচে আন্ডারলাইন থাকলে সেটির ব্যাকরণিক পার্টস অব স্পিচ বা কনটেক্সচুয়াল অর্থ জানতে চাওয়া হয়।"
        ],
        tips: "⭐ প্যাসেজে যে শব্দের অর্থ জানতে চায়, সেই বাক্যের আগের বাক্য ও পরের বাক্য পড়লেই অর্থের ক্লু পাওয়া যায়।"
      },
      {
        id: "mod_en_17_q1",
        type: "mcq",
        year: "DU B Unit Comprehension",
        unit: "DU স্পেশাল",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Reading Comprehension & Cloze Test",
        dayTag: "Comprehension & Cloze • প্র্যাকটিস ১/৩",
        question: "When an author presents purely verifiable facts, data, and historical records without personal bias, the tone is —",
        options: ["Sarcastic", "Objective", "Pessimistic", "Subjective"],
        answer: 1,
        explanation: "ব্যক্তিগত পক্ষপাতহীনভাবে কেবল তথ্য, উপাত্ত ও ঐতিহাসিক সত্য তুলে ধরা হলে লেখকের টোনকে 'Objective' (নিরপেক্ষ ও তথ্যনিষ্ঠ) বলা হয়।",
        confusion: "'Subjective' মানে যেখানে লেখকের নিজস্ব আবেগ বা পক্ষপাত থাকে।"
      },
      {
        id: "mod_en_17_q2",
        type: "mcq",
        year: "English Master Drill",
        unit: "DU স্পেশাল",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Reading Comprehension & Cloze Test",
        dayTag: "Comprehension & Cloze • প্র্যাকটিস ২/৩",
        question: "In a Cloze test: 'Education plays a ______ role in eradicating poverty.' The best word is —",
        options: ["pivotal", "trivial", "marginal", "nominal"],
        answer: 0,
        explanation: "'Pivotal' মানে অত্যন্ত গুরুত্বপূর্ণ বা কেন্দ্রীয় ভূমিকা (central and crucial role)। দারিদ্র্য দূরীকরণে শিক্ষার গুরুত্বপূর্ণ ভূমিকা বোঝাতে এটিই সঠিক।",
        confusion: "'Trivial' ও 'Marginal' মানে তুচ্ছ বা সামান্য।"
      },
      {
        id: "mod_en_17_q3",
        type: "mcq",
        year: "DU Admission Master",
        unit: "DU স্পেশাল",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Reading Comprehension & Cloze Test",
        dayTag: "Comprehension & Cloze • প্র্যাকটিস ৩/৩",
        question: "Which of the following statements about 'Inference' in reading comprehension is TRUE?",
        options: [
          "It is directly quoted word-for-word in the passage.",
          "It is an unstated conclusion logically derived from the facts presented.",
          "It must always disagree with the author's main idea.",
          "It is based purely on the reader's personal imagination."
        ],
        answer: 1,
        explanation: "'Inference' (অনুমান) হলো প্যাসেজে উল্লিখিত তথ্যের ভিত্তিতে যৌক্তিকভাবে টানা একটি সিদ্ধান্ত, যা সরাসরি শব্দে লেখা থাকে না কিন্তু সত্য হিসেবে প্রতিভাত হয়।",
        confusion: "সরাসরি উল্লিখিত তথ্যকে 'Direct Fact' বলে, Inference নয়।"
      }
    ]
  },
  {
    id: "mod_en_18",
    bookId: "book_english",
    day: 18,
    title: "Synonyms & Antonyms Master Matrix (DU High-Yield Vocab)",
    subtitle: "ল্যাটিন/গ্রিক রুট ওয়ার্ডস, প্রিফিক্স-সাফিক্স ডিকোড ও রিপিটেড ভোকাব",
    icon: "🔤",
    tag: "English Masterclass",
    content: `
      <div class="library-content-block">
        <h3>Synonyms & Antonyms Master Matrix</h3>
        <p>Vocabulary forms roughly 25-30% of Dhaka University English questions. Mastering words through morphological roots (Latin & Greek prefixes and roots) creates long-term associative memory.</p>
        <div class="highlight-card">
          <h4>📌 Essential Root Words for Admission:</h4>
          <ul>
            <li><strong>Bene- (Good/Well):</strong> Benefactor (দানশীল), Benevolent (দয়ালু), Benediction (আশীর্বাদ), Beneficent.</li>
            <li><strong>Mal- (Bad/Evil):</strong> Malevolent (বিদ্বেষপূর্ণ), Malicious (ক্ষতিকর), Malign (নিন্দা করা), Malady (ব্যাধি).</li>
            <li><strong>Chron- (Time):</strong> Chronological (কালানুক্রমিক), Chronic (দীর্ঘস্থায়ী), Synchronize (একই সময়ে ঘটা).</li>
            <li><strong>Loqu / Loc- (Speak):</strong> Eloquent (বাগ্মী), Loquacious (বাচাল), Colloquial (কথ্য), Soliloquy (স্বগতোক্তি).</li>
          </ul>
        </div>
        <div class="highlight-card">
          <h4>📌 DU Most Repeated High-Yield Pairs:</h4>
          <ul>
            <li><strong>Zenith:</strong> Synonym = Peak, Pinnacle, Acme, Apex | Antonym = Nadir (সর্বনিম্ন বিন্দু).</li>
            <li><strong>Ephemeral:</strong> Synonym = Transient, Fleeting, Transitory | Antonym = Eternal, Permanent.</li>
            <li><strong>Meticulous:</strong> Synonym = Scrupulous, Fastidious, Thorough | Antonym = Careless, Sloppy.</li>
            <li><strong>Frugal:</strong> Synonym = Economical, Thrifty | Antonym = Extravagant, Prodigal, Lavish.</li>
          </ul>
        </div>
      </div>
    `,
    slides: [
      {
        id: "mod_en_18_s1_theory",
        type: "lecture",
        badgeIcon: "📖",
        badgeText: "মূল তত্ত্ব ও সারসংক্ষেপ",
        dayTag: "দিন ১৮ • ভোকাবুলারি মাস্টারক্লাস",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Synonyms & Antonyms Master Matrix",
        title: "📖 Synonyms & Antonyms: রুট ওয়ার্ড ও ওয়ার্ড পাওয়ার",
        subtitle: "মুখস্থ না করে বৈজ্ঞানিক উপায়ে শব্দভাণ্ডার সমৃদ্ধ করার টেকনিক",
        highlights: [
          "রুট ওয়ার্ড পদ্ধতি: শব্দের মূল শিকড় (Root) জানা থাকলে একই মূলের ২০-৩০টি শব্দের অর্থ স্বয়ংক্রিয়ভাবে অনুমান করা যায়।",
          "Prefix মেথড: শব্দের আগে বসে অর্থের পরিবর্তন ঘটায়—'In/Im/Un/Dis' = Not/Opposite; 'Sub' = Under; 'Omni' = All; 'Poly' = Many।",
          "Suffix মেথড: শব্দের পার্টস অব স্পিচ নির্ধারণ করে—'-tion/-ment/-ity/-ness' = Noun; '-ful/-ous/-ive' = Adjective; '-ly' = Adverb।",
          "Connotation মেথড: শব্দটি Positive নাকি Negative—অপশন এলিমিনেশনে এটি জাদুকরী কাজ করে।",
          "কনটেক্সট এলিমিনেশন: ৪টি অপশনের মধ্যে ৩টি যদি ইতিবাচক হয় এবং প্রশ্নে নেতিবাচক শব্দ চায়, তবে চোখ বন্ধ করে নেতিবাচকটি উত্তর হবে।"
        ],
        tips: "💡 অপরিচিত শব্দের ক্ষেত্রে শব্দটি ইতিবাচক (Positive) নাকি নেতিবাচক (Negative) তা আগে চিহ্নিত করো।"
      },
      {
        id: "mod_en_18_s2_rules",
        type: "lecture",
        badgeIcon: "📐",
        badgeText: "১০০% কমন ফর্মুলা চার্ট",
        dayTag: "দিন ১৮ • রুলস চার্ট",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Synonyms & Antonyms Master Matrix",
        title: "📐 DU High-Yield Synonyms & Antonyms Matrix",
        subtitle: "ঢাবি পরীক্ষায় বিগত ২০ বছরে বারবার আসা শীর্ষ পেয়ার",
        formulas: [
          {
            name: "Zenith vs Nadir",
            rule: "Zenith = Pinnacle, Peak, Apex (শীর্ষবিন্দু) ↔ Nadir = Lowest point (সর্বনিম্ন বিন্দু)",
            example: "His career reached its zenith when he became the CEO."
          },
          {
            name: "Ephemeral vs Eternal",
            rule: "Ephemeral = Fleeting, Transient (ক্ষণস্থায়ী) ↔ Eternal = Permanent, Everlasting",
            example: "Worldly fame is ephemeral, but knowledge is eternal."
          },
          {
            name: "Frugal vs Prodigal",
            rule: "Frugal = Thrifty, Economical (মিতব্যয়ী) ↔ Prodigal = Extravagant, Wasteful (অপব্যয়ী)",
            example: "She lives a frugal life to save money for her studies."
          }
        ],
        tips: "💡 'Pinnacle' ও 'Zenith' ঢাবি ভর্তি পরীক্ষায় সর্বাধিক আসা সমার্থক শব্দ!"
      },
      {
        id: "mod_en_18_s3_traps",
        type: "lecture",
        badgeIcon: "⚠️",
        badgeText: "ভর্তি পরীক্ষার ফাঁদ ও সতর্কতা",
        dayTag: "দিন ১৮ • ট্র্যাপ সমাধান",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Synonyms & Antonyms Master Matrix",
        title: "⚡ Vocabulary: শীর্ষ ভর্তি ফাঁদ ও সতর্কতা",
        subtitle: "ভুল উত্তর দাগানো এড়াতে এই পার্থক্যগুলো মনে রাখো",
        traps: [
          "ফাঁদ ১: প্রশ্নে Antonym চেয়েছে কিন্তু অপশনে প্রথম শব্দটিই দেওয়া থাকে Synonym—তাড়াহুড়ায় শিক্ষার্থী সমার্থক শব্দ দাগিয়ে ফেলে!",
          "ফাঁদ ২: একই বানান কিন্তু ভিন্ন অর্থ (Homonyms): 'Table' মানে টেবিল, কিন্তু Verb হিসেবে 'to table a proposal' মানে প্রস্তাব স্থগিত রাখা!",
          "ফাঁদ ৩: 'Spurious' (নকল/কৃত্রিম) বনাম 'Authentic' (খাঁটি); 'Spurious'-এর বিপরীত হলো 'Genuine/Authentic'।"
        ],
        tips: "💡 পরীক্ষার খাতায় 'Synonym' চেয়েছে নাকি 'Antonym' চেয়েছে তা প্রশ্নের পাশে বড় করে লক্ষ্য করো।"
      },
      {
        id: "mod_en_18_s4_du_trends",
        type: "lecture",
        badgeIcon: "🏛️",
        badgeText: "ঢাবি বিগত বছরের প্রশ্ন ট্রেন্ড",
        dayTag: "দিন ১৮ • ঢাবি স্পেশাল",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Synonyms & Antonyms Master Matrix",
        title: "🏛️ বিগত ২০ বছরের মোস্ট রিপিটেড ভোকাবুলারি ব্যাংক",
        subtitle: "ঢাবি ভর্তি পরীক্ষায় বারবার আসা সেরা শব্দাবলি",
        highlights: [
          "Synonym of 'Candid' — Frank, Outspoken, Honest (অকপট — ৪ বার এসেছে)।",
          "Antonym of 'Nadir' — Zenith, Acme, Peak (শীর্ষবিন্দু — ৩ বার এসেছে)।",
          "Synonym of 'Meticulous' — Painstaking, Careful, Thorough (খুঁতখুঁতে/সতর্ক)।",
          "Antonym of 'Hostile' — Friendly, Amicable, Cordial (বন্ধুভাবাপন্ন)।",
          "Synonym of 'Alleviate' — Relieve, Mitigate, Ease (উপশম করা)।"
        ],
        tips: "⭐ 'Mitigate' ও 'Alleviate' ঢাবিতে প্রতি ২-৩ বছর পরপর বিকল্প হিসেবে আসে।"
      },
      {
        id: "mod_en_18_q1",
        type: "mcq",
        year: "DU B Unit Repeated",
        unit: "DU স্পেশাল",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Synonyms & Antonyms Master Matrix",
        dayTag: "Synonyms & Antonyms • প্র্যাকটিস ১/৩",
        question: "What is the ANTONYM of the word 'NADIR'?",
        options: ["Bottom", "Depth", "Zenith", "Abyss"],
        answer: 2,
        explanation: "'Nadir' মানে সর্বনিম্ন বা পতনের শেষ বিন্দু (lowest point)। এর বিপরীত শব্দ হলো 'Zenith' বা 'Apex' (সর্বোচ্চ শিখর বা শীর্ষবিন্দু)।",
        confusion: "'Bottom', 'Depth' এবং 'Abyss' হলো Nadir-এর সমার্থক শব্দ।"
      },
      {
        id: "mod_en_18_q2",
        type: "mcq",
        year: "English Master Drill",
        unit: "DU স্পেশাল",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Synonyms & Antonyms Master Matrix",
        dayTag: "Synonyms & Antonyms • প্র্যাকটিস ২/৩",
        question: "The word 'EPHEMERAL' is closest in meaning to —",
        options: ["Permanent", "Transitory", "Eternal", "Perpetual"],
        answer: 1,
        explanation: "'Ephemeral' অর্থ ক্ষণস্থায়ী বা অল্পকালস্থায়ী (lasting a very short time)। এর সমার্থক শব্দ হলো 'Transitory', 'Fleeting' বা 'Short-lived'।",
        confusion: "'Permanent', 'Eternal' ও 'Perpetual' হলো Ephemeral-এর বিপরীতার্থক শব্দ।"
      },
      {
        id: "mod_en_18_q3",
        type: "mcq",
        year: "DU Admission Master",
        unit: "DU স্পেশাল",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Synonyms & Antonyms Master Matrix",
        dayTag: "Synonyms & Antonyms • প্র্যাকটিস ৩/৩",
        question: "Choose the correct SYNONYM of 'ALLEVIATE':",
        options: ["Aggravate", "Exacerbate", "Mitigate", "Intensify"],
        answer: 2,
        explanation: "'Alleviate' অর্থ লাঘব বা উপশম করা (to make suffering less severe)। এর সমার্থক শব্দ হলো 'Mitigate', 'Assuage' বা 'Relieve'।",
        confusion: "'Aggravate' ও 'Exacerbate' মানে পরিস্থিতি আরও খারাপ করা (Antonyms)।"
      }
    ]
  },
  {
    id: "mod_en_19",
    bookId: "book_english",
    day: 19,
    title: "Adjectives, Adverbs & Comparison of Degree Masterclass",
    subtitle: "ডিগ্রি অব কম্প্যারিজনের ফাঁদ, ডাবল কম্প্যারেটিভ ও অর্ডার অব এডজেক্টিভ",
    icon: "⚖️",
    tag: "English Masterclass",
    content: `
      <div class="library-content-block">
        <h3>Adjectives, Adverbs & Degrees of Comparison</h3>
        <p>Distinguishing Adjectives and Adverbs and using proper comparative structures are essential for competitive examinations.</p>
        <div class="highlight-card">
          <h4>📌 Order of Adjectives (OSASCOMP):</h4>
          <p>When multiple adjectives modify a noun, they follow the strict sequence:</p>
          <ul>
            <li><strong>O</strong>pinion (beautiful, lovely)</li>
            <li><strong>S</strong>ize (large, tiny)</li>
            <li><strong>A</strong>ge (old, antique)</li>
            <li><strong>S</strong>hape (round, square)</li>
            <li><strong>C</strong>olor (black, blue)</li>
            <li><strong>O</strong>rigin (Bangladeshi, Italian)</li>
            <li><strong>M</strong>aterial (wooden, leather)</li>
            <li><strong>P</strong>urpose (sleeping [bag], wedding [ring])</li>
          </ul>
        </div>
        <div class="highlight-card">
          <h4>📌 Double Comparatives & Latin Comparatives:</h4>
          <ul>
            <li><strong>The + comparative..., the + comparative...:</strong> The more you study, the higher marks you score.</li>
            <li><strong>Prefer... to (NOT than):</strong> I prefer reading books to watching television.</li>
            <li><strong>Latin Adjectives ending in '-ior':</strong> Senior, Junior, Superior, Inferior, Prior, Posterior take <strong>to</strong> (NEVER than)!</li>
          </ul>
        </div>
      </div>
    `,
    slides: [
      {
        id: "mod_en_19_s1_theory",
        type: "lecture",
        badgeIcon: "📖",
        badgeText: "মূল তত্ত্ব ও সারসংক্ষেপ",
        dayTag: "দিন ১৯ • এডজেক্টিভ ও এডভার্ব",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Adjectives, Adverbs & Degrees",
        title: "📖 Adjectives, Adverbs & Degrees: মূল তত্ত্ব",
        subtitle: "পার্টস অব স্পিচের সূক্ষ্ম রূপান্তর ও তুলনামূলক রূপ",
        highlights: [
          "Adjective: Noun বা Pronoun-কে বিশেষায়িত করে (দোষ, গুণ, অবস্থা, পরিমাণ, সংখ্যা নির্দেশ করে)।",
          "Adverb: Verb, Adjective বা অন্য কোনো Adverb-কে বিশেষায়িত করে (কখন, কোথায়, কীভাবে, কতটা)।",
          "-ly যুক্ত Adjective-এর ব্যতিক্রম: Friendly, Lovely, Lonely, Brotherly, Deadly, Costly—এগুলো Adjective (Adverb নয়!)।",
          "এদের Adverb রূপ: In a friendly manner / In a lovely way।",
          "Degrees of Comparison: Positive (মূল রূপ), Comparative (দুইয়ের মধ্যে তুলনা), Superlative (সবার মধ্যে সেরা)।"
        ],
        tips: "💡 Noun + ly = Adjective (Friend + ly = Friendly); Adjective + ly = Adverb (Slow + ly = Slowly)।"
      },
      {
        id: "mod_en_19_s2_rules",
        type: "lecture",
        badgeIcon: "📐",
        badgeText: "১০০% কমন ফর্মুলা চার্ট",
        dayTag: "দিন ১৯ • রুলস চার্ট",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Adjectives, Adverbs & Degrees",
        title: "📐 Comparison Formulas & Rules Matrix",
        subtitle: "ভর্তি পরীক্ষার মোস্ট রিপিটেড ডিগ্রি ফর্মুলা",
        formulas: [
          {
            name: "Double Comparative Formula",
            rule: "The + Comparative Degree ..., the + Comparative Degree ...",
            example: "The older we grow, the wiser we become."
          },
          {
            name: "Prefer ... to Rule",
            rule: "Subject + prefer + Noun / V+ing + TO + Noun / V+ing (NEVER than)",
            example: "He prefers tea to coffee. She prefers walking to running."
          },
          {
            name: "Latin Comparative Rule",
            rule: "Senior / Junior / Superior / Inferior / Prior + TO (NOT than)",
            example: "He is senior to me by two years (NOT than me)."
          }
        ],
        tips: "💡 ল্যাটিন কম্প্যারেটিভ (Senior, Junior, Prior ইত্যাদি)-র পরে কখনো 'than' বা 'more' বসানো যাবে না।"
      },
      {
        id: "mod_en_19_s3_traps",
        type: "lecture",
        badgeIcon: "⚠️",
        badgeText: "ভর্তি পরীক্ষার ফাঁদ ও সতর্কতা",
        dayTag: "দিন ১৯ • ট্র্যাপ সমাধান",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Adjectives, Adverbs & Degrees",
        title: "⚡ Adjectives & Adverbs: শীর্ষ ফাঁদ",
        subtitle: "কনফিউজিং ডিগ্রি ও এডভার্ব ট্র্যাপসমূহ",
        traps: [
          "ফাঁদ ১: 'He works hard' (Hard এখানে Adverb, অর্থ কঠোরভাবে) বনাম 'He hardly works' (Hardly এখানে নেতিবাচক Adverb, অর্থ সে কদাচিৎ কাজ করে না বললেই চলে)।",
          "ফাঁদ ২: 'Farther' (শারীরিক দূরত্ব: Chittagong is farther than Comilla) বনাম 'Further' (অতিরিক্ত/পরবর্তী: Without further delay)।",
          "ফাঁদ ৩: 'Elder/Eldest' কেবল একই পরিবারের রক্তের সম্পর্কের ক্ষেত্রে বসে এবং এর পর 'than' বসে না; অন্য সবার জন্য 'Older/Oldest + than'।"
        ],
        tips: "💡 Fast, Late, Hard, High—শব্দগুলো Adjective ও Adverb উভয় রূপেই অপরিবর্তিত থাকে (Fastly কোনো শব্দ নেই!)।"
      },
      {
        id: "mod_en_19_s4_du_trends",
        type: "lecture",
        badgeIcon: "🏛️",
        badgeText: "ঢাবি বিগত বছরের প্রশ্ন ট্রেন্ড",
        dayTag: "দিন ১৯ • ঢাবি স্পেশাল",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Adjectives, Adverbs & Degrees",
        title: "🏛️ বিগত ২০ বছরের মোস্ট রিপিটেড ডিগ্রি ও এডভার্ব প্রশ্ন",
        subtitle: "ঢাবি পরীক্ষায় বারবার আসা নিশ্চিত নম্বর",
        highlights: [
          "'The sooner, the ______' — better (ঢাবিতে ৫ বার এসেছে)।",
          "'He is junior ______ me' — to (than নয় — প্রতি বছরই রিপিট হয়)।",
          "'I prefer reading to ______' — writing (দুটোই Gerund)।",
          "'He runs fast' — এখানে 'fast' কোন পদ? Adverb (runs ভার্বকে মডিফাই করে)।",
          "'A lovely girl' — এখানে 'lovely' হলো Adjective (-ly থাকলেও Adjective)।"
        ],
        tips: "⭐ Linking Verb (feel, look, smell, sound, taste, seem)-এর পরে Adverb নয়, Adjective বসে (e.g. He looks happy, NOT happily)।"
      },
      {
        id: "mod_en_19_q1",
        type: "mcq",
        year: "DU B Unit Repeated",
        unit: "DU স্পেশাল",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Adjectives, Adverbs & Degrees",
        dayTag: "Adjectives & Adverbs • প্র্যাকটিস ১/৩",
        question: "Complete the sentence: 'The higher you climb, ______ cold it becomes.'",
        options: ["the most", "the more", "the colder", "colder"],
        answer: 2,
        explanation: "Double Comparative নিয়মানুযায়ী দুটি অংশেই 'The + Comparative' গঠন হবে। তাই 'The higher..., the colder...' সঠিক রূপ।",
        confusion: "অপশন B-তে 'the more cold' ভুল, কারণ cold-এর নিজস্ব কম্প্যারেটিভ 'colder' বিদ্যমান।"
      },
      {
        id: "mod_en_19_q2",
        type: "mcq",
        year: "English Master Drill",
        unit: "DU স্পেশাল",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Adjectives, Adverbs & Degrees",
        dayTag: "Adjectives & Adverbs • প্র্যাকটিস ২/৩",
        question: "Mr. Rahman is senior ______ all other officers in this department.",
        options: ["than", "to", "from", "against"],
        answer: 1,
        explanation: "Latin comparative adjectives (Senior, Junior, Superior, Inferior, Prior) এর পরে সর্বদা Preposition 'to' বসে, 'than' নয়।",
        confusion: "সাধারণ comparative-এ 'than' বসলেও ল্যাটিন এডজেক্টিভে 'to' বাধ্যতামূলক।"
      },
      {
        id: "mod_en_19_q3",
        type: "mcq",
        year: "DU Admission Master",
        unit: "DU স্পেশাল",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Adjectives, Adverbs & Degrees",
        dayTag: "Adjectives & Adverbs • প্র্যাকটিস ৩/৩",
        question: "In the sentence 'She behaves in a very friendly manner', the word 'friendly' is a/an —",
        options: ["Adverb", "Adjective", "Noun", "Conjunction"],
        answer: 1,
        explanation: "'Friendly' হলো Noun (friend) + ly = Adjective, যা 'manner' নাউনকে মডিফাই করছে। সম্পূর্ণ ফ্রেজটি 'in a friendly manner' হলো Adverbial Phrase।",
        confusion: "অনেকে '-ly' প্রত্যয় দেখেই এটিকে Adverb ভেবে ভুল করে।"
      }
    ]
  },
  {
    id: "mod_en_20",
    bookId: "book_english",
    day: 20,
    title: "Conjunctions, Sentence Connectors & Transformations (Simple, Complex, Compound)",
    subtitle: "কানেক্টরস ও লিঙ্কার্স, কো-অর্ডিনেটিং ও সাব-অর্ডিনেটিং কনজাংশন এবং বাক্য রূপান্তর",
    icon: "🔗",
    tag: "English Masterclass",
    content: `
      <div class="library-content-block">
        <h3>Conjunctions, Connectors & Transformations</h3>
        <p>Connecting words bind thoughts together and transformations test syntax flexibility without changing semantic meaning.</p>
        <div class="highlight-card">
          <h4>📌 Transformation Triad Matrix:</h4>
          <ul>
            <li><strong>Simple:</strong> In spite of / Despite + Noun/V+ing → <strong>Complex:</strong> Although / Though + Clause → <strong>Compound:</strong> Clause + but / yet + Clause.</li>
            <li><strong>Simple:</strong> Because of / On account of + Noun/V+ing → <strong>Complex:</strong> Since / As / Because + Clause → <strong>Compound:</strong> Clause + and so / therefore + Clause.</li>
            <li><strong>Simple:</strong> Too ... to → <strong>Complex:</strong> So ... that + cannot / could not → <strong>Compound:</strong> Very ... and therefore.</li>
            <li><strong>Simple:</strong> By + V+ing → <strong>Complex:</strong> If + Affirmative Clause → <strong>Compound:</strong> Imperative + and + Clause.</li>
            <li><strong>Simple:</strong> Without + V+ing → <strong>Complex:</strong> If + Negative Clause / Unless → <strong>Compound:</strong> Imperative + or + Clause.</li>
          </ul>
        </div>
      </div>
    `,
    slides: [
      {
        id: "mod_en_20_s1_theory",
        type: "lecture",
        badgeIcon: "📖",
        badgeText: "মূল তত্ত্ব ও সারসংক্ষেপ",
        dayTag: "দিন ২০ • কনজাংশন ও বাক্য রূপান্তর",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Conjunctions & Transformations",
        title: "📖 Conjunctions, Connectors & Transformations: মূল তত্ত্ব",
        subtitle: "Simple, Complex ও Compound রূপান্তরের বিজ্ঞানসম্মত নিয়ম",
        highlights: [
          "Coordinating Conjunctions (FANBOYS): For, And, Nor, But, Or, Yet, So — এরা সমমর্যাদার ক্লজ যুক্ত করে Compound Sentence গঠন করে।",
          "Subordinating Conjunctions: Although, Because, Since, As, If, Unless, Though, While, Whereas — এরা Complex Sentence গঠন করে।",
          "Correlative Conjunctions: Both...and, Either...or, Neither...nor, Not only...but also — সর্বদা জোড়ায় ব্যবহৃত হয়।",
          "Sentence Connectors: However, Furthermore, Moreover, Consequently, Therefore, On the other hand — বাক্যের মধ্যে যুক্তি ও সংযোগ স্থাপন করে।",
          "Simple Sentence: মাত্র একটি Principal Clause এবং একটি Finite Verb থাকে (অন্যান্য Verb-গুলো Gerund, Participle বা Infinitive হয়)।"
        ],
        tips: "💡 একটিমাত্র Finite Verb থাকলে সেটি Simple Sentence; একাধিক Finite Verb এবং Subordinating Conjunction থাকলে Complex Sentence।"
      },
      {
        id: "mod_en_20_s2_rules",
        type: "lecture",
        badgeIcon: "📐",
        badgeText: "১০০% কমন ফর্মুলা চার্ট",
        dayTag: "দিন ২০ • রুলস চার্ট",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Conjunctions & Transformations",
        title: "📐 Sentence Transformation Matrix",
        subtitle: "ভর্তি পরীক্ষায় আসা রূপান্তরের ৫টি গোল্ডেন ট্রায়াঙ্গেল",
        formulas: [
          {
            name: "Concession Rule",
            rule: "Despite / In spite of (Simple) ↔ Though / Although (Complex) ↔ but / yet (Compound)",
            example: "Despite his poverty (S) ↔ Though he is poor (Cx) ↔ He is poor but honest (Cd)."
          },
          {
            name: "Too ... to Rule",
            rule: "Too + adj + to + V1 (Simple) ↔ So + adj + that + cannot/could not (Complex)",
            example: "He is too weak to walk (S) ↔ He is so weak that he cannot walk (Cx)."
          },
          {
            name: "Condition Rule",
            rule: "Without + V+ing (Simple) ↔ Unless / If not (Complex) ↔ Or (Compound)",
            example: "Without reading, you will fail (S) ↔ Unless you read, you will fail (Cx) ↔ Read or fail (Cd)."
          }
        ],
        tips: "💡 'Despite'-এর পরে কখনোই 'of' বসে না! 'Despite the rain' শুদ্ধ, কিন্তু 'Despite of the rain' ভুল।"
      },
      {
        id: "mod_en_20_s3_traps",
        type: "lecture",
        badgeIcon: "⚠️",
        badgeText: "ভর্তি পরীক্ষার ফাঁদ ও সতর্কতা",
        dayTag: "দিন ২০ • ট্র্যাপ সমাধান",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Conjunctions & Transformations",
        title: "⚡ Conjunctions & Connectors: শীর্ষ ফাঁদ",
        subtitle: "কনজাংশনের মারাত্মক ভুলগুলো এড়িয়ে চলো",
        traps: [
          "ফাঁদ ১: 'Unless'-এর ক্লজে 'not' ব্যবহার করা মারাত্মক ভুল! কারণ 'Unless' নিজেই নেতিবাচক (Unless you work hard, NOT Unless you do not work hard)।",
          "ফাঁদ ২: 'Although' এবং 'But' একই বাক্যে একসাথে ব্যবহার করা ভুল! 'Although he was ill, but he attended' (ভুল) → 'Although he was ill, he attended' (শুদ্ধ)।",
          "ফাঁদ ৩: 'Lest'-এর পরে সর্বদা 'should' বা 'might' বসে এবং এর ক্লজে 'not' বসে না! (e.g. 'Walk fast lest you should miss the train')।"
        ],
        tips: "💡 'Lest' যুক্ত বাক্যের গঠন: Lest + Subject + should / might + Base Form of Verb (কখনোই not বা will বসবে না)।"
      },
      {
        id: "mod_en_20_s4_du_trends",
        type: "lecture",
        badgeIcon: "🏛️",
        badgeText: "ঢাবি বিগত বছরের প্রশ্ন ট্রেন্ড",
        dayTag: "দিন ২০ • ঢাবি স্পেশাল",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Conjunctions & Transformations",
        title: "🏛️ বিগত ২০ বছরের মোস্ট রিপিটেড কনজাংশন ও বাক্য রূপান্তর প্রশ্ন",
        subtitle: "ঢাবি পরীক্ষায় বারবার আসা সেরা প্রশ্নাবলি",
        highlights: [
          "'Walk fast lest you ______ miss the train' — should (ঢাবিতে বহুবার এসেছে)।",
          "'Transform into Complex: In spite of his poverty, he is honest' — Though he is poor, he is honest.",
          "'He is so weak that he ______ walk' — cannot (Present tense এ cannot, Past tense এ could not)।",
          "'______ he worked hard, he could not succeed' — Although / Though।",
          "'He worked hard so that he ______ succeed' — might / could।"
        ],
        tips: "⭐ 'So that'-এর পরে Subject + can/could/may/might + V1 বসে।"
      },
      {
        id: "mod_en_20_q1",
        type: "mcq",
        year: "DU B Unit Repeated",
        unit: "DU স্পেশাল",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Conjunctions & Transformations",
        dayTag: "Conjunctions & Transformations • প্র্যাকটিস ১/৩",
        question: "Walk fast lest you ______ miss the bus.",
        options: ["will", "can", "should", "might not"],
        answer: 2,
        explanation: "নিয়মানুযায়ী 'Lest'-এর পরে Subject-এর পর 'should' (অথবা might) বসে এবং এর পরে কখনোই নেতিবাচক শব্দ 'not' বসে না।",
        confusion: "অপশন D-তে 'might not' রয়েছে, কিন্তু lest নিজেই নেতিবাচক হওয়ায় 'not' বসবে না।"
      },
      {
        id: "mod_en_20_q2",
        type: "mcq",
        year: "English Master Drill",
        unit: "DU স্পেশাল",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Conjunctions & Transformations",
        dayTag: "Conjunctions & Transformations • প্র্যাকটিস ২/৩",
        question: "Transform into a Simple Sentence: 'Though he was ill, he attended the meeting.'",
        options: [
          "He was ill but he attended the meeting.",
          "In spite of his illness, he attended the meeting.",
          "Because of his illness, he attended the meeting.",
          "He was ill and so he attended the meeting."
        ],
        answer: 1,
        explanation: "'Though/Although' যুক্ত Complex Sentence-কে Simple করতে 'In spite of / Despite + possessive noun / being' ব্যবহার করতে হয়।",
        confusion: "অপশন A হলো Compound Sentence; অপশন C অর্থের বিপরীত।"
      },
      {
        id: "mod_en_20_q3",
        type: "mcq",
        year: "DU Admission Master",
        unit: "DU স্পেশাল",
        subject: "english",
        subjectBn: "English For Competitive Exam",
        topic: "Conjunctions & Transformations",
        dayTag: "Conjunctions & Transformations • প্র্যাকটিস ৩/৩",
        question: "Choose the correct sentence without grammatical error:",
        options: [
          "Despite of being tired, she completed her project.",
          "In spite being tired, she completed her project.",
          "Despite being tired, she completed her project.",
          "Although she was tired, but she completed her project."
        ],
        answer: 2,
        explanation: "'Despite'-এর পরে কোনো 'of' বসে না এবং 'In spite'-এর পরে 'of' বাধ্যতামূলক। 'Although' এবং 'but' একসাথে বসে না। তাই অপশন C সম্পূর্ণ নির্ভুল।",
        confusion: "বাংলাভাষী শিক্ষার্থীরা 'Despite of' ভুলটি সবচেয়ে বেশি করে থাকে।"
      }
    ]
  }
];

const newGkModules = [
  {
    id: "mod_gk_15",
    bookId: "book_gk",
    day: 11,
    title: "বাংলাদেশের শাসনব্যবস্থা, বিচার বিভাগ, জাতীয় সংসদ ও জাতীয় প্রতীক সমগ্র",
    subtitle: "৩টি অঙ্গ (আইন, শাসন, বিচার), ৩৫০ আসন, সুপ্রিম কোর্ট ও জাতীয় মনোগ্রাম",
    icon: "🏛️",
    tag: "DU GK Master",
    content: `
      <div class="library-content-block">
        <h3>বাংলাদেশের শাসনব্যবস্থা, জাতীয় সংসদ ও বিচার বিভাগ</h3>
        <p>রাষ্ট্র পরিচালনার মূল তিনটি অঙ্গ: আইন বিভাগ (জাতীয় সংসদ), শাসন বিভাগ (রাষ্ট্রপতি ও প্রধানমন্ত্রী), এবং বিচার বিভাগ (বাংলাদেশ সুপ্রিম কোর্ট)।</p>
        <div class="highlight-card">
          <h4>📌 জাতীয় সংসদ সম্পর্কিত মেগা ফ্যাক্টস:</h4>
          <ul>
            <li><strong>কাঠামো:</strong> এককক্ষবিশিষ্ট আইনসভা (Jatiya Sangsad)।</li>
            <li><strong>মোট আসন:</strong> ৩৫০টি (৩০০টি নির্বাচিত সাধারণ আসন + ৫০টি সংরক্ষিত নারী আসন)। সংবিধানের ৬৫ অনুচ্ছেদ।</li>
            <li><strong>স্থপতি:</strong> লুই আই কান (যুক্তরাষ্ট্র)। প্রধান সহকারী: হেনরি পামব্লাম।</li>
            <li><strong>উদ্বোধন:</strong> ২৮ জানুয়ারি ১৯৮২। অবস্থান: শেরেবাংলা নগর, ঢাকা।</li>
            <li><strong>কোরআম:</strong> অধিবেশনে ন্যূনতম ৬০ জন সদস্য উপস্থিত থাকতে হয়।</li>
          </ul>
        </div>
        <div class="highlight-card">
          <h4>📌 জাতীয় প্রতীক ও বিচার বিভাগ:</h4>
          <ul>
            <li><strong>জাতীয় প্রতীক:</strong> পানিতে ভাসমান শাপলা, দুই পাশে ধানের শীষ, শীর্ষে ৩টি পরস্পরসংযুক্ত পাটপাতা ও দুই পাশে দুটি করে ৪টি তারকা (সংবিধানের ৪টি মূলনীতি)। ডিজাইনার: কামরুল হাসান।</li>
            <li><strong>বিচার বিভাগ:</strong> সর্বোচ্চ আদালত সুপ্রিম কোর্ট; দুটি বিভাগ—আপিল বিভাগ ও হাইকোর্ট বিভাগ। প্রধান বিচারপতি নিয়োগ দেন মহামান্য রাষ্ট্রপতি।</li>
          </ul>
        </div>
      </div>
    `,
    slides: [
      {
        id: "mod_gk_15_s1_theory",
        type: "lecture",
        badgeIcon: "📖",
        badgeText: "মূল তত্ত্ব ও সারসংক্ষেপ",
        dayTag: "দিন ১১ • শাসনব্যবস্থা ও সংসদ",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "শাসনব্যবস্থা, সংসদ ও বিচার বিভাগ",
        title: "📖 বাংলাদেশের শাসনব্যবস্থা ও ৩টি অঙ্গের কাঠামো",
        subtitle: "আইন, শাসন ও বিচার বিভাগের সাংবিধানিক ভারসাম্য ও দায়িত্ব",
        highlights: [
          "সরকার ব্যবস্থা: সংসদীয় গণতান্ত্রিক পদ্ধতি; সরকারপ্রধান প্রধানমন্ত্রী এবং রাষ্ট্রপ্রধান রাষ্ট্রপতি।",
          "আইন বিভাগ: জাতীয় সংসদ (৩৫০ আসন); বিল পাস, বাজেট অনুমোদন ও সংবিধান সংশোধনের একক ক্ষমতা।",
          "শাসন বিভাগ: রাষ্ট্রপতি, প্রধানমন্ত্রী ও মন্ত্রিসভা নিয়ে গঠিত; প্রধানমন্ত্রীর পরামর্শ অনুযায়ী রাষ্ট্রপতি কাজ করেন (ব্যতিক্রম: প্রধানমন্ত্রী ও প্রধান বিচারপতি নিয়োগ)।",
          "বিচার বিভাগ: সংবিধানের অভিভাবক ও মৌলিক অধিকারের রক্ষক; সুপ্রিম কোর্ট স্বাধীন ও নিরপেক্ষভাবে বিচার পরিচালনা করে।",
          "সংসদের কোরাম: ন্যূনতম ৬০ জন সংসদ সদস্য উপস্থিত না থাকলে সংসদের বৈঠক চালানো যায় না।"
        ],
        tips: "💡 সংবিধানে রাষ্ট্রপতির স্বাধীন ক্ষমতা মাত্র দুটি: প্রধানমন্ত্রী নিয়োগ এবং প্রধান বিচারপতি নিয়োগ।"
      },
      {
        id: "mod_gk_15_s2_rules",
        type: "lecture",
        badgeIcon: "📊",
        badgeText: "ঐতিহাসিক ফ্যাক্টস চার্ট",
        dayTag: "দিন ১১ • সংসদ ও প্রতীক চার্ট",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "শাসনব্যবস্থা, সংসদ ও বিচার বিভাগ",
        title: "📊 জাতীয় সংসদ, প্রতীক ও বিচার বিভাগ ফ্যাক্টস চার্ট",
        subtitle: "ভর্তি পরীক্ষায় আসা শীর্ষ তথ্য ম্যাট্রিক্স",
        factsChart: [
          { label: "জাতীয় সংসদের মোট আসন", value: "৩৫০টি (৩০০ সাধারণ + ৫০ সংরক্ষিত নারী)" },
          { label: "সংসদ ভবনের মূল স্থপতি", value: "লুই আই কান (যুক্তরাষ্ট্র)" },
          { label: "সংসদ ভবনের উদ্বোধন", value: "২৮ জানুয়ারি ১৯৮২ (২য় সংসদ)" },
          { label: "জাতীয় প্রতীকের ৪টি তারকা", value: "সংবিধানের ৪টি মূলনীতি (জাতীয়তাবাদ, সমাজতন্ত্র, গণতন্ত্র, ধর্মনিরপেক্ষতা)" },
          { label: "জাতীয় প্রতীকের ডিজাইনার", value: "শিল্পী কামরুল হাসান" },
          { label: "সরকারি মনোগ্রামের ডিজাইনার", value: "এ এন এ সাহা" }
        ],
        tips: "💡 সংসদ ভবনে মোট ৯টি ব্লক রয়েছে এবং লেকটির নাম ক্রিসেন্ট লেক।"
      },
      {
        id: "mod_gk_15_s3_traps",
        type: "lecture",
        badgeIcon: "⚠️",
        badgeText: "ভর্তি পরীক্ষার ফাঁদ ও সতর্কতা",
        dayTag: "দিন ১১ • ট্র্যাপ সমাধান",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "শাসনব্যবস্থা, সংসদ ও বিচার বিভাগ",
        title: "⚡ শাসনব্যবস্থা ও প্রতীক: শীর্ষ ভর্তি ফাঁদ",
        subtitle: "যেসব তথ্যে শিক্ষার্থীরা কনফিউজড হয়",
        traps: [
          "ফাঁদ ১: জাতীয় পতাকার নকশাকার নিয়ে বিভ্রান্তি — ১৯৭১ সালের প্রথম মানচিত্রখচিত পতাকার নকশাকার ছিলেন শিব নারায়ণ দাস; আর বর্তমান পরিমার্জিত পতাকার নকশাকার কামরুল হাসান।",
          "ফাঁদ ২: সংসদ ভবনের স্থপতি লুই আই কান (আমেরিকান), কিন্তু সহকারী ছিলেন হেনরি পামব্লাম। স্মৃতিসৌধের স্থপতি সৈয়দ মাইনুল হোসেন।",
          "ফাঁদ ৩: সংসদের প্রথম স্পিকার শাহ আব্দুল হামিদ (গণপরিষদ) এবং জাতীয় সংসদের প্রথম স্পিকার মোহাম্মদ উল্লাহ।"
        ],
        tips: "💡 জাতীয় প্রতীক ও জাতীয় পতাকার বর্তমান রূপ দুটোরই নকশাকার শিল্পী কামরুল হাসান।"
      },
      {
        id: "mod_gk_15_s4_du_trends",
        type: "lecture",
        badgeIcon: "🏛️",
        badgeText: "ঢাবি বিগত বছরের প্রশ্ন ট্রেন্ড",
        dayTag: "দিন ১১ • ঢাবি স্পেশাল",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "শাসনব্যবস্থা, সংসদ ও বিচার বিভাগ",
        title: "🏛️ বিগত ২০ বছরের মোস্ট রিপিটেড সংসদ ও প্রতীক প্রশ্ন",
        subtitle: "ঢাবি পরীক্ষায় বারবার আসা সেরা প্রশ্ন তালিকা",
        highlights: [
          "জাতীয় সংসদের কোরাম কত জনে হয়? — ৬০ জনে (ঢাবিতে ৫ বার এসেছে)।",
          "জাতীয় সংসদ ভবনের স্থপতি কে? — লুই আই কান (৪ বার এসেছে)।",
          "জাতীয় প্রতীকে কয়টি তারকা রয়েছে এবং কিসের প্রতীক? — ৪টি তারকা, সংবিধানের ৪টি মূলনীতি।",
          "বিল পাসের জন্য রাষ্ট্রপতির সম্মতির সময়সীমা কত দিন? — ১৫ দিন (সংবিধানের ৮০ অনুচ্ছেদ)।",
          "সুপ্রিম কোর্টের কয়টি বিভাগ? — ২টি (আপিল বিভাগ ও হাইকোর্ট বিভাগ)।"
        ],
        tips: "⭐ রাষ্ট্রপতি কোনো বিলে ১৫ দিনের মধ্যে সম্মতি না দিলে বা ফেরত না পাঠালে বিলটি স্বয়ংক্রিয়ভাবে পাস বলে গণ্য হয়।"
      },
      {
        id: "mod_gk_15_q1",
        type: "mcq",
        year: "DU B Unit Repeated",
        unit: "DU স্পেশাল",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "শাসনব্যবস্থা, সংসদ ও বিচার বিভাগ",
        dayTag: "শাসনব্যবস্থা ও সংসদ • প্র্যাকটিস ১/৩",
        question: "জাতীয় সংসদের অধিবেশন চলাকালে ন্যূনকল্প কতজন সদস্যের উপস্থিতিতে কোরাম গঠিত হয়?",
        options: ["৫০ জন", "৫৫ জন", "৬০ জন", "৬৫ জন"],
        answer: 2,
        explanation: "সংবিধানের ৭৫(২) অনুচ্ছেদ অনুযায়ী, জাতীয় সংসদের অধিবেশন পরিচালনা ও সিদ্ধান্তের জন্য ন্যূনকল্প ৬০ জন সদস্যের উপস্থিতি আবশ্যক, যাকে সংসদীয় কোরাম বলা হয়।",
        confusion: "সংরক্ষিত নারী আসন ৫০টি হওয়ায় অনেকে ভুল করে ৫০ জন দাগিয়ে ফেলে।"
      },
      {
        id: "mod_gk_15_q2",
        type: "mcq",
        year: "GK Master Drill",
        unit: "DU স্পেশাল",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "শাসনব্যবস্থা, সংসদ ও বিচার বিভাগ",
        dayTag: "শাসনব্যবস্থা ও সংসদ • প্র্যাকটিস ২/৩",
        question: "বাংলাদেশের জাতীয় প্রতীকে অবস্থিত চারটি তারকা দ্বারা মূলত কী বোঝানো হয়েছে?",
        options: [
          "১৯৭১ সালের চারটি প্রধান সেক্টর",
          "সংবিধানের চারটি মূল রাষ্ট্রপরিচালনার নীতি",
          "চারটি প্রধান প্রাকৃতিক ঋতু",
          "চারজন শীর্ষ জাতীয় নেতা"
        ],
        answer: 1,
        explanation: "জাতীয় প্রতীকের দুই পাশে অবস্থিত মোট ৪টি তারকা দ্বারা সংবিধানের দ্বিতীয় ভাগে বর্ণিত চারটি মূল রাষ্ট্রপরিচালনার নীতিকে (জাতীয়তাবাদ, সমাজতন্ত্র, গণতন্ত্র ও ধর্মনিরপেক্ষতা) প্রতীকায়িত করা হয়েছে।",
        confusion: "এটি সেক্টর বা চার নেতার প্রতীক নয়, বরং সাংবিধানিক ৪ মূলনীতির প্রতীক।"
      },
      {
        id: "mod_gk_15_q3",
        type: "mcq",
        year: "DU Admission Master",
        unit: "DU স্পেশাল",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "শাসনব্যবস্থা, সংসদ ও বিচার বিভাগ",
        dayTag: "শাসনব্যবস্থা ও সংসদ • প্র্যাকটিস ৩/৩",
        question: "জাতীয় সংসদ ভবনের মূল নকশাকার বা স্থপতি কে ছিলেন?",
        options: ["মাজহারুল ইসলাম", "লুই আই কান", "সৈয়দ মাইনুল হোসেন", "এফ আর খান"],
        answer: 1,
        explanation: "শেরেবাংলা নগরে অবস্থিত বাংলাদেশ জাতীয় সংসদ ভবনের মূল স্থপতি ছিলেন মার্কিন স্থপতি লুই আই কান (Louis I Kahn)।",
        confusion: "সৈয়দ মাইনুল হোসেন জাতীয় স্মৃতিসৌধের স্থপতি; মাজহারুল ইসলাম চারুকলা অনুষদের স্থপতি।"
      }
    ]
  },
  {
    id: "mod_gk_16",
    bookId: "book_gk",
    day: 13,
    title: "বাংলাদেশের নদ-নদী, ভৌগোলিক পরিচিতি, উপজাতি ও সমুদ্রসীমা বিজয়",
    subtitle: "নদীর উৎপত্তি ও মিলনস্থল, জলসীমা (ITLOS), পাহাড়ি উপজাতি ও ছিটমহল বিনিময়",
    icon: "🌊",
    tag: "DU GK Master",
    content: `
      <div class="library-content-block">
        <h3>বাংলাদেশের নদ-নদী, উপজাতি ও সমুদ্রসীমা</h3>
        <p>বাংলাদেশ একটি নদীমাতৃক দেশ। আন্তর্জাতিক নদী ৫৭টি (৫৪টি ভারতের সাথে, ৩টি মায়ানমারের সাথে)। ২০১২ ও ২০১৪ সালে সমুদ্রসীমা বিরোধ নিষ্পত্তির মাধ্যমে ১ লক্ষ ১৮ হাজার ৮১৩ বর্গকিলোমিটারের বেশি সমুদ্র এলাকায় সার্বভৌম অধিকার প্রতিষ্ঠিত হয়।</p>
        <div class="highlight-card">
          <h4>📌 প্রধান নদীসমূহের মিলনস্থল:</h4>
          <ul>
            <li><strong>পদ্মা + যমুনা:</strong> গোয়ালন্দ (রাজবাড়ী)। মিলিত প্রবাহের নাম 'পদ্মা'।</li>
            <li><strong>পদ্মা + মেঘনা:</strong> চাঁদপুর। মিলিত প্রবাহের নাম 'মেঘনা'।</li>
            <li><strong>পুরাতন ব্রহ্মপুত্র + মেঘনা:</strong> ভৈরব বাজার (কিশোরগঞ্জ)।</li>
            <li><strong>সুরমা + কুশিয়ারা:</strong> আজমিরীগঞ্জ (হবিগঞ্জ)। মিলিত হয়ে 'কালনী' নাম ধারণ করে।</li>
          </ul>
        </div>
        <div class="highlight-card">
          <h4>📌 সমুদ্রসীমা ও উপজাতি ফ্যাক্টস:</h4>
          <ul>
            <li><strong>টেরিটোরিয়াল সমুদ্রসীমা:</strong> ১২ নটিক্যাল মাইল।</li>
            <li><strong>একচেটিয়া অর্থনৈতিক অঞ্চল (EEZ):</strong> ২০০ নটিক্যাল মাইল।</li>
            <li><strong>ITLOS রায় (মায়ানমার):</strong> ১৪ মার্চ ২০১২ (জার্মানির হামবুর্গে)।</li>
            <li><strong>PCA রায় (ভারত):</strong> ৭ জুলাই ২০১৪ (নেদারল্যান্ডসের হেগে)।</li>
            <li><strong>উপজাতি:</strong> বৃহত্তম উপজাতি চাকমা (রাঙামাটি); মাতৃতান্ত্রিক উপজাতি গারো ও খাসিয়া; রাখাইন উপজাতির বাস পটুয়াখালী ও কক্সবাজারে।</li>
          </ul>
        </div>
      </div>
    `,
    slides: [
      {
        id: "mod_gk_16_s1_theory",
        type: "lecture",
        badgeIcon: "📖",
        badgeText: "মূল তত্ত্ব ও সারসংক্ষেপ",
        dayTag: "দিন ১৩ • নদ-নদী ও সমুদ্রসীমা",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "নদ-নদী, উপজাতি ও সমুদ্রসীমা",
        title: "📖 বাংলাদেশের নদ-নদী ও ভৌগোলিক পরিচিতি",
        subtitle: "আন্তর্জাতিক নদী, উৎপত্তিস্থল ও ঐতিহাসিক সমুদ্র বিজয়",
        highlights: [
          "মোট অভিন্ন/আন্তর্জাতিক নদী: ৫৭টি (৫৪টি ভারত থেকে বাংলাদেশে প্রবেশ করেছে, ৩টি মায়ানমার থেকে)।",
          "মায়ানমার থেকে আসা ৩ নদী: নাফ নদী, সাঙ্গু নদী ও মাতামুহুরী নদী।",
          "ব্রহ্মপুত্র নদীর গতি পরিবর্তন: ১৭৮৭ সালের আসামের প্রলয়ংকরী ভূমিকম্পে পুরাতন ব্রহ্মপুত্র গতি পরিবর্তন করে 'যমুনা' নাম ধারণ করে।",
          "হালদা নদী: বাংলাদেশের একমাত্র প্রাকৃতিক মৎস্য প্রজনন ক্ষেত্র এবং এশিয়ার বৃহত্তম রুই জাতীয় মাছের ডিম ছাড়ার নদী।",
          "ছিটমহল বিনিময়: ১ আগস্ট ২০১৫ সালে বাংলাদেশ ও ভারতের মধ্যে ১৬২টি ছিটমহল বিনিময় সম্পন্ন হয় (১১১টি বাংলাদেশে ও ৫১টি ভারতে)।"
        ],
        tips: "💡 মনে রাখার টেকনিক: 'নাফ, সাঙ্গু, মাতামুহুরী' — এই তিনটি নদীই কেবল মায়ানমার থেকে এসেছে।"
      },
      {
        id: "mod_gk_16_s2_rules",
        type: "lecture",
        badgeIcon: "📊",
        badgeText: "ভৌগোলিক ফ্যাক্টস চার্ট",
        dayTag: "দিন ১৩ • ভৌগোলিক চার্ট",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "নদ-নদী, উপজাতি ও সমুদ্রসীমা",
        title: "📊 নদ-নদী, উপজাতি ও সমুদ্রসীমা মেগা ফ্যাক্টস",
        subtitle: "ভর্তি পরীক্ষায় বারবার আসা তথ্য সংকলন",
        factsChart: [
          { label: "পদ্মা ও যমুনার মিলনস্থল", value: "গোয়ালন্দ (রাজবাড়ী জেলা)" },
          { label: "পদ্মা ও মেঘনার মিলনস্থল", value: "চাঁদপুর (মেঘনা নামে বঙ্গোপসাগরে পতিত)" },
          { label: "একচেটিয়া অর্থনৈতিক অঞ্চল (EEZ)", value: "২০০ নটিক্যাল মাইল (১ নটিক্যাল মাইল = ১.৮৫২ কিমি)" },
          { label: "রাজনৈতিক সমুদ্রসীমা", value: "১২ নটিক্যাল মাইল" },
          { label: "বাংলাদেশের বৃহত্তম উপজাতি", value: "চাকমা (বাসস্থান: রাঙামাটি ও খাগড়াছড়ি)" },
          { label: "মাতৃতান্ত্রিক উপজাতি", value: "গারো ও খাসিয়া (সম্পত্তির উত্তরাধিকারী কনিষ্ঠ কন্যা)" }
        ],
        tips: "💡 চাকমাদের প্রধান ধর্মীয় উৎসব 'বিজু' (বাংলা নববর্ষ উপলক্ষে ৩ দিনব্যাপী পালিত)।"
      },
      {
        id: "mod_gk_16_s3_traps",
        type: "lecture",
        badgeIcon: "⚠️",
        badgeText: "ভর্তি পরীক্ষার ফাঁদ ও সতর্কতা",
        dayTag: "দিন ১৩ • ট্র্যাপ সমাধান",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "নদ-নদী, উপজাতি ও সমুদ্রসীমা",
        title: "⚡ নদ-নদী ও উপজাতি: শীর্ষ ভর্তি ফাঁদ",
        subtitle: "ভুল উত্তর এড়াতে এই পার্থক্যগুলো মুখস্থ রাখো",
        traps: [
          "ফাঁদ ১: পদ্মা ও মেঘনা মিলিত হয়ে কিন্তু 'মেঘনা' নামেই সমুদ্রে যায়, পদ্মা নামে নয়!",
          "ফাঁদ ২: নাফ নদী বাংলাদেশ ও মায়ানমারকে বিভক্তকারী সীমান্ত নদী, যার দৈর্ঘ্য ৫৬ কিলোমিটার।",
          "ফাঁদ ৩: গারোদের ঐতিহ্যবাহী প্রধান উৎসব হলো 'ওয়ানগালা' (সূর্য দেবতা সালজং-এর প্রতি কৃতজ্ঞতা), আর মারমাদের উৎসব 'সাংগ্রাই'।"
        ],
        tips: "💡 ১ নটিক্যাল মাইল = ১.১৫ মাইল = ১.৮৫২ কিলোমিটার (ঢাবি ভর্তি পরীক্ষায় কনভারশন আসে)।"
      },
      {
        id: "mod_gk_16_s4_du_trends",
        type: "lecture",
        badgeIcon: "🏛️",
        badgeText: "ঢাবি বিগত বছরের প্রশ্ন ট্রেন্ড",
        dayTag: "দিন ১৩ • ঢাবি স্পেশাল",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "নদ-নদী, উপজাতি ও সমুদ্রসীমা",
        title: "🏛️ বিগত ২০ বছরের মোস্ট রিপিটেড নদী ও উপজাতি প্রশ্ন",
        subtitle: "ঢাবি পরীক্ষায় বারবার আসা নিশ্চিত নম্বর",
        highlights: [
          "পদ্মা নদী যমুনার সাথে কোথায় মিলিত হয়েছে? — গোয়ালন্দে (ঢাবিতে ৫ বার এসেছে)।",
          "বাংলাদেশের একচেটিয়া অর্থনৈতিক অঞ্চল (EEZ) কত নটিক্যাল মাইল? — ২০০ নটিক্যাল মাইল।",
          "গারো উপজাতি সমাজের প্রধান বৈশিষ্ট্য কী? — মাতৃতান্ত্রিক পরিবার ব্যবস্থা।",
          "হালদা নদী কেন বিখ্যাত? — প্রাকৃতিক মৎস্য প্রজনন ক্ষেত্রের জন্য।",
          "বাংলাদেশ-ভারত ছিটমহল চুক্তি কবে কার্যকর হয়? — ১ আগস্ট ২০১৫।"
        ],
        tips: "⭐ আন্তর্জাতিক সমুদ্র আইন আদালত (ITLOS)-এর সদর দপ্তর জার্মানির হামবুর্গ শহরে অবস্থিত।"
      },
      {
        id: "mod_gk_16_q1",
        type: "mcq",
        year: "DU B Unit Repeated",
        unit: "DU স্পেশাল",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "নদ-নদী, উপজাতি ও সমুদ্রসীমা",
        dayTag: "নদ-নদী ও সমুদ্রসীমা • প্র্যাকটিস ১/৩",
        question: "পদ্মা এবং যমুনা নদী দুটি কোন স্থানে পরস্পরের সাথে মিলিত হয়েছে?",
        options: ["চাঁদপুর", "গোয়ালন্দ", "ভৈরব বাজার", "বাহাদুরাবাদ"],
        answer: 1,
        explanation: "পদ্মা ও যমুনা নদী রাজবাড়ী জেলার গোয়ালন্দে মিলিত হয়েছে এবং সেখান থেকে তাদের সম্মিলিত প্রবাহ 'পদ্মা' নাম নিয়ে চাঁদপুরে মেঘনার সাথে মিলিত হয়েছে।",
        confusion: "চাঁদপুরে পদ্মা ও মেঘনা নদী মিলিত হয়েছে, গোয়ালন্দে পদ্মা ও যমুনা।"
      },
      {
        id: "mod_gk_16_q2",
        type: "mcq",
        year: "GK Master Drill",
        unit: "DU স্পেশাল",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "নদ-নদী, উপজাতি ও সমুদ্রসীমা",
        dayTag: "নদ-নদী ও সমুদ্রসীমা • প্র্যাকটিস ২/৩",
        question: "আন্তর্জাতিক আইন অনুযায়ী একটি উপকূলীয় রাষ্ট্রের 'একচেটিয়া অর্থনৈতিক অঞ্চল' (EEZ) উপকূলরেখা থেকে কত দূরত্ব পর্যন্ত বিস্তৃত?",
        options: ["১২ নটিক্যাল মাইল", "২৪ নটিক্যাল মাইল", "২০০ নটিক্যাল মাইল", "৩৫০ নটিক্যাল মাইল"],
        answer: 2,
        explanation: "জাতিসংঘ সমুদ্র আইন কনভেনশন (UNCLOS) অনুযায়ী একটি উপকূলীয় দেশের বেসলাইন থেকে ২০০ নটিক্যাল মাইল পর্যন্ত অঞ্চলকে Exclusive Economic Zone (EEZ) বলে।",
        confusion: "১২ নটিক্যাল মাইল হলো সার্বভৌম টেরিটোরিয়াল সমুদ্রসীমা।"
      },
      {
        id: "mod_gk_16_q3",
        type: "mcq",
        year: "DU Admission Master",
        unit: "DU স্পেশাল",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "নদ-নদী, উপজাতি ও সমুদ্রসীমা",
        dayTag: "নদ-নদী ও সমুদ্রসীমা • প্র্যাকটিস ৩/৩",
        question: "বাংলাদেশের কোন নৃগোষ্ঠী বা উপজাতির পারিবারিক ব্যবস্থা মাতৃতান্ত্রিক?",
        options: ["চাকমা", "মারমা", "গারো", "সাঁওতাল"],
        answer: 2,
        explanation: "বাংলাদেশের গারো এবং খাসিয়া নৃগোষ্ঠীর পরিবার ব্যবস্থা মাতৃতান্ত্রিক। পরিবারে মাতার মাধ্যমেই বংশপরিচয় ও সম্পত্তির মালিকানা নির্ধারিত হয়।",
        confusion: "চাকমা, মারমা ও সাঁওতাল পরিবার পিতৃতান্ত্রিক।"
      }
    ]
  },
  {
    id: "mod_gk_17",
    bookId: "book_gk",
    day: 17,
    title: "বিশ্ব ইতিহাস, প্রধান বিপ্লবসমূহ (ফরাসি, রুশ, শিল্প) ও বিশ্বযুদ্ধ সমগ্র",
    subtitle: "ফরাসি বিপ্লব ১৭৮৯, শিল্প বিপ্লব, ১ম ও ২য় বিশ্বযুদ্ধ এবং কোল্ড ওয়ার",
    icon: "⚔️",
    tag: "DU GK Master",
    content: `
      <div class="library-content-block">
        <h3>বিশ্ব ইতিহাস, যুগান্তকারী বিপ্লব ও বিশ্বযুদ্ধ</h3>
        <p>আধুনিক পৃথিবীর মানচিত্র ও ভূরাজনীতি গড়ে উঠেছে প্রধান প্রধান বিপ্লব এবং দুটি ধ্বংসাত্মক বিশ্বযুদ্ধের মাধ্যমে।</p>
        <div class="highlight-card">
          <h4>📌 প্রধান বিপ্লবসমূহ:</h4>
          <ul>
            <li><strong>শিল্প বিপ্লব (Industrial Revolution):</strong> অষ্টাদশ শতাব্দীর দ্বিতীয়ার্ধে ইংল্যান্ডে বাষ্পীয় ইঞ্জিন আবিষ্কার ও বস্ত্রশিল্পের যান্ত্রিকায়নের মাধ্যমে সূচনা।</li>
            <li><strong>আমেরিকান স্বাধীনতা যুদ্ধ:</strong> ৪ জুলাই ১৭৭৬ সালে স্বাধীনতার ঘোষণাপত্র (টমাস জেফারসন রচিত) স্বাক্ষরিত হয়। ১৭৮৩ সালে প্যারিস চুক্তির মাধ্যমে ইংল্যান্ড স্বীকৃতি দেয়।</li>
            <li><strong>ফরাসি বিপ্লব:</strong> ১৪ জুলাই ১৭৮৯ সালে কুখ্যাত বাস্তিল দুর্গের পতনের মাধ্যমে সূচনা। স্লোগান ছিল: 'Liberty, Equality, Fraternity' (স্বাধীনতা, সাম্য, ভ্রাতৃত্ব)।</li>
            <li><strong>রুশ বিপ্লব (বলশেভিক বিপ্লব):</strong> নভেম্বর ১৯১৭ (অক্টোবর বিপ্লব), ভি আই লেনিনের নেতৃত্বে জার দ্বিতীয় নিকোলাসকে উৎখাত করে সমাজতান্ত্রিক রাষ্ট্র প্রতিষ্ঠা।</li>
          </ul>
        </div>
        <div class="highlight-card">
          <h4>📌 ১ম ও ২য় বিশ্বযুদ্ধ:</h4>
          <ul>
            <li><strong>১ম বিশ্বযুদ্ধ (১৯১৪-১৯১৮):</strong> অস্ট্রিয়ার যুবরাজ আর্চডিউক ফার্দিনান্দ হত্যার মাধ্যমে সূচনা। সমাপ্তি ঘটে ১৯১৯ সালের ভার্সাই চুক্তির মাধ্যমে।</li>
            <li><strong>২য় বিশ্বযুদ্ধ (১৯৩৯-১৯৪৫):</strong> ১ সেপ্টেম্বর ১৯৩৯ সালে জার্মানি পোল্যান্ড আক্রমণ করলে সূচনা। মার্কিন যুক্তরাষ্ট্র ১৯৪৫ সালের ৬ আগস্ট হিরোশিমায় ('Little Boy') এবং ৯ আগস্ট নাগাসাকিতে ('Fat Man') পারমাণবিক বোমা নিক্ষেপ করে।</li>
          </ul>
        </div>
      </div>
    `,
    slides: [
      {
        id: "mod_gk_17_s1_theory",
        type: "lecture",
        badgeIcon: "📖",
        badgeText: "মূল তত্ত্ব ও সারসংক্ষেপ",
        dayTag: "দিন ১৭ • বিশ্ব ইতিহাস ও বিপ্লব",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "প্রধান বিপ্লবসমূহ ও বিশ্বযুদ্ধ",
        title: "📖 বিশ্ব ইতিহাস: প্রধান বিপ্লব ও বিশ্বযুদ্ধের ইতিহাস",
        subtitle: "ফরাসি বিপ্লব, শিল্প বিপ্লব ও আধুনিক বিশ্ব ব্যবস্থা গঠন",
        highlights: [
          "ফরাসি বিপ্লব (১৭৮৯): সামন্ততন্ত্রের পতন ঘটায় এবং জাতীয়তাবাদ ও গণতন্ত্রের জন্ম দেয়; ১৪ জুলাই বাস্তিল দুর্গ পতন দিবস ফ্রান্সের জাতীয় দিবস।",
          "শিল্প বিপ্লব: যন্ত্র ও কারখানার প্রসার ঘটায়; জেমস ওয়াটের বাষ্পীয় ইঞ্জিন এই বিপ্লবের চালিকাশক্তি ছিল।",
          "১ম বিশ্বযুদ্ধ (১৯১৪-১৮): মিত্রশক্তি (ব্রিটেন, ফ্রান্স, রাশিয়া, পরে যুক্ত হয় আমেরিকা) বনাম অক্ষশক্তি (জার্মানি, অস্ট্রিয়া-হাঙ্গেরি, তুরস্ক)।",
          "লীগ অব নেশনস (১৯২০): ১ম বিশ্বযুদ্ধের পর বিশ্বশান্তির জন্য উড্রো উইলসনের ১৪ দফার ভিত্তিতে গঠিত হয় (সদর দপ্তর জেনেভা)।",
          "২য় বিশ্বযুদ্ধ (১৯৩৯-৪৫): ফ্যাসিবাদের পতন ঘটায় এবং জাতিসংঘ (UN) গঠনের প্রেক্ষাপট তৈরি করে।"
        ],
        tips: "💡 ফরাসি বিপ্লবের প্রধান দার্শনিক ছিলেন জঁ-জাক রুশো, ভলতেয়ার ও মন্টেস্কু।"
      },
      {
        id: "mod_gk_17_s2_rules",
        type: "lecture",
        badgeIcon: "📊",
        badgeText: "ঐতিহাসিক ফ্যাক্টস চার্ট",
        dayTag: "দিন ১৭ • ঐতিহাসিক চার্ট",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "প্রধান বিপ্লবসমূহ ও বিশ্বযুদ্ধ",
        title: "📊 বিশ্ব বিপ্লব ও বিশ্বযুদ্ধ টাইমলাইন ফ্যাক্টস",
        subtitle: "ভর্তি পরীক্ষায় আসা সাল ও ঘটনার তালিকা",
        factsChart: [
          { label: "বাস্তিল দুর্গের পতন (ফরাসি বিপ্লব)", value: "১৪ জুলাই ১৭৮৯" },
          { label: "রুশ বলশেভিক বিপ্লব", value: "১৯১৭ সাল (নেতা: ভ্লাদিমির লেনিন)" },
          { label: "১ম বিশ্বযুদ্ধের সূচনা ও সমাপ্তি", value: "২৮ জুলাই ১৯১৪ - ১১ নভেম্বর ১৯১৮" },
          { label: "হিটলারের পোল্যান্ড আক্রমণ (২য় বিশ্বযুদ্ধ)", value: "১ সেপ্টেম্বর ১৯৩৯" },
          { label: "পার্ল হারবার আক্রমণ (যুক্তরাষ্ট্রের যুদ্ধ প্রবেশ)", value: "৭ ডিসেম্বর ১৯৪১ (জাপান দ্বারা)" },
          { label: "হিরোশিমা ও নাগাসাকিতে বোমাবর্ষণ", value: "৬ ও ৯ আগস্ট ১৯৪৫ ('Little Boy' ও 'Fat Man')" }
        ],
        tips: "💡 জাপানের আত্মসমর্পণের মধ্য দিয়ে ২ সেপ্টেম্বর ১৯৪৫ সালে আনুষ্ঠানিকভাবে ২য় বিশ্বযুদ্ধ সমাপ্ত হয়।"
      },
      {
        id: "mod_gk_17_s3_traps",
        type: "lecture",
        badgeIcon: "⚠️",
        badgeText: "ভর্তি পরীক্ষার ফাঁদ ও সতর্কতা",
        dayTag: "দিন ১৭ • ট্র্যাপ সমাধান",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "প্রধান বিপ্লবসমূহ ও বিশ্বযুদ্ধ",
        title: "⚡ বিশ্ব ইতিহাস: শীর্ষ ভর্তি ফাঁদ",
        subtitle: "যেসব তথ্যে ভুল হওয়ার ঝুঁকি সবচেয়ে বেশি",
        traps: [
          "ফাঁদ ১: হিরোশিমায় ফেলা বোমার নাম 'Little Boy' (ইউরেনিয়াম ভিত্তিক), আর নাগাসাকিতে ফেলা বোমার নাম 'Fat Man' (প্লুটোনিয়াম ভিত্তিক)। উল্টাপাল্টা করা যাবে না!",
          "ফাঁদ ২: ওয়াটারলু যুদ্ধ (১৮১৫) বেলজিয়ামে সংঘটিত হয়, যেখানে ফরাসি সম্রাট নেপোলিয়ন বোনাপার্ট ডিউক অব ওয়েলিংটনের কাছে চূড়ান্তভাবে পরাজিত হন।",
          "ফাঁদ ৩: ভার্সাই চুক্তি স্বাক্ষরিত হয়েছিল ১৯১৯ সালে ফ্রান্সের ভার্সাই রাজপ্রাসাদে, যা ১ম বিশ্বযুদ্ধের আনুষ্ঠানিক সমাপ্তি টানে।"
        ],
        tips: "💡 নেপোলিয়নকে পরাজিত করার পর সেন্ট হেলেনা দ্বীপে নির্বাসন দেওয়া হয়েছিল।"
      },
      {
        id: "mod_gk_17_s4_du_trends",
        type: "lecture",
        badgeIcon: "🏛️",
        badgeText: "ঢাবি বিগত বছরের প্রশ্ন ট্রেন্ড",
        dayTag: "দিন ১৭ • ঢাবি স্পেশাল",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "প্রধান বিপ্লবসমূহ ও বিশ্বযুদ্ধ",
        title: "🏛️ বিগত ২০ বছরের মোস্ট রিপিটেড বিশ্ব ইতিহাস প্রশ্ন",
        subtitle: "ঢাবি পরীক্ষায় বারবার আসা সেরা প্রশ্ন তালিকা",
        highlights: [
          "বাস্তিল দুর্গের পতন ঘটেছিল কবে? — ১৪ জুলাই ১৭৮৯ (ঢাবিতে ৪ বার এসেছে)।",
          "ফরাসি বিপ্লবের মূল স্লোগান কী ছিল? — স্বাধীনতা, সাম্য, ভ্রাতৃত্ব (Liberty, Equality, Fraternity)।",
          "হিরোশিমায় পারমাণবিক বোমা নিক্ষেপ করা হয়েছিল কবে? — ৬ আগস্ট ১৯৪৫।",
          "ওয়াটারলুর যুদ্ধ কত সালে সংঘটিত হয়? — ১৮১৫ সালে।",
          "সোভিয়েত ইউনিয়ন আনুষ্ঠানিকভাবে বিলুপ্ত হয় কবে? — ২৬ ডিসেম্বর ১৯৯১।"
        ],
        tips: "⭐ মার্কিন স্বাধীনতার ঘোষণাপত্র রচিত হয়েছিল ৪ জুলাই ১৭৭৬ সালে পেনসিলভানিয়ার ফিলাডেলফিয়ায়।"
      },
      {
        id: "mod_gk_17_q1",
        type: "mcq",
        year: "DU B Unit Repeated",
        unit: "DU স্পেশাল",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "প্রধান বিপ্লবসমূহ ও বিশ্বযুদ্ধ",
        dayTag: "বিশ্ব ইতিহাস ও বিপ্লব • প্র্যাকটিস ১/৩",
        question: "ঐতিহাসিক ফরাসি বিপ্লবের সূচনা ঘটেছিল কোন ঘটনাটির মধ্য দিয়ে?",
        options: [
          "সম্রাট ষোড়শ লুইয়ের ফাঁসি",
          "বাস্তিল দুর্গের পতন (Storming of the Bastille)",
          "ওয়াটারলুর যুদ্ধে নেপোলিয়নের পরাজয়",
          "টেনিস কোর্ট শপথ গ্রহণ"
        ],
        answer: 1,
        explanation: "১৭৮৯ সালের ১৪ জুলাই প্যারিসের জনগণ স্বৈরাচারী রাজতন্ত্রের প্রতীক কুখ্যাত বাস্তিল কারাগার দুর্গ আক্রমণ ও ধ্বংস করে, যা ফরাসি বিপ্লবের আনুষ্ঠানিক সূচনা চিহ্নিত করে।",
        confusion: "ষোড়শ লুইয়ের মৃত্যুদণ্ড হয়েছিল বিপ্লবের কয়েক বছর পর (১৭৯৩ সালে)।"
      },
      {
        id: "mod_gk_17_q2",
        type: "mcq",
        year: "GK Master Drill",
        unit: "DU স্পেশাল",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "প্রধান বিপ্লবসমূহ ও বিশ্বযুদ্ধ",
        dayTag: "বিশ্ব ইতিহাস ও বিপ্লব • প্র্যাকটিস ২/৩",
        question: "দ্বিতীয় বিশ্বযুদ্ধে জাপানের হিরোশিমা শহরে মার্কিন বিমানবাহিনী কর্তৃক নিক্ষিপ্ত প্রথম পারমাণবিক বোমার সাংকেতিক নাম কী ছিল?",
        options: ["Fat Man", "Little Boy", "Thin Man", "Trinity"],
        answer: 1,
        explanation: "৬ আগস্ট ১৯৪৫ সালে মার্কিন বোমারু বিমান 'এনোলা গে' হিরোশিমায় 'Little Boy' নামের পারমাণবিক বোমাটি ফেলে। ৯ আগস্ট নাগাসাকিতে ফেলা বোমার নাম ছিল 'Fat Man'।",
        confusion: "'Fat Man' ফেলা হয়েছিল নাগাসাকিতে, হিরোশিমায় নয়।"
      },
      {
        id: "mod_gk_17_q3",
        type: "mcq",
        year: "DU Admission Master",
        unit: "DU স্পেশাল",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "প্রধান বিপ্লবসমূহ ও বিশ্বযুদ্ধ",
        dayTag: "বিশ্ব ইতিহাস ও বিপ্লব • প্র্যাকটিস ৩/৩",
        question: "ফরাসি সম্রাট নেপোলিয়ন বোনাপার্ট ১৮১৫ সালে জীবনের শেষ ঐতিহাসিক যুদ্ধে কোথায় চূড়ান্তভাবে পরাজিত হন?",
        options: ["ট্রাফালগার", "ওয়াটারলু", "অস্টারলিৎজ", "লাইপজিগ"],
        answer: 1,
        explanation: "১৮১৫ সালের ১৮ জুন বেলজিয়ামের ওয়াটারলু প্রান্তরে ডিউক অব ওয়েলিংটনের নেতৃত্বাধীন মিত্রবাহিনীর কাছে নেপোলিয়ন চূড়ান্তভাবে পরাজিত হন।",
        confusion: "১৮০৫ সালের ট্রাফালগারের যুদ্ধ ছিল নৌযুদ্ধ; ওয়াটারলু ছিল নেপোলিয়নের শেষ যুদ্ধ।"
      }
    ]
  },
  {
    id: "mod_gk_18",
    bookId: "book_gk",
    day: 18,
    title: "নোবেল পুরস্কার সমগ্র, আন্তর্জাতিক চুক্তি ও পরিবেশ সম্মেলন (COP/Paris)",
    subtitle: "নোবেল বিজয়ী ও ক্যাটাগরি, কিয়েটো ও প্যারিস চুক্তি, রামসার সাইট ও গ্রিনপিস",
    icon: "🏅",
    tag: "DU GK Master",
    content: `
      <div class="library-content-block">
        <h3>নোবেল পুরস্কার, বৈশ্বিক চুক্তি ও পরিবেশ কূটনীতি</h3>
        <p>সুইডিশ বিজ্ঞানী আলফ্রেড নোবেলের (ডিনামাইট আবিষ্কারক) উইল অনুযায়ী ১৯০১ সাল থেকে নোবেল পুরস্কার প্রদান করা হচ্ছে। জলবায়ু পরিবর্তন রোধে বৈশ্বিক চুক্তি ও কনভেনশন বর্তমান আন্তর্জাতিক সম্পর্কের শীর্ষ আলোচ্য বিষয়।</p>
        <div class="highlight-card">
          <h4>📌 নোবেল পুরস্কার সম্পর্কিত মূল তথ্য:</h4>
          <ul>
            <li><strong>ক্ষেত্র:</strong> মোট ৬টি (পদার্থ, রসায়ন, চিকিৎসা, সাহিত্য, শান্তি এবং অর্থনীতি)।</li>
            <li><strong>প্রদানকারী স্থান:</strong> কেবল শান্তির নোবেল অসলো (নরওয়ে) থেকে এবং বাকি ৫টি স্টকহোম (সুইডেন) থেকে দেওয়া হয়। প্রতি বছর ১০ ডিসেম্বর (আলফ্রেড নোবেলের মৃত্যুবার্ষিকী) পুরস্কার তুলে দেওয়া হয়।</li>
            <li><strong>অর্থনীতিতে নোবেল:</strong> ১৯৬৮ সালে সুইডেনের কেন্দ্রীয় ব্যাংক প্রতিষ্ঠা করে এবং ১৯৬৯ সালে প্রথম দেওয়া হয় (মূল উইলে ছিল না)।</li>
            <li><strong>বিশেষ রেকর্ড:</strong> মেরি কুরি একমাত্র বিজ্ঞানী যিনি দুটি ভিন্ন বিজ্ঞানে (পদার্থ ১৯০৩ ও রসায়ন ১৯১১) নোবেল পান। মালালা ইউসুফজাই সর্বকনিষ্ঠ বিজয়ী (১৭ বছর, ২০১৪)। রেড ক্রস ৩ বার (১৯১৭, ১৯৪৪, ১৯৬৩) শান্তিতে নোবেল পেয়েছে।</li>
          </ul>
        </div>
        <div class="highlight-card">
          <h4>📌 পরিবেশ ও বৈশ্বিক চুক্তি:</h4>
          <ul>
            <li><strong>কিয়েটো প্রোটোকল (১৯৯৭):</strong> গ্রিনহাউস গ্যাস নির্গমন কমানোর প্রথম বাধ্যতামূলক আন্তর্জাতিক চুক্তি। কার্যকর ২০০৫।</li>
            <li><strong>প্যারিস জলবায়ু চুক্তি (২০১৫):</strong> COP-21 সম্মেলনে গৃহীত; বৈশ্বিক উষ্ণতা বৃদ্ধি প্রাক-শিল্প স্তরের চেয়ে ২°C এর নিচে এবং সম্ভব হলে ১.৫°C এ সীমাবদ্ধ রাখার অঙ্গীকার।</li>
            <li><strong>রামসার কনভেনশন (১৯৭১):</strong> ইরানের রামসারে স্বাক্ষরিত জলাভূমি সংরক্ষণ চুক্তি (সুন্দরবন ও টাঙ্গুয়ার হাওড় বাংলাদেশের রামসার সাইট)।</li>
          </ul>
        </div>
      </div>
    `,
    slides: [
      {
        id: "mod_gk_18_s1_theory",
        type: "lecture",
        badgeIcon: "📖",
        badgeText: "মূল তত্ত্ব ও সারসংক্ষেপ",
        dayTag: "দিন ১৮ • নোবেল ও পরিবেশ চুক্তি",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "নোবেল পুরস্কার ও পরিবেশ চুক্তি",
        title: "📖 নোবেল পুরস্কার ও আন্তর্জাতিক পরিবেশ কূটনীতি",
        subtitle: "আলফ্রেড নোবেলের উইল, বিজয়ী রেকর্ড ও বৈশ্বিক জলবায়ু সম্মেলন",
        highlights: [
          "নোবেল পুরস্কারের সূচনা: ১৯০১ সাল থেকে (আলফ্রেড নোবেলের মৃত্যু ১০ ডিসেম্বর ১৮৯৬)।",
          "পুরস্কার বিতরণের ভেন্যু: শান্তির নোবেল নরওয়ের অসলো থেকে; পদার্থ, রসায়ন, চিকিৎসা, সাহিত্য ও অর্থনীতি সুইডেনের স্টকহোম থেকে।",
          "অর্থনীতিতে নোবেল: ১৯৬৮ সালে ব্যাংক অব সুইডেনের ৩০০ বছর পূর্তিতে প্রবর্তিত, ১৯৬৯ সালে প্রথম প্রদান।",
          "জাতিসংঘ জলবায়ু সম্মেলন (COP): প্রতি বছর অনুষ্ঠিত হয় (Conference of the Parties); COP-21 (প্যারিস ২০১৫) সবচেয়ে যুগান্তকারী।",
          "গ্রিনপিস (Greenpeace): বিশ্বের শীর্ষ পরিবেশবাদী আন্দোলন সংস্থা (প্রতিষ্ঠা ১৯৭১, ভ্যাঙ্কুভার, কানাডা; সদর দপ্তর আমস্টারডাম, নেদারল্যান্ডস)।"
        ],
        tips: "💡 একমাত্র শান্তির নোবেল পুরস্কারটি নরওয়ের নোবেল কমিটি প্রদান করে, অন্য ৫টি সুইডিশ একাডেমি ও কমিটি প্রদান করে।"
      },
      {
        id: "mod_gk_18_s2_rules",
        type: "lecture",
        badgeIcon: "📊",
        badgeText: "ঐতিহাসিক ফ্যাক্টস চার্ট",
        dayTag: "দিন ১৮ • নোবেল ও পরিবেশ চার্ট",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "নোবেল পুরস্কার ও পরিবেশ চুক্তি",
        title: "📊 নোবেল পুরস্কার ও পরিবেশ কনভেনশন ফ্যাক্টস",
        subtitle: "ভর্তি পরীক্ষায় আসা শীর্ষ তথ্য ম্যাট্রিক্স",
        factsChart: [
          { label: "শান্তির নোবেল প্রদান করা হয়", value: "অসলো (নরওয়ে) থেকে" },
          { label: "অর্থনীতিতে নোবেল প্রথম দেওয়া হয়", value: "১৯৬৯ সালে (র‍্যাগনার ফ্রিশ ও জ্যান টিনবার্গেন)" },
          { label: "সর্বকনিষ্ঠ নোবেল বিজয়ী", value: "মালালা ইউসুফজাই (১৭ বছর বয়সে, ২০১৪ সালে শান্তিতে)" },
          { label: "সর্বাধিক ৩ বার নোবেল প্রাপ্ত সংস্থা", value: "আন্তর্জাতিক রেড ক্রস কমিটি (ICRC)" },
          { label: "প্যারিস জলবায়ু চুক্তি গৃহীত হয়", value: "১২ ডিসেম্বর ২০১৫ (COP-21 সম্মেলনে)" },
          { label: "বাংলাদেশের রামসার সাইট", value: "সুন্দরবন (১৯৯২) ও টাঙ্গুয়ার হাওড় (২০০০)" }
        ],
        tips: "💡 ড. মুহাম্মদ ইউনূস ও গ্রামীণ ব্যাংক যৌথভাবে ২০০৬ সালে শান্তিতে নোবেল পুরস্কার লাভ করেন।"
      },
      {
        id: "mod_gk_18_s3_traps",
        type: "lecture",
        badgeIcon: "⚠️",
        badgeText: "ভর্তি পরীক্ষার ফাঁদ ও সতর্কতা",
        dayTag: "দিন ১৮ • ট্র্যাপ সমাধান",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "নোবেল পুরস্কার ও পরিবেশ চুক্তি",
        title: "⚡ নোবেল ও পরিবেশ: শীর্ষ ভর্তি ফাঁদ",
        subtitle: "যেসব তথ্যে ভুল উত্তর দাগানোর ঝুঁকি বেশি",
        traps: [
          "ফাঁদ ১: নোবেল পুরস্কার মরণোত্তর দেওয়া হয় না (১৯৭৪ সালের নিয়ম অনুযায়ী)। তবে ঘোষণার পর মারা গেলে পুরস্কার বাতিল হয় না।",
          "ফাঁদ ২: গণিতে কোনো নোবেল পুরস্কার নেই! গণিতের সর্বোচ্চ সম্মাননা হলো 'ফিল্ডস মেডেল' (Fields Medal) ও 'অ্যাবেল প্রাইজ' (Abel Prize)।",
          "ফাঁদ ৩: কিয়োটো প্রোটোকল স্বাক্ষরিত হয় জাপানের কিয়োটো শহরে (১৯৯৭), কিন্তু কার্যকর হয় ১৬ ফেব্রুয়ারি ২০০৫।"
        ],
        tips: "💡 সাহিত্যে নোবেল প্রত্যাখ্যান করেছিলেন জঁ-পল সার্ত্র (১৯৬৪)।"
      },
      {
        id: "mod_gk_18_s4_du_trends",
        type: "lecture",
        badgeIcon: "🏛️",
        badgeText: "ঢাবি বিগত বছরের প্রশ্ন ট্রেন্ড",
        dayTag: "দিন ১৮ • ঢাবি স্পেশাল",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "নোবেল পুরস্কার ও পরিবেশ চুক্তি",
        title: "🏛️ বিগত ২০ বছরের মোস্ট রিপিটেড নোবেল ও পরিবেশ প্রশ্ন",
        subtitle: "ঢাবি পরীক্ষায় বারবার আসা সেরা প্রশ্ন তালিকা",
        highlights: [
          "শান্তিতে নোবেল পুরস্কার কোথা থেকে দেওয়া হয়? — অসলো, নরওয়ে (ঢাবিতে ৫ বার এসেছে)।",
          "ড. মুহাম্মদ ইউনূস কত সালে নোবেল পান? — ২০০৬ সালে (শান্তিতে)।",
          "প্যারিস জলবায়ু চুক্তি কোন সম্মেলনে স্বাক্ষরিত হয়? — COP-21 (২০১৫)।",
          "কোন বিষয়ে আলফ্রেড নোবেলের মূল উইলে পুরস্কার ছিল না? — অর্থনীতি।",
          "বিশ্ব পরিবেশ দিবস কবে? — ৫ জুন।"
        ],
        tips: "⭐ আন্তর্জাতিক ধরিত্রী দিবস পালিত হয় প্রতি বছর ২২ এপ্রিল।"
      },
      {
        id: "mod_gk_18_q1",
        type: "mcq",
        year: "DU B Unit Repeated",
        unit: "DU স্পেশাল",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "নোবেল পুরস্কার ও পরিবেশ চুক্তি",
        dayTag: "নোবেল ও পরিবেশ চুক্তি • প্র্যাকটিস ১/৩",
        question: "নোবেল পুরস্কারের ৬টি শাখার মধ্যে কেবল 'শান্তিতে নোবেল পুরস্কার' কোন শহর থেকে আনুষ্ঠানিকভাবে প্রদান করা হয়?",
        options: ["স্টকহোম (সুইডেন)", "অসলো (নরওয়ে)", "জেনেভা (সুইজারল্যান্ড)", "কোপেনহেগেন (ডেনমার্ক)"],
        answer: 1,
        explanation: "আলফ্রেড নোবেলের উইল অনুসারে কেবল শান্তির নোবেল পুরস্কারটি নরওয়ের রাজধানী অসলো থেকে নরওয়েজিয়ান নোবেল কমিটি প্রদান করে। বাকি পাঁচটি সুইডেনের স্টকহোম থেকে দেওয়া হয়।",
        confusion: "অন্য পাঁচটি শাখা সুইডেনের স্টকহোম থেকে দেওয়া হয়, তাই অনেকে অসলো ও স্টকহোম গুলিয়ে ফেলে।"
      },
      {
        id: "mod_gk_18_q2",
        type: "mcq",
        year: "GK Master Drill",
        unit: "DU স্পেশাল",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "নোবেল পুরস্কার ও পরিবেশ চুক্তি",
        dayTag: "নোবেল ও পরিবেশ চুক্তি • প্র্যাকটিস ২/৩",
        question: "২০১৫ সালের ঐতিহাসিক প্যারিস জলবায়ু চুক্তির (Paris Agreement) মূল বৈশ্বিক লক্ষ্যমাত্রা কী ছিল?",
        options: [
          "২০৩০ সালের মধ্যে কয়লাভিত্তিক বিদ্যুৎকেন্দ্র বন্ধ করা",
          "বৈশ্বিক গড় তাপমাত্রা বৃদ্ধি প্রাক-শিল্প স্তরের তুলনায় ২°C এর নিচে রাখা এবং ১.৫°C এ সীমাবদ্ধ রাখার প্রচেষ্টা চালানো",
          "পারমাণবিক অস্ত্রের উৎপাদন সম্পূর্ণ নিষিদ্ধ করা",
          "আন্তর্জাতিক নদীর পানির ওপর বৈশ্বিক অভিন্ন কর আরোপ করা"
        ],
        answer: 1,
        explanation: "প্যারিস জলবায়ু চুক্তির মূল উদ্দেশ্য ছিল বৈশ্বিক গড় উষ্ণতা বৃদ্ধি ২ ডিগ্রি সেলসিয়াসের নিচে রাখা এবং তাপমাত্রা বৃদ্ধি ১.৫ ডিগ্রি সেলসিয়াসের মধ্যে সীমাবদ্ধ রাখার জন্য জোরদার পদক্ষেপ গ্রহণ করা।",
        confusion: "কয়লা নিষিদ্ধকরণ নয়, বরং সামগ্রিক তাপমাত্রা বৃদ্ধি নিয়ন্ত্রণই এর প্রধান লক্ষ্য।"
      },
      {
        id: "mod_gk_18_q3",
        type: "mcq",
        year: "DU Admission Master",
        unit: "DU স্পেশাল",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "নোবেল পুরস্কার ও পরিবেশ চুক্তি",
        dayTag: "নোবেল ও পরিবেশ চুক্তি • প্র্যাকটিস ৩/৩",
        question: "একমাত্র বিজ্ঞানী হিসেবে যিনি পদার্থবিজ্ঞান এবং রসায়ন—দুটি ভিন্ন বিজ্ঞানে পৃথকভাবে নোবেল পুরস্কার অর্জন করেছেন, তিনি কে?",
        options: ["আলবার্ট আইনস্টাইন", "মেরি কুরি", "লিনাস পলিং", "আর্নেস্ট রাদারফোর্ড"],
        answer: 1,
        explanation: "বিজ্ঞানী মাদাম মেরি কুরি ১৯০৩ সালে পদার্থবিজ্ঞানে (তেজস্ক্রিয়তা আবিষ্কারে) এবং ১৯১১ সালে রসায়নে (রেডিয়াম ও পোলোনিয়াম আবিষ্কারে) নোবেল পুরস্কার লাভ করেন।",
        confusion: "লিনাস পলিংও দুটি নোবেল পেয়েছেন, তবে একটি রসায়নে ও অপরটি শান্তিতে (দুটো ভিন্ন বিজ্ঞানে নয়)।"
      }
    ]
  },
  {
    id: "mod_gk_19",
    bookId: "book_gk",
    day: 19,
    title: "বিশ্বের রাজধানী, মুদ্রা, পার্লামেন্ট ও ভৌগোলিক উপনাম সমগ্র",
    subtitle: "ঢাবি ভর্তি পরীক্ষায় সর্বাধিক আসা মুদ্রা, রাজধানী, সংসদ ও ভৌগোলিক ছদ্মনাম",
    icon: "🌐",
    tag: "DU GK Master",
    content: `
      <div class="library-content-block">
        <h3>বিশ্বের রাজধানী, মুদ্রা, পার্লামেন্ট ও ভৌগোলিক উপনাম</h3>
        <p>সাধারণ জ্ঞান অংশে দেশ, রাজধানী, মুদ্রা ও আইনসভার নাম থেকে প্রতি বছর অন্তত ৩-৪টি প্রশ্ন আসে।</p>
        <div class="highlight-card">
          <h4>📌 শীর্ষ কনফিউজিং রাজধানীসমূহ:</h4>
          <ul>
            <li><strong>অস্ট্রেলিয়া:</strong> ক্যানবেরা (সিডনি বা মেলবোর্ন নয়!)</li>
            <li><strong>কানাডা:</strong> অটোয়া (টরন্টো বা মন্ট্রিল নয়!)</li>
            <li><strong>সুইজারল্যান্ড:</strong> বার্ন (জুরিখ বা জেনেভা নয়!)</li>
            <li><strong>তুরস্ক:</strong> আঙ্কারা (ইস্তাম্বুল নয়!)</li>
            <li><strong>মিয়ানমার:</strong> নাইপিদো (ইয়াঙ্গুন নয়!)</li>
            <li><strong>কাজাখস্তান:</strong> আস্তানা (পূর্বে নুরসুলতান ছিল)</li>
            <li><strong>ব্রাজিল:</strong> ব্রাসিলিয়া (রিও ডি জেনিরো বা সাও পাওলো নয়!)</li>
          </ul>
        </div>
        <div class="highlight-card">
          <h4>📌 শীর্ষ পার্লামেন্ট ও ভৌগোলিক উপনাম:</h4>
          <ul>
            <li><strong>নেসেট (Knesset):</strong> ইসরায়েল | <strong>ডায়েট (Diet):</strong> জাপান | <strong>ডুমা (Duma):</strong> রাশিয়া | <strong>শূরা (Shura):</strong> সৌদি আরব ও কাতার | <strong>কংগ্রেস (Congress):</strong> যুক্তরাষ্ট্র | <strong>বুন্দেসট্যাগ:</strong> জার্মানি।</li>
            <li><strong>ভৌগোলিক উপনাম:</strong> নিশীথ সূর্যের দেশ = নরওয়ে; ভূমিকম্পের দেশ = জাপান; হাজার হ্রদের দেশ = ফিনল্যান্ড; সাদা হাতির দেশ = থাইল্যান্ড; পঞ্চনদের দেশ = পাঞ্জাব; প্রাচ্যের ভেনিস = ব্যাংকক / বরিশাল।</li>
          </ul>
        </div>
      </div>
    `,
    slides: [
      {
        id: "mod_gk_19_s1_theory",
        type: "lecture",
        badgeIcon: "📖",
        badgeText: "মূল তত্ত্ব ও সারসংক্ষেপ",
        dayTag: "দিন ১৯ • রাজধানী, মুদ্রা ও পার্লামেন্ট",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "রাজধানী, মুদ্রা ও পার্লামেন্ট",
        title: "📖 বিশ্বের রাজধানী, মুদ্রা ও আইনসভা এনসাইক্লোপিডিয়া",
        subtitle: "ভর্তি পরীক্ষার জন্য সর্বাধিক রিপিটেড বৈশ্বিক ডেটাসেট",
        highlights: [
          "রাজধানী সিলেকশন হ্যাক: যেসব দেশের সবচেয়ে বড় শহরটি রাজধানী নয়, ঢাবিতে সেগুলোই ৯০% ক্ষেত্রে প্রশ্ন হিসেবে আসে (যেমন: অস্ট্রেলিয়া-ক্যানবেরা, কানাডা-অটোয়া)।",
          "ইউরো জোন: ইউরোপীয় ইউনিয়নের ২৭টি দেশের মধ্যে ২০টি দেশ অভিন্ন মুদ্রা 'ইউরো' ব্যবহার করে (সর্বশেষ ২০তম দেশ ক্রোয়েশিয়া, ২০২৩)।",
          "দিনার ব্যবহারকারী দেশ: কুয়েত, জর্ডান, বাহরাইন, ইরাক (বিশ্বের সবচেয়ে মূল্যবান মুদ্রা কুয়েতি দিনার)।",
          "রিয়াল ব্যবহারকারী দেশ: সৌদি আরব, ইরান, কাতার, ওমান।",
          "আইনসভার নাম: ইসরায়েলের আইনসভা 'Knesset', জাপানের 'Diet', রাশিয়ার নিম্নকক্ষ 'Duma' ঢাবিতে সর্বাধিক এসেছে।"
        ],
        tips: "💡 যেসব দেশের মুদ্রার নাম স্বতন্ত্র (যেমন: থাইল্যান্ডের 'বাথ', ভিয়েতনামের 'দং', মালয়েশিয়ার 'রিংগিত', দক্ষিণ আফ্রিকার 'র‍্যান্ড') সেগুলো বেশি গুরুত্বপূর্ণ।"
      },
      {
        id: "mod_gk_19_s2_rules",
        type: "lecture",
        badgeIcon: "📊",
        badgeText: "ঐতিহাসিক ফ্যাক্টস চার্ট",
        dayTag: "দিন ১৯ • গ্লোবাল ফ্যাক্টস চার্ট",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "রাজধানী, মুদ্রা ও পার্লামেন্ট",
        title: "📊 বিশ্বের শীর্ষ কনফিউজিং রাজধানী ও পার্লামেন্ট চার্ট",
        subtitle: "ভর্তি পরীক্ষায় বারবার আসা তথ্য সংকলন",
        factsChart: [
          { label: "ইসরায়েলের আইনসভা", value: "নেসেট (Knesset)" },
          { label: "জাপানের আইনসভা ও মুদ্রা", value: "ডায়েট (Diet) ও ইয়েন (Yen)" },
          { label: "অস্ট্রেলিয়ার রাজধানী", value: "ক্যানবেরা (মুদ্রা: অস্ট্রেলিয়ান ডলার)" },
          { label: "কানাডার রাজধানী", value: "অটোয়া (মুদ্রা: কানাডিয়ান ডলার)" },
          { label: "হাজার হ্রদের দেশ", value: "ফিনল্যান্ড (রাজধানী: হেলসিঙ্কি)" },
          { label: "নিশীথ সূর্যের দেশ", value: "নরওয়ে (রাজধানী: অসলো)" }
        ],
        tips: "💡 সুইজারল্যান্ডের রাজধানী কিন্তু জুরিখ বা জেনেভা নয়, এর প্রকৃত রাজধানী বার্ন (Bern)।"
      },
      {
        id: "mod_gk_19_s3_traps",
        type: "lecture",
        badgeIcon: "⚠️",
        badgeText: "ভর্তি পরীক্ষার ফাঁদ ও সতর্কতা",
        dayTag: "দিন ১৯ • ট্র্যাপ সমাধান",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "রাজধানী, মুদ্রা ও পার্লামেন্ট",
        title: "⚡ রাজধানী ও মুদ্রা: শীর্ষ ভর্তি ফাঁদ",
        subtitle: "যেসব অপশনে শিক্ষার্থীরা ভুল দাগিয়ে আসে",
        traps: [
          "ফাঁদ ১: তুরস্কের রাজধানী ইস্তাম্বুল নয়, আঙ্কারা! ইস্তাম্বুল শুধু দেশটির বৃহত্তম শহর।",
          "ফাঁদ ২: সংযুক্ত আরব আমিরাতের রাজধানী দুবাই নয়, আবুধাবি! (মুদ্রা: দিরহাম)।",
          "ফাঁদ ৩: চীনের মুদ্রার প্রাতিষ্ঠানিক নাম 'রেনমিনবি' (RMB), যার একক হলো 'ইউয়ান'।"
        ],
        tips: "💡 অস্ট্রেলিয়ার রাজধানী মনে রাখার ট্রিকস: 'অস্ট্রেলিয়ার ক্যাঙারু ক্যানবেরায় থাকে'।"
      },
      {
        id: "mod_gk_19_s4_du_trends",
        type: "lecture",
        badgeIcon: "🏛️",
        badgeText: "ঢাবি বিগত বছরের প্রশ্ন ট্রেন্ড",
        dayTag: "দিন ১৯ • ঢাবি স্পেশাল",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "রাজধানী, মুদ্রা ও পার্লামেন্ট",
        title: "🏛️ বিগত ২০ বছরের মোস্ট রিপিটেড রাজধানী ও মুদ্রা প্রশ্ন",
        subtitle: "ঢাবি পরীক্ষায় বারবার আসা নিশ্চিত নম্বর",
        highlights: [
          "ইসরায়েলের পার্লামেন্টের নাম কী? — নেসেট (Knesset — ঢাবিতে ৬ বার এসেছে)।",
          "জাপানের আইনসভার নাম কী? — ডায়েট (Diet — ৪ বার এসেছে)।",
          "কানাডার রাজধানীর নাম কী? — অটোয়া (Ottawa)।",
          "নিশীথ সূর্যের দেশ কোনটি? — নরওয়ে।",
          "মালয়েশিয়ার মুদ্রার নাম কী? — রিংগিত (Ringgit)।"
        ],
        tips: "⭐ রাশিয়ার পার্লামেন্টের নাম ফেডারেল অ্যাসেম্বলি; এর নিম্নকক্ষ হলো 'ডুমা' (State Duma) ও উচ্চকক্ষ 'ফেডারেশন কাউন্সিল'।"
      },
      {
        id: "mod_gk_19_q1",
        type: "mcq",
        year: "DU B Unit Repeated",
        unit: "DU স্পেশাল",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "রাজধানী, মুদ্রা ও পার্লামেন্ট",
        dayTag: "রাজধানী ও মুদ্রা • প্র্যাকটিস ১/৩",
        question: "ইসরায়েলের এককক্ষবিশিষ্ট জাতীয় আইনসভার প্রাতিষ্ঠানিক নাম কী?",
        options: ["কংগ্রেস", "নেসেট (Knesset)", "ডায়েট", "শূরা"],
        answer: 1,
        explanation: "ইসরায়েলের ১২০ আসনবিশিষ্ট এককক্ষ আইনসভাকে 'নেসেট' (Knesset) বলা হয়। এটি জেরুজালেমে অবস্থিত।",
        confusion: "ডায়েট জাপানের এবং শূরা সৌদি আরব/কাতারের আইনসভা।"
      },
      {
        id: "mod_gk_19_q2",
        type: "mcq",
        year: "GK Master Drill",
        unit: "DU স্পেশাল",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "রাজধানী, মুদ্রা ও পার্লামেন্ট",
        dayTag: "রাজধানী ও মুদ্রা • প্র্যাকটিস ২/৩",
        question: "কানাডার রাজধানী নিচের কোনটি?",
        options: ["টরন্টো", "ভ্যাঙ্কুভার", "মন্ট্রিল", "অটোয়া"],
        answer: 3,
        explanation: "কানাডার রাজধানী হলো 'অটোয়া' (Ottawa)। টরন্টো কানাডার বৃহত্তম শহর হলেও রাজধানী নয়।",
        confusion: "টরন্টো বৃহত্তম ও সবচেয়ে পরিচিত শহর হওয়ায় শিক্ষার্থীরা বিভ্রান্ত হয়।"
      },
      {
        id: "mod_gk_19_q3",
        type: "mcq",
        year: "DU Admission Master",
        unit: "DU স্পেশাল",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "রাজধানী, মুদ্রা ও পার্লামেন্ট",
        dayTag: "রাজধানী ও মুদ্রা • প্র্যাকটিস ৩/৩",
        question: "ভৌগোলিক কারণে কোন দেশকে 'হাজার হ্রদের দেশ' (Land of a Thousand Lakes) হিসেবে অভিহিত করা হয়?",
        options: ["নরওয়ে", "ফিনল্যান্ড", "আইসল্যান্ড", "সুইডেন"],
        answer: 1,
        explanation: "উত্তর ইউরোপের দেশ ফিনল্যান্ডে প্রায় ১ লক্ষ ৮৭ হাজারেরও বেশি হ্রদ রয়েছে, যে কারণে দেশটিকে 'হাজার হ্রদের দেশ' বলা হয়।",
        confusion: "নরওয়েকে 'নিশীথ সূর্যের দেশ' এবং আইসল্যান্ডকে 'আগুন ও বরফের দেশ' বলা হয়।"
      }
    ]
  },
  {
    id: "mod_gk_20",
    bookId: "book_gk",
    day: 20,
    title: "সাম্প্রতিক বাংলাদেশ, বৈশ্বিক ভূরাজনীতি ও বিজ্ঞান-প্রযুক্তি মাইলফলক",
    subtitle: "সাম্প্রতিক মেগা প্রকল্প, ভূরাজনীতি, এআই, মহাকাশ গবেষণা ও তথ্যপ্রযুক্তি",
    icon: "🚀",
    tag: "DU GK Master",
    content: `
      <div class="library-content-block">
        <h3>সাম্প্রতিক বিষয়াবলি, জাতীয় মেগা প্রকল্প ও তথ্যপ্রযুক্তি</h3>
        <p>ঢাকা বিশ্ববিদ্যালয় ভর্তি পরীক্ষায় সমসাময়িক জাতীয় অর্জন, মেগা অবকাঠামো এবং আন্তর্জাতিক প্রযুক্তি ও মহাকাশ বিজ্ঞানের মাইলফলক থেকে প্রতি বছর প্রশ্ন থাকে।</p>
        <div class="highlight-card">
          <h4>📌 বাংলাদেশের জাতীয় মেগা অবকাঠামো:</h4>
          <ul>
            <li><strong>পদ্মা বহুমুখী সেতু:</strong> দৈর্ঘ্য ৬.১৫ কিমি, স্প্যান ৪১টি, পিলার ৪২টি। সংযোগ: মাওয়া (মুন্সীগঞ্জ) থেকে জাজিরা (শরীয়তপুর)। উদ্বোধন: ২৫ জুন ২০২২। সম্পূর্ণ নিজস্ব অর্থায়নে নির্মিত। বিশ্বের গভীরতম পাইলিং (১২২ মিটার)।</li>
            <li><strong>মেট্রোরেল (MRT Line-6):</strong> বাংলাদেশের প্রথম উড়াল মেট্রোরেল। উত্তরা (দিয়াবাড়ি) থেকে মতিঝিল। উদ্বোধন: ২৮ ডিসেম্বর ২০২২ (উত্তরা-আগারগাঁও) ও ৪ নভেম্বর ২০২৩ (মতিঝিল পর্যন্ত)।</li>
            <li><strong>বঙ্গবন্ধু শেখ মুজিবুর রহমান টানেল (কর্ণফুলী টানেল):</strong> দক্ষিণ এশিয়ার প্রথম নদীর তলদেশীয় টানেল। দৈর্ঘ্য ৩.৩২ কিমি। উদ্বোধন: ২৮ অক্টোবর ২০২৩।</li>
            <li><strong>রূপপুর পারমাণবিক বিদ্যুৎ কেন্দ্র:</strong> পাবনার ঈশ্বরদীতে রাশিয়ার কারিগরি ও আর্থিক সহায়তায় নির্মিত। ধারণক্ষমতা ২৪০০ মেগাওয়াট (১২০০ × ২)। প্রথম ইউরেনিয়াম হস্তান্তর: ৫ অক্টোবর ২০২৩। বাংলাদেশ পারমাণবিক ক্লাবের ৩৩তম দেশ।</li>
          </ul>
        </div>
        <div class="highlight-card">
          <h4>📌 বিজ্ঞান, প্রযুক্তি ও মহাকাশ:</h4>
          <ul>
            <li><strong>বঙ্গবন্ধু স্যাটেলাইট-১:</strong> উৎক্ষেপণ ১১ মে ২০১৮ (যুক্তরাষ্ট্রের ফ্লোরিডা কেনেডি স্পেস সেন্টার থেকে ফ্যালকন-৯ রকেটে)। অরবিটাল স্লট: ১১৯.১° পূর্ব দ্রাঘিমাংশ। বাংলাদেশ স্যাটেলাইট ক্লাবের ৫৭তম সদস্য।</li>
            <li><strong>কৃত্রিম বুদ্ধিমত্তা (AI):</strong> OpenAI-এর ChatGPT (নভেম্বর ২০২২), জেনারেটিভ এআই বিপ্লব।</li>
            <li><strong>মহাকাশ গবেষণা:</strong> ভারতের চন্দ্রযান-৩ (২৩ আগস্ট ২০২৩ চাঁদের দক্ষিণ মেরুতে প্রথম সফল অবতরণ)। জেমস ওয়েব স্পেস টেলিস্কোপ (JWST - নাসার সর্বাধুনিক অবলোহিত টেলিস্কোপ)।</li>
          </ul>
        </div>
      </div>
    `,
    slides: [
      {
        id: "mod_gk_20_s1_theory",
        type: "lecture",
        badgeIcon: "📖",
        badgeText: "মূল তত্ত্ব ও সারসংক্ষেপ",
        dayTag: "দিন ২০ • মেগা প্রকল্প ও প্রযুক্তি",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "মেগা প্রকল্প ও বিজ্ঞান-প্রযুক্তি",
        title: "📖 সাম্প্রতিক বাংলাদেশ ও বিজ্ঞান-প্রযুক্তি মাইলফলক",
        subtitle: "জাতীয় উন্নয়ন প্রকল্প, ভূরাজনীতি ও সাম্প্রতিক বৈজ্ঞানিক আবিষ্কার",
        highlights: [
          "পদ্মা সেতু: বাংলাদেশের অর্থনীতির লাইফলাইন; জিডিপি প্রবৃদ্ধি ১.২% বৃদ্ধি করবে; দ্বিতল সেতু (ওপরে সড়ক, নিচে রেল)।",
          "কর্ণফুলী টানেল: দক্ষিণ এশিয়ার নদীর তলদেশের প্রথম টানেল; চট্টগ্রামকে 'One City, Two Towns' মডেলে রূপান্তর করেছে।",
          "রূপপুর পারমাণবিক প্রকল্প: পারমাণবিক জ্বালানি হস্তান্তর হওয়ায় বাংলাদেশ আন্তর্জাতিক পরমাণু শক্তি সংস্থা (IAEA)-র স্বীকৃতিতে পারমাণবিক ক্লাবে প্রবেশ করে।",
          "কৃত্রিম বুদ্ধিমত্তা ও সাইবার বিশ্ব: Generative AI, Large Language Models (LLM), কোয়ান্টাম কম্পিউটিং ও মহাকাশ অন্বেষণ।",
          "চন্দ্রযান-৩: বিশ্বের প্রথম দেশ হিসেবে ভারত চাঁদের অনাবিষ্কৃত দক্ষিণ মেরুতে অবতরণ করে (২৩ আগস্টকে ভারত 'জাতীয় মহাকাশ দিবস' ঘোষণা করেছে)।"
        ],
        tips: "💡 মেগা প্রকল্পগুলোর দৈর্ঘ্য, স্প্যান সংখ্যা, অবস্থান ও উদ্বোধনের তারিখ ভর্তি পরীক্ষার জন্য মুখস্থ রাখতে হবে।"
      },
      {
        id: "mod_gk_20_s2_rules",
        type: "lecture",
        badgeIcon: "📊",
        badgeText: "ঐতিহাসিক ফ্যাক্টস চার্ট",
        dayTag: "দিন ২০ • মেগা ফ্যাক্টস চার্ট",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "মেগা প্রকল্প ও বিজ্ঞান-প্রযুক্তি",
        title: "📊 জাতীয় মেগা অবকাঠামো ও বিজ্ঞান মাইলফলক চার্ট",
        subtitle: "ভর্তি পরীক্ষায় আসা শীর্ষ তথ্য সংকলন",
        factsChart: [
          { label: "পদ্মা সেতুর দৈর্ঘ্য ও স্প্যান", value: "৬.১৫ কিমি ও ৪১টি স্প্যান (পিলার ৪২টি)" },
          { label: "কর্ণফুলী টানেলের দৈর্ঘ্য", value: "৩.৩২ কিমি (নদীর তলদেশে)" },
          { label: "পদ্মা সেতু উদ্বোধন", value: "২৫ জুন ২০২২" },
          { label: "মেট্রোরেল প্রথম উদ্বোধন", value: "২৮ ডিসেম্বর ২০২২ (উত্তরা-আগারগাঁও)" },
          { label: "বঙ্গবন্ধু স্যাটেলাইট-১ উৎক্ষেপণ", value: "১১ মে ২০১৮ (স্লট: ১১৯.১° পূর্ব)" },
          { label: "চাঁদের দক্ষিণ মেরুতে প্রথম অবতরণ", value: "২৩ আগস্ট ২০২৩ (চন্দ্রযান-৩, ভারত)" }
        ],
        tips: "💡 রূপপুর পারমাণবিক বিদ্যুৎ কেন্দ্রটি পাবনা জেলার ঈশ্বরদী উপজেলার পদ্মাপাড়ের রূপপুরে অবস্থিত।"
      },
      {
        id: "mod_gk_20_s3_traps",
        type: "lecture",
        badgeIcon: "⚠️",
        badgeText: "ভর্তি পরীক্ষার ফাঁদ ও সতর্কতা",
        dayTag: "দিন ২০ • ট্র্যাপ সমাধান",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "মেগা প্রকল্প ও বিজ্ঞান-প্রযুক্তি",
        title: "⚡ সাম্প্রতিক বিষয়াবলি: শীর্ষ ভর্তি ফাঁদ",
        subtitle: "ভুল উত্তর এড়াতে এই পার্থক্যগুলো মুখস্থ রাখো",
        traps: [
          "ফাঁদ ১: পদ্মা সেতুর ভায়াডাক্টসহ মোট দৈর্ঘ্য কিন্তু ৯.৩০ কিমি, তবে মূল সেতুর দৈর্ঘ্য ৬.১৫ কিমি। প্রশ্নে 'মূল সেতু' চাইলে ৬.১৫ কিমি দাগাতে হবে।",
          "ফাঁদ ২: কর্ণফুলী টানেল কিন্তু নদীর ওপরের সেতু নয়, এটি নদীর তলদেশের টানেল (Shield Tunneling পদ্ধতিতে নির্মিত)।",
          "ফাঁদ ৩: বঙ্গবন্ধু স্যাটেলাইট-১ তৈরি করেছে ফ্রান্সের থ্যালেস অ্যালেনিয়া স্পেস, কিন্তু উৎক্ষেপণ করেছে যুক্তরাষ্ট্রের স্পেসএক্স (ফ্যালকন-৯ রকেটে)।"
        ],
        tips: "💡 নির্মাতা দেশ ফ্রান্স, কিন্তু উৎক্ষেপণকারী দেশ যুক্তরাষ্ট্র।"
      },
      {
        id: "mod_gk_20_s4_du_trends",
        type: "lecture",
        badgeIcon: "🏛️",
        badgeText: "ঢাবি বিগত বছরের প্রশ্ন ট্রেন্ড",
        dayTag: "দিন ২০ • ঢাবি স্পেশাল",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "মেগা প্রকল্প ও বিজ্ঞান-প্রযুক্তি",
        title: "🏛️ বিগত ২০ বছরের মোস্ট রিপিটেড সাম্প্রতিক ও বিজ্ঞান প্রশ্ন",
        subtitle: "ঢাবি পরীক্ষায় বারবার আসা সেরা প্রশ্ন তালিকা",
        highlights: [
          "পদ্মা বহুমুখী সেতুর দৈর্ঘ্য কত? — ৬.১৫ কিমি (ঢাবিতে ৩ বার এসেছে)।",
          "দক্ষিণ এশিয়ার প্রথম নদীর তলদেশীয় টানেল কোনটি? — বঙ্গবন্ধু শেখ মুজিবুর রহমান টানেল (কর্ণফুলী টানেল)।",
          "বঙ্গবন্ধু স্যাটেলাইট-১ উৎক্ষেপণকারী রকেটের নাম কী? — ফ্যালকন-৯ (Falcon-9)।",
          "রূপপুর পারমাণবিক বিদ্যুৎ কেন্দ্রের রিঅ্যাক্টর তৈরিতে সহায়তাকারী দেশ কোনটি? — রাশিয়া।",
          "কৃত্রিম বুদ্ধিমত্তা 'ChatGPT'-র উদ্ভাবক প্রতিষ্ঠান কোনটি? — OpenAI।"
        ],
        tips: "⭐ পদ্মা সেতুর স্থপতি প্রতিষ্ঠান এইকম (AECOM) এবং নির্মাণকারী চীনা প্রতিষ্ঠান চায়না মেজর ব্রিজ ইঞ্জিনিয়ারিং।"
      },
      {
        id: "mod_gk_20_q1",
        type: "mcq",
        year: "DU B Unit Repeated",
        unit: "DU স্পেশাল",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "মেগা প্রকল্প ও বিজ্ঞান-প্রযুক্তি",
        dayTag: "মেগা প্রকল্প ও প্রযুক্তি • প্র্যাকটিস ১/৩",
        question: "বাংলাদেশের সম্পূর্ণ নিজস্ব অর্থায়নে নির্মিত পদ্মা বহুমুখী মূল সেতুর দৈর্ঘ্য কত কিলোমিটার?",
        options: ["৫.৮০ কিমি", "৬.১৫ কিমি", "৬.৮০ কিমি", "৭.২০ কিমি"],
        answer: 1,
        explanation: "পদ্মা বহুমুখী মূল সেতুর দৈর্ঘ্য ৬.১৫ কিলোমিটার (৪১টি স্প্যান ও ৪২টি পিলার)। এটি ২৫ জুন ২০২২ সালে আনুষ্ঠানিকভাবে উদ্বোধন করা হয়।",
        confusion: "ভায়াডাক্টসহ মোট দৈর্ঘ্য ৯.৩ কিমি, কিন্তু মূল সেতুর দৈর্ঘ্য ৬.১৫ কিমি।"
      },
      {
        id: "mcq_gk_20_q2",
        type: "mcq",
        year: "GK Master Drill",
        unit: "DU স্পেশাল",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "মেগা প্রকল্প ও বিজ্ঞান-প্রযুক্তি",
        dayTag: "মেগা প্রকল্প ও প্রযুক্তি • প্র্যাকটিস ২/৩",
        question: "দক্ষিণ এশিয়ায় নদীর তলদেশে নির্মিত প্রথম সড়ক টানেল কোনটি?",
        options: [
          "অটল টানেল (ভারত)",
          "বঙ্গবন্ধু শেখ মুজিবুর রহমান টানেল (বাংলাদেশ)",
          "জোজোলা টানেল (ভারত)",
          "মারমারা টানেল (তুরস্ক)"
        ],
        answer: 1,
        explanation: "চট্টগ্রামের কর্ণফুলী নদীর তলদেশে নির্মিত বঙ্গবন্ধু শেখ মুজিবুর রহমান টানেল (৩.৩২ কিমি) হলো দক্ষিণ এশিয়ার প্রথম নদীর তলদেশীয় আন্ডারওয়াটার সড়ক টানেল।",
        confusion: "অটল টানেল পাহাড়ি টানেল, নদীর তলদেশীয় টানেল নয়।"
      },
      {
        id: "mod_gk_20_q3",
        type: "mcq",
        year: "DU Admission Master",
        unit: "DU স্পেশাল",
        subject: "gk",
        subjectBn: "DU GK Master / Jubayer's GK",
        topic: "মেগা প্রকল্প ও বিজ্ঞান-প্রযুক্তি",
        dayTag: "মেগা প্রকল্প ও প্রযুক্তি • প্র্যাকটিস ৩/৩",
        question: "বাংলাদেশের প্রথম ভূস্থির যোগাযোগ উপগ্রহ 'বঙ্গবন্ধু স্যাটেলাইট-১' কোন স্পেস এজেন্সির রকেটে উৎক্ষেপণ করা হয়েছিল?",
        options: ["নাসা (NASA)", "স্পেসএক্স (SpaceX)", "ইসরো (ISRO)", "রসকসমস (Roscosmos)"],
        answer: 1,
        explanation: "মার্কিন মহাকাশ গবেষণা ও রকেট নির্মাতা প্রতিষ্ঠান স্পেসএক্স (SpaceX)-এর 'ফ্যালকন-৯' রকেটে করে ফ্লোরিডার কেনেডি স্পেস সেন্টার থেকে ১১ মে ২০১৮ সালে এটি উৎক্ষেপণ করা হয়।",
        confusion: "স্যাটেলাইটটি তৈরি করেছিল ফ্রান্সের থ্যালেস অ্যালেনিয়া, কিন্তু উৎক্ষেপণকারী রকেট ছিল স্পেসএক্সের।"
      }
    ]
  }
];

module.exports = {
  newEnglishModules,
  newGkModules
};
