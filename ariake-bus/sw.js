const CACHE_NAME = "ariake-bus-v84";
const ASSETS = [
  "./",
  "./index.html",
  "./replacement-service.html",
  "./joint-service.js",
  "./joint-service.js?v=3",
  "./temporary-dispatch.js",
  "./temporary-dispatch.js?v=2",
  "./replacement-audio.js",
  "./replacement-audio.js?v=1",
  "./fleet-data.js",
  "./fleet-data.js?v=1",
  "./fleet-data.json",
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
  "./audio/11-joint-ariake.mp3",
  "./audio/12-joint-pentetsu-out.mp3",
  "./audio/13-joint-final.mp3",
  "./audio/01r-liner-dep.mp3",
  "./audio/02r-liner-manner.mp3",
  "./audio/03r-liner-pay.mp3",
  "./audio/04r-liner-next1.mp3",
  "./audio/05r-liner-next2.mp3",
  "./audio/06r-liner-arr.mp3",
  "./audio/07r-city.mp3",
  "./audio/08r-onsen.mp3",
  "./audio/09r-island.mp3",
  "./audio/10r-brt.mp3",
  "./audio/11r-joint-ariake.mp3",
  "./audio/12r-joint-pentetsu-return.mp3",
  "./audio/14-kirakira-night.mp3",
  "./audio/15-toshin-loop.mp3",
  "./audio/16-asanagi.mp3",
  "./audio/17-fukuoka-marine.mp3",
  "./audio/18-mirai-liner.mp3",
  "./audio/19-sakura-line.mp3",
  "./audio/20-wakaba-liner.mp3",
  "./audio/21-okaimono.mp3",
  "./audio/22-nagasaki-ocean.mp3",
  "./audio/23-kumamoto-hinokuni.mp3",
  "./audio/24-sasebo-pearl.mp3",
  "./audio/25-oita-yukemuri.mp3",
  "./audio/26-event-direct.mp3",
  "./audio/27-fukuoka-toshin-150.mp3",
  "./audio/28-highway-nakatani.mp3",
  "./audio/29-kitakyushu-local.mp3",
  "./audio/30-highway-itouzu-up.mp3",
  "./audio/31-joix-mitsuse-kanzaki.mp3",
  "./audio/32-joix-sefuri-school-bus.mp3",
  "./audio/33-joix-kanzaki-chiyoda.mp3",
  "./audio/34-joix-hokubu-loop.mp3",
  "./audio/35-joix-chubu-loop.mp3",
  "./audio/36-joix-nanbu-loop.mp3",
  "./audio/37-joix-sefuri-fureai-taxi.mp3",
  "./audio/noruto-01-boarding.mp3",
  "./audio/noruto-02-pickup-detour.mp3",
  "./audio/noruto-03-alighting.mp3",
  "./audio/sys-door-close.mp3",
  "./audio/sys-stop-bell.mp3",
  "./audio/sys-ticket.mp3",
  "./audio/sys-ic.mp3",
    "./audio/lcd-liner.mp3",
    "./audio/lcd-city.mp3",
    "./audio/lcd-onsen.mp3",
    "./audio/lcd-island.mp3",
    "./audio/lcd-brt.mp3",
    "./audio/lcd-joint.mp3",
    "./audio/lcd-night.mp3",
    "./audio/lcd-loop.mp3",
    "./audio/lcd-asanagi.mp3",
    "./audio/lcd-fukuoka.mp3",
    "./audio/lcd-mirai.mp3",
    "./audio/lcd-sakura.mp3",
    "./audio/lcd-wakaba.mp3",
    "./audio/lcd-shopping.mp3",
    "./audio/lcd-nagasaki.mp3",
    "./audio/lcd-kumamoto.mp3",
    "./audio/lcd-sasebo.mp3",
    "./audio/lcd-oita.mp3",
    "./audio/lcd-event.mp3",
  "./assets/minaca-card-standard.jpg",
  "./assets/minaca-card-launch2027.jpg",
  "./assets/minaca-card-silver.jpg",
  "./assets/minaca-card-junior.jpg",
  "./assets/minaca-card-credit.jpg",
  "./assets/minaca-card-light.jpg",
  "./assets/miitan-main.jpg",
  "./assets/miitan-sheet.jpg",
  "./assets/wrap-rainbow.jpg",
  "./assets/wrap-heart.jpg",
  "./assets/wrap-space.jpg",
  "./assets/wrap-bluesky.jpg",
  "./assets/wrap-minaca.jpg",
  "./assets/wrap-minaca-credit.jpg",
  "./assets/press-release-2027.jpg"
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
  const url = new URL(e.request.url);
  if (url.origin === location.origin && url.pathname.indexOf("/ariake-bus/audio/replacement/") !== -1) {
    e.respondWith(
      caches.match(e.request).then(res => res || fetch(e.request).then(r => {
        if (r && r.ok) { const copy = r.clone(); caches.open(CACHE_NAME).then(c => c.put(e.request, copy)).catch(() => {}); }
        return r;
      }))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});
