/* ============================================================
   لعبة مصنع الكلمات
   الملف: js/games/g10-04-word-factory.js
   ============================================================ */
'use strict';
  // ---------- GAME 4: مَصْنَعُ الْكَلِمَاتِ (Word Factory) ----------
  function launchG4(tier = 'easy') {
    const host = g10OpenStage();
    let score = 0, token = 0;
    const getPool = () => {
      const nb = g10NBAll(), q = g10QAll();
      if (tier === 'easy') return nb.filter(x => x.cat === 'fatha');
      if (tier === 'mid') return nb.filter(x => x.cat === 'kd' || x.cat === 'madd');
      return [...q, ...nb.filter(x => x.cat === 'sukun' || x.cat === 'shadda')];
    };
    const render = () => {
      const my = ++token;
      const item = g10Pick(getPool());
      const tokens = g10SplitGraphemes(item.word);
      const extraCount = tier === 'easy' ? 0 : tier === 'mid' ? 1 : 2;
      const distractors = g10Shuf(g10Chars.filter(c => !item.word.includes(c))).slice(0, extraCount).map(c => c + '\u064E');
      const tray = g10Shuf([...tokens.map((t, i) => ({ t, id: 'tok-' + i })), ...distractors.map((t, i) => ({ t, id: 'dis-' + i }))]);
      let placed = [], idx = 0, busy = false;
      const speakWord = () => { busy = true; g10SpeakLock(cb => AudioEngine.playNBWord(item.word, () => { busy = false; if (cb) cb(); })); };
      g10ReplayFn = speakWord;
      host.innerHTML = `
        <div dir="rtl" class="text-center">
          <h3 class="text-2xl font-extrabold text-[#7C2D12] mb-2">🧩 مَصْنَعُ الْكَلِمَاتِ</h3>
          ${g10TierBar(tier, launchG4, { easy: '🟢 فتح سهل', mid: '🟡 كسر وضم ومدّ', pro: '🔴 سكون وشدة وقرآن' })}
          <div class="flex justify-center items-center gap-2 mb-3">
            <span class="px-3 py-1 rounded-full bg-[#FFEDD5] border-2 border-[#EA580C] font-extrabold text-sm">⭐ ${arNum(score)}</span>
            <button id="g4-play" type="button" class="px-4 py-1.5 rounded-full bg-[#EA580C] text-white font-extrabold border-2 border-[#7C2D12] cursor-pointer">🔊 اِسْمَعِ الْكَلِمَةَ</button>
          </div>
          <div id="g4-preview" class="g10-ar mx-auto max-w-md min-h-[76px] rounded-2xl bg-[#FFF8EC] border-4 border-[#EA580C] flex items-center justify-center text-4xl sm:text-5xl font-black text-[#2E221B] px-4 mb-3">_ _ _</div>
          <div id="g4-slots" class="flex justify-center flex-wrap gap-2 mb-4">
            ${tokens.map((_, i) => `<div data-slot="${i}" class="g10-ar min-w-[54px] h-14 px-2 rounded-xl border-2 border-dashed ${i===0?'border-[#EA580C] bg-[#FFEDD5]':'border-[#C9A882] bg-[#FFFDF7]'} flex items-center justify-center text-3xl font-black text-[#2E221B]"></div>`).join('')}
          </div>
          <div id="g4-tray" class="flex justify-center flex-wrap gap-2.5 max-w-lg mx-auto">
            ${tray.map(x => `<button type="button" data-id="${x.id}" data-t="${x.t}" class="g10-card-btn g10-ar px-4 py-2 min-w-[64px] text-4xl font-black text-[#2E221B]">${x.t}</button>`).join('')}
          </div>
          <p id="g4-note" class="text-xs font-bold text-[#5C4B3F] mt-3">${item.src === 'quran' ? '📖 ' + item.sub : item.sub}</p>
        </div>`;
      g10WireTiers(host, t => { tier = t; render(); });
      host.querySelector('#g4-play').addEventListener('click', speakWord);
      host.querySelectorAll('#g4-tray button').forEach(btn => btn.addEventListener('click', () => {
        if (busy || btn.disabled) return;
        if (btn.dataset.t === tokens[idx]) {
          btn.disabled = true; btn.style.opacity = '0.35';
          placed.push(btn.dataset.t);
          const slot = host.querySelector(`[data-slot="${idx}"]`);
          if (slot) { slot.textContent = btn.dataset.t; slot.style.borderStyle = 'solid'; slot.style.borderColor = '#15803D'; slot.style.background = '#DCFCE7'; }
          idx++;
          host.querySelector('#g4-preview').textContent = placed.join('');
          const nextSlot = host.querySelector(`[data-slot="${idx}"]`);
          if (nextSlot) { nextSlot.style.borderColor = '#EA580C'; nextSlot.style.background = '#FFEDD5'; }
          AudioEngine.play('pop');
          if (idx === tokens.length) {
            score++; busy = true; g10Tick(g10StripMarks(item.word)[0], true);
            host.querySelector('#g4-preview').style.background = '#DCFCE7';
            host.querySelector('#g4-preview').style.borderColor = '#15803D';
            AudioEngine.play('win');
            g10SpeakLock(cb => AudioEngine.playNBWord(item.word, () => { if (my === token) setTimeout(() => { if (my === token) render(); }, 650); }));
          }
        } else {
          btn.classList.remove('g10-shake'); void btn.offsetWidth; btn.classList.add('g10-shake');
          AudioEngine.play('wrong'); g10Tick(g10StripMarks(item.word)[0], false);
        }
      }));
      speakWord();
    };
    render();
    g10ActiveCleanup = () => { token++; };
  }
