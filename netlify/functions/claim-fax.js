/*
 * APEX YUN PRO — 📠 보험금 청구 팩스 바로 보내기 (Netlify Functions)
 * ─────────────────────────────────────────────────────────────────────────
 * 판 X901 · 사장님 말씀 2026-12-14 「회사별 청구접수내용을 모두 파악하고, 보낼수 있도록 만들어야지」
 *   → (팩스가 저절로 나가려면 진단서가 서버를 지나 「서버 호출 0번」 의 예외가 된다고 여쭘)
 *   → 「pr올리고 머지하고 그 다음것해」
 *
 * 앱(app/apex-claim-send.js)이 만든 「팩스 표지 + 서류」 PDF 한 묶음을 받아
 * 솔라피(이미 문자 보내기에 쓰는 그 계정)의 팩스로 보험사에 보낸다.
 *
 * ★★ 이 함수는 <b>지나가는 길</b>일 뿐이다 — 서류(병력)를 어디에도 남기지 않는다.
 *    · 저장하지 않는다(파일 · 표 · 로그 모두). console 에 본문을 찍지 않는다.
 *    · 받은 PDF 는 솔라피에 올려 팩스로 보내는 데만 쓴다.
 *    · 주민번호는 앱이 표지에 안 적는다 — 이 함수도 받는 칸이 없다 (CLAUDE.md 3번).
 * ★★ 돈이 나가는 일이라 겹겹이 막는다 (recruit-sms 와 같은 틀).
 *    1) 로그인한 사람만 — 앱이 보낸 Supabase 토큰을 서버에서 다시 확인
 *    2) 보낼 수 있는 사람만 — 관리자 · 대표, 또는 FAX_USERS 에 적은 사람
 *    3) 미리보기가 기본(dryRun) — 보내려면 dryRun:false 를 명시해야 한다
 *    4) 한 번에 한 곳 · 쪽 수 상한(FAX_MAX_PAGES, 기본 40) · 크기 상한(4MB)
 *    5) 받는 번호는 숫자 8~12자리 · 발신번호는 미리 등록한 번호(환경변수)만
 * ★ 키가 없으면 아무것도 안 보내고 「아직 안 켜졌다」 와 무엇이 필요한지 돌려준다 (1번 — 보낸 척 안 한다).
 * ★ 판 X903 — 「📠 도착 확인」 (ask:'status'). 보낸 팩스 한 건의 솔라피 상태를 <b>누를 때 한 번</b> 묻는다.
 *    솔라피가 돌려준 status · statusCode · reason 을 <b>그대로</b> 넘긴다 — 코드 뜻을 우리가 지어 풀지 않는다 (1번).
 *    접수 번호가 오도록 보낼 때 showMessageList:true 를 단다 (판 X901 에는 빠져 접수 번호가 비었다).
 *    주소 · 칸 이름은 솔라피 SDK(solapi npm) 의 getMessages = GET messages/v4/list 에서 읽었다.
 *
 * 필요한 Netlify 환경변수:
 *   SOLAPI_API_KEY · SOLAPI_API_SECRET   ← 문자 보내기와 같은 키 (비밀)
 *   FAX_SENDER                           = 솔라피에 등록한 발신번호(숫자만). 없으면 SMS_SENDER 를 쓴다
 *   SUPABASE_SERVICE_ROLE_KEY            ← 비밀
 *   FAX_USERS   = (선택) 관리자 · 대표 말고도 보낼 수 있는 사람의 user id, 쉼표로
 *   FAX_MAX_PAGES = (선택) 한 번에 보낼 쪽 수 상한. 기본 40
 */

const crypto = require("crypto");

const DEFAULT_SUPABASE_URL = "https://miakdhxtqofpndtlyzxa.supabase.co";
const SOLAPI = "https://api.solapi.com";
const MAX_BYTES = 4 * 1024 * 1024;   /* Netlify 함수 몸통 상한(6MB) 안 — base64 로 부풀어도 넘지 않게 */

function digits(v) { return String(v == null ? "" : v).replace(/[^0-9]/g, ""); }
function s(v, n) { return String(v == null ? "" : v).replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, n); }

function solapiAuth(key, secret) {
  const date = new Date().toISOString();
  const salt = crypto.randomBytes(32).toString("hex");
  const sig = crypto.createHmac("sha256", secret).update(date + salt).digest("hex");
  return "HMAC-SHA256 apiKey=" + key + ", date=" + date + ", salt=" + salt + ", signature=" + sig;
}
/* PDF 쪽 수 — /Type /Page 를 셉니다(/Pages 는 빼고). 정확하지 않으면 상한만 보는 데 씁니다 */
function pdfPages(buf) {
  const t = buf.toString("latin1");
  const m = t.match(/\/Type\s*\/Page(?![s\w])/g);
  return m ? m.length : 0;
}

exports.handler = async function (event) {
  const cors = {
    "Access-Control-Allow-Origin": process.env.ALLOWED_ORIGIN || "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Content-Type": "application/json",
  };
  const out = (code, o) => ({ statusCode: code, headers: cors, body: JSON.stringify(o) });
  const bad = (code, msg, extra) => out(code, Object.assign({ ok: false, message: msg }, extra || {}));

  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers: cors, body: "" };
  if (event.httpMethod !== "POST") return bad(405, "POST만 허용됩니다.");

  /* ── 0) 켜졌나 — 키가 없으면 무엇이 필요한지만 말한다 ───────────── */
  const KEY = process.env.SOLAPI_API_KEY, SECRET = process.env.SOLAPI_API_SECRET;
  const FROM = digits(process.env.FAX_SENDER || process.env.SMS_SENDER || "");
  const SB_URL = process.env.SUPABASE_URL || DEFAULT_SUPABASE_URL;
  const SB_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const need = [];
  if (!KEY) need.push("SOLAPI_API_KEY");
  if (!SECRET) need.push("SOLAPI_API_SECRET");
  if (!FROM) need.push("FAX_SENDER");
  if (!SB_KEY) need.push("SUPABASE_SERVICE_ROLE_KEY");

  let b;
  try { b = JSON.parse(event.body || "{}"); } catch (e) { return bad(400, "형식이 올바르지 않습니다."); }
  if (b.ask === "ready") return out(200, { ok: true, on: !need.length, need: need });
  if (need.length) return bad(503, "팩스 바로 보내기가 아직 안 켜졌습니다.", { off: true, need: need });

  /* ── 1) 누가 부르는지 ───────────────────────────────────────────── */
  const token = (event.headers.authorization || event.headers.Authorization || "").replace(/^Bearer\s+/i, "").trim();
  if (!token) return bad(401, "로그인이 필요합니다.");
  let me;
  try {
    const who = await fetch(SB_URL + "/auth/v1/user", { headers: { apikey: SB_KEY, Authorization: "Bearer " + token } });
    if (!who.ok) return bad(401, "로그인 정보를 확인할 수 없습니다. 다시 로그인해 주세요.");
    me = await who.json();
  } catch (e) { return bad(401, "로그인 정보를 확인할 수 없습니다."); }
  if (!me || !me.id) return bad(401, "로그인 정보를 확인할 수 없습니다.");

  /* ── 2) 보낼 수 있는 사람인가 ───────────────────────────────────── */
  let role = "member";
  try {
    const pr = await fetch(SB_URL + "/rest/v1/profiles?select=role&id=eq." + me.id,
      { headers: { apikey: SB_KEY, Authorization: "Bearer " + SB_KEY } });
    if (pr.ok) { const j = await pr.json(); if (j && j[0]) role = j[0].role || "member"; }
  } catch (e) {}
  const allow = String(process.env.FAX_USERS || "").split(",").map(function (x) { return x.trim(); }).filter(Boolean);
  if (!(role === "admin" || role === "owner" || allow.indexOf(me.id) >= 0))
    return bad(403, "팩스 바로 보내기는 관리자 · 대표만 쓸 수 있습니다. (FAX_USERS 에 넣으면 다른 분도 됩니다)");

  /* ── 2-1) 도착 확인 — 보낸 한 건의 솔라피 상태를 그대로 ─────────── */
  if (b.ask === "status") {
    const mid = String(b.messageId || ""), gid = String(b.groupId || "");
    const ID = /^[A-Za-z0-9]{8,64}$/;
    if (!ID.test(mid) && !ID.test(gid)) return bad(400, "접수 번호가 없습니다.");
    try {
      const q = ID.test(mid) ? "messageId=" + mid : "groupId=" + gid + "&limit=1";
      const r = await fetch(SOLAPI + "/messages/v4/list?" + q, { headers: { Authorization: solapiAuth(KEY, SECRET) } });
      const j = await r.json().catch(function () { return {}; });
      if (!r.ok) return bad(502, "솔라피에 묻지 못했습니다.", { detail: s(j.errorMessage || r.status, 200) });
      const L = j.messageList || {};
      const m = L[mid] || L[Object.keys(L)[0]];
      if (!m) return out(200, { ok: true, found: false });
      if (m.type && m.type !== "FAX") return bad(400, "팩스 접수 번호가 아닙니다.");
      return out(200, { ok: true, found: true, status: s(m.status, 40), statusCode: s(m.statusCode, 20), reason: s(m.reason, 120), at: s(m.dateUpdated || m.dateCreated, 40) });
    } catch (e) { return bad(502, "솔라피에 묻지 못했습니다."); }
  }

  /* ── 3) 받는 곳 · 묶음 ──────────────────────────────────────────── */
  const to = digits(b.to);
  if (to.length < 8 || to.length > 12) return bad(400, "받는 팩스번호가 올바르지 않습니다.");
  const pdfB64 = String(b.pdf || "").replace(/^data:application\/pdf;base64,/, "");
  if (!pdfB64) return bad(400, "보낼 묶음(PDF)이 없습니다.");
  let buf;
  try { buf = Buffer.from(pdfB64, "base64"); } catch (e) { return bad(400, "묶음을 읽지 못했습니다."); }
  if (buf.length < 100 || buf.slice(0, 5).toString("latin1") !== "%PDF-") return bad(400, "PDF 묶음이 아닙니다.");
  if (buf.length > MAX_BYTES) return bad(413, "묶음이 너무 큽니다(4MB 넘음) — 서류를 나눠 두 번 보내 주세요.");
  const pages = pdfPages(buf);
  const maxP = Math.max(1, parseInt(process.env.FAX_MAX_PAGES || "40", 10) || 40);
  if (pages > maxP) return bad(413, "쪽 수가 너무 많습니다(" + pages + "쪽 · 상한 " + maxP + "쪽).");
  const co = s(b.co, 40);

  const dryRun = b.dryRun !== false;
  if (dryRun) return out(200, { ok: true, dryRun: true, to: to, from: FROM, pages: pages, bytes: buf.length, co: co });

  /* ── 4) 솔라피 — 파일을 올리고 팩스로 보낸다 ───────────────────── */
  let fileId = "";
  try {
    const up = await fetch(SOLAPI + "/storage/v1/files", {
      method: "POST",
      headers: { Authorization: solapiAuth(KEY, SECRET), "Content-Type": "application/json" },
      body: JSON.stringify({ file: pdfB64, type: "FAX", name: "claim.pdf" }),
    });
    const uj = await up.json().catch(function () { return {}; });
    if (!up.ok || !uj.fileId) return bad(502, "팩스 파일을 올리지 못했습니다.", { detail: s(uj.errorMessage || uj.message || up.status, 200) });
    fileId = uj.fileId;
  } catch (e) { return bad(502, "팩스 파일을 올리지 못했습니다."); }

  try {
    const r = await fetch(SOLAPI + "/messages/v4/send-many/detail", {
      method: "POST",
      headers: { Authorization: solapiAuth(KEY, SECRET), "Content-Type": "application/json" },
      body: JSON.stringify({ messages: [{ to: to, from: FROM, type: "FAX", faxOptions: { fileIds: [fileId] } }], showMessageList: true }),
    });
    const j = await r.json().catch(function () { return {}; });
    const fail = (j.failedMessageList || [])[0];
    if (!r.ok || fail) return bad(502, "팩스를 보내지 못했습니다.", { detail: s((fail && (fail.statusMessage || fail.statusCode)) || j.errorMessage || r.status, 200) });
    const gi = j.groupInfo || {};
    const m0 = (j.messageList || [])[0] || {};
    return out(200, { ok: true, sent: true, to: to, pages: pages, co: co, groupId: gi._id || gi.groupId || "", messageId: m0.messageId || "" });
  } catch (e) { return bad(502, "팩스를 보내지 못했습니다."); }
};
