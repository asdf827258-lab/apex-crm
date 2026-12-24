#!/usr/bin/env node
/*
 * check-leadxl — 메타에서 받은 엑셀로 리드 넣는 길을 지킵니다. 판 X1161
 *
 * ★ 「무엇을 지키는가」 를 잽니다 (8번) — 판단하는 함수를 꺼내서 <b>돌려</b> 보고,
 *   마지막에는 브라우저로 띄워 <b>실제로 읽히고 보내지는지</b> 봅니다.
 *
 * 지키는 것
 *   ① <b>아무나 못 넣는다</b> — 로그인 · 역할을 서버가 다시 본다
 *   ② <b>칸을 짐작한 채로 안 넣는다</b> — 연락처·성함 칸을 모르면 단추가 안 선다
 *   ③ <b>같은 파일을 두 번 넣어도 줄이 안 는다</b> (5-1번)
 *   ④ <b>이미 넘어간 줄을 안 덮는다</b> — 지워 둔 실명이 되살아나지 않게 (3번)
 *   ⑤ <b>주민번호는 어느 칸에서도 지운다</b> (3번)
 *   ⑥ <b>소재 번호 뽑는 규칙이 ad-lead 와 같다</b> (5번)
 *   ⑦ <b>엑셀 읽는 자를 두 벌 두지 않는다</b> — app/xl-mini.js 한 벌 (5번)
 *   ⑧ <b>무엇을 왜 안 넣었는지 말한다</b> — 수만 적지 않는다 (5-1번)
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

const FN = R("netlify/functions/lead-import.js");
const SCR = R("광고성과.html");
const LEAD = R("netlify/functions/ad-lead.js");

function grab(src, names, tail) {
  const parts = names.map((nm) => {
    const m = new RegExp("(?:^|\\n)(?:var |const |function )" + nm + "\\b").exec(src);
    if (!m) throw new Error("못 찾음: " + nm);
    let i, open, close;
    if (/function/.test(m[0])) { i = src.indexOf("{", m.index + m[0].length); open = "{"; close = "}"; }
    else {
      const eq = src.indexOf("=", m.index);
      const b = src.indexOf("{", eq), k = src.indexOf("[", eq);
      i = (k > -1 && (b < 0 || k < b)) ? k : b;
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
  return new Function("crypto", parts.join("\n") + "\n" + tail)(require("crypto"));
}

/* ── ① 아무나 못 넣는다 ─────────────────────────────────────────── */
head("① 아무나 못 넣나");
ok(/auth\/v1\/user/.test(FN), "로그인 토큰을 서버가 확인한다");
ok(/statusCode:\s*401|j\(401/.test(FN), "토큰이 없으면 401");
ok(/rest\/v1\/profiles\?select=role/.test(FN), "그 사람의 역할을 서버가 다시 읽는다");
ok(/j\(403/.test(FN), "역할이 아니면 403");
let CAN = null;
try { CAN = grab(FN, ["CAN_PUT"], "return CAN_PUT;"); }
catch (e) { ok(false, "CAN_PUT 을 꺼낼 수 없음", e.message); }
if (CAN) {
  ["admin", "master", "branch_manager"].forEach((r) =>
    ok(CAN.indexOf(r) >= 0, "「" + r + "」 는 넣을 수 있다"));
  ["member", "fp", "", "owner"].forEach((r) =>
    ok(CAN.indexOf(r) < 0, "「" + (r || "빈 역할") + "」 는 못 넣는다"));
  /* ad_leads 를 <b>읽는</b> 명단과 같아야 합니다 — 못 보는 사람이 넣으면 안 됩니다 */
  const sql = R("migration_89_ad_lead.sql");
  CAN.forEach((r) => ok(sql.indexOf("'" + r + "'") >= 0,
    "「" + r + "」 는 ad_leads 를 읽는 명단에도 있다", "보지도 못하는 사람이 넣으면 안 됩니다"));
}
ok(/process\.env\.SUPABASE_SERVICE_ROLE_KEY/.test(FN), "열쇠는 환경변수에서만 읽는다");
ok(!/eyJ[A-Za-z0-9_-]{20,}/.test(FN), "열쇠가 박혀 있지 않다");
ok(/httpMethod !== "POST"/.test(FN), "POST 아니면 안 받는다");
ok(/MAX_BODY/.test(FN) && /MAX_ROWS/.test(FN), "한 번에 받는 양과 줄 수를 막는다");

/* ── ② 칸을 짐작한 채로 안 넣는다 ───────────────────────────────── */
head("② 칸을 짐작한 채로 안 넣나");
let M = null;
try {
  M = grab(SCR, ["HOX_MAP", "hoxNorm", "hoxWhich", "hoxGuess", "hoxReady"],
    "return { which: hoxWhich, guess: hoxGuess, ready: hoxReady, MAP: HOX_MAP };");
} catch (e) { ok(false, "칸 찾는 함수를 꺼낼 수 없음", e.message); }
if (M) {
  ok(M.which("phone_number") === "phone", "메타 영문 머리글을 알아본다");
  ok(M.which("연락처") === "phone", "한글 머리글도 알아본다");
  ok(M.which("휴 대 폰") === "phone", "빈칸이 섞여도 알아본다");
  ok(M.which("full_name") === "name", "이름 칸을 알아본다");
  ok(M.which("무슨무슨") === "", "모르는 머리글은 <b>모른다</b>고 한다", "지어서 집지 않습니다 (1번)");
  ok(M.which("") === "", "빈 머리글도 모른다고 한다");
  const g = M.guess(["id", "created_time", "full_name", "phone_number", "city", "기타"]);
  ok(g.phone === 3 && g.name === 2 && g.region === 4, "머리글 줄에서 자리를 바로 찾는다");
  ok(g["기타"] === undefined, "모르는 머리글은 칸으로 안 잡는다");
  const g2 = M.guess(["연락처", "phone_number"]);
  ok(g2.phone === 0, "같은 칸이 둘이면 앞의 것만 쓴다", "뒤엣것이 덮으면 조용히 바뀝니다");
  ok(M.ready({ name: 0, phone: 1 }) === true, "성함·연락처를 알면 넣을 수 있다");
  ok(M.ready({ name: 0 }) === false, "연락처를 모르면 안 넣는다");
  ok(M.ready({ phone: 1 }) === false, "성함을 모르면 안 넣는다");
  ok(M.ready({}) === false, "아무것도 모르면 안 넣는다");
  ok(M.ready(null) === false, "빈 것으로도 안 넣는다");
}
/* 사람이 고칠 수 있어야 합니다 — 짐작을 그대로 쓰지 않게 */
ok(/HOX_ASK/.test(SCR) && /hoxP/.test(SCR), "성함·연락처·지역을 사람이 고를 수 있다");
ok(/칸이 맞는지 보십시오/.test(SCR), "칸을 보라고 말한다");

/* ── ③ 두 번 넣어도 안 는다 ─────────────────────────────────────── */
head("③ 같은 파일을 두 번 넣어도 줄이 안 느나");
let K = null;
try { K = grab(FN, ["slug", "digits", "s", "importKey"], "return importKey;"); }
catch (e) { ok(false, "importKey 를 꺼낼 수 없음", e.message); }
if (K) {
  const r = { id: "l_1001", phone: "010-1234-5678", at: "2026-12-20" };
  /* ★ 두 번 부르는 <b>사이</b>를 벌립니다. 앞에만 두었다가 둘 다 같은
     밀리초에 떨어져, 시계를 섞어 놓아도 통과하던 헛초록이었습니다 (8번). */
  const k1 = K("소금", r, "2026-12-24");
  const t0 = Date.now(); while (Date.now() - t0 < 4) { /* 밀리초를 넘깁니다 */ }
  const k2 = K("소금", r, "2026-12-25");
  ok(k1 === k2, "파일의 id 가 있으면 <b>언제 넣어도</b> 같은 열쇠",
     "시계가 섞이면 같은 리드가 두 줄이 됩니다: " + k1 + " vs " + k2);
  ok(K("소금", r, "x").indexOf("l_1001") > 0, "그 id 를 그대로 쓴다");
  const noId = { phone: "010-1234-5678", at: "2026-12-20" };
  ok(K("소금", noId, "2026-12-24") === K("소금", noId, "2026-12-25"),
     "id 가 없어도 접수일이 같으면 같은 열쇠");
  ok(K("소금", noId, "x") !== K("소금", { phone: "010-9999-8888", at: "2026-12-20" }, "x"),
     "번호가 다르면 다른 열쇠");
  ok(K("소금", noId, "x").indexOf("01012345678") < 0, "열쇠에 번호 원본이 안 들어간다");
  ok(K("소금", noId, "x").indexOf("csv:") === 0, "엑셀로 들어온 줄임을 알 수 있다");
}

/* ── ④ 넘어간 줄을 안 덮는다 ────────────────────────────────────── */
head("④ 이미 넘어간 줄을 안 덮나");
let W = null;
try { W = grab(FN, ["importWhere"], "return importWhere;"); }
catch (e) { ok(false, "importWhere 를 꺼낼 수 없음", e.message); }
if (W) {
  ok(W(null).mode === "insert", "처음이면 새 줄");
  ok(W({ id: 7, stage: "new" }).mode === "patch", "아직 안 넘어간 줄이면 고친다");
  ok(W({ id: 7, stage: "new" }).id === 7, "그 줄을 짚는다");
  ["배정", "버림", ""].forEach((st) => {
    const r = W({ id: 7, stage: st });
    ok(r.mode === "skip", "단계가 「" + (st || "빈칸") + "」 인 줄은 건너뛴다");
    ok(!!r.why, "왜 건너뛰었는지 말한다");
  });
  ok(W({ id: 7, stage: "배정" }).mode !== "patch", "덮지 않는다", "지워 둔 실명이 되살아납니다");
}
const rowBlk = /const row = \{([\s\S]*?)\n    \};/.exec(FN);
ok(!!rowBlk, "넣는 꾸러미를 찾았다");
if (rowBlk) {
  const used = (rowBlk[1].match(/^\s{6}([a-z_]+):/gm) || []).map((x) => x.trim().replace(":", ""));
  ok(used.indexOf("stage") < 0, "stage 는 안 보낸다", "직원이 옮겨 둔 단계를 되돌리지 않게");
  ok(used.indexOf("alias") < 0 && used.indexOf("dbs_id") < 0, "직원이 쓰는 칸은 안 건드린다");
  const cols = new Set();
  [R("migration_89_ad_lead.sql"), R("migration_93_ad_lead_web.sql")].forEach((sql) => {
    const t = /create table if not exists public\.ad_leads\s*\(([\s\S]*?)\n\);/.exec(sql);
    if (t) t[1].split("\n").forEach((ln) => {
      const m = /^\s*([a-z_]+)\s+(text|bigserial|jsonb|timestamptz|bigint|boolean)/.exec(ln);
      if (m) cols.add(m[1]);
    });
    (sql.match(/add column if not exists\s+([a-z_]+)/g) || []).forEach((g) =>
      cols.add(g.replace(/.*exists\s+/, "")));
  });
  used.forEach((k) => ok(cols.has(k), "「" + k + "」 는 표에 있는 칸이다"));
}

/* ── ⑤ 주민번호를 지운다 ────────────────────────────────────────── */
head("⑤ 주민번호를 어느 칸에서도 지우나");
let D = null;
try { D = grab(FN, ["dropRrn"], "return dropRrn;"); }
catch (e) { ok(false, "dropRrn 을 꺼낼 수 없음", e.message); }
if (D) {
  ["900101-1234567", "900101 1234567", "9001011234567"].forEach((x) =>
    ok(D("앞 " + x + " 뒤").indexOf(x) < 0, "「" + x + "」 를 지운다"));
  ok(D("850312-2345678") === "⛔", "통째로 지운다");
  /* 헛것을 막지 않습니다 — 진짜 다른 숫자는 그대로 (8번) */
  ok(D("010-1234-5678") === "010-1234-5678", "전화번호는 안 건드린다");
  ok(D("2026-12-20") === "2026-12-20", "날짜는 안 건드린다");
  ok(D("계약 1234567 건") === "계약 1234567 건", "일곱 자리 숫자만으로는 안 지운다");
  ok(D("900101-5234567") === "900101-5234567", "뒤 첫 자리가 1~4 가 아니면 안 지운다");
}
ok(/dropRrn\(/.test(FN), "넣기 전에 그 자를 지난다");
ok(!/\brrn\b|jumin/i.test(SCR.replace(/주민등록번호/g, "")), "화면에 주민번호 칸이 없다");

/* ── ⑥ 소재 번호 규칙이 한 벌인가 ───────────────────────────────── */
head("⑥ 소재 번호 뽑는 규칙이 ad-lead 와 같나");
let c1 = null, c2 = null;
try { c1 = grab(FN, ["codeOf"], "return codeOf;"); } catch (e) { ok(false, "이쪽 codeOf 를 못 꺼냄", e.message); }
try { c2 = grab(LEAD, ["codeOf"], "return codeOf;"); } catch (e) { ok(false, "ad-lead 의 codeOf 를 못 꺼냄", e.message); }
if (c1 && c2) {
  ["소재 1731", "APEX 간병 1840 여성", "이름없음", "12345", "", "a 0007 b"].forEach((x) =>
    ok(c1(x) === c2(x), "「" + (x || "빈 글") + "」 에 두 곳이 같은 답을 한다",
       c1(x) + " vs " + c2(x)));
}

/* ── ⑦ 엑셀 읽는 자가 한 벌인가 ─────────────────────────────────── */
head("⑦ 엑셀 읽는 자를 두 벌 두지 않나");
ok(/src="app\/xl-mini\.js"/.test(SCR), "집에 있는 한 벌(app/xl-mini.js)을 가져다 쓴다");
ok(/bnbReadFile\(/.test(SCR), "그 자를 불러 읽는다");
ok(!/DecompressionStream|sharedStrings/.test(SCR), "여기서 또 엑셀을 풀지 않는다",
   "두 벌이면 윈도우 엑셀 EUC-KR 을 두 곳에서 각자 다룹니다 (5번)");
ok(/euc-kr/i.test(R("app/xl-mini.js")), "그 한 벌이 윈도우 엑셀 CSV 를 다룬다");

/* ── ⑧ 무엇을 왜 안 넣었는지 말하나 ─────────────────────────────── */
head("⑧ 무엇을 왜 안 넣었는지 말하나");
ok(/out\.why\.push/.test(FN), "안 넣은 줄마다 까닭을 담는다");
ok(/줄 — /.test(FN), "몇 번째 줄인지 적는다");
ok(/put|fix|skip|bad/.test(FN), "새로 넣음·고침·건너뜀·못 넣음을 따로 센다");
ok(/겹쳐서 건너뜀/.test(SCR), "화면이 건너뛴 수를 적는다");
ok(/tot\.why/.test(SCR), "화면이 까닭도 적는다", "수만 적으면 빠뜨린 줄 압니다 (5-1번)");
let RC = null;
try { RC = grab(FN, ["s", "digits", "rowCheck"], "return rowCheck;"); }
catch (e) { ok(false, "rowCheck 를 꺼낼 수 없음", e.message); }
if (RC) {
  ok(RC({ name: "홍길동", phone: "010-1234-5678" }) === "", "맞는 줄은 통과");
  ok(RC({ name: "", phone: "010-1234-5678" }) !== "", "성함이 없으면 막는다");
  ok(RC({ name: "   ", phone: "010-1234-5678" }) !== "", "빈칸뿐인 성함도 막는다");
  ok(RC({ name: "홍길동", phone: "010" }) !== "", "짧은 번호를 막는다");
  ok(RC({ name: "홍길동", phone: "010123456789" }) !== "", "긴 번호를 막는다");
  ok(RC({ name: "홍길동", phone: "없음" }) !== "", "번호가 아니면 막는다");
  ok(RC({}) !== "", "빈 줄을 막는다");
}


/* ── ⑩ 문지기를 실제로 돌려 본다 (8번) ──────────────────────────────
 * ① 은 글을 봅니다. 그것만으로는 못 잡습니다 — 되돌려 보니 로그인 확인
 * 줄을 빼도, 역할 확인을 if(false) 로 바꿔도 자가 조용했습니다. 그래서
 * 가짜 서버를 붙여 <b>함수를 그대로 불러</b> 누가 넣을 수 있나를 봅니다.
 * ──────────────────────────────────────────────────────────────── */
async function gateRun() {
  const real = global.fetch;
  let putRows = [], role = "admin";
  global.fetch = async (url, opt) => {
    opt = opt || {};
    if (String(url).includes("/auth/v1/user")) {
      const tk = String((opt.headers || {}).Authorization || "").replace("Bearer ", "");
      return tk === "good" ? { ok: true, json: async () => ({ id: "u-1" }) }
                           : { ok: false, json: async () => ({}) };
    }
    if (String(url).includes("/rest/v1/profiles")) return { ok: true, json: async () => [{ role }] };
    if (String(url).includes("select=id,stage&lead_id=eq.")) return { ok: true, json: async () => [] };
    if (opt.method === "POST") { putRows.push(JSON.parse(opt.body)); return { ok: true, text: async () => "" }; }
    return { ok: false, text: async () => "no" };
  };
  process.env.SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "test-only-not-real";
  delete require.cache[require.resolve(path.join(ROOT, "netlify/functions/lead-import.js"))];
  const h = require(path.join(ROOT, "netlify/functions/lead-import.js")).handler;
  const ROW = { id: "l_1", name: "홍길동", phone: "010-1234-5678" };
  const call = (tk) => h({ httpMethod: "POST",
    headers: tk ? { authorization: "Bearer " + tk } : {}, body: JSON.stringify({ rows: [ROW] }) });

  head("⑩ 문지기를 실제로 돌려서 — 누가 넣을 수 있나");
  let r = await call(null);
  ok(r.statusCode === 401, "토큰 없이 부르면 <b>막힌다</b>", "지금 " + r.statusCode);
  ok(putRows.length === 0, "그때 한 줄도 안 들어간다");
  r = await call("bad");
  ok(r.statusCode === 401, "틀린 토큰이면 막힌다", "지금 " + r.statusCode);
  ok(putRows.length === 0, "그때도 한 줄도 안 들어간다");
  for (const badRole of ["member", "fp", ""]) {
    role = badRole;
    r = await call("good");
    ok(r.statusCode === 403, "역할이 「" + (badRole || "빈 것") + "」 이면 막힌다", "지금 " + r.statusCode);
    ok(putRows.length === 0, "그때도 한 줄도 안 들어간다");
  }
  role = "admin";
  r = await call("good");
  ok(r.statusCode === 200, "배정 맡는 분이면 들어간다", "지금 " + r.statusCode);
  ok(putRows.length === 1, "한 줄이 들어갔다", "지금 " + putRows.length);
  ok(putRows[0] && putRows[0].full_name === "홍길동", "그 줄에 성함이 들어갔다");
  ok(!JSON.stringify(r).includes("test-only-not-real"), "답에 열쇠가 안 샌다");
  global.fetch = real;
}

/* ── ⑨ 눈에 보이는 결과로 잰다 — 브라우저로 띄워서 (8번) ─────────────
 * ①~⑧ 은 글과 함수를 봅니다. 그것만으로는 <b>이어 붙인 자리</b>를 못 잡습니다 —
 * 파일 고르기를 안 걸어 두거나, 단추에 손을 안 달아도 조용합니다.
 * 그래서 진짜 메타 꼴 CSV 를 넣어 보고 <b>읽혔나 · 칸을 바로 집었나 ·
 * 서버로 무엇이 갔나</b> 를 봅니다.
 * ──────────────────────────────────────────────────────────────── */
const os = require("os");
(async () => {
  let chromium;
  try { chromium = require("playwright").chromium; }
  catch (e) { ok(false, "브라우저를 못 띄움", e.message); return fin(); }

  /* 메타 대시보드가 내려주는 꼴 그대로 — 견본 이름은 홍길동 식구 (3번) */
  const CSV = [
    "id,created_time,ad_id,ad_name,adset_name,campaign_name,form_id,form_name,platform,full_name,phone_number,city,상담 희망 시기",
    "l_1001,2026-12-20T09:12:00+0900,a1,소재 1731,간병인보험,DB수집 12월,f_77,보험 상담 신청,ig,홍길동,010-1234-5678,수원 영통구,이번 주 안에",
    "l_1002,2026-12-20T10:03:00+0900,a1,소재 1731,간병인보험,DB수집 12월,f_77,보험 상담 신청,ig,홍길순,010-2222-3333,성남 분당구,이번 달 안에"
  ].join("\n");
  const tmp = path.join(os.tmpdir(), "apex-leadxl-" + process.pid + ".csv");
  fs.writeFileSync(tmp, "\ufeff" + CSV, "utf8");

  await gateRun();

  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1100, height: 900 } });
  const pg = await ctx.newPage();
  const errs = []; pg.on("pageerror", (e) => errs.push(String(e).slice(0, 120)));
  let sent = null;

  /* 바깥을 한 번도 안 부릅니다 — 사장님 진짜 서버를 읽지 않게.
     집의 꼴(`**://**`) 그대로 두어야 check-netblock 이 알아봅니다 (5번). */
  await pg.route('**://**', (r) => {
    const u = r.request().url();
    if (u.indexOf("lead-import") >= 0) {
      sent = JSON.parse(r.request().postData() || "{}");
      return r.fulfill({ status: 200, contentType: "application/json",
        body: JSON.stringify({ ok: true, put: (sent.rows || []).length, fix: 0, skip: 0, bad: 0, why: [] }) });
    }
    if (u.indexOf("http://x/") === 0) {
      const rel = decodeURIComponent(u.replace("http://x/", "").split("?")[0]) || "광고성과.html";
      const f = path.join(ROOT, rel);
      if (fs.existsSync(f))
        return r.fulfill({ contentType: /\.js$/.test(f) ? "text/javascript" : "text/html; charset=utf-8",
                           body: fs.readFileSync(f) });
      return r.fulfill({ status: 404, body: "" });
    }
    return r.abort();
  });
  await pg.addInitScript(() => {
    const none = { data: [], error: null };
    const chain = () => new Proxy({}, { get: (t, k) => (k === "then")
      ? undefined : () => (k === "limit" || k === "order") ? Promise.resolve(none) : chain() });
    window.supabase = { createClient: () => ({
      auth: { getSession: async () => ({ data: { session: { access_token: "tok" } } }) },
      from: () => ({ select: chain, insert: () => ({ select: async () => none }) })
    }) };
  });
  await pg.goto("http://x/광고성과.html");
  await pg.waitForTimeout(900);

  head("⑨ 브라우저로 띄워서 — 실제로 읽히고 보내지나");
  ok(await pg.locator("#hoXl").isVisible(), "엑셀 넣는 칸이 <b>실제로</b> 선다");
  ok(await pg.locator("#hoXlF").count() === 1, "파일 고르는 자리가 있다");

  await pg.setInputFiles("#hoXlF", tmp);
  let saw = true;
  try { await pg.waitForSelector("#hoxGo", { timeout: 8000 }); }
  catch (e) { saw = false; }
  ok(saw, "파일을 고르면 <b>읽어서</b> 넣기 단추를 세운다", "이어 붙인 자리가 끊기면 아무 일도 안 납니다");

  if (saw) {
    const picked = {};
    for (const k of ["name", "phone", "region"])
      picked[k] = (await pg.locator("#hoxP" + k + " option:checked").innerText()).trim();
    ok(picked.name === "full_name", "성함 칸을 바로 집는다", "지금 " + picked.name);
    ok(picked.phone === "phone_number", "연락처 칸을 바로 집는다", "지금 " + picked.phone);
    ok(picked.region === "city", "지역 칸을 바로 집는다", "지금 " + picked.region);

    const first = (await pg.locator("#hoXlOut table tr").nth(1).innerText()).replace(/\s+/g, " ");
    ok(first.indexOf("홍길동") >= 0, "미리보기에 성함이 그대로 선다");
    ok(first.indexOf("010-1234-5678") >= 0, "미리보기에 연락처가 그대로 선다");
    ok(first.indexOf("이번 주 안에") >= 0, "모르는 머리글의 답도 같이 보여 준다");

    await pg.locator("#hoxGo").click();
    await pg.waitForTimeout(1200);
    ok(!!sent, "누르면 서버로 <b>실제로</b> 간다");
    if (sent) {
      const r0 = (sent.rows || [])[0] || {};
      ok((sent.rows || []).length === 2, "줄 둘이 다 간다", "지금 " + (sent.rows || []).length);
      ok(r0.name === "홍길동", "성함이 그 칸으로 간다");
      ok(String(r0.phone).replace(/[^0-9]/g, "") === "01012345678", "연락처가 그 칸으로 간다");
      ok(r0.id === "l_1001", "파일의 id 가 같이 간다", "두 번 넣어도 안 늘어나게");
      ok(r0.code === "소재 1731", "광고 이름이 같이 간다");
      ok(r0.answers && r0.answers["상담 희망 시기"] === "이번 주 안에",
         "모르는 머리글은 답으로 간다", "연락처 칸에 안 섞습니다 (1번)");
      ok(!r0.answers || r0.answers.phone_number === undefined,
         "이미 집은 칸을 답에 또 넣지 않는다");
    }
    const after = await pg.locator("#hoXlOut").innerText();
    ok(/새로\s*2건/.test(after), "몇 건 들어갔는지 적는다", after.replace(/\n/g, " ").slice(0, 70));
  }
  ok(errs.length === 0, "화면이 안 터진다", errs.join(" · "));

  try { fs.unlinkSync(tmp); } catch (e) {}
  await b.close();
  fin();
})();

function fin() {
  console.log("\n" + (bad ? "✗ " + bad + " / " + n + " 빨간불" : "✓ " + n + "가지 모두 초록"));
  process.exit(bad ? 1 : 0);
}
