/* ============================================================
   لعبة أطعم الحيوان
   الملف: js/games/g10-02-feed.js
   ============================================================ */
'use strict';
  // ---------- GAME 2: أَطْعِمِ الْحَيَوَانَ (Feed Animal) ----------
  /* جدول الحيوان ← أكله الطبيعي:
       id    مفتاح الحيوان
       n     اسم الحيوان على الشاشة
       w     مفتاح تسجيل اسم الحيوان في بنك الكلمات المسجّل (NB_WORDS_MAP)
       food  الأكل الطبيعي للحيوان (رسم + اسم للقراءة)
       moo   تسجيل صوت الحيوان الحقيقي (يتشغّل عند الدوس بس)
       chew  تسجيل المضغ الحقيقي (يتشغّل عند الإجابة الصح بس)
       sheet شبكة فريمات ٤×٤ (حركة حقيقية: وقوف → نزول للعشب → مضغ → رجوع)
       idle  فريمات الوقوف في اللوب الهادي / eat سلسلة الأكل */
  const G2_ANIMALS = [
    { id: 'cow', n: 'الْبَقَرَة', w: 'بَقَرَةٌ', food: { id: 'grass', n: 'عُشْب' },
      moo: 'assets/sfx/cow-moo.mp3', chew: 'assets/sfx/cow-chew.mp3', laugh: 'assets/sfx/cow-laugh.mp3',
      sheet: 'assets/art/animals/cow-sheet.webp', grid: { cols: 4, rows: 5 },
      idle: [12, 13, 12, 14], eat: [2, 3, 4, 5, 6, 7, 6, 7, 6, 7, 8, 9, 10, 11],
      happy: [16, 17, 18, 17, 18, 17, 18, 19] },
    { id: 'cat',      n: 'الْقِطَّة',  w: 'قِطَّةٌ',  food: { id: 'fish',      n: 'سَمَكَة' } },
    { id: 'rabbit',   n: 'الْأَرْنَب', w: 'أَرْنَبٌ', food: { id: 'carrot',    n: 'جَزَر' } },
    { id: 'bear',     n: 'الدُّب',     w: 'دُبٌّ',    food: { id: 'honey',     n: 'عَسَل' } },
    { id: 'dog',      n: 'الْكَلْب',   w: 'كَلْبٌ',   food: { id: 'bone',      n: 'عَظْم' } },
    { id: 'horse',    n: 'الْحِصَان',  w: 'حِصَانٌ',  food: { id: 'apple',     n: 'تُفَّاح' } },
    { id: 'elephant', n: 'الْفِيل',    w: 'فِيلٌ',    food: { id: 'sugarcane', n: 'قَصَب' } },
    { id: 'bird',     n: 'الطَّائِر',  w: 'طَائِرٌ',  food: { id: 'seeds',     n: 'حَبّ' } },
    { id: 'mouse',    n: 'الْفَأْر',   w: 'فَأْرٌ',   food: { id: 'cheese',    n: 'جُبْن' } },
    { id: 'duck',     n: 'الْبَطَّة',  w: 'بَطَّةٌ',  food: { id: 'bread',     n: 'خُبْز' } },
    { id: 'sheep',    n: 'الْخَرُوف',  w: 'خَرُوفٌ',  food: { id: 'grass',     n: 'عُشْب' } },
    { id: 'monkey',   n: 'الْقِرْد',   w: '',         food: { id: 'banana',    n: 'مَوْز' } }
  ];
  // المرحلة الحالية: البقرة بس لحد ما عبدالله يوافق، وبعدها نفس القالب لباقي الحيوانات
  const G2_ACTIVE = G2_ANIMALS.filter(a => a.id === 'cow');
  const g2AnimalSrc = id => 'assets/art/animals/' + id + '.webp';
  const g2FoodSrc = id => 'assets/art/foods/' + id + '.webp';

  // موضع الفريم في شبكة الفريمات (٤ أعمدة × عدد الصفوف)
  const g2SpritePos = (i, cols = 4, rows = 4) => {
    const col = i % cols, row = Math.floor(i / cols);
    return (col * 100 / (cols - 1)) + '% ' + (row * 100 / (rows - 1)) + '%';
  };

  const g2Crumbs = (x, y, n = 4) => {
    for (let i = 0; i < n; i++) {
      const c = document.createElement('span');
      c.className = 'g2-crumb';
      c.style.left = x + 'px';
      c.style.top = y + 'px';
      const ang = (-70 + Math.random() * 140) * Math.PI / 180;
      const dist = 16 + Math.random() * 26;
      c.style.setProperty('--dx', Math.round(Math.cos(ang) * dist) + 'px');
      c.style.setProperty('--dy', Math.round(Math.sin(ang) * dist - 8) + 'px');
      document.body.appendChild(c);
      setTimeout(() => { try { c.remove(); } catch (_) {} }, 640);
    }
  };

  // الأكل بيطير من الطبق لبق الحيوان
  const g2FlyFood = (fromEl, toEl, onArrive) => {
    if (!fromEl || !toEl) { if (onArrive) onArrive(); return; }
    const a = fromEl.getBoundingClientRect();
    const b = toEl.getBoundingClientRect();
    const dx = (b.left + b.width / 2) - (a.left + a.width / 2);
    const dy = (b.top + b.height * 0.66) - (a.top + a.height / 2);
    const el = document.createElement('img');
    el.className = 'g2-fly';
    el.src = fromEl.getAttribute('src') || '';
    el.alt = '';
    el.style.left = (a.left + a.width / 2) + 'px';
    el.style.top = (a.top + a.height / 2) + 'px';
    document.body.appendChild(el);
    requestAnimationFrame(() => {
      el.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.38) rotate(14deg)`;
    });
    setTimeout(() => {
      const r = el.getBoundingClientRect();
      const mx = r.left + r.width / 2;
      const my = r.top + r.height / 2;
      try { el.remove(); } catch (_) {}
      g2Crumbs(mx, my, 4);
      if (onArrive) onArrive();
    }, 430);
  };

  function launchG2(tier = 'easy') {
    const host = g10OpenStage();
    let score = 0, token = 0, lastAni = null, idleTimer = null, eatTimer = null;
    const render = () => {
      const my = ++token;
      if (idleTimer) { clearInterval(idleTimer); idleTimer = null; }
      if (eatTimer) { clearTimeout(eatTimer); eatTimer = null; }
      let ani = g10Pick(G2_ACTIVE);
      for (let i = 0; i < 6 && ani === lastAni; i++) ani = g10Pick(G2_ACTIVE);
      lastAni = ani;
      const targetCh = g10Pick(g10Chars);
      const targetForm = tier === 'pro' ? g10Pick(g10HarakaForms.slice(0, 3)) : null;
      let opts = [];
      if (tier === 'pro') {
        opts = g10Shuf(g10HarakaForms.slice(0, 3)).map(f => ({ id: f.key, label: targetCh + f.mark, ch: targetCh, form: f.key, ok: f.key === targetForm.key }));
      } else {
        const cands = g10Shuf(g10Chars.filter(c => c !== targetCh && (tier !== 'easy' || !g10SameFamily(c, targetCh)))).slice(0, 2);
        opts = g10Shuf([targetCh, ...cands]).map(c => ({ id: c, label: c, ch: c, ok: c === targetCh }));
      }
      const g2Cols = (ani.grid && ani.grid.cols) || 4;
      const g2Rows = (ani.grid && ani.grid.rows) || 4;
      const playLetter = (cb) => g10SpeakLock(f => targetForm ? AudioEngine.playHarakat(targetCh, targetForm.key, f) : AudioEngine.playLetterOnly(targetCh, f), cb);
      // الدوس على الحيوان = صوته الحقيقي بس (البقرة: خوار)
      const tapAnimal = () => {
        const el = host.querySelector('#g2-face');
        if (el) { el.classList.remove('g2-lean'); void el.offsetWidth; el.classList.add('g2-lean'); }
        if (ani.moo) { try { AudioEngine.playUrl(ani.moo, { gain: 1 }); } catch (_) {} return; }
        if (!ani.w) return;
        try { AudioEngine.playNBWord(ani.w); } catch (_) {}
      };
      g10ReplayFn = () => playLetter();
      const faceMarkup = ani.sheet
        ? `<span id="g2-face" class="g2-sprite" style="background-image:url('${ani.sheet}');background-size:${g2Cols * 100}% ${g2Rows * 100}%" role="img" aria-label="${arNum(ani.n)}"></span>`
        : `<img id="g2-face" class="g2-face" src="${g2AnimalSrc(ani.id)}" alt="${arNum(ani.n)}" draggable="false">`;
      host.innerHTML = `
        <div dir="rtl" class="text-center g2-round">
          <h3 class="text-2xl font-extrabold text-[#831843] mb-2"><img class="g2-title-icon" src="assets/art/animals/rabbit.webp" alt=""> أَطْعِمِ الْحَيَوَانَ</h3>
          ${g10TierBar(tier, launchG2, { easy: '🟢 ٣–٥ سنوات', mid: '🟡 ٥–٦ سنوات', pro: '🔴 الحركات' })}
          <div class="inline-block px-4 py-1 rounded-full bg-[#FCE7F3] border-2 border-[#DB2777] font-extrabold text-sm mb-3">⭐ ${arNum(score)} • اضغط على ${arNum(ani.n)} لسماع الصوت</div>
          <div class="g2-stage">
            <button id="g2-animal" type="button" class="g2-animal-btn" aria-label="اسمع صوت ${arNum(ani.n)}">
              <span class="g2-animal-frame">${faceMarkup}</span>
              <span class="g2-listen">🔊 اسْمَعْنِي</span>
              <span id="g2-spark" class="g2-spark" aria-hidden="true">✨</span>
            </button>
            <div class="g2-dish is-hidden" aria-hidden="true"><img id="g2-food" class="g2-dish-img" src="${g2FoodSrc(ani.food.id)}" alt="${ani.food.n}" draggable="false"></div>
          </div>
          <div class="grid grid-cols-3 gap-3 max-w-lg mx-auto">
            ${opts.map((o, idx) => `
              <button type="button" data-i="${idx}" class="g10-card-btn g2-card" style="background:#FFFDF7;">
                <span class="g10-ar text-4xl sm:text-5xl font-black text-[#2E221B]">${o.label}</span>
              </button>`).join('')}
          </div>
        </div>`;
      g10WireTiers(host, t => { tier = t; render(); });
      host.querySelector('#g2-animal').addEventListener('click', tapAnimal);
      const face = host.querySelector('#g2-face');
      // لوب الوقوف: تنفّس هادي بالفريمات الحقيقية
      let idleK = 0;
      const restartIdle = () => {
        if (!ani.sheet || !face || !ani.idle) return;
        if (idleTimer) { clearInterval(idleTimer); idleTimer = null; }
        idleK = 0;
        face.style.backgroundPosition = g2SpritePos(ani.idle[0], g2Cols, g2Rows);
        idleTimer = setInterval(() => {
          if (!face.isConnected) { clearInterval(idleTimer); return; }
          idleK = (idleK + 1) % ani.idle.length;
          face.style.backgroundPosition = g2SpritePos(ani.idle[idleK], g2Cols, g2Rows);
        }, 420);
      };
      restartIdle();
      let locked = false;
      host.querySelectorAll('[data-i]').forEach(btn => btn.addEventListener('click', () => {
        if (locked) return;
        const o = opts[+btn.dataset.i];
        if (o.ok) {
          locked = true; score++; g10Tick(targetCh, true);
          btn.classList.add('g2-correct');
          const animalBtn = host.querySelector('#g2-animal');
          const spark = host.querySelector('#g2-spark');
          const dish = host.querySelector('.g2-dish');
          try { if (typeof triggerConfetti === 'function') triggerConfetti(18); } catch (_) {}
          // ١) الطبق/العشب يظهر دلوقتي بس (مش قاعد على الشاشة قبل الإجابة)
          if (dish) dish.classList.remove('is-hidden');
          // ٢) الأكل يطير للبق، وبعدها تبدأ حركة الأكل الحقيقية + صوت المضغ في نفس اللحظة
          setTimeout(() => {
            if (my !== token) return;
            g2FlyFood(host.querySelector('#g2-food'), animalBtn, () => {
              if (my !== token) return;
              if (face) { face.classList.remove('g2-lean'); void face.offsetWidth; face.classList.add('g2-lean'); }
              if (ani.sheet && face && ani.eat) {
                if (idleTimer) { clearInterval(idleTimer); idleTimer = null; }
                const seq = ani.eat;
                let k = 0;
                const step = () => {
                  if (my !== token || !face.isConnected) return;
                  face.style.backgroundPosition = g2SpritePos(seq[k], g2Cols, g2Rows);
                  k++;
                  if (k < seq.length) { eatTimer = setTimeout(step, 85); return; }
                  // فرح بعد الأكل: يرفع راسه ويضحك، وبعدها يرجع للوقوف الهادي
                  if (ani.happy) {
                    let h = 0;
                    // ضحكة البقرة: نفس الخوار المسجّل (CC0) مقطّع بإيقاع ضحك — مفيش صوت بشري ولا TTS
                    // لحظة الفرح: خوار + ضحكة مع بعض (الخوار الأول، الضحكة تدخل فوقه)
                    if (ani.moo) { try { AudioEngine.playUrl(ani.moo, { gain: 1.05, overlap: true }); } catch (_) {} }
                    if (ani.laugh) { setTimeout(() => { try { AudioEngine.playUrl(ani.laugh, { gain: 1.05, overlap: true }); } catch (_) {} }, 160); }
                    const joy = () => {
                      if (my !== token || !face.isConnected) return;
                      face.style.backgroundPosition = g2SpritePos(ani.happy[h], g2Cols, g2Rows);
                      h++;
                      if (h < ani.happy.length) eatTimer = setTimeout(joy, 155);
                      else eatTimer = setTimeout(() => {
                        if (my !== token) return;
                        if (face && face.isConnected) { face.style.backgroundPosition = g2SpritePos(ani.idle[0], g2Cols, g2Rows); restartIdle(); }
                        playLetter(() => { if (my === token) setTimeout(() => { if (my === token) render(); }, 380); });
                      }, 140);
                    };
                    joy();
                  } else {
                    eatTimer = setTimeout(() => { if (my === token && face.isConnected) face.style.backgroundPosition = g2SpritePos(ani.idle[0], g2Cols, g2Rows); }, 90);
                  }
                };
                step();
              }
              // ٣ قضمات ورا بعض على ~١ ثانية، كل واحدة بسرعة ونغمة مختلفة شوية، ومستواها واضح (مش أهدى من الكلام بكتير)
              if (ani.chew) {
                [0, 330, 660].forEach((d, i) => setTimeout(() => {
                  if (my !== token) return;
                  try { AudioEngine.playUrl(ani.chew, { gain: [1.9, 1.75, 1.9][i], rate: [1.0, 1.07, 0.95][i], overlap: true }); } catch (_) {}
                }, d));
              }
            });
          }, 130);
          // ٣) لمعة انتعاش + نطة، والطبق يختفي تاني
          setTimeout(() => {
            if (my !== token) return;
            if (animalBtn) { animalBtn.classList.remove('g2-hop'); void animalBtn.offsetWidth; animalBtn.classList.add('g2-hop'); }
            if (spark) { spark.classList.add('show'); setTimeout(() => { if (spark) spark.classList.remove('show'); }, 750); }
          }, 1250);
          setTimeout(() => { if (my === token && dish) dish.classList.add('is-hidden'); }, 2100);
          // ٤) التعليق المسجّل، بعده صوت الحرف، بعده جولة جديدة
        } else {
          btn.classList.remove('g10-shake'); void btn.offsetWidth; btn.classList.add('g10-shake');
          btn.style.opacity = '0.45'; AudioEngine.play('boing'); g10Tick(targetCh, false);
        }
      }));
      playLetter();
    };
    render();
    g10ActiveCleanup = () => {
      token++;
      if (idleTimer) { clearInterval(idleTimer); idleTimer = null; }
      if (eatTimer) { clearTimeout(eatTimer); eatTimer = null; }
    };
  }
