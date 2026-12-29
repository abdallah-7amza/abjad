/* ============================================================
   لعبة محقق التشكيل
   الملف: js/games/g10-08-rule-detective.js
   ============================================================ */
'use strict';
  // ---------- GAME 8: مُحَقِّقُ التَّشْكِيلِ (Rule Detective) ----------
  function launchG8(tier = 'easy', bank = 'books') {
    const host = g10OpenStage();
    let score = 0, streak = 0, token = 0;
    const render = () => {
      const my = ++token;
      const pool = bank === 'quran' ? g10QAll() : g10NBAll();
      const targetCat = g10Pick(['madd', 'tanween', 'sukun', 'shadda']);
      const rightItems = pool.filter(x => x.cat === targetCat);
      const target = g10Pick(rightItems);
      const count = tier === 'easy' ? 4 : 6;
      const others = g10Shuf(pool.filter(x => x.cat !== targetCat)).slice(0, count - 1);
      const opts = g10Shuf([target, ...others]);
      g10ReplayFn = () => g10SpeakLock(cb => AudioEngine.playNBWord(target.word, cb));
      host.innerHTML = `
        <div dir="rtl" class="text-center">
          <h3 class="text-2xl font-extrabold text-[#14532D] mb-2">🔎 مُحَقِّقُ التَّشْكِيلِ</h3>
          ${g10TierBar(tier, t => launchG8(t, bank), { easy: '🟢 ٢×٢ سهل', mid: '🟡 ٢×٣ متوسط', pro: '🔴 قرآن متقدم' })}
          <div class="flex justify-center gap-2 mb-3 flex-wrap">
            <button id="g8-bank" type="button" class="px-3.5 py-1 rounded-full font-extrabold text-xs border-2 border-[#14532D] cursor-pointer ${bank === 'quran' ? 'bg-[#DCFCE7] text-[#14532D]' : 'bg-[#FEF3C7] text-[#78350F]'}">${bank === 'quran' ? '🕌 أَمْثِلَةُ الْقُرْآنِ' : '📚 نُورُ الْبَيَانِ وَفَتْحُ الرَّحْمٰنِ'}</button>
            <span class="px-3 py-1 rounded-full bg-[#DCFCE7] border-2 border-[#15803D] font-extrabold text-xs">⭐ ${arNum(score)}</span>
            <span class="px-3 py-1 rounded-full bg-[#FEF3C7] border-2 border-[#D97706] font-extrabold text-xs">🔥 ${streak}</span>
          </div>
          <div class="max-w-md mx-auto mb-3 p-3 rounded-2xl bg-[#FFF8EC] border-3 border-[#15803D] text-lg font-extrabold text-[#14532D]">
            أَيْنَ الْكَلِمَةُ الَّتِي فِيهَا <span class="px-2 py-0.5 rounded-lg bg-[#DCFCE7] text-[#15803D]">${g10RuleLabels[targetCat]}</span> ؟
          </div>
          <div class="grid grid-cols-2 ${count === 6 ? 'sm:grid-cols-3' : ''} gap-3 max-w-xl mx-auto">
            ${opts.map((o, i) => `
              <button type="button" data-i="${i}" class="g10-card-btn py-3 px-2 flex flex-col items-center justify-center">
                <span class="g10-ar text-3xl sm:text-4xl font-black text-[#111827]">${o.word}</span>
                <span class="text-[11px] font-bold text-[#166534] hidden" data-sub="${i}">${o.src === 'quran' ? '📖 ' + o.sub : g10RuleLabels[o.cat]}</span>
              </button>`).join('')}
          </div>
        </div>`;
      g10WireTiers(host, t => { tier = t; if (t === 'pro') bank = 'quran'; render(); });
      host.querySelector('#g8-bank').addEventListener('click', () => { bank = bank === 'quran' ? 'books' : 'quran'; render(); });
      let locked = false;
      host.querySelectorAll('[data-i]').forEach(btn => btn.addEventListener('click', () => {
        if (locked) return;
        const idx = +btn.dataset.i;
        const o = opts[idx];
        host.querySelector(`[data-sub="${idx}"]`)?.classList.remove('hidden');
        if (o.word === target.word) {
          locked = true; score += 10; streak++; g10Tick(g10StripMarks(target.word)[0], true);
          btn.style.background = '#DCFCE7'; btn.style.borderColor = '#15803D'; btn.classList.add('g10-pop');
          AudioEngine.play('win');
          g10SpeakLock(cb => AudioEngine.playNBWord(o.word, () => { if (my === token) setTimeout(() => { if (my === token) render(); }, 550); }));
        } else {
          streak = 0; btn.classList.remove('g10-shake'); void btn.offsetWidth; btn.classList.add('g10-shake');
          btn.style.background = '#FEE2E2'; AudioEngine.play('wrong'); g10Tick(g10StripMarks(target.word)[0], false);
          g10SpeakLock(cb => AudioEngine.playNBWord(o.word, cb));
        }
      }));
    };
    render();
    g10ActiveCleanup = () => { token++; };
  }
