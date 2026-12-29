/* كورس الإنجليزي — دروس ١–١٠ (data/english-lessons.js) */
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
   "title_ar": "A: /æ/ مش /e/",
   "goal_ar": "يفرّق بين /æ/ و/e/ سماعًا ونطقًا",
   "phoneme": "/æ/",
   "phoneme_audio": "ph.ae",
   "sounds": [
    {
     "ipa": "/æ/",
     "keyword": "apple",
     "audio": "ph.ae"
    },
    {
     "ipa": "/e/",
     "keyword": "egg",
     "audio": "ph.e"
    }
   ],
   "key_words": [
    {
     "word": "cat",
     "ar": "",
     "emoji": "🐱",
     "audio": "w.cat"
    },
    {
     "word": "bag",
     "ar": "",
     "emoji": "🎒",
     "audio": "w.bag"
    },
    {
     "word": "hat",
     "ar": "",
     "emoji": "🎩",
     "audio": "w.hat"
    },
    {
     "word": "apple",
     "ar": "",
     "emoji": "🍎",
     "audio": "w.apple"
    }
   ],
   "minimal_pairs": [
    {
     "a": "bad",
     "b": "bed",
     "a_ar": "",
     "b_ar": "",
     "audio_a": "w.bad",
     "audio_b": "w.bed",
     "contrast": "حركة قصيرة مفتوحة مقابل متوسطة"
    }
   ],
   "sentences": [
    {
     "en": "It is a cat.",
     "ar": "",
     "audio": "s.01.1"
    },
    {
     "en": "Is it a cat?",
     "ar": "",
     "audio": "s.01.2"
    },
    {
     "en": "Yes, it is a cat.",
     "ar": "",
     "audio": "s.01.3"
    }
   ],
   "question": {
    "en": "Is it a cat?",
    "ar": "",
    "audio": "s.01.2"
   },
   "answer": {
    "en": "Yes, it is a cat.",
    "ar": "",
    "audio": "s.01.3"
   },
   "rhythm": [
    "repeat",
    "respond",
    "make_a_question"
   ]
  },
  {
   "id": "en-l02",
   "order": 2,
   "title_ar": "B: /b/ مش /p/",
   "goal_ar": "يفرّق بين /b/ و/p/ بهوا مندفع في /p/",
   "phoneme": "/b/",
   "phoneme_audio": "ph.b",
   "sounds": [
    {
     "ipa": "/b/",
     "keyword": "ball",
     "audio": "ph.b"
    },
    {
     "ipa": "/p/",
     "keyword": "pen",
     "audio": "ph.p"
    }
   ],
   "key_words": [
    {
     "word": "ball",
     "ar": "",
     "emoji": "⚽",
     "audio": "w.ball"
    },
    {
     "word": "bag",
     "ar": "",
     "emoji": "🎒",
     "audio": "w.bag"
    },
    {
     "word": "bus",
     "ar": "",
     "emoji": "🚌",
     "audio": "w.bus"
    },
    {
     "word": "bear",
     "ar": "",
     "emoji": "🐻",
     "audio": "w.bear"
    }
   ],
   "minimal_pairs": [
    {
     "a": "pin",
     "b": "bin",
     "a_ar": "",
     "b_ar": "",
     "audio_a": "w.pin",
     "audio_b": "w.bin",
     "contrast": "الفرق الوحيد الصوت المهموس/المجهور"
    }
   ],
   "sentences": [
    {
     "en": "It is a ball.",
     "ar": "",
     "audio": "s.02.1"
    },
    {
     "en": "Is it a ball?",
     "ar": "",
     "audio": "s.02.2"
    },
    {
     "en": "No, it is a bus.",
     "ar": "",
     "audio": "s.02.3"
    }
   ],
   "question": {
    "en": "Is it a ball?",
    "ar": "",
    "audio": "s.02.2"
   },
   "answer": {
    "en": "No, it is a bus.",
    "ar": "",
    "audio": "s.02.3"
   },
   "rhythm": [
    "repeat",
    "respond",
    "make_a_question"
   ]
  },
  {
   "id": "en-l03",
   "order": 3,
   "title_ar": "C: /k/ و /s/",
   "goal_ar": "يعرف إن الحرف بصوتين حسب الحرف اللي بعده",
   "phoneme": "/k/",
   "phoneme_audio": "ph.k",
   "sounds": [
    {
     "ipa": "/k/",
     "keyword": "cat",
     "audio": "ph.k"
    },
    {
     "ipa": "/s/",
     "keyword": "sun",
     "audio": "ph.s"
    }
   ],
   "key_words": [
    {
     "word": "cat",
     "ar": "",
     "emoji": "🐱",
     "audio": "w.cat"
    },
    {
     "word": "cup",
     "ar": "",
     "emoji": "☕",
     "audio": "w.cup"
    },
    {
     "word": "city",
     "ar": "",
     "emoji": "🏙️",
     "audio": "w.city"
    },
    {
     "word": "circle",
     "ar": "",
     "emoji": "⭕",
     "audio": "w.circle"
    }
   ],
   "minimal_pairs": [
    {
     "a": "cap",
     "b": "cup",
     "a_ar": "",
     "b_ar": "",
     "audio_a": "w.cap",
     "audio_b": "w.cup",
     "contrast": "فرق الحركة"
    },
    {
     "a": "coat",
     "b": "goat",
     "a_ar": "",
     "b_ar": "",
     "audio_a": "w.coat",
     "audio_b": "w.goat",
     "contrast": "فرق الصوت"
    }
   ],
   "sentences": [
    {
     "en": "It is a cup.",
     "ar": "",
     "audio": "s.03.1"
    },
    {
     "en": "Is it a cat or a cup?",
     "ar": "",
     "audio": "s.03.2"
    },
    {
     "en": "It is a cup.",
     "ar": "",
     "audio": "s.03.3"
    }
   ],
   "question": {
    "en": "Is it a cat or a cup?",
    "ar": "",
    "audio": "s.03.2"
   },
   "answer": {
    "en": "It is a cup.",
    "ar": "",
    "audio": "s.03.3"
   },
   "rhythm": [
    "repeat",
    "respond",
    "make_a_question"
   ]
  },
  {
   "id": "en-l04",
   "order": 4,
   "title_ar": "D: /d/ في آخر الكلمة",
   "goal_ar": "ينطق /d/ في آخر الكلمة بدل ما يسيبها ساكنة",
   "phoneme": "/d/",
   "phoneme_audio": "ph.d",
   "sounds": [
    {
     "ipa": "/d/",
     "keyword": "dog",
     "audio": "ph.d"
    },
    {
     "ipa": "/t/",
     "keyword": "top",
     "audio": "ph.t"
    }
   ],
   "key_words": [
    {
     "word": "dog",
     "ar": "",
     "emoji": "🐶",
     "audio": "w.dog"
    },
    {
     "word": "dad",
     "ar": "",
     "emoji": "👨",
     "audio": "w.dad"
    },
    {
     "word": "door",
     "ar": "",
     "emoji": "🚪",
     "audio": "w.door"
    },
    {
     "word": "duck",
     "ar": "",
     "emoji": "🦆",
     "audio": "w.duck"
    }
   ],
   "minimal_pairs": [
    {
     "a": "bad",
     "b": "bat",
     "a_ar": "",
     "b_ar": "",
     "audio_a": "w.bad",
     "audio_b": "w.bat",
     "contrast": "آخر الكلمة: مجهور مقابل مهموس"
    },
    {
     "a": "bed",
     "b": "bet",
     "a_ar": "",
     "b_ar": "",
     "audio_a": "w.bed",
     "audio_b": "w.bet",
     "contrast": "نفس الفرق بحركة تانية"
    }
   ],
   "sentences": [
    {
     "en": "It is a dog.",
     "ar": "",
     "audio": "s.04.1"
    },
    {
     "en": "Is it a dog?",
     "ar": "",
     "audio": "s.04.2"
    },
    {
     "en": "Yes, it is a dog.",
     "ar": "",
     "audio": "s.04.3"
    }
   ],
   "question": {
    "en": "Is it a dog?",
    "ar": "",
    "audio": "s.04.2"
   },
   "answer": {
    "en": "Yes, it is a dog.",
    "ar": "",
    "audio": "s.04.3"
   },
   "rhythm": [
    "repeat",
    "respond",
    "make_a_question"
   ]
  },
  {
   "id": "en-l05",
   "order": 5,
   "title_ar": "E: /e/ مش /ɪ/",
   "goal_ar": "يفرّق بين /e/ و/ɪ/ في الكلمات القصيرة",
   "phoneme": "/e/",
   "phoneme_audio": "ph.e2",
   "sounds": [
    {
     "ipa": "/e/",
     "keyword": "egg",
     "audio": "ph.e2"
    },
    {
     "ipa": "/ɪ/",
     "keyword": "fish",
     "audio": "ph.i"
    }
   ],
   "key_words": [
    {
     "word": "egg",
     "ar": "",
     "emoji": "🥚",
     "audio": "w.egg"
    },
    {
     "word": "elephant",
     "ar": "",
     "emoji": "🐘",
     "audio": "w.elephant"
    },
    {
     "word": "bed",
     "ar": "",
     "emoji": "🛏️",
     "audio": "w.bed"
    },
    {
     "word": "red",
     "ar": "",
     "emoji": "🔴",
     "audio": "w.red"
    }
   ],
   "minimal_pairs": [
    {
     "a": "pen",
     "b": "pin",
     "a_ar": "",
     "b_ar": "",
     "audio_a": "w.pen",
     "audio_b": "w.pin",
     "contrast": "أشهر غلطة في القراءة"
    }
   ],
   "sentences": [
    {
     "en": "It is an egg.",
     "ar": "",
     "audio": "s.05.1"
    },
    {
     "en": "Is it an egg?",
     "ar": "",
     "audio": "s.05.2"
    },
    {
     "en": "Yes, it is an egg.",
     "ar": "",
     "audio": "s.05.3"
    }
   ],
   "question": {
    "en": "Is it an egg?",
    "ar": "",
    "audio": "s.05.2"
   },
   "answer": {
    "en": "Yes, it is an egg.",
    "ar": "",
    "audio": "s.05.3"
   },
   "rhythm": [
    "repeat",
    "respond",
    "make_a_question"
   ]
  },
  {
   "id": "en-l06",
   "order": 6,
   "title_ar": "F: /f/ مش /v/",
   "goal_ar": "يفرّق بين /f/ و/v/ بهزّة الحبال الصوتية",
   "phoneme": "/f/",
   "phoneme_audio": "ph.f",
   "sounds": [
    {
     "ipa": "/f/",
     "keyword": "fish",
     "audio": "ph.f"
    },
    {
     "ipa": "/v/",
     "keyword": "van",
     "audio": "ph.v"
    }
   ],
   "key_words": [
    {
     "word": "fish",
     "ar": "",
     "emoji": "🐟",
     "audio": "w.fish"
    },
    {
     "word": "fan",
     "ar": "",
     "emoji": "🪭",
     "audio": "w.fan"
    },
    {
     "word": "frog",
     "ar": "",
     "emoji": "🐸",
     "audio": "w.frog"
    },
    {
     "word": "flower",
     "ar": "",
     "emoji": "🌸",
     "audio": "w.flower"
    }
   ],
   "minimal_pairs": [
    {
     "a": "fan",
     "b": "van",
     "a_ar": "",
     "b_ar": "",
     "audio_a": "w.fan",
     "audio_b": "w.van",
     "contrast": "مهموس مقابل مجهور"
    }
   ],
   "sentences": [
    {
     "en": "It is a fish.",
     "ar": "",
     "audio": "s.06.1"
    },
    {
     "en": "Is it a fish?",
     "ar": "",
     "audio": "s.06.2"
    },
    {
     "en": "Yes, it is a fish.",
     "ar": "",
     "audio": "s.06.3"
    }
   ],
   "question": {
    "en": "Is it a fish?",
    "ar": "",
    "audio": "s.06.2"
   },
   "answer": {
    "en": "Yes, it is a fish.",
    "ar": "",
    "audio": "s.06.3"
   },
   "rhythm": [
    "repeat",
    "respond",
    "make_a_question"
   ]
  },
  {
   "id": "en-l07",
   "order": 7,
   "title_ar": "G: /g/ مش /k/",
   "goal_ar": "يفرّق بين /g/ و/k/ في أول وآخر الكلمة",
   "phoneme": "/g/",
   "phoneme_audio": "ph.g",
   "sounds": [
    {
     "ipa": "/g/",
     "keyword": "goat",
     "audio": "ph.g"
    },
    {
     "ipa": "/k/",
     "keyword": "key",
     "audio": "ph.k"
    }
   ],
   "key_words": [
    {
     "word": "goat",
     "ar": "",
     "emoji": "🐐",
     "audio": "w.goat"
    },
    {
     "word": "girl",
     "ar": "",
     "emoji": "👧",
     "audio": "w.girl"
    },
    {
     "word": "game",
     "ar": "",
     "emoji": "🎮",
     "audio": "w.game"
    },
    {
     "word": "green",
     "ar": "",
     "emoji": "🟢",
     "audio": "w.green"
    }
   ],
   "minimal_pairs": [
    {
     "a": "goat",
     "b": "coat",
     "a_ar": "",
     "b_ar": "",
     "audio_a": "w.goat",
     "audio_b": "w.coat",
     "contrast": "أول الكلمة"
    },
    {
     "a": "big",
     "b": "back",
     "a_ar": "",
     "b_ar": "",
     "audio_a": "w.big",
     "audio_b": "w.back",
     "contrast": "آخر الكلمة"
    }
   ],
   "sentences": [
    {
     "en": "It is a goat.",
     "ar": "",
     "audio": "s.07.1"
    },
    {
     "en": "Is it a goat?",
     "ar": "",
     "audio": "s.07.2"
    },
    {
     "en": "No, it is a girl.",
     "ar": "",
     "audio": "s.07.3"
    }
   ],
   "question": {
    "en": "Is it a goat?",
    "ar": "",
    "audio": "s.07.2"
   },
   "answer": {
    "en": "No, it is a girl.",
    "ar": "",
    "audio": "s.07.3"
   },
   "rhythm": [
    "repeat",
    "respond",
    "make_a_question"
   ]
  },
  {
   "id": "en-l08",
   "order": 8,
   "title_ar": "H: /h/ خفيف",
   "goal_ar": "ينطق /h/ خفيف من الصدر، ويفرّقه عن غيابه",
   "phoneme": "/h/",
   "phoneme_audio": "ph.h",
   "sounds": [
    {
     "ipa": "/h/",
     "keyword": "hat",
     "audio": "ph.h"
    }
   ],
   "key_words": [
    {
     "word": "hat",
     "ar": "",
     "emoji": "🎩",
     "audio": "w.hat"
    },
    {
     "word": "hand",
     "ar": "",
     "emoji": "✋",
     "audio": "w.hand"
    },
    {
     "word": "house",
     "ar": "",
     "emoji": "🏠",
     "audio": "w.house"
    },
    {
     "word": "horse",
     "ar": "",
     "emoji": "🐴",
     "audio": "w.horse"
    }
   ],
   "minimal_pairs": [
    {
     "a": "air",
     "b": "hair",
     "a_ar": "",
     "b_ar": "",
     "audio_a": "w.air",
     "audio_b": "w.hair",
     "contrast": "الهاء موجودة أو لأ"
    }
   ],
   "sentences": [
    {
     "en": "It is a hat.",
     "ar": "",
     "audio": "s.08.1"
    },
    {
     "en": "Is it a hat?",
     "ar": "",
     "audio": "s.08.2"
    },
    {
     "en": "Yes, it is a hat.",
     "ar": "",
     "audio": "s.08.3"
    }
   ],
   "question": {
    "en": "Is it a hat?",
    "ar": "",
    "audio": "s.08.2"
   },
   "answer": {
    "en": "Yes, it is a hat.",
    "ar": "",
    "audio": "s.08.3"
   },
   "rhythm": [
    "repeat",
    "respond",
    "make_a_question"
   ]
  },
  {
   "id": "en-l09",
   "order": 9,
   "title_ar": "I: /ɪ/ مش /iː/",
   "goal_ar": "يفرّق بين الحركة القصيرة والطويلة",
   "phoneme": "/ɪ/",
   "phoneme_audio": "ph.i2",
   "sounds": [
    {
     "ipa": "/ɪ/",
     "keyword": "ship",
     "audio": "ph.i2"
    },
    {
     "ipa": "/iː/",
     "keyword": "sheep",
     "audio": "ph.ii"
    }
   ],
   "key_words": [
    {
     "word": "igloo",
     "ar": "",
     "emoji": "🛖",
     "audio": "w.igloo"
    },
    {
     "word": "insect",
     "ar": "",
     "emoji": "🐜",
     "audio": "w.insect"
    },
    {
     "word": "fish",
     "ar": "",
     "emoji": "🐟",
     "audio": "w.fish"
    },
    {
     "word": "milk",
     "ar": "",
     "emoji": "🥛",
     "audio": "w.milk"
    }
   ],
   "minimal_pairs": [
    {
     "a": "ship",
     "b": "sheep",
     "a_ar": "",
     "b_ar": "",
     "audio_a": "w.ship",
     "audio_b": "w.sheep",
     "contrast": "قصيرة مقابل طويلة"
    },
    {
     "a": "sit",
     "b": "seat",
     "a_ar": "",
     "b_ar": "",
     "audio_a": "w.sit",
     "audio_b": "w.seat",
     "contrast": "نفس الفرق"
    }
   ],
   "sentences": [
    {
     "en": "It is milk.",
     "ar": "",
     "audio": "s.09.1"
    },
    {
     "en": "Is it milk?",
     "ar": "",
     "audio": "s.09.2"
    },
    {
     "en": "Yes, it is milk.",
     "ar": "",
     "audio": "s.09.3"
    }
   ],
   "question": {
    "en": "Is it milk?",
    "ar": "",
    "audio": "s.09.2"
   },
   "answer": {
    "en": "Yes, it is milk.",
    "ar": "",
    "audio": "s.09.3"
   },
   "rhythm": [
    "repeat",
    "respond",
    "make_a_question"
   ]
  },
  {
   "id": "en-l10",
   "order": 10,
   "title_ar": "J: /dʒ/ مش /j/",
   "goal_ar": "ينطق /dʒ/ مش ياء",
   "phoneme": "/dʒ/",
   "phoneme_audio": "ph.dj",
   "sounds": [
    {
     "ipa": "/dʒ/",
     "keyword": "jam",
     "audio": "ph.dj"
    },
    {
     "ipa": "/j/",
     "keyword": "yellow",
     "audio": "ph.j"
    }
   ],
   "key_words": [
    {
     "word": "jam",
     "ar": "",
     "emoji": "🍓",
     "audio": "w.jam"
    },
    {
     "word": "juice",
     "ar": "",
     "emoji": "🧃",
     "audio": "w.juice"
    },
    {
     "word": "jelly",
     "ar": "",
     "emoji": "🍮",
     "audio": "w.jelly"
    },
    {
     "word": "jacket",
     "ar": "",
     "emoji": "🧥",
     "audio": "w.jacket"
    }
   ],
   "minimal_pairs": [
    {
     "a": "jam",
     "b": "yam",
     "a_ar": "",
     "b_ar": "",
     "audio_a": "w.jam",
     "audio_b": "w.yam",
     "contrast": "دال+جيم مقابل ياء"
    },
    {
     "a": "jeep",
     "b": "cheap",
     "a_ar": "",
     "b_ar": "",
     "audio_a": "w.jeep",
     "audio_b": "w.cheap",
     "contrast": "أول الكلمة"
    }
   ],
   "sentences": [
    {
     "en": "It is jam.",
     "ar": "",
     "audio": "s.10.1"
    },
    {
     "en": "Is it jam?",
     "ar": "",
     "audio": "s.10.2"
    },
    {
     "en": "Yes, it is jam.",
     "ar": "",
     "audio": "s.10.3"
    }
   ],
   "question": {
    "en": "Is it jam?",
    "ar": "",
    "audio": "s.10.2"
   },
   "answer": {
    "en": "Yes, it is jam.",
    "ar": "",
    "audio": "s.10.3"
   },
   "rhythm": [
    "repeat",
    "respond",
    "make_a_question"
   ]
  }
 ]
};
