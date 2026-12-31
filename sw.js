'use strict';
/* RodentTube service worker: app-shell + afbeeldingen offline,
   content.json altijd vers proberen, audio streamt direct (geen cache). */
const CACHE = 'rodenttube-v3';
const SHELL = ['./', 'index.html', 'manifest.json', 'favicon.ico',
  'images/icon.png', 'images/icon-192.png', 'images/icon-512.png'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.includes('/audio/')) return; // muziek: direct streamen met range-support
  if (url.pathname.endsWith('content.json') || event.request.mode === 'navigate'){
    event.respondWith(fetch(event.request)
      .then(resp => { const copy = resp.clone(); caches.open(CACHE).then(c => c.put(event.request, copy)); return resp; })
      .catch(() => caches.match(event.request).then(r => r || caches.match('index.html'))));
    return;
  }
  event.respondWith(caches.match(event.request).then(hit => hit || fetch(event.request).then(resp => {
    if (resp.ok){ const copy = resp.clone(); caches.open(CACHE).then(c => c.put(event.request, copy)); }
    return resp;
  })));
});
