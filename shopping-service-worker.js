const cacheName = "shopping-list-v1";
const filesToCache = [
  "./shopping-list-app.html",
  "./shopping-manifest.webmanifest",
  "./shopping-icon.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(cacheName).then((cache) => cache.addAll(filesToCache))
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
