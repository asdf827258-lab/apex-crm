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

    var PLAN = [
      { key: 'k-deliv-choi', act: 'deliv', cid: 'c03', name: '홍길동', p: 2, line: '40대 · 종신 계약 지난주 · 증권 오늘 도착' },
      { key: 'k-meet-yoon',  act: 'meet',  cid: 'c07', name: '홍길순', p: 1, line: '어제 못 뵌 분 · 근처 카페 운영', carry: true },
      { key: 'k-ct-lee',     act: 'ct',    cid: 'c05', name: '홍갑돌', p: 5, line: '30대 · 실손+암 설계 확정 · 서명만 남음' },
      { key: 'k-ref-lee',    act: 'ref',   cid: 'c05', name: '홍갑돌', p: 3, line: '계약 뒤 소개 한 분 여쭙기' },
      { key: 'k-cho-kim',    act: 'cho',   cid: 'c01', name: '홍말순', p: 3, line: '35세 · 지인 소개 · 첫 만남' },
      { key: 'k-cho-park',   act: 'cho',   cid: 'c02', name: '홍판서', p: 3, line: '29세 · 블로그 보고 연락' }
    ];
    var SCHED = [
      { t: '13:00', cid: 'c05', act: 'ct' },
      { t: '14:00', cid: 'c01', act: 'cho' },
      { t: '16:30', cid: 'c02', act: 'cho' }
    ];
    var ED = { id: 'ed-1221', t: '09:00', title: '아침 교육 — 실손 4세대 바뀐 점', p: 2, place: '지점 교육장' };
    var SNS_P = 2, GOAL = opt.goal || 30;

    function pts() {
      var p = S.base;
      PLAN.forEach(function (it) { if (S.done[it.key]) p += it.p; });
      if (S.ed) p += ED.p; if (S.sns) p += SNS_P;
      p += S.calls.length * TA_PT;        /* 적힌 통화 — 본체에서는 AR.calls 가 셉니다 */
      return p;
    }
    function pending() {
      var p = 0; PLAN.forEach(function (it) { if (!S.done[it.key]) p += it.p; });
      if (!S.ed) p += ED.p; if (!S.sns) p += SNS_P; return p;
    }

    T.C6_TAMIN = 3;
    T.C6_ACT = { sns: { lb: 'SNS', p: SNS_P } };
    T.ME = { name: opt.me || '지은' };
    T.c6Td = function () { return td; };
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
      c6Plan: function () { return { items: PLAN.map(function (it) { var o = {}; for (var k in it) o[k] = it[k]; o.done = !!S.done[it.key]; return o; }) }; },
      c6Did: function (key) { S.done[key] = true; },
      c6EdCk: function () { S.ed = true; },
      c6SnsCk: function () { S.sns = true; }
    };
    T.c6EdDay = function () { return { id: ED.id, t: ED.t, title: ED.title, p: ED.p, place: ED.place, done: S.ed }; };
    T.c6Day = function () { return { items: SCHED }; };
    T.c6SnsDay = function () { return opt.sns !== false; };
    T.hmMsCk = function () { return { d10: S.sns }; };
    T.c6Pool = function () {
      return { rows: [
        { cid: 'c11', name: '임꺽정', ta: true, line: '작년 실손 청구 도와드린 분' },
        { cid: 'c12', name: '이몽룡', ta: true, line: '자녀 보험 문의했던 분' },
        { cid: 'c13', name: '성춘향', ta: true, line: '3년 전 계약 · 갱신 시기' },
        { cid: 'c14', name: '변학도', ta: true, line: '이직했다고 들은 분' },
        { cid: 'c15', name: '방자', ta: true, line: '결혼 소식' },
        { cid: 'c16', name: '향단', line: '세미나 참석자' },
        { cid: 'c17', name: '놀부', line: '지인 모임에서 명함 교환' },
        { cid: 'c18', name: '흥부', line: '블로그 댓글 남긴 분' },
        { cid: 'c19', name: '심청', line: '소개받은 분' },
        { cid: 'c20', name: '심봉사', line: '작년 상담만 하고 보류' },
        { cid: 'c21', name: '월매', line: '육아휴직 중' }
      ] };
    };
    T.c6How = function (a) {                       /* 본체에선 분마다 · 날마다 다른 말 */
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
    T.c6Ld = function (d) { return S.store[d] || null; };
    T.c6Sv = function (d, o) { var r = S.store[d] = S.store[d] || {}; for (var k in o) r[k] = JSON.parse(JSON.stringify(o[k])); };
    T.openCustomer = function (cid) { if (T.alert) T.alert('고객 창 열기 — ' + cid + ' (견본)'); };
    T.go = function (v) { if (T.console) T.console.log('[견본] go', v); };
    T.__BSF_SAMPLE = S;
    return S;
  }

  var API = { install: install };
  G.BSF_SAMPLE = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
