// ==========================================================================
// Service Worker for 100% Offline Capability & PWA Support
// ==========================================================================

const CACHE_NAME = 'du-admission-master-v6';
const STATIC_ASSETS = [
  './',
  './index.html',
  './css/style.css',
  './js/app.js',
  './data/routine_data.js',
  './data/mega_book_library.js',
  './data/chapter_drills.js',
  './data/bangla_full_texts.js',
  './data/master_slides.js',
  './data/questions_2020_2025.js',
  './data/questions_2015_2019.js',
  './data/questions_2008_2014.js',
  './data/db.js',
  './manifest.json',
  './assets/fonts/hind-siliguri-400-bengali.woff2',
  './assets/fonts/hind-siliguri-400-latin.woff2',
  './assets/fonts/hind-siliguri-500-bengali.woff2',
  './assets/fonts/hind-siliguri-500-latin.woff2',
  './assets/fonts/hind-siliguri-700-bengali.woff2',
  './assets/fonts/hind-siliguri-700-latin.woff2',
  './assets/fonts/adorsho-lipi-v1.0.woff2',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
});

// skipWaiting via message
self.addEventListener('message', (event) => {
  if (event.data && event.data.action === 'skipWaiting') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const reqUrl = new URL(event.request.url);

  // Bypass service worker cache for dynamic REST API & OTA update endpoints
  if (
    reqUrl.pathname.startsWith('/api/') ||
    reqUrl.pathname.endsWith('/version.json') ||
    reqUrl.pathname.endsWith('/ota_bundle.json')
  ) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((response) => {
      if (response) {
        // Stale-while-revalidate for background updates
        fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, networkResponse));
          }
        }).catch(() => {});
        return response;
      }

      return fetch(event.request).catch(() => {
        // Fallback to offline index.html
        return caches.match('./index.html');
      });
    })
  );
});
