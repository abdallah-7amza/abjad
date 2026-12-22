/* ============================================================
   لعبة أطعم الحيوان
   الملف: js/games/g10-02-feed.js
   ============================================================ */
'use strict';
  // ---------- GAME 2: أَطْعِمِ الْحَيَوَانَ (Feed Animal) ----------
  function launchG2(tier = 'easy') {
    const host = g10OpenStage();
    const animals = [{ e: '🐰', n: 'الأرنب' }, { e: '🐱', n: 'القطة' }, { e: '🐻', n: 'الدب' }];
    let score = 0, token = 0;
    const render = () => {
      const my = ++token;
      const ani = g10Pick(animals);
      const targetCh = g10Pick(g10Chars);
      const targetForm = tier === 'pro' ? g10Pick(g10HarakaForms.slice(0, 3)) : null;
      let opts = [];
      if (tier === 'pro') {
        opts = g10Shuf(g10HarakaForms.slice(0, 3)).map(f => ({ id: f.key, label: targetCh + f.mark, ch: targetCh, form: f.key, ok: f.key === targetForm.key }));
      } else {
        const cands = g10Shuf(g10Chars.filter(c => c !== targetCh && (tier !== 'easy' || !g10SameFamily(c, targetCh)))).slice(0, 2);
        opts = g10Shuf([targetCh, ...cands]).map(c => ({ id: c, label: c, ch: c, ok: c === targetCh }));
      }
      const speakTarget = () => g10SpeakLock(cb => targetForm ? AudioEngine.playHarakat(targetCh, targetForm.key, cb) : AudioEngine.playLetterOnly(targetCh, cb));
      g10ReplayFn = speakTarget;
      host.innerHTML = `
        <div dir="rtl" class="text-center">
          <h3 class="text-2xl font-extrabold text-[#831843] mb-2">🐰 أَطْعِمِ الْحَيَوَانَ</h3>
          ${g10TierBar(tier, launchG2, { easy: '🟢 ٣–٥ سنوات', mid: '🟡 ٥–٦ سنوات', pro: '🔴 الحركات' })}
          <div class="inline-block px-4 py-1 rounded-full bg-[#FCE7F3] border-2 border-[#DB2777] font-extrabold text-sm mb-3">⭐ ${score} • اضغط على ${ani.n} لسماع الصوت</div>
          <div>
            <button id="g2-animal" type="button" class="mx-auto w-36 h-36 rounded-full bg-[#FFFDF7] border-4 border-[#DB2777] shadow-lg flex flex-col items-center justify-center cursor-pointer active:scale-95">
              <span id="g2-face" class="text-7xl leading-none">${ani.e}</span>
              <span class="text-xs font-extrabold text-[#9D174D] mt-1">🔊 اسْمَعْنِي</span>
            </button>
          </div>
          <p class="text-sm font-bold text-[#5C4B3F] my-3">أَعْطِ ${ani.n} الطَّبَقَ الَّذِي يَحْمِلُ الصَّوْتَ الصَّحِيحَ!</p>
          <div class="grid grid-cols-3 gap-3 max-w-lg mx-auto">
            ${opts.map((o, idx) => `
              <button type="button" data-i="${idx}" class="g10-card-btn flex flex-col items-center justify-center py-4 px-2" style="background:#FFFDF7;">
                <span class="g10-ar text-5xl sm:text-6xl font-black text-[#2E221B]">${o.label}</span>
              </button>`).join('')}
          </div>
        </div>`;
      g10WireTiers(host, t => { tier = t; render(); });
      host.querySelector('#g2-animal').addEventListener('click', speakTarget);
      let locked = false;
      host.querySelectorAll('[data-i]').forEach(btn => btn.addEventListener('click', () => {
        if (locked) return;
        const o = opts[+btn.dataset.i];
        if (o.ok) {
          locked = true; score++; g10Tick(targetCh, true);
          btn.style.background = '#DCFCE7'; btn.style.borderColor = '#15803D'; btn.classList.add('g10-pop');
          const f = host.querySelector('#g2-face'); if (f) { f.textContent = '😋'; f.classList.add('g10-pop'); }
          AudioEngine.play('win');
          g10SpeakLock(cb => targetForm ? AudioEngine.playHarakat(targetCh, targetForm.key, cb) : AudioEngine.playLetterOnly(targetCh, cb), () => {
            if (my === token) setTimeout(() => { if (my === token) render(); }, 400);
          });
        } else {
          btn.classList.remove('g10-shake'); void btn.offsetWidth; btn.classList.add('g10-shake');
          btn.style.opacity = '0.45'; AudioEngine.play('wrong'); g10Tick(targetCh, false); speakTarget();
        }
      }));
      speakTarget();
    };
    render();
    g10ActiveCleanup = () => { token++; };
  }
