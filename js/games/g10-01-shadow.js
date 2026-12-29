/* ============================================================
   لعبة ظل الحرف
   الملف: js/games/g10-01-shadow.js
   ============================================================ */
'use strict';
  // ---------- GAME 1: ظِلُّ الْحَرْفِ (Shadow Match) ----------
  function launchG1(tier = 'easy') {
    const host = g10OpenStage();
    let score = 0, streak = 0, token = 0;
    const render = () => {
      const my = ++token;
      const target = g10Pick(g10Chars);
      let opts = [target];
      const count = tier === 'easy' ? 2 : tier === 'mid' ? 3 : 4;
      const posKey = tier === 'pro' ? g10Pick(['i', 'm', 'f']) : null;
      const formLabel = { i: 'أول الكلمة', m: 'وسط الكلمة', f: 'آخر الكلمة' };
      const disp = ch => posKey ? (LETTER_FORMS[ch]?.[posKey] || ch) : ch;
      let pool = g10Shuf(g10Chars.filter(c => c !== target && (tier !== 'easy' || !g10SameFamily(c, target))));
      while (opts.length < count && pool.length) opts.push(pool.shift());
      opts = g10Shuf(opts);
      const speakTarget = () => g10SpeakLock(cb => AudioEngine.playLetterOnly(target, cb));
      g10ReplayFn = speakTarget;
      host.innerHTML = `
        <div dir="rtl" class="text-center">
          <h3 class="text-2xl font-extrabold text-[#78350F] mb-2">👤 ظِلُّ الْحَرْفِ</h3>
          ${g10TierBar(tier, launchG1, { easy: '🟢 ٣+ سنوات', mid: '🟡 ٥+ سنوات', pro: '🔴 أشكال الحرف' })}
          <div class="flex justify-center gap-3 text-sm font-extrabold mb-3">
            <span class="px-3 py-1 rounded-full bg-[#FEF3C7] border-2 border-[#D97706]">⭐ ${arNum(score)}</span>
            <span class="px-3 py-1 rounded-full bg-[#E0F2FE] border-2 border-[#0284C7]">🔥 ${streak}</span>
            ${posKey ? `<span class="px-3 py-1 rounded-full bg-[#EDE9FE] border-2 border-[#7C3AED]">${formLabel[posKey]}</span>` : ''}
          </div>
          <button id="g1-shadow" type="button" class="mx-auto my-2 w-40 h-40 sm:w-44 sm:h-44 rounded-3xl bg-[#FFF8EC] border-4 border-dashed border-[#D97706] flex items-center justify-center cursor-pointer active:scale-95">
            <span id="g1-glyph" class="g10-shadow-glyph g10-ar text-7xl sm:text-8xl font-black text-[#2E221B]">${disp(target)}</span>
          </button>
          <p class="text-xs font-bold text-[#5C4B3F] mb-3">اضغط على الظل لسماع الحرف، ثم اختر الحرف المطابق!</p>
          <div class="grid ${count === 2 ? 'grid-cols-2' : count === 3 ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-4'} gap-3 max-w-xl mx-auto">
            ${opts.map(c => `<button type="button" data-c="${c}" class="g10-card-btn g10-ar text-5xl sm:text-6xl font-black text-[#2E221B] py-4">${disp(c)}</button>`).join('')}
          </div>
        </div>`;
      g10WireTiers(host, t => { tier = t; render(); });
      host.querySelector('#g1-shadow').addEventListener('click', speakTarget);
      let locked = false;
      host.querySelectorAll('[data-c]').forEach(btn => btn.addEventListener('click', () => {
        if (locked) return;
        if (btn.dataset.c === target) {
          locked = true; score++; streak++; g10Tick(target, true);
          btn.style.background = '#DCFCE7'; btn.style.borderColor = '#15803D'; btn.classList.add('g10-pop');
          const g = host.querySelector('#g1-glyph'); if (g) { g.classList.remove('g10-shadow-glyph'); g.style.color = '#15803D'; }
          AudioEngine.play('win');
          g10SpeakLock(cb => AudioEngine.playLetterOnly(target, cb), () => { if (my === token) setTimeout(() => { if (my === token) render(); }, 350); });
        } else {
          streak = 0; btn.classList.remove('g10-shake'); void btn.offsetWidth; btn.classList.add('g10-shake');
          btn.style.opacity = '0.5'; AudioEngine.play('wrong'); g10Tick(target, false); speakTarget();
        }
      }));
      speakTarget();
    };
    render();
    g10ActiveCleanup = () => { token++; };
  }
