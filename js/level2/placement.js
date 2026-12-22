/* ============================================================
   المستوى الثاني: اختبار تحديد المستوى
   الملف: js/level2/placement.js
   ============================================================ */
'use strict';
  function openL2Placement() {
    const st = l2EnterStage();
    if (!st) return;
    const qs = [
      { w: 'كَتَبَ', opts: ['كَتَبَ', 'كُتِبَ', 'لَعِبَ'], lvl: 1 },
      { w: 'سَمِعَ', opts: ['سَمِعَ', 'شَرِبَ', 'نَامَ'], lvl: 1 },
      { w: 'قَالَ', opts: ['قَالَ', 'قَلَمٌ', 'قِيلَ'], lvl: 2 },
      { w: 'يَكْتُبُ', opts: ['يَكْتُبُ', 'كَتَبَ', 'كِتَابٌ'], lvl: 2 },
      { w: 'مُعَلِّمٌ', opts: ['مُعَلِّمٌ', 'عَلِمَ', 'مَالٌ'], lvl: 3 },
    ].filter(x => NB_WORDS_MAP[x.w]);
    let i = 0, correct = 0;
    const render = () => {
      if (i >= qs.length) {
        const rec = correct <= 1 ? 1 : correct <= 3 ? 2 : correct === 4 ? 3 : 4;
        l2Level = rec;
        localStorage.setItem('maghamra_l2_level', String(rec));
        l2SyncLevelBar();
        st.innerHTML = `<div dir="rtl" class="text-center py-4"><div class="text-5xl mb-2">🧭</div><h3 class="text-2xl font-extrabold text-[#312E81] mb-2">نَتِيجَةُ التَّقْيِيمِ: ${correct} / ${qs.length}</h3><p class="font-bold text-[#14532D] mb-4">نُرشِّح لَكَ: <b>الْمُسْتَوَى ${rec}</b> — تَمَّ تَفْعِيلُهُ تِلْقَائِيّاً!</p><button id="l2p-go" type="button" class="sb-btn px-6 py-2.5 text-lg" style="--btn-bg:#312E81;--btn-lip:#1E1B4B;--btn-ink:#FDE047;">اِبْدَأِ التَّدْرِيبَ الْآنَ 🚀</button></div>`;
        st.querySelector('#l2p-go')?.addEventListener('click', openL2Train);
        return;
      }
      const q = qs[i];
      const opts = q.opts.slice().sort(() => Math.random() - 0.5);
      st.innerHTML = `<div dir="rtl" class="text-center"><h3 class="text-xl font-extrabold text-[#92400E] mb-2">🧭 تَحْدِيدُ الْمُسْتَوَى (${i + 1} / ${qs.length})</h3><button id="l2p-hear" type="button" class="sb-btn px-6 py-3 text-lg mb-4" style="--btn-bg:#312E81;--btn-lip:#1E1B4B;--btn-ink:#FDE047;">🔊 اِسْمَعِ الْكَلِمَةَ</button><div class="grid grid-cols-3 gap-2.5 max-w-md mx-auto">${opts.map(o => `<button type="button" data-o="${o}" class="g10-card-btn g10-ar py-3 text-3xl font-black">${o}</button>`).join('')}</div></div>`;
      st.querySelector('#l2p-hear').addEventListener('click', () => AudioEngine.playNBWord(q.w));
      st.querySelectorAll('[data-o]').forEach(b => b.addEventListener('click', () => {
        if (b.dataset.o === q.w) { correct++; AudioEngine.play('win'); } else { AudioEngine.play('wrong'); }
        i++; setTimeout(render, 350);
      }));
      AudioEngine.playNBWord(q.w);
    };
    render();
  }

  document.getElementById('l2-open-train')?.addEventListener('click', () => { AudioEngine.play('pop'); openL2Train(); });
  document.getElementById('l2-open-reader')?.addEventListener('click', () => { AudioEngine.play('pop'); openL2Reader(); });
  document.getElementById('l2-btn-place')?.addEventListener('click', () => { AudioEngine.play('pop'); openL2Placement(); });
  l2SyncLevelBar();
/* L2_JS_END */
