/* ═══════════════════════════════════════════════════════════════
   check-wkrep.js — 📅 <b>주간 보고서 — 팀원마다 자기 것을 받나</b> (판 X1064)

   사장님 말씀 (2026-12-16) 「주간보고서를 각자 팀원들이 받을수 있도록 만들어주고 …
   CRM 사용설명서와 루틴을 분석해서 만들어보자」.

   ── 보는 것 (브라우저 없이 · 몇 초) ──────────────────────────────
     [1] ★★ 싣기 · 받는 길 — index.html 에 wk-rep.js 한 줄 · #wkrep 이 창으로 · 오늘 인사 줄 📅(🙋 뒤) · 🙋 나 한 줄
     [2] ★★ 숫자 — 있던 창고(GB.callDay · GB.wkDay · GB.ckIt · AR.calls · AR.db · TEAM_V2.stat)에서 그 주만 ·
          30일 밖 주 · 못 읽은 칸은 null(0 아님 · 1번)
     [3] ★★ 글 — 고객 이름 0(3번) · 돌아보기는 본인 것만 · 팀원께 보낼 글은 묻는 말로 맺음
     [4] ★★ 팀 한 덩이 — 합계 · 2주 연속 약속 0건(지점장 q3) · 지점장만 팀원 칸
     [5] ★★ 도착 — 금 16시 · 토 · 일은 이번 주, 월은 지난 주, 화~금 오후 전은 안 옴 · 열면 빨간 점이 꺼짐
     [6] ★★ 폰 알람 — ALM_WEEK 한 곳 · 글에 숫자 없음 · 금 16시에만 장부를 엶 · 알람 끈 폰은 안 깨움
     [7] ★★ 서버에 쓰지 않음 · 성장판 셈(gbCalc)이 그날 수를 버리지 않음
     [8] ★★ 사용가이드 ④ 팀 루틴 — 체크판 칸 이름을 CK_ITEMS · CK_LDR 에서 꺼냄(베끼지 않음 · 5번)
   ═══════════════════════════════════════════════════════════════ */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const WK = rd('app/wk-rep.js'), IX = rd('app/index.html'), HV = rd('app/home-v2.js'), TM = rd('app/team-v2.js');
const SL = rd('app/alm-slots.js'), CORE = rd('scripts/push-core.js'), CRON = rd('netlify/functions/push-cron.js');
const 걷기 = s => s.replace(/\/\*[\s\S]*?\*\//g, '');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* 한국 시각으로 「그 날 그 시」 — Date.now 를 붙들어 둡니다 */
const at = (ymd, h) => Date.parse(ymd + 'T' + String(h).padStart(2, '0') + ':00:00+09:00');
function box(opt) {
  opt = opt || {};
  const NOW = opt.now || at('2026-12-16', 11);   /* 수요일 */
  class FD extends Date { constructor(...a) { if (a.length) super(...a); else super(NOW); } static now() { return NOW; } }
  const els = {}, said = [], store = Object.assign({}, opt.store || {});
  const mk = () => { const cl = new Set(); return { id: '', innerHTML: '', scrollTop: 0, textContent: '', classList: { add: c => cl.add(c), remove: c => cl.delete(c), contains: c => cl.has(c) }, setAttribute() {} }; };
  const doc = { head: { appendChild: e => { els[e.id] = e; } }, documentElement: {}, body: { appendChild: e => { els[e.id] = e; } }, createElement: mk, getElementById: id => els[id] || null };
  const GB = opt.gb === false ? { loaded: false, busy: false } : Object.assign({
    loaded: true, busy: false, ckFrom: '2026-11-17', warn: [],
    callDay: { u1: { '2026-12-14': 5, '2026-12-15': 7, '2026-12-16': 3, '2026-12-08': 4, '2026-12-13': 1, '2026-12-21': 9 }, u2: { '2026-12-09': 2 } },
    wkDay: { att: { u1: { '2026-12-14': 1, '2026-12-15': 2 } }, cli: { u1: { '2026-12-15': 2, '2026-12-21': 5 } }, rep: { u1: { '2026-12-16': 1 } } },
    ckIt: { u1: { '2026-12-14': { d1: 1 }, '2026-12-15': { d1: 0 } } }
  }, opt.gbX || {});
  const g = {
    said, document: doc, osEsc: esc, Date: FD, setTimeout: () => 0,
    toast: t => said.push(['toast', t]), copyText: t => said.push(['copy', t]),
    navigator: {},
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); said.push(['ls', k]); } },
    arToday: () => new FD(NOW + 9 * 3600e3).toISOString().slice(0, 10),
    arMyId: () => 'u1', hwhoCan: () => opt.lead !== false,
    hwhoRoster: () => ({ ids: ['u1', 'u2'] }), hwhoName: id => ({ u1: '홍길동', u2: '홍길순' }[id] || '팀원'),
    OS: { profile: { name: '홍길동' } },
    GB, AR: opt.ar === false ? { loaded: false } : Object.assign({
      loaded: true, callsCut: false,
      calls: [{ w: 'u1', d: '2026-12-14', r: '상담' }, { w: 'u1', d: '2026-12-15', r: '부재' }, { w: 'u1', d: '2026-12-16', r: '상담' }, { w: 'u1', d: '2026-12-16', r: 'TA완료' },
        { w: 'u1', d: '2026-12-09', r: '거절' }, { w: 'u2', d: '2026-12-09', r: '부재' }],
      db: [{ who: 'u1', appt: '2026-12-22T10:00:00', name: '홍갑돌' }, { who: 'u1', appt: '2026-12-16T10:00:00', name: '임꺽정' }, { who: 'u2', appt: '2026-12-23T09:00:00', name: '성춘향' }]
    }, opt.arX || {}),
    PF: { loaded: true },
    TEAM_V2: { stat: id => (id === 'u1' ? { goal: 300, act: 120, exp: 80 } : { goal: 0, act: 0, exp: null }) },
    ALM_WEEK: { dow: 5, h: 16 },
    arLoad: () => said.push(['arLoad']), gbLoad: () => said.push(['gbLoad']), pfLoad: () => said.push(['pfLoad'])
  };
  g.window = g;
  vm.createContext(g); vm.runInContext(WK, g);
  return { g, said, els, store };
}
const W = B => B.g.WKREP;

console.log('\n[1] 싣기 · 받는 길');
{
  is((IX.match(/<script src="wk-rep\.js"><\/script>/g) || []).length === 1 && IX.indexOf('<script src="wk-rep.js">') > IX.indexOf('<script src="pchk-v2.js">'), 'index.html 에 wk-rep.js 를 한 번 — pchk-v2.js 뒤(앞 셋의 「바로 뒤」 자리를 안 흔듦)');
  const bt = IX.slice(IX.indexOf('function bootTab(){'), IX.indexOf('function bootTab(){') + 900);
  const al = IX.slice(IX.indexOf('(function almGoListen(){'), IX.indexOf('(function almGoListen(){') + 600);
  is(/return \(h==='wkrep'&&window\.wkrGo\)\?window\.wkrGo\(\):h;/.test(bt) && /var t=String\(m\.tab\|\|''\);\s*if\(t==='wkrep'&&window\.wkrGo\)\{window\.wkrGo\(\);return;\}\n\s*if\(!\/\^\[a-z_\]\{2,32\}\$\/i\.test\(t\)\)return;\s*if\(typeof go==='function'\)go\(t\);/.test(al), '#wkrep(금요일 알람이 여는 주소) — 새로 열면 오늘 + 창(bootTab) · 열려 있으면 보던 화면 위에 창만(almGoListen) · go() 는 안 건드림');
  const G = box(); const r = G.g.wkrGo();
  is(r === 'home', 'wkrGo 는 첫 화면을 오늘로 돌려줌');
  is(/g\.location\.hash === '#wkrep'[\s\S]{0,80}replaceState/.test(WK), '열면 주소의 #wkrep 을 지움 — 새로 고쳐도 또 안 뜸');
  is(/var wkB = T\(function \(\) \{ return g\.WKREP\.btnHtml\(\); \}, ''\);/.test(HV) && /<span class="hb">' \+ (?:yb \+ )?jvB \+ meB \+ wkB \+ '<\/span>/.test(HV), '새 오늘 화면 인사 줄 오른쪽 📅 — (🤖 어제) · 🤖 · 🙋 뒤 맨 끝(앞 단추 차례 그대로)');
  is(/typeof g\.wkrOpen === 'function' \? '<div class="list"[^']*'?[\s\S]{0,200}wkrOpen\(\)/.test(TM), '🙋 나 시트에 「내 주간 보고서」 한 줄(누구나)');
}

console.log('\n[2] 숫자 — 있던 창고에서 그 주만 · 모르면 null');
{
  const B = box(), s = W(B).stat('u1', '2026-12-14');
  is(s.ok && s.call === 15 && s.by.join(',') === '5,7,3,0,0,0,0', '전화 = GB.callDay 그 주 이레(다음 주 9통 · 지난 주 일요일 1통은 안 셈) → 15 · 요일 막대 5,7,3 ← ' + s.call + ' · ' + s.by);
  is(s.att === 2 && s.cli === 2 && s.rep === 1 && s.ck === 1, '출근 2일 · 새 고객 2(다음 주 5 안 셈) · 만든 자료 1 · 미션 체크 1일(모두 꺼진 날은 안 셈) ← ' + [s.att, s.cli, s.rep, s.ck]);
  is(s.res && s.res.상담 === 2 && s.res.부재 === 1 && s.res.그밖 === 1 && s.res.n === 4 && s.appt === 2, '통화 결과 = AR.calls 그 주 · 상담 = 약속(arCrmCalc 와 같은 셈) 2 · 부재 1 · 그 밖 1');
  is(s.nxt === 1, '다음 주 약속 = AR.db appt 다음 주(이번 주 약속은 안 셈) 1');
  const p = W(B).stat('u1', '2026-12-07');
  is(p.call === 5 && p.appt === 0, '지난 주 = 전화 5(월 4 + 일 1) · 약속 0');
  const old = W(B).stat('u1', '2026-11-09');
  is(old.ok === false && old.call === null && old.att === null && old.cli === null, '★ 30일 밖 주(ckFrom 앞) → 전부 null — 0 으로 안 적음 (1번)');
  const Wn = box({ gbX: { warn: ['전화', '체크판'] } }), sw = W(Wn).stat('u1', '2026-12-14');
  is(sw.call === null && sw.ck === null && sw.att === 2, '★ 성장판이 못 읽었다고 적은 칸(전화 · 체크판)만 null');
  const Cut = box({ arX: { callsCut: true } }), sc = W(Cut).stat('u1', '2026-12-07');
  is(sc.res === null && sc.appt === null, '★ 통화 장부가 4,000통에서 끊겼고 그 주가 끊긴 자리보다 앞이면 결과 null');
  const Nar = box({ ar: false }), sn = W(Nar).stat('u1', '2026-12-14');
  is(sn.res === null && sn.nxt === null && sn.call === 15, 'CRM 을 아직 못 읽었으면 결과 · 다음 주 약속만 null');
  const N0 = box({ gb: false }); W(N0).open();
  is(N0.said.some(x => x[0] === 'gbLoad') && /읽는 중/.test(N0.els.wkrBox.innerHTML) && !/\d+통/.test(N0.els.wkrBox.innerHTML), '안 읽었으면 있던 gbLoad 를 한 번 부르고 「읽는 중」 — 숫자를 안 세움');
  const Ne = box({ gbX: { wkDay: undefined, err: '서버에 연결되어 있지 않습니다.' } }); W(Ne).open();
  is(/못 읽었어요/.test(Ne.els.wkrBox.innerHTML) && !/읽는 중/.test(Ne.els.wkrBox.innerHTML), '★ 성장판이 실패했으면 끝없이 「읽는 중」 이 아니라 못 읽었다고 (6번)');
}

console.log('\n[3] 글 — 카톡');
{
  const B = box({ store: { apex_wkr_note_v1: JSON.stringify({ '2026-12-14': { a: '부재였던 분이 답장', c: '화 · 목 오전 전화' } }) } });
  const t = W(B).text('u1', '2026-12-14', false);
  is(/주간 보고 · 홍길동 \(12\/14~12\/20\)/.test(t) && /전화 15통 \(지난 주 5\) · 상담 약속 2건/.test(t) && /출근 2일 · 미션 체크 1일/.test(t) && /새 고객 2분 · 만든 자료 1건/.test(t), '숫자 줄 — 출근 · 미션 · 전화(지난 주) · 약속 · 새 고객 · 자료\n      ' + t.split('\n').slice(0, 5).join(' / '));
  is(/이번 달 실적 120만 \/ 목표 300만 · 진행 중 예상 80만/.test(t) && /다음 주 약속 1건/.test(t), '이번 달 업적(팀 한눈에와 같은 자) · 다음 주 약속');
  is(/👍 잘된 것: 부재였던 분이 답장/.test(t) && /🎯 다음 주 하나: 화 · 목 오전 전화/.test(t) && !/🧱/.test(t), '돌아보기 — 적은 칸만(빈 칸은 줄도 안 섬)');
  const all = [t, W(B).text('u2', '2026-12-14', true), W(B).teamText('2026-12-14')].join('\n');
  is(!/홍갑돌|임꺽정|성춘향/.test(all), '★★ 고객 이름 0 — 배정 줄 이름이 글 어디에도 없음 (3번)');
  const m = W(B).text('u2', '2026-12-14', true);
  is(/홍길순/.test(m) && !/돌아보기/.test(m) && /\?$/.test(m.trim()), '팀원께 보낼 글 — 그 분 숫자 · 남의 돌아보기 없음 · 묻는 말로 맺음');
  const o = W(B).text('u1', '2026-11-09', false);
  is(/숫자를 만들지 않습니다/.test(o) && !/전화 \d/.test(o), '★ 못 읽은 주는 숫자 없이 그렇다고만');
  W(B).open(); B.g.wkrNote('2026-12-14', 'b', '거절 뒤 말');
  is(JSON.parse(B.store.apex_wkr_note_v1)['2026-12-14'].b === '거절 뒤 말' && JSON.parse(B.store.apex_wkr_note_v1)['2026-12-14'].a === '부재였던 분이 답장', '치는 대로 저장 — 다른 칸은 그대로 (apex_wkr_note_v1)');
  B.g.wkrCopy('u2', '2026-12-14', 1);
  is(B.said.some(x => x[0] === 'copy' && /홍길순/.test(x[1])), '「💬 보낼 글」 은 있던 copyText 로 복사만 — 보내지 않음');
}

console.log('\n[4] 팀 한 덩이 · 지점장만');
{
  const B = box(), t = W(B).teamText('2026-12-14');
  is(/· 2명/.test(t) && /합계 — 전화 15통 · 상담 약속 2건 · 새 고객 2분/.test(t) && /홍길동 — 출근 2 · 전화 15 · 약속 2/.test(t) && /홍길순 — 출근 0 · 전화 0 · 약속 0/.test(t), '합계 · 사람마다 한 줄(체크리스트 q1 주간 숫자 취합)');
  is(/2주 연속 약속 0건 — 홍길순/.test(t) && !/0건 — [^\n]*홍길동/.test(t), '★ 2주 연속 약속 0건(q3)만 짚음 — 이번 주 약속 있는 분은 안 짚음');
  W(B).open(); B.g.wkrTab('team'); const h = B.els.wkrBox.innerHTML;
  is(/👥 팀원/.test(h) && /홍길순/.test(h) && /💬 보낼 글/.test(h) && /팀 전체 한 덩이/.test(h), '지점장 — 「👥 팀원」 칸 · 팀원마다 보고서 · 보낼 글 · 팀 한 덩이');
  B.g.wkrWho('u2'); const h2 = B.els.wkrBox.innerHTML;
  is(/홍길순님/.test(h2) && !/돌아보기 — 세 줄/.test(h2) && /홍길순님께 보낼 글 복사/.test(h2), '팀원 보고서 — 돌아보기 칸 없음(남의 기기 것) · 그 분께 보낼 글');
  const M = box({ lead: false }); W(M).open(); const hm = M.els.wkrBox.innerHTML;
  is(!/👥 팀원/.test(hm) && !/홍길순/.test(hm) && /돌아보기 — 세 줄/.test(hm) && /지점장님께 카톡으로 보내기/.test(hm), '팀원 — 내 보고서만(남의 이름 없음) · 돌아보기 · 지점장님께 카톡');
  is(/15통/.test(hm) && /2건/.test(hm) && /class="bars"/.test(hm) && /통화 결과 4건/.test(hm), '팀원 화면 — 타일 · 요일 막대 · 통화 결과 띠');
  const fs13 = [...WK.matchAll(/font-size:(\d+(?:\.\d+)?)px/g)].map(x => +x[1]).filter(n => n < 12);
  is(fs13.length === 0, '12px 밑 글씨 없음');
}

console.log('\n[5] 도착 — 언제 「왔어요」 인가');
{
  const cases = [[at('2026-12-18', 15), null, '금 15시 — 아직'], [at('2026-12-18', 16), 0, '금 16시 — 이번 주'], [at('2026-12-19', 9), 0, '토 — 이번 주'], [at('2026-12-20', 22), 0, '일 — 이번 주'], [at('2026-12-21', 9), 1, '월 — 지난 주'], [at('2026-12-22', 9), null, '화 — 안 옴']];
  cases.forEach(c => { const B = box({ now: c[0] }); is(W(B).arrivedOff() === c[1], c[2] + ' ← ' + W(B).arrivedOff()); });
  const F = box({ now: at('2026-12-19', 9) });
  is(W(F).unread() && /새로 왔어요/.test(W(F).btnHtml()) && /<i style/.test(W(F).btnHtml()), '토요일 · 안 열어 봤으면 📅 에 빨간 점');
  W(F).open();
  is(!W(F).unread() && !/<i style/.test(W(F).btnHtml()) && F.store.apex_wkr_seen_v1 === '2026-12-14', '열면 빨간 점이 꺼짐(이 주를 본 것으로)');
  const Mo = box({ now: at('2026-12-21', 9) }); W(Mo).open();
  is(/12\/14\(월\) ~ 12\/20\(일\)/.test(Mo.els.wkrBox.innerHTML), '월요일에 열면 지난 주 보고서');
  const Tu = box({ now: at('2026-12-22', 9) });
  is(!/<i style/.test(W(Tu).btnHtml()), '화요일 — 빨간 점 없음(📅 단추는 그대로 열림)');
}

console.log('\n[6] 폰 알람 — 금요일 한 번');
{
  const S = {}; vm.createContext(S); vm.runInContext(SL, S);
  const A = S.ALM_WEEK;
  is(A && A.dow === 5 && A.h === 16 && A.go === '/app/index.html#wkrep', 'ALM_WEEK 한 곳 — 금(5) 16시 · 누르면 #wkrep');
  is(!/\d/.test(A.title.replace('📅', '') + A.body), '★ 글에 숫자 없음 — 서버는 안 셈 (1번)');
  is(S.ALM_SLOTS.every(x => x.k !== 'week') && S.almWeekDue(5, 16) && !S.almWeekDue(5, 17) && !S.almWeekDue(4, 16), '하루 알람 표(ALM_SLOTS)에는 안 넣음 · almWeekDue 는 금 16시만');
  is(/P\.wkPush\(h\)/.test(CRON), 'push-cron 이 매시 wkPush 를 부름(그 시각이 아니면 그냥 돌아옴)');
  const fn = 걷기(CORE.slice(CORE.indexOf('async function wkPush'), CORE.indexOf('function pickAt')));
  is(/S\.almWeekDue\(dow, h\)/.test(fn) && /return \{ ok: true, due: false, sent: 0 \}/.test(fn) && fn.indexOf('almWeekDue') < fn.indexOf('await sb('), '★ 그 요일 그 시각이 아니면 장부를 열지도 않음 (7번)');
  is(/onePerDevice\(g\.json\)\.filter\(r => \(Array\.isArray\(r\.hours\) \? r\.hours\.length > 0 : r\.hour != null\)\)/.test(fn), '★ 알람을 다 끈 폰은 안 깨움 · 한 폰에 한 번');
  is(!/S\.ALM_WEEK\.(title|body)\s*\+|count|length\s*\+\s*'/.test(fn.replace(/\.length > 0/, '')), '글은 ALM_WEEK 그대로 — 셈을 붙이지 않음');
  /* 실제로 돌려 봄 — 장부 · 보내기를 가짜로 */
  const P = require(path.join(ROOT, 'scripts/push-core.js'));
  (async () => {
    const r0 = await P.wkPush(16, { dow: 4 });
    is(r0.ok && r0.due === false, '목요일 16시 — 안 보냄 ← ' + JSON.stringify(r0));
    const r1 = await P.wkPush(15, { dow: 5 });
    is(r1.ok && r1.due === false, '금요일 15시 — 안 보냄');
  })().catch(e => { is(false, 'wkPush 를 못 돌림 — ' + e.message); }).then(finish);
}

function rest() {
  console.log('\n[7] 서버에 쓰지 않음 · 성장판이 그날 수를 버리지 않음');
  {
    const c = 걷기(WK);
    is(!/\.from\(|insert|upsert|\.rpc\(|fetch\(/.test(c), 'wk-rep.js — 서버를 직접 안 부름(있던 gbLoad · arLoad · pfLoad 만)');
    const gc = IX.slice(IX.indexOf('function gbCalc('), IX.indexOf('function gbScore('));
    const S = { GB: { teamOf: {}, pass: {} }, GB_AX: [], gbScore() {}, gbD: s => String(s || '').slice(0, 10) };
    vm.createContext(S); vm.runInContext(gc, S);
    S.gbCalc([{ id: 'u1', name: '홍길동' }], [{ member_id: 'u1', att_date: '2026-12-14' }], [{ created_by: 'u1', call_at: '2026-12-14T01:00:00' }],
      [{ advisor_id: 'u1', created_at: '2026-12-15T02:00:00' }, { advisor_id: 'u1', created_at: '2026-12-15T03:00:00' }], [{ advisor_id: 'u1', created_at: '2026-12-16T02:00:00' }], []);
    const D = S.GB.wkDay || {};
    is(D.att && D.att.u1['2026-12-14'] === 1 && D.cli.u1['2026-12-15'] === 2 && D.rep.u1['2026-12-16'] === 1 && S.GB.callDay.u1['2026-12-14'] === 1, 'gbCalc 가 출근 · 새 고객 · 만든 자료를 날마다 남김(GB.wkDay) · 전화는 원래 GB.callDay');
  }

  console.log('\n[8] 사용가이드 ④ 팀 루틴');
  {
    const blk = 걷기(IX.slice(IX.indexOf('function manTeamCk('), IX.indexOf('var MAN_EASY_BODY=')));
    is(/\{k:'team', t:'④ 팀 루틴'\}/.test(IX) && /team:manEasyTeam/.test(IX), '「윤프로 쉽게」 탭 넷째 — ④ 팀 루틴');
    is(['아침 문화', '하루 마감', '주간 보고'].every(k => blk.indexOf("t:'" + k + "'") >= 0), '아침 문화 · 하루 마감 · 주간 보고 세 칸');
    const copied = ['통화 결과 입력', '내일 상담 자료 준비', '금요일 점검 제출', '주간 숫자 취합', '2주 연속 약속 0건인 사람 1:1', '오늘 아무 기록도 없는 사람 연락'].filter(t => blk.indexOf(t) >= 0);
    is(copied.length === 0 && /manTeamCk\('day','d6'\)/.test(blk) && /manTeamCk\('lweek','q1'\)/.test(blk) && /manTeamCk\('d','e2'\)/.test(blk), '★ 체크판 칸 이름을 베끼지 않음 — CK_ITEMS · CK_LDR 에서 꺼냄 (5번)' + (copied.length ? ' ← ' + copied.join(' · ') : ''));
    /* ★ 꺼낸 이름이 <b>비지 않았나</b> — 처음에 지점장 주간 칸(q1 · q3 · q4)을 팀원 표에서 찾아 세 줄이 「 — 」 로 비었습니다.
       체크판 두 표와 이 칸 함수를 그대로 돌려, 블록이 부르는 manTeamCk 가 저마다 글을 돌려주는지 봅니다. */
    const lit = n => { const a = IX.indexOf('var ' + n + '={'); let i = IX.indexOf('{', a), d = 0; for (; i < IX.length; i++) { if (IX[i] === '{') d++; else if (IX[i] === '}' && !--d) break; } return IX.slice(a, i + 1) + ';'; };
    const C = { msN: () => 5 }; vm.createContext(C);
    vm.runInContext(lit('CK_ITEMS') + lit('CK_LDR') + IX.slice(IX.indexOf('function manTeamCk('), IX.indexOf('function manTeamAlm(')), C);
    const calls = [...blk.matchAll(/manTeamCk\('([a-z]+)','([a-z0-9]+)'\)/g)].map(m => [m[1], m[2]]);
    const empty = calls.filter(c => !C.manTeamCk(c[0], c[1]));
    is(calls.length >= 9 && empty.length === 0, '★ 꺼낸 칸 이름 ' + calls.length + '개가 다 글이 있음 — 지점장 주간 칸은 CK_LDR.week(lweek)' + (empty.length ? ' ← 빈 것 ' + empty.map(c => c.join(':')).join(' · ') : ''));
    is(/almSlotOf\(k\)/.test(blk) && !/\b(9|13|17|21)시/.test(blk), '알람 시각도 표(ALM_SLOTS · ALM_WEEK)에서 꺼냄 — 숫자를 박지 않음');
    is(/k:'am',lb:'☀️ 팀 아침 점검 열기',ld:1/.test(blk) && /if\(a\.ld&&!ld\)continue;/.test(blk) && /!WKREP\.can\(a\.k\)\)continue;/.test(blk) && !/amV2|HOME_V2/.test(blk), '여는 단추 — wkrAct 한 길 · 열 수 있을 때만 · 아침 점검은 지점장에게만 · index.html 이 남의 창 함수를 안 부름');
    const Bx = box(); Bx.g.amV2Open = () => Bx.said.push(['am']);
    is(Bx.g.WKREP.can('am') && !Bx.g.WKREP.can('night') && Bx.g.WKREP.can('wk') && !Bx.g.WKREP.can('zz'), 'can — 있는 창만(아침 점검 있음 · 새 오늘 화면 없음)');
    Bx.g.wkrAct('am'); Bx.g.wkrAct('night');
    is(Bx.said.filter(x => x[0] === 'am').length === 1, 'wkrAct — 있는 창만 열고, 없는 것은 조용히 넘어감');
  }
}
let done = 0;
function finish() {
  if (done++) return;
  try { rest(); } catch (e) { is(false, '점검이 터짐 — ' + e.message); }
  console.log('\n' + (bad ? '✗ ' + bad + '곳이 어긋났습니다' : '✓ 주간 보고서 — 팀원마다 자기 것을 받습니다'));
  process.exit(bad ? 1 : 0);
}
