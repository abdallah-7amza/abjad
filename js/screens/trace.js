/* ============================================================
   سبورة التتبع والتلوين
   الملف: js/screens/trace.js
   ============================================================ */
'use strict';
  // === 8. ALIVE, DOT-AWARE, AUTO-ADVANCING COLORING & TRACING STUDIO ===
  let traceColor = 'rainbow';
  let traceBrushSize = 42;
  let traceRainbowHue = 0;
  let traceClipInside = localStorage.getItem('maghamra_trace_clip') !== 'false';
  let traceAutoAdvance = localStorage.getItem('maghamra_trace_auto') !== 'false';
  let traceStrokes = 0;
  let traceCoverage = 0;
  let traceAccuracy = 100;
  let traceCompleted = false;
  let traceEvaluator = null;
  let traceSparkles = [];
  let traceAnimRaf = null;
  let traceHintPulse = 0;
  let traceDashOffset = 0;
  let traceAutoTimer = null;
  let traceAutoInterval = null;
  let traceLastStarPt = null;

  function cancelTraceAutoAdvance() {
    AudioEngine.cancelSequence();
    if (traceAutoTimer) { clearTimeout(traceAutoTimer); traceAutoTimer = null; }
    if (traceAutoInterval) { clearInterval(traceAutoInterval); traceAutoInterval = null; }
    const ov = document.getElementById('trace-win-overlay');
    if (ov) ov.classList.add('hidden');
  }

  function updateTraceClipUI() {
    const btn = document.getElementById('btn-trace-clip');
    if (!btn) return;
    if (traceClipInside) {
      btn.textContent = '✂️ داخل الحرف: مُفعَّل';
      btn.style.setProperty('--btn-bg', '#E3F5E8');
      btn.style.setProperty('--btn-lip', '#74B586');
    } else {
      btn.textContent = '✏️ وضع حر (تحدّي)';
      btn.style.setProperty('--btn-bg', '#FCEAD2');
      btn.style.setProperty('--btn-lip', '#C9A882');
    }
  }

  function updateTraceAutoUI() {
    const btn = document.getElementById('btn-trace-auto');
    if (!btn) return;
    if (traceAutoAdvance) {
      btn.textContent = '⏭️ انتقال تلقائي: مُفعَّل';
      btn.style.setProperty('--btn-bg', '#E0F2FE');
      btn.style.setProperty('--btn-lip', '#7DD3FC');
    } else {
      btn.textContent = '⏸️ انتقال تلقائي: مُغلق';
      btn.style.setProperty('--btn-bg', '#F1F5F9');
      btn.style.setProperty('--btn-lip', '#94A3B8');
    }
  }
  updateTraceClipUI();
  updateTraceAutoUI();

  function drawStarShape(c, x, y, r, rot, fill) {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    c.fillStyle = fill;
    c.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = (i * 4 * Math.PI) / 5 - Math.PI / 2;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath();
    c.fill();
    c.restore();
  }

  // Detect small separate dot/hamza islands inside the 110x110 letter mask via BFS
  function detectLetterComponents(targetData, evalSize) {
    const visited = new Uint8Array(evalSize * evalSize);
    const comps = [];
    const stack = [];
    for (let y = 0; y < evalSize; y++) {
      for (let x = 0; x < evalSize; x++) {
        const idx = y * evalSize + x;
        if (visited[idx] || targetData[idx * 4 + 3] <= 80) continue;
        const pixels = [];
        let sumX = 0, sumY = 0;
        let minX = x, maxX = x, minY = y, maxY = y;
        stack.push(idx);
        visited[idx] = 1;
        while (stack.length > 0) {
          const cur = stack.pop();
          const cy = Math.floor(cur / evalSize);
          const cx = cur - cy * evalSize;
          pixels.push(cur);
          sumX += cx; sumY += cy;
          if (cx < minX) minX = cx; if (cx > maxX) maxX = cx;
          if (cy < minY) minY = cy; if (cy > maxY) maxY = cy;
          const nbs = [cur - 1, cur + 1, cur - evalSize, cur + evalSize];
          for (const nb of nbs) {
            if (nb < 0 || nb >= evalSize * evalSize || visited[nb]) continue;
            const ny = Math.floor(nb / evalSize);
            const nx = nb - ny * evalSize;
            if (Math.abs(nx - cx) > 1) continue;
            if (targetData[nb * 4 + 3] > 80) {
              visited[nb] = 1;
              stack.push(nb);
            }
          }
        }
        if (pixels.length >= 6) {
          comps.push({
            pixels,
            count: pixels.length,
            cx: (sumX / pixels.length) * 4,
            cy: (sumY / pixels.length) * 4,
            r: Math.max(18, Math.max(maxX - minX, maxY - minY) * 2.3 + 10),
            done: false
          });
        }
      }
    }
    if (comps.length === 0) return { bodyPixels: [], dots: [] };
    comps.sort((a, b) => b.count - a.count);
    const body = comps[0];
    const dots = comps.slice(1).filter(c => c.count <= body.count * 0.42 && c.count >= 6);
    // Keep bodyPixels as all pixels from body (plus any huge non-dot secondary parts)
    const bodyPixels = [...body.pixels];
    comps.slice(1).forEach(c => {
      if (c.count > body.count * 0.42) bodyPixels.push(...c.pixels);
    });
    return { bodyPixels, dots };
  }

  function setupTracingCanvas(canvasId, letterChar) {
    cancelTraceAutoAdvance();
    if (traceAnimRaf) { cancelAnimationFrame(traceAnimRaf); traceAnimRaf = null; }
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const size = 440;
    const evalSize = 110;
    canvas.width = size;
    canvas.height = size;
    traceStrokes = 0;
    traceCoverage = 0;
    traceAccuracy = 100;
    traceCompleted = false;
    traceSparkles = [];
    traceHintPulse = 0;
    traceLastStarPt = null;

    // Layer A: Offscreen paint canvas
    const paintCanvas = document.createElement('canvas');
    paintCanvas.width = size;
    paintCanvas.height = size;
    const pCtx = paintCanvas.getContext('2d');

    // Layer B: Full-res clip mask (letter + generous padding around dots/edges)
    const clipMaskCanvas = document.createElement('canvas');
    clipMaskCanvas.width = size;
    clipMaskCanvas.height = size;
    const cmCtx = clipMaskCanvas.getContext('2d');
    cmCtx.clearRect(0, 0, size, size);
    cmCtx.textAlign = 'center';
    cmCtx.textBaseline = 'middle';
    cmCtx.font = "800 285px 'Baloo Bhaijaan 2', sans-serif";
    cmCtx.fillStyle = '#000';
    cmCtx.fillText(letterChar, size / 2, size / 2 + 12);
    cmCtx.strokeStyle = '#000';
    cmCtx.lineWidth = 14;
    cmCtx.lineJoin = 'round';
    cmCtx.lineCap = 'round';
    cmCtx.strokeText(letterChar, size / 2, size / 2 + 12);

    // Layer C: Offscreen clipped paint buffer
    const clippedPaintCanvas = document.createElement('canvas');
    clippedPaintCanvas.width = size;
    clippedPaintCanvas.height = size;
    const cpCtx = clippedPaintCanvas.getContext('2d');

    // Eval mask 1: Exact letter mask
    const targetMaskCanvas = document.createElement('canvas');
    targetMaskCanvas.width = evalSize;
    targetMaskCanvas.height = evalSize;
    const tmCtx = targetMaskCanvas.getContext('2d', { willReadFrequently: true });
    tmCtx.clearRect(0, 0, evalSize, evalSize);
    tmCtx.textAlign = 'center';
    tmCtx.textBaseline = 'middle';
    tmCtx.font = "800 71px 'Baloo Bhaijaan 2', sans-serif";
    tmCtx.fillStyle = '#000';
    tmCtx.fillText(letterChar, evalSize / 2, evalSize / 2 + 3);
    const targetData = tmCtx.getImageData(0, 0, evalSize, evalSize).data;

    // Detect body + dot/hamza islands!
    const { bodyPixels, dots } = detectLetterComponents(targetData, evalSize);
    const bodyTotal = Math.max(1, bodyPixels.length);

    // Eval mask 2: Corridor mask for freehand challenge
    const corridorCanvas = document.createElement('canvas');
    corridorCanvas.width = evalSize;
    corridorCanvas.height = evalSize;
    const coCtx = corridorCanvas.getContext('2d', { willReadFrequently: true });
    coCtx.clearRect(0, 0, evalSize, evalSize);
    coCtx.textAlign = 'center';
    coCtx.textBaseline = 'middle';
    coCtx.font = "800 71px 'Baloo Bhaijaan 2', sans-serif";
    coCtx.fillStyle = '#000';
    coCtx.fillText(letterChar, evalSize / 2, evalSize / 2 + 3);
    coCtx.strokeStyle = '#000';
    coCtx.lineWidth = 10;
    coCtx.lineJoin = 'round';
    coCtx.lineCap = 'round';
    coCtx.strokeText(letterChar, evalSize / 2, evalSize / 2 + 3);
    const corridorData = coCtx.getImageData(0, 0, evalSize, evalSize).data;

    // Eval mask 3: User stroke mask
    const userMaskCanvas = document.createElement('canvas');
    userMaskCanvas.width = evalSize;
    userMaskCanvas.height = evalSize;
    const umCtx = userMaskCanvas.getContext('2d', { willReadFrequently: true });

    let totalTargetPixels = 0;
    for (let i = 3; i < targetData.length; i += 4) {
      if (targetData[i] > 80) totalTargetPixels++;
    }
    if (totalTargetPixels < 1) totalTargetPixels = 1;

    function updateDotsPill() {
      const pill = document.getElementById('trace-dots-pill');
      if (!pill) return;
      if (dots.length === 0) {
        pill.classList.add('hidden');
        return;
      }
      pill.classList.remove('hidden');
      const icons = dots.map(d => d.done ? '⭐' : '⚪').join('');
      const doneCount = dots.filter(d => d.done).length;
      pill.innerHTML = `<span>النُّقَطُ:</span><span>${icons}</span><span>(${doneCount}/${dots.length})</span>`;
      pill.style.background = doneCount === dots.length ? '#DCFCE7' : '#FFF8EC';
      pill.style.borderColor = doneCount === dots.length ? '#2E6E3C' : '#2E221B';
    }
    updateDotsPill();

    function compositeCanvas() {
      ctx.clearRect(0, 0, size, size);

      // 1. Warm storybook paper background with soft guide lines
      ctx.fillStyle = '#FFFDF7';
      ctx.fillRect(0, 0, size, size);
      ctx.save();
      ctx.strokeStyle = 'rgba(135, 189, 208, 0.22)';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 8]);
      for (const y of [110, 220, 330]) {
        ctx.beginPath();
        ctx.moveTo(16, y);
        ctx.lineTo(size - 16, y);
        ctx.stroke();
      }
      ctx.restore();

      // 2. Alive guide fill underneath paint
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = "800 285px 'Baloo Bhaijaan 2', sans-serif";
      ctx.fillStyle = traceCompleted
        ? 'rgba(46, 110, 60, 0.16)'
        : (traceHintPulse > 0
          ? `rgba(247, 181, 56, ${0.22 + Math.sin(traceHintPulse * 0.28) * 0.14})`
          : 'rgba(223, 201, 173, 0.34)');
      ctx.fillText(letterChar, size / 2, size / 2 + 12);
      ctx.restore();

      // 3. Draw user paint (clipped cleanly inside letter OR freehand)
      if (traceClipInside) {
        cpCtx.clearRect(0, 0, size, size);
        cpCtx.globalCompositeOperation = 'source-over';
        cpCtx.drawImage(paintCanvas, 0, 0);
        cpCtx.globalCompositeOperation = 'destination-in';
        cpCtx.drawImage(clipMaskCanvas, 0, 0);
        cpCtx.globalCompositeOperation = 'source-over';
        ctx.drawImage(clippedPaintCanvas, 0, 0);
      } else {
        ctx.drawImage(paintCanvas, 0, 0);
      }

      // 4. Alive marching-ants glowing dotted outline ON TOP
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = "800 285px 'Baloo Bhaijaan 2', sans-serif";
      ctx.setLineDash([12, 10]);
      ctx.lineDashOffset = -traceDashOffset;
      ctx.lineWidth = traceHintPulse > 0 ? 7 : (traceCompleted ? 6 : 5);
      if (traceCompleted) ctx.strokeStyle = '#2E6E3C';
      else if (traceHintPulse > 0) ctx.strokeStyle = '#E87A1E';
      else if (traceCoverage >= 45) ctx.strokeStyle = '#1E7091';
      else ctx.strokeStyle = '#475569';
      ctx.strokeText(letterChar, size / 2, size / 2 + 12);
      ctx.restore();

      // 5. Pulsing highlight rings around unshaded dots/hamza!
      if (!traceCompleted && dots.length > 0) {
        const pulse = Math.sin(traceDashOffset * 0.18) * 4;
        for (const d of dots) {
          if (d.done) continue;
          ctx.save();
          ctx.strokeStyle = traceCoverage >= 40 ? '#E87A1E' : '#F59E0B';
          ctx.lineWidth = 4;
          ctx.setLineDash([6, 5]);
          ctx.beginPath();
          ctx.arc(d.cx, d.cy, d.r + pulse, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }

      // 6. Floating sparkle stars
      if (traceSparkles.length > 0) {
        for (const sp of traceSparkles) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, sp.alpha);
          drawStarShape(ctx, sp.x, sp.y, sp.r, sp.rot, sp.color);
          ctx.restore();
        }
      }
    }

    function startAliveLoop() {
      if (traceAnimRaf) return;
      const step = () => {
        if (currentScreen !== 'detail') { traceAnimRaf = null; return; }
        traceDashOffset = (traceDashOffset + 0.65) % 220;
        if (traceHintPulse > 0) traceHintPulse--;
        if (traceSparkles.length > 0) {
          for (const sp of traceSparkles) {
            sp.x += sp.vx;
            sp.y += sp.vy;
            sp.rot += sp.vrot;
            sp.alpha -= 0.032;
            sp.r *= 0.975;
          }
          traceSparkles = traceSparkles.filter(sp => sp.alpha > 0.04 && sp.r > 0.8);
        }
        compositeCanvas();
        traceAnimRaf = requestAnimationFrame(step);
      };
      traceAnimRaf = requestAnimationFrame(step);
    }
    startAliveLoop();

    function spawnSparkle(x, y, count = 1, burst = false) {
      const palette = ['#F7B538', '#FFFDF7', '#FF595E', '#38BDF8', '#4ADE80'];
      for (let i = 0; i < count; i++) {
        if (traceSparkles.length > 48) break;
        const ang = Math.random() * Math.PI * 2;
        const spd = burst ? (2 + Math.random() * 4.5) : (0.5 + Math.random() * 1.8);
        traceSparkles.push({
          x: x + (Math.random() - 0.5) * (burst ? 8 : 20),
          y: y + (Math.random() - 0.5) * (burst ? 8 : 20),
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - (burst ? 1.2 : 0.4),
          r: burst ? (7 + Math.random() * 7) : (4 + Math.random() * 5),
          rot: Math.random() * Math.PI,
          vrot: (Math.random() - 0.5) * 0.25,
          color: palette[Math.floor(Math.random() * palette.length)],
          alpha: 1
        });
      }
    }

    function updateCheckpointStar(id, active) {
      const el = document.getElementById(id);
      if (!el) return;
      if (active) {
        el.classList.remove('grayscale', 'opacity-40');
        el.classList.add('scale-125');
      } else {
        el.classList.add('grayscale', 'opacity-40');
        el.classList.remove('scale-125');
      }
    }

    function updateMeterUI() {
      const bar = document.getElementById('trace-progress-bar');
      const pctEl = document.getElementById('trace-pct-label');
      const accEl = document.getElementById('trace-acc-label');
      const allDotsDone = dots.every(d => d.done);
      if (bar) {
        bar.style.width = `${Math.min(100, traceCoverage)}%`;
        bar.style.background = traceCompleted ? '#2E6E3C' : (!traceClipInside && traceAccuracy < 45 ? '#C94938' : '#F7B538');
      }
      if (pctEl) pctEl.textContent = `التلوين: ${traceCoverage}%`;
      if (accEl) {
        if (traceClipInside) {
          accEl.textContent = allDotsDone ? 'ممتاز ✨' : 'لوّن النقطة أيضاً! ⚪';
          accEl.style.color = allDotsDone ? '#2E6E3C' : '#E87A1E';
        } else {
          accEl.textContent = `الدقة: ${traceAccuracy}%`;
          accEl.style.color = traceAccuracy >= 55 ? '#2E6E3C' : '#C94938';
        }
      }
      updateCheckpointStar('trace-star-1', traceCoverage >= 25);
      updateCheckpointStar('trace-star-2', traceCoverage >= 50);
      updateCheckpointStar('trace-star-3', traceCompleted);
    }

    function triggerWinCelebration(l) {
      triggerConfetti(42);
      spawnSparkle(size / 2, size / 2, 22, true);
      happyMascot();
      setDetailStep(4);
      awardStar(l.ch, 'trace', `أَحْسَنْتَ! لَوَّنْتَ حَرْفَ ${l.name} بِالنُّقَطِ! 🌟`);
      // Show joyful win overlay and sync auto-advance STRICTLY to the end of the spoken celebration!
      const ov = document.getElementById('trace-win-overlay');
      const wt = document.getElementById('trace-win-title');
      const ws = document.getElementById('trace-win-sub');
      const bar = document.getElementById('trace-win-countdown');
      if (wt) wt.textContent = `مُمْتَاز! لَوَّنْتَ ${l.name}!`;
      cancelTraceAutoAdvance();
      if (ov) ov.classList.remove('hidden');

      const nextL = LETTERS[(currentLetterIdx + 1) % LETTERS.length];
      if (traceAutoAdvance) {
        if (ws) ws.textContent = `اِسْتَمِعْ ثُمَّ نَنْتَقِلُ إِلَى ${nextL.name} (${nextL.ch})...`;
        if (bar) bar.style.width = '100%';
      } else {
        if (ws) ws.textContent = 'اِضْغَطْ «التالي» عِنْدَمَا تَكُونُ جَاهِزاً!';
        if (bar) bar.style.width = '100%';
      }

      AudioEngine.playSequence([
        { type: 'pause', ms: 140 },
        { type: 'order', key: 'bravo' },
        { type: 'pause', ms: 200 },
        { type: 'letter', ch: l.ch },
        { type: 'pause', ms: 420 }
      ], () => {
        if (!traceAutoAdvance || currentScreen !== 'detail') return;
        const ovNow = document.getElementById('trace-win-overlay');
        if (!ovNow || ovNow.classList.contains('hidden')) return;
        // Brief graceful 550ms visual countdown after ALL words have finished speaking!
        if (ws) ws.textContent = `نَنْتَقِلُ إِلَى ${nextL.name} (${nextL.ch})...`;
        const tailMs = 550;
        const startTs = Date.now();
        traceAutoInterval = setInterval(() => {
          const pct = Math.max(0, 100 - ((Date.now() - startTs) / tailMs) * 100);
          if (bar) bar.style.width = `${pct}%`;
        }, 40);
        traceAutoTimer = setTimeout(() => {
          cancelTraceAutoAdvance();
          if (currentScreen === 'detail') openLetterDetail(currentLetterIdx + 1);
        }, tailMs);
      });
    }

    function evaluateTracing() {
      const userData = umCtx.getImageData(0, 0, evalSize, evalSize).data;
      let hitBody = 0;
      for (const pix of bodyPixels) {
        if (userData[pix * 4 + 3] > 60) hitBody++;
      }

      // Check each dot/hamza island individually!
      let newlyCompletedDot = false;
      for (const d of dots) {
        if (d.done) continue;
        let hitDot = 0;
        for (const pix of d.pixels) {
          if (userData[pix * 4 + 3] > 60) hitDot++;
        }
        if (hitDot / Math.max(1, d.pixels.length) >= 0.35) {
          d.done = true;
          newlyCompletedDot = true;
          spawnSparkle(d.cx, d.cy, 10, true);
          AudioEngine.play('chime');
        }
      }
      if (newlyCompletedDot) updateDotsPill();

      let userTotal = 0;
      let userInsideCorridor = 0;
      for (let i = 3; i < userData.length; i += 4) {
        if (userData[i] > 60) {
          userTotal++;
          if (corridorData[i] > 80) userInsideCorridor++;
        }
      }

      const bodyCov = hitBody / bodyTotal;
      const doneDots = dots.filter(d => d.done).length;
      const dotWeight = dots.length > 0 ? 0.20 : 0;
      const bodyWeight = 1 - dotWeight;
      const rawPct = bodyCov * bodyWeight + (dots.length > 0 ? (doneDots / dots.length) * dotWeight : 0);
      traceCoverage = Math.min(100, Math.round(rawPct * 100));
      traceAccuracy = traceClipInside ? 100 : (userTotal > 0 ? Math.round((userInsideCorridor / userTotal) * 100) : 100);

      const allDotsDone = dots.every(d => d.done);
      const passed = traceClipInside
        ? (bodyCov >= 0.58 && allDotsDone)
        : (bodyCov >= 0.56 && allDotsDone && traceAccuracy >= 50);

      if (passed && !traceCompleted) {
        traceCompleted = true;
        traceCoverage = 100;
        updateMeterUI();
        const l = LETTERS[currentLetterIdx];
        const fb = document.getElementById('trace-feedback');
        if (fb) {
          fb.style.color = '#2E6E3C';
          fb.textContent = `مُمْتَاز! لَوَّنْتَ حَرْفَ ${l.name} بِالنُّقَطِ! 🌟`;
        }
        triggerWinCelebration(l);
        return;
      }

      updateMeterUI();
      const fb = document.getElementById('trace-feedback');
      if (fb && !traceCompleted) {
        if (!traceClipInside && userTotal > 18 && traceAccuracy < 48) {
          fb.style.color = '#C94938';
          fb.textContent = 'حَاوِلِ التَّلْوِينَ دَاخِلَ الْخَطِّ الْمُنَقَّطِ! ✏️';
        } else if (bodyCov >= 0.56 && !allDotsDone) {
          fb.style.color = '#E87A1E';
          fb.textContent = 'رَائِع! بَقِيَتِ النُّقْطَةُ — اِلْمِسِ الدَّائِرَةَ الْمُتَحَرِّكَةَ! ⚪';
        } else if (traceCoverage > 15) {
          fb.style.color = '#1E7091';
          fb.textContent = `رَائِع! أَكْمِلِ التَّلْوِينَ (${traceCoverage}%)`;
        }
      }
    }
    traceEvaluator = evaluateTracing;

    function drawGuide() {
      cancelTraceAutoAdvance();
      pCtx.clearRect(0, 0, size, size);
      umCtx.clearRect(0, 0, evalSize, evalSize);
      dots.forEach(d => { d.done = false; });
      updateDotsPill();
      traceStrokes = 0;
      traceCoverage = 0;
      traceAccuracy = 100;
      traceCompleted = false;
      traceSparkles = [];
      traceLastStarPt = null;
      updateMeterUI();
      compositeCanvas();
    }
    drawGuide();

    function getActiveStrokeColor() {
      if (traceColor === 'rainbow' || traceColor === 'stars') {
        traceRainbowHue = (traceRainbowHue + 7) % 360;
        return `hsl(${traceRainbowHue}, 90%, 54%)`;
      }
      return traceColor;
    }

    function paintStamp(x, y, rad, col) {
      if (traceColor === 'stars') {
        const starPalette = ['#F59E0B', '#FBBF24', '#F43F5E', '#38BDF8', '#A855F7', '#10B981'];
        const pick = starPalette[Math.floor(Math.random() * starPalette.length)];
        drawStarShape(pCtx, x, y, rad * 0.95, Math.random() * Math.PI, pick);
        drawStarShape(pCtx, x, y, rad * 0.45, Math.random() * Math.PI, '#FFFDF7');
      } else {
        pCtx.beginPath();
        pCtx.fillStyle = col;
        pCtx.arc(x, y, rad, 0, Math.PI * 2);
        pCtx.fill();
      }
    }

    let drawing = false;
    let lastPt = null;
    let evalCounter = 0;

    function getPt(e) {
      const r = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - r.left) / r.width) * size,
        y: ((e.clientY - r.top) / r.height) * size
      };
    }

    canvas.onpointerdown = (e) => {
      e.preventDefault();
      if (traceCompleted) return;
      canvas.setPointerCapture?.(e.pointerId);
      drawing = true;
      lastPt = getPt(e);
      const col = getActiveStrokeColor();
      const rad = traceBrushSize / 2;

      paintStamp(lastPt.x, lastPt.y, rad, col);
      umCtx.beginPath();
      umCtx.fillStyle = '#000';
      umCtx.arc(lastPt.x / 4, lastPt.y / 4, rad / 4 + 0.7, 0, Math.PI * 2);
      umCtx.fill();

      spawnSparkle(lastPt.x, lastPt.y, 2);
      traceStrokes++;
      AudioEngine.play('sparkle', Math.min(1, traceCoverage / 65));
      evaluateTracing();
    };
    canvas.onpointermove = (e) => {
      if (!drawing || !lastPt || traceCompleted) return;
      e.preventDefault();
      const pt = getPt(e);
      const col = getActiveStrokeColor();

      if (traceColor === 'stars') {
        const dist = traceLastStarPt ? Math.hypot(pt.x - traceLastStarPt.x, pt.y - traceLastStarPt.y) : 999;
        if (dist >= traceBrushSize * 0.48) {
          paintStamp(pt.x, pt.y, traceBrushSize / 2, col);
          traceLastStarPt = pt;
        }
      } else {
        pCtx.beginPath();
        pCtx.strokeStyle = col;
        pCtx.lineWidth = traceBrushSize;
        pCtx.lineCap = 'round';
        pCtx.lineJoin = 'round';
        pCtx.moveTo(lastPt.x, lastPt.y);
        pCtx.lineTo(pt.x, pt.y);
        pCtx.stroke();
      }

      umCtx.beginPath();
      umCtx.strokeStyle = '#000';
      umCtx.lineWidth = traceBrushSize / 4 + 1.2;
      umCtx.lineCap = 'round';
      umCtx.lineJoin = 'round';
      umCtx.moveTo(lastPt.x / 4, lastPt.y / 4);
      umCtx.lineTo(pt.x / 4, pt.y / 4);
      umCtx.stroke();

      if (Math.random() > 0.55) spawnSparkle(pt.x, pt.y, 1);

      lastPt = pt;
      traceStrokes++;
      evalCounter++;
      if (evalCounter % 4 === 0) AudioEngine.play('sparkle', Math.min(1, traceCoverage / 65));
      if (evalCounter % 3 === 0) evaluateTracing();
    };
    canvas.onpointerup = canvas.onpointercancel = () => {
      if (drawing) evaluateTracing();
      drawing = false;
      lastPt = null;
      traceLastStarPt = null;
    };

    canvas._redrawGuide = drawGuide;
    canvas._recomposite = compositeCanvas;
    canvas._triggerHint = () => {
      traceHintPulse = 70;
      HandGuide.pointAt(canvas, 2200);
      const l = LETTERS[currentLetterIdx];
      AudioEngine.playSequence([{ type: 'order', key: 'trace' }, { type: 'pause', ms: 180 }, { type: 'letter', ch: l.ch }]);
    };
  }

  document.querySelectorAll('.crayon-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      traceColor = btn.dataset.color;
      document.querySelectorAll('.crayon-btn').forEach(b => b.classList.remove('scale-110', 'ring-4', 'ring-[#F7B538]'));
      btn.classList.add('scale-110', 'ring-4', 'ring-[#F7B538]');
      AudioEngine.play('pop');
    });
  });

  document.querySelectorAll('.brush-size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      traceBrushSize = parseInt(btn.dataset.size, 10) || 42;
      document.querySelectorAll('.brush-size-btn').forEach(b => b.classList.remove('scale-110', 'ring-4', 'ring-[#F7B538]'));
      btn.classList.add('scale-110', 'ring-4', 'ring-[#F7B538]');
      AudioEngine.play('pop');
    });
  });

  document.getElementById('btn-trace-clip')?.addEventListener('click', () => {
    traceClipInside = !traceClipInside;
    localStorage.setItem('maghamra_trace_clip', traceClipInside ? 'true' : 'false');
    updateTraceClipUI();
    const c = document.getElementById('tracing-canvas');
    if (c && c._recomposite) c._recomposite();
    if (traceEvaluator) traceEvaluator();
    AudioEngine.play('pop');
  });

  document.getElementById('btn-trace-auto')?.addEventListener('click', () => {
    traceAutoAdvance = !traceAutoAdvance;
    localStorage.setItem('maghamra_trace_auto', traceAutoAdvance ? 'true' : 'false');
    updateTraceAutoUI();
    AudioEngine.play('pop');
  });

  document.getElementById('btn-trace-next-now')?.addEventListener('click', () => {
    cancelTraceAutoAdvance();
    AudioEngine.play('pop');
    openLetterDetail(currentLetterIdx + 1);
  });

  document.getElementById('btn-trace-stay')?.addEventListener('click', () => {
    cancelTraceAutoAdvance();
    AudioEngine.play('pop');
  });

  document.getElementById('btn-trace-hint')?.addEventListener('click', () => {
    const c = document.getElementById('tracing-canvas');
    if (c && c._triggerHint) c._triggerHint();
  });

  document.getElementById('btn-clear-trace').addEventListener('click', () => {
    const c = document.getElementById('tracing-canvas');
    if (c && c._redrawGuide) c._redrawGuide();
    document.getElementById('trace-feedback').textContent = '';
    AudioEngine.play('pop');
  });

  document.getElementById('btn-finish-trace').addEventListener('click', () => {
    if (traceEvaluator) traceEvaluator();
    const l = LETTERS[currentLetterIdx];
    const fb = document.getElementById('trace-feedback');
    if (traceCompleted) {
      showToast(`مُمْتَاز! تَظْلِيلٌ صَحِيحٌ لِحَرْفِ ${l.name} 🌟`, '⭐');
      AudioEngine.playOrder('bravo');
      return;
    }
    if (traceStrokes < 3) {
      fb.style.color = '#C94938';
      fb.textContent = 'لَوِّنِ الْحَرْفَ بِإِصْبَعِكَ أَوَّلاً! ✏️';
      AudioEngine.play('boing');
      AudioEngine.playOrder('trace');
    } else if (!traceClipInside && traceAccuracy < 50) {
      fb.style.color = '#C94938';
      fb.textContent = `لَقَدْ خَرَجْتَ عَنِ الْحَرْفِ (الدِّقَّة ${traceAccuracy}%) — جَرِّبْ وَضْعَ «داخل الحرف»!`;
      AudioEngine.play('boing');
      AudioEngine.playOrder('retry');
    } else {
      fb.style.color = '#1E7091';
      fb.textContent = `تَقَدُّمٌ جَمِيلٌ (${traceCoverage}%) — أَكْمِلِ التَّلْوِينَ وَالنُّقَطَ لِتَأْخُذَ النَّجْمَةَ!`;
      AudioEngine.play('boing');
      AudioEngine.playOrder('trace');
    }
  });
