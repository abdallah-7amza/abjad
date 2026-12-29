/* ============================================================
   المستوى الثاني: الإملاء السمعي
   الملف: js/level2/dictation.js
   ============================================================ */
'use strict';

/* L2P3_JS_START */
  // ===== LEVEL 2 PHASE 3: SMART DICTATION BOARD & TRAPS HUNTER (HQ 48kbps) =====
  let l2ErrStats = JSON.parse(localStorage.getItem('maghamra_l2_err') || '{"tanween":0,"ta":0,"lam":0,"pairs":0,"dictation":0}');
  const l2LogErr = k => { l2ErrStats[k] = (l2ErrStats[k] || 0) + 1; localStorage.setItem('maghamra_l2_err', JSON.stringify(l2ErrStats)); };
  const l2StripAr = s => (s || '').replace(/[ً-ٰٟ]/g, '').replace(/[أإآ]/g, 'ا').trim();

  // Smart diagnosis of Arabic spelling mistakes
  function l2Diagnose(typed, target) {
    const t0 = l2StripAr(typed), g0 = l2StripAr(target);
    if (t0 === g0) return 'حروفك صحيحة 100%! تأكّد فقط من موضع التشكيل أو الشدة.';
    if (target.includes('ً') || target.includes('ٌ') || target.includes('ٍ')) {
      if (t0.endsWith('ن') && !g0.endsWith('ن')) return 'انتبه! الصوت الأخير في الكلمة تنوين وليس نوناً أصلية.';
    }
    if (target.includes('ة') && t0.includes('ه')) return 'استخدمتَ هاءً بدلاً من التاء المربوطة (ة) — جرّب نطقها بالضمة!';
    if (target.includes('ة') && t0.includes('ت')) return 'هذه تاء مربوطة (ة) تُنطق هاءً عند الوقف، وليست تاءً مفتوحة!';
    if (target.includes('ه') && t0.includes('ة')) return 'هذه هاء أصلية (هـ) وليست تاءً مربوطة!';
    if (/[صضطظ]/.test(target) && /[سدتذ]/.test(t0)) return 'انتبه للحرف المفخّم (ص / ض / ط / ظ) مقابل المرقّق!';
    if (Math.abs(t0.length - g0.length) === 1 && /[اوي]/.test(g0)) return 'تأكّد من حرف المدّ (ا / و / ي) أو عدم زيادة حرف.';
    return 'قارن الحروف الملوّنة بالأحمر وأعد سماع الكلمة بتركيز.';
  }

  // ---- L2-3: لَوْحَةُ الْإِمْلَاءِ السَّمْعِيِّ ----
  function openL2Dictation(scopedOpts = null) {
    const st = l2EnterStage();
    if (!st) return;
    const kbRows = [
      ['ض','ص','ث','ق','ف','غ','ع','ه','خ','ح','ج','د'],
      ['ش','س','ي','ب','ل','ا','ت','ن','م','ك','ط'],
      ['ئ','ء','ؤ','ر','ى','ة','و','ز','ظ','ذ','أ','إ']
    ];
    let score = 0, streak = 0;
    const pickDictItem = () => {
      if (scopedOpts && Array.isArray(scopedOpts.words) && scopedOpts.words.length) {
        const rev = Array.isArray(scopedOpts.reviewWords) ? scopedOpts.reviewWords : [];
        const useRev = rev.length && Math.random() < 0.2;
        const src = useRev ? rev : scopedOpts.words;
        const w = src[Math.floor(Math.random() * src.length)];
        return { word: w, sub: useRev ? 'مراجعة من درس سابق' : (scopedOpts.title || ''), isReview: useRev };
      }
      const pool = l2GetWordPool();
      return pool[Math.floor(Math.random() * pool.length)];
    };
    const render = () => {
      const item = pickDictItem();
      let val = '';
      const speak = () => AudioEngine.playNBWord(item.word);
      st.innerHTML = `
        <div dir="rtl" class="text-center">
          <div class="flex justify-between items-center flex-wrap gap-2 mb-2">
            <span class="font-extrabold text-[#78350F] text-lg">⌨️ ${scopedOpts && scopedOpts.title ? `إملاء: ${scopedOpts.title}` : 'لَوْحَةُ الْإِمْلَاءِ السَّمْعِيِّ'}</span>
            ${scopedOpts && scopedOpts.onBack ? `<button id="l2d-back-lesson" type="button" class="l2t-speed-pill">→ العودة للدرس</button>` : ''}
            <span class="px-3 py-1 rounded-full bg-[#FEF3C7] border-2 border-[#D97706] text-xs font-extrabold">⭐ ${score} • 🔥 ${streak}</span>
          </div>
          <button id="l2d-hear" type="button" class="sb-btn px-7 py-2.5 text-lg mb-3" style="--btn-bg:#D97706;--btn-lip:#78350F;--btn-ink:#fff;">🔊 اِسْمَعِ الْكَلِمَةَ</button>
          <div id="l2d-box" class="g10-ar mx-auto max-w-md min-h-[68px] rounded-2xl bg-[#FFFDF7] border-4 border-[#312E81] flex items-center justify-center text-4xl font-black text-[#1E1B4B] px-3 mb-2"></div>
          <div id="l2d-feedback" class="hidden max-w-md mx-auto mb-2 p-2.5 rounded-xl text-sm font-extrabold"></div>
          <div class="space-y-1.5 max-w-lg mx-auto mb-3">
            ${kbRows.map(r => `<div class="flex justify-center gap-1 flex-wrap">${r.map(k => `<button type="button" data-k="${k}" class="w-8 h-10 sm:w-9 sm:h-11 rounded-lg bg-[#FFFDF7] border-2 border-[#2E221B] font-black text-lg cursor-pointer active:scale-95">${k}</button>`).join('')}</div>`).join('')}
          </div>
          <div class="flex justify-center flex-wrap gap-2">
            <button id="l2d-bk" type="button" class="sb-btn px-4 py-2 text-sm" style="--btn-bg:#E2E8F0;--btn-lip:#475569;">⌫ مسح حرف</button>
            <button id="l2d-clr" type="button" class="sb-btn px-4 py-2 text-sm" style="--btn-bg:#FEE2E2;--btn-lip:#DC2626;--btn-ink:#7F1D1D;">مسح الكل</button>
            <button id="l2d-chk" type="button" class="sb-btn px-6 py-2 text-base" style="--btn-bg:#15803D;--btn-lip:#14532D;--btn-ink:#fff;">✓ تَحَقَّقْ</button>
            <button id="l2d-nxt" type="button" class="sb-btn px-4 py-2 text-sm" style="--btn-bg:#EEF2FF;--btn-lip:#312E81;">التَّالِي ←</button>
          </div>
        </div>`;
      const box = st.querySelector('#l2d-box');
      const fb = st.querySelector('#l2d-feedback');
      st.querySelector('#l2d-back-lesson')?.addEventListener('click', () => { AudioEngine.play('pop'); scopedOpts.onBack(); });
      st.querySelector('#l2d-hear').addEventListener('click', speak);
      st.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => { val += b.dataset.k; box.textContent = val; }));
      st.querySelector('#l2d-bk').addEventListener('click', () => { val = val.slice(0, -1); box.textContent = val; });
      st.querySelector('#l2d-clr').addEventListener('click', () => { val = ''; box.textContent = ''; fb.classList.add('hidden'); });
      st.querySelector('#l2d-nxt').addEventListener('click', render);
      st.querySelector('#l2d-chk').addEventListener('click', () => {
        if (!val.trim()) return speak();
        const ok = l2StripAr(val) === l2StripAr(item.word);
        fb.classList.remove('hidden');
        if (ok) {
          score++; streak++; l2MarkHit(item.word); l2Reward('رائع في الإملاء السمعي! ⌨️', { key: 'l2:dict:' + item.word });
          fb.className = 'max-w-md mx-auto mb-2 p-2.5 rounded-xl text-sm font-extrabold bg-[#DCFCE7] border-2 border-[#15803D] text-[#14532D]';
          fb.innerHTML = `مُمْتَاز! الكلمة الصحيحة: <span class="g10-ar text-2xl">${item.word}</span>`;
          AudioEngine.play('win');
          setTimeout(render, 1200);
        } else {
          streak = 0; l2MarkMiss(item.word); l2LogErr('dictation');
          fb.className = 'max-w-md mx-auto mb-2 p-2.5 rounded-xl text-sm font-extrabold bg-[#FEE2E2] border-2 border-[#DC2626] text-[#7F1D1D]';
          fb.innerHTML = `<div>الصواب: <span class="g10-ar text-2xl text-[#15803D]">${item.word}</span></div><div class="mt-1 text-xs">${l2Diagnose(val, item.word)}</div>`;
          AudioEngine.play('wrong');
          speak();
        }
      });
      speak();
    };
    render();
  }

  // ---- L2-4: صَيَّادُ فِخَاخِ الْإِمْلَاءِ (36 Verified Examples!) ----
