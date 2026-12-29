/* ============================================================
   لعبة فرقع البالون
   الملف: js/games/balloons.js
   ============================================================ */
'use strict';
  let balCfg = {
    mode: localStorage.getItem('maghamra_bal_mode') || 'letter', // letter | word | twins | forms | mix
    speed: localStorage.getItem('maghamra_bal_speed') || 'slow'  // slow | med | fast
  };

  function getBalloonDistractors(target, mode) {
    if (mode === 'twins' && typeof TWIN_GROUPS !== 'undefined') {
      const grp = TWIN_GROUPS.find(g => g.includes(target.ch));
      if (grp && grp.length >= 2) {
        const twins = LETTERS.filter(x => grp.includes(x.ch) && x.ch !== target.ch);
        if (twins.length) return twins;
      }
    }
    return LETTERS.filter(x => x.ch !== target.ch);
  }

  function runBalloonGame() {
    let target = pickAdaptiveTarget();
    let popped = 0;
    let score = 0;
    let combo = 0;
    let maxCombo = 0;
    const goal = 7;
    let gameWon = false;

    const speedMap = {
      slow: { base: 7.4, jitter: 1.6, interval: 1850, maxNodes: 3 },
      med:  { base: 5.2, jitter: 1.3, interval: 1350, maxNodes: 4 },
      fast: { base: 3.7, jitter: 1.0, interval: 980,  maxNodes: 5 }
    };

    const randomPastels = ['#FFADAD', '#FFD6A5', '#FDFFB6', '#CAFFBF', '#9BF6FF', '#BDB2FF', '#FFC6FF'];
    const lanes3 = [5, 36, 67];
    const lanes4 = [2, 26, 51, 75];
    let laneIdx = 0;

    const speakPrompt = () => {
      AudioEngine.playSequence([
        { type: 'order', key: 'balloon' },
        { type: 'pause', ms: 160 },
        { type: 'letter', ch: target.ch }
      ]);
    };
    startGameStage(speakPrompt);
    speakPrompt();

    const content = document.getElementById('game-content');
    const dots = document.getElementById('game-round-dots');
    dots.innerHTML = Array.from({ length: goal }, () => '🎈').join('');

    function renderTargetBadge() {
      const badge = document.getElementById('bal-target-badge');
      if (!badge) return;
      const showLetter = balCfg.mode !== 'word';
      badge.innerHTML = `
        <div id="bal-target-circle" class="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-[3.5px] border-[#2E221B] flex items-center justify-center shadow-inner shrink-0" style="background:${state.balloonColorHint ? '#F7B538' : '#FFF8EC'};">
          <span class="text-5xl sm:text-6xl font-extrabold text-[#2E221B] leading-none">${showLetter ? target.ch : '❓'}</span>
        </div>
        <div class="flex flex-col items-center leading-tight">
          <span class="text-4xl sm:text-5xl leading-none">${target.emoji}</span>
          <span class="text-base sm:text-lg font-extrabold text-[#2E221B] mt-0.5">${target.word || target.name}</span>
        </div>
        <div class="flex flex-col items-center px-2 border-r-2 border-[#DFC9AD]">
          <span id="bal-score-val" class="text-xl sm:text-2xl font-extrabold text-[#C94938]">${arNum(score)}</span>
          <span class="text-[11px] font-bold text-[#5C4B3F]">نُقَاط</span>
        </div>
      `;
    }

    content.innerHTML = `
      <!-- Complexity Controls Bar -->
      <div class="bg-[#FFF8EC] border-2 border-[#DFC9AD] rounded-2xl p-2 sm:p-2.5 mb-2.5 flex items-center justify-center flex-wrap gap-1.5 sm:gap-2">
        <select id="bal-mode-sel" class="bg-[#FFFDF7] border-2 border-[#2E221B] rounded-xl px-2 py-1 text-xs sm:text-sm font-extrabold cursor-pointer">
          <option value="letter">🔤 مطابقة الحرف</option>
          <option value="word">🖼️ بالصورة فقط (ذاكرة!)</option>
          <option value="twins">🔍 تحدّي التوأم (ب/ت/ث)</option>
          <option value="forms">✍️ أشكال الحرف (بـ/ـبـ/ـب)</option>
          <option value="mix">🔥 متغيّر (حرف جديد كل شوية)</option>
        </select>
        <select id="bal-speed-sel" class="bg-[#FFFDF7] border-2 border-[#2E221B] rounded-xl px-2 py-1 text-xs sm:text-sm font-extrabold cursor-pointer">
          <option value="slow">🐢 بطيء (3 سنوات)</option>
          <option value="med">🐇 متوسط</option>
          <option value="fast">🚀 سريع (حماس!)</option>
        </select>
        <button id="btn-toggle-bal-color" type="button" class="sb-btn px-3 py-1 text-xs sm:text-sm min-h-[36px]" style="--btn-bg:${state.balloonColorHint ? '#F7B538' : '#E2E8F0'};--btn-lip:${state.balloonColorHint ? '#D48814' : '#94A3B8'};">
          ${state.balloonColorHint ? '🎨 أصفر: ON' : '🎨 ألوان عشوائية'}
        </button>
      </div>

      <!-- Target Badge + Live Combo Pill -->
      <div class="flex items-center justify-center flex-wrap gap-2 mb-2">
        <div id="bal-target-badge" class="inline-flex items-center gap-3 bg-[#FFFDF7] border-[3.5px] border-[#2E221B] rounded-[26px] px-4 py-2 shadow-[0_5px_0_rgba(46,34,27,0.14)] anim-halo"></div>
        <div id="bal-combo-pill" class="hidden inline-flex items-center gap-1 bg-[#FEF08A] border-[3px] border-[#CA8A04] rounded-full px-3.5 py-1.5 text-base sm:text-lg font-extrabold text-[#854D0E] shadow-md anim-bounce">
          🔥 ×<span id="bal-combo-num">0</span>
        </div>
      </div>

      <!-- Balloon Sky Stage -->
      <div id="balloon-sky" class="relative w-full h-[350px] sm:h-[400px] rounded-[26px] border-[3px] border-[#2E221B] overflow-hidden bg-gradient-to-b from-[#93C5FD] via-[#D8F3FC] to-[#FFF8EC]">
        <div class="pointer-events-none select-none absolute top-3 right-6 text-4xl opacity-60">☁️</div>
        <div class="pointer-events-none select-none absolute top-10 left-8 text-3xl opacity-50">☁️</div>
      </div>
    `;

    const modeSel = document.getElementById('bal-mode-sel');
    const speedSel = document.getElementById('bal-speed-sel');
    modeSel.value = balCfg.mode;
    speedSel.value = balCfg.speed;
    renderTargetBadge();

    const sky = document.getElementById('balloon-sky');

    function restartSpawnLoop() {
      stopBalloons();
      const sp = speedMap[balCfg.speed] || speedMap.slow;
      balloonTimer = setInterval(spawnBalloon, sp.interval);
    }

    modeSel.addEventListener('change', (e) => {
      balCfg.mode = e.target.value;
      localStorage.setItem('maghamra_bal_mode', balCfg.mode);
      AudioEngine.play('pop');
      renderTargetBadge();
      speakPrompt();
    });

    speedSel.addEventListener('change', (e) => {
      balCfg.speed = e.target.value;
      localStorage.setItem('maghamra_bal_speed', balCfg.speed);
      AudioEngine.play('pop');
      restartSpawnLoop();
    });

    document.getElementById('btn-toggle-bal-color').addEventListener('click', (e) => {
      state.balloonColorHint = !state.balloonColorHint;
      saveState();
      AudioEngine.play('pop');
      e.currentTarget.textContent = state.balloonColorHint ? '🎨 أصفر: ON' : '🎨 ألوان عشوائية';
      e.currentTarget.style.setProperty('--btn-bg', state.balloonColorHint ? '#F7B538' : '#E2E8F0');
      e.currentTarget.style.setProperty('--btn-lip', state.balloonColorHint ? '#D48814' : '#94A3B8');
      const tc = document.getElementById('bal-target-circle');
      if (tc) tc.style.background = state.balloonColorHint ? '#F7B538' : '#FFF8EC';
      sky.querySelectorAll('.balloon-node').forEach(node => {
        if (node.dataset.golden === '1') return;
        const isT = node.dataset.isTarget === '1';
        node.style.background = state.balloonColorHint ? (isT ? '#F7B538' : '#E0F2FE') : randomPastels[Math.floor(Math.random() * randomPastels.length)];
      });
    });

    function showPopFX(x, y, label, ringColor = '#F7B538') {
      const ring = document.createElement('div');
      ring.className = 'bal-ring-pop';
      ring.style.left = `${x}px`;
      ring.style.top = `${y}px`;
      ring.style.borderColor = ringColor;
      sky.appendChild(ring);
      setTimeout(() => ring.remove(), 480);

      const txt = document.createElement('div');
      txt.className = 'bal-score-pop';
      txt.style.left = `${x}px`;
      txt.style.top = `${y}px`;
      txt.textContent = label;
      sky.appendChild(txt);
      setTimeout(() => txt.remove(), 860);
    }

    function updateComboUI() {
      const pill = document.getElementById('bal-combo-pill');
      const num = document.getElementById('bal-combo-num');
      const scEl = document.getElementById('bal-score-val');
      if (scEl) scEl.textContent = String(score);
      if (pill && num) {
        if (combo >= 2) {
          pill.classList.remove('hidden');
          num.textContent = String(combo);
        } else {
          pill.classList.add('hidden');
        }
      }
    }

    function getDisplayGlyph(lObj) {
      if (balCfg.mode === 'forms' && typeof LETTER_FORMS !== 'undefined' && LETTER_FORMS[lObj.ch]) {
        const lf = LETTER_FORMS[lObj.ch];
        const choices = [lf.i, lf.m, lf.f];
        return choices[Math.floor(Math.random() * choices.length)];
      }
      return lObj.ch;
    }

    function spawnBalloon() {
      if (gameWon || !document.getElementById('balloon-sky')) return;
      const sp = speedMap[balCfg.speed] || speedMap.slow;
      if (sky.querySelectorAll('.balloon-node').length >= sp.maxNodes) return;

      const distractors = getBalloonDistractors(target, balCfg.mode);
      const isTarget = Math.random() < (balCfg.mode === 'twins' ? 0.56 : 0.62);
      const isGolden = isTarget && Math.random() < 0.22; // Shimmering golden 2× bonus balloon!
      const letterObj = isTarget ? target : distractors[Math.floor(Math.random() * distractors.length)];

      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.isTarget = isTarget ? '1' : '0';
      b.dataset.golden = isGolden ? '1' : '0';
      b.className = 'balloon-node font-extrabold text-4xl sm:text-5xl text-[#2E221B]';
      if (isGolden) {
        b.classList.add('bal-golden');
      } else {
        b.style.background = state.balloonColorHint
          ? (isTarget ? '#F7B538' : '#E0F2FE')
          : randomPastels[Math.floor(Math.random() * randomPastels.length)];
      }
      b.style.opacity = '1';

      const skyW = sky.clientWidth || 320;
      const bw = Math.min(102, Math.max(76, Math.floor(skyW * 0.27)));
      const pad = 10;
      const maxLeft = Math.max(pad, skyW - bw - pad);
      const laneCount = skyW < 420 ? 3 : (sp.maxNodes >= 4 ? 4 : 3);
      const slot = laneIdx % laneCount;
      const leftPx = laneCount <= 1 ? pad : Math.round(pad + (slot * (maxLeft - pad)) / (laneCount - 1));
      b.style.width = `${bw}px`;
      b.style.height = `${Math.round(bw * 1.18)}px`;
      b.style.left = `${leftPx}px`;
      b.style.right = 'auto';
      laneIdx++;

      const dur = sp.base + Math.random() * sp.jitter;
      b.style.animation = `balloon-rise ${dur}s linear forwards`;
      const glyph = getDisplayGlyph(letterObj);
      b.innerHTML = isGolden
        ? `<span class="text-xs absolute -top-2 right-2 bg-[#B45309] text-white px-1.5 rounded-full">×2</span><span>${glyph}</span>`
        : `<span>${glyph}</span>`;

      b.addEventListener('click', () => {
        if (gameWon) return;
        const skyRect = sky.getBoundingClientRect();
        const bRect = b.getBoundingClientRect();
        const cx = bRect.left - skyRect.left + bRect.width / 2;
        const cy = bRect.top - skyRect.top + bRect.height / 2;

        if (letterObj.ch === target.ch) {
          combo++;
          if (combo > maxCombo) maxCombo = combo;
          const pts = (isGolden ? 20 : 10) + Math.min(20, (combo - 1) * 5);
          score += pts;
          const gainStars = isGolden ? 2 : 1;
          popped = Math.min(goal, popped + gainStars);
          if (typeof recordLetterResult === 'function') recordLetterResult(target.ch, true);

          AudioEngine.play(isGolden ? 'chime' : 'balloon');
          showPopFX(cx, cy, isGolden ? `🌟 +${pts}` : `+${pts}`, isGolden ? '#F59E0B' : '#2E6E3C');
          b.remove();
          dots.innerHTML = Array.from({ length: goal }, (_, i) => i < popped ? '⭐' : '🎈').join('');
          updateComboUI();
          triggerConfetti(isGolden ? 28 : 12);

          if (popped >= goal) {
            gameWon = true;
            stopBalloons();
            awardStar(target.ch, 'game', `بَطَلُ الْبَالُونَاتِ! ${arNum(score)} نُقْطَةً`);
            AudioEngine.playSequence([
              { type: 'order', key: 'bravo' },
              { type: 'pause', ms: 180 },
              { type: 'letter', ch: target.ch }
            ]);
            content.innerHTML = `
              <div class="text-center py-7 anim-pop">
                <div class="text-7xl mb-2">🏆🎉🎈</div>
                <h3 class="text-3xl font-extrabold mb-3 text-[#2E6E3C]">مُمْتَاز! فَرْقَعْتَ كُلَّ الْبَالُونَاتِ!</h3>
                <div class="flex items-center justify-center gap-3 mb-5 flex-wrap">
                  <span class="bg-[#FEF3C7] border-2 border-[#D97706] rounded-2xl px-4 py-2 text-xl font-extrabold">🎯 النِّقَاط: ${arNum(score)}</span>
                  <span class="bg-[#FEE2E2] border-2 border-[#DC2626] rounded-2xl px-4 py-2 text-xl font-extrabold">🔥 أَقْوَى سِلْسِلَة: ×${maxCombo}</span>
                </div>
                <button id="btn-replay-bal" type="button" class="sb-btn px-8 py-4 text-2xl" style="--btn-bg:#F7B538;--btn-lip:#D48814;">🎈 اِلْعَبْ مَرَّةً أُخْرَى</button>
              </div>
            `;
            document.getElementById('btn-replay-bal').addEventListener('click', runBalloonGame);
          } else {
            // In MIX mode, switch to a fresh target letter every 2 pops for high excitement!
            if (balCfg.mode === 'mix' && (popped % 2 === 0)) {
              let nextT = pickAdaptiveTarget();
              if (nextT.ch === target.ch) nextT = LETTERS[(LETTERS.indexOf(target) + 1) % LETTERS.length];
              target = nextT;
              renderTargetBadge();
              speakPrompt();
            } else if (isGolden || popped % 2 === 1) {
              AudioEngine.playLetterVoice(target.ch);
            }
          }
        } else {
          combo = 0;
          updateComboUI();
          if (typeof recordLetterResult === 'function') recordLetterResult(target.ch, false);
          AudioEngine.play('boing');
          showPopFX(cx, cy, '❌', '#C94938');
          b.classList.remove('anim-wiggle');
          void b.offsetWidth;
          b.classList.add('anim-wiggle');
          AudioEngine.playLetterVoice(target.ch);
        }
      });

      b.addEventListener('animationend', () => b.remove());
      sky.appendChild(b);
    }

    spawnBalloon();
    setTimeout(spawnBalloon, 700);
    restartSpawnLoop();
  }

  // Game 3: Picture-Letter Match (صل الصورة بالحرف)
