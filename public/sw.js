// Bewaart de hele app op het toestel, zodat hij zonder internet werkt.
const V = 'kroatisch-b0379319';
const FILES = ["./", "app.js", "data-fr.js", "data-hr.js", "fonts.css", "fonts/fredoka-latin-600-normal.woff2", "fonts/fredoka-latin-ext-600-normal.woff2", "fonts/nunito-sans-latin-400-normal.woff2", "fonts/nunito-sans-latin-600-normal.woff2", "fonts/nunito-sans-latin-700-normal.woff2", "fonts/nunito-sans-latin-ext-400-normal.woff2", "fonts/nunito-sans-latin-ext-600-normal.woff2", "fonts/nunito-sans-latin-ext-700-normal.woff2", "icon-180.png", "icon-192.png", "icon-512.png", "klank-fr.js", "manifest.webmanifest"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('kroatisch-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/') || e.request.headers.has('range')) return;
  e.respondWith(caches.open(V).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request).then(n => {
    // De reservestem (4,5 MB per taal) wordt pas bewaard als een toestel hem nodig heeft.
    if (n.ok && u.pathname.includes('/stem-')) { const k = n.clone(); caches.open(V).then(c => c.put(e.request, k)); }
    return n;
  })));
});
