/* ============================================================
   لعبة صل الصورة بالحرف
   الملف: js/games/match.js
   ============================================================ */
'use strict';
  function runMatchGame() {
    const pool = shuffle(LETTERS).slice(0, 3);
    const picOrder = shuffle(pool);
    const letterOrder = shuffle(pool);
    let selectedPic = null;
    let selectedLetter = null;
    let matchedCount = 0;

    const speakPrompt = () => AudioEngine.playOrder('match');
    startGameStage(speakPrompt);
    speakPrompt();

    document.getElementById('game-round-dots').innerHTML = '🧩 🧩 🧩';
    const content = document.getElementById('game-content');
    content.innerHTML = `
      <p class="text-center text-2xl sm:text-3xl font-extrabold mb-5">اضغط الصُّورَةَ ثُمَّ حَرْفَهَا</p>
      <div class="grid grid-cols-2 gap-6 max-w-lg mx-auto">
        <div class="flex flex-col gap-3">
          ${picOrder.map(p => `
            <button type="button" data-pic="${p.ch}" class="match-pic sb-card min-h-[100px] p-3 flex flex-col items-center justify-center cursor-pointer transition-transform active:scale-95">
              <span class="text-6xl sm:text-7xl leading-none mb-1">${p.emoji}</span>
              <span class="text-lg font-bold text-[#5C4B3F]">${p.word}</span>
            </button>
          `).join('')}
        </div>
        <div class="flex flex-col gap-3">
          ${letterOrder.map(l => `
            <button type="button" data-let="${l.ch}" class="match-let sb-card min-h-[100px] p-3 flex items-center justify-center cursor-pointer transition-transform active:scale-95" style="background:${l.bg};color:${l.color};">
              <span class="text-6xl font-extrabold leading-none">${l.ch}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;

    function clearSelection() {
      content.querySelectorAll('.match-pic, .match-let').forEach(el => el.classList.remove('ring-4', 'ring-[#F7B538]', 'scale-105'));
    }

    function tryCheckPair() {
      if (!selectedPic || !selectedLetter) return;
      const pEl = content.querySelector(`[data-pic="${selectedPic}"]`);
      const lEl = content.querySelector(`[data-let="${selectedLetter}"]`);
      if (selectedPic === selectedLetter) {
        AudioEngine.play('chime');
        triggerConfetti(18);
        pEl.disabled = true;
        lEl.disabled = true;
        pEl.style.opacity = '0.45';
        lEl.style.opacity = '0.45';
        pEl.classList.add('border-[#2E6E3C]');
        lEl.classList.add('border-[#2E6E3C]');
        matchedCount++;
        if (matchedCount >= pool.length) {
          awardStar(selectedPic, 'game', 'أَحْسَنْتَ! طَابَقْتَ كُلَّ الصُّوَرِ!');
          setTimeout(() => {
            content.innerHTML = `
              <div class="text-center py-8 anim-pop">
                <div class="text-7xl mb-3">🌟🧩</div>
                <h3 class="text-3xl font-extrabold mb-4">مُمْتَازٌ! طَابَقْتَهَا كُلَّهَا!</h3>
                <button id="btn-replay-match" type="button" class="sb-btn px-8 py-4 text-2xl" style="--btn-bg:#F7B538;--btn-lip:#D48814;">🧩 اِلْعَبْ مَرَّةً أُخْرَى</button>
              </div>
            `;
            document.getElementById('btn-replay-match').addEventListener('click', runMatchGame);
          }, 500);
        }
      } else {
        AudioEngine.play('boing');
        pEl?.classList.add('anim-wiggle');
        lEl?.classList.add('anim-wiggle');
        setTimeout(() => {
          pEl?.classList.remove('anim-wiggle');
          lEl?.classList.remove('anim-wiggle');
        }, 420);
      }
      clearSelection();
      selectedPic = null;
      selectedLetter = null;
    }

    content.querySelectorAll('.match-pic').forEach(btn => {
      btn.addEventListener('click', () => {
        AudioEngine.play('pop');
        clearSelection();
        selectedPic = btn.dataset.pic;
        btn.classList.add('ring-4', 'ring-[#F7B538]', 'scale-105');
        const info = LETTERS.find(x => x.ch === selectedPic);
        if (info) AudioEngine.playLetterVoice(info.ch);
        tryCheckPair();
      });
    });

    content.querySelectorAll('.match-let').forEach(btn => {
      btn.addEventListener('click', () => {
        AudioEngine.play('pop');
        selectedLetter = btn.dataset.let;
        btn.classList.add('ring-4', 'ring-[#F7B538]', 'scale-105');
        const info = LETTERS.find(x => x.ch === selectedLetter);
        if (info) AudioEngine.playLetterVoice(info.ch);
        tryCheckPair();
      });
    });
  }

  document.getElementById('pick-find').addEventListener('click', () => { AudioEngine.play('pop'); runFindLetter(); });
  document.getElementById('pick-balloons').addEventListener('click', () => { AudioEngine.play('pop'); runBalloonGame(); });
  // Game 4: Brain-Boost Memory Flip Game (ذاكرة الأبطال)
