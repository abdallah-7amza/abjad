/* ============================================================
   لعبة: فَرِّقْ بِالْحَرَكَةِ  (لِلْكِبَارِ)
   الملف: js/games/adult-01-haraka.js
   ------------------------------------------------------------
   الحركة الواحدة تغيّر المعنى: عِلْم / عَلَم / عَلِمَ.
   الطالب يقرأ الجملة ويختار التشكيل الصحيح من السياق.
   مفيش صوت هنا: تدريب قراءة بصرية على التشكيل.
   ============================================================ */
'use strict';

(function () {
  const GAME = 'haraka';
  const TOTAL = 8;


  /* تمييز الحرف/الحركة المختلف بين كلمتين حتى يبان الفرق بوضوح */
  function splitG(w) { return String(w || '').match(/[\u0621-\u064A][\u064B-\u065F\u0670]*/g) || []; }
  function markDiff(word, other) {
    const a = splitG(word), b = splitG(other || '');
    if (!a.length || a.length !== b.length) return word;
    return a.map((g, i) => (g === b[i] ? g : '<span class="ag__mark">' + g + '</span>')).join('');
  }
  function compareHTML(item) {
    const other = (item.options || []).filter(o => o !== item.answer)[0];
    if (!other) return '';
    return '<div class="ag__compare">' +
      '<span class="ag__cmp">' + markDiff(item.answer, other) + '</span>' +
      '<span class="ag__cmp-sep">مقابل</span>' +
      '<span class="ag__cmp ag__cmp--dim">' + markDiff(other, item.answer) + '</span>' +
      '</div>';
  }

  function buildQueue(tier) {
    const pool = ADULT_HARAKA[tier] || ADULT_HARAKA[1];
    let q = agShuffle(pool);
    while (q.length < TOTAL) q = q.concat(agShuffle(pool));
    return q.slice(0, TOTAL);
  }

  function launch(tier) {
    tier = String(tier || '1');
    const host = agOpen();
    const my = agToken;
    let idx = 0, correct = 0, streak = 0, bestStreak = 0, misses = 0;
    const queue = buildQueue(tier);

    function render() {
      if (my !== agToken) return;
      if (idx >= TOTAL) return finish();
      const item = queue[idx];
      const opts = agShuffle(item.options);

      host.innerHTML = '' +
        '<div class="ag">' +
          '<h3 class="ag__title">فَرِّقْ بِالْحَرَكَةِ</h3>' +
          '<p class="ag__sub">' + agSay({ child: 'اخْتَرِ التَّشْكِيلَ الَّذِي يُكْمِلُ الْجُمْلَةَ', adult: 'اختر التشكيل الذي يُكمِل المعنى في الجملة' }) + '</p>' +
          agTierBar(tier, { 1: 'سهل', 2: 'متوسط', 3: 'دقيق' }) +
          agStats(['السُّؤَال ' + (idx + 1) + ' مِنْ ' + TOTAL, '✓ ' + correct, streak > 1 ? 'تتابُع ' + streak : '']) +
          agMeter((idx / TOTAL) * 100) +
          '<div class="ag__card">' +
            '<p class="ag__sentence">' + item.s.split('___').join('<span class="ag__gap">؟</span>') + '</p>' +
          '</div>' +
          '<div class="ag__opts' + (opts.length === 2 ? ' ag__opts--2' : '') + '">' +
            opts.map((o, i) => '<button type="button" class="ag__opt" data-i="' + i + '">' + o + '</button>').join('') +
          '</div>' +
          '<div id="ag-note"></div>' +
        '</div>';

      agWireTiers(host, t => launch(t));

      const noteBox = host.querySelector('#ag-note');
      let locked = false;

      host.querySelectorAll('[data-i]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (locked) return;
          const picked = opts[+btn.dataset.i];
          const right = picked === item.answer;
          if (right) {
            locked = true;
            correct++;
            streak++;
            if (streak > bestStreak) bestStreak = streak;
            btn.classList.add('is-right');
            if (typeof AudioEngine !== 'undefined') { try { AudioEngine.play('chime'); } catch (_) {} }
            noteBox.innerHTML = '<div class="ag__note"><b>' + agPraise() + '</b> ' + item.meaning +
              '.<br>' + item.why + '</div>' + compareHTML(item) +
              '<div class="ag__actions"><button type="button" class="ag__btn" id="ag-next">التَّالِي</button></div>';
            const next = host.querySelector('#ag-next');
            if (next) next.addEventListener('click', () => { idx++; render(); });
          } else {
            misses++;
            streak = 0;
            btn.classList.add('is-wrong');
            btn.disabled = true;
            if (typeof AudioEngine !== 'undefined') { try { AudioEngine.play('boing'); } catch (_) {} }
            noteBox.innerHTML = '<div class="ag__note is-bad"><b>' + agSorry() + '</b> ' +
              agSay({ child: 'الصَّحِيحُ: ', adult: 'الصواب: ' }) + '<span class="ag__cmp">' + markDiff(item.answer, picked) + '</span>' +
              ' — ' + item.meaning + '.<br>' + item.why + '</div>' + compareHTML(item);
            host.querySelectorAll('[data-i]').forEach(b => {
              if (opts[+b.dataset.i] === item.answer) b.classList.add('is-right');
            });
            locked = true;
            const next = document.createElement('div');
            next.className = 'ag__actions';
            next.innerHTML = '<button type="button" class="ag__btn" id="ag-next">التَّالِي</button>';
            noteBox.appendChild(next);
            next.querySelector('#ag-next').addEventListener('click', () => { idx++; render(); });
          }
        });
      });
    }

    function finish() {
      const acc = Math.round((correct / TOTAL) * 100);
      const rec = AdultRecords.put(GAME, acc, 'max');
      agResult(host, {
        title: agSay({ child: 'خَلَصَتِ الْجَوْلَة!', adult: 'نِهَايَةُ الْجَوْلَة' }),
        score: correct + ' مِنْ ' + TOTAL,
        lines: [
          'الدِّقَّة: ' + acc + '%',
          'أَطْوَلُ تَتَابُع: ' + bestStreak,
          agNameLine()
        ].filter(Boolean),
        best: rec ? ('أَفْضَلُ نَتِيجَة: ' + rec.best + '% — عَدَدُ الْجَوْلَات: ' + rec.plays) : '',
        onAgain: () => launch(tier)
      });
    }

    agOnExit(() => { idx = TOTAL; });
    render();
  }

  agRegister(GAME, launch);
})();
