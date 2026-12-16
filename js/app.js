// ==========================================================================
// ঢাকা বিশ্ববিদ্যালয় ভর্তি পরীক্ষা প্রশ্নব্যাংক (DU Admission Master)
// মূল অ্যাপ্লিকেশন কন্ট্রোলার (App Controller)
// ==========================================================================

const App = (() => {
  // Application State
  const state = {
    currentMode: "routine", // "routine" | "library" | "study" | "exam" | "concepts" | "bookmarks"
    slideReturnMode: null, // "routine" | "library" | null (origin view when entering slides/MCQs)
    currentDeckType: "day", // "day" | "books" | "bank" | "concepts"
    selectedDeckDay: 1,
    selectedDeckModule: "mod_bn_01",
    selectedDeckBookFilter: "book_bangla",
    currentQuestions: [],
    currentIndex: 0,
    selectedRoutineDay: 1,
    selectedRoutineSubject: "bangla", // "bangla" | "english" | "gk" | "practice"
    selectedLibraryBook: "book_bangla",
    selectedDedicatedChapter: "mod_bn_01",
    libraryPaper: "1st",
    librarySubCategory: "prose",
    storyViewTab: "full_story", // "full_story" | "slides"
    storyPageNum: 1,
    selectedLibrarySubCategory: "all",
    librarySearchQuery: "",
    currentFilters: {
      year: "all",
      unit: "all",
      subject: "all",
      topic: "all",
      questionType: "all",
      search: "",
      bookmarkedOnly: false,
      sortBy: "pin_priority"
    },
    auth: {
      token: null,
      user: null,
      isOnline: false,
      serverInfo: null
    },
    pinnedTabFilter: "all",
    authModalTab: "login",
    exam: {
      active: false,
      durationMinutes: 45,
      remainingSeconds: 45 * 60,
      timerInterval: null,
      userAnswers: {}, // { qId: selectedOptionIndex }
      submitted: false
    },
    audioSynthesis: null,
    audioPlaying: false,
    ota: {
      bundledVersion: (typeof window !== "undefined" && window.__DU_BUNDLED_VERSION__) ? window.__DU_BUNDLED_VERSION__ : "3.0.35",
      bundledBuild: (typeof window !== "undefined" && window.__DU_BUNDLED_BUILD__) ? Number(window.__DU_BUNDLED_BUILD__) : 335,
      currentVersion: (typeof window !== "undefined" && (window.__DU_OTA_BOOTED__ || window.__DU_BUNDLED_VERSION__)) ? (window.__DU_OTA_BOOTED__ || window.__DU_BUNDLED_VERSION__) : "3.0.35",
      currentBuild: (typeof window !== "undefined" && (window.__DU_OTA_BOOTED_BUILD__ || window.__DU_BUNDLED_BUILD__)) ? Number(window.__DU_OTA_BOOTED_BUILD__ || window.__DU_BUNDLED_BUILD__) : 335,
      defaultBaseUrl: "https://du.mahmod.workers.dev",
      availableUpdate: null,
      dismissedThisSession: false,
      splashDone: false,
      isUpdating: false
    }
  };

  function stripLeadingBullet(text) {
    return String(text || "").replace(/^\s*(?:[•●▪▸▹◦]|[-*]\s+)\s*/, "");
  }

  function cleanBodyHtmlBullets(html) {
    return String(html || "").replace(/(<li[^>]*>(?:\s*<(?:strong|b|em|i|span)[^>]*>)*)\s*(?:[•●▪▸▹◦]|[-*]\s+)\s*/gi, "$1");
  }

  function isBodyHtmlRedundant(slide) {
    if (!slide || !slide.bodyHtml) return true;
    const norm = s => String(s || "")
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/gi, " ")
      .replace(/[•●▪▸▹◦]/g, " ")
      .replace(/\s+/g, " ")
      .replace(/^[\-\*\s]+/, "")
      .trim();
    const bodyText = norm(slide.bodyHtml);
    if (!bodyText) return true;
    const checkList = (arr) => {
      if (!Array.isArray(arr) || arr.length === 0) return false;
      const items = arr.map(norm).filter(Boolean);
      if (items.length === 0 || !items.every(item => bodyText.includes(item))) return false;
      let rem = bodyText;
      for (const item of items) rem = rem.replace(item, "");
      rem = rem.replace(/[•●▪▸▹◦\-\*\s]+/g, "").trim();
      return rem.length === 0;
    };
    return checkList(slide.highlights) || checkList(slide.traps);
  }

  // Sound Synthesizer via Web Audio API (Zero external assets required)
  const SoundFX = (() => {
    let ctx = null;
    function getContext() {
      if (!ctx && typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext)) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (ctx && ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    return {
      playClick: () => {
        const settings = DUBankDB.getSettings();
        if (!settings.soundEnabled) return;
        const c = getContext();
        if (!c) return;
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(600, c.currentTime);
        osc.frequency.exponentialRampToValueAtTime(300, c.currentTime + 0.04);
        gain.gain.setValueAtTime(0.12, c.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, c.currentTime + 0.04);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start();
        osc.stop(c.currentTime + 0.04);
      },

      playCorrect: () => {
        const settings = DUBankDB.getSettings();
        if (!settings.soundEnabled) return;
        const c = getContext();
        if (!c) return;
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(523.25, c.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, c.currentTime + 0.08); // E5
        osc.frequency.setValueAtTime(783.99, c.currentTime + 0.16); // G5
        gain.gain.setValueAtTime(0.15, c.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, c.currentTime + 0.3);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start();
        osc.stop(c.currentTime + 0.3);
      },

      playWrong: () => {
        const settings = DUBankDB.getSettings();
        if (!settings.soundEnabled) return;
        const c = getContext();
        if (!c) return;
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(220, c.currentTime);
        osc.frequency.linearRampToValueAtTime(150, c.currentTime + 0.18);
        gain.gain.setValueAtTime(0.12, c.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, c.currentTime + 0.18);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start();
        osc.stop(c.currentTime + 0.18);
      }
    };
  })();

  // ==========================================================================
  // PWA & LIVE IN-APP AUTO-UPDATE ENGINE
  // ==========================================================================
  let deferredInstallPrompt = null;
  let waitingWorker = null;

  if (typeof window !== 'undefined') {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      console.log("PWA install prompt captured");
      const installBanner = document.getElementById("androidInstallBanner");
      if (installBanner) installBanner.style.display = "block";
    });
  }

  function promptInstallPWA() {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      deferredInstallPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
          showToast("DU Admission Master অ্যাপ সফলভাবে ইনস্টল হয়েছে!", "");
        }
        deferredInstallPrompt = null;
      });
    } else {
      showToast("ইনস্টল করতে ব্রাউজার মেনু থেকে 'Add to Home Screen' বা 'Install App' চাপো!", "");
    }
  }

  function setupServiceWorkerUpdate() {
    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator && typeof navigator.serviceWorker.register === 'function') {
      navigator.serviceWorker.register('./sw.js').then((reg) => {
        // Check for updates on interval and on focus
        setInterval(() => { reg.update().catch(() => {}); }, 60000);
        if (typeof window !== 'undefined') {
          window.addEventListener('focus', () => { reg.update().catch(() => {}); });
        }

        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing;
          if (newWorker) {
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                waitingWorker = newWorker;
                showUpdateBanner();
              }
            });
          }
        });
      }).catch(err => console.warn("SW register error:", err));

      if (navigator.serviceWorker.addEventListener) {
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          if (typeof window !== 'undefined') window.location.reload();
        });
      }
    }
  }

  function showUpdateBanner() {
    const banner = document.getElementById("appUpdateBanner");
    if (banner) {
      banner.style.display = "block";
      SoundFX.playCorrect();
    }
  }

  function dismissUpdateBanner() {
    const banner = document.getElementById("appUpdateBanner");
    if (banner) banner.style.display = "none";
  }

  function applyAppUpdate() {
    if (waitingWorker) {
      waitingWorker.postMessage({ action: 'skipWaiting' });
    } else {
      if (typeof caches !== 'undefined') {
        caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k)))).then(() => {
          if (typeof window !== 'undefined') window.location.reload(true);
        });
      } else {
        if (typeof window !== 'undefined') window.location.reload(true);
      }
    }
  }

  function checkForUpdatesManual() {
    SoundFX.playClick();
    showToast("আপডেট পরীক্ষা করা হচ্ছে...", "");
    checkForOtaUpdate(true).then((found) => {
      if (!found) {
        showToast(`তোমার অ্যাপটি সর্বশেষ ভার্সনে (${state.ota.currentVersion}) চলছে!`, "");
      }
    });
  }

  // ==========================================================================
  // CLOUDFLARE LIVE OTA UPDATE ENGINE (POPUP + LATER + DRAWER MENU + INDEXEDDB)
  // ==========================================================================
  function compareVersions(a, b) {
    const pa = String(a || "0").replace(/^v/i, "").split(".").map(n => parseInt(n, 10) || 0);
    const pb = String(b || "0").replace(/^v/i, "").split(".").map(n => parseInt(n, 10) || 0);
    const len = Math.max(pa.length, pb.length);
    for (let i = 0; i < len; i++) {
      const va = pa[i] || 0;
      const vb = pb[i] || 0;
      if (va > vb) return 1;
      if (va < vb) return -1;
    }
    return 0;
  }

  function getOtaBaseUrl() {
    try {
      if (typeof localStorage !== 'undefined') {
        const override = localStorage.getItem('du_ota_base_url');
        if (override !== null && override !== '') return override.replace(/\/+$/, '');
      }
    } catch (e) {}

    if (typeof window !== 'undefined' && window.location) {
      const host = window.location.hostname || '';
      const proto = window.location.protocol || '';
      if ((proto === 'http:' || proto === 'https:') && (host.endsWith('.workers.dev') || host.endsWith('.pages.dev'))) {
        return '';
      }
    }
    return (state.ota.defaultBaseUrl || '').replace(/\/+$/, '');
  }

  const OtaStore = (() => {
    const DB_NAME = 'du_ota_db';
    const STORE_NAME = 'bundles';
    const KEY = 'latest';
    const META_KEY = 'du_ota_meta';

    function openDb() {
      return new Promise((resolve, reject) => {
        if (typeof indexedDB === 'undefined') return reject(new Error('IndexedDB unavailable'));
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME);
          }
        };
        req.onsuccess = (e) => resolve(e.target.result);
        req.onerror = (e) => reject(e.target.error || new Error('IDB open failed'));
      });
    }

    async function saveBundle(bundle) {
      const meta = {
        version: bundle.version,
        build: bundle.build || 0,
        updatedAt: bundle.updatedAt || new Date().toISOString()
      };
      let persisted = false;

      try {
        const db = await openDb();
        await new Promise((resolve, reject) => {
          const tx = db.transaction(STORE_NAME, 'readwrite');
          tx.objectStore(STORE_NAME).put(bundle, KEY);
          tx.oncomplete = () => resolve();
          tx.onerror = (e) => reject(e.target.error);
        });
        db.close();
        persisted = true;
      } catch (e) {
        try {
          if (typeof localStorage !== 'undefined') {
            const compactBundle = Object.assign({}, bundle);
            delete compactBundle.standaloneHtml;
            localStorage.setItem('du_ota_bundle_fallback', JSON.stringify(compactBundle));
            persisted = true;
          }
        } catch (err) {
          persisted = false;
        }
      }

      if (persisted) {
        try {
          if (typeof localStorage !== 'undefined') {
            localStorage.setItem(META_KEY, JSON.stringify(meta));
          }
        } catch (e) {}
      }
      return persisted;
    }

    async function loadBundle() {
      try {
        const db = await openDb();
        const bundle = await new Promise((resolve, reject) => {
          const tx = db.transaction(STORE_NAME, 'readonly');
          const req = tx.objectStore(STORE_NAME).get(KEY);
          req.onsuccess = () => resolve(req.result || null);
          req.onerror = (e) => reject(e.target.error);
        });
        db.close();
        if (bundle && bundle.version) return bundle;
      } catch (e) {}

      try {
        if (typeof localStorage !== 'undefined') {
          const rawFallback = localStorage.getItem('du_ota_bundle_fallback');
          if (rawFallback) {
            const parsed = JSON.parse(rawFallback);
            if (parsed && parsed.version) return parsed;
          }
        }
      } catch (e) {}

      return null;
    }

    return { saveBundle, loadBundle };
  })();

  function applyOtaCssPatch(cssText) {
    if (!cssText || typeof document === 'undefined') return;
    let styleEl = document.getElementById('otaDynamicStyle');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'otaDynamicStyle';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = cssText;
  }

  function updateDrawerVersionLabel() {
    if (typeof document === 'undefined') return;
    const el = document.getElementById('drawerAppVersionText');
    if (el) {
      el.textContent = `DU Admission Master · v${state.ota.currentVersion}`;
    }
  }

  async function restoreSavedOtaBundle() {
    try {
      if (typeof window !== 'undefined' && window.__DU_OTA_BOOTED__) {
        state.ota.currentVersion = window.__DU_OTA_BOOTED__;
        state.ota.currentBuild = Number(window.__DU_OTA_BOOTED_BUILD__ || state.ota.currentBuild);
        updateDrawerVersionLabel();
        return true;
      }
      const saved = await OtaStore.loadBundle();
      if (!saved || !saved.version) {
        updateDrawerVersionLabel();
        return false;
      }
      const isNewerThanBundled =
        compareVersions(saved.version, state.ota.bundledVersion) > 0 ||
        (compareVersions(saved.version, state.ota.bundledVersion) === 0 && Number(saved.build || 0) > state.ota.bundledBuild);

      if (isNewerThanBundled) {
        state.ota.currentVersion = saved.version;
        state.ota.currentBuild = Number(saved.build || state.ota.bundledBuild);
        if (saved.data) {
          DUBankDB.applyOtaBundle(saved);
          populateFilters();
          loadQuestions();
          renderRoutineView();
          renderLibraryView();
          renderMasterSlides();
        }
        if (saved.cssPatch) {
          applyOtaCssPatch(saved.cssPatch);
        }
      }
      updateDrawerVersionLabel();
      return isNewerThanBundled;
    } catch (e) {
      updateDrawerVersionLabel();
      return false;
    }
  }

  function syncDrawerOtaCard() {
    if (typeof document === 'undefined') return;
    const card = document.getElementById('drawerOtaUpdateCard');
    if (!card) return;
    const info = state.ota.availableUpdate;
    if (!info) {
      card.style.display = 'none';
      return;
    }
    const badge = document.getElementById('drawerOtaVersionBadge');
    const desc = document.getElementById('drawerOtaDesc');
    if (badge) badge.textContent = `v${info.version}`;
    if (desc) desc.textContent = info.releaseNotes || "Update the app to experience the latest features.";
    card.style.display = 'block';
  }

  function showOtaUpdateModal(info) {
    if (typeof document === 'undefined' || !info) return;
    const modal = document.getElementById('otaUpdateModal');
    if (!modal) return;

    const eyebrow = document.getElementById('otaModalEyebrow');
    const title = document.getElementById('otaModalTitle');
    const pill = document.getElementById('otaModalVersionPill');
    const desc = document.getElementById('otaModalDesc');
    const progWrap = document.getElementById('otaUpdateProgressWrap');
    const progFill = document.getElementById('otaProgressFill');
    const nowBtn = document.getElementById('otaUpdateNowBtn');
    const laterBtn = document.getElementById('otaUpdateLaterBtn');

    if (eyebrow) eyebrow.textContent = info.releaseSubtitle || "Explore New Features";
    if (title) title.textContent = info.releaseTitle || "New Update Available!";
    if (pill) pill.textContent = `Version ${info.version}`;
    if (desc) desc.textContent = info.releaseNotes || "Update the app to experience the latest features.";
    if (progWrap) progWrap.style.display = 'none';
    if (progFill) progFill.style.width = '18%';
    if (nowBtn) {
      nowBtn.disabled = false;
      nowBtn.innerHTML = '<span>Update Now</span>';
    }
    if (laterBtn) {
      laterBtn.disabled = false;
      laterBtn.style.display = '';
    }

    modal.style.display = 'flex';
    modal.classList.add('open');
  }

  function hideOtaUpdateModal() {
    if (typeof document === 'undefined') return;
    const modal = document.getElementById('otaUpdateModal');
    if (modal) {
      modal.classList.remove('open');
      modal.style.display = 'none';
    }
  }

  function dismissOtaUpdateForSession() {
    SoundFX.playClick();
    state.ota.dismissedThisSession = true;
    hideOtaUpdateModal();
    syncDrawerOtaCard();
  }

  function maybePresentPendingOtaModal() {
    if (!state.ota.availableUpdate || state.ota.dismissedThisSession) return;
    const loginGate = document.getElementById('appLoginGate');
    const isGateVisible = loginGate && loginGate.style.display !== 'none' && !loginGate.classList.contains('hidden');
    if (isGateVisible) return;
    showOtaUpdateModal(state.ota.availableUpdate);
  }

  async function checkForOtaUpdate(forceShow = false) {
    if (typeof fetch !== 'function') return false;
    try {
      const baseUrl = getOtaBaseUrl();
      const url = `${baseUrl}/version.json?t=${Date.now()}`;
      const res = await fetch(url, { cache: 'no-store' });
      if (!res || !res.ok) return false;
      const remote = await res.json();
      if (!remote || !remote.version) return false;

      const isNewer =
        compareVersions(remote.version, state.ota.currentVersion) > 0 ||
        (compareVersions(remote.version, state.ota.currentVersion) === 0 && Number(remote.build || 0) > state.ota.currentBuild);

      if (!isNewer) {
        state.ota.availableUpdate = null;
        syncDrawerOtaCard();
        return false;
      }

      state.ota.availableUpdate = remote;
      syncDrawerOtaCard();

      if (forceShow) {
        state.ota.dismissedThisSession = false;
        showOtaUpdateModal(remote);
      } else if (state.ota.splashDone && !state.ota.dismissedThisSession) {
        maybePresentPendingOtaModal();
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  async function startOtaUpdate() {
    if (state.ota.isUpdating) return;
    const info = state.ota.availableUpdate;
    if (!info) return;

    state.ota.isUpdating = true;
    SoundFX.playClick();

    const progWrap = document.getElementById('otaUpdateProgressWrap');
    const progFill = document.getElementById('otaProgressFill');
    const progText = document.getElementById('otaProgressText');
    const nowBtn = document.getElementById('otaUpdateNowBtn');
    const laterBtn = document.getElementById('otaUpdateLaterBtn');
    const drawerBtn = document.getElementById('drawerOtaUpdateBtn');

    if (progWrap) progWrap.style.display = 'block';
    if (progFill) progFill.style.width = '28%';
    if (progText) progText.textContent = 'Downloading update...';
    if (nowBtn) {
      nowBtn.disabled = true;
      nowBtn.innerHTML = '<span>Updating...</span>';
    }
    if (laterBtn) laterBtn.disabled = true;
    if (drawerBtn) {
      drawerBtn.disabled = true;
      drawerBtn.innerHTML = '<span>Updating...</span>';
    }

    try {
      const baseUrl = getOtaBaseUrl();
      const rawBundlePath = info.bundleUrl || 'ota_bundle.json';
      const bundleUrl = /^https?:\/\//i.test(rawBundlePath)
        ? `${rawBundlePath}${rawBundlePath.includes('?') ? '&' : '?'}t=${Date.now()}`
        : `${baseUrl}/${rawBundlePath.replace(/^\/+/, '')}?t=${Date.now()}`;

      const res = await fetch(bundleUrl, { cache: 'no-store' });
      if (!res || !res.ok) throw new Error(`HTTP ${res ? res.status : 'error'}`);

      if (progFill) progFill.style.width = '68%';
      if (progText) progText.textContent = 'Installing new features...';

      const bundle = await res.json();
      if (!bundle || !bundle.version) bundle.version = info.version;
      if (!bundle.build) bundle.build = info.build || state.ota.currentBuild + 1;

      const savedOk = await OtaStore.saveBundle(bundle);
      if (!savedOk) {
        throw new Error('Failed to persist OTA bundle');
      }
      if (typeof caches !== 'undefined') {
        try {
          const keys = await caches.keys();
          await Promise.all(keys.map(k => caches.delete(k)));
        } catch (e) {}
      }
      if (bundle.data) {
        DUBankDB.applyOtaBundle(bundle);
      }
      if (bundle.cssPatch) {
        applyOtaCssPatch(bundle.cssPatch);
      }

      if (progFill) progFill.style.width = '100%';
      if (progText) progText.textContent = 'Update completed!';

      state.ota.currentVersion = bundle.version;
      state.ota.currentBuild = Number(bundle.build || state.ota.currentBuild);
      state.ota.availableUpdate = null;
      state.ota.dismissedThisSession = false;

      updateDrawerVersionLabel();
      syncDrawerOtaCard();
      populateFilters();
      loadQuestions();
      renderRoutineView();
      renderLibraryView();
      renderMasterSlides();

      SoundFX.playCorrect();
      showToast(`App updated successfully to v${bundle.version}!`, "");

      setTimeout(() => {
        hideOtaUpdateModal();
        closeDrawer();
        state.ota.isUpdating = false;
        if (typeof window !== 'undefined' && window.location && typeof window.location.reload === 'function') {
          try {
            window.location.reload();
          } catch (e) {}
        }
      }, 650);
    } catch (err) {
      state.ota.isUpdating = false;
      if (progText) progText.textContent = 'Update failed! Please check your internet connection.';
      if (nowBtn) {
        nowBtn.disabled = false;
        nowBtn.innerHTML = '<span>Retry Update</span>';
      }
      if (laterBtn) laterBtn.disabled = false;
      if (drawerBtn) {
        drawerBtn.disabled = false;
        drawerBtn.innerHTML = '<span>Update Now</span>';
      }
      showToast("Could not download update. Please try again.", "");
    }
  }

  // Toast System
  function showToast(message, icon = "") {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(10px)";
      setTimeout(() => toast.remove(), 250);
    }, 2800);
  }

  // DOM Elements Cache
  const DOM = {};

  function cacheDOM() {
    DOM.themeToggle = document.getElementById("themeToggleBtn");
    DOM.menuToggle = document.getElementById("menuToggleBtn");
    DOM.drawerBackdrop = document.getElementById("drawerBackdrop");
    DOM.drawerCloseBtn = document.getElementById("drawerCloseBtn");

    // Header Server Status
    DOM.headerServerStatus = document.getElementById("headerServerStatus");
    DOM.headerStatusDot = document.getElementById("headerStatusDot");
    DOM.headerStatusText = document.getElementById("headerStatusText");

    // Drawer Filters, Sorting & Search
    DOM.filterYear = document.getElementById("filterYear");
    DOM.filterUnit = document.getElementById("filterUnit");
    DOM.filterSubject = document.getElementById("filterSubject");
    DOM.filterSortBy = document.getElementById("filterSortBy");
    DOM.drawerSearchInput = document.getElementById("drawerSearchInput");
    DOM.activeFilterBadge = document.getElementById("activeFilterBadge");
    DOM.drawerBookmarksCount = document.getElementById("drawerBookmarksCount");
    DOM.drawerPinnedCount = document.getElementById("drawerPinnedCount");
    DOM.drawerPinnedList = document.getElementById("drawerPinnedList");
    DOM.drawerAccountContent = document.getElementById("drawerAccountContent");
    DOM.drawerStatusDot = document.getElementById("drawerStatusDot");
    DOM.drawerStatusText = document.getElementById("drawerStatusText");

    // Mode Buttons
    DOM.modeTabs = document.querySelectorAll(".mode-tab-btn");

    // Slide View Elements
    DOM.routineWorkspace = document.getElementById("routineWorkspace");
    DOM.libraryWorkspace = document.getElementById("libraryWorkspace");
    DOM.slideWorkspace = document.getElementById("slideWorkspace");
    DOM.masterConceptsView = document.getElementById("masterConceptsView");
    DOM.examWorkspace = document.getElementById("examWorkspace");

    DOM.slideCounter = document.getElementById("slideCounter");
    DOM.slideProgressBar = document.getElementById("slideProgressBar");
    DOM.slideCard = document.getElementById("slideCard");

    // Navigation Buttons
    DOM.prevBtn = document.getElementById("prevSlideBtn");
    DOM.nextBtn = document.getElementById("nextSlideBtn");
    DOM.toggleExplainBtn = document.getElementById("toggleExplainBtn");
    DOM.bookmarkSlideBtn = document.getElementById("bookmarkSlideBtn");
    DOM.shareSlideBtn = document.getElementById("shareSlideBtn");
    DOM.audioTtsBtn = document.getElementById("audioTtsBtn");

    // Modals & Startup Overlays
    DOM.resultModal = document.getElementById("resultModal");
    DOM.closeModalBtn = document.getElementById("closeModalBtn");
    DOM.authModal = document.getElementById("authModal");
    DOM.phoneGuideModal = document.getElementById("phoneGuideModal");
    DOM.phoneGuideIpText = document.getElementById("phoneGuideIpText");
    DOM.appSplashScreen = document.getElementById("appSplashScreen");
    DOM.appLoginGate = document.getElementById("appLoginGate");
    DOM.loginGateForm = document.getElementById("loginGateForm");
  }

  // Initialize Application
  function init() {
    cacheDOM();
    setupTheme();
    populateFilters();
    bindEvents();
    loadQuestions();
    renderRoutineView();
    renderLibraryView();
    renderMasterSlides();
    checkNotifications();
    checkStudyReminder();
    updatePinnedCount();
    renderPinnedList();
    checkServerConnection();
    loadOAuthConfigFromServer();
    loadAndMergeCmsData();
    fetchLiveNotices(true);
    setupServiceWorkerUpdate();
    const apkBtn = typeof document !== 'undefined' ? document.getElementById('drawerApkDownloadBtn') : null;
    if (apkBtn && typeof window !== 'undefined' && window.location && window.location.protocol !== 'file:') {
      apkBtn.style.display = 'flex';
    }
    const bootReadyPromise = restoreSavedOtaBundle().then((restored) => {
      checkForOtaUpdate(false);
      return restored;
    });
    
    // Restore latest exam review from vault history if available
    try {
      const examHist = DUBankDB.getExamHistory();
      if (examHist && examHist.length > 0 && examHist[0].reviewItems && examHist[0].reviewItems.length > 0) {
        const latest = examHist[0];
        state.exam.lastReview = {
          correct: latest.correct,
          wrong: latest.wrong,
          unattempted: (latest.unattempted !== undefined) ? latest.unattempted : Math.max(0, latest.total - latest.correct - latest.wrong),
          negativeMarks: latest.negativeMarks || 0,
          finalScore: (typeof latest.score === 'number') ? latest.score : (latest.correct - (latest.wrong * 0.25)),
          total: latest.total,
          timeTaken: latest.timeTaken || 0,
          title: latest.title || "ঢাবি মডেল টেস্ট",
          testType: latest.testType || "full",
          date: latest.date,
          items: latest.reviewItems
        };
        if (latest.testType) state.exam.lastType = latest.testType;
      }
    } catch (e) {}

    setupStartupFlow(bootReadyPromise);
    if (typeof window !== "undefined") {
      window.addEventListener("online", () => {
        flushPendingFeedback();
      });
      setTimeout(() => flushPendingFeedback(), 2000);
    }
  }

  // ========================================================================
  // STARTUP FLOW: ANIMATED DU LOGO SPINNER SPLASH & PURE LOGIN GATE
  // ========================================================================
  function setupStartupFlow(bootPromise) {
    // Check existing authentication
    const savedUserStr = (typeof localStorage !== 'undefined') ? localStorage.getItem('du_auth_user') : null;
    let currentUser = null;
    if (savedUserStr) {
      try {
        currentUser = JSON.parse(savedUserStr);
      } catch (err) {
        currentUser = DUBankDB.getLocalUser();
      }
    } else {
      currentUser = DUBankDB.getLocalUser();
    }
    if (currentUser) {
      state.auth.user = currentUser;
    }

    const splash = DOM.appSplashScreen || document.getElementById("appSplashScreen");
    const finishStartup = () => {
      state.ota.splashDone = true;
      if (!state.auth.user) {
        showLoginGate();
      } else {
        maybePresentPendingOtaModal();
      }
    };

    if (splash) {
      // Crisp ~500ms DU logo spin; capped at 800ms max so splash + fade-out never exceeds 1 second
      const minSpinFlash = new Promise((resolve) => setTimeout(resolve, 500));
      const maxWaitCap = new Promise((resolve) => setTimeout(resolve, 800));
      const bootReady = Promise.race([
        Promise.resolve(bootPromise).catch(() => {}),
        maxWaitCap
      ]);
      Promise.all([bootReady, minSpinFlash]).then(() => {
        splash.classList.add("fade-out");
        setTimeout(() => {
          splash.style.display = "none";
          finishStartup();
        }, 150);
      });
    } else {
      finishStartup();
    }
  }

  function showLoginGate() {
    const loginGate = DOM.appLoginGate || document.getElementById("appLoginGate");
    if (loginGate) {
      loginGate.style.display = "flex";
      loginGate.classList.remove("hidden");
      const nameInput = document.getElementById("gateFullName");
      if (nameInput && typeof nameInput.focus === 'function') setTimeout(() => nameInput.focus(), 60);
    }
  }

  function hideLoginGate() {
    const loginGate = DOM.appLoginGate || document.getElementById("appLoginGate");
    if (loginGate) {
      loginGate.classList.add("hidden");
      setTimeout(() => {
        loginGate.style.display = "none";
        maybePresentPendingOtaModal();
      }, 300);
    } else {
      maybePresentPendingOtaModal();
    }
  }

  async function handleLoginGateSubmit(event) {
    if (event) event.preventDefault();
    const nameInput = document.getElementById("gateFullName");
    const phoneInput = document.getElementById("gatePhoneNumber");
    const errBox = document.getElementById("loginGateErrorMsg");

    if (errBox) {
      errBox.style.display = "none";
      errBox.innerText = "";
    }

    const name = nameInput ? nameInput.value.trim() : "";
    let rawPhone = phoneInput ? phoneInput.value.trim() : "";

    // Convert any Bengali numerals to English digits
    const bnNums = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
    for (let i = 0; i < 10; i++) {
      rawPhone = rawPhone.split(bnNums[i]).join(String(i));
    }
    const cleanPhone = rawPhone.replace(/[^0-9]/g, '');

    // Strict Name Validation
    if (!name || name.length < 2) {
      if (errBox) {
        errBox.innerText = "Please enter your full name (at least 2 characters).";
        errBox.style.display = "block";
      }
      if (nameInput) nameInput.focus();
      return;
    }

    // Strict 11-digit Bangladeshi Phone Validation (01XXXXXXXXX)
    if (!cleanPhone || cleanPhone.length !== 11 || !cleanPhone.startsWith('01')) {
      if (errBox) {
        errBox.innerText = "Please enter a valid 11-digit mobile number (e.g. 01XXXXXXXXX).";
        errBox.style.display = "block";
      }
      if (phoneInput) phoneInput.focus();
      return;
    }

    SoundFX.playClick();

    // Authenticate through Vault and Server if online
    let res = null;
    if (state.auth.isOnline || (typeof navigator === 'undefined' || navigator.onLine !== false)) {
      try {
        res = await apiCall('/api/auth/phone', 'POST', { phone: cleanPhone, displayName: name });
        if (res && res.success) {
          state.auth.isOnline = true;
          updateServerStatusBadge(true);
        }
      } catch (e) {
        res = null;
      }
    }

    if (!res || !res.success) {
      const localRes = DUBankDB.phoneLoginLocal(cleanPhone, name);
      res = {
        success: true,
        token: 'vault_local_phone_' + Date.now(),
        user: localRes.user,
        message: `${name}, ঢাকা বিশ্ববিদ্যালয় ভর্তি সহায়িকায় স্বাগতম!`
      };
    }

    state.auth.token = res.token;
    state.auth.user = res.user;
    if (typeof DUBankDB !== 'undefined' && DUBankDB.setLocalUser) {
      DUBankDB.setLocalUser(res.user);
    }
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('du_auth_token', res.token);
      localStorage.setItem('du_auth_user', JSON.stringify(res.user));
    }
    if (res.vault) {
      DUBankDB.mergeVault(res.vault);
    }

    hideLoginGate();
    SoundFX.playCorrect();
    updateAuthUI();
    updatePinnedCount();
    renderPinnedList();
    maybePresentPendingOtaModal();
  }

  // Theme Management
  function setupTheme() {
    const settings = DUBankDB.getSettings();
    applyTheme(settings.theme || "crimson");

    // Setup Drawer Theme Pickers
    document.querySelectorAll(".theme-chip-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const theme = btn.dataset.theme;
        applyTheme(theme);
        DUBankDB.updateSettings({ theme });
        SoundFX.playClick();
      });
    });
  }

  function applyTheme(themeName) {
    document.documentElement.setAttribute("data-theme", themeName);
    document.querySelectorAll(".theme-chip-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.theme === themeName);
    });
    // Update theme toggle icon
    if (DOM.themeToggle) {
      DOM.themeToggle.innerHTML = (themeName === "dark" || themeName === "indigo" || themeName === "emerald") ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>` : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
    }
  }

  function toggleDarkLight() {
    const current = document.documentElement.getAttribute("data-theme");
    const next = (current === "dark") ? "crimson" : "dark";
    applyTheme(next);
    DUBankDB.updateSettings({ theme: next });
    SoundFX.playClick();
  }

  // Populate Filter Selects in Drawer
  function populateFilters() {
    const years = DUBankDB.getYears();
    if (DOM.filterYear) {
      DOM.filterYear.innerHTML = `<option value="all">All Academic Years (2008-2025)</option>` +
        years.map(y => `<option value="${y}">${y}</option>`).join("");
    }
    if (DOM.filterSortBy) {
      DOM.filterSortBy.value = DUBankDB.getSortBy();
    }
  }

  // Load Questions Based on Current Filters
  function loadQuestions() {
    const rawQuestions = DUBankDB.getQuestions(state.currentFilters);
    state.currentQuestions = rawQuestions.map(q => ({
      ...q,
      type: (q.type === 'written' || q.isWritten || q.questionType === 'written') ? 'written' : 'mcq'
    }));
    state.currentIndex = 0;
    renderDeckSubSelector();
    renderCurrentQuestion();
    updateHeaderPill();
  }

  function setBankFilter(key, value) {
    state.currentFilters[key] = value;
    loadQuestions();
  }

  function updateHeaderPill() {
    if (DOM.activeFilterBadge) {
      DOM.activeFilterBadge.style.display = 'none';
      DOM.activeFilterBadge.innerHTML = '';
    }
  }

    // Render Single Question or Lecture Slide
  function renderCurrentQuestion() {
    if (!DOM.slideCard) return;

    const total = state.currentQuestions.length;
    if (total === 0) {
      DOM.slideCard.innerHTML = `
        <div style="padding: 40px 20px; text-align: center;">
          <div style="font-size: 40px; margin-bottom: 12px;"></div>
          <h3>কোনো স্লাইড বা প্রশ্ন পাওয়া যায়নি!</h3>
          <p style="color: var(--text-muted); margin-top: 6px;">দয়া করে ফিল্টার পরিবর্তন করে পুনরায় চেষ্টা করো।</p>
          <button class="nav-btn primary" style="margin-top: 16px;" onclick="App.resetFilters()">Reset All Filters</button>
        </div>
      `;
      if (DOM.slideCounter) DOM.slideCounter.innerText = "0 / 0";
      if (DOM.slideProgressBar) DOM.slideProgressBar.style.width = "0%";
      return;
    }

    const q = state.currentQuestions[state.currentIndex];
    const isWritten = (q.type === "written" || q.isWritten || q.questionType === "written");
    const isLecture = (q.type === "lecture" || (!isWritten && (!q.options || q.options.length === 0)));
    const isBookmarked = !isLecture && DUBankDB.isBookmarked(q.id);
    const isPinned = isLecture
      ? DUBankDB.isPinned("chapters", state.selectedDeckModule)
      : DUBankDB.isPinned("questions", q.id);

    // Update Counter & Progress
    if (DOM.slideCounter) {
      const typeLabel = isLecture ? "Lecture Slide" : (isWritten ? "DU Written Question" : "Practice Question");
      DOM.slideCounter.innerText = `Slide ${state.currentIndex + 1} / ${total} • ${typeLabel}`;
    }
    if (DOM.slideProgressBar) {
      const pct = ((state.currentIndex + 1) / total) * 100;
      DOM.slideProgressBar.style.width = `${pct}%`;
    }

    // Update Prev / Next Button States
    if (DOM.prevBtn) DOM.prevBtn.disabled = state.currentIndex === 0;
    if (DOM.nextBtn) {
      if (state.currentIndex === total - 1) {
        if (state.currentDeckType === "books") {
          DOM.nextBtn.disabled = false;
          DOM.nextBtn.innerHTML = `<span>Next Chapter</span> <span>▶</span>`;
          DOM.nextBtn.title = "Next Chapter Deck";
        } else if (state.currentDeckType === "day" && state.selectedDeckDay < 20) {
          DOM.nextBtn.disabled = false;
          DOM.nextBtn.innerHTML = `<span>Next Day</span> <span>▶</span>`;
          DOM.nextBtn.title = "Next Day Routine Deck";
        } else {
          DOM.nextBtn.disabled = true;
          DOM.nextBtn.innerHTML = `<span>End of Deck</span> <span>→</span>`;
          DOM.nextBtn.title = "End of Deck";
        }
      } else {
        DOM.nextBtn.disabled = false;
        DOM.nextBtn.innerHTML = `<span>Next ${isLecture ? 'Slide' : (isWritten ? 'Written Q' : 'Question')}</span> <span>→</span>`;
        DOM.nextBtn.title = "Go to next slide";
      }
    }

    // Toggle Explain Button text
    if (DOM.toggleExplainBtn) {
      if (isLecture) {
        DOM.toggleExplainBtn.innerHTML = `<span>Lecture Notes</span>`;
      } else if (isWritten) {
        DOM.toggleExplainBtn.innerHTML = `<span>Rubrics & Tips</span>`;
      } else {
        DOM.toggleExplainBtn.innerHTML = `<span>Explanation</span>`;
      }
    }

    const returnMetaBtn = document.getElementById('slideReturnMetaBtn');
    if (returnMetaBtn) {
      returnMetaBtn.style.display = state.slideReturnMode ? 'inline-flex' : 'none';
    }

    if (isLecture) {
      DOM.slideCard.innerHTML = `
        <div class="slide-card-header">
          <div class="slide-tags-group"></div>
          <div class="slide-header-actions">
            ${renderReportBtn("Slide / Content Mistake", `Slide: ${q.title || q.topic || 'Lecture Slide'} (${q.id || ''})`)}
            <button class="slide-action-icon-btn ${isPinned ? 'pinned' : ''}" id="cardPinBtn" title="${isPinned ? 'Unpin Chapter' : 'Pin Chapter'}" onclick="App.toggleCurrentPin()"><svg width="15" height="15" viewBox="0 0 24 24" fill="${isPinned ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg></button>
          </div>
        </div>

        <div class="slide-lecture-body">
          <div class="lecture-hero">
            <h2 class="lecture-title">${q.title}</h2>
            ${q.subtitle ? `<p class="lecture-subtitle">${q.subtitle}</p>` : ''}
          </div>

          ${q.highlights && q.highlights.length > 0 ? `
            <div class="highlight-card" style="margin-bottom: 14px;">
              <h4 style="font-size: 14.5px; font-weight: 700; margin-bottom: 8px;">মূল হাইলাইটস ও টেক্সটবুক তথ্য:</h4>
              <ul style="padding-left: 20px; font-size: 13.5px; line-height: 1.65;">
                ${q.highlights.map(h => `<li>${stripLeadingBullet(h)}</li>`).join("")}
              </ul>
            </div>
          ` : ''}

          ${q.bodyHtml && !isBodyHtmlRedundant(q) ? `
            <div class="lecture-content-area" style="font-size: 14px; line-height: 1.7; margin-bottom: 14px;">
              ${cleanBodyHtmlBullets(q.bodyHtml)}
            </div>
          ` : ''}

          ${q.formulas && q.formulas.length > 0 ? `
            <div style="margin-bottom: 14px;">
              <h4 style="font-size: 14.5px; font-weight: 700; margin-bottom: 8px;">১০০% কমন গ্রামার ফর্মুলা চার্ট:</h4>
              <div style="display: flex; flex-direction: column; gap: 8px;">
                ${q.formulas.map(f => `
                  <div style="background: var(--bg-tertiary); padding: 10px 14px; border-radius: var(--radius-md); border-left: 4px solid var(--accent-primary);">
                    <div style="font-weight: 700; color: var(--accent-primary); font-size: 13.5px;">${f.name}</div>
                    <div style="font-family: var(--font-bangla); font-size: 13.5px; margin: 4px 0; font-weight: 700; color: var(--text-primary);">${f.rule}</div>
                    <div style="font-size: 12.5px; color: var(--text-secondary);"><strong>উদাহরণ:</strong> ${f.example}</div>
                  </div>
                `).join("")}
              </div>
            </div>
          ` : ''}

          ${q.factsChart && q.factsChart.length > 0 ? `
            <div style="margin-bottom: 14px;">
              <h4 style="font-size: 14.5px; font-weight: 700; margin-bottom: 8px;">১০০% নিশ্চিত রিভিশন ফ্যাক্টস চার্ট:</h4>
              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 8px;">
                ${q.factsChart.map(fc => `
                  <div style="background: var(--bg-tertiary); padding: 10px 12px; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
                    <div style="font-size: 11.5px; color: var(--text-muted); font-weight: 600;">${fc.label}</div>
                    <div style="font-size: 13.5px; font-weight: 700; color: var(--accent-primary); margin-top: 2px;">${fc.value}</div>
                  </div>
                `).join("")}
              </div>
            </div>
          ` : ''}

          ${q.traps && q.traps.length > 0 ? `
            <div class="warning-card" style="margin-bottom: 14px;">
              <h4 style="font-size: 14px; font-weight: 700; margin-bottom: 6px;"> ঢাকা বিশ্ববিদ্যালয় ভর্তি পরীক্ষার শীর্ষ পয়েন্ট ও সতর্কতা:</h4>
              <ul style="padding-left: 20px; font-size: 13px; line-height: 1.6;">
                ${q.traps.map(t => `<li>${stripLeadingBullet(t)}</li>`).join("")}
              </ul>
            </div>
          ` : ''}

          ${q.tips ? `
            <div style="padding: 10px 14px; background: var(--gold-light); border: 1px solid var(--gold-primary); border-radius: var(--radius-md); color: var(--gold-primary); font-size: 13.5px; font-weight: 700;">
              শর্টকাট হ্যাক: ${Array.isArray(q.tips) ? q.tips.join(" • ") : q.tips}
            </div>
          ` : ''}
        </div>
      `;
      return;
    }

    // Written Question Slide rendering
    if (isWritten) {
      const subjectColors = {
        bangla: "badge-bangla",
        english: "badge-english",
        gk: "badge-gk"
      };

      const subjEn = q.subject === 'bangla' ? 'Bangla' : (q.subject === 'english' ? 'English' : 'GK');

      DOM.slideCard.innerHTML = `
        <div class="slide-card-header">
          <div class="slide-tags-group">
            <span class="tag-chip" style="background: var(--accent-light); color: var(--accent-primary); font-weight: 800;">
              Written (${q.marks || 5} Marks)
            </span>
            ${q.year ? `<span class="tag-chip year">${q.year}</span>` : ''}
            <span class="tag-chip">Unit B</span>
            <span class="tag-chip ${subjectColors[q.subject] || ''}">${subjEn}</span>
          </div>
          <div class="slide-header-actions">
            ${renderReportBtn("Wrong Question / Answer", `Written Q (${q.id || ''}): ${(q.question || '').slice(0, 60)}`)}
            <button class="slide-action-icon-btn ${isPinned ? 'pinned' : ''}" id="cardPinBtn" title="${isPinned ? 'Unpin Question' : 'Pin Question'}" onclick="App.toggleCurrentPin()"><svg width="15" height="15" viewBox="0 0 24 24" fill="${isPinned ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg></button>
            <button class="slide-action-icon-btn ${isBookmarked ? 'bookmarked' : ''}" id="cardBookmarkBtn" title="Bookmark" onclick="App.toggleCurrentBookmark()"><svg width="15" height="15" viewBox="0 0 24 24" fill="${isBookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg></button>
          </div>
        </div>

        <div class="slide-question-box">
          <h2 class="question-text" style="font-size: 17.5px; line-height: 1.6; color: var(--text-primary); margin-bottom: 16px;">
            ${q.question}
          </h2>

          <!-- Model Written Answer Card -->
          <div class="highlight-card" style="margin-bottom: 14px; background: var(--bg-card); border-left: 4px solid var(--accent-primary); padding: 14px 16px; border-radius: var(--radius-md);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; border-bottom: 1px dashed var(--border-color); padding-bottom: 6px;">
              <h4 style="font-size: 15px; font-weight: 800; color: var(--accent-primary); margin: 0;">
                আদর্শ লিখিত উত্তর (Model Written Answer):
              </h4>
              <span class="tag-chip" style="font-size: 11.5px; font-weight: 700; background: var(--bg-tertiary);">
                পূর্ণমান: ${toBengaliNumber(q.marks || 5)}
              </span>
            </div>
            <div style="font-size: 14px; line-height: 1.8; color: var(--text-primary); white-space: pre-line;">
              ${q.modelAnswer || q.answerText || q.explanation || ''}
            </div>
          </div>

          ${(q.markingPoints && q.markingPoints.length > 0) ? `
            <div style="background: var(--bg-tertiary); padding: 12px 14px; border-radius: var(--radius-md); border: 1px solid var(--border-color); margin-bottom: 14px;">
              <h4 style="font-size: 13.5px; font-weight: 700; color: var(--text-primary); margin-bottom: 6px;">
                পরীক্ষকের নম্বর বণ্টন ও মূল পয়েন্ট (Examiner Rubrics):
              </h4>
              <ul style="padding-left: 20px; font-size: 13px; line-height: 1.65; color: var(--text-secondary); margin: 0;">
                ${q.markingPoints.map(p => `<li>${stripLeadingBullet(p)}</li>`).join("")}
              </ul>
            </div>
          ` : ''}

          ${q.explanation ? `
            <div class="warning-card" style="margin-bottom: 14px;">
              <h4 style="font-size: 13.5px; font-weight: 700; margin-bottom: 6px;">পরীক্ষা হলের টিপস ও কৌশল:</h4>
              <p style="margin: 0; font-size: 13px; line-height: 1.6; color: var(--text-secondary);">${q.explanation}</p>
            </div>
          ` : ''}
        </div>
      `;
      return;
    }

    // MCQ Slide rendering
    const subjectColors = {
      bangla: "badge-bangla",
      english: "badge-english",
      gk: "badge-gk"
    };

    const subjEn = q.subject === 'bangla' ? 'Bangla' : (q.subject === 'english' ? 'English' : 'GK');

    DOM.slideCard.innerHTML = `
      <!-- Slide Card Header -->
      <div class="slide-card-header">
        <div class="slide-tags-group">
          ${q.year ? `<span class="tag-chip year">${q.year}</span>` : ''}
          <span class="tag-chip">Unit B</span>
          <span class="tag-chip ${subjectColors[q.subject] || ''}">${subjEn}</span>
        </div>
        <div class="slide-header-actions">
          ${renderReportBtn("Wrong Question / Answer", `Question ${q.id || ''}: ${(q.question || '').slice(0, 60)}`)}
          <button class="slide-action-icon-btn ${isPinned ? 'pinned' : ''}" id="cardPinBtn" title="${isPinned ? 'Unpin Question' : 'Pin Question'}" onclick="App.toggleCurrentPin()"><svg width="15" height="15" viewBox="0 0 24 24" fill="${isPinned ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg></button>
          <button class="slide-action-icon-btn ${isBookmarked ? 'bookmarked' : ''}" id="cardBookmarkBtn" title="Bookmark" onclick="App.toggleCurrentBookmark()"><svg width="15" height="15" viewBox="0 0 24 24" fill="${isBookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg></button>
        </div>
      </div>

      <!-- Slide Question Text -->
      <div class="slide-question-box">
        <h2 class="question-text">${q.question}</h2>

        <!-- MCQ 4 Options Grid -->
        <div class="options-grid" id="optionsGrid">
          ${(q.options || []).map((opt, idx) => `
            <button class="option-btn" data-index="${idx}" onclick="App.handleOptionSelect(${idx})">
              <span class="option-badge">${['A', 'B', 'C', 'D'][idx]}</span>
              <span class="option-label">${opt}</span>
              <span class="option-status-icon"></span>
            </button>
          `).join("")}
        </div>
      </div>

      <!-- Twin Cards Analysis Section -->
      <div class="explanation-section" id="explanationSection">
        <div class="twin-cards-container">
          <!-- Card 1:  সহজ ব্যাখ্যা ও মূল কারণ -->
          <div class="analysis-card easy-explanation">
            <div class="card-heading">
              <span>সহজ ব্যাখ্যা ও মূল কারণ</span>
            </div>
            <div class="card-body-text">
              ${q.explanation || 'এই প্রশ্নের জন্য বিস্তারিত ব্যাখ্যা লোড হচ্ছে...'}
            </div>
          </div>

          <!-- Card 2:  পার্থক্য, কনফিউশন ও শর্টকাট কৌশল -->
          <div class="analysis-card confusion-alert">
            <div class="card-heading">
              <span></span>
              <span>পার্থক্য, কনফিউশন ও শর্টকাট</span>
            </div>
            <div class="card-body-text">
              ${q.confusion || 'ভর্তি পরীক্ষায় বারবার আসা কনফিউশন এড়াতে নিয়মটি বারবার রিভিশন করো।'}
            </div>
          </div>
        </div>
      </div>
    `;

    // Reset explanation button text
    if (DOM.toggleExplainBtn) {
      DOM.toggleExplainBtn.innerHTML = `<span>Explanation</span>`;
    }
  }

  // Handle Option Click
  function handleOptionSelect(selectedIndex) {
    const q = state.currentQuestions[state.currentIndex];
    if (!q || !q.options || q.options.length === 0) return;

    const buttons = document.querySelectorAll(".option-btn");
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.answer) {
        btn.classList.add("correct");
        btn.querySelector(".option-status-icon").innerHTML = "";
      } else if (idx === selectedIndex) {
        btn.classList.add("wrong");
        btn.querySelector(".option-status-icon").innerHTML = "";
      }
    });

    const isCorrect = (selectedIndex === q.answer);
    if (isCorrect) {
      SoundFX.playCorrect();
    } else {
      SoundFX.playWrong();
    }

    DUBankDB.recordAnswer(q.id, isCorrect);

    // Automatically reveal explanation cards
    const explainSec = document.getElementById("explanationSection");
    if (explainSec) {
      explainSec.classList.add("open");
    }
    if (DOM.toggleExplainBtn) {
      DOM.toggleExplainBtn.innerHTML = `<span>Hide Explanation</span>`;
    }
  }

  // Toggle Explanation Panel Visibility
  function toggleExplanation() {
    const q = state.currentQuestions[state.currentIndex];
    if (q && q.type === "lecture") {
      nextSlide();
      return;
    }
    const explainSec = document.getElementById("explanationSection");
    if (!explainSec) return;
    SoundFX.playClick();
    const isOpen = explainSec.classList.toggle("open");
    if (DOM.toggleExplainBtn) {
      DOM.toggleExplainBtn.innerHTML = isOpen ? `<span>Hide Explanation</span>` : `<span>Explanation</span>`;
    }
  }

  // Navigation: Next / Prev
  function nextSlide() {
    if (state.currentIndex < state.currentQuestions.length - 1) {
      SoundFX.playClick();
      state.currentIndex++;
      renderCurrentQuestion();
    } else if (state.currentDeckType === "books") {
      nextModuleDeck();
    } else if (state.currentDeckType === "day" && state.selectedDeckDay < 20) {
      startDayMegaSlide(state.selectedDeckDay + 1);
    }
  }

  function prevSlide() {
    if (state.currentIndex > 0) {
      SoundFX.playClick();
      state.currentIndex--;
      renderCurrentQuestion();
    }
  }

  function updateBookmarksCount() {
    if (DOM.drawerBookmarksCount) {
      const count = DUBankDB.getStats().bookmarksCount;
      DOM.drawerBookmarksCount.innerText = `${toBengaliNumber(count)}টি`;
    }
  }

  function closeDrawer() {
    if (DOM.drawerBackdrop) {
      DOM.drawerBackdrop.classList.remove("open");
    }
    if (document.body) {
      document.body.style.overflow = "";
    }
  }

  function openDrawer() {
    if (DOM.drawerBackdrop) {
      DOM.drawerBackdrop.classList.add("open");
    }
    if (document.body) {
      document.body.style.overflow = "hidden";
    }
  }

  // ==========================================================================
  // PIN MANAGEMENT SYSTEM (CHAPTERS, QUESTIONS, CONCEPTS)
  // ==========================================================================
  function updatePinnedCount() {
    const count = DUBankDB.getPinnedCount();
    if (DOM.drawerPinnedCount) {
      DOM.drawerPinnedCount.innerText = `${count}`;
    }
  }

  function filterPinnedView(type) {
    state.pinnedTabFilter = type;
    document.querySelectorAll(".pinned-tab-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.pinType === type);
    });
    renderPinnedList();
  }

  function renderPinnedList() {
    if (!DOM.drawerPinnedList) return;
    const allPins = DUBankDB.getPins();
    let items = [];

    if (state.pinnedTabFilter === 'all' || state.pinnedTabFilter === 'chapters') {
      (allPins.chapters || []).forEach(p => items.push({ ...p, pinType: 'chapters', typeBn: 'Chapter' }));
    }
    if (state.pinnedTabFilter === 'all' || state.pinnedTabFilter === 'questions') {
      (allPins.questions || []).forEach(p => items.push({ ...p, pinType: 'questions', typeBn: 'Question' }));
    }
    if (state.pinnedTabFilter === 'all' || state.pinnedTabFilter === 'concepts') {
      (allPins.concepts || []).forEach(p => items.push({ ...p, pinType: 'concepts', typeBn: 'Rule' }));
    }

    if (items.length === 0) {
      DOM.drawerPinnedList.innerHTML = `
        <div style="padding: 16px 10px; text-align: center; color: var(--text-muted); font-size: 12px;">
          
          <div>No items pinned yet.</div>
          <div style="font-size: 11px; margin-top: 3px;">Tap Pin while studying to bookmark important chapters or questions!</div>
        </div>
      `;
      return;
    }

    DOM.drawerPinnedList.innerHTML = items.map(item => `
      <div class="pinned-item-row">
        <div class="pinned-item-left">
          <span class="pinned-type-tag ${item.pinType}">${item.typeBn}</span>
          <span class="pinned-item-title" title="${item.title}">${item.title}</span>
        </div>
        <div class="pinned-item-actions">
          <button class="pinned-launch-btn" onclick="App.launchPinnedItem('${item.pinType}', '${item.id}')">View ▶</button>
          <button class="pinned-unpin-btn" onclick="App.removePin('${item.pinType}', '${item.id}')" title="Unpin"></button>
        </div>
      </div>
    `).join("");
  }

  function toggleCurrentPin() {
    const q = state.currentQuestions[state.currentIndex];
    if (!q) return;
    const isLecture = (q.type === "lecture");
    let isPinned = false;

    if (isLecture) {
      const mod = DUBankDB.getMegaModuleById(state.selectedDeckModule);
      const title = mod ? mod.title : (q.title || "অধ্যায়");
      isPinned = DUBankDB.togglePin("chapters", state.selectedDeckModule, title, { bookId: mod ? mod.bookId : "" });
      showToast(isPinned ? " অধ্যায়টি পিন করা হয়েছে!" : "অধ্যায়টি পিন থেকে সরানো হয়েছে।", "");
      if (state.auth.isOnline && state.auth.token) {
        apiCall('/api/pins/toggle', 'POST', { type: 'chapters', id: state.selectedDeckModule, title });
      }
    } else {
      const title = (q.question || "").substring(0, 45) + "...";
      isPinned = DUBankDB.togglePin("questions", q.id, title, { year: q.year, unit: q.unit, subject: q.subject });
      showToast(isPinned ? " প্রশ্নটি পিন করা হয়েছে!" : "প্রশ্নটি পিন থেকে সরানো হয়েছে।", "");
      if (state.auth.isOnline && state.auth.token) {
        apiCall('/api/pins/toggle', 'POST', { type: 'questions', id: q.id, title, meta: { year: q.year, unit: q.unit } });
      }
    }

    SoundFX.playClick();
    updatePinnedCount();
    renderPinnedList();
    renderCurrentQuestion();
  }

  function toggleChapterPin(moduleId, title, event) {
    if (event) event.stopPropagation();
    const isPinned = DUBankDB.togglePin("chapters", moduleId, title);
    showToast(isPinned ? " অধ্যায়টি পিন করা হয়েছে!" : "অধ্যায়টি পিন থেকে সরানো হয়েছে।", "");
    if (state.auth.isOnline && state.auth.token) {
      apiCall('/api/pins/toggle', 'POST', { type: 'chapters', id: moduleId, title });
    }
    SoundFX.playClick();
    updatePinnedCount();
    renderPinnedList();
    renderLibraryView();
  }

  function toggleConceptPin(ruleId, title, event) {
    if (event) event.stopPropagation();
    const isPinned = DUBankDB.togglePin("concepts", ruleId, title);
    showToast(isPinned ? " রুলসটি পিন করা হয়েছে!" : "রুলসটি পিন থেকে সরানো হয়েছে।", "");
    if (state.auth.isOnline && state.auth.token) {
      apiCall('/api/pins/toggle', 'POST', { type: 'concepts', id: ruleId, title });
    }
    SoundFX.playClick();
    updatePinnedCount();
    renderPinnedList();
    renderMasterSlides();
  }

  function removePin(type, id) {
    DUBankDB.unpinItem(type, id);
    if (state.auth.isOnline && state.auth.token) {
      apiCall('/api/pins/toggle', 'POST', { type, id });
    }
    SoundFX.playClick();
    showToast("আইটেমটি পিন থেকে সরানো হয়েছে।", "");
    updatePinnedCount();
    renderPinnedList();
    if (state.currentMode === 'study') renderCurrentQuestion();
    if (state.currentMode === 'library') renderLibraryView();
    if (state.currentMode === 'concepts') renderMasterSlides();
  }

  function launchPinnedItem(type, id) {
    closeDrawer();
    SoundFX.playClick();
    if (type === 'chapters') {
      startModuleSlide(id);
    } else if (type === 'questions') {
      switchToBankDeck();
      const idx = state.currentQuestions.findIndex(q => q.id === id);
      if (idx > -1) {
        state.currentIndex = idx;
        renderCurrentQuestion();
      } else {
        const q = DUBankDB.getQuestionById(id);
        if (q) {
          state.currentQuestions = [{ ...q, type: 'mcq' }];
          state.currentIndex = 0;
          renderCurrentQuestion();
        }
      }
    } else if (type === 'concepts') {
      switchMode('concepts');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          el.style.boxShadow = '0 0 16px var(--accent-glow)';
          setTimeout(() => el.style.boxShadow = '', 2000);
        }
      }, 150);
    }
  }

  // ==========================================================================
  // SORTING CONTROLLER
  // ==========================================================================
  function handleSortChange(sortBy) {
    DUBankDB.setSortBy(sortBy);
    state.currentFilters.sortBy = sortBy;
    if (state.auth.isOnline && state.auth.token) {
      apiCall('/api/settings', 'POST', { settings: { sortBy } });
    }
    loadQuestions();
    renderLibraryView();
    renderMasterSlides();
    SoundFX.playClick();
    showToast("সাজানোর ক্রম পরিবর্তন করা হয়েছে!", "");
  }

  // ==========================================================================
  // BACKEND API CLIENT & REALTIME SYNC ENGINE
  // ==========================================================================
  function resolveApiBase() {
    try {
      if (typeof localStorage !== 'undefined') {
        const override = localStorage.getItem('du_ota_base_url');
        if (override !== null && override !== '') return override.replace(/\/+$/, '');
      }
    } catch (e) {}
    if (typeof window !== 'undefined' && window.location && window.location.protocol && window.location.protocol.startsWith('http') && window.location.origin && window.location.origin.startsWith('http')) {
      return window.location.origin;
    }
    return (state.ota && state.ota.defaultBaseUrl ? state.ota.defaultBaseUrl : 'https://du.mahmod.workers.dev').replace(/\/+$/, '');
  }
  const API_BASE = resolveApiBase();

  async function apiCall(endpoint, method = 'GET', data = null, timeoutMs = 5000) {
    try {
      const headers = { 'Content-Type': 'application/json' };
      if (state.auth.token) {
        headers['Authorization'] = `Bearer ${state.auth.token}`;
      }
      const controller = (typeof AbortController !== 'undefined') ? new AbortController() : null;
      const timeoutId = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
      const options = { method, headers };
      if (controller) options.signal = controller.signal;
      if (data && (method === 'POST' || method === 'PUT')) {
        options.body = JSON.stringify(data);
      }
      const res = await fetch(`${API_BASE}${endpoint}`, options);
      if (timeoutId) clearTimeout(timeoutId);
      return await res.json();
    } catch (e) {
      return null;
    }
  }

  async function checkServerConnection() {
    try {
      const res = await apiCall('/api/status');
      if (res && res.success && res.status === 'online') {
        state.auth.isOnline = true;
        state.auth.serverInfo = res;
        updateServerStatusBadge(true, res);

        // Auto-login from saved token
        const savedToken = (typeof localStorage !== 'undefined') ? localStorage.getItem('du_auth_token') : null;
        let syncedFromProfile = false;
        if (savedToken && !String(savedToken).startsWith('vault_local_')) {
          state.auth.token = savedToken;
          const prof = await apiCall('/api/profile');
          if (prof && prof.success) {
            syncedFromProfile = true;
            state.auth.user = prof.user;
            if (typeof DUBankDB !== 'undefined' && DUBankDB.setLocalUser) {
              DUBankDB.setLocalUser(prof.user);
            }
            if (typeof localStorage !== 'undefined') {
              localStorage.setItem('du_auth_user', JSON.stringify(prof.user));
            }
            if (prof.vault) {
              DUBankDB.mergeVault(prof.vault);
            }
            // Push any offline local progress back to server
            const localVault = DUBankDB.getUserVault();
            if (localVault) {
              const syncRes = await apiCall('/api/sync', 'POST', { vault: localVault });
              if (syncRes && syncRes.success && syncRes.vault) {
                DUBankDB.mergeVault(syncRes.vault);
              }
            }
          }
        }

        if (!syncedFromProfile) {
          // Migrate/sync local-only or expired-token user to server once online
          let localUser = DUBankDB.getLocalUser();
          if (!localUser && typeof localStorage !== 'undefined') {
            try {
              const raw = localStorage.getItem('du_auth_user');
              if (raw) localUser = JSON.parse(raw);
            } catch (e) {}
          }
          if (localUser) {
            state.auth.user = localUser;
            let reauthRes = null;
            if (localUser.authProvider === 'phone' && localUser.phone) {
              reauthRes = await apiCall('/api/auth/phone', 'POST', {
                phone: localUser.phone,
                displayName: localUser.displayName || localUser.username
              });
            } else if (localUser.authProvider === 'google' && (localUser.email || localUser.googleId)) {
              reauthRes = await apiCall('/api/auth/google', 'POST', {
                email: localUser.email,
                name: localUser.displayName,
                googleId: localUser.googleId,
                picture: localUser.picture
              });
            } else if (localUser.authProvider === 'facebook' && (localUser.facebookId || localUser.email)) {
              reauthRes = await apiCall('/api/auth/facebook', 'POST', {
                name: localUser.displayName,
                facebookId: localUser.facebookId,
                email: localUser.email,
                picture: localUser.picture
              });
            }

            if (reauthRes && reauthRes.success && reauthRes.token) {
              state.auth.token = reauthRes.token;
              state.auth.user = reauthRes.user;
              if (typeof DUBankDB !== 'undefined' && DUBankDB.setLocalUser) {
                DUBankDB.setLocalUser(reauthRes.user);
              }
              if (typeof localStorage !== 'undefined') {
                localStorage.setItem('du_auth_token', reauthRes.token);
                localStorage.setItem('du_auth_user', JSON.stringify(reauthRes.user));
              }
              const localVault = DUBankDB.getUserVault();
              if (localVault) {
                const syncRes = await apiCall('/api/sync', 'POST', { vault: localVault });
                if (syncRes && syncRes.success && syncRes.vault) {
                  DUBankDB.mergeVault(syncRes.vault);
                }
              }
            }
          }
        }
        updateAuthUI();
        updatePinnedCount();
        renderPinnedList();
        return true;
      }
    } catch (e) {
      // Offline
    }
    state.auth.isOnline = false;
    updateServerStatusBadge(false);

    // Dual-mode: In offline mode, restore user from local encrypted vault or localStorage
    const savedUserStr = (typeof localStorage !== 'undefined') ? localStorage.getItem('du_auth_user') : null;
    if (savedUserStr) {
      try {
        state.auth.user = JSON.parse(savedUserStr);
      } catch (err) {
        state.auth.user = DUBankDB.getLocalUser();
      }
    } else {
      state.auth.user = DUBankDB.getLocalUser();
    }
    if (state.auth.user) {
      state.auth.token = (typeof localStorage !== 'undefined' && localStorage.getItem('du_auth_token'))
        ? localStorage.getItem('du_auth_token')
        : 'vault_local_token';
    }

    updateAuthUI();
    updatePinnedCount();
    renderPinnedList();
    return false;
  }

  function updateServerStatusBadge(isOnline, serverInfo = null) {
    if (DOM.headerStatusDot) {
      DOM.headerStatusDot.className = `status-dot ${isOnline ? 'online' : 'offline'}`;
    }
    if (DOM.headerStatusText) {
      DOM.headerStatusText.innerText = isOnline ? "Online" : "Vault";
    }
    if (DOM.headerServerStatus) {
      DOM.headerServerStatus.title = isOnline ? `Server Online (${API_BASE}) • Cloud Sync Active` : "Secure Local Storage Active";
    }
    if (DOM.drawerStatusDot) {
      DOM.drawerStatusDot.className = `status-dot ${isOnline ? 'online' : 'offline'}`;
    }
    if (DOM.drawerStatusText) {
      DOM.drawerStatusText.innerText = isOnline
        ? "Server Connected • Cloud Sync Active"
        : " Secure Local Storage Active";
    }
    if (DOM.phoneGuideIpText && serverInfo && serverInfo.localIp) {
      DOM.phoneGuideIpText.innerText = `http://${serverInfo.localIp}:${serverInfo.port || 3000}`;
    }
  }

  function updateAuthUI() {
    const headerAccBtn = document.getElementById("headerAccountBtn");
    if (headerAccBtn) {
      if (state.auth.user) {
        headerAccBtn.title = `Profile: ${state.auth.user.displayName || state.auth.user.username}`;
        headerAccBtn.style.color = "var(--accent-primary)";
      } else {
        headerAccBtn.title = "Account & Profile";
        headerAccBtn.style.color = "";
      }
    }

    if (!DOM.drawerAccountContent) return;
    if (state.auth.user) {
      const displayName = escapeHtml(state.auth.user.displayName || state.auth.user.username || '');
      const phoneText = escapeHtml(state.auth.user.phone || state.auth.user.username || '');
      DOM.drawerAccountContent.innerHTML = `
        <div class="account-card-box">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px;">
            <div>
              <div style="font-weight: 800; font-size: 14px; color: var(--text-primary);">${displayName}</div>
              ${phoneText ? `<div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">${phoneText}</div>` : ''}
            </div>
            <button onclick="App.handleLogout()" style="font-size: 11px; color: var(--danger); cursor: pointer; border: none; background: transparent; font-weight: 700; flex-shrink: 0;">Sign Out</button>
          </div>
        </div>
      `;
    } else {
      DOM.drawerAccountContent.innerHTML = `
        <div class="account-card-box">
          <button class="nav-btn primary" style="width: 100%; justify-content: center;" onclick="App.openAuthModal()">
            <span>Sign In / Register</span>
          </button>
        </div>
      `;
    }
  }

  function openAuthModal() {
    if (!DOM.authModal) return;
    const box = DOM.authModal.querySelector(".auth-modal-box");
    if (!box) return;

    if (state.auth.user) {
      const user = state.auth.user;
      const completedDays = DUBankDB.getCompletedDaysCount ? DUBankDB.getCompletedDaysCount() : 0;
      const vault = DUBankDB.getUserVault ? DUBankDB.getUserVault() : {};
      const pinsCount = ((vault.pins && vault.pins.chapters) ? vault.pins.chapters.length : 0) +
                        ((vault.pins && vault.pins.questions) ? vault.pins.questions.length : 0) +
                        ((vault.pins && vault.pins.concepts) ? vault.pins.concepts.length : 0);
      const bookmarksCount = (vault.bookmarks || []).length;
      const examCount = (vault.examHistory || []).length;

      box.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
          <h3 style="font-size: 18px; font-weight: 800; color: var(--accent-primary); display: flex; align-items: center; gap: 8px; margin: 0;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
            <span>Student Profile</span>
          </h3>
          <button class="drawer-close-btn" onclick="App.closeAuthModal()" title="Close">✕</button>
        </div>

        <div style="background: var(--bg-tertiary); padding: 16px; border-radius: var(--radius-md); border: 1px solid var(--border-color); margin-bottom: 16px;">
          <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
            <div style="width: 44px; height: 44px; border-radius: 50%; background: var(--accent-primary); color: #fff; display: flex; align-items: center; justify-content: center; font-size: 20px; font-weight: 800;">
              ${escapeHtml((user.displayName || user.username || 'S')[0].toUpperCase())}
            </div>
            <div>
              <div style="font-size: 16px; font-weight: 800; color: var(--text-primary);">${escapeHtml(user.displayName || user.username)}</div>
              <div style="font-size: 12px; color: var(--text-muted); font-weight: 600;">${escapeHtml(user.phone || user.username)}</div>
            </div>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
            <div style="background: var(--bg-card); padding: 8px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
              <div style="font-size: 11px; color: var(--text-muted);">Routine Progress</div>
              <div style="font-size: 14px; font-weight: 800; color: var(--accent-primary);">${completedDays} / 20 Days</div>
            </div>
            <div style="background: var(--bg-card); padding: 8px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
              <div style="font-size: 11px; color: var(--text-muted);">Pinned Items</div>
              <div style="font-size: 14px; font-weight: 800; color: var(--accent-primary);">${pinsCount}</div>
            </div>
            <div style="background: var(--bg-card); padding: 8px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
              <div style="font-size: 11px; color: var(--text-muted);">Bookmarks</div>
              <div style="font-size: 14px; font-weight: 800; color: var(--accent-primary);">${bookmarksCount}</div>
            </div>
            <div style="background: var(--bg-card); padding: 8px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
              <div style="font-size: 11px; color: var(--text-muted);">Model Tests</div>
              <div style="font-size: 14px; font-weight: 800; color: var(--accent-primary);">${examCount}</div>
            </div>
          </div>
        </div>

        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
          <button class="nav-btn" style="flex: 1; justify-content: center;" onclick="App.openSessionsModal()">
            <span>অ্যাক্টিভ ডিভাইস</span>
          </button>
          <button class="nav-btn" style="flex: 1; justify-content: center; color: var(--danger); border-color: var(--danger-border);" onclick="App.handleLogout()">
            <span>Logout</span>
          </button>
        </div>
      `;
    } else {
      renderUnauthenticatedModal(box);
    }

    DOM.authModal.classList.add("open");
    DOM.authModal.style.display = "flex";
    closeDrawer();
  }

  function renderUnauthenticatedModal(box) {
    if (!box) return;
    box.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
        <h3 style="font-size: 18px; font-weight: 800; color: var(--accent-primary); display: flex; align-items: center; gap: 8px; margin: 0;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
          <span id="authModalTitle">Account Authentication</span>
        </h3>
        <button class="drawer-close-btn" onclick="App.closeAuthModal()" title="Close">✕</button>
      </div>

      <!-- Social & Phone Fast-Login Buttons -->
      <div class="social-auth-section" id="socialAuthSection">
        <button type="button" class="social-auth-btn google" onclick="App.handleGoogleLogin()">
          <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/></svg>
          <span>Continue with Google</span>
        </button>
        <button type="button" class="social-auth-btn facebook" onclick="App.handleFacebookLogin()">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          <span>Continue with Facebook</span>
        </button>
        <button type="button" class="social-auth-btn phone" onclick="App.showPhoneLoginView()">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
          <span>Continue with Phone Number</span>
        </button>
      </div>

      <!-- Phone Direct Sign-in Screen (NO OTP Required) -->
      <div id="phoneAuthView" style="display: none;">
        <div style="font-size: 13px; color: var(--text-secondary); margin-bottom: 14px; line-height: 1.5;">
          Enter your 11-digit mobile number to sign in or create an account instantly without OTP.
        </div>
        <div id="phoneStepNumber">
          <div style="margin-bottom: 12px;">
            <label style="font-size: 12px; font-weight: 600; color: var(--text-secondary); display: block; margin-bottom: 4px;">Phone Number:</label>
            <input type="tel" id="phoneInput" class="drawer-select" style="width: 100%; font-size: 14px; font-weight: 600;" placeholder="01XXXXXXXXX" maxlength="11">
          </div>
          <div style="margin-bottom: 16px;">
            <label style="font-size: 12px; font-weight: 600; color: var(--text-secondary); display: block; margin-bottom: 4px;">Full Name (Optional):</label>
            <input type="text" id="phoneDisplayName" class="drawer-select" style="width: 100%;" placeholder="e.g. Hameem Mahmud">
          </div>
          <button type="button" class="nav-btn primary" style="width: 100%; justify-content: center; padding: 12px; font-weight: 700; font-size: 14px;" onclick="App.handleDirectPhoneLogin()">
            <span>Sign In / Register</span> <span>➔</span>
          </button>
        </div>
        <div style="margin-top: 14px; text-align: center;">
          <button type="button" onclick="App.backToMainAuth()" style="background: none; border: none; color: var(--text-muted); font-size: 12px; cursor: pointer;">← Back to all options</button>
        </div>
      </div>

      <!-- Divider for standard login -->
      <div class="auth-divider" id="authStandardDivider">or continue with username & password</div>

      <div class="auth-tabs" id="authTabsContainer">
        <button class="auth-tab-btn active" id="authTabLogin" onclick="App.switchAuthTab('login')">Sign In</button>
        <button class="auth-tab-btn" id="authTabRegister" onclick="App.switchAuthTab('register')">Create Account</button>
      </div>

      <form id="authForm" onsubmit="App.handleAuthSubmit(event)">
        <div id="authDisplayNameGroup" style="display: none; margin-bottom: 12px;">
          <label style="font-size: 12px; font-weight: 600; color: var(--text-secondary); display: block; margin-bottom: 4px;">Full Name:</label>
          <input type="text" id="authDisplayName" class="drawer-select" style="width: 100%;" placeholder="e.g. Hameem Mahmud">
        </div>

        <div style="margin-bottom: 12px;">
          <label style="font-size: 12px; font-weight: 600; color: var(--text-secondary); display: block; margin-bottom: 4px;">Username:</label>
          <input type="text" id="authUsername" class="drawer-select" style="width: 100%;" placeholder="e.g. student_du2026" required>
        </div>

        <div style="margin-bottom: 16px;">
          <label style="font-size: 12px; font-weight: 600; color: var(--text-secondary); display: block; margin-bottom: 4px;">Password:</label>
          <input type="password" id="authPassword" class="drawer-select" style="width: 100%;" placeholder="Min 4 characters" required>
        </div>

        <div id="authErrorMsg" style="color: var(--danger); font-size: 12.5px; font-weight: 600; margin-bottom: 12px; display: none;"></div>

        <button type="submit" class="nav-btn primary" id="authSubmitBtn" style="width: 100%; justify-content: center; padding: 11px; font-weight: 700;">
          <span>Sign In</span> <span>➔</span>
        </button>

        <div style="text-align: center; margin-top: 10px;">
          <button type="button" onclick="App.showForgotPasswordView()" style="background:none; border:none; color:var(--accent-primary); font-size:12px; font-weight:700; cursor:pointer;">পাসওয়ার্ড ভুলে গেছো? (Account Recovery)</button>
        </div>

        <div style="margin-top: 10px; text-align: center; font-size: 11.5px; color: var(--text-muted);">
          Secure Offline Vault & Cloud Sync Active
        </div>
      </form>

      <!-- Student Forgot Password / Recovery View -->
      <div id="forgotPasswordView" style="display: none;">
        <div style="font-size: 13px; color: var(--text-secondary); margin-bottom: 12px; line-height: 1.5;">
          তোমার ইউজারনেম, ইমেইল বা ফোন নম্বর দাও। ৬-ডিজিটের রিকভারি কোড অ্যাডমিন টেলিগ্রাম / পোর্টালে পাঠানো হবে।
        </div>
        <div style="margin-bottom: 10px;">
          <input type="text" id="recStudentIdentifier" class="drawer-select" style="width: 100%;" placeholder="Username / Email / Phone">
        </div>
        <button type="button" class="nav-btn" style="width: 100%; justify-content: center; margin-bottom: 12px;" onclick="App.requestStudentRecoveryOtp()">
          ৬-ডিজিটের কোড পাঠাও (Send OTP)
        </button>
        <div style="margin-bottom: 10px;">
          <input type="text" id="recStudentOtp" class="drawer-select" style="width: 100%;" placeholder="6-Digit OTP">
        </div>
        <div style="margin-bottom: 12px;">
          <input type="password" id="recStudentNewPass" class="drawer-select" style="width: 100%;" placeholder="New Password (min 4 chars)">
        </div>
        <button type="button" class="nav-btn primary" style="width: 100%; justify-content: center; padding: 11px; font-weight: 700;" onclick="App.verifyStudentRecoveryOtp()">
          পাসওয়ার্ড রিসেট করো
        </button>
        <div style="margin-top: 12px; text-align: center;">
          <button type="button" onclick="App.backToMainAuth()" style="background: none; border: none; color: var(--text-muted); font-size: 12px; cursor: pointer;">← ফিরে যাও</button>
        </div>
      </div>
    `;
  }

  function closeAuthModal() {
    if (DOM.authModal) {
      DOM.authModal.classList.remove("open");
      DOM.authModal.style.display = "none";
    }
  }

  function switchAuthTab(tab) {
    state.authModalTab = tab;
    const isLogin = tab === 'login';
    const tabLogin = document.getElementById("authTabLogin");
    const tabRegister = document.getElementById("authTabRegister");
    const nameGroup = document.getElementById("authDisplayNameGroup");
    const submitBtn = document.getElementById("authSubmitBtn");
    const title = document.getElementById("authModalTitle");

    if (tabLogin) tabLogin.className = `auth-tab-btn ${isLogin ? 'active' : ''}`;
    if (tabRegister) tabRegister.className = `auth-tab-btn ${!isLogin ? 'active' : ''}`;
    if (nameGroup) nameGroup.style.display = isLogin ? 'none' : 'block';
    if (submitBtn) submitBtn.innerHTML = isLogin ? `<span>Sign In</span> <span>➔</span>` : `<span>Create Account</span> <span>➔</span>`;
    if (title) title.innerText = isLogin ? "Account Authentication" : "Create Account";
  }

  async function handleAuthSubmit(event) {
    if (event) event.preventDefault();
    const usernameInput = document.getElementById("authUsername");
    const passwordInput = document.getElementById("authPassword");
    const nameInput = document.getElementById("authDisplayName");
    const errorMsg = document.getElementById("authErrorMsg");

    const username = usernameInput ? usernameInput.value.trim() : "";
    const password = passwordInput ? passwordInput.value : "";
    const displayName = nameInput ? nameInput.value.trim() : "";

    if (errorMsg) errorMsg.style.display = "none";

    if (!username || username.length < 3) {
      if (errorMsg) {
        errorMsg.innerText = "ব্যবহারকারীর নাম কমপক্ষে ৩ অক্ষরের হতে হবে।";
        errorMsg.style.display = "block";
      }
      return;
    }
    if (!password || password.length < 4) {
      if (errorMsg) {
        errorMsg.innerText = "পাসওয়ার্ড কমপক্ষে ৪ অক্ষরের হতে হবে।";
        errorMsg.style.display = "block";
      }
      return;
    }

    const isLogin = state.authModalTab === 'login';
    let res = null;

    if (state.auth.isOnline || (typeof navigator === 'undefined' || navigator.onLine !== false)) {
      try {
        if (isLogin) {
          res = await apiCall('/api/login', 'POST', { username, password });
          // If login failed (e.g. user not registered on server), automatically try registering or fallback
          if (!res || !res.success) {
            const regRes = await apiCall('/api/register', 'POST', { username, password, displayName: displayName || username });
            if (regRes && regRes.success) {
              res = regRes;
            }
          }
        } else {
          res = await apiCall('/api/register', 'POST', { username, password, displayName: displayName || username });
        }
        if (res && res.success) {
          state.auth.isOnline = true;
          updateServerStatusBadge(true);
        }
      } catch (e) {
        res = null;
      }
    }

    // Dual-mode offline fallback: If server offline or unreachable
    if (!res || !res.success) {
      if (isLogin) {
        const localAuth = DUBankDB.loginLocalUser(username);
        res = {
          success: true,
          token: 'vault_local_token_' + Date.now(),
          user: localAuth.user,
          message: "অফলাইন ভল্ট মোডে সফলভাবে লগইন হয়েছে! তোমার সংরক্ষিত ডেটা নিরাপদ আছে।"
        };
      } else {
        const regRes = DUBankDB.registerLocalUser(username, displayName);
        if (!regRes.success) {
          const localAuth = DUBankDB.loginLocalUser(username);
          res = {
            success: true,
            token: 'vault_local_token_' + Date.now(),
            user: localAuth.user,
            message: "সফলভাবে লগইন হয়েছে!"
          };
        } else {
          res = {
            success: true,
            token: 'vault_local_token_' + Date.now(),
            user: regRes.user,
            message: "অফলাইন ভল্ট মোডে সফলভাবে অ্যাকাউন্ট তৈরি হয়েছে!"
          };
        }
      }
    }

    // Success!
    state.auth.token = res.token;
    state.auth.user = res.user;
    if (typeof DUBankDB !== 'undefined' && DUBankDB.setLocalUser) {
      DUBankDB.setLocalUser(res.user);
    }
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('du_auth_token', res.token);
      localStorage.setItem('du_auth_user', JSON.stringify(res.user));
    }
    if (res.vault) {
      DUBankDB.mergeVault(res.vault);
    }

    closeAuthModal();
    SoundFX.playCorrect();
    showToast(res.message || `${res.user.displayName || res.user.username} হিসেবে লগইন সফল হয়েছে!`, "");
    updateAuthUI();
    updatePinnedCount();
    renderPinnedList();
    renderCurrentQuestion();
  }

  function handleLogout() {
    const oldToken = state.auth.token;
    if (oldToken && state.auth.serverOnline) {
      fetch(`${API_BASE}/api/logout`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${oldToken}` }
      }).catch(() => {});
    }
    state.auth.token = null;
    state.auth.user = null;
    DUBankDB.logoutLocalUser();
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('du_auth_token');
      localStorage.removeItem('du_auth_user');
    }
    SoundFX.playClick();
    showToast("লগআউট সম্পন্ন হয়েছে।", "");
    closeAuthModal();
    updateAuthUI();
    updatePinnedCount();
    renderPinnedList();
    showLoginGate();
  }

  async function handleManualSync() {
    if (!state.auth.token) {
      showToast("সিঙ্ক করার জন্য প্রথমে লগইন করো!", "");
      openAuthModal();
      return;
    }

    showToast("সার্ভার সংযোগ পরীক্ষা হচ্ছে...", "");
    const isNowOnline = await checkServerConnection();
    if (!isNowOnline) {
      showToast("সার্ভার অফলাইন আছে। লোকাল এনক্রিপ্টেড ভল্টে তোমার সব পিন ও নোটস নিরাপদ আছে!", "");
      return;
    }

    showToast("ক্লাউড সিঙ্ক শুরু হচ্ছে...", "");
    const vault = DUBankDB.getUserVault();
    const res = await apiCall('/api/sync', 'POST', { vault });
    if (res && res.success) {
      if (res.vault) {
        DUBankDB.mergeVault(res.vault);
      }
      SoundFX.playCorrect();
      showToast("সার্ভারের সাথে সম্পূর্ণ ডেটা সিঙ্ক সম্পন্ন হয়েছে!", "");
      updatePinnedCount();
      renderPinnedList();
      renderCurrentQuestion();
    } else {
      showToast("সিঙ্ক ব্যর্থ হয়েছে! সার্ভার সংযোগ পরীক্ষা করো।", "");
    }
  }

  // ==========================================================================
  // SOCIAL & PHONE OTP AUTHENTICATION HANDLERS
  // ==========================================================================
  function parseJwt(token) {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
      return JSON.parse(jsonPayload);
    } catch(e) {
      return null;
    }
  }

  async function completeSocialAuth(provider, profile) {
    let res = null;
    if (state.auth.isOnline || (typeof navigator === 'undefined' || navigator.onLine !== false)) {
      res = await apiCall(`/api/auth/${provider}`, 'POST', profile);
      if (res && res.success) {
        state.auth.isOnline = true;
        updateServerStatusBadge(true);
      }
    }

    if (!res || !res.success) {
      const localRes = DUBankDB.socialLoginLocal(provider, profile);
      res = {
        success: true,
        token: `vault_local_${provider}_` + Date.now(),
        user: localRes.user,
        message: `${provider === 'google' ? 'গুগল' : 'ফেসবুক'} দিয়ে সফলভাবে যুক্ত হয়েছো!`
      };
    }

    state.auth.token = res.token;
    state.auth.user = res.user;
    if (typeof DUBankDB !== 'undefined' && DUBankDB.setLocalUser) {
      DUBankDB.setLocalUser(res.user);
    }
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('du_auth_token', res.token);
      localStorage.setItem('du_auth_user', JSON.stringify(res.user));
    }
    if (res.vault) {
      DUBankDB.mergeVault(res.vault);
    }

    closeAuthModal();
    SoundFX.playCorrect();
    showToast(res.message || `${res.user.displayName} হিসেবে লগইন সফল হয়েছে!`, "");
    updateAuthUI();
    updatePinnedCount();
    renderPinnedList();
  }

  async function handleGoogleLogin() {
    SoundFX.playClick();
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      showToast("তুমি অফলাইনে আছো! অফলাইন ভল্ট স্টুডেন্ট প্রোফাইল লোড করা হচ্ছে...", "");
      completeSocialAuth('google', {
        name: 'DU Offline Aspirant',
        email: 'offline.aspirant@du.ac.bd',
        googleId: 'offline_google_' + Date.now()
      });
      return;
    }
    
    const googleClientId = getConfiguredGoogleClientId();

    // 1. Google Identity Services (GIS) Token Client for authentic Google Account Chooser
    if (googleClientId && typeof google !== 'undefined' && google.accounts && google.accounts.oauth2) {
      try {
        const tokenClient = google.accounts.oauth2.initTokenClient({
          client_id: googleClientId,
          scope: "https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email",
          callback: async (resp) => {
            if (resp && resp.access_token) {
              try {
                const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                  headers: { Authorization: `Bearer ${resp.access_token}` }
                });
                const user = await res.json();
                completeSocialAuth('google', {
                  accessToken: resp.access_token,
                  name: user.name || user.email.split('@')[0],
                  email: user.email,
                  googleId: user.sub,
                  picture: user.picture || ""
                });
                return;
              } catch (e) {
                console.warn("Userinfo fetch error:", e);
              }
            }
          }
        });
        tokenClient.requestAccessToken({ prompt: 'select_account' });
        return;
      } catch (err) {
        console.warn("Google OAuth2 tokenClient error:", err);
      }
    }

    // 2. Google Identity Services ID prompt
    if (googleClientId && typeof google !== 'undefined' && google.accounts && google.accounts.id) {
      try {
        google.accounts.id.initialize({
          client_id: googleClientId,
          callback: (response) => {
            const payload = parseJwt(response.credential);
            if (payload && (payload.email || payload.name)) {
              completeSocialAuth('google', {
                credential: response.credential,
                name: payload.name || payload.email.split('@')[0],
                email: payload.email,
                googleId: payload.sub,
                picture: payload.picture || ""
              });
            }
          },
          auto_select: false,
          cancel_on_tap_outside: true
        });

        google.accounts.id.prompt((notification) => {
          if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
            promptInteractiveSocialAuth('google');
          }
        });
        return;
      } catch (err) {
        console.warn("Google GIS prompt fallback:", err);
      }
    }

    // 3. Fallback: interactive modal with direct online/offline option
    promptInteractiveSocialAuth('google');
  }

  async function executeDirectGoogleLogin() {
    promptInteractiveSocialAuth('google');
  }

  async function handleFacebookLogin() {
    SoundFX.playClick();
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      showToast("তুমি অফলাইনে আছো! অফলাইন ভল্ট স্টুডেন্ট প্রোফাইল লোড করা হচ্ছে...", "");
      completeSocialAuth('facebook', {
        name: 'Facebook Offline Aspirant',
        email: 'offline.fb@student.du',
        facebookId: 'offline_fb_' + Date.now()
      });
      return;
    }
    
    const facebookAppId = getConfiguredFacebookAppId();

    // Check if Facebook SDK is initialized
    if (facebookAppId && typeof FB !== 'undefined' && FB.login) {
      try {
        FB.login(function(response) {
          if (response && response.authResponse) {
            FB.api('/me', { fields: 'name, email, picture' }, function(fbUser) {
              completeSocialAuth('facebook', {
                accessToken: response.authResponse.accessToken,
                name: (fbUser && fbUser.name) || 'Facebook Student',
                email: (fbUser && fbUser.email) || ((fbUser && fbUser.name) ? fbUser.name.toLowerCase().replace(/\s+/g, '.') + '@facebook.com' : ''),
                facebookId: (fbUser && fbUser.id) || response.authResponse.userID || ('fbid_' + Date.now()),
                picture: (fbUser && fbUser.picture && fbUser.picture.data) ? fbUser.picture.data.url : ''
              });
            });
          } else {
            promptInteractiveSocialAuth('facebook');
          }
        }, { scope: 'public_profile,email' });
        return;
      } catch (err) {
        console.warn("FB SDK login fallback:", err);
      }
    }

    // Direct authentic Facebook sign-in modal
    promptInteractiveSocialAuth('facebook');
  }

  async function executeDirectFacebookLogin() {
    promptInteractiveSocialAuth('facebook');
  }

  function promptInteractiveSocialAuth(provider) {
    const isGoogle = provider === 'google';
    const modalId = 'interactiveSocialModal';
    let modal = document.getElementById(modalId);
    if (!modal) {
      modal = document.createElement('div');
      modal.id = modalId;
      modal.className = 'modal-overlay';
      modal.style.zIndex = '9999';
      document.body.appendChild(modal);
    }

    const title = isGoogle ? "Sign in with Google Account" : "Sign in with Facebook Account";
    const emailPlaceholder = isGoogle ? "তোমার আসল জিমেইল (যেমন: hameem.du@gmail.com)" : "তোমার ফেসবুক ইমেইল (ঐচ্ছিক)";
    const namePlaceholder = isGoogle ? "তোমার পূর্ণ নাম (e.g. Hameem Mahmud)" : "তোমার ফেসবুকের নাম";

    modal.innerHTML = `
      <div class="auth-modal-box" style="max-width: 420px; animation: popIn 0.25s ease;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
          <h3 style="font-size: 16px; font-weight: 800; color: var(--accent-primary); margin: 0; display: flex; align-items: center; gap: 8px;">
            <span>${title}</span>
          </h3>
          <button class="drawer-close-btn" onclick="document.getElementById('${modalId}').style.display='none'" title="Close">✕</button>
        </div>
        <p style="font-size: 12px; color: var(--text-secondary); margin-bottom: 14px; line-height: 1.4;">
          ${isGoogle ? 'Enter your real Gmail address and name to sign in:' : 'Enter your real Facebook name and email to sign in:'}
        </p>
        <div style="display: flex; flex-direction: column; gap: 12px;">
          <div>
            <label style="font-size: 11.5px; font-weight: 700; color: var(--text-secondary); display: block; margin-bottom: 4px;">
              ${isGoogle ? 'Gmail ID / Email:' : 'Email Address (Optional):'}
            </label>
            <input type="email" id="interactiveSocialEmail" class="drawer-select" style="width: 100%;" placeholder="${emailPlaceholder}">
          </div>
          <div>
            <label style="font-size: 11.5px; font-weight: 700; color: var(--text-secondary); display: block; margin-bottom: 4px;">
              পূর্ণ নাম (Full Name):
            </label>
            <input type="text" id="interactiveSocialName" class="drawer-select" style="width: 100%;" placeholder="${namePlaceholder}">
          </div>
          <div id="interactiveSocialErr" style="color: var(--danger); font-size: 12px; font-weight: 600; display: none;"></div>
          <button type="button" class="nav-btn primary" style="width: 100%; justify-content: center; padding: 11px; margin-top: 6px; font-weight: 700;" onclick="App.submitInteractiveSocial('${provider}')">
            <span>${isGoogle ? 'Google দিয়ে এগিয়ে যাও' : 'Facebook দিয়ে এগিয়ে যাও'}</span> <span>➔</span>
          </button>
          <button type="button" onclick="document.getElementById('${modalId}').style.display='none'" style="background: none; border: none; color: var(--text-muted); font-size: 12px; cursor: pointer; margin-top: 4px;">
            বাতিল করো (Cancel)
          </button>
        </div>
      </div>
    `;
    modal.style.display = 'flex';
    setTimeout(() => {
      const emailField = document.getElementById("interactiveSocialEmail");
      if (emailField) emailField.focus();
    }, 50);
  }

  function submitInteractiveSocial(provider) {
    const emailField = document.getElementById("interactiveSocialEmail");
    const nameField = document.getElementById("interactiveSocialName");
    const errField = document.getElementById("interactiveSocialErr");

    const email = emailField ? emailField.value.trim() : "";
    const name = nameField ? nameField.value.trim() : "";

    if (errField) errField.style.display = "none";

    if (provider === 'google' && (!email || !email.includes('@'))) {
      if (errField) {
        errField.innerText = "একটি সঠিক জিমেইল বা ইমেইল ঠিকানা প্রদান করো!";
        errField.style.display = "block";
      }
      return;
    }

    const modal = document.getElementById('interactiveSocialModal');
    if (modal) modal.style.display = 'none';

    if (provider === 'google') {
      completeSocialAuth('google', {
        email: email,
        name: name || email.split('@')[0],
        googleId: 'gid_' + Date.now(),
        picture: ''
      });
    } else {
      completeSocialAuth('facebook', {
        name: name || (email ? email.split('@')[0] : 'Facebook Student'),
        email: email || '',
        facebookId: 'fbid_' + Date.now(),
        picture: ''
      });
    }
  }

  // DIRECT PHONE LOGIN (NO OTP)
  function showPhoneLoginView() {
    SoundFX.playClick();
    const social = document.getElementById("socialAuthSection");
    const div = document.getElementById("authStandardDivider");
    const tabs = document.getElementById("authTabsContainer");
    const form = document.getElementById("authForm");
    const phoneView = document.getElementById("phoneAuthView");
    const title = document.getElementById("authModalTitle");

    if (social) social.style.display = "none";
    if (div) div.style.display = "none";
    if (tabs) tabs.style.display = "none";
    if (form) form.style.display = "none";
    if (phoneView) phoneView.style.display = "block";
    if (title) title.innerText = "Phone Sign In";

    const phoneInp = document.getElementById("phoneInput");
    if (phoneInp) phoneInp.focus();
  }

  function backToMainAuth() {
    SoundFX.playClick();
    const social = document.getElementById("socialAuthSection");
    const div = document.getElementById("authStandardDivider");
    const tabs = document.getElementById("authTabsContainer");
    const form = document.getElementById("authForm");
    const phoneView = document.getElementById("phoneAuthView");
    const forgotView = document.getElementById("forgotPasswordView");
    const title = document.getElementById("authModalTitle");

    if (social) social.style.display = "flex";
    if (div) div.style.display = "flex";
    if (tabs) tabs.style.display = "flex";
    if (form) form.style.display = "block";
    if (phoneView) phoneView.style.display = "none";
    if (forgotView) forgotView.style.display = "none";
    if (title) title.innerText = state.authModalTab === 'login' ? "Account Authentication" : "Create Account";
  }

  function showForgotPasswordView() {
    SoundFX.playClick();
    const social = document.getElementById("socialAuthSection");
    const div = document.getElementById("authStandardDivider");
    const tabs = document.getElementById("authTabsContainer");
    const form = document.getElementById("authForm");
    const phoneView = document.getElementById("phoneAuthView");
    const forgotView = document.getElementById("forgotPasswordView");
    const title = document.getElementById("authModalTitle");

    if (social) social.style.display = "none";
    if (div) div.style.display = "none";
    if (tabs) tabs.style.display = "none";
    if (form) form.style.display = "none";
    if (phoneView) phoneView.style.display = "none";
    if (forgotView) forgotView.style.display = "block";
    if (title) title.innerText = "Account Recovery (OTP)";
  }

  async function handleDirectPhoneLogin() {
    const phoneInp = document.getElementById("phoneInput");
    const nameInp = document.getElementById("phoneDisplayName");
    const phone = phoneInp ? phoneInp.value.trim() : "";
    const displayName = nameInp ? nameInp.value.trim() : "";

    const cleanPhone = phone.replace(/[^0-9]/g, '');
    if (!cleanPhone || cleanPhone.length < 11) {
      showToast("সঠিক ১১ ডিজিটের মোবাইল নাম্বার প্রদান করো!", "");
      if (phoneInp) phoneInp.focus();
      return;
    }

    SoundFX.playClick();
    showToast("মোবাইল নাম্বার দিয়ে অ্যাকাউন্ট প্রস্তুত হচ্ছে...", "");

    let res = null;
    if (state.auth.isOnline || (typeof navigator === 'undefined' || navigator.onLine !== false)) {
      try {
        res = await apiCall('/api/auth/phone', 'POST', { phone: cleanPhone, displayName });
        if (res && res.success) {
          state.auth.isOnline = true;
          updateServerStatusBadge(true);
        }
      } catch (e) {
        res = null;
      }
    }

    if (!res || !res.success) {
      const localRes = DUBankDB.phoneLoginLocal(cleanPhone, displayName);
      res = {
        success: true,
        token: 'vault_local_phone_' + Date.now(),
        user: localRes.user,
        message: "মোবাইল নাম্বার দিয়ে সফলভাবে লগইন সম্পন্ন হয়েছে!"
      };
    }

    state.auth.token = res.token;
    state.auth.user = res.user;
    if (typeof DUBankDB !== 'undefined' && DUBankDB.setLocalUser) {
      DUBankDB.setLocalUser(res.user);
    }
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('du_auth_token', res.token);
      localStorage.setItem('du_auth_user', JSON.stringify(res.user));
    }
    if (res.vault) {
      DUBankDB.mergeVault(res.vault);
    }

    closeAuthModal();
    SoundFX.playCorrect();
    showToast(res.message || "মোবাইল নাম্বার দিয়ে সফলভাবে যুক্ত হয়েছো!", "");
    updateAuthUI();
    updatePinnedCount();
    renderPinnedList();
  }

  async function handleSendOtp() {
    await handleDirectPhoneLogin();
  }
  async function handleVerifyOtp() {
    await handleDirectPhoneLogin();
  }

  // Admin Portal Redirection (Dedicated standalone admin_portal.html)
  function openAdminModal() {
    window.open('admin_portal.html', '_blank');
  }
  function closeAdminModal() {}
  function unlockAdminDashboard() {}
  function refreshAdminData() {}
  function filterAdminUsers() {}
  function exportAdminUsersCSV() {}
  function handleDeleteAdminUser() {}

  function checkStudyReminder() {
    // Permanently removed per user specification: No top study goal/streak banner across any page
    const reminderBar = document.getElementById("studyReminderBar");
    if (reminderBar) reminderBar.style.display = "none";
  }

  function dismissReminder() {
    const bar = document.getElementById("studyReminderBar");
    if (bar) bar.style.display = "none";
  }

  // ==========================================================================
  // ANDROID PHONE & PWA GUIDE MODAL CONTROLLER
  // ==========================================================================
  function openPhoneGuideModal() {
    if (DOM.phoneGuideModal) {
      DOM.phoneGuideModal.style.display = "flex";
      if (state.auth.serverInfo && state.auth.serverInfo.localIp && DOM.phoneGuideIpText) {
        DOM.phoneGuideIpText.innerText = `http://${state.auth.serverInfo.localIp}:${state.auth.serverInfo.port || 3000}`;
      }
    }
  }

  function closePhoneGuideModal() {
    if (DOM.phoneGuideModal) {
      DOM.phoneGuideModal.style.display = "none";
    }
  }

  function copyPhoneIp() {
    const text = DOM.phoneGuideIpText ? DOM.phoneGuideIpText.innerText : 'http://localhost:3000';
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        showToast("আইপি অ্যাড্রেস কপি হয়েছে!", "");
      });
    } else {
      showToast("আইপি: " + text, "");
    }
  }

  // Bookmarking
  function toggleCurrentBookmark() {
    const q = state.currentQuestions[state.currentIndex];
    if (!q) return;
    const isBookmarked = DUBankDB.toggleBookmark(q.id);
    SoundFX.playClick();
    showToast(isBookmarked ? "প্রশ্নটি বুকমার্কে সংরক্ষিত হয়েছে!" : "বুকমার্ক থেকে সরানো হয়েছে।", isBookmarked ? "" : "");
    updateBookmarksCount();
    if (state.currentMode === "bookmarks") {
      state.currentQuestions = DUBankDB.getQuestions(state.currentFilters);
      if (state.currentIndex >= state.currentQuestions.length) {
        state.currentIndex = Math.max(0, state.currentQuestions.length - 1);
      }
    }
    renderCurrentQuestion();
  }

  // Text to Speech
  function speakCurrentQuestion() {
    const q = state.currentQuestions[state.currentIndex];
    if (!q) return;

    if (!('speechSynthesis' in window)) {
      showToast("তোমার ব্রাউজারে স্পিচ সিন্থেসিস সমর্থিত নয়!", "");
      return;
    }

    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      showToast("ভয়েসওভার বন্ধ করা হয়েছে।", "");
      return;
    }

    let textToSpeak = "";
    if (q.type === "lecture") {
      const highlightsText = (q.highlights && q.highlights.length > 0) ? q.highlights.join("। ") : "";
      textToSpeak = `${q.title || ""}${q.subtitle ? "। " + q.subtitle : ""}${highlightsText ? "। মূল বিষয়সমূহ: " + highlightsText : ""}`;
    } else {
      const correctOption = (q.options && q.options[q.answer]) ? q.options[q.answer] : "";
      textToSpeak = `${q.question || ""}। ${correctOption ? "সঠিক উত্তর: " + correctOption + "।" : ""} ${q.explanation ? "ব্যাখ্যা: " + q.explanation : ""}`;
    }
    // Clean any HTML tags before speech synthesis
    textToSpeak = textToSpeak.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = q.subject === "english" ? "en-US" : "bn-BD";
    utterance.rate = 0.95;

    window.speechSynthesis.speak(utterance);
    showToast("ভয়েসওভার শুরু হয়েছে...", "");
  }

  // Share Question Card / Text
  function shareCurrentQuestion() {
    const q = state.currentQuestions[state.currentIndex];
    if (!q) return;

    const shareText = q.type === "lecture"
      ? ` ঢাকা বিশ্ববিদ্যালয় ২০ দিনের মেগা স্লাইড:\n\n ${q.title}\n${q.subtitle || ''}\n\n#DU_Admission #20DayRoutine`
      : `ঢাবি ${q.unit || 'ভর্তি পরীক্ষা'} ইউনিট (${q.year || ''}) প্রশ্ন:\n\n${q.question}\n\nসঠিক উত্তর: ${q.options ? q.options[q.answer] : ''}\n\nব্যাখ্যা: ${q.explanation || ''}\n\nকনফিউশন হ্যাক: ${q.confusion || ''}\n\n#DU_Admission #QuestionBank`;

    if (navigator.share) {
      navigator.share({
        title: "ঢাকা বিশ্ববিদ্যালয় প্রশ্নব্যাংক",
        text: shareText
      }).catch(() => copyToClipboard(shareText));
    } else {
      copyToClipboard(shareText);
    }
  }

  function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
      showToast("প্রশ্নের ফ্ল্যাশকার্ড ক্লিপবোর্ডে কপি হয়েছে!", "");
    }).catch(() => {
      showToast("কপি করতে সমস্যা হয়েছে।", "");
    });
  }

  // Mode Switching
  function switchMode(newMode, preserveSlideDeck = false) {
    if (state.currentMode === "exam" && newMode !== "exam") {
      if (state.exam.timerInterval) {
        clearInterval(state.exam.timerInterval);
        state.exam.timerInterval = null;
      }
      state.exam.active = false;
    }

    state.currentMode = newMode;
    SoundFX.playClick();
    closeDrawer();

    DOM.modeTabs.forEach(tab => {
      tab.classList.toggle("active", tab.dataset.mode === newMode);
    });

    const mobileNavItems = document.querySelectorAll(".mobile-nav-item");
    mobileNavItems.forEach(item => {
      item.classList.toggle("active", item.dataset.nav === newMode);
    });

    if (DOM.routineWorkspace) DOM.routineWorkspace.style.display = (newMode === "routine") ? "block" : "none";
    if (DOM.libraryWorkspace) DOM.libraryWorkspace.style.display = (newMode === "library") ? "block" : "none";
    if (DOM.slideWorkspace) DOM.slideWorkspace.style.display = (newMode === "study" || newMode === "bookmarks") ? "block" : "none";
    if (DOM.masterConceptsView) DOM.masterConceptsView.style.display = (newMode === "concepts") ? "block" : "none";
    if (DOM.examWorkspace) DOM.examWorkspace.style.display = (newMode === "exam") ? "block" : "none";

    if (newMode === "routine") {
      renderRoutineView();
    } else if (newMode === "library") {
      renderLibraryView();
    } else if (newMode === "study") {
      state.currentFilters.bookmarkedOnly = false;
      if (!preserveSlideDeck) {
        if (state.currentDeckType === "books" && state.selectedDeckModule) {
          startModuleSlide(state.selectedDeckModule);
        } else if (state.currentDeckType === "day" && state.selectedDeckDay) {
          startDayMegaSlide(state.selectedDeckDay);
        } else if (state.currentDeckType === "concepts") {
          startConceptsSlide("all");
        } else {
          state.currentDeckType = "bank";
          loadQuestions();
        }
      }
    } else if (newMode === "bookmarks") {
      state.currentFilters.bookmarkedOnly = true;
      state.currentDeckType = "bank";
      loadQuestions();
    } else if (newMode === "concepts") {
      renderMasterSlides();
    } else if (newMode === "exam") {
      renderExamView();
    }
  }

  // ==========================================================================
  // 20-DAY MEGA ROUTINE CONTROLLER
  // ==========================================================================
  function selectRoutineDay(dayNum) {
    SoundFX.playClick();
    state.selectedRoutineDay = dayNum;
    renderRoutineView();
  }

  function selectRoutineSubject(subj) {
    SoundFX.playClick();
    state.selectedRoutineSubject = subj;
    const navBtns = document.querySelectorAll(".day-sub-tab-btn");
    if (navBtns && navBtns.length > 0) {
      navBtns.forEach(btn => {
        const txt = btn.innerText.trim().toLowerCase();
        if (txt.startsWith(subj.toLowerCase()) || (subj === 'practice' && txt.includes('practice'))) {
          btn.classList.add("active");
        } else {
          btn.classList.remove("active");
        }
      });
    }
    const contentPanel = document.querySelector(".day-subject-content");
    const routine = DUBankDB.get20DayRoutine();
    const currentDay = DUBankDB.getDayRoutine(state.selectedRoutineDay) || (routine && routine[0]);
    if (contentPanel && currentDay) {
      contentPanel.innerHTML = renderRoutineSubjectPanel(currentDay, subj);
    } else {
      renderRoutineView();
    }
  }

  function toggleRoutineDayComplete(dayNum) {
    const isCompleted = DUBankDB.toggleDayCompleted(dayNum);
    if (isCompleted) {
      SoundFX.playCorrect();
      showToast(`অভিনন্দন! তুমি Day ${dayNum}-এর পড়া সম্পন্ন করেছো! `, "");
    } else {
      SoundFX.playClick();
      showToast(`Day ${dayNum}-এর সম্পন্ন স্ট্যাটাস প্রত্যাহার করা হয়েছে।`, "");
    }
    renderRoutineView();
  }

  
  // ==========================================================================
  // MEGA SLIDE DECK CONTROLLER (DAY DECK, BOOK DECK, BANK, CONCEPTS)
  // ==========================================================================
  function renderDeckSubSelector() {
    const container = document.getElementById("deckSubSelector");
    if (!container) return;

    document.querySelectorAll(".slide-deck-pill").forEach(p => p.classList.remove("active"));
    if (state.currentDeckType === "day") {
      const p = document.getElementById("deckPillDay");
      if (p) p.classList.add("active");
    } else if (state.currentDeckType === "books") {
      const p = document.getElementById("deckPillBooks");
      if (p) p.classList.add("active");
    } else if (state.currentDeckType === "bank") {
      const p = document.getElementById("deckPillBank");
      if (p) p.classList.add("active");
    } else if (state.currentDeckType === "concepts") {
      const p = document.getElementById("deckPillConcepts");
      if (p) p.classList.add("active");
    }

    if (state.currentDeckType === "day") {
      const routine = DUBankDB.get20DayRoutine();
      const currentDay = DUBankDB.getDayRoutine(state.selectedDeckDay) || routine[0];
      const lib = DUBankDB.getMegaLibrary();
      const dayModules = (lib.modules || []).filter(m => (m.day === state.selectedDeckDay || (Array.isArray(m.days) && m.days.includes(state.selectedDeckDay))));

      container.innerHTML = `
        <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
          <span style="font-size: 12px; color: var(--text-muted); font-weight: 700;">Routine Day:</span>
          <select class="deck-select-dropdown" style="max-width: 220px;" onchange="App.startDayMegaSlide(parseInt(this.value))">
            ${routine.map(d => {
              const cleanTitle = String(d.title || '').replace(/^Day\s+\d+\s*:\s*/i, '');
              return `
              <option value="${d.day}" ${d.day === state.selectedDeckDay ? 'selected' : ''}>
                Day ${d.day}: ${cleanTitle}
              </option>
            `;
            }).join("")}
          </select>
          <button class="nav-btn primary" style="padding: 4px 10px; font-size: 11.5px;" onclick="App.startDayPracticeSlide(${state.selectedDeckDay})">
            <span>Practice Questions</span>
          </button>
          ${dayModules.length > 0 ? `
            <span style="font-size: 11.5px; color: var(--text-muted); font-weight: 700; margin-left: 4px;">Day Modules:</span>
            ${dayModules.map(m => `
              <button class="nav-btn" style="padding: 3px 8px; font-size: 11px; background: var(--bg-tertiary);" onclick="App.startModuleSlide('${m.id}')" title="${m.title}">
                <span>${m.title.split(' ')[0]}</span>
              </button>
            `).join("")}
          ` : ''}
        </div>
      `;
    } else if (state.currentDeckType === "books") {
      const lib = DUBankDB.getMegaLibrary();
      const currentMod = lib.modules.find(m => m.id === state.selectedDeckModule) || lib.modules[0];
      let selectedBookId = state.selectedDeckBookFilter || "all";

      let filteredModules = selectedBookId === "all"
        ? lib.modules
        : lib.modules.filter(m => m.bookId === selectedBookId);

      if (state.selectedDeckModule && selectedBookId !== "all" && !filteredModules.some(m => m.id === state.selectedDeckModule)) {
        selectedBookId = currentMod.bookId;
        state.selectedDeckBookFilter = selectedBookId;
        filteredModules = lib.modules.filter(m => m.bookId === selectedBookId);
      }

      const totalCount = lib.modules ? lib.modules.length : 74;
      const bnCount = (lib.modules || []).filter(m => m.bookId === 'book_bangla').length || 34;
      const enCount = (lib.modules || []).filter(m => m.bookId === 'book_english').length || 20;
      const gkCount = (lib.modules || []).filter(m => m.bookId === 'book_gk').length || 20;

      container.innerHTML = `
        <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
          <span style="font-size: 12px; color: var(--text-muted); font-weight: 700;">Book:</span>
          <select class="deck-select-dropdown" style="max-width: 190px;" onchange="App.setDeckBookFilter(this.value)">
            <option value="all" ${selectedBookId === 'all' ? 'selected' : ''}>All Books (${totalCount} Chapters)</option>
            <option value="book_bangla" ${selectedBookId === 'book_bangla' ? 'selected' : ''}>Bangla Bichitra (${bnCount})</option>
            <option value="book_english" ${selectedBookId === 'book_english' ? 'selected' : ''}>English Master (${enCount})</option>
            <option value="book_gk" ${selectedBookId === 'book_gk' ? 'selected' : ''}>DU GK Master (${gkCount})</option>
          </select>

          <span style="font-size: 12px; color: var(--text-muted); font-weight: 700;">Chapter:</span>
          <select class="deck-select-dropdown" style="max-width: 300px;" onchange="App.startModuleSlide(this.value)">
            ${filteredModules.map(m => `
              <option value="${m.id}" ${m.id === state.selectedDeckModule ? 'selected' : ''}>
                ${m.title} (${m.slides ? m.slides.length : 7} Slides)
              </option>
            `).join("")}
          </select>

          <button class="nav-btn" style="padding: 4px 8px; font-size: 11px;" title="Previous Chapter" onclick="App.prevModuleDeck()">
            <span>◀ Prev</span>
          </button>
          <button class="nav-btn" style="padding: 4px 8px; font-size: 11px;" title="Next Chapter" onclick="App.nextModuleDeck()">
            <span>Next ▶</span>
          </button>
          <button class="nav-btn" style="padding: 4px 10px; font-size: 11.5px; background: rgba(139,0,0,0.12); color: var(--accent-primary); font-weight: 800;" onclick="App.openFullStoryFromSlide('${state.selectedDeckModule}')" title="Read Full Book Story with Context & Glossary">
            <span>Full Book Story</span>
          </button>
        </div>
      `;
    } else if (state.currentDeckType === "bank") {
      const years = DUBankDB.getYears();
      const currentYear = state.currentFilters.year || "all";
      const currentQType = state.currentFilters.questionType || "all";
      const currentSub = state.currentFilters.subject || "all";
      container.innerHTML = `
        <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
          <span style="font-size: 12px; color: var(--text-muted); font-weight: 700;">Year:</span>
          <select class="deck-select-dropdown" style="max-width: 175px;" onchange="App.setBankFilter('year', this.value)">
            <option value="all" ${currentYear === 'all' ? 'selected' : ''}>All Years (2008-2025)</option>
            ${years.map(y => `
              <option value="${y}" ${currentYear === y ? 'selected' : ''}>${y} Session</option>
            `).join("")}
          </select>

          <span style="font-size: 12px; color: var(--text-muted); font-weight: 700;">Type:</span>
          <select class="deck-select-dropdown" style="max-width: 165px;" onchange="App.setBankFilter('questionType', this.value)">
            <option value="all" ${currentQType === 'all' ? 'selected' : ''}>All (MCQ & Written)</option>
            <option value="mcq" ${currentQType === 'mcq' ? 'selected' : ''}>MCQ Only</option>
            <option value="written" ${currentQType === 'written' ? 'selected' : ''}>Written Only</option>
          </select>

          <span style="font-size: 12px; color: var(--text-muted); font-weight: 700;">Subject:</span>
          <select class="deck-select-dropdown" style="max-width: 130px;" onchange="App.setBankFilter('subject', this.value)">
            <option value="all" ${currentSub === 'all' ? 'selected' : ''}>All Subjects</option>
            <option value="bangla" ${currentSub === 'bangla' ? 'selected' : ''}>Bangla</option>
            <option value="english" ${currentSub === 'english' ? 'selected' : ''}>English</option>
            <option value="gk" ${currentSub === 'gk' ? 'selected' : ''}>General Knowledge</option>
          </select>
        </div>
      `;
    } else if (state.currentDeckType === "concepts") {
      container.innerHTML = `
        <span style="font-size: 12px; color: var(--text-muted); font-weight: 700;">Concept Category:</span>
        <select class="deck-select-dropdown" onchange="App.startConceptsSlide(this.value)">
          <option value="all">All Subjects (18 Golden Rules)</option>
          <option value="bangla">Bangla Grammar</option>
          <option value="english">English Grammar</option>
          <option value="gk">General Knowledge</option>
        </select>
      `;
    }
  }

  function setDeckBookFilter(bookId) {
    state.selectedDeckBookFilter = bookId;
    state.selectedLibraryBook = bookId;
    const lib = DUBankDB.getMegaLibrary();
    const filtered = bookId === "all" ? lib.modules : lib.modules.filter(m => m.bookId === bookId);
    if (filtered.length > 0) {
      if (!filtered.some(m => m.id === state.selectedDeckModule)) {
        startModuleSlide(filtered[0].id);
      } else {
        renderDeckSubSelector();
      }
    } else {
      renderDeckSubSelector();
    }
  }

  function prevModuleDeck() {
    const lib = DUBankDB.getMegaLibrary();
    const bookId = state.selectedDeckBookFilter || "all";
    const filtered = bookId === "all" ? lib.modules : lib.modules.filter(m => m.bookId === bookId);
    let currIdx = filtered.findIndex(m => m.id === state.selectedDeckModule);
    if (currIdx === -1) {
      currIdx = lib.modules.findIndex(m => m.id === state.selectedDeckModule);
      if (currIdx > 0) {
        startModuleSlide(lib.modules[currIdx - 1].id);
        return;
      }
    }
    if (currIdx > 0) {
      startModuleSlide(filtered[currIdx - 1].id);
    } else {
      showToast("এটি তালিকার প্রথম অধ্যায়!", "");
    }
  }

  function nextModuleDeck() {
    const lib = DUBankDB.getMegaLibrary();
    const bookId = state.selectedDeckBookFilter || "all";
    const filtered = bookId === "all" ? lib.modules : lib.modules.filter(m => m.bookId === bookId);
    let currIdx = filtered.findIndex(m => m.id === state.selectedDeckModule);
    if (currIdx === -1) {
      currIdx = lib.modules.findIndex(m => m.id === state.selectedDeckModule);
      if (currIdx >= 0 && currIdx < lib.modules.length - 1) {
        startModuleSlide(lib.modules[currIdx + 1].id);
        return;
      }
    }
    if (currIdx >= 0 && currIdx < filtered.length - 1) {
      startModuleSlide(filtered[currIdx + 1].id);
    } else {
      showToast("এটি তালিকার শেষ অধ্যায়!", "");
    }
  }

  function handleQuickBookChange(bookId) {
    state.selectedLibraryBook = bookId;
    state.selectedDeckBookFilter = bookId;
    renderLibraryView();
  }

  function switchToDayDeck() {
    state.currentDeckType = "day";
    startDayMegaSlide(state.selectedRoutineDay || 1);
  }

  function switchToBookDeck() {
    state.currentDeckType = "books";
    startModuleSlide(state.selectedDeckModule || "mod_bn_01");
  }

  function switchToBankDeck() {
    state.currentDeckType = "bank";
    switchMode("study", true);
    loadQuestions();
  }

  function switchToConceptsDeck() {
    state.currentDeckType = "concepts";
    startConceptsSlide("all");
  }

  function returnFromSlide() {
    SoundFX.playClick();
    const returnMode = state.slideReturnMode || (state.currentDeckType === "day" ? "routine" : "library");
    state.slideReturnMode = null;
    switchMode(returnMode);
  }

  function startDayMegaSlide(dayNum, originMode) {
    if (originMode) {
      state.slideReturnMode = originMode;
    } else if (state.currentMode === 'routine' || !state.slideReturnMode) {
      state.slideReturnMode = 'routine';
    }
    SoundFX.playClick();
    const slides = DUBankDB.getDayMegaSlides(dayNum);
    if (!slides || slides.length === 0) {
      showToast("এই দিনের স্লাইড লোড করা যায়নি!", "");
      return;
    }
    state.currentQuestions = slides;
    state.currentIndex = 0;
    state.currentDeckType = "day";
    state.selectedDeckDay = parseInt(dayNum);
    state.selectedRoutineDay = parseInt(dayNum);
    switchMode("study", true);
    if (DOM.activeFilterBadge) {
      DOM.activeFilterBadge.innerHTML = `<span>Day ${dayNum} Mega Slides</span> • <span>${slides.length} Slides</span>`;
    }
    renderDeckSubSelector();
    renderCurrentQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function startModuleSlide(moduleId, originMode) {
    if (originMode) {
      state.slideReturnMode = originMode;
    } else if (state.currentMode === 'library') {
      state.slideReturnMode = 'library';
    } else if (state.currentMode === 'routine') {
      state.slideReturnMode = 'routine';
    }
    SoundFX.playClick();
    const slides = DUBankDB.getModuleMegaSlides(moduleId);
    if (!slides || slides.length === 0) {
      showToast("মডিউল স্লাইড লোড করা যায়নি!", "");
      return;
    }
    const lib = DUBankDB.getMegaLibrary();
    const mod = (lib.modules || []).find(m => m.id === moduleId);
    if (mod && mod.bookId) {
      if (state.selectedDeckBookFilter !== "all") {
        state.selectedDeckBookFilter = mod.bookId;
      }
      if (state.selectedLibraryBook !== "all") {
        state.selectedLibraryBook = mod.bookId;
      }
    }
    state.currentQuestions = slides;
    state.currentIndex = 0;
    state.currentDeckType = "books";
    state.selectedDeckModule = moduleId;
    state.selectedDedicatedChapter = moduleId;
    switchMode("study", true);
    if (DOM.activeFilterBadge) {
      const topicName = (slides[0] && slides[0].topic) || (mod ? mod.title : "Chapter Slides");
      DOM.activeFilterBadge.innerHTML = `<span>${topicName}</span> • <span>${slides.length} Slides</span>`;
    }
    renderDeckSubSelector();
    renderCurrentQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function startConceptsSlide(category = "all") {
    SoundFX.playClick();
    const masterSlides = DUBankDB.getMasterSlides(category);
    if (!masterSlides || masterSlides.length === 0) return;

    const slides = masterSlides.map(s => ({
      id: s.id,
      type: "lecture",
      badgeIcon: s.icon || "",
      badgeText: s.badge || "মাস্টার রুল",
      dayTag: "মাস্টার কনসেপ্টস",
      subject: s.category,
      subjectBn: s.category === "bangla" ? "বাংলা" : (s.category === "english" ? "ইংরেজি" : "সাধারণ জ্ঞান"),
      topic: s.title,
      title: `${s.icon} ${s.title}`,
      subtitle: s.subtitle,
      bodyHtml: `
        <div style="background: var(--bg-tertiary); padding: 12px 16px; border-radius: var(--radius-md); margin-bottom: 14px; font-weight: 600; font-size: 14.5px;">
           ${s.content.ruleTitle}: <span style="font-weight: 400; color: var(--text-secondary);">${s.content.explanation}</span>
        </div>
        <div class="twin-cards-container">
          ${s.content.cards.map(card => `
            <div class="analysis-card ${card.type === 'highlight' ? 'easy-explanation' : 'confusion-alert'}">
              <div class="card-heading">
                <span>${card.type === 'highlight' ? '' : ''}</span>
                <span>${card.title}</span>
              </div>
              <div class="card-body-text">
                <p style="margin-bottom: 8px;">${card.text.replace(/\n/g, '<br>')}</p>
                <div style="background: var(--bg-card); padding: 8px; border-radius: var(--radius-sm); border: 1px dashed var(--border-color); font-weight: 500;">
                  <strong>উদাহরণ:</strong> ${card.example.replace(/\n/g, '<br>')}
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      `,
      tips: s.content.proTip
    }));

    state.currentQuestions = slides;
    state.currentIndex = 0;
    state.currentDeckType = "concepts";
    switchMode("study", true);
    if (DOM.activeFilterBadge) {
      DOM.activeFilterBadge.innerHTML = `<span>Master Concepts</span> • <span>${slides.length} Slides</span>`;
    }
    renderDeckSubSelector();
    renderCurrentQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function startDayPracticeSlide(dayNum, originMode) {
    if (originMode) {
      state.slideReturnMode = originMode;
    } else if (state.currentMode === 'routine' || !state.slideReturnMode) {
      state.slideReturnMode = 'routine';
    }
    SoundFX.playClick();
    const dayQuestions = DUBankDB.getQuestionsForDay(dayNum);
    if (!dayQuestions || dayQuestions.length === 0) {
      showToast("এই দিনের জন্য প্রশ্ন লোড হচ্ছে...", "");
      return;
    }
    state.currentQuestions = dayQuestions.map((q, idx) => ({
      ...q,
      type: "mcq",
      dayTag: `Day ${dayNum} • Question ${idx + 1}/${dayQuestions.length}`
    }));
    state.currentIndex = 0;
    state.currentDeckType = "day";
    state.selectedDeckDay = parseInt(dayNum);
    state.selectedRoutineDay = parseInt(dayNum);
    switchMode("study", true);
    if (DOM.activeFilterBadge) {
      DOM.activeFilterBadge.innerHTML = `<span>Day ${dayNum} Practice</span> • <span>${dayQuestions.length} Questions</span>`;
    }
    renderDeckSubSelector();
    renderCurrentQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==========================================================================
  // HELPER: FORMAT SUBJECT BADGE TITLE
  // ==========================================================================
  function formatSubjectBadgeTitle(m) {
    if (!m) return "";
    let title = m.title || "";
    title = title.replace(/\s*-\s*১ম পত্র.*$/, '')
                 .replace(/\s*-\s*২য় পত্র.*$/, '')
                 .replace(/\s*\(ব্যাকরণ মাস্টার\).*$/, '')
                 .replace(/\s*সমগ্র.*$/, '');
    
    if (m.bookId === 'book_bangla') {
      const num = parseInt((m.id || '').replace('mod_bn_', ''));
      const paper = num <= 14 ? 'Bangla 1st' : 'Bangla 2nd';
      return `${title} <span class="subject-sub-badge">(${paper})</span>`;
    } else if (m.bookId === 'book_english') {
      return `${title} <span class="subject-sub-badge">(English)</span>`;
    } else if (m.bookId === 'book_gk') {
      return `${title} <span class="subject-sub-badge">(GK)</span>`;
    }
    return title;
  }

  // ==========================================================================
  // ROUTINE VIEW RENDERER
  // ==========================================================================
  function renderRoutineView() {
    if (!DOM.routineWorkspace) return;
    const routine = DUBankDB.get20DayRoutine();
    if (!routine || routine.length === 0) {
      DOM.routineWorkspace.innerHTML = `<div style="padding: 20px; text-align: center;">রুটিন লোড হচ্ছে...</div>`;
      return;
    }

    const currentDay = DUBankDB.getDayRoutine(state.selectedRoutineDay) || routine[0];
    const completedDaysCount = DUBankDB.getCompletedDaysCount();
    const progressPct = Math.round((completedDaysCount / routine.length) * 100);
    const isCompleted = DUBankDB.isDayCompleted(currentDay.day);
    const dayQuestions = DUBankDB.getQuestionsForDay(currentDay.day);
    const daySlides = DUBankDB.getDayMegaSlides(currentDay.day);

    DOM.routineWorkspace.innerHTML = `
      <div class="routine-container">
        <!-- Sleek Dropdown Bar for Day Selection (Directly at the Top) -->
        <div class="day-selector-section routine-dropdown-section" style="margin-bottom: 12px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; gap: 6px; flex-wrap: nowrap;">
            <span style="font-size: 13px; font-weight: 800; color: var(--accent-primary); white-space: nowrap;">20-Day Study Routine</span>
            <span style="font-size: 11.5px; font-weight: 700; color: var(--text-muted); white-space: nowrap;">${completedDaysCount} of ${routine.length} Days Completed (${progressPct}%)</span>
          </div>
          <div style="height: 5px; background: var(--bg-tertiary); border-radius: 999px; overflow: hidden; margin-bottom: 8px;">
            <div style="height: 100%; width: ${progressPct}%; background: var(--accent-primary); border-radius: 999px; transition: width 0.3s ease;"></div>
          </div>
          <div class="routine-dropdown-bar">
            <button class="nav-btn routine-nav-step-btn" onclick="App.selectRoutineDay(Math.max(1, ${currentDay.day} - 1))" ${currentDay.day === 1 ? 'disabled' : ''}>
              <span>← Prev Day</span>
            </button>
            <div class="routine-select-wrapper">
              <select id="routineDaySelect" class="routine-dropdown-select" onchange="App.selectRoutineDay(parseInt(this.value))">
                ${routine.map(d => {
                  const done = DUBankDB.isDayCompleted(d.day);
                  const active = d.day === currentDay.day;
                  const cleanTitle = d.title.replace(/^Day \d+:\s*/, '');
                  return `<option value="${d.day}" ${active ? 'selected' : ''}>Day ${d.day}${done ? ' [Completed]' : ''}: ${cleanTitle}</option>`;
                }).join("")}
              </select>
            </div>
            <button class="nav-btn routine-nav-step-btn" onclick="App.selectRoutineDay(Math.min(${routine.length}, ${currentDay.day} + 1))" ${currentDay.day === routine.length ? 'disabled' : ''}>
              <span>Next Day →</span>
            </button>
          </div>
        </div>

        <!-- Active Day Comprehensive Module Card -->
        <div class="active-day-card">
          <div class="day-card-header">
            <div class="day-meta-row" style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
              <span class="tag-chip topic">Day ${currentDay.day}</span>
              ${renderReportBtn("Slide / Content Mistake", `Routine Day ${currentDay.day}: ${currentDay.title}`)}
            </div>
            <h2 class="day-main-title">${currentDay.title}</h2>
            ${currentDay.subtitle ? `<p class="day-main-subtitle">${currentDay.subtitle}</p>` : ""}

            <div class="day-action-buttons" style="display: flex; gap: 10px; flex-wrap: wrap; margin-top: 14px;">
              <button class="day-quiz-btn" style="flex: 1; min-width: 200px; background: linear-gradient(135deg, #8b0000, #b91c1c); color: #fff; font-weight: 800; border: none; box-shadow: 0 4px 14px rgba(139,0,0,0.25); padding: 12px 20px; font-size: 14px; border-radius: var(--radius-md); text-align: center; justify-content: center;" onclick="App.startDayMegaSlide(${currentDay.day})">
                <span>Start Day ${currentDay.day} Slides (${daySlides.length} Slides)</span>
                <span>→</span>
              </button>
              <button class="day-complete-btn ${isCompleted ? 'is-completed' : ''}" style="padding: 12px 18px; font-weight: 700; border-radius: var(--radius-md);" onclick="App.toggleRoutineDayComplete(${currentDay.day})">
                <span>${isCompleted ? 'Completed' : 'Mark as Complete'}</span>
              </button>
            </div>
          </div>

          <!-- Subject Tabs Inside Day (Clean English Default) -->
          <div class="day-subject-nav">
            <button class="day-sub-tab-btn ${state.selectedRoutineSubject === 'bangla' ? 'active' : ''}" onclick="App.selectRoutineSubject('bangla')">
              Bangla
            </button>
            <button class="day-sub-tab-btn ${state.selectedRoutineSubject === 'english' ? 'active' : ''}" onclick="App.selectRoutineSubject('english')">
              English
            </button>
            <button class="day-sub-tab-btn ${state.selectedRoutineSubject === 'gk' ? 'active' : ''}" onclick="App.selectRoutineSubject('gk')">
              GK
            </button>
            <button class="day-sub-tab-btn ${state.selectedRoutineSubject === 'practice' ? 'active' : ''}" onclick="App.selectRoutineSubject('practice')">
              Practice Drill (${dayQuestions.length})
            </button>
          </div>

          <!-- Active Subject Content Panel -->
          <div class="day-subject-content">
            ${renderRoutineSubjectPanel(currentDay, state.selectedRoutineSubject)}
          </div>
        </div>
      </div>
    `;
  }

  function renderRoutineSubjectPanel(day, subj) {
    const lib = DUBankDB.getMegaLibrary();

    if (subj === 'bangla') {
      const dayModules = (lib.modules || []).filter(m => (m.day === day.day || (Array.isArray(m.days) && m.days.includes(day.day))) && m.bookId === 'book_bangla');
      const bnTopic = (day.bangla && day.bangla.topic) || "Bangla";
      const bnHighlights = (day.bangla && Array.isArray(day.bangla.highlights)) ? day.bangla.highlights : [];
      const bnTraps = (day.bangla && (day.bangla.traps || day.bangla.duAnalysis)) || [];
      const bnNotes = (day.bangla && day.bangla.notes) || '';

      return `
        <div class="routine-topic-block">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
            <h3 style="font-size: 18px; color: var(--accent-primary); font-weight: 800;">${bnTopic}</h3>
            <span class="tag-chip topic">Bangla</span>
          </div>

          ${dayModules.length > 0 ? `
            <div class="routine-chapter-decks-card" style="background: var(--bg-tertiary); padding: 14px 16px; border-radius: var(--radius-md); border: 1px solid var(--border-color); margin-bottom: 16px;">
              <div style="font-weight: 800; font-size: 14px; color: var(--accent-primary); margin-bottom: 8px;">
                Assigned Chapters (${dayModules.length} Chapters):
              </div>
              <div style="display: flex; flex-direction: column; gap: 8px;">
                ${dayModules.map(m => `
                  <div style="background: var(--bg-card); padding: 10px 14px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; cursor: pointer;" onclick="App.startModuleSlide('${m.id}')">
                    <div>
                      <div style="font-weight: 700; font-size: 14px; color: var(--text-primary);">${formatSubjectBadgeTitle(m)}</div>
                      <div style="font-size: 11.5px; color: var(--text-muted); margin-top: 2px;">
                        ${m.subtitle} • <strong style="color: var(--accent-primary);">${m.slides ? m.slides.length : 7} Slides</strong>
                      </div>
                    </div>
                    <button class="nav-btn primary" style="padding: 6px 14px; font-size: 12px;" onclick="event.stopPropagation(); App.startModuleSlide('${m.id}')">
                      <span>Start Chapter Deck →</span>
                    </button>
                  </div>
                `).join("")}
              </div>
            </div>
          ` : ''}
          
          ${bnHighlights.length > 0 ? `
            <div class="highlight-card" style="margin-bottom: 14px;">
              <h4>Key Highlights & Concepts:</h4>
              <ul>
                ${bnHighlights.map(h => `<li>${stripLeadingBullet(h)}</li>`).join("")}
              </ul>
            </div>
          ` : ''}

          ${bnNotes ? `
            <div style="margin-bottom: 14px;">
              ${bnNotes}
            </div>
          ` : ''}

          ${bnTraps.length > 0 ? `
            <div class="warning-card">
              <h4>DU Admission Traps & Avoidance Tips:</h4>
              <ul>
                ${bnTraps.map(t => `<li>${stripLeadingBullet(t)}</li>`).join("")}
              </ul>
            </div>
          ` : ''}

          ${dayModules.length > 0 ? `
            <button class="nav-btn primary" style="margin-top: 10px; width: 100%; justify-content: center;" onclick="App.startModuleSlide('${dayModules[0].id}')">
              <span>Start Bangla Chapter Slides (${dayModules.length} Chapters) →</span>
            </button>
          ` : `
            <button class="nav-btn primary" style="margin-top: 10px; width: 100%; justify-content: center;" onclick="App.startDayMegaSlide(${day.day})">
              <span>Start Day ${day.day} Slides →</span>
            </button>
          `}
        </div>
      `;
    }

    if (subj === 'english') {
      const dayModules = (lib.modules || []).filter(m => (m.day === day.day || (Array.isArray(m.days) && m.days.includes(day.day))) && m.bookId === 'book_english');
      const enTopic = (day.english && day.english.topic) || "English";
      const enHighlights = (day.english && Array.isArray(day.english.highlights) && day.english.highlights.length > 0)
        ? day.english.highlights
        : (day.english && Array.isArray(day.english.rules) ? day.english.rules.map(r => `${r.ruleName || ''}: ${r.formula || r.explanation || ''}`) : []);
      const enFormulas = (day.english && Array.isArray(day.english.formulas) && day.english.formulas.length > 0)
        ? day.english.formulas
        : (day.english && Array.isArray(day.english.rules) ? day.english.rules.map(r => ({ name: r.ruleName || 'Grammar Rule', rule: r.formula || '', example: r.example || '' })) : []);
      const enTraps = (day.english && (day.english.traps || day.english.duTraps)) || [];
      const enNotes = (day.english && day.english.notes) || '';

      return `
        <div class="routine-topic-block">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
            <h3 style="font-size: 18px; color: var(--accent-primary); font-weight: 800;">${enTopic}</h3>
            <span class="tag-chip topic">English</span>
          </div>

          ${dayModules.length > 0 ? `
            <div class="routine-chapter-decks-card" style="background: var(--bg-tertiary); padding: 14px 16px; border-radius: var(--radius-md); border: 1px solid var(--border-color); margin-bottom: 16px;">
              <div style="font-weight: 800; font-size: 14px; color: var(--accent-primary); margin-bottom: 8px;">
                Assigned Chapters (${dayModules.length} Chapters):
              </div>
              <div style="display: flex; flex-direction: column; gap: 8px;">
                ${dayModules.map(m => `
                  <div style="background: var(--bg-card); padding: 10px 14px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; cursor: pointer;" onclick="App.startModuleSlide('${m.id}')">
                    <div>
                      <div style="font-weight: 700; font-size: 14px; color: var(--text-primary);">${formatSubjectBadgeTitle(m)}</div>
                      <div style="font-size: 11.5px; color: var(--text-muted); margin-top: 2px;">
                        ${m.subtitle} • <strong style="color: var(--accent-primary);">${m.slides ? m.slides.length : 7} Slides</strong>
                      </div>
                    </div>
                    <button class="nav-btn primary" style="padding: 6px 14px; font-size: 12px;" onclick="event.stopPropagation(); App.startModuleSlide('${m.id}')">
                      <span>Start Chapter Deck →</span>
                    </button>
                  </div>
                `).join("")}
              </div>
            </div>
          ` : ''}

          ${enHighlights.length > 0 ? `
            <div class="highlight-card" style="margin-bottom: 14px;">
              <h4>Grammar & Vocabulary Highlights:</h4>
              <ul>
                ${enHighlights.map(h => `<li>${stripLeadingBullet(h)}</li>`).join("")}
              </ul>
            </div>
          ` : ''}

          ${enFormulas.length > 0 ? `
            <div style="margin-bottom: 14px;">
              <h4 style="font-size: 15px; font-weight: 700; color: var(--text-primary); margin-bottom: 8px;">High-Yield Grammar Formulas Chart:</h4>
              <div style="display: flex; flex-direction: column; gap: 8px;">
                ${enFormulas.map(f => `
                  <div style="background: var(--bg-tertiary); padding: 10px 14px; border-radius: var(--radius-md); border-left: 4px solid var(--accent-primary);">
                    <div style="font-weight: 700; color: var(--accent-primary); font-size: 13.5px;">${f.name}</div>
                    <div style="font-family: var(--font-bangla); font-size: 13.5px; margin: 4px 0; font-weight: 700; color: var(--text-primary);">${f.rule}</div>
                    <div style="font-size: 12px; color: var(--text-secondary);"><strong>উদাহরণ:</strong> ${f.example}</div>
                  </div>
                `).join("")}
              </div>
            </div>
          ` : ''}

          ${enNotes ? `
            <div style="margin-bottom: 14px;">
              ${enNotes}
            </div>
          ` : ''}

          ${enTraps.length > 0 ? `
            <div class="warning-card">
              <h4>ভর্তি পরীক্ষার কমন ট্র্যাপস ও সতর্কতা:</h4>
              <ul>
                ${enTraps.map(t => `<li>${stripLeadingBullet(t)}</li>`).join("")}
              </ul>
            </div>
          ` : ''}

          ${dayModules.length > 0 ? `
            <button class="nav-btn primary" style="margin-top: 10px; width: 100%; justify-content: center;" onclick="App.startModuleSlide('${dayModules[0].id}')">
              <span>Start English Chapter Slides (${dayModules.length} Chapters) →</span>
            </button>
          ` : `
            <button class="nav-btn primary" style="margin-top: 10px; width: 100%; justify-content: center;" onclick="App.startDayMegaSlide(${day.day})">
              <span>Start Day ${day.day} Slides →</span>
            </button>
          `}
        </div>
      `;
    }

    if (subj === 'gk') {
      const dayModules = (lib.modules || []).filter(m => (m.day === day.day || (Array.isArray(m.days) && m.days.includes(day.day))) && m.bookId === 'book_gk');
      const gkTopic = (day.gk && day.gk.topic) || "General Knowledge";
      const gkHighlights = (day.gk && Array.isArray(day.gk.highlights)) ? day.gk.highlights : [];
      const gkFacts = (day.gk && Array.isArray(day.gk.factsChart)) ? day.gk.factsChart : [];
      const gkTraps = (day.gk && (day.gk.traps || day.gk.duTips)) || [];
      const gkNotes = (day.gk && day.gk.notes) || '';

      return `
        <div class="routine-topic-block">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
            <h3 style="font-size: 18px; color: var(--accent-primary); font-weight: 800;">${gkTopic}</h3>
            <span class="tag-chip topic">GK</span>
          </div>

          ${dayModules.length > 0 ? `
            <div class="routine-chapter-decks-card" style="background: var(--bg-tertiary); padding: 14px 16px; border-radius: var(--radius-md); border: 1px solid var(--border-color); margin-bottom: 16px;">
              <div style="font-weight: 800; font-size: 14px; color: var(--accent-primary); margin-bottom: 8px;">
                Assigned Chapters (${dayModules.length} Chapters):
              </div>
              <div style="display: flex; flex-direction: column; gap: 8px;">
                ${dayModules.map(m => `
                  <div style="background: var(--bg-card); padding: 10px 14px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; cursor: pointer;" onclick="App.startModuleSlide('${m.id}')">
                    <div>
                      <div style="font-weight: 700; font-size: 14px; color: var(--text-primary);">${formatSubjectBadgeTitle(m)}</div>
                      <div style="font-size: 11.5px; color: var(--text-muted); margin-top: 2px;">
                        ${m.subtitle} • <strong style="color: var(--accent-primary);">${m.slides ? m.slides.length : 7} Slides</strong>
                      </div>
                    </div>
                    <button class="nav-btn primary" style="padding: 6px 14px; font-size: 12px;" onclick="event.stopPropagation(); App.startModuleSlide('${m.id}')">
                      <span>Start Chapter Deck →</span>
                    </button>
                  </div>
                `).join("")}
              </div>
            </div>
          ` : ''}

          ${gkHighlights.length > 0 ? `
            <div class="highlight-card" style="margin-bottom: 14px;">
              <h4>GK Highlights & Chronology:</h4>
              <ul>
                ${gkHighlights.map(h => `<li>${stripLeadingBullet(h)}</li>`).join("")}
              </ul>
            </div>
          ` : ''}

          ${gkFacts.length > 0 ? `
            <div style="margin-bottom: 14px;">
              <h4 style="font-size: 15px; font-weight: 700; color: var(--text-primary); margin-bottom: 8px;">Rapid Revision Facts Chart:</h4>
              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 8px;">
                ${gkFacts.map(f => `
                  <div style="background: var(--bg-tertiary); padding: 10px 12px; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
                    <div style="font-size: 12px; color: var(--text-muted); font-weight: 600;">${f.label}</div>
                    <div style="font-size: 13.5px; font-weight: 700; color: var(--accent-primary); margin-top: 2px;">${f.value}</div>
                  </div>
                `).join("")}
              </div>
            </div>
          ` : ''}

          ${gkNotes ? `
            <div style="margin-bottom: 14px;">
              ${gkNotes}
            </div>
          ` : ''}

          ${gkTraps.length > 0 ? `
            <div class="warning-card">
              <h4>ভর্তি পরীক্ষার স্পেশাল শর্টকাট ও ট্রিকস:</h4>
              <ul>
                ${gkTraps.map(t => `<li>${stripLeadingBullet(t)}</li>`).join("")}
              </ul>
            </div>
          ` : ''}

          ${dayModules.length > 0 ? `
            <button class="nav-btn primary" style="margin-top: 10px; width: 100%; justify-content: center;" onclick="App.startModuleSlide('${dayModules[0].id}')">
              <span>Start GK Chapter Slides (${dayModules.length} Chapters) →</span>
            </button>
          ` : `
            <button class="nav-btn primary" style="margin-top: 10px; width: 100%; justify-content: center;" onclick="App.startDayMegaSlide(${day.day})">
              <span>Start Day ${day.day} Slides →</span>
            </button>
          `}
        </div>
      `;
    }

    if (subj === 'practice') {
      const dayQuestions = DUBankDB.getQuestionsForDay(day.day);
      return `
        <div class="routine-topic-block">
          <div style="text-align: center; padding: 20px 10px;">
            <h3 style="font-size: 18px; color: var(--text-primary); margin-bottom: 6px;">Day ${day.day} Practice Questions (${dayQuestions.length})</h3>
            <p style="color: var(--text-secondary); font-size: 13.5px; margin-bottom: 16px;">
              Selected ${dayQuestions.length} practice questions from DU question bank covering today's topics.
            </p>
            <button class="nav-btn primary" style="padding: 12px 24px; font-size: 15px; font-weight: 800; justify-content: center; margin: 0 auto;" onclick="App.startDayPracticeSlide(${day.day})">
              <span>Launch Practice Slides (${dayQuestions.length} Questions)</span>
            </button>
          </div>

          <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 14px;">
            ${dayQuestions.map((q, idx) => `
              <div style="background: var(--bg-tertiary); padding: 12px 14px; border-radius: var(--radius-md); border: 1px solid var(--border-color); font-size: 13.5px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 4px; font-size: 11.5px; color: var(--text-muted); font-weight: 600;">
                  <span>${q.year} • Unit B • ${q.subject === 'bangla' ? 'Bangla' : (q.subject === 'english' ? 'English' : 'GK')}</span>
                  <span style="color: var(--success); font-weight: 700;">Correct: Option ${['A','B','C','D'][q.answer]}</span>
                </div>
                <div style="font-weight: 700; color: var(--text-primary);">${idx + 1}. ${q.question}</div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }
  }

  // ==========================================================================
  // COMPLETE 3 TEXTBOOKS LIBRARY CONTROLLER
  // 1. Top 3 Book Switchers: Bangla, English, GK
  // 2. Dynamic Chapter Dropdown for the Selected Book
  // 3. Dedicated Chapter / Story Page with Full Book Story Reader & Slides
  // ==========================================================================

  function selectLibraryBook(bookId) {
    SoundFX.playClick();
    state.currentMode = 'library';
    if (DOM.libraryWorkspace) DOM.libraryWorkspace.style.display = "block";
    if (DOM.slideWorkspace) DOM.slideWorkspace.style.display = "none";
    if (DOM.routineWorkspace) DOM.routineWorkspace.style.display = "none";
    if (DOM.examWorkspace) DOM.examWorkspace.style.display = "none";
    DOM.modeTabs.forEach(tab => {
      tab.classList.toggle("active", tab.dataset.mode === "library");
    });
    const mobileNavItems = document.querySelectorAll(".mobile-nav-item");
    mobileNavItems.forEach(item => {
      item.classList.toggle("active", item.dataset.nav === "library");
    });

    state.selectedLibraryBook = bookId;
    if (bookId === 'book_bangla') {
      state.libraryPaper = '1st';
      state.librarySubCategory = 'prose';
    } else if (bookId === 'book_english') {
      state.libraryPaper = 'general';
      state.librarySubCategory = 'all';
    } else if (bookId === 'book_gk') {
      state.libraryPaper = 'general';
      state.librarySubCategory = 'bangladesh';
    }
    const lib = DUBankDB.getMegaLibrary();
    const modules = (state.librarySubCategory === 'all')
      ? (lib.modules || []).filter(m => m.bookId === bookId)
      : (lib.modules || []).filter(m => m.bookId === bookId && m.subCategory === state.librarySubCategory);
    const fallbackMods = (lib.modules || []).filter(m => m.bookId === bookId);
    const targetMods = modules.length > 0 ? modules : fallbackMods;
    if (targetMods.length > 0 && !targetMods.some(m => m.id === state.selectedDedicatedChapter)) {
      state.selectedDedicatedChapter = targetMods[0].id;
      state.selectedDeckModule = targetMods[0].id;
    }
    state.storyPageNum = 1;
    renderLibraryView();
  }

  function selectLibraryPaper(paper) {
    SoundFX.playClick();
    state.libraryPaper = paper;
    if (state.selectedLibraryBook === 'book_bangla') {
      state.librarySubCategory = paper === '1st' ? 'prose' : 'grammar';
    }
    const lib = DUBankDB.getMegaLibrary();
    const modules = (lib.modules || []).filter(m => m.bookId === state.selectedLibraryBook && m.subCategory === state.librarySubCategory);
    if (modules.length > 0) {
      state.selectedDedicatedChapter = modules[0].id;
      state.selectedDeckModule = modules[0].id;
    }
    state.storyPageNum = 1;
    renderLibraryView();
  }

  function selectLibrarySubCategory(subCat) {
    SoundFX.playClick();
    state.librarySubCategory = subCat;
    const lib = DUBankDB.getMegaLibrary();
    const modules = (subCat === 'all')
      ? (lib.modules || []).filter(m => m.bookId === state.selectedLibraryBook)
      : (lib.modules || []).filter(m => m.bookId === state.selectedLibraryBook && m.subCategory === subCat);
    if (modules.length > 0) {
      state.selectedDedicatedChapter = modules[0].id;
      state.selectedDeckModule = modules[0].id;
    }
    state.storyPageNum = 1;
    renderLibraryView();
  }

  function handleLibraryChapterChange(moduleId) {
    SoundFX.playClick();
    state.currentMode = 'library';
    const mod = (DUBankDB.getMegaLibrary().modules || []).find(m => m.id === moduleId);
    if (mod) {
      if (mod.bookId) state.selectedLibraryBook = mod.bookId;
      if (mod.paper) state.libraryPaper = mod.paper;
      if (mod.subCategory && !(mod.bookId === 'book_english' && state.librarySubCategory === 'all')) {
        state.librarySubCategory = mod.subCategory;
      }
    }
    state.selectedDedicatedChapter = moduleId;
    state.selectedDeckModule = moduleId;
    state.storyPageNum = 1;
    renderLibraryView();
  }

  function selectDedicatedChapter(moduleId) {
    SoundFX.playClick();
    state.currentMode = 'library';
    if (DOM.libraryWorkspace) DOM.libraryWorkspace.style.display = "block";
    if (DOM.slideWorkspace) DOM.slideWorkspace.style.display = "none";
    if (DOM.routineWorkspace) DOM.routineWorkspace.style.display = "none";
    if (DOM.examWorkspace) DOM.examWorkspace.style.display = "none";
    DOM.modeTabs.forEach(tab => {
      tab.classList.toggle("active", tab.dataset.mode === "library");
    });
    const mobileNavItems = document.querySelectorAll(".mobile-nav-item");
    mobileNavItems.forEach(item => {
      item.classList.toggle("active", item.dataset.nav === "library");
    });

    const lib = DUBankDB.getMegaLibrary();
    const mod = (lib.modules || []).find(m => m.id === moduleId);
    if (mod) {
      if (mod.bookId) state.selectedLibraryBook = mod.bookId;
      if (mod.paper) state.libraryPaper = mod.paper;
      if (mod.subCategory) state.librarySubCategory = mod.subCategory;
    }
    state.selectedDedicatedChapter = moduleId;
    state.selectedDeckModule = moduleId;
    state.storyPageNum = 1;
    renderLibraryView();
  }

  function setStoryViewTab(tab) {
    SoundFX.playClick();
    state.storyViewTab = tab;
    renderLibraryView();
  }

  function changeStoryPage(delta) {
    SoundFX.playClick();
    const fullStory = DUBankDB.getFullStory(state.selectedDedicatedChapter);
    const totalPages = (fullStory && fullStory.pages && fullStory.pages.length > 0) ? fullStory.pages.length : 1;
    state.storyPageNum = Math.max(1, Math.min(totalPages, state.storyPageNum + delta));
    renderLibraryView();
  }

  function navigateChapterRelative(delta) {
    SoundFX.playClick();
    const lib = DUBankDB.getMegaLibrary();
    const currentBookModules = (lib.modules || []).filter(m => m.bookId === state.selectedLibraryBook);
    const idx = currentBookModules.findIndex(m => m.id === state.selectedDedicatedChapter);
    if (idx !== -1) {
      const nextIdx = Math.max(0, Math.min(currentBookModules.length - 1, idx + delta));
      const targetMod = currentBookModules[nextIdx];
      state.selectedDedicatedChapter = targetMod.id;
      state.selectedDeckModule = targetMod.id;
      if (targetMod.bookId) state.selectedLibraryBook = targetMod.bookId;
      if (targetMod.paper) state.libraryPaper = targetMod.paper;
      if (targetMod.subCategory && !(targetMod.bookId === 'book_english' && state.librarySubCategory === 'all')) {
        state.librarySubCategory = targetMod.subCategory;
      }
      state.storyPageNum = 1;
      renderLibraryView();
    }
  }

  function openFullStoryFromSlide(moduleId) {
    state.selectedDedicatedChapter = moduleId || state.selectedDeckModule;
    state.storyViewTab = "full_story";
    state.storyPageNum = 1;
    switchMode("library");
  }

  function filterLibrarySubCategory(subCat) {
    SoundFX.playClick();
    state.selectedLibrarySubCategory = subCat;
    if (subCat === 'bangla_story' || subCat === 'bangla_grammar') {
      state.selectedLibraryBook = 'book_bangla';
      state.selectedDeckBookFilter = 'book_bangla';
    } else if (subCat === 'english_master') {
      state.selectedLibraryBook = 'book_english';
      state.selectedDeckBookFilter = 'book_english';
    } else if (subCat === 'gk_master') {
      state.selectedLibraryBook = 'book_gk';
      state.selectedDeckBookFilter = 'book_gk';
    } else {
      state.selectedLibraryBook = 'book_bangla';
      state.selectedDeckBookFilter = 'book_bangla';
    }
    renderLibraryView();
  }

  function searchLibrary(query) {
    state.librarySearchQuery = query;
    renderLibraryView();
  }

  function handleQuickBookChange(bookId) {
    selectLibraryBook(bookId);
  }

  function renderLibraryView() {
    if (!DOM.libraryWorkspace) return;

    if (!state.selectedLibraryBook || state.selectedLibraryBook === "all") {
      state.selectedLibraryBook = "book_bangla";
    }

    const lib = DUBankDB.getMegaLibrary();

    // Align paper and subCategory to selectedDedicatedChapter if chapter exists in selected book
    if (state.selectedDedicatedChapter) {
      const activeModObj = (lib.modules || []).find(m => m.id === state.selectedDedicatedChapter);
      if (activeModObj && activeModObj.bookId === state.selectedLibraryBook) {
        if (activeModObj.paper) state.libraryPaper = activeModObj.paper;
        if (activeModObj.subCategory && !(state.selectedLibraryBook === "book_english" && state.librarySubCategory === "all")) {
          state.librarySubCategory = activeModObj.subCategory;
        }
      }
    }

    // Ensure state defaults for paper & subcategory
    if (state.selectedLibraryBook === "book_bangla") {
      if (!state.libraryPaper || (state.libraryPaper !== "1st" && state.libraryPaper !== "2nd")) {
        state.libraryPaper = "1st";
      }
      if (state.libraryPaper === "1st" && !["prose", "poetry", "cotext"].includes(state.librarySubCategory)) {
        state.librarySubCategory = "prose";
      } else if (state.libraryPaper === "2nd" && !["grammar", "written"].includes(state.librarySubCategory)) {
        state.librarySubCategory = "grammar";
      }
    } else if (state.selectedLibraryBook === "book_english") {
      state.libraryPaper = "general";
      if (!["all", "eft_text", "grammar", "written"].includes(state.librarySubCategory)) {
        state.librarySubCategory = "all";
      }
    } else if (state.selectedLibraryBook === "book_gk") {
      state.libraryPaper = "general";
      if (!["bangladesh", "international", "basic_recent"].includes(state.librarySubCategory)) {
        state.librarySubCategory = "bangladesh";
      }
    }

    let currentBookModules = (lib.modules || []).filter(m => m.bookId === state.selectedLibraryBook);
    if (currentBookModules.length === 0) {
      currentBookModules = (lib.modules || []).filter(m => m.bookId === "book_bangla");
      state.selectedLibraryBook = "book_bangla";
    }

    let currentSubCatModules = (state.selectedLibraryBook === "book_english" && state.librarySubCategory === "all")
      ? currentBookModules
      : currentBookModules.filter(m => m.subCategory === state.librarySubCategory);
    if (currentSubCatModules.length === 0) {
      currentSubCatModules = currentBookModules;
    }
    
    if (!state.selectedDedicatedChapter || !currentSubCatModules.some(m => m.id === state.selectedDedicatedChapter)) {
      state.selectedDedicatedChapter = currentSubCatModules[0].id;
      state.selectedDeckModule = state.selectedDedicatedChapter;
    }

    const activeModule = DUBankDB.getMegaModuleById(state.selectedDedicatedChapter) || currentSubCatModules[0];
    const fullStory = DUBankDB.getFullStory(activeModule.id);

    const pages = (fullStory && fullStory.pages && fullStory.pages.length > 0)
      ? fullStory.pages
      : [
          {
            pageNumber: 1,
            title: `পৃষ্ঠা ১: ${activeModule.title}`,
            highlights: [activeModule.subtitle || ""],
            content: activeModule.content || ""
          }
        ];

    const currentPageIdx = Math.max(0, Math.min(pages.length - 1, state.storyPageNum - 1));
    const currentPage = pages[currentPageIdx];

    const otherBookModules = currentBookModules.filter(m => !currentSubCatModules.some(sm => sm.id === m.id));

    DOM.libraryWorkspace.innerHTML = `
      <div class="library-container">
        <!-- 1. Top 3 Books Switcher Bar -->
        <div class="books-top-nav">
          <button class="book-tab-btn ${state.selectedLibraryBook === 'book_bangla' ? 'active' : ''}" onclick="App.selectLibraryBook('book_bangla')">
            <span>Bangla</span>
          </button>
          <button class="book-tab-btn ${state.selectedLibraryBook === 'book_english' ? 'active' : ''}" onclick="App.selectLibraryBook('book_english')">
            <span>English</span>
          </button>
          <button class="book-tab-btn ${state.selectedLibraryBook === 'book_gk' ? 'active' : ''}" onclick="App.selectLibraryBook('book_gk')">
            <span>General Knowledge</span>
          </button>
        </div>

        <!-- 2. Layered Category & Sub-Topic Controls -->
        <div class="library-category-control-card">
          ${state.selectedLibraryBook === 'book_bangla' ? `
            <div class="library-paper-row">
              <span class="paper-label-badge">Select Paper:</span>
              <div style="flex: 1;">
                <select id="libraryPaperSelect" class="paper-dropdown" onchange="App.selectLibraryPaper(this.value)">
                  <option value="1st" ${state.libraryPaper === '1st' ? 'selected' : ''}>Bangla 1st Paper (Literature & Co-text)</option>
                  <option value="2nd" ${state.libraryPaper === '2nd' ? 'selected' : ''}>Bangla 2nd Paper (Grammar & Composition)</option>
                </select>
              </div>
            </div>
            <div class="library-subcat-pills">
              ${state.libraryPaper === '1st' ? `
                <button class="subcat-pill-btn ${state.librarySubCategory === 'prose' ? 'active' : ''}" onclick="App.selectLibrarySubCategory('prose')">
                  <span>Prose (12)</span>
                </button>
                <button class="subcat-pill-btn ${state.librarySubCategory === 'poetry' ? 'active' : ''}" onclick="App.selectLibrarySubCategory('poetry')">
                  <span>Poetry (12)</span>
                </button>
                <button class="subcat-pill-btn ${state.librarySubCategory === 'cotext' ? 'active' : ''}" onclick="App.selectLibrarySubCategory('cotext')">
                  <span>Novel & Drama (2)</span>
                </button>
              ` : `
                <button class="subcat-pill-btn ${state.librarySubCategory === 'grammar' ? 'active' : ''}" onclick="App.selectLibrarySubCategory('grammar')">
                  <span>Grammar (8)</span>
                </button>
                <button class="subcat-pill-btn ${state.librarySubCategory === 'written' ? 'active' : ''}" onclick="App.selectLibrarySubCategory('written')">
                  <span>Written & Composition</span>
                </button>
              `}
            </div>
          ` : state.selectedLibraryBook === 'book_english' ? `
            <div class="library-subcat-pills">
              <button class="subcat-pill-btn ${state.librarySubCategory === 'all' ? 'active' : ''}" onclick="App.selectLibrarySubCategory('all')">
                <span>All English (${currentBookModules.length})</span>
              </button>
              <button class="subcat-pill-btn ${state.librarySubCategory === 'eft_text' ? 'active' : ''}" onclick="App.selectLibrarySubCategory('eft_text')">
                <span>Core Grammar (${currentBookModules.filter(m => m.subCategory === 'eft_text').length})</span>
              </button>
              <button class="subcat-pill-btn ${state.librarySubCategory === 'grammar' ? 'active' : ''}" onclick="App.selectLibrarySubCategory('grammar')">
                <span>Vocab, Lit & Reading (${currentBookModules.filter(m => m.subCategory === 'grammar').length})</span>
              </button>
              <button class="subcat-pill-btn ${state.librarySubCategory === 'written' ? 'active' : ''}" onclick="App.selectLibrarySubCategory('written')">
                <span>Connectors & Written (${currentBookModules.filter(m => m.subCategory === 'written').length})</span>
              </button>
            </div>
          ` : `
            <div class="library-subcat-pills">
              <button class="subcat-pill-btn ${state.librarySubCategory === 'bangladesh' ? 'active' : ''}" onclick="App.selectLibrarySubCategory('bangladesh')">
                <span>Bangladesh Affairs (10)</span>
              </button>
              <button class="subcat-pill-btn ${state.librarySubCategory === 'international' ? 'active' : ''}" onclick="App.selectLibrarySubCategory('international')">
                <span>International Affairs (6)</span>
              </button>
              <button class="subcat-pill-btn ${state.librarySubCategory === 'basic_recent' ? 'active' : ''}" onclick="App.selectLibrarySubCategory('basic_recent')">
                <span>Basic & ICT (4)</span>
              </button>
            </div>
          `}
        </div>

        <!-- 3. Chapter / Story Dropdown Row -->
        <div class="chapter-dropdown-row">
          <div style="flex: 1; position: relative; display: flex; gap: 8px; flex-wrap: wrap;">
            <select id="quickChapterSelect" data-id="libraryChapterSelect" class="chapter-dropdown-select" style="flex: 1; min-width: 220px;" onchange="App.handleLibraryChapterChange(this.value)">
              <optgroup label="Selected Category Chapters">
                ${currentSubCatModules.map(m => `
                  <option value="${m.id}" ${m.id === activeModule.id ? 'selected' : ''}>
                    ${formatSubjectBadgeTitle(m).replace(/<[^>]*>?/gm, '')}
                  </option>
                `).join("")}
              </optgroup>
              ${otherBookModules.length > 0 ? `
                <optgroup label="Other Chapters in This Subject">
                  ${otherBookModules.map(m => `
                    <option value="${m.id}" ${m.id === activeModule.id ? 'selected' : ''}>
                      ${formatSubjectBadgeTitle(m).replace(/<[^>]*>?/gm, '')}
                    </option>
                  `).join("")}
                </optgroup>
              ` : ''}
            </select>
          </div>
          <!-- Hidden quickBookSelect for backwards test compatibility -->
          <select id="quickBookSelect" style="display: none;">
            <option value="${state.selectedLibraryBook}">${state.selectedLibraryBook}</option>
          </select>
        </div>

        <!-- 3. Dedicated Chapter Page (Only this story/chapter is displayed!) -->
        <div class="dedicated-chapter-page" id="dedicatedChapterPage">
          <div class="chapter-detail-wrapper">
            <!-- Chapter Hero Header -->
            <div class="chapter-hero-card">
              <div class="chapter-meta-row" style="display: flex; gap: 6px; align-items: center; margin-bottom: 8px; flex-wrap: wrap;">
                <span class="tag-chip topic">${activeModule.tag}</span>
                <span class="tag-chip year">Day ${activeModule.day || 1}</span>
                <span class="tag-chip" style="background: rgba(139,0,0,0.1); color: var(--accent-primary); font-weight: 700;">
                  ${activeModule.slides ? activeModule.slides.length : 7} Interactive Slides
                </span>
                ${fullStory && fullStory.pages ? `<span class="tag-chip" style="background: rgba(30,58,138,0.1); color: #1e3a8a; font-weight: 700;">${fullStory.pages.length} Pages Full Text</span>` : ''}
              </div>
              
              <h2 class="chapter-hero-title">${activeModule.title}</h2>
              <p class="chapter-hero-subtitle">${fullStory && fullStory.author ? `${fullStory.author} • ${fullStory.source}` : (activeModule.subtitle || '')}</p>

              <!-- Top Story Action Menu Bar -->
              <div class="story-action-tabs">
                <button class="story-action-tab ${state.storyViewTab === 'full_story' ? 'active' : ''}" onclick="App.setStoryViewTab('full_story')">
                  <span>Full Book Story</span>
                </button>
                <button class="story-action-tab ${state.storyViewTab === 'slides' ? 'active' : ''}" onclick="App.setStoryViewTab('slides')">
                  <span>Summary Slides</span>
                </button>
                <button class="story-action-tab" onclick="App.openChapterWritten('${activeModule.id}')">
                  <span>Written Questions</span>
                </button>
                <button class="story-action-tab" onclick="App.openChapterMCQs('${activeModule.id}')">
                  <span>Practice MCQs</span>
                </button>
                <button class="story-action-tab card-pin-trigger ${DUBankDB.isPinned('chapters', activeModule.id) ? 'pinned' : ''}" onclick="App.toggleChapterPin('${activeModule.id}', '${activeModule.title}', event)">
                  <span>${DUBankDB.isPinned('chapters', activeModule.id) ? 'Pinned' : 'Pin'}</span>
                </button>
                <button class="nav-btn primary" style="padding: 8px 14px; font-size: 12.5px; margin-left: auto;" onclick="App.startModuleSlide('${activeModule.id}')">
                  <span>Launch Slides</span> <span>→</span>
                </button>
              </div>
            </div>

            <!-- Content Area: Full Story Reader OR Admission Slides -->
            ${state.storyViewTab === 'full_story' ? `
              <div class="full-story-reader">
                <!-- লেখক পরিচিতি -->
                ${fullStory && fullStory.authorIntro ? `
                  <div class="story-author-card">
                    <div class="author-card-header">
                      <span>লেখক / কবি পরিচিতি ও সাহিত্যকর্ম</span>
                    </div>
                    <div class="author-card-body">
                      ${fullStory.authorIntro.includes('<p') ? fullStory.authorIntro : fullStory.authorIntro.split('\n\n').map(p => `<p>${p}</p>`).join('')}
                    </div>
                  </div>
                ` : ''}

                <!-- পাঠ পরিচিতি ও উৎস -->
                <div class="story-context-card">
                  <div class="context-card-header">
                    <span>উৎস ও পাঠ-পরিচিতি (Context & Analysis)</span>
                  </div>
                  <div class="context-card-body">
                    ${fullStory && fullStory.context ? (fullStory.context.includes('<p') ? fullStory.context : fullStory.context.split('\n\n').map(p => `<p>${p}</p>`).join('')) : activeModule.content}
                  </div>
                </div>

                <!-- মূল গল্প / কবিতা / নাটক / উপন্যাস (Unabridged Full Story divided into Slide Pages) -->
                <div class="story-pages-section">
                  <div class="story-pages-header">
                    <div style="display: flex; align-items: center; gap: 8px;">
                      <h3 style="margin: 0; font-size: 16px; font-weight: 800; color: var(--accent-primary);">
                        ${(fullStory && fullStory.title) || activeModule.title} — মূল বইয়ের হুবহু পূর্ণাঙ্গ পাঠ
                      </h3>
                    </div>

                    <!-- Slide Page Navigation Controls -->
                    <div class="story-page-pagination">
                      <button class="nav-btn" style="padding: 6px 12px; font-size: 12px; font-weight: 700;" onclick="App.changeStoryPage(-1)" ${currentPageIdx <= 0 ? 'disabled' : ''}>
                        <span>← Previous Page</span>
                      </button>
                      <span class="story-page-indicator">
                        Page ${currentPageIdx + 1} / ${pages.length}
                      </span>
                      <button class="nav-btn primary" style="padding: 6px 12px; font-size: 12px; font-weight: 700;" onclick="App.changeStoryPage(1)" ${currentPageIdx >= pages.length - 1 ? 'disabled' : ''}>
                        <span>Next Page →</span>
                      </button>
                    </div>
                  </div>

                  <!-- Active Slide Page Card -->
                  <div class="story-slide-page-card">
                    <div class="story-slide-page-title" style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
                      <span>${currentPage.title}</span>
                      ${renderReportBtn("Slide / Content Mistake", `${activeModule.title} - ${currentPage.title}`)}
                    </div>

                    ${currentPage.highlights && currentPage.highlights.length > 0 ? `
                      <div class="story-page-highlights">
                        <div style="font-weight: 700; font-size: 12.5px; color: var(--accent-primary); margin-bottom: 4px;">
                          এই পৃষ্ঠার গুরুত্বপূর্ণ তথ্য ও পরীক্ষার উক্তি:
                        </div>
                        <ul>
                          ${currentPage.highlights.map(h => `<li>${stripLeadingBullet(h)}</li>`).join("")}
                        </ul>
                      </div>
                    ` : ''}

                    <div class="story-slide-page-text">
                      ${currentPage.content.includes('<p') ? currentPage.content : currentPage.content.split('\n\n').map(p => `<p>${p}</p>`).join('')}
                    </div>
                  </div>

                  <!-- Bottom Pagination -->
                  <div class="story-page-pagination" style="margin-top: 16px; justify-content: center;">
                    <button class="nav-btn" style="padding: 8px 16px; font-weight: 700;" onclick="App.changeStoryPage(-1)" ${currentPageIdx <= 0 ? 'disabled' : ''}>
                      <span>← Previous Page</span>
                    </button>
                    <span class="story-page-indicator" style="padding: 8px 16px;">
                      Page ${currentPageIdx + 1} / ${pages.length}
                    </span>
                    <button class="nav-btn primary" style="padding: 8px 16px; font-weight: 700;" onclick="App.changeStoryPage(1)" ${currentPageIdx >= pages.length - 1 ? 'disabled' : ''}>
                      <span>Next Page →</span>
                    </button>
                  </div>
                </div>

                <!-- শব্দার্থ ও টীকা -->
                ${fullStory && fullStory.glossary && fullStory.glossary.length > 0 ? `
                  <div class="story-glossary-card">
                    <div class="glossary-card-header">
                      <span>পাঠ্যবইয়ের শব্দার্থ ও টীকা (Glossary & Annotations)</span>
                    </div>
                    <div class="glossary-grid">
                      ${fullStory.glossary.map(g => `
                        <div class="glossary-item">
                          <span class="glossary-word">${g.word}</span>
                          <span class="glossary-meaning">${g.meaning}</span>
                        </div>
                      `).join("")}
                    </div>
                  </div>
                ` : ''}
              </div>
            ` : `
              <!-- Inline Chapter Lecture & Practice Slides Deck -->
              <div class="story-slides-inline-view">
                <!-- 1. সারসংক্ষেপ ও কেন্দ্রীয় বক্তব্য -->
                <div class="highlight-card" style="margin-bottom: 14px;">
                  <h4 style="display: flex; align-items: center; gap: 6px; font-size: 15px; margin-bottom: 8px;">
                    <span>মূল উৎস, পটভূমি ও সারসংক্ষেপ:</span>
                  </h4>
                  <p style="margin: 6px 0 10px 0; font-size: 13.5px; line-height: 1.6; color: var(--text-primary);">
                    ${activeModule.subtitle || (fullStory ? fullStory.context : '')}
                  </p>
                  ${activeModule.slides && activeModule.slides[0] && activeModule.slides[0].highlights ? `
                    <ul style="margin: 0; padding-left: 20px;">
                      ${activeModule.slides[0].highlights.map(h => `<li style="font-size: 13px; margin-bottom: 4px;">${stripLeadingBullet(h)}</li>`).join('')}
                    </ul>
                  ` : ''}
                </div>

                <!-- 2. প্রধান চরিত্রসমূহ / রুলস / ফ্যাক্টস -->
                ${activeModule.slides && activeModule.slides[1] ? `
                  <div style="background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 14px 16px; margin-bottom: 14px; box-shadow: var(--shadow-sm);">
                    <h4 style="font-size: 15px; font-weight: 800; color: var(--accent-primary); margin-bottom: 8px;">
                      ${activeModule.slides[1].title || 'চরিত্র ও রুলস বিশ্লেষণ:'}
                    </h4>
                    ${activeModule.slides[1].highlights ? `
                      <ul style="margin: 0; padding-left: 20px;">
                        ${activeModule.slides[1].highlights.map(h => `<li style="font-size: 13px; margin-bottom: 4px;">${stripLeadingBullet(h)}</li>`).join('')}
                      </ul>
                    ` : ''}
                    ${activeModule.slides[1].bodyHtml && !isBodyHtmlRedundant(activeModule.slides[1]) ? cleanBodyHtmlBullets(activeModule.slides[1].bodyHtml) : ''}
                  </div>
                ` : ''}

                <!-- 3. শীর্ষ পয়েন্ট ও কনফিউশন ব্লাস্টার -->
                ${activeModule.slides && activeModule.slides[2] && activeModule.slides[2].traps && activeModule.slides[2].traps.length > 0 ? `
                  <div class="warning-card" style="margin-bottom: 14px;">
                    <h4 style="display: flex; align-items: center; gap: 6px; font-size: 15px; margin-bottom: 8px;">
                      <span>ভর্তি পরীক্ষার শীর্ষ পয়েন্ট ও কনফিউশন এড়ানোর উপায়:</span>
                    </h4>
                    <ul style="margin: 0; padding-left: 20px;">
                      ${activeModule.slides[2].traps.map(t => `<li style="font-size: 13px; margin-bottom: 4px;">${stripLeadingBullet(t)}</li>`).join('')}
                    </ul>
                  </div>
                ` : ''}

                <!-- 4. অ্যাকশন বাটনস: মূল গল্পে যাওয়া বা স্লাইড প্লেয়ার চালু করা -->
                <div style="display: flex; gap: 10px; flex-wrap: wrap; margin-top: 16px;">
                  <button class="nav-btn primary" style="flex: 1; min-width: 200px; padding: 12px 20px; font-size: 14px; font-weight: 800; justify-content: center;" onclick="App.setStoryViewTab('full_story')">
                    <span>বই থেকে হুবহু সম্পূর্ণ পাঠ ও শব্দার্থ পড়ো →</span>
                  </button>
                  <button class="nav-btn" style="padding: 12px 20px; font-size: 13.5px; font-weight: 700; background: var(--bg-tertiary); justify-content: center;" onclick="App.startModuleSlide('${activeModule.id}')">
                    <span>Launch Interactive Slide Deck (${activeModule.slides ? activeModule.slides.length : 7} Slides)</span>
                  </button>
                </div>
              </div>
            `}

            <!-- Chapter Navigation Footer -->
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px; padding-top: 14px; border-top: 1px solid var(--border-color);">
              <button class="nav-btn" style="padding: 8px 16px; font-weight: 700;" onclick="App.navigateChapterRelative(-1)">
                <span>← Previous Chapter</span>
              </button>
              <button class="nav-btn primary" style="padding: 8px 16px; font-weight: 700;" onclick="App.navigateChapterRelative(1)">
                <span>Next Chapter →</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // MASTER CONCEPTS CONTROLLER
  // ==========================================================================
  let activeConceptCategory = "all";

  function filterConceptCategory(category) {
    activeConceptCategory = category;
    SoundFX.playClick();
    renderMasterSlides(category);
  }

  function renderMasterSlides(category = activeConceptCategory) {
    if (!DOM.masterConceptsView) return;
    activeConceptCategory = category;
    const allSlides = DUBankDB.getMasterSlides("all");
    const slides = category === "all" ? allSlides : DUBankDB.getMasterSlides(category);

    const counts = {
      all: allSlides.length,
      bangla: allSlides.filter(s => s.category === "bangla").length,
      english: allSlides.filter(s => s.category === "english").length,
      gk: allSlides.filter(s => s.category === "gk").length
    };

    DOM.masterConceptsView.innerHTML = `
      <div style="margin-bottom: 20px; text-align: center;">
        <h2 style="font-size: 22px; color: var(--accent-primary); margin-bottom: 6px;">Master Concept Slides</h2>
        <p style="color: var(--text-secondary); font-size: 14px;">High-yield rules and common traps across Bangla, English, and General Knowledge</p>
      </div>

      <!-- Category Filter Tabs -->
      <div style="display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; margin-bottom: 20px;">
        <button class="nav-btn ${category === 'all' ? 'primary' : ''}" onclick="App.filterConceptCategory('all')">
          All Subjects (${counts.all})
        </button>
        <button class="nav-btn ${category === 'bangla' ? 'primary' : ''}" onclick="App.filterConceptCategory('bangla')">
          Bangla Grammar (${counts.bangla})
        </button>
        <button class="nav-btn ${category === 'english' ? 'primary' : ''}" onclick="App.filterConceptCategory('english')">
          English Grammar (${counts.english})
        </button>
        <button class="nav-btn ${category === 'gk' ? 'primary' : ''}" onclick="App.filterConceptCategory('gk')">
          General Knowledge (${counts.gk})
        </button>
      </div>

      <div style="text-align: center; margin-bottom: 16px;">
        <button class="nav-btn primary" style="padding: 10px 20px; font-size: 14px; font-weight: 700; box-shadow: 0 4px 12px rgba(225,29,72,0.3);" onclick="App.startConceptsSlide('${category}')">
          <span>Study Master Concepts in Slide Deck</span>
        </button>
      </div>

      <div style="display: flex; flex-direction: column; gap: 18px;">
        ${slides.map(slide => `
          <div class="master-slide-card" id="${slide.id}">
            <div class="master-slide-header" style="display: flex; justify-content: space-between; align-items: flex-start; gap: 10px;">
              <div style="display: flex; gap: 12px; align-items: center;">
                ${slide.icon ? `<div class="concept-icon-box">${slide.icon}</div>` : ''}
                <div class="concept-title-group">
                  <span class="tag-chip topic" style="margin-bottom: 4px; display: inline-block;">${slide.badge}</span>
                  <h2>${slide.title}</h2>
                  <p>${slide.subtitle}</p>
                </div>
              </div>
              <div style="display: flex; align-items: center; gap: 6px; flex-shrink: 0;">
                ${renderReportBtn("Slide / Content Mistake", `Master Concept: ${slide.title} (${slide.id})`)}
                <button class="card-pin-trigger ${DUBankDB.isPinned('concepts', slide.id) ? 'pinned' : ''}" onclick="App.toggleConceptPin('${slide.id}', '${slide.title}', event)" title="Pin Rule">
                  <span>${DUBankDB.isPinned('concepts', slide.id) ? 'Pinned' : 'Pin'}</span>
                </button>
              </div>
            </div>

            <div style="background: var(--bg-tertiary); padding: 12px 16px; border-radius: var(--radius-md); margin-bottom: 14px; font-weight: 600; font-size: 14.5px;">
              ${slide.content.ruleTitle}: <span style="font-weight: 400; color: var(--text-secondary);">${slide.content.explanation}</span>
            </div>

            <div class="twin-cards-container">
              ${slide.content.cards.map(card => `
                <div class="analysis-card ${card.type === 'highlight' ? 'easy-explanation' : 'confusion-alert'}">
                  <div class="card-heading">
                    <span>${card.title}</span>
                  </div>
                  <div class="card-body-text">
                    <p style="margin-bottom: 8px;">${card.text.replace(/\n/g, '<br>')}</p>
                    <div style="background: var(--bg-card); padding: 8px; border-radius: var(--radius-sm); border: 1px dashed var(--border-color); font-weight: 500;">
                      <strong>উদাহরণ:</strong> ${card.example.replace(/\n/g, '<br>')}
                    </div>
                  </div>
                </div>
              `).join("")}
            </div>

            <div style="margin-top: 14px; padding: 10px 14px; background: var(--gold-light); border: 1px solid var(--gold-primary); border-radius: var(--radius-md); color: var(--gold-primary); font-size: 13.5px; font-weight: 700;">
              ${slide.content.proTip}
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  // ========================================================================
  // REAL EXAM / MODEL TEST ENGINE
  // ========================================================================
  function startTimedExam(testType = 'full') {
    state.exam.active = true;
    state.exam.testType = testType;
    state.exam.lastType = testType;
    let duration = 45;
    let count = 60;
    let pool = [];

    if (testType === 'bangla') {
      duration = 20;
      count = 25;
      pool = DUBankDB.getSubjectMCQs('bangla', count);
      state.exam.title = "বাংলা স্পেশাল মডেল টেস্ট";
    } else if (testType === 'english') {
      duration = 20;
      count = 25;
      pool = DUBankDB.getSubjectMCQs('english', count);
      state.exam.title = "English Masterclass মডেল টেস্ট";
    } else if (testType === 'gk') {
      duration = 20;
      count = 25;
      pool = DUBankDB.getSubjectMCQs('gk', count);
      state.exam.title = "সাধারণ জ্ঞান স্পেশাল মডেল টেস্ট";
    } else {
      duration = 45;
      count = 60;
      pool = DUBankDB.getSubjectMCQs('all', count);
      if (pool.length < count) {
        let allMCQs = DUBankDB.getAllQuestions().filter(q => q.options && q.options.length > 0 && typeof q.answer === 'number').sort(() => 0.5 - Math.random());
        pool = allMCQs.slice(0, count);
      }
      state.exam.title = "ঢাবি পূর্ণাঙ্গ মডেল টেস্ট";
    }

    state.exam.durationMinutes = duration;
    state.exam.remainingSeconds = duration * 60;
    state.exam.userAnswers = {};
    state.exam.startTime = Date.now();
    state.currentQuestions = pool;
    state.currentIndex = 0;

    renderExamView();
    startExamTimer();
  }

  function startExam() {
    startTimedExam('full');
  }

  function startExamTimer() {
    clearInterval(state.exam.timerInterval);
    state.exam.timerInterval = setInterval(() => {
      if (state.exam.remainingSeconds > 0) {
        state.exam.remainingSeconds--;
        updateTimerDisplay();
      } else {
        clearInterval(state.exam.timerInterval);
        submitExam(true);
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    const timerElem = document.getElementById("examTimerDisplay");
    if (!timerElem) return;
    const m = Math.floor(state.exam.remainingSeconds / 60);
    const s = state.exam.remainingSeconds % 60;
    timerElem.innerText = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function renderExamView() {
    if (!DOM.examWorkspace) return;

    if (!state.exam.active) {
      renderExamHub();
      return;
    }

    const total = state.currentQuestions.length;
    const title = state.exam.title || "ঢাবি পূর্ণাঙ্গ মডেল টেস্ট";

    DOM.examWorkspace.innerHTML = `
      <!-- Exam Header -->
      <div class="exam-header-bar">
        <div>
          <h3 style="font-size: 16px;">${title}</h3>
          <span style="font-size: 12px; color: var(--text-muted);">মোট প্রশ্ন: ${toBengaliNumber(total)} | ভুল উত্তরের জন্য -০.২৫ নম্বর</span>
        </div>
        <div class="exam-timer-box" id="examTimerDisplay">${state.exam.durationMinutes}:00</div>
        <button class="nav-btn primary" onclick="App.submitExam()">Submit Exam</button>
      </div>

      <!-- Current Question in Exam Mode -->
      <div id="examQuestionContainer"></div>

      <!-- OMR Question Navigator Palette -->
      <div style="margin-top: 18px;">
        <div style="font-size: 13px; font-weight: 700; margin-bottom: 8px;">ওএমআর শিট প্যালেট (লাফিয়ে যাও):</div>
        <div class="exam-omr-palette" id="examOmrPalette">
          ${state.currentQuestions.map((q, idx) => `
            <div class="omr-dot ${state.exam.userAnswers[q.id] !== undefined ? 'answered' : ''} ${state.currentIndex === idx ? 'current' : ''}" data-idx="${idx}" onclick="App.jumpToExamQuestion(${idx})">
              ${toBengaliNumber(idx + 1)}
            </div>
          `).join("")}
        </div>
      </div>
    `;

    renderExamQuestionCard();
    updateTimerDisplay();
  }

  function renderExamHub() {
    if (!DOM.examWorkspace) return;
    const history = DUBankDB.getExamHistory();

    DOM.examWorkspace.innerHTML = `
      <div class="exam-hub-container" style="max-width: 900px; margin: 0 auto; display: flex; flex-direction: column; gap: 20px;">
        <div style="background: var(--bg-card); border: 1px solid var(--border-color); padding: 22px 24px; border-radius: var(--radius-lg); box-shadow: var(--shadow-sm);">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
            <div>
              <h2 style="font-size: 20px; font-weight: 800; color: var(--accent-primary); margin: 0; display: flex; align-items: center; gap: 8px;">
                ঢাকা বিশ্ববিদ্যালয় মডেল টেস্ট হাব (DU Model Test Hub)
              </h2>
              <p style="font-size: 13px; color: var(--text-secondary); margin-top: 4px; margin-bottom: 0;">
                রিয়েল পরীক্ষার টাইমার ও ওএমআর শিট প্যালেট সহ নেগেটিভ মার্কিংযুক্ত (-০.২৫) পূর্ণাঙ্গ ও বিষয়ভিত্তিক মডেল টেস্ট।
              </p>
            </div>
            <span class="tag-chip topic" style="font-size: 12px; font-weight: 700;">
              সম্পন্ন পরীক্ষা: ${toBengaliNumber(history.length)}টি
            </span>
          </div>
        </div>

        ${state.exam.lastReview ? `
          <!-- Latest Exam Detailed Review Quick Access Banner -->
          <div style="background: linear-gradient(135deg, var(--accent-light), var(--bg-card)); border: 1.5px solid var(--accent-border); border-radius: var(--radius-lg); padding: 16px 20px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; box-shadow: var(--shadow-sm);">
            <div>
              <h4 style="font-size: 15px; font-weight: 800; color: var(--accent-primary); margin: 0 0 4px 0;">
                📊 সর্বশেষ মডেল টেস্ট রিপোর্ট ও ভুল উত্তর অ্যানালাইসিস
              </h4>
              <p style="font-size: 12.5px; color: var(--text-secondary); margin: 0;">
                প্রাপ্ত নম্বর: <strong>${toBengaliNumber(state.exam.lastReview.finalScore.toFixed(2))}</strong> / ${toBengaliNumber(state.exam.lastReview.total)} (সঠিক: ${toBengaliNumber(state.exam.lastReview.correct)}, ভুল: ${toBengaliNumber(state.exam.lastReview.wrong)}, স্কিপ: ${toBengaliNumber(state.exam.lastReview.unattempted)})
              </p>
            </div>
            <button class="nav-btn primary" onclick="App.openExamReviewModal()" style="padding: 9px 18px; font-weight: 800; display: flex; align-items: center; gap: 6px;">
              <span>প্রশ্ন ও ভুলের বিশ্লেষণ দেখো</span> <span>➔</span>
            </button>
          </div>
        ` : ''}

        <!-- 4 Model Test Cards Grid -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px;">
          <!-- Card 1: Full DU Model Test -->
          <div class="exam-type-card" style="background: var(--bg-card); border: 2px solid var(--accent-border); border-radius: var(--radius-lg); padding: 20px; display: flex; flex-direction: column; justify-content: space-between; gap: 14px; box-shadow: var(--shadow-sm);">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                <span class="tag-chip topic" style="background: var(--accent-light); color: var(--accent-primary); font-weight: 800;"> ঢাবি পূর্ণাঙ্গ মডেল</span>
                <span style="font-size: 12px; font-weight: 700; color: var(--text-muted);">৪৫ মিনিট</span>
              </div>
              <h3 style="font-size: 16.5px; font-weight: 800; color: var(--text-primary); margin-bottom: 6px;">ঢাবি 'খ' ও 'ঘ' ইউনিট পূর্ণাঙ্গ মডেল টেস্ট</h3>
              <p style="font-size: 12.5px; color: var(--text-secondary); line-height: 1.5; margin: 0;">
                বাংলা, ইংরেজি ও সাধারণ জ্ঞান থেকে ৬০টি প্রশ্ন। প্রতিটি ভুল উত্তরের জন্য -০.২৫ নেগেটিভ মার্কিং।
              </p>
            </div>
            <button class="nav-btn primary" style="width: 100%; justify-content: center; padding: 11px 16px; font-weight: 800;" onclick="App.startTimedExam('full')">
              <span>পূর্ণাঙ্গ টেস্ট শুরু করো (৬০ প্রশ্ন) →</span>
            </button>
          </div>

          <!-- Card 2: Bangla Special -->
          <div class="exam-type-card" style="background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 20px; display: flex; flex-direction: column; justify-content: space-between; gap: 14px; box-shadow: var(--shadow-sm);">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                <span class="tag-chip" style="background: rgba(5,150,105,0.12); color: #059669; font-weight: 800;"> বাংলা স্পেশাল</span>
                <span style="font-size: 12px; font-weight: 700; color: var(--text-muted);">২০ মিনিট</span>
              </div>
              <h3 style="font-size: 16.5px; font-weight: 800; color: var(--text-primary); margin-bottom: 6px;">বাংলা ১ম ও ২য় পত্র স্পেশাল মডেল টেস্ট</h3>
              <p style="font-size: 12.5px; color: var(--text-secondary); line-height: 1.5; margin: 0;">
                গল্প, কবিতা, ব্যাকরণ ও শব্দার্থ থেকে ২৫টি প্রশ্ন। ভর্তি পরীক্ষার স্ট্যান্ডার্ড প্রশ্ন বিশ্লেষণ।
              </p>
            </div>
            <button class="nav-btn primary" style="width: 100%; justify-content: center; padding: 11px 16px; font-weight: 800; background: #059669;" onclick="App.startTimedExam('bangla')">
              <span>বাংলা টেস্ট শুরু করো (২৫ প্রশ্ন) →</span>
            </button>
          </div>

          <!-- Card 3: English Master -->
          <div class="exam-type-card" style="background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 20px; display: flex; flex-direction: column; justify-content: space-between; gap: 14px; box-shadow: var(--shadow-sm);">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                <span class="tag-chip" style="background: rgba(29,78,216,0.12); color: #1d4ed8; font-weight: 800;"> English Master</span>
                <span style="font-size: 12px; font-weight: 700; color: var(--text-muted);">২০ মিনিট</span>
              </div>
              <h3 style="font-size: 16.5px; font-weight: 800; color: var(--text-primary); margin-bottom: 6px;">English Masterclass স্পেশাল মডেল টেস্ট</h3>
              <p style="font-size: 12.5px; color: var(--text-secondary); line-height: 1.5; margin: 0;">
                Grammar Rules, Vocabulary, Preposition ও Idioms থেকে ২৫টি প্রশ্ন।
              </p>
            </div>
            <button class="nav-btn primary" style="width: 100%; justify-content: center; padding: 11px 16px; font-weight: 800; background: #1d4ed8;" onclick="App.startTimedExam('english')">
              <span>ইংরেজি টেস্ট শুরু করো (২৫ প্রশ্ন) →</span>
            </button>
          </div>

          <!-- Card 4: GK Special -->
          <div class="exam-type-card" style="background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 20px; display: flex; flex-direction: column; justify-content: space-between; gap: 14px; box-shadow: var(--shadow-sm);">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                <span class="tag-chip" style="background: rgba(180,83,9,0.12); color: #b45309; font-weight: 800;"> জিকে স্পেশাল</span>
                <span style="font-size: 12px; font-weight: 700; color: var(--text-muted);">২০ মিনিট</span>
              </div>
              <h3 style="font-size: 16.5px; font-weight: 800; color: var(--text-primary); margin-bottom: 6px;">সাধারণ জ্ঞান (বাংলাদেশ ও আন্তর্জাতিক) মডেল</h3>
              <p style="font-size: 12.5px; color: var(--text-secondary); line-height: 1.5; margin: 0;">
                মুক্তিযুদ্ধ, সংবিধান, ভূরাজনীতি ও সাম্প্রতিক ঘটনা থেকে ২৫টি প্রশ্ন।
              </p>
            </div>
            <button class="nav-btn primary" style="width: 100%; justify-content: center; padding: 11px 16px; font-weight: 800; background: #b45309;" onclick="App.startTimedExam('gk')">
              <span>জিকে টেস্ট শুরু করো (২৫ প্রশ্ন) →</span>
            </button>
          </div>
        </div>

        ${history.length > 0 ? `
          <!-- Previous History Card -->
          <div style="background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 18px 20px; box-shadow: var(--shadow-sm);">
            <h4 style="font-size: 15px; font-weight: 800; color: var(--accent-primary); margin-bottom: 12px;">বিগত মডেল টেস্ট ফলাফল হিস্ট্রি:</h4>
            <div style="display: flex; flex-direction: column; gap: 8px;">
              ${history.slice(-10).reverse().map((h, i) => `
                <div style="display: flex; justify-content: space-between; align-items: center; background: var(--bg-tertiary); padding: 12px 14px; border-radius: var(--radius-sm); font-size: 13px; flex-wrap: wrap; gap: 8px; border: 1px solid var(--border-color);">
                  <div>
                    <strong>পরীক্ষা #${toBengaliNumber(history.length - i)}:</strong> ${h.title || 'মডেল টেস্ট'} — প্রাপ্ত নম্বর: <span style="font-weight: 800; color: var(--accent-primary);">${toBengaliNumber(typeof h.score === 'number' ? h.score.toFixed(2) : h.score)}</span> / ${toBengaliNumber(h.total)}
                    <div style="color: var(--text-muted); font-size: 12px; margin-top: 3px;">
                      সঠিক: <span style="color: var(--success); font-weight: 700;">${toBengaliNumber(h.correct)}</span> | ভুল: <span style="color: var(--danger); font-weight: 700;">${toBengaliNumber(h.wrong)}</span> | উত্তরহীন: <span style="font-weight: 700;">${toBengaliNumber((h.unattempted !== undefined) ? h.unattempted : Math.max(0, h.total - h.correct - h.wrong))}</span>
                      ${h.date ? ` • ${new Date(h.date).toLocaleDateString('bn-BD')}` : ''}
                    </div>
                  </div>
                  ${(h.reviewItems && h.reviewItems.length > 0) ? `
                    <button class="nav-btn primary" style="padding: 6px 12px; font-size: 12px; font-weight: 700;" onclick="App.openHistoryExamReview('${h.id}')">
                      <span>ভুল ও বিশ্লেষণ দেখো ➔</span>
                    </button>
                  ` : ''}
                </div>
              `).join("")}
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderExamQuestionCard() {
    const container = document.getElementById("examQuestionContainer");
    if (!container) return;
    const q = state.currentQuestions[state.currentIndex];
    const selected = state.exam.userAnswers[q.id];

    container.innerHTML = `
      <div class="slide-card-container">
        <div class="slide-card-header">
          <span class="tag-chip topic">প্রশ্ন ${toBengaliNumber(state.currentIndex + 1)} / ${toBengaliNumber(state.currentQuestions.length)}</span>
          <span class="tag-chip">${q.subjectBn}</span>
        </div>
        <div class="slide-question-box">
          <h2 class="question-text">${q.question}</h2>
          <div class="options-grid">
            ${q.options.map((opt, idx) => `
              <button class="option-btn ${selected === idx ? 'correct' : ''}" onclick="App.selectExamOption(${idx})">
                <span class="option-badge">${['A', 'B', 'C', 'D'][idx]}</span>
                <span class="option-label">${opt}</span>
              </button>
            `).join("")}
          </div>
        </div>
        <div class="slide-nav-controls" style="padding: 0 16px 16px 16px;">
          <button class="nav-btn" ${state.currentIndex === 0 ? 'disabled' : ''} onclick="App.prevExamQuestion()">← Previous</button>
          <button class="nav-btn primary" ${state.currentIndex === state.currentQuestions.length - 1 ? 'disabled' : ''} onclick="App.nextExamQuestion()">Next Question →</button>
        </div>
      </div>
    `;

    // Update OMR current mark
    document.querySelectorAll(".omr-dot").forEach((d, i) => {
      d.classList.toggle("current", i === state.currentIndex);
      const qId = state.currentQuestions[i].id;
      d.classList.toggle("answered", state.exam.userAnswers[qId] !== undefined);
    });
  }

  function selectExamOption(optionIdx) {
    const q = state.currentQuestions[state.currentIndex];
    if (!q) return;
    SoundFX.playClick();
    if (state.exam.userAnswers[q.id] === optionIdx) {
      delete state.exam.userAnswers[q.id];
    } else {
      state.exam.userAnswers[q.id] = optionIdx;
    }
    renderExamQuestionCard();
  }

  function jumpToExamQuestion(idx) {
    state.currentIndex = idx;
    SoundFX.playClick();
    renderExamQuestionCard();
  }

  function nextExamQuestion() {
    if (state.currentIndex < state.currentQuestions.length - 1) {
      state.currentIndex++;
      SoundFX.playClick();
      renderExamQuestionCard();
    }
  }

  function prevExamQuestion() {
    if (state.currentIndex > 0) {
      state.currentIndex--;
      SoundFX.playClick();
      renderExamQuestionCard();
    }
  }

  function submitExam(auto = false) {
    if (!auto && !confirm("তুমি কি নিশ্চিত যে পরীক্ষাটি জমা দিতে চাও?")) {
      return;
    }

    clearInterval(state.exam.timerInterval);
    state.exam.active = false;
    state.exam.submitted = true;

    // Calculate score with 0.25 negative marking
    let correct = 0;
    let wrong = 0;
    let unattempted = 0;

    const reviewItems = state.currentQuestions.map((q, idx) => {
      const userAns = state.exam.userAnswers[q.id];
      const isSkipped = userAns === undefined;
      const isCorrect = !isSkipped && userAns === q.answer;
      const isWrong = !isSkipped && userAns !== q.answer;

      if (isSkipped) {
        unattempted++;
      } else if (isCorrect) {
        correct++;
      } else {
        wrong++;
      }

      return {
        id: q.id,
        index: idx,
        question: q.question,
        options: q.options || [],
        correctAnswer: q.answer,
        userAnswer: userAns,
        isCorrect,
        isWrong,
        isSkipped,
        explanation: q.explanation || "সঠিক উত্তর নির্বাচন করার জন্য পাঠ্যবই ও প্রশ্নব্যাংকের তথ্য স্মরণ করো।",
        confusion: q.confusion || "",
        subjectBn: q.subjectBn || "বিষয়",
        topic: q.topic || "",
        year: q.year || ""
      };
    });

    const negativeMarks = wrong * 0.25;
    const finalScore = Math.max(0, correct - negativeMarks);
    const total = state.currentQuestions.length;

    state.exam.lastReview = {
      correct,
      wrong,
      unattempted,
      negativeMarks,
      finalScore,
      total,
      timeTaken: (state.exam.durationMinutes * 60) - state.exam.remainingSeconds,
      title: state.exam.title || "ঢাবি পূর্ণাঙ্গ মডেল টেস্ট",
      testType: state.exam.testType || "full",
      date: new Date().toISOString(),
      items: reviewItems
    };

    // Save to Vault
    DUBankDB.saveExamResult({
      score: finalScore,
      total,
      correct,
      wrong,
      unattempted,
      negativeMarks,
      timeTaken: (state.exam.durationMinutes * 60) - state.exam.remainingSeconds,
      title: state.exam.title || "ঢাবি পূর্ণাঙ্গ মডেল টেস্ট",
      testType: state.exam.testType || "full",
      year: state.currentFilters.year,
      unit: state.currentFilters.unit,
      subject: state.currentFilters.subject,
      reviewItems
    });

    if (state.auth.isOnline && state.auth.token && !String(state.auth.token).startsWith('vault_local_')) {
      apiCall('/api/sync', 'POST', { vault: DUBankDB.getUserVault() }).catch(() => {});
    }

    state.exam.activeReviewFilter = 'all';

    // Show Result Modal with Detailed Review
    showResultModal(correct, wrong, unattempted, negativeMarks, finalScore, total);
  }

  function showResultModal(correct, wrong, unattempted, negativeMarks, finalScore, total) {
    if (!DOM.resultModal) return;

    let meritAssessment = "অসাধারণ প্রস্তুতি! তুমি ঢাকা বিশ্ববিদ্যালয়ের শীর্ষ তালিকায় থাকার যোগ্য।";
    if (finalScore < total * 0.5) {
      meritAssessment = "আরও রিভিশন প্রয়োজন। নিচে ভুল উত্তরগুলোর পুঙ্খানুপুঙ্খ ব্যাখ্যা ও কনফিউশন বিশ্লেষণ দেখে দুর্বলতা দূর করো।";
    } else if (finalScore < total * 0.75) {
      meritAssessment = "ভালো প্রচেষ্টা! নিচে ভুল হওয়া প্রশ্নগুলোর সঠিক ব্যাখ্যা ও ট্র্যাপ পয়েন্টগুলো মন দিয়ে পড়ে নাও।";
    }

    const reviewItems = (state.exam.lastReview && state.exam.lastReview.items) ? state.exam.lastReview.items : [];
    const activeFilter = state.exam.activeReviewFilter || 'all';

    DOM.resultModal.innerHTML = `
      <div class="modal-box exam-result-box">
        <div class="exam-result-header">
          <h2 style="font-size: 22px; color: var(--accent-primary); margin: 0 0 4px 0;">পরীক্ষার ফলাফল ও পুঙ্খানুপুঙ্খ পর্যালোচনা</h2>
          <p style="font-size: 13px; color: var(--text-muted); margin: 0;">ঢাকা বিশ্ববিদ্যালয় মডেল টেস্ট মূল্যায়ন রিপোর্ট ও প্রতিটি ভুলের সঠিক ব্যাখ্যা</p>
        </div>

        <div class="result-score-ring">
          <div class="score-number">${finalScore.toFixed(2)}</div>
          <div style="font-size: 13px; font-weight: 600; color: var(--text-secondary);">মোট নম্বর (${toBengaliNumber(total)}-এর মধ্যে)</div>
        </div>

        <div class="score-stats-grid">
          <div class="stat-card-mini" style="border-left: 3px solid var(--success);">
            <div class="val" style="color: var(--success);">${toBengaliNumber(correct)}</div>
            <div class="lbl">সঠিক উত্তর (+১)</div>
          </div>
          <div class="stat-card-mini" style="border-left: 3px solid var(--danger);">
            <div class="val" style="color: var(--danger);">${toBengaliNumber(wrong)}</div>
            <div class="lbl">ভুল উত্তর (-০.২৫)</div>
          </div>
          <div class="stat-card-mini" style="border-left: 3px solid var(--gold-primary);">
            <div class="val" style="color: var(--gold-primary);">${toBengaliNumber(unattempted)}</div>
            <div class="lbl">উত্তর না দেওয়া</div>
          </div>
          <div class="stat-card-mini" style="border-left: 3px solid var(--accent-primary);">
            <div class="val" style="color: var(--accent-primary);">${negativeMarks.toFixed(2)}</div>
            <div class="lbl">নেগেটিভ মার্কস</div>
          </div>
        </div>

        <div style="background: var(--bg-tertiary); padding: 12px 14px; border-radius: var(--radius-md); font-size: 13.5px; margin-bottom: 16px; text-align: center; border: 1px solid var(--border-color);">
          <strong>পরামর্শ:</strong> ${meritAssessment}
        </div>

        <!-- Detailed Review Section -->
        <div style="margin-top: 8px; flex: 1; display: flex; flex-direction: column;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; flex-wrap: wrap; gap: 6px;">
            <h3 style="font-size: 16px; font-weight: 800; color: var(--accent-primary); margin: 0; display: flex; align-items: center; gap: 6px;">
              <span>প্রশ্ন ও উত্তরের পুঙ্খানুপুঙ্খ বিশ্লেষণ (Detailed Review)</span>
            </h3>
            <span style="font-size: 12px; color: var(--text-muted); font-weight: 600;">
              নিচে প্রতিটি প্রশ্নের সঠিক উত্তর, তোমার দেওয়া উত্তর ও কনফিউশন ট্র্যাপ দেখানো হয়েছে
            </span>
          </div>

          <!-- Review Filter Tabs -->
          <div class="review-tabs-bar">
            <button class="review-tab-btn ${activeFilter === 'all' ? 'active' : ''}" data-filter="all" onclick="App.filterExamReview('all')">
              সবগুলো প্রশ্ন (${toBengaliNumber(total)})
            </button>
            <button class="review-tab-btn ${activeFilter === 'wrong' ? 'active' : ''}" data-filter="wrong" onclick="App.filterExamReview('wrong')">
              ❌ ভুল উত্তর (${toBengaliNumber(wrong)})
            </button>
            <button class="review-tab-btn ${activeFilter === 'correct' ? 'active' : ''}" data-filter="correct" onclick="App.filterExamReview('correct')">
              ✅ সঠিক উত্তর (${toBengaliNumber(correct)})
            </button>
            <button class="review-tab-btn ${activeFilter === 'skipped' ? 'active' : ''}" data-filter="skipped" onclick="App.filterExamReview('skipped')">
              ⚪ উত্তর করা হয়নি (${toBengaliNumber(unattempted)})
            </button>
          </div>

          <!-- Question Cards List Container -->
          <div id="examReviewListContainer" class="exam-review-list">
            ${renderReviewCardsHtml(reviewItems, activeFilter)}
          </div>
        </div>

        <!-- Action Buttons -->
        <div style="display: flex; gap: 10px; margin-top: 14px; padding-top: 14px; border-top: 1px solid var(--border-color); flex-wrap: wrap;">
          <button class="nav-btn primary" style="flex: 1; min-width: 140px; justify-content: center; padding: 11px;" onclick="App.retakeExam();">
            <span>পুনরায় পরীক্ষা দাও</span> <span>🔄</span>
          </button>
          <button class="nav-btn" style="flex: 1; min-width: 140px; justify-content: center; padding: 11px;" onclick="App.closeResultModal(); App.switchMode('study');">
            <span>পড়ার স্লাইডে যাও</span> <span>📚</span>
          </button>
          <button class="nav-btn" style="flex: 1; min-width: 140px; justify-content: center; padding: 11px;" onclick="App.closeResultModal();">
            <span>মডেল টেস্ট হাব</span> <span>✕</span>
          </button>
        </div>
      </div>
    `;

    DOM.resultModal.style.display = "flex";
    DOM.resultModal.classList.add("open");
  }

  function filterExamReview(filter) {
    state.exam.activeReviewFilter = filter;
    document.querySelectorAll(".review-tab-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.filter === filter);
    });
    const container = document.getElementById("examReviewListContainer");
    if (container && state.exam.lastReview && state.exam.lastReview.items) {
      container.innerHTML = renderReviewCardsHtml(state.exam.lastReview.items, filter);
    }
  }

  function renderReviewCardsHtml(items, filter) {
    let filtered = items;
    if (filter === 'wrong') {
      filtered = items.filter(q => q.isWrong);
    } else if (filter === 'correct') {
      filtered = items.filter(q => q.isCorrect);
    } else if (filter === 'skipped') {
      filtered = items.filter(q => q.isSkipped);
    }

    if (filtered.length === 0) {
      let emptyMsg = "কোনো প্রশ্ন পাওয়া যায়নি।";
      if (filter === 'wrong') emptyMsg = "অভিনন্দন! তোমার কোনো ভুল উত্তর নেই। সব প্রশ্ন নির্ভুল হয়েছে!";
      if (filter === 'skipped') emptyMsg = "তুমি সব প্রশ্নেরই উত্তর দিয়েছো, কোনো প্রশ্ন স্কিপ করোনি।";
      if (filter === 'correct') emptyMsg = "কোনো সঠিক উত্তর পাওয়া যায়নি। ভালো করে রিভিশন দাও।";

      return `
        <div style="padding: 30px 16px; text-align: center; background: var(--bg-tertiary); border-radius: var(--radius-md); border: 1px dashed var(--border-color);">
          <div style="font-size: 28px; margin-bottom: 8px;">🎯</div>
          <div style="font-size: 14.5px; font-weight: 700; color: var(--text-primary);">${emptyMsg}</div>
        </div>
      `;
    }

    return filtered.map((q) => {
      const isPinned = DUBankDB.isPinned ? DUBankDB.isPinned(q.id, 'questions') : false;
      const statusClass = q.isWrong ? 'status-wrong' : (q.isCorrect ? 'status-correct' : 'status-skipped');

      let statusBadgeHtml = '';
      if (q.isWrong) {
        statusBadgeHtml = `<span class="review-status-badge wrong">❌ ভুল উত্তর (-০.২৫)</span>`;
      } else if (q.isCorrect) {
        statusBadgeHtml = `<span class="review-status-badge correct">✅ সঠিক উত্তর (+১.০০)</span>`;
      } else {
        statusBadgeHtml = `<span class="review-status-badge skipped">⚪ উত্তর করোনি (০.০০)</span>`;
      }

      const optionsHtml = (q.options || []).map((opt, optIdx) => {
        const letter = ['A', 'B', 'C', 'D'][optIdx] || String(optIdx + 1);
        let optClass = 'review-option-item';
        let indicatorHtml = '';

        if (optIdx === q.correctAnswer) {
          optClass += ' correct-answer';
          indicatorHtml = `<span class="opt-indicator-tag correct">✓ সঠিক উত্তর</span>`;
        } else if (optIdx === q.userAnswer && q.isWrong) {
          optClass += ' user-wrong';
          indicatorHtml = `<span class="opt-indicator-tag wrong">✕ তোমার উত্তর (ভুল)</span>`;
        }

        return `
          <div class="${optClass}">
            <span class="opt-letter">${letter}</span>
            <span style="flex: 1;">${opt}</span>
            ${indicatorHtml}
          </div>
        `;
      }).join("");

      return `
        <div class="review-question-card ${statusClass}">
          <div class="review-card-header">
            <div class="review-header-left">
              <span class="review-q-num-badge">প্রশ্ন ${toBengaliNumber(q.index + 1)}</span>
              <span class="tag-chip topic">${q.subjectBn}</span>
              ${q.topic ? `<span class="tag-chip">${q.topic}</span>` : ''}
              ${q.year ? `<span class="tag-chip" style="font-size: 11px;">${q.year}</span>` : ''}
            </div>
            <div>
              ${statusBadgeHtml}
            </div>
          </div>

          <div class="review-question-text">
            ${q.question}
          </div>

          <div class="review-options-grid">
            ${optionsHtml}
          </div>

          <div class="review-analysis-container">
            <div class="review-explanation-box">
              <div class="review-explanation-title">💡 সঠিক উত্তরের কারণ ও ব্যাখ্যা:</div>
              <div>${q.explanation}</div>
            </div>

            ${q.confusion ? `
              <div class="review-confusion-box">
                <div class="review-confusion-title">⚠️ কেন ভুল হয়েছিল / কনফিউশন ট্র্যাপ:</div>
                <div>${q.confusion}</div>
              </div>
            ` : ''}
          </div>

          <div class="review-pin-action" style="display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;">
            <button class="review-pin-btn ${isPinned ? 'pinned' : ''}" onclick="App.toggleReviewPin('${q.id}', this)">
              <span>${isPinned ? '📌 পিন করা আছে' : '📌 প্রশ্নটি পিন করো'}</span>
            </button>
            ${renderReportBtn("Wrong Question / Answer", `Model Test Q (${q.id || ''}): ${(q.question || '').slice(0, 60)}`)}
          </div>
        </div>
      `;
    }).join("");
  }

  function toggleReviewPin(qId, btnElem) {
    if (!qId) return;
    const res = DUBankDB.togglePin(qId, 'questions');
    if (btnElem) {
      if (res && res.isPinned) {
        btnElem.classList.add('pinned');
        btnElem.innerHTML = `<span>📌 পিন করা আছে</span>`;
      } else {
        btnElem.classList.remove('pinned');
        btnElem.innerHTML = `<span>📌 প্রশ্নটি পিন করো</span>`;
      }
    }
    updatePinnedCount();
    renderPinnedList();
    SoundFX.playClick();
  }

  function openExamReviewModal() {
    if (!state.exam.lastReview) {
      showToast("কোনো সাম্প্রতিক মডেল টেস্টের রেকর্ড পাওয়া যায়নি। নতুন পরীক্ষা দাও!", "");
      return;
    }
    const r = state.exam.lastReview;
    state.exam.activeReviewFilter = 'all';
    showResultModal(r.correct, r.wrong, r.unattempted, r.negativeMarks, r.finalScore, r.total);
  }

  function openHistoryExamReview(examId) {
    const history = DUBankDB.getExamHistory();
    const exam = history.find(e => e.id === examId);
    if (!exam || !exam.reviewItems || exam.reviewItems.length === 0) {
      showToast("এই পরীক্ষার বিস্তারিত পর্যালোচনা তথ্য সংরক্ষিত নেই।", "");
      return;
    }
    state.exam.lastReview = {
      correct: exam.correct,
      wrong: exam.wrong,
      unattempted: (exam.unattempted !== undefined) ? exam.unattempted : Math.max(0, exam.total - exam.correct - exam.wrong),
      negativeMarks: exam.negativeMarks || 0,
      finalScore: (typeof exam.score === 'number') ? exam.score : (exam.correct - (exam.wrong * 0.25)),
      total: exam.total,
      timeTaken: exam.timeTaken || 0,
      title: exam.title || "ঢাবি মডেল টেস্ট",
      testType: exam.testType || "full",
      date: exam.date,
      items: exam.reviewItems
    };
    if (exam.testType) state.exam.lastType = exam.testType;
    state.exam.activeReviewFilter = 'all';
    showResultModal(exam.correct, exam.wrong, state.exam.lastReview.unattempted, state.exam.lastReview.negativeMarks, state.exam.lastReview.finalScore, exam.total);
  }

  function retakeExam() {
    closeResultModal();
    const targetType = state.exam.lastType || state.exam.testType || 'full';
    startTimedExam(targetType);
  }

  function closeResultModal() {
    if (DOM.resultModal) {
      DOM.resultModal.classList.remove("open");
      DOM.resultModal.style.display = "none";
    }
    if (state.currentMode === "exam") {
      renderExamHub();
    }
  }

  function shareResultScore(score, total) {
    const text = ` আমি ঢাকা বিশ্ববিদ্যালয় ভর্তি পরীক্ষার মডেল টেস্টে ${total}-এর মধ্যে ${score.toFixed(2)} পেয়েছি!\n\n#DU_Admission #AdmissionWar`;
    copyToClipboard(text);
  }

  // ========================================================================
  // BACKUP & RESTORE
  // ========================================================================
  function handleExportBackup() {
    const jsonStr = DUBankDB.exportBackup();
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `DU_Admission_Backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("এনক্রিপ্টেড ব্যাকআপ ডাউনলোড শুরু হয়েছে!", "");
  }

  function handleImportBackup(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const res = DUBankDB.importBackup(e.target.result);
      event.target.value = '';
      if (res.success) {
        showToast(res.message, "");
        updateBookmarksCount();
        loadQuestions();
      } else {
        showToast(res.message, "");
      }
    };
    reader.readAsText(file);
  }

  // Event Bindings
  function bindEvents() {
    // Theme toggle button in header
    if (DOM.themeToggle) {
      DOM.themeToggle.addEventListener("click", toggleDarkLight);
    }

    // Drawer Open / Close
    if (DOM.menuToggle) {
      DOM.menuToggle.addEventListener("click", () => {
        SoundFX.playClick();
        DOM.drawerBackdrop.classList.add("open");
      });
    }

    if (DOM.drawerCloseBtn) {
      DOM.drawerCloseBtn.addEventListener("click", () => {
        SoundFX.playClick();
        closeDrawer();
      });
    }

    if (DOM.drawerBackdrop) {
      DOM.drawerBackdrop.addEventListener("click", (e) => {
        if (e.target === DOM.drawerBackdrop) {
          closeDrawer();
        }
      });
    }

    // Modal backdrop click
    if (DOM.resultModal) {
      DOM.resultModal.addEventListener("click", (e) => {
        if (e.target === DOM.resultModal) {
          closeResultModal();
        }
      });
    }

    // Drawer Filters & Live Search
    if (DOM.filterYear) {
      DOM.filterYear.addEventListener("change", (e) => {
        state.currentFilters.year = e.target.value;
        loadQuestions();
      });
    }

    if (DOM.filterUnit) {
      DOM.filterUnit.addEventListener("change", (e) => {
        state.currentFilters.unit = e.target.value;
        loadQuestions();
      });
    }

    if (DOM.filterSubject) {
      DOM.filterSubject.addEventListener("change", (e) => {
        state.currentFilters.subject = e.target.value;
        loadQuestions();
      });
    }

    if (DOM.drawerSearchInput) {
      DOM.drawerSearchInput.addEventListener("input", (e) => {
        state.currentFilters.search = e.target.value.trim();
        loadQuestions();
      });
    }

    // Mode Tabs
    DOM.modeTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        switchMode(tab.dataset.mode);
      });
    });

    // Navigation buttons
    if (DOM.prevBtn) DOM.prevBtn.addEventListener("click", prevSlide);
    if (DOM.nextBtn) DOM.nextBtn.addEventListener("click", nextSlide);
    if (DOM.toggleExplainBtn) DOM.toggleExplainBtn.addEventListener("click", toggleExplanation);

    // Keyboard Shortcuts
    window.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT") return;

      if (e.key === "Escape") {
        closeDrawer();
        closeResultModal();
        return;
      }

      if (state.currentMode === "exam") {
        if (e.key === "ArrowRight") {
          nextExamQuestion();
        } else if (e.key === "ArrowLeft") {
          prevExamQuestion();
        } else if (["1", "2", "3", "4"].includes(e.key)) {
          selectExamOption(parseInt(e.key) - 1);
        }
        return;
      }

      if (e.key === "ArrowRight") {
        nextSlide();
      } else if (e.key === "ArrowLeft") {
        prevSlide();
      } else if (e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        toggleExplanation();
      } else if (["1", "2", "3", "4"].includes(e.key)) {
        handleOptionSelect(parseInt(e.key) - 1);
      } else if (e.key.toLowerCase() === "b") {
        toggleCurrentBookmark();
      } else if (e.key.toLowerCase() === "t") {
        toggleDarkLight();
      }
    });

    // Touch Swipe Gestures on Mobile (Safe: requires horizontal intent, ignores modals/drawers)
    let touchStartX = 0;
    let touchStartY = 0;
    let touchEndX = 0;
    let touchEndY = 0;

    document.addEventListener("touchstart", (e) => {
      if (!e.changedTouches || e.changedTouches.length === 0) return;
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    }, { passive: true });

    document.addEventListener("touchend", (e) => {
      if (!e.changedTouches || e.changedTouches.length === 0) return;
      touchEndX = e.changedTouches[0].clientX;
      touchEndY = e.changedTouches[0].clientY;
      handleSwipe(e);
    }, { passive: true });

    function handleSwipe(e) {
      // Only enable touch swipe in study mode and when drawer/modals are closed
      if (state.currentMode !== "study" && state.currentMode !== "bookmarks") return;
      if (DOM.drawerBackdrop && DOM.drawerBackdrop.classList.contains("open")) return;
      if (DOM.resultModal && DOM.resultModal.classList.contains("open")) return;
      if (DOM.authModal && DOM.authModal.style.display === "flex") return;
      if (DOM.phoneGuideModal && DOM.phoneGuideModal.style.display === "flex") return;
      if (e.target && e.target.closest && e.target.closest("input, textarea, select, button")) return;

      const diffX = touchEndX - touchStartX;
      const diffY = touchEndY - touchStartY;

      // Verify that this is a deliberate horizontal swipe (X movement > 60px and at least 1.5x greater than Y movement)
      if (Math.abs(diffX) > 60 && Math.abs(diffX) > Math.abs(diffY) * 1.5) {
        if (diffX < 0) {
          nextSlide(); // swipe left -> next
        } else {
          prevSlide(); // swipe right -> prev
        }
      }
    }
  }

  // Study Notifications & Streaks
  function checkNotifications() {
    DUBankDB.updateStreak();
    updateBookmarksCount();
  }

  // PWA & Offline Service Worker Registration
  function setupPWA() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(err => {
          console.warn("ServiceWorker registration skipped or failed in current environment.", err);
        });
      });
    }
  }

  // ========================================================================
  // CHAPTER DRILLS & DU WRITTEN QUESTIONS
  // ========================================================================
  function openChapterWritten(moduleId) {
    const lib = DUBankDB.getMegaLibrary();
    const mod = (lib.modules || []).find(m => m.id === moduleId);
    const writtenList = DUBankDB.getModuleWritten(moduleId);
    const modal = document.getElementById("chapterWrittenModal");
    const titleEl = document.getElementById("chapterWrittenTitle");
    const subEl = document.getElementById("chapterWrittenSubtitle");
    const bodyEl = document.getElementById("chapterWrittenBody");

    if (!modal || !bodyEl) return;
    SoundFX.playClick();

    if (titleEl) {
      titleEl.innerHTML = `${mod ? mod.title : 'Chapter'}: Written Questions & Solutions`;
    }
    if (subEl) {
      subEl.innerHTML = `${mod ? mod.subtitle : ''} • ${writtenList.length} DU Written Questions`;
    }

    if (writtenList.length === 0) {
      bodyEl.innerHTML = `
        <div style="text-align: center; padding: 30px 10px; color: var(--text-muted);">
          <p>Written questions for this chapter are being prepared.</p>
        </div>
      `;
    } else {
      bodyEl.innerHTML = writtenList.map((item, idx) => `
        <div class="written-qa-item" style="background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 14px 16px; box-shadow: var(--shadow-sm); margin-bottom: 10px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
            <span class="tag-chip topic" style="font-size: 11px;">Question ${idx + 1} • ${item.type || 'Written'}</span>
            <button class="nav-btn" style="padding: 3px 10px; font-size: 11px; font-weight: 700;" onclick="App.toggleWrittenAnswer(${idx})">
              <span id="writtenAnsToggleBtn_${idx}">Show Answer</span>
            </button>
          </div>
          <div class="written-qa-q" style="font-weight: 700; font-size: 14px; color: var(--text-primary); margin-bottom: 8px; line-height: 1.5;">
            ${item.q}
          </div>
          <div class="written-qa-ans" id="writtenAnsBox_${idx}" style="display: none; background: var(--bg-tertiary); border-left: 3px solid var(--accent-primary); padding: 10px 12px; border-radius: var(--radius-sm); font-size: 13.5px; color: var(--text-secondary); line-height: 1.6;">
            <strong style="color: var(--accent-primary);">Model Answer:</strong> ${item.a}
          </div>
        </div>
      `).join("");
    }

    modal.classList.add("open");
    modal.style.display = "flex";
  }

  function closeChapterWrittenModal() {
    const modal = document.getElementById("chapterWrittenModal");
    if (modal) {
      modal.classList.remove("open");
      modal.style.display = "none";
    }
  }

  function toggleWrittenAnswer(idx) {
    const box = document.getElementById(`writtenAnsBox_${idx}`);
    const btn = document.getElementById(`writtenAnsToggleBtn_${idx}`);
    if (!box) return;
    const isHidden = box.style.display === "none";
    box.style.display = isHidden ? "block" : "none";
    if (btn) {
      btn.innerText = isHidden ? "Hide Answer" : "Show Answer";
    }
  }

  function openChapterMCQs(moduleId) {
    const mcqs = DUBankDB.getModuleMCQs(moduleId);

    if (!mcqs || mcqs.length === 0) {
      startModuleSlide(moduleId, 'library');
      return;
    }

    SoundFX.playClick();
    state.slideReturnMode = 'library';
    state.currentQuestions = mcqs;
    state.currentIndex = 0;
    state.currentDeckType = "chapter_mcq";
    state.selectedDeckModule = moduleId;
    switchMode("study", true);
    renderCurrentQuestion();
  }

  function toggleUnitDropdown(e) {
    if (e) e.stopPropagation();
    const menu = document.getElementById('unitDropdownMenu');
    const btn = document.getElementById('unitDropdownBtn');
    if (!menu) return;
    const isOpen = menu.style.display === 'flex';
    menu.style.display = isOpen ? 'none' : 'flex';
    if (btn) btn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
  }

  function selectUnitOption(unitCode) {
    const menu = document.getElementById('unitDropdownMenu');
    const btn = document.getElementById('unitDropdownBtn');
    if (menu) menu.style.display = 'none';
    if (btn) btn.setAttribute('aria-expanded', 'false');

    if (unitCode === 'B') {
      state.currentFilters.unit = 'B';
      showToast('Unit B selected (Active)', '');
      return;
    }
    const label = unitCode === 'IBA' ? 'IBA' : `Unit ${unitCode}`;
    showToast(`${label} is Coming Soon!`, '');
  }

  function resetFilters() {
    state.currentFilters = {
      year: "all",
      unit: "all",
      subject: "all",
      topic: "all",
      questionType: "all",
      search: "",
      bookmarkedOnly: false
    };
    if (DOM.filterYear) DOM.filterYear.value = "all";
    if (DOM.filterUnit) DOM.filterUnit.value = "all";
    if (DOM.filterSubject) DOM.filterSubject.value = "all";
    if (DOM.drawerSearchInput) DOM.drawerSearchInput.value = "";
    state.currentDeckType = "bank";
    switchMode("study", true);
    loadQuestions();
    showToast("সকল ফিল্টার রিসেট করা হয়েছে", "");
  }

  function toBengaliNumber(num) {
    const digits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return String(num).replace(/\d/g, d => digits[d]);
  }

  // ==========================================================================
  // FEEDBACK & REPORT BOX CONTROLLER (Offline Queue + Cloud Worker Sync)
  // ==========================================================================
  const FEEDBACK_QUEUE_KEY = 'du_pending_feedback_queue';
  let activeFeedbackContextRef = '';

  function escapeHtmlAttr(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function escapeHtml(str) {
    return escapeHtmlAttr(str);
  }

  function renderReportBtn(category, contextRef) {
    return `<button type="button" class="card-report-btn" title="Report" data-report-category="${escapeHtmlAttr(category || 'Slide / Content Mistake')}" data-report-ref="${escapeHtmlAttr(contextRef || '')}" onclick="event.stopPropagation(); App.openFeedbackFromBtn(this)">Report</button>`;
  }

  function getFeedbackApiBase() {
    try {
      if (typeof localStorage !== 'undefined') {
        const override = localStorage.getItem('du_ota_base_url');
        if (override !== null && override !== '') return override.replace(/\/+$/, '');
      }
    } catch (e) {}
    if (typeof window !== 'undefined' && window.location) {
      const proto = window.location.protocol || '';
      if (proto === 'http:' || proto === 'https:') {
        return '';
      }
    }
    return (state.ota.defaultBaseUrl || 'https://du.mahmod.workers.dev').replace(/\/+$/, '');
  }

  function openFeedbackFromBtn(btn) {
    if (!btn) return openFeedbackModal();
    openFeedbackModal({
      category: btn.dataset.reportCategory || 'Slide / Content Mistake',
      contextRef: btn.dataset.reportRef || ''
    });
  }

  function openFeedbackModal(opts = {}) {
    const modal = document.getElementById('feedbackModal');
    if (!modal) return;

    const categoryEl = document.getElementById('feedbackCategory');
    const contextPill = document.getElementById('feedbackContextPill');
    const msgInput = document.getElementById('feedbackMessageInput');
    const statusEl = document.getElementById('feedbackStatusMsg');
    const submitBtn = document.getElementById('feedbackSubmitBtn');

    activeFeedbackContextRef = String(opts.contextRef || '').trim();
    if (categoryEl && opts.category) {
      const hasOption = Array.from(categoryEl.options).some(o => o.value === opts.category);
      if (hasOption) categoryEl.value = opts.category;
    } else if (categoryEl && !activeFeedbackContextRef) {
      categoryEl.value = 'Feature Suggestion';
    }

    if (contextPill) {
      if (activeFeedbackContextRef) {
        contextPill.textContent = `Reporting: ${activeFeedbackContextRef}`;
        contextPill.style.display = 'block';
      } else {
        contextPill.textContent = '';
        contextPill.style.display = 'none';
      }
    }

    if (msgInput) msgInput.value = '';
    if (statusEl) {
      statusEl.style.display = 'none';
      statusEl.className = 'feedback-status-msg';
      statusEl.textContent = '';
    }
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<span>Submit</span>';
    }

    modal.style.display = 'flex';
    modal.classList.add('open');
    setTimeout(() => {
      if (msgInput) msgInput.focus();
    }, 60);
  }

  function closeFeedbackModal() {
    const modal = document.getElementById('feedbackModal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.style.display = 'none';
  }

  function getCurrentUserIdentityForFeedback() {
    const u = state.auth.user || (typeof DUBankDB !== 'undefined' && DUBankDB.getLocalUser ? DUBankDB.getLocalUser() : null);
    let fallbackUser = null;
    if (!u && typeof localStorage !== 'undefined') {
      try {
        const raw = localStorage.getItem('du_auth_user');
        if (raw) fallbackUser = JSON.parse(raw);
      } catch (e) {}
    }
    const resolved = u || fallbackUser || {};
    return {
      userName: resolved.displayName || resolved.username || 'Guest Student',
      userPhone: resolved.phone || resolved.email || 'N/A'
    };
  }

  function queueFeedbackOffline(payload) {
    if (typeof localStorage === 'undefined') return;
    try {
      const raw = localStorage.getItem(FEEDBACK_QUEUE_KEY);
      const list = raw ? JSON.parse(raw) : [];
      if (Array.isArray(list)) {
        list.push(payload);
        localStorage.setItem(FEEDBACK_QUEUE_KEY, JSON.stringify(list.slice(-30)));
      }
    } catch (e) {}
  }

  async function sendFeedbackPayload(payload) {
    const base = getFeedbackApiBase();
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const tid = controller ? setTimeout(() => controller.abort(), 6000) : null;
    try {
      const res = await fetch(`${base}/api/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller ? controller.signal : undefined
      });
      if (tid) clearTimeout(tid);
      const data = await res.json().catch(() => null);
      return Boolean(res.ok && data && data.success);
    } catch (e) {
      if (tid) clearTimeout(tid);
      return false;
    }
  }

  async function flushPendingFeedback() {
    if (typeof localStorage === 'undefined') return 0;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return 0;
    let list = [];
    try {
      const raw = localStorage.getItem(FEEDBACK_QUEUE_KEY);
      list = raw ? JSON.parse(raw) : [];
    } catch (e) {
      list = [];
    }
    if (!Array.isArray(list) || list.length === 0) return 0;

    const remaining = [];
    let sentCount = 0;
    for (const item of list) {
      const ok = await sendFeedbackPayload(item);
      if (ok) sentCount++;
      else remaining.push(item);
    }
    try {
      if (remaining.length > 0) {
        localStorage.setItem(FEEDBACK_QUEUE_KEY, JSON.stringify(remaining));
      } else {
        localStorage.removeItem(FEEDBACK_QUEUE_KEY);
      }
    } catch (e) {}
    return sentCount;
  }

  async function handleFeedbackSubmit(e) {
    if (e) e.preventDefault();
    const categoryEl = document.getElementById('feedbackCategory');
    const msgInput = document.getElementById('feedbackMessageInput');
    const statusEl = document.getElementById('feedbackStatusMsg');
    const submitBtn = document.getElementById('feedbackSubmitBtn');

    const message = msgInput ? msgInput.value.trim() : '';
    if (!message) {
      if (statusEl) {
        statusEl.className = 'feedback-status-msg error';
        statusEl.textContent = 'Please write your complaint, mistake details, or suggestion first.';
        statusEl.style.display = 'block';
      }
      return;
    }

    const identity = getCurrentUserIdentityForFeedback();
    const payload = {
      userName: identity.userName,
      userPhone: identity.userPhone,
      category: categoryEl ? categoryEl.value : 'General Feedback',
      contextRef: activeFeedbackContextRef || 'Drawer Menu',
      message,
      appVersion: state.ota.currentVersion || state.ota.bundledVersion || '3.0.4'
    };

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Submitting...</span>';
    }

    const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
    let ok = false;
    if (!isOffline) {
      ok = await sendFeedbackPayload(payload);
    }

    if (ok) {
      if (statusEl) {
        statusEl.className = 'feedback-status-msg success';
        statusEl.textContent = 'Thank you! Your feedback has been submitted.';
        statusEl.style.display = 'block';
      }
      showToast('Feedback submitted successfully!', '');
      setTimeout(() => closeFeedbackModal(), 900);
    } else {
      queueFeedbackOffline(payload);
      if (statusEl) {
        statusEl.className = 'feedback-status-msg success';
        statusEl.textContent = 'Saved offline. It will be sent automatically when you are online.';
        statusEl.style.display = 'block';
      }
      showToast('Saved offline — will auto-send when online.', '');
      setTimeout(() => closeFeedbackModal(), 1100);
    }

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<span>Submit</span>';
    }
  }

  // ==========================================================================
  // DYNAMIC OAUTH CONFIG, CMS MERGE, NOTICE BOARD, RECOVERY & SESSIONS
  // ==========================================================================
  function getConfiguredGoogleClientId() {
    if (typeof window !== 'undefined' && window.__duOAuthConfig && window.__duOAuthConfig.googleClientId) {
      return window.__duOAuthConfig.googleClientId;
    }
    try {
      const cached = JSON.parse(localStorage.getItem('du_oauth_config_cache') || '{}');
      return cached.googleClientId || '';
    } catch (e) {
      return '';
    }
  }

  async function loadOAuthConfigFromServer() {
    try {
      const cached = JSON.parse(localStorage.getItem('du_oauth_config_cache') || '{}');
      if (typeof window !== 'undefined') window.__duOAuthConfig = cached;
    } catch (e) {}
    try {
      const res = await fetch(`${API_BASE}/api/oauth-config`).then(r => r.ok ? r.json() : null).catch(() => null);
      if (res && res.success) {
        const cfg = { googleClientId: res.googleClientId || '', facebookAppId: res.facebookAppId || '' };
        if (typeof window !== 'undefined') window.__duOAuthConfig = cfg;
        try { localStorage.setItem('du_oauth_config_cache', JSON.stringify(cfg)); } catch (e) {}
        if (cfg.facebookAppId && typeof FB !== 'undefined' && FB.init) {
          try { FB.init({ appId: cfg.facebookAppId, cookie: true, xfbml: true, version: 'v18.0' }); } catch (e) {}
        }
      }
    } catch (e) {}
  }

  function applyCmsMerge(cms) {
    if (!cms || typeof cms !== 'object') return;
    if (typeof DUBankDB !== 'undefined' && typeof DUBankDB.applyCmsOverlay === 'function') {
      DUBankDB.applyCmsOverlay(cms);
    }
  }

  async function loadAndMergeCmsData() {
    try {
      const cached = localStorage.getItem('du_cms_cache');
      if (cached) applyCmsMerge(JSON.parse(cached));
    } catch (e) {}
    try {
      const res = await fetch(`${API_BASE}/api/cms`).then(r => r.ok ? r.json() : null).catch(() => null);
      if (res && res.success && res.cms) {
        try { localStorage.setItem('du_cms_cache', JSON.stringify(res.cms)); } catch (e) {}
        applyCmsMerge(res.cms);
        loadQuestions();
        renderRoutineView();
        renderLibraryView();
        renderMasterSlides();
      }
    } catch (e) {}
  }

  let cachedNoticesList = [];
  async function fetchLiveNotices(notifyNew = false) {
    try {
      const localStr = localStorage.getItem('du_notices_cache');
      if (localStr) cachedNoticesList = JSON.parse(localStr) || [];
    } catch (e) {}
    try {
      const res = await fetch(`${API_BASE}/api/notices`).then(r => r.ok ? r.json() : null).catch(() => null);
      if (res && res.success && Array.isArray(res.notices)) {
        const seenIds = new Set(JSON.parse(localStorage.getItem('du_seen_notices') || '[]'));
        const unseen = res.notices.filter(n => n && n.id && !seenIds.has(n.id));
        cachedNoticesList = res.notices;
        try { localStorage.setItem('du_notices_cache', JSON.stringify(res.notices)); } catch (e) {}
        const badge = document.getElementById('noticeBellBadge');
        if (badge) {
          badge.textContent = String(unseen.length);
          badge.style.display = unseen.length > 0 ? 'inline-block' : 'none';
        }
        if (notifyNew && unseen.length > 0 && typeof Notification !== 'undefined' && Notification.permission === 'granted') {
          const top = unseen[0];
          try { new Notification(`DU Admission Master: ${top.title}`, { body: top.body }); } catch (e) {}
        }
      }
    } catch (e) {}
  }

  async function openNoticeBoardModal() {
    SoundFX.playClick();
    const modal = document.getElementById('noticeBoardModal');
    if (modal) {
      modal.classList.add('open');
      modal.style.display = 'flex';
    }
    await fetchLiveNotices(false);
    const listEl = document.getElementById('noticeBoardList');
    if (listEl) {
      if (!cachedNoticesList.length) {
        listEl.innerHTML = `<div style="text-align:center; padding:24px; color:var(--text-muted);">এখনো কোনো নতুন নোটিশ নেই।</div>`;
      } else {
        listEl.innerHTML = cachedNoticesList.map(n => `
          <div style="padding:12px; border:1px solid var(--border-color); border-radius:10px; background:var(--bg-card);">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
              <strong style="font-size:14px; color:var(--accent-primary);">${escapeHtml(n.title)}</strong>
              <span style="font-size:10.5px; font-weight:700; padding:2px 8px; border-radius:999px; background:var(--bg-tertiary);">${escapeHtml((n.priority || 'info').toUpperCase())}</span>
            </div>
            <div style="font-size:13px; color:var(--text-primary); line-height:1.5; margin-bottom:4px;">${escapeHtml(n.body)}</div>
            <div style="font-size:11px; color:var(--text-muted);">${n.createdAt ? new Date(n.createdAt).toLocaleString() : ''}</div>
          </div>
        `).join('');
        try {
          localStorage.setItem('du_seen_notices', JSON.stringify(cachedNoticesList.map(n => n.id)));
          const badge = document.getElementById('noticeBellBadge');
          if (badge) badge.style.display = 'none';
        } catch (e) {}
      }
    }
  }

  function closeNoticeBoardModal() {
    const modal = document.getElementById('noticeBoardModal');
    if (modal) {
      modal.classList.remove('open');
      modal.style.display = 'none';
    }
  }

  async function enableBrowserNotifications() {
    if (typeof Notification === 'undefined') {
      showToast('তোমার ব্রাউজার নোটিফিকেশন সাপোর্ট করে না।', '');
      return;
    }
    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      showToast('ব্রাউজার নোটিফিকেশন চালু হয়েছে!', '');
    } else {
      showToast('নোটিফিকেশন পারমিশন দেওয়া হয়নি।', '');
    }
  }

  async function requestStudentRecoveryOtp() {
    const identifier = (document.getElementById('recStudentIdentifier')?.value || '').trim();
    if (!identifier) return showToast('ইউজারনেম, ইমেইল বা ফোন নম্বর দাও।', '');
    const res = await fetch(`${API_BASE}/api/recovery/request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ accountType: 'student', identifier })
    }).then(r => r.json()).catch(() => null);
    showToast((res && res.message) || 'রিকভারি কোড পাঠানো হয়েছে।', '');
  }

  async function verifyStudentRecoveryOtp() {
    const identifier = (document.getElementById('recStudentIdentifier')?.value || '').trim();
    const otp = (document.getElementById('recStudentOtp')?.value || '').trim();
    const newPassword = document.getElementById('recStudentNewPass')?.value || '';
    if (!identifier || !otp || newPassword.length < 4) {
      return showToast('সব তথ্য সঠিকভাবে পূরণ করো।', '');
    }
    const res = await fetch(`${API_BASE}/api/recovery/verify-reset`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ accountType: 'student', identifier, otp, newPassword })
    }).then(r => r.json()).catch(() => null);
    if (res && res.success) {
      showToast('পাসওয়ার্ড সফলভাবে রিসেট হয়েছে! এখন লগইন করো।', '');
      backToMainAuth();
    } else {
      showToast((res && res.message) || 'ভুল কোড বা মেয়াদ শেষ।', '');
    }
  }

  async function openSessionsModal() {
    const modal = document.getElementById('sessionsModal');
    if (modal) {
      modal.classList.add('open');
      modal.style.display = 'flex';
    }
    await loadStudentSessions();
  }

  function closeSessionsModal() {
    const modal = document.getElementById('sessionsModal');
    if (modal) {
      modal.classList.remove('open');
      modal.style.display = 'none';
    }
  }

  async function loadStudentSessions() {
    const el = document.getElementById('studentSessionsList');
    if (!el) return;
    if (!state.auth.token) {
      el.innerHTML = `<div style="padding:18px; text-align:center; color:var(--text-muted);">সেশন দেখতে প্রথমে অনলাইনে লগইন করো।</div>`;
      return;
    }
    const res = await fetch(`${API_BASE}/api/sessions`, {
      headers: { 'Authorization': `Bearer ${state.auth.token}` }
    }).then(r => r.json()).catch(() => null);
    const list = (res && res.success && Array.isArray(res.sessions)) ? res.sessions : [];
    if (!list.length) {
      el.innerHTML = `<div style="padding:18px; text-align:center; color:var(--text-muted);">কোনো অ্যাক্টিভ সেশন পাওয়া যায়নি।</div>`;
      return;
    }
    el.innerHTML = list.map(s => `
      <div style="padding:10px; border:1px solid var(--border-color); border-radius:8px; display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <div style="font-size:12px;">
          <div><b>${escapeHtml(s.device || 'Device')}</b> ${s.isCurrent ? '<span style="color:var(--accent-primary); font-weight:700;">(Current)</span>' : ''}</div>
          <div style="color:var(--text-muted);">${s.createdAt ? new Date(s.createdAt).toLocaleString() : ''}</div>
        </div>
        ${s.isCurrent ? '' : `<button type="button" class="nav-btn" style="padding:4px 10px; font-size:11px; color:var(--danger);" onclick="App.revokeStudentSession('${escapeHtml(s.sessionId)}')">লগআউট</button>`}
      </div>
    `).join('');
  }

  async function revokeStudentSession(sessionId) {
    if (!state.auth.token) return;
    const res = await fetch(`${API_BASE}/api/sessions/revoke`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${state.auth.token}` },
      body: JSON.stringify({ sessionId })
    }).then(r => r.json()).catch(() => null);
    if (res && res.success) {
      showToast('ডিভাইসটি লগআউট করা হয়েছে।', '');
      loadStudentSessions();
    }
  }

  async function revokeAllOtherSessions() {
    if (!state.auth.token) return;
    const res = await fetch(`${API_BASE}/api/sessions/revoke-all`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${state.auth.token}` }
    }).then(r => r.json()).catch(() => null);
    if (res && res.success) {
      showToast('অন্য সব ডিভাইস থেকে লগআউট সম্পন্ন!', '');
      loadStudentSessions();
    }
  }

  // Public Interface
  return {
    init,
    nextSlide,
    prevSlide,
    handleOptionSelect,
    toggleExplanation,
    toggleCurrentBookmark,
    speakCurrentQuestion,
    returnFromSlide,
    shareCurrentQuestion,
    switchMode,
    renderRoutineView,
    selectRoutineDay,
    selectRoutineSubject,
    toggleRoutineDayComplete,
    startDayMegaSlide,
    startDayPracticeSlide,
    startModuleSlide,
    startConceptsSlide,
    switchToDayDeck,
    switchToBookDeck,
    switchToBankDeck,
    switchToConceptsDeck,
    renderDeckSubSelector,
    renderLibraryView,
    selectLibraryBook,
    selectLibraryPaper,
    selectLibrarySubCategory,
    handleLibraryChapterChange,
    selectDedicatedChapter,
    setStoryViewTab,
    changeStoryPage,
    navigateChapterRelative,
    openFullStoryFromSlide,
    formatSubjectBadgeTitle,
    searchLibrary,
    startExam,
    startTimedExam,
    renderExamHub,
    openChapterWritten,
    closeChapterWrittenModal,
    toggleWrittenAnswer,
    openChapterMCQs,
    selectExamOption,
    jumpToExamQuestion,
    nextExamQuestion,
    prevExamQuestion,
    submitExam,
    closeResultModal,
    closeDrawer,
    filterConceptCategory,
    shareResultScore,
    handleExportBackup,
    handleImportBackup,
    toggleUnitDropdown,
    selectUnitOption,
    resetFilters,
    setDeckBookFilter,
    prevModuleDeck,
    nextModuleDeck,
    handleQuickBookChange,
    filterLibrarySubCategory,
    openDrawer,
    toggleCurrentPin,
    toggleChapterPin,
    toggleConceptPin,
    launchPinnedItem,
    removePin,
    filterPinnedView,
    handleSortChange,
    openAuthModal,
    closeAuthModal,
    switchAuthTab,
    handleAuthSubmit,
    handleGoogleLogin,
    executeDirectGoogleLogin,
    handleFacebookLogin,
    executeDirectFacebookLogin,
    handleDirectPhoneLogin,
    submitInteractiveSocial,
    showPhoneLoginView,
    backToMainAuth,
    handleSendOtp,
    handleVerifyOtp,
    openAdminModal,
    closeAdminModal,
    unlockAdminDashboard,
    refreshAdminData,
    filterAdminUsers,
    exportAdminUsersCSV,
    handleDeleteAdminUser,
    checkStudyReminder,
    dismissReminder,
    promptInstallPWA,
    applyAppUpdate,
    dismissUpdateBanner,
    checkForUpdatesManual,
    checkForOtaUpdate,
    startOtaUpdate,
    dismissOtaUpdateForSession,
    showOtaUpdateModal,
    compareVersions,
    handleLogout,
    handleManualSync,
    handleLoginGateSubmit,
    showLoginGate,
    hideLoginGate,
    filterExamReview,
    openExamReviewModal,
    openHistoryExamReview,
    retakeExam,
    toggleReviewPin,
    openPhoneGuideModal,
    closePhoneGuideModal,
    copyPhoneIp,
    checkServerConnection,
    loadQuestions,
    setBankFilter,
    openFeedbackModal,
    openFeedbackFromBtn,
    closeFeedbackModal,
    handleFeedbackSubmit,
    flushPendingFeedback,
    openNoticeBoardModal,
    closeNoticeBoardModal,
    enableBrowserNotifications,
    showForgotPasswordView,
    requestStudentRecoveryOtp,
    verifyStudentRecoveryOtp,
    openSessionsModal,
    closeSessionsModal,
    revokeStudentSession,
    revokeAllOtherSessions,
    getState: () => state
  };
})();

// Explicitly attach App to global window object
if (typeof window !== "undefined") {
  window.App = App;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { App };
}

// Boot Application on DOM Ready (supports both normal load and document.write OTA swap)
if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      App.init();
    });
  } else {
    App.init();
  }
}
