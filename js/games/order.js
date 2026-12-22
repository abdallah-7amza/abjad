/* ============================================================
   لعبة ترتيب الحروف
   الملف: js/games/order.js
   ============================================================ */
'use strict';
  function runOrderGame() {
    let round = 0;
    const totalRounds = 4;

    function buildRoundLetters() {
      const effectiveRange = orderCfg.range === 'focus' ? gameFocus : orderCfg.range;
      let pool = getFocusPool(effectiveRange);
      // Sort pool by canonical Arabic alphabet index
      pool = [...pool].sort((a, b) => LETTERS.indexOf(a) - LETTERS.indexOf(b));
      const cnt = Math.max(3, Math.min(6, orderCfg.count, pool.length));
      if (effectiveRange === 'weak') {
        return pool.slice(0, cnt);
      }
      const maxStart = Math.max(0, pool.length - cnt);
      const start = Math.floor(Math.random() * (maxStart + 1));
      return pool.slice(start, start + cnt);
    }

    function renderRound() {
      const seq = buildRoundLetters();
      const shuffled = shuffle([...seq]);
      let nextSlot = 0;
      let locked = false;

      const speakPrompt = () => {
        AudioEngine.playSequence([
          { type: 'order', key: 'pick_letter' },
          { type: 'pause', ms: 160 },
          { type: 'letterOnly', ch: seq[Math.min(nextSlot, seq.length - 1)].ch }
        ]);
      };
      startGameStage(speakPrompt);
      speakPrompt();

      const dots = document.getElementById('game-round-dots');
      if (dots) dots.innerHTML = Array.from({ length: totalRounds }, (_, i) => i < round ? '⭐' : '⚪').join('');

      const content = document.getElementById('game-content');
      content.innerHTML = `
        <div class="bg-[#EEF2FF] border-2 border-[#6366F1] rounded-2xl p-2.5 sm:p-3 mb-4 flex items-center justify-center flex-wrap gap-2">
          <select id="ord-range" class="bg-[#FFFDF7] border-2 border-[#2E221B] rounded-xl px-2.5 py-1 text-xs sm:text-sm font-extrabold">
            <option value="focus">حسب التحكم العام</option>
            <option value="all">كل الحروف (أ–ي)</option>
            <option value="g1">أ – خ</option>
            <option value="g2">د – ض</option>
            <option value="g3">ط – ك</option>
            <option value="g4">ل – ي</option>
            <option value="weak">🎯 نقاط الضعف</option>
          </select>
          <select id="ord-count" class="bg-[#FFFDF7] border-2 border-[#2E221B] rounded-xl px-2.5 py-1 text-xs sm:text-sm font-extrabold">
            <option value="3">3 حروف</option>
            <option value="4">4 حروف</option>
            <option value="5">5 حروف</option>
            <option value="6">6 حروف</option>
          </select>
          <button id="ord-hint-toggle" type="button" class="sb-btn px-3 py-1 text-xs sm:text-sm min-h-[38px]" style="--btn-bg:${orderCfg.hint ? '#FEF3C7' : '#E2E8F0'};--btn-lip:${orderCfg.hint ? '#F59E0B' : '#94A3B8'};">
            ${orderCfg.hint ? '💡 تلميح: مُفعَّل' : '💡 تلميح: مُغلق'}
          </button>
          <button id="ord-restart" type="button" class="sb-btn px-3 py-1 text-xs sm:text-sm min-h-[38px]" style="--btn-bg:#FCEAD2;--btn-lip:#C9A882;">
            🔄 إعادة
          </button>
        </div>

        <p class="text-center text-2xl sm:text-3xl font-extrabold text-[#2E221B] mb-3">
          🔢 رَتِّبِ الْحُرُوفَ بِالتَّرْتِيبِ الْأَبْجَدِيِّ!
        </p>

        <!-- Numbered Target Slots (RTL) -->
        <div id="ord-slots" class="flex items-center justify-center flex-wrap gap-2.5 sm:gap-3 mb-5"></div>

        <!-- Shuffled Pickable Tiles -->
        <div id="ord-tiles" class="flex items-center justify-center flex-wrap gap-3 sm:gap-4"></div>
      `;

      document.getElementById('ord-range').value = orderCfg.range;
      document.getElementById('ord-count').value = String(orderCfg.count);
      document.getElementById('ord-range').addEventListener('change', (e) => {
        orderCfg.range = e.target.value;
        localStorage.setItem('maghamra_order_range', orderCfg.range);
        renderRound();
      });
      document.getElementById('ord-count').addEventListener('change', (e) => {
        orderCfg.count = parseInt(e.target.value, 10) || 4;
        localStorage.setItem('maghamra_order_count', String(orderCfg.count));
        renderRound();
      });
      document.getElementById('ord-hint-toggle').addEventListener('click', () => {
        orderCfg.hint = !orderCfg.hint;
        localStorage.setItem('maghamra_order_hint', orderCfg.hint ? 'true' : 'false');
        const btn = document.getElementById('ord-hint-toggle');
        btn.textContent = orderCfg.hint ? '💡 تلميح: مُفعَّل' : '💡 تلميح: مُغلق';
        btn.style.setProperty('--btn-bg', orderCfg.hint ? '#FEF3C7' : '#E2E8F0');
        btn.style.setProperty('--btn-lip', orderCfg.hint ? '#F59E0B' : '#94A3B8');
        renderSlots();
      });
      document.getElementById('ord-restart').addEventListener('click', () => {
        AudioEngine.play('pop');
        renderRound();
      });

      const usedIdx = new Set();
      function renderSlots() {
        const sBox = document.getElementById('ord-slots');
        if (!sBox) return;
        sBox.innerHTML = seq.map((l, i) => {
          const filled = i < nextSlot;
          const active = i === nextSlot;
          const hintChar = (!filled && active && orderCfg.hint) ? `<span class="opacity-25 text-4xl sm:text-5xl font-extrabold">${l.ch}</span>` : '';
          return `
            <div class="w-16 h-20 sm:w-20 sm:h-24 rounded-2xl border-[3px] flex flex-col items-center justify-center relative transition-all ${
              filled ? 'bg-[#DCFCE7] border-[#2E6E3C] text-[#2E6E3C] scale-105' :
              active ? 'bg-[#FEF9C3] border-[#E87A1E] border-dashed ring-4 ring-[#F7B538]/60' :
                       'bg-[#FFF8EC] border-[#94A3B8] border-dashed'
            }">
              <span class="absolute top-1 right-1.5 text-[11px] font-extrabold text-[#5C4B3F]">${i + 1}</span>
              ${filled ? `<span class="text-4xl sm:text-5xl font-extrabold">${l.ch}</span>` : hintChar}
            </div>
          `;
        }).join('');
      }

      function renderTiles() {
        const tBox = document.getElementById('ord-tiles');
        if (!tBox) return;
        tBox.innerHTML = '';
        shuffled.forEach((l, i) => {
          if (usedIdx.has(i)) return;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'sb-btn w-20 h-20 sm:w-24 sm:h-24 text-5xl sm:text-6xl font-extrabold flex items-center justify-center';
          btn.style.setProperty('--btn-bg', l.bg);
          btn.style.setProperty('--btn-lip', l.color);
          btn.style.setProperty('--btn-ink', l.color);
          btn.textContent = l.ch;
          btn.addEventListener('click', () => {
            if (locked) return;
            const expected = seq[nextSlot];
            if (l.ch === expected.ch) {
              usedIdx.add(i);
              nextSlot++;
              recordLetterResult(l.ch, true);
              AudioEngine.play('chime');
              renderSlots();
              renderTiles();

              if (nextSlot >= seq.length) {
                locked = true;
                round++;
                triggerConfetti(30);
                if (round >= totalRounds) {
                  awardStar(expected.ch, 'game', 'أَحْسَنْتَ! رَتَّبْتَ الْحُرُوفَ الْأَبْجَدِيَّةَ! 🏆');
                  AudioEngine.playOrder('bravo', () => {
                    content.innerHTML = `
                      <div class="text-center py-8 anim-pop">
                        <div class="text-7xl mb-3">🏆🔢🏆</div>
                        <h3 class="text-3xl font-extrabold mb-4">عَبْقَرِيٌّ فِي التَّرْتِيبِ!</h3>
                        <button id="btn-replay-order" type="button" class="sb-btn px-8 py-4 text-2xl" style="--btn-bg:#4F46E5;--btn-lip:#3730A3;--btn-ink:#FFFDF7;">🔄 جَوْلَةٌ جَدِيدَةٌ</button>
                      </div>
                    `;
                    document.getElementById('btn-replay-order').addEventListener('click', runOrderGame);
                  });
                } else {
                  showToast('رَائِع! تَرْتِيبٌ صَحِيحٌ! 🌟', '⭐');
                  AudioEngine.playSequence([
                    { type: 'order', key: 'bravo' },
                    { type: 'pause', ms: 180 },
                    { type: 'letter', ch: l.ch },
                    { type: 'pause', ms: 320 }
                  ], () => { if (currentScreen === 'games') renderRound(); });
                }
              } else {
                AudioEngine.playLetterOnly(l.ch);
              }
            } else {
              recordLetterResult(expected.ch, false);
              btn.classList.remove('anim-wiggle');
              void btn.offsetWidth;
              btn.classList.add('anim-wiggle');
              AudioEngine.play('boing');
              AudioEngine.playLetterOnly(expected.ch);
            }
          });
          tBox.appendChild(btn);
        });
      }

      renderSlots();
      renderTiles();
    }
    renderRound();
  }

  document.getElementById('pick-order')?.addEventListener('click', () => { AudioEngine.play('pop'); runOrderGame(); });


  // Game 8: Advanced Word-Letter Challenge (تحدّي الكلمات للكبار — أول/وسط/آخر + خيارات متشابهة + مؤقت)
