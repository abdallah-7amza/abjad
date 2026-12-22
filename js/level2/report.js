/* ============================================================
   المستوى الثاني: تقرير المعلم
   الملف: js/level2/report.js
   ============================================================ */
'use strict';

/* L2P4_JS_START */
  // ===== LEVEL 2 PHASE 4: DIAGNOSTIC TEACHER REPORT & TARGETED REMEDIAL SESSION =====
  function l2GetWeakestRule() {
    let best = null, maxV = 0;
    Object.keys(L2_RULE_META).forEach(k => {
      const v = l2ErrStats[k] || 0;
      if (v > maxV) { maxV = v; best = k; }
    });
    return best;
  }

  function openL2Report() {
    const st = l2EnterStage();
    if (!st) return;
    const srKeys = Object.keys(l2SR).filter(w => NB_WORDS_MAP[w]);
    const totalErr = Object.values(l2ErrStats).reduce((a, b) => a + (b || 0), 0);
    const weakest = l2GetWeakestRule();
    const maxErr = Math.max(1, ...Object.keys(L2_RULE_META).map(k => l2ErrStats[k] || 0));

    st.innerHTML = `
      <div dir="rtl" class="text-right">
        <div class="text-center mb-3">
          <h3 class="text-2xl font-extrabold text-[#0C4A6E]">📊 تَقْرِيرُ الْمُعَلِّمِ وَوَلِيِّ الْأَمْرِ</h3>
          <p class="text-xs font-bold text-[#5C4B3F]">مُلَخَّصُ أَدَاءِ الطَّالِبِ فِي الْقِرَاءَةِ وَالْإِمْلَاءِ</p>
        </div>

        <div class="grid grid-cols-3 gap-2 mb-4 text-center">
          <div class="rounded-2xl bg-[#EEF2FF] border-2 border-[#312E81] p-2.5">
            <div class="text-2xl font-black text-[#312E81]">${l2Level}</div>
            <div class="text-[11px] font-bold text-[#5C4B3F]">المستوى الحالي</div>
          </div>
          <div class="rounded-2xl bg-[#FEF3C7] border-2 border-[#D97706] p-2.5">
            <div class="text-2xl font-black text-[#92400E]">${srKeys.length}</div>
            <div class="text-[11px] font-bold text-[#5C4B3F]">كلمات للمراجعة</div>
          </div>
          <div class="rounded-2xl bg-[#FEE2E2] border-2 border-[#DC2626] p-2.5">
            <div class="text-2xl font-black text-[#7F1D1D]">${totalErr}</div>
            <div class="text-[11px] font-bold text-[#5C4B3F]">إجمالي الأخطاء</div>
          </div>
        </div>

        ${(() => {
          if (typeof L2_CURRICULUM === 'undefined') return '';
          const flat = l2FlatLessons();
          const doneTotal = flat.filter(l => l2CurrState.done[l.id]).length;
          const totalPct = Math.round((doneTotal / Math.max(1, flat.length)) * 100);
          const nextLesson = flat.find(l => !l2CurrState.done[l.id]) || null;
          return `
            <div class="rounded-2xl bg-[#FFFBF2] border border-[#E5D9C3] p-3 mb-4">
              <div class="flex justify-between items-center gap-2 mb-2">
                <span class="text-sm font-black text-[#1F2937]">🗺️ تقدّم المنهج المرتّب</span>
                <span class="text-xs font-extrabold text-[#0F766E]">${doneTotal} / ${flat.length} درس (${totalPct}%)</span>
              </div>
              <div style="height:8px;border-radius:999px;background:#E5D9C3;overflow:hidden;margin-bottom:10px;">
                <div style="height:100%;width:${totalPct}%;background:#0F766E;border-radius:999px;"></div>
              </div>
              <div class="space-y-1.5">
                ${L2_CURRICULUM.map(u => {
                  const uDone = u.lessons.filter(l => l2CurrState.done[l.id]).length;
                  const uPct = Math.round((uDone / Math.max(1, u.lessons.length)) * 100);
                  return `
                    <div>
                      <div class="flex justify-between text-[11px] font-bold text-[#374151] mb-0.5">
                        <span>${u.title}</span>
                        <span>${uDone}/${u.lessons.length}</span>
                      </div>
                      <div style="height:6px;border-radius:999px;background:#EFE8D8;overflow:hidden;">
                        <div style="height:100%;width:${uPct}%;background:#0F766E;border-radius:999px;"></div>
                      </div>
                    </div>`;
                }).join('')}
              </div>
              <div class="flex justify-center flex-wrap gap-2 mt-3">
                ${nextLesson ? `<button id="l2r-next-lesson" type="button" class="sb-btn px-4 py-2 text-xs" style="--btn-bg:#0F766E;--btn-lip:#0B554F;--btn-ink:#FFFFFF;">▶ أكمل: ${nextLesson.title}</button>` : `<span class="text-xs font-extrabold text-[#0F766E]">🎉 أتممت جميع دروس المنهج السبعة!</span>`}
                <button id="l2r-open-map" type="button" class="sb-btn px-4 py-2 text-xs" style="--btn-bg:#FFFFFF;--btn-lip:#D6CBB8;--btn-ink:#1F2937;">خريطة المنهج</button>
              </div>
            </div>`;
        })()}

        ${totalErr === 0 ? `
          <div class="rounded-2xl bg-[#DCFCE7] border-2 border-[#15803D] p-3 text-center mb-4">
            <div class="text-base font-extrabold text-[#14532D]">🌟 سِجِلُّ الطَّالِبِ نَظِيفٌ مُمْتَاز!</div>
            <p class="text-xs font-bold text-[#166534] mt-1">ابدأ «صيّاد فخاخ الإملاء» أو «لوحة الإملاء» لتظهر لك الإحصائيات التفصيلية هنا.</p>
          </div>
        ` : `
          <div class="space-y-2.5 mb-4">
            ${Object.entries(L2_RULE_META).map(([k, meta]) => {
              const cnt = l2ErrStats[k] || 0;
              const pct = Math.round((cnt / maxErr) * 100);
              return `
                <div class="rounded-2xl bg-[#FFFDF7] border-2 ${cnt > 0 && k === weakest ? 'border-[#DC2626]' : 'border-[#DFC9AD]'} p-2.5">
                  <div class="flex justify-between items-center gap-2 mb-1">
                    <span class="text-sm font-extrabold text-[#1E1B4B]">${meta.icon} ${meta.name}</span>
                    <div class="flex items-center gap-2">
                      <span class="text-xs font-extrabold ${cnt > 0 ? 'text-[#DC2626]' : 'text-[#15803D]'}">${cnt} خطأ</span>
                      <button type="button" data-fix="${k}" class="px-2.5 py-0.5 rounded-full bg-[#312E81] text-[#FDE047] text-[11px] font-extrabold cursor-pointer">عالجها</button>
                    </div>
                  </div>
                  <div class="w-full h-2.5 rounded-full bg-[#E2E8F0] overflow-hidden">
                    <div style="width:${pct}%;background:${cnt === 0 ? '#16A34A' : k === weakest ? '#DC2626' : '#F59E0B'};height:100%;"></div>
                  </div>
                  ${cnt > 0 ? `<div class="text-[11px] font-bold text-[#5C4B3F] mt-1">💡 ${meta.tip}</div>` : ''}
                </div>`;
            }).join('')}
          </div>
        `}

        ${srKeys.length ? `
          <div class="rounded-2xl bg-[#FFF8EC] border-2 border-[#D97706] p-3 mb-4 text-center">
            <div class="text-xs font-extrabold text-[#92400E] mb-2">🔁 كلمات تحتاج مراجعة (اضغط لسماع أي كلمة):</div>
            <div class="flex flex-wrap justify-center gap-1.5">
              ${srKeys.slice(0, 12).map(w => `<button type="button" data-say="${w}" class="g10-ar px-3 py-1 rounded-xl bg-[#FEF3C7] border border-[#D97706] font-black text-xl text-[#78350F] cursor-pointer">${w}</button>`).join('')}
            </div>
          </div>
        ` : ''}

        <div class="flex justify-center flex-wrap gap-2">
          <button id="l2rep-remedial" type="button" class="sb-btn px-5 py-2.5 text-sm sm:text-base" style="--btn-bg:#DC2626;--btn-lip:#7F1D1D;--btn-ink:#fff;">🎯 ابدأ جلسة علاجية (٥ كلمات)</button>
          <button id="l2rep-reset" type="button" class="sb-btn px-4 py-2.5 text-xs sm:text-sm" style="--btn-bg:#E2E8F0;--btn-lip:#475569;">🗑️ تصفير التقرير</button>
        </div>
      </div>`;

    st.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => AudioEngine.playNBWord(b.dataset.say)));
    st.querySelectorAll('[data-fix]').forEach(b => b.addEventListener('click', () => openL2Remedial(b.dataset.fix)));
    st.querySelector('#l2rep-remedial').addEventListener('click', () => openL2Remedial(weakest || 'all'));
    let resetArm = false;
    st.querySelector('#l2rep-reset').addEventListener('click', e => {
      if (!resetArm) {
        resetArm = true;
        e.currentTarget.textContent = '⚠️ اضغط مرة أخرى للتأكيد';
        e.currentTarget.style.setProperty('--btn-bg', '#FEE2E2');
        setTimeout(() => { resetArm = false; if (e.currentTarget) e.currentTarget.textContent = '🗑️ تصفير التقرير'; }, 3500);
        return;
      }
      l2ErrStats = { tanween: 0, ta: 0, lam: 0, pairs: 0, dictation: 0 };
      localStorage.setItem('maghamra_l2_err', JSON.stringify(l2ErrStats));
      l2SR = {}; l2SaveSR();
      AudioEngine.play('pop');
      showToast('تم تصفير تقرير المستوى الثاني بنجاح', '✅');
      openL2Report();
    });
    st.querySelector('#l2r-open-map')?.addEventListener('click', () => { AudioEngine.play('pop'); openL2Curriculum(); });
    st.querySelector('#l2r-next-lesson')?.addEventListener('click', () => {
      const next = l2FlatLessons().find(l => !l2CurrState.done[l.id]);
      if (next) { AudioEngine.play('pop'); openL2LessonPreview(next); }
    });
  }
