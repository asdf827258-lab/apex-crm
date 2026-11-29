/* ══ 🟢 네이버 캘린더 ↔ CRM 「내 캘린더」 — <b>30분마다 깨어나는 자리</b> (판 X616) ══════
 *
 * netlify.toml 이 매시 10분 · 40분에 부릅니다(약속 알람 0 · 30분과 안 겹치게).
 * 하는 일은 scripts/naver-core.js syncOnce 한 번 — 무엇을 어떻게 주고받는지는 거기 한 곳에 있습니다 (5번).
 *
 * ★ 설정 전이면 아무것도 안 합니다 — NAVER_CAL_ID · NAVER_CAL_PW · NAVER_CAL_OWNER 가 다 있어야 돕니다.
 * ★ 장부는 서버 열쇠(service role)로만 읽고 씁니다. 앱으로 나가는 것은 본인 칸(apex_user_kv) 하나.
 * ★ 예약 전용 — Netlify 는 예약 함수를 HTTP 로 못 부르게 막습니다(403).
 * ★ 못 하면 칸에 err 를 남기고 앞 판 목록은 그대로 둡니다 — 빈 목록으로 덮지 않습니다 (1번).
 */
const N = require('../../scripts/naver-core.js');

const SB_URL = process.env.SUPABASE_URL || 'https://miakdhxtqofpndtlyzxa.supabase.co';
const SB_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const JSON_HEAD = { 'Content-Type': 'application/json; charset=utf-8' };

async function sb(path, opts) {
  const o = opts || {};
  const r = await fetch(SB_URL + '/rest/v1/' + path, {
    method: o.method || 'GET',
    headers: Object.assign({ apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' }, o.headers || {}),
    body: o.body
  });
  const t = await r.text();
  let j = null; try { j = JSON.parse(t); } catch (e) { j = null; }
  return { ok: r.ok, status: r.status, text: t, json: j };
}
async function kvGet(owner, k) {
  const r = await sb('apex_user_kv?user_id=eq.' + owner + '&k=eq.' + k + '&select=v');
  if (!r.ok || !Array.isArray(r.json)) throw new Error('칸을 못 읽었어요(' + r.status + ')');
  if (!r.json.length) return null;
  try { return JSON.parse(r.json[0].v); } catch (e) { return null; }
}
async function kvPut(owner, k, obj) {
  const r = await sb('apex_user_kv?on_conflict=user_id,k', {
    method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
    body: JSON.stringify({ user_id: owner, k: k, v: JSON.stringify(obj), updated_at: new Date().toISOString() })
  });
  if (!r.ok) throw new Error('칸에 못 적었어요(' + r.status + ')');
}

exports.handler = async function () {
  const started = Date.now();
  const id = process.env.NAVER_CAL_ID || '', pw = process.env.NAVER_CAL_PW || '', owner = process.env.NAVER_CAL_OWNER || '';
  const say = o => ({ statusCode: 200, headers: JSON_HEAD, body: JSON.stringify(o) });
  if (!SB_KEY) return say({ ok: false, reason: '서버 열쇠(SUPABASE_SERVICE_ROLE_KEY)가 없어요' });
  if (!id || !pw || !/^[0-9a-f-]{36}$/i.test(owner)) return say({ ok: false, reason: '네이버 연동 설정 전 — NAVER_CAL_ID · NAVER_CAL_PW · NAVER_CAL_OWNER 를 넣어 주세요' });
  let M = null; try { M = require('../../app/promise-rule.js'); } catch (e) { M = null; }
  if (!M || !M.maskName) return say({ ok: false, reason: 'promise-rule.js(이름 가리기)를 못 읽어 보내지 않았어요' });   /* 가리기 없이는 안 보냄 (3번) */
  const today = N.kstYmd();
  let prev = null;
  try { prev = await kvGet(owner, N.KV_ITEMS); } catch (e) { prev = null; }
  try {
    const state = (await kvGet(owner, N.KV_STATE)) || {};
    const [p, d] = await Promise.all([
      sb('my_plans?owner_id=eq.' + owner + '&d=gte.' + N.addDays(today, -1) + '&d=lte.' + N.addDays(today, N.AHEAD_DAYS) + '&select=id,d,hm,t&limit=500'),
      sb('dbs?assigned_to=eq.' + owner + '&select=id,customer_name,region,next_appt&limit=3000')
    ]);
    if (!p.ok || !Array.isArray(p.json) || !d.ok || !Array.isArray(d.json)) throw new Error('CRM 장부를 못 읽었어요');
    let calls = [];
    const ids = d.json.map(x => x.id);
    for (let i = 0; i < ids.length; i += 150) {
      const c = await sb('calls?db_id=in.(' + ids.slice(i, i + 150).join(',') + ')&appointment_at=gte.' + today + '&select=db_id,appointment_at&limit=3000');
      if (!c.ok || !Array.isArray(c.json)) throw new Error('통화 기록을 못 읽었어요');
      calls = calls.concat(c.json);
    }
    const dav = N.client(id, pw, (u, o) => fetch(u, o), started + 24000);
    const out = await N.syncOnce({
      dav: dav, today: today, state: state, M: M,
      plans: p.json, appts: N.apptsFrom(d.json, calls),
      pull: (process.env.NAVER_CAL_PULL || '').split(',').map(s => s.trim()).filter(Boolean),
      push: (process.env.NAVER_CAL_PUSH || '').trim() || null
    });
    await kvPut(owner, N.KV_STATE, out.state);
    await kvPut(owner, N.KV_ITEMS, { at: new Date().toISOString(), ok: true, items: out.items, report: out.report });
    return say(Object.assign({ ok: true, ms: Date.now() - started }, out.report));
  } catch (e) {
    const msg = String((e && e.message) || e).slice(0, 160);
    /* 앞 판 목록은 그대로 두고 까닭만 적음 — 빈 목록으로 덮지 않음 */
    try { await kvPut(owner, N.KV_ITEMS, Object.assign({}, prev || { items: [] }, { ok: false, err: msg, errAt: new Date().toISOString() })); } catch (e2) {}
    return say({ ok: false, reason: msg });
  }
};
