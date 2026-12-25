/* Offline support for the web version (not used inside Claude).
   The app's own files: newest from the network, saved copy when there is no internet.
   Fonts and the stroke-order library: saved copy first, since those addresses never change. */
const CACHE = 'pixel-pinyin-v2';
const LIB = 'https://cdn.jsdelivr.net/npm/hanzi-writer@3.7.2/dist/hanzi-writer.min.js';
const CORE = ['./', 'manifest.webmanifest', 'data/dialogs-en.js', 'data/room.js', 'data/sprites.js',
  'data/strokes.js', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', LIB];
const OUTSIDE = ['cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com'];
const WAIT = 8000;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'no-cache' }))))
    /* word recordings are big (about 6 MB): saved too, but the app still installs if they fail */
    .then(() => caches.open(CACHE))
    .then(c => c.add(new Request('data/voice.js', { cache: 'no-cache' })).catch(() => {}))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('pixel-pinyin-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const keep = async (key, res) => { if (res.ok) await (await caches.open(CACHE)).put(key, res.clone()); return res; };

async function newest(req, key) {
  const net = fetch(req, { cache: 'no-cache' }).then(r => keep(key, r));
  const saved = await caches.match(key);
  if (!saved) return net;
  const late = new Promise(ok => setTimeout(() => ok(saved), WAIT));
  return Promise.race([net.catch(() => saved), late]);
}

async function savedFirst(url) {
  return (await caches.match(url)) || keep(url, await fetch(url, { mode: 'cors', credentials: 'omit' }));
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin === location.origin) {
    /* any address of the app opens the one page */
    if (e.request.mode === 'navigate') e.respondWith(newest(new Request(self.registration.scope), self.registration.scope));
    else e.respondWith(newest(e.request, url.origin + url.pathname));
  } else if (OUTSIDE.includes(url.hostname)) e.respondWith(savedFirst(url.href));
});
