/* ============================================================
   الصعوبة التكيفية ونقاط الضعف
   الملف: js/games/adaptive.js
   ============================================================ */
'use strict';
  // === ADAPTIVE DIFFICULTY, WEAKNESS TRACKER & ALPHABET ORDERING GAME ===
  let gameDiff = localStorage.getItem('maghamra_diff') || 'easy'; // easy | med | hard
  let gameFocus = localStorage.getItem('maghamra_focus') || 'all'; // all | g1 | g2 | g3 | g4 | weak
  let weaknessStats = {};
  try {
    weaknessStats = JSON.parse(localStorage.getItem('maghamra_weakness') || '{}') || {};
  } catch (_) { weaknessStats = {}; }

  let orderCfg = {
    range: localStorage.getItem('maghamra_order_range') || 'focus', // focus | all | g1 | g2 | g3 | g4 | weak
    count: parseInt(localStorage.getItem('maghamra_order_count') || '4', 10) || 4,
    hint: localStorage.getItem('maghamra_order_hint') !== 'false'
  };

  function saveWeakness() {
    try { localStorage.setItem('maghamra_weakness', JSON.stringify(weaknessStats)); } catch (_) {}
  }

  function recordLetterResult(ch, isOk) {
    if (!ch) return;
    if (!weaknessStats[ch]) weaknessStats[ch] = { ok: 0, miss: 0 };
    if (isOk) weaknessStats[ch].ok++;
    else weaknessStats[ch].miss++;
    saveWeakness();
    renderWeaknessReport();
  }

  function getWeakLettersList() {
    return Object.keys(weaknessStats)
      .filter(ch => (weaknessStats[ch].miss || 0) > 0)
      .sort((a, b) => {
        const wa = (weaknessStats[a].miss || 0) * 2 - (weaknessStats[a].ok || 0) * 0.5;
        const wb = (weaknessStats[b].miss || 0) * 2 - (weaknessStats[b].ok || 0) * 0.5;
        return wb - wa;
      });
  }

  function getFocusPool(overrideFocus = null) {
    const f = overrideFocus || gameFocus;
    if (f === 'weak') {
      const weak = getWeakLettersList();
      if (weak.length >= 2) {
        return LETTERS.filter(l => weak.includes(l.ch));
      }
      return LETTERS.slice(0, 7); // Fallback to first group until mistakes are recorded
    }
    const chs = GAME_GROUPS[f] || GAME_GROUPS.all;
    const pool = LETTERS.filter(l => chs.includes(l.ch));
    return pool.length ? pool : LETTERS;
  }

  function pickAdaptiveTarget(overrideFocus = null) {
    const pool = getFocusPool(overrideFocus);
    // Weighted pick: slightly higher probability for letters with more mistakes
    const weighted = [];
    for (const l of pool) {
      const st = weaknessStats[l.ch] || { ok: 0, miss: 0 };
      const w = Math.max(1, 1 + Math.min(4, st.miss * 2 - Math.floor(st.ok / 3)));
      for (let i = 0; i < w; i++) weighted.push(l);
    }
    return weighted[Math.floor(Math.random() * weighted.length)] || LETTERS[0];
  }

  function getDifficultyChoiceCount(roundIdx) {
    if (gameDiff === 'easy') return roundIdx < 2 ? 2 : 3;
    if (gameDiff === 'med') return 3;
    return 4;
  }

  function renderWeaknessReport() {
    const box = document.getElementById('weakness-report');
    if (!box) return;
    const weak = getWeakLettersList();
    if (!weak.length) {
      box.innerHTML = '<span class="text-[#2E6E3C]">ممتاز! لا توجد نقاط ضعف مسجّلة حتى الآن 🌟</span>';
      return;
    }
    box.innerHTML = weak.slice(0, 10).map(ch => {
      const st = weaknessStats[ch];
      return `<span class="inline-flex items-center gap-1 bg-[#FEE2E2] border border-[#EF4444] text-[#991B1B] rounded-lg px-2 py-0.5">${ch} <span class="text-[10px]">✗${st.miss}</span></span>`;
    }).join('');
  }

  function syncControlPanelUI() {
    document.querySelectorAll('.ctrl-diff-btn').forEach(btn => {
      const on = btn.dataset.diff === gameDiff;
      btn.classList.toggle('ring-4', on);
      btn.classList.toggle('ring-[#2E221B]', on);
      btn.classList.toggle('scale-105', on);
    });
    const sel = document.getElementById('ctrl-focus-select');
    if (sel) sel.value = gameFocus;
    renderWeaknessReport();
  }

  document.getElementById('btn-toggle-ctrl-panel')?.addEventListener('click', () => {
    const body = document.getElementById('games-ctrl-body');
    if (body) body.classList.toggle('hidden');
    AudioEngine.play('pop');
  });

  document.querySelectorAll('.ctrl-diff-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      gameDiff = btn.dataset.diff;
      localStorage.setItem('maghamra_diff', gameDiff);
      syncControlPanelUI();
      AudioEngine.play('pop');
    });
  });

  document.getElementById('ctrl-focus-select')?.addEventListener('change', (e) => {
    gameFocus = e.target.value;
    localStorage.setItem('maghamra_focus', gameFocus);
    AudioEngine.play('pop');
  });

  document.getElementById('btn-reset-weakness')?.addEventListener('click', () => {
    weaknessStats = {};
    saveWeakness();
    renderWeaknessReport();
    showToast('تم تصفير الإحصائيات بنجاح 🔄', '✅');
    AudioEngine.play('pop');
  });
  syncControlPanelUI();

  // Game 7: Alphabet Ordering Game (ترتيب الحروف الأبجدية بتحكم كامل)
