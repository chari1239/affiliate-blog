// Interactive quizzes keyed by article slug. An article page renders the
// ReadingQuiz component when its slug has an entry here. The answers live
// only in this data (revealed by the reader's clicks), so the article body
// in Sanity stays answer-free and cannot spoil the quiz.
export const quizzes = {
  "can-you-read-these-5-japanese-words-vocabulary-set-2": {
    lead: true,
    title: "Now your turn — the extended Set 2 reading quiz",
    intro:
      "The reel had 5 words — the website version has 15! Words 1–5 are the ones from the reel; words 6–15 are 10 bonus words you can only find here, still using only the vowels and the K-row. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      {
        word: "かお",
        reading: "kao",
        meaning: "face",
        hook: "kao sounds a bit like “cow” — picture a cow's face looking right at you."
      },
      {
        word: "こえ",
        reading: "koe",
        meaning: "voice",
        hook: "koe — you hear a voice when someone calls out to you."
      },
      {
        word: "あき",
        reading: "aki",
        meaning: "autumn",
        hook: "aki — “ah!” at the autumn colours all around you."
      },
      {
        word: "いけ",
        reading: "ike",
        meaning: "pond",
        hook: "ike — peek into a quiet little pond."
      },
      {
        word: "あか",
        reading: "aka",
        meaning: "red",
        hook: "aka — picture “a car”, painted bright red."
      },
      {
        word: "あい",
        reading: "ai",
        meaning: "love",
        hook: "a-i — just two vowels in a row: “ah-ee”, said with a sigh."
      },
      {
        word: "ここ",
        reading: "koko",
        meaning: "here",
        hook: "ko-ko — the same sound twice: right here, koko."
      },
      {
        word: "あおい",
        reading: "aoi",
        meaning: "blue",
        hook: "a-o-i — three vowels in a row: the blue sky, read sound by sound."
      },
      {
        word: "えき",
        reading: "eki",
        meaning: "station",
        hook: "e-ki — one you already know from Vocabulary Set 1: the station."
      },
      {
        word: "かさ",
        reading: "kasa",
        meaning: "umbrella",
        hook: "ka-sa — another Set 1 friend: the umbrella you grab when the rain comes."
      },
      {
        word: "いえ",
        reading: "ie",
        meaning: "house",
        hook: "i-e — two vowels, one home: ie is your house."
      },
      {
        word: "うえ",
        reading: "ue",
        meaning: "up / above",
        hook: "u-e — look ue: up, above you."
      },
      {
        word: "いか",
        reading: "ika",
        meaning: "squid",
        hook: "i-ka — at the sushi counter, ika is the squid."
      },
      {
        word: "かい",
        reading: "kai",
        meaning: "shell",
        hook: "ka-i — a shell you pick up at the beach: kai."
      },
      {
        word: "くうき",
        reading: "kuuki",
        meaning: "air",
        hook: "ku-u-ki — the long “uu” is a deep breath of fresh air."
      }
    ],
    nextNote: "Next in this series: Vocabulary Set 3 — everyday work words."
  },
  "learn-the-s-row-hiragana-lesson-3": {
    title: "Now your turn — the S-row practice quiz",
    intro:
      "You just learned the S-row — now practice reading with it. These 16 words use only the vowels, the K-row and the S-row. Words 1–6 are this article's first S-row words; words 7–16 are bonus words you can only find here. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      {
        word: "あさ",
        reading: "asa",
        meaning: "morning",
        hook: "a-sa — the word that starts the day: asa, morning."
      },
      {
        word: "すし",
        reading: "sushi",
        meaning: "sushi",
        hook: "su-shi — the one you already know from every menu: sushi."
      },
      {
        word: "いす",
        reading: "isu",
        meaning: "chair",
        hook: "i-su — sit down and rest: isu is the chair under you."
      },
      {
        word: "さけ",
        reading: "sake",
        meaning: "sake (rice wine)",
        hook: "sa-ke — Japan's famous rice drink, said in two clear beats."
      },
      {
        word: "せき",
        reading: "seki",
        meaning: "seat",
        hook: "se-ki — your reserved seat on the train is your seki."
      },
      {
        word: "うし",
        reading: "ushi",
        meaning: "cow",
        hook: "u-shi — the cow says moo: ushi, in two gentle sounds."
      },
      {
        word: "しか",
        reading: "shika",
        meaning: "deer",
        hook: "shi-ka — the friendly deer of Nara are shika."
      },
      {
        word: "しお",
        reading: "shio",
        meaning: "salt",
        hook: "shi-o — a pinch of shio sprinkled on your food."
      },
      {
        word: "せかい",
        reading: "sekai",
        meaning: "the world",
        hook: "se-ka-i — three beats for the whole wide world: sekai."
      },
      {
        word: "あそこ",
        reading: "asoko",
        meaning: "over there",
        hook: "a-so-ko — point far away: asoko, over there, in three hops."
      },
      {
        word: "うそ",
        reading: "uso",
        meaning: "a lie",
        hook: "u-so — short and sharp: 'Uso!' is what you say at a lie."
      },
      {
        word: "すき",
        reading: "suki",
        meaning: "to like",
        hook: "su-ki — say suki for anything you like; it slides out like a quick ski run."
      },
      {
        word: "おかし",
        reading: "okashi",
        meaning: "sweets",
        hook: "o-ka-shi — okashi are sweets, and the word sounds as fun as the snacks."
      },
      {
        word: "かき",
        reading: "kaki",
        meaning: "persimmon",
        hook: "ka-ki — the orange autumn fruit, crisp as its two beats."
      },
      {
        word: "けさ",
        reading: "kesa",
        meaning: "this morning",
        hook: "ke-sa — kesa is this morning: the け from the K-row, fresh with さ."
      },
      {
        word: "すいか",
        reading: "suika",
        meaning: "watermelon",
        hook: "su-i-ka — slice it open: three beats of summer, suika."
      }
    ],
    nextNote: "Next in this series: Lesson 4 — the T-row (た ち つ て と)."
  },
  "full-test-15-words-vowels-k-s": {
    lead: true,
    title: "Now your turn — the full test",
    intro:
      "You know 15 hiragana now — the vowels, the K-row and the S-row. These 15 words mix all three rows, and every reading and hook is one you have seen in the Set 2 quiz or the S-row lesson. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      {
        word: "かお",
        reading: "kao",
        meaning: "face",
        hook: "kao sounds a bit like “cow” — picture a cow's face looking right at you."
      },
      {
        word: "あき",
        reading: "aki",
        meaning: "autumn",
        hook: "aki — “ah!” at the autumn colours all around you."
      },
      {
        word: "えき",
        reading: "eki",
        meaning: "station",
        hook: "e-ki — one you already know from Vocabulary Set 1: the station."
      },
      {
        word: "あおい",
        reading: "aoi",
        meaning: "blue",
        hook: "a-o-i — three vowels in a row: the blue sky, read sound by sound."
      },
      {
        word: "くうき",
        reading: "kuuki",
        meaning: "air",
        hook: "ku-u-ki — the long “uu” is a deep breath of fresh air."
      },
      {
        word: "すし",
        reading: "sushi",
        meaning: "sushi",
        hook: "su-shi — the one you already know from every menu: sushi."
      },
      {
        word: "さけ",
        reading: "sake",
        meaning: "sake (rice wine)",
        hook: "sa-ke — Japan's famous rice drink, said in two clear beats."
      },
      {
        word: "せき",
        reading: "seki",
        meaning: "seat",
        hook: "se-ki — your reserved seat on the train is your seki."
      },
      {
        word: "すいか",
        reading: "suika",
        meaning: "watermelon",
        hook: "su-i-ka — slice it open: three beats of summer, suika."
      },
      {
        word: "せかい",
        reading: "sekai",
        meaning: "the world",
        hook: "se-ka-i — three beats for the whole wide world: sekai."
      },
      {
        word: "あい",
        reading: "ai",
        meaning: "love",
        hook: "a-i — just two vowels in a row: “ah-ee”, said with a sigh."
      },
      {
        word: "かさ",
        reading: "kasa",
        meaning: "umbrella",
        hook: "ka-sa — another Set 1 friend: the umbrella you grab when the rain comes."
      },
      {
        word: "おかし",
        reading: "okashi",
        meaning: "sweets",
        hook: "o-ka-shi — okashi are sweets, and the word sounds as fun as the snacks."
      },
      {
        word: "かき",
        reading: "kaki",
        meaning: "persimmon",
        hook: "ka-ki — the orange autumn fruit, crisp as its two beats."
      },
      {
        word: "うし",
        reading: "ushi",
        meaning: "cow",
        hook: "u-shi — the cow says moo: ushi, in two gentle sounds."
      }
    ],
    nextNote: "Next in this series: Lesson 4 — the T-row (た ち つ て と)."
  },  "can-you-read-these-5-japanese-words-vocabulary-set-3": {
    lead: true,
    title: "Now your turn — the extended Set 3 reading quiz",
    intro:
      "The reel had 5 words — the website version has 15! Words 1–5 are the ones from the reel; words 6–15 are 10 bonus words you can only find here, still using only the vowels, the K-row and the S-row. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      {
        word: "あす",
        reading: "asu",
        meaning: "tomorrow",
        hook: "a-su — the sun comes up, a new day: asu is tomorrow."
      },
      {
        word: "きく",
        reading: "kiku",
        meaning: "to listen",
        hook: "ki-ku — keep your ears open: kiku means to listen."
      },
      {
        word: "くさ",
        reading: "kusa",
        meaning: "grass",
        hook: "ku-sa — cool green strands under your feet: kusa is grass."
      },
      {
        word: "いし",
        reading: "ishi",
        meaning: "stone",
        hook: "i-shi — solid as a rock: ishi is a stone."
      },
      {
        word: "さく",
        reading: "saku",
        meaning: "to bloom",
        hook: "sa-ku — like sakura in spring: saku means to bloom."
      },
      {
        word: "うすい",
        reading: "usui",
        meaning: "thin / light",
        hook: "u-su-i — spread thin, poured light: usui means thin or light."
      },
      {
        word: "あしか",
        reading: "ashika",
        meaning: "sea lion",
        hook: "a-shi-ka — the sea lion barks on the rocks: ashika."
      },
      {
        word: "しかく",
        reading: "shikaku",
        meaning: "square",
        hook: "shi-ka-ku — four straight sides: shikaku is a square."
      },
      {
        word: "あせ",
        reading: "ase",
        meaning: "sweat",
        hook: "a-se — wipe your brow after a run: ase is sweat."
      },
      {
        word: "かく",
        reading: "kaku",
        meaning: "to write",
        hook: "ka-ku — pen on paper, two quick strokes: kaku means to write."
      },
      {
        word: "あかい",
        reading: "akai",
        meaning: "red",
        hook: "a-ka-i — あか from Set 2 grows an い: akai, the red of a ripe apple."
      },
      {
        word: "あう",
        reading: "au",
        meaning: "to meet",
        hook: "a-u — two vowels walk towards each other: au means to meet."
      },
      {
        word: "こい",
        reading: "koi",
        meaning: "carp",
        hook: "ko-i — the orange fish circling the pond: koi, the carp."
      },
      {
        word: "あさい",
        reading: "asai",
        meaning: "shallow",
        hook: "a-sa-i — the water only reaches your ankles: asai, shallow."
      },
      {
        word: "いき",
        reading: "iki",
        meaning: "breath",
        hook: "i-ki — in and out, one quiet breath: iki."
      }
    ],
    nextNote: "Next in this series: Vocabulary Set 4 — 20 words from the 20 letters you know."
  },
  "learn-the-t-row-hiragana-lesson-4": {
    title: "Now your turn — the T-row practice quiz",
    intro:
      "You just learned the T-row — now practice reading with it. These 16 words use only the vowels, the K-row, the S-row and the T-row. Words 1–6 are this article's first T-row words; words 7–16 are bonus words you can only find here. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      {
        word: "たこ",
        reading: "tako",
        meaning: "octopus",
        hook: "ta-ko — eight arms waving: tako, the octopus."
      },
      {
        word: "とけい",
        reading: "tokei",
        meaning: "clock / watch",
        hook: "to-ke-i — tick-tock on the wall: tokei, the clock."
      },
      {
        word: "あした",
        reading: "ashita",
        meaning: "tomorrow",
        hook: "a-shi-ta — when today is done, ashita begins: tomorrow."
      },
      {
        word: "すてき",
        reading: "suteki",
        meaning: "lovely / wonderful",
        hook: "su-te-ki — say it when something delights you: suteki, lovely."
      },
      {
        word: "とき",
        reading: "toki",
        meaning: "time / when",
        hook: "to-ki — two beats for time itself: toki."
      },
      {
        word: "ちいさい",
        reading: "chiisai",
        meaning: "small",
        hook: "chi-i-sa-i — a long word for a tiny thing: chiisai, small."
      },
      {
        word: "てつ",
        reading: "tetsu",
        meaning: "iron",
        hook: "te-tsu — hard and heavy: tetsu, iron."
      },
      {
        word: "あつい",
        reading: "atsui",
        meaning: "hot",
        hook: "a-tsu-i — fan yourself on a summer day: atsui, hot."
      },
      {
        word: "おいしい",
        reading: "oishii",
        meaning: "delicious",
        hook: "o-i-shi-i — the word every meal hopes to hear: oishii, delicious."
      },
      {
        word: "たかい",
        reading: "takai",
        meaning: "tall / expensive",
        hook: "ta-ka-i — reach up high: takai, tall — prices can be takai too, up high."
      },
      {
        word: "さとう",
        reading: "satou",
        meaning: "sugar",
        hook: "sa-to-u — sweet white crystals: satou, sugar."
      },
      {
        word: "つくえ",
        reading: "tsukue",
        meaning: "desk",
        hook: "tsu-ku-e — books and pencils on top: tsukue, the desk."
      },
      {
        word: "こと",
        reading: "koto",
        meaning: "thing",
        hook: "ko-to — a small word for any thing at all: koto."
      },
      {
        word: "おおきい",
        reading: "ookii",
        meaning: "big",
        hook: "o-o-ki-i — stretch the word out long, because it's big: ookii."
      },
      {
        word: "そと",
        reading: "soto",
        meaning: "outside",
        hook: "so-to — step out the door: soto, outside."
      },
      {
        word: "うた",
        reading: "uta",
        meaning: "song",
        hook: "u-ta — two notes and you're singing: uta, a song."
      }
    ],
    nextNote: "Next in this series: Lesson 5 — the N-row (な に ぬ ね の)."
  },
  "can-you-read-these-5-japanese-words-vocabulary-set-4": {
    lead: true,
    title: "Now your turn — the extended Set 4 reading quiz",
    intro:
      "The reel had 5 words — the website version has 20! Words 1–5 are the ones from the reel; words 6–20 are 15 bonus words you can only find here, still using only the vowels, the K-row, the S-row and the T-row — the 20 letters you know. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      {
        word: "あさ",
        reading: "asa",
        meaning: "morning",
        hook: "a-sa — the word that starts the day: asa, morning."
      },
      {
        word: "つき",
        reading: "tsuki",
        meaning: "moon",
        hook: "tsu-ki — the crescent that lights the night: tsuki is the moon."
      },
      {
        word: "すき",
        reading: "suki",
        meaning: "to like",
        hook: "su-ki — say suki for anything you like; it slides out like a quick ski run."
      },
      {
        word: "いす",
        reading: "isu",
        meaning: "chair",
        hook: "i-su — sit down and rest: isu is the chair under you."
      },
      {
        word: "くち",
        reading: "kuchi",
        meaning: "mouth",
        hook: "ku-chi — lips apart, words come out: kuchi is the mouth."
      },
      {
        word: "あし",
        reading: "ashi",
        meaning: "foot / leg",
        hook: "a-shi — one step at a time: ashi is your foot, your leg."
      },
      {
        word: "くつ",
        reading: "kutsu",
        meaning: "shoes",
        hook: "ku-tsu — one for each foot before you head out: kutsu, shoes."
      },
      {
        word: "さか",
        reading: "saka",
        meaning: "hill",
        hook: "sa-ka — up you climb, step by step: saka is a hill."
      },
      {
        word: "いと",
        reading: "ito",
        meaning: "thread",
        hook: "i-to — a single thread through the needle: ito."
      },
      {
        word: "おと",
        reading: "oto",
        meaning: "sound",
        hook: "o-to — two round sounds you can hear: oto is sound."
      },
      {
        word: "あと",
        reading: "ato",
        meaning: "after / later",
        hook: "a-to — what comes next: ato means after, later."
      },
      {
        word: "とし",
        reading: "toshi",
        meaning: "year",
        hook: "to-shi — one full trip around the sun: toshi is a year."
      },
      {
        word: "たつ",
        reading: "tatsu",
        meaning: "to stand",
        hook: "ta-tsu — feet planted, up you rise: tatsu means to stand."
      },
      {
        word: "すこし",
        reading: "sukoshi",
        meaning: "a little",
        hook: "su-ko-shi — just a pinch, not much: sukoshi, a little."
      },
      {
        word: "あたたかい",
        reading: "atatakai",
        meaning: "warm",
        hook: "a-ta-ta-ka-i — five warm beats, like a cosy blanket: atatakai, warm."
      },
      {
        word: "しお",
        reading: "shio",
        meaning: "salt",
        hook: "shi-o — a pinch of shio sprinkled on your food."
      },
      {
        word: "かた",
        reading: "kata",
        meaning: "shoulder",
        hook: "ka-ta — the part that carries your bag strap: kata, the shoulder."
      },
      {
        word: "つち",
        reading: "tsuchi",
        meaning: "soil",
        hook: "tsu-chi — the ground you plant seeds in: tsuchi is soil."
      },
      {
        word: "そこ",
        reading: "soko",
        meaning: "there",
        hook: "so-ko — point just over there, not far: soko, there."
      },
      {
        word: "たこ",
        reading: "tako",
        meaning: "octopus",
        hook: "ta-ko — eight wiggly arms in the sea: tako is the octopus."
      }
    ],
    nextNote: "Next in this series: Lesson 5 — the N-row (な に ぬ ね の)."
  },
  "learn-the-n-row-hiragana-lesson-5": {
    title: "Now your turn — the N-row practice quiz",
    intro:
      "You just learned the N-row — now practice reading with it. These 15 words use only the vowels, the K-row, the S-row, the T-row and the N-row. Words 1–5 are this article's first N-row words; words 6–15 are bonus words you can only find here. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      {
        word: "なに",
        reading: "nani",
        meaning: "what",
        hook: "na-ni — the word that asks the question: nani, what."
      },
      {
        word: "いぬ",
        reading: "inu",
        meaning: "dog",
        hook: "i-nu — man's best friend: inu, the dog."
      },
      {
        word: "ねこ",
        reading: "neko",
        meaning: "cat",
        hook: "ne-ko — it purrs and naps all day: neko, the cat."
      },
      {
        word: "にく",
        reading: "niku",
        meaning: "meat",
        hook: "ni-ku — what's sizzling on the grill: niku, meat."
      },
      {
        word: "なつ",
        reading: "natsu",
        meaning: "summer",
        hook: "na-tsu — the hottest season: natsu, summer."
      },
      {
        word: "あね",
        reading: "ane",
        meaning: "older sister",
        hook: "a-ne — she walked this road before you: ane, older sister."
      },
      {
        word: "あに",
        reading: "ani",
        meaning: "older brother",
        hook: "a-ni — the pair to ane: ani, older brother."
      },
      {
        word: "きのこ",
        reading: "kinoko",
        meaning: "mushroom",
        hook: "ki-no-ko — it pops up after rain: kinoko, the mushroom."
      },
      {
        word: "さかな",
        reading: "sakana",
        meaning: "fish",
        hook: "sa-ka-na — it swims past: sakana, the fish."
      },
      {
        word: "おかね",
        reading: "okane",
        meaning: "money",
        hook: "o-ka-ne — coins in your wallet: okane, money."
      },
      {
        word: "なか",
        reading: "naka",
        meaning: "inside / middle",
        hook: "na-ka — right in the centre: naka, inside."
      },
      {
        word: "たぬき",
        reading: "tanuki",
        meaning: "raccoon dog",
        hook: "ta-nu-ki — say the nu clearly, not no: tanuki, the raccoon dog."
      },
      {
        word: "きつね",
        reading: "kitsune",
        meaning: "fox",
        hook: "ki-tsu-ne — the clever trickster: kitsune, the fox."
      },
      {
        word: "なす",
        reading: "nasu",
        meaning: "eggplant",
        hook: "na-su — glossy and purple: nasu, the eggplant."
      },
      {
        word: "かに",
        reading: "kani",
        meaning: "crab",
        hook: "ka-ni — it walks sideways: kani, the crab."
      }
    ],
    nextNote: "Next in this series: Lesson 6 — the H-row (は ひ ふ へ ほ)."
  },
  "can-you-read-these-5-japanese-words-vocabulary-set-5": {
    lead: true,
    title: "Now your turn — the extended Set 5 reading quiz",
    intro:
      "The reel had 5 words — the website version has 15! Words 1–5 are the ones from the reel; words 6–15 are 10 bonus words you can only find here, still using only the vowels, the K-row, the S-row, the T-row and the N-row — the 25 letters you know. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      {
        word: "きのう",
        reading: "kinou",
        meaning: "yesterday",
        hook: "yesterday is behind you; あす (tomorrow) is ahead."
      },
      {
        word: "きせつ",
        reading: "kisetsu",
        meaning: "season",
        hook: "あき (autumn) is one of the four きせつ."
      },
      {
        word: "すな",
        reading: "suna",
        meaning: "sand",
        hook: "say it soft, like sand slipping through your fingers — su-na."
      },
      {
        word: "かたな",
        reading: "katana",
        meaning: "sword",
        hook: "the samurai's sword — the word every Japan film teaches you."
      },
      {
        word: "おに",
        reading: "oni",
        meaning: "demon / ogre",
        hook: "the horned demon from Japanese stories and Setsubun."
      },
      {
        word: "うた",
        reading: "uta",
        meaning: "song",
        hook: "u-ta — two notes and you're singing: uta, a song."
      },
      {
        word: "いく",
        reading: "iku",
        meaning: "to go",
        hook: "i-ku — off you go, on your way: iku means to go."
      },
      {
        word: "たのしい",
        reading: "tanoshii",
        meaning: "fun / enjoyable",
        hook: "ta-no-shi-i — the word bounces like a good day out: tanoshii, fun."
      },
      {
        word: "おいしい",
        reading: "oishii",
        meaning: "delicious",
        hook: "o-i-shi-i — say it with a happy first bite: oishii, delicious."
      },
      {
        word: "おおきい",
        reading: "ookii",
        meaning: "big",
        hook: "o-o-ki-i — stretched long, like the thing itself: ookii, big."
      },
      {
        word: "あつい",
        reading: "atsui",
        meaning: "hot",
        hook: "a-tsu-i — careful, don't touch yet: atsui, hot."
      },
      {
        word: "かう",
        reading: "kau",
        meaning: "to buy",
        hook: "ka-u — at the shop counter, money out: kau, to buy."
      },
      {
        word: "あく",
        reading: "aku",
        meaning: "to open",
        hook: "a-ku — the door swings wide: aku, to open."
      },
      {
        word: "つく",
        reading: "tsuku",
        meaning: "to arrive",
        hook: "tsu-ku — you made it, you're here: tsuku, to arrive."
      },
      {
        word: "かえす",
        reading: "kaesu",
        meaning: "to return (something)",
        hook: "ka-e-su — hand it back where it belongs: kaesu, to return something."
      }
    ],
    nextNote: "Next in this series: Lesson 6 — the H-row (は ひ ふ へ ほ)."
  },
  "learn-the-h-row-hiragana-lesson-6": {
    title: "Now your turn — the H-row practice quiz",
    intro:
      "You just learned the H-row — now practice reading with it. These 15 words use only the vowels, the K-row, the S-row, the T-row, the N-row and the H-row. Words 1–5 are this article's first H-row words; words 6–15 are bonus words you can only find here. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      {
        word: "はな",
        reading: "hana",
        meaning: "flower",
        hook: "ha-na — it blooms in spring: hana, the flower."
      },
      {
        word: "ほし",
        reading: "hoshi",
        meaning: "star",
        hook: "ho-shi — it twinkles at night: hoshi, the star."
      },
      {
        word: "ふね",
        reading: "fune",
        meaning: "boat",
        hook: "fu-ne — it floats on the water: fune, the boat."
      },
      {
        word: "はし",
        reading: "hashi",
        meaning: "chopsticks",
        hook: "ha-shi — you pick up your rice with them: hashi, chopsticks."
      },
      {
        word: "はこ",
        reading: "hako",
        meaning: "box",
        hook: "ha-ko — presents hide inside it: hako, the box."
      },
      {
        word: "はは",
        reading: "haha",
        meaning: "mother",
        hook: "ha-ha — said with a smile: haha, mother."
      },
      {
        word: "ひふ",
        reading: "hifu",
        meaning: "skin",
        hook: "hi-fu — it covers all of you: hifu, skin."
      },
      {
        word: "ふたつ",
        reading: "futatsu",
        meaning: "two (things)",
        hook: "fu-ta-tsu — one, then this: futatsu, two things."
      },
      {
        word: "ふく",
        reading: "fuku",
        meaning: "clothes",
        hook: "fu-ku — you wear them every day: fuku, clothes."
      },
      {
        word: "はなし",
        reading: "hanashi",
        meaning: "talk / story",
        hook: "ha-na-shi — gather round and listen: hanashi, a talk or story."
      },
      {
        word: "はたけ",
        reading: "hatake",
        meaning: "field",
        hook: "ha-ta-ke — vegetables grow here: hatake, the field."
      },
      {
        word: "ほしい",
        reading: "hoshii",
        meaning: "to want (something)",
        hook: "ho-shi-i — the feeling before you buy it: hoshii, wanted."
      },
      {
        word: "ふとい",
        reading: "futoi",
        meaning: "thick",
        hook: "fu-to-i — a fat, round trunk: futoi, thick."
      },
      {
        word: "ほそい",
        reading: "hosoi",
        meaning: "thin / slim",
        hook: "ho-so-i — the pair to futoi, thin as a thread: hosoi, thin."
      },
      {
        word: "ひくい",
        reading: "hikui",
        meaning: "low",
        hook: "hi-ku-i — duck down low: hikui, low."
      }
    ],
    nextNote: "Next in this series: Vocabulary Set 6 — 15 words from the 30 letters you know."
  },
  "can-you-read-these-5-japanese-words-vocabulary-set-6": {
    lead: true,
    title: "Now your turn — the extended Set 6 reading quiz",
    intro:
      "The reel had 5 words — the website version has 15! Words 1–5 are the ones from the reel; words 6–15 are 10 bonus words you can only find here, still using only the vowels, the K-row, the S-row, the T-row, the N-row and the H-row — the 30 letters you know. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      {
        word: "はと",
        reading: "hato",
        meaning: "pigeon / dove",
        hook: "Walk through any Tokyo park and they'll walk right up to you."
      },
      {
        word: "ひな",
        reading: "hina",
        meaning: "chick / baby bird",
        hook: "Small and fluffy now — one day it grows up into a pigeon."
      },
      {
        word: "たけ",
        reading: "take",
        meaning: "bamboo",
        hook: "It grows fast and stands tall and straight."
      },
      {
        word: "くつした",
        reading: "kutsushita",
        meaning: "socks",
        hook: "You wear them every day, under your shoes."
      },
      {
        word: "せなか",
        reading: "senaka",
        meaning: "back",
        hook: "The part of you behind you — your back carries your bag all day."
      },
      {
        word: "はち",
        reading: "hachi",
        meaning: "bee",
        hook: "Small, busy, and it makes honey — don't get too close!"
      },
      {
        word: "たね",
        reading: "tane",
        meaning: "seed",
        hook: "Tiny now, a whole plant later."
      },
      {
        word: "なし",
        reading: "nashi",
        meaning: "pear",
        hook: "A sweet, juicy fruit."
      },
      {
        word: "こし",
        reading: "koshi",
        meaning: "lower back / waist",
        hook: "Between your back and your legs — it pairs with せなか, your back."
      },
      {
        word: "ちち",
        reading: "chichi",
        meaning: "father",
        hook: "Lesson 6 taught you はは, mother. Here's the other half."
      },
      {
        word: "そふ",
        reading: "sofu",
        meaning: "grandfather",
        hook: "Your father's father."
      },
      {
        word: "はなす",
        reading: "hanasu",
        meaning: "to speak",
        hook: "Lesson 6 gave you はなし, a talk or story. はなす is the verb: to speak."
      },
      {
        word: "つかう",
        reading: "tsukau",
        meaning: "to use",
        hook: "You つかう your phone every day."
      },
      {
        word: "おそい",
        reading: "osoi",
        meaning: "slow / late",
        hook: "The turtle's word — slow. And late, when you're running for the train."
      },
      {
        word: "ちかい",
        reading: "chikai",
        meaning: "near",
        hook: "Close by — the station is ちかい."
      }
    ],
    nextNote: "Next in this series: Lesson 7 — the M-row (ま み む め も)."
  },
  "learn-the-m-row-hiragana-lesson-7": {
    title: "Now your turn — the M-row practice quiz",
    intro:
      "You just learned the M-row — now practice reading with it. These 15 words use only the vowels, the K-row, the S-row, the T-row, the N-row, the H-row and the M-row. Words 1–5 are this article's first M-row words; words 6–15 are bonus words you can only find here. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      {
        word: "まち",
        reading: "machi",
        meaning: "town",
        hook: "ma-chi — streets and shops together: machi, the town."
      },
      {
        word: "みち",
        reading: "michi",
        meaning: "road",
        hook: "mi-chi — the way you walk every day: michi, the road."
      },
      {
        word: "むし",
        reading: "mushi",
        meaning: "insect",
        hook: "mu-shi — it buzzes past your ear: mushi, an insect."
      },
      {
        word: "め",
        reading: "me",
        meaning: "eye",
        hook: "Just one letter — and it IS the word for eye: me."
      },
      {
        word: "もも",
        reading: "momo",
        meaning: "peach",
        hook: "mo-mo — round and sweet, twice the mo: momo, the peach."
      },
      {
        word: "かみ",
        reading: "kami",
        meaning: "paper",
        hook: "ka-mi — it crinkles in your hand: kami, paper."
      },
      {
        word: "みみ",
        reading: "mimi",
        meaning: "ear",
        hook: "mi-mi — two of them, one on each side: mimi, the ear."
      },
      {
        word: "くも",
        reading: "kumo",
        meaning: "cloud",
        hook: "ku-mo — it drifts across the sky: kumo, the cloud."
      },
      {
        word: "まめ",
        reading: "mame",
        meaning: "beans",
        hook: "ma-me — small and round, in your soup: mame, beans."
      },
      {
        word: "むね",
        reading: "mune",
        meaning: "chest",
        hook: "mu-ne — where your heart beats: mune, the chest."
      },
      {
        word: "みせ",
        reading: "mise",
        meaning: "shop",
        hook: "mi-se — the door is always open: mise, the shop."
      },
      {
        word: "まつ",
        reading: "matsu",
        meaning: "pine tree",
        hook: "ma-tsu — it stays green all winter: matsu, the pine tree."
      },
      {
        word: "ひも",
        reading: "himo",
        meaning: "string / cord",
        hook: "hi-mo — it ties things together: himo, string."
      },
      {
        word: "うみ",
        reading: "umi",
        meaning: "sea",
        hook: "u-mi — big blue water all around Japan: umi, the sea."
      },
      {
        word: "さめ",
        reading: "same",
        meaning: "shark",
        hook: "sa-me — it swims in that sea: same, the shark."
      }
    ]
  },
  "can-you-read-these-5-japanese-words-vocabulary-set-7": {
    lead: true,
    title: "Now your turn — the extended Set 7 reading quiz",
    intro:
      "The reel had 5 words — the website version has 15! Words 1–5 are the ones from the reel; words 6–15 are 10 bonus words you can only find here, still using only the vowels, the K-row, the S-row, the T-row, the N-row, the H-row and the M-row — the 35 letters you know. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      {
        word: "くま",
        reading: "kuma",
        meaning: "bear",
        hook: "ku-ma — big and brown in the forest: kuma, the bear."
      },
      {
        word: "きもの",
        reading: "kimono",
        meaning: "kimono",
        hook: "ki-mo-no — the beautiful robe for festivals: kimono."
      },
      {
        word: "せみ",
        reading: "semi",
        meaning: "cicada",
        hook: "se-mi — the loud summer singer in the trees: semi, the cicada."
      },
      {
        word: "あさひ",
        reading: "asahi",
        meaning: "morning sun",
        hook: "a-sa-hi — the sun coming up in the morning: asahi."
      },
      {
        word: "うま",
        reading: "uma",
        meaning: "horse",
        hook: "u-ma — it gallops across the field: uma, the horse."
      },
      {
        word: "むかし",
        reading: "mukashi",
        meaning: "long ago",
        hook: "mu-ka-shi — a long, long time ago: mukashi."
      },
      {
        word: "おもい",
        reading: "omoi",
        meaning: "heavy",
        hook: "o-mo-i — hard to lift with one hand: omoi, heavy."
      },
      {
        word: "なまえ",
        reading: "namae",
        meaning: "name",
        hook: "na-ma-e — what people call you: namae, your name."
      },
      {
        word: "まいにち",
        reading: "mainichi",
        meaning: "every day",
        hook: "ma-i-ni-chi — again and again, each day: mainichi, every day."
      },
      {
        word: "たま",
        reading: "tama",
        meaning: "ball",
        hook: "ta-ma — round, and it bounces: tama, a ball."
      },
      {
        word: "もち",
        reading: "mochi",
        meaning: "rice cake",
        hook: "mo-chi — soft, sticky and sweet: mochi, the rice cake."
      },
      {
        word: "かめ",
        reading: "kame",
        meaning: "turtle",
        hook: "ka-me — slow and steady, with a shell: kame, the turtle."
      },
      {
        word: "さむい",
        reading: "samui",
        meaning: "cold",
        hook: "sa-mu-i — wrap up warm, it's cold: samui."
      },
      {
        word: "いもうと",
        reading: "imouto",
        meaning: "younger sister",
        hook: "i-mo-u-to — the little sister in the family: imouto."
      },
      {
        word: "あまい",
        reading: "amai",
        meaning: "sweet",
        hook: "a-ma-i — sweet like candy: amai."
      }
    ],
    nextNote: "Next in this series: Lesson 8 — the Y-row (や ゆ よ)."
  },
  "learn-the-y-row-hiragana-lesson-8": {
    title: "Now your turn — the Y-row practice quiz",
    intro:
      "You just learned the Y-row — now practice reading with it. These 15 words use only the vowels, the K-row, the S-row, the T-row, the N-row, the H-row, the M-row and the Y-row. Words 1–5 are this article's first Y-row words; words 6–15 are bonus words you can only find here. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      {
        word: "やま",
        reading: "yama",
        meaning: "mountain",
        hook: "ya-ma — it climbs into the sky: yama, the mountain."
      },
      {
        word: "ゆき",
        reading: "yuki",
        meaning: "snow",
        hook: "yu-ki — white flakes falling softly: yuki, snow."
      },
      {
        word: "よこ",
        reading: "yoko",
        meaning: "side, beside",
        hook: "yo-ko — right next to you: yoko, the side."
      },
      {
        word: "やすい",
        reading: "yasui",
        meaning: "cheap",
        hook: "ya-su-i — kind to your pocket: yasui, cheap."
      },
      {
        word: "ゆめ",
        reading: "yume",
        meaning: "dream",
        hook: "yu-me — the stories you see asleep: yume, a dream."
      },
      {
        word: "ゆうき",
        reading: "yuuki",
        meaning: "courage",
        hook: "yuu-ki — a brave heart, standing tall: yuuki, courage."
      },
      {
        word: "よやく",
        reading: "yoyaku",
        meaning: "reservation",
        hook: "yo-ya-ku — your seat, saved in advance: yoyaku, a reservation."
      },
      {
        word: "あやしい",
        reading: "ayashii",
        meaning: "suspicious",
        hook: "a-ya-shii — hmm, that looks fishy: ayashii, suspicious."
      },
      {
        word: "もやし",
        reading: "moyashi",
        meaning: "bean sprouts",
        hook: "mo-ya-shi — thin white shoots in your stir-fry: moyashi, bean sprouts."
      },
      {
        word: "ゆかた",
        reading: "yukata",
        meaning: "summer kimono",
        hook: "yu-ka-ta — the light kimono for summer festivals: yukata."
      },
      {
        word: "よい",
        reading: "yoi",
        meaning: "good",
        hook: "yo-i — short, sweet and positive: yoi, good."
      },
      {
        word: "やさい",
        reading: "yasai",
        meaning: "vegetables",
        hook: "ya-sa-i — greens from the garden: yasai, vegetables."
      },
      {
        word: "あゆ",
        reading: "ayu",
        meaning: "sweetfish",
        hook: "a-yu — the river fish of early summer: ayu, sweetfish."
      },
      {
        word: "はやい",
        reading: "hayai",
        meaning: "fast; early",
        hook: "ha-ya-i — quick, quick — or bright and early: hayai."
      },
      {
        word: "やさしい",
        reading: "yasashii",
        meaning: "kind; easy",
        hook: "ya-sa-shii — a gentle heart (and gentle homework): yasashii, kind."
      }
    ]
  },
  "can-you-read-these-5-japanese-words-vocabulary-set-8": {
    lead: true,
    title: "Now your turn — the extended Set 8 reading quiz",
    intro:
      "The reel had 5 words — the website version has 15! Words 1–5 are the ones from the reel; words 6–15 are 10 bonus words you can only find here, still using only the vowels, the K-row, the S-row, the T-row, the N-row, the H-row, the M-row and the Y-row — the 38 letters you know. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "ゆうひ", reading: "yuuhi", meaning: "evening sun",
        hook: "yuu-hi — the sun, clocking out in orange: yuuhi, the evening sun." },
      { word: "たいよう", reading: "taiyou", meaning: "the sun",
        hook: "ta-i-you — the boss of the sky: taiyou, the sun." },
      { word: "えいゆう", reading: "eiyuu", meaning: "hero",
        hook: "ei-yuu — cape on, heart brave: eiyuu, a hero." },
      { word: "ゆうめい", reading: "yuumei", meaning: "famous",
        hook: "yuu-mei — everybody knows this name: yuumei, famous." },
      { word: "せいゆう", reading: "seiyuu", meaning: "voice actor",
        hook: "sei-yuu — the voice behind the cartoon: seiyuu, a voice actor." },
      { word: "よてい", reading: "yotei", meaning: "plan, schedule",
        hook: "yo-te-i — what's written in your diary: yotei, a plan." },
      { word: "あやめ", reading: "ayame", meaning: "iris (flower)",
        hook: "a-ya-me — the tall purple flower of early summer: ayame, an iris." },
      { word: "もよう", reading: "moyou", meaning: "pattern",
        hook: "mo-you — the shapes printed on cloth: moyou, a pattern." },
      { word: "ゆうやけ", reading: "yuuyake", meaning: "sunset glow",
        hook: "yuu-ya-ke — the whole sky blushing at day's end: yuuyake, the sunset glow." },
      { word: "ゆたか", reading: "yutaka", meaning: "rich, abundant",
        hook: "yu-ta-ka — a full table and a full heart: yutaka, abundant." },
      { word: "せいかい", reading: "seikai", meaning: "correct answer",
        hook: "sei-kai — ding! That's the one: seikai, the correct answer." },
      { word: "いや", reading: "iya", meaning: "no way! (don't want to)",
        hook: "i-ya — hands up, no thank you: iya, 'no way!'" },
      { word: "こや", reading: "koya", meaning: "hut, shed",
        hook: "ko-ya — the tiny house in the field: koya, a hut." },
      { word: "さゆう", reading: "sayuu", meaning: "left and right",
        hook: "sa-yuu — this way and that way: sayuu, left and right." },
      { word: "ゆかい", reading: "yukai", meaning: "pleasant, merry",
        hook: "yu-ka-i — smiling all the way home: yukai, pleasant." }
    ]
  },
  "learn-the-r-row-hiragana-lesson-9": {
    title: "Now your turn — the R-row practice quiz",
    intro:
      "You just learned the R-row — now practice reading with it. These 15 words use only the vowels, the K-row, the S-row, the T-row, the N-row, the H-row, the M-row, the Y-row and the R-row. Words 1–5 are this article's first R-row words; words 6–15 are bonus words you can only find here. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      {
        word: "りす",
        reading: "risu",
        meaning: "squirrel",
        hook: "ri-su — quick paws, busy tail: risu, a squirrel."
      },
      {
        word: "らく",
        reading: "raku",
        meaning: "easy, comfortable",
        hook: "ra-ku — lean back and relax: raku, easy."
      },
      {
        word: "るす",
        reading: "rusu",
        meaning: "nobody home (absence)",
        hook: "ru-su — knock knock… nobody answers: rusu, everyone's out."
      },
      {
        word: "れきし",
        reading: "rekishi",
        meaning: "history",
        hook: "re-ki-shi — the story of long ago: rekishi, history."
      },
      {
        word: "ろうそく",
        reading: "rousoku",
        meaning: "candle",
        hook: "rou-so-ku — a tiny flame in the dark: rousoku, a candle."
      },
      {
        word: "くるま",
        reading: "kuruma",
        meaning: "car",
        hook: "ku-ru-ma — four wheels and a horn: kuruma, a car."
      },
      {
        word: "さる",
        reading: "saru",
        meaning: "monkey",
        hook: "sa-ru — swinging through the trees: saru, a monkey."
      },
      {
        word: "はる",
        reading: "haru",
        meaning: "spring",
        hook: "ha-ru — flowers open, coats come off: haru, spring."
      },
      {
        word: "りかい",
        reading: "rikai",
        meaning: "understanding",
        hook: "ri-ka-i — the light bulb moment: rikai, understanding."
      },
      {
        word: "まる",
        reading: "maru",
        meaning: "circle",
        hook: "ma-ru — round and round, no corners: maru, a circle."
      },
      {
        word: "ひる",
        reading: "hiru",
        meaning: "daytime, noon",
        hook: "hi-ru — the sun at the top of the sky: hiru, daytime."
      },
      {
        word: "よる",
        reading: "yoru",
        meaning: "night",
        hook: "yo-ru — stars out, town asleep: yoru, night."
      },
      {
        word: "これ",
        reading: "kore",
        meaning: "this one",
        hook: "ko-re — the one right here in my hand: kore, this one."
      },
      {
        word: "かるい",
        reading: "karui",
        meaning: "light (not heavy)",
        hook: "ka-ru-i — lifts with one finger: karui, light."
      },
      {
        word: "それ",
        reading: "sore",
        meaning: "that one",
        hook: "so-re — the one over by you: sore, that one."
      }
    ]
  },
  "can-you-read-these-5-japanese-words-vocabulary-set-9": {
    lead: true,
    title: "Now your turn — the extended Set 9 reading quiz",
    intro:
      "The reel had 5 words — the website version has 15! Words 1–5 are the ones from the reel; words 6–15 are 10 bonus words you can only find here, still using only the vowels, the K-row, the S-row, the T-row, the N-row, the H-row, the M-row, the Y-row and the R-row — the 43 letters you know. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "つる", reading: "tsuru", meaning: "crane (bird)",
        hook: "tsu-ru — long neck, white wings: tsuru, a crane." },
      { word: "しろい", reading: "shiroi", meaning: "white",
        hook: "shi-ro-i — fresh snow colour: shiroi, white." },
      { word: "さくら", reading: "sakura", meaning: "cherry blossom",
        hook: "sa-ku-ra — pink petals in the spring wind: sakura, cherry blossom." },
      { word: "あられ", reading: "arare", meaning: "hail",
        hook: "a-ra-re — ice balls dancing on the roof: arare, hail." },
      { word: "こおり", reading: "koori", meaning: "ice",
        hook: "ko-o-ri — winter's glass: koori, ice." },
      { word: "きいろ", reading: "kiiro", meaning: "yellow",
        hook: "ki-i-ro — banana-bright, lemon-bright: kiiro, yellow." },
      { word: "くろい", reading: "kuroi", meaning: "black",
        hook: "ku-ro-i — the colour of midnight: kuroi, black." },
      { word: "はしる", reading: "hashiru", meaning: "to run",
        hook: "ha-shi-ru — fast feet, pumping arms: hashiru, to run." },
      { word: "さめる", reading: "sameru", meaning: "to wake up",
        hook: "sa-me-ru — eyes open, blanket off: sameru, to wake up." },
      { word: "りゆう", reading: "riyuu", meaning: "reason",
        hook: "ri-yuu — the 'because' behind it all: riyuu, a reason." },
      { word: "そら", reading: "sora", meaning: "sky",
        hook: "so-ra — the big blue roof over everything: sora, the sky." },
      { word: "ほたる", reading: "hotaru", meaning: "firefly",
        hook: "ho-ta-ru — tiny green lights by the river: hotaru, a firefly." },
      { word: "きり", reading: "kiri", meaning: "fog, mist",
        hook: "ki-ri — the world gone soft and grey: kiri, fog." },
      { word: "あり", reading: "ari", meaning: "ant",
        hook: "a-ri — small, strong and always marching: ari, an ant." },
      { word: "ゆれる", reading: "yureru", meaning: "to shake, sway",
        hook: "yu-re-ru — the train rocks, the lamp swings: yureru, to sway." }
    ]
  },
  "learn-the-w-row-hiragana-lesson-10": {
    title: "Now your turn — the W-row and ん practice quiz",
    intro:
      "You just learned the last letters — now practice reading with them. These 15 words use only the 46 basic hiragana — every letter you know. Words 1–5 are this article's first わ and ん words; words 6–15 are bonus words you can only find here. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "わに", reading: "wani", meaning: "crocodile",
        hook: "wa-ni — big jaws, quiet water: wani, a crocodile." },
      { word: "ほん", reading: "hon", meaning: "book",
        hook: "ho-n — pages and pages to read: hon, a book." },
      { word: "さん", reading: "san", meaning: "three",
        hook: "sa-n — one, two, three: san, three. (It's also the polite name-ending!)" },
      { word: "にほん", reading: "nihon", meaning: "Japan",
        hook: "ni-ho-n — the country we're learning about: nihon, Japan!" },
      { word: "わかい", reading: "wakai", meaning: "young",
        hook: "wa-ka-i — full of bounce and energy: wakai, young." },
      { word: "せんせい", reading: "sensei", meaning: "teacher",
        hook: "se-n-se-i — the one who teaches you: sensei, teacher. (Hari's favourite word this week.)" },
      { word: "てんき", reading: "tenki", meaning: "weather",
        hook: "te-n-ki — sun, rain or snow today? tenki, the weather." },
      { word: "あんない", reading: "annai", meaning: "guidance, information",
        hook: "a-n-na-i — the desk that shows you the way: annai, information." },
      { word: "しんかんせん", reading: "shinkansen", meaning: "bullet train",
        hook: "shi-n-ka-n-se-n — the fastest word you know: shinkansen, the bullet train!" },
      { word: "かわ", reading: "kawa", meaning: "river",
        hook: "ka-wa — water winding to the sea: kawa, a river." },
      { word: "わすれる", reading: "wasureru", meaning: "to forget",
        hook: "wa-su-re-ru — oops… where did it go? wasureru, to forget." },
      { word: "わらう", reading: "warau", meaning: "to laugh, smile",
        hook: "wa-ra-u — ha ha ha: warau, to laugh." },
      { word: "こんや", reading: "konya", meaning: "tonight",
        hook: "ko-n-ya — this very night: konya, tonight." },
      { word: "わたし", reading: "watashi", meaning: "I, me",
        hook: "wa-ta-shi — the most useful word of all: watashi, 'I'." },
      { word: "けんか", reading: "kenka", meaning: "a quarrel, fight",
        hook: "ke-n-ka — cross words and crossed arms: kenka, a quarrel." }
    ]
  },
  "can-you-read-these-5-japanese-words-vocabulary-set-10": {
    lead: true,
    title: "Now your turn — the extended Set 10 reading quiz",
    intro:
      "The reel had 5 words — the website version has 15! Words 1–5 are the ones from the reel; words 6–15 are 10 bonus words you can only find here, still using only the 46 basic hiragana — every letter you know. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "わん", reading: "wan", meaning: "woof! (a dog's bark)",
        hook: "wa-n — the dog speaks: wan, woof!" },
      { word: "あんしん", reading: "anshin", meaning: "relief, peace of mind",
        hook: "a-n-shi-n — phew, all is well: anshin, relief." },
      { word: "せんたく", reading: "sentaku", meaning: "laundry",
        hook: "se-n-ta-ku — spin, socks, spin: sentaku, the laundry." },
      { word: "さんかく", reading: "sankaku", meaning: "triangle",
        hook: "sa-n-ka-ku — three corners, count them: sankaku, a triangle." },
      { word: "れんらく", reading: "renraku", meaning: "contact, getting in touch",
        hook: "re-n-ra-ku — ring ring, it's for you: renraku, contact." },
      { word: "すいえい", reading: "suiei", meaning: "swimming",
        hook: "su-i-ei — splash, stroke, splash: suiei, swimming." },
      { word: "てんさい", reading: "tensai", meaning: "genius",
        hook: "te-n-sa-i — the idea arrives with a flash: tensai, a genius." },
      { word: "あたらしい", reading: "atarashii", meaning: "new",
        hook: "a-ta-ra-shii — shiny, fresh, just unwrapped: atarashii, new." },
      { word: "せんろ", reading: "senro", meaning: "railway track",
        hook: "se-n-ro — two steel lines to the horizon: senro, the railway track." },
      { word: "にんき", reading: "ninki", meaning: "popular",
        hook: "ni-n-ki — everyone's favourite: ninki, popular." },
      { word: "らいねん", reading: "rainen", meaning: "next year",
        hook: "ra-i-ne-n — one calendar page ahead: rainen, next year." },
      { word: "かいわ", reading: "kaiwa", meaning: "conversation",
        hook: "ka-i-wa — words bouncing between friends: kaiwa, a conversation." },
      { word: "わんわん", reading: "wanwan", meaning: "woof-woof!",
        hook: "wa-n-wa-n — the dog, twice as excited: wanwan, woof-woof!" },
      { word: "わすれもの", reading: "wasuremono", meaning: "something left behind",
        hook: "wa-su-re-mo-no — the umbrella still on the train: wasuremono, a thing left behind." },
      { word: "せんねん", reading: "sennen", meaning: "a thousand years",
        hook: "se-n-ne-n — longer than any story: sennen, a thousand years." }
    ]
  },
  "learn-dakuten-g-row-hiragana-lesson-11": {
    title: "Now your turn — the dakuten G-row practice quiz",
    intro:
      "You just learned dakuten — the two little marks that switch a letter's voice on. These 15 words use only the 46 basic hiragana plus the new G-row. Words 1–5 are this article's first dakuten words; words 6–15 are bonus words you can only find here. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "かご", reading: "kago", meaning: "basket",
        hook: "ka-go — woven strands, ready to carry: kago, a basket." },
      { word: "げんき", reading: "genki", meaning: "fine, full of energy",
        hook: "ge-n-ki — bouncing, smiling, ready for anything: genki!" },
      { word: "りんご", reading: "ringo", meaning: "apple",
        hook: "ri-n-go — red, round and crunchy: ringo, an apple." },
      { word: "かぎ", reading: "kagi", meaning: "key",
        hook: "ka-gi — it clicks in the lock: kagi, a key." },
      { word: "ぎんこう", reading: "ginkou", meaning: "bank",
        hook: "gi-n-ko-u — where the money sleeps safely: ginkou, a bank." },
      { word: "かげ", reading: "kage", meaning: "shadow",
        hook: "ka-ge — your quiet twin, following your feet: kage, a shadow." },
      { word: "かぐ", reading: "kagu", meaning: "furniture",
        hook: "ka-gu — tables, chairs and shelves: kagu, furniture." },
      { word: "がくせい", reading: "gakusei", meaning: "student",
        hook: "ga-ku-sei — backpack on, books open: gakusei, a student." },
      { word: "ごはん", reading: "gohan", meaning: "cooked rice; a meal",
        hook: "go-ha-n — the word for rice AND for dinner: gohan." },
      { word: "ごみ", reading: "gomi", meaning: "rubbish",
        hook: "go-mi — wrap it, bag it, out it goes: gomi, rubbish." },
      { word: "ごがつ", reading: "gogatsu", meaning: "May (the fifth month)",
        hook: "go-ga-tsu — the fifth month, all green: gogatsu, May." },
      { word: "がいこく", reading: "gaikoku", meaning: "foreign country",
        hook: "ga-i-ko-ku — a country across the sea: gaikoku, a foreign country." },
      { word: "ごうかく", reading: "goukaku", meaning: "passing (an exam)",
        hook: "go-u-ka-ku — the result you hoped for: goukaku, you passed!" },
      { word: "かがく", reading: "kagaku", meaning: "science",
        hook: "ka-ga-ku — questions, bubbles and bangs: kagaku, science." },
      { word: "かがみ", reading: "kagami", meaning: "mirror",
        hook: "ka-ga-mi — it copies your face exactly: kagami, a mirror." }
    ]
  },
  "can-you-read-these-5-japanese-words-vocabulary-set-11": {
    lead: true,
    title: "Now your turn — the extended Set 11 reading quiz",
    intro:
      "The reel had 5 words — the website version has 15! Words 1–5 are the ones from the reel; words 6–15 are 10 bonus words you can only find here, still using only the 46 basic hiragana and the G-row — the 51 characters you know. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "ごろごろ", reading: "gorogoro", meaning: "rumbling; rolling/lazing around",
        hook: "go-ro-go-ro — the tummy speaks: gorogoro, rumble rumble!" },
      { word: "ごご", reading: "gogo", meaning: "afternoon",
        hook: "go-go — the sleepy half of the day: gogo, the afternoon." },
      { word: "ひるごはん", reading: "hirugohan", meaning: "lunch",
        hook: "hi-ru-go-ha-n — the midday feast: hirugohan, lunch." },
      { word: "げんかん", reading: "genkan", meaning: "entrance hall (the shoe border)",
        hook: "ge-n-ka-n — where shoes stop: genkan, the entrance." },
      { word: "ぐるぐる", reading: "guruguru", meaning: "round and round, spinning",
        hook: "gu-ru-gu-ru — round and round it goes: guruguru!" },
      { word: "ぐあい", reading: "guai", meaning: "condition (how something feels)",
        hook: "gu-a-i — 'how's the guai?' — how are things feeling?" },
      { word: "かがやく", reading: "kagayaku", meaning: "to shine, sparkle",
        hook: "ka-ga-ya-ku — glittering in the sun: kagayaku, to shine." },
      { word: "ごちそう", reading: "gochisou", meaning: "a feast, a treat",
        hook: "go-chi-so-u — the table is FULL: gochisou, a feast!" },
      { word: "がまん", reading: "gaman", meaning: "patience, hanging in there",
        hook: "ga-ma-n — deep breath, hold on: gaman, patience." },
      { word: "かんがえる", reading: "kangaeru", meaning: "to think, consider",
        hook: "ka-n-ga-e-ru — hand on chin, hmm…: kangaeru, to think." },
      { word: "ゆうがた", reading: "yuugata", meaning: "evening, dusk",
        hook: "yuu-ga-ta — the sky turning orange: yuugata, evening." },
      { word: "ごうけい", reading: "goukei", meaning: "total, sum",
        hook: "go-u-ke-i — add it ALL up: goukei, the total." },
      { word: "ごしごし", reading: "goshigoshi", meaning: "scrub-scrub (sound/action)",
        hook: "go-shi-go-shi — brush, brush, brush: goshigoshi, scrub scrub!" },
      { word: "ごま", reading: "goma", meaning: "sesame",
        hook: "go-ma — tiny seeds, big flavour: goma, sesame." },
      { word: "げんいん", reading: "genin", meaning: "cause, reason",
        hook: "ge-n-i-n — the 'because' behind it: genin, the cause." }
    ]
  },

  "learn-dakuten-z-row-hiragana-lesson-12": {
    title: "Now your turn — the dakuten Z-row practice quiz",
    intro:
      "You just learned the Z-row — the S-row with its voice switched on. These 15 words use only the 46 basic hiragana plus the G-row and the Z-row. Words 1–5 are this article's first Z-row words; words 6–15 are bonus words you can only find here. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "かぜ", reading: "kaze", meaning: "wind",
        hook: "ka-ze — it bends the trees and steals hats: kaze, the wind." },
      { word: "じかん", reading: "jikan", meaning: "time",
        hook: "ji-ka-n — tick, tock: jikan, time." },
      { word: "ぞう", reading: "zou", meaning: "elephant",
        hook: "zo-u — big ears, long trunk… Bholu's hero: zou, an elephant!" },
      { word: "すず", reading: "suzu", meaning: "a small bell",
        hook: "su-zu — the tiny bell on the cat's collar: suzu, a bell." },
      { word: "かず", reading: "kazu", meaning: "number",
        hook: "ka-zu — one, two, three, count them: kazu, numbers." },
      { word: "ざんねん", reading: "zannen", meaning: "what a shame!",
        hook: "za-n-ne-n — oh no, so close: zannen, what a shame." },
      { word: "じゆう", reading: "jiyuu", meaning: "freedom",
        hook: "ji-yuu — the whole sky to fly in: jiyuu, freedom." },
      { word: "かんじ", reading: "kanji", meaning: "kanji",
        hook: "ka-n-ji — the picture-letters from China: kanji. (Coming… later!)" },
      { word: "じしん", reading: "jishin", meaning: "earthquake",
        hook: "ji-shi-n — the ground wobbles under your feet: jishin, an earthquake." },
      { word: "ぜんいん", reading: "zenin", meaning: "everyone, all of us",
        hook: "ze-n-i-n — every single one of us: zenin, everyone!" },
      { word: "かいぞく", reading: "kaizoku", meaning: "pirate",
        hook: "ka-i-zo-ku — a hat, a flag, a treasure map: kaizoku, a pirate!" },
      { word: "じんせい", reading: "jinsei", meaning: "life",
        hook: "ji-n-se-i — the whole long story of you: jinsei, life." },
      { word: "ざわざわ", reading: "zawazawa", meaning: "rustling, noisy murmur",
        hook: "za-wa-za-wa — the crowd hums, the leaves rustle: zawazawa." },
      { word: "じつは", reading: "jitsuwa", meaning: "actually (the truth is…)",
        hook: "ji-tsu-wa — lean in, here's the secret: jitsuwa, actually…" },
      { word: "じんこう", reading: "jinkou", meaning: "population",
        hook: "ji-n-ko-u — count EVERYONE in town: jinkou, the population." }
    ]
  },
  "can-you-read-these-5-japanese-words-vocabulary-set-12": {
    lead: true,
    title: "Now your turn — the extended Set 12 reading quiz",
    intro:
      "The reel had 5 words — the website version has 15! Words 1–5 are the ones from the reel; words 6–15 are 10 bonus words you can only find here, still using only the 46 basic hiragana, the G-row and the Z-row — the 56 characters you know. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "ごぜん", reading: "gozen", meaning: "morning / AM",
        hook: "go-ze-n — the sun just woke up: gozen, the morning." },
      { word: "すいぞくかん", reading: "suizokukan", meaning: "aquarium",
        hook: "su-i-zo-ku-ka-n — an ocean behind glass: suizokukan, the aquarium." },
      { word: "ざくろ", reading: "zakuro", meaning: "pomegranate",
        hook: "za-ku-ro — ruby jewels inside: zakuro, a pomegranate." },
      { word: "ぜんざい", reading: "zenzai", meaning: "sweet red-bean soup",
        hook: "ze-n-za-i — warm, sweet red beans: zenzai, sweet red-bean soup." },
      { word: "ずるい", reading: "zurui", meaning: "sly / unfair",
        hook: "zu-ru-i — no peeking! zurui means sly!" },
      { word: "ぞうきん", reading: "zoukin", meaning: "dust cloth",
        hook: "zo-u-ki-n — wipe, wipe, wipe: zoukin, a dust cloth." },
      { word: "すずめ", reading: "suzume", meaning: "sparrow",
        hook: "su-zu-me — a tiny brown bird on the wire: suzume, a sparrow." },
      { word: "すずしい", reading: "suzushii", meaning: "cool (weather)",
        hook: "su-zu-shi-i — a cool breeze on a hot day: suzushii, cool." },
      { word: "かざん", reading: "kazan", meaning: "volcano",
        hook: "ka-za-n — a mountain that breathes fire: kazan, a volcano." },
      { word: "かんぜん", reading: "kanzen", meaning: "perfect / complete",
        hook: "ka-n-ze-n — nothing missing: kanzen, perfect." },
      { word: "げんざい", reading: "genzai", meaning: "now / at present",
        hook: "ge-n-za-i — right here, right now: genzai, now." },
      { word: "じまん", reading: "jiman", meaning: "pride",
        hook: "ji-ma-n — chest out, chin up: jiman, pride." },
      { word: "ざせき", reading: "zaseki", meaning: "seat",
        hook: "za-se-ki — your place to sit: zaseki, a seat." },
      { word: "ざる", reading: "zaru", meaning: "bamboo strainer",
        hook: "za-ru — shake, shake, drain the noodles: zaru, a bamboo strainer." },
      { word: "ざいこ", reading: "zaiko", meaning: "stock / inventory",
        hook: "za-i-ko — count what's on the shelf: zaiko, the stock." }
    ]
  },
"learn-handakuten-p-row-hiragana-lesson-13": {
    title: "Now your turn — the handakuten P-row practice quiz",
    intro:
      "You just learned the P-row — the H-row with a little circle on top. These 15 words use only the 46 basic hiragana plus the G-row, the Z-row and the P-row. Words 1–5 are this article's first P-row words; words 6–15 are bonus words you can only find here. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "ぱん", reading: "pan", meaning: "bread",
        hook: "pa-n — warm from the oven: pan, bread." },
      { word: "ぴかぴか", reading: "pikapika", meaning: "sparkling, shiny",
        hook: "pi-ka-pi-ka — squeaky clean: pikapika, sparkling!" },
      { word: "さんぽ", reading: "sanpo", meaning: "a walk, a stroll",
        hook: "sa-n-po — shoes on, let's go: sanpo, a walk." },
      { word: "えんぴつ", reading: "enpitsu", meaning: "pencil",
        hook: "e-n-pi-tsu — draw a line: enpitsu, a pencil." },
      { word: "ぽかぽか", reading: "pokapoka", meaning: "warm and cosy",
        hook: "po-ka-po-ka — sunshine on your shoulders: pokapoka, warm and cosy." },
      { word: "ぱぱ", reading: "papa", meaning: "dad",
        hook: "pa-pa — the biggest hug: papa, dad." },
      { word: "ぺこぺこ", reading: "pekopeko", meaning: "very hungry (tummy rumbling)",
        hook: "pe-ko-pe-ko — tummy rumbling: pekopeko, so hungry!" },
      { word: "ぱちぱち", reading: "pachipachi", meaning: "clapping",
        hook: "pa-chi-pa-chi — hands together: pachipachi, clapping!" },
      { word: "ぴよぴよ", reading: "piyopiyo", meaning: "chirp chirp (baby bird)",
        hook: "pi-yo-pi-yo — a tiny beak sings: piyopiyo, chirp chirp!" },
      { word: "ぽろぽろ", reading: "poroporo", meaning: "dropping one by one (tears)",
        hook: "po-ro-po-ro — plip, plop: poroporo, dropping one by one." },
      { word: "ぷかぷか", reading: "pukapuka", meaning: "floating",
        hook: "pu-ka-pu-ka — bobbing on the water: pukapuka, floating." },
      { word: "ぱらぱら", reading: "parapara", meaning: "flipping pages / fluttering",
        hook: "pa-ra-pa-ra — pages flutter: parapara, flipping through." },
      { word: "ぴざ", reading: "piza", meaning: "pizza",
        hook: "pi-za — hot and cheesy: piza, pizza!" },
      { word: "ぺんぎん", reading: "pengin", meaning: "penguin",
        hook: "pe-n-gi-n — waddling on the ice: pengin, a penguin!" },
      { word: "ぷりん", reading: "purin", meaning: "pudding",
        hook: "pu-ri-n — wobble wobble: purin, pudding!" }
    ]
  },
"can-you-read-these-5-japanese-words-vocabulary-set-13": {
    lead: true,
    title: "Now your turn — the extended Set 13 reading quiz",
    intro:
      "The reel had 5 words — the website version has 15! Words 1–5 are the ones from the reel; words 6–15 are 10 bonus words you can only find here, still using only the 46 basic hiragana and the G-row, the Z-row and the P-row — the 61 characters you know. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "ぴんく", reading: "pinku", meaning: "pink",
        hook: "pi-n-ku — the colour of the party: pinku, pink!" },
      { word: "ぱすた", reading: "pasuta", meaning: "pasta",
        hook: "pa-su-ta — twirl it on your fork: pasuta, pasta!" },
      { word: "ぴあの", reading: "piano", meaning: "piano",
        hook: "pi-a-no — press a key and sing: piano, a piano!" },
      { word: "ぴんぽん", reading: "pinpon", meaning: "ding-dong (doorbell)",
        hook: "pi-n-po-n — someone's at the door: pinpon, ding-dong!" },
      { word: "ぷれぜんと", reading: "purezento", meaning: "present / gift",
        hook: "pu-re-ze-n-to — unwrap it slowly: purezento, a present!" },
      { word: "ぽすと", reading: "posuto", meaning: "post / mailbox",
        hook: "po-su-to — a letter in the box: posuto, the post!" },
      { word: "ぱそこん", reading: "pasokon", meaning: "computer",
        hook: "pa-so-ko-n — tap, tap, tap: pasokon, a computer!" },
      { word: "ぷりんと", reading: "purinto", meaning: "print",
        hook: "pu-ri-n-to — fresh off the printer: purinto, a print!" },
      { word: "ぴんち", reading: "pinchi", meaning: "a pinch / in a pinch",
        hook: "pi-n-chi — uh-oh, a tight spot: pinchi, in a pinch!" },
      { word: "ぺんき", reading: "penki", meaning: "paint",
        hook: "pe-n-ki — a brush full of colour: penki, paint!" },
      { word: "ぽんず", reading: "ponzu", meaning: "ponzu sauce",
        hook: "po-n-zu — a citrus dip: ponzu, ponzu sauce!" },
      { word: "ぷにぷに", reading: "punipuni", meaning: "squishy",
        hook: "pu-ni-pu-ni — squish, squish: punipuni, squishy!" },
      { word: "ぴりぴり", reading: "piripiri", meaning: "tingling / spicy tingle",
        hook: "pi-ri-pi-ri — a tingle on your tongue: piripiri, tingling!" },
      { word: "ぺたぺた", reading: "petapeta", meaning: "sticky / pat-pat",
        hook: "pe-ta-pe-ta — pat, pat, it sticks: petapeta, sticky!" },
      { word: "ぽたぽた", reading: "potapota", meaning: "drip drip",
        hook: "po-ta-po-ta — drip, drip, drip: potapota, dripping!" }
    ]
  },
  "learn-dakuten-d-row-hiragana-lesson-14": {
    title: "Now your turn — the dakuten D-row practice quiz",
    intro:
      "You just learned the D-row — the T-row with its voice switched on. These 15 words use only the 46 basic hiragana plus the G-row, the Z-row, the P-row and the D-row. Words 1–5 are this article's first D-row words; words 6–15 are bonus words you can only find here. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "だいがく", reading: "daigaku", meaning: "university",
        hook: "da-i-ga-ku — big books, big dreams: daigaku, university." },
      { word: "はなぢ", reading: "hanaji", meaning: "a nosebleed",
        hook: "ha-na-ji — uh oh, a tissue please: hanaji, a nosebleed." },
      { word: "つづく", reading: "tsuzuku", meaning: "to continue",
        hook: "tsu-zu-ku — the story goes on: tsuzuku, to continue." },
      { word: "でぐち", reading: "deguchi", meaning: "the exit",
        hook: "de-gu-chi — this way out: deguchi, the exit." },
      { word: "どうぞ", reading: "douzo", meaning: "please / here you go",
        hook: "do-u-zo — here you go, please: douzo, please!" },
      { word: "だれ", reading: "dare", meaning: "who",
        hook: "da-re — who is that?: dare, who." },
      { word: "だいすき", reading: "daisuki", meaning: "love / like very much",
        hook: "da-i-su-ki — I love it so much: daisuki, love!" },
      { word: "でんき", reading: "denki", meaning: "electricity / (electric) light",
        hook: "de-n-ki — flick the switch: denki, electricity." },
      { word: "どうぐ", reading: "dougu", meaning: "a tool",
        hook: "do-u-gu — every job needs one: dougu, a tool." },
      { word: "まだ", reading: "mada", meaning: "not yet / still",
        hook: "ma-da — not yet, wait a little: mada, not yet." },
      { word: "こども", reading: "kodomo", meaning: "a child",
        hook: "ko-do-mo — small hands, big questions: kodomo, a child." },
      { word: "ひだり", reading: "hidari", meaning: "left (direction)",
        hook: "hi-da-ri — the other hand: hidari, left." },
      { word: "みどり", reading: "midori", meaning: "green",
        hook: "mi-do-ri — the colour of spring leaves: midori, green." },
      { word: "どうして", reading: "doushite", meaning: "why",
        hook: "do-u-shi-te — but why?: doushite, why." },
      { word: "でんわ", reading: "denwa", meaning: "a telephone",
        hook: "de-n-wa — ring ring, someone is calling: denwa, a telephone." }
    ]
  },
  "can-you-read-these-5-japanese-words-vocabulary-set-14": {
    lead: true,
    title: "Now your turn — the extended Set 14 reading quiz",
    intro:
      "The reel had 5 words — the website version has 15! Words 1–5 are the ones from the reel; words 6–15 are 10 bonus words you can only find here, still using only the 46 basic hiragana and the G-row, the Z-row, the P-row and the D-row — the 66 characters you know. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "だいどころ", reading: "daidokoro", meaning: "kitchen",
        hook: "da-i-do-ko-ro — where every tasty day begins: daidokoro, the kitchen!" },
      { word: "うどん", reading: "udon", meaning: "udon noodles",
        hook: "u-do-n — thick, slurpy noodles: udon, udon noodles!" },
      { word: "おでん", reading: "oden", meaning: "oden (hot-pot stew)",
        hook: "o-de-n — a warm winter pot: oden, oden!" },
      { word: "だんご", reading: "dango", meaning: "dango dumplings",
        hook: "da-n-go — sweet dumplings on a stick: dango, dango!" },
      { word: "だいこん", reading: "daikon", meaning: "daikon radish",
        hook: "da-i-ko-n — the big white radish: daikon, daikon radish!" },
      { word: "かんづめ", reading: "kanzume", meaning: "canned food",
        hook: "ka-n-zu-me — dinner from a tin: kanzume, canned food!" },
      { word: "どらま", reading: "dorama", meaning: "TV drama",
        hook: "do-ra-ma — tonight's kitchen drama: dorama, a TV drama!" },
      { word: "だんす", reading: "dansu", meaning: "dance",
        hook: "da-n-su — a little dance while the noodles boil: dansu, a dance!" },
      { word: "どきどき", reading: "dokidoki", meaning: "heart pounding",
        hook: "do-ki-do-ki — my heart is pounding: dokidoki, heart pounding!" },
      { word: "どんどん", reading: "dondon", meaning: "steadily / drumming on",
        hook: "do-n-do-n — chop, chop, keep going: dondon, steadily on!" },
      { word: "だいじ", reading: "daiji", meaning: "important",
        hook: "da-i-ji — the most important ingredient: daiji, important!" },
      { word: "そだてる", reading: "sodateru", meaning: "to raise / to grow",
        hook: "so-da-te-ru — grow it yourself: sodateru, to raise, to grow!" },
      { word: "おどろく", reading: "odoroku", meaning: "to be surprised",
        hook: "o-do-ro-ku — wait — what a taste!: odoroku, to be surprised!" },
      { word: "どれ", reading: "dore", meaning: "which (one)",
        hook: "do-re — which pot shall we use?: dore, which one!" },
      { word: "どこ", reading: "doko", meaning: "where",
        hook: "do-ko — where is the salt?: doko, where!" }
    ]
  },
  "learn-dakuten-b-row-hiragana-lesson-15": {
    title: "Now your turn — the dakuten B-row practice quiz",
    intro:
      "You just learned the B-row — the H-row with its voice switched on. These 15 words use only the 46 basic hiragana plus the G-row, the Z-row, the P-row, the D-row and the B-row. Words 1–5 are this article's first B-row words; words 6–15 are bonus words you can only find here. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "かばん", reading: "kaban", meaning: "bag",
        hook: "ka-ba-n — everything you need, in one bag: kaban, a bag." },
      { word: "えび", reading: "ebi", meaning: "shrimp",
        hook: "e-bi — a little curve in the sea: ebi, a shrimp." },
      { word: "ぶた", reading: "buta", meaning: "pig",
        hook: "bu-ta — snout in the mud: buta, a pig." },
      { word: "たべもの", reading: "tabemono", meaning: "food",
        hook: "ta-be-mo-no — on the table, ready to eat: tabemono, food." },
      { word: "のぼる", reading: "noboru", meaning: "to climb",
        hook: "no-bo-ru — up, up, up the hill: noboru, to climb." },
      { word: "ばん", reading: "ban", meaning: "evening",
        hook: "ba-n — the sky turns orange: ban, the evening." },
      { word: "あぶない", reading: "abunai", meaning: "dangerous",
        hook: "a-bu-na-i — careful, step back: abunai, dangerous!" },
      { word: "あそび", reading: "asobi", meaning: "play",
        hook: "a-so-bi — run, jump, laugh: asobi, play." },
      { word: "まなぶ", reading: "manabu", meaning: "to learn",
        hook: "ma-na-bu — a little every day: manabu, to learn." },
      { word: "かべ", reading: "kabe", meaning: "wall",
        hook: "ka-be — hold up the roof: kabe, a wall." },
      { word: "へび", reading: "hebi", meaning: "snake",
        hook: "he-bi — slithering through the grass: hebi, a snake." },
      { word: "はなび", reading: "hanabi", meaning: "fireworks",
        hook: "ha-na-bi — flowers of fire in the sky: hanabi, fireworks!" },
      { word: "おぼえる", reading: "oboeru", meaning: "to remember",
        hook: "o-bo-e-ru — keep it in your head: oboeru, to remember." },
      { word: "ぼんさい", reading: "bonsai", meaning: "bonsai",
        hook: "bo-n-sa-i — a tiny tree in a pot: bonsai, a bonsai tree." },
      { word: "こんぶ", reading: "konbu", meaning: "kelp",
        hook: "ko-n-bu — from the deep sea: konbu, kelp." }
    ]
  },

  "can-you-read-these-5-japanese-words-vocabulary-set-15": {
    lead: true,
    title: "Now your turn — the extended Set 15 reading quiz",
    intro:
      "The reel had 5 words — the website version has 15! Words 1–5 are the ones from the reel; words 6–15 are 10 bonus words you can only find here, still using only the 46 basic hiragana and the G-row, the Z-row, the P-row, the D-row and the B-row — the 71 characters you know. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "ばら", reading: "bara", meaning: "rose",
        hook: "ba-ra — a flower with a bounce: bara, a rose!" },
      { word: "びん", reading: "bin", meaning: "bottle",
        hook: "bi-n — clink, clink, in a bottle: bin, a bottle!" },
      { word: "あぶら", reading: "abura", meaning: "oil",
        hook: "a-bu-ra — shiny and slippery: abura, oil!" },
      { word: "べんり", reading: "benri", meaning: "convenient",
        hook: "be-n-ri — makes life easy: benri, convenient!" },
      { word: "ぼく", reading: "boku", meaning: "I (male)",
        hook: "bo-ku — that's me!: boku, I!" },
      { word: "べつ", reading: "betsu", meaning: "different",
        hook: "be-tsu — not this one, a different one: betsu, different!" },
      { word: "さびしい", reading: "sabishii", meaning: "lonely",
        hook: "sa-bi-shi-i — when nobody's around: sabishii, lonely!" },
      { word: "ぶんか", reading: "bunka", meaning: "culture",
        hook: "bu-n-ka — songs, stories and festivals: bunka, culture!" },
      { word: "ぶらんこ", reading: "buranko", meaning: "swing",
        hook: "bu-ra-n-ko — up in the air, whee!: buranko, a swing!" },
      { word: "ぼたん", reading: "botan", meaning: "button",
        hook: "bo-ta-n — click it shut: botan, a button!" },
      { word: "べに", reading: "beni", meaning: "crimson",
        hook: "be-ni — red like a rose: beni, crimson!" },
      { word: "びんかん", reading: "binkan", meaning: "sensitive",
        hook: "bi-n-ka-n — ears up, noticing everything: binkan, sensitive!" },
      { word: "おぼん", reading: "obon", meaning: "tray",
        hook: "o-bo-n — carry it carefully: obon, a tray!" },
      { word: "ぼんやり", reading: "bonyari", meaning: "vaguely",
        hook: "bo-n-ya-ri — staring at the clouds: bonyari, vaguely!" },
      { word: "べたべた", reading: "betabeta", meaning: "sticky",
        hook: "be-ta-be-ta — sticky fingers!: betabeta, sticky!" }
    ]
  }
,

  "learn-combos-hiragana-lesson-16": {
    title: "Now your turn — the combos practice quiz",
    intro:
      "You just learned the combos — small っ, ゃゅょ and long vowels. These 15 words use only the 46 basic hiragana plus the G-row, the Z-row, the P-row, the D-row and the B-row, combined with this lesson's five tricks. Words 1–5 are this article's first combo words; words 6–15 are bonus words you can only find here. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "がっこう", reading: "gakkou", meaning: "school",
        hook: "ga-kko-u — your desk, your friends, your lunchbox: gakkou, a school." },
      { word: "しゃしん", reading: "shashin", meaning: "photo",
        hook: "sha-shi-n — click, a memory kept forever: shashin, a photo." },
      { word: "しゅくだい", reading: "shukudai", meaning: "homework",
        hook: "shu-ku-da-i — tonight's little mission: shukudai, homework." },
      { word: "きょう", reading: "kyou", meaning: "today",
        hook: "kyo-u — not yesterday, not tomorrow: kyou, today." },
      { word: "とうきょう", reading: "toukyou", meaning: "Tokyo",
        hook: "to-u-kyo-u — the big city where we learn: toukyou, Tokyo." },
      { word: "きって", reading: "kitte", meaning: "stamp",
        hook: "ki-tte — a tiny stamp that sends a letter far away: kitte, a stamp." },
      { word: "ずっと", reading: "zutto", meaning: "always",
        hook: "zu-tto — from morning to night, all the time: zutto, always." },
      { word: "ちょっと", reading: "chotto", meaning: "a little",
        hook: "cho-tto — just a tiny bit, not a lot: chotto, a little." },
      { word: "ぎゅうにゅう", reading: "gyuunyuu", meaning: "milk",
        hook: "gyu-u-nyu-u — white and fresh in the morning: gyuunyuu, milk." },
      { word: "じゅう", reading: "juu", meaning: "ten",
        hook: "ju-u — count to ten on your fingers: juu, ten." },
      { word: "りょうり", reading: "ryouri", meaning: "cooking",
        hook: "ryo-u-ri — chopping, sizzling, tasting: ryouri, cooking." },
      { word: "おとうさん", reading: "otousan", meaning: "father",
        hook: "o-to-u-sa-n — the one who reads the newspaper: otousan, father." },
      { word: "おかあさん", reading: "okaasan", meaning: "mother",
        hook: "o-ka-a-sa-n — the one who calls you for dinner: okaasan, mother." },
      { word: "でんしゃ", reading: "densha", meaning: "train",
        hook: "de-n-sha — doors open, mind the gap: densha, a train." },
      { word: "かいしゃ", reading: "kaisha", meaning: "company",
        hook: "ka-i-sha — where grown-ups go to work: kaisha, a company." }
    ]
  },
  "can-you-read-these-5-japanese-words-vocabulary-set-16": {
    lead: true,
    title: "Now your turn — the extended Set 16 reading quiz",
    intro:
      "The reel had 5 words — the website version has 15! Words 1–5 are the ones from the reel; words 6–15 are 10 bonus words you can only find here, still using only the 71 characters you know — the 46 basic hiragana plus the G-row, the Z-row, the P-row, the D-row and the B-row — teaming up in combos: small っ, ゃゅょ and long vowels. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "ぎょうざ", reading: "gyouza", meaning: "dumpling",
        hook: "gyo-u-za — steamed, fried, delicious: gyouza, a dumpling." },
      { word: "きっぷ", reading: "kippu", meaning: "ticket",
        hook: "ki-ppu — hop, hop, the ticket hops twice: kippu, a ticket." },
      { word: "きゅうり", reading: "kyuuri", meaning: "cucumber",
        hook: "kyu-u-ri — cool, crunchy and green: kyuuri, a cucumber." },
      { word: "ちゃいろ", reading: "chairo", meaning: "brown",
        hook: "cha-i-ro — the colour of tea and chocolate: chairo, brown." },
      { word: "しょくじ", reading: "shokuji", meaning: "meal",
        hook: "sho-ku-ji — breakfast, lunch or dinner: shokuji, a meal." },
      { word: "ぼうし", reading: "boushi", meaning: "hat",
        hook: "bo-u-shi — a hat for a sunny day out: boushi, a hat." },
      { word: "ぶどう", reading: "budou", meaning: "grapes",
        hook: "bu-do-u — sweet little purple balls: budou, grapes." },
      { word: "じゅぎょう", reading: "jugyou", meaning: "lesson / class",
        hook: "ju-gyo-u — sit down, class is starting: jugyou, a lesson." },
      { word: "がっき", reading: "gakki", meaning: "musical instrument",
        hook: "ga-kki — toot, strum, bang: gakki, a musical instrument." },
      { word: "まっすぐ", reading: "massugu", meaning: "straight",
        hook: "ma-ssu-gu — no bends, no turns: massugu, straight." },
      { word: "じょうず", reading: "jouzu", meaning: "good at",
        hook: "jo-u-zu — practised and proud: jouzu, good at." },
      { word: "ちょうど", reading: "choudo", meaning: "exactly",
        hook: "cho-u-do — not more, not less: choudo, exactly." },
      { word: "りょこう", reading: "ryokou", meaning: "travel",
        hook: "ryo-ko-u — bags packed, off we go: ryokou, travel." },
      { word: "ぎゅうどん", reading: "gyuudon", meaning: "beef bowl",
        hook: "gyu-u-do-n — beef and rice in one big bowl: gyuudon, a beef bowl." },
      { word: "おちゃ", reading: "ocha", meaning: "tea",
        hook: "o-cha — warm, green and calming: ocha, tea." }
    ]
  },
  "learn-katakana-vowels-a-i-u-e-o-katakana-lesson-1": {
    title: "Now your turn — the katakana vowels practice quiz",
    intro:
      "You just learned the five katakana vowels — ア イ ウ エ オ. These 15 words use only those five letters. Words 1–5 are this lesson's first katakana words; words 6–15 are bonus words you can only find here. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "アイ", reading: "ai", meaning: "eye",
        hook: "a-i — look with both eyes and say it: ai, an eye." },
      { word: "イオ", reading: "io", meaning: "Io — a moon of Jupiter",
        hook: "i-o — a whole moon in just two letters: io, Io!" },
      { word: "ウエア", reading: "uea", meaning: "wear (clothes)",
        hook: "u-e-a — fresh clothes, ready to wear: uea, wear." },
      { word: "エア", reading: "ea", meaning: "air",
        hook: "e-a — you cannot see it, but you breathe it: ea, air." },
      { word: "オイ", reading: "oi", meaning: "hey!",
        hook: "o-i — shout it across the playground: oi, hey!" },
      { word: "アア", reading: "aa", meaning: "ah!",
        hook: "a-a — the sound of a big surprise: aa, ah!" },
      { word: "イイ", reading: "ii", meaning: "good!",
        hook: "i-i — short, sweet and positive: ii, good!" },
      { word: "オオ", reading: "oo", meaning: "oh!",
        hook: "o-o — the sound of a big wow: oo, oh!" },
      { word: "エエ", reading: "ee", meaning: "yes!",
        hook: "e-e — yes, that's right! (Or wait — eh?!): ee, yes!" },
      { word: "オイオイ", reading: "oioi", meaning: "hey, hey!",
        hook: "o-i-o-i — louder now, both hands waving: oioi, hey, hey!" },
      { word: "アオイ", reading: "aoi", meaning: "hollyhock (flower)",
        hook: "a-o-i — a tall flower by the garden wall: aoi, a hollyhock." },
      { word: "アイアイ", reading: "aiai", meaning: "aye-aye (lemur)",
        hook: "a-i-a-i — the little lemur with the long finger: aiai, an aye-aye." },
      { word: "イオウ", reading: "iou", meaning: "sulfur",
        hook: "i-o-u — the yellow stuff near volcanoes: iou, sulfur." },
      { word: "エイ", reading: "ei", meaning: "ray (fish)",
        hook: "e-i — flat wings, gliding under the sea: ei, a ray." },
      { word: "イイエ", reading: "iie", meaning: "no!",
        hook: "i-i-e — hands up, no thank you: iie, no!" }
    ]
  },
  "learn-the-k-row-katakana-lesson-2": {
    title: "Now your turn — the K-row katakana practice quiz",
    intro:
      "You just learned the katakana K-row — カ キ ク ケ コ. These 15 words use only the katakana vowels and K-row letters. Words 1–5 are this lesson's first K-row words; words 6–15 are bonus words you can only find here. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "カキ", reading: "kaki", meaning: "oyster; persimmon",
        hook: "ka-ki — one sound, two treats: kaki, an oyster — or a sweet persimmon!" },
      { word: "キウイ", reading: "kiui", meaning: "kiwi (fruit)",
        hook: "ki-u-i — small, brown and fuzzy outside, bright green inside: kiui, a kiwi!" },
      { word: "クウキ", reading: "kuuki", meaning: "air (the air you breathe)",
        hook: "ku-u-ki — hold the middle sound long: kuuki, the air you breathe!" },
      { word: "ケア", reading: "kea", meaning: "care",
        hook: "ke-a — looking after someone with love: kea, care!" },
      { word: "コイ", reading: "koi", meaning: "carp; love",
        hook: "ko-i — one sound, two meanings: koi, a carp — or love!" },
      { word: "イカ", reading: "ika", meaning: "squid",
        hook: "i-ka — ten arms and a squirt of ink: ika, a squid!" },
      { word: "エキ", reading: "eki", meaning: "station",
        hook: "e-ki — where the trains stop: eki, a station!" },
      { word: "カイ", reading: "kai", meaning: "shell; shellfish",
        hook: "ka-i — listen, can you hear the sea? kai, a shell!" },
      { word: "キク", reading: "kiku", meaning: "chrysanthemum",
        hook: "ki-ku — the emperor's flower: kiku, a chrysanthemum!" },
      { word: "コエ", reading: "koe", meaning: "voice",
        hook: "ko-e — shout it, sing it, whisper it: koe, a voice!" },
      { word: "キコウ", reading: "kikou", meaning: "climate",
        hook: "ki-ko-u — hold the last sound long: kikou, the climate!" },
      { word: "コケ", reading: "koke", meaning: "moss",
        hook: "ko-ke — a soft green carpet on the stones: koke, moss!" },
      { word: "カカオ", reading: "kakao", meaning: "cacao",
        hook: "ka-ka-o — the bean behind chocolate: kakao, cacao!" },
      { word: "ココア", reading: "kokoa", meaning: "cocoa",
        hook: "ko-ko-a — warm, sweet and chocolatey: kokoa, cocoa!" },
      { word: "キカイ", reading: "kikai", meaning: "machine",
        hook: "ki-ka-i — it hums, it beeps, it helps: kikai, a machine!" }
    ]
  },
  "can-you-read-these-5-katakana-words-vocabulary-set-2": {
    lead: true,
    title: "Now your turn — the extended Set 2 reading quiz",
    intro:
      "The reel had 5 words — the website version has 15! Words 1–5 are the ones from the reel; words 6–15 are 10 bonus words you can only find here, still using only the 81 characters you know — the 71 hiragana plus the 10 katakana vowels and K-row. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "アキ", reading: "aki", meaning: "autumn",
        hook: "a-ki — red leaves, crisp air: aki, autumn!" },
      { word: "アカ", reading: "aka", meaning: "red",
        hook: "a-ka — the colour of autumn leaves: aka, red!" },
      { word: "イケ", reading: "ike", meaning: "pond",
        hook: "i-ke — quiet water in the park: ike, a pond!" },
      { word: "ウキ", reading: "uki", meaning: "float, buoy",
        hook: "u-ki — it floats, it never sinks: uki, floating!" },
      { word: "オカ", reading: "oka", meaning: "hill",
        hook: "o-ka — climb up and see everything: oka, a hill!" },
      { word: "イキ", reading: "iki", meaning: "breath; chic, stylish",
        hook: "i-ki — take a deep breath of crisp air: iki, a breath!" },
      { word: "ウエキ", reading: "ueki", meaning: "potted plant / garden tree",
        hook: "u-e-ki — a little tree in a pot: ueki, a potted plant!" },
      { word: "オケ", reading: "oke", meaning: "bucket; orchestra (pop.)",
        hook: "o-ke — carry water in it: oke, a bucket!" },
      { word: "カク", reading: "kaku", meaning: "angle, corner",
        hook: "ka-ku — the sharp turn in the path: kaku, a corner!" },
      { word: "クキ", reading: "kuki", meaning: "stem, stalk",
        hook: "ku-ki — the stem that holds the leaf: kuki, a stem!" },
      { word: "クコ", reading: "kuko", meaning: "goji berry",
        hook: "ku-ko — a tiny red berry: kuko, a goji berry!" },
      { word: "カイコ", reading: "kaiko", meaning: "silkworm",
        hook: "ka-i-ko — the little worm that makes silk: kaiko, a silkworm!" },
      { word: "キカク", reading: "kikaku", meaning: "plan, project",
        hook: "ki-ka-ku — Bholu's plan for autumn: kikaku, a plan!" },
      { word: "コク", reading: "koku", meaning: "richness, body (of flavour)",
        hook: "ko-ku — the deep taste of autumn food: koku, richness!" },
      { word: "コウカ", reading: "kouka", meaning: "effect, result",
        hook: "ko-u-ka — hold the middle sound long: kouka, the effect!" }
    ]
  },
  "learn-the-s-row-katakana-lesson-3": {
    title: "Now your turn — the S-row katakana practice quiz",
    intro:
      "You just learned the katakana S-row — サ シ ス セ ソ. These 15 words use only the katakana vowels, K-row and S-row letters — and every letter starts exactly one word. Words 1–5 are this lesson's first S-row words; words 6–15 are bonus words you can only find here. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "サイ", reading: "sai", meaning: "rhinoceros",
        hook: "sa-i — big horn, big friend: sai, a rhino!" },
      { word: "シカ", reading: "shika", meaning: "deer",
        hook: "shi-ka — careful, shi not si: shika, a deer!" },
      { word: "スイカ", reading: "suika", meaning: "watermelon",
        hook: "su-i-ka — green outside, red inside: suika, a watermelon!" },
      { word: "セカイ", reading: "sekai", meaning: "world",
        hook: "se-ka-i — bigger than Tokyo, bigger than India: sekai, the world!" },
      { word: "ソコ", reading: "soko", meaning: "bottom",
        hook: "so-ko — right at the very bottom: soko, the bottom!" },
      { word: "アサ", reading: "asa", meaning: "morning",
        hook: "a-sa — wake up, the sun is up: asa, morning!" },
      { word: "イシ", reading: "ishi", meaning: "stone",
        hook: "i-shi — hard, heavy, ouch: ishi, a stone!" },
      { word: "ウシ", reading: "ushi", meaning: "cow",
        hook: "u-shi — moo! ushi, a cow!" },
      { word: "エサ", reading: "esa", meaning: "animal feed",
        hook: "e-sa — yummy food for animals: esa, animal feed!" },
      { word: "オカシ", reading: "okashi", meaning: "sweets",
        hook: "o-ka-shi — sweet, sweet, sweet: okashi, sweets!" },
      { word: "カサ", reading: "kasa", meaning: "umbrella",
        hook: "ka-sa — up it goes when the rain falls: kasa, an umbrella!" },
      { word: "キセキ", reading: "kiseki", meaning: "miracle",
        hook: "ki-se-ki — wow, it really happened: kiseki, a miracle!" },
      { word: "クサ", reading: "kusa", meaning: "grass",
        hook: "ku-sa — green and soft under your feet: kusa, grass!" },
      { word: "ケイコ", reading: "keiko", meaning: "practice",
        hook: "ke-i-ko — hold the middle sound long: keiko, practice!" },
      { word: "コシ", reading: "koshi", meaning: "lower back",
        hook: "ko-shi — wiggle it, wiggle it: koshi, your lower back!" }
    ]
  },
  "can-you-read-these-5-katakana-words-vocabulary-set-3": {
    lead: true,
    title: "Now your turn — the extended Set 3 reading quiz",
    intro:
      "The reel had 5 words — the website version has 15! Words 1–5 are the ones from the reel; words 6–15 are 10 bonus words you can only find here, still using only the 86 characters you know — the 71 hiragana plus the 15 katakana vowels, K-row and S-row. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "スシ", reading: "sushi", meaning: "sushi",
        hook: "su-shi — rice, fish, yum: sushi!" },
      { word: "サケ", reading: "sake", meaning: "salmon",
        hook: "sa-ke — pink fish on the rice: sake, salmon!" },
      { word: "オオキイ", reading: "ookii", meaning: "big",
        hook: "o-o-ki-i — bigger than Bholu: ookii, big!" },
      { word: "オイシイ", reading: "oishii", meaning: "delicious",
        hook: "o-i-shi-i — yum, yum, yum: oishii, delicious!" },
      { word: "アイス", reading: "aisu", meaning: "ice cream",
        hook: "a-i-su — cold, sweet, melting: aisu, ice cream!" },
      { word: "シオ", reading: "shio", meaning: "salt",
        hook: "shi-o — a tiny pinch: shio, salt!" },
      { word: "シソ", reading: "shiso", meaning: "perilla leaf",
        hook: "shi-so — the green leaf with sushi: shiso!" },
      { word: "セキ", reading: "seki", meaning: "seat",
        hook: "se-ki — sit here, Bholu: seki, a seat!" },
      { word: "アカイ", reading: "akai", meaning: "red",
        hook: "a-ka-i — red like tuna: akai, red!" },
      { word: "アオ", reading: "ao", meaning: "blue",
        hook: "a-o — blue like the sea: ao, blue!" },
      { word: "スカイ", reading: "sukai", meaning: "sky (loanword)",
        hook: "su-ka-i — English 'sky' in katakana: sukai!" },
      { word: "セイカイ", reading: "seikai", meaning: "correct answer",
        hook: "se-i-ka-i — ding ding, correct: seikai!" },
      { word: "ウソ", reading: "uso", meaning: "a lie",
        hook: "u-so — 'I ate it all!' Uso — a lie!" },
      { word: "アセ", reading: "ase", meaning: "sweat",
        hook: "a-se — spicy! Sweat: ase!" },
      { word: "ケサ", reading: "kesa", meaning: "this morning",
        hook: "ke-sa — this morning's breakfast: kesa!" }
    ]
  },
  "learn-the-t-row-katakana-lesson-4": {
    title: "Now your turn — the T-row katakana practice quiz",
    intro:
      "You just learned the katakana T-row — タ チ ツ テ ト. These 15 words use only the katakana vowels, K-row, S-row and T-row letters — and watch out, チ is chi and ツ is tsu! Words 1–5 are this lesson's first T-row words; words 6–15 are bonus words you can only find here. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "タイコ", reading: "taiko", meaning: "taiko drum",
        hook: "ta-i-ko — boom, boom, boom: taiko, a big drum!" },
      { word: "チイサイ", reading: "chiisai", meaning: "small",
        hook: "chi-i-sa-i — hold the ii long, tiny tiny: chiisai, small!" },
      { word: "ツキ", reading: "tsuki", meaning: "moon",
        hook: "tsu-ki — tsu, not tu, shining at night: tsuki, the moon!" },
      { word: "テスト", reading: "tesuto", meaning: "test",
        hook: "te-su-to — English 'test' in katakana: tesuto, a test!" },
      { word: "トケイ", reading: "tokei", meaning: "clock",
        hook: "to-ke-i — tick, tock, hold the kei long: tokei, a clock!" },
      { word: "アウト", reading: "auto", meaning: "out",
        hook: "a-u-to — English 'out', game over: auto, out!" },
      { word: "エイト", reading: "eito", meaning: "eight",
        hook: "e-i-to — English 'eight', count them: eito, eight!" },
      { word: "オタク", reading: "otaku", meaning: "super-fan (otaku)",
        hook: "o-ta-ku — a super-fan who knows everything: otaku!" },
      { word: "タスク", reading: "tasuku", meaning: "task",
        hook: "ta-su-ku — English 'task', one job to do: tasuku, a task!" },
      { word: "サイト", reading: "saito", meaning: "website / site",
        hook: "sa-i-to — English 'site', a website: saito!" },
      { word: "テキスト", reading: "tekisuto", meaning: "textbook / text",
        hook: "te-ki-su-to — English 'text', your textbook: tekisuto!" },
      { word: "タイツ", reading: "taitsu", meaning: "tights",
        hook: "ta-i-tsu — stretchy, stretchy legs: taitsu, tights!" },
      { word: "アクセス", reading: "akusesu", meaning: "access",
        hook: "a-ku-se-su — English 'access', tap to enter: akusesu!" },
      { word: "アツイ", reading: "atsui", meaning: "hot",
        hook: "a-tsu-i — hot, hot, hot: atsui, hot!" },
      { word: "コタツ", reading: "kotatsu", meaning: "heated table (kotatsu)",
        hook: "ko-ta-tsu — warm legs, winter table: kotatsu, a heated table!" }
    ]
  },
  "can-you-read-these-5-katakana-words-vocabulary-set-4": {
    lead: true,
    title: "Now your turn — the extended Set 4 reading quiz",
    intro:
      "The reel had 5 words — the website version has 15! Words 1–5 are the ones from the reel; words 6–15 are 10 bonus words you can only find here, still using only the 91 characters you know — the 71 hiragana plus the 20 katakana vowels, K-row, S-row and T-row. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "アタタカイ", reading: "atatakai", meaning: "warm",
        hook: "a-ta-ta-ka-i — warm hands, warm heart: atatakai, warm!" },
      { word: "タコ", reading: "tako", meaning: "octopus",
        hook: "ta-ko — eight legs, one octopus: tako!" },
      { word: "スコシ", reading: "sukoshi", meaning: "a little",
        hook: "su-ko-shi — just a little more: sukoshi!" },
      { word: "チカイ", reading: "chikai", meaning: "close / near",
        hook: "chi-ka-i — so close you can smell it: chikai, near!" },
      { word: "トオイ", reading: "tooi", meaning: "far",
        hook: "to-o-i — far, far away: tooi, far!" },
      { word: "カタイ", reading: "katai", meaning: "hard",
        hook: "ka-ta-i — hard as a rock: katai, hard!" },
      { word: "タカイ", reading: "takai", meaning: "high / expensive",
        hook: "ta-ka-i — high up, high price: takai!" },
      { word: "テツ", reading: "tetsu", meaning: "iron",
        hook: "te-tsu — strong metal: tetsu, iron!" },
      { word: "ツチ", reading: "tsuchi", meaning: "soil / earth",
        hook: "tsu-chi — earth under your feet: tsuchi, soil!" },
      { word: "トキ", reading: "toki", meaning: "time",
        hook: "to-ki — time flies: toki, time!" },
      { word: "トシ", reading: "toshi", meaning: "year",
        hook: "to-shi — one whole year: toshi, year!" },
      { word: "カチ", reading: "kachi", meaning: "a win / value",
        hook: "ka-chi — ding ding, a win: kachi!" },
      { word: "アチコチ", reading: "achikochi", meaning: "here and there",
        hook: "a-chi-ko-chi — here and there, everywhere: achikochi!" },
      { word: "タテ", reading: "tate", meaning: "vertical",
        hook: "ta-te — standing up straight: tate, vertical!" },
      { word: "ソト", reading: "soto", meaning: "outside",
        hook: "so-to — out the door: soto, outside!" }
    ]
  },
  "learn-the-n-row-katakana-lesson-5": {
    title: "Now your turn — the N-row katakana practice quiz",
    intro:
      "You just learned the katakana N-row — ナ ニ ヌ ネ ノ. These 15 words use only the katakana vowels, K-row, S-row, T-row and N-row letters — and good news, this row has no pattern-breakers! Words 1–5 are this lesson's first N-row words; words 6–15 are bonus words you can only find here. Word 15 is a surprise you have been waiting for. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "ナス", reading: "nasu", meaning: "eggplant",
        hook: "na-su — purple and shiny: nasu, eggplant!" },
      { word: "ニク", reading: "niku", meaning: "meat",
        hook: "ni-ku — sizzling on the grill: niku, meat!" },
      { word: "ヌノ", reading: "nuno", meaning: "cloth",
        hook: "nu-no — soft and swishy: nuno, cloth!" },
      { word: "ネコ", reading: "neko", meaning: "cat",
        hook: "ne-ko — miaow, miaow: neko, a cat!" },
      { word: "ノウ", reading: "nou", meaning: "brain",
        hook: "no-u — hold the ou long, think think: nou, brain!" },
      { word: "ナツ", reading: "natsu", meaning: "summer",
        hook: "na-tsu — hot sun, beach days: natsu, summer!" },
      { word: "カニ", reading: "kani", meaning: "crab",
        hook: "ka-ni — snip snip, sideways walk: kani, crab!" },
      { word: "サカナ", reading: "sakana", meaning: "fish",
        hook: "sa-ka-na — swimming, swimming: sakana, fish!" },
      { word: "キノコ", reading: "kinoko", meaning: "mushroom",
        hook: "ki-no-ko — pop, pop in the forest: kinoko, mushroom!" },
      { word: "タネ", reading: "tane", meaning: "seed",
        hook: "ta-ne — tiny today, tree tomorrow: tane, seed!" },
      { word: "スナ", reading: "suna", meaning: "sand",
        hook: "su-na — between your toes: suna, sand!" },
      { word: "ツノ", reading: "tsuno", meaning: "horn",
        hook: "tsu-no — pointy on top: tsuno, a horn!" },
      { word: "ナニ", reading: "nani", meaning: "what",
        hook: "na-ni — ask it again: nani, what?!" },
      { word: "ニシ", reading: "nishi", meaning: "west",
        hook: "ni-shi — where the sun sets: nishi, west!" },
      { word: "カタカナ", reading: "katakana", meaning: "katakana (this script)",
        hook: "ka-ta-ka-na — you can read the script itself: katakana!" }
    ]
  },
  "can-you-read-these-5-katakana-words-vocabulary-set-5": {
    lead: true,
    title: "Now your turn — the extended Set 5 reading quiz",
    intro:
      "The reel had 5 words — the website version has 15! Words 1–5 are the ones from the reel; words 6–15 are 10 bonus words you can only find here, still using only the 96 characters you know — the 71 hiragana plus the 25 katakana vowels, K-row, S-row, T-row and N-row. Every word tonight carries an N-row letter! Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "ネクタイ", reading: "nekutai", meaning: "necktie",
        hook: "ne-ku-ta-i — necktie straight, ready for the office: nekutai!" },
      { word: "ナイス", reading: "naisu", meaning: "nice",
        hook: "na-i-su — nice! Say it with a smile: naisu, nice!" },
      { word: "ニコニコ", reading: "nikoniko", meaning: "smiling",
        hook: "ni-ko-ni-ko — smiling, smiling: nikoniko, one big smile!" },
      { word: "オナカ", reading: "onaka", meaning: "stomach / tummy",
        hook: "o-na-ka — a hungry tummy rumbles: onaka, stomach!" },
      { word: "ナイト", reading: "naito", meaning: "night",
        hook: "na-i-to — out after dark: naito, night!" },
      { word: "ネツ", reading: "netsu", meaning: "fever",
        hook: "ne-tsu — a hot forehead: netsu, fever!" },
      { word: "ナカ", reading: "naka", meaning: "inside / middle",
        hook: "na-ka — inside the box, in the middle: naka!" },
      { word: "オニ", reading: "oni", meaning: "demon / ogre",
        hook: "o-ni — big horns, big grin: oni, the ogre!" },
      { word: "アナ", reading: "ana", meaning: "hole",
        hook: "a-na — a hole to peek through: ana!" },
      { word: "タナ", reading: "tana", meaning: "shelf",
        hook: "ta-na — up on the shelf: tana, shelf!" },
      { word: "イナカ", reading: "inaka", meaning: "countryside",
        hook: "i-na-ka — green fields and quiet hills: inaka, countryside!" },
      { word: "ニオイ", reading: "nioi", meaning: "smell",
        hook: "ni-o-i — sniff, sniff: nioi, a smell!" },
      { word: "ナオス", reading: "naosu", meaning: "to fix / cure",
        hook: "na-o-su — fix it, cure it: naosu!" },
      { word: "ノコス", reading: "nokosu", meaning: "to leave behind",
        hook: "no-ko-su — leave some behind: nokosu!" },
      { word: "ナニカ", reading: "nanika", meaning: "something",
        hook: "na-ni-ka — something... what could it be? nanika, something!" }
    ]
  },
  "learn-the-h-row-katakana-lesson-6": {
    title: "Now your turn — the H-row katakana practice quiz",
    intro:
      "You just learned the katakana H-row — ハ ヒ フ ヘ ホ. These 15 words use only the katakana vowels, K-row, S-row, T-row, N-row and H-row letters — and watch out, this row has one pattern-breaker: フ is fu, not hu! Words 1–5 are this lesson's first H-row words; words 6–15 are bonus words you can only find here. Every word starts with an H-row letter. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "ハコ", reading: "hako", meaning: "box",
        hook: "ha-ko — peek inside: hako, a box!" },
      { word: "ヒト", reading: "hito", meaning: "person",
        hook: "hi-to — click click, so tall: hito, a person!" },
      { word: "フネ", reading: "fune", meaning: "boat",
        hook: "fu-ne — fu, not hu, sail away: fune, a boat!" },
      { word: "ヘソ", reading: "heso", meaning: "belly button",
        hook: "he-so — tickle tickle: heso, belly button!" },
      { word: "ホシ", reading: "hoshi", meaning: "star",
        hook: "ho-shi — reach and twinkle: hoshi, a star!" },
      { word: "ハナ", reading: "hana", meaning: "flower",
        hook: "ha-na — smell the petals: hana, a flower!" },
      { word: "ハシ", reading: "hashi", meaning: "bridge",
        hook: "ha-shi — walk across the river: hashi, a bridge!" },
      { word: "ヒナ", reading: "hina", meaning: "chick",
        hook: "hi-na — cheep cheep, tiny bird: hina, a chick!" },
      { word: "フタ", reading: "futa", meaning: "lid",
        hook: "fu-ta — pop it on top: futa, a lid!" },
      { word: "フク", reading: "fuku", meaning: "clothes",
        hook: "fu-ku — wear something warm: fuku, clothes!" },
      { word: "ヘタ", reading: "heta", meaning: "not good at",
        hook: "he-ta — wobble wobble, keep trying: heta, not good at it!" },
      { word: "ホネ", reading: "hone", meaning: "bone",
        hook: "ho-ne — crunchy and white: hone, a bone!" },
      { word: "ホホ", reading: "hoho", meaning: "cheek",
        hook: "ho-ho — rosy and round: hoho, a cheek!" },
      { word: "ハハ", reading: "haha", meaning: "mother",
        hook: "ha-ha — my mother, with love: haha, mother!" },
      { word: "ホウキ", reading: "houki", meaning: "broom",
        hook: "ho-u-ki — hold the ou long, sweep sweep: houki, a broom!" }
    ]
  },
  "can-you-read-these-5-katakana-words-vocabulary-set-6": {
    lead: true,
    title: "Now your turn — the extended Set 6 reading quiz",
    intro:
      "The reel had 5 words — the website version has 15! Words 1–5 are the ones from the reel; words 6–15 are 10 bonus words you can only find here, still using only the 101 characters you know — the 71 hiragana plus the 30 katakana vowels, K-row, S-row, T-row, N-row and H-row. Every word tonight carries an H-row letter! Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "ハト", reading: "hato", meaning: "pigeon",
        hook: "ha-to — a pigeon struts in the park: hato!" },
      { word: "ヒサシ", reading: "hisashi", meaning: "sunlight",
        hook: "hi-sa-shi — warm sunlight by the sea: hisashi!" },
      { word: "フエ", reading: "fue", meaning: "flute",
        hook: "fu-e — Bholu plays a little flute: fue!" },
      { word: "ヘア", reading: "hea", meaning: "hair",
        hook: "he-a — sea wind ruffles his hair: hea, hair!" },
      { word: "ホタテ", reading: "hotate", meaning: "scallop",
        hook: "ho-ta-te — a scallop by the sea: hotate!" },
      { word: "ハエ", reading: "hae", meaning: "fly",
        hook: "ha-e — a fly buzzes round the picnic: hae!" },
      { word: "ヒフ", reading: "hifu", meaning: "skin",
        hook: "hi-fu — soft skin, gentle touch: hifu, skin!" },
      { word: "ハウス", reading: "hausu", meaning: "house",
        hook: "ha-u-su — a little house by the park: hausu, house!" },
      { word: "ヒタイ", reading: "hitai", meaning: "forehead",
        hook: "hi-ta-i — tap your forehead: hitai!" },
      { word: "フカイ", reading: "fukai", meaning: "deep",
        hook: "fu-ka-i — deep, deep sea: fukai!" },
      { word: "ヘイキ", reading: "heiki", meaning: "calm / fine",
        hook: "he-i-ki — calm and fine: heiki, I'm fine!" },
      { word: "ホソイ", reading: "hosoi", meaning: "thin / narrow",
        hook: "ho-so-i — a thin, narrow path: hosoi!" },
      { word: "ハイ", reading: "hai", meaning: "yes",
        hook: "ha-i — yes! Say it bright: hai!" },
      { word: "ヒクイ", reading: "hikui", meaning: "low",
        hook: "hi-ku-i — low, low clouds: hikui, low!" },
      { word: "フサフサ", reading: "fusafusa", meaning: "bushy / fluffy",
        hook: "fu-sa-fu-sa — bushy, fluffy hair: fusafusa!" }
    ]
  },
  "learn-the-m-row-katakana-lesson-7": {
    title: "Now your turn — the M-row katakana practice quiz",
    intro:
      "You just learned the katakana M-row — マ ミ ム メ モ. These 15 words use only the katakana vowels, K-row, S-row, T-row, N-row, H-row and M-row letters — and good news, this row has no pattern-breaker: ma, mi, mu, me, mo, exactly as written! Words 1–5 are this lesson's first M-row words; words 6–15 are bonus words you can only find here. Every word starts with an M-row letter. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "マチ", reading: "machi", meaning: "town",
        hook: "ma-chi — slide down into town: machi, a town!" },
      { word: "ミミ", reading: "mimi", meaning: "ear",
        hook: "mi-mi — whiskers tickle my ear: mimi, an ear!" },
      { word: "ムシ", reading: "mushi", meaning: "bug",
        hook: "mu-shi — under the mushroom: mushi, a bug!" },
      { word: "メモ", reading: "memo", meaning: "memo",
        hook: "me-mo — write it down: memo, a memo!" },
      { word: "モモ", reading: "momo", meaning: "peach",
        hook: "mo-mo — sweet and round: momo, a peach!" },
      { word: "マメ", reading: "mame", meaning: "beans",
        hook: "ma-me — pop, pop, beans: mame, beans!" },
      { word: "マウス", reading: "mausu", meaning: "mouse",
        hook: "ma-u-su — click click, a mouse: mausu, a mouse!" },
      { word: "ミチ", reading: "michi", meaning: "road",
        hook: "mi-chi — walk the road: michi, a road!" },
      { word: "ミセ", reading: "mise", meaning: "shop",
        hook: "mi-se — come in, a shop: mise, a shop!" },
      { word: "ムネ", reading: "mune", meaning: "chest",
        hook: "mu-ne — tap your chest: mune, a chest!" },
      { word: "ムスコ", reading: "musuko", meaning: "son",
        hook: "mu-su-ko — a son with a smile: musuko, a son!" },
      { word: "メシ", reading: "meshi", meaning: "meal",
        hook: "me-shi — time to eat: meshi, a meal!" },
      { word: "メカ", reading: "meka", meaning: "mecha robot",
        hook: "me-ka — robot go: meka, a mecha robot!" },
      { word: "モノ", reading: "mono", meaning: "thing",
        hook: "mo-no — a thing, any thing: mono, a thing!" },
      { word: "モチ", reading: "mochi", meaning: "mochi rice cake",
        hook: "mo-chi — sticky and sweet: mochi, a rice cake!" }
    ]
  },
  "can-you-read-these-5-katakana-words-vocabulary-set-7": {
    lead: true,
    title: "Now your turn — the extended Set 7 reading quiz",
    intro:
      "The reel had 5 words — the website version has 15! Words 1–5 are the ones from the reel; words 6–15 are 10 bonus words you can only find here, still using only the 106 characters you know — the 71 hiragana plus the 35 katakana vowels, K-row, S-row, T-row, N-row, H-row and M-row. Every word tonight starts with an M-row letter! Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "ママ", reading: "mama", meaning: "mother / mama",
        hook: "ma-ma — Mama is here: mama!" },
      { word: "ミソ", reading: "miso", meaning: "miso soup",
        hook: "mi-so — warm miso soup: miso!" },
      { word: "ムカシ", reading: "mukashi", meaning: "long ago",
        hook: "mu-ka-shi — long, long ago: mukashi!" },
      { word: "メ", reading: "me", meaning: "eye",
        hook: "me — one eye, one letter: me!" },
      { word: "モト", reading: "moto", meaning: "origin / base",
        hook: "mo-to — back to the start, the origin: moto!" },
      { word: "マスク", reading: "masuku", meaning: "mask",
        hook: "ma-su-ku — a mask on your face: masuku, mask!" },
      { word: "マホウ", reading: "mahou", meaning: "magic",
        hook: "ma-ho-u — magic in the story: mahou!" },
      { word: "ミニ", reading: "mini", meaning: "mini",
        hook: "mi-ni — mini and small: mini!" },
      { word: "ミツ", reading: "mitsu", meaning: "honey",
        hook: "mi-tsu — sweet honey: mitsu!" },
      { word: "ムスメ", reading: "musume", meaning: "daughter",
        hook: "mu-su-me — Mama's daughter: musume!" },
      { word: "ムコ", reading: "muko", meaning: "son-in-law",
        hook: "mu-ko — the son-in-law joins the family: muko!" },
      { word: "メス", reading: "mesu", meaning: "female",
        hook: "me-su — the female one: mesu!" },
      { word: "メイ", reading: "mei", meaning: "niece",
        hook: "me-i — your niece: mei!" },
      { word: "モウ", reading: "mou", meaning: "already",
        hook: "mo-u — already! So soon: mou!" },
      { word: "モミ", reading: "momi", meaning: "fir tree",
        hook: "mo-mi — a tall fir tree: momi!" }
    ]
  },
  "learn-the-y-row-katakana-lesson-8": {
    title: "Now your turn — the Y-row katakana practice quiz",
    intro:
      "You just learned the katakana Y-row — ヤ ユ ヨ. Only three letters this time: there is no yi and no ye! These 15 words use only the katakana vowels, K-row, S-row, T-row, N-row, H-row, M-row and Y-row letters. Words 1–3 are this lesson's first Y-row words; words 4–15 are bonus words you can only find here. Every word starts with a Y-row letter. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "ヤマ", reading: "yama", meaning: "mountain",
        hook: "ya-ma — yay on the mountain: yama, a mountain!" },
      { word: "ユキ", reading: "yuki", meaning: "snow",
        hook: "yu-ki — snow in the you-tub: yuki, snow!" },
      { word: "ヨコ", reading: "yoko", meaning: "side",
        hook: "yo-ko — tip to the side: yoko, the side!" },
      { word: "ヤサイ", reading: "yasai", meaning: "vegetables",
        hook: "ya-sa-i — fresh vegetables: yasai, vegetables!" },
      { word: "ヤスイ", reading: "yasui", meaning: "cheap",
        hook: "ya-su-i — so cheap: yasui, cheap!" },
      { word: "ヤスミ", reading: "yasumi", meaning: "rest / day off",
        hook: "ya-su-mi — rest today: yasumi, a day off!" },
      { word: "ヤネ", reading: "yane", meaning: "roof",
        hook: "ya-ne — on the roof: yane, a roof!" },
      { word: "ユメ", reading: "yume", meaning: "dream",
        hook: "yu-me — sweet dreams: yume, a dream!" },
      { word: "ユカ", reading: "yuka", meaning: "floor",
        hook: "yu-ka — on the floor: yuka, the floor!" },
      { word: "ユミ", reading: "yumi", meaning: "bow",
        hook: "yu-mi — aim the bow: yumi, a bow!" },
      { word: "ユウキ", reading: "yuuki", meaning: "courage",
        hook: "yu-u-ki — be brave: yuuki, courage!" },
      { word: "ヨイ", reading: "yoi", meaning: "good",
        hook: "yo-i — good, very good: yoi, good!" },
      { word: "ヨム", reading: "yomu", meaning: "to read",
        hook: "yo-mu — read a book: yomu, to read!" },
      { word: "ヨソ", reading: "yoso", meaning: "elsewhere",
        hook: "yo-so — somewhere else: yoso, elsewhere!" },
      { word: "ヨヤク", reading: "yoyaku", meaning: "reservation",
        hook: "yo-ya-ku — book it first: yoyaku, a reservation!" }
    ]
  },
  "can-you-read-these-5-katakana-words-vocabulary-set-8": {
    lead: true,
    title: "Now your turn — the extended Set 8 reading quiz",
    intro:
      "The reel had 5 words — the website version has 15! Words 1–5 are the ones from the reel; words 6–15 are 10 bonus words you can only find here, still using only the 109 characters you know — the 71 hiragana plus the 38 katakana vowels, K-row, S-row, T-row, N-row, H-row, M-row and Y-row. Every word tonight starts with a Y-row letter! Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "ヨウコソ", reading: "youkoso", meaning: "welcome",
        hook: "yo-u-ko-so — welcome to Japan: youkoso!" },
      { word: "ユカタ", reading: "yukata", meaning: "summer kimono (yukata)",
        hook: "yu-ka-ta — a summer kimono: yukata!" },
      { word: "ヤオヤ", reading: "yaoya", meaning: "greengrocer",
        hook: "ya-o-ya — fresh vegetables at the greengrocer: yaoya!" },
      { word: "ヨナカ", reading: "yonaka", meaning: "midnight",
        hook: "yo-na-ka — the middle of the night: yonaka, midnight!" },
      { word: "ヤシ", reading: "yashi", meaning: "palm tree",
        hook: "ya-shi — a tall palm tree: yashi!" },
      { word: "ヤミ", reading: "yami", meaning: "darkness",
        hook: "ya-mi — pitch darkness: yami!" },
      { word: "ヤマイ", reading: "yamai", meaning: "illness",
        hook: "ya-ma-i — feeling ill: yamai, illness!" },
      { word: "ユウメイ", reading: "yuumei", meaning: "famous",
        hook: "yu-u-me-i — famous, everyone knows it: yuumei!" },
      { word: "ユウヒ", reading: "yuuhi", meaning: "evening sun",
        hook: "yu-u-hi — the evening sun goes down: yuuhi!" },
      { word: "ユキミ", reading: "yukimi", meaning: "snow viewing",
        hook: "yu-ki-mi — watching the snow fall: yukimi!" },
      { word: "ヨウフク", reading: "youfuku", meaning: "Western clothes",
        hook: "yo-u-fu-ku — Western clothes, not a kimono: youfuku!" },
      { word: "ヨメ", reading: "yome", meaning: "bride",
        hook: "yo-me — here comes the bride: yome!" },
      { word: "ヨソウ", reading: "yosou", meaning: "expectation / forecast",
        hook: "yo-so-u — what do you expect: yosou, a forecast!" },
      { word: "ヨケイ", reading: "yokei", meaning: "extra / unnecessary",
        hook: "yo-ke-i — extra, more than you need: yokei!" },
      { word: "ヨク", reading: "yoku", meaning: "often / well",
        hook: "yo-ku — often, and well: yoku!" }
    ]
  },
  "learn-the-r-row-katakana-lesson-9": {
    title: "Now your turn — the R-row katakana practice quiz",
    intro:
      "You just learned the katakana R-row — ラ リ ル レ ロ. One quick tongue tap, never the English R! These 15 words use only the katakana vowels, K-row, S-row, T-row, N-row, H-row, M-row, Y-row and R-row letters. Words 1–5 are this lesson's first R-row words; words 6–15 are bonus words you can only find here. Every word starts with an R-row letter. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "ライス", reading: "raisu", meaning: "rice",
        hook: "ra-i-su — slide down the ramp into rice: raisu, rice!" },
      { word: "リス", reading: "risu", meaning: "squirrel",
        hook: "ri-su — the squirrel stole the ribbon: risu, a squirrel!" },
      { word: "ルス", reading: "rusu", meaning: "absence / not at home",
        hook: "ru-su — running legs, empty house: rusu, not at home!" },
      { word: "レタス", reading: "retasu", meaning: "lettuce",
        hook: "re-ta-su — recline on a leaf: retasu, lettuce!" },
      { word: "ロク", reading: "roku", meaning: "six",
        hook: "ro-ku — the robot counts six: roku, six!" },
      { word: "ライチ", reading: "raichi", meaning: "lychee",
        hook: "ra-i-chi — sweet lychee: raichi, lychee!" },
      { word: "ライト", reading: "raito", meaning: "light",
        hook: "ra-i-to — switch on the light: raito, light!" },
      { word: "リカ", reading: "rika", meaning: "science",
        hook: "ri-ka — science class: rika, science!" },
      { word: "リク", reading: "riku", meaning: "land",
        hook: "ri-ku — land, not sea: riku, land!" },
      { word: "ルリ", reading: "ruri", meaning: "lapis lazuli",
        hook: "ru-ri — deep blue lapis: ruri, lapis lazuli!" },
      { word: "ルイ", reading: "rui", meaning: "kind / type",
        hook: "ru-i — what kind is it: rui, a kind!" },
      { word: "レイ", reading: "rei", meaning: "zero",
        hook: "re-i — zero, nothing there: rei, zero!" },
      { word: "レキシ", reading: "rekishi", meaning: "history",
        hook: "re-ki-shi — long, long history: rekishi, history!" },
      { word: "ロウソク", reading: "rousoku", meaning: "candle",
        hook: "ro-u-so-ku — light the candle: rousoku, a candle!" },
      { word: "ロウカ", reading: "rouka", meaning: "corridor",
        hook: "ro-u-ka — down the corridor: rouka, a corridor!" }
    ]
  },
  "can-you-read-these-5-katakana-words-vocabulary-set-9": {
    lead: true,
    title: "Now your turn — the extended Set 9 reading quiz",
    intro:
      "The reel had 5 words — the website version has 15! Words 1–5 are the ones from the reel; words 6–15 are 10 bonus words you can only find here, still using only the 114 characters you know — the 71 hiragana plus the 43 katakana vowels, K-row, S-row, T-row, N-row, H-row, M-row, Y-row and R-row. One quick tongue tap hides inside every word tonight — never the English R! Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "ヨル", reading: "yoru", meaning: "night",
        hook: "yo-ru — the moon is up: yoru, night!" },
      { word: "ソラ", reading: "sora", meaning: "sky",
        hook: "so-ra — look up at the sky: sora!" },
      { word: "サル", reading: "saru", meaning: "monkey",
        hook: "sa-ru — a monkey stole the banana: saru!" },
      { word: "トリ", reading: "tori", meaning: "bird",
        hook: "to-ri — a bird is singing: tori!" },
      { word: "モリ", reading: "mori", meaning: "forest",
        hook: "mo-ri — tall trees all around: mori, a forest!" },
      { word: "ハル", reading: "haru", meaning: "spring",
        hook: "ha-ru — spring flowers open: haru!" },
      { word: "テラ", reading: "tera", meaning: "temple",
        hook: "te-ra — a quiet temple: tera!" },
      { word: "ムラ", reading: "mura", meaning: "village",
        hook: "mu-ra — a small village: mura!" },
      { word: "ユリ", reading: "yuri", meaning: "lily",
        hook: "yu-ri — a white lily: yuri!" },
      { word: "アリ", reading: "ari", meaning: "ant",
        hook: "a-ri — a tiny ant: ari!" },
      { word: "ツル", reading: "tsuru", meaning: "crane",
        hook: "tsu-ru — a crane takes off: tsuru!" },
      { word: "トロ", reading: "toro", meaning: "fatty tuna",
        hook: "to-ro — fatty tuna sushi: toro!" },
      { word: "コレ", reading: "kore", meaning: "this",
        hook: "ko-re — this one, here: kore!" },
      { word: "ソレ", reading: "sore", meaning: "that",
        hook: "so-re — that one, over there: sore!" },
      { word: "ライフ", reading: "raifu", meaning: "life",
        hook: "ra-i-fu — life is good: raifu!" }
    ]
  },
  "learn-the-w-row-katakana-lesson-10": {
    title: "Now your turn — the W-row katakana practice quiz",
    intro:
      "You just learned the last three katakana — ワ ヲ ン. Wi and we retired, ヲ is written wo but said o, and ン hums a full beat at the end of words! All 46 basic katakana are yours now. Words 1–5 are this lesson's first W-row words; words 6–15 are bonus words you can only find here. Every word contains ワ or ン. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "ワニ", reading: "wani", meaning: "crocodile",
        hook: "wa-ni — the flag waves, snap! wani, a crocodile!" },
      { word: "ワカメ", reading: "wakame", meaning: "seaweed",
        hook: "wa-ka-me — seaweed in the soup: wakame, seaweed!" },
      { word: "レモン", reading: "remon", meaning: "lemon",
        hook: "re-mo-n — sour! remon, a lemon!" },
      { word: "ミカン", reading: "mikan", meaning: "mandarin orange",
        hook: "mi-ka-n — peel it sweet: mikan, a mandarin orange!" },
      { word: "ニホン", reading: "nihon", meaning: "Japan",
        hook: "ni-ho-n — the country we're learning in: nihon, Japan!" },
      { word: "ワタ", reading: "wata", meaning: "cotton",
        hook: "wa-ta — soft and white: wata, cotton!" },
      { word: "カワ", reading: "kawa", meaning: "river",
        hook: "ka-wa — water winding to the sea: kawa, a river!" },
      { word: "ワシ", reading: "washi", meaning: "eagle",
        hook: "wa-shi — big wings overhead: washi, an eagle!" },
      { word: "ハワイ", reading: "hawai", meaning: "Hawaii",
        hook: "ha-wa-i — island holiday: hawai, Hawaii!" },
      { word: "ホン", reading: "hon", meaning: "book",
        hook: "ho-n — pages to read: hon, a book!" },
      { word: "サン", reading: "san", meaning: "three",
        hook: "sa-n — one, two, three: san, three!" },
      { word: "ライオン", reading: "raion", meaning: "lion",
        hook: "ra-i-o-n — king of the animals: raion, a lion!" },
      { word: "リモコン", reading: "rimokon", meaning: "remote control",
        hook: "ri-mo-ko-n — click, change the channel: rimokon, a remote!" },
      { word: "メロン", reading: "meron", meaning: "melon",
        hook: "me-ro-n — sweet and round: meron, a melon!" },
      { word: "レストラン", reading: "resutoran", meaning: "restaurant",
        hook: "re-su-to-ra-n — let's eat out: resutoran, a restaurant!" }
    ]
  },
  "can-you-read-these-5-katakana-words-vocabulary-set-10": {
    lead: true,
    title: "Now your turn — the extended Set 10 reading quiz",
    intro:
      "The reel had 5 words — the website version has 15! Words 1–5 are the ones from the reel; words 6–15 are 10 bonus words you can only find here, still using only the 117 characters you know — the 71 hiragana plus all 46 basic katakana, the whole chart at last. The W-row's ワ and ン hum inside every word tonight! Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "ワタシ", reading: "watashi", meaning: "I / me",
        hook: "wa-ta-shi — that's me: watashi, I!" },
      { word: "センセイ", reading: "sensei", meaning: "teacher",
        hook: "se-n-se-i — bow to the teacher: sensei!" },
      { word: "テンキ", reading: "tenki", meaning: "weather",
        hook: "te-n-ki — sunny today: tenki, the weather!" },
      { word: "シンカンセン", reading: "shinkansen", meaning: "bullet train",
        hook: "shi-n-ka-n-se-n — whoosh, the bullet train: shinkansen!" },
      { word: "ワンワン", reading: "wanwan", meaning: "woof-woof",
        hook: "wa-n-wa-n — a dog says hello: wanwan!" },
      { word: "カワイイ", reading: "kawaii", meaning: "cute",
        hook: "ka-wa-i-i — so cute: kawaii!" },
      { word: "ワクワク", reading: "wakuwaku", meaning: "excited",
        hook: "wa-ku-wa-ku — heart thumping: wakuwaku, excited!" },
      { word: "ワラウ", reading: "warau", meaning: "to laugh",
        hook: "wa-ra-u — ha ha: warau, to laugh!" },
      { word: "ワカル", reading: "wakaru", meaning: "to understand",
        hook: "wa-ka-ru — now I get it: wakaru!" },
      { word: "コンヤ", reading: "konya", meaning: "tonight",
        hook: "ko-n-ya — see you tonight: konya!" },
      { word: "アンナイ", reading: "annai", meaning: "information / guide",
        hook: "a-n-na-i — ask at the guide desk: annai!" },
      { word: "トンネル", reading: "tonneru", meaning: "tunnel",
        hook: "to-n-ne-ru — through the tunnel: tonneru!" },
      { word: "フランス", reading: "furansu", meaning: "France",
        hook: "fu-ra-n-su — bonjour: furansu, France!" },
      { word: "サイン", reading: "sain", meaning: "sign",
        hook: "sa-i-n — read the sign: sain!" },
      { word: "インク", reading: "inku", meaning: "ink",
        hook: "i-n-ku — pen ink: inku!" }
    ]
  },
  "learn-the-g-row-katakana-lesson-11": {
    title: "Now your turn — the G-row katakana practice quiz",
    intro:
      "You just learned dakuten — two little marks switch the K-row voice on: ガギグゲゴ! Quiet ka, buzzing ga. Words 1–5 are this lesson's first G-row words; words 6–15 are bonus words you can only find here. Every word contains a G-row letter. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "ガス", reading: "gasu", meaning: "gas",
        hook: "ga-su — hiss! gasu, gas!" },
      { word: "カギ", reading: "kagi", meaning: "key",
        hook: "ka-gi — turn it, click: kagi, a key!" },
      { word: "グミ", reading: "gumi", meaning: "gummy candy",
        hook: "gu-mi — chewy and sweet: gumi, gummy candy!" },
      { word: "ゲタ", reading: "geta", meaning: "wooden clogs",
        hook: "ge-ta — clip-clop: geta, wooden clogs!" },
      { word: "ゴリラ", reading: "gorira", meaning: "gorilla",
        hook: "go-ri-ra — big and strong: gorira, a gorilla!" },
      { word: "ウサギ", reading: "usagi", meaning: "rabbit",
        hook: "u-sa-gi — hop, hop: usagi, a rabbit!" },
      { word: "ネギ", reading: "negi", meaning: "spring onion",
        hook: "ne-gi — green and crunchy: negi, spring onion!" },
      { word: "ヒゲ", reading: "hige", meaning: "moustache / beard",
        hook: "hi-ge — a fine moustache: hige!" },
      { word: "カゴ", reading: "kago", meaning: "basket",
        hook: "ka-go — carry it in a basket: kago!" },
      { word: "タマゴ", reading: "tamago", meaning: "egg",
        hook: "ta-ma-go — crack it open: tamago, an egg!" },
      { word: "リンゴ", reading: "ringo", meaning: "apple",
        hook: "ri-n-go — red and round: ringo, an apple!" },
      { word: "イチゴ", reading: "ichigo", meaning: "strawberry",
        hook: "i-chi-go — sweet and red: ichigo, a strawberry!" },
      { word: "ゴマ", reading: "goma", meaning: "sesame",
        hook: "go-ma — tiny seeds: goma, sesame!" },
      { word: "ゴハン", reading: "gohan", meaning: "cooked rice / a meal",
        hook: "go-ha-n — time to eat: gohan, rice!" },
      { word: "カガミ", reading: "kagami", meaning: "mirror",
        hook: "ka-ga-mi — see yourself: kagami, a mirror!" }
    ]
  },
  "can-you-read-these-5-katakana-words-vocabulary-set-11": {
    lead: true,
    title: "Now your turn — the extended Set 11 reading quiz",
    intro:
      "The reel had 5 words — the website version has 15! Words 1–5 are the ones from the reel; words 6–15 are 10 bonus words you can only find here, still using only the 122 characters you know — the 71 hiragana plus the 46 basic katakana and the buzzing G-row. A G-row letter hides inside every word tonight! Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "ハガキ", reading: "hagaki", meaning: "postcard",
        hook: "ha-ga-ki — pop it in the post: hagaki, a postcard!" },
      { word: "ギン", reading: "gin", meaning: "silver",
        hook: "gi-n — shiny silver: gin!" },
      { word: "カグ", reading: "kagu", meaning: "furniture",
        hook: "ka-gu — lift the sofa: kagu, furniture!" },
      { word: "ゲンキ", reading: "genki", meaning: "healthy / energetic",
        hook: "ge-n-ki — full of energy: genki!" },
      { word: "ゴミ", reading: "gomi", meaning: "rubbish / trash",
        hook: "go-mi — take the rubbish out: gomi!" },
      { word: "スゴイ", reading: "sugoi", meaning: "amazing / great",
        hook: "su-go-i — wow, amazing: sugoi!" },
      { word: "メガネ", reading: "megane", meaning: "glasses",
        hook: "me-ga-ne — put your glasses on: megane!" },
      { word: "マンガ", reading: "manga", meaning: "manga / comics",
        hook: "ma-n-ga — read the manga: manga!" },
      { word: "ガラス", reading: "garasu", meaning: "glass",
        hook: "ga-ra-su — careful, glass: garasu!" },
      { word: "ガクセイ", reading: "gakusei", meaning: "student",
        hook: "ga-ku-se-i — a student with a backpack: gakusei!" },
      { word: "ガイコク", reading: "gaikoku", meaning: "foreign country",
        hook: "ga-i-ko-ku — a foreign country: gaikoku!" },
      { word: "ヒガシ", reading: "higashi", meaning: "east",
        hook: "hi-ga-shi — the sun rises in the east: higashi!" },
      { word: "ナガイ", reading: "nagai", meaning: "long",
        hook: "na-ga-i — so long: nagai!" },
      { word: "ゴゴ", reading: "gogo", meaning: "afternoon",
        hook: "go-go — see you in the afternoon: gogo!" },
      { word: "ゲンカン", reading: "genkan", meaning: "entrance hall",
        hook: "ge-n-ka-n — shoes off at the entrance: genkan!" }
    ]
  },
  "learn-the-z-row-katakana-lesson-12": {
    title: "Now your turn — the Z-row katakana practice quiz",
    intro:
      "You just learned dakuten part 2 — two little marks switch the S-row voice on: ザジズゼゾ! Quiet sa, buzzing za — and ji is not zi. Words 1–5 are this lesson's first Z-row words; words 6–15 are bonus words you can only find here. Every word contains a Z-row letter. Type the romaji reading for each word, then press Check. Open the answers only when you're done!",
    items: [
      { word: "ザル", reading: "zaru", meaning: "bamboo colander / strainer",
        hook: "za-ru — drip, drip: zaru, a bamboo strainer!" },
      { word: "ニジ", reading: "niji", meaning: "rainbow",
        hook: "ni-ji — colours in the sky: niji, a rainbow!" },
      { word: "ミズ", reading: "mizu", meaning: "water",
        hook: "mi-zu — splash! mizu, water!" },
      { word: "カゼ", reading: "kaze", meaning: "wind",
        hook: "ka-ze — whoosh! kaze, wind!" },
      { word: "ゾウ", reading: "zou", meaning: "elephant",
        hook: "zo-u — so big! zou, an elephant!" },
      { word: "フジ", reading: "fuji", meaning: "Mount Fuji",
        hook: "fu-ji — tall and snowy: Fuji, Mount Fuji!" },
      { word: "アジ", reading: "aji", meaning: "horse mackerel",
        hook: "a-ji — a silvery fish: aji, horse mackerel!" },
      { word: "モジ", reading: "moji", meaning: "letter / character",
        hook: "mo-ji — read the letters: moji, a character!" },
      { word: "スズ", reading: "suzu", meaning: "bell",
        hook: "su-zu — ring, ring: suzu, a bell!" },
      { word: "カズ", reading: "kazu", meaning: "number",
        hook: "ka-zu — count them: kazu, a number!" },
      { word: "ナゼ", reading: "naze", meaning: "why",
        hook: "na-ze — why, why? naze, why!" },
      { word: "ゼロ", reading: "zero", meaning: "zero",
        hook: "ze-ro — nothing at all: zero, zero!" },
      { word: "カゾク", reading: "kazoku", meaning: "family",
        hook: "ka-zo-ku — everyone together: kazoku, family!" },
      { word: "サザエ", reading: "sazae", meaning: "turban shell",
        hook: "sa-za-e — a swirly shell: sazae, a turban shell!" },
      { word: "ジカン", reading: "jikan", meaning: "time",
        hook: "ji-kan — tick, tock: jikan, time!" }
    ]
  }
};
