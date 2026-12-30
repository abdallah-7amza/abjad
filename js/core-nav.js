/* ============================================================
   التنقل بين الشاشات
   الملف: js/core-nav.js
   ============================================================ */
'use strict';
  // === 5. NAVIGATION ===
  const SCREENS = ['home', 'letters', 'detail', 'games', 'songs', 'stickers', 'harakat', 'l2', 'numbers', 'book', 'courses', 'lesson'];
  let currentScreen = 'home';
  let currentLetterIdx = 0;

  function teardownEmbeds() {
    const vStage = document.getElementById('video-stage');
    const cBox = document.getElementById('cinema-player-box');
    if (vStage && vStage.querySelector('iframe')) vStage.innerHTML = '';
    if (cBox && cBox.querySelector('iframe')) cBox.innerHTML = '';
  }

  function showScreen(name) {
    if (currentScreen !== name) teardownEmbeds();
    stopBalloons();
    if (typeof stopHarakatChant === 'function') stopHarakatChant();
    if (typeof stopWordProTimer === 'function') stopWordProTimer();
    if (typeof cancelTraceAutoAdvance === 'function') cancelTraceAutoAdvance();
    if (typeof l2SentSource !== 'undefined' && l2SentSource) { try { l2SentSource.stop(); } catch (_) {} l2SentSource = null; }
    AudioEngine.cancelSequence();
    try { if (typeof recReset === 'function') recReset(); } catch (_) {}
    currentScreen = name;
    for (const s of SCREENS) {
      const el = document.getElementById(`screen-${s}`);
      if (el) el.classList.toggle('hidden', s !== name);
    }
    const backBtn = document.getElementById('btn-back');
    if (backBtn) backBtn.classList.toggle('hidden', name === 'home');

    /* إيد الإشارة تختفي في الشاشات اللي مش محتاجاها */
    try { if (name !== 'letters' && name !== 'detail' && typeof HandGuide !== 'undefined') HandGuide.cancel(); } catch (_) {}
    if (name === 'letters') { renderLetterGrid(); AudioEngine.playOrder('pick_letter'); setTimeout(() => { const first = document.querySelector('#letter-grid .letter-tile'); if (first) HandGuide.pointAt(first, 2500); }, 200); }
    else if (name === 'stickers') { renderStickers(); }
    else if (name === 'harakat') { renderHarakatBoard(harakatCurrentLetter); }
    else if (name === 'numbers') { renderNumbersScreen(); }
    else if (name === 'book') { renderBook(); }
    else if (name === 'courses') { renderCourses(); }
    else if (name === 'lesson') { renderLesson(); }
    else if (name === 'songs') { renderCinema(-1); }
    else if (name === 'games') {
      document.getElementById('games-menu').classList.remove('hidden');
      document.getElementById('game-stage').classList.add('hidden');
      if (typeof syncControlPanelUI === 'function') syncControlPanelUI();
    }
    try { if ((location.hash || '').replace('#', '') !== name) history.replaceState(null, '', '#' + name); } catch (_) {}
    /* عنوان الشريط العلوي حسب القسم */
    try {
      const tt = document.getElementById('app-bar-title');
      if (tt) {
        const titles = { courses: 'الْكُورْسَات', lesson: 'الْكُورْسَات', book: 'الْكِتَابُ النَّاطِق' };
        tt.textContent = titles[name] || 'مُغَامَرَةُ الْحُرُوفِ';
      }
    } catch (_) {}
    /* كل الأرقام لاتينية: تحويل أي أرقام عربية-هندية جوه الشاشة اللي اتقفلت */
    try {
      if (typeof latinizeNumbers === 'function') {
        latinizeNumbers(document.body);
        /* بعض الشاشات بتبني محتواها بعد الرسم — مسح تاني بعد لحظة */
        setTimeout(() => { try { latinizeNumbers(document.body); } catch (_) {} }, 500);
      }
    } catch (_) {}
    window.scrollTo(0, 0);   // فوري: العنوان ميتقطعش تحت الشريط العلوي
  }

  document.getElementById('btn-home').addEventListener('click', () => { AudioEngine.play('pop'); showScreen('home'); });
  document.getElementById('btn-back').addEventListener('click', () => {
    AudioEngine.play('pop');
    if (currentScreen === 'detail') showScreen('letters');
    else showScreen('home');
  });
  document.getElementById('btn-top-stickers').addEventListener('click', () => { AudioEngine.play('pop'); showScreen('stickers'); });
  document.getElementById('btn-mute').addEventListener('click', () => {
    AudioEngine.ensureCtx();
    AudioEngine.setMuted(!state.muted);
    if (!state.muted) AudioEngine.play('pop');
  });

  document.getElementById('nav-letters').addEventListener('click', () => { AudioEngine.play('pop'); showScreen('letters'); });
  document.getElementById('nav-games').addEventListener('click', () => { AudioEngine.play('pop'); showScreen('games'); });
  document.getElementById('nav-songs').addEventListener('click', () => { AudioEngine.play('pop'); showScreen('songs'); });
  document.getElementById('nav-stickers').addEventListener('click', () => { AudioEngine.play('pop'); showScreen('stickers'); });
  document.getElementById('home-mascot-slot').addEventListener('click', () => {
    AudioEngine.play('chime');
    happyMascot();
    // الترحيب مكتوب في فقاعة البومة — بدون صوت آلي
  });
