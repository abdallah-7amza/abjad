/* ============================================================
   لوحة الحركات والمدود
   الملف: js/screens/harakat.js
   ============================================================ */
'use strict';
  // === HARAKAT, MADD & TANWEEN INTERACTIVE BOARD ===
  const HARAKAT_NON_CONNECT = new Set(['أ', 'د', 'ذ', 'ر', 'ز', 'و']);
  let harakaSpellMode = localStorage.getItem('maghamra_haraka_spell') !== '0';
  function syncHarakaSpellBtn() {
    const b = document.getElementById('btn-haraka-spell-toggle');
    if (!b) return;
    b.textContent = harakaSpellMode ? '🗣️ النطق: بالاسم (باء فتحة)' : '🔊 النطق: الصوت فقط';
    b.style.setProperty('--btn-bg', harakaSpellMode ? '#E6F4F1' : '#F5ECE0');
    b.style.setProperty('--btn-lip', harakaSpellMode ? '#0F766E' : '#C2855A');
    b.style.setProperty('--btn-ink', harakaSpellMode ? '#0F766E' : '#8B5E34');
  }
  document.getElementById('btn-haraka-spell-toggle')?.addEventListener('click', () => {
    harakaSpellMode = !harakaSpellMode;
    localStorage.setItem('maghamra_haraka_spell', harakaSpellMode ? '1' : '0');
    AudioEngine.play('pop');
    syncHarakaSpellBtn();
  });
  syncHarakaSpellBtn();
  let harakatCurrentLetter = 'ب';
  let harakatChantTimer = null;
  let harakatChanting = false;

  function formatHarakatGlyph(ch, key) {
    if (ch === 'أ') {
      return {
        fatha: 'أَ', damma: 'أُ', kasra: 'إِ', sukun: 'أْ',
        madd_a: 'آ', madd_w: 'أُو', madd_y: 'إِي',
        tan_f: 'أً', tan_d: 'أٌ', tan_k: 'إٍ'
      }[key] || ch;
    }
    const nc = HARAKAT_NON_CONNECT.has(ch);
    switch (key) {
      case 'fatha': return ch + '\u064E';
      case 'damma': return ch + '\u064F';
      case 'kasra': return ch + '\u0650';
      case 'sukun': return 'أَ' + ch + '\u0652';
      case 'madd_a': return ch + '\u064E' + (nc ? 'ا' : 'ا');
      case 'madd_w': return ch + '\u064Fو';
      case 'madd_y': return ch + '\u0650ي';
      case 'tan_f': return nc ? (ch + '\u064B') : (ch + '\u064Bا');
      case 'tan_d': return ch + '\u064C';
      case 'tan_k': return ch + '\u064D';
      default: return ch;
    }
  }

  function stopHarakatChant() {
    harakatChanting = false;
    if (harakatChantTimer) { clearTimeout(harakatChantTimer); harakatChantTimer = null; }
    const btn = document.getElementById('btn-harakat-chant');
    if (btn) btn.innerHTML = '<span>▶️</span><span>هَيَّا نُرَدِّدُ الْكُلَّ!</span>';
    document.querySelectorAll('.harakat-card').forEach(c => c.classList.remove('ring-4', 'ring-[#E87A1E]', 'scale-105'));
  }

  function activateHarakatCard(formObj, onFinished = null) {
    const glyphEl = document.getElementById('harakat-stage-glyph');
    const emojiEl = document.getElementById('harakat-stage-emoji');
    const labelEl = document.getElementById('harakat-stage-label');
    const hintEl  = document.getElementById('harakat-stage-hint');
    const g = formatHarakatGlyph(harakatCurrentLetter, formObj.key);
    if (glyphEl) {
      glyphEl.textContent = g;
      glyphEl.classList.add('scale-110');
      setTimeout(() => glyphEl.classList.remove('scale-110'), 280);
    }
    if (emojiEl) emojiEl.textContent = formObj.emoji;
    if (labelEl) labelEl.textContent = formObj.label;
    if (hintEl)  hintEl.textContent  = formObj.hint;

    document.querySelectorAll('.harakat-card').forEach(c => {
      const on = c.dataset.form === formObj.key;
      c.classList.toggle('ring-4', on);
      c.classList.toggle('ring-[#E87A1E]', on);
      c.classList.toggle('scale-105', on);
    });

    updateHarakatLenBar(formObj.key);
    if (harakaSpellMode) AudioEngine.playHarakaWithName(harakatCurrentLetter, formObj.key, onFinished); else AudioEngine.playHarakat(harakatCurrentLetter, formObj.key, onFinished);
  }

  function renderHarakatBoard(ch) {
    harakatCurrentLetter = ch || 'ب';
    const lIdx = LETTERS.findIndex(x => x.ch === harakatCurrentLetter);
    if (lIdx >= 0) AudioEngine.ensureHarakatPart(Math.floor(lIdx / 4));

    // Letter strip
    const strip = document.getElementById('harakat-letter-strip');
    if (strip) {
      strip.innerHTML = '';
      LETTERS.forEach(item => {
        const b = document.createElement('button');
        b.type = 'button';
        const active = item.ch === harakatCurrentLetter;
        b.className = 'sb-btn shrink-0 w-12 h-12 sm:w-14 sm:h-14 text-2xl sm:text-3xl font-extrabold';
        b.style.setProperty('--btn-bg', active ? '#0F766E' : '#FFFDF7');
        b.style.setProperty('--btn-lip', active ? '#0B4F4A' : '#DFC9AD');
        b.style.setProperty('--btn-ink', active ? '#FFFDF7' : '#2E221B');
        b.textContent = item.ch;
        b.addEventListener('click', () => {
          stopHarakatChant();
          renderHarakatBoard(item.ch);
          activateHarakatCard(HARAKAT_FORMS[0]);
        });
        strip.appendChild(b);
      });
    }

    // Populate the 3 card rows
    const rowShort = document.getElementById('harakat-row-short');
    const rowMadd = document.getElementById('harakat-row-madd');
    const rowTan = document.getElementById('harakat-row-tanween');
    if (rowShort) rowShort.innerHTML = '';
    if (rowMadd) rowMadd.innerHTML = '';
    if (rowTan) rowTan.innerHTML = '';

    HARAKAT_FORMS.forEach(f => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.form = f.key;
      btn.className = 'harakat-card sb-btn flex-col py-3 sm:py-4 px-2 min-h-[112px] transition-transform duration-150';
      btn.style.setProperty('--btn-bg', f.bg);
      btn.style.setProperty('--btn-lip', f.lip);
      btn.style.setProperty('--btn-ink', '#2E221B');
      btn.innerHTML = `
        <span class="text-4xl sm:text-5xl font-extrabold leading-tight">${formatHarakatGlyph(harakatCurrentLetter, f.key)}</span>
        <span class="text-xs sm:text-sm font-bold mt-1 flex items-center gap-1"><span>${f.emoji}</span><span>${f.label}</span></span>
      `;
      btn.addEventListener('click', () => {
        stopHarakatChant();
        activateHarakatCard(f);
      });
      if (f.group === 'short' && rowShort) rowShort.appendChild(btn);
      else if (f.group === 'madd' && rowMadd) rowMadd.appendChild(btn);
      else if (f.group === 'tanween' && rowTan) rowTan.appendChild(btn);
    });

    // Positional shapes row + Short vs Long Compare + Noor Al-Bayan Examples
    renderFormsCards(document.getElementById('harakat-positions'), harakatCurrentLetter);
    renderHarakatCompareRow(harakatCurrentLetter);
    renderNoorBayanExamples(nbActiveCat);

    // Update default stage view
    const glyphEl = document.getElementById('harakat-stage-glyph');
    const emojiEl = document.getElementById('harakat-stage-emoji');
    const labelEl = document.getElementById('harakat-stage-label');
    const hintEl  = document.getElementById('harakat-stage-hint');
    if (glyphEl) glyphEl.textContent = formatHarakatGlyph(harakatCurrentLetter, 'fatha');
    if (emojiEl) emojiEl.textContent = HARAKAT_FORMS[0].emoji;
    if (labelEl) labelEl.textContent = HARAKAT_FORMS[0].label;
    if (hintEl)  hintEl.textContent  = HARAKAT_FORMS[0].hint;
  }

  document.getElementById('nav-harakat')?.addEventListener('click', () => {
    AudioEngine.play('pop');
    showScreen('harakat');
  });

  document.getElementById('btn-detail-harakat')?.addEventListener('click', () => {
    AudioEngine.play('pop');
    const l = LETTERS[currentLetterIdx];
    harakatCurrentLetter = l ? l.ch : 'ب';
    showScreen('harakat');
    setTimeout(() => activateHarakatCard(HARAKAT_FORMS[0]), 220);
  });

  document.getElementById('btn-harakat-chant')?.addEventListener('click', () => {
    if (harakatChanting) {
      stopHarakatChant();
      return;
    }
    harakatChanting = true;
    const btn = document.getElementById('btn-harakat-chant');
    if (btn) btn.innerHTML = '<span>⏹️</span><span>إِيقَاف</span>';
    let idx = 0;
    const next = () => {
      if (!harakatChanting || currentScreen !== 'harakat') { stopHarakatChant(); return; }
      if (idx >= HARAKAT_FORMS.length) {
        stopHarakatChant();
        triggerConfetti(28);
        AudioEngine.playOrder('bravo');
        return;
      }
      const f = HARAKAT_FORMS[idx++];
      const gap = harakatSpeed === 'slow' ? 520 : 260;
      const playOnce = (after) => activateHarakatCard(f, after);
      if (harakatRepeat2) {
        playOnce(() => {
          if (!harakatChanting) return;
          harakatChantTimer = setTimeout(() => {
            if (!harakatChanting) return;
            playOnce(() => {
              if (!harakatChanting) return;
              harakatChantTimer = setTimeout(next, gap);
            });
          }, 260);
        });
      } else {
        playOnce(() => {
          if (!harakatChanting) return;
          harakatChantTimer = setTimeout(next, gap);
        });
      }
    };
    next();
  });




  // === NOOR AL-BAYAN EXAMPLES, COMPARE SHORT vs LONG, REPEAT/SPEED & HARAKAT QUIZ ===
  let nbActiveCat = 'fatha'; let nbSourceMode = localStorage.getItem('maghamra_examples_source') || 'books'; let nbLetterOnly = localStorage.getItem('maghamra_nb_letter_only') === 'true';
  let harakatRepeat2 = localStorage.getItem('maghamra_h_rep') === 'true';
  let harakatSpeed = localStorage.getItem('maghamra_h_spd') || 'slow';

  function updateHarakatLenBar(formKey) {
    const bar = document.getElementById('harakat-len-bar');
    const lbl = document.getElementById('harakat-len-label');
    if (!bar || !lbl) return;
    if (formKey.startsWith('madd_')) {
      bar.style.width = '96%';
      bar.style.background = '#C94938';
      lbl.textContent = 'صَوْتٌ طَوِيلٌ (مَدّ حَرَكَتَيْنِ!) 〰️';
    } else if (formKey.startsWith('tan_')) {
      bar.style.width = '60%';
      bar.style.background = '#7B367B';
      lbl.textContent = 'تَنْوِينٌ (صَوْتُ نُونٍ سَاكِنَةٍ خَفِيفَةٍ)';
    } else if (formKey === 'sukun') {
      bar.style.width = '18%';
      bar.style.background = '#64748B';
      lbl.textContent = 'سُكُونٌ (وُقُوفٌ هَادِئٌ)';
    } else {
      bar.style.width = '30%';
      bar.style.background = '#0F766E';
      lbl.textContent = 'صَوْتٌ قَصِيرٌ (حَرَكَةٌ وَاحِدَةٌ)';
    }
  }

  function renderHarakatCompareRow(ch) {
    const row = document.getElementById('harakat-compare-row');
    if (!row) return;
    const pairs = [
      { a: 'fatha', b: 'madd_a', bg: '#FFEDD5', lip: '#EA580C' },
      { a: 'damma', b: 'madd_w', bg: '#FEF9C3', lip: '#CA8A04' },
      { a: 'kasra', b: 'madd_y', bg: '#DCFCE7', lip: '#16A34A' }
    ];
    row.innerHTML = '';
    pairs.forEach(p => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sb-btn py-2 px-1 text-base sm:text-xl font-extrabold min-h-[52px]';
      btn.style.setProperty('--btn-bg', p.bg);
      btn.style.setProperty('--btn-lip', p.lip);
      btn.innerHTML = `${formatHarakatGlyph(ch, p.a)} ↔ ${formatHarakatGlyph(ch, p.b)}`;
      btn.addEventListener('click', () => {
        stopHarakatChant();
        const fa = HARAKAT_FORMS.find(x => x.key === p.a);
        const fb = HARAKAT_FORMS.find(x => x.key === p.b);
        AudioEngine.playSequence([
          { type: 'fn', run: () => { if (fa) { document.getElementById('harakat-stage-glyph').textContent = formatHarakatGlyph(ch, p.a); document.getElementById('harakat-stage-label').textContent = fa.label + ' (قصير)'; updateHarakatLenBar(p.a); } } },
          { type: 'harakat', ch, form: p.a },
          { type: 'pause', ms: 380 },
          { type: 'fn', run: () => { if (fb) { document.getElementById('harakat-stage-glyph').textContent = formatHarakatGlyph(ch, p.b); document.getElementById('harakat-stage-label').textContent = fb.label + ' (طويل!)'; updateHarakatLenBar(p.b); } } },
          { type: 'harakat', ch, form: p.b }
        ]);
      });
      row.appendChild(btn);
    });
  }

  // Smart Noor Al-Bayan Tehajji (syllable-by-syllable) speaker using all 280 embedded real Arabic clips!
  function normalizeBaseLetter(ch) {
    if (ch === 'ة') return 'ت';
    if (ch === 'ئ' || ch === 'ؤ' || ch === 'إ' || ch === 'آ' || ch === 'ا' || ch === 'ء') return 'أ';
    if (ch === 'ى') return 'ي';
    return ch;
  }

  function tokenizeArabicWordToHarakat(word) {
    const marksRe = /[\u064B-\u065F\u0670]/;
    const units = [];
    for (let i = 0; i < word.length; i++) {
      const ch = word[i];
      if (ch === ' ' || ch === '-' || ch === 'ـ') continue;
      if (marksRe.test(ch)) {
        if (units.length > 0) units[units.length - 1].marks += ch;
      } else {
        units.push({ raw: ch, marks: '' });
      }
    }
    const tokens = [];
    for (let i = 0; i < units.length; i++) {
      const u = units[i];
      const next = units[i + 1];
      const m = u.marks;
      if (u.raw === 'آ') {
        tokens.push({ ch: 'أ', form: 'madd_a' });
        continue;
      }
      const ch = normalizeBaseLetter(u.raw);
      // Skip bare standalone madd letters already consumed below
      if (!m && (u.raw === 'ا' || u.raw === 'ى')) continue;

      if (m.includes('\u064B')) {
        tokens.push({ ch, form: 'tan_f' });
        if (next && next.raw === 'ا' && !next.marks) i++;
      } else if (m.includes('\u064C')) {
        tokens.push({ ch, form: 'tan_d' });
      } else if (m.includes('\u064D')) {
        tokens.push({ ch, form: 'tan_k' });
      } else if (m.includes('\u0652')) {
        tokens.push({ ch, form: 'sukun' });
      } else if (m.includes('\u064E')) {
        if (next && (next.raw === 'ا' || next.raw === 'ى') && !next.marks) {
          tokens.push({ ch, form: 'madd_a' });
          i++;
        } else {
          tokens.push({ ch, form: 'fatha' });
        }
      } else if (m.includes('\u064F')) {
        if (next && next.raw === 'و' && !next.marks) {
          tokens.push({ ch, form: 'madd_w' });
          i++;
        } else {
          tokens.push({ ch, form: 'damma' });
        }
      } else if (m.includes('\u0650')) {
        if (next && (next.raw === 'ي' || next.raw === 'ى') && !next.marks) {
          tokens.push({ ch, form: 'madd_y' });
          i++;
        } else {
          tokens.push({ ch, form: 'kasra' });
        }
      } else if (m.includes('\u0651')) {
        tokens.push({ ch, form: 'fatha' });
      } else {
        tokens.push({ ch, form: 'fatha' });
      }
    }
    return tokens;
  }

  function spellWordWithHarakat(word, onDone = null) {
    const tokens = tokenizeArabicWordToHarakat(word);
    if (!tokens.length) { if (onDone) onDone(); return; }
    const steps = [];
    tokens.forEach((tk, idx) => {
      steps.push({
        type: 'harakat',
        ch: tk.ch,
        form: tk.form,
        onStart: () => {
          const g = document.getElementById('harakat-stage-glyph');
          const lbl = document.getElementById('harakat-stage-label');
          if (g) g.textContent = formatHarakatGlyph(tk.ch, tk.form);
          if (lbl) lbl.textContent = `${word} (${idx + 1}/${tokens.length})`;
          updateHarakatLenBar(tk.form);
        }
      });
      if (idx < tokens.length - 1) steps.push({ type: 'pause', ms: 140 });
    });
    // Right AFTER spelling out every syllable, pronounce the FULL word clearly!
    steps.push({ type: 'pause', ms: 260 });
    steps.push({
      type: 'nbWord',
      word,
      onStart: () => {
        const g = document.getElementById('harakat-stage-glyph');
        const lbl = document.getElementById('harakat-stage-label');
        if (g) {
          g.textContent = word;
          g.classList.add('scale-110');
          setTimeout(() => g.classList.remove('scale-110'), 380);
        }
        if (lbl) lbl.textContent = '✨ الْكَلِمَةُ كَامِلَةً ✨';
        const bar = document.getElementById('harakat-len-bar');
        if (bar) { bar.style.width = '100%'; bar.style.background = '#2E6E3C'; }
      }
    });
    AudioEngine.playSequence(steps, onDone);
  }

  function renderNoorBayanExamples(cat) {
    nbActiveCat = cat || nbActiveCat || 'fatha';
    const isQuran = nbSourceMode === 'quran';
    document.getElementById('nb-letter-filter-btn')?.addEventListener('click', () => {
    nbLetterOnly = !nbLetterOnly;
    localStorage.setItem('maghamra_nb_letter_only', nbLetterOnly ? 'true' : 'false');
    AudioEngine.play('pop');
    renderNoorBayanExamples(nbActiveCat);
  });
  document.querySelectorAll('.nb-src-btn').forEach(b => {
      const active = b.dataset.src === nbSourceMode;
      b.classList.toggle('ring-4', active);
      b.classList.toggle('ring-[#2E221B]', active);
      b.classList.toggle('scale-105', active);
    });
    const titleEl = document.getElementById('nb-section-title');
    const subEl = document.getElementById('nb-section-subtitle');
    if (titleEl) titleEl.textContent = isQuran ? '🕌 أَمْثِلَةٌ مِنَ الْقُرْآنِ الْكَرِيمِ (لِلتَّهَجِّي وَالْقِرَاءَةِ)' : '📖 أَمْثِلَةُ نُورِ الْبَيَانِ وَفَتْحِ الرَّحْمٰنِ';
    if (subEl) subEl.textContent = isQuran ? 'كَلِمَاتٌ قُرْآنِيَّةٌ مَضْبُوطَةٌ بِالشَّكْلِ مَعَ ذِكْرِ السُّورَةِ وَرَقْمِ الْآيَةِ — اِضْغَطْ عَلَى أَيِّ كَلِمَةٍ!' : 'أَشْهَرُ كَلِمَاتِ نُورِ الْبَيَانِ وَفَتْحِ الرَّحْمٰنِ مُقَسَّمَةٌ حَسَبَ الْحَرَكَةِ — اِضْغَطْ عَلَى أَيِّ كَلِمَةٍ!';
    document.querySelectorAll('.nb-src-btn').forEach(b => {
    b.addEventListener('click', () => {
      nbSourceMode = b.dataset.src === 'quran' ? 'quran' : 'books';
      localStorage.setItem('maghamra_examples_source', nbSourceMode);
      renderNoorBayanExamples(nbActiveCat);
    });
  });
  document.querySelectorAll('.nb-tab').forEach(t => {
      const active = t.dataset.cat === nbActiveCat;
      t.classList.toggle('ring-4', active);
      t.classList.toggle('ring-[#2E221B]', active);
      t.classList.toggle('scale-105', active);
    });
    const grid = document.getElementById('nb-examples-grid');
    if (!grid) return;
    const hasQuranBank = (typeof QURAN_EXAMPLES_DATA !== 'undefined') && QURAN_EXAMPLES_DATA && Object.keys(QURAN_EXAMPLES_DATA).length > 0;
    const srcBank = (isQuran && hasQuranBank) ? QURAN_EXAMPLES_DATA : NOOR_BAYAN_DATA;
    const ch = harakatCurrentLetter;
    const fBtn = document.getElementById('nb-letter-filter-btn');
    if (fBtn) {
      fBtn.textContent = nbLetterOnly ? `🎯 كلمات حرف (${ch}) فقط` : '🌐 كل الكلمات';
      fBtn.classList.toggle('ring-4', nbLetterOnly);
      fBtn.classList.toggle('ring-[#2E221B]', nbLetterOnly);
    }
    const catNames = { fatha:'الفتح', kd:'الكسر والضم', madd:'المدود', tanween:'التنوين', sukun:'السكون', shadda:'الشدة' };
    let list = (srcBank[nbActiveCat] || []).map(([w, s]) => [w, s]);
    if (nbLetterOnly) {
      const inCat = list.filter(([w]) => w.includes(ch));
      if (inCat.length >= 3) {
        list = inCat;
      } else {
        // Also gather matching words from other categories so every letter is rich!
        const extras = [];
        Object.entries(srcBank).forEach(([c, arr]) => {
          if (c === nbActiveCat) return;
          arr.forEach(([w, s]) => { if (w.includes(ch)) extras.push([w, `${catNames[c] || ''} · ${s}`]); });
        });
        list = [...inCat, ...extras];
      }
      if (!list.length) {
        grid.innerHTML = `<div class="col-span-full py-4 text-sm font-bold text-[#5C4B3F]">لا توجد كلمات تحتوي على حرف (${ch}) في هذا القسم حالياً — اضغط «كل الكلمات» أو بدّل المصدر.</div>`;
        return;
      }
    }
    grid.innerHTML = list.map(([word, sub]) => {
      const hasCh = word.includes(ch);
      const disp = hasCh ? highlightLetterInWord(word, ch, 'i') : word;
      const baseCls = isQuran
        ? (hasCh ? 'bg-[#DCFCE7] border-[#15803D] shadow-md' : 'bg-[#F0FDF4] border-[#86EFAC]')
        : (hasCh ? 'bg-[#FEF9C3] border-[#D97706] shadow-md' : 'bg-[#FFF8EC] border-[#DFC9AD]');
      const subCls = isQuran ? 'text-[#166534]' : 'text-[#5C4B3F]';
      return `
        <button type="button" data-word="${word}" class="nb-word-btn rounded-2xl p-2.5 sm:p-3 border-2 transition-transform active:scale-95 cursor-pointer flex flex-col items-center justify-center ${baseCls}">
          <span class="text-2xl sm:text-3xl font-extrabold text-[#2E221B] leading-snug" dir="rtl">${disp}</span>
          <span class="text-[11px] sm:text-xs font-bold ${subCls} mt-0.5">${isQuran ? '📖 ' : ''}${sub}</span>
        </button>
      `;
    }).join('');
    grid.querySelectorAll('.nb-word-btn').forEach(b => {
      b.addEventListener('click', () => {
        stopHarakatChant();
        const word = b.dataset.word || '';
        grid.querySelectorAll('.nb-word-btn').forEach(x => x.classList.remove('ring-4', 'ring-[#E87A1E]', 'scale-105'));
        b.classList.add('ring-4', 'ring-[#E87A1E]', 'scale-105');
        spellWordWithHarakat(word, () => {
          b.classList.remove('ring-4', 'ring-[#E87A1E]', 'scale-105');
        });
      });
    });
  }

  document.querySelectorAll('.nb-tab').forEach(t => {
    t.addEventListener('click', () => {
      AudioEngine.play('pop');
      renderNoorBayanExamples(t.dataset.cat);
    });
  });

  // Wire Repeat ×2 & Speed controls
  const repBtn = document.getElementById('btn-harakat-repeat');
  const spdSel = document.getElementById('harakat-speed-sel');
  if (repBtn) {
    repBtn.textContent = harakatRepeat2 ? '🔁 تكرار ×2: مُفعَّل' : '🔁 تكرار ×2: مُغلق';
    repBtn.addEventListener('click', () => {
      harakatRepeat2 = !harakatRepeat2;
      localStorage.setItem('maghamra_h_rep', harakatRepeat2 ? 'true' : 'false');
      repBtn.textContent = harakatRepeat2 ? '🔁 تكرار ×2: مُفعَّل' : '🔁 تكرار ×2: مُغلق';
      AudioEngine.play('pop');
    });
  }
  if (spdSel) {
    spdSel.value = harakatSpeed;
    spdSel.addEventListener('change', (e) => {
      harakatSpeed = e.target.value;
      localStorage.setItem('maghamra_h_spd', harakatSpeed);
      AudioEngine.play('pop');
    });
  }

  // Harakat Quick Listening Quiz
  let hqTarget = null;
  function startHarakatQuiz() {
    const box = document.getElementById('harakat-quiz-box');
    const fb = document.getElementById('hq-feedback');
    const chBox = document.getElementById('hq-choices');
    if (!box || !chBox) return;
    box.classList.remove('hidden');
    if (fb) fb.textContent = '';
    const ch = harakatCurrentLetter;
    const picked = shuffle([...HARAKAT_FORMS]).slice(0, 4);
    hqTarget = picked[Math.floor(Math.random() * picked.length)];
    chBox.innerHTML = picked.map(f => `
      <button type="button" data-fk="${f.key}" class="hq-opt sb-btn py-3 text-4xl font-extrabold min-h-[82px]" style="--btn-bg:${f.bg};--btn-lip:${f.lip};--btn-ink:#2E221B;">
        ${formatHarakatGlyph(ch, f.key)}
      </button>
    `).join('');
    chBox.querySelectorAll('.hq-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.fk === hqTarget.key) {
          AudioEngine.play('chime');
          triggerConfetti(20);
          if (fb) { fb.style.color = '#2E6E3C'; fb.textContent = `مُمْتَاز! ${hqTarget.label} 🌟`; }
          setTimeout(() => { if (!box.classList.contains('hidden')) startHarakatQuiz(); }, 1100);
        } else {
          AudioEngine.play('boing');
          btn.classList.remove('anim-wiggle'); void btn.offsetWidth; btn.classList.add('anim-wiggle');
          if (fb) { fb.style.color = '#C94938'; fb.textContent = 'حَاوِلْ ثَانِيَةً! اِسْمَعِ الصَّوْتَ'; }
          AudioEngine.playHarakat(ch, hqTarget.key);
        }
      });
    });
    AudioEngine.playHarakat(ch, hqTarget.key);
  }
  document.getElementById('btn-harakat-quiz')?.addEventListener('click', () => { AudioEngine.play('pop'); startHarakatQuiz(); });
  document.getElementById('btn-hq-close')?.addEventListener('click', () => { document.getElementById('harakat-quiz-box')?.classList.add('hidden'); });
  document.getElementById('btn-hq-play')?.addEventListener('click', () => { if (hqTarget) AudioEngine.playHarakat(harakatCurrentLetter, hqTarget.key); });


  // === VOICE MODE TOGGLE (Teacher Leda <-> Sweet Child Zephyr) ===
  function syncVoiceToggleButtons() {
    const isChild = AudioEngine.getVoiceMode() === 'child';
    document.querySelectorAll('.voice-toggle-btn').forEach(btn => {
      if (isChild) {
        btn.textContent = '🧒 الصوت: الطفل العذب';
        btn.style.setProperty('--btn-bg', '#FCE7F3');
        btn.style.setProperty('--btn-lip', '#DB2777');
        btn.style.setProperty('--btn-ink', '#831843');
      } else {
        btn.textContent = '👩‍🏫 الصوت: المعلمة';
        btn.style.setProperty('--btn-bg', '#E0F2FE');
        btn.style.setProperty('--btn-lip', '#0284C7');
        btn.style.setProperty('--btn-ink', '#0C4A6E');
      }
    });
  }
  document.querySelectorAll('.voice-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = AudioEngine.getVoiceMode() === 'child' ? 'teacher' : 'child';
      AudioEngine.setVoiceMode(next);
      syncVoiceToggleButtons();
      AudioEngine.play('pop');
      AudioEngine.playLetterOnly('أ');
      showToast(next === 'child' ? 'تم التبديل إلى صوت الطفل العذب 🧒' : 'تم التبديل إلى صوت المعلمة 👩‍🏫', '🎙️');
    });
  });
  syncVoiceToggleButtons();
