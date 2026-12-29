/* ============================================================
   شاشة الحروف: الشبكة وأشكال الحرف
   الملف: js/screens/letters.js
   ============================================================ */
'use strict';
  // === POSITIONAL WRITING FORMS (INITIAL / MEDIAL / FINAL) FOR ALL 28 LETTERS ===

  function highlightLetterInWord(word, ch, position) {
    // Highlight the target occurrence of ch (plus its immediate tashkeel) inside the Arabic word
    const marks = '[\u064B-\u065F\u0670]*';
    const re = new RegExp(ch + marks, 'g');
    const matches = [...word.matchAll(re)];
    if (!matches.length) return word;
    let target = matches[0];
    if (position === 'f') target = matches[matches.length - 1];
    else if (position === 'm' && matches.length > 1) target = matches[Math.floor(matches.length / 2)];
    const start = target.index;
    const end = start + target[0].length;
    return (
      word.slice(0, start) +
      '<span class="text-[#C94938] bg-[#FEF08A]/70 rounded px-0.5">' +
      word.slice(start, end) +
      '</span>' +
      word.slice(end)
    );
  }

  function renderFormsCards(container, ch) {
    if (!container) return;
    const f = LETTER_FORMS[ch];
    if (!f) return;
    const items = [
      { pos: 'i', title: 'أَوَّلُ الْكَلَامِ', shape: f.i, word: f.wi, emoji: f.ei, bg: '#E0F2FE', border: '#7DD3FC', color: '#0369A1' },
      { pos: 'm', title: 'وَسَطُ الْكَلَامِ', shape: f.m, word: f.wm, emoji: f.em, bg: '#FEF3C7', border: '#FCD34D', color: '#B45309' },
      { pos: 'f', title: 'آخِرُ الْكَلَامِ',  shape: f.f, word: f.wf, emoji: f.ef, bg: '#DCFCE7', border: '#86EFAC', color: '#15803D' },
    ];
    container.innerHTML = '';
    items.forEach(it => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'rounded-2xl p-2.5 sm:p-4 border-[3px] transition-transform active:scale-95 cursor-pointer flex flex-col items-center justify-between shadow-sm';
      card.style.background = it.bg;
      card.style.borderColor = it.border;
      /* الترتيب: العنوان، وبعده الصورة، وتحتها الشكل والكلمة جنب بعض —
         عشان الطفل يقارن شكل الحرف بالكلمة على طول من غير ما عينه تنزل لتحت. */
      card.innerHTML = `
        <span class="fp-title">${it.title}</span>
        <span class="fp-pic" aria-hidden="true">${it.emoji}</span>
        <span class="fp-pair">
          <span class="fp-shape" style="color:${it.color};">${it.shape}</span>
          <span class="fp-word">${highlightLetterInWord(it.word, ch, it.pos)}</span>
        </span>
      `;
      /* الكتاب الناطق: الشكل والكلمة يتقالوا لوحدهم باللمس */
      const shEl = card.querySelector('.fp-shape');
      const wdEl = card.querySelector('.fp-word');
      if (shEl && typeof bookSay === 'function' && bookCanLetter(ch)) bookSay(shEl, it.title + ' ' + ch, () => AudioEngine.playLetterOnly(ch));
      if (wdEl && typeof bookSay === 'function' && bookCanWord(it.word)) bookSay(wdEl, it.word, () => AudioEngine.playNBWord(it.word));
      card.addEventListener('click', () => {
        AudioEngine.play('pop');
        card.classList.add('scale-105');
        setTimeout(() => card.classList.remove('scale-105'), 220);
        AudioEngine.playNBWord(it.word);
      });
      container.appendChild(card);
    });
  }

  // === 6. LETTER GRID ===
  function renderLetterGrid() {
    const grid = document.getElementById('letter-grid');
    grid.innerHTML = '';
    LETTERS.forEach((l, idx) => {
      const done = state.letterStats[l.ch];
      const hasStar = done && (done.video || done.trace || done.game);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'letter-tile relative flex flex-col items-center justify-center p-2';
      btn.style.background = l.bg;
      btn.style.color = l.color;
      btn.setAttribute('aria-label', `حرف ${l.name} ${l.word}`);
      const lf = LETTER_FORMS[l.ch];
      const miniForms = lf ? `<span class="mt-1.5 px-1.5 py-0.5 rounded-lg bg-[#FFFDF7]/85 border border-[#2E221B]/20 text-[11px] sm:text-xs font-extrabold text-[#2E221B] leading-tight whitespace-nowrap" dir="rtl">${lf.i} · ${lf.m} · ${lf.f}</span>` : '';
      btn.innerHTML = `
        ${hasStar ? '<span class="absolute top-1.5 right-1.5 text-lg leading-none" aria-hidden="true">⭐</span>' : ''}
        <span class="text-5xl sm:text-6xl font-extrabold leading-none">${l.ch}</span>
        <span class="text-2xl sm:text-3xl mt-1 leading-none">${l.emoji}</span>
        ${miniForms}
      `;
      btn.addEventListener('click', () => {
        AudioEngine.play('pop');
        openLetterDetail(idx);
      });
      grid.appendChild(btn);
    });
  }
  document.getElementById('btn-grid-speak').addEventListener('click', () => {
    AudioEngine.play('pop');
    showToast('اِضْغَطْ عَلَى أَيِّ حَرْفٍ لِتَتَعَلَّمَهُ وَتَشَاهَدَهُ فِي الْفِيدْيُو', '👆');
  });
