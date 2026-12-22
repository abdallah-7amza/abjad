/* ============================================================
   المستوى الثاني: الأساس
   الملف: js/level2/core.js
   ============================================================ */
'use strict';
/* L2_JS_START */
  // ===== LEVEL 2: READING FLUENCY & DICTATION ACADEMY (PHASE 2 — HQ 48kbps AUDIO) =====
  const l2DecodedSent = {};
  let l2SentSource = null;

  async function l2PlaySentence(idx, onDone) {
    const s = L2_SENTENCES[idx];
    if (!s) { if (onDone) onDone(); return; }
    try {
      AudioEngine.cancelSequence();
      if (l2SentSource) { try { l2SentSource.stop(); } catch (_) {} l2SentSource = null; }
      const ctx = AudioEngine.ensureCtx();
      if (!ctx) { if (onDone) onDone(); return; }
      if (!l2DecodedSent[s.part]) {
        const bin = atob(L2_SENT_PARTS_B64[s.part]);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        l2DecodedSent[s.part] = await ctx.decodeAudioData(bytes.buffer.slice(0));
      }
      const buf = l2DecodedSent[s.part];
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.connect(ctx.destination);
      const dur = Math.max(0.2, s.t1 - s.t0);
      let done = false;
      const finish = () => { if (done) return; done = true; if (l2SentSource === src) l2SentSource = null; if (onDone) onDone(); };
      src.onended = finish;
      l2SentSource = src;
      src.start(0, s.t0, dur);
      setTimeout(finish, dur * 1000 + 350);
    } catch (e) {
      if (onDone) onDone();
    }
  }

  let l2Level = parseInt(localStorage.getItem('maghamra_l2_level') || '1', 10);
  let l2SR = JSON.parse(localStorage.getItem('maghamra_l2_sr') || '{}'); // word -> streak needed (2)
  let l2Tashkeel = localStorage.getItem('maghamra_l2_tashkeel') || 'full'; // full | smart | plain
  const l2SaveSR = () => {
    localStorage.setItem('maghamra_l2_sr', JSON.stringify(l2SR));
    const badge = document.getElementById('l2-sr-badge');
    if (badge) badge.textContent = '🔁 كَلِمَاتُ الْمُرَاجَعَةِ: ' + Object.keys(l2SR).length;
  };
  const l2MarkMiss = w => { l2SR[w] = 0; l2SaveSR(); };
  const l2MarkHit = w => {
    if (w in l2SR) {
      l2SR[w] = (l2SR[w] || 0) + 1;
      if (l2SR[w] >= 2) delete l2SR[w];
      l2SaveSR();
    }
  };

  const l2SyncLevelBar = () => {
    document.querySelectorAll('#l2-level-bar .l2-pill').forEach(b => {
      b.classList.toggle('active', +b.dataset.lvl === l2Level);
    });
    l2SaveSR();
  };
  document.getElementById('nav-l2')?.addEventListener('click', () => {
    AudioEngine.play('pop');
    l2SyncLevelBar();
    l2ExitStage();
    showScreen('l2');
  });
  document.querySelectorAll('#l2-level-bar .l2-pill').forEach(b => {
    b.addEventListener('click', () => {
      l2Level = +b.dataset.lvl;
      localStorage.setItem('maghamra_l2_level', String(l2Level));
      AudioEngine.play('pop');
      l2SyncLevelBar();
    });
  });

  // Helper: pick words matching current Level 2 tier (prioritizing Spaced Repetition words!)
  const l2GetWordPool = () => {
    const all = Object.entries(NOOR_BAYAN_DATA).flatMap(([cat, arr]) => arr.map(([w, sub]) => ({ word: w, sub, cat }))).filter(x => NB_WORDS_MAP[x.word]);
    const srWords = Object.keys(l2SR).map(w => all.find(x => x.word === w)).filter(Boolean);
    let base = all;
    if (l2Level === 1) base = all.filter(x => x.cat === 'fatha' || x.cat === 'kd');
    else if (l2Level === 2) base = all.filter(x => x.cat === 'madd' || x.cat === 'sukun');
    else if (l2Level === 3) base = all.filter(x => x.cat === 'tanween' || x.cat === 'shadda');
    return srWords.length && Math.random() < 0.4 ? srWords : (base.length ? base : all);
  };
  const l2SplitSyl = w => w.match(/[ء-ي][ً-ٰٟ]*/g) || [w];

  function l2EnterStage() {
    document.getElementById('l2-hub-cards')?.classList.add('hidden');
    document.getElementById('l2-stage-wrap')?.classList.remove('hidden');
    const st = document.getElementById('l2-stage');
    if (st) st.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return st;
  }
  function l2ExitStage() {
    AudioEngine.cancelSequence();
    if (typeof l2SentSource !== 'undefined' && l2SentSource) { try { l2SentSource.stop(); } catch (_) {} l2SentSource = null; }
    document.getElementById('l2-stage-wrap')?.classList.add('hidden');
    document.getElementById('l2-hub-cards')?.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.getElementById('l2-btn-back-hub')?.addEventListener('click', () => { AudioEngine.play('pop'); l2ExitStage(); });

  // ---- Arabic Contextual Shaping Helper (ZWJ for true positional morphing) ----
  const L2_RIGHT_ONLY = new Set(['ا','أ','إ','آ','ة','د','ذ','ر','ز','و','ؤ','ى','ء']);
  function l2ShapeGlyphs(word) {
    const syls = l2SplitSyl(word);
    return syls.map((syl, i) => {
      const base = syl[0] || '';
      const prevBase = i > 0 ? (syls[i - 1][0] || '') : '';
      const hasPrev = i > 0 && prevBase !== 'ء' && !L2_RIGHT_ONLY.has(prevBase);
      const hasNext = i < syls.length - 1 && base !== 'ء' && !L2_RIGHT_ONLY.has(base);
      const zwj = '\u200D';
      const shaped = (hasPrev ? zwj : '') + syl + (hasNext ? zwj : '');
      const breakAfter = i < syls.length - 1 && !hasNext;
      return { iso: syl, pos: shaped, hasPrev, hasNext, breakAfter };
    });
  }

  // ---- L2-1: قِطَارُ الدَّمْجِ (Harmonious Time-Lapse Morph, Refined Stroke & No Confetti Overlap) ----
