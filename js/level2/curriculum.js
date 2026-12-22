/* ============================================================
   المستوى الثاني: المنهج والدروس
   الملف: js/level2/curriculum.js
   ============================================================ */
'use strict';
/* L2_CURRICULUM_P1_START */
  const L2_CURR_KEY = 'maghamra_l2_curriculum';
  let l2CurrState = { done: {}, freeMode: false };
  try {
    const saved = JSON.parse(localStorage.getItem(L2_CURR_KEY) || 'null');
    if (saved && typeof saved === 'object') {
      l2CurrState.done = saved.done && typeof saved.done === 'object' ? saved.done : {};
      l2CurrState.freeMode = !!saved.freeMode;
    }
  } catch (_) {}
  const l2SaveCurr = () => localStorage.setItem(L2_CURR_KEY, JSON.stringify(l2CurrState));

  const l2FlatLessons = () => L2_CURRICULUM.flatMap(u => u.lessons.map(l => ({ ...l, unitTitle: u.title })));
  const l2IsLessonUnlocked = (flat, idx) => l2CurrState.freeMode || idx === 0 || !!l2CurrState.done[flat[idx - 1].id];

  function l2Shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function openL2LessonPreview(lesson) {
    const st = l2EnterStage();
    if (!st) return;
    const flat = l2FlatLessons();
    const flatIdx = flat.findIndex(x => x.id === lesson.id);
    const nextLesson = flatIdx >= 0 && flatIdx < flat.length - 1 ? flat[flatIdx + 1] : null;
    const items = lesson.getItems();
    const isSentenceLesson = lesson.id.startsWith('u7_');
    const trapItem = items.find(x => x.kind === 'trap' && x.trap && x.trap.rule);
    const lessonTrapRule = trapItem ? trapItem.trap.rule : null;
    const launchScopedDictation = () => {
      const lessonWords = items.filter(x => x.kind !== 'sentence' && NB_WORDS_MAP[x.w]).map(x => x.w);
      const reviewWords = flat
        .filter((fl, idx) => idx < flatIdx && l2CurrState.done[fl.id] && !fl.id.startsWith('u7_'))
        .flatMap(fl => fl.getItems().filter(x => x.kind !== 'sentence' && NB_WORDS_MAP[x.w]).map(x => x.w));
      openL2Dictation({
        lessonId: lesson.id,
        title: lesson.title,
        words: lessonWords,
        reviewWords: [...new Set(reviewWords)],
        onBack: () => openL2LessonPreview(lesson)
      });
    };
    const launchScopedTraps = () => {
      if (!lessonTrapRule) return;
      openL2Traps(lessonTrapRule, {
        title: lesson.title,
        onBack: () => openL2LessonPreview(lesson)
      });
    };

    let step = 1;
    let rafId = 0;
    let animToken = 0;
    const stopAnim = () => { if (rafId) { cancelAnimationFrame(rafId); rafId = 0; } };
    const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
    const easeInOut = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const stepsBar = (active) => `
      <div class="l2c-steps" dir="rtl">
        <div class="l2c-step ${active === 1 ? 'on' : active > 1 ? 'ok' : ''}">١. القاعدة</div>
        <div class="l2c-step ${active === 2 ? 'on' : active > 2 ? 'ok' : ''}">${isSentenceLesson ? '٢. القراءة' : '٢. الدمج'}</div>
        <div class="l2c-step ${active === 3 ? 'on' : active > 3 ? 'ok' : ''}">٣. الإتقان</div>
      </div>`;

    // ---- STEP 1: RULE + EXAMPLES ----
    const renderStep1 = () => {
      stopAnim();
      step = 1;
      const sample = items.slice(0, 6);
      const isDone = !!l2CurrState.done[lesson.id];
      st.innerHTML = `
        <div dir="rtl" class="text-right">
          <div class="flex justify-between items-center flex-wrap gap-2 mb-2">
            <button id="l2c-back-map" type="button" class="l2t-speed-pill">→ خريطة المنهج</button>
            <span class="l2c-badge" style="background:${isDone?'#0F766E':'#F2ECE0'};color:${isDone?'#fff':'#4B5563'};">${isDone ? '✓ مُتقَن' : `${items.length} مثال`}</span>
          </div>
          ${stepsBar(1)}
          <div class="text-xs font-bold text-[#6B7280]">${lesson.unitTitle}</div>
          <h3 class="text-xl font-black text-[#1F2937] mt-0.5 mb-2">${lesson.title}</h3>
          <div class="rounded-2xl bg-[#FFFBF2] border border-[#E5D9C3] p-3 text-sm font-bold text-[#374151] mb-3" style="line-height:1.95;">${lesson.tip}</div>
          ${!isSentenceLesson ? `
            <div class="text-xs font-extrabold text-[#6B7280] mb-2">اضغط على أي كلمة للاستماع إليها:</div>
            <div class="flex flex-wrap gap-2 mb-4">
              ${sample.map(it => `<button type="button" data-l2cw="${it.w}" class="sb-btn px-4 py-2 text-xl" style="--btn-bg:#FFFFFF;--btn-lip:#D6CBB8;--btn-ink:#1F2937;">${it.w}</button>`).join('')}
            </div>
          ` : `
            <div class="rounded-2xl bg-[#E6F4F1] border border-[#99D5C9] p-3 text-sm font-bold text-[#0F766E] mb-4" style="line-height:1.9;">ستتدرب على قراءة الجمل الكاملة بصوت بشري نقي، ثم تجتاز ٥ أسئلة فهم سريعة لإنهاء المنهج!</div>
          `}
          <div class="flex justify-center flex-wrap gap-2">
            <button id="l2c-to-step2" type="button" class="sb-btn px-6 py-3 text-base" style="--btn-bg:#0F766E;--btn-lip:#0B554F;--btn-ink:#FFFFFF;">${isSentenceLesson ? 'التالي: اختبار الفهم ←' : 'التالي: تدريب الدمج ←'}</button>
            ${!isSentenceLesson ? `<button id="l2c-open-dict" type="button" class="sb-btn px-4 py-3 text-sm" style="--btn-bg:#FFFFFF;--btn-lip:#D6CBB8;--btn-ink:#1F2937;">⌨️ إملاء الدرس</button>` : ''}
            ${lessonTrapRule ? `<button id="l2c-open-trap" type="button" class="sb-btn px-4 py-3 text-sm" style="--btn-bg:#E6F4F1;--btn-lip:#99D5C9;--btn-ink:#0F766E;">🪤 فخاخ الدرس</button>` : ''}
          </div>
        </div>`;
      st.querySelector('#l2c-back-map')?.addEventListener('click', () => { stopAnim(); AudioEngine.play('pop'); openL2Curriculum(); });
      st.querySelectorAll('[data-l2cw]').forEach(b => b.addEventListener('click', () => AudioEngine.playNBWord(b.dataset.l2cw)));
      st.querySelector('#l2c-open-dict')?.addEventListener('click', () => { AudioEngine.play('pop'); launchScopedDictation(); });
      st.querySelector('#l2c-open-trap')?.addEventListener('click', () => { AudioEngine.play('pop'); launchScopedTraps(); });
      st.querySelector('#l2c-to-step2')?.addEventListener('click', () => {
        AudioEngine.play('pop');
        if (isSentenceLesson) renderStep3();
        else renderStep2();
      });
    };

    // ---- STEP 2: LESSON-SCOPED TIME-LAPSE MORPH PRACTICE (3 words) ----
    const renderStep2 = () => {
      stopAnim();
      step = 2;
      const practiceList = l2Shuffle(items).slice(0, Math.min(3, items.length));
      let pIdx = 0;

      const drawWord = () => {
        stopAnim();
        const cur = practiceList[pIdx];
        const glyphs = l2ShapeGlyphs(cur.w);
        const durationMs = 4200;
        let voicedOnce = false;

        st.innerHTML = `
          <div dir="rtl" class="text-center">
            <div class="flex justify-between items-center flex-wrap gap-2 mb-2">
              <button id="l2c-back-s1" type="button" class="l2t-speed-pill">→ القاعدة</button>
              <span class="l2c-badge">تدريب ${pIdx + 1} / ${practiceList.length}</span>
            </div>
            ${stepsBar(2)}
            <div class="l2-train-stage my-2">
              <div class="l2-morph-wrap">
                <div id="l2c-base" class="l2-baseline"></div>
                <div id="l2c-track" class="l2-train-track">${glyphs.map((g, i) => `
                  <span class="l2-syl" data-i="${i}">
                    <span class="g-iso">${g.iso}</span>
                    <span class="g-pos">${g.pos}</span>
                    ${g.hasNext ? '<svg class="l2-arm-svg" viewBox="0 0 22 10" aria-hidden="true"><line class="l2-arm-line" x1="21" y1="5" x2="1" y2="5" stroke-dasharray="20" stroke-dashoffset="20"/></svg>' : ''}
                    ${g.breakAfter ? '<span class="l2-no-conn-dot"></span>' : ''}
                  </span>`).join('')}</div>
                <div id="l2c-full" class="l2-full-overlay">${cur.w}</div>
              </div>
              <div id="l2c-phase" class="l2-phase-pill">١. حروف منفصلة</div>
              <div class="l2-scrub-wrap" dir="rtl">
                <input id="l2c-scrub" type="range" min="0" max="1000" value="0" class="l2-scrub" aria-label="شريط متابعة تحول الحروف">
              </div>
            </div>
            ${cur.kind === 'trap' ? `<div class="rounded-xl bg-[#FFFBF2] border border-[#E5D9C3] p-2 text-xs font-bold text-[#4B5563] mt-2" style="line-height:1.8;">💡 ${cur.s}</div>` : `<div class="text-xs font-bold text-[#6B7280] mt-2">${cur.s}</div>`}
            <div class="flex justify-center flex-wrap gap-2 mt-3">
              <button id="l2c-replay" type="button" class="sb-btn px-4 py-2.5 text-sm" style="--btn-bg:#FFFFFF;--btn-lip:#D6CBB8;--btn-ink:#1F2937;">▶ أَعِدِ التحوّل</button>
              <button id="l2c-hear" type="button" class="sb-btn px-4 py-2.5 text-sm" style="--btn-bg:#E6F4F1;--btn-lip:#99D5C9;--btn-ink:#0F766E;">🔊 اِسْمَعْ</button>
              <button id="l2c-next-p" type="button" class="sb-btn px-5 py-2.5 text-sm" style="--btn-bg:#0F766E;--btn-lip:#0B554F;--btn-ink:#FFFFFF;">${pIdx < practiceList.length - 1 ? 'الكلمة التالية ←' : 'ابدأ اختبار الإتقان ←'}</button>
            </div>
          </div>`;

        const tr = st.querySelector('#l2c-track');
        const fl = st.querySelector('#l2c-full');
        const ph = st.querySelector('#l2c-phase');
        const base = st.querySelector('#l2c-base');
        const scrub = st.querySelector('#l2c-scrub');
        const nodes = Array.from(st.querySelectorAll('#l2c-track .l2-syl'));

        const applyFrame = (rawP) => {
          const p = clamp(rawP, 0, 1);
          if (scrub) {
            scrub.value = String(Math.round(p * 1000));
            const pct = (p * 100).toFixed(1);
            scrub.style.background = `linear-gradient(to left, #0F766E ${pct}%, #E5D9C3 ${pct}%)`;
          }
          const cardDissolve = easeInOut(clamp((p - 0.05) / 0.28));
          const morphT = easeInOut(clamp((p - 0.16) / 0.44));
          const strokeT = easeInOut(clamp((p - 0.24) / 0.34));
          const gapT = easeInOut(clamp((p - 0.42) / 0.38));
          const fuseT = easeInOut(clamp((p - 0.78) / 0.22));
          if (tr) {
            tr.style.gap = `${(22 * (1 - gapT)).toFixed(2)}px`;
            tr.style.opacity = `${(1 - fuseT).toFixed(3)}`;
          }
          if (base) base.style.opacity = `${(1 - fuseT * 0.65).toFixed(3)}`;
          nodes.forEach((n) => {
            const alpha = 1 - cardDissolve;
            n.style.borderColor = `rgba(226,215,197,${alpha.toFixed(3)})`;
            n.style.backgroundColor = `rgba(255,255,255,${alpha.toFixed(3)})`;
            n.style.boxShadow = alpha > 0.05 ? `0 6px 16px rgba(31,41,55,${(0.06 * alpha).toFixed(3)})` : 'none';
            n.style.padding = `${(6 * (1 - gapT)).toFixed(2)}px ${(13 * (1 - gapT)).toFixed(2)}px`;
            const gIso = n.querySelector('.g-iso');
            const gPos = n.querySelector('.g-pos');
            if (gIso && gPos) {
              gIso.style.opacity = `${(1 - morphT).toFixed(3)}`;
              const edge = morphT * 135;
              const mask = `linear-gradient(to left, rgba(0,0,0,1) ${Math.max(0, edge - 35).toFixed(1)}%, rgba(0,0,0,0) ${edge.toFixed(1)}%)`;
              gPos.style.webkitMaskImage = mask;
              gPos.style.maskImage = mask;
              gPos.style.opacity = `${Math.min(1, morphT * 1.15).toFixed(3)}`;
            }
            const line = n.querySelector('.l2-arm-line');
            const svg = n.querySelector('.l2-arm-svg');
            if (line && svg) {
              line.setAttribute('stroke-dashoffset', (20 * (1 - strokeT)).toFixed(2));
              svg.style.opacity = `${clamp(strokeT * (1 - fuseT * 1.3) * 1.15).toFixed(3)}`;
            }
            const dot = n.querySelector('.l2-no-conn-dot');
            if (dot) {
              dot.style.opacity = `${clamp(strokeT * 1.1 * (1 - gapT * 1.35)).toFixed(3)}`;
              dot.style.transform = `translateY(-50%) scale(${clamp(strokeT).toFixed(3)})`;
            }
          });
          if (fl) {
            fl.style.opacity = `${fuseT.toFixed(3)}`;
            fl.style.transform = `scale(${(0.97 + 0.03 * fuseT).toFixed(3)})`;
          }
          if (ph) {
            if (p < 0.22) { ph.className = 'l2-phase-pill'; ph.textContent = '١. حروف منفصلة'; }
            else if (p < 0.54) { ph.className = 'l2-phase-pill p-active'; ph.textContent = '٢. تأخذ شكلها المتصل'; }
            else if (p < 0.88) { ph.className = 'l2-phase-pill p-active'; ph.textContent = '٣. تندمج الحروف معاً'; }
            else { ph.className = 'l2-phase-pill p-done'; ph.textContent = '٤. كلمة كاملة'; }
          }
        };

        const playMorph = (fromP = 0) => {
          stopAnim();
          voicedOnce = false;
          const myRun = ++animToken;
          const startT = performance.now ? performance.now() : Date.now();
          const remainMs = Math.max(250, durationMs * (1 - fromP));
          const tick = (now) => {
            if (myRun !== animToken) return;
            const nextP = clamp(fromP + ((now || Date.now()) - startT) / remainMs, 0, 1);
            applyFrame(nextP);
            if (nextP < 1) rafId = requestAnimationFrame(tick);
            else {
              rafId = 0;
              if (!voicedOnce) { voicedOnce = true; AudioEngine.playNBWord(cur.w); }
            }
          };
          applyFrame(fromP);
          rafId = requestAnimationFrame(tick);
        };

        st.querySelector('#l2c-back-s1')?.addEventListener('click', renderStep1);
        st.querySelector('#l2c-replay')?.addEventListener('click', () => playMorph(0));
        st.querySelector('#l2c-hear')?.addEventListener('click', () => AudioEngine.playNBWord(cur.w));
        if (scrub) {
          scrub.addEventListener('input', () => { stopAnim(); animToken++; applyFrame(Number(scrub.value) / 1000); });
          scrub.addEventListener('change', () => { if (Number(scrub.value) >= 960) AudioEngine.playNBWord(cur.w); });
        }
        st.querySelector('#l2c-next-p')?.addEventListener('click', () => {
          stopAnim();
          AudioEngine.play('pop');
          if (pIdx < practiceList.length - 1) { pIdx++; drawWord(); }
          else renderStep3();
        });
        playMorph(0);
      };
      drawWord();
    };

    // ---- STEP 3: 5-QUESTION MASTERY QUIZ (Pass >= 4/5 unlocks next lesson!) ----
    const renderStep3 = () => {
      stopAnim();
      step = 3;
      const qCount = Math.min(5, items.length);
      const quizItems = l2Shuffle(items).slice(0, qCount);
      const passNeed = isSentenceLesson ? Math.max(1, Math.min(3, qCount)) : Math.max(1, Math.min(4, qCount));
      let qIdx = 0, correct = 0, locked = false;

      const buildOpts = (cur) => {
        if (cur.kind === 'sentence') return l2Shuffle(cur.sent.opts.slice(0, 3));
        if (cur.kind === 'trap' && cur.trap && Array.isArray(cur.trap.opts)) {
          const base = new Set(cur.trap.opts);
          const extra = items.map(x => x.w).filter(w => !base.has(w));
          if (extra.length) base.add(extra[Math.floor(Math.random() * extra.length)]);
          return l2Shuffle([...base].slice(0, 3));
        }
        const pool = items.map(x => x.w).filter(w => w !== cur.w);
        const picks = l2Shuffle(pool).slice(0, 2);
        return l2Shuffle([cur.w, ...picks]);
      };

      const drawResult = () => {
        const passed = correct >= passNeed;
        if (passed) {
          l2CurrState.done[lesson.id] = true;
          l2SaveCurr();
          l2Reward(`أتممت درس: ${lesson.title}! ⭐`, { skipConfetti: true });
        }
        st.innerHTML = `
          <div dir="rtl" class="text-center py-2">
            ${stepsBar(passed ? 4 : 3)}
            <div class="text-5xl mb-2">${passed ? '🎉' : '💪'}</div>
            <h3 class="text-xl font-black ${passed ? 'text-[#0F766E]' : 'text-[#1F2937]'} mb-1">${passed ? 'ممتاز! اجتزت الدرس بنجاح' : 'قريب جداً! حاول مرة أخرى'}</h3>
            <div class="text-base font-extrabold text-[#374151] mb-3">النتيجة: ${correct} / ${qCount} (المطلوب: ${passNeed})</div>
            <div class="flex justify-center flex-wrap gap-2">
              ${passed && nextLesson ? `<button id="l2c-go-next" type="button" class="sb-btn px-6 py-3 text-base" style="--btn-bg:#0F766E;--btn-lip:#0B554F;--btn-ink:#FFFFFF;">الدرس التالي: ${nextLesson.title} ←</button>` : ''}
              ${!passed ? `<button id="l2c-retry-q" type="button" class="sb-btn px-6 py-3 text-base" style="--btn-bg:#0F766E;--btn-lip:#0B554F;--btn-ink:#FFFFFF;">🔁 أعد الاختبار</button>` : ''}
              ${!passed && !isSentenceLesson ? `<button id="l2c-retrain" type="button" class="sb-btn px-5 py-3 text-sm" style="--btn-bg:#E6F4F1;--btn-lip:#99D5C9;--btn-ink:#0F766E;">🔄 أعد تدريب الدمج</button>` : ''}
              ${!isSentenceLesson ? `<button id="l2c-res-dict" type="button" class="sb-btn px-5 py-3 text-sm" style="--btn-bg:#FFFFFF;--btn-lip:#D6CBB8;--btn-ink:#1F2937;">⌨️ إملاء الدرس</button>` : ''}
              <button id="l2c-finish-map" type="button" class="sb-btn px-5 py-3 text-sm" style="--btn-bg:#FFFFFF;--btn-lip:#D6CBB8;--btn-ink:#1F2937;">🗺️ خريطة المنهج</button>
            </div>
          </div>`;
        st.querySelector('#l2c-go-next')?.addEventListener('click', () => { AudioEngine.play('pop'); openL2LessonPreview(nextLesson); });
        st.querySelector('#l2c-retry-q')?.addEventListener('click', () => { AudioEngine.play('pop'); renderStep3(); });
        st.querySelector('#l2c-retrain')?.addEventListener('click', () => { AudioEngine.play('pop'); renderStep2(); });
        st.querySelector('#l2c-res-dict')?.addEventListener('click', () => { AudioEngine.play('pop'); launchScopedDictation(); });
        st.querySelector('#l2c-finish-map')?.addEventListener('click', () => { AudioEngine.play('pop'); openL2Curriculum(); });
      };

      const drawQ = () => {
        if (qIdx >= quizItems.length) { drawResult(); return; }
        locked = false;
        const cur = quizItems[qIdx];
        const opts = buildOpts(cur);
        const answer = cur.kind === 'sentence' ? cur.sent.ans : cur.w;
        const playPrompt = () => {
          if (cur.kind === 'sentence' && typeof l2PlaySentence === 'function') l2PlaySentence(cur.sent);
          else AudioEngine.playNBWord(cur.w);
        };

        st.innerHTML = `
          <div dir="rtl" class="text-center">
            <div class="flex justify-between items-center flex-wrap gap-2 mb-2">
              <button id="l2c-q-map" type="button" class="l2t-speed-pill">→ خريطة المنهج</button>
              <span class="l2c-badge">سؤال ${qIdx + 1} / ${qCount} • صح: ${correct}</span>
            </div>
            ${stepsBar(3)}
            <div class="rounded-2xl bg-[#FFFBF2] border border-[#E5D9C3] p-4 mb-3">
              ${cur.kind === 'sentence' ? `
                <div class="text-2xl font-black text-[#1F2937] mb-2" style="line-height:2;">${cur.display || cur.sent.full}</div>
                <div class="text-sm font-extrabold text-[#0F766E] mb-2">${cur.sent.q}</div>
              ` : `
                <div class="text-sm font-extrabold text-[#4B5563] mb-2">استمع جيداً واختر الكلمة الصحيحة:</div>
              `}
              <button id="l2c-q-hear" type="button" class="sb-btn px-5 py-2.5 text-base" style="--btn-bg:#0F766E;--btn-lip:#0B554F;--btn-ink:#FFFFFF;">🔊 ${cur.kind === 'sentence' ? 'اسمع الجملة' : 'اسمع الكلمة'}</button>
            </div>
            <div class="grid grid-cols-1 gap-2.5 mb-2">
              ${opts.map(o => `<button type="button" data-l2cq="${o}" class="sb-btn py-3 px-4 text-2xl" style="--btn-bg:#FFFFFF;--btn-lip:#D6CBB8;--btn-ink:#1F2937;">${o}</button>`).join('')}
            </div>
            <div id="l2c-q-fb" class="text-sm font-extrabold min-h-[24px]"></div>
          </div>`;

        st.querySelector('#l2c-q-map')?.addEventListener('click', () => { AudioEngine.play('pop'); openL2Curriculum(); });
        st.querySelector('#l2c-q-hear')?.addEventListener('click', playPrompt);
        st.querySelectorAll('[data-l2cq]').forEach(btn => {
          btn.addEventListener('click', () => {
            if (locked) return;
            locked = true;
            const pick = btn.dataset.l2cq;
            const fb = st.querySelector('#l2c-q-fb');
            const isOk = pick === answer;
            if (isOk) {
              correct++;
              btn.style.setProperty('--btn-bg', '#E6F4F1');
              btn.style.setProperty('--btn-lip', '#0F766E');
              btn.style.setProperty('--btn-ink', '#0F766E');
              if (fb) fb.innerHTML = '<span class="text-[#0F766E]">✓ أحسنت! إجابة صحيحة</span>';
              AudioEngine.play('win');
            } else {
              if (cur.kind !== 'sentence') l2MarkMiss(cur.w);
              btn.style.setProperty('--btn-bg', '#F5ECE0');
              btn.style.setProperty('--btn-lip', '#C2855A');
              btn.style.setProperty('--btn-ink', '#8B5E34');
              if (fb) fb.innerHTML = `<span class="text-[#8B5E34]">الإجابة الصحيحة: ${answer}</span>`;
              AudioEngine.play('pop');
            }
            setTimeout(() => { qIdx++; drawQ(); }, 850);
          });
        });
        playPrompt();
      };
      drawQ();
    };

    renderStep1();
  }

  function openL2Curriculum() {
    const st = l2EnterStage();
    if (!st) return;
    const flat = l2FlatLessons();
    const doneCount = flat.filter(l => l2CurrState.done[l.id]).length;
    const pct = Math.round((doneCount / Math.max(1, flat.length)) * 100);
    let idxCounter = 0;

    st.innerHTML = `
      <div dir="rtl" class="text-right">
        <div class="flex justify-between items-center flex-wrap gap-2 mb-2">
          <span class="font-black text-[#1F2937] text-lg">🗺️ خَرِيطَةُ الْمَنْهَجِ الْمُرَتَّبِ</span>
          <button id="l2c-free-toggle" type="button" class="l2t-speed-pill ${l2CurrState.freeMode ? 'active' : ''}">${l2CurrState.freeMode ? '🔓 فتح حر: مفعّل' : '🔒 التسلسل: مفعّل'}</button>
        </div>
        <div class="rounded-2xl bg-[#FFFBF2] border border-[#E5D9C3] p-3 mb-3">
          <div class="flex justify-between text-xs font-extrabold text-[#374151] mb-1.5">
            <span>تقدّم المنهج: ${doneCount} / ${flat.length} درس</span>
            <span>${pct}%</span>
          </div>
          <div style="height:10px;border-radius:999px;background:#E5D9C3;overflow:hidden;">
            <div style="height:100%;width:${pct}%;background:#0F766E;border-radius:999px;transition:width .35s ease;"></div>
          </div>
        </div>
        ${L2_CURRICULUM.map(u => `
          <div class="l2c-unit">
            <div class="l2c-unit-head">
              <span>${u.title}</span>
              <span class="text-xs font-bold text-[#6B7280]">${u.lessons.filter(l => l2CurrState.done[l.id]).length}/${u.lessons.length}</span>
            </div>
            ${u.lessons.map(l => {
              const gIdx = idxCounter++;
              const unlocked = l2IsLessonUnlocked(flat, gIdx);
              const done = !!l2CurrState.done[l.id];
              const count = l.getItems().length;
              return `<button type="button" data-l2cl="${l.id}" class="l2c-lesson ${done ? 'done' : unlocked ? '' : 'locked'}" ${unlocked ? '' : 'disabled'}>
                <span>${done ? '✓ ' : unlocked ? '▶ ' : '🔒 '}${l.title}</span>
                <span class="l2c-badge">${done ? 'مُتقَن' : unlocked ? `${count} مثال` : 'مغلق'}</span>
              </button>`;
            }).join('')}
          </div>
        `).join('')}
      </div>`;

    st.querySelector('#l2c-free-toggle')?.addEventListener('click', () => {
      l2CurrState.freeMode = !l2CurrState.freeMode;
      l2SaveCurr();
      AudioEngine.play('pop');
      openL2Curriculum();
    });
    st.querySelectorAll('[data-l2cl]').forEach(b => b.addEventListener('click', () => {
      const target = flat.find(x => x.id === b.dataset.l2cl);
      if (!target) return;
      AudioEngine.play('pop');
      openL2LessonPreview(target);
    }));
  }
  document.getElementById('l2-open-curriculum')?.addEventListener('click', () => { AudioEngine.play('pop'); openL2Curriculum(); });
/* L2_CURRICULUM_P1_END */
