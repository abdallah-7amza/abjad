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

const courseState = { lessonId: null, step: 0, drills: 0 };
const enCache = new Map();
let enAudioEl = null;

function courseProgress() {
  try { return JSON.parse(localStorage.getItem('maghamra_course_progress') || '{}'); } catch (_) { return {}; }
}
function courseSaveProgress(p) { try { localStorage.setItem('maghamra_course_progress', JSON.stringify(p)); } catch (_) {} }
function courseLessons() {
  try { return (typeof ENGLISH_COURSE !== 'undefined' && ENGLISH_COURSE && ENGLISH_COURSE.lessons) || []; } catch (_) { return []; }
}
function courseLesson(id) { return courseLessons().find(l => l.id === id) || null; }

function enPathOf(key) {
  if (!key) return '';
  if (key.indexOf('/') !== -1) return key;
  if (key.indexOf('ph.') === 0) return 'en/phoneme/' + key.slice(3) + '.mp3';
  if (key.indexOf('w.') === 0) return 'en/word/' + key.slice(2) + '.mp3';
  if (key.indexOf('s.') === 0) return 'en/sent/' + key.slice(2) + '.mp3';
  return 'en/' + key + '.mp3';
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

function renderCourses() {
  const host = document.getElementById('courses-body');
  if (!host) return;
  host.innerHTML = '';
  const course = (typeof ENGLISH_COURSE !== 'undefined') ? ENGLISH_COURSE : null;
  if (!course) return;
  const prog = courseProgress();
  const done = Object.keys(prog).filter(k => prog[k] && prog[k].stars > 0).length;

  const head = document.createElement('div');
  head.className = 'course-head';
  head.innerHTML = '<h2 class="course-title">' + course.title + '</h2><p class="course-sub">' + (course.subtitle || '') +
    ' — ' + arNum(done) + ' / ' + arNum(course.lessons.length) + ' دُرُوس</p>';
  host.appendChild(head);

  const list = document.createElement('div');
  list.className = 'course-list';
  course.lessons.forEach(l => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'course-card';
    const st = (prog[l.id] && prog[l.id].stars) || 0;
    card.innerHTML = '<span class="course-card-num">' + arNum(l.order) + '</span>' +
      '<span class="course-card-main"><span class="course-card-title">' + (l.title_ar || l.id) + '</span>' +
      '<span class="course-card-goal">' + (l.goal_ar || '') + '</span></span>' +
      '<span class="course-card-stars">' + (st ? '⭐'.repeat(Math.min(5, st)) : '') + '</span>';
    card.addEventListener('click', () => { try { AudioEngine.play('pop'); } catch (_) {} openLesson(l.id); });
    list.appendChild(card);
  });
  host.appendChild(list);
}

function openLesson(id) {
  courseState.lessonId = id;
  courseState.step = 0;
  courseState.drills = 0;
  showScreen('lesson');
}

function lessonSteps(l) {
  const steps = [];
  (l.key_words || []).forEach(w => steps.push({ kind: 'word', word: w }));
  (l.minimal_pairs || []).forEach(p => steps.push({ kind: 'pair', pair: p }));
  (l.sentences || []).forEach(s => steps.push({ kind: 'sent', sent: s }));
  if (l.question && l.answer) steps.push({ kind: 'qa', q: l.question, a: l.answer });
  return steps;
}

function renderLesson() {
  const host = document.getElementById('lesson-body');
  if (!host) return;
  const l = courseLesson(courseState.lessonId);
  host.innerHTML = '';
  if (!l) return;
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
  if (step && step.kind === 'word') {
    pic.textContent = step.word.emoji || '🔤';
    line.innerHTML = '<span class="lesson-target">' + step.word.word + '</span>';
    audioPath = enPathOf(step.word.audio);
  } else if (step && step.kind === 'pair') {
    pic.textContent = '👂';
    line.innerHTML = '<span class="lesson-target">' + step.pair.a + '</span> · <span class="lesson-target">' + step.pair.b + '</span>';
    audioPath = enPathOf(step.pair.audio_a);
  } else if (step && step.kind === 'sent') {
    pic.textContent = '💬';
    line.innerHTML = step.sent.en.replace(/[A-Za-z']+/g, m => '<span class="lesson-word">' + m + '</span>');
    audioPath = enPathOf(step.sent.audio);
  } else if (step && step.kind === 'qa') {
    pic.textContent = '❓';
    line.innerHTML = step.q.en.replace(/[A-Za-z']+/g, m => '<span class="lesson-word">' + m + '</span>');
    audioPath = enPathOf(step.q.audio);
  }
  board.appendChild(pic);
  board.appendChild(line);
  host.appendChild(board);

  const bar = document.createElement('div');
  bar.className = 'lesson-buttons';
  const mk = (label, cls, fn) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'lesson-btn ' + cls; b.textContent = label;
    b.addEventListener('click', fn);
    return b;
  };
  const playBtn = mk('🔊', 'is-play', () => { enPlay(audioPath); courseBump(l); });
  const repBtn = mk('🎤', 'is-rep', () => { enPlay(audioPath, () => setTimeout(() => enPlay(audioPath), 2000)); });
  const nextBtn = mk('➡️', 'is-next', () => {
    courseState.step = Math.min(courseState.step + 1, steps.length - 1);
    try { AudioEngine.play('pop'); } catch (_) {}
    renderLesson();
  });
  bar.appendChild(playBtn); bar.appendChild(repBtn); bar.appendChild(nextBtn);
  host.appendChild(bar);

  const strip = document.createElement('div');
  strip.className = 'lesson-strip';
  const lessonPh = (l.phoneme || '').replace(/\//g, '');
  EN_PHONEMES.forEach(([key, ipa]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ph-chip' + (lessonPh && ipa === '/' + lessonPh + '/' ? ' is-lesson' : '');
    b.textContent = ipa;
    const path = 'en/phoneme/' + key + '.mp3';
    enAvailable(path).then(ok => { if (!ok) b.classList.add('no-audio'); });
    b.addEventListener('click', () => { enPlay(path); courseBump(l); });
    strip.appendChild(b);
  });
  host.appendChild(strip);

  const counter = document.createElement('div');
  counter.className = 'lesson-count';
  const p = courseProgress();
  const rec = p[l.id] || { stars: 0, drills: 0 };
  rec.drills = Math.max(rec.drills || 0, courseState.drills);
  counter.textContent = 'تدريبات: ' + arNum(rec.drills) + (rec.drills >= 3 ? ' ✓' : '');
  host.appendChild(counter);

  enAvailable(audioPath).then(ok => {
    if (!ok) { playBtn.classList.add('no-audio'); repBtn.classList.add('no-audio'); }
  });
}

function courseBump(l) {
  courseState.drills += 1;
  const p = courseProgress();
  const rec = p[l.id] || { stars: 0, drills: 0 };
  rec.drills = courseState.drills;
  if (rec.drills >= 3 && !rec.stars) rec.stars = 1;
  p[l.id] = rec;
  courseSaveProgress(p);
  const c = document.querySelector('.lesson-count');
  if (c) c.textContent = 'تدريبات: ' + arNum(rec.drills) + (rec.drills >= 3 ? ' ✓' : '');
}

(function () {
  const nav = document.getElementById('nav-courses');
  if (nav) nav.addEventListener('click', () => { try { AudioEngine.play('pop'); } catch (_) {} showScreen('courses'); });
})();
