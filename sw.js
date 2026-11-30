// TD LED Wall Designer service worker.
// VERSION must always match APP_VERSION in index.html.
const VERSION = '2.15';
const CACHE = 'tdledwalldesigner-' + VERSION;
const PAGE_TIMEOUT_MS = 3000;

// Files saved for offline use at install time.
// Outside libraries (CDN, exact versions) are added to this list when a version needs them.
const PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  './icons/favicon-16.png',
  './favicon.ico',
  './builder.html',
  './pdf-lib.min.js',
  './lib/pptxgen.bundle.js',
  './fonts/Roboto-Regular.ttf',
  './fonts/Roboto-Medium.ttf',
  './fonts/Roboto-Bold.ttf',
  './fonts/RobotoCondensed-Medium.ttf',
  './fonts/RobotoCondensed-Bold.ttf',
  './fonts/Inter-Regular.ttf',
  './fonts/Inter-Medium.ttf',
  './fonts/Inter-SemiBold.ttf',
  './fonts/Inter-Bold.ttf'
];

// Outside libraries with exact versions. Saved at install when the network allows; a failure here
// does not stop the install (the Preset Guide's Excel export is the only part that needs it).
const OPTIONAL = [
  'https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(PRECACHE.map((u) => new Request(u, { cache: 'reload' })))
        .then(() => Promise.all(OPTIONAL.map((u) => cache.add(new Request(u, { mode: 'cors' })).catch(() => null)))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('tdledwalldesigner-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function isPageRequest(request) {
  return request.mode === 'navigate' ||
    (request.method === 'GET' && (request.headers.get('accept') || '').includes('text/html'));
}

// The page: try the network first (so updates arrive), but give up after a short wait
// and use the saved copy, because show-site Wi-Fi is often slow or missing.
async function pageNetworkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await Promise.race([
      fetch(request),
      new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), PAGE_TIMEOUT_MS))
    ]);
    // Save each page under its own address (index.html and builder.html are both pages).
    if (response && response.ok) {
      cache.put(request.url.split('?')[0], response.clone());
    }
    return response;
  } catch (err) {
    const plain = request.url.split('?')[0];
    return (await cache.match(plain, { ignoreSearch: true })) || (await cache.match('./index.html')) || (await cache.match('./')) || Response.error();
  }
}

// Everything else: use the saved copy first, fetch and save it if we don't have it yet.
async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response && (response.ok || response.type === 'opaque')) {
    cache.put(request, response.clone());
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  if (isPageRequest(request)) {
    event.respondWith(pageNetworkFirst(request));
  } else {
    event.respondWith(cacheFirst(request));
  }
});
