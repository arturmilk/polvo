// Offline support. Bump VERSION whenever a file in SHELL changes, so phones fetch the new one.
const VERSION = 'polvo-v1';
const FONTS = 'polvo-fontes';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/base.css',
  './css/screens.css',
  './js/main.js',
  './js/core/dates.js',
  './js/core/game.js',
  './js/core/levels.js',
  './js/core/metrics.js',
  './js/core/rng.js',
  './js/core/scoring.js',
  './js/core/store.js',
  './js/core/streak.js',
  './js/core/text.js',
  './js/data/achievements.js',
  './js/data/banks.js',
  './js/data/curriculum.js',
  './js/data/shop.js',
  './js/ui/components.js',
  './js/ui/dom.js',
  './js/ui/fx.js',
  './js/ui/icons.js',
  './js/ui/mascot.js',
  './js/ui/overlay.js',
  './js/ui/router.js',
  './js/screens/bottles.js',
  './js/screens/capture.js',
  './js/screens/collider.js',
  './js/screens/council.js',
  './js/screens/dive.js',
  './js/screens/hatsroom.js',
  './js/screens/home.js',
  './js/screens/marry.js',
  './js/screens/onboarding.js',
  './js/screens/progress.js',
  './js/screens/results.js',
  './js/screens/settings.js',
  './js/screens/shop.js',
  './js/screens/vault.js',
  './js/screens/workshop.js',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(VERSION).then((cache) => cache.addAll(SHELL.map((url) => new Request(url, { cache: 'reload' })))));
});

self.addEventListener('activate', (event) => {
  // Only this app's old caches: other apps can live on the same address.
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith('polvo-') && key !== VERSION && key !== FONTS).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

// The app asks for the switch when the person taps "Atualizar".
self.addEventListener('message', (event) => {
  if (event.data === 'skip') self.skipWaiting();
});

async function font(request) {
  const cache = await caches.open(FONTS);
  const hit = await cache.match(request);
  if (hit) return hit;
  const response = await fetch(request);
  if (response.ok || response.type === 'opaque') cache.put(request, response.clone());
  return response;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(font(request));
    return;
  }
  if (url.origin !== self.location.origin) return;
  const key = request.mode === 'navigate' ? './index.html' : request;
  event.respondWith(caches.match(key, { cacheName: VERSION, ignoreSearch: true }).then((hit) => hit ?? fetch(request)));
});
