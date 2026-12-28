// Bewaart de hele app op het toestel, zodat hij zonder internet werkt.
const V = 'kroatisch-57017f1d';
const STEM = 'stem-432e2429'; // blijft staan zolang de stemmen niet veranderen
const FILES = ["./", "app.js", "data-fr.js", "data-hr.js", "fonts.css", "fonts/fredoka-latin-600-normal.woff2", "fonts/fredoka-latin-ext-600-normal.woff2", "fonts/nunito-sans-latin-400-normal.woff2", "fonts/nunito-sans-latin-600-normal.woff2", "fonts/nunito-sans-latin-700-normal.woff2", "fonts/nunito-sans-latin-ext-400-normal.woff2", "fonts/nunito-sans-latin-ext-600-normal.woff2", "fonts/nunito-sans-latin-ext-700-normal.woff2", "icon-180.png", "icon-192.png", "icon-512.png", "klank-fr.js", "manifest.webmanifest", "stem-fr.json", "stem-hr.json"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => /^(kroatisch|stem)-/.test(x) && x !== V && x !== STEM).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/') || e.request.headers.has('range')) return;
  if (u.pathname.endsWith('.bin')) return e.respondWith(caches.open(STEM).then(c => c.match(e.request).then(r => r || fetch(e.request).then(n => { if (n.ok) c.put(e.request, n.clone()); return n; }))));
  e.respondWith(caches.open(V).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
