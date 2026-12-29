/* ============================================================
   لعبة الذاكرة الذكية
   الملف: js/games/g10-06-memory.js
   ============================================================ */
'use strict';
  // ---------- GAME 6: ذَاكِرَةُ الْحُرُوفِ الذَّكِيَّةُ (Smart Memory) ----------
  function launchG6(tier = 'easy') {
    const host = g10OpenStage();
    const pairs = tier === 'easy' ? 3 : tier === 'mid' ? 6 : 8;
    const cols = tier === 'easy' ? 'grid-cols-3' : 'grid-cols-4';
    const picked = [];
    for (const c of g10Shuf(g10Chars)) {
      if (picked.length >= pairs) break;
      if (tier === 'easy' && picked.some(p => g10SameFamily(p, c))) continue;
      picked.push(c);
    }
    let deck = [];
    picked.forEach(c => {
      deck.push({ key: c, label: c, speak: cb => AudioEngine.playLetterOnly(c, cb) });
      if (tier === 'easy') {
        deck.push({ key: c, label: c, speak: cb => AudioEngine.playLetterOnly(c, cb) });
      } else if (tier === 'mid') {
        const pk = g10Pick(['i', 'm', 'f']);
        deck.push({ key: c, label: LETTER_FORMS[c]?.[pk] || c, speak: cb => AudioEngine.playLetterOnly(c, cb) });
      } else {
        const f = g10Pick(g10HarakaForms.slice(0, 3));
        deck.push({ key: c, label: c + f.mark, speak: cb => AudioEngine.playHarakat(c, f.key, cb) });
      }
    });
    deck = g10Shuf(deck);
    let first = null, locked = false, matched = 0, moves = 0;
    g10ReplayFn = () => { if (first) first.data.speak(); };
    host.innerHTML = `
      <div dir="rtl" class="text-center">
        <h3 class="text-2xl font-extrabold text-[#4C1D95] mb-2">🃏 ذَاكِرَةُ الْحُرُوفِ الذَّكِيَّةُ</h3>
        ${g10TierBar(tier, launchG6, { easy: '🟢 ٣×٢ (٣+)', mid: '🟡 ٤×٣ (أشكال)', pro: '🔴 ٤×٤ (حركات)' })}
        <div class="flex justify-center gap-3 mb-3 text-sm font-extrabold">
          <span id="g6-moves" class="px-3 py-1 rounded-full bg-[#EDE9FE] border-2 border-[#7C3AED]">المَحاولات: 0</span>
          <span id="g6-pairs" class="px-3 py-1 rounded-full bg-[#DCFCE7] border-2 border-[#15803D]">0 / ${pairs}</span>
        </div>
        <div class="grid ${cols} gap-2.5 max-w-md mx-auto" id="g6-board">
          ${deck.map((_, i) => `<button type="button" data-i="${i}" class="g10-mem-card g10-mem-back g10-ar text-3xl sm:text-4xl">؟</button>`).join('')}
        </div>
      </div>`;
    g10WireTiers(host, t => launchG6(t));
    host.querySelectorAll('#g6-board button').forEach(btn => btn.addEventListener('click', () => {
      if (locked || btn.dataset.done || (first && first.el === btn)) return;
      const data = deck[+btn.dataset.i];
      btn.className = 'g10-mem-card g10-mem-front g10-ar text-3xl sm:text-5xl';
      btn.textContent = data.label;
      g10SpeakLock(cb => data.speak(cb));
      if (!first) { first = { el: btn, data }; return; }
      moves++; host.querySelector('#g6-moves').textContent = 'المَحاولات: ' + moves;
      if (first.data.key === data.key) {
        [first.el, btn].forEach(el => { el.dataset.done = '1'; el.className = 'g10-mem-card g10-mem-matched g10-ar text-3xl sm:text-5xl'; });
        matched++; host.querySelector('#g6-pairs').textContent = arNum(matched) + ' / ' + arNum(pairs); g10Tick(g10StripMarks(String(first.data.label))[0], true);
        AudioEngine.play('pop'); first = null;
        if (matched === pairs) {
          AudioEngine.play('win');
          setTimeout(() => { if (host.querySelector('#g6-board')) showToast('مُمْتَاز! أَكْمَلْتَ الذَّاكِرَةَ فِي ' + moves + ' مُحَاوَلَةً! 🌟', '🎉'); }, 300);
        }
      } else {
        locked = true;
        const prev = first.el; first = null;
        setTimeout(() => {
          [prev, btn].forEach(el => { el.className = 'g10-mem-card g10-mem-back g10-ar text-3xl sm:text-4xl'; el.textContent = '؟'; });
          locked = false;
        }, 850);
      }
    }));
  }
