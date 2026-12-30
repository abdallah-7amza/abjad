/* ============================================================
   محرك الصوت
   الملف: js/core-audio.js
   ============================================================ */
'use strict';

  // === 3. WEB AUDIO API + ARABIC SPEECH ENGINE (High-Volume, Cross-Browser Safe) ===
  const AudioEngine = (() => {
    let ctx = null;
    let masterGain = null;
    let noiseBuffer = null;
    let selectedVoice = null;
    let speechToken = 0;
    let unlocked = false;
    let duckTimer = null;
    let warnedNoArabicVoice = false;

    function resolveVoice() {
      if (!('speechSynthesis' in window)) return null;
      const voices = window.speechSynthesis.getVoices() || [];
      const norm = v => (v.lang || '').toLowerCase().replace('_', '-');
      selectedVoice =
        voices.find(v => norm(v) === 'ar-eg' && v.localService) ||
        voices.find(v => norm(v) === 'ar-eg') ||
        voices.find(v => norm(v) === 'ar-sa') ||
        voices.find(v => norm(v).startsWith('ar')) || null;
      return selectedVoice;
    }
    if ('speechSynthesis' in window) {
      resolveVoice();
      window.speechSynthesis.addEventListener?.('voiceschanged', resolveVoice);
    }

    function ensureCtx() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
        masterGain = ctx.createGain();
        masterGain.gain.value = state.muted ? 0.0001 : 0.92;
        const limiter = ctx.createDynamicsCompressor();
        limiter.threshold.value = -8;
        limiter.knee.value = 10;
        limiter.ratio.value = 8;
        limiter.attack.value = 0.003;
        limiter.release.value = 0.12;
        masterGain.connect(limiter);
        limiter.connect(ctx.destination);
        noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
        const data = noiseBuffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      }
      if (!unlocked) {
        unlocked = true;
        try {
          if ('audioSession' in navigator) navigator.audioSession.type = 'playback';
        } catch (_) {}
        try {
          // 1-sample silent buffer unlock for iOS Safari / WebKit
          const silent = ctx.createBuffer(1, 1, 22050);
          const s = ctx.createBufferSource();
          s.buffer = silent;
          s.connect(ctx.destination);
          s.start(0);
        } catch (_) {}
      }
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function restoreGain() {
      clearTimeout(duckTimer);
      if (ctx && masterGain) {
        masterGain.gain.setTargetAtTime(state.muted ? 0.0001 : 0.92, ctx.currentTime, 0.02);
      }
    }

    function setMuted(m) {
      state.muted = m;
      saveState();
      if (ctx && masterGain) {
        masterGain.gain.setTargetAtTime(m ? 0.0001 : 0.92, ctx.currentTime, 0.015);
      }
      if (m && 'speechSynthesis' in window) {
        try { window.speechSynthesis.cancel(); } catch (_) {}
      }
      const btn = document.getElementById('btn-mute');
      if (btn) {
        btn.textContent = m ? '🔇' : '🔊';
        btn.setAttribute('aria-checked', String(!m));
        btn.style.setProperty('--btn-bg', m ? '#C94938' : '#1E7091');
      }
    }

    function scheduleTone(c, freqStart, freqEnd, dur, type = 'triangle', peak = 0.42, delay = 0) {
      const t0 = c.currentTime + delay;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(40, freqStart), t0);
      if (freqEnd && freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t0 + dur * 0.78);
      }
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.linearRampToValueAtTime(peak, t0 + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(t0);
      osc.stop(t0 + dur + 0.04);
    }

    let lastSparkle = 0;
    function play(kind, progress = 0) {
      if (state.muted) return;
      const c = ensureCtx();
      if (!c) return;
      const trigger = () => {
        if (kind === 'pop') {
          scheduleTone(c, 320, 680, 0.09, 'triangle', 0.42);
        } else if (kind === 'chime') {
          scheduleTone(c, 523.25, 523.25, 0.28, 'triangle', 0.40, 0.00);
          scheduleTone(c, 659.25, 659.25, 0.28, 'triangle', 0.40, 0.075);
          scheduleTone(c, 783.99, 783.99, 0.28, 'triangle', 0.40, 0.15);
          scheduleTone(c, 1046.50, 1046.50, 0.48, 'triangle', 0.45, 0.225);
        } else if (kind === 'balloon') {
          if (noiseBuffer) {
            const src = c.createBufferSource();
            src.buffer = noiseBuffer;
            const filter = c.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(1400, c.currentTime);
            filter.Q.value = 1.0;
            const g = c.createGain();
            g.gain.setValueAtTime(0.001, c.currentTime);
            g.gain.linearRampToValueAtTime(0.55, c.currentTime + 0.003);
            g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.075);
            src.connect(filter);
            filter.connect(g);
            g.connect(masterGain);
            src.start();
            src.stop(c.currentTime + 0.09);
          }
          scheduleTone(c, 220, 65, 0.10, 'sine', 0.48);
        } else if (kind === 'boing') {
          scheduleTone(c, 330, 210, 0.30, 'triangle', 0.35);
        } else if (kind === 'sparkle') {
          const now = performance.now();
          if (now - lastSparkle < 55) return;
          lastSparkle = now;
          const pool = [1046.5, 1174.66, 1318.51, 1567.98, 1760, 2093];
          const idx = Math.min(5, Math.max(0, Math.floor(progress * 6)));
          scheduleTone(c, pool[idx], pool[idx] * 1.02, 0.13, 'sine', 0.25);
        } else if (kind === 'fanfare') {
          scheduleTone(c, 523.25, 523.25, 0.16, 'triangle', 0.40, 0.00);
          scheduleTone(c, 659.25, 659.25, 0.16, 'triangle', 0.40, 0.13);
          scheduleTone(c, 783.99, 783.99, 0.16, 'triangle', 0.40, 0.26);
          scheduleTone(c, 1046.5, 1046.5, 0.72, 'triangle', 0.48, 0.40);
          scheduleTone(c, 1318.5, 1318.5, 0.35, 'sine', 0.28, 0.55);
        }
      };
      if (c.state === 'suspended') {
        c.resume().then(trigger).catch(() => {});
      } else {
        trigger();
      }
    }

    function speak(text) {
      // مفيش أي تحويل نص لكلام في المتصفح: كل اللي بيتسمع من التسجيلات المسجلة
      announce(text);
    }

    const decodedParts = {};
    let decodedOrders = null;
    let decodingPromise = null;
    let activeVoiceSrc = null;

    function base64ToArrayBuffer(b64) {
      const bin = atob(b64);
      const len = bin.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
      return bytes.buffer;
    }

    function preloadVoices() {
      const c = ensureCtx();
      if (!c) return Promise.resolve();
      if (decodingPromise) return decodingPromise;
      decodingPromise = Promise.all(
        Object.keys(VOICE_PARTS_B64).map(async (k) => {
          try {
            const buf = base64ToArrayBuffer(VOICE_PARTS_B64[k]);
            decodedParts[k] = await c.decodeAudioData(buf);
          } catch (err) {
            console.warn('Voice decode error part', k, err);
          }
        })
      ).then(async () => {
        try {
          const obuf = base64ToArrayBuffer(ORDERS_B64);
          decodedOrders = await c.decodeAudioData(obuf);
        } catch (err) {
          console.warn('Orders decode error', err);
        }
      });
      return decodingPromise;
    }

    let voiceSeqToken = 0;
    let voiceSeqTimer = null;

    function cancelSequence() {
      voiceSeqToken++;
      if (voiceSeqTimer) { clearTimeout(voiceSeqTimer); voiceSeqTimer = null; }
      if (activeVoiceSrc) {
        try { activeVoiceSrc.onended = null; activeVoiceSrc.stop(); } catch (_) {}
        activeVoiceSrc = null;
      }
    }

    function playLetterVoice(letterCh, playPopAfter = false, onDone = null) {
      if (state.muted) { if (onDone) setTimeout(onDone, 180); return; }
      const info = VOICE_MAP[letterCh];
      if (!info) { if (onDone) setTimeout(onDone, 120); return; }
      const c = ensureCtx();
      if (!c) { if (onDone) setTimeout(onDone, 120); return; }
      const afterTeacher = withChorusAfter('lnc', letterCh, onDone);
      const run = () => {
        const buf = decodedParts[String(info.p)];
        if (!buf) {
          preloadVoices().then(() => {
            const ready = decodedParts[String(info.p)];
            if (ready && !state.muted) startSlice(c, ready, info, afterTeacher);
            else if (onDone) onDone();
          });
          return;
        }
        startSlice(c, buf, info, afterTeacher);
      };
      if (c.state === 'suspended') {
        c.resume().then(run).catch(() => { if (onDone) onDone(); });
      } else {
        run();
      }
      if (playPopAfter) play('pop');
    }

    /* ============================================================
       تشغيل مقطع من بنك صوتي كامل (sprite) بالثانية
       playSlice('voice-letters', 0, 0, 0.73)
       ============================================================ */
    const SLICE_BANKS = {
      'voice-words':   () => (typeof NB_WORDS_PARTS_B64 !== 'undefined' ? NB_WORDS_PARTS_B64 : null),
      'voice-harakat': () => (typeof HARAKAT_PARTS_B64 !== 'undefined' ? HARAKAT_PARTS_B64 : null),
      'voice-letters': () => (typeof VOICE_PARTS_B64 !== 'undefined' ? VOICE_PARTS_B64 : null),
      'voice-level2':  () => (typeof L2_SENT_PARTS_B64 !== 'undefined' ? L2_SENT_PARTS_B64 : null)
    };
    const sliceCache = new Map();
    function sliceBankParts(name) {
      const f = SLICE_BANKS[name];
      if (!f) return null;
      const parts = f();
      if (!parts) return null;
      /* بنك الحروف بيجي ككائن {"0": "...", "1": "..."} والباقي مصفوفة */
      const n = Array.isArray(parts) ? parts.length : Object.keys(parts).length;
      return n ? parts : null;
    }
    function sliceHas(sprite, part) {
      const parts = sliceBankParts(sprite);
      if (!parts) return false;
      const i = Number(part) || 0;
      return i >= 0 && i < parts.length && !!parts[i];
    }
    function playSlice(sprite, part, t0, t1, onDone = null) {
      if (state.muted) { if (onDone) setTimeout(onDone, 90); return false; }
      const parts = sliceBankParts(sprite);
      const i = Number(part) || 0;
      if (!parts || !parts[i]) { if (onDone) setTimeout(onDone, 60); return false; }
      const c = ensureCtx();
      if (!c) { if (onDone) setTimeout(onDone, 60); return false; }
      const key = sprite + '#' + i;
      const s0 = Math.max(0, Number(t0) || 0);
      const s1 = Math.max(s0 + 0.05, Number(t1) || (s0 + 0.6));
      const run = (buf) => {
        if (!buf || state.muted) { if (onDone) setTimeout(onDone, 60); return; }
        startSlice(c, buf, { s: s0, e: Math.min(s1, buf.duration) }, onDone);
      };
      if (sliceCache.has(key)) { run(sliceCache.get(key)); return true; }
      c.decodeAudioData(base64ToArrayBuffer(parts[i]))
        .then((buf) => { sliceCache.set(key, buf); run(buf); })
        .catch((err) => { console.warn('Slice decode error', key, err); if (onDone) setTimeout(onDone, 60); });
      return true;
    }

    function startSlice(c, buffer, info, onDone = null) {
      let finished = false;
      let fallbackTimer = null;
      const done = () => {
        if (finished) return;
        finished = true;
        if (fallbackTimer) { clearTimeout(fallbackTimer); fallbackTimer = null; }
        if (onDone) onDone();
      };
      try {
        if (activeVoiceSrc) {
          try { activeVoiceSrc.onended = null; activeVoiceSrc.stop(); } catch (_) {}
          activeVoiceSrc = null;
        }
        const src = c.createBufferSource();
        src.buffer = buffer;
        const g = c.createGain();
        const dur = Math.max(0.32, Math.min(buffer.duration - info.s, info.e - info.s));
        const now = c.currentTime;
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(1.28, now + 0.025);
        g.gain.setValueAtTime(1.28, Math.max(now + 0.04, now + dur - 0.05));
        g.gain.exponentialRampToValueAtTime(0.001, now + dur);
        src.connect(g);
        g.connect(masterGain);
        src.start(now, Math.max(0, info.s), dur);
        activeVoiceSrc = src;
        src.onended = () => {
          if (activeVoiceSrc === src) activeVoiceSrc = null;
          done();
        };
        // Safety fallback in case a mobile WebView drops onended
        fallbackTimer = setTimeout(done, Math.ceil(dur * 1000) + 220);
      } catch (err) {
        console.warn('Voice slice play error', err);
        done();
      }
    }

    // Override smart speak(): if text mentions a specific letter, always play the real human voice!
    const _ttsSpeak = speak;
    function smartSpeak(text, letterCh = null) {
      if (letterCh && VOICE_MAP[letterCh]) {
        announce(text);
        playLetterVoice(letterCh);
        return;
      }
      _ttsSpeak(text);
    }

    function playOrder(orderKey, onDone = null) {
      if (state.muted) { if (onDone) setTimeout(onDone, 180); return; }
      const info = ORDERS_MAP[orderKey];
      if (!info) { if (onDone) setTimeout(onDone, 120); return; }
      const c = ensureCtx();
      if (!c) { if (onDone) setTimeout(onDone, 120); return; }
      const run = () => {
        if (!decodedOrders) {
          preloadVoices().then(() => {
            if (decodedOrders && !state.muted) startSlice(c, decodedOrders, info, onDone);
            else if (onDone) onDone();
          });
          return;
        }
        startSlice(c, decodedOrders, info, onDone);
      };
      if (c.state === 'suspended') c.resume().then(run).catch(() => { if (onDone) onDone(); });
      else run();
    }

    // Strict, exact-end audio sequencer: waits for every clip's real onended before advancing!
    function playSequence(steps, onComplete = null) {
      cancelSequence();
      const myToken = voiceSeqToken;
      let idx = 0;
      const runNext = () => {
        if (myToken !== voiceSeqToken) return;
        if (idx >= steps.length) {
          if (onComplete) onComplete();
          return;
        }
        const st = steps[idx++];
        if (!st) { runNext(); return; }
        if (st.onStart) st.onStart();
        if (st.type === 'order') {
          playOrder(st.key, runNext);
        } else if (st.type === 'letter') {
          playLetterVoice(st.ch, false, runNext);
        } else if (st.type === 'letterOnly') {
          playLetterOnlySmart(st.ch, runNext);
        } else if (st.type === 'harakat') {
          playHarakat(st.ch, st.form, runNext);
        } else if (st.type === 'nbWord') {
          playNBWordSmart(st.word, runNext);
        } else if (st.type === 'sfx') {
          play(st.name);
          voiceSeqTimer = setTimeout(runNext, st.ms || 180);
        } else if (st.type === 'pause') {
          voiceSeqTimer = setTimeout(runNext, st.ms || 200);
        } else if (st.type === 'fn') {
          if (st.run) st.run();
          runNext();
        } else {
          runNext();
        }
      };
      runNext();
      return () => { if (myToken === voiceSeqToken) cancelSequence(); };
    }

    const decodedHarakatParts = {};
    const harakatDecoding = {};

    function ensureHarakatPart(partIdx) {
      const k = String(partIdx);
      if (decodedHarakatParts[k]) return Promise.resolve(decodedHarakatParts[k]);
      if (harakatDecoding[k]) return harakatDecoding[k];
      const c = ensureCtx();
      if (!c) return Promise.resolve(null);
      harakatDecoding[k] = (async () => {
        try {
          const buf = base64ToArrayBuffer(HARAKAT_PARTS_B64[partIdx]);
          decodedHarakatParts[k] = await c.decodeAudioData(buf);
          return decodedHarakatParts[k];
        } catch (err) {
          console.warn('Harakat decode error part', partIdx, err);
          return null;
        }
      })();
      return harakatDecoding[k];
    }

    function playHarakat(letterCh, formKey, onEnd = null) {
      if (state.muted) { if (onEnd) setTimeout(onEnd, 350); return; }
      const entry = HARAKAT_MAP[letterCh] && HARAKAT_MAP[letterCh][formKey];
      if (!entry) { if (onEnd) setTimeout(onEnd, 350); return; }
      const [partIdx, s_t, e_t] = entry;
      const c = ensureCtx();
      if (!c) { if (onEnd) setTimeout(onEnd, 350); return; }
      const run = () => {
        ensureHarakatPart(partIdx).then((buf) => {
          if (!buf || state.muted) { if (onEnd) setTimeout(onEnd, 200); return; }
          try {
            if (activeVoiceSrc) { try { activeVoiceSrc.stop(); } catch (_) {} activeVoiceSrc = null; }
            const src = c.createBufferSource();
            src.buffer = buf;
            const g = c.createGain();
            const dur = Math.max(0.28, Math.min(buf.duration - s_t, e_t - s_t));
            const now = c.currentTime;
            g.gain.setValueAtTime(0.001, now);
            g.gain.linearRampToValueAtTime(1.32, now + 0.025);
            g.gain.setValueAtTime(1.32, Math.max(now + 0.04, now + dur - 0.05));
            g.gain.exponentialRampToValueAtTime(0.001, now + dur);
            src.connect(g);
            g.connect(masterGain);
            src.start(now, Math.max(0, s_t), dur);
            activeVoiceSrc = src;
            src.onended = () => {
              if (activeVoiceSrc === src) activeVoiceSrc = null;
              if (onEnd) onEnd();
            };
          } catch (err) {
            console.warn('Harakat play error', err);
            if (onEnd) setTimeout(onEnd, 250);
          }
        });
      };
      if (c.state === 'suspended') c.resume().then(run).catch(() => { if (onEnd) onEnd(); });
      else run();
    }

    const LETTER_NAMES_MAP = {"أ":[0,0.73],"ب":[1.57,2.23],"ت":[3.43,4.17],"ث":[5.09,5.93],"ج":[6.71,7.59],"ح":[8.39,9.23],"خ":[10.01,10.93],"د":[11.65,12.41],"ذ":[13.19,14.05],"ر":[14.79,15.59],"ز":[16.21,16.97],"س":[17.73,18.63],"ش":[19.27,20.17],"ص":[20.83,21.75],"ض":[22.43,23.25],"ط":[24.01,24.77],"ظ":[25.39,26.23],"ع":[26.81,27.65],"غ":[28.27,29.07],"ف":[29.75,30.59],"ق":[31.29,32.05],"ك":[32.75,33.47],"ل":[34.13,34.93],"م":[35.65,36.47],"ن":[37.21,38.01],"ه":[38.71,39.29],"و":[39.99,40.79],"ي":[41.43,42.12]};
    let decodedLetterNames = null;
    let letterNamesDecoding = null;

    function ensureLetterNames() {
      if (decodedLetterNames) return Promise.resolve(decodedLetterNames);
      if (letterNamesDecoding) return letterNamesDecoding;
      const c = ensureCtx();
      if (!c) return Promise.resolve(null);
      letterNamesDecoding = (async () => {
        try {
          const buf = base64ToArrayBuffer(LETTER_NAMES_B64);
          decodedLetterNames = await c.decodeAudioData(buf);
          return decodedLetterNames;
        } catch (err) {
          console.warn('Letter names decode error', err);
          return null;
        }
      })();
      return letterNamesDecoding;
    }

    function playLetterOnly(letterCh, onDone = null) {
      if (state.muted) { if (onDone) setTimeout(onDone, 160); return; }
      const pair = LETTER_NAMES_MAP[letterCh];
      if (!pair) { playLetterVoice(letterCh, false, onDone); return; }
      const c = ensureCtx();
      if (!c) { if (onDone) setTimeout(onDone, 120); return; }
      const run = () => {
        ensureLetterNames().then((buf) => {
          if (!buf || state.muted) { if (onDone) setTimeout(onDone, 120); return; }
          startSlice(c, buf, { s: pair[0], e: pair[1] }, onDone);
        });
      };
      if (c.state === 'suspended') c.resume().then(run).catch(() => { if (onDone) onDone(); });
      else run();
    }

    const NB_WORDS_MAP = {"أَمَرَ":[0,0,0.87],"أَخَذَ":[0,1.63,2.63],"أَكَلَ":[0,3.33,4.25],"بَدَأَ":[0,4.79,5.87],"ثَبَتَ":[0,6.55,7.43],"جَلَسَ":[0,8.07,9.13],"حَصَدَ":[0,9.71,10.77],"خَرَجَ":[0,11.35,12.37],"دَخَلَ":[0,12.99,14.01],"ذَهَبَ":[0,14.63,15.71],"رَزَقَ":[0,16.33,17.29],"زَرَعَ":[0,17.93,18.93],"سَأَلَ":[0,19.47,20.49],"شَكَرَ":[0,21.03,22.03],"صَدَقَ":[0,22.61,23.59],"ضَرَبَ":[0,24.17,25.21],"طَلَبَ":[0,25.85,26.73],"ظَلَمَ":[0,27.33,28.39],"عَبَدَ":[0,28.95,29.99],"غَفَرَ":[0,30.57,31.59],"فَتَحَ":[0,32.21,33.09],"قَرَأَ":[0,33.71,34.59],"كَتَبَ":[0,35.25,36.13],"مَسَحَ":[0,36.67,37.69],"نَظَرَ":[0,38.21,39.19],"هَبَطَ":[0,39.71,40.71],"وَهَبَ":[0,41.19,42.31],"يَسَرَ":[0,42.81,43.81],"شَرِبَ":[0,44.41,45.35],"سَمِعَ":[0,45.87,46.89],"لَعِبَ":[0,47.41,48.43],"فَرِحَ":[0,49.09,49.93],"عَلِمَ":[0,50.45,51.49],"حَفِظَ":[0,51.97,52.95],"ضَحِكَ":[0,53.49,54.51],"رَكِبَ":[0,55.01,55.99],"قَبِلَ":[0,56.57,57.47],"لَبِسَ":[0,57.91,59.02],"كَرُمَ":[1,0,0.71],"عَظُمَ":[1,1.51,2.43],"حَسُنَ":[1,3.15,4.07],"قَرُبَ":[1,4.85,5.61],"بَعُدَ":[1,6.35,7.21],"خُلِقَ":[1,7.83,8.79],"كُتِبَ":[1,9.49,10.23],"قُرِئَ":[1,10.95,11.71],"حُمِدَ":[1,12.33,13.27],"فُتِحَ":[1,13.85,14.75],"قَالَ":[1,15.55,16.27],"بَاعَ":[1,16.99,17.89],"نَامَ":[1,18.61,19.45],"سَارَ":[1,20.15,20.99],"كِتَابٌ":[2,17.19,18.41],"بَابٌ":[1,23.39,24.41],"سَمَاءٌ":[8,43.62,44.66],"دَارٌ":[1,26.91,27.91],"يَقُولُ":[1,28.59,29.55],"يَصُومُ":[1,30.23,31.27],"نُورٌ":[1,31.99,33.05],"فُولٌ":[1,33.63,34.67],"تُوتٌ":[1,35.35,36.25],"حُوتٌ":[1,36.91,37.95],"رَسُولٌ":[1,38.57,39.75],"غَفُورٌ":[1,40.41,41.59],"فِيلٌ":[1,42.29,43.25],"تِينٌ":[1,43.91,44.81],"سَرِيرٌ":[1,45.45,46.61],"كَرِيمٌ":[1,47.25,48.27],"رَحِيمٌ":[1,49.03,50.13],"عَلِيمٌ":[1,50.85,51.95],"سَعِيدٌ":[1,52.55,53.65],"صَغِيرٌ":[1,54.29,55.39],"كِتَابًا":[2,0.05,1.19],"قَلَمًا":[2,1.81,2.71],"بَابًا":[2,3.31,4.37],"مَاءً":[2,5.03,6.09],"عَلِيمًا":[2,6.67,7.91],"حَكِيمًا":[2,8.45,9.75],"قَلَمٌ":[2,10.47,11.45],"بَيْتٌ":[2,12.01,13.05],"وَلَدٌ":[2,13.73,14.73],"شَجَرَةٌ":[2,15.33,16.55],"قَمَرٌ":[2,19.09,20.03],"بَيْتٍ":[2,20.67,21.69],"قَلَمٍ":[2,22.33,23.23],"وَلَدٍ":[2,23.85,24.81],"مَسْجِدٍ":[2,25.37,26.51],"يَوْمٍ":[2,27.09,28.11],"كِتَابٍ":[2,28.59,29.71],"مِنْ":[2,31.11,31.67],"عَنْ":[2,32.35,32.95],"قَدْ":[2,33.69,34.25],"بَلْ":[2,34.83,35.41],"هَلْ":[2,36.07,36.63],"يَشْرَبُ":[2,37.39,38.39],"يَكْتُبُ":[2,38.91,39.93],"يَخْرُجُ":[2,40.43,41.43],"يَدْخُلُ":[2,41.95,42.95],"مَسْجِدٌ":[2,43.55,44.63],"مَدْرَسَةٌ":[6,14.98,16.4],"شَمْسٌ":[2,46.85,47.81],"رَبَّ":[2,49.21,49.97],"مَدَّ":[2,50.61,51.43],"عَدَّ":[2,52.01,52.85],"شَدَّ":[2,53.31,54.15],"يُحِبُّ":[2,54.65,55.67],"أُمِّي":[2,56.39,57.21],"جَدِّي":[2,57.67,58.51],"مُعَلِّمٌ":[2,58.95,60.11],"بَطَّةٌ":[2,60.57,61.65],"قِطَّةٌ":[2,62.17,63.13],"تُفَّاحَةٌ":[2,63.55,64.83],"سُلَّمٌ":[2,65.13,66.16],"خَلَقَ":[3,0,0.91],"سَجَدَ":[3,1.75,2.83],"رَفَعَ":[3,3.69,4.67],"جَعَلَ":[3,5.51,6.57],"وَضَعَ":[3,7.47,8.51],"حَكَمَ":[3,9.31,10.35],"صَبَرَ":[3,11.15,12.15],"نَصَرَ":[3,13.03,14.07],"خَشِيَ":[3,14.79,15.83],"بَقِيَ":[3,16.67,17.69],"نَسِيَ":[3,18.55,19.53],"رَضِيَ":[3,20.35,21.29],"وُجِدَ":[3,22.13,23.13],"ذُكِرَ":[3,23.87,24.83],"عُرِفَ":[3,25.65,26.63],"سُئِلَ":[3,27.41,28.33],"دَعَا":[3,29.11,29.99],"طَافَ":[3,30.81,31.63],"عَادَ":[3,32.47,33.47],"يَتُوبُ":[3,34.23,35.37],"سُوقٌ":[3,36.03,37.27],"قِيلَ":[3,37.85,38.65],"بَعِيدٌ":[3,39.47,40.77],"مَجِيدٌ":[3,41.45,42.81],"رَسُولًا":[3,43.47,44.73],"جَبَلًا":[3,45.43,46.53],"نَارًا":[3,47.23,48.41],"جَنَّةٌ":[3,49.19,50.39],"آيَةٌ":[3,51.17,52.31],"عَظِيمٌ":[3,53.01,54.33],"رَحْمَةٍ":[3,54.99,56.15],"نَفْسٍ":[3,56.81,57.89],"الْحَمْدُ":[3,58.63,59.77],"الْعَصْرِ":[3,60.49,61.61],"الْفَلَقِ":[3,62.33,63.41],"الْفَجْرِ":[4,0,1.17],"نَعْبُدُ":[4,2.21,3.39],"قَصْرٌ":[4,4.43,5.39],"بَحْرٌ":[4,6.35,7.51],"إِيَّاكَ":[4,8.53,9.79],"الصَّبْرُ":[4,10.67,11.85],"النَّاسُ":[4,12.73,14.13],"الْحَقُّ":[4,15.03,16.23],"رَبَّنَا":[4,17.09,18.25],"مُحَمَّدٌ":[4,19.05,20.51],"صَدَّقَ":[4,21.29,22.33],"قَدَّرَ":[4,23.17,24.11],"وَقَبَ":[4,24.91,25.81],"حَسَدَ":[4,26.63,27.49],"كَسَبَ":[4,28.31,29.07],"وَجَدَ":[4,29.83,30.69],"بَلَغَ":[4,31.45,32.33],"عَمِلَ":[4,33.09,33.95],"شَهِدَ":[4,34.79,35.65],"وَسِعَ":[4,36.45,37.35],"قُتِلَ":[4,38.19,38.89],"بَخِلَ":[4,39.65,40.55],"مَالِكِ":[4,41.29,42.33],"غَفُورًا":[4,43.13,44.29],"أَحَدٌ":[4,45.07,45.99],"لَهَبٍ":[4,46.79,47.85],"مَسَدٍ":[4,48.57,49.65],"حَاسِدٍ":[4,50.37,51.53],"أَنْعَمْتَ":[4,52.33,53.39],"يَلِدْ":[4,54.13,54.87],"النَّاسِ":[4,55.59,56.79],"الصَّمَدُ":[4,57.53,58.53],"رَبِّ":[4,59.25,59.93],"وَتَبَّ":[4,60.69,61.65],"عَمَّ":[4,62.45,63.21],"الرَّحْمَٰنِ":[4,63.97,65.21],"حَبَّ":[5,0,1.01],"بَثَّ":[5,2.03,2.95],"ظَنَّ":[5,3.93,4.87],"مَسَّ":[5,5.85,6.73],"قَصَّ":[5,7.71,8.43],"ضَلَّ":[5,9.41,10.27],"حَثَّ":[5,11.15,11.97],"صَفَّ":[5,12.81,13.73],"دَقَّ":[5,14.59,15.47],"بَرَّ":[5,16.37,17.19],"فَجَّرَ":[5,18.21,19.07],"كَبَّرَ":[5,19.97,20.87],"أَخْذُ":[5,21.75,22.51],"مَخْرَجٌ":[5,23.39,24.49],"بَذْلٌ":[5,25.25,26.25],"عَضْبٌ":[5,27.05,28.13],"نَظْمٌ":[5,28.85,29.87],"بَغْيٌ":[5,30.67,31.75],"نَفْسًا":[5,32.49,33.57],"أَرْضًا":[5,34.35,35.25],"زَمَنٌ":[6,0,1.12],"لَبَنٌ":[6,2.58,3.68],"ثَمَنٌ":[6,5.16,6.26],"مُؤْمِنٌ":[6,7.72,8.94],"إِيمَانٌ":[6,10.36,11.66],"وَلَدًا":[6,12.8,13.8],"حَدِيقَةٌ":[6,17.48,18.86],"مِيَاهٌ":[6,19.92,21.18],"وَجْهٌ":[6,22.14,23.18],"بِنْتٌ":[6,24.1,25.1],"بُيُوتٌ":[6,26.06,27.28],"الشَّمْسُ":[6,28.16,29.24],"الْقَمَرُ":[6,30.14,31.22],"الطَّرِيقُ":[6,32.14,33.32],"الْكِتَابُ":[6,34.18,35.48],"النَّهَارُ":[6,36.24,37.52],"الْبَابُ":[6,38.44,39.61],"صَارَ":[7,0,0.86],"تَابَ":[7,2.4,3.22],"طَابَ":[7,4.68,5.48],"دَرَبَ":[7,6.92,7.78],"أَلَمٌ":[7,9.32,10.2],"عَلَمٌ":[7,11.3,12.4],"كَلْبٌ":[7,13.72,14.66],"قَلْبٌ":[7,15.58,16.48],"ذَلَّ":[7,17.74,18.56],"ظَلَّ":[7,19.6,20.46],"سَمَرٌ":[7,21.54,22.56],"ثَمَرٌ":[7,23.54,24.4],"حَالَ":[7,25.5,26.34],"خَالَ":[7,27.34,28.16],"غَابَ":[7,29.3,30.18],"عَابَ":[7,31.14,32.02],"هَرَبَ":[7,33.2,34.08],"حَرَبَ":[7,34.92,35.81],"أَبَدًا":[8,0.22,1.36],"صُحُفٌ":[8,2.62,4.08],"كُتُبًا":[8,5.24,6.54],"عِنَبًا":[8,7.5,8.82],"نُوحِيهَا":[8,9.94,11.78],"وَرْدَةٌ":[8,12.86,14.34],"نَافِذَةٌ":[8,15.28,17.02],"فَاطِمَةُ":[8,18.12,19.36],"أُخْتٌ":[8,20.42,21.42],"مَوْتٌ":[8,22.34,23.66],"صَوْتٌ":[8,24.48,25.78],"ذَهَبَتْ":[8,26.6,27.78],"قَرَأَتْ":[8,28.66,29.68],"رَسُولَهُ":[8,30.6,32.02],"سَمِعَهُ":[8,32.9,34.14],"الزَّهْرَةُ":[8,35.0,36.28],"الضَّوْءُ":[8,37.18,38.38],"الشَّجَرَةُ":[8,39.16,40.5],"الدَّفْتَرُ":[8,41.3,42.52],"السَّمَاءُ":[8,43.38,44.7],"الدِّينِ":[8,45.48,46.62],"الْقَلَمُ":[8,47.48,48.66],"الْمَدْرَسَةُ":[8,49.4,50.82],"الْأَرْضُ":[8,51.6,52.63],"أَسَدٌ":[9,0.0,0.82],"فَأْرٌ":[9,1.86,2.77],"خَبَأَ":[9,3.72,4.51],"خُبْزٌ":[9,5.5,6.31],"تُفَّاحٌ":[9,7.25,8.34],"ثَعْلَبٌ":[9,9.23,10.14],"كُمَّثْرَى":[9,11.07,12.03],"مُثَلَّثٌ":[9,12.92,14.14],"جَمَلٌ":[9,15.01,16.04],"ثَلْجٌ":[9,16.84,17.79],"حِصَانٌ":[9,18.57,19.79],"خَرُوفٌ":[9,20.56,21.64],"نَخْلَةٌ":[9,22.36,23.44],"بِطِّيخٌ":[9,24.07,25.26],"دُبٌّ":[9,26.02,26.98],"هِدْيَةٌ":[9,27.73,28.78],"يَدٌ":[9,29.57,30.34],"ذُرَةٌ":[9,31.03,31.9],"حِذَاءٌ":[9,32.63,33.79],"تِلْمِيذٌ":[9,34.51,35.7],"رُمَّانٌ":[9,36.41,37.58],"زَرَافَةٌ":[9,38.2,39.42],"جَزَرٌ":[9,40.12,41.05],"سَمَكَةٌ":[9,41.69,42.73],"عَسَلٌ":[9,43.25,44.13],"فَرَاشَةٌ":[9,44.76,45.9],"عُشٌّ":[9,46.53,47.43],"صَقْرٌ":[9,48.01,48.95],"بَصَلٌ":[9,49.57,50.49],"مِقَصٌّ":[9,51.09,52.16],"ضِفْدَعٌ":[10,0.0,1.16],"خُضَارٌ":[10,2.59,3.75],"بَيْضٌ":[10,5.18,6.05],"طَائِرٌ":[10,7.39,8.22],"قِطٌّ":[10,9.63,10.41],"ظَرْفٌ":[10,11.71,12.65],"نَظَّارَةٌ":[10,13.84,15.2],"حَافِظٌ":[10,16.27,17.27],"عِنَبٌ":[10,18.45,19.34],"غَزَالٌ":[10,20.53,21.62],"بَبْغَاءٌ":[10,22.7,23.88],"صَمْغٌ":[10,24.91,25.85],"بَقَرَةٌ":[10,26.87,27.9],"وَرَقٌ":[10,28.93,29.75],"مَلِكٌ":[10,30.79,31.73],"لَيْمُونٌ":[10,32.79,33.89],"مَوْزٌ":[10,34.83,35.75],"نَحْلَةٌ":[10,36.77,37.81],"أَرْنَبٌ":[10,38.85,39.68],"هُدْهُدٌ":[10,40.55,41.41],"زَهْرَةٌ":[10,42.33,43.34],"دَلْوٌ":[10,44.19,45.03],"كُرْسِيٌّ":[10,45.82,46.92]};
  window.NB_WORDS_MAP = NB_WORDS_MAP;
    const decodedNBParts = {};
    const nbDecoding = {};

    function ensureNBPart(partIdx) {
      const k = String(partIdx);
      if (decodedNBParts[k]) return Promise.resolve(decodedNBParts[k]);
      if (nbDecoding[k]) return nbDecoding[k];
      const c = ensureCtx();
      if (!c) return Promise.resolve(null);
      nbDecoding[k] = (async () => {
        try {
          const buf = base64ToArrayBuffer(NB_WORDS_PARTS_B64[partIdx]);
          decodedNBParts[k] = await c.decodeAudioData(buf);
          return decodedNBParts[k];
        } catch (err) {
          console.warn('NB word decode error', partIdx, err);
          return null;
        }
      })();
      return nbDecoding[k];
    }

    function playNBWord(word, onDone = null) {
      if (state.muted) { if (onDone) setTimeout(onDone, 180); return; }
      // تصحيح: الكلمة دي ليها تسجيل جديد في بنك الإصلاحات
      if (bankHas('nb', word)) { playBankClip('nb', word, onDone); return; }
      const entry = NB_WORDS_MAP[word];
      if (!entry) { if (onDone) setTimeout(onDone, 120); return; }
      const [partIdx, s_t, e_t] = entry;
      const c = ensureCtx();
      if (!c) { if (onDone) setTimeout(onDone, 120); return; }
      const run = () => {
        ensureNBPart(partIdx).then((buf) => {
          if (!buf || state.muted) { if (onDone) setTimeout(onDone, 120); return; }
          startSlice(c, buf, { s: s_t, e: e_t }, onDone);
        });
      };
      if (c.state === 'suspended') c.resume().then(run).catch(() => { if (onDone) onDone(); });
      else run();
    }

    let activeVoiceMode = localStorage.getItem('maghamra_voice_mode') || 'teacher'; // 'teacher' | 'child'
    const CHILD_LN_MAP = {"أ":[0,0.81],"ب":[1.33,2.29],"ت":[3.11,3.85],"ث":[4.61,5.63],"ج":[6.11,6.99],"ح":[7.51,8.51],"خ":[8.87,9.87],"د":[10.39,11.31],"ذ":[11.81,12.73],"ر":[13.31,14.25],"ز":[14.71,15.67],"س":[16.19,17.15],"ش":[17.61,18.57],"ص":[19.05,20.01],"ض":[20.51,21.41],"ط":[21.99,22.81],"ظ":[23.19,24.19],"ع":[24.63,25.55],"غ":[25.99,26.95],"ف":[27.43,28.35],"ق":[28.91,29.63],"ك":[30.35,31.03],"ل":[31.71,32.63],"م":[33.11,33.93],"ن":[34.51,35.41],"ه":[35.91,36.87],"و":[37.27,38.13],"ي":[38.59,39.26]};
    let decodedChildLN = null;
    let childLNDecoding = null;

    const CHILD_NB_MAP = {"أَمَرَ":[0,0,0.69],"أَخَذَ":[0,1.71,2.45],"أَكَلَ":[0,3.29,4.05],"بَدَأَ":[0,4.95,5.71],"ثَبَتَ":[0,6.75,7.41],"جَلَسَ":[0,8.39,9.17],"حَصَدَ":[0,10.01,10.79],"خَرَجَ":[0,11.71,12.49],"دَخَلَ":[0,13.43,14.21],"ذَهَبَ":[0,15.05,15.83],"رَزَقَ":[0,16.69,17.51],"زَرَعَ":[0,18.33,19.09],"سَأَلَ":[0,19.97,20.77],"شَكَرَ":[0,21.57,22.37],"صَدَقَ":[0,23.19,24.03],"ضَرَبَ":[0,24.81,25.59],"طَلَبَ":[0,26.41,27.05],"ظَلَمَ":[0,27.81,28.55],"عَبَدَ":[0,29.33,30.13],"غَفَرَ":[0,30.87,31.65],"فَتَحَ":[0,32.43,33.21],"قَرَأَ":[0,33.97,34.67],"كَتَبَ":[0,35.47,36.15],"مَسَحَ":[0,36.95,37.75],"نَظَرَ":[0,38.47,39.27],"هَبَطَ":[0,40.11,40.85],"وَهَبَ":[0,41.67,42.45],"يَسَرَ":[0,43.21,43.95],"شَرِبَ":[0,44.73,45.47],"سَمِعَ":[0,46.19,46.97],"لَعِبَ":[0,47.75,48.51],"فَرِحَ":[0,49.27,50.03],"عَلِمَ":[0,50.71,51.49],"حَفِظَ":[0,52.23,53.05],"ضَحِكَ":[0,53.73,54.51],"رَكِبَ":[0,55.29,56.01],"قَبِلَ":[0,56.81,57.51],"لَبِسَ":[0,58.31,59.08],"كَرُمَ":[1,0,0.73],"عَظُمَ":[1,1.59,2.59],"حَسُنَ":[1,3.25,4.19],"قَرُبَ":[1,4.95,5.77],"بَعُدَ":[1,6.47,7.51],"خُلِقَ":[1,8.19,9.15],"كُتِبَ":[1,9.95,10.75],"قُرِئَ":[1,11.51,12.39],"حُمِدَ":[1,13.07,13.97],"فُتِحَ":[1,14.67,15.57],"قَالَ":[1,16.53,17.35],"بَاعَ":[1,18.05,18.99],"نَامَ":[1,19.67,20.59],"سَارَ":[1,21.15,22.15],"كِتَابٌ":[2,20.95,22.37],"بَابٌ":[1,24.89,25.87],"سَمَاءٌ":[1,26.43,27.59],"دَارٌ":[1,28.17,29.11],"يَقُولُ":[1,29.99,31.15],"يَصُومُ":[1,31.79,32.91],"نُورٌ":[1,33.51,34.49],"فُولٌ":[1,35.09,36.07],"تُوتٌ":[1,36.71,37.59],"حُوتٌ":[1,38.13,39.07],"رَسُولٌ":[1,39.63,40.73],"غَفُورٌ":[1,41.31,42.47],"فِيلٌ":[1,43.31,44.29],"تِينٌ":[1,44.95,45.79],"سَرِيرٌ":[1,46.29,47.39],"كَرِيمٌ":[1,47.97,49.05],"رَحِيمٌ":[1,49.59,50.71],"عَلِيمٌ":[1,51.29,52.41],"سَعِيدٌ":[1,52.91,54.11],"صَغِيرٌ":[1,54.57,55.72],"كِتَابًا":[2,0,1.39],"قَلَمًا":[2,2.21,3.35],"بَابًا":[2,4.27,5.49],"مَاءً":[2,6.37,7.75],"عَلِيمًا":[2,8.55,10.11],"حَكِيمًا":[2,10.83,12.43],"قَلَمٌ":[2,13.31,14.37],"بَيْتٌ":[2,15.15,16.41],"وَلَدٌ":[2,17.13,18.25],"شَجَرَةٌ":[2,18.85,20.27],"قَمَرٌ":[2,23.03,24.09],"بَيْتٍ":[2,24.87,25.99],"قَلَمٍ":[2,26.67,27.71],"وَلَدٍ":[2,28.33,29.49],"مَسْجِدٍ":[2,30.17,31.47],"يَوْمٍ":[2,32.07,33.21],"كِتَابٍ":[2,33.81,35.31],"مِنْ":[2,36.03,36.59],"عَنْ":[2,37.23,37.77],"قَدْ":[2,38.49,39.03],"بَلْ":[2,39.63,40.23],"هَلْ":[2,40.79,41.45],"يَشْرَبُ":[2,42.43,43.35],"يَكْتُبُ":[2,44.05,44.99],"يَخْرُجُ":[2,45.57,46.65],"يَدْخُلُ":[2,47.23,48.25],"مَسْجِدٌ":[2,48.99,50.11],"مَدْرَسَةٌ":[2,50.79,52.07],"شَمْسٌ":[2,52.59,53.71],"رَبَّ":[2,54.41,55.25],"مَدَّ":[2,55.95,56.85],"عَدَّ":[2,57.47,58.39],"شَدَّ":[2,58.97,59.87],"يُحِبُّ":[2,60.41,61.51],"أُمِّي":[2,62.23,63.03],"جَدِّي":[2,63.57,64.45],"مُعَلِّمٌ":[2,64.93,66.15],"بَطَّةٌ":[2,66.65,67.77],"قِطَّةٌ":[2,68.35,69.33],"تُفَّاحَةٌ":[2,69.93,71.29],"سُلَّمٌ":[2,71.81,72.94]};
    const decodedChildNBParts = {};
    const childNBDecoding = {};

    function ensureChildLN() {
      if (decodedChildLN) return Promise.resolve(decodedChildLN);
      if (childLNDecoding) return childLNDecoding;
      const c = ensureCtx();
      if (!c) return Promise.resolve(null);
      childLNDecoding = (async () => {
        try {
          decodedChildLN = await c.decodeAudioData(base64ToArrayBuffer(CHILD_LN_B64));
          return decodedChildLN;
        } catch (e) { return null; }
      })();
      return childLNDecoding;
    }

    function ensureChildNBPart(pIdx) {
      const k = String(pIdx);
      if (decodedChildNBParts[k]) return Promise.resolve(decodedChildNBParts[k]);
      if (childNBDecoding[k]) return childNBDecoding[k];
      const c = ensureCtx();
      if (!c) return Promise.resolve(null);
      childNBDecoding[k] = (async () => {
        try {
          decodedChildNBParts[k] = await c.decodeAudioData(base64ToArrayBuffer(CHILD_NB_PARTS_B64[pIdx]));
          return decodedChildNBParts[k];
        } catch (e) { return null; }
      })();
      return childNBDecoding[k];
    }

    function setVoiceMode(mode) {
      activeVoiceMode = (mode === 'child') ? 'child' : 'teacher';
      localStorage.setItem('maghamra_voice_mode', activeVoiceMode);
    }
    function getVoiceMode() { return activeVoiceMode; }

    function playLetterOnlySmart(letterCh, onDone = null) {
      // أسماء الحروف المصححة (صوت طفل) بتحل محل البنك القديم لو موجودة
      if (activeVoiceMode === 'child' && bankHas('lnk', letterCh) && !state.muted) {
        playBankClip('lnk', letterCh, onDone);
        return;
      }
      if (activeVoiceMode === 'child' && CHILD_LN_MAP[letterCh] && !state.muted) {
        const c = ensureCtx();
        if (!c) { playLetterOnly(letterCh, onDone); return; }
        const pair = CHILD_LN_MAP[letterCh];
        const run = () => {
          ensureChildLN().then((buf) => {
            if (!buf || state.muted) { playLetterOnly(letterCh, onDone); return; }
            startSlice(c, buf, { s: pair[0], e: pair[1] }, onDone);
          });
        };
        if (c.state === 'suspended') c.resume().then(run).catch(() => playLetterOnly(letterCh, onDone));
        else run();
        return;
      }
      playLetterOnly(letterCh, onDone);
    }

    function playNBWordSmart(word, onDone = null) {
      if (activeVoiceMode === 'child' && CHILD_NB_MAP[word] && !state.muted) {
        const c = ensureCtx();
        if (!c) { playNBWord(word, onDone); return; }
        const [pIdx, s_t, e_t] = CHILD_NB_MAP[word];
        const run = () => {
          ensureChildNBPart(pIdx).then((buf) => {
            if (!buf || state.muted) { playNBWord(word, onDone); return; }
            startSlice(c, buf, { s: s_t, e: e_t }, onDone);
          });
        };
        if (c.state === 'suspended') c.resume().then(run).catch(() => playNBWord(word, onDone));
        else run();
        return;
      }
      playNBWord(word, onDone);
    }

    
    // Explicit Noor Al-Bayan Harakat, Madd & Tanween names (48kbps 24kHz mono)
    const HARAKAT_NAMES_MAP = {"fatha":[0.0,0.68],"damma":[1.7,2.37],"kasra":[3.47,4.03],"sukun":[4.99,5.96],"madd_alif":[6.94,8.46],"madd_waw":[9.35,11.08],"madd_ya":[11.95,13.69],"tanween_fath":[14.57,15.53],"tanween_damm":[16.29,17.35],"tanween_kasr":[18.14,19.07]};
    let harakatNamesBuf = null;
    function ensureHarakatNames() {
      if (harakatNamesBuf) return Promise.resolve(harakatNamesBuf);
      const c = ensureCtx();
      if (!c) return Promise.resolve(null);
      return c.decodeAudioData(base64ToArrayBuffer(HARAKAT_NAMES_B64)).then(b => { harakatNamesBuf = b; return b; }).catch(() => null);
    }
    function playHarakaName(formKey, onDone = null) {
      if (state.muted) { if (onDone) setTimeout(onDone, 160); return; }
      const ent = HARAKAT_NAMES_MAP[formKey];
      if (!ent) { if (onDone) setTimeout(onDone, 120); return; }
      const c = ensureCtx();
      if (!c) { if (onDone) setTimeout(onDone, 120); return; }
      const run = () => ensureHarakatNames().then(buf => {
        if (!buf || state.muted) { if (onDone) setTimeout(onDone, 120); return; }
        startSlice(c, buf, { s: ent[0], e: ent[1] }, withChorusAfter('hk', formKey, onDone));
      });
      if (c.state === 'suspended') c.resume().then(run).catch(() => { if (onDone) onDone(); });
      else run();
    }
    function playHarakaWithName(letterCh, formKey, onDone = null) {
      if (state.muted) { if (onDone) setTimeout(onDone, 250); return; }
      // Map 'أ' to 'أ' in LETTER_NAMES_MAP; play: LetterName -> Haraka/Tanween Name -> Pure Syllable
      const tk = ++seqToken;
      playLetterOnlySmart(letterCh, () => {
        if (tk !== seqToken || state.muted) return;
        setTimeout(() => {
          if (tk !== seqToken || state.muted) return;
          playHarakaName(formKey, () => {
            if (tk !== seqToken || state.muted) return;
            setTimeout(() => {
              if (tk !== seqToken || state.muted) return;
              playHarakat(letterCh, formKey, onDone);
            }, 140);
          });
        }, 130);
      });
    }


    /* ============================================================
       بنوك صوت الأرقام + صدى الأطفال (تسجيلات بشرية/توليد بشري التوجيه)
       الملف اللي فيه البنوك: audio/voice-numbers.js
       ============================================================ */
    const ECHO_GAP_MS = 1100;   // السكتة اللي الطفل بيقول فيها بنفسه

    function echoOn() {
      try {
        const v = localStorage.getItem('maghamra_echo');
        if (v === 'on') return true;
        if (v === 'off') return false;
      } catch (_) {}
      try { if (window.HUIMode && window.HUIMode.get) return window.HUIMode.get() === 'child'; } catch (_) {}
      return true;
    }
    function setEcho(on) { try { localStorage.setItem('maghamra_echo', on ? 'on' : 'off'); } catch (_) {} }

    const NUM_BANKS = {
      t:   { b64: () => (typeof NUM_VOICE_B64 !== 'undefined' ? NUM_VOICE_B64 : ''),     map: () => (typeof NUM_VOICE_MAP !== 'undefined' ? NUM_VOICE_MAP : null),     buf: null, p: null },
      c:   { b64: () => (typeof NUM_CHORUS_B64 !== 'undefined' ? NUM_CHORUS_B64 : ''),   map: () => (typeof NUM_CHORUS_MAP !== 'undefined' ? NUM_CHORUS_MAP : null),   buf: null, p: null },
      lnk: { b64: () => (typeof LN_KID_B64 !== 'undefined' ? LN_KID_B64 : ''),           map: () => (typeof LN_KID_MAP !== 'undefined' ? LN_KID_MAP : null),           buf: null, p: null },
      lnc: { b64: () => (typeof LN_CHORUS_B64 !== 'undefined' ? LN_CHORUS_B64 : ''),     map: () => (typeof LN_CHORUS_MAP !== 'undefined' ? LN_CHORUS_MAP : null),     buf: null, p: null },
      hk:  { b64: () => (typeof HK_KID_B64 !== 'undefined' ? HK_KID_B64 : ''),           map: () => (typeof HK_KID_MAP !== 'undefined' ? HK_KID_MAP : null),           buf: null, p: null },
      nb:  { b64: () => (typeof NB_FIX_B64 !== 'undefined' ? NB_FIX_B64 : ''),           map: () => (typeof NB_FIX_MAP !== 'undefined' ? NB_FIX_MAP : null),           buf: null, p: null }
    };

    function bankMap(key) { const b = NUM_BANKS[key]; return b ? b.map() : null; }
    function bankHas(key, id) {
      const m = bankMap(key);
      return !!(m && m[id]);
    }
    function bankReady(key) {
      const b = NUM_BANKS[key];
      if (!b) return false;
      const m = b.map();
      return !!(m && Object.keys(m).length && b.b64());
    }
    function ensureBank(key) {
      const b = NUM_BANKS[key];
      if (!b || !bankReady(key)) return Promise.resolve(null);
      if (b.buf) return Promise.resolve(b.buf);
      if (b.p) return b.p;
      const c = ensureCtx();
      if (!c) return Promise.resolve(null);
      b.p = c.decodeAudioData(base64ToArrayBuffer(b.b64()))
        .then((buf) => { b.buf = buf; return buf; })
        .catch((err) => { console.warn('Bank decode error', key, err); return null; });
      return b.p;
    }

    let echoSeq = 0;
    let echoTimer = null;
    function cancelEcho() {
      echoSeq++;
      if (echoTimer) { clearTimeout(echoTimer); echoTimer = null; }
    }

    function playBankClip(key, id, onDone) {
      if (state.muted) { if (onDone) setTimeout(onDone, 90); return; }
      const info = bankHas(key, id) ? bankMap(key)[id] : null;
      if (!info) { if (onDone) setTimeout(onDone, 60); return; }
      const c = ensureCtx();
      if (!c) { if (onDone) setTimeout(onDone, 60); return; }
      const run = () => {
        ensureBank(key).then((buf) => {
          if (!buf || state.muted) { if (onDone) setTimeout(onDone, 60); return; }
          startSlice(c, buf, { s: info.s, e: info.e }, onDone);
        });
      };
      if (c.state === 'suspended') c.resume().then(run).catch(() => { if (onDone) onDone(); });
      else run();
    }

    function playBankSeq(key, ids, onDone, gapMs) {
      const my = echoSeq;
      const list = (ids || []).filter((id) => bankHas(key, id));
      if (!list.length) { if (onDone) setTimeout(onDone, 60); return; }
      let i = 0;
      const step = () => {
        if (my !== echoSeq) return;
        if (i >= list.length) { if (onDone) onDone(); return; }
        const id = list[i++];
        playBankClip(key, id, () => {
          if (my !== echoSeq) return;
          echoTimer = setTimeout(step, gapMs == null ? 80 : gapMs);
        });
      };
      ensureBank(key).then(() => { if (my === echoSeq) step(); });
    }

    // بعد ما المعلمة تقول، الأطفال يكرروا بعد سكتة — لو المفتاح مفتوح والبنك موجود
    function withChorusAfter(bankKey, id, onDone) {
      return function () {
        if (!echoOn() || !bankHas(bankKey, id)) { if (onDone) onDone(); return; }
        const my = echoSeq;
        echoTimer = setTimeout(() => {
          if (my !== echoSeq) return;
          playBankSeq(bankKey, [id], onDone, 0);
        }, ECHO_GAP_MS);
      };
    }

    function numHasBank() { return bankReady('t'); }
    function numHasClip(id) { return bankHas('t', id); }
    function numCancel() { cancelEcho(); cancelSequence(); }

    // ids: مقاطع المعلمة. لو الصدى مفتوح، نفس المقاطع بتتقال بصوت الأطفال بعد سكتة
    function numSay(ids, onDone = null) {
      if (state.muted) { if (onDone) setTimeout(onDone, 90); return; }
      cancelEcho();
      cancelSequence();
      const teacher = (ids || []).filter((id) => bankHas('t', id));
      const chorus = (ids || []).filter((id) => bankHas('c', id));
      if (!teacher.length) { if (onDone) setTimeout(onDone, 60); return; }
      const my = echoSeq;
      playBankSeq('t', teacher, () => {
        if (my !== echoSeq) return;
        if (!echoOn() || !chorus.length) { if (onDone) onDone(); return; }
        echoTimer = setTimeout(() => {
          if (my !== echoSeq) return;
          playBankSeq('c', chorus, onDone, 70);
        }, ECHO_GAP_MS);
      }, 80);
    }

    // === صوت الأكل (تركيب مباشر بالمحرك، مفيش ملفات ولا تحويل نص لكلام) ===
    // قضمة قصيرة مريحة للأذن (٠.٤–٠.٨ ثانية): كرنشة نضيفة من غير نقر عالي ولا ضجيج،
    // وكل حيوان له بصمته (نطاق تردد/وزن/سرعة مختلفة) عشان ما يتكررش نفس الصوت.
    const EAT_PROFILES = {
      crunch: { bites: 3, grains: 2, bp: [1200, 2600], q: 1.00, decay: 0.055, thump: [140, 0.45], gap: 0.24, spread: 0.030, sweep: false },
      crisp:  { bites: 3, grains: 2, bp: [1700, 2900], q: 1.10, decay: 0.045, thump: [170, 0.30], gap: 0.23, spread: 0.025, sweep: false },
      soft:   { bites: 2, grains: 2, bp: [420, 900],  q: 0.70, decay: 0.095, thump: [100, 0.30], gap: 0.30, spread: 0.040, sweep: false },
      slurp:  { bites: 2, grains: 1, bp: [260, 1050], q: 0.60, decay: 0.180, thump: [0, 0],      gap: 0.34, spread: 0,     sweep: true  },
      lick:   { bites: 2, grains: 1, bp: [320, 850],  q: 0.60, decay: 0.140, thump: [0, 0],      gap: 0.32, spread: 0,     sweep: true  },
      gnaw:   { bites: 2, grains: 2, bp: [340, 720],  q: 1.05, decay: 0.065, thump: [95, 0.60],  gap: 0.30, spread: 0.035, sweep: false },
      peck:   { bites: 3, grains: 2, bp: [1700, 2800], q: 1.15, decay: 0.022, thump: [200, 0.14], gap: 0.20, spread: 0.030, sweep: false },
      nibble: { bites: 3, grains: 2, bp: [1400, 2400], q: 1.10, decay: 0.020, thump: [190, 0.12], gap: 0.19, spread: 0.028, sweep: false },
      heavy:  { bites: 2, grains: 2, bp: [200, 700],  q: 0.80, decay: 0.110, thump: [75, 0.80],  gap: 0.30, spread: 0.040, sweep: false }
    };

    function eatGrain(c, t0, p) {
      if (!noiseBuffer) return;
      const src = c.createBufferSource();
      src.buffer = noiseBuffer;
      // تغيير بسيط كل مرة (±٥٪) عشان الصوت ما يبقاش مكرر ومزعج بعد ٢٠ مرة
      src.playbackRate.value = 0.95 + Math.random() * 0.10;
      const bp = c.createBiquadFilter();
      bp.type = 'bandpass';
      const f0 = p.bp[0] + Math.random() * Math.max(1, p.bp[1] - p.bp[0]);
      bp.frequency.setValueAtTime(f0, t0);
      if (p.sweep) bp.frequency.exponentialRampToValueAtTime(Math.min(4000, f0 * 2.4), t0 + p.decay);
      bp.Q.value = p.q;
      // تنعيم عالي التردد: من غير نقر حاد
      const lp = c.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(4200, t0);
      const g = c.createGain();
      const peak = 0.16 + Math.random() * 0.07;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(peak, t0 + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0006, t0 + p.decay);
      src.connect(bp);
      bp.connect(lp);
      lp.connect(g);
      g.connect(masterGain);
      src.start(t0, Math.random() * 0.6);
      src.stop(t0 + p.decay + 0.03);
      if (p.thump[1] > 0) {
        scheduleTone(c, p.thump[0], p.thump[0] * 0.6, Math.max(0.05, p.decay * 1.3), 'sine', 0.10 * p.thump[1], Math.max(0, t0 - c.currentTime));
      }
    }

    // قضمة واحدة كاملة (٢–٣ قضمات صغيرة جوه ٠.٤–٠.٨ ثانية). الأنواع:
    // crunch, crisp, soft, slurp, lick, gnaw, peck, nibble, heavy
    function playEat(profile = 'crunch', onDone = null) {
      if (state.muted) { if (onDone) setTimeout(onDone, 70); return; }
      const c = ensureCtx();
      if (!c) { if (onDone) setTimeout(onDone, 70); return; }
      const p = EAT_PROFILES[profile] || EAT_PROFILES.crunch;
      const run = () => {
        const t0 = c.currentTime + 0.02;
        for (let b = 0; b < p.bites; b++) {
          const bt = t0 + b * p.gap;
          for (let i = 0; i < p.grains; i++) eatGrain(c, bt + i * p.spread, p);
        }
        const total = Math.round(((p.bites - 1) * p.gap + p.decay) * 1000) + 60;
        if (onDone) setTimeout(onDone, total);
      };
      if (c.state === 'suspended') c.resume().then(run).catch(() => { if (onDone) onDone(); });
      else run();
    }

    // تشغيل ملف صوتي من assets (mp3) مع تخزينه في الذاكرة بعد أول تحميل
    const urlCache = new Map();
    function playUrl(url, opts = {}, onDone = null) {
      if (!url) { if (onDone) setTimeout(onDone, 60); return; }
      if (state.muted) { if (onDone) setTimeout(onDone, 90); return; }
      const c = ensureCtx();
      if (!c) { if (onDone) setTimeout(onDone, 60); return; }
      const gain = (typeof opts === 'number') ? opts : (opts.gain || 1);
      const rate = (typeof opts === 'object' && opts.rate) ? opts.rate : 1;
      const overlap = (typeof opts === 'object' && !!opts.overlap);
      const play = (buf) => {
        try {
          if (!overlap && activeVoiceSrc) { try { activeVoiceSrc.onended = null; activeVoiceSrc.stop(); } catch (_) {} activeVoiceSrc = null; }
          const src = c.createBufferSource();
          src.buffer = buf;
          src.playbackRate.value = rate;
          const g = c.createGain();
          g.gain.value = gain;
          src.connect(g);
          g.connect(masterGain);
          if (!overlap) activeVoiceSrc = src;
          src.onended = () => { if (activeVoiceSrc === src) activeVoiceSrc = null; if (onDone) onDone(); };
          src.start();
        } catch (_) { if (onDone) onDone(); }
      };
      const cached = urlCache.get(url);
      if (cached) { play(cached); return; }
      fetch(url)
        .then(r => r.arrayBuffer())
        .then(ab => c.decodeAudioData(ab))
        .then(buf => { urlCache.set(url, buf); play(buf); })
        .catch(() => { if (onDone) onDone(); });
    }

    // تشغيل مقطع صوتي جاهز (base64) — بيستخدمه بنك جمل التشجيع في audio/voice-feed.js
    const rawClipCache = new Map();
    function playClipData(b64, s = 0, e = 0, onDone = null) {
      if (!b64) { if (onDone) setTimeout(onDone, 60); return; }
      if (state.muted) { if (onDone) setTimeout(onDone, 90); return; }
      const c = ensureCtx();
      if (!c) { if (onDone) setTimeout(onDone, 60); return; }
      const key = b64.length + ':' + b64.slice(0, 32) + ':' + b64.slice(-16);
      const play = (buf) => {
        const end = (!e || e <= 0) ? buf.duration : Math.min(e, buf.duration);
        startSlice(c, buf, { s: Math.max(0, s), e: end }, onDone);
      };
      const cached = rawClipCache.get(key);
      if (cached) { play(cached); return; }
      const run = () => {
        c.decodeAudioData(base64ToArrayBuffer(b64))
          .then(buf => { rawClipCache.set(key, buf); play(buf); })
          .catch(() => { if (onDone) onDone(); });
      };
      if (c.state === 'suspended') c.resume().then(run).catch(() => { if (onDone) onDone(); });
      else run();
    }

    // لا صوت آلي: أي نص كان بيتقرأ بالـTTS بيظهر مكتوب على الشاشة بدلاً منه.
    // الصوت المسموع في التطبيق هو التسجيلات البشرية فقط.
    const speakTextOnly = (text) => {
      if (!text) return;
      try { if (typeof showToast === 'function') showToast(text, '💬'); } catch (_) {}
    };
    return { ensureCtx, setMuted, play, playEat, playClipData, playUrl, speak: speakTextOnly, numSay, numCancel, numHasBank, numHasClip, playBankClip, bankHas, setEcho, getEcho: echoOn, withChorusAfter, playLetterVoice, playLetterOnly: playLetterOnlySmart, playNBWord: playNBWordSmart, playOrder, playHarakat, playHarakaName, playHarakaWithName, playSequence, cancelSequence, preloadVoices, resolveVoice, ensureHarakatPart, setVoiceMode, getVoiceMode, playSlice, sliceHas };
  })();

  ['pointerdown', 'touchstart', 'click', 'keydown'].forEach(ev => {
    window.addEventListener(ev, () => { AudioEngine.ensureCtx(); AudioEngine.preloadVoices(); }, { once: true, passive: true });
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && 'speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
  });
