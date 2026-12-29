/* ============================================================
   المستوى الثاني: النجوم والشارات
   الملف: js/level2/rewards.js
   ============================================================ */
'use strict';
/* L2P5_JS_START */
  // ===== LEVEL 2 PHASE 5: GLOBAL STARS, STICKER ALBUM & MASTERY BADGE =====
  let l2XP = parseInt(localStorage.getItem('maghamra_l2_xp') || '0', 10);
  function l2SyncMasteryBar() {
    const lbl = document.getElementById('l2-badge-label');
    const txt = document.getElementById('l2-xp-text');
    const bar = document.getElementById('l2-xp-bar');
    let tierName = 'مبتدئ', nextCap = 10, icon = '🌱';
    if (l2XP >= 100) { tierName = 'ماسي (أتقن المستوى الثاني!)'; nextCap = 100; icon = '💎'; }
    else if (l2XP >= 50) { tierName = 'ذهبي'; nextCap = 100; icon = '🥇'; }
    else if (l2XP >= 25) { tierName = 'فضي'; nextCap = 50; icon = '🥈'; }
    else if (l2XP >= 10) { tierName = 'برونزي'; nextCap = 25; icon = '🥉'; }
    const pct = Math.min(100, Math.round((l2XP / nextCap) * 100));
    if (lbl) lbl.textContent = `${icon} وسام القراءة والإملاء: ${tierName}`;
    if (txt) txt.textContent = `${l2XP} / ${nextCap} نجمة`;
    if (bar) bar.style.width = pct + '%';
  }
  function l2Reward(msg, opts) {
    /* نجمة واحدة لكل إنجاز: لو المفتاح اتكافأ قبل كده، مفيش نجمة ومفيش XP زيادة */
    const key = (opts && opts.key) || null;
    if (key) {
      if (!state.awardedKeys || typeof state.awardedKeys !== 'object') state.awardedKeys = {};
      if (state.awardedKeys[key]) return;
    }
    l2XP += 1;
    localStorage.setItem('maghamra_l2_xp', String(l2XP));
    l2SyncMasteryBar();
    if (typeof awardStar === 'function') {
      awardStar(null, null, msg || 'أحسنت في المستوى الثاني! ⭐', opts);
    }
  }
  l2SyncMasteryBar();
