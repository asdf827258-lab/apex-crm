#!/usr/bin/env node
/*
 * check-adapply — 광고 신청 한 장(apply.html)과 접수 함수(lead-apply.js)를 지킵니다.
 *                 판 X1119
 *
 * ★ 「무엇을 지키는가」 를 잽니다 — 「지금 어떻게 생겼는가」 가 아닙니다 (8번).
 *   그래서 태그·클래스 이름을 걸개로 삼지 않고, 판단하는 함수를 <b>꺼내서
 *   실제로 돌려</b> 봅니다. 꼴을 바꿔도 안 울고, 막는 힘이 빠지면 웁니다.
 *
 * 지키는 것
 *   ① 준법감시인 확인 전에는 <b>신청이 안 된다</b> — 주석이 아니라 코드가 막나
 *   ② 화면과 서버가 <b>같은 규칙</b>으로 막나 — 화면은 되는데 서버가 막는 일이 없게
 *   ③ 주제 세 가지가 화면·서버에서 <b>한 글자도 안 어긋나나</b> (5번)
 *   ④ 같은 번호로 두 번 눌러도 두 줄이 안 되나 · <b>넘어간 줄을 안 덮나</b> (5-1번)
 *   ⑤ 지어낸 말·결론을 안 적나 — 심사·요건·진단 아님을 빼지 않았나 (1·2번)
 *   ⑥ 주민번호를 안 받나 · 실명을 브라우저에 안 남기나 (3번)
 *   ⑦ 여는 것만으로 서버를 안 부르나 · 바깥 스크립트를 안 붙이나 (7번)
 *   ⑧ 넣는 칸이 표에 <b>있는 칸</b>뿐인가 · 동의를 적어 두나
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

const PAGE = R("apply.html");
const FN = R("netlify/functions/lead-apply.js");

/* 파일에서 함수·값을 꺼내 <b>실제로 돌립니다</b>. */
function grab(src, names, tail) {
  const parts = names.map((nm) => {
    const re = new RegExp("(?:^|\\n)(?:var |const |function )" + nm + "\\b");
    const m = re.exec(src);
    if (!m) throw new Error("못 찾음: " + nm);
    let i, open, close;
    if (/^\s*(?:\n)?function/.test(m[0]) || /function/.test(m[0])) {
      i = src.indexOf("{", m.index + m[0].length); open = "{"; close = "}";
    } else {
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
  /* eslint-disable no-new-func */
  return new Function("crypto", parts.join("\n") + "\n" + tail)(require("crypto"));
}

const FULL = { no: "26-1222-1234", until: "2027-12-21", agent: "홍길동",
               agentNo: "1234567890", org: "에이플러스에셋어드바이저(주)", keep: "상담 종료 후 1년" };

/* ── ① 준법감시 빗장 ─────────────────────────────────────────────── */
head("① 준법감시인 확인 전에는 신청이 안 되나");
let gate = null;
try {
  gate = grab(PAGE, ["REQ", "REQ_LAB", "reqMissing", "reqReady"],
    "return { miss: reqMissing, ready: reqReady, REQ: REQ, LAB: REQ_LAB };");
} catch (e) { ok(false, "빗장 함수를 꺼낼 수 없음", e.message); }

if (gate) {
  ok(gate.ready(FULL) === true, "다 채우면 열린다");
  ok(gate.ready({}) === false, "비면 막는다");
  ok(gate.miss({}).length === 6, "빈 칸 여섯을 다 짚는다", "지금 " + gate.miss({}).length);
  Object.keys(FULL).forEach((k) => {
    const one = Object.assign({}, FULL); one[k] = "";
    ok(gate.ready(one) === false, "「" + gate.LAB[k] + "」 하나만 비어도 막는다");
    ok(gate.miss(one).indexOf(gate.LAB[k]) >= 0, "「" + gate.LAB[k] + "」 를 이름으로 짚는다");
  });
  ok(gate.ready({ no: " ", until: " ", agent: " ", agentNo: " ", org: " ", keep: " " }) === false,
     "빈칸만 적은 것은 채운 것이 아니다");
  ok(Object.keys(gate.LAB).length === Object.keys(gate.REQ).length,
     "채울 칸과 이름표 수가 같다");
  /* 커밋된 파일에 남의 번호가 실려 나가지 않게 — 빈 채로 둡니다 */
  ok(Object.keys(gate.REQ).every((k) => !String(gate.REQ[k]).trim()) || gate.ready(gate.REQ),
     "REQ 는 전부 비었거나 전부 채워져 있다", "반만 채우면 화면이 「—」 를 보여 줍니다");
}

/* ── ② 화면과 서버가 같은 규칙인가 ───────────────────────────────── */
head("② 화면과 서버가 같은 규칙으로 막나");
let pv = null, sv = null;
try { pv = grab(PAGE, ["PICK", "REQ_LAB", "reqMissing", "reqReady", "applyValid"], "return applyValid;"); }
catch (e) { ok(false, "applyValid 를 꺼낼 수 없음", e.message); }
try {
  sv = grab(FN, ["PICKS", "s", "digits", "applyCheck"], "return applyCheck;");
} catch (e) { ok(false, "applyCheck 를 꺼낼 수 없음", e.message); }

const GOOD = { req: FULL, pick: "bojang", name: "홍길동", phone: "010-1234-5678", consent: true };
const CASES = [
  ["다 맞으면 통과", GOOD, true],
  ["주제를 안 고르면 막는다", Object.assign({}, GOOD, { pick: "" }), false],
  ["없는 주제는 막는다", Object.assign({}, GOOD, { pick: "없는것" }), false],
  ["성함이 없으면 막는다", Object.assign({}, GOOD, { name: "" }), false],
  ["성함이 빈칸뿐이면 막는다", Object.assign({}, GOOD, { name: "   " }), false],
  ["번호가 짧으면 막는다", Object.assign({}, GOOD, { phone: "0101234" }), false],
  ["번호가 길면 막는다", Object.assign({}, GOOD, { phone: "010123456789" }), false],
  ["번호에 글자가 섞여도 숫자만 센다", Object.assign({}, GOOD, { phone: "010-1234-5678" }), true],
  ["동의 없으면 막는다", Object.assign({}, GOOD, { consent: false }), false],
];
if (pv && sv) {
  CASES.forEach(([what, v, want]) => {
    const p = pv(v).ok === true;
    const sIn = { consent: v.consent, pick: v.pick, name: v.name, phone: v.phone };
    const sOk = sv(sIn) === "";
    ok(p === want, "화면 — " + what);
    ok(sOk === want, "서버 — " + what);
    ok(p === sOk, "둘이 같은 답을 한다 — " + what);
  });
  /* 화면에만 있는 빗장: 심의 전에는 못 보낸다 */
  ok(pv(Object.assign({}, GOOD, { req: {} })).ok === false, "심의 전에는 화면이 막는다");
  ok(pv(Object.assign({}, GOOD, { req: {} })).why.indexOf("준법") >= 0, "왜 막는지 말한다");
  ok(pv(Object.assign({}, GOOD, { pick: "" })).why.length > 0, "골라 달라고 말한다");
}

/* ── ③ 주제 셋이 두 곳에서 어긋나지 않나 ─────────────────────────── */
head("③ 주제 세 가지가 화면·서버에서 같나");
let keys = null, spk = null;
try { keys = grab(PAGE, ["PICK"], "return PICK.map(function(p){return p.key;});"); }
catch (e) { ok(false, "PICK 을 꺼낼 수 없음", e.message); }
try { spk = grab(FN, ["PICKS"], "return PICKS;"); }
catch (e) { ok(false, "PICKS 를 꺼낼 수 없음", e.message); }
if (keys && spk) {
  ok(keys.length === 3, "화면에 셋이다", "지금 " + keys.length);
  ok(keys.slice().sort().join(",") === spk.slice().sort().join(","),
     "화면의 주제와 서버가 받는 주제가 같다", keys.join(",") + " vs " + spk.join(","));
  ok(new Set(keys).size === keys.length, "주제 이름이 겹치지 않는다");
  /* 광고 장부(ad_landings.key)와 같은 글자를 씁니다 — 어느 광고로 들어왔나가 이어지도록 */
  ["bojang", "dbcompare", "selfcheck"].forEach((k) =>
    ok(keys.indexOf(k) >= 0, "실제로 돌린 광고 「" + k + "」 가 들어 있다"));
}
/* 묻는 것 — 화면이 보내는 열쇠글과 서버가 받는 열쇠글이 같아야 메모가 빈다 */
let askLabs = null;
try { askLabs = grab(PAGE, ["ASK"], "return Object.keys(ASK).map(function(k){return ASK[k].lab;});"); }
catch (e) { ok(false, "ASK 를 꺼낼 수 없음", e.message); }
if (askLabs) {
  const sendKeys = /answers:\s*\{([^}]*)\}/.exec(PAGE);
  ok(!!sendKeys, "보내는 답 꾸러미를 찾았다");
  if (sendKeys) askLabs.forEach((lab) => {
    ok(sendKeys[1].indexOf(lab) >= 0, "화면이 「" + lab + "」 를 그 이름으로 보낸다");
    ok(FN.indexOf('"' + lab + '"') >= 0, "서버가 「" + lab + "」 를 그 이름으로 받는다");
  });
}

/* ── ④ 두 번 눌러도 두 줄이 안 되나 · 넘어간 줄을 안 덮나 ────────── */
head("④ 두 번 눌러도 두 줄이 안 되나 · 넘어간 줄을 안 덮나");
let lk = null, wh = null;
try { lk = grab(FN, ["leadKey"], "return leadKey;"); } catch (e) { ok(false, "leadKey 를 꺼낼 수 없음", e.message); }
try { wh = grab(FN, ["applyWhere"], "return applyWhere;"); } catch (e) { ok(false, "applyWhere 를 꺼낼 수 없음", e.message); }
if (lk) {
  const a = lk("소금", "01012345678", "2026-12-22");
  const t0 = Date.now(); while (Date.now() - t0 < 4) { /* 밀리초를 넘깁니다 */ }
  ok(a === lk("소금", "01012345678", "2026-12-22"),
     "같은 번호·같은 날은 <b>언제 물어도</b> 같은 열쇠", "시계가 섞이면 두 줄이 됩니다");
  ok(a !== lk("소금", "01012345679", "2026-12-22"), "번호가 다르면 다른 열쇠");
  ok(a !== lk("소금", "01012345678", "2026-12-23"), "날이 다르면 다른 열쇠");
  ok(a.indexOf("01012345678") < 0, "열쇠에 번호 원본이 안 들어간다");
  ok(a.indexOf("web:") === 0, "우리 한 장에서 온 줄임을 알 수 있다");
}
if (wh) {
  const K = "web:abc:2026-12-22";
  ok(wh(null, K, 111).mode === "insert", "처음이면 새 줄");
  ok(wh(null, K, 111).lead_id === K, "처음이면 열쇠 그대로");
  ok(wh({ id: 7, stage: "new" }, K, 111).mode === "patch", "아직 안 넘어간 줄이면 그 줄을 고친다");
  ok(wh({ id: 7, stage: "new" }, K, 111).id === 7, "그 줄을 짚는다");
  ["배정", "버림", ""].forEach((st) => {
    const r = wh({ id: 7, stage: st }, K, 111);
    ok(r.mode === "insert", "단계가 「" + (st || "빈칸") + "」 인 줄은 덮지 않는다");
    ok(r.lead_id !== K, "그때는 새 열쇠를 쓴다");
    ok(r.id === null, "옛 줄을 짚지 않는다");
  });
  ok(wh({ id: 7, stage: "배정" }, K, 111).lead_id !== wh({ id: 7, stage: "배정" }, K, 222).lead_id,
     "두 번째·세 번째 신청도 서로 다른 줄이 된다");
}

/* ── ⑤ 지어낸 말·결론이 없나 ─────────────────────────────────────── */
head("⑤ 지어낸 말·결론이 없나");
const BODY = PAGE.replace(/<!--[\s\S]*?-->/g, "").replace(/<style[\s\S]*?<\/style>/gi, "")
  .replace(/\/\*[\s\S]*?\*\//g, "");
[["무조건", "무조건"], ["100%", "100%"], ["원금보장", "원금보장"], ["최저가", "최저가"],
 ["비과세 상품입니다", "세금 결론"], ["절약", "절약"], ["공짜", "공짜"], ["보험금 걱정", "보험금 걱정"]]
  .forEach(([w, lab]) => ok(BODY.indexOf(w) < 0, "「" + lab + "」 를 안 쓴다"));
ok(/심사\s*결과에\s*따릅니다/.test(BODY), "「심사 결과에 따릅니다」 를 적는다");
ok(/요건\s*충족\s*시/.test(BODY), "세금은 「요건 충족 시」 를 뺀 채 말하지 않는다");
ok(/진단이\s*아닙니다|진단이나\s*확정된\s*결과가\s*아닙니다/.test(BODY), "진단이 아니라고 적는다");
ok(/가입을\s*권유하지\s*않습니다/.test(BODY), "상품 가입 권유가 아니라고 적는다");
ok(/약관과\s*상품설명서/.test(BODY), "약관·상품설명서를 확인하라고 적는다");
/* 세금 줄에 외운 숫자(한도·나이·개월)를 적지 않는다 (2번) */
const FLAT = BODY.replace(/<[^>]*>/g, "");
const taxLine = (/[^.。]*요건\s*충족\s*시[^.。]*/.exec(FLAT) || [""])[0];
ok(taxLine.length > 10, "세금 줄을 찾았다", "지금 「" + taxLine + "」");
ok(!/[0-9]/.test(taxLine), "세금 줄에 숫자를 안 적는다", "「" + taxLine.trim().slice(0, 70) + "」");
/* 견본 이름은 check-fakename 이 저장소 전체에서 봅니다 — 여기서 또 세지 않습니다 (5번).
   ★ 그 자는 scripts/ 도 봅니다. 그래서 이 파일에 규약 밖 이름을 <b>글자 그대로
     적으면</b> 그 자가 웁니다 — 실제로 울어서 이 줄을 걷었습니다. */
ok(/placeholder="홍길동"/.test(BODY), "견본 이름 자리에 홍길동을 쓴다");

/* ── ⑥ 주민번호 · 실명 ───────────────────────────────────────────── */
head("⑥ 주민번호를 안 받나 · 실명을 브라우저에 안 남기나");
ok(!/주민등록번호를?\s*(받|입력|넣)/.test(BODY.replace(/받지\s*않습니다/g, "")),
   "주민번호를 받는 칸이 없다");
ok(/주민등록번호는[\s\S]{0,30}받지\s*않습니다/.test(BODY), "안 받는다고 화면에 적는다");
ok(!/\b(rrn|jumin|ssn|resident_?no)\b/i.test(PAGE), "주민번호 이름을 쓴 칸이 없다");
ok(!/localStorage|sessionStorage|indexedDB/i.test(PAGE), "실명·연락처를 이 브라우저에 담지 않는다");
ok(/f_nm'\)\.value\s*=\s*''|f_nm"\)\.value\s*=\s*""/.test(PAGE), "보낸 뒤 화면에서 지운다");
ok(!/service_role|SERVICE_ROLE/.test(PAGE), "열쇠 이름이 화면에 없다");
ok(!/eyJ[A-Za-z0-9_-]{20,}/.test(PAGE), "화면에 열쇠가 샌 자리가 없다");
ok(!/eyJ[A-Za-z0-9_-]{20,}/.test(FN), "서버 함수에 열쇠가 박혀 있지 않다");
ok(/process\.env\.SUPABASE_SERVICE_ROLE_KEY/.test(FN), "열쇠는 환경변수에서만 읽는다");
ok(!/detail:\s*[^,}]*SB_KEY/.test(FN), "오류 답에 열쇠를 실어 보내지 않는다");

/* ── ⑦ 서버를 아껴 쓰나 ──────────────────────────────────────────── */
head("⑦ 여는 것만으로 서버를 안 부르나");
const fetches = (PAGE.match(/fetch\s*\(/g) || []).length;
ok(fetches === 1, "서버를 부르는 자리가 하나뿐이다", "지금 " + fetches + "곳");
const subAt = PAGE.indexOf("addEventListener('submit'");
ok(subAt > 0 && PAGE.indexOf("fetch(") > subAt, "그 한 번은 보내기를 누를 때다");
ok(!/setInterval|setTimeout\s*\([^,]*,\s*[0-9]{4,}/.test(PAGE), "되풀이해서 부르는 자리가 없다");
const ext = (PAGE.match(/<script[^>]+src=/g) || []).length;
ok(ext === 0, "바깥 스크립트를 안 붙인다", "지금 " + ext + "개");
ok(!/apex-hb-track|t\.js/.test(PAGE), "단추를 덮어 막았던 추적 스크립트를 안 붙인다");

/* ── ⑧ 넣는 칸 · 동의 기록 ───────────────────────────────────────── */
head("⑧ 표에 있는 칸만 넣나 · 동의를 적어 두나");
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
ok(cols.size > 10, "ad_leads 칸 목록을 읽었다", "지금 " + cols.size + "칸");
const rowBlk = /const row = \{([\s\S]*?)\n  \};/.exec(FN);
ok(!!rowBlk, "넣는 꾸러미를 찾았다");
if (rowBlk) {
  const used = (rowBlk[1].match(/^\s{4}([a-z_]+):/gm) || []).map((x) => x.trim().replace(":", ""));
  ok(used.length > 8, "넣는 칸이 여럿이다", "지금 " + used.length);
  used.forEach((k) => ok(cols.has(k), "「" + k + "」 는 표에 있는 칸이다"));
  ok(used.indexOf("stage") < 0, "stage 는 안 보낸다", "직원이 옮겨 둔 단계를 되돌리지 않게");
  ok(used.indexOf("consent") >= 0 && used.indexOf("consent_at") >= 0, "동의받은 사실을 줄에 남긴다");
  ok(used.indexOf("ip_hash") >= 0, "같은 자리에서 몇 번 넣었는지 셀 수 있다");
  ok(used.indexOf("alias") < 0 && used.indexOf("dbs_id") < 0, "직원이 쓰는 칸은 안 건드린다");
}
ok(/ip_hash=eq\./.test(FN) && /RATE_PER_HOUR/.test(FN), "한 자리에서 쏟아지는 제출을 막는다");
ok(/\bj\(429\b|statusCode:\s*429/.test(FN), "너무 여러 번이면 429 로 돌려보낸다");
ok(/httpMethod !== "POST"/.test(FN), "POST 아니면 안 받는다");
ok(/MAX_BODY/.test(FN), "큰 본문을 막는다");
ok(/on_conflict/.test(FN) === false, "덮어쓰기 대신 어느 줄인지 먼저 보고 쓴다");

/* ── ⑨ 직원 화면이 「어디서 들어왔나」 를 바르게 말하나 ───────────── */
head("⑨ 직원 화면이 들어온 길을 바르게 말하나");
const SCR = R("광고성과.html");
let hf = null, hw = null;
try { hf = grab(SCR, ["HO_FROM", "hoFrom"], "return hoFrom;"); }
catch (e) { ok(false, "hoFrom 을 꺼낼 수 없음", e.message); }
try { hw = grab(SCR, ["hoWhat"], "return hoWhat;"); }
catch (e) { ok(false, "hoWhat 을 꺼낼 수 없음", e.message); }
if (hf) {
  ok(hf({ form_id: "apply", form_name: "여러 회사 나란히 비교" }).indexOf("신청 한 장") === 0,
     "우리 한 장에서 온 분을 「신청 한 장」 이라 적는다");
  ok(hf({ form_id: "apply" }).indexOf("메타") < 0,
     "우리 한 장을 「메타 양식」 이라 적지 않는다", "화면이 거짓말하면 엉뚱한 광고를 끕니다");
  ok(hf({ form_id: "123456", form_name: "DB폼" }).indexOf("메타 양식") === 0,
     "메타에서 온 분은 「메타 양식」 이라 적는다");
  ok(hf({}).indexOf("메타 양식") === 0, "form_id 가 없으면 메타로 본다");
  ok(hf({ form_id: "apply", form_name: "여러 회사 나란히 비교" }).indexOf("여러 회사") > 0,
     "고르신 주제도 같이 적는다");
}
if (hf && hw) {
  ok(hw({ src: "lead", from: hf({ form_id: "apply" }) }) === "광고 신청", "배정 DB 에 「광고 신청」 으로 적힌다");
  ok(hw({ src: "lead", from: hf({ form_id: "99" }) }) === "광고 리드", "메타 리드는 「광고 리드」 로 적힌다");
  ok(hw({ src: "inq" }) === "광고 문의", "손으로 적은 문의는 「광고 문의」 로 적힌다");
}
/* 신청 한 장이 쓰는 form_id 와 화면이 아는 글자가 같아야 합니다 (5번) */
ok(/form_id:\s*"apply"/.test(FN), "서버가 form_id 에 apply 를 적는다");
ok(/HO_FROM\s*=\s*\{\s*apply:/.test(SCR), "화면이 그 글자를 알고 있다");

console.log("\n" + (bad ? "✗ " + bad + " / " + n + " 빨간불" : "✓ " + n + "가지 모두 초록"));
process.exit(bad ? 1 : 0);
