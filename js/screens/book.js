/* ============================================================
   الكتاب الناطق — كتاب كامل بصفحات A4 وفهرس متنقل
   الملف: js/screens/book.js
   الترتيب: نور البيان وفتح الرحمن. النسخة اللي في التطبيق والـPDF
   نفس الصفحات ونفس الترقيم، والفرق إن اللي في التطبيق ناطق.
   ============================================================ */
'use strict';

/* ---------- أدوات ---------- */
const BOOK_DIACRITICS = /[\u064B-\u0652\u0670\u06D6-\u06ED\u0640]/g;

function bookStrip(w) { return String(w == null ? '' : w).replace(BOOK_DIACRITICS, ''); }
function bookNorm(w) {
  return bookStrip(w)
    .replace(/[\u0622\u0623\u0625\u0671]/g, '\u0623')
    .replace(/\u0629/g, '\u062A')
    .replace(/[\u0649\u0626]/g, '\u064A')
    .replace(/\u0624/g, '\u0648');
}
function bookNum(n) { return (typeof arNum === 'function') ? arNum(n) : String(n); }
function bookAllWords() {
  try { return (typeof NB_WORDS_MAP !== 'undefined' && NB_WORDS_MAP) ? Object.keys(NB_WORDS_MAP) : []; }
  catch (_) { return []; }
}
function bookFirst(ch) { const n = bookNorm(ch); return bookAllWords().filter(w => bookNorm(w).charAt(0) === n); }
function bookLast(ch) { const n = bookNorm(ch); return bookAllWords().filter(w => bookNorm(w).slice(-1) === n); }
function bookInner(ch) {
  const n = bookNorm(ch);
  return bookAllWords().filter(w => { const b = bookNorm(w); return b.indexOf(n) > 0 && b.indexOf(n) < b.length - 1; });
}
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
function bookMute(el) { if (el) el.classList.add('no-audio'); return el; }
function bookEl(tag, cls, html) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (html != null) el.innerHTML = html;
  return el;
}
function chunk(arr, n) { const out = []; for (let i = 0; i < arr.length; i += n) out.push(arr.slice(i, i + n)); return out; }

/* ---------- عناصر ---------- */
function bookChip(word, opts) {
  const o = opts || {};
  const chip = bookEl('span', 'book-word-chip' + (o.cls ? ' ' + o.cls : ''),
    o.emoji ? `<span class="book-emoji" aria-hidden="true">${o.emoji}</span> <span>${word}</span>` : word);
  if (bookCanWord(word)) bookSay(chip, word, () => AudioEngine.playNBWord(word));
  else bookMute(chip);
  return chip;
}
function bookChipRow(words, opts) {
  const row = bookEl('div', 'book-words');
  words.forEach(w => row.appendChild(bookChip(w, opts)));
  return row;
}
function bookSyllable(ch, key) {
  const cell = bookEl('div', 'book-syll');
  cell.appendChild(bookEl('span', 'book-syll-glyph', (typeof formatHarakatGlyph === 'function') ? formatHarakatGlyph(ch, key) : ch));
  if (bookCanHaraka(ch, key)) bookSay(cell, ch, () => AudioEngine.playHarakat(ch, key));
  else bookMute(cell);
  return cell;
}
function bookDrillGrid(key, letters) {
  const grid = bookEl('div', 'book-drill');
  (letters || LETTERS.map(l => l.ch)).forEach(ch => grid.appendChild(bookSyllable(ch, key)));
  return grid;
}
function bookLetterCard(l) {
  const card = bookEl('div', 'book-letter');
  const glyph = bookEl('span', 'book-glyph', l.ch);
  glyph.style.color = l.color;
  card.appendChild(glyph);
  card.appendChild(bookEl('span', 'book-name', l.name));
  const word = bookEl('span', 'book-word', `<span class="book-emoji" aria-hidden="true">${l.emoji}</span> ${l.word}`);
  card.appendChild(word);
  if (bookCanLetter(l.ch)) bookSay(glyph, l.name, () => AudioEngine.playLetterVoice(l.ch));
  else bookMute(glyph);
  if (bookCanWord(l.word)) bookSay(word, l.word, () => AudioEngine.playNBWord(l.word));
  else bookMute(word);
  const ex = bookFirst(l.ch).filter(w => w !== l.word).slice(0, 4);
  if (ex.length) {
    const row = bookEl('div', 'book-letter-ex');
    ex.forEach(w => row.appendChild(bookChip(w, { cls: 'book-chip-sm' })));
    card.appendChild(row);
  }
  return card;
}
function bookFormRow(l) {
  const f = (typeof LETTER_FORMS !== 'undefined') ? LETTER_FORMS[l.ch] : null;
  if (!f) return null;
  const row = bookEl('div', 'book-forms-row');
  row.appendChild(bookEl('span', 'book-forms-letter', l.ch));
  [['i', 'أَوَّل', f.i, f.wi, f.ei], ['m', 'وَسَط', f.m, f.wm, f.em], ['f', 'آخِر', f.f, f.wf, f.ef]].forEach(([pos, label, shape, word, emoji]) => {
    const cell = bookEl('span', 'book-form');
    cell.appendChild(bookEl('span', 'book-form-label', label));
    const sh = bookEl('span', 'book-form-shape', shape);
    cell.appendChild(sh);
    const wd = bookEl('span', 'book-form-word', `<span class="book-emoji" aria-hidden="true">${emoji}</span> ${word}`);
    cell.appendChild(wd);
    if (bookCanLetter(l.ch)) bookSay(sh, label + ' ' + l.name, () => AudioEngine.playLetterOnly(l.ch));
    else bookMute(sh);
    if (bookCanWord(word)) bookSay(wd, word, () => AudioEngine.playNBWord(word));
    else bookMute(wd);
    row.appendChild(cell);
  });
  return row;
}
function bookCatRows(name) {
  try { return (((typeof NOOR_BAYAN_DATA !== 'undefined' && NOOR_BAYAN_DATA && NOOR_BAYAN_DATA[name]) || []).map(r => ({ w: r[0], info: r[1] || '' }))); }
  catch (_) { return []; }
}
function bookCat(name) { return bookCatRows(name).map(r => r.w); }
function bookCatFilter(name, text) { return bookCatRows(name).filter(r => r.info.indexOf(text) !== -1).map(r => r.w); }
function bookBreakdowns() {
  const map = {};
  bookCatRows('fatha').concat(bookCatRows('kd'), bookCatRows('madd'), bookCatRows('tanween'), bookCatRows('sukun'), bookCatRows('shadda'))
    .forEach(r => { if (r.w && !map[r.w]) map[r.w] = r.info; });
  return map;
}
function bookSecondVowel(word) {
  let seen = 0;
  for (let i = 0; i < word.length; i++) {
    const c = word.charAt(i);
    if (BOOK_DIACRITICS.test(c)) { BOOK_DIACRITICS.lastIndex = 0; continue; }
    BOOK_DIACRITICS.lastIndex = 0;
    seen++;
    if (seen === 2) {
      const nx = word.charAt(i + 1);
      if (nx === '\u0650') return 'kasra';
      if (nx === '\u064F') return 'damma';
      if (nx === '\u064E') return 'fatha';
      return '';
    }
  }
  return '';
}
function bookHasMark(word, mark) { return String(word).indexOf(mark) !== -1; }

/* ---------- صفحات ---------- */
const BOOK_PAGES = [];
function addPage(secId, secTitle, sub, build) { BOOK_PAGES.push({ secId, secTitle, sub: sub || '', build }); }

/* ---------- ١ الحروف ---------- */
function pagesLetters() {
  chunk(LETTERS, 10).forEach((group, i) => {
    addPage('letters', 'الْحُرُوفُ الْمُفْرَدَة', 'اِلْمَسْ أَيَّ حَرْفٍ تَسْمَعْهُ، وَاِلْمَسْ أَمْثِلَتَهُ.', body => {
      const grid = bookEl('div', 'book-letters');
      group.forEach(l => grid.appendChild(bookLetterCard(l)));
      body.appendChild(grid);
    });
  });
}

/* ---------- ٢ أشكال الحرف ---------- */
function pagesForms() {
  chunk(LETTERS, 7).forEach((group, i) => {
    addPage('forms', 'أَشْكَالُ الْحَرْف', 'الشَّكْلُ فِي أَوَّلِ وَسَطِ آخِرِ الْكَلِمَةِ — اِلْمَسِ الشَّكْلَ أَوِ الْكَلِمَةَ.', body => {
      const wrap = bookEl('div', 'book-forms');
      group.forEach(l => { const r = bookFormRow(l); if (r) wrap.appendChild(r); });
      body.appendChild(wrap);
    });
  });
  const rows = [];
  LETTERS.forEach(l => {
    const ws = bookInner(l.ch).slice(0, 6);
    if (!ws.length) return;
    const line = bookEl('div', 'book-form-ex-row');
    line.appendChild(bookEl('span', 'book-form-ex-letter', l.ch));
    ws.forEach(w => line.appendChild(bookChip(w, { cls: 'book-chip-sm' })));
    rows.push(line);
  });
  chunk(rows, 10).forEach((group, i) => {
    addPage('forms', 'أَمْثِلَةٌ فِي وَسَطِ الْكَلَامِ', 'كَلِمَاتٌ فِيهَا الْحَرْفُ فِي الْوَسَطِ.', body => {
      const wrap = bookEl('div', 'book-form-ex');
      group.forEach(r => wrap.appendChild(r));
      body.appendChild(wrap);
    });
  });
}

/* ---------- ٣ الحروف المتشابهة ---------- */
const BOOK_SIMILAR = [['ب', 'ت', 'ث'], ['ج', 'ح', 'خ'], ['د', 'ذ'], ['ر', 'ز'], ['س', 'ش'], ['ص', 'ض'], ['ط', 'ظ'], ['ع', 'غ'], ['ف', 'ق'], ['ك', 'ل'], ['م', 'ن']];
function pagesSimilar() {
  const cards = BOOK_SIMILAR.map(group => {
    const card = bookEl('div', 'book-sim');
    const head = bookEl('div', 'book-sim-head');
    group.forEach(ch => {
      const g = bookEl('span', 'book-sim-glyph', ch);
      const l = LETTERS.find(x => x.ch === ch);
      if (l) g.style.color = l.color;
      if (bookCanLetter(ch)) bookSay(g, ch, () => AudioEngine.playLetterVoice(ch));
      else bookMute(g);
      head.appendChild(g);
    });
    card.appendChild(head);
    const words = bookEl('div', 'book-sim-words');
    group.forEach(ch => { const w = bookFirst(ch)[0]; if (w) words.appendChild(bookChip(w, { cls: 'book-chip-sm' })); });
    card.appendChild(words);
    return card;
  });
  chunk(cards, 12).forEach((group, i) => {
    addPage('similar', 'الْحُرُوفُ الْمُتَشَابِهَة', 'حُرُوفٌ تَشْتَبِهُ فِي الْكِتَابَةِ — اِسْمَعْهَا وَفَرِّقْ بَيْنَهَا.', body => {
      const wrap = bookEl('div', 'book-similar');
      group.forEach(c => wrap.appendChild(c));
      body.appendChild(wrap);
    });
  });
}

/* ---------- ٤ الحركات ---------- */
function pagesHarakat() {
  const kd = bookCatRows('kd');
  const kasra = kd.filter(r => bookSecondVowel(r.w) === 'kasra').map(r => r.w);
  const damma = kd.filter(r => bookSecondVowel(r.w) === 'damma').map(r => r.w);
  const plan = [
    ['fatha', 'الْفَتْحَةُ ( َ )', 'اِفْتَحْ فَمَكَ: أَ — بَ — تَ …', bookCat('fatha')],
    ['kasra', 'الْكَسْرَةُ ( ِ )', 'اِبْتَسِمْ: إِ — بِ — تِ …', kasra],
    ['damma', 'الضَّمَّةُ ( ُ )', 'ضُمَّ شَفَتَيْكَ: أُ — بُ — تُ …', damma]
  ];
  plan.forEach(([key, label, note, words]) => {
    addPage('harakat', 'الْحَرَكَات', label, body => {
      body.appendChild(bookEl('p', 'book-note', note + ' اِلْمَسِ الْمَقْطَعَ تَسْمَعْهُ.'));
      body.appendChild(bookDrillGrid(key));
      if (words.length) {
        body.appendChild(bookEl('p', 'book-note', 'كَلِمَاتٌ فِيهَا ' + label + ':'));
        chunk(words, 20).forEach(g => body.appendChild(bookChipRow(g)));
      }
    });
  });
  addPage('harakat', 'الْحَرَكَات', 'مُرَاجَعَةٌ عَلَى الْحَرَكَاتِ الثَّلَاثِ', body => {
    body.appendChild(bookEl('p', 'book-note', 'كَلِمَاتٌ مُخْتَلِطَةٌ — اِقْرَأْهَا وَاسْمَعْهَا.'));
    chunk(bookCat('fatha').slice(0, 10).concat(kasra.slice(0, 8), damma.slice(0, 8)), 18).forEach(g => body.appendChild(bookChipRow(g)));
  });
}

/* ---------- ٥ المدود ---------- */
function pagesMadd() {
  const rows = bookCatRows('madd');
  const by = (t) => rows.filter(r => r.info.indexOf(t) !== -1).map(r => r.w);
  [['madd_a', 'الْمَدُّ بِالْأَلِفِ ( ـَا )', 'مُدَّ الصَّوْتَ مَعَ الْأَلِفِ: بَا — تَا — ثَا …', by('ألف')],
   ['madd_y', 'الْمَدُّ بِالْيَاءِ ( ـِي )', 'مُدَّ الصَّوْتَ مَعَ الْيَاءِ: بِي — تِي — ثِي …', by('ياء')],
   ['madd_w', 'الْمَدُّ بِالْوَاوِ ( ـُو )', 'مُدَّ الصَّوْتَ مَعَ الْوَاوِ: بُو — تُو — ثُو …', by('واو')]
  ].forEach(([key, label, note, words]) => {
    addPage('madd', 'الْمُدُود', label, body => {
      body.appendChild(bookEl('p', 'book-note', note));
      body.appendChild(bookDrillGrid(key));
      if (words.length) {
        body.appendChild(bookEl('p', 'book-note', 'كَلِمَاتٌ فِيهَا ' + label + ':'));
        chunk(words, 20).forEach(g => body.appendChild(bookChipRow(g)));
      }
    });
  });
  addPage('madd', 'الْمُدُود', 'مُرَاجَعَةٌ عَلَى الْمُدُودِ الثَّلَاثَةِ', body => {
    body.appendChild(bookEl('p', 'book-note', 'اِقْرَأِ الْكَلِمَةَ وَحَدِّدِ الْمَدَّ فِيهَا.'));
    chunk(rows.slice(0, 24).map(r => r.w), 24).forEach(g => body.appendChild(bookChipRow(g)));
  });
}

/* ---------- ٦ السكون ---------- */
function pagesSukun() {
  addPage('sukun', 'السُّكُون', 'السُّكُونُ ( ْ )', body => {
    body.appendChild(bookEl('p', 'book-note', 'قِفْ سَاكِنًا: أَبْ — تَبْ — ثَبْ … ثُمَّ اقْرَأِ الْكَلِمَاتِ.'));
    body.appendChild(bookDrillGrid('sukun'));
    body.appendChild(bookEl('p', 'book-note', 'كَلِمَاتٌ فِيهَا سُكُونٌ: مِنْ — عَنْ — قَدْ — بَلْ — هَلْ …'));
    chunk(bookCat('sukun'), 24).forEach(g => body.appendChild(bookChipRow(g)));
  });
}

/* ---------- ٧ التنوين ---------- */
function pagesTanween() {
  [['tan_f', 'تَنْوِينُ الْفَتْحِ ( ـًا )', 'فتح'], ['tan_d', 'تَنْوِينُ الضَّمِّ ( ـٌ )', 'ضم'], ['tan_k', 'تَنْوِينُ الْكَسْرِ ( ـٍ )', 'كسر']]
    .forEach(([key, label, tag]) => {
      addPage('tanween', 'التَّنْوِين', label, body => {
        body.appendChild(bookEl('p', 'book-note', 'التَّنْوِينُ نُونٌ سَاكِنَةٌ فِي آخِرِ الْكَلِمَةِ — اِلْمَسِ الْمَقْطَعَ ثُمَّ اقْرَأِ الْكَلِمَاتِ.'));
        body.appendChild(bookDrillGrid(key));
        chunk(bookCatFilter('tanween', tag), 20).forEach(g => body.appendChild(bookChipRow(g)));
      });
    });
  addPage('tanween', 'التَّنْوِين', 'مُرَاجَعَةٌ عَلَى التَّنْوِينِ', body => {
    body.appendChild(bookEl('p', 'book-note', 'اِقْرَأْ كُلَّ كَلِمَةٍ وَحَدِّدْ نَوْعَ التَّنْوِينِ.'));
    chunk(bookCat('tanween').slice(0, 24), 24).forEach(g => body.appendChild(bookChipRow(g)));
  });
}

/* ---------- ٨ الشدة ---------- */
function pagesShadda() {
  addPage('shadda', 'الشَّدَّة', 'الشَّدَّةُ ( ّ ) عَلَى الْحُرُوفِ', body => {
    body.appendChild(bookEl('p', 'book-note', 'الشَّدَّةُ حَرْفَانِ فِي حَرْفٍ: رَبَّ = رَبْ + بَ. اِلْمَسِ الْكَلِمَةَ تَسْمَعْهَا.'));
    const grid = bookEl('div', 'book-drill');
    LETTERS.forEach(l => {
      const cell = bookEl('div', 'book-syll');
      cell.appendChild(bookEl('span', 'book-syll-glyph', l.ch + '\u0651\u064E'));
      bookMute(cell);
      grid.appendChild(cell);
    });
    body.appendChild(grid);
    body.appendChild(bookEl('p', 'book-note book-note-quiet', 'مَقَاطِعُ الشَّدَّةِ عَلَى الْحُرُوفِ لَازِمْهَا تَسْجِيلٌ — مَكْتُوبَةً لِسَّه، وَالْكَلِمَاتُ تَحْتَهَا نَاطِقَةٌ.'));
  });
  addPage('shadda', 'الشَّدَّة', 'كَلِمَاتٌ فِيهَا شَدَّةٌ', body => {
    body.appendChild(bookEl('p', 'book-note', 'رَبَّ — مَدَّ — عَدَّ — شَدَّ — بَطَّةٌ — قِطَّةٌ …'));
    chunk(bookCat('shadda'), 18).forEach(g => body.appendChild(bookChipRow(g)));
  });
  const withTan = bookCat('shadda').filter(w => bookHasMark(w, '\u064C') || bookHasMark(w, '\u064B') || bookHasMark(w, '\u064D'));
  if (withTan.length) {
    addPage('shadda', 'الشَّدَّة', 'الشَّدَّةُ مَعَ التَّنْوِينِ', body => {
      body.appendChild(bookEl('p', 'book-note', 'جَنَّةٌ — مُحَمَّدٌ — عَظِيمٌ …'));
      chunk(withTan, 16).forEach(g => body.appendChild(bookChipRow(g)));
    });
  }
}

/* ---------- ٩ اللام الشمسية والقمرية ---------- */
function pagesLam() {
  const al = bookAllWords().filter(w => bookStrip(w).indexOf('ال') === 0);
  const shamsi = al.filter(w => w.charAt(2) === '\u0651');
  const qamari = al.filter(w => w.charAt(2) !== '\u0651');
  addPage('lam', 'اللَّامُ الشَّمْسِيَّةُ وَالْقَمَرِيَّة', 'اللَّامُ الشَّمْسِيَّةُ', body => {
    body.appendChild(bookEl('p', 'book-note', 'اللَّامُ مَا بْتِنْطَقْش، وَالْحَرْفُ اللِّي بَعْدَهَا مُشَدَّدٌ: الشَّمْسُ — النَّهَارُ — الطَّرِيقُ.'));
    chunk(shamsi, 16).forEach(g => body.appendChild(bookChipRow(g)));
  });
  addPage('lam', 'اللَّامُ الشَّمْسِيَّةُ وَالْقَمَرِيَّة', 'اللَّامُ الْقَمَرِيَّةُ', body => {
    body.appendChild(bookEl('p', 'book-note', 'اللَّامُ بْتِنْطَقْ سَاكِنَةً: الْقَمَرُ — الْكِتَابُ — الْبَابُ.'));
    chunk(qamari, 16).forEach(g => body.appendChild(bookChipRow(g)));
  });
}

/* ---------- ١٠ التاء والهاء ---------- */
function pagesTa() {
  const marbuta = bookAllWords().filter(w => bookStrip(w).slice(-1) === '\u0629');
  const maftuha = bookAllWords().filter(w => bookStrip(w).slice(-1) === '\u062A');
  const ha = bookAllWords().filter(w => bookStrip(w).slice(-1) === '\u0647');
  addPage('ta', 'التَّاءُ وَالْهَاء', 'التَّاءُ الْمَرْبُوطَةُ ( ة )', body => {
    body.appendChild(bookEl('p', 'book-note', 'تُنْطَقُ تَاءً عِنْدَ الْوَصْلِ: بَطَّةٌ — زَهْرَةٌ — مَدْرَسَةٌ.'));
    chunk(marbuta, 18).forEach(g => body.appendChild(bookChipRow(g)));
  });
  addPage('ta', 'التَّاءُ وَالْهَاء', 'التَّاءُ الْمَفْتُوحَةُ ( ت )', body => {
    body.appendChild(bookEl('p', 'book-note', 'بِنْتٌ — ذَهَبَتْ — قَرَأَتْ.'));
    chunk(maftuha, 18).forEach(g => body.appendChild(bookChipRow(g)));
  });
  addPage('ta', 'التَّاءُ وَالْهَاء', 'الْهَاءُ ( ه )', body => {
    body.appendChild(bookEl('p', 'book-note', 'وَجْهٌ — رَسُولَهُ — سَمِعَهُ.'));
    chunk(ha, 18).forEach(g => body.appendChild(bookChipRow(g)));
  });
}

/* ---------- ١١ الهمزة ---------- */
function pagesHamza() {
  const all = bookAllWords();
  const wasl = all.filter(w => bookStrip(w).indexOf('ال') === 0).slice(0, 18);
  const qat = all.filter(w => bookStrip(w).indexOf('ال') !== 0 && bookNorm(w).charAt(0) === '\u0623' && !bookHasMark(w, '\u0621')).slice(0, 18);
  const mid = all.filter(w => bookHasMark(w, '\u0622') || bookHasMark(w, '\u0621')).slice(0, 18);
  addPage('hamza', 'الْهَمْزَة', 'هَمْزَةُ الْقَطْعِ ( أ )', body => {
    body.appendChild(bookEl('p', 'book-note', 'تُنْطَقُ دَائِمًا: أَمَرَ — أَكَلَ — أَخَذَ.'));
    chunk(qat, 18).forEach(g => body.appendChild(bookChipRow(g)));
  });
  addPage('hamza', 'الْهَمْزَة', 'هَمْزَةُ الْوَصْلِ ( ال )', body => {
    body.appendChild(bookEl('p', 'book-note', 'تُنْطَقُ فِي أَوَّلِ الْكَلَامِ وَتَسْقُطُ فِي الْوَصْلِ: الْقَمَرُ — الْكِتَابُ.'));
    chunk(wasl, 18).forEach(g => body.appendChild(bookChipRow(g)));
  });
  addPage('hamza', 'الْهَمْزَة', 'الْهَمْزَةُ فِي وَسَطِ الْكَلِمَةِ', body => {
    body.appendChild(bookEl('p', 'book-note', 'مَاءً — سَمَاءٌ — آيَةٌ — سُئِلَ.'));
    chunk(mid, 18).forEach(g => body.appendChild(bookChipRow(g)));
  });
}

/* ---------- ١٢ القراءة المتدرجة ---------- */
function pagesReading() {
  addPage('reading', 'الْقِرَاءَةُ الْمُتَدَرِّجَة', 'الْمُسْتَوَى ١: مَقَاطِعُ ( حَرْفٌ + حَرَكَة )', body => {
    body.appendChild(bookEl('p', 'book-note', 'اِقْرَأِ الْمَقْطَعَ ثُمَّ اسْمَعْهُ.'));
    const small = LETTERS.slice(0, 8);
    ['fatha', 'kasra', 'damma'].forEach(key => {
      const row = bookEl('div', 'book-drill book-drill-3');
      small.forEach(l => row.appendChild(bookSyllable(l.ch, key)));
      body.appendChild(row);
    });
  });
  addPage('reading', 'الْقِرَاءَةُ الْمُتَدَرِّجَة', 'الْمُسْتَوَى ٢: كَلِمَةٌ مُقَطَّعَةٌ', body => {
    body.appendChild(bookEl('p', 'book-note', 'اِقْرَأِ الْمَقَاطِعَ ثُمَّ الْكَلِمَةَ كَامِلَةً.'));
    const bd = bookBreakdowns();
    const picked = Object.keys(bd).filter(w => bookCanWord(w) && bd[w]).slice(0, 15);
    const wrap = bookEl('div', 'book-split');
    picked.forEach(w => {
      const row = bookEl('div', 'book-split-row');
      row.appendChild(bookEl('span', 'book-split-parts', bd[w].replace(/ · .*/, '')));
      row.appendChild(bookChip(w));
      wrap.appendChild(row);
    });
    body.appendChild(wrap);
  });
  addPage('reading', 'الْقِرَاءَةُ الْمُتَدَرِّجَة', 'الْمُسْتَوَى ٣: كَلِمَةٌ كَامِلَةٌ', body => {
    body.appendChild(bookEl('p', 'book-note', 'كَلِمَاتٌ قَصِيرَةٌ ثُمَّ أَطْوَلُ — اِقْرَأْ وَاسْمَعْ.'));
    const all = bookAllWords().filter(w => bookCanWord(w));
    chunk(all.filter(w => bookStrip(w).length <= 3).slice(0, 12), 12).forEach(g => body.appendChild(bookChipRow(g)));
    chunk(all.filter(w => bookStrip(w).length >= 5).slice(0, 10), 10).forEach(g => body.appendChild(bookChipRow(g)));
  });
}

/* ---------- ١٣ الإملاء ---------- */
const BOOK_DICTATION = ['مِنْ', 'عَنْ', 'قَدْ', 'بَلْ', 'هَلْ', 'بَابٌ', 'دَارٌ', 'نُورٌ', 'تُوتٌ', 'حُوتٌ',
  'فِيلٌ', 'تِينٌ', 'قَمَرٌ', 'وَلَدٌ', 'بَيْتٌ', 'يَدٌ', 'دُبٌّ', 'مَلِكٌ', 'مَوْزٌ', 'شَمْسٌ'];
function bookDictRow(w, i) {
  const row = bookEl('div', 'book-dict');
  row.appendChild(bookEl('span', 'book-dict-num', bookNum(i + 1)));
  const play = bookEl('button', 'book-dict-play', '🔊');
  play.type = 'button';
  play.setAttribute('aria-label', 'اسمع الكلمة');
  play.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); try { AudioEngine.playNBWord(w); } catch (_) {} });
  row.appendChild(play);
  const inp = bookEl('input', 'book-dict-in');
  inp.type = 'text';
  inp.setAttribute('placeholder', 'اكتب الكلمة');
  inp.setAttribute('autocomplete', 'off');
  row.appendChild(inp);
  const chk = bookEl('button', 'book-dict-check', 'صَحِّح');
  chk.type = 'button';
  const res = bookEl('span', 'book-dict-res', '');
  chk.addEventListener('click', (e) => {
    e.preventDefault(); e.stopPropagation();
    const ok = bookNorm(inp.value) === bookNorm(w);
    res.textContent = ok ? '✓' : '✗ ' + w;
    res.className = 'book-dict-res ' + (ok ? 'is-ok' : 'is-no');
  });
  row.appendChild(chk);
  row.appendChild(res);
  return row;
}
function pagesDictation() {
  const words = BOOK_DICTATION.filter(bookCanWord);
  chunk(words, 10).forEach((group, i) => {
    addPage('dictation', 'الْإِمْلَاء', 'اِسْمَعِ الْكَلِمَةَ ثُمَّ اكْتُبْهَا فِي الْمَكَانِ، ثُمَّ اضْغَطْ «صَحِّح».', body => {
      const list = bookEl('div', 'book-dicts');
      group.forEach((w, k) => list.appendChild(bookDictRow(w, i * 10 + k)));
      body.appendChild(list);
      const key = bookEl('div', 'book-dict-key');
      key.appendChild(bookEl('span', 'book-dict-key-h', 'لِلْمُعَلِّمَة:'));
      group.forEach((w, k) => key.appendChild(bookEl('span', 'book-dict-key-w', bookNum(i * 10 + k + 1) + ' ' + w)));
      body.appendChild(key);
    });
  });
}

/* ---------- ١٤ أحكام الترتيل ---------- */
const BOOK_RULES = [
  ['الْغُنَّةُ', 'صَوْتٌ يَخْرُجُ مِنَ الْأَنْفِ مَعَ النُّونِ وَالْمِيمِ الْمُشَدَّدَةِ أَوِ السَّاكِنَةِ.', ['مِنْ', 'عَنْ', 'النَّاسُ', 'مُحَمَّدٌ']],
  ['الْقَلْقَلَةُ', 'اِهْتِزَازٌ فِي حُرُوفِ: ق ط ب ج د، عِنْدَمَا تَكُونُ سَاكِنَةً.', ['قَدْ', 'يَلِدْ', 'أَحَدٌ', 'قَلْبٌ']],
  ['الْإِخْفَاءُ', 'النُّونُ السَّاكِنَةُ تُخْفَى إِذَا جَاءَ بَعْدَهَا حَرْفٌ لَيْسَ مِنْ حُرُوفِ الْإِظْهَارِ.', ['أَنْعَمْتَ', 'مِنْ', 'عَنْ']],
  ['الْإِدْغَامُ', 'إِدْخَالُ حَرْفٍ فِي حَرْفٍ حَتَّى يَصِيرَ مُشَدَّدًا.', ['النَّاسُ', 'الصَّبْرُ', 'الْحَقُّ']],
  ['الْمَدُّ الطَّبِيعِيُّ', 'حَرْفُ مَدٍّ لَيْسَ بَعْدَهُ هَمْزَةٌ وَلَا سُكُونٌ.', ['نُورٌ', 'فِيلٌ', 'قَالَ']],
  ['الْمَدُّ الْمُتَّصِلُ', 'مَدٌّ جَاءَتْ بَعْدَهُ هَمْزَةٌ فِي نَفْسِ الْكَلِمَةِ.', ['سَمَاءٌ', 'مَاءً']],
  ['الرَّسْمُ الْقُرْآنِيُّ وَالْإِمْلَائِيُّ', 'الْأَلِفُ اللَّيِّنَةُ، وَالتَّاءُ الْمَرْبُوطَةُ، وَهَمْزَةُ الْوَصْلِ فِي «ال».', ['الرَّحْمَٰنِ', 'الْقَمَرُ', 'مَاءً']]
];
function pagesTajweed() {
  chunk(BOOK_RULES, 4).forEach((group, i) => {
    addPage('tajweed', 'أَحْكَامُ التَّرْتِيلِ وَالرَّسْم', 'قَوَاعِدُ مُبَسَّطَةٌ مَعَ أَمْثِلَةٍ مَسْجُولَةٍ.', body => {
      group.forEach(([title, rule, ex]) => {
        const card = bookEl('div', 'book-rule');
        card.appendChild(bookEl('h4', 'book-group-h', title));
        card.appendChild(bookEl('p', 'book-rule-txt', rule));
        card.appendChild(bookChipRow(ex.filter(bookCanWord), { cls: 'book-chip-sm' }));
        body.appendChild(card);
      });
    });
  });
}

/* ---------- ١٥ الكلمات كلها ---------- */
function pagesWordIndex() {
  const all = bookAllWords();
  const used = new Set();
  const rows = [];
  LETTERS.forEach(l => {
    const ws = bookFirst(l.ch).filter(w => !used.has(w));
    if (!ws.length) return;
    ws.forEach(w => used.add(w));
    const line = bookEl('div', 'book-form-ex-row');
    line.appendChild(bookEl('span', 'book-form-ex-letter', l.ch));
    ws.forEach(w => line.appendChild(bookChip(w, { cls: 'book-chip-sm' })));
    rows.push(line);
  });
  const rest = all.filter(w => !used.has(w));
  if (rest.length) rows.push(bookChipRow(rest, { cls: 'book-chip-sm' }));
  chunk(rows, 8).forEach((group, i) => {
    addPage('words', 'الْكَلِمَاتُ كُلُّهَا', 'كُلُّ كَلِمَةٍ مَسْجُولَةٍ، مُرَتَّبَةً عَلَى الْحُرُوفِ.', body => {
      const wrap = bookEl('div', 'book-form-ex');
      group.forEach(r => wrap.appendChild(r));
      body.appendChild(wrap);
    });
  });
}

/* ---------- ١٦ جمل قصيرة ---------- */
const BOOK_SENTENCES = [
  ['الشَّمْسُ', 'نُورٌ'], ['الْقَمَرُ', 'نُورٌ'], ['النَّهَارُ', 'نُورٌ'],
  ['قَرَأَ', 'وَلَدٌ'], ['كَتَبَ', 'وَلَدٌ'], ['شَرِبَ', 'وَلَدٌ'], ['أَكَلَ', 'وَلَدٌ'],
  ['لَعِبَ', 'وَلَدٌ'], ['جَلَسَ', 'وَلَدٌ'], ['ذَهَبَ', 'وَلَدٌ'], ['حَفِظَ', 'وَلَدٌ'],
  ['هَلْ', 'قَرَأَ', 'وَلَدٌ']
];
function bookSentenceRow(words) {
  const row = bookEl('div', 'book-sent');
  const txt = bookEl('div', 'book-sent-txt');
  words.forEach(w => txt.appendChild(bookChip(w, { cls: 'book-chip-sent' })));
  row.appendChild(txt);
  const all = bookEl('button', 'book-sent-all', '▶️ اسمع الجملة');
  all.type = 'button';
  all.addEventListener('click', (e) => {
    e.preventDefault(); e.stopPropagation();
    let i = 0;
    const next = () => { if (i >= words.length) return; const w = words[i++]; try { AudioEngine.playNBWord(w, () => setTimeout(next, 320)); } catch (_) {} };
    next();
  });
  row.appendChild(all);
  return row;
}
function pagesSentences() {
  const list = BOOK_SENTENCES.filter(w => w.every(bookCanWord));
  chunk(list, 6).forEach((group, i) => {
    addPage('sentences', 'جُمَلٌ قَصِيرَة', 'اِقْرَأِ الْجُمْلَةَ وَاسْمَعْهَا كَلِمَةً كَلِمَةً.', body => {
      const wrap = bookEl('div', 'book-sents');
      group.forEach(w => wrap.appendChild(bookSentenceRow(w)));
      body.appendChild(wrap);
    });
  });
}

/* ---------- بناء الكتاب ---------- */
/* ---------- صفحات من محتوى الفريق (١٨ موضوع) ---------- */
function bookContentItem(it) {
  let label = it.text;
  /* أسماء الحروف من منهج التطبيق نفسه — أدق من نص المحتوى */
  if (it.letter && (it.type === 'letter_name' || it.type === 'letter')) {
    try {
      const L = (typeof LETTERS !== 'undefined' && LETTERS) ? LETTERS.find(x => x.ch === it.letter) : null;
      if (L && L.name) label = L.name;
    } catch (_) {}
  }
  const cls = 'book-item'
    + (it.type === 'sentence' || it.type === 'text' ? ' book-item-sent' : '')
    + (it.type === 'letter' || it.type === 'letter_name' || it.type === 'letter_form' ? ' book-item-letter' : '')
    + (it.visual ? ' book-item-task' : '');
  const el = bookEl('span', cls, label);
  if (it.note) el.title = it.note;
  if (it.a) bookSay(el, label, () => AudioEngine.playSlice(it.a.s, it.a.p, it.a.t0, it.a.t1));
  else bookMute(el);
  return el;
}
/* ---------- تقسيم الصفحات بالقياس (تدفّق) ----------
   بنقيس كل صفحة في نسخة مخفية بنفس مقاس ورقة A4، ونحط عناصر لحد ما الصفحة تقرب تتملى. */
let _packHost = null, _packPage = null, _packBody = null;
const PACK_FILL = 0.80;   /* نسبة آمنة: الطباعة بتكبّر النص عن مقاس الشاشة */
function packBegin(secTitle, sub) {
  if (!_packHost) {
    _packHost = document.createElement('div');
    _packHost.id = 'book-measure';
    _packHost.style.cssText = 'position:absolute;left:-10000px;top:0;width:733px;visibility:hidden;pointer-events:none;';
    document.body.appendChild(_packHost);
  }
  _packHost.innerHTML = '';
  const page = bookPageShell();
  page.style.height = Math.round(733 * 297 / 210) + 'px';
  page.style.overflow = 'hidden';
  bookPageHead(page, secTitle, '', false);
  if (sub) page.appendChild(bookEl('h4', 'book-page-sub', sub));
  const body = bookEl('div', 'book-page-body');
  page.appendChild(body);
  _packHost.appendChild(page);
  _packPage = page; _packBody = body;
  return body;
}
function packOverflow() {
  if (!_packPage) return false;
  return _packPage.scrollHeight > _packPage.clientHeight * PACK_FILL;
}
function packEnd() { if (_packHost) _packHost.innerHTML = ''; _packPage = null; _packBody = null; }

function pagesFromContent() {
  const C = (typeof BOOK_CONTENT !== 'undefined' && BOOK_CONTENT && BOOK_CONTENT.topics) ? BOOK_CONTENT.topics : null;
  if (!C || !C.length) return false;
  /* حجم الدفعة اللي بنجرّبها في المرة — صغير عشان الصفحة تتملى بدقة */
  const CH = { word: 12, syllable: 14, dictation: 8, letter: 14, letter_name: 14, letter_form: 10, task: 8, phrase: 5, sentence: 3, text: 2 };
  C.slice().sort((a, b2) => a.order - b2.order).forEach(t => {
    const secTitle = 'الْمَوْضُوعُ ' + bookNum(t.order) + ' — ' + t.title;
    const pages = [];
    let cur = null, firstOfTopic = true, titleOnPage = '';
    const newPage = () => {
      const isFirst = firstOfTopic;
      const sub = isFirst ? (t.goal || '') : '';
      const body = packBegin(secTitle, sub);
      const intro = [];
      if (isFirst) {
        const list = bookEl('div', 'book-topic-sections');
        t.sections.forEach(s2 => list.appendChild(bookEl('span', 'book-topic-sec-name', s2.title)));
        body.appendChild(list);
        intro.push(list);
      }
      cur = { intro, blocks: [], isFirst };
      pages.push(cur);
      firstOfTopic = false;
      titleOnPage = '';
      return body;
    };
    newPage();
    t.sections.forEach(sec => {
      const items = (sec.items || []).slice();
      if (!items.length) return;
      const cap = CH[items[0].type] || 8;
      const isText = items[0].type === 'sentence' || items[0].type === 'text';
      const groups = chunk(items, cap);
      let gi = 0;
      while (gi < groups.length) {
        if (!cur) newPage();
        /* عنوان القسم: مرة واحدة في الصفحة، ومش بيتكرر لو هو نفسه عنوان الصفحة */
        let titleEl = null;
        if (sec.title !== secTitle && sec.title !== titleOnPage) {
          titleEl = bookEl('h4', 'book-page-sec-title', sec.title);
          _packBody.appendChild(titleEl);
          if (packOverflow()) { _packBody.removeChild(titleEl); titleEl = null; }
          else titleOnPage = sec.title;
        }
        const wrap = bookEl('div', 'book-content-items' + (isText ? ' is-text' : ''));
        _packBody.appendChild(wrap);
        let added = 0;
        const group = groups[gi];
        for (let k = 0; k < group.length; k++) {
          const node = bookContentItem(group[k]);
          wrap.appendChild(node);
          if (packOverflow()) { wrap.removeChild(node); break; }
          added++;
        }
        if (added === 0) {
          if (titleEl) { _packBody.removeChild(titleEl); titleOnPage = ''; }
          wrap.parentNode && wrap.parentNode.removeChild(wrap);
          if (!cur.blocks.length && !cur.intro.length) {
            /* عنصر واحد أكبر من صفحة: نحطه غصباً عشان ميتوهش */
            const solo = bookEl('div', 'book-content-items' + (isText ? ' is-text' : ''));
            solo.appendChild(bookContentItem(group[0]));
            cur.blocks.push({ titleEl: null, wrap: solo });
            gi++;
            newPage();
          } else {
            newPage();
          }
          continue;
        }
        cur.blocks.push({ titleEl, wrap });
        gi++;
        if (gi < groups.length) newPage();
      }
    });
    packEnd();
    pages.forEach(pg => {
      addPage('t' + t.id, secTitle, pg.isFirst ? (t.goal || '') : '', body => {
        pg.intro.forEach(n => body.appendChild(n));
        pg.blocks.forEach(bl => {
          if (bl.titleEl) body.appendChild(bl.titleEl);
          body.appendChild(bl.wrap);
        });
      });
    });
  });
  return true;
}


/* ---------- صفحات كتاب الأرقام ---------- */
function numExample(ex) {
  const cell = bookEl('div', 'bk-num-ex');
  cell.appendChild(bookEl('span', 'bk-num-ex-glyph', ex.g || ''));
  cell.appendChild(bookEl('span', 'bk-num-ex-word', ex.w || ''));
  if (ex.p) { const pic = bkPic(ex.p); if (pic) cell.appendChild(pic); }
  if (ex.say) bookMute(cell);
  return cell;
}
function bkPic(p) {
  if (!p) return null;
  const wrap = bookEl('div', 'bk-pic');
  const dots = (n, em, cls) => {
    const box = bookEl('span', 'bk-dots' + (cls ? ' ' + cls : ''));
    const k = Math.min(n || 0, 40);
    for (let i = 0; i < k; i++) box.appendChild(bookEl('span', 'bk-dot', em || '●'));
    if ((n || 0) > 40) box.appendChild(bookEl('span', 'bk-dots-more', '×' + (n)));
    return box;
  };
  if (p.k === 'o') wrap.appendChild(dots(p.n, p.em));
  else if (p.k === 't') {
    const row = bookEl('div', 'bk-frames');
    for (let f = 0; f < (p.f || 0); f++) {
      const fr = bookEl('div', 'bk-frame');
      for (let i = 0; i < 10; i++) fr.appendChild(bookEl('span', 'bk-frame-cell is-on'));
      row.appendChild(fr);
    }
    if (p.l) {
      const fr = bookEl('div', 'bk-frame is-loose');
      for (let i = 0; i < 10; i++) fr.appendChild(bookEl('span', 'bk-frame-cell' + (i < p.l ? ' is-on' : '')));
      row.appendChild(fr);
    }
    wrap.appendChild(row);
  } else if (p.k === 'g') {
    const g = bookEl('div', 'bk-groups');
    g.appendChild(bkPic(p.l));
    if (p.op) g.appendChild(bookEl('span', 'bk-group-op', p.op));
    g.appendChild(bkPic(p.r));
    wrap.appendChild(g);
  } else if (p.k === 'a') {
    const g = bookEl('div', 'bk-groups');
    g.appendChild(bkPic(p.tot));
    g.appendChild(bookEl('span', 'bk-group-op', '−' + (p.gone || 0)));
    wrap.appendChild(g);
  }
  return wrap;
}
function numExercise(it) {
  const card = bookEl('div', 'bk-num-item');
  if (it.n) card.appendChild(bookEl('span', 'bk-num-n', it.n));
  if (it.p) { const pic = bkPic(it.p); if (pic) card.appendChild(pic); }
  const head = bookEl('div', 'bk-num-ask');
  if (it.g) head.appendChild(bookEl('span', 'bk-num-item-glyph', it.g));
  head.appendChild(bookEl('span', 'bk-num-ask-text', it.ask || ''));
  card.appendChild(head);
  if (it.o && it.o.length) {
    const opts = bookEl('div', 'bk-num-opts');
    it.o.forEach(o => opts.appendChild(bookEl('span', 'bk-num-opt', String(o))));
    card.appendChild(opts);
  }
  if (it.cl && it.cl.length && AudioEngine && AudioEngine.playBankClip && AudioEngine.bankHas && AudioEngine.bankHas('t', it.cl[0])) {
    bookSay(card, it.ask || '', () => AudioEngine.playBankClip('t', it.cl[0]));
  }
  return card;
}
function pagesNumbers() {
  const C = (typeof NUMBERS_BOOK !== 'undefined' && NUMBERS_BOOK && NUMBERS_BOOK.topics) ? NUMBERS_BOOK.topics : null;
  if (!C || !C.length) return false;
  C.slice().sort((a, b2) => a.order - b2.order).forEach(t => {
    const items = t.items || [];
    items.forEach((it, i) => { it.n = bookNum(i + 1); });
    const secTitle = 'الْأَرْقَام ' + bookNum(t.order) + ' — ' + t.title;
    const pages = [];
    let cur = null, firstOfTopic = true;
    const newPage = () => {
      const isFirst = firstOfTopic;
      const body = packBegin(secTitle, isFirst ? (t.goal || '') : '');
      const intro = [];
      if (isFirst) {
        if ((t.explain || []).length) {
          const ex = bookEl('div', 'bk-num-explain');
          t.explain.forEach(line => ex.appendChild(bookEl('p', 'bk-num-explain-line', line)));
          body.appendChild(ex); intro.push(ex);
        }
        if ((t.examples || []).length) {
          const row = bookEl('div', 'bk-num-examples');
          t.examples.forEach(e => row.appendChild(numExample(e)));
          body.appendChild(row); intro.push(row);
        }
      }
      cur = { intro, cards: [], isFirst };
      pages.push(cur);
      firstOfTopic = false;
      return body;
    };
    newPage();
    let i = 0;
    while (i < items.length) {
      if (!cur) newPage();
      const wrap = bookEl('div', 'bk-num-items');
      _packBody.appendChild(wrap);
      let added = 0;
      while (i < items.length) {
        const card = numExercise(items[i]);
        wrap.appendChild(card);
        if (packOverflow()) { wrap.removeChild(card); break; }
        i++; added++;
      }
      if (added === 0) {
        wrap.parentNode && wrap.parentNode.removeChild(wrap);
        if (!cur.cards.length && !cur.intro.length) {
          const solo = bookEl('div', 'bk-num-items');
          solo.appendChild(numExercise(items[i]));
          cur.cards.push(solo);
          i++;
        }
        newPage();
        continue;
      }
      cur.cards.push(wrap);
      if (i < items.length) newPage();
    }
    packEnd();
    pages.forEach(pg => {
      addPage('n' + t.id, secTitle, pg.isFirst ? (t.goal || '') : '', body => {
        pg.intro.forEach(n => body.appendChild(n));
        pg.cards.forEach(n => body.appendChild(n));
      });
    });
  });
  /* مفتاح الإجابة للمعلم — صفحات في آخر الكتاب */
  const keyPages = [];
  C.slice().sort((a, b2) => a.order - b2.order).forEach(t => {
    keyPages.push({ t, rows: (t.items || []).map((it, i) => ({ n: bookNum(i + 1), ans: it.ans || '—' })) });
  });
  const keyTitle = 'مِفْتَاحُ الْإِجَابَةِ لِلْمُعَلِّم';
  const keySub = 'أَرْقَامُ التَّدْرِيبَاتِ كَمَا فِي صَفَحَاتِ التِّلْمِيذ.';
  const kpages = [];
  let kcur = null;
  const kNew = () => { const body = packBegin(keyTitle, keySub); const wrap = bookEl('div', 'bk-key'); body.appendChild(wrap); kcur = { wrap, boxes: [] }; kpages.push(kcur); return body; };
  kNew();
  keyPages.forEach(g => {
    const box = bookEl('div', 'bk-key-topic');
    box.appendChild(bookEl('div', 'bk-key-title', 'الْأَرْقَام ' + bookNum(g.t.order) + ' — ' + g.t.title));
    const grid = bookEl('div', 'bk-key-grid');
    g.rows.forEach(r => {
      const cell = bookEl('span', 'bk-key-cell');
      cell.appendChild(bookEl('span', 'bk-key-n', r.n));
      const a = bookEl('span', 'bk-key-a', r.ans);
      a.setAttribute('dir', 'rtl');
      cell.appendChild(a);
      grid.appendChild(cell);
    });
    box.appendChild(grid);
    kcur.wrap.appendChild(box);
    if (packOverflow() && kcur.boxes.length) { kcur.wrap.removeChild(box); kNew(); kcur.wrap.appendChild(box); }
    kcur.boxes.push(box);
  });
  packEnd();
  kpages.forEach(pg => addPage('answer-key', keyTitle, keySub, body => { body.appendChild(pg.wrap); }));
  return true;
}

let bookMode = 'letters';
function bookBuilders() { return bookMode === 'numbers' ? [pagesNumbers] : [pagesFromContent]; }
const BOOK_PAGE_BUILDERS = [];

function bookPageShell(cls) {
  const page = bookEl('div', 'book-page' + (cls ? ' ' + cls : ''));
  return page;
}
function bookPageHead(page, title, num, showIndexBtn) {
  const head = bookEl('div', 'book-page-head');
  head.appendChild(bookEl('span', 'book-page-sec', title));
  if (showIndexBtn) {
    const b = bookEl('button', 'book-idx-btn', '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M8 5h12M8 12h12M8 19h12"/><circle cx="4" cy="5" r="1.3" fill="currentColor"/><circle cx="4" cy="12" r="1.3" fill="currentColor"/><circle cx="4" cy="19" r="1.3" fill="currentColor"/></svg>');
    b.type = 'button';
    b.setAttribute('aria-label', 'ارجع للفهرس');
    b.addEventListener('click', (e) => {
      e.preventDefault();
      const idx = document.getElementById('book-index');
      if (idx) idx.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    head.appendChild(b);
  }
  page.appendChild(head);
  const foot = bookEl('div', 'book-page-foot');
  foot.appendChild(bookEl('span', 'book-page-num', num));
  page.appendChild(foot);
}

/* مقاس الورقة A4 بالبكسل عند ٩٦dpi */
const BOOK_SHEET_W = 794;
let bookZoom = 1;
function bookFitZoom() {
  const host = document.getElementById('book-body');
  if (!host) return;
  const box = host.parentElement ? host.parentElement.clientWidth : window.innerWidth;
  const w = Math.min(box, window.innerWidth) - 24;
  bookZoom = Math.max(0.28, Math.min(1.6, w / BOOK_SHEET_W));
  host.style.zoom = bookZoom * (window.__bookUserZoom || 1);
}
function bookSetUserZoom(z) {
  window.__bookUserZoom = Math.max(1, Math.min(3, z));
  bookFitZoom();
  try { localStorage.setItem('maghamra_book_zoom', String(window.__bookUserZoom)); } catch (_) {}
}

function renderBook() {
  const host = document.getElementById('book-body');
  if (!host) return;
  host.innerHTML = '';
  BOOK_PAGES.length = 0;
  const builders = bookBuilders();
  builders.forEach(fn => { try { fn(); } catch (err) { console.warn('book pages failed', fn.name, err); } });

  /* الغلاف */
  const cover = bookPageShell('book-cover');
  cover.id = 'book-cover';
  cover.appendChild(bookEl('div', 'book-cover-orn', '<span>❖</span>'));
  cover.appendChild(bookEl('div', 'book-cover-glyph', 'أ ب ت'));
  cover.appendChild(bookEl('h2', 'book-cover-title', 'الْكِتَابُ النَّاطِق'));
  cover.appendChild(bookEl('div', 'book-cover-rule', ''));
  cover.appendChild(bookEl('p', 'book-cover-sub', 'قِرَاءَةٌ وَإِمْلَاءٌ لِلْأَطْفَالِ، بِتَرْتِيبِ نُورِ الْبَيَانِ وَفَتْحِ الرَّحْمَنِ.'));
  cover.appendChild(bookEl('p', 'book-cover-sub2', 'مِنَ الْحَرْفِ إِلَى الْكَلِمَةِ إِلَى الْجُمْلَةِ — بِالْأَمْثِلَةِ وَالتَّدْرِيبَاتِ.'));
  cover.appendChild(bookEl('div', 'book-cover-orn', '<span>❖</span>'));
  host.appendChild(cover);

  /* الفهرس */
  const idx = bookPageShell('book-index');
  idx.id = 'book-index';
  bookPageHead(idx, 'الْفِهْرِس', '', false);
  idx.appendChild(bookEl('h2', 'book-index-title', 'الْفِهْرِس'));
  const list = bookEl('div', 'book-index-list');
  const seen = new Set();
  BOOK_PAGES.forEach((p, i) => {
    if (seen.has(p.secId)) return;
    seen.add(p.secId);
    const b = bookEl('button', 'book-index-item');
    b.type = 'button';
    b.appendChild(bookEl('span', 'book-index-name', p.secTitle));
    b.appendChild(bookEl('span', 'book-index-dots', ''));
    b.dataset.pageId = 'book-page-' + (i + 1);
    b.appendChild(bookEl('span', 'book-index-num', bookNum(i + 1)));
    b.addEventListener('click', (e) => {
      e.preventDefault();
      const t = document.getElementById('book-page-' + (i + 1));
      if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    list.appendChild(b);
  });
  idx.appendChild(list);
  host.appendChild(idx);

  /* الصفحات */
  BOOK_PAGES.forEach((p, i) => {
    const page = bookPageShell();
    page.id = 'book-page-' + (i + 1);
    page.dataset.sec = p.secId;
    bookPageHead(page, p.secTitle, bookNum(i + 1), true);
    if (p.sub) page.appendChild(bookEl('h4', 'book-page-sub', p.sub));
    const body = bookEl('div', 'book-page-body');
    page.appendChild(body);
    try { p.build(body); } catch (err) { console.warn('page failed', p.secId, err); }
    host.appendChild(page);
  });
  /* ترقيم الصفحات الحقيقي: الغلاف والفهرس قبل المحتوى، فالرقم المطبوع لازم يطابق مكان الصفحة في الملف */
  try {
    const all = Array.prototype.slice.call(host.querySelectorAll('.book-page'));
    const pos = {};
    all.forEach((pg, k) => { if (pg.id) pos[pg.id] = k + 1; });
    all.forEach((pg, k) => {
      const numEl = pg.querySelector('.book-page-num');
      if (!numEl) return;
      /* الغلاف من غير رقم، والفهرس بياخد رقمه الحقيقي */
      if (pg.id === 'book-cover') { numEl.textContent = ''; return; }
      numEl.textContent = bookNum(k + 1);
    });
    idx.querySelectorAll('.book-index-item').forEach(b => {
      const n = pos[b.dataset.pageId];
      if (!n) return;
      const numEl = b.querySelector('.book-index-num');
      if (numEl) numEl.textContent = bookNum(n);
    });
  } catch (_) {}
  try { window.__bookUserZoom = Number(localStorage.getItem('maghamra_book_zoom') || 1) || 1; } catch (_) {}
  /* كل الأرقام لاتينية في الكتاب (فهرس، صفحات، عناوين) */
  try { if (typeof latinizeNumbers === 'function') latinizeNumbers(host); } catch (_) {}
  bookFitZoom();
}

/* ---------- ربط الشاشة ---------- */
(function () {
  const nav = document.getElementById('nav-book');
  if (nav) nav.addEventListener('click', () => { try { AudioEngine.play('pop'); } catch (_) {} showScreen('book'); });
  const pr = document.getElementById('book-print');
  if (pr) pr.addEventListener('click', () => { try { AudioEngine.play('pop'); } catch (_) {} setTimeout(() => window.print(), 120); });
  const zin = document.getElementById('book-zoom-in');
  const zout = document.getElementById('book-zoom-out');
  if (zin) zin.addEventListener('click', () => bookSetUserZoom((window.__bookUserZoom || 1) + 0.5));
  if (zout) zout.addEventListener('click', () => bookSetUserZoom((window.__bookUserZoom || 1) - 0.5));
  window.addEventListener('resize', () => bookFitZoom());
  const modes = document.getElementById('book-modes');
  if (modes) {
    modes.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-mode]');
      if (!btn) return;
      bookMode = btn.dataset.mode === 'numbers' ? 'numbers' : 'letters';
      try { const tt = document.getElementById('app-bar-title'); if (tt) tt.textContent = bookMode === 'numbers' ? 'كِتَابُ الْأَرْقَامِ' : 'الْكِتَابُ النَّاطِق'; } catch (_) {}
      modes.querySelectorAll('[data-mode]').forEach(x => x.classList.toggle('is-on', x === btn));
      renderBook();
    });
  }
  const jump = document.getElementById('book-jump');
  if (jump) {
    jump.addEventListener('click', (e) => {
      const b = e.target.closest('[data-sec]');
      if (!b) return;
      const sec = b.dataset.sec;
      const t = sec === 'index' ? document.getElementById('book-index') : document.querySelector('.book-page[data-sec="' + sec + '"]');
      if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
})();
