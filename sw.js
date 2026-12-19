// Share Timer offline support. Change VERSION whenever you update the site.
const VERSION = 'share-timer-v14';
const CORE = [
  './', './index.html',
  './manifest-warm.webmanifest', './manifest-cool.webmanifest',
  './icons/warm-32.png', './icons/warm-180.png', './icons/warm-192.png', './icons/warm-512.png',
  './icons/cool-32.png', './icons/cool-180.png', './icons/cool-192.png', './icons/cool-512.png',
  // Sounds, saved on the first visit so the end-of-share sound plays offline too.
  './sounds/short.mp3', './sounds/long.mp3',
  ...Array.from({ length: 16 }, (_, i) => `./sounds/bird-${i}.mp3`)
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // The page itself: try the network first so updates show up, fall back to the saved copy offline.
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      const cache = await caches.open(VERSION);
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 4000);
        const res = await fetch(req, { signal: ctrl.signal });
        clearTimeout(t);
        if (res.ok) cache.put('./index.html', res.clone());
        return res;
      } catch (err) {
        return (await cache.match('./index.html')) || (await cache.match('./')) || Response.error();
      }
    })());
    return;
  }
  // Everything else (icons, sounds): use the saved copy, refresh it in the background.
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const cached = await cache.match(req);
    const fresh = fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
      return res;
    }).catch(() => cached);
    return cached || fresh;
  })());
});
