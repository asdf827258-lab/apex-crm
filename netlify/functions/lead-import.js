/*
 * APEX YUN PRO — 메타에서 받은 엑셀·CSV 로 리드 넣기 (판 X1161)
 * ─────────────────────────────────────────────────────────────────────────
 * 사장님 말씀 (2026-12-23) 「엑셀 받기 길」.
 *
 * ★ 왜 이 길이 필요한가 — 메타 리드를 <b>저절로</b> 받으려면 앱 검수와
 *   비즈니스 인증을 거쳐야 합니다(leads_retrieval). 그 전까지는 메타
 *   대시보드에서 <b>엑셀로 내려받는 것</b>만 됩니다. 그 파일을 직원이
 *   그대로 넣으면 「넘길 차례」에 섭니다 — 검수를 기다리는 동안에도
 *   들어온 분이 세워져 있지 않게.
 *
 * ★ 들어가는 자리는 ad_leads <b>하나</b>입니다 — 메타 양식(ad-lead) ·
 *   우리 신청 한 장(lead-apply) · 이 길, 셋 다 같은 표입니다. 그래야
 *   「넘길 차례」가 한 곳에 서고 넘기는 길도 하나입니다 (CLAUDE.md 5번).
 *
 * ⛔ <b>아무나 못 넣습니다.</b> ad_leads 는 넣기 규칙이 아예 없어(migration_89)
 *   적는 쪽은 서버뿐입니다. 그래서 이 함수는 ① 로그인 토큰을 확인하고
 *   ② profiles.role 이 배정 맡는 분(admin · master · branch_manager)인지
 *   본 뒤에만 넣습니다 — ad_leads 를 읽을 수 있는 사람과 <b>같은 명단</b>입니다.
 *
 * ★ 같은 리드를 두 번 넣지 않습니다 (5-1번). 메타 파일의 id 를 lead_id 로
 *   씁니다. id 칸이 없으면 번호+날짜로 열쇠를 만들어, 같은 파일을 또 넣어도
 *   줄이 안 늘어납니다. ★ <b>이미 넘어간 줄은 덮지 않습니다</b> — 덮으면
 *   지워 둔 실명이 되살아나고 그 줄이 「넘길 차례」에 안 서서 아무도 안 봅니다.
 *
 * ⛔ 주민등록번호는 받지 않습니다. 칸에 섞여 있어도 버립니다 (CLAUDE.md 3번).
 *
 * 필요한 Netlify 환경변수:
 *   SUPABASE_SERVICE_ROLE_KEY  ← 필수·비밀
 *   SUPABASE_URL               = (선택)
 *   APPLY_SALT                 = (선택) 열쇠에 섞는 값. lead-apply 와 같은 값을 씁니다.
 */

const crypto = require("crypto");

const DEFAULT_SUPABASE_URL = "https://miakdhxtqofpndtlyzxa.supabase.co";
const MAX_BODY = 2 * 1024 * 1024;     /* 한 번에 보내는 양 */
const MAX_ROWS = 500;                 /* 한 번에 넣을 수 있는 줄 */
const CAN_PUT = ["admin", "master", "branch_manager"];   /* ad_leads 를 읽는 명단과 같습니다 */
const ANS_MAX = 20;                   /* 한 줄에 담는 답 수 */

function s(v, n) {
  return String(v == null ? "" : v).replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, n);
}
function digits(v, n) { return String(v == null ? "" : v).replace(/[^0-9]/g, "").slice(0, n); }
function slug(v, n) { return String(v == null ? "" : v).replace(/[^0-9A-Za-z_:.-]/g, "").slice(0, n); }
function j(code, headers, obj) { return { statusCode: code, headers: headers, body: JSON.stringify(obj) }; }

/* 광고 이름에서 소재 번호 넉 자리를 뽑습니다 — ad-lead.js 의 codeOf 와
   <b>같은 규칙</b>입니다. 두 곳이 다르게 뽑으면 같은 광고가 광고성과에서
   두 소재로 보입니다 (CLAUDE.md 5번). 점검이 둘을 견줍니다. */
function codeOf(v) {
  const m = String(v == null ? "" : v).match(/\b(\d{4})\b/);
  return m ? m[1] : "";
}

/* 주민등록번호처럼 생긴 글자는 <b>어느 칸에서도</b> 지웁니다 (3번).
   뒤 일곱 자리가 재야 하는 것입니다 — 앞 여섯만으로는 생일과 못 가립니다. */
function dropRrn(v) {
  return String(v == null ? "" : v).replace(/\b\d{6}[\s-]?[1-4]\d{6}\b/g, "⛔");
}

/* 한 줄을 받아들일 수 있나 — 화면과 <b>같은 네 가지</b>를 봅니다 (5번) */
function rowCheck(r) {
  if (!s(r && r.name, 20)) return "성함이 비었습니다";
  const d = digits(r && r.phone, 20);
  if (d.length < 9 || d.length > 11) return "연락처가 번호가 아닙니다";
  return "";
}

/* 열쇠 — 파일의 id 가 있으면 그것을, 없으면 번호+날로 (5-1번).
   ★ 순수 함수로 둡니다. 점검이 불러서 돌려 봅니다 (8번). */
function importKey(salt, r, day) {
  const id = slug(r && r.id, 48);
  if (id) return "csv:" + id;
  const d = digits(r && r.phone, 20);
  return "csv:" + crypto.createHash("sha256").update(salt + "|" + d).digest("hex").slice(0, 32) +
         ":" + (s(r && r.at, 10) || day);
}

/* 이미 있는 줄에 어떻게 할까 — <b>여기서만</b> 정합니다.
   'new' 면 고치고, 넘어갔으면 건드리지 않습니다 (덮으면 실명이 되살아납니다). */
function importWhere(hit) {
  if (!hit) return { mode: "insert" };
  if (hit.stage === "new") return { mode: "patch", id: hit.id };
  return { mode: "skip", id: hit.id, why: "이미 " + (hit.stage || "처리") + " 된 줄입니다" };
}

exports.handler = async function (event) {
  const cors = {
    "Access-Control-Allow-Origin": process.env.ALLOWED_ORIGIN || "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Content-Type": "application/json",
  };
  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers: cors, body: "" };
  if (event.httpMethod !== "POST") return j(405, cors, { message: "POST만 허용됩니다." });

  const raw = event.body || "";
  if (raw.length > MAX_BODY) return j(413, cors, { message: "한 번에 보내신 양이 너무 큽니다. 나눠서 넣어 주세요." });

  let b;
  try { b = JSON.parse(raw); } catch (e) { return j(400, cors, { message: "형식이 올바르지 않습니다." }); }

  const SB_URL = process.env.SUPABASE_URL || DEFAULT_SUPABASE_URL;
  const SB_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!SB_KEY) return j(500, cors, { message: "서버에 SUPABASE_SERVICE_ROLE_KEY 환경변수가 없습니다." });
  const H = { apikey: SB_KEY, Authorization: "Bearer " + SB_KEY };

  /* ── ① 누가 넣는가 ───────────────────────────────────────────── */
  const hdr = event.headers || {};
  const token = String(hdr.authorization || hdr.Authorization || "").replace(/^Bearer\s+/i, "").trim();
  if (!token) return j(401, cors, { message: "로그인이 필요합니다." });
  let me;
  try {
    const who = await fetch(SB_URL + "/auth/v1/user",
      { headers: { apikey: SB_KEY, Authorization: "Bearer " + token } });
    if (!who.ok) return j(401, cors, { message: "로그인 정보를 확인할 수 없습니다. 다시 로그인해 주세요." });
    me = await who.json();
  } catch (e) { return j(401, cors, { message: "로그인 정보를 확인할 수 없습니다." }); }
  if (!me || !me.id) return j(401, cors, { message: "로그인 정보를 확인할 수 없습니다." });

  /* ── ② 넣을 수 있는 사람인가 — ad_leads 를 읽는 명단과 같습니다 ── */
  let role = "";
  try {
    const pr = await fetch(SB_URL + "/rest/v1/profiles?select=role&id=eq." + encodeURIComponent(me.id),
      { headers: H });
    if (pr.ok) { const o = await pr.json(); if (o && o[0]) role = String(o[0].role || ""); }
  } catch (e) {}
  if (CAN_PUT.indexOf(role) < 0)
    return j(403, cors, { message: "리드를 넣는 것은 배정을 맡는 분(관리자 · 대표 · 본부장)만 됩니다." });

  /* ── ③ 줄 ────────────────────────────────────────────────────── */
  const rows = Array.isArray(b.rows) ? b.rows : null;
  if (!rows || !rows.length) return j(400, cors, { message: "넣을 줄이 없습니다." });
  if (rows.length > MAX_ROWS)
    return j(400, cors, { message: "한 번에 " + MAX_ROWS + "줄까지 넣을 수 있습니다. 나눠서 넣어 주세요." });

  const salt = process.env.APPLY_SALT || "apex-apply";
  const day = new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
  const out = { ok: true, put: 0, fix: 0, skip: 0, bad: 0, why: [] };

  for (let i = 0; i < rows.length; i++) {
    const r = rows[i] || {};
    const no = (i + 1);
    const wrong = rowCheck(r);
    if (wrong) { out.bad++; out.why.push(no + "줄 — " + wrong); continue; }

    const key = importKey(salt, r, day);

    /* 답은 아는 칸만 그 이름으로, 나머지는 통째로 담습니다 — 모르는 답을
       연락처 칸에 넣지 않습니다 (1번). 주민번호는 어느 칸에서도 지웁니다 (3번). */
    const ans = {};
    const src = (r.answers && typeof r.answers === "object") ? r.answers : {};
    Object.keys(src).slice(0, ANS_MAX).forEach(function (k) {
      const kk = s(dropRrn(k), 40), vv = s(dropRrn(src[k]), 200);
      if (kk && vv) ans[kk] = vv;
    });

    const row = {
      lead_id: key,
      form_id: slug(r.form_id, 40) || "csv",
      form_name: s(dropRrn(r.form_name), 80) || null,
      adset_id: slug(r.adset_id, 40) || null,
      adset_name: s(dropRrn(r.adset_name), 120) || null,
      campaign: s(dropRrn(r.campaign), 120) || null,
      creative_code: codeOf(r.code) || slug(r.code, 24) || null,
      full_name: s(dropRrn(r.name), 20),
      phone: digits(r.phone, 20),
      email: s(r.email, 120) || null,
      region: s(dropRrn(r.region), 30) || null,
      answers: Object.keys(ans).length ? ans : null,
      note: "엑셀로 넣음" + (r.at ? " · 접수 " + s(r.at, 25).slice(0, 10) : ""),
      updated_at: new Date().toISOString(),
      /* stage 는 안 보냅니다 — 새 줄이면 기본값 'new', 옮겨 둔 단계는 그대로. */
    };
    if (s(r.at, 25)) row.at = s(r.at, 25);

    try {
      const look = await fetch(SB_URL + "/rest/v1/ad_leads?select=id,stage&lead_id=eq." +
        encodeURIComponent(key) + "&limit=1", { headers: H });
      let hit = null;
      if (look.ok) { const arr = await look.json(); if (Array.isArray(arr) && arr[0]) hit = arr[0]; }

      const w = importWhere(hit);
      if (w.mode === "skip") { out.skip++; out.why.push(no + "줄 — " + w.why); continue; }

      const wh = Object.assign({}, H, { "Content-Type": "application/json", Prefer: "return=minimal" });
      const res = (w.mode === "patch")
        ? await fetch(SB_URL + "/rest/v1/ad_leads?id=eq." + w.id, { method: "PATCH", headers: wh, body: JSON.stringify(row) })
        : await fetch(SB_URL + "/rest/v1/ad_leads", { method: "POST", headers: wh, body: JSON.stringify(row) });
      if (!res.ok) {
        const t = await res.text();
        out.bad++; out.why.push(no + "줄 — 넣다가 막혔습니다: " + t.slice(0, 120));
        continue;
      }
      if (w.mode === "patch") out.fix++; else out.put++;
    } catch (e) {
      out.bad++; out.why.push(no + "줄 — " + (e && e.message ? e.message : String(e)));
    }
  }

  /* 무엇을 왜 안 넣었는지 말합니다 — 「건너뜀 3건」 만 적으면 빠뜨린 줄 압니다 (5-1번) */
  out.why = out.why.slice(0, 50);
  return j(200, cors, out);
};
