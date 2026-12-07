/**
 * 《速問即答中国語》第8課〜第13課 教材データ
 */
window.SOKU_LESSONS = window.SOKU_LESSONS || {};

window.SOKU_LESSONS[8] = {
  meta: { num: 8, titleZh: "你在做什么呢？", titlePy: "Nǐ zài zuò shénme ne?", titleJa: "今何をしているの？", theme: "進行相（在〜呢 vs 〜着・過去の進行 〜的时候，正在〜）" },
  dialogue: [
    { speaker: "李莉", zh: "你在做什么呢？", py: "Nǐ zài zuò shénme ne?", ja: "何をしているの？", highlights: ["在", "呢"] },
    { speaker: "大林", zh: "我在看书呢。", py: "Wǒ zài kànshū ne.", ja: "本を読んでいるよ。", highlights: ["在", "呢"] },
    { speaker: "李莉", zh: "是在看小说呢吗？", py: "Shì zài kàn xiǎoshuō ne ma?", ja: "小説を読んでいるの？", highlights: ["在", "呢"] },
    { speaker: "大林", zh: "不是，我是在看《中国留学指南》呢。", py: "Bú shì, wǒ shì zài kàn Zhōngguó Liúxué Zhǐnán ne.", ja: "いや、『中国留学ガイド』を読んでいるんだ。", highlights: ["在", "呢"] },
    { speaker: "李莉", zh: "昨天我去你家的时候，你弟弟正在看这本书。", py: "Zuótiān wǒ qù nǐ jiā de shíhou, nǐ dìdi zhèngzài kàn zhè běn shū.", ja: "昨日あなたの家に行った時、弟さんがちょうどこの本を読んでたよ。", highlights: ["的时候", "正在"] },
    { speaker: "大林", zh: "这是他给我买的。对了，我正好有问题要问你。", py: "Zhè shì tā gěi wǒ mǎi de. Duìle, wǒ zhènghǎo yǒu wèntí yào wèn nǐ.", ja: "弟が買ってくれたんだ。ちょうど君に聞きたいことがあって。", highlights: ["正好"] },
    { speaker: "李莉", zh: "你看，我正吃着饭呢。等吃完饭，再回答你的问题，好不好？", py: "Nǐ kàn, wǒ zhèng chīzhe fàn ne. Děng chīwán fàn, zài huídá nǐ de wèntí, hǎo bu hǎo?", ja: "ほら、ちょうどご飯を食べているところなの。食べ終わってから答えてもいい？", highlights: ["正", "着", "呢"] },
    { speaker: "大林", zh: "好的。你慢慢儿吃着，别着急。", py: "Hǎo de. Nǐ mànmānr chīzhe, bié zháojí.", ja: "わかったよ。焦らずゆっくり食べてね。", highlights: ["慢慢儿", "着"] }
  ],
  grammar: [
    {
      title: "1. “在〜”（主体・場所・対象に焦点）vs “〜着”（様態・命令）",
      badge: "使い分け",
      scale: ["誰が／どこで／誰に（在打电话呢）→ 在〜", "ゆっくり〜してて（慢慢地吃着 / 等着我）→ 〜着", "過去の進行（地震的时候，正在做晚饭）→ 〜的时候，正在〜"],
      desc: "動作の場所“在学校”と進行の“在”が重なる時は進行の“在”を省略します（我在学校打电话呢）。",
      qa: [
        { q: "是谁在打电话呢？", a: "是我妈妈在打电话呢。" },
        { q: "昨天地震的时候，你在做什么？", a: "我正在吃晚饭。" }
      ]
    }
  ],
  vocab: [
    { zh: "在〜呢", py: "zài…ne", pos: "副", ja: "〜している（進行）" },
    { zh: "正在", py: "zhèngzài", pos: "副", ja: "ちょうど〜している" },
    { zh: "〜着", py: "zhe", pos: "助", ja: "〜している（様態・持続）" },
    { zh: "指南", py: "zhǐnán", pos: "名", ja: "ガイド、手引き" },
    { zh: "正好", py: "zhènghǎo", pos: "副", ja: "ちょうど、折よく" },
    { zh: "慢慢儿", py: "mànmānr", pos: "副", ja: "ゆっくり" },
    { zh: "别着急", py: "bié zháojí", pos: "组", ja: "慌てないで" }
  ],
  slots: {
    "ア": { label: "学習・練習活動", color: "slot-a", items: [
      { zh: "开飞机", py: "kāi fēijī", ja: "飛行機操縦" }, { zh: "骑马", py: "qímǎ", ja: "乗馬" },
      { zh: "滑冰", py: "huábīng", ja: "スケート" }, { zh: "跳舞", py: "tiàowǔ", ja: "ダンス" },
      { zh: "做晚饭", py: "zuò wǎnfàn", ja: "夕飯作り" }, { zh: "弹钢琴", py: "tán gāngqín", ja: "ピアノ" },
      { zh: "打网球", py: "dǎ wǎngqiú", ja: "テニス" }, { zh: "包饺子", py: "bāo jiǎozi", ja: "餃子包み" }
    ]},
    "イ": { label: "日常の進行動作", color: "slot-b", items: [
      { zh: "打电话", py: "dǎ diànhuà", ja: "電話をかける" }, { zh: "写小说", py: "xiě xiǎoshuō", ja: "小説を書く" },
      { zh: "写邮件", py: "xiě yóujiàn", ja: "メールを書く" }, { zh: "做作业", py: "zuò zuòyè", ja: "宿題をする" },
      { zh: "画画儿", py: "huàhuàr", ja: "絵を描く" }, { zh: "写论文", py: "xiě lùnwén", ja: "論文を書く" }
    ]},
    "ウ": { label: "自然現象（〜的时候）", color: "slot-c", items: [
      { zh: "地震", py: "dìzhèn", ja: "地震" }, { zh: "下大雨", py: "xià dàyǔ", ja: "大雨" },
      { zh: "下大雪", py: "xià dàxuě", ja: "大雪" }, { zh: "打雷", py: "dǎléi", ja: "雷" },
      { zh: "刮大风", py: "guā dàfēng", ja: "強風" }, { zh: "来台风", py: "lái táifēng", ja: "台風" }
    ]},
    "エ": { label: "国名", color: "slot-d", items: [
      { zh: "美国", py: "Měiguó", ja: "アメリカ" }, { zh: "日本", py: "Rìběn", ja: "日本" },
      { zh: "中国", py: "Zhōngguó", ja: "中国" }, { zh: "泰国", py: "Tàiguó", ja: "タイ" }, { zh: "印度", py: "Yìndù", ja: "インド" }
    ]},
    "オ": { label: "コンテンツ", color: "slot-e", items: [
      { zh: "电影", py: "diànyǐng", ja: "映画" }, { zh: "漫画", py: "mànhuà", ja: "漫画" },
      { zh: "短视频", py: "duǎnshìpín", ja: "ショート動画" }, { zh: "电视剧", py: "diànshìjù", ja: "ドラマ" }
    ]}
  },
  drills: [
    { id: "l8_1", group: "1) 在〜 の練習", label: "例1", a: "谁[在]{ア}[呢]？", b: "我爸爸[在]{ア}[呢]。", jaHint: "誰がアしてるの？→父がアしてるよ", defaults: { "ア": "开飞机" } },
    { id: "l8_2", group: "1) 在〜 の練習", label: "例2", a: "是妈妈{ア}[呢]，还是爸爸{ア}[呢]？", b: "是我妈妈[在]练习{ア}[呢]。", jaHint: "母がアを練習しているところだよ", defaults: { "ア": "骑马" } },
    { id: "l8_3", group: "1) 在〜 の練習", label: "例3", a: "你[在]做什么[呢]？", b: "我[在]练习{ア}[呢]。", jaHint: "今アを練習しているところだよ", defaults: { "ア": "滑冰" } },
    { id: "l8_4", group: "1) 在〜（対象に焦点）", label: "例4", a: "你弟弟[在]给谁{イ}[呢]？", b: "我弟弟[在]给我奶奶{イ}[呢]。", jaHint: "弟は祖母にイしているところ", defaults: { "イ": "打电话" } },
    { id: "l8_5", group: "1) 在〜（一緒に）", label: "例5", a: "你妈妈[在]跟谁一起{ア}[呢]？", b: "我妈妈[在]跟我爷爷一起{ア}[呢]。", jaHint: "祖父と一緒にアしているところ", defaults: { "ア": "跳舞" } },
    { id: "l8_6", group: "2) 過去の進行（〜的时候）", label: "例7", a: "昨天{ウ}[的时候]，你妈妈[在]做什么？", b: "我妈妈[正在]{ア}。", jaHint: "昨日ウの時、母はちょうどアしていた", defaults: { "ウ": "地震", "ア": "做晚饭" } },
    { id: "l8_7", group: "2) 過去の進行", label: "例8", a: "你哥哥{ア}[的时候]，你[在]做什么？", b: "我[正在]看{エ}{オ}。", jaHint: "ちょうどエのオを見ていた", defaults: { "ア": "弹钢琴", "エ": "美国", "オ": "电影" } }
  ]
};

window.SOKU_LESSONS[9] = {
  meta: { num: 9, titleZh: "你吃完饭了吗？", titlePy: "Nǐ chīwán fàn le ma?", titleJa: "ご飯を食べ終わりましたか？", theme: "完了相（〜完 vs 〜过 の使い分け＋人民元の単位）" },
  dialogue: [
    { speaker: "大林", zh: "你吃完饭了吗？", py: "Nǐ chīwán fàn le ma?", ja: "ご飯は食べ終わった？", highlights: ["吃完"] },
    { speaker: "李莉", zh: "吃完了。", py: "Chīwán le.", ja: "食べ終わったよ。", highlights: ["吃完"] },
    { speaker: "大林", zh: "你不是说吃过饭，就回答我的问题吗？", py: "Nǐ bú shì shuō chīguo fàn, jiù huídá wǒ de wèntí ma?", ja: "ご飯を食べたら質問に答えるって言ってたよね？", highlights: ["吃过"] },
    { speaker: "李莉", zh: "对呀，你有什么问题，问吧。", py: "Duì ya, nǐ yǒu shénme wèntí, wèn ba.", ja: "そうよ、何の質問？聞いてみて。", highlights: [] },
    { speaker: "大林", zh: "人民币的单位，有时说“元、角、分”，有时说“块、毛、分”，这是怎么回事？", py: "Rénmínbì de dānwèi, yǒushí shuō yuán, jiǎo, fēn, yǒushí shuō kuài, máo, fēn, zhè shì zěnme huí shì?", ja: "人民元の単位って時々「元・角・分」、時々「块・毛・分」って言うけどどういうこと？", highlights: ["元、角、分", "块、毛、分"] },
    { speaker: "李莉", zh: "“元、角、分”是书面语，“块、毛、分”是口语的说法。", py: "Yuán, jiǎo, fēn shì shūmiànyǔ, kuài, máo, fēn shì kǒuyǔ de shuōfǎ.", ja: "「元・角・分」は書き言葉、「块・毛・分」は話し言葉よ。", highlights: ["书面语", "口语"] },
    { speaker: "大林", zh: "那“元、角、分”又是什么关系呢？", py: "Nà yuán, jiǎo, fēn yòu shì shénme guānxi ne?", ja: "じゃあ「元・角・分」はどういう関係なの？", highlights: [] },
    { speaker: "李莉", zh: "一元等于十角，十角等于一百分。", py: "Yì yuán děngyú shí jiǎo, shí jiǎo děngyú yìbǎi fēn.", ja: "1元＝10角、10角＝100分よ。", highlights: ["等于"] },
    { speaker: "大林", zh: "噢，我知道了。那在口语中是不是说，一块等于十毛，十毛等于一百分？", py: "Ō, wǒ zhīdào le. Nà zài kǒuyǔ zhōng shì bu shì shuō, yí kuài děngyú shí máo, shí máo děngyú yìbǎi fēn?", ja: "なるほど！じゃあ口語では1块＝10毛＝100分だね？", highlights: [] },
    { speaker: "李莉", zh: "没错儿，你真聪明！", py: "Méi cuòr, nǐ zhēn cōngming!", ja: "その通り、頭がいいわね！", highlights: ["没错儿"] }
  ],
  grammar: [
    {
      title: "1. “〜完”（完了までの過程・所要時間・物量）vs “〜过”（終了済みの点）",
      badge: "使い分け",
      scale: ["所要時間・全部の量（一天就看完了 / 两本都看完了）→ 〜完", "済ませた事実（打过电话 / 通知过他了 / 刚见过）→ 〜过"],
      desc: "「吃完饭」は食事の終わりまでのプロセス、「吃过饭」は『食事を済ませた』というひとまとまりの終了事実を表します。",
      qa: [
        { q: "博士论文你写了几年？", a: "我三年才写完。" },
        { q: "今天小王会来开会吗？", a: "我已经通知过他了，他会来的。" }
      ]
    }
  ],
  vocab: [
    { zh: "〜完", py: "wán", pos: "补", ja: "〜し終わる" },
    { zh: "〜过", py: "guo", pos: "助", ja: "〜し終えた（終了済み）" },
    { zh: "人民币", py: "Rénmínbì", pos: "名", ja: "人民元" },
    { zh: "书面语 / 口语", py: "shūmiànyǔ / kǒuyǔ", pos: "名", ja: "書き言葉／話し言葉" },
    { zh: "等于", py: "děngyú", pos: "动", ja: "〜に等しい" },
    { zh: "没错儿", py: "méi cuòr", pos: "组", ja: "間違いない、その通り" },
    { zh: "通知", py: "tōngzhī", pos: "动", ja: "通知する、知らせる" }
  ],
  slots: {
    "ア": { label: "アクティビティ", color: "slot-a", items: [
      { zh: "看电影", py: "kàn diànyǐng", ja: "映画を見る" }, { zh: "打网球", py: "dǎ wǎngqiú", ja: "テニスをする" },
      { zh: "骑马", py: "qímǎ", ja: "乗馬する" }, { zh: "开飞机", py: "kāi fēijī", ja: "飛行機操縦" },
      { zh: "游泳", py: "yóuyǒng", ja: "水泳" }, { zh: "弹钢琴", py: "tán gāngqín", ja: "ピアノ" },
      { zh: "滑雪", py: "huáxuě", ja: "スキー" }, { zh: "唱歌", py: "chànggē", ja: "歌を歌う" }
    ]},
    "イ": { label: "書く・読む物", color: "slot-b", items: [
      { zh: "小说", py: "xiǎoshuō", ja: "小説" }, { zh: "博士论文", py: "bóshì lùnwén", ja: "博士論文" },
      { zh: "毕业论文", py: "bìyè lùnwén", ja: "卒業論文" }, { zh: "报告", py: "bàogào", ja: "レポート" },
      { zh: "作业", py: "zuòyè", ja: "宿題" }, { zh: "剧本", py: "jùběn", ja: "脚本" }
    ]},
    "ウ": { label: "食べ物・飲み物", color: "slot-c", items: [
      { zh: "烤肉", py: "kǎoròu", ja: "焼肉" }, { zh: "牛肉", py: "niúròu", ja: "牛肉" },
      { zh: "鸡肉", py: "jīròu", ja: "鶏肉" }, { zh: "啤酒", py: "píjiǔ", ja: "ビール" },
      { zh: "米酒", py: "mǐjiǔ", ja: "米酒" }, { zh: "黄酒", py: "huángjiǔ", ja: "紹興酒等" }
    ]},
    "エ": { label: "伝える動詞", color: "slot-d", items: [
      { zh: "告诉", py: "gàosu", ja: "教える・告げる" }, { zh: "通知", py: "tōngzhī", ja: "通知する" }
    ]},
    "オ": { label: "話し合う動詞", color: "slot-e", items: [
      { zh: "商量", py: "shāngliang", ja: "相談する" }, { zh: "说", py: "shuō", ja: "話す" },
      { zh: "讲", py: "jiǎng", ja: "説明する" }, { zh: "表明", py: "biǎomíng", ja: "表明する" }
    ]}
  },
  drills: [
    { id: "l9_1", group: "1) 〜完 の練習", label: "例1", a: "[吃完]饭，咱们去{ア}，好吗？", b: "好啊。那{ア}[完]，咱们去{ア2}。", jaHint: "アを終えたらア2へ行こう", defaults: { "ア": "看电影", "ア2": "打网球" } },
    { id: "l9_2", group: "1) 〜完 の練習", label: "例2", a: "你[学完]{ア}，还想学什么？", b: "我[学完]{ア}，还想学{ア2}。", jaHint: "アを学び終えたら次はア2を学びたい", defaults: { "ア": "骑马", "ア2": "开飞机" } },
    { id: "l9_3", group: "1) 〜完（進行状況）", label: "例4", a: "{イ}你[写完]了吗？", b: "我刚开始写，还没[写完]呢。", jaHint: "イは書き終わった？→始めたばかりでまだ", defaults: { "イ": "博士论文" } },
    { id: "l9_4", group: "1) 〜完（所要時間）", label: "例5", a: "{イ}你写了多长时间？", b: "我写了三年才[写完]。", jaHint: "3年かかってやっと書き終えた", defaults: { "イ": "博士论文" } },
    { id: "l9_5", group: "1) 吃/喝得完（可能）", label: "例6", a: "这么多{ウ}你[吃/喝得完]吗？", b: "没问题，我[吃/喝得完]。", jaHint: "こんなにたくさんのウ、平らげられる？", defaults: { "ウ": "烤肉" } },
    { id: "l9_6", group: "2) 〜过（終了済み）", label: "例8", a: "你爸爸同意你去中国吗？", b: "同意，我已经跟我爸爸{オ}[过]了。", jaHint: "もう父とオ済みだよ", defaults: { "オ": "商量" } },
    { id: "l9_7", group: "2) 〜过（終了済み）", label: "例9", a: "我弟弟知道你要回国的事吗？", b: "他知道，我已经{エ}[过]他了。", jaHint: "もう彼にエ済みだよ", defaults: { "エ": "告诉" } }
  ]
};

window.SOKU_LESSONS[10] = {
  meta: { num: 10, titleZh: "书上写着什么？", titlePy: "Shūshang xiězhe shénme?", titleJa: "本に何が書いてありますか？", theme: "残存相・存現文（場所＋動詞＋着／了＋数量名構造）" },
  dialogue: [
    { speaker: "李莉", zh: "到北京了。下了飞机，我们先去拿行李。", py: "Dào Běijīng le. Xià le fēijī, wǒmen xiān qù ná xíngli.", ja: "北京に着いたわ！飛行機を降りたらまず荷物を取りに行こう。", highlights: ["下了"] },
    { speaker: "大林", zh: "这么多红色的旅行箱，哪一个是我的呀？", py: "Zhème duō hóngsè de lǚxíngxiāng, nǎ yíge shì wǒ de ya?", ja: "赤いトランクがいっぱいあって、どれが僕のだろう？", highlights: [] },
    { speaker: "李莉", zh: "你的旅行箱上不是画着一只熊猫吗？", py: "Nǐ de lǚxíngxiāng shang bú shì huàzhe yì zhī xióngmāo ma?", ja: "あなたのトランクにパンダが1匹描いてあったよね？", highlights: ["画着"] },
    { speaker: "大林", zh: "可是画着熊猫的红色旅行箱有好几个呢。", py: "Kěshì huàzhe xióngmāo de hóngsè lǚxíngxiāng yǒu hǎojǐge ne.", ja: "でもパンダが描いてある赤いトランクがいくつもあるよ。", highlights: ["画着"] },
    { speaker: "李莉", zh: "我记得是你弟弟画的熊猫，熊猫背着一个书包，手上拿着一本书。", py: "Wǒ jìde shì nǐ dìdi huà de xióngmāo, xióngmāo bēizhe yíge shūbāo, shǒushang názhe yì běn shū.", ja: "弟さんが描いたパンダはカバンを背負って、手に本を1冊持ってるはずよ。", highlights: ["背着", "拿着"] },
    { speaker: "大林", zh: "对，书包和书上还写了一些字。", py: "Duì, shūbāo hé shūshang hái xiě le yìxiē zì.", ja: "そう、カバンと本に文字も書いてあったんだ。", highlights: ["写了"] },
    { speaker: "李莉", zh: "是这个箱子吧。你看，书上写着什么？", py: "Shì zhège xiāngzi ba. Nǐ kàn, shūshang xiězhe shénme?", ja: "このトランクね！見て、本に何が書いてある？", highlights: ["写着"] },
    { speaker: "大林", zh: "噢，书上写着“祝茉莉姐姐一路顺风！”", py: "Ō, shūshang xiězhe “Zhù Mòlì jiějie yílù shùnfēng!”", ja: "ああ、「茉莉お姉さん、道中ご無事で！」って書いてあるよ！", highlights: ["写着"] },
    { speaker: "李莉", zh: "那书包上呢？", py: "Nà shūbāo shang ne?", ja: "じゃあカバンには？", highlights: [] },
    { speaker: "大林", zh: "书包上写着“等着李莉姐姐平安归来！”", py: "Shūbāo shang xiězhe “Děngzhe Lǐ Lì jiějie píng'ān guīlái!”", ja: "「李莉お姉さんの無事の帰りを待ってるよ！」って！", highlights: ["写着", "等着"] },
    { speaker: "李莉", zh: "哇！我真是好感动！雄茂真是个好弟弟！", py: "Wā! Wǒ zhēnshì hǎo gǎndòng! Xióngmào zhēn shì ge hǎo dìdi!", ja: "わあ！本当に感動したわ！雄茂は本当に良い弟ね！", highlights: ["好感动"] }
  ],
  grammar: [
    {
      title: "1. 残存相の3ブロック構造（場所 ＋ 動詞＋着/了 ＋ 数量名）",
      badge: "3ブロック構文",
      scale: ["存在状態だけ描写（桌上放着一本书 / 河里游着一条鳄鱼）→ 〜着", "「無→有」の変化（墙上刚画了一只熊猫 / 多放了一台电脑）→ 〜了"],
      desc: "場所を文頭に置き、後ろに不特定の「数量＋名詞」を置く語順を色分けスロットで体得します。",
      qa: [
        { q: "黑板上画着几只熊猫？", a: "黑板上没画着熊猫。" },
        { q: "桌子上多了什么？", a: "桌子上多放了一台电脑。" }
      ]
    }
  ],
  vocab: [
    { zh: "〜着", py: "zhe", pos: "助", ja: "〜てある（状態の残存）" },
    { zh: "旅行箱", py: "lǚxíngxiāng", pos: "名", ja: "トランク、スーツケース" },
    { zh: "背着 / 拿着", py: "bēizhe / názhe", pos: "组", ja: "背負っている／持っている" },
    { zh: "一路顺风", py: "yílù shùnfēng", pos: "组", ja: "道中ご無事で" },
    { zh: "平安归来", py: "píng'ān guīlái", pos: "组", ja: "無事に帰る" },
    { zh: "感动", py: "gǎndòng", pos: "动", ja: "感動する" }
  ],
  slots: {
    "ア": { label: "場所（名詞＋上/里）", color: "slot-a", items: [
      { zh: "桌子上", py: "zhuōzi shang", ja: "机の上" }, { zh: "天上", py: "tiānshang", ja: "空" },
      { zh: "河里", py: "hé li", ja: "川の中" }, { zh: "教室里", py: "jiàoshì li", ja: "教室の中" },
      { zh: "墙上", py: "qiángshang", ja: "壁" }, { zh: "黑板上", py: "hēibǎn shang", ja: "黒板" },
      { zh: "背包里", py: "bēibāo li", ja: "リュックの中" }, { zh: "沙发上", py: "shāfā shang", ja: "ソファの上" }
    ]},
    "イ": { label: "動作動詞", color: "slot-b", items: [
      { zh: "放", py: "fàng", ja: "置く" }, { zh: "挂", py: "guà", ja: "掛ける" },
      { zh: "画", py: "huà", ja: "描く" }, { zh: "写", py: "xiě", ja: "書く" },
      { zh: "贴", py: "tiē", ja: "貼る" }, { zh: "飞", py: "fēi", ja: "飛ぶ" }, { zh: "游", py: "yóu", ja: "泳ぐ" }
    ]},
    "ウ": { label: "姿勢動詞", color: "slot-c", items: [
      { zh: "坐", py: "zuò", ja: "座る" }, { zh: "站", py: "zhàn", ja: "立つ" },
      { zh: "躺", py: "tǎng", ja: "横になる" }, { zh: "趴", py: "pā", ja: "うつ伏せになる" }, { zh: "蹲", py: "dūn", ja: "しゃがむ" }
    ]},
    "エ": { label: "数量＋モノ", color: "slot-d", items: [
      { zh: "一本辞典", py: "yì běn cídiǎn", ja: "辞典1冊" }, { zh: "一架飞机", py: "yí jià fēijī", ja: "飛行機1機" },
      { zh: "一台电脑", py: "yì tái diànnǎo", ja: "パソコン1台" }, { zh: "一张照片", py: "yì zhāng zhàopiàn", ja: "写真1枚" },
      { zh: "一幅地图", py: "yì fú dìtú", ja: "地図1枚" }, { zh: "一个手机", py: "yí ge shǒujī", ja: "スマホ1台" }
    ]},
    "オ": { label: "数量＋動物", color: "slot-e", items: [
      { zh: "一只熊猫", py: "yì zhī xióngmāo", ja: "パンダ1匹" }, { zh: "一条鳄鱼", py: "yì tiáo èyú", ja: "ワニ1匹" },
      { zh: "一只小猫", py: "yì zhī xiǎomāo", ja: "子猫1匹" }, { zh: "一只天鹅", py: "yì zhī tiān'é", ja: "白鳥1羽" },
      { zh: "一匹野马", py: "yì pǐ yěmǎ", ja: "野生馬1頭" }, { zh: "一头大象", py: "yì tóu dàxiàng", ja: "象1頭" }
    ]}
  },
  drills: [
    { id: "l10_1", group: "1) 〜着 の練習（モノ）", label: "例1", a: "{ア}{イ}[着]什么？", b: "{ア}{イ}[着]{エ}。", jaHint: "アにエがイてある", defaults: { "ア": "桌子上", "イ": "放", "エ": "一本辞典" } },
    { id: "l10_2", group: "1) 〜着 の練習（空・川）", label: "例2", a: "你看！{ア}是什么？", b: "{ア}{イ}[着]{オ}。", jaHint: "アでオがイているよ！", defaults: { "ア": "河里", "イ": "游", "オ": "一条鳄鱼" } },
    { id: "l10_3", group: "1) 〜着 の練習（姿勢）", label: "例4", a: "{ア}有人吗？", b: "{ア}{ウ}[着]一个学生。", jaHint: "アに学生が1人ウている", defaults: { "ア": "教室里", "ウ": "坐" } },
    { id: "l10_4", group: "2) 〜了 の練習（変化）", label: "例6", a: "{ア}刚{イ}[了]什么？", b: "{ア}刚{イ}[了]{オ}。", jaHint: "さっきアにオをイたところだ", defaults: { "ア": "墙上", "イ": "画", "オ": "一只熊猫" } },
    { id: "l10_5", group: "2) 〜了 の練習（増えた）", label: "例7", a: "{ア}多了什么？", b: "{ア}多{イ}[了]{エ}。", jaHint: "アにエが増えてイてある", defaults: { "ア": "桌子上", "イ": "放", "エ": "一台电脑" } }
  ]
};

window.SOKU_LESSONS[11] = {
  meta: { num: 11, titleZh: "你以前来过中国吗？", titlePy: "Nǐ yǐqián láiguo Zhōngguó ma?", titleJa: "以前中国に来たことがありますか？", theme: "経験相（動詞＋过 ／ 从来没〜过 ／ 4種類の疑問形）" },
  dialogue: [
    { speaker: "空港係員", zh: "请出示您的护照。", py: "Qǐng chūshì nín de hùzhào.", ja: "パスポートをご提示ください。", highlights: ["出示"] },
    { speaker: "大林", zh: "这是我的护照。", py: "Zhè shì wǒ de hùzhào.", ja: "これが私のパスポートです。", highlights: [] },
    { speaker: "空港係員", zh: "您以前来过中国吗？", py: "Nín yǐqián láiguo Zhōngguó ma?", ja: "以前中国にいらしたことはありますか？", highlights: ["来过"] },
    { speaker: "大林", zh: "没有来过。我这是第一次来中国。", py: "Méiyǒu láiguo. Wǒ zhè shì dìyīcì lái Zhōngguó.", ja: "ありません。今回が初めての中国です。", highlights: ["没有来过", "第一次"] },
    { speaker: "空港係員", zh: "那您的汉语怎么说得这么好？", py: "Nà nín de Hànyǔ zěnme shuō de zhème hǎo?", ja: "それなのになぜそんなに中国語がお上手なのですか？", highlights: ["说得这么好"] },
    { speaker: "大林", zh: "我在日本学过汉语。", py: "Wǒ zài Rìběn xuéguo Hànyǔ.", ja: "日本で中国語を学んだことがあるんです。", highlights: ["学过"] },
    { speaker: "空港係員", zh: "您的发音这么纯正！一定是中国老师教的吧？", py: "Nín de fāyīn zhème chúnzhèng! Yídìng shì Zhōngguó lǎoshī jiāo de ba?", ja: "発音がとてもきれいですね！きっと中国人の先生に習ったのですね？", highlights: ["纯正"] },
    { speaker: "大林", zh: "对，我有一个中国妹妹天天教我说汉语。", py: "Duì, wǒ yǒu yíge Zhōngguó mèimei tiāntiān jiāo wǒ shuō Hànyǔ.", ja: "はい、中国人の妹が毎日教えてくれるんです。", highlights: ["天天"] },
    { speaker: "空港係員", zh: "难怪说得这么好！您是来工作的，还是来旅游的？", py: "Nánguài shuō de zhème hǎo! Nín shì lái gōngzuò de, háishì lái lǚyóu de?", ja: "道理でお上手なわけですね！お仕事ですか、観光ですか？", highlights: ["难怪"] },
    { speaker: "大林", zh: "我是来留学的。", py: "Wǒ shì lái liúxué de.", ja: "留学に来ました。", highlights: [] },
    { speaker: "空港係員", zh: "好了，可以过去了。祝您留学愉快！", py: "Hǎo le, kěyǐ guòqu le. Zhù nín liúxué yúkuài!", ja: "はい、お通りください。楽しいご留学を！", highlights: ["过去"] }
  ],
  grammar: [
    {
      title: "1. 経験相“〜过”の4つの疑問形と否定“没(有)＋動詞＋过”",
      badge: "4疑問パターン",
      scale: ["① 〜过＋目的語＋吗？", "② 有没有＋動詞＋过〜？", "③ 動＋没＋動＋过〜？", "④ 〜过＋目的語＋没有？"],
      desc: "否定は必ず“没(有)〜过”（× 不〜过）。「一度も〜したことがない」は“从来没(有)〜过”を使います。",
      qa: [
        { q: "你有没有开过飞机？", a: "我根本没开过飞机。" },
        { q: "你打过棒球没有？", a: "我没打过棒球。" }
      ]
    }
  ],
  vocab: [
    { zh: "〜过", py: "guo", pos: "助", ja: "〜したことがある（経験）" },
    { zh: "曾经", py: "céngjīng", pos: "副", ja: "かつて、以前" },
    { zh: "护照", py: "hùzhào", pos: "名", ja: "パスポート" },
    { zh: "第一次", py: "dìyīcì", pos: "组", ja: "初めて、第1回" },
    { zh: "纯正", py: "chúnzhèng", pos: "形", ja: "純粋で正しい（発音）" },
    { zh: "难怪", py: "nánguài", pos: "副", ja: "道理で、なるほど" }
  ],
  slots: {
    "ア": { label: "習い事・活動", color: "slot-a", items: [
      { zh: "开飞机", py: "kāi fēijī", ja: "飛行機操縦" }, { zh: "开车", py: "kāichē", ja: "運転" },
      { zh: "骑马", py: "qímǎ", ja: "乗馬" }, { zh: "弹钢琴", py: "tán gāngqín", ja: "ピアノ" },
      { zh: "打网球", py: "dǎ wǎngqiú", ja: "テニス" }, { zh: "滑雪", py: "huáxuě", ja: "スキー" },
      { zh: "射箭", py: "shèjiàn", ja: "アーチェリー" }, { zh: "包饺子", py: "bāo jiǎozi", ja: "餃子包み" }
    ]},
    "イ": { label: "滞在動詞", color: "slot-b", items: [
      { zh: "工作", py: "gōngzuò", ja: "働く" }, { zh: "住", py: "zhù", ja: "住む" },
      { zh: "生活", py: "shēnghuó", ja: "生活する" }, { zh: "学习", py: "xuéxí", ja: "学ぶ" }, { zh: "留学", py: "liúxué", ja: "留学する" }
    ]},
    "ウ": { label: "大陸・極地＆動物", color: "slot-c", items: [
      { zh: "南极", py: "Nánjí", ja: "南極", pair: "企鹅" },
      { zh: "北极", py: "Běijí", ja: "北極", pair: "熊" },
      { zh: "非洲", py: "Fēizhōu", ja: "アフリカ", pair: "大象" },
      { zh: "美洲", py: "Měizhōu", ja: "アメリカ大陸", pair: "老虎" }
    ]},
    "エ": { label: "アニメ・古典名作", color: "slot-d", items: [
      { zh: "《龙猫》", py: "Lóngmāo", ja: "となりのトトロ" }, { zh: "《哆啦A梦》", py: "Duōlā A mèng", ja: "ドラえもん" },
      { zh: "《三国演义》", py: "Sānguó Yǎnyì", ja: "三国志演義" }, { zh: "《西游记》", py: "Xīyóujì", ja: "西遊記" },
      { zh: "《论语》", py: "Lúnyǔ", ja: "論語" }, { zh: "《孙子兵法》", py: "Sūnzǐ Bīngfǎ", ja: "孫子の兵法" }
    ]},
    "オ": { label: "学校時代（上〜的时候）", color: "slot-e", items: [
      { zh: "小学", py: "xiǎoxué", ja: "小学校" }, { zh: "初中", py: "chūzhōng", ja: "中学校" },
      { zh: "高中", py: "gāozhōng", ja: "高校" }, { zh: "大学", py: "dàxué", ja: "大学" }, { zh: "幼儿园", py: "yòu'éryuán", ja: "幼稚園" }
    ]}
  },
  drills: [
    { id: "l11_1", group: "1) 〜过 の練習", label: "例1", a: "你[学过]{ア}吗？", b: "我[没学过]，但是我爸爸[学过]。", jaHint: "私は習ったことないけど、父はあるよ", defaults: { "ア": "开飞机" } },
    { id: "l11_2", group: "1) 〜过（学生時代）", label: "例2", a: "你哥哥[学过]{ア}吗？", b: "[学过]，他上{オ}的时候[学过]{ア}。", jaHint: "オの時代にアを習ったことがある", defaults: { "ア": "弹钢琴", "オ": "大学" } },
    { id: "l11_3", group: "1) 〜过（滞在期間）", label: "例4", a: "你哥哥[去过]中国吗？", b: "[去过]，他在上海{イ}[过]三年。", jaHint: "上海で3年間イしたことがある", defaults: { "イ": "工作" } },
    { id: "l11_4", group: "1) 〜过（ユニーク体験！）", label: "例6", a: "你爷爷[去过]{ウ}吗？", b: "[去过]，他还在{ウ}散[过]步呢！", jaHint: "ウで散歩したこともあるんだよ！", defaults: { "ウ": "南极" } },
    { id: "l11_5", group: "1) 〜过（作品）", label: "例7", a: "你[看过]{エ}吗？", b: "[看过]，我上{オ}的时候[看过]。", jaHint: "オの時にエを見たことがある", defaults: { "エ": "《龙猫》", "オ": "小学" } },
    { id: "l11_6", group: "2) 从来没〜过", label: "例8", a: "你[看过]{エ}吗？", b: "没有，我[从来没看过]{エ}。", jaHint: "いいえ、一度もエを見たことがない", defaults: { "エ": "《三国演义》" } }
  ]
};

window.SOKU_LESSONS[12] = {
  meta: { num: 12, titleZh: "可以把日元换成人民币吗？", titlePy: "Kěyǐ bǎ Rìyuán huànchéng Rénmínbì ma?", titleJa: "日本円を人民元に両替できますか？", theme: "“把”構文の完全攻略（処置・結果・移動・重ね型）" },
  dialogue: [
    { speaker: "大林", zh: "在这儿可以把日元换成人民币吗？", py: "Zài zhèr kěyǐ bǎ Rìyuán huànchéng Rénmínbì ma?", ja: "ここで日本円を人民元に両替できますか？", highlights: ["把", "换成"] },
    { speaker: "李莉", zh: "可以，机场里有银行。", py: "Kěyǐ, jīchǎngli yǒu yínháng.", ja: "できるよ、空港の中に銀行があるわ。", highlights: [] },
    { speaker: "大林", zh: "我想把日元换成人民币，可以吗？", py: "Wǒ xiǎng bǎ Rìyuán huànchéng Rénmínbì, kěyǐ ma?", ja: "日本円を人民元に両替したいのですが、いいですか？", highlights: ["把", "换成"] },
    { speaker: "銀行員", zh: "可以。请您先把兑换单填一下。请把您的姓名和护照号码填在这儿。", py: "Kěyǐ. Qǐng nín xiān bǎ duìhuàndān tián yíxià. Qǐng bǎ nín de xìngmíng hé hùzhào hàomǎ tián zài zhèr.", ja: "はい。まず両替申込書をご記入下さい。お名前とパスポート番号をこちらに。", highlights: ["把", "填一下", "填在这儿"] },
    { speaker: "大林", zh: "今天的汇率是多少？我想换十万日元。", py: "Jīntiān de huìlǜ shì duōshǎo? Wǒ xiǎng huàn shíwàn Rìyuán.", ja: "今日のレートはいくらですか？10万円両替したいです。", highlights: ["汇率"] },
    { speaker: "銀行員", zh: "一百日元可以换五元人民币。十万日元就是五千元人民币。请把金额写在这儿。", py: "Yìbǎi Rìyuán kěyǐ huàn wǔ yuán Rénmínbì. Shíwàn Rìyuán jiùshì wǔqiān yuán Rénmínbì. Qǐng bǎ jīn'é xiě zài zhèr.", ja: "100円で5元ですので5,000元です。金額をここにお書き下さい。", highlights: ["把", "写在这儿"] },
    { speaker: "大林", zh: "用剩的人民币还可以换回日元吗？", py: "Yòngshèng de Rénmínbì hái kěyǐ huànhuí Rìyuán ma?", ja: "余った人民元は日本円に戻せますか？", highlights: ["换回"] },
    { speaker: "銀行員", zh: "当然可以。请您把钱数一下，把钱和兑换单收好！", py: "Dāngrán kěyǐ. Qǐng nín bǎ qián shǔ yíxià, bǎ qián hé duìhuàndān shōuhǎo!", ja: "もちろんです。お金を数えて、申込書と一緒にしっかりおしまい下さい！", highlights: ["把", "数一下", "收好"] }
  ],
  grammar: [
    {
      title: "1. “把”構文の核心3条件と主要パターン",
      badge: "構文マップ",
      scale: ["① 把＋対象＋動詞＋結果補語＋了 (把车修好了)", "② 把＋対象＋動詞＋在＋場所＋了 (把书忘在家里了)", "③ 把＋対象＋動詞＋一下 (把牛奶热一下)"],
      desc: "“把”構文は「特定の対象に対してどんな処置を加えるか」に焦点があります。動詞の後ろには必ず付加成分（結果補語・在＋場所・一下・了等）が必要です！",
      qa: [
        { q: "你把信用卡放在哪儿了？", a: "我把卡放在钱包里了。" },
        { q: "你把钱数一数。", a: "我把钱数过了，没错儿。" }
      ]
    }
  ],
  vocab: [
    { zh: "把", py: "bǎ", pos: "介", ja: "〜を（処置文）" },
    { zh: "换成", py: "huànchéng", pos: "动", ja: "〜に換える" },
    { zh: "兑换单", py: "duìhuàndān", pos: "名", ja: "両替申込用紙" },
    { zh: "汇率", py: "huìlǜ", pos: "名", ja: "為替レート" },
    { zh: "金额", py: "jīn'é", pos: "名", ja: "金額" },
    { zh: "收好", py: "shōuhǎo", pos: "动", ja: "しっかりしまう" }
  ],
  slots: {
    "ア": { label: "飲み物（喝〜）", color: "slot-a", items: [
      { zh: "牛奶", py: "niúnǎi", ja: "牛乳" }, { zh: "咖啡", py: "kāfēi", ja: "コーヒー" },
      { zh: "红茶", py: "hóngchá", ja: "紅茶" }, { zh: "绿茶", py: "lǜchá", ja: "緑茶" },
      { zh: "啤酒", py: "píjiǔ", ja: "ビール" }, { zh: "可乐", py: "kělè", ja: "コーラ" }
    ]},
    "イ": { label: "食べ物（吃〜）", color: "slot-b", items: [
      { zh: "鱼", py: "yú", ja: "魚" }, { zh: "饺子", py: "jiǎozi", ja: "餃子" },
      { zh: "包子", py: "bāozi", ja: "肉まん" }, { zh: "盒饭", py: "héfàn", ja: "弁当" },
      { zh: "苹果", py: "píngguǒ", ja: "リンゴ" }, { zh: "草莓", py: "cǎoméi", ja: "イチゴ" },
      { zh: "香蕉", py: "xiāngjiāo", ja: "バナナ" }, { zh: "西瓜", py: "xīguā", ja: "スイカ" }
    ]},
    "ウ": { label: "本・名作", color: "slot-c", items: [
      { zh: "《三国演义》", py: "Sānguó Yǎnyì", ja: "三国志演義" }, { zh: "《水浒传》", py: "Shuǐhǔzhuàn", ja: "水滸伝" },
      { zh: "《西游记》", py: "Xīyóujì", ja: "西遊記" }, { zh: "《史记》", py: "Shǐjì", ja: "史記" }, { zh: "《论语》", py: "Lúnyǔ", ja: "論語" }
    ]},
    "エ": { label: "忘れた場所", color: "slot-d", items: [
      { zh: "家里", py: "jiāli", ja: "家の中" }, { zh: "教室里", py: "jiàoshì li", ja: "教室" },
      { zh: "办公室里", py: "bàngōngshì li", ja: "事務室" }, { zh: "图书馆里", py: "túshūguǎn li", ja: "図書館" },
      { zh: "电车上", py: "diànchē shang", ja: "電車の中" }, { zh: "地铁上", py: "dìtiě shang", ja: "地下鉄の中" }
    ]}
  },
  drills: [
    { id: "l12_1", group: "1) 把＋対象＋動詞＋了", label: "例1", a: "谁[把]我的{ア}[喝了]？", b: "弟弟[把]你的{ア}[喝了]。", jaHint: "誰が僕のアを飲んだ？→弟が飲んだよ", defaults: { "ア": "咖啡" } },
    { id: "l12_2", group: "1) 把＋対象＋動詞＋了", label: "例2", a: "弟弟[把]什么[吃了]？", b: "弟弟[把]妈妈刚买回来的{イ}[吃了]。", jaHint: "母が買ってきたばかりのイを食べた", defaults: { "イ": "鱼" } },
    { id: "l12_3", group: "2) 把＋対象＋動詞＋一下（温める）", label: "例3", a: "你[把]{ア}喝了吧。", b: "好，我[把]{ア}[热一下]，再喝。", jaHint: "アを少し温めてから飲むよ", defaults: { "ア": "牛奶" } },
    { id: "l12_4", group: "2) 把＋対象＋動詞＋一下（冷やす）", label: "例4", a: "你[把]{ア}喝了吧。", b: "好，我[把]{ア}[冰一下]，再喝。", jaHint: "アを少し冷やしてから飲むよ", defaults: { "ア": "啤酒" } },
    { id: "l12_5", group: "2) 把＋対象＋動詞＋一下（洗う）", label: "例6", a: "你[把]{イ}吃了吧。", b: "好，我[把]{イ}[洗一下]，再吃。", jaHint: "イをちょっと洗ってから食べるよ", defaults: { "イ": "苹果" } },
    { id: "l12_6", group: "3) 把＋対象＋忘在＋場所＋了", label: "例7", a: "你[把]{ウ}带来了吗？", b: "对不起，我[把]{ウ}[忘在]{エ}[了]。", jaHint: "ごめん、ウをエに忘れてきちゃった", defaults: { "ウ": "《三国演义》", "エ": "家里" } }
  ]
};

window.SOKU_LESSONS[13] = {
  meta: { num: 13, titleZh: "我的护照被谁拿走了？", titlePy: "Wǒ de hùzhào bèi shéi názǒu le?", titleJa: "私のパスポートは誰に持っていかれたの？", theme: "受身“被”構文（被・让・给・叫 ＋ “把”との対比）" },
  dialogue: [
    { speaker: "大林", zh: "哎呀！我的护照被谁拿走了？", py: "Āiyā! Wǒ de hùzhào bèi shéi názǒu le?", ja: "大変！僕のパスポート誰かに持っていかれたの？", highlights: ["被", "拿走了"] },
    { speaker: "李莉", zh: "不是让你放在小书包里了吗？", py: "Bú shì ràng nǐ fàng zài xiǎo shūbāo li le ma?", ja: "小さいカバンに入れておきなさいって言ったでしょ？", highlights: ["让"] },
    { speaker: "大林", zh: "对呀！可是书包又让我放在哪儿了？", py: "Duì ya! Kěshì shūbāo yòu ràng wǒ fàng zài nǎr le?", ja: "そうだった！でもそのカバンはどこに置いたっけ？", highlights: ["让"] },
    { speaker: "李莉", zh: "刚才你好像把书包放进旅行箱里了。", py: "Gāngcái nǐ hǎoxiàng bǎ shūbāo fàngjìn lǚxíngxiāng li le.", ja: "さっきトランクの中に入れてたみたいよ。", highlights: ["把", "放进"] },
    { speaker: "大林", zh: "那我的旅行箱呢？", py: "Nà wǒ de lǚxíngxiāng ne?", ja: "じゃあ僕のトランクは？", highlights: [] },
    { speaker: "李莉", zh: "在这儿。我怕给人碰倒，就放到身后了。", py: "Zài zhèr. Wǒ pà gěi rén pèngdǎo, jiù fàngdào shēnhòu le.", ja: "ここよ。誰かにぶつけられて倒れるといけないから後ろに置いたの。", highlights: ["给", "碰倒"] },
    { speaker: "大林", zh: "快打开看看。太好了！小书包和护照都在。", py: "Kuài dǎkāi kànkan. Tài hǎo le! Xiǎo shūbāo hé hùzhào dōu zài.", ja: "早く開けてみよう。よかった！カバンもパスポートもある！", highlights: [] },
    { speaker: "李莉", zh: "护照应该随身携带。", py: "Hùzhào yīnggāi suíshēn xiédài.", ja: "パスポートは身につけて持ち歩かないと。", highlights: ["随身携带"] },
    { speaker: "大林", zh: "可是放护照的小书包背带被弄断了。", py: "Kěshì fàng hùzhào de xiǎo shūbāo bēidài bèi nòngduàn le.", ja: "でもカバンのベルトが切れちゃって。", highlights: ["被", "弄断了"] },
    { speaker: "李莉", zh: "护照放腰包里吧。放好，小心别叫人偷了。", py: "Hùzhào fàng yāobāo li ba. Fànghǎo, xiǎoxīn bié jiào rén tōu le.", ja: "ウエストポーチに入れなさい。盗まれないように気をつけてね。", highlights: ["叫", "偷了"] },
    { speaker: "大林", zh: "放心吧。不会有问题的。", py: "Fàngxīn ba. Bú huì yǒu wèntí de.", ja: "安心して、大丈夫だよ。", highlights: [] }
  ],
  grammar: [
    {
      title: "1. “被”構文（受身）と“把”構文（処置）の完全対比",
      badge: "対比マップ",
      scale: ["被構文：受動者 ＋ 被/让/给/叫 ＋ 主動者 ＋ 動詞＋補語/了", "把構文：主動者 ＋ 把 ＋ 受動者 ＋ 動詞＋補語/了", "否定：不能 / 不会 / 没(有) は必ず“被”の前！"],
      desc: "口語では“被”の代わりに“让／给／叫”もよく使われます（例：别叫人偷了／怕给人碰倒）。",
      qa: [
        { q: "刚买来的鱼被你放在哪儿了？", a: "被我放在冰箱里了。" },
        { q: "手机被妹妹拿到哪儿去了？", a: "被妹妹拿到机场去了。" }
      ]
    }
  ],
  vocab: [
    { zh: "被 / 让 / 给 / 叫", py: "bèi / ràng / gěi / jiào", pos: "介", ja: "〜によって〜される" },
    { zh: "拿走", py: "názǒu", pos: "动", ja: "持っていく" },
    { zh: "碰倒", py: "pèngdǎo", pos: "动", ja: "ぶつけて倒す" },
    { zh: "随身携带", py: "suíshēn xiédài", pos: "组", ja: "身につけて携帯する" },
    { zh: "腰包", py: "yāobāo", pos: "名", ja: "ウエストポーチ" },
    { zh: "采用", py: "cǎiyòng", pos: "动", ja: "採用する" }
  ],
  slots: {
    "ア": { label: "食べ物", color: "slot-a", items: [
      { zh: "蛋糕", py: "dàngāo", ja: "ケーキ" }, { zh: "拉面", py: "lāmiàn", ja: "ラーメン" },
      { zh: "乌冬面", py: "wūdōngmiàn", ja: "うどん" }, { zh: "炒面", py: "chǎomiàn", ja: "焼きそば" },
      { zh: "比萨", py: "bǐsà", ja: "ピザ" }, { zh: "汉堡包", py: "hànbǎobāo", ja: "ハンバーガー" },
      { zh: "三明治", py: "sānmíngzhì", ja: "サンドイッチ" }
    ]},
    "イ": { label: "人物（〜に）", color: "slot-b", items: [
      { zh: "妹妹", py: "mèimei", ja: "妹" }, { zh: "弟弟", py: "dìdi", ja: "弟" },
      { zh: "同学", py: "tóngxué", ja: "同級生" }, { zh: "老师", py: "lǎoshī", ja: "先生" },
      { zh: "朋友", py: "péngyou", ja: "友人" }, { zh: "大家", py: "dàjiā", ja: "みんな" }
    ]},
    "ウ": { label: "飲み物", color: "slot-c", items: [
      { zh: "果汁", py: "guǒzhī", ja: "ジュース" }, { zh: "豆浆", py: "dòujiāng", ja: "豆乳" },
      { zh: "冰咖啡", py: "bīng kāfēi", ja: "アイスコーヒー" }, { zh: "奶茶", py: "nǎichá", ja: "ミルクティー" },
      { zh: "酸奶", py: "suānnǎi", ja: "ヨーグルト" }, { zh: "能量饮料", py: "néngliàng yǐnliào", ja: "エナジードリンク" }
    ]},
    "エ": { label: "持ち物", color: "slot-d", items: [
      { zh: "书", py: "shū", ja: "本" }, { zh: "铅笔", py: "qiānbǐ", ja: "鉛筆" },
      { zh: "橡皮", py: "xiàngpí", ja: "消しゴム" }, { zh: "球拍", py: "qiúpāi", ja: "ラケット" },
      { zh: "教科书", py: "jiàokēshū", ja: "教科書" }, { zh: "圆珠笔", py: "yuánzhūbǐ", ja: "ボールペン" }
    ]},
    "オ": { label: "作品", color: "slot-e", items: [
      { zh: "作品", py: "zuòpǐn", ja: "作品" }, { zh: "作文", py: "zuòwén", ja: "作文" },
      { zh: "报告", py: "bàogào", ja: "レポート" }, { zh: "海报", py: "hǎibào", ja: "ポスター" },
      { zh: "照片", py: "zhàopiàn", ja: "写真" }, { zh: "视频", py: "shìpín", ja: "動画" }
    ]}
  },
  drills: [
    { id: "l13_1", group: "1) “被”構文（食べられた）", label: "例1", a: "{ア}[被]谁[吃了]？", b: "{ア}[被]{イ}[吃了]。", jaHint: "アは誰に食べられた？→イに食べられた", defaults: { "ア": "蛋糕", "イ": "妹妹" } },
    { id: "l13_2", group: "1) “被”構文（飲み干された）", label: "例2", a: "我的{ウ}怎么没有了？", b: "你的{ウ}[被]{イ}[喝光了]。", jaHint: "君のウはイに飲み干されたよ", defaults: { "ウ": "果汁", "イ": "弟弟" } },
    { id: "l13_3", group: "1) “把”質問 → “被”回答！", label: "例3", a: "[把]你的{エ}借给我，好吗？", b: "我的{エ}[被]{イ}[借走了]。", jaHint: "貸して？→イに借りていかれちゃった！", defaults: { "エ": "书", "イ": "同学" } },
    { id: "l13_4", group: "1) “被”構文（肯定／否定）", label: "例4", a: "你的{オ}[被]学校[采用了]吗？", b: "我的{オ}[被]学校[采用了]。（否定：没被采用）", jaHint: "君のオは学校に採用された？", defaults: { "オ": "作品" } }
  ]
};
