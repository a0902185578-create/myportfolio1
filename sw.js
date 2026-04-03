// Service Worker — 讓 App 可以離線使用
const CACHE = 'portfolio-v1';
const FILES = ['./portfolio_tracker.html'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(FILES))
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  // 有網路就用網路（確保股價是最新的），沒網路才用快取
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
