/* ============================================================
   لعبة التهجي السريع
   الملف: js/games/g10-09-sprint.js
   ============================================================ */
'use strict';
  // ---------- GAME 9: التَّهَجِّي السَّرِيعُ (Audio-First Sprint) ----------
  function launchG9(tier = 'med') {
    const host = g10OpenStage();
    let round = 0, correct = 0, streak = 0, token = 0, timerId = 0;
    const total = 10;
    const render = () => {
      if (round >= total) {
        const acc = Math.round((correct / total) * 100);
        host.innerHTML = `<div dir="rtl" class="text-center py-6"><div class="text-6xl mb-2">⚡</div><h3 class="text-3xl font-extrabold mb-2">الدِّقَّةُ: ${acc}% (${correct}/${total})</h3><p class="font-bold text-[#5C4B3F] mb-4">أطول تركيز: استمر في التدريب!</p><button id="g9-retry" type="button" class="sb-btn px-6 py-3 text-xl" style="--btn-bg:#0F172A;--btn-ink:#FDE047;--btn-lip:#334155;">جَوْلَةٌ جَدِيدَةٌ</button></div>`;
        host.querySelector('#g9-retry')?.addEventListener('click', () => launchG9(tier));
        return;
      }
      const my = ++token; clearInterval(timerId);
      const pool = tier === 'pro' ? g10QAll() : [...g10NBAll(), ...g10QAll()];
      const target = g10Pick(pool);
      const count = tier === 'pro' ? 6 : 4;
      const limit = tier === 'med' ? 12 : tier === 'hard' ? 9 : 7;
      // Pick close look-alike words by same length / shared letters
      const sameLen = g10Shuf(pool.filter(x => x.word !== target.word && Math.abs(g10StripMarks(x.word).length - g10StripMarks(target.word).length) <= 1));
      const opts = g10Shuf([target, ...sameLen.slice(0, count - 1)]);
      let timeLeft = limit, locked = false;
      const startTimer = () => {
        clearInterval(timerId);
        timerId = setInterval(() => {
          timeLeft--;
          const el = host.querySelector('#g9-timer'); if (el) el.textContent = '⏱ ' + timeLeft + 'ث';
          if (timeLeft <= 0 && !locked) {
            clearInterval(timerId); locked = true; streak = 0; AudioEngine.play('wrong');
            showDiff(target.word, null);
            setTimeout(() => { if (my === token) { round++; render(); } }, 1400);
          }
        }, 1000);
      };
      const showDiff = (goodW, pickedW) => {
        const box = host.querySelector('#g9-diff'); if (!box) return;
        const g1 = g10SplitGraphemes(goodW), g2 = pickedW ? g10SplitGraphemes(pickedW) : [];
        box.classList.remove('hidden');
        box.innerHTML = `<div class="text-xs font-extrabold text-[#5C4B3F] mb-1">الإِجَابَةُ الصَّحِيحَةُ:</div><div class="g10-ar text-4xl font-black">${g1.map((ch, i) => `<span class="px-1 rounded ${pickedW && g2[i] !== ch ? 'bg-[#FEE2E2] text-[#DC2626]' : 'text-[#15803D]'}">${ch}</span>`).join('')}</div>`;
      };
      const speakTarget = (withTimer) => g10SpeakLock(cb => AudioEngine.playNBWord(target.word, () => { if (withTimer && my === token && !locked) startTimer(); if (cb) cb(); }));
      g10ReplayFn = () => speakTarget(false);
      host.innerHTML = `
        <div dir="rtl" class="text-center">
          <h3 class="text-2xl font-extrabold text-[#0F172A] mb-2">⚡ التَّهَجِّي السَّرِيعُ</h3>
          ${g10TierBar(tier, launchG9, { med: '🟡 ٩+ (٤ خيارات)', hard: '🟠 صعب (٩ث)', pro: '🔴 محترف (٦ خيارات)' })}
          <div class="flex justify-center gap-2 mb-3 text-sm font-extrabold">
            <span class="px-3 py-1 rounded-full bg-[#E2E8F0] border-2 border-[#334155]">${round + 1} / ${total}</span>
            <span class="px-3 py-1 rounded-full bg-[#DCFCE7] border-2 border-[#15803D]">✓ ${correct}</span>
            <span id="g9-timer" class="px-3 py-1 rounded-full bg-[#0F172A] text-[#FDE047]">⏱ ${limit}ث</span>
          </div>
          <button id="g9-replay" type="button" class="sb-btn px-7 py-3 text-xl mb-4" style="--btn-bg:#0F172A;--btn-lip:#334155;--btn-ink:#FDE047;">🔊 اِسْمَعِ الْكَلِمَةَ</button>
          <div id="g9-diff" class="hidden max-w-sm mx-auto mb-3 p-3 rounded-2xl bg-[#FFF8EC] border-2 border-[#334155]"></div>
          <div class="grid grid-cols-2 ${count === 6 ? 'sm:grid-cols-3' : ''} gap-3 max-w-xl mx-auto">
            ${opts.map((o, i) => `<button type="button" data-i="${i}" class="g10-card-btn g10-ar text-3xl sm:text-4xl font-black text-[#0F172A] py-4">${o.word}</button>`).join('')}
          </div>
        </div>`;
      g10WireTiers(host, t => launchG9(t));
      host.querySelector('#g9-replay').addEventListener('click', () => speakTarget(false));
      host.querySelectorAll('[data-i]').forEach(btn => btn.addEventListener('click', () => {
        if (locked) return;
        locked = true; clearInterval(timerId);
        const o = opts[+btn.dataset.i];
        if (o.word === target.word) {
          correct++; streak++; btn.style.background = '#DCFCE7'; btn.style.borderColor = '#15803D'; AudioEngine.play('win'); g10Tick(g10StripMarks(target.word)[0], true);
        } else {
          streak = 0; btn.style.background = '#FEE2E2'; btn.style.borderColor = '#DC2626'; AudioEngine.play('wrong'); g10Tick(g10StripMarks(target.word)[0], false);
        }
        showDiff(target.word, o.word);
        setTimeout(() => { if (my === token) { round++; render(); } }, 1300);
      }));
      speakTarget(true);
    };
    render();
    g10ActiveCleanup = () => { token++; clearInterval(timerId); };
  }
