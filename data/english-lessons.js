/* كورس الإنجليزي — دروس ١–١٠ (data/english-lessons.js) */
'use strict';
const ENGLISH_COURSE = {
 "id": "english-beginner-1",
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
  }
 ]
};
