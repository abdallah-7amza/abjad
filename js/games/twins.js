/* ============================================================
   لعبة تحدي التوأم
   الملف: js/games/twins.js
   ============================================================ */
'use strict';
  function runTwinsGame() {
    let round = 0;
    const totalRounds = 4;
    function renderRound() {
      const grp = TWIN_GROUPS[Math.floor(Math.random() * TWIN_GROUPS.length)];
      const targetCh = grp[Math.floor(Math.random() * grp.length)];
      const target = LETTERS.find(l => l.ch === targetCh);
      const choices = shuffle(grp.map(ch => LETTERS.find(l => l.ch === ch)));
      let locked = false;

      const speakPrompt = () => AudioEngine.playLetterOnly(target.ch);
      startGameStage(speakPrompt);
      speakPrompt();

      document.getElementById('game-round-dots').innerHTML = Array.from({ length: totalRounds }, (_, i) => i < round ? '⭐' : '🔍').join('');
      const content = document.getElementById('game-content');
      content.innerHTML = `
        <div class="text-center mt-2 mb-5">
          <p class="text-2xl sm:text-3xl font-extrabold mb-3">رَكِّزْ فِي النُّقَاطِ! أَيْنَ <span style="color:${target.color}">${target.name}</span>؟</p>
          <div class="inline-flex items-center gap-3 bg-[#FFF8EC] border-[3px] border-[#2E221B] rounded-[26px] px-6 py-3 shadow-sm">
            <span class="text-6xl leading-none">${target.emoji}</span>
            <span class="text-3xl font-extrabold text-[#2E221B] arabic-word">${target.word}</span>
          </div>
        </div>
        <div class="grid ${choices.length === 2 ? 'grid-cols-2' : 'grid-cols-3'} gap-4 max-w-lg mx-auto">
          ${choices.map(c => `
            <button type="button" data-ch="${c.ch}" class="twin-choice sb-card min-h-[160px] flex items-center justify-center p-3 cursor-pointer transition-transform active:scale-95" style="background:#FFFDF7;color:${c.color};">
              <span class="text-8xl font-extrabold leading-none">${c.ch}</span>
            </button>
          `).join('')}
        </div>
      `;

      content.querySelectorAll('.twin-choice').forEach(btn => {
        btn.addEventListener('click', () => {
          if (locked) return;
          if (btn.dataset.ch === target.ch) {
            locked = true;
            btn.style.background = '#DCFCE7';
            btn.classList.add('anim-bounce', 'border-[#2E6E3C]');
            AudioEngine.play('chime');
            triggerConfetti(22);
            round++;
            if (round >= totalRounds) {
              awardStar(target.ch, 'game', `ذَكِيٌّ! فَرَّقْتَ بَيْنَ الْحُرُوفِ الْمُتَشَابِهَةِ!`);
              setTimeout(() => {
                content.innerHTML = `
                  <div class="text-center py-8 anim-pop">
                    <div class="text-7xl mb-3">🔍🏆</div>
                    <h3 class="text-3xl font-extrabold mb-4">عَبْقَرِيّ! مَا أَشْطَرَ عُيُونَكَ!</h3>
                    <button id="btn-replay-twins" type="button" class="sb-btn px-8 py-4 text-2xl" style="--btn-bg:#F7B538;--btn-lip:#D48814;">🔄 اِلْعَبْ مَرَّةً أُخْرَى</button>
                  </div>
                `;
                document.getElementById('btn-replay-twins').addEventListener('click', runTwinsGame);
              }, 700);
            } else {
              showToast(`مُمْتَاز! ${target.ch}`, '🔍');
              setTimeout(renderRound, 950);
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

  document.getElementById('pick-memory').addEventListener('click', () => { AudioEngine.play('pop'); runMemoryGame(); });
  document.getElementById('pick-train').addEventListener('click', () => { AudioEngine.play('pop'); runTrainGame(); });
  document.getElementById('pick-twins').addEventListener('click', () => { AudioEngine.play('pop'); runTwinsGame(); });
  document.getElementById('pick-trace-game').addEventListener('click', () => {
    AudioEngine.play('pop');
    openLetterDetail(Math.floor(Math.random() * LETTERS.length));
  });
