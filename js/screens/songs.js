/* ============================================================
   شاشة الأغاني
   الملف: js/screens/songs.js
   ============================================================ */
'use strict';
  // === 10. SONGS CINEMA ===
  let activeCinemaUrl = USER_PLAYLIST_URL;
  function renderCinema(activeIdx = -1) {
    const box = document.getElementById('cinema-player-box');
    if (activeIdx === -1) {
      document.getElementById('cinema-title').textContent = 'قائمتك التعليمية الأساسية (يوتيوب)';
      document.getElementById('cinema-channel').textContent = 'تعمل مضمنة مباشرة داخل اللعبة بالكامل';
      activeCinemaUrl = USER_PLAYLIST_URL;
      if (isRestrictedOrigin()) {
        box.innerHTML = `
          <div class="w-full h-full flex flex-col items-center justify-center p-5 text-center gap-3" style="background:linear-gradient(155deg,#2E221B,#4B2E2B);">
            <span class="text-5xl">📺🎵</span>
            <p class="text-white text-xl font-extrabold">قائمتك التعليمية الأساسية جاهزة</p>
            <a href="${USER_PLAYLIST_URL}" target="_blank" rel="noopener noreferrer" class="sb-btn px-6 py-3 text-lg min-h-[54px]" style="--btn-bg:#C94938;--btn-lip:#962E20;--btn-ink:#FFFDF7;">
              ▶ فتح القائمة في YouTube
            </a>
            <p class="text-xs text-[#FDE68A] font-bold max-w-md">
              (الملف مفتوح محلياً بدون رابط https، لذا يُفتح يوتيوب مباشرة لتجنب الخطأ 153)
            </p>
          </div>
        `;
      } else {
        box.innerHTML = `
          <div class="relative w-full h-full">
            <iframe class="w-full h-full border-0" src="https://www.youtube.com/embed/videoseries?list=${USER_PLAYLIST_ID}&rel=0&playsinline=1&iv_load_policy=3&hl=ar" title="قائمة التشغيل التعليمية الأساسية" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
            <a href="${USER_PLAYLIST_URL}" target="_blank" rel="noopener noreferrer"
               class="absolute bottom-2 left-2 bg-[#2E221B]/90 text-[#FDE68A] text-xs font-bold px-3 py-1.5 rounded-full border border-[#FDE68A]">
              لم تعمل القائمة هنا؟ افتحها في YouTube ↗
            </a>
          </div>
        `;
      }
    } else {
      const song = FULL_SONGS[activeIdx];
      document.getElementById('cinema-title').textContent = song.title;
      document.getElementById('cinema-channel').textContent = `القناة: ${song.channel}`;
      activeCinemaUrl = `https://www.youtube.com/watch?v=${song.id}`;
      buildYouTubePoster(box, song.id, song.title, song.channel);
    }

    const list = document.getElementById('songs-playlist');
    list.innerHTML = '';
    FULL_SONGS.forEach((s, i) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `sb-card p-3 text-right cursor-pointer transition-transform hover:-translate-y-1 flex items-center gap-3 ${i === activeIdx ? 'ring-4 ring-[#F7B538]' : ''}`;
      card.innerHTML = `
        <img src="assets/thumbs/${s.id}.jpg" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${s.id}/mqdefault.jpg'" alt="${s.title}" class="w-24 h-16 rounded-xl object-cover border-2 border-[#2E221B] shrink-0" loading="lazy" />
        <div class="min-w-0">
          <div class="text-base font-extrabold line-clamp-2 leading-snug">${s.title}</div>
          <div class="text-sm font-bold text-[#5C4B3F]">${s.channel}</div>
        </div>
      `;
      card.addEventListener('click', () => {
        AudioEngine.play('pop');
        renderCinema(i);
      });
      list.appendChild(card);
    });
  }
  document.getElementById('btn-play-user-playlist').addEventListener('click', () => { AudioEngine.play('pop'); renderCinema(-1); });
  document.getElementById('btn-cinema-open-yt').addEventListener('click', () => { openParentalGate('external_yt', activeCinemaUrl); });
  document.getElementById('btn-cinema-star').addEventListener('click', () => {
    /* نجمة واحدة لكل أغنية — الضغط المتكرر على نفس الأغنية مبيزيدش النجوم.
       المفتاح من رابط الأغنية الشغّالة (activeCinemaUrl)، مش من ترتيبها في القائمة. */
    awardStar(null, null, 'أَحْسَنْتَ فِي الْغِنَاءِ! +١ ⭐', { key: 'song:' + activeCinemaUrl });
    // النجمة والتوست كافيان — بدون صوت آلي
  });
