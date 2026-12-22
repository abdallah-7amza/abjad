/* ============================================================
   لعبة أين الحرف
   الملف: js/games/find-letter.js
   ============================================================ */
'use strict';
  function runFindLetter() {
    let round = 0;
    const totalRounds = 4;
    function renderRound() {
      const dots = document.getElementById('game-round-dots');
      dots.innerHTML = Array.from({ length: totalRounds }, (_, i) => i < round ? '⭐' : '⚪').join('');
      const target = pickAdaptiveTarget();
      const others = shuffle(LETTERS.filter(l => l.ch !== target.ch)).slice(0, getDifficultyChoiceCount(round) - 1);
      const choices = shuffle([target, ...others]);
      let misses = 0;
      let roundLocked = false;

      const speakPrompt = () => { AudioEngine.playSequence([{ type: 'order', key: 'find' }, { type: 'pause', ms: 160 }, { type: 'letter', ch: target.ch }]); };
      startGameStage(speakPrompt);
      speakPrompt();

      const content = document.getElementById('game-content');
      content.innerHTML = `
        <div class="text-center mt-4 mb-6">
          <p class="text-3xl sm:text-4xl font-extrabold leading-relaxed mb-3">أَيْنَ حَرْفُ <span style="color:${target.color}">${target.name}</span> ؟</p>
          <div class="inline-flex flex-col items-center justify-center bg-[#FFF8EC] border-[3px] border-[#2E221B] rounded-[28px] px-7 py-4 shadow-[0_5px_0_rgba(46,34,27,0.14)]">
            <span class="text-7xl sm:text-8xl leading-none mb-2 anim-float">${target.emoji}</span>
            <span class="text-2xl sm:text-3xl font-extrabold text-[#2E221B] arabic-word">${target.word}</span>
          </div>
        </div>
        <div class="grid ${choices.length === 2 ? 'grid-cols-2' : 'grid-cols-3'} gap-4 sm:gap-5 max-w-xl mx-auto">
          ${choices.map(c => `
            <button type="button" data-ch="${c.ch}" class="find-choice sb-card min-h-[150px] sm:min-h-[180px] flex flex-col items-center justify-center p-3 cursor-pointer transition-transform active:scale-95" style="background:${c.bg};color:${c.color};">
              <span class="text-7xl sm:text-8xl font-extrabold leading-none">${c.ch}</span>
            </button>
          `).join('')}
        </div>
      `;

      content.querySelectorAll('.find-choice').forEach(btn => {
        btn.addEventListener('click', () => {
          if (roundLocked) return;
          if (btn.dataset.ch === target.ch) {
            roundLocked = true;
            btn.classList.add('anim-bounce');
            recordLetterResult(target.ch, true);
            AudioEngine.play('chime');
            round++;
            if (round >= totalRounds) {
              awardStar(target.ch, 'game', 'فُزْتَ فِي لُعْبَةِ أَيْنَ الْحَرْفُ!');
              content.innerHTML = `
                <div class="text-center py-8 anim-pop">
                  <div class="text-7xl mb-3">🏆</div>
                  <h3 class="text-3xl font-extrabold mb-4">رَائِعٌ يَا بَطَلُ!</h3>
                  <button id="btn-replay-find" type="button" class="sb-btn px-8 py-4 text-2xl" style="--btn-bg:#F7B538;--btn-lip:#D48814;">🔄 اِلْعَبْ مَرَّةً أُخْرَى</button>
                </div>
              `;
              document.getElementById('btn-replay-find').addEventListener('click', runFindLetter);
            } else {
              triggerConfetti(20);
              showToast(`أَحْسَنْتَ! ${target.ch}`, '🌟');
              AudioEngine.playSequence([
                { type: 'order', key: 'bravo' },
                { type: 'pause', ms: 180 },
                { type: 'letter', ch: target.ch },
                { type: 'pause', ms: 320 }
              ], () => { if (currentScreen === 'games') renderRound(); });
            }
          } else {
            misses++;
            recordLetterResult(target.ch, false);
            btn.classList.remove('anim-wiggle');
            void btn.offsetWidth;
            btn.classList.add('anim-wiggle');
            AudioEngine.play('boing');
            speakPrompt();
            if (misses >= 2) {
              const rightBtn = content.querySelector(`[data-ch="${target.ch}"]`);
              if (rightBtn) rightBtn.classList.add('anim-halo');
            }
          }
        });
      });
    }
    renderRound();
  }

  // Game 2: BALLOON POP 2.0 (إثارة + دوبامين + تعليم + تحكم في التعقيد)
