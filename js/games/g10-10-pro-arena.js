/* ============================================================
   لعبة تحدي الفصحاء والقرآن
   الملف: js/games/g10-10-pro-arena.js
   ============================================================ */
'use strict';
  // ---------- GAME 10: تَحَدِّي الْفُصَحَاءِ وَالْقُرْآنِ (Pro Arena) ----------
  function launchG10(tier = 'scholar') {
    const host = g10OpenStage();
    const total = tier === 'scholar' ? 10 : tier === 'hafiz' ? 15 : 20;
    let round = 0, score = 0, hearts = 3, combo = 1, token = 0;
    const misses = [];
    const finish = () => {
      host.innerHTML = `
        <div dir="rtl" class="g10-arena text-center">
          <div class="text-5xl mb-2">🏆</div>
          <h3 class="text-3xl font-extrabold text-[#FDE68A] mb-1">نَتِيجَةُ الْفُصَحَاءِ</h3>
          <p class="text-xl font-extrabold mb-3">النِّقَاطُ: ${arNum(score)} • الْأَخْطَاءُ: ${arNum(misses.length)}</p>
          ${misses.length ? `<div class="bg-[#FAF6EC] text-[#14532D] rounded-2xl p-3 mb-4 text-right max-w-md mx-auto"><div class="font-extrabold text-sm mb-2">كَلِمَاتٌ لِلْمُرَاجَعَةِ (اضغط لسماعها):</div><div class="flex flex-wrap gap-2 justify-center">${misses.map(w => `<button type="button" data-miss="${w}" class="g10-ar px-3 py-1 rounded-xl bg-[#DCFCE7] border-2 border-[#15803D] font-black text-xl cursor-pointer">${w}</button>`).join('')}</div></div>` : '<p class="text-[#BBF7D0] font-extrabold mb-4">مُمْتَاز! إِتْقَانٌ كَامِلٌ بِلَا أَخْطَاءٍ 🌟</p>'}
          <button id="g10-retry" type="button" class="sb-btn px-6 py-3 text-xl" style="--btn-bg:#C9A227;--btn-lip:#854D0E;--btn-ink:#0F3D2E;">جَوْلَةٌ جَدِيدَةٌ</button>
        </div>`;
      host.querySelectorAll('[data-miss]').forEach(b => b.addEventListener('click', () => AudioEngine.playNBWord(b.dataset.miss)));
      host.querySelector('#g10-retry')?.addEventListener('click', () => launchG10(tier));
    };
    const render = () => {
      if (round >= total || hearts <= 0) return finish();
      const my = ++token;
      const qPool = g10QAll();
      const item = g10Pick(qPool);
      const mode = round % 3; // 0: missing letter, 1: rule classify, 2: audio-only word
      const modeNames = ['حَرْفٌ نَاقِصٌ', 'تَصْنِيفُ الْقَاعِدَةِ', 'مُطَابَقَةٌ صَوْتِيَّةٌ'];
      const speakItem = () => g10SpeakLock(cb => AudioEngine.playNBWord(item.word, cb));
      g10ReplayFn = speakItem;
      let promptHtml = '', choices = [];
      if (mode === 0) {
        const gs = g10SplitGraphemes(item.word);
        const mIdx = Math.min(gs.length - 1, Math.floor(gs.length / 2));
        const targetCh = g10StripMarks(gs[mIdx])[0];
        const masked = gs.map((g, i) => i === mIdx ? '<span class="px-2 rounded-lg bg-[#C9A227] text-[#0F3D2E]">؟</span>' : g).join('');
        promptHtml = `<div class="g10-ar text-5xl font-black text-[#FAF6EC] my-3">${masked}</div>`;
        const cands = g10Shuf(g10Chars.filter(c => c !== targetCh)).slice(0, 3);
        choices = g10Shuf([targetCh, ...cands]).map(c => ({ label: c, ok: c === targetCh, say: () => AudioEngine.playLetterOnly(c) }));
      } else if (mode === 1) {
        const rules = ['madd', 'tanween', 'sukun', 'shadda'];
        const realCat = rules.includes(item.cat) ? item.cat : 'fatha';
        const rOpts = realCat === 'fatha' ? ['fatha', 'madd', 'sukun', 'shadda'] : rules;
        promptHtml = `<div class="g10-ar text-5xl font-black text-[#FAF6EC] my-3">${item.word}</div>`;
        choices = rOpts.map(r => ({ label: g10RuleLabels[r], ok: r === realCat, say: speakItem }));
      } else {
        promptHtml = `<button id="g10-play" type="button" class="my-3 sb-btn px-7 py-3 text-xl" style="--btn-bg:#C9A227;--btn-lip:#854D0E;--btn-ink:#0F3D2E;">🔊 اِسْمَعِ الْكَلِمَةَ</button>`;
        const others = g10Shuf(qPool.filter(x => x.word !== item.word)).slice(0, 3);
        choices = g10Shuf([item, ...others]).map(x => ({ label: x.word, ok: x.word === item.word, say: speakItem }));
      }
      host.innerHTML = `
        <div dir="rtl" class="g10-arena text-center">
          <div class="flex justify-between items-center text-sm font-extrabold mb-2">
            <span>${'❤️'.repeat(hearts)}</span>
            <span class="px-3 py-0.5 rounded-full bg-[#C9A227] text-[#0F3D2E]">${modeNames[mode]} • ${round + 1}/${total}</span>
            <span>×${arNum(combo)} • ⭐ ${arNum(score)}</span>
          </div>
          ${g10TierBar(tier, launchG10, { scholar: 'عَالِم (١٠)', hafiz: 'حَافِظ (١٥)', pro: 'فُصَحَاء (٢٠)' })}
          <div class="inline-block px-3 py-1 rounded-full bg-[#064E3B] border border-[#C9A227] text-xs font-extrabold text-[#FDE68A] mb-1">📖 ${item.sub}</div>
          ${promptHtml}
          <div class="grid grid-cols-2 gap-3 max-w-md mx-auto mt-3">
            ${choices.map((c, i) => `<button type="button" data-i="${i}" class="g10-card-btn g10-ar py-3 text-3xl font-black text-[#0F3D2E]">${c.label}</button>`).join('')}
          </div>
        </div>`;
      g10WireTiers(host, t => launchG10(t));
      host.querySelector('#g10-play')?.addEventListener('click', speakItem);
      let locked = false;
      host.querySelectorAll('[data-i]').forEach(btn => btn.addEventListener('click', () => {
        if (locked) return; locked = true;
        const c = choices[+btn.dataset.i];
        if (c.ok) {
          score += 10 * combo; combo = Math.min(4, combo + 1); g10Tick(g10StripMarks(item.word)[0], true);
          btn.style.background = '#DCFCE7'; btn.style.borderColor = '#15803D'; AudioEngine.play('win');
        } else {
          hearts--; combo = 1; misses.push(item.word); g10Tick(g10StripMarks(item.word)[0], false);
          btn.style.background = '#FEE2E2'; btn.style.borderColor = '#DC2626'; AudioEngine.play('wrong');
        }
        g10SpeakLock(cb => AudioEngine.playNBWord(item.word, () => { if (my === token) setTimeout(() => { if (my === token) { round++; render(); } }, 450); }));
      }));
      speakItem();
    };
    render();
    g10ActiveCleanup = () => { token++; };
  }

  const g10Launchers = { 1: launchG1, 2: launchG2, 3: launchG3, 4: launchG4, 5: launchG5, 6: launchG6, 7: launchG7, 8: launchG8, 9: launchG9, 10: launchG10 };
  document.querySelectorAll('.g10-launch').forEach(btn => {
    btn.addEventListener('click', () => {
      AudioEngine.play('pop');
      const fn = g10Launchers[+btn.dataset.g10];
      if (fn) fn();
    });
  });
/* G10_JS_END */
