/* ============================================================
   توسات واحتفالات واجهة
   الملف: js/core-ui.js
   ============================================================ */
'use strict';
  /* أرقام عربية-هندية لأي رقم بيظهر على الشاشة (نتايج، عدّادات، نقاط) */
  function arNum(n) {
    return String(n).split('').map(c => '٠١٢٣٤٥٦٧٨٩'[+c] ?? c).join('');
  }
  // === 4. CONFETTI & UI HELPERS ===
  function announce(text) {
    const el = document.getElementById('aria-status');
    if (el) el.textContent = text;
  }

  let toastTimer = null;
  function showToast(text, emoji = '⭐') {
    const wrap = document.getElementById('celebration-toast');
    document.getElementById('toast-text').textContent = text;
    document.getElementById('toast-emoji').textContent = emoji;
    wrap.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => wrap.classList.add('hidden'), 2000);
  }

  function happyMascot() {
    const slot = document.getElementById('home-mascot-slot');
    const eyesO = document.getElementById('owl-eyes-open');
    const eyesH = document.getElementById('owl-eyes-happy');
    if (!slot) return;
    slot.classList.add('owl-happy');
    if (eyesO && eyesH) { eyesO.style.display = 'none'; eyesH.style.display = 'inline'; }
    setTimeout(() => {
      slot.classList.remove('owl-happy');
      if (eyesO && eyesH) { eyesO.style.display = 'inline'; eyesH.style.display = 'none'; }
    }, 1200);
  }

  const confettiCanvas = document.getElementById('confetti-canvas');
  const cCtx = confettiCanvas.getContext('2d');
  let particles = [];
  let cRaf = null;
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  function triggerConfetti(count = 36) {
    if (reducedMotion) return;
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
    const colors = ['#F7B538', '#E05A47', '#1E7091', '#2E6E3C', '#7B367B', '#F29C8A'];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: window.innerWidth * (0.25 + Math.random() * 0.5),
        y: window.innerHeight * 0.35,
        vx: (Math.random() - 0.5) * 10,
        vy: -Math.random() * 9 - 3,
        size: 7 + Math.random() * 7,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.25,
        alpha: 1
      });
    }
    if (!cRaf) cRaf = requestAnimationFrame(stepConfetti);
  }

  function stepConfetti() {
    cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    particles = particles.filter(p => p.alpha > 0.02);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.26;
      p.rot += p.vrot;
      p.alpha -= 0.015;
      cCtx.save();
      cCtx.globalAlpha = Math.max(0, p.alpha);
      cCtx.translate(p.x, p.y);
      cCtx.rotate(p.rot);
      cCtx.fillStyle = p.color;
      cCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
      cCtx.restore();
    }
    if (particles.length > 0) {
      cRaf = requestAnimationFrame(stepConfetti);
    } else {
      cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      cRaf = null;
    }
  }
