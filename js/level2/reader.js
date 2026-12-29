/* ============================================================
   المستوى الثاني: قارئ الجمل
   الملف: js/level2/reader.js
   ============================================================ */
'use strict';
  function openL2Reader() {
    const st = l2EnterStage();
    if (!st) return;
    let idx = 0, score = 0;
    const render = () => {
      const s = L2_SENTENCES[idx % L2_SENTENCES.length];
      const disp = l2Tashkeel === 'full' ? s.full : l2Tashkeel === 'smart' ? s.smart : s.plain;
      const opts = s.opts.slice().sort(() => Math.random() - 0.5);
      st.innerHTML = `
        <div dir="rtl" class="text-center">
          <div class="flex justify-between items-center flex-wrap gap-2 mb-3">
            <span class="font-extrabold text-[#14532D] text-lg">📖 قَارِئُ الْجُمَلِ (${idx + 1} / ${L2_SENTENCES.length})</span>
            <span class="px-3 py-1 rounded-full bg-[#DCFCE7] border-2 border-[#15803D] text-xs font-extrabold">⭐ ${score}</span>
          </div>
          <div class="flex justify-center flex-wrap gap-1.5 mb-3">
            <button type="button" data-tk="full" class="l2-pill ${l2Tashkeel==='full'?'active':''}">تشكيل كامل</button>
            <button type="button" data-tk="smart" class="l2-pill ${l2Tashkeel==='smart'?'active':''}">تشكيل جزئي ذكي</button>
            <button type="button" data-tk="plain" class="l2-pill ${l2Tashkeel==='plain'?'active':''}">بدون تشكيل</button>
          </div>
          <button id="l2r-sent-btn" type="button" class="w-full max-w-xl mx-auto p-4 rounded-2xl bg-[#FFFDF7] border-4 border-[#15803D] cursor-pointer active:scale-98 mb-3">
            <div class="l2-sent-box">${disp}</div>
            <div class="text-xs font-extrabold text-[#15803D] mt-1">🔊 اِضْغَطْ لِسَمَاعِ الْجُمْلَةِ كَامِلَةً (صَوْتٌ نَقِيٌّ)</div>
          </button>
          <div class="text-base font-extrabold text-[#312E81] mb-2">${s.q}</div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 max-w-xl mx-auto">
            ${opts.map(o => `<button type="button" data-ans="${o}" class="g10-card-btn py-3 px-3 text-xl font-extrabold text-[#1E1B4B]">${o}</button>`).join('')}
          </div>
        </div>`;
      st.querySelectorAll('[data-tk]').forEach(b => b.addEventListener('click', () => {
        l2Tashkeel = b.dataset.tk;
        localStorage.setItem('maghamra_l2_tashkeel', l2Tashkeel);
        AudioEngine.play('pop'); render();
      }));
      st.querySelector('#l2r-sent-btn').addEventListener('click', () => l2PlaySentence(idx % L2_SENTENCES.length));
      let locked = false;
      st.querySelectorAll('[data-ans]').forEach(b => b.addEventListener('click', () => {
        if (locked) return;
        if (b.dataset.ans === s.ans) {
          locked = true; score++; l2Reward('ممتاز في قارئ الجمل! 📖', { key: 'l2:reader:' + (s.id || s.ans || idx) });
          b.style.background = '#DCFCE7'; b.style.borderColor = '#15803D';
          AudioEngine.play('win');
          l2PlaySentence(idx % L2_SENTENCES.length, () => setTimeout(() => { idx = (idx + 1) % L2_SENTENCES.length; render(); }, 450));
        } else {
          b.style.background = '#FEE2E2'; b.style.borderColor = '#DC2626';
          AudioEngine.play('wrong');
          l2PlaySentence(idx % L2_SENTENCES.length);
        }
      }));
      l2PlaySentence(idx % L2_SENTENCES.length);
    };
    render();
  }

  // ---- Quick 60-Second Placement Check (5 questions) ----
