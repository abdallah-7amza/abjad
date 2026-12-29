/* ============================================================
   لعبة سلة الحركات
   الملف: js/games/g10-03-haraka-catch.js
   ============================================================ */
'use strict';
  // ---------- GAME 3: سَلَّةُ الْحَرَكَاتِ (Haraka Catch) ----------
  function launchG3(tier = 'easy') {
    const host = g10OpenStage();
    let score = 0, combo = 1, hearts = tier === 'easy' ? 99 : 3, drops = [], basketX = 50, rafId = 0, spawnTimer = 0, lastT = 0, alive = true;
    const baseLetter = g10Pick(['ب','ت','س','م','د','ر','ك','ل']);
    const formPool = tier === 'easy' ? g10HarakaForms.slice(0, 3) : tier === 'mid' ? g10HarakaForms.slice(0, 4) : g10HarakaForms.slice(0, 10);
    let target = { ch: baseLetter, form: g10Pick(formPool) };
    const speakTarget = () => g10SpeakLock(cb => AudioEngine.playHarakat(target.ch, target.form.key, cb));
    g10ReplayFn = speakTarget;

    host.innerHTML = `
      <div dir="rtl" class="text-center">
        <h3 class="text-2xl font-extrabold text-[#0C4A6E] mb-2">🧺 سَلَّةُ الْحَرَكَاتِ</h3>
        ${g10TierBar(tier, launchG3, { easy: '🟢 ٤–٥ (بلا خسارة)', mid: '🟡 ٦–٧ سنوات', pro: '🔴 محترف' })}
        <div class="flex justify-center items-center gap-2 flex-wrap mb-2 text-sm font-extrabold">
          <span id="g3-score" class="px-3 py-1 rounded-full bg-[#E0F2FE] border-2 border-[#0284C7]">⭐ 0</span>
          <span id="g3-combo" class="px-3 py-1 rounded-full bg-[#FEF3C7] border-2 border-[#D97706]">×1</span>
          <span id="g3-hearts" class="px-3 py-1 rounded-full bg-[#FCE7F3] border-2 border-[#DB2777]">${tier === 'easy' ? '♾️' : '❤️❤️❤️'}</span>
          <button id="g3-target-btn" type="button" class="px-3 py-1 rounded-full bg-[#0284C7] text-white border-2 border-[#0C4A6E] cursor-pointer">🔊 أَعِدْ الصَّوْتَ</button>
        </div>
        <div id="g3-sky" class="relative mx-auto max-w-lg h-80 rounded-3xl border-4 border-[#0C4A6E] overflow-hidden touch-none select-none" style="background:linear-gradient(180deg,#E0F2FE 0%,#BAE6FD 100%);">
          <div id="g3-drops"></div>
          <div id="g3-basket" class="absolute bottom-2 -translate-x-1/2 w-24 h-12 rounded-2xl bg-[#D97706] border-4 border-[#78350F] flex items-center justify-center text-2xl shadow-md" style="left:50%;">🧺</div>
        </div>
        <p class="text-xs font-bold text-[#5C4B3F] mt-2">اسحب السلة أو المس الشاشة لالتقاط البطاقة المطابقة للصوت!</p>
      </div>`;
    g10WireTiers(host, t => launchG3(t));
    host.querySelector('#g3-target-btn').addEventListener('click', speakTarget);
    const sky = host.querySelector('#g3-sky');
    const dropsLayer = host.querySelector('#g3-drops');
    const basket = host.querySelector('#g3-basket');
    const moveBasket = clientX => {
      const r = sky.getBoundingClientRect();
      basketX = Math.max(12, Math.min(88, ((clientX - r.left) / r.width) * 100));
      basket.style.left = basketX + '%';
    };
    sky.addEventListener('pointerdown', e => moveBasket(e.clientX));
    sky.addEventListener('pointermove', e => { if (e.buttons || e.pointerType === 'touch') moveBasket(e.clientX); });

    const newTarget = () => {
      target = { ch: tier === 'easy' ? baseLetter : g10Pick(g10Chars.slice(0, 20)), form: g10Pick(formPool) };
      speakTarget();
    };
    const spawnDrop = () => {
      if (drops.length >= (tier === 'easy' ? 2 : tier === 'mid' ? 3 : 4)) return;
      const isMatch = Math.random() < 0.48;
      const f = isMatch ? target.form : g10Pick(formPool.filter(x => x.key !== target.form.key));
      const ch = isMatch ? target.ch : (tier === 'easy' ? target.ch : g10Pick(g10Chars.slice(0, 20)));
      const el = document.createElement('div');
      el.className = 'g10-drop-pill';
      const unifiedPro = tier === 'pro';
      el.style.background = unifiedPro ? '#FFFDF7' : f.bg;
      el.style.color = unifiedPro ? '#0F172A' : f.color;
      const laneX = 12 + Math.random() * 76;
      el.style.left = laneX + '%';
      el.style.transform = 'translate(-50%, 0px)';
      el.textContent = ch + f.mark;
      dropsLayer.appendChild(el);
      drops.push({ el, x: laneX, y: -48, speed: tier === 'easy' ? 56 : tier === 'mid' ? 80 : 108, ok: isMatch && ch === target.ch && f.key === target.form.key });
    };
    const updateHud = () => {
      const s = host.querySelector('#g3-score'), c = host.querySelector('#g3-combo'), h = host.querySelector('#g3-hearts');
      if (s) s.textContent = '⭐ ' + arNum(score);
      if (c) c.textContent = '×' + combo;
      if (h) h.textContent = tier === 'easy' ? '♾️' : '❤️'.repeat(Math.max(0, hearts));
    };
    const loop = ts => {
      if (!alive) return;
      if (!lastT) lastT = ts;
      const dt = Math.min(0.05, (ts - lastT) / 1000); lastT = ts;
      spawnTimer -= dt;
      if (spawnTimer <= 0) { spawnDrop(); spawnTimer = tier === 'easy' ? 1.85 : tier === 'mid' ? 1.35 : 1.0; }
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        d.y += d.speed * dt;
        d.el.style.transform = `translate(-50%, ${d.y}px)`;
        if (d.y >= 252 && d.y <= 302 && Math.abs(d.x - basketX) < 18) {
          d.el.remove(); drops.splice(i, 1);
          if (d.ok) {
            score += 10 * combo; combo = Math.min(5, combo + 1); g10Tick(target.ch, true);
            AudioEngine.play('pop');
            basket.classList.remove('g10-pop'); void basket.offsetWidth; basket.classList.add('g10-pop');
            if (score % 30 === 0) newTarget();
          } else {
            combo = 1; AudioEngine.play('wrong'); g10Tick(target.ch, false);
            if (tier !== 'easy') { hearts--; if (hearts <= 0) { alive = false; host.innerHTML = `<div dir="rtl" class="text-center py-8"><div class="text-6xl mb-2">🏁</div><h3 class="text-3xl font-extrabold mb-2">نَتِيجَتُكَ: ${arNum(score)}</h3><button id="g3-retry" type="button" class="sb-btn px-6 py-3 text-xl" style="--btn-bg:#0284C7;--btn-ink:#fff;--btn-lip:#0C4A6E;">الْعَبْ مَرَّةً أُخْرَى</button></div>`; host.querySelector('#g3-retry')?.addEventListener('click', () => launchG3(tier)); return; } }
          }
          updateHud();
        } else if (d.y > 330) {
          d.el.remove(); drops.splice(i, 1);
        }
      }
      rafId = requestAnimationFrame(loop);
    };
    speakTarget();
    rafId = requestAnimationFrame(loop);
    g10ActiveCleanup = () => { alive = false; cancelAnimationFrame(rafId); };
  }
