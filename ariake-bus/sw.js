const CACHE_NAME = "ariake-bus-v9";
const ASSETS = [
  "./",
  "./index.html",
  "./joint-service.js",
  "./joint-service.js?v=2",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./audio/01-dep.mp3",
  "./audio/02-manner.mp3",
  "./audio/03-pay.mp3",
  "./audio/04-next1.mp3",
  "./audio/05-next2.mp3",
  "./audio/06-arr.mp3",
  "./audio/07-city.mp3",
  "./audio/08-onsen.mp3",
  "./audio/09-island.mp3",
  "./audio/10-brt.mp3",
  "./audio/11-joint-ariake.mp3"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});
