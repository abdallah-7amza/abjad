/* ============================================================
   أدوات مشتركة لألعاب الكبار
   الملف: js/games/adult-shared.js
   ------------------------------------------------------------
   كل الألعاب هنا بتشتغل داخل نفس شاشة الألعاب (#game-stage)
   وبتستخدم نفس الشكلين: طفولي وهادئ للكبار.
   مفيش أي صوت مولَّد في هذه الألعاب: تدريبات قراءة بصرية فقط.
   ============================================================ */
'use strict';

/* ---------- نصوص التشجيع: طفولي / كبار ---------- */
const AG_PRAISE = {
  child: ['أَحْسَنْتَ!', 'مُمْتَاز!', 'رَائِع!', 'صَحِيح!'],
  adult: ['صَحِيح.', 'إِجَابَةٌ صَحِيحَة.', 'دَقِيق.', 'مُوَافِق.']
};
const AG_SORRY = {
  child: ['حَاوِلْ مَرَّةً أُخْرَى', 'قَرِيبٌ جِدًّا!'],
  adult: ['لَيْسَ هَذَا.', 'رَاجِعِ الْكَلِمَةَ.']
};

/* ---------- سجل الألعاب (يملأه كل ملف لعبة) ---------- */
const AG_LAUNCHERS = {};

function agRegister(key, launcher) {
  AG_LAUNCHERS[key] = launcher;
}

/* ---------- مساعدات صغيرة ---------- */
function agSay(pair) {
  const p = pair || {};
  return Look.isAdult() ? (p.adult || p.child || '') : (p.child || p.adult || '');
}

function agPickOne(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function agShuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

/* أرقام عربية-هندية زي باقي التطبيق */
const AG_DIGITS = '٠١٢٣٤٥٦٧٨٩';
function agAr(v) {
  return String(v === null || v === undefined ? '' : v).replace(/[0-9]/g, d => AG_DIGITS[+d]);
}

function agPraise() { return agPickOne(Look.isAdult() ? AG_PRAISE.adult : AG_PRAISE.child); }
function agSorry() { return agPickOne(Look.isAdult() ? AG_SORRY.adult : AG_SORRY.child); }

function agNameLine() {
  const n = Learners.active();
  if (!n) return '';
  return Look.isAdult() ? ('الْمُتَدَرِّب: ' + n) : ('الْبَطَل: ' + n);
}

/* ---------- فتح وإغلاق شاشة اللعبة ---------- */
let agCleanupFn = null;
let agToken = 0;

function agOpen() {
  if (typeof stopBalloons === 'function') stopBalloons();
  if (typeof g10Clean === 'function') { try { g10Clean(); } catch (_) {} }
  const menu = document.getElementById('games-menu');
  const stage = document.getElementById('game-stage');
  if (menu) menu.classList.add('hidden');
  if (stage) stage.classList.remove('hidden');
  const dots = document.getElementById('game-round-dots');
  if (dots) dots.innerHTML = '';
  agToken++;
  agCleanupFn = null;
  if (typeof g10ActiveCleanup !== 'undefined') g10ActiveCleanup = () => { agToken++; if (agCleanupFn) { try { agCleanupFn(); } catch (_) {} } };
  if (typeof g10ReplayFn !== 'undefined') g10ReplayFn = null;
  if (typeof AudioEngine !== 'undefined') { try { AudioEngine.play('pop'); } catch (_) {} }
  return document.getElementById('game-content');
}

function agOnExit(fn) { agCleanupFn = fn; }

/* ---------- عناصر مشتركة ---------- */
function agTierBar(current, labels, onPick) {
  return '<div class="ag__tiers">' + Object.keys(labels).map(k =>
    '<button type="button" class="ag__tier' + (String(current) === String(k) ? ' is-on' : '') + '" data-tier="' + k + '">' + labels[k] + '</button>'
  ).join('') + '</div>';
}

function agWireTiers(host, onPick) {
  host.querySelectorAll('[data-tier]').forEach(b => {
    b.addEventListener('click', () => {
      if (typeof AudioEngine !== 'undefined') { try { AudioEngine.play('pop'); } catch (_) {} }
      onPick(b.dataset.tier);
    });
  });
}

function agStats(items) {
  return '<div class="ag__stats">' + items.filter(Boolean).map(t => '<span class="ag__stat">' + agAr(t) + '</span>').join('') + '</div>';
}

function agMeter(pct) {
  const p = Math.max(0, Math.min(100, Math.round(pct)));
  return '<div class="ag__meter"><i style="width:' + p + '%"></i></div>';
}

/* ---------- شاشة النتيجة ---------- */
function agResult(host, opts) {
  const o = opts || {};
  host.innerHTML = '' +
    '<div class="ag">' +
      '<div class="ag__done">' +
        '<h3 class="ag__done-title">' + (o.title || 'انْتَهَتِ الْجَوْلَة') + '</h3>' +
        '<div class="ag__score">' + agAr(o.score || '') + '</div>' +
        (o.lines || []).map(l => '<p class="ag__done-line">' + agAr(l) + '</p>').join('') +
        (o.best ? '<p class="ag__best">' + agAr(o.best) + '</p>' : '') +
        '<div class="ag__actions">' +
          '<button type="button" class="ag__btn" id="ag-again">جَوْلَةٌ جَدِيدَة</button>' +
          '<button type="button" class="ag__btn ag__btn--ghost" id="ag-exit">رُجُوعٌ لِلْأَلْعَاب</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  const again = host.querySelector('#ag-again');
  const exit = host.querySelector('#ag-exit');
  if (again) again.addEventListener('click', () => { if (typeof o.onAgain === 'function') o.onAgain(); });
  if (exit) exit.addEventListener('click', () => {
    const b = document.getElementById('btn-game-exit');
    if (b) b.click();
  });
}

/* ---------- رسومات خطية (لا إيموجي في شكل الكبار) ---------- */
function agIcon(kind) {
  const s = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  const art = {
    /* حركات: خط وحرف فوقه حركة */
    haraka: '<path d="M6 19h12" ' + s + '/><path d="M12 15V6" ' + s + '/><circle cx="12" cy="4" r="1.2" fill="currentColor" stroke="none"/><path d="M7 15h10" ' + s + '/>',
    /* جملة: أسطر نص */
    build: '<path d="M4 7h16" ' + s + '/><path d="M4 12h11" ' + s + '/><path d="M4 17h14" ' + s + '/><path d="M17.5 12.5l3 3-3 3" ' + s + '/>',
    /* قراءة: كتاب مفتوح */
    read: '<path d="M12 7c-2-1.6-4.6-2-8-1.6V19c3.4-.4 6 0 8 1.6 2-1.6 4.6-2 8-1.6V5.4C16.6 5 14 5.4 12 7z" ' + s + '/><path d="M12 7v13.6" ' + s + '/>',
    /* تصحيح: عدسة على سطر */
    proof: '<circle cx="11" cy="11" r="6" ' + s + '/><path d="M15.5 15.5L21 21" ' + s + '/><path d="M8.5 10.5l2 2 3.5-3.5" ' + s + '/>',
    /* لمحة: عين */
    flash: '<path d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12z" ' + s + '/><circle cx="12" cy="12" r="2.6" ' + s + '/>'
  };
  return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (art[kind] || art.haraka) + '</svg>';
}

/* ---------- تشغيل لعبة من المفتاح ---------- */
function agLaunch(key) {
  const fn = AG_LAUNCHERS[key];
  if (typeof fn === 'function') fn();
}
