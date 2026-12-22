/* ============================================================
   لعبة ذاكرة الأبطال
   الملف: js/games/memory.js
   ============================================================ */
'use strict';
  function runMemoryGame() {
    const pairLetters = shuffle(LETTERS).slice(0, 3);
    const cards = shuffle([
      ...pairLetters.map(l => ({ id: `${l.ch}_let`, ch: l.ch, display: l.ch, sub: l.name, bg: l.bg, color: l.color, isEmoji: false })),
      ...pairLetters.map(l => ({ id: `${l.ch}_pic`, ch: l.ch, display: l.emoji, sub: l.word, bg: '#FFFDF7', color: '#2E221B', isEmoji: true }))
    ]);
    let flipped = [];
    let matched = new Set();
    let busy = false;

    const speakPrompt = () => AudioEngine.playOrder('memory');
    startGameStage(speakPrompt);
    speakPrompt();

    document.getElementById('game-round-dots').innerHTML = '🧠 🧠 🧠';
    const content = document.getElementById('game-content');
    content.innerHTML = `
      <p class="text-center text-2xl sm:text-3xl font-extrabold mb-4">اِقْلِبِ الْبِطَاقَاتِ وَتَذَكَّرْ مَكَانَ كُلِّ حَرْفٍ!</p>
      <div class="grid grid-cols-3 gap-3 sm:gap-4 max-w-lg mx-auto" id="memory-grid">
        ${cards.map((c, idx) => `
          <button type="button" data-idx="${idx}" class="mem-card sb-card min-h-[120px] sm:min-h-[140px] flex flex-col items-center justify-center p-2 cursor-pointer transition-transform active:scale-95" style="background:#DFF2F9;">
            <span class="text-5xl font-extrabold text-[#1E7091]">؟</span>
          </button>
        `).join('')}
      </div>
    `;

    const grid = document.getElementById('memory-grid');
    grid.querySelectorAll('.mem-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        const c = cards[idx];
        if (busy || matched.has(c.ch) || flipped.some(f => f.idx === idx)) return;
        AudioEngine.play('pop');
        btn.style.background = c.bg;
        btn.style.color = c.color;
        btn.innerHTML = `<span class="${c.isEmoji ? 'text-6xl sm:text-7xl' : 'text-7xl font-extrabold'} leading-none">${c.display}</span><span class="text-base font-extrabold mt-1.5 text-[#5C4B3F]">${c.sub}</span>`;
        AudioEngine.playLetterVoice(c.ch);
        flipped.push({ idx, ch: c.ch, btn });

        if (flipped.length === 2) {
          busy = true;
          const [a, b] = flipped;
          if (a.ch === b.ch) {
            matched.add(a.ch);
            AudioEngine.play('chime');
            triggerConfetti(18);
            a.btn.classList.add('border-[#2E6E3C]', 'opacity-80');
            b.btn.classList.add('border-[#2E6E3C]', 'opacity-80');
            flipped = [];
            busy = false;
            if (matched.size >= pairLetters.length) {
              awardStar(a.ch, 'game', 'ذَاكِرَةٌ قَوِيَّةٌ يَا عَبْقَرِيّ! +1 ⭐');
              setTimeout(() => {
                content.innerHTML = `
                  <div class="text-center py-8 anim-pop">
                    <div class="text-7xl mb-3">🧠🏆</div>
                    <h3 class="text-3xl font-extrabold mb-4">عَبْقَرِيّ! تَذَكَّرْتَ كُلَّ الْبِطَاقَاتِ!</h3>
                    <button id="btn-replay-mem" type="button" class="sb-btn px-8 py-4 text-2xl" style="--btn-bg:#F7B538;--btn-lip:#D48814;">🔄 اِلْعَبْ مَرَّةً أُخْرَى</button>
                  </div>
                `;
                document.getElementById('btn-replay-mem').addEventListener('click', runMemoryGame);
              }, 600);
            }
          } else {
            AudioEngine.play('boing');
            setTimeout(() => {
              [a, b].forEach(x => {
                x.btn.style.background = '#DFF2F9';
                x.btn.innerHTML = `<span class="text-5xl font-extrabold text-[#1E7091]">؟</span>`;
              });
              flipped = [];
              busy = false;
            }, 950);
          }
        }
      });
    });
  }

  document.getElementById('pick-match').addEventListener('click', () => { AudioEngine.play('pop'); runMatchGame(); });
  // Game 5: Letter Train Order (قطار الحروف — أكمل الحرف الناقص)
