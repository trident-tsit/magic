const CACHE_NAME = 'magic-square-v1';
const ASSETS = [
  'index.html',
  'main.js',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png'
];

// インストール時にファイルをキャッシュする
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// オフライン時でもキャッシュからページを表示する
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});