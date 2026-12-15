export interface DictEntry {
  id: string;
  simplified: string;
  traditional: string;
  pinyin: string;        // e.g. "nǐ hǎo"
  pinyinRaw: string;     // e.g. "ni3 hao3" for search
  hsk: number | null;    // 1-6, null = not in HSK
  partOfSpeech: string[];
  definitions: string[];
  examples: { zh: string; pinyin: string; en: string }[];
  tags: string[];
}

export const DICTIONARY: DictEntry[] = [
  {
    id: "ni-hao",
    simplified: "你好",
    traditional: "你好",
    pinyin: "nǐ hǎo",
    pinyinRaw: "ni3 hao3",
    hsk: 1,
    partOfSpeech: ["phrase"],
    definitions: ["Hello", "Hi", "How are you?"],
    examples: [
      { zh: "你好，很高兴认识你。", pinyin: "Nǐ hǎo, hěn gāoxìng rènshi nǐ.", en: "Hello, nice to meet you." },
    ],
    tags: ["greeting"],
  },
  {
    id: "xie-xie",
    simplified: "谢谢",
    traditional: "謝謝",
    pinyin: "xiè xie",
    pinyinRaw: "xie4 xie",
    hsk: 1,
    partOfSpeech: ["verb", "phrase"],
    definitions: ["Thank you", "Thanks"],
    examples: [
      { zh: "谢谢你的帮助。", pinyin: "Xiè xie nǐ de bāngzhù.", en: "Thank you for your help." },
    ],
    tags: ["greeting", "polite"],
  },
  {
    id: "ai",
    simplified: "爱",
    traditional: "愛",
    pinyin: "ài",
    pinyinRaw: "ai4",
    hsk: 2,
    partOfSpeech: ["verb", "noun"],
    definitions: ["to love", "love", "affection"],
    examples: [
      { zh: "我爱你。", pinyin: "Wǒ ài nǐ.", en: "I love you." },
      { zh: "她对音乐有很深的爱。", pinyin: "Tā duì yīnyuè yǒu hěn shēn de ài.", en: "She has a deep love for music." },
    ],
    tags: ["emotion"],
  },
  {
    id: "chi-fan",
    simplified: "吃饭",
    traditional: "吃飯",
    pinyin: "chī fàn",
    pinyinRaw: "chi1 fan4",
    hsk: 1,
    partOfSpeech: ["verb"],
    definitions: ["to eat (a meal)", "to have a meal"],
    examples: [
      { zh: "你吃饭了吗？", pinyin: "Nǐ chī fàn le ma?", en: "Have you eaten yet?" },
      { zh: "我们一起去吃饭吧。", pinyin: "Wǒmen yīqǐ qù chī fàn ba.", en: "Let's go eat together." },
    ],
    tags: ["food", "daily life"],
  },
  {
    id: "peng-you",
    simplified: "朋友",
    traditional: "朋友",
    pinyin: "péng yǒu",
    pinyinRaw: "peng2 you3",
    hsk: 1,
    partOfSpeech: ["noun"],
    definitions: ["friend", "companion"],
    examples: [
      { zh: "他是我最好的朋友。", pinyin: "Tā shì wǒ zuì hǎo de péngyǒu.", en: "He is my best friend." },
    ],
    tags: ["social"],
  },
  {
    id: "xue-xi",
    simplified: "学习",
    traditional: "學習",
    pinyin: "xué xí",
    pinyinRaw: "xue2 xi2",
    hsk: 2,
    partOfSpeech: ["verb", "noun"],
    definitions: ["to study", "to learn", "learning"],
    examples: [
      { zh: "我每天学习中文。", pinyin: "Wǒ měitiān xuéxí Zhōngwén.", en: "I study Chinese every day." },
    ],
    tags: ["education"],
  },
  {
    id: "zhong-guo",
    simplified: "中国",
    traditional: "中國",
    pinyin: "Zhōng guó",
    pinyinRaw: "zhong1 guo2",
    hsk: 1,
    partOfSpeech: ["proper noun"],
    definitions: ["China"],
    examples: [
      { zh: "中国是一个历史悠久的国家。", pinyin: "Zhōngguó shì yīgè lìshǐ yōujiǔ de guójiā.", en: "China is a country with a long history." },
    ],
    tags: ["geography"],
  },
  {
    id: "mei-tian",
    simplified: "每天",
    traditional: "每天",
    pinyin: "měi tiān",
    pinyinRaw: "mei3 tian1",
    hsk: 2,
    partOfSpeech: ["adverb"],
    definitions: ["every day", "daily"],
    examples: [
      { zh: "我每天早上跑步。", pinyin: "Wǒ měitiān zǎoshang pǎobù.", en: "I run every morning." },
    ],
    tags: ["time"],
  },
  {
    id: "gong-zuo",
    simplified: "工作",
    traditional: "工作",
    pinyin: "gōng zuò",
    pinyinRaw: "gong1 zuo4",
    hsk: 2,
    partOfSpeech: ["noun", "verb"],
    definitions: ["work", "job", "to work"],
    examples: [
      { zh: "你在哪里工作？", pinyin: "Nǐ zài nǎlǐ gōngzuò?", en: "Where do you work?" },
      { zh: "这份工作很有意思。", pinyin: "Zhè fèn gōngzuò hěn yǒu yìsi.", en: "This job is very interesting." },
    ],
    tags: ["career"],
  },
  {
    id: "mei-guo",
    simplified: "美国",
    traditional: "美國",
    pinyin: "Měi guó",
    pinyinRaw: "mei3 guo2",
    hsk: 2,
    partOfSpeech: ["proper noun"],
    definitions: ["United States of America", "America"],
    examples: [
      { zh: "她在美国学习。", pinyin: "Tā zài Měiguó xuéxí.", en: "She studies in America." },
    ],
    tags: ["geography"],
  },
  {
    id: "shui",
    simplified: "水",
    traditional: "水",
    pinyin: "shuǐ",
    pinyinRaw: "shui3",
    hsk: 1,
    partOfSpeech: ["noun"],
    definitions: ["water"],
    examples: [
      { zh: "请给我一杯水。", pinyin: "Qǐng gěi wǒ yī bēi shuǐ.", en: "Please give me a glass of water." },
    ],
    tags: ["food", "nature"],
  },
  {
    id: "ren",
    simplified: "人",
    traditional: "人",
    pinyin: "rén",
    pinyinRaw: "ren2",
    hsk: 1,
    partOfSpeech: ["noun"],
    definitions: ["person", "people", "human being"],
    examples: [
      { zh: "这里有很多人。", pinyin: "Zhèlǐ yǒu hěn duō rén.", en: "There are many people here." },
    ],
    tags: ["basic"],
  },
  {
    id: "da",
    simplified: "大",
    traditional: "大",
    pinyin: "dà",
    pinyinRaw: "da4",
    hsk: 1,
    partOfSpeech: ["adjective"],
    definitions: ["big", "large", "great"],
    examples: [
      { zh: "这是一座大城市。", pinyin: "Zhè shì yī zuò dà chéngshì.", en: "This is a big city." },
    ],
    tags: ["basic", "size"],
  },
  {
    id: "xiao",
    simplified: "小",
    traditional: "小",
    pinyin: "xiǎo",
    pinyinRaw: "xiao3",
    hsk: 1,
    partOfSpeech: ["adjective"],
    definitions: ["small", "little", "young"],
    examples: [
      { zh: "我有一只小猫。", pinyin: "Wǒ yǒu yī zhī xiǎo māo.", en: "I have a small cat." },
    ],
    tags: ["basic", "size"],
  },
  {
    id: "hao",
    simplified: "好",
    traditional: "好",
    pinyin: "hǎo",
    pinyinRaw: "hao3",
    hsk: 1,
    partOfSpeech: ["adjective", "adverb"],
    definitions: ["good", "well", "fine", "OK"],
    examples: [
      { zh: "这个主意很好。", pinyin: "Zhège zhǔyì hěn hǎo.", en: "This idea is very good." },
    ],
    tags: ["basic"],
  },
  {
    id: "bu",
    simplified: "不",
    traditional: "不",
    pinyin: "bù",
    pinyinRaw: "bu4",
    hsk: 1,
    partOfSpeech: ["adverb"],
    definitions: ["no", "not", "negative marker"],
    examples: [
      { zh: "我不知道。", pinyin: "Wǒ bù zhīdào.", en: "I don't know." },
    ],
    tags: ["basic", "grammar"],
  },
  {
    id: "shi",
    simplified: "是",
    traditional: "是",
    pinyin: "shì",
    pinyinRaw: "shi4",
    hsk: 1,
    partOfSpeech: ["verb"],
    definitions: ["to be", "is", "am", "are"],
    examples: [
      { zh: "我是学生。", pinyin: "Wǒ shì xuésheng.", en: "I am a student." },
    ],
    tags: ["basic", "grammar"],
  },
  {
    id: "you",
    simplified: "有",
    traditional: "有",
    pinyin: "yǒu",
    pinyinRaw: "you3",
    hsk: 1,
    partOfSpeech: ["verb"],
    definitions: ["to have", "there is", "there are", "to exist"],
    examples: [
      { zh: "我有两个孩子。", pinyin: "Wǒ yǒu liǎng gè háizi.", en: "I have two children." },
    ],
    tags: ["basic", "grammar"],
  },
  {
    id: "lai",
    simplified: "来",
    traditional: "來",
    pinyin: "lái",
    pinyinRaw: "lai2",
    hsk: 1,
    partOfSpeech: ["verb"],
    definitions: ["to come", "to arrive"],
    examples: [
      { zh: "请进来。", pinyin: "Qǐng jìn lái.", en: "Please come in." },
    ],
    tags: ["movement"],
  },
  {
    id: "qu",
    simplified: "去",
    traditional: "去",
    pinyin: "qù",
    pinyinRaw: "qu4",
    hsk: 1,
    partOfSpeech: ["verb"],
    definitions: ["to go", "to leave"],
    examples: [
      { zh: "我去学校了。", pinyin: "Wǒ qù xuéxiào le.", en: "I went to school." },
    ],
    tags: ["movement"],
  },
  {
    id: "kan",
    simplified: "看",
    traditional: "看",
    pinyin: "kàn",
    pinyinRaw: "kan4",
    hsk: 1,
    partOfSpeech: ["verb"],
    definitions: ["to look", "to see", "to watch", "to read"],
    examples: [
      { zh: "我喜欢看电影。", pinyin: "Wǒ xǐhuān kàn diànyǐng.", en: "I like watching movies." },
    ],
    tags: ["action"],
  },
  {
    id: "shuo",
    simplified: "说",
    traditional: "說",
    pinyin: "shuō",
    pinyinRaw: "shuo1",
    hsk: 1,
    partOfSpeech: ["verb"],
    definitions: ["to speak", "to say", "to talk"],
    examples: [
      { zh: "你说什么？", pinyin: "Nǐ shuō shénme?", en: "What did you say?" },
    ],
    tags: ["communication"],
  },
  {
    id: "wen-ti",
    simplified: "问题",
    traditional: "問題",
    pinyin: "wèn tí",
    pinyinRaw: "wen4 ti2",
    hsk: 3,
    partOfSpeech: ["noun"],
    definitions: ["question", "problem", "issue"],
    examples: [
      { zh: "这个问题很难。", pinyin: "Zhège wèntí hěn nán.", en: "This problem is very difficult." },
      { zh: "你有什么问题吗？", pinyin: "Nǐ yǒu shénme wèntí ma?", en: "Do you have any questions?" },
    ],
    tags: ["communication"],
  },
  {
    id: "shi-jian",
    simplified: "时间",
    traditional: "時間",
    pinyin: "shí jiān",
    pinyinRaw: "shi2 jian1",
    hsk: 3,
    partOfSpeech: ["noun"],
    definitions: ["time", "period of time"],
    examples: [
      { zh: "我没有时间。", pinyin: "Wǒ méiyǒu shíjiān.", en: "I don't have time." },
    ],
    tags: ["time"],
  },
  {
    id: "jing-ji",
    simplified: "经济",
    traditional: "經濟",
    pinyin: "jīng jì",
    pinyinRaw: "jing1 ji4",
    hsk: 5,
    partOfSpeech: ["noun", "adjective"],
    definitions: ["economy", "economic"],
    examples: [
      { zh: "中国经济发展很快。", pinyin: "Zhōngguó jīngjì fāzhǎn hěn kuài.", en: "China's economy is developing rapidly." },
    ],
    tags: ["finance"],
  },
  {
    id: "wen-hua",
    simplified: "文化",
    traditional: "文化",
    pinyin: "wén huà",
    pinyinRaw: "wen2 hua4",
    hsk: 4,
    partOfSpeech: ["noun"],
    definitions: ["culture", "civilization"],
    examples: [
      { zh: "中国文化博大精深。", pinyin: "Zhōngguó wénhuà bódà jīngshēn.", en: "Chinese culture is profound and extensive." },
    ],
    tags: ["culture"],
  },
  {
    id: "jia-you",
    simplified: "加油",
    traditional: "加油",
    pinyin: "jiā yóu",
    pinyinRaw: "jia1 you2",
    hsk: null,
    partOfSpeech: ["phrase"],
    definitions: ["Come on!", "Keep it up!", "Go for it!", "to refuel (literal)"],
    examples: [
      { zh: "加油！你能做到！", pinyin: "Jiā yóu! Nǐ néng zuò dào!", en: "Come on! You can do it!" },
    ],
    tags: ["encouragement", "colloquial"],
  },
  {
    id: "dui-bu-qi",
    simplified: "对不起",
    traditional: "對不起",
    pinyin: "duì bu qǐ",
    pinyinRaw: "dui4 bu qi3",
    hsk: 1,
    partOfSpeech: ["phrase"],
    definitions: ["I'm sorry", "excuse me", "pardon"],
    examples: [
      { zh: "对不起，我迟到了。", pinyin: "Duìbuqǐ, wǒ chídào le.", en: "I'm sorry, I'm late." },
    ],
    tags: ["polite", "greeting"],
  },
  {
    id: "mei-guan-xi",
    simplified: "没关系",
    traditional: "沒關係",
    pinyin: "méi guān xi",
    pinyinRaw: "mei2 guan1 xi",
    hsk: 2,
    partOfSpeech: ["phrase"],
    definitions: ["it doesn't matter", "never mind", "that's OK"],
    examples: [
      { zh: "没关系，请坐。", pinyin: "Méi guānxi, qǐng zuò.", en: "Never mind, please sit down." },
    ],
    tags: ["polite"],
  },
  {
    id: "zai-jian",
    simplified: "再见",
    traditional: "再見",
    pinyin: "zài jiàn",
    pinyinRaw: "zai4 jian4",
    hsk: 1,
    partOfSpeech: ["phrase"],
    definitions: ["goodbye", "see you again"],
    examples: [
      { zh: "明天见！再见！", pinyin: "Míngtiān jiàn! Zàijiàn!", en: "See you tomorrow! Goodbye!" },
    ],
    tags: ["greeting"],
  },
  {
    id: "ming-tian",
    simplified: "明天",
    traditional: "明天",
    pinyin: "míng tiān",
    pinyinRaw: "ming2 tian1",
    hsk: 1,
    partOfSpeech: ["noun"],
    definitions: ["tomorrow"],
    examples: [
      { zh: "明天我们去爬山。", pinyin: "Míngtiān wǒmen qù páshān.", en: "Tomorrow we'll go hiking." },
    ],
    tags: ["time"],
  },
  {
    id: "jin-tian",
    simplified: "今天",
    traditional: "今天",
    pinyin: "jīn tiān",
    pinyinRaw: "jin1 tian1",
    hsk: 1,
    partOfSpeech: ["noun"],
    definitions: ["today"],
    examples: [
      { zh: "今天天气很好。", pinyin: "Jīntiān tiānqì hěn hǎo.", en: "The weather is very good today." },
    ],
    tags: ["time"],
  },
  {
    id: "tian-qi",
    simplified: "天气",
    traditional: "天氣",
    pinyin: "tiān qì",
    pinyinRaw: "tian1 qi4",
    hsk: 2,
    partOfSpeech: ["noun"],
    definitions: ["weather"],
    examples: [
      { zh: "今天天气怎么样？", pinyin: "Jīntiān tiānqì zěnmeyàng?", en: "What's the weather like today?" },
    ],
    tags: ["nature"],
  },
  {
    id: "xi-huan",
    simplified: "喜欢",
    traditional: "喜歡",
    pinyin: "xǐ huān",
    pinyinRaw: "xi3 huan1",
    hsk: 2,
    partOfSpeech: ["verb"],
    definitions: ["to like", "to be fond of", "to enjoy"],
    examples: [
      { zh: "我喜欢学中文。", pinyin: "Wǒ xǐhuān xué Zhōngwén.", en: "I like learning Chinese." },
    ],
    tags: ["emotion"],
  },
  {
    id: "ke-yi",
    simplified: "可以",
    traditional: "可以",
    pinyin: "kě yǐ",
    pinyinRaw: "ke3 yi3",
    hsk: 2,
    partOfSpeech: ["modal verb"],
    definitions: ["can", "may", "to be allowed to", "OK"],
    examples: [
      { zh: "我可以进来吗？", pinyin: "Wǒ kěyǐ jìn lái ma?", en: "May I come in?" },
    ],
    tags: ["grammar"],
  },
  {
    id: "zhi-dao",
    simplified: "知道",
    traditional: "知道",
    pinyin: "zhī dào",
    pinyinRaw: "zhi1 dao4",
    hsk: 2,
    partOfSpeech: ["verb"],
    definitions: ["to know", "to be aware of"],
    examples: [
      { zh: "你知道他在哪里吗？", pinyin: "Nǐ zhīdào tā zài nǎlǐ ma?", en: "Do you know where he is?" },
    ],
    tags: ["cognition"],
  },
  {
    id: "jue-de",
    simplified: "觉得",
    traditional: "覺得",
    pinyin: "jué de",
    pinyinRaw: "jue2 de",
    hsk: 3,
    partOfSpeech: ["verb"],
    definitions: ["to feel", "to think", "to believe"],
    examples: [
      { zh: "我觉得这个主意不错。", pinyin: "Wǒ juéde zhège zhǔyì bùcuò.", en: "I think this idea is pretty good." },
    ],
    tags: ["cognition", "emotion"],
  },
  {
    id: "yi-si",
    simplified: "意思",
    traditional: "意思",
    pinyin: "yì si",
    pinyinRaw: "yi4 si",
    hsk: 3,
    partOfSpeech: ["noun"],
    definitions: ["meaning", "idea", "fun", "interesting"],
    examples: [
      { zh: "这个词是什么意思？", pinyin: "Zhège cí shì shénme yìsi?", en: "What does this word mean?" },
    ],
    tags: ["language"],
  },
  {
    id: "dian-hua",
    simplified: "电话",
    traditional: "電話",
    pinyin: "diàn huà",
    pinyinRaw: "dian4 hua4",
    hsk: 2,
    partOfSpeech: ["noun"],
    definitions: ["telephone", "phone call"],
    examples: [
      { zh: "我给你打电话。", pinyin: "Wǒ gěi nǐ dǎ diànhuà.", en: "I'll give you a call." },
    ],
    tags: ["technology", "communication"],
  },
  {
    id: "shou-ji",
    simplified: "手机",
    traditional: "手機",
    pinyin: "shǒu jī",
    pinyinRaw: "shou3 ji1",
    hsk: 4,
    partOfSpeech: ["noun"],
    definitions: ["mobile phone", "cell phone"],
    examples: [
      { zh: "我的手机没电了。", pinyin: "Wǒ de shǒujī méi diàn le.", en: "My phone is out of battery." },
    ],
    tags: ["technology"],
  },
  {
    id: "wang-luo",
    simplified: "网络",
    traditional: "網絡",
    pinyin: "wǎng luò",
    pinyinRaw: "wang3 luo4",
    hsk: 5,
    partOfSpeech: ["noun"],
    definitions: ["network", "internet", "web"],
    examples: [
      { zh: "这里的网络很慢。", pinyin: "Zhèlǐ de wǎngluò hěn màn.", en: "The internet here is very slow." },
    ],
    tags: ["technology"],
  },
  {
    id: "piao-liang",
    simplified: "漂亮",
    traditional: "漂亮",
    pinyin: "piào liang",
    pinyinRaw: "piao4 liang",
    hsk: 2,
    partOfSpeech: ["adjective"],
    definitions: ["beautiful", "pretty", "handsome"],
    examples: [
      { zh: "她穿的裙子很漂亮。", pinyin: "Tā chuān de qúnzi hěn piàoliang.", en: "The skirt she's wearing is very pretty." },
    ],
    tags: ["appearance"],
  },
  {
    id: "nan",
    simplified: "难",
    traditional: "難",
    pinyin: "nán",
    pinyinRaw: "nan2",
    hsk: 3,
    partOfSpeech: ["adjective"],
    definitions: ["difficult", "hard", "not easy"],
    examples: [
      { zh: "中文很难学。", pinyin: "Zhōngwén hěn nán xué.", en: "Chinese is very difficult to learn." },
    ],
    tags: ["basic"],
  },
  {
    id: "rong-yi",
    simplified: "容易",
    traditional: "容易",
    pinyin: "róng yì",
    pinyinRaw: "rong2 yi4",
    hsk: 3,
    partOfSpeech: ["adjective"],
    definitions: ["easy", "simple", "likely"],
    examples: [
      { zh: "这道题很容易。", pinyin: "Zhè dào tí hěn róngyì.", en: "This question is very easy." },
    ],
    tags: ["basic"],
  },
];

/** Pinyin as people type it on a phone: no tone marks or numbers, no spaces, ü as v. */
export function plainPinyin(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/u\u0308|u:/g, "v") // ü, with or without a tone mark
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z]/g, "");
}

/** Lower is better: the word itself, then its pinyin, then a meaning, then anything that contains the search. */
function rank(e: DictEntry, q: string, pinyin: string): number {
  if (e.simplified === q || e.traditional === q) return 0;
  const plain = plainPinyin(e.pinyin);
  if (pinyin && plain === pinyin) return 1;
  if (e.definitions.some((d) => d.toLowerCase().replace(/^to /, "") === q.replace(/^to /, ""))) return 2;
  if (pinyin && plain.startsWith(pinyin)) return 3;
  if (
    e.simplified.includes(q) ||
    e.traditional.includes(q) ||
    (pinyin && plain.includes(pinyin)) ||
    e.pinyin.toLowerCase().includes(q) ||
    e.pinyinRaw.toLowerCase().includes(q) ||
    e.definitions.some((d) => d.toLowerCase().includes(q)) ||
    e.tags.some((t) => t.toLowerCase().includes(q))
  ) return 4;
  return Infinity;
}

export function search(query: string): DictEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  // Only Latin letters (with tone marks or numbers) can be pinyin.
  const pinyin = /^[a-zü\u0300-\u036fāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ1-5\s':]+$/.test(q) ? plainPinyin(q) : "";
  return DICTIONARY.map((e) => ({ e, r: rank(e, q, pinyin) }))
    .filter(({ r }) => r < Infinity)
    .sort((a, b) => a.r - b.r)
    .map(({ e }) => e);
}

export const HSK_LEVELS = [1, 2, 3, 4, 5, 6] as const;

export function byHsk(level: number): DictEntry[] {
  return DICTIONARY.filter((e) => e.hsk === level);
}
