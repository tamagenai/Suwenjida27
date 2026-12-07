/**
 * 《速問即答中国語》（第1課〜第13課）重要単語「授業で見せる絵」専用SVGイラスト集
 * - 教室プロジェクター大画面（全画面モード）でもくっきり見える高精細ベクター絵カード
 * - 頻度・程度・時間・アスペクト・構文は「一目で意味が浮かぶ視覚図解」、動作・名詞は「場面イラスト」で収録
 */
(function () {
  "use strict";

  const W = 180;
  const H = 128;

  function wrap(bg, inner) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" class="vocab-scene-svg" role="img" aria-hidden="true">
      <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="16" fill="${bg}" />
      ${inner}
    </svg>`;
  }

  // 頻度カレンダー・メーター（7マス中nマス点灯）
  function freqCard(bg, activeCount, color, badgeText, extra = "") {
    let cells = "";
    for (let i = 0; i < 7; i++) {
      const x = 18 + i * 21;
      const on = i < activeCount;
      cells += `<rect x="${x}" y="46" width="17" height="24" rx="5" fill="${on ? color : "#e2e8f0"}" stroke="${on ? color : "#cbd5e1"}" stroke-width="1.5"/>`;
      if (on) {
        cells += `<path d="M${x + 4} 58 l3 3 l6 -7" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
      }
    }
    return wrap(
      bg,
      `<rect x="12" y="22" width="156" height="60" rx="11" fill="#fff" stroke="#cbd5e1" stroke-width="1.8"/>
       <rect x="12" y="22" width="156" height="16" rx="8" fill="${color}" opacity="0.18"/>
       <circle cx="30" cy="30" r="3" fill="${color}"/><circle cx="150" cy="30" r="3" fill="${color}"/>
       ${cells}
       <rect x="44" y="92" width="92" height="24" rx="12" fill="${color}"/>
       <text x="90" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" font-family="sans-serif">${badgeText}</text>
       ${extra}`
    );
  }

  // 程度・レベルゲージ（0〜100%）
  function gaugeCard(bg, pct, color, badgeText, mood = "normal") {
    const barW = Math.round((130 * pct) / 100);
    const faceX = 90;
    const faceY = 44;
    let face = "";
    if (mood === "max") {
      face = `<circle cx="${faceX}" cy="${faceY}" r="22" fill="#fef3c7" stroke="${color}" stroke-width="2.5"/>
        <text x="${faceX - 9}" y="${faceY - 1}" font-size="11" fill="${color}">★</text>
        <text x="${faceX + 2}" y="${faceY - 1}" font-size="11" fill="${color}">★</text>
        <path d="M${faceX - 9} ${faceY + 7} Q${faceX} ${faceY + 18} ${faceX + 9} ${faceY + 7}" fill="${color}"/>
        <path d="M44 26 l5 4 m-5 8 l6 0 m84 -12 l-5 4 m5 8 l-6 0" stroke="${color}" stroke-width="2.5" stroke-linecap="round"/>`;
    } else if (mood === "dizzy") {
      face = `<circle cx="${faceX}" cy="${faceY}" r="22" fill="#fee2e2" stroke="${color}" stroke-width="2.5"/>
        <path d="M${faceX - 11} ${faceY - 7} l7 7 m0 -7 l-7 7 M${faceX + 4} ${faceY - 7} l7 7 m0 -7 l-7 7" stroke="${color}" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M${faceX - 8} ${faceY + 10} q4 -5 8 0 t8 0" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M120 20 q6 5 0 11 q-6 5 0 10" fill="none" stroke="#ef4444" stroke-width="2.4" stroke-linecap="round"/>`;
    } else if (mood === "minus") {
      face = `<circle cx="${faceX}" cy="${faceY}" r="22" fill="#fffbeb" stroke="${color}" stroke-width="2.5"/>
        <circle cx="${faceX - 7}" cy="${faceY - 4}" r="2.6" fill="#475569"/><circle cx="${faceX + 7}" cy="${faceY - 4}" r="2.6" fill="#475569"/>
        <path d="M${faceX - 6} ${faceY + 9} Q${faceX} ${faceY + 4} ${faceX + 6} ${faceY + 9}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M116 28 q5 6 0 11 q-5 -5 0 -11z" fill="#38bdf8"/>`;
    } else if (mood === "zero") {
      face = `<circle cx="${faceX}" cy="${faceY}" r="22" fill="#fee2e2" stroke="${color}" stroke-width="2.5"/>
        <path d="M${faceX - 11} ${faceY - 11} l22 22 M${faceX + 11} ${faceY - 11} l-22 22" stroke="${color}" stroke-width="4" stroke-linecap="round"/>`;
    } else {
      face = `<circle cx="${faceX}" cy="${faceY}" r="22" fill="#fff" stroke="${color}" stroke-width="2.5"/>
        <circle cx="${faceX - 7}" cy="${faceY - 4}" r="2.6" fill="#334155"/><circle cx="${faceX + 7}" cy="${faceY - 4}" r="2.6" fill="#334155"/>
        <path d="M${faceX - 7} ${faceY + 6} Q${faceX} ${faceY + 13} ${faceX + 7} ${faceY + 6}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round"/>`;
    }

    return wrap(
      bg,
      `${face}
       <rect x="25" y="76" width="130" height="14" rx="7" fill="#e2e8f0"/>
       <rect x="25" y="76" width="${Math.max(8, barW)}" height="14" rx="7" fill="${color}"/>
       <rect x="38" y="96" width="104" height="22" rx="11" fill="${color}"/>
       <text x="90" y="111" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff" font-family="sans-serif">${badgeText}</text>`
    );
  }

  // タイムライン矢印（時間・アスペクト視覚化）
  function timelineCard(bg, color, markerX, label, extra = "") {
    return wrap(
      bg,
      `<line x1="20" y1="68" x2="154" y2="68" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
       <polygon points="150,60 166,68 150,76" fill="#94a3b8"/>
       <circle cx="90" cy="68" r="5" fill="#475569"/>
       <text x="90" y="86" text-anchor="middle" font-size="10" font-weight="700" fill="#64748b" font-family="sans-serif">NOW</text>
       <circle cx="${markerX}" cy="68" r="11" fill="${color}" stroke="#fff" stroke-width="3"/>
       ${extra}
       <rect x="34" y="96" width="112" height="22" rx="11" fill="${color}"/>
       <text x="90" y="111" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff" font-family="sans-serif">${label}</text>`
    );
  }

  // すべての重要単語（全13課・104語）専用ビジュアル辞書
  const MAP = {
    /* ===== 第1課 ===== */
    "经常": freqCard("#ecfdf5", 5, "#059669", "5/7 よく・頻繁"),
    "常常": freqCard("#f0fdfa", 5, "#0d9488", "たびたび・よく", `<circle cx="152" cy="18" r="8" fill="#fbbf24"/><text x="152" y="22" text-anchor="middle" font-size="10" fill="#fff">★</text>`),
    "有时": freqCard("#eff6ff", 3, "#2563eb", "3/7 時々"),
    "偶尔": freqCard("#f5f3ff", 1, "#7c3aed", "1/7 たまに"),
    "很少": freqCard("#fffbeb", 1, "#d97706", "めったに〜ない"),
    "不怎么": gaugeCard("#fff7ed", 20, "#ea580c", "あまり〜しない", "minus"),
    "总是": freqCard("#eef2ff", 7, "#4f46e5", "7/7 いつも！"),
    "老是": freqCard("#fef2f2", 7, "#dc2626", "しょっちゅう！", `<path d="M148 16 a9 9 0 1 1 -6 14" fill="none" stroke="#dc2626" stroke-width="2.5"/><polygon points="140,26 146,32 138,34" fill="#dc2626"/>`),
    "从来不": gaugeCard("#fef2f2", 0, "#dc2626", "一度も〜ない 0%", "zero"),
    "根本不": gaugeCard("#fff1f2", 0, "#be123c", "全然〜ない 0%", "zero"),
    "短视频": wrap("#f5f3ff", `
      <rect x="58" y="14" width="64" height="100" rx="12" fill="#1e293b" stroke="#6366f1" stroke-width="3"/>
      <rect x="64" y="24" width="52" height="76" rx="6" fill="#c7d2fe"/>
      <circle cx="90" cy="60" r="16" fill="#4f46e5"/>
      <polygon points="85,52 100,60 85,68" fill="#fff"/>
      <circle cx="136" cy="44" r="10" fill="#fb7185"/><text x="136" y="48" text-anchor="middle" font-size="11" fill="#fff">♥</text>
      <circle cx="136" cy="72" r="10" fill="#38bdf8"/><text x="136" y="76" text-anchor="middle" font-size="10" fill="#fff">♪</text>
    `),
    "网店": wrap("#ecfdf5", `
      <rect x="34" y="22" width="112" height="72" rx="10" fill="#fff" stroke="#0d9488" stroke-width="3"/>
      <path d="M34 38 h112 l-8 -16 h-96 z" fill="#14b8a6"/>
      <circle cx="72" cy="76" r="5" fill="#0f766e"/><circle cx="104" cy="76" r="5" fill="#0f766e"/>
      <path d="M56 50 h10 l7 20 h34 l6 -14 h-36" fill="none" stroke="#0f766e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="62" y="100" width="56" height="10" rx="5" fill="#94a3b8"/>
    `),

    /* ===== 第2課 ===== */
    "聊天儿": wrap("#eef2ff", `
      <rect x="24" y="22" width="76" height="44" rx="14" fill="#6366f1"/>
      <polygon points="44,66 36,78 58,66" fill="#6366f1"/>
      <circle cx="48" cy="44" r="4" fill="#fff"/><circle cx="62" cy="44" r="4" fill="#fff"/><circle cx="76" cy="44" r="4" fill="#fff"/>
      <rect x="80" y="58" width="76" height="44" rx="14" fill="#14b8a6"/>
      <polygon points="136,102 144,114 122,102" fill="#14b8a6"/>
      <circle cx="104" cy="80" r="4" fill="#fff"/><circle cx="118" cy="80" r="4" fill="#fff"/><circle cx="132" cy="80" r="4" fill="#fff"/>
    `),
    "有点儿": gaugeCard("#fffbeb", 28, "#d97706", "ちょっと…(マイナス)", "minus"),
    "比较": gaugeCard("#eff6ff", 65, "#2563eb", "わりと・比較的", "normal"),
    "不太": gaugeCard("#f8fafc", 30, "#64748b", "あまり〜ない", "minus"),
    "更": wrap("#eef2ff", `
      <rect x="34" y="64" width="34" height="40" rx="8" fill="#93c5fd"/>
      <rect x="96" y="30" width="44" height="74" rx="8" fill="#4f46e5"/>
      <path d="M54 50 Q80 18 112 22" fill="none" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
      <polygon points="108,14 122,22 108,30" fill="#f59e0b"/>
      <text x="51" y="88" text-anchor="middle" font-size="13" font-weight="800" fill="#1e3a8a">A</text>
      <text x="118" y="72" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">B ↑</text>
    `),
    "特别": gaugeCard("#fdf2f8", 92, "#db2777", "とりわけ・特に！", "max"),
    "稍微有点儿": gaugeCard("#fefce8", 16, "#ca8a04", "ほんの少しだけ", "minus"),
    "一点儿也不": gaugeCard("#fef2f2", 0, "#dc2626", "少しも〜ない 0%", "zero"),
    "商量": wrap("#f0fdfa", `
      <circle cx="54" cy="54" r="20" fill="#99f6e4" stroke="#0f766e" stroke-width="2.5"/>
      <circle cx="126" cy="54" r="20" fill="#c7d2fe" stroke="#4f46e5" stroke-width="2.5"/>
      <circle cx="90" cy="30" r="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="90" y="35" text-anchor="middle" font-size="14">💡</text>
      <path d="M36 96 q18 -18 36 0 M108 96 q18 -18 36 0" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
      <path d="M74 58 h32" stroke="#0d9488" stroke-width="2.5" stroke-dasharray="4 3"/>
    `),
    "一边儿…一边儿…": wrap("#f5f3ff", `
      <rect x="20" y="26" width="60" height="58" rx="14" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
      <text x="50" y="62" text-anchor="middle" font-size="26">🎧</text>
      <rect x="100" y="26" width="60" height="58" rx="14" fill="#fce7f3" stroke="#db2777" stroke-width="2.5"/>
      <text x="130" y="62" text-anchor="middle" font-size="26">📖</text>
      <circle cx="90" cy="55" r="13" fill="#4f46e5"/><text x="90" y="60" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">＋</text>
      <text x="90" y="108" text-anchor="middle" font-size="11.5" font-weight="800" fill="#4338ca" font-family="sans-serif">同時に 2つの動作</text>
    `),

    /* ===== 第3課 ===== */
    "〜极了": gaugeCard("#fffbeb", 100, "#d97706", "MAX 100% 極めて！", "max"),
    "〜得很": gaugeCard("#ecfdf5", 90, "#059669", "非常に〜だ！", "max"),
    "〜得不得了": gaugeCard("#fdf2f8", 100, "#db2777", "〜でたまらない!!", "max"),
    "〜坏了": gaugeCard("#fef2f2", 98, "#dc2626", "ひどく〜(ヘトヘト)", "dizzy"),
    "〜得要命": gaugeCard("#fff1f2", 100, "#be123c", "死ぬほど〜だ!!", "dizzy"),
    "〜死了": gaugeCard("#fef2f2", 100, "#991b1b", "〜でたまらない!!", "dizzy"),
    "〜得多 / 多了": wrap("#eff6ff", `
      <rect x="26" y="76" width="32" height="28" rx="6" fill="#cbd5e1"/>
      <rect x="86" y="20" width="62" height="84" rx="10" fill="#2563eb"/>
      <path d="M58 76 L84 26" stroke="#f59e0b" stroke-width="4" stroke-dasharray="5 3"/>
      <text x="117" y="68" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">ずっと差!</text>
    `),
    "刚": timelineCard("#ecfdf5", "#059669", 74, "たった今〜したばかり", `<path d="M74 42 l0 10" stroke="#059669" stroke-width="3" stroke-linecap="round"/><text x="74" y="36" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">直前!</text>`),
    "完": wrap("#ecfdf5", `
      <circle cx="90" cy="54" r="34" fill="#10b981"/>
      <path d="M73 55 l12 12 l24 -26" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="90" y="110" text-anchor="middle" font-size="12" font-weight="800" fill="#047857" font-family="sans-serif">完了・終了！</text>
    `),
    "赶快": wrap("#fff7ed", `
      <circle cx="102" cy="54" r="30" fill="#fff" stroke="#ea580c" stroke-width="4"/>
      <line x1="102" y1="54" x2="102" y2="34" stroke="#ea580c" stroke-width="4" stroke-linecap="round"/>
      <line x1="102" y1="54" x2="118" y2="54" stroke="#ea580c" stroke-width="4" stroke-linecap="round"/>
      <path d="M30 42 h28 M24 56 h34 M34 70 h24" stroke="#f97316" stroke-width="4" stroke-linecap="round"/>
      <text x="90" y="110" text-anchor="middle" font-size="12" font-weight="800" fill="#c2410c" font-family="sans-serif">急いで・すぐに！</text>
    `),

    /* ===== 第4課 ===== */
    "愿意": wrap("#fdf2f8", `
      <path d="M90 92 C50 66 36 40 54 26 C66 16 82 24 90 36 C98 24 114 16 126 26 C144 40 130 66 90 92 Z" fill="#f43f5e"/>
      <text x="90" y="60" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">OK!</text>
      <text x="90" y="112" text-anchor="middle" font-size="11.5" font-weight="800" fill="#be123c" font-family="sans-serif">喜んで〜する</text>
    `),
    "能": wrap("#eff6ff", `
      <rect x="42" y="24" width="96" height="64" rx="14" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/>
      <rect x="52" y="42" width="16" height="36" rx="4" fill="#3b82f6"/>
      <rect x="74" y="34" width="16" height="44" rx="4" fill="#2563eb"/>
      <rect x="96" y="30" width="16" height="48" rx="4" fill="#1d4ed8"/>
      <text x="124" y="62" text-anchor="middle" font-size="18" font-weight="900" fill="#1d4ed8">!</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8" font-family="sans-serif">量・能力が高い</text>
    `),
    "会": wrap("#fefce8", `
      <circle cx="90" cy="52" r="32" fill="#fef08a" stroke="#ca8a04" stroke-width="3"/>
      <text x="90" y="62" text-anchor="middle" font-size="30">🎓</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#854d0e" font-family="sans-serif">技術・スキルが上手</text>
    `),
    "容易": wrap("#ecfdf5", `
      <circle cx="90" cy="52" r="32" fill="#bbf7d0" stroke="#059669" stroke-width="3"/>
      <text x="90" y="63" text-anchor="middle" font-size="30">👍</text>
      <text x="90" y="110" text-anchor="middle" font-size="12" font-weight="800" fill="#047857" font-family="sans-serif">かんたん・しやすい</text>
    `),
    "好＋動詞": wrap("#f0fdfa", `
      <rect x="26" y="28" width="54" height="54" rx="14" fill="#14b8a6"/>
      <text x="53" y="63" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">◎</text>
      <text x="90" y="62" text-anchor="middle" font-size="18" font-weight="900" fill="#0f766e">＋</text>
      <rect x="102" y="28" width="54" height="54" rx="14" fill="#fff" stroke="#14b8a6" stroke-width="3"/>
      <text x="129" y="61" text-anchor="middle" font-size="14" font-weight="800" fill="#0f766e">動詞</text>
      <text x="90" y="108" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f766e" font-family="sans-serif">〜しやすい</text>
    `),
    "难＋動詞": wrap("#fef2f2", `
      <rect x="26" y="28" width="54" height="54" rx="14" fill="#ef4444"/>
      <text x="53" y="63" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">△</text>
      <text x="90" y="62" text-anchor="middle" font-size="18" font-weight="900" fill="#b91c1c">＋</text>
      <rect x="102" y="28" width="54" height="54" rx="14" fill="#fff" stroke="#ef4444" stroke-width="3"/>
      <text x="129" y="61" text-anchor="middle" font-size="14" font-weight="800" fill="#b91c1c">動詞</text>
      <text x="90" y="108" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b91c1c" font-family="sans-serif">〜しにくい</text>
    `),
    "开玩笑": wrap("#fffbeb", `
      <circle cx="90" cy="54" r="32" fill="#fde68a" stroke="#d97706" stroke-width="3"/>
      <text x="90" y="66" text-anchor="middle" font-size="32">😆</text>
      <text x="90" y="110" text-anchor="middle" font-size="12" font-weight="800" fill="#b45309" font-family="sans-serif">冗談・ジョーク</text>
    `),
    "吹牛": wrap("#eff6ff", `
      <ellipse cx="110" cy="48" rx="44" ry="26" fill="#bfdbfe" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="6 3"/>
      <text x="110" y="55" text-anchor="middle" font-size="24">🐮💨</text>
      <circle cx="48" cy="76" r="18" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
      <text x="48" y="82" text-anchor="middle" font-size="18">😜</text>
      <text x="90" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8" font-family="sans-serif">大げさ・ほら吹き</text>
    `),
    "操作": wrap("#f1f5f9", `
      <rect x="34" y="22" width="112" height="66" rx="10" fill="#fff" stroke="#475569" stroke-width="3"/>
      <circle cx="64" cy="54" r="14" fill="#38bdf8"/><circle cx="110" cy="54" r="14" fill="#818cf8"/>
      <path d="M90 66 l16 26 l-10 2 l-10 -14 z" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
      <text x="90" y="112" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155" font-family="sans-serif">ボタンを押して操作</text>
    `),
    "软件": wrap("#eef2ff", `
      <rect x="38" y="20" width="104" height="72" rx="12" fill="#4f46e5"/>
      <rect x="48" y="34" width="24" height="24" rx="6" fill="#38bdf8"/>
      <rect x="78" y="34" width="24" height="24" rx="6" fill="#34d399"/>
      <rect x="108" y="34" width="24" height="24" rx="6" fill="#fbbf24"/>
      <rect x="48" y="66" width="84" height="14" rx="6" fill="#c7d2fe"/>
      <text x="90" y="112" text-anchor="middle" font-size="11.5" font-weight="800" fill="#4338ca" font-family="sans-serif">アプリ・ソフト</text>
    `),

    /* ===== 第5課 ===== */
    "打算": wrap("#eef2ff", `
      <rect x="36" y="18" width="108" height="78" rx="12" fill="#fff" stroke="#4f46e5" stroke-width="3"/>
      <line x1="54" y1="42" x2="126" y2="42" stroke="#818cf8" stroke-width="4" stroke-linecap="round"/>
      <line x1="54" y1="60" x2="112" y2="60" stroke="#818cf8" stroke-width="4" stroke-linecap="round"/>
      <line x1="54" y1="78" x2="120" y2="78" stroke="#818cf8" stroke-width="4" stroke-linecap="round"/>
      <text x="134" y="34" font-size="22">📝</text>
      <text x="90" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#4338ca" font-family="sans-serif">計画・〜するつもり</text>
    `),
    "准备": wrap("#f0fdfa", `
      <rect x="44" y="26" width="92" height="66" rx="12" fill="#99f6e4" stroke="#0f766e" stroke-width="3"/>
      <path d="M72 26 v-10 h36 v10" fill="none" stroke="#0f766e" stroke-width="4"/>
      <text x="90" y="68" text-anchor="middle" font-size="28">🎒</text>
      <text x="90" y="112" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f766e" font-family="sans-serif">準備・予定</text>
    `),
    "想": wrap("#fdf2f8", `
      <circle cx="90" cy="48" r="30" fill="#fbcfe8" stroke="#db2777" stroke-width="2.5"/>
      <circle cx="62" cy="84" r="7" fill="#fbcfe8" stroke="#db2777" stroke-width="2"/>
      <circle cx="50" cy="96" r="4" fill="#fbcfe8" stroke="#db2777" stroke-width="2"/>
      <text x="90" y="57" text-anchor="middle" font-size="26">💭</text>
      <text x="106" y="112" text-anchor="middle" font-size="11.5" font-weight="800" fill="#be185d" font-family="sans-serif">〜したいと思う</text>
    `),
    "要": wrap("#fff7ed", `
      <circle cx="90" cy="52" r="32" fill="#fed7aa" stroke="#ea580c" stroke-width="3"/>
      <text x="90" y="62" text-anchor="middle" font-size="28">💪</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#c2410c" font-family="sans-serif">強い意志・予定</text>
    `),
    "黄金周": wrap("#fefce8", `
      <rect x="28" y="22" width="124" height="70" rx="12" fill="#fef08a" stroke="#ca8a04" stroke-width="3"/>
      <text x="90" y="62" text-anchor="middle" font-size="24" font-weight="900" fill="#a16207">GW ✨</text>
      <text x="90" y="112" text-anchor="middle" font-size="11.5" font-weight="800" fill="#854d0e" font-family="sans-serif">大型連休</text>
    `),
    "留学": wrap("#eff6ff", `
      <circle cx="64" cy="54" r="26" fill="#bfdbfe" stroke="#2563eb" stroke-width="2.5"/>
      <text x="64" y="64" text-anchor="middle" font-size="26">🌍</text>
      <text x="122" y="64" text-anchor="middle" font-size="30">🎓</text>
      <path d="M90 54 h14" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8" font-family="sans-serif">海外で学ぶ</text>
    `),
    "研究": wrap("#f5f3ff", `
      <circle cx="90" cy="52" r="32" fill="#ddd6fe" stroke="#7c3aed" stroke-width="3"/>
      <text x="90" y="63" text-anchor="middle" font-size="30">🔬</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6d28d9" font-family="sans-serif">深く調べる・研究</text>
    `),
    "专业": wrap("#ecfdf5", `
      <circle cx="90" cy="52" r="32" fill="#a7f3d0" stroke="#059669" stroke-width="3"/>
      <text x="90" y="62" text-anchor="middle" font-size="28">🏆</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857" font-family="sans-serif">専門・プロレベル</text>
    `),

    /* ===== 第6課 ===== */
    "快〜了": timelineCard("#fff7ed", "#ea580c", 118, "もうすぐ〜(数量OK)", `<text x="118" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#ea580c">まもなく!</text>`),
    "就要〜了": timelineCard("#eef2ff", "#4f46e5", 132, "もうすぐ(時間詞と併用)", `<text x="132" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#4f46e5">時刻指定!</text>`),
    "起飞": wrap("#e0f2fe", `
      <line x1="20" y1="92" x2="160" y2="92" stroke="#64748b" stroke-width="4" stroke-dasharray="8 6"/>
      <path d="M40 82 Q90 66 134 28" fill="none" stroke="#0284c7" stroke-width="3" stroke-dasharray="5 4"/>
      <text x="124" y="48" text-anchor="middle" font-size="34">🛫</text>
      <text x="90" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1" font-family="sans-serif">飛行機が離陸</text>
    `),
    "登机": wrap("#f0fdfa", `
      <rect x="26" y="24" width="128" height="66" rx="12" fill="#fff" stroke="#0d9488" stroke-width="3"/>
      <text x="64" y="65" text-anchor="middle" font-size="30">🎫</text>
      <text x="118" y="65" text-anchor="middle" font-size="30">✈️</text>
      <text x="90" y="112" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f766e" font-family="sans-serif">ゲートから搭乗</text>
    `),
    "马上": timelineCard("#fef2f2", "#dc2626", 104, "今すぐ・間もなく!", `<text x="104" y="42" text-anchor="middle" font-size="16">⚡</text>`),
    "广播": wrap("#fffbeb", `
      <circle cx="90" cy="52" r="32" fill="#fde68a" stroke="#d97706" stroke-width="3"/>
      <text x="90" y="64" text-anchor="middle" font-size="32">📢</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b45309" font-family="sans-serif">アナウンス・放送</text>
    `),
    "随身行李": wrap("#eef2ff", `
      <circle cx="90" cy="52" r="32" fill="#c7d2fe" stroke="#4f46e5" stroke-width="3"/>
      <text x="90" y="64" text-anchor="middle" font-size="32">👜</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#4338ca" font-family="sans-serif">機内・手荷物</text>
    `),
    "旅途愉快": wrap("#fdf2f8", `
      <rect x="24" y="20" width="132" height="72" rx="16" fill="#fbcfe8" stroke="#db2777" stroke-width="2.5"/>
      <text x="90" y="64" text-anchor="middle" font-size="30">✈️🌈✨</text>
      <text x="90" y="112" text-anchor="middle" font-size="11.5" font-weight="800" fill="#be185d" font-family="sans-serif">楽しいご旅行を!</text>
    `),

    /* ===== 第7課 ===== */
    "〜起来": timelineCard("#ecfdf5", "#059669", 90, "動作がスタート！", `<path d="M90 68 Q118 46 146 34" fill="none" stroke="#059669" stroke-width="4" stroke-linecap="round"/><polygon points="140,28 154,32 146,42" fill="#059669"/>`),
    "开始": timelineCard("#eff6ff", "#2563eb", 90, "開始の時点 START", `<polygon points="84,30 104,40 84,50" fill="#2563eb"/>`),
    "影响": wrap("#fff7ed", `
      <circle cx="62" cy="54" r="18" fill="#fb923c"/>
      <circle cx="62" cy="54" r="28" fill="none" stroke="#f97316" stroke-width="2.5" stroke-dasharray="5 4"/>
      <circle cx="122" cy="54" r="18" fill="#93c5fd" stroke="#2563eb" stroke-width="2.5"/>
      <path d="M84 54 h18" stroke="#ea580c" stroke-width="3.5"/>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#c2410c" font-family="sans-serif">波及・影響を与える</text>
    `),
    "跑道": wrap("#f1f5f9", `
      <polygon points="54,96 78,24 102,24 126,96" fill="#475569"/>
      <line x1="90" y1="30" x2="90" y2="90" stroke="#fff" stroke-width="3" stroke-dasharray="8 6"/>
      <text x="90" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155" font-family="sans-serif">空港の滑走路</text>
    `),
    "潇洒": wrap("#f0fdfa", `
      <circle cx="90" cy="52" r="32" fill="#99f6e4" stroke="#0d9488" stroke-width="3"/>
      <text x="90" y="64" text-anchor="middle" font-size="32">😎✨</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f766e" font-family="sans-serif">スマート・格好いい</text>
    `),
    "动听": wrap("#f5f3ff", `
      <circle cx="90" cy="52" r="32" fill="#ddd6fe" stroke="#7c3aed" stroke-width="3"/>
      <text x="90" y="63" text-anchor="middle" font-size="30">🎵🎶</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6d28d9" font-family="sans-serif">聞き惚れる美しい音</text>
    `),
    "优雅": wrap("#fdf2f8", `
      <circle cx="90" cy="52" r="32" fill="#fbcfe8" stroke="#db2777" stroke-width="3"/>
      <text x="90" y="64" text-anchor="middle" font-size="30">🦢✨</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#be185d" font-family="sans-serif">上品・優雅だ</text>
    `),

    /* ===== 第8課 ===== */
    "在〜呢": timelineCard("#ecfdf5", "#059669", 90, "いま進行中 (〜ている)", `<path d="M64 42 h52" stroke="#059669" stroke-width="6" stroke-linecap="round"/><text x="90" y="32" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">ING 進行中</text>`),
    "正在": timelineCard("#eff6ff", "#2563eb", 90, "ちょうど今〜している", `<circle cx="90" cy="36" r="14" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/><text x="90" y="41" text-anchor="middle" font-size="12" font-weight="900" fill="#2563eb">今!</text>`),
    "〜着": wrap("#f5f3ff", `
      <rect x="34" y="24" width="112" height="62" rx="14" fill="#ede9fe" stroke="#7c3aed" stroke-width="3"/>
      <path d="M56 56 h68" stroke="#7c3aed" stroke-width="6" stroke-linecap="round"/>
      <circle cx="56" cy="56" r="7" fill="#7c3aed"/><circle cx="124" cy="56" r="7" fill="#7c3aed"/>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6d28d9" font-family="sans-serif">状態の持続・〜てある</text>
    `),
    "指南": wrap("#f0fdfa", `
      <circle cx="90" cy="52" r="32" fill="#ccfbf1" stroke="#0f766e" stroke-width="3"/>
      <text x="90" y="64" text-anchor="middle" font-size="32">🧭</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f766e" font-family="sans-serif">ガイド・手引き</text>
    `),
    "正好": wrap("#fffbeb", `
      <circle cx="90" cy="52" r="32" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>
      <text x="90" y="64" text-anchor="middle" font-size="30">🎯</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b45309" font-family="sans-serif">ちょうど・折よく!</text>
    `),
    "慢慢儿": wrap("#ecfdf5", `
      <circle cx="90" cy="52" r="32" fill="#d1fae5" stroke="#059669" stroke-width="3"/>
      <text x="90" y="64" text-anchor="middle" font-size="32">🐢</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857" font-family="sans-serif">ゆっくり</text>
    `),
    "别着急": wrap("#e0f2fe", `
      <circle cx="90" cy="52" r="32" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>
      <text x="90" y="64" text-anchor="middle" font-size="32">😌☕</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1" font-family="sans-serif">慌てないで</text>
    `),

    /* ===== 第9課 ===== */
    "〜完": timelineCard("#ecfdf5", "#059669", 136, "最後まで終了！", `<text x="136" y="44" text-anchor="middle" font-size="18">🏁</text>`),
    "〜过": timelineCard("#eef2ff", "#4f46e5", 54, "終了済み / 過去の経験", `<text x="54" y="44" text-anchor="middle" font-size="18">✓</text>`),
    "人民币": wrap("#fef2f2", `
      <rect x="34" y="26" width="112" height="62" rx="10" fill="#fecaca" stroke="#dc2626" stroke-width="3"/>
      <text x="90" y="68" text-anchor="middle" font-size="30" font-weight="900" fill="#b91c1c">¥ RMB</text>
      <text x="90" y="112" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b91c1c" font-family="sans-serif">中国の通貨・人民元</text>
    `),
    "书面语 / 口语": wrap("#f5f3ff", `
      <rect x="20" y="24" width="64" height="60" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
      <text x="52" y="62" text-anchor="middle" font-size="26">✒️</text>
      <rect x="96" y="24" width="64" height="60" rx="12" fill="#fce7f3" stroke="#db2777" stroke-width="2.5"/>
      <text x="128" y="62" text-anchor="middle" font-size="26">🗣️</text>
      <text x="90" y="110" text-anchor="middle" font-size="11" font-weight="800" fill="#4338ca" font-family="sans-serif">書き言葉 ／ 話し言葉</text>
    `),
    "等于": wrap("#f0fdfa", `
      <rect x="44" y="34" width="92" height="14" rx="7" fill="#0f766e"/>
      <rect x="44" y="60" width="92" height="14" rx="7" fill="#0f766e"/>
      <text x="90" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="#0f766e" font-family="sans-serif">イコール・等しい</text>
    `),
    "没错儿": wrap("#ecfdf5", `
      <circle cx="90" cy="52" r="32" fill="#a7f3d0" stroke="#059669" stroke-width="3"/>
      <text x="90" y="64" text-anchor="middle" font-size="32">⭕</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857" font-family="sans-serif">その通り・間違いない</text>
    `),
    "通知": wrap("#fffbeb", `
      <circle cx="90" cy="52" r="32" fill="#fde68a" stroke="#d97706" stroke-width="3"/>
      <text x="90" y="64" text-anchor="middle" font-size="32">🔔</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b45309" font-family="sans-serif">知らせる・通知する</text>
    `),

    /* ===== 第10課 ===== */
    "旅行箱": wrap("#eff6ff", `
      <circle cx="90" cy="52" r="32" fill="#bfdbfe" stroke="#2563eb" stroke-width="3"/>
      <text x="90" y="64" text-anchor="middle" font-size="32">🧳</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8" font-family="sans-serif">スーツケース</text>
    `),
    "背着 / 拿着": wrap("#f0fdfa", `
      <rect x="22" y="24" width="62" height="60" rx="12" fill="#ccfbf1" stroke="#0f766e" stroke-width="2.5"/>
      <text x="53" y="62" text-anchor="middle" font-size="28">🎒</text>
      <rect x="96" y="24" width="62" height="60" rx="12" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2.5"/>
      <text x="127" y="62" text-anchor="middle" font-size="28">🛍️</text>
      <text x="90" y="110" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e" font-family="sans-serif">背負う ／ 手に持つ</text>
    `),
    "一路顺风": wrap("#e0f2fe", `
      <rect x="24" y="20" width="132" height="70" rx="16" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>
      <text x="90" y="64" text-anchor="middle" font-size="30">⛵💨✨</text>
      <text x="90" y="112" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1" font-family="sans-serif">道中ご無事で！</text>
    `),
    "平安归来": wrap("#ecfdf5", `
      <rect x="24" y="20" width="132" height="70" rx="16" fill="#bbf7d0" stroke="#059669" stroke-width="2.5"/>
      <text x="90" y="64" text-anchor="middle" font-size="30">🏠💐</text>
      <text x="90" y="112" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857" font-family="sans-serif">無事に帰る</text>
    `),
    "感动": wrap("#fdf2f8", `
      <circle cx="90" cy="52" r="32" fill="#fbcfe8" stroke="#db2777" stroke-width="3"/>
      <text x="90" y="64" text-anchor="middle" font-size="32">🥹💖</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#be185d" font-family="sans-serif">じーんと感動</text>
    `),

    /* ===== 第11課 ===== */
    "曾经": timelineCard("#f5f3ff", "#7c3aed", 42, "かつて・以前", `<text x="42" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#7c3aed">過去</text>`),
    "护照": wrap("#eff6ff", `
      <rect x="60" y="16" width="60" height="76" rx="10" fill="#3b82f6" stroke="#1d4ed8" stroke-width="3"/>
      <circle cx="90" cy="54" r="16" fill="#fde047" stroke="#1d4ed8" stroke-width="2"/>
      <text x="90" y="60" text-anchor="middle" font-size="18">🌐</text>
      <text x="90" y="112" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8" font-family="sans-serif">パスポート</text>
    `),
    "第一次": wrap("#fffbeb", `
      <circle cx="90" cy="52" r="32" fill="#fef08a" stroke="#d97706" stroke-width="3"/>
      <text x="90" y="62" text-anchor="middle" font-size="28" font-weight="900" fill="#b45309">1st</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b45309" font-family="sans-serif">初めて・第1回</text>
    `),
    "纯正": wrap("#f0fdfa", `
      <circle cx="90" cy="52" r="32" fill="#ccfbf1" stroke="#0d9488" stroke-width="3"/>
      <text x="90" y="64" text-anchor="middle" font-size="30">💎🎤</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f766e" font-family="sans-serif">美しく正しい発音</text>
    `),
    "难怪": wrap("#eef2ff", `
      <circle cx="90" cy="52" r="32" fill="#e0e7ff" stroke="#4f46e5" stroke-width="3"/>
      <text x="90" y="64" text-anchor="middle" font-size="32">💡😮</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#4338ca" font-family="sans-serif">なるほど・道理で！</text>
    `),

    /* ===== 第12課 ===== */
    "把": wrap("#fff7ed", `
      <rect x="22" y="34" width="44" height="44" rx="10" fill="#fed7aa" stroke="#ea580c" stroke-width="2.5"/>
      <text x="44" y="62" text-anchor="middle" font-size="18" font-weight="900" fill="#9a3412">モノ</text>
      <path d="M72 56 h34" stroke="#ea580c" stroke-width="5" stroke-linecap="round"/>
      <polygon points="100,47 116,56 100,65" fill="#ea580c"/>
      <rect x="118" y="34" width="44" height="44" rx="10" fill="#14b8a6"/>
      <text x="140" y="62" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">変化</text>
      <text x="90" y="108" text-anchor="middle" font-size="11.5" font-weight="800" fill="#c2410c" font-family="sans-serif">〜を処置・変化</text>
    `),
    "换成": wrap("#ecfdf5", `
      <circle cx="52" cy="54" r="22" fill="#bfdbfe" stroke="#2563eb" stroke-width="2.5"/>
      <text x="52" y="60" text-anchor="middle" font-size="16" font-weight="900" fill="#1d4ed8">円</text>
      <text x="90" y="60" text-anchor="middle" font-size="22">⇄</text>
      <circle cx="128" cy="54" r="22" fill="#fecaca" stroke="#dc2626" stroke-width="2.5"/>
      <text x="128" y="60" text-anchor="middle" font-size="16" font-weight="900" fill="#b91c1c">元</text>
      <text x="90" y="108" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857" font-family="sans-serif">〜に両替・交換</text>
    `),
    "兑换单": wrap("#f8fafc", `
      <rect x="46" y="16" width="88" height="76" rx="10" fill="#fff" stroke="#475569" stroke-width="2.5"/>
      <line x1="60" y1="36" x2="120" y2="36" stroke="#94a3b8" stroke-width="3"/>
      <line x1="60" y1="52" x2="112" y2="52" stroke="#94a3b8" stroke-width="3"/>
      <line x1="60" y1="68" x2="104" y2="68" stroke="#0d9488" stroke-width="3"/>
      <text x="90" y="112" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155" font-family="sans-serif">両替申込用紙</text>
    `),
    "汇率": wrap("#eef2ff", `
      <rect x="26" y="20" width="128" height="68" rx="12" fill="#1e293b"/>
      <polyline points="38,72 64,56 88,62 118,36 142,42" fill="none" stroke="#34d399" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="90" y="112" text-anchor="middle" font-size="11.5" font-weight="800" fill="#4338ca" font-family="sans-serif">為替レート</text>
    `),
    "金额": wrap("#fffbeb", `
      <circle cx="90" cy="52" r="32" fill="#fef08a" stroke="#ca8a04" stroke-width="3"/>
      <text x="90" y="64" text-anchor="middle" font-size="30">💰</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#a16207" font-family="sans-serif">金額・お金の額</text>
    `),
    "收好": wrap("#f0fdfa", `
      <circle cx="90" cy="52" r="32" fill="#99f6e4" stroke="#0f766e" stroke-width="3"/>
      <text x="90" y="64" text-anchor="middle" font-size="30">👛🔒</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f766e" font-family="sans-serif">しっかりしまう</text>
    `),

    /* ===== 第13課 ===== */
    "被 / 让 / 给 / 叫": wrap("#fef2f2", `
      <circle cx="44" cy="54" r="20" fill="#fca5a5" stroke="#dc2626" stroke-width="2.5"/>
      <text x="44" y="60" text-anchor="middle" font-size="15" font-weight="900" fill="#7f1d1d">相手</text>
      <path d="M68 54 h36" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>
      <polygon points="98,45 114,54 98,63" fill="#dc2626"/>
      <circle cx="136" cy="54" r="22" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
      <text x="136" y="63" text-anchor="middle" font-size="24">😲</text>
      <text x="90" y="108" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b91c1c" font-family="sans-serif">〜に…される（受身）</text>
    `),
    "拿走": wrap("#fff7ed", `
      <circle cx="90" cy="52" r="32" fill="#fed7aa" stroke="#ea580c" stroke-width="3"/>
      <text x="90" y="64" text-anchor="middle" font-size="30">✋💨</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#c2410c" font-family="sans-serif">持っていく</text>
    `),
    "碰倒": wrap("#fef2f2", `
      <rect x="66" y="48" width="52" height="24" rx="6" fill="#fca5a5" stroke="#dc2626" stroke-width="2.5" transform="rotate(28 92 60)"/>
      <text x="52" y="46" font-size="22">💥</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b91c1c" font-family="sans-serif">ぶつけて倒す</text>
    `),
    "随身携带": wrap("#ecfdf5", `
      <circle cx="90" cy="52" r="32" fill="#a7f3d0" stroke="#059669" stroke-width="3"/>
      <text x="90" y="64" text-anchor="middle" font-size="30">🧍‍♂️💼</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857" font-family="sans-serif">身につけて携帯</text>
    `),
    "腰包": wrap("#eef2ff", `
      <path d="M40 58 Q90 36 140 58 Q132 82 90 84 Q48 82 40 58 Z" fill="#6366f1" stroke="#3730a3" stroke-width="3"/>
      <line x1="60" y1="58" x2="120" y2="58" stroke="#c7d2fe" stroke-width="3" stroke-dasharray="6 4"/>
      <text x="90" y="112" text-anchor="middle" font-size="11.5" font-weight="800" fill="#4338ca" font-family="sans-serif">ウエストポーチ</text>
    `),
    "采用": wrap("#f0fdfa", `
      <circle cx="90" cy="52" r="32" fill="#99f6e4" stroke="#0f766e" stroke-width="3"/>
      <text x="90" y="64" text-anchor="middle" font-size="30">✅📄</text>
      <text x="90" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f766e" font-family="sans-serif">採用する</text>
    `)
  };

  function getVocabSvg(zh, posLabel, ja) {
    if (MAP[zh]) return MAP[zh];
    // 万一未知語があれば品詞カラー付きビジュアルカードを生成
    return wrap(
      "#f8fafc",
      `<circle cx="90" cy="50" r="28" fill="#ccfbf1" stroke="#0f766e" stroke-width="2.5"/>
       <text x="90" y="57" text-anchor="middle" font-size="15" font-weight="900" fill="#0f766e" font-family="sans-serif">${String(posLabel || "重要語").slice(0, 6)}</text>
       <text x="90" y="106" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569" font-family="sans-serif">${String(ja || "").slice(0, 12)}</text>`
    );
  }

  window.SOKU_VOCAB_SVGS = {
    MAP,
    getVocabSvg
  };
})();
