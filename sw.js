const CACHE_NAME = 'jp-dict-pro-v3';
const assets = [
  './',
  './index.html',
  './data.js',
  './logo.png',
  './cover-1.jpg',
  './COVER-1.jpg',
  './manifest.json'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(assets)));
});

self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});