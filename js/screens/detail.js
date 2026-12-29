/* ============================================================
   شاشة الحرف: الفيديو والبطاقات
   الملف: js/screens/detail.js
   ============================================================ */
'use strict';
  // === 7. LETTER DETAIL + SAFE YOUTUBE POSTER FACADE ===
  function playInteractiveStoryShow(container, letterObj) {
    AudioEngine.play('fanfare');
    const safeLetter = letterObj || LETTERS[currentLetterIdx];
    const frames = [
      { top: safeLetter.ch, mid: safeLetter.name, sub: `تَعَرَّفْ عَلَى حَرْفِ ${safeLetter.name}!`, speech: `هذا حرف ${safeLetter.name}!` },
      { top: safeLetter.emoji, mid: safeLetter.word, sub: `${safeLetter.ch} ... ${safeLetter.word}`, speech: `${safeLetter.name}... ${safeLetter.word}` },
      { top: `${safeLetter.ch} ${safeLetter.emoji}`, mid: safeLetter.phrase, sub: `رَدِّدْ مَعِي: ${safeLetter.phrase}`, speech: safeLetter.phrase }
    ];
    let step = 0;
    function renderFrame() {
      const f = frames[step];
      container.innerHTML = `
        <div class="w-full h-full flex flex-col items-center justify-center p-4 text-center relative" style="background:linear-gradient(160deg, ${safeLetter.bg}, #FFFDF7);">
          <div class="text-7xl sm:text-8xl font-extrabold anim-bounce mb-2" style="color:${safeLetter.color};">${f.top}</div>
          <div class="text-3xl sm:text-4xl font-extrabold text-[#2E221B] arabic-word">${f.mid}</div>
          <p class="text-base sm:text-lg font-bold text-[#5C4B3F] mt-1">${f.sub}</p>
          <div class="flex items-center gap-2 mt-4">
            <button type="button" class="story-prev sb-btn px-3 py-1.5 text-sm min-h-[42px]" style="--btn-bg:#FCEAD2;--btn-lip:#C9A882;">→ السابق</button>
            <button type="button" class="story-next sb-btn px-4 py-1.5 text-sm min-h-[42px]" style="--btn-bg:#F7B538;--btn-lip:#D48814;">${step < 2 ? 'التالي ←' : 'إعادة 🔄'}</button>
          </div>
          <div class="flex gap-2 mt-3">${frames.map((_, i) => `<span class="w-3 h-3 rounded-full border border-[#2E221B]" style="background:${i === step ? '#F7B538' : '#FFFDF7'}"></span>`).join('')}</div>
        </div>
      `;
      AudioEngine.playLetterVoice(safeLetter.ch);
      container.querySelector('.story-prev').addEventListener('click', () => {
        step = (step + frames.length - 1) % frames.length;
        renderFrame();
      });
      container.querySelector('.story-next').addEventListener('click', () => {
        step = (step + 1) % frames.length;
        renderFrame();
      });
    }
    renderFrame();
  }

  function isRestrictedOrigin() {
    const p = (window.location && window.location.protocol) || '';
    return p === 'file:' || p === 'content:' || p === 'about:' || p === 'data:' || p === 'blob:';
  }

  function buildYouTubePoster(container, videoId, title, channel, onPlay, letterObj = null) {
    const validId = /^[A-Za-z0-9_-]{11}$/.test(videoId) ? videoId : '';
    const watchUrl = validId ? `https://www.youtube.com/watch?v=${validId}` : USER_PLAYLIST_URL;
    // الصورة المصغّرة محليّة (تعمل أوفلاين)، وإن لم توجد نرجع لنسخة الإنترنت
    const thumb = validId ? `assets/thumbs/${validId}.jpg` : '';
    const thumbRemote = validId ? `https://i.ytimg.com/vi/${validId}/hqdefault.jpg` : '';
    container.innerHTML = `
      <div class="relative w-full h-full bg-[#1E293B] overflow-hidden">
        ${thumb ? `<img src="${thumb}" alt="${title}" class="w-full h-full object-cover opacity-75" loading="lazy" onerror="this.onerror=null;this.src='${thumbRemote}'" />` : ''}
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20 flex flex-col items-center justify-center gap-3 p-3 text-center">
          <div class="flex flex-wrap items-center justify-center gap-2">
            <button type="button" class="yt-embed-btn sb-btn px-4 py-2.5 text-base sm:text-lg min-h-[52px]" style="--btn-bg:#C94938;--btn-lip:#962E20;--btn-ink:#FFFDF7;">
              ▶ تشغيل الفيديو
            </button>
            ${letterObj ? `<button type="button" class="yt-story-btn sb-btn px-4 py-2.5 text-base sm:text-lg min-h-[52px]" style="--btn-bg:#F7B538;--btn-lip:#D48814;">✨ عرض تفاعلي بالصوت</button>` : ''}
          </div>
          <span class="text-white text-sm sm:text-base font-bold drop-shadow">${channel}</span>
          <a href="${watchUrl}" target="_blank" rel="noopener noreferrer" class="text-xs sm:text-sm font-bold text-[#FDE68A] underline hover:text-white">
            إذا لم يعمل المشغّل هنا، افتح الفيديو مباشرة على YouTube ↗
          </a>
        </div>
      </div>
    `;
    const embedBtn = container.querySelector('.yt-embed-btn');
    if (embedBtn && validId) {
      embedBtn.addEventListener('click', () => {
        AudioEngine.play('pop');
        if (isRestrictedOrigin()) {
          window.open(watchUrl, '_blank', 'noopener,noreferrer');
          return;
        }
        const embedUrl = `https://www.youtube.com/embed/${validId}?rel=0&playsinline=1&iv_load_policy=3&hl=ar`;
        container.innerHTML = `
          <div class="relative w-full h-full">
            <iframe
              class="w-full h-full border-0"
              src="${embedUrl}"
              title="${title}"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
              allowfullscreen
              referrerpolicy="strict-origin-when-cross-origin"
            ></iframe>
            <a href="${watchUrl}" target="_blank" rel="noopener noreferrer"
               class="absolute bottom-2 left-2 bg-[#2E221B]/90 text-[#FDE68A] text-xs font-bold px-3 py-1.5 rounded-full border border-[#FDE68A]">
              لم يعمل؟ افتح في YouTube ↗
            </a>
          </div>
        `;
        if (onPlay) onPlay();
      });
    }
    const storyBtn = container.querySelector('.yt-story-btn');
    if (storyBtn && letterObj) {
      storyBtn.addEventListener('click', () => playInteractiveStoryShow(container, letterObj));
    }
  }

  let currentPendingYtUrl = '';
  function openLetterDetail(idx) {
    currentLetterIdx = (idx + LETTERS.length) % LETTERS.length;
    const l = LETTERS[currentLetterIdx];
    showScreen('detail');

    document.getElementById('detail-badge-letter').textContent = l.ch;
    document.getElementById('detail-badge-name').textContent = l.name;
    document.getElementById('detail-hero-letter').textContent = l.ch;
    document.getElementById('detail-hero-letter').style.color = l.color;
    document.getElementById('detail-letter-name').textContent = l.name;
    document.getElementById('detail-emoji').textContent = l.emoji;
    document.getElementById('detail-word').textContent = l.word;
    document.getElementById('detail-phrase').textContent = l.phrase;
    document.getElementById('detail-word-card').style.background = l.bg;
    document.getElementById('video-title-label').textContent = `فيديو حرف ${l.name}`;
    document.getElementById('video-channel-label').textContent = `المصدر: ${l.ytCh}`;
    currentPendingYtUrl = `https://www.youtube.com/watch?v=${l.yt}`;

    buildYouTubePoster(
      document.getElementById('video-stage'),
      l.yt,
      `فيديو حرف ${l.name}`,
      l.ytCh,
      null,
      l
    );

    /* الكتاب الناطق في صفحة الحرف: الحرف والكلمة والجملة كل واحد بيتكلم لوحده */
    if (typeof bookSay === 'function') {
      const heroEl = document.getElementById('detail-hero-letter');
      const wordEl = document.getElementById('detail-word');
      const emojiEl = document.getElementById('detail-emoji');
      if (heroEl) { heroEl.classList.remove('sayable'); bookSay(heroEl, l.name, () => AudioEngine.playLetterVoice(l.ch)); }
      if (wordEl) { wordEl.classList.remove('sayable'); if (bookCanWord(l.word)) bookSay(wordEl, l.word, () => AudioEngine.playNBWord(l.word)); }
      if (emojiEl) { emojiEl.classList.remove('sayable'); if (bookCanWord(l.word)) bookSay(emojiEl, l.word, () => AudioEngine.playNBWord(l.word)); }
    }
    renderFormsCards(document.getElementById('detail-forms-grid'), l.ch);
    setupTracingCanvas('tracing-canvas', l.ch);
    document.getElementById('trace-feedback').textContent = '';
    setDetailStep(1);
    AudioEngine.playLetterVoice(l.ch);
    HandGuide.pointAt(document.getElementById('btn-detail-speak'), 3000);
  }

  document.getElementById('btn-prev-letter').addEventListener('click', () => { AudioEngine.play('pop'); openLetterDetail(currentLetterIdx - 1); });
  document.getElementById('btn-next-letter').addEventListener('click', () => { AudioEngine.play('pop'); openLetterDetail(currentLetterIdx + 1); });
  document.getElementById('btn-detail-speak').addEventListener('click', (e) => {
    e.stopPropagation();
    const l = LETTERS[currentLetterIdx];
    AudioEngine.playLetterVoice(l.ch);
    setDetailStep(2);
    HandGuide.pointAt(document.getElementById('btn-video-star'), 3800);
  });
  document.getElementById('detail-word-card').addEventListener('click', () => {
    const l = LETTERS[currentLetterIdx];
    AudioEngine.playLetterVoice(l.ch);
  });
  document.getElementById('btn-toggle-playlist').addEventListener('click', () => {
    AudioEngine.play('pop');
    const stage = document.getElementById('video-stage');
    if (isRestrictedOrigin()) {
      window.open(USER_PLAYLIST_URL, '_blank', 'noopener,noreferrer');
      return;
    }
    stage.innerHTML = `
      <div class="relative w-full h-full">
        <iframe class="w-full h-full border-0" src="https://www.youtube.com/embed/videoseries?list=${USER_PLAYLIST_ID}&rel=0&playsinline=1&iv_load_policy=3&hl=ar" title="قائمة التشغيل التعليمية الأساسية" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
        <a href="${USER_PLAYLIST_URL}" target="_blank" rel="noopener noreferrer"
           class="absolute bottom-2 left-2 bg-[#2E221B]/90 text-[#FDE68A] text-xs font-bold px-3 py-1.5 rounded-full border border-[#FDE68A]">
          لم تعمل القائمة؟ افتح في YouTube ↗
        </a>
      </div>
    `;
    document.getElementById('video-title-label').textContent = 'قائمتك التعليمية الأساسية';
    document.getElementById('video-channel-label').textContent = 'مضمنة مباشرة من يوتيوب';
    currentPendingYtUrl = USER_PLAYLIST_URL;
    showToast('تَمَّ تَشْغِيلُ قَائِمَتِكَ التَّعْلِيمِيَّةِ الْأَسَاسِيَّة', '📺');
  });

  document.getElementById('btn-video-star').addEventListener('click', () => {
    const l = LETTERS[currentLetterIdx];
    setDetailStep(3);
    HandGuide.pointAt(document.getElementById('tracing-canvas'), 2800);
    awardStar(l.ch, 'video', `مُمْتَاز! شَاهَدْتَ حَرْفَ ${l.name}!`);
    // السؤال ظاهر مكتوباً داخل المشغّل — لا حاجة لصوت آلي
    // Quick Active Recall mini-quiz overlay inside video stage
    const others = shuffle(LETTERS.filter(x => x.ch !== l.ch)).slice(0, 2);
    const opts = shuffle([l, ...others]);
    const stage = document.getElementById('video-stage');
    stage.innerHTML = `
      <div class="w-full h-full bg-[#FFF8EC] p-3 flex flex-col items-center justify-center text-center">
        <p class="text-xl sm:text-2xl font-extrabold text-[#2E221B] mb-3">🧠 تَذَكَّرْ! أَيُّ صُورَةٍ تَبْدَأُ بِحَرْفِ <span style="color:${l.color}">${l.name}</span>؟</p>
        <div class="grid grid-cols-3 gap-3 w-full max-w-md">
          ${opts.map(o => `
            <button type="button" data-rec="${o.ch}" class="recall-btn sb-card p-3 flex flex-col items-center justify-center cursor-pointer active:scale-95" style="background:${o.bg};">
              <span class="text-6xl sm:text-7xl leading-none">${o.emoji}</span>
              <span class="text-sm font-bold text-[#2E221B] mt-1">${o.word}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;
    stage.querySelectorAll('.recall-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.rec === l.ch) {
          awardStar(l.ch, 'game', `ذَكِيٌّ جِدّاً! ${l.ch} ${l.word}`);
          setTimeout(() => AudioEngine.playLetterVoice(l.ch), 300);
          buildYouTubePoster(stage, l.yt, `فيديو حرف ${l.name}`, l.ytCh);
        } else {
          btn.classList.add('anim-wiggle');
          AudioEngine.play('boing');
          showToast(`جَرِّبْ مَرَّةً أُخْرَى! نَبْحَثُ عَنْ حَرْفِ ${l.name}`, '🔁');
        }
      });
    });
  });
  document.getElementById('btn-open-yt-gated').addEventListener('click', () => {
    openParentalGate('external_yt', currentPendingYtUrl);
  });
