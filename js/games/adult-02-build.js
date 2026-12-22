/* ============================================================
   لعبة: رَكِّبِ الْجُمْلَةَ  (لِلْكِبَارِ)
   الملف: js/games/adult-02-build.js
   ------------------------------------------------------------
   كلمات الجملة مبعثرة، والطالب يضغط عليها بالترتيب.
   لو الترتيب غلط، الكلمات الغلط بتتعلّم بالأحمر ويصحّحها بنفسه.
   الجمل اللي فيها {اسم} تظهر باسم المتعلم المختار فقط.
   ============================================================ */
'use strict';

(function () {
  const GAME = 'build';
  const TOTAL = 6;

  function pickItem(tier) {
    const pool = (ADULT_BUILD[tier] || ADULT_BUILD[1]).filter(x => {
      const raw = x.m || '';
      if (raw.indexOf('{اسم}') === -1) return true;
      return Learners.has();
    });
    const list = pool.length ? pool : ADULT_BUILD[1].filter(x => (x.m || '').indexOf('{اسم}') === -1);
    return agPickOne(list);
  }

  function launch(tier) {
    tier = String(tier || '1');
    const host = agOpen();
    const my = agToken;
    let idx = 0, solved = 0, firstTry = 0, streak = 0;

    function render() {
      if (my !== agToken) return;
      if (idx >= TOTAL) return finish();

      const item = pickItem(tier);
      const sentence = Learners.pick(item);
      const words = sentence.split(/\s+/).filter(Boolean);
      let order = agShuffle(words);
      if (words.length > 1 && order.join(' ') === words.join(' ')) order = agShuffle(words);

      const state = { placed: [], mistakes: 0 };

      host.innerHTML = '' +
        '<div class="ag">' +
          '<h3 class="ag__title">رَكِّبِ الْجُمْلَةَ</h3>' +
          '<p class="ag__sub">' + agSay({ child: 'اضْغَطِ الْكَلِمَاتِ بِالتَّرْتِيبِ الصَّحِيح', adult: 'اضغط الكلمات بالترتيب الصحيح لتكوين الجملة' }) + '</p>' +
          agTierBar(tier, { 1: '٣ كلمات', 2: '٤–٥ كلمات', 3: '٦+ كلمات' }) +
          agStats(['الْجُمْلَة ' + (idx + 1) + ' مِنْ ' + TOTAL, '✓ ' + solved, streak > 1 ? 'تتابُع ' + streak : '']) +
          agMeter((idx / TOTAL) * 100) +
          '<div class="ag__slots" id="ag-slots"><span class="ag__flash-idle">' +
            agSay({ child: 'الْكَلِمَاتُ هَتْتَرَتَّبُ هُنَا', adult: 'الجملة تُبنى هنا' }) +
          '</span></div>' +
          '<div class="ag__tokens" id="ag-tokens">' +
            order.map((w, i) => '<button type="button" class="ag__token" data-i="' + i + '">' + w + '</button>').join('') +
          '</div>' +
          '<div class="ag__actions">' +
            '<button type="button" class="ag__btn ag__btn--ghost" id="ag-undo">تَرَاجُع</button>' +
            '<button type="button" class="ag__btn ag__btn--ghost" id="ag-skip">تَخَطَّى</button>' +
          '</div>' +
          '<div id="ag-note"></div>' +
        '</div>';

      agWireTiers(host, t => launch(t));

      const slots = host.querySelector('#ag-slots');
      const tokens = host.querySelector('#ag-tokens');
      const note = host.querySelector('#ag-note');
      let locked = false;

      const paintSlots = () => {
        if (!state.placed.length) {
          slots.innerHTML = '<span class="ag__flash-idle">' +
            agSay({ child: 'الْكَلِمَاتُ هَتْتَرَتَّبُ هُنَا', adult: 'الجملة تُبنى هنا' }) + '</span>';
          return;
        }
        slots.innerHTML = state.placed.map((p, i) =>
          '<button type="button" class="ag__slot-token" data-slot="' + i + '">' + p.word + '</button>'
        ).join('');
      };

      const check = () => {
        if (state.placed.length !== words.length) return;
        const got = state.placed.map(p => p.word);
        const ok = got.join(' ') === words.join(' ');
        if (ok) {
          locked = true;
          solved++;
          if (state.mistakes === 0) { firstTry++; streak++; } else { streak = 0; }
          if (typeof AudioEngine !== 'undefined') { try { AudioEngine.play('chime'); } catch (_) {} }
          slots.style.borderColor = '#2E6E3C';
          note.innerHTML = '<div class="ag__note"><b>' + agPraise() + '</b> ' + sentence + '</div>' +
            '<div class="ag__actions"><button type="button" class="ag__btn" id="ag-next">التَّالِي</button></div>';
          host.querySelector('#ag-next').addEventListener('click', () => { idx++; render(); });
        } else {
          state.mistakes++;
          streak = 0;
          if (typeof AudioEngine !== 'undefined') { try { AudioEngine.play('boing'); } catch (_) {} }
          const badIdx = got.findIndex((w, i) => w !== words[i]);
          slots.querySelectorAll('[data-slot]').forEach((b, i) => {
            if (got[i] !== words[i]) b.style.borderColor = '#C94938';
          });
          note.innerHTML = '<div class="ag__note is-bad"><b>' + agSorry() + '</b> ' +
            agSay({ child: 'الْكَلِمَةُ رَقْم ' + agAr(badIdx + 1) + ' مَكَانهَا غَلَط. شِيلْهَا وَجَرِّبْ تَانِي.', adult: 'الكلمة رقم ' + agAr(badIdx + 1) + ' في غير موضعها. اضغط عليها لإنزالها وحاول مرة أخرى.' }) +
            '</div>';
        }
      };

      tokens.querySelectorAll('[data-i]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (locked || btn.classList.contains('is-used')) return;
          btn.classList.add('is-used');
          state.placed.push({ word: order[+btn.dataset.i], from: +btn.dataset.i });
          if (typeof AudioEngine !== 'undefined') { try { AudioEngine.play('pop'); } catch (_) {} }
          paintSlots();
          check();
        });
      });

      slots.addEventListener('click', (e) => {
        const b = e.target.closest('[data-slot]');
        if (!b || locked) return;
        const i = +b.dataset.slot;
        const removed = state.placed.splice(i, 1)[0];
        if (removed) {
          const t = tokens.querySelector('[data-i="' + removed.from + '"]');
          if (t) t.classList.remove('is-used');
        }
        paintSlots();
      });

      host.querySelector('#ag-undo').addEventListener('click', () => {
        if (locked) return;
        const removed = state.placed.pop();
        if (removed) {
          const t = tokens.querySelector('[data-i="' + removed.from + '"]');
          if (t) t.classList.remove('is-used');
        }
        paintSlots();
      });

      host.querySelector('#ag-skip').addEventListener('click', () => {
        if (locked) return;
        locked = true;
        streak = 0;
        note.innerHTML = '<div class="ag__note is-bad"><b>' + agSay({ child: 'الْجُمْلَةُ الصَّحِيحَة:', adult: 'الجملة الصحيحة:' }) + '</b> ' + sentence + '</div>' +
          '<div class="ag__actions"><button type="button" class="ag__btn" id="ag-next">التَّالِي</button></div>';
        host.querySelector('#ag-next').addEventListener('click', () => { idx++; render(); });
      });
    }

    function finish() {
      const pct = Math.round((solved / TOTAL) * 100);
      const rec = AdultRecords.put(GAME, firstTry, 'max');
      agResult(host, {
        title: agSay({ child: 'خَلَصْتِ الْجُمَل!', adult: 'نِهَايَةُ الْجَوْلَة' }),
        score: solved + ' مِنْ ' + TOTAL,
        lines: [
          'تَرْكِيبٌ صَحِيحٌ مِنْ أَوَّلِ مُحَاوَلَة: ' + firstTry,
          agNameLine()
        ].filter(Boolean),
        best: rec ? ('أَفْضَلُ نَتِيجَة: ' + rec.best + ' جُمْلَةً مِنْ أَوَّلِ مُحَاوَلَة — عَدَدُ الْجَوْلَات: ' + rec.plays) : '',
        onAgain: () => launch(tier)
      });
    }

    agOnExit(() => { idx = TOTAL; });
    render();
  }

  agRegister(GAME, launch);
})();
