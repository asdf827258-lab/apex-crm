/* ══ 📣 알림톡 저절로 보내기 — 규칙 한 벌 (판 X898) ══════════════════════════
 *
 * 사장님 말씀 (2026-12-14) 「알림톡 자동발송 서버도 만들어줘」
 * (앞서 2026-12-12 「고객에게 전달할 말도 자동으로 보낼수 있도록 … 카카오톡으로」 → 「알림톡이랑 반자동으로 진행해」)
 *
 * 하는 일은 하나 — <b>내일 약속이 있는 고객께 전날 저녁 6시, 약속 안내 알림톡</b>.
 * 예약 함수(alimtalk-cron)와 상태 함수(alimtalk) · 점검(check-alim)이 <b>모두 이 파일</b>을 읽습니다 (5번).
 *
 * 돈이 나가고 고객 폰이 울리는 일이라 안전장치를 겹겹이 둡니다 (recruit-sms 와 같은 꼴) —
 *   1) <b>꺼진 것이 기본.</b> 설계사가 600클럽 화면에서 스스로 켠 사람만(user_prefs kv.alim.on).
 *   2) <b>내 고객만.</b> 배정 DB(dbs)의 assigned_to 가 켠 사람인 줄만.
 *   3) <b>뺀 분은 안 보냄.</b> 설계사가 고객마다 끈 것(kv.alim.off).
 *   4) <b>정보성만.</b> 카카오가 검수한 틀(config/alimtalk.json) 그대로 — 글을 서버에서 지어 붙이지 않습니다.
 *      틀 번호 · 채널 번호가 비어 있으면 <b>한 통도 안 보냅니다</b> (1번 · 보낸 척 안 함).
 *   5) <b>고객 이름은 안 실음.</b> 「고객님」 (3번). 실리는 것은 설계사 이름 · 일시 · 장소뿐.
 *   6) <b>두 번 안 보냄.</b> 같은 고객 · 같은 약속 · 같은 틀은 보낸 장부(alimtalk_sends)의 한 줄로 막습니다 (5-1번 꼴).
 *      장부 표가 없으면 막을 길이 없으니 <b>안 보냅니다.</b>
 *   7) <b>밤에는 안 보냄</b>(21시~08시) · <b>하루 상한</b>(dailyCap).
 *   8) <b>문자로 바꿔 보내지 않음</b>(disableSms) — 알림톡이 실패해도 문자 요금 · 광고 규정에 안 걸리게.
 *   9) 설계사 설정 줄은 <b>kv.alim 한 칸만</b> 읽습니다 — 같은 줄에 고객 실명표(kv.real)가 있어 통째로 안 읽습니다.
 * ══════════════════════════════════════════════════════════════════════════ */
'use strict';
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const DEFAULT_SUPABASE_URL = 'https://miakdhxtqofpndtlyzxa.supabase.co';
const SOLAPI_URL = 'https://api.solapi.com/messages/v4/send-many/detail';
const NIGHT_FROM = 21, NIGHT_TO = 8;
const SENDS = 'alimtalk_sends';
const SKIP_STAGE = { '거절': 1 };          /* 거절하신 분께는 약속 안내를 안 보냅니다 */
const DOW = ['일', '월', '화', '수', '목', '금', '토'];

function cfgRead() {
  const cands = [path.join(__dirname, '..', 'config', 'alimtalk.json'), path.join(process.cwd(), 'config', 'alimtalk.json')];
  for (const f of cands) { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) {} }
  return null;
}
function digits(v) { return String(v == null ? '' : v).replace(/[^0-9]/g, ''); }
function clean(v, n) { return String(v == null ? '' : v).replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n); }

/* 한국 시각 — 서버 시계는 UTC */
function kst(ms) { return new Date((ms == null ? Date.now() : ms) + 9 * 3600000); }
function kstHour(ms) { return kst(ms).getUTCHours(); }
/* 내일(한국) 0시 ~ 모레 0시 — UTC ISO 둘 */
function tomorrowRange(ms) {
  const k = kst(ms);
  const d0 = Date.UTC(k.getUTCFullYear(), k.getUTCMonth(), k.getUTCDate() + 1) - 9 * 3600000;
  return { from: new Date(d0).toISOString(), to: new Date(d0 + 24 * 3600000).toISOString(), ymd: new Date(d0 + 9 * 3600000).toISOString().slice(0, 10) };
}
/* 「12월 15일 (화) 오후 2시」 · 「… 오전 10시 30분」 — 앱의 약속 안내 문자와 같은 꼴 */
function whenText(iso) {
  const t = Date.parse(iso); if (!isFinite(t)) return '';
  const k = kst(t), h = k.getUTCHours(), m = k.getUTCMinutes();
  const ap = h < 12 ? '오전' : '오후', h12 = h % 12 === 0 ? 12 : h % 12;
  return (k.getUTCMonth() + 1) + '월 ' + k.getUTCDate() + '일 (' + DOW[k.getUTCDay()] + ') ' + ap + ' ' + h12 + '시' + (m ? ' ' + m + '분' : '');
}

/* 무엇이 갖춰졌나 — 모자란 것을 <b>이름으로</b> 돌려줍니다(화면이 그대로 적음) */
function readiness(cfg, env, hasTable) {
  const miss = [];
  const T = cfg && cfg.templates && cfg.templates.eve;
  if (!env.SOLAPI_API_KEY || !env.SOLAPI_API_SECRET) miss.push('솔라피 열쇠(Netlify 환경변수 SOLAPI_API_KEY · SOLAPI_API_SECRET)');
  if (!env.SUPABASE_SERVICE_ROLE_KEY) miss.push('서버 장부 열쇠(SUPABASE_SERVICE_ROLE_KEY)');
  if (!cfg || !/^KA01PF/.test(String(cfg.pfId || ''))) miss.push('카카오톡 채널 번호(config/alimtalk.json pfId · KA01PF…)');
  if (!T || !/^KA01TP/.test(String(T.templateId || ''))) miss.push('카카오 검수를 통과한 틀 번호(config/alimtalk.json eve.templateId · KA01TP…)');
  if (hasTable === false) miss.push('보낸 장부 표(alimtalk_sends · migration_91_alimtalk.sql)');
  return { ok: miss.length === 0, miss: miss };
}

/* ── 누구에게 무엇을 — <b>순수 계산</b> (서버를 안 부름 · 점검이 그대로 잽니다) ─────────
   owners : [{ id, name, alim:{ on, off:[db id] } }]   — 켠 사람만 넘어와도, 다 넘어와도 같음
   rows   : 배정 DB 줄 [{ id, assigned_to, phone, stage, next_appt, next_appt_place }]
   sent   : 이미 장부에 있는 열쇠 { 'db:kind:appt' : 1 }
   돌려줌 : { send:[{ key, db, owner, to, variables }], skip:[{ db, why }] } */
function plan(o) {
  const now = o.now == null ? Date.now() : o.now;
  const R = tomorrowRange(now), cap = Math.max(0, o.cap == null ? 300 : o.cap);
  const on = {};
  (o.owners || []).forEach(function (w) {
    const a = w && w.alim;
    if (w && w.id && a && (a.on === 1 || a.on === true)) on[w.id] = { name: clean(w.name, 20), off: Array.isArray(a.off) ? a.off.map(String) : [] };
  });
  const send = [], skip = [], seen = {};
  (o.rows || []).forEach(function (r) {
    if (!r || !r.id) return;
    const w = on[r.assigned_to];
    if (!w) return;                                                    /* 안 켠 사람의 고객 — 셈에도 안 넣음 */
    const t = Date.parse(r.next_appt);
    if (!isFinite(t) || t < Date.parse(R.from) || t >= Date.parse(R.to)) return;   /* 내일 약속만 */
    if (SKIP_STAGE[String(r.stage || '')]) { skip.push({ db: r.id, why: '거절' }); return; }
    if (w.off.indexOf(String(r.id)) >= 0) { skip.push({ db: r.id, why: '설계사가 뺌' }); return; }
    const to = digits(r.phone);
    if (!/^01[016789]\d{7,8}$/.test(to)) { skip.push({ db: r.id, why: '휴대폰 번호 아님' }); return; }
    if (!w.name) { skip.push({ db: r.id, why: '설계사 이름 없음' }); return; }
    const key = r.id + ':eve:' + new Date(t).toISOString();
    if ((o.sent && o.sent[key]) || seen[key]) { skip.push({ db: r.id, why: '이미 보냄' }); return; }
    if (send.length >= cap) { skip.push({ db: r.id, why: '하루 상한' }); return; }
    seen[key] = 1;
    send.push({ key: key, db: r.id, owner: r.assigned_to, appt: new Date(t).toISOString(), to: to,
      variables: { '#{설계사}': w.name, '#{일시}': whenText(r.next_appt), '#{장소}': clean(r.next_appt_place, 40) || '정해지는 대로 다시 알려 드리겠습니다' } });
  });
  return { send: send, skip: skip, range: R };
}

/* 솔라피 한 통의 꼴 — 알림톡 · 문자로 바꿔 보내지 않음 */
function solapiMsg(m, cfg) {
  return { to: m.to, kakaoOptions: { pfId: cfg.pfId, templateId: cfg.templates.eve.templateId, variables: m.variables, disableSms: true } };
}
function solapiAuth(key, secret) {
  const date = new Date().toISOString(), salt = crypto.randomBytes(32).toString('hex');
  const sig = crypto.createHmac('sha256', secret).update(date + salt).digest('hex');
  return 'HMAC-SHA256 apiKey=' + key + ', date=' + date + ', salt=' + salt + ', signature=' + sig;
}

/* ── 서버 장부 ───────────────────────────────────────────────── */
function sbOf(env, fetchFn) {
  const URL = env.SUPABASE_URL || DEFAULT_SUPABASE_URL, KEY = env.SUPABASE_SERVICE_ROLE_KEY;
  return async function sb(p, opts) {
    const r = await fetchFn(URL + '/rest/v1/' + p, Object.assign({ headers: { apikey: KEY, Authorization: 'Bearer ' + KEY,
      'Content-Type': 'application/json', Prefer: 'return=representation' } }, opts || {}));
    const t = await r.text();
    let j = null; try { j = JSON.parse(t); } catch (e) {}
    return { ok: r.ok, status: r.status, json: j, text: t };
  };
}
/* 켠 사람들 — <b>kv.alim 한 칸만</b> 읽습니다 (9) */
async function ownersOn(sb) {
  const r = await sb('user_prefs?select=owner_id,alim:kv->alim&kv->alim->>on=eq.1');
  if (!r.ok || !Array.isArray(r.json)) return null;
  const ids = r.json.map(function (x) { return x.owner_id; }).filter(Boolean);
  if (!ids.length) return [];
  const p = await sb('profiles?select=id,name&id=in.(' + ids.join(',') + ')');
  const nm = {}; (p.ok && Array.isArray(p.json) ? p.json : []).forEach(function (x) { nm[x.id] = x.name || ''; });
  return r.json.map(function (x) { return { id: x.owner_id, name: nm[x.owner_id] || '', alim: x.alim || {} }; });
}
async function tableOk(sb) { const r = await sb(SENDS + '?select=id&limit=1'); return r.ok; }

/* ── 한 판 돌리기 — 예약 함수가 부릅니다. dry 면 보내지 않고 셈만 ───────────── */
async function run(opt) {
  const env = opt.env || process.env, fetchFn = opt.fetch || fetch, now = opt.now == null ? Date.now() : opt.now;
  const cfg = opt.cfg || cfgRead();
  const out = { ok: false, sent: 0, failed: 0, planned: 0, skipped: [], reason: '' };
  if (!env.SUPABASE_SERVICE_ROLE_KEY) { out.reason = '서버 장부 열쇠가 없습니다'; return out; }
  const sb = sbOf(env, fetchFn);
  const hasTable = await tableOk(sb);
  const rd = readiness(cfg, env, hasTable);
  const h = kstHour(now);
  if (h >= NIGHT_FROM || h < NIGHT_TO) { out.reason = '밤에는 안 보냅니다'; return out; }
  const owners = await ownersOn(sb);
  if (owners === null) { out.reason = '설계사 설정을 못 읽었습니다 — 한 통도 안 보냅니다'; return out; }
  if (!owners.length) { out.ok = true; out.reason = '켠 설계사가 없습니다'; return out; }
  const R = tomorrowRange(now);
  const rs = await sb('dbs?select=id,assigned_to,phone,stage,next_appt,next_appt_place&next_appt=gte.' + encodeURIComponent(R.from) +
    '&next_appt=lt.' + encodeURIComponent(R.to) + '&assigned_to=in.(' + owners.map(function (w) { return w.id; }).join(',') + ')');
  if (!rs.ok || !Array.isArray(rs.json)) { out.reason = '약속을 못 읽었습니다 — 한 통도 안 보냅니다'; return out; }
  const sent = {};
  if (hasTable) {
    const ids = rs.json.map(function (r) { return r.id; });
    if (ids.length) {
      const s = await sb(SENDS + '?select=db_id,kind,appt_at&kind=eq.eve&db_id=in.(' + ids.join(',') + ')');
      if (!s.ok) { out.reason = '보낸 장부를 못 읽었습니다 — 두 번 갈 수 있어 안 보냅니다'; return out; }
      (s.json || []).forEach(function (x) { sent[x.db_id + ':' + x.kind + ':' + new Date(x.appt_at).toISOString()] = 1; });
    }
  }
  const P = plan({ owners: owners, rows: rs.json, sent: sent, now: now, cap: (cfg && cfg.dailyCap) || 300 });
  out.planned = P.send.length; out.skipped = P.skip;
  if (!rd.ok) { out.reason = '아직 안 켜졌습니다 — ' + rd.miss.join(' · '); return out; }
  if (opt.dry) { out.ok = true; out.reason = '미리보기'; return out; }
  if (!P.send.length) { out.ok = true; return out; }
  /* 장부에 먼저 한 줄씩 찜 — 같은 열쇠가 이미 있으면 그 줄은 안 돌아옴(두 번 안 보냄) */
  const claim = await sb(SENDS + '?on_conflict=db_id,kind,appt_at', { method: 'POST',
    headers: { apikey: env.SUPABASE_SERVICE_ROLE_KEY, Authorization: 'Bearer ' + env.SUPABASE_SERVICE_ROLE_KEY, 'Content-Type': 'application/json',
      Prefer: 'resolution=ignore-duplicates,return=representation' },
    body: JSON.stringify(P.send.map(function (m) { return { owner_id: m.owner, db_id: m.db, kind: 'eve', appt_at: m.appt, status: 'claim' }; })) });
  if (!claim.ok || !Array.isArray(claim.json)) { out.reason = '보낸 장부에 못 적었습니다 — 안 보냅니다'; return out; }
  const got = {}; claim.json.forEach(function (x) { got[x.db_id + ':' + x.kind + ':' + new Date(x.appt_at).toISOString()] = x.id; });
  const go = P.send.filter(function (m) { return got[m.key]; });
  if (!go.length) { out.ok = true; return out; }
  let res, txt = '';
  try {
    res = await fetchFn(SOLAPI_URL, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: solapiAuth(env.SOLAPI_API_KEY, env.SOLAPI_API_SECRET) },
      body: JSON.stringify({ messages: go.map(function (m) { return solapiMsg(m, cfg); }) }) });
    txt = await res.text();
  } catch (e) { res = { ok: false }; txt = String((e && e.message) || e); }
  let j = null; try { j = JSON.parse(txt); } catch (e) {}
  const okN = res.ok ? ((j && j.groupInfo && j.groupInfo.count && j.groupInfo.count.registeredSuccess) || go.length) : 0;
  out.sent = okN; out.failed = go.length - okN; out.ok = !!res.ok;
  if (!res.ok) out.reason = '솔라피가 거절했습니다 — ' + clean(txt, 200);
  await sb(SENDS + '?id=in.(' + go.map(function (m) { return got[m.key]; }).join(',') + ')', { method: 'PATCH',
    body: JSON.stringify({ status: res.ok ? 'sent' : 'fail', note: res.ok ? '' : clean(txt, 300) }) });
  return out;
}

module.exports = { cfgRead, readiness, plan, run, whenText, tomorrowRange, kstHour, solapiMsg, ownersOn, tableOk, sbOf, SENDS, NIGHT_FROM, NIGHT_TO };
