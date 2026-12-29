/* ============================================================
   لعبة مقياس المد
   الملف: js/games/g10-05-madd-meter.js
   ============================================================ */
'use strict';
  // ---------- GAME 5: مِقْيَاسُ الْمَدِّ (Short vs Long Madd Meter) ----------
  function launchG5(tier = 'easy') {
    const host = g10OpenStage();
    const pairs = [
      { s: 'fatha', l: 'madd_a', sLbl: 'فَتْحَة', lLbl: 'مَدّ أَلِف', sMark: '\u064E', lMark: '\u064Eا' },
      { s: 'damma', l: 'madd_w', sLbl: 'ضَمَّة', lLbl: 'مَدّ وَاو', sMark: '\u064F', lMark: '\u064Fو' },
      { s: 'kasra', l: 'madd_y', sLbl: 'كَسْرَة', lLbl: 'مَدّ يَاء', sMark: '\u0650', lMark: '\u0650ي' }
    ];
    let score = 0, streak = 0, token = 0;
    const render = () => {
      const my = ++token;
      const ch = g10Pick(g10Chars.slice(0, 22));
      const p = tier === 'easy' ? pairs[0] : g10Pick(pairs);
      const isLong = Math.random() < 0.5;
      const targetForm = isLong ? p.l : p.s;
      const speakTarget = () => g10SpeakLock(cb => AudioEngine.playHarakat(ch, targetForm, cb));
      g10ReplayFn = speakTarget;
      let locked = false, holdStart = 0;
      host.innerHTML = `
        <div dir="rtl" class="text-center">
          <h3 class="text-2xl font-extrabold text-[#134E4A] mb-2">📏 مِقْيَاسُ الْمَدِّ</h3>
          ${g10TierBar(tier, launchG5, { easy: '🟢 فتح / مد ألف', mid: '🟡 كل الحركات', pro: '🔴 اضغط واستمر' })}
          <div class="flex justify-center gap-3 mb-3 text-sm font-extrabold">
            <span class="px-3 py-1 rounded-full bg-[#CCFBF1] border-2 border-[#0D9488]">⭐ ${arNum(score)}</span>
            <span class="px-3 py-1 rounded-full bg-[#FEF3C7] border-2 border-[#D97706]">🔥 ${streak}</span>
          </div>
          <div class="max-w-sm mx-auto bg-[#FFF8EC] border-4 border-[#0D9488] rounded-3xl p-4 mb-4">
            <div id="g5-reveal" class="g10-ar text-6xl font-black text-[#0F172A] min-h-[76px] flex items-center justify-center mb-2">؟</div>
            <div class="grid grid-cols-2 gap-2" dir="rtl">
              <div id="g5-b1" class="g10-beat"></div>
              <div id="g5-b2" class="g10-beat"></div>
            </div>
            <div class="flex justify-between text-xs font-extrabold text-[#5C4B3F] mt-1 px-1"><span>حَرَكَة قَصِيرَة (١)</span><span>مَدّ طَوِيل (٢)</span></div>
          </div>
          <button id="g5-listen" type="button" class="sb-btn px-6 py-2.5 text-lg mb-4" style="--btn-bg:#0D9488;--btn-lip:#134E4A;--btn-ink:#fff;">🔊 اِسْمَعِ الصَّوْتَ</button>
          ${tier === 'pro' ? `
            <div><button id="g5-hold" type="button" class="mx-auto w-60 h-20 rounded-3xl bg-[#0F766E] text-white text-xl font-extrabold border-4 border-[#134E4A] shadow-lg touch-none select-none cursor-pointer">اِضْغَطْ بِقَدْرِ طُولِ الصَّوْتِ</button></div>
            <p class="text-xs font-bold text-[#5C4B3F] mt-2">نقرة قصيرة = حركة قصيرة • ضغطة أطول = مدّ طويل</p>
          ` : `
            <div class="grid grid-cols-2 gap-3 max-w-md mx-auto">
              <button type="button" data-len="1" class="g10-card-btn py-4 text-xl font-extrabold text-[#B45309]" style="background:#FEF3C7;border-color:#B45309;">١ • قَصِيرَة</button>
              <button type="button" data-len="2" class="g10-card-btn py-4 text-xl font-extrabold text-[#0F766E]" style="background:#CCFBF1;border-color:#0D9488;">٢ • مَدّ طَوِيل</button>
            </div>
          `}
        </div>`;
      g10WireTiers(host, t => { tier = t; render(); });
      host.querySelector('#g5-listen').addEventListener('click', speakTarget);
      const b1 = host.querySelector('#g5-b1'), b2 = host.querySelector('#g5-b2'), rev = host.querySelector('#g5-reveal');
      const evaluate = len => {
        if (locked) return; locked = true;
        const ok = (len === 2) === isLong;
        if (ok) { score++; streak++; AudioEngine.play('win'); g10Tick(g10StripMarks(targetForm)[0], true); } else { streak = 0; AudioEngine.play('wrong'); g10Tick(g10StripMarks(targetForm)[0], false); }
        rev.innerHTML = `<span class="${ok ? 'text-[#15803D]' : 'text-[#DC2626]'}">${ch + (isLong ? p.lMark : p.sMark)}</span>`;
        b1.className = 'g10-beat ' + (isLong ? 'on-long' : 'on-short');
        b2.className = 'g10-beat ' + (isLong ? 'on-long' : '');
        AudioEngine.playSequence([
          { type: 'fn', run: () => { rev.textContent = ch + p.sMark; b1.className = 'g10-beat on-short'; b2.className = 'g10-beat'; } },
          { type: 'harakat', ch, form: p.s },
          { type: 'pause', ms: 320 },
          { type: 'fn', run: () => { rev.textContent = ch + p.lMark; b1.className = 'g10-beat on-long'; b2.className = 'g10-beat on-long'; } },
          { type: 'harakat', ch, form: p.l }
        ], () => { if (my === token) setTimeout(() => { if (my === token) render(); }, 600); });
      };
      host.querySelectorAll('[data-len]').forEach(btn => btn.addEventListener('click', () => evaluate(+btn.dataset.len)));
      const holdBtn = host.querySelector('#g5-hold');
      if (holdBtn) {
        holdBtn.addEventListener('pointerdown', e => { e.preventDefault(); holdStart = performance.now(); holdBtn.style.transform = 'scale(0.95)'; });
        holdBtn.addEventListener('pointerup', () => {
          holdBtn.style.transform = '';
          const dur = performance.now() - holdStart;
          evaluate(dur >= 360 ? 2 : 1);
        });
      }
      speakTarget();
    };
    render();
    g10ActiveCleanup = () => { token++; };
  }
