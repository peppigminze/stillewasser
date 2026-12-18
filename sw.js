// Stille Wasser Service Worker – App-Shell offline. Same-Origin: Netzwerk zuerst, Cache als Rückfall.
const CACHE = 'stillewasser-v2';
const ASSETS = [
  "./",
  "./css/style.css",
  "./data/acts.json",
  "./data/enemies.json",
  "./data/hints.json",
  "./data/keepers.json",
  "./data/phases.json",
  "./data/rules.json",
  "./data/stones.json",
  "./data/talismans.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/icon.svg",
  "./index.html",
  "./js/core/ai.js",
  "./js/core/content.js",
  "./js/core/enemies.js",
  "./js/core/field.js",
  "./js/core/hex.js",
  "./js/core/meta.js",
  "./js/core/mods.js",
  "./js/core/pond.js",
  "./js/core/preview.js",
  "./js/core/rng.js",
  "./js/core/run.js",
  "./js/core/save.js",
  "./js/main.js",
  "./js/ui/app.js",
  "./js/ui/audio.js",
  "./js/ui/fx.js",
  "./js/ui/input.js",
  "./js/ui/pmbar.js",
  "./js/ui/render.js",
  "./js/ui/screens.js",
  "./js/ui/storage.js",
  "./manifest.webmanifest",
  "./pm-board.js",
  "./pm-cloud.js",
  "./pm-kit.js"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(ASSETS.map((a) => c.add(a).catch(() => {})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('stillewasser-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(fetch(req).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined))));
});
