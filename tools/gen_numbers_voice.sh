#!/usr/bin/env bash
# ============================================================
#  أصوات قسم الأرقام + إصلاحات بنك الحروف — Gemini TTS عبر tools speak
#  speak متاح لـ main بس، فالسكربت ده يتشغّل من عند main.
#
#  الاستخدام:
#    bash gen_numbers_voice.sh status      # كام اتولد وكام فاضل
#    bash gen_numbers_voice.sh batch 40    # يولّد 40 مقطع (كررها لحد ما يخلص)
#    bash gen_numbers_voice.sh zip         # يعمل zip في /downloads
#
#  كل مقطع ملف wav باسم الـ id بتاعه. لو اتشغّل تاني بيكمّل من حيث وقف.
# ============================================================
set -u
OUT=${OUT:-/tmp/numgen}
MAN="$OUT/manifest.tsv"
mkdir -p "$OUT"

INST_teacher='A real person sitting close beside a small child, not a narrator and not a list reader: warm and close, each item said gently with a smile, natural breaths, slightly uneven human timing. Clear Modern Standard Arabic with full vowelling.'
INST_child='A small child of about six answering clearly and brightly, a little slower than the teacher, close to the microphone, natural and not sing-song. Clear Modern Standard Arabic with full vowelling.'

if [ ! -f "$MAN" ]; then
cat > "$MAN" <<'MANIFEST'
s_t_n5	Aoede	teacher	خَمْسَة
s_c_n5__1	Leda	child	خَمْسَة
s_c_n5__2	Autonoe	child	خَمْسَة
s_c_n5__3	Zephyr	child	خَمْسَة
t_n0	Aoede	teacher	صِفْر
t_n1	Aoede	teacher	وَاحِد
t_n2	Aoede	teacher	اِثْنَان
t_n3	Aoede	teacher	ثَلَاثَة
t_n4	Aoede	teacher	أَرْبَعَة
t_n5	Aoede	teacher	خَمْسَة
t_n6	Aoede	teacher	سِتَّة
t_n7	Aoede	teacher	سَبْعَة
t_n8	Aoede	teacher	ثَمَانِيَة
t_n9	Aoede	teacher	تِسْعَة
t_n10	Aoede	teacher	عَشَرَة
t_n11	Aoede	teacher	أَحَدَ عَشَرَ
t_n12	Aoede	teacher	اِثْنَا عَشَرَ
t_n13	Aoede	teacher	ثَلَاثَةَ عَشَرَ
t_n14	Aoede	teacher	أَرْبَعَةَ عَشَرَ
t_n15	Aoede	teacher	خَمْسَةَ عَشَرَ
t_n16	Aoede	teacher	سِتَّةَ عَشَرَ
t_n17	Aoede	teacher	سَبْعَةَ عَشَرَ
t_n18	Aoede	teacher	ثَمَانِيَةَ عَشَرَ
t_n19	Aoede	teacher	تِسْعَةَ عَشَرَ
t_n20	Aoede	teacher	عِشْرُونَ
t_t30	Aoede	teacher	ثَلَاثُونَ
t_t40	Aoede	teacher	أَرْبَعُونَ
t_t50	Aoede	teacher	خَمْسُونَ
t_t60	Aoede	teacher	سِتُّونَ
t_t70	Aoede	teacher	سَبْعُونَ
t_t80	Aoede	teacher	ثَمَانُونَ
t_t90	Aoede	teacher	تِسْعُونَ
t_t100	Aoede	teacher	مِائَة
t_h200	Aoede	teacher	مِئَتَانِ
t_and	Aoede	teacher	وَ
t_ask_count	Aoede	teacher	كَمْ عَدَدُ هَؤُلَاءِ؟
t_ask_compare	Aoede	teacher	أَيُّهُمَا أَكْثَر؟
t_ask_compare_num	Aoede	teacher	أَيُّ الرَّقَمَيْنِ أَكْبَر؟
t_ask_numline	Aoede	teacher	أَيُّ عَدَدٍ عِنْدَ الْعَلَامَة؟
t_ask_after	Aoede	teacher	مَا الْعَدَدُ الَّذِي بَعْدَ
t_ask_before	Aoede	teacher	مَا الْعَدَدُ الَّذِي قَبْلَ
t_ask_cubes	Aoede	teacher	كَمْ عَدَدُ الْمَكَعَّبَات؟
t_ask_cubes2	Aoede	teacher	كَمْ عَدَدُ هَذِهِ الْمَكَعَّبَات؟
t_ask_word	Aoede	teacher	اِقْرَأِ الْمَسْأَلَة
t_hint_ops	Aoede	teacher	الضَّرْبُ قَبْلَ الْجَمْع
t_fb_ok	Aoede	teacher	أَحْسَنْتَ!
t_fb_no	Aoede	teacher	حَاوِلْ فِي السُّؤَالِ الَّذِي بَعْدَهُ
t_fb_done	Aoede	teacher	خَلَّصْتَ الْمَرْحَلَة!
t_fb_retry	Aoede	teacher	لَمْ تُتْقِنْهَا بَعْد
t_fb_locked	Aoede	teacher	أَتْقِنِ الَّذِي قَبْلَهُ أَوَّلاً
t_fb_equal	Aoede	teacher	نَفْسُ الْعَدَد
t_fb_ok_adult	Aoede	teacher	إِجَابَةٌ صَحِيحَة
t_fb_no_adult	Aoede	teacher	إِجَابَةٌ غَيْرُ صَحِيحَة
t_fb_done_adult	Aoede	teacher	أَنْهَيْتَ الْمُسْتَوَى
t_fb_retry_adult	Aoede	teacher	لَمْ تَصِلْ إِلَى حَدِّ الْإِتْقَان
t_fb_locked_adult	Aoede	teacher	أَكْمِلِ الْمُسْتَوَى السَّابِقَ أَوَّلاً
t_fb_equal_adult	Aoede	teacher	مُتَسَاوِيَان
t_op_plus	Aoede	teacher	زَائِد
t_op_minus	Aoede	teacher	نَاقِص
t_op_times	Aoede	teacher	فِي
t_op_div	Aoede	teacher	عَلَى
t_op_equals	Aoede	teacher	يُسَاوِي
c_n0__1	Leda	child	صِفْر
c_n0__2	Autonoe	child	صِفْر
c_n0__3	Zephyr	child	صِفْر
c_n1__1	Leda	child	وَاحِد
c_n1__2	Autonoe	child	وَاحِد
c_n1__3	Zephyr	child	وَاحِد
c_n2__1	Leda	child	اِثْنَان
c_n2__2	Autonoe	child	اِثْنَان
c_n2__3	Zephyr	child	اِثْنَان
c_n3__1	Leda	child	ثَلَاثَة
c_n3__2	Autonoe	child	ثَلَاثَة
c_n3__3	Zephyr	child	ثَلَاثَة
c_n4__1	Leda	child	أَرْبَعَة
c_n4__2	Autonoe	child	أَرْبَعَة
c_n4__3	Zephyr	child	أَرْبَعَة
c_n5__1	Leda	child	خَمْسَة
c_n5__2	Autonoe	child	خَمْسَة
c_n5__3	Zephyr	child	خَمْسَة
c_n6__1	Leda	child	سِتَّة
c_n6__2	Autonoe	child	سِتَّة
c_n6__3	Zephyr	child	سِتَّة
c_n7__1	Leda	child	سَبْعَة
c_n7__2	Autonoe	child	سَبْعَة
c_n7__3	Zephyr	child	سَبْعَة
c_n8__1	Leda	child	ثَمَانِيَة
c_n8__2	Autonoe	child	ثَمَانِيَة
c_n8__3	Zephyr	child	ثَمَانِيَة
c_n9__1	Leda	child	تِسْعَة
c_n9__2	Autonoe	child	تِسْعَة
c_n9__3	Zephyr	child	تِسْعَة
c_n10__1	Leda	child	عَشَرَة
c_n10__2	Autonoe	child	عَشَرَة
c_n10__3	Zephyr	child	عَشَرَة
c_n11__1	Leda	child	أَحَدَ عَشَرَ
c_n11__2	Autonoe	child	أَحَدَ عَشَرَ
c_n11__3	Zephyr	child	أَحَدَ عَشَرَ
c_n12__1	Leda	child	اِثْنَا عَشَرَ
c_n12__2	Autonoe	child	اِثْنَا عَشَرَ
c_n12__3	Zephyr	child	اِثْنَا عَشَرَ
c_n13__1	Leda	child	ثَلَاثَةَ عَشَرَ
c_n13__2	Autonoe	child	ثَلَاثَةَ عَشَرَ
c_n13__3	Zephyr	child	ثَلَاثَةَ عَشَرَ
c_n14__1	Leda	child	أَرْبَعَةَ عَشَرَ
c_n14__2	Autonoe	child	أَرْبَعَةَ عَشَرَ
c_n14__3	Zephyr	child	أَرْبَعَةَ عَشَرَ
c_n15__1	Leda	child	خَمْسَةَ عَشَرَ
c_n15__2	Autonoe	child	خَمْسَةَ عَشَرَ
c_n15__3	Zephyr	child	خَمْسَةَ عَشَرَ
c_n16__1	Leda	child	سِتَّةَ عَشَرَ
c_n16__2	Autonoe	child	سِتَّةَ عَشَرَ
c_n16__3	Zephyr	child	سِتَّةَ عَشَرَ
c_n17__1	Leda	child	سَبْعَةَ عَشَرَ
c_n17__2	Autonoe	child	سَبْعَةَ عَشَرَ
c_n17__3	Zephyr	child	سَبْعَةَ عَشَرَ
c_n18__1	Leda	child	ثَمَانِيَةَ عَشَرَ
c_n18__2	Autonoe	child	ثَمَانِيَةَ عَشَرَ
c_n18__3	Zephyr	child	ثَمَانِيَةَ عَشَرَ
c_n19__1	Leda	child	تِسْعَةَ عَشَرَ
c_n19__2	Autonoe	child	تِسْعَةَ عَشَرَ
c_n19__3	Zephyr	child	تِسْعَةَ عَشَرَ
c_n20__1	Leda	child	عِشْرُونَ
c_n20__2	Autonoe	child	عِشْرُونَ
c_n20__3	Zephyr	child	عِشْرُونَ
c_t30__1	Leda	child	ثَلَاثُونَ
c_t30__2	Autonoe	child	ثَلَاثُونَ
c_t30__3	Zephyr	child	ثَلَاثُونَ
c_t40__1	Leda	child	أَرْبَعُونَ
c_t40__2	Autonoe	child	أَرْبَعُونَ
c_t40__3	Zephyr	child	أَرْبَعُونَ
c_t50__1	Leda	child	خَمْسُونَ
c_t50__2	Autonoe	child	خَمْسُونَ
c_t50__3	Zephyr	child	خَمْسُونَ
c_t60__1	Leda	child	سِتُّونَ
c_t60__2	Autonoe	child	سِتُّونَ
c_t60__3	Zephyr	child	سِتُّونَ
c_t70__1	Leda	child	سَبْعُونَ
c_t70__2	Autonoe	child	سَبْعُونَ
c_t70__3	Zephyr	child	سَبْعُونَ
c_t80__1	Leda	child	ثَمَانُونَ
c_t80__2	Autonoe	child	ثَمَانُونَ
c_t80__3	Zephyr	child	ثَمَانُونَ
c_t90__1	Leda	child	تِسْعُونَ
c_t90__2	Autonoe	child	تِسْعُونَ
c_t90__3	Zephyr	child	تِسْعُونَ
c_t100__1	Leda	child	مِائَة
c_t100__2	Autonoe	child	مِائَة
c_t100__3	Zephyr	child	مِائَة
c_h200__1	Leda	child	مِئَتَانِ
c_h200__2	Autonoe	child	مِئَتَانِ
c_h200__3	Zephyr	child	مِئَتَانِ
c_and__1	Leda	child	وَ
c_and__2	Autonoe	child	وَ
c_and__3	Zephyr	child	وَ
c_ln_01__1	Leda	child	أَلِف
c_ln_01__2	Autonoe	child	أَلِف
c_ln_01__3	Zephyr	child	أَلِف
c_ln_02__1	Leda	child	بَاء
c_ln_02__2	Autonoe	child	بَاء
c_ln_02__3	Zephyr	child	بَاء
c_ln_03__1	Leda	child	تَاء
c_ln_03__2	Autonoe	child	تَاء
c_ln_03__3	Zephyr	child	تَاء
c_ln_04__1	Leda	child	ثَاء
c_ln_04__2	Autonoe	child	ثَاء
c_ln_04__3	Zephyr	child	ثَاء
c_ln_05__1	Leda	child	جِيم
c_ln_05__2	Autonoe	child	جِيم
c_ln_05__3	Zephyr	child	جِيم
c_ln_06__1	Leda	child	حَاء
c_ln_06__2	Autonoe	child	حَاء
c_ln_06__3	Zephyr	child	حَاء
c_ln_07__1	Leda	child	خَاء
c_ln_07__2	Autonoe	child	خَاء
c_ln_07__3	Zephyr	child	خَاء
c_ln_08__1	Leda	child	دَال
c_ln_08__2	Autonoe	child	دَال
c_ln_08__3	Zephyr	child	دَال
c_ln_09__1	Leda	child	ذَال
c_ln_09__2	Autonoe	child	ذَال
c_ln_09__3	Zephyr	child	ذَال
c_ln_10__1	Leda	child	رَاء
c_ln_10__2	Autonoe	child	رَاء
c_ln_10__3	Zephyr	child	رَاء
c_ln_11__1	Leda	child	زَاي
c_ln_11__2	Autonoe	child	زَاي
c_ln_11__3	Zephyr	child	زَاي
c_ln_12__1	Leda	child	سِين
c_ln_12__2	Autonoe	child	سِين
c_ln_12__3	Zephyr	child	سِين
c_ln_13__1	Leda	child	شِين
c_ln_13__2	Autonoe	child	شِين
c_ln_13__3	Zephyr	child	شِين
c_ln_14__1	Leda	child	صَاد
c_ln_14__2	Autonoe	child	صَاد
c_ln_14__3	Zephyr	child	صَاد
c_ln_15__1	Leda	child	ضَاد
c_ln_15__2	Autonoe	child	ضَاد
c_ln_15__3	Zephyr	child	ضَاد
c_ln_16__1	Leda	child	طَاء
c_ln_16__2	Autonoe	child	طَاء
c_ln_16__3	Zephyr	child	طَاء
c_ln_17__1	Leda	child	ظَاء
c_ln_17__2	Autonoe	child	ظَاء
c_ln_17__3	Zephyr	child	ظَاء
c_ln_18__1	Leda	child	عَيْن
c_ln_18__2	Autonoe	child	عَيْن
c_ln_18__3	Zephyr	child	عَيْن
c_ln_19__1	Leda	child	غَيْن
c_ln_19__2	Autonoe	child	غَيْن
c_ln_19__3	Zephyr	child	غَيْن
c_ln_20__1	Leda	child	فَاء
c_ln_20__2	Autonoe	child	فَاء
c_ln_20__3	Zephyr	child	فَاء
c_ln_21__1	Leda	child	قَاف
c_ln_21__2	Autonoe	child	قَاف
c_ln_21__3	Zephyr	child	قَاف
c_ln_22__1	Leda	child	كَاف
c_ln_22__2	Autonoe	child	كَاف
c_ln_22__3	Zephyr	child	كَاف
c_ln_23__1	Leda	child	لَام
c_ln_23__2	Autonoe	child	لَام
c_ln_23__3	Zephyr	child	لَام
c_ln_24__1	Leda	child	مِيم
c_ln_24__2	Autonoe	child	مِيم
c_ln_24__3	Zephyr	child	مِيم
c_ln_25__1	Leda	child	نُون
c_ln_25__2	Autonoe	child	نُون
c_ln_25__3	Zephyr	child	نُون
c_ln_26__1	Leda	child	هَاء
c_ln_26__2	Autonoe	child	هَاء
c_ln_26__3	Zephyr	child	هَاء
c_ln_27__1	Leda	child	وَاو
c_ln_27__2	Autonoe	child	وَاو
c_ln_27__3	Zephyr	child	وَاو
c_ln_28__1	Leda	child	يَاء
c_ln_28__2	Autonoe	child	يَاء
c_ln_28__3	Zephyr	child	يَاء
c_hk_fatha	Leda	child	فَتْحَة
c_hk_damma	Leda	child	ضَمَّة
c_hk_kasra	Leda	child	كَسْرَة
c_hk_sukun	Leda	child	سُكُون
c_hk_madd_alif	Leda	child	مَدُّ الْأَلِف
c_hk_madd_waw	Leda	child	مَدُّ الْوَاو
c_hk_madd_ya	Leda	child	مَدُّ الْيَاء
c_hk_tanween_fath	Leda	child	تَنْوِينُ الْفَتْح
c_hk_tanween_damm	Leda	child	تَنْوِينُ الضَّمّ
c_hk_tanween_kasr	Leda	child	تَنْوِينُ الْكَسْر
t_word_samaa	Aoede	teacher	سَمَاءٌ
MANIFEST
fi

total=$(wc -l < "$MAN")
done_count() { find "$OUT" -maxdepth 1 -name '*.wav' | wc -l | tr -d ' '; }

cmd=${1:-status}
case "$cmd" in
  status)
    d=$(done_count); echo "total=$total done=$d left=$(( total - d ))"
    ;;
  batch)
    n=${2:-30}; launched=0; names=()
    while IFS=$'\t' read -r id voice kind text; do
      [ -f "$OUT/$id.wav" ] && continue
      [ "$launched" -ge "$n" ] && break
      if [ "$kind" = "teacher" ]; then inst=$INST_teacher; else inst=$INST_child; fi
      tools speak --voice "$voice" --instructions "$inst" --text "$text" --json --async "spk_$id" >/dev/null 2>&1
      names+=("spk_$id"); launched=$((launched+1))
    done < "$MAN"
    echo "launched=$launched"
    if [ "$launched" -gt 0 ]; then
      tools async wait "${names[@]}" >/dev/null 2>&1 || true
      ok=0; bad=0
      for nm in "${names[@]}"; do
        id=${nm#spk_}
        fp=$(jq -r '.audio.file_path // empty' "/tmp/tool-async/$nm.json" 2>/dev/null)
        if [ -n "$fp" ] && [ -f "$fp" ]; then cp "$fp" "$OUT/$id.wav"; ok=$((ok+1)); else echo "FAIL $id"; bad=$((bad+1)); fi
      done
      echo "saved=$ok failed=$bad"
    fi
    d=$(done_count); echo "left=$(( total - d ))"
    ;;
  zip)
    python3 - "$OUT" <<'PYZIP'
import sys, os, zipfile
out = sys.argv[1]
names = sorted(n for n in os.listdir(out) if n.endswith('.wav'))
zp = '/downloads/numbers-voice-raw.zip'
with zipfile.ZipFile(zp, 'w', zipfile.ZIP_DEFLATED, compresslevel=6) as z:
    for n in names:
        z.write(os.path.join(out, n), n)
print(zp, os.path.getsize(zp), 'bytes,', len(names), 'clips')
PYZIP
    ;;
  *)
    echo "usage: bash gen_numbers_voice.sh [status|batch N|zip]"
    ;;
esac
