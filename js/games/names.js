/* ============================================================
   الأسماء والشكل: مكان واحد يقرأ منه كل الألعاب
   الملف: js/games/names.js
   ------------------------------------------------------------
   • Learners: قائمة الأسماء + الاسم المختار (محفوظة في المتصفح).
   • Look:     شكل طفولي أو شكل هادئ للكبار.
   • AdultRecords: أفضل نتيجة لكل لعبة لكل اسم.
   الأسماء الافتراضية في data/names.js
   ============================================================ */
'use strict';

/* ---------------- الأسماء ---------------- */
const NAMES_KEY = 'maghamra_learners_v1';

const Learners = (() => {
  let store = { names: [], active: '' };

  const clean = (n) => String(n || '').replace(/\s+/g, ' ').trim().slice(0, 24);

  function load() {
    let parsed = null;
    try { parsed = JSON.parse(localStorage.getItem(NAMES_KEY) || 'null'); } catch (_) {}
    if (parsed && Array.isArray(parsed.names)) {
      store.names = parsed.names
        .map(x => ({ name: clean(x && x.name), g: (x && x.g) === 'f' ? 'f' : 'm' }))
        .filter(x => x.name);
      store.active = clean(parsed.active);
    } else if (typeof NAMES_SEED !== 'undefined' && NAMES_SEED && Array.isArray(NAMES_SEED.names)) {
      store.names = NAMES_SEED.names
        .map(x => ({ name: clean(x && x.name), g: (x && x.g) === 'f' ? 'f' : 'm' }))
        .filter(x => x.name);
      store.active = clean(NAMES_SEED.active);
    }
    if (store.active && !store.names.some(x => x.name === store.active)) store.active = '';
  }

  function save() {
    try { localStorage.setItem(NAMES_KEY, JSON.stringify(store)); } catch (_) {}
  }

  function list() { return store.names.map(x => ({ ...x })); }
  function active() { return store.active || ''; }
  function has() { return !!store.active; }

  function entry(name) {
    const n = clean(name);
    return store.names.find(x => x.name === n) || null;
  }

  function add(name, g) {
    const n = clean(name);
    if (!n) return { ok: false, reason: 'empty' };
    if (entry(n)) return { ok: false, reason: 'exists' };
    if (store.names.length >= 24) return { ok: false, reason: 'full' };
    store.names.push({ name: n, g: g === 'f' ? 'f' : 'm' });
    if (!store.active) store.active = n;
    save();
    return { ok: true, name: n };
  }

  function remove(name) {
    const n = clean(name);
    store.names = store.names.filter(x => x.name !== n);
    if (store.active === n) store.active = store.names.length ? store.names[0].name : '';
    save();
  }

  function setActive(name) {
    const n = clean(name);
    store.active = entry(n) ? n : '';
    save();
  }

  function gender() {
    const e = entry(store.active);
    return e ? e.g : 'm';
  }

  /* يستبدل {اسم} بالاسم المختار. لو مفيش اسم يرجع النص زي ما هو. */
  function fill(text) {
    const t = String(text || '');
    if (!store.active) return t;
    return t.split('{اسم}').join(store.active);
  }

  /* يختار النسخة المذكرة أو المؤنثة حسب نوع الاسم */
  function pick(item) {
    if (!item) return '';
    const useF = store.active && gender() === 'f';
    const raw = useF ? (item.f || item.m) : (item.m || item.f);
    return fill(raw);
  }

  load();
  return { list, active, has, add, remove, setActive, gender, fill, pick, reload: load };
})();

/* ---------------- الشكل: طفولي / كبار ----------------
   مفتاح واحد للتطبيق كله: HUIMode في js/app-shell.js.
   المفتاح هنا مجرد واجهة عليه، فمفيش مفتاحين ولا تخزينين. */
const LOOK_KEY = 'maghamra_ui_mode';

const Look = (() => {
  function get() { return (window.HUIMode ? window.HUIMode.get() : 'child'); }
  function set(v) {
    if (window.HUIMode) { window.HUIMode.set(v === 'adult' ? 'adult' : 'child'); return; }
    const root = document.documentElement;
    if (root) root.setAttribute('data-look', v);
    if (document.body) document.body.classList.toggle('look-adult', v === 'adult');
  }
  function isAdult() { return get() === 'adult'; }
  function toggle() { set(isAdult() ? 'child' : 'adult'); }
  function apply() { set(get()); }
  return { get, set, toggle, isAdult, apply };
})();

/* ---------------- أفضل نتيجة لكل لعبة لكل اسم ---------------- */
const ADULT_REC_KEY = 'maghamra_adult_records_v1';

const AdultRecords = (() => {
  let all = {};
  try { all = JSON.parse(localStorage.getItem(ADULT_REC_KEY) || '{}') || {}; } catch (_) { all = {}; }

  const learnerKey = () => Learners.active() || '_';
  const save = () => { try { localStorage.setItem(ADULT_REC_KEY, JSON.stringify(all)); } catch (_) {} };

  function bucket() {
    const k = learnerKey();
    if (!all[k] || typeof all[k] !== 'object') all[k] = {};
    return all[k];
  }

  function get(gameKey) {
    const b = bucket();
    return b[gameKey] || null;
  }

  /* mode: 'max' (أعلى أفضل) أو 'min' (أقل أفضل) */
  function put(gameKey, value, mode) {
    const b = bucket();
    const cur = b[gameKey] || { best: null, last: null, plays: 0 };
    cur.plays = (cur.plays || 0) + 1;
    cur.last = value;
    if (cur.best === null || cur.best === undefined) cur.best = value;
    else if (mode === 'min' ? value < cur.best : value > cur.best) cur.best = value;
    b[gameKey] = cur;
    save();
    return cur;
  }

  return { get, put, learnerKey };
})();

/* ---------------- شريحة الاسم في رأس شاشة اللعبة ---------------- */
(() => {
  const stage = document.getElementById('game-stage');
  if (!stage) return;
  const head = stage.querySelector('div');
  if (!head) return;

  function paint() {
    if (!head) return;
    let chip = document.getElementById('stage-learner-chip');
    const name = Learners.active();
    if (!name) { if (chip) chip.remove(); return; }
    if (!chip) {
      chip = document.createElement('span');
      chip.id = 'stage-learner-chip';
      const dots = document.getElementById('game-round-dots');
      if (dots && dots.parentNode === head) head.insertBefore(chip, dots);
      else head.appendChild(chip);
    }
    chip.textContent = (Look.isAdult() ? 'الْمُتَدَرِّب: ' : 'الْبَطَل: ') + name;
  }

  const observer = new MutationObserver(paint);
  observer.observe(stage, { attributes: true, attributeFilter: ['class'] });
  document.addEventListener('lookchange', paint);
  paint();
})();

/* ---------------- لوحة الأسماء (HTML + ربط) ---------------- */
const NamesUI = (() => {
  function chips() {
    const items = Learners.list();
    if (!items.length) {
      return '<p class="adult-empty">مفيش أسماء لسه. اكتب اسم فوق واضغط «إضافة».</p>';
    }
    return items.map(x => {
      const on = x.name === Learners.active();
      return '<span class="adult-name' + (on ? ' is-active' : '') + '">' +
        '<button type="button" class="adult-name__pick" data-pick="' + escapeAttr(x.name) + '">' +
        (on ? '✓ ' : '') + escapeAttr(x.name) + ' <small>(' + (x.g === 'f' ? 'بنت' : 'ولد') + ')</small>' +
        '</button>' +
        '<button type="button" class="adult-name__del" data-del="' + escapeAttr(x.name) + '" aria-label="حذف ' + escapeAttr(x.name) + '">✕</button>' +
        '</span>';
    }).join('');
  }

  function escapeAttr(s) {
    return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function html() {
    return '' +
      '<div class="adult-names" id="adult-names">' +
        '<p class="adult-names__hint">اكتب اسم الطفل أو اسم الطالب مرة واحدة، واختاره، وهيظهر في كل الألعاب وفي نتايجه. نوع الاسم بيفرّق في الجمل: «قرأ / قرأت».</p>' +
        '<div class="adult-names__row">' +
          '<input id="adult-name-input" class="adult-input" type="text" maxlength="24" placeholder="اسم المتعلم" autocomplete="off" />' +
          '<select id="adult-name-g" class="adult-select" aria-label="نوع الاسم">' +
            '<option value="m">ولد</option><option value="f">بنت</option>' +
          '</select>' +
          '<button type="button" class="adult-btn" id="adult-name-add">إضافة</button>' +
        '</div>' +
        '<div class="adult-list" id="adult-name-list">' + chips() + '</div>' +
      '</div>';
  }

  function wire(root, onChange) {
    if (!root) return;
    const input = root.querySelector('#adult-name-input');
    const gsel = root.querySelector('#adult-name-g');
    const addBtn = root.querySelector('#adult-name-add');
    const listBox = root.querySelector('#adult-name-list');

    const refresh = () => {
      if (listBox) listBox.innerHTML = chips();
      if (typeof onChange === 'function') onChange();
    };

    const doAdd = () => {
      if (!input) return;
      const res = Learners.add(input.value, gsel ? gsel.value : 'm');
      if (res.ok) {
        Learners.setActive(res.name);
        input.value = '';
        refresh();
      } else if (res.reason === 'exists') {
        Learners.setActive(String(input.value || '').trim());
        input.value = '';
        refresh();
      } else if (res.reason === 'full') {
        if (typeof showToast === 'function') showToast('الحد الأقصى ٢٤ اسماً', '👤');
      }
    };

    if (addBtn) addBtn.addEventListener('click', doAdd);
    if (input) {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); doAdd(); }
      });
    }

    if (listBox) {
      listBox.addEventListener('click', (e) => {
        const pickBtn = e.target.closest('[data-pick]');
        const delBtn = e.target.closest('[data-del]');
        if (pickBtn) { Learners.setActive(pickBtn.dataset.pick); refresh(); }
        else if (delBtn) { Learners.remove(delBtn.dataset.del); refresh(); }
      });
    }
  }

  return { html, wire, refreshChips: chips };
})();
