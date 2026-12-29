<<<<<<< HEAD
/* كورس الإنجليزي — ٤٠ درس (data/english-lessons.js) */
=======
/* كورس الإنجليزي — دروس ١–٢٠ (data/english-lessons.js) */
>>>>>>> origin/main
'use strict';
const ENGLISH_COURSE = {
 "id": "en-kevin-liza",
 "title": "Kevin and Liza — English",
 "subtitle": "كورس النطق والقراءة الإنجليزية",
 "lang": "en",
 "lessons": [
  {
   "id": "en-l01",
   "order": 1,
   "title_ar": "الدرس ١ — الصوت /æ/ مش /e/",
   "goal_ar": "الطفل يفرّق بين /æ/ و /e/ في السمع والنطق، ويقول كلمات فيها /æ/ بوضوح",
   "phoneme": "/æ/",
   "phoneme_audio": "en/phoneme/ae.mp3",
   "key_words": [
    {
     "word": "cat",
     "ar": "قطة",
     "emoji": "🐱",
     "audio": "en/word/cat.mp3"
    },
    {
     "word": "bag",
     "ar": "شنطة",
     "emoji": "🎒",
     "audio": "en/word/bag.mp3"
    },
    {
     "word": "hat",
     "ar": "قبعة",
     "emoji": "🎩",
     "audio": "en/word/hat.mp3"
    },
    {
     "word": "apple",
     "ar": "تفاحة",
     "emoji": "🍎",
     "audio": "en/word/apple.mp3"
    },
    {
     "word": "hand",
     "ar": "إيد",
     "emoji": "✋",
     "audio": "en/word/hand.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "bad",
     "b": "bed",
     "a_ar": "وحش",
     "b_ar": "سرير",
     "audio_a": "en/word/bad.mp3",
     "audio_b": "en/word/bed.mp3",
     "contrast": ""
    },
    {
     "a": "cat",
     "b": "cut",
     "a_ar": "قطة",
     "b_ar": "يقطع",
     "audio_a": "en/word/cat.mp3",
     "audio_b": "en/word/cut.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "It is a cat.",
     "ar": "دي قطة.",
     "audio": "en/sent/en-l01-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "It is not a bed.",
     "ar": "دي مش سرير.",
     "audio": "en/sent/en-l01-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is it a cat?",
    "ar": "دي قطة؟",
    "audio": "en/sent/en-l01-q1.mp3"
   },
   "answer": {
    "en": "Yes, it is a cat.",
    "ar": "أيوه، دي قطة.",
    "audio": "en/sent/en-l01-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l02",
   "order": 2,
   "title_ar": "الدرس ٢ — الصوت /b/ مش /p/",
   "goal_ar": "الطفل ينطق /p/ بهوا مندفع ويفرّقه عن /b/",
   "phoneme": "/b/ و /p/",
   "phoneme_audio": "en/phoneme/b.mp3",
   "key_words": [
    {
     "word": "ball",
     "ar": "كرة",
     "emoji": "⚽",
     "audio": "en/word/ball.mp3"
    },
    {
     "word": "bag",
     "ar": "شنطة",
     "emoji": "🎒",
     "audio": "en/word/bag.mp3"
    },
    {
     "word": "bus",
     "ar": "أتوبيس",
     "emoji": "🚌",
     "audio": "en/word/bus.mp3"
    },
    {
     "word": "bear",
     "ar": "دب",
     "emoji": "🐻",
     "audio": "en/word/bear.mp3"
    },
    {
     "word": "pen",
     "ar": "قلم",
     "emoji": "✏️",
     "audio": "en/word/pen.mp3"
    },
    {
     "word": "pig",
     "ar": "خنزير",
     "emoji": "🐷",
     "audio": "en/word/pig.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "pin",
     "b": "bin",
     "a_ar": "دبوس",
     "b_ar": "سلة",
     "audio_a": "en/word/pin.mp3",
     "audio_b": "en/word/bin.mp3",
     "contrast": ""
    },
    {
     "a": "pig",
     "b": "big",
     "a_ar": "خنزير",
     "b_ar": "كبير",
     "audio_a": "en/word/pig.mp3",
     "audio_b": "en/word/big.mp3",
     "contrast": ""
    },
    {
     "a": "pear",
     "b": "bear",
     "a_ar": "كمثرى",
     "b_ar": "دب",
     "audio_a": "en/word/pear.mp3",
     "audio_b": "en/word/bear.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "It is a ball.",
     "ar": "دي كورة.",
     "audio": "en/sent/en-l02-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "It is not my pen.",
     "ar": "ده مش قلمي.",
     "audio": "en/sent/en-l02-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is it a ball?",
    "ar": "دي كورة؟",
    "audio": "en/sent/en-l02-q1.mp3"
   },
   "answer": {
    "en": "No, it is a bus.",
    "ar": "لأ، ده أتوبيس.",
    "audio": "en/sent/en-l02-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l03",
   "order": 3,
   "title_ar": "الدرس ٣ — الصوت /k/ و /s/",
   "goal_ar": "الطفل يعرف إن الحرف الواحد ممكن يكون له صوتين، وينطق /k/ من الزور و /s/ صفير",
   "phoneme": "/k/ و /s/",
   "phoneme_audio": "en/phoneme/k.mp3",
   "key_words": [
    {
     "word": "cat",
     "ar": "قطة",
     "emoji": "🐱",
     "audio": "en/word/cat.mp3"
    },
    {
     "word": "cup",
     "ar": "كوب",
     "emoji": "☕",
     "audio": "en/word/cup.mp3"
    },
    {
     "word": "city",
     "ar": "مدينة",
     "emoji": "🏙️",
     "audio": "en/word/city.mp3"
    },
    {
     "word": "circle",
     "ar": "دايرة",
     "emoji": "⭕",
     "audio": "en/word/circle.mp3"
    },
    {
     "word": "cap",
     "ar": "كاب",
     "emoji": "🧢",
     "audio": "en/word/cap.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "cap",
     "b": "cup",
     "a_ar": "كاب",
     "b_ar": "كوب",
     "audio_a": "en/word/cap.mp3",
     "audio_b": "en/word/cup.mp3",
     "contrast": ""
    },
    {
     "a": "coat",
     "b": "goat",
     "a_ar": "بالطو",
     "b_ar": "ماعز",
     "audio_a": "en/word/coat.mp3",
     "audio_b": "en/word/goat.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "It is a cup.",
     "ar": "ده كوب.",
     "audio": "en/sent/en-l03-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "It is not a cat.",
     "ar": "دي مش قطة.",
     "audio": "en/sent/en-l03-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is it a cat or a cup?",
    "ar": "دي قطة ولا كوب؟",
    "audio": "en/sent/en-l03-q1.mp3"
   },
   "answer": {
    "en": "It is a cup.",
    "ar": "ده كوب.",
    "audio": "en/sent/en-l03-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l04",
   "order": 4,
   "title_ar": "الدرس ٤ — الصوت /d/ في آخر الكلمة",
   "goal_ar": "الطفل ينطق /d/ في آخر الكلمة بدل ما يسيبها ساكنة",
   "phoneme": "/d/ و /t/",
   "phoneme_audio": "en/phoneme/d.mp3",
   "key_words": [
    {
     "word": "dog",
     "ar": "كلب",
     "emoji": "🐶",
     "audio": "en/word/dog.mp3"
    },
    {
     "word": "dad",
     "ar": "بابا",
     "emoji": "👨",
     "audio": "en/word/dad.mp3"
    },
    {
     "word": "door",
     "ar": "باب",
     "emoji": "🚪",
     "audio": "en/word/door.mp3"
    },
    {
     "word": "duck",
     "ar": "بطة",
     "emoji": "🦆",
     "audio": "en/word/duck.mp3"
    },
    {
     "word": "doll",
     "ar": "عروسة",
     "emoji": "🪆",
     "audio": "en/word/doll.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "bad",
     "b": "bat",
     "a_ar": "وحش",
     "b_ar": "مضرب",
     "audio_a": "en/word/bad.mp3",
     "audio_b": "en/word/bat.mp3",
     "contrast": ""
    },
    {
     "a": "do",
     "b": "two",
     "a_ar": "يعمل",
     "b_ar": "اتنين",
     "audio_a": "en/word/do.mp3",
     "audio_b": "en/word/two.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "It is a dog.",
     "ar": "ده كلب.",
     "audio": "en/sent/en-l04-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "It is not a duck.",
     "ar": "دي مش بطة.",
     "audio": "en/sent/en-l04-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is it a dog?",
    "ar": "ده كلب؟",
    "audio": "en/sent/en-l04-q1.mp3"
   },
   "answer": {
    "en": "Yes, it is a dog.",
    "ar": "أيوه، ده كلب.",
    "audio": "en/sent/en-l04-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l05",
   "order": 5,
   "title_ar": "الدرس ٥ — الصوت /e/ مش /ɪ/",
   "goal_ar": "الطفل يفرّق بين الحركة القصيرة /e/ والحركة /ɪ/ في الكلمات القصيرة",
   "phoneme": "/e/ مش /ɪ/",
   "phoneme_audio": "en/phoneme/e.mp3",
   "key_words": [
    {
     "word": "egg",
     "ar": "بيضة",
     "emoji": "🥚",
     "audio": "en/word/egg.mp3"
    },
    {
     "word": "elephant",
     "ar": "فيل",
     "emoji": "🐘",
     "audio": "en/word/elephant.mp3"
    },
    {
     "word": "bed",
     "ar": "سرير",
     "emoji": "🛏️",
     "audio": "en/word/bed.mp3"
    },
    {
     "word": "red",
     "ar": "أحمر",
     "emoji": "🔴",
     "audio": "en/word/red.mp3"
    },
    {
     "word": "pen",
     "ar": "قلم",
     "emoji": "✏️",
     "audio": "en/word/pen.mp3"
    },
    {
     "word": "ten",
     "ar": "عشرة",
     "emoji": "🔟",
     "audio": "en/word/ten.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "pen",
     "b": "pin",
     "a_ar": "قلم",
     "b_ar": "دبوس",
     "audio_a": "en/word/pen.mp3",
     "audio_b": "en/word/pin.mp3",
     "contrast": ""
    },
    {
     "a": "ten",
     "b": "tin",
     "a_ar": "عشرة",
     "b_ar": "صفيحة",
     "audio_a": "en/word/ten.mp3",
     "audio_b": "en/word/tin.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "It is an egg.",
     "ar": "دي بيضة.",
     "audio": "en/sent/en-l05-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "It is not a red pen.",
     "ar": "ده مش قلم أحمر.",
     "audio": "en/sent/en-l05-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is it an egg?",
    "ar": "دي بيضة؟",
    "audio": "en/sent/en-l05-q1.mp3"
   },
   "answer": {
    "en": "Yes, it is an egg.",
    "ar": "أيوه، دي بيضة.",
    "audio": "en/sent/en-l05-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l06",
   "order": 6,
   "title_ar": "الدرس ٦ — الصوت /f/ مش /v/",
   "goal_ar": "الطفل يفرّق بين /f/ و /v/: الصوت بيتهز في /v/ ومش في /f/",
   "phoneme": "/f/ مش /v/",
   "phoneme_audio": "en/phoneme/f.mp3",
   "key_words": [
    {
     "word": "fish",
     "ar": "سمكة",
     "emoji": "🐟",
     "audio": "en/word/fish.mp3"
    },
    {
     "word": "fan",
     "ar": "مروحة",
     "emoji": "🪭",
     "audio": "en/word/fan.mp3"
    },
    {
     "word": "frog",
     "ar": "ضفدع",
     "emoji": "🐸",
     "audio": "en/word/frog.mp3"
    },
    {
     "word": "flower",
     "ar": "زهرة",
     "emoji": "🌸",
     "audio": "en/word/flower.mp3"
    },
    {
     "word": "five",
     "ar": "خمسة",
     "emoji": "5️⃣",
     "audio": "en/word/five.mp3"
    },
    {
     "word": "van",
     "ar": "عربية",
     "emoji": "🚐",
     "audio": "en/word/van.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "fan",
     "b": "van",
     "a_ar": "مروحة",
     "b_ar": "عربية",
     "audio_a": "en/word/fan.mp3",
     "audio_b": "en/word/van.mp3",
     "contrast": ""
    },
    {
     "a": "leaf",
     "b": "leave",
     "a_ar": "ورقة شجر",
     "b_ar": "يسيب",
     "audio_a": "en/word/leaf.mp3",
     "audio_b": "en/word/leave.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "It is a fish.",
     "ar": "دي سمكة.",
     "audio": "en/sent/en-l06-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "It is not a van.",
     "ar": "دي مش عربية.",
     "audio": "en/sent/en-l06-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is it a fish?",
    "ar": "دي سمكة؟",
    "audio": "en/sent/en-l06-q1.mp3"
   },
   "answer": {
    "en": "Yes, it is a fish.",
    "ar": "أيوه، دي سمكة.",
    "audio": "en/sent/en-l06-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l07",
   "order": 7,
   "title_ar": "الدرس ٧ — الصوت /g/ مش /k/",
   "goal_ar": "الطفل يفرّق بين /g/ المجهور و /k/ المهموس في أول وآخر الكلمة",
   "phoneme": "/g/ مش /k/",
   "phoneme_audio": "en/phoneme/g.mp3",
   "key_words": [
    {
     "word": "goat",
     "ar": "ماعز",
     "emoji": "🐐",
     "audio": "en/word/goat.mp3"
    },
    {
     "word": "girl",
     "ar": "بنت",
     "emoji": "👧",
     "audio": "en/word/girl.mp3"
    },
    {
     "word": "game",
     "ar": "لعبة",
     "emoji": "🎮",
     "audio": "en/word/game.mp3"
    },
    {
     "word": "green",
     "ar": "أخضر",
     "emoji": "🟢",
     "audio": "en/word/green.mp3"
    },
    {
     "word": "glass",
     "ar": "كوباية",
     "emoji": "🥛",
     "audio": "en/word/glass.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "goat",
     "b": "coat",
     "a_ar": "ماعز",
     "b_ar": "بالطو",
     "audio_a": "en/word/goat.mp3",
     "audio_b": "en/word/coat.mp3",
     "contrast": ""
    },
    {
     "a": "big",
     "b": "back",
     "a_ar": "كبير",
     "b_ar": "ضهر",
     "audio_a": "en/word/big.mp3",
     "audio_b": "en/word/back.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "It is a goat.",
     "ar": "دي ماعز.",
     "audio": "en/sent/en-l07-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "It is not a girl.",
     "ar": "دي مش بنت.",
     "audio": "en/sent/en-l07-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is it a goat?",
    "ar": "دي ماعز؟",
    "audio": "en/sent/en-l07-q1.mp3"
   },
   "answer": {
    "en": "No, it is a girl.",
    "ar": "لأ، دي بنت.",
    "audio": "en/sent/en-l07-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l08",
   "order": 8,
   "title_ar": "الدرس ٨ — الصوت /h/ خفيف",
   "goal_ar": "الطفل ينطق /h/ خفيف من الصدر، ويعرف الفرق لما /h/ تختفي",
   "phoneme": "/h/ خفيف",
   "phoneme_audio": "en/phoneme/h.mp3",
   "key_words": [
    {
     "word": "hat",
     "ar": "قبعة",
     "emoji": "🎩",
     "audio": "en/word/hat.mp3"
    },
    {
     "word": "hand",
     "ar": "إيد",
     "emoji": "✋",
     "audio": "en/word/hand.mp3"
    },
    {
     "word": "house",
     "ar": "بيت",
     "emoji": "🏠",
     "audio": "en/word/house.mp3"
    },
    {
     "word": "horse",
     "ar": "حصان",
     "emoji": "🐴",
     "audio": "en/word/horse.mp3"
    },
    {
     "word": "hot",
     "ar": "سخن",
     "emoji": "🥵",
     "audio": "en/word/hot.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "air",
     "b": "hair",
     "a_ar": "هوا",
     "b_ar": "شعر",
     "audio_a": "en/word/air.mp3",
     "audio_b": "en/word/hair.mp3",
     "contrast": ""
    },
    {
     "a": "eat",
     "b": "heat",
     "a_ar": "ياكل",
     "b_ar": "حرارة",
     "audio_a": "en/word/eat.mp3",
     "audio_b": "en/word/heat.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "It is a hat.",
     "ar": "دي قبعة.",
     "audio": "en/sent/en-l08-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "It is not a hand.",
     "ar": "دي مش إيد.",
     "audio": "en/sent/en-l08-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is it a hat?",
    "ar": "دي قبعة؟",
    "audio": "en/sent/en-l08-q1.mp3"
   },
   "answer": {
    "en": "Yes, it is a hat.",
    "ar": "أيوه، دي قبعة.",
    "audio": "en/sent/en-l08-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l09",
   "order": 9,
   "title_ar": "الدرس ٩ — الصوت /ɪ/ مش /iː/",
   "goal_ar": "الطفل يفرّق بين الحركة القصيرة /ɪ/ والطويلة /iː/ — ship مش sheep",
   "phoneme": "/ɪ/ مش /iː/",
   "phoneme_audio": "en/phoneme/i.mp3",
   "key_words": [
    {
     "word": "igloo",
     "ar": "إيجلو",
     "emoji": "🛖",
     "audio": "en/word/igloo.mp3"
    },
    {
     "word": "insect",
     "ar": "حشرة",
     "emoji": "🐜",
     "audio": "en/word/insect.mp3"
    },
    {
     "word": "fish",
     "ar": "سمكة",
     "emoji": "🐟",
     "audio": "en/word/fish.mp3"
    },
    {
     "word": "milk",
     "ar": "لبن",
     "emoji": "🥛",
     "audio": "en/word/milk.mp3"
    },
    {
     "word": "ship",
     "ar": "سفينة",
     "emoji": "🚢",
     "audio": "en/word/ship.mp3"
    },
    {
     "word": "sheep",
     "ar": "خروف",
     "emoji": "🐑",
     "audio": "en/word/sheep.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "ship",
     "b": "sheep",
     "a_ar": "سفينة",
     "b_ar": "خروف",
     "audio_a": "en/word/ship.mp3",
     "audio_b": "en/word/sheep.mp3",
     "contrast": ""
    },
    {
     "a": "sit",
     "b": "seat",
     "a_ar": "يقعد",
     "b_ar": "كرسي",
     "audio_a": "en/word/sit.mp3",
     "audio_b": "en/word/seat.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "It is milk.",
     "ar": "ده لبن.",
     "audio": "en/sent/en-l09-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "It is not a sheep.",
     "ar": "ده مش خروف.",
     "audio": "en/sent/en-l09-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is it milk?",
    "ar": "ده لبن؟",
    "audio": "en/sent/en-l09-q1.mp3"
   },
   "answer": {
    "en": "Yes, it is milk.",
    "ar": "أيوه، ده لبن.",
    "audio": "en/sent/en-l09-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l10",
   "order": 10,
   "title_ar": "الدرس ١٠ — الصوت /dʒ/ مش /j/",
   "goal_ar": "الطفل ينطق /dʒ/ (د + ج) ومش ياء، ويفرّق بين jam و yam",
   "phoneme": "/dʒ/ مش /j/",
   "phoneme_audio": "en/phoneme/dj.mp3",
   "key_words": [
    {
     "word": "jam",
     "ar": "مربى",
     "emoji": "🍓",
     "audio": "en/word/jam.mp3"
    },
    {
     "word": "juice",
     "ar": "عصير",
     "emoji": "🧃",
     "audio": "en/word/juice.mp3"
    },
    {
     "word": "jelly",
     "ar": "جيللي",
     "emoji": "🍮",
     "audio": "en/word/jelly.mp3"
    },
    {
     "word": "jacket",
     "ar": "جاكت",
     "emoji": "🧥",
     "audio": "en/word/jacket.mp3"
    },
    {
     "word": "jeep",
     "ar": "عربية جيب",
     "emoji": "🚙",
     "audio": "en/word/jeep.mp3"
    },
    {
     "word": "yellow",
     "ar": "أصفر",
     "emoji": "💛",
     "audio": "en/word/yellow.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "jam",
     "b": "yam",
     "a_ar": "مربى",
     "b_ar": "بطاطا",
     "audio_a": "en/word/jam.mp3",
     "audio_b": "en/word/yam.mp3",
     "contrast": ""
    },
    {
     "a": "jeep",
     "b": "cheap",
     "a_ar": "جيب",
     "b_ar": "رخيص",
     "audio_a": "en/word/jeep.mp3",
     "audio_b": "en/word/cheap.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "It is jam.",
     "ar": "ده مربى.",
     "audio": "en/sent/en-l10-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "It is not a jeep.",
     "ar": "دي مش عربية جيب.",
     "audio": "en/sent/en-l10-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is it jam?",
    "ar": "ده مربى؟",
    "audio": "en/sent/en-l10-q1.mp3"
   },
   "answer": {
    "en": "Yes, it is jam.",
    "ar": "أيوه، ده مربى.",
    "audio": "en/sent/en-l10-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l11",
   "order": 11,
   "title_ar": "الدرس ١١ — الصوت /aɪ/: I am",
   "goal_ar": "الطفل ينطق /aɪ/ صح ويقدّم نفسه بـ I am",
   "phoneme": "/aɪ/ مش /eɪ/",
   "phoneme_audio": "en/phoneme/ai.mp3",
   "key_words": [
    {
     "word": "I",
     "ar": "أنا",
     "emoji": "🙋",
     "audio": "en/word/i.mp3"
    },
    {
     "word": "five",
     "ar": "خمسة",
     "emoji": "5️⃣",
     "audio": "en/word/five.mp3"
    },
    {
     "word": "nine",
     "ar": "تسعة",
     "emoji": "9️⃣",
     "audio": "en/word/nine.mp3"
    },
    {
     "word": "bike",
     "ar": "عجلة",
     "emoji": "🚲",
     "audio": "en/word/bike.mp3"
    },
    {
     "word": "kite",
     "ar": "طايرة",
     "emoji": "🪁",
     "audio": "en/word/kite.mp3"
    },
    {
     "word": "fine",
     "ar": "تمام",
     "emoji": "👌",
     "audio": "en/word/fine.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "my",
     "b": "may",
     "a_ar": "بتاعي",
     "b_ar": "ممكن",
     "audio_a": "en/word/my.mp3",
     "audio_b": "en/word/may.mp3",
     "contrast": ""
    },
    {
     "a": "bike",
     "b": "back",
     "a_ar": "عجلة",
     "b_ar": "ضهر",
     "audio_a": "en/word/bike.mp3",
     "audio_b": "en/word/back.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "I am five.",
     "ar": "أنا عندي خمس سنين.",
     "audio": "en/sent/en-l11-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "I am not nine.",
     "ar": "أنا مش تسعة.",
     "audio": "en/sent/en-l11-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Are you five?",
    "ar": "انت عندك خمس سنين؟",
    "audio": "en/sent/en-l11-q1.mp3"
   },
   "answer": {
    "en": "Yes, I am five.",
    "ar": "أيوه، أنا عندي خمس سنين.",
    "audio": "en/sent/en-l11-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l12",
   "order": 12,
   "title_ar": "الدرس ١٢ — الصوت /eɪ/: My name is",
   "goal_ar": "الطفل ينطق /eɪ/ في الكلمات ويقول اسمه بجملة كاملة",
   "phoneme": "/eɪ/ مش /e/",
   "phoneme_audio": "en/phoneme/ei.mp3",
   "key_words": [
    {
     "word": "name",
     "ar": "اسم",
     "emoji": "📛",
     "audio": "en/word/name.mp3"
    },
    {
     "word": "game",
     "ar": "لعبة",
     "emoji": "🎮",
     "audio": "en/word/game.mp3"
    },
    {
     "word": "day",
     "ar": "يوم",
     "emoji": "🌞",
     "audio": "en/word/day.mp3"
    },
    {
     "word": "eight",
     "ar": "تمانية",
     "emoji": "8️⃣",
     "audio": "en/word/eight.mp3"
    },
    {
     "word": "cake",
     "ar": "كيكة",
     "emoji": "🍰",
     "audio": "en/word/cake.mp3"
    },
    {
     "word": "play",
     "ar": "يلعب",
     "emoji": "⚽",
     "audio": "en/word/play.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "pen",
     "b": "pain",
     "a_ar": "قلم",
     "b_ar": "وجع",
     "audio_a": "en/word/pen.mp3",
     "audio_b": "en/word/pain.mp3",
     "contrast": ""
    },
    {
     "a": "let",
     "b": "late",
     "a_ar": "يسيب",
     "b_ar": "متأخر",
     "audio_a": "en/word/let.mp3",
     "audio_b": "en/word/late.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "My name is Sam.",
     "ar": "اسمي سام.",
     "audio": "en/sent/en-l12-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "It is not a game.",
     "ar": "دي مش لعبة.",
     "audio": "en/sent/en-l12-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "What is your name?",
    "ar": "اسمك ايه؟",
    "audio": "en/sent/en-l12-q1.mp3"
   },
   "answer": {
    "en": "My name is Sam.",
    "ar": "اسمي سام.",
    "audio": "en/sent/en-l12-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l13",
   "order": 13,
   "title_ar": "الدرس ١٣ — الصوت /ð/: This is my family",
   "goal_ar": "الطفل ينطق /ð/ (ث مجهورة) ويفرّقها عن /d/، ويقول جمل عن أسرته",
   "phoneme": "/ð/ مش /d/",
   "phoneme_audio": "en/phoneme/th-dh.mp3",
   "key_words": [
    {
     "word": "this",
     "ar": "ده",
     "emoji": "👉",
     "audio": "en/word/this.mp3"
    },
    {
     "word": "that",
     "ar": "ده هناك",
     "emoji": "👈",
     "audio": "en/word/that.mp3"
    },
    {
     "word": "mother",
     "ar": "ماما",
     "emoji": "👩",
     "audio": "en/word/mother.mp3"
    },
    {
     "word": "father",
     "ar": "بابا",
     "emoji": "👨",
     "audio": "en/word/father.mp3"
    },
    {
     "word": "brother",
     "ar": "أخويا",
     "emoji": "👦",
     "audio": "en/word/brother.mp3"
    },
    {
     "word": "sister",
     "ar": "أختي",
     "emoji": "👧",
     "audio": "en/word/sister.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "they",
     "b": "day",
     "a_ar": "هم",
     "b_ar": "يوم",
     "audio_a": "en/word/they.mp3",
     "audio_b": "en/word/day.mp3",
     "contrast": ""
    },
    {
     "a": "then",
     "b": "den",
     "a_ar": "بعدين",
     "b_ar": "وكر",
     "audio_a": "en/word/then.mp3",
     "audio_b": "en/word/den.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "This is my mother.",
     "ar": "دي ماما.",
     "audio": "en/sent/en-l13-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "This is not my father.",
     "ar": "ده مش بابا.",
     "audio": "en/sent/en-l13-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is this your mother?",
    "ar": "دي مامتك؟",
    "audio": "en/sent/en-l13-q1.mp3"
   },
   "answer": {
    "en": "Yes, this is my mother.",
    "ar": "أيوه، دي ماما.",
    "audio": "en/sent/en-l13-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l14",
   "order": 14,
   "title_ar": "الدرس ١٤ — الصوت /ʃ/ مش /tʃ/",
   "goal_ar": "الطفل يفرّق بين شين /ʃ/ وصوت /tʃ/ (تش)",
   "phoneme": "/ʃ/ مش /tʃ/",
   "phoneme_audio": "en/phoneme/sh.mp3",
   "key_words": [
    {
     "word": "she",
     "ar": "هي",
     "emoji": "👧",
     "audio": "en/word/she.mp3"
    },
    {
     "word": "chair",
     "ar": "كرسي",
     "emoji": "🪑",
     "audio": "en/word/chair.mp3"
    },
    {
     "word": "shop",
     "ar": "دكان",
     "emoji": "🏪",
     "audio": "en/word/shop.mp3"
    },
    {
     "word": "cheese",
     "ar": "جبنة",
     "emoji": "🧀",
     "audio": "en/word/cheese.mp3"
    },
    {
     "word": "shoe",
     "ar": "جزمة",
     "emoji": "👟",
     "audio": "en/word/shoe.mp3"
    },
    {
     "word": "teacher",
     "ar": "مدرسة",
     "emoji": "👩‍🏫",
     "audio": "en/word/teacher.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "chair",
     "b": "share",
     "a_ar": "كرسي",
     "b_ar": "يشارك",
     "audio_a": "en/word/chair.mp3",
     "audio_b": "en/word/share.mp3",
     "contrast": ""
    },
    {
     "a": "ship",
     "b": "chip",
     "a_ar": "سفينة",
     "b_ar": "شيبسي",
     "audio_a": "en/word/ship.mp3",
     "audio_b": "en/word/chip.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "She is a teacher.",
     "ar": "هي مدرسة.",
     "audio": "en/sent/en-l14-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "She is not a teacher.",
     "ar": "هي مش مدرسة.",
     "audio": "en/sent/en-l14-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is she a teacher?",
    "ar": "هي مدرسة؟",
    "audio": "en/sent/en-l14-q1.mp3"
   },
   "answer": {
    "en": "Yes, she is a teacher.",
    "ar": "أيوه، هي مدرسة.",
    "audio": "en/sent/en-l14-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l15",
   "order": 15,
   "title_ar": "الدرس ١٥ — الصوت /ŋ/: He is hungry",
   "goal_ar": "الطفل ينطق /ŋ/ (غنّة من الآخر) ويفرّقها عن /n/، ويوصف حالته",
   "phoneme": "/ŋ/ مش /n/",
   "phoneme_audio": "en/phoneme/ng.mp3",
   "key_words": [
    {
     "word": "hungry",
     "ar": "جعان",
     "emoji": "😋",
     "audio": "en/word/hungry.mp3"
    },
    {
     "word": "angry",
     "ar": "غضبان",
     "emoji": "😠",
     "audio": "en/word/angry.mp3"
    },
    {
     "word": "thirsty",
     "ar": "عطشان",
     "emoji": "🥤",
     "audio": "en/word/thirsty.mp3"
    },
    {
     "word": "tired",
     "ar": "تعبان",
     "emoji": "😴",
     "audio": "en/word/tired.mp3"
    },
    {
     "word": "happy",
     "ar": "مبسوط",
     "emoji": "😀",
     "audio": "en/word/happy.mp3"
    },
    {
     "word": "sad",
     "ar": "زعلان",
     "emoji": "😢",
     "audio": "en/word/sad.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "thin",
     "b": "thing",
     "a_ar": "رفيع",
     "b_ar": "حاجة",
     "audio_a": "en/word/thin.mp3",
     "audio_b": "en/word/thing.mp3",
     "contrast": ""
    },
    {
     "a": "ban",
     "b": "bang",
     "a_ar": "منع",
     "b_ar": "خبطة",
     "audio_a": "en/word/ban.mp3",
     "audio_b": "en/word/bang.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "He is hungry.",
     "ar": "هو جعان.",
     "audio": "en/sent/en-l15-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "He is not angry.",
     "ar": "هو مش غضبان.",
     "audio": "en/sent/en-l15-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is he hungry?",
    "ar": "هو جعان؟",
    "audio": "en/sent/en-l15-q1.mp3"
   },
   "answer": {
    "en": "No, he is thirsty.",
    "ar": "لأ، هو عطشان.",
    "audio": "en/sent/en-l15-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l16",
   "order": 16,
   "title_ar": "الدرس ١٦ — الصوت /ʌ/ وفين الحاجة",
   "goal_ar": "الطفل ينطق /ʌ/ ويقول فين الحاجة: in / on / under",
   "phoneme": "/ʌ/ مش /æ/",
   "phoneme_audio": "en/phoneme/uh.mp3",
   "key_words": [
    {
     "word": "in",
     "ar": "جوه",
     "emoji": "📥",
     "audio": "en/word/in.mp3"
    },
    {
     "word": "on",
     "ar": "على",
     "emoji": "⬆️",
     "audio": "en/word/on.mp3"
    },
    {
     "word": "under",
     "ar": "تحت",
     "emoji": "⬇️",
     "audio": "en/word/under.mp3"
    },
    {
     "word": "box",
     "ar": "صندوق",
     "emoji": "📦",
     "audio": "en/word/box.mp3"
    },
    {
     "word": "table",
     "ar": "ترابيزة",
     "emoji": "🪑",
     "audio": "en/word/table.mp3"
    },
    {
     "word": "sun",
     "ar": "شمس",
     "emoji": "☀️",
     "audio": "en/word/sun.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "cup",
     "b": "cap",
     "a_ar": "كوب",
     "b_ar": "كاب",
     "audio_a": "en/word/cup.mp3",
     "audio_b": "en/word/cap.mp3",
     "contrast": ""
    },
    {
     "a": "hut",
     "b": "hot",
     "a_ar": "كوخ",
     "b_ar": "سخن",
     "audio_a": "en/word/hut.mp3",
     "audio_b": "en/word/hot.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "The ball is under the table.",
     "ar": "الكورة تحت الترابيزة.",
     "audio": "en/sent/en-l16-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "The ball is not in the box.",
     "ar": "الكورة مش جوه الصندوق.",
     "audio": "en/sent/en-l16-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Where is the ball?",
    "ar": "الكورة فين؟",
    "audio": "en/sent/en-l16-q1.mp3"
   },
   "answer": {
    "en": "It is under the table.",
    "ar": "هي تحت الترابيزة.",
    "audio": "en/sent/en-l16-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l17",
   "order": 17,
   "title_ar": "الدرس ١٧ — الصوت /θ/: three",
   "goal_ar": "الطفل ينطق /θ/ (ث) ويفرّقها عن /s/، ويعد لـ ١٣",
   "phoneme": "/θ/ مش /s/",
   "phoneme_audio": "en/phoneme/th.mp3",
   "key_words": [
    {
     "word": "three",
     "ar": "تلاتة",
     "emoji": "3️⃣",
     "audio": "en/word/three.mp3"
    },
    {
     "word": "thirteen",
     "ar": "تلاتاشر",
     "emoji": "1️⃣3️⃣",
     "audio": "en/word/thirteen.mp3"
    },
    {
     "word": "thank you",
     "ar": "شكرًا",
     "emoji": "🙏",
     "audio": "en/word/thank_you.mp3"
    },
    {
     "word": "think",
     "ar": "يفكر",
     "emoji": "🤔",
     "audio": "en/word/think.mp3"
    },
    {
     "word": "mouth",
     "ar": "بق",
     "emoji": "👄",
     "audio": "en/word/mouth.mp3"
    },
    {
     "word": "math",
     "ar": "حساب",
     "emoji": "➗",
     "audio": "en/word/math.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "three",
     "b": "tree",
     "a_ar": "تلاتة",
     "b_ar": "شجرة",
     "audio_a": "en/word/three.mp3",
     "audio_b": "en/word/tree.mp3",
     "contrast": ""
    },
    {
     "a": "mouth",
     "b": "mouse",
     "a_ar": "بق",
     "b_ar": "فار",
     "audio_a": "en/word/mouth.mp3",
     "audio_b": "en/word/mouse.mp3",
     "contrast": ""
    },
    {
     "a": "think",
     "b": "sink",
     "a_ar": "يفكر",
     "b_ar": "يغرق",
     "audio_a": "en/word/think.mp3",
     "audio_b": "en/word/sink.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "I think it is three.",
     "ar": "أنا فاكر إنها تلاتة.",
     "audio": "en/sent/en-l17-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "It is not thirteen.",
     "ar": "دي مش تلاتاشر.",
     "audio": "en/sent/en-l17-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is it three?",
    "ar": "دي تلاتة؟",
    "audio": "en/sent/en-l17-q1.mp3"
   },
   "answer": {
    "en": "Yes, I think it is three.",
    "ar": "أيوه، أنا فاكر إنها تلاتة.",
    "audio": "en/sent/en-l17-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l18",
   "order": 18,
   "title_ar": "الدرس ١٨ — الجمع: books و bags",
   "goal_ar": "الطفل يعرف إن الجمع بآخره /s/ أو /z/ ويقول They are",
   "phoneme": "/z/ مش /s/ في الجمع",
   "phoneme_audio": "en/phoneme/z.mp3",
   "key_words": [
    {
     "word": "books",
     "ar": "كتب",
     "emoji": "📚",
     "audio": "en/word/books.mp3"
    },
    {
     "word": "bags",
     "ar": "شنط",
     "emoji": "👜",
     "audio": "en/word/bags.mp3"
    },
    {
     "word": "cats",
     "ar": "قطط",
     "emoji": "🐱",
     "audio": "en/word/cats.mp3"
    },
    {
     "word": "dogs",
     "ar": "كلاب",
     "emoji": "🐶",
     "audio": "en/word/dogs.mp3"
    },
    {
     "word": "cars",
     "ar": "عربيات",
     "emoji": "🚗",
     "audio": "en/word/cars.mp3"
    },
    {
     "word": "pens",
     "ar": "أقلام",
     "emoji": "✏️",
     "audio": "en/word/pens.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "price",
     "b": "prize",
     "a_ar": "سعر",
     "b_ar": "جايزة",
     "audio_a": "en/word/price.mp3",
     "audio_b": "en/word/prize.mp3",
     "contrast": ""
    },
    {
     "a": "back",
     "b": "bag",
     "a_ar": "ضهر",
     "b_ar": "شنطة",
     "audio_a": "en/word/back.mp3",
     "audio_b": "en/word/bag.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "They are books.",
     "ar": "دول كتب.",
     "audio": "en/sent/en-l18-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "They are not cats.",
     "ar": "دول مش قطط.",
     "audio": "en/sent/en-l18-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Are they books?",
    "ar": "دول كتب؟",
    "audio": "en/sent/en-l18-q1.mp3"
   },
   "answer": {
    "en": "Yes, they are books.",
    "ar": "أيوه، دول كتب.",
    "audio": "en/sent/en-l18-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l19",
   "order": 19,
   "title_ar": "الدرس ١٩ — أدوات السؤال: what / where / who",
   "goal_ar": "الطفل يسأل بـ what و where و who ويجاوب",
   "phoneme": "/w/ في أدوات السؤال",
   "phoneme_audio": "en/phoneme/w.mp3",
   "key_words": [
    {
     "word": "what",
     "ar": "ايه",
     "emoji": "🙀",
     "audio": "en/word/what.mp3"
    },
    {
     "word": "where",
     "ar": "فين",
     "emoji": "📍",
     "audio": "en/word/where.mp3"
    },
    {
     "word": "who",
     "ar": "مين",
     "emoji": "🧑",
     "audio": "en/word/who.mp3"
    },
    {
     "word": "when",
     "ar": "امتى",
     "emoji": "⏰",
     "audio": "en/word/when.mp3"
    },
    {
     "word": "how",
     "ar": "إزاي",
     "emoji": "🤷",
     "audio": "en/word/how.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "what",
     "b": "wet",
     "a_ar": "ايه",
     "b_ar": "مبلول",
     "audio_a": "en/word/what.mp3",
     "audio_b": "en/word/wet.mp3",
     "contrast": ""
    },
    {
     "a": "where",
     "b": "wear",
     "a_ar": "فين",
     "b_ar": "يلبس",
     "audio_a": "en/word/where.mp3",
     "audio_b": "en/word/wear.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "My bag is on the table.",
     "ar": "شنطتي على الترابيزة.",
     "audio": "en/sent/en-l19-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "It is not on the table.",
     "ar": "هي مش على الترابيزة.",
     "audio": "en/sent/en-l19-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Where is my bag?",
    "ar": "شنطتي فين؟",
    "audio": "en/sent/en-l19-q1.mp3"
   },
   "answer": {
    "en": "It is on the table.",
    "ar": "هي على الترابيزة.",
    "audio": "en/sent/en-l19-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l20",
   "order": 20,
   "title_ar": "الدرس ٢٠ — الصوت /oʊ/: I go home",
   "goal_ar": "الطفل ينطق /oʊ/ في go و home ويفرّقها عن /ɔː/",
   "phoneme": "/oʊ/ مش /ɔː/",
   "phoneme_audio": "en/phoneme/oh.mp3",
   "key_words": [
    {
     "word": "home",
     "ar": "بيت",
     "emoji": "🏠",
     "audio": "en/word/home.mp3"
    },
    {
     "word": "go",
     "ar": "يروح",
     "emoji": "🚶",
     "audio": "en/word/go.mp3"
    },
    {
     "word": "open",
     "ar": "يفتح",
     "emoji": "🔓",
     "audio": "en/word/open.mp3"
    },
    {
     "word": "close",
     "ar": "يقفل",
     "emoji": "🔒",
     "audio": "en/word/close.mp3"
    },
    {
     "word": "door",
     "ar": "باب",
     "emoji": "🚪",
     "audio": "en/word/door.mp3"
    },
    {
     "word": "nose",
     "ar": "مناخير",
     "emoji": "👃",
     "audio": "en/word/nose.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "not",
     "b": "note",
     "a_ar": "مش",
     "b_ar": "ملاحظة",
     "audio_a": "en/word/not.mp3",
     "audio_b": "en/word/note.mp3",
     "contrast": ""
    },
    {
     "a": "coat",
     "b": "cot",
     "a_ar": "بالطو",
     "b_ar": "سرير صغير",
     "audio_a": "en/word/coat.mp3",
     "audio_b": "en/word/cot.mp3",
     "contrast": ""
    },
    {
     "a": "hop",
     "b": "hope",
     "a_ar": "ينط",
     "b_ar": "أمل",
     "audio_a": "en/word/hop.mp3",
     "audio_b": "en/word/hope.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "I go home.",
     "ar": "أنا بروح البيت.",
     "audio": "en/sent/en-l20-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "The door is not open.",
     "ar": "الباب مش مفتوح.",
     "audio": "en/sent/en-l20-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Do you go home?",
    "ar": "انت بتروح البيت؟",
    "audio": "en/sent/en-l20-q1.mp3"
   },
   "answer": {
    "en": "Yes, I go home.",
    "ar": "أيوه، أنا بروح البيت.",
    "audio": "en/sent/en-l20-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
<<<<<<< HEAD
  },
  {
   "id": "en-l21",
   "order": 21,
   "title_ar": "الدرس ٢١ — الصوت /r/ مش /l/: في البيت",
   "goal_ar": "الطفل يفرّق بين /r/ و /l/ ويقول إيه اللي بيحصل في البيت",
   "phoneme": "/r/ مش /l/",
   "phoneme_audio": "en/phoneme/r.mp3",
   "key_words": [
    {
     "word": "reading",
     "ar": "بيقرا",
     "emoji": "📖",
     "audio": "en/word/reading.mp3"
    },
    {
     "word": "running",
     "ar": "بيجري",
     "emoji": "🏃",
     "audio": "en/word/running.mp3"
    },
    {
     "word": "looking",
     "ar": "بيبص",
     "emoji": "👀",
     "audio": "en/word/looking.mp3"
    },
    {
     "word": "listening",
     "ar": "بيسمع",
     "emoji": "👂",
     "audio": "en/word/listening.mp3"
    },
    {
     "word": "lamp",
     "ar": "لمبة",
     "emoji": "💡",
     "audio": "en/word/lamp.mp3"
    },
    {
     "word": "rice",
     "ar": "رز",
     "emoji": "🍚",
     "audio": "en/word/rice.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "right",
     "b": "light",
     "a_ar": "صح",
     "b_ar": "نور",
     "audio_a": "en/word/right.mp3",
     "audio_b": "en/word/light.mp3",
     "contrast": ""
    },
    {
     "a": "road",
     "b": "load",
     "a_ar": "طريق",
     "b_ar": "حمل",
     "audio_a": "en/word/road.mp3",
     "audio_b": "en/word/load.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "He is reading.",
     "ar": "هو بيقرا.",
     "audio": "en/sent/en-l21-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "He is not running.",
     "ar": "هو مش بيجري.",
     "audio": "en/sent/en-l21-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is he reading?",
    "ar": "هو بيقرا؟",
    "audio": "en/sent/en-l21-q1.mp3"
   },
   "answer": {
    "en": "Yes, he is reading.",
    "ar": "أيوه، هو بيقرا.",
    "audio": "en/sent/en-l21-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l22",
   "order": 22,
   "title_ar": "الدرس ٢٢ — الصوت /ʊ/ مش /uː/: في المطبخ",
   "goal_ar": "الطفل يفرّق بين /ʊ/ القصيرة و /uː/ الطويلة في كلمات المطبخ",
   "phoneme": "/ʊ/ مش /uː/",
   "phoneme_audio": "en/phoneme/uu.mp3",
   "key_words": [
    {
     "word": "cooking",
     "ar": "بيطبخ",
     "emoji": "🍳",
     "audio": "en/word/cooking.mp3"
    },
    {
     "word": "eating",
     "ar": "بياكل",
     "emoji": "🍽️",
     "audio": "en/word/eating.mp3"
    },
    {
     "word": "drinking",
     "ar": "بيشرب",
     "emoji": "🥤",
     "audio": "en/word/drinking.mp3"
    },
    {
     "word": "soup",
     "ar": "شوربة",
     "emoji": "🍜",
     "audio": "en/word/soup.mp3"
    },
    {
     "word": "spoon",
     "ar": "معلقة",
     "emoji": "🥄",
     "audio": "en/word/spoon.mp3"
    },
    {
     "word": "sugar",
     "ar": "سكر",
     "emoji": "🍬",
     "audio": "en/word/sugar.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "pull",
     "b": "pool",
     "a_ar": "يسحب",
     "b_ar": "حمام سباحة",
     "audio_a": "en/word/pull.mp3",
     "audio_b": "en/word/pool.mp3",
     "contrast": ""
    },
    {
     "a": "foot",
     "b": "food",
     "a_ar": "قدم",
     "b_ar": "أكل",
     "audio_a": "en/word/foot.mp3",
     "audio_b": "en/word/food.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "She is cooking.",
     "ar": "هي بتطبخ.",
     "audio": "en/sent/en-l22-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "She is not eating.",
     "ar": "هي مش بتاكل.",
     "audio": "en/sent/en-l22-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is she cooking?",
    "ar": "هي بتطبخ؟",
    "audio": "en/sent/en-l22-q1.mp3"
   },
   "answer": {
    "en": "Yes, she is cooking.",
    "ar": "أيوه، هي بتطبخ.",
    "audio": "en/sent/en-l22-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l23",
   "order": 23,
   "title_ar": "الدرس ٢٣ — نهاية -ing: في الفصل",
   "goal_ar": "الطفل ينطق نهاية -ing بـ /ŋ/ صح ويقول إيه اللي بيحصل في الفصل",
   "phoneme": "/ŋ/ في آخر -ing",
   "phoneme_audio": "en/phoneme/ng.mp3",
   "key_words": [
    {
     "word": "writing",
     "ar": "بيكتب",
     "emoji": "✍️",
     "audio": "en/word/writing.mp3"
    },
    {
     "word": "drawing",
     "ar": "بيرسم",
     "emoji": "🎨",
     "audio": "en/word/drawing.mp3"
    },
    {
     "word": "singing",
     "ar": "بيغني",
     "emoji": "🎤",
     "audio": "en/word/singing.mp3"
    },
    {
     "word": "counting",
     "ar": "بيعد",
     "emoji": "🔢",
     "audio": "en/word/counting.mp3"
    },
    {
     "word": "king",
     "ar": "ملك",
     "emoji": "👑",
     "audio": "en/word/king.mp3"
    },
    {
     "word": "wing",
     "ar": "جناح",
     "emoji": "🪽",
     "audio": "en/word/wing.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "king",
     "b": "kin",
     "a_ar": "ملك",
     "b_ar": "أهل",
     "audio_a": "en/word/king.mp3",
     "audio_b": "en/word/kin.mp3",
     "contrast": ""
    },
    {
     "a": "wing",
     "b": "win",
     "a_ar": "جناح",
     "b_ar": "يكسب",
     "audio_a": "en/word/wing.mp3",
     "audio_b": "en/word/win.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "She is writing.",
     "ar": "هي بتكتب.",
     "audio": "en/sent/en-l23-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "She is not drawing.",
     "ar": "هي مش بترسم.",
     "audio": "en/sent/en-l23-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is she writing?",
    "ar": "هي بتكتب؟",
    "audio": "en/sent/en-l23-q1.mp3"
   },
   "answer": {
    "en": "Yes, she is writing.",
    "ar": "أيوه، هي بتكتب.",
    "audio": "en/sent/en-l23-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l24",
   "order": 24,
   "title_ar": "الدرس ٢٤ — أصوات /st/ و /sk/: في المدرسة",
   "goal_ar": "الطفل ينطق مجموعتين ساكنتين /st/ و /sk/ من غير حركة بينهم",
   "phoneme": "/st/ و /sk/",
   "phoneme_audio": "en/phoneme/st.mp3",
   "key_words": [
    {
     "word": "school",
     "ar": "مدرسة",
     "emoji": "🏫",
     "audio": "en/word/school.mp3"
    },
    {
     "word": "student",
     "ar": "طالب",
     "emoji": "🧑‍🎓",
     "audio": "en/word/student.mp3"
    },
    {
     "word": "star",
     "ar": "نجمة",
     "emoji": "⭐",
     "audio": "en/word/star.mp3"
    },
    {
     "word": "stop",
     "ar": "قف",
     "emoji": "✋",
     "audio": "en/word/stop.mp3"
    },
    {
     "word": "desk",
     "ar": "مكتب",
     "emoji": "🪑",
     "audio": "en/word/desk.mp3"
    },
    {
     "word": "board",
     "ar": "سبورة",
     "emoji": "📋",
     "audio": "en/word/board.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "star",
     "b": "tar",
     "a_ar": "نجمة",
     "b_ar": "قطران",
     "audio_a": "en/word/star.mp3",
     "audio_b": "en/word/tar.mp3",
     "contrast": ""
    },
    {
     "a": "stop",
     "b": "step",
     "a_ar": "قف",
     "b_ar": "خطوة",
     "audio_a": "en/word/stop.mp3",
     "audio_b": "en/word/step.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "He is at school.",
     "ar": "هو في المدرسة.",
     "audio": "en/sent/en-l24-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "He is not at home.",
     "ar": "هو مش في البيت.",
     "audio": "en/sent/en-l24-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is he at school?",
    "ar": "هو في المدرسة؟",
    "audio": "en/sent/en-l24-q1.mp3"
   },
   "answer": {
    "en": "Yes, he is at school.",
    "ar": "أيوه، هو في المدرسة.",
    "audio": "en/sent/en-l24-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l25",
   "order": 25,
   "title_ar": "الدرس ٢٥ — في الحديقة",
   "goal_ar": "الطفل يقول إيه اللي بيحصل في الحديقة بجمل present continuous",
   "phoneme": "/dʒ/ في jumping",
   "phoneme_audio": "en/phoneme/dj.mp3",
   "key_words": [
    {
     "word": "jumping",
     "ar": "بينط",
     "emoji": "🤸",
     "audio": "en/word/jumping.mp3"
    },
    {
     "word": "flying",
     "ar": "بيطير",
     "emoji": "🪁",
     "audio": "en/word/flying.mp3"
    },
    {
     "word": "walking",
     "ar": "بيمشي",
     "emoji": "🚶",
     "audio": "en/word/walking.mp3"
    },
    {
     "word": "sitting",
     "ar": "قاعد",
     "emoji": "🪑",
     "audio": "en/word/sitting.mp3"
    },
    {
     "word": "water",
     "ar": "ميّة",
     "emoji": "💧",
     "audio": "en/word/water.mp3"
    },
    {
     "word": "window",
     "ar": "شباك",
     "emoji": "🪟",
     "audio": "en/word/window.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "jump",
     "b": "jam",
     "a_ar": "ينط",
     "b_ar": "مربى",
     "audio_a": "en/word/jump.mp3",
     "audio_b": "en/word/jam.mp3",
     "contrast": ""
    },
    {
     "a": "walk",
     "b": "work",
     "a_ar": "يمشي",
     "b_ar": "يشتغل",
     "audio_a": "en/word/walk.mp3",
     "audio_b": "en/word/work.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "He is jumping.",
     "ar": "هو بينط.",
     "audio": "en/sent/en-l25-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "He is not sitting.",
     "ar": "هو مش قاعد.",
     "audio": "en/sent/en-l25-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is he jumping?",
    "ar": "هو بينط؟",
    "audio": "en/sent/en-l25-q1.mp3"
   },
   "answer": {
    "en": "Yes, he is jumping.",
    "ar": "أيوه، هو بينط.",
    "audio": "en/sent/en-l25-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l26",
   "order": 26,
   "title_ar": "الدرس ٢٦ — في السوق",
   "goal_ar": "الطفل يتكلم عن الشراء والبيع في السوق",
   "phoneme": "/aɪ/ في buying",
   "phoneme_audio": "en/phoneme/ai.mp3",
   "key_words": [
    {
     "word": "buying",
     "ar": "بيشتري",
     "emoji": "🛒",
     "audio": "en/word/buying.mp3"
    },
    {
     "word": "selling",
     "ar": "بيبيع",
     "emoji": "🏷️",
     "audio": "en/word/selling.mp3"
    },
    {
     "word": "money",
     "ar": "فلوس",
     "emoji": "💵",
     "audio": "en/word/money.mp3"
    },
    {
     "word": "kilo",
     "ar": "كيلو",
     "emoji": "⚖️",
     "audio": "en/word/kilo.mp3"
    },
    {
     "word": "fruit",
     "ar": "فاكهة",
     "emoji": "🍇",
     "audio": "en/word/fruit.mp3"
    },
    {
     "word": "market",
     "ar": "سوق",
     "emoji": "🏪",
     "audio": "en/word/market.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "buy",
     "b": "by",
     "a_ar": "يشتري",
     "b_ar": "بـ",
     "audio_a": "en/word/buy.mp3",
     "audio_b": "en/word/by.mp3",
     "contrast": ""
    },
    {
     "a": "sell",
     "b": "sale",
     "a_ar": "يبيع",
     "b_ar": "تخفيض",
     "audio_a": "en/word/sell.mp3",
     "audio_b": "en/word/sale.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "She is buying fruit.",
     "ar": "هي بتشتري فاكهة.",
     "audio": "en/sent/en-l26-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "She is not selling fruit.",
     "ar": "هي مش بتبيع فاكهة.",
     "audio": "en/sent/en-l26-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is she buying fruit?",
    "ar": "هي بتشتري فاكهة؟",
    "audio": "en/sent/en-l26-q1.mp3"
   },
   "answer": {
    "en": "Yes, she is buying fruit.",
    "ar": "أيوه، هي بتشتري فاكهة.",
    "audio": "en/sent/en-l26-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l27",
   "order": 27,
   "title_ar": "الدرس ٢٧ — في المطار",
   "goal_ar": "الطفل ينطق /pl/ و /fl/ ويتكلم عن السفر",
   "phoneme": "/pl/ و /fl/",
   "phoneme_audio": "en/phoneme/pl.mp3",
   "key_words": [
    {
     "word": "plane",
     "ar": "طيارة",
     "emoji": "✈️",
     "audio": "en/word/plane.mp3"
    },
    {
     "word": "ticket",
     "ar": "تذكرة",
     "emoji": "🎫",
     "audio": "en/word/ticket.mp3"
    },
    {
     "word": "gate",
     "ar": "بوابة",
     "emoji": "🚪",
     "audio": "en/word/gate.mp3"
    },
    {
     "word": "passport",
     "ar": "باسبور",
     "emoji": "🛂",
     "audio": "en/word/passport.mp3"
    },
    {
     "word": "airport",
     "ar": "مطار",
     "emoji": "🛫",
     "audio": "en/word/airport.mp3"
    },
    {
     "word": "carrying",
     "ar": "بيشيل",
     "emoji": "🧳",
     "audio": "en/word/carrying.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "plane",
     "b": "plan",
     "a_ar": "طيارة",
     "b_ar": "خطة",
     "audio_a": "en/word/plane.mp3",
     "audio_b": "en/word/plan.mp3",
     "contrast": ""
    },
    {
     "a": "fly",
     "b": "fry",
     "a_ar": "يطير",
     "b_ar": "يقلي",
     "audio_a": "en/word/fly.mp3",
     "audio_b": "en/word/fry.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "He is at the airport.",
     "ar": "هو في المطار.",
     "audio": "en/sent/en-l27-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "He is not on the plane.",
     "ar": "هو مش في الطيارة.",
     "audio": "en/sent/en-l27-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is he at the airport?",
    "ar": "هو في المطار؟",
    "audio": "en/sent/en-l27-q1.mp3"
   },
   "answer": {
    "en": "Yes, he is at the airport.",
    "ar": "أيوه، هو في المطار.",
    "audio": "en/sent/en-l27-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l28",
   "order": 28,
   "title_ar": "الدرس ٢٨ — عند الطبيب",
   "goal_ar": "الطفل يفرّق بين /f/ و /v/ ويتكلم عن المرض والدوا",
   "phoneme": "/f/ مش /v/",
   "phoneme_audio": "en/phoneme/f.mp3",
   "key_words": [
    {
     "word": "doctor",
     "ar": "دكتور",
     "emoji": "👨‍⚕️",
     "audio": "en/word/doctor.mp3"
    },
    {
     "word": "nurse",
     "ar": "ممرضة",
     "emoji": "👩‍⚕️",
     "audio": "en/word/nurse.mp3"
    },
    {
     "word": "medicine",
     "ar": "دوا",
     "emoji": "💊",
     "audio": "en/word/medicine.mp3"
    },
    {
     "word": "fever",
     "ar": "سخونية",
     "emoji": "🤒",
     "audio": "en/word/fever.mp3"
    },
    {
     "word": "cough",
     "ar": "كحة",
     "emoji": "😷",
     "audio": "en/word/cough.mp3"
    },
    {
     "word": "sick",
     "ar": "تعبان",
     "emoji": "🤢",
     "audio": "en/word/sick.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "safe",
     "b": "save",
     "a_ar": "آمن",
     "b_ar": "يوفر",
     "audio_a": "en/word/safe.mp3",
     "audio_b": "en/word/save.mp3",
     "contrast": ""
    },
    {
     "a": "life",
     "b": "live",
     "a_ar": "حياة",
     "b_ar": "يعيش",
     "audio_a": "en/word/life.mp3",
     "audio_b": "en/word/live.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "He is sick.",
     "ar": "هو تعبان.",
     "audio": "en/sent/en-l28-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "He is not at school.",
     "ar": "هو مش في المدرسة.",
     "audio": "en/sent/en-l28-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is he sick?",
    "ar": "هو تعبان؟",
    "audio": "en/sent/en-l28-q1.mp3"
   },
   "answer": {
    "en": "Yes, he is sick.",
    "ar": "أيوه، هو تعبان.",
    "audio": "en/sent/en-l28-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l29",
   "order": 29,
   "title_ar": "الدرس ٢٩ — الجو",
   "goal_ar": "الطفل يوصف الجو بجمل قصيرة",
   "phoneme": "/w/ في weather",
   "phoneme_audio": "en/phoneme/w.mp3",
   "key_words": [
    {
     "word": "sunny",
     "ar": "شمس",
     "emoji": "☀️",
     "audio": "en/word/sunny.mp3"
    },
    {
     "word": "rainy",
     "ar": "مطرة",
     "emoji": "🌧️",
     "audio": "en/word/rainy.mp3"
    },
    {
     "word": "windy",
     "ar": "هوا",
     "emoji": "💨",
     "audio": "en/word/windy.mp3"
    },
    {
     "word": "cloudy",
     "ar": "مغيّم",
     "emoji": "☁️",
     "audio": "en/word/cloudy.mp3"
    },
    {
     "word": "cold",
     "ar": "برد",
     "emoji": "🥶",
     "audio": "en/word/cold.mp3"
    },
    {
     "word": "weather",
     "ar": "جو",
     "emoji": "🌤️",
     "audio": "en/word/weather.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "weather",
     "b": "whether",
     "a_ar": "جو",
     "b_ar": "سواء",
     "audio_a": "en/word/weather.mp3",
     "audio_b": "en/word/whether.mp3",
     "contrast": ""
    },
    {
     "a": "cold",
     "b": "gold",
     "a_ar": "برد",
     "b_ar": "دهب",
     "audio_a": "en/word/cold.mp3",
     "audio_b": "en/word/gold.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "It is sunny today.",
     "ar": "الجو شمس النهاردة.",
     "audio": "en/sent/en-l29-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "It is not cold today.",
     "ar": "الجو مش برد النهاردة.",
     "audio": "en/sent/en-l29-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is it sunny today?",
    "ar": "الجو شمس النهاردة؟",
    "audio": "en/sent/en-l29-q1.mp3"
   },
   "answer": {
    "en": "Yes, it is sunny today.",
    "ar": "أيوه، الجو شمس النهاردة.",
    "audio": "en/sent/en-l29-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l30",
   "order": 30,
   "title_ar": "الدرس ٣٠ — مراجعة الأصوات",
   "goal_ar": "الطفل يعيد بناء الأصوات اللي اتعلمها من غير ما يحس إنه امتحان",
   "phoneme": "/ɪ/ مش /iː/",
   "phoneme_audio": "en/phoneme/i.mp3",
   "key_words": [
    {
     "word": "ship",
     "ar": "سفينة",
     "emoji": "🚢",
     "audio": "en/word/ship.mp3"
    },
    {
     "word": "sheep",
     "ar": "خروف",
     "emoji": "🐑",
     "audio": "en/word/sheep.mp3"
    },
    {
     "word": "goat",
     "ar": "ماعز",
     "emoji": "🐐",
     "audio": "en/word/goat.mp3"
    },
    {
     "word": "cup",
     "ar": "كوب",
     "emoji": "☕",
     "audio": "en/word/cup.mp3"
    },
    {
     "word": "jam",
     "ar": "مربى",
     "emoji": "🍓",
     "audio": "en/word/jam.mp3"
    },
    {
     "word": "bed",
     "ar": "سرير",
     "emoji": "🛏️",
     "audio": "en/word/bed.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "ship",
     "b": "sheep",
     "a_ar": "سفينة",
     "b_ar": "خروف",
     "audio_a": "en/word/ship.mp3",
     "audio_b": "en/word/sheep.mp3",
     "contrast": ""
    },
    {
     "a": "bad",
     "b": "bed",
     "a_ar": "وحش",
     "b_ar": "سرير",
     "audio_a": "en/word/bad.mp3",
     "audio_b": "en/word/bed.mp3",
     "contrast": ""
    },
    {
     "a": "jam",
     "b": "yam",
     "a_ar": "مربى",
     "b_ar": "بطاطا",
     "audio_a": "en/word/jam.mp3",
     "audio_b": "en/word/yam.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "It is a big ship.",
     "ar": "دي سفينة كبيرة.",
     "audio": "en/sent/en-l30-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "It is not a sheep.",
     "ar": "ده مش خروف.",
     "audio": "en/sent/en-l30-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is it a ship?",
    "ar": "دي سفينة؟",
    "audio": "en/sent/en-l30-q1.mp3"
   },
   "answer": {
    "en": "Yes, it is a big ship.",
    "ar": "أيوه، دي سفينة كبيرة.",
    "audio": "en/sent/en-l30-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l31",
   "order": 31,
   "title_ar": "الدرس ٣١ — البحر والمسبح",
   "goal_ar": "الطفل يفرّق بين /iː/ الطويلة و /ɪ/ القصيرة ويتكلم عن البحر",
   "phoneme": "/iː/ مش /ɪ/",
   "phoneme_audio": "en/phoneme/ii.mp3",
   "key_words": [
    {
     "word": "swimming",
     "ar": "بيعوم",
     "emoji": "🏊",
     "audio": "en/word/swimming.mp3"
    },
    {
     "word": "beach",
     "ar": "الشط",
     "emoji": "🏖️",
     "audio": "en/word/beach.mp3"
    },
    {
     "word": "sea",
     "ar": "البحر",
     "emoji": "🌊",
     "audio": "en/word/sea.mp3"
    },
    {
     "word": "sand",
     "ar": "رمل",
     "emoji": "🏝️",
     "audio": "en/word/sand.mp3"
    },
    {
     "word": "ice cream",
     "ar": "آيس كريم",
     "emoji": "🍦",
     "audio": "en/word/ice_cream.mp3"
    },
    {
     "word": "playing",
     "ar": "بيلعب",
     "emoji": "⚽",
     "audio": "en/word/playing.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "feel",
     "b": "fill",
     "a_ar": "يحس",
     "b_ar": "يملا",
     "audio_a": "en/word/feel.mp3",
     "audio_b": "en/word/fill.mp3",
     "contrast": ""
    },
    {
     "a": "leave",
     "b": "live",
     "a_ar": "يسيب",
     "b_ar": "يعيش",
     "audio_a": "en/word/leave.mp3",
     "audio_b": "en/word/live.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "She is swimming.",
     "ar": "هي بتعوم.",
     "audio": "en/sent/en-l31-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "She is not playing.",
     "ar": "هي مش بتلعب.",
     "audio": "en/sent/en-l31-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is she swimming?",
    "ar": "هي بتعوم؟",
    "audio": "en/sent/en-l31-q1.mp3"
   },
   "answer": {
    "en": "Yes, she is swimming.",
    "ar": "أيوه، هي بتعوم.",
    "audio": "en/sent/en-l31-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l32",
   "order": 32,
   "title_ar": "الدرس ٣٢ — عيد الميلاد",
   "goal_ar": "الطفل يفرّق بين /tʃ/ و /dʒ/ ويتكلم عن عيد ميلاده",
   "phoneme": "/tʃ/ مش /dʒ/",
   "phoneme_audio": "en/phoneme/ch.mp3",
   "key_words": [
    {
     "word": "gift",
     "ar": "هدية",
     "emoji": "🎁",
     "audio": "en/word/gift.mp3"
    },
    {
     "word": "balloon",
     "ar": "بالون",
     "emoji": "🎈",
     "audio": "en/word/balloon.mp3"
    },
    {
     "word": "candle",
     "ar": "شمعة",
     "emoji": "🕯️",
     "audio": "en/word/candle.mp3"
    },
    {
     "word": "party",
     "ar": "حفلة",
     "emoji": "🎉",
     "audio": "en/word/party.mp3"
    },
    {
     "word": "birthday",
     "ar": "عيد ميلاد",
     "emoji": "🎂",
     "audio": "en/word/birthday.mp3"
    },
    {
     "word": "clapping",
     "ar": "بيسقف",
     "emoji": "👏",
     "audio": "en/word/clapping.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "chair",
     "b": "jar",
     "a_ar": "كرسي",
     "b_ar": "برطمان",
     "audio_a": "en/word/chair.mp3",
     "audio_b": "en/word/jar.mp3",
     "contrast": ""
    },
    {
     "a": "cheap",
     "b": "jeep",
     "a_ar": "رخيص",
     "b_ar": "جيب",
     "audio_a": "en/word/cheap.mp3",
     "audio_b": "en/word/jeep.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "We are at the party.",
     "ar": "احنا في الحفلة.",
     "audio": "en/sent/en-l32-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "It is not my birthday.",
     "ar": "ده مش عيد ميلادي.",
     "audio": "en/sent/en-l32-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is it your birthday?",
    "ar": "ده عيد ميلادك؟",
    "audio": "en/sent/en-l32-q1.mp3"
   },
   "answer": {
    "en": "Yes, it is my birthday.",
    "ar": "أيوه، ده عيد ميلادي.",
    "audio": "en/sent/en-l32-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l33",
   "order": 33,
   "title_ar": "الدرس ٣٣ — العشا والضيوف",
   "goal_ar": "الطفل يفرّق بين /θ/ و /ð/ ويتكلم عن العشا",
   "phoneme": "/θ/ مش /ð/",
   "phoneme_audio": "en/phoneme/th.mp3",
   "key_words": [
    {
     "word": "dinner",
     "ar": "عشا",
     "emoji": "🥘",
     "audio": "en/word/dinner.mp3"
    },
    {
     "word": "plate",
     "ar": "طبق",
     "emoji": "🍽️",
     "audio": "en/word/plate.mp3"
    },
    {
     "word": "tea",
     "ar": "شاي",
     "emoji": "🍵",
     "audio": "en/word/tea.mp3"
    },
    {
     "word": "bread",
     "ar": "عيش",
     "emoji": "🍞",
     "audio": "en/word/bread.mp3"
    },
    {
     "word": "drinking",
     "ar": "بيشرب",
     "emoji": "🥤",
     "audio": "en/word/drinking.mp3"
    },
    {
     "word": "fork",
     "ar": "شوكة",
     "emoji": "🍴",
     "audio": "en/word/fork.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "thin",
     "b": "then",
     "a_ar": "رفيع",
     "b_ar": "بعدين",
     "audio_a": "en/word/thin.mp3",
     "audio_b": "en/word/then.mp3",
     "contrast": ""
    },
    {
     "a": "think",
     "b": "thank",
     "a_ar": "يفكر",
     "b_ar": "يشكر",
     "audio_a": "en/word/think.mp3",
     "audio_b": "en/word/thank.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "He is drinking tea.",
     "ar": "هو بيشرب شاي.",
     "audio": "en/sent/en-l33-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "She is not drinking tea.",
     "ar": "هي مش بتشرب شاي.",
     "audio": "en/sent/en-l33-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is he drinking tea?",
    "ar": "هو بيشرب شاي؟",
    "audio": "en/sent/en-l33-q1.mp3"
   },
   "answer": {
    "en": "Yes, he is drinking tea.",
    "ar": "أيوه، هو بيشرب شاي.",
    "audio": "en/sent/en-l33-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l34",
   "order": 34,
   "title_ar": "الدرس ٣٤ — زيارة الجدود",
   "goal_ar": "الطفل يفرّق بين /v/ و /w/ ويتكلم عن زيارة الجدود",
   "phoneme": "/v/ مش /w/",
   "phoneme_audio": "en/phoneme/v.mp3",
   "key_words": [
    {
     "word": "visit",
     "ar": "يزور",
     "emoji": "👋",
     "audio": "en/word/visit.mp3"
    },
    {
     "word": "village",
     "ar": "قرية",
     "emoji": "🏘️",
     "audio": "en/word/village.mp3"
    },
    {
     "word": "seven",
     "ar": "سبعة",
     "emoji": "7️⃣",
     "audio": "en/word/seven.mp3"
    },
    {
     "word": "twelve",
     "ar": "اتناشر",
     "emoji": "🕛",
     "audio": "en/word/twelve.mp3"
    },
    {
     "word": "grandpa",
     "ar": "جدي",
     "emoji": "👴",
     "audio": "en/word/grandpa.mp3"
    },
    {
     "word": "grandma",
     "ar": "تيتي",
     "emoji": "👵",
     "audio": "en/word/grandma.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "vest",
     "b": "west",
     "a_ar": "سترة",
     "b_ar": "غرب",
     "audio_a": "en/word/vest.mp3",
     "audio_b": "en/word/west.mp3",
     "contrast": ""
    },
    {
     "a": "vet",
     "b": "wet",
     "a_ar": "دكتور حيوانات",
     "b_ar": "مبلول",
     "audio_a": "en/word/vet.mp3",
     "audio_b": "en/word/wet.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "We visit my grandma.",
     "ar": "احنا بنزور تيتي.",
     "audio": "en/sent/en-l34-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "We do not visit my grandpa.",
     "ar": "احنا مش بنزور جدي.",
     "audio": "en/sent/en-l34-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Do you visit your grandma?",
    "ar": "انت بتزور تيتك؟",
    "audio": "en/sent/en-l34-q1.mp3"
   },
   "answer": {
    "en": "Yes, we visit my grandma.",
    "ar": "أيوه، احنا بنزور تيتي.",
    "audio": "en/sent/en-l34-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l35",
   "order": 35,
   "title_ar": "الدرس ٣٥ — السوبر ماركت",
   "goal_ar": "الطفل ينطق /br/ و /pr/ ويتكلم عن الشراء",
   "phoneme": "/br/ و /pr/",
   "phoneme_audio": "en/phoneme/br.mp3",
   "key_words": [
    {
     "word": "bread",
     "ar": "عيش",
     "emoji": "🍞",
     "audio": "en/word/bread.mp3"
    },
    {
     "word": "price",
     "ar": "سعر",
     "emoji": "🏷️",
     "audio": "en/word/price.mp3"
    },
    {
     "word": "brown",
     "ar": "بني",
     "emoji": "🟤",
     "audio": "en/word/brown.mp3"
    },
    {
     "word": "buying",
     "ar": "بيشتري",
     "emoji": "🛒",
     "audio": "en/word/buying.mp3"
    },
    {
     "word": "fruit",
     "ar": "فاكهة",
     "emoji": "🍇",
     "audio": "en/word/fruit.mp3"
    },
    {
     "word": "money",
     "ar": "فلوس",
     "emoji": "💵",
     "audio": "en/word/money.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "bread",
     "b": "bred",
     "a_ar": "عيش",
     "b_ar": "متربي",
     "audio_a": "en/word/bread.mp3",
     "audio_b": "en/word/bred.mp3",
     "contrast": ""
    },
    {
     "a": "brown",
     "b": "crown",
     "a_ar": "بني",
     "b_ar": "تاج",
     "audio_a": "en/word/brown.mp3",
     "audio_b": "en/word/crown.mp3",
     "contrast": ""
    },
    {
     "a": "price",
     "b": "prize",
     "a_ar": "سعر",
     "b_ar": "جايزة",
     "audio_a": "en/word/price.mp3",
     "audio_b": "en/word/prize.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "She is buying bread.",
     "ar": "هي بتشتري عيش.",
     "audio": "en/sent/en-l35-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "She is not buying milk.",
     "ar": "هي مش بتشتري لبن.",
     "audio": "en/sent/en-l35-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is she buying bread?",
    "ar": "هي بتشتري عيش؟",
    "audio": "en/sent/en-l35-q1.mp3"
   },
   "answer": {
    "en": "Yes, she is buying bread.",
    "ar": "أيوه، هي بتشتري عيش.",
    "audio": "en/sent/en-l35-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l36",
   "order": 36,
   "title_ar": "الدرس ٣٦ — أوض البيت",
   "goal_ar": "الطفل يسمّي أوض البيت ويقول هو فين",
   "phoneme": "/tʃ/ في kitchen",
   "phoneme_audio": "en/phoneme/ch.mp3",
   "key_words": [
    {
     "word": "kitchen",
     "ar": "مطبخ",
     "emoji": "🍳",
     "audio": "en/word/kitchen.mp3"
    },
    {
     "word": "bedroom",
     "ar": "أوضة النوم",
     "emoji": "🛏️",
     "audio": "en/word/bedroom.mp3"
    },
    {
     "word": "bathroom",
     "ar": "الحمام",
     "emoji": "🚿",
     "audio": "en/word/bathroom.mp3"
    },
    {
     "word": "garden",
     "ar": "جنينة",
     "emoji": "🌳",
     "audio": "en/word/garden.mp3"
    },
    {
     "word": "sofa",
     "ar": "كنبة",
     "emoji": "🛋️",
     "audio": "en/word/sofa.mp3"
    },
    {
     "word": "house",
     "ar": "بيت",
     "emoji": "🏠",
     "audio": "en/word/house.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "kitchen",
     "b": "kitten",
     "a_ar": "مطبخ",
     "b_ar": "قطة صغيرة",
     "audio_a": "en/word/kitchen.mp3",
     "audio_b": "en/word/kitten.mp3",
     "contrast": ""
    },
    {
     "a": "catch",
     "b": "cash",
     "a_ar": "يمسك",
     "b_ar": "كاش",
     "audio_a": "en/word/catch.mp3",
     "audio_b": "en/word/cash.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "She is in the kitchen.",
     "ar": "هي في المطبخ.",
     "audio": "en/sent/en-l36-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "He is not in the garden.",
     "ar": "هو مش في الجنينة.",
     "audio": "en/sent/en-l36-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Where is she?",
    "ar": "هي فين؟",
    "audio": "en/sent/en-l36-q1.mp3"
   },
   "answer": {
    "en": "She is in the kitchen.",
    "ar": "هي في المطبخ.",
    "audio": "en/sent/en-l36-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l37",
   "order": 37,
   "title_ar": "الدرس ٣٧ — بنعمل سؤال",
   "goal_ar": "الطفل يسأل ويرد بنفسه: يعمل سؤال من جملة",
   "phoneme": "/kw/ و /h/",
   "phoneme_audio": "en/phoneme/kw.mp3",
   "key_words": [
    {
     "word": "question",
     "ar": "سؤال",
     "emoji": "❓",
     "audio": "en/word/question.mp3"
    },
    {
     "word": "answer",
     "ar": "إجابة",
     "emoji": "💬",
     "audio": "en/word/answer.mp3"
    },
    {
     "word": "ask",
     "ar": "يسأل",
     "emoji": "🗣️",
     "audio": "en/word/ask.mp3"
    },
    {
     "word": "tell",
     "ar": "يقول",
     "emoji": "📢",
     "audio": "en/word/tell.mp3"
    },
    {
     "word": "name",
     "ar": "اسم",
     "emoji": "📛",
     "audio": "en/word/name.mp3"
    },
    {
     "word": "old",
     "ar": "كبير",
     "emoji": "👴",
     "audio": "en/word/old.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "ask",
     "b": "axe",
     "a_ar": "يسأل",
     "b_ar": "فاس",
     "audio_a": "en/word/ask.mp3",
     "audio_b": "en/word/axe.mp3",
     "contrast": ""
    },
    {
     "a": "tell",
     "b": "tall",
     "a_ar": "يقول",
     "b_ar": "طويل",
     "audio_a": "en/word/tell.mp3",
     "audio_b": "en/word/tall.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "I ask a question.",
     "ar": "أنا بسأل سؤال.",
     "audio": "en/sent/en-l37-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "I do not ask a question.",
     "ar": "أنا مش بسأل سؤال.",
     "audio": "en/sent/en-l37-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "What is your question?",
    "ar": "سؤالك ايه؟",
    "audio": "en/sent/en-l37-q1.mp3"
   },
   "answer": {
    "en": "This is my question.",
    "ar": "ده سؤالي.",
    "audio": "en/sent/en-l37-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l38",
   "order": 38,
   "title_ar": "الدرس ٣٨ — البحيرة",
   "goal_ar": "الطفل يتكلم عن يوم في البحيرة",
   "phoneme": "/eɪ/ في lake",
   "phoneme_audio": "en/phoneme/ei.mp3",
   "key_words": [
    {
     "word": "lake",
     "ar": "بحيرة",
     "emoji": "🏞️",
     "audio": "en/word/lake.mp3"
    },
    {
     "word": "boat",
     "ar": "مركب",
     "emoji": "⛵",
     "audio": "en/word/boat.mp3"
    },
    {
     "word": "fishing",
     "ar": "بيصطاد",
     "emoji": "🎣",
     "audio": "en/word/fishing.mp3"
    },
    {
     "word": "waiting",
     "ar": "بيستنى",
     "emoji": "⏳",
     "audio": "en/word/waiting.mp3"
    },
    {
     "word": "playing",
     "ar": "بيلعب",
     "emoji": "⚽",
     "audio": "en/word/playing.mp3"
    },
    {
     "word": "day",
     "ar": "يوم",
     "emoji": "🌞",
     "audio": "en/word/day.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "lake",
     "b": "lack",
     "a_ar": "بحيرة",
     "b_ar": "نقص",
     "audio_a": "en/word/lake.mp3",
     "audio_b": "en/word/lack.mp3",
     "contrast": ""
    },
    {
     "a": "wait",
     "b": "wet",
     "a_ar": "يستنى",
     "b_ar": "مبلول",
     "audio_a": "en/word/wait.mp3",
     "audio_b": "en/word/wet.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "We are at the lake.",
     "ar": "احنا عند البحيرة.",
     "audio": "en/sent/en-l38-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "We are not at the sea.",
     "ar": "احنا مش عند البحر.",
     "audio": "en/sent/en-l38-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Are you at the lake?",
    "ar": "انتوا عند البحيرة؟",
    "audio": "en/sent/en-l38-q1.mp3"
   },
   "answer": {
    "en": "Yes, we are at the lake.",
    "ar": "أيوه، احنا عند البحيرة.",
    "audio": "en/sent/en-l38-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l39",
   "order": 39,
   "title_ar": "الدرس ٣٩ — يوم المدرسة",
   "goal_ar": "الطفل يحكي يومه من الصبح لليل بجمل قصيرة",
   "phoneme": "/s/ مش /z/",
   "phoneme_audio": "en/phoneme/z2.mp3",
   "key_words": [
    {
     "word": "morning",
     "ar": "الصبح",
     "emoji": "🌅",
     "audio": "en/word/morning.mp3"
    },
    {
     "word": "breakfast",
     "ar": "فطار",
     "emoji": "🍳",
     "audio": "en/word/breakfast.mp3"
    },
    {
     "word": "homework",
     "ar": "واجب",
     "emoji": "📝",
     "audio": "en/word/homework.mp3"
    },
    {
     "word": "sleeping",
     "ar": "بينام",
     "emoji": "😴",
     "audio": "en/word/sleeping.mp3"
    },
    {
     "word": "waking",
     "ar": "بيصحى",
     "emoji": "⏰",
     "audio": "en/word/waking.mp3"
    },
    {
     "word": "night",
     "ar": "ليل",
     "emoji": "🌙",
     "audio": "en/word/night.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "sip",
     "b": "zip",
     "a_ar": "يرتشف",
     "b_ar": "سحاب",
     "audio_a": "en/word/sip.mp3",
     "audio_b": "en/word/zip.mp3",
     "contrast": ""
    },
    {
     "a": "bus",
     "b": "buzz",
     "a_ar": "أتوبيس",
     "b_ar": "طنين",
     "audio_a": "en/word/bus.mp3",
     "audio_b": "en/word/buzz.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "I go to school in the morning.",
     "ar": "أنا بروح المدرسة الصبح.",
     "audio": "en/sent/en-l39-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "I do not go to school at night.",
     "ar": "أنا مش بروح المدرسة بالليل.",
     "audio": "en/sent/en-l39-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Do you go to school in the morning?",
    "ar": "انت بتروح المدرسة الصبح؟",
    "audio": "en/sent/en-l39-q1.mp3"
   },
   "answer": {
    "en": "Yes, I go to school in the morning.",
    "ar": "أيوه، أنا بروح المدرسة الصبح.",
    "audio": "en/sent/en-l39-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
  },
  {
   "id": "en-l40",
   "order": 40,
   "title_ar": "الدرس ٤٠ — مراجعة كاملة",
   "goal_ar": "الطفل يعيد بناء كل الحكاية: العيلة، الشغل، الحالة، والأصوات",
   "phoneme": "/ð/ مش /d/",
   "phoneme_audio": "en/phoneme/th-dh.mp3",
   "key_words": [
    {
     "word": "mother",
     "ar": "ماما",
     "emoji": "👩",
     "audio": "en/word/mother.mp3"
    },
    {
     "word": "father",
     "ar": "بابا",
     "emoji": "👨",
     "audio": "en/word/father.mp3"
    },
    {
     "word": "brother",
     "ar": "أخويا",
     "emoji": "👦",
     "audio": "en/word/brother.mp3"
    },
    {
     "word": "doctor",
     "ar": "دكتور",
     "emoji": "👨‍⚕️",
     "audio": "en/word/doctor.mp3"
    },
    {
     "word": "door",
     "ar": "باب",
     "emoji": "🚪",
     "audio": "en/word/door.mp3"
    },
    {
     "word": "day",
     "ar": "يوم",
     "emoji": "🌞",
     "audio": "en/word/day.mp3"
    }
   ],
   "minimal_pairs": [
    {
     "a": "they",
     "b": "day",
     "a_ar": "هم",
     "b_ar": "يوم",
     "audio_a": "en/word/they.mp3",
     "audio_b": "en/word/day.mp3",
     "contrast": ""
    },
    {
     "a": "then",
     "b": "den",
     "a_ar": "بعدين",
     "b_ar": "وكر",
     "audio_a": "en/word/then.mp3",
     "audio_b": "en/word/den.mp3",
     "contrast": ""
    }
   ],
   "sentences": [
    {
     "en": "This is my mother.",
     "ar": "دي ماما.",
     "audio": "en/sent/en-l40-s1.mp3",
     "kind": "statement"
    },
    {
     "en": "She is not a doctor.",
     "ar": "هي مش دكتورة.",
     "audio": "en/sent/en-l40-s2.mp3",
     "kind": "negative"
    }
   ],
   "question": {
    "en": "Is she a doctor?",
    "ar": "هي دكتورة؟",
    "audio": "en/sent/en-l40-q1.mp3"
   },
   "answer": {
    "en": "No, she is my mother.",
    "ar": "لأ، دي ماما.",
    "audio": "en/sent/en-l40-a1.mp3"
   },
   "drill": [
    "repeat",
    "respond",
    "question"
   ]
=======
>>>>>>> origin/main
  }
 ]
};
