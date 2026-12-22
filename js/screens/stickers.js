/* ============================================================
   ألبوم الملصقات
   الملف: js/screens/stickers.js
   ============================================================ */
'use strict';
  // === 11. STICKER BOOK ===
  function renderStickers() {
    updateHUD();
    const grid = document.getElementById('sticker-grid');
    grid.innerHTML = '';
    STICKERS.forEach(stk => {
      const isPending = state.pendingStickers.includes(stk.id);
      const isUnlocked = state.unlockedStickers.includes(stk.id);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'sb-card p-4 min-h-[120px] flex flex-col items-center justify-center cursor-pointer transition-transform active:scale-95';

      if (isPending) {
        card.classList.add('anim-halo');
        card.style.background = '#FEF3C7';
        card.innerHTML = `<span class="text-6xl anim-bounce">🎁</span><span class="text-sm font-extrabold mt-1">اضغط لفتح!</span>`;
        card.addEventListener('click', () => {
          state.pendingStickers = state.pendingStickers.filter(id => id !== stk.id);
          if (!state.unlockedStickers.includes(stk.id)) state.unlockedStickers.push(stk.id);
          saveState();
          AudioEngine.play('fanfare');
          triggerConfetti(70);
          showToast(`فَتَحْتَ مُلْصَقَ ${stk.label}!`, stk.emoji);
          AudioEngine.playLetterVoice(stk.letter);
          renderStickers();
        });
      } else if (isUnlocked) {
        card.style.background = '#FFFDF7';
        card.innerHTML = `<span class="text-6xl">${stk.emoji}</span><span class="text-base font-extrabold mt-1">${stk.label}</span>`;
        card.addEventListener('click', () => {
          card.classList.remove('anim-bounce');
          void card.offsetWidth;
          card.classList.add('anim-bounce');
          AudioEngine.play('pop');
          AudioEngine.playLetterVoice(stk.letter);
        });
      } else {
        card.style.opacity = '0.7';
        card.style.borderStyle = 'dashed';
        card.innerHTML = `<span class="text-5xl font-extrabold text-[#CDBFA9]">${stk.letter}</span><span class="text-sm font-bold mt-1 text-[#5C4B3F]">حرف ${stk.letter}</span>`;
        card.addEventListener('click', () => {
          AudioEngine.play('boing');
          showToast('لِسَّه فَاضِي — بِنْجَمَّعْ النُّجُوم ونِحُطُّه هِنَا', '✨');
        });
      }
      grid.appendChild(card);
    });
  }
