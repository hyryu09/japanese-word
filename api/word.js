// /api/word 로 접속하면 일본어 단어를 랜덤으로 하나 돌려줘요.
//   ?level=1|2|3   난이도 (1 기초, 2 중급, 3 함정/특수 읽기). 없으면 전체
//   ?type=sino     한국 한자어와 비슷한 단어만
//   ?quiz=1        읽는 법 4지선다(choices)를 같이 돌려줌
const words = [
  // ── 레벨 1: 기초 ──
  { level: 1, kanji: "学校", reading: "がっこう", romaji: "gakkou", meaning: "학교", hanja: "학교" },
  { level: 1, kanji: "先生", reading: "せんせい", romaji: "sensei", meaning: "선생님", hanja: "선생" },
  { level: 1, kanji: "学生", reading: "がくせい", romaji: "gakusei", meaning: "학생", hanja: "학생" },
  { level: 1, kanji: "大学", reading: "だいがく", romaji: "daigaku", meaning: "대학", hanja: "대학" },
  { level: 1, kanji: "日本", reading: "にほん", romaji: "nihon", meaning: "일본", hanja: "일본" },
  { level: 1, kanji: "韓国", reading: "かんこく", romaji: "kankoku", meaning: "한국", hanja: "한국" },
  { level: 1, kanji: "電話", reading: "でんわ", romaji: "denwa", meaning: "전화", hanja: "전화" },
  { level: 1, kanji: "時間", reading: "じかん", romaji: "jikan", meaning: "시간", hanja: "시간" },
  { level: 1, kanji: "音楽", reading: "おんがく", romaji: "ongaku", meaning: "음악", hanja: "음악" },
  { level: 1, kanji: "映画", reading: "えいが", romaji: "eiga", meaning: "영화", hanja: "영화" },
  { level: 1, kanji: "天気", reading: "てんき", romaji: "tenki", meaning: "날씨", hanja: "천기" },
  { level: 1, kanji: "水", reading: "みず", romaji: "mizu", meaning: "물" },
  { level: 1, kanji: "山", reading: "やま", romaji: "yama", meaning: "산" },
  { level: 1, kanji: "川", reading: "かわ", romaji: "kawa", meaning: "강" },
  { level: 1, kanji: "人", reading: "ひと", romaji: "hito", meaning: "사람" },
  { level: 1, kanji: "今日", reading: "きょう", romaji: "kyou", meaning: "오늘" },
  { level: 1, kanji: "明日", reading: "あした", romaji: "ashita", meaning: "내일" },
  { level: 1, kanji: "友達", reading: "ともだち", romaji: "tomodachi", meaning: "친구" },
  { level: 1, kanji: "食べる", reading: "たべる", romaji: "taberu", meaning: "먹다" },
  { level: 1, kanji: "飲む", reading: "のむ", romaji: "nomu", meaning: "마시다" },
  { level: 1, kanji: "見る", reading: "みる", romaji: "miru", meaning: "보다" },
  { level: 1, kanji: "行く", reading: "いく", romaji: "iku", meaning: "가다" },
  { level: 1, kanji: "大きい", reading: "おおきい", romaji: "ookii", meaning: "크다" },
  { level: 1, kanji: "小さい", reading: "ちいさい", romaji: "chiisai", meaning: "작다" },
  { level: 1, kanji: "新しい", reading: "あたらしい", romaji: "atarashii", meaning: "새롭다" },
  { level: 1, kanji: "本", reading: "ほん", romaji: "hon", meaning: "책" },
  { level: 1, kanji: "車", reading: "くるま", romaji: "kuruma", meaning: "자동차" },
  { level: 1, kanji: "駅", reading: "えき", romaji: "eki", meaning: "역" },
  { level: 1, kanji: "犬", reading: "いぬ", romaji: "inu", meaning: "개" },
  { level: 1, kanji: "猫", reading: "ねこ", romaji: "neko", meaning: "고양이" },
  { level: 1, kanji: "名前", reading: "なまえ", romaji: "namae", meaning: "이름" },

  // ── 레벨 2: 중급 (한자어가 많아서 한자를 알면 유리) ──
  { level: 2, kanji: "経験", reading: "けいけん", romaji: "keiken", meaning: "경험", hanja: "경험" },
  { level: 2, kanji: "準備", reading: "じゅんび", romaji: "junbi", meaning: "준비", hanja: "준비" },
  { level: 2, kanji: "説明", reading: "せつめい", romaji: "setsumei", meaning: "설명", hanja: "설명" },
  { level: 2, kanji: "質問", reading: "しつもん", romaji: "shitsumon", meaning: "질문", hanja: "질문" },
  { level: 2, kanji: "紹介", reading: "しょうかい", romaji: "shoukai", meaning: "소개", hanja: "소개" },
  { level: 2, kanji: "連絡", reading: "れんらく", romaji: "renraku", meaning: "연락", hanja: "연락" },
  { level: 2, kanji: "予約", reading: "よやく", romaji: "yoyaku", meaning: "예약", hanja: "예약" },
  { level: 2, kanji: "旅行", reading: "りょこう", romaji: "ryokou", meaning: "여행", hanja: "여행" },
  { level: 2, kanji: "練習", reading: "れんしゅう", romaji: "renshuu", meaning: "연습", hanja: "연습" },
  { level: 2, kanji: "会議", reading: "かいぎ", romaji: "kaigi", meaning: "회의", hanja: "회의" },
  { level: 2, kanji: "運動", reading: "うんどう", romaji: "undou", meaning: "운동", hanja: "운동" },
  { level: 2, kanji: "季節", reading: "きせつ", romaji: "kisetsu", meaning: "계절", hanja: "계절" },
  { level: 2, kanji: "空港", reading: "くうこう", romaji: "kuukou", meaning: "공항", hanja: "공항" },
  { level: 2, kanji: "趣味", reading: "しゅみ", romaji: "shumi", meaning: "취미", hanja: "취미" },
  { level: 2, kanji: "約束", reading: "やくそく", romaji: "yakusoku", meaning: "약속", hanja: "약속" },
  { level: 2, kanji: "洗濯", reading: "せんたく", romaji: "sentaku", meaning: "빨래", hanja: "세탁" },
  { level: 2, kanji: "勉強", reading: "べんきょう", romaji: "benkyou", meaning: "공부" },
  { level: 2, kanji: "部屋", reading: "へや", romaji: "heya", meaning: "방" },
  { level: 2, kanji: "引っ越し", reading: "ひっこし", romaji: "hikkoshi", meaning: "이사" },

  // ── 레벨 3: 함정 단어 (특수한 읽기, 한자만으로는 못 읽음) ──
  { level: 3, kanji: "大人", reading: "おとな", romaji: "otona", meaning: "어른", tip: "大(おお)+人(ひと)로 읽는 게 아니라 통째로 おとな예요." },
  { level: 3, kanji: "今朝", reading: "けさ", romaji: "kesa", meaning: "오늘 아침", tip: "今(きょう)가 아니라 けさ로 읽는 특수 읽기예요." },
  { level: 3, kanji: "昨日", reading: "きのう", romaji: "kinou", meaning: "어제", tip: "昨(사쿠)+日(니치)가 아니라 きのう. 통째로 외워요." },
  { level: 3, kanji: "今年", reading: "ことし", romaji: "kotoshi", meaning: "올해", tip: "今(こ)+年(とし). 이 단어만의 읽기예요." },
  { level: 3, kanji: "一人", reading: "ひとり", romaji: "hitori", meaning: "한 명", tip: "一(いち)人(にん)이 아니라 ひとり. 二人(ふたり)도 같은 규칙이에요." },
  { level: 3, kanji: "二人", reading: "ふたり", romaji: "futari", meaning: "두 명", tip: "二(に)人(にん)이 아니라 ふたり예요." },
  { level: 3, kanji: "果物", reading: "くだもの", romaji: "kudamono", meaning: "과일", tip: "果(か)+物(もつ)가 아니라 훈독 くだもの예요." },
  { level: 3, kanji: "眼鏡", reading: "めがね", romaji: "megane", meaning: "안경", tip: "眼鏡(안경)은 한국어와 같은 한자인데 읽는 법이 완전히 달라요." },
  { level: 3, kanji: "時計", reading: "とけい", romaji: "tokei", meaning: "시계", tip: "時計(시계)도 한자는 같지만 읽는 법은 とけい예요." },
  { level: 3, kanji: "景色", reading: "けしき", romaji: "keshiki", meaning: "경치", tip: "景(けい)色(しょく)가 아니라 けしき로 읽어요." },
  { level: 3, kanji: "下手", reading: "へた", romaji: "heta", meaning: "서투르다", tip: "下(した)手(て)가 아니라 へた. 반대말은 上手(じょうず)예요." },
  { level: 3, kanji: "上手", reading: "じょうず", romaji: "jouzu", meaning: "잘하다", tip: "上手는 じょうず로 읽어요. 반대말은 下手(へた)예요." },
  { level: 3, kanji: "迷子", reading: "まいご", romaji: "maigo", meaning: "미아", tip: "迷(まよ)子(こ)가 아니라 まいご예요." },
  { level: 3, kanji: "三日", reading: "みっか", romaji: "mikka", meaning: "3일", tip: "날짜는 규칙이 불규칙해요. 三日=みっか, 四日=よっか." },
  { level: 3, kanji: "二十歳", reading: "はたち", romaji: "hatachi", meaning: "스무 살", tip: "二十(にじゅう)歳(さい)가 아니라 はたち로 읽는 특수 읽기예요." },
  { level: 3, kanji: "大丈夫", reading: "だいじょうぶ", romaji: "daijoubu", meaning: "괜찮다", tip: "한국어 '대장부'와 같은 한자지만 뜻은 '괜찮다'예요." },
  { level: 3, kanji: "梅雨", reading: "つゆ", romaji: "tsuyu", meaning: "장마", tip: "梅雨는 우리말 '매우'가 아니라 つゆ로 읽어요." },
];

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

module.exports = (req, res) => {
  const q = req.query || {};
  const level = parseInt(q.level, 10);
  let list = words;
  if ([1, 2, 3].includes(level)) list = list.filter(w => w.level === level);
  if (q.type === "sino") list = list.filter(w => w.hanja);
  if (list.length === 0) list = words;

  const pick = list[Math.floor(Math.random() * list.length)];
  const out = { ...pick, sino: !!pick.hanja };

  if (q.quiz === "1") {
    const pool = words.filter(w => w.reading !== pick.reading);
    const wrong = shuffle(pool).slice(0, 3).map(w => w.reading);
    out.choices = shuffle([pick.reading, ...wrong]);
  }

  res.setHeader("Access-Control-Allow-Origin", "*");
  res.status(200).json(out);
};
