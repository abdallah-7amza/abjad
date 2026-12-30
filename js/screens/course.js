/* ============================================================
   قسم الكورسات — كورس الإنجليزي (Kevin and Liza)
   الصوت من مسارات en/phoneme|word|sent/*.mp3 — مفيش TTS في المتصفح.
   أي ملف مش موجود: العنصر بيبان ومش بيتشغّل.
   ============================================================ */
'use strict';

const EN_PHONEMES = [
  ['ae', '/æ/'], ['e', '/e/'], ['i', '/ɪ/'], ['ee', '/iː/'], ['a', '/ɑː/'], ['o', '/ɒ/'],
  ['aw', '/ɔː/'], ['u', '/ʊ/'], ['oo', '/uː/'], ['uh', '/ʌ/'], ['er', '/ɜː/'], ['schwa', '/ə/'],
  ['ei', '/eɪ/'], ['ai', '/aɪ/'], ['oi', '/ɔɪ/'], ['au', '/aʊ/'], ['ou', '/əʊ/'], ['ia', '/ɪə/'],
  ['ea', '/eə/'], ['ua', '/ʊə/'], ['p', '/p/'], ['b', '/b/'], ['t', '/t/'], ['d', '/d/'],
  ['k', '/k/'], ['g', '/g/'], ['ch', '/tʃ/'], ['j', '/dʒ/'], ['f', '/f/'], ['v', '/v/'],
  ['th', '/θ/'], ['dh', '/ð/'], ['s', '/s/'], ['z', '/z/'], ['sh', '/ʃ/'], ['zh', '/ʒ/'],
  ['h', '/h/'], ['m', '/m/'], ['n', '/n/'], ['ng', '/ŋ/'], ['l', '/l/'], ['r', '/r/'],
  ['w', '/w/'], ['y', '/j/']
];

const SVG_PLAY = '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#2E221B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="#2E221B" stroke="none"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
const SVG_MIC = '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#2E221B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 17.5V21M9 21h6"/></svg>';
const SVG_REPEAT = '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#2E221B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.6 12a8.4 8.4 0 0 1 14.3-6"/><path d="M18.6 2.3v4.2h-4.2"/><path d="M20.4 12a8.4 8.4 0 0 1-14.3 6"/><path d="M5.4 21.7v-4.2h4.2"/></svg>';
const SVG_NEXT = '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#FFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15"/><path d="M13 6l6 6-6 6"/></svg>';

const PH_ALIAS = { j: 'dj', dh: 'th-dh' };
/* هل الإيموجي ده بيتعرض على الجهاز؟ لو لأ نرسم حرف بدل المربع الفاضي */
let _emojiCtx = null;
function emojiRenders(em) {
  if (!em) return false;
  try {
    if (!_emojiCtx) _emojiCtx = document.createElement('canvas').getContext('2d');
    const ctx = _emojiCtx;
    ctx.font = "32px 'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif";
    const w = ctx.measureText(em).width;
    const tofu = ctx.measureText('\uFFFF').width;
    return w > 0 && Math.abs(w - tofu) > 0.6;
  } catch (_) { return true; }
}
function lessonPicContent(em, word) {
  if (em && emojiRenders(em)) return em;
  const w = String(word || '').trim();
  return w ? w.charAt(0).toUpperCase() : '★';
}
const courseState = { lessonId: null, step: 0, drills: 0, courseId: null };
const enCache = new Map();
let enAudioEl = null;

function courseProgress() {
  try { return JSON.parse(localStorage.getItem('maghamra_course_progress') || '{}'); } catch (_) { return {}; }
}
function courseSaveProgress(p) { try { localStorage.setItem('maghamra_course_progress', JSON.stringify(p)); } catch (_) {} }
function courseList() {
  const out = [];
  try { if (typeof ENGLISH_COURSE !== 'undefined' && ENGLISH_COURSE) out.push(ENGLISH_COURSE); } catch (_) {}
  try { if (typeof ENGLISH_COURSE2 !== 'undefined' && ENGLISH_COURSE2) out.push(ENGLISH_COURSE2); } catch (_) {}
  try { if (typeof ENGLISH_COURSE3 !== 'undefined' && ENGLISH_COURSE3) out.push(ENGLISH_COURSE3); } catch (_) {}
  try { if (typeof ENGLISH_COURSE4 !== 'undefined' && ENGLISH_COURSE4) out.push(ENGLISH_COURSE4); } catch (_) {}
  try { if (typeof ENGLISH_COURSE5 !== 'undefined' && ENGLISH_COURSE5) out.push(ENGLISH_COURSE5); } catch (_) {}
  try { if (typeof ENGLISH_COURSE6 !== 'undefined' && ENGLISH_COURSE6) out.push(ENGLISH_COURSE6); } catch (_) {}
  try { if (typeof ENGLISH_COURSE7 !== 'undefined' && ENGLISH_COURSE7) out.push(ENGLISH_COURSE7); } catch (_) {}
  return out;
}
function activeCourse() {
  const list = courseList();
  if (!list.length) return null;
  const want = courseState.courseId || (list[0] && list[0].id);
  return list.find(c => c.id === want) || list[0];
}
function courseLessons() {
  const c = activeCourse();
  return (c && c.lessons) || [];
}
function courseLesson(id) {
  for (const c of courseList()) {
    const l = (c.lessons || []).find(x => x.id === id);
    if (l) return l;
  }
  return null;
}

function enPathOf(key) {
  if (!key) return '';
  /* قاعدة الصوت: الأبوستروف بيتشال من اسم الملف — can't → cant.mp3 */
  if (key.indexOf('/') !== -1) return key.replace(/['\u2019]/g, '');
  const clean = key.replace(/['\u2019]/g, '');
  if (key.indexOf('ph.') === 0) return 'en/phoneme/' + clean.slice(3) + '.mp3';
  if (key.indexOf('w.') === 0) return 'en/word/' + clean.slice(2) + '.mp3';
  if (key.indexOf('s.') === 0) return 'en/sent/' + clean.slice(2) + '.mp3';
  return 'en/' + clean + '.mp3';
}
function enAvailable(path) {
  if (!path) return Promise.resolve(false);
  if (enCache.has(path)) return Promise.resolve(enCache.get(path));
  return fetch(path, { method: 'HEAD' }).then(r => {
    const ok = !!(r && (r.ok || r.status === 206));
    enCache.set(path, ok);
    return ok;
  }).catch(() => { enCache.set(path, false); return false; });
}
function enPlay(path, onDone) {
  if (!path) { if (onDone) setTimeout(onDone, 60); return; }
  enAvailable(path).then(ok => {
    if (!ok) { if (onDone) setTimeout(onDone, 60); return; }
    try {
      if (enAudioEl) { enAudioEl.pause(); enAudioEl = null; }
      enAudioEl = new Audio(path);
      enAudioEl.onended = () => { enAudioEl = null; if (onDone) onDone(); };
      enAudioEl.onerror = () => { enCache.set(path, false); enAudioEl = null; if (onDone) onDone(); };
      enAudioEl.play().catch(() => { if (onDone) onDone(); });
    } catch (_) { if (onDone) onDone(); }
  });
}

/* النسخة الواضحة: نفس المسار + حرف c قبل .mp3 — en/sent/en4-l05-s1.mp3 → en/sent/en4-l05-s1c.mp3 */
function enClearOf(path) { return path ? String(path).replace(/\.mp3$/i, 'c.mp3') : ''; }
function enPlaySeq(paths, onDone) {
  const q = (paths || []).filter(Boolean);
  if (!q.length) { if (onDone) setTimeout(onDone, 60); return; }
  let i = 0;
  const step = () => {
    if (i >= q.length) { if (onDone) onDone(); return; }
    enPlay(q[i++], () => setTimeout(step, 260));
  };
  step();
}

function renderCourses() {
  const host = document.getElementById('courses-body');
  if (!host) return;
  host.innerHTML = '';
  const course = activeCourse();
  if (!course) return;
  const prog = courseProgress();
  const all = courseList();
  if (all.length > 1) {
    const tabs = document.createElement('div');
    tabs.className = 'course-tabs';
    all.forEach(c => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'course-tab' + (c.id === course.id ? ' is-on' : '');
      b.textContent = c.title;
      b.addEventListener('click', () => {
        if (c.id === course.id) return;
        courseState.courseId = c.id;
        try { AudioEngine.play('pop'); } catch (_) {}
        renderCourses();
      });
      tabs.appendChild(b);
    });
    host.appendChild(tabs);
    /* التاب النشط يتشاف: الشريط بيتزحلق لحد ما الكورس المفتوح يبان في النص */
    const onTab = tabs.querySelector('.course-tab.is-on');
    if (onTab) { try { onTab.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (_) {} }
  }
  const done = Object.keys(prog).filter(k => prog[k] && prog[k].stars > 0).length;

  const head = document.createElement('div');
  head.className = 'course-head';
  head.innerHTML = '<h2 class="course-title">' + course.title + (course.level ? ' <span class="course-card-lvl">' + course.level + '</span>' : '') + '</h2><p class="course-sub">' + (course.subtitle || '') +
    ' — ' + arNum(done) + ' / ' + arNum(course.lessons.length) + ' دُرُوس</p>';
  host.appendChild(head);
  if (course.attribution) {
    const at = document.createElement('p');
    at.className = 'course-attr';
    at.textContent = course.attribution;
    host.appendChild(at);
  }

  const list = document.createElement('div');
  list.className = 'course-list';
  course.lessons.forEach(l => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'course-card';
    const st = (prog[l.id] && prog[l.id].stars) || 0;
    card.innerHTML = '<span class="course-card-num">' + arNum(l.order) + '</span>' +
      (l.level ? '<span class="course-card-lvl">' + l.level + '</span>' : '') +
      '<span class="course-card-main"><span class="course-card-title">' + (l.title_ar || l.id) + '</span>' +
      '<span class="course-card-goal">' + (l.goal_ar || '') + '</span></span>' +
      '<span class="course-card-stars">' + (st ? '⭐'.repeat(Math.min(5, st)) : '') + '</span>';
    card.addEventListener('click', () => { try { AudioEngine.play('pop'); } catch (_) {} openLesson(l.id); });
    list.appendChild(card);
  });
  host.appendChild(list);
  try { if (typeof latinizeNumbers === 'function') latinizeNumbers(host); } catch (_) {}
}

function openLesson(id) {
  courseState.lessonId = id;
  courseState.step = 0;
  courseState.drills = 0;
  showScreen('lesson');
}

/* عدّاد التدريبات: الحالي ثم الكلي، باتجاه LTR معزول عشان الأرقام متتقلبش */
function drillCountHTML(done) {
  const cur = Math.min(3, done || 0);
  return '<bdi class="lesson-count-num" dir="ltr">' + cur + ' / 3</bdi>' + (cur >= 3 ? ' <span class="lesson-count-ok">✓</span>' : '');
}

function lessonSteps(l) {
  const steps = [];
  /* حقل situations: مثال إنجليزي + سطر عربي بيقول مين بيقولها ولمين وفين */
  const sitOf = {};
  (l.situations || []).forEach(s => { if (s && s.word) sitOf[String(s.word).toLowerCase()] = s; });
  (l.key_words || []).forEach(w => steps.push({ kind: 'word', word: w, sit: sitOf[String(w.word || '').toLowerCase()] || null }));
  const wordKeys = new Set((l.key_words || []).map(w => String(w.word || '').toLowerCase()));
  (l.situations || []).forEach(s => {
    if (s && s.word && !wordKeys.has(String(s.word).toLowerCase())) steps.push({ kind: 'sit', sit: s });
  });
  (l.minimal_pairs || []).forEach(p => steps.push({ kind: 'pair', pair: p }));
  const sents = l.sentences || [];
  const prof = sents.filter(s => s.kind === 'profile');
  sents.filter(s => s.kind !== 'profile').forEach(s => steps.push({ kind: 'sent', sent: s }));
  /* جمل البروفايل (p1…p5) تتقرا بالترتيب وتتعرض كفقرة واحدة */
  if (prof.length) steps.push({ kind: 'profile', items: prof });
  /* سؤال بصورتين: question.choices — كل اختيار بيشغّل تسجيل الكلمة بتاعه */
  if (l.question && (l.question.choices || []).length) steps.push({ kind: 'choice', q: l.question });
  else if (l.question && l.answer) steps.push({ kind: 'qa', q: l.question, a: l.answer });
  return steps;
}

function renderLesson() {
  const host = document.getElementById('lesson-body');
  if (!host) return;
  const l = courseLesson(courseState.lessonId);
  host.innerHTML = '';
  if (!l) return;
  recReset();
  const steps = lessonSteps(l);
  const step = steps[Math.min(courseState.step, steps.length - 1)] || null;

  const dots = document.createElement('div');
  dots.className = 'lesson-dots';
  const total = Math.max(1, steps.length);
  const filled = Math.round(((courseState.step + 1) / total) * 5);
  for (let i = 0; i < 5; i++) {
    const d = document.createElement('span');
    d.className = 'lesson-dot' + (i < filled ? ' is-on' : '');
    dots.appendChild(d);
  }
  host.appendChild(dots);

  const board = document.createElement('div');
  board.className = 'lesson-board';
  const pic = document.createElement('div');
  pic.className = 'lesson-pic';
  const line = document.createElement('div');
  line.className = 'lesson-line';
  let audioPath = '';
  let clearPath = '';
  let sitHTML = '';
  let seq = [];
  if (l.phenomenon && step && (step.kind === 'sent' || step.kind === 'profile' || step.kind === 'qa')) {
    const ph = document.createElement('div');
    ph.className = 'lesson-phenom';
    ph.textContent = l.phenomenon;
    board.appendChild(ph);
  }
  if (step && step.kind === 'word') {
    pic.textContent = step.word.emoji || String(step.word.word || '?').charAt(0).toUpperCase();
    pic.classList.toggle('is-letter', !step.word.emoji);
    line.innerHTML = '<span class="lesson-target">' + step.word.word + '</span>';
    audioPath = enPathOf(step.word.audio);
    if (step.word.slowAudio) clearPath = enPathOf(step.word.slowAudio);
    if (step.sit) sitHTML = '<div class="lesson-ex">' + (step.sit.example_en || '') + '</div><div class="lesson-sit">' + (step.sit.situation_ar || '') + '</div>';
  } else if (step && step.kind === 'pair') {
    pic.textContent = '👂';
    line.innerHTML = '<span class="lesson-pair-cell"><span class="lesson-target">' + step.pair.a + '</span>' +
      (step.pair.a_ar ? '<span class="lesson-pair-ar">' + step.pair.a_ar + '</span>' : '') + '</span>' +
      '<span class="lesson-pair-sep">·</span>' +
      '<span class="lesson-pair-cell"><span class="lesson-target">' + step.pair.b + '</span>' +
      (step.pair.b_ar ? '<span class="lesson-pair-ar">' + step.pair.b_ar + '</span>' : '') + '</span>';
    audioPath = enPathOf(step.pair.audio_a);
  } else if (step && step.kind === 'sent') {
    pic.innerHTML = SVG_PLAY;
    pic.classList.add('is-ico');
    line.innerHTML = step.sent.en.replace(/[A-Za-z']+/g, m => '<span class="lesson-word">' + m + '</span>');
    audioPath = enPathOf(step.sent.audio);
    clearPath = step.sent.audio_clear ? enPathOf(step.sent.audio_clear) : enClearOf(audioPath);
    seq = [audioPath];
  } else if (step && step.kind === 'profile') {
    pic.textContent = '👤';
    line.innerHTML = step.items.map(it => it.en.replace(/[A-Za-z']+/g, m => '<span class="lesson-word">' + m + '</span>')).join(' ');
    audioPath = enPathOf(step.items[0].audio);
    clearPath = step.items[0].audio_clear ? enPathOf(step.items[0].audio_clear) : enClearOf(audioPath);
    seq = step.items.map(it => enPathOf(it.audio));
  } else if (step && step.kind === 'sit') {
    pic.textContent = '🗣️';
    line.innerHTML = '<span class="lesson-target">' + step.sit.word + '</span>';
    audioPath = enPathOf(step.sit.audio);
    sitHTML = '<div class="lesson-ex">' + (step.sit.example_en || '') + '</div><div class="lesson-sit">' + (step.sit.situation_ar || '') + '</div>';
  } else if (step && step.kind === 'choice') {
    pic.textContent = '\uD83D\uDC42';
    line.innerHTML = '<span class="lesson-target">' + bidiText(step.q.ar || step.q.en || '') + '</span>';
  } else if (step && step.kind === 'qa') {
    pic.textContent = '❓';
    line.innerHTML = step.q.en.replace(/[A-Za-z']+/g, m => '<span class="lesson-word">' + m + '</span>');
    audioPath = enPathOf(step.q.audio);
    clearPath = step.q.audio_clear ? enPathOf(step.q.audio_clear) : enClearOf(audioPath);
    seq = [audioPath];
  }
  board.appendChild(pic);
  board.appendChild(line);
  if (sitHTML) { const sw = document.createElement('div'); sw.className = 'lesson-sit-wrap'; sw.innerHTML = sitHTML; board.appendChild(sw); }
  /* سطر المشهد: مين وفين وبيعمل إيه — فوق العناصر */
  if (l.scene) {
    const sc = document.createElement('div');
    sc.className = 'lesson-scene';
    const ico = document.createElement('span');
    ico.className = 'lesson-scene-ico';
    ico.textContent = '\uD83C\uDFAC';
    const txt = document.createElement('span');
    txt.innerHTML = bidiText(l.scene);
    sc.appendChild(ico); sc.appendChild(txt);
    host.appendChild(sc);
  }
  host.appendChild(board);

  if (step && step.kind === 'choice') {
    const promptAudio = step.q.prompt_audio || ((step.q.choices || []).filter(c => c.correct)[0] || {}).audio || '';
    const rep = document.createElement('button');
    rep.type = 'button'; rep.className = 'lesson-choice-replay';
    rep.innerHTML = SVG_PLAY + '<span class="lesson-btn-lbl">اسمع تاني</span>';
    rep.setAttribute('aria-label', 'اسمع الكلمة تاني');
    rep.addEventListener('click', () => { enPlay(enPathOf(promptAudio)); courseBump(l); });
    host.appendChild(rep);
    if (promptAudio) setTimeout(() => enPlay(enPathOf(promptAudio)), 260);
    const box = document.createElement('div');
    box.className = 'lesson-choices';
    (step.q.choices || []).forEach(ch => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'lesson-choice';
      const em = document.createElement('span');
      em.className = 'lesson-choice-emoji';
      em.textContent = ch.emoji || '';
      const wd = document.createElement('span');
      wd.className = 'lesson-choice-word';
      wd.textContent = ch.word || '';
      b.appendChild(em); b.appendChild(wd);
      b.addEventListener('click', () => {
        enPlay(enPathOf(ch.audio));
        courseBump(l);
        b.classList.remove('is-wrong');
        b.classList.add(ch.correct ? 'is-right' : 'is-wrong');
      });
      box.appendChild(b);
    });
    host.appendChild(box);
  }

  const bar = document.createElement('div');
  bar.className = 'lesson-buttons';
  const mk = (svg, cls, label, fn) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'lesson-btn ' + cls; b.innerHTML = svg;
    b.setAttribute('aria-label', label);
    b.addEventListener('click', fn);
    return b;
  };
  /* الزر الأساسي بيشغّل الطبيعي؛ ولو ملف «واضح» موجود فعلاً بيبقى زرّين */
  let useClear = false;
  const playBtn = mk(SVG_PLAY, 'is-play', 'اسمع', () => {
    if (seq.length > 1) enPlaySeq(seq);
    else enPlay(useClear ? clearPath : audioPath);
    courseBump(l);
  });
  let natBtn = null;
  const repBtn = mk(SVG_REPEAT, 'is-rep', 'كرر التسجيل', () => { enPlay(audioPath, () => setTimeout(() => enPlay(audioPath), 2000)); });
  const nextBtn = mk(SVG_NEXT, 'is-next', 'التالي', () => {
    courseState.step = Math.min(courseState.step + 1, steps.length - 1);
    try { AudioEngine.play('pop'); } catch (_) {}
    renderLesson();
  });
  bar.appendChild(playBtn); bar.appendChild(repBtn); bar.appendChild(nextBtn);
  if (step && step.kind === 'choice') { playBtn.style.display = 'none'; repBtn.style.display = 'none'; }
  host.appendChild(bar);

  const noStrip = !!(activeCourse() && activeCourse().hideSoundStrip);
  if (!noStrip) {
  const stripHead = document.createElement('div');
  stripHead.className = 'lesson-strip-head';
  stripHead.innerHTML = '<span>الْأَصْوَات ٤٤</span><span class="lesson-count">التَّدْرِيبَات ' + drillCountHTML(courseState.drills) + '</span>';
  host.appendChild(stripHead);
  const strip = document.createElement('div');
  strip.className = 'lesson-strip';
  const lessonPh = (l.phoneme || '').replace(/\//g, '');
  EN_PHONEMES.forEach(([key, ipa]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ph-chip' + (lessonPh && ipa === '/' + lessonPh + '/' ? ' is-lesson' : '');
    b.textContent = ipa;
    /* أسماء ملفات البنك لنفس الصوت: /dʒ/ = dj و /ð/ = th-dh */
    const path = 'en/phoneme/' + (PH_ALIAS[key] || key) + '.mp3';
    enAvailable(path).then(ok => { if (!ok) b.classList.add('no-audio'); });
    b.addEventListener('click', () => { enPlay(path); courseBump(l); });
    strip.appendChild(b);
  });
  host.appendChild(strip);
  }


  /* خريطة الدرس: كل عناصره تحت، والضغط على عنصر ينقلك له */
  const map = document.createElement('div');
  map.className = 'lesson-map';
  const mkGroup = (title, chips) => {
    if (!chips.length) return;
    const g = document.createElement('div');
    g.className = 'lesson-map-group';
    g.appendChild(Object.assign(document.createElement('div'), { className: 'lesson-map-h', textContent: title }));
    const row = document.createElement('div');
    row.className = 'lesson-map-row';
    chips.forEach(c => row.appendChild(c));
    g.appendChild(row);
    map.appendChild(g);
  };
  const jump = (kind, ref) => {
    const idx = steps.findIndex(st => st.kind === kind && st[Object.keys(st).find(k => k !== 'kind')] === ref);
    if (idx >= 0) { courseState.step = idx; try { AudioEngine.play('pop'); } catch (_) {} renderLesson(); }
  };
  mkGroup('الْكَلِمَات', (l.key_words || []).map(w => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'lesson-chip';
    b.innerHTML = '<span class="lesson-chip-emoji">' + (w.emoji || '') + '</span><span>' + w.word + '</span>';
    b.addEventListener('click', () => jump('word', w));
    return b;
  }));
  mkGroup('أَزْوَاجٌ مُتَقَارِبَة', (l.minimal_pairs || []).map(p2 => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'lesson-chip';
    b.innerHTML = p2.a + (p2.a_ar ? ' <span class="lesson-pair-ar-in">' + p2.a_ar + '</span>' : '') +
      ' · ' + p2.b + (p2.b_ar ? ' <span class="lesson-pair-ar-in">' + p2.b_ar + '</span>' : '');
    b.addEventListener('click', () => jump('pair', p2));
    return b;
  }));
  if ((l.situations || []).length) {
    mkGroup('الْمَوَاقِف', (l.situations || []).map((sit, si) => {
      const sb = document.createElement('button');
      sb.type = 'button'; sb.className = 'lesson-chip lesson-chip-sent';
      /* رقم الترتيب جوه الشيبه: الطفل يشوف 1 → 2 → 3 مهما كان اتجاه السطر */
      const num = document.createElement('span');
      num.className = 'lesson-chip-num';
      num.textContent = String(si + 1);
      const txt = document.createElement('span');
      txt.textContent = sit.example_en || sit.word || '';
      sb.appendChild(num); sb.appendChild(txt);
      sb.addEventListener('click', () => {
        const idx = steps.findIndex(st => st.sit === sit);
        if (idx >= 0) { courseState.step = idx; try { AudioEngine.play('pop'); } catch (_) {} renderLesson(); }
      });
      return sb;
    }));
  }
  const profChip = (l.sentences || []).filter(sn => sn.kind === 'profile');
  if (profChip.length) {
    const pb = document.createElement('button');
    pb.type = 'button'; pb.className = 'lesson-chip lesson-chip-sent';
    pb.textContent = 'الفقرة كاملة (' + arNum(profChip.length) + ')';
    pb.addEventListener('click', () => { const idx = steps.findIndex(st => st.kind === 'profile'); if (idx >= 0) { courseState.step = idx; try { AudioEngine.play('pop'); } catch (_) {} renderLesson(); } });
    mkGroup('الْفِقْرَة', [pb]);
  }
  mkGroup('الْجُمَل', (l.sentences || []).filter(sn => sn.kind !== 'profile').map(sn => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'lesson-chip lesson-chip-sent';
    b.textContent = sn.en;
    b.addEventListener('click', () => jump('sent', sn));
    return b;
  }));
  host.appendChild(map);
  if (l.task_ar) host.appendChild(taskBlock(l));

  enAvailable(audioPath).then(ok => {
    if (!ok) { playBtn.classList.add('no-audio'); repBtn.classList.add('no-audio'); }
  });
  /* النسخة الواضحة: لو الملف موجود نضيف الزر التاني ونحوّل الأول لـ«واضحة» */
  try { if (typeof latinizeNumbers === 'function') latinizeNumbers(host); } catch (_) {}
  if (clearPath) enAvailable(clearPath).then(ok => {
    if (!ok || !playBtn.parentNode) return;
    useClear = true;
    playBtn.innerHTML = SVG_PLAY + '<span class="lesson-btn-lbl">واضحة</span>';
    playBtn.setAttribute('aria-label', 'اسمعها واضحة');
    natBtn = document.createElement('button');
    natBtn.type = 'button';
    natBtn.className = 'lesson-btn is-play is-natural';
    natBtn.innerHTML = SVG_PLAY + '<span class="lesson-btn-lbl">طبيعية</span>';
    natBtn.setAttribute('aria-label', 'اسمعها طبيعية');
    natBtn.addEventListener('click', () => { if (seq.length > 1) enPlaySeq(seq); else enPlay(audioPath); courseBump(l); });
    playBtn.parentNode.insertBefore(natBtn, playBtn.nextSibling);
  });
}

/* ============================================================
   تسجيل صوت الطالب — محلي بالكامل.
   مفيش رفع لأي سيرفر: الـBlob بيتخزن في الذاكرة بس،
   والرابط بيتشال أول ما الطالب يمسح أو يغيّر الدرس.
   ============================================================ */
const recState = { state: 'idle', mr: null, stream: null, chunks: [], url: null, timer: null, secs: 0 };

function recSupported() {
  return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
}

function recReset() {
  if (recState.timer) { clearInterval(recState.timer); recState.timer = null; }
  if (recState.mr) { try { if (recState.mr.state !== 'inactive') recState.mr.stop(); } catch (_) {} recState.mr = null; }
  if (recState.stream) { try { recState.stream.getTracks().forEach(t => t.stop()); } catch (_) {} recState.stream = null; }
  if (recState.url) { try { URL.revokeObjectURL(recState.url); } catch (_) {} recState.url = null; }
  recState.chunks = []; recState.secs = 0; recState.state = 'idle';
}

function recMime() {
  const cands = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
  for (let i = 0; i < cands.length; i++) {
    try { if (MediaRecorder.isTypeSupported(cands[i])) return cands[i]; } catch (_) {}
  }
  return '';
}

/* عزل الكلمات اللاتينية جوه سطر عربي: من غير <bdi> الأقواس والشرطات بتتقلب */
function bidiText(str) {
  const esc = String(str == null ? '' : str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return esc.replace(/(\/[A-Za-z\u0250-\u02FF'\u2019:\-]+\/)|([A-Za-z][A-Za-z'\u2019\-]*(?:[ \/]+[A-Za-z][A-Za-z'\u2019\-]*)*)/g,
    m => '<bdi>' + m + '</bdi>');
}

/* بلوك «المخرج» آخر الدرس + أزرار التسجيل */
function taskBlock(l) {
  const box = document.createElement('div');
  box.className = 'lesson-task';
  const h = document.createElement('div');
  h.className = 'lesson-task-h';
  h.textContent = '\uD83C\uDFAF الْمَخْرَج';
  const t = document.createElement('p');
  t.className = 'lesson-task-t';
  t.innerHTML = bidiText(l.task_ar);
  box.appendChild(h); box.appendChild(t);

  const row = document.createElement('div');
  row.className = 'lesson-rec';

  const mic = document.createElement('button');
  mic.type = 'button'; mic.className = 'rec-btn rec-mic';
  const micLbl = document.createElement('span');
  micLbl.className = 'rec-lbl'; micLbl.textContent = 'سجّل';
  mic.innerHTML = SVG_MIC;
  mic.appendChild(micLbl);

  const clock = document.createElement('span');
  clock.className = 'rec-clock'; clock.setAttribute('dir', 'ltr');

  const play = document.createElement('button');
  play.type = 'button'; play.className = 'rec-btn rec-play';
  play.innerHTML = SVG_PLAY;
  const playLbl = document.createElement('span');
  playLbl.className = 'rec-lbl'; playLbl.textContent = 'اسمع نفسك';
  play.appendChild(playLbl);

  const del = document.createElement('button');
  del.type = 'button'; del.className = 'rec-btn rec-del';
  const delLbl = document.createElement('span');
  delLbl.className = 'rec-lbl'; delLbl.textContent = 'امسح';
  del.appendChild(delLbl);

  const note = document.createElement('p');
  note.className = 'rec-note';

  const supported = recSupported();
  const baseNote = 'التسجيل على جهازك بس — مش بيترفع لأي مكان.';
  if (supported) note.textContent = baseNote;
  else { note.textContent = 'المتصفح ده مش بيسجل صوت. جرّب Chrome أو Safari.'; mic.disabled = true; mic.classList.add('is-off'); }

  function paint() {
    if (recState.state === 'recording') {
      mic.classList.add('is-rec'); micLbl.textContent = 'وقّف';
      clock.hidden = false; clock.textContent = recState.secs + ' ث';
      play.hidden = true; del.hidden = true;
    } else if (recState.state === 'ready') {
      mic.classList.remove('is-rec'); micLbl.textContent = 'سجّل تاني';
      clock.hidden = true;
      play.hidden = false; del.hidden = false;
    } else {
      mic.classList.remove('is-rec'); micLbl.textContent = 'سجّل';
      clock.hidden = true;
      play.hidden = true; del.hidden = true;
    }
  }

  function stopRec() {
    if (recState.timer) { clearInterval(recState.timer); recState.timer = null; }
    if (recState.mr && recState.mr.state !== 'inactive') {
      try { recState.mr.stop(); } catch (_) { recState.state = 'idle'; paint(); }
    }
  }

  mic.addEventListener('click', () => {
    try { AudioEngine.play('pop'); } catch (_) {}
    if (!supported) return;
    if (recState.state === 'recording') { stopRec(); return; }
    recReset();
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } })
      .then(stream => {
        recState.stream = stream;
        const mime = recMime();
        let mr;
        try {
          mr = mime ? new MediaRecorder(stream, { mimeType: mime, audioBitsPerSecond: 64000 }) : new MediaRecorder(stream);
        } catch (e) {
          mr = new MediaRecorder(stream);
        }
        recState.mr = mr; recState.chunks = [];
        mr.ondataavailable = e => { if (e.data && e.data.size) recState.chunks.push(e.data); };
        mr.onstop = () => {
          const type = (recState.chunks[0] && recState.chunks[0].type) || 'audio/webm';
          const blob = new Blob(recState.chunks, { type: type });
          if (recState.url) { try { URL.revokeObjectURL(recState.url); } catch (_) {} }
          recState.url = blob.size ? URL.createObjectURL(blob) : null;
          if (recState.stream) { try { recState.stream.getTracks().forEach(tk => tk.stop()); } catch (_) {} recState.stream = null; }
          recState.state = recState.url ? 'ready' : 'idle';
          if (box.isConnected) paint();
        };
        mr.start();
        recState.state = 'recording'; recState.secs = 0;
        recState.timer = setInterval(() => {
          recState.secs += 1;
          if (box.isConnected) clock.textContent = recState.secs + ' ث';
        }, 1000);
        paint();
      })
      .catch(err => {
        recState.state = 'idle'; paint();
        note.textContent = (err && (err.name === 'NotAllowedError' || err.name === 'SecurityError'))
          ? 'المتصفح رافض المايك. افتح إعدادات الموقع في المتصفح واسمح بالميكروفون.'
          : 'مش عارف أفتح المايك. اتأكد إن الجهاز فيه مايك وإن المتصفح سامح.';
      });
  });

  play.addEventListener('click', () => {
    if (!recState.url) return;
    try { new Audio(recState.url).play().catch(() => {}); } catch (_) {}
  });

  del.addEventListener('click', () => {
    recReset();
    note.textContent = supported ? baseNote : note.textContent;
    paint();
  });

  row.appendChild(mic); row.appendChild(clock); row.appendChild(play); row.appendChild(del);
  box.appendChild(row); box.appendChild(note);
  paint();
  return box;
}

function courseBump(l) {
  courseState.drills += 1;
  const p = courseProgress();
  const rec = p[l.id] || { stars: 0, drills: 0 };
  rec.drills = courseState.drills;
  if (rec.drills >= 3 && !rec.stars) rec.stars = 1;
  p[l.id] = rec;
  courseSaveProgress(p);
  document.querySelectorAll('.lesson-count').forEach(c => {
    c.innerHTML = 'التَّدْرِيبَات ' + drillCountHTML(rec.drills);
  });
}

(function () {
  const nav = document.getElementById('nav-courses');
  if (nav) nav.addEventListener('click', () => { try { AudioEngine.play('pop'); } catch (_) {} showScreen('courses'); });
})();
