/* ============================================================
   الكتاب الناطق — كل المحتوى بترتيب نور البيان في مكان واحد
   الملف: js/screens/book.js
   الترتيب: الحروف ← أشكال الحرف ← الحركات والمد والتنوين ← الكلمات
   كل عنصر بيتلمس بيقول نفسه من التسجيلات الموجودة، ومفيش أي صوت صناعي.
   ============================================================ */
'use strict';

/* ---------- هل فيه تسجيل جاهز؟ ---------- */
function bookCanLetter(ch) {
  try { return !!(typeof VOICE_MAP !== 'undefined' && VOICE_MAP && VOICE_MAP[ch]); } catch (_) { return false; }
}
function bookCanWord(w) {
  if (!w) return false;
  try { if (typeof NB_WORDS_MAP !== 'undefined' && NB_WORDS_MAP && NB_WORDS_MAP[w]) return true; } catch (_) {}
  try { return !!(AudioEngine && AudioEngine.bankHas && AudioEngine.bankHas('nb', w)); } catch (_) { return false; }
}
function bookCanHaraka(ch, key) {
  try { return !!(typeof HARAKAT_MAP !== 'undefined' && HARAKAT_MAP && HARAKAT_MAP[ch] && HARAKAT_MAP[ch][key]); } catch (_) { return false; }
}

/* ---------- عنصر قابل للمس وبيتكلم ---------- */
function bookSay(el, label, say) {
  if (!el) return false;
  el.classList.add('sayable');
  el.setAttribute('role', 'button');
  el.setAttribute('tabindex', '0');
  el.setAttribute('aria-label', 'اسمع: ' + label);
  const go = (e) => {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    try { say(); } catch (_) {}
    el.classList.add('is-saying');
    setTimeout(() => el.classList.remove('is-saying'), 480);
  };
  el.addEventListener('click', go);
  el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') go(e); });
  return true;
}
/* نص ثابت مش مسجّل: بيبان عادي بس مش قابل للمس (مفيش صوت مخترع) */
function bookMute(el) { if (el) el.classList.add('no-audio'); }

/* ---------- بناء الصفحة ---------- */
function renderBook() {
  const host = document.getElementById('book-body');
  if (!host) return;
  host.innerHTML = '';

  const mk = (tag, cls, html) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (html != null) el.innerHTML = html;
    return el;
  };

  /* ١) الحروف */
  const secLetters = mk('section', 'book-sec');
  secLetters.id = 'book-sec-letters';
  secLetters.appendChild(mk('h3', 'book-h', '١ — الْحُرُوف'));
  secLetters.appendChild(mk('p', 'book-note', 'اِلْمَسْ أَيَّ حَرْفٍ تَسْمَعْهُ، وَاِلْمَسْ كَلِمَتَهُ تَسْمَعْهَا.'));
  const lettersGrid = mk('div', 'book-letters');
  LETTERS.forEach(l => {
    const card = mk('div', 'book-letter');
    const glyph = mk('span', 'book-glyph', l.ch);
    glyph.style.color = l.color;
    card.appendChild(glyph);
    card.appendChild(mk('span', 'book-name', l.name));
    const word = mk('span', 'book-word', `<span class="book-emoji" aria-hidden="true">${l.emoji}</span> ${l.word}`);
    card.appendChild(word);
    if (bookCanLetter(l.ch)) bookSay(glyph, l.name, () => AudioEngine.playLetterVoice(l.ch));
    else bookMute(glyph);
    if (bookCanWord(l.word)) bookSay(word, l.word, () => AudioEngine.playNBWord(l.word));
    else bookMute(word);
    lettersGrid.appendChild(card);
  });
  secLetters.appendChild(lettersGrid);
  host.appendChild(secLetters);

  /* ٢) أشكال الحرف في أول ووسط وآخر الكلام */
  const secForms = mk('section', 'book-sec');
  secForms.id = 'book-sec-forms';
  secForms.appendChild(mk('h3', 'book-h', '٢ — شَكْلُ الْحَرْفِ فِي أَوَّلِ وَسَطِ وَآخِرِ الْكَلَام'));
  secForms.appendChild(mk('p', 'book-note', 'اِلْمَسِ الشَّكْلَ أَوِ الْكَلِمَةَ.'));
  const formsWrap = mk('div', 'book-forms');
  LETTERS.forEach(l => {
    const f = (typeof LETTER_FORMS !== 'undefined') ? LETTER_FORMS[l.ch] : null;
    if (!f) return;
    const row = mk('div', 'book-forms-row');
    row.appendChild(mk('span', 'book-forms-letter', l.ch));
    [['i', 'أَوَّل', f.i, f.wi, f.ei], ['m', 'وَسَط', f.m, f.wm, f.em], ['f', 'آخِر', f.f, f.wf, f.ef]].forEach(([pos, label, shape, word, emoji]) => {
      const cell = mk('span', 'book-form');
      cell.appendChild(mk('span', 'book-form-label', label));
      const sh = mk('span', 'book-form-shape', shape);
      cell.appendChild(sh);
      const wd = mk('span', 'book-form-word', `<span class="book-emoji" aria-hidden="true">${emoji}</span> ${word}`);
      cell.appendChild(wd);
      if (bookCanLetter(l.ch)) bookSay(sh, label + ' ' + l.name, () => AudioEngine.playLetterOnly(l.ch));
      else bookMute(sh);
      if (bookCanWord(word)) bookSay(wd, word, () => AudioEngine.playNBWord(word));
      else bookMute(wd);
      row.appendChild(cell);
    });
    formsWrap.appendChild(row);
  });
  secForms.appendChild(formsWrap);
  host.appendChild(secForms);

  /* ٣) الحركات والمد والتنوين */
  const secHk = mk('section', 'book-sec');
  secHk.id = 'book-sec-harakat';
  secHk.appendChild(mk('h3', 'book-h', '٣ — الْحَرَكَاتُ وَالْمَدُّ وَالتَّنْوِين'));
  secHk.appendChild(mk('p', 'book-note', 'اِلْمَسِ الْحَرَكَةَ تَسْمَعْهَا عَلَى حَرْفِ الْبَاء.'));
  const hkWrap = mk('div', 'book-harakat');
  (typeof HARAKAT_FORMS !== 'undefined' ? HARAKAT_FORMS : []).forEach(f => {
    const card = mk('div', 'book-haraka');
    card.style.background = f.bg;
    const glyph = mk('span', 'book-haraka-glyph', (typeof formatHarakatGlyph === 'function') ? formatHarakatGlyph('ب', f.key) : 'ب');
    card.appendChild(glyph);
    card.appendChild(mk('span', 'book-haraka-label', `<span aria-hidden="true">${f.emoji}</span> ${f.label}`));
    if (bookCanHaraka('ب', f.key)) bookSay(card, f.label, () => AudioEngine.playHarakat('ب', f.key));
    else bookMute(card);
    hkWrap.appendChild(card);
  });
  secHk.appendChild(hkWrap);
  host.appendChild(secHk);

  /* ٤) الكلمات */
  const secWords = mk('section', 'book-sec');
  secWords.id = 'book-sec-words';
  secWords.appendChild(mk('h3', 'book-h', '٤ — الْكَلِمَات'));
  secWords.appendChild(mk('p', 'book-note', 'كُلُّ كَلِمَةٍ سَمِعْتَهَا فِي الْكِتَابِ، مُرَتَّبَةً عَلَى الْحُرُوفِ.'));
  const wordsWrap = mk('div', 'book-words');
  const seen = new Set();
  let silent = 0;
  LETTERS.forEach(l => {
    const f = (typeof LETTER_FORMS !== 'undefined') ? LETTER_FORMS[l.ch] : null;
    if (!f) return;
    [['i', f.wi, f.ei], ['m', f.wm, f.em], ['f', f.wf, f.ef]].forEach(([pos, word, emoji]) => {
      if (!word || seen.has(word)) return;
      seen.add(word);
      const chip = mk('span', 'book-word-chip', `<span class="book-emoji" aria-hidden="true">${emoji}</span> <span>${word}</span>`);
      if (bookCanWord(word)) bookSay(chip, word, () => AudioEngine.playNBWord(word));
      else { bookMute(chip); silent++; }
      wordsWrap.appendChild(chip);
    });
  });
  secWords.appendChild(wordsWrap);
  if (silent) secWords.appendChild(mk('p', 'book-note book-note-quiet', `فِيهِ ${ar(silent)} كَلِمَةً مِنْ غَيْرِ تَسْجِيلٍ لِسَّه — بْتَتْقَرَأ مَكْتُوبَةً بِس، وَلَازِمْهَا تَسْجِيل.`));
  host.appendChild(secWords);
}

/* ---------- ربط الشاشة ---------- */
(function () {
  const nav = document.getElementById('nav-book');
  if (nav) nav.addEventListener('click', () => { try { AudioEngine.play('pop'); } catch (_) {} showScreen('book'); });
  const pr = document.getElementById('book-print');
  if (pr) pr.addEventListener('click', () => { try { AudioEngine.play('pop'); } catch (_) {} setTimeout(() => window.print(), 120); });
  const jump = document.getElementById('book-jump');
  if (jump) {
    jump.addEventListener('click', (e) => {
      const b = e.target.closest('[data-sec]');
      if (!b) return;
      const sec = document.getElementById('book-sec-' + b.dataset.sec);
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
})();
