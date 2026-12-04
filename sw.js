// SpaceIcons website: works offline after the first visit.
const CACHE = 'spaceicons-site-202612040715';
const PAGES = ['/', '/creatives-map/', '/privacy/', '/terms/', '/delete-account/', '/404.html',
  '/assets/site.css?v=202612040715', '/assets/space.js?v=202612040715', '/assets/mark.png', '/assets/mark-light.png', '/assets/favicon.png', '/assets/apple-touch-icon.png', '/manifest.json', '/assets/space/rock1.webp', '/assets/space/rock2.webp', '/assets/space/rock3.webp', '/assets/space/rock4.webp', '/assets/space/rock5.webp', '/assets/space/amara.webp', '/assets/space/arjun.webp', '/assets/space/claire.webp', '/assets/space/rafael.webp', '/assets/space/minji.webp', '/assets/three.min.js?v=r149', '/assets/space/rocktex1.jpg', '/assets/space/rocktex2.jpg', '/assets/space/rocktex3.jpg', '/assets/space/rocktex4.jpg', '/assets/space/rocktex5.jpg'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PAGES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const fonts = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !fonts) return;
  // pages: fresh from the internet when possible, saved copy when offline
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return r; })
      .catch(() => caches.match(req).then((r) => r || caches.match('/'))));
    return;
  }
  // everything else: saved copy first, then update it in the background
  e.respondWith(caches.match(req).then((hit) => {
    const net = fetch(req).then((r) => { if (r && (r.ok || r.type === 'opaque')) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return r; }).catch(() => hit);
    return hit || net;
  }));
});
