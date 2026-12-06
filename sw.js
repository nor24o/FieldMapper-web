// Offline support: app shell (network-first) + map tiles (cache-first, capped).
const APP = 'fm-app-v1';
const TILES = 'fm-tiles-v1';
const MAX_TILES = 4000;

self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(APP).then(c => c.addAll(['./', './index.html', './manifest.webmanifest', './icon.svg']))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

const isTile = url => /arcgisonline\.com|tile\.openstreetmap\.org|opentopomap\.org/.test(url);

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (isTile(req.url)) {
    e.respondWith(caches.open(TILES).then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      try {
        const res = await fetch(req);
        if (res.ok || res.type === 'opaque') {
          c.put(req, res.clone());
          c.keys().then(k => { if (k.length > MAX_TILES) k.slice(0, k.length - MAX_TILES).forEach(r => c.delete(r)); });
        }
        return res;
      } catch { return new Response('', { status: 504 }); }
    }));
    return;
  }
  if (new URL(req.url).origin !== location.origin) return;
  e.respondWith(fetch(req).then(res => {
    const copy = res.clone();
    caches.open(APP).then(c => c.put(req, copy));
    return res;
  }).catch(() => caches.match(req).then(r => r || caches.match('./index.html'))));
});
