/* ============================================================
   المستوى الثاني: قطار الدمج
   الملف: js/level2/train.js
   ============================================================ */
'use strict';
  function openL2Train() {
    const st = l2EnterStage();
    if (!st) return;
    let score = 0, speed = 'slow', token = 0, rafId = 0, currentItem = null;
    const stopAnim = () => { if (rafId) { cancelAnimationFrame(rafId); rafId = 0; } };
    const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
    const easeInOut = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const render = (reuseItem) => {
      stopAnim();
      const my = ++token;
      const pool = l2GetWordPool();
      const item = reuseItem || pool[Math.floor(Math.random() * pool.length)];
      currentItem = item;
      const glyphs = l2ShapeGlyphs(item.word);
      const isSR = item.word in l2SR;
      const durationMs = speed === 'slow' ? 5400 : speed === 'med' ? 3500 : 2000;
      let voicedOnce = false;

      st.innerHTML = `
        <div dir="rtl" class="text-center">
          <div class="flex justify-between items-center flex-wrap gap-2 mb-3">
            <span class="font-extrabold text-[#1F2937] text-lg">قِطَارُ الدَّمْجِ وَالطَّلَاقَةِ</span>
            <div class="flex gap-1.5">
              <button type="button" data-sp="slow" class="l2t-speed-pill ${speed==='slow'?'active':''}">بطيء</button>
              <button type="button" data-sp="med" class="l2t-speed-pill ${speed==='med'?'active':''}">متوسط</button>
              <button type="button" data-sp="fast" class="l2t-speed-pill ${speed==='fast'?'active':''}">سريع</button>
            </div>
          </div>
          ${isSR ? '<div class="inline-block px-3 py-0.5 mb-2 rounded-full bg-[#F5ECE0] border border-[#DFD2BA] text-xs font-extrabold text-[#8B5E34]">كلمة مراجعة ذكية</div>' : ''}
          <div class="l2-train-stage my-2">
            <div class="l2-morph-wrap">
              <div id="l2t-base" class="l2-baseline"></div>
              <div id="l2t-track" class="l2-train-track">${glyphs.map((g, i) => `
                <span class="l2-syl" data-i="${i}">
                  <span class="g-iso">${g.iso}</span>
                  <span class="g-pos">${g.pos}</span>
                  ${g.hasNext ? '<svg class="l2-arm-svg" viewBox="0 0 22 10" aria-hidden="true"><line class="l2-arm-line" x1="21" y1="5" x2="1" y2="5" stroke-dasharray="20" stroke-dashoffset="20"/></svg>' : ''}
                  ${g.breakAfter ? '<span class="l2-no-conn-dot" title="حرف لا يتصل بما بعده"></span>' : ''}
                </span>`).join('')}</div>
              <div id="l2t-full" class="l2-full-overlay">${item.word}</div>
            </div>
            <div id="l2t-phase" class="l2-phase-pill">حروف منفصلة</div>
            <div class="l2-scrub-wrap" dir="rtl">
              <input id="l2t-scrub" type="range" min="0" max="1000" value="0" class="l2-scrub" aria-label="شريط متابعة تحول الحروف">
              <div class="flex justify-between text-[11px] font-bold text-[#6B7280] mt-1.5 px-0.5">
                <span>منفصلة</span>
                <span>تتصل</span>
                <span>كلمة كاملة</span>
              </div>
            </div>
          </div>
          <div class="flex justify-center flex-wrap gap-2 mt-4">
            <button id="l2t-merge" type="button" class="sb-btn px-5 py-2.5 text-base" style="--btn-bg:#0F766E;--btn-lip:#0B554F;--btn-ink:#FFFFFF;">▶ أَعِدِ الدَّمْجَ</button>
            <button id="l2t-hear" type="button" class="sb-btn px-5 py-2.5 text-base" style="--btn-bg:#FFFFFF;--btn-lip:#D6CBB8;--btn-ink:#1F2937;">🔊 اِسْمَعْ</button>
            <button id="l2t-next" type="button" class="sb-btn px-5 py-2.5 text-base" style="--btn-bg:#E6F4F1;--btn-lip:#99D5C9;--btn-ink:#0F766E;">✓ التَّالِي</button>
            <button id="l2t-hard" type="button" class="sb-btn px-4 py-2.5 text-sm" style="--btn-bg:#F5ECE0;--btn-lip:#DECBAE;--btn-ink:#8B5E34;">🔁 صَعْبَة</button>
          </div>
          <div class="text-xs font-bold text-[#6B7280] mt-3">اسحب الشريط لإبطاء أو إعادة التحوّل • كلمات متقنة: ${score}</div>
        </div>`;

      const tr = st.querySelector('#l2t-track');
      const fl = st.querySelector('#l2t-full');
      const ph = st.querySelector('#l2t-phase');
      const base = st.querySelector('#l2t-base');
      const scrub = st.querySelector('#l2t-scrub');
      const nodes = Array.from(st.querySelectorAll('#l2t-track .l2-syl'));

      const applyFrame = (rawP) => {
        const p = clamp(rawP, 0, 1);
        if (scrub) scrub.value = String(Math.round(p * 1000));

        const cardDissolve = easeInOut(clamp((p - 0.05) / 0.28));
        const morphT = easeInOut(clamp((p - 0.16) / 0.44));
        const strokeT = easeInOut(clamp((p - 0.24) / 0.34));
        const gapT = easeInOut(clamp((p - 0.42) / 0.38));
        const fuseT = easeInOut(clamp((p - 0.78) / 0.22));

        // Track spacing & clean fade into true shaped word
        if (tr) {
          tr.style.gap = `${(22 * (1 - gapT)).toFixed(2)}px`;
          tr.style.opacity = `${(1 - fuseT).toFixed(3)}`;
          tr.style.transform = `scale(${(1 + 0.015 * fuseT).toFixed(3)})`;
        }
        if (base) base.style.opacity = `${(1 - fuseT * 0.65).toFixed(3)}`;

        // Dynamic scrub bar fill
        if (scrub) {
          const pct = (p * 100).toFixed(1);
          scrub.style.background = `linear-gradient(to left, #0F766E ${pct}%, #E5D9C3 ${pct}%)`;
        }

        nodes.forEach((n, idx) => {
          const alpha = 1 - cardDissolve;
          const padX = (13 * (1 - gapT)).toFixed(2);
          const padY = (6 * (1 - gapT)).toFixed(2);
          n.style.borderColor = `rgba(226,215,197,${alpha.toFixed(3)})`;
          n.style.backgroundColor = `rgba(255,255,255,${alpha.toFixed(3)})`;
          n.style.boxShadow = alpha > 0.05 ? `0 6px 16px rgba(31,41,55,${(0.06 * alpha).toFixed(3)})` : 'none';
          n.style.padding = `${padY}px ${padX}px`;

          // Gentle subtle right-to-left wave
          const waveCenter = 0.06 + (idx / Math.max(1, nodes.length)) * 0.22;
          const dist = Math.abs(p - waveCenter);
          const lift = dist < 0.10 ? (1 - dist / 0.10) * 5 : 0;
          n.style.transform = `translateY(${(-lift).toFixed(2)}px)`;

          // Feathered soft right-to-left reveal (no sharp rectangular cut!)
          const gIso = n.querySelector('.g-iso');
          const gPos = n.querySelector('.g-pos');
          if (gIso && gPos) {
            gIso.style.opacity = `${(1 - morphT).toFixed(3)}`;
            gIso.style.transform = `scale(${(1 - 0.04 * morphT).toFixed(3)})`;
            const edge = morphT * 135;
            const mask = `linear-gradient(to left, rgba(0,0,0,1) ${Math.max(0, edge - 35).toFixed(1)}%, rgba(0,0,0,0) ${edge.toFixed(1)}%)`;
            gPos.style.webkitMaskImage = mask;
            gPos.style.maskImage = mask;
            gPos.style.opacity = `${Math.min(1, morphT * 1.15).toFixed(3)}`;
          }

          // Refined calligraphic SVG baseline stroke extending from right to left
          const line = n.querySelector('.l2-arm-line');
          const svg = n.querySelector('.l2-arm-svg');
          if (line && svg) {
            line.setAttribute('stroke-dashoffset', (20 * (1 - strokeT)).toFixed(2));
            const vis = strokeT * (1 - fuseT * 1.3);
            svg.style.opacity = `${clamp(vis * 1.15).toFixed(3)}`;
          }

          // Quiet muted terracotta marker for non-connecting letters
          const dot = n.querySelector('.l2-no-conn-dot');
          if (dot) {
            const dotVis = clamp(strokeT * 1.1) * (1 - gapT * 1.35);
            dot.style.opacity = `${clamp(dotVis).toFixed(3)}`;
            dot.style.transform = `translateY(-50%) scale(${clamp(strokeT).toFixed(3)})`;
          }
        });

        // Seamless ink fusion into real browser-shaped word
        if (fl) {
          fl.style.opacity = `${fuseT.toFixed(3)}`;
          fl.style.transform = `scale(${(0.97 + 0.03 * fuseT).toFixed(3)})`;
          fl.style.textShadow = fuseT > 0.55 ? `0 3px 16px rgba(15,118,110,${((fuseT - 0.55) * 0.32).toFixed(3)})` : 'none';
        }

        // Calm phase label
        if (ph) {
          if (p < 0.22) {
            ph.className = 'l2-phase-pill';
            ph.textContent = '١. حروف منفصلة';
          } else if (p < 0.54) {
            ph.className = 'l2-phase-pill p-active';
            ph.textContent = '٢. تأخذ شكلها المتصل';
          } else if (p < 0.88) {
            ph.className = 'l2-phase-pill p-active';
            ph.textContent = '٣. تندمج الحروف معاً';
          } else {
            ph.className = 'l2-phase-pill p-done';
            ph.textContent = '٤. كلمة كاملة';
          }
        }
      };

      const playMorph = (fromP = 0) => {
        stopAnim();
        voicedOnce = false;
        const myRun = ++token;
        const startT = performance.now ? performance.now() : Date.now();
        const remainMs = Math.max(250, durationMs * (1 - fromP));
        const tick = (now) => {
          if (myRun !== token) return;
          const tNow = now || Date.now();
          const nextP = clamp(fromP + (tNow - startT) / remainMs, 0, 1);
          applyFrame(nextP);
          if (nextP < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            rafId = 0;
            if (!voicedOnce) {
              voicedOnce = true;
              AudioEngine.playNBWord(item.word);
            }
          }
        };
        applyFrame(fromP);
        rafId = requestAnimationFrame(tick);
      };

      if (scrub) {
        scrub.addEventListener('input', () => { stopAnim(); token++; applyFrame(Number(scrub.value) / 1000); });
        scrub.addEventListener('change', () => { if (Number(scrub.value) >= 960) AudioEngine.playNBWord(item.word); });
      }
      st.querySelectorAll('[data-sp]').forEach(b => b.addEventListener('click', () => {
        speed = b.dataset.sp; AudioEngine.play('pop'); render(currentItem);
      }));
      st.querySelector('#l2t-merge').addEventListener('click', () => playMorph(0));
      st.querySelector('#l2t-hear').addEventListener('click', () => AudioEngine.playNBWord(item.word));
      // No confetti covering the next word's animation! Only celebrate real new sticker milestones inside awardStar.
      st.querySelector('#l2t-next').addEventListener('click', () => {
        stopAnim();
        score++;
        l2MarkHit(item.word);
        l2Reward('أحسنت! نجمة جديدة ⭐', { skipConfetti: true, key: 'l2:train:' + item.word });
        render();
      });
      st.querySelector('#l2t-hard').addEventListener('click', () => {
        stopAnim();
        l2MarkMiss(item.word);
        AudioEngine.play('pop');
        showToast('أُضيفت لقائمة المراجعة الذكية', '🔁');
        render();
      });

      playMorph(0);
    };
    render();
  }

  // ---- L2-2: قَارِئُ الْجُمَلِ الْمُتَدَرِّجُ (HQ 48kbps Full-Sentence Audio) ----
