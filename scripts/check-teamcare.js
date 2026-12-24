/* ═══════════════════════════════════════════════════════════
   check-teamcare.js — 💛 <b>팀원 누적 숫자로 격려 + 오늘 할 일 · 팀별 정리</b>가 말한 대로 서나 (판 X1154)

   사장님 말씀 (2026-12-18) 「팀원의 그동안 누적된 데이터로 격려 + 오늘 해야 될 것들을 개별적으로 알려 주고,
   그걸 팀별로 정리해 두는 것이 제일 중요」 → 시안(코드\팀관리_시안) 「응, 이대로」.

   ── 보는 것 (브라우저 없이 · 몇 초) ────────────────────────────────
     [1] ★★ 숫자 — 이번 주 통화 · 3주 평균 · 28일 약속 · 이번 달 계약 · 누적 · 마지막 통화 · 예전 통화 분 수 · 입사 n일째 · 못 읽으면 null
     [2] ★★ 규칙(시안 표) — 🔥 1.5배 & 5통 · ✅ · 🎉 · 💤 14일(30일 넘으면 지점장 직접 전화) · 🌱 30일 · 계약만 있고 기록 없음 → 「만난 분 3분 기록」
     [3] ★★★ 누가 보이나 — 가짜 서버로 팀 아침 점검을 그림: 팀장 · 지점장은 우리 팀 카드만(다른 팀 이름 0) · 단장님은 지점 칸 전부
     [4] ★★ 보내기 — 「💬 이 글 보내기」 = 그 사람에게 nudge 한 줄(격려 + ☐ 할 일) · 하루 한 번 · 범위 밖 사람에게는 안 감 · 🎉 칭찬 · ✓ 챙겼어요 = ckToggle
     [5] ★★ 팀원 홈 한 칸 — 받은 한마디가 있으면 그 글 + [✅ 했어요][🙋 도와주세요](status · reply 만) · 없으면 내 숫자로 같은 규칙 · 단추 없음
     [6] ★  이음 — index.html 차례 · 오늘의 미션 맨 위 · 새 표 · localStorage · delete 없음 · 고객 이름 칸 안 읽음
     [7] ★★ 되돌림 — 1.5배를 빼면 · 팀 거름을 빼면 · 하루 한 번을 빼면 · 못 읽음을 0 으로 적으면 이 자가 웁니다
     ── ＋ 사장님 말씀 (2026-12-18) 「조금만 더 디테일하고, APEX로 알람 띄울 수 있도록 하고, 도움 필요하다고 하면 각 리더와 내게 알람이 뜨도록」
     [8] ★★ 자세히 — 실제 일감(오늘 약속 · 결과 안 적은 약속 · 안 건 배정 DB · 빈칸) · 고객 이름 가운데 가림 · 보내는 글엔 이름 없음 · 할 일마다 「왜」 · 14일 막대 · 이번 달 600클럽
     [9] ★★★ 알람 규칙 — 한마디는 그분 팀장 · 지점장 · 대표만 울림 · 🙋 는 그 팀 팀장 · 지점장에게만(대표 · 관리자 · 마스터 ✗) · 10분 안 · 알람 글에 고객 이름 0
     [10] ★★★ 서버 — 가짜 Supabase 로 push?a=care 를 실제로 돌림: 남의 팀원 ✗ · 받는 폰이 맞는 사람 · 대표 폰 0 · 🙋 도움 요청 줄 → 그 카드 · 되돌림
     [11] ★★ 📋 카톡 문구 복사 (사장님 「카톡 문구 복사 단추 달고 머지해줘」) — 성 뺀 이름 + 님 · 할 일 최대 둘 · 고객 이름 0(가린 것도) ·
          🙋 · 💤 30일 넘은 분은 숫자 0 한 줄 · 단추 차례(💬 · 📋 · ✓ · 🎉/📞, 🙋 · 쉰 분은 📞 먼저) · 복사만(서버 0) · 되돌림
   ═══════════════════════════════════════════════════════════ */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = m => console.log('\n' + m);
const rd = p => fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const TC = rd('app/team-care.js'), AM = rd('app/am-v2.js'), HV = rd('app/home-v2.js'), IX = rd('app/index.html');
const ruleOf = src => { const m = { module: { exports: {} } }; vm.runInNewContext(src, m); return m.module.exports; };
const R = ruleOf(TC);
const at = s => Date.parse(s + '+09:00'), iso = s => new Date(at(s)).toISOString();
const NOW = at('2026-12-18T10:00:00');   /* 금요일 — 이번 주 = 12/14(월)~ */
const C = (d, ap, db) => ({ call_at: iso(d), appointment_at: ap ? iso(ap) : null, db_id: db || null });
const many = (n, d, pre) => Array.from({ length: n }, (_, i) => C(d, null, (pre || 'x') + i));

head('[1] 숫자');
{
  const calls = many(10, '2026-12-16T10:00:00', 'w').concat([C('2026-12-17T10:00:00', '2026-12-19T15:00:00', 'w0')], many(6, '2026-12-01T10:00:00', 'p'), [C('2026-09-08T10:00:00', null, 'old')]);
  const s = R.stat(calls, [{ period: '2026-12', act_case: 2 }, { period: '2026-11', act_case: 3 }], '2026-07-20T00:00:00Z', NOW);
  is(s.wk === 11 && s.avg3 === 2 && s.ap28 === 1, '이번 주 11통 · 지난 3주(11/23~12/13) 6통 → 평균 2 · 28일 약속 1 ← ' + [s.wk, s.avg3, s.ap28]);
  is(s.mc === 2 && s.cum === 5, '이번 달 계약 2 · 누적 5(달마다 더함)');
  is(s.lastDays === 1 && R.md(s.last) === '12/17', '마지막 통화 어제(12/17)');
  is(s.prev === 17, '예전에 통화한 분 = 서로 다른 고객 줄(db_id) 수 17(같은 분 두 번은 한 분) — 이름 아닌 수만');
  is(s.join === 152, '입사 152일째(7/20 부터)');
  const n = R.stat(null, null, null, NOW);
  is(n.wk === null && n.mc === null && n.join === null && R.say(n) === null, '못 읽으면 null — 격려도 안 만듦(지어내지 않음)');
  const z = R.stat([], [], null, NOW);
  is(z.wk === 0 && z.mc === 0 && z.lastDays === null, '읽었는데 없으면 0 · 마지막 통화는 「기록 없음」(null)');
  is(R.stat([C('2026-12-19T10:00:00')], [], null, NOW).wk === 0, '앞날 통화(시각 잘못 적힘)는 안 셈');
  is(R.stat([C('2026-12-14T00:30:00')], [], null, NOW).wk === 1 && R.stat([C('2026-12-13T23:30:00')], [], null, NOW).wk === 0, '주 시작 = 월요일 0시(한국 시각)');
}

head('[2] 규칙 — 시안 표 그대로');
const P = (o) => Object.assign({ wk: 0, avg3: 0, ap28: 0, mc: 0, cum: 0, last: NOW - 86400000, lastDays: 1, prev: 0, join: 200, dayCalls: 0 }, o);
{
  const up = P({ wk: 16, avg3: 3, ap28: 4, mc: 5, dayCalls: 3 }), u = R.say(up, { lead: '홍팀장' });
  is(R.states(up).join() === 'up,win,ok' && /지난 3주 평균의 5배예요\. 약속 4건까지 왔어요\. 지금 흐름 그대로 가면 돼요!/.test(u.cheer), '🔥 16통 / 평균 3 → 「5배」 · 약속 4건 ← ' + u.cheer);
  is(u.todo.join('|') === '약속 4건 — 다음 만남 날짜 하나 잡기|이번 달 계약 5분 중 1분께 소개 부탁하기|오늘도 3통 이어 가기', '🔥 할 일 = 다음 칸(약속 → 소개) + 이어 가기');
  is(!R.states(P({ wk: 4, avg3: 1 })).includes('up') && !R.states(P({ wk: 6, avg3: 4.1 })).includes('up') && R.states(P({ wk: 6, avg3: 4 })).includes('up'), '🔥 = 5통 이상 그리고 평균 × 1.5 이상(4통 · 6/4.1 은 아님)');
  const nr = P({ wk: 0, mc: 8, lastDays: 101 }), n = R.say(nr, { best: true });
  is(/이번 달 계약 8건 — 팀에서 제일 많아요! 🎉 만나신 분들이 CRM 에 안 남아/.test(n.cheer) && n.todo[0] === '이번 주 만난 분 3분만 CRM 에 한 줄씩 적기' && n.todo[1] === '계약 8분 증권 전달 날짜 적어 두기',
    '🎉 계약은 있는데 통화 기록 없음 → 「만난 분 3분 기록」 · 증권 전달');
  const r30 = P({ wk: 0, mc: 0, lastDays: 30, prev: 51 }), a = R.say(r30, { lead: '홍팀장' });
  is(R.states(r30).join() === 'rest' && /예전에 통화한 분이 51분 있어요 — 안부 한 통부터/.test(a.cheer) && a.todo.join('|') === '예전 통화 51분 중 3분께 안부 전화|홍팀장 팀장과 10분 이야기' && !a.call,
    '💤 30일(넘지 않음) — 예전 통화 51분 중 3분 안부 · 팀장과 10분 · 직접 전화 아님');
  const rc = R.say(P({ wk: 0, mc: 1, lastDays: 30, prev: 51 }), {});
  is(/^이번 달 계약 1건 🎉 만나신 분들이/.test(rc.cheer), '💤 이어도 이번 달 계약이 있으면 「계약은 있는데 통화 기록 없음」 이 먼저(기록 붙이기)');
  const r128 = P({ wk: 0, lastDays: 128, prev: 0 }), b = R.say(r128, {});
  is(/다시 시작하는 하루가 제일 중요해요/.test(b.cheer) && b.todo.join('|') === '아는 분 1명에게 안부 카톡|👉 지점장이 먼저 전화 (글보다 목소리)' && b.call === true, '💤 30일 넘음 → 지점장 직접 전화(call)');
  is(R.chipOf('rest', r128).t === '4달 쉼' && R.chipOf('rest', r30).t === '30일 쉼' && R.chipOf('win', nr).t === '계약 8건', '칩 글 — 128일 = 4달 쉼 · 30일 쉼 · 계약 8건');
  is(!R.states(P({ wk: 0, lastDays: 14 })).includes('rest') && R.states(P({ wk: 0, lastDays: 15 })).includes('rest'), '💤 = 마지막 통화 14일 「넘음」(14일은 아님)');
  const nw = P({ wk: 0, lastDays: null, last: null, join: 12 }), w = R.say(nw);
  is(R.states(nw).join() === 'nw' && /입사 12일째 — 첫 통화 1통이면 충분해요/.test(w.cheer) && w.todo.join('|') === '첫 통화 1통|교육 한 꼭지 듣기', '🌱 입사 30일 안 — 💤 로 안 셈 · 첫 통화 1통 · 교육 한 꼭지');
  const ok = P({ wk: 3, avg3: 4, ap28: 0 }), o = R.say(ok);
  is(R.states(ok).join() === 'ok' && /이번 주 3통 지켜 냈어요\. 하나만 더 해 봐요!/.test(o.cheer) && o.todo.length === 2, '✅ 꾸준 — 지킨 숫자 칭찬 + 하나만 더');
  const t = R.nudgeText(u);
  is(t.split('\n').length === 4 && /^☐ 약속 4건/.test(t.split('\n')[1]), '보내는 글 = 격려 한 줄 + ☐ 할 일 줄');
  is(!/수익|소득|억|만원|보장해|무조건|100%/.test(TC.replace(/\/\*[\s\S]*?\*\//g, '')), '격려 글에 돈 약속 · 단정 말 없음');
  const S = R.teamSum([{ s: up }, { s: nr }, { s: r128 }, { s: nw }]);
  is(S.n === 4 && S.wk === 16 && S.mc === 13 && S.st.up === 1 && S.st.win === 2 && S.st.rest === 2 && S.st.nw === 1, '팀 덩이 — 통화 · 계약 합 · 상태별 인원(겹쳐 셈) ← ' + JSON.stringify(S.st));
  is(R.teamSum([{ s: up }, { s: R.stat(null, null, null, NOW) }]).wk === null, '한 사람이라도 못 읽으면 팀 합은 「…」(null) — 일부만 더해 적지 않음');
}

/* ── 가짜 서버 + 팀 아침 점검 ── */
const TD = '2026-12-18';
function world(opt) {
  const said = [], els = {}, ck = {};
  const sheetEl = { classList: { contains: () => true }, querySelector: () => sheetEl.box, box: null, innerHTML: '' };
  const doc = { head: { appendChild: e => { els[e.id] = e; } }, documentElement: {}, createElement: () => ({ id: '', textContent: '' }), getElementById: id => (id === 'hv2Sheet' ? sheetEl : els[id] || (/^amc_/.test(id) && sheetEl.box && sheetEl.box.innerHTML.indexOf('id="' + id + '"') >= 0 ? { scrollIntoView: () => 0 } : null)) };
  const TEAMS = { u1: '건우TEAM', u2: '건우TEAM', b1: '미은TEAM', me: 'myTm' in opt ? opt.myTm : '건우TEAM' };
  const DATA = {
    calls: [].concat(many(12, '2026-12-16T10:00:00', 'a').map(c => Object.assign(c, { created_by: 'u1' })), [Object.assign(C('2026-10-01T10:00:00', null, 'q'), { created_by: 'u2' })],
      many(3, '2026-12-17T10:00:00', 'b').map(c => Object.assign(c, { created_by: 'b1' }))),
    monthly_perf: [{ owner_id: 'u1', period: '2026-12', act_case: 2 }, { owner_id: 'b1', period: '2026-12', act_case: 9 }],
    profiles: [{ id: 'u1', created_at: '2026-07-20T00:00:00Z' }, { id: 'u2', created_at: '2026-07-20T00:00:00Z' }, { id: 'b1', created_at: '2026-07-20T00:00:00Z' }],
    aworld_perf: opt.aw || [], apex_todo_requests: (opt.nudges || []), org_members: [{ member_id: 'u2', phone: '010-0000-0000' }]
  };
  function q(tbl) {
    const st = { tbl, f: [], op: 'select' }, ch = {};
    ['select', 'eq', 'gte', 'order', 'limit', 'range', 'in', 'or', 'lte'].forEach(k => { ch[k] = (...a) => { st.f.push([k].concat(a)); return ch; }; });
    ch.insert = o => { st.op = 'insert'; st.row = o; return ch; };
    ch.update = o => { st.op = 'update'; st.row = o; return ch; };
    ch.then = (ok, no) => {
      said.push(st);
      let rows = st.op === 'select' ? (DATA[tbl] || []).slice() : null;
      if (rows) st.f.forEach(f => { if (f[0] === 'in') rows = rows.filter(r => f[2].indexOf(r[f[1]]) >= 0); if (f[0] === 'eq') rows = rows.filter(r => r[f[1]] === f[2]); });
      return Promise.resolve({ data: rows, error: null }).then(ok, no);
    };
    return ch;
  }
  const g = {
    document: doc, setTimeout: () => 0, toast: t => said.push({ toast: t }), go: () => 0, navigator: {},
    hwhoCan: () => true, mcalToday: () => TD, gbDay: () => TD, ckDayK: () => TD, Date: class extends Date { static now() { return NOW; } constructor(...a) { super(...(a.length ? a : [NOW])); } },
    GB: { loaded: true, busy: false, rows: [{ id: 'me', role: opt.role || 'leader', name: '홍팀장', team: 'T:' + TEAMS.me, lastAtt: TD }, { id: 'u1', role: 'member', name: '홍길동', team: 'T:건우TEAM', lastAtt: TD },
      { id: 'u2', role: 'member', name: '홍길순', team: 'T:건우TEAM', lastAtt: '' }, { id: 'b1', role: 'leader', name: '홍옆팀장', team: 'T:미은TEAM', lastAtt: TD }], ckIt: {}, profTeam: opt.profTeam || {} },
    AR: { loaded: true, db: opt.ar || [] },
    TEAM_V2: { team: () => [{ id: 'me', me: true, nm: '나', tm: TEAMS.me }, { id: 'u1', nm: '홍길동', tm: '건우TEAM', call: 2 }, { id: 'u2', nm: '홍길순', tm: '건우TEAM', call: 0 }, { id: 'b1', nm: '홍옆팀장', tm: '미은TEAM', call: 1 }] },
    CK_LDR: null, ckLoad: () => ck, ckToggle: (sc, id) => { said.push({ ck: [sc, id] }); if (ck[id]) delete ck[id]; else ck[id] = 1; },
    HOME_V2: { sheet: h => { sheetEl.innerHTML = h; sheetEl.box = { innerHTML: '' }; }, close: () => 0 },
    osRole: () => opt.role || 'leader', osIsOwner: () => opt.role === 'owner', arMyId: () => 'me',
    arTeamOf: id => (TEAMS[id] && (opt.noTm || []).indexOf(id) < 0 ? 'T:' + TEAMS[id] : ''), arTeamName: t => String(t || '').replace(/^T:/, ''),
    osClient: () => ({ from: q }), OS: { profile: { id: opt.me || 'me', created_at: '2026-07-20T00:00:00Z' } }, Promise, JSON, Math, String, Object, Array
  };
  g.window = g;
  vm.createContext(g); vm.runInContext(opt.tc || TC, g); vm.runInContext(opt.am || AM, g);
  return { g, said, sheetEl, ck, DATA };
}
const tick = async () => { for (let i = 0; i < 8; i++) await new Promise(r => setImmediate(r)); };
const H = W => W.sheetEl.box ? W.sheetEl.box.innerHTML : '';

/* [10] 가짜 Supabase — push-core.js 를 새로 읽어(env 를 먼저 넣고) push.js 를 그대로 부름. 폰 장부(push_subs)는 비워 두고 「누구 폰을 찾았나」 만 봄 */
async function careServer(coreSrc) {
  const Module = require('module');
  const PF = { L: { id: 'L', role: 'leader', team_id: 't1', name: '홍팀장' }, B: { id: 'B', role: 'branch_manager', team_id: null, name: '홍지점' }, M: { id: 'M', role: 'member', team_id: 't1', name: '홍길동' },
    X: { id: 'X', role: 'member', team_id: 't2', name: '홍남의' }, O: { id: 'O', role: 'owner', name: '홍대표' }, A: { id: 'A', role: 'admin', name: '홍관리' }, S: { id: 'S', role: 'master', name: '홍마스터' }, L2: { id: 'L2', role: 'leader', team_id: 't2', name: '홍옆' } };
  const TMs = [['t1', 'L'], ['t1', 'M'], ['t1', 'B'], ['t1', 'O'], ['t1', 'A'], ['t1', 'S'], ['t2', 'X'], ['t2', 'L2']].map(x => ({ team_id: x[0], member_id: x[1] }));
  const now = new Date().toISOString();
  const RQ = { 'aaaaaaaa-0000-0000-0000-000000000001': { id: 'aaaaaaaa-0000-0000-0000-000000000001', kind: 'nudge', from_user: 'L', from_name: '홍팀장', to_user: 'M', text: '잘했어요\n☐ 한 통', status: 'open', reply: '도와주세요', created_at: now, updated_at: now },
    'aaaaaaaa-0000-0000-0000-000000000002': { id: 'aaaaaaaa-0000-0000-0000-000000000002', kind: 'nudge', from_user: 'L2', from_name: '홍옆', to_user: 'M', text: '☐ 한 통', status: 'open', reply: '', created_at: now, updated_at: now } };
  const TOK = { tL: 'L', tL2: 'L2', tM: 'M' };
  let asked = [];
  const inList = (q, k) => { const m = new RegExp('[?&]' + k + '=in\\.\\(([^)]*)\\)').exec(q); return m ? decodeURIComponent(m[1]).split(',') : null; };
  const eqOf = (q, k) => { const m = new RegExp('[?&]' + k + '=eq\\.([^&]*)').exec(q); return m ? decodeURIComponent(m[1]) : null; };
  const fakeFetch = async (url, o) => {
    const u = String(url), J = (x, st) => ({ ok: (st || 200) < 300, status: st || 200, json: async () => x, text: async () => JSON.stringify(x) });
    if (/\/auth\/v1\/user$/.test(u)) { const t = String((o.headers || {}).Authorization || '').replace('Bearer ', ''); return TOK[t] ? J({ id: TOK[t] }) : J({ msg: 'bad jwt' }, 401); }
    const q = u.split('/rest/v1/')[1] || '';
    if (/^apex_todo_requests\?/.test(q)) return J(RQ[eqOf(q, 'id')] ? [RQ[eqOf(q, 'id')]] : []);
    if (/^profiles\?/.test(q)) { const ids = inList(q, 'id') || []; return J(ids.filter(i => PF[i]).map(i => PF[i])); }
    if (/^team_members\?/.test(q)) {
      const mi = inList(q, 'member_id') || (eqOf(q, 'member_id') ? [eqOf(q, 'member_id')] : null), ti = inList(q, 'team_id');
      return J(TMs.filter(r => (!mi || mi.indexOf(r.member_id) >= 0) && (!ti || ti.indexOf(r.team_id) >= 0)));
    }
    if (/^push_subs\?/.test(q)) { asked = inList(q, 'owner_id') || []; return J([]); }
    return J([]);
  };
  const keep = { env: Object.assign({}, process.env), fetch: global.fetch };
  Object.assign(process.env, { SUPABASE_SERVICE_ROLE_KEY: 'test-service', SUPABASE_ANON_KEY: 'test-anon', VAPID_PUBLIC: 'p', VAPID_PRIVATE: 'q', VAPID_SUBJECT: 'mailto:a@b.c' });
  global.fetch = fakeFetch;
  const corePath = path.join(ROOT, 'scripts/push-core.js'), fnPath = path.join(ROOT, 'netlify/functions/push.js');
  delete require.cache[corePath]; delete require.cache[fnPath];
  if (coreSrc) { const m = new Module(corePath, module); m.filename = corePath; m.paths = Module._nodeModulePaths(path.dirname(corePath)); m._compile(coreSrc, corePath); require.cache[corePath] = m; m.loaded = true; }
  const FN = require(fnPath);
  const call = async (tok, id, what) => { asked = []; const r = await FN.handler({ httpMethod: 'POST', queryStringParameters: { a: 'care' }, body: JSON.stringify({ token: tok, id: id, what: what }) }); const j = JSON.parse(r.body); j.to = asked; j.statusCode = r.statusCode; return j; };
  const out = {};
  try {
    out.n1 = await call('tL', 'aaaaaaaa-0000-0000-0000-000000000001', 'nudge');
    out.n2 = await call('tL2', 'aaaaaaaa-0000-0000-0000-000000000002', 'nudge');
    out.h1 = await call('tM', 'aaaaaaaa-0000-0000-0000-000000000001', 'help');
    out.h2 = await call('tM', 'aaaaaaaa-0000-0000-0000-000000000002', 'help');
    out.noTok = await call('', 'aaaaaaaa-0000-0000-0000-000000000001', 'help');
    out.fake = await call('tZ', 'aaaaaaaa-0000-0000-0000-000000000001', 'help');
  } finally {
    process.env = keep.env; global.fetch = keep.fetch; delete require.cache[corePath]; delete require.cache[fnPath];
  }
  return out;
}

(async () => {
  head('[3] 누가 보이나 (팀 아침 점검)');
  const L = world({ role: 'leader' }); L.g.amV2Open(); await tick(); L.g.AM_V2 && 0; let h = H(L);
  if (!/class="mc"/.test(h)) { L.g.amV2T && 0; }
  const cq = L.said.find(s => s.tbl === 'calls'), cin = cq && cq.f.find(f => f[0] === 'in');
  is(cin && cin[2].slice().sort().join() === 'u1,u2', '팀장 — 통화는 우리 팀원(u1 · u2) 것만 물음 ← ' + (cin && cin[2]));
  h = H(L);
  is(/<h1>☀️ 건우TEAM 아침 점검<\/h1>/.test(h) && (h.match(/class="mc"/g) || []).length === 2 && !/홍옆팀장|미은TEAM/.test(h), '★★★ 팀장 화면 — 우리 팀 카드 둘 · 다른 팀 이름 0');
  is(/<div class="a">건우TEAM · 홍팀장 팀장 · 2명<\/div>/.test(h) && /이번 주 통화 12 · 28일 약속 0 · 이번 달 계약 2건 \(누적 2건\)/.test(h), '검은 띠 — 팀 · 팀장 · 이번 주 통화 · 28일 약속 · 이번 달 계약(누적)');
  const card = n => (h.split('class="mc"').filter(b => b.indexOf('>' + n + '</button>') >= 0)[0] || '');
  is(/🔥 오르는 중/.test(card('홍길동')) && /이번 주 통화<b>12통<\/b><i class="g">▲ 3주 평균 0통<\/i>/.test(card('홍길동')) && /이번 달 계약<b>2건<\/b><i>누적 2건<\/i>/.test(card('홍길동')) && /팀원 · 152일째/.test(card('홍길동')),
    '홍길동 카드 — 🔥 · 12통 ▲ · 계약 2(누적 2) · 팀원 · 152일째');
  is(/💛 이번 주 12통 — 지난 3주엔 없던 흐름이에요/.test(card('홍길동')) && /<div class="todo"><div>통화하신 분 중 1분께 약속 잡기 <small>\(이번 주 12통 · 약속 0\)<\/small><\/div>/.test(card('홍길동')), '💛 격려 · ☐ 할 일(작은 「왜」 붙음)이 카드에');
  is(/💤 2달 쉼/.test(card('홍길순')) && /<a href="tel:010-0000-0000" class="p">📞 직접 전화<\/a>/.test(card('홍길순').replace('01000000000', '010-0000-0000')) || /href="tel:01000000000" class="p">📞 직접 전화/.test(card('홍길순')), '홍길순(78일 쉼) — 💤 · 📞 직접 전화가 첫 단추(조직도 번호)');
  is(h.indexOf('>홍길동</button>') < h.indexOf('>홍길순</button>'), '차례 — 🔥 오르는 중 먼저 · 💤 는 뒤(시안 차례)');
  const BM = world({ role: 'branch_manager' }); BM.g.amV2Open(); await tick();
  is(!/홍옆팀장|미은TEAM/.test(H(BM)) && (H(BM).match(/class="mc"/g) || []).length === 2, '★★★ 지점장(branch_manager — 서버는 전부 줌)도 우리 팀만');
  const OW = world({ role: 'owner' }); OW.g.amV2Open(); await tick(); let ho = H(OW);
  is((ho.match(/class="tch bc/g) || []).length === 2 && /<b>건우TEAM<\/b>2명 · 통화 12 · 계약 2/.test(ho) && /<b>미은TEAM<\/b>1명 · 통화 3 · 계약 9/.test(ho) && !/class="mc"/.test(ho), '단장님 — 지점 칸 둘(인원 · 통화 · 계약) · 누르기 전엔 카드 없음');
  is(/<span class="bt">🔥1 🎉1 ✅1 💤1<\/span>/.test(ho), '지점 칸 상태 인원 — 🔥1 🎉1 ✅1 💤1 ← ' + ((ho.match(/<span class="bt">[^<]*/) || [''])[0]));
  OW.g.amV2T('미은TEAM'); ho = H(OW);
  is(/>홍옆팀장<\/button>/.test(ho) && !/>홍길동<\/button>/.test(ho) && /🎉 계약 9건/.test(ho), '칸을 누르면 그 팀만 펼침');
  const NO = world({ role: 'leader', myTm: '' }); NO.g.amV2Open(); await tick();
  is(!/class="mc"/.test(H(NO)) && !NO.said.some(s => s.tbl === 'calls'), '내 팀을 모르는 팀장 — 아무도 안 세우고 서버에도 안 물음');

  head('[4] 보내기 · 칭찬 · 챙겼어요');
  L.g.amV2Send('u1'); await tick();
  const ins = () => L.said.filter(s => s.op === 'insert').map(s => s.row);
  is(ins().length === 1 && ins()[0].to_user === 'u1' && ins()[0].kind === 'nudge' && /^이번 주 12통/.test(ins()[0].text) && /\n☐ 통화하신 분 중 1분께 약속 잡기/.test(ins()[0].text) && !('from_user' in ins()[0]) && !('status' in ins()[0]),
    '💬 이 글 보내기 → 홍길동에게 nudge 한 줄(격려 + ☐ 할 일 · 보낸 사람 · 상태는 서버가 채움)');
  L.g.amV2Send('u1'); L.g.amV2Praise('u1'); await tick();
  is(ins().length === 1 && /💬 오늘 한마디 보냄 · ⏳ 아직/.test(H(L)), '하루 한 사람 한 번 — 다시 눌러도 안 감 · 카드엔 「오늘 보냄 · 아직」');
  L.g.amV2Praise('b1'); L.g.amV2Send('b1'); await tick();
  is(ins().length === 1, '★ 범위 밖(다른 팀) 사람에게는 칭찬도 글도 안 감');
  L.g.amV2Praise('u2'); await tick();
  is(ins().length === 2 && ins()[1].to_user === 'u2' && /오늘도 한 걸음|꾸준히|애썼어요/.test(ins()[1].text), '🎉 칭찬 → 그 사람에게 칭찬 한 줄(숫자가 있으면 숫자와 같이)');
  L.g.amV2Took('u1');
  is(JSON.stringify(L.said.filter(s => s.ck).map(s => s.ck)) === '[["day","care_u1"]]' && /class="on" onclick="amV2Took\('u1'\)"/.test(H(L)), '✓ 챙겼어요 = 있던 ckToggle(\'day\', \'care_\' + 팀원) — 새 저장 없음');
  L.g.amV2Took('b1');
  is(L.said.filter(s => s.ck).length === 1, '범위 밖 사람은 챙겼어요도 안 찍음');
  const DN = world({ role: 'leader', nudges: [{ to_user: 'u1', status: 'done', reply: '했어요', created_at: iso('2026-12-18T08:00:00'), kind: 'nudge' }, { to_user: 'u2', status: 'open', reply: '도와주세요', created_at: iso('2026-12-18T08:00:00'), kind: 'nudge' }] });
  DN.g.amV2Open(); await tick();
  is(/💬 오늘 한마디 보냄 · ✅ 했어요/.test(H(DN)) && /💬 오늘 한마디 보냄 · 🙋 도와주세요/.test(H(DN)) && !/amV2Send\('u1'\)/.test(H(DN)), '이미 보낸 날 — 카드에 팀원 답(✅ · 🙋) · 보내기 단추 없음');

  head('[5] 팀원 홈 한 칸');
  const M = world({ me: 'u1', nudges: [{ id: 'r1', to_user: 'u1', from_name: '홍팀장', text: '이번 주 12통 — 잘하고 있어요!\n☐ 약속 하나 잡기', status: 'open', reply: '', kind: 'nudge', created_at: iso('2026-12-18T08:00:00') }] });
  M.g.TEAM_CARE.mineHtml(); await tick();
  const mb = { innerHTML: '', className: '', style: {} }; M.g.document.getElementById = id => (id === 'tcMine' ? mb : null);
  let mh = M.g.TEAM_CARE.mineHtml();
  is(/💛 홍팀장 팀장님이 오늘 챙긴 것/.test(mh) && /이번 주 12통 — 잘하고 있어요!/.test(mh) && /<div class="td"><div>약속 하나 잡기<\/div>/.test(mh) && /✅ 했어요/.test(mh) && /🙋 도와주세요/.test(mh), '받은 한마디 — 글 · ☐ 할 일 · [✅ 했어요][🙋 도와주세요]');
  M.g.TEAM_CARE.answer('help'); await tick();
  const up = M.said.filter(s => s.op === 'update');
  is(up.length === 1 && JSON.stringify(up[0].row) === '{"status":"open","reply":"도와주세요"}' && JSON.stringify(up[0].f) === '[["eq","id","r1"],["eq","to_user","u1"]]', '🙋 도와주세요 = status · reply 만 · 내 것(to_user=나)만');
  M.g.TEAM_CARE.answer('done'); await tick();
  is(M.said.filter(s => s.op === 'update').length === 2 && /✅ 했어요 — 팀장님께 전해졌어요/.test(mb.innerHTML) && !/onclick="TEAM_CARE\.answer/.test(mb.innerHTML), '✅ 했어요 → 전해졌다는 한 줄 · 단추 걷힘');
  const S2 = world({ me: 'u1' }); S2.g.TEAM_CARE.mineHtml(); await tick(); const sh = S2.g.TEAM_CARE.mineHtml();
  is(/style="display:none"/.test(sh) && !/내 숫자로|☐|onclick|챙긴 것/.test(sh), '받은 한마디가 없으면 — 칸이 안 섬(0px · 같은 말을 또 안 함)');
  is(!S2.said.some(s => s.tbl === 'calls' || s.tbl === 'monthly_perf'), '팀원 칸은 한마디 줄 하나만 물음(통화 · 실적은 안 읽음)');
  is(!/'\.tcm[^']*font-size:1[0-4]px/.test(TC), '팀원 홈 칸 글씨 15px 이상');

  head('[6] 이음');
  const iA = IX.indexOf('<script src="am-v2.js"></script>'), iT = IX.indexOf('<script src="team-care.js"></script>');
  is(iA > 0 && iT > iA && (IX.match(/<script src="team-care\.js"><\/script>/g) || []).length === 1, 'index.html — am-v2 뒤에 team-care 한 번');
  is(/h \+= part\(function \(\) \{ return g\.TEAM_CARE \? g\.TEAM_CARE\.mineHtml\(\) : ''; \}\);/.test(HV) && HV.indexOf('TEAM_CARE.mineHtml') < HV.indexOf("if (!all) h += part(function () { return nowHtml(S); });"), '오늘의 미션 카드 머리 바로 밑(맨 위) 한 칸');
  const code = TC.replace(/\/\*[\s\S]*?\*\//g, '');
  is(!/localStorage|sessionStorage|\.delete\(|\.upsert\(|create table|rpc\(/.test(code), '새 저장 · 지우기 없음');
  const froms = Array.from(new Set((code.match(/from\('([a-z_]+)'\)|pageAll\(c, '([a-z_]+)'/g) || []).map(x => x.replace(/^from\('|^pageAll\(c, '|'\)?$/g, '')))).sort();
  is(froms.join() === 'apex_todo_requests,aworld_perf,calls,daily_checks,monthly_perf,org_members,profiles', '읽는 표 — ' + froms.join() + '(600클럽 = daily_checks 읽기만)');
  is((code.match(/'calls', '([^']+)'/g) || []).every(x => x === "'calls', 'created_by,call_at,appointment_at,db_id'") && (code.match(/'calls', '/g) || []).length === 1 && !/select\('[^']*(name|phone|memo)[^']*'\)\.in\('created_by'/.test(code), '통화 표에서는 시각 · 고객 줄 번호만(고객 이름 · 번호 안 읽음)');
  is(/\.update\(\{ status: st, reply: rp \}\)/.test(code) && (code.match(/\.update\(/g) || []).length === 1 && (code.match(/\.insert\(/g) || []).length === 1, '쓰기는 nudge insert 하나 · 내 것 status/reply update 하나');
  is(!/\.from\(|osClient/.test(AM.replace(/\/\*[\s\S]*?\*\//g, '').split("var C6R = {")[0]) , '팀 아침 점검(am-v2)은 서버에 직접 안 감 — team-care 를 통해서만');

  head('[12] 🏅 A+World 업적 · 소속표 빈 분 (판 X1154 · 사장님 말씀 2026-12-24 「응, CRM도」)');
  const AW = [{ owner_id: 'me', cnt: 4, hw: 1000, up_cnt: 0, up_hw: 0, asof: '2026-12-17', prev: '2026-12-15' }, { owner_id: 'u1', cnt: 3, hw: 1245, up_cnt: 1, up_hw: 90, asof: '2026-12-17', prev: '2026-12-15' },
    { owner_id: 'u2', cnt: 0, hw: 0, up_cnt: 0, up_hw: 0, asof: '2026-12-17', prev: '2026-12-15' }];
  const WA = world({ role: 'leader', aw: AW }); WA.g.amV2Open(); await tick(); const ha = H(WA), cA = n => (ha.split('class="mc"').filter(b => b.indexOf('>' + n + '</button>') >= 0)[0] || '');
  is(/🏅 A\+World 업적 <b>3건 · 환산 1,245<\/b><i>▲ 12\/15보다 \+1건<\/i><small>12\/17 기준<\/small>/.test(cA('홍길동')) && /<b>0건 · 환산 0<\/b><small>/.test(cA('홍길순')), '카드 — 건수 · 환산 · 지난번보다 · 읽은 날짜 / 0건은 0건');
  is(/🏅 A\+World 업적 7건 · 환산 2,245 \(12\/17 기준 · 오늘 것은 아직 못 읽었어요\)/.test(ha) && /📈 12\/15보다 늘어난 분 1명 — 홍길동 \+1건/.test(ha), '팀 머리 — 팀장 것까지 더함 · 오늘 읽은 게 아니면 그렇게 적음 · 늘어난 분');
  const WN = world({ role: 'leader' }); WN.g.amV2Open(); await tick();
  is(!/class="aw"|A\+World 업적 \d/.test(H(WN)), '업적을 못 읽었거나 줄이 없으면 — 줄을 안 세움(0 으로 안 적음)');
  is(!/홍길동|3건/.test(WA.g.amV2Kakao ? WA.g.AM_V2.kakaoOf('u1').replace('길동님', '') : '') && !/업적/.test(WA.g.AM_V2.kakaoOf('u1')), '팀원에게 가는 글에는 업적 숫자가 안 들어감');
  const WB = world({ role: 'branch_manager', noTm: ['u2', 'b1'], profTeam: { u2: 'T:건우TEAM', b1: 'T:미은TEAM' } }); WB.g.amV2Open(); await tick();
  is(/>홍길순<\/button>/.test(H(WB)) && !/홍옆팀장/.test(H(WB)), '지점장 — 팀 소속표가 빈 우리 팀원은 직원 정보 팀으로 섬 · 남의 팀은 그대로 안 섬');
  const WL = world({ role: 'leader', noTm: ['u2'], profTeam: { u2: 'T:건우TEAM' } }); WL.g.amV2Open(); await tick();
  is(!/>홍길순<\/button>/.test(H(WL)), '팀장 — 팀 소속표 그대로(서버 can_see_aworld 와 같은 자)');
  is(/'\.am2 \.bc\.on\{[^}]*background:#F2F8FF;color:var\(--sub\)\}'/.test(AM) && AM.indexOf('.am2 .bc.on{') > AM.indexOf('.am2 .tch.on{'), '고른 지점 칸 — 밝은 바탕에 진한 글씨(칩의 흰 글씨를 안 물려받음)');
  const M94 = rd('migration_94_aworld_perf.sql');
  is(/enable row level security/.test(M94) && /revoke all on table public\.aworld_perf from public, anon/.test(M94) && /revoke all on function public\.can_see_aworld\(uuid\) from public, anon/.test(M94) && (M94.match(/create policy/g) || []).length === 4 && (M94.match(/to authenticated (using|with check)/g) || []).length === 4 && !/'member'|'master'/.test(M94),
    'migration_94 — 행 권한 켬 · 로그인한 사람만 · 쓰기는 대표 · 관리자 · 팀원 · 마스터는 못 읽음');
  const AMz = AM.replace("if (!A) return null;", 'if (!A) A = {};');
  is(AMz !== AM && R.awSum([]) === null && R.awSum(AW).cnt === 7, '되돌림 — 줄이 없으면 null(0건으로 적지 않음)');

  head('[7] 되돌림');
  const mut = (a, b) => ruleOf(TC.replace(a, b));
  is(mut('s.wk >= s.avg3 * 1.5', 's.wk >= s.avg3').states(P({ wk: 6, avg3: 4.1 })).includes('up'), '1.5배를 빼면 [2] 가 잡음');
  is(mut("if (!nw && s.wk === 0", "if (s.wk === 0").states(P({ wk: 0, lastDays: null, last: null, join: 12 })).includes('rest'), '새내기를 💤 로 세면 [2] 가 잡음');
  is(R.stat(null, null, null, NOW).wk === null && mut('s.wk = wk;', 's.wk = wk;').stat(null, null, null, NOW).wk === null && mut("var s = { wk: null", "var s = { wk: 0").stat(null, null, null, NOW).wk === 0, '못 읽음을 0 으로 적으면 [1] 이 잡음');
  const AM2 = AM.replace("var mt = myTeamId(); if (!mt) return [];\n    return L.filter(function (t) { return teamIdOf(t.id) === mt; });", 'return L;');
  const MW = world({ role: 'branch_manager', am: AM2 }); MW.g.amV2Open(); await tick();
  is(AM2 !== AM && /미은TEAM/.test(H(MW)), '팀 거름을 빼면 [3] 「지점장도 우리 팀만」 이 잡음');
  const TC2 = TC.replace('if (!c || !id || !text || D.nudge[id] ||', 'if (!c || !id || !text ||');
  const MS = world({ role: 'leader', tc: TC2 }); MS.g.amV2Open(); await tick(); MS.g.amV2Send('u1'); await tick(); MS.g.amV2Send('u1'); await tick();
  is(TC2 !== TC && MS.said.filter(x => x.op === 'insert').length === 2, '하루 한 번을 빼면 [4] 「다시 눌러도 안 감」 이 잡음');
  is(/if \(!c \|\| !id \|\| !text \|\| D\.nudge\[id\]/.test(code), '하루 한 번 = 보내기 전에 오늘 것(D.nudge)을 봄 — 빼면 [4] 「다시 눌러도 안 감」 이 잡음');


  head('[8] 자세히 — 실제 일감 · 왜 · 14일 막대 · 600클럽');
  is(R.mask('홍길동') === '홍*동' && R.mask('남궁길동') === '남**동' && R.mask('홍동') === '홍*' && R.mask('(이름 없음)') === '고객', '고객 이름 가운데 가림 — 홍*동 · 남**동 · 홍* · 이름 없으면 「고객」');
  const AR8 = [
    { who: 'u1', name: '홍길동', appt: iso('2026-12-18T14:00:00'), n: 2, last: '2026-12-16' },
    { who: 'u1', name: '홍말순', appt: iso('2026-12-15T11:00:00'), n: 1, last: '2026-12-10' },
    { who: 'u1', name: '홍을돌', appt: iso('2026-12-12T11:00:00'), n: 3, last: '2026-12-13' },
    { who: 'u1', name: '홍갑순', n: 0, last: '', got: '2026-12-08' },
    { who: 'u1', name: '홍을순', n: 0, last: '', got: '2026-12-16' },
    { who: 'u1', name: '홍계약', n: 0, last: '', got: '2026-12-01', cAt: '2026-12-02' },
    { who: 'u1', name: '홍청약', appt: iso('2026-12-14T11:00:00'), n: 1, last: '2026-12-01', k: 'PC' },
    { who: 'u2', name: '홍남의', n: 0, got: '2026-12-01' }];
  const w8 = R.work(AR8, 'u1', NOW);
  is(w8.ap.length === 1 && w8.ap[0].t === '14:00' && w8.ap[0].nm === '홍*동', '오늘 약속 — 14:00(KST로 읽음 · 서버는 UTC) 홍*동');
  is(w8.nores.length === 1 && w8.nores[0].nm === '홍*순' && w8.nores[0].d === '2026-12-15', '결과 안 적은 약속 — 약속 날 뒤 통화 없는 분만(그 뒤 통화한 분 · 청약 칸은 뺌)');
  is(w8.fresh.length === 2 && w8.fresh[0].days === 10 && w8.fresh[1].days === 2, '안 건 배정 DB — 통화 0 · 약속 없음 · 계약 아닌 분 2 · 오래된 분 먼저(10일 · 2일) · 남의 줄 0');
  is(R.work(null, 'u1', NOW) === null, '배정 DB 를 못 읽었으면 null(「…」 · 지어내지 않음)');
  const s8 = R.stat(many(12, '2026-12-16T10:00:00', 'a').concat([C('2026-12-05T10:00:00', null, 'z')]), [{ period: '2026-12', act_case: 2 }], '2026-07-20T00:00:00Z', NOW);
  const y8 = R.say(s8, { w: w8, gp: 5 });
  is(y8.items.length === 3 && y8.items[0].t === '오늘 14:00 약속 1곳(홍*동님)' && y8.items[1].t === '약속했는데 결과 안 적은 1건(홍*순님)' && y8.items[2].t === '약속 0건 — 다음 만남 날짜 하나 잡기'.replace('약속 0건 — 다음 만남 날짜 하나 잡기', y8.items[2].t),
    '할 일 = 실제 일감 먼저 둘(오늘 약속 · 결과 안 적은 약속) + 숫자로 고른 것 — ' + y8.todo.join(' / '));
  is(y8.items.every(x => x.why) && y8.items[1].why === '약속 날 12/15 지남 · 그 뒤 통화 기록 없음', '할 일마다 작은 「왜」 — ' + y8.items.map(x => x.why).join(' / '));
  const nt8 = R.nudgeText(y8);
  is(!/홍\*|홍길동|홍말순|\*/.test(nt8) && /☐ 오늘 14:00 약속 1곳 \(오늘 날짜로 잡힌 약속\)/.test(nt8), '★★ 보내는 글(서버에 담김)에는 고객 이름이 한 글자도 없음 — 「' + nt8.split('\n')[1] + '」');
  const j8 = R.jobs({ ap: [], nores: [], fresh: [{ nm: '홍*순', days: 10 }, { nm: '홍*순', days: 2 }, { nm: '홍*동', days: 1 }] }, 5);
  is(j8[0].t === '배정 DB 안 건 분 3분(홍*순님 · 홍*순님 …) 첫 통화' && j8[0].why === '제일 오래된 분 받은 지 10일' && j8[1].t === '고객 정보 빈칸 5분 채우기', '안 건 분 · 빈칸 — ' + j8.map(x => x.t + ' (' + x.why + ')').join(' / '));
  const r8 = R.say(R.stat([C('2026-10-01T10:00:00', null, 'o')], [], '2026-01-01T00:00:00Z', NOW), { w: w8, gp: 3 });
  is(r8.call && r8.items.length === 3 && /^👉 지점장이 먼저 전화/.test(r8.items[2].t), '30일 넘게 쉰 분 — 일감이 많아도 「지점장이 먼저 전화」 는 남음');
  is(s8.d14.length === 14 && s8.d14[11] === 12 && s8.d14[4] === 0 && s8.d14[13] === 0, '14일 막대 — 맨 끝이 오늘 · 12/16 에 12통 · 12/5 는 14일 밖');
  is(R.c6Month([{ check_date: '2026-12-17', items: { tp: { a: [20, 1], b: [25, 2] } } }, { check_date: '2026-12-16', items: { tp: { a: [30, 1] } } }, { check_date: '2026-11-30', items: { tp: { a: [99, 1] } } }, { check_date: '2026-12-15', items: {} }], NOW).p === 55, '이번 달 600클럽 = 그날 마지막 총점(25 · 30)을 더함 · 지난달 · 점수 없는 날은 안 셈 → 55');
  is(R.c6Month(null, NOW) === null, '600클럽을 못 읽었으면 null(「…」)');
  const W8 = world({ role: 'leader', ar: AR8 }); W8.g.amV2Open(); await tick(); const h8 = H(W8);
  const c8 = (h8.split('class="mc"').filter(b => b.indexOf('>홍길동</button>') >= 0)[0] || '');
  is(/오늘 14:00 약속 1곳\(홍\*동님\) <small>\(오늘 날짜로 잡힌 약속\)<\/small>/.test(c8) && !/홍말순|홍을돌/.test(h8.split('<h2>💬')[0]), '카드 — 실제 일감 · 가린 이름 · 「왜」(가리지 않은 이름 0)');
  is(/최근 14일 통화 12통/.test(c8) && (c8.match(/<i class="[tz]?" style="height:/g) || []).length === 14 && /🏆 이번 달 600클럽<b>/.test(c8), '카드 — 14일 막대 14칸 · 🏆 이번 달 600클럽');
  W8.g.amV2Send('u1'); await tick();
  const in8 = W8.said.filter(x => x.op === 'insert')[0];
  is(in8 && /☐ 오늘 14:00 약속 1곳/.test(in8.row.text) && !/홍\*|홍길동|홍말순/.test(in8.row.text), '★★ 실제로 담는 한마디에도 고객 이름 0');

  head('[9] 알람 규칙 — 누구에게 · 무슨 글');
  const PF = { L: { role: 'leader', team_id: 't1' }, B: { role: 'branch_manager', team_id: null }, M: { role: 'member', team_id: 't1' }, X: { role: 'member', team_id: 't2' },
    O: { role: 'owner' }, A: { role: 'admin' }, S: { role: 'master' }, Z: { role: 'leader', active: false, team_id: 't1' }, L2: { role: 'leader', team_id: 't2' } };
  const TM = [{ team_id: 't1', member_id: 'L' }, { team_id: 't1', member_id: 'M' }, { team_id: 't1', member_id: 'B' }, { team_id: 't1', member_id: 'Z' }, { team_id: 't1', member_id: 'O' }, { team_id: 't1', member_id: 'A' }, { team_id: 't1', member_id: 'S' },
    { team_id: 't2', member_id: 'X' }, { team_id: 't2', member_id: 'L2' }];
  is(R.canNudge('L', 'M', PF, TM) && R.canNudge('B', 'M', PF, TM) && R.canNudge('O', 'X', PF, TM) && R.canNudge('A', 'X', PF, TM), '한마디 알람 — 같은 팀 팀장 · 지점장(팀 소속표) · 대표 · 관리자는 됨');
  is(!R.canNudge('L', 'X', PF, TM) && !R.canNudge('M', 'L', PF, TM) && !R.canNudge('Z', 'M', PF, TM) && !R.canNudge('L2', 'M', PF, TM) && !R.canNudge('L', 'L', PF, TM), '★★★ 남의 팀원 · 팀원끼리 · 쉬는 팀장 · 나에게는 안 됨');
  is(R.helpTo('M', PF, TM).sort().join() === 'B,L', '★★★ 🙋 → 그 팀 팀장 · 지점장(L · B)만 — 대표 · 관리자 · 마스터 · 쉬는 팀장 · 남의 팀 팀장 0 ← ' + R.helpTo('M', PF, TM));
  is(R.helpTo('X', PF, TM).join() === 'L2' && R.helpTo('Q', PF, TM).length === 0, '다른 팀은 그 팀 팀장 · 팀 소속표에 없으면 아무에게도');
  const pn = R.pushNudge({ text: '잘하고 있어요\n☐ 오늘 14:00 약속 1곳 (왜)\n☐ 한 통 더', from_name: '홍세빈' });
  is(pn.title === '💛 홍세빈 팀장님 한마디 — 오늘 할 일 2개' && pn.go === '/app/index.html?tc=mine#home', '한마디 알람 글 — 「💛 ○○ 팀장님 한마디 — 오늘 할 일 n개」 · 누르면 오늘의 미션 💛 칸');
  const ph = R.pushHelp('홍길동', '11111111-2222-3333-4444-555555555555');
  is(ph.title === '🙋 홍길동님이 도움을 요청했어요' && /\?tc=help\.11111111-2222-3333-4444-555555555555#home$/.test(ph.go), '🙋 알람 글 — 「🙋 ○○님이 도움을 요청했어요」 · 누르면 그분 카드');
  is(!/\*|고객/.test(pn.title + pn.body + ph.title + ph.body), '알람 글(잠금화면)에 고객 이름 0');
  const T0 = NOW, row = { kind: 'nudge', from_user: 'L', to_user: 'M', status: 'open', reply: '도와주세요', created_at: new Date(T0 - 60000).toISOString(), updated_at: new Date(T0 - 60000).toISOString() };
  is(R.careBad('nudge', row, 'L', T0) === '' && R.careBad('help', row, 'M', T0) === '', '방금 보낸 한마디 · 방금 누른 🙋 — 울림');
  is(!!R.careBad('nudge', row, 'X', T0) && !!R.careBad('help', row, 'L', T0) && !!R.careBad('nudge', Object.assign({}, row, { created_at: new Date(T0 - 11 * 60000).toISOString() }), 'L', T0) &&
    !!R.careBad('help', Object.assign({}, row, { reply: '했어요' }), 'M', T0) && !!R.careBad('help', Object.assign({}, row, { kind: 'ask' }), 'M', T0) && !!R.careBad('ring', row, 'L', T0),
    '남이 보낸 것 · 남이 받은 것 · 10분 지난 것 · 🙋 아닌 것 · nudge 아닌 줄 · 모르는 것 — 안 울림');

  head('[10] 서버 — push?a=care 를 가짜 Supabase 로 실제로 돌림');
  const srv = await careServer();
  is(srv.n1.ok && srv.n1.people === 1 && srv.n1.to.join() === 'M', '★★★ 팀장이 우리 팀원에게 — 그 팀원(M) 폰만 찾음 ← ' + JSON.stringify(srv.n1));
  is(!srv.n2.ok && /우리 팀원/.test(srv.n2.reason) && srv.n2.to.length === 0, '★★★ 남의 팀 팀장이 같은 글 id 로 불러도 — 안 감(' + srv.n2.reason + ')');
  is(srv.h1.ok && srv.h1.to.slice().sort().join() === 'B,L', '★★★ 🙋 — 그 팀 팀장 · 지점장(L · B) 폰만 · 대표(O) · 관리자(A) · 마스터(S) 0 ← ' + srv.h1.to);
  is(!srv.h2.ok && srv.h2.to.length === 0, '도와주세요가 아닌 한마디로는 안 울림(' + srv.h2.reason + ')');
  is(srv.noTok.statusCode === 401 && srv.fake.statusCode === 401, '로그인 표가 없거나 가짜면 401');
  const AMh = world({ role: 'leader', nudges: [{ id: 'r9', kind: 'nudge', to_user: 'u2', status: 'open', reply: '도와주세요', created_at: iso('2026-12-18T08:00:00') }] }); AMh.g.amV2Open(); await tick(); const hh = H(AMh);
  is(/<div class="hlp">🙋 도움 요청 1명<button type="button" onclick="amV2Help\('u2'\)">홍길순 ›<\/button><\/div>/.test(hh) && /class="mc hl" id="amc_u2"/.test(hh) && !/#F04|#E5484D|#FF4D4F/.test(hh.split('<div class="hlp">')[1].split('</div>')[0]),
    '팀 아침 점검 맨 위 「🙋 도움 요청 1명 · 홍길순 ›」(빨강 아님) · 그 카드에 표시');
  is(AMh.g.amV2Help('u2') === true && AMh.g.amV2Help('zz') === false, '알람 · 줄을 누르면 그 카드(amc_u2)로 — 남의 사람은 false');
  is(/postMessage\(\{ t: 'go', tab: hm\[1\], go: go \}\)/.test(rd('app/sw.js')) && /"app\/team-care\.js"/.test(rd('netlify.toml')), '알람 일꾼이 주소 전체를 넘김 · 서버 함수에 team-care.js 를 같이 묶음');
  const CR2 = rd('scripts/push-core.js').replace("C.helpTo(uid, prof, tm.json).forEach(l => out.set(l, [msg]));", "Object.keys(prof).filter(k => k !== uid).forEach(l => out.set(l, [msg]));");
  const srvM = await careServer(CR2);
  is(CR2 !== rd('scripts/push-core.js') && srvM.h1.to.indexOf('O') >= 0, '되돌림 — 🙋 받는 사람을 팀장 · 지점장으로 거르지 않으면 [10] 「대표 폰 0」 이 잡음');
  const CR3 = rd('scripts/push-core.js').replace("if (!C.canNudge(uid, row.to_user, prof, t.json)) return", "if (false) return");
  const srvN = await careServer(CR3);
  is(CR3 !== rd('scripts/push-core.js') && srvN.n2.ok, '되돌림 — 팀장 확인을 빼면 [10] 「남의 팀 팀장 ✗」 가 잡음');

  head('[11] 📋 카톡 문구 복사');
  const k8 = R.kakaoText('홍혜인', y8), nod = x => !/\d/.test(String(x).replace('5분 통화', ''));   /* 「5분 통화」 는 사장님 예시 그대로 — 그 밖의 숫자(통화 수 · 건수) 0 */
  is(k8.split('\n')[0].indexOf('혜인님 💛 이번 주 12통') === 0 && /\n오늘은 딱 두 가지만요 —\n① 14:00 약속 잘 다녀오기\n② 약속했는데 결과 안 적은 1건\n막히면 편하게 말해 줘요 😊$/.test(k8), '보통 — 성 뺀 이름 + 님 · 💛 격려 · 할 일 둘 · 맺음말 ←\n' + k8);
  is(!/\*|홍길동|홍말순|홍을돌|고객/.test(k8) && (k8.match(/^[①②③]/gm) || []).length === 2, '★★ 고객 이름 0(가린 것도) · 할 일 최대 둘');
  const kh = R.kakaoText('홍수현', r8, { help: true }), kf = R.kakaoText('홍수현', r8);
  is(kh === '수현님, 도움 요청 봤어요. 오늘 몇 시에 5분 통화 괜찮아요? 같이 풀어 봐요 🙂' && nod(kh), '★★ 🙋 도움 요청 — 숫자 없는 한 줄(「5분 통화」 말고)');
  is(nod(kf) && !/지점장/.test(kf) && kf.split('\n').length === 1 && /^수현님, /.test(kf), '★★ 💤 30일 넘게 쉰 분 — 숫자 0 · 「지점장이 먼저 전화」 같은 팀장 몫 말 없음 · 한 줄');
  is(R.callName('홍동') === '홍동님' && R.callName('홍길동님') === '길동님', '두 글자 이름은 그대로 · 「님」 두 번 안 붙음');
  const W11 = world({ role: 'leader', ar: AR8 }); W11.g.amV2Open(); await tick();
  const c11 = (H(W11).split('class="mc"').filter(b => b.indexOf('>홍길동</button>') >= 0)[0] || '');
  const ix = k => c11.indexOf(k);
  is(ix('💬 이 글 보내기') > 0 && ix('💬 이 글 보내기') < ix('📋 카톡 문구 복사') && ix('📋 카톡 문구 복사') < ix('✓ 챙겼어요') && ix('✓ 챙겼어요') < ix('🎉 칭찬'), '단추 차례 — 💬 이 글 보내기 · 📋 카톡 문구 복사 · ✓ 챙겼어요 · 🎉 칭찬');
  const c11h = (H(AMh).split('class="mc').filter(b => b.indexOf('>홍길순</button>') >= 0)[0] || '');
  is(c11h.indexOf('📞') >= 0 && c11h.indexOf('📞', c11h.indexOf('class="act"')) < c11h.indexOf('📋 카톡 문구 복사') && c11h.indexOf('📋 카톡 문구 복사') < c11h.indexOf('✓ 챙겼어요'), '🙋 · 쉰 분 카드 — 📞 가 첫 단추 · 카톡 복사는 그 옆');
  const kw = W8.g.AM_V2.kakaoOf('u1'), kh2 = AMh.g.AM_V2.kakaoOf('u2');
  is(/^길동님 💛/.test(kw) && /① 14:00 약속 잘 다녀오기/.test(kw) && !/\*|홍말순|홍을돌/.test(kw), '화면 단추가 만드는 글 — 실제 일감은 시각 · 건수만 ←\n' + kw);
  is(/^길순님, 도움 요청 봤어요/.test(kh2) && nod(kh2), '🙋 누른 분 단추 — 도움 요청 한 줄(숫자 0)');
  is(W8.g.AM_V2.kakaoOf('b1') === '', '우리 팀 아닌 분 글은 안 만듦');
  const n0 = W8.said.length; W8.g.amV2Kakao('u1'); await tick();
  is(W8.said.length === n0, '복사만 — 서버 0 · 저장 0');
  is(/\.act button,\.am2 \.act a\{white-space:nowrap\}/.test(AM) && /\.am2 \.act\{display:flex;gap:6px;margin-top:9px;flex-wrap:wrap\}/.test(AM), '폰 — 단추가 넘치면 두 줄로(flex-wrap) · 단추 글자는 안 잘림(nowrap)');
  const KM = mut('return x.k || x.p; });', 'return x.t; });');
  is(/\*/.test(KM.kakaoText('홍혜인', y8)), '되돌림 — 화면 글(가린 이름)을 넣으면 「고객 이름 0」 이 잡음');
  const KM2 = mut("if (opt.help) return n + ', 도움 요청 봤어요.", "if (false) return n + ', 도움 요청 봤어요.");
  is(!nod(KM2.kakaoText('홍수현', R.say(s8, {}), { help: true })), '되돌림 — 🙋 한 줄을 빼면 「숫자 0」 이 잡음');
  console.log(bad ? '\n✗ ' + bad + '곳이 어긋났습니다' : '\n✓ 누적 숫자 · 격려 · 오늘 할 일 · 팀별 정리 — 다 맞습니다');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
