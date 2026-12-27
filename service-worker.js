const CACHE_NAME = "autonumpad-v13";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting(); // Activate new SW immediately without waiting
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys
          .filter(key => key.startsWith("autonumpad-") && key !== CACHE_NAME) // Only this app's old caches
          .map(key => caches.delete(key))
      );
    })
  );
  self.clients.claim(); // Take control of all open tabs immediately
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.open(CACHE_NAME).then(cache => cache.match(event.request)).then(response => {
      return response || fetch(event.request);
    })
  );
});
