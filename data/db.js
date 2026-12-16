// ==========================================================================
// ঢাকা বিশ্ববিদ্যালয় ভর্তি পরীক্ষা প্রশ্নব্যাংক: সেন্ট্রাল ডাটাবেস ও এনক্রিপশন ইঞ্জিন
// ==========================================================================

const DUBankDB = (() => {
  // Combine all datasets
  let allQuestions = [];

  if (typeof QUESTIONS_2020_2025 !== 'undefined') {
    allQuestions = allQuestions.concat(QUESTIONS_2020_2025);
  }
  if (typeof QUESTIONS_2015_2019 !== 'undefined') {
    allQuestions = allQuestions.concat(QUESTIONS_2015_2019);
  }
  if (typeof QUESTIONS_2008_2014 !== 'undefined') {
    allQuestions = allQuestions.concat(QUESTIONS_2008_2014);
  }

  let routineData = [];
  if (typeof ROUTINE_DATA !== 'undefined') {
    routineData = ROUTINE_DATA;
  }
  let megaLibrary = { books: [], modules: [] };
  if (typeof MEGA_BOOK_LIBRARY !== 'undefined') {
    megaLibrary = MEGA_BOOK_LIBRARY;
  }
  let banglaFullTexts = null;
  if (typeof BANGLA_FULL_TEXTS !== 'undefined') {
    banglaFullTexts = BANGLA_FULL_TEXTS;
  }
  let masterConceptSlides = [];
  if (typeof MASTER_CONCEPT_SLIDES !== 'undefined') {
    masterConceptSlides = MASTER_CONCEPT_SLIDES;
  }

  let baseQuestions = [...allQuestions];
  let baseRoutineData = Array.isArray(routineData) ? [...routineData] : [];
  let baseMegaModules = (megaLibrary && Array.isArray(megaLibrary.modules)) ? [...megaLibrary.modules] : [];
  let baseMasterSlides = Array.isArray(masterConceptSlides) ? [...masterConceptSlides] : [];

  let chapterDrillsData = null;
  if (typeof CHAPTER_DRILLS !== 'undefined') {
    chapterDrillsData = CHAPTER_DRILLS;
  } else if (typeof window !== 'undefined' && window.CHAPTER_DRILLS) {
    chapterDrillsData = window.CHAPTER_DRILLS;
  } else {
    try {
      chapterDrillsData = require('./chapter_drills.js').CHAPTER_DRILLS;
    } catch (e) {}
  }

  // Encryption helper: AES-style Base64 + XOR with checksum for offline local vault
  const VAULT_KEY = "DU_ADMISSION_MASTER_SECRET_KEY_2026";
  const STORAGE_KEY = "du_encrypted_vault_v1";

  function xorEncrypt(text, key) {
    let result = "";
    for (let i = 0; i < text.length; i++) {
      result += String.fromCharCode(text.charCodeAt(i) ^ key.charCodeAt(i % key.length));
    }
    return btoa(encodeURIComponent(result));
  }

  function xorDecrypt(cipher, key) {
    try {
      const decoded = decodeURIComponent(atob(cipher));
      let result = "";
      for (let i = 0; i < decoded.length; i++) {
        result += String.fromCharCode(decoded.charCodeAt(i) ^ key.charCodeAt(i % key.length));
      }
      return result;
    } catch (e) {
      console.warn("Vault decryption failed, using default storage.", e);
      return null;
    }
  }

  // Local Vault state
  let userVault = {
    pins: {
      chapters: [],
      questions: [],
      concepts: []
    },
    bookmarks: [],
    customNotes: {},
    examHistory: [],
    completedQuestions: {},
    completedDays: [],
    stats: {
      totalAnswered: 0,
      totalCorrect: 0,
      totalWrong: 0,
      studyStreak: 1,
      lastStudyDate: new Date().toISOString().split('T')[0]
    },
    settings: {
      theme: "crimson",
      sortBy: "pin_priority",
      soundEnabled: true,
      autoSpeech: false,
      negativeMarking: 0.25,
      notificationEnabled: true
    }
  };

  // Load from encrypted LocalStorage
  function loadVault() {
    try {
      if (typeof localStorage === 'undefined') return;
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const decrypted = xorDecrypt(raw, VAULT_KEY);
        if (decrypted) {
          const parsed = JSON.parse(decrypted);
          userVault = Object.assign(userVault, parsed);
        }
      }
      if (!userVault.pins) userVault.pins = { chapters: [], questions: [], concepts: [] };
      if (!userVault.pins.chapters) userVault.pins.chapters = [];
      if (!userVault.pins.questions) userVault.pins.questions = [];
      if (!userVault.pins.concepts) userVault.pins.concepts = [];
      if (!userVault.settings) userVault.settings = {};
      if (!userVault.settings.sortBy) userVault.settings.sortBy = "pin_priority";
      if (!userVault.settings.theme) {
        userVault.settings.theme = "crimson";
      }
    } catch (e) {
      console.error("Failed to load vault:", e);
    }
  }

  function saveVault() {
    try {
      if (typeof localStorage === 'undefined') return;
      const encrypted = xorEncrypt(JSON.stringify(userVault), VAULT_KEY);
      localStorage.setItem(STORAGE_KEY, encrypted);
    } catch (e) {
      console.error("Failed to save vault:", e);
    }
  }

  // Initialize vault on load
  loadVault();

  // Public Database API
  return {
    getAllQuestions: () => allQuestions,

    getQuestions: (filters = {}) => {
      let filtered = allQuestions.filter(q => {
        if (filters.year && filters.year !== "all" && q.year !== filters.year) return false;
        if (filters.unit && filters.unit !== "all" && q.unit !== filters.unit) return false;
        if (filters.subject && filters.subject !== "all" && q.subject !== filters.subject) return false;
        if (filters.topic && filters.topic !== "all" && q.topic !== filters.topic) return false;
        if (filters.questionType && filters.questionType !== "all") {
          const isQWritten = (q.isWritten || q.type === "written" || q.questionType === "written");
          if (filters.questionType === "written" && !isQWritten) return false;
          if (filters.questionType === "mcq" && isQWritten) return false;
        }
        if (filters.search) {
          const term = filters.search.toLowerCase().trim();
          const matchQ = q.question.toLowerCase().includes(term);
          const matchExp = q.explanation ? q.explanation.toLowerCase().includes(term) : false;
          const matchConf = q.confusion ? q.confusion.toLowerCase().includes(term) : false;
          const matchOpt = (q.options && Array.isArray(q.options)) ? q.options.some(o => o.toLowerCase().includes(term)) : false;
          const matchAns = q.modelAnswer ? q.modelAnswer.toLowerCase().includes(term) : false;
          if (!matchQ && !matchExp && !matchConf && !matchOpt && !matchAns) return false;
        }
        if (filters.bookmarkedOnly) {
          if (!userVault.bookmarks.includes(q.id)) return false;
        }
        if (filters.pinnedOnly) {
          const isPin = (userVault.pins && userVault.pins.questions)
            ? userVault.pins.questions.some(p => (typeof p === 'string' ? p === q.id : p.id === q.id))
            : false;
          if (!isPin) return false;
        }
        return true;
      });

      // Sorting handler
      const sortBy = filters.sortBy || (userVault.settings && userVault.settings.sortBy) || "pin_priority";
      if (sortBy === "pin_priority") {
        const isPin = (id) => (userVault.pins && userVault.pins.questions)
          ? userVault.pins.questions.some(p => (typeof p === 'string' ? p === id : p.id === id))
          : false;
        filtered.sort((a, b) => {
          const aPin = isPin(a.id) ? 1 : 0;
          const bPin = isPin(b.id) ? 1 : 0;
          return bPin - aPin;
        });
      } else if (sortBy === "year_desc") {
        filtered.sort((a, b) => (b.year || "").localeCompare(a.year || ""));
      } else if (sortBy === "year_asc") {
        filtered.sort((a, b) => (a.year || "").localeCompare(b.year || ""));
      } else if (sortBy === "subject") {
        const order = { bangla: 1, english: 2, gk: 3 };
        filtered.sort((a, b) => (order[a.subject] || 99) - (order[b.subject] || 99));
      } else if (sortBy === "difficulty_hard" || sortBy === "difficulty_easy") {
        const getDiffScore = (q) => {
          let score = 0;
          if (q.confusion && q.confusion.trim().length > 0) score += 50;
          if (q.explanation) score += Math.min(q.explanation.length, 100) * 0.3;
          if (q.question) score += Math.min(q.question.length, 120) * 0.2;
          return score;
        };
        if (sortBy === "difficulty_hard") {
          filtered.sort((a, b) => getDiffScore(b) - getDiffScore(a));
        } else {
          filtered.sort((a, b) => getDiffScore(a) - getDiffScore(b));
        }
      }

      return filtered;
    },

    getQuestionById: (id) => {
      return allQuestions.find(q => q.id === id) || null;
    },

    get20DayRoutine: () => {
      if (Array.isArray(routineData) && routineData.length > 0) return routineData;
      if (typeof ROUTINE_DATA !== 'undefined') return ROUTINE_DATA;
      return routineData;
    },

    getDayRoutine: (dayNum) => {
      const data = (Array.isArray(routineData) && routineData.length > 0)
        ? routineData
        : (typeof ROUTINE_DATA !== 'undefined' ? ROUTINE_DATA : routineData);
      return data.find(d => d.day === parseInt(dayNum)) || null;
    },

    isDayCompleted: (dayNum) => {
      return (userVault.completedDays || []).includes(parseInt(dayNum));
    },

    toggleDayCompleted: (dayNum) => {
      dayNum = parseInt(dayNum);
      if (!userVault.completedDays) userVault.completedDays = [];
      const idx = userVault.completedDays.indexOf(dayNum);
      let isCompleted = false;
      if (idx > -1) {
        userVault.completedDays.splice(idx, 1);
      } else {
        userVault.completedDays.push(dayNum);
        isCompleted = true;
      }
      saveVault();
      return isCompleted;
    },

    getCompletedDaysCount: () => {
      return (userVault.completedDays || []).length;
    },

    getMegaLibrary: (filters = {}) => {
      const lib = (megaLibrary && Array.isArray(megaLibrary.modules) && megaLibrary.modules.length > 0)
        ? megaLibrary
        : (typeof MEGA_BOOK_LIBRARY !== 'undefined' ? MEGA_BOOK_LIBRARY : megaLibrary);
      let modules = lib.modules || [];
      if (filters.paper && filters.paper !== 'all') {
        modules = modules.filter(m => m.paper === filters.paper);
      }
      if (filters.subCategory && filters.subCategory !== 'all') {
        if (filters.subCategory === 'bangla_story') {
          modules = modules.filter(m => m.bookId === 'book_bangla' && (m.subCategory === 'prose' || m.subCategory === 'poetry' || m.subCategory === 'cotext' || (m.tag && m.tag.includes('১ম পত্র'))));
        } else if (filters.subCategory === 'bangla_grammar') {
          modules = modules.filter(m => m.bookId === 'book_bangla' && (m.subCategory === 'grammar' || m.subCategory === 'written' || (m.tag && m.tag.includes('২য় পত্র'))));
        } else if (filters.subCategory === 'english_master') {
          modules = modules.filter(m => m.bookId === 'book_english');
        } else if (filters.subCategory === 'gk_master') {
          modules = modules.filter(m => m.bookId === 'book_gk');
        } else {
          modules = modules.filter(m => m.subCategory === filters.subCategory);
        }
      } else if (filters.bookId && filters.bookId !== 'all') {
        modules = modules.filter(m => m.bookId === filters.bookId);
      }
      if (filters.category && filters.category !== 'all') {
        const catMap = { bangla: 'book_bangla', english: 'book_english', gk: 'book_gk' };
        modules = modules.filter(m => m.bookId === catMap[filters.category]);
      }
      if (filters.day && filters.day !== 'all') {
        modules = modules.filter(m => m.day === parseInt(filters.day));
      }
      if (filters.search) {
        const term = filters.search.toLowerCase().trim();
        modules = modules.filter(m => 
          (m.title && m.title.toLowerCase().includes(term)) ||
          (m.subtitle && m.subtitle.toLowerCase().includes(term)) ||
          (m.content && m.content.toLowerCase().includes(term))
        );
      }
      if (filters.pinnedOnly) {
        const isPin = (id) => (userVault.pins && userVault.pins.chapters)
          ? userVault.pins.chapters.some(p => (typeof p === 'string' ? p === id : p.id === id))
          : false;
        modules = modules.filter(m => isPin(m.id));
      }
      const sortBy = filters.sortBy || (userVault.settings && userVault.settings.sortBy) || "pin_priority";
      if (sortBy === "pin_priority") {
        const isPin = (id) => (userVault.pins && userVault.pins.chapters)
          ? userVault.pins.chapters.some(p => (typeof p === 'string' ? p === id : p.id === id))
          : false;
        modules.sort((a, b) => (isPin(b.id) ? 1 : 0) - (isPin(a.id) ? 1 : 0));
      }
      return {
        books: lib.books || [],
        modules
      };
    },

    getMegaModuleById: (id) => {
      const lib = (megaLibrary && Array.isArray(megaLibrary.modules) && megaLibrary.modules.length > 0)
        ? megaLibrary
        : (typeof MEGA_BOOK_LIBRARY !== 'undefined' ? MEGA_BOOK_LIBRARY : megaLibrary);
      return (lib.modules || []).find(m => m.id === id) || null;
    },

    getFullStory: (id) => {
      const fullTexts = banglaFullTexts || (typeof BANGLA_FULL_TEXTS !== 'undefined' ? BANGLA_FULL_TEXTS : null);
      if (fullTexts && fullTexts[id]) {
        return fullTexts[id];
      }
      if (typeof BANGLA_GRAMMAR_TEXTS !== 'undefined' && BANGLA_GRAMMAR_TEXTS[id]) {
        return BANGLA_GRAMMAR_TEXTS[id];
      }
      const lib = (megaLibrary && Array.isArray(megaLibrary.modules) && megaLibrary.modules.length > 0)
        ? megaLibrary
        : (typeof MEGA_BOOK_LIBRARY !== 'undefined' ? MEGA_BOOK_LIBRARY : megaLibrary);
      const mod = (lib.modules || []).find(m => m.id === id);
      if (mod) {
        return {
          id: mod.id,
          title: mod.title,
          author: mod.subtitle || 'টেক্সটবুক লেখক',
          genre: mod.tag || 'অধ্যায় পাঠ',
          source: 'মূল পাঠ্যবই',
          context: mod.content || '',
          glossary: [],
          pages: [
            {
              pageNumber: 1,
              title: `পৃষ্ঠা ১: ${mod.title}`,
              highlights: [mod.subtitle || ''],
              content: mod.content || ''
            }
          ]
        };
      }
      return null;
    },

    getQuestionsForDay: (dayNum) => {
      const data = (Array.isArray(routineData) && routineData.length > 0)
        ? routineData
        : (typeof ROUTINE_DATA !== 'undefined' ? ROUTINE_DATA : routineData);
      const dayData = data.find(d => d.day === parseInt(dayNum));
      if (!dayData) return [];
      if (dayData.dayQuizIds && dayData.dayQuizIds.length > 0) {
        const specific = allQuestions.filter(q => dayData.dayQuizIds.includes(q.id));
        if (specific.length > 0) return specific;
      }
      return allQuestions.slice(0, 15);
    },

    getDayMegaSlides: (dayNum) => {
      const data = (Array.isArray(routineData) && routineData.length > 0)
        ? routineData
        : (typeof ROUTINE_DATA !== 'undefined' ? ROUTINE_DATA : routineData);
      const dayData = data.find(d => d.day === parseInt(dayNum));
      if (!dayData) return [];

      const slides = [];

      // Slide 1: Day Overview & Clean Study Roadmap
      slides.push({
        id: `day_${dayData.day}_intro`,
        type: "lecture",
        badgeIcon: "",
        badgeText: `Day ${dayData.day} Roadmap`,
        dayTag: `Day ${dayData.day}`,
        subject: "general",
        subjectBn: "২০ দিনের ক্র্যাশ কোর্স",
        topic: dayData.title,
        title: `${dayData.title}`,
        subtitle: `বাংলা বিচিত্রা + English For Competitive Exam + DU GK Master সমগ্র`,
        highlights: [
          `Bangla (1st & 2nd): ${dayData.bangla.topic}`,
          `English Masterclass: ${dayData.english.topic}`,
          `GK Master: ${dayData.gk.topic}`,
          `Practice Drill: বিগত ঢাবি প্রশ্নব্যাংক সমাধান (${dayData.dayQuizIds ? dayData.dayQuizIds.length : 0}টি প্রশ্ন)`
        ],
        bodyHtml: `
          <div style="background: var(--bg-tertiary); padding: 14px 16px; border-radius: var(--radius-md); border-left: 4px solid var(--accent-primary);">
            <h4 style="font-size: 15px; margin-bottom: 6px; color: var(--accent-primary);">আজকের পূর্ণাঙ্গ স্টাডি দর্শন:</h4>
            <p style="margin: 0; color: var(--text-secondary); line-height: 1.6;">আজকের এই স্লাইড ডেকে বাংলা সাহিত্য ও ব্যাকরণ, ইংরেজি গোল্ডেন রুলস এবং সাধারণ জ্ঞানের মৌলিক তথ্য পড়ার সাথে সাথেই বিগত ঢাবি ভর্তি পরীক্ষার মোট ${dayData.dayQuizIds ? dayData.dayQuizIds.length : 0}টি প্রশ্ন সমাধান করা হবে। পরবর্তী স্লাইডে যেতে ডান অ্যারো চাপো।</p>
          </div>
        `,
        tips: "কীবোর্ডের ডানে/বামে অ্যারো কী ব্যবহার করে অথবা সোয়াইপ করে স্লাইড পরিবর্তন করো।"
      });

      // Slide 2: Bangla 1st & 2nd Paper Lecture Slide
      slides.push({
        id: `day_${dayData.day}_bangla`,
        type: "lecture",
        badgeIcon: "",
        badgeText: "বাংলা ১ম ও ২য় পত্র",
        dayTag: `Day ${dayData.day}`,
        subject: "bangla",
        subjectBn: "বাংলা সমগ্র",
        topic: dayData.bangla.topic,
        title: `বাংলা ১ম ও ২য় পত্র: ${dayData.bangla.topic}`,
        subtitle: "টেক্সটবুক হাইলাইটস, শব্দার্থ, চরিত্র বিশ্লেষণ ও ব্যাকরণ সূত্র",
        highlights: dayData.bangla.highlights || [],
        bodyHtml: dayData.bangla.notes || '',
        traps: dayData.bangla.traps || [],
        tips: "ঢাবি পরীক্ষায় টেক্সটবুকের উদ্ধৃতি ও ব্যাকরণিক ব্যতিক্রম থেকে সবচেয়ে বেশি প্রশ্ন আসে।"
      });

      // Slide 3: English For Competitive Exam Lecture Slide
      slides.push({
        id: `day_${dayData.day}_english`,
        type: "lecture",
        badgeIcon: "",
        badgeText: "English Masterclass",
        dayTag: `Day ${dayData.day}`,
        subject: "english",
        subjectBn: "ইংরেজি ব্যাকরণ",
        topic: dayData.english.topic,
        title: `English Masterclass: ${dayData.english.topic}`,
        subtitle: "Grammar Rules, Exceptions, Formulas & Sentence Structures",
        highlights: dayData.english.highlights || [],
        bodyHtml: dayData.english.notes || '',
        formulas: dayData.english.formulas || [],
        traps: dayData.english.traps || [],
        tips: "English For Competitive Exam এর ফর্মুলা চার্টগুলো নিয়মিত লিখে অনুশীলন করো।"
      });

      // Slide 4: DU GK Master Lecture Slide
      slides.push({
        id: `day_${dayData.day}_gk`,
        type: "lecture",
        badgeIcon: "",
        badgeText: "সাধারণ জ্ঞান তথ্যকোষ",
        dayTag: `Day ${dayData.day}`,
        subject: "gk",
        subjectBn: "বাংলাদেশ ও আন্তর্জাতিক",
        topic: dayData.gk.topic,
        title: `সাধারণ জ্ঞান: ${dayData.gk.topic}`,
        subtitle: "ঐতিহাসিক কালানুক্রম, সংবিধান, মানচিত্র ও আন্তর্জাতিক ভূরাজনীতি",
        highlights: dayData.gk.highlights || [],
        bodyHtml: dayData.gk.notes || '',
        factsChart: dayData.gk.factsChart || [],
        traps: dayData.gk.duTips || [],
        tips: dayData.gk.duTips || []
      });

      // Slides 5..N: Past DU Questions for this Day
      const questions = DUBankDB.getQuestionsForDay(dayData.day);
      questions.forEach((q, idx) => {
        slides.push({
          ...q,
          type: "mcq",
          dayTag: `Day ${dayData.day} • Question ${idx + 1}/${questions.length}`
        });
      });

      return slides;
    },

    getModuleMCQs: (moduleId) => {
      const lib = (megaLibrary && Array.isArray(megaLibrary.modules) && megaLibrary.modules.length > 0)
        ? megaLibrary
        : (typeof MEGA_BOOK_LIBRARY !== 'undefined' ? MEGA_BOOK_LIBRARY : megaLibrary);
      const mod = (lib.modules || []).find(m => m.id === moduleId);
      const list = [];
      const seen = new Set();
      if (mod && mod.slides) {
        mod.slides.filter(s => s.type === 'mcq').forEach(q => {
          const key = (q && q.question ? q.question.trim() : '');
          if (key && !seen.has(key)) {
            seen.add(key);
            list.push(q);
          }
        });
      }
      const drills = chapterDrillsData || (typeof CHAPTER_DRILLS !== 'undefined' ? CHAPTER_DRILLS : null);
      if (drills && drills[moduleId] && drills[moduleId].mcqs) {
        drills[moduleId].mcqs.forEach(q => {
          const key = (q && q.question ? q.question.trim() : '');
          if (key && !seen.has(key)) {
            seen.add(key);
            list.push({
              ...q,
              type: "mcq",
              subjectBn: mod ? mod.tag : "বিষয় ড্রিল",
              topic: mod ? mod.title : ""
            });
          }
        });
      }
      return list;
    },

    getModuleWritten: (moduleId) => {
      const drills = chapterDrillsData || (typeof CHAPTER_DRILLS !== 'undefined' ? CHAPTER_DRILLS : null);
      if (drills && drills[moduleId] && drills[moduleId].written) {
        return drills[moduleId].written;
      }
      return [];
    },

    getSubjectMCQs: (subject = "all", count = 25) => {
      let pool = [];
      const lib = (megaLibrary && Array.isArray(megaLibrary.modules) && megaLibrary.modules.length > 0)
        ? megaLibrary
        : (typeof MEGA_BOOK_LIBRARY !== 'undefined' ? MEGA_BOOK_LIBRARY : megaLibrary);
      const targetBook = subject === "bangla" ? "book_bangla" : subject === "english" ? "book_english" : subject === "gk" ? "book_gk" : null;
      (lib.modules || []).forEach(m => {
        if (!targetBook || m.bookId === targetBook) {
          const modMCQs = DUBankDB.getModuleMCQs(m.id);
          pool = pool.concat(modMCQs);
        }
      });
      const bankQuestions = subject === "all" ? allQuestions : allQuestions.filter(q => q.subject === subject);
      pool = pool.concat(bankQuestions);

      const seen = new Set();
      const unique = [];
      for (const q of pool) {
        if (q && q.question && !seen.has(q.question)) {
          seen.add(q.question);
          unique.push(q);
        }
      }
      unique.sort(() => 0.5 - Math.random());
      return unique.slice(0, count);
    },

    getModuleMegaSlides: (moduleId) => {
      const lib = (megaLibrary && Array.isArray(megaLibrary.modules) && megaLibrary.modules.length > 0)
        ? megaLibrary
        : (typeof MEGA_BOOK_LIBRARY !== 'undefined' ? MEGA_BOOK_LIBRARY : megaLibrary);
      const mod = (lib.modules || []).find(m => m.id === moduleId);
      if (!mod) return [];

      // If module has dedicated multi-slide interactive deck, return it!
      if (mod.slides && mod.slides.length > 0) {
        return mod.slides;
      }

      const book = (lib.books || []).find(b => b.id === mod.bookId);
      const slides = [];

      // Slide 1: Module Master Lecture
      slides.push({
        id: `${mod.id}_slide_lecture`,
        type: "lecture",
        badgeIcon: "",
        badgeText: mod.tag || "পাঠ্য মডিউল",
        dayTag: `দিন ${mod.day}`,
        subject: book ? book.category : "bangla",
        subjectBn: book ? book.title : "৩টি বই সমগ্র",
        topic: mod.title,
        title: mod.title,
        subtitle: mod.subtitle,
        bodyHtml: mod.content,
        tips: "এই অধ্যায়ের গুরুত্বপূর্ণ লাইন ও তথ্যগুলো মেমোরাইজ করে নিচের প্রশ্নগুলো সমাধান করো।"
      });

      // Slide 2..N: Questions mapped to that module's day
      const dayQuestions = DUBankDB.getQuestionsForDay(mod.day);
      dayQuestions.forEach((q, idx) => {
        slides.push({
          ...q,
          type: "mcq",
          dayTag: `${mod.title} • প্রশ্ন ${idx + 1}/${dayQuestions.length}`
        });
      });

      return slides;
    },

    getMasterSlides: (category = "all", sortBy = null) => {
      const source = (Array.isArray(masterConceptSlides) && masterConceptSlides.length > 0)
        ? masterConceptSlides
        : (typeof MASTER_CONCEPT_SLIDES !== 'undefined' ? MASTER_CONCEPT_SLIDES : []);
      if (!source || source.length === 0) return [];
      let list = category === "all" ? [...source] : source.filter(s => s.category === category);
      const effectiveSort = sortBy || (userVault.settings && userVault.settings.sortBy) || "pin_priority";
      if (effectiveSort === "pin_priority") {
        const isPin = (id) => (userVault.pins && userVault.pins.concepts)
          ? userVault.pins.concepts.some(p => (typeof p === 'string' ? p === id : p.id === id))
          : false;
        list.sort((a, b) => (isPin(b.id) ? 1 : 0) - (isPin(a.id) ? 1 : 0));
      }
      return list;
    },

    getYears: () => {
      const years = Array.from(new Set(allQuestions.map(q => q.year)));
      return years.sort().reverse();
    },

    getSubjects: () => {
      return [
        { id: "all", name: "সকল বিষয় (All Subjects)", icon: "" },
        { id: "bangla", name: "বাংলা (Bangla)", icon: "" },
        { id: "english", name: "ইংরেজি (English)", icon: "" },
        { id: "gk", name: "সাধারণ জ্ঞান (General Knowledge)", icon: "" }
      ];
    },

    getStats: () => {
      const total = allQuestions.length;
      const banglaCount = allQuestions.filter(q => q.subject === 'bangla').length;
      const englishCount = allQuestions.filter(q => q.subject === 'english').length;
      const gkCount = allQuestions.filter(q => q.subject === 'gk').length;
      const pinnedCount = userVault.pins
        ? ((userVault.pins.chapters || []).length + (userVault.pins.questions || []).length + (userVault.pins.concepts || []).length)
        : 0;
      return {
        total,
        banglaCount,
        englishCount,
        gkCount,
        bookmarksCount: userVault.bookmarks.length,
        pinnedCount,
        examsTaken: userVault.examHistory.length,
        userStats: userVault.stats
      };
    },

    // Vault & User state methods
    isBookmarked: (id) => userVault.bookmarks.includes(id),

    toggleBookmark: (id) => {
      const idx = userVault.bookmarks.indexOf(id);
      if (idx > -1) {
        userVault.bookmarks.splice(idx, 1);
      } else {
        userVault.bookmarks.push(id);
      }
      saveVault();
      return userVault.bookmarks.includes(id);
    },

    getBookmarks: () => {
      return allQuestions.filter(q => userVault.bookmarks.includes(q.id));
    },

    recordAnswer: (qId, isCorrect) => {
      userVault.completedQuestions[qId] = isCorrect;
      userVault.stats.totalAnswered++;
      if (isCorrect) {
        userVault.stats.totalCorrect++;
      } else {
        userVault.stats.totalWrong++;
      }
      saveVault();
    },

    updateStreak: () => {
      const today = new Date().toISOString().split('T')[0];
      let streakUpdated = false;
      if (!userVault.stats.lastStudyDate) {
        userVault.stats.lastStudyDate = today;
        userVault.stats.studyStreak = 1;
        streakUpdated = true;
      } else if (userVault.stats.lastStudyDate !== today) {
        const last = new Date(userVault.stats.lastStudyDate);
        const now = new Date(today);
        const diffDays = Math.round((now - last) / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
          userVault.stats.studyStreak = (userVault.stats.studyStreak || 0) + 1;
        } else if (diffDays > 1) {
          userVault.stats.studyStreak = 1;
        }
        userVault.stats.lastStudyDate = today;
        streakUpdated = true;
      }
      if (streakUpdated) saveVault();
      return {
        streak: userVault.stats.studyStreak || 1,
        isNewDay: streakUpdated
      };
    },

    saveExamResult: (result) => {
      userVault.examHistory.unshift({
        id: "exam_" + Date.now(),
        date: new Date().toISOString(),
        score: result.score,
        total: result.total,
        correct: result.correct,
        wrong: result.wrong,
        unattempted: (result.unattempted !== undefined) ? result.unattempted : Math.max(0, result.total - result.correct - result.wrong),
        negativeMarks: result.negativeMarks || 0,
        timeTaken: result.timeTaken,
        year: result.year,
        unit: result.unit,
        subject: result.subject,
        title: result.title || "ঢাবি মডেল টেস্ট",
        testType: result.testType || "full",
        reviewItems: result.reviewItems || []
      });
      if (userVault.examHistory.length > 50) {
        userVault.examHistory.pop();
      }
      saveVault();
    },

    getExamHistory: () => userVault.examHistory,

    saveCustomNote: (qId, note) => {
      if (!note || note.trim() === "") {
        delete userVault.customNotes[qId];
      } else {
        userVault.customNotes[qId] = note.trim();
      }
      saveVault();
    },

    getCustomNote: (qId) => userVault.customNotes[qId] || "",

    getSettings: () => userVault.settings,

    updateSettings: (newSettings) => {
      userVault.settings = Object.assign(userVault.settings, newSettings);
      saveVault();
      return userVault.settings;
    },

    // Pin Management (Chapters, Questions, Concepts)
    isPinned: (type, id) => {
      if (!userVault.pins || !userVault.pins[type]) return false;
      return userVault.pins[type].some(p => (typeof p === 'string' ? p === id : p.id === id));
    },

    togglePin: (type, id, title = '', meta = {}) => {
      if (!userVault.pins) userVault.pins = { chapters: [], questions: [], concepts: [] };
      if (!userVault.pins[type]) userVault.pins[type] = [];
      const list = userVault.pins[type];
      const idx = list.findIndex(p => (typeof p === 'string' ? p === id : p.id === id));
      let isPinned = false;
      if (idx > -1) {
        list.splice(idx, 1);
        isPinned = false;
      } else {
        list.push({
          id,
          title: title || id,
          meta: meta || {},
          pinnedAt: new Date().toISOString()
        });
        isPinned = true;
      }
      saveVault();
      return isPinned;
    },

    unpinItem: (type, id) => {
      if (!userVault.pins || !userVault.pins[type]) return false;
      const list = userVault.pins[type];
      const idx = list.findIndex(p => (typeof p === 'string' ? p === id : p.id === id));
      if (idx > -1) {
        list.splice(idx, 1);
        saveVault();
        return true;
      }
      return false;
    },

    getPins: (type = null) => {
      if (!userVault.pins) userVault.pins = { chapters: [], questions: [], concepts: [] };
      if (type) return userVault.pins[type] || [];
      return userVault.pins;
    },

    getPinnedCount: () => {
      if (!userVault.pins) return 0;
      const c = (userVault.pins.chapters || []).length;
      const q = (userVault.pins.questions || []).length;
      const con = (userVault.pins.concepts || []).length;
      return c + q + con;
    },

    getSortBy: () => {
      return (userVault.settings && userVault.settings.sortBy) || "pin_priority";
    },

    setSortBy: (sortBy) => {
      if (!userVault.settings) userVault.settings = {};
      userVault.settings.sortBy = sortBy;
      saveVault();
      return sortBy;
    },

    // User Vault & Sync Integration
    getUserVault: () => userVault,

    getLocalUser: () => userVault.activeUser || null,

    registerLocalUser: (username, displayName) => {
      if (!userVault.localUsers) userVault.localUsers = [];
      const clean = (username || '').trim().toLowerCase();
      let existing = userVault.localUsers.find(u => u.username === clean);
      if (existing) {
        return { success: false, message: "এই নামে ইতিমধ্যে লোকাল অ্যাকাউন্ট তৈরি করা আছে। লগইন করো।" };
      }
      const newUser = {
        id: 'usr_local_' + Date.now(),
        username: clean,
        displayName: displayName && displayName.trim() ? displayName.trim() : username.trim(),
        createdAt: new Date().toISOString(),
        isLocalVault: true
      };
      userVault.localUsers.push(newUser);
      userVault.activeUser = newUser;
      saveVault();
      return { success: true, user: newUser };
    },

    loginLocalUser: (username) => {
      if (!userVault.localUsers) userVault.localUsers = [];
      const clean = (username || '').trim().toLowerCase();
      let user = userVault.localUsers.find(u => u.username === clean);
      if (!user) {
        user = {
          id: 'usr_local_' + Date.now(),
          username: clean,
          displayName: username.trim(),
          authProvider: 'standard',
          createdAt: new Date().toISOString(),
          isLocalVault: true
        };
        userVault.localUsers.push(user);
      }
      userVault.activeUser = user;
      saveVault();
      return { success: true, user };
    },

    socialLoginLocal: (provider, profile) => {
      if (!userVault.localUsers) userVault.localUsers = [];
      const idStr = profile.id || profile.googleId || profile.email || Date.now().toString();
      const username = `${provider}_${idStr.replace(/[^a-zA-Z0-9_]/g, '_').toLowerCase()}`;
      let user = userVault.localUsers.find(u => u.username === username);
      if (!user) {
        user = {
          id: 'usr_' + provider + '_' + Date.now(),
          username,
          displayName: profile.name || profile.displayName || `${provider.toUpperCase()} Student`,
          email: profile.email || null,
          picture: profile.picture || null,
          authProvider: provider,
          createdAt: new Date().toISOString(),
          isLocalVault: true
        };
        userVault.localUsers.push(user);
      } else {
        if (profile.name) user.displayName = profile.name;
        if (profile.picture) user.picture = profile.picture;
      }
      userVault.activeUser = user;
      saveVault();
      return { success: true, user };
    },

    phoneLoginLocal: (phone, displayName) => {
      if (!userVault.localUsers) userVault.localUsers = [];
      const cleanPhone = (phone || '').replace(/[^0-9]/g, '');
      const username = 'phone_' + cleanPhone;
      let user = userVault.localUsers.find(u => u.username === username);
      if (!user) {
        user = {
          id: 'usr_phone_' + Date.now(),
          username,
          displayName: displayName && displayName.trim() ? displayName.trim() : `শিক্ষার্থী (${cleanPhone.slice(-4)})`,
          phone: cleanPhone,
          authProvider: 'phone',
          createdAt: new Date().toISOString(),
          isLocalVault: true
        };
        userVault.localUsers.push(user);
      } else {
        if (displayName && displayName.trim()) user.displayName = displayName.trim();
      }
      userVault.activeUser = user;
      saveVault();
      return { success: true, user };
    },

    setLocalUser: (user) => {
      if (!user || !user.username) return null;
      if (!userVault.localUsers) userVault.localUsers = [];
      const idx = userVault.localUsers.findIndex(u => u.username === user.username);
      const normalized = { ...user };
      if (idx > -1) {
        userVault.localUsers[idx] = { ...userVault.localUsers[idx], ...normalized };
      } else {
        userVault.localUsers.push(normalized);
      }
      userVault.activeUser = userVault.localUsers[idx > -1 ? idx : userVault.localUsers.length - 1];
      saveVault();
      return userVault.activeUser;
    },

    logoutLocalUser: () => {
      userVault.activeUser = null;
      saveVault();
    },

    mergeVault: (serverVault) => {
      if (!serverVault) return userVault;
      if (serverVault.pins) {
        ['chapters', 'questions', 'concepts'].forEach(t => {
          const localList = userVault.pins[t] || [];
          const serverList = serverVault.pins[t] || [];
          const map = new Map();
          localList.forEach(item => {
            const id = typeof item === 'string' ? item : item.id;
            map.set(id, typeof item === 'string' ? { id, title: id, pinnedAt: new Date().toISOString() } : item);
          });
          serverList.forEach(item => {
            const id = typeof item === 'string' ? item : item.id;
            if (!map.has(id)) {
              map.set(id, typeof item === 'string' ? { id, title: id, pinnedAt: new Date().toISOString() } : item);
            }
          });
          userVault.pins[t] = Array.from(map.values());
        });
      }
      if (Array.isArray(serverVault.bookmarks)) {
        userVault.bookmarks = Array.from(new Set([...userVault.bookmarks, ...serverVault.bookmarks]));
      }
      if (serverVault.customNotes) {
        userVault.customNotes = Object.assign({}, serverVault.customNotes, userVault.customNotes);
      }
      if (Array.isArray(serverVault.completedDays)) {
        userVault.completedDays = Array.from(new Set([...userVault.completedDays, ...serverVault.completedDays]));
      }
      if (serverVault.completedQuestions && typeof serverVault.completedQuestions === 'object') {
        userVault.completedQuestions = Object.assign({}, serverVault.completedQuestions, userVault.completedQuestions || {});
      }
      if (Array.isArray(serverVault.examHistory)) {
        const examMap = new Map();
        userVault.examHistory.forEach(e => examMap.set(e.id || e.date, e));
        serverVault.examHistory.forEach(e => {
          const key = e.id || e.date;
          if (!examMap.has(key)) examMap.set(key, e);
        });
        userVault.examHistory = Array.from(examMap.values());
      }
      if (serverVault.stats && typeof serverVault.stats === 'object') {
        if (!userVault.stats) userVault.stats = {};
        userVault.stats = {
          totalAnswered: Math.max(userVault.stats.totalAnswered || 0, serverVault.stats.totalAnswered || 0),
          totalCorrect: Math.max(userVault.stats.totalCorrect || 0, serverVault.stats.totalCorrect || 0),
          totalWrong: Math.max(userVault.stats.totalWrong || 0, serverVault.stats.totalWrong || 0),
          studyStreak: Math.max(userVault.stats.studyStreak || 1, serverVault.stats.studyStreak || 1),
          lastStudyDate: userVault.stats.lastStudyDate || serverVault.stats.lastStudyDate || new Date().toISOString().split('T')[0]
        };
      }
      if (serverVault.settings) {
        userVault.settings = Object.assign({}, userVault.settings, serverVault.settings);
      }
      saveVault();
      return userVault;
    },

    // OTA Live Content & Dataset Patching
    applyOtaBundle: (bundle) => {
      try {
        if (!bundle || typeof bundle !== 'object') return false;
        const d = bundle.data || bundle;
        const nextQuestions = [];
        if (Array.isArray(d.QUESTIONS_2020_2025)) {
          nextQuestions.push(...d.QUESTIONS_2020_2025);
          if (typeof window !== 'undefined') window.QUESTIONS_2020_2025 = d.QUESTIONS_2020_2025;
        } else if (typeof QUESTIONS_2020_2025 !== 'undefined') {
          nextQuestions.push(...QUESTIONS_2020_2025);
        }
        if (Array.isArray(d.QUESTIONS_2015_2019)) {
          nextQuestions.push(...d.QUESTIONS_2015_2019);
          if (typeof window !== 'undefined') window.QUESTIONS_2015_2019 = d.QUESTIONS_2015_2019;
        } else if (typeof QUESTIONS_2015_2019 !== 'undefined') {
          nextQuestions.push(...QUESTIONS_2015_2019);
        }
        if (Array.isArray(d.QUESTIONS_2008_2014)) {
          nextQuestions.push(...d.QUESTIONS_2008_2014);
          if (typeof window !== 'undefined') window.QUESTIONS_2008_2014 = d.QUESTIONS_2008_2014;
        } else if (typeof QUESTIONS_2008_2014 !== 'undefined') {
          nextQuestions.push(...QUESTIONS_2008_2014);
        }
        if (nextQuestions.length > 0) {
          allQuestions = nextQuestions;
        }
        if (Array.isArray(d.ROUTINE_DATA)) {
          routineData = d.ROUTINE_DATA;
          if (typeof window !== 'undefined') window.ROUTINE_DATA = d.ROUTINE_DATA;
        }
        if (d.MEGA_BOOK_LIBRARY && typeof d.MEGA_BOOK_LIBRARY === 'object') {
          megaLibrary = d.MEGA_BOOK_LIBRARY;
          if (typeof window !== 'undefined') window.MEGA_BOOK_LIBRARY = d.MEGA_BOOK_LIBRARY;
        }
        if (d.CHAPTER_DRILLS && typeof d.CHAPTER_DRILLS === 'object') {
          chapterDrillsData = d.CHAPTER_DRILLS;
          if (typeof window !== 'undefined') window.CHAPTER_DRILLS = d.CHAPTER_DRILLS;
        }
        const nextMasterSlides = Array.isArray(d.MASTER_CONCEPT_SLIDES)
          ? d.MASTER_CONCEPT_SLIDES
          : (Array.isArray(d.MASTER_SLIDES) ? d.MASTER_SLIDES : null);
        if (nextMasterSlides && nextMasterSlides.length > 0) {
          masterConceptSlides = nextMasterSlides;
          if (typeof window !== 'undefined') window.MASTER_CONCEPT_SLIDES = nextMasterSlides;
        }
        if (d.BANGLA_FULL_TEXTS && typeof d.BANGLA_FULL_TEXTS === 'object') {
          banglaFullTexts = d.BANGLA_FULL_TEXTS;
          if (typeof window !== 'undefined') window.BANGLA_FULL_TEXTS = d.BANGLA_FULL_TEXTS;
        }
        baseQuestions = [...allQuestions];
        baseRoutineData = Array.isArray(routineData) ? [...routineData] : [];
        baseMegaModules = (megaLibrary && Array.isArray(megaLibrary.modules)) ? [...megaLibrary.modules] : [];
        baseMasterSlides = Array.isArray(masterConceptSlides) ? [...masterConceptSlides] : [];
        return true;
      } catch (e) {
        console.warn("Failed to apply OTA bundle:", e);
        return false;
      }
    },

    applyCmsOverlay: (cms) => {
      if (!cms || typeof cms !== 'object') return false;
      const deleted = cms.deletedIds || {};

      // 1. Questions
      const delQ = new Set((deleted.questions || []).map(String));
      let nextQuestions = baseQuestions.filter(q => q && !delQ.has(String(q.id)));
      if (Array.isArray(cms.questions)) {
        cms.questions.forEach(cq => {
          if (!cq || !cq.id) return;
          const normQ = {
            unit: 'B',
            type: 'mcq',
            ...cq
          };
          const idx = nextQuestions.findIndex(q => String(q.id) === String(normQ.id));
          if (idx >= 0) nextQuestions[idx] = normQ;
          else nextQuestions.unshift(normQ);
        });
      }
      allQuestions = nextQuestions;

      // 2. Book Notes / Modules
      const delB = new Set((deleted.books || []).map(String));
      let nextModules = baseMegaModules.filter(m => m && !delB.has(String(m.id)));
      if (Array.isArray(cms.books)) {
        cms.books.forEach(cb => {
          if (!cb || !cb.id) return;
          const subj = cb.subject || 'bangla';
          const bookId = cb.bookId || (subj === 'english' ? 'book_english' : (subj === 'gk' ? 'book_gk' : 'book_bangla'));
          const normMod = {
            id: cb.id,
            bookId,
            day: cb.day || 1,
            title: cb.title || 'CMS Note',
            subtitle: cb.subtitle || 'Admin CMS Study Note',
            icon: cb.icon || '',
            tag: cb.tag || (subj === 'english' ? 'English CMS' : (subj === 'gk' ? 'GK CMS' : 'বাংলা CMS')),
            paper: cb.paper || '1st',
            subCategory: cb.subCategory || (subj === 'bangla' ? 'prose' : subj),
            content: cb.content || '',
            slides: Array.isArray(cb.slides) && cb.slides.length ? cb.slides : [{
              id: `${cb.id}_s1`,
              type: 'lecture',
              badgeText: 'CMS Note',
              subject: subj,
              topic: cb.title || 'CMS Note',
              title: cb.title || 'CMS Note',
              subtitle: cb.subtitle || '',
              highlights: [],
              bodyHtml: `<div style="line-height:1.7;font-size:14px;">${cb.content || ''}</div>`
            }]
          };
          const idx = nextModules.findIndex(m => String(m.id) === String(normMod.id));
          if (idx >= 0) nextModules[idx] = normMod;
          else nextModules.unshift(normMod);
        });
      }
      megaLibrary = {
        books: (megaLibrary && Array.isArray(megaLibrary.books)) ? megaLibrary.books : [],
        modules: nextModules
      };

      // 3. Routine Days
      const delR = new Set((deleted.routine || []).map(String));
      let nextRoutine = baseRoutineData.filter(r => r && !delR.has(String(r.id || r.day)));
      if (Array.isArray(cms.routine)) {
        cms.routine.forEach(cr => {
          if (!cr) return;
          const dayNum = parseInt(cr.day || 1, 10) || 1;
          const tasksArr = Array.isArray(cr.tasks) ? cr.tasks : [];
          const existingIdx = nextRoutine.findIndex(r => (cr.id && String(r.id) === String(cr.id)) || Number(r.day) === dayNum);
          if (existingIdx >= 0) {
            const baseDay = Object.assign({}, nextRoutine[existingIdx]);
            baseDay.id = cr.id || baseDay.id || `day_${dayNum}`;
            if (cr.topic) baseDay.title = cr.topic;
            if (tasksArr.length) {
              baseDay.bangla = Object.assign({}, baseDay.bangla || {}, {
                topic: cr.topic || (baseDay.bangla && baseDay.bangla.topic) || '',
                highlights: tasksArr
              });
            }
            nextRoutine[existingIdx] = baseDay;
          } else {
            nextRoutine.push({
              id: cr.id || `day_${dayNum}`,
              day: dayNum,
              title: cr.topic || `Day ${dayNum}`,
              badge: `Day ${dayNum} • CMS`,
              schedule: {
                morning: tasksArr[0] || cr.topic || '',
                midday: tasksArr[1] || '',
                evening: tasksArr[2] || '',
                night: tasksArr[3] || ''
              },
              bangla: { topic: cr.topic || '', highlights: tasksArr, notes: '', duAnalysis: [], traps: [] },
              english: { topic: cr.topic || '', rules: [], memorizeList: [], duTraps: [], highlights: tasksArr },
              gk: { topic: cr.topic || '', highlights: tasksArr, notes: '' }
            });
          }
        });
      }
      routineData = nextRoutine;

      // 4. Master Concept Slides
      const delS = new Set((deleted.slides || []).map(String));
      let nextSlides = baseMasterSlides.filter(s => s && !delS.has(String(s.id)));
      if (Array.isArray(cms.slides)) {
        cms.slides.forEach(cs => {
          if (!cs || !cs.id) return;
          const cat = cs.category || cs.subject || 'bangla';
          const normSlide = {
            id: cs.id,
            category: cat,
            title: cs.title || 'CMS Concept Slide',
            subtitle: cs.subtitle || 'Admin CMS Concept',
            icon: cs.icon || '',
            badge: cs.badge || 'CMS Concept',
            summary: cs.summary || cs.body || '',
            content: cs.content && typeof cs.content === 'object' ? cs.content : {
              ruleTitle: cs.title || 'Concept Summary',
              explanation: cs.body || '',
              cards: cs.body ? [{ type: 'highlight', title: cs.title || 'Key Point', text: cs.body }] : [],
              proTip: ''
            }
          };
          const idx = nextSlides.findIndex(s => String(s.id) === String(normSlide.id));
          if (idx >= 0) nextSlides[idx] = normSlide;
          else nextSlides.unshift(normSlide);
        });
      }
      masterConceptSlides = nextSlides;
      return true;
    },

    // Backup & Restore
    exportBackup: () => {
      const exportData = {
        app: "DU_ADMISSION_MASTER_BACKUP",
        version: "2.5.0",
        timestamp: new Date().toISOString(),
        vault: userVault
      };
      return JSON.stringify(exportData, null, 2);
    },

    importBackup: (jsonStr) => {
      try {
        const parsed = JSON.parse(jsonStr);
        if (parsed.app === "DU_ADMISSION_MASTER_BACKUP" && parsed.vault) {
          userVault = parsed.vault;
          saveVault();
          return { success: true, message: "ডেটা সফলভাবে রিস্টোর হয়েছে!" };
        } else {
          return { success: false, message: "অকার্যকর ব্যাকআপ ফাইল ফরম্যাট!" };
        }
      } catch (e) {
        return { success: false, message: "ফাইল রিড করতে ব্যর্থ হয়েছে: " + e.message };
      }
    }
  };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { DUBankDB };
}
