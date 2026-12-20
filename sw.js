/* Service Worker: يعمل التطبيق بدون إنترنت بعد أول فتح */
const CACHE = 'rio-lily-v4';
const SHELL = ['./', './index.html', './manifest.webmanifest', './firebase-config.js',
  './assets/rayan-welcome.png', './assets/rayan-thinking.png', './assets/rayan-celebrate.png',
  './assets/av-science.png', './assets/av-math.png', './assets/av-ict.png', './assets/av-social.png', './assets/av-french.png', './assets/av-lang.png',
  './assets/icon-192.png', './assets/icon-512.png', './assets/icon-maskable-192.png', './assets/icon-maskable-512.png', './assets/apple-touch-icon.png', './assets/logo.png', './assets/logo-round.png',
  './assets/lilian-welcome.png', './assets/lilian-thinking.png', './assets/lilian-celebrate.png',
  './assets/lv-science.png', './assets/lv-math.png', './assets/lv-ict.png', './assets/lv-english.png', './assets/lv-french.png', './assets/lv-arabic.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.pathname.startsWith('/__/')) return;
  if (url.origin !== location.origin && !url.hostname.includes('fonts.g')) return;
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => {
    const net = fetch(req).then(res => { if (res.ok && (url.origin === location.origin || url.hostname.includes('fonts.g'))) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(req, cp)); } return res; }).catch(() => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined));
    return hit || net;
  }));
});
