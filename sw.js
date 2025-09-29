self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open("static-avengers").then((cache) => {
      return cache.addAll(["./", "./src/index.js", "./src/style.css", "./images/logo.png", "./manifest.json"]);
    })
  );
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});
