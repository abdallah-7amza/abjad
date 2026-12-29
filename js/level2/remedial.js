/* ============================================================
   المستوى الثاني: الجلسة العلاجية
   الملف: js/level2/remedial.js
   ============================================================ */
'use strict';
  function openL2Remedial(targetRule) {
    const st = l2EnterStage();
    if (!st) return;
    const rule = targetRule === 'dictation' ? 'all' : (targetRule || l2GetWeakestRule() || 'all');
    const srSet = new Set(Object.keys(l2SR));
    let pool = L2_TRAPS.filter(x => (rule === 'all' || x.rule === rule) && NB_WORDS_MAP[x.w]);
    // Put Spaced-Repetition missed words FIRST!
    const prioritized = [...pool.filter(x => srSet.has(x.w)), ...pool.filter(x => !srSet.has(x.w))];
    const session = prioritized.slice(0, 5);
    if (!session.length) return openL2Traps('all');
    const ruleTitle = L2_RULE_META[rule]?.name || 'أهم فخاخ الإملاء';
    let idx = 0, hits = 0;

    const render = () => {
      if (idx >= session.length) {
        st.innerHTML = `
          <div dir="rtl" class="text-center py-4">
            <div class="text-5xl mb-2">🏅</div>
            <h3 class="text-2xl font-extrabold text-[#14532D] mb-2">أَتْمَمْتَ الْجَلْسَةَ الْعِلَاجِيَّةَ!</h3>
            <p class="font-bold text-[#312E81] mb-4">النَّتِيجَةُ: ${hits} / ${session.length} فِي «${ruleTitle}»</p>
            <div class="flex justify-center gap-2 flex-wrap">
              <button id="l2rem-rep" type="button" class="sb-btn px-5 py-2.5 text-sm" style="--btn-bg:#0284C7;--btn-lip:#0C4A6E;--btn-ink:#fff;">📊 عَرْضُ التَّقْرِيرِ</button>
              <button id="l2rem-again" type="button" class="sb-btn px-5 py-2.5 text-sm" style="--btn-bg:#15803D;--btn-lip:#14532D;--btn-ink:#fff;">🔁 جَلْسَةٌ جَدِيدَةٌ</button>
            </div>
          </div>`;
        st.querySelector('#l2rem-rep').addEventListener('click', openL2Report);
        st.querySelector('#l2rem-again').addEventListener('click', () => openL2Remedial(rule));
        return;
      }
      const item = session[idx];
      const opts = item.opts.slice().sort(() => Math.random() - 0.5);
      const correctAns = item.rule === 'lam' ? item.opts[0] : item.w;
      const speak = () => AudioEngine.playNBWord(item.w);
      st.innerHTML = `
        <div dir="rtl" class="text-center">
          <div class="flex justify-between items-center flex-wrap gap-2 mb-2">
            <span class="font-extrabold text-[#7F1D1D] text-base sm:text-lg">🎯 جلسة علاجية: ${ruleTitle}</span>
            <span class="px-3 py-1 rounded-full bg-[#FEE2E2] border-2 border-[#DC2626] text-xs font-extrabold">${idx + 1} / ${session.length}</span>
          </div>
          <button id="l2rm-hear" type="button" class="sb-btn px-7 py-3 text-lg mb-3" style="--btn-bg:#DC2626;--btn-lip:#7F1D1D;--btn-ink:#fff;">🔊 اِسْمَعِ الْكَلِمَةَ</button>
          <p class="text-xs sm:text-sm font-bold text-[#5C4B3F] mb-3">${item.rule === 'lam' ? 'هَلِ اللَّامُ شَمْسِيَّةٌ أَمْ قَمَرِيَّةٌ؟' : 'اِخْتَرِ الْكِتَابَةَ الصَّحِيحَةَ:'}</p>
          <div class="grid ${opts.length === 3 ? 'grid-cols-3' : 'grid-cols-2'} gap-3 max-w-lg mx-auto mb-3">
            ${opts.map(o => `<button type="button" data-o="${o}" class="g10-card-btn g10-ar py-4 px-2 text-2xl sm:text-3xl font-black text-[#1E1B4B]">${o}</button>`).join('')}
          </div>
          <div id="l2rm-tip" class="hidden max-w-lg mx-auto p-3 rounded-2xl text-sm font-extrabold"></div>
        </div>`;
      st.querySelector('#l2rm-hear').addEventListener('click', speak);
      const tipBox = st.querySelector('#l2rm-tip');
      let locked = false;
      st.querySelectorAll('[data-o]').forEach(b => b.addEventListener('click', () => {
        if (locked) return;
        const ok = b.dataset.o === correctAns;
        tipBox.classList.remove('hidden');
        if (ok) {
          locked = true; hits++; l2MarkHit(item.w); l2Reward('تقدّم رائع في الجلسة العلاجية! 🎯', { key: 'l2:rem:' + item.w });
          b.style.background = '#DCFCE7'; b.style.borderColor = '#15803D';
          tipBox.className = 'max-w-lg mx-auto p-3 rounded-2xl text-sm font-extrabold bg-[#DCFCE7] border-2 border-[#15803D] text-[#14532D]';
          tipBox.innerHTML = `✓ أَحْسَنْتَ! ${item.tip}`;
          AudioEngine.play('win');
          setTimeout(() => { idx++; render(); }, 1400);
        } else {
          l2MarkMiss(item.w); l2LogErr(item.rule);
          b.style.background = '#FEE2E2'; b.style.borderColor = '#DC2626';
          tipBox.className = 'max-w-lg mx-auto p-3 rounded-2xl text-sm font-extrabold bg-[#FEF3C7] border-2 border-[#D97706] text-[#78350F]';
          tipBox.innerHTML = `💡 ${item.tip}`;
          AudioEngine.play('wrong'); speak();
        }
      }));
      speak();
    };
    render();
  }

  document.getElementById('l2-open-report')?.addEventListener('click', () => { AudioEngine.play('pop'); openL2Report(); });
  document.getElementById('l2-open-remedial')?.addEventListener('click', () => { AudioEngine.play('pop'); openL2Remedial(null); });
/* L2P4_JS_END */
