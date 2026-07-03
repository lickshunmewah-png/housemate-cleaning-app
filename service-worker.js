const cacheName = "housemate-cleaning-v1";
const filesToCache = [
  "./",
  "./housemate-cleaning-app.html",
  "./manifest.webmanifest",
  "./cleaning-icon.svg"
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
