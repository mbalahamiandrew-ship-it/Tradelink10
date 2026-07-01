// Tradelink Service Worker v1
const CACHE = "tradelink-v1";

self.addEventListener("install", function(e) {
  self.skipWaiting();
});

self.addEventListener("activate", function(e) {
  self.clients.claim();
});

self.addEventListener("fetch", function(e) {
  // Pass through all requests — no offline blocking
  e.respondWith(fetch(e.request).catch(function() {
    return caches.match(e.request);
  }));
});
