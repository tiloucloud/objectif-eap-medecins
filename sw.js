// Objectif EAP Médical : fonctionnement hors connexion
const CACHE = 'objectif-eap-med-63fb392261';
const FILES = ["./", "acheter.html", "config.js", "data/codes.json", "data/premium.json", "fonts/Inter-latin-1.woff2", "fonts/Inter-latin-ext-0.woff2", "fonts/PlusJakartaSans-latin-3.woff2", "fonts/PlusJakartaSans-latin-ext-2.woff2", "fonts/fonts.css", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-48.png", "icons/icon-512.png", "icons/icon-96.png", "icons/maskable-512.png", "img/apercu.png", "img/logo.png", "index.html", "manifest.webmanifest", "sources.html"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Réseau d'abord (pour recevoir les mises à jour), cache si hors connexion
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    fetch(r).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); }
      return res;
    }).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('./')))
  );
});
