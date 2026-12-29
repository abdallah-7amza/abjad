/* ============================================================
   لعبة طبيب النقاط
   الملف: js/games/g10-07-dot-doctor.js
   ============================================================ */
'use strict';
  // ---------- GAME 7: طَبِيبُ النُّقَاطِ (Dot Doctor — Inline SVG Skeletons) ----------
  function launchG7(tier = 'easy') {
    const host = g10OpenStage();
    const dotMap = {
      'ب':'1b','ت':'2a','ث':'3a','ن':'1a','ي':'2b',
      'ج':'1b','ح':'0','خ':'1a','د':'0','ذ':'1a',
      'ر':'0','ز':'1a','س':'0','ش':'3a','ص':'0','ض':'1a',
      'ط':'0','ظ':'1a','ع':'0','غ':'1a','ف':'1a','ق':'2a'
    };
    const dotKeys = Object.keys(dotMap);
    // Clean, unambiguous dot-free SVG skeletons
    const svgSkeleton = ch => {
      if ('بتثني'.includes(ch)) return `<path d="M132,74 Q130,104 80,104 Q30,104 28,74" fill="none" stroke="#2E221B" stroke-width="11" stroke-linecap="round"/>`;
      if ('جحخ'.includes(ch)) return `<path d="M44,54 L108,54 Q66,68 58,92 Q52,118 96,118 Q116,118 124,108" fill="none" stroke="#2E221B" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`;
      if ('دذ'.includes(ch)) return `<path d="M98,48 Q122,74 114,98 Q106,112 48,110" fill="none" stroke="#2E221B" stroke-width="11" stroke-linecap="round"/>`;
      if ('رز'.includes(ch)) return `<path d="M104,64 Q102,108 56,120" fill="none" stroke="#2E221B" stroke-width="11" stroke-linecap="round"/>`;
      if ('سش'.includes(ch)) return `<path d="M132,72 L132,88 Q122,96 112,88 L112,72 M112,88 Q102,96 92,88 L92,72 M92,88 Q82,118 52,116 Q32,114 32,88" fill="none" stroke="#2E221B" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
      if ('صض'.includes(ch)) return `<path d="M92,88 Q114,62 130,82 Q118,98 84,96 Q62,118 38,114 Q26,110 28,84" fill="none" stroke="#2E221B" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
      if ('طظ'.includes(ch)) return `<path d="M42,96 L124,96 Q128,68 96,70 Q72,72 64,96 M78,36 L78,94" fill="none" stroke="#2E221B" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
      if ('عغ'.includes(ch)) return `<path d="M106,56 Q72,48 76,72 Q78,86 110,82 M84,84 Q56,104 68,120 Q84,132 114,122" fill="none" stroke="#2E221B" stroke-width="10" stroke-linecap="round"/>`;
      return `<path d="M104,74 A16,16 0 1,1 72,74 A16,16 0 1,1 104,74 M104,78 Q104,114 68,114 Q36,114 36,92" fill="none" stroke="#2E221B" stroke-width="10" stroke-linecap="round"/>`;
    };
    const dotPreview = pat => {
      if (pat === '0') return '<span class="text-xs font-extrabold text-[#5C4B3F]">بدون</span>';
      const above = pat.endsWith('a');
      const n = +pat[0];
      const dots = Array(n).fill('<span class="inline-block w-3 h-3 rounded-full bg-[#DC2626]"></span>').join('');
      return `<div class="flex flex-col items-center gap-0.5">${above ? `<div class="flex gap-1">${dots}</div><div class="w-8 h-1 rounded bg-[#2E221B]"></div>` : `<div class="w-8 h-1 rounded bg-[#2E221B]"></div><div class="flex gap-1">${dots}</div>`}</div>`;
    };
    const patLabels = { '0':'بدون نقاط', '1a':'١ فوق', '2a':'٢ فوق', '3a':'٣ فوق', '1b':'١ تحت', '2b':'٢ تحت' };
    let score = 0, streak = 0, timeLeft = 60, timerId = 0, token = 0;
    const render = () => {
      const my = ++token;
      const pool = tier === 'easy' ? dotKeys.filter(c => !'ني'.includes(c)) : dotKeys;
      const target = g10Pick(pool);
      const ans = dotMap[target];
      const speakTarget = () => g10SpeakLock(cb => AudioEngine.playLetterOnly(target, cb));
      g10ReplayFn = speakTarget;
      host.innerHTML = `
        <div dir="rtl" class="text-center">
          <h3 class="text-2xl font-extrabold text-[#7F1D1D] mb-2">🩺 طَبِيبُ النُّقَاطِ</h3>
          ${g10TierBar(tier, launchG7, { easy: '🟢 ٦–٨ سنوات', mid: '🟡 ٩–١٢ سنة', pro: '🔴 سباق ٦٠ث' })}
          <div class="flex justify-center gap-3 mb-2 text-sm font-extrabold">
            <span class="px-3 py-1 rounded-full bg-[#FEE2E2] border-2 border-[#DC2626]">⭐ ${arNum(score)}</span>
            <span class="px-3 py-1 rounded-full bg-[#FEF3C7] border-2 border-[#D97706]">🔥 ${streak}</span>
            ${tier === 'pro' ? `<span id="g7-time" class="px-3 py-1 rounded-full bg-[#1E293B] text-[#FDE047]">⏱ ${timeLeft}ث</span>` : ''}
          </div>
          <button id="g7-stage" type="button" class="mx-auto my-2 w-44 h-40 rounded-3xl bg-[#FFF8EC] border-4 border-[#DC2626] flex items-center justify-center cursor-pointer active:scale-95">
            <svg viewBox="0 0 160 150" class="w-36 h-36">${svgSkeleton(target)}</svg>
          </button>
          <p class="text-xs font-bold text-[#5C4B3F] mb-3">اختر النقاط الصحيحة للحرف الذي سمعته!</p>
          <div class="grid grid-cols-3 gap-2.5 max-w-md mx-auto">
            ${Object.keys(patLabels).map(pat => `<button type="button" data-pat="${pat}" class="g10-dot-btn px-2 py-2">${dotPreview(pat)}<span class="text-[11px] font-extrabold text-[#2E221B] mt-1">${patLabels[pat]}</span></button>`).join('')}
          </div>
        </div>`;
      g10WireTiers(host, t => launchG7(t));
      host.querySelector('#g7-stage').addEventListener('click', speakTarget);
      let locked = false;
      host.querySelectorAll('[data-pat]').forEach(btn => btn.addEventListener('click', () => {
        if (locked) return;
        if (btn.dataset.pat === ans) {
          locked = true; score++; streak++; g10Tick(target, true);
          btn.style.background = '#DCFCE7'; btn.style.borderColor = '#15803D';
          host.querySelector('#g7-stage').innerHTML = `<span class="g10-ar text-7xl font-black text-[#15803D] g10-pop">${target}</span>`;
          AudioEngine.play('pop');
          g10SpeakLock(cb => AudioEngine.playLetterOnly(target, cb), () => { if (my === token) setTimeout(() => { if (my === token) render(); }, 320); });
        } else {
          streak = 0; btn.classList.remove('g10-shake'); void btn.offsetWidth; btn.classList.add('g10-shake');
          btn.style.opacity = '0.45'; AudioEngine.play('wrong'); g10Tick(target, false); speakTarget();
        }
      }));
      speakTarget();
    };
    if (tier === 'pro') {
      timerId = setInterval(() => {
        timeLeft--;
        const tEl = host.querySelector('#g7-time'); if (tEl) tEl.textContent = '⏱ ' + timeLeft + 'ث';
        if (timeLeft <= 0) {
          clearInterval(timerId);
          host.innerHTML = `<div dir="rtl" class="text-center py-8"><div class="text-6xl mb-2">🩺</div><h3 class="text-3xl font-extrabold mb-2">أَنْقَذْتَ ${arNum(score)} حَرْفًا!</h3><button id="g7-retry" type="button" class="sb-btn px-6 py-3 text-xl" style="--btn-bg:#DC2626;--btn-ink:#fff;--btn-lip:#7F1D1D;">الْعَبْ ثَانِيَةً</button></div>`;
          host.querySelector('#g7-retry')?.addEventListener('click', () => launchG7(tier));
        }
      }, 1000);
    }
    render();
    g10ActiveCleanup = () => { token++; clearInterval(timerId); };
  }
