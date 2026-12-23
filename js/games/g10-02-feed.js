/* ============================================================
   لعبة أطعم الحيوان
   الملف: js/games/g10-02-feed.js
   ============================================================ */
'use strict';
  // ---------- GAME 2: أَطْعِمِ الْحَيَوَانَ (Feed Animal) ----------
  /* جدول الحيوان ← أكله الطبيعي (رسومات حقيقية في assets/art/animals و foods):
       id   مفتاح الحيوان (لجمل التشجيع المسجّلة في audio/voice-feed.js)
       n    اسم الحيوان على الشاشة
       w    مفتاح تسجيل اسم الحيوان في بنك الكلمات المسجّل (NB_WORDS_MAP)
            صوت مسجّل جوه التطبيق، مش تحويل نص لكلام
       food الأكل الطبيعي للحيوان (رسم + اسم للقراءة)
       eat  بصمة صوت الأكل في المحرك (AudioEngine.playEat) */
  const G2_ANIMALS = [
    { id: 'cat',      n: 'الْقِطَّة',  w: 'قِطَّةٌ',  food: { id: 'fish',      n: 'سَمَكَة' }, eat: 'slurp'  },
    { id: 'rabbit',   n: 'الْأَرْنَب', w: 'أَرْنَبٌ', food: { id: 'carrot',    n: 'جَزَر' },   eat: 'crunch' },
    { id: 'bear',     n: 'الدُّب',     w: 'دُبٌّ',    food: { id: 'honey',     n: 'عَسَل' },   eat: 'lick'   },
    { id: 'dog',      n: 'الْكَلْب',   w: 'كَلْبٌ',   food: { id: 'bone',      n: 'عَظْم' },   eat: 'gnaw'   },
    { id: 'horse',    n: 'الْحِصَان',  w: 'حِصَانٌ',  food: { id: 'apple',     n: 'تُفَّاح' }, eat: 'crunch' },
    { id: 'elephant', n: 'الْفِيل',    w: 'فِيلٌ',    food: { id: 'sugarcane', n: 'قَصَب' },   eat: 'heavy'  },
    { id: 'bird',     n: 'الطَّائِر',  w: 'طَائِرٌ',  food: { id: 'seeds',     n: 'حَبّ' },    eat: 'peck'   },
    { id: 'cow',      n: 'الْبَقَرَة', w: 'بَقَرَةٌ', food: { id: 'grass',     n: 'عُشْب' },  eat: 'soft', moo: 'assets/sfx/cow-moo.mp3', chew: 'assets/sfx/cow-chew.mp3' },
    { id: 'mouse',    n: 'الْفَأْر',   w: 'فَأْرٌ',   food: { id: 'cheese',    n: 'جُبْن' },   eat: 'nibble' },
    { id: 'duck',     n: 'الْبَطَّة',  w: 'بَطَّةٌ',  food: { id: 'bread',     n: 'خُبْز' },   eat: 'soft'   },
    { id: 'sheep',    n: 'الْخَرُوف',  w: 'خَرُوفٌ',  food: { id: 'grass',     n: 'عُشْب' },  eat: 'soft'   },
    { id: 'monkey',   n: 'الْقِرْد',   w: '',         food: { id: 'banana',    n: 'مَوْز' },   eat: 'soft'   }
  ];
  // المرحلة الحالية: البقرة بس لحد ما عبدالله يوافق، وبعدها نفس القالب لباقي الحيوانات
  const G2_ACTIVE = G2_ANIMALS.filter(a => a.id === 'cow');
  const g2AnimalSrc = id => 'assets/art/animals/' + id + '.webp';
  const g2FoodSrc = id => 'assets/art/foods/' + id + '.webp';

  /* جملة التشجيع المسجّلة لكل حيوان (audio/voice-feed.js): لو البنك موجود بنشغّلها،
     ولو لسه مش مسجّلة بنرجع false في اللعبة تستخدم التشجيع المسجّل + اسم الحيوان. */
  const g2PlayPraise = (id, onDone) => {
    const map = (typeof G2_PRAISE_MAP !== 'undefined') ? G2_PRAISE_MAP : null;
    if (!map || !map[id] || !map[id].b64) return false;
    try { AudioEngine.playClipData(map[id].b64, map[id].s || 0, map[id].e || 0, onDone); } catch (_) { return false; }
    return true;
  };

  // فتافيت صغيرة وقت القضمة (بصري بس، خفيف)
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

  // الأكل بيطير من الطبق لبق الحيوان (نفس مكانه على الشاشة) وبعدها بينادى onArrive
  const g2FlyFood = (fromEl, toEl, onArrive) => {
    if (!fromEl || !toEl) { if (onArrive) onArrive(); return; }
    const a = fromEl.getBoundingClientRect();
    const b = toEl.getBoundingClientRect();
    const dx = (b.left + b.width / 2) - (a.left + a.width / 2);
    const dy = (b.top + b.height * 0.62) - (a.top + a.height / 2);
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
      if (onArrive) onArrive(mx, my);
    }, 430);
  };

  function launchG2(tier = 'easy') {
    const host = g10OpenStage();
    let score = 0, token = 0, lastAni = null, blinkTimer = null;
    const render = () => {
      const my = ++token;
      if (blinkTimer) { clearInterval(blinkTimer); blinkTimer = null; }
      // مفيش حيوان يتكرر مرتين ورا بعض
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
      const playLetter = (cb) => g10SpeakLock(f => targetForm ? AudioEngine.playHarakat(targetCh, targetForm.key, f) : AudioEngine.playLetterOnly(targetCh, f), cb);
      // اسم الحيوان المسجّل ثم صوت الحرف: "القطة… ن" زي ما المدرّسة بتقول
      const sayAnimalThenLetter = () => {
        try { AudioEngine.cancelSequence(); } catch (_) {}
        let fired = false, guard = null;
        const goLetter = () => {
          if (fired) return;
          fired = true;
          if (guard) clearTimeout(guard);
          if (my === token) playLetter();
        };
        guard = setTimeout(goLetter, 1800);
        const img = host.querySelector('#g2-face');
        if (img) { img.classList.remove('g2-lean'); void img.offsetWidth; img.classList.add('g2-lean'); }
        if (ani.moo) { try { AudioEngine.playUrl(ani.moo, { gain: 1 }, goLetter); } catch (_) { goLetter(); } return; }
        if (!ani.w) { goLetter(); return; }
        try { AudioEngine.playNBWord(ani.w, goLetter); } catch (_) { goLetter(); }
      };
      g10ReplayFn = sayAnimalThenLetter;
      host.innerHTML = `
        <div dir="rtl" class="text-center g2-round">
          <h3 class="text-2xl font-extrabold text-[#831843] mb-2"><img class="g2-title-icon" src="assets/art/animals/rabbit.webp" alt=""> أَطْعِمِ الْحَيَوَانَ</h3>
          ${g10TierBar(tier, launchG2, { easy: '🟢 ٣–٥ سنوات', mid: '🟡 ٥–٦ سنوات', pro: '🔴 الحركات' })}
          <div class="inline-block px-4 py-1 rounded-full bg-[#FCE7F3] border-2 border-[#DB2777] font-extrabold text-sm mb-3">⭐ ${score} • اضغط على ${ani.n} لسماع الصوت</div>
          <div class="g2-stage">
            <button id="g2-animal" type="button" class="g2-animal-btn" aria-label="اسمع صوت ${ani.n}">
              <span class="g2-animal-frame"><img id="g2-face" class="g2-face" src="${g2AnimalSrc(ani.id)}" alt="${ani.n}" draggable="false"></span>
              <span class="g2-listen">🔊 اسْمَعْنِي</span>
              <span id="g2-spark" class="g2-spark" aria-hidden="true">✨</span>
            </button>
            <div class="g2-dish" aria-hidden="true"><img id="g2-food" class="g2-dish-img" src="${g2FoodSrc(ani.food.id)}" alt="${ani.food.n}" draggable="false"></div>
          </div>
          <p class="g2-food-line">أَكْلُ ${ani.n}: <b>${ani.food.n}</b></p>
          <p class="text-sm font-bold text-[#5C4B3F] my-3">أَعْطِ ${ani.n} الطَّبَقَ الَّذِي يَحْمِلُ الصَّوْتَ الصَّحِيحَ!</p>
          <div class="grid grid-cols-3 gap-3 max-w-lg mx-auto">
            ${opts.map((o, idx) => `
              <button type="button" data-i="${idx}" class="g10-card-btn g2-card" style="background:#FFFDF7;">
                <span class="g10-ar text-4xl sm:text-5xl font-black text-[#2E221B]">${o.label}</span>
              </button>`).join('')}
          </div>
        </div>`;
      g10WireTiers(host, t => { tier = t; render(); });
      host.querySelector('#g2-animal').addEventListener('click', sayAnimalThenLetter);
      // رمشة كل ٣–٤ ثواني (انضغاط سريع للصورة)، والتنفس شغال على الحاوية في CSS
      const face0 = host.querySelector('#g2-face');
      blinkTimer = setInterval(() => {
        if (!face0 || !face0.isConnected) { clearInterval(blinkTimer); return; }
        face0.classList.remove('g2-blink'); void face0.offsetWidth; face0.classList.add('g2-blink');
      }, 2800 + Math.random() * 1200);
      let locked = false;
      host.querySelectorAll('[data-i]').forEach(btn => btn.addEventListener('click', () => {
        if (locked) return;
        const o = opts[+btn.dataset.i];
        if (o.ok) {
          /* لحظة المكافأة: ومضة نجوم ← الأكل يطير من الطبق للبق ← ٣ قضمات بصوت مختلف
             لكل حيوان وميل/نطة صغيرة ← لمعة انتعاش ← تشجيع مسجّل ← صوت الحرف ← جولة جديدة هادية */
          locked = true; score++; g10Tick(targetCh, true);
          btn.classList.add('g2-correct');
          const face = host.querySelector('#g2-face');
          const animalBtn = host.querySelector('#g2-animal');
          const spark = host.querySelector('#g2-spark');
          const dish = host.querySelector('.g2-dish');
          try { if (typeof triggerConfetti === 'function') triggerConfetti(18); } catch (_) {}
          if (dish) { dish.classList.add('g2-serve'); dish.classList.add('g2-eaten'); }
          setTimeout(() => {
            if (my !== token) return;
            g2FlyFood(host.querySelector('#g2-food'), animalBtn, () => {
              if (my !== token) return;
              if (face) { face.classList.remove('g2-lean'); void face.offsetWidth; face.classList.add('g2-lean'); }
            });
          }, 120);
          [560, 800, 1040].forEach((delay, i) => setTimeout(() => {
            if (my !== token) return;
            if (face) {
              face.classList.remove('g2-bite'); void face.offsetWidth; face.classList.add('g2-bite');
            }
            if (i === 0) { if (ani.chew) { try { AudioEngine.playUrl(ani.chew, { gain: 1 }); } catch (_) {} } else AudioEngine.playEat(ani.eat); }
            if (i === 2) {
              if (animalBtn) { animalBtn.classList.remove('g2-hop'); void animalBtn.offsetWidth; animalBtn.classList.add('g2-hop'); }
              if (spark) {
                spark.classList.add('show');
                setTimeout(() => { if (spark) spark.classList.remove('show'); }, 750);
              }
            }
          }, delay));
          setTimeout(() => {
            if (my !== token) return;
            let fired = false, guard = null;
            const afterPraise = () => {
              if (fired) return;
              fired = true;
              if (guard) clearTimeout(guard);
              if (my !== token) return;
              playLetter(() => { if (my === token) setTimeout(() => { if (my === token) render(); }, 380); });
            };
            guard = setTimeout(afterPraise, 3600);
            if (g2PlayPraise(ani.id, afterPraise)) return;
            try {
              AudioEngine.playBankClip('t', 'fb_ok', () => {
                if (!ani.w) { afterPraise(); return; }
                try { AudioEngine.playNBWord(ani.w, afterPraise); } catch (_) { afterPraise(); }
              });
            } catch (_) { afterPraise(); }
          }, 1400);
        } else {
          btn.classList.remove('g10-shake'); void btn.offsetWidth; btn.classList.add('g10-shake');
          btn.style.opacity = '0.45'; AudioEngine.play('boing'); g10Tick(targetCh, false); playLetter();
        }
      }));
      sayAnimalThenLetter();
    };
    render();
    g10ActiveCleanup = () => { token++; if (blinkTimer) { clearInterval(blinkTimer); blinkTimer = null; } };
  }
