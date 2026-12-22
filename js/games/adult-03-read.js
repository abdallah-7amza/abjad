/* ============================================================
   لعبة: قِرَاءَةٌ وَفَهْمٌ  (لِلْكِبَارِ)
   الملف: js/games/adult-03-read.js
   ------------------------------------------------------------
   قطعة قصيرة + سؤال واحد. الوقت بيتحسب من ظهور النص لحد الإجابة،
   وفي الآخر بنحسب سرعة القراءة (كلمة/دقيقة) وبنحفظ أسرع محاولة.
   ============================================================ */
'use strict';

(function () {
  const GAME = 'read';
  const TOTAL = 3;

  function launch(tier) {
    tier = String(tier || '1');
    const host = agOpen();
    const my = agToken;
    let idx = 0, correct = 0, totalSec = 0, wordsRead = 0;
    let queue = agShuffle(ADULT_PASSAGES[tier] || ADULT_PASSAGES[1]).slice(0, TOTAL);

    let tickId = 0;
    const stopTick = () => { if (tickId) { clearInterval(tickId); tickId = 0; } };
    agOnExit(stopTick);

    function render() {
      if (my !== agToken) return;
      if (idx >= queue.length) return finish();
      const p = queue[idx];
      const words = p.text.split(/\s+/).filter(Boolean).length;
      const start = Date.now();
      let locked = false;

      host.innerHTML = '' +
        '<div class="ag">' +
          '<h3 class="ag__title">قِرَاءَةٌ وَفَهْمٌ</h3>' +
          '<p class="ag__sub">' + agSay({ child: 'اقْرَأِ الْقِطْعَةَ ثُمَّ أَجِبْ', adult: 'اقرأ القطعة ثم أجب عن السؤال. الوقت يُحسب من الآن.' }) + '</p>' +
          agTierBar(tier, { 1: 'قصير', 2: 'متوسط', 3: 'طويل' }) +
          agStats(['الْقِطْعَة ' + (idx + 1) + ' مِنْ ' + queue.length, '✓ ' + correct, '<span id="ag-clock">٠ ث</span>']) +
          agMeter((idx / queue.length) * 100) +
          '<div class="ag__card">' +
            '<p class="ag__passage-title">' + p.title + '</p>' +
            '<p class="ag__passage">' + p.text + '</p>' +
          '</div>' +
          '<div class="ag__card">' +
            '<p class="ag__sentence" style="font-size:1.05rem">' + p.q + '</p>' +
          '</div>' +
          '<div class="ag__opts">' +
            agShuffle(p.opts).map((o, i) => '<button type="button" class="ag__opt" data-i="' + i + '">' + o + '</button>').join('') +
          '</div>' +
          '<div id="ag-note"></div>' +
        '</div>';

      agWireTiers(host, t => { stopTick(); launch(t); });

      const clock = host.querySelector('#ag-clock');
      stopTick();
      tickId = setInterval(() => {
        if (my !== agToken) { stopTick(); return; }
        const el = host.querySelector('#ag-clock');
        if (!el) { stopTick(); return; }
        el.textContent = agAr(Math.round((Date.now() - start) / 1000)) + ' ث';
      }, 400);

      const note = host.querySelector('#ag-note');

      host.querySelectorAll('[data-i]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (locked) return;
          locked = true;
          stopTick();
          const sec = Math.max(1, Math.round((Date.now() - start) / 1000));
          totalSec += sec;
          wordsRead += words;
          const picked = btn.textContent;
          const right = picked === p.ans;
          if (right) { correct++; btn.classList.add('is-right'); }
          else {
            btn.classList.add('is-wrong');
            host.querySelectorAll('[data-i]').forEach(b => { if (b.textContent === p.ans) b.classList.add('is-right'); });
          }
          if (typeof AudioEngine !== 'undefined') { try { AudioEngine.play(right ? 'chime' : 'boing'); } catch (_) {} }

          const wpm = Math.round((words / sec) * 60);
          note.innerHTML = '<div class="ag__note' + (right ? '' : ' is-bad') + '">' +
            '<b>' + (right ? agPraise() : agSorry()) + '</b> ' +
            (right ? '' : agSay({ child: 'الْإِجَابَةُ الصَّحِيحَة: ', adult: 'الإجابة الصحيحة: ' })) + p.ans +
            '<br>' + agSay({ child: 'قَرَأْتَ فِي ', adult: 'الزمن: ' }) + agAr(sec) + ' ث — ' + agAr(wpm) + ' كلمة/دقيقة' +
            '</div>' +
            '<div class="ag__actions"><button type="button" class="ag__btn" id="ag-next">' +
            (idx + 1 >= queue.length ? 'النَّتِيجَة' : 'التَّالِي') + '</button></div>';
          host.querySelector('#ag-next').addEventListener('click', () => { idx++; render(); });
        });
      });
    }

    function finish() {
      const avg = queue.length ? Math.round(totalSec / queue.length) : 0;
      const wpm = totalSec ? Math.round((wordsRead / totalSec) * 60) : 0;
      const rec = AdultRecords.put(GAME, avg, 'min');
      agResult(host, {
        title: agSay({ child: 'خَلَصَتِ الْقِرَاءَة!', adult: 'نِهَايَةُ الْجَوْلَة' }),
        score: correct + ' مِنْ ' + queue.length,
        lines: [
          'مُتَوَسِّطُ الزَّمَن: ' + avg + ' ث لِلْقِطْعَة',
          'سُرْعَةُ الْقِرَاءَة: ' + wpm + ' كَلِمَة/دَقِيقَة',
          agNameLine()
        ].filter(Boolean),
        best: rec ? ('أَسْرَعُ مُتَوَسِّط: ' + rec.best + ' ث — عَدَدُ الْجَوْلَات: ' + rec.plays) : '',
        onAgain: () => { queue = agShuffle(ADULT_PASSAGES[tier] || ADULT_PASSAGES[1]).slice(0, TOTAL); idx = 0; correct = 0; totalSec = 0; wordsRead = 0; render(); }
      });
    }

    agOnExit(() => { idx = queue.length; stopTick(); });
    render();
  }

  agRegister(GAME, launch);
})();
