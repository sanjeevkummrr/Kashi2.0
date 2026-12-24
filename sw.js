const CACHE_NAME = "unseen-kashi-v6";
const TILES_CACHE = "unseen-kashi-tiles-v1";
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

function isTileRequest(url) {
  return /\/tile\//.test(url.pathname) ||
    /arcgisonline\.com|openstreetmap\.org|tile\.openstreetmap/.test(url.hostname) ||
    /\.(png|jpg|jpeg|webp)$/i.test(url.pathname) && /tile|maps/i.test(url.href);
}

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME && k !== TILES_CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const request = event.request;
  const url = new URL(request.url);
  const sameOrigin = url.origin === self.location.origin;

  // Offline-friendly map tiles: cache-first, then network, storing successful responses.
  if (isTileRequest(url)) {
    event.respondWith(
      caches.open(TILES_CACHE).then(async cache => {
        const cached = await cache.match(request);
        if (cached) return cached;
        try {
          const response = await fetch(request);
          if (response && (response.status === 200 || response.type === "opaque")) {
            cache.put(request, response.clone());
          }
          return response;
        } catch (err) {
          return cached || Response.error();
        }
      })
    );
    return;
  }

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