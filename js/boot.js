/* ============================================================
   بدء التشغيل
   الملف: js/boot.js
   ============================================================ */
'use strict';
/* L2P5_JS_END */

  // Init
  loadState();
  AudioEngine.setMuted(state.muted);
  updateHUD();
  HandGuide.pointAt(document.getElementById('nav-letters'), 2200);
