/**
 * 《速問即答中国語》第1課〜第13課 メインアプリ
 * - 色分け置き換えボード（ア〜ク連動＆ランダム入替）
 * - ペア採点バトル（4段階ワンタップ採点・タイマー・LMS提出コピー・CSV集計）
 * - 本文会話（3段階スピーキングチェック）・語法ポイント・単語カード＆4択テスト
 */
(function () {
  "use strict";

  const LESSONS = window.SOKU_LESSONS || {};
  const VOICE = window.JiwajiwaVoice;
  const STORAGE_KEY = "soku_mondou_history_v1";

  const state = {
    lessonNum: 1,
    activeTab: "drills",
    projectorMode: false,

    // Tab 1: Drills
    drillValues: {}, // { [drillId]: { "ア": "中国", ... } }
    activePicker: null, // { drillId, slotKey }
    showSlotPinyin: true,
    maskAnswers: false,
    revealedDrillIds: new Set(),

    // Tab 2: Pair Scoring Battle
    battle: {
      phase: "setup", // "setup" | "playing" | "result"
      responder: "Bさん",
      grader: "Aさん",
      count: 6,
      seconds: 8,
      mode: "pair", // "pair" | "self"
      deck: [],
      index: 0,
      answerShown: false,
      records: [],
      timerId: null,
      remainingMs: 0,
      timerRunning: false
    },

    // Tab 3: Classroom Picture Cards (授業で見せる絵)
    pictures: {
      limit: "1", // "1" | "2" | "4" | "6" | "all"
      pageIdx: 0,
      posFilter: "all", // "all" | "adv" | "verb" | "other"
      order: null, // array of vocab indices for current lesson
      revealed: new Set(),
      speakOnTap: true,
      showPosHint: true
    },

    // Tab 4: Dialogue
    dlgShowPy: true,
    dlgShowJa: true,
    dlgLevel: 1, // 1:見て言う, 2:拼音なし, 3:日本語だけ
    dlgResults: {}, // { [idx]: { text, score, label } }
    playingSequence: false,

    // Tab 5: Vocab
    vocabFilter: "all", // "core" | "slots" | "all"
    vocabHideJa: false,
    quiz: null // { items, idx, dir, score, answered }
  };

  /* ---------- Utilities ---------- */
  function escHtml(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function getLesson(num = state.lessonNum) {
    return LESSONS[num] || LESSONS[1];
  }

  function getHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function saveHistoryItem(entry) {
    const list = getHistory();
    list.unshift(entry);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 100)));
    } catch (_) {}
  }

  function getBestRankByLesson() {
    const best = {};
    const rankOrder = { S: 4, A: 3, B: 2, C: 1 };
    for (const h of getHistory()) {
      const cur = best[h.lessonNum];
      if (!cur || (rankOrder[h.rank] || 0) > (rankOrder[cur] || 0)) {
        best[h.lessonNum] = h.rank;
      }
    }
    return best;
  }

  function baseSlotKey(slotKey) {
    return String(slotKey).replace(/[0-9]+$/, "");
  }

  function getSlotMeta(lesson, slotKey) {
    const base = baseSlotKey(slotKey);
    return (lesson.slots && lesson.slots[base]) || null;
  }

  function findSlotItem(lesson, slotKey, zhVal) {
    const meta = getSlotMeta(lesson, slotKey);
    if (!meta || !meta.items) return null;
    return meta.items.find((it) => it.zh === zhVal) || meta.items[0] || null;
  }

  function extractSlotKeys(drill) {
    const found = [];
    const seen = new Set();
    const re = /\{([^}]+)\}/g;
    let m;
    const combined = `${drill.a} ${drill.b}`;
    while ((m = re.exec(combined)) !== null) {
      if (!seen.has(m[1])) {
        seen.add(m[1]);
        found.push(m[1]);
      }
    }
    return found;
  }

  function ensureDrillValues(lesson, drill) {
    if (!state.drillValues[drill.id]) {
      const vals = Object.assign({}, drill.defaults || {});
      for (const sk of extractSlotKeys(drill)) {
        if (!vals[sk]) {
          const meta = getSlotMeta(lesson, sk);
          if (meta && meta.items && meta.items.length) {
            vals[sk] = meta.items[0].zh;
          }
        }
      }
      state.drillValues[drill.id] = vals;
    }
    return state.drillValues[drill.id];
  }

  function randomizeValuesForDrill(lesson, drill) {
    const keys = extractSlotKeys(drill);
    const vals = {};
    const linkedTargets = new Set();
    const linkedMap = {};
    if (Array.isArray(drill.linkedPairs)) {
      for (const [src, dst] of drill.linkedPairs) {
        linkedTargets.add(dst);
        linkedMap[src] = dst;
      }
    }

    const usedByBase = {};
    for (const sk of keys) {
      if (linkedTargets.has(sk)) continue;
      const base = baseSlotKey(sk);
      const meta = getSlotMeta(lesson, sk);
      if (!meta || !meta.items || !meta.items.length) continue;
      const used = usedByBase[base] || new Set();
      let pool = meta.items.filter((it) => !used.has(it.zh));
      if (!pool.length) pool = meta.items;
      const picked = pool[Math.floor(Math.random() * pool.length)];
      vals[sk] = picked.zh;
      used.add(picked.zh);
      usedByBase[base] = used;

      if (linkedMap[sk] && picked.pair) {
        vals[linkedMap[sk]] = picked.pair;
      }
    }

    // Fill any remaining linked targets that didn't have a .pair
    for (const sk of keys) {
      if (!vals[sk]) {
        const meta = getSlotMeta(lesson, sk);
        if (meta && meta.items && meta.items.length) {
          vals[sk] = meta.items[Math.floor(Math.random() * meta.items.length)].zh;
        }
      }
    }
    return vals;
  }

  function resolvePlainZh(template, vals) {
    return String(template || "")
      .replace(/\[([^\]]+)\]/g, "$1")
      .replace(/\{([^}]+)\}/g, (_, sk) => vals[sk] || sk);
  }

  function renderRichTemplate(template, lesson, vals, opts = {}) {
    const { interactive = false, drillId = "", showPinyin = true } = opts;
    // Tokenize [kw] and {slot}
    const parts = String(template || "").split(/(\[[^\]]+\]|\{[^}]+\})/g);
    return parts
      .map((part) => {
        if (!part) return "";
        if (part.startsWith("[") && part.endsWith("]")) {
          const kw = part.slice(1, -1);
          return `<span class="kw-badge">${escHtml(kw)}</span>`;
        }
        if (part.startsWith("{") && part.endsWith("}")) {
          const sk = part.slice(1, -1);
          const meta = getSlotMeta(lesson, sk);
          const colorCls = (meta && meta.color) || "slot-a";
          const zhVal = vals[sk] || (meta && meta.items[0] ? meta.items[0].zh : sk);
          const item = findSlotItem(lesson, sk, zhVal);
          const pyHtml = showPinyin && item && item.py ? `<span class="inline-slot-py">${escHtml(item.py)}</span>` : "";
          const tagLabel = baseSlotKey(sk);
          if (interactive) {
            const isSel =
              state.activePicker &&
              state.activePicker.drillId === drillId &&
              state.activePicker.slotKey === sk;
            return `<button type="button" class="inline-slot-btn ${colorCls} ${isSel ? "is-selected" : ""}" data-action="open-picker" data-drill-id="${escHtml(drillId)}" data-slot-key="${escHtml(sk)}" title="タップして「${escHtml(meta ? meta.label : sk)}」を入れ替え"><span class="inline-slot-tag">${escHtml(tagLabel)}</span><span>${escHtml(zhVal)}</span>${pyHtml}</button>`;
          }
          return `<span class="inline-slot-btn ${colorCls}" style="cursor:default;"><span class="inline-slot-tag">${escHtml(tagLabel)}</span><span>${escHtml(zhVal)}</span>${pyHtml}</span>`;
        }
        return escHtml(part);
      })
      .join("");
  }

  function speakPair(aText, bText, btnEl) {
    if (!VOICE) return;
    VOICE.stopAll();
    VOICE.speakZh(aText, {
      btnEl,
      onEnd: () => {
        setTimeout(() => {
          VOICE.speakZh(bText, { btnEl });
        }, 320);
      }
    });
  }

  function normalizeZhForCompare(str) {
    return String(str || "")
      .replace(/[^\u4e00-\u9fff0-9a-zA-Z]/g, "")
      .toLowerCase();
  }

  function calcSimilarity(target, spoken) {
    const a = normalizeZhForCompare(target);
    const b = normalizeZhForCompare(spoken);
    if (!a || !b) return 0;
    let hits = 0;
    const counts = {};
    for (const ch of a) counts[ch] = (counts[ch] || 0) + 1;
    for (const ch of b) {
      if (counts[ch] > 0) {
        hits++;
        counts[ch]--;
      }
    }
    return Math.round((hits / Math.max(a.length, b.length)) * 100);
  }

  function getPandaImgSrc(num) {
    return `assets/panda_${String(num).padStart(2, "0")}.jpg`;
  }

  /* ---------- Top-Level Renderers ---------- */
  function renderLessonStrip() {
    const strip = document.getElementById("lesson-strip");
    const badge = document.getElementById("overall-progress-badge");
    const brandImg = document.getElementById("brand-panda-img");
    if (brandImg) brandImg.src = getPandaImgSrc(state.lessonNum);

    const history = getHistory();
    const bestRanks = getBestRankByLesson();
    if (badge) badge.textContent = `🏆 ペア採点記録：${history.length}件`;
    if (!strip) return;

    const nums = Object.keys(LESSONS)
      .map(Number)
      .sort((a, b) => a - b);

    strip.innerHTML = nums
      .map((n) => {
        const L = LESSONS[n];
        const active = n === state.lessonNum ? "active" : "";
        const rank = bestRanks[n] ? `<span class="rank-dot">Rank ${bestRanks[n]}</span>` : "";
        return `<button type="button" class="lesson-pill ${active}" data-lesson="${n}" title="第${n}課 ${escHtml(L.meta.titleZh)}">
          <img class="lesson-pill-avatar" src="${getPandaImgSrc(n)}" alt="第${n}課パンダ" loading="lazy" />
          <span>第${n}課</span>
          ${rank}
        </button>`;
      })
      .join("");

    strip.querySelectorAll(".lesson-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectLesson(Number(btn.dataset.lesson));
      });
    });
  }

  function renderHero() {
    const hero = document.getElementById("lesson-hero");
    if (!hero) return;
    const L = getLesson();
    const pandaSrc = getPandaImgSrc(L.meta.num);
    hero.innerHTML = `
      <div class="hero-main-row">
        <button type="button" class="hero-panda-card" id="hero-panda-btn" title="タップすると第${L.meta.num}課タイトルを発音します">
          <img src="${pandaSrc}" alt="第${L.meta.num}課マスコットパンダ" />
        </button>
        <div>
          <div class="hero-badges">
            <span class="hero-badge">🐼 第 ${L.meta.num} 課 / 全13課</span>
            <span class="hero-badge theme-badge">🎯 ${escHtml(L.meta.theme)}</span>
          </div>
          <h1 class="hero-title-zh">${escHtml(L.meta.titleZh)}</h1>
          <p class="hero-title-py">${escHtml(L.meta.titlePy)}</p>
          <p class="hero-title-ja">${escHtml(L.meta.titleJa)}</p>
        </div>
      </div>
      <div class="hero-actions">
        <button type="button" class="btn btn-primary" id="hero-play-title">🔊 タイトル発音</button>
        <button type="button" class="btn btn-accent" id="hero-jump-battle">🏆 ペア採点バトルへ</button>
      </div>
    `;

    const speakTitle = (e) => VOICE?.speakZh(L.meta.titleZh, { btnEl: e.currentTarget });
    document.getElementById("hero-play-title")?.addEventListener("click", speakTitle);
    document.getElementById("hero-panda-btn")?.addEventListener("click", speakTitle);
    document.getElementById("hero-jump-battle")?.addEventListener("click", () => {
      switchTab("battle");
    });
  }

  /* =========================================================
   * TAB 1: ⚡ 置き換えボード
   * ========================================================= */
  function renderDrillsTab() {
    const panel = document.getElementById("panel-drills");
    if (!panel) return;
    const L = getLesson();
    const slotKeys = Object.keys(L.slots || {});

    // Group drills by drill.group
    const groups = [];
    const groupMap = new Map();
    for (const d of L.drills || []) {
      const g = d.group || "置き換え練習";
      if (!groupMap.has(g)) {
        const arr = [];
        groupMap.set(g, arr);
        groups.push({ title: g, items: arr });
      }
      groupMap.get(g).push(d);
    }

    const legendHtml = slotKeys
      .map((k) => {
        const s = L.slots[k];
        return `<span class="slot-legend-pill slot-themed ${s.color}"><span class="slot-code">${escHtml(k)}</span>${escHtml(s.label)} (${s.items.length}語)</span>`;
      })
      .join("");

    const groupsHtml = groups
      .map((g) => {
        const cardsHtml = g.items
          .map((d) => {
            const vals = ensureDrillValues(L, d);
            const aHtml = renderRichTemplate(d.a, L, vals, {
              interactive: true,
              drillId: d.id,
              showPinyin: state.showSlotPinyin
            });
            const bHtml = renderRichTemplate(d.b, L, vals, {
              interactive: true,
              drillId: d.id,
              showPinyin: state.showSlotPinyin
            });

            const isMasked = state.maskAnswers && !state.revealedDrillIds.has(d.id);
            const usedSlots = extractSlotKeys(d);
            const cueChipsHtml = usedSlots
              .map((sk) => {
                const meta = getSlotMeta(L, sk);
                const item = findSlotItem(L, sk, vals[sk]);
                return `<span class="mask-cue-chip ${meta ? meta.color : "slot-a"}">${escHtml(baseSlotKey(sk))}：${escHtml(vals[sk])}${item && item.ja ? `（${escHtml(item.ja)}）` : ""}</span>`;
              })
              .join("");

            // Active picker drawer inside this card?
            let pickerHtml = "";
            if (state.activePicker && state.activePicker.drillId === d.id) {
              const sk = state.activePicker.slotKey;
              const meta = getSlotMeta(L, sk);
              if (meta) {
                const chips = meta.items
                  .map((it) => {
                    const isActive = vals[sk] === it.zh ? "active" : "";
                    return `<button type="button" class="slot-word-chip ${meta.color} ${isActive}" data-action="pick-word" data-drill-id="${escHtml(d.id)}" data-slot-key="${escHtml(sk)}" data-zh="${escHtml(it.zh)}">
                      <span class="chip-zh">${escHtml(it.zh)}</span>
                      <span class="chip-py">${escHtml(it.py)}</span>
                      <span class="chip-ja">${escHtml(it.ja)}</span>
                    </button>`;
                  })
                  .join("");
                pickerHtml = `
                  <div class="slot-picker-drawer ${meta.color}">
                    <div class="slot-picker-head">
                      <span>🎨 【${escHtml(baseSlotKey(sk))}】${escHtml(meta.label)} — タップで即入替＆発音</span>
                      <button type="button" class="btn btn-sm" data-action="close-picker">✕ 閉じる</button>
                    </div>
                    <div class="slot-chip-list">${chips}</div>
                  </div>
                `;
              }
            }

            return `
              <article class="drill-card" data-drill-id="${escHtml(d.id)}">
                <div class="drill-card-head">
                  <div class="drill-label-badge">
                    <span class="drill-num">${escHtml(d.label)}</span>
                    <span class="drill-ja-hint">💡 ${escHtml(d.jaHint)}</span>
                  </div>
                  <div class="toolbar-right">
                    <button type="button" class="btn btn-sm" data-action="rand-one" data-drill-id="${escHtml(d.id)}">🎰 ランダム入替</button>
                    <button type="button" class="btn btn-sm btn-primary" data-action="play-ab" data-drill-id="${escHtml(d.id)}">🔊 A・B連続</button>
                    <button type="button" class="btn btn-sm" data-action="play-a" data-drill-id="${escHtml(d.id)}">🔊 A</button>
                    <button type="button" class="btn btn-sm" data-action="play-b" data-drill-id="${escHtml(d.id)}">🔊 B</button>
                  </div>
                </div>
                <div class="drill-qa-rows">
                  <div class="drill-row drill-row-a">
                    <div class="role-tag role-a">A</div>
                    <div class="drill-sentence-wrap">
                      <div class="drill-sentence">${aHtml}</div>
                    </div>
                  </div>
                  <div class="drill-row drill-row-b ${isMasked ? "drill-b-masked" : ""}">
                    <div class="role-tag role-b">B</div>
                    <div class="drill-sentence-wrap">
                      ${
                        state.maskAnswers
                          ? `<div class="mask-cue-bar">
                              <span style="font-size:0.78rem;font-weight:800;color:var(--accent);">使うお題：</span>
                              ${cueChipsHtml}
                              <button type="button" class="btn btn-sm" data-action="toggle-reveal" data-drill-id="${escHtml(d.id)}">${isMasked ? "👁️ 答えを表示" : "🙈 また隠す"}</button>
                            </div>`
                          : ""
                      }
                      <div class="drill-sentence">${bHtml}</div>
                    </div>
                  </div>
                </div>
                ${pickerHtml}
              </article>
            `;
          })
          .join("");

        return `<h2 class="drill-group-title">${escHtml(g.title)}</h2><div class="drill-grid">${cardsHtml}</div>`;
      })
      .join("");

    // Word bank overview at bottom
    const wordbankHtml = slotKeys
      .map((k) => {
        const s = L.slots[k];
        const itemsHtml = s.items
          .map(
            (it) => `<button type="button" class="wordbank-mini-btn ${s.color}" data-speak-zh="${escHtml(it.zh)}" title="${escHtml(it.py)}">
              <span class="mini-zh">${escHtml(it.zh)}</span>
              <span class="mini-ja">${escHtml(it.ja)}</span>
            </button>`
          )
          .join("");
        return `
          <div class="wordbank-box ${s.color}">
            <div class="wordbank-box-head">
              <span class="slot-code" style="background:var(--ss);color:#fff;width:24px;height:24px;border-radius:50%;display:inline-grid;place-items:center;font-size:0.78rem;">${escHtml(k)}</span>
              <span>${escHtml(s.label)}</span>
            </div>
            <div class="wordbank-mini-list">${itemsHtml}</div>
          </div>
        `;
      })
      .join("");

    panel.innerHTML = `
      <div class="section-toolbar">
        <div class="toolbar-left">
          <button type="button" class="btn btn-primary" id="btn-shuffle-all">🎰 全文まとめてシャッフル</button>
          <button type="button" class="btn" id="btn-reset-defaults">↺ 教科書デフォルトに戻す</button>
        </div>
        <div class="toolbar-right">
          <button type="button" class="toggle-chip ${state.showSlotPinyin ? "active" : ""}" id="toggle-slot-py">🔤 スロット拼音：${state.showSlotPinyin ? "ON" : "OFF"}</button>
          <button type="button" class="toggle-chip ${state.maskAnswers ? "active" : ""}" id="toggle-mask-b">🙈 Bの答えを隠す（即答練習）：${state.maskAnswers ? "ON" : "OFF"}</button>
        </div>
      </div>

      <div class="card" style="padding:14px 18px;">
        <div style="font-size:0.84rem;font-weight:800;color:var(--text-sub);margin-bottom:8px;">
          🎨 色分けガイド（文中の色付き語句をタップすると、その場で別の単語に入れ替え＆発音できます）
        </div>
        <div class="slot-legend-bar" style="margin-bottom:0;">${legendHtml}</div>
      </div>

      ${groupsHtml}

      <div class="card" style="margin-top:24px;">
        <h3 style="margin:0 0 6px;font-size:1.02rem;">📚 第${L.meta.num}課 置き換え語彙バンク（タップで発音確認）</h3>
        <p style="margin:0 0 12px;font-size:0.84rem;color:var(--text-muted);">紙版で巻末・ページ下部に小さく詰め込まれていた補充語彙を、カテゴリ別カラーで見やすく整理しています。</p>
        <div class="wordbank-grid">${wordbankHtml}</div>
      </div>
    `;

    // Bind events
    panel.querySelector("#btn-shuffle-all")?.addEventListener("click", () => {
      for (const d of L.drills || []) {
        state.drillValues[d.id] = randomizeValuesForDrill(L, d);
      }
      state.revealedDrillIds.clear();
      renderDrillsTab();
      showToast("🎰 すべての置き換え語句をシャッフルしました！");
    });

    panel.querySelector("#btn-reset-defaults")?.addEventListener("click", () => {
      for (const d of L.drills || []) {
        delete state.drillValues[d.id];
      }
      state.activePicker = null;
      renderDrillsTab();
      showToast("↺ デフォルト語句に戻しました");
    });

    panel.querySelector("#toggle-slot-py")?.addEventListener("click", () => {
      state.showSlotPinyin = !state.showSlotPinyin;
      renderDrillsTab();
    });

    panel.querySelector("#toggle-mask-b")?.addEventListener("click", () => {
      state.maskAnswers = !state.maskAnswers;
      state.revealedDrillIds.clear();
      renderDrillsTab();
    });

    panel.querySelectorAll("[data-action]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const action = btn.dataset.action;
        const drillId = btn.dataset.drillId;
        const drill = (L.drills || []).find((x) => x.id === drillId);

        if (action === "open-picker") {
          const sk = btn.dataset.slotKey;
          if (state.activePicker && state.activePicker.drillId === drillId && state.activePicker.slotKey === sk) {
            state.activePicker = null;
          } else {
            state.activePicker = { drillId, slotKey: sk };
          }
          renderDrillsTab();
        } else if (action === "close-picker") {
          state.activePicker = null;
          renderDrillsTab();
        } else if (action === "pick-word" && drill) {
          const sk = btn.dataset.slotKey;
          const zh = btn.dataset.zh;
          const vals = ensureDrillValues(L, drill);
          vals[sk] = zh;
          // Auto-sync linkedPairs (e.g., 日本 -> 日语)
          if (Array.isArray(drill.linkedPairs)) {
            const item = findSlotItem(L, sk, zh);
            for (const [src, dst] of drill.linkedPairs) {
              if (src === sk && item && item.pair) {
                vals[dst] = item.pair;
              }
            }
          }
          VOICE?.speakZh(zh);
          renderDrillsTab();
        } else if (action === "rand-one" && drill) {
          state.drillValues[drill.id] = randomizeValuesForDrill(L, drill);
          state.revealedDrillIds.delete(drill.id);
          renderDrillsTab();
          showToast(`🎰 ${drill.label} の語句を入れ替えました`);
        } else if (action === "play-ab" && drill) {
          const vals = ensureDrillValues(L, drill);
          speakPair(resolvePlainZh(drill.a, vals), resolvePlainZh(drill.b, vals), e.currentTarget);
        } else if (action === "play-a" && drill) {
          const vals = ensureDrillValues(L, drill);
          VOICE?.speakZh(resolvePlainZh(drill.a, vals), { btnEl: e.currentTarget });
        } else if (action === "play-b" && drill) {
          const vals = ensureDrillValues(L, drill);
          VOICE?.speakZh(resolvePlainZh(drill.b, vals), { btnEl: e.currentTarget });
        } else if (action === "toggle-reveal" && drill) {
          if (state.revealedDrillIds.has(drill.id)) state.revealedDrillIds.delete(drill.id);
          else state.revealedDrillIds.add(drill.id);
          renderDrillsTab();
        }
      });
    });

    panel.querySelectorAll("[data-speak-zh]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        VOICE?.speakZh(btn.dataset.speakZh, { btnEl: e.currentTarget });
      });
    });
  }

  /* =========================================================
   * TAB 2: 🏆 ペア採点バトル (Fun Pair Work + Easy Grading)
   * ========================================================= */
  function stopBattleTimer() {
    if (state.battle.timerId) {
      clearInterval(state.battle.timerId);
      state.battle.timerId = null;
    }
    state.battle.timerRunning = false;
  }

  function startBattleTimer() {
    stopBattleTimer();
    const b = state.battle;
    if (!b.seconds || b.seconds <= 0) return;
    b.remainingMs = b.seconds * 1000;
    b.timerRunning = true;
    const totalMs = b.seconds * 1000;
    const startTs = Date.now();
    b.timerId = setInterval(() => {
      const elapsed = Date.now() - startTs;
      b.remainingMs = Math.max(0, totalMs - elapsed);
      const fill = document.getElementById("battle-timer-fill");
      const label = document.getElementById("battle-timer-label");
      const pct = totalMs > 0 ? (b.remainingMs / totalMs) * 100 : 0;
      if (fill) {
        fill.style.width = `${pct}%`;
        fill.classList.toggle("is-warn", pct <= 50 && pct > 22);
        fill.classList.toggle("is-danger", pct <= 22);
      }
      if (label) {
        label.textContent = b.remainingMs > 0 ? `残り ${(b.remainingMs / 1000).toFixed(1)} 秒` : "⏰ タイムアップ！（ヒントありで答えてもOK）";
      }
      if (b.remainingMs <= 0) {
        stopBattleTimer();
      }
    }, 80);
  }

  function startBattleSession(customDeck = null) {
    stopBattleTimer();
    const L = getLesson();
    const b = state.battle;
    const drills = L.drills || [];
    if (!drills.length) return;

    let deck = [];
    if (customDeck && customDeck.length) {
      deck = customDeck;
    } else {
      for (let i = 0; i < b.count; i++) {
        const d = drills[i % drills.length];
        deck.push({
          drill: d,
          vals: randomizeValuesForDrill(L, d)
        });
      }
      // Fisher-Yates shuffle
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
      }
    }

    b.deck = deck;
    b.index = 0;
    b.records = [];
    b.answerShown = false;
    b.phase = "playing";
    renderBattleTab();
    if (b.seconds > 0) startBattleTimer();
  }

  function gradeCurrentRound(points) {
    stopBattleTimer();
    const L = getLesson();
    const b = state.battle;
    const cur = b.deck[b.index];
    if (!cur) return;

    const aPlain = resolvePlainZh(cur.drill.a, cur.vals);
    const bPlain = resolvePlainZh(cur.drill.b, cur.vals);
    b.records.push({
      drill: cur.drill,
      vals: cur.vals,
      aPlain,
      bPlain,
      points // 3, 2, 1, 0
    });

    if (b.index + 1 < b.deck.length) {
      b.index++;
      b.answerShown = false;
      renderBattleTab();
      if (b.seconds > 0) startBattleTimer();
    } else {
      // Completed! Save scorecard
      const raw = b.records.reduce((s, r) => s + r.points, 0);
      const max = b.records.length * 3;
      const score100 = max > 0 ? Math.round((raw / max) * 100) : 0;
      const rank = score100 >= 90 ? "S" : score100 >= 75 ? "A" : score100 >= 60 ? "B" : "C";
      const counts = { 3: 0, 2: 0, 1: 0, 0: 0 };
      b.records.forEach((r) => counts[r.points]++);

      saveHistoryItem({
        date: new Date().toLocaleString("ja-JP", { hour12: false }),
        lessonNum: L.meta.num,
        lessonTitle: L.meta.titleZh,
        responder: b.responder || "Bさん",
        grader: b.mode === "self" ? "セルフ" : b.grader || "Aさん",
        mode: b.mode === "self" ? "個人即答" : "ペア採点",
        score100,
        raw,
        max,
        rank,
        c3: counts[3],
        c2: counts[2],
        c1: counts[1],
        c0: counts[0]
      });

      b.phase = "result";
      renderLessonStrip();
      renderBattleTab();
    }
  }

  function buildLmsSummaryText() {
    const L = getLesson();
    const b = state.battle;
    const raw = b.records.reduce((s, r) => s + r.points, 0);
    const max = b.records.length * 3;
    const score100 = max > 0 ? Math.round((raw / max) * 100) : 0;
    const rank = score100 >= 90 ? "S" : score100 >= 75 ? "A" : score100 >= 60 ? "B" : "C";
    const c3 = b.records.filter((r) => r.points === 3).length;
    const c2 = b.records.filter((r) => r.points === 2).length;
    const c1 = b.records.filter((r) => r.points === 1).length;
    const c0 = b.records.filter((r) => r.points === 0).length;
    const weak = b.records
      .filter((r) => r.points <= 1)
      .map((r) => `・${r.drill.label}: ${r.bPlain}`)
      .join("\n");

    return [
      `【速問即答中国語 第${L.meta.num}課 ペア採点レポート】`,
      `回答者(B)：${b.responder} ／ 質問・採点役(A)：${b.mode === "self" ? "セルフ" : b.grader}`,
      `スコア：${score100}点（${raw}/${max}点・ランク ${rank}）`,
      `内訳：◎即答 ${c3} ／ ○言えた ${c2} ／ △ヒント ${c1} ／ ✕要復習 ${c0}`,
      weak ? `要復習フレーズ：\n${weak}` : "要復習フレーズ：なし（全問クリア！）"
    ].join("\n");
  }

  function downloadHistoryCsv() {
    const list = getHistory();
    if (!list.length) {
      showToast("まだ保存された採点履歴がありません");
      return;
    }
    const headers = ["日時", "課", "課タイトル", "回答者(B)", "採点役(A)", "モード", "100点換算", "素点", "満点", "ランク", "◎(3点)", "○(2点)", "△(1点)", "✕(0点)"];
    const rows = list.map((h) => [
      h.date,
      `第${h.lessonNum}課`,
      h.lessonTitle,
      h.responder,
      h.grader,
      h.mode,
      h.score100,
      h.raw,
      h.max,
      h.rank,
      h.c3,
      h.c2,
      h.c1,
      h.c0
    ]);
    const csvLines = [headers, ...rows]
      .map((cols) => cols.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","))
      .join("\r\n");

    const blob = new Blob(["\uFEFF" + csvLines], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `速問即答_ペア採点集計_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("📊 Excel対応CSV（UTF-8 BOM付）をダウンロードしました！");
  }

  function renderBattleTab() {
    const panel = document.getElementById("panel-battle");
    if (!panel) return;
    const L = getLesson();
    const b = state.battle;

    if (b.phase === "setup") {
      const history = getHistory();
      const historyRows = history
        .slice(0, 8)
        .map(
          (h) => `<tr>
            <td>${escHtml(h.date)}</td>
            <td>第${h.lessonNum}課</td>
            <td><strong>${escHtml(h.responder)}</strong></td>
            <td>${escHtml(h.grader)}</td>
            <td><strong>${h.score100}点</strong> (${h.raw}/${h.max})</td>
            <td><span class="hero-badge">Rank ${escHtml(h.rank)}</span></td>
            <td>◎${h.c3} ○${h.c2} △${h.c1} ✕${h.c0}</td>
          </tr>`
        )
        .join("");

      panel.innerHTML = `
        <div class="battle-setup-card">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;">
            <div style="display:flex;align-items:center;gap:14px;flex:1 1 360px;">
              <div class="battle-panda-badge"><img src="${getPandaImgSrc(L.meta.num)}" alt="第${L.meta.num}課応援パンダ" /></div>
              <div>
                <span class="hero-badge theme-badge">🏆 ペアワーク＋ワンタップ採点</span>
                <h2 style="margin:8px 0 4px;font-size:1.35rem;">第${L.meta.num}課 ペア採点バトル</h2>
                <p style="margin:0;color:var(--text-sub);font-size:0.9rem;">
                  スマホ・PCを1台共有して、<strong>A役が画面を見ながら速問＆ワンタップ採点</strong>、<strong>B役がランダムなお題チップを見て即答</strong>します！終わったらボタン1つで役交代＆成績提出ができます。
                </p>
              </div>
            </div>
          </div>

          <div class="battle-setup-grid">
            <div class="form-field">
              <label for="inp-responder">🎙️ 回答者（B役・即答する人）</label>
              <input id="inp-responder" type="text" value="${escHtml(b.responder)}" placeholder="例：田中" />
            </div>
            <div class="form-field">
              <label for="inp-grader">📋 質問・採点役（A役・先生/ペア）</label>
              <input id="inp-grader" type="text" value="${escHtml(b.grader)}" placeholder="例：佐藤" />
            </div>
            <div class="form-field">
              <label for="sel-count">🎯 出題数</label>
              <select id="sel-count">
                <option value="5" ${b.count === 5 ? "selected" : ""}>5問（約2分・ウォームアップ）</option>
                <option value="6" ${b.count === 6 ? "selected" : ""}>6問（おすすめ標準）</option>
                <option value="8" ${b.count === 8 ? "selected" : ""}>8問（しっかり演習）</option>
                <option value="10" ${b.count === 10 ? "selected" : ""}>10問（テスト本番レベル）</option>
              </select>
            </div>
            <div class="form-field">
              <label for="sel-seconds">⏱️ 1問の制限時間</label>
              <select id="sel-seconds">
                <option value="5" ${b.seconds === 5 ? "selected" : ""}>5秒（超速答チャレンジ！）</option>
                <option value="8" ${b.seconds === 8 ? "selected" : ""}>8秒（おすすめ標準）</option>
                <option value="12" ${b.seconds === 12 ? "selected" : ""}>12秒（じっくり初級）</option>
                <option value="0" ${b.seconds === 0 ? "selected" : ""}>タイマーなし</option>
              </select>
            </div>
            <div class="form-field">
              <label for="sel-mode">👥 実施スタイル</label>
              <select id="sel-mode">
                <option value="pair" ${b.mode === "pair" ? "selected" : ""}>ペア戦（Aが速問＆採点／Bが即答）</option>
                <option value="self" ${b.mode === "self" ? "selected" : ""}>個人セルフ即答（自分で声に出して自己採点）</option>
              </select>
            </div>
          </div>

          <div style="font-size:0.84rem;font-weight:800;color:var(--text-sub);margin-bottom:6px;">📏 共通4段階ルーブリック（誰でも迷わず採点できます）</div>
          <div class="rubric-preview">
            <div class="rubric-chip rubric-3">🌟 ◎ 即答（3点）<br><span style="font-weight:500;">制限時間内にスムーズに正解</span></div>
            <div class="rubric-chip rubric-2">👍 ○ 言えた（2点）<br><span style="font-weight:500;">少し間があったが自力で正解</span></div>
            <div class="rubric-chip rubric-1">💡 △ ヒント（1点）<br><span style="font-weight:500;">ヒントや言い直しで言えた</span></div>
            <div class="rubric-chip rubric-0">🔁 ✕ 要復習（0点）<br><span style="font-weight:500;">言えなかった（後でリベンジ）</span></div>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
            <button type="button" class="btn btn-accent btn-lg" id="btn-start-battle">🚀 ペア採点バトルをスタート！</button>
            <button type="button" class="btn" id="btn-swap-setup">🔄 A役とB役の名前を入れ替え</button>
          </div>
        </div>

        <div class="card" style="margin-top:18px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <h3 style="margin:0;font-size:1.02rem;">📊 採点履歴＆先生用CSV出力（最新8件）</h3>
              <p style="margin:2px 0 0;font-size:0.82rem;color:var(--text-muted);">この端末で行ったペア採点の結果が自動保存されます。Excelでそのまま開けるCSVを1クリック出力できます。</p>
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn btn-primary btn-sm" id="btn-dl-csv">📥 CSVダウンロード（Excel対応）</button>
              ${history.length ? `<button type="button" class="btn btn-sm" id="btn-clear-history">🗑 履歴クリア</button>` : ""}
            </div>
          </div>
          ${
            history.length
              ? `<div class="history-table-wrap"><table class="history-table"><thead><tr><th>日時</th><th>課</th><th>回答者(B)</th><th>採点役(A)</th><th>スコア</th><th>ランク</th><th>内訳</th></tr></thead><tbody>${historyRows}</tbody></table></div>`
              : `<p style="margin:14px 0 0;font-size:0.88rem;color:var(--text-muted);">まだ記録がありません。上の「🚀 ペア採点バトルをスタート！」から1戦お試しください。</p>`
          }
        </div>
      `;

      panel.querySelector("#btn-swap-setup")?.addEventListener("click", () => {
        const rEl = panel.querySelector("#inp-responder");
        const gEl = panel.querySelector("#inp-grader");
        const tmp = rEl.value;
        rEl.value = gEl.value;
        gEl.value = tmp;
        b.responder = rEl.value;
        b.grader = gEl.value;
      });

      panel.querySelector("#btn-start-battle")?.addEventListener("click", () => {
        b.responder = panel.querySelector("#inp-responder").value.trim() || "Bさん";
        b.grader = panel.querySelector("#inp-grader").value.trim() || "Aさん";
        b.count = Number(panel.querySelector("#sel-count").value) || 6;
        b.seconds = Number(panel.querySelector("#sel-seconds").value);
        b.mode = panel.querySelector("#sel-mode").value;
        startBattleSession();
      });

      panel.querySelector("#btn-dl-csv")?.addEventListener("click", downloadHistoryCsv);
      panel.querySelector("#btn-clear-history")?.addEventListener("click", () => {
        localStorage.removeItem(STORAGE_KEY);
        renderLessonStrip();
        renderBattleTab();
        showToast("🗑 履歴をクリアしました");
      });
      return;
    }

    if (b.phase === "playing") {
      const cur = b.deck[b.index];
      const aHtml = renderRichTemplate(cur.drill.a, L, cur.vals, { interactive: false, showPinyin: false });
      const bHtml = renderRichTemplate(cur.drill.b, L, cur.vals, { interactive: false, showPinyin: true });
      const aPlain = resolvePlainZh(cur.drill.a, cur.vals);
      const bPlain = resolvePlainZh(cur.drill.b, cur.vals);
      const curPoints = b.records.reduce((s, r) => s + r.points, 0);
      const maxSoFar = b.records.length * 3;

      const slotKeys = extractSlotKeys(cur.drill);
      const cueHtml = slotKeys
        .map((sk) => {
          const meta = getSlotMeta(L, sk);
          const item = findSlotItem(L, sk, cur.vals[sk]);
          return `<div class="cue-card-chip ${meta ? meta.color : "slot-a"}">
            <span class="cue-zh"><span class="inline-slot-tag">${escHtml(baseSlotKey(sk))}</span> ${escHtml(cur.vals[sk])}</span>
            <span class="cue-sub">${item ? `${escHtml(item.py)} ／ ${escHtml(item.ja)}` : ""}</span>
          </div>`;
        })
        .join("");

      panel.innerHTML = `
        <div class="battle-stage">
          <div class="battle-hud">
            <div class="battle-players">
              <span class="player-pill player-a">📋 質問・採点(A)：${escHtml(b.mode === "self" ? "セルフ" : b.grader)}</span>
              <span class="player-pill player-b">🎙️ 即答(B)：${escHtml(b.responder)}</span>
            </div>
            <div class="battle-stats">
              <span>第 <strong>${b.index + 1}</strong> / ${b.deck.length} 問</span>
              <span>現在 <strong>${curPoints}</strong>${maxSoFar ? ` / ${maxSoFar}` : ""} 点</span>
              <button type="button" class="btn btn-sm" id="btn-abort-battle">✕ 中断</button>
            </div>
          </div>

          ${
            b.seconds > 0
              ? `<div class="timer-wrap">
                  <div class="timer-bar-track"><div id="battle-timer-fill" class="timer-bar-fill" style="width:100%;"></div></div>
                  <div class="timer-meta">
                    <span id="battle-timer-label">残り ${b.seconds.toFixed(1)} 秒</span>
                    <button type="button" class="btn btn-sm" id="btn-restart-timer">⏱️ タイマーやり直し</button>
                  </div>
                </div>`
              : ""
          }

          <div class="battle-q-box">
            <div class="battle-box-label">
              <span>① Aの速問（${escHtml(cur.drill.label)}・${escHtml(cur.drill.group || "")}）</span>
              <button type="button" class="btn btn-sm btn-primary" id="btn-battle-speak-a">🔊 Aの質問を読み上げ</button>
            </div>
            <div class="battle-q-text">${aHtml}</div>
          </div>

          <div class="battle-cue-box">
            <div class="battle-box-label" style="color:var(--accent);">
              <span>② Bが使うお題チップ（ヒント：${escHtml(cur.drill.jaHint)}）</span>
            </div>
            <div class="battle-cue-chips">${cueHtml}</div>
          </div>

          <div class="battle-answer-box ${b.answerShown ? "is-shown" : ""}">
            <div class="battle-box-label" style="color:var(--text-sub);">
              <span>③ Bの模範解答（Aが確認用）</span>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn btn-sm" id="btn-battle-reveal">${b.answerShown ? "🙈 解答を隠す" : "👁️ 模範解答を確認"}</button>
                <button type="button" class="btn btn-sm btn-accent" id="btn-battle-speak-b">🔊 模範解答を聞く</button>
              </div>
            </div>
            ${
              b.answerShown
                ? `<div class="battle-q-text" style="margin-top:6px;">${bHtml}</div>`
                : `<p style="margin:6px 0 0;font-size:0.9rem;color:var(--text-muted);">Bさんが声に出して答えたら、「👁️ 模範解答を確認」または「🔊 模範解答を聞く」でチェックし、下のボタンで採点してください。</p>`
            }
          </div>

          <div style="font-size:0.84rem;font-weight:800;color:var(--text-sub);margin-bottom:8px;">④ ワンタップ採点（タップすると自動で次の問題へ進みます）</div>
          <div class="score-btn-grid">
            <button type="button" class="score-tap-btn score-3" data-grade="3">
              <span class="score-icon">🌟</span>
              <span class="score-main">◎ 即答！</span>
              <span class="score-pts">3点</span>
            </button>
            <button type="button" class="score-tap-btn score-2" data-grade="2">
              <span class="score-icon">👍</span>
              <span class="score-main">○ 言えた</span>
              <span class="score-pts">2点</span>
            </button>
            <button type="button" class="score-tap-btn score-1" data-grade="1">
              <span class="score-icon">💡</span>
              <span class="score-main">△ ヒントあり</span>
              <span class="score-pts">1点</span>
            </button>
            <button type="button" class="score-tap-btn score-0" data-grade="0">
              <span class="score-icon">🔁</span>
              <span class="score-main">✕ 要復習</span>
              <span class="score-pts">0点</span>
            </button>
          </div>
        </div>
      `;

      panel.querySelector("#btn-abort-battle")?.addEventListener("click", () => {
        stopBattleTimer();
        b.phase = "setup";
        renderBattleTab();
      });
      panel.querySelector("#btn-restart-timer")?.addEventListener("click", startBattleTimer);
      panel.querySelector("#btn-battle-speak-a")?.addEventListener("click", (e) => {
        VOICE?.speakZh(aPlain, { btnEl: e.currentTarget });
      });
      panel.querySelector("#btn-battle-speak-b")?.addEventListener("click", (e) => {
        VOICE?.speakZh(bPlain, { btnEl: e.currentTarget });
      });
      panel.querySelector("#btn-battle-reveal")?.addEventListener("click", () => {
        b.answerShown = !b.answerShown;
        renderBattleTab();
      });
      panel.querySelectorAll("[data-grade]").forEach((btn) => {
        btn.addEventListener("click", () => {
          gradeCurrentRound(Number(btn.dataset.grade));
        });
      });
      return;
    }

    // phase === "result"
    const raw = b.records.reduce((s, r) => s + r.points, 0);
    const max = b.records.length * 3;
    const score100 = max > 0 ? Math.round((raw / max) * 100) : 0;
    const rank = score100 >= 90 ? "S" : score100 >= 75 ? "A" : score100 >= 60 ? "B" : "C";
    const rankComment =
      rank === "S"
        ? "完璧な速答マスターです！🎉"
        : rank === "A"
        ? "とてもスムーズに答えられました！👏"
        : rank === "B"
        ? "合格ラインクリア！次は時間短縮に挑戦！"
        : "要復習フレーズを声に出してリベンジしましょう！";

    const c3 = b.records.filter((r) => r.points === 3).length;
    const c2 = b.records.filter((r) => r.points === 2).length;
    const c1 = b.records.filter((r) => r.points === 1).length;
    const c0 = b.records.filter((r) => r.points === 0).length;
    const weakItems = b.records.filter((r) => r.points <= 1);

    const reviewRows = b.records
      .map((r, i) => {
        const mark = r.points === 3 ? "🌟 ◎ (3点)" : r.points === 2 ? "👍 ○ (2点)" : r.points === 1 ? "💡 △ (1点)" : "🔁 ✕ (0点)";
        return `<tr>
          <td>#${i + 1} (${escHtml(r.drill.label)})</td>
          <td style="font-family:var(--zh-font);">${escHtml(r.aPlain)}</td>
          <td style="font-family:var(--zh-font);font-weight:700;">${escHtml(r.bPlain)}</td>
          <td style="white-space:nowrap;font-weight:800;">${mark}</td>
          <td><button type="button" class="btn btn-sm" data-play-rec="${i}">🔊</button></td>
        </tr>`;
      })
      .join("");

    panel.innerHTML = `
      <div class="scorecard-hero">
        <div class="scorecard-panda"><img src="${getPandaImgSrc(L.meta.num)}" alt="第${L.meta.num}課パンダ" /></div>
        <div class="rank-medal">${rank}</div>
        <div style="font-size:0.9rem;opacity:0.9;">第${L.meta.num}課 ペア採点スコアカード（回答者：${escHtml(b.responder)} ／ 採点：${escHtml(b.mode === "self" ? "セルフ" : b.grader)}）</div>
        <div class="scorecard-pts">${score100} 点 <span style="font-size:1.05rem;font-weight:700;opacity:0.88;">（素点 ${raw} / ${max}）</span></div>
        <div style="margin-top:6px;font-weight:700;">${rankComment}</div>
      </div>

      <div class="breakdown-grid">
        <div class="breakdown-box rubric-3">🌟 ◎ 即答<br><span style="font-size:1.3rem;">${c3}問</span></div>
        <div class="breakdown-box rubric-2">👍 ○ 言えた<br><span style="font-size:1.3rem;">${c2}問</span></div>
        <div class="breakdown-box rubric-1">💡 △ ヒント<br><span style="font-size:1.3rem;">${c1}問</span></div>
        <div class="breakdown-box rubric-0">🔁 ✕ 要復習<br><span style="font-size:1.3rem;">${c0}問</span></div>
      </div>

      <div class="card">
        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
          <button type="button" class="btn btn-accent btn-lg" id="btn-swap-rematch">🔄 A・B役を交代してもう1戦！</button>
          ${weakItems.length ? `<button type="button" class="btn btn-primary" id="btn-revenge-weak">🔁 苦手${weakItems.length}問だけリベンジ</button>` : ""}
          <button type="button" class="btn" id="btn-copy-lms">📤 採点結果をコピー（LMS提出用）</button>
          <button type="button" class="btn" id="btn-dl-csv-res">📥 CSVダウンロード（先生用）</button>
          <button type="button" class="btn" id="btn-back-setup">⚙️ 設定に戻る</button>
        </div>

        <h3 style="margin:0 0 8px;font-size:1rem;">📝 全問ふりかえりリスト</h3>
        <div class="history-table-wrap">
          <table class="history-table">
            <thead><tr><th>問</th><th>Aの質問</th><th>Bの模範解答</th><th>評価</th><th>音声</th></tr></thead>
            <tbody>${reviewRows}</tbody>
          </table>
        </div>
      </div>
    `;

    panel.querySelector("#btn-swap-rematch")?.addEventListener("click", () => {
      const prevR = b.responder;
      b.responder = b.grader;
      b.grader = prevR;
      startBattleSession();
      showToast(`🔄 役を交代しました！（回答者：${b.responder}）`);
    });

    panel.querySelector("#btn-revenge-weak")?.addEventListener("click", () => {
      const deck = weakItems.map((w) => ({ drill: w.drill, vals: w.vals }));
      startBattleSession(deck);
      showToast(`🔁 苦手な${deck.length}問だけでリベンジ開始！`);
    });

    panel.querySelector("#btn-copy-lms")?.addEventListener("click", async () => {
      const txt = buildLmsSummaryText();
      try {
        await navigator.clipboard.writeText(txt);
        showToast("📤 LMS提出用の採点レポートをコピーしました！");
      } catch (_) {
        window.prompt("以下をコピーしてLMSやチャットに貼り付けてください：", txt);
      }
    });

    panel.querySelector("#btn-dl-csv-res")?.addEventListener("click", downloadHistoryCsv);
    panel.querySelector("#btn-back-setup")?.addEventListener("click", () => {
      b.phase = "setup";
      renderBattleTab();
    });

    panel.querySelectorAll("[data-play-rec]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const rec = b.records[Number(btn.dataset.playRec)];
        if (rec) speakPair(rec.aPlain, rec.bPlain, e.currentTarget);
      });
    });
  }

  /* =========================================================
   * TAB 3: 🖼️ 授業で見せる絵（プロジェクター投影モード）
   * ========================================================= */
  function findExampleSentenceForWord(lesson, rawZh) {
    const cleanTerms = String(rawZh || "")
      .split(/[／/]/)
      .map((s) => s.replace(/[〜～…＋動詞]/g, "").trim())
      .filter((s) => s.length >= 1);

    for (const line of lesson.dialogue || []) {
      for (const t of cleanTerms) {
        if (line.zh.includes(t)) return line.zh;
      }
    }
    for (const g of lesson.grammar || []) {
      for (const pair of g.qa || []) {
        for (const t of cleanTerms) {
          if (pair.q.includes(t)) return pair.q;
          if (pair.a.includes(t)) return pair.a;
        }
      }
    }
    return cleanTerms[0] || rawZh;
  }

  function cleanWordForSpeech(rawZh) {
    return String(rawZh || "")
      .split(/[／/]/)[0]
      .replace(/[〜～…]/g, "")
      .replace(/＋動詞/g, "")
      .trim();
  }

  function ensurePictureOrder(lesson) {
    const vocab = lesson.vocab || [];
    if (!state.pictures.order || state.pictures.order.length !== vocab.length) {
      state.pictures.order = vocab.map((_, idx) => idx);
    }
    return state.pictures.order;
  }

  function renderPicturesTab() {
    const panel = document.getElementById("panel-pictures");
    if (!panel) return;
    const L = getLesson();
    const pic = state.pictures;
    const vocab = L.vocab || [];
    const order = ensurePictureOrder(L);
    const svgApi = window.SOKU_VOCAB_SVGS;

    // Build ordered items with resolved Japanese POS
    let items = order.map((origIdx) => {
      const v = vocab[origIdx];
      const pos = resolveVocabPos(v.pos);
      return {
        id: `${L.meta.num}_${origIdx}`,
        origIdx,
        zh: v.zh,
        py: v.py,
        ja: v.ja,
        posLabel: pos.label,
        posCls: pos.cls,
        example: findExampleSentenceForWord(L, v.zh)
      };
    });

    if (pic.posFilter === "adv") {
      items = items.filter((it) => it.posCls === "pos-adv" || it.posCls === "pos-phrase");
    } else if (pic.posFilter === "verb") {
      items = items.filter((it) => it.posCls === "pos-verb" || it.posCls === "pos-comp");
    } else if (pic.posFilter === "other") {
      items = items.filter(
        (it) => !["pos-adv", "pos-phrase", "pos-verb", "pos-comp"].includes(it.posCls)
      );
    }

    const totalMatching = items.length;
    const isSingle = pic.limit === "1";
    const isPair = pic.limit === "2";
    const isPaged = isSingle || isPair;

    let shownItems = items;
    let rangeText = "";
    if (isPaged && totalMatching > 0) {
      const pageSize = Number(pic.limit);
      const totalPages = Math.ceil(totalMatching / pageSize);
      pic.pageIdx = ((pic.pageIdx % totalPages) + totalPages) % totalPages;
      const start = pic.pageIdx * pageSize;
      shownItems = items.slice(start, start + pageSize);
      const dispStart = start + 1;
      const dispEnd = Math.min(totalMatching, start + shownItems.length);
      rangeText = dispStart === dispEnd ? `${dispStart} / ${totalMatching}` : `${dispStart}〜${dispEnd} / ${totalMatching}`;
    } else if (pic.limit !== "all") {
      shownItems = items.slice(0, Number(pic.limit) || 6);
    }
    const isFs = Boolean(document.fullscreenElement);

    const cardsHtml = shownItems
      .map((item, idx) => {
        const displayNum = isPaged ? pic.pageIdx * Number(pic.limit) + idx + 1 : idx + 1;
        const isRev = pic.revealed.has(item.id);
        const svgHtml = svgApi
          ? svgApi.getVocabSvg(item.zh, item.posLabel, item.ja)
          : "";
        return `
          <article class="pic-card ${isRev ? "is-revealed" : ""}" data-pic-id="${escHtml(item.id)}" data-pic-zh="${escHtml(item.zh)}">
            <div class="pic-card-top">
              <span class="pic-num-tag">L${L.meta.num} #${displayNum}</span>
              ${
                isRev || pic.showPosHint
                  ? `<span class="pos-badge ${escHtml(item.posCls)}">${escHtml(item.posLabel)}</span>`
                  : `<span class="pic-num-tag">重要単語</span>`
              }
            </div>
            <div class="pic-svg-box">${svgHtml}</div>
            <div class="pic-meta">
              ${
                isRev
                  ? `<div class="pic-zh">${escHtml(item.zh)}</div>
                     <div class="pic-py">${escHtml(item.py)}</div>
                     <div class="pic-ja">${escHtml(item.ja)}</div>
                     <div class="pic-audio-row">
                       <button type="button" class="btn btn-sm btn-primary" data-pic-speak="${escHtml(cleanWordForSpeech(item.zh))}">🔊 単語</button>
                       <button type="button" class="btn btn-sm" data-pic-speak="${escHtml(item.example)}" title="${escHtml(item.example)}">🔊 例文で聴く</button>
                     </div>`
                  : `<span class="pic-hidden-hint">👆 押して中国語を表示</span>`
              }
            </div>
          </article>`;
      })
      .join("");

    panel.innerHTML = `
      <div class="picture-stage-wrap" id="picture-stage-wrap">
        <div class="picture-stage-head">
          <div>
            <h2 class="picture-stage-title">🖼️ 授業で見せる絵（プロジェクター投影モード）</h2>
            <p class="picture-stage-sub">プロジェクターや大画面に映して指さしながら質問できます。カードを押すと中国語・ピンイン・品詞・意味が出て読み上げます。</p>
          </div>
          <button type="button" class="btn btn-primary" id="btn-pic-fullscreen">${isFs ? "✕ 全画面を終了" : "⛶ 全画面で映す"}</button>
        </div>

        <div class="picture-controls">
          <select id="sel-pic-filter" aria-label="単語グループ">
            <option value="all" ${pic.posFilter === "all" ? "selected" : ""}>第${L.meta.num}課 重要単語（${vocab.length}枚）</option>
            <option value="adv" ${pic.posFilter === "adv" ? "selected" : ""}>副詞・連語のみ</option>
            <option value="verb" ${pic.posFilter === "verb" ? "selected" : ""}>動詞・補語のみ</option>
            <option value="other" ${pic.posFilter === "other" ? "selected" : ""}>形容詞・名詞・その他</option>
          </select>

          <select id="sel-pic-limit" aria-label="表示枚数">
            <option value="1" ${pic.limit === "1" ? "selected" : ""}>表示数：1枚（大きく1枚ずつ）</option>
            <option value="2" ${pic.limit === "2" ? "selected" : ""}>表示数：2枚（大きく2枚ずつ）</option>
            <option value="4" ${pic.limit === "4" ? "selected" : ""}>表示数：4枚</option>
            <option value="6" ${pic.limit === "6" ? "selected" : ""}>表示数：6枚</option>
            <option value="all" ${pic.limit === "all" ? "selected" : ""}>表示数：すべて（${totalMatching}枚）</option>
          </select>

          <button type="button" class="btn btn-sm" id="btn-pic-shuffle">🔀 ならべかえる</button>
          <button type="button" class="btn btn-sm" id="btn-pic-show-all">👁️ 全部見せる</button>
          <button type="button" class="btn btn-sm" id="btn-pic-hide-all">🙈 全部かくす</button>

          <label class="picture-chk-label">
            <input type="checkbox" id="chk-pic-speak" ${pic.speakOnTap ? "checked" : ""} /> 押したら読み上げる
          </label>
          <label class="picture-chk-label">
            <input type="checkbox" id="chk-pic-pos" ${pic.showPosHint ? "checked" : ""} /> 品詞ヒント表示
          </label>
        </div>

        ${
          shownItems.length
            ? `<div class="picture-grid ${isSingle ? "single-mode" : isPair ? "pair-mode" : pic.limit === "4" ? "cols-2" : ""}">${cardsHtml}</div>`
            : `<p style="text-align:center;color:var(--text-muted);padding:32px 10px;">この条件に一致する重要単語がありません。「重要単語（すべて）」に切り替えてください。</p>`
        }

        ${
          isPaged && totalMatching > 0
            ? `<div class="pic-single-nav" id="pic-single-nav">
                <button type="button" class="btn btn-primary" id="btn-pic-prev">◀ 前の絵</button>
                <span class="pic-single-counter" id="pic-single-counter">${rangeText}</span>
                <button type="button" class="btn btn-primary" id="btn-pic-next">次の絵 ▶</button>
                <span class="pic-single-keyhint">⌨️ ← / → で切替・Space で表示</span>
              </div>`
            : ""
        }
      </div>
    `;

    // Bind events
    panel.querySelector("#btn-pic-fullscreen")?.addEventListener("click", async () => {
      const stage = document.getElementById("picture-stage-wrap");
      try {
        if (!document.fullscreenElement && stage && stage.requestFullscreen) {
          await stage.requestFullscreen();
        } else if (document.fullscreenElement && document.exitFullscreen) {
          await document.exitFullscreen();
        }
      } catch (_) {
        showToast("全画面表示がブラウザで制限されています（F11キーをお試しください）");
      }
    });

    panel.querySelector("#sel-pic-filter")?.addEventListener("change", (e) => {
      pic.posFilter = e.target.value;
      pic.pageIdx = 0;
      renderPicturesTab();
    });

    panel.querySelector("#sel-pic-limit")?.addEventListener("change", (e) => {
      pic.limit = e.target.value;
      pic.pageIdx = 0;
      renderPicturesTab();
    });

    panel.querySelector("#btn-pic-prev")?.addEventListener("click", () => {
      pic.pageIdx--;
      renderPicturesTab();
    });

    panel.querySelector("#btn-pic-next")?.addEventListener("click", () => {
      pic.pageIdx++;
      renderPicturesTab();
    });

    panel.querySelector("#btn-pic-shuffle")?.addEventListener("click", () => {
      const arr = [...ensurePictureOrder(L)];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      pic.order = arr;
      pic.pageIdx = 0;
      renderPicturesTab();
      showToast("🔀 絵カードの順番をならべかえました");
    });

    panel.querySelector("#btn-pic-show-all")?.addEventListener("click", () => {
      shownItems.forEach((it) => pic.revealed.add(it.id));
      renderPicturesTab();
    });

    panel.querySelector("#btn-pic-hide-all")?.addEventListener("click", () => {
      pic.revealed.clear();
      renderPicturesTab();
    });

    panel.querySelector("#chk-pic-speak")?.addEventListener("change", (e) => {
      pic.speakOnTap = e.target.checked;
    });

    panel.querySelector("#chk-pic-pos")?.addEventListener("change", (e) => {
      pic.showPosHint = e.target.checked;
      renderPicturesTab();
    });

    // Card click: reveal/hide + optional TTS
    panel.querySelectorAll(".pic-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-pic-speak]")) return;
        const id = card.dataset.picId;
        const zh = card.dataset.picZh;
        if (pic.revealed.has(id)) {
          pic.revealed.delete(id);
        } else {
          pic.revealed.add(id);
          if (pic.speakOnTap) {
            VOICE?.speakZh(cleanWordForSpeech(zh));
          }
        }
        renderPicturesTab();
      });
    });

    panel.querySelectorAll("[data-pic-speak]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        VOICE?.speakZh(btn.dataset.picSpeak, { btnEl: e.currentTarget });
      });
    });
  }

  /* =========================================================
   * TAB 4: 📖 本文会話・発音（3段階スピーキング）
   * ========================================================= */
  function highlightDialogueZh(zh, highlights) {
    let html = escHtml(zh);
    if (Array.isArray(highlights) && highlights.length) {
      const sorted = [...highlights].sort((a, b) => b.length - a.length);
      for (const h of sorted) {
        const escaped = escHtml(h);
        if (!escaped) continue;
        html = html.split(escaped).join(`<span class="kw-badge">${escaped}</span>`);
      }
    }
    return html;
  }

  function renderDialogueTab() {
    const panel = document.getElementById("panel-dialogue");
    if (!panel) return;
    const L = getLesson();
    const recSupported = VOICE && VOICE.isRecognitionSupported();

    const rowsHtml = (L.dialogue || [])
      .map((line, idx) => {
        const cls =
          line.speaker === "大林"
            ? "speaker-dalin"
            : line.speaker === "李莉"
            ? "speaker-lili"
            : "speaker-other";

        const hideZh = state.dlgLevel === 3;
        const hidePy = !state.dlgShowPy || state.dlgLevel >= 2;
        const res = state.dlgResults[`${L.meta.num}_${idx}`];

        return `
          <div class="dialogue-row ${cls}">
            <div class="speaker-avatar">${escHtml(line.speaker)}</div>
            <div class="dialogue-body">
              ${
                hideZh
                  ? `<div class="dialogue-zh" style="color:var(--text-muted);font-size:1rem;">🙈（Lv.3 日本語を見て中国語で言ってみよう！ 🔊で正解確認）</div>`
                  : `<div class="dialogue-zh">${highlightDialogueZh(line.zh, line.highlights)}</div>`
              }
              ${!hidePy ? `<div class="dialogue-py">${escHtml(line.py)}</div>` : ""}
              ${state.dlgShowJa || state.dlgLevel === 3 ? `<div class="dialogue-ja">${escHtml(line.ja)}</div>` : ""}
              ${
                res
                  ? `<div class="speak-check-panel">
                      <strong>発音チェック結果：${res.score}%（${res.label}）</strong><br>
                      <span style="color:var(--text-sub);">認識結果：${escHtml(res.text)}</span>
                    </div>`
                  : ""
              }
            </div>
            <div class="dialogue-actions">
              <button type="button" class="btn btn-sm btn-primary" data-dlg-play="${idx}">🔊 再生</button>
              <button type="button" class="btn btn-sm" data-dlg-mic="${idx}" title="${recSupported ? "マイクで発音チェック" : "テキスト入力でチェック"}">${recSupported ? "🎤 発音" : "⌨️ 練習"}</button>
            </div>
          </div>
        `;
      })
      .join("");

    panel.innerHTML = `
      <div class="section-toolbar">
        <div class="toolbar-left">
          <button type="button" class="btn btn-primary" id="btn-dlg-play-all">▶ 本文を連続再生</button>
          <button type="button" class="toggle-chip ${state.dlgShowPy ? "active" : ""}" id="btn-dlg-py">🔤 拼音：${state.dlgShowPy ? "表示" : "非表示"}</button>
          <button type="button" class="toggle-chip ${state.dlgShowJa ? "active" : ""}" id="btn-dlg-ja">🇯🇵 日本語訳：${state.dlgShowJa ? "表示" : "非表示"}</button>
        </div>
        <div class="toolbar-right">
          <span style="font-size:0.8rem;font-weight:800;color:var(--text-sub);">3段階スピーキング：</span>
          <button type="button" class="toggle-chip ${state.dlgLevel === 1 ? "active" : ""}" data-dlg-lv="1">Lv.1 見て言う</button>
          <button type="button" class="toggle-chip ${state.dlgLevel === 2 ? "active" : ""}" data-dlg-lv="2">Lv.2 拼音なし</button>
          <button type="button" class="toggle-chip ${state.dlgLevel === 3 ? "active" : ""}" data-dlg-lv="3">Lv.3 日訳だけ</button>
        </div>
      </div>

      <div class="dialogue-list">${rowsHtml}</div>
    `;

    panel.querySelector("#btn-dlg-play-all")?.addEventListener("click", (e) => {
      if (!VOICE) return;
      VOICE.stopAll();
      state.playingSequence = true;
      const lines = L.dialogue || [];
      let i = 0;
      const next = () => {
        if (!state.playingSequence || i >= lines.length) {
          state.playingSequence = false;
          return;
        }
        VOICE.speakZh(lines[i].zh, {
          btnEl: e.currentTarget,
          onEnd: () => {
            i++;
            if (state.playingSequence && i < lines.length) setTimeout(next, 350);
          }
        });
      };
      next();
    });

    panel.querySelector("#btn-dlg-py")?.addEventListener("click", () => {
      state.dlgShowPy = !state.dlgShowPy;
      renderDialogueTab();
    });

    panel.querySelector("#btn-dlg-ja")?.addEventListener("click", () => {
      state.dlgShowJa = !state.dlgShowJa;
      renderDialogueTab();
    });

    panel.querySelectorAll("[data-dlg-lv]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.dlgLevel = Number(btn.dataset.dlgLv);
        renderDialogueTab();
      });
    });

    panel.querySelectorAll("[data-dlg-play]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        state.playingSequence = false;
        const line = L.dialogue[Number(btn.dataset.dlgPlay)];
        if (line) VOICE?.speakZh(line.zh, { btnEl: e.currentTarget });
      });
    });

    panel.querySelectorAll("[data-dlg-mic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.dlgMic);
        const line = L.dialogue[idx];
        if (!line) return;
        const key = `${L.meta.num}_${idx}`;

        if (VOICE && VOICE.isRecognitionSupported()) {
          showToast("🎤 中国語で話しかけてください…");
          VOICE.startRecognition({
            onResult: (text) => {
              const sc = calcSimilarity(line.zh, text);
              const label = sc >= 85 ? "🌟 素晴らしい！" : sc >= 60 ? "👍 ほぼOK！" : "🔁 もう一度！";
              state.dlgResults[key] = { text, score: sc, label };
              renderDialogueTab();
            },
            onError: () => {
              showToast("⚠️ マイク認識に失敗しました（権限を確認してください）");
            }
          });
        } else {
          const typed = window.prompt(`中国語で入力して確認（目標：${line.ja}）：`, "");
          if (typed !== null && typed.trim()) {
            const sc = calcSimilarity(line.zh, typed);
            const label = sc >= 85 ? "🌟 素晴らしい！" : sc >= 60 ? "👍 ほぼOK！" : "🔁 もう一度！";
            state.dlgResults[key] = { text: typed, score: sc, label };
            renderDialogueTab();
          }
        }
      });
    });
  }

  /* =========================================================
   * TAB 4: 📘 語法ポイント
   * ========================================================= */
  function renderGrammarTab() {
    const panel = document.getElementById("panel-grammar");
    if (!panel) return;
    const L = getLesson();

    panel.innerHTML = (L.grammar || [])
      .map((g, gi) => {
        const scaleHtml =
          Array.isArray(g.scale) && g.scale.length
            ? `<div class="scale-track">${g.scale
                .map((s, si) => `<div class="scale-node"><span class="scale-idx">${si + 1}</span><span>${escHtml(s)}</span></div>`)
                .join("")}</div>`
            : "";

        const qaHtml = (g.qa || [])
          .map(
            (pair, pi) => `
            <div class="grammar-qa-item">
              <div class="grammar-qa-q">A: ${escHtml(pair.q)}</div>
              <div class="grammar-qa-a">B: ${escHtml(pair.a)}</div>
              <button type="button" class="btn btn-sm btn-primary" data-gram-play="${gi}_${pi}">🔊 A・B再生</button>
            </div>`
          )
          .join("");

        return `
          <article class="grammar-card">
            <div class="grammar-head">
              <span class="grammar-badge">${escHtml(g.badge || "語法ポイント")}</span>
              <h2 class="grammar-title">${escHtml(g.title)}</h2>
            </div>
            <p style="margin:0 0 8px;color:var(--text-sub);">${escHtml(g.desc)}</p>
            ${scaleHtml}
            <div class="grammar-qa-list">${qaHtml}</div>
          </article>
        `;
      })
      .join("");

    panel.querySelectorAll("[data-gram-play]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const [gi, pi] = btn.dataset.gramPlay.split("_").map(Number);
        const pair = L.grammar[gi]?.qa[pi];
        if (pair) speakPair(pair.q, pair.a, e.currentTarget);
      });
    });
  }

  /* =========================================================
   * TAB 5: 🃏 単語カード・テスト
   * ========================================================= */
  const POS_LABEL_MAP = {
    "副": { label: "副詞", cls: "pos-adv" },
    "形": { label: "形容詞", cls: "pos-adj" },
    "动": { label: "動詞", cls: "pos-verb" },
    "名": { label: "名詞", cls: "pos-noun" },
    "组": { label: "連語・語句", cls: "pos-phrase" },
    "补": { label: "補語", cls: "pos-comp" },
    "助": { label: "助詞", cls: "pos-aux" },
    "助动": { label: "助動詞", cls: "pos-aux" },
    "介": { label: "介詞", cls: "pos-prep" },
    "动/名": { label: "動詞・名詞", cls: "pos-verb" },
    "名/动": { label: "名詞・動詞", cls: "pos-noun" }
  };

  function resolveVocabPos(rawPos) {
    return POS_LABEL_MAP[rawPos] || { label: rawPos || "語句", cls: "pos-phrase" };
  }

  function inferSlotPos(lessonNum, slotKey, slotLabel, itemZh) {
    // 個別語句の精密判定
    if (itemZh === "日语") return { label: "名詞", cls: "pos-noun" };
    if (itemZh === "地震") return { label: "名詞・動詞", cls: "pos-noun" };

    const lbl = String(slotLabel || "");
    if (lbl.includes("程度副詞")) return { label: "副詞", cls: "pos-adv" };
    if (lbl.includes("程度補語")) return { label: "程度補語", cls: "pos-comp" };
    if (lbl.includes("形容詞") || lbl.includes("味覚") || lbl.includes("感覚")) {
      return { label: "形容詞", cls: "pos-adj" };
    }
    if (
      lbl.includes("伝える動詞") ||
      lbl.includes("話し合う動詞") ||
      lbl.includes("動作動詞") ||
      lbl.includes("姿勢動詞") ||
      lbl.includes("滞在動詞") ||
      lbl.includes("目的（動詞）") ||
      (lessonNum === 6 && slotKey === "ウ") ||
      (lessonNum === 1 && slotKey === "オ")
    ) {
      return { label: "動詞", cls: "pos-verb" };
    }
    if (
      lbl.includes("動詞＋目的語") ||
      lbl.includes("学ぶこと") ||
      lbl.includes("学ぶ・教える内容") ||
      lbl.includes("動作（") ||
      lbl.includes("日常動作") ||
      lbl.includes("進行動作") ||
      lbl.includes("学習・練習活動") ||
      lbl.includes("自然現象") ||
      lbl.includes("アクティビティ") ||
      lbl.includes("習い事")
    ) {
      return { label: "動詞句", cls: "pos-verb" };
    }
    if (lbl.includes("場所") || lbl.includes("忘れた場所")) {
      return { label: "名詞＋方位詞", cls: "pos-noun" };
    }
    if (lbl.includes("数量＋")) {
      return { label: "数量＋名詞", cls: "pos-noun" };
    }
    return { label: "名詞", cls: "pos-noun" };
  }

  function getCombinedVocab(L, filterOverride = state.vocabFilter) {
    const core = (L.vocab || []).map((v) => {
      const p = resolveVocabPos(v.pos);
      return {
        zh: v.zh,
        py: v.py,
        posLabel: p.label,
        posCls: p.cls,
        slotTag: "",
        ja: v.ja,
        source: "core"
      };
    });
    const slotItems = [];
    const seen = new Set(core.map((c) => c.zh));
    for (const [k, s] of Object.entries(L.slots || {})) {
      for (const it of s.items || []) {
        if (!seen.has(it.zh)) {
          seen.add(it.zh);
          const p = inferSlotPos(L.meta.num, k, s.label, it.zh);
          slotItems.push({
            zh: it.zh,
            py: it.py,
            posLabel: p.label,
            posCls: p.cls,
            slotTag: `置換${k}`,
            ja: it.ja,
            source: "slots"
          });
        }
      }
    }
    if (filterOverride === "core") return core;
    if (filterOverride === "slots") return slotItems;
    return [...core, ...slotItems];
  }

  function startVocabQuiz(dir = "zh2ja") {
    const L = getLesson();
    const pool = getCombinedVocab(L);
    if (pool.length < 4) {
      showToast("単語が4語以上必要です");
      return;
    }
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(8, pool.length));
    state.quiz = {
      items: shuffled,
      pool,
      idx: 0,
      dir,
      score: 0,
      answered: false,
      chosenIdx: -1,
      choices: []
    };
    prepareQuizChoices();
    renderVocabTab();
  }

  function prepareQuizChoices() {
    const q = state.quiz;
    if (!q) return;
    const target = q.items[q.idx];
    const others = q.pool
      .filter((x) => x.zh !== target.zh)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    q.choices = [target, ...others].sort(() => Math.random() - 0.5);
    q.answered = false;
    q.chosenIdx = -1;
  }

  function renderVocabTab() {
    const panel = document.getElementById("panel-vocab");
    if (!panel) return;
    const L = getLesson();

    if (state.quiz) {
      const q = state.quiz;
      if (q.idx >= q.items.length) {
        const pct = Math.round((q.score / q.items.length) * 100);
        panel.innerHTML = `
          <div class="quiz-box">
            <span class="hero-badge">🎉 単語4択テスト完了</span>
            <div class="quiz-prompt-zh">${q.score} / ${q.items.length} 問正解（${pct}%）</div>
            <p style="color:var(--text-sub);">${pct >= 80 ? "バッチリ覚えています！置き換えバトルでも即答できますよ！" : "間違えた単語をタップ発音で復習しましょう！"}</p>
            <div style="display:flex;justify-content:center;gap:10px;margin-top:16px;">
              <button type="button" class="btn btn-primary" id="btn-quiz-again">🔁 もう一度挑戦</button>
              <button type="button" class="btn" id="btn-quiz-exit">🃏 単語カード一覧に戻る</button>
            </div>
          </div>
        `;
        panel.querySelector("#btn-quiz-again")?.addEventListener("click", () => startVocabQuiz(q.dir));
        panel.querySelector("#btn-quiz-exit")?.addEventListener("click", () => {
          state.quiz = null;
          renderVocabTab();
        });
        return;
      }

      const cur = q.items[q.idx];
      const promptMain = q.dir === "zh2ja" ? cur.zh : cur.ja;
      const promptSub = q.dir === "zh2ja" ? cur.py : "対応する中国語を選んでください";

      const choicesHtml = q.choices
        .map((c, ci) => {
          let cls = "";
          if (q.answered) {
            if (c.zh === cur.zh) cls = "is-correct";
            else if (ci === q.chosenIdx) cls = "is-wrong";
          }
          const label = q.dir === "zh2ja" ? c.ja : `${c.zh}（${c.py}）`;
          return `<button type="button" class="quiz-choice-btn ${cls}" data-quiz-choice="${ci}" ${q.answered ? "disabled" : ""}>${escHtml(label)}</button>`;
        })
        .join("");

      panel.innerHTML = `
        <div class="quiz-box">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.86rem;font-weight:800;color:var(--text-sub);">
            <span>第 ${q.idx + 1} / ${q.items.length} 問</span>
            <span>正解数：${q.score}</span>
            <button type="button" class="btn btn-sm" id="btn-quiz-cancel">✕ 終了</button>
          </div>
          <div style="margin-top:10px;"><span class="pos-badge ${escHtml(cur.posCls)}">${escHtml(cur.posLabel)}</span></div>
          <div class="quiz-prompt-zh">${escHtml(promptMain)}</div>
          <div style="color:var(--primary);font-weight:700;margin-bottom:8px;">${escHtml(promptSub)}</div>
          ${q.dir === "zh2ja" ? `<button type="button" class="btn btn-sm btn-primary" id="btn-quiz-speak">🔊 発音を聞く</button>` : ""}
          <div class="quiz-choices">${choicesHtml}</div>
          ${
            q.answered
              ? `<div style="margin-top:18px;">
                  <button type="button" class="btn btn-accent" id="btn-quiz-next">${q.idx + 1 < q.items.length ? "次の問題へ →" : "結果を見る 🎉"}</button>
                </div>`
              : ""
          }
        </div>
      `;

      panel.querySelector("#btn-quiz-cancel")?.addEventListener("click", () => {
        state.quiz = null;
        renderVocabTab();
      });
      panel.querySelector("#btn-quiz-speak")?.addEventListener("click", (e) => {
        VOICE?.speakZh(cur.zh, { btnEl: e.currentTarget });
      });
      panel.querySelectorAll("[data-quiz-choice]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const ci = Number(btn.dataset.quizChoice);
          q.answered = true;
          q.chosenIdx = ci;
          if (q.choices[ci].zh === cur.zh) {
            q.score++;
            VOICE?.speakZh(cur.zh);
          }
          renderVocabTab();
        });
      });
      panel.querySelector("#btn-quiz-next")?.addEventListener("click", () => {
        q.idx++;
        if (q.idx < q.items.length) prepareQuizChoices();
        renderVocabTab();
      });
      return;
    }

    const list = getCombinedVocab(L);
    const cardsHtml = list
      .map(
        (v) => `
        <button type="button" class="vocab-card" data-vocab-zh="${escHtml(v.zh)}">
          <div class="vocab-top">
            <span class="vocab-zh">${escHtml(v.zh)}</span>
            <span class="pos-badge-group">
              <span class="pos-badge ${escHtml(v.posCls)}">${escHtml(v.posLabel)}</span>
              ${v.slotTag ? `<span class="pos-slot-tag">${escHtml(v.slotTag)}</span>` : ""}
            </span>
          </div>
          <div class="vocab-py">${escHtml(v.py)}</div>
          <div class="vocab-ja">${state.vocabHideJa ? "🙈 タップで発音（訳非表示中）" : escHtml(v.ja)}</div>
        </button>`
      )
      .join("");

    panel.innerHTML = `
      <div class="section-toolbar">
        <div class="toolbar-left">
          <button type="button" class="toggle-chip ${state.vocabFilter === "all" ? "active" : ""}" data-vf="all">すべて (${getCombinedVocab(L, "all").length})</button>
          <button type="button" class="toggle-chip ${state.vocabFilter === "core" ? "active" : ""}" data-vf="core">重要新出語 (${(L.vocab || []).length})</button>
          <button type="button" class="toggle-chip ${state.vocabFilter === "slots" ? "active" : ""}" data-vf="slots">置き換え補充語彙 (${getCombinedVocab(L, "slots").length})</button>
          <button type="button" class="toggle-chip ${state.vocabHideJa ? "active" : ""}" id="btn-toggle-vja">🙈 訳を隠す</button>
        </div>
        <div class="toolbar-right">
          <button type="button" class="btn btn-primary" id="btn-start-q-zh">🎯 4択テスト（中→日）</button>
          <button type="button" class="btn btn-accent" id="btn-start-q-ja">🎯 4択テスト（日→中）</button>
        </div>
      </div>

      <div class="vocab-grid">${cardsHtml}</div>
    `;

    panel.querySelectorAll("[data-vf]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.vocabFilter = btn.dataset.vf;
        renderVocabTab();
      });
    });
    panel.querySelector("#btn-toggle-vja")?.addEventListener("click", () => {
      state.vocabHideJa = !state.vocabHideJa;
      renderVocabTab();
    });
    panel.querySelector("#btn-start-q-zh")?.addEventListener("click", () => startVocabQuiz("zh2ja"));
    panel.querySelector("#btn-start-q-ja")?.addEventListener("click", () => startVocabQuiz("ja2zh"));
    panel.querySelectorAll("[data-vocab-zh]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        VOICE?.speakZh(btn.dataset.vocabZh, { btnEl: e.currentTarget });
      });
    });
  }

  /* ---------- Navigation & Initialization ---------- */
  function switchTab(tabName) {
    stopBattleTimer();
    state.playingSequence = false;
    state.activeTab = tabName;

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.setAttribute("aria-selected", btn.dataset.tab === tabName ? "true" : "false");
    });

    ["drills", "battle", "pictures", "dialogue", "grammar", "vocab"].forEach((t) => {
      const el = document.getElementById(`panel-${t}`);
      if (el) el.classList.toggle("hidden", t !== tabName);
    });

    renderActiveTab();
  }

  function renderActiveTab() {
    if (state.activeTab === "drills") renderDrillsTab();
    else if (state.activeTab === "battle") renderBattleTab();
    else if (state.activeTab === "pictures") renderPicturesTab();
    else if (state.activeTab === "dialogue") renderDialogueTab();
    else if (state.activeTab === "grammar") renderGrammarTab();
    else if (state.activeTab === "vocab") renderVocabTab();
  }

  function selectLesson(num) {
    if (!LESSONS[num]) return;
    stopBattleTimer();
    VOICE?.stopAll();
    state.lessonNum = num;
    state.activePicker = null;
    state.revealedDrillIds.clear();
    state.battle.phase = "setup";
    state.pictures.order = null;
    state.pictures.pageIdx = 0;
    state.pictures.revealed.clear();
    state.pictures.posFilter = "all";
    state.quiz = null;

    try {
      const url = new URL(window.location.href);
      url.searchParams.set("lesson", String(num));
      window.history.replaceState({}, "", url.toString());
    } catch (_) {}

    renderLessonStrip();
    renderHero();
    renderActiveTab();
  }

  function init() {
    // URL params
    const params = new URLSearchParams(window.location.search);
    const reqLesson = Number(params.get("lesson"));
    if (reqLesson >= 1 && reqLesson <= 13 && LESSONS[reqLesson]) {
      state.lessonNum = reqLesson;
    }
    const reqTab = params.get("tab");
    if (["drills", "battle", "pictures", "dialogue", "grammar", "vocab"].includes(reqTab)) {
      state.activeTab = reqTab;
    }

    document.addEventListener("fullscreenchange", () => {
      if (state.activeTab === "pictures") renderPicturesTab();
    });

    document.addEventListener("keydown", (e) => {
      if (state.activeTab !== "pictures") return;
      if (state.pictures.limit !== "1" && state.pictures.limit !== "2") return;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        state.pictures.pageIdx--;
        renderPicturesTab();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        state.pictures.pageIdx++;
        renderPicturesTab();
      } else if (e.key === " ") {
        e.preventDefault();
        const cards = Array.from(document.querySelectorAll("#panel-pictures .pic-card"));
        if (!cards.length) return;
        const allRev = cards.every((c) => state.pictures.revealed.has(c.dataset.picId));
        if (allRev) {
          cards.forEach((c) => state.pictures.revealed.delete(c.dataset.picId));
        } else {
          cards.forEach((c) => state.pictures.revealed.add(c.dataset.picId));
          if (cards.length === 1 && state.pictures.speakOnTap) {
            VOICE?.speakZh(cleanWordForSpeech(cards[0].dataset.picZh));
          }
        }
        renderPicturesTab();
      }
    });

    // Speed buttons
    document.querySelectorAll(".speed-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rate = Number(btn.dataset.rate) || 1.0;
        VOICE?.setRate(rate);
        document.querySelectorAll(".speed-btn").forEach((b) => b.classList.toggle("active", b === btn));
        showToast(`🔊 読み上げ速度：${rate}x`);
      });
    });

    // Stop button
    document.getElementById("btn-stop-audio")?.addEventListener("click", () => {
      state.playingSequence = false;
      VOICE?.stopAll();
    });

    // Projector Big Text Mode
    document.getElementById("btn-projector")?.addEventListener("click", (e) => {
      state.projectorMode = !state.projectorMode;
      document.body.classList.toggle("projector-mode", state.projectorMode);
      e.currentTarget.classList.toggle("active", state.projectorMode);
      showToast(state.projectorMode ? "📺 大文字投影モード ON（教室スクリーン向け）" : "📺 通常表示に戻しました");
    });

    // Tabs
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    renderLessonStrip();
    renderHero();
    switchTab(state.activeTab);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
