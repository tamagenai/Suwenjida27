/**
 * 《速問即答中国語》先生用・小テスト自動作成エンジン
 * - 第1課〜第13課の任意範囲から5形式のテストを自動生成
 * - 置き換え即答プリント（Aの質問＋指定語彙からBを書く）対応
 * - 穴埋め語群の重複排除（Set）保証・個別差替／編集／削除・A4印刷＆Word(.doc)出力
 */
(function () {
  "use strict";

  const LESSONS = window.SOKU_LESSONS || {};
  let currentExam = null;

  function escHtml(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function baseSlotKey(sk) {
    return String(sk).replace(/[0-9]+$/, "");
  }

  function resolveDrillRandom(lesson, drill) {
    const combined = `${drill.a} ${drill.b}`;
    const keys = [];
    const seen = new Set();
    let m;
    const re = /\{([^}]+)\}/g;
    while ((m = re.exec(combined)) !== null) {
      if (!seen.has(m[1])) {
        seen.add(m[1]);
        keys.push(m[1]);
      }
    }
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
      const slot = lesson.slots && lesson.slots[base];
      if (!slot || !slot.items || !slot.items.length) continue;
      const used = usedByBase[base] || new Set();
      let pool = slot.items.filter((it) => !used.has(it.zh));
      if (!pool.length) pool = slot.items;
      const picked = pool[Math.floor(Math.random() * pool.length)];
      vals[sk] = picked.zh;
      used.add(picked.zh);
      usedByBase[base] = used;
      if (linkedMap[sk] && picked.pair) vals[linkedMap[sk]] = picked.pair;
    }
    for (const sk of keys) {
      if (!vals[sk]) {
        const slot = lesson.slots && lesson.slots[baseSlotKey(sk)];
        if (slot && slot.items && slot.items.length) {
          vals[sk] = slot.items[Math.floor(Math.random() * slot.items.length)].zh;
        }
      }
    }

    const plainA = drill.a.replace(/\[([^\]]+)\]/g, "$1").replace(/\{([^}]+)\}/g, (_, k) => vals[k] || k);
    const plainB = drill.b.replace(/\[([^\]]+)\]/g, "$1").replace(/\{([^}]+)\}/g, (_, k) => vals[k] || k);
    const cueWords = keys.map((k) => vals[k]).filter(Boolean);
    return {
      lessonNum: lesson.meta.num,
      prompt: `A：${plainA}`,
      sub: `指定語句：【${cueWords.join(" ／ ")}】　ヒント：${drill.jaHint}`,
      answer: `B：${plainB}`
    };
  }

  function getSelectedLessonNums() {
    const nums = [];
    document.querySelectorAll(".chk-lesson:checked").forEach((el) => {
      nums.push(Number(el.value));
    });
    return nums.sort((a, b) => a - b);
  }

  function collectPools(nums) {
    const vocabAll = [];
    const seenVocab = new Set();
    const drillsAll = [];
    const blanksAll = [];
    const dialoguesAll = [];

    for (const n of nums) {
      const L = LESSONS[n];
      if (!L) continue;

      for (const v of L.vocab || []) {
        if (!seenVocab.has(v.zh)) {
          seenVocab.add(v.zh);
          vocabAll.push({ lessonNum: n, zh: v.zh, py: v.py, ja: v.ja });
        }
      }

      for (const d of L.drills || []) {
        drillsAll.push({ lesson: L, drill: d });
      }

      for (const line of L.dialogue || []) {
        dialoguesAll.push({ lessonNum: n, zh: line.zh, py: line.py, ja: line.ja });
        if (Array.isArray(line.highlights) && line.highlights.length) {
          const target = line.highlights[0];
          if (target && line.zh.includes(target)) {
            blanksAll.push({
              lessonNum: n,
              prompt: line.zh.replace(target, "（　　　　）"),
              sub: line.ja,
              answer: target
            });
          }
        }
      }
    }
    return { vocabAll, drillsAll, blanksAll, dialoguesAll };
  }

  function buildExam() {
    const nums = getSelectedLessonNums();
    if (!nums.length) {
      alert("出題範囲の課を1つ以上選択してください。");
      return;
    }

    const pools = collectPools(nums);
    const cVZh = Math.max(0, Number(document.getElementById("cnt-v-zh").value) || 0);
    const cVJa = Math.max(0, Number(document.getElementById("cnt-v-ja").value) || 0);
    const cSub = Math.max(0, Number(document.getElementById("cnt-sub").value) || 0);
    const cBlank = Math.max(0, Number(document.getElementById("cnt-blank").value) || 0);
    const cTrans = Math.max(0, Number(document.getElementById("cnt-trans").value) || 0);

    const vShuf = shuffle(pools.vocabAll);
    const sec1 = vShuf.slice(0, cVZh).map((v) => ({
      lessonNum: v.lessonNum,
      prompt: `${v.zh}（${v.py}）`,
      sub: "",
      answer: v.ja
    }));

    const vRest = vShuf.slice(cVZh);
    const vPool2 = vRest.length >= cVJa ? vRest : shuffle(pools.vocabAll);
    const sec2 = vPool2.slice(0, cVJa).map((v) => ({
      lessonNum: v.lessonNum,
      prompt: v.ja,
      sub: "",
      answer: `${v.zh}（${v.py}）`
    }));

    const sec3 = shuffle(pools.drillsAll)
      .slice(0, cSub)
      .map(({ lesson, drill }) => resolveDrillRandom(lesson, drill));

    // Deduplicate blank target answers so the word bank never repeats identical answers
    const sec4 = [];
    const usedAnswers = new Set();
    for (const item of shuffle(pools.blanksAll)) {
      if (sec4.length >= cBlank) break;
      if (usedAnswers.has(item.answer)) continue;
      usedAnswers.add(item.answer);
      sec4.push(item);
    }

    const sec5 = shuffle(pools.dialoguesAll)
      .slice(0, cTrans)
      .map((d) => ({
        lessonNum: d.lessonNum,
        prompt: d.zh,
        sub: d.py,
        answer: d.ja
      }));

    currentExam = {
      title: document.getElementById("exam-title").value.trim() || "速問即答中国語 確認小テスト",
      lessonNums: nums,
      pools,
      sections: [
        { key: "vzh", title: "Ⅰ. 次の中国語を日本語に訳しなさい。", items: sec1, hasBlankLine: true },
        { key: "vja", title: "Ⅱ. 次の日本語に当たる中国語（ピンインまたは漢字）を書きなさい。", items: sec2, hasBlankLine: true },
        { key: "sub", title: "Ⅲ. 置き換え即答問題：Aの質問に対し、指定語句を使ってBの答えを中国語で書きなさい。", items: sec3, hasBlankLine: true },
        { key: "blank", title: "Ⅳ. 次の（　）に入る最も適切な語句を下の語群から選びなさい。", items: sec4, hasWordBank: true, hasBlankLine: false },
        { key: "trans", title: "Ⅴ. 次の中国語を日本語に訳しなさい。", items: sec5, hasBlankLine: true }
      ].filter((s) => s.items.length > 0)
    };

    renderExam();
  }

  function rerollQuestion(secKey, qIdx) {
    if (!currentExam) return;
    const sec = currentExam.sections.find((s) => s.key === secKey);
    if (!sec) return;
    const pools = currentExam.pools;
    const existingPrompts = new Set(sec.items.map((x) => x.prompt));

    if (secKey === "vzh") {
      const cands = shuffle(pools.vocabAll).filter((v) => !existingPrompts.has(`${v.zh}（${v.py}）`));
      const pick = cands[0] || pools.vocabAll[0];
      if (pick) sec.items[qIdx] = { lessonNum: pick.lessonNum, prompt: `${pick.zh}（${pick.py}）`, sub: "", answer: pick.ja };
    } else if (secKey === "vja") {
      const cands = shuffle(pools.vocabAll).filter((v) => !existingPrompts.has(v.ja));
      const pick = cands[0] || pools.vocabAll[0];
      if (pick) sec.items[qIdx] = { lessonNum: pick.lessonNum, prompt: pick.ja, sub: "", answer: `${pick.zh}（${pick.py}）` };
    } else if (secKey === "sub") {
      const pick = shuffle(pools.drillsAll)[0];
      if (pick) sec.items[qIdx] = resolveDrillRandom(pick.lesson, pick.drill);
    } else if (secKey === "blank") {
      const existingAns = new Set(sec.items.map((x, idx) => (idx === qIdx ? "" : x.answer)));
      const cands = shuffle(pools.blanksAll).filter((b) => !existingAns.has(b.answer) && !existingPrompts.has(b.prompt));
      const pick = cands[0];
      if (pick) sec.items[qIdx] = pick;
    } else if (secKey === "trans") {
      const cands = shuffle(pools.dialoguesAll).filter((d) => !existingPrompts.has(d.zh));
      const pick = cands[0] || pools.dialoguesAll[0];
      if (pick) sec.items[qIdx] = { lessonNum: pick.lessonNum, prompt: pick.zh, sub: pick.py, answer: pick.ja };
    }
    renderExam();
  }

  function editQuestion(secKey, qIdx) {
    if (!currentExam) return;
    const sec = currentExam.sections.find((s) => s.key === secKey);
    const item = sec && sec.items[qIdx];
    if (!item) return;
    const newPrompt = window.prompt("問題文を編集：", item.prompt);
    if (newPrompt === null) return;
    const newAns = window.prompt("模範解答を編集：", item.answer);
    if (newAns === null) return;
    item.prompt = newPrompt.trim() || item.prompt;
    item.answer = newAns.trim() || item.answer;
    renderExam();
  }

  function deleteQuestion(secKey, qIdx) {
    if (!currentExam) return;
    const sec = currentExam.sections.find((s) => s.key === secKey);
    if (!sec) return;
    sec.items.splice(qIdx, 1);
    currentExam.sections = currentExam.sections.filter((s) => s.items.length > 0);
    renderExam();
  }

  function renderExam() {
    const paper = document.getElementById("exam-paper");
    if (!paper || !currentExam) return;
    const showAns = document.getElementById("chk-show-ans").checked;
    paper.classList.toggle("hide-answers", !showAns);

    const rangeLabel = currentExam.lessonNums.map((n) => `第${n}課`).join("・");
    const totalQ = currentExam.sections.reduce((s, sec) => s + sec.items.length, 0);

    const sectionsHtml = currentExam.sections
      .map((sec) => {
        let wordBankHtml = "";
        if (sec.hasWordBank) {
          const uniqueBank = shuffle([...new Set(sec.items.map((x) => x.answer))]);
          wordBankHtml = `<div class="word-bank-box"><strong>【語群】</strong> ${uniqueBank.map((w) => `［ ${escHtml(w)} ］`).join("　")}</div>`;
        }

        const qsHtml = sec.items
          .map(
            (q, qi) => `
            <div class="q-item">
              <div class="q-body">
                <div class="q-zh">(${qi + 1}) ${escHtml(q.prompt)} <span style="font-size:0.75rem;color:#64748b;font-weight:600;">[L${q.lessonNum}]</span></div>
                ${q.sub ? `<div class="q-sub">${escHtml(q.sub)}</div>` : ""}
                ${sec.hasBlankLine ? `<div class="q-blank-line"></div>` : ""}
                <div class="q-ans">【解答】${escHtml(q.answer)}</div>
              </div>
              <div class="q-tools no-print">
                <button type="button" class="btn btn-sm" data-act="reroll" data-sec="${sec.key}" data-idx="${qi}" title="別の問題に差し替え">🎲 差替</button>
                <button type="button" class="btn btn-sm" data-act="edit" data-sec="${sec.key}" data-idx="${qi}" title="文言を編集">✏️</button>
                <button type="button" class="btn btn-sm" data-act="del" data-sec="${sec.key}" data-idx="${qi}" title="削除">🗑</button>
              </div>
            </div>`
          )
          .join("");

        return `<section class="sec-block"><h3 class="sec-title">${escHtml(sec.title)}</h3>${wordBankHtml}${qsHtml}</section>`;
      })
      .join("");

    paper.innerHTML = `
      <div class="paper-head">
        <div>
          <h1 class="paper-title">${escHtml(currentExam.title)}</h1>
          <div class="paper-meta">出題範囲：${escHtml(rangeLabel)}（全 ${totalQ} 問）</div>
        </div>
        <div class="student-box">
          <span>学籍番号：＿＿＿＿＿＿</span>
          <span>氏名：＿＿＿＿＿＿＿＿</span>
          <span>得点：　　／100</span>
        </div>
      </div>
      ${sectionsHtml || "<p>問題が0問です。左側の問題数を増やして再作成してください。</p>"}
    `;

    paper.querySelectorAll("[data-act]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.act;
        const secKey = btn.dataset.sec;
        const idx = Number(btn.dataset.idx);
        if (act === "reroll") rerollQuestion(secKey, idx);
        else if (act === "edit") editQuestion(secKey, idx);
        else if (act === "del") deleteQuestion(secKey, idx);
      });
    });
  }

  function exportWordDoc() {
    if (!currentExam) return;
    const rangeLabel = currentExam.lessonNums.map((n) => `第${n}課`).join("・");

    const buildBody = (withAnswers) =>
      currentExam.sections
        .map((sec) => {
          let bank = "";
          if (sec.hasWordBank) {
            const uniqueBank = [...new Set(sec.items.map((x) => x.answer))];
            bank = `<p style="border:1px dashed #666;padding:6px;"><b>【語群】</b> ${uniqueBank.map((w) => `［${escHtml(w)}］`).join("　")}</p>`;
          }
          const items = sec.items
            .map(
              (q, qi) => `
              <p style="margin:6px 0;">
                <b>(${qi + 1}) ${escHtml(q.prompt)}</b><br/>
                ${q.sub ? `<span style="color:#555;font-size:10pt;">${escHtml(q.sub)}</span><br/>` : ""}
                ${
                  withAnswers
                    ? `<span style="color:#b91c1c;font-weight:bold;">【解答】${escHtml(q.answer)}</span>`
                    : sec.hasBlankLine
                    ? `答：＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿`
                    : ""
                }
              </p>`
            )
            .join("");
          return `<h3 style="background:#eef6f5;padding:4px 8px;border-left:4px solid #0f766e;">${escHtml(sec.title)}</h3>${bank}${items}`;
        })
        .join("");

    const html = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="utf-8"><title>${escHtml(currentExam.title)}</title>
      <style>body{font-family:"Yu Gothic","Microsoft YaHei",sans-serif;font-size:11pt;line-height:1.6;}</style></head>
      <body>
        <h2>${escHtml(currentExam.title)}（学生用）</h2>
        <p>出題範囲：${escHtml(rangeLabel)}　｜　学籍番号：＿＿＿＿＿＿　氏名：＿＿＿＿＿＿＿＿　得点：　　／100</p>
        <hr/>
        ${buildBody(false)}
        <br clear="all" style="page-break-before:always" />
        <h2>${escHtml(currentExam.title)}（先生用・解答）</h2>
        <hr/>
        ${buildBody(true)}
      </body></html>
    `;

    const blob = new Blob(["\uFEFF" + html], { type: "application/msword;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${currentExam.title.replace(/[\\/:*?"<>|]/g, "_")}.doc`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function init() {
    const box = document.getElementById("lesson-checks");
    const nums = Object.keys(LESSONS)
      .map(Number)
      .sort((a, b) => a - b);

    box.innerHTML = nums
      .map(
        (n) => `<label class="lesson-chk">
          <input type="checkbox" class="chk-lesson" value="${n}" ${n <= 3 ? "checked" : ""} /> 第${n}課
        </label>`
      )
      .join("");

    document.getElementById("chk-all").addEventListener("click", () => {
      document.querySelectorAll(".chk-lesson").forEach((c) => (c.checked = true));
    });
    document.getElementById("chk-first").addEventListener("click", () => {
      document.querySelectorAll(".chk-lesson").forEach((c) => (c.checked = Number(c.value) <= 7));
    });
    document.getElementById("chk-second").addEventListener("click", () => {
      document.querySelectorAll(".chk-lesson").forEach((c) => (c.checked = Number(c.value) >= 8));
    });
    document.getElementById("chk-none").addEventListener("click", () => {
      document.querySelectorAll(".chk-lesson").forEach((c) => (c.checked = false));
    });

    document.getElementById("chk-show-ans").addEventListener("change", renderExam);
    document.getElementById("btn-generate").addEventListener("click", buildExam);
    document.getElementById("btn-export-word").addEventListener("click", exportWordDoc);

    document.getElementById("btn-print-student").addEventListener("click", () => {
      const chk = document.getElementById("chk-show-ans");
      const prev = chk.checked;
      chk.checked = false;
      renderExam();
      window.print();
      chk.checked = prev;
      renderExam();
    });

    document.getElementById("btn-print-key").addEventListener("click", () => {
      const chk = document.getElementById("chk-show-ans");
      const prev = chk.checked;
      chk.checked = true;
      renderExam();
      window.print();
      chk.checked = prev;
      renderExam();
    });

    buildExam();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
