const CACHE_NAME = "unseen-kashi-v5";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./catalog.html",
  "./temples.html",
  "./ghats.html",
  "./heritage.html",
  "./food.html",
  "./live.html",
  "./style.css",
  "./script.js",
  "./live.js",
  "./manifest.json",
  "./images/default-kashi.jpg",
  "./images/gallery/ganga-sunrise.webp",
  "./images/gallery/old-kashi-lane.webp",
  "./images/gallery/evening-aarti.webp",
  "./images/gallery/kashi-vishwanath.webp",
  "./images/icon-192.png",
  "./images/icon-512.png",
  "./vendor/leaflet/leaflet.css",
  "./vendor/leaflet/leaflet.js"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const request = event.request;
  const sameOrigin = new URL(request.url).origin === self.location.origin;

  event.respondWith(
    fetch(request)
      .then(response => {
        if (sameOrigin && response && response.status === 200 && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        // An offline image should fall back to a photo, not to an HTML page.
        if (sameOrigin && request.destination === "image") {
          return caches.match("./images/default-kashi.jpg");
        }
        if (request.mode === "navigate") {
          return caches.match("./index.html");
        }
        return Response.error();
      })
  );
});
