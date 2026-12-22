/* ============================================================
   رُكْنُ الْكِبَار: لوحة الألعاب + الأسماء + الشكل
   الملف: js/games/adult-hub.js
   ------------------------------------------------------------
   يبني الركن جوه شاشة الألعاب نفسها (من غير ما نلمس باقي الصفحة)،
   ويربط: بطاقات الألعاب، زرار الشكل (طفولي/كبار)، ولوحة الأسماء.
   ============================================================ */
'use strict';

(function () {
  const menu = document.getElementById('games-menu');
  if (!menu) return;

  /* ---------- وصف أفضل نتيجة على كل بطاقة ---------- */
  const BEST_LABEL = {
    haraka: v => 'أفضل دقة: ' + v + '%',
    build: v => 'أفضل: ' + v + ' جملة',
    read: v => 'أسرع: ' + v + ' ث',
    proof: v => 'أفضل: ' + v + ' تصحيح',
    flash: v => 'أسرع ومضة: ' + v + ' م.ث'
  };

  function cardMeta(g) {
    const rec = AdultRecords.get(g.key);
    const out = ['<span>' + g.goal + '</span>'];
    if (rec && rec.best !== null && rec.best !== undefined && BEST_LABEL[g.key]) {
      out.push('<span>' + BEST_LABEL[g.key](rec.best) + '</span>');
      out.push('<span>' + rec.plays + ' جولة</span>');
    }
    return out.join('');
  }

  function cardsHTML() {
    return ADULT_GAMES.map(g =>
      '<button type="button" class="adult-card" data-game="' + g.key + '">' +
        '<span class="adult-card__icon">' + agIcon(g.icon) + '</span>' +
        '<span class="adult-card__body">' +
          '<span class="adult-card__title">' + g.title + '</span>' +
          '<span class="adult-card__sub">' + g.sub + '</span>' +
          '<span class="adult-card__meta">' + cardMeta(g) + '</span>' +
        '</span>' +
      '</button>'
    ).join('');
  }

  function namesLabel() {
    const n = Learners.active();
    return n ? ('الاسم: ' + n) : 'الأسماء';
  }

  /* ---------- بناء الركن ---------- */
  const hub = document.createElement('section');
  hub.className = 'adult-hub';
  hub.id = 'adult-hub';
  hub.innerHTML = '' +
    '<div class="adult-hub__head">' +
      '<span class="adult-hub__eyebrow">رُكْنُ الْكِبَار</span>' +
      '<p class="adult-hub__title">تَدْرِيبَاتُ الْقِرَاءَةِ لِلْكِبَارِ</p>' +
      '<p class="adult-hub__sub">نفس المنهج بنصوص حقيقية، بدون كلام أطفال. خمسة تدريبات: التشكيل، تركيب الجملة، القراءة والفهم، التصحيح، واللمحة.</p>' +
    '</div>' +
    '<div class="adult-bar">' +
      '<span class="adult-bar__label">الشكل:</span>' +
      '<button type="button" class="adult-chip" data-look-toggle="child">طفولي</button>' +
      '<button type="button" class="adult-chip" data-look-toggle="adult">هادئ للكبار</button>' +
      '<button type="button" class="adult-chip" id="adult-names-toggle">' + namesLabel() + '</button>' +
    '</div>' +
    '<div id="adult-names-slot"></div>' +
    '<div class="adult-grid" id="adult-grid">' + cardsHTML() + '</div>';

  /* ---------- الترتيب: في وضع الكبار الركن أول الشاشة، وفي وضع الأطفال مكانه كما هو ---------- */
  function placeHub() {
    if (Look.isAdult()) {
      // أول الشاشة: الكبير يفتح الألعاب فيلاقي ركنه فوق، قبل شبكة ألعاب الأطفال
      if (menu.firstElementChild !== hub) menu.insertBefore(hub, menu.firstElementChild);
    } else if (menu.lastElementChild !== hub) {
      menu.appendChild(hub);
    }
  }
  menu.appendChild(hub);
  placeHub();

  const grid = hub.querySelector('#adult-grid');
  const namesSlot = hub.querySelector('#adult-names-slot');
  const namesToggle = hub.querySelector('#adult-names-toggle');

  /* ---------- تشغيل لعبة ---------- */
  grid.addEventListener('click', (e) => {
    const card = e.target.closest('[data-game]');
    if (!card) return;
    const key = card.dataset.game;
    if (typeof AG_LAUNCHERS[key] === 'function') AG_LAUNCHERS[key]();
  });

  /* ---------- الشكل ---------- */
  hub.querySelectorAll('[data-look-toggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      Look.set(btn.dataset.lookToggle);
      refresh();
    });
  });
  Look.apply();

  /* ---------- لوحة الأسماء ---------- */
  let namesOpen = false;
  function renderNames() {
    if (!namesOpen) { namesSlot.innerHTML = ''; return; }
    namesSlot.innerHTML = NamesUI.html();
    NamesUI.wire(namesSlot, () => { namesToggle.textContent = namesLabel(); refreshCards(); });
  }
  namesToggle.addEventListener('click', () => {
    namesOpen = !namesOpen;
    renderNames();
  });

  function refreshCards() {
    grid.innerHTML = cardsHTML();
    namesToggle.textContent = namesLabel();
  }

  function refresh() {
    Look.apply();
    refreshCards();
    if (namesOpen) renderNames();
  }

  /* ---------- تحديث عند الرجوع من لعبة أو الدخول للشاشة ---------- */
  const exitBtn = document.getElementById('btn-game-exit');
  if (exitBtn) exitBtn.addEventListener('click', () => setTimeout(refreshCards, 30));
  document.addEventListener('lookchange', () => { namesToggle.textContent = namesLabel(); placeHub(); });

  const _showScreen = showScreen;
  showScreen = function (name) {
    if (name !== 'games' && typeof agCleanupFn === 'function') { try { agCleanupFn(); } catch (_) {} }
    _showScreen(name);
    if (name === 'games') refreshCards();
  };

  window.AdultHub = { refresh, refreshCards, hub, placeHub };
})();
