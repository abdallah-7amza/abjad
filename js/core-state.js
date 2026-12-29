/* ============================================================
   الحالة والتخزين والنجوم
   الملف: js/core-state.js
   ============================================================ */
'use strict';
  // === 2. SAFE LOCALSTORAGE PERSISTENCE ===
  const STORAGE_KEY = 'arabic_kids_rewards_v1';
  let state = {
    totalStars: 0,
    unlockedStickers: [],
    pendingStickers: [],
    letterStats: {}, // { 'أ': { video: bool, trace: bool, game: bool } }
    awardedKeys: {},  // مفاتيح الإنجازات اللي خدت نجمة خلاص (منع تكرار النجمة)
    muted: false,
    balloonColorHint: false
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          state.totalStars = Math.max(0, Math.floor(Number(parsed.totalStars) || 0));
          state.unlockedStickers = Array.isArray(parsed.unlockedStickers) ? parsed.unlockedStickers : [];
          state.pendingStickers = Array.isArray(parsed.pendingStickers) ? parsed.pendingStickers : [];
          state.letterStats = parsed.letterStats && typeof parsed.letterStats === 'object' ? parsed.letterStats : {};
          state.awardedKeys = parsed.awardedKeys && typeof parsed.awardedKeys === 'object' ? parsed.awardedKeys : {};
          state.muted = Boolean(parsed.muted);
          state.balloonColorHint = Boolean(parsed.balloonColorHint);
        }
      }
    } catch (_) { /* Fallback silently to memory */ }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) { /* Ignore quota/privacy errors */ }
  }

  function awardStar(letterCh, activityKey, msg, opts) {
    /* نجمة واحدة لكل إنجاز: مفتاح الإنجاز = الحرف + النشاط، أو opts.key
       لأي إنجاز مالوش حرف (أغنية/مستوى أرقام). الضغط المتكرر مبيزيدش النجوم. */
    const awardKey = (opts && opts.key) || (letterCh && activityKey ? letterCh + ':' + activityKey : null);
    if (awardKey) {
      if (!state.awardedKeys || typeof state.awardedKeys !== 'object') state.awardedKeys = {};
      if (state.awardedKeys[awardKey]) return;   // اتكافأ قبل كده
      state.awardedKeys[awardKey] = true;
    }
    state.totalStars += 1;
    if (letterCh && activityKey) {
      if (!state.letterStats[letterCh]) state.letterStats[letterCh] = {};
      state.letterStats[letterCh][activityKey] = true;
    }
    const targetCount = Math.floor(state.totalStars / 3);
    const ownedCount = state.unlockedStickers.length + state.pendingStickers.length;
    let newGift = false;
    if (targetCount > ownedCount) {
      const owned = new Set([...state.unlockedStickers, ...state.pendingStickers]);
      const next = STICKERS.find(s => !owned.has(s.id));
      if (next) {
        state.pendingStickers.push(next.id);
        newGift = true;
      }
    }
    saveState();
    updateHUD();
    if (opts && opts.quiet) return;   // نجمة هادئة: بلا احتفال ولا صوت ولا توست (قسم الأرقام)
    if (newGift || !(opts && opts.skipConfetti)) triggerConfetti(newGift ? 65 : 28);
    AudioEngine.play(newGift ? 'fanfare' : 'chime');
    showToast(newGift ? '🎁 فُتِحَتْ هَدِيَّةٌ فِي الأَلْبُومِ!' : (msg || 'أَحْسَنْتَ يَا بَطَلُ! +1 ⭐'), newGift ? '🎁' : '⭐');
    happyMascot();
  }

  function updateHUD() {
    const s = document.getElementById('hud-stars');
    const g = document.getElementById('hud-gift-progress');
    const bar = document.getElementById('album-bar');
    /* أرقام عربية-هندية في شريط النجوم والهدية (arNum من core-ui) */
    const num = (typeof arNum === 'function') ? arNum : (v => String(v));
    if (s) s.textContent = num(state.totalStars);
    const mod = state.totalStars % 3;
    if (g) g.textContent = `${num(mod)}/${num(3)}`;
    if (bar) bar.style.width = `${Math.round((mod / 3) * 100)}%`;
  }
