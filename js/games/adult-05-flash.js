/* ============================================================
   لعبة: اللَّمْحَةُ  (لِلْكِبَارِ)
   الملف: js/games/adult-05-flash.js
   ------------------------------------------------------------
   الكلمة تظهر لجزء من الثانية ثم تختفي، والطالب يختار اللي شافه.
   كل إجابة صحيحة بتقصّر ومضة العرض — ده تدريب توسيع مدى الرؤية
   اللي بيستخدمه القرّاء السريعون. مفيش صوت: تدريب بصري فقط.
   ============================================================ */
'use strict';

(function () {
  const GAME = 'flash';
  const TOTAL = 10;
  const START_MS = 1000;
  const MIN_MS = 280;
  const MAX_MS = 1400;

  /* الحروف المتشابهة في الرسم — تُستعمل لتوليد خيارات خاطئة */
  function lookalikes(ch) {
    if (typeof CONFUSABLE_GROUPS === 'undefined') return [];
    const out = [];
    CONFUSABLE_GROUPS.forEach(g => {
      if (g.indexOf(ch) !== -1) g.forEach(c => { if (c !== ch && out.indexOf(c) === -1) out.push(c); });
    });
    return out;
  }

  function splitGlyphs(word) {
    return word.match(/[\u0621-\u064A][\u064B-\u065F\u0670]*/g) || [];
  }

  function mutate(word) {
    const parts = splitGlyphs(word);
    const candidates = [];
    parts.forEach((p, i) => { if (lookalikes(p[0]).length) candidates.push(i); });
    if (!candidates.length) return null;
    const i = agPickOne(candidates);
    const alt = agPickOne(lookalikes(parts[i][0]));
    const marks = parts[i].slice(1);
    parts[i] = alt + marks;
    return parts.join('');
  }

  function distractors(word, count) {
    const out = [];
    let guard = 0;
    while (out.length < count && guard < 80) {
      guard++;
      const m = mutate(word);
      if (m && m !== word && out.indexOf(m) === -1) out.push(m);
    }
    /* احتياط: لو الحروف مش متشابهة، نغيّر حرفاً بأي حرف آخر */
    const pool = 'بتثجحخدذرزسشصضطظعغفقكلمنهوي'.split('');
    while (out.length < count && guard < 200) {
      guard++;
      const parts = splitGlyphs(word);
      if (!parts.length) break;
      const i = Math.floor(Math.random() * parts.length);
      const alt = agPickOne(pool.filter(c => c !== parts[i][0]));
      const marks = parts[i].slice(1);
      parts[i] = alt + marks;
      const w = parts.join('');
      if (w !== word && out.indexOf(w) === -1) out.push(w);
    }
    return out;
  }

  function launch(tier) {
    tier = String(tier || '1');
    const host = agOpen();
    const my = agToken;
    let idx = 0, correct = 0, streak = 0, bestStreak = 0, bestMs = null, ms = START_MS;
    let hideTimer = 0;
    agOnExit(() => { if (hideTimer) clearTimeout(hideTimer); });

    function render() {
      if (my !== agToken) return;
      if (idx >= TOTAL) return finish();
      const list = ADULT_FLASH_WORDS[tier] || ADULT_FLASH_WORDS[1];
      const word = agPickOne(list);
      const opts = agShuffle([word].concat(distractors(word, 3)));

      host.innerHTML = '' +
        '<div class="ag">' +
          '<h3 class="ag__title">اللَّمْحَةُ</h3>' +
          '<p class="ag__sub">' + agSay({ child: 'بُصِّ عَلَى الْكَلِمَةِ بِسُرْعَة', adult: 'انظر إلى الكلمة أثناء ظهورها، ثم اختر ما رأيته' }) + '</p>' +
          agTierBar(tier, { 1: 'قصيرة', 2: 'متوسطة', 3: 'طويلة' }) +
          agStats(['الْكَلِمَة ' + (idx + 1) + ' مِنْ ' + TOTAL, '✓ ' + correct, 'وَمْضَة ' + agAr(ms) + ' م.ث']) +
          agMeter((idx / TOTAL) * 100) +
          '<div class="ag__flash" id="ag-flash">' +
            '<span class="ag__flash-word" id="ag-word">' + word + '</span>' +
          '</div>' +
          '<div id="ag-opts"></div>' +
          '<div id="ag-note"></div>' +
        '</div>';

      agWireTiers(host, t => { if (hideTimer) clearTimeout(hideTimer); launch(t); });

      const flash = host.querySelector('#ag-flash');
      const wordEl = host.querySelector('#ag-word');
      const optsBox = host.querySelector('#ag-opts');
      const note = host.querySelector('#ag-note');
      let locked = false;

      /* إظهار الكلمة لزمن الومضة ثم إخفاؤها وطرح الخيارات */
      const run = () => {
        if (my !== agToken) return;
        wordEl.classList.add('is-on');
        hideTimer = setTimeout(() => {
          if (my !== agToken) return;
          wordEl.classList.remove('is-on');
          flash.innerHTML = '<span class="ag__flash-idle">' +
            agSay({ child: 'اخْتَرِ الْكَلِمَةَ الَّتِي رَأَيْتَهَا', adult: 'اختر الكلمة التي ظهرت' }) + '</span>';
          optsBox.innerHTML = '<div class="ag__opts ag__opts--2">' +
            opts.map((o, i) => '<button type="button" class="ag__opt" data-i="' + i + '">' + o + '</button>').join('') +
          '</div>';
          wireOpts();
        }, ms);
      };

      const wireOpts = () => {
        optsBox.querySelectorAll('[data-i]').forEach(btn => {
          btn.addEventListener('click', () => {
            if (locked) return;
            locked = true;
            const picked = opts[+btn.dataset.i];
            const right = picked === word;
            if (right) {
              correct++;
              streak++;
              if (streak > bestStreak) bestStreak = streak;
              if (bestMs === null || ms < bestMs) bestMs = ms;
              btn.classList.add('is-right');
              ms = Math.max(MIN_MS, ms - 60);
              if (typeof AudioEngine !== 'undefined') { try { AudioEngine.play('chime'); } catch (_) {} }
            } else {
              streak = 0;
              ms = Math.min(MAX_MS, ms + 80);
              btn.classList.add('is-wrong');
              optsBox.querySelectorAll('[data-i]').forEach(b => {
                if (opts[+b.dataset.i] === word) b.classList.add('is-right');
              });
              if (typeof AudioEngine !== 'undefined') { try { AudioEngine.play('boing'); } catch (_) {} }
            }
            flash.innerHTML = '<span class="ag__flash-word is-on">' + word + '</span>';
            note.innerHTML = '<div class="ag__note' + (right ? '' : ' is-bad') + '">' +
              '<b>' + (right ? agPraise() : agSorry()) + '</b> ' + word +
              (right ? ' — ' + agSay({ child: 'الْوَمْضَةُ الْجَايَة أَسْرَع', adult: 'الومضة القادمة أقصر' }) : '') +
              '</div>' +
              '<div class="ag__actions"><button type="button" class="ag__btn" id="ag-next">التَّالِي</button></div>';
            host.querySelector('#ag-next').addEventListener('click', () => { idx++; render(); });
          });
        });
      };

      run();
    }

    function finish() {
      const acc = Math.round((correct / TOTAL) * 100);
      const rec = bestMs !== null ? AdultRecords.put(GAME, bestMs, 'min') : AdultRecords.get(GAME);
      agResult(host, {
        title: agSay({ child: 'خَلَصَتِ اللَّمْحَة!', adult: 'نِهَايَةُ الْجَوْلَة' }),
        score: correct + ' مِنْ ' + TOTAL,
        lines: [
          'الدِّقَّة: ' + acc + '%',
          'أَطْوَلُ تَتَابُع: ' + bestStreak,
          bestMs !== null ? ('أَسْرَعُ وَمْضَةٍ صَحِيحَة: ' + bestMs + ' م.ث') : '',
          agNameLine()
        ].filter(Boolean),
        best: rec && rec.best ? ('أَفْضَلُ وَمْضَة: ' + rec.best + ' م.ث — عَدَدُ الْجَوْلَات: ' + rec.plays) : '',
        onAgain: () => { ms = START_MS; launch(tier); }
      });
    }

    agOnExit(() => { idx = TOTAL; if (hideTimer) clearTimeout(hideTimer); });
    render();
  }

  agRegister(GAME, launch);
})();
