// Makes the app open without internet. The name changes with every build, so a new build replaces the old copy.
const MINE = 'csca-mp-', CACHE = MINE + 'ae87454dbc';
const FILES = ["./","engine.js","icon-180.png","icon-192.png","icon-512.png","index.html","logo.svg","manifest.webmanifest","math-lessons.js","math-skills.js","physics-lessons.js","physics-skills.js","sittings.js","style.css","ui.js","vendor/fonts/KaTeX_AMS-Regular.woff2","vendor/fonts/KaTeX_Caligraphic-Bold.woff2","vendor/fonts/KaTeX_Caligraphic-Regular.woff2","vendor/fonts/KaTeX_Fraktur-Bold.woff2","vendor/fonts/KaTeX_Fraktur-Regular.woff2","vendor/fonts/KaTeX_Main-Bold.woff2","vendor/fonts/KaTeX_Main-BoldItalic.woff2","vendor/fonts/KaTeX_Main-Italic.woff2","vendor/fonts/KaTeX_Main-Regular.woff2","vendor/fonts/KaTeX_Math-BoldItalic.woff2","vendor/fonts/KaTeX_Math-Italic.woff2","vendor/fonts/KaTeX_SansSerif-Bold.woff2","vendor/fonts/KaTeX_SansSerif-Italic.woff2","vendor/fonts/KaTeX_SansSerif-Regular.woff2","vendor/fonts/KaTeX_Script-Regular.woff2","vendor/fonts/KaTeX_Size1-Regular.woff2","vendor/fonts/KaTeX_Size2-Regular.woff2","vendor/fonts/KaTeX_Size3-Regular.woff2","vendor/fonts/KaTeX_Size4-Regular.woff2","vendor/fonts/KaTeX_Typewriter-Regular.woff2","vendor/host-grotesk-LICENSE.txt","vendor/host-grotesk-latin-ext-wght-normal.woff2","vendor/host-grotesk-latin-wght-normal.woff2","vendor/katex-LICENSE.txt","vendor/katex.min.css","vendor/katex.min.js","vendor/source-serif-4-greek-wght-normal.woff2","vendor/source-serif-4-latin-wght-normal.woff2","vendor/source-serif-LICENSE.txt"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
// Other apps can live on this address too: only our own old copies go.
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(MINE) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, {ignoreSearch: true}); if (hit) return hit;
    const r = await fetch(e.request); if (r.ok) e.waitUntil(c.put(e.request, r.clone())); return r; // fills the copy again if something cleared it
  }));
});
