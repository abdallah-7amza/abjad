/* ============================================================
   أدوات مشتركة لكل الألعاب
   الملف: js/games/shared.js
   ============================================================ */
'use strict';
  // === 9. MINI-GAMES (4 Frustration-Free Games) ===
  let activeGamePromptAudio = null;
  let balloonTimer = null;

  function stopBalloons() {
    if (balloonTimer) { clearInterval(balloonTimer); balloonTimer = null; }
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startGameStage(promptFn) {
    stopBalloons();
    activeGamePromptAudio = promptFn;
    document.getElementById('games-menu').classList.add('hidden');
    document.getElementById('game-stage').classList.remove('hidden');
  }

  document.getElementById('btn-game-exit').addEventListener('click', () => {
    stopBalloons();
    AudioEngine.play('pop');
    document.getElementById('games-menu').classList.remove('hidden');
    document.getElementById('game-stage').classList.add('hidden');
  });
  document.getElementById('btn-game-replay-audio').addEventListener('click', () => {
    AudioEngine.play('pop');
    if (activeGamePromptAudio) activeGamePromptAudio();
  });

  // Game 1: Find the Letter (أين الحرف؟)
