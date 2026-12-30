/* ============================================================
   Service Worker — يجعل اللعبة تعمل وتُثبَّت بدون إنترنت
   ============================================================ */
const CACHE = 'maghamra-v134';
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
  "./assets/fonts/emoji-fallback.ttf",
  "./assets/fonts/noto-emoji-1.woff2",
  "./assets/fonts/noto-emoji-2.woff2",
  "./assets/fonts/noto-emoji-3.woff2",
  "./assets/fonts/noto-emoji-4.woff2",
  "./assets/fonts/noto-emoji-5.woff2",
  "./assets/fonts/noto-emoji-6.woff2",
  "./assets/fonts/noto-emoji-7.woff2",
  "./assets/fonts/noto-emoji-8.woff2",
  "./assets/fonts/noto-emoji-9.woff2",
  "./assets/fonts/noto-emoji-10.woff2",
  "./assets/fonts/noto-emoji-11.woff2",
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
  "./assets/art/animals/bear.webp",
  "./assets/art/animals/bird.webp",
  "./assets/art/animals/cat.webp",
  "./assets/art/animals/cow.webp",
  "./assets/art/animals/dog.webp",
  "./assets/art/animals/duck.webp",
  "./assets/art/animals/elephant.webp",
  "./assets/art/animals/horse.webp",
  "./assets/art/animals/monkey.webp",
  "./assets/art/animals/mouse.webp",
  "./assets/art/animals/rabbit.webp",
  "./assets/art/animals/sheep.webp",
  "./assets/art/foods/apple.webp",
  "./assets/art/foods/banana.webp",
  "./assets/art/foods/bone.webp",
  "./assets/art/foods/bread.webp",
  "./assets/art/foods/carrot.webp",
  "./assets/art/foods/cheese.webp",
  "./assets/art/foods/fish.webp",
  "./assets/art/foods/grass.webp",
  "./assets/art/foods/honey.webp",
  "./assets/art/foods/seeds.webp",
  "./assets/art/foods/sugarcane.webp",
  "./audio/voice-harakat.js",
  "./audio/voice-letters.js",
  "./audio/voice-level2.js",
  "./audio/voice-numbers.js?v=8b223c2851",
  "./audio/voice-words.js",
  "./css/adult-games.css",
  "./css/app-shell.css",
  "./css/app.css",
  "./css/fonts.css",
  "./assets/art/animals/cow-sheet.webp",
  "./assets/sfx/cow-chew.mp3",
  "./assets/sfx/cow-laugh.mp3",
  "./assets/sfx/cow-moo.mp3",
  "./css/games-feed.css?v=1",
  "./css/games.css",
  "./css/level2.css",
  "./css/tailwind.css",
  "./data/adult.js",
  "./data/curriculum.js",
  "./data/games.js",
  "./data/harakat.js",
  "./data/english-lessons.js",
  "./data/english-course2.js",
  "./data/english-course3.js",
  "./data/english-course4.js",
  "./data/english-course5.js",
  "./data/english-course6.js",
  "./data/english-course7.js",
  "./js/screens/course.js",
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

/* ملفات الكود والواجهة: الشبكة أولاً حتى تصل التحديثات دايماً،
   والكاش بديل لما النت يقطع. الوسائط (صور/أصوات/خطوط) كاش أولاً. */
const NET_FIRST = /\.(?:html|js|css|json|webmanifest)$/i;

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    /* كل ملف لوحده: ملف واحد بايظ مايقفلش التحديث كله */
    await Promise.all(ASSETS.map(async u => {
      try {
        const res = await fetch(new Request(u, { cache: 'reload' }));
        if (res && res.ok) await c.put(u, res);
      } catch (_) {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', e => {
  if (e.data === 'skip-waiting') self.skipWaiting();
});

function offline() {
  return new Response('', { status: 504, statusText: 'offline' });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // فيديوهات يوتيوب لا تُخزَّن

  const isNav = req.mode === 'navigate' ||
    ((req.headers.get('accept') || '').indexOf('text/html') >= 0);

  if (isNav) {
    e.respondWith((async () => {
      try {
        const res = await fetch(req);
        if (res && res.ok) {
          const c = await caches.open(CACHE);
          c.put('./index.html', res.clone()).catch(() => {});
        }
        return res;
      } catch (_) {
        const hit = await caches.match('./index.html');
        return hit || offline();
      }
    })());
    return;
  }

  if (NET_FIRST.test(url.pathname)) {
    e.respondWith((async () => {
      try {
        const res = await fetch(req);
        if (res && res.ok) {
          const c = await caches.open(CACHE);
          c.put(req, res.clone()).catch(() => {});
        }
        return res;
      } catch (_) {
        const hit = await caches.match(req);
        return hit || offline();
      }
    })());
    return;
  }

  e.respondWith((async () => {
    const hit = await caches.match(req);
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res && res.ok) {
        const c = await caches.open(CACHE);
        c.put(req, res.clone()).catch(() => {});
      }
      return res;
    } catch (_) {
      return offline();
    }
  })());
});
