/* ============================================================
   بيانات المنهج: الحروف الـ28 والكلمات والصور
   الملف: data/curriculum.js
   ============================================================ */
'use strict';
  // === 1. VERIFIED ARABIC CURRICULUM (28 Letters) + VERIFIED YOUTUBE VIDEO IDS ===
  const LETTERS = [
    { ch: 'أ', name: 'أَلِف', word: 'أَرْنَبٌ', phrase: 'أَرْنَبٌ يَقْفِزُ فَرِحًا', emoji: '🐰', color: '#2B3A7A', bg: '#FFE5E5', yt: 'ZioWHsqIykY', ytCh: 'Learn with Zakaria' },
    { ch: 'ب', name: 'بَاء', word: 'بَطَّةٌ', phrase: 'بَطَّةٌ تَسْبَحُ سَرِيعًا', emoji: '🦆', color: '#8F5206', bg: '#FFF3CD', yt: 'ix5p4xQ78q0', ytCh: 'Learn with Zakaria' },
    { ch: 'ت', name: 'تَاء', word: 'تُفَّاحَةٌ', phrase: 'تُفَّاحَةٌ حَمْرَاءُ لَذِيذَةٌ', emoji: '🍎', color: '#B5382A', bg: '#FADBD8', yt: 'WKQWMOaAZLs', ytCh: 'Learn with Zakaria' },
    { ch: 'ث', name: 'ثَاء', word: 'ثَلْجٌ', phrase: 'ثَلْجٌ بَارِدٌ نَاعِمٌ', emoji: '❄️', color: '#1A6B6A', bg: '#E0F7FA', yt: 'FOCaDyiRoHA', ytCh: 'Learn with Zakaria' },
    { ch: 'ج', name: 'جِيم', word: 'جَزَرٌ', phrase: 'جَزَرٌ طَازَجٌ مُقَرْمِشٌ', emoji: '🥕', color: '#B55609', bg: '#FFE8D6', yt: 'R32S59TLbjQ', ytCh: 'Learn with Zakaria' },
    { ch: 'ح', name: 'حَاء', word: 'حُوتٌ', phrase: 'حُوتٌ أَزْرَقُ لَطِيفٌ', emoji: '🐳', color: '#1D5499', bg: '#E3F2FD', yt: 'Hih5GeRoLI4', ytCh: 'Learn with Zakaria' },
    { ch: 'خ', name: 'خَاء', word: 'خَرُوفٌ', phrase: 'خَرُوفٌ أَبْيَضُ نَاعِمٌ', emoji: '🐑', color: '#5C4B3F', bg: '#EFEBE9', yt: 'Smn_m36Vyxg', ytCh: 'Learn with Zakaria' },
    { ch: 'د', name: 'دَال', word: 'دُبٌّ', phrase: 'دُبٌّ صَغِيرٌ لَطِيفٌ', emoji: '🧸', color: '#8F5206', bg: '#FEF3C7', yt: 'sq0K5ANKF58', ytCh: 'SIRAJ' },
    { ch: 'ذ', name: 'ذَال', word: 'ذُرَةٌ', phrase: 'ذُرَةٌ صَفْرَاءُ حُلْوَةٌ', emoji: '🌽', color: '#8F5206', bg: '#FEF9C3', yt: 'cZaKFTsUOEM', ytCh: 'SIRAJ' },
    { ch: 'ر', name: 'رَاء', word: 'رِيشَةٌ', phrase: 'رِيشَةٌ خَفِيفَةٌ مُلَوَّنَةٌ', emoji: '🪶', color: '#1A6B6A', bg: '#CCFBF1', yt: 'uhZjqOxrkl0', ytCh: 'SIRAJ' },
    { ch: 'ز', name: 'زَاي', word: 'زَهْرَةٌ', phrase: 'زَهْرَةٌ وَرْدِيَّةٌ جَمِيلَةٌ', emoji: '🌸', color: '#9D174D', bg: '#FCE7F3', yt: 'yQ4zpM0gEkY', ytCh: 'SIRAJ' },
    { ch: 'س', name: 'سِين', word: 'سَمَكَةٌ', phrase: 'سَمَكَةٌ تَسْبَحُ مَرِحَةً', emoji: '🐟', color: '#1E7091', bg: '#CFFAFE', yt: '_3J4UHk-xXk', ytCh: 'SIRAJ' },
    { ch: 'ش', name: 'شِين', word: 'شَمْسٌ', phrase: 'شَمْسٌ مُشْرِقَةٌ دَافِئَةٌ', emoji: '☀️', color: '#8F5206', bg: '#FEF3C7', yt: 'AdtKtENREJ4', ytCh: 'SIRAJ' },
    { ch: 'ص', name: 'صَاد', word: 'صُوصٌ', phrase: 'صُوصٌ أَصْفَرُ صَغِيرٌ', emoji: '🐥', color: '#8F5206', bg: '#FEFCE8', yt: 'fXvhdH1U9EY', ytCh: 'SIRAJ' },
    { ch: 'ض', name: 'ضَاد', word: 'ضِفْدَعٌ', phrase: 'ضِفْدَعٌ أَخْضَرُ يَقْفِزُ', emoji: '🐸', color: '#2C6B33', bg: '#DCFCE7', yt: 'j89g5bvWmtM', ytCh: 'SIRAJ' },
    { ch: 'ط', name: 'طَاء', word: 'طَائِرَةٌ', phrase: 'طَائِرَةٌ تَطِيرُ عَالِيًا', emoji: '✈️', color: '#1D5499', bg: '#DBEAFE', yt: 'Tv0JMia7bl0', ytCh: 'Learn with Zakaria' },
    { ch: 'ظ', name: 'ظَاء', word: 'ظَرْفٌ', phrase: 'ظَرْفٌ أَبْيَضُ مُغْلَقٌ', emoji: '✉️', color: '#2B3A7A', bg: '#E0E7FF', yt: '8JbO9F3IB8s', ytCh: 'Learn with Zakaria' },
    { ch: 'ع', name: 'عَيْن', word: 'عِنَبٌ', phrase: 'عِنَبٌ بَنَفْسَجِيٌّ حُلْوٌ', emoji: '🍇', color: '#6E2D6E', bg: '#F3E8FF', yt: 'o6GwbR6QSzk', ytCh: 'Learn with Zakaria' },
    { ch: 'غ', name: 'غَيْن', word: 'غَيْمَةٌ', phrase: 'غَيْمَةٌ بَيْضَاءُ نَاعِمَةٌ', emoji: '☁️', color: '#334155', bg: '#F1F5F9', yt: '0wdxnrwbrBE', ytCh: 'Learn with Zakaria' },
    { ch: 'ف', name: 'فَاء', word: 'فَرَاوِلَةٌ', phrase: 'فَرَاوِلَةٌ حَمْرَاءُ لَذِيذَةٌ', emoji: '🍓', color: '#B5382A', bg: '#FFE4E6', yt: 'NQiM7cps9Ps', ytCh: 'Learn with Zakaria' },
    { ch: 'ق', name: 'قَاف', word: 'قِطَّةٌ', phrase: 'قِطَّةٌ لَطِيفَةٌ تَلْعَبُ', emoji: '🐱', color: '#6E2D6E', bg: '#F3E8FF', yt: 'gCfpfFcdDBI', ytCh: 'Learn with Zakaria' },
    { ch: 'ك', name: 'كَاف', word: 'كُرَةٌ', phrase: 'كُرَةٌ كَبِيرَةٌ مُلَوَّنَةٌ', emoji: '⚽', color: '#2C6B33', bg: '#D1FAE5', yt: 'VNbQqN49duY', ytCh: 'Learn with Zakaria' },
    { ch: 'ل', name: 'لَام', word: 'لَيْمُونٌ', phrase: 'لَيْمُونٌ أَصْفَرُ مُنْعِشٌ', emoji: '🍋', color: '#2C6B33', bg: '#ECFCCB', yt: 'DwspSODRREE', ytCh: 'Learn with Zakaria' },
    { ch: 'م', name: 'مِيم', word: 'مَوْزٌ', phrase: 'مَوْزٌ أَصْفَرُ حُلْوٌ', emoji: '🍌', color: '#8F5206', bg: '#FEF3C7', yt: '55yuDuEn7sw', ytCh: 'Learn with Zakaria' },
    { ch: 'ن', name: 'نُون', word: 'نَجْمَةٌ', phrase: 'نَجْمَةٌ ذَهَبِيَّةٌ تَلْمَعُ', emoji: '⭐', color: '#8F5206', bg: '#FFFBEB', yt: '2RqUkWKr4N0', ytCh: 'Learn with Zakaria' },
    { ch: 'ه', name: 'هَاء', word: 'هَدِيَّةٌ', phrase: 'هَدِيَّةٌ جَمِيلَةٌ مُلَوَّنَةٌ', emoji: '🎁', color: '#9D174D', bg: '#FDF2F8', yt: 'nl4fmttRH5Y', ytCh: 'Learn with Zakaria' },
    { ch: 'و', name: 'وَاو', word: 'وَرْدَةٌ', phrase: 'وَرْدَةٌ حَمْرَاءُ عَطِرَةٌ', emoji: '🌹', color: '#B5382A', bg: '#FEE2E2', yt: 'PVdZ5efDOx4', ytCh: 'Learn with Zakaria' },
    { ch: 'ي', name: 'يَاء', word: 'يَدٌ', phrase: 'يَدٌ صَغِيرَةٌ تُلَوِّحُ', emoji: '👋', color: '#1E7091', bg: '#E0F2FE', yt: 'nP0ftHMBlWk', ytCh: 'Learn with Zakaria' }
  ];

  // Full Alphabet Songs (Verified IDs)
  const FULL_SONGS = [
    { id: 'OQs8g1DN55o', title: 'أغنية الحروف بدون موسيقى — ألف أرنب', channel: 'تعلم مع زكريا' },
    { id: 'zr9RaXlMEP8', title: 'أنشودة الحروف العربية للأطفال', channel: 'آدم ومشمش' },
    { id: 'ZnnPhPAWxg4', title: 'أنشودة الحروف — ألف أرنب يجري يلعب', channel: 'قناة طم طم' },
    { id: 'tWXFrqMMHn0', title: 'أغنية الحروف الكاملة — احفظ بسهولة', channel: 'قناة طم طم' },
    { id: 'NaqoVRuXDp8', title: 'أنشودة الحروف (توزيع جديد)', channel: 'طيور بيبي' }
  ];

  // User's Primary Educational YouTube Playlist (Embedded Directly)
  const USER_PLAYLIST_ID = 'PLAvNNkZLQQSfkXI_nBs4TN5QM84iES7wu';
  const USER_PLAYLIST_URL = `https://www.youtube.com/playlist?list=${USER_PLAYLIST_ID}`;
  const USER_PLAYLIST_EMBED = `https://www.youtube-nocookie.com/embed/videoseries?list=${USER_PLAYLIST_ID}&rel=0&playsinline=1&iv_load_policy=3&hl=ar`;

  // Sticker Catalog (28 matching friendly stickers)
  const STICKERS = LETTERS.map((l, idx) => ({
    id: `stk_${idx}`,
    label: l.word,
    emoji: l.emoji,
    letter: l.ch
  }));

  const LETTER_FORMS = {"أ":{"i":"أ","m":"ـأ","f":"ـأ","wi":"أَسَدٌ","ei":"🦁","wm":"فَأْرٌ","em":"🐭","wf":"خَبَأَ","ef":"🙈"},"ب":{"i":"بـ","m":"ـبـ","f":"ـب","wi":"بَطَّةٌ","ei":"🦆","wm":"خُبْزٌ","em":"🍞","wf":"كَلْبٌ","ef":"🐶"},"ت":{"i":"تـ","m":"ـتـ","f":"ـت","wi":"تُفَّاحٌ","ei":"🍎","wm":"كِتَابٌ","em":"📖","wf":"بَيْتٌ","ef":"🏠"},"ث":{"i":"ثـ","m":"ـثـ","f":"ـث","wi":"ثَعْلَبٌ","ei":"🦊","wm":"كُمَّثْرَى","em":"🍐","wf":"مُثَلَّثٌ","ef":"🔺"},"ج":{"i":"جـ","m":"ـجـ","f":"ـج","wi":"جَمَلٌ","ei":"🐪","wm":"شَجَرَةٌ","em":"🌳","wf":"ثَلْجٌ","ef":"❄️"},"ح":{"i":"حـ","m":"ـحـ","f":"ـح","wi":"حِصَانٌ","ei":"🐴","wm":"بَحْرٌ","em":"🌊","wf":"تُفَّاحٌ","ef":"🍎"},"خ":{"i":"خـ","m":"ـخـ","f":"ـخ","wi":"خَرُوفٌ","ei":"🐑","wm":"نَخْلَةٌ","em":"🌴","wf":"بِطِّيخٌ","ef":"🍉"},"د":{"i":"د","m":"ـد","f":"ـد","wi":"دُبٌّ","ei":"🧸","wm":"هِدْيَةٌ","em":"🎁","wf":"يَدٌ","ef":"✋"},"ذ":{"i":"ذ","m":"ـذ","f":"ـذ","wi":"ذُرَةٌ","ei":"🌽","wm":"حِذَاءٌ","em":"👟","wf":"تِلْمِيذٌ","ef":"🧒"},"ر":{"i":"ر","m":"ـر","f":"ـر","wi":"رُمَّانٌ","ei":"🍓","wm":"خَرُوفٌ","em":"🐑","wf":"قَمَرٌ","ef":"🌙"},"ز":{"i":"ز","m":"ـز","f":"ـز","wi":"زَرَافَةٌ","ei":"🦒","wm":"جَزَرٌ","em":"🥕","wf":"خُبْزٌ","ef":"🍞"},"س":{"i":"سـ","m":"ـسـ","f":"ـس","wi":"سَمَكَةٌ","ei":"🐟","wm":"عَسَلٌ","em":"🍯","wf":"شَمْسٌ","ef":"☀️"},"ش":{"i":"شـ","m":"ـشـ","f":"ـش","wi":"شَمْسٌ","ei":"☀️","wm":"فَرَاشَةٌ","em":"🦋","wf":"عُشٌّ","ef":"🪺"},"ص":{"i":"صـ","m":"ـصـ","f":"ـص","wi":"صَقْرٌ","ei":"🦅","wm":"بَصَلٌ","em":"🧅","wf":"مِقَصٌّ","ef":"✂️"},"ض":{"i":"ضـ","m":"ـضـ","f":"ـض","wi":"ضِفْدَعٌ","ei":"🐸","wm":"خُضَارٌ","em":"🥦","wf":"بَيْضٌ","ef":"🥚"},"ط":{"i":"طـ","m":"ـطـ","f":"ـط","wi":"طَائِرٌ","ei":"🐦","wm":"بَطَّةٌ","em":"🦆","wf":"قِطٌّ","ef":"🐱"},"ظ":{"i":"ظـ","m":"ـظـ","f":"ـظ","wi":"ظَرْفٌ","ei":"✉️","wm":"نَظَّارَةٌ","em":"👓","wf":"حَافِظٌ","ef":"🛡️"},"ع":{"i":"عـ","m":"ـعـ","f":"ـع","wi":"عِنَبٌ","ei":"🍇","wm":"ثَعْلَبٌ","em":"🦊","wf":"ضِفْدَعٌ","ef":"🐸"},"غ":{"i":"غـ","m":"ـغـ","f":"ـغ","wi":"غَزَالٌ","ei":"🦌","wm":"بَبْغَاءٌ","em":"🦜","wf":"صَمْغٌ","ef":"🧴"},"ف":{"i":"فـ","m":"ـفـ","f":"ـف","wi":"فِيلٌ","ei":"🐘","wm":"تُفَّاحٌ","em":"🍎","wf":"خَرُوفٌ","ef":"🐑"},"ق":{"i":"قـ","m":"ـقـ","f":"ـق","wi":"قِطَّةٌ","ei":"🐱","wm":"بَقَرَةٌ","em":"🐄","wf":"وَرَقٌ","ef":"🍃"},"ك":{"i":"كـ","m":"ـكـ","f":"ـك","wi":"كَلْبٌ","ei":"🐶","wm":"سَمَكَةٌ","em":"🐟","wf":"مَلِكٌ","ef":"👑"},"ل":{"i":"لـ","m":"ـلـ","f":"ـل","wi":"لَيْمُونٌ","ei":"🍋","wm":"قَلَمٌ","em":"✏️","wf":"جَمَلٌ","ef":"🐪"},"م":{"i":"مـ","m":"ـمـ","f":"ـم","wi":"مَوْزٌ","ei":"🍌","wm":"شَمْسٌ","em":"☀️","wf":"قَلَمٌ","ef":"✏️"},"ن":{"i":"نـ","m":"ـنـ","f":"ـن","wi":"نَحْلَةٌ","ei":"🐝","wm":"أَرْنَبٌ","em":"🐰","wf":"لَبَنٌ","ef":"🥛"},"ه":{"i":"هـ","m":"ـهـ","f":"ـه","wi":"هُدْهُدٌ","ei":"🐦","wm":"زَهْرَةٌ","em":"🌸","wf":"وَجْهٌ","ef":"😊"},"و":{"i":"و","m":"ـو","f":"ـو","wi":"وَرْدَةٌ","ei":"🌹","wm":"مَوْزٌ","em":"🍌","wf":"دَلْوٌ","ef":"🪣"},"ي":{"i":"يـ","m":"ـيـ","f":"ـي","wi":"يَدٌ","ei":"✋","wm":"فِيلٌ","em":"🐘","wf":"كُرْسِيٌّ","ef":"🪑"}};
