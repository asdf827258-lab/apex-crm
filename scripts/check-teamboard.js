/* ═══════════════════════════════════════════════════════════
   check-teamboard.js — 📊 <b>팀 관리판</b>이 말한 대로 서나 (판 X1152)

   사업단장 말씀 (2026-12-18) 「각 리더들이, 또는 내가 전체적인 관리할수 있도록도 시스템 짜줘」

   ── 보는 것 (브라우저 없이 · 몇 초) ────────────────────────────────
     [1] ★★★ 누가 보이나 — 단장님 전원 · 지점장은 팀 소속표로 같은 팀만(직원 정보 team_id 가 같아도 남의 팀은 안 섬) ·
          본인 · 쉬는 사람 · 대표 · 시험 계정 빠짐 · 팀원 계정은 아무도 안 보임
     [2] ★★ 한 사람 한 줄 — 사다리(today-step 의 ladder 그대로) · 이번 주 통화 · 약속 · 실적(못 읽으면 null — 0 아님) ·
          오늘 한마디(아직 > 바빠요 > 했어요) · 마지막 통화일 · 막힌 사람 먼저
     [3] ★★ 맨 위 — 팀마다 사다리 칸별 인원 · ✅/🙏/아직/안 보냄 · 7일 통화 0
     [4] ★★ 그림 — 가짜 서버로 열어 봄: 다른 팀 이름 0 · 칭찬 · 한마디는 그 사람에게 nudge 한 줄 · 범위 밖 사람에게는 안 감
     [5] ★  이음 — 카드 단추 · index.html 차례 · 새 저장 없음 · 지우기 없음 · migration_93 이 넓히기만
     [6] ★★ 되돌림 — 팀 거름을 빼면 · 정렬을 뒤집으면 · 범위 확인을 빼면 이 자가 웁니다 (8번)
   ═══════════════════════════════════════════════════════════ */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = m => console.log('\n' + m);
const rd = p => fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const BOARD = rd('app/team-board.js'), STEP = rd('app/today-step.js'), IDX = rd('app/index.html'), M93 = rd('migration_93_perf_teammate.sql');
function ruleOf(src) { const m = { module: { exports: {} } }; vm.runInNewContext(src, m); return m.module.exports; }
const B = ruleOf(BOARD), R = ruleOf(STEP);
const at = s => Date.parse(s + '+09:00'), iso = s => new Date(at(s)).toISOString();
const NOW = at('2026-12-18T10:00:00');

/* ★ 상자 안의 시계도 NOW 로 못 박는다 — 안 그러면 자가 죽집니다 (8번)
   낱개 시험은 rows(…, NOW, R) 로 시각을 넘겨 멀정했지만, 그리기 시험은
   app/team-board.js 의 <b>Date.now()</b> 를 타서 <b>진짜 오늘</b>을 봤습니다.
   그래서 견본의 12-18 통화가 <b>날이 지나자 7일 밖으로 밀려</b>,
   앱은 한 글자도 안 바뀜는데 2026-12-25 에 빨간불이 켜졌습니다
   (기다린 「7일 통화 0 · 1명」 → 진짜 「· 2명」).
   ⚠ 이 자가 지키려는 것은 「7일 안에 통화 없는 사람을 세는가」 이지
   「오늘이 며칠인가」 가 아닙니다. 날짜를 걸개로 삼지 않습니다 (8번). */
const RealDate = Date;
class PinnedDate extends RealDate {
  constructor(...a) { super(...(a.length ? a : [NOW])); }
  static now() { return NOW; }
}

/* 가짜 장부 — 홍길동 집안 */
const PROF = [
  { id: 'L1', name: '홍팀장', role: 'leader', active: true, team_id: 'T0' },
  { id: 'L2', name: '홍옆팀장', role: 'leader', active: true, team_id: 'T0' },
  { id: 'A1', name: '홍길순', role: 'member', active: true, team_id: 'T0' },
  { id: 'A2', name: '홍길자', role: 'member', active: true, team_id: 'T9' },
  { id: 'A3', name: '홍쉼', role: 'member', active: false },
  { id: 'A4', name: '셀프검증계정', role: 'member', active: true },
  { id: 'B1', name: '홍옆팀원', role: 'member', active: true, team_id: 'T0' },   /* 직원 정보 팀은 같지만 소속표는 옆 팀 */
  { id: 'C1', name: '홍무소속', role: 'member', active: true },
  { id: 'K', name: '홍대표', role: 'admin', active: true }
];
const TM = [
  { team_id: 't1', member_id: 'L1' }, { team_id: 't1', member_id: 'A1' }, { team_id: 't1', member_id: 'A2' }, { team_id: 't1', member_id: 'A3' }, { team_id: 't1', member_id: 'A4' },
  { team_id: 't2', member_id: 'L2' }, { team_id: 't2', member_id: 'B1' }
];
const TEAMS = [{ id: 't1', name: '홍1팀' }, { id: 't2', name: '홍2팀' }];
const me = id => PROF.find(p => p.id === id);

head('[1] 누가 보이나');
const sL = B.scope(me('L1'), PROF, TM, TEAMS);
is(sL.map(x => x.id).sort().join() === 'A1,A2', '팀장 홍팀장 → 소속표 같은 팀 둘(홍길순 · 홍길자) — ' + sL.map(x => x.name).join(','));
is(!sL.some(x => x.id === 'B1'), '★★ 직원 정보 team_id 가 같아도 소속표가 다른 팀(홍옆팀원)은 안 섬');
is(sL.every(x => x.team === '홍1팀'), '팀 이름 = 소속표 팀');
const sK = B.scope(me('K'), PROF, TM, TEAMS);
is(sK.map(x => x.id).sort().join() === 'A1,A2,B1,C1,L1,L2', '단장님 → 전원(쉬는 사람 · 시험 계정 · 대표 빼고) — ' + sK.length + '명');
is(sK.find(x => x.id === 'C1').team === '팀 미지정', '소속표에 없는 분은 「팀 미지정」');
is(B.scope(me('A1'), PROF, TM, TEAMS).length === 0, '팀원 계정은 아무도 안 보임');
is(B.scope({ id: 'M', role: 'master' }, PROF, TM, TEAMS).length === 0, 'master 등 다른 역할도 안 보임(단장님 · 지점장 · 팀장만)');

head('[2] 한 사람 한 줄');
const calls = [
  { created_by: 'A1', call_at: iso('2026-12-18T09:00:00') }, { created_by: 'A1', call_at: iso('2026-12-16T09:00:00') },
  { created_by: 'A1', call_at: iso('2026-12-15T09:00:00'), appointment_at: iso('2026-12-19T15:00:00') },
  { created_by: 'A2', call_at: iso('2026-12-01T09:00:00') },
  { created_by: 'B1', call_at: iso('2026-12-18T09:00:00') }   /* 범위 밖 — 안 셈 */
];
const perf = [{ owner_id: 'A1', act_case: 1, act_prem: 50, goal_prem: 200 }, { owner_id: 'B1', act_case: 9, act_prem: 999, goal_prem: 1 }];
const nud = [{ to_user: 'A1', status: 'done' }, { to_user: 'A1', status: 'open' }, { to_user: 'B1', status: 'open' }];
const L = B.rows(sL, calls, perf, nud, NOW, R);
const a1 = L.find(r => r.id === 'A1'), a2 = L.find(r => r.id === 'A2');
is(L.length === 2 && !L.some(r => r.id === 'B1'), '범위 밖 사람의 통화 · 실적 · 한마디는 안 섞임');
is(a1.wk === 3 && a1.ap === 1 && a1.cur === 3, '홍길순 — 이번 주 통화 3 · 약속 1 · 사다리 ④ 만남 칸(cur 3)');
is(a1.perf && a1.perf.c === 1 && a1.perf.pct === 25, '실적 — 계약 1건 · 50/200만 = 25%');
is(a1.nudge === 'open', '한마디가 둘이면 「아직」 이 이김');
is(a2.perf === null && a2.c7 === 0 && a2.last === '12/01', '홍길자 — 실적 못 읽음 = null(0 아님) · 7일 통화 0 · 마지막 통화 12/01');
is(L[0].id === 'A2', '막힌 사람 먼저 — 사다리 ① 인 홍길자가 맨 위');
is(R.ladder(calls.filter(c => c.created_by === 'A1'), perf[0], NOW).cur === a1.cur, '사다리 = today-step.js 의 ladder 그대로(두 벌 아님)');

head('[3] 맨 위 요약');
const SM = B.summary(B.rows(sK, calls, perf, nud, NOW, R));
const s1 = SM.find(s => s.team === '홍1팀'), s2 = SM.find(s => s.team === '홍2팀');
is(s1 && s1.n === 3 && s1.st.reduce((a, b) => a + b, 0) === 3, '홍1팀 3명이 사다리 칸에 다 들어감 — ' + (s1 && s1.st.join('/')));
is(s1.open === 1 && s1.none === 2 && s1.idle7 === 2, '홍1팀 — 아직 1 · 안 보냄 2 · 7일 통화 0 둘(홍길자 · 홍팀장)');
is(s2 && s2.open === 1 && s2.idle7 === 1, '홍2팀 — 아직 1 · 7일 통화 0 하나');
is(SM[SM.length - 1].team === '팀 미지정', '「팀 미지정」 은 맨 끝');

/* ── [4] 그림 (가짜 서버) ── */
head('[4] 열어 보기 · 단추');
function fake(meId) {
  const log = [];
  const DATA = { profiles: PROF, team_members: TM, teams: TEAMS, calls, monthly_perf: perf, apex_todo_requests: nud };
  function q(tbl) {
    const st = { tbl, ops: [] };
    const ch = {};
    ['select', 'eq', 'or', 'gte', 'order', 'limit', 'in'].forEach(k => { ch[k] = (...a) => { st.ops.push([k].concat(a)); return ch; }; });
    ch.insert = o => { st.ops.push(['insert', o]); return ch; };
    ch.then = (ok, no) => { log.push(st); return Promise.resolve({ data: st.ops.some(o => o[0] === 'insert') ? null : DATA[tbl], error: null }).then(ok, no); };
    return ch;
  }
  const els = {};
  const body = { appendChild: n => { els[n.id] = n; } };
  const w = {
    document: { getElementById: id => els[id] || null, createElement: () => ({ id: '', style: {}, innerHTML: '', set textContent(v) {} }), head: { appendChild() {} }, body },
    OS: { profile: Object.assign({}, me(meId)) }, osClient: () => ({ from: q }), pfYm: () => '2026-12', toast: m => { w._toast = m; },
    setInterval: () => 0, clearInterval() {}, Promise, Date: PinnedDate, Math, JSON, String, Object, Array
  };
  w.window = w;
  vm.runInNewContext(STEP, w);
  vm.runInNewContext(BOARD, w);
  return { w, log, els };
}
const tick = () => new Promise(r => setImmediate(r));
(async () => {
  const F = fake('L1');
  is(F.w.Date.now() === NOW && new F.w.Date().getTime() === NOW,
     '★ 상자 안 시계가 NOW 로 못 박혀 있다 — 안 그러면 날짜만 지나도 빨간불입니다 (8번)',
     new Date(F.w.Date.now()).toISOString() + ' ≠ ' + new Date(NOW).toISOString());
  is(F.w.TBD.can() === true, '팀장은 열 수 있음');
  F.w.TBD.open();
  for (let i = 0; i < 6; i++) await tick();
  const H = F.els.tbd && F.els.tbd.innerHTML || '';
  is(/📊 팀 관리판/.test(H) && /홍길순/.test(H) && /홍길자/.test(H), '팀 관리판이 서고 우리 팀원 둘');
  is(!/홍옆팀원|홍무소속|홍대표/.test(H), '★★★ 다른 팀 · 무소속 · 대표 이름이 한 자도 없음');
  is(/홍1팀 · 2명/.test(H) && /오늘 한마디 ✅ 0 \/ 🙏 0 \/ 아직 1/.test(H) && /7일 통화 0 · 1명/.test(H), '맨 위 요약 — 팀 · 인원 · 한마디 · 7일 통화 0');
  is(/실적 —/.test(H) && /「—」 = 못 읽음/.test(H), '실적 못 읽은 분은 「—」 + 0 이 아니라는 한 줄');
  const cq = F.log.find(s => s.tbl === 'calls'), inn = cq && cq.ops.find(o => o[0] === 'in');
  is(inn && inn[1] === 'created_by' && inn[2].slice().sort().join() === 'A1,A2', '통화는 우리 팀원 것만 물음(in created_by)');
  F.w.TBD.yay('A2'); await tick();
  const ins = F.log.filter(s => s.ops.some(o => o[0] === 'insert')).map(s => s.ops.find(o => o[0] === 'insert')[1]);
  is(ins.length === 1 && ins[0].to_user === 'A2' && ins[0].kind === 'nudge' && B.PRAISE.indexOf(ins[0].text) >= 0 && !('from_user' in ins[0]), '🎉 칭찬 → 그 사람에게 미리 적힌 칭찬 nudge 한 줄');
  F.w.TBD.yay('B1'); await tick();
  is(F.log.filter(s => s.ops.some(o => o[0] === 'insert')).length === 1, '★ 범위 밖 사람(다른 팀)에게는 안 보냄');
  F.w.TBD.say('A1'); F.els.tbdTx = { value: '  오늘 한 통만 더! ', focus() {} }; F.w.TBD.say('A1', 1); await tick();
  const i2 = F.log.filter(s => s.ops.some(o => o[0] === 'insert')).map(s => s.ops.find(o => o[0] === 'insert')[1]);
  is(i2.length === 2 && i2[1].to_user === 'A1' && i2[1].text === '오늘 한 통만 더!', '💬 한마디 → 적은 글 그대로 그 사람에게');
  const G = fake('A1');
  is(G.w.TBD.can() === false, '팀원은 못 엶');
  G.w.TBD.open(); await tick();
  is(!G.els.tbd, '팀원이 불러도 판이 안 섬');

  head('[5] 이음');
  is(/function boardBtn\(\)/.test(STEP) && /onclick="TBD\.open\(\)"/.test(STEP) && /leadHtml\(\) \+ boardBtn\(\)/.test(STEP), '오늘의 한 걸음 카드에 「📊 팀 관리판」 단추(can 일 때만)');
  const iS = IDX.indexOf('<script src="today-step.js"></script>'), iB = IDX.indexOf('<script src="team-board.js"></script>');
  is(iS > 0 && iB > iS, 'index.html — today-step 뒤에 team-board');
  const code = BOARD.replace(/\/\*[\s\S]*?\*\//g, '');
  is(!/localStorage|sessionStorage|\.delete\(|\.update\(|\.upsert\(/.test(code), '새 저장 · 고치기 · 지우기 없음(insert 하나뿐)');
  const froms = Array.from(new Set((code.match(/from\('([a-z_]+)'\)/g) || []).map(s => s.slice(6, -2))));
  is(froms.every(t => ['profiles', 'team_members', 'teams', 'calls', 'monthly_perf', 'apex_todo_requests'].indexOf(t) >= 0), '읽는 표 — ' + froms.join(','));
  is(/or public\.is_my_teammate\(target\);/.test(M93) && /p\.role in \('admin','owner','master','hq','branch_manager'\)/.test(M93) && /revoke all on function public\.can_see_perf\(uuid\) from public, anon;/.test(M93), 'migration_93 — 예전 조건 그대로 + is_my_teammate 더함 · revoke public, anon');
  is(!/--/.test(M93.replace(/\/\*[\s\S]*?\*\//g, '')), 'SQL 주석은 /* */ 만');

  head('[6] 되돌림');
  const mut = (a, b) => ruleOf(BOARD.replace(a, b));
  is(mut('return (of[p.id] || []).some(function (t) { return mine[t]; });', 'return true;').scope(me('L1'), PROF, TM, TEAMS).some(x => x.id === 'B1'), '팀 거름을 빼면 [1] 이 잡음');
  is(mut('return (sa - sb) ||', 'return (sb - sa) ||').rows(sL, calls, perf, nud, NOW, R)[0].id !== 'A2', '정렬을 뒤집으면 [2] 가 잡음');
  is(/!inScope\(id\)/.test(code) && !/!inScope\(id\)/.test(BOARD.replace('!inScope(id) ||', '')), '범위 확인(inScope)을 빼면 [4] 「범위 밖」 이 잡음');

  console.log(bad ? '\n✗ ' + bad + '곳이 어긋났습니다' : '\n✓ 팀 관리판 — 다 맞습니다');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
