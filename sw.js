/* ============================================================
   Service Worker — يجعل اللعبة تعمل وتُثبَّت بدون إنترنت
   ============================================================ */
const CACHE = 'maghamra-v13';
const ASSETS = [
  "./assets/art/obj-apple.webp",
  "./assets/art/obj-ball.webp",
  "./assets/art/obj-balloon.webp",
  "./assets/art/obj-butterfly.webp",
  "./assets/art/obj-car.webp",
  "./assets/art/obj-chick.webp",
  "./assets/art/obj-cookie.webp",
  "./assets/art/obj-egg.webp",
  "./assets/art/obj-fish.webp",
  "./assets/art/obj-flower.webp",
  "./assets/art/obj-greenapple.webp",
  "./assets/art/obj-orange.webp",
  "./assets/art/obj-star.webp",
  "./assets/fonts/baloo-arabic.woff2",
  "./assets/fonts/baloo-latin.woff2",
  "./assets/icons/apple-touch-icon.png",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/thumbs/0wdxnrwbrBE.jpg",
  "./assets/thumbs/2RqUkWKr4N0.jpg",
  "./assets/thumbs/55yuDuEn7sw.jpg",
  "./assets/thumbs/8JbO9F3IB8s.jpg",
  "./assets/thumbs/AdtKtENREJ4.jpg",
  "./assets/thumbs/DwspSODRREE.jpg",
  "./assets/thumbs/FOCaDyiRoHA.jpg",
  "./assets/thumbs/Hih5GeRoLI4.jpg",
  "./assets/thumbs/NQiM7cps9Ps.jpg",
  "./assets/thumbs/NaqoVRuXDp8.jpg",
  "./assets/thumbs/OQs8g1DN55o.jpg",
  "./assets/thumbs/PVdZ5efDOx4.jpg",
  "./assets/thumbs/R32S59TLbjQ.jpg",
  "./assets/thumbs/Smn_m36Vyxg.jpg",
  "./assets/thumbs/Tv0JMia7bl0.jpg",
  "./assets/thumbs/VNbQqN49duY.jpg",
  "./assets/thumbs/WKQWMOaAZLs.jpg",
  "./assets/thumbs/ZioWHsqIykY.jpg",
  "./assets/thumbs/ZnnPhPAWxg4.jpg",
  "./assets/thumbs/cZaKFTsUOEM.jpg",
  "./assets/thumbs/fXvhdH1U9EY.jpg",
  "./assets/thumbs/gCfpfFcdDBI.jpg",
  "./assets/thumbs/ix5p4xQ78q0.jpg",
  "./assets/thumbs/j89g5bvWmtM.jpg",
  "./assets/thumbs/nP0ftHMBlWk.jpg",
  "./assets/thumbs/nl4fmttRH5Y.jpg",
  "./assets/thumbs/o6GwbR6QSzk.jpg",
  "./assets/thumbs/sq0K5ANKF58.jpg",
  "./assets/thumbs/tWXFrqMMHn0.jpg",
  "./assets/thumbs/uhZjqOxrkl0.jpg",
  "./assets/thumbs/yQ4zpM0gEkY.jpg",
  "./assets/thumbs/zr9RaXlMEP8.jpg",
  "./audio/voice-harakat.js",
  "./audio/voice-letters.js",
  "./audio/voice-level2.js",
  "./audio/voice-numbers.js?v=8b223c2851",
  "./audio/voice-words.js",
  "./css/adult-games.css",
  "./css/app-shell.css",
  "./css/app.css",
  "./css/fonts.css",
  "./css/games.css",
  "./css/level2.css",
  "./css/tailwind.css",
  "./data/adult.js",
  "./data/curriculum.js",
  "./data/games.js",
  "./data/harakat.js",
  "./data/level2.js",
  "./data/names.js",
  "./data/numbers-voice-list.js",
  "./data/numbers.js",
  "./index.html",
  "./js/app-shell.js",
  "./js/boot.js",
  "./js/core-audio.js",
  "./js/core-guide.js",
  "./js/core-nav.js",
  "./js/core-state.js",
  "./js/core-ui.js",
  "./js/games/adaptive.js",
  "./js/games/adult-01-haraka.js",
  "./js/games/adult-02-build.js",
  "./js/games/adult-03-read.js",
  "./js/games/adult-04-proof.js",
  "./js/games/adult-05-flash.js",
  "./js/games/adult-hub.js",
  "./js/games/adult-shared.js",
  "./js/games/balloons.js",
  "./js/games/find-letter.js",
  "./js/games/g10-01-shadow.js",
  "./js/games/g10-02-feed.js",
  "./js/games/g10-03-haraka-catch.js",
  "./js/games/g10-04-word-factory.js",
  "./js/games/g10-05-madd-meter.js",
  "./js/games/g10-06-memory.js",
  "./js/games/g10-07-dot-doctor.js",
  "./js/games/g10-08-rule-detective.js",
  "./js/games/g10-09-sprint.js",
  "./js/games/g10-10-pro-arena.js",
  "./js/games/g10-shared.js",
  "./js/games/match.js",
  "./js/games/memory.js",
  "./js/games/names.js",
  "./js/games/order.js",
  "./js/games/shared.js",
  "./js/games/train.js",
  "./js/games/twins.js",
  "./js/games/word-pro.js",
  "./js/level2/core.js",
  "./js/level2/curriculum.js",
  "./js/level2/dictation.js",
  "./js/level2/placement.js",
  "./js/level2/reader.js",
  "./js/level2/remedial.js",
  "./js/level2/report.js",
  "./js/level2/rewards.js",
  "./js/level2/train.js",
  "./js/level2/traps.js",
  "./js/screens/detail.js",
  "./js/screens/harakat.js",
  "./js/screens/letters.js",
  "./js/screens/numbers.js",
  "./js/screens/parent.js",
  "./js/screens/songs.js",
  "./js/screens/stickers.js",
  "./js/screens/trace.js",
  "./manifest.json",
  "./tailwind.config.js",
  "./tw-in.css"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // فيديوهات يوتيوب لا تُخزَّن
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
