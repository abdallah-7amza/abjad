/* ============================================================
   أدوات ألعاب المستوى المتقدم
   الملف: js/games/g10-shared.js
   ============================================================ */
'use strict';
/* G10_JS_START */
  // ===== 10 PEER-REVIEWED GAMES (3 YEARS → PRO ADULTS) =====
  let g10ActiveCleanup = null;
  let g10ReplayFn = null;
  /* تقدّم الألعاب العشرة: كل إجابة تروح لسجل نقاط الضعف، وكل ٥ إجابات صحيحة نجمة.
     الألعاب القديمة كانت بتعمل ده، والعشرة الجديدة ماكانتش بتعمل حاجة. */
  let g10SessionRight = 0;
  const g10Ar = n => String(n).split('').map(c => '٠١٢٣٤٥٦٧٨٩'[+c] ?? c).join('');
  function g10Tick(ch, ok) {
    if (ch && typeof recordLetterResult === 'function') { try { recordLetterResult(ch, ok); } catch (_) {} }
    if (!ok || !ch) return;
    g10SessionRight++;
    if (g10SessionRight % 5 === 0) {
      try { awardStar(ch, 'game', 'أَحْسَنْتَ! ' + g10Ar(g10SessionRight) + ' إِجَابَاتٍ صَحِيحَة'); } catch (_) {}
    }
  }
  const g10Clean = () => {
    if (typeof g10ActiveCleanup === 'function') { try { g10ActiveCleanup(); } catch (_) {} g10ActiveCleanup = null; }
    if (typeof AudioEngine.cancelSequence === 'function') AudioEngine.cancelSequence();
  };
  document.getElementById('btn-game-exit')?.addEventListener('click', () => { g10Clean(); g10ReplayFn = null; });
  document.getElementById('btn-game-replay-audio')?.addEventListener('click', () => { if (g10ReplayFn) g10ReplayFn(); });

  const g10SameFamily = (a, b) => G10_FAMILIES.some(f => f.includes(a) && f.includes(b));
  const g10Shuf = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const g10Pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const g10Chars = LETTERS.map(x => x.ch);
  const g10NBAll = () => Object.entries(NOOR_BAYAN_DATA).flatMap(([cat, arr]) => arr.map(([w, sub]) => ({ word: w, sub, cat, src: 'books' }))).filter(x => NB_WORDS_MAP[x.word]);
  // قاعدة أمثلة القرآن كانت غير موجودة في النسخة الأصلية، وكانت بتوقف ٣ ألعاب
  // (مصنع الكلمات، التهجي السريع، تحدي الفصحاء). لو مفيش قاعدة قرآن بنستخدم
  // أمثلة نور البيان المسجّلة صوتياً، ولحد ما تتضاف القاعدة في data/harakat.js.
  const g10QAll = () => {
    const hasQuran = (typeof QURAN_EXAMPLES_DATA !== 'undefined') && QURAN_EXAMPLES_DATA && Object.keys(QURAN_EXAMPLES_DATA).length > 0;
    const bank = hasQuran ? QURAN_EXAMPLES_DATA : NOOR_BAYAN_DATA;
    return Object.entries(bank)
      .flatMap(([cat, arr]) => arr.map(([w, sub]) => ({ word: w, sub, cat, src: hasQuran ? 'quran' : 'books' })))
      .filter(x => NB_WORDS_MAP[x.word]);
  };

  const g10OpenStage = () => {
    g10SessionRight = 0;
    stopBalloons();
    g10Clean();
    document.getElementById('games-menu')?.classList.add('hidden');
    document.getElementById('game-stage')?.classList.remove('hidden');
    const dots = document.getElementById('game-round-dots');
    if (dots) dots.innerHTML = '';
    return document.getElementById('game-content');
  };
  const g10TierBar = (cur, onPick, labels) => `
    <div class="flex justify-center flex-wrap gap-2 mb-3">
      ${Object.entries(labels).map(([k, v]) => `<button type="button" data-t="${k}" class="g10-tier-pill ${cur === k ? 'active' : ''}">${v}</button>`).join('')}
    </div>`;
  const g10WireTiers = (el, cb) => el.querySelectorAll('.g10-tier-pill').forEach(b => b.addEventListener('click', () => { AudioEngine.play('pop'); cb(b.dataset.t); }));
  const g10StripMarks = s => s.replace(/[\u064B-\u065F\u0670]/g, '');
  const g10SplitGraphemes = w => w.match(/[\u0621-\u064A][\u064B-\u065F\u0670]*/g) || [];
  /* تشغيل صوت مع قفل الجولة: لو الصوت ما رجعش (فشل فك الترميز مثلاً) الجولة
     ما تقفش — مؤقت بيحرّر القفل بعد ٢.٥ ثانية. ولو الصوت رجع الأول، المؤقت بيتلغي. */
  const g10SpeakLock = (fn, cb, ms = 2500) => {
    try { AudioEngine.cancelSequence(); } catch (_) {}
    let done = false, timer = null;
    const fire = () => {
      if (done) return;
      done = true;
      if (timer) clearTimeout(timer);
      if (cb) { try { cb(); } catch (_) {} }
    };
    timer = setTimeout(fire, ms);
    try { fn(fire); } catch (_) { fire(); }
  };
