/* ============================================================
   واجهة التطبيق: التبويبات، زر «كمّل التعلّم»، شريط الحروف
   (هذا الملف يخص الشكل فقط — لا يلمس منطق الألعاب)
   ============================================================ */
'use strict';

(() => {
  const TAB_TITLES = {
    home: 'مُغَامَرَةُ الْحُرُوفِ',
    letters: 'اِخْتَرْ حَرْفاً',
    games: 'الْأَلْعَاب',
    songs: 'أَغَانِي الْحُرُوفِ',
    stickers: 'أَلْبُومُ الْمُلْصَقَاتِ',
    harakat: 'الْحَرَكَاتُ وَالْمُدُود',
    l2: 'الْمُسْتَوَى الثَّانِي',
    detail: 'بَطَاقَةُ الْحَرْف',
    book: 'الْكِتَابُ النَّاطِق',
    courses: 'الْكُورْسَات',
    lesson: 'الْكُورْسَات',
    numbers: 'الْأَرْقَامُ وَالْحِسَاب',
  };
  const TAB_FOR_SCREEN = { home: 'home', letters: 'letters', detail: 'letters', games: 'games', stickers: 'stickers', songs: 'home', harakat: 'home', l2: 'home', numbers: 'home', book: 'home', courses: 'home', lesson: 'home' };

  /* ---------- حالة الحروف ---------- */
  function letterState(ch) {
    const s = state.letterStats && state.letterStats[ch];
    if (!s) return 'new';
    const n = (s.video ? 1 : 0) + (s.trace ? 1 : 0) + (s.game ? 1 : 0);
    if (n >= 3) return 'mastered';
    if (n > 0) return 'progress';
    return 'new';
  }
  function counts() {
    let mastered = 0, progress = 0;
    LETTERS.forEach(l => {
      const st = letterState(l.ch);
      if (st === 'mastered') mastered++;
      else if (st === 'progress') progress++;
    });
    return { mastered, progress, total: LETTERS.length };
  }
  function nextLetterIndex() {
    // نُكمل الحرف الذي بدأه أولاً، ثم أول حرف لم يبدأ
    let i = LETTERS.findIndex(l => letterState(l.ch) === 'progress');
    if (i === -1) i = LETTERS.findIndex(l => letterState(l.ch) === 'new');
    return i === -1 ? 0 : i;
  }

  /* ---------- شريط الحروف في الرئيسية ---------- */
  function renderStrip() {
    const box = document.getElementById('home-letter-strip');
    if (!box) return;
    box.innerHTML = '';
    LETTERS.forEach((l, idx) => {
      const st = letterState(l.ch);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'strip-tile is-' + st;
      b.setAttribute('aria-label', 'حرف ' + l.name + ' — ' + (st === 'mastered' ? 'أُتْقِنَ' : st === 'progress' ? 'جَارٍ' : 'لَمْ يَبْدَأ'));
      b.innerHTML = '<span>' + l.ch + '</span>' +
        (st === 'mastered' ? '<span class="strip-mark">✓</span>' : st === 'progress' ? '<span class="strip-mark">•</span>' : '');
      b.addEventListener('click', () => { try { AudioEngine.play('pop'); } catch (_) {} openLetterDetail(idx); });
      box.appendChild(b);
    });
  }

  /* ---------- زر «كمّل التعلّم» ---------- */
  function updateHome() {
    const c = counts();
    const idx = nextLetterIndex();
    const l = LETTERS[idx] || LETTERS[0];
    const sub = document.getElementById('continue-sub');
    const cnt = document.getElementById('continue-count');
    const st = letterState(l.ch);
    if (sub) sub.textContent = 'حَرْفُ ' + l.name + ' — ' + (st === 'mastered' ? 'رَاجِعْهُ' : st === 'progress' ? 'أَكْمِلْهُ' : 'اِبْدَأْ مِنْ هُنَا');
    if (cnt) cnt.textContent = (typeof arNum === 'function' ? arNum(c.mastered) : c.mastered) + '/' + (typeof arNum === 'function' ? arNum(c.total) : c.total);
    renderStrip();
  }

  const cta = document.getElementById('btn-continue');
  if (cta) cta.addEventListener('click', () => {
    try { AudioEngine.play('pop'); } catch (_) {}
    openLetterDetail(nextLetterIndex());
  });
  const stripAll = document.getElementById('home-strip-all');
  if (stripAll) stripAll.addEventListener('click', () => showScreen('letters'));

  /* ---------- التبويبات ---------- */
  function setTab(screenName) {
    const target = TAB_FOR_SCREEN[screenName] || 'home';
    document.querySelectorAll('#tab-bar .tab-item').forEach(b => {
      b.classList.toggle('is-active', b.dataset.tab === target);
    });
    const title = document.getElementById('app-bar-title');
    if (title) {
      let t = TAB_TITLES[screenName] || TAB_TITLES.home;
      if (screenName === 'detail' && LETTERS[currentLetterIdx]) t = 'حَرْفُ ' + LETTERS[currentLetterIdx].name;
      title.textContent = t;
    }
  }
  document.querySelectorAll('#tab-bar .tab-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      try { AudioEngine.play('pop'); } catch (_) {}
      if (tab === 'parent') { openParentalGate('settings'); return; }
      showScreen(tab === 'stickers' ? 'stickers' : tab);
    });
  });

  /* ---------- ربط الشكل بالتنقل ---------- */
  const _showScreen = showScreen;
  showScreen = function (name) {
    _showScreen(name);
    setTab(name);
    if (name === 'home') updateHome();
    if (name === 'letters') decorateLetterGrid();
  };

  const _openLetterDetail = openLetterDetail;
  openLetterDetail = function (idx) {
    _openLetterDetail(idx);
    setTab('detail');
  };

  const _awardStar = awardStar;
  awardStar = function (letterCh, activityKey, msg, opts) {
    _awardStar(letterCh, activityKey, msg, opts);
    updateHome();
  };

  /* ---------- حالة الحروف على شبكة الحروف ---------- */
  function decorateLetterGrid() {
    const grid = document.getElementById('letter-grid');
    if (!grid) return;
    grid.querySelectorAll('.letter-tile').forEach((tile, i) => {
      const l = LETTERS[i];
      if (!l) return;
      const st = letterState(l.ch);
      tile.classList.remove('is-new', 'is-progress', 'is-mastered');
      tile.classList.add('is-' + st);
    });
  }
  const _renderLetterGrid = renderLetterGrid;
  renderLetterGrid = function () { _renderLetterGrid(); decorateLetterGrid(); };

  /* ---------- الألعاب: مجموعة قصيرة أولاً ---------- */
  const gamesMenu = document.getElementById('games-menu');
  if (gamesMenu) {
    const grid = gamesMenu.querySelector('.grid');
    if (grid) {
      const more = document.createElement('button');
      more.type = 'button';
      more.className = 'games-more-btn';
      more.id = 'btn-games-more';
      more.textContent = 'الْمَزِيدُ مِنَ الْأَلْعَابِ ▾';
      more.addEventListener('click', () => {
        const open = gamesMenu.classList.toggle('show-all');
        more.textContent = open ? 'أَلْعَابٌ أَقَلُّ ▴' : 'الْمَزِيدُ مِنَ الْأَلْعَابِ ▾';
      });
      grid.insertAdjacentElement('afterend', more);
    }
    const g10 = document.getElementById('g10-hub-grid');
    if (g10) {
      const more2 = document.createElement('button');
      more2.type = 'button';
      more2.className = 'games-more-btn';
      more2.textContent = 'عَرْضُ الْعَشَرَةِ أَلْعَابٍ كَامِلَةً ▾';
      more2.addEventListener('click', () => {
        const open = gamesMenu.classList.toggle('show-g10');
        more2.textContent = open ? 'أَلْعَابٌ أَقَلُّ ▴' : 'عَرْضُ الْعَشَرَةِ أَلْعَابٍ كَامِلَةً ▾';
      });
      g10.insertAdjacentElement('afterend', more2);
    }
  }

  /* ---------- تشغيل/إيقاف الصوت ---------- */
  const muteBtn = document.getElementById('btn-mute');
  if (muteBtn) {
    const syncMute = () => {
      muteBtn.textContent = state.muted ? '🔇' : '🔊';
      muteBtn.setAttribute('aria-checked', String(!state.muted));
    };
    muteBtn.addEventListener('click', () => setTimeout(syncMute, 0));
    syncMute();
  }

  /* ---------- عمل أوفلاين (Service Worker) ---------- */
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    const hadController = !!navigator.serviceWorker.controller;
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' })
        .then(r => { try { r.update(); } catch (_) {} })
        .catch(() => {});
      /* نسخة جديدة مسكت التطبيق؟ نعمل ريفريش مرة واحدة عشان الكود الجديد يشتغل */
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!hadController) return;
        try {
          if (sessionStorage.getItem('abjad_sw_reloaded') === '1') return;
          sessionStorage.setItem('abjad_sw_reloaded', '1');
        } catch (_) {}
        location.reload();
      });
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) return;
        try { navigator.serviceWorker.getRegistration().then(r => r && r.update()).catch(() => {}); } catch (_) {}
      });
    });
  }

  window.HoroufUI = { counts, letterState, updateHome, nextLetterIndex, setTab };

  updateHome();
  setTab('home');
})();

/* ============================================================
   لوحة ولي الأمر: ملخّص تقدّم الطفل
   ============================================================ */
(() => {
  function renderParentStats() {
    const box = document.getElementById('parent-stats');
    const weak = document.getElementById('parent-weak');
    if (!box) return;
    const UI = window.HoroufUI;
    if (!UI) return;
    const c = UI.counts();
    const started = LETTERS.filter(l => UI.letterState(l.ch) !== 'new').length;
    const stickerCount = (state.unlockedStickers || []).length;
    box.innerHTML =
      '<div class="parent-stat"><b>' + c.mastered + '</b><span>حَرْفٌ أُتْقِنَ</span></div>' +
      '<div class="parent-stat"><b>' + started + '</b><span>حَرْفٌ بَدَأَ</span></div>' +
      '<div class="parent-stat"><b>' + state.totalStars + '</b><span>نَجْمَة</span></div>' +
      '<div class="parent-stat"><b>' + stickerCount + '</b><span>مُلْصَق</span></div>';
    const desc = document.getElementById('parent-modal-desc');
    if (desc) desc.style.display = 'none';
    if (weak) {
      const list = (typeof getWeakLettersList === 'function' ? getWeakLettersList() : []) || [];
      const names = list.slice(0, 6).map(x => (typeof x === 'string' ? x : x.ch)).filter(Boolean);
      weak.textContent = names.length ? 'أَحْرُفٌ تَحْتَاجُ تَدْرِيباً: ' + names.join(' · ') : 'لَا نِقَاطَ ضَعْفٍ مُسَجَّلَةً حَتَّى الْآن';
    }
  }
  const btn = document.getElementById('btn-parent');
  if (btn) btn.addEventListener('click', () => {
    const desc = document.getElementById('parent-modal-desc');
    if (desc) desc.style.display = '';
    setTimeout(renderParentStats, 30);
  });
  const tab = document.querySelector('#tab-bar [data-tab="parent"]');
  if (tab) tab.addEventListener('click', () => setTimeout(renderParentStats, 30));
})();

/* ============================================================
   وضع العرض: طفل / كبير — يُختار مرة ويُحفظ
   نفس المحتوى، شكل أهدأ للكبار (بدون رسومات طفولية ولا احتفالات)
   ============================================================ */
(() => {
  const MODE_KEY = 'maghamra_ui_mode';
  function getMode() {
    try {
      const v = localStorage.getItem(MODE_KEY);
      if (v === 'adult' || v === 'child') return v;
      // ترحيل مفتاح الشكل القديم (maghamra_look) لو موجود
      const old = localStorage.getItem('maghamra_look');
      if (old === 'adult' || old === 'child') { localStorage.setItem(MODE_KEY, old); return old; }
      return 'child';
    } catch (_) { return 'child'; }
  }
  function applyMode(mode) {
    document.body.classList.toggle('mode-adult', mode === 'adult');
    document.body.classList.toggle('look-adult', mode === 'adult');
    document.body.classList.toggle('look-child', mode === 'child');
    document.documentElement.setAttribute('data-mode', mode);
    document.documentElement.setAttribute('data-look', mode);
    document.querySelectorAll('[data-look-toggle]').forEach(btn => {
      const on = btn.dataset.lookToggle === mode;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    try { document.dispatchEvent(new CustomEvent('lookchange', { detail: mode })); } catch (_) {}
    document.querySelectorAll('[data-mode-label]').forEach(el => {
      el.textContent = mode === 'adult' ? 'وضع الكبار' : 'وضع الأطفال';
    });
    const greet = document.querySelector('.home-greet');
    const sub = document.getElementById('mascot-bubble');
    if (greet) greet.textContent = mode === 'adult' ? 'مرحباً بك' : 'أَهْلاً يَا بَطَل!';
    if (sub) sub.textContent = mode === 'adult' ? 'اختر مستوى وابدأ من حيث يناسبك' : 'هَيَّا نُكْمِلُ مِنْ حَيْثُ وَقَفْنَا';
    const b = document.getElementById('btn-mode-toggle');
    if (b) b.setAttribute('aria-checked', String(mode === 'adult'));
    // قسم الأرقام يقرأ نفس الوضع
    if (typeof numProgress !== 'undefined') {
      numProgress.skin = mode === 'adult' ? 'adult' : 'child';
      try { numSave(); } catch (_) {}
      if (typeof currentScreen !== 'undefined' && currentScreen === 'numbers') { try { renderNumbersScreen(); } catch (_) {} }
    }
  }
  function setMode(mode) {
    try { localStorage.setItem(MODE_KEY, mode); } catch (_) {}
    applyMode(mode);
  }
  window.HUIMode = { get: getMode, set: setMode, apply: applyMode };
  const btn = document.getElementById('btn-mode-toggle');
  if (btn) btn.addEventListener('click', () => {
    const next = getMode() === 'adult' ? 'child' : 'adult';
    setMode(next);
    try { AudioEngine.play('pop'); } catch (_) {}
    try { showToast(next === 'adult' ? 'وضع الكبار: شكل هادي ومحتوى واحد' : 'وضع الأطفال', next === 'adult' ? '🧮' : '🧒'); } catch (_) {}
  });
  applyMode(getMode());
})();

/* ============================================================
   صدى الأطفال: المعلمة تقول، سكتة، الأطفال يكرروا
   مفتوح افتراضياً في وضع الأطفال، مقفول في وضع الكبار، وبيتحفظ.
   ============================================================ */
(() => {
  const ECHO_KEY = 'maghamra_echo';
  function explicit() {
    try { const v = localStorage.getItem(ECHO_KEY); return v === 'on' || v === 'off'; } catch (_) { return false; }
  }
  function getEcho() {
    try {
      const v = localStorage.getItem(ECHO_KEY);
      if (v === 'on') return true;
      if (v === 'off') return false;
    } catch (_) {}
    return (window.HUIMode ? window.HUIMode.get() : 'child') === 'child';
  }
  function applyEcho() {
    const on = getEcho();
    const b = document.getElementById('btn-echo-toggle');
    if (b) {
      b.setAttribute('aria-checked', String(on));
      const lbl = b.querySelector('[data-echo-label]');
      if (lbl) lbl.textContent = on ? 'مفعّل' : 'مقفول';
    }
  }
  function setEcho(on) {
    try { localStorage.setItem(ECHO_KEY, on ? 'on' : 'off'); } catch (_) {}
    applyEcho();
  }
  window.EchoMode = { get: getEcho, set: setEcho, apply: applyEcho };
  const btn = document.getElementById('btn-echo-toggle');
  if (btn) btn.addEventListener('click', () => {
    const next = !getEcho();
    setEcho(next);
    try { AudioEngine.play('pop'); } catch (_) {}
    try { showToast(next ? 'الأطفال بيكرروا بعد المعلمة' : 'المعلمة لوحدها', next ? '👧👦' : '👩‍🏫'); } catch (_) {}
  });
  document.addEventListener('lookchange', () => { if (!explicit()) applyEcho(); });
  applyEcho();
})();

/* فتح شاشة مباشرة من الرابط، مثال: index.html#numbers */
(() => {
  const map = { numbers: 'numbers', letters: 'letters', games: 'games', stickers: 'stickers', songs: 'songs', harakat: 'harakat', l2: 'l2', book: 'book', courses: 'courses' };
  function fromHash() {
    const key = (location.hash || '').replace('#', '').trim();
    if (map[key] && currentScreen !== map[key]) { try { showScreen(map[key]); } catch (_) {} }
  }
  window.addEventListener('hashchange', fromHash);
  if (location.hash) setTimeout(fromHash, 60);
})();
