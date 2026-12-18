/* ═══════════════════════════════════════════════════════════
   check-teamcare.js — 💛 <b>팀원 누적 숫자로 격려 + 오늘 할 일 · 팀별 정리</b>가 말한 대로 서나 (판 X1034)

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
  const doc = { head: { appendChild: e => { els[e.id] = e; } }, documentElement: {}, createElement: () => ({ id: '', textContent: '' }), getElementById: id => (id === 'hv2Sheet' ? sheetEl : (els[id] || null)) };
  const TEAMS = { u1: '건우TEAM', u2: '건우TEAM', b1: '미은TEAM', me: 'myTm' in opt ? opt.myTm : '건우TEAM' };
  const DATA = {
    calls: [].concat(many(12, '2026-12-16T10:00:00', 'a').map(c => Object.assign(c, { created_by: 'u1' })), [Object.assign(C('2026-10-01T10:00:00', null, 'q'), { created_by: 'u2' })],
      many(3, '2026-12-17T10:00:00', 'b').map(c => Object.assign(c, { created_by: 'b1' }))),
    monthly_perf: [{ owner_id: 'u1', period: '2026-12', act_case: 2 }, { owner_id: 'b1', period: '2026-12', act_case: 9 }],
    profiles: [{ id: 'u1', created_at: '2026-07-20T00:00:00Z' }, { id: 'u2', created_at: '2026-07-20T00:00:00Z' }, { id: 'b1', created_at: '2026-07-20T00:00:00Z' }],
    apex_todo_requests: (opt.nudges || []), org_members: [{ member_id: 'u2', phone: '010-0000-0000' }]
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
      { id: 'u2', role: 'member', name: '홍길순', team: 'T:건우TEAM', lastAtt: '' }, { id: 'b1', role: 'leader', name: '홍옆팀장', team: 'T:미은TEAM', lastAtt: TD }], ckIt: {} },
    AR: { loaded: true, db: [] },
    TEAM_V2: { team: () => [{ id: 'me', me: true, nm: '나', tm: TEAMS.me }, { id: 'u1', nm: '홍길동', tm: '건우TEAM', call: 2 }, { id: 'u2', nm: '홍길순', tm: '건우TEAM', call: 0 }, { id: 'b1', nm: '홍옆팀장', tm: '미은TEAM', call: 1 }] },
    CK_LDR: null, ckLoad: () => ck, ckToggle: (sc, id) => { said.push({ ck: [sc, id] }); if (ck[id]) delete ck[id]; else ck[id] = 1; },
    HOME_V2: { sheet: h => { sheetEl.innerHTML = h; sheetEl.box = { innerHTML: '' }; }, close: () => 0 },
    osRole: () => opt.role || 'leader', osIsOwner: () => opt.role === 'owner', arMyId: () => 'me',
    arTeamOf: id => (TEAMS[id] ? 'T:' + TEAMS[id] : ''), arTeamName: t => String(t || '').replace(/^T:/, ''),
    osClient: () => ({ from: q }), OS: { profile: { id: opt.me || 'me', created_at: '2026-07-20T00:00:00Z' } }, Promise, JSON, Math, String, Object, Array
  };
  g.window = g;
  vm.createContext(g); vm.runInContext(opt.tc || TC, g); vm.runInContext(opt.am || AM, g);
  return { g, said, sheetEl, ck, DATA };
}
const tick = async () => { for (let i = 0; i < 8; i++) await new Promise(r => setImmediate(r)); };
const H = W => W.sheetEl.box ? W.sheetEl.box.innerHTML : '';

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
  is(/💛 이번 주 12통 — 지난 3주엔 없던 흐름이에요/.test(card('홍길동')) && /<div class="todo"><div>통화하신 분 중 1분께 약속 잡기<\/div>/.test(card('홍길동')), '💛 격려 · ☐ 할 일이 카드에');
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
  is(/💛 내 숫자로 본 오늘 한마디/.test(sh) && /이번 주 12통/.test(sh) && !/onclick/.test(sh) && !/팀장님이 오늘 챙긴 것/.test(sh), '받은 한마디가 없으면 — 내 숫자로 같은 규칙 · 단추 없음 · 팀장이 보낸 것처럼 안 적음');
  const sq = S2.said.find(s => s.tbl === 'calls');
  is(sq && JSON.stringify(sq.f.find(f => f[0] === 'in')) === '["in","created_by",["u1"]]', '팀원 칸은 내 통화만 물음');

  head('[6] 이음');
  const iA = IX.indexOf('<script src="am-v2.js"></script>'), iT = IX.indexOf('<script src="team-care.js"></script>');
  is(iA > 0 && iT > iA && (IX.match(/<script src="team-care\.js"><\/script>/g) || []).length === 1, 'index.html — am-v2 뒤에 team-care 한 번');
  is(/h \+= part\(function \(\) \{ return g\.TEAM_CARE \? g\.TEAM_CARE\.mineHtml\(\) : ''; \}\);/.test(HV) && HV.indexOf('TEAM_CARE.mineHtml') < HV.indexOf("if (!all) h += part(function () { return nowHtml(S); });"), '오늘의 미션 카드 머리 바로 밑(맨 위) 한 칸');
  const code = TC.replace(/\/\*[\s\S]*?\*\//g, '');
  is(!/localStorage|sessionStorage|\.delete\(|\.upsert\(|create table|rpc\(/.test(code), '새 저장 · 지우기 없음');
  const froms = Array.from(new Set((code.match(/from\('([a-z_]+)'\)|pageAll\(c, '([a-z_]+)'/g) || []).map(x => x.replace(/^from\('|^pageAll\(c, '|'\)?$/g, '')))).sort();
  is(froms.join() === 'apex_todo_requests,calls,monthly_perf,org_members,profiles', '읽는 표 — ' + froms.join());
  is((code.match(/'calls', '([^']+)'/g) || []).every(x => x === "'calls', 'created_by,call_at,appointment_at,db_id'") && (code.match(/'calls', '/g) || []).length === 2 && !/select\('[^']*(name|phone|memo)[^']*'\)\.in\('created_by'/.test(code), '통화 표에서는 시각 · 고객 줄 번호만(고객 이름 · 번호 안 읽음)');
  is(/\.update\(\{ status: st, reply: rp \}\)/.test(code) && (code.match(/\.update\(/g) || []).length === 1 && (code.match(/\.insert\(/g) || []).length === 1, '쓰기는 nudge insert 하나 · 내 것 status/reply update 하나');
  is(!/\.from\(|osClient/.test(AM.replace(/\/\*[\s\S]*?\*\//g, '').split("var C6R = {")[0]) , '팀 아침 점검(am-v2)은 서버에 직접 안 감 — team-care 를 통해서만');

  head('[7] 되돌림');
  const mut = (a, b) => ruleOf(TC.replace(a, b));
  is(mut('s.wk >= s.avg3 * 1.5', 's.wk >= s.avg3').states(P({ wk: 6, avg3: 4.1 })).includes('up'), '1.5배를 빼면 [2] 가 잡음');
  is(mut("if (!nw && s.wk === 0", "if (s.wk === 0").states(P({ wk: 0, lastDays: null, last: null, join: 12 })).includes('rest'), '새내기를 💤 로 세면 [2] 가 잡음');
  is(R.stat(null, null, null, NOW).wk === null && mut('s.wk = wk;', 's.wk = wk;').stat(null, null, null, NOW).wk === null && mut("var s = { wk: null", "var s = { wk: 0").stat(null, null, null, NOW).wk === 0, '못 읽음을 0 으로 적으면 [1] 이 잡음');
  const AM2 = AM.replace("var mt = myTeamId(); if (!mt) return [];\n    return L.filter(function (t) { return T(function () { return g.arTeamOf(t.id); }, '') === mt; });", 'return L;');
  const MW = world({ role: 'branch_manager', am: AM2 }); MW.g.amV2Open(); await tick();
  is(AM2 !== AM && /미은TEAM/.test(H(MW)), '팀 거름을 빼면 [3] 「지점장도 우리 팀만」 이 잡음');
  const TC2 = TC.replace('if (!c || !id || !text || D.nudge[id] ||', 'if (!c || !id || !text ||');
  const MS = world({ role: 'leader', tc: TC2 }); MS.g.amV2Open(); await tick(); MS.g.amV2Send('u1'); await tick(); MS.g.amV2Send('u1'); await tick();
  is(TC2 !== TC && MS.said.filter(x => x.op === 'insert').length === 2, '하루 한 번을 빼면 [4] 「다시 눌러도 안 감」 이 잡음');
  is(/if \(!c \|\| !id \|\| !text \|\| D\.nudge\[id\]/.test(code), '하루 한 번 = 보내기 전에 오늘 것(D.nudge)을 봄 — 빼면 [4] 「다시 눌러도 안 감」 이 잡음');

  console.log(bad ? '\n✗ ' + bad + '곳이 어긋났습니다' : '\n✓ 누적 숫자 · 격려 · 오늘 할 일 · 팀별 정리 — 다 맞습니다');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
