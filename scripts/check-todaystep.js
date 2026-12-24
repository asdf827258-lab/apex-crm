/* ═══════════════════════════════════════════════════════════
   check-todaystep.js — ☀ <b>오늘의 한 걸음</b> 카드가 말한 대로 서나 (판 X1150)

   사업단장 말씀 (2026-12-18) — 「응 CRM카드로 그리고 업적까지 독려할수 있도록 작은거 부터 터치할수 있도록
   이제 우리가 만든 시스템으로 오늘에서 해결해주고 독려해줘야만해, 그리고 오늘의 동기부여 명언까지 !!」

   ── 보는 것 (브라우저 없이 · 몇 초) ────────────────────────────────
     [1] ★  오늘의 한 줄 — 60개 · 겹침 없음 · 45자 안 · 수익 약속 말 없음 · 날짜로 돌고 날마다 바뀜
     [2] ★★ 사다리 — 한국 날짜 · 월요일 시작 · 칸 여섯의 셈 · 아직 안 된 첫 칸이 「오늘 한 걸음」 · 다 채우면 축하
     [3] ★★ 지점장 셈 — 우리 팀원에게 간 것만 · 보냄/했어요/바빠요/아직 · 본인 · 쉬는 사람 · 대표 · 시험 계정 빠짐
     [4] ★★ 그림 — 가짜 서버로 카드를 그려 봄: 받은 한마디 단추 · 누르면 status · reply 만 고침 · 지점장만 팀 칸 · 보내기는 nudge
     [5] ★  이음 — 새 「오늘」 인사 밑 한 줄 · index.html 이 두 파일을 home-v2 뒤에 실음 · 새 저장 자리 없음 · 지우기 없음
     [6] ★★ 되돌림 — 월요일을 일요일로 · 통화 3을 1로 · 팀 거름을 빼면 이 자가 웁니다 (8번)
   ═══════════════════════════════════════════════════════════ */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = m => console.log('\n' + m);
const rd = p => fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const STEP = rd('app/today-step.js'), QUO = rd('app/today-quotes.js'), HV2 = rd('app/home-v2.js'), IDX = rd('app/index.html');

function ruleOf(src) { const m = { module: { exports: {} } }; vm.runInNewContext(src, m); return m.module.exports; }
const R = ruleOf(STEP), QL = ruleOf(QUO).list;
const KST = 9 * 3600e3;
const at = s => Date.parse(s + '+09:00');

/* ── [1] 한 줄 ── */
head('[1] 오늘의 한 줄');
is(Array.isArray(QL) && QL.length === 60, '60개 — ' + (QL && QL.length));
is(new Set(QL).size === QL.length, '겹치는 줄 없음');
const long = QL.filter(q => q.length > 45);
is(!long.length, '모두 45자 안 — 홈 카드 한 줄 ' + (long.length ? '「' + long[0] + '」' : ''));
const BAN = /(수익|소득|\d+\s*(만|억|천)\s*원|억대|연봉|보장해|무조건|100%|확실히 벌)/;
const bq = QL.filter(q => BAN.test(q));
is(!bq.length, '수익 · 소득을 약속하는 말 없음 ' + (bq[0] || ''));
const q1 = R.quote(at('2026-12-18T07:00:00'), QL), q1b = R.quote(at('2026-12-18T23:59:00'), QL), q2 = R.quote(at('2026-12-19T00:01:00'), QL);
is(q1 && q1 === q1b, '같은 한국 날짜면 같은 줄');
is(q2 && q2 !== q1, '다음 날(자정 지나 1분)이면 다른 줄');

/* ── [2] 사다리 ── */
head('[2] 작은 것부터 업적 사다리');
const NOW = at('2026-12-18T10:00:00');   /* 금요일 */
is(new Date(R.weekStartMs(NOW) + KST).toISOString().slice(0, 16) === '2026-12-14T00:00', '이번 주 = 월요일 0시(한국) — ' + new Date(R.weekStartMs(NOW) + KST).toISOString().slice(0, 16));
is(new Date(R.dayStartMs(at('2026-12-18T00:30:00')) + KST).toISOString().slice(0, 10) === '2026-12-18', '자정 30분 뒤도 오늘(한국 날짜)');
const iso = s => new Date(at(s)).toISOString();
let L = R.ladder(null, null, NOW);
is(L.cur === 0 && !L.steps[0].known, '못 읽었으면 첫 칸 · 숫자 안 지어냄(known=false)');
L = R.ladder([], {}, NOW);
is(L.cur === 0 && L.steps[0].n === 0, '기록 0 → ① CRM 기록 1건이 오늘 한 걸음');
L = R.ladder([{ call_at: iso('2026-12-18T09:00:00') }], {}, NOW);
is(L.steps[0].done && L.cur === 1 && L.steps[1].n === 1, '오늘 1건 → ① ✓ · ② 이번 주 통화 1/3');
L = R.ladder([{ call_at: iso('2026-12-17T23:50:00') }], {}, NOW);
is(!L.steps[0].done, '어제 밤 기록은 오늘 기록이 아님');
L = R.ladder([{ call_at: iso('2026-12-13T12:00:00') }, { call_at: iso('2026-12-18T09:00:00') }], {}, NOW);
is(L.steps[1].n === 1, '지난주 일요일 통화는 이번 주에 안 셈');
const C3 = [{ call_at: iso('2026-12-14T10:00:00') }, { call_at: iso('2026-12-16T10:00:00') }, { call_at: iso('2026-12-18T09:00:00'), appointment_at: iso('2026-12-20T14:00:00') }];
L = R.ladder(C3, {}, NOW);
is(L.steps[1].done && L.steps[2].done && L.cur === 3, '통화 3 · 앞으로 약속 1 → ④ 만남이 오늘 한 걸음');
L = R.ladder(C3.concat([{ appointment_at: iso('2026-12-17T15:00:00') }]), { act_case: 0, goal_prem: 300, act_prem: 0 }, NOW);
is(L.steps[3].done && L.cur === 4, '이번 주 약속 시각이 지났으면 만남 ✓ → ⑤ 이번 달 계약');
L = R.ladder(C3.concat([{ appointment_at: iso('2026-12-17T15:00:00') }]), { act_case: 1, goal_prem: 300, act_prem: 120 }, NOW);
is(L.cur === 5 && L.steps[5].n === 40, '계약 1건 → ⑥ 목표 40%');
L = R.ladder(C3.concat([{ appointment_at: iso('2026-12-17T15:00:00') }]), { act_case: 1, goal_prem: 0, act_prem: 120 }, NOW);
is(L.cur === 5 && L.steps[5].noGoal, '목표가 없으면 ⑥ 「목표 정하기」 (100% 로 치지 않음)');
L = R.ladder(C3.concat([{ appointment_at: iso('2026-12-17T15:00:00') }]), { act_case: 2, goal_prem: 300, act_prem: 310 }, NOW);
is(L.all && L.cur === -1, '여섯 칸 다 → 축하');

/* ── [3] 지점장 셈 ── */
head('[3] 우리 팀 오늘 한마디');
const ME = 'u-me';
const PROF = [
  { id: ME, name: '홍길동', role: 'leader', active: true },
  { id: 'u-a', name: '홍길순', role: 'member', active: true },
  { id: 'u-b', name: '홍길자', role: 'member', active: true },
  { id: 'u-c', name: '홍길남', role: 'member', active: false },
  { id: 'u-d', name: '셀프검증계정', role: 'member', active: true },
  { id: 'u-e', name: '홍대표', role: 'admin', active: true }
];
const TM = [{ team_id: 't1', member_id: ME }, { team_id: 't1', member_id: 'u-a' }, { team_id: 't1', member_id: 'u-b' }, { team_id: 't1', member_id: 'u-c' }, { team_id: 't1', member_id: 'u-d' }, { team_id: 't1', member_id: 'u-e' },
  { team_id: 't2', member_id: 'u-f' }];
PROF.push({ id: 'u-f', name: '홍옆팀', role: 'member', active: true });
const MEM = R.teamOf(PROF, ME, TM);
is(!MEM.some(m => m.id === 'u-f'), '★ 다른 팀(소속표 t2) 사람은 안 섬 — profiles.team_id 가 아니라 team_members 로 가름');
is(MEM.map(m => m.id).join() === 'u-b,u-a' || MEM.map(m => m.id).sort().join() === 'u-a,u-b', '팀원 = 본인 · 쉬는 사람 · 시험 계정 · 대표 빼고 둘 — ' + MEM.map(m => m.name).join(','));
const S = R.leadSum([
  { to_user: 'u-a', status: 'done' }, { to_user: 'u-b', status: 'open' }, { to_user: 'u-b', status: 'rejected' },
  { to_user: 'u-x', status: 'open' }   /* 다른 팀 — 안 셈 */
], MEM);
is(S.sent === 3 && S.done === 1 && S.rej === 1 && S.open === 1, '보냄 3 · ✅ 1 · 🙏 1 · 아직 1 (다른 팀 줄은 안 셈)');
is(S.names.length === 2 && S.names[0].nm === '홍길자' && S.names[0].st === 'open', '아직인 사람이 먼저 · 한 사람에 여럿이면 「아직」');

/* ── [4] 그림 (가짜 서버) ── */
head('[4] 카드 그림 · 단추');
function fakeWin(role) {
  const log = [];
  const rows = {
    apex_todo_requests_open: [{ id: 'r1', from_name: '윤단장', text: '오늘 한 분만 더 <b>연락</b>', kind: 'nudge', created_at: '' }],
    calls: [{ call_at: new Date().toISOString() }],
    profiles: PROF, team_members: TM,
    nudge: [{ to_user: 'u-a', status: 'done' }]
  };
  function q(tbl) {
    const st = { tbl, ops: [] };
    const ch = {
      select(c) { st.ops.push(['select', c]); return ch; },
      eq(k, v) { st.ops.push(['eq', k, v]); return ch; }, or(x) { st.ops.push(['or', x]); return ch; },
      gte(k, v) { st.ops.push(['gte', k, v]); return ch; }, order() { return ch; }, limit() { return ch; },
      update(o) { st.ops.push(['update', o]); return ch; }, insert(o) { st.ops.push(['insert', o]); return ch; },
      delete() { st.ops.push(['delete']); return ch; },
      then(ok) {
        log.push(st);
        let data = [];
        if (tbl === 'apex_todo_requests' && st.ops.some(o => o[0] === 'eq' && o[1] === 'status')) data = rows.apex_todo_requests_open;
        else if (tbl === 'apex_todo_requests' && st.ops.some(o => o[0] === 'eq' && o[1] === 'kind')) data = rows.nudge;
        else if (rows[tbl]) data = rows[tbl];
        return Promise.resolve(ok({ data, error: null }));
      }
    };
    return ch;
  }
  const els = {};
  const doc = {
    getElementById: id => els[id] || null,
    createElement: () => ({ set textContent(v) {}, id: '' }),
    head: { appendChild() {} }
  };
  const w = {
    document: doc, OS: { profile: { id: ME, name: '홍길동', role, team_id: 't1' } },
    osClient: () => ({ from: q }), PF: { loaded: true, mine: { act_case: 0, goal_prem: 300, act_prem: 0 } },
    setInterval: () => 0, clearInterval() {}, toast() {}, Promise, Date, Math, JSON, String, Object, Array
  };
  w.window = w;
  /* ★ 2026-12-24 — 카드가 처음엔 접힌 채로 섭니다 (사장님 「폰에서 접기」 · 판 X1105 예산).
       기억하는 곳은 앱의 hmFoldOpen / hmFoldSet 하나라, 가짜 창에도 그 둘을 둡니다.
       아래 [3][4] 는 <b>사다리·지점장 칸이 무엇을 말하나</b>를 재는 자리이지
       「처음에 펴져 있나」 가 아니므로, 재기 전에 펴 둡니다.
       「접은 채로도 안 숨나」(6번)는 따로 아래에서 잽니다. */
  var _fold = {};
  w.hmFoldOpen = function (k) { return _fold[k] === true; };
  w.hmFoldSet = function (k, v) { _fold[k] = !!v; };
  return { w, log, els };
}
async function run(role) {
  const F = fakeWin(role);
  const box = Object.assign({}, F.w); box.module = undefined;
  vm.runInNewContext(QUO.replace("typeof module !== 'undefined' && module.exports", 'false'), F.w);
  vm.runInNewContext(STEP, F.w);
  const T = F.w.TSTEP;
  const hFold = T.html();            /* 접힌 채 — 아래 [6] 에서 잽니다 */
  T.fold();                          /* 펴고 속을 잽니다 */
  const h0 = T.html();
  const b = { innerHTML: '' }; F.els.tstep = b;
  await new Promise(r => setImmediate(r)); await new Promise(r => setImmediate(r));
  return { F, T, h0, hFold, b };
}
(async () => {
  const A = await run('member');
  is(/<section class="tsp" id="tstep">/.test(A.h0) && /☀ 오늘의 한 걸음/.test(A.h0), '카드가 선다');
  is(QL.some(q => A.h0.indexOf(q.replace(/&/g, '&amp;')) >= 0), '오늘의 한 줄이 들어 있다');
  /* ★ 2026-12-24 — 접은 채로도 <b>숨지 않아야</b> 합니다. 사장님께서 데인 자리입니다 —
       알람이 「다 됐다」 로 보이자 켜기 단추를 아예 안 세워 되돌릴 길이 없었습니다
       (CLAUDE.md 6번 「다 됐다로 보이는 상태에서 고칠 단추를 감추지 않는다」).
       그래서 접힌 판에도 ① 제목 ② 오늘의 한 줄 ③ 받은 한마디 ④ 펼치기 단추가 서야 하고,
       속(사다리 · 지점장 · 판 단추)만 접혀야 합니다. */
  is(/\u2600 \uc624\ub298\uc758 \ud55c \uac78\uc74c/.test(A.hFold) && /class="tspf"/.test(A.hFold) &&
     /TSTEP\.fold\(\)/.test(A.hFold) && /\uc0ac\ub2e4\ub9ac \ubcf4\uae30/.test(A.hFold),
     '접은 채로도 제목 · 펼치기 단추가 선다 (6번 — 숨기지 않습니다)');
  is(!/\uc624\ub298 \ud55c \uac78\uc74c \u00b7 \d\ubc88\uc9f8 \uce78/.test(A.hFold) && A.hFold.length < A.h0.length,
     '접으면 속(사다리 · 지점장)은 접힌다 — 접힌 ' + A.hFold.length + '자 < 편 ' + A.h0.length + '자');
  const H = A.b.innerHTML;
  is(/💬 받은 한마디/.test(H) && /윤단장/.test(H) && /&lt;b&gt;연락/.test(H), '받은 한마디 — 보낸 사람 · 글(태그는 글자로)');
  is(/TSTEP\.done\('r1'\)">✅ 했어요/.test(H) && /TSTEP\.busy\('r1'\)">🙏 바빠요/.test(H), '두 단추 ✅ 했어요 · 🙏 바빠요');
  is(/오늘 한 걸음 · 2번째 칸/.test(H) && /이번 주 통화 3통/.test(H) && /지금 1통 \/ 3/.test(H), '오늘 기록 1건 → 2번째 칸 「이번 주 통화 3통 · 지금 1통 / 3」');
  is(!/우리 팀 오늘 한마디/.test(H), '팀원에게는 팀 칸이 안 선다');
  const rq = A.F.log.find(s => s.tbl === 'apex_todo_requests');
  is(rq && rq.ops.some(o => o[0] === 'eq' && o[1] === 'to_user' && o[2] === ME) && rq.ops.some(o => o[0] === 'eq' && o[1] === 'status' && o[2] === 'open'), '받은 것 = to_user 나 · status open');
  const cl = A.F.log.find(s => s.tbl === 'calls');
  is(cl && cl.ops.some(o => o[0] === 'eq' && o[1] === 'created_by' && o[2] === ME), '통화 = created_by 나만');
  A.T.done('r1');
  await new Promise(r => setImmediate(r));
  const up = A.F.log.find(s => s.ops.some(o => o[0] === 'update'));
  const uo = up && up.ops.find(o => o[0] === 'update')[1];
  is(uo && Object.keys(uo).sort().join() === 'reply,status' && uo.status === 'done' && uo.reply === '했어요', '✅ 했어요 → status done · reply 「했어요」 두 칸만 고침');
  is(/고마워요!/.test(A.b.innerHTML) && !/TSTEP\.done\('r1'\)/.test(A.b.innerHTML), '누르면 카드에서 빠지고 「고마워요!」');

  const B = await run('leader');
  const HB = B.b.innerHTML;
  is(/👥 우리 팀 오늘 한마디/.test(HB) && /보냄 1/.test(HB) && /✅ 1/.test(HB) && /✅ 홍길순/.test(HB), '지점장 — 보냄 · ✅ · 이름');
  B.T.send(0);
  B.F.els.tstepTo = { value: '*' }; B.F.els.tstepTx = { value: ' 오늘 한 분만 더 ', focus() {} };
  B.T.send(1);
  await new Promise(r => setImmediate(r));
  const ins = B.F.log.find(s => s.ops.some(o => o[0] === 'insert'));
  const io = ins && ins.ops.find(o => o[0] === 'insert')[1];
  is(Array.isArray(io) && io.length === 2 && io.every(x => x.kind === 'nudge' && x.text === '오늘 한 분만 더' && !('from_user' in x) && !('status' in x)) && io.map(x => x.to_user).sort().join() === 'u-a,u-b',
    '「우리 팀 모두」 → 팀원 둘에게 nudge 한 줄씩 (보낸 사람 · 상태는 서버가 박음)');
  const C = await run('member');
  C.F.w.OS.profile = null;
  is(C.T.html() === '', '로그인 전이면 아무것도 안 그림');

  /* ── [5] 이음 ── */
  head('[5] 이음');
  /* ★ 2026-12-24 모아 붙이며 — 이 줄은 처음에 소스 글자를 통째로, 다음엔 「인사 묶음
       바로 밑」 을 못 박아 두었습니다. 둘 다 <b>지금 어떻게 생겼는가</b>였습니다 (8번 ★).
       ☀ 카드가 인사 밑에 서니 단계별 위 칸이 여섯이 되어 사장님 규칙 셋이 깨져
       (check-todaytop · check-jvbflow · check-easy) <b>단계별·600클럽 아래로 내렸습니다.</b>
       이 자가 지켜야 할 것은 자리가 아니라 ① 오늘 화면이 <b>부른다</b>는 것과
       ② <b>T 로 감싸</b> 못 그려도 화면이 안 깨진다는 것입니다 — 그 둘만 잽니다.
       ⚠ 자리는 이 자가 아니라 check-todaytop(단계별 위엔 다섯까지)이 지킵니다 — 한 곳만 (5번). */
  var _ret = HV2.slice(HV2.indexOf('return topHtml()'));
  _ret = _ret.slice(0, _ret.indexOf('layCol(LY.R') + 40).replace(/\/\*[\s\S]*?\*\//g, '');
  var _st = _ret.search(/T\(function \(\) \{ return g\.TSTEP \? g\.TSTEP\.html\(\) : ''; \}, ''\)/);
  is(_st > 0, '새 「오늘」 이 T 로 감싸 부름 (못 그려도 화면은 안 깨짐)');
  const iH = IDX.indexOf('<script src="home-v2.js"></script>'), iQ = IDX.indexOf('<script src="today-quotes.js"></script>'), iS = IDX.indexOf('<script src="today-step.js"></script>');
  is(iH > 0 && iQ > iH && iS > iQ, 'index.html 이 home-v2 → today-quotes → today-step 차례로 실음');
  const code = STEP.replace(/\/\*[\s\S]*?\*\//g, '');
  is(!/localStorage|sessionStorage/.test(code), '이 기기에 새로 담는 것 없음');
  is(!/\.delete\(|\.upsert\(/.test(code), '지우기 · 덮어쓰기 없음');
  const froms = (code.match(/from\('([a-z_]+)'\)/g) || []).map(s => s.slice(6, -2));
  is(froms.every(t => ['apex_todo_requests', 'calls', 'profiles', 'team_members'].indexOf(t) >= 0), '읽는 표 = apex_todo_requests · calls · profiles · team_members (+ 목표는 기존 PF) — ' + Array.from(new Set(froms)).join(','));
  is(/\.update\(\{ status: st, reply: reply \}\)/.test(code), '고치는 것은 status · reply 뿐');
  is(/S\.at && Date\.now\(\) - S\.at < 60000/.test(code), '서버는 1분에 한 번만');

  /* ── [6] 되돌림 ── */
  head('[6] 되돌림 — 고장 내면 이 자가 우나');
  const mut = (a, b) => ruleOf(STEP.replace(a, b));
  const M1 = mut('((dow + 6) % 7)', '(dow % 7)');
  is(new Date(M1.weekStartMs(NOW) + KST).toISOString().slice(0, 10) !== '2026-12-14', '주 시작을 일요일로 바꾸면 [2] 가 잡음');
  const M2 = mut('call3: 3', 'call3: 1');
  is(M2.ladder([{ call_at: iso('2026-12-18T09:00:00') }], {}, NOW).cur !== 1, '통화 3을 1로 줄이면 [2] 가 잡음');
  const M4 = mut('if (r && mine[r.team_id]) ids[r.member_id] = 1;', 'if (r) ids[r.member_id] = 1;');
  is(M4.teamOf(PROF, ME, TM).some(m => m.id === 'u-f'), '팀 가름을 풀면(모든 팀) [3] 이 잡음');
  const M3 = mut("ids[p.id] && p.id !== me && p.active !== false && ['admin', 'owner'].indexOf(p.role) < 0 && SKIP_NAMES.indexOf(p.name) < 0", 'true');
  is(M3.teamOf(PROF, ME, TM).length !== 2, '팀 거름을 빼면 [3] 이 잡음');

  console.log(bad ? '\n✗ ' + bad + '곳이 어긋났습니다' : '\n✓ 오늘의 한 걸음 — 다 맞습니다');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
