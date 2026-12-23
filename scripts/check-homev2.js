/* ═══════════════════════════════════════════════════════════════
   check-homev2.js — ✨ <b>새 「오늘」 화면(시안 9차 디자인)이 옛 홈을 안 깨나</b> (판 X502)

   사장님 말씀 (2026-11-20) — 「새 홈을 만들어서 … 부작용이나 파일이 깨지는 경우를
   예측하고 시행해줘 그리고, 언제든 빽업할수 있도록 준비해줘」 ·
   「가장 중요한건 목각 그대로 따라가서, 목각 디자인에서, 맞는 기능들을 채우는게 먼저」.

   ⚠ 이 자는 <b>안전망</b>입니다 — 「시안과 같은가」 는 이 자가 아니라 시안 사진과
     새 화면 사진을 나란히 놓고 봅니다(PR 쪽지). 여기서는 깨짐만 봅니다.

   ── 보는 것 (브라우저 없이) ──────────────────────────────────────
     [1] ★★ 기본은 <b>새 화면</b>(판 X505) — 「↩ 예전 화면」 고른 기기(old)·자동 점검(webdriver)만 예전 화면, 그때 apply·paint 는 아무것도 안 한다
     [2] ★★ 모두에게 끄는 한 줄(ALLOWED=false)이 있고, 그러면 단추도 새 화면도 안 선다
     [3] ★★ 옛 홈(index.html)은 <b>네 자리만</b> — 싣기 · 홈 그린 뒤 apply · hmPaint 안 paint · 인사 단추, 모두 try 안
     [4] ★★ 시안 칸 차례가 시안 rHome 그대로(인사 → 목표 → 다섯 걸음 → 챙기는 중 → 지금 이분 → 상품전략 → 이번 주 → 영업 한 바퀴 → 돌아보기 → 메뉴)
     [5] ★★ 칸 속을 채우는 라이브 함수가 <b>정말 있다</b> — 이름이 어긋나면 빈 칸
     [6] ★  서버를 직접 안 부르고(fetch·supabase 없음, 목표는 기존 pfLoad 만) 저장은 켜짐 표시 하나뿐
     [7] ★  옛 홈은 지우지 않고 숨기기만(CSS) — 「예전 오늘 칸 펼치기」 가 있다 · 그리다 터지면 예전 화면
     [8] ★  옷은 .hv2 / #hv2Sheet 아래로만 — 앱의 .card · .btn 같은 옷을 덮지 않는다
     [9] ★  가짜 데이터로 실제로 그려 본다 — 이름 가리기 · 첫 전화 카드 · 카톡 카드 · 빈 날
     [28] ★  판 X564 — 💬 자비스 말풍선: 지금 카드의 맨 앞 추천 도구(toolsOf) → 없으면 안 끝낸 미션 → 다 끝나면 완료 · ✕ 로 닫음(저장 없음)
     [29] ★  판 X568 — 🧭 카드 맨 아래 「권할 것」(고객 카드) → 있던 cusGo({cli}) → cusV2Rec · 이름 누르면 이분 자세히(hmOpen) · 배정 DB 카드는 예전 그대로
     [31] ★★ 판 X584 — ✅ 챙기는 중 갈래(약속 확인 · 약속 지남 · 증권 · 소개) · 완료는 있던 함수(hmDaySkip · hmLateSkip · hmReferSkip · hdbTo · hdbOpen · hmLateAgain · hmLateEnd · hmReferGot)
     [32] ★★ 판 X584 — 📍 오늘 칸 동선 그림 · 💬 카톡 글 전체 보기 · 말풍선 글만큼 · 칸 따라다님 · 📅 무엇 여섯 갈래 · 새 고객 · 👤 실명표를 내 설정에
     [35] ★★ 판 X592 — 🎯 미션 카드 하나 = 미션 → 📊 이번 달 영업활동(TA 통화 · AP 약속 · PC · CS 지금 · 계약) → 지금 이분 · 이름 = 그분 CRM(hdbOpen) ·
          넓은 화면 좌우 맞춤(bal · 저장 없음)
     [34] ★★ 판 X591 — 🤖 자비스가 짠 오늘 순서(misPlan · 미션마다 할 일 몇 가지 · 같은 줄만 · 저장 없음) · 지금 할 미션 밑 세 가지 · AP · 만남 글씨 16px ·
          「금액 ?」 → 「💰 목표 계약금액」(제 줄) · PC(1101px 이상) 두 줄 — 🧭 상품전략부터 오른쪽
     [33] ★★ 판 X589 — 🤖 자비스가 적은 오늘의 미션: 걸 분 · 약속 시각 · 오늘 건 통수 · 내일 약속 · SNS 요일 — 있던 줄(hmLeft · hmSteps · AR.calls · AR.db)만 · 저장 없음
     [30] ★★ 판 X572 — ☁️ 자비스 내 메뉴 · 신입 도움말을 계정에(user_prefs · 그 사람 줄만 · migration_85) — 서버 것을 내려받고, 없으면 올리고, 바꾸면 올림 · 표가 없으면 이 기기에만
     [27] ★★ 판 X558 — 📍 카드에 지금 상황(cmSave 그대로) · ⚙ 상황별 추천 메뉴 더하기 = 대표 · 관리자만(osIsAppAdmin) · 저장 osCfgSet('care_apps') → CUS_V2.appsBy 한 곳
     [25] ★★ 판 X555 — 🤝 만났어요(시안 jMeet): 오늘 약속 카드 · 이름+시각이 딱 한 분일 때만 · 단계는 있던 hdbTo(id,'PC') 하나 · 감사 카톡 복사 · 이분 끝(hmQfin)
     [26] ★★ 판 X557 — 🎯 오늘의 미션 다섯(인사 밑 한 판): 끝났나 = 실행 체크판(hmMsCk) · 오늘 약속 카드 그대로 · 이름은 CK_ITEMS 한 곳 · ✓ 했어요 = hmMsDid
     [24] ★  판 X551 — 🌱 신입 도움말(🙋 나 스위치 · 이 기기): 영업 한 바퀴 머리 · 단계 시트 「이 칸에서 할 일 / 어떻게」 = APEX_STAGE.aimText · wayText 그대로 · 기본 꺼짐
     [23] ★  판 X549 — 자비스 시트에 사장님이 고른 메뉴 더하기(＋ 메뉴 더하기 · ✕ 빼기 · ▲ 위로) — 이 기기 · 사람마다(즐겨찾기와 같은 자리) · 일곱 · 메뉴 표 · 서랍 그대로
     [22] ★  판 X532 — 오늘 카드 🧰 이분께 맞는 도구(고객 화면 권할 것과 같은 CUS_V2.appsBy · 상황 → 단계)
     [21] ★★ 판 X531 — 다른 메뉴를 시안 PLACE 묶음으로(TA 대본 → 화법 · 교육 → 공부 · 고지 → 청약 각 한 자리) · 표에 없는 화면은 예전 묶음 그대로 · 서랍 안 건드림
     [20] ★  판 X530 — 🤖 AI 7개 → 자비스 하나로: 인사 줄 🤖 · 자비스 시트(묻기 apexmap · 합친 AI) · 다른 메뉴 맨 아래 한 갈래 (TABS 안 건드림)
     [19] ★  판 X529 — 지금 이분 카드 📰 오늘 소식(ccNewsIdx · ccNews) · 🙋 물어볼 것(cqaAsk · cqaAnsHtml) · 상품전략 칸 → 🧭 상황 시트(openInsK)
     [18] ★★ 판 X526 — 💰 예상 월납 · ✓ 계약됐어요 시트(시안 openAmt · openClose): 저장은 「DB · 업적관리」 의 그 서버 문(pipeline_save) 한 곳 ·
          만원 → 원 한 곳 · 계약완료 규칙은 queueSave 그대로 · 내 고객만 · 🛰 자비스 시트(오늘 끊기기 쉬운 자리 · 미리 세워 둔 연락)
     [17] ★★ 판 X514 — 아래 세 칸이 메뉴 목록이 아니라 시안 시트: 화법(단계 칩 · 그대로 말할 문장 · 복사 — 글은 APEX_STAGE · TA_MSG 원본),
          상품전략(상황별 1위 · 오늘 볼 분 · 구실 — 오늘 화면 상품전략 줄과 같은 자), 공부(성장 로드맵 「지금 할 것 하나」) · 예전 목록은 「모든 화면」
     [16] ★★ 판 X513 — 목표 칸 · 영업 한 바퀴 칸이 다른 화면으로 안 넘어가고 시트(시안 openGoal · openStage):
          목표는 있던 pfSave(금액 · 건수 같이) 하나, 단계 분들은 칸 숫자와 같은 거름(AR.db · 지금 보는 분), 한 분 → hmRtPerson
   ═══════════════════════════════════════════════════════════════ */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
/* 판 X858 — PC · CS 칸 뜻(pos · posOf)은 진짜 apex-stage.js 한 곳에서 빌려 옵니다(점검이 뜻을 따로 적으면 쌍둥이 · 5번) */
const STG_REAL = (() => { const c = {}; c.window = c; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'apex-stage.js'), 'utf8'), c); return c.APEX_STAGE; })();
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, 'app/home-v2.js'), 'utf8');
/* 🧭 판 X1088 — <b>「지금 이분」 머리가 그 칸 안에 있나</b> 를 재는 걸개 한 곳.
   예전에는 '<div class="mis-now"><div class="qhd"><b>지금 이분</b>' 라고 <b>붙여서</b> 찾았는데,
   그 칸 맨 위에 따라가기 머리가 서자 <b>앱은 멀쩡한데 자가 울었습니다</b> (CLAUDE.md 8번).
   지키려는 것은 「그 칸 안에 지금 이분 머리가 있다」 이지 「바로 붙어 있다」 가 아닙니다.
   ⚠ 느슨하지 않습니다 — 사이에 <b>다른 mis-now 가 끼면</b> 안 맞습니다. */
const MISNOW = /class="mis-now">(?:(?!class="mis-now")[\s\S]){0,6000}?<div class="qhd"><b>지금 이분<\/b>/;
const IX = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
const JS = ['app/hm-door.js', 'app/hm-tamsg.js', 'ta-open.js', 'ta-msg.js', 'app/apex-grow.js']
  .map(p => { try { return fs.readFileSync(path.join(ROOT, p), 'utf8'); } catch (e) { return ''; } }).join('\n');
/* ⚠ 판 X1120 — <b>HTML 쪽지(&lt;!-- --&gt;)도 걷어 냅니다.</b>
   이 자가 세는 것은 「옛 홈이 HOME_V2 를 <b>부르는</b> 자리」 입니다. 그런데 걷어 내는 것이
   /* *&#47; 뿐이라, 스크립트를 싣는 줄 위에 「HOME_V2 의 문으로 부릅니다」 라고 <b>쪽지</b>를
   한 줄 적었더니 그것까지 세어 울었습니다 — 부르지도 않는 글자에 빨간불입니다 (8번).
   ⚠ 느슨해지지 않습니다 — 진짜 부르는 자리를 하나 더 두면 여전히 웁니다(되돌려 보고 확인). */
const 걷기 = s => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/<!--[\s\S]*?-->/g, '');
const sc = 걷기(SRC);
/* 판 X526 — 사장님이 고르신 「같은 서버 문 한 줄」: 「DB · 업적관리」 가 쓰는 pipeline_save 를 부르는 자리 <b>하나</b>만 빼고 본다 */
const PEX_RPC = ".rpc('pipeline_save', { p_id: id, p: patch })";
/* 판 X572 — 「기기마다 따로가 아니도록」: 내 설정 한 줄(user_prefs · 그 사람 것만)을 읽고 쓰는 덩어리 <b>하나</b>는 [30] 이 따로 재고,
   나머지 자는 그 덩어리를 뺀 글(scP)로 잰다 — 다른 자리에서 서버에 새로 쓰면 예전처럼 운다 */
const PREF_A = sc.indexOf('  var PREF = {'), PREF_B = sc.indexOf('  function apply(dyn) {');
const PREF_BLK = PREF_A >= 0 && PREF_B > PREF_A ? sc.slice(PREF_A, PREF_B) : '';
/* 판 X770 — 「전체 다 공유 되도록!」: 600클럽 하루 한 줄(daily_checks · scope 'c600' · 내 줄만)을 읽고 쓰는 덩어리 <b>하나</b>도 [X770] 이 따로 잰다 */
const C6S_A = sc.indexOf('  var C6S = {'), C6S_B = sc.indexOf('  function c6Gc() {');
const C6S_BLK = C6S_A >= 0 && C6S_B > C6S_A ? sc.slice(C6S_A, C6S_B) : '';
const scP = [PREF_BLK, C6S_BLK].reduce((a, b) => (b ? a.split(b).join('') : a), sc);
const scW = scP.split(PEX_RPC).join('');

/* ── 가짜 창 — 라이브 함수 자리에 손으로 셀 수 있는 값 ── */
function box(store, search, opt) {
  opt = opt || {};
  const ls = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
  const els = {};
  function mk(tag) {
    const e = { tagName: tag, style: {}, children: [], className: '', id: '', innerHTML: '',
      classList: new Set(), appendChild(c) { this.children.push(c); if (c.id) els[c.id] = c; } };
    e.classList.toggle = function (c, v) { if (v === undefined) v = !this.has(c); if (v) this.add(c); else this.delete(c); };
    e.classList.remove = function () { for (const c of arguments) this.delete(c); };
    return e;
  }
  const pane = mk('div'); pane.firstChild = null;
  pane.insertBefore = function (c) { this.children.unshift(c); if (c.id) els[c.id] = c; };
  const doc = {
    head: { appendChild: e => { els[e.id] = e; } },
    body: mk('body'),
    getElementById: id => els[id] || (id === 'hmJobHost' && opt.job !== false ? {} : null),
    createElement: t => mk(t),
    querySelector: s => (s === '.tab-pane.hm-toss' || s === '.tab-pane.hm-toss.hm-v2' ? pane : null)
  };
  const rows = opt.rows || [
    { k: 'touch', t: '홍길동', s: '30일째 — 30일 약속을 넘겼습니다', key: 'touch:c1:' },
    { k: 'db', tk: '미접촉', t: '홍길순', s: '아직 한 번도 안 걸었습니다', src: '보장분석', key: 'db:d1:미접촉' }
  ];
  const g = {
    localStorage: ls, navigator: { webdriver: !!opt.robot }, location: { search: search || '' }, document: doc, toast: () => {}, go: () => {}, setTimeout: () => 0, setInterval: () => 0, clearInterval: () => {},
    OS: { profile: { name: '홍판서' } },
    hmLeft: () => ({ list: rows, all: rows.length + 1 }), hmSteps: () => rows,
    hmWhy: x => '이유 — ' + x.s, hmFullNm: t => t, hmNmHidden: () => !!opt.hide, hwhoFor: () => 'me', hwhoBarHtml: () => '',
    hmTelOf: () => '', hmSrcOf: x => x.src, hmOrdOf: k => ({ t: k === 'touch' ? '연락할 분' : 'DB 고객' }), hmStepOf: k => rows.filter(r => r.key === k)[0],
    TA_OPENER: { db: s => (s ? { key: 'analysis1', src: '실손보험 변경 안내를 보시고', theme: 'silson' } : null) },
    TA5: { THEMES: { silson: { kw: '실손보험 점검', gain: ['지금 실손이 몇 세대인지', '겹치는 보장', '보장분석표'] } } },
    HM_TAMSG: { list: x => (x.k === 'touch' ? ['m1'] : ['miss']), text: (k, x, ch) => '고객님, 안녕하세요 (' + k + '·' + ch + ')', tag: () => '💬 안부 카톡', setCh: () => {}, openTa: () => {} },
    TA_MSG: { MSG: [{ k: 'ok', t: '만남 승낙' }, { k: 'miss', t: '부재' }] },
    HM_DOOR: { pick: x => (x.k === 'db' ? { cat: 'hospital', by: 'db' } : { cat: '', by: 'none' }), prods: c => [{ co: '보험사', nm: c ? '병원비 상품' : '1위 상품' }] },
    HM_DOOR_TOP: { month: '2026-11', cats: { hospital: [{ co: '보험사', nm: '병원비 상품' }] }, top: { co: '보험사', nm: '1위 상품' } },
    MK_TALK: { CATS: { hospital: { label: '병원비·비급여' } } },
    PF: { loaded: true, mine: opt.goal ? { goal_prem: 150, act_prem: 42 } : null }, pexSum: () => ({ live: { won: 900000 } }),
    hmWayNow: () => 0, hmWayCall: () => '0 / 2', hmWayMeet: () => '약속 0', hmWayTidy: () => '0 · 0', hmWayRec: () => '☎0 🤝0', hmWayCare: () => '마디 0',
    arApptPast: () => [], hmReferRows: () => [], mstDueList: () => ({ monLeft: 0 }),
    mcalItems: () => ({}), mcalDay: () => [], hmRtNear: () => [],
    hmRtAppts: () => (opt.appts || []),
    AR: { db: opt.db || [] },
    MSG_V2: opt.msg ? { open: o => { (g.__msgLog = g.__msgLog || []).push(o); } } : undefined,
    MST_TOUCH: [{ ic: '🧾', t: '청구는 사진 한 장으로', why: '받을 돈', say: '영수증 사진만' }, { ic: '💳', t: '보험료 잘 빠지는지', why: '미납', say: '이번 달도' }],
    hmRtPerson: () => {}, hmRtOpen: () => {},
    osClient: () => ({ from: () => ({ select: () => ({ in: () => ({ then: (ok) => ok({ data: opt.geo || [] }) }) }) }) }),
    navItemOf: id => { let f = null; g.TABS.forEach(gr => (gr.items || []).forEach(x => { if (x.id === id) f = x; })); return f; },
    arStageN: () => ({ c: { 미접촉: 3, TA: 1 }, tot: 4 }), hmNightSub: () => '오늘 닿은 분 0명',
    TABS: [{ group: '고객', items: [{ id: 'clients', icon: '📇', title: '고객 365일' }] },
           { group: '성장', items: [{ id: 'fp_talk', icon: '🗣️', title: '재무설계 실전화법서' }, { id: 'bohum', icon: '📕', title: '보험 마스터 아카데미' }, { id: 'rej_gym', icon: '🥊', title: '거절 근육 훈련' }] },
           { group: '상담 도구', items: [{ id: 'insight', icon: '🧭', title: '상품전략기' }, { id: 'mikki_talk', icon: '🎣', title: '미끼상품&접촉전략' }] }],
    osTabAllowed: () => true,
    hmMsCk: () => (opt.promo ? { d10: true } : {}), actStreak: () => ({ n: 3 }), hmMsDid: () => {},
    hwhoCan: () => !!opt.lead, hwhoId: () => '', hwhoIsAll: () => false, arMyId: () => 'me', HWHO_ALL: '*', hwhoName: () => '홍철호',
    hwhoList: () => [{ id: 'me', nm: '홍판서', n: 2 }, { id: 'p2', nm: '홍철호', n: 5 }, { id: 'p3', nm: '홍기동', n: 0 }],
    osEsc: s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
  };
  g.window = g;
  let src = SRC;
  if (opt.allowed === false) src = src.replace('var ALLOWED = true;', 'var ALLOWED = false;');
  vm.createContext(g);
  if (!g.APEX_STAGE) g.APEX_STAGE = { pos: STG_REAL.pos, posOf: STG_REAL.posOf, posSt: STG_REAL.posSt };   /* 판 X858 — 칸 뜻만(표 · 글은 점검마다 따로) */
  vm.runInContext(src, g);
  return { g, pane, store, els };
}
const dyn = B => ({ querySelector: () => B.pane });

/* ★ 판 X505 — 사장님 말씀 「새화면을 먼저 기준으로 하고, 구화면을 누르면 전 버전으로」 —
     고른 적 없는 기기는 <b>새 화면</b>, 「↩ 예전 화면」 을 고른 기기('old')와 자동 점검 브라우저(webdriver)는 예전 화면. */
console.log('\n[1] 기본은 새 화면 · 예전 화면은 고른 기기만');
let B = box({}, '');
is(B.g.HOME_V2.on() === true && B.g.HOME_V2.apply(dyn(B)) === true && !!B.els.hv2, '고른 적 없는 기기는 새 화면이 선다');
B = box({ apex_home_v2: 'old' }, '');
is(B.g.HOME_V2.on() === false, '「↩ 예전 화면」 을 고른 기기(old)는 예전 화면');
is(B.g.HOME_V2.apply(dyn(B)) === false && !B.pane.classList.has('hm-v2') && !B.els.hv2, '예전 화면이면 apply 가 아무것도 안 한다(옛 홈 그대로)');
B.g.HOME_V2.paint();
is(!B.els.hv2, '예전 화면이면 hmPaint 가 불러도 새 화면이 안 생긴다');
is(/새 화면/.test(B.g.HOME_V2.chip()) && B.g.HOME_V2.chip().indexOf('onclick="homeV2Use(true)"') >= 0 && typeof B.g.homeV2Use === 'function', '예전 화면 인사 줄 단추는 「✨ 새 화면」(다시 돌아가는 길)');
B.g.HOME_V2.set(true);
is(B.store.apex_home_v2 === '1' && B.g.HOME_V2.on() === true, '「✨ 새 화면」 을 누르면 다시 새 화면(1)');
B.g.HOME_V2.set(false);
is(B.store.apex_home_v2 === 'old' && B.g.HOME_V2.on() === false, '「↩ 예전 화면」 을 누르면 이 기기에 old 가 남는다');
B = box({}, '', { robot: true });
is(B.g.HOME_V2.on() === false && B.g.HOME_V2.apply(dyn(B)) === false, '자동 점검 브라우저(webdriver)는 예전 화면 — 옛 홈 점검이 계속 옛 홈을 잰다');
B = box({ apex_home_v2: '1' }, '', { robot: true });
is(B.g.HOME_V2.on() === true, '자동 점검이라도 일부러 켜면(1) 새 화면');
B = box({ apex_home_v2: '1' }, '');
is(B.g.HOME_V2.apply(dyn(B)) === true && B.pane.classList.has('hm-v2') && !!B.els.hv2, '켠 기기에서는 판에 hm-v2 와 새 화면(#hv2)이 선다');
is(/예전 화면/.test(B.g.HOME_V2.chip()), '켜져 있을 때 인사 줄 단추는 「↩ 예전 화면」');

console.log('\n[2] 모두에게 끄기');
B = box({ apex_home_v2: '1' }, '', { allowed: false });
is(B.g.HOME_V2.on() === false && B.g.HOME_V2.chip() === '' && B.g.HOME_V2.apply(dyn(B)) === false, 'ALLOWED=false 면 켜 둔 기기도 예전 화면이고 단추도 안 선다');
is(/var ALLOWED = true;/.test(SRC), '끄는 한 줄(var ALLOWED = true;)이 한 곳에 있다');

console.log('\n[3] 옛 홈은 네 자리만');
const ixc = 걷기(IX);
is((IX.match(/<script src="home-v2\.js"><\/script>/g) || []).length === 1 && IX.indexOf('<script src="home-v2.js">') > IX.indexOf('<script src="hm-tamsg.js">'), 'index.html 이 home-v2.js 를 한 번, hm-tamsg.js 뒤에 싣는다');
is((ixc.match(/HOME_V2\.apply\(/g) || []).length === 1 && /try\{ if\(window\.HOME_V2\)HOME_V2\.apply\(dyn\); \}catch/.test(ixc), '홈을 그린 바로 뒤 한 곳 · try 안');
const hp = (IX.match(/function hmPaint\(\)\{[\s\S]*?\n\}/) || [''])[0];
/* 🗜 판 X597 — 다시 그리라고 부르는 자리가 <b>둘</b>이 되었습니다. 늘어난 하나는 같은 일을
   또 하는 것이 아니라 <b>다른 일</b>입니다 — 데이터가 늦게 오면 hmPaint, 사장님이
   「🗜 짧게」 를 누르면 hmShortApply(옛 홈은 옷으로 감추지만 #hv2 는 한 규칙에도 안 걸립니다).
   그 <b>두 곳 말고</b> 다른 데서 부르면 여전히 웁니다. */
const sa = (IX.match(/function hmShortApply\(\)\{[\s\S]*?\n\}/) || [''])[0];
is(/try\{ if\(window\.HOME_V2&&HOME_V2\.paint\)HOME_V2\.paint\(\); \}catch/.test(hp)
  && /try\{ if\(window\.HOME_V2&&HOME_V2\.on&&HOME_V2\.on\(\)\)HOME_V2\.paint\(\); \}catch/.test(sa)
  && (ixc.match(/HOME_V2\.paint\(/g) || []).length === 2,
  'hmPaint · hmShortApply 두 곳 · 둘 다 try 안 (데이터가 늦게 와도 · 짧게 눌러도 새 화면이 따라옴)');
is((ixc.match(/HOME_V2\.chip\(/g) || []).length === 1 && /try\{ v2=\(window\.HOME_V2&&HOME_V2\.chip\)\?HOME_V2\.chip\(\):''; \}catch/.test(ixc), '인사 줄 단추 한 곳 · try 안');
is((ixc.match(/HOME_V2/g) || []).length <= 19 &&   /* 판 X1004 — +2 = 👁 보기 단추 두 자리(hmViewOn · hmViewBtnHtml) · 판 X1039 — +1 · 판 X1088 — +1 = 따라가는 중이면 오늘 띠를 안 세우는 한 곳(cusQBarHtml → HOME_V2.hfwOn) = 📋 할 일 띠 한 자리(cusTodoGo · var H=window.HOME_V2) */
  /function cusTodoGo\(k,id\)\{ try\{ var H=window\.HOME_V2;/.test(IX) &&
  /function hmViewOn\(\)\{[\s\S]*?var H=window\.HOME_V2;/.test(IX) && /onclick="HOME_V2\.view\(\)"/.test(IX) && (ixc.match(/HOME_V2\.prefPut\(/g) || []).length === 1 && /cmLSSet\('apex_cli_real_'\+cmWho\(\),o\);\n  try\{ if\(window\.HOME_V2&&typeof HOME_V2\.prefPut==='function'\)HOME_V2\.prefPut\('real',o\); \}catch\(e\)\{\}/.test(IX.split('\r\n').join('\n').replace(/\n  \/\*[^\n]*\*\//g, '')),
  'index.html 안 HOME_V2 는 그 네 자리 + 실명 적는 한 곳(cmRealSet → prefPut · 판 X584) + 짧게 보기 한 곳(hmShortApply · 판 X597) + 👁 보기 두 곳(판 X1004) + 📋 할 일 띠 한 곳(판 X1039) — ' + (ixc.match(/HOME_V2/g) || []).length + '번');

console.log('\n[4] 칸 차례 = 시안 rHome');
const H = (sc.match(/function html\(\) \{[\s\S]*?\n  \}/) || [''])[0];
/* 판 X819 — 사장님 말씀 (2026-12-11) 「뺄후보 3개 빼고」 → 👣 다섯 걸음 · 📇 내 고객 한눈에(영업 한 바퀴) · ☰ 다른 메뉴는 오늘에서 안 부름 */
/* 판 X825 — ✏️ 오늘 꾸미기: 칸 차례는 LAY_DEF(안 고친 분 기본) 한 곳 · 그리는 함수는 layCard 가 예전 그대로 부름 */
const ord = ['topHtml', 'whoHtml', 'helloHtml', 'part(yrvHtml)', 'layStm(part(function () { return stmHtml(L); })', 'layCol(LY.L', 'layCol(LY.R', 'eveHtml'];   /* 판 X1007 — 인사 밑 🤖 어제 돌아보기 · 판 X1063 그 밑 📋 단계별(600클럽 카드 바로 위) */
const pos = ord.map(n => H.indexOf(n.indexOf('(') > 0 ? n : n + '('));
const LCARD = (sc.match(/function layCard\(k, L, sh\) \{[\s\S]*?\n  \}/) || [''])[0];
const LORD = ['misHtml', 'railHtml', 'monHtml', 'weekHtml', 'rtChips', 'inscHtml'].map(n => LCARD.indexOf(n + '('));
is(pos.every(p => p > 0) && pos.every((p, i) => !i || p > pos[i - 1]) && LORD.every(p => p > 0)
   && /var LAY_DEF = \{ L: \['mis'\], R: \['plan'\], off: \['mon', 'insc', 'steps', 'road', 'menu'\] \};/.test(sc)
   && /var LAY_OLD = \{ week: 'plan', route: 'plan', jv: '' \};/.test(sc)
   /* 🔎 판 X1090 — <b>TL_ON 일 때 plan 칸이 어떤 글자인가</b> 를 보던 조건을 뺐습니다.
      이 자가 지키려던 것은 「<b>같은 일정이 두 곳에 서지 않는가</b>」 인데, 못 박아 둔 것은 그때의 <b>코드 꼴</b>
      (`return TL_ON ? '' : …`) 이었습니다. 판 X1090 이 「오늘 일정」 은 그대로 한 곳에 두고 🗺 지역별 추천 고객만
      되살리자 — 뜻은 지키는데 — 꼴이 달라져 울었습니다 (CLAUDE.md 8번 「자는 무엇을 지키는가를 재야 한다」).
      그 뜻은 이제 <b>화면에서</b> 잽니다 — check-gone ③a~③h (일정이 두 곳에 서면 ③h 가 웁니다). */,
   '인사 → 🤖 어제 돌아보기(🛰 챙기는 중이 그 안 · 판 X1007) → 📋 단계별(🎯 목표 칩 · 판 X1063) → 🎯 미션 카드(영업활동 · 지금 이분) → 📅 오늘 일정 · 동선(이번 주 + 오늘 어디로? 한 칸) → 상품전략 → 돌아보기 · 예전에 고친 차례(week · route · jv)는 그대로 읽힘');
is(!/stepsHtml\(|roadHtml\(|menuHtml\(/.test(H) && /function stepsHtml\(/.test(sc) && /function roadHtml\(/.test(sc) && /function menuHtml\(/.test(sc),
  '판 X819 — 뺀 셋(다섯 걸음 · 내 고객 한눈에 · 다른 메뉴)은 오늘에서 안 부름 · 함수는 그대로(다른 화면 · 점검이 읽음)');

console.log('\n[5] 칸 속을 채우는 라이브 함수가 있다');
const ALL = IX + '\n' + JS;
['hmLeft', 'hmSteps', 'hmWhy', 'hmFullNm', 'hmNmHidden', 'hmNmToggle', 'hwhoFor', 'hwhoBarHtml', 'hmTelOf', 'hmSrcOf', 'hmOrdOf', 'hmStepOf',
 'hmQfin', 'hmSkip', 'hmOpen', 'hmDoorGo', 'hmRtOpen', 'hmRtNear', 'hmRtPerson', 'arApptPast', 'hmReferRows', 'mstDueList', 'mcalItems', 'mcalDay',
 'arStageN', 'hmNightSub', 'hmNightHtml', 'pexSum', 'pfLoad', 'pfSave', 'pfYm', 'pfYmLabel', 'pfIsLead', 'grState', 'grSteps', 'grIsOn', 'arGoCat', 'hmWayNow', 'hmWayCall', 'hmWayMeet', 'hmWayTidy', 'hmWayRec', 'hmWayCare', 'copyText', 'cregOpen', 'mcalMyPut', 'mcalCusPut', 'mcalCusList', 'mcalName', 'mcalOutName', 'icsBuild', 'mcalToday']
  .forEach(f => { if (sc.indexOf(f) >= 0) is(new RegExp('function ' + f + '\\(|g\\.' + f + ' = function').test(ALL), f + ' — 앱에 있다'); });
is(/var TABS=\[/.test(IX) && /var PF=/.test(IX), 'TABS(메뉴 표) · PF(목표) 가 앱에 있다');
is(/openTa\s*:|openTa:/.test(JS) && /prods\s*[,:}]/.test(JS) && /pick\s*[,:}]/.test(JS), 'HM_TAMSG.openTa · HM_DOOR.pick/prods 가 있다');

console.log('\n[6] 서버 · 저장');
/* 판 X505 — 서버는 <b>읽기 둘</b>만: 오늘 약속인 분의 좌표(dbs · 지역 동선이 적어 둔 칸)와 지역 동선이 쓰는 길찾기(route-km).
   쓰기(insert·update·upsert·delete·rpc)는 하나도 없습니다. 목표는 기존 pfLoad. */
const 부름 = (scP.match(/\.from\('[^']+'\)\.[a-z]+\([^)]*\)/g) || []);
is(부름.length === 1 && 부름[0] === ".from('dbs').select('id,lat,lng,next_appt_lat,next_appt_lng,next_appt_place')", '서버 표는 좌표 읽기 하나뿐 — ' + 부름.join(' | '));
is(scP.split(PEX_RPC).length === 2 && !/\.(insert|update|upsert|delete|rpc)\(/.test(scW) && !/supabase\./.test(sc), '서버에 쓰는 것은 「DB · 업적관리」 의 그 문(pipeline_save) 한 곳뿐 (판 X526 · 사장님이 고르신 「같은 서버 문 한 줄」)');
/* 판 X898 — 📣 600클럽 알림톡 칸이 상태를 <b>한 번</b> 묻는 자리(alimtalk · 보내지 않음 · ALIM.asked 로 한 번만 — check-alim 이 잽니다) */
is((sc.match(/fetch\('([^']+)'/g) || []).sort().join() === "fetch('/.netlify/functions/alimtalk',fetch('/.netlify/functions/route-km'", '부르는 주소는 지역 동선의 길찾기(route-km) · 알림톡 상태(alimtalk) 둘뿐');
const 담기 = (scP.match(/setItem\(([^,]+),/g) || []).map(x => x.replace(/setItem\(|,/g, ''));
is(담기.length === 15 && 담기.indexOf('hfwKey()') >= 0 /* 🙋 판 X1088 — 따라가기: 켰나 · 미룬 것(그날 · 이 기기) */ && 담기.indexOf('C6_START_LS') >= 0 /* 판 X1092 — 300클럽 위촉일(apex_c6_start_v1 · 본인 기기끼리) */ && 담기.indexOf('YRV_LS') >= 0 && 담기.indexOf('TUNE_LS') >= 0 /* 판 X1007 — 어제 돌아보기 「봤어요」(그날) · 다듬을 한 가지(이 기기) */ && 담기.indexOf('C6_ED_KEY') >= 0 /* 판 X979 — 600클럽 맨 위 교육 일정(내 설정 apex_c6edu_v1 · 내 계정 다른 기기에도) */ && 담기.indexOf('C6KK_LS') >= 0 /* 판 X893 — 600클럽 「오늘 보낼 카톡」 보냄 표시(오늘 하루 · 이 기기에만 · 글은 안 담음) */ && 담기.indexOf('LAY_LS') >= 0 && 담기.indexOf('MSG_LS') >= 0 /* 판 X825 — 오늘 꾸미기 · 고친 문구(내 설정 · prefPut 과 같이) */ && 담기.indexOf('c6Key(ds)') >= 0 && 담기.indexOf('FOLD_KEY') >= 0 && 담기.indexOf('KEY') >= 0 && 담기.indexOf('BIG_KEY') >= 0 && 담기.indexOf("'apexRouteKmV1'") >= 0 && 담기.indexOf('aiKey()') >= 0 && 담기.indexOf('newKey()') >= 0, '이 기기에 담는 것은 600클럽 오늘 권유 · [했어요] · 교육 일정(판 X979) · 오늘 보낸 카톡 표시(판 X893) · ＋ −(판 X768 · 이 기기에만) · 켜짐 표시 · 큰 글씨(보기 취향 · 판 X597) · 길찾기 거리(지역 동선과 같은 칸) · 자비스에 더한 메뉴(판 X549) · 신입 도움말 켜짐(판 X551 · 둘 다 즐겨찾기와 같은 자리) · 편 줄(판 X658 · 접기 문) · 300클럽 위촉일(판 X1092)뿐 — ' + 담기.join(', '));

console.log('\n[7] 옛 홈은 숨기기만 · 터지면 예전 화면');
is(/hm-v2:not\(\.hm-v2-old\)>\*:not\(#hv2\)\{display:none!important\}/.test(sc), '옛 칸은 CSS 로 숨기기만(지우지 않음)');
is(/예전 오늘 칸/.test(sc) && /old: function/.test(sc), '「예전 오늘 칸 아래에 펼치기」 가 있다');
is(/function fallback\(\)[\s\S]{0,200}classList\.remove\('hm-v2', 'hm-v2-old'\)/.test(sc) && /catch \(e\) \{ fallback\(e\)/.test(sc), '그리다 터지면 새 화면을 떼고 예전 화면으로');
B = box({ apex_home_v2: '1' }, '', { job: false });
is(B.g.HOME_V2.apply(dyn(B)) === false, '「지금 할 것」 카드가 없는 판에서는 새 화면을 안 쓴다');
B = box({}, '?go=home&home=v2');
is(B.g.HOME_V2.apply(dyn(B)) === true && B.store.apex_home_v2 === '1', '?home=v2 로 켠다');
B = box({ apex_home_v2: '1' }, '?home=old');
is(B.g.HOME_V2.apply(dyn(B)) === false && B.store.apex_home_v2 === 'old', '?home=old 로 끈다(이 기기에 old)');

console.log('\n[8] 옷은 .hv2 아래로만');
const C = (sc.match(/var C = \[([\s\S]*?)\n    \];/) || ['', ''])[1];
const sels = (C.match(/'([^'{]+)\{/g) || []).map(s => s.slice(1, -1));
/* @media 줄은 속의 고르개를 따로 꺼내 봅니다 — 넓은 화면에서 아래 세 칸을 흐름에 붙이는 한 줄 */
const 미디어 = (C.match(/'@media[^{]*\{[^']*'/g) || []).map(x => x.replace(/^'@media[^{]*\{/, '').replace(/\}'$/, ''));
const 속 = [].concat.apply([], 미디어.map(m => (m.match(/([^{}]+)\{/g) || []).map(x => x.slice(0, -1))));
/* 🔎 판 X597 — <b>큰 글씨</b> 겹(<code>body.hv2-big …</code>)만 벗겨 보고, 그 뒤는 예전과
   똑같이 깐깐하게 봅니다. 벗기는 데 <b>뒤에 빈칸이 있어야</b> 해서, 겹만 쓴
   <code>body.hv2-big{…}</code>(본체를 물들이는 것)은 그대로 걸립니다. */
const 벗김 = s => String(s).replace(/^\s*body\.hv2-big\s+/, '');
const 바깥 = sels.filter(s => !/^@media/.test(s)).concat(속)
  .filter(s => s.split(',').some(x => !/^\s*(\.hv2|#hv2|\.tab-pane\.hm-toss\.hm-v2)/.test(벗김(x.trim()))));
is(속.length >= 2, '넓은 화면 줄(@media) 속 고르개도 셌다 — ' + 속.length + '개');
is(sels.length > 50 && !바깥.length, '옷 ' + sels.length + '줄이 모두 .hv2 · #hv2Sheet · #hv2Dim · 새 화면 판 아래 — 밖 ' + 바깥.length + (바깥.length ? ' ← ' + 바깥.slice(0, 3).join(' | ') : ''));

console.log('\n[9] 가짜 데이터로 그려 본다');
B = box({ apex_home_v2: '1' }, '', { goal: true });
B.g.HOME_V2.apply(dyn(B));
let h = B.els.hv2.innerHTML;
is(/홍판서님, 오늘 <b>2분<\/b> 남았어요/.test(h), '인사 — 남은 분 수(hmLeft)');
is(/class="stm-goal"[^>]*title="이대로면 18만 모자라요">🎯 \d+월 42 \/ 150만 ›/.test(h) && !/class="mon"/.test(h), '목표 — 단계별 머리 칩 한 곳: 실적 42 · 목표 150 · 예상 90만원 → 18만 모자라요 (만원 단위 · 판 X1063 목표 카드는 숨긴 칸)');
{ /* 판 X1012 — 카드엔 「🙋 … 도와드릴 것 ›」 한 줄(qhelp) · 누르면 한 판(helpSheet)에 예전 상자 글 그대로 · 📜 TA 스크립트 바로 는 도구 줄 맨 앞 */
  const hk = (h.match(/HOME_V2\.help\('([^']+)'\)/) || [])[1] || '';
  if (hk) B.g.HOME_V2.help(hk); const hs = (B.els.hv2Sheet || {}).innerHTML || '';
  is(/class="qhelp"[^>]*>🙋 [\s\S]{0,200}?<span>도와드릴 것 ›<\/span>/.test(h) && /🙋 이분 상황 · 도와드릴 것/.test(hs) && /실손보험 점검/.test(hs) && /📜 TA 스크립트 바로/.test(hs) &&
     /class="tpre" onclick="HOME_V2\.ta\([^)]*\)"><i>📜<\/i><span>TA 스크립트 바로<\/span>/.test(h) && /약속 잡음/.test(h),
    '첫 전화(미접촉) 카드 — 상황은 한 줄(누르면 도와드릴 것 한 판) · TA 스크립트 바로(도구 줄 맨 앞) · 통화 결과 넷 (판 X1012)'); }
is(/💬 안부 카톡/.test(h) && /고객님, 안녕하세요 \(m1·kakao\)/.test(h) && /복사하고 보냈어요/.test(h), '연락할 분 카드 — TA 카톡 글(HM_TAMSG.text) · 복사하고 보냈어요');
{ /* 판 X1007 — 카드에선 「🧭 권할 것 ›」 칩 하나 · 상품전략(걱정 → 그 상황 / 모르면 1위)은 누르면 뜨는 한 판에 */
  const ks = (h.match(/HOME_V2\.recPick\('([^']+)'\)/g) || []).map(x => x.replace(/^HOME_V2\.recPick\('|'\)$/g, ''));
  let rs = ''; ks.forEach(k => { B.g.HOME_V2.recPick(k); rs += (B.els.hv2Sheet || {}).innerHTML || ''; });
  is(ks.length >= 2 && /🧭 권할 것 ›/.test(h) && !/class="qins"/.test(h) && /병원비·비급여 — 상품전략기/.test(rs) && /이번 달 1위 — 상품전략기/.test(rs) && /1위 상품/.test(rs), '상품전략 — 걱정을 알면 그 상황, 모르면 이번 달 1위 (카드엔 칩 하나 · 판 X1007)');
}
is(h.indexOf('class="road2"') < 0 && h.indexOf('class="steps5"') < 0, '판 X819 — 📇 내 고객 한눈에(영업 한 바퀴) · 👣 다섯 걸음은 오늘에서 걷음');
is(h.indexOf('<script') < 0, '글에 script 가 안 섞인다');
B = box({ apex_home_v2: '1' }, '', { hide: true });
B.g.HOME_V2.apply(dyn(B));
h = B.els.hv2.innerHTML;
is(/홍○○님/.test(h) && h.indexOf('홍길동님') < 0 && /👁 이름 보기/.test(h), '🙈 이름 가리기면 카드 이름이 「홍○○」');
B = box({ apex_home_v2: '1' }, '', { rows: [] });
B.g.HOME_V2.apply(dyn(B));
is(/오늘 할 일 끝/.test(B.els.hv2.innerHTML) && /오늘 볼 분을 다 챙겼어요/.test(B.els.hv2.innerHTML), '빈 날 — 「오늘 할 일 끝」 · 빈 카드 대신 다 챙겼다는 말');
B = box({ apex_home_v2: '1' }, '', { goal: false });
B.g.HOME_V2.apply(dyn(B));
is(/class="stm-goal no"[^>]*>🎯 \d+월 목표 정하기 ›/.test(B.els.hv2.innerHTML) && !/\b0 \/ 0만/.test(B.els.hv2.innerHTML), '목표가 없으면 지어내지 않고 「🎯 N월 목표 정하기」 (판 X1063 단계별 머리 칩)');

console.log('\n[10] 시안과 다르던 곳 (알리기 · 아래 세 칸 · 팀원 한 줄)');
B = box({ apex_home_v2: '1' }, '', {});
B.g.HOME_V2.apply(dyn(B));
h = B.els.hv2.innerHTML;
is(h.indexOf('class="steps5"') < 0 && h.indexOf('>기록<') < 0, '판 X819 — 다섯 걸음(연락 · 만남 · 정리 · 관리 · 알리기) 칸은 걷음 — 📊 영업활동 · 600클럽과 겹침');
/* ✂ 판 X1004 — 떠 있는 세 칸은 거뒀습니다(아래 🧰 도구 · 🌱 배움 탭과 같은 곳 · 목각 오늘_메뉴정리 ②). 판(시트)은 그대로 HOME_V2.dock 으로 열립니다 */
is(!/class="dock"/.test(h) && typeof B.g.HOME_V2.dock === 'function', '판 X1004 — 떠 있는 세 칸(상품전략 · 화법 · 공부)은 오늘에 안 섬 · 그 갈래 판(HOME_V2.dock)은 그대로');
B.g.HOME_V2.dock('talk');
let sh = (B.els.hv2Sheet || {}).innerHTML || '';
is(/재무설계 실전화법서/.test(sh) && /미끼상품&amp;접촉전략|미끼상품&접촉전략/.test(sh) && /거절 근육 훈련/.test(sh) && sh.indexOf('보험 마스터') < 0, '💬 화법 판 — 재무설계 실전화법서 · 미끼상품&접촉전략 · 거절 근육 훈련 (사장님 말씀)');
B.g.HOME_V2.dock('study');
sh = (B.els.hv2Sheet || {}).innerHTML || '';
is(/보험 마스터 아카데미/.test(sh), '📚 공부 판 — 보험 마스터 아카데미 (사장님 말씀)');

console.log('\n[11] 오늘 동선 거리');
B = box({ apex_home_v2: '1' }, '', { appts: [{ id: 'a1', hm: '10:00' }, { id: 'a2', hm: '14:00' }, { id: 'a3', hm: '16:00' }],
  geo: [{ id: 'a1', lat: 34.95, lng: 127.49 }, { id: 'a2', next_appt_lat: 34.95, next_appt_lng: 127.58, lat: 1, lng: 1 }, { id: 'a3' }] });
B.g.HOME_V2.apply(dyn(B));
h = B.els.hv2.innerHTML;
const 직선 = (function () { const R = 6371, r = Math.PI / 180, a = { lat: 34.95, lng: 127.49 }, b = { lat: 34.95, lng: 127.58 };
  const dLo = (b.lng - a.lng) * r, x = Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLo / 2) * Math.sin(dLo / 2); return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x)); })();
is(h.indexOf('동선 ' + (직선 * 1.35).toFixed(1) + 'km(어림)') >= 0, '약속 장소 좌표가 있으면 그것, 없으면 주소 좌표 — 직선 × 1.35 를 「(어림)」 으로 (' + (직선 * 1.35).toFixed(1) + 'km)');
is(/약속 3곳/.test(h) && /주소 모르는 곳 1/.test(h), '좌표 없는 곳은 지어내지 않고 「주소 모르는 곳 1」');
B = box({ apex_home_v2: '1', apexRouteKmV1: JSON.stringify({ '34.9500,127.4900,34.9500,127.5800': { km: 11.2, min: 19 } }) }, '',
  { appts: [{ id: 'a1' }, { id: 'a2' }], geo: [{ id: 'a1', lat: 34.95, lng: 127.49 }, { id: 'a2', lat: 34.95, lng: 127.58 }] });
B.g.HOME_V2.apply(dyn(B));
is(/동선 11\.2km ·/.test(B.els.hv2.innerHTML), '지역 동선이 카카오 길찾기로 재 둔 거리가 있으면 그 값(어림 딱지 없음)');
B = box({ apex_home_v2: '1' }, '', { appts: [] });
B.g.HOME_V2.apply(dyn(B));
is(/동네가 적힌 고객이 아직 없어요/.test(B.els.hv2.innerHTML) && !/km/.test(B.els.hv2.innerHTML), '약속도 동네 적힌 고객도 없으면 지어내지 않고 「지역 동선에서 동네 고르기」 안내');

console.log('\n[12] 약속이 없는 날의 추천 동선 (판 X509)');
const DB = [
  { id: 'r1', who: 'me', name: '홍길동', region: '순천시', dong: '연향동', stage: 'TA', days: 3 },
  { id: 'r2', who: 'me', name: '홍길순', region: '순천시', dong: '조례동', stage: 'AP', days: 1 },
  { id: 'r3', who: 'me', name: '홍갑돌', region: '순천 시', dong: '왕지동', stage: '미접촉', days: 9 },
  { id: 'r4', who: 'me', name: '변학도', region: '여수시', dong: '학동', stage: 'PC', days: 2 },
  { id: 'r5', who: 'me', name: '이몽룡', region: '순천시', dong: '', stage: '거절', days: 1 },
  { id: 'r6', who: 'p2', name: '성춘향', region: '순천시', dong: '', stage: 'AP', days: 1 }
];
B = box({ apex_home_v2: '1' }, '', { appts: [], db: DB, geo: [{ id: 'r2', lat: 34.95, lng: 127.49 }, { id: 'r1', lat: 34.96, lng: 127.52 }, { id: 'r3', lat: null, lng: null }] });
B.g.hwhoFor = () => 'me';
B.g.HOME_V2.apply(dyn(B));
h = B.els.hv2.innerHTML;
is(/추천 동선 순천시/.test(h), '만날 분이 가장 많은 동네(「순천시」·「순천 시」 를 한 동네로)를 고른다');
is(/추천 1<\/span><span class="x">홍길순님 · AP · 순천시 조례동/.test(h), '첫 분은 단계가 가장 앞선 분(만남 AP)');
is(h.indexOf('이몽룡') < 0 && h.indexOf('성춘향') < 0 && h.indexOf('변학도') < 0, '거절한 분 · 남의 배정 · 다른 동네는 안 넣는다');
is(/들를 분 3명/.test(h) && /주소 모르는 곳 1/.test(h) && /km\(어림\)/.test(h), '좌표 있는 두 분으로 거리(어림) · 좌표 없는 분은 「주소 모르는 곳」');
is(/오늘은 약속이 없어요 — 이 동네를 묶어 보세요/.test(h), '빈 날 줄은 「이 동네를 묶어 보세요」 로');
B = box({ apex_home_v2: '1' }, '', { appts: [{ id: 'a1' }, { id: 'a2' }], db: DB, geo: [{ id: 'a1', lat: 34.95, lng: 127.49 }, { id: 'a2', lat: 34.95, lng: 127.58 }] });
B.g.hwhoFor = () => 'me';
B.g.HOME_V2.apply(dyn(B));
is(!/추천 동선/.test(B.els.hv2.innerHTML) && /약속 2곳/.test(B.els.hv2.innerHTML), '약속이 있는 날은 추천 대신 약속 동선');
/* 판 X510 — 단계 앞쪽 분들이 좌표가 없어도, 좌표 있는 분부터 골라 거리가 선다 */
const DB2 = [1, 2, 3, 4, 5, 6, 7, 8].map(i => ({ id: 'q' + i, who: 'me', name: ['홍길동', '홍길순', '홍갑돌', '홍말순', '홍철호', '홍기동', '홍정돌', '임꺽정'][i - 1], region: '광양', stage: i <= 6 ? 'AP' : '미접촉', days: 10 - i }));
B = box({ apex_home_v2: '1' }, '', { appts: [], db: DB2, geo: DB2.map((r, i) => i < 6 ? { id: r.id } : { id: r.id, lat: 34.9 + i / 100, lng: 127.6 }) });
B.g.hwhoFor = () => 'me';
B.g.HOME_V2.apply(dyn(B));
h = B.els.hv2.innerHTML;
is(h.indexOf('추천 1</span><span class="x">홍정돌님') >= 0 && h.indexOf('km(어림)') >= 0 && h.indexOf('주소 모르는 곳 3') >= 0,'단계 앞쪽 여섯이 좌표가 없어도 좌표 있는 둘을 먼저 골라 거리가 선다 · 나머지 셋은 「주소 모르는 곳」(다섯 분 · 판 X658)');
is(sc.indexOf('.qc:last-child:not(:only-child){scroll-snap-align:end}') >= 0,'마지막 카드는 끝에 맞춰 멈춘다 — 넘기면 끝까지 간다(튕겨 돌아오지 않음)');
B = box({ apex_home_v2: '1', apexRouteKmV1: JSON.stringify({ '34.9500,127.4900,34.9500,127.5800': { km: 11.2, min: 19 } }) }, '',
  { appts: [{ id: 'a1' }, { id: 'a0' }, { id: 'a2' }], geo: [{ id: 'a1', lat: 34.95, lng: 127.49 }, { id: 'a0', lat: 34.95, lng: 127.49 }, { id: 'a2', lat: 34.95, lng: 127.58 }] });
B.g.HOME_V2.apply(dyn(B));
is(/동선 11.2km ·/.test(B.els.hv2.innerHTML), '같은 주소(50m 안) 구간은 0km 로 치고 길찾기에 안 묻는다 — 그 한 구간 때문에 「(어림)」 으로 남지 않는다');
B = box({ apex_home_v2: '1' }, '', { promo: true });
B.g.HOME_V2.apply(dyn(B));
is(B.els.hv2.innerHTML.indexOf('class="steps5"') < 0, '판 X819 — 알리기 칸(다섯 걸음 안)은 걷음 — SNS 는 🎯 미션 「SNS 올리기」 한 곳');
B = box({ apex_home_v2: '1' }, '', { lead: true });
B.g.HOME_V2.apply(dyn(B));
h = B.els.hv2.innerHTML;
is((h.match(/class="ring"/g) || []).length === 4 && /who-strip/.test(h) && /hwhoSet\('p2'\)/.test(h) && /hwhoSet\('\*'\)/.test(h), '팀장 — 팀원 동그라미 한 줄(나 · 팀원 둘 · 팀 전체), 누르면 hwhoSet');
is(!/class="whotop"/.test(h) && !/who-tl/.test(h), '팀원 둘뿐 · 팀 모름이면 칩 · 찾기 안 세움(판 X778 — 적을 땐 그대로)');
/* 🏷 판 X778 — 「맨 위에 이름별로가 아니라, 팀별로 분류하고 볼수 있도록 보여줘 검색기능도 넣어주고」 */
{
  const TM = { me: 't1', p2: 't1', p3: 't1', q1: 't2', q2: 't2', q3: 't2', r1: '' };
  const NM = { me: '홍판서', p2: '홍철호', p3: '홍기동', q1: '임꺽정', q2: '이몽룡', q3: '성춘향', r1: '변학도' };
  const W = box({ apex_home_v2: '1' }, '', { lead: true });
  Object.assign(W.g, { hwhoList: () => Object.keys(NM).map(id => ({ id, nm: NM[id], n: 1 })), arTeamOf: id => TM[id] || '', arTeamName: t => ({ t1: '1팀', t2: '2팀' })[t] || '', GB: { loaded: true }, hwhoAllTeams: () => true });
  W.g.HOME_V2.apply(dyn(W));
  let w = W.els.hv2.innerHTML;
  const vis = x => (x.match(/<button type="button" class="[^"]*" data-k="[^"]*" data-nm="([^"]*)" onclick/g) || []).map(m => /data-nm="([^"]*)"/.exec(m)[1]);
  const tops = (w.match(/HOME_V2\.whoT\('([^']*)'\)">([^<]*)<small>(\d+)/g) || []).map(m => m.replace(/HOME_V2\.whoT\('[^']*'\)">/, '').replace('<small>', ' '));
  is(tops.join(',') === '⭐ 1팀 2,2팀 3,팀 모름 1,전체 6', '팀 칩 — 우리 팀(⭐)이 처음 · 다른 팀 · 팀 모름은 끝 · 전체 ← ' + tops.join(','));
  is(/<input type="search" class="whoq" placeholder="🔍 이름 찾기"/.test(w), '🔍 이름 찾기 칸(팀원 넷 이상)');
  is(vis(w).join(',') === '홍철호,홍기동' && /class="[^"]*"\s*onclick="hwhoSet\(''\)"/.test(w) && /hwhoSet\('\*'\)/.test(w),
    '처음엔 우리 팀만 — 「나」 는 맨 앞 그대로 · 🏢 팀 전체도 그대로 ← ' + vis(w).join(','));
  W.g.HOME_V2.whoT('t2'); w = W.els.hv2.innerHTML;
  is(vis(w).join(',') === '임꺽정,이몽룡,성춘향' && /class="on" data-t="t2" onclick="HOME_V2\.whoT\('t2'\)"/.test(w), '2팀을 누르면 2팀만 ← ' + vis(w).join(','));
  W.g.HOME_V2.whoT('*'); w = W.els.hv2.innerHTML;
  const tl = (w.match(/<span class="who-tl" data-k="[^"]*">([^<]*)</g) || []).map(m => m.replace(/.*>/, '').replace('<', ''));
  is(vis(w).length === 6 && tl.join(',') === '1팀,2팀,팀 모름', '전체 — 여섯 분 · 팀 이름 표가 사이사이 ← ' + tl.join(','));
  W.g.HOME_V2.whoT('t1'); W.g.HOME_V2.whoQ('몽'); w = W.els.hv2.innerHTML;
  is(vis(w).join(',') === '이몽룡' && /value="몽"/.test(w), '찾기 — 팀을 넘어 이름으로(1팀을 골랐어도 2팀 이몽룡) ← ' + vis(w).join(','));
  W.g.HOME_V2.whoQ('없는이름'); w = W.els.hv2.innerHTML;
  is(vis(w).length === 0 && /<span class="who-0">찾는 분이 없어요/.test(w), '없으면 「찾는 분이 없어요」');
  W.g.HOME_V2.whoT('t1'); w = W.els.hv2.innerHTML;
  is(vis(w).join(',') === '홍철호,홍기동' && /value=""/.test(w), '칩을 누르면 찾는 글은 비움');
  /* 팀을 못 읽었으면 지어내지 않음 — 「↻ 팀 읽기」 */
  Object.assign(W.g, { arTeamOf: () => '', GB: { loaded: false } }); W.g.HOME_V2.paint(); w = W.els.hv2.innerHTML;
  is(/onclick="hwhoReload\(\)">↻ 팀 읽기/.test(w) && !/HOME_V2\.whoT\(/.test(w) && vis(w).length === 6, '팀을 못 읽었으면 칩 대신 「↻ 팀 읽기」(누를 때만 서버) · 사람은 다 보임');
  const WB = SRC.slice(SRC.indexOf('  var WHO = {'), SRC.indexOf('  function helloHtml('));
  is(!/\.from\(|\.rpc\(|fetch\(|setItem\(|gbLoad\(/.test(WB), '팀 묶음 · 찾기는 서버 · 저장 없음(gbLoad 도 직접 안 부름 — 누를 때 hwhoReload)');
}

console.log('\n[13] 시안과 나란히 보고 고친 것 (판 X511)');
{
  const FN = ['홍길동', '홍길순', '홍갑돌', '홍말순', '홍판서', '홍철호', '홍기동', '홍정돌', '임꺽정', '이몽룡', '성춘향', '변학도'];
  const many = Array.from({ length: 40 }, (_, i) => ({ k: 'db', tk: '미접촉', t: FN[i % FN.length], s: '아직 한 번도 안 걸었습니다', src: '보장분석', key: 'db:m' + i + ':미접촉' }));
  B = box({ apex_home_v2: '1' }, '', { rows: many });
  B.g.HOME_V2.apply(dyn(B));
  h = B.els.hv2.innerHTML;
  const dm = (h.match(/id="hv2Dots">([\s\S]*?)<\/div>/) || ['', ''])[1];
  is((h.match(/class="qc[ "]/g) || []).length === 40 && (dm.match(/<i /g) || []).length === 8,
    '카드 40장이어도 점은 시안처럼 8개 — 카드 수만큼 점을 세우면(팀원 화면 147장) 1,600px 넘는 줄이 섰음');
  is(/function dotOf\(i, n\) \{ return n <= DOT_MAX \? i : Math\.round\(i \* \(DOT_MAX - 1\) \/ \(n - 1\)\); \}/.test(SRC) && /var DOT_MAX = 8;/.test(SRC),
    '점은 고르게 나눠 맡는다 — 첫 장 = 첫 점, 끝 장 = 끝 점');
  B = box({ apex_home_v2: '1' }, '', {});
  B.g.HOME_V2.apply(dyn(B));
  h = B.els.hv2.innerHTML;
  is(!/시험\)|시안 9차 디자인|class="src"/.test(h) && !/class="dock"/.test(h), '맨 아래 「새 오늘 화면 (시험) · 시안 9차 디자인」 설명 줄이 없다(시안에 없음) · 떠 있는 세 칸도 없다(판 X1004)');
  B = box({ apex_home_v2: '1' }, '', { rows: many.slice(0, 3) });
  B.g.HOME_V2.apply(dyn(B));
  is(((B.els.hv2.innerHTML.match(/id="hv2Dots">([\s\S]*?)<\/div>/) || ['', ''])[1].match(/<i /g) || []).length === 3, '카드가 여덟 장 아래면 점도 그 수만큼');
}

console.log('\n[14] 오늘 동선 카드 · 카톡처럼 보내기 (판 X512 · 「오늘 어디가는지랑 지역동선 다 어디갔는데」 · 「안부 카톡이나 문자도 디자인」)');
{
  let X = box({ apex_home_v2: '1' }, '', { appts: [], db: [] });
  X.g.HOME_V2.apply(dyn(X));
  let hh = X.els.hv2.innerHTML;
  is(/class="rtc"/.test(hh) && /🗺️ 지역 동선/.test(hh) && hh.indexOf('class="rtc"') > hh.indexOf('id="hv2Week"'), '약속도 동네도 없어도 「📍 · 🗺️ 지역 동선」 카드가 늘 선다(이번 주 다음)');
  const DB3 = [1, 2, 3].map(i => ({ id: 'q' + i, who: 'me', name: ['홍길동', '홍길순', '홍갑돌'][i - 1], region: '광양', stage: 'AP', days: 3 }));
  X = box({ apex_home_v2: '1' }, '', { appts: [], db: DB3, geo: DB3.map((r, i) => ({ id: r.id, lat: 34.9 + i / 100, lng: 127.6 })) });
  X.g.hwhoFor = () => 'me';
  X.g.HOME_V2.apply(dyn(X)); hh = X.els.hv2.innerHTML;
  is(/오늘은 약속이 없어요 · 추천 동선 광양/.test(hh) && /들를 분 3명/.test(hh), '약속이 없으면 카드에 추천 동선(동네 · 들를 분)');
  X.g.HOME_V2.route(); let sh2 = (X.els.hv2Sheet || {}).innerHTML || '';
  is(/📍 추천 동선/.test(sh2) && /<svg[^>]*class="mapsvg"/.test(sh2) && /<path d="M/.test(sh2) && /<div class="tile no">1<\/div>/.test(sh2) && /홍길동님/.test(sh2) && /hmRtOpen\(\)/.test(sh2), '누르면 시트 — 실제 좌표를 줄인 그림 · 들를 분 · 지역 동선(카카오맵) 단추');
  X = box({ apex_home_v2: '1' }, '', { appts: [{ id: 'a1', nm: '홍길순', hm: '10:30', rg: '순천', st: 'AP' }, { id: 'a2', nm: '홍갑돌', hm: '14:00', rg: '순천', st: 'PC' }],
    geo: [{ id: 'a1', next_appt_lat: 34.95, next_appt_lng: 127.49, next_appt_place: '연향동 카페' }, { id: 'a2', lat: 34.96, lng: 127.52 }] });
  X.g.HOME_V2.apply(dyn(X)); hh = X.els.hv2.innerHTML;
  is(/오늘 동선 [0-9.]+km(\(어림\))? · 약속 2곳/.test(hh) && (hh.match(/동선 [0-9.]+km/g) || []).length === 1, '약속이 있으면 「오늘 동선 Nkm · 약속 N곳」 — 이번 주 칸에 같은 줄이 또 서지 않는다(한 곳)');
  X.g.HOME_V2.route(); sh2 = (X.els.hv2Sheet || {}).innerHTML || '';
  is(/10:30 · 홍길순님/.test(sh2) && /연향동 카페 · AP/.test(sh2) && /14:00 · 홍갑돌님/.test(sh2) && /장소 미정 · PC/.test(sh2), '시트 「약속」 — 시간 · 이름 · 장소(dbs.next_appt_place) · 단계, 장소 모르면 「장소 미정」(지어내지 않음)');
  X = box({ apex_home_v2: '1' }, '', { msg: true });
  X.g.HOME_V2.apply(dyn(X)); hh = X.els.hv2.innerHTML;
  is(/HOME_V2\.say\('touch:c1:'\)">💬 보고 보내기/.test(hh) && /📋 복사 · 보냈어요/.test(hh) && !/class="chtg"/.test(hh), '보내기 화면이 있으면 「💬 보고 보내기」 · 빠른 「📋 복사 · 보냈어요」 한 줄 — 카톡 · 문자 고르기는 그 화면 안(판 X1007)');
  let qf = '';
  X.g.hmQfin = k => { qf = k; };
  X.g.HOME_V2.say('touch:c1:');
  const op = (X.g.__msgLog || [])[0] || { items: [] };
  is(op.who === '홍길동' && op.items.length === 1 && op.items[0].lb === '💳 보험료 잘 빠지는지' && op.items[0].note === '미납' &&
     op.items[0].text('sms') === '고객님, 안녕하세요 (m1·sms)', '보내기 화면 — 카드와 같은 글(HM_TAMSG.list · text) · 안부 제목은 MST_TOUCH 그대로 · 문자 고르면 문자 글');
  op.onSent && op.onSent(op.items[0], 'kakao');
  is(qf === 'touch:c1:', '「보냈어요」 = 이분 끝(hmQfin) — 저장 코드를 새로 안 짬');
}

console.log('\n[15] 약속 없어도 추천 · 일정 넣기(갤럭시 · 아이폰) — 판 X512 · 「약속 없어도 추천 띄우고 캘린더 입력이 편해야 하는데 갤럭시든 아이폰 이든」');
{
  const DBN = [{ id: 'n1', who: 'me', name: '홍말순', stage: 'PC', days: 2 }, { id: 'n2', who: 'me', name: '홍판서', stage: '미접촉', days: 40 }];
  let X = box({ apex_home_v2: '1' }, '', { appts: [], db: DBN });
  X.g.hwhoFor = () => 'me';
  X.g.HOME_V2.apply(dyn(X)); let hh = X.els.hv2.innerHTML;
  is(/오늘은 약속이 없어요 · 만날 분 추천 2명/.test(hh) && /추천 1<\/span><span class="x">홍말순님 · PC/.test(hh), '동네가 적힌 분이 없어도 만날 분 추천(카드 · 이번 주 칸) — 동네는 지어내지 않음');
  X.g.HOME_V2.route(); let s3 = (X.els.hv2Sheet || {}).innerHTML || '';
  is(/오늘 만날 분 추천/.test(s3) && /동네 모름/.test(s3) && !/mapsvg/.test(s3), '시트 — 그림 없이 만날 분만(만남 → 제안 → 청약 → 연락 차례)');
  /* 일정 넣기 */
  const did = [];
  X = box({ apex_home_v2: '1' }, '', {});
  Object.assign(X.g, { MCAL: { sel: '' }, mcalToday: () => '2026-11-21', CM_HOW: ['전화', '만남'],
    mcalMyPut: () => did.push(['me', X.g.MCAL.sel, X.els.mcalMyT.value, X.els.mcalMyH.value]),
    mcalCusPut: () => did.push(['cus', X.g.MCAL.sel, X.els.mcalCusId.value]),
    mcalCusList: () => [{ id: 'c1', name_masked: '홍*동' }], mcalName: () => '홍길동', mcalOutName: () => '홍*동',
    icsBuild: (n, evs) => 'ICS:' + JSON.stringify(evs) });
  X.g.HOME_V2.apply(dyn(X));
  is(/HOME_V2\.sched\(\)">＋ 일정/.test(X.els.hv2.innerHTML), '「＋ 일정」 은 달력 화면으로 넘기지 않고 일정 넣기 시트');
  X.g.HOME_V2.sched(); s3 = (X.els.hv2Sheet || {}).innerHTML || '';
  is(/📅 일정 넣기/.test(s3) && /schedSet\('ds','2026-11-22'\)">내일/.test(s3) && /schedSet\('hm','14:00'\)">14:00/.test(s3) && /type="date"/.test(s3) && /type="time"/.test(s3) && /📌 내 일정/.test(s3) && /👤 고객 일정/.test(s3),
    '날짜 · 시각은 단추 한 번(오늘 · 내일 · 모레 / 10 · 14 · 19시) + 폰 기본 고르개(date · time) · 내 일정 / 고객 일정');
  X.g.HOME_V2.schedSet('ds', '2026-11-22'); X.g.HOME_V2.schedSet('hm', '14:00');
  X.els.mcalMyT = { value: '지점 회의' }; X.els.mcalMyH = { value: '' };
  X.g.HOME_V2.schedPut(); s3 = (X.els.hv2Sheet || {}).innerHTML || '';
  is(did[0] && did[0][0] === 'me' && did[0][1] === '2026-11-22' && did[0][2] === '지점 회의' && did[0][3] === '14:00', '넣기 = 있던 mcalMyPut(내 캘린더와 같은 칸) · 고른 날은 MCAL.sel 한 곳 · 시각 그대로');
  is(/✓ 넣었어요/.test(s3) && /HOME_V2\.schedIcs\(\)">📲 폰 달력에 넣기/.test(s3) && /calendar\.google\.com\/calendar\/render\?action=TEMPLATE&amp;text=%EC%A7%80%EC%A0%90%20%ED%9A%8C%EC%9D%98&amp;dates=20261122T140000\/20261122T143000/.test(s3),
    '넣은 뒤 「📲 폰 달력에 넣기」(아이폰 · 갤럭시) · 「Google 캘린더로」(그 일정 · 그 시각)');
  X.g.HOME_V2.sched(); X.g.HOME_V2.schedSet('tab', 'cus');
  X.els.mcalCusId = { value: 'c1' }; X.els.mcalCusHow = { value: '만남' }; X.els.mcalCusNote = { value: '보장분석 설명' };
  X.g.HOME_V2.schedPut(); s3 = (X.els.hv2Sheet || {}).innerHTML || '';
  is(did[1] && did[1][0] === 'cus' && did[1][2] === 'c1' && /홍길동님 · 만남 — 보장분석 설명/.test(s3) && /text=%ED%99%8D\*%EB%8F%99/.test(s3),
    '고객 일정 = 있던 mcalCusPut(고객 365일과 같은 자리) · 폰 달력 · 구글로 나가는 이름은 가림(mcalOutName)');
  is(!/\.from\('dbs'\)\.(insert|update|upsert)|mcalMyAdd\(|cmNextSave\(|cmTouchAdd\(/.test(sc), '일정 저장 코드를 새로 안 짬 — 있던 넣기 두 가지를 부르기만');
}

console.log('\n[16] 🎯 목표 시트 · 🔁 영업 한 바퀴 단계 시트 (판 X513)');
{
  const db = [
    { id: 'd1', who: 'me', name: '홍길동', stage: '미접촉', region: '순천', dong: '연향동', days: 3 },
    { id: 'd2', who: 'me', name: '홍길순', stage: '부재', region: '', dong: '', days: 9 },
    { id: 'd3', who: 'p2', name: '홍갑돌', stage: '미접촉', days: 20 },
    { id: 'd4', who: 'me', name: '홍말순', stage: 'AP', appt: '2026-11-25T14:00', days: 1 },
    { id: 'd5', who: 'me', name: '임꺽정', stage: '', days: 9999 }
  ];
  let X = box({ apex_home_v2: '1' }, '', { goal: true, db });
  const gone = [], saved = [];
  Object.assign(X.g, { go: id => gone.push(id), arGoCat: c => gone.push('cat:' + c), hmRtPerson: id => gone.push('p:' + id),
    pfYm: () => '2026-11', pfYmLabel: () => '2026년 11월', pfIsLead: () => true,
    APEX_STAGE: { aimText: k => '<b>' + k + '</b> 목표', tools: k => (k === '미접촉' ? [{ id: 'ta_script', e: '📞', t: 'TA 스크립트' }, { id: 'nope', e: '•', t: '없는 칸' }] : []) },
    osTabAllowed: id => id !== 'nope',
    pfSave: (p, quiet) => { saved.push([JSON.stringify(p), quiet]); X.g.PF.loaded = false; return { then: f => f() }; } });
  X.g.PF.mine.goal_case = 10;
  X.g.HOME_V2.apply(dyn(X));
  const hh = X.els.hv2.innerHTML;
  is(/class="stm-goal[^"]*" onclick="HOME_V2\.goal\(\)"/.test(hh) && hh.indexOf('class="road2"') < 0,
    '목표 칩(판 X1063 단계별 머리) → 시트 (판 X819 — 영업 한 바퀴 여섯 칸은 오늘에서 걷음 · 단계 시트 HOME_V2.stage 는 그대로)');
  X.g.HOME_V2.goal(); let s = (X.els.hv2Sheet || {}).innerHTML || '';
  is(/🎯 2026년 11월 내 목표/.test(s) && /id="hv2GoalP"[^>]*value="150"/.test(s) && /id="hv2GoalC"[^>]*value="10"/.test(s) && /HOME_V2\.goalQ\(200\)/.test(s) && /HOME_V2\.goalPut\(\)">저장/.test(s) && /arGoCat\('dbperf'\)/.test(s) && /HOME_V2\.goalOld\(\)/.test(s),
    '목표 시트 — 지금 목표 금액 · 건수가 칸에 · 빠른 단추 · 저장 · 리더는 「팀원 목표는 DB · 업적관리」 · 예전 「업적 자세히」');
  X.els.hv2GoalP = { value: '200' }; X.els.hv2GoalC = { value: '8' }; X.els.hv2GoalPer = { innerHTML: '' };
  X.g.HOME_V2.goalPer();
  is(/고객 한 분당 목표 <b>25만원<\/b>/.test(X.els.hv2GoalPer.innerHTML), '금액 ÷ 건수 = 고객 한 분당 목표가 저절로');
  X.g.HOME_V2.goalPut();
  is(saved.length === 1 && saved[0][0] === '{"goal_prem":200,"goal_case":8}' && saved[0][1] === true, '저장 = 있던 pfSave(금액 · 건수 같이) 한 번 — monthly_perf 그 칸');
  X.els.hv2GoalP = { value: '' }; X.g.HOME_V2.goalPut();
  is(saved.length === 1, '금액이 비면 저장 안 함');
  X.g.PF.loaded = false; X.g.HOME_V2.goal(); s = X.els.hv2Sheet.innerHTML;
  is(/목표를 읽는 중이에요/.test(s) && !/hv2GoalP/.test(s), '목표를 아직 못 읽었으면 0 을 칸에 깔지 않고 「읽는 중」');
  X.g.PF.loaded = true;
  X.g.HOME_V2.stage(0); s = X.els.hv2Sheet.innerHTML;
  is(/첫 전화/.test(s) && /미접촉 목표 · 모두 3명/.test(s) && /HOME_V2\.crm\('d2',''\)/.test(s) && /HOME_V2\.crm\('d1',''\)/.test(s) && /HOME_V2\.crm\('d5',''\)/.test(s) && !/d3/.test(s) && s.indexOf("'d2'") < s.indexOf("'d1'") && s.indexOf("'d1'") < s.indexOf("'d5'"),
    '단계 시트 — 칸 숫자와 같은 분들(지금 보는 분 것만 · 오래 연락 못 한 분 먼저 · 기록 없는 분은 끝)');
  is(/9일 전 연락/.test(s) && /순천 연향동/.test(s) && /연락 기록 없음/.test(s) && /TA 스크립트/.test(s) && !/없는 칸/.test(s) && /go\('crm'\)">📋 DB 통합 CRM 에서 전부 보기/.test(s),
    '줄마다 단계 · 동네 · 마지막 연락 · 「이 단계에서 쓰는 것」(APEX_STAGE.tools · 열 수 있는 것만) · 예전 길은 맨 아래 단추');
  X.g.HOME_V2.stage(2); s = X.els.hv2Sheet.innerHTML;
  is(/약속 11-25 14:00/.test(s) && /모두 1명/.test(s), '약속이 잡힌 분은 약속 날짜로');
  is(!/\.(insert|update|upsert|delete|rpc)\(/.test(scW) && (sc.match(/pfSave\(/g) || []).length === 1, '목표 저장은 있던 pfSave 한 곳 · 서버에 직접 쓰는 것 없음');
}

console.log('\n[17] 💬 화법 · 🧭 상품전략 · 📚 공부 시트 (판 X514 · 시안 openTalk · openProd · openStudy)');
{
  let X = box({ apex_home_v2: '1' }, '', {});
  const cp = [];
  const MAP = { TA: { aim: '<b>만날 날짜</b>를 잡는다', way: '날짜 두 개', q: ['어디서 뵙나'] }, AP: { aim: '다음 자리', way: '재촉 안 함', q: ['가입이 되는 분인가'] },
    PC: { aim: '걸리는 것', way: '어느 쪽', q: [], note: '보험료·보장은 <b>심사 결과에 따릅니다</b>' }, CS: { aim: '서류', way: '설명 안 함', q: [] }, 계약완료: { aim: '증권', way: '직접', q: [] } };
  Object.assign(X.g, {
    copyText: t => cp.push(t),
    APEX_STAGE: { of: k => MAP[k] || null, aimText: k => (MAP[k] ? MAP[k].aim.replace(/<[^>]*>/g, '') : ''), wayText: k => (MAP[k] ? MAP[k].way : ''),
      script: k => (k === 'TA' ? { t: '일반 DB', say: '고객님, 안녕하세요.\n잠깐 통화 괜찮으실까요.', tip: '' } : k === '부재' ? { t: '안 받으신 분', say: '며칠 전에 연락드렸다가', tip: '<b>안 받은 시간에</b> 또 걸지 않습니다' } : null),
      objList: () => Array.from({ length: 8 }, (_, i) => ({ title: '거절 ' + i, one: '한마디 ' + i, tone: '말투 ' + i })),
      pdel: [{ n: 1, t: '증권을 <b>같이 펴 본다</b>', say: '고객님, 증권 나왔습니다.', no: '다른 상품 이야기 안 함' }] },
    TA_MSG: { MSG: [{ k: 'eve', t: '전날 확인' }, { k: 'thanks', t: '만난 직후 감사' }, { k: 'miss', t: '부재' }], textFor: (k, f, ch) => (k === 'go' ? '' : '[' + k + '] 안녕하세요 ' + f.c + '님 · ' + f.me + ' · ' + ch) },
    HM_TAMSG: Object.assign(X.g.HM_TAMSG, { area: () => '순천' }),
    TAB_META: {},
    /* 판 X888 — 오늘의 공부 = 🌱 성장 과정의 grNow() 하나 (정착 4주 다음 과제 → 변액 과정 다음 걸음) */
    grNow: () => ({ i: 0, e: '🎓', t: '정착 4주 교과서', n: '13번 · 고객 니즈 질문', d: '홍길동 · 과제 12 / 44 · 보완교육·재평가', open: "grOpen('go','sinip')" })
  });
  X.g.TABS.push({ group: '상담', items: [{ id: 'ta_script', icon: '📜', title: 'TA 스크립트' }, { id: 'sinip', icon: '🎓', title: '정착 4주 교과서' }, { id: 'academy', icon: '📈', title: '90일 아카데미' }] });
  X.g.HOME_V2.apply(dyn(X));
  const sh = () => (X.els.hv2Sheet || {}).innerHTML || '';
  X.g.HOME_V2.dock('talk'); let t = sh();
  is(/💬 화법/.test(t) && /HOME_V2\.talk\('rej'\)/.test(t) && /class="on" onclick="HOME_V2\.talk\('ta'\)">📞 첫 전화/.test(t) && /첫 마디 — 일반 DB/.test(t) && /고객님, 안녕하세요\.\n잠깐 통화/.test(t) && /만날 날짜를 잡는다/.test(t) && /HOME_V2\.talkCp\(0\)">📋 복사/.test(t),
    '화법 시트 — 단계 칩(첫 전화 · 부재 · 거절 · 만남 · 제안 · 청약 · 관리) · 첫 전화 = TA 대본 첫 마디(APEX_STAGE.script) · 할 일 · 복사');
  is(/재무설계 실전화법서/.test(t) && /전체 대본 · 화법서/.test(t), '맨 아래 전체 대본 · 화법서(실전화법서 포함 — 예전 메뉴 목록)');
  X.g.HOME_V2.talkCp(0);
  is(cp[0] === '고객님, 안녕하세요.\n잠깐 통화 괜찮으실까요.', '복사 = 그 문장 그대로(있던 copyText)');
  X.g.HOME_V2.talk('rej'); t = sh();
  is(/이 말이 나오면 <small>8가지/.test(t) && /「거절 5」/.test(t) && !/「거절 6」/.test(t) && /HOME_V2\.talkMore\(\)">나머지 2가지/.test(t), '거절 = TA 스크립트 거절(objList) 여섯 개 + 「나머지 더 보기」');
  X.g.HOME_V2.talkMore(); t = sh();
  is(/「거절 7」/.test(t), '더 보기 → 전부');
  X.g.HOME_V2.talk('ap'); t = sh();
  is(/다음 자리/.test(t) && /가입이 되는 분인가/.test(t) && /카톡 — 전날 확인/.test(t) && /\[eve\] 안녕하세요 고객님 · 홍판서 · kakao/.test(t) && /카톡 — 만난 직후 감사/.test(t) && !/카톡 — go/.test(t),
    '만남 = 할 일 · 가릴 것 · 카톡(전날 확인 · 만난 직후 감사 — TA_MSG 원본, 빈 글은 안 세움)');
  X.g.HOME_V2.talk('pc'); t = sh();
  is(/심사 결과에 따릅니다/.test(t), '제안 — 「심사 결과에 따릅니다」 줄을 빼지 않음');
  X.g.HOME_V2.talk('cm'); t = sh();
  is(/증권 전할 때 — 말하는 차례/.test(t) && /1\. 증권을 같이 펴 본다/.test(t) && /고객님, 증권 나왔습니다/.test(t), '관리 = 증권 전달 차례(APEX_STAGE.pdel)');
  X.g.HOME_V2.talk('miss'); t = sh();
  is(/며칠 전에 연락드렸다가/.test(t) && /안 받은 시간에 또 걸지 않습니다/.test(t) && /카톡 — 부재/.test(t), '부재 = SAY 부재 + 팁 + 부재 카톡');

  X.g.HOME_V2.dock('prod'); t = sh();
  is(/🧭 11월 상품전략/.test(t) && /class="pcard"/.test(t) && /병원비·비급여/.test(t) && /오늘 볼 분 1명/.test(t) && /이번 달 1위 · 보험사 · 병원비 상품/.test(t) && /HOME_V2\.crm\('[^']*','db:d1:미접촉'\)/.test(t) && /hmDoorGo\('hospital',''\)/.test(t) && /hmDoorGo\('',''\)">상품전략기 전체 열기/.test(t),
    '상품전략 시트 — 상황별 1위(HM_DOOR_TOP) · 오늘 볼 분(오늘 화면과 같은 자 doorOf) · 이분 한 장 · 그 구실로 문 열기 · 상품전략기');

  X.g.HOME_V2.dock('study'); t = sh();
  is(/📚 공부/.test(t) && /오늘의 공부 · 🎓 정착 4주 교과서/.test(t) && /13번 · 고객 니즈 질문/.test(t) && /과제 12 \/ 44/.test(t) && /HOME_V2\.close\(\);grOpen\(&#39;go&#39;,&#39;sinip&#39;\)">시작하기/.test(t),
    '공부 시트 — 오늘의 공부 = apex-grow.js grNow() (정착 4주 다음 과제) · 그 문으로 시작');
  is(/go\('sinip'\)/.test(t) && !/go\('edu'\)/.test(t) && /정착 4주 교과서 → 변액 과정/.test(t) && /1번째 길 · 정착 4주 교과서/.test(t) && /과정 <small>/.test(t) && /보험 마스터 아카데미/.test(t) && !/정착 4주 교과서/.test(t.slice(t.indexOf('과정 <small>'))),
    '내 길 = 🎓 정착 4주 교과서 대표 칸(몇 번째 길 · 판 X939) · 과정 = 공부 화면들(교과서는 위에 한 번만)');
  X.g.grNow = () => null;
  X.g.HOME_V2.dock('study'); t = sh();
  is(!/오늘의 공부/.test(t) && /과정 <small>/.test(t), '성장 과정이 답을 못 하면 「오늘의 공부」 를 지어내지 않음');
  X.g.HOME_V2.dockAll('talk'); t = sh();
  is(/곳<\/div>/.test(t) && /재무설계 실전화법서/.test(t), '「모든 화면」 = 예전 목록 그대로');
  is(!/\.(insert|update|upsert|delete|rpc)\(/.test(scW) && !/grTick\(|grSave\(|localStorage\.setItem\('apex_grow/.test(sc), '세 시트는 읽기만 — 성장 체크(grTick)도 안 건드림');
}

console.log('\n[18] 💰 예상 월납 · ✓ 계약됐어요 · 🛰 자비스 (판 X526 · 시안 openAmt · openClose · openJv)');
{
  const EP = fs.readFileSync(path.join(ROOT, 'edu-pipeline.html'), 'utf8');
  is(/sb\.rpc\('pipeline_save', \{ p_id: id, p: patch \}\)/.test(EP) && /const NUMF = \{ expect: 'expect_premium', contract: 'contract_premium'/.test(EP) &&
     /p\.contracted_at = \(r\.stage === '계약완료' \|\| r\.stage === '증권전달'\) \? new Date\(\)\.toISOString\(\)/.test(EP),
    '같은 문 · 같은 칸 — 「DB · 업적관리」 가 pipeline_save 로 expect_premium · contract_premium · 계약완료면 contracted_at 을 적는 그 규칙');
  const PS = SRC.slice(SRC.indexOf('  function pexSave('), SRC.indexOf('  function cusSync('));
  is(/g\.hdbCan\(r\)/.test(PS) && /typeof sb\.rpc !== 'function'/.test(PS) && /res && res\.error/.test(PS), '저장 한 곳(pexSave) — 내 고객만(hdbCan) · 서버 없으면 멈춤 · 못 했으면 그렇다고');
  is((sc.match(/\* 10000/g) || []).length === 1 && /function toWon\(man\) \{ return Math\.round\(man\) \* 10000; \}/.test(sc), '만원 → 원(칸은 원) 하는 자리는 toWon 한 곳 — 만 배 오류 자리');

  const rpc = [];
  const DB = [{ id: 'd1', name: '홍길동', stage: 'AP', who: 'me', expect: 150000 }, { id: 'd2', name: '홍말순', stage: 'CS', who: 'me', expect: 200000, appt: '2026-11-24T14:00:00' },
    { id: 'd3', name: '홍갑돌', stage: 'PC', who: 'me' }, { id: 'd4', name: '홍판서', stage: '계약완료', who: 'me' }, { id: 'd5', name: '임꺽정', stage: 'AP', who: 'p2' }];
  let X = box({ apex_home_v2: '1' }, '', { db: DB });
  const said = [];
  Object.assign(X.g, {
    mcalToday: () => '2026-11-23', toast: t => said.push(['toast', t]),
    hdbRow: id => DB.filter(r => r.id === id)[0] || null, hdbCan: r => r.who === 'me',
    osClient: () => ({ rpc: (n, a) => { rpc.push([n, a]); return { then: ok => ok({ error: null }) }; } }),
    hmPexPut: (id, w) => said.push(['pexput', id, w]), hdbLocal: (id, p) => said.push(['local', id, JSON.stringify(p)]), hmPexRow: () => said.push(['row']),
    CUS: { db: { id: 'd2', stage: 'CS', expect_premium: 200000 } }, cusV2Paint: () => said.push(['cus']),
    arApptPast: () => [{ id: 'd3', name: '홍갑돌', appt: '2026-11-20T10:00:00', stage: 'AP' }], hmReferRows: () => [{ id: 'd4', name: '홍판서' }], mstDueList: () => ({ monLeft: 2 }),
    mcalItems: () => ({ '2026-11-26': [{ k: 'next', id: 'c9', t: '홍기동' }, { k: 'touch', id: 'c8', t: '변학도' }], '2026-11-24': [{ k: 'next', id: 'c7', t: '홍정돌' }], '2026-11-30': [{ k: 'appt', t: '성춘향', s: '15:00 · 여수' }] }),
    mcalDay: (I, ds) => I[ds] || []
  });
  X.g.HOME_V2.apply(dyn(X));
  const sh = () => (X.els.hv2Sheet || {}).innerHTML || '';
  X.g.HOME_V2.amt('d1'); let t = sh();
  is(/홍길동님 목표 계약금액/.test(t) && /id="hv2Num"[^>]*value="15"/.test(t) && /HOME_V2\.numQ\(5\)">5<small>만원/.test(t) && /HOME_V2\.numQ\(30\)/.test(t) && /HOME_V2\.amtPut\('d1'\)">저장/.test(t),
    '목표 계약금액 시트(판 X591 · 예전 「예상 월납」) — 이름 · 지금 값(원 → 만원 15) · 5 · 10 · 20 · 30만원 단추 · 저장');
  X.els.hv2Num = { value: '20' }; X.g.HOME_V2.amtPut('d1');
  is(rpc.length === 1 && rpc[0][0] === 'pipeline_save' && rpc[0][1].p_id === 'd1' && JSON.stringify(rpc[0][1].p) === '{"expect_premium":"200000"}' && said.some(x => x[0] === 'pexput' && x[1] === 'd1' && x[2] === 200000),
    '저장 → pipeline_save(d1, {expect_premium: 「200000」원}) · 손에 든 줄 · 합계는 있던 hmPexPut');
  X.els.hv2Num = { value: '' }; X.g.HOME_V2.amtPut('d1');
  is(rpc.length === 1 && said.some(x => x[0] === 'toast' && /금액을 적어/.test(x[1])), '빈 금액이면 안 보냄');
  X.els.hv2Num = { value: '30' }; X.g.HOME_V2.amtPut('d5');
  is(rpc.length === 1 && said.some(x => x[0] === 'toast' && /내 고객이 아니면/.test(x[1])), '남의 고객이면 안 보냄(hdbCan)');
  X.g.HOME_V2.won('d2'); t = sh();
  is(/홍말순님 계약 축하해요 🎉/.test(t) && /value="20"/.test(t) && /HOME_V2\.numQ\(50\)/.test(t) && /체결일은 오늘로/.test(t), '계약 시트 — 예상 월납을 먼저 채워 둠 · 10 · 20 · 30 · 50만원');
  X.els.hv2Num = { value: '25' }; X.g.HOME_V2.wonPut('d2');
  const p2 = (rpc[1] || [])[1] || { p: {} };
  is(p2.p_id === 'd2' && p2.p.stage === '계약완료' && /^\d{4}-\d\d-\d\dT/.test(p2.p.contracted_at) && p2.p.policy_sent_at === '' && p2.p.contract_premium === '250000',
    '✓ 계약됐어요 → pipeline_save(계약완료 · 체결일 지금 · 증권 전달일 비움 · 계약 업적 250000원) — queueSave 규칙 그대로');
  is(said.some(x => x[0] === 'local' && x[1] === 'd2' && /"stage":"계약완료"/.test(x[2]) && /"contract":250000/.test(x[2])) && said.some(x => x[0] === 'row') && X.g.CUS.db.stage === '계약완료' && said.some(x => x[0] === 'cus'),
    '그 뒤 손에 든 줄(hdbLocal) · 다시 읽기(hmPexRow) · 열린 고객 화면(CUS.db · cusV2Paint)까지');
  const SC = SRC.slice(SRC.indexOf('  function cardHtml('), SRC.indexOf('  var ROAD_KEY'));
  is(/x\.k === 'db' && \/\^\(AP\|PC\|CS\)\$\/\.test\(String\(x\.tk \|\| ''\)\) && x\.id \? '<div class="qamt' \+ \(\/\^\(PC\|CS\)\$\/\.test\(String\(x\.tk \|\| ''\)\) \? ' two' : ''\) \+ '">' \+ amtChip\(x\.id\) \+ \(\/\^\(PC\|CS\)\$\/\.test\(String\(x\.tk \|\| ''\)\) \? '<button type="button" class="btn ok" onclick="HOME_V2\.won/.test(SC),
    '오늘 카드 — 만남 · 제안 · 청약 분은 이름 밑 제 줄 금액 칸(없으면 「💰 목표 계약금액 ?」 · 판 X591) · 청약 분(PC · 옛 뜻 CS · 판 X858)은 「✓ 계약됐어요」 — 판 X1012 부터 금액 옆 한 줄');
  X.g.HOME_V2.goal(); t = sh();
  is(/💰 목표 계약금액 안 적힌 1분 — 홍갑돌님부터 적기/.test(t) && /HOME_V2\.amt\('d3'\)/.test(t), '목표 시트 — 「목표 계약금액 안 적힌 n분 — 누구부터」(내 것 · 만남 · 제안 · 청약 중)');

  X.g.HOME_V2.jv(); t = sh();
  /* 🎯 판 X599 — 사장님 말씀 「챙기는 중이 오늘의 미션하고 비슷한데 <b>이걸 하나로</b>」.
     <b>약속(노쇼) · 약속 지남은 이제 「오늘의 미션」 이 안습니다</b> — 같은 분이 두 칸에 서던
     것을 한쪽으로 모았습니다. 여기 남는 것은 📄 증권 · 🙌 소개입니다.
     ★ <b>소리 없이 사라지면 안 됩니다</b> — 어디로 갔는지 적는지도 같이 봅니다 (1번). */
  is(/🛰 자비스가 챙기는 중/.test(t) && /<h2>오늘 <small>2곳 남음/.test(t) && /jvw on">증권<\/span> 홍판서님 계약완료<small>증권 전달이 남았어요/.test(t) &&
     /jvw on">소개<\/span> 홍판서님 소개 여쭐 차례/.test(t) && !/임꺽정/.test(t),
    '자비스 시트 「오늘」 — 계약완료인데 증권 전 · 소개 차례 (남의 고객 안 섬)');
  is(!/jvw on">노쇼<\/span>/.test(t) && !/jvw on">약속 지남<\/span>/.test(t) && /약속 · 지난 약속 2곳은 「오늘의 미션」 에서 챙겨요/.test(t),
    '약속 · 지난 약속은 <b>여기 안 서고</b>, 어디서 챙기는지 그 자리에 적는다 (판 X599 · 1번·5번)');
  /* ★ 2026-11-28 (판 X596) · <b>2개 → 3개</b>. ⚠ 이 수는 <b>버그를 못 박아 둔 수</b>였습니다 —
     jvData 가 달력을 모레(n=2)부터 읽어, 씨의 <b>내일(11/24) 할 일 홍정돌</b>이 빠져
     있었습니다. 사장님 말씀 「오늘 스케줄 밀린 것들 다 정리해 주는데 왜 그거 안 되고」 로
     오늘(0)부터 읽게 고쳤고, 그러니 내일 할 일도 제자리에 섭니다. 내일 <b>약속</b>은
     그대로 위 노쇼 묶음이 세고(두 번 안 셉니다 · 5번), 지난 것은 ⏳ 밀린 것으로 갈립니다
     ★ 같이 걷은 것 — 여기 있던 <code>!/홍정돌/</code>. 「내일 할 일은 <b>안 보여야</b>
       한다」 고 못 박고 있었고, 그것이 바로 안 되던 그 자리였습니다. 연락 주기 줄
       (변학도 · touch)은 그대로 빠지는 것이 맞아 그 조건은 남깁니다.
     (지난 것 ⏳ 밀린 것은 check-misdone 이 봅니다 — 두 자가 같은 것을 세지 않습니다). */
  is(/직접 적어 둔 일정 <small>3개/.test(t) && /jvw">11\/24<\/span>.*홍정돌 · 할 일/.test(t) &&
     /jvw">11\/26<\/span>.*홍기동 · 할 일/.test(t) && /jvw">11\/30<\/span>.*성춘향 · 약속 15:00/.test(t) && !/변학도/.test(t) && /osOpenClient\(&#39;c9&#39;\)|osOpenClient\('c9'\)/.test(t) && /go\('mycal'\)/.test(t),
    '「직접 적어 둔 일정」(판 X730 · 옛 이름 「미리 세워 둔 연락」) — 달력의 2주 안 할 일 · 약속(내일 것은 위 노쇼로 · 연락 주기 줄은 안 섞음) · 누르면 그분 / 달력 그날');
  is(/💌 이번 달 보낼 마디 2/.test(t) && /jvnote/.test(t), '마디 · 끊기기 쉬운 자리 설명');
  const jl = X.g.HOME_V2 && SRC.indexOf("'오늘 끊기기 쉬운 자리 ' + n + '곳'") > 0 && SRC.indexOf("S.push('직접 적어 둔 일정 ' + J.P.length + '개')") > 0 && SRC.indexOf("S.join(' · ')") > 0;   /* 판 X676 — 이어 붙이던 것을 S 한 줄로(같은 문구 · 같은 차례) */
  is(jl, '오늘 화면 자비스 한 줄 — 「오늘 끊기기 쉬운 자리 n곳 · 직접 적어 둔 일정 m개」(판 X730 · 이번 주 계획과 안 부딪치게)');

  console.log('\n[X997] 📄 증권 전달 D+ — 계약일부터 며칠째 · 오늘 할 일이 저절로 (사장님 말씀 「D+ 할 일 자동부터 진행해」)');
  /* 판 X997 — 단계 표(polSteps)는 apex-stage.js <b>한 곳</b>에만 둡니다. 여기는 진짜 표를 빌려 와 잽니다(5번).
     D+30 · D+90 은 이미 계약 마디(MST_FIXED 1개월 첫 확인 · 3개월 빠져나가는 날)가 맡아 <b>또 세우지 않습니다</b>. */
  {
    const PS = STG_REAL.polStep, ago = n => { const d = new Date(); d.setDate(d.getDate() - n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
    const w = n => { const r = PS(ago(n)); return r && r.dl + ':' + r.w + (r.late ? '!' : ''); };
    is(typeof PS === 'function' && w(0) === 'D+0:약속' && w(2) === 'D+2:약속' && w(3) === 'D+3:전달' && w(7) === 'D+7:전달' && w(8) === 'D+8:넘김!' && w(40) === 'D+40:넘김!',
      'APEX_STAGE.polStep — D+0~2 약속 · D+3~7 전달 · D+8 부터 넘김(빨강)');
    is(PS('') === null && PS('엉터리') === null && PS(ago(-3)) === null,
      '계약일이 없거나 · 못 읽거나 · 앞날이면 <b>모른다</b>(null) — D+0 으로 지어 적지 않는다 (1번)');
    const row = X.g.AR.db.filter(r => r.id === 'd4')[0], keep = row.cAt;
    X.g.APEX_STAGE.polStep = PS;
    row.cAt = ago(10); X.g.HOME_V2.jv(); let tp = sh();
    is(/<span class="jvw on late">D\+10<\/span> 홍판서님 계약완료<small>7일 넘김 — 오늘 전달 약속부터/.test(tp) && /hmRtPerson\('d4'\)">💬 카톡 보내기/.test(tp) && /hdbOpen\('d4','증권전달'\)">✓ 전달했어요/.test(tp) && /\.jvw\.late\{[^}]*color:#F04452/.test(SRC),
      'D+10 — 「D+10」 빨간 꼬리 · 오늘 할 일 · 💬 카톡 + ✓ 전달했어요');
    row.cAt = ago(1); X.g.HOME_V2.jv(); tp = sh();
    is(/<span class="jvw on">D\+1<\/span> 홍판서님 계약완료<small>3일 안에 전달 약속/.test(tp) && /hmRtPerson\('d4'\)/.test(tp), 'D+1 — 「3일 안에 전달 약속」 · 카톡부터');
    row.cAt = ago(5); X.g.HOME_V2.jv(); tp = sh();
    is(/<span class="jvw on">D\+5<\/span> 홍판서님 계약완료<small>7일 안에 얼굴 보고 전달/.test(tp) && !/hmRtPerson\('d4'\)/.test(tp), 'D+5 — 「7일 안에 얼굴 보고 전달」(이때는 카톡 말고 전달하기)');
    is(!/D\+30|D\+90/.test(STG_REAL.polSteps.map(x => x.t).join(' ')) && /1개월|빠져나가는 날/.test(IX), 'D+30 · D+90 은 계약 마디가 이미 맡는다 — 여기 또 세우지 않음 (5번)');
    row.cAt = keep; delete X.g.APEX_STAGE.polStep; X.g.HOME_V2.jv(); t = sh();
  }

  console.log('\n[31] ✅ 챙기는 중 — 갈래 · 완료 (판 X584 · 사장님 말씀 「30명 정리하는데 깔끔하게 · 완료 처리 · 매일 스케줄 관리」)');
  /* 판 X599 — 갈래 넷 중 둘(약속 확인 · 약속 지남)이 미션으로 갔습니다 */
  const pos = ['📄 증권 전달', '🙌 소개 요청', '직접 적어 둔 일정'].map(k => t.indexOf(k));
  is(pos.every((p, i) => p > 0 && (!i || p > pos[i - 1])) && /오늘 0 \/ 2 마침/.test(t), '갈래 둘(증권 → 소개) → 직접 적어 둔 일정 · 「오늘 0 / 2 마침」');
  is(t.indexOf('📌 약속 확인') < 0 && t.indexOf('⏰ 약속 지남') < 0, '미션이 안은 갈래 둘은 여기 묶음으로 안 선다');
  is(/HOME_V2\.close\(\);hdbOpen\('d4','증권전달'\)">✓ 전달했어요/.test(t) && /HOME_V2\.jvDo\('ref','d4'\)">🤝 소개 받았어요/.test(t),
    '끝내기는 있던 길 — 증권 = 전달일 묻는 창(hdbOpen 증권전달) · 소개 받음');
  /* 🎯 판 X599 — 옮겨 간 줄의 <b>단추가 미션 시트에서 그대로</b> 서는지 봅니다.
     옮기기만 하고 단추를 잃으면 「하나로」 가 아니라 <b>없앤 것</b>입니다 (6번). */
  X.g.HOME_V2.mis(2); const t2 = sh();
  is(/HOME_V2\.jvDo\('met','d3'\)">🤝 만났어요/.test(t2) && /HOME_V2\.jvDo\('again','d3'\)">📅 다시 약속/.test(t2) && /HOME_V2\.jvDo\('end','d3'\)">✖ 거절로 정리/.test(t2),
    '③ 기록 미션 — <b>약속 지남</b> 줄과 그 단추(만났어요 · 다시 약속 · 거절로 정리)가 그대로 선다');
  X.g.HOME_V2.mis(3); const t3 = sh();
  is(/HOME_V2\.jvDo\('done','노쇼:d2'\)">✓ 했어요/.test(t3) && /노쇼/.test(t3),
    '④ 내일 준비 미션 — <b>내일 약속 확인</b> 줄과 「✓ 했어요」 가 그대로 선다');
  X.g.HOME_V2.jv(); t = sh();
  const SK = {}, call = [];
  Object.assign(X.g, { hmDaySkips: k => (SK[k] || []).slice(), hmDaySkip: (k, id) => { (SK[k] = SK[k] || []).push(id); }, HM_REFER_KEY: 'rk',
    hmLateSkips: () => (SK.late || []).slice(), hmLateSkip: id => { (SK.late = SK.late || []).push(id); }, hmReferSkip: id => { (SK.rk = SK.rk || []).push(id); },
    hdbTo: (id, to) => call.push('to:' + id + ':' + to), hmLateEnd: id => call.push('end:' + id), hmReferGot: id => call.push('ref:' + id),
    hmLateAgain: id => call.push('again:' + id), setTimeout: () => 0 });
  X.g.HOME_V2.jvDo('done', '노쇼:d2'); t = sh();
  /* 🎯 판 X599 — 「✓ 했어요」 는 이제 <b>미션 시트</b>에서 누릅니다. 담는 칸은 그대로
     hmDaySkip 이고, 빠지는 곳도 그 미션 줄입니다. ⚠ 챙기는 중의 「n / m 마침」 은
     <b>여기 남은 갈래만</b> 세야 합니다 — 보이지도 않는 줄을 마침으로 세면 거짓입니다 (1번). */
  X.g.HOME_V2.mis(3); let t4 = sh();
  is(SK.apex_hv2_jv_done_v1.join() === '노쇼:d2' && !/홍말순님 내일/.test(t4),
    '✓ 했어요 → 있던 하루 넘김 칸(hmDaySkip) · <b>미션 ④ 줄에서 빠진다</b>');
  X.g.HOME_V2.jv(); t = sh();
  is(/오늘 0 \/ 2 마침/.test(t) && /<h2>오늘 <small>2곳 남음/.test(t) && !/jvdone/.test(t),
    '챙기는 중 수는 <b>여기 남은 갈래만</b> 센다 — 미션 쪽 완료가 안 섞인다 (1번)');
  X.g.HOME_V2.jvDo('lateskip', 'd3'); X.g.HOME_V2.jvDo('refskip', 'd4'); t = sh();
  is(SK.late.join() === 'd3' && SK.rk.join() === 'd4' && /오늘 1 \/ 2 마침/.test(t) && /✓ 오늘 마치거나 넘긴 1곳/.test(t),
    '약속 지남 · 소개 「오늘 넘김」 = 홈 🕗 · 💬 와 같은 칸(hmLateSkip · hmReferSkip) — 소개 하나만 여기 수에 든다');
  X.g.HOME_V2.jvDo('met', 'd3'); X.g.HOME_V2.jvDo('end', 'd3'); X.g.HOME_V2.jvDo('ref', 'd4'); X.g.HOME_V2.jvDo('againPut', 'd3');
  is(call.join() === 'end:d3,ref:d4,again:d3', '만났어요 = 만남 전 단계일 때만 hdbTo(AP) — 홍갑돌은 이미 PC(청약)라 끌어내리지 않음(판 X858) · 거절 = hmLateEnd · 소개 = hmReferGot · 다시 약속 저장 = hmLateAgain — 새 저장 없음');
  const JVS = sc.slice(sc.indexOf('  var JV_DONE ='), sc.indexOf('  function jvHtml() {')) + sc.slice(sc.indexOf('  var JVG = ['), sc.indexOf('  function isCall('));
  is(JVS.length > 1500 && !/setItem|\.rpc\(|\.from\(|fetch\(/.test(JVS), '이 덩어리는 서버 · 이 기기 담기를 직접 안 함(있던 함수만)');

  console.log('\n[32] 📍 💬 📅 👤 오늘 칸 그림 · 카톡 전체 보기 · 말풍선 · 일정 넣기 · 실명 (판 X584)');
  is(/var mp = D\.kind === 'appt' \? T\(function \(\) \{ return mapSvg\(D\.A, D\.near\); \}, ''\)/.test(sc) && /return '<div class="rtw">' \+ btn \+ '<div class="rtmap" role="button" onclick="HOME_V2\.route\(\)">' \+ mp/.test(sc) && /if \(!mp\) return btn;/.test(sc),
    '동선 — 시트의 그 그림(mapSvg)을 오늘 칸에 바로 · 좌표 모르면 예전 한 줄 · 누르면 시트');
  is(/\(longMsg\(t\) \? '<button type="button" class="more" onclick="HOME_V2\.msgAll\(this\)">전체 보기 ▾<\/button>'/.test(sc) && /\.qmsg\.open \.tx\{display:block;-webkit-line-clamp:unset/.test(sc) && /function longMsg\(t\) \{ t = String\(t \|\| ''\); return t\.split\('\\n'\)\.length > 2 \|\| t\.length > 46; \}/.test(sc) && /\.hv2 \.qmsg \.tx\{display:-webkit-box;-webkit-line-clamp:2;/.test(sc),
    '카톡 글 — 카드엔 두 줄(판 X1007 카드 줄이기) · 넘으면 「전체 보기 ▾」 · 누르면 다 펴짐(줄 높이도 다시)');
  /* 👁 판 X1137 — 「빈 자리는 누름 안 막음」(pointer-events 짝)은 <b>떠 있을 때만</b> 뜻이 있던 것입니다.
     흐름 안으로 옮겨 덮는 자리가 아예 없어졌으므로 그 짝은 걷었습니다. 남은 뜻 둘만 잽니다 —
     글만큼 넓어지나(최대 300px) · 내리면 보는 칸에 맞춰 말이 바뀌나. */
  is(/'\.hv2 \.jvb-b\{position:relative;flex:0 1 auto;min-width:0;max-width:300px;/.test(sc) &&
     /var JVB_SEC = \[\['mis', '\.hv2 \.mis'\], \['card', '#hv2Rail'\], \['route', '\.hv2 \.rtc'\], \['jv', '\.hv2 \.jv'\]\];/.test(sc) && /prefLoad\(\);\r?\n      jvbWatch\(\);/.test(sc),
    '말풍선 — 글만큼(최대 300px) · 내리면 보는 칸(미션 · 카드 · 동선 · 챙기는 중)에 맞춰 말이 바뀜');
  {
    const Y = box({ apex_home_v2: '1' }, '', {});
    const put = [];
    Object.assign(Y.g, { meV2Open: () => {}, mcalToday: () => '2026-11-26', mcalCusList: () => [{ id: 'c1', name_masked: '홍*동' }], mcalName: c => '홍길동', cregOpen: () => {},
      MCAL: {}, mcalMyPut: () => put.push(['my', Y.els.mcalMyT.value]), mcalCusPut: () => put.push(['cus', Y.els.mcalCusHow.value]) });
    Y.g.HOME_V2.apply(dyn(Y));
    Y.g.HOME_V2.sched({ cid: 'c1' }); let q = (Y.els.hv2Sheet || {}).innerHTML || '';
    const W6 = ['업무 전화', '상담', '계약', '청구', '소개요청', '증권전달'];
    is(W6.every(w => q.indexOf(">" ) >= 0 && new RegExp("schedSet\\('what','" + w + "'\\)").test(q)) && /class="on" onclick="HOME_V2\.schedSet\('what','업무 전화'\)"/.test(q) && /id="mcalCusHow" type="hidden" value="업무 전화"/.test(q) && !/<select id="mcalCusHow"/.test(q),
      '고객 일정 무엇 — 여섯 갈래 단추(업무 전화 · 상담 · 계약 · 청구 · 소개요청 · 증권전달) · 처음은 업무 전화');
    is(/onclick="HOME_V2\.close\(\);cregOpen\(\)">➕ 명단에 없으면 — 새 고객 추가/.test(q) && /<option value="c1" selected>홍길동<\/option>/.test(q), '누구 — 실명(mcalName) · 바로 밑 「➕ 새 고객 추가」 = 있던 cregOpen');
  }
  is(/if \(SCH\.what\) \{ t = t \? SCH\.what \+ ' · ' \+ t : SCH\.what; if \(el\('mcalMyT'\)\) el\('mcalMyT'\)\.value = t; \}/.test(sc), '내 일정 — 고른 갈래가 제목 앞에(「상담 · 한 줄」) · 저장은 그대로 mcalMyPut');
  is(/var mine = g\.cmReal\(\), got = kv\.real/.test(PREF_BLK) && /g\.cmLSSet\('apex_cli_real_' \+ g\.cmWho\(\), mg\)/.test(PREF_BLK) && /PREF\.more\.real = mg;/.test(PREF_BLK),
    '실명 — 계정 실명표를 이 기기 표(cmReal)와 합침(이 기기 것이 이김) · 합친 것을 내 설정 한 줄 real 에');
}

console.log('\n[19] 📰 오늘 소식 · 🙋 물어볼 것 · 🧭 상황 시트 (판 X529 · 시안 qCard qnews · qask · openInsK)');
{
  const IXs = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
  const need = ['ccNewsIdx', 'ccNews', 'cqaAsk', 'cqaAnsHtml', 'hmOpen'].filter(n => !new RegExp('function ' + n + '\\(').test(IXs));
  is(!need.length && /var NLIVE\s*=/.test(IXs), '부르는 라이브 함수가 있다 — 이분 소식(ccNewsIdx · ccNews) · 한 가지만 여쭙니다(cqaAsk · cqaAnsHtml)' + (need.length ? ' — 없음: ' + need.join(', ') : ''));
  const rows = [
    { k: 'touch', id: 'c1', t: '홍길동', s: '30일째', key: 'touch:c1:' },
    { k: 'next', id: 'c2', t: '홍길순', s: '할 일', key: 'next:c2:' },
    { k: 'db', tk: 'AP', id: 'd1', t: '홍갑돌', s: '만남', key: 'db:d1:AP' }
  ];
  const X = box({ apex_home_v2: '1', apex_hv2_lay1: JSON.stringify({ L: ['mis'], R: ['plan', 'insc'], off: ['mon', 'steps', 'road', 'menu'] }) }, '', { rows });   /* 판 X1063 — 상품전략 칸은 기본 숨김 · 오늘 꾸미기로 보이게 한 화면으로 잼 */
  const said = [];
  Object.assign(X.g, {
    NLIVE: { items: [{ t: '실손 청구, 사진 한 장으로 바뀐다' }] }, ccNewsIdx: id => (id === 'c1' || id === 'd1' ? 0 : -1),
    cqaAsk: id => (id === 'c2' || id === 'd1' ? { k: 'bd', q: { ask: '<b>생일</b>이 언제세요?', why: '생일 축하' } } : null),
    cqaAnsHtml: (id, a) => '<div class="t-chips"><button type="button" class="t-chip" onclick="cqaFld(\'cmBd\',\'' + id + '\')">여기에 적기 →</button></div>',
    HM_DOOR: { pick: x => (x.k === 'db' || x.id === 'c2' ? { cat: 'hospital', by: 'db' } : { cat: '', by: 'none' }), prods: c => [{ co: '보험사', nm: '병원비 상품' }] },
    HM_DOOR_TOP: { month: '2026-11', cats: { hospital: [{ co: 'A생명', nm: '병원비 상품' }, { co: 'B손보', nm: '비급여 상품' }] }, top: { co: '보험사', nm: '1위 상품' } },
    MK_TALK: { CATS: { hospital: { label: '병원비·비급여', hook: '요즘 병원비 청구 많이 하세요?' } } },
    hmDoorGo: (k, b) => said.push(['door', k]), setTimeout: f => { said.push(['later']); return 0; }
  });
  X.g.HOME_V2.apply(dyn(X));
  const h = X.els.hv2.innerHTML;
  const card = i => { const a = h.indexOf('data-i="' + i + '"'); const b = h.indexOf('data-i="' + (i + 1) + '"'); return h.slice(a, b > 0 ? b : h.indexOf('class="dots"', a) > 0 ? h.indexOf('class="dots"', a) : undefined); };
  const c0 = card(0), c1 = card(1), c2 = card(2);
  is(/class="qnews" onclick="ccNews\('c1'\)"><b>📰 오늘 소식<\/b><span>실손 청구, 사진 한 장으로 바뀐다<\/span><i>복사<\/i>/.test(c0), '고객 카드 — 오늘 소식(이분께 맞는 기사 · 누르면 있던 ccNews 로 복사)');
  is(!/qnews/.test(c1), '맞는 기사가 없으면 줄을 안 세움(지어내지 않음)');
  is(/class="qask" onclick="HOME_V2\.askAfter\(\)"><div class="q">🙋 생일이 언제세요\?<\/div><div class="t-chips">/.test(c1) && /cqaFld\('cmBd','c2'\)/.test(c1), '물어볼 것 — 한 가지만 여쭙니다(cqaAsk)의 그 물음 · 답 단추는 cqaAnsHtml 그대로(태그는 걷음)');
  is(!/qask|qnews/.test(c2), '배정 DB 카드엔 안 섬(고객 365일 고객만 — 관심 · 아는 것을 모름)');
  is(!/qask/.test(c0), '여쭐 것이 없으면 안 섬');
  X.g.HOME_V2.askAfter(); is(said.some(x => x[0] === 'later'), '답 단추를 누른 뒤 — 잠깐 뒤 이 화면만 다시 그림');
  const ins = h.slice(h.indexOf('class="insc"'), h.indexOf('</div></div>', h.indexOf('class="insc"')));
  is(/onclick="HOME_V2\.insK\('hospital'\)"><b>병원비·비급여<\/b>/.test(ins) && !/hmDoorGo\('hospital'/.test(ins) && /onclick="hmDoorGo\('',''\)">상품전략기 열기 ›/.test(ins),
    '오늘 「상품전략」 칸 — 상황을 누르면 앱 안 상황 시트 먼저(HOME_V2.insK) · 「상품전략기 열기 ›」 는 그대로');
  X.g.HOME_V2.insK('hospital'); const t = (X.els.hv2Sheet || {}).innerHTML || '';
  const ORD = ['이번 달 상품전략', '🧭 병원비·비급여', '「요즘 병원비 청구 많이 하세요?」', '1. A생명 · 병원비 상품<br>2. B손보 · 비급여 상품', '상품전략기와 같은 순위', '이 이야기로 연락할 오늘 볼 분 <small>2명', '상품전략기 「🎣 문 열기」 로 이어 보기'];
  const at = ORD.map(k => t.indexOf(k));
  is(at.every(x => x >= 0) && at.every((x, i) => !i || x > at[i - 1]), '상황 시트 — 구실 → 이번 달 상품 순위 → 이 이야기로 연락할 오늘 볼 분 → 상품전략기 (시안 openInsK 차례)' + (at.some(x => x < 0) ? ' — 없음: ' + ORD.filter((k, i) => at[i] < 0).join(' | ') : ''));
  is(/HOME_V2\.crm\('','next:c2:'\)/.test(t) && /HOME_V2\.crm\('[^']*','db:d1:AP'\)/.test(t) && !/touch:c1:/.test(t) && /class="pcard"><button type="button" class="mini"/.test(t), '오늘 볼 분 — 그 상황인 분만(doorOf · 위 상품전략 시트와 같은 자) · 누르면 이분 한 장');
  X.g.HOME_V2.insK('nope');
  is(said.some(x => x[0] === 'door' && x[1] === 'nope'), '상품이 없는 상황이면 예전처럼 상품전략기로');
  const ws = sc.slice(sc.indexOf('  function newsHtml('), sc.indexOf('  function isBoss(')) + sc.slice(sc.indexOf('  function toolsOf('), sc.indexOf('  function railHtml('));   /* 판 X558 — 그 사이 📍 지금 상황 · ⚙ 추천 고치기는 있던 cmSave · osCfgSet 을 부름([27] 이 봄) */
  is(!/setItem|cmSave|\.rpc\(|\.from\(|nlLoad|hmIgSet/.test(ws), '두 줄은 읽기만 — 저장 · 뉴스 받아 오기를 새로 안 부름(답은 cqa 단추가 있던 자리로)');
}

console.log('\n[20] 🤖 AI 7개 → 자비스 하나로 (판 X530 · 시안 openJarvis · 사장님 말씀 「AI 7개 → 자비스 하나로」)');
{
  const AI = [['apexmap', '🤖', 'APEX 자비스 모드', true], ['assistant', '🤖', '오늘의 AI 비서'], ['voiceasst', '🎙️', '음성 비서'], ['brain', '🧠', '윤시현의 두뇌', true],
    ['cs_assist', '💬', 'AI 상담 어시스턴트'], ['ins_asst', '🩺', '보험 비서'], ['helpme', '🧭', '무엇을 할지 모르겠다면', true]];
  const it = a => ({ id: a[0], icon: a[1], title: a[2], hide: !!a[3] });
  const TABS = [{ group: '하루 시작', items: [{ id: 'home', icon: '🏠', title: '오늘' }, it(AI[1]), it(AI[2]), it(AI[3])] },
    { group: '상담 도구', items: [{ id: 'insight', icon: '🧭', title: '상품전략기' }, it(AI[4]), it(AI[5])] },
    { group: '성장', items: [{ id: 'sinip', icon: '🎓', title: '정착 4주 교과서' }, it(AI[0]), it(AI[6])] }];
  const X = box({ apex_home_v2: '1' }, '');
  const went = [];
  Object.assign(X.g, { TABS, navJvCount: () => 113, osTabAllowed: id => id !== 'ins_asst', TAB_META: { assistant: { desc: '오늘 할 일을 AI 가 정리' } }, go: id => went.push(id), meV2Open: () => {} });
  X.g.HOME_V2.apply(dyn(X));
  let h = X.els.hv2.innerHTML;
  const he = h.slice(h.indexOf('class="hello"'), h.indexOf('</div>', h.indexOf('class="hello"')));
  is(/<span class="hb"><button type="button" class="mebtn" onclick="HOME_V2\.ai\(\)" aria-label="자비스에게 묻기 · AI 도우미">🤖<\/button><button type="button" class="mebtn" onclick="meV2Open\(\)"/.test(he), '인사 줄 오른쪽 — 🤖 자비스 · 🙋 나 (시안 오른쪽 위 두 단추)');
  X.g.HOME_V2.ai(); const t = (X.els.hv2Sheet || {}).innerHTML || '';
  const ORD = ['<h1>🤖 자비스</h1>', '말로 물으면 화면을 열어 드려요', "go(\'apexmap\')\">🤖 자비스에게 묻기 · 화면 113개", '🛰 자비스가 챙기는 중 보기', '자비스로 합친 AI <small>5</small>'];
  const at = ORD.map(k => t.indexOf(k));
  is(at.every(x => x >= 0) && at.every((x, i) => !i || x > at[i - 1]), '자비스 시트 — 묻기(APEX 자비스 모드 · 서랍 맨 위 그 길) → 챙기는 중 → 자비스로 합친 AI' + (at.some(x => x < 0) ? ' — 없음: ' + ORD.filter((k, i) => at[i] < 0).join(' | ') : ''));
  const ai = t.slice(t.indexOf('자비스로 합친 AI'));
  const ord2 = ['오늘의 AI 비서', '음성 비서', '윤시현의 두뇌', 'AI 상담 어시스턴트', '무엇을 할지 모르겠다면'].map(k => ai.indexOf(k));
  is(ord2.every(x => x >= 0) && ord2.every((x, i) => !i || x > ord2[i - 1]) && !/보험 비서/.test(ai) && /오늘 할 일을 AI 가 정리/.test(ai) && !/APEX 자비스 모드/.test(ai),
    '합친 AI — 시안 차례 · 이름 · 그림 · 설명은 메뉴 표 · 목록에서 숨긴 것(두뇌 · 길잡이)도 자비스 안엔 섬 · 막힌 것(보험 비서)은 안 섬');
  X.g.HOME_V2.mg && X.g.HOME_V2.menu(); h = X.g.HOME_V2.menuHtml();   /* 판 X819 — 오늘에선 안 그림 · 묶음은 그대로 */
  const mb = h.slice(h.indexOf('class="mmb"'));
  is(/<b>🤖 자비스로 합친 AI<\/b><small>6<\/small>/.test(mb) && !/<b>하루 시작<\/b>|<b>상담 도구<\/b>|<b>성장<\/b>/.test(mb),
    '오늘 「☰ 다른 메뉴」 — 흩어져 있던 AI 를 한 갈래로(하루 시작 · 상담 도구 · 성장에서 빠짐 — 판 X531 부터는 그 묶음 자체가 시안 묶음으로 바뀜)');
  is(!/TABS\s*=|\.hide\s*=|g\.TABS\.(push|splice)/.test(sc.slice(sc.indexOf('  var AI_IDS'), sc.indexOf('  function jvSheet()'))) && /var AI_IDS = \['apexmap', 'assistant', 'voiceasst', 'brain', 'cs_assist', 'ins_asst', 'helpme'\];/.test(sc),
    '메뉴 표(TABS) · 서랍은 안 건드림 — 지우지 않고 이 화면에서 자리만 모음 · 일곱은 시안 PLACE 의 ai 그대로');
  const n0 = box({ apex_home_v2: '1' }, ''); Object.assign(n0.g, { osTabAllowed: id => id !== 'apexmap', TABS }); n0.g.HOME_V2.apply(dyn(n0));
  is(!/HOME_V2\.ai\(\)/.test(n0.els.hv2.innerHTML), '자비스 모드를 못 여는 분께는 🤖 단추가 안 섬');
}

console.log('\n[21] 🗂 다른 메뉴를 시안 묶음으로 — TA · 교육 · 고지 각 한 자리 (판 X531 · 시안 PLACE · moreMenus)');
{
  const PG = (sc.match(/var PLACE_G = \{([\s\S]*?)\n  \};/) || ['', ''])[1];
  const grp = k => ((PG.match(new RegExp('\\n    ' + k + ': \\[([^\\]]*)\\]')) || ['', ''])[1].match(/'([a-z0-9_]+)'/g) || []).map(x => x.slice(1, -1));
  is(['ta_script', 'ta_say', 'saybook', 'silson5', 'fp_talk', 'rej_gym'].every(id => grp('talk').indexOf(id) >= 0), 'TA 대본 · 전체 대본 · 문자 · 30초 첫 전화 · 화법서 · 거절 연습 = 💬 화법 한 갈래');
  is(['sinip', 'manual', 'bohum', 'academy', 'ta_train', 'academy_notion'].every(id => grp('study').indexOf(id) >= 0), '정착 4주 교과서 · 매뉴얼 · 보험 기초 · 아카데미 · 신입 TA 연습 = 📚 공부 한 갈래');
  is(['ref_underwrite', 'med_disclosure'].every(id => grp('st_cs').indexOf(id) >= 0), '인수 가능 여부 · 알릴의무 = 영업 한 바퀴 「청약」 한 자리');
  const all = ['st_ta', 'st_ap', 'st_an', 'st_pc', 'st_cs', 'st_cm', 'prod', 'talk', 'study', 'grow', 'cust', 'find', 'money', 'team', 'me', 'ai'].map(grp);
  const flat = [].concat.apply([], all), dup = flat.filter((x, i) => flat.indexOf(x) !== i);
  is(flat.length >= 110 && !dup.length, '표 ' + flat.length + '칸 · 한 화면은 한 자리만' + (dup.length ? ' — 겹침: ' + dup.join(', ') : ''));
  const IXs = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
  const ta = IXs.slice(IXs.indexOf('var TABS=['), IXs.indexOf('var TABS=[') + 60000);
  const live = []; ta.replace(/\{\s*id\s*:\s*'([a-z0-9_]+)'[^}]*?title\s*:/g, (m0, id) => { if (live.indexOf(id) < 0) live.push(id); return m0; });
  /* 판 X787 — 걷은 칸(TAB_MOVED)은 「다른 메뉴」 에 안 서니 셈에서 뺀다 */
  const MOVED = (((fs.readFileSync(path.join(ROOT, 'app/ba-pd.js'), 'utf8').match(/window\.TAB_MOVED = \{([\s\S]*?)\}/) || ['', ''])[1]).match(/([a-z_]+):/g) || []).map(x => x.slice(0, -1));
  const out = live.filter(id => flat.indexOf(id) < 0 && MOVED.indexOf(id) < 0);
  is(live.length > 100 && out.length <= 5, '라이브 메뉴 ' + live.length + '칸 중 표에 없는 것 ' + out.length + '칸(' + out.join(', ') + ') — 그것은 예전 묶음 이름 그대로 맨 아래');

  /* 가짜 메뉴로 그려 본다 */
  const TABS = [
    { group: '하루 시작', items: [{ id: 'home', icon: '🏠', title: '오늘' }, { id: 'assistant', icon: '🤖', title: '오늘의 AI 비서' }] },
    { group: '상담 도구', items: [{ id: 'ta_script', icon: '☎️', title: 'TA 스크립트' }, { id: 'med_disclosure', icon: '🩺', title: '알릴의무' }, { id: 'insight', icon: '🧭', title: '상품전략기' }] },
    { group: '성장', items: [{ id: 'ta_train', icon: '🎓', title: '신입 TA 연습' }, { id: 'sinip', icon: '🎓', title: '정착 4주 교과서' }, { id: 'rej_gym', icon: '🥊', title: '거절 연습' }] },
    { group: '조직 관리', items: [{ id: 'recruit', icon: '🧲', title: '채용 대기열' }, { id: 'org', icon: '🏢', title: '조직도' }] },
    { group: '시스템', items: [{ id: 'settings', icon: '⚙️', title: '설정' }, { id: 'ta_script', icon: '☎️', title: 'TA 스크립트' }] }
  ];
  const X = box({ apex_home_v2: '1' }, '');
  Object.assign(X.g, { TABS, osTabAllowed: id => id !== 'settings', meV2Open: () => {} });
  X.g.HOME_V2.apply(dyn(X)); X.g.HOME_V2.menu();
  for (let i = 0; i < 12; i++) X.g.HOME_V2.mg(i);
  const h = X.g.HOME_V2.menuHtml(), mb = h.slice(h.indexOf('class="mmb"'));   /* 판 X819 — 오늘에선 안 그림 · 묶음은 🧰 도구 판이 같이 씀 */
  const heads = []; mb.replace(/class="mmg[^"]*" onclick="HOME_V2\.mg\(\d+\)"><b>([^<]*)<\/b><small>(\d+)<\/small>/g, (m0, t, n) => { heads.push(t + ' ' + n); return m0; });
  is(heads.join(' | ') === '🛠 영업 한 바퀴 도구 1 | 🧭 상품전략 1 | 💬 화법 2 | 📚 공부 2 | 👥 고객 1 | 👥 팀 관리 1 | 🤖 자비스로 합친 AI 1 | 조직 관리 1',
    '시안 차례(영업 한 바퀴 → 상품전략 → 화법 → 공부 → 알리기 → 고객 → 찾아보기 → 법인 · 투자 → 팀 관리 → 나 → 자비스) · 빈 갈래는 안 섬 · 표에 없는 채용 대기열은 「조직 관리」 그대로 맨 아래 — 지금: ' + heads.join(' | '));
  is(/>📊 알릴의무<|알릴의무<\/div><div class="t2">청약<\/div>/.test(mb) && /TA 스크립트<\/div><\/div>/.test(mb) && /신입 TA 연습/.test(mb.slice(mb.indexOf('📚 공부'))),
    '고지는 「청약」 꼬리표 · TA 스크립트는 화법 · 신입 TA 연습은 공부');
  is((mb.match(/go\('ta_script'\)/g) || []).length === 1 && !/go\('settings'\)/.test(mb), '메뉴 표에 두 번 적힌 화면도 한 번만 · 막힌 화면(설정)은 안 섬');
  is(/☰ 다른 메뉴 펼쳐 보기<\/span><small>10개<\/small>/.test(h), '수 = 열 수 있는 화면 수(겹친 것 한 번)');
  is(!/TABS\s*=|\.group\s*=|g\.TABS\.(push|splice)/.test(sc.slice(sc.indexOf('  var PLACE_G'), sc.indexOf('  function menuHtml()'))), '메뉴 표(TABS) · ☰ 서랍은 안 건드림 — 이 화면 「다른 메뉴」 묶음만');
}

console.log('\n[22] 🧰 오늘 카드 「이분께 맞는 도구」 (판 X532 · 사장님 말씀 「오늘에서 고객의 상황에 맞게 어떤 도구를 추천해주는지도 띄워줘」)');
{
  const CV = fs.readFileSync(path.join(ROOT, 'app/cus-v2.js'), 'utf8');
  const rows = [
    { k: 'touch', id: 'c1', t: '홍길동', s: '30일째', key: 'touch:c1:' },
    { k: 'db', tk: 'AP', id: 'd1', t: '홍길순', s: '만남', key: 'db:d1:AP' },
    { k: 'next', id: 'c3', t: '홍갑돌', s: '할 일', key: 'next:c3:' },
    { k: 'my', my: 'm1', t: '지점 회의', s: '09:30', key: 'my:m1' }
  ];
  const X = box({ apex_home_v2: '1' }, '', { rows });
  const NAV = { frmake: ['🔀', '보장 전후 만들기'], finance: ['📊', '재무설계 계산기'], fact_find: ['📝', '팩트파인딩'], fp_deck: ['📑', '상담 덱'], bojang: ['🔍', '보장분석'], med_disclosure: ['📋', '알릴의무 필터'] };
  Object.assign(X.g, {
    cmOf: id => ({ c1: { care: '결혼 준비' }, c3: {} }[id] || null), crmDbsOf: id => (id === 'c1' ? [{ stage: 'AP' }] : []),
    APEX_STAGE: { of: st => ({ know: st === 'AP' ? [{ tab: 'fact_find', g: '▶️ 처음 만나서', w: '물어볼 것' }, { tab: 'fp_deck' }, { tab: 'bojang' }] : [] }),
      /* 판 X858 — 새 뜻: PC 칸(청약)이 옛 「CS」 도 받고 · 계약 뒤 칸이 CS(고객관리). 칸 뜻(pos · posOf)은 진짜 apex-stage.js 에서 */
      box: [{ st: ['미접촉', '부재'], items: [] }, { st: ['TA'], items: ['fact_find'] }, { st: ['AP'], items: ['finance', 'fact_find', 'fp_deck', 'bojang', 'med_disclosure'] }, { st: ['PC', 'CS'], items: ['med_disclosure'] }, { st: ['계약완료'], items: ['bojang'] }],
      pos: STG_REAL.pos, posOf: STG_REAL.posOf, posSt: STG_REAL.posSt,
      aimText: st => ({ TA: '만날 날짜를 잡는다', AP: '약속을 지키고 다음 자리를 잡는다', 계약완료: '증권을 직접 전할 자리를 잡는다' }[st] || '') },   /* 판 X709 — 🙋 네 칸이 읽는 표 */
    navItemOf: id => (NAV[id] ? { id, icon: NAV[id][0], title: NAV[id][1] } : null), osTabAllowed: id => id !== 'fp_deck',
    CUS: {}, OSC: {}, CM_BASE: {}
  });
  vm.runInContext(CV, X.g);
  is(typeof X.g.CUS_V2.appsBy === 'function' && /function appsFor\(c\) \{ return appsBy\(meta\(c\.id\)\.care, stageOf\(\)\); \}/.test(CV), '고르는 곳은 한 곳 — 고객 화면 권할 것(appsFor)도 오늘 카드도 CUS_V2.appsBy');
  X.g.HOME_V2.apply(dyn(X));
  const h = X.els.hv2.innerHTML;
  const card = i => { const a = h.indexOf('data-i="' + i + '"'), b = h.indexOf('data-i="' + (i + 1) + '"'); return h.slice(a, b > 0 ? b : h.length); };
  const c0 = card(0), c1 = card(1), c2 = card(2), c3 = card(3);
  /* 🙋 판 X709 — 「이분께 맞는 도구」 는 지웠습니다(사장님 말씀 2026-12-03 「이분께 맞는 도구는 지우고, 고객에게 뭐가 필요할까요??
     해서 TA- AP- PC -CS- 항상 나누어서」). 네 칸이 늘 서고, 이분 단계 칸이 먼저 켜집니다. */
  /* ✂ 판 X1004 — 네 칸을 늘 세우던 것을 <b>이분 단계 한 줄</b>로(목각 오늘_메뉴정리 ③ · 한 화면에 단계 글자 줄이 셋이었음).
     지키는 것은 그대로 — 이분 단계 메뉴가 저절로 서고 · 다른 단계는 한 번 더 눌러 그 카드 안에서만 바뀌고 · 메뉴 배치는 한 자리. */
  is(!/🧰 이분께 맞는 도구/.test(h) && /class="qtools qneed" id="hv2Need0" data-key="touch:c1:"><div class="lb nst"[^>]*><span>🤝 <b>AP<\/b>/.test(c0) && !/class="nchip"/.test(h),
    '고객 카드 — 「🧰 이분께 맞는 도구」 대신 이분 단계 한 줄(판 X1004 · 네 칸 줄은 안 섬)');
  is(/<b>AP<\/b> 만남·보장분석 — 이분께 쓸 것/.test(c0) && /class="lb nst" title="약속을 지키고 다음 자리를 잡는다"/.test(c0) && /HOME_V2\.needPick\(0\)">다른 단계 ›/.test(c0) && !/↩ 이분 단계/.test(c0),
    '그분 배정 줄 단계(AP)가 저절로 · 칸 목표(APEX_STAGE.aimText)는 머리 줄 title · 「다른 단계 ›」 는 머리 줄 오른쪽 (판 X1007 카드 줄이기)');
  is((c0.match(/<button type="button" onclick="go\('/g) || []).length === 3 && /go\('finance'\)/.test(c0) && !/go\('fp_deck'\)/.test(c0) && /needAll\('AP'\)"><i>📋<\/i><span>메뉴 4개 ›/.test(c0),
    '그 칸 메뉴 앞 셋만 바로(열 수 없는 상담 덱은 빠짐) · 넷째 칸 「📋 메뉴 n개」(고치기는 그 판 안)');
  is(/nst"[^>]*><span>🤝 <b>AP<\/b>/.test(c1) && /nst"[^>]*><span>☎️ <b>TA<\/b>/.test(c2), '배정 DB 카드는 그 줄 단계 · 단계를 모르면 TA 칸부터');
  is(!/qneed/.test(c3), '내 일정 카드엔 안 섬');
  X.els.hv2Need0 = { getAttribute: () => 'touch:c1:', innerHTML: '' };
  X.g.HOME_V2.needPick(0); const np = (X.els.hv2Sheet || {}).innerHTML || '';
  is(['TA', 'AP', 'PC', 'CS'].every(k => np.indexOf("HOME_V2.close();HOME_V2.need(0,'" + k + "')") >= 0) && /AP · 만남·보장분석 \(이분 단계\)/.test(np),
    '「다른 단계 도구 ›」 시트 — 네 단계가 다 있고(길은 그대로) · 이분 단계 표시');
  X.g.HOME_V2.need(0, 'PC');
  is(/nst"[^>]*><span>✍️ <b>PC<\/b>/.test(X.els.hv2Need0.innerHTML) && /go\('med_disclosure'\)/.test(X.els.hv2Need0.innerHTML) && /HOME_V2\.need\(0,'AP'\)">↩ 이분 단계\(AP\)/.test(X.els.hv2Need0.innerHTML), '고르면 그 카드 안만 그 단계 메뉴로(저장 없음) — PC(청약) = 청약 칸 메뉴 · ↩ 이분 단계로 돌아오는 길');
  X.g.HOME_V2.need(0, 'CS');   /* 판 X858 — CS 는 단계 값 「CS」(옛 청약) 가 아니라 계약 뒤 칸 · 글도 그 칸 것 */
  is(/nst" title="증권을 직접 전할 자리를 잡는다"><span>🎁 <b>CS<\/b>/.test(X.els.hv2Need0.innerHTML) && /go\('bojang'\)/.test(X.els.hv2Need0.innerHTML) && !/go\('med_disclosure'\)/.test(X.els.hv2Need0.innerHTML),
    'CS(고객관리) 칸 = 계약 뒤 칸 메뉴 · 그 칸 목표 — 옛 뜻(청약) 표를 안 읽음 (판 X858)');
  X.g.HOME_V2.needAll('AP'); const ns = X.els.hv2Sheet.innerHTML;
  is((ns.match(/class="li" onclick="HOME_V2\.close\(\);go\('/g) || []).length === 4 && /HOME_V2\.needEdit\(2\)">✏️ AP 칸 메뉴 내 맞게 고치기/.test(ns), '모두 보기 — 그 칸 메뉴 전부 · 「내 맞게 고치기」 는 도구 화면 그 칸(✏️ 판 X641 배치 그대로)');
  X.g.TOOLS_GUIDE = { path: () => [{ i: 7, b: { st: ['AP'] } }], items: () => [{ id: 'bojang', icon: '🔍', title: '보장분석' }] };
  X.g.HOME_V2.paint(); const h9 = X.els.hv2.innerHTML; const c9 = h9.slice(h9.indexOf('data-i="0"'), h9.indexOf('data-i="1"'));
  is(/go\('bojang'\)/.test(c9) && !/go\('finance'\)/.test(c9) && /needAll\('AP'\)"><i>📋<\/i><span>메뉴 1개/.test(c9), '도구 화면 배치(TOOLS_GUIDE.items)가 있으면 그것을 그대로 — 「내가 맞게 분류」 는 한 자리');
  delete X.g.TOOLS_GUIDE;
  is(!/qtools/.test(c3), '내 일정 카드엔 안 섬');
  const ts = sc.slice(sc.indexOf('  function toolsOf('), sc.indexOf('  function askHtml('));
  is(!/setItem|cmSave|\.rpc\(|\.from\(/.test(ts), '읽기만 — 저장 없음');
}

console.log('\n[23] ➕ 자비스에 내가 고른 메뉴 더하기 (판 X549 · 사장님 말씀 「자비스로 합친 AI 에서 추천 메뉴를 내가 추가할 수 있도록」)');
{
  const TABS = [
    { group: '하루 시작', items: [{ id: 'home', icon: '🏠', title: '오늘' }, { id: 'assistant', icon: '🤖', title: '오늘의 AI 비서' }, { id: 'apexmap', icon: '🤖', title: 'APEX 자비스 모드' }] },
    { group: '상담 도구', items: [{ id: 'ta_script', icon: '☎️', title: 'TA 스크립트' }, { id: 'insight', icon: '🧭', title: '상품전략기' }, { id: 'bojang', icon: '🔍', title: '보장분석' }] },
    { group: '시스템', items: [{ id: 'settings', icon: '⚙️', title: '설정' }] }
  ];
  const X = box({ apex_home_v2: '1' }, '');
  const went = [];
  Object.assign(X.g, { TABS, navWho: () => 'u1', navJvCount: () => 0, osTabAllowed: id => id !== 'settings', TAB_META: { insight: { desc: '이번 달 무엇을 들고 갈지' } }, go: id => went.push(id), meV2Open: () => {} });
  X.g.HOME_V2.apply(dyn(X));
  X.g.HOME_V2.ai(); let t = X.els.hv2Sheet.innerHTML;
  is(/onclick="HOME_V2\.aiAdd\(\)">＋ 메뉴 더하기<\/button>/.test(t) && !/내가 더한 메뉴/.test(t), '처음엔 「＋ 메뉴 더하기」 단추만 (더한 것 없으면 묶음 안 섬)');
  X.g.HOME_V2.aiAdd(); t = X.els.hv2Sheet.innerHTML;
  is(/id="hv2AiQ"/.test(t) && /HOME_V2\.aiPut\('insight'\)/.test(t) && /HOME_V2\.aiPut\('ta_script'\)/.test(t) && !/aiPut\('assistant'\)|aiPut\('apexmap'\)/.test(t) && !/aiPut\('settings'\)/.test(t),
    '고르는 판 — 다른 메뉴 묶음 그대로 · 이미 자비스에 있는 일곱은 안 섬 · 막힌 화면(설정)은 안 섬');
  X.g.HOME_V2.aiPut('insight'); X.g.HOME_V2.aiPut('bojang'); X.g.HOME_V2.aiPut('ta_script'); X.g.HOME_V2.aiPut('ta_script');
  is(X.store.apex_ai_mine_u1 === '["insight","bojang"]', '누르면 넣고 · 다시 누르면 뺌 — 이 기기 · 사람마다(apex_ai_mine_<navWho>) — ' + X.store.apex_ai_mine_u1);
  X.els.hv2AiL = { innerHTML: '' }; X.g.HOME_V2.aiQ('보장'); const L = (X.els.hv2AiL || {}).innerHTML || '';
  is(/aiPut\('bojang'\)/.test(L) && !/aiPut\('insight'\)/.test(L) && /✓ 들어감/.test(L), '이름으로 찾기 · 넣은 것은 「✓ 들어감」');
  X.g.HOME_V2.ai(); t = X.els.hv2Sheet.innerHTML;
  const m = t.slice(t.indexOf('내가 더한 메뉴'));
  is(/내가 더한 메뉴 <small>2<\/small>/.test(t) && m.indexOf('상품전략기') < m.indexOf('보장분석') && /이번 달 무엇을 들고 갈지/.test(m) && /go\('insight'\)/.test(m) && t.indexOf('자비스로 합친 AI') < t.indexOf('내가 더한 메뉴'),
    '자비스 시트 — 합친 AI 아래 「내가 더한 메뉴」 · 고른 차례 · 설명은 메뉴 표 · 누르면 그 화면');
  X.g.HOME_V2.aiUp('bojang');
  is(X.store.apex_ai_mine_u1 === '["bojang","insight"]', '▲ 위로');
  X.g.HOME_V2.aiDel('insight');
  is(X.store.apex_ai_mine_u1 === '["bojang"]' && /내가 더한 메뉴 <small>1<\/small>/.test(X.els.hv2Sheet.innerHTML), '✕ 빼기');
  X.store.apex_ai_mine_u1 = '["settings","bojang","assistant","bojang",3]';
  X.g.HOME_V2.ai(); t = X.els.hv2Sheet.innerHTML;
  is(/내가 더한 메뉴 <small>1<\/small>/.test(t) && !/go\('settings'\)/.test(t), '막힌 화면 · 이미 있는 일곱 · 겹친 것 · 이상한 값은 안 섬');
  is(/var AI_IDS = \['apexmap', 'assistant', 'voiceasst', 'brain', 'cs_assist', 'ins_asst', 'helpme'\];/.test(sc) && !/TABS\s*=|g\.TABS\.(push|splice)|navFavToggle|\.rpc\(|\.from\(/.test(sc.slice(sc.indexOf('  var AI_KEY'), sc.indexOf('  function jvSheet()'))),
    '일곱 · 메뉴 표(TABS) · 서랍 · 즐겨찾기는 안 건드림 · 서버 안 부름');
}

console.log('\n[24] 🌱 신입 도움말 (판 X551 · 단순화 순서 ⑤ · 사장님이 고르신 「🙋 나 시트에 스위치」)');
{
  const AIM = { 미접촉: '첫 통화 — 30초 안에 약속만', TA: '만날 날짜를 잡는다' }, WAY = { 미접촉: '누구인지 먼저 밝힌다. 설명은 만나서, 전화로는 날짜만', TA: '상품 설명을 전화로 하지 않는다. 날짜 두 개를 드리고 고르시게 한다' };
  const X = box({ apex_home_v2: '1' }, '');
  Object.assign(X.g, { navWho: () => 'u1', meV2Open: () => {}, AR: { db: [{ id: 'd1', name: '홍길동', stage: '미접촉', who: 'me' }] },
    APEX_STAGE: { aimText: k => AIM[k] || '', wayText: k => WAY[k] || '', tools: () => [] } });
  X.g.HOME_V2.apply(dyn(X));
  let h = X.els.hv2.innerHTML;
  is(X.g.HOME_V2.newOn() === false && h.indexOf('class="road2"') < 0, '기본은 꺼짐 (판 X819 — 영업 한 바퀴 머리는 오늘에서 걷음)');
  X.g.HOME_V2.stage(0); let t = X.els.hv2Sheet.innerHTML;
  is(!/class="nwh"/.test(t) && /첫 통화 — 30초 안에 약속만 · 모두 1명/.test(t), '꺼져 있으면 단계 시트도 예전 그대로(할 일은 머리 밑 한 줄)');
  is(X.g.HOME_V2.newHelp() === true && X.store.apex_newhelp_u1 === '1', '켜면 이 기기 · 사람마다(apex_newhelp_<navWho>)');
  h = X.els.hv2.innerHTML;
  is(X.g.HOME_V2.newOn() === true, '켜면 newOn() 참 — 단계 시트가 「🌱 이 칸에서 할 일」 을 말함(영업 한 바퀴 머리는 판 X819 에서 걷음)');
  X.g.HOME_V2.stage(0); t = X.els.hv2Sheet.innerHTML;
  is(/class="nwh"><div><b>🌱 이 칸에서 할 일<\/b>첫 통화 — 30초 안에 약속만<\/div><div><b>어떻게<\/b>누구인지 먼저 밝힌다\. 설명은 만나서, 전화로는 날짜만<\/div><\/div>/.test(t) && /<div class="sub">모두 1명<\/div>/.test(t),
    '단계 시트 맨 위 「🌱 이 칸에서 할 일 / 어떻게」 — 글은 APEX_STAGE.aimText · wayText 그대로(할 일은 두 번 안 적음)');
  X.g.HOME_V2.stage(1); t = X.els.hv2Sheet.innerHTML;
  is(/만날 날짜를 잡는다/.test(t) && /날짜 두 개를 드리고/.test(t), '칸마다 그 단계 글(연락 = TA)');
  is(X.g.HOME_V2.newHelp() === false && !('apex_newhelp_u1' in X.store), '다시 누르면 끔(지움)');
  const nb = sc.slice(sc.indexOf('  var NEW_KEY'), sc.indexOf('  var ROAD_KEY'));
  is(nb.length > 50 && !/\.rpc\(|\.from\(|fetch\(/.test(nb) && !/첫 통화|날짜 두 개|설명은 만나서/.test(sc), '서버 안 부름 · 단계 글을 이 파일에 적지 않음(원본 한 곳)');
}

console.log('\n[25] 🤝 만났어요 (판 X555 · 시안 jMeet · 3차 점검표 ⑩ · 사장님 말씀 「10번 해」)');
{
  const mk = (appts, db, can) => {
    const rows = [{ k: 'appt', t: '홍길동', s: '14:00 · 순천', key: 'appt:a1' }, { k: 'db', tk: 'AP', id: 'd9', t: '홍길순', s: '만남', key: 'db:d9:AP' }];
    const X = box({ apex_home_v2: '1' }, '', { rows });
    const said = [];
    Object.assign(X.g, { meV2Open: () => {}, hmRtAppts: () => appts, hdbRow: id => db.filter(r => r.id === id)[0] || null, hdbCan: () => can !== false,
      hdbTo: (id, to) => said.push(['to', id, to]), hmQfin: k => said.push(['fin', k]), copyText: t => said.push(['copy', t]) });
    X.g.HOME_V2.apply(dyn(X));
    return { X, said };
  };
  const one = [{ id: 'd1', nm: '홍길동', hm: '14:00' }];
  let A = mk(one, [{ id: 'd1', stage: 'AP' }]);
  let h = A.X.els.hv2.innerHTML;
  const c0 = h.slice(h.indexOf('data-i="0"'), h.indexOf('data-i="1"')), c1 = h.slice(h.indexOf('data-i="1"'));
  is(/onclick="HOME_V2\.met\('appt:a1'\)">🤝 만났어요<\/button>/.test(c0) && !/만났어요/.test(c1), '오늘 약속 카드에만 「🤝 만났어요」 (배정 DB 카드엔 안 섬)');
  is(!/만났어요/.test(mk([{ id: 'd1', nm: '홍길동', hm: '14:00' }, { id: 'd2', nm: '홍길동', hm: '14:00' }], [{ id: 'd1', stage: 'AP' }, { id: 'd2', stage: 'AP' }]).X.els.hv2.innerHTML) &&
     !/만났어요/.test(mk([{ id: 'd1', nm: '홍길동', hm: '15:00' }], [{ id: 'd1', stage: 'AP' }]).X.els.hv2.innerHTML) &&
     !/만났어요/.test(mk([], []).X.els.hv2.innerHTML), '이름 + 시각이 딱 한 분일 때만 — 같은 이름 둘 · 시각 다름 · 없음이면 안 섬(엉뚱한 분을 안 넘김)');
  /* 판 X858 · 사장님 말씀 (2026-12-12) 「pc가 청약」 — 만남은 AP(만남 · 보장분석 · 제안) 안입니다. 만나면 만남 전 단계(미접촉 · 부재 · TA)만 AP 로,
     이미 AP 이거나 그 뒤(PC 청약 · 계약)는 단계를 안 건드립니다. 예전엔 그때 뜻 「PC = 제안」 으로 올렸습니다. */
  A = mk(one, [{ id: 'd1', stage: 'TA' }]);
  A.X.g.HOME_V2.met('appt:a1'); let t = A.X.els.hv2Sheet.innerHTML;
  is(/<h1>🤝 만났어요<\/h1>/.test(t) && /TA → AP\(만남·보장분석\)/.test(t) && /\(thanks·kakao\)/.test(t) && /metGo\('appt:a1',1\)">AP로 넘기고 감사 카톡 복사/.test(t) && /metGo\('appt:a1',0\)">단계는 그대로/.test(t),
    '시트 — 단계 TA → AP(만남·보장분석) · 감사 카톡(TA 스크립트 thanks) · 넘기기 / 그대로 두 단추');
  A.X.g.HOME_V2.metGo('appt:a1', 1);
  is(JSON.stringify(A.said) === JSON.stringify([['copy', '고객님, 안녕하세요 (thanks·kakao)'], ['to', 'd1', 'AP'], ['fin', 'appt:a1']]), '넘기기 = 감사 카톡 복사 → 있던 hdbTo(id, \'AP\') → 이분 끝(hmQfin) — ' + JSON.stringify(A.said));
  A = mk(one, [{ id: 'd1', stage: 'TA' }]); A.X.g.HOME_V2.metGo('appt:a1', 0);
  is(!A.said.some(x => x[0] === 'to') && A.said.some(x => x[0] === 'fin'), '「단계는 그대로」 면 단계를 안 건드림');
  for (const st of ['AP', 'PC', 'CS']) {
    A = mk(one, [{ id: 'd1', stage: st }]); A.X.g.HOME_V2.met('appt:a1'); t = A.X.els.hv2Sheet.innerHTML; A.X.g.HOME_V2.metGo('appt:a1', 1);
    is(new RegExp('이미 「' + st + '」 단계라').test(t) && !/로 넘기고/.test(t) && !A.said.some(x => x[0] === 'to'), '이미 ' + st + ' 면 단계는 그대로 · 감사 카톡만(끌어내리지 않음)');
  }
  A = mk(one, [{ id: 'd1', stage: 'TA' }], false); A.X.g.HOME_V2.met('appt:a1'); t = A.X.els.hv2Sheet.innerHTML; A.X.g.HOME_V2.metGo('appt:a1', 1);
  is(/내 고객이 아니라/.test(t) && !A.said.some(x => x[0] === 'to'), '남의 고객이면 단계 단추를 안 냄(hdbCan)');
  const ms = sc.slice(sc.indexOf('  function metRow('), sc.indexOf('  function cardHtml('));
  is(ms.length > 100 && (ms.match(/g\.hdbTo\(/g) || []).length === 1 && !/\.rpc\(|\.from\(|setItem|fetch\(/.test(ms), '저장은 있던 hdbTo 한 곳 — 서버 · 이 기기에 새로 쓰지 않음');
}

console.log('\n[26] 🎯 오늘의 미션 (판 X557 · 사장님 말씀 「오늘 해야 될 미션을 딱 보여주고 그 미션을 해결해나가는게 오늘이야」 → 「제안대로 세워」)');
{
  const CKI = [['d4', '전화 10통 (하루 목표)', '안 받아도 카톡으로 이어갑니다', 'DB 통합 CRM', 'crm'], ['d5', '카톡 10건 (하루 목표)', '통화 여부와 상관없이', '', ''],
    ['d6', '통화 결과 입력', 'TA완료·부재·거절·상담', 'DB 통합 CRM', 'crm'], ['d8', '만난 사람 팩트파인딩 저장', '소득·지출', '상담카드', 'fact_find'],
    ['d9', '내일 상담 자료 준비', '증권 받았으면 판독까지', 'AI 제안서', 'ai_prop'], ['d10', 'SNS 1건', '주 4회', '', '']];
  const mk = (ck, rows, doneKeys) => {
    const X = box({ apex_home_v2: '1' }, '', rows ? { rows } : {});
    const said = [];
    Object.assign(X.g, { meV2Open: () => {}, CK_ITEMS: { day: CKI }, hmMsCk: () => ck, hmIsDone: k => (doneKeys || []).indexOf(k) >= 0, hmQdone: () => false,
      hmMsDid: c => { said.push(['did', c]); ck[c] = 1; }, hmMsUndo: c => { said.push(['undo', c]); delete ck[c]; } });
    X.g.HOME_V2.apply(dyn(X));
    return { X, said, ck };
  };
  let A = mk({}), h = A.X.els.hv2.innerHTML;
  const mi = h.indexOf('class="mis"'), he = h.indexOf('class="hello"'), mo = h.indexOf('class="steps5"');
  is(mi > he && mo < 0, '인사 바로 밑에 한 판 (판 X819 — 다섯 걸음은 걷음)');
  const heads = []; h.replace(/class="mis-r[^"]*" onclick="HOME_V2\.(?:mis\((\d)\)|cmStart\(\))"><span class="mis-c">[^<]*<\/span><span class="mis-t"><b>([^<]*)<\/b>/g, (m0, i, t) => { heads.push((i || '0') + t); return m0; });   /* 판 X708 — 첫 칸은 ▶ 고객관리 시작(cmStart) */
  /* 판 X599 — 머리에 「· 할 일 N건」 이 붙을 수 있습니다(오늘 할 줄이 몇인지) */
  is(heads.join('|') === '0고객관리 시작|1오늘 약속|2통화 결과 · 만난 분 기록|3내일 상담 자료 준비|4SNS 올리기' && /<b>🎯 오늘의 미션<\/b><span>1 \/ 5( · 할 일 \d+건)?<\/span>/.test(h),
    '다섯 차례 — ▶ 고객관리 시작(판 X708 · 예전 전화 · 카톡) → 오늘 약속 → 기록 → 내일 준비 → SNS (약속 없는 날은 약속 미션이 끝난 셈이라 1/5) — ' + heads.join('|'));
  is(/<small class="mis-j">🤖 (🏆 오늘 30P 중 \d+P — [^<]*이면 달성|홍길동님 · 홍길순님 — 안 받으시면 카톡으로)<\/small>/.test(h) && /<small>오늘 약속 없음<\/small>/.test(h),
    '안 끝난 칸 밑은 자비스가 적은 한 줄(판 X589 · X708 부터 📞 는 600클럽 활동 권유) — 약속 없는 날은 끝난 칸이라 「오늘 약속 없음」');
  A = mk({ d4: 1, d5: 1, d9: 1 }); h = A.X.els.hv2.innerHTML;
  is(/<small>오늘 고객관리 끝 👏<\/small>/.test(h) && !/전화 10통|카톡 10건/.test(h), '끝난 📞 칸 밑 = 「오늘 고객관리 끝」 · 「전화 10통 · 카톡 10건」 은 안 섬(판 X708 · 사장님 말씀 「빼버리고 활동량을 권유」)');
  is(/<span>3 \/ 5<\/span>/.test(h) && /class="cms on done"><button type="button" class="mis-r cms-b" onclick="HOME_V2\.cmStart\(\)"><span class="mis-c">✓/.test(h) && /class="mis-r" onclick="HOME_V2\.mis\(2\)"/.test(h), '끝났나 = 실행 체크판(hmMsCk) 그대로 — 둘 다 해야 끝(d6 만 하면 기록 미션은 아직)');
  A = mk({ d4: 1, d5: 1, d6: 1, d8: 1, d9: 1, d10: 1 }); h = A.X.els.hv2.innerHTML;
  is(/class="mis all"/.test(h) && /오늘 미션 완료 🎉/.test(h), '다섯 다 끝 → 「오늘 미션 완료 🎉」');
  const ap = [{ k: 'appt', t: '홍길동', s: '14:00', key: 'appt:a1' }, { k: 'appt', t: '홍갑돌', s: '16:00', key: 'appt:a2' }, { k: 'db', tk: 'TA', id: 'd9', t: '홍길순', s: '', key: 'db:d9:TA' }];
  A = mk({}, ap, ['appt:a1']); h = A.X.els.hv2.innerHTML;
  is(/<small class="mis-j">🤖 1 \/ 2곳 · 다음 16:00 홍갑돌님<\/small>/.test(h) && /class="mis-r" onclick="HOME_V2\.mis\(1\)"/.test(h), '약속 미션 = 오늘 약속 카드 그대로(끝낸 카드 hmIsDone · hmQdone) — 1 / 2곳 · 다음 분');
  A = mk({}, ap, ['appt:a1', 'appt:a2']); h = A.X.els.hv2.innerHTML;
  is(/class="mis-r done" onclick="HOME_V2\.mis\(1\)"/.test(h), '약속 카드를 다 챙기면 약속 미션도 끝');
  A = mk({ d6: 1 }); A.X.g.HOME_V2.mis(2); let t = A.X.els.hv2Sheet.innerHTML;
  is(/<h1>✍️ 통화 결과 · 만난 분 기록<\/h1>/.test(t) && /misUndo\(2,'d6'\)">되돌리기/.test(t) && /misDid\(2,'d8'\)">✓ 했어요/.test(t) && /go\('fact_find'\)">상담카드 ›/.test(t), '미션 시트 — 칸마다 ✓ 했어요 / 되돌리기 · 체크판의 가는 곳 그대로');
  A.X.g.HOME_V2.misDid(2, 'd8'); A.X.g.HOME_V2.misUndo(2, 'd6');
  is(JSON.stringify(A.said) === '[["did","d8"],["undo","d6"]]', '✓ 했어요 = 있던 hmMsDid · 되돌리기 = hmMsUndo (실행 체크판에 그대로)');
  const ms = sc.slice(sc.indexOf('  var MIS = ['), sc.indexOf('  var WAY = ['));
  is(ms.length > 200 && !/setItem|\.rpc\(|\.from\(|fetch\(|ckToggle/.test(ms) && !/전화 10통|카톡 10건|팩트파인딩 저장/.test(ms), '새 저장 없음 · 체크판 칸 이름을 이 파일에 다시 적지 않음');
}

console.log('\n[27] 📍 지금 상황 · ⚙ 상황별 추천 메뉴 (판 X558 · 사장님 말씀 「고객의 현재 상황이 안보이고 상황에 추천하는 메뉴 두개 정도 있는데 내가 추가할수 있도록 해줘 다른 사람은 손 못대게」)');
{
  const CV = fs.readFileSync(path.join(ROOT, 'app/cus-v2.js'), 'utf8');
  const NAV = { frmake: ['🔀', '보장 전후 만들기'], finance: ['📊', '재무설계 계산기'], fact_find: ['📝', '팩트파인딩'], bojang: ['🔍', '보장분석'], insight: ['🧭', '상품전략기'] };
  const rows = [{ k: 'touch', id: 'c1', t: '홍길동', s: '30일째', key: 'touch:c1:' }, { k: 'touch', id: 'c2', t: '홍갑돌', s: '안부', key: 'touch:c2:' }, { k: 'db', tk: 'TA', id: 'd9', t: '홍길순', s: '', key: 'db:d9:TA' }];
  const mk = boss => {
    const X = box({ apex_home_v2: '1' }, '', { rows });
    const said = [], cfg = {}, CM = { c1: { care: '결혼 준비' }, c2: {} };
    Object.assign(X.g, {
      meV2Open: () => {}, CM_CARE: ['', '결혼 준비', '출산 · 육아', '은퇴 준비'], cmOf: id => CM[id] || {}, crmDbsOf: () => [],
      cmSave: (id, p, cb) => { said.push(['cmSave', id, JSON.stringify(p)]); Object.assign(CM[id], p); if (cb) cb(); },
      osIsAppAdmin: () => !!boss, osCfgGet: (k, d) => (cfg[k] == null || cfg[k] === '' ? d : cfg[k]), osCfgSet: (k, v, cb) => { said.push(['cfg', k, v]); cfg[k] = v; if (cb) cb(); },
      APEX_STAGE: { of: () => ({ know: [] }) }, navItemOf: id => (NAV[id] ? { id, icon: NAV[id][0], title: NAV[id][1] } : null),
      TABS: [{ group: '상담 도구', items: Object.keys(NAV).map(id => ({ id, icon: NAV[id][0], title: NAV[id][1] })) }], CUS: {}, OSC: {}, CM_BASE: {}
    });
    vm.runInContext(CV, X.g);
    X.g.HOME_V2.apply(dyn(X));
    return { X, said, cfg, CM };
  };
  let A = mk(false), h = A.X.els.hv2.innerHTML;
  const card = (hh, i) => { const a = hh.indexOf('data-i="' + i + '"'), b = hh.indexOf('data-i="' + (i + 1) + '"'); return hh.slice(a, b > 0 ? b : hh.length); };
  is(/class="qsit"><span class="k">📍 지금 상황<\/span><b>결혼 준비<\/b><button type="button" onclick="HOME_V2\.sit\('touch:c1:'\)">바꾸기/.test(card(h, 0)) &&
     /<span class="no">몰라요<\/span><button type="button" onclick="HOME_V2\.sit\('touch:c2:'\)">고르기/.test(card(h, 1)) && !/qsit/.test(card(h, 2)), '카드에 📍 지금 상황 — 아는 분은 상황 · 모르는 분은 「몰라요 · 고르기」 · 배정 DB 카드엔 안 섬(상황 칸 없음)');
  A.X.g.HOME_V2.sit('touch:c2:'); let t = A.X.els.hv2Sheet.innerHTML;
  is(/sitPut\('touch:c2:',0\)">결혼 준비/.test(t) && /sitPut\('touch:c2:',-1\)">없음 · 모름/.test(t), '고르기 시트 — 고객 화면과 같은 목록(CM_CARE)');
  A.X.g.HOME_V2.sitPut('touch:c2:', 2);
  is(JSON.stringify(A.said[0]) === '["cmSave","c2","{\\"care\\":\\"은퇴 준비\\"}"]', '고르면 있던 cmSave(id, {care}) 하나 — ' + JSON.stringify(A.said[0]));
  is(!/추천 고치기/.test(h), '대표 · 관리자가 아니면 「⚙ 추천 고치기」 단추가 없음');
  A.X.g.HOME_V2.careEdit('결혼 준비'); A.X.g.HOME_V2.carePut('bojang');
  is(!A.said.some(x => x[0] === 'cfg'), '대표 · 관리자가 아니면 불러도 저장 안 함(서버 app_config 도 is_owner · is_admin 만 받음)');
  A = mk(true); h = A.X.els.hv2.innerHTML;
  is(!/추천 고치기/.test(card(h, 0)) && /qneed/.test(card(h, 0)), '판 X709 — 카드의 도구 줄(⚙ 추천 고치기 포함)은 「고객에게 뭐가 필요할까요?」 로 바뀜 · 상황별 추천은 고객 화면 「권할 것」 에서 그대로');
  A.X.g.HOME_V2.careEdit('결혼 준비'); t = A.X.els.hv2Sheet.innerHTML;
  is(/⭐<\/span><div class="tx"><div class="t1">🔀 보장 전후 만들기<\/div><div class="t2">기본 · 오늘 카드에 바로/.test(t) && /⭐<\/span><div class="tx"><div class="t1">📊 재무설계 계산기/.test(t) && /carePut\('bojang'\)/.test(t) && !/carePut\('frmake'\)/.test(t) && !/careDel\(0\)/.test(t),
    '편집 시트 — 기본(CARE_APP)도 차례 안에(⭐ 위 셋 · 기본은 ✕ 없음) · 더할 메뉴는 「다른 메뉴」 묶음에서(기본은 안 섬)');
  A.X.g.HOME_V2.carePut('bojang'); A.X.g.HOME_V2.carePut('insight');
  is(A.cfg.care_apps === '{"결혼 준비":["frmake","finance","bojang","insight"]}', '더하기 = 있던 osCfgSet(\'care_apps\', 차례 전체) — ' + A.cfg.care_apps);
  let ap = A.X.g.CUS_V2.appsBy('결혼 준비', '', true).map(a => a.tab).join(',');
  is(ap === 'frmake,finance,bojang,insight', '한 곳(CUS_V2.appsBy) → 오늘 카드 · 고객 화면 「권할 것」 같이 — ' + ap);
  A.X.g.HOME_V2.paint(); h = A.X.els.hv2.innerHTML;
  is(A.X.g.CUS_V2.appsBy('결혼 준비', '', true).slice(0, 3).map(a => a.tab).join(',') === 'frmake,finance,bojang', '상황별 추천 차례(앞 셋)는 그대로 — 고객 화면 「권할 것」 이 씀(판 X709 부터 오늘 카드엔 안 섬)');
  A.X.g.HOME_V2.tools('touch:c1:'); t = A.X.els.hv2Sheet.innerHTML;
  is((t.match(/class="li" onclick="HOME_V2\.close\(\);go\('/g) || []).length === 4 && /go\('insight'\)/.test(t) && /⚙ 추천 차례 · 메뉴 고치기/.test(t), '「모두 보기」 시트 — 넷 다 · 대표에겐 고치기 단추');
  A.X.g.HOME_V2.careUp(3);
  ap = A.X.g.CUS_V2.appsBy('결혼 준비', '', true).map(a => a.tab).join(',');
  is(A.cfg.care_apps === '{"결혼 준비":["frmake","finance","insight","bojang"]}' && ap === 'frmake,finance,insight,bojang', '▲ 로 차례를 바꾸면 카드 앞 셋도 바뀜 — ' + ap);
  A.X.g.HOME_V2.careDel(0); A.X.g.HOME_V2.careDel(3);
  is(A.cfg.care_apps === '{"결혼 준비":["frmake","finance","insight"]}', '✕ 빼기 — 더한 것만 빠지고 기본(🔒)은 안 빠짐 — ' + A.cfg.care_apps);
  const cs = sc.slice(sc.indexOf('  function isBoss('), sc.indexOf('  function toolsOf('));
  is(cs.length > 200 && !/setItem|\.rpc\(|\.from\(|fetch\(/.test(cs) && /g\.osCfgSet\(/.test(cs) && /g\.cmSave\(/.test(cs) && /CARE_KEY = 'care_apps'/.test(CV) && /careMine\(care\)\.forEach\(add\)/.test(CV),
    '저장은 있던 두 문(cmSave · osCfgSet)뿐 · 새 서버 · 이 기기 저장 없음');
}

console.log('\n[28] 💬 자비스 말풍선 (판 X564 · 사장님 말씀 「추천 메뉴와 자비스는 어디있어 자비스가 알아서 말풍선을 띄워서 추천할수 있게 해줘」)');
{
  const CV = fs.readFileSync(path.join(ROOT, 'app/cus-v2.js'), 'utf8');
  const NAV = { frmake: ['🔀', '보장 전후 만들기'], finance: ['📊', '재무설계 계산기'] };
  const CKI = [['d4', '전화 10통', '', '', ''], ['d5', '카톡 10건', '', '', ''], ['d6', '통화 결과 입력', '', '', ''], ['d8', '팩트파인딩', '', '', ''], ['d9', '내일 준비', '', '', ''], ['d10', 'SNS 1건', '', '', '']];
  const mk = (rows, ck) => {
    const X = box({ apex_home_v2: '1' }, '', { rows });
    Object.assign(X.g, { meV2Open: () => {}, CM_CARE: ['', '결혼 준비'], cmOf: id => (id === 'c1' ? { care: '결혼 준비' } : {}), crmDbsOf: () => [],
      APEX_STAGE: { of: () => ({ know: [] }) }, navItemOf: id => (NAV[id] ? { id, icon: NAV[id][0], title: NAV[id][1] } : null),
      CK_ITEMS: { day: CKI }, hmMsCk: () => ck || {}, hmIsDone: () => false, hmQdone: () => false, osCfgGet: (k, d) => d, CUS: {}, OSC: {}, CM_BASE: {} });
    vm.runInContext(CV, X.g);
    X.g.HOME_V2.apply(dyn(X));
    return X;
  };
  let X = mk([{ k: 'touch', id: 'c1', t: '홍길동', s: '30일째', key: 'touch:c1:' }]), h = X.els.hv2.innerHTML;
  const jb = h.slice(h.indexOf('id="hv2Jvb"'));
  is(h.indexOf('class="dock"') < h.indexOf('id="hv2Jvb"') && /onclick="HOME_V2\.ai\(\)" aria-label="자비스">🤖/.test(jb), '아래 세 칸 다음에 말풍선 · 🤖 누르면 자비스 시트');
  is(/홍길동님 · 「결혼 준비」 — 「🔀 보장 전후 만들기」 부터 열어 볼까요\?/.test(jb) && /class="jvb-go" onclick="go\('frmake'\)">열기 ›/.test(jb), '지금 카드의 맨 앞 추천 도구(카드 🧰 와 같은 toolsOf) — 「열기」 = 그 화면');
  X = mk([{ k: 'touch', id: 'c9', t: '홍갑돌', s: '안부', key: 'touch:c9:' }], { d4: 1, d5: 1 }); h = X.els.hv2.innerHTML;
  is(!/id="hv2Jvb"/.test(h) && /통화 결과 · 만난 분 기록/.test(h), '추천 도구가 없으면 풍선은 안 뜸 — 미션 말(「다음은 …」)은 ☀️ 지금 할 일 한 곳(판 X1063 B · 같은 말을 떠 있는 풍선이 또 안 함)');
  X = mk([], { d4: 1, d5: 1, d6: 1, d8: 1, d9: 1, d10: 1 }); h = X.els.hv2.innerHTML;
  is(/오늘 미션 완료 🎉/.test(h) && !/jvb-go/.test(h), '다 끝나면 「오늘 미션 완료 🎉」 (단추 없음)');
  X.g.HOME_V2.jvbOff(); X.g.HOME_V2.paint();
  is(!/hv2Jvb/.test(X.els.hv2.innerHTML), '✕ 로 닫으면 다시 그려도 안 뜸');
  /* 👁 판 X1137 — 예전에는 '.hv2 .jvb{position:fixed;left:12px;right:70px;' 라는 <b>글자를 그대로</b>
     못 박아 두었습니다. 지키려던 것은 <b>「말풍선이 다른 것을 안 가린다」</b> 하나였는데, 꼴을 박아
     두니 자리를 옮기자마자 울었습니다 (8번). 이제 말풍선은 <b>떠 있지 않습니다</b> — 흐름 안에 서므로
     가릴 수가 없습니다. 여기서는 「안 떠 있다」 만 보고, 진짜로 안 덮는지는 <b>check-jvbflow</b> 가
     폰·PC 를 열어 픽셀로 잽니다. */
  is(/'\.hv2 \.jvb\{/.test(sc) && !/'\.hv2 \.jvb\{[^']*position:(fixed|absolute)/.test(sc),
    '말풍선은 떠 있지 않다 — 흐름 안이라 🎙 · ? 단추도 본문도 못 가림 (덮는지는 check-jvbflow 가 픽셀로)');
  const jv = sc.slice(sc.indexOf('  var JVB = {'), sc.indexOf('  function dockHtml('));
  is(jv.length > 200 && !/setItem|\.rpc\(|\.from\(|fetch\(/.test(jv), '저장 · 서버 없음 — 고르는 자는 있던 toolsOf · misState');
}

console.log('\n[29] 🧭 카드 맨 아래 「권할 것」 (판 X568 · 3차 점검표 ⑪ · 시안 qCard 「권할 것」 · 사장님 말씀 「그 다음거 진행해」)');
{
  const rows = [{ k: 'touch', id: 'c1', t: '홍길동', s: '30일째', key: 'touch:c1:' }, { k: 'db', tk: 'TA', id: 'd9', t: '홍길순', s: '', key: 'db:d9:TA' }];
  const X = box({ apex_home_v2: '1' }, '', { rows });
  const said = [];
  Object.assign(X.g, { meV2Open: () => {}, OSC: { current: null },
    cusGo: o => { said.push(['cusGo', JSON.stringify(o)]); X.g.OSC.current = { id: o.cli }; },
    cusV2Rec: () => said.push(['rec', X.g.OSC.current && X.g.OSC.current.id]), hmOpen: k => said.push(['open', k]) });
  X.g.HOME_V2.apply(dyn(X));
  const h = X.els.hv2.innerHTML;
  const card = i => { const a = h.indexOf('data-i="' + i + '"'), b = h.indexOf('data-i="' + (i + 1) + '"'); return h.slice(a, b > 0 ? b : h.length); };
  X.g.HOME_V2.recPick('touch:c1:'); const rp = (X.els.hv2Sheet || {}).innerHTML || '';
  is(/class="rc" onclick="HOME_V2\.recPick\('touch:c1:'\)">🧭 권할 것 ›</.test(card(0)) && !/이분 자세히<\/button>/.test(card(0)) && /HOME_V2\.rec\('touch:c1:'\)">.*이분께 권할 것/.test(rp),
    '고객 카드 맨 아래 칩 = 「🧭 권할 것 ›」 — 누르면 한 판에 상품전략기 · 이분께 권할 것(HOME_V2.rec) (판 X1007)');
  is(/class="rc dt" aria-label="이분 자세히" onclick="HOME_V2\.crm\('d9','db:d9:TA'\)">이분 자세히</.test(card(1)), '배정 DB 카드 「이분 자세히」 는 이름과 같은 길(HOME_V2.crm → 그분 고객 창 · 판 X762) — 예전 그분 카드(hmOpen) 아님');
  is(/<span class="nm" role="button" onclick="HOME_V2\.crm\('','touch:c1:'\)">홍길동님<\/span>/.test(card(0)), '이름을 누르면 HOME_V2.crm — 배정 DB 분은 그분 CRM 고치기 창 · 고객 365일 분은 예전처럼 그분 카드(판 X592)');
  X.g.setTimeout = fn => fn();
  X.g.HOME_V2.rec('touch:c1:');
  is(JSON.stringify(said) === '[["cusGo","{\\"cli\\":\\"c1\\"}"],["rec","c1"]]', '누르면 있던 고객 창 하나(cusGo) → 그 분이 열리면 권할 것 시트(cusV2Rec) — ' + JSON.stringify(said));
  said.length = 0; X.g.HOME_V2.rec('db:d9:TA');
  is(JSON.stringify(said) === '[["open","db:d9:TA"]]', '배정 DB 줄이면 이분 자세히로');
  const rs = sc.slice(sc.indexOf('  function recGo('), sc.indexOf('  function recGo(') + 900);
  is(/g\.cusGo\(\{ cli: id \}\)/.test(rs) && /g\.cusV2Rec\(\)/.test(rs) && !/setItem|\.rpc\(|\.from\(|cmSave/.test(rs) && /\+\+n < 20/.test(rs), '있던 두 함수만 · 저장 없음 · 기다림은 3초까지');
}

console.log('\n[30] ☁️ 내 설정을 계정에 (판 X572 · 사장님 말씀 「기기마다 따로가 아니도록 해줘야지」)');
{
  const calls = (PREF_BLK.match(/\.from\('[^']+'\)\.[a-z]+\(/g) || []);
  is(PREF_BLK.length > 300 && calls.join(' | ') === ".from('user_prefs').upsert( | .from('user_prefs').select(" && /\.eq\('owner_id', me\)/.test(PREF_BLK) && /owner_id: me/.test(PREF_BLK) && !/\.(insert|delete|rpc)\(|fetch\(/.test(PREF_BLK),
    '덩어리 안 서버 부름은 user_prefs 읽기(내 줄) · 담기(내 줄) 둘뿐 — ' + calls.join(' | '));
  const MS = fs.readFileSync(path.join(ROOT, 'migration_85_user_prefs.sql'), 'utf8');
  is(/enable row level security/.test(MS) && (MS.match(/owner_id = auth\.uid\(\)/g) || []).length >= 4 && /revoke all on public\.user_prefs from anon, authenticated/.test(MS) && !/grant[^;]*delete/.test(MS) && !/schema_version/.test(MS.replace(/\/\*[\s\S]*?\*\//g, '')),
    'migration_85 — 내 줄만 읽고 쓰기(RLS 4자리 auth.uid()) · anon 막음 · delete 안 줌 · schema_version 안 건드림');
  const mk = (srv, fail) => {
    const X = box({ apex_home_v2: '1', apex_ai_mine_u1: '["bojang"]' }, '');
    const said = [];
    const tbl = { select: () => ({ eq: (k, v) => ({ maybeSingle: () => ({ then: ok => ok(fail ? { error: { message: 'relation does not exist' } } : { data: srv ? { kv: srv } : null }) }) }) }),
                  upsert: (row, o) => { said.push(['up', JSON.stringify(row.kv), row.owner_id, o && o.onConflict]); return { then: () => {} }; } };
    Object.assign(X.g, { meV2Open: () => {}, navWho: () => 'u1', arMyId: () => 'me1',
      osClient: () => ({ from: t => (t === 'user_prefs' ? tbl : { select: () => ({ in: () => ({ then: ok => ok({ data: [] }) }) }) }) }),
      TABS: [{ group: '상담 도구', items: [{ id: 'bojang', icon: '🔍', title: '보장분석' }, { id: 'insight', icon: '🧭', title: '상품전략기' }] }] });
    X.g.HOME_V2.apply(dyn(X));
    return { X, said };
  };
  let A = mk({ ai_mine: ['insight'], newhelp: 1 });
  is(A.X.store.apex_ai_mine_u1 === '["insight"]' && A.X.store.apex_newhelp_u1 === '1' && !A.said.length, '서버에 내 줄이 있으면 그것을 이 기기에 내려받음(폰에서 바꾼 것이 PC 에 뜸) — 올리지는 않음');
  A = mk(null);
  is(A.said.length === 1 && A.said[0][1] === '{"ai_mine":["bojang"],"newhelp":0}' && A.said[0][2] === 'me1' && A.said[0][3] === 'owner_id', '처음(내 줄 없음)이면 이 기기 것을 올림 — 내 줄(owner_id)에만');
  A.X.g.HOME_V2.newHelp();
  is(A.said.length === 2 && A.said[1][1] === '{"ai_mine":["bojang"],"newhelp":1}', '바꾸면 바로 올림(신입 도움말 켜기)');
  A = mk(null, true); A.X.g.HOME_V2.newHelp();
  is(!A.said.length && A.X.store.apex_newhelp_u1 === '1', '표가 아직 없으면(서버 오류) 조용히 이 기기에만 — 화면은 그대로');
  is(/  function apply\(dyn\) \{[\s\S]{0,1000}prefLoad\(\);/.test(sc) && !/apex_home_v2/.test(PREF_BLK) && !/KEY\b/.test(PREF_BLK.replace(/aiKey|newKey|CARE_KEY/g, '')), '새 화면을 켤 때 한 번 읽음 · 「↩ 예전 화면」(apex_home_v2)은 기기마다 그대로');
}

console.log('\n[33] 🤖 자비스가 적은 오늘의 미션 (판 X589 · 사장님 말씀 「자비스가 오늘의 미션 내용들을 적어줘」)');
{
  const CKI = [['d4', '전화 10통 (하루 목표)', '', '', ''], ['d5', '카톡 10건 (하루 목표)', '', '', ''], ['d6', '통화 결과 입력', '', '', ''], ['d8', '만난 사람 팩트파인딩 저장', '', '', ''],
    ['d9', '내일 상담 자료 준비', '증권 받았으면 판독까지', 'AI 제안서', 'ai_prop'], ['d10', 'SNS 1건', '', '', '']];
  const rows = [{ k: 'touch', t: '홍길동', s: '30일째', key: 'touch:c1:' }, { k: 'db', t: '홍길순', s: '', key: 'db:d1:미접촉' }, { k: 'db', t: '홍판서', s: '', key: 'db:d2:미접촉' },
    { k: 'appt', t: '임꺽정', s: '14:00 · 순천', key: 'appt:a1' }, { k: 'appt', t: '성춘향', s: '16:30', key: 'appt:a2' }];
  const mk = (o) => {
    o = o || {};
    const X = box({ apex_home_v2: '1' }, '', { rows, hide: o.hide, lead: o.lead,
      db: [{ id: 'x1', who: 'me', appt: '2026-11-28T10:00:00', name: '이몽룡', region: '여수' }, { id: 'x2', who: 'p2', appt: '2026-11-28T11:00:00', name: '홍갑돌' },
        { id: 'x3', who: 'me', appt: '2026-11-29T09:00:00', name: '변학도' }] });
    Object.assign(X.g, { meV2Open: () => {}, CK_ITEMS: { day: CKI }, hmMsCk: () => (o.ck || {}), hmIsDone: k => (o.done || []).indexOf(k) >= 0, hmQdone: () => false,
      mcalToday: () => (o.day || '2026-11-27') });
    X.g.AR.loaded = true; X.g.AR.calls = o.nocall ? [] : [{ w: 'me', d: o.day || '2026-11-27' }, { w: 'me', d: o.day || '2026-11-27' }, { w: 'p2', d: o.day || '2026-11-27' }, { w: 'me', d: '2026-11-26' }];
    if (o.am) X.g.amV2Open = () => {};
    X.g.HOME_V2.apply(dyn(X));
    return X;
  };
  let X = mk(), S = i => X.g.HOME_V2.misSay(i).t;
  /* 🎯 판 X599 — <b>임자가 있는 분은 빠집니다.</b> 약속(②) · 약속 지남(③) · 내일 확인(④) ·
     증권 · 소개(챙기는 중)가 이미 안고 있는 분을 📞 에서 또 세우면 한 분이 두 줄이 됩니다 (5번).
     그래서 「외 3명」 → 「외 1명」 입니다. 세는 곳은 misItems 하나입니다. */
  /* 🏆 판 X708 — 📞 줄은 600클럽 활동 권유(사장님 말씀 「오늘 꼭 해야할 미션 600클럽에 맞추어서 활동 권유」).
     통화 2통 = 2P · 약속 두 곳 남음 · 금요일(SNS 올리는 날) → SNS 1건 + 약속 2곳(6P) + 통화 17통 = 30P
     🎯 판 X768 — 권유가 서면 약속 두 곳은 🧾 초회 4P × 2 · 기고객(안부)은 🤝 얼찍 3P → 「권유 3분(11P) · SNS 1건 · 통화 12통」 */
  is(S(0) === '🏆 오늘 30P 중 2P — 권유 3분 · SNS 1건 · 통화 12통이면 달성', '📞 = 600클럽 30P 권유 — 남은 점수를 권유(한 분씩) → SNS → 통화로 나눔 — ' + S(0));
  is(X.g.HOME_V2.misSay(0).P.length >= 2 && X.g.HOME_V2.misSay(0).P[0].nm === '홍길동님', '📞 걸 분 명단(임자 없는 분)은 그대로 들고 있음 — 시트 · 말풍선이 씀');
  is(S(1) === '14:00 임꺽정님 · 16:30 성춘향님', '🤝 오늘 약속 = 오늘 약속 카드 시각 · 이름 — ' + S(1));
  is(S(2) === '오늘 건 2통 — 결과 한 줄씩 · 만나고 나서 임꺽정님 · 성춘향님 팩트파인딩', '✍️ 오늘 건 통수 = 배정 줄 통화(AR.calls · 나 · 오늘만) · 만날 분 — ' + S(2));
  is(S(3) === '내일 10:00 이몽룡님 — 증권 받았으면 판독까지', '🩺 내일 약속 = 배정 줄(AR.db · 나 · 내일만 — 다른 담당 · 모레는 안 셈) — ' + S(3));
  is(S(4) === '오늘은 올리는 날(월 · 화 · 목 · 금) — 캐러셀 한 장' && mk({ day: '2026-11-25' }).g.HOME_V2.misSay(4).t === '오늘은 쉬는 날이에요 — 올리면 덤', '📣 SNS = 체크판 「주 4회 · 월화목금」 그대로 — 금요일은 올리는 날 · 수요일은 쉬는 날');
  X = mk({ done: ['appt:a1', 'appt:a2'] });
  is(X.g.HOME_V2.misSay(1).t === '오늘 약속 2곳을 다 챙겼어요 👏', '약속을 다 챙기면 「다 챙겼어요」');
  X = mk({ day: '2026-11-29', nocall: 1 });
  is(X.g.HOME_V2.misSay(3).t === '내일 잡힌 약속이 없어요 — 「✓ 했어요」로 닫아도 돼요' && X.g.HOME_V2.misSay(2).t.indexOf('걸 때마다') === 0, '내일 약속 · 오늘 통화가 없으면 지어내지 않고 할 일만');
  X = mk({ hide: 1 });
  is(X.g.HOME_V2.misSay(0).P[0].nm.indexOf('홍○○님') === 0 && X.g.HOME_V2.misSay(3).t.indexOf('이○○님') > 0, '🙈 이름 가리기를 켜면 자비스 줄도 가림(nameOf)');
  X = mk(); X.g.HOME_V2.mis(3); let t = X.els.hv2Sheet.innerHTML;
  is(/<div class="mis-jv"><small>🤖 자비스가 적었어요<\/small><b>내일 10:00 이몽룡님 — 증권 받았으면 판독까지<\/b><span class="mis-plh">자비스가 짠 오늘 순서 · 2가지<\/span><div class="mis-pl"><button type="button" onclick="HOME_V2\.close\(\);go\('ai_prop'\)"><span class="no">1<\/span><span class="tx"><b>🩺 내일 10:00 이몽룡님<\/b>/.test(t) && /misDid\(3,'d9'\)">✓ 했어요/.test(t),
    '미션 시트 맨 위 「🤖 자비스가 적었어요」 + 자비스가 짠 순서(판 X591) · 그 밑 체크판 칸(✓ 했어요)은 그대로');
  X.g.HOME_V2.mis(0); t = X.els.hv2Sheet.innerHTML;
  is(/<button type="button" onclick="HOME_V2\.crm\('','touch:c1:'\)"><span class="no">1<\/span><span class="tx"><b>📞 홍길동님<\/b><small>30일째<\/small>/.test(t), '걸 분을 누르면 HOME_V2.crm(그분 CRM · 고객 365일 분은 그분 카드)');
  X = mk({ ck: { d4: 1, d5: 1 } }); let h = X.els.hv2.innerHTML;
  is(!/🤖 홍길동님/.test(h) && !/<small class="mis-j">🤖 14:00 임꺽정님/.test(h) && !/class="c6m"/.test(h) && /class="c6f-p[^"]*">\d+ \/ 30P<\/span>/.test(h) && !/이번 달 \d+ \/ 600P/.test(h) && X.g.HOME_V2.misSay(1).t.indexOf('14:00 임꺽정님') === 0,
    '끝난 칸에는 자비스 줄을 안 띄움 · (판 X733) 🤝 약속 줄은 카드에 안 서고 🏆 오늘 점수는 600클럽 줄 한 곳(판 X1007 · 이번 달은 그 줄을 펴면) — 자비스 줄은 시트에 그대로');
  const M = sc.slice(sc.indexOf('  function misTm('), sc.indexOf('  function ckItem('));
  is(M.length > 500 && !/setItem|\.rpc\(|\.from\(|fetch\(|ckToggle|cmLSSet/.test(M), '자비스 줄은 서버를 안 부르고 아무것도 안 저장 — 이미 읽은 줄만');
  is(!/function jvbMis\(/.test(sc) && /if \(k === 'mis'\) return null;/.test(sc) && /var sy = j >= 0 \? T\(function \(\) \{ return misSay\(MIS\[j\]\); \}, null\) : null;/.test(sc) === false, '💬 말풍선은 미션 말을 안 함(판 X1063 B — jvbMis 뺌 · 미션 칸 앞에서도 이분 말로) · 자비스 줄은 미션 시트 · 지금 할 일에 그대로');
  X = mk({ lead: 1, am: 1 }); h = X.els.hv2.innerHTML;
  is(/onclick="teamV2Open\(\)">📊 우리 팀 한눈에[\s\S]{0,40}onclick="amV2Open\(\)">☀️ 팀 아침 점검 · 지점장 체크리스트/.test(h) || /onclick="amV2Open\(\)">☀️ 팀 아침 점검 · 지점장 체크리스트/.test(h), '지점장 — 팀 동그라미 밑 「☀️ 팀 아침 점검 · 지점장 체크리스트」(am-v2.js)');
  X = mk({ lead: 0, am: 1 });
  is(!/amV2Open/.test(X.els.hv2.innerHTML), '설계사 화면에는 안 섬(hwhoCan)');
}

console.log('\n[34] 🤖 자비스가 짠 오늘 순서 · AP 글씨 · 목표 계약금액 · PC 두 줄 (판 X591 · 사장님 말씀 「자비스가 오늘의미션 할일을 세부적으로」)');
{
  const CKI = [['d4', '전화 10통 (하루 목표)', '', '', ''], ['d5', '카톡 10건 (하루 목표)', '', '', ''], ['d6', '통화 결과 입력', 'TA완료·부재·거절·상담', 'DB 통합 CRM', 'crm'], ['d8', '만난 사람 팩트파인딩 저장', '소득·지출·기존보험·걱정', '상담카드', 'fact_find'],
    ['d9', '내일 상담 자료 준비', '증권 받았으면 판독까지', 'AI 제안서', 'ai_prop'], ['d10', 'SNS 1건', '', '', '']];
  const rows = [{ k: 'touch', t: '홍길동', s: '30일째', key: 'touch:c1:' }, { k: 'db', t: '홍길순', s: '', key: 'db:d1:미접촉' }, { k: 'db', t: '홍판서', s: '', key: 'db:d2:미접촉' },
    { k: 'db', t: '변학도', s: '', key: 'db:d4:미접촉' }, { k: 'db', t: '월매', s: '', key: 'db:d5:미접촉' }, { k: 'db', t: '방자', s: '', key: 'db:d6:미접촉' },
    { k: 'appt', t: '임꺽정', s: '14:00 · 순천', key: 'appt:a1' }, { k: 'appt', t: '성춘향', s: '16:30', key: 'appt:a2' }];
  const mk = (o) => {
    o = o || {};
    const X = box({ apex_home_v2: '1' }, '', { rows, hide: o.hide,
      db: [{ id: 'x1', who: 'me', appt: '2026-11-28T10:00:00', name: '이몽룡', region: '여수' }, { id: 'x3', who: 'me', appt: '2026-11-29T09:00:00', name: '변학도' }] });
    Object.assign(X.g, { meV2Open: () => {}, CK_ITEMS: { day: CKI }, hmMsCk: () => (o.ck || {}), hmIsDone: k => (o.done || []).indexOf(k) >= 0, hmQdone: () => false,
      mcalToday: () => (o.day || '2026-11-27') });
    X.g.AR.loaded = true; X.g.AR.calls = [{ w: 'me', d: o.day || '2026-11-27' }, { w: 'me', d: o.day || '2026-11-27' }];
    X.g.HOME_V2.apply(dyn(X));
    return X;
  };
  let X = mk(), P = i => X.g.HOME_V2.misPlan(i), T0 = i => P(i).map(p => p.t);
  const p0 = P(0);
  is(p0.length === 7 && p0[0].t === '📞 홍길동님' && p0[0].s === '30일째' && p0[0].go === "HOME_V2.crm('','touch:c1:')" && p0[4].t === '📞 월매님' && p0[5].t === '나머지 3분' && p0[6].t === '💬 안 받으신 분은 그 자리에서 카톡' && /HOME_V2\.step\(0\)/.test(p0[6].go),
    '📞 전화 · 카톡 — 걸 분 다섯(오늘 챙길 줄 차례 · 누르면 그분 CRM) · 나머지 n분 · 안 받으면 카톡(지금 이분 카드) — ' + T0(0).join(' / '));
  is(JSON.stringify(T0(1)) === JSON.stringify(['🤝 14:00 임꺽정님', '🤝 16:30 성춘향님', '🧭 들고 갈 이번 달 상품']) && /hmDoorGo/.test(P(1)[2].go), '🤝 오늘 약속 — 남은 약속 시각 · 이름 + 들고 갈 상품(상품전략) — ' + T0(1).join(' / '));
  is(JSON.stringify(T0(2)) === JSON.stringify(['✍️ 오늘 건 2통 — 결과 한 줄씩', '📝 임꺽정님 팩트파인딩', '📝 성춘향님 팩트파인딩', '📅 다시 걸 분은 날짜 잡기']) && P(2)[0].s === 'TA완료·부재·거절·상담' && P(2)[1].go === "HOME_V2.close();go('fact_find')",
    '✍️ 기록 — 오늘 건 통수 · 만날 분 팩트파인딩(체크판 d8 설명 · 상담카드로) · 다시 걸 날짜 — ' + T0(2).join(' / '));
  is(JSON.stringify(T0(3)) === JSON.stringify(['🩺 내일 10:00 이몽룡님', '🧭 이번 달 상품 맞춰 보기']) && P(3)[0].go === "HOME_V2.close();go('ai_prop')", '🩺 내일 자료 — 내일 약속(모레는 안 셈) · 체크판 d9 가는 곳(AI 제안서) — ' + T0(3).join(' / '));
  is(T0(4)[0] === '① 주제 하나 고르기' && T0(4).length === 4 && /심의/.test(P(4)[2].s) && mk({ day: '2026-11-25' }).g.HOME_V2.misPlan(4)[0].t === '오늘은 쉬는 날이에요', '📣 SNS — 주제 · 캐러셀 · 심의 받은 문구로 · 댓글 (쉬는 날은 맨 위에 「쉬는 날」)');
  X = mk({ day: '2026-11-29' });
  is(X.g.HOME_V2.misPlan(3)[0].t === '내일 약속 잡기', '내일 약속이 없으면 지어내지 않고 「내일 약속 잡기」');
  X = mk({ hide: 1 });
  is(X.g.HOME_V2.misPlan(0)[0].t === '📞 홍○○님', '🙈 이름 가리기를 따름');
  X = mk(); let h = X.els.hv2.innerHTML;
  const i0 = h.indexOf('class="mis-pl"');
  is(i0 < 0 && MISNOW.test(h) && h.indexOf('class="mis-now"') > h.indexOf('class="mis-r'), '오늘 화면 — 지금 할 미션이 📞 면 세 줄 순서 대신 미션 카드 안 「지금 이분」 카드(판 X592)');
  X = mk({ ck: { d4: 1, d5: 1 }, done: ['appt:a1', 'appt:a2'] }); h = X.els.hv2.innerHTML;
  is(!/<span class="tx"><b>✍️ 오늘 건 2통 — 결과 한 줄씩/.test(h) && /class="c6f-p[^"]*">\d+ \/ 30P<\/span>/.test(h) && !/📞 홍길동님/.test(h) && X.g.HOME_V2.misPlan(2)[0].t === '✍️ 오늘 건 2통 — 결과 한 줄씩',
    '전화 · 약속을 끝내도 ✍️ 기록 세 줄은 카드에 안 펼침(판 X733 · 시트에 그대로) — 🏆 이번 달 600클럽이 그 자리');
  X = mk(); X.g.HOME_V2.mis(1); let t = X.els.hv2Sheet.innerHTML;
  is(/<h1>🤝 오늘 약속<\/h1>/.test(t) && /자비스가 짠 오늘 순서 · 3가지/.test(t) && /onclick="HOME_V2\.misRail\(\)">🤝 지금 이분 카드로/.test(t), '🤝 약속 칸 — 시트로(자비스 순서 + 「지금 이분 카드로」)');
  const M = sc.slice(sc.indexOf('  function misPlan('), sc.indexOf('  function misState('));
  is(M.length > 800 && !/setItem|\.rpc\(|\.from\(|fetch\(|ckToggle|cmLSSet|hmMsDid/.test(M), '자비스 순서는 서버를 안 부르고 아무것도 안 저장 — 이미 읽은 줄만');
  is(/'\.hv2 \.qtop \.sg\{flex:none;font-size:16px;font-weight:800/.test(SRC), '지금 이분 「AP · 만남」 칩 글씨 13px → 16px');
  is(/\(m \? '💰 목표 계약금액 ' \+ m \+ '만원' : '💰 목표 계약금액 \?'\)/.test(SRC) && /님 목표 계약금액', sub: '이분과 목표로 잡은 계약의 월 보험료예요/.test(SRC) && !/금액 \?'/.test(SRC.replace("'💰 목표 계약금액 ?'", '')),
    '「금액 ?」 → 「💰 목표 계약금액」 · 시트 제목도 「목표 계약금액」(칸은 같은 expect_premium)');
  /* 🗜 판 X597 — 예전에는 이 줄의 <b>글자를 그대로</b> 못 박았는데, 접는 문
     (<code>sh ? '' : …</code>)이 들어오자 글자가 달라져 울었습니다. 못 박을 것은 글자가
     아니라 <b>칸이 어느 쪽 기둥에 서는가</b>입니다 — 그것만 봅니다 (8번). */
  /* 👁 판 X1137 — 예전에는 「jvbHtml(); 로 끝난다」 를 걸개로 삼아 글을 떼었는데, 말풍선을 위로
     옮기자 떼어 낸 글이 <b>빈 글</b>이 되어 아래 칸이 통째로 울었습니다. 짓는 줄 전체가 필요한
     것이므로 <b>함수가 닫히는 데까지</b> 뗍니다 (8번 — 꼴이 아니라 지키려는 것). */
  const RET = (SRC.split('\r\n').join('\n').match(/return topHtml\(\)[\s\S]*?\n  \}/) || [''])[0];
  const 기둥 = RET.split('\'</div><div class="hv2-c">\'');
  const 왼 = 기둥[0] || '', 오른 = 기둥[1] || '';
  /* ⚠ <code>part(routeHtml)</code> 는 괄호 없이 넘기는 자리라 <code>routeHtml(</code> 로는
     안 잡힙니다 — 이름만 봅니다 (jvHtml 은 jvbHtml 과 글자가 달라 섞이지 않습니다). */
  const 차례 = (t, ns) => ns.map(n => t.indexOf(n)).every((q, i, a) => q > 0 && (!i || q > a[i - 1]));
  is(기둥.length === 2
    && 차례(왼, ['topHtml', 'whoHtml', 'helloHtml'])
    && 왼.indexOf('<div class="hv2-g"><div class="hv2-c">') > 왼.indexOf('helloHtml(')
    && 왼.indexOf('layCol(LY.L') > 0 && 왼.indexOf('LY.R') < 0
    && 차례(오른, ['layCol(LY.R', 'eveHtml'])   /* 판 X825 — 칸은 오늘 꾸미기(LAY_DEF 기본 = 왼 mis · 오른 mon jv insc week route) · 판 X819 steps · road · menu 는 숨긴 칸 */
    && /var LAY_DEF = \{ L: \['mis'\], R: \['plan'\], off: \['mon', 'insc'/.test(SRC)   /* 판 X1063 — 목표는 단계별 머리 칩 · 상품전략 펼치기는 숨긴 칸 */   /* 판 X1007 — 챙기는 중은 어제 돌아보기 안 · 이번 주 + 오늘 어디로? = plan */
    /* 👁 판 X1137 — 예전에는 맨 끝이 jvbHtml() 인지를 못 박았는데, 뜻은 「떠 있는 바(dockHtml)를
       거뒀다」 하나였습니다. 말풍선은 이제 <b>인사 바로 밑</b>으로 옮겼습니다 — 폰에서 단계별
       숫자를 덮고 있어서입니다. 자리를 재는 쪽은 check-jvbflow 입니다. */
    && /'<\/div><\/div>' \+/.test(RET) && RET.indexOf('dockHtml()') < 0
    && /helloHtml\(L\) \+ jvbHtml\(\)/.test(RET),   /* 판 X1004 떠 있는 바 거둠 · 판 X1137 말풍선은 인사 밑 */
    'PC 두 줄(판 X592) — 인사까지 위 한 줄 · 왼쪽 = 🎯 미션 카드 · 오른쪽 = 목표 · 다섯 걸음 · 챙기는 중(옮길 수 있음) → 🧭 상품전략 ~ ☰ 다른 메뉴');
  is(/@media\(min-width:1101px\)\{\.hv2\{max-width:1180px\}\.hv2 \.hv2-g\{display:grid;grid-template-columns:minmax\(0,1fr\) minmax\(0,1fr\)/.test(SRC), '1101px 이상에서만 두 줄 · 그 밑은 예전처럼 한 줄(560px)');
}

console.log('\n[35] 🎯 미션 + 지금 이분 한 카드 · 📊 이번 달 영업활동 · 이름 = 그분 CRM · 좌우 맞춤 (판 X592)');
{
  const CKI = [['d4', '전화 10통 (하루 목표)', '', '', ''], ['d5', '카톡 10건 (하루 목표)', '', '', ''], ['d6', '통화 결과 입력', '', '', 'crm'], ['d8', '만난 사람 팩트파인딩 저장', '', '', 'fact_find'],
    ['d9', '내일 상담 자료 준비', '', '', 'ai_prop'], ['d10', 'SNS 1건', '', '', '']];
  const rows = [{ k: 'touch', t: '홍길동', s: '30일째', key: 'touch:c1:' }, { k: 'db', t: '이몽룡', s: '', key: 'db:x1:TA', id: 'x1', tk: 'TA' }];
  const log = [];
  const mk = (o) => {
    o = o || {};
    const X = box({ apex_home_v2: '1' }, '', { rows,
      db: [{ id: 'x1', who: 'me', stage: 'TA', appt: '2026-11-28T10:00:00', name: '이몽룡', region: '여수' }, { id: 'x3', who: 'me', stage: 'AP', appt: '2026-11-29T09:00:00', name: '변학도' },
        { id: 'p1', who: 'me', stage: 'PC', name: '홍갑돌', expect: 300000 }, { id: 'c9', who: 'me', stage: 'CS', name: '성춘향' },
        { id: 'w1', who: 'me', stage: '계약완료', cAt: '2026-11-20', name: '월매', contract: 250000 }, { id: 'o1', who: 'p2', stage: 'PC', name: '방자' }] });
    Object.assign(X.g, { meV2Open: () => {}, CK_ITEMS: { day: CKI }, hmMsCk: () => (o.ck || {}), hmIsDone: () => false, hmQdone: () => false, mcalToday: () => '2026-11-27',
      hdbRow: id => X.g.AR.db.filter(r => r.id === id)[0] || null, hdbCan: r => r.who === 'me', hdbOpen: id => log.push(['hdb', id]), hmOpen: k => log.push(['open', k]), hmRtPerson: id => log.push(['rt', id]) });
    X.g.AR.loaded = true;
    X.g.AR.calls = [{ w: 'me', d: '2026-11-27', b: 'x1', r: 'TA완료' }, { w: 'me', d: '2026-11-03', b: 'x1', r: '부재' }, { w: 'me', d: '2026-10-30', b: 'p1', r: '부재' }, { w: 'p2', d: '2026-11-27', b: 'o1', r: '' }];
    X.g.HOME_V2.apply(dyn(X));
    return X;
  };
  let X = mk(), D = X.g.HOME_V2.actData();
  /* 판 X858 — PC 칸 = 청약(PC 홍갑돌 + 옛 뜻 CS 성춘향) · CS 칸 = 계약 뒤(계약완료 월매) · 칸 뜻은 APEX_STAGE.posOf 한 곳 */
  is(D.taN === 2 && D.taP === 1 && D.ap.length === 2 && D.pc.length === 2 && D.cs.length === 1 && D.won.length === 1,
    '영업활동 — TA = 이번 달 내 통화 2통(지난달 · 남의 것 안 셈) · AP = 이번 달로 잡힌 약속 2 · PC = 청약 중 2(옛 CS 포함 · 남의 PC 안 셈) · CS = 계약 뒤 1 · 계약 = 계약일이 이번 달');
  let h = X.els.hv2.innerHTML;
  /* 🧭 판 X1058 — F 사장님 고름 「B · 카드 다섯 · 두 층」: 그 달 영업활동은 따로 줄이 아니라 <b>단계 칸마다 「11월 n」</b>(빼지 않음 · 같은 자 actData) */
  /* 📊 판 X1058 → X1103 — 사장님 말씀 (2026-12-21) 「단계별 클릭하면 총 현재현황 / 이번달현황 <b>그냥 분리해</b>」.
     그 달 영업활동은 이제 단계 칸 안 「N월 n」 이 아니라 <b>아랫줄 다섯 칸</b>(.act.stmmon)에 섭니다.
     ★ 자가 지키려는 것은 <b>그 수가 사라지지 않고 actData 와 같은가</b>이지 「어느 태그에 들어 있나」 가 아닙니다 (8번). */
  const monBlk = h.indexOf('class="act stmmon"') >= 0 ? h.slice(h.indexOf('class="act stmmon"')) : '';
  const mon = ((monBlk.slice(0, monBlk.indexOf('</div></div>') + 1)).match(/<b>(\d+)<\/b>/g) || []).map(x => +x.match(/<b>(\d+)/)[1]);
  is(mon.join(',') === [D.taN, D.ap.length, D.pc.length, D.pdel.length, D.cs.length].join(',') && mon.join(',') === '2,2,2,0,1',
    '그 달 영업활동 다섯 칸 — TA 통화 · AP 약속 · PC 제안·청약 · 증권 전달 · CS (actData 와 같은 수 · 지어내지 않음) ← ' + mon.join(','));
  is(h.indexOf('<small class="mo">') < 0, '단계 칸 안에는 「N월 n」 이 안 섮인다 (한 칸에 수 셋 금지 · 0-1번 · 판 X1103)');
  const a = h.indexOf('class="cms'), b = h.indexOf('class="stm-r'), c = h.indexOf('class="mis-now"'), e = h.indexOf('</div>', h.lastIndexOf('id="hv2Rail"'));
  /* 판 X1015 — 차례가 바뀜: 🏆 600클럽 머리 → 📋 단계 표 → 📊 그 달 영업활동(단계 표 바로 밑 · 사장님 말씀 2026-12-17 「단계별 과 12월 영업활동을 매칭해서 한번에」) → 지금 이분 */
  is(a > 0 && b > 0 && b < h.indexOf('<div class="mis') && c > a && h.indexOf('class="act"') < 0 && h.indexOf('class="c6m"') < 0 && h.indexOf('<div class="mis') < a &&   /* 판 X1063 — 📋 단계별은 600클럽 카드 바로 위(맨 위) */ h.indexOf('class="hv2-c"') < h.indexOf('<div class="mis'), '한 카드 차례(판 X1015) — 🏆 600클럽 머리 → 단계 표 → 바로 밑 📊 영업활동 → 지금 이분 · 영업활동은 빼지 않음(사장님 말씀 2026-12-01 「한눈에 내 활동은 중요하니까」)');
  is(!/class="eve"/.test(h), '🌙 돌아보기 — 미션이 남았으면 안 섬(판 X667)');
  { const Y = mk({ ck: { d4: 1, d5: 1, d6: 1, d8: 1, d9: 1, d10: 1 } }); Y.g.hmSteps = () => []; Y.g.HOME_V2.paint(); const hy = Y.els.hv2.innerHTML;
    is(/class="mis-ok">[^<]*<\/div><button type="button" class="eve"/.test(hy) && hy.split('class="eve"').length === 2, '🌙 미션을 다 끝내면 돌아보기가 「미션 완료」 바로 밑 그 자리에 한 번 ← ' + (hy.split('class="eve"').length - 1) + '번'); }
  X.g.HOME_V2.act('ta'); let t = X.els.hv2Sheet.innerHTML;
  is(/📞 11월 TA — 통화 2통/.test(t) && /onclick="HOME_V2\.crm\('x1',''\)"/.test(t) && /이몽룡님/.test(t) && /2통 · 마지막 11\/27 TA완료 · 지금 TA/.test(t) && !/방자/.test(t), 'TA 칸 → 이번 달 건 분 명단 · 이름을 누르면 그분 CRM');
  X.g.HOME_V2.act('cs'); t = X.els.hv2Sheet.innerHTML;
  is(/CS — 증권전달 · 관리 · 청구 1명/.test(t) && /월매님/.test(t) && !/성춘향님/.test(t), 'CS 칸 → 계약 뒤(증권전달 · 관리 · 청구) 분 · 청약 중인 분은 없음 (판 X858 · X950)');
  X.g.HOME_V2.act('pc'); t = X.els.hv2Sheet.innerHTML;
  is(/PC — 지금 제안·청약 중 2명/.test(t) && /홍갑돌님/.test(t) && /성춘향님/.test(t) && /목표 계약금액 30만원/.test(t) && /✓ 계약 11\/20 · 25만원/.test(t) && !/방자/.test(t), 'PC 칸 → 지금 청약 중(옛 뜻 CS 포함) · 목표 계약금액 · 이번 달 계약은 맨 아래 (판 X858)');
  /* 판 X609 — 고객 한 경로 ③: 배정 DB 분 = 앱의 고객 창 하나(cshOpen) · 고객 365일 분 = hmOpen · 줄을 못 읽었으면 예전 길 */
  X.g.cshOpen = (c, id) => log.push(['csh', id]);
  log.length = 0; X.g.HOME_V2.crm('x1', 'db:x1:TA'); X.g.HOME_V2.crm('o1', 'db:o1:PC'); X.g.HOME_V2.crm('', 'touch:c1:'); X.g.HOME_V2.crm('zz', '');
  is(JSON.stringify(log) === JSON.stringify([['csh', 'x1'], ['csh', 'o1'], ['open', 'touch:c1:'], ['rt', 'zz']]),
    '이름 → 배정 DB 분은 앱의 고객 창(cshOpen · 판 X609 — 이어진 분은 고객 창 · 아직이면 빠른 창) · 고객 365일 분은 hmOpen · 못 읽은 줄은 hmRtPerson — ' + JSON.stringify(log));
  delete X.g.cshOpen; log.length = 0; X.g.HOME_V2.crm('x1', 'db:x1:TA');
  is(JSON.stringify(log) === JSON.stringify([['open', 'db:x1:TA']]), '고객 창 함수가 없는 판이면 예전 길(hmOpen) — ' + JSON.stringify(log));
  is(!/apexCrmSide|function crmSide|function crmOk/.test(SRC), 'DB 통합 CRM 옆창으로 보내던 길(crmSide · 판 X594)은 거둠 — 이름은 한 길');
  is(/<span class="nm" role="button" onclick="HOME_V2\.crm\('x1','db:x1:TA'\)">이몽룡님/.test(h), '지금 이분 카드 이름 → HOME_V2.crm(그분 id)');
  is((SRC.match(/hmRtPerson\(/g) || []).length === 2 && /'💬 카톡 보내기'/.test(SRC) && !/HOME_V2\.close\(\);hmRtPerson\(\\'' \+ Q\((x|r|a|n)\.id\)/.test(SRC),
    '지역 동선 · 챙기는 중 · 단계 시트의 이름도 HOME_V2.crm(남은 hmRtPerson = 카톡 보내기 · 되돌아가는 길)');
  const BL = sc.slice(sc.indexOf('  function bal() {'), sc.indexOf('  function fallback('));
  is(BL.length > 300 && /innerWidth >= 1101/.test(BL) && /data-mv/.test(BL) && !/setItem|\.rpc\(|\.from\(|fetch\(/.test(BL), '⚖️ 좌우 맞춤 — 넓은 화면에서만 · 오른쪽 위 칸을 옮기고 짧은 쪽을 늘림 · 저장 없음');
  const AC = sc.slice(sc.indexOf('  function actData() {'), sc.indexOf('  function misPlan('));
  is(AC.length > 500 && !/setItem|\.rpc\(|\.from\(|fetch\(|insert|update\(/.test(AC), '영업활동은 이미 읽은 줄만 — 서버 · 저장 없음');
}

console.log('\n[X658] 🗂 접힌 줄 · 🗺 동네를 고르면 다섯 분 + 동선 (사장님 말씀 2026-12-01 「안봐도 되는것들은 접어줘」 · 「지역을 선택하면 추천 5명 … 동선까지」)');
{
  const DB3 = ['홍길동', '홍길순', '홍갑돌', '홍말순', '홍철호', '홍기동', '홍정돌'].map((n, i) => ({ id: 's' + i, who: 'me', name: n, region: i % 2 ? '순천시' : '순천', dong: '조례동', stage: ['AP', 'PC', 'TA', '미접촉', '미접촉', '부재', 'CS'][i], days: i }))
    .concat([{ id: 'y1', who: 'me', name: '임꺽정', region: '여수시', dong: '학동', stage: 'TA', days: 3 }, { id: 'y2', who: 'me', name: '임순이', region: '여수', dong: '', stage: '미접촉', days: 1 }]);
  const GEO3 = DB3.map((r, i) => ({ id: r.id, lat: 34.9 + i / 200, lng: 127.5 + (i % 3) / 100 }));
  const LAYI = JSON.stringify({ L: ['mis'], R: ['mon', 'plan', 'insc'], off: ['steps', 'road', 'menu'] });   /* 판 X1063 — 상품전략 · 목표 칸은 기본 숨김 · 접기를 재려고 보이게 한 화면 */
  let X = box({ apex_home_v2: '1', apex_hv2_lay1: LAYI }, '', { appts: [], db: DB3, geo: GEO3 });
  X.g.HOME_V2.apply(dyn(X)); let h = X.els.hv2.innerHTML;
  const FZ = ['insc', 'plan', 'week', 'route'];   /* 판 X1007 — 📅 오늘 일정 · 동선(plan) 안에 이번 주 · 오늘 어디로? 두 칸 */
  /* 판 X819 — 사장님 말씀 (2026-12-11) 「3개는 펼치기 버튼을 제대로 만든뒤」 → 남은 셋은 처음엔 접힘 + 「펼치기 ▾」 알약 단추 */
  is(FZ.every(k => new RegExp('class="hv2-f" data-f="' + k + '"').test(h)) && !/data-f="(steps|road)"/.test(h) && (h.match(/<span class="ar">펼치기 ▾<\/span>/g) || []).length === 4 && /\.hv2 \.hv2-f:not\(\.on\)>\.hv2-fb\{display:none\}/.test(SRC) && /\.hv2 \.hv2-fh \.ar\{[^}]*height:36px[^}]*background:var\(--blue-l\)/.test(SRC),
    '남은 접기 셋(상품전략 · 이번 주 · 오늘 어디로?) — 처음엔 접힘 · 오른쪽 「펼치기 ▾」 단추(36px 알약 · 줄 전체도 눌림)');
  is(/class="mon"/.test(h) && h.indexOf('class="jv"') > 0 && h.indexOf('class="eve"') > 0 && !/data-f="(mon|jv|eve|menu)"/.test(h),
    '이미 한 줄짜리(목표 · 챙기는 중 · 돌아보기 · 다른 메뉴)는 안 접음');
  is(/<b>이번 주<\/b><small>[^<]+<\/small>/.test(h) && /<b>이번 달 상품전략<\/b><small>[^<]*갈래/.test(h) && /<b>오늘 어디로\?<\/b><small>[^<]+<\/small>/.test(h),
    '접힌 줄에도 한 줄 요약 — 안 펴도 무엇이 있는지 앎');
  is(/<b>오늘 어디로\?<\/b><small>순천\S* 5분 · 가까운 차례로/.test(h) && /들를 분 5명/.test(h), '들를 분은 다섯 — 동네가 가장 많은 순천(「순천」 · 「순천시」 한 동네)');
  is((h.split('class="list rt5">')[1] || '').split('HOME_V2.crm(').length - 1 >= 5 && h.indexOf('class="rtpk"') < h.indexOf('class="rtc"') && h.indexOf('class="rtc"') < h.indexOf('class="list rt5"'),
    '펼친 줄 안 차례 — 「어느 동네로 가세요?」 단추 → 동선 그림 → 다섯 분 명단(누르면 그분 고객 창)');
  is(/class="on" onclick="HOME_V2\.rtPick\('순천',0\)">순천 7<\/button>/.test(h) && /onclick="HOME_V2\.rtPick\('여수',0\)">여수 2<\/button>/.test(h) && h.indexOf('📅 약속 동선') < 0,
    '「어느 동네로 가세요?」 — 내 배정 DB 에 실제로 있는 동네 · 사람 수 단추(약속 없는 날엔 약속 단추 없음)');
  X.g.HOME_V2.rtPick('여수', 0); h = X.els.hv2.innerHTML;
  is(/<b>오늘 어디로\?<\/b><small>여수\S* 2분/.test(h) && /class="hv2-f on" data-f="route"/.test(h) && /추천 동선 여수/.test(h) && /class="on" onclick="HOME_V2\.rtPick\('여수',0\)"/.test(h) && /임꺽정/.test(h),
    '여수를 누르면 — 그 동네 분들로 동선을 다시 짜고, 그 줄은 펴진 채로');
  X.g.HOME_V2.route(); let s9 = (X.els.hv2Sheet || {}).innerHTML || '';
  is(/어느 동네로 가세요\?/.test(s9) && /rtPick\('순천',1\)/.test(s9) && /추천 동선/.test(s9), '동선 시트에도 같은 동네 단추(누르면 시트도 그 동네로)');
  X.g.HOME_V2.fold('week');
  is(/"week":1/.test(X.store.apex_hv2_open3 || '') && (X.g.HOME_V2.paint(), /class="hv2-f on" data-f="week"/.test(X.els.hv2.innerHTML) && /data-f="week"><button[^>]*aria-expanded="true"[\s\S]{0,400}?<span class="ar">접기 ▴<\/span>/.test(X.els.hv2.innerHTML)), '편 줄은 이 기기에 남음(apex_hv2_open3) — 다시 그려도 펴진 채 · 단추는 「접기 ▴」');
  X.g.HOME_V2.fold('week');
  is(!/"week"/.test(X.store.apex_hv2_open3 || '') && (X.g.HOME_V2.paint(), /class="hv2-f" data-f="week"/.test(X.els.hv2.innerHTML)), '다시 누르면 접힘');
  { const Y = box({ apex_home_v2: '1', apex_hv2_lay1: LAYI, apex_hv2_open: '{"week":1}', apex_hv2_shut: '{}' }, '', { appts: [], db: DB3, geo: GEO3 }); Y.g.HOME_V2.apply(dyn(Y));
    is(FZ.every(k => new RegExp('class="hv2-f" data-f="' + k + '"').test(Y.els.hv2.innerHTML)), '예전 두 표(apex_hv2_open · apex_hv2_shut)가 남은 기기도 처음엔 접힘 — 예전 표는 안 읽음'); }
  X = box({ apex_home_v2: '1' }, '', { appts: [{ id: 'a1' }, { id: 'a2' }], db: DB3, geo: GEO3.concat([{ id: 'a1', lat: 34.95, lng: 127.49 }, { id: 'a2', lat: 34.95, lng: 127.58 }]) });
  X.g.HOME_V2.apply(dyn(X)); h = X.els.hv2.innerHTML;
  is(/class="on" onclick="HOME_V2\.rtPick\('',0\)">📅 약속 동선/.test(h) && /<b>오늘 어디로\?<\/b><small>약속 2곳/.test(h), '약속이 있는 날 — 맨 앞 「📅 약속 동선」 이 골라져 있고 요약은 약속');
  X.g.HOME_V2.rtPick('순천', 0); h = X.els.hv2.innerHTML;
  is(/추천 동선 순천/.test(h) && !/<small>약속 2곳/.test(h), '약속이 있어도 동네를 고르면 그 동네 다섯 분');
  X.g.HOME_V2.rtPick('', 0); h = X.els.hv2.innerHTML;
  is(/<small>약속 2곳/.test(h), '「📅 약속 동선」 을 누르면 약속 동선으로 돌아옴');
  is(!/RT_PICK[^;\n]*setItem|setItem\([^)]*RT_PICK/.test(SRC), '고른 동네는 저장 안 함(이 화면이 떠 있는 동안만)');
  /* 🌱 가벼운 것부터 (사장님 말씀 2026-12-01 「가볍게 시작할수 있는것부터 따라가게 해주고」) */
  const RW = [
    { k: 'db', tk: '미접촉', t: '홍길동', s: '아직 한 번도 안 걸었습니다', key: 'db:w1:미접촉', id: 'w1' },
    { k: 'db', tk: 'TA', t: '홍길순', s: '사흘째 연락 없음', key: 'db:w2:TA', id: 'w2' },
    { k: 'touch', t: '홍갑돌', s: '30일째 — 안부', key: 'touch:w3:' },
    { k: 'db', tk: '부재', t: '홍말순', s: '부재 1번', key: 'db:w4:부재', id: 'w4' },
    { k: 'touch', t: '홍철호', s: '생일 지남', key: 'touch:w5:' }
  ];
  X = box({ apex_home_v2: '1' }, '', { rows: RW });
  X.g.HOME_V2.apply(dyn(X)); h = X.els.hv2.innerHTML;
  const 카드차례 = (h.match(/<div class="qc[^"]*" data-i="\d+"[^>]*>[\s\S]*?class="nm"[^>]*>([^<]+)님/g) || []).map(x => x.replace(/[\s\S]*>([^<]+)님$/, '$1'));
  is(카드차례.join(',') === '홍갑돌,홍철호,홍길순,홍길동,홍말순',
    '지금 이분 — 카톡 한 통(안부) → 아는 분(TA) → 처음 거는 분(미접촉 · 부재) · 같은 무게 안은 원래 차례 ← ' + 카드차례.join(','));
  is(/· 가벼운 분부터/.test(h) && /class="qnv"/.test(h), '머리에 「가벼운 분부터」 — 왜 이 차례인지 한 마디 · ◀ ▶ (판 X1058 D)');
  is(RW.length === 5 && 카드차례.length === 5, '누가 서는지 · 몇 분인지는 그대로(차례만 바꿈)');
  /* ⚠ 2026-12-01 (판 X665) — 여기가 <b>부름 횟수를 4로 못 박고</b> 있었습니다. 뜻은
     「줄 세우는 자가 <b>하나</b>이고 그 셋이 다 그것을 부른다」 인데, 재는 것은 철자(횟수)
     였습니다. 그래서 단계별 미션이 <b>좁힌 줄도 같은 차례로</b> 세우려고 lightOrd 를 한 번
     더 부르자, 뜻을 지키는 고침인데도 빨간불이 켜졌습니다 — 헛것을 잡는 자는 안 잡는 자보다
     나쁩니다 (8번). 이제 <b>뜻으로</b> 봅니다: 선언이 하나인가 · 그 세 자리가 <b>저마다</b>
     부르나. 새 자리가 늘어도 안 울고, 세 자리 중 하나가 손으로 줄을 세우면 그대로 웁니다. */
  var LO1 = (SRC.match(/function lightOrd\(/g) || []).length;
  var LO3 = ['return lightOrd((T(function () { return g.hmLeft();',
             'var L = lightOrd((T(function () { return g.hmLeft();',
             'var list = lightOrd((L && L.list) || []), all ='].filter(function (t) { return SRC.indexOf(t) >= 0; });
  is(LO1 === 1 && LO3.length === 3,
    '카드 · 📞 미션 줄 · 자비스 순서가 같은 차례 한 곳(lightOrd) — 선언 ' + LO1 + '곳 · 부르는 세 자리 ' + LO3.length + '/3');
}

console.log('\n[X668] 🛰 챙기는 중은 미션 카드 안 맨 아래 (사장님 고름 2026-12-01 「챙기는 중 → 미션 안으로」)');
{
  const CKI = [['d4', '전화 10통', '', '', ''], ['d5', '카톡 10건', '', '', ''], ['d6', '통화 결과 입력', '', '', 'crm'], ['d8', '팩트파인딩', '', '', 'fact_find'], ['d9', '내일 자료', '', '', 'ai_prop'], ['d10', 'SNS 1건', '', '', '']];
  const X = box({ apex_home_v2: '1' }, '', { db: [{ id: 'x1', who: 'me', stage: 'TA', name: '이몽룡' }] });
  Object.assign(X.g, { CK_ITEMS: { day: CKI }, hmMsCk: () => ({}), hmIsDone: () => false, hmQdone: () => false, mcalToday: () => '2026-11-27' }); X.g.AR.loaded = true;
  X.g.HOME_V2.apply(dyn(X)); const h = X.els.hv2.innerHTML;
  const cut = h.indexOf('</div><div class="hv2-c">', h.indexOf('class="mis"'));
  const jvAt = h.indexOf('class="jv"');
  is(/class="mis"/.test(h) && (h.match(/class="jv"/g) || []).length === 1 && jvAt > h.indexOf('class="yrv') && h.indexOf('class="yrv') >= 0 && jvAt < h.indexOf('class="mis"'),
    '챙기는 중이 <b>한 번만</b> · 맨 위 🤖 어제 돌아보기 카드 맨 아래(판 X1007 — 자비스 칸 하나)');
  /* 📊 판 X1103 — 그 달 영업활동은 <b>단계 줄 바로 밑 · 지금 이분 위</b>에 따로 한 줄로 섭니다(칸 안이 아니라).
     자리는 그대로 재되 「어떤 태그로 있나」 가 아니라 <b>그 줄이 거기 있나</b> 를 봅니다. */
  { const mo = h.indexOf('class="act stmmon"'); is(mo > 0 && mo > h.indexOf('class="stm-r') && mo < h.indexOf('class="mis-now"') && (cut < 0 || mo < cut), '📊 그 달 영업활동은 미션 카드 안 그대로(빼지 않음 · 단계 줄 밑 · 지금 이분 위 · 판 X1103)'); }
  is(/\(part\(yrvHtml\) \|\| \(yrvSeen\(\) \? '' : layMb\(part\(jvHtml\)\)\)\)/.test(SRC),
    '어제 돌아보기를 못 세우는 판이면 🛰 챙기는 중이 혼자라도 섬 — 길은 안 지움 (판 X1007) · 봤으면 인사 줄 「🤖 어제 ›」 단추 안(판 X1058)');
}

console.log('\n[X676] ⚠ 고객 정보 정리 안 됨 — 자비스 알람 (사장님 말씀 2026-12-02 「자비스가 수집하는 내용 제대로 수집해 · 안된다면 고객정보 정리가 안되었다고 알람」)');
{
  const DBG = [
    { id: 'g1', who: 'me', name: '김하나', stage: '미접촉', phone: '' },                   /* 📵 */
    { id: 'g2', who: 'me', name: '김두리', stage: 'TA', phone: '010-1234-5678' },           /* 정상 */
    { id: 'g3', who: 'me', name: '김세나', stage: 'AP', phone: '010', appt: '', region: '순천' },   /* 📅 */
    { id: 'g4', who: 'me', name: '김네나', stage: '계약완료', cAt: '', pAt: '' },          /* 📜 */
    { id: 'g5', who: 'me', name: '김다섯', stage: 'PC', region: '', dong: '' },            /* 🏘 */
    { id: 'g6', who: 'me', name: '(이름 없음)', stage: 'CS', region: '여수' },             /* 🪪 */
    { id: 'g7', who: 'me', name: '김닫힘', stage: '부재', phone: '', closed: '번호 오류' }, /* 닫힌 분 — 안 셈 */
    { id: 'g8', who: 'me', name: '김거절', stage: '거절', phone: '' },                      /* 거절 — 안 셈 */
    { id: 'g9', who: 'you', name: '남의분', stage: '미접촉', phone: '' },                   /* 남의 분 — 안 셈 */
    { id: 'g10', who: 'me', name: '김열', stage: 'AP', phone: '010', appt: '2026-12-03 14:00', region: '순천', cAt: '' }   /* 정상 */
  ];
  let X = box({ apex_home_v2: '1' }, '', { db: DBG });
  X.g.HOME_V2.apply(dyn(X)); let h = X.els.hv2.innerHTML;
  const G = X.g.HOME_V2.gaps();
  is(G.st === 'ok' && G.n === 5 && G.G.map(q => q.k + ':' + q.L.map(r => r.id).join('+')).join(',') === 'phone:g1,appt:g3,cat:g4,dong:g5,name:g6',
    '빈칸 다섯 갈래(번호 · 약속 날짜 · 계약일 · 동네 · 이름) — 닫힌 분 · 거절 · 남의 분은 안 셈 ← ' + G.G.map(q => q.k + ':' + q.L.map(r => r.id).join('+')).join(','));
  is(/<b>자비스가 챙기는 중<\/b><em class="jv-gap">⚠ 고객 정보 정리 안 됨 5명 — 자비스가 못 챙겨요<\/em>/.test(h) && !/오늘은 다 챙겼어요/.test((h.split('class="jv"')[1] || '').split('</button>')[0]), '🛰 챙기는 중 줄에 빨간 한 줄 「고객 정보 정리 안 됨 5명」 · 그때는 「다 챙겼어요」 라고 안 함');
  /* 🤖 판 X1007 — 같은 경고가 네 곳(단계별 · 600클럽 · 챙기는 중 · 말풍선)에 섰던 것을 한 곳(🛰 챙기는 중 줄 · 맨 위 어제 돌아보기 카드)으로.
     지키는 것: 빈칸은 <b>한 번은 꼭</b> 보이고 · 누르면 무엇이 몇 명 비었는지 · 「정리하기」 길이 남음 */
  is(!/고객 정보 정리가 안 됐어요/.test((h.split('id="hv2Jvb"')[1] || '')) && (h.match(/고객 정보 정리 안 됨/g) || []).length === 1 && /class="yrv[\s\S]*class="jv-gap"/.test(h),
    '빈칸 경고는 한 곳 — 맨 위 어제 돌아보기 안 🛰 챙기는 중 줄(말풍선은 칸을 따라 한 줄 · 판 X1007)');
  X.g.HOME_V2.jv(); const jsh = (X.els.hv2Sheet || {}).innerHTML || '';
  is(/전화번호 없음/.test(jsh) && /HOME_V2\.jvGap\(\)|hv2JvGap|jvgap/.test(jsh), '챙기는 중을 누르면 무엇이 몇 명 비었나 · 정리하는 길(시트 맨 위 정리 칸)');
  X.g.HOME_V2.jvGap(); let t = (X.els.hv2Sheet || {}).innerHTML || ''; h = X.els.hv2.innerHTML;
  is(/id="hv2Gap"/.test(t) && t.indexOf('id="hv2Gap"') < t.indexOf('<h2>오늘') && /📵 전화번호 없음 <small>1명 · 📞 전화 · 카톡 미션에서 걸 수가 없어요/.test(t) && /HOME_V2\.crm\(\\?'g1\\?',\\?'\\?'\)/.test(t.replace(/&#39;/g, "'")),
    '「정리하기」 → 자비스 시트 맨 위에 빈칸 갈래 · 이름을 누르면 그분 고객 창(채우는 곳)');
  X.g.HOME_V2.paint(); h = X.els.hv2.innerHTML;
  is(!/⚠ 고객 정보 정리가 안 됐어요/.test(h) && /jv-gap/.test(h), '한 번 보면 말풍선은 예전 말로(이 화면 동안 · 저장 안 함)');
  /* 다 채운 분만 — 알림 없음 */
  X = box({ apex_home_v2: '1' }, '', { db: [DBG[1], DBG[9]] }); X.g.HOME_V2.apply(dyn(X)); h = X.els.hv2.innerHTML;
  is(X.g.HOME_V2.gaps().n === 0 && !/jv-gap/.test(h) && !/고객 정보 정리/.test(h), '빈칸이 없으면 알림 없음(지어내지 않음)');
  /* 못 읽었을 때 — 「다 챙겼어요」 라고 하지 않음 */
  X = box({ apex_home_v2: '1' }, '', {}); X.g.AR = { db: null, err: '네트워크 오류' }; X.g.HOME_V2.apply(dyn(X)); h = X.els.hv2.innerHTML;
  is(/⚠ 고객 정보를 못 읽었어요/.test(h) && !/오늘은 다 챙겼어요/.test((h.split('class="jv"')[1] || '').split('</button>')[0]), '배정 DB 를 못 읽었으면 「못 읽었어요」 — 「다 챙겼어요」 라고 안 함');
  X.g.HOME_V2.jv(); t = (X.els.hv2Sheet || {}).innerHTML || '';
  is(/네트워크 오류/.test(t) && /arLoad\(true\)/.test(t), '시트 맨 위 「못 읽었어요」 + 다시 불러오기');
  X = box({ apex_home_v2: '1' }, '', {}); X.g.AR = { db: null }; X.g.HOME_V2.apply(dyn(X)); h = X.els.hv2.innerHTML;
  is(/고객 정보를 읽는 중…/.test(h) && !/오늘은 다 챙겼어요/.test((h.split('class="jv"')[1] || '').split('</button>')[0]), '읽는 중이면 「읽는 중…」 — 「다 챙겼어요」 라고 안 함');
  is(!/GAP[^\n]*setItem|gapSeen[^\n]*setItem/.test(SRC), '알림은 저장 안 함 · 새 서버 부름 없음(위 [6] 이 같이 잼)');
}

console.log('\n[X682] 👵 기고객도 빈칸 알림 (사장님 고름 2026-12-02 「기고객도 빈칸 알림」)');
{
  const OK = { id: 'g2', who: 'me', name: '김두리', stage: 'TA', phone: '010-1234-5678' };
  const CL = [
    { id: 'c1', advisor_id: 'me', name_masked: '홍순자', phone: '', birth_year: null },        /* 📵 · 🎂 */
    { id: 'c2', advisor_id: 'me', name_masked: '홍영감', phone: '010-2222-3333', birth_year: 1950 },   /* 🗓 기록 없음 */
    { id: 'c3', advisor_id: 'me', name_masked: '홍옛날' },                                         /* 옛 서버 — 칸이 없음 = 모름 */
    { id: 'c4', advisor_id: 'you', name_masked: '남의분', phone: '', birth_year: null },        /* 남의 고객 */
    { id: 'c5', advisor_id: 'me', name_masked: '홍번호', phone: '', birth_year: 1970 }          /* 고객 창 번호는 없지만 CM_BASE 번호 있음 */
  ];
  const put = (X, osc) => Object.assign(X.g, { OSC: osc, CM_BASE: { c5: { ph: '010-5555-6666' } }, cmName: c => c.name_masked,
    mcalMine: L => L.filter(x => !x.who || x.who === 'me'), hmQPromise: () => [{ id: 'c2', pk: 'never' }, { id: 'c1', pk: 'over' }],
    osOpenClient: () => {} });
  let X = box({ apex_home_v2: '1' }, '', { db: [OK] }); put(X, { loaded: true, list: CL });
  X.g.HOME_V2.apply(dyn(X)); let h = X.els.hv2.innerHTML;
  const G = X.g.HOME_V2.gaps(), sig = G.G.map(q => q.k + ':' + q.L.map(r => r.id).join('+')).join(',');
  is(G.n === 2 && sig === 'cphone:c1,cby:c1,cnever:c2', '기고객 세 갈래(번호 · 출생년도 · 연락 기록) — 옛 서버 칸 없음 · 남의 고객 · CM_BASE 번호 있는 분은 안 셈 ← ' + sig + ' · ' + G.n + '명');
  is(/⚠ 고객 정보 정리 안 됨 2명/.test(h) && (X.g.HOME_V2.jv(), /기고객 번호 없음/.test((X.els.hv2Sheet || {}).innerHTML || '')), '챙기는 중 빨간 줄 · 누르면 시트에 기고객도 같이 (판 X1007 — 말풍선은 한 줄만)');
  X.g.HOME_V2.jvGap(); let t = ((X.els.hv2Sheet || {}).innerHTML || '').replace(/&#39;/g, "'");
  is(/📵 기고객 번호 없음 <small>1명/.test(t) && /<span class="gpw">기고객<\/span> 홍순자님/.test(t) && /osOpenClient\(\\?'c1\\?'\)/.test(t) && !/HOME_V2\.crm\(\\?'c1/.test(t),
    '시트 — 기고객 줄은 「기고객」 딱지 · 누르면 그분 고객 창(osOpenClient · 배정 DB 창 아님)');
  X = box({ apex_home_v2: '1' }, '', { db: [OK] }); put(X, { loaded: false, list: null });
  X.g.HOME_V2.apply(dyn(X));
  is(X.g.HOME_V2.gaps().n === 0 && X.g.HOME_V2.gaps().G.length === 0, '명단을 아직 못 읽었으면 기고객 갈래는 안 섬(모름 · 지어내지 않음)');
  X = box({ apex_home_v2: '1' }, '', { db: [OK] }); put(X, { loaded: true, err: '네트워크 오류', list: [] });
  X.g.HOME_V2.apply(dyn(X)); X.g.HOME_V2.jv(); t = (X.els.hv2Sheet || {}).innerHTML || '';
  is(/고객 365일 명단을 못 읽었어요/.test(t) && /기고객 빈칸은 못 셌어요/.test(t), '명단을 못 읽었으면 시트에 그렇다고 한 줄');
}

console.log('\n[X683] 📋 빈칸을 단계별로 가름 — 「지금 이분」 에 연결 (사장님 말씀 2026-12-02 「이걸 분류해서 오늘 할일에 띄어서 연결하고 싶은데 오늘이분? 거기에 맞추어서」)');
{
  const DBQ = [
    { id: 'q1', who: 'me', name: '김하나', stage: '미접촉', phone: '' },                                 /* ☎️ TA · 📵 */
    { id: 'q2', who: 'me', name: '김두리', stage: 'TA', phone: '010-1234-5678' },                       /* 정상 */
    { id: 'q3', who: 'me', name: '김세나', stage: 'AP', phone: '010', appt: '', region: '', dong: '' }, /* 🤝 AP · 📅 + 🏘 (한 분) */
    { id: 'q4', who: 'me', name: '김네나', stage: '계약완료', cAt: '', pAt: '' },                      /* 📜 증권전달 · 📜 */
    { id: 'q5', who: 'me', name: '김다섯', stage: 'PC', region: '', dong: '' }                          /* 📝 PC · 🏘 */
  ];
  const CL = [{ id: 'c1', advisor_id: 'me', name_masked: '홍순자', phone: '', birth_year: 1950 }];    /* ✍️ CS · 기고객 📵 */
  const put = (X) => { X.g.AR.loaded = true; X.g.AR.calls = []; Object.assign(X.g, { OSC: { loaded: true, list: CL }, CM_BASE: {}, cmName: c => c.name_masked,
    mcalMine: L => L, hmQPromise: () => [], osOpenClient: () => {}, msN: () => 10,
    CK_ITEMS: { day: [['d4', '전화 10통', '', '', ''], ['d6', '통화 결과', '', '', ''], ['d9', '내일 자료', '', '', ''], ['d10', 'SNS', '', '', '']] } }); };   /* 미션 카드가 서야 📋 단계별이 섬 */
  let X = box({ apex_home_v2: '1' }, '', { db: DBQ }); put(X);
  X.g.HOME_V2.apply(dyn(X)); let h = X.els.hv2.innerHTML;
  const chip = k => ((h.split('<div class="stm-r">')[1] || '').split('</button>').filter(b => b.indexOf(k) >= 0)[0] || '');
  /* 판 X1007 — 단계 칸 · 단계별 머리의 빈칸 표시는 거둠(빈칸은 어제 돌아보기 🛰 줄 한 곳) · 세는 자(stmGap)와 그 단계 한 판(stmPop)은 그대로 */
  is(!/⚠ 빈칸/.test(h.split('<div class="stm-r">')[1] || '') && !/정보 빈칸 \d+분/.test(h.split('class="stm-h"')[1] || '') && ['TA', 'AP', 'PC', 'CS'].every(k => X.g.HOME_V2.gaps().G.length >= 0) && /function stmGap\(k\)/.test(SRC),
    '단계 칸 · 단계별 머리엔 빈칸 수를 또 안 적음 — 세는 자(stmGap)는 그대로');
  X.g.HOME_V2.stm('ap'); h = X.els.hv2.innerHTML;
  const gb = (h.split('id="hv2StmGap"')[1] || '').split('<div class="stmL')[0] || '';
  is(/AP 고객 정보 빈칸 1분/.test(gb) && /김세나님/.test(gb) && /📅 약속 날짜 없음 · 🏘 동네 없음/.test(gb) && !/김하나|김다섯|홍순자/.test(gb),
    'AP 를 누르면 「지금 이분」 밑에 그 단계 빈칸만 · 한 분이 두 칸 비면 한 줄에 둘 다');
  is(/HOME_V2\.crm\(\\?'q3\\?'/.test(gb.replace(/&#39;/g, "'")), '이름을 누르면 그분 고객 창(채우는 곳)');
  X.g.HOME_V2.stm('cs'); h = X.els.hv2.innerHTML;
  is(/홍순자님/.test(h) && /osOpenClient\(\\?'c1/.test(h.replace(/&#39;/g, "'")), 'CS 를 누르면 기고객 빈칸도 · 누르면 고객 365일 창');
  X.g.HOME_V2.jvGap(); let t = ((X.els.hv2Sheet || {}).innerHTML || '').replace(/&#39;/g, "'");
  is(/class="gpk"/.test(t) && /HOME_V2\.stmGo\(\\?'ta\\?'\)">☎️ TA 1/.test(t) && /HOME_V2\.stmGo\(\\?'pdel\\?'\)">📜 증권전달 1/.test(t) && /stmGo\(\\?'cs\\?'\)">✍️ CS 1/.test(t),
    '자비스 시트 빈칸 묶음에 「오늘 단계별로」 칩 — 누르면 그 단계 지금 이분으로');
  X.g.HOME_V2.stmGo('pdel'); X.g.HOME_V2.stmGo('pdel'); h = X.els.hv2.innerHTML;
  is(/증권전달 고객 정보 빈칸 1분/.test(h) && /김네나님/.test(h), '칩은 눌러도 다시 눌러도 그 단계로(되풀어지지 않음)');
  X = box({ apex_home_v2: '1' }, '', { db: [DBQ[1]] }); put(X); X.g.OSC.list = [];
  X.g.HOME_V2.apply(dyn(X)); h = X.els.hv2.innerHTML;
  is(!/⚠ 빈칸|정보 빈칸/.test(h), '빈칸이 없으면 단계 칸에도 안 붙음(지어내지 않음)');
  is(/function stmGap\(k\) \{ return gapWho\(/.test(SRC) && /function gapWho\(pick\) \{\s*var Gp = T\(jvGaps/.test(SRC) && !/setItem/.test(SRC.slice(SRC.indexOf('function stmKeyOf'), SRC.indexOf('function stmGapHtml'))),
    '세는 자는 jvGaps 하나(새로 안 셈) · 저장 없음');
}

console.log('\n[X685] 🎯 빈칸을 미션 할 일에도 (사장님 고름 2026-12-02 「빈칸을 미션 할 일에도」)');
{
  const DBQ = [
    { id: 'q1', who: 'me', name: '김하나', stage: '미접촉', phone: '' },                                 /* 📞 · 📵 */
    { id: 'q2', who: 'me', name: '김두리', stage: 'TA', phone: '010-1234-5678' },                       /* 정상 */
    { id: 'q3', who: 'me', name: '김세나', stage: 'AP', phone: '010', appt: '', region: '', dong: '' }, /* 🤝 · 📅 + 🏘 */
    { id: 'q4', who: 'me', name: '김네나', stage: '계약완료', cAt: '', pAt: '' },                      /* ✍️ · 📜 */
    { id: 'q5', who: 'me', name: '김다섯', stage: 'PC', region: '', dong: '' }                          /* 🤝 · 🏘 */
  ];
  const CL = [{ id: 'c1', advisor_id: 'me', name_masked: '홍순자', phone: '', birth_year: 1950 }];    /* 📞 기고객 번호 · ✍️ 연락 기록 없음 */
  const CK = { day: [['d4', '전화 10통', '', '', ''], ['d5', '카톡 10건', '', '', ''], ['d6', '통화 결과', '', '', ''], ['d8', '팩트파인딩', '', '', ''], ['d9', '내일 자료', '', '', ''], ['d10', 'SNS', '', '', '']] };
  const put = (X, cl, pr) => { X.g.AR.loaded = true; X.g.AR.calls = []; Object.assign(X.g, { OSC: { loaded: true, list: cl }, CM_BASE: {}, cmName: c => c.name_masked,
    mcalMine: L => L, hmQPromise: () => pr, osOpenClient: () => {}, msN: () => 10, CK_ITEMS: CK }); };
  let X = box({ apex_home_v2: '1' }, '', { db: DBQ }); put(X, CL, [{ id: 'c1', pk: 'never' }]);
  X.g.HOME_V2.apply(dyn(X)); let h = X.els.hv2.innerHTML;
  const row = t => (h.split('class="mis-r').filter(b => b.indexOf('<b>' + t + '</b>') >= 0)[0] || '').split('</button>')[0];
  is(!/class="mis-gp"/.test(row('고객관리 [600클럽]')) && X.g.HOME_V2.gaps().n >= 1, '🏆 고객관리 [600클럽] 줄엔 빨간 줄을 또 안 세움 — 번호 없는 분(배정 DB · 기고객 함께)은 맨 위 🛰 줄 한 곳 (판 X1007)');
  /* 판 X733 — ✍️ 기록 · 🩺 · 📣 줄은 카드에 안 섬 → 기록의 빈칸 묶음은 그 시트 맨 위(misGapHtml)로 잽니다 */
  is(!row('통화 결과 · 만난 분 기록') && !row('내일 상담 자료 준비') && !row('SNS 올리기'), '✍️ 기록 · 🩺 내일 자료 · 📣 SNS 줄은 카드에 안 섬(판 X733)');
  { X.g.HOME_V2.mis(2); const t2 = (X.els.hv2Sheet || {}).innerHTML || '';
    is(/⚠ 정보 빈칸 2분 — 계약일 없음 1 · 기고객 연락 기록 없음 1/.test(t2), '✍️ 기록 시트 맨 위에 — 계약일 없음 · 연락 기록 없음 (빈칸 묶음은 시트에 그대로)'); }
  X.g.HOME_V2.mis(0); let t = ((X.els.hv2Sheet || {}).innerHTML || '').replace(/&#39;/g, "'");
  const gb = (t.split('id="hv2MisGap"')[1] || '').split('<div class="jvgap')[0];
  is(/김하나님/.test(gb) && /홍순자님/.test(gb) && /osOpenClient\(\\?'c1/.test(gb) && /HOME_V2\.crm\(\\?'q1/.test(gb) && !/김세나|김네나/.test(gb) && t.indexOf('id="hv2MisGap"') < t.indexOf('class="c6s"'),
    '📞 미션 시트 맨 위에 그 미션 빈칸만 · 누르면 고객 창(배정 DB · 고객 365일 각자)');
  X.g.HOME_V2.mis(1); t = ((X.els.hv2Sheet || {}).innerHTML || '');
  is(/김세나님<small>📅 약속 날짜 없음 · 🏘 동네 없음/.test(t) && /김다섯님/.test(t), '🤝 약속 미션 시트 — 약속 날짜 · 동네 빈칸(한 분 한 줄)');
  is(!/misGap|gapWho/.test(SRC.slice(SRC.indexOf('function misItemsOf'), SRC.indexOf('function misItemRow'))), '할 일 수(misItems · 「할 일 N건」)는 안 바꿈 — 빈칸은 다른 물음');
  X = box({ apex_home_v2: '1' }, '', { db: [DBQ[1]] }); put(X, [], []);
  X.g.HOME_V2.apply(dyn(X)); h = X.els.hv2.innerHTML; X.g.HOME_V2.mis(0);
  is(!/mis-gp/.test(h) && !/hv2MisGap/.test((X.els.hv2Sheet || {}).innerHTML || ''), '빈칸이 없으면 미션에도 안 붙음(지어내지 않음)');
  is(/var MIS_GAP = \{ call: \['phone', 'cphone'\], appt: \['appt', 'dong'\], rec: \['cnever', 'cat', 'cby', 'name'\] \}/.test(SRC) && (SRC.match(/var MIS_GAP/g) || []).length === 1,
    '미션 ↔ 빈칸 표는 한 곳(MIS_GAP)');
}

console.log('\n[X691] 👥 팀원 한 분의 고객 정보 빈칸 — 지점장 팀 명단 줄 (사장님 고름 2026-12-03 「지점장 팀 명단 줄」)');
{
  const DBQ = [
    { id: 't1', who: 'u1', name: '김하나', stage: '미접촉', phone: '' },                                  /* 📵 */
    { id: 't2', who: 'u1', name: '김두리', stage: 'AP', phone: '010', appt: '', region: '', dong: '' },  /* 📅 + 🏘 — 한 분 */
    { id: 't3', who: 'u1', name: '김세나', stage: 'TA', phone: '010-1111-2222' },                       /* 정상 */
    { id: 't4', who: 'u1', name: '김네나', stage: '미접촉', phone: '', closed: '2026-12-01' },          /* 닫힘 — 안 셈 */
    { id: 't5', who: 'u1', name: '김다섯', stage: '거절', phone: '' },                                  /* 거절 — 안 셈 */
    { id: 't6', who: 'u2', name: '김여섯', stage: '미접촉', phone: '' }                                  /* 다른 팀원 */
  ];
  let X = box({ apex_home_v2: '1' }, '', { db: DBQ }); X.g.AR.loaded = true;
  const a = X.g.HOME_V2.infoGapOf('u1');
  is(a && a.n === 2 && a.c.map(x => x.k + x.n).join(',') === 'phone1,appt1,dong1', 'u1 — 2분(한 분이 두 칸 비어도 1분) · 칸은 GAP 차례 · 닫힘 · 거절 · 남의 분 뺌 ← ' + JSON.stringify(a && a.c.map(x => x.k + x.n)));
  is(X.g.HOME_V2.infoGapOf('u2').n === 1 && X.g.HOME_V2.infoGapOf('u9').n === 0 && X.g.HOME_V2.infoGapOf('') === null, '다른 팀원은 그분 것만 · 배정 없는 분은 0 · 이름표 없으면 null');
  X.g.AR.db = null; is(X.g.HOME_V2.infoGapOf('u1') === null, '배정 DB 를 아직 못 읽었으면 null(0분이라 안 함)');
  X.g.AR.db = DBQ; X.g.AR.err = 'x'; is(X.g.HOME_V2.infoGapOf('u1') === null, '읽다 틀렸으면 null');
  is(/function gapLive\(r\)/.test(SRC) && /return gapLive\(r\) && \(!w \|\| r\.who === w\)/.test(SRC) && !/OSC|cliRows|GAP_C/.test(SRC.slice(SRC.indexOf('function infoGapOf'), SRC.indexOf('function jvGapTxt'))),
    '거름은 내 오늘 화면과 한 곳(gapLive) · 팀원 기고객은 못 읽어 안 셈(OSC 안 봄)');
}


console.log('\n[X708] ▶ 고객관리 시작 · 했어요 → 다음은? · 🏆 600클럽 활동량 (사장님 말씀 2026-12-03)');
{
  const CK = { day: [['d4', '전화 10통 (하루 목표)', '', '', ''], ['d5', '카톡 10건 (하루 목표)', '', '', ''], ['d6', '통화 결과', '', '', ''], ['d8', '팩트파인딩', '', '', ''], ['d9', '내일 자료', '', '', ''], ['d10', 'SNS', '', '', '']] };
  const said = [], ck = {};
  const DB = [{ id: 'w1', who: 'me', name: '홍길동', stage: '미접촉', cAt: '2026-12-04T10:00', pAt: '' }, { id: 'w2', who: 'me', name: '홍길순', stage: 'PC', pAt: '2026-12-04' }, { id: 'w3', who: 'p2', name: '남의분', stage: 'CS', cAt: '2026-12-04' }];
  const rows = [{ k: 'db', tk: '미접촉', id: 'w1', t: '홍길동', s: '아직 한 번도', key: 'db:w1:미접촉' }, { k: 'touch', id: 'c9', t: '홍순자', s: '안부', key: 'touch:c9:' }];
  let X = box({ apex_home_v2: '1' }, '', { db: DB, rows });
  X.g.AR.loaded = true; X.g.AR.calls = [{ d: '2026-12-04', w: 'me' }, { d: '2026-12-04', w: 'me' }, { d: '2026-12-03', w: 'me' }, { d: '2026-12-04', w: 'p2' }];
  const qf = [];
  Object.assign(X.g, { CK_ITEMS: CK, hmMsCk: () => ck, hmIsDone: () => false, hmQdone: () => false, mcalToday: () => '2026-12-04',
    hmMsDid: c => { said.push(['did', c]); ck[c] = 1; }, hmMsUndo: c => { said.push(['undo', c]); delete ck[c]; }, hmQfin: k => qf.push(k) });
  X.g.HOME_V2.apply(dyn(X)); let h = X.els.hv2.innerHTML;
  const D = X.g.HOME_V2.c6();
  is(D && D.n === 2 && D.con === 1 && D.pol === 1 && D.p === 2 + 5 + 3 && D.goal === 30,
    '600클럽 = 오늘 내 통화 2통(1P) + 계약 1(5P) + 증권전달 1(3P) = 10P — 어제 · 남의 것 안 셈 ← ' + JSON.stringify(D && [D.n, D.con, D.pol, D.p]));
  is(D.R.map(r => r.t + ':' + r.p).join(',') === '권유 1분:3,SNS 1건:5,통화 12통:12', '권유 = 기고객 홍순자님 얼찍 3P(판 X768) → 금요일이라 SNS 1건(5P) → 나머지 통화 12통 ← ' + D.R.map(r => r.t).join(','));
  X.g.OS.profile.role = 'branch_manager'; is(X.g.HOME_V2.c6().goal === 40, '지점장 하루 목표 40P(800P ÷ 20일)'); X.g.OS.profile.role = '';
  /* 🏆 판 X772 — 사장님 말씀 「고객관리 시작에서 고객관리[600클럽] 해서 접어두고 오늘 권유 이게 600클럽 상황에 맞게 띄어줘 · 밑에 오늘권유 칸은 없애고」 */
  is(/<div class="cms c6f( on)?"><button type="button" class="mis-r cms-b" onclick="HOME_V2\.c6Fold\(\)" aria-expanded="false"><span class="mis-c">🏆<\/span><span class="mis-t"><b>고객관리 \[600클럽\]<\/b><small class="c6f-s">권유 1분 · SNS 1건 · 통화 12통<\/small>/.test(h) && /class="c6f-p">10 \/ 30P<\/span><span class="c6f-ar">⌄<\/span>/.test(h) && !/class="c6r"/.test(h),
    '🏆 고객관리 [600클럽] — 📞 줄 자리 · 할 일(권유) 한 줄 · 오늘 점수는 이 줄 오른쪽 한 곳(판 X1007 — 미션 머리에서 옮김) · 처음엔 접힘(오늘 권유는 안 펴짐)');
  X.g.HOME_V2.c6Fold(); const hf = X.els.hv2.innerHTML;
  is(/aria-expanded="true"/.test(hf) && hf.indexOf('class="c6r"') > hf.indexOf('class="mis-r cms-b"') && hf.indexOf('class="c6r"') < hf.indexOf('class="mis-now"') && /<span class="c6f-ar">⌃<\/span>/.test(hf) && !/🎯 오늘 권유 — 한 분에 하나씩/.test(hf),
    '누르면 머리 줄 바로 밑에 오늘 권유가 펴짐 · 「지금 이분」 밑 따로 서던 칸은 없음');
  is(hf.indexOf('class="c6m"') > hf.indexOf('class="c6r"') && hf.indexOf('class="c6m"') < hf.indexOf('class="mis-now"') && hf.indexOf('class="c6m"') > hf.indexOf('class="stm-r'),   /* 판 X1063 — 단계 표는 600클럽 카드 위(맨 위) */
    '(판 X814) 펴면 권유 밑에 🏆 이번 달 600클럽 칸 — 따로 서던 자리(지금 이분 밑)엔 없음');
  X.g.HOME_V2.c6Fold(); is(!/class="c6r"/.test(X.els.hv2.innerHTML), '다시 누르면 접힘');
  /* 판 X1015 — 「지금 이분」 은 단계 표 · 영업활동 밑 한 덩이(c6rail) · 「📋 오늘 걸 분 한 줄씩 보기」 는 뺌(사장님 말씀 2026-12-17 「오늘 걸 분 한줄씩 보기는 필요없어」) */
  const cm = h.slice(h.indexOf('class="cms c6f on c6rail"'), h.indexOf('class="mis-r"', h.indexOf('class="cms c6f on c6rail"') + 40));
  is(h.indexOf('class="cms c6f on c6rail"') > h.indexOf('class="act"') && MISNOW.test(cm) && /id="hv2Rail"/.test(cm) && !/한 줄씩 보기|오늘 걸 분 \d+명 한 줄씩/.test(h) && /go\('c600'\)|HOME_V2\.c6Fold\(\)/.test(h), '지금 이분 카드가 영업활동 밑(한 덩이 · 늘 펴 둠) · 「오늘 걸 분 한 줄씩 보기」 는 없음(판 X1015) · 600클럽 길은 🏆 머리 줄');
  is(!/전화 10통|카톡 10건/.test(h), '오늘 화면에 「전화 10통 · 카톡 10건」 글이 없다');
  X.g.HOME_V2.mis(0); let t = X.els.hv2Sheet.innerHTML;
  is(/class="c6s"/.test(t) && /🏆 오늘 600클럽 활동량/.test(t) && /10 \/ 30P/.test(t) && !/전화 10통|카톡 10건/.test(t) && /HOME_V2\.misAll\(0,0\)">✓ 오늘 고객관리 끝/.test(t),
    '📞 시트 — 체크 두 줄(전화 10통 · 카톡 10건) 대신 600클럽 활동량 + 「✓ 오늘 고객관리 끝」 하나');
  is(/misNext\(\\?'db:w1:미접촉\\?',0\)">✓ 했어요 · 다음은\?/.test(t), '시트의 「✓ 했어요」 → 다음은?(misNext)');
  X.g.HOME_V2.misAll(0, 0); is(JSON.stringify(said) === '[["did","d4"],["did","d5"]]', '「오늘 고객관리 끝」 = 체크판 d4 · d5 둘 다(지점장 아침 점검이 읽는 칸 그대로)');
  X.g.HOME_V2.misNext('db:w1:미접촉', 0); t = X.els.hv2Sheet.innerHTML.replace(/&#39;/g, "'");
  is(/다음은 무엇으로 이어갈까요\?/.test(t) && /misNextGo\(\\?'db:w1:미접촉\\?',0,\\?'sched\\?'\)/.test(t) &&
    ['ok', 'hold', 'miss', 'soft'].every(k => t.indexOf("HOME_V2.res(\\'db:w1:미접촉\\',\\'" + k + "\\')") >= 0 || t.indexOf("HOME_V2.res('db:w1:미접촉','" + k + "')") >= 0) &&
    /misApt\(\\?'db:w1:미접촉\\?',0\)">그냥 끝/.test(t),
    '다음은? 시트 — 📅 다음 일정 · 결과 넷(있던 API.res) · 그냥 끝(있던 misApt)');
  X.g.mcalCusList = () => []; X.g.HOME_V2.misNextGo('db:w1:미접촉', 0, 'sched'); t = X.els.hv2Sheet.innerHTML;
  is(qf.indexOf('db:w1:미접촉') >= 0 && /id="hv2Sch"/.test(t) && /class="on" onclick="HOME_V2\.schedSet\(\\?'what\\?',\\?'업무 전화\\?'\)"/.test(t), '📅 다음 일정 → 이분 오늘 끝(hmQfin) + 일정 넣기 시트(업무 전화 골라 둠)');
  is(!/localStorage|\.from\(|\.upsert\(/.test(SRC.slice(SRC.indexOf('var C6_PT'), SRC.indexOf('function misSay'))) && !/localStorage|\.from\(/.test(SRC.slice(SRC.indexOf('function misNext('), SRC.indexOf('function misSheet('))),
    '새 저장 코드 없음 — 600클럽은 세기만 · 다음은? 은 있던 길만');
}


console.log('\n[X709] 🎁 지금 이분 — 추천 상품 + 짧은 멘트 · 안부 카톡에 같이 (사장님 말씀 2026-12-03)');
{
  const rows = [{ k: 'touch', id: 'c1', t: '홍길동', s: '30일째', key: 'touch:c1:' }, { k: 'db', tk: '미접촉', id: 'd1', t: '홍길순', s: '첫 전화', key: 'db:d1:미접촉' }, { k: 'touch', id: 'c2', t: '홍갑돌', s: '안부', key: 'touch:c2:' }];
  const X = box({ apex_home_v2: '1' }, '', { rows, msg: 1 });
  Object.assign(X.g, {
    HM_DOOR: { pick: x => (x.id === 'c2' ? { cat: '', by: 'none' } : { cat: 'hospital', by: 'db' }), prods: c => [{ co: '보험사', nm: c ? '병원비 상품' : '1위 상품' }] },
    MK_TALK: { CATS: { hospital: { label: '병원비·비급여', hook: '요즘 병원비는 비급여가 커요. 한 번 같이 보실래요?' } } }
  });
  X.g.HOME_V2.apply(dyn(X));
  const h = X.els.hv2.innerHTML;
  const card = i => { const a = h.indexOf('data-i="' + i + '"'), b = h.indexOf('data-i="' + (i + 1) + '"'); return h.slice(a, b > 0 ? b : h.length); };
  /* 판 X1007 — 카드엔 「🧭 권할 것 ›」 칩 하나 · 🎁 멘트 상자는 누르면 뜨는 한 판(recPick)에 — 글 · 보내는 길은 그대로 */
  const rpk = k => { X.g.HOME_V2.recPick(k); return (X.els.hv2Sheet || {}).innerHTML || ''; };
  const r1 = rpk('touch:c1:'), r2 = rpk('touch:c2:'), r3 = rpk('db:d1:미접촉');
  is(!/class="qpsay"/.test(h) && /class="qpsay"><div class="lb">🎁 이분께 권할 것 · 병원비·비급여<\/div><div class="pp">보험사 · 병원비 상품<\/div><div class="tx">「요즘 병원비는 비급여가 커요\. 한 번 같이 보실래요\?」<\/div>/.test(r1) && /prodSend\('touch:c1:'\)">💬 안부 카톡에 이 멘트 넣어 보내기/.test(r1),
    '카드에 🎁 권할 것 — 상품(아래 🧭 와 같은 자) + 그 상황 한마디(MK_TALK hook) + 「안부 카톡에 넣어 보내기」');
  is(r2.indexOf("prodSend('touch:c2:')") < 0 && r3.indexOf("prodSend('db:d1:미접촉')\">💬 이 멘트로 카톡 보내기") > 0, '상황을 모르면(이번 달 1위만) 멘트가 없어 칸을 안 세움(지어내지 않음) · 첫 전화 카드는 「이 멘트로 카톡」');
  X.g.HOME_V2.prodSend('touch:c1:');
  const o = (X.g.__msgLog || [])[0], txt = o && o.items[0].text('kakao');
  is(o && /고객님, 안녕하세요/.test(txt) && /비급여가 커요/.test(txt) && !/보험사|병원비 상품/.test(txt), '보내기 = 안부 카톡 + 빈 줄 + 멘트 — 보험사 · 상품 이름은 고객 글에 안 넣음 ← ' + JSON.stringify(txt));
  is(/onSent/.test(SRC.slice(SRC.indexOf('function prodSend'), SRC.indexOf('function askHtml'))) && !/localStorage|\.from\(/.test(SRC.slice(SRC.indexOf('function prodSay'), SRC.indexOf('function askHtml'))), '보냈어요 = 이분 끝(hmQfin, 있던 보내기 화면 그대로) · 새 저장 없음');
}

console.log('\n[X720] 🗓 이번 주 — 한 달 연락 계획을 미리 깔아 둠 · 매일 아침 다시 정리 (사장님 말씀 2026-12-03)');
{
  const pad = n => ('0' + n).slice(-2), ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const now = new Date(), td = ymd(now), dow = (now.getDay() + 6) % 7;
  const mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dow), sun = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + 6);
  const later = (dow < 6) ? ymd(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)) : '';
  const base = { [td]: [{ k: 'appt', t: '홍약속', s: '15:00 · 카페' }] };
  const plan = { [td]: [{ k: 'plan', t: '홍길동', st: '미접촉' }, { k: 'plan', t: '홍길순', st: 'TA', again: 1 }] };
  if (later) plan[later] = [{ k: 'plan', t: '홍갑돌', st: '부재' }, { k: 'plan', t: '홍을동', st: 'TA' }, { k: 'plan', t: '홍병동', st: 'TA', again: 1 }];
  const X = box({ apex_home_v2: '1' }, '', {});
  let merged = 0;
  Object.assign(X.g, {
    mcalItems: () => base, mcalDay: (I, ds) => I[ds] || [], AR: { db: [], loaded: true },
    CAL_PLAN: { plan: () => { merged++; return { ok: true, days: plan }; } }
  });
  X.g.HOME_V2.apply(dyn(X));
  const wk = () => { const h = X.els.hv2.innerHTML, a = h.indexOf('id="hv2Week"'); return a < 0 ? '' : h.slice(a, h.indexOf('class="row2"', a)); };
  let w = wk();
  const wn = (later && later <= ymd(sun) ? 5 : 2), mn = 2 + (later && later.slice(0, 7) === td.slice(0, 7) ? 3 : 0);
  is(merged > 0 && new RegExp('🗓 <b>연락 계획 미리 깔아 뒀어요</b> — 이번 주 ' + wn + '분 · 이번 달 남은 ' + mn + '분').test(w) && /☀️ 매일 아침 어제 연락 결과\(단계 · 연락일\)대로 다시 짜요/.test(w),
    '이번 주 칸 머리 — 달력과 같은 계획(CAL_PLAN.plan)으로 이번 주 · 이번 달 몇 분 · 「매일 아침 다시 짜요」 ← ' + w.slice(0, 200));
  is(/<small>2분<\/small><\/button>/.test(w), '날짜 밑에 그날 계획 몇 분');
  is(/class="tl wkpl"><span class="t">계획<\/span><span class="x">🗓 2분 — 첫 연락 1 · 다시 1 · 위 「지금 이분」 차례 그대로/.test(w) && /15:00/.test(w),
    '오늘 고르면 — 약속은 그대로 · 계획 한 줄(첫 연락 · 다시 · 지금 이분과 같은 차례)');
  is(base[td].length === 1 && !base[td].some(z => z.k === 'plan'), '달력 원본(mcalItems)은 안 고침 — 오늘 목록이 두 겹이 안 됨');
  X.g.AR.loaded = false; merged = 0; X.g.HOME_V2.paint(); w = wk();
  is(merged === 0 && !/연락 계획 미리/.test(w), '배정 DB 를 아직 못 읽었으면 계획을 안 셈(읽으러 가며 달력을 다시 그리지 않게)');
  delete X.g.CAL_PLAN; X.g.AR.loaded = true; X.g.HOME_V2.paint(); w = wk();
  is(/15:00/.test(w) && !/연락 계획 미리/.test(w), 'cal-plan.js 가 없는 판이면 예전 그대로');
  const wsrc = SRC.slice(SRC.indexOf('function wkPlan'), SRC.indexOf('/* 영업 한 바퀴'));
  is(!/localStorage|\.from\(|\.rpc\(/.test(wsrc), '저장 없음 · 서버 안 부름');
}

console.log('\n[X733] 🏆 이번 달 600클럽 · 오늘 걸 분을 600클럽만큼 · 포지션으로 (사장님 말씀 2026-12-04)');
{
  const pad = n => ('0' + n).slice(-2), ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const now = new Date(), td = ymd(now), ym = td.slice(0, 7), f = i => ymd(new Date(now.getFullYear(), now.getMonth(), now.getDate() + i));
  const lastM = ymd(new Date(now.getFullYear(), now.getMonth(), 0));
  const plan = {};
  plan[td] = [{ k: 'plan', dbid: 'd1', t: '홍길순', st: '미접촉' }];
  plan[f(1)] = [{ k: 'plan', dbid: 'f1', t: '홍가람', st: '미접촉' }, { k: 'plan', dbid: 'f2', t: '홍나래', st: 'AP' }, { k: 'plan', dbid: 'f3', t: '홍다솜', st: 'PC', again: 1 }];
  plan[f(2)] = [{ k: 'plan', dbid: 'f4', t: '홍라온', st: 'CS' }, { k: 'plan', dbid: 'd1', t: '홍길순', st: '미접촉' }];
  const rows = [{ k: 'db', tk: '미접촉', t: '홍길순', s: '아직 한 번도', key: 'db:d1:미접촉', id: 'd1' }, { k: '기고객', t: '홍순자', s: '안부', key: '기고객:c1', id: 'c1' }];
  const CK = { day: [['d4', '전화 10통', '', '', ''], ['d5', '카톡 10건', '', '', ''], ['d6', '통화 결과', '', '', ''], ['d8', '팩트파인딩', '', '', ''], ['d9', '내일 자료', '', '', ''], ['d10', 'SNS', '', '', '']] };
  const X = box({ apex_home_v2: '1' }, '', { rows, db: [{ id: 'k1', who: 'me', name: '홍계약', stage: '증권전달', cAt: lastM, pAt: ym + '-01' }] });
  Object.assign(X.g, { CK_ITEMS: CK, msN: () => 10, OSC: { loaded: true, list: [] }, CM_BASE: {}, cmName: c => c.name_masked, mcalMine: L => L, hmQPromise: () => [], osOpenClient: () => {},
    hmIsDone: () => false, hmQdone: () => false, CAL_PLAN: { plan: () => ({ ok: true, days: plan }) },
    mlogRows: () => [{ src: 'cli', how: '만남' }, { src: 'db', how: '상담' }, { src: 'cli', how: '전화' }], mlogKg: h => ({ '만남': '만남', '상담': '만남' })[h] || h,
    mrtLoad: ds => (ds === ym + '-01' ? { d10: 1 } : {}) });
  X.g.AR.loaded = true;
  X.g.AR.calls = [{ d: td, w: 'me' }, { d: td, w: 'me' }, { d: td, w: 'me' }, { d: ym + '-01', w: 'me' }, { d: lastM, w: 'me' }, { d: td, w: 'p2' }];
  X.g.HOME_V2.apply(dyn(X));
  const h0 = X.els.hv2.innerHTML;
  is(!/class="c6p"/.test(h0) && !/class="c6m"/.test(h0), '(판 X814) 처음엔 접힘 — 맞춤 걸 분 · 이번 달 칸은 「고객관리 [600클럽]」 을 펴야 섬');
  X.g.HOME_V2.c6Fold();
  const h = X.els.hv2.innerHTML, Pl = X.g.HOME_V2.c6Pool(), M = X.g.HOME_V2.c6Mon();
  const callsM = 3 + (ym + '-01' === td ? 0 : 1);
  is(!!M && M.bits[0][2] === callsM && M.bits[1][2] === 1 && M.bits[2][2] === 0 && M.bits[3][2] === 1 && M.bits[4][2] === 1 && M.p === callsM + 3 + 0 + 3 + 5,
    '이번 달 점수 — 통화 = 이번 달 내 통화(지난달 · 남의 것 안 셈) · 만남 = 고객 창 「만남」(DB 「상담」 은 통화로 이미 셈) · 계약일이 지난달이면 안 셈 · 증권 · SNS(체크판 하루치) ← ' + JSON.stringify(M && M.bits.map(b => b[2])) + ' = ' + (M && M.p) + 'P');
  let wd = 0, wdN = 0; for (let d = 1; d <= new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate(); d++) { const x = new Date(now.getFullYear(), now.getMonth(), d), k = x.getDay(); if (k >= 1 && k <= 5) { wd++; if (ymd(x) <= td) wdN++; } }
  is(M && M.goal === 600 && M.wd === wd && M.wdN === wdN && M.pace === Math.round(600 * wdN / wd), '목표 600P · 영업일 ' + wdN + ' / ' + wd + ' · 지금쯤 와야 할 자리 = 600 × 지난 영업일 ÷ 영업일 (' + (M && M.pace) + 'P)');
  is(!!Pl && Pl.need > 5 && Pl.rows.length === 5 && Pl.n0 === 2 && Pl.ext === 3 && Pl.short === Pl.need - 5,
    '오늘 걸 분 = 600클럽 통화 ' + (Pl && Pl.need) + '통만큼 — 오늘 차례 2 + 계획에서 앞당긴 3(다시 줄 · 이미 선 분 안 넣음) · 모자란 ' + (Pl && Pl.short) + '통은 모자란다고');
  is(Pl && Pl.by.ta === 2 && Pl.by.ap === 1 && Pl.by.pc === 1 && Pl.by.cs === 1, '포지션 — 단계별 다섯(stmKeyOf) 그대로: 미접촉 → TA · 옛 뜻 CS(홍라온 · 청약 중) → PC · 기고객 → CS (판 X858) ← ' + JSON.stringify(Pl && Pl.by));
  is(/🎯 600클럽 맞춤 오늘 걸 분 <b>5명<\/b>/.test(h) && /오늘 차례 2명 \+ 다음 계획에서 앞당긴 3명/.test(h) && /<span>☎️ TA <b>2<\/b><\/span><span>🤝 AP <b>1<\/b><\/span><span>📝 PC <b>1<\/b><\/span><span>✍️ CS <b>1<\/b><\/span>/.test(h) &&
     h.indexOf("HOME_V2.crm('f1','')") > 0,
    '▶ 고객관리 시작 밑 — 600클럽 맞춤 몇 명 · 포지션 칩 · 앞당긴 분은 이름을 누르면 그분 줄(HOME_V2.crm)');
  is(/⚠ 배정 고객이 모자라 통화 \d+통 자리가 비어요/.test(h), '배정 고객이 모자라면 채운 척 안 하고 그렇게 적음');
  is(/class="c6f-p[^"]*">\d+ \/ 30P<\/span>/.test(h0) && !/<div class="mis-h">[\s\S]{0,80}(30P|600P)/.test(h0) && (h0.match(/\d+ \/ 30P/g) || []).length === 1, '600클럽 오늘 점수는 🏆 고객관리 [600클럽] 줄 한 곳 — 미션 머리엔 안 적음(판 X1007 · 같은 점수가 네 곳이었음)');
  is(/class="c6m"/.test(h) && /🏆 이번 달 600클럽/.test(h) && /영업일 <b>\d+ \/ \d+일<\/b>째/.test(h) && !/<b>통화 결과 · 만난 분 기록<\/b>/.test(h) && !/<b>SNS 올리기<\/b>/.test(h) && /class="act stmmon"/.test(h),
    '네 줄(약속 · 기록 · 내일 자료 · SNS) 대신 🏆 이번 달 600클럽 — 📊 그 달 영업활동은 그대로(판 X1103 부터 따로 한 줄)');
  X.g.AR.loaded = false; X.g.HOME_V2.paint();
  is(/<b>통화 결과 · 만난 분 기록<\/b>/.test(X.els.hv2.innerHTML) && !/class="c6p"/.test(X.els.hv2.innerHTML), '배정 DB 를 못 읽었으면(600클럽을 못 셈) 예전 네 줄 그대로 — 길 안 지움');
  const csrc = SRC.slice(SRC.indexOf('var C6_POS'), SRC.indexOf('function misSay'));
  is(csrc.length > 2000 && !/localStorage|\.from\(|\.rpc\(|\.upsert\(/.test(csrc), '저장 없음 · 서버 안 부름(SNS 는 달력의 mrtLoad 로 읽기만)');

  /* 🏆 판 X884 — 메뉴 「고객관리 [600클럽]」 화면(사장님 말씀 2026-12-14 「조금 더 잘 보일수 있도록 메뉴를 짜주고, 만들어줘」).
     ★ 재는 것은 「그 화면이 홈과 <b>같은 수</b>를 말하나」 · 「[했어요] 뒤 같이 바뀌나」 — 화면이 새로 세는 자를 들이면 여기서 갈립니다. */
  X.g.AR.loaded = true; X.g.HOME_V2.paint();
  /* 판 X1007 — 홈 점수는 🏆 600클럽 줄 한 곳 · 이번 달은 그 줄을 펴면(c6MonHtml) · 걸 분 수는 홈에 따로 안 적음(인사 한 줄) */
  let hh = X.els.hv2.innerHTML; if (!/🏆 이번 달 600클럽/.test(hh)) { X.g.HOME_V2.c6Fold(); hh = X.els.hv2.innerHTML; X.g.HOME_V2.c6Fold(); }
  const m1 = hh.match(/class="c6f-p[^"]*">(\d+) \/ (\d+)P<\/span>/), m3 = hh.match(/🏆 이번 달 600클럽<\/b><span[^>]*>(\d+) \/ 600P/);
  const mh = m1 && m3 ? [m1[0], m1[1], m1[2], null, m3[1]] : null;
  is(/onclick="go\('c600'\)">🏆 600클럽 한 화면으로/.test(hh), '(판 X884) 펴 둔 「고객관리 [600클럽]」 맨 아래 — 메뉴의 그 화면으로 가는 단추');
  X.els.c6pg = { innerHTML: '' }; X.g.HOME_V2.c6PgPaint();
  const pg = X.els.c6pg.innerHTML;
  const pq = h2 => [h2.match(/data-ask="오늘600">오늘 <b>(\d+) \/ (\d+)P<\/b>/), h2.match(/data-ask="걸분600">걸 분 <b>(\d+)명<\/b>/), h2.match(/🏆 이번 달 600클럽<\/b><span[^>]*>(\d+) \/ 600P/)];
  const [q1, q2, q3] = pq(pg);
  is(!!(mh && q1 && q2 && q3) && q1[1] === mh[1] && q1[2] === mh[2] && +q2[1] > 0 && q3[1] === mh[4],
    '(판 X884) 600클럽 화면 머리 = 홈 미션 머리와 같은 수 — 오늘 ' + (q1 && q1[1]) + '/' + (q1 && q1[2]) + 'P · 걸 분 ' + (q2 && q2[1]) + '명 · 이번 달 ' + (q3 && q3[1]) + 'P ← 홈 ' + (mh && mh.slice(1).join(' · ')));
  is(/class="c6s"/.test(pg) && /class="c6p"/.test(pg) && /class="c6m"/.test(pg) && /🎯 600클럽 맞춤 오늘 걸 분 <b>5명<\/b>/.test(pg),
    '(판 X884) 홈이 쓰는 칸 그대로 — 오늘 점수 · 자비스 권유(c6s) · 포지션별 걸 분(c6p) · 이번 달(c6m)');
  is(/onclick="HOME_V2\.mis\(0\)">📋 오늘 걸 분 5명 한 줄씩/.test(pg) && (pg.match(/＋ 권유 밖에서 한 것/g) || []).length === 1 && /onclick="HOME_V2\.c6Ex\(\)"/.test(pg) && /go\('home'\)/.test(pg),
    '(판 X884) 할 일로 가는 단추 — 한 줄씩 걸기 · 권유 밖 ＋ − (한 개만 · ' + (pg.match(/＋ 권유 밖에서 한 것/g) || []).length + '개) · 오늘 화면으로');
  X.g.AR.calls.push({ d: td, w: 'me' }); X.g.HOME_V2.paint();
  const [q1b] = pq(X.els.c6pg.innerHTML), mh2 = X.els.hv2.innerHTML.match(/class="c6f-p[^"]*">(\d+) \/ (\d+)P/);
  is(!!(q1 && q1b && mh2) && +q1b[1] > +q1[1] && q1b[1] === mh2[1], '(판 X884) 기록이 늘고 paint() 가 돌면 600클럽 화면도 같이 다시 섬 — ' + (q1 && q1[1]) + ' → ' + (q1b && q1b[1]) + 'P (홈 ' + (mh2 && mh2[1]) + 'P)');
  X.g.AR.loaded = false; X.g.HOME_V2.c6PgPaint();
  is(/읽는 중/.test(X.els.c6pg.innerHTML) && !/data-ask/.test(X.els.c6pg.innerHTML), '(판 X884) 명단을 아직 못 읽었으면 「읽는 중」 — 숫자를 만들지 않음 (1번)');
  delete X.els.c6pg; X.g.AR.loaded = true;
}

console.log('\n[X1092] 🌱 300클럽 — 신입(위촉 6개월 이내)은 하루 15P · 한 달 300P (사장님 말씀 2026-12-21 「홈에서 300클럽 점수세기 만들어줘 · 신입기준으로 6개월이내」)');
{
  const pad = n => ('0' + n).slice(-2), ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const now = new Date(), td = ymd(now), ago = m => ymd(new Date(now.getFullYear(), now.getMonth() - m, now.getDate()));
  const X = box({ apex_home_v2: '1' }, '', { rows: [{ k: 'db', tk: '미접촉', t: '홍길순', s: '아직 한 번도', key: 'db:d1:미접촉', id: 'd1' }], db: [] });
  Object.assign(X.g, { CK_ITEMS: { day: [['d10', 'SNS', '', '', '']] }, msN: () => 10, OSC: { loaded: true, list: [] }, CM_BASE: {}, cmName: c => c.name_masked, mcalMine: L => L, hmQPromise: () => [],
    hmIsDone: () => false, hmQdone: () => false, CAL_PLAN: { plan: () => ({ ok: true, days: {} }) }, mlogRows: () => [], mlogKg: h => h, mrtLoad: () => ({}) });
  X.g.AR.loaded = true; X.g.AR.calls = [{ d: td, w: 'me' }, { d: td, w: 'me' }];
  X.g.HOME_V2.apply(dyn(X)); X.g.HOME_V2.c6Fold();
  const H = () => X.els.hv2.innerHTML, C = t => X.g.HOME_V2.c6Club(t);
  let h = H();
  is(C().id === 'c600' && /class="c6f-p[^"]*">\d+ \/ 30P</.test(h) && /고객관리 \[600클럽\]/.test(h) && /data-c6club="c600"/.test(h) && /위촉일을 넣으면 <b>300클럽<\/b>/.test(h) && /onchange="HOME_V2\.c6Start\(this\.value\)"/.test(h),
    '위촉일이 없으면 600클럽 그대로(30P) — 신입인지 지어 정하지 않고, 펼친 칸에 「위촉일을 넣으면 300클럽」 + 넣는 칸');
  X.g.HOME_V2.c6Start(ago(2)); h = H();
  const M = X.g.HOME_V2.c6Mon(), I = X.g.c6Info();
  is(C().id === 'c300' && /class="c6f-p[^"]*">\d+ \/ 15P</.test(h) && /고객관리 \[300클럽\]/.test(h) && /🌱 이번 달 300클럽<\/b><span[^>]*>\d+ \/ 300P/.test(h) && M.goal === 300 && I.mon === 300 && I.day === 15 && I.club === '300클럽',
    '위촉 2달째 → 300클럽: 오늘 15P · 이번 달 300P · 이름표 「고객관리 [300클럽]」 · 자비스가 읽는 값도 같음 ← ' + JSON.stringify({ day: I.day, mon: I.mon, goal: M.goal }));
  is(/<b>15P<\/b> = [^<]*TA \d+/.test(h) && !/<b>30P<\/b> = /.test(h), '아침에 짠 권유도 새 목표로 다시 짬 — 「15P = … TA n」 (「30P = …」 가 15P 목표 옆에 안 남음)');
  is(!/600클럽|600P|\/ 30P/.test(h.replace(/go\('c600'\)/g, '').replace(/<div class="c6club[^"]*"[^>]*><span>[^<]*<b>300클럽<\/b>[^<]*<b>[\d-]+<\/b>부터 600클럽<\/span>/, '')), '300클럽일 때 홈 칸에 600클럽 · 600P · 30P 가 한 글자도 안 남음 (같은 물음에 두 답 없음 · 0-1번)');
  X.els.c6pg = { innerHTML: '' }; X.g.HOME_V2.c6PgPaint();
  const pg = X.els.c6pg.innerHTML;
  is(/data-ask="오늘600">오늘 <b>\d+ \/ 15P<\/b>/.test(pg) && /<h2>🏆 고객관리 \[300클럽\]<\/h2>/.test(pg) && /data-c6club="c300"/.test(pg), '메뉴의 그 화면도 같은 기준 — 오늘 n / 15P · 이름표는 그대로(data-ask 오늘600) · 위촉일 줄');
  delete X.els.c6pg;
  const st = '2026-06-21';
  X.g.localStorage.setItem('apex_c6_start_v1', st);
  is(C('2026-06-21').id === 'c300' && C('2026-12-20').id === 'c300' && C('2026-12-21').id === 'c600' && C('2026-06-20').id === 'c600',
    '경계 — 6/21 위촉이면 12/20 까지 300클럽 · 12/21(꼭 6개월)부터 600클럽 · 위촉 전날은 600클럽');
  X.g.localStorage.setItem('apex_c6_start_v1', '2026-08-31');
  is(C('2027-02-27').id === 'c300' && C('2027-02-28').id === 'c600', '달 끝 — 8/31 위촉이면 2/28(그 달 끝날)부터 600클럽');
  X.g.localStorage.setItem('apex_c6_start_v1', ago(2));
  X.g.HOME_V2.c6Start('2999-01-01');
  is(X.g.localStorage.getItem('apex_c6_start_v1') === ago(2), '앞날 위촉일은 안 받음 — 넣어도 그대로');
  X.g.HOME_V2.c6Start('');
  is(C().id === 'c600' && !X.g.localStorage.getItem('apex_c6_start_v1') && /\/ 30P</.test(H()), '위촉일을 지우면 600클럽으로 돌아옴');
  X.g.HOME_V2.c6Start(ago(1)); X.g.OS.profile.role = 'branch_manager'; X.g.HOME_V2.paint();
  is(C().id === 'bm' && C().day === 40 && C().mon === 800 && !/data-c6club/.test(H()), '지점장은 위촉일과 상관없이 40P · 800P (위촉일 줄도 안 섬)');
  delete X.g.OS.profile.role; X.g.HOME_V2.c6Start('');
  const sw = 걷기(SRC);
  is(!/branch_manager' \? 40 : 30/.test(sw) && !/C6_MON_GOAL/.test(sw) && /function c6Goal\(\) \{ return c6Club\(\)\.day; \}/.test(sw) && (sw.match(/day: 15, mon: 300/g) || []).length === 1 && /var goal = c6Club\(\)\.day;/.test(sw) && /var goal = c6Club\(\)\.mon;/.test(sw),
    '기준은 c6Club 한 곳 — 하루 목표 두 곳(c6Data · c6Goal) · 한 달 목표(c6Mon)가 다 그것을 부름 (예전 쌍둥이 40 : 30 없음 · 5번)');
  /* 🌱 판 X1122 — 300클럽 교육 점수 = 포스터 그대로(교과서 300클럽 장 data-c3 와 같은 값) · 점수를 묻는 곳은 c6EdP 하나 */
  const BK = fs.readFileSync(path.join(ROOT, 'app/sinip-book.html'), 'utf8'), bk = k => +((BK.match(new RegExp('data-c3="' + k + '">(\\d+)P')) || [])[1]);
  const E3 = (sw.match(/var C6_EDU300 = \{ half: \{ t: '반나절', p: (\d+) \}, full: \{ t: '종일', p: (\d+) \}, event: \{ t: '행사 · CIS', p: (\d+) \} \};/) || []).slice(1).map(Number);
  is(E3.length === 3 && E3[0] === bk('eduh') && E3[1] === bk('eduf') && E3[2] === bk('event'), '(판 X1122) 300클럽 교육 점수 = 교과서 포스터 값 — 반나절 ' + E3[0] + ' · 종일 ' + E3[1] + ' · 행사 ' + E3[2] + ' ← 교과서 ' + [bk('eduh'), bk('eduf'), bk('event')].join(' · '));
  is((sw.match(/C6_ACT\.edu\.p/g) || []).length === 3 && /function c6EdP\(e\) \{ return c6Club\(\)\.id === 'c300' \? C6_EDU300\[c6EdK\(e\)\]\.p : C6_ACT\.edu\.p; \}/.test(sw) && !/\* C6_ACT\.edu\.p|C6_ACT\.edu\.p \*/.test(sw),
    '(판 X1122) 교육 점수는 c6EdP 한 곳 — 「n × 10P」 로 따로 세는 자리 없음 (600클럽 안내 글 두 자리만 C6_ACT.edu 를 읽음)');
  is(/apex_c6_start_v1/.test(sw) && !/(key|token|secret|rrn|passw|credential)/i.test('apex_c6_start_v1'), '위촉일은 apex_ 칸 — 본인 기기끼리 따라감(apex-kv-sync · 막는 말이 안 듦)');
}

console.log('\n[X768] 🎯 600클럽 권유 — 한 분에 하나씩 · 아침 고정 · 「지금 이분」 에서 [했어요] (사장님 말씀 2026-12-07)');
{
  const CK = { day: [['d4', '전화', '', '', ''], ['d5', '카톡', '', '', ''], ['d6', '통화 결과', '', '', ''], ['d8', '팩트파인딩', '', '', ''], ['d9', '내일 자료', '', '', ''], ['d10', 'SNS', '', '', '']] };
  const store = { apex_home_v2: '1' }, ck = {}, qd = {};
  const DB = [
    { id: 'a1', who: 'me', name: '김견본', stage: '미접촉' }, { id: 'a2', who: 'me', name: '이견본', stage: 'AP' },
    { id: 'a3', who: 'me', name: '박견본', stage: 'PC' }, { id: 'a4', who: 'me', name: '최견본', stage: 'CS', cAt: '' },
    { id: 'a5', who: 'me', name: '정견본', stage: '증권전달', pAt: '' }, { id: 'a6', who: 'me', name: '강견본', stage: '부재' }];
  const rows = [
    { k: 'db', tk: '미접촉', id: 'a1', t: '김견본', s: '처음', key: 'db:a1:미접촉' }, { k: 'db', tk: 'AP', id: 'a2', t: '이견본', s: '약속', key: 'db:a2:AP' },
    { k: 'db', tk: 'PC', id: 'a3', t: '박견본', s: '제안', key: 'db:a3:PC' }, { k: 'db', tk: 'CS', id: 'a4', t: '최견본', s: '청약', key: 'db:a4:CS' },
    { k: 'db', tk: '증권전달', id: 'a5', t: '정견본', s: '증권', key: 'db:a5:증권전달' }, { k: 'db', tk: '부재', id: 'a6', t: '강견본', s: '부재', key: 'db:a6:부재' },
    { k: 'touch', id: 'c1', t: '한견본', s: '안부', key: 'touch:c1:' }, { k: 'touch', id: 'c2', t: '오견본', s: '안부', key: 'touch:c2:' },
    { k: 'madi', id: 'c3', t: '신견본', s: '계약 한 달', key: 'madi:c3:' }];
  const mk = (day, R) => {
    const X = box(store, '', { db: DB, rows: R || rows });
    X.g.AR.loaded = true; X.g.AR.calls = [];
    Object.assign(X.g, { CK_ITEMS: CK, hmMsCk: () => ck, hmIsDone: () => false, hmQdone: k => !!qd[k], mcalToday: () => day,
      hdbRow: id => DB.filter(r => r.id === id)[0] || null, hdbCan: () => true, mlogRows: () => [], mlogKg: h => h });
    X.g.HOME_V2.apply(dyn(X));
    return X;
  };
  let X = mk('2026-12-04'); const A = X.g.HOME_V2.c6Act;
  /* 판 X858 · 사장님 말씀 (2026-12-12) 「pc가 청약」 — PC(청약)와 옛 뜻 「CS」(계약 전 · 청약 중) 둘 다 ✍️ 계약. 동행은 남은 청약 분의 「더 하면」 */
  is(rows.map(A).join(',') === 'ta,cho,con,con,pol,ta,eol,eol,ref',
    '분류표 — 미접촉 · 부재 → 📞 TA · AP → 🧾 초회 · PC(청약) · 옛 CS → ✍️ 계약 · 증권전달 → 📄 증권 · 기고객 → 🤝 얼찍 · 계약 마디 → 🎁 소개 ← ' + rows.map(A).join(','));
  X.g.hmRtAppts = () => [{ id: 'a3', nm: '박견본', hm: '15:00' }];
  is(A({ k: 'appt', t: '누구', s: '14:00' }) === 'cho' && A({ k: 'appt', t: '박견본', s: '15:00 상담' }) === 'eol', '오늘 약속 — 첫 만남(단계 모름 · AP 앞) → 🧾 초회 · 제안(PC) 뒤 다시 만남 → 🤝 얼찍');
  X.g.hmRtAppts = () => [];
  let P = X.g.HOME_V2.c6Plan();
  const non = P.items.filter(i => i.a !== 'ta' && !i.opt).map(i => i.t + ':' + i.a).sort().join(',');
  is(non === '박견본:con,신견본:ref,이견본:cho,정견본:pol,최견본:con,한견본:eol', '권유 = 한 분에 하나씩 — 계약(청약 두 분) · 초회 · 증권 · 얼찍 · 소개 · 몫(20P + 2P)이 차 얼찍 둘째 분은 안 듦 ← ' + non);
  const ord6 = P.items.filter(i => i.a !== 'ta' && !i.opt).map(i => i.a).join(',');
  is(ord6 === 'con,cho,pol,eol,ref,con', '🌈 판 X778 — 종류를 돌아가며(계약 → 초회 → 증권 → 얼찍 → 소개 → 다시 계약) · 한 가지로 안 몰림 ← ' + ord6);
  const op = P.items.filter(i => i.opt)[0];
  is(!op, '👥 청약 분이 모두 권유에 들면 동행 「더 하면」 줄은 없음(같은 분을 두 줄에 안 세움 · 판 X858)');
  { const R3 = rows.concat([{ k: 'db', tk: 'PC', id: 'a7', t: '윤견본', s: '청약', key: 'db:a7:PC' }]);
    const P3 = mk('2026-12-25', R3).g.HOME_V2.c6Plan(), o3 = P3.items.filter(i => i.opt)[0], inPlan = P3.items.filter(i => !i.opt).map(i => i.id);
    is(o3 && o3.a === 'dong' && ['a3', 'a4', 'a7'].indexOf(o3.id) >= 0 && inPlan.indexOf(o3.id) < 0 && P3.items.filter(i => !i.opt && i.a === 'con').length === 2,
      '👥 권유에 못 든 청약 분이 남으면 그 첫 분이 「더 하면 · 동행」 — 권유 줄과 겹치지 않음 ← ' + (o3 ? o3.t + ':' + o3.a : '없음')); }
  is(P.tc === 3 && P.items.filter(i => i.a === 'ta').length === 2 && P.sns, '30P = 권유 22P(몫 20P + 2P 까지) + SNS 5P(금요일) + TA 3통 · TA 사람은 있는 만큼(2분) ← tc ' + P.tc);
  is(!!store['apex_c6_day_me_2026-12-04'], '아침 권유를 이 기기에 적어 둠(apex_c6_day_<누구>_<날짜>)');
  rows.splice(3, 1); X.g.HOME_V2.paint(); P = X.g.HOME_V2.c6Plan();
  is(P.items.some(i => i.t === '최견본') && P.items.length === 8, '낮에 목록이 바뀌어도 아침 권유는 그대로(고정) — 최견본님이 목록에서 빠져도 권유엔 남음');
  rows.splice(3, 0, { k: 'db', tk: 'CS', id: 'a4', t: '최견본', s: '청약', key: 'db:a4:CS' });
  X.g.HOME_V2.paint(); let h = X.els.hv2.innerHTML;
  is(/class="c6x" data-k="db:a2:AP"><span class="c6x-e">🧾<\/span><div class="c6x-t"><b>🏆 초회상담 <em>4P<\/em><\/b><small><i class="c6x-l">600클럽 · 🎯 오늘 권유<\/i> · /.test(h) && X.g.HOME_V2.C6_HOW.cho.some(w => h.indexOf(' · ' + w + '</small>') > 0) &&
     /HOME_V2\.c6Did\('db:a2:AP'\)">했어요</.test(h), '「지금 이분」 카드 — 600클럽 활동 · 점수 · 어떻게 · [했어요]');
  X.g.HOME_V2.c6Fold(); const hr = X.els.hv2.innerHTML; X.g.HOME_V2.c6Fold();
  is(hr.indexOf('class="c6r"') > 0 && hr.indexOf('class="c6r"') < hr.indexOf('id="hv2Rail"') && /HOME_V2\.c6Go\('db:a5:증권전달','a5'\)/.test(hr) && /<b><span>박견본님 · 계약체결<\/span><em>5P<\/em><\/b>/.test(hr) && !/동행상담<\/span>/.test(hr) && (hr.match(/class="c6r-b"/g) || []).length >= 4,
    '🏆 고객관리 [600클럽] 을 펴면 오늘 권유 — 이름을 누르면 그분 카드(c6Go) · 청약 분은 ✍️ 계약체결(판 X858) · 줄마다 [했어요] 같은 폭');
  is(!/class="c6m-g"/.test(h) && !/class="c6s-g"/.test(h) && /class="c6f-p">0 \/ 30P/.test(h), '총점만 — 이번 달 · 오늘 칸에 통화 몇 P · 만남 몇 P 내역 없음');
  const p0 = X.g.HOME_V2.c6().p, m0 = X.g.HOME_V2.c6Mon().p;
  X.g.HOME_V2.c6Did('db:a2:AP');
  is(X.g.HOME_V2.c6().p === p0 + 4 && X.g.HOME_V2.c6Mon().p === m0 + 4 && /HOME_V2\.c6Did\('db:a2:AP'\)">✓ 했어요</.test(X.els.hv2.innerHTML),
    '[했어요] 한 번 → 오늘 · 이번 달 총점 +4P · 단추는 「✓ 했어요」');
  X.g.HOME_V2.c6Did('db:a2:AP');
  is(X.g.HOME_V2.c6().p === p0, '다시 누르면 취소(−4P)');
  X.g.HOME_V2.c6Did('db:a1:미접촉'); X.g.AR.calls = [{ d: '2026-12-04', w: 'me', b: 'a1' }]; X.g.HOME_V2.paint();
  let it = X.g.HOME_V2.c6Plan().items.filter(i => i.id === 'a1')[0];
  is(it.st === 'rec' && X.g.HOME_V2.c6().p === p0 + 1 && /✓ 기록<\/span>/.test(X.els.hv2.innerHTML), '통화 기록이 생기면 저절로 ✓ — [했어요] 를 눌렀어도 1P 만(두 번 안 셈)');
  DB[3].cAt = '2026-12-04T11:00'; qd['db:a6:부재'] = 1; X.g.HOME_V2.paint();
  P = X.g.HOME_V2.c6Plan();
  is(P.items.filter(i => i.id === 'a4')[0].st === 'rec' && P.items.filter(i => i.id === 'a6')[0].st === 'fin' && X.g.HOME_V2.c6().p === p0 + 1 + 5 + 1,
    '계약일이 오늘 → ✓(계약 5P) · 「지금 이분」 통화 결과로 끝낸 TA → ✓ 끝냄(1P)');
  is(X.g.HOME_V2.c6().R.map(r => r.t).join(',') === '권유 5분,SNS 1건,통화 1통', '남은 권유 = 아직 안 한 분만(17P) → SNS → 통화 30 − 7 − 17 − 5 = 1통 ← ' + X.g.HOME_V2.c6().R.map(r => r.t).join(','));
  const p1 = X.g.HOME_V2.c6().p;
  X.g.HOME_V2.c6X('cho', 1); X.g.HOME_V2.c6X('dong', 1);
  is(X.g.HOME_V2.c6().p === p1 + 14 && /권유 밖 합계 <b>\+14P<\/b>/.test(X.els.hv2Sheet.innerHTML), '＋ 권유 밖에서 한 것 — 초회 +4 · 동행 +10 → 총점에 바로');
  X.g.HOME_V2.c6X('cho', -1); X.g.HOME_V2.c6X('cho', -1);
  is(X.g.HOME_V2.c6().p === p1 + 10, '− 로 빼면 끝 · 0 밑으로 안 내려감');
  X.g.HOME_V2.c6X('dong', -1);
  /* 다음 날 — 어제 ✓ 없는 분은 맨 앞 한 번 */
  X = mk('2026-12-05'); P = X.g.HOME_V2.c6Plan();
  const cr = P.items.filter(i => i.c).map(i => i.t).sort().join(',');
  is(cr === '박견본,신견본,이견본,정견본,한견본', '다음 날 — 어제 ✓ 없는 분(박 · 이 · 정 · 한 · 신)은 「↩ 어제 못 한 분」 으로 맨 앞 · ✓ 된 분은 안 밀림 ← ' + cr);
  is(P.items[0].c === 1 && /↩ 어제 못 한 분/.test(X.els.hv2.innerHTML), '밀린 분이 먼저 · 빨간 「↩ 어제 못 한 분」');
  X = mk('2026-12-06'); P = X.g.HOME_V2.c6Plan();
  const twice = P.items.filter(i => ['박견본', '이견본', '정견본', '한견본', '신견본'].indexOf(i.t) >= 0);
  is(twice.length > 0 && twice.every(i => !i.c), '두 번 밀리진 않음 — 이틀 연속 못 한 분은 원래 계획대로(명단이 안 쌓임) ← ' + twice.map(i => i.t + ':' + i.c).join(','));
  /* 팀원 화면 — 보기만 */
  X = mk('2026-12-04'); X.g.arMyId = () => 'boss'; X.g.HOME_V2.paint();
  const sv = store['apex_c6_day_me_2026-12-04'];
  X.g.HOME_V2.c6Did('db:a5:증권전달');
  is(!/HOME_V2\.c6Did\(/.test(X.els.hv2.innerHTML) && store['apex_c6_day_me_2026-12-04'] === sv && /🎯 오늘 권유/.test(X.els.hv2.innerHTML), '팀원 화면 — 권유는 보이고 [했어요] · ＋ − 단추는 없음 · 눌러도 안 담음');
  /* 🔀 판 X780 — 권유 줄에서 바로 TA · AP · PC · CS (사장님 말씀 2026-12-08 「여기서 한번에 TA-CS 도 선택해서 넘길수 있도록」) */
  {
    const Y = mk('2026-12-09'); const to = []; Y.g.hdbTo = (id, st) => to.push(id + ':' + st); Y.g.hdbCan = r => r.who === 'me';
    Y.g.HOME_V2.c6Fold(); let hy = Y.els.hv2.innerHTML;
    const stOf = id => { const i = hy.indexOf("c6Go('db:" + id); if (i < 0) return null; const j = hy.indexOf('class="c6r-i', i + 1); const seg = hy.slice(i, j < 0 ? hy.length : j); const m = seg.match(/<div class="c6r-st">([\s\S]*?)<\/div>/); return m ? (m[1].match(/class="on"[^>]*>([^<]+)</) || [0, '-'])[1] : ''; };
    is(stOf('a2') === 'AP' && stOf('a4') === 'PC' && /HOME_V2\.c6Stg\('a2','PC'\)/.test(hy) && !/HOME_V2\.c6Stg\('a2','CS'\)/.test(hy), '권유 줄 밑 단계 칸(TA · AP · PC) — 지금 단계가 켜짐(이견본 AP · 옛 뜻 CS 최견본은 PC 청약 · 판 X858) ← ' + stOf('a2') + ',' + stOf('a4'));
    /* 📜 판 X979 — 사장님 말씀 (2026-12-16) 「600클럽 띄어주는거에서 증권전달 칸이 없었어」 → 넷째 칸 증권전달(전달일이 없으면 날짜 창 · check-c6edu) */
    is(stOf('a5') === '증권전달' && /HOME_V2\.c6Stg\('a2','증권전달'\)/.test(hy), '증권전달 분도 단계 칸 — 넷째 칸 증권전달이 켜짐 · 다른 분 줄에도 증권전달 칸 (판 X979) ← ' + stOf('a5'));
    is(stOf('a1') === '-' && stOf('a6') === '-', 'TA 줄도 같은 틀 — 미접촉 · 부재는 켜진 칸 없이 TA · AP · PC · CS');
    is(!/class="c6r-ta"/.test(hy) && /<b><span>김견본님 · TA 전화<\/span><em>1P<\/em><\/b>/.test(hy), '📞 TA 이름 작은 칩 대신 줄(이름 · 권하는 말 · [했어요] · 단계)');
    Y.g.HOME_V2.c6Stg('a2', 'PC'); Y.g.HOME_V2.c6Stg('a2', 'AP'); Y.g.HOME_V2.c6Stg('a2', 'X');
    is(to.join() === 'a2:PC', '누르면 있던 hdbTo(id, 단계) 한 번 — 같은 단계 · 모르는 칸은 안 부름 ← ' + to.join());
    /* 👥 판 X782 「팀원 화면에서도 넘기게」 — hdbCan 이 참이면(대표 · 같은 팀 지점장) 팀원 화면에도 · 거짓이거나 못 읽으면 없음 */
    Y.g.arMyId = () => 'boss'; Y.g.HOME_V2.paint(); hy = Y.els.hv2.innerHTML; Y.g.HOME_V2.c6Stg('a1', 'AP');
    is(/c6r-st/.test(hy) && /HOME_V2\.c6Stg\('a1','AP'\)/.test(hy) && to.join() === 'a2:PC,a1:AP', '👥 판 X782 — 팀원 화면을 볼 때도 단계 칸 · 누르면 그분 고객 단계가 넘어감(hdbCan 참) ← ' + to.join());
    Y.g.hdbCan = () => false; Y.g.HOME_V2.paint(); hy = Y.els.hv2.innerHTML; Y.g.HOME_V2.c6Stg('a4', 'PC');
    is(!/c6r-st/.test(hy) && to.length === 2, '권한이 없으면(hdbCan 거짓) 팀원 화면엔 단계 칸 없음 · 눌러도 안 바뀜');
    delete Y.g.hdbCan; Y.g.HOME_V2.paint(); hy = Y.els.hv2.innerHTML;
    is(!/c6r-st/.test(hy), 'hdbCan 을 못 읽으면 팀원 화면엔 안 섬(내 화면만 예전처럼)');
    Y.g.hdbCan = r => r.who === 'me';
    Y.g.HOME_V2.c6Fold();
    const R3 = []; for (let i = 0; i < 6; i++) R3.push({ k: 'db', tk: '미접촉', id: 'z' + i, t: '티' + i + '견본', s: '처음', key: 'db:z' + i + ':미접촉' });
    const Z = mk('2026-12-10', R3); Z.g.HOME_V2.c6Fold(); let hz = Z.els.hv2.innerHTML;
    const nTa = h => (h.match(/· TA 전화<\/span>/g) || []).length;
    is(nTa(hz) === 4 && /onclick="HOME_V2\.c6TaAll\(\)" aria-expanded="false">📞 TA 2분 더 보기 ⌄/.test(hz), 'TA 는 네 분까지 · 나머지는 「TA 2분 더 보기」 ← ' + nTa(hz));
    Z.g.HOME_V2.c6TaAll(); hz = Z.els.hv2.innerHTML;
    is(nTa(hz) === 6 && /aria-expanded="true">접기 ⌃/.test(hz), '더 보기 → 여섯 분 다 · 「접기」');
    Z.g.HOME_V2.c6TaAll(); Z.g.HOME_V2.c6Fold();
  }
  /* 🏆 판 X780 — 오늘 총점을 내 c600 줄에 창마다 (팀장 아침 카톡이 읽음) */
  {
    const o = JSON.parse(store['apex_c6_day_me_2026-12-09'] || 'null');
    const ks = o && o.tp ? Object.keys(o.tp) : [];
    is(ks.length === 1 && Array.isArray(o.tp[ks[0]]) && typeof o.tp[ks[0]][0] === 'number' && o.tp[ks[0]][1] > 0, '그릴 때 오늘 총점을 [점수, 시각]으로 담음(창 한 칸) ← ' + JSON.stringify(o && o.tp));
    const M = X.g.HOME_V2.c6Mg({ at: '08:00', plan: [{ key: 'k' }], tp: { a: [5, 100], b: [9, 300] } }, { at: '08:00', plan: [{ key: 'k' }], tp: { a: [7, 200], c: [3, 50] } });
    is(JSON.stringify(M.tp) === JSON.stringify({ a: [7, 200], b: [9, 300], c: [3, 50] }), '폰 · PC 합칠 때 창마다 나중 것 — 서로 덮지 않음 ← ' + JSON.stringify(M.tp));
  }
  /* 🌈 판 X778 — 다양하게 */
  {
    const R2 = []; for (let i = 0; i < 7; i++) R2.push({ k: 'db', tk: 'AP', id: 'b' + i, t: '초견본' + i, s: '약속', key: 'db:b' + i + ':AP' });
    R2.push({ k: 'madi', id: 'm1', t: '마견본', s: '계약 한 달', key: 'madi:m1:' });
    for (let i = 0; i < 3; i++) R2.push({ k: 'db', tk: '미접촉', id: 't' + i, t: '티견본' + i, s: '처음', key: 'db:t' + i + ':미접촉' });
    const Y = mk('2026-12-08', R2), P2 = Y.g.HOME_V2.c6Plan();
    const n2 = P2.items.filter(i => i.a !== 'ta').map(i => i.a).join(',');
    is(n2 === 'cho,ref,cho,cho', 'AP 일곱 분이어도 초회는 세 분까지 · 사이에 소개 — 한 가지로 안 몰림 ← ' + n2);
    is(P2.tc === 30 - 14 - 5 && P2.items.filter(i => i.a === 'ta').length === 3, '남은 몫은 TA(30 − 권유 14 − SNS 5 = 11통) ← ' + P2.tc);
    const H = Y.g.HOME_V2.c6How, w1 = H('cho', 'db:b0:AP'), w2 = H('cho', 'db:b0:AP');
    const ws = {}; R2.slice(0, 7).forEach(x => { ws[H('cho', x.key)] = 1; });
    is(w1 === w2 && Y.g.HOME_V2.C6_HOW.cho.indexOf(w1) >= 0 && Object.keys(ws).length >= 2, '권하는 말 — 같은 분 · 같은 날은 그대로 · 분마다 다름(' + Object.keys(ws).length + '가지)');
    Y.g.HOME_V2.c6Fold(); const hy = Y.els.hv2.innerHTML; Y.g.HOME_V2.c6Fold();
    const mo = Y.g.HOME_V2.c6More();
    is(mo && mo.a !== 'myn' && mo.a !== 'ref' && /c6r-i more/.test(hy) && /💡 오늘 한 가지 더 · /.test(hy) && /class="c6r-n" onclick="HOME_V2\.c6Ex\(\)"/.test(hy),
      '💡 오늘 한 가지 더 — 권유에 없는 종류 하나(소개는 이미 있어 건너뜀 · 면담은 지점장만) · 누르면 ＋ − 시트 ← ' + (mo && mo.a));
    const ss = {}; for (let d = 1; d <= 8; d++) { const Z = mk('2026-12-0' + Math.min(9, d + 1), R2.slice(7)); const m = Z.g.HOME_V2.c6More(); if (m) ss[m.a] = 1; }
    is(Object.keys(ss).length >= 2 && !ss.myn, '날마다 돌아감 — ' + Object.keys(ss).join(','));
  }
  const blk = sc.slice(sc.indexOf('var C6_ACT'), sc.indexOf('function paint()')).split(C6S_BLK).join('');
  is(blk.length > 3000 && !/\.from\(|\.rpc\(|\.upsert\(|fetch\(/.test(blk) && (blk.match(/setItem\(/g) || []).length === 3 && (blk.match(/setItem\(C6_ED_KEY,/g) || []).length === 1 && (blk.match(/setItem\(C6_START_LS,/g) || []).length === 1, '담는 자리는 c6Sv 한 칸 + 교육 일정 c6EdSv 한 칸(판 X979 · 내 설정) + 300클럽 위촉일 한 칸(판 X1092) — 서버는 ☁️ 덩어리(판 X770) 하나로만');

  console.log('\n[X770] ☁️ 600클럽 폰 · PC 같이 (사장님 말씀 2026-12-07 「전체 다 공유 되도록! 해야지」)');
  const calls = (C6S_BLK.match(/\.from\('[^']+'\)\.[a-z]+\(/g) || []);
  is(calls.length === 3 && calls.filter(c => /select\($/.test(c)).length === 2 && calls.filter(c => /upsert\($/.test(c)).length === 1 && calls.every(c => /^\.from\('daily_checks'\)/.test(c)) &&
     (C6S_BLK.match(/\.eq\('member_id', me\)/g) || []).length === 2 && /member_id: me, check_date: ds, scope: C6_SC/.test(C6S_BLK) && /C6_SC = 'c600'/.test(C6S_BLK) &&
     !/\.(insert|update|delete|rpc)\(|fetch\(|setItem\(/.test(C6S_BLK),
    '서버 부름은 새 표 없이 daily_checks(체크판 표) 내 줄 읽기 둘 · 담기 하나뿐 · 종류 c600 — ' + calls.join(' | '));
  const MS = fs.readFileSync(path.join(ROOT, 'migration_24_checks.sql'), 'utf8');
  is(/primary key \(member_id, check_date, scope\)/.test(MS) && /with check \(member_id = auth\.uid\(\)\)/.test(MS) && /scope text not null/.test(MS),
    'daily_checks — 열쇠(사람 · 날짜 · 종류) · 쓰기는 내 줄만(RLS) · 종류는 아무 글 → 새 표 · DB 바꿈 없음');
  /* 합치기 */
  const pl = (at, keys, dn) => ({ at, goal: 30, sns: true, tc: 5, plan: keys.map(k => ({ key: k, id: k, k: 'db', a: 'cho', t: k, dn: (dn || []).indexOf(k) >= 0 ? 1 : 0 })), opt: null, man: {}, x: {}, ep: 0 });
  const X0 = box({ apex_home_v2: '1' }, '');
  X0.g.HOME_V2.apply(dyn(X0));
  const Mg = X0.g.HOME_V2.c6Mg;
  let L = pl('09:00', ['p', 'q']), S = pl('08:30', ['a', 'b'], ['b']);
  let M = Mg(L, S);
  is(M.at === '08:30' && M.plan.map(i => i.key).join() === 'a,b' && M.plan[1].dn, '아침 권유는 먼저 짠 쪽(폰 08:30) — PC 가 늦게 열어 따로 짠 것(09:00)은 버림 · 고정이 안 흔들림');
  L = pl('08:30', ['a', 'b']); S = pl('08:30', ['a', 'b']);
  L.man = { a: { a: 'cho' } }; L.mu = { a: 100 }; S.man = { b: { a: 'cho' } }; S.mu = { b: 200 };
  M = Mg(L, S);
  is(!!M.man.a && !!M.man.b, '폰에서 누른 분 + PC 에서 누른 분 — 둘 다 남음(고객마다 따로 합침)');
  S.mu.a = 300;   /* 다른 기기에서 a 를 나중에 취소 */
  M = Mg(L, S);
  is(!M.man.a && !!M.man.b && M.mu.a === 300, '한쪽이 나중에 취소하면 취소가 이김(누른 시각 mu)');
  L.x = { cho: 2 }; L.xu = { cho: 50 }; S.x = { dong: 1 }; S.xu = { dong: 60, cho: 70 };
  M = Mg(L, S);
  is(!M.x.cho && M.x.dong === 1, '＋ − 도 항목마다 나중에 고친 쪽 — 다른 기기에서 초회를 0 으로 내린 게 이김');
  is(Mg(null, S).at === '08:30' && Mg(L, null) === L, '한쪽만 있으면 그대로');
  /* 두 기기 — 가짜 서버 한 줄 */
  const srv = {}, said = [];
  const sbFor = () => ({ from: t => {
    if (t !== 'daily_checks') return { select: () => ({ in: () => ({ then: ok => ok({ data: [] }) }) }) };
    const q = { f: {}, eq(k, v) { this.f[k] = v; return this; }, gte(k, v) { this.f.gte = v; return this; },
      maybeSingle() { const f = this.f; return { then: ok => ok({ data: srv[f.member_id + '|' + f.check_date + '|' + f.scope] ? { items: JSON.parse(srv[f.member_id + '|' + f.check_date + '|' + f.scope]) } : null }) }; },
      then(ok) { const f = this.f; said.push(['pull', f.member_id, f.scope]); ok({ data: Object.keys(srv).filter(k => k.indexOf(f.member_id + '|') === 0 && k.slice(-5) === '|' + f.scope && k.split('|')[1] >= f.gte).map(k => ({ check_date: k.split('|')[1], items: JSON.parse(srv[k]) })) }); } };
    return { select: () => q, upsert: (row, o) => { said.push(['up', row.member_id, row.scope, o && o.onConflict]); srv[row.member_id + '|' + row.check_date + '|' + row.scope] = JSON.stringify(row.items); return { then: () => {} }; } };
  } });
  const dev = () => {
    const st = { apex_home_v2: '1' };
    const X = box(st, '', { db: DB, rows });
    X.g.AR.loaded = true; X.g.AR.calls = [];
    Object.assign(X.g, { CK_ITEMS: CK, hmMsCk: () => ({}), hmIsDone: () => false, hmQdone: () => false, mcalToday: () => '2026-12-04',
      hdbRow: id => DB.filter(r => r.id === id)[0] || null, hdbCan: () => true, mlogRows: () => [], mlogKg: h => h, osClient: sbFor });
    X.g.setTimeout = fn => { fn(); return 1; }; X.g.clearTimeout = () => {};
    X.g.HOME_V2.apply(dyn(X));
    return { X, st };
  };
  DB[3].cAt = ''; DB.forEach(r => { r.who = 'me'; });
  const ph = dev();          /* 📱 폰 — 아침에 먼저 엶 */
  ph.X.g.HOME_V2.paint();
  const k1 = 'me|2026-12-04|c600';
  is(!!srv[k1] && said.some(s => s[0] === 'up' && s[1] === 'me' && s[2] === 'c600' && s[3] === 'member_id,check_date,scope'), '폰에서 아침 권유를 짜면 계정에도 담음(내 줄 · c600)');
  ph.X.g.HOME_V2.c6Did('db:a2:AP');
  is(JSON.parse(srv[k1]).man['db:a2:AP'], '폰 [했어요] → 계정에 바로');
  const pc = dev();          /* 💻 PC — 나중에 엶 */
  pc.X.g.HOME_V2.paint();
  const pp = pc.X.g.HOME_V2.c6Plan(), fp = ph.X.g.HOME_V2.c6Plan();
  is(pp.items.map(i => i.key).join() === fp.items.map(i => i.key).join() && pp.items.filter(i => i.key === 'db:a2:AP')[0].st === 'man' && pc.X.g.HOME_V2.c6().p === ph.X.g.HOME_V2.c6().p,
    'PC 를 열면 폰과 같은 권유 · 폰에서 누른 ✓ · 같은 총점 (' + pc.X.g.HOME_V2.c6().p + 'P)');
  pc.X.g.HOME_V2.c6X('cho', 1); pc.X.g.HOME_V2.c6Did('db:a5:증권전달');
  ph.X.g.HOME_V2.c6Pull();
  is(ph.X.g.HOME_V2.c6().p === pc.X.g.HOME_V2.c6().p && ph.X.g.HOME_V2.c6Plan().items.filter(i => i.key === 'db:a5:증권전달')[0].st === 'man' && /✓ 했어요/.test(ph.X.els.hv2.innerHTML),
    'PC 에서 누른 것(＋ 초회 · 증권 ✓)이 폰에도 — 총점 같음 (' + ph.X.g.HOME_V2.c6().p + 'P)');
  ph.X.g.HOME_V2.c6Did('db:a2:AP');   /* 폰에서 취소 */
  pc.X.g.HOME_V2.c6Pull();
  is(pc.X.g.HOME_V2.c6Plan().items.filter(i => i.key === 'db:a2:AP')[0].st === '' && pc.X.g.HOME_V2.c6().p === ph.X.g.HOME_V2.c6().p, '폰에서 취소하면 PC 에서도 풀림');
  const n0 = said.length; ph.X.g.HOME_V2.paint(); ph.X.g.HOME_V2.paint();
  is(said.slice(n0).filter(s => s[0] === 'up').length === 0, '그냥 다시 그릴 때는 안 올림(서로 밀고 당기지 않음)');
  /* 팀 화면 — 남의 줄을 안 읽고 안 씀 */
  const tm = dev(); tm.X.g.arMyId = () => 'boss'; const n1 = said.length; tm.X.g.HOME_V2.paint(); tm.X.g.HOME_V2.c6Pull();
  is(said.slice(n1).length === 0, '팀원 화면을 볼 땐 서버를 안 부름(내 줄만)');
  /* 서버가 없을 때(로그인 전 · 끊김) — 이 기기에서만 */
  const off = dev(); off.X.g.osClient = () => null; off.X.g.HOME_V2.paint(); off.X.g.HOME_V2.c6Did('db:a2:AP');
  is(off.X.g.HOME_V2.c6Plan().items.filter(i => i.key === 'db:a2:AP')[0].st === 'man', '서버가 안 되면 이 기기에서라도 그대로 됨');
}

/* ── [X1007] 🤖 어제 돌아보기 — 매일 어제를 보고 다듬는다 (사장님 말씀 2026-12-17
   「자비스가 알려주는데 어제 리뷰부터 시작할수 있도록 하는거지 매일매일 어제를 보고 다듬을 수 있도록」 ·
   「칸을 많이 잡아먹는것들을 조금 더 조율할 수 있을까」 · 「응 목각대로 만들어줘」 — 목각 docs/mokgak/오늘_흐름정리.html)
   재는 것 — ★★ 어제 기록이 있으면 인사 바로 밑 맨 위에 서고 <b>어제 날짜 · 어제 수</b>를 적나 · ★★ 기록이 없으면
   <b>지어내지 않고</b> 「어제 기록이 없어요」(1번) · ★★ 「봤어요」 뒤 한 줄로 접히나(키를 안 잡아먹음) ·
   ★★ 🌙 밤에 고른 「내일 다듬을 한 가지」 가 <b>다음 날 아침</b> 그 카드에 그대로 서나(고리) ·
   ★★ 같은 것을 두 곳에 안 적나 — 600클럽 오늘 점수 한 곳 · ⚠ 고객 정보 정리 한 곳(5번 · 0-1번) ── */
{
  const D0 = '2026-12-17', D1 = '2026-12-16';
  const mk = (st, today, seed) => {
    const B = box(st, '', { db: [] });
    Object.assign(B.g, { mcalToday: () => today, mlogRows: () => null, mrtLoad: ds => (seed && ds === D1 ? { d4: true, d5: true, d10: true } : {}) });
    B.g.AR.loaded = true; B.g.AR.calls = seed ? Array.from({ length: 9 }, () => ({ d: D1, w: 'me' })) : [];
    B.g.HOME_V2.apply(dyn(B)); return B;
  };
  const yb = h => { const i = h.indexOf('class="yrv'); if (i < 0) return ''; const j = h.indexOf('class="hv2-g"', i); return h.slice(i, j > 0 ? j : i + 6000); };
  let A = mk({ apex_home_v2: '1' }, D0, true); let h = A.els.hv2.innerHTML, y = yb(h);
  is(!!y && h.indexOf('class="yrv') >= 0 && h.indexOf('class="yrv') < h.indexOf('class="hv2-g"') && /🤖<\/span>[^]*?<b>어제 돌아보기<\/b>/.test(y) && /12월 16일\(수\)/.test(y) && /📞 통화 9 /.test(y) && /🏆 600클럽<\/span><b[^>]*>14P \/ 30P/.test(y) && /✓ 봤어요/.test(y),
    '🤖 어제 돌아보기 — 미션 위 맨 위 · 어제 날짜(12월 16일) · 어제 통화 9통 · 「✓ 봤어요」 (판 X1007)');
  is(/✏️ (오늘 )?다듬을 (것|한 가지)/.test(y), '어제 기록에서 자비스가 「오늘 다듬을 한 가지」 를 골라 적음');
  const tall = y.length;
  A.g.HOME_V2.yrvSeen(); h = A.els.hv2.innerHTML; const y2 = yb(h);
  /* 🧭 판 X1058 A — 봤으면 카드는 안 서고 인사 줄 「🤖 어제 ›」 단추 하나(점수는 단추 설명 · 「N / 30P」 꼴은 오늘 🏆 한 곳) · 누르면 다시 폄 */
  { const hb = h.slice(h.indexOf('class="hello'), h.indexOf('class="hello') + 3000);
    is(!/✓ 봤어요/.test(h) && !/class="yrv[ "]/.test(h) && /class="yrv-o yb"[^>]*onclick="HOME_V2\.yrvOpen\(\)"[^>]*title="어제 14P">🤖 어제/.test(hb) && A.store.apex_hv2_yrv_seen === D0,
      '「봤어요」 뒤엔 인사 줄 「🤖 어제 ›」 단추 하나로 접힘 — 오늘 하루 그대로(이 기기에 오늘 날짜만) · 판 X1058');
    A.g.HOME_V2.yrvOpen(); const h3 = A.els.hv2.innerHTML, y3 = yb(h3); is(/class="yrv[ "]/.test(h3) && !/class="yrv-o yb"/.test(h3) && y3.length > tall / 2, '「🤖 어제 ›」 를 누르면 어제 돌아보기가 다시 펴짐'); }
  const E0 = mk({ apex_home_v2: '1' }, D0, false); const ye = yb(E0.els.hv2.innerHTML);
  is(/자비스 · [^<]*· 기록 없음<\/small>/.test(ye) && !/class="yrv-e"/.test(ye) && !/class="yrv-d"/.test(ye) && !/📞 통화 \d/.test(ye) && !/\d+P \/ 30P/.test(ye), '어제 기록이 없으면 숫자를 안 지어내고 머리 한 줄 「· 기록 없음」 — 빈 상자 · 빈 점 안 세움 (1번 · 판 X1063 A)');
  /* 🌙 밤에 고른 것 → 다음 날 아침 */
  const st = { apex_home_v2: '1' }; const N = mk(st, D0, false);
  N.g.HOME_V2.tunePick('rec', 1);
  const M = mk(st, '2026-12-18', false); const ym = yb(M.els.hv2.innerHTML);
  is(/만난 분 바로 기록/.test(ym), '🌙 어젯밤 고른 「✍️ 만난 분 바로 기록」 이 다음 날 아침 어제 돌아보기 카드에 그대로 섬');
  const L = mk(st, '2026-12-20', false); is(!/만난 분 바로 기록/.test(yb(L.els.hv2.innerHTML)), '사흘 지난 고름은 안 끌고 옴(어제 · 오늘 것만)');
  /* 한 화면 한 답 */
  h = A.els.hv2.innerHTML;
  is((h.match(/고객 정보 정리 안 됨/g) || []).length <= 1, '⚠ 고객 정보 정리는 한 곳(자비스)만 — 600클럽 줄 · 단계 칩 · 말풍선에 또 안 적음');
  is((h.match(/\d+ \/ 30P/g) || []).length <= 1 && !/class="mis-bar"/.test(h), '600클럽 오늘 점수는 한 곳 — 미션 머리 · 막대에 또 안 적음');
}

/* ── [X1012] 🗜 「지금 이분」 카드 마저 줄이기 (사장님 「다음 파트는 뭐 진행해?」 → 「오늘 카드 마저 줄이기」 → 목각 docs/mokgak/오늘_카드줄이기.html 「응」 2026-12-17)
   빼는 단추는 없다 — 자리만 옮긴다. 키(px)는 check-phonefit 처럼 브라우저로 재야 해서 여기선 「무엇이 어디 섰나」 만 본다 */
console.log('\n[X1012] 🗜 「지금 이분」 카드 마저 줄이기 — 빼는 단추 없이 한 줄로');
{
  const B = box({ apex_home_v2: '1' }, '', { goal: true });
  B.g.HOME_V2.apply(dyn(B)); const h = B.els.hv2.innerHTML;
  const cards = h.split('<div class="qc" data-i="').slice(1);
  const call = cards.find(c => /class="qres"/.test(c)) || '', msg = cards.find(c => /class="qmsg one/.test(c)) || '';
  is(cards.length > 0 && cards.every(c => (c.match(/class="qbtns/g) || []).length === 1 && !/class="qchips"/.test(c) && /HOME_V2\.next\(/.test(c) && /오늘은 뒤로/.test(c) && /권할 것/.test(c)),
    '아래 두 줄(🧭 권할 것 · 이분 자세히 / 다음 · 오늘은 뒤로) → 한 줄(qbtns 하나 · qchips 없음) — 네 단추 다 그대로');
  is(!!call && /class="qhelp"/.test(call) && !/class="qmsg help"/.test(call) && !/class="qta"/.test(call) && (call.match(/TA 스크립트 바로/g) || []).length === 1,
    '첫 통화 카드 — 🙋 상황 상자는 한 줄(누르면 한 판) · 📜 TA 스크립트 바로 는 도구 줄 한 곳(두 번 안 섬)');
  is(!!msg && /<i class="le"[^>]*>💬<\/i>/.test(msg) && /class="ed" onclick="HOME_V2\.msgEd\(/.test(msg) && /<div class="lb">/.test(msg),
    '💬 멘트는 한 줄 미리보기 — 갈래 그림(le) · ✏️ 고치기(다음부터 이 문구로 · 판 X825) 그대로 · 펴면 갈래 이름(lb)까지');
  const nd = (msg.match(/<div class="tc">[\s\S]*?<\/div>/) || [''])[0];
  is(/class="tmore"/.test(nd) && /needAll\(/.test(nd), '도구는 한 줄 알약(tc) — 맨 끝 「📋 메뉴 N개 ›」 · 「다른 단계 ›」 도 그 줄 안');
  const c0 = SRC.indexOf('/* 🗜 판 X1012'), css = SRC.slice(c0, SRC.indexOf('\n    ].join', c0) > 0 ? SRC.indexOf('\n    ].join', c0) : c0 + 8000);
  is(/\.qneed \.tc\{display:flex;[^}]*overflow-x:auto/.test(css) && /\.qneed \.tc button\{[^}]*min-height:44px/.test(css) && /\.qres button\{[^}]*min-height:52px/.test(css),
    '알약 · 통화 결과 단추는 누르는 자리 44px 아래로 안 내림(check-tap44 와 같은 뜻)');
}

/* ── [X1015] 🏆 오늘 = 고객관리 [600클럽] 하나로 (사장님 말씀 2026-12-17 「단계별 과 12월 영업활동을 매칭해서 한번에 보이게하고 /
   오늘의 미션이 애매해, 고객관리랑 오늘의 미션을 합쳐 … 네이버캘린더에 모두 연동시켜서 각자 할일들을 알람을 미리 계속 띄어줘야만해 …
   상품전략기가 오늘에 미치는건 고객의 상황에 맞게 안내와 이미지까지 한번에 … 오늘 걸 분 한줄씩 보기는 필요없어」 → 목각 docs/mokgak/오늘_600클럽_하나로.html 「목각대로 전부」)
   재는 것 — ★★ 단계 표 바로 밑에 그 달 영업활동 다섯 칸(📜 증권 전달 칸이 섰나 · 누르면 명단) · ★★ 「한 줄씩 보기」 가 없나 ·
   ★★ 📅 일정 칸 — 오늘 · 이번 주 · 그 달 단추 · 🟢 네이버 줄 · 🔔 는 폰 알람이 서버에 담겼을 때만(모르면 안 담) · 꺼졌으면 켜는 길 ·
   ★★ 🧭 권할 것 → 🖼 그림 한 장 — 상황을 알 때만 단추 · 모르면 「안 만들어요」 · 그림 글에 상품 이름 · 금액 없고 「심사 결과에 따릅니다」 ── */
console.log('\n[X1015] 🏆 오늘 = 고객관리 [600클럽] 하나로 — 단계×그 달 · 📅 내 일정(네이버 · 🔔) · 🖼 권할 것 그림');
{
  const B = box({ apex_home_v2: '1' }, '', { rows: [{ k: 'db', t: '이몽룡', s: '', key: 'db:x1:TA', id: 'x1', tk: 'TA' }],
    db: [{ id: 'x1', who: 'me', stage: 'TA', name: '이몽룡' }, { id: 'd1', who: 'me', stage: '증권전달', name: '홍길동', pAt: '2026-11-12' }, { id: 'd2', who: 'me', stage: '계약완료', name: '성춘향', pAt: '2026-10-30' }] });
  Object.assign(B.g, { meV2Open: () => {}, CK_ITEMS: { day: [['d4', '전화 10통 (하루 목표)', '', '', ''], ['d6', '통화 결과 입력', '', '', 'crm']] }, hmMsCk: () => ({}), hmIsDone: () => false, hmQdone: () => false,
    mcalToday: () => '2026-11-27', hdbRow: id => B.g.AR.db.filter(r => r.id === id)[0] || null, hdbCan: r => r.who === 'me' });
  B.g.AR.loaded = true; B.g.AR.calls = [];
  B.g.HOME_V2.apply(dyn(B)); let h = B.els.hv2.innerHTML;
  /* 🧭 판 X1058 F — 그 달 영업활동은 단계 칸 안 「11월 n」(사장님 고름 「B · 카드 다섯 · 두 층」) · 칸을 누르면 그 단계 분들만 · 좁힌 머리에 「📊 이번 달 명단」 */
  const ac = h.slice(h.indexOf('class="stm-r'), h.indexOf('</div>', h.indexOf('class="stm-r')));
  const mb = h.indexOf('class="act stmmon"') >= 0 ? h.slice(h.indexOf('class="act stmmon"')) : '';
  const cells = (ac.match(/onclick="HOME_V2\.stmPop\('(ta|ap|pc|pdel|cs)'\)"/g) || []).length;
  const mcells = (mb.match(/onclick="HOME_V2\.act\('(ta|ap|pc|pdel|cs)'\)"/g) || []).length;
  /* 📜 증권 전달 칸이 <b>아랫줄에도</b> 섬니다 — 이번 달 전달 1 (판 X1015 부터 사장님이 찾으신 칸) */
  is(cells === 5 && mcells === 5 && /HOME_V2\.act\('pdel'\)"><em>[^<]*증권[^<]*<\/em><b>1<\/b>/.test(mb),
    '단계 다섯 칸 + 그 달 영업활동 다섯 칸 — TA · AP · PC · 📜 증권 전달(이번 달 전달 1) · CS (지금 ' + cells + '칸 · 이번 달 ' + mcells + '칸)');
  B.g.HOME_V2.stm('pdel'); h = B.els.hv2.innerHTML;
  is(/onclick="HOME_V2\.act\('pdel'\)"/.test(h) && /onclick="HOME_V2\.stmPop\(/.test(h), '증권 전달 칸을 누르면 좁힌 머리에 「📊 이번 달 명단」(actSheet) · 「📋 한눈에」(stmPop) — 예전 길 그대로');
  B.g.HOME_V2.stm('pdel');
  B.g.HOME_V2.act('pdel'); const ps = (B.els.hv2Sheet || {}).innerHTML || '';
  is(/증권 전달 — 1건/.test(ps) && /홍길동|홍○/.test(ps) && !/성춘향|성○/.test(ps) && B.g.HOME_V2.actData().pdel.length === 1, '📜 증권 칸을 누르면 그 달 증권 전달한 분 명단 — 지난달 전달은 안 셈(1건)');
  is(!/한 줄씩 보기|오늘 걸 분 \d+명 한 줄씩/.test(h), '「📋 오늘 걸 분 한 줄씩 보기」 는 없음 — 같은 분들을 「지금 이분」 이 넘겨 보여 줌');

  /* 📅 일정 칸 */
  const dd = new Date(), td = dd.getFullYear() + '-' + ('0' + (dd.getMonth() + 1)).slice(-2) + '-' + ('0' + dd.getDate()).slice(-2);
  const W = box({ apex_home_v2: '1' }, '', { db: [] });
  const IT = {}; IT[td] = [{ k: 'nv', t: '홍길동 교육 동행', s: '23:58 · 네이버' }, { k: 'touch', t: '홍길동', s: '23:57 · 연락' }];
  Object.assign(W.g, { mcalItems: () => IT, mcalDay: (it, k) => (it && it[k]) || [], almServerOn: () => true, mcalNow: () => new Date(td + 'T00:00:00Z'),
    NAVER_CAL: { status: () => '🟢 네이버 1개 · 12-17 09:10 기준' } });
  W.g.AR.loaded = true; W.g.HOME_V2.apply(dyn(W)); h = W.els.hv2.innerHTML;
  const wk = h.slice(h.indexOf('id="hv2Week"'), h.indexOf('id="hv2Week"') + 6000);
  is(/<div class="wkt"><button[^>]*>오늘<\/button><button[^>]*>이번 주<\/button><button[^>]*>\d+월<\/button><\/div>/.test(wk), '📅 일정 칸 맨 위 단추 셋 — 오늘 · 이번 주 · 그 달');
  is(/class="tl nv"><span class="t">23:58<\/span><span class="x">🟢 홍길동 교육 동행 <i class="wkb"[^>]*>🔔<\/i>/.test(wk) && /class="wka on">🔔/.test(wk) && /🟢 네이버 1개/.test(wk),
    '🟢 네이버 줄이 이름 그대로 서고 · 시각 있는 일정에 🔔(폰 알람이 서버에 담겼을 때) · 네이버 몇 개 · 언제 기준');
  is(/23:57<\/span><span class="x">[^<]*연락<\/span>/.test(wk) && !/연락 <i class="wkb"/.test(wk), '🔔 는 서버가 30분 전에 울리는 것(약속 · 네이버)에만 — 연락 줄엔 안 담(울린다고 거짓말 안 함)');
  W.g.almServerOn = () => null; W.g.HOME_V2.paint(); let w2 = W.els.hv2.innerHTML;
  is(!/class="wkb"/.test(w2) && !/class="wka/.test(w2.replace(/class="wka s"/g, '')), '폰 알람이 켜졌는지 모르면 🔔 도 「켜져 있어요」 도 안 적음 (1번)');
  W.g.almServerOn = () => false; W.g.HOME_V2.paint(); w2 = W.els.hv2.innerHTML;
  is(/<button type="button" class="wka"[^>]*>🔕 폰 알람이 꺼져 있어요/.test(w2) && !/class="wkb"/.test(w2), '꺼져 있으면 🔔 를 안 달고 켜는 길 한 줄(누르면 달력 · 알람 켜기)');
  W.g.almServerOn = () => true; W.g.HOME_V2.wkGo('mon'); w2 = W.els.hv2.innerHTML;
  is(/class="wkm-d">\d+\/\d+ \([일월화수목금토]\) · 오늘<small>2건<\/small>/.test(w2) && /<button type="button" class="on" onclick="HOME_V2\.wkGo\('mon'\)">/.test(w2) && !/class="wkd"/.test(w2),
    '그 달 단추 — 남은 날마다 「날짜 (요일) · n건」 머리 + 일정 · 요일 띠는 안 섬');
  W.g.HOME_V2.wkGo('td'); is(/class="wkd"/.test(W.els.hv2.innerHTML), '오늘 단추로 돌아오면 요일 띠가 다시 섬');

  /* 🖼 권할 것 그림 */
  const X = box({ apex_home_v2: '1' }, '', { goal: true });
  X.g.HOME_V2.apply(dyn(X)); const hx = X.els.hv2.innerHTML;
  const ks = (hx.match(/HOME_V2\.recPick\('([^']+)'\)/g) || []).map(x => x.replace(/^HOME_V2\.recPick\('|'\)$/g, ''));
  let withCat = '', noCat = '';
  ks.forEach(k => { X.g.HOME_V2.recPick(k); const r = (X.els.hv2Sheet || {}).innerHTML || ''; if (/HOME_V2\.recPic\(/.test(r)) withCat = withCat || r; else noCat = noCat || r; });
  is(/🖼<\/span><div class="tx"><div class="t1">고객에게 보낼 그림 한 장 — 병원비·비급여/.test(withCat), '상황을 아는 분 — 🧭 권할 것 시트에 「🖼 고객에게 보낼 그림 한 장 — 그 상황」');
  is(!noCat || (/그림은 안 만들어요/.test(noCat) && !/HOME_V2\.recPic\(/.test(noCat)), '상황을 모르는 분(이번 달 1위) — 그림 단추 없이 「안 만들어요」 (지어내지 않음)');
  const P0 = SRC.indexOf('function recPicPaint('), PP = SRC.slice(P0, SRC.indexOf('\n  function recPic(', P0));
  is(PP.length > 500 && /가입은 심사 결과에 따릅니다/.test(PP) && /C\.hook/.test(PP) && /C\.dambo/.test(PP) && !/D\.prod|\.nm\b|\.co\b|만원|억/.test(PP),
    '그림 글 = 상품전략기 그 상황 칸(한마디 · 담보 셋 · 빈자리) 그대로 · 상품 · 회사 · 금액 없음 · 「가입은 심사 결과에 따릅니다」');
  const RF = SRC.slice(SRC.indexOf('  function recPic('), SRC.indexOf('  function recPicGo('));
  is(/recPicMask\(nameOf\(x\)\)/.test(RF) && /A\.pic|INW_API/.test(RF) && /cvShare/.test(SRC.slice(SRC.indexOf('  function recPicGo('), SRC.indexOf('  function recPicGo(') + 300)),
    '이름은 가려서(나가는 자리 · 3번) · 그리기 · 저장 · 카톡은 🏠 보험 집 사진과 같은 도구(INW_API · 5번)');
}

console.log(bad ? ('\n✗ ' + bad + '건 어긋남') : '\n✓ 새 오늘 화면은 옛 홈을 안 깨고 시안 차례로 섭니다');
process.exit(bad ? 1 : 0);
