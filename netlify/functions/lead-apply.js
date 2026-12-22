/*
 * APEX YUN PRO — 광고 신청 한 장 접수 (Netlify Functions) · 판 X1130
 * ─────────────────────────────────────────────────────────────────────────
 * apply.html 에서 고객이 「신청하기」를 누르면 여기로 온다.
 *
 * 고객은 로그인하지 않으므로 브라우저에서 바로 DB 에 넣을 수 없다. ad_leads
 * 에는 <b>넣기 규칙이 아예 없다</b>(migration_89) — 적는 쪽은 서버뿐이라는
 * 설계 그대로다. 그래서 이 함수가 service_role 로 대신 넣는다.
 *
 * ★ 들어온 줄은 메타 리드와 <b>같은 표</b>에 선다. 그래야 광고성과 화면의
 *   「넘길 차례」가 한 곳에서 서고, 설계사에게 넘기는 길도 하나다 (5번).
 *
 * ★ 메모는 여기서 짓지 않는다. 광고성과 화면이 answers 를 펴서 적는다 —
 *   두 곳에서 각자 지으면 화면과 설계사가 다른 글을 본다 (5번).
 *
 * 필요한 Netlify 환경변수:
 *   SUPABASE_SERVICE_ROLE_KEY  = Supabase 설정 → API → service_role 키  ← 필수·비밀
 *   SUPABASE_URL               = (선택) 기본값 아래 프로젝트 URL
 *   APPLY_SALT                 = (선택) 번호·주소 해시에 섞는 값
 *
 * ⚠️ service_role 키는 반드시 Netlify 환경변수에만 둔다(앱/브라우저 금지).
 * ⛔ 주민등록번호는 받지 않는다 — 칸도 없고 받아도 버린다 (CLAUDE.md 3번).
 */

const crypto = require("crypto");

const DEFAULT_SUPABASE_URL = "https://miakdhxtqofpndtlyzxa.supabase.co";
const MAX_BODY = 32 * 1024;
const RATE_PER_HOUR = 5;          /* 한 자리에서 한 시간에 받을 수 있는 제출 수 */
const PICKS = ["bojang", "dbcompare", "selfcheck"];

function s(v, n) {
  return String(v == null ? "" : v).replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, n);
}
function digits(v, n) {
  return String(v == null ? "" : v).replace(/[^0-9]/g, "").slice(0, n);
}
function slug(v, n) {
  return String(v == null ? "" : v).replace(/[^0-9A-Za-z_-]/g, "").slice(0, n);
}
function j(code, headers, obj) {
  return { statusCode: code, headers: headers, body: JSON.stringify(obj) };
}

/* 화면(applyValid)과 <b>같은 네 가지</b>를 봅니다. 화면만 믿지 않습니다. */
function applyCheck(b) {
  if (b.consent !== true) return "개인정보 수집·이용 동의가 필요합니다.";
  if (PICKS.indexOf(String(b.pick || "")) < 0) return "무엇이 궁금하신지 골라 주세요.";
  if (!s(b.name, 20)) return "성함을 넣어 주세요.";
  const d = digits(b.phone, 20);
  if (d.length < 9 || d.length > 11) return "연락처를 다시 확인해 주세요.";
  return "";
}

/* ① 오늘 이 번호로 들어온 줄이 있나 — 어느 줄에 쓸지 <b>여기서만</b> 정한다.
   있고 아직 'new' 면 그 줄을 고친다. 이미 설계사에게 넘어간 줄이면
   <b>덮지 않는다</b> — 덮으면 지워 둔 실명이 되살아나고, 그 줄은
   「넘길 차례」에 안 서서 아무도 안 본다.
   ★ 순수 함수로 둔다. 점검이 불러서 돌려 봅니다 (8번). */
function applyWhere(hit, key, nowSec) {
  if (hit && hit.stage === "new") return { mode: "patch", id: hit.id, lead_id: key };
  if (hit) return { mode: "insert", id: null, lead_id: key + ":" + nowSec };
  return { mode: "insert", id: null, lead_id: key };
}

/* 오늘 하루 같은 번호는 한 줄로 모읍니다 — 두 번 눌러도 두 줄이 되지 않게
   (5-1번). 날이 바뀌어 다시 신청하시면 그때는 <b>새 줄</b>입니다. */
function leadKey(salt, phone, day) {
  return "web:" + crypto.createHash("sha256").update(salt + "|" + phone).digest("hex").slice(0, 32) + ":" + day;
}

exports.handler = async function (event) {
  const cors = {
    "Access-Control-Allow-Origin": process.env.ALLOWED_ORIGIN || "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json",
  };
  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers: cors, body: "" };
  if (event.httpMethod !== "POST") return j(405, cors, { message: "POST만 허용됩니다." });

  const raw = event.body || "";
  if (raw.length > MAX_BODY) return j(413, cors, { message: "보내신 내용이 너무 큽니다." });

  let b;
  try { b = JSON.parse(raw); } catch (e) { return j(400, cors, { message: "형식이 올바르지 않습니다." }); }

  const bad = applyCheck(b);
  if (bad) return j(400, cors, { message: bad });

  const SB_URL = process.env.SUPABASE_URL || DEFAULT_SUPABASE_URL;
  const SB_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!SB_KEY) return j(500, cors, { message: "서버에 SUPABASE_SERVICE_ROLE_KEY 환경변수가 없습니다." });

  const H = { apikey: SB_KEY, Authorization: "Bearer " + SB_KEY };
  const salt = process.env.APPLY_SALT || "apex-apply";
  const phone = digits(b.phone, 20);
  const day = new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);  /* KST 기준 하루 */
  const key = leadKey(salt, phone, day);

  /* 한 자리에서 쏟아지는 장난 제출을 센다. 주소 원본은 담지 않고 해시만
     남긴다 — 누가 어디서 왔는지 알려는 게 아니라 몇 번 넣었는지만 센다. */
  const rawIp = (event.headers["x-nf-client-connection-ip"] ||
    (event.headers["x-forwarded-for"] || "").split(",")[0] || "").trim();
  const ipHash = rawIp ? crypto.createHash("sha256").update(salt + "|ip|" + rawIp).digest("hex") : null;
  if (ipHash) {
    try {
      const since = new Date(Date.now() - 3600 * 1000).toISOString();
      const q = SB_URL + "/rest/v1/ad_leads?select=id&ip_hash=eq." + ipHash +
        "&at=gte." + encodeURIComponent(since) + "&limit=" + (RATE_PER_HOUR + 1);
      const chk = await fetch(q, { headers: H });
      if (chk.ok) {
        const prev = await chk.json();
        if (Array.isArray(prev) && prev.length >= RATE_PER_HOUR)
          return j(429, cors, { message: "같은 곳에서 너무 여러 번 보내셨습니다. 잠시 후 다시 시도해 주세요." });
      }
    } catch (e) { /* 세다가 막히면 접수는 막지 않는다 — 진짜 신청을 놓치는 게 더 나쁘다 */ }
  }

  /* 질문의 답 — 빈 것은 넣지 않는다. 「모름」과 「없음」은 다르다 (1번). */
  const ans = {};
  const pickName = s(b.pickName, 40);
  if (pickName) ans["고르신 주제"] = pickName;
  const inAns = (b && typeof b.answers === "object" && b.answers) ? b.answers : {};
  ["상담 희망 시기", "현재 가입 여부", "통화 편한 시간"].forEach(function (k) {
    const v = s(inAns[k], 40);
    if (v) ans[k] = v;
  });
  const memo = s(b.memo, 300);
  if (memo) ans["남기신 말씀"] = memo;

  const row = {
    lead_id: key,
    form_id: "apply",
    form_name: pickName || s(b.pick, 40),
    adset_id: slug(b.adset, 40) || null,
    adset_name: null,
    campaign: s(b.campaign, 80) || null,
    creative_code: slug(b.code, 24) || null,
    full_name: s(b.name, 20),
    phone: phone,
    email: null,
    region: s(b.region, 30) || null,
    answers: Object.keys(ans).length ? ans : null,
    note: "신청 한 장(apply.html)" + (b.medium ? " · " + s(b.medium, 40) : ""),
    consent: true,
    consent_at: new Date().toISOString(),
    ip_hash: ipHash,
    updated_at: new Date().toISOString(),
    /* stage 는 일부러 보내지 않는다 — 새 줄이면 표의 기본값 'new' 가 들어가고,
       직원이 옮겨 둔 단계는 건드리지 않는다. */
  };

  try {
    const look = await fetch(SB_URL + "/rest/v1/ad_leads?select=id,stage&lead_id=eq." +
      encodeURIComponent(key) + "&limit=1", { headers: H });
    let hit = null;
    if (look.ok) { const arr = await look.json(); if (Array.isArray(arr) && arr[0]) hit = arr[0]; }

    const w = applyWhere(hit, key, Math.floor(Date.now() / 1000));
    row.lead_id = w.lead_id;
    const wh = Object.assign({}, H, { "Content-Type": "application/json", Prefer: "return=representation" });
    const res = (w.mode === "patch")
      ? await fetch(SB_URL + "/rest/v1/ad_leads?id=eq." + w.id, { method: "PATCH", headers: wh, body: JSON.stringify(row) })
      : await fetch(SB_URL + "/rest/v1/ad_leads", { method: "POST", headers: wh, body: JSON.stringify(row) });

    const txt = await res.text();
    if (!res.ok)
      return j(502, cors, { message: "접수 중 문제가 생겼습니다. 잠시 후 다시 눌러 주세요.", detail: txt.slice(0, 300) });

    let id = null;
    try { const o = JSON.parse(txt); if (o && o[0]) id = o[0].id; } catch (e) {}
    return j(200, cors, { ok: true, id: id });
  } catch (e) {
    return j(500, cors, { message: "접수 오류: " + (e && e.message ? e.message : String(e)) });
  }
};
