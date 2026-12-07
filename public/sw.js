// The service worker is what makes CertForge installable. It is deliberately
// small and conservative:
//
//   - the app shell (CSS, JS, icons) is cached, because those files are versioned
//     by URL and never change behind a given URL;
//   - HTML is NOT cached. Every page is rendered for the signed-in learner and
//     carries a CSRF token, so a cached page can outlive a logout or show one
//     person's progress to the next person on a shared device;
//   - when the network is gone, a navigation gets one honest offline page rather
//     than a stale lesson or a browser error.
//
// Bump CACHE when the shell's URLs change shape. The install step deletes the
// previous cache on activate, so a new worker cannot serve an old stylesheet.

const CACHE = 'certforge-shell-v7';
const SHELL = [
  '/assets/styles.css',
  // The client is split by feature; all of them are shell, because the boot
  // file calls into every one of them.
  '/assets/core.js',
  '/assets/lesson.js',
  '/assets/quiz.js',
  '/assets/study.js',
  '/assets/ui.js',
  '/assets/boot.js',
  '/assets/manifest.json',
  '/assets/icon-192.png',
  '/assets/icon-512.png',
];

const OFFLINE = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Offline · CertForge</title>
<style>
  :root { color-scheme: dark; }
  body {
    margin: 0; min-height: 100vh; display: grid; place-items: center;
    background: #1c1b22; color: #f4f2ee;
    font: 16px/1.55 system-ui, -apple-system, "Segoe UI", sans-serif;
  }
  main { max-width: 34rem; padding: 2rem 1.25rem; text-align: center; }
  h1 { font-size: 1.6rem; line-height: 1.2; margin: 0 0 .6rem; }
  p { color: #bdb8c6; margin: 0 0 1.2rem; }
  a {
    display: inline-block; padding: .7rem 1rem; border-radius: 8px;
    background: #00ddff; color: #10131a; font-weight: 700; text-decoration: none;
  }
  .mark { color: #00ddff; font-size: 2rem; line-height: 1; margin-bottom: .7rem; }
</style>
</head>
<body>
<main>
  <div class="mark" aria-hidden="true">◆</div>
  <h1>You are offline.</h1>
  <p>The lessons need a connection the first time you open them. Reconnect and try again — your progress is saved on the server, not in this page.</p>
  <a href="/">Try again</a>
</main>
</body>
</html>`;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(SHELL))
      .catch(() => {})
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navigations: network first, so a lesson is always the current one. The
  // cache is only a fallback, and it holds no learner HTML.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).catch(() => new Response(OFFLINE, {
        status: 200,
        headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' },
      })),
    );
    return;
  }

  // Assets: network first, cache as the offline fallback. The cache-first
  // strategy kept the old stylesheet and script on returning devices
  // indefinitely, because the worker file itself does not change when the
  // assets do - a ?v= stamp in the HTML cannot help when the cache is
  // consulted before the network. Online, the browser's own immutable
  // HTTP cache still absorbs the repeat cost; the SW cache is only what
  // keeps the shell working when the network is gone.
  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() => caches.match(request, { ignoreSearch: true })
          .then((hit) => hit || new Response('offline', { status: 503 }))),
    );
  }
});
