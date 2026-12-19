// /api/word 로 접속하면 일본어 단어를 랜덤으로 하나 돌려줘요.
// /api/word?type=sino  → 한국 한자어와 비슷한 단어만
const words = [
  // 한국 한자어와 연결되는 단어 (sino: true)
  { kanji: "学校", reading: "がっこう", romaji: "gakkou", meaning: "학교", hanja: "학교", sino: true },
  { kanji: "先生", reading: "せんせい", romaji: "sensei", meaning: "선생님", hanja: "선생", sino: true },
  { kanji: "学生", reading: "がくせい", romaji: "gakusei", meaning: "학생", hanja: "학생", sino: true },
  { kanji: "大学", reading: "だいがく", romaji: "daigaku", meaning: "대학", hanja: "대학", sino: true },
  { kanji: "日本", reading: "にほん", romaji: "nihon", meaning: "일본", hanja: "일본", sino: true },
  { kanji: "韓国", reading: "かんこく", romaji: "kankoku", meaning: "한국", hanja: "한국", sino: true },
  { kanji: "電話", reading: "でんわ", romaji: "denwa", meaning: "전화", hanja: "전화", sino: true },
  { kanji: "時間", reading: "じかん", romaji: "jikan", meaning: "시간", hanja: "시간", sino: true },
  { kanji: "音楽", reading: "おんがく", romaji: "ongaku", meaning: "음악", hanja: "음악", sino: true },
  { kanji: "映画", reading: "えいが", romaji: "eiga", meaning: "영화", hanja: "영화", sino: true },
  { kanji: "天気", reading: "てんき", romaji: "tenki", meaning: "날씨", hanja: "천기", sino: true },
  // 기초 단어
  { kanji: "水", reading: "みず", romaji: "mizu", meaning: "물", sino: false },
  { kanji: "山", reading: "やま", romaji: "yama", meaning: "산", sino: false },
  { kanji: "川", reading: "かわ", romaji: "kawa", meaning: "강", sino: false },
  { kanji: "人", reading: "ひと", romaji: "hito", meaning: "사람", sino: false },
  { kanji: "今日", reading: "きょう", romaji: "kyou", meaning: "오늘", sino: false },
  { kanji: "明日", reading: "あした", romaji: "ashita", meaning: "내일", sino: false },
  { kanji: "友達", reading: "ともだち", romaji: "tomodachi", meaning: "친구", sino: false },
  { kanji: "食べる", reading: "たべる", romaji: "taberu", meaning: "먹다", sino: false },
  { kanji: "飲む", reading: "のむ", romaji: "nomu", meaning: "마시다", sino: false },
  { kanji: "見る", reading: "みる", romaji: "miru", meaning: "보다", sino: false },
  { kanji: "行く", reading: "いく", romaji: "iku", meaning: "가다", sino: false },
  { kanji: "大きい", reading: "おおきい", romaji: "ookii", meaning: "크다", sino: false },
  { kanji: "小さい", reading: "ちいさい", romaji: "chiisai", meaning: "작다", sino: false },
  { kanji: "新しい", reading: "あたらしい", romaji: "atarashii", meaning: "새롭다", sino: false },
  { kanji: "本", reading: "ほん", romaji: "hon", meaning: "책", sino: false },
  { kanji: "車", reading: "くるま", romaji: "kuruma", meaning: "자동차", sino: false },
  { kanji: "駅", reading: "えき", romaji: "eki", meaning: "역", sino: false },
  { kanji: "犬", reading: "いぬ", romaji: "inu", meaning: "개", sino: false },
  { kanji: "猫", reading: "ねこ", romaji: "neko", meaning: "고양이", sino: false },
  { kanji: "名前", reading: "なまえ", romaji: "namae", meaning: "이름", sino: false },
];

module.exports = (req, res) => {
  const type = req.query && req.query.type;           // 주소의 ?type=sino 값
  const list = type === "sino" ? words.filter(w => w.sino) : words;
  const pick = list[Math.floor(Math.random() * list.length)];
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.status(200).json(pick);
};
