/* ═══════════════════════════════════════════════════════════
   check-activity.js — 👥 <b>활동 없는 팀원</b>이 EM 할 일 칸 · 아침 알림에 가나 (판 X725)

   사업단장 말씀 (2026-12-04) — 「EM 한테도 이거 뜨게하고, 애들 활동량도 체크해서 알릴수 있도록 해」.
   고른 답: EM = 지점장·팀장들 · 알림 = 위젯 할 일 줄 + 아침 폰 알림.

     [1] ★★ 세는 법 — 가짜 장부로 plan 을 실제로 돌림: 7일 통화 · 오늘~7일 약속 · 자기 팀(team_members)만 ·
            본인·admin·쉬는 사람·시험 계정 빼고 · 팀 없는 EM 은 건너뜀 · admin 은 EM 아님
     [2] ★★ 줄 모양 — 「[팀] 활동 없는 팀원 n명 챙기기 — 이름…」 · 업무지원 · from crm · 오늘 · prio 1 ·
            src 에는 숫자만(고객 이름 0)
     [3] ★★ 갈아 끼우기 — 안 끝난 from:'crm' 만 지움 · 끝낸 줄 · 다른 줄 · 칸의 다른 값은 그대로 · 모르는 모양은 안 건드림
     [4] ★★ 서버 쓰기 — 가짜 서버로 activityRun 을 실제로 돌림: 읽은 updated_at 그대로일 때만 PATCH ·
            그 사이 바뀌면(0줄) 다시 읽어 얹음 · 칸 없는 EM 은 새로 · 넣을 게 없으면 칸을 안 만듦
     [5] ★  아침 알림 — act 가 있으면 아침 조회에 한 줄 · 약속이 없어도 이 줄만으로 · promise-cron 은 8:00 판에만 먼저 부름
     [6] ★  위젯 📅 내 일정 — apex_naver_cal_v1 을 읽기만 · 오늘·내일 · 우리가 넣은 줄(apexcrm- · biseo-) 뺌 · 칸 없으면 안 그림
     [7] ★  되돌림 — 아래를 망가뜨리면 이 자가 웁니다 (8번)
   ═══════════════════════════════════════════════════════════ */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = p => fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const RULE = rd('app/activity-rule.js'), CORE = rd('scripts/push-core.js'), CRON = rd('netlify/functions/promise-cron.js');
const TOML = rd('netlify.toml'), W = rd('app/todo-widget.html'), PRULE = rd('app/promise-rule.js');

function load(src) { const box = { module: { exports: {} } }; vm.runInNewContext(src, box); return box.module.exports; }
const TODAY = '2026-12-04', NOW = Date.parse('2026-12-04T08:00:00+09:00');
const FAKE = {
  profiles: [
    { id: 'L1', name: '지점장갑', role: 'leader' }, { id: 'B1', name: '지점장을', role: 'branch_manager' },
    { id: 'A1', name: '윤시현', role: 'admin' }, { id: 'M1', name: '마스터', role: 'master' },
    { id: 'M2', name: '팀없는마스터', role: 'master' }, { id: 'X1', name: '쉬는팀장', role: 'leader', active: false },
    { id: 'u1', name: '홍길동', role: 'member' }, { id: 'u2', name: '홍길순', role: 'member' },
    { id: 'u3', name: '홍갑돌', role: 'member' }, { id: 'u4', name: '홍말순', role: 'member', active: false },
    { id: 'u5', name: '홍두깨', role: 'member' }
  ],
  teams: [{ id: 't1', name: '갑지점' }, { id: 't2', name: '을지점' }],
  team_members: [
    { team_id: 't1', member_id: 'L1' }, { team_id: 't1', member_id: 'u1' }, { team_id: 't1', member_id: 'u2' },
    { team_id: 't1', member_id: 'A1' }, { team_id: 't1', member_id: 'M1' }, { team_id: 't1', member_id: 'X1' },
    { team_id: 't2', member_id: 'B1' }, { team_id: 't2', member_id: 'u3' }, { team_id: 't2', member_id: 'u4' }, { team_id: 't2', member_id: 'u5' }
  ],
  calls: [
    { created_by: 'u2', call_at: '2026-12-02T02:00:00Z', appointment_at: null, customer_name: '임꺽정' },     /* 통화 1 */
    { created_by: 'u1', call_at: '2026-11-20T02:00:00Z', appointment_at: null },                          /* 7일 밖 → 0 */
    { created_by: 'u5', call_at: '2026-11-01T02:00:00Z', appointment_at: '2026-12-08T01:00:00Z' },        /* 약속 1 */
    { created_by: 'u3', call_at: null, appointment_at: '2026-12-20T01:00:00Z' }                            /* 7일 밖 → 0 */
  ]
};

function check(ruleSrc) {
  const A = load(ruleSrc), r = {};
  const P = A.plan({ profiles: FAKE.profiles, teams: FAKE.teams, members: FAKE.team_members, calls: FAKE.calls, today: TODAY, nowMs: NOW });
  const by = {}; P.rows.forEach(x => { by[x.emId + '/' + x.teamId] = x; });
  const g = by['L1/t1'], b = by['B1/t2'], m = by['M1/t1'];
  r.lead = !!g && JSON.stringify(g.none) === JSON.stringify(['홍길동']) && g.has.length === 1 && g.has[0].name === '홍길순' && g.has[0].calls === 1;
  r.excl = !!g && g.none.concat(g.has.map(x => x.name)).every(n => ['윤시현', '쉬는팀장', '지점장갑'].indexOf(n) < 0);
  r.bm = !!b && JSON.stringify(b.none) === JSON.stringify(['홍갑돌']) && b.has.length === 1 && b.has[0].appts === 1;
  r.master = !!m && JSON.stringify(m.none) === JSON.stringify(['홍길동']);
  r.noAdmin = !P.rows.some(x => x.emId === 'A1') && !P.rows.some(x => x.emId === 'X1');
  r.skip = P.skipped.indexOf('팀없는마스터') >= 0 && !P.rows.some(x => x.emId === 'M2');
  const it = A.itemFor(g, TODAY);
  r.item = !!it && it.text === '[갑지점] 활동 없는 팀원 1명 챙기기 — 홍길동' && it.cat === '업무지원' && it.from === 'crm' && it.due === TODAY && it.prio === 1;
  r.src = !!it && /^7일 통화 0 · 약속 0 \/ 통화 있는 사람: 홍길순 통화 1$/.test(it.src) && JSON.stringify(it).indexOf('임꺽정') < 0;
  r.none0 = A.itemFor({ none: [], has: [] }, TODAY) === null;
  const old = { todos: [
    { id: 'a', from: 'crm', done: false, text: '어제 줄' }, { id: 'b', from: 'crm', done: true, text: '끝낸 줄' },
    { id: 'c', from: 'me', done: false, text: 'EM 이 적은 줄' }, { id: 'd', from: 'kakao', done: false, text: '카톡' }
  ], inbox: [{ x: 1 }], keep: 'v' };
  const f = A.merge(JSON.stringify(old), [it]);
  const ids = f ? f.todos.map(t => t.id) : [];
  r.merge = !!f && ids.indexOf('a') < 0 && ['b', 'c', 'd', it.id].every(i => ids.indexOf(i) >= 0) && f.inbox.length === 1 && f.keep === 'v';
  r.merge2 = !!f && A.merge(f, [it]).todos.filter(t => t.id === it.id).length === 1;
  r.weird = A.merge('{깨짐', [it]) === null && A.merge({ todos: 'x' }, [it]) === null && !!A.merge(null, [it]);
  r.line = A.pushLine([g, b]) === '👥 활동 없는 팀원 2명(7일 통화·약속 0) — 홍길동, 홍갑돌' && A.pushLine([]) === '';
  return { r, A, it };
}

/* 가짜 서버 — kv 는 updated_at 이 같은 때만 PATCH 가 줄을 돌려줌 · race 면 첫 PATCH 전에 EM 이 고친 것처럼 바꿈 */
function fakeSb(kv, race) {
  const log = [];
  let n = 0;
  const q = async (p, o) => {
    o = o || {}; log.push((o.method || 'GET') + ' ' + p.split('?')[0]);
    const ok = (j) => ({ ok: true, status: 200, text: JSON.stringify(j), json: j });
    const t = Object.keys(FAKE).find(k => p.indexOf(k + '?') === 0);
    if (t) return ok(FAKE[t]);
    const uid = (/user_id=eq\.([^&]+)/.exec(p) || [])[1];
    if (p.indexOf('apex_user_kv?') === 0 && !o.method) return ok(kv[uid] ? [{ v: kv[uid].v, updated_at: kv[uid].at }] : []);
    if (o.method === 'PATCH') {
      const cond = /updated_at=eq\./.test(p), at = decodeURIComponent((/updated_at=eq\.([^&]+)/.exec(p) || [])[1] || '');
      if (race && race[uid] && !race[uid].done) {     /* 그 사이 EM 이 체크함 */
        race[uid].done = true; const d = JSON.parse(kv[uid].v); d.todos.push({ id: 'em-new', from: 'me', done: false, text: '그 사이 적음' });
        kv[uid] = { v: JSON.stringify(d), at: 'T' + (++n) };
      }
      if (!kv[uid] || (cond && kv[uid].at !== at)) return ok([]);
      kv[uid] = { v: JSON.parse(o.body).v, at: 'T' + (++n) }; return ok([{ user_id: uid }]);
    }
    if (o.method === 'POST') {
      const b = JSON.parse(o.body); if (kv[b.user_id]) return { ok: false, status: 409, text: 'dup', json: null };
      kv[b.user_id] = { v: b.v, at: 'T' + (++n) }; return ok([b]);
    }
    return ok([]);
  };
  return { q, log };
}
function coreOf(coreSrc, ruleSrc, fetchFn) {
  const box = { module: { exports: {} }, process: { env: { SUPABASE_SERVICE_ROLE_KEY: 'x' } }, Buffer, URL, console };
  box.fetch = fetchFn || (async () => ({ ok: true, status: 200, text: async () => '[]' }));
  box.require = (m) => {
    if (m === '../app/activity-rule.js') return load(ruleSrc);
    if (m === '../app/promise-rule.js') { const b = { module: { exports: {} }, window: undefined }; vm.runInNewContext(PRULE, b); return b.module.exports; }
    return require(m);
  };
  vm.runInNewContext(coreSrc, box);
  return box.module.exports;
}
async function serverRun(coreSrc, ruleSrc, kv, race) {
  const P = coreOf(coreSrc, ruleSrc);
  const S = fakeSb(kv, race);
  const r = await P.activityRun({ sb: S.q, today: TODAY, nowMs: NOW });
  return { r, kv, log: S.log };
}
async function pushRun(coreSrc, ruleSrc, act) {
  const DATA = { profiles: FAKE.profiles, teams: FAKE.teams, team_members: FAKE.team_members, team_promises: [] };
  const P = coreOf(coreSrc, ruleSrc, async (u) => {
    const t = Object.keys(DATA).find(k => u.indexOf('/rest/v1/' + k + '?') >= 0);
    const body = JSON.stringify(t ? DATA[t] : []);
    return { ok: true, status: 200, text: async () => body };
  });
  return P.promisePush(8, { dry: true, today: TODAY, act: act });
}

(async () => {
  const C = check(RULE), R = C.r;
  console.log('[1] 세는 법');
  is(R.lead, '지점장 — 자기 팀만 · 7일 밖 통화는 0 · 통화 있는 사람은 따로(홍길순 1)');
  is(R.excl, '본인 · admin · 쉬는 사람은 팀원 목록에서 뺌');
  is(R.bm, '약속은 오늘~7일만(12/20 은 0) · 약속 있는 사람은 활동 있음 · 쉬는 팀원 뺌');
  is(R.master, 'master 도 EM — 자기 팀(team_members) 묶음 · 같은 팀의 다른 EM 은 팀원으로 안 셈');
  is(R.noAdmin, 'admin(사업단장)·쉬는 팀장은 EM 아님 — PC 비서와 안 겹침');
  is(R.skip, 'team_members 에 팀이 없는 EM 은 건너뛰고 skipped 로 남김(지어내지 않음)');
  console.log('[2] 줄 모양');
  is(R.item, "「[갑지점] 활동 없는 팀원 1명 챙기기 — 홍길동」 · 업무지원 · from crm · 오늘 · prio 1");
  is(R.src, 'src 는 숫자만 — 고객 이름(calls 의 다른 칸) 0');
  is(R.none0, '활동 없는 사람이 없으면 줄을 안 만듦');
  console.log('[3] 갈아 끼우기');
  is(R.merge, "안 끝난 from:'crm' 만 지움 · 끝낸 줄·EM 줄·카톡 줄·inbox·다른 값 그대로");
  is(R.merge2, '같은 날 두 번 돌아도 한 줄');
  is(R.weird, '깨진 칸 · 모르는 모양은 안 건드림(null) · 빈 칸은 새로');
  console.log('[4] 서버 쓰기 (가짜 서버)');
  const kv = { L1: { v: JSON.stringify({ todos: [{ id: 'old', from: 'crm', done: false }, { id: 'mine', from: 'me', done: false }] }), at: 'T0' } };
  const S1 = await serverRun(CORE, RULE, kv, { L1: {} });
  const L1 = kv.L1 ? JSON.parse(kv.L1.v).todos.map(t => t.id) : [];
  is(S1.r.ok && L1.indexOf('old') < 0 && L1.indexOf('mine') >= 0 && L1.indexOf('em-new') >= 0 && L1.some(i => /^act-2026-12-04-/.test(i)),
    '그 사이 EM 이 적은 줄이 안 날아감 — 0줄이면 다시 읽어 얹음(updated_at 조건)');
  is(S1.log.some(l => l === 'PATCH apex_user_kv') && !S1.log.some(l => /^(PATCH|POST|DELETE) (profiles|calls|teams|team_members)/.test(l)), '쓰는 곳은 apex_user_kv 하나 — 다른 표는 읽기만');
  is(!!kv.B1 && JSON.parse(kv.B1.v).todos.length === 1, '칸 없던 EM 은 새로 만듦');
  is(!kv.A1 && !kv.M2, 'admin · 팀 없는 EM 칸은 안 만듦');
  const kv2 = {}; const S2 = await serverRun(CORE, RULE, kv2);
  is(S2.r.wrote >= 2 && S2.r.lost === 0 && S2.r.skipped.indexOf('팀없는마스터') >= 0, '돌려주는 숫자 — wrote · lost · skipped');
  console.log('[5] 아침 알림');
  const act = S2.r.act;
  const pr = await pushRun(CORE, RULE, act);
  const lm = pr && pr.msgs && pr.msgs.get ? pr.msgs.get('L1') : null;
  is(!!lm && /👥 활동 없는 팀원 1명/.test(lm.body) && lm.tag === 'apex-promise', '약속이 없어도 지점장 아침 조회에 「👥 활동 없는 팀원」 한 줄만으로 감');
  const pr0 = await pushRun(CORE, RULE, null);
  is(!(pr0 && pr0.msgs && pr0.msgs.get && pr0.msgs.get('L1')), 'act 가 없으면 예전 그대로(빈 약속엔 안 보냄)');
  const ci = CRON.indexOf('P.activityRun('), cr = CRON.indexOf('await P.ready()');
  is(/if \(h === 8 && min === 0\)/.test(CRON) && ci > 0 && cr > ci && /act: a && a\.ok \? a\.act : null/.test(CRON), 'promise-cron — 8:00 판에만 · 알람 열쇠 확인보다 먼저 · 센 것을 promisePush 에 넘김');
  is(/"app\/activity-rule\.js"/.test(TOML), 'netlify.toml included_files 에 activity-rule.js');
  console.log('[6] 위젯 📅 내 일정');
  const wc = (W.match(/<script>\n(?!window\.APEX_SB)([\s\S]*?)<\/script>\s*<\/body>/) || [])[1] || '';
  const CK = /const CAL_KEY = 'apex_naver_cal_v1';/.test(wc);
  const ro = !/from\('apex_user_kv'\)\.(upsert|insert|update)\([^)]*CAL_KEY/.test(wc) && /\.eq\('k', CAL_KEY\)\.maybeSingle\(\)/.test(wc);
  is(CK && ro, 'apex_naver_cal_v1 을 읽기만(본인 칸)');
  let calFn = null;
  try { calFn = new Function('kst', 'ymd', 'CAL', (/function calItems\(td\)\{[\s\S]*?\n\}/.exec(wc) || [''])[0] + '\nreturn calItems;'); } catch (e) { calFn = null; }
  const kst = () => new Date('2026-12-04T09:00:00'), ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const CALD = { items: [{ d: '2026-12-04', hm: '10:00', t: '회의', u: 'x1' }, { d: '2026-12-05', hm: '', ad: true, t: '내일 종일', u: 'x2' },
    { d: '2026-12-04', hm: '11:00', t: '우리가 넣은 할 일', u: 'apexcrm-todo-1' }, { d: '2026-12-04', t: '비서 것', u: 'biseo-9' }, { d: '2026-12-09', t: '먼 일정', u: 'x3' }] };
  const got = calFn ? calFn(kst, ymd, CALD)('2026-12-04') : [];
  is(got.length === 2 && got[0].t === '회의' && got[1].tmr === true, '오늘·내일만 · apexcrm- · biseo- 줄은 뺌(두 번 안 섬)');
  is(!!calFn && calFn(kst, ymd, null)('2026-12-04').length === 0 && /if \(!L\.length\) return '';/.test(wc), '칸이 없으면 아무것도 안 그림');
  is(/\$\{calSec\(td\)\}/.test(wc), '📌 오늘 아래에 📅 내 일정 칸');
  console.log('[7] 되돌림');
  is(!check(RULE.replace("if (!t.calls && !t.appts)", 'if (true)').replace('if (!c.calls && !c.appts) none.push', 'if (!c.calls) none.push')).r.bm, '약속을 안 세면 → 잡음');
  is(!check(RULE.replace("return !(t && t.from === 'crm' && !t.done);", "return !(t && t.from === 'crm');")).r.merge, '끝낸 crm 줄까지 지우면 → 잡음');
  is(!check(RULE.replace('if (EM_ROLES.indexOf(p.role) >= 0) return;', '')).r.lead, '같은 팀의 다른 EM 을 팀원으로 세면 → 잡음');
  is(!check(RULE.replace("var SKIP_ROLES = ['admin', 'owner'];", 'var SKIP_ROLES = [];').replace("'셀프검증계정', '윤시현', '장다정'", "'셀프검증계정', '장다정'")).r.excl, 'admin 을 팀원에 넣으면 → 잡음');
  {
    const kv3 = { L1: { v: JSON.stringify({ todos: [{ id: 'mine', from: 'me', done: false }] }), at: 'T0' } };
    const BAD = CORE.replace("'&updated_at=eq.' + encodeURIComponent(row.updated_at)", "''");
    await serverRun(BAD, RULE, kv3, { L1: {} });
    is(JSON.parse(kv3.L1.v).todos.every(t => t.id !== 'em-new'), 'updated_at 조건을 빼면 → EM 이 그 사이 적은 줄이 날아감을 잡음');
  }
  {
    const p2 = await pushRun(CORE.replace("const al = opt.act && opt.act[p.id] && A ? A.pushLine(opt.act[p.id]) : '';", "const al = '';"), RULE, act);
    is(!(p2 && p2.msgs && p2.msgs.get && p2.msgs.get('L1')), '아침 알림 줄을 빼면 → 잡음');
  }
  try { new Function(wc); is(true, 'todo-widget.html 스크립트 문법'); } catch (e) { is(false, 'todo-widget.html 문법 — ' + e.message); }
  console.log(bad ? '✗ ' + bad + '곳이 어긋났습니다' : '✓ 활동 없는 팀원 · 내 일정 — 다 맞습니다');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.log('✗ 점검이 멈췄습니다 — ' + (e && e.stack || e)); process.exit(1); });
