#!/usr/bin/env node
/*
 * check-privacy — 개인정보 처리방침 틀(privacy.html)을 지킵니다. 판 X1146
 *
 * ★ 「무엇을 지키는가」 를 잽니다 (8번) — 판단하는 함수를 꺼내서 <b>돌려</b> 봅니다.
 *
 * 지키는 것
 *   ① <b>지어낸 법률 문장이 없다</b> — 빈 칸은 「아직」 이라 적히지 그럴듯한
 *      글로 채워지지 않는다. 틀린 방침은 없는 것보다 나쁩니다 (1번).
 *   ② <b>조문 번호 · 과태료 금액 · 항목 수를 안 적는다</b> — 자료마다 다르고
 *      개정되면 바뀌는 값입니다 (2번).
 *   ③ 「아직」 과 「해당없음」 이 <b>다른 글</b>로 적힌다 — 모름 ≠ 없음 (1번).
 *   ④ 다 채워지기 전에는 <b>띠가 서고</b> 「메타 양식에 넣지 마십시오」 라고 적는다.
 *   ⑤ 어느 경우에나 적는 칸이 <b>하나도 안 빠졌다</b> — 조용히 사라지면 승인이 안 납니다.
 *   ⑥ 신청 한 장에서 <b>이 주소로 가는 길</b>이 있다.
 *   ⑦ 서버를 한 번도 안 부르고 · 바깥 스크립트도 없고 · 흰색 고정이다 (7번).
 */
"use strict";
const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "..");
const R = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");

let bad = 0, n = 0;
function ok(cond, what, why) {
  n++;
  if (!cond) { bad++; console.log("  ✗ " + what + (why ? " — " + why : "")); }
}
function head(t) { console.log("\n" + t); }

const PAGE = R("privacy.html");
const APPLY = R("apply.html");

function grab(src, names, tail) {
  const parts = names.map((nm) => {
    const m = new RegExp("(?:^|\\n)(?:var |const |function )" + nm + "\\b").exec(src);
    if (!m) throw new Error("못 찾음: " + nm);
    let i, open, close;
    if (/function/.test(m[0])) { i = src.indexOf("{", m.index + m[0].length); open = "{"; close = "}"; }
    else {
      const eq = src.indexOf("=", m.index);
      const b = src.indexOf("{", eq), k = src.indexOf("[", eq), q = src.indexOf("'", eq);
      const cands = [b, k, q].filter((x) => x > -1);
      i = Math.min.apply(null, cands);
      if (i === q) { /* 문자열 한 줄짜리 */ const e = src.indexOf("\n", i); return src.slice(m.index, e); }
      open = src[i]; close = (open === "[") ? "]" : "}";
    }
    if (i < 0) throw new Error("몸통 못 찾음: " + nm);
    let d = 0, j = i;
    for (; j < src.length; j++) {
      if (src[j] === open) d++;
      else if (src[j] === close) { d--; if (!d) break; }
    }
    return src.slice(m.index, j + 1);
  });
  return new Function(parts.join("\n") + "\n" + tail)();
}

/* ── ① 빈 칸은 「아직」 이라 적힌다 ──────────────────────────────── */
head("① 빈 칸을 그럴듯한 법률 문장으로 채우지 않나");
let C = null;
try {
  C = grab(PAGE, ["NONE", "POL", "polVal", "polIsNone", "esc", "polCell"],
    "return { cell: polCell, NONE: NONE, POL: POL, isNone: polIsNone };");
} catch (e) { ok(false, "polCell 을 꺼낼 수 없음", e.message); }
if (C) {
  const empty = C.cell("", "힌트");
  ok(/아직 채워지지 않았습니다/.test(empty), "빈 칸은 「아직 채워지지 않았습니다」 라고 적는다");
  ok(/준법감시인/.test(empty), "누가 채워야 하는지 적는다");
  ok(empty.indexOf("힌트") >= 0, "무엇을 적어야 하는지도 알려 준다");
  /* 법률 문장처럼 보이는 말이 빈 칸에 섞여 있지 않은가 */
  ["동의", "수집·이용", "제공합니다", "보관합니다", "파기합니다", "준수"].forEach((w) =>
    ok(empty.indexOf(w) < 0, "빈 칸에 「" + w + "」 같은 말을 넣지 않는다"));
  /* 채운 글은 그대로 나오되 날글은 글자 그대로 (끼워넣기 막기) */
  const filled = C.cell("저희는 상담 연락에만 씁니다.", "");
  ok(filled.indexOf("저희는 상담 연락에만 씁니다.") >= 0, "채운 글은 그대로 적힌다");
  ok(/아직/.test(filled) === false, "채운 칸에 「아직」 이라 적지 않는다");
  const evil = C.cell('<img src=x onerror="alert(1)">', "");
  ok(evil.indexOf("<img") < 0, "날글이 태그로 살아나지 않는다", "끼워넣기 막힘");
  ok(evil.indexOf("&lt;img") >= 0, "글자 그대로 찍힌다");
}

/* ── ② 외운 숫자를 안 적는다 ─────────────────────────────────────── */
head("② 조문 번호 · 과태료 · 항목 수를 안 적나");
const BODY = PAGE.replace(/<!--[\s\S]*?-->/g, "").replace(/<style[\s\S]*?<\/style>/gi, "")
  .replace(/\/\*[\s\S]*?\*\//g, "");
ok(!/제\s*\d+\s*조/.test(BODY), "조문 번호를 안 적는다", "개정되면 바뀝니다");
ok(!/과태료/.test(BODY), "과태료를 안 적는다", "금액이 확인되지 않았습니다");
ok(!/필수\s*항목\s*\d+|항목\s*\d+\s*개/.test(BODY), "「필수 항목 N개」 를 안 적는다",
   "자료마다 10 · 11+4 · 15 · 24 로 다릅니다");
ok(!/시행령\s*제/.test(BODY), "시행령 조문을 안 적는다");
/* 주석에는 적어도 됩니다 — 사람이 읽고 무엇을 봐야 하는지 알아야 하니까요.
   화면에 적는 것과 다릅니다. 그래서 BODY(주석·CSS 걷은 것)로만 잽니다. */
ok(/10 · 11\+4 · 15 · 24|작성지침/.test(PAGE), "왜 수를 안 적는지는 주석에 남겨 둔다");

/* ── ③ 「아직」 과 「해당없음」 이 다른가 ─────────────────────────── */
head("③ 「아직」 과 「해당없음」 이 다른 글로 적히나");
if (C) {
  const none = C.cell(C.NONE, "");
  ok(/해당하지\s*않습니다/.test(none), "해당없음은 「해당하지 않습니다」 로 적힌다");
  ok(!/아직/.test(none), "해당없음을 「아직」 이라 적지 않는다", "사람이 정한 것입니다");
  ok(none !== C.cell("", ""), "둘이 같은 글이 아니다", "모름과 없음은 다릅니다 (1번)");
  ok(C.isNone(C.NONE) === true && C.isNone("") === false && C.isNone("아무 글") === false,
     "해당없음을 가려내는 곳이 하나다");
}

/* ── ④ 다 채워지기 전에는 막는가 ─────────────────────────────────── */
head("④ 다 채워지기 전에는 띠가 서나");
let G = null;
try {
  G = grab(PAGE, ["NONE", "SECT", "HEAD", "POL", "polVal", "polMissing", "polReady"],
    "return { miss: polMissing, ready: polReady, SECT: SECT, HEAD: HEAD, NONE: NONE };");
} catch (e) { ok(false, "빗장 함수를 꺼낼 수 없음", e.message); }
if (G) {
  const all = {};
  G.HEAD.concat(G.SECT).forEach((x) => { all[x.k] = "채운 글"; });
  ok(G.ready(all) === true, "다 채우면 열린다");
  ok(G.ready({}) === false, "비면 막는다");
  ok(G.miss({}).length === G.HEAD.length + G.SECT.length, "빈 칸을 전부 짚는다",
     "지금 " + G.miss({}).length + " / " + (G.HEAD.length + G.SECT.length));
  /* 칸 하나만 비어도 막아야 합니다 — 승인은 한 칸이 없어도 안 납니다 */
  G.HEAD.concat(G.SECT).forEach((x) => {
    const one = Object.assign({}, all); one[x.k] = "";
    ok(G.ready(one) === false, "「" + x.t + "」 하나만 비어도 막는다");
    ok(G.miss(one).indexOf(x.t) >= 0, "「" + x.t + "」 를 이름으로 짚는다");
  });
  /* 해당없음은 <b>채운 것</b>입니다 */
  const noneAll = {};
  G.HEAD.concat(G.SECT).forEach((x) => { noneAll[x.k] = G.NONE; });
  ok(G.ready(noneAll) === true, "해당없음으로 채운 것도 채운 것이다");
  const blankAll = {};
  G.HEAD.concat(G.SECT).forEach((x) => { blankAll[x.k] = "   "; });
  ok(G.ready(blankAll) === false, "빈칸만 적은 것은 채운 것이 아니다");
  /* 띠의 글 */
  ok(/메타\s*양식에\s*넣지\s*마십시오/.test(BODY), "띠가 「메타 양식에 넣지 마십시오」 라고 적는다");
  ok(/준법감시인\s*확인\s*전/.test(BODY), "왜 막는지 적는다");
  ok(/noindex/.test(PAGE), "다 되기 전에 검색에 잡히지 않게 해 둔다");
}

/* ── ⑤ 어느 경우에나 적는 칸이 안 빠졌나 ─────────────────────────── */
head("⑤ 어느 경우에나 적는 칸이 하나도 안 빠졌나");
if (G) {
  const always = G.SECT.filter((s) => s.w === "always").map((s) => s.t).join(" / ");
  [["처리 목적", "목적"], ["개인정보 항목", "항목"], ["보유 기간", "기간"],
   ["파기", "파기"], ["권리", "권리·행사 방법"], ["보호책임자", "보호책임자"],
   ["안전성", "안전성 확보조치"]].forEach(([needle, lab]) =>
    ok(always.indexOf(needle) >= 0, "「" + lab + "」 칸이 있다", "빠지면 승인이 안 납니다"));
  ok(G.SECT.filter((s) => s.w === "always").length >= 7, "어느 경우에나 적는 칸이 일곱 이상이다",
     "지금 " + G.SECT.filter((s) => s.w === "always").length);
  ok(G.SECT.filter((s) => s.w === "if").length >= 1, "해당하는 경우 칸도 있다");
  ok(new Set(G.SECT.map((s) => s.k)).size === G.SECT.length, "칸 이름이 겹치지 않는다");
  ok(G.SECT.every((s) => s.t && s.h), "칸마다 이름과 무엇을 적을지가 있다");
  /* 그려지는 칸 수 = 대장의 칸 수 — 두 곳에서 각자 세지 않습니다 (5번) */
  ok(/for \(i = 0; i < SECT\.length; i\+\+\)/.test(PAGE), "칸은 대장을 돌며 그린다",
     "손으로 적으면 하나 빠뜨려도 아무도 모릅니다");
}

/* ── ⑥ 신청 한 장에서 오는 길 ────────────────────────────────────── */
head("⑥ 신청 한 장에서 이 주소로 가는 길이 있나");
ok(/href="privacy\.html"/.test(APPLY), "신청 한 장이 방침으로 가는 길을 건다");
ok(/개인정보\s*처리방침<\/a>/.test(APPLY), "그 길에 무엇인지 적혀 있다");
ok(/rel="noopener"/.test(APPLY), "새 창으로 열 때 뒤를 안 내준다");

/* ── ⑦ 서버 · 바깥 · 흰색 고정 ───────────────────────────────────── */
head("⑦ 서버를 안 부르나 · 바깥 스크립트가 없나 · 흰색 고정인가");
ok((PAGE.match(/fetch\s*\(/g) || []).length === 0, "서버를 한 번도 안 부른다");
ok(!/XMLHttpRequest|navigator\.sendBeacon/.test(PAGE), "다른 길로도 안 부른다");
ok((PAGE.match(/<script[^>]+src=/g) || []).length === 0, "바깥 스크립트가 없다");
ok(/<html data-theme="light"/.test(PAGE), "흰색을 못 박았다");
ok(/color-scheme/.test(PAGE), "「나는 밝다」 고 밝혔다");
ok(!/localStorage|sessionStorage/.test(PAGE), "이 브라우저에 아무것도 안 담는다");
ok(/@media print/.test(PAGE), "뽑아서 보여 드릴 수 있다");
ok(!/eyJ[A-Za-z0-9_-]{20,}/.test(PAGE), "열쇠가 샌 자리가 없다");


/* ── ⑧ 눈에 보이는 결과로 잰다 — 브라우저로 띄워서 (8번) ─────────────
 * 앞의 ①~⑦ 은 글과 함수를 봅니다. 그것만으로는 <b>그려지는 자리</b>를
 * 못 잡습니다 — 되돌려 보니 ⓐ 띠를 그리는 줄을 if(false) 로 바꾸고
 * ⓑ 칸을 도는 횟수를 3 으로 줄여도 자가 조용했습니다. 안 울리는 알람은
 * 알람이 아닙니다. 그래서 실제로 띄워서 <b>섰나 · 몇 개 섰나 · 무엇이
 * 적혔나</b> 를 봅니다.
 * ──────────────────────────────────────────────────────────────── */
(async () => {
  let chromium;
  try { chromium = require("playwright").chromium; }
  catch (e) { ok(false, "브라우저를 못 띄움", e.message); return done(); }

  const FILL = {};
  if (G) G.HEAD.concat(G.SECT).forEach((x) => { FILL[x.k] = "채운 글 " + x.k; });

  const b = await chromium.launch();
  async function open(pol) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
    const pg = await ctx.newPage();
    let html = PAGE;
    if (pol) html = html.replace(/var POL = \{[\s\S]*?\n\};/,
      "var POL = " + JSON.stringify(pol) + ";");
    /* 바깥을 한 번도 안 부릅니다 — 사장님 진짜 서버를 읽지 않게.
       집의 꼴(`**://**`) 그대로 두어야 check-netblock 이 알아봅니다 (5번). */
    await pg.route('**://**', (r) => r.request().url().indexOf('http://x/') === 0
      ? r.fulfill({ contentType: 'text/html; charset=utf-8', body: html })
      : r.abort());
    await pg.goto("http://x/privacy.html");
    return { ctx, pg };
  }

  head("⑧ 브라우저로 띄워서 — 띠가 서나 · 칸이 다 서나");
  let o = await open(null);                       /* 빈 채로 */
  ok(await o.pg.locator("#gate.on").isVisible(), "빈 채로 열면 띠가 <b>실제로</b> 선다");
  const barTxt = await o.pg.locator("#gate").innerText();
  ok(/메타\s*양식에\s*넣지\s*마십시오/.test(barTxt), "띠에 그 말이 적혀 있다");
  const liN = await o.pg.locator("#gateList li").count();
  ok(G && liN === G.HEAD.length + G.SECT.length, "빈 칸을 모두 줄로 세운다",
     "지금 " + liN + " / " + (G ? G.HEAD.length + G.SECT.length : "?"));
  const secN = await o.pg.locator("#secs section").count();
  ok(G && secN === G.SECT.length, "칸이 대장 수만큼 <b>실제로</b> 선다",
     "지금 " + secN + " / " + (G ? G.SECT.length : "?"));
  const todoN = await o.pg.locator("#secs section .todo").count();
  ok(todoN === secN, "빈 칸은 전부 「아직」 으로 선다", "지금 " + todoN + " / " + secN);
  const allTxt = await o.pg.locator("#secs").innerText();
  ok(!/제\s*\d+\s*조|과태료/.test(allTxt), "그려진 글에도 조문·과태료가 없다");
  await o.ctx.close();

  o = await open(FILL);                           /* 다 채운 채로 */
  ok(!(await o.pg.locator("#gate.on").isVisible()), "다 채우면 띠가 사라진다");
  ok((await o.pg.locator("#secs section .todo").count()) === 0, "「아직」 이 하나도 안 남는다");
  ok((await o.pg.locator("#secs section").count()) === (G ? G.SECT.length : -1),
     "채워도 칸 수는 그대로다");
  ok((await o.pg.locator("#secs").innerText()).indexOf("채운 글 safety") >= 0,
     "채운 글이 그 칸에 그대로 선다");
  await o.ctx.close();

  if (G) {                                        /* 해당없음 섞은 채로 */
    const mix = Object.assign({}, FILL);
    mix.third = G.NONE; mix.trust = G.NONE;
    o = await open(mix);
    ok(!(await o.pg.locator("#gate.on").isVisible()), "해당없음으로 채워도 띠가 사라진다");
    const t = await o.pg.locator('#secs section[data-k="third"]').innerText();
    ok(/해당하지\s*않습니다/.test(t), "해당없음 칸은 「해당하지 않습니다」 로 선다");
    ok(!/아직/.test(t), "그 칸에 「아직」 이라 적지 않는다");
    await o.ctx.close();
  }

  await b.close();
  done();
})();

function done() {
  console.log("\n" + (bad ? "✗ " + bad + " / " + n + " 빨간불" : "✓ " + n + "가지 모두 초록"));
  process.exit(bad ? 1 : 0);
}
