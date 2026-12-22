/* ============================================================
   قسم الأرقام والحساب
   الملف: js/screens/numbers.js
   المحتوى والمستويات في data/numbers.js — هنا المنطق فقط.
   ============================================================ */
'use strict';

const NUM_KEY = 'maghamra_numbers_v1';
let numProgress = { done: {}, skin: 'child' };
try {
  const saved = JSON.parse(localStorage.getItem(NUM_KEY) || 'null');
  if (saved && typeof saved === 'object') {
    numProgress.done = saved.done && typeof saved.done === 'object' ? saved.done : {};
    numProgress.skin = saved.skin === 'adult' ? 'adult' : 'child';
  }
} catch (_) {}
function numSave() { try { localStorage.setItem(NUM_KEY, JSON.stringify(numProgress)); } catch (_) {} }
function numIsAdult() {
  try {
    if (window.HUIMode) return window.HUIMode.get() === 'adult';
  } catch (_) {}
  return numProgress.skin === 'adult';
}
function numCopy() { return NUM_COPY[numIsAdult() ? 'adult' : 'child']; }
function numLevelUnlocked(idx) {
  if (numIsAdult()) return true;                 // الكبير مش هيعدّ من الأول
  if (idx === 0) return true;
  return !!numProgress.done[NUM_LADDER[idx - 1].id];
}

/* أرقام عربية-هندية */
const AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
function ar(n) { return String(n).split('').map(c => AR_DIGITS[+c] ?? c).join(''); }
function numMark() { return numIsAdult() ? '<span class="num-counter">●</span>' : ''; }

let numSession = null;

/* ---------- خريطة المستويات ---------- */
function renderNumbersScreen() {
  const map = document.getElementById('num-map');
  const stage = document.getElementById('num-stage');
  if (!map) return;
  if (stage) stage.classList.add('hidden');
  map.classList.remove('hidden');
  const skinBtn = document.getElementById('num-skin-btn');
  if (skinBtn) skinBtn.textContent = numIsAdult() ? 'وضع الأطفال' : 'أنا كبير';
  map.innerHTML = '';
  NUM_LADDER.forEach((lv, idx) => {
    const unlocked = numLevelUnlocked(idx);
    const done = !!numProgress.done[lv.id];
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'num-level' + (done ? ' is-done' : '') + (unlocked ? '' : ' is-locked');
    b.innerHTML = `
      <span class="num-level-idx">${done ? '✓' : ar(idx + 1)}</span>
      <span class="num-level-body">
        <span class="num-level-title">${lv.title}</span>
        <span class="num-level-goal">${numIsAdult() ? lv.adultHint : lv.goal}</span>
      </span>
      <span class="num-level-go">${unlocked ? '›' : '🔒'}</span>`;
    b.addEventListener('click', () => {
      if (!unlocked) { showToast(numCopy().locked, '🔒'); return; }
      AudioEngine.play('pop');
      startNumLevel(idx);
    });
    map.appendChild(b);
  });
}

/* ---------- توليد الأسئلة ---------- */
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
function numItems(n, emoji) {
  if (numIsAdult()) return `<div class="num-items">${Array.from({ length: n }, () => '<span class="num-counter">●</span>').join('')}</div>`;
  return `<div class="num-items">${Array.from({ length: n }, () => `<span>${emoji}</span>`).join('')}</div>`;
}

function makeNumQuestion(lv) {
  const type = lv.types[numRnd(0, lv.types.length - 1)];
  const [lo, hi] = lv.range;
  const em = lv.emojis[numRnd(0, lv.emojis.length - 1)];

  if (type === 'count') {
    const n = numRnd(lo, Math.min(hi, 10));
    return { type, ask: 'كَمْ عَدَدُ هَؤُلَاءِ؟', body: numItems(n, em), answer: n, options: numOptions(n, 2, 1) };
  }
  if (type === 'compare') {
    const equalChance = Math.random() < 0.25;
    const a = numRnd(lo, hi);
    const b = equalChance ? a : (() => { let v = a; while (v === a) v = numRnd(lo, hi); return v; })();
    return { type, ask: 'أَيُّهُمَا أَكْثَر؟', groups: [a, b], emoji: em, answer: a === b ? 'equal' : Math.max(a, b), equal: a === b };
  }
  if (type === 'compareNum') {
    const equalChance = Math.random() < 0.25;
    const a = numRnd(lo, hi);
    const b = equalChance ? a : (() => { let v = a; while (v === a) v = numRnd(lo, hi); return v; })();
    return { type, ask: 'أَيُّ الرَّقَمَيْنِ أَكْبَر؟', nums: [a, b], answer: a === b ? 'equal' : Math.max(a, b), equal: a === b };
  }
  if (type === 'numline') {
    const max = 10, p = numRnd(2, max - 1);
    return { type, ask: 'أَيُّ عَدَدٍ عِنْدَ الْعَلَامَة؟', line: { max, at: p }, answer: p, options: numOptions(p, 2, 1) };
  }
  if (type === 'before') {
    const n = numRnd(2, 10);
    const after = Math.random() < 0.5;
    return { type, ask: after ? `مَا الْعَدَدُ الَّذِي بَعْدَ ${ar(n)}؟` : `مَا الْعَدَدُ الَّذِي قَبْلَ ${ar(n)}؟`, answer: after ? n + 1 : n - 1, options: numOptions(after ? n + 1 : n - 1, 2, 0) };
  }
  if (type === 'add') {
    const a = numRnd(lo, Math.max(lo, Math.floor(hi / 2)));
    const b = numRnd(lo, Math.max(lo, Math.min(hi - a, hi)));
    const ans = a + b;
    return { type, ask: `${ar(a)} + ${ar(b)} = ؟`, body: ans <= 20 ? numItems(a, em) + numItems(b, em) : '', answer: ans, options: numOptions(ans, 3, 1) };
  }
  if (type === 'sub') {
    const a = numRnd(Math.max(lo, 2), hi);
    const b = numRnd(1, Math.max(1, a - 1));
    const ans = a - b;
    return { type, ask: `${ar(a)} − ${ar(b)} = ؟`, body: a <= 20 ? numItems(a, em) : '', answer: ans, options: numOptions(ans, 3, 0) };
  }
  if (type === 'teen') {
    const ones = numRnd(1, 9);
    return { type, ask: 'كَمْ عَدَدُ الْمَكَعَّبَات؟', body: `<div class="num-blocks"><span class="num-ten"></span>${Array.from({ length: ones }, () => '<span class="num-one"></span>').join('')}</div>`, answer: 10 + ones, options: numOptions(10 + ones, 3, 1) };
  }
  if (type === 'missing') {
    const total = numRnd(5, 10);
    const a = numRnd(1, total - 1);
    const minus = Math.random() < 0.5;
    if (minus) {
      const ans = total - a;
      return { type, ask: `${ar(total)} − ${ar(a)} = ؟`, answer: ans, options: numOptions(ans, 2, 0) };
    }
    const ans = total - a;
    return { type, ask: `${ar(a)} + ؟ = ${ar(total)}`, answer: ans, options: numOptions(ans, 2, 1) };
  }
  if (type === 'tens') {
    const tens = numRnd(1, 9), ones = numRnd(0, 9);
    return { type, ask: 'كَمْ عَدَدُ هَذِهِ الْمَكَعَّبَات؟', body: `<div class="num-blocks">${Array.from({ length: tens }, () => '<span class="num-ten"></span>').join('')}${Array.from({ length: ones }, () => '<span class="num-one"></span>').join('')}</div>`, answer: tens * 10 + ones, options: numOptions(tens * 10 + ones, 11, 1) };
  }
  if (type === 'mul') {
    const a = numRnd(2, lv.range[1]), b = numRnd(2, 5);
    return { type, ask: `${ar(a)} × ${ar(b)} = ؟`, body: `<div class="num-groups">${Array.from({ length: a }, () => `<div class="num-row">${Array.from({ length: b }, () => '<span class="num-dot"></span>').join('')}</div>`).join('')}</div>`, answer: a * b, options: numOptions(a * b, 4, 1) };
  }
  if (type === 'word') {
    const p = NUM_WORD_PROBLEMS[numRnd(0, NUM_WORD_PROBLEMS.length - 1)];
    let ans = 0;
    if (p.op === '+') ans = p.a + p.b;
    else if (p.op === '-') ans = p.a - p.b;
    else if (p.op === '*') ans = p.a * p.b;
    else ans = Math.round(p.a / p.b);
    return { type, ask: 'اِقْرَأِ الْمَسْأَلَة', body: `<div class="num-word">${p.text}</div>`, answer: ans, options: numOptions(ans, Math.max(3, Math.round(ans * 0.2)), 0) };
  }
  if (type === 'ops') {
    const a = numRnd(2, 9), b = numRnd(2, 9), c = numRnd(2, 6);
    const ans = a + b * c;
    return { type, ask: `${ar(a)} + ${ar(b)} × ${ar(c)} = ؟`, body: '<div class="num-hint">الضَّرْبُ قَبْلَ الْجَمْع</div>', answer: ans, options: numOptions(ans, 6, 1) };
  }
  // div
  const b = numRnd(2, 9);
  const ans = numRnd(2, 12);
  return { type: 'div', ask: `${ar(b * ans)} ÷ ${ar(b)} = ؟`, answer: ans, options: numOptions(ans, 3, 1) };
}

/* ---------- المسرح ---------- */
function buildNumStageShell() {
  const stage = document.getElementById('num-stage');
  if (!stage) return;
  stage.innerHTML = `
    <div class="num-stage-head">
      <button type="button" class="num-btn" id="num-exit">→ المستويات</button>
      <span id="num-progress" class="num-progress"></span>
    </div>
    <h3 id="num-q-title" class="num-q-title"></h3>
    <div id="num-q-body" class="num-q-body"></div>
    <div id="num-feedback" class="num-feedback" role="status" aria-live="polite"></div>
    <div id="num-options" class="num-options"></div>`;
  stage.querySelector('#num-exit').addEventListener('click', () => renderNumbersScreen());
}

function startNumLevel(idx) {
  const lv = NUM_LADDER[idx];
  numSession = { idx, lv, round: 0, right: 0 };
  document.getElementById('num-map').classList.add('hidden');
  const stage = document.getElementById('num-stage');
  stage.classList.remove('hidden');
  if (!document.getElementById('num-progress')) buildNumStageShell();   // لو الشاشة اتغيّرت
  nextNumRound();
}

function nextNumRound() {
  const s = numSession;
  if (!s) return;
  if (s.round >= s.lv.rounds) return finishNumLevel();
  s.round++;
  const q = makeNumQuestion(s.lv);
  s.q = q;
  const body = document.getElementById('num-q-body');
  const opts = document.getElementById('num-options');
  const title = document.getElementById('num-q-title');
  title.textContent = q.ask;
  title.classList.toggle('is-small', q.type === 'word');
  document.getElementById('num-progress').textContent = `${numCopy().progress} ${ar(s.round)} / ${ar(s.lv.rounds)}`;
  document.getElementById('num-feedback').textContent = '';
  opts.innerHTML = '';
  body.innerHTML = q.body || '';

  if (q.type === 'compare' || q.type === 'compareNum') {
    const isNum = q.type === 'compareNum';
    body.innerHTML = `<div class="num-compare">${q.groups || q.nums ? (q.groups || q.nums).map((g, i) => `
      <button type="button" class="num-group ${isNum ? 'is-numeral' : ''}" data-g="${i}">
        ${isNum ? `<span class="num-big-num">${ar(g)}</span>` : Array.from({ length: g }, () => numIsAdult() ? '<span class="num-counter">●</span>' : `<span>${q.emoji}</span>`).join('')}
      </button>`).join('') : ''}</div>`;
    body.querySelectorAll('.num-group').forEach(el => el.addEventListener('click', () => {
      const val = (q.groups || q.nums)[+el.dataset.g];
      answerNum(q.equal ? false : val === q.answer, el, q);
    }));
    const eq = document.createElement('button');
    eq.type = 'button';
    eq.className = 'num-equal';
    eq.textContent = numCopy().equal;
    eq.addEventListener('click', () => answerNum(q.equal, eq, q));
    opts.appendChild(eq);
    opts.classList.add('is-single');
    return;
  }
  opts.classList.remove('is-single');
  if (q.type === 'numline') {
    body.innerHTML = `<div class="num-line">${Array.from({ length: q.line.max }, (_, i) => `<span class="num-line-cell ${i + 1 === q.line.at ? 'is-marked' : ''}">${i + 1 === q.line.at ? '📍' : ''}</span>`).join('')}<div class="num-line-base"></div></div>`;
  }
  q.options.forEach(v => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'num-opt';
    b.textContent = ar(v);
    b.addEventListener('click', () => answerNum(v === q.answer, b, q));
    opts.appendChild(b);
  });
}

/* محاولة واحدة لكل سؤال: الغلط بيتحسب غلط، والبنتقل بعدها */
function answerNum(ok, el, q) {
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
  setTimeout(() => { if (numSession === mine) nextNumRound(); }, ok ? 700 : 1300);
}

function finishNumLevel() {
  const s = numSession;
  const lv = s.lv;
  const score = s.lv.rounds ? s.right / s.lv.rounds : 0;
  const minScore = lv.minScore || 0.8;
  const passed = score >= minScore;
  if (passed) { numProgress.done[lv.id] = true; numSave(); }
  AudioEngine.play(passed ? 'fanfare' : 'pop');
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
  if (passed && !numIsAdult()) { try { awardStar(null, null, 'أَحْسَنْتَ فِي الْأَرْقَام! +1 ⭐'); } catch (_) {} }
}

/* ---------- وضع العرض ---------- */
function toggleNumSkin() {
  const next = numIsAdult() ? 'child' : 'adult';
  if (window.HUIMode) window.HUIMode.set(next);
  numProgress.skin = next;
  numSave();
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
