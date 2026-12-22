/* =====================================================================
   app/biseo-follow.sample.js — 견본 자료 (목각 화면 · check-biseo 전용)

   본체의 c6Data · HOME_V2.c6Plan · c6Pool · NB · OS_ASST_Q 를 흉내 냅니다.
   ★ 본체에는 싣지 않습니다. 점수는 여기서도 c6Data() 한 곳에서만 나옵니다.
   ★ 고객 이름은 모두 지어낸 견본입니다 (CLAUDE.md 3번 — 실제 고객 이름 금지).
   ===================================================================== */
(function (G) {
  'use strict';

  function install(T, opt) {
    opt = opt || {};
    var td = opt.td || '2026-12-21';
    var S = { done: {}, ed: false, sns: false, base: 4, store: {}, calls: [] };   /* base = 이미 한 통화 점수 · calls = 오늘 적힌 통화 */
    var TA_PT = 1;   /* 본체 C6_PT.ta — 통화 한 통 1P */

    /* ⚠ 판 X1120 — 본체 c6Plan().items 의 <b>진짜 모양</b>으로 적습니다.
       {key, id, k, a, t(<b>이름</b>), s(단계 꼬리), c(했나)} 이고 <b>p 는 없습니다</b> —
       점수는 C6_ACT[a].p 한 곳에서 옵니다. 목각은 {act,name,cid,p} 로 적어 두었는데,
       그 모양으로 두면 <b>자는 초록인데 본체에선 안 도는</b> 꼴이 됩니다 (8번).
       a 값도 본체 것입니다 — pol(증권전달) · eol(얼찍) · con(계약체결) · cho · ref · ta. */
    var ACT_P = { ta: 1, cho: 4, eol: 3, dong: 10, con: 5, pol: 3, ref: 2, myn: 5, rec: 20, edu: 10 };
    var PLAN = [
      { key: 'k-deliv-choi', id: 'c03', k: 'touch', a: 'pol', t: '홍길동', s: '증권전달 · 만남', c: 0 },
      { key: 'k-meet-yoon',  id: 'c07', k: 'touch', a: 'eol', t: '홍길순', s: '얼찍 · 만남', c: 0, carry: true },
      { key: 'k-ct-lee',     id: 'c05', k: 'db',    a: 'con', t: '홍갑돌', s: 'PC · 만남', c: 0 },
      { key: 'k-ref-lee',    id: 'c05', k: 'db',    a: 'ref', t: '홍갑돌', s: '계약 뒤 소개', c: 0 },
      { key: 'k-cho-kim',    id: 'c01', k: 'db',    a: 'cho', t: '홍말순', s: 'AP · 만남', c: 0 },
      { key: 'k-cho-park',   id: 'c02', k: 'db',    a: 'cho', t: '홍판서', s: 'AP · 전화', c: 0 }
    ];
    /* 본체 c6Day(ds) 는 <b>줄의 배열</b>입니다 — {k,id,t,who} (일정 시각은 따로 옵니다) */
    var SCHED = [
      { t: '13:00', cid: 'c05', act: 'ct' },
      { t: '14:00', cid: 'c01', act: 'cho' },
      { t: '16:30', cid: 'c02', act: 'cho' }
    ];
    /* 본체 c6EdDay(ds) 도 <b>줄의 배열</b>입니다(없으면 []) */
    var ED = { id: 'ed-1221', t: '09:00', title: '아침 교육 — 실손 4세대 바뀐 점', p: 2, place: '지점 교육장' };
    var SNS_P = 2, GOAL = opt.goal || 30;

    function pts() {
      var p = S.base;
      PLAN.forEach(function (it) { if (S.done[it.key]) p += ACT_P[it.a] || 0; });
      if (S.ed) p += ED.p; if (S.sns) p += SNS_P;
      p += S.calls.length * TA_PT;        /* 적힌 통화 — 본체에서는 AR.calls 가 셉니다 */
      return p;
    }
    function pending() {
      var p = 0; PLAN.forEach(function (it) { if (!S.done[it.key]) p += ACT_P[it.a] || 0; });
      if (!S.ed) p += ED.p; if (!S.sns) p += SNS_P; return p;
    }

    /* ⚠ 판 X1120 — 600클럽 함수는 본체에서 <b>HOME_V2 안</b>에 있습니다(window 가 아닙니다).
       재어 보니 window.c6Data · c6Td … 열하나가 다 undefined 였습니다. 견본이 window 에 꽂아 두면
       <b>자는 초록인데 본체에선 안 도는</b> 꼴이 됩니다 — 견본을 본체 모양에 맞춥니다 (8번). */
    T.OS = { profile: { name: opt.me || '지은' } };
    /* 본체 hdbCall(dbId, 결과) 의 견본 짝 — calls 표에 한 줄 넣는 자리입니다.
       같은 분을 두 번 적지 않습니다(본체도 줄마다 한 번씩 누릅니다). */
    T.hdbCall = function (cid, result) {
      if (!cid) return false;
      S.calls.push({ cid: cid, result: result, d: td });
      return true;
    };
    /* 머리띠가 지던 말 — 본체 osBriefKind/osBriefLabel/osTodayStr 의 견본 짝.
       본체와 달리 시계를 보지 않고 견본이 못 박아 둔 시각(now)을 봅니다 — 재는 자가 흔들리지 않게. */
    T.osTodayStr = function () { return td; };
    T.osBriefKind = function () { var h = (opt.now ? new Date(opt.now) : new Date(td + 'T08:20:00')).getHours(); return h < 11 ? 'morning' : h < 17 ? 'day' : 'evening'; };
    T.osBriefLabel = function (k) { return ({ morning: '아침 브리핑', day: '주간 브리핑', evening: '퇴근 전 브리핑' })[k] || '브리핑'; };
    T.c6Data = function () {                       /* ★ 점수는 여기 한 곳 */
      var p = pts(), need = Math.max(0, GOAL - p - pending());
      return { p: p, goal: GOAL, R: need ? ['통화 ' + need + '통'] : [] };
    };
    T.HOME_V2 = {
      c6Td: function () { return td; },
      c6Data: function () {                       /* ★ 점수는 여기 한 곳 */
        var p = pts(), need = Math.max(0, GOAL - p - pending());
        return { p: p, goal: GOAL, R: need ? ['통화 ' + need + '통'] : [] };
      },
      c6Plan: function () { return { items: PLAN.map(function (it) { var o = {}; for (var k in it) o[k] = it[k]; o.c = S.done[it.key] ? 1 : 0; return o; }) }; },
      c6Did: function (key) { S.done[key] = true; },
      c6EdCk: function () { S.ed = true; },
      c6EdDay: function () { return [{ id: ED.id, t: ED.t, title: ED.title, p: ED.p, place: ED.place, done: S.ed }]; },
      c6Day: function () { return SCHED.slice(); },
      c6SnsDay: function () { return opt.sns !== false; },
      c6Tamin: function () { return 3; },
      c6ActAll: function () {
        var A = { sns: { lb: 'SNS', t: 'SNS', p: SNS_P } };
        Object.keys(ACT_P).forEach(function (k) { A[k] = { t: k, p: ACT_P[k], how: '' }; });
        A.pol.t = '증권전달'; A.eol.t = '얼찍'; A.con.t = '계약체결'; A.cho.t = '초회상담'; A.ref.t = '소개 여쭙기'; A.ta.t = 'TA 전화';
        return A;
      },
      c6Ld: function (d) { return S.store[d] || null; },
      c6Sv: function (d, o) { var r = S.store[d] = S.store[d] || {}; for (var k in o) r[k] = JSON.parse(JSON.stringify(o[k])); },
      crm: function (cid) { if (T.console) T.console.log('[견본] 고객 창 열기 —', cid); },
      paint: function () {},
      c6Pool: function () { return POOL(); },
      c6How: function (a) { return HOW(a); }
    };
    /* 📣 SNS — 본체는 snsDid() 가 ckToggle('day','d10') 을 부릅니다 */
    T.snsDid = function () { S.sns = true; };
    T.hmMsCk = function () { return { d10: S.sns }; };
    /* 🙈 이름 가리기 — 견본은 안 가립니다(본체 hmFullNm 의 가리지 않은 쪽과 같은 답) */
    T.hmFullNm = function (x) { return x == null ? '' : ('' + x); };
    /* ⚠ 판 X1120 — 본체 c6Pool().rows 의 진짜 모양은 <b>{nm, pos, go, ds}</b> 입니다.
       누구인지는 go 안에 있습니다. cid · ta · line 은 본체에 <b>없습니다</b> (8번). */
    function POOL() {
      return { need: 5, rows: [
        { nm: '임꺽정', pos: 'TA', go: "HOME_V2.crm('c11','')", ds: '' },
        { nm: '이몽룡', pos: 'TA', go: "HOME_V2.crm('c12','')", ds: '' },
        { nm: '성춘향', pos: 'TA', go: "HOME_V2.crm('c13','')", ds: '' },
        { nm: '변학도', pos: 'TA', go: "HOME_V2.crm('c14','')", ds: '' },
        { nm: '방자', pos: 'TA', go: "HOME_V2.crm('c15','')", ds: '' },
        { nm: '향단', pos: 'TA', go: "HOME_V2.crm('c16','')", ds: '' },
        { nm: '놀부', pos: 'TA', go: "HOME_V2.crm('c17','')", ds: '' },
        { nm: '흥부', pos: 'TA', go: "HOME_V2.crm('c18','')", ds: '' },
        { nm: '심청', pos: 'TA', go: "HOME_V2.crm('c19','')", ds: '' },
        { nm: '심봉사', pos: 'TA', go: "HOME_V2.crm('c20','')", ds: '' },
        { nm: '월매', pos: 'TA', go: "HOME_V2.crm('c21','')", ds: '' }
      ] };
    }
    function HOW(a) {                              /* 본체에선 분마다 · 날마다 다른 말 */
      var H = {
        deliv: '증권 직접 드리려고 왔어요. 혹시 주변에 보험 때문에 고민하시는 분 계시면 저 한 번만 소개해 주세요.',
        meet:  '지나가다 얼굴 뵈러 왔어요. 요즘 가게는 어떠세요?',
        ct:    '지난번에 정한 그대로예요. 여기 서명만 해 주시면 오늘부터 보장이 시작돼요.',
        ref:   '오늘 믿고 맡겨 주셔서 감사해요. 이렇게 챙겨 드릴 만한 분 한 분만 떠올려 주실래요?',
        cho:   '오늘은 가입 얘기 안 해요. 지금 가지고 계신 것부터 같이 정리해 볼게요.',
        ta:    '안녕하세요, ○○○ 설계사예요. 지난번 이야기 이후로 별일 없으셨어요? 짧게 안부 여쭈려고 전화드렸어요.'
      };
      return H[a] || '';
    };
    T.NB = {
      rows: [
        { kind: 'consult_prep', cid: 'c01', body: {
          check: ['지금 실손이 몇 세대인지 (지인 말로는 2세대)', '아이가 내년 초등학교 입학 — 자녀 보장 관심', '회사 단체보험 범위'],
          avoid: ['종신 이야기 먼저 꺼내지 않기 — 소개한 분이 "부담 주지 말라" 부탁'] } }
      ],
      content: [{ title: '실손 4세대, 이번에 바뀐 세 가지', body: '오늘 아침 교육 내용으로 3줄 정리 — 사진은 교육장 칠판.' }]
    };
    T.OS_ASST_Q = {
      claimsFix: function () { return opt.claims0 ? [] : [
        { cid: 'c31', name: '장화', note: '진단서 사본 다시 요청' },
        { cid: 'c32', name: '홍련', note: '영수증 날짜 빠짐' }
      ]; },
      dueConsults: function () { return [{ cid: 'c05' }]; },
      recontact: function () { return [
        { cid: 'c41', name: '콩쥐', memo: '"월요일 오전에 다시 전화 주세요"' },
        { cid: 'c42', name: '뺑덕어멈', memo: '견적 비교해 보고 연락 달라고 함' }
      ]; }
    };

    T.go = function (v) { if (T.console) T.console.log('[견본] go', v); };
    T.__BSF_SAMPLE = S;
    return S;
  }

  var API = { install: install };
  G.BSF_SAMPLE = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
