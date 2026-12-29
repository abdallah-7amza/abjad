/* ============================================================
   قسم الأرقام والحساب
   الملف: js/screens/numbers.js
   المحتوى والمستويات في data/numbers.js — هنا المنطق فقط.
   ============================================================ */
'use strict';

const NUM_KEY = 'maghamra_numbers_v1';
let numProgress = { done: {} };
try {
  const saved = JSON.parse(localStorage.getItem(NUM_KEY) || 'null');
  if (saved && typeof saved === 'object') {
    numProgress.done = saved.done && typeof saved.done === 'object' ? saved.done : {};
  }
} catch (_) {}
function numSave() { try { localStorage.setItem(NUM_KEY, JSON.stringify(numProgress)); } catch (_) {} }
function numIsAdult() {
  try { if (window.HUIMode) return window.HUIMode.get() === 'adult'; } catch (_) {}
  return document.body.classList.contains('mode-adult');
}
function numCopy() { return NUM_COPY[numIsAdult() ? 'adult' : 'child']; }
/* ---------- الصوت: تسجيلات من البنك (مفيش أي TTS) ---------- */
const NUM_PHRASE = {
  count: 'ask_count2', compare: 'ask_compare', compareNum: 'ask_compare_num',
  numline: 'ask_numline', after: 'ask_after', before: 'ask_before',
  cubes: 'ask_cubes', cubes2: 'ask_cubes2', word: 'ask_word', opsHint: 'hint_ops',
  ok: 'fb_ok', no: 'fb_no', done: 'fb_done', retry: 'fb_retry', locked: 'fb_locked',
  equal: 'fb_equal',
  okAdult: 'fb_ok_adult', noAdult: 'fb_no_adult', doneAdult: 'fb_done_adult',
  retryAdult: 'fb_retry_adult', lockedAdult: 'fb_locked_adult', equalAdult: 'fb_equal_adult',
  plus: 'op_plus', minus: 'op_minus', times: 'op_times', div: 'op_div', equals: 'op_equals'
};
function numPhrase(k) {
  if (numIsAdult() && NUM_PHRASE[k + 'Adult']) return NUM_PHRASE[k + 'Adult'];
  return NUM_PHRASE[k];
}
/* رقم مكتوب → مقاطع البنك: ٠–٢٠، ثم العشرات، ثم التركيب بحرف الوصل */
function numClipIds(n) {
  n = Math.round(Number(n));
  if (!isFinite(n) || n < 0) return [];
  if (n <= 20) return ['n' + n];
  if (n < 100) {
    const u = n % 10, t = n - u;
    if (u === 0) return [t === 20 ? 'n20' : 't' + t];
    return ['n' + u, 'and', t === 20 ? 'n20' : 't' + t];
  }
  if (n === 100) return ['t100'];
  if (n < 200) return ['t100', 'and'].concat(numClipIds(n - 100));
  if (n === 200) return ['h200'];
  if (n < 300) return ['h200', 'and'].concat(numClipIds(n - 200));
  /* ٣٠٠–٩٩٩: مقطع المئات (t300..t900) + «و» + الباقي.
     البنك بيرشّح أي مقطع مش مسجّل، فمفيش صوت مخترع، وبس اللي مسجّل بيتقال. */
  if (n < 1000) {
    const h = Math.floor(n / 100) * 100;
    const r = n - h;
    const ids = ['t' + h];
    if (r) { ids.push('and'); ids.push.apply(ids, numClipIds(r)); }
    return ids;
  }
  return [];
}
/* محرك الصوت معرّف بـconst في سكربت عادي: موجود كاسم، مش خاصية على window.
   أي اختبار على window.AudioEngine بيرجع undefined ويسكت الصوت من غير أي خطأ. */
function audioEngine() {
  try { if (typeof AudioEngine !== 'undefined' && AudioEngine) return AudioEngine; } catch (_) {}
  try { if (typeof window !== 'undefined' && window.AudioEngine) return window.AudioEngine; } catch (_) {}
  return null;
}
function numSay(ids, onDone) {
  const list = (ids || []).filter(Boolean);
  const eng = audioEngine();
  if (eng && eng.numSay) { eng.numSay(list, onDone); return; }
  if (onDone) setTimeout(onDone, 60);
}
function numSayHasBank() {
  const eng = audioEngine();
  try { return !!(eng && eng.numHasBank && eng.numHasBank()); } catch (_) { return false; }
}
/* المعادلة المسموعة: ٤ + ٣ = ؟  →  [٤، زائد، ٣، يساوي]
   الناتج مش بيتقال خالص — إلا في «العدد الناقص» لأن الناتج هناك مكتوب في السؤال
   والإجابة هي الجزء المخفي (speakTotal=true). */
function numExprSpeech(expr, total, speakTotal) {
  const out = [];
  (expr || []).forEach(part => {
    if (typeof part === 'number') out.push(...numClipIds(part));
    else if (part !== '?') out.push(NUM_PHRASE[part]);
  });
  out.push(NUM_PHRASE.equals);
  if (speakTotal && typeof total === 'number') out.push(...numClipIds(total));
  return out;
}
/* اللي الشاشة بتقوله مع كل سؤال — من strings القسم نفسها */
function numQuestionSpeech(q, s) {
  const out = [];
  switch (q.type) {
    case 'count': out.push(numPhrase('count')); break;
    case 'compare':
      /* ask_compare معناه «أَيُّهُمَا أَكْثَر؟». لما السؤال يكون «أَقَلّ» مفيش تسجيل ليه،
         فبنسكت عن السؤال بدل ما نسمّعه عكسه — المكتوب على الشاشة هو اللي بيقول أقلّ. */
      if (!q.fewer) out.push(numPhrase('compare'));
      break;
    case 'compareNum': out.push(numPhrase('compareNum')); break;
    case 'numline': out.push(numPhrase('numline')); break;
    case 'before': out.push(numPhrase(q.after ? 'after' : 'before'), ...numClipIds(q.spoken)); break;
    case 'teen': out.push(numPhrase('cubes')); break;
    case 'tens': out.push(numPhrase('cubes2')); break;
    case 'word': out.push(numPhrase('word')); break;
    case 'ops': out.push(...numExprSpeech(q.expr, q.total, false), numPhrase('opsHint')); break;
    case 'missing': out.push(...numExprSpeech(q.expr, q.total, true)); break;
    default: out.push(...numExprSpeech(q.expr, q.total));
  }
  return out;
}



/* شرط الانتقال: المستوى بيفتح لما اللي قبله ينجح (minScore).
   أول مستوى مفتوح دايمًا، ووضع الكبار كله مفتوح عشان يختار من أي مكان. */
function numLevelUnlocked(idx) {
  if (numIsAdult()) return true;
  if (!idx) return true;
  const prev = NUM_LADDER[idx - 1];
  return !!(prev && numProgress.done[prev.id]);
}

/* أرقام عربية-هندية */
const AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
function ar(n) { return String(n).split('').map(c => AR_DIGITS[+c] ?? c).join(''); }
function numMark() { return numIsAdult() ? '<span class="num-counter">●</span>' : ''; }

let numSession = null;

/* ---------- خريطة المستويات ---------- */
/* بنبدّل الشاشة بـstyle على العنصر نفسه كمان، مش بالكلاس بس:
   لو المتصفح عنده نسخة CSS قديمة مخزّنة، الكلاس لوحده مش مضمون. */
function numShowPane(showMap) {
  const map = document.getElementById('num-map');
  const stage = document.getElementById('num-stage');
  if (map) { map.classList.toggle('hidden', !showMap); map.style.display = showMap ? '' : 'none'; }
  if (stage) { stage.classList.toggle('hidden', showMap); stage.style.display = showMap ? 'none' : ''; }
}

function numLevelCard(lv, idx) {
  const done = !!numProgress.done[lv.id];
  const locked = !done && !numLevelUnlocked(idx);
  const prevLv = locked ? NUM_LADDER[idx - 1] : null;
  const line = locked
    ? `يتفتح بعد ما تخلّص «${prevLv ? prevLv.title : ''}»`
    : (lv.line || lv.goal || '');
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'num-level' + (done ? ' is-done' : '') + (locked ? ' is-locked' : '');
  b.innerHTML = `
    <span class="num-level-idx">${done ? '✓' : ar(idx + 1)}</span>
    <span class="num-level-body">
      <span class="num-level-title">${lv.title}</span>
      <span class="num-level-goal">${line}</span>
      ${numIsAdult() && lv.adultHint ? `<span class="num-level-tech">${lv.adultHint}</span>` : ''}
    </span>
    <span class="num-level-go" aria-hidden="true">${locked ? '🔒' : 'ابدأ ›'}</span>`;
  b.addEventListener('click', () => {
    try { AudioEngine.play('pop'); } catch (_) {}
    if (locked) {
      showToast(`خَلِّصْ «${prevLv ? prevLv.title : ''}» الأَوَّل`, '🔒');
      return;
    }
    try { startNumLevel(idx); } catch (e) { console.warn('startNumLevel failed', e); try { showToast('حصلت مشكلة، جرّب تاني', '⚠️'); } catch (_) {} }
  });
  return b;
}

function renderNumbersScreen() {
  const map = document.getElementById('num-map');
  if (!map) return;
  numShowPane(true);
  const skinBtn = document.getElementById('num-skin-btn');
  if (skinBtn) skinBtn.textContent = numIsAdult() ? 'وضع الأطفال' : 'أنا كبير';
  map.innerHTML = '';
  const groups = (typeof NUM_GROUPS !== 'undefined' && NUM_GROUPS.length) ? NUM_GROUPS : [{ key: null, title: '' }];
  groups.forEach(g => {
    const items = NUM_LADDER.map((lv, idx) => ({ lv, idx })).filter(o => !g.key || (o.lv.group || 'count') === g.key);
    if (!items.length) return;
    if (g.title) {
      const h = document.createElement('h3');
      h.className = 'num-group-head';
      h.textContent = g.title;
      map.appendChild(h);
    }
    const wrap = document.createElement('div');
    wrap.className = 'num-group';
    items.forEach(o => wrap.appendChild(numLevelCard(o.lv, o.idx)));
    map.appendChild(wrap);
  });
}

/* ---------- توليد الأسئلة ---------- */
/* خط الأعداد: شرطة لكل عدد، وتحت كل شرطة حاجة يتعدّها الطفل (تفاحة/نجمة)
   ورقمها الصغير تحتها، والدبوس فوق شرطة واحدة، وسهم في الآخر يوضح اتجاه العدّ.
   الاتجاه ltr عشان العدّ يبدأ من ١ على الشمال، زي خط الأعداد في الرياضيات. */
function numLineHTML(line) {
  const art = line.art || 'obj-apple';
  const cells = Array.from({ length: line.max }, (_, i) => {
    const n = i + 1, marked = n === line.at;
    return `<span class="num-line-cell${marked ? ' is-marked' : ''}" data-n="${n}">`
      + `<span class="num-line-pin" aria-hidden="true">${marked ? '<span class="num-line-pin-head"></span><span class="num-line-pin-tail"></span>' : ''}</span>`
      + `<span class="num-line-tick"></span>`
      + `<img class="num-line-art" src="assets/art/${art}.webp" alt="" aria-hidden="true" width="30" height="30" loading="eager" decoding="async">`
      + `<span class="num-line-num">${ar(n)}</span>`
      + `</span>`;
  }).join('');
  return `<div class="num-line" dir="ltr" role="button" tabindex="0" aria-label="خَطُّ الْأَعْدَاد: المس الخط وهو يعدّ لك">`
    + `<div class="num-line-base"></div><span class="num-line-arrow" aria-hidden="true"></span>${cells}</div>`;
}
/* العدّ بالصوت على الخط: ١، ٢، ٣ … لحد الدبوس. كل علامة بتنوّر وهي بتتقال.
   المقاطع من بنك الأرقام الموجود (n1..n20) — مفيش أي صوت مخترع هنا. */
function numCountAlong(el, at) {
  if (el.dataset.counting === '1') return;   // العدّ شغّال: مش بنبدأ عدّ تاني فوقه
  el.dataset.counting = '1';
  const cells = Array.prototype.slice.call(el.querySelectorAll('.num-line-cell'));
  cells.forEach(c => c.classList.remove('is-counted', 'is-counting'));
  const eng = audioEngine();
  let k = 0;
  const step = () => {
    if (k >= at) {
      el.dataset.counting = '';
      setTimeout(() => cells.forEach(c => c.classList.remove('is-counted', 'is-counting')), 1400);
      return;
    }
    const cell = cells[k];
    k++;
    if (cell) cell.classList.add('is-counting');
    const next = () => {
      if (cell) { cell.classList.remove('is-counting'); cell.classList.add('is-counted'); }
      setTimeout(step, 80);
    };
    if (eng && eng.playBankClip) eng.playBankClip('t', 'n' + k, next);
    else if (eng && eng.numSay) eng.numSay(['n' + k], next);
    else setTimeout(next, 420);   // مفيش صوت؟ العدّ يفضل يمشي بالصورة
  };
  step();
}
function bindNumLine(el, at) {
  if (!el || !at) return;
  const go = (e) => { if (e) e.preventDefault(); numCountAlong(el, at); };
  el.addEventListener('click', go);
  el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') go(e); });
}

function numRnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
function numShuffle(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function numOptions(answer, spread, lo) {
  const set = new Set([answer]);
  let guard = 0;
  while (set.size < 4 && guard++ < 120) {
    const v = answer + numRnd(-spread, spread);
    if (v >= Math.max(0, lo) && v !== answer) set.add(v);
  }
  while (set.size < 4) set.add(answer + set.size * 3 + 1);
  return numShuffle([...set]);
}
/* اختيارات جوّه مدى مقفول [lo, hi] — بتتخدم في كل مولّدات الأسئلة
   عشان مفيش اختيار يطلع برّه المدى اللي الطفل بيتعلمه. */
function numOptionsWithin(answer, spread, lo, hi) {
  const set = new Set([answer]);
  let guard = 0;
  while (set.size < 4 && guard++ < 200) {
    const v = answer + numRnd(-spread, spread);
    if (v >= lo && v <= hi && v !== answer) set.add(v);
  }
  for (let v = lo; v <= hi && set.size < 4; v++) if (!set.has(v)) set.add(v);
  return numShuffle([...set]);
}
/* اختيارات جوّه مدى مقفول (من lo لـhi) — عشان كل اختيار يبقى على الخط */
function numOptionsIn(answer, count, lo, hi) {
  const set = new Set([answer]);
  const pool = [];
  for (let v = lo; v <= hi; v++) if (v !== answer) pool.push(v);
  const pick = numShuffle(pool);
  const want = Math.min(count + 1, hi - lo + 1);
  while (set.size < want && pick.length) set.add(pick.shift());
  return numShuffle([...set]);
}
/* ---------- صور حقيقية بدل الرموز في مستويات العدّ ---------- */
const NUM_ART = {
  '\u{1F34E}': 'obj-apple', '\u{1F34F}': 'obj-greenapple', '\u{1F34A}': 'obj-orange',
  '\u{1F41F}': 'obj-fish', '\u{2B50}': 'obj-star', '\u{1F338}': 'obj-flower',
  '\u{1F98B}': 'obj-butterfly', '\u{1F697}': 'obj-car', '\u{1F424}': 'obj-chick',
  '\u{1F423}': 'obj-egg', '\u{1F95A}': 'obj-egg', '\u{26BD}': 'obj-ball',
  '\u{1F36A}': 'obj-cookie', '\u{1F388}': 'obj-balloon'
};
function numArt(emoji) {
  const f = NUM_ART[emoji];
  if (!f) return `<span>${emoji}</span>`;
  return `<img class="num-obj" src="assets/art/${f}.webp" alt="" width="52" height="52" aria-hidden="true" loading="eager" decoding="async">`;
}
function numItems(n, emoji, cls) {
  const one = numIsAdult() ? '<span class="num-counter">●</span>' : numArt(emoji);
  /* عنصر واحد أو عنصرين في مسرح واسع بيبانوا صغيرين — بنكبّرهم لما العدد قليل */
  const few = cls ? '' : (n === 1 ? ' is-one' : (n <= 3 ? ' is-few' : ''));   // groups keep one size
  return `<div class="num-items${cls ? ' ' + cls : ''}${few}">${Array.from({ length: n }, () => one).join('')}</div>`;
}
/* مجموعتان واضحتان للجمع: ٢ تفاح + ٣ تفاح، مش خمسة مع بعض */
function numAddPicture(a, b, emoji) {
  return `<div class="num-add-pic">${numItems(a, emoji, 'is-group')}<span class="num-op">+</span>${numItems(b, emoji, 'is-group')}</div>`;
}
/* الطرح: العناصر المطروحة مشطوبة وواضحة */
function numSubPicture(a, b, emoji) {
  const one = () => numIsAdult() ? '<span class="num-counter">●</span>' : numArt(emoji);
  const kept = Array.from({ length: a - b }, () => one()).join('');
  const gone = Array.from({ length: b }, () => `<span class="is-gone">${numIsAdult() ? '●' : numArt(emoji)}</span>`).join('');
  return `<div class="num-items is-group">${kept}${gone}</div><div class="num-sub-note">المَشْطُوبُ هُوَ الَّذِي طَرَحْنَاه</div>`;
}

function makeNumQuestion(lv) {
  const type = lv.types[numRnd(0, lv.types.length - 1)];
  const [lo, hi] = lv.range;
  const em = lv.emojis[numRnd(0, lv.emojis.length - 1)];

  if (type === 'count') {
    const n = numRnd(lo, Math.min(hi, 10));
    return { type, ask: 'كَمْ عَدَدُ هَذِهِ؟', body: numItems(n, em), answer: n, options: numOptionsWithin(n, 2, 1, Math.min(hi, 10)) };
  }
  if (type === 'compare') {
    const equalChance = Math.random() < 0.25;
    const a = numRnd(lo, hi);
    const b = equalChance ? a : (() => { let v = a; while (v === a) v = numRnd(lo, hi); return v; })();
    const fewer = Math.random() < 0.5;
    return { type, ask: fewer ? 'أَيُّهُمَا أَقَلّ؟' : 'أَيُّهُمَا أَكْثَر؟', groups: [a, b], emoji: em, fewer,
             answer: a === b ? 'equal' : (fewer ? Math.min(a, b) : Math.max(a, b)), equal: a === b };
  }
  if (type === 'compareNum') {
    const equalChance = Math.random() < 0.25;
    const a = numRnd(lo, hi);
    const b = equalChance ? a : (() => { let v = a; while (v === a) v = numRnd(lo, hi); return v; })();
    return { type, ask: 'أَيُّ الرَّقَمَيْنِ أَكْبَر؟', nums: [a, b], answer: a === b ? 'equal' : Math.max(a, b), equal: a === b };
  }
  if (type === 'numline') {
    /* الخط على قد السؤال: ٥ علامات بالكتير (أولها ١)، والدبوس على واحدة في النص.
       الاختيارات كلها بتتولد من نفس مدى الخط، فمفيش اختيار برّه الخط. */
    const max = Math.min(5, Math.max(3, hi));
    const p = numRnd(2, max - 1);
    const art = numRnd(0, 1) ? 'obj-apple' : 'obj-star';
    return { type, ask: 'أَيُّ عَدَدٍ عِنْدَ الْعَلَامَة؟', line: { max, at: p, art }, answer: p, options: numOptionsIn(p, 3, 1, max) };
  }
  if (type === 'before') {
    /* نفس مدى خط الأعداد: «اللي بعد» و«اللي قبل» جوّه ١..max، فمفيش إجابة برّه المستوى */
    const n = numRnd(2, Math.max(2, Math.min(5, Math.max(3, hi)) - 1));
    const after = Math.random() < 0.5;
    return { type, ask: after ? `مَا الْعَدَدُ الَّذِي بَعْدَ ${ar(n)}؟` : `مَا الْعَدَدُ الَّذِي قَبْلَ ${ar(n)}؟`, answer: after ? n + 1 : n - 1, options: numOptionsWithin(after ? n + 1 : n - 1, 2, 1, Math.min(5, Math.max(3, hi))), spoken: n, after };
  }
  if (type === 'add') {
    /* cap = أكبر ناتج مسموح في المستوى (١٠ في «الجمع حتى ١٠»، ١٠٠ في «حتى ١٠٠»).
       من غيره المدى بيقف عند hi والناتج ممكن يعدّيه أو مايوصلوش. */
    const cap = lv.cap || hi * 2;
    /* a مختارة بحيث يفضل مكان لـ b جوّه مدى المستوى — مفيش «١٩٩ + ١» */
    const aMax = lv.cap ? Math.min(cap - 1, hi, cap - lo) : Math.max(lo, Math.floor(hi / 2));
    const a = numRnd(Math.max(1, lo), Math.max(1, aMax));
    const bMax = Math.min(cap - a, hi);
    const bMin = Math.min(Math.max(1, lo), Math.max(1, bMax));
    const b = numRnd(bMin, Math.max(bMin, bMax));
    const ans = a + b;
    return { type, ask: `${ar(a)} + ${ar(b)} = ؟`, body: ans <= 20 ? numAddPicture(a, b, em) : '', answer: ans, _a: a, _b: b, expr: [a, 'plus', b], total: ans, options: numOptionsWithin(ans, 3, 1, cap) };
  }
  if (type === 'sub') {
    const a = numRnd(Math.max(lo, 2), hi);
    const b = numRnd(1, Math.max(1, a - 1));
    const ans = a - b;
    return { type, ask: `${ar(a)} − ${ar(b)} = ؟`, body: a <= 20 ? numSubPicture(a, b, em) : '', answer: ans, _a: a, _b: b, expr: [a, 'minus', b], total: ans, options: numOptionsWithin(ans, 3, 0, hi) };
  }
  if (type === 'teen') {
    const ones = numRnd(1, 9);
    return { type, ask: 'كَمْ عَدَدُ الْمَكَعَّبَات؟', body: `<div class="num-blocks"><span class="num-ten"></span>${Array.from({ length: ones }, () => '<span class="num-one"></span>').join('')}</div>`, answer: 10 + ones, options: numOptionsWithin(10 + ones, 3, 11, 19) };
  }
  if (type === 'missing') {
    // المستوى ده مش طرح: لازم معامل مخفي والناتج ظاهر
    const total = numRnd(5, 10);
    const a = numRnd(1, total - 1);
    const b = total - a;
    if (Math.random() < 0.5) {
      // أ + ؟ = المجموع
      return { type, ask: `${ar(a)} + ؟ = ${ar(total)}`, answer: b, expr: [a, 'plus', '?'], total, options: numOptionsWithin(b, 2, 1, 10) };
    }
    // المجموع − ؟ = ب
    return { type, ask: `${ar(total)} − ؟ = ${ar(b)}`, answer: a, expr: [total, 'minus', '?'], total: b, options: numOptionsWithin(a, 2, 1, 10) };
  }
  if (type === 'tens') {
    const tens = numRnd(1, 9), ones = numRnd(0, 9);
    return { type, ask: 'كَمْ عَدَدُ هَذِهِ الْمَكَعَّبَات؟', body: `<div class="num-blocks">${Array.from({ length: tens }, () => '<span class="num-ten"><b>١٠</b></span>').join('')}${Array.from({ length: ones }, () => '<span class="num-one"></span>').join('')}</div><div class="num-sub-note">كُلُّ عَمُودٍ = عَشَرَة</div>`, answer: tens * 10 + ones, options: numOptionsWithin(tens * 10 + ones, 11, 10, 99) };
  }
  if (type === 'mul') {
    const a = numRnd(2, lv.range[1]), b = numRnd(2, 5);
    return { type, ask: `${ar(a)} × ${ar(b)} = ؟`, body: `<div class="num-groups">${Array.from({ length: a }, () => `<div class="num-row">${Array.from({ length: b }, () => '<span class="num-dot"></span>').join('')}</div>`).join('')}</div>`, answer: a * b, expr: [a, 'times', b], total: a * b, options: numOptionsWithin(a * b, 4, 1, hi * 5) };
  }
  if (type === 'word') {
    // المسألة لازم تكون دقيقة: في القسمة بنختار المقسوم عليه والناتج والمقسوم = حاصل ضربهما،
    // وفي الطرح لازم المطروح أصغر، وإلا منعرضش المسألة أصلاً
    let p = null, ans = 0;
    for (let tries = 0; tries < 30; tries++) {
      const cand = Object.assign({}, NUM_WORD_PROBLEMS[numRnd(0, NUM_WORD_PROBLEMS.length - 1)]);
      if (cand.op === '/') {
        cand.b = numRnd(2, 9);
        ans = numRnd(2, 9);
        cand.a = cand.b * ans;
        cand.text = (cand.tpl || '').replace('{a}', ar(cand.a)).replace('{b}', ar(cand.b));
        if (!cand.text || cand.a % cand.b !== 0) continue;
      } else if (cand.op === '-') {
        if (!(cand.a > cand.b)) continue;
        ans = cand.a - cand.b;
      } else if (cand.op === '*') {
        ans = cand.a * cand.b;
      } else {
        ans = cand.a + cand.b;
      }
      p = cand;
      break;
    }
    if (!p) return { type, ask: '\u0627\u0650\u0642\u0652\u0631\u064e\u0623\u0650 \u0627\u0644\u0652\u0645\u064e\u0633\u0652\u0623\u064e\u0644\u064e\u0629', body: '', answer: 0, options: numOptions(0, 3, 0) };
    return { type, ask: '\u0627\u0650\u0642\u0652\u0631\u064e\u0623\u0650 \u0627\u0644\u0652\u0645\u064e\u0633\u0652\u0623\u064e\u0644\u064e\u0629', body: `<div class="num-word">${p.text}</div>`, answer: ans, _p: p, options: numOptions(ans, Math.max(3, Math.round(ans * 0.2)), 0) };
  }
  if (type === 'ops') {
    const a = numRnd(2, 9), b = numRnd(2, 9), c = numRnd(2, 6);
    const ans = a + b * c;
    return { type, ask: `${ar(a)} + ${ar(b)} × ${ar(c)} = ؟`, body: '<div class="num-hint">الضَّرْبُ قَبْلَ الْجَمْع</div>', answer: ans, expr: [a, 'plus', b, 'times', c], total: ans, options: numOptionsWithin(ans, 6, 1, 63) };
  }
  // div
  const b = numRnd(2, 9);
  const ans = numRnd(2, 12);
  return { type: 'div', ask: `${ar(b * ans)} ÷ ${ar(b)} = ؟`, answer: ans, _a: b * ans, _b: b, expr: [b * ans, 'div', b], total: ans, options: numOptionsWithin(ans, 3, 1, 12) };
}

/* ---------- المسرح ---------- */
/* زر «اسمع تاني» — الطفل اللي مايقراش يسمع السؤال براحته */
function hearNumQuestion() {
  if (!numSession || !numSession.q) return;
  try { AudioEngine.play('pop'); } catch (_) {}
  numSay(numQuestionSpeech(numSession.q, null));
}
function bindNumHear(root) {
  const btn = (root || document).querySelector('#num-hear');
  if (!btn || btn.dataset.bound) return;
  btn.dataset.bound = '1';
  btn.addEventListener('click', hearNumQuestion);
}
function buildNumStageShell() {
  const stage = document.getElementById('num-stage');
  if (!stage) return;
  stage.innerHTML = `
    <div class="num-stage-head">
      <button type="button" class="num-btn" id="num-exit">→ المستويات</button>
      <span id="num-progress" class="num-progress"></span>
      <button type="button" class="num-btn" id="num-hear">🔊 اسمع تاني</button>
    </div>
    <h3 id="num-q-title" class="num-q-title"></h3>
    <div id="num-q-body" class="num-q-body"></div>
    <div id="num-feedback" class="num-feedback" role="status" aria-live="polite"></div>
    <div id="num-options" class="num-options"></div>`;
  stage.querySelector('#num-exit').addEventListener('click', () => renderNumbersScreen());
  bindNumHear(stage);
}

function startNumLevel(idx) {
  const lv = NUM_LADDER[idx];
  if (!lv) return;
  if (!numLevelUnlocked(idx)) return;   // مفيش دخول لمستوى لسه مقفول
  numSession = { idx, lv, round: 0, right: 0 };
  const stage = document.getElementById('num-stage');
  if (!stage) return;
  numShowPane(false);
  buildNumStageShell();          // دايماً: الشاشة ممكن تكون اتغيّرت (شاشة إنهاء/تبويب تاني)
  nextNumRound();
}

function nextNumRound() {
  const s = numSession;
  if (!s) return;
  if (s.round >= s.lv.rounds) return finishNumLevel();
  s.round++;
  if (!document.getElementById('num-q-title')) buildNumStageShell();
  const q = makeNumQuestion(s.lv);
  s.q = q;
  if (s.lv.example && s.round === 1) q.body = `<div class="num-example">${s.lv.example}</div>` + (q.body || '');
  const body = document.getElementById('num-q-body');
  const opts = document.getElementById('num-options');
  const title = document.getElementById('num-q-title');
  title.textContent = q.ask;
  title.classList.toggle('is-small', q.type === 'word');
  title.classList.toggle('is-eq', ['add', 'sub', 'mul', 'div', 'ops', 'missing'].indexOf(q.type) >= 0);
  document.getElementById('num-progress').textContent = `${numCopy().progress} ${ar(s.round)} / ${ar(s.lv.rounds)}`;
  document.getElementById('num-feedback').textContent = '';
  opts.innerHTML = '';
  body.innerHTML = q.body || '';
  numSay(numQuestionSpeech(q, s));

  if (q.type === 'compare' || q.type === 'compareNum') {
    const isNum = q.type === 'compareNum';
    body.innerHTML = `<div class="num-compare">${q.groups || q.nums ? (q.groups || q.nums).map((g, i) => `
      <button type="button" class="num-group ${isNum ? 'is-numeral' : ''}" data-g="${i}">
        ${isNum ? `<span class="num-big-num">${ar(g)}</span>` : Array.from({ length: g }, () => numIsAdult() ? '<span class="num-counter">●</span>' : numArt(q.emoji)).join('')}
      </button>`).join('') : ''}</div>`;
    body.querySelectorAll('.num-group').forEach(el => el.addEventListener('click', () => {
      const val = (q.groups || q.nums)[+el.dataset.g];
      answerNum(q.equal ? false : val === q.answer, el, q, val);
    }));
    const eq = document.createElement('button');
    eq.type = 'button';
    eq.className = 'num-equal';
    eq.textContent = numCopy().equal;
    eq.addEventListener('click', () => answerNum(q.equal, eq, q, 'equal'));
    opts.appendChild(eq);
    opts.classList.add('is-single');
    return;
  }
  opts.classList.remove('is-single');
  if (q.type === 'numline') {
    body.innerHTML = numLineHTML(q.line);
    bindNumLine(body.querySelector('.num-line'), q.line.at);
  }
  q.options.forEach(v => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'num-opt';
    b.textContent = ar(v);
    b.addEventListener('click', () => answerNum(v === q.answer, b, q, v));
    opts.appendChild(b);
  });
}

/* محاولة واحدة لكل سؤال: الغلط بيتحسب غلط، والبنتقل بعدها */
function answerNum(ok, el, q, chosen) {
  const s = numSession;
  if (!s) return;
  const fb = document.getElementById('num-feedback');
  document.querySelectorAll('#num-options .num-opt, #num-options .num-equal, #num-q-body .num-group').forEach(b => { b.disabled = true; });
  if (ok) {
    s.right++;
    if (el) el.classList.add('is-ok');
    fb.textContent = numCopy().correct;
    fb.className = 'num-feedback is-ok';
    AudioEngine.play('chime');
  } else {
    if (el) el.classList.add('is-no');
    fb.textContent = numCopy().wrong;
    fb.className = 'num-feedback is-no';
    AudioEngine.play('pop');
    // نوريه الإجابة الصح
    document.querySelectorAll('#num-options .num-opt').forEach(b => {
      if (b.textContent === ar(q.answer)) b.classList.add('is-answer');
    });
  }
  const mine = s;
  // الصدى بيكرر الإجابة الصح بس — مينفعش يردد الرقم الغلط اللي الطفل داس عليه
  const said = [];
  if (ok && chosen === 'equal') said.push(numPhrase('equal'));
  if (ok && typeof q.answer === 'number') said.push(...numClipIds(q.answer));
  said.push(numPhrase(ok ? 'ok' : 'no'));
  if (!ok && typeof q.answer === 'number') said.push(...numClipIds(q.answer));
  const advance = (delay) => setTimeout(() => { if (numSession === mine) nextNumRound(); }, delay);
  if (numSayHasBank()) numSay(said, () => advance(280));
  else advance(ok ? 700 : 1300);
}

function finishNumLevel() {
  const s = numSession;
  const lv = s.lv;
  const score = s.lv.rounds ? s.right / s.lv.rounds : 0;
  const minScore = lv.minScore || 0.8;
  const passed = score >= minScore;
  if (passed) { numProgress.done[lv.id] = true; numSave(); }
  AudioEngine.play(passed ? 'fanfare' : 'pop');
  numSay([numPhrase(passed ? 'done' : 'retry')]);
  const stage = document.getElementById('num-stage');
  stage.innerHTML = `
    <div class="num-done">
      <div class="num-done-emoji">${passed ? (numIsAdult() ? '✅' : '🌟') : '🔁'}</div>
      <h3>${passed ? numCopy().done : numCopy().retry}</h3>
      <p>${lv.title} — ${ar(s.right)} / ${ar(lv.rounds)}</p>
      <div class="num-done-actions">
        <button type="button" class="num-btn" id="num-back-map">كل المستويات</button>
        <button type="button" class="num-btn num-btn-primary" id="num-again">مرة تانية</button>
      </div>
    </div>`;
  document.getElementById('num-back-map').addEventListener('click', () => { buildNumStageShell(); renderNumbersScreen(); });
  document.getElementById('num-again').addEventListener('click', () => { buildNumStageShell(); startNumLevel(s.idx); });
  numSession = null;
  /* نجمة واحدة لكل مستوى أرقام — إعادة نفس المستوى مش بتدي نجمة تانية */
  if (passed && !numIsAdult()) { try { awardStar(null, null, '', { quiet: true, key: 'num:level:' + lv.id }); } catch (_) {} }
}

/* ---------- وضع العرض ---------- */
function toggleNumSkin() {
  const next = numIsAdult() ? 'child' : 'adult';
  if (window.HUIMode) window.HUIMode.set(next);   // المفتاح الوحيد للتطبيق
  AudioEngine.play('pop');
  buildNumStageShell();
  renderNumbersScreen();
  showToast(next === 'adult' ? 'وضع الكبار: كل المستويات مفتوحة، وبدون كلام أطفال' : 'وضع الأطفال', next === 'adult' ? '🧮' : '🧒');
}

/* ربط الأزرار */
(function () {
  const tile = document.getElementById('nav-numbers');
  if (tile) tile.addEventListener('click', () => { try { AudioEngine.play('pop'); } catch (_) {} showScreen('numbers'); });
  const skin = document.getElementById('num-skin-btn');
  if (skin) skin.addEventListener('click', toggleNumSkin);
})();
