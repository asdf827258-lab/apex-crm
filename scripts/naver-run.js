/* ══ 🟢 네이버 동기화 — <b>한 판을 돌리는 자리 한 곳</b> (판 X635) ═════════════════
 *
 * 두 군데서 부릅니다 — 길은 하나입니다 (5번).
 *   netlify/functions/naver-sync.js   30분마다(매시 10 · 40분) — 받기 + 보내기 전부
 *   netlify/functions/todo-naver.js   「📋 APEX 할 일」 앱이 저장 직후 — 할 일만 보내기(몇 초)
 *
 * ★ 열쇠는 환경변수에만: NAVER_CAL_ID · NAVER_CAL_PW(애플리케이션 비밀번호) · NAVER_CAL_OWNER(CRM 사용자 id)
 *   (선택) NAVER_CAL_PUSH 보낼 달력 · NAVER_CAL_PULL 읽을 달력(쉼표) — 기본 「개인 스케줄」
 * ★ 장부는 서버 열쇠(service role)로만. 앱으로 나가는 것은 본인 칸(apex_user_kv) 둘뿐.
 * ★ 못 하면 앞 판 목록은 그대로 두고 까닭만 적습니다 (1번).
 */
'use strict';
const N = require('./naver-core.js');

const SB_URL = process.env.SUPABASE_URL || 'https://miakdhxtqofpndtlyzxa.supabase.co';
const SB_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const TODO_KEY = 'apex_biseo_todos_v1';     /* 할 일 앱 · 카톡 비서와 같은 칸 */

function cfg() {
  return {
    id: process.env.NAVER_CAL_ID || '', pw: process.env.NAVER_CAL_PW || '', owner: process.env.NAVER_CAL_OWNER || '',
    push: (process.env.NAVER_CAL_PUSH || '').trim() || null,
    pull: (process.env.NAVER_CAL_PULL || '').split(',').map(s => s.trim()).filter(Boolean)
  };
}
function notReady(c) {
  if (!SB_KEY) return '서버 열쇠(SUPABASE_SERVICE_ROLE_KEY)가 없어요';
  if (!c.id || !c.pw || !/^[0-9a-f-]{36}$/i.test(c.owner)) return '네이버 연동 설정 전 — NAVER_CAL_ID · NAVER_CAL_PW · NAVER_CAL_OWNER 를 넣어 주세요';
  return '';
}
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
/* 칸 읽기 — {has:false} 없음 · {has:true, v} 읽음 · {has:true, bad:true} 깨짐 (없음과 깨짐을 가름 · 1번) */
async function kvRaw(owner, k) {
  const r = await sb('apex_user_kv?user_id=eq.' + owner + '&k=eq.' + k + '&select=v');
  if (!r.ok || !Array.isArray(r.json)) throw new Error('칸을 못 읽었어요(' + r.status + ')');
  if (!r.json.length) return { has: false };
  try { return { has: true, v: JSON.parse(r.json[0].v) }; } catch (e) { return { has: true, bad: true }; }
}
async function kvPut(owner, k, obj) {
  const r = await sb('apex_user_kv?on_conflict=user_id,k', {
    method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
    body: JSON.stringify({ user_id: owner, k: k, v: JSON.stringify(obj), updated_at: new Date().toISOString() })
  });
  if (!r.ok) throw new Error('칸에 못 적었어요(' + r.status + ')');
}
/* 할 일 목록 — 칸이 없으면 [] · 깨졌거나 못 읽으면 null(할 일 일정은 안 지움) */
async function todosOf(owner) {
  try {
    const k = await kvRaw(owner, TODO_KEY);
    if (!k.has) return [];
    if (k.bad || !k.v || !Array.isArray(k.v.todos)) return null;
    return k.v.todos;
  } catch (e) { return null; }
}

/* ✓ 돌려받기 (판 X636) — 네이버에서 ✓ 를 붙인 할 일을 「끝냄」 으로. 칸을 <b>다시</b> 읽어(그사이 앱이 고쳤을 수 있음)
   그 id 만 바꾸고 다른 칸(nvDone · inbox · 다른 할 일)은 그대로 둡니다. 이미 끝낸 것 · 못 읽은 칸은 안 건드림 (1번). */
async function markDone(owner, ids) {
  const k = await kvRaw(owner, TODO_KEY);
  if (!k.has || k.bad || !k.v || !Array.isArray(k.v.todos)) return 0;
  const want = {}; (ids || []).forEach(i => { want[i] = 1; });
  const at = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 16);   /* 할 일 앱과 같은 꼴(한국 시각 YYYY-MM-DDTHH:MM) */
  let n = 0;
  k.v.todos.forEach(t => {
    const id = String((t && t.id) || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40);
    if (t && !t.done && want[id]) { t.done = true; t.doneAt = at; t.doneFrom = 'naver'; n++; }
  });
  if (!n) return 0;
  k.v.updated = new Date().toISOString(); k.v.by = 'naver-sync';
  await kvPut(owner, TODO_KEY, k.v);
  return n;
}

/* 👥 팀원 몫 (판 X1015 · 사장님 고름 2026-12-17 「제목에 이름 들면 그 팀원」) — 사장님 네이버 줄 가운데
   팀원 이름이 든 줄만 <b>그 팀원 본인 칸</b>(apex_user_kv · 같은 이름 apex_naver_cal_v1 · src:'team')에 적습니다.
   ★ 누가 누구 것인지는 app/naver-rule.js(NVR.split) 한 곳.
   ★ 팀원이 따로 적어 둔 칸(src 가 team 이 아닌 것)은 안 덮습니다. 오늘 몫이 없어진 팀원은 빈 목록으로 비웁니다(지난 줄이 남지 않게).
   ★ 못 하면 사장님 동기화는 그대로 — 까닭만 report.errs 에 (1번). */
async function shareTeam(owner, items) {
  let V = null; try { V = require('../app/naver-rule.js'); } catch (e) { V = null; }
  if (!V) return { ok: false, reason: 'naver-rule.js 를 못 읽었어요' };
  const [pp, kv] = await Promise.all([
    sb('profiles?select=id,name,active&limit=2000'),
    sb('apex_user_kv?k=eq.' + N.KV_ITEMS + '&select=user_id,v&limit=2000')
  ]);
  if (!pp.ok || !Array.isArray(pp.json) || !kv.ok || !Array.isArray(kv.json)) return { ok: false, reason: '팀 명단을 못 읽었어요' };
  const S = V.split(items, pp.json, owner), had = {}, mineOwn = {};
  kv.json.forEach(r => { if (!r || r.user_id === owner) return; const d = V.parse(r.v); if (d && d.src === 'team') had[r.user_id] = 1; else mineOwn[r.user_id] = 1; });
  const at = new Date().toISOString();
  let put = 0, cleared = 0, kept = 0;
  const ids = Object.keys(S.mine).concat(Object.keys(had)).filter((x, i, a) => a.indexOf(x) === i);
  for (const id of ids) {
    if (mineOwn[id]) { kept++; continue; }
    const L = S.mine[id] || [];
    await kvPut(id, N.KV_ITEMS, { at: at, ok: true, src: 'team', items: L });
    if (L.length) put++; else cleared++;
  }
  return { ok: true, members: put, cleared: cleared, kept: kept, dup: S.dup.length };
}

/* mode: 'full'(30분 판) · 'todo'(할 일 앱 저장 직후 — 받기 없이 할 일만) */
async function runSync(mode, started, fetchFn) {
  const c = cfg(), bad = notReady(c);
  if (bad) return { ok: false, reason: bad };
  let M = null; try { M = require('../app/promise-rule.js'); } catch (e) { M = null; }
  if (!M || !M.maskName) return { ok: false, reason: 'promise-rule.js(이름 가리기)를 못 읽어 보내지 않았어요' };   /* 가리기 없이는 안 보냄 (3번) */
  const today = N.kstYmd(), owner = c.owner, f = fetchFn || ((u, o) => fetch(u, o));
  let prev = null;
  try { const p = await kvRaw(owner, N.KV_ITEMS); prev = p.has && !p.bad ? p.v : null; } catch (e) { prev = null; }
  try {
    const st0 = await kvRaw(owner, N.KV_STATE);
    const state = st0.has && !st0.bad && st0.v ? st0.v : {};
    const todos = await todosOf(owner);
    let plans = [], appts = [];
    if (mode !== 'todo') {
      const [p, d] = await Promise.all([
        sb('my_plans?owner_id=eq.' + owner + '&d=gte.' + N.addDays(today, -1) + '&d=lte.' + N.addDays(today, N.AHEAD_DAYS) + '&select=id,d,hm,t&limit=500'),
        sb('dbs?assigned_to=eq.' + owner + '&select=id,customer_name,region,next_appt&limit=3000')
      ]);
      if (!p.ok || !Array.isArray(p.json) || !d.ok || !Array.isArray(d.json)) throw new Error('CRM 장부를 못 읽었어요');
      let calls = [];
      const ids = d.json.map(x => x.id);
      for (let i = 0; i < ids.length; i += 150) {
        const r = await sb('calls?db_id=in.(' + ids.slice(i, i + 150).join(',') + ')&appointment_at=gte.' + today + '&select=db_id,appointment_at&limit=3000');
        if (!r.ok || !Array.isArray(r.json)) throw new Error('통화 기록을 못 읽었어요');
        calls = calls.concat(r.json);
      }
      plans = p.json; appts = N.apptsFrom(d.json, calls);
    }
    const dav = N.client(c.id, c.pw, f, started + (mode === 'todo' ? 8500 : 24000));
    const out = await N.syncOnce({
      dav: dav, today: today, state: state, M: M, plans: plans, appts: appts, todos: todos,
      pull: c.pull, push: c.push,
      noPull: mode === 'todo', only: mode === 'todo' ? N.TODO_PRE : null
    });
    let doneBack = 0;
    if (mode !== 'todo' && out.report.doneBack && out.report.doneBack.length) {
      try { doneBack = await markDone(owner, out.report.doneBack); } catch (e) { out.report.errs.push('✓ 돌려받기를 못 적었어요'); }
    }
    out.report.doneBackN = doneBack;
    await kvPut(owner, N.KV_STATE, out.state);
    if (mode !== 'todo') await kvPut(owner, N.KV_ITEMS, { at: new Date().toISOString(), ok: true, items: out.items, report: out.report });
    if (mode !== 'todo') { try { out.report.team = await shareTeam(owner, out.items); } catch (e) { out.report.errs.push('팀원 몫을 못 적었어요'); } }
    return Object.assign({ ok: true, mode: mode, todos: todos == null ? '못 읽음' : todos.length, ms: Date.now() - started }, out.report);
  } catch (e) {
    const msg = String((e && e.message) || e).slice(0, 160);
    /* 앞 판 목록은 그대로 두고 까닭만 적음 — 빈 목록으로 덮지 않음 */
    if (mode !== 'todo') { try { await kvPut(owner, N.KV_ITEMS, Object.assign({}, prev || { items: [] }, { ok: false, err: msg, errAt: new Date().toISOString() })); } catch (e2) {} }
    return { ok: false, mode: mode, reason: msg };
  }
}

module.exports = { runSync, cfg, notReady, todosOf, markDone, shareTeam, TODO_KEY };
