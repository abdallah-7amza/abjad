/* ============================================================
   بوابة ولي الأمر
   الملف: js/screens/parent.js
   ============================================================ */
'use strict';
  // === 12. PARENTAL GATE ===
  let gateAction = null;
  let gatePayload = null;
  let gateAnswer = 0;

  /* أرقام عربية-هندية في بوابة ولي الأمر */
  const parAr = n => String(n).split('').map(c => '٠١٢٣٤٥٦٧٨٩'[+c] ?? c).join('');

  function openParentalGate(action, payload = null) {
    gateAction = action;
    gatePayload = payload;
    const a = 3 + Math.floor(Math.random() * 6);
    const b = 3 + Math.floor(Math.random() * 6);
    gateAnswer = a * b;
    document.getElementById('parent-math-q').textContent = `${parAr(a)} × ${parAr(b)} = ؟`;
    document.getElementById('parent-math-input').value = '';
    document.getElementById('parent-math-err').textContent = '';
    document.getElementById('parent-math-section').classList.remove('hidden');
    document.getElementById('parent-settings-section').classList.add('hidden');
    document.getElementById('parent-modal').classList.remove('hidden');
    document.getElementById('parent-modal').classList.add('flex');
  }

  function closeParentalGate() {
    document.getElementById('parent-modal').classList.add('hidden');
    document.getElementById('parent-modal').classList.remove('flex');
  }

  document.getElementById('btn-parent').addEventListener('click', () => openParentalGate('settings'));
  document.getElementById('btn-parent-cancel').addEventListener('click', closeParentalGate);
  document.getElementById('btn-parent-close').addEventListener('click', closeParentalGate);

  document.getElementById('btn-parent-submit').addEventListener('click', () => {
    const val = Number(document.getElementById('parent-math-input').value);
    if (val === gateAnswer) {
      if (gateAction === 'external_yt' && gatePayload) {
        closeParentalGate();
        window.open(gatePayload, '_blank', 'noopener,noreferrer');
      } else {
        document.getElementById('parent-math-section').classList.add('hidden');
        document.getElementById('parent-settings-section').classList.remove('hidden');
      }
    } else {
      document.getElementById('parent-math-err').textContent = 'إجابة غير صحيحة، حاول مرة أخرى.';
    }
  });

  document.getElementById('btn-reset-progress').addEventListener('click', () => {
    state.totalStars = 0;
    state.unlockedStickers = [];
    state.pendingStickers = [];
    state.letterStats = {};
    state.awardedKeys = {};
    saveState();
    updateHUD();
    closeParentalGate();
    showToast('تمت إعادة ضبط التقدم', '🔄');
    showScreen('home');
  });

  document.getElementById('btn-test-sound').addEventListener('click', () => {
    AudioEngine.ensureCtx();
    AudioEngine.setMuted(false);
    AudioEngine.preloadVoices().then(() => {
      AudioEngine.playLetterVoice('أ');
    });
    happyMascot();
    showToast('تستمع الآن لصوت بشري حقيقي: أَلِف — أَرْنَب! 🐰', '🔊');
  });
