// Keeps the editor working offline. Photos never pass through here.
const PAGE = 'photosbydan-page-1', VENDOR = 'photosbydan-vendor-1';
const FILES = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-180.png'];
const root = new URL('./', self.location).pathname;

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(PAGE).then(c => c.addAll(FILES.map(f => new Request(f, {cache:'reload'})))));
});
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('photosbydan-') && k !== PAGE && k !== VENDOR) await caches.delete(k);
  await self.clients.claim();
})()));

// The newest page when online, the saved one when offline or when the network takes over 4 seconds.
async function page(e) {
  const cache = await caches.open(PAGE), saved = await cache.match('./');
  const fresh = fetch(e.request).then(async r => { if (r.ok && !r.redirected && r.type === 'basic') await cache.put('./', r.clone()); return r; });
  e.waitUntil(fresh.catch(() => {}));
  if (!saved) return fresh;
  return Promise.race([fresh.catch(() => saved), new Promise(r => setTimeout(r, 4000, saved))]);
}
// Face-finder files carry a version in their address, so a saved copy is always right.
async function vendor(e) {
  const cache = await caches.open(VENDOR), saved = await cache.match(e.request);
  if (saved) return saved;
  const r = await fetch(e.request);
  if (r.status === 200) {
    const copy = r.clone(), url = new URL(e.request.url);
    e.waitUntil((async () => {
      await cache.put(e.request, copy);
      for (const k of await cache.keys()) { const u = new URL(k.url); if (u.pathname === url.pathname && u.search !== url.search) await cache.delete(k); }
    })().catch(() => {}));
  }
  return r;
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin || !u.pathname.startsWith(root)) return;
  const path = u.pathname.slice(root.length);
  if (e.request.mode === 'navigate') { if (path === '' || path === 'index.html') e.respondWith(page(e)); }
  else if (path.startsWith('vendor/')) e.respondWith(vendor(e));
  else if (FILES.includes(path)) e.respondWith(caches.match(e.request, {cacheName:PAGE}).then(r => r || fetch(e.request)));
});
