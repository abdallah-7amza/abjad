/* ============================================================
   المستوى الثاني: صياد الفخاخ
   الملف: js/level2/traps.js
   ============================================================ */
'use strict';
  function openL2Traps(filterRule = 'all', scopedOpts = null) {
    const st = l2EnterStage();
    if (!st) return;
    const ruleNames = { all:'الكل (60)', tanween:'النون أم التنوين', ta:'ة / هـ / ت', lam:'الشمسية / القمرية', pairs:'المفخّم والمرقّق' };
    let score = 0, idx = 0;
    const render = () => {
      const pool = L2_TRAPS.filter(x => (filterRule === 'all' || x.rule === filterRule) && NB_WORDS_MAP[x.w]);
      const item = pool[idx % pool.length];
      const opts = item.opts.slice().sort(() => Math.random() - 0.5);
      const speak = () => AudioEngine.playNBWord(item.w);
      st.innerHTML = `
        <div dir="rtl" class="text-center">
          <div class="flex justify-between items-center flex-wrap gap-2 mb-2">
            <span class="font-extrabold text-[#831843] text-lg">🪤 ${scopedOpts && scopedOpts.title ? `فخاخ: ${scopedOpts.title}` : 'صَيَّادُ فِخَاخِ الْإِمْلَاءِ'}</span>
            ${scopedOpts && scopedOpts.onBack ? `<button id="l2tr-back-lesson" type="button" class="l2t-speed-pill">→ العودة للدرس</button>` : ''}
            <span class="px-3 py-1 rounded-full bg-[#FCE7F3] border-2 border-[#DB2777] text-xs font-extrabold">⭐ ${score}</span>
          </div>
          <div class="flex flex-wrap justify-center gap-1.5 mb-3">
            ${Object.entries(ruleNames).map(([k, v]) => `<button type="button" data-rf="${k}" class="l2-pill ${filterRule===k?'active':''}">${v}</button>`).join('')}
          </div>
          <button id="l2tr-hear" type="button" class="sb-btn px-7 py-3 text-xl mb-3" style="--btn-bg:#DB2777;--btn-lip:#831843;--btn-ink:#fff;">🔊 اِسْمَعِ الْكَلِمَةَ بِدِقَّةٍ</button>
          <p class="text-sm font-bold text-[#5C4B3F] mb-3">${item.rule === 'lam' ? 'هَلِ اللَّامُ شَمْسِيَّةٌ أَمْ قَمَرِيَّةٌ؟' : 'اِخْتَرِ الْكِتَابَةَ الْإِمْلَائِيَّةَ الصَّحِيحَةَ:'}</p>
          <div class="grid ${opts.length === 3 ? 'grid-cols-3' : 'grid-cols-2'} gap-3 max-w-lg mx-auto mb-3">
            ${opts.map(o => `<button type="button" data-o="${o}" class="g10-card-btn g10-ar py-4 px-2 text-2xl sm:text-3xl font-black text-[#1E1B4B]">${o}</button>`).join('')}
          </div>
          <div id="l2tr-tip" class="hidden max-w-lg mx-auto p-3 rounded-2xl text-sm font-extrabold"></div>
        </div>`;
      st.querySelectorAll('[data-rf]').forEach(b => b.addEventListener('click', () => { filterRule = b.dataset.rf; idx = 0; AudioEngine.play('pop'); render(); }));
      st.querySelector('#l2tr-back-lesson')?.addEventListener('click', () => { AudioEngine.play('pop'); scopedOpts.onBack(); });
      st.querySelector('#l2tr-hear').addEventListener('click', speak);
      const tipBox = st.querySelector('#l2tr-tip');
      let locked = false;
      const correctAns = item.rule === 'lam' ? item.opts[0] : item.w;
      st.querySelectorAll('[data-o]').forEach(b => b.addEventListener('click', () => {
        if (locked) return;
        const ok = b.dataset.o === correctAns;
        tipBox.classList.remove('hidden');
        if (ok) {
          locked = true; score++; l2MarkHit(item.w); l2Reward('أحسنت في صيّاد فخاخ الإملاء! 🪤', { key: 'l2:traps:' + item.w });
          b.style.background = '#DCFCE7'; b.style.borderColor = '#15803D';
          tipBox.className = 'max-w-lg mx-auto p-3 rounded-2xl text-sm font-extrabold bg-[#DCFCE7] border-2 border-[#15803D] text-[#14532D]';
          tipBox.innerHTML = `✓ أَحْسَنْتَ! ${item.tip}`;
          AudioEngine.play('win');
          setTimeout(() => { idx++; render(); }, 1700);
        } else {
          l2MarkMiss(item.w); l2LogErr(item.rule);
          b.style.background = '#FEE2E2'; b.style.borderColor = '#DC2626';
          tipBox.className = 'max-w-lg mx-auto p-3 rounded-2xl text-sm font-extrabold bg-[#FEF3C7] border-2 border-[#D97706] text-[#78350F]';
          tipBox.innerHTML = `💡 حَاوِلْ ثَانِيَةً: ${item.tip}`;
          AudioEngine.play('wrong');
          speak();
        }
      }));
      speak();
    };
    render();
  }

  document.getElementById('l2-open-dictation')?.addEventListener('click', () => { AudioEngine.play('pop'); openL2Dictation(); });
  document.getElementById('l2-open-traps')?.addEventListener('click', () => { AudioEngine.play('pop'); openL2Traps('all'); });
/* L2P3_JS_END */
