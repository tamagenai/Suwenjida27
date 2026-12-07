/**
 * 《速問即答中国語》第1課〜第7課 教材データ
 * - 紙版の単色・狭小レイアウトを、色分けスロット（ア〜ク）＆視覚カード向けに再構造化
 */
window.SOKU_LESSONS = window.SOKU_LESSONS || {};

window.SOKU_LESSONS[1] = {
  meta: { num: 1, titleZh: "你经常去图书馆吗？", titlePy: "Nǐ jīngcháng qù túshūguǎn ma?", titleJa: "よく図書館に行きますか？", theme: "頻度副詞（常常・经常・有时・偶尔・从来不・根本不・总是・老是）" },
  dialogue: [
    { speaker: "大林", zh: "你经常去图书馆吗？", py: "Nǐ jīngcháng qù túshūguǎn ma?", ja: "よく図書館に行きますか？", highlights: ["经常"] },
    { speaker: "李莉", zh: "常去。有时去看报，有时去查资料，但我很少借小说。", py: "Cháng qù. Yǒushí qù kàn bào, yǒushí qù chá zīliào, dàn wǒ hěnshǎo jiè xiǎoshuō.", ja: "よく行きます。時々新聞を読みに行き、時々資料を調べに行きますが、小説はめったに借りません。", highlights: ["常", "有时", "很少"] },
    { speaker: "大林", zh: "那你不常看小说吗？", py: "Nà nǐ bùcháng kàn xiǎoshuō ma?", ja: "じゃあ、小説はあまり読まないのですか？", highlights: ["不常"] },
    { speaker: "李莉", zh: "从来不看。不过我偶尔会看看短视频。", py: "Cónglái bú kàn. Búguò wǒ ǒu'ěr huì kànkan duǎn shìpín.", ja: "これまで全く読みません。でもたまにショート動画を見ます。", highlights: ["从来不", "偶尔"] },
    { speaker: "大林", zh: "你总是那么忙，有时间看吗？", py: "Nǐ zǒngshì nàme máng, yǒu shíjiān kàn ma?", ja: "あなたはいつもあんなに忙しいのに、見る時間があるのですか？", highlights: ["总是"] },
    { speaker: "李莉", zh: "我常常借吃饭的时候看。", py: "Wǒ chángcháng jiè chīfàn de shíhou kàn.", ja: "私はよくご飯を食べる時間を利用して見ています。", highlights: ["常常"] },
    { speaker: "大林", zh: "那你也不怎么去看电影吧？", py: "Nà nǐ yě bùzěnme qù kàn diànyǐng ba?", ja: "じゃあ映画もあまり見に行きませんよね？", highlights: ["不怎么"] },
    { speaker: "李莉", zh: "是的。我根本没有时间去看。", py: "Shì de. Wǒ gēnběn méiyǒu shíjiān qù kàn.", ja: "そうです。見に行く時間が全然ありません。", highlights: ["根本没有"] },
    { speaker: "大林", zh: "这么说，书店你也不太常去吗？", py: "Zhème shuō, shūdiàn nǐ yě bú tài cháng qù ma?", ja: "そうすると、本屋にもあまりよくは行かないのですか？", highlights: ["不太常"] },
    { speaker: "李莉", zh: "以前老是去。有了网店后就不总去了。", py: "Yǐqián lǎoshì qù. Yǒu le wǎngdiàn hòu jiù bù zǒng qù le.", ja: "以前はしょっちゅう行っていました。ネットショップができてからはあまり行かなくなりました。", highlights: ["老是", "不总"] }
  ],
  grammar: [
    {
      title: "1. 頻度副詞の強弱スケール（高い → 低い → 否定）",
      badge: "視覚スケール",
      scale: ["老是 (しょっちゅう・不満)", "总是 (いつも)", "经常 ≈ 常常 (よく)", "有时 (時々)", "偶尔 (たまに)", "不常 / 很少 / 不怎么 (あまり〜ない)", "从来不 / 根本不 (全く〜ない)"],
      desc: "高頻度→低頻度→部分否定→全面否定の4グループで色分けして覚えると一瞬で整理できます。「总是／老是」は状態形容詞（大方・谦虚など）にも使えます。",
      qa: [
        { q: "你经常喝什么茶？", a: "有时喝红茶，有时喝绿茶。" },
        { q: "你常喝酒抽烟吗？", a: "我不常喝酒，也很少抽烟。" },
        { q: "你爸爸常抽烟吗？", a: "他从来不抽烟。" },
        { q: "你弟弟总是这么大方吗？", a: "他对别人总是很大方，就对我很小气。" }
      ]
    },
    {
      title: "2. 連動文（有时间 / 有机会）＆ 同時進行（〜的时候）",
      badge: "構文パターン",
      desc: "「主語＋有/没时间(机会)＋動詞句」と「主語＋(总是)在＋動詞①的时候＋動詞②」の2大パターンを速問即答で定着させます。",
      qa: [
        { q: "你有时间看电影吗？", a: "我没时间看电影，但有时间看小说。" },
        { q: "你哥哥喜欢什么时候听音乐？", a: "他喜欢开车的时候听音乐。" }
      ]
    }
  ],
  vocab: [
    { zh: "经常", py: "jīngcháng", pos: "副", ja: "しばしば、よく" },
    { zh: "常常", py: "chángcháng", pos: "副", ja: "たびたび、よく" },
    { zh: "有时", py: "yǒushí", pos: "副", ja: "時には、ある時は" },
    { zh: "偶尔", py: "ǒu'ěr", pos: "副", ja: "たまには" },
    { zh: "很少", py: "hěnshǎo", pos: "组", ja: "めったに〜ない" },
    { zh: "不怎么", py: "bùzěnme", pos: "副", ja: "あまり〜しない" },
    { zh: "总是", py: "zǒngshì", pos: "副", ja: "いつも、どうしても" },
    { zh: "老是", py: "lǎoshì", pos: "副", ja: "いつも、しょっちゅう" },
    { zh: "从来不", py: "cónglái bù", pos: "组", ja: "これまで一度も〜ない" },
    { zh: "根本不", py: "gēnběn bù", pos: "组", ja: "全然〜ない" },
    { zh: "短视频", py: "duǎnshìpín", pos: "名", ja: "ショート動画" },
    { zh: "网店", py: "wǎngdiàn", pos: "名", ja: "ネットショップ" }
  ],
  slots: {
    "ア": { label: "国名（去〜）", color: "slot-a", items: [
      { zh: "日本", py: "Rìběn", ja: "日本", pair: "日语" },
      { zh: "英国", py: "Yīngguó", ja: "イギリス", pair: "英语" },
      { zh: "法国", py: "Fǎguó", ja: "フランス", pair: "法语" },
      { zh: "德国", py: "Déguó", ja: "ドイツ", pair: "德语" },
      { zh: "俄国", py: "Éguó", ja: "ロシア", pair: "俄语" },
      { zh: "意大利", py: "Yìdàlì", ja: "イタリア", pair: "意大利语" },
      { zh: "中国", py: "Zhōngguó", ja: "中国", pair: "汉语" },
      { zh: "韩国", py: "Hánguó", ja: "韓国", pair: "韩语" }
    ]},
    "イ": { label: "言語（说〜）", color: "slot-b", items: [
      { zh: "日语", py: "Rìyǔ", ja: "日本語" },
      { zh: "英语", py: "Yīngyǔ", ja: "英語" },
      { zh: "法语", py: "Fǎyǔ", ja: "フランス語" },
      { zh: "德语", py: "Déyǔ", ja: "ドイツ語" },
      { zh: "俄语", py: "Éyǔ", ja: "ロシア語" },
      { zh: "意大利语", py: "Yìdàlìyǔ", ja: "イタリア語" },
      { zh: "汉语", py: "Hànyǔ", ja: "中国語" },
      { zh: "韩语", py: "Hányǔ", ja: "韓国語" }
    ]},
    "ウ": { label: "お茶（喝〜）", color: "slot-c", items: [
      { zh: "白茶", py: "báichá", ja: "白茶" },
      { zh: "花茶", py: "huāchá", ja: "ジャスミン茶等" },
      { zh: "奶茶", py: "nǎichá", ja: "ミルクティー" },
      { zh: "凉茶", py: "liángchá", ja: "涼茶（薬草茶）" },
      { zh: "果茶", py: "guǒchá", ja: "フルーツティー" },
      { zh: "乌龙茶", py: "wūlóngchá", ja: "ウーロン茶" },
      { zh: "麦茶", py: "màichá", ja: "麦茶" },
      { zh: "枸杞茶", py: "gǒuqǐchá", ja: "クコ茶" }
    ]},
    "エ": { label: "球技（打〜 / 〜赛）", color: "slot-d", items: [
      { zh: "篮球", py: "lánqiú", ja: "バスケ" },
      { zh: "羽毛球", py: "yǔmáoqiú", ja: "バドミントン" },
      { zh: "排球", py: "páiqiú", ja: "バレー" },
      { zh: "乒乓球", py: "pīngpāngqiú", ja: "卓球" },
      { zh: "手球", py: "shǒuqiú", ja: "ハンドボール" },
      { zh: "橄榄球", py: "gǎnlǎnqiú", ja: "ラグビー" },
      { zh: "网球", py: "wǎngqiú", ja: "テニス" },
      { zh: "保龄球", py: "bǎolíngqiú", ja: "ボウリング" }
    ]},
    "オ": { label: "〜のとき（〜的时候）", color: "slot-e", items: [
      { zh: "休息", py: "xiūxi", ja: "休む" },
      { zh: "散步", py: "sànbù", ja: "散歩する" },
      { zh: "跑步", py: "pǎobù", ja: "走る" },
      { zh: "走路", py: "zǒulù", ja: "歩く" },
      { zh: "开车", py: "kāichē", ja: "運転する" },
      { zh: "做饭", py: "zuòfàn", ja: "料理する" }
    ]},
    "カ": { label: "見る・読む（看〜）", color: "slot-f", items: [
      { zh: "报纸", py: "bàozhǐ", ja: "新聞" },
      { zh: "小说", py: "xiǎoshuō", ja: "小説" },
      { zh: "杂志", py: "zázhì", ja: "雑誌" },
      { zh: "电影", py: "diànyǐng", ja: "映画" },
      { zh: "漫画", py: "mànhuà", ja: "漫画" },
      { zh: "电视剧", py: "diànshìjù", ja: "ドラマ" }
    ]}
  },
  drills: [
    { id: "l1_1", group: "1) 常常・经常・常 と 有时・偶尔", label: "例1", a: "你爸爸[常常]去外国，[常]说外语吗？", b: "他[常]去{ア}，[常]说{イ}，[偶尔]也去{ア2}，说{イ2}。", jaHint: "よくアへ行きイを話し、たまにア2へ行ってイ2を話す", defaults: { "ア": "中国", "イ": "汉语", "ア2": "韩国", "イ2": "韩语" }, linkedPairs: [["ア", "イ"], ["ア2", "イ2"]] },
    { id: "l1_2", group: "1) 常常・经常・常 と 有时・偶尔", label: "例2", a: "你爷爷[经常]喝什么酒？", b: "他[有时]喝{ア}酒，[有时]喝{ア2}酒。", jaHint: "時々アの酒を飲み、時々ア2の酒を飲む", defaults: { "ア": "日本", "ア2": "法国" } },
    { id: "l1_3", group: "2) 从来不 と 根本不", label: "例3", a: "你妈妈[经常]喝什么茶？", b: "她[常]喝{ウ}，但[从来不]喝{ウ2}。", jaHint: "よくウを飲むが、ウ2はこれまで一度も飲まない", defaults: { "ウ": "奶茶", "ウ2": "凉茶" } },
    { id: "l1_4", group: "2) 从来不 と 根本不", label: "例4", a: "你姐姐[经常]打{エ}吗？", b: "她[根本不]会打，不过[偶尔]看看{エ}赛。", jaHint: "全然できないが、たまに試合を見る", defaults: { "エ": "篮球" } },
    { id: "l1_5", group: "3) 不常 と 很少", label: "例5", a: "你哥哥[经常]打{エ}吗？", b: "他[不常]打{エ}，也[很少]看{エ}赛。", jaHint: "あまりやらないし、試合もめったに見ない", defaults: { "エ": "网球" } },
    { id: "l1_6", group: "4) 同時進行（〜的时候）", label: "例6", a: "你奶奶[经常]听音乐吗？", b: "常听。她[总是]在{オ}的时候听音乐。", jaHint: "いつもオをする時に音楽を聴く", defaults: { "オ": "做饭" } },
    { id: "l1_7", group: "5) 連動文（有时间 / 有机会）", label: "例7", a: "你姐姐[有时间]看{カ}吗？", b: "她[有时间]看{カ2}，但[没时间]看{カ}。", jaHint: "カ2を見る時間はあるが、カを見る時間はない", defaults: { "カ": "小说", "カ2": "电视剧" } },
    { id: "l1_8", group: "5) 連動文（有时间 / 有机会）", label: "例8", a: "你爷爷[有机会]去{ア}吗？", b: "他[没机会]去{ア}，但[有机会]去{ア2}。", jaHint: "アへ行く機会はないが、ア2へ行く機会はある", defaults: { "ア": "法国", "ア2": "德国" } }
  ]
};

window.SOKU_LESSONS[2] = {
  meta: { num: 2, titleZh: "你现在有时间聊天儿吗？", titlePy: "Nǐ xiànzài yǒu shíjiān liáotiānr ma?", titleJa: "今おしゃべりする時間ある？", theme: "程度副詞（很・非常・比较・特别・有点儿・更・最・不太・根本不）" },
  dialogue: [
    { speaker: "大林", zh: "你现在有时间聊天儿吗？", py: "Nǐ xiànzài yǒu shíjiān liáotiānr ma?", ja: "今おしゃべりする時間ある？", highlights: [] },
    { speaker: "李莉", zh: "不行，我现在有点儿忙。", py: "Bùxíng, wǒ xiànzài yǒudiǎnr máng.", ja: "だめなの、今ちょっと忙しくて。", highlights: ["有点儿"] },
    { speaker: "大林", zh: "下午也很忙吗？", py: "Xiàwǔ yě hěn máng ma?", ja: "午後もとても忙しい？", highlights: ["很"] },
    { speaker: "李莉", zh: "我下午有课，也比较忙。", py: "Wǒ xiàwǔ yǒu kè, yě bǐjiào máng.", ja: "午後は授業があって、わりと忙しいの。", highlights: ["比较"] },
    { speaker: "大林", zh: "那晚上不太忙吧？", py: "Nà wǎnshang bú tài máng ba?", ja: "じゃあ夜はあまり忙しくないよね？", highlights: ["不太"] },
    { speaker: "李莉", zh: "晚上更忙，我得去打工。", py: "Wǎnshang gèng máng, wǒ děi qù dǎgōng.", ja: "夜はもっと忙しいの、バイトに行かなきゃ。", highlights: ["更"] },
    { speaker: "大林", zh: "我有事想跟你商量。", py: "Wǒ yǒu shì xiǎng gēn nǐ shāngliang.", ja: "君に相談したいことがあるんだ。", highlights: [] },
    { speaker: "李莉", zh: "对不起！我实在太忙了！", py: "Duìbuqǐ! Wǒ shízài tài máng le!", ja: "ごめんね！本当に忙しすぎて！", highlights: ["实在", "太", "了"] },
    { speaker: "大林", zh: "没关系。那你什么时候有时间？", py: "Méi guānxi. Nà nǐ shénme shíhou yǒu shíjiān?", ja: "大丈夫。じゃあいつ時間がある？", highlights: [] },
    { speaker: "李莉", zh: "我打工回来，咱们一边儿吃饭，一边儿商量吧。", py: "Wǒ dǎgōng huílai, zánmen yìbiānr chīfàn, yìbiānr shāngliang ba.", ja: "バイトから戻ったら、ご飯を食べながら相談しよう。", highlights: ["一边儿"] }
  ],
  grammar: [
    {
      title: "1. 常用程度副詞の4分類（プラス・マイナス・比較・否定）",
      badge: "視覚分類",
      scale: ["最 (一番)", "太〜了 / 特别 / 非常 / 十分", "很 / 比较", "有点儿 / 稍微有点儿 (マイナス)", "不太 / 不怎么 (部分否定)", "根本不 / 一点儿也不 (全面否定)"],
      desc: "「有点儿／稍微有点儿」は主に望ましくないマイナス評価（苦い・高い・短い等）に使うのがポイントです。",
      qa: [
        { q: "咖啡好喝吗？", a: "有点儿苦。" },
        { q: "这件衣服合适吗？", a: "稍微有点儿小。" },
        { q: "今天冷不冷？", a: "不怎么冷。" },
        { q: "你累不累？", a: "一点儿也不累。" }
      ]
    }
  ],
  vocab: [
    { zh: "聊天儿", py: "liáotiānr", pos: "动", ja: "おしゃべりをする" },
    { zh: "有点儿", py: "yǒudiǎnr", pos: "副", ja: "少し、ちょっと（マイナス）" },
    { zh: "比较", py: "bǐjiào", pos: "副", ja: "比較的、わりと" },
    { zh: "不太", py: "bútài", pos: "副", ja: "あまり〜ではない" },
    { zh: "更", py: "gèng", pos: "副", ja: "もっと、いっそう" },
    { zh: "特别", py: "tèbié", pos: "副", ja: "とりわけ、特に" },
    { zh: "稍微有点儿", py: "shāowēi yǒudiǎnr", pos: "组", ja: "やや、ほんの少し" },
    { zh: "一点儿也不", py: "yìdiǎnr yě bù", pos: "组", ja: "少しも〜ない" },
    { zh: "商量", py: "shāngliang", pos: "动", ja: "相談する" },
    { zh: "一边儿…一边儿…", py: "yìbiānr…yìbiānr…", pos: "副", ja: "〜しながら〜する" }
  ],
  slots: {
    "ア": { label: "程度副詞", color: "slot-a", items: [
      { zh: "很", py: "hěn", ja: "とても" }, { zh: "非常", py: "fēicháng", ja: "非常に" },
      { zh: "比较", py: "bǐjiào", ja: "わりに" }, { zh: "十分", py: "shífēn", ja: "大変" },
      { zh: "特别", py: "tèbié", ja: "とりわけ" }, { zh: "有点儿", py: "yǒudiǎnr", ja: "少し(マイナス)" },
      { zh: "稍微有点儿", py: "shāowēi yǒudiǎnr", ja: "やや" }, { zh: "不太", py: "bútài", ja: "あまり〜ない" },
      { zh: "不怎么", py: "bùzěnme", ja: "それほど〜ない" }, { zh: "根本不", py: "gēnběnbù", ja: "全然〜ない" },
      { zh: "一点儿也不", py: "yìdiǎnr yě bù", ja: "少しも〜ない" }
    ]},
    "イ": { label: "形容詞", color: "slot-b", items: [
      { zh: "高", py: "gāo", ja: "高い" }, { zh: "贵", py: "guì", ja: "値段が高い" },
      { zh: "短", py: "duǎn", ja: "短い" }, { zh: "长", py: "cháng", ja: "長い" },
      { zh: "大", py: "dà", ja: "大きい" }, { zh: "小", py: "xiǎo", ja: "小さい" },
      { zh: "热情", py: "rèqíng", ja: "親切・情熱的" }, { zh: "聪明", py: "cōngming", ja: "頭が良い" },
      { zh: "漂亮", py: "piàoliang", ja: "きれい" }, { zh: "帅气", py: "shuàiqi", ja: "かっこいい" },
      { zh: "大方", py: "dàfang", ja: "気前が良い" }, { zh: "谦虚", py: "qiānxū", ja: "謙虚だ" }
    ]},
    "ウ": { label: "味覚", color: "slot-c", items: [
      { zh: "辣", py: "là", ja: "辛い" }, { zh: "咸", py: "xián", ja: "しょっぱい" },
      { zh: "淡", py: "dàn", ja: "薄い" }, { zh: "酸", py: "suān", ja: "酸っぱい" },
      { zh: "甜", py: "tián", ja: "甘い" }, { zh: "苦", py: "kǔ", ja: "苦い" }
    ]},
    "エ": { label: "感覚", color: "slot-d", items: [
      { zh: "累", py: "lèi", ja: "疲れた" }, { zh: "饿", py: "è", ja: "お腹が空いた" },
      { zh: "渴", py: "kě", ja: "喉が渇いた" }, { zh: "困", py: "kùn", ja: "眠い" }
    ]},
    "オ": { label: "料理・名詞", color: "slot-e", items: [
      { zh: "四川菜", py: "Sìchuān cài", ja: "四川料理" }, { zh: "上海菜", py: "Shànghǎi cài", ja: "上海料理" },
      { zh: "北京菜", py: "Běijīng cài", ja: "北京料理" }, { zh: "广东菜", py: "Guǎngdōng cài", ja: "広東料理" },
      { zh: "山东菜", py: "Shāndōng cài", ja: "山東料理" }
    ]}
  },
  drills: [
    { id: "l2_1", group: "1) プラス評価の程度副詞", label: "例1", a: "你哥哥[很]{イ}吗？", b: "{ア}{イ}。", jaHint: "とても／非常に／とりわけ〜だ", defaults: { "ア": "特别", "イ": "高" } },
    { id: "l2_2", group: "2) マイナス評価の程度副詞", label: "例2", a: "这条裙子合适吗？", b: "[稍微有点儿]{イ}。", jaHint: "やや短い／小さい／大きい", defaults: { "イ": "短" } },
    { id: "l2_3", group: "2) マイナス評価の程度副詞", label: "例3", a: "这箱水果是不是[有点儿]{イ}？", b: "[太]{イ}[了]！", jaHint: "少し高くない？→高すぎるよ！", defaults: { "イ": "贵" } },
    { id: "l2_4", group: "2) マイナス評価（味覚）", label: "例4", a: "{オ}{ウ}不{ウ}？", b: "[太]{ウ}[了]！", jaHint: "オの料理はウですか？→ウすぎる！", defaults: { "オ": "四川菜", "ウ": "辣" } },
    { id: "l2_5", group: "3) 比較（更・最）", label: "例5", a: "你哥哥[真]{イ}！", b: "我弟弟[更]{イ}！", jaHint: "お兄さんすごいね！→弟はもっとだよ！", defaults: { "イ": "高" } },
    { id: "l2_6", group: "4) 部分的否定", label: "例7", a: "那个人[很]{イ}吗？", b: "[不太]{イ}。", jaHint: "あまり〜ではない", defaults: { "イ": "热情" } },
    { id: "l2_7", group: "5) 全面的否定", label: "例8", a: "{オ}{ウ}不{ウ}？", b: "[根本不]{ウ}。", jaHint: "全然ウくない", defaults: { "オ": "上海菜", "ウ": "辣" } },
    { id: "l2_8", group: "5) 全面的否定（感覚）", label: "例9", a: "你{エ}不{エ}？", b: "[一点儿也不]{エ}。", jaHint: "少しもエくない", defaults: { "エ": "累" } }
  ]
};

window.SOKU_LESSONS[3] = {
  meta: { num: 3, titleZh: "你一定累坏了吧？", titlePy: "Nǐ yídìng lèi huài le ba?", titleJa: "きっとひどく疲れたでしょう？", theme: "程度補語（极了・得很・得不得了・坏了・得要命・死了・得多）＆ 動詞＋完" },
  dialogue: [
    { speaker: "大林", zh: "你一定累坏了吧？", py: "Nǐ yídìng lèi huài le ba?", ja: "きっとひどく疲れたでしょう？", highlights: ["累坏了"] },
    { speaker: "李莉", zh: "我刚打完工回来，累得要命，困得要死。", py: "Wǒ gāng dǎ wán gōng huílai, lèi de yàomìng, kùn de yàosǐ.", ja: "バイトを終えて帰ってきたばかりで、疲れてたまらないし眠くて死にそう。", highlights: ["打完工", "累得要命", "困得要死"] },
    { speaker: "大林", zh: "你不饿吗？", py: "Nǐ bú è ma?", ja: "お腹は空いていないの？", highlights: [] },
    { speaker: "李莉", zh: "饿极了，都快饿死了！", py: "È jí le, dōu kuài è sǐ le!", ja: "めちゃくちゃお腹が空いて、もう飢え死にしそう！", highlights: ["饿极了", "饿死了"] },
    { speaker: "大林", zh: "那我们赶快去吃饭吧。", py: "Nà wǒmen gǎnkuài qù chīfàn ba.", ja: "じゃあ急いでご飯を食べに行こう。", highlights: ["赶快"] },
    { speaker: "李莉", zh: "我渴得不得了，真想喝杯咖啡。", py: "Wǒ kě de bùdéliǎo, zhēn xiǎng hē bēi kāfēi.", ja: "喉が渇いてたまらない、コーヒーが1杯飲みたいわ。", highlights: ["渴得不得了"] },
    { speaker: "大林", zh: "我们点冰咖啡怎么样？比热咖啡好喝得多。", py: "Wǒmen diǎn bīng kāfēi zěnmeyàng? Bǐ rè kāfēi hǎohē de duō.", ja: "アイスコーヒーにしない？ホットよりずっと美味しいよ。", highlights: ["好喝得多"] },
    { speaker: "李莉", zh: "店员怎么还不过来呀？急死了！", py: "Diànyuán zěnme hái bú guòlai ya? Jí sǐ le!", ja: "店員さんまだ来ないの？じれったくてたまらない！", highlights: ["急死了"] },
    { speaker: "大林", zh: "你看，店员们忙得不得了，你先喝一杯水吧！", py: "Nǐ kàn, diànyuánmen máng de bùdéliǎo, nǐ xiān hē yì bēi shuǐ ba!", ja: "ほら、店員さんたち大忙しだよ、まず水を1杯飲んで！", highlights: ["忙得不得了"] },
    { speaker: "李莉", zh: "是啊！今天客人比平时多多了。", py: "Shì a! Jīntiān kèrén bǐ píngshí duō duō le.", ja: "本当ね！今日のお客さんは普段よりずっと多いわ。", highlights: ["多多了"] }
  ],
  grammar: [
    {
      title: "1. 程度補語の使い分け（プラス両用 vs マイナス専用 vs 比較）",
      badge: "視覚分類",
      scale: ["両用：〜得很 / 〜极了 / 〜得不得了", "マイナス中心：〜坏了 / 〜死了 / 〜得要命 / 〜得要死", "比較の差：比〜＋形容詞＋得多 / 多了"],
      desc: "程度補語は形容詞の【後ろ】に付けて感情豊かに程度を表します。「〜得多／〜多了」は比較文の差を大きく強調します。",
      qa: [
        { q: "法国菜好吃吗？", a: "好吃极了，但是贵得不得了！" },
        { q: "飞机快，还是电车快？", a: "飞机比电车快多了。" },
        { q: "这本小说你看完了吗？", a: "我刚看完。" }
      ]
    }
  ],
  vocab: [
    { zh: "〜极了", py: "jí le", pos: "补", ja: "極めて〜、とても〜" },
    { zh: "〜得很", py: "de hěn", pos: "补", ja: "非常に〜" },
    { zh: "〜得不得了", py: "de bùdéliǎo", pos: "补", ja: "〜でたまらない" },
    { zh: "〜坏了", py: "huài le", pos: "补", ja: "ひどく〜だ（マイナス）" },
    { zh: "〜得要命", py: "de yàomìng", pos: "补", ja: "死ぬほど〜だ" },
    { zh: "〜死了", py: "sǐ le", pos: "补", ja: "〜でたまらない" },
    { zh: "〜得多 / 多了", py: "de duō / duō le", pos: "补", ja: "（比較で）ずっと〜" },
    { zh: "刚", py: "gāng", pos: "副", ja: "〜したばかり" },
    { zh: "完", py: "wán", pos: "动", ja: "〜し終わる" },
    { zh: "赶快", py: "gǎnkuài", pos: "副", ja: "急いで、すぐに" }
  ],
  slots: {
    "ア": { label: "学習科目", color: "slot-a", items: [
      { zh: "英语", py: "Yīngyǔ", ja: "英語" }, { zh: "汉语", py: "Hànyǔ", ja: "中国語" },
      { zh: "数学", py: "shùxué", ja: "数学" }, { zh: "物理", py: "wùlǐ", ja: "物理" },
      { zh: "化学", py: "huàxué", ja: "化学" }, { zh: "历史", py: "lìshǐ", ja: "歴史" },
      { zh: "音乐", py: "yīnyuè", ja: "音楽" }, { zh: "体育", py: "tǐyù", ja: "体育" }
    ]},
    "イ": { label: "形容詞", color: "slot-b", items: [
      { zh: "好", py: "hǎo", ja: "良い" }, { zh: "差", py: "chà", ja: "悪い" },
      { zh: "棒", py: "bàng", ja: "すごい" }, { zh: "帅", py: "shuài", ja: "かっこいい" },
      { zh: "聪明", py: "cōngming", ja: "賢い" }, { zh: "漂亮", py: "piàoliang", ja: "きれい" },
      { zh: "可爱", py: "kě'ài", ja: "かわいい" }, { zh: "大方", py: "dàfang", ja: "気前が良い" }
    ]},
    "ウ": { label: "味覚", color: "slot-c", items: [
      { zh: "辣", py: "là", ja: "辛い" }, { zh: "咸", py: "xián", ja: "しょっぱい" },
      { zh: "酸", py: "suān", ja: "酸っぱい" }, { zh: "甜", py: "tián", ja: "甘い" }, { zh: "苦", py: "kǔ", ja: "苦い" }
    ]},
    "エ": { label: "感覚", color: "slot-d", items: [
      { zh: "饿", py: "è", ja: "お腹が空いた" }, { zh: "渴", py: "kě", ja: "喉が渇いた" },
      { zh: "累", py: "lèi", ja: "疲れた" }, { zh: "困", py: "kùn", ja: "眠い" }
    ]},
    "オ": { label: "好/難＋感覚", color: "slot-e", items: [
      { zh: "好喝", py: "hǎohē", ja: "美味しい(飲)" }, { zh: "好吃", py: "hǎochī", ja: "美味しい(食)" },
      { zh: "难吃", py: "nánchī", ja: "まずい(食)" }, { zh: "好看", py: "hǎokàn", ja: "面白い・きれい" }
    ]},
    "カ": { label: "食べ物", color: "slot-f", items: [
      { zh: "饺子", py: "jiǎozi", ja: "餃子" }, { zh: "包子", py: "bāozi", ja: "肉まん" },
      { zh: "拉面", py: "lāmiàn", ja: "ラーメン" }, { zh: "炒面", py: "chǎomiàn", ja: "焼きそば" },
      { zh: "炒饭", py: "chǎofàn", ja: "チャーハン" }
    ]},
    "キ": { label: "お酒", color: "slot-g", items: [
      { zh: "清酒", py: "qīngjiǔ", ja: "日本酒" }, { zh: "白酒", py: "báijiǔ", ja: "白酒" },
      { zh: "果酒", py: "guǒjiǔ", ja: "果実酒" }, { zh: "葡萄酒", py: "pútáojiǔ", ja: "ワイン" }, { zh: "啤酒", py: "píjiǔ", ja: "ビール" }
    ]},
    "ク": { label: "書籍", color: "slot-h", items: [
      { zh: "小说", py: "xiǎoshuō", ja: "小説" }, { zh: "杂志", py: "zázhì", ja: "雑誌" },
      { zh: "漫画", py: "mànhuà", ja: "漫画" }, { zh: "画册", py: "huàcè", ja: "画集" }
    ]}
  },
  drills: [
    { id: "l3_1", group: "1) 両用の程度補語", label: "例1", a: "你哥哥的学习成绩怎么样？", b: "他{ア}[好得很]，{ア2}[差得不得了]。", jaHint: "アはとても良いが、ア2はひどく悪い", defaults: { "ア": "英语", "ア2": "数学" } },
    { id: "l3_2", group: "1) 両用の程度補語", label: "例2", a: "{キ}[好喝]吗？", b: "{キ}[好喝极了]！", jaHint: "キは美味しい？→最高に美味しい！", defaults: { "キ": "清酒" } },
    { id: "l3_3", group: "2) マイナス評価の程度補語", label: "例3", a: "你{エ}[坏了]吧？", b: "我{エ}[极了]，都快{エ}[死了]！", jaHint: "ひどくエでしょ？→死にそうなくらいエだよ！", defaults: { "エ": "饿" } },
    { id: "l3_4", group: "2) マイナス評価の程度補語", label: "例4", a: "这个{カ}[好不好吃]？", b: "[难吃死了]！{ウ}[得要命]！", jaHint: "まずくてたまらない！ウくて死にそう！", defaults: { "カ": "拉面", "ウ": "辣" } },
    { id: "l3_5", group: "3) 比較（得多 / 多了）", label: "例5", a: "你姐姐和你妹妹谁{ア}好？", b: "我姐姐比我妹妹{ア}[好得多]！", jaHint: "姉のほうが妹よりずっと良い", defaults: { "ア": "英语" } },
    { id: "l3_6", group: "3) 比較（得多 / 多了）", label: "例6", a: "你哥哥{イ}，还是你弟弟{イ}？", b: "我哥哥比我弟弟{イ}[多了]。", jaHint: "兄のほうが弟よりずっとイだ", defaults: { "イ": "帅" } },
    { id: "l3_7", group: "4) 動詞＋完 と 刚＋動詞", label: "例7", a: "{カ}你[吃完]了吗？", b: "我还没[吃完]。", jaHint: "カは食べ終わった？→まだ食べ終わっていない", defaults: { "カ": "饺子" } },
    { id: "l3_8", group: "4) 動詞＋完 と 刚＋動詞", label: "例8", a: "这本{ク}你[看完]了吗？", b: "我[刚看完]，很好看的。", jaHint: "読み終わったばかり、とても面白いよ", defaults: { "ク": "小说" } }
  ]
};

window.SOKU_LESSONS[4] = {
  meta: { num: 4, titleZh: "你现在最想吃什么？", titlePy: "Nǐ xiànzài zuì xiǎng chī shénme?", titleJa: "今一番何が食べたいですか？", theme: "程度幅のある述語（想・愿意・能・会・喜欢・爱・好/难＋動詞・容易）" },
  dialogue: [
    { speaker: "大林", zh: "你现在最想吃什么？", py: "Nǐ xiànzài zuì xiǎng chī shénme?", ja: "今一番何が食べたい？", highlights: ["最想吃"] },
    { speaker: "李莉", zh: "我最爱吃饺子，也很喜欢喝红茶。", py: "Wǒ zuì ài chī jiǎozi, yě hěn xǐhuan hē hóngchá.", ja: "餃子が一番大好きで、紅茶もとても好きよ。", highlights: ["最爱吃", "很喜欢喝"] },
    { speaker: "大林", zh: "那就先要两盘儿饺子，两杯红茶吧。", py: "Nà jiù xiān yào liǎng pánr jiǎozi, liǎng bēi hóngchá ba.", ja: "じゃあまず餃子2皿と紅茶2杯を注文しよう。", highlights: [] },
    { speaker: "大林", zh: "你慢点儿吃。吃太快，很容易胃疼。", py: "Nǐ màndiǎnr chī. Chī tài kuài, hěn róngyì wèiténg.", ja: "ゆっくり食べて。早食いすると胃が痛くなりやすいよ。", highlights: ["很容易"] },
    { speaker: "李莉", zh: "我没吃饱，再要两盘儿吧。", py: "Wǒ méi chībǎo, zài yào liǎng pánr ba.", ja: "まだお腹いっぱいじゃないの、あと2皿たのもう。", highlights: [] },
    { speaker: "大林", zh: "你太能吃了！吃太多，不容易消化。", py: "Nǐ tài néng chī le! Chī tài duō, bù róngyì xiāohuà.", ja: "本当によく食べるね！食べすぎると消化しにくいよ。", highlights: ["太能吃", "不容易"] },
    { speaker: "李莉", zh: "没问题。越能吃越说明我能干。", py: "Méi wèntí. Yuè néng chī yuè shuōmíng wǒ nénggàn.", ja: "大丈夫。よく食べるほど働き者ってことよ。", highlights: ["越", "能干"] },
    { speaker: "大林", zh: "你真会开玩笑！对了，这个软件难学吗？", py: "Nǐ zhēn huì kāi wánxiào! Duìle, zhège ruǎnjiàn nánxué ma?", ja: "本当に冗談がうまいね！ところでこのソフトは学びにくい？", highlights: ["真会", "难学"] },
    { speaker: "李莉", zh: "不难，很好操作，一学就会。你要是愿意学，我可以教你。", py: "Bù nán, hěn hǎo cāozuò, yì xué jiù huì. Nǐ yàoshi yuànyì xué, wǒ kěyǐ jiāo nǐ.", ja: "難しくないよ、操作しやすくてすぐ覚えられる。学びたいなら教えるよ。", highlights: ["很好操作", "愿意学"] },
    { speaker: "大林", zh: "那太好了，我很愿意学一学！", py: "Nà tài hǎo le, wǒ hěn yuànyì xué yi xué!", ja: "それは最高だ、ぜひ喜んで学びたいよ！", highlights: ["很愿意"] }
  ],
  grammar: [
    {
      title: "1. 程度副詞・補語がつく動詞句（想/愿意・能/会・好/难＋動詞）",
      badge: "重要対比",
      scale: ["想(したい) vs 愿意(喜んで〜する)", "能(量的に多くできる) vs 会(要領よく上手に)", "好＋動詞(〜しやすい) vs 难＋動詞(〜しにくい)"],
      desc: "「能吃（大食いだ）」「会开玩笑（冗談がうまい）」「好操作（操作しやすい）」のように、形容詞と同じく程度副詞・程度補語で修飾できます。",
      qa: [
        { q: "你想不想学开车？", a: "我特别想学开车。" },
        { q: "你愿不愿意教我骑马？", a: "我很愿意教你骑马。" }
      ]
    }
  ],
  vocab: [
    { zh: "愿意", py: "yuànyì", pos: "助", ja: "喜んで〜する" },
    { zh: "能", py: "néng", pos: "助", ja: "（量的に）よく〜できる" },
    { zh: "会", py: "huì", pos: "助", ja: "上手に〜できる" },
    { zh: "容易", py: "róngyì", pos: "形", ja: "〜しやすい" },
    { zh: "好＋動詞", py: "hǎo + V", pos: "组", ja: "〜しやすい" },
    { zh: "难＋動詞", py: "nán + V", pos: "组", ja: "〜しにくい" },
    { zh: "开玩笑", py: "kāi wánxiào", pos: "动", ja: "冗談を言う" },
    { zh: "吹牛", py: "chuīniú", pos: "动", ja: "ほらを吹く" },
    { zh: "操作", py: "cāozuò", pos: "动", ja: "操作する" },
    { zh: "软件", py: "ruǎnjiàn", pos: "名", ja: "ソフトウェア" }
  ],
  slots: {
    "ア": { label: "程度副詞", color: "slot-a", items: [
      { zh: "很", py: "hěn", ja: "とても" }, { zh: "非常", py: "fēicháng", ja: "非常に" },
      { zh: "特别", py: "tèbié", ja: "とりわけ" }, { zh: "十分", py: "shífēn", ja: "大変" },
      { zh: "不太", py: "bútài", ja: "あまり〜ない" }, { zh: "根本不", py: "gēnběnbù", ja: "全然〜ない" }
    ]},
    "イ": { label: "動詞＋目的語（学/教〜）", color: "slot-b", items: [
      { zh: "开飞机", py: "kāi fēijī", ja: "飛行機を操縦" }, { zh: "开车", py: "kāichē", ja: "運転する" },
      { zh: "骑马", py: "qímǎ", ja: "乗馬する" }, { zh: "包饺子", py: "bāo jiǎozi", ja: "餃子を包む" },
      { zh: "做饭", py: "zuòfàn", ja: "料理する" }, { zh: "打网球", py: "dǎ wǎngqiú", ja: "テニスをする" },
      { zh: "拉二胡", py: "lā èrhú", ja: "二胡を弾く" }, { zh: "弹吉他", py: "tán jítā", ja: "ギターを弾く" }
    ]},
    "ウ": { label: "国名", color: "slot-c", items: [
      { zh: "中国", py: "Zhōngguó", ja: "中国" }, { zh: "日本", py: "Rìběn", ja: "日本" },
      { zh: "韩国", py: "Hánguó", ja: "韓国" }, { zh: "美国", py: "Měiguó", ja: "アメリカ" },
      { zh: "法国", py: "Fǎguó", ja: "フランス" }, { zh: "英国", py: "Yīngguó", ja: "イギリス" }
    ]},
    "エ": { label: "作品・映像", color: "slot-d", items: [
      { zh: "小说", py: "xiǎoshuō", ja: "小説" }, { zh: "电影", py: "diànyǐng", ja: "映画" },
      { zh: "电视剧", py: "diànshìjù", ja: "ドラマ" }
    ]},
    "オ": { label: "料理・麺", color: "slot-e", items: [
      { zh: "菜", py: "cài", ja: "料理" }, { zh: "汤", py: "tāng", ja: "スープ" },
      { zh: "意大利面", py: "Yìdàlìmiàn", ja: "パスタ" }, { zh: "乌冬面", py: "wūdōngmiàn", ja: "うどん" },
      { zh: "炸酱面", py: "zhájiàngmiàn", ja: "ジャージャー麺" }
    ]},
    "ク": { label: "程度補語", color: "slot-h", items: [
      { zh: "得很", py: "de hěn", ja: "非常に" }, { zh: "极了", py: "jí le", ja: "極めて" },
      { zh: "得要命", py: "de yàomìng", ja: "死ぬほど" }, { zh: "得不得了", py: "de bùdéliǎo", ja: "たまらなく" }
    ]}
  },
  drills: [
    { id: "l4_1", group: "1) 想＋動詞 と 愿意＋動詞", label: "例1", a: "你[想不想]学{イ}？", b: "我{ア}[想]学{イ}。", jaHint: "イを学びたい？→とても学びたい！", defaults: { "ア": "特别", "イ": "开飞机" } },
    { id: "l4_2", group: "1) 想＋動詞 と 愿意＋動詞", label: "例2", a: "你[愿不愿意]教我{イ}？", b: "我{ア}[愿意]教你{イ}。", jaHint: "私にイを教えてくれる？→喜んで教えるよ！", defaults: { "ア": "很", "イ": "骑马" } },
    { id: "l4_3", group: "2) 能＋動詞 と 会＋動詞", label: "例4", a: "你爷爷[会]{イ}吗？", b: "他[根本不][会]{イ}。", jaHint: "おじいさんはイできる？→全然できない", defaults: { "イ": "做饭" } },
    { id: "l4_4", group: "3) 喜欢 と 爱", label: "例5", a: "你爷爷最[喜欢]喝什么酒？", b: "他最[喜欢]喝{ウ}酒。", jaHint: "ウのお酒を飲むのが一番好き", defaults: { "ウ": "日本" } },
    { id: "l4_5", group: "3) 喜欢 と 爱", label: "例6", a: "你妈妈[爱]看什么{エ}？", b: "她[特别][爱]看{ウ}{エ}。", jaHint: "ウのエを見るのが特に大好き", defaults: { "ウ": "法国", "エ": "小说" } },
    { id: "l4_6", group: "4) 好/难＋動詞", label: "例7", a: "你哥哥做的{オ}[真难吃]！", b: "我爸爸做的{オ}[更难吃]！", jaHint: "兄の作ったオまずい！→父のはもっとまずい！", defaults: { "オ": "炸酱面" } },
    { id: "l4_7", group: "4) 好/难＋動詞", label: "例8", a: "{イ}[好学]吗？", b: "[难学]{ク}！", jaHint: "イは学びやすい？→死ぬほど学びにくい！", defaults: { "イ": "开飞机", "ク": "得要命" } }
  ]
};

window.SOKU_LESSONS[5] = {
  meta: { num: 5, titleZh: "暑假你打算做什么？", titlePy: "Shǔjià nǐ dǎsuàn zuò shénme?", titleJa: "夏休みは何をするつもり？", theme: "予定と意志の使い分け（打算 vs 准备 ／ 想 vs 要）" },
  dialogue: [
    { speaker: "李莉", zh: "你不是有事要跟我商量吗？", py: "Nǐ bú shì yǒu shì yào gēn wǒ shāngliang ma?", ja: "私に相談したいことがあるって言ってたよね？", highlights: ["要"] },
    { speaker: "大林", zh: "对，我想知道暑假你有什么打算？", py: "Duì, wǒ xiǎng zhīdào shǔjià nǐ yǒu shénme dǎsuàn?", ja: "うん、夏休みにどんな予定があるか知りたくて。", highlights: ["想", "打算"] },
    { speaker: "李莉", zh: "我还没定。暑假你打算做什么？", py: "Wǒ hái méi dìng. Shǔjià nǐ dǎsuàn zuò shénme?", ja: "まだ決めてないの。あなたは夏休み何をするつもり？", highlights: ["打算"] },
    { speaker: "大林", zh: "我打算去中国留学。", py: "Wǒ dǎsuàn qù Zhōngguó liúxué.", ja: "中国へ留学するつもりなんだ。", highlights: ["打算"] },
    { speaker: "李莉", zh: "你准备去哪个大学？", py: "Nǐ zhǔnbèi qù nǎge dàxué?", ja: "どの大学へ行く予定なの？", highlights: ["准备"] },
    { speaker: "大林", zh: "我想去北京的大学。", py: "Wǒ xiǎng qù Běijīng de dàxué.", ja: "北京の大学へ行きたいな。", highlights: ["想"] },
    { speaker: "李莉", zh: "为什么一定要去北京呢？", py: "Wèishénme yídìng yào qù Běijīng ne?", ja: "どうしてどうしても北京へ行きたいの？", highlights: ["一定要"] },
    { speaker: "大林", zh: "因为我妹妹家在北京。", py: "Yīnwèi wǒ mèimei jiā zài Běijīng.", ja: "妹の家が北京にあるからさ。", highlights: ["因为"] },
    { speaker: "李莉", zh: "你妹妹家在北京？我怎么不知道？", py: "Nǐ mèimei jiā zài Běijīng? Wǒ zěnme bù zhīdào?", ja: "妹さんの家が北京に？私なんで知らなかったんだろう？", highlights: [] },
    { speaker: "大林", zh: "你忘了？我有个妹妹叫李莉，她家就在北京啊！", py: "Nǐ wàng le? Wǒ yǒu ge mèimei jiào Lǐ Lì, tā jiā jiù zài Běijīng a!", ja: "忘れたの？僕には李莉っていう妹がいて、その家がまさに北京だよ！", highlights: ["就"] }
  ],
  grammar: [
    {
      title: "1. “打算”（心づもり）vs “准备”（具体的準備・行動段階）",
      badge: "使い分け",
      desc: "「〜するつもり」では両者交換可能ですが、具体的な準備行動（正在准备 / 开始准备 / 随时准备 / 一毕业就准备）には“准备”のみ使えます！",
      qa: [
        { q: "明年你打算去哪儿留学？", a: "我准备去北京留学。" },
        { q: "你们什么时候准备结婚？", a: "我们一毕业就准备结婚。" }
      ]
    },
    {
      title: "2. “想”（願望・程度副詞OK）vs “要”（強い決意・必須）",
      badge: "使い分け",
      desc: "“很想〜 / 想得不得了”は○ですが、“一定要 / 必须要”のように強い決心・必須の文脈では“要”を使います。",
      qa: [
        { q: "你很想去上海吗？", a: "我想去得不得了。" },
        { q: "你为什么一定要去法国留学？", a: "因为我特别想研究法国历史。" }
      ]
    }
  ],
  vocab: [
    { zh: "打算", py: "dǎsuàn", pos: "动/名", ja: "〜するつもり、計画" },
    { zh: "准备", py: "zhǔnbèi", pos: "动", ja: "準備する、〜する予定" },
    { zh: "想", py: "xiǎng", pos: "助动", ja: "〜したいと思う" },
    { zh: "要", py: "yào", pos: "助动", ja: "〜するつもり、〜ねばならない" },
    { zh: "黄金周", py: "huángjīnzhōu", pos: "名", ja: "ゴールデンウィーク" },
    { zh: "留学", py: "liúxué", pos: "动", ja: "留学する" },
    { zh: "研究", py: "yánjiū", pos: "动", ja: "研究する" },
    { zh: "专业", py: "zhuānyè", pos: "名", ja: "専攻、専門" }
  ],
  slots: {
    "ア": { label: "時期・休日", color: "slot-a", items: [
      { zh: "暑假", py: "shǔjià", ja: "夏休み" }, { zh: "寒假", py: "hánjià", ja: "冬休み" },
      { zh: "春假", py: "chūnjià", ja: "春休み" }, { zh: "黄金周", py: "huángjīnzhōu", ja: "GW" },
      { zh: "春节", py: "chūnjié", ja: "春節" }, { zh: "圣诞节", py: "shèngdànjié", ja: "クリスマス" }
    ]},
    "イ": { label: "目的地（国名）", color: "slot-b", items: [
      { zh: "中国", py: "Zhōngguó", ja: "中国" }, { zh: "美国", py: "Měiguó", ja: "アメリカ" },
      { zh: "英国", py: "Yīngguó", ja: "イギリス" }, { zh: "法国", py: "Fǎguó", ja: "フランス" },
      { zh: "德国", py: "Déguó", ja: "ドイツ" }, { zh: "韩国", py: "Hánguó", ja: "韓国" }, { zh: "日本", py: "Rìběn", ja: "日本" }
    ]},
    "ウ": { label: "目的（動詞）", color: "slot-c", items: [
      { zh: "留学", py: "liúxué", ja: "留学する" }, { zh: "旅游", py: "lǚyóu", ja: "観光する" },
      { zh: "旅行", py: "lǚxíng", ja: "旅行する" }, { zh: "参观", py: "cānguān", ja: "見学する" },
      { zh: "出差", py: "chūchāi", ja: "出張する" }
    ]},
    "エ": { label: "学ぶこと", color: "slot-d", items: [
      { zh: "学开飞机", py: "xué kāifēijī", ja: "飛行機操縦を学ぶ" }, { zh: "学开车", py: "xué kāichē", ja: "運転を学ぶ" },
      { zh: "学骑马", py: "xué qímǎ", ja: "乗馬を学ぶ" }, { zh: "学说英语", py: "xué shuō Yīngyǔ", ja: "英語を学ぶ" }
    ]},
    "オ": { label: "料理", color: "slot-e", items: [
      { zh: "北京菜", py: "Běijīng cài", ja: "北京料理" }, { zh: "东北菜", py: "Dōngběi cài", ja: "東北料理" },
      { zh: "山东菜", py: "Shāndōng cài", ja: "山東料理" }, { zh: "湖南菜", py: "Húnán cài", ja: "湖南料理" }
    ]},
    "カ": { label: "専門分野", color: "slot-f", items: [
      { zh: "历史", py: "lìshǐ", ja: "歴史" }, { zh: "文化", py: "wénhuà", ja: "文化" },
      { zh: "经济", py: "jīngjì", ja: "経済" }, { zh: "法律", py: "fǎlǜ", ja: "法律" },
      { zh: "建筑", py: "jiànzhù", ja: "建築" }, { zh: "医学", py: "yīxué", ja: "医学" },
      { zh: "音乐", py: "yīnyuè", ja: "音楽" }, { zh: "美术", py: "měishù", ja: "美術" }
    ]}
  },
  drills: [
    { id: "l5_1", group: "1) 打算 と 准备", label: "例1", a: "{ア}你[打算]做什么？", b: "{ア}我[打算]去{イ}{ウ}。", jaHint: "アにイへウしに行くつもり", defaults: { "ア": "黄金周", "イ": "中国", "ウ": "旅游" } },
    { id: "l5_2", group: "1) 打算 と 准备", label: "例2", a: "你[准备]去哪个国家{ウ}？", b: "我[准备]去{イ}{ウ}。", jaHint: "イへウしに行く予定", defaults: { "イ": "中国", "ウ": "旅游" } },
    { id: "l5_3", group: "1) 打算 と 准备", label: "例3", a: "{ア}你[打算]做什么？", b: "我[准备]去{イ}{エ}。", jaHint: "イへエしに行く予定", defaults: { "ア": "暑假", "イ": "美国", "エ": "学开飞机" } },
    { id: "l5_4", group: "2) 想 と 要", label: "例5", a: "你现在最[想吃]什么？", b: "我最[想吃]你妈妈做的{オ}。", jaHint: "お母さんの作ったオが一番食べたい", defaults: { "オ": "北京菜" } },
    { id: "l5_5", group: "2) 想 と 要", label: "例6", a: "你现在最[想喝]什么酒？", b: "我最[想喝]{イ}酒。", jaHint: "イのお酒が一番飲みたい", defaults: { "イ": "日本" } },
    { id: "l5_6", group: "2) 想 と 要", label: "例7", a: "你最[想]研究什么专业？", b: "我最[想]研究{イ}{カ}。", jaHint: "イのカの専門を研究したい", defaults: { "イ": "法国", "カ": "历史" } },
    { id: "l5_7", group: "2) 想 と 要", label: "例8", a: "你为什么[一定要]去{イ}留学呢？", b: "因为我[特别想]研究{イ}{カ}。", jaHint: "どうしても行きたい理由を言う", defaults: { "イ": "法国", "カ": "历史" } }
  ]
};

window.SOKU_LESSONS[6] = {
  meta: { num: 6, titleZh: "飞机快起飞了吧？", titlePy: "Fēijī kuài qǐfēi le ba?", titleJa: "飛行機はもうすぐ離陸ですよね？", theme: "将然相（快〜了 vs 就要〜了／要〜了 の使い分け＋交通アナウンス）" },
  dialogue: [
    { speaker: "大林", zh: "快十点了。飞机快起飞了吧？", py: "Kuài shí diǎn le. Fēijī kuài qǐfēi le ba?", ja: "もうすぐ10時だよ。飛行機はもうすぐ離陸かな？", highlights: ["快", "了"] },
    { speaker: "李莉", zh: "还有三十分钟飞机就要起飞了。", py: "Hái yǒu sānshí fēnzhōng fēijī jiùyào qǐfēi le.", ja: "あと30分で飛行機が離陸するわ。", highlights: ["还有三十分钟", "就要", "了"] },
    { speaker: "广播", zh: "去北京的旅客请注意，马上就要开始登机了。", py: "Qù Běijīng de lǚkè qǐng zhùyì, mǎshàng jiùyào kāishǐ dēngjī le.", ja: "北京行きのお客様にご案内します。まもなく搭乗を開始します。", highlights: ["马上就要", "了"] },
    { speaker: "广播", zh: "请您携带好随身行李，出示您的登机牌。", py: "Qǐng nín xiédài hǎo suíshēn xíngli, chūshì nín de dēngjīpái.", ja: "お手回り品をお持ちになり、搭乗券をご提示ください。", highlights: [] },
    { speaker: "大林", zh: "都等了快半个小时了！怎么还不起飞呀？", py: "Dōu děng le kuài bàn ge xiǎoshí le! Zěnme hái bù qǐfēi ya?", ja: "もう30分近く待ったよ！どうしてまだ離陸しないの？", highlights: ["快半个小时了"] },
    { speaker: "李莉", zh: "快了，飞机马上就要起飞了。", py: "Kuài le, fēijī mǎshàng jiùyào qǐfēi le.", ja: "もうすぐよ、まもなく離陸するわ。", highlights: ["快了", "马上就要"] },
    { speaker: "广播", zh: "各位旅客请注意，再过五分钟飞机就要起飞了。请您系好安全带。祝您旅途愉快！", py: "Gèwèi lǚkè qǐng zhùyì, zài guò wǔ fēnzhōng fēijī jiùyào qǐfēi le. Qǐng nín jì hǎo ānquándài. Zhù nín lǚtú yúkuài!", ja: "皆様ご注意下さい。あと5分で離陸します。シートベルトをお締め下さい。良いご旅行を！", highlights: ["再过五分钟", "就要"] }
  ],
  grammar: [
    {
      title: "1. “快〜了”（接近過程・数量詞OK）vs “就要〜了”（時間詞あり！）",
      badge: "最重要ルール",
      scale: ["数量詞の前（快三点了 / 快三年了 / 快十岁了）→ 快〜了 のみ ○", "具体的な時間名詞の前（下个月就要〜了 / 还有30分钟就要〜了）→ 就要〜了 のみ ○"],
      desc: "時間・年齢・期間の「もうすぐ〜になる」は必ず“快〜了”、一方で「来月・あと5分で〜になる」と具体的な時間詞がある場合は必ず“就要〜了（要〜了）”を使います！",
      qa: [
        { q: "现在几点了？", a: "都快三点了。" },
        { q: "你学汉语学了几年了？", a: "我学了快三年了。" },
        { q: "听说你姐姐快结婚了，是真的吗？", a: "对，她明年春节就要结婚了。" }
      ]
    }
  ],
  vocab: [
    { zh: "快〜了", py: "kuài…le", pos: "组", ja: "もうすぐ〜（数量詞OK）" },
    { zh: "就要〜了", py: "jiùyào…le", pos: "组", ja: "まもなく〜（時間詞と併用）" },
    { zh: "起飞", py: "qǐfēi", pos: "动", ja: "離陸する" },
    { zh: "登机", py: "dēngjī", pos: "动", ja: "搭乗する" },
    { zh: "马上", py: "mǎshàng", pos: "副", ja: "すぐに、まもなく" },
    { zh: "广播", py: "guǎngbō", pos: "名/动", ja: "放送（する）" },
    { zh: "随身行李", py: "suíshēn xíngli", pos: "名", ja: "手荷物" },
    { zh: "旅途愉快", py: "lǚtú yúkuài", pos: "组", ja: "楽しいご旅行を" }
  ],
  slots: {
    "ア": { label: "時期・祝日", color: "slot-a", items: [
      { zh: "圣诞节", py: "shèngdànjié", ja: "クリスマス" }, { zh: "春节", py: "chūnjié", ja: "春節" },
      { zh: "元旦", py: "yuándàn", ja: "元旦" }, { zh: "暑假", py: "shǔjià", ja: "夏休み" },
      { zh: "黄金周", py: "huángjīnzhōu", ja: "GW" }, { zh: "中秋节", py: "zhōngqiūjié", ja: "中秋節" }
    ]},
    "イ": { label: "行き先", color: "slot-b", items: [
      { zh: "美国", py: "Měiguó", ja: "アメリカ" }, { zh: "中国", py: "Zhōngguó", ja: "中国" },
      { zh: "上海", py: "Shànghǎi", ja: "上海" }, { zh: "英国", py: "Yīngguó", ja: "イギリス" },
      { zh: "法国", py: "Fǎguó", ja: "フランス" }, { zh: "韩国", py: "Hánguó", ja: "韓国" }
    ]},
    "ウ": { label: "目的", color: "slot-c", items: [
      { zh: "留学", py: "liúxué", ja: "留学" }, { zh: "出差", py: "chūchāi", ja: "出張" },
      { zh: "旅游", py: "lǚyóu", ja: "観光" }, { zh: "参观", py: "cānguān", ja: "見学" }
    ]},
    "エ": { label: "学ぶ・教える内容", color: "slot-d", items: [
      { zh: "日语", py: "Rìyǔ", ja: "日本語" }, { zh: "开飞机", py: "kāi fēijī", ja: "飛行機操縦" },
      { zh: "开车", py: "kāichē", ja: "運転" }, { zh: "弹钢琴", py: "tán gāngqín", ja: "ピアノ" },
      { zh: "游泳", py: "yóuyǒng", ja: "水泳" }, { zh: "打网球", py: "dǎ wǎngqiú", ja: "テニス" }
    ]},
    "オ": { label: "専門", color: "slot-e", items: [
      { zh: "法律", py: "fǎlǜ", ja: "法律" }, { zh: "历史", py: "lìshǐ", ja: "歴史" },
      { zh: "经济", py: "jīngjì", ja: "経済" }, { zh: "医学", py: "yīxué", ja: "医学" },
      { zh: "建筑", py: "jiànzhù", ja: "建築" }, { zh: "教育", py: "jiàoyù", ja: "教育" }
    ]}
  },
  drills: [
    { id: "l6_1", group: "1) 快〜了（数量・時期）", label: "例2", a: "今天几月几号了？", b: "快{ア}[了]！", jaHint: "もうすぐア（祝日・休み）だよ！", defaults: { "ア": "圣诞节" } },
    { id: "l6_2", group: "1) 快〜了（期間の継続）", label: "例4", a: "你哥哥去{イ}{ウ}多长时间了？", b: "我哥哥去{イ}{ウ}[快]三年[了]。", jaHint: "もうすぐ3年になる（数量詞の前は快！）", defaults: { "イ": "美国", "ウ": "留学" } },
    { id: "l6_3", group: "1) 快〜了（教えた年数）", label: "例5", a: "你妈妈教{エ}教了几年了？", b: "我妈妈教{エ}教了[快]六年[了]。", jaHint: "教えてもうすぐ6年になる", defaults: { "エ": "日语" } },
    { id: "l6_4", group: "1) 快〜了（研究年数）", label: "例6", a: "你爸爸研究{オ}研究了几年了？", b: "我爸爸研究{オ}研究了[快]八年[了]。", jaHint: "研究してもうすぐ8年になる", defaults: { "オ": "法律" } },
    { id: "l6_5", group: "2) 就要〜了（時間詞あり）", label: "例7", a: "听说你姐姐[快]结婚[了]，是真的吗？", b: "对，她明年{ア}[就要]结婚[了]。", jaHint: "時間詞「明年ア」があるから就要〜了！", defaults: { "ア": "春节" } },
    { id: "l6_6", group: "2) 就要〜了（時間詞あり）", label: "例8", a: "[快]{ア}[了]吧？", b: "对，下个星期三[就要]{ア}[了]。", jaHint: "来週水曜がもうアだよ", defaults: { "ア": "春节" } },
    { id: "l6_7", group: "2) 就要〜了（時間詞あり）", label: "例9", a: "听说你哥哥[快]去{イ}[了]，是吗？", b: "对，他下个月[就要]去{イ}{ウ}[了]。", jaHint: "来月イへウに行くよ", defaults: { "イ": "上海", "ウ": "出差" } }
  ]
};

window.SOKU_LESSONS[7] = {
  meta: { num: 7, titleZh: "外边下起雨来了", titlePy: "Wàibian xià qǐ yǔ lái le", titleJa: "外は雨が降り出しました", theme: "起動相（开始〜 vs 〜起来 の使い分け・〜起来の様態引用）" },
  dialogue: [
    { speaker: "李莉", zh: "你看！外边下起雨来了。", py: "Nǐ kàn! Wàibian xià qǐ yǔ lái le.", ja: "ほら見て！外は雨が降り出したよ。", highlights: ["下起", "来"] },
    { speaker: "大林", zh: "会不会影响飞机起飞呀？", py: "Huì bu huì yǐngxiǎng fēijī qǐfēi ya?", ja: "飛行機の離陸に影響しないかな？", highlights: [] },
    { speaker: "李莉", zh: "不会，这点儿小雨，没问题的。", py: "Bú huì, zhè diǎnr xiǎoyǔ, méi wèntí de.", ja: "大丈夫、これくらいの小雨なら問題ないわ。", highlights: [] },
    { speaker: "广播", zh: "各位旅客，飞机开始进入跑道，马上就要起飞了。请您系好安全带，不要在机舱内走动。", py: "Gèwèi lǚkè, fēijī kāishǐ jìnrù pǎodào, mǎshàng jiùyào qǐfēi le. Qǐng nín jì hǎo ānquándài, búyào zài jīcāng nèi zǒudòng.", ja: "皆様、飛行機は滑走路に入ります。まもなく離陸します。シートベルトをお締め下さい。", highlights: ["开始", "马上就要"] },
    { speaker: "广播", zh: "各位旅客，飞机已进入三千米高空，开始匀速飞行。现在开始向您提供午餐。", py: "Gèwèi lǚkè, fēijī yǐ jìnrù sānqiān mǐ gāokōng, kāishǐ yúnsù fēixíng. Xiànzài kāishǐ xiàng nín tígòng wǔcān.", ja: "高度3000mに達し巡航飛行に入りました。ただいまより昼食をご提供します。", highlights: ["开始"] }
  ],
  grammar: [
    {
      title: "1. “开始〜”（時間の座標）vs “〜起来”（生き生きとした動作・様態）",
      badge: "使い分け",
      scale: ["時間詞あり（八点半开始 / 五岁就开始）→ 开始〜 のみ ○", "擬声語・比喩描写（哈哈大笑起来 / 像小鸟一样唱起歌来）→ 〜起来 のみ ○"],
      desc: "動賓動詞（唱歌・滑冰・弹钢琴）に“起来”を付けるときは必ず間に目的語を挟みます（唱起歌来／滑起冰来）！",
      qa: [
        { q: "你们几点上课？", a: "我们八点半开始上课。" },
        { q: "你姐姐滑冰滑得怎么样？", a: "她滑起冰来比专业选手还潇洒。" }
      ]
    }
  ],
  vocab: [
    { zh: "〜起来", py: "qǐlái", pos: "补", ja: "〜しだす、〜しはじめる" },
    { zh: "开始", py: "kāishǐ", pos: "动", ja: "〜しはじめる（時間点）" },
    { zh: "影响", py: "yǐngxiǎng", pos: "动", ja: "影響を与える" },
    { zh: "跑道", py: "pǎodào", pos: "名", ja: "滑走路" },
    { zh: "专业", py: "zhuānyè", pos: "形", ja: "プロの、専門の" },
    { zh: "潇洒", py: "xiāosǎ", pos: "形", ja: "スマートで格好いい" },
    { zh: "动听", py: "dòngtīng", pos: "形", ja: "聞き惚れるほど美しい" },
    { zh: "优雅", py: "yōuyǎ", pos: "形", ja: "優雅だ" }
  ],
  slots: {
    "ア": { label: "動作（学/练习〜）", color: "slot-a", items: [
      { zh: "跳舞", py: "tiàowǔ", ja: "ダンス", qilai: "跳起舞来" },
      { zh: "骑马", py: "qímǎ", ja: "乗馬", qilai: "骑起马来" },
      { zh: "滑冰", py: "huábīng", ja: "スケート", qilai: "滑起冰来" },
      { zh: "弹钢琴", py: "tán gāngqín", ja: "ピアノ", qilai: "弹起钢琴来" },
      { zh: "唱歌", py: "chànggē", ja: "歌を歌う", qilai: "唱起歌来" },
      { zh: "说英语", py: "shuō Yīngyǔ", ja: "英語を話す", qilai: "说起英语来" },
      { zh: "滑雪", py: "huáxuě", ja: "スキー", qilai: "滑起雪来" },
      { zh: "游泳", py: "yóuyǒng", ja: "水泳", qilai: "游起泳来" }
    ]},
    "イ": { label: "完 / 刚开始（日常動作）", color: "slot-b", items: [
      { zh: "吃饭", py: "chīfàn", ja: "ご飯を食べる", wan: "吃完饭", v: "吃" },
      { zh: "写论文", py: "xiě lùnwén", ja: "論文を書く", wan: "写完论文", v: "写" },
      { zh: "看小说", py: "kàn xiǎoshuō", ja: "小説を読む", wan: "看完小说", v: "看" },
      { zh: "做作业", py: "zuò zuòyè", ja: "宿題をする", wan: "做完作业", v: "做" },
      { zh: "画画儿", py: "huàhuàr", ja: "絵を描く", wan: "画完画儿", v: "画" },
      { zh: "包饺子", py: "bāo jiǎozi", ja: "餃子を包む", wan: "包完饺子", v: "包" }
    ]},
    "ウ": { label: "プロ・専門家", color: "slot-c", items: [
      { zh: "选手", py: "xuǎnshǒu", ja: "選手" }, { zh: "骑手", py: "qíshǒu", ja: "騎手" },
      { zh: "歌手", py: "gēshǒu", ja: "歌手" }, { zh: "舞星", py: "wǔxīng", ja: "ダンススター" },
      { zh: "钢琴家", py: "gāngqínjiā", ja: "ピアニスト" }, { zh: "画家", py: "huàjiā", ja: "画家" }
    ]},
    "エ": { label: "称賛形容詞", color: "slot-d", items: [
      { zh: "潇洒", py: "xiāosǎ", ja: "格好いい" }, { zh: "动听", py: "dòngtīng", ja: "聞き惚れる" },
      { zh: "好听", py: "hǎotīng", ja: "心地よい" }, { zh: "优雅", py: "yōuyǎ", ja: "優雅だ" },
      { zh: "帅", py: "shuài", ja: "イケメン・素敵" }, { zh: "勇猛", py: "yǒngměng", ja: "勇ましい" }
    ]}
  },
  drills: [
    { id: "l7_1", group: "1) 开始〜 の練習", label: "例1", a: "你们每天几点[开始]学习{ア}？", b: "我们每天八点[开始]学习{ア}。", jaHint: "毎日8時にアの練習を始めます", defaults: { "ア": "跳舞" } },
    { id: "l7_2", group: "1) 开始〜 の練習", label: "例2", a: "明天你几点[开始]练习{ア}？", b: "明天我十点[开始]练习{ア}。", jaHint: "明日10時にアの練習を始めます", defaults: { "ア": "骑马" } },
    { id: "l7_3", group: "1) 开始〜（いつから）", label: "例3", a: "你是什么时候[开始]学{ア}的？", b: "我是十三岁[开始]学{ア}的。", jaHint: "13歳からアを学び始めました", defaults: { "ア": "滑冰" } },
    { id: "l7_4", group: "1) 刚＋开始 vs 还没完", label: "例5", a: "你{イ}完了吗？", b: "我[刚开始]，还没完呢。", jaHint: "始めたばかりで、まだ終わっていません", defaults: { "イ": "吃饭" } },
    { id: "l7_5", group: "2) 〜起来 の様態描写", label: "例7", a: "你妹妹喜欢{ア}吗？", b: "她特别喜欢{ア}，[一做起来]就像专业{ウ}一样{エ}！", jaHint: "やり始めるとプロのウみたいにエだ！", defaults: { "ア": "唱歌", "ウ": "歌手", "エ": "动听" } },
    { id: "l7_6", group: "2) 〜起来（比〜还〜）", label: "例8", a: "你姐姐会{ア}吗？", b: "会，她{ア}[起来]比专业{ウ}还{エ}！", jaHint: "プロのウよりさらにエだよ！", defaults: { "ア": "滑冰", "ウ": "选手", "エ": "潇洒" } }
  ]
};
