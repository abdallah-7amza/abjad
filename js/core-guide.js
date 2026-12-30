/* ============================================================
   اليد الإرشادية وخطوات الدرس
   الملف: js/core-guide.js
   ============================================================ */
'use strict';
  // === ZERO-READING HAND GUIDE & 4-STEP RAIL CONTROLLER ===
  const HandGuide = (() => {
    const el = document.getElementById('guide-hand-layer');
    let timer = null;
    let targetEl = null;

    function hide() {
      if (el) el.classList.remove('is-visible');
    }
    function cancel() {
      hide();
      clearTimeout(timer);
      timer = null;
      targetEl = null;
    }
    function pointAt(domEl, delayMs = 3000) {
      hide();
      clearTimeout(timer);
      targetEl = domEl;
      if (!targetEl) return;
      timer = setTimeout(() => {
        if (!targetEl || !document.body.contains(targetEl)) return;
        const r = targetEl.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return;
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
        el.classList.add('is-visible');
      }, delayMs);
    }
    ['pointerdown', 'touchstart', 'scroll'].forEach(ev => {
      window.addEventListener(ev, () => {
        hide();
        clearTimeout(timer);
      }, { passive: true });
    });
    return { pointAt, hide, cancel };
  })();

  function setDetailStep(activeStep) {
    document.querySelectorAll('#detail-step-rail .step-pill').forEach(pill => {
      const s = Number(pill.dataset.step);
      pill.classList.remove('is-active', 'is-done');
      if (s < activeStep) pill.classList.add('is-done');
      else if (s === activeStep) pill.classList.add('is-active');
    });
  }
