/* ============================================================
   لعبة تحدي الكلمات
   الملف: js/games/word-pro.js
   ============================================================ */
'use strict';
  let wordProTimer = null;
  let wpCfg = {
    pos: localStorage.getItem('maghamra_wp_pos') || 'all',       // all | i | m | f
    level: localStorage.getItem('maghamra_wp_lvl') || 'hard',    // med | hard | expert
    tashkeel: localStorage.getItem('maghamra_wp_tash') !== 'false',
    emoji: localStorage.getItem('maghamra_wp_emoji') !== 'false'
  };

  function stopWordProTimer() {
    if (wordProTimer) { clearInterval(wordProTimer); wordProTimer = null; }
  }

  function stripTashkeel(s) {
    return (s || '').replace(/[\u064B-\u065F\u0670]/g, '');
  }

  // Group visually & phonetically similar Arabic letters for tough distractors
  function pickToughDistractors(targetCh, count) {
    const out = new Set();
    const candidates = [];
    for (const g of CONFUSABLE_GROUPS) {
      if (g.includes(targetCh)) {
        for (const c of g) {
          if (c !== targetCh && !candidates.includes(c)) candidates.push(c);
        }
      }
    }
    shuffle(candidates).forEach(c => { if (out.size < count) out.add(c); });
    const rest = shuffle(LETTERS.map(l => l.ch).filter(c => c !== targetCh && !out.has(c)));
    for (const c of rest) {
      if (out.size >= count) break;
      out.add(c);
    }
    return [...out].slice(0, count);
  }

  function buildWordProItem() {
    const pool = getFocusPool();
    const positions = wpCfg.pos === 'all' ? ['i', 'm', 'f'] : [wpCfg.pos];
    const items = [];
    for (const l of pool) {
      const f = typeof LETTER_FORMS !== 'undefined' ? LETTER_FORMS[l.ch] : null;
      if (!f) continue;
      for (const p of positions) {
        const w = p === 'i' ? f.wi : (p === 'm' ? f.wm : f.wf);
        const e = p === 'i' ? f.ei : (p === 'm' ? f.em : f.ef);
        if (w) items.push({ ch: l.ch, name: l.name, word: w, emoji: e, pos: p });
      }
    }
    if (!items.length) return { ch: 'ب', name: 'بَاء', word: 'بَطَّةٌ', emoji: '🦆', pos: 'i' };
    return items[Math.floor(Math.random() * items.length)];
  }

  function maskWordAt(word, ch, pos, keepTashkeel) {
    const clean = keepTashkeel ? word : stripTashkeel(word);
    const marks = '[\u064B-\u065F\u0670]*';
    const re = new RegExp(ch + marks, 'g');
    const matches = [...clean.matchAll(re)];
    if (!matches.length) return { masked: '⬜ ' + clean, revealed: clean, rawFound: ch };
    let target = matches[0];
    if (pos === 'f') target = matches[matches.length - 1];
    else if (pos === 'm' && matches.length > 1) target = matches[Math.floor(matches.length / 2)];
    const start = target.index;
    const end = start + target[0].length;
    const blank = '<span class="inline-flex items-center justify-center align-middle mx-1 px-2.5 py-0.5 min-w-[52px] rounded-xl bg-[#FEF08A] border-[3px] border-dashed border-[#B45309] text-[#B45309] font-extrabold">؟</span>';
    const masked = clean.slice(0, start) + blank + clean.slice(end);
    const revealed = clean.slice(0, start) + '<span class="text-[#15803D] bg-[#DCFCE7] border-2 border-[#2E6E3C] rounded-xl px-1.5">' + clean.slice(start, end) + '</span>' + clean.slice(end);
    return { masked, revealed, rawFound: clean.slice(start, end) };
  }

  function runWordProGame() {
    stopWordProTimer();
    let score = 0;
    let combo = 0;
    const correctLetters = new Set();
    let maxCombo = 0;
    let hearts = 3;
    let round = 0;
    const totalRounds = 10;

    function showGameOver(won) {
      stopWordProTimer();
      const content = document.getElementById('game-content');
      if (won) {
        triggerConfetti(42);
        AudioEngine.playOrder('bravo');
      }
      content.innerHTML = `
        <div class="text-center py-7 anim-pop">
          <div class="text-7xl mb-2">${won ? '🏆⚡👑' : '💪🔄'}</div>
          <h3 class="text-3xl font-extrabold mb-3 ${won ? 'text-[#15803D]' : 'text-[#C94938]'}">${won ? 'عَبْقَرِيُّ الْكَلِمَاتِ!' : 'مُحَاوَلَةٌ رَائِعَةٌ! حَاوِلْ ثَانِيَةً'}</h3>
          <div class="flex items-center justify-center gap-3 mb-5 flex-wrap">
            <span class="bg-[#FEF3C7] border-2 border-[#D97706] rounded-2xl px-4 py-2 text-xl font-extrabold">🎯 النِّقَاط: ${arNum(score)}</span>
            <span class="bg-[#FEE2E2] border-2 border-[#DC2626] rounded-2xl px-4 py-2 text-xl font-extrabold">🔥 أَقْوَى سِلْسِلَة: ×${maxCombo}</span>
          </div>
          <button id="btn-wp-replay" type="button" class="sb-btn px-8 py-4 text-2xl" style="--btn-bg:#1E293B;--btn-lip:#0F172A;--btn-ink:#FDE047;">⚡ تَحَدٍّ جَدِيدٌ</button>
        </div>
      `;
      document.getElementById('btn-wp-replay').addEventListener('click', runWordProGame);
    }

    function renderRound() {
      stopWordProTimer();
      if (hearts <= 0) { showGameOver(false); return; }
      if (round >= totalRounds) {
        /* النجمة للحروف اللي الطفل جاوبها صح في الجولة دي، مش لحرف «أ» ثابت */
        const won = Array.from(correctLetters);
        won.forEach((ch, i) => awardStar(ch, 'game', `بطل تحدي الكلمات! ${arNum(score)} نقطة`, { quiet: i < won.length - 1 }));
        showGameOver(true);
        return;
      }

      const item = buildWordProItem();
      const posLabel = item.pos === 'i' ? 'أَوَّلُ الْكَلِمَةِ' : (item.pos === 'm' ? 'وَسَطُ الْكَلِمَةِ' : 'آخِرُ الْكَلِمَةِ');
      const choiceCount = wpCfg.level === 'med' ? 4 : 6;
      const choices = shuffle([item.ch, ...pickToughDistractors(item.ch, choiceCount - 1)]);
      const { masked, revealed } = maskWordAt(item.word, item.ch, item.pos, wpCfg.tashkeel);
      let locked = false;

      const speakPrompt = () => AudioEngine.playLetterOnly(item.ch);
      startGameStage(speakPrompt);

      const dots = document.getElementById('game-round-dots');
      if (dots) dots.innerHTML = `<span class="text-lg font-extrabold">${'❤️'.repeat(hearts)}${'🤍'.repeat(3 - hearts)}</span> <span class="text-sm font-extrabold text-[#5C4B3F] mr-1">${arNum(round + 1)}/${arNum(totalRounds)}</span>`;

      const content = document.getElementById('game-content');
      content.innerHTML = `
        <!-- Pro Controls Bar -->
        <div class="bg-[#F1F5F9] border-2 border-[#64748B] rounded-2xl p-2 mb-3 flex items-center justify-center flex-wrap gap-1.5 text-xs sm:text-sm">
          <select id="wp-pos" class="bg-white border-2 border-[#1E293B] rounded-xl px-2 py-1 font-extrabold cursor-pointer">
            <option value="all">📍 كل المواضع</option>
            <option value="i">أول الكلمة</option>
            <option value="m">وسط الكلمة</option>
            <option value="f">آخر الكلمة</option>
          </select>
          <select id="wp-lvl" class="bg-white border-2 border-[#1E293B] rounded-xl px-2 py-1 font-extrabold cursor-pointer">
            <option value="med">متوسط (4 خيارات)</option>
            <option value="hard">صعب (6 متشابهة)</option>
            <option value="expert">🔥 خبير (مؤقت 10ث)</option>
          </select>
          <button id="wp-tash" type="button" class="sb-btn px-2.5 py-1 text-xs min-h-[34px]" style="--btn-bg:${wpCfg.tashkeel ? '#DCFCE7' : '#FEE2E2'};--btn-lip:${wpCfg.tashkeel ? '#16A34A' : '#DC2626'};">
            ${wpCfg.tashkeel ? 'تشكيل: ON' : 'بدون تشكيل'}
          </button>
          <button id="wp-emoji" type="button" class="sb-btn px-2.5 py-1 text-xs min-h-[34px]" style="--btn-bg:${wpCfg.emoji ? '#E0F2FE' : '#E2E8F0'};--btn-lip:${wpCfg.emoji ? '#0284C7' : '#94A3B8'};">
            ${wpCfg.emoji ? 'صورة: ON' : 'بدون صورة'}
          </button>
        </div>

        <!-- Score & Timer Row -->
        <div class="flex items-center justify-between gap-2 mb-2 px-1">
          <span class="bg-[#FEF3C7] border-2 border-[#D97706] rounded-full px-3 py-0.5 text-sm sm:text-base font-extrabold">🎯 ${arNum(score)}</span>
          <span class="bg-[#EEF2FF] border-2 border-[#4F46E5] rounded-full px-3 py-0.5 text-xs sm:text-sm font-extrabold text-[#3730A3]">${posLabel}</span>
          <span class="bg-[#FEE2E2] border-2 border-[#DC2626] rounded-full px-3 py-0.5 text-sm sm:text-base font-extrabold">🔥 ×${arNum(combo)}</span>
        </div>

        ${wpCfg.level === 'expert' ? '<div class="w-full h-3 bg-[#E2E8F0] border-2 border-[#1E293B] rounded-full overflow-hidden mb-3"><div id="wp-timer-bar" class="h-full bg-[#16A34A] transition-all duration-100 ease-linear" style="width:100%"></div></div>' : ''}

        <!-- Word Card -->
        <div class="bg-[#FFFDF7] border-[3.5px] border-[#1E293B] rounded-[26px] p-4 sm:p-6 text-center shadow-[0_6px_0_rgba(30,41,59,0.16)] mb-4">
          ${wpCfg.emoji ? `<div class="text-6xl sm:text-7xl mb-2 leading-none anim-float">${item.emoji}</div>` : '<div class="text-3xl mb-2 opacity-60">🧠</div>'}
          <div id="wp-word-display" class="text-5xl sm:text-6xl font-extrabold text-[#1E293B] leading-relaxed tracking-normal" dir="rtl">${masked}</div>
        </div>

        <!-- Letter Choices Grid -->
        <div class="grid ${choiceCount === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'} gap-3 max-w-2xl mx-auto">
          ${choices.map(ch => `
            <button type="button" data-ch="${ch}" class="wp-choice sb-btn py-4 text-5xl sm:text-6xl font-extrabold min-h-[96px]" style="--btn-bg:#FFF8EC;--btn-lip:#94A3B8;--btn-ink:#1E293B;">
              ${ch}
            </button>
          `).join('')}
        </div>
      `;

      // Hook controls
      document.getElementById('wp-pos').value = wpCfg.pos;
      document.getElementById('wp-lvl').value = wpCfg.level;
      document.getElementById('wp-pos').addEventListener('change', (e) => {
        wpCfg.pos = e.target.value; localStorage.setItem('maghamra_wp_pos', wpCfg.pos); renderRound();
      });
      document.getElementById('wp-lvl').addEventListener('change', (e) => {
        wpCfg.level = e.target.value; localStorage.setItem('maghamra_wp_lvl', wpCfg.level); renderRound();
      });
      document.getElementById('wp-tash').addEventListener('click', () => {
        wpCfg.tashkeel = !wpCfg.tashkeel; localStorage.setItem('maghamra_wp_tash', wpCfg.tashkeel ? 'true' : 'false'); renderRound();
      });
      document.getElementById('wp-emoji').addEventListener('click', () => {
        wpCfg.emoji = !wpCfg.emoji; localStorage.setItem('maghamra_wp_emoji', wpCfg.emoji ? 'true' : 'false'); renderRound();
      });

      // Expert mode 10s countdown timer
      if (wpCfg.level === 'expert') {
        const totalMs = 10000;
        const startTs = Date.now();
        wordProTimer = setInterval(() => {
          const pct = Math.max(0, 100 - ((Date.now() - startTs) / totalMs) * 100);
          const bar = document.getElementById('wp-timer-bar');
          if (bar) {
            bar.style.width = `${pct}%`;
            bar.style.background = pct > 45 ? '#16A34A' : (pct > 20 ? '#F59E0B' : '#DC2626');
          }
          if (pct <= 0 && !locked) {
            locked = true;
            stopWordProTimer();
            hearts--;
            combo = 0;
            recordLetterResult(item.ch, false);
            AudioEngine.play('boing');
            const wd = document.getElementById('wp-word-display');
            if (wd) wd.innerHTML = revealed;
            AudioEngine.playSequence([{ type: 'letterOnly', ch: item.ch }, { type: 'pause', ms: 420 }], () => {
              if (currentScreen === 'games') renderRound();
            });
          }
        }, 80);
      }

      content.querySelectorAll('.wp-choice').forEach(btn => {
        btn.addEventListener('click', () => {
          if (locked) return;
          if (btn.dataset.ch === item.ch) {
            locked = true;
            stopWordProTimer();
            combo++;
            if (combo > maxCombo) maxCombo = combo;
            const bonus = (wpCfg.level === 'expert' ? 25 : (wpCfg.level === 'hard' ? 15 : 10)) + (wpCfg.tashkeel ? 0 : 10) + (wpCfg.emoji ? 0 : 10) + Math.min(20, (combo - 1) * 5);
            score += bonus;
            round++;
            recordLetterResult(item.ch, true);
            correctLetters.add(item.ch);   // النجمة بتروح للحروف اللي اتجاوبت صح فعلاً
            btn.style.setProperty('--btn-bg', '#DCFCE7');
            btn.style.setProperty('--btn-lip', '#15803D');
            const wd = document.getElementById('wp-word-display');
            if (wd) wd.innerHTML = revealed;
            triggerConfetti(22);
            AudioEngine.play('chime');
            showToast(`مُمْتَاز! +${bonus} نُقْطَةً`, '⚡');
            AudioEngine.playSequence([
              { type: 'order', key: 'bravo' },
              { type: 'pause', ms: 160 },
              { type: 'letterOnly', ch: item.ch },
              { type: 'pause', ms: 340 }
            ], () => { if (currentScreen === 'games') renderRound(); });
          } else {
            hearts--;
            combo = 0;
            recordLetterResult(item.ch, false);
            AudioEngine.play('boing');
            btn.classList.remove('anim-wiggle');
            void btn.offsetWidth;
            btn.classList.add('anim-wiggle');
            btn.style.setProperty('--btn-bg', '#FEE2E2');
            btn.style.setProperty('--btn-lip', '#DC2626');
            btn.disabled = true;
            if (dots) dots.innerHTML = `<span class="text-lg font-extrabold">${'❤️'.repeat(Math.max(0, hearts))}${'🤍'.repeat(Math.max(0, 3 - hearts))}</span> <span class="text-sm font-extrabold text-[#5C4B3F] mr-1">${arNum(round + 1)}/${arNum(totalRounds)}</span>`;
            if (hearts <= 0) {
              locked = true;
              stopWordProTimer();
              const wd = document.getElementById('wp-word-display');
              if (wd) wd.innerHTML = revealed;
              AudioEngine.playSequence([{ type: 'letterOnly', ch: item.ch }, { type: 'pause', ms: 420 }], () => showGameOver(false));
            }
          }
        });
      });
    }
    renderRound();
  }

  document.getElementById('pick-word-pro')?.addEventListener('click', () => { AudioEngine.play('pop'); runWordProGame(); });
