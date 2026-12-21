/* ═══════════════════════════════════════════════════════════════
   check-amv2.js — ☀️ <b>팀 아침 점검 · 지점장 체크리스트</b>가 지어내지 않고 있던 칸만 쓰나 (판 X589)

   사장님 말씀 (2026-11-27) 「팀원들 아침 관리와 체크리스트 정리 하고 싶어」.

   ── 보는 것 (브라우저 없이) ──────────────────────────────────────
     [1] ★★ 싣기 — index.html 에 am-v2.js 한 줄(team-v2.js 바로 뒤) · 여는 단추는 새 오늘 화면 · 팀 한눈에만
     [2] ★★ 지점장 · 대표만 — hwhoCan 이 아니면 시트를 안 엶
     [3] ★★ 팀원 한 줄 — 출근 = 성장판 출근(lastAtt) · 미션 네 칸 = 그날 체크판(GB.ckIt) · 약속 = 배정 줄(AR.db) · 전화 = 팀 한눈에 그대로 · 못 읽으면 「…」
     [4] ★★ 줄 차례 — 출근 전 → 미션 적은 분 · 칸(출근 전 · 미션 안 연 분 · 약속 · 활동 0)을 누르면 그 사람만
     [5] ★★ 카톡 문구 — 팀원 이름만(고객 이름 없음) · 복사만(있던 copyText) · 보내지 않음
     [6] ★★ 지점장 체크리스트 — 실행 체크판 지점장 표(CK_LDR a · b · c · d) 그대로 · ✓ 는 있던 ckToggle('day', id) · 칸 옆 숫자는 ①과 gbMiss
     [7] ★★ 서버에 묻지도 쓰지도 않음 · 이 기기에도 안 담음 · 13px 밑 글씨 없음
   ═══════════════════════════════════════════════════════════════ */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const AM = fs.readFileSync(path.join(ROOT, 'app/am-v2.js'), 'utf8');
const IX = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
const HV = fs.readFileSync(path.join(ROOT, 'app/home-v2.js'), 'utf8');
const TM = fs.readFileSync(path.join(ROOT, 'app/team-v2.js'), 'utf8');
const 걷기 = s => s.replace(/\/\*[\s\S]*?\*\//g, '');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const TD = '2026-11-27';
const LDR = {
  a: [['a3', '어제 못 끝낸 도와줄 것 먼저', '달력에서 빨간 날을 봅니다', '', ''], ['a2', '출근 체크', '안 찍힌 사람은 바로 연락', '출근 현황', 'attend', 'att']],
  b: [['b1', '보험 컨셉 준비 상태 확인', '', '', '']],
  c: [['c3', '오늘 먼저 볼 사람', '성장판·팀 코칭이 같은 사람을 가리킵니다', '성장판', 'growboard', 'miss']],
  d: [['e2', '오늘 아무 기록도 없는 사람 연락', '내일 아침이면 늦습니다', '성장판', 'growboard', 'noact']]
};

function box(opt) {
  opt = opt || {};
  const els = {}, said = [], store = {};
  const sheetEl = { classList: { contains: () => true }, querySelector: () => sheetEl.box, box: null, innerHTML: '' };
  const doc = { head: { appendChild: e => { els[e.id] = e; } }, documentElement: {}, createElement: () => ({ id: '', textContent: '' }), getElementById: id => (id === 'hv2Sheet' ? sheetEl : (els[id] || null)) };
  const ck = Object.assign({}, opt.ck || {});
  const g = {
    said, document: doc, osEsc: esc, setTimeout: () => 0, toast: t => said.push(['toast', t]), go: t => said.push(['go', t]),
    localStorage: { getItem: k => store[k] || null, setItem: (k, v) => { store[k] = v; said.push(['ls', k]); } },
    hwhoCan: () => opt.lead !== false, mcalToday: () => TD, gbDay: () => TD, ckDayK: () => TD,
    GB: opt.gb === false ? { loaded: false, busy: false } : {
      loaded: true, busy: false,
      rows: [{ id: 'u1', lastAtt: TD }, { id: 'u2', lastAtt: '2026-11-26' }, { id: 'u3', lastAtt: TD }],
      ckIt: { u1: { [TD]: { d4: 1, d5: 1, d6: 1, d8: 1, d10: 1, d1: 1 } }, u3: { [TD]: { d4: 1, d5: 1 }, '2026-11-26': { d9: 1, d10: 1 } } }
    },
    AR: opt.ar === false ? { loaded: false } : { loaded: true, db: [
      { id: 'a', who: 'u1', appt: TD + 'T16:30:00', name: '홍갑돌' }, { id: 'b', who: 'u1', appt: TD + 'T14:00:00', name: '임꺽정' },
      { id: 'c', who: 'u3', appt: '2026-11-28T10:00:00', name: '성춘향' }, { id: 'd', who: 'u2', appt: null, name: '변학도' }].concat(opt.arX || []) },
    TEAM_V2: { team: () => opt.team || [{ id: 'me', me: true, nm: '나', tm: '본부' }, { id: 'u1', nm: '홍길동', tm: '건우TEAM', call: 12, zero: false },
      { id: 'u2', nm: '홍길순', tm: '건우TEAM', call: 0, zero: true }, { id: 'u3', nm: '홍판서', tm: '미은TEAM', call: null, zero: null }] },
    CK_LDR: LDR, ckLoad: sc => (sc === 'day' ? ck : {}), ckToggle: (sc, id) => { said.push(['ck', sc, id]); if (ck[id]) delete ck[id]; else ck[id] = 1; },
    gbMiss: () => [{}, {}], gbScope: () => [],
    copyText: t => said.push(['copy', t]),
    HOME_V2: { sheet: h => { sheetEl.innerHTML = h; sheetEl.box = { innerHTML: '', set: 1 }; }, close: () => said.push(['close']) },
    teamV2Open: () => said.push(['teamV2Open']), teamV2Member: id => said.push(['teamV2Member', id]),
    arLoad: () => said.push(['arLoad']), gbLoad: () => said.push(['gbLoad'])
  };
  if (opt.c6) g.osClient = () => ({ from: t => { const q = { t, f: [] }; said.push(['from', t]); const ch = { select: c => (q.sel = c, ch), eq: (k, v) => (q.f.push(['eq', k, v]), ch), in: (k, v) => (q.f.push(['in', k, v.join('|')]), ch),
    gte: (k, v) => (q.f.push(['gte', k, v]), ch), lte: (k, v) => (q.f.push(['lte', k, v]), ch), then: ok => { said.push(['q', JSON.stringify(q)]); ok({ data: opt.c6 }); } }; return ch; } });
  g.window = g;
  vm.createContext(g); vm.runInContext(AM, g);
  return { g, said, sheetEl, ck };
}
const html = B => B.sheetEl.box ? B.sheetEl.box.innerHTML : '';

console.log('\n[1] 싣기 · 여는 자리');
is((IX.match(/<script src="am-v2\.js"><\/script>/g) || []).length === 1 && IX.indexOf('<script src="am-v2.js">') === IX.indexOf('<script src="team-v2.js"></script>') + '<script src="team-v2.js"></script>'.length + (IX.indexOf('<script src="team-v2.js"></script>\r\n') >= 0 ? 2 : 1),
  'index.html 에 am-v2.js 를 한 번 — team-v2.js 바로 다음 줄');
is((IX.match(/amV2|AM_V2/g) || []).length === 0, 'index.html 에는 싣는 줄 말고 손대지 않음');
is(/if \(typeof g\.amV2Open === 'function'\) h \+= '<button type="button" class="tmall" onclick="amV2Open\(\)">☀️ 팀 아침 점검 · 지점장 체크리스트/.test(HV) && /typeof g\.amV2Open === 'function' \? '<button type="button" class="btn g" onclick="amV2Open\(\)">☀️ 팀 아침 점검/.test(TM),
  '여는 단추 = 새 오늘 화면 팀 동그라미 밑(whoHtml · 지점장만) + 팀 한눈에 시트 맨 아래 — 아래 탭 띠 · 🎙/? 는 그대로');

console.log('\n[2] 지점장 · 대표만');
{
  const B = box({ lead: false }); B.g.amV2Open();
  is(!B.sheetEl.box && !B.said.some(x => x[0] === 'gbLoad'), 'hwhoCan 이 아니면 시트도 안 열고 읽기도 안 부름');
  const C = box(); C.g.amV2Open();
  is(!!C.sheetEl.box && /<div class="am2" data-am="1">/.test(C.sheetEl.innerHTML), '지점장이면 새 오늘 화면 시트(HOME_V2.sheet)에 엶');
}

console.log('\n[3] 팀원 한 줄 — 있던 칸만');
{
  const B = box(); B.g.amV2Open(); const h = html(B);
  const L = B.g.AM_V2.team(), by = {}; L.forEach(t => { by[t.id] = t; });
  is(L.length === 3 && !by.me, '나는 빼고 팀원만(TEAM_V2.team 명단 그대로)');
  is(by.u1.att === true && by.u2.att === false && by.u3.att === true, '출근 = 성장판이 읽은 출근(GB.rows lastAtt 가 오늘) — 어제 찍은 분은 출근 전');
  is(by.u1.misN === 3 && JSON.stringify(by.u1.mis) === '[true,true,false,true]' &&JSON.stringify(by.u3.mis) === '[true,false,false,false]' && by.u2.misN === 0, '미션 네 칸 = 그날 체크판(GB.ckIt[오늘]) — 📞 d4·d5 둘 다 · ✍️ d6·d8 둘 다 · 🩺 d9 · 📣 d10 / 어제 칸은 안 셈');
  is(JSON.stringify(by.u1.ap) === '["14:00","16:30"]' && by.u3.ap.length === 0 && by.u2.ap.length === 0, '약속 = 배정 줄(AR.db) 오늘 것만 · 시각 차례로 — 내일 약속 · 약속 없는 줄은 안 셈');
  is(/홍길동<small>건우TEAM<\/small><\/div><span class="at ok">출근 ✓<\/span>/.test(h) && /🤝 약속 <b>2곳<\/b> · 14:00부터/.test(h) && /📞 12통/.test(h) && /📞 …/.test(h),
    '한 줄 — 이름 · 팀 · 출근 · 약속 n곳 · 전화(못 읽은 분은 「…」)');
  is(!/홍갑돌|임꺽정|성춘향|변학도/.test(h), '고객 이름은 한 글자도 안 나옴 — 약속은 곳 수 · 시각만');
  const N = box({ gb: false, ar: false }); N.g.amV2Open(); const n = html(N);
  is(/<span class="at">출근 …<\/span>/.test(n) && /<span>미션 …<\/span>/.test(n) && /🤝 …/.test(n) && !/class="at no"/.test(n) && !/0\/4/.test(n),'아직 못 읽었으면 「…」 — 「출근 전」 · 「0/4」 라고 안 적음(1번)');
  is(N.said.some(x => x[0] === 'gbLoad') && N.said.some(x => x[0] === 'arLoad') && !B.said.some(x => x[0] === 'gbLoad'), '안 읽었을 때만 있던 gbLoad · arLoad 를 부름');
}

console.log('\n[4] 줄 차례 · 칸 누르기');
{
  const B = box(); B.g.amV2Open(); let h = html(B);
  const order = []; h.replace(/<div class="rn">([^<]+)<small>/g, (m, n) => { order.push(n); return m; });
  is(order.join('|') === '홍길순|홍길동|홍판서', '팀마다 묶고(판 X788) · 팀 안에서 출근 전이 맨 위 → 미션 적은 분부터 — ' + order.join('|'));
  is(/<b class="w">1명<\/b><span>출근 전<\/span>/.test(h) && /<b class="w">1명<\/b><span>미션 아직 안 연 분<\/span>/.test(h) && /<b class="">2곳<\/b><span>오늘 약속 · 1명<\/span>/.test(h) && /<b class="w">1명<\/b><span>오늘 활동 0<\/span>/.test(h),
    '네 칸 — 출근 전 1 · 미션 안 연 분 1 · 오늘 약속 2곳(1명) · 활동 0 1');
  B.g.amV2Q('noatt'); h = html(B);
  is((h.match(/class="r"/g) || []).length === 1 && /홍길순<small>/.test(h), '「출근 전」 을 누르면 그 사람만');
  B.g.amV2Q('noatt'); h = html(B);
  is((h.match(/class="r"/g) || []).length === 3, '한 번 더 누르면 다시 전원');
  B.g.amV2Member('u2');
  is(B.said.some(x => x[0] === 'teamV2Member' && x[1] === 'u2'), '한 줄을 누르면 팀 한눈에의 그분 화면(teamV2Member)');
}

console.log('\n[5] 아침 점검 카톡 문구 — 복사만');
{
  const B = box(); B.g.amV2Open(); B.g.amV2Copy();
  const c = (B.said.filter(x => x[0] === 'copy')[0] || [])[1] || '';
  is(/^\[11\/27\(금\) 아침 점검 · 2개 팀\]/.test(c) && /📊 전체 출근 2 \/ 3명/.test(c) && /\n✅ 출근 1 \/ 2명 · ⏰ 출근 전 1명\n/.test(c) && /🤝 오늘 약속: 홍길동 2곳/.test(c) && /\n🎯 미션 아직 안 연 분 1명\n/.test(c) && !/⏰[^\n]*홍길순|🎯[^\n]*홍길순/.test(c),
    '날짜 · 📊 전체 출근 · 팀마다 출근 n / 팀원 · 출근 전 n명 · 오늘 약속 · 미션 안 연 분 n명(판 X786 — ⏰ · 🎯 는 이름 대신 인원수 · 판 X788 — 팀별 덩이)');
  is(!/홍갑돌|임꺽정|성춘향|변학도/.test(c), '고객 이름 없음 — 팀원 이름만');
  is(/🏆 오늘 30P = 「고객관리 \[600클럽\]」 펴서 위에서부터!/.test(c) && /부정 ✕ 행동 ○ 오케이!$/.test(c) && !/오늘의 미션 다섯 칸/.test(c) && !/보험료|보장금액|가입/.test(c), '끝 두 줄 = 600클럽 한 줄 + 아침 구호(판 X780 · 옛 「미션 다섯 칸」 없음) · 팀 안 단톡용(광고 문구 없음)');
  is(!/🏆 어제|🟡|📵/.test(c), '600클럽을 못 읽었으면(서버 없음) 🏆 · 🟡 줄을 안 씀 — 지어내지 않음');
  is(B.said.filter(x => x[0] === 'copy').length === 1 && !B.said.some(x => x[0] === 'ls'), '있던 copyText 로 복사만 — 보내기 · 저장 없음');
  const N = box({ gb: false }); N.g.amV2Open();
  is(!/출근/.test(N.g.AM_V2.msgText(N.g.AM_V2.team())), '출근을 못 읽었으면 출근 줄을 안 씀(지어내지 않음)');
}

console.log('\n[X780] 🏆 600클럽 — 아침 카톡 🏆 · 🟡 · 👥 줄 저절로 (사장님 말씀 2026-12-08 「응 자동으로」)');
{
  const rows = [
    { member_id: 'u1', check_date: '2026-11-26', items: { goal: 30, tp: { d1: [12, 100], d2: [34, 200] } } },
    { member_id: 'u2', check_date: '2026-11-26', items: { goal: 30, tp: { d1: [22, 100] } } },
    { member_id: 'u1', check_date: '2026-11-27', items: { goal: 30, tp: { d1: [6, 100] } } }];
  const B = box({ c6: rows, arX: [{ id: 'e', who: 'u3', stage: 'PC', name: '고객갑' }, { id: 'f', who: 'u3', stage: 'PC', name: '고객을' }, { id: 'g', who: 'u1', stage: 'AP', name: '고객병' }] });
  B.g.amV2Open(); B.g.amV2Copy();
  const c = (B.said.filter(x => x[0] === 'copy')[0] || [])[1] || '';
  const q = JSON.parse((B.said.filter(x => x[0] === 'q')[0] || [0, '{}'])[1]);
  is(q.t === 'daily_checks' && JSON.stringify(q.f) === JSON.stringify([['eq', 'scope', 'c600'], ['in', 'member_id', 'u1|u2|u3'], ['gte', 'check_date', '2026-11-26'], ['lte', 'check_date', '2026-11-27']]),
    '팀원(나 빼고)의 c600 줄 — 어제(지난 영업일) ~ 오늘만 읽음 ← ' + JSON.stringify(q.f));
  is(/\n🏆 어제\(11\/26\) 목표 달성 👏 홍길동 34\n/.test(c), '🏆 어제 목표 넘긴 분 — 점수는 가장 나중에 적힌 창 것(34 · 12 아님)');
  is(/\n🟡 아쉬운 분 · 오늘 같이 채워요 💪 홍길순 22\n/.test(c) && !/못 채움/.test(c) && /\n📵 어제 기록 없음 1명\n/.test(c) && !/📵[^\n]*홍판서/.test(c), '🟡 아쉬운 분(X810 — 「못 채움」 말 없음) · 📵 줄이 없으면 「기록 없음」(0 으로 안 지어냄)');
  is(/\n👥 동행 후보\(PC\): 홍판서 2분\n/.test(c) && !/고객갑|고객을|고객병/.test(c), '👥 동행 후보 = 배정 DB PC 단계 분 수 · 고객 이름은 안 씀');
  const ord = ['📊 전체', '━ 건우TEAM', '✅ 출근', '🏆 어제', '🟡', '🤝 오늘 약속', '━ 미은TEAM', '📵', '👥 동행', '🏆 오늘 30P', '부정 ✕'].map(k => c.indexOf(k));
  is(ord.every(x => x >= 0) && ord.every((x, i) => !i || x > ord[i - 1]), '9:10 미팅 차례 — 팀 덩이마다 출근 → 🏆 → 🟡 → 📵 → 약속 → 👥 · 끝에 600클럽 → 구호');
  const h = html(B);
  is(/🏆 어제 <b>34P<\/b> 👏 · 오늘 <b>6P<\/b>/.test(h) && /🏆 어제 기록 없음 · 오늘 아직/.test(h), '팀원 한 줄에도 🏆 어제 · 오늘 점수');
  B.g.amV2Q('ap'); B.g.amV2Q('ap');
  is(B.said.filter(x => x[0] === 'from').length === 1, '다시 그려도 1분 안엔 또 안 읽음');
}

console.log('\n[X784] 🧹 테스트 계정 빼기 · 📵 인원수만 (사장님 말씀 2026-12-09 「인원수만 + 테스트 계정 빼기」)');
{
  const tm = [{ id: 'me', me: true, nm: '나', tm: '본부' }, { id: 'u1', nm: '홍길동', tm: '건우TEAM' }, { id: 'u2', nm: '홍길순', tm: '건우TEAM' }, { id: 'u3', nm: '홍판서', tm: '미은TEAM' },
    { id: 'bot', nm: 'AI 상담원', tm: '소속 없음' }, { id: 'adm', nm: '본부장(관리자)', tm: '소속 없음' }];
  const B = box({ team: tm, c6: [] }); B.g.amV2Open(); B.g.amV2Copy();
  const c = (B.said.filter(x => x[0] === 'copy')[0] || [])[1] || '';
  const q = JSON.parse((B.said.filter(x => x[0] === 'q')[0] || [0, '{}'])[1]);
  is(!/AI 상담원|본부장\(관리자\)|소속 없음/.test(c + html(B)) && /📊 전체 출근 2 \/ 3명/.test(c), '성장판 명단(GB.rows)에 없는 계정은 아침 점검 · 카톡에서 빠짐 — 출근도 3명 중 ← ' + (c.match(/📊[^\n]*/) || [''])[0]);
  is(JSON.stringify(q.f || []).indexOf('bot') < 0, '600클럽 읽기에도 안 넣음');
  const N = box({ team: tm, gb: false }); N.g.amV2Open();
  is(/AI 상담원/.test(html(N)), '명단을 못 읽었으면 예전처럼 다 보임(지어서 빼지 않음)');
}

console.log('\n[X788] 👥 팀별로 · 지점장은 내 팀 (사장님 말씀 2026-12-09 「아침 카톡 정리를 팀별로 깔끔하게 · 지점장들은 내 팀원에 대한 보고를 아침에 미팅 체크」)');
{
  const rows = [{ member_id: 'u1', check_date: '2026-11-26', items: { goal: 30, tp: { d1: [34, 200] } } }];
  const tm = [{ id: 'me', me: true, nm: '나', tm: '본부' }, { id: 'u3', nm: '홍판서', tm: '소속 없음' }, { id: 'u1', nm: '홍길동', tm: '건우TEAM' }, { id: 'u2', nm: '홍길순', tm: '미은TEAM' }];
  const B = box({ team: tm, c6: rows }); B.g.amV2Open();
  let c = B.g.AM_V2.msgText(B.g.AM_V2.team()), h = html(B);
  const ix = ['[11/27(금) 아침 점검 · 3개 팀]', '📊 전체 출근 2 / 3명 · 어제 목표 달성 1명', '━ 건우TEAM 1명 ━', '━ 미은TEAM 1명 ━', '━ 소속 없음 1명 ━', '🏆 오늘 30P'].map(k => c.indexOf(k));
  is(ix.every(x => x >= 0) && ix.every((x, i) => !i || x > ix[i - 1]), '팀이 둘 이상 — 📊 전체 한 줄 → 팀마다 「━ ○○팀 n명 ━」 덩이(「소속 없음」 은 맨 끝) → 600클럽 · 구호');
  is(/━ 건우TEAM 1명 ━\n✅ 출근 1 \/ 1명\n🏆 어제\(11\/26\) 목표 달성 👏 홍길동 34/.test(c) && /━ 미은TEAM 1명 ━\n✅ 출근 0 \/ 1명 · ⏰ 출근 전 1명\n📵 어제 기록 없음 1명/.test(c), '덩이마다 그 팀 사람만 센 출근 · 🏆 · 📵');
  const chips = []; h.replace(/class="tch( on)?" onclick="amV2T\('([^']*)'\)">([^<]+) <small>(\d+)<\/small>/g, (m, on, k, n, x) => { chips.push((on ? '*' : '') + n + x); return m; });
  is(chips.join('|') === '*전체3|건우TEAM1|미은TEAM1|소속 없음1', '시트 맨 위 팀 칩 — 전체 · 팀마다 사람 수 ← ' + chips.join('|'));
  const heads = []; h.replace(/<div class="tgh">([^<]+)<span>([^<]+)<\/span>/g, (m, k, n) => { heads.push(k + ' ' + n); return m; });
  is(heads.join('|') === '건우TEAM 1명 · 출근 1 / 1|미은TEAM 1명 · 출근 0 / 1|소속 없음 1명 · 출근 1 / 1', '전체에선 팀원 줄을 팀마다 묶고 머리에 출근 n / 팀원 ← ' + heads.join('|'));
  B.g.amV2T('미은TEAM'); h = html(B); B.g.amV2Copy();
  const cp = (B.said.filter(x => x[0] === 'copy')[0] || [])[1] || '';
  is(/<h1>☀️ 미은TEAM 아침 점검<\/h1>/.test(h) && (h.match(/class="r"/g) || []).length === 1 && /홍길순<small>/.test(h) && /class="tch on" onclick="amV2T\('미은TEAM'\)"/.test(h) && !/class="tgh"/.test(h),
    '팀 칩을 누르면 그 팀만 — 제목 · 팀원 줄');
  is(/^\[11\/27\(금\) 미은TEAM 아침 점검\]\n✅ 출근 0 \/ 1명 · ⏰ 출근 전 1명\n📵 어제 기록 없음 1명\n/.test(cp) && !/홍길동|홍판서|📊|━/.test(cp) && /📋 미은TEAM 문구 복사 — 미은TEAM 단톡방에 붙여넣기/.test(h),
    '복사도 그 팀 문구만(그 팀 단톡방용) — 다른 팀 이름 없음 · 📵 는 전원 기준으로 판단');
  is(/<em>출근 전 1명<\/em>/.test(h), '지점장 체크리스트 칸 옆 숫자도 고른 팀 것');
  B.g.amV2T(''); h = html(B);
  is(/<h1>☀️ 팀 아침 점검<\/h1>/.test(h) && (h.match(/class="r"/g) || []).length === 3, '「전체」 를 누르면 다시 전원');
  B.g.amV2T('미은TEAM'); B.g.amV2Open(); h = html(B);
  is(/class="tch on" onclick="amV2T\(''\)"/.test(h), '다시 열면 「전체」 부터');
}
{
  const L = box({ team: [{ id: 'me', me: true, nm: '나', tm: '건우TEAM' }, { id: 'u1', nm: '홍길동', tm: '건우TEAM' }, { id: 'u2', nm: '홍길순', tm: '건우TEAM' }] }); L.g.amV2Open();
  const h = html(L), c = L.g.AM_V2.msgText(L.g.AM_V2.team());
  is(/<h1>☀️ 건우TEAM 아침 점검<\/h1>/.test(h) && !/class="tc"|class="tgh"/.test(h) && /📋 건우TEAM 문구 복사 — 건우TEAM 단톡방에 붙여넣기/.test(h),
    '지점장(명단이 자기 팀 하나 — hwhoRoster) — 칩 없이 「○○팀 아침 점검」 · 그 팀 단톡방 문구');
  is(/^\[11\/27\(금\) 건우TEAM 아침 점검\]\n✅ 출근 1 \/ 2명 · ⏰ 출근 전 1명\n/.test(c) && !/📊|━/.test(c), '지점장 카톡 = 내 팀원만 한 덩이');
  is(/<h2>📋 지점장 체크리스트/.test(h) && /<em>출근 전 1명<\/em>/.test(h), '같은 시트 아래 지점장 체크리스트로 아침 미팅 체크(있던 칸 그대로)');
  is(/function team\(\) \{\s*var me = T\(function \(\) \{ return g\.arMyId\(\); \}, ''\), ids = T\(function \(\) \{ return g\.hwhoRoster\(\)\.ids; \}, \[\]\)/.test(TM) &&
    /if\(ids\[i\]===me\|\|\(myTeam&&t===myTeam\)\)out\.push\(ids\[i\]\);/.test(IX), '지점장이 자기 팀만 보는 건 있던 명단(hwhoRoster — 대표 · 본부장 말고는 내 팀만) 그대로');
}

console.log('\n[X812] 🏠 처음엔 내 팀부터 (사장님 말씀 2026-12-10 「응 내 팀부터」 — 상승지점장처럼 전 팀이 보이는 분)');
{
  const tm = [{ id: 'me', me: true, nm: '나', tm: '건우TEAM' }, { id: 'u3', nm: '홍판서', tm: '소속 없음' }, { id: 'u1', nm: '홍길동', tm: '건우TEAM' }, { id: 'u2', nm: '홍길순', tm: '미은TEAM' }];
  const who = (B, role, owner, myTeam) => { B.g.osRole = () => role; B.g.osIsOwner = () => !!owner; B.g.arMyId = () => 'me'; B.g.arTeamOf = id => (id === 'me' ? 't1' : ''); B.g.arTeamName = tid => (tid === 't1' ? myTeam : ''); };
  const on = h => { const m = h.match(/class="tch on" onclick="amV2T\('([^']*)'\)"/); return m ? (m[1] || '전체') : '(없음)'; };
  let B = box({ team: tm }); who(B, 'branch_manager', false, '건우TEAM'); B.g.amV2Open(); let h = html(B);
  B.g.amV2Copy(); const cp = (B.said.filter(x => x[0] === 'copy')[0] || [])[1] || '';
  is(on(h) === '건우TEAM' && /<h1>☀️ 건우TEAM 아침 점검<\/h1>/.test(h) && (h.match(/class="tch/g) || []).length === 4 && /^\[11\/27\(금\) 건우TEAM 아침 점검\]/.test(cp) && !/홍길순|홍판서/.test(cp),
    '전 팀이 보이는 지점장(branch_manager) — 열면 내 팀 칩이 켜짐 · 칩은 그대로 다 있음 · 복사도 내 팀 문구 ← ' + on(h));
  B.g.amV2T(''); B.g.amV2Q('noatt'); B.g.amV2Q('noatt'); h = html(B);
  is(on(h) === '전체' && /<h1>☀️ 팀 아침 점검<\/h1>/.test(h), '「전체」 를 누르면 전체 — 다시 그려도 내 팀으로 안 돌아감');
  B.g.amV2Open(); h = html(B);
  is(on(h) === '건우TEAM', '닫았다 다시 열면 또 내 팀부터');
  for (const [role, owner, lab] of [['owner', true, '대표(osIsOwner)'], ['admin', false, '관리자'], ['master', false, '마스터']]) {
    const O = box({ team: tm }); who(O, role, owner, '건우TEAM'); O.g.amV2Open();
    is(on(html(O)) === '전체', lab + ' — 전체 그대로');
  }
  const X = box({ team: tm }); who(X, 'hq', false, '상승지점'); X.g.amV2Open();
  is(on(html(X)) === '전체', '내 팀이 칩에 없으면(팀원 0명 등) 전체 — 없는 팀을 지어 켜지 않음');
  const W = box({ team: tm, gb: false }); who(W, 'branch_manager', false, '건우TEAM'); W.g.amV2Open(); const w0 = html(W);
  W.g.GB.loaded = true; W.g.amV2Q('noatt'); W.g.amV2Q('noatt'); const w1 = html(W);
  is(on(w0) === '전체' && on(w1) === '건우TEAM', '명단을 다 읽은 뒤(ready) 한 번 정함 — 읽는 중엔 전체 · 읽고 나면 내 팀 ← ' + on(w0) + ' → ' + on(w1));
}

console.log('\n[6] 지점장 체크리스트 — 실행 체크판 지점장 표 그대로');
{
  const B = box({ ck: { a3: 1 } }); B.g.amV2Open(); let h = html(B);
  const heads = []; h.replace(/<div class="ckh">([^<]+)<span>([^<]+)<\/span>/g, (m, t, n) => { heads.push(t.trim() + ' ' + n); return m; });
  is(heads.join('|') === '☀️ 아침 · 출근 시간 1 / 2|👤 오전 · 사람에게 물어서 0 / 1|🖥️ 오후 · 화면에서 0 / 1|🌙 마감 · 퇴근 전 0 / 1', '네 묶음(a 아침 · b 오전 · c 오후 · d 마감) 그대로 · 칸 수 — ' + heads.join('|'));
  is(/<h2>📋 지점장 체크리스트<small>1 \/ 5<\/small><\/h2>/.test(h), '전체 몇 개 했나 — 1 / 5');
  is(/<em>출근 전 1명<\/em> · 안 찍힌 사람은 바로 연락/.test(h) && /<em>먼저 볼 사람 2명<\/em>/.test(h) && /<em>오늘 활동 0 · 1명<\/em>/.test(h), '칸 옆 숫자 = ① 출근 · 활동 0 · 성장판 gbMiss 그대로');
  is(/onclick="amV2Go\('attend'\)">출근 현황 ›/.test(h) && /onclick="amV2Go\('growboard'\)">성장판 ›/.test(h), '가는 곳 = 표에 적힌 화면 그대로');
  B.g.amV2Ck('a2'); h = html(B);
  is(JSON.stringify(B.said.filter(x => x[0] === 'ck')) === '[["ck","day","a2"]]' && /<h2>📋 지점장 체크리스트<small>2 \/ 5<\/small>/.test(h) && /class="ci on"><button type="button" class="cb on" aria-label="출근 체크 되돌리기"/.test(h),
    '✓ = 있던 ckToggle(\'day\', id) — 실행 체크판 · 달력과 같은 칸 · 바로 다시 그림');
  B.g.amV2Go('attend');
  is(B.said.some(x => x[0] === 'close') && B.said.some(x => x[0] === 'go' && x[1] === 'attend'), '가기 = 시트 닫고 그 화면(go)');
}

console.log('\n[7] 서버 · 저장 · 글씨');
{
  const code = 걷기(AM);
  const RB = AM.slice(AM.indexOf('  var C6R = {'), AM.indexOf('  /* ══ 600클럽 읽기 끝 ══ */'));
  const rest = 걷기(AM.split(RB).join(''));
  is(RB.length > 500 && !/\.from\(|\.rpc\(|fetch\(|osClient|localStorage|setItem|ckSave|ckPush|cmLSSet/.test(rest), '600클럽 읽기 덩어리 밖에서는 서버에 묻지도 쓰지도 않음 · 이 기기에도 안 담음(체크는 있던 ckToggle 하나)');
  const calls = RB.match(/\.from\('[^']+'\)\.[a-z]+\(/g) || [];
  is(calls.length === 1 && calls[0] === ".from('daily_checks').select(" && /\.eq\('scope', 'c600'\)/.test(RB) && !/\.(insert|update|upsert|delete|rpc)\(|fetch\(|setItem\(|localStorage/.test(RB),
    '🏆 판 X780 — 서버는 daily_checks c600 읽기 하나뿐(쓰기 · 저장 없음) ← ' + calls.join(' | '));
  const px = (code.match(/font-size:(\d+)px/g) || []).map(x => +x.replace(/\D/g, ''));
  is(px.length > 5 && px.every(n => n >= 13), '13px 밑 글씨 없음 — ' + Math.min.apply(null, px) + 'px');
  is(/min-width:28px;height:24px/.test(code) && /\.am2 \.cb\{flex:none;width:44px;height:44px/.test(code) && /\.am2 \.btn\{[^}]*height:52px/.test(code), '누르는 칸 44px 이상(체크 · 단추)');
}

console.log('\n[8] ⚠ 고객 정보 빈칸 — 팀원 한 줄씩 (판 X691 · 사장님 고름 2026-12-03 「지점장 팀 명단 줄」)');
{
  const GP1 = { n: 3, c: [{ k: 'phone', e: '📵', t: '전화번호 없음', n: 2 }, { k: 'appt', e: '📅', t: '약속 날짜 없음', n: 1 }] };
  const TEAM = [{ id: 'me', me: true, nm: '나', tm: '본부' }, { id: 'u1', nm: '홍길동', tm: '건우TEAM', call: 12, zero: false, gp: GP1 },
    { id: 'u2', nm: '홍길순', tm: '건우TEAM', call: 0, zero: true, gp: { n: 0, c: [] } }, { id: 'u3', nm: '홍판서', tm: '미은TEAM', call: 3, zero: false, gp: { n: 1, c: [{ k: 'dong', e: '🏘', t: '동네 없음', n: 1 }] } }];
  const B = box({ team: TEAM }); B.g.amV2Open(); let h = html(B);
  const row = n => (h.split('class="r"').filter(b => b.indexOf('<div class="rn">' + n + '<small>') >= 0)[0] || '').split('</button>')[0];
  is(/<em class="gp">⚠ 고객 정보 빈칸 3분 — 📵 전화번호 없음 2 · 📅 약속 날짜 없음 1<\/em>/.test(row('홍길동')) && /고객 정보 빈칸 1분 — 🏘 동네 없음 1/.test(row('홍판서')) && !/class="gp"/.test(row('홍길순')),
    '팀원 줄마다 빨간 한 줄 — 몇 분 · 무슨 칸 몇(빈칸 없는 분은 안 붙음)');
  is(/class="tt wide" onclick="amV2Q\('gap'\)"><b class="gp">2명<\/b><span>고객 정보 빈칸 있는 팀원 · 모두 4분 — 누르면 많은 분부터<\/span>/.test(h), '넓은 칸 — 빈칸 있는 팀원 2명 · 모두 4분');
  B.g.amV2Q('gap'); h = html(B);
  const order = []; h.replace(/<div class="rn">([^<]+)<small>/g, (m, n) => { order.push(n); return m; });
  is(order.join('|') === '홍길동|홍판서' && /class="tt wide on"/.test(h), '누르면 빈칸 있는 분만 · 많은 분부터 — ' + order.join('|'));
  const c = B.g.AM_V2.msgText(B.g.AM_V2.team());
  is(/━ 건우TEAM 2명 ━[^━]*📋 고객 정보 빈칸: 홍길동 3분 — 고객 창 「고치기」 에서 채워 주세요/.test(c) && /━ 미은TEAM 1명 ━[^━]*📋 고객 정보 빈칸: 홍판서 1분 — /.test(c) && !/홍갑돌|임꺽정|성춘향|변학도|전화번호/.test(c), '카톡 문구 — 팀원 이름 · 분 수만(고객 이름 · 칸 이름 없음)');
  const N = box({ team: TEAM.map(t => Object.assign({}, t, { gp: null })) }); N.g.amV2Open(); const n = html(N);
  is(/<b class="">…<\/b><span>고객 정보 빈칸 있는 팀원<\/span>/.test(n) && !/class="gp"/.test(n) && !/고객 정보 빈칸:/.test(N.g.AM_V2.msgText(N.g.AM_V2.team())), '못 읽었으면(gp null) 「…」 — 「0명」 이라 안 적고 카톡 줄도 안 씀(1번)');
  is(/gp: T\(function \(\) \{ return g\.HOME_V2\.infoGapOf\(id\); \}, null\)/.test(TM) && /t\.gp && t\.gp\.n \? '<em class="gp">⚠ 고객 정보 빈칸 ' \+ t\.gp\.n \+ '분<\/em>'/.test(TM),
    '📊 우리 팀 한눈에 줄에도 같은 수 — 세는 자는 HOME_V2.infoGapOf 하나(팀 한눈에 → 아침 점검이 그대로 받음)');
  is(!/infoGapOf|GAP\b/.test(걷기(AM)), '아침 점검은 세지 않고 받기만(새 자 없음)');
}

console.log('\n[X1073] 🤖 어제 팀 돌아보기 · 오늘 화면 요약 한 줄 (사장님 고름 2026-12-20 「안 B 만들기」)');
{
  const YD = '2026-11-26';   /* TD 11-27(금) 의 지난 영업일 */
  const rows = [
    { member_id: 'u1', check_date: YD, items: { goal: 30, tp: { d1: [34, 200] } } },
    { member_id: 'u3', check_date: YD, items: { goal: 30, tp: { d1: [12, 100] } } }];
  const mk = o => { const B = box(Object.assign({ c6: rows }, o || {})); if (B.g.GB.loaded) B.g.GB.callDay = { u1: { [YD]: 12, [TD]: 3 }, u3: { [YD]: 2 } }; return B; };
  let B = mk(); B.g.amV2Open(); let h = html(B);
  const iY = h.indexOf('🤖 어제(11/26 목) 팀 돌아보기'), iT = h.indexOf('<h2>☀️ 오늘 점검</h2>'), iTile = h.indexOf('<div class="tg">');
  is(iY > 0 && iT > iY && iTile > iT, '시트 맨 위가 「🤖 어제(지난 영업일 · 요일) 팀 돌아보기」 — 그 밑에 「☀️ 오늘 점검」 · 오늘 네 칸은 그대로');
  is(/class="yt g[^"]*"[^>]*><b>1명<\/b><span>👏 30P 달성/.test(h) && /class="yt y on"[^>]*><b>1명<\/b><span>🟡 아쉬움/.test(h) && /class="yt n[^"]*"[^>]*><b>1명<\/b><span>📵 기록 없음/.test(h),
    '세 칸 — 👏 30P 달성 1 · 🟡 아쉬움 1 · 📵 기록 없음 1(앱을 안 연 분) · 처음엔 같이 채울 🟡 칸이 켜짐');
  const yr = () => { const o = []; html(B).replace(/class="yr"[\s\S]*?<div class="rn">([^<]+)<small>[\s\S]*?<em class="(\w)">([^<]+)<\/em>[\s\S]*?<div class="yb">([\s\S]*?)<\/div><\/button>/g, (m, n, k, e, b) => { o.push([n, k, e, b.replace(/<[^>]+>/g, '')]); return m; }); return o; };
  let R = yr();
  is(R.length === 1 && R[0][0] === '홍판서' && R[0][2] === '🏆 12P · 18P 모자람' && R[0][3] === '📞 어제 2통 · 🎯 미션 2/4',
    '🟡 줄 — 어제 점수 · 모자란 점수 · 📞 어제 통수(GB.callDay[어제]) · 🎯 어제 미션(GB.ckIt[어제] · MIS4) ← ' + JSON.stringify(R));
  B.g.amV2Y('hit'); R = yr();
  is(R.length === 1 && R[0][0] === '홍길동' && R[0][2] === '🏆 34P 👏' && R[0][3] === '📞 어제 12통 · 🎯 미션 0/4', '👏 칸을 누르면 달성한 분 — 오늘 통수(3)가 아니라 어제 것(12)');
  B.g.amV2Y('none'); R = yr();
  is(R.length === 1 && R[0][0] === '홍길순' && R[0][2] === '📵 기록 없음' && R[0][3] === '📞 어제 0통 · 🎯 미션 0/4', '📵 칸 — 앱을 안 연 분은 「기록 없음」(0P 라고 안 적음)');
  B.g.amV2Y('none');
  is(/class="y0">칸을 누르면/.test(html(B)) && !/class="yr"/.test(html(B)), '한 번 더 누르면 닫힘');
  B.g.amV2Member('u3');
  is(B.said.some(x => x[0] === 'teamV2Member' && x[1] === 'u3'), '어제 줄을 누르면 그분 화면(teamV2Member) — 오늘 줄과 같은 길');
  is(/<button type="button" class="tvb" onclick="teamV2Open\(\)">📊 우리 팀 한눈에 \(목표 · 실적\)/.test(h), '📊 우리 팀 한눈에 — 빼지 않고 시트 안 단추로');
  B.g.amV2YCopy(); const c = (B.said.filter(x => x[0] === 'copy').pop() || [])[1] || '';
  is(/^\[11\/26\(목\) 어제 돌아보기\]/.test(c) && /🏆 어제\(11\/26\) 목표 달성 👏 홍길동 34/.test(c) && /🟡 아쉬운 분 · 오늘 같이 채워요 💪 홍판서 12/.test(c) && /📵 어제 기록 없음 1명/.test(c) && /📞 어제 팀 전화 14통/.test(c),
    '💬 어제 돌아보기 카톡 — 날짜 · 🏆 · 🟡 · 📵(인원수만) · 팀 전화 합 ← ' + JSON.stringify(c));
  is(!/홍갑돌|임꺽정|성춘향|변학도/.test(c) && !/출근|약속/.test(c), '팀원 이름 · 점수만 — 고객 이름 · 오늘 일은 안 들어감');
  const mc = B.g.AM_V2.msgText(B.g.AM_V2.team());
  is(/🏆 어제\(11\/26\) 목표 달성 👏 홍길동 34/.test(mc) && /🟡 아쉬운 분 · 오늘 같이 채워요 💪 홍판서 12/.test(mc), '아침 점검 카톡의 🏆 · 🟡 줄도 같은 자(yLines 한 곳)');
  is((AM.match(/'🏆 어제\('/g) || []).length === 1 && (AM.match(/🟡 아쉬운 분 · 오늘 같이 채워요/g) || []).length === 1, '🏆 · 🟡 줄을 만드는 곳은 하나(쌍둥이 없음)');

  /* 못 읽었으면 */
  const N = mk({ gb: false, c6: null }); N.g.amV2Open(); const n = html(N);
  is(/class="yt g[^"]*"[^>]*><b>…<\/b>/.test(n) && /어제 점수를 못 읽었어요/.test(n) && !/class="yr"/.test(n) && !/어제 돌아보기 카톡 문구 복사/.test(n), '600클럽을 못 읽었으면 세 칸 「…」 · 줄 · 복사 단추 없음(0명이라고 안 적음)');
  const G = mk({ gb: false }); G.g.amV2Open();   /* 처음엔 🟡 칸이 켜져 있음 */
  is(/📞 어제 … · 🎯 미션 …/.test(html(G)), '성장판을 못 읽었으면 📞 · 🎯 는 「…」');

  /* 🏠 오늘 화면 요약 한 줄 */
  B = mk(); let q0 = B.said.filter(x => x[0] === 'q').length;
  let sh = B.g.AM_V2.sumHtml();
  is(/^<button type="button" class="tmsum" id="hv2TmSum" onclick="amV2Open\(\)"><b>👥 우리 팀 · 어제\(11\/26\) 돌아보기<span>›<\/span><\/b>/.test(sh), '요약 한 줄 — 「👥 우리 팀 · 어제(M/D) 돌아보기 ›」 · 누르면 아침 점검 시트');
  is(/<span class="g">👏 달성 1<\/span><span class="y">🟡 아쉬움 1<\/span><span>📵 1<\/span><span>오늘 출근 2\/3<\/span>/.test(sh), '칩 — 👏 달성 · 🟡 아쉬움 · 📵 · 오늘 출근(성장판 lastAtt 그대로) ← ' + sh.replace(/^[\s\S]*class="l">/, ''));
  B.g.AM_V2.sumHtml(); B.g.AM_V2.sumHtml();
  is(B.said.filter(x => x[0] === 'q').length - q0 === 1, '요약 줄은 몇 번을 그려도 서버는 그날 한 번(7번)');
  const F = mk({ c6: null }); delete F.g.osClient; const fh = F.g.AM_V2.sumHtml();
  is(/어제 점수 못 읽음/.test(fh) && !/👏 달성/.test(fh), '못 읽었으면 「어제 점수 못 읽음」 — 숫자를 안 지어냄');
  const W = mk({ c6: null, gb: false }); W.g.osClient = () => ({ from: () => { const ch = { select: () => ch, eq: () => ch, in: () => ch, gte: () => ch, lte: () => ch, then: () => {} }; return ch; } });
  const wh = W.g.AM_V2.sumHtml();
  is(/어제 점수 읽는 중…/.test(wh) && !/오늘 출근/.test(wh), '읽는 동안은 「읽는 중」 · 성장판을 못 읽었으면 출근 칩 없음');
  is(mk({ lead: false }).g.AM_V2.sumHtml() === '', '설계사에게는 안 섬(hwhoCan)');
  is(/var tsum = \(g\.AM_V2 && typeof g\.AM_V2\.sumHtml === 'function'\) \? T\(function \(\) \{ return g\.AM_V2\.sumHtml\(\); \}, ''\) : '';\s*if \(tsum\) h \+= tsum;/.test(HV),
    '오늘 화면 팀 칸 — 단추 둘(📊 · ☀️) 대신 요약 한 줄(AM_V2.sumHtml) · am-v2 가 없을 때만 예전 단추');
  const hc = (HV.match(/\.hv2 \.tmsum[^']*/g) || []).join(' '), px = (hc.match(/font-size:(\d+)px/g) || []).map(x => +x.replace(/\D/g, ''));
  is(px.length >= 3 && px.every(v => v >= 15), '요약 줄 글씨 15px 이상 — ' + px.join(','));
  const yc = (AM.match(/'\.am2 \.(yh|yt|yr|yb|y0|tvb)[^']*/g) || []).join(' '), ypx = (yc.match(/font-size:(\d+)px/g) || []).map(x => +x.replace(/\D/g, ''));
  is(ypx.length >= 4 && ypx.every(v => v >= 15) && /\.am2 \.yr\{[^}]*min-height:56px/.test(yc) && /\.am2 \.yt\{[^}]*min-height:76px/.test(yc), '어제 칸 글씨 · 누르는 칸 크기 — ' + ypx.join(','));
}

console.log(bad ? ('\n✗ ' + bad + '건 어긋남') : '\n✓ 팀 아침 점검은 있던 칸만 읽고, 체크는 실행 체크판 그 칸에 담습니다');
process.exit(bad ? 1 : 0);
