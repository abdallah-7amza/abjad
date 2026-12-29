/* ============================================================
   قائمة الكلمات المطلوب تسجيلها لقسم الأرقام
   الملف: data/numbers-voice-list.js
   المصدر الوحيد للحقيقة: صفحة التسجيل (tools/record-numbers.html)
   والكود (js/screens/numbers.js) بيقروا من هنا.

   كل عنصر:
   id    : المفتاح اللي البنك بيتحفظ بيه — مايتغيرش أبداً
   text  : المكتوب بالحركات زي ما بيتقال
   hint  : توضيح صغير يظهر تحت الكلمة وقت التسجيل (اختياري)
   group : مجموعة العرض
   ============================================================ */
'use strict';

const NUM_VOICE_GROUPS = [
  { key: 'nums', title: 'الأرقام من ٠ إلى ٢٠', note: 'كل رقم لوحده، بصوت عادي مش سريع.', core: true },
  { key: 'tens', title: 'العشرات والمئات', note: 'عشرين، تلاتين… لحد مِائَة، وكمان مِئَتَانِ.', core: true },
  { key: 'link', title: 'حرف الوصل', note: 'حرف الواو لوحده — بيتحط بين الآحاد والعشرات (٢٤ = أربعة وَعشرين).', core: true },
  { key: 'ask', title: 'سطور الأسئلة', note: 'الجُمل اللي الشاشة بتقولها قبل كل سؤال، زي ما هي مكتوبة في الكود.', core: true },
  { key: 'fb', title: 'ردود وضع الأطفال', note: 'التشجيع اللي الطفل بيسمعه بعد الإجابة.', core: false },
  { key: 'fba', title: 'ردود وضع الكبار', note: 'نفس الردود بلهجة أكبر، من غير كلام أطفال.', core: false },
  { key: 'lvl', title: 'أسماء المستويات', note: 'اسم المستوى اللي بيتقال أول ما الطفل يفتحه.', core: false },
  { key: 'op', title: 'كلمات العمليات', note: 'زائد، ناقص، في، على، يساوي — المعادلات في الكود مكتوبة برموز، والكلام ده إضافة مني عشان الطفل اللي مايقراش يفهم.', core: false }
];

const NUM_VOICE_ITEMS = [
  /* ---------- الأرقام ---------- */
  { id: 'n0', group: 'nums', text: 'صِفْر' },
  { id: 'n1', group: 'nums', text: 'وَاحِد' },
  { id: 'n2', group: 'nums', text: 'اِثْنَان' },
  { id: 'n3', group: 'nums', text: 'ثَلَاثَة' },
  { id: 'n4', group: 'nums', text: 'أَرْبَعَة' },
  { id: 'n5', group: 'nums', text: 'خَمْسَة' },
  { id: 'n6', group: 'nums', text: 'سِتَّة' },
  { id: 'n7', group: 'nums', text: 'سَبْعَة' },
  { id: 'n8', group: 'nums', text: 'ثَمَانِيَة' },
  { id: 'n9', group: 'nums', text: 'تِسْعَة' },
  { id: 'n10', group: 'nums', text: 'عَشَرَة' },
  { id: 'n11', group: 'nums', text: 'أَحَدَ عَشَرَ' },
  { id: 'n12', group: 'nums', text: 'اِثْنَا عَشَرَ' },
  { id: 'n13', group: 'nums', text: 'ثَلَاثَةَ عَشَرَ' },
  { id: 'n14', group: 'nums', text: 'أَرْبَعَةَ عَشَرَ' },
  { id: 'n15', group: 'nums', text: 'خَمْسَةَ عَشَرَ' },
  { id: 'n16', group: 'nums', text: 'سِتَّةَ عَشَرَ' },
  { id: 'n17', group: 'nums', text: 'سَبْعَةَ عَشَرَ' },
  { id: 'n18', group: 'nums', text: 'ثَمَانِيَةَ عَشَرَ' },
  { id: 'n19', group: 'nums', text: 'تِسْعَةَ عَشَرَ' },
  { id: 'n20', group: 'nums', text: 'عِشْرُونَ' },

  /* ---------- العشرات والمئات ---------- */
  { id: 't30', group: 'tens', text: 'ثَلَاثُونَ' },
  { id: 't40', group: 'tens', text: 'أَرْبَعُونَ' },
  { id: 't50', group: 'tens', text: 'خَمْسُونَ' },
  { id: 't60', group: 'tens', text: 'سِتُّونَ' },
  { id: 't70', group: 'tens', text: 'سَبْعُونَ' },
  { id: 't80', group: 'tens', text: 'ثَمَانُونَ' },
  { id: 't90', group: 'tens', text: 'تِسْعُونَ' },
  { id: 't100', group: 'tens', text: 'مِائَة', hint: 'مية' },
  { id: 'h200', group: 'tens', text: 'مِئَتَانِ', hint: 'ميتين' },

  /* ---------- حرف الوصل ---------- */
  { id: 'and', group: 'link', text: 'وَ', hint: 'حرف واحد قصير — الواو بس' },

  /* ---------- سطور الأسئلة (من strings الكود) ---------- */
  { id: 'ask_count', group: 'ask', text: 'كَمْ عَدَدُ هَؤُلَاءِ؟', hint: 'سؤال العدّ — للناس بس، مش مستخدم دلوقتي' },
  { id: 'ask_count2', group: 'ask', text: 'كَمْ عَدَدُ هَذِهِ؟', hint: 'سؤال العدّ المستخدم في الشاشة' },
  { id: 'ask_compare', group: 'ask', text: 'أَيُّهُمَا أَكْثَر؟', hint: 'مقارنة مجموعتين' },
  { id: 'ask_compare_num', group: 'ask', text: 'أَيُّ الرَّقَمَيْنِ أَكْبَر؟', hint: 'مقارنة رقمين' },
  { id: 'ask_numline', group: 'ask', text: 'أَيُّ عَدَدٍ عِنْدَ الْعَلَامَة؟', hint: 'خط الأعداد' },
  { id: 'ask_after', group: 'ask', text: 'مَا الْعَدَدُ الَّذِي بَعْدَ', hint: 'بيتقال بعدها الرقم على طول' },
  { id: 'ask_before', group: 'ask', text: 'مَا الْعَدَدُ الَّذِي قَبْلَ', hint: 'بيتقال بعدها الرقم على طول' },
  { id: 'ask_cubes', group: 'ask', text: 'كَمْ عَدَدُ الْمَكَعَّبَات؟', hint: 'مستوى ١١–٢٠' },
  { id: 'ask_cubes2', group: 'ask', text: 'كَمْ عَدَدُ هَذِهِ الْمَكَعَّبَات؟', hint: 'مستوى العشرات والآحاد' },
  { id: 'ask_word', group: 'ask', text: 'اِقْرَأِ الْمَسْأَلَة', hint: 'المسائل الكلامية' },
  { id: 'hint_ops', group: 'ask', text: 'الضَّرْبُ قَبْلَ الْجَمْع', hint: 'تلميح ترتيب العمليات' },

  /* ---------- ردود وضع الأطفال ---------- */
  { id: 'fb_ok', group: 'fb', text: 'أَحْسَنْتَ!' },
  { id: 'fb_no', group: 'fb', text: 'حَاوِلْ فِي السُّؤَالِ الَّذِي بَعْدَهُ' },
  { id: 'fb_done', group: 'fb', text: 'خَلَّصْتَ الْمَرْحَلَة!' },
  { id: 'fb_retry', group: 'fb', text: 'لَمْ تُتْقِنْهَا بَعْد' },
  { id: 'fb_locked', group: 'fb', text: 'أَتْقِنِ الَّذِي قَبْلَهُ أَوَّلاً' },
  { id: 'fb_equal', group: 'fb', text: 'نَفْسُ الْعَدَد' },
  { id: 'fb_next', group: 'fb', text: 'التَّالِي', needs_recording: true },
  { id: 'fb_progress', group: 'fb', text: 'سُؤَال', needs_recording: true },

  /* ---------- ردود وضع الكبار ---------- */
  { id: 'fb_ok_adult', group: 'fba', text: 'إِجَابَةٌ صَحِيحَة' },
  { id: 'fb_no_adult', group: 'fba', text: 'إِجَابَةٌ غَيْرُ صَحِيحَة' },
  { id: 'fb_done_adult', group: 'fba', text: 'أَنْهَيْتَ الْمُسْتَوَى' },
  { id: 'fb_retry_adult', group: 'fba', text: 'لَمْ تَصِلْ إِلَى حَدِّ الْإِتْقَان' },
  { id: 'fb_locked_adult', group: 'fba', text: 'أَكْمِلِ الْمُسْتَوَى السَّابِقَ أَوَّلاً' },
  { id: 'fb_equal_adult', group: 'fba', text: 'مُتَسَاوِيَان' },
  { id: 'fb_next_adult', group: 'fba', text: 'التَّالِي', needs_recording: true },

  /* ---------- أسماء المستويات ---------- */
  { id: 'lvl_count5', group: 'lvl', text: 'أَعُدُّ حَتَّى ٥', hint: 'اقرأها: أعُدُّ حتى خَمْسَة', needs_recording: true },
  { id: 'lvl_count10', group: 'lvl', text: 'أَعُدُّ حَتَّى ١٠', hint: 'اقرأها: أعُدُّ حتى عَشَرَة', needs_recording: true },
  { id: 'lvl_more', group: 'lvl', text: 'أَكْثَرُ أَمْ أَقَلّ', needs_recording: true },
  { id: 'lvl_numline', group: 'lvl', text: 'خَطُّ الْأَعْدَاد', needs_recording: true },
  { id: 'lvl_add10', group: 'lvl', text: 'الْجَمْعُ حَتَّى ١٠', hint: 'اقرأها: الجمع حتى عَشَرَة', needs_recording: true },
  { id: 'lvl_sub10', group: 'lvl', text: 'الطَّرْحُ حَتَّى ١٠', hint: 'اقرأها: الطرح حتى عَشَرَة', needs_recording: true },
  { id: 'lvl_teens', group: 'lvl', text: 'مِنْ ١١ إِلَى ٢٠', hint: 'اقرأها: من أحدَ عَشَرَ إلى عِشرين', needs_recording: true },
  { id: 'lvl_missing', group: 'lvl', text: 'الْعَدَدُ النَّاقِص', needs_recording: true },
  { id: 'lvl_tens', group: 'lvl', text: 'الْعَشَرَاتُ وَالْآحَاد', needs_recording: true },
  { id: 'lvl_add100', group: 'lvl', text: 'جَمْعٌ وَطَرْحٌ حَتَّى ١٠٠', hint: 'اقرأها: جمع وطرح حتى مِائَة', needs_recording: true },
  { id: 'lvl_mul', group: 'lvl', text: 'الضَّرْبُ كَجَمْعٍ مُتَكَرِّر', needs_recording: true },
  { id: 'lvl_div', group: 'lvl', text: 'الْقِسْمَةُ وَالْأَعْدَادُ الْكَبِيرَة', needs_recording: true },
  { id: 'lvl_words', group: 'lvl', text: 'مَسَائِلُ كَلَامِيَّةٌ وَتَرْتِيبُ الْعَمَلِيَّات', needs_recording: true },

  /* ---------- كلمات العمليات ---------- */
  { id: 'op_plus', group: 'op', text: 'زَائِد' },
  { id: 'op_minus', group: 'op', text: 'نَاقِص' },
  { id: 'op_times', group: 'op', text: 'فِي', hint: 'زي: أربعة في خمسة' },
  { id: 'op_div', group: 'op', text: 'عَلَى', hint: 'زي: تمانية على اتنين' },
  { id: 'op_equals', group: 'op', text: 'يُسَاوِي' }
];

/* ترتيب المجموعات: الأساسي الأول */
const NUM_VOICE_ORDER = NUM_VOICE_GROUPS.map(g => g.key);
NUM_VOICE_ITEMS.sort((a, b) => NUM_VOICE_ORDER.indexOf(a.group) - NUM_VOICE_ORDER.indexOf(b.group));
