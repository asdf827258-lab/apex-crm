/* ══ 📣 알림톡 — <b>지금 어떤가</b>만 답하는 자리 (판 X898) ══════════════════════
 *
 * 600클럽 화면이 열릴 때 <b>한 번</b> 부릅니다(되풀이 안 함 · 7번). 보내는 일은 하지 않습니다 —
 * 보내는 것은 예약 함수 alimtalk-cron 하나뿐입니다(저녁 6시). 규칙은 scripts/alim-core.js 한 곳 (5번).
 *
 * 돌려주는 것 (부른 사람 <b>본인 것만</b>):
 *   ready / miss  — 다 갖춰졌나 · 모자란 것의 이름 (화면이 그대로 적음)
 *   on            — 이 사람이 켰나 (kv.alim.on — 화면이 이미 아는 값이지만 서버가 읽은 값으로 한 번 더)
 *   plan          — 오늘 저녁 6시에 갈 분(배정 줄 번호 · 일시 글) · 안 갈 분과 까닭. 이름 · 번호는 안 돌려줌
 *   sentToday     — 오늘 이 사람 고객께 실제로 간 수
 * 로그인한 사람만 (앱이 보낸 Supabase 토큰을 서버에서 다시 확인 — recruit-sms 와 같은 꼴).
 */
const A = require('../../scripts/alim-core.js');

exports.handler = async function (event) {
  const head = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': process.env.ALLOWED_ORIGIN || '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, Authorization' };
  const send = (code, o) => ({ statusCode: code, headers: head, body: JSON.stringify(o) });
  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers: head, body: '' };
  if (event.httpMethod !== 'POST') return send(405, { ok: false, message: 'POST만 받습니다' });

  const env = process.env, cfg = A.cfgRead();
  if (!env.SUPABASE_SERVICE_ROLE_KEY) {
    const rd = A.readiness(cfg, env, null);
    return send(200, { ok: true, ready: false, miss: rd.miss, on: null, plan: null, sentToday: null });
  }
  const token = String((event.headers && (event.headers.authorization || event.headers.Authorization)) || '').replace(/^Bearer\s+/i, '').trim();
  if (!token) return send(401, { ok: false, message: '로그인이 필요합니다' });
  const URL = env.SUPABASE_URL || 'https://miakdhxtqofpndtlyzxa.supabase.co';
  let me = null;
  try {
    const w = await fetch(URL + '/auth/v1/user', { headers: { apikey: env.SUPABASE_SERVICE_ROLE_KEY, Authorization: 'Bearer ' + token } });
    if (w.ok) me = await w.json();
  } catch (e) {}
  if (!me || !me.id) return send(401, { ok: false, message: '로그인 정보를 확인할 수 없습니다' });

  const sb = A.sbOf(env, fetch);
  const hasTable = await A.tableOk(sb);
  const rd = A.readiness(cfg, env, hasTable);
  /* 내 설정 — kv.alim 한 칸만 */
  const pr = await sb('user_prefs?select=alim:kv->alim&owner_id=eq.' + me.id);
  const alim = (pr.ok && Array.isArray(pr.json) && pr.json[0] && pr.json[0].alim) || {};
  const on = alim.on === 1 || alim.on === true;
  const nm = await sb('profiles?select=name&id=eq.' + me.id);
  const name = (nm.ok && Array.isArray(nm.json) && nm.json[0] && nm.json[0].name) || '';
  const R = A.tomorrowRange();
  const rs = await sb('dbs?select=id,assigned_to,phone,stage,next_appt,next_appt_place&assigned_to=eq.' + me.id +
    '&next_appt=gte.' + encodeURIComponent(R.from) + '&next_appt=lt.' + encodeURIComponent(R.to));
  let plan = null, sentToday = null;
  if (rs.ok && Array.isArray(rs.json)) {
    const sent = {};
    if (hasTable && rs.json.length) {
      const s = await sb(A.SENDS + '?select=db_id,kind,appt_at&kind=eq.eve&db_id=in.(' + rs.json.map(r => r.id).join(',') + ')');
      (s.ok && Array.isArray(s.json) ? s.json : []).forEach(x => { sent[x.db_id + ':' + x.kind + ':' + new Date(x.appt_at).toISOString()] = 1; });
    }
    /* 켜지 않았어도 「켜면 누가 가나」 를 보여 주려고 on 으로 셉니다 — 화면은 on 을 따로 받습니다 */
    const P = A.plan({ owners: [{ id: me.id, name: name, alim: { on: 1, off: alim.off || [] } }], rows: rs.json, sent: sent, cap: (cfg && cfg.dailyCap) || 300 });
    plan = { go: P.send.map(m => ({ db: m.db, when: m.variables['#{일시}'] })), skip: P.skip, ymd: R.ymd };
  }
  if (hasTable) {
    const k = new Date(Date.now() + 9 * 3600000), d0 = new Date(Date.UTC(k.getUTCFullYear(), k.getUTCMonth(), k.getUTCDate()) - 9 * 3600000).toISOString();
    const c = await sb(A.SENDS + '?select=id&status=eq.sent&owner_id=eq.' + me.id + '&created_at=gte.' + encodeURIComponent(d0));
    sentToday = (c.ok && Array.isArray(c.json)) ? c.json.length : null;
  }
  return send(200, { ok: true, ready: rd.ok, miss: rd.miss, on: on, name: !!name, plan: plan, sentToday: sentToday,
    hourKst: (cfg && cfg.sendHourKst) || 18, body: (cfg && cfg.templates && cfg.templates.eve && cfg.templates.eve.body) || '' });
};
