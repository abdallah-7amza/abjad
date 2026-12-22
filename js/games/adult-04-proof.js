/* ============================================================
   لعبة: تَصْحِيحُ النَّصِّ  (لِلْكِبَارِ)
   الملف: js/games/adult-04-proof.js
   ------------------------------------------------------------
   في كل جملة كلمة واحدة مكتوبة بحرف غلط (كلمة غير موجودة أصلاً).
   الطالب يضغط على الكلمة الغلط، واللعبة بتوريه الصواب وسببه.
   ده نفس عمل اللي بيصحّح ورقة طالب أو يقرأ في المصحف بتركيز.
   ============================================================ */
'use strict';

(function () {
  const GAME = 'proof';
  const TOTAL = 6;

  function launch(tier) {
    tier = String(tier || '1');
    const host = agOpen();
    const my = agToken;
    let idx = 0, found = 0, firstTry = 0, streak = 0;

    function render() {
      if (my !== agToken) return;
      if (idx >= TOTAL) return finish();
      const pool = ADULT_PROOF[tier] || ADULT_PROOF[1];
      const item = agPickOne(pool);
      const words = item.text.split(/\s+/).filter(Boolean);
      let misses = 0;

      host.innerHTML = '' +
        '<div class="ag">' +
          '<h3 class="ag__title">تَصْحِيحُ النَّصِّ</h3>' +
          '<p class="ag__sub">' + agSay({ child: 'فِيهَا كَلِمَةٌ وَاحِدَةٌ غَلَط — دُوسْ عَلَيْهَا', adult: 'في كل جملة كلمة واحدة مكتوبة بحرف خطأ. اضغط عليها.' }) + '</p>' +
          agTierBar(tier, { 1: 'قصيرة', 2: 'متوسطة', 3: 'طويلة' }) +
          agStats(['الْجُمْلَة ' + (idx + 1) + ' مِنْ ' + TOTAL, '✓ ' + found, streak > 1 ? 'تتابُع ' + streak : '']) +
          agMeter((idx / TOTAL) * 100) +
          '<div class="ag__card"><div class="ag__words" id="ag-words">' +
            words.map((w, i) => '<button type="button" class="ag__word" data-w="' + i + '">' + w + '</button>').join(' ') +
          '</div></div>' +
          '<div id="ag-note"></div>' +
        '</div>';

      agWireTiers(host, t => launch(t));

      const box = host.querySelector('#ag-words');
      const note = host.querySelector('#ag-note');
      let locked = false;

      const reveal = () => {
        locked = true;
        box.querySelectorAll('[data-w]').forEach(b => {
          if (words[+b.dataset.w] === item.err) {
            b.classList.add('is-fixed');
            b.textContent = item.fix;
          }
        });
        note.innerHTML = '<div class="ag__note"><b>' + item.fix + '</b> — ' + item.why + '</div>' +
          '<div class="ag__actions"><button type="button" class="ag__btn" id="ag-next">' +
          (idx + 1 >= TOTAL ? 'النَّتِيجَة' : 'التَّالِي') + '</button></div>';
        host.querySelector('#ag-next').addEventListener('click', () => { idx++; render(); });
      };

      box.querySelectorAll('[data-w]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (locked) return;
          const w = words[+btn.dataset.w];
          if (w === item.err) {
            found++;
            if (misses === 0) { firstTry++; streak++; } else { streak = 0; }
            btn.classList.add('is-right');
            if (typeof AudioEngine !== 'undefined') { try { AudioEngine.play('chime'); } catch (_) {} }
            reveal();
          } else {
            misses++;
            streak = 0;
            btn.classList.add('is-wrong');
            btn.disabled = true;
            if (typeof AudioEngine !== 'undefined') { try { AudioEngine.play('boing'); } catch (_) {} }
            note.innerHTML = '<div class="ag__note is-bad"><b>' + agSorry() + '</b> ' +
              agSay({ child: 'الْكَلِمَةُ دِي مَظْبُوطَة. دَوَّرْ عَلَى كَلِمَةٍ حُرُوفُهَا مَشْ مَظْبُوطَة.', adult: 'هذه الكلمة سليمة. ابحث عن كلمة فيها حرف لا ينتمي إليها.' }) +
              '</div>';
          }
        });
      });
    }

    function finish() {
      const rec = AdultRecords.put(GAME, firstTry, 'max');
      agResult(host, {
        title: agSay({ child: 'خَلَصَ التَّصْحِيح!', adult: 'نِهَايَةُ الْجَوْلَة' }),
        score: found + ' مِنْ ' + TOTAL,
        lines: [
          'تَصْحِيحٌ مِنْ أَوَّلِ نَظْرَة: ' + firstTry,
          agNameLine()
        ].filter(Boolean),
        best: rec ? ('أَفْضَلُ نَتِيجَة: ' + rec.best + ' — عَدَدُ الْجَوْلَات: ' + rec.plays) : '',
        onAgain: () => launch(tier)
      });
    }

    agOnExit(() => { idx = TOTAL; });
    render();
  }

  agRegister(GAME, launch);
})();
