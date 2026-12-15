// Offline support. Bump VERSION whenever a file in SHELL changes, so phones fetch the new one.
const VERSION = 'polvo-v2';
const FONTS = 'polvo-fontes';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/base.css',
  './css/library.css',
  './css/screens.css',
  './js/core/dates.js',
  './js/core/game.js',
  './js/core/levels.js',
  './js/core/markdown.js',
  './js/core/metrics.js',
  './js/core/play.js',
  './js/core/resume.js',
  './js/core/rng.js',
  './js/core/scoring.js',
  './js/core/store.js',
  './js/core/streak.js',
  './js/core/text.js',
  './js/data/achievements.js',
  './js/data/banks.js',
  './js/data/curriculum.js',
  './js/data/ebooks.js',
  './js/data/generators.js',
  './js/data/scenarios.js',
  './js/data/shop.js',
  './js/data/steps.js',
  './js/data/tracks/artista.js',
  './js/data/tracks/criatividade.js',
  './js/data/tracks/negocios.js',
  './js/data/tracks/piadas.js',
  './js/main.js',
  './js/screens/bottles.js',
  './js/screens/capture.js',
  './js/screens/collider.js',
  './js/screens/council.js',
  './js/screens/dive.js',
  './js/screens/exercises/actions.js',
  './js/screens/exercises/makers.js',
  './js/screens/exercises/quizzes.js',
  './js/screens/hatsroom.js',
  './js/screens/home.js',
  './js/screens/library.js',
  './js/screens/marry.js',
  './js/screens/onboarding.js',
  './js/screens/progress.js',
  './js/screens/reader.js',
  './js/screens/results.js',
  './js/screens/settings.js',
  './js/screens/shop.js',
  './js/screens/simulator.js',
  './js/screens/vault.js',
  './js/screens/workshop.js',
  './js/ui/components.js',
  './js/ui/dom.js',
  './js/ui/fx.js',
  './js/ui/icons.js',
  './js/ui/mascot.js',
  './js/ui/overlay.js',
  './js/ui/router.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon.svg',
  './icons/maskable-512.png',
  './ebooks/alo.md',
  './ebooks/oceano-faminto.md',
  './ebooks/oferta.md',
  './ebooks/piada.md',
  './ebooks/polvo-criativo.md',
  './ebooks/roube.md',
  './downloads/alo.epub',
  './downloads/alo.pdf',
  './downloads/oceano-faminto.epub',
  './downloads/oceano-faminto.pdf',
  './downloads/oferta.epub',
  './downloads/oferta.pdf',
  './downloads/piada.epub',
  './downloads/piada.pdf',
  './downloads/polvo-criativo.epub',
  './downloads/polvo-criativo.pdf',
  './downloads/roube.epub',
  './downloads/roube.pdf',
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
