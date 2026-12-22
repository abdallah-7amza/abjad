/* ============================================================
   لعبة قطار الحروف
   الملف: js/games/train.js
   ============================================================ */
'use strict';
  function runTrainGame() {
    let round = 0;
    const totalRounds = 4;
    function renderRound() {
      const startIdx = Math.floor(Math.random() * (LETTERS.length - 3));
      const seq = [LETTERS[startIdx], LETTERS[startIdx + 1], LETTERS[startIdx + 2]];
      const missingSlot = Math.floor(Math.random() * 3);
      const target = seq[missingSlot];
      const others = shuffle(LETTERS.filter(l => !seq.some(s => s.ch === l.ch))).slice(0, 2);
      const choices = shuffle([target, ...others]);
      let locked = false;

      const speakPrompt = () => AudioEngine.playLetterOnly(target.ch);
      startGameStage(speakPrompt);
      AudioEngine.playSequence([{ type: 'order', key: 'find' }, { type: 'pause', ms: 160 }, { type: 'letter', ch: target.ch }]);

      document.getElementById('game-round-dots').innerHTML = Array.from({ length: totalRounds }, (_, i) => i < round ? '⭐' : '🚂').join('');
      const content = document.getElementById('game-content');
      content.innerHTML = `
        <div class="text-center mt-2 mb-5">
          <p class="text-2xl sm:text-3xl font-extrabold mb-3">أَكْمِلِ الْحَرْفَ النَّاقِصَ فِي الْقِطَارِ 🚂</p>
          <!-- Train Cars (RTL) -->
          <div class="flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
            <span class="text-5xl sm:text-6xl leading-none">🚂</span>
            ${seq.map((s, idx) => idx === missingSlot
              ? `<div id="train-slot" class="w-24 h-24 sm:w-28 sm:h-28 rounded-[24px] border-4 border-dashed border-[#0D9488] bg-[#CCFBF1] flex items-center justify-center text-6xl font-extrabold text-[#0F766E] anim-halo">؟</div>`
              : `<div class="w-24 h-24 sm:w-28 sm:h-28 rounded-[24px] border-[3px] border-[#2E221B] flex flex-col items-center justify-center shadow-[0_5px_0_rgba(46,34,27,0.14)]" style="background:${s.bg};color:${s.color};"><span class="text-5xl sm:text-6xl font-extrabold leading-none">${s.ch}</span></div>`
            ).join('<span class="text-2xl font-extrabold text-[#5C4B3F]">←</span>')}
          </div>
        </div>
        <div class="grid grid-cols-3 gap-3 sm:gap-4 max-w-md mx-auto mt-5">
          ${choices.map(c => `
            <button type="button" data-ch="${c.ch}" class="train-choice sb-card min-h-[120px] flex flex-col items-center justify-center p-2 cursor-pointer transition-transform active:scale-95" style="background:${c.bg};color:${c.color};">
              <span class="text-6xl font-extrabold leading-none">${c.ch}</span>
              <span class="text-2xl mt-1">${c.emoji}</span>
            </button>
          `).join('')}
        </div>
      `;

      content.querySelectorAll('.train-choice').forEach(btn => {
        btn.addEventListener('click', () => {
          if (locked) return;
          if (btn.dataset.ch === target.ch) {
            locked = true;
            const slot = document.getElementById('train-slot');
            if (slot) {
              slot.textContent = target.ch;
              slot.style.background = target.bg;
              slot.style.color = target.color;
              slot.style.borderStyle = 'solid';
              slot.classList.remove('anim-halo');
              slot.classList.add('anim-bounce');
            }
            AudioEngine.play('chime');
            triggerConfetti(22);
            round++;
            if (round >= totalRounds) {
              awardStar(target.ch, 'game', `قَائِدُ الْقِطَارِ! +1 ⭐`);
              setTimeout(() => {
                content.innerHTML = `
                  <div class="text-center py-8 anim-pop">
                    <div class="text-7xl mb-3">🚂🏆</div>
                    <h3 class="text-3xl font-extrabold mb-4">رَائِعٌ! أَكْمَلْتَ قِطَارَ الْحُرُوفِ!</h3>
                    <button id="btn-replay-train" type="button" class="sb-btn px-8 py-4 text-2xl" style="--btn-bg:#F7B538;--btn-lip:#D48814;">🔄 اِلْعَبْ مَرَّةً أُخْرَى</button>
                  </div>
                `;
                document.getElementById('btn-replay-train').addEventListener('click', runTrainGame);
              }, 750);
            } else {
              showToast(`تُوتْ تُوتْ! ${target.ch}`, '🚂');
              setTimeout(renderRound, 1000);
            }
          } else {
            btn.classList.remove('anim-wiggle');
            void btn.offsetWidth;
            btn.classList.add('anim-wiggle');
            AudioEngine.play('boing');
            AudioEngine.playLetterOnly(target.ch);
          }
        });
      });
    }
    renderRound();
  }

  // Game 6: Look-Alike Twins Challenge (تحدي التوأم — ب/ت/ث، ج/ح/خ، د/ذ، ر/ز، س/ش، ص/ض، ط/ظ، ع/غ، ف/ق)
