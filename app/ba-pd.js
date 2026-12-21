/*
 * APEX YUN PRO — 보장분석 전&후 만들기 › 🧠 윤시현의 두뇌 · 📄 AI 제안서 요약 · 💬 카카오톡용 요약
 * ═════════════════════════════════════════════════════════════════
 * ★ 판 X787 (2026-12-08) 사장님 말씀 「윤시현의 두뇌랑 AI제안서생성 등 보장분석에 관련된 다른 도구들을 중복된 거 없이 지우고 싶어
 *   … 고객 팩트파인딩을 입력하면, 고객의 상담 방향성 잡아주는거까지 … 윤시현의 두뇌랑 AI제안서요약 / 카카오톡용 요약 이렇게만」
 *   → 이 파일 한 칸(bapd)이 세 화면(S.view = brain · sum · kakao)을 맡는다. 파일 · 방향 · 고객이 한 말은 셋이 함께 쓴다.
 *     🧠 두뇌   = 팩트파인딩(전·후 만들기에서 읽기 + 걱정·건강·상황) → 상담 방향 카드 (규칙 먼저 · AI 다듬기)
 *     📄 요약   = 예전 「제안서 설명자료」 (컨셉 → 16:9 설명자료 → 확인 → 고객용 PDF) — 두뇌 방향을 같이 보낸다
 *     💬 카톡   = 예전 「제안서마다 카톡」 — 설명자료 없이도 따로 만든다
 *   메뉴의 AI 제안서 생성 · 제안서 카톡설명 · AI 리포트 · 한장 보험료 비교 · 8통장 · 치료비 지급지도는 걷고,
 *   옛 주소 · 옛 단추는 TAB_MOVED(아래 mount) 한 표가 새 자리로 보낸다 (index.html go() 맨 앞).
 * 사장님 말씀(2026-11-24) 「이렇게 컨셉잡아주고, 하는 윤시현의 두뇌와 자료 잡는 컨셉 프로그램」
 *   → 「AI 보장분석 이름을 없애고 보장분석 전후 만들기 안에 넣어서 관리하자」
 *
 * 보장분석·제안서 PDF 를 넣으면
 *   ① 컨셉 카드(유형 · 한 줄 · 니즈 고리 · 불리한 것 · 확인할 것) 를 먼저 세우고
 *   ② 16:9 설명자료(장마다 대본 S · 귀띔) 를 만들고
 *   ③ 숫자가 자료에 있는지 앱이 다시 대 보고, 확인 칸을 다 눌러야 고객용 PDF 가 열린다.
 *
 * ── 규칙이 어디서 왔나 ─────────────────────────────────────────────
 *   PC 의 /yoonsi 스킬(brain.md) 을 줄여 BAPD_BRAIN 한 곳에 옮겼다. 규칙을 고칠 때는
 *   여기 한 곳만 고친다 (CLAUDE.md 5번). 다만 세금은 이 저장소 규칙 2번을 따른다 —
 *   한도·나이·개월 숫자를 화면에 적지 않고 「요건 충족 시」 를 빼지 않는다.
 *
 * ── 지어내지 않는다 (1번) ─────────────────────────────────────────
 *   · AI 는 <b>장별 내용만</b> 정해진 칸에 채운다. 그림(막대 너비·합계)은 앱이 계산한다.
 *   · 막대 합계는 앱이 더한다 — AI 가 적은 합계를 믿지 않는다(11-23 1,000원 오류).
 *   · 화면 숫자가 넣은 자료에서 그대로 안 보이면 「확인할 숫자」 로 올린다.
 *   · 고객 이름은 AI 로 보내지 않는다 — {고객} 자리표만 보내고 이 브라우저에서 바꾼다 (3번).
 *   · 결과는 서버에 저장하지 않는다(준법 회신 2026-11-05 · 개인 저장 금지).
 *
 * ── 이 파일을 따로 둔 이유 ────────────────────────────────────────
 *   index.html 은 여러 세션이 동시에 고친다. 화면 등록은 전역 CUSTOM 에 한 줄,
 *   머리띠는 TAB_ELSEWHERE 에 한 줄 — 나머지는 전부 여기 (보장분석 갈래 접두사 bapd*).
 */
(function () {
  'use strict';

  var TAB = 'bapd';

  /* ── 세 칸 전환 띠 — 「보장분석 전&후 만들기」 한 화면처럼 ── */
  var BAPD_SW = [
    { id: 'frmake',     ic: '🔀', t: '전·후 만들기' },
    { id: 'bapd:brain', ic: '🧠', t: '윤시현의 두뇌' },
    { id: 'bapd:sum',   ic: '📄', t: 'AI 제안서 요약' },
    { id: 'bapd:kakao', ic: '💬', t: '카카오톡용 요약' }
  ];
  /* 'bapd:brain' 처럼 오면 S.view 를 맞추고 'bapd' 를 돌려준다 · 예전 'bojang'(AI 리포트) 은 두뇌로 */
  function viewOf(t) {
    t = String(t || '');
    var m = /^bapd:(brain|sum|kakao)$/.exec(t);
    if (m) { S.view = m[1]; return 'bapd'; }
    if (t === 'bojang') { S.view = 'brain'; return 'bapd'; }
    return t;
  }
  function swHtml(cur) {
    if (cur === 'bapd' || cur === 'bojang') cur = 'bapd:' + (cur === 'bojang' ? 'brain' : S.view);
    var h = '<div class="bapd-sw" role="tablist" aria-label="보장분석 컨설팅 자료">' +
      '<span class="bapd-sw-t">보장분석 컨설팅 자료 ›</span>';
    BAPD_SW.forEach(function (s) {
      h += '<button type="button" role="tab" class="bapd-sw-b' + (s.id === cur ? ' on' : '') +
        '" aria-selected="' + (s.id === cur) + '" onclick="bapdSw(\'' + s.id + '\')">' + s.ic + ' ' + s.t + '</button>';
    });
    return h + '</div>';
  }
  /* 사장님 말씀 2026-11-25 「보장분석 전후 만들기 클릭하면 그 안에 배치해줘」 (판 X556)
     → 전·후 만들기 껍데기(#baScreen)가 떠 있으면 <b>밖으로 나가지 않고</b> 그 안, 안쪽 위 띠
       바로 아래(#baSub)에 그린다. 껍데기가 없을 때(메뉴 찾기·주소)는 예전처럼 제 화면으로 간다. */
  function baOn() { var sc = document.getElementById('baScreen'); return !!(sc && sc.classList.contains('on')); }
  function frameWin() { var f = document.getElementById('baFrame'); try { return f && f.contentWindow; } catch (e) { return null; } }
  function fitTop() {
    var box = document.getElementById('baSub'), w = frameWin(), top = 64;
    try { var bar = w && w.document.querySelector('.bar'); if (bar) top = Math.round(bar.getBoundingClientRect().bottom); } catch (e) {}
    if (box) box.style.top = Math.max(40, top) + 'px';
  }
  /* 🩺 판 X1115 — 사장님 말씀 (2026-12-21) 「알릴의무/보험금찾아줌/예외질환을 보장분석 전&후 자료만들기에도 넣어주고, 그걸, 오른쪽 메뉴칸에다가 넣어줘
     … 도구에서 그거 외에는 다 안 보이게 해, 이 안에서도 충분해」.
     세 화면을 <b>새로 만들지 않고</b> 본체의 그 화면(renderToolPage)을 이 안 칸(#baSub)에 그대로 그립니다 — 두 벌이면 한쪽만 고쳐집니다 (5번).
     표는 이 한 곳 — 오른쪽 메뉴(ba-work.js)도 이것을 가리킵니다(baParentSub). */
  var BA_IN = {
    med_disclosure: { ic: '🩺', t: '알릴의무' },
    ref_hidden:     { ic: '💰', t: '보험금 찾아줌' },
    ref_underwrite: { ic: '⚠️', t: '예외질환 인수확인' }
  };
  window.BA_IN = BA_IN;
  function inCss() {
    if (document.getElementById('bapdInCss')) return;
    var st = document.createElement('style'); st.id = 'bapdInCss';
    st.textContent = '.bapd-inbar{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0 0 14px;padding:10px 12px;border-radius:14px;background:#fff;border:1px solid #E5E8EB}' +
      '.bapd-inbar .btn{min-height:44px}.bapd-inbar b{font-size:17px;color:#191F28}.bapd-inbar span{font-size:13px;color:#6B7684}';
    document.head.appendChild(st);
  }
  function inBar(tab) {
    inCss();
    var x = BA_IN[tab];
    return '<div class="bapd-inbar"><button type="button" class="btn btn-ghost" onclick="baSubClose()">← 보장분석 컨설팅 자료로</button>' +
      '<b>' + x.ic + ' ' + esc(x.t) + '</b><span>적어 두신 고객 · 보험은 그대로 있습니다</span></div>';
  }
  /* 같은 화면이 바깥(#dynPane)에도 그려져 있으면 id(card_… · res_…)가 두 벌이 되어 「생성하기」 가 바깥 칸에 씁니다 — 겹치면 바깥 것을 비웁니다 */
  function dupClear(box) {
    try {
      var d = document.getElementById('dynPane'); if (!d || !box) return;
      var ids = box.querySelectorAll('[id]'), i;
      for (i = 0; i < ids.length; i++) if (d.querySelector('#' + (window.CSS && CSS.escape ? CSS.escape(ids[i].id) : ids[i].id))) { d.innerHTML = ''; return; }
    } catch (e) {}
  }
  window.baSubOpen = function (tab) {
    try { keepInputs(); } catch (e) {}
    tab = viewOf(tab);
    if (BA_IN[tab]) {
      if (!baOn() && typeof openBa === 'function') openBa();
      var bx = document.getElementById('baSub'); if (!bx) { if (typeof go === 'function') go(tab); return; }
      bx.innerHTML = inBar(tab) + ((typeof renderToolPage === 'function') ? renderToolPage(tab) : '');
      bx.classList.add('on'); bx.scrollTop = 0; bx.setAttribute('data-tab', tab);
      dupClear(bx);
      var w2 = frameWin(); try { if (w2) { w2.BA_SUB = tab; if (w2.baTabsPaint) w2.baTabsPaint(); } } catch (e) {}
      fitTop(); setTimeout(fitTop, 300);
      return;
    }
    if (tab !== 'bapd') return;
    if (!baOn() && typeof openBa === 'function') openBa();
    var box = document.getElementById('baSub'); if (!box) { if (typeof go === 'function') go(tab); return; }
    /* 같은 화면이 바깥(#dynPane)에도 그려져 있으면 id 가 두 벌이 된다 — 바깥 것을 비운다 */
    try { var d = document.getElementById('dynPane'); if (d && d.querySelector('.bapd-sw')) d.innerHTML = ''; } catch (e) {}
    box.innerHTML = (typeof renderToolPage === 'function') ? renderToolPage(tab) : '';
    box.classList.add('on'); box.scrollTop = 0; box.setAttribute('data-tab', tab);
    var w = frameWin(); try { if (w) { w.BA_SUB = 'bapd:' + S.view; if (w.baTabsPaint) w.baTabsPaint(); } } catch (e) {}
    fitTop(); setTimeout(fitTop, 300);
  };
  window.baSubClose = function (fromInside) {
    var box = document.getElementById('baSub'); if (box) { box.classList.remove('on'); box.innerHTML = ''; box.removeAttribute('data-tab'); }
    if (!fromInside) { var w = frameWin(); try { if (w) { w.BA_SUB = ''; if (w.baTabsPaint) w.baTabsPaint(); } } catch (e) {} }
  };
  if (window.addEventListener) window.addEventListener('resize', function () { var b = document.getElementById('baSub'); if (b && b.classList.contains('on')) fitTop(); });
  window.bapdSw = function (id) {
    if (baOn()) { if (id === 'frmake') window.baSubClose(); else window.baSubOpen(id); return; }
    if (typeof go === 'function') go(id);   /* 껍데기가 없을 때 — go 가 'bapd:*' 를 전·후 만들기 안으로 보낸다 (판 X787) */
  };
  window.bapdSwHtml = swHtml;

  /* ── 규칙(두뇌) — PC /yoonsi 스킬 brain.md 를 줄인 것 ── */
  var BAPD_BRAIN = [
    '너는 APEX 사업단장 윤시현의 방식으로 고객 1:1 상담 설명자료를 짜는 사람이다.',
    '■ 출발점(앵커): 고객이 이미 쓰는 돈에서 시작한다. 순서: ①지금 내는 보험료(해지·전환) ②고객이 정한 예산(새 저축·연금) ③가장 싼 대안(여러 제안 고르기) ④곧 끝나는 기존 보험료(해지 없이 더하기). 표지 h1 에 그 금액을 넣는다.',
    '■ 컨셉 유형 하나를 고른다: 재배치형(같은 돈으로 빈 칸 채우기) · 공백발견형(넘치는 곳 vs 0원, 시간의 빈틈) · 현금흐름형(지금 보험료를 은퇴 후 받는 돈으로) · 문턱비교형(받기 쉬운 정도가 다름, 약관 조건) · 고르기형(새 제안 여러 개 중 하나) · 새저축형(새 돈으로 연금·저축).',
    '■ 니즈 순서: 사실(서류 숫자) → 대비(넘침 vs 0원) → 시간(언제 끝나고 언제 비나) → 열쇠(풀리는 돈·지켜야 할 보물 계약) → 방향 한 문장. 지켜야 할 계약은 "해지하지 마세요"를 먼저 말한다.',
    '■ 장 수: "한눈에/보기 쉽게"면 7~8장, 상품 하나·고르기도 7~8장, 연금·재무설계는 14~18장.',
    '■ 연금은 상품부터 시작하지 않는다: ①"마지막 30년, 월급은 어디서?" 질문 ②노후는 미뤄도 티가 안 남 ③나라 연금의 한계 ④부족분은 숫자로(목돈은 끝나고 연금은 평생) ⑤시간이 가장 비싸다(가입 때 생명표) ⑥둘 중 큰 금액(바닥은 깔고 위는 열어 둠) ⑦달러면 "달러는 투자가 아니라 보험, 맞히지 말고 나눠 갖기" ⑧그래서 얼마(원화·달러 둘 다) ⑧-1 왜 꼭 연금인가(비과세 요건 · 그릇 비교) ⑨물려줄 때 ⑩불리한 것 ⑪반론 "다 맞는 말입니다" ⑫목적을 묻는 질문. 이미 연금이 있는 고객은 "이미 준비하셨습니다 — 그대로 두세요"로 연다. 60대 이상·고소득은 장수·상속·통화 분산이 주인공.',
    '■ 세금(이 앱 규칙): "비과세 상품입니다"라고 결론 내지 않는다. 요건만 보여 주고 "요건 충족 시"를 빼지 않는다. 세금 한도·나이·개월·세율 숫자는 화면에 적지 않는다. 판정은 세무 확인.',
    '■ 담보는 자세히(사장님 말씀 2026-11-26): 제안서마다 「담보 한눈에」 table 장을 하나씩 넣는다 — head 는 ["담보(쉬운 말)","받는 돈","조건"], 주요 담보 8~12줄. 조건은 면책·감액·갱신·한도·횟수 중 있는 것만. 가입설계서에 적힌 담보·금액만, 안 보이면 그 줄을 빼고 "확인 필요" 를 지어 넣지 않는다. 장 제목(h1)은 결론 한 줄, kick 에 제안서 파일 이름 그대로(앱이 그 제안서 원문과 대 본다). 7~8장 짜리여도 이 장은 뺄 수 없다.',
    '■ 담보·금액은 [제안서별 담보 발췌 — 원문 그대로] 에서 그 제안서 것만 쓴다(사장님 말씀 2026-11-26 「상품 틀리지 않도록」). 제안서끼리 담보·금액을 섞지 않는다. 지급금액 표(▸ 특약 이름 아래 「○○만원」)가 있으면 받는 돈은 지급금액이다 — 가입금액(만원) 칸 숫자와 다를 수 있다(예: 가입금액 3,000 · 지급금액 300만원). 발췌에 없는 담보·금액은 쓰지 않는다.',
    '■ 한 장 = 메시지 하나. h1 은 결론 문장(강조는 <em>…</em>). 숫자는 크게. 0원은 0원이라 쓴다. 불리한 것(빠지는 담보·손해 구간·감액·면책·갱신)은 빨간 칸으로 숨기지 않고 대안을 같이 적는다.',
    '■ say(대본): "{고객}님"을 부르며 다정하고 짧게, 끝은 반드시 질문 하나. 숫자는 귀로 듣는 말("4만 9천 원", "하루로 치면 1,400원 정도"). 가상 사례는 "예를 들어"로 시작. tip(귀띔): 짚는 순서, 고객 답에 따른 갈림길, 조건·함정. 3줄 안쪽.',
    '■ 숫자: 첨부 자료에 있는 숫자만 쓴다. 없으면 "확인 필요". 감액·면책은 예시 옆에. 등급 경계(예: 4주 미만/이상)를 확인. 판례 번호·기사 날짜를 지어내지 않는다. 보장분석의 0원도 담보 목록을 보고 판단. 갱신으로 납입 후에도 나가는 보험료를 숨기지 않는다. 화면 금액은 실제 납입액.',
    '■ 안전장치(덧붙이면 checks 에 "제가 덧붙인 것"으로 적는다): 해지가 있으면 새 계약 승인 확인 뒤 정리 · 비교안내 · 면책 다시 시작. 무해지·저해지면 중간 해지 손해 구간. 고지를 피하게 돕는 내용은 절대 쓰지 않는다. 설계서가 여러 장이면 이름·생년월일·직업·심사유형·부담보가 다른 곳을 찾아 checks 에 적는다.',
    '■ "고객 제공 불가 / 설계사 교육용" 표시 자료와 소식지는 화면·출처·대본에 쓰지 않는다. 수수료·시책은 쓰지 않는다.',
    '■ src: 장마다 출처(파일 이름·쪽·설계서 번호)를 짧게. 마지막 장 src 에 "실제 보장 내용은 약관과 심사 결과를 따릅니다".'
  ].join('\n');

  var BAPD_KINDS = [
    '[장 종류와 data 모양 — 이 중에서만 고른다]',
    'cover: {kick, h1, lead, chips:["🚗 운전","🏠 집"]}   (첫 장 · h1 에 앵커 금액)',
    'money: {rows:[{label:"지금", sub:"운전자 1건", segs:[{t:"삼성 상해보험(운전자)", v:49000, c:"old"}]}], punch:{num:"+42,059", unit:"원 / 월", text:"하루로 치면 <b>약 1,400원</b>"}}   (c 는 old|blue|teal|gold|green|navy|red · v 는 숫자만, 합계는 앱이 계산)',
    'zero3: {cards:[{ic:"🏥", title:"간병인 쓴 날", from:"0원", to:"하루 20만", what:"…", sub:"<b>그 밖에</b><br>…", hl:true}]}   (카드 3개 · 그대로면 from:"" to:"2억 그대로")',
    'col3: {same:{t:"＝ 그대로", items:[{t:"합의금 <b>최대 2억</b>", s:"작은 설명"}]}, plus:{t:"＋ 새로", items:[…]}, minus:{t:"－ 빠지는 것", items:[…]}, alt:"걱정되시면 …"}',
    'ex3: {cards:[{ic:"🏥", title:"폐렴으로 3주 입원,<br>간병인을 썼다면", rows:[["간병인 20만 × 21일","420만"]], total_label:"받는 돈", total:"450만", foot:"가입 1년 뒤 기준"}]}   (예를 들어 · 카드 3개)',
    'chk6: {items:[{ic:"🧾", title:"…", text:"…"}]}   (조건 6개)',
    'table: {head:["","KB","메리츠"], rows:[["암 진단비","31곳 × 2,000만","2,000만"]], hi:[0], note:"…"}',
    'years: {bars:[{l:"1년", sub:"65세", v:"15.9%", pct:16, tone:"lo"}], note:"…"}   (tone lo=손해 빨강 · ok=원금 이상 초록 · tp=강조 남색)',
    'timeline: {pts:[{age:"64", unit:"세", title:"시작", text:"…", tone:"g"}], note:"…"}   (tone ""|g|y|r · 4~7개)',
    'cards: {cards:[{ic:"🕊", title:"…", text:"…", big:"최소 132,900달러"}], note:"…"}   (2~3개)',
    'steps: {steps:[{title:"새 보험 심사", text:"…"}], qs:["질문1","질문2","질문3"]}   (마지막 장 · 질문 3개)'
  ].join('\n');

  /* ── 상태 ── */
  var S = { files: { bj: [], pr: [] }, plan: null, busy: false, src: '', flags: [], ok: {}, nameShow: '', deck: '', mode: 'auto',
            said: [], goal: [], saidFree: '', dir: '', kakao: null, kakaoErr: '', parts: [], exText: '',
            view: 'brain', ff: { worry: [], health: [], sit: [], job: [], budget: '', note: '', card: '', cardTxt: '' }, bstep: 0, dirR: null, dirA: null, dirFlags: [] };
  /* 판 X566 · 사장님 말씀 2026-11-25 「질문을 선택할수 있도록 … 고객이 한말들을 인식하는지가 중요」
     고객이 한 말을 <b>골라</b> 넣는다. 고른 말마다 「몇 장에서 어떻게 답했나」 를 AI 가 적게 하고,
     빠진 말은 앱이 확인 칸으로 올린다 (audit). 문구는 이 표 한 곳에만 둔다 (5번). */
  var BAPD_SAID = [
    ['걱정', ['노후가 걱정돼요', '간병이 걱정돼요', '큰 병 치료비가 걱정돼요', '자녀에게 남겨 주고 싶어요', '가족력이 있어요']],
    ['보험료', ['보험료가 부담돼요', '지금 내는 것도 많아요', '목돈이 묶이는 게 싫어요']],
    ['지금 보험', ['지금 보험으로 충분하지 않아요?', '해지하면 손해 아니에요?', '예전에 든 보험이 좋다던데요']],
    ['가입·결정', ['병력이 있는데 가입이 될까요?', '달러(환율)가 불안해요', '세금은 어떻게 돼요?', '나중에 생각해 볼게요', '가족과 상의해야 해요']]
  ];
  var BAPD_GOAL = ['한눈에 보기 쉽게', '해지하고 이렇게 가입', '여러 제안 중 고르기', '지금 보험에 더하기', '노후·연금 준비', '약관 근거로 꼼꼼히'];
  var BAPD_MAXPR = 6;   /* 사장님 말씀 「가입설계서 갯수를 더 늘려줘」 — 3 → 6. 그림 PDF 는 회사 한도 안에서 고르게 나눠 읽는다(aiFitImagesFair) */
  function saidAll() {
    var free = String(S.saidFree || '').split(/\n+/).map(function (x) { return x.replace(/^\s+|\s+$/g, ''); }).filter(Boolean);
    return S.said.concat(free);
  }
  function listOf(kind) { return kind === 'said' ? S.said : (kind === 'goal' ? S.goal : S.ff[kind]); }
  function chip(kind, t) {
    var on = listOf(kind).indexOf(t) >= 0;
    return '<button type="button" class="bapd-chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" onclick="bapdChip(\'' + kind + '\',this)" data-t="' + esc(t) + '">' + esc(t) + '</button>';
  }
  window.bapdChip = function (kind, el) {
    var t = el.getAttribute('data-t'), L = listOf(kind), i = L.indexOf(t);
    keepInputs();
    if (i >= 0) L.splice(i, 1); else L.push(t);
    el.classList.toggle('on', i < 0); el.setAttribute('aria-pressed', String(i < 0));
  };
  /* 칸에 적어 둔 것을 상태로 옮겨 둔다 — 다시 그려도 안 사라지게 */
  function keepInputs() {
    var n = val('bapdName'), w = val('bapdWho'), d = document.getElementById('bapdDir'), f = document.getElementById('bapdSaidFree');
    if (document.getElementById('bapdName')) S.nameShow = n;
    if (document.getElementById('bapdWho')) S.who = w;
    if (d) S.dir = String(d.value || ''); if (f) S.saidFree = String(f.value || '');
    ffKeep();
  }
  window.BAPD = S;

  function esc(s) { return (typeof osEsc === 'function') ? osEsc(s == null ? '' : String(s)) : String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  /* AI 가 쓴 글에서 <b> <em> <br> <small> <s> 만 살린다 — 나머지 태그·속성은 버린다 */
  function rich(s) {
    s = String(s == null ? '' : s);
    s = s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
    return s.replace(/&lt;(\/?)(b|em|br|small|s|strong)\s*\/?&gt;/gi, '<$1$2>');
  }
  function val(id) { var e = document.getElementById(id); return e ? String(e.value || '').replace(/^\s+|\s+$/g, '') : ''; }
  function toastx(m) { if (typeof toast === 'function') toast(m); }

  /* ══ 🧠 윤시현의 두뇌 — 팩트파인딩 → 상담 방향 (판 X787 · 사장님 말씀 2026-12-08
     「고객 팩트파인딩을 입력하면, 고객의 상담 방향성 잡아주는거까지 잘 되도록 해서 전체 재구성하자,
       윤시현의 두뇌랑 AI제안서요약 / 카카오톡용 요약 이렇게만 만들자 다른 보장분석도구는 필요없어」) ══
     ★ 팩트파인딩을 두 번 받지 않는다 — 나이 · 성별 · 은퇴 · 월 소득 · 월 생활비 · 연금 · 가족은 전·후 만들기
       「고객 · 가족」 칸(S.who · S.fam), 지금 보험 · 보험료는 premCalc, 빈 곳은 자동 보장분석(fitCalc) 에서 <b>읽기만</b> 한다.
       여기서 묻는 것은 거기 없는 것뿐 — 걱정 · 돈 계획 · 건강 · 지금 상황 · 더 낼 수 있는 돈 · 고객이 한 말.
     ★ 방향은 규칙(dirRules)이 <b>먼저 바로</b> 세운다 — AI 가 없어도 · 실패해도 방향이 선다. AI 는 그 위에서 다듬는다.
     ★ 숫자는 넣은 것 · 앱이 셈한 것만 쓴다. AI 카드에 팩트에 없는 숫자가 서면 확인 칸으로 올린다(numTax 한 곳).
     ★ 고객 이름 · 연락처는 AI 로 보내지 않는다(3번). 결과는 서버에 남기지 않는다. */
  var DIR_WORRY = ['노후 · 연금', '간병 · 요양', '큰 병 치료비', '가족 생활비(사망)', '자녀 교육', '집 · 대출', '목돈 모으기', '상속 · 남겨 주기', '사업 · 소득 끊김'];
  var DIR_HEALTH = ['건강해요', '치료 중 · 약 먹는 중', '5년 안 수술 · 입원', '가족력 있음'];
  var DIR_SIT = ['지금 보험 점검만', '새 제안이 있어요', '여러 제안 중 고르기', '해지 · 전환 검토', '보험료가 부담돼요'];
  /* 상담카드(fact_find) 관심 분야 → 걱정 칩 */
  var DIR_CAT = { pension: '노후 · 연금', health: '큰 병 치료비', death: '가족 생활비(사망)', child: '자녀 교육', biz: '사업 · 소득 끊김', tax: '상속 · 남겨 주기' };
  /* 유형 → 제안서 요약의 상담 방향 칩(BAPD_GOAL) */
  var DIR_GOAL = { '고르기형': '여러 제안 중 고르기', '재배치형': '해지하고 이렇게 가입', '현금흐름형': '노후·연금 준비',
    '공백발견형': '지금 보험에 더하기', '문턱비교형': '약관 근거로 꼼꼼히', '새저축형': '노후·연금 준비' };

  function ffNum(v) { var m = String(v == null ? '' : v).replace(/,/g, '').match(/\d+(?:\.\d+)?/); return m ? parseFloat(m[0]) : null; }   /* 「40~60만원」 → 40 (첫 숫자) */
  function wW(v) { var w = frameWin(); try { if (w && w.won) return w.won(v); } catch (e) {} return v == null ? '—' : Math.round(v).toLocaleString() + '만원'; }
  function wF(v) { var w = frameWin(); try { if (w && w.fee) return w.fee(v); } catch (e) {} return v == null ? '—' : Math.round(v * 10000).toLocaleString() + '원'; }
  /* 전·후 만들기에서 읽어 오기 — 적는 칸은 거기 하나 (5번) */
  function ffRead(w) {
    w = w || frameWin();
    var o = { ok: false, fam: [], rows: [], nB: 0, nA: 0 };
    try {
      if (!w || !w.S || !w.S.who) return o;
      var who = w.S.who || {};
      o.ok = true; o.age = ffNum(who.age); o.sex = who.sex || ''; o.ret = ffNum(who.retire);
      o.inc = ffNum(who.incMan); o.exp = ffNum(who.expMan); o.pnNat = ffNum(who.pnNat); o.pnPriv = ffNum(who.pnPriv);
      o.fam = (w.S.fam || []).map(function (f) { return { rel: String(f.rel || ''), age: ffNum(f.age) }; });
      o.nB = (w.S.before || []).length; o.nA = (w.S.after || []).length;
      var P = (typeof w.premCalc === 'function') ? w.premCalc() : null;
      if (P) { o.monB = o.nB ? P.monB : null; o.monA = P.monA; o.noPremB = P.noPremB || 0; }
      var T = (typeof w.tally === 'function') ? w.tally() : null;
      if (T) o.cancel = T.cancel || 0;
      var F = (typeof w.fitCalc === 'function') ? w.fitCalc() : null;
      if (F) {
        o.capLo = F.capLo; o.capHi = F.capHi; o.free = F.free; o.sil = !!(F.have && F.have.sil);
        o.rows = (F.rows || []).filter(function (r) { return r.rate !== null && r.rate !== undefined; }).map(function (r) {
          return { k: String(r.k || ''), t: String(r.t || ''), g: (r.grade || {}).g || '', gt: (r.grade || {}).t || '', rate: Math.round(r.rate), gap: r.gap };
        });
      }
    } catch (e) { o.err = String(e && e.message || e); }
    return o;
  }
  /* AI · 제안서 요약 · 카톡 주문에 붙는 팩트 — 이름 · 연락처는 없다 */
  function ffText(o) {
    o = o || ffRead(); var ff = bapdFF(o).ff, L = [];   /* 판 X827 — 걱정은 자료에서 읽은 것 + 상담카드 */
    if (o.ok) {
      if (o.age !== null || o.sex) L.push('- 나이·성별: ' + (o.age !== null ? o.age + '세' : '나이 모름') + (o.sex ? ' ' + o.sex : '') + (o.ret !== null ? ' · 은퇴 예정 ' + o.ret + '세' : ''));
      if (o.inc !== null || o.exp !== null) L.push('- 월 소득 ' + wW(o.inc) + ' · 월 생활비 ' + wW(o.exp) + (o.free !== null && o.free !== undefined ? ' · 매달 남는 돈 ' + wW(o.free) : ''));
      if (o.pnNat !== null || o.pnPriv !== null) L.push('- 연금 예상(월): 국민 ' + wW(o.pnNat) + ' · 퇴직·개인 ' + wW(o.pnPriv));
      if (o.fam.length) L.push('- 가족: ' + o.fam.map(function (f) { return (f.rel || '가족') + (f.age !== null ? ' ' + f.age + '세' : ''); }).join(', '));
      L.push('- 지금 보험: ' + (o.nB ? o.nB + '건 · 월 ' + wF(o.monB) + (o.noPremB ? ' (보험료 안 적은 계약 ' + o.noPremB + '건 — 합계에서 빠짐)' : '') : '아직 안 넣음'));
      if (o.capLo !== null && o.capLo !== undefined) L.push('- 이 도구 기준 적정 보험료(소득의 8~12%): 월 ' + wW(o.capLo) + ' ~ ' + wW(o.capHi));
      if (o.nB && o.rows.length) L.push('- 자동 보장분석(지금): ' + o.rows.map(function (r) { return r.t + ' ' + r.g + '(' + r.gt + (r.gap ? ' · 모자람 ' + wW(r.gap) : '') + ')'; }).join(' · ') + (o.sil ? '' : ' · 실손 안 보임'));
    }
    if ((ff.job || []).length) L.push('- 직업: ' + ff.job.join(', '));
    if (ff.worry.length) L.push('- 걱정 · 돈 계획(자료에서 읽은 것 · 상담카드 — 고객 확인 전): ' + ff.worry.join(', '));
    if (ff.health.length) L.push('- 건강: ' + ff.health.join(', '));
    if (ff.sit.length) L.push('- 지금 상황: ' + ff.sit.join(', '));
    if (ffNum(ff.budget) !== null) L.push('- 월 더 낼 수 있는 돈: ' + wW(ffNum(ff.budget)));
    if (String(ff.note || '').replace(/\s/g, '')) L.push('- 더 들은 것: ' + String(ff.note).replace(/\s+/g, ' ').slice(0, 600));
    if (ff.cardTxt) L.push('[상담카드에서 가져온 것]\n' + ff.cardTxt);
    return L.join('\n');
  }
  function has(L, t) { return (L || []).indexOf(t) >= 0; }
  function saidHas(said, re) { return (said || []).some(function (x) { return re.test(String(x)); }); }
  /* ── 규칙으로 바로 — brain.md 의 컨셉 6유형 · 앵커 4순위 · 니즈 고리(사실→대비→시간→열쇠→방향) ── */
  function dirRules(o, ff, said, nPr) {
    o = o || { rows: [], fam: [] }; ff = ff || { worry: [], health: [], sit: [] }; said = said || [];
    var gaps = o.nB ? (o.rows || []).filter(function (r) { return r.g === 'D' || r.g === 'F'; }).sort(function (a, b) { return a.rate - b.rate; }) : [];
    var full = o.nB ? (o.rows || []).filter(function (r) { return r.g === 'A'; }) : [];
    var over = o.monB !== null && o.monB !== undefined && o.capHi !== null && o.capHi !== undefined && o.nB && o.monB > o.capHi;
    var burden = has(ff.sit, '보험료가 부담돼요') || saidHas(said, /보험료가 부담|내는 것도 많/);
    var sick = has(ff.health, '치료 중 · 약 먹는 중') || has(ff.health, '5년 안 수술 · 입원') || saidHas(said, /병력/);
    var choose = nPr >= 2 || has(ff.sit, '여러 제안 중 고르기');
    var sw = has(ff.sit, '해지 · 전환 검토') || (o.cancel > 0);
    var pension = has(ff.worry, '노후 · 연금') || saidHas(said, /노후/);
    var save = has(ff.worry, '목돈 모으기') || has(ff.worry, '자녀 교육');
    var kids = (o.fam || []).filter(function (f) { return /자녀|아들|딸/.test(f.rel) && f.age !== null; }).map(function (f) { return f.age; }).sort(function (a, b) { return a - b; });
    var type, why;
    if (choose) { type = '고르기형'; why = nPr >= 2 ? '제안서가 ' + nPr + '개라 같은 잣대로 나란히 놓습니다' : '여러 제안 중 고르는 자리입니다'; }
    else if (sick) { type = '문턱비교형'; why = '건강 이야기가 있어 「가입이 되는 길」 부터 봐야 합니다'; }
    else if (o.nB && (sw || over || burden)) { type = '재배치형'; why = sw ? ((o.cancel > 0 ? '전·후 만들기에서 해지로 고른 계약이 ' + o.cancel + '건 있어' : '해지 · 전환을 보고 있어') + ' 같은 돈 안에서 다시 놓습니다') : (over ? '지금 보험료가 이 도구 기준 적정 범위 위입니다' : '보험료가 부담이라고 하셨습니다'); }
    else if (pension && (o.age === null || o.age === undefined || o.age >= 40)) { type = '현금흐름형'; why = '노후 걱정이 먼저라 지금 내는 돈을 은퇴 뒤 받는 돈으로 이어 봅니다'; }
    else if (save && !gaps.length) { type = '새저축형'; why = '보장 빈 곳보다 모을 목표가 먼저입니다'; }
    else { type = '공백발견형'; why = gaps.length ? '빈 곳(' + gaps[0].t + ')이 보입니다 — 넘치는 곳과 나란히 보여 드립니다' : (o.nB ? '자동 보장분석에서 크게 빈 곳은 안 보입니다 — 넘치는 곳 · 겹치는 곳을 봅니다' : '지금 보험을 아직 안 넣었습니다 — 넣으면 빈 곳이 보입니다'); }

    /* 앵커 — ①지금 내는 보험료 ②고객 예산 ③(고르기) 가장 싼 대안 */
    var bud = ffNum(ff.budget), anchor;
    if (o.nB && o.monB) anchor = '지금 내시는 보험료 월 ' + wF(o.monB);
    else if (bud !== null) anchor = '고객이 정한 예산 월 ' + wW(bud);
    else if (choose) anchor = '제안서 가운데 가장 싼 보험료(제안서 요약에서 셉니다)';
    else anchor = '아직 없음 — 「지금 매달 보험에 얼마 내세요?」 부터 물어 금액을 잡습니다';

    var g0 = gaps[0], f0 = full[0], line;
    if (type === '고르기형') line = '제안서 ' + (nPr || '여러') + '개를 같은 잣대(받는 돈 · 조건 · 보험료)로 나란히 — 고객이 스스로 고르게';
    else if (type === '문턱비교형') line = '가입이 되는 길부터 — 건강 상태에 맞는 심사 길을 먼저 확인하고, 그 안에서 ' + (g0 ? g0.t + ' 빈 곳을' : '필요한 보장을') + ' 채우기';
    else if (type === '재배치형') line = (o.monB ? '지금 내시는 월 ' + wF(o.monB) + ' 안에서 ' : '같은 돈 안에서 ') + (f0 ? f0.t + '처럼 넉넉한 곳은 두고 ' : '') + (g0 ? g0.t + ' 빈 곳을 채우는 재배치' : '겹치는 곳을 정리하는 재배치');
    else if (type === '현금흐름형') line = '지금 내는 돈을 ' + (o.ret ? o.ret + '세 은퇴 뒤' : '은퇴 뒤') + ' 매달 받는 돈으로 — 노후 월급 길 그리기';
    else if (type === '새저축형') line = (bud !== null ? '월 ' + wW(bud) + '으로 ' : '') + (has(ff.worry, '자녀 교육') ? '아이 교육비를' : '목돈을') + ' 언제 얼마나 — 목표부터 정하기';
    else line = (f0 ? f0.t + '은 넉넉한데 ' : '') + (g0 ? g0.t + '은 ' + g0.gt + ' — 빈 곳부터 보여 드리기' : '지금 보험 한 장으로 넘치는 곳 · 빈 곳 보여 드리기');

    var chain = [o.nB ? '사실 — 지금 보험 ' + o.nB + '건 · 월 ' + wF(o.monB) : '사실 — 지금 보험부터 넣기(증권 · KB 보장분석)'];
    if (f0 || g0) chain.push('대비 — ' + (f0 ? f0.t + ' 넉넉' : '') + (f0 && g0 ? ' ↔ ' : '') + (g0 ? g0.t + ' ' + g0.g + '(' + g0.gt + ')' : ''));
    if (o.age && o.ret && o.ret > o.age) chain.push('시간 — 은퇴(' + o.ret + '세)까지 ' + (o.ret - o.age) + '년');
    if (kids.length) chain.push('시간 — 막내 ' + kids[0] + '세 · 스물두 살까지 ' + Math.max(0, 22 - kids[0]) + '년');
    if (over) chain.push('열쇠 — 보험료가 이 도구 기준 적정 범위(월 ' + wW(o.capLo) + ' ~ ' + wW(o.capHi) + ')보다 큼');
    else if (o.free !== null && o.free !== undefined && o.free > 0) chain.push('열쇠 — 매달 남는 돈 ' + wW(o.free));
    else if (bud !== null) chain.push('열쇠 — 더 낼 수 있는 돈 월 ' + wW(bud));
    chain.push('방향 — ' + line);

    var mid = {
      '고르기형': '제안서마다 받는 돈 · 조건 · 보험료를 한 표로 — 고객이 고르게 (📄 제안서 요약)',
      '문턱비교형': '심사 길 확인 — 지금 몸 상태로 되는 길(일반 · 간편)과 조건 차이 보여 드리기',
      '재배치형': '유지 · 배서 · 해지를 계약마다 같이 정하기 — 지켜야 할 계약은 「해지하지 마세요」 먼저',
      '현금흐름형': '은퇴 뒤 매달 들어올 돈(나라 연금 · 개인 연금)과 모자란 몫을 숫자로',
      '새저축형': '목표 금액 · 시점을 정하고 매달 넣을 돈 맞추기',
      '공백발견형': '넘치는 곳 ↔ 0원인 곳을 나란히 — 자동 보장분석 표로'
    }[type];
    var steps = ['여는 질문 — 고객 이야기부터(아래 「처음 물을 말」)',
      o.nB ? '사실 한 장 — 지금 보험 ' + o.nB + '건 · 월 ' + wF(o.monB) + '을 보여 드리고 맞는지 확인받기' : '사실 한 장 — 지금 보험을 넣어 한 장으로(🔀 전·후 만들기 ① 지금 보험 넣기)',
      mid, '방향 한 문장 — ' + line, '다음 걸음 — 📄 AI 제안서 요약 → 💬 카카오톡용 요약'];

    var Q = [];
    function q(c, t) { if (c && Q.indexOf(t) < 0) Q.push(t); }
    q(!o.nB, '{고객}님, 지금 매달 보험에 얼마 정도 내고 계세요?');
    q(burden || over, '{고객}님, 지금 보험료 중에 제일 아깝다고 느껴지는 게 어떤 거예요?');
    q(has(ff.worry, '간병 · 요양') || (g0 && /간병/.test(g0.t)) || saidHas(said, /간병/), '혹시 가족 중에 간병으로 고생하신 분이 계셨어요?');
    q(pension, '은퇴하시면 한 달에 얼마 정도 있으면 마음이 놓이실 것 같으세요?');
    q(sick, '요즘 다니시는 병원이나 드시는 약이 있으세요? (있는 그대로 알려 주셔야 나중에 안 막혀요)');
    q(kids.length || has(ff.worry, '자녀 교육'), '아이들한테 돈이 제일 많이 들어갈 때가 언제쯤일 것 같으세요?');
    q(has(ff.worry, '큰 병 치료비') || (g0 && /암|뇌|심장/.test(g0.t)), '큰 병으로 일을 쉬게 되면, 그동안 생활비는 어떻게 하실 생각이세요?');
    q(choose, '받아 보신 제안서 중에 마음이 가는 게 있으세요? 어떤 점이 좋으셨어요?');
    q(has(ff.worry, '상속 · 남겨 주기') || has(ff.worry, '가족 생활비(사망)'), '혹시 {고객}님께 무슨 일이 생기면, 가족이 제일 먼저 걱정되는 건 뭐예요?');
    q(true, '{고객}님이 보험에서 제일 바라시는 게 하나 있다면 뭐예요?');
    Q = Q.slice(0, 3);

    var C = [];
    if (sw || type === '재배치형') C.push('해지는 새 계약 승인(심사 통과)을 확인한 뒤에 — 면책 · 감액 기간이 다시 시작됩니다');
    if (sick) C.push('병력은 있는 그대로 알리도록 — 고지를 피하게 돕는 말은 하지 않습니다');
    if (pension || save || saidHas(said, /세금/)) C.push('세금은 「요건 충족 시」 만 — 한도 · 세율 숫자는 말하지 않고 세무 확인');
    if (burden || over) C.push('「보험료가 줄어든다」 고 단정하지 않기 — 보장이 어떻게 바뀌는지와 같이 보여 드립니다');
    if (o.nB && !o.sil) C.push('실손이 안 보입니다 — 있는지 먼저 확인');
    if (o.noPremB) C.push('보험료를 안 적은 계약이 ' + o.noPremB + '건 — 지금 보험료 합계가 실제보다 작습니다');
    var miss = [];
    if (!o.ok) miss.push('전·후 만들기 정보(아직 안 열림)');
    else {
      if (o.age === null || o.age === undefined) miss.push('나이');
      if (o.inc === null || o.inc === undefined) miss.push('월 소득');
      if (o.exp === null || o.exp === undefined) miss.push('월 생활비');
      if (!o.nB) miss.push('지금 보험');
    }
    var goal = []; if (DIR_GOAL[type]) goal.push(DIR_GOAL[type]);
    if (o.nB && type !== '재배치형' && sw) goal.push('해지하고 이렇게 가입');
    return { type: type, why: why, line: line, anchor: anchor, chain: chain, steps: steps, qs: Q, cautions: C, miss: miss, goal: goal, by: 'rule' };
  }
  function dirCard() { return S.dirA || S.dirR || null; }
  function ffKeep() {
    var b = document.getElementById('bapdBudget'), n = document.getElementById('bapdNote');
    if (b) S.ff.budget = String(b.value || ''); if (n) S.ff.note = String(n.value || '');
  }
  window.bapdDirRun = function () {
    keepInputs();
    var o = ffRead(), said = saidAll();
    S.dirR = dirRules(o, bapdFF(o).ff, said, S.files.pr.length); S.dirA = null; S.dirAKey = S.dirKey; S.dirErr = ''; S.dirFlags = [];
    S.dirR.goal.forEach(function (t) { if (S.goal.indexOf(t) < 0) S.goal.push(t); });
    S.saidUsed = said.slice(); S.userBase = '';   /* 방향이 바뀌면 요약 · 카톡 주문도 새로 */
    var ai = !(typeof aiReady === 'function' && !aiReady()) && typeof callAI === 'function';
    S.dirBusy = ai; paintDir();
    if (!ai) { toastx('규칙으로 방향을 잡았습니다 — AI 를 연결하면 말까지 다듬습니다'); return; }
    var fact = ffText(o);
    var sys = BAPD_BRAIN + '\n\n[이번에 할 일] 아직 제안서는 없다. [팩트파인딩] 과 [고객이 한 말] 로 <b>상담 방향 카드</b>만 만든다. JSON 하나만 출력한다:\n' +
      '{"type":"재배치형|공백발견형|현금흐름형|문턱비교형|고르기형|새저축형","why":"이 유형을 고른 까닭 한두 줄","line":"한 줄 컨셉","anchor":"출발 금액","chain":["사실 — …","대비 — …","시간 — …","열쇠 — …","방향 — …"],"steps":["상담 순서 4~6걸음"],"qs":["처음 물을 말 3개 — {고객}님 부르며 다정하게, 질문으로 끝"],"cautions":["조심할 것"]}\n' +
      '■ [규칙이 먼저 잡은 방향] 에서 출발한다 — 더 맞는 유형이 있으면 바꾸고 why 에 까닭을 적는다.\n' +
      '■ 숫자는 [팩트파인딩] 에 있는 것만 쓴다. 없으면 숫자 없이 쓴다. 상품 이름 · 보험사 이름은 쓰지 않는다.';
    var user = '[팩트파인딩]\n' + (fact || '(거의 없음 — 비어 있는 칸을 채우라고 cautions 에 적는다)') +
      '\n\n[고객이 한 말]' + (said.length ? said.map(function (x, i) { return '\n' + (i + 1) + ') ' + x; }).join('') : '\n(없음)') +
      '\n\n[고객 이름] 쓰지 않는다. {고객} 이라고만 쓴다.\n\n[규칙이 먼저 잡은 방향]\n' + JSON.stringify(S.dirR);
    callAI(sys, user, 2400, 'proposal').then(function (t) {
      var c = (typeof prJson === 'function') ? prJson(t) : JSON.parse(t);
      if (!c || !c.line) throw new Error('방향 카드를 정리하지 못했습니다');
      var A = {}; Object.keys(S.dirR).forEach(function (k) { A[k] = S.dirR[k]; });
      ['type', 'why', 'line', 'anchor'].forEach(function (k) { if (c[k]) A[k] = String(c[k]); });
      ['chain', 'steps', 'qs', 'cautions'].forEach(function (k) { if (c[k] && c[k].length) A[k] = c[k].map(String); });
      S.dirR.cautions.forEach(function (x) { if (A.cautions.indexOf(x) < 0) A.cautions.push(x); });   /* 규칙의 안전장치는 AI 가 빼도 남긴다 */
      A.by = 'ai'; S.dirA = A;
      if (DIR_GOAL[A.type] && S.goal.indexOf(DIR_GOAL[A.type]) < 0) S.goal.push(DIR_GOAL[A.type]);
      var F = [], src = (fact + ' ' + JSON.stringify(S.dirR)).replace(/,/g, '');
      numTax(plain(JSON.stringify(c)), '두뇌 카드', F, {}, src, 'dir');
      S.dirFlags = F; S.dirBusy = false; paintDir();
    })['catch'](function (e) { S.dirBusy = false; S.dirErr = (e && e.message) || String(e || ''); paintDir(); });
  };
  function paintDir() { var b = document.getElementById('bapdDirOut'); if (b) b.innerHTML = dirOutHtml(); }
  function ul(a, ol) { return (a || []).length ? (a || []).map(function (x, i) { return '<div class="bapd-li">' + (ol ? '<i>' + (i + 1) + '</i>' : '· ') + rich(fill(x)) + '</div>'; }).join('') : '—'; }
  function dirOutHtml() {
    var c = dirCard(); if (!c) return '';
    var st = S.dirBusy ? '✨ AI 가 말을 다듬는 중… (10~20초) — 아래는 규칙으로 먼저 잡은 방향' : (c.by === 'ai' ? '✨ AI 가 다듬음 · 규칙 유형 「' + esc(S.dirR.type) + '」 에서 출발' : (S.dirErr ? '⚠️ AI 다듬기 실패(' + esc(S.dirErr) + ') — 규칙으로 잡은 방향' : '⚙ 규칙으로 바로 잡음'));
    return '<div class="card bapd-dir" id="bapdDirCard" style="margin-top:12px"><div class="card-body">' +
      '<div class="bapd-dir-k">🧭 상담 방향 <span>' + st + '</span></div>' +
      '<div class="bapd-line">' + rich(fill(c.line)) + '</div><div class="bapd-cl">' +
      '<b>유형</b><span><b>' + esc(c.type) + '</b> — ' + esc(fill(c.why)) + '</span>' +
      '<b>출발 금액</b><span>' + esc(fill(c.anchor)) + '</span>' +
      /* 니즈 고리(사실 → 방향)는 ① 이 고객은 칸에 한 번만 (판 X827) */
      '<b>상담 순서</b><span>' + ul(c.steps, 1) + '</span>' +
      '<b>처음 물을 말</b><span class="bapd-qs">' + ul(c.qs) + '</span>' +
      '<b>조심할 것</b><span>' + ul(c.cautions) + '</span>' +
      (c.miss && c.miss.length ? '<b>비어 있는 칸</b><span class="bapd-miss">' + esc(c.miss.join(' · ')) + ' — 채우면 방향이 더 맞아집니다 <button type="button" class="btn btn-ghost bapd-mini" onclick="bapdSw(\'frmake\')">🔀 전·후 만들기에서 채우기</button></span>' : '') +
      '</div>' +
      ((S.dirFlags || []).length ? '<div class="bapd-warn">' + S.dirFlags.map(function (f) { return '⚠️ ' + esc(f.t); }).join('<br>') + '</div>' : '') +
      '<div class="btn-row" style="margin-top:12px">' +
        '<button type="button" class="btn btn-primary" onclick="bapdSw(\'bapd:sum\')">📄 이 방향으로 AI 제안서 요약 →</button>' +
        '<button type="button" class="btn btn-ghost" onclick="bapdSw(\'bapd:kakao\')">💬 카카오톡용 요약 →</button>' +
      '</div><div class="bapd-fine">이 방향은 📄 제안서 요약 · 💬 카톡 요약을 만들 때 그대로 같이 보냅니다. 고객 이름 · 연락처는 보내지 않습니다.</div></div></div>';
  }
  /* 🗣 맞춤 화법 — 예전에는 전·후 만들기 📚 「두뇌 · 말하기」 칸으로 갔다. 두뇌는 이제 이 한 곳이라(판 X807) 같은 화면 ④ 의 맞춤 길잡이로 간다 */
  window.bapdTalk = function () {
    keepInputs(); repaint();
    var g = document.getElementById('bapdGuide'); try { if (g && g.scrollIntoView) g.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) {}
  };
  function factRows(o) {
    var R = [];
    function r(k, v, need) { R.push('<b>' + k + '</b><span' + (need ? ' class="bapd-miss"' : '') + '>' + v + '</span>'); }
    if (!o.ok) { r('전·후 만들기', '아직 안 열렸습니다 — 열면 고객 · 가족 · 지금 보험을 저절로 읽습니다', 1); return R.join(''); }
    r('고객', (o.age !== null ? o.age + '세' : '나이 —') + (o.sex ? ' · ' + esc(o.sex) : '') + (o.ret !== null ? ' · 은퇴 ' + o.ret + '세' : ''), o.age === null);
    r('돈', '월 소득 ' + wW(o.inc) + ' · 월 생활비 ' + wW(o.exp) + (o.free !== null && o.free !== undefined ? ' · 남는 돈 ' + wW(o.free) : ''), o.inc === null || o.exp === null);
    if (o.pnNat !== null || o.pnPriv !== null) r('연금(월)', '국민 ' + wW(o.pnNat) + ' · 퇴직·개인 ' + wW(o.pnPriv));
    r('가족', o.fam.length ? esc(o.fam.map(function (f) { return (f.rel || '가족') + (f.age !== null ? ' ' + f.age + '세' : ''); }).join(' · ')) : '—');
    r('지금 보험', o.nB ? o.nB + '건 · 월 ' + wF(o.monB) + (o.capLo !== null && o.capLo !== undefined ? ' <small>(이 도구 기준 적정 ' + wW(o.capLo) + ' ~ ' + wW(o.capHi) + ')</small>' : '') : '아직 안 넣음', !o.nB);
    if (o.nB && o.rows.length) r('빈 곳 · 넉넉한 곳', o.rows.map(function (x) { return '<em class="g' + x.g + '">' + esc(x.t) + ' ' + x.g + '</em>'; }).join(' ') + (o.sil ? '' : ' <em class="gF">실손 안 보임</em>'));
    return R.join('');
  }
  /* ══ 🧭 두뇌 도우미 — 나이 · 직업 · 니즈 → 방향 · 흐름 · 화법 · 채울 것 · 공부할 것 (판 X807 · 사장님 말씀 2026-12-09
     「윤시현의 두뇌 상담방향 이거 하나로 연령대별로, 직업에 따라, 니즈에 따라 상담 방향성과 흐름과 안내 화법까지 더 디테일하게
       하나로 … 신입 입장에서 보면서 스스로 분석하고 어느 부분을 채워야할지, 공부도 하고 … 자세히 천천히 하나씩 따라갈수 있도록 도우미」) ══
     ★ 표는 한 곳씩 — 나이는 전·후 만들기 AGE_GUIDE(ageOf), 직업 · 니즈는 여기(BAPD_JOB · BAPD_NEED) — 단추 · 화면 · AI 가 모두 이것을 읽는다 (5번).
     ★ 통계 · 확률 · 금액은 적지 않는다 — 「무엇을 먼저 보고 · 어떻게 묻나」 만 (1번).
     ★ 세금은 「요건 충족 시」 · 한도 · 나이 · 세율 숫자는 적지 않는다 (2번). 보험료 · 보장은 「심사 결과에 따릅니다」.
     ★ 화법은 다정하게 · 질문으로 — 단정하지 않는다. {고객} 은 부를 때 호칭으로 바뀐다(이름은 AI 로 안 간다 · 3번). */
  /* 나이는 전·후 만들기의 「연령대별 기준」(AGE_GUIDE · 고친 값은 ageOf) 을 <b>그대로 읽는다</b> — 사장님이 다듬어 오신
     핵심 담보 · 설계 화법 다섯 걸음 · 깨닫게 하는 질문이 거기 한 곳에 있다. 여기서 다시 적지 않는다 (5번).
     여기 두는 것은 거기 없는 「신입이 공부할 것」 하나뿐 — 열쇠는 AGE_GUIDE 의 k */
  var BAPD_AGE_STUDY = {
    '20': ['실손 세대(가입 시기)마다 무엇이 다른지', '갱신형 · 비갱신형이 무엇이 다른지'],
    '30': ['정기보험 · 종신보험이 무엇이 다른지', '사망보험금 지정 수익자 · 법정상속인 뜻'],
    '40': ['진단비 · 치료비 · 실손이 각각 무엇을 주는지', '뇌혈관 · 뇌졸중 · 뇌출혈, 허혈성 · 급성심근경색 범위 차이'],
    '50': ['장기요양 등급 제도 — 등급 이름과 흐름(숫자는 공단 안내로)', '간병인 사용 일당 · 지원 일당이 무엇이 다른지'],
    '60': ['간편 심사(유병자) 상품이 일반 심사와 무엇이 다른지', '해지 말고 보험료를 줄이는 길(감액 · 감액완납 등 — 이름과 뜻만, 조건은 회사 확인)'],
    '70': ['보험금 수익자 지정이 상속에서 어떻게 쓰이는지(세무 확인 전제)', '간편 심사(유병자) 상품이 일반 심사와 무엇이 다른지']
  };
  var BAPD_JOB = [
    { k: '회사원 · 사무직', life: '회사 단체보험이 있는 경우가 많고, 퇴사하면 그 보장이 끊깁니다',
      look: ['회사 단체보험 — 무엇이 있고 퇴사하면 어떻게 되나', '개인 실손과 겹치는지', '진단비(일을 쉬는 동안 생활비)'],
      talk: ['{고객}님, 회사에서 들어 주는 보험이 있으세요? 퇴사하면 어떻게 되는지 알고 계세요?', '아파서 몇 달 쉬게 되면 회사에서 월급은 어떻게 나와요?'],
      care: ['단체보험을 개인 보험처럼 세지 않기 — 회사를 옮기면 사라집니다'],
      study: ['단체 실손 · 개인 실손이 겹칠 때 어떻게 되는지(제도 이름 · 흐름만)'] },
    { k: '현장 · 생산 · 기술직', life: '다칠 일이 많고, 직업에 따라 가입 조건이 달라집니다',
      look: ['상해 수술 · 골절 · 후유장해', '입원 일당 — 다쳐 쉬는 동안', '진단비'],
      talk: ['{고객}님, 일하시다 다치시면 그동안 월급은 어떻게 돼요?', '지금 하시는 일을 그대로 적어 드려야 나중에 보험금이 안 막혀요 — 어떤 일을 하세요?'],
      care: ['직업을 있는 그대로 알리도록 — 직업이 바뀌면 보험사에 알릴 의무가 있습니다', '직업에 따라 가입 금액 · 조건이 달라질 수 있습니다 — 심사 결과에 따릅니다'],
      study: ['직업 급수(위험 등급)와 계약 후 알릴 의무', '상해 · 질병 담보가 무엇이 다른지'] },
    { k: '운전직 · 배달', life: '차가 일터입니다 — 사고가 곧 소득 끊김이고, 법적 비용이 따로 생깁니다',
      look: ['운전자 보험(벌금 · 형사합의 · 변호사 비용)', '상해 수술 · 입원', '이륜차 운전 여부'],
      talk: ['{고객}님, 운전하시다 사고가 나면 제일 걱정되는 게 뭐세요?', '혹시 오토바이도 타세요? 그건 따로 알려 드려야 해서요.'],
      care: ['이륜차 운전은 반드시 알리도록 — 숨기면 보험금이 안 나올 수 있습니다', '자동차 보험과 운전자 보험은 다른 것 — 겹친다고 단정하지 않기'],
      study: ['자동차 보험 · 운전자 보험이 각각 무엇을 막는지'] },
    { k: '자영업 · 사장님', life: '사장님이 쉬면 가게가 멈춥니다 — 소득 보장과 가게 위험을 같이 봅니다',
      look: ['진단비 · 입원 일당 — 쉬는 동안 고정비', '화재 · 영업배상 책임', '노후 — 퇴직금이 없습니다'],
      talk: ['사장님, 한 달 쉬시면 가게는 어떻게 돌아가요?', '가게 고정비가 한 달에 어느 정도 나가세요?', '퇴직금이 따로 없으시니, 노후는 어떻게 준비하고 계세요?'],
      care: ['개인 · 법인 보험은 세금 처리가 다릅니다 — 「요건 충족 시」 만, 판단은 세무 전문가에게', '매출이 들쭉날쭉하면 보험료를 무리하게 잡지 않기'],
      study: ['개인사업자 · 법인 계약이 무엇이 다른지(세무 확인 전제)', '화재 · 영업배상 책임보험이 무엇을 막는지'] },
    { k: '의료 · 전문직', life: '소득이 크고 은퇴가 늦지만, 바빠서 한 번에 짧게 보셔야 합니다',
      look: ['소득에 맞는 진단비 크기', '쉬는 동안 소득 보장', '노후 · 남겨 주기'],
      talk: ['{고객}님, 바쁘시니까 한 장으로 짧게 정리해 드려도 될까요?', '진료(일)를 몇 달 못 하시면 병원(사무실)은 어떻게 돌아가요?'],
      care: ['전문 지식이 있는 분께 의학 설명을 하지 않기 — 보장 범위 · 조건만', '세금 이야기는 「요건 충족 시」 만'],
      study: ['소득 대비 진단비를 어떻게 잡는지(이 앱의 적정 범위 계산)'] },
    { k: '공무원 · 교사', life: '직역 연금이 있어 노후 그림이 다르고, 단체보험이 있는 경우가 많습니다',
      look: ['진단비 · 간병', '단체보험이 무엇을 덮는지', '연금은 직역 연금 예상부터'],
      talk: ['{고객}님, 연금 예상 금액 한번 확인해 보셨어요?', '학교(기관)에서 들어 주는 단체보험은 어떤 게 있으세요?'],
      care: ['직역 연금 금액을 외워 말하지 않기 — 공단 조회로 확인'],
      study: ['직역 연금 · 국민연금이 노후 설계에서 무엇이 다른지(숫자는 공단 조회)'] },
    { k: '주부 · 가사', life: '소득이 없어도 아프시면 집안이 멈춥니다 — 가족 보험과 같이 봅니다',
      look: ['진단비 · 수술', '간병 · 요양', '배우자 보험과 같이 — 한 분만 넉넉하지 않나'],
      talk: ['{고객}님이 아프시면 집안일과 아이는 누가 봐 주실 수 있어요?', '남편(배우자)분 보험도 같이 한번 봐 드릴까요?'],
      care: ['「소득이 없으니 보험이 덜 필요하다」 고 말하지 않기'],
      study: ['가족 단위로 보장을 나란히 보는 법(전·후 만들기 가족 칸)'] },
    { k: '학생 · 사회초년생', life: '부모님 보험 아래 있는 경우가 많고, 처음 내 이름으로 드는 때입니다',
      look: ['부모님이 든 계약 확인', '실손', '작은 보험료로 진단비 기본'],
      talk: ['{고객}님, 부모님이 들어 주신 보험이 있는지 아세요?', '처음 내 이름으로 드는 거라면, 어떤 게 제일 걱정되세요?'],
      care: ['처음부터 크게 권하지 않기 — 오래 유지할 수 있는 금액으로'],
      study: ['계약자 · 피보험자 · 수익자가 각각 누구인지'] },
    { k: '은퇴 · 쉬는 중', life: '고정 소득이 줄어 보험료가 무겁게 느껴지는 때 — 지킬 것과 정리할 것을 나눕니다',
      look: ['납입이 끝났는지 · 언제 끝나는지', '간병 · 요양', '지킬 계약'],
      talk: ['{고객}님, 지금 보험료는 어디서 내고 계세요?', '지금 보험 중에 제일 아깝다고 느껴지는 게 어떤 거예요?'],
      care: ['해지는 가장 마지막에 — 다시 가입이 어려울 수 있습니다', '감액 · 납입 유예 같은 다른 길이 있는지 먼저 회사에 확인'],
      study: ['해지 말고 보험료를 줄이는 길(감액 · 감액완납 등 — 이름과 뜻만, 조건은 회사 확인)'] }
  ];
  /* 니즈 — 이름은 DIR_WORRY 칩과 같다 (같은 낱말을 두 벌 두지 않는다) */
  var BAPD_NEED = {
    '노후 · 연금': { look: ['나라 연금 · 퇴직 연금 · 개인 연금 예상', '은퇴 뒤 필요한 한 달 생활비', '모자란 몫'],
      flow: ['은퇴 뒤 한 달 생활비부터 묻기', '들어올 연금 확인(공단 조회)', '모자란 몫을 숫자로', '그다음에 방법(상품은 마지막)'],
      talk: ['은퇴하시면 한 달에 얼마 정도 있으면 마음이 놓이실 것 같으세요?', '국민연금 예상액 한번 같이 조회해 볼까요?'],
      care: ['연금은 상품부터 시작하지 않기', '세제 혜택은 「요건 충족 시」 만 — 한도 · 나이 숫자는 말하지 않기'],
      study: ['세 층 연금(나라 · 퇴직 · 개인) 구조', '연금 받는 방식(종신 · 확정 기간)의 차이'] },
    '간병 · 요양': { look: ['장기요양 등급 진단비', '간병인 사용 · 지원 일당', '치매 진단'],
      flow: ['겪어 보신 간병 이야기부터', '지금 보험에 간병 · 요양이 있는지', '어느 쪽(돈으로 받기 · 간병인 쓰기)이 맞는지'],
      talk: ['혹시 가족 중에 간병으로 고생하신 분이 계셨어요?', '간병이 필요해지면, 집에서 · 시설에서 중 어떤 쪽을 생각하세요?'],
      care: ['등급 · 판정 기준 숫자를 외워 말하지 않기 — 공단 안내로'],
      study: ['장기요양 등급 제도 흐름', '치매 진단 담보의 정도(경도 · 중등도 · 중증) 이름 차이'] },
    '큰 병 치료비': { look: ['암 · 뇌 · 심장 진단비', '치료비(표적 · 면역 · 수술 · 방사선)', '실손이 막는 것과 못 막는 것'],
      flow: ['큰 병 걸렸을 때 걱정되는 것(치료비 · 생활비) 나누기', '진단비 · 치료비 · 실손이 각각 무엇을 주는지', '빈 곳 채우기'],
      talk: ['큰 병으로 일을 쉬게 되면, 그동안 생활비는 어떻게 하실 생각이세요?', '실손이 있으면 다 된다고 들으셨어요? 실손이 못 막는 게 있어서요.'],
      care: ['특정 치료가 「다 된다」 고 단정하지 않기 — 약관 조건 · 심사 결과에 따릅니다'],
      study: ['진단비 · 치료비 · 실손이 각각 무엇을 주는지', '뇌혈관 · 뇌졸중 · 뇌출혈, 허혈성 · 급성심근경색 범위 차이'] },
    '가족 생활비(사망)': { look: ['사망보장 크기 · 기간', '대출 · 막내 독립까지 남은 해'],
      flow: ['무슨 일 생기면 가족에게 무엇이 남나', '책임 기간 정하기', '그 기간만큼의 사망보장'],
      talk: ['혹시 {고객}님께 무슨 일이 생기면, 가족이 제일 먼저 걱정되는 건 뭐예요?', '막내가 독립할 때까지 몇 년쯤 남았을까요?'],
      care: ['두려움을 키우는 말 하지 않기 — 기간 · 금액을 같이 정하는 대화로'],
      study: ['정기 · 종신 차이', '책임 기간 잡는 법'] },
    '자녀 교육': { look: ['교육비가 크게 드는 시점', '자녀 보험(실손 · 진단비)'],
      flow: ['아이 나이 · 계획 듣기', '돈이 크게 드는 시점 그리기', '모으는 돈 · 지키는 돈 나누기'],
      talk: ['아이들한테 돈이 제일 많이 들어갈 때가 언제쯤일 것 같으세요?', '아이 보험은 지금 어떤 게 있어요?'],
      care: ['저축성 상품은 일찍 해지하면 낸 돈보다 적을 수 있다는 것을 먼저 알리기'],
      study: ['저축성 보험 · 적금이 무엇이 다른지(사업비 · 해지환급금)'] },
    '집 · 대출': { look: ['대출이 남는 기간', '그 기간의 사망 · 진단비'],
      flow: ['대출 남은 금액 · 기간 듣기', '그 사이 일이 생기면 누가 갚나', '기간에 맞춘 보장'],
      talk: ['집 대출은 언제쯤 끝나세요?', '혹시 {고객}님이 아프셔서 일을 쉬면, 대출 이자는 어떻게 하실 생각이세요?'],
      care: ['대출 금액을 보장 금액으로 그대로 옮기지 않기 — 가족 생활비와 같이 보기'],
      study: ['대출 기간과 정기보험 기간 맞추는 법'] },
    '목돈 모으기': { look: ['언제 · 얼마 쓸 돈인가', '중간에 꺼내야 할 일이 있나'],
      flow: ['목표 시점 · 금액 정하기', '중간에 꺼낼 일이 있는지', '맞는 그릇(예금 · 적금 · 보험) 고르기'],
      talk: ['이 돈은 언제쯤 쓰실 돈이에요?', '혹시 중간에 꺼내 쓰셔야 할 일이 생길 수도 있을까요?'],
      care: ['보험으로 모으면 일찍 해지할 때 원금보다 적을 수 있습니다 — 먼저 알리기', '이율 · 수익을 약속하지 않기'],
      study: ['해지환급금이 낸 돈보다 적어지는 까닭(사업비)'] },
    '상속 · 남겨 주기': { look: ['누구에게 무엇을 남기나', '사망보험금 수익자'],
      flow: ['남기고 싶은 사람 · 마음 듣기', '지금 계약의 수익자 확인', '세무 확인이 필요한 부분 나누기'],
      talk: ['{고객}님이 꼭 남겨 주고 싶은 분이 계세요?', '지금 보험의 수익자가 누구로 되어 있는지 같이 볼까요?'],
      care: ['상속 · 증여 세금은 「요건 충족 시」 만 — 판단은 세무 전문가에게, 숫자 말하지 않기'],
      study: ['수익자 지정 · 법정상속 뜻(세무 확인 전제)'] },
    '사업 · 소득 끊김': { look: ['쉬는 동안 고정비', '진단비 · 입원 일당', '배상 책임'],
      flow: ['한 달 고정비 듣기', '쉬는 기간을 버틸 돈이 있나', '진단비 · 일당으로 메우기'],
      talk: ['한 달 쉬시면 고정비는 얼마 정도 나가세요?', '아프셔서 쉬는 동안 대신 일해 줄 분이 계세요?'],
      care: ['소득 보장 금액을 단정하지 않기 — 심사 결과에 따릅니다'],
      study: ['입원 일당 · 진단비 · 소득보상 담보 차이'] }
  };
  function bapdAgeOf(age) {
    if (age === null || age === undefined || isNaN(age)) return null;
    var w = frameWin(), L, r = null;
    try { L = w && w.AGE_GUIDE; } catch (e) { L = null; }
    (L || []).forEach(function (g) { if (g.range && age >= g.range[0] && age <= g.range[1]) r = g; });
    try { if (r && typeof w.ageOf === 'function') r = w.ageOf(r); } catch (e) {}   /* 사장님이 고친 값이 이긴다 */
    return r;
  }
  function bapdJobOf(k) { var r = null; BAPD_JOB.forEach(function (j) { if (j.k === k) r = j; }); return r; }
  /* 고른 나이 · 직업 · 니즈를 한 장으로 — 겹치는 말은 한 번만 */
  function bapdGuide(o, ff) {
    o = o || {}; ff = ff || {};
    var A = bapdAgeOf(o.age), J = (ff.job || []).map(bapdJobOf).filter(Boolean), N = (ff.worry || []).map(function (k) { return BAPD_NEED[k] ? { k: k, v: BAPD_NEED[k] } : null; }).filter(Boolean);
    var G = { age: A, jobs: J, needs: N, look: [], later: [], flow: [], talk: [], care: [], study: [] };
    /* h — 전·후 만들기 「연령대별 기준」 의 글(<b> 가 든 앱 안 글)이라 그대로 그린다. 여기서 쓴 글은 esc */
    function add(key, L, tag, h) { (L || []).forEach(function (x) { if (!G[key].some(function (y) { return y.t === x; })) G[key].push({ t: x, from: tag, h: !!h }); }); }
    if (A) { var at = A.t || A.k; add('look', A.first, at, 1); add('later', A.later, at, 1); add('flow', A.talk5, at, 1); add('talk', A.nq, at, 1); add('talk', A.ask, at, 1); add('care', A.miss, at, 1); add('study', BAPD_AGE_STUDY[A.k], at); }
    J.forEach(function (j) { add('look', j.look, j.k); add('talk', j.talk, j.k); add('care', j.care, j.k); add('study', j.study, j.k); });
    N.forEach(function (n) { add('look', n.v.look, n.k); add('flow', n.v.flow, n.k); add('talk', n.v.talk, n.k); add('care', n.v.care, n.k); add('study', n.v.study, n.k); });
    return G;
  }
  /* 신입이 채울 것 — 비어 있으면 무엇을 · 어디서 채우나 */
  function bapdFill(o, ff) {
    var F = [];
    function f(c, t, where, act) { if (c) F.push({ t: t, where: where, act: act }); }
    f(!o.ok, '전·후 만들기가 아직 안 열렸습니다', '🔀 전·후 만들기를 한 번 열어 주세요', "bapdSw('frmake')");
    if (o.ok) {
      f(o.age === null || o.age === undefined, '나이 — 연령대별 길잡이가 서지 않습니다', '🔀 전·후 만들기 › 고객 · 가족', "bapdSw('frmake')");
      f(!o.sex, '성별 — 💯 한장 보험료 비교에 꼭 필요합니다', '🔀 전·후 만들기 › 고객 · 가족', "bapdSw('frmake')");
      f(o.inc === null || o.inc === undefined, '월 소득 — 적정 보험료 범위를 못 셉니다', '🔀 전·후 만들기 › 고객 · 가족', "bapdSw('frmake')");
      f(o.exp === null || o.exp === undefined, '월 생활비 — 남는 돈을 못 셉니다', '🔀 전·후 만들기 › 고객 · 가족', "bapdSw('frmake')");
      f(!o.nB, '지금 보험 — 빈 곳 · 넉넉한 곳이 안 보입니다', '🔀 전·후 만들기 › ① 지금 보험 넣기', "bapdSw('frmake')");
      f(o.nB && o.noPremB, '보험료를 안 적은 계약 ' + (o.noPremB || 0) + '건 — 합계가 실제보다 작습니다', '🔀 전·후 만들기 › 계약마다 보험료', "bapdSw('frmake')");
    }
    f(!(ff.job || []).length, '직업 — 직업별 길잡이가 서지 않습니다', '이 도우미 ① 고객 알기', 'bapdStep(0)');
    f(!(ff.worry || []).length, '걱정 · 돈 계획 — 니즈별 흐름이 서지 않습니다', '이 도우미 ② 니즈 듣기', 'bapdStep(1)');
    f(!(ff.health || []).length, '건강 — 가입이 되는 길을 먼저 볼지 모릅니다', '이 도우미 ② 니즈 듣기', 'bapdStep(1)');
    return F;
  }
  var BAPD_STEPS = [
    { k: '고객 알기', ic: '👤', why: '같은 보험도 나이와 직업에 따라 먼저 볼 곳이 다릅니다. 숫자는 「전·후 만들기」 에 한 번만 적고 여기서는 읽기만 합니다.' },
    { k: '니즈 듣기', ic: '💭', why: '방향은 고객이 한 말에서 나옵니다. 설계사가 먼저 상품을 말하면 고객은 듣지 않습니다 — 걱정부터 들어 주세요.' },
    { k: '빈 곳 보기', ic: '🔍', why: '지금 보험을 한 장으로 보면 넉넉한 곳과 빈 곳이 나란히 보입니다. 이 대비가 상담의 출발점입니다.' },
    { k: '방향 · 흐름 · 화법', ic: '🧭', why: '고객 정보와 니즈로 상담 방향을 잡고, 나이 · 직업 · 니즈에 맞는 흐름과 물을 말을 한 장으로 모읍니다.' },
    { k: '채울 것 · 공부할 것', ic: '📚', why: '비어 있는 칸을 채우면 방향이 더 맞아집니다. 이 고객 앞에서 막히지 않으려면 무엇을 공부해야 하는지 적어 둡니다.' }
  ];
  /* ✏️ 연령대 기준은 사장님이 고치는 표(전·후 만들기 S.agEdit) — 고치는 화면도 거기 하나 */
  window.bapdAgeEdit = function () {
    var w = frameWin(); window.baSubClose();
    try { if (w && typeof w.bkGo === 'function') w.bkGo('age'); } catch (e) {}
  };
  /* 판 X827 — 걸음을 넘기지 않는다(한 장에 다 선다). 예전 부름 bapdStep(n) 은 그 걸음에 맞는 칸으로 내려간다 */
  window.bapdStep = function (n) {
    keepInputs();
    S.bstep = Math.max(0, Math.min(BAPD_STEPS.length - 1, +n || 0));
    repaint();
    var p = document.getElementById('bapdSec' + [0, 3, 1, 4, 7][S.bstep]) || document.getElementById('bapdPage'); try { if (p && p.scrollIntoView) p.scrollIntoView({ block: 'start' }); } catch (e) {}
  };
  function bapdItems(L, cls) {
    return (L || []).length ? '<div class="bapd-gl' + (cls ? ' ' + cls : '') + '">' + L.map(function (x) { return '<div>' + (x.h ? fill(x.t) : esc(fill(x.t))) + ' <small>' + esc(x.from) + '</small></div>'; }).join('') + '</div>' : '<div class="bapd-none">— 위 칸을 고르면 여기 섭니다</div>';
  }
  function bapdGuideHtml(o, ff) {
    var G = bapdGuide(o, ff || curFF()), tags = [];
    if (G.age) tags.push(G.age.t); G.jobs.forEach(function (j) { tags.push(j.k); }); G.needs.forEach(function (n) { tags.push(n.k); });
    if (!tags.length) return '<div class="bapd-gbox" id="bapdGuide"><div class="bapd-q-t">🗺 맞춤 길잡이</div><div class="bapd-none">나이 · 가족 · 지금 보험(전·후 만들기)을 채우면 맞춤 흐름 · 화법이 섭니다.</div></div>';
    return '<div class="bapd-gbox" id="bapdGuide"><div class="bapd-q-t">🗺 맞춤 길잡이 <span>' + esc(tags.join(' · ')) + '</span></div>' +
      /* 연령대 한 줄은 ① 이 고객은 칸에 한 번만 (판 X827) */
      (false ? '<div class="bapd-life">👤 <b>' + esc(G.age.t) + '</b> — ' + (G.age.one || '') + ' <button type="button" class="btn btn-ghost bapd-mini" onclick="bapdAgeEdit()">✏️ 이 연령대 기준 고치기</button></div>' : '') +
      G.jobs.map(function (j) { return '<div class="bapd-life">💼 <b>' + esc(j.k) + '</b> — ' + esc(j.life) + '</div>'; }).join('') +
      '<div class="bapd-gg"><div><div class="bapd-gh">👀 먼저 볼 담보</div>' + bapdItems(G.look) + '</div>' +
      '<div><div class="bapd-gh">🪜 상담 흐름</div>' + bapdItems(G.flow, 'ol') + '</div></div>' +
      (G.later.length ? '<div class="bapd-gh">⏳ 지금 말고 나중에</div>' + bapdItems(G.later) : '') +
      (G.age && (G.age.amt || G.age.term) ? '<div class="bapd-gh">📏 금액 · 납입 <span>— 「연령대별 기준」 · 보험료 · 보장은 심사 결과에 따릅니다</span></div><div class="bapd-gl">' +
        (G.age.amt ? '<div>' + G.age.amt + '</div>' : '') + (G.age.term ? '<div>' + G.age.term + '</div>' : '') + '</div>' : '') +
      '<div class="bapd-gh">🗣 이렇게 물어보세요 <span>— 다정하게, 질문으로. 답을 듣고 다음으로</span></div>' + bapdItems(G.talk, 'talk') +
      '<div class="bapd-gh">⚠️ 조심할 것</div>' + bapdItems(G.care) +
      (function () { var M = fpFor(ff || curFF()); return M.length ? '<div class="bapd-gh">📊 이 고객에게 보여 줄 상담자료 <span>— 💼 돈의 전문가 상담 · 누르면 아래 ⑦ 에서 장마다 대본으로 배웁니다</span></div><div class="bapd-chips">' +
        M.map(function (i) { return '<button type="button" class="bapd-chip fp-mine" onclick="bapdFpGo(' + i + ')">' + BAPD_FP[i].ic + ' ' + esc(BAPD_FP[i].k) + '</button>'; }).join('') + '</div>' : ''; })() +
      '<div class="bapd-fine">보험료 · 보장은 심사 결과에 따릅니다. 세금은 「요건 충족 시」 만 말하고 판단은 세무 전문가에게 넘깁니다. 이 길잡이는 통계가 아니라 상담 순서입니다.</div></div>';
  }
  function bapdStudyHtml(o) {
    var G = bapdGuide(o, S.ff), F = bapdFill(o, S.ff);
    return '<div class="bapd-q-t">✍️ 채울 것 <span>' + (F.length ? F.length + '칸 — 채우면 방향이 더 맞아집니다' : '다 채웠습니다') + '</span></div>' +
      (F.length ? '<div class="bapd-fill">' + F.map(function (x) { return '<div><span>' + esc(x.t) + '</span><button type="button" class="btn btn-ghost bapd-mini" onclick="' + x.act + '">' + esc(x.where) + '</button></div>'; }).join('') + '</div>' : '<div class="bapd-fine">✅ 고객 · 니즈 · 지금 보험이 다 들어 있습니다.</div>') +
      '<div class="bapd-q-t" style="margin-top:14px">📖 이 고객 앞에서 막히지 않으려면 — 공부할 것</div>' + bapdItems(G.study, 'study') +
      fpBoxHtml() +
      '<div class="bapd-q-t" style="margin-top:14px">➡️ 다음 걸음</div>' +
      '<div class="btn-row"><button type="button" class="btn btn-primary" onclick="bapdSw(\'bapd:sum\')">📄 AI 제안서 요약 →</button>' +
      '<button type="button" class="btn btn-ghost" onclick="bapdSw(\'bapd:kakao\')">💬 카카오톡용 요약 →</button>' +
      '<button type="button" class="btn btn-ghost" onclick="bapdSw(\'frmake\')">🔀 전·후 만들기로</button></div>';
  }
  function bapdGapHtml(o) {
    if (!o.ok || !o.nB) return '<div class="bapd-none">지금 보험이 아직 없습니다 — 「🔀 전·후 만들기 › ① 지금 보험 넣기」 에서 증권 · KB 보장분석을 넣으면 여기 빈 곳이 섭니다.</div>' +
      '<div class="btn-row" style="margin-top:8px"><button type="button" class="btn btn-ghost" onclick="bapdSw(\'frmake\')">🔀 지금 보험 넣으러 가기</button></div>';
    var rows = o.rows || [], gap = rows.filter(function (r) { return r.g === 'D' || r.g === 'F'; }), full = rows.filter(function (r) { return r.g === 'A'; }), mid = rows.filter(function (r) { return r.g !== 'A' && r.g !== 'D' && r.g !== 'F'; });
    function em(L) { return L.length ? L.map(function (x) { return '<em class="g' + x.g + '">' + esc(x.t) + ' ' + x.g + (x.gt ? ' · ' + esc(x.gt) : '') + '</em>'; }).join(' ') : '—'; }
    return '<div class="bapd-cl bapd-facts"><b>지금 보험</b><span>' + o.nB + '건 · 월 ' + wF(o.monB) + (o.capLo !== null && o.capLo !== undefined ? ' <small>(이 도구 기준 적정 ' + wW(o.capLo) + ' ~ ' + wW(o.capHi) + ')</small>' : '') + '</span>' +
      '<b>빈 곳</b><span>' + em(gap) + (o.sil ? '' : ' <em class="gF">실손 안 보임</em>') + '</span>' +
      '<b>넉넉한 곳</b><span>' + em(full) + '</span>' + (mid.length ? '<b>보통</b><span>' + em(mid) + '</span>' : '') + '</div>' +
      '<div class="bapd-fine">🙋 <b>이렇게 읽으세요</b> — A 넉넉 · B 괜찮음 · C 조금 모자람 · D 많이 빔 · F 없음. 「넉넉한 곳 ↔ 빈 곳」 을 <b>나란히</b> 보여 드리는 것이 첫 대화입니다. 기준은 이 앱의 자동 보장분석 기준이고, 고객마다 맞는 크기는 다를 수 있습니다.</div>' +
      /* 판 X827 — 해지로 빠지는 것은 바로 아래 「③ 바꾸면」 칸이 맡는다(두 번 말하지 않는다) */ '';
  }
  /* ══ 📊 재무&보장 상담자료로 배우기 (판 X808) ═══════════════════════════════════
     사장님 말씀 2026-12-09 「재무&보장 상담자료를 통해서, 그걸 너가 공부하고, 알려줄수 있도록 해」.
     💼 돈의 전문가 상담 51장(app/재무설계/돈의전문가_한세트합본.html)을 두뇌가 <b>주제 열다섯 묶음</b>으로 나눠 가르칩니다.
     ■ 대본은 <b>덱에서 그대로 읽습니다</b>(window.DECK.slides 의 notes) — 여기 옮겨 적지 않습니다.
       원본(재무상담PPT)을 고쳐 다시 뽑으면 여기도 바뀝니다 (5번). 글자 다듬기도 덱의 md() 를 그대로 씁니다.
     ■ 장은 <b>번호가 아니라 머리글(kicker)</b>로 찾습니다 — 장이 늘거나 순서가 바뀌어도 그 장을 찾습니다.
       못 찾으면 「못 찾았습니다」 라고 적습니다 (1번 · 지어 채우지 않는다).
     ■ 여기 적은 것은 <b>주제마다 한 줄(one) · 익힐 것(learn)</b>뿐 — 숫자 · 세율을 적지 않습니다 (2번).
     ■ 덱은 <b>누를 때 한 번</b> 이 기기의 정적 파일로 읽습니다(서버 부름 아님 · 7번).
     ■ 「부록 · 설계사용」(mine) 은 설계사 공부용 — 고객에게 보여 줄 장 목록에는 넣지 않습니다. */
  var BAPD_FP = [
    { k: '왜 다른 설계사인가', ic: '🤝', kk: ['왜 다른 설계사인가', '저는 세 가지가 다릅니다', '남들의 방식 · 저의 방식', '시작 · 저희가 하는 일'], all: 1,
      one: '상품보다 미래부터 — 처음 몇 분 안에 「왜 이 사람 말을 들어야 하나」 에 답합니다.', learn: '상품 이름 없이 내 소개를 한 번 말해 보기' },
    { k: '한 번 끊기면 — 위험이 돈을 흩는다', ic: '⚡', kk: ['보험이 지키는 것', '진짜 위험', '돈의 지도', '아프면, 얼마가 남을까'], need: ['큰 병 치료비', '가족 생활비(사망)', '사업 · 소득 끊김'],
      one: '보험이 지키는 것은 상품이 아니라 그 사람의 버는 힘입니다. 한 사람이 멈추면 돈이 사방으로 샙니다.', learn: '「아프면 통장에 얼마가 남나」 를 고객 숫자로 같이 그려 보기' },
    { k: '민수와 준호 — 같은 월급, 다른 자리', ic: '👥', kk: ['두 사람의 이야기', '같은 월급, 다른 순서', '첫 번째 위험 · 險', '두 번째 위험 · 險', '세 번째 위험 · 險', '삶의 그래프', '시작 · 돈의 배치'], need: ['노후 · 연금', '간병 · 요양', '큰 병 치료비'],
      one: '이야기 하나로 세 위험(부모 간병 · 내 큰 병 · 은퇴 뒤 빈 기간)을 보여 줍니다. 다른 건 보험료가 아니라 돈의 자리였습니다.', learn: '세 위험을 고객 집 이야기로 바꿔 말해 보기' },
    { k: '평생을 한 장으로', ic: '🗺', kk: ['시작 · 평생을 한 장으로', '시작 · 경제활동기 위험설계'], need: ['가족 생활비(사망)', '자녀 교육', '상속 · 남겨 주기'],
      one: '일할 때는 보험이, 멈춘 뒤에는 연금이 월급입니다. 책임이 클 때 가장 크게 지킵니다.', learn: '고객의 책임이 가장 큰 기간을 같이 짚어 보기' },
    { k: '1억이 확정된다면', ic: '❓', kk: ['오늘의 지도', '질문 하나', '확정을 숫자로 보면', '확정의 조건'], need: ['큰 병 치료비', '집 · 대출'],
      one: '질문 하나로 보험의 뜻을 고객이 스스로 말하게 합니다 — 정해진 돈을, 일이 생긴 그때 받는다.', learn: '질문을 던지고 고객이 답할 때까지 기다리는 연습' },
    { k: '진단비 = 멈춘 월급', ic: '💳', kk: ['1억을 풀어 보면', '통장 ① · 진단비', '실손과 무엇이 다른가'], need: ['큰 병 치료비', '사업 · 소득 끊김'],
      one: '진단비는 치료비가 아니라 일을 쉬는 동안의 월급입니다. 실손은 쓴 만큼, 진단비는 정해진 만큼.', learn: '「실손 있는데 또 들어요?」 에 한 문장으로 답하기' },
    { k: '매년 충전되는 치료비', ic: '🔄', kk: ['통장 ② · 매년 충전되는 치료비', '만기까지 매년'], need: ['큰 병 치료비', '간병 · 요양'],
      one: '올해 다 써도 내년에 다시 채워지는 치료비 — 오래 가는 병에서 차이가 납니다.', learn: '한 번 받고 끝나는 돈 · 해마다 다시 채워지는 돈을 나눠 말하기' },
    { k: '돈마다 자리가 있다', ic: '🧩', kk: ['돈마다 자리가 있다', '같은 돈, 다른 가치', '확정된 돈이 없으면', '채우는 순서', '내 돈 배치표'], need: ['목돈 모으기', '자녀 교육', '집 · 대출'],
      one: '돈은 금액보다 자리가 일을 합니다. 확정된 돈이 없으면 모아 둔 돈이 차례로 깨집니다.', learn: '고객의 매달 여유 돈이 지금 어느 자리에 있는지 같이 적어 보기' },
    { k: '노후 · 연금', ic: '🏦', kk: ['모으기 · 노후의 빈칸', '모으기 · 연금 한 장'], need: ['노후 · 연금'],
      one: '노후에 매달 얼마면 되는지부터 묻고, 빈칸을 같이 봅니다. 세금 이야기는 「요건 충족 시」 만.', learn: '부록 「지킬 선 ②」 를 먼저 읽고, 세금은 판단을 세무 전문가에게 넘기는 말 익히기' },
    { k: '굴리기 · 변액', ic: '📈', kk: ['굴리기 · 변액 한 장', '굴리기 · 바닥 보증과 비용'], need: ['노후 · 연금', '목돈 모으기'],
      one: '매달 나눠 사고 오래 클 곳에 둡니다. 비용과 보증을 같이 말해야 믿음이 섭니다.', learn: '수익을 약속하지 않고 비용 · 보증 조건을 먼저 말하는 연습' },
    { k: '달러', ic: '💵', kk: ['달러 · 한 장'], need: ['목돈 모으기', '상속 · 남겨 주기'],
      one: '달러는 벌려고가 아니라 나눠 담으려고 갖습니다.', learn: '환율을 맞히려 하지 않고 「나눠 담기」 로만 말하기' },
    { k: '청구 · 평생 관리', ic: '🧾', kk: ['진짜 차이는 여기서', '우리의 방식', '약속이 아니라 시스템', '전문가 · 계약 뒤에 하는 일'], all: 1,
      one: '가입할 때보다 청구할 때 차이가 납니다. 계약한 날 제 일이 시작된다는 것을 보여 줍니다.', learn: '청구 동행을 내 말로 약속하되, 지급은 심사로 정해진다고 함께 말하기' },
    { k: '함께 점검표', ic: '✅', kk: ['함께 점검 · 보험 점검표', '함께 점검 · 연금 점검표'], all: 1,
      one: '여덟 칸이면 빈 곳이 보입니다 — 고객이 직접 체크하게 합니다.', learn: '점검표를 고객 손에 쥐여 주고 기다리기' },
    { k: '마무리 · 마지막 질문', ic: '🎯', kk: ['한 장 정리', '마지막 질문'], all: 1,
      one: '오늘 가져가실 세 문장, 그리고 「지금 비어 있는 자리는 어디인가요?」.', learn: '마지막 질문 뒤에 먼저 말하지 않고 기다리기' },
    { k: '지킬 선 · 숫자 출처 (설계사용)', ic: '🛑', kk: ['설계사용 · 하지 말 것', '설계사용 · 숫자의 출처', '설계사용 · 한 세트 설득 논리'], mine: 1,
      one: '고객에게 보여 주지 않는 장입니다. 이 자료로 말할 때 넘지 말 선과, 화면 숫자가 어디서 왔는지.', learn: '덱의 숫자를 말하기 전에 출처를 한 번씩 읽어 두기' }
  ];
  var FP = { win: null, busy: false, err: '' };
  function fpFrame() { return document.getElementById('bapdFpFrame'); }
  function fpWin() { var f = fpFrame(); try { var w = f && f.contentWindow; return (w && w.DECK && w.DECK.slides && typeof w.deckGoTo === 'function') ? w : null; } catch (e) { return null; } }
  function fpVal(x) { try { return typeof x === 'function' ? x() : x; } catch (e) { return ''; } }
  function fpMd(s) { var w = fpWin(); try { if (w && typeof w.md === 'function') return w.md(s); } catch (e) {} return esc(s); }
  /* 머리글로 장 찾기 — 같은 머리글이 둘이면(지킬 선 ①②) 둘 다 */
  function fpSlides(t) {
    var w = fpWin(), out = [], miss = [];
    if (!w) return { out: out, miss: t.kk.slice() };
    var L = w.DECK.slides;
    t.kk.forEach(function (k) {
      var hit = 0;
      for (var i = 0; i < L.length; i++) if (String(fpVal(L[i].kicker) || '') === k) { out.push({ n: i + 1, s: L[i], k: k }); hit++; }
      if (!hit) miss.push(k);
    });
    return { out: out, miss: miss };
  }
  /* 이 고객에게 먼저 — 고른 걱정에 걸린 주제 + 늘 쓰는 주제(all) */
  function fpFor(ff) {
    var W = (ff && ff.worry) || [], R = [];
    BAPD_FP.forEach(function (t, i) { if (t.mine) return; if ((t.need || []).some(function (n) { return W.indexOf(n) >= 0; })) R.push(i); });
    return R;
  }
  window.bapdFpLoad = function (cb) {
    if (fpWin()) { if (cb) cb(); return; }
    var url = window.FP_ONE_URL;
    if (!url) { FP.err = '재무&보장 상담자료(💼 돈의 전문가 상담)를 이 화면에서 찾지 못했습니다'; paintFp(); return; }
    var f = fpFrame();
    if (!f) {
      f = document.createElement('iframe'); f.id = 'bapdFpFrame'; f.className = 'bapd-fpf'; f.title = '돈의 전문가 상담 — 두뇌가 읽는 덱'; f.setAttribute('aria-hidden', 'true');
      document.body.appendChild(f); f.src = url;
    }
    FP.busy = true; FP.err = ''; paintFp();
    var t0 = Date.now();
    (function wait() {
      if (fpWin()) { FP.busy = false; paintFp(); if (cb) cb(); return; }
      if (Date.now() - t0 > 20000) { FP.busy = false; FP.err = '상담자료를 20초 안에 못 읽었습니다 — 다시 눌러 주세요'; paintFp(); return; }
      setTimeout(wait, 200);
    })();
  };
  /* 장 하나 — 대본을 「왜 통하나 · 보는 순서 · 설계사 말 · 연습 · 조심 · 알기」 로 나눈다 */
  function fpSlideHtml(x) {
    var N = fpVal(x.s.notes) || [], why = [], look = [], say = [], drill = [], warn = [], know = [], etc = [];
    N.forEach(function (o, i) {
      var w = o.w || '설계사', t = String(o.t == null ? '' : o.t);
      if (w === '지문') { if (/^【/.test(t)) why.push(t); else if (/^보는 순서/.test(t)) look.push(t.replace(/^보는 순서\s*[:：]\s*/, '')); else etc.push(t); }
      else if (w === '고객') { var nx = N[i + 1]; drill.push({ q: t, a: nx && (nx.w || '설계사') === '설계사' ? String(nx.t || '') : '' }); }
      else if (/조심/.test(w)) warn.push(t);
      else if (/알기/.test(w)) know.push(t);
      else say.push(t);
    });
    function li(L) { return L.map(function (t) { return '<div>' + fpMd(t) + '</div>'; }).join(''); }
    var title = String(fpVal(x.s.title) || '').replace(/<br\s*\/?>/g, ' ');
    return '<div class="bapd-fps"><div class="bapd-fps-h"><b>' + x.n + '장</b> ' + esc(x.k) + '<span>' + fpMd(title) + '</span>' +
      '<button type="button" class="btn btn-ghost bapd-mini" onclick="bapdFpShow(' + x.n + ')">▶ 이 장 열어 보기</button></div>' +
      (why.length ? '<div class="bapd-gh">💡 왜 통하나</div><div class="bapd-gl">' + li(why) + '</div>' : '') +
      (look.length ? '<div class="bapd-gh">👀 보는 순서</div><div class="bapd-gl">' + li(look) + '</div>' : '') +
      (say.length ? '<div class="bapd-gh">🗣 설계사 말 <span>— 덱 대본 그대로</span></div><div class="bapd-gl talk">' + li(say.slice(0, 4)) + '</div>' +
        (say.length > 4 ? '<details class="bapd-fpd"><summary>나머지 ' + (say.length - 4) + '줄 더 보기</summary><div class="bapd-gl talk">' + li(say.slice(4)) + '</div></details>' : '') : '') +
      (drill.length ? '<div class="bapd-gh">🙋 연습 — 고객이 이렇게 말하면? <span>먼저 소리 내어 답해 보고 펼치세요</span></div>' +
        drill.map(function (d) { return '<details class="bapd-fpd drill"><summary>고객: “' + fpMd(d.q) + '”</summary><div>' + (d.a ? fpMd(d.a) : '<i>덱 대본에 바로 이은 답이 없습니다 — 앞뒤 말을 보세요</i>') + '</div></details>'; }).join('') : '') +
      (warn.length ? '<div class="bapd-gh">⚠️ 조심</div><div class="bapd-gl">' + li(warn) + '</div>' : '') +
      (know.length ? '<div class="bapd-gh">📌 알아 둘 것</div><div class="bapd-gl">' + li(know) + '</div>' : '') +
      (etc.length ? '<div class="bapd-gh">▸ 지문</div><div class="bapd-gl">' + li(etc) + '</div>' : '') +
      '</div>';
  }
  function fpLessonHtml() {
    var i = S.fpT;
    if (i === undefined || i === null || i < 0 || !BAPD_FP[i]) return '';
    var t = BAPD_FP[i];
    if (FP.err) return '<div class="bapd-fine bapd-miss">' + esc(FP.err) + '</div>';
    if (!fpWin()) return '<div class="bapd-none">📖 상담자료를 읽는 중입니다…</div>';
    var R = fpSlides(t);
    return '<div class="bapd-gbox bapd-fpl" id="bapdFpLesson"><div class="bapd-q-t">' + t.ic + ' ' + (i + 1) + ' / ' + BAPD_FP.length + ' · ' + esc(t.k) +
        (t.mine ? ' <span>설계사용 — 고객에게 보여 주지 않는 장</span>' : '') + '</div>' +
      '<div class="bapd-life">🎓 <b>이 묶음이 가르치는 것</b> — ' + esc(t.one) + '<br>✍️ <b>익힐 것</b> — ' + esc(t.learn) + '</div>' +
      (R.miss.length ? '<div class="bapd-fine bapd-miss">덱에서 못 찾은 장: ' + esc(R.miss.join(' · ')) + ' — 덱이 바뀌었을 수 있습니다. 지어 채우지 않습니다.</div>' : '') +
      R.out.map(fpSlideHtml).join('') +
      '<div class="bapd-nav">' + (i ? '<button type="button" class="btn btn-ghost" onclick="bapdFpGo(' + (i - 1) + ')">← ' + esc(BAPD_FP[i - 1].k) + '</button>' : '<span></span>') +
      (i < BAPD_FP.length - 1 ? '<button type="button" class="btn btn-primary" onclick="bapdFpGo(' + (i + 1) + ')">' + esc(BAPD_FP[i + 1].k) + ' →</button>' : '') + '</div>' +
      '<div class="bapd-fine">대본은 「💼 돈의 전문가 상담」 덱에 적힌 그대로입니다 — 여기서 고치지 않습니다. 덱의 숫자를 고객 앞에서 말하기 전에 「지킬 선 · 숫자 출처」 묶음을 먼저 읽으세요. 보험료 · 보장은 심사 결과에 따르고, 세금은 「요건 충족 시」 만 말합니다.</div></div>';
  }
  function fpPickHtml() {
    var mine = fpFor(curFF());
    return '<div class="bapd-chips bapd-fpc">' + BAPD_FP.map(function (t, i) {
      return '<button type="button" class="bapd-chip' + (S.fpT === i ? ' on' : '') + (mine.indexOf(i) >= 0 ? ' fp-mine' : '') + '" onclick="bapdFpGo(' + i + ')">' +
        (mine.indexOf(i) >= 0 ? '★ ' : '') + t.ic + ' ' + esc(t.k) + '</button>';
    }).join('') + '</div>';
  }
  function fpBoxHtml() {
    var mine = fpFor(curFF());
    return '<div class="bapd-gbox" id="bapdFp"><div class="bapd-q-t">📊 재무&보장 상담자료로 배우기 <span>💼 돈의 전문가 상담 51장을 ' + BAPD_FP.length + '묶음으로 — 대본을 덱에서 그대로 읽어 가르칩니다</span></div>' +
      '<div class="bapd-fine">' + (mine.length ? '★ 표시는 자료에서 읽은 이 고객의 걱정에 맞는 묶음입니다 — 이 고객 앞에서 먼저 쓰게 될 장입니다.' : '나이 · 가족 · 지금 보험을 넣으면 이 고객에게 맞는 묶음에 ★ 가 붙습니다.') +
        ' 처음이면 <b>1번부터 차례로</b> 넘기세요.</div>' + fpPickHtml() +
      '<div id="bapdFpOut">' + fpLessonHtml() + '</div></div>';
  }
  function paintFp() { var b = document.getElementById('bapdFpOut'); if (b) b.innerHTML = fpLessonHtml(); }
  window.bapdFpGo = function (i) {
    keepInputs(); S.fpT = +i; S.bstep = BAPD_STEPS.length - 1; FP.err = '';   /* 배우기 칸은 ⑤ 에 산다 — ④ 에서 눌러도 거기로 */
    repaint();
    window.bapdFpLoad(function () { paintFp(); var l = document.getElementById('bapdFpLesson'); try { if (l && l.scrollIntoView) l.scrollIntoView({ block: 'start' }); } catch (e) {} });
  };
  /* ▶ 이 장 열어 보기 — 두뇌 위에 덱을 띄운다(✕ 로 두뇌로 돌아옴). 「← 워크스페이스」 로 튕겨 나가지 않게 따로 띄운다 */
  window.bapdFpShow = function (n) {
    window.bapdFpLoad(function () {
      var w = fpWin(), f = fpFrame(), i = 0; if (!w || !f) return;
      try { w.deckGoTo(function (s) { return w.DECK.slides.indexOf(s) === (+n - 1); }); } catch (e) {}
      document.body.classList.add('bapd-fp-on');
      var x = document.getElementById('bapdFpX');
      if (!x) { x = document.createElement('button'); x.id = 'bapdFpX'; x.type = 'button'; x.className = 'bapd-fpx'; x.onclick = window.bapdFpHide; document.body.appendChild(x); }
      x.textContent = '✕ 두뇌로 돌아가기';
      try { f.focus(); w.dispatchEvent(new w.Event('resize')); } catch (e) {}
    });
  };
  window.bapdFpHide = function () { document.body.classList.remove('bapd-fp-on'); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.body.classList.contains('bapd-fp-on')) window.bapdFpHide(); });
  window.BAPD_FP = BAPD_FP;
  /* ══ 🧠 이 고객 읽기 — 고를 것 없이 (판 X827) ══════════════════════════════════════════
     사장님 말씀 2026-12-12 「윤시현의 두뇌 너무 선택하고 쓸모없게 되있어, 선택없이 이 고객의 상황과 보험을
       풀어줘야지 우리가 뭘 선택하는게 아니라」.
     ■ 칩을 고르는 다섯 걸음을 걷고, <b>전·후 만들기에 넣은 것</b>(고객 · 가족 · 지금 보험 · 해지 · 배서)만으로
       위에서 아래로 한 장에 풀어 씁니다 — ① 이 고객은 ② 지금 보험은 ③ 바꾸면 ④ 그래서 이 고객에게 ⑤ 방향 · 흐름 · 화법
       ⑥ 아직 모르는 것 — 이렇게 물어보세요 ⑦ 공부할 것.
     ■ 걱정(니즈)은 <b>자료에서 읽습니다</b> — 읽은 까닭을 줄마다 같이 적어, 신입이 「왜 이 방향인가」 를 배웁니다.
       자료로 알 수 없는 것(건강 · 직업 · 대출 · 더 낼 돈)은 <b>지어 채우지 않고</b> 「아직 모름 → 이렇게 물어보세요」 로 둡니다 (1번).
     ■ 숫자는 넣은 것 · 앱이 셈한 것만. 세율 · 한도 · 나이 숫자는 적지 않습니다 (2번). 이름은 {고객} 호칭으로만 (3번).
     ■ 표는 그대로 한 곳씩 — 나이 AGE_GUIDE(ageOf) · 니즈 BAPD_NEED · 방향 dirRules · 빠지는 담보 bctAll (5번). */
  var BAPD_BIG = { cancer: 1, brain: 1, heart: 1 };
  function bapdNeedsOf(o) {
    var N = [];
    function add(k, why) { if (!BAPD_NEED[k]) return; for (var i = 0; i < N.length; i++) if (N[i].k === k) { N[i].why.push(why); return; } N.push({ k: k, why: [why] }); }
    if (!o || !o.ok) return N;
    var rows = o.nB ? (o.rows || []) : [], low = function (r) { return r.g === 'C' || r.g === 'D' || r.g === 'F'; };
    var big = rows.filter(function (r) { return BAPD_BIG[r.k] && low(r); });
    if (big.length) add('큰 병 치료비', big.map(function (r) { return r.t + ' ' + r.g + '(' + r.gt + ')'; }).join(' · ') + ' — 지금 보험에서');
    rows.forEach(function (r) { if (r.k === 'care' && low(r)) add('간병 · 요양', r.t + ' ' + r.g + '(' + r.gt + ') — 지금 보험에서'); });
    var kids = (o.fam || []).filter(function (f) { return /자녀|아들|딸/.test(f.rel) && f.age !== null; });
    var spouse = (o.fam || []).some(function (f) { return /배우자|아내|남편|부인/.test(f.rel); });
    var young = kids.filter(function (f) { return f.age < 22; });
    if (young.length) add('자녀 교육', '자녀 ' + young.map(function (f) { return f.age + '세'; }).join(' · ') + ' — 가족 칸에서');
    rows.forEach(function (r) { if (r.k === 'death' && low(r) && (young.length || spouse)) add('가족 생활비(사망)', r.t + ' ' + r.g + '(' + r.gt + ') · 기대는 가족이 있음'); });
    if (o.age !== null && o.age !== undefined && o.age >= 40) add('노후 · 연금', o.age + '세' + (o.ret && o.ret > o.age ? ' — 은퇴(' + o.ret + '세)까지 ' + (o.ret - o.age) + '년' : ''));
    var pn = (o.pnNat || 0) + (o.pnPriv || 0);
    if ((o.pnNat !== null || o.pnPriv !== null) && o.exp !== null && o.exp !== undefined && pn < o.exp) add('노후 · 연금', '은퇴 뒤 연금 예상 월 ' + wW(pn) + ' < 지금 생활비 월 ' + wW(o.exp));
    return N;
  }
  /* 상담카드에서 가져온 걱정(S.ff.worry)도 같이 — 고르는 칸은 없고, 가져온 것은 「상담카드」 라고 밝힌다 */
  function bapdFF(o) {
    var N = bapdNeedsOf(o), W = N.map(function (n) { return n.k; });
    (S.ff.worry || []).forEach(function (k) { if (W.indexOf(k) < 0) { W.push(k); N.push({ k: k, why: ['상담카드 · 들은 것'] }); } });
    return { N: N, ff: { worry: W, health: S.ff.health || [], sit: (S.ff.sit || []).slice(), job: S.ff.job || [], budget: S.ff.budget, note: S.ff.note, cardTxt: S.ff.cardTxt } };
  }
  /* 지금 읽은 걱정(자료 + 상담카드) — 상담자료 ★ · 길잡이가 같은 것을 본다 */
  function curFF() { return S.ffEff || S.ff; }
  function bapdAutoDir(o) { return dirRules(o, bapdFF(o).ff, saidAll(), S.files.pr.length); }
  /* 아직 모르는 것 — 자료로 알 수 없으니 고객에게 묻는다(지어 채우지 않는다) */
  function bapdAsk(o, ff) {
    var A = [];
    function a(c, t, q, where) { if (c) A.push({ t: t, q: q, where: where || '' }); }
    a(!o.ok, '전·후 만들기', '전·후 만들기를 한 번 열어 주세요 — 고객 · 가족 · 지금 보험을 저절로 읽습니다', 'frmake');
    if (o.ok) {
      a(o.age === null || o.age === undefined, '나이', '{고객}님, 실례지만 올해 연세가 어떻게 되세요?', 'frmake');
      a(!o.sex, '성별', '— 💯 한장 보험료 비교에 꼭 필요합니다', 'frmake');
      a(!o.nB, '지금 보험', '{고객}님, 지금 들고 계신 보험 증권이나 보장분석 한 장 보여 주실 수 있으세요?', 'frmake');
      a(o.inc === null || o.inc === undefined || o.exp === null || o.exp === undefined, '소득 · 생활비', '한 달에 들어오는 돈과 나가는 돈이 대략 어느 정도세요? (대략이면 충분해요)', 'frmake');
      a(o.nB && !o.sil, '실손', '혹시 실손보험 따로 있으세요? 회사에서 들어 준 것도요', '');
    }
    a(!(ff.health || []).length, '건강', '요즘 다니시는 병원이나 드시는 약이 있으세요? (있는 그대로 알려 주셔야 나중에 안 막혀요)', '');
    a(!(ff.job || []).length, '하시는 일', '하시는 일이 어떻게 되세요? 아프면 그동안 소득은 어떻게 되나요?', '');
    a(ffNum(ff.budget) === null, '더 낼 수 있는 돈', '지금 보험료 말고, 한 달에 더 마음 편히 쓰실 수 있는 돈이 있으세요?', '');
    a(true, '고객이 먼저 꺼내는 걱정', '{고객}님이 요즘 돈 이야기 중에 제일 마음 쓰이시는 게 뭐예요?', '');
    return A;
  }
  /* ③ 바꾸면 — 전·후 만들기의 bctAll 을 그대로 읽는다(다시 세지 않는다 · 5번) */
  function bapdLostHtml() {
    var w = frameWin(), X = null, T = null, P = null;
    try { X = w && typeof w.bctAll === 'function' ? w.bctAll() : null; T = w && w.tally ? w.tally() : null; P = w && w.premCalc ? w.premCalc() : null; } catch (e) { X = null; }
    if (!X || !T) return '<div class="bapd-none">전·후 만들기가 아직 안 열렸습니다.</div>';
    if (!X.pols.length) return '<div class="bapd-none">아직 해지 · 배서로 고른 계약이 없습니다 — 전·후 만들기에서 계약마다 유지 · 배서 · 해지를 누르면 여기 빠지는 담보가 섭니다.</div>';
    function nm(k) { try { return w.bctNm(k); } catch (e) { return k; } }
    function by(s) { return X.ks.filter(function (k) { try { return w.bctState(k, X.C) === s; } catch (e) { return false; } }); }
    var x = by('x'), h = by('h'), o2 = by('o'), d = P ? P.monD : null;
    return '<div class="bapd-cl bapd-facts">' +
      '<b>계약</b><span>유지 ' + T.keep + ' · 배서 ' + T.endo + ' · 해지 ' + T.cancel + (T.add ? ' · 새로 ' + T.add : '') + '</span>' +
      '<b>보험료</b><span>' + (P ? '월 ' + wF(P.monB) + ' → ' + wF(P.monA) + (d === null || d === undefined ? '' : (d === 0 ? ' (그대로)' : ' (매달 ' + wF(Math.abs(d)) + ' ' + (d > 0 ? '더' : '덜') + ')')) : '—') + '</span>' +
      '<b>빠지는 담보</b><span>' + X.ks.length + '가지 — ' +
        (x.length ? '<em class="gF">없어짐 ' + x.length + ' : ' + esc(x.map(nm).join(' · ')) + '</em> ' : '') +
        (h.length ? '<em class="gD">줄어듦 ' + h.length + ' : ' + esc(h.map(nm).join(' · ')) + '</em> ' : '') +
        (o2.length ? '<em class="gA">채워짐 ' + o2.length + ' : ' + esc(o2.map(nm).join(' · ')) + '</em>' : '') + '</span></div>' +
      '<div class="bapd-fine">' + (x.length ? '🔴 <b>없어지는 담보</b>는 고객께 <b>먼저</b> 말씀드리고 새 보험으로 채울지 함께 정하세요. ' : '🟢 빠지는 담보가 없어지지는 않습니다 — 그래도 「무엇이 어디로 옮겨 가나」 를 한 번 짚어 드리세요. ') +
        '해지는 새 계약 승인(심사 통과)을 확인한 뒤에 — 보험료 · 보장은 심사 결과에 따릅니다.</div>' +
      '<div class="btn-row" style="margin-top:8px"><button type="button" class="btn btn-ghost bapd-mini" onclick="bapdLostGo()">💯 빠진 보장으로 보험료 비교 — 한 걸음씩 따라가기</button></div>';
  }
  /* 🎭 판 X830 — 실제 상담처럼(RP) · 사장님 말씀 2026-12-12 「말투 정말 실제 rp처럼 다정하게」
     ■ 이 고객 자료로 <b>대화 한 판</b>을 세웁니다 — 🧑‍💼 설계사 · 🙂 고객(예상) · 💡 코치.
     ■ 숫자는 <b>이 앱이 셈한 것만</b>(건수 · 월 보험료 · 연금 · 생활비) — 모르는 칸은 그 대사를 <b>세우지 않습니다</b>(1번).
     ■ 고객 예상 말에는 숫자를 넣지 않습니다. 한장비교 금액은 설계사용이라 대사에 안 넣습니다. */
  var BAPD_RP_GAP = {
    cancer: '혹시 주변에 암 치료받으신 분 계셨어요? 치료비보다 그동안 일 못 하시는 게 더 힘들었다는 분이 많으시더라고요.',
    brain: '혹시 가족 중에 뇌 쪽으로 쓰러지셨던 분 계셨어요? 그때 재활 기간이 생각보다 길었다는 이야기를 많이 들어서요.',
    heart: '혹시 가족분 중에 심장 쪽으로 고생하신 분 계세요? 갑자기 오는 병이라 미리 한번 여쭤보고 싶었어요.',
    care: '혹시 가족 중에 간병 받으셨던 분 계셨어요? 그때 비용이나, 누가 돌봐 드렸는지 기억나세요?',
    death: '정말 만약에요 — {고객}님이 갑자기 안 계시게 되면, 가족분들 생활은 어떻게 버티실 수 있을까요?',
    disab: '다치시거나 아프셔서 일을 오래 못 하시게 되면, 그동안 생활비는 어떻게 하실 생각이세요?'
  };
  function bapdRp(o) {
    var R = bapdRpTurns(o), X = R.X;
    return '<div class="bapd-rp">' + R.T.map(function (t) {
      var s = esc(fill(t[1]));
      return t[0] === 'hd' ? '<div class="bapd-rp-h">' + s + '</div>' :
        t[0] === 'me' ? '<p class="me"><b>🧑‍💼 설계사</b>' + s + '</p>' :
        t[0] === 'you' ? '<p class="you"><b>🙂 고객 (이렇게 말씀하실 수 있어요)</b>' + s + '</p>' : '<p class="tip">💡 코치 — ' + s + '</p>';
    }).join('') + '</div>' +
      (X && X.pols && X.pols.length ? '<div class="btn-row" style="margin-top:8px"><button type="button" class="btn btn-primary" onclick="bapdLostGo()">💯 빠진 보장으로 보험료 비교 — 한 걸음씩 따라가기</button></div>' : '');
  }
  /* 대화 한 판의 <b>줄</b> — 두뇌 칸(bapdRp)과 고객 보여주기의 대본 서랍(bapdBriefOf)이 같은 줄을 읽는다 (5번) */
  function bapdRpTurns(o) {
    var T = [], w = frameWin(), X = null, P = null;
    try { X = w && w.bctAll ? w.bctAll() : null; P = w && w.premCalc ? w.premCalc() : null; } catch (e) {}
    function me(t) { T.push(['me', t]); } function you(t) { T.push(['you', t]); } function tip(t) { T.push(['tip', t]); }
    function hd(t) { T.push(['hd', t]); }
    hd('① 인사 · 마음 열기');
    me('{고객}님, 바쁘신데 시간 내 주셔서 정말 고마워요. 오늘은 뭘 더 들자는 게 아니라, 지금 갖고 계신 보험이 {고객}님 생활에 잘 맞게 짜여 있는지 같이 한번 봐 드리려고요. 편하게 들어 주세요 😊');
    you('네… 사실 제가 뭘 들었는지 잘 몰라요.');
    me('다들 그러세요, 괜찮아요. 그래서 제가 있는 거예요. 모르시는 건 하나씩 천천히 같이 볼게요.');
    tip('처음 몇 분은 설명보다 듣기 — 고객이 말을 많이 할수록 마음이 열립니다.');
    hd('② 지금 모습 같이 보기');
    if (o.ok && o.nB) {
      me('제가 정리해 보니까 지금 보험이 ' + o.nB + '건, 한 달에 ' + wF(o.monB) + ' 정도 내고 계시더라고요. 맞으세요?');
      you('아, 그 정도 되나요? 생각보다 많네요.');
      me('네, 그래서 더 꼼꼼히 봐 드리고 싶었어요. 내시는 만큼 제대로 받으셔야 하니까요.');
    } else {
      me('{고객}님, 지금 들고 계신 보험 증권이나 보장분석 한 장 보여 주실 수 있으세요? 그걸 보면서 이야기하면 훨씬 쉬워요.');
      tip('지금 보험을 아직 안 넣었습니다 — 전·후 만들기에 넣으면 이 대화가 그 고객 숫자로 다시 섭니다.');
    }
    var rows = (o.rows || []), good = rows.filter(function (r) { return /^[AB]$/.test(r.g); }), bad = rows.filter(function (r) { return /^[DF]$/.test(r.g) && BAPD_RP_GAP[r.k]; })
      .sort(function (a, b) { return a.rate - b.rate; });
    if (good.length) {
      hd('③ 잘한 것부터');
      me('먼저 좋은 것부터 말씀드릴게요. ' + good.slice(0, 2).map(function (r) { return r.t; }).join(', ') + ' 쪽은 정말 잘 준비해 두셨어요. 이건 그대로 두셔도 돼요.');
      you('오, 다행이네요.');
      tip('부족한 것부터 말하면 고객은 방어부터 합니다 — 잘한 것을 먼저 인정해 주세요.');
    }
    if (bad.length) {
      hd('④ 빈 곳 — 이야기로 묻기');
      me('그런데 하나 마음에 걸리는 게 있어요. ' + bad[0].t + ' 쪽이 많이 비어 있더라고요.');
      me(BAPD_RP_GAP[bad[0].k]);
      you('아… 사실 저희 집에도 그런 일이 있었어요.');
      me('그러셨구나… 그때 많이 힘드셨겠어요. 그래서 이 부분은 꼭 같이 생각해 보고 싶었어요.');
      tip('숫자보다 이야기가 먼저 — 고객이 경험을 꺼내면 그게 이 상담의 열쇠입니다. 끊지 말고 끝까지 들어 주세요.');
    }
    if (X && X.pols && X.pols.length && P) {
      hd('⑤ 바꾸면 — 빠지는 것부터 솔직하게');
      var d = P.monD;
      me('그래서 이렇게 정리해 보면 어떨까 해요. 지금 한 달 ' + wF(P.monB) + '에서 ' + wF(P.monA) + '로' + (d ? ', 매달 ' + wF(Math.abs(d)) + ' ' + (d > 0 ? '더 내시게' : '덜 내시게') + ' 돼요.' : ' 그대로예요.'));
      var x = X.ks.filter(function (k) { try { return w.bctState(k, X.C) === 'x'; } catch (e) { return false; } }).map(function (k) { try { return w.bctNm(k); } catch (e) { return k; } });
      if (x.length) me('대신 솔직하게 먼저 말씀드릴게요. ' + x.slice(0, 3).join(', ') + (x.length > 3 ? ' 같은 ' + x.length + '가지' : '') + '는 바꾸고 나면 빠져요. 이건 제가 숨기면 안 되는 거라서요.');
      else if (X.ks.length) me('바꾸면서 빠지는 담보는 새로 드시는 보험이 다 채워 줘요. 지키실 건 그대로 지키시는 거예요.');
      me('혹시 이 중에 「이건 꼭 남기고 싶다」 하시는 거 있으세요?');
      you('음… 그건 좀 생각해 볼게요.');
      me('그럼요, 천천히 생각하셔도 돼요. 남기고 싶은 건 남기는 쪽으로 같이 맞춰 볼게요.');
      tip('빠지는 것을 먼저 말하는 설계사가 믿음을 얻습니다. 같은 보장을 새로 들면 얼마인지는 아래 「💯 빠진 보장으로 보험료 비교」 로 설계사가 먼저 보고 — 그 금액은 고객께 그대로 말하지 않습니다(설계사용).');
    }
    var pn = (o.pnNat === null || o.pnNat === undefined) && (o.pnPriv === null || o.pnPriv === undefined) ? null : (o.pnNat || 0) + (o.pnPriv || 0);
    if (pn !== null && o.exp !== null && o.exp !== undefined && pn < o.exp) {
      hd('⑥ 노후 — 답 말고 물음으로');
      me('하나만 더 여쭤볼게요. 은퇴하시면 연금이 한 달 ' + wW(pn) + ' 정도 예상되시는데, 지금 생활비가 ' + wW(o.exp) + '이시잖아요. 그 차이는 어떻게 채우실 생각이세요?');
      you('글쎄요… 그건 생각을 안 해 봤어요.');
      me('대부분 그러세요. 오늘 답을 정하시자는 건 아니고요, 다음에 만날 때 이것도 같이 한번 그려 봐요.');
      tip('여기서 상품을 꺼내지 마세요 — 물음으로 남겨 두면 다음 만남의 이유가 됩니다.');
    }
    hd('⑦ 마무리 — 재촉하지 않기');
    me('오늘 이야기한 거, 카톡으로 한 장에 보기 쉽게 정리해서 보내 드릴게요. 천천히 보시고 궁금하신 건 언제든 편하게 물어봐 주세요.');
    me('보험료랑 보장은 회사 심사 결과에 따라 조금 달라질 수 있어서, 확정되면 꼭 다시 말씀드릴게요.');
    you('네, 보내 주세요. 고마워요.');
    tip('결정을 재촉하지 않습니다 — 다음 약속(날짜)만 같이 잡으세요.');
    return { T: T, X: X };
  }
  /* 🧠 → ▶ 고객에게 보여주기의 📜 대본 서랍 (판 X831 · 사장님 말씀 2026-12-12 「두뇌를 고객에게 보여주기에 붙여버리고」)
     ■ 두뇌가 읽은 것을 <b>글로만</b> 넘깁니다(HTML 아님) — 서랍이 제 옷으로 그립니다. 같은 함수들을 부르니 두 벌이 아닙니다 (5번).
     ■ 서랍은 설계사만 봅니다(처음엔 닫힘 · 인쇄 안 됨) — 고객 화면에는 아무것도 안 섭니다. */
  function bapdPlain(h) { var d = document.createElement('div'); d.innerHTML = String(h || ''); return String(d.textContent || '').replace(/\s+/g, ' ').trim(); }
  window.bapdBriefOf = function () {
    var o = ffRead(); if (!o.ok) return null;
    var E = bapdFF(o), D = null; try { D = bapdAutoDir(o); } catch (e) { D = null; }
    return {
      one: bapdOneLine(o, E.N, D),
      dir: D && D.line ? bapdPlain(rich(fill(D.line))) : '',
      needs: E.N.map(function (n) { return { k: n.k, why: n.why.join(' / ') }; }),
      rp: bapdRpTurns(o).T.map(function (t) { return [t[0], fill(t[1])]; }),
      ask: bapdAsk(o, E.ff).filter(function (x) { return !/^—/.test(x.q); }).map(function (x) { return { t: x.t, q: fill(x.q) }; })
    };
  };
  /* 두뇌 → 전·후 만들기의 따라가기로 바로 (bctSumOpen 하나 · 5번) */
  window.bapdLostGo = function () {
    bapdSw('frmake');
    setTimeout(function () { var w = frameWin(); try { if (w && w.bctSumOpen) w.bctSumOpen(); } catch (e) {} }, 60);
  };
  /* 맨 위 한 줄 — 이 고객을 한 문장으로 */
  function bapdOneLine(o, N, D) {
    if (!o.ok) return '전·후 만들기를 열면 이 고객을 저절로 읽습니다.';
    var A = bapdAgeOf(o.age), p = [];
    p.push((o.age !== null && o.age !== undefined ? o.age + '세' : '나이 모름') + (o.sex ? ' ' + o.sex : '') + (A ? ' · ' + A.t : ''));
    var kids = (o.fam || []).filter(function (f) { return /자녀|아들|딸/.test(f.rel); }).length; if (kids) p.push('자녀 ' + kids + '명');
    p.push(o.nB ? '보험 ' + o.nB + '건 · 월 ' + wF(o.monB) : '지금 보험 아직 안 넣음');
    if (N.length) p.push('먼저 볼 걱정 — ' + N.slice(0, 3).map(function (n) { return n.k; }).join(' · '));
    return p.join(' · ');
  }
  function bapdSec(i, ic, t, body, sub) {
    return '<section class="card bapd-rd" id="bapdSec' + i + '"><div class="card-body"><div class="bapd-rd-h"><i>' + (i + 1) + '</i>' + ic + ' ' + esc(t) + (sub ? ' <span>' + sub + '</span>' : '') + '</div>' + body + '</div></section>';
  }
  function brainHtml() {
    var o = ffRead(), E = bapdFF(o); S.ffEff = E.ff;
    var A = bapdAgeOf(o.age), cards = (typeof factLoad === 'function') ? (function () { try { return factLoad() || []; } catch (e) { return []; } })() : [];
    /* 방향은 열 때마다 저절로 — 고객 자료가 바뀌면 AI 가 다듬은 것도 내려놓는다 */
    var key = ffText(o) + '|' + E.ff.worry.join(',') + '|' + saidAll().join(',');
    if (S.dirA && S.dirAKey !== key) S.dirA = null;
    if (!S.dirBusy) S.dirR = bapdAutoDir(o);
    S.dirKey = key;
    var D = dirCard(), ask = bapdAsk(o, E.ff);
    var s0 = '<div class="bapd-cl bapd-facts">' + factRows(o) + '</div>' +
      (A ? '<div class="bapd-life">👤 <b>' + esc(A.t) + '</b> — ' + (A.one || '') + ' <button type="button" class="btn btn-ghost bapd-mini" onclick="bapdAgeEdit()">✏️ 이 연령대 기준 고치기</button></div>' : '') +
      (D && D.chain && D.chain.length ? '<div class="bapd-gh">🔗 이 고객의 이야기 <span>— 사실 → 대비 → 시간 → 열쇠 → 방향</span></div><div class="bapd-gl ol">' + D.chain.map(function (x) { return '<div>' + rich(fill(x)) + '</div>'; }).join('') + '</div>' : '');
    var s3 = E.N.length ? '<div class="bapd-need">' + E.N.map(function (n) {
        var v = BAPD_NEED[n.k] || {};
        return '<div><b>' + esc(n.k) + '</b><small>읽은 까닭 — ' + esc(n.why.join(' / ')) + '</small>' + (v.look && v.look[0] ? '<span>👀 먼저 볼 것 — ' + esc(fill(v.look[0])) + '</span>' : '') + '</div>';
      }).join('') + '</div><div class="bapd-fine">🙋 이 걱정은 <b>자료에서 읽은 것</b>입니다 — 고객이 직접 말한 것이 아니니, 아래 「이렇게 물어보세요」 로 <b>맞는지 먼저 확인</b>하세요.</div>'
      : '<div class="bapd-none">자료만으로는 먼저 볼 걱정이 안 읽힙니다 — 나이 · 가족 · 지금 보험을 넣으면 섭니다. 아래 질문으로 먼저 들어 보세요.</div>';
    var s5 = '<div class="bapd-q-t">고객에게 묻기 전에는 <b>모르는 것</b> <span>— 지어 채우지 않습니다. 이렇게 물어보세요</span></div><div class="bapd-ask">' +
      ask.map(function (x) { return '<div><b>' + esc(x.t) + '</b><span>' + (/^—/.test(x.q) ? esc(x.q) : '💬 ' + esc(fill(x.q))) + '</span>' +
        (x.where ? '<button type="button" class="btn btn-ghost bapd-mini" onclick="bapdSw(\'' + x.where + '\')">🔀 전·후 만들기에 적기</button>' : '') + '</div>'; }).join('') + '</div>' +
      '<details class="bapd-more"><summary>📝 들은 것이 있으면 적어 두기 <small>(안 적어도 됩니다 — 📄 제안서 요약 · 💬 카톡에 같이 갑니다)</small></summary>' +
      (cards.length ? '<label class="bapd-wide">📝 상담카드에서 가져오기 <select id="bapdCard" onchange="bapdCardPick(this.value)"><option value="">— 상담카드 (' + cards.length + '장) —</option>' +
        cards.map(function (c, i) { return '<option value="' + i + '"' + (String(S.ff.card) === String(i) ? ' selected' : '') + '>' + esc(c.name || ('상담카드 ' + (i + 1))) + '</option>'; }).join('') + '</select></label>' : '') +
      '<label class="bapd-wide">고객이 직접 한 말 (한 줄에 하나 · 그대로)<textarea id="bapdSaidFree" rows="2" placeholder="예: 우리 엄마가 간병비로 고생하셨어요">' + esc(S.saidFree) + '</textarea></label>' +
      '<label class="bapd-wide">더 들은 것 (건강 · 직업 · 대출 · 더 낼 수 있는 돈 — 이름 · 연락처는 적지 마세요)<textarea id="bapdNote" rows="2" placeholder="예: 자영업, 주택담보 1억 남음, 한 달 20만원 더 가능">' + esc(S.ff.note) + '</textarea></label>' +
      '<div class="btn-row"><button type="button" class="btn btn-ghost bapd-mini" onclick="bapdRead()">↻ 적은 것으로 다시 읽기</button></div></details>';
    var s6 = '<div class="bapd-q-t">📖 이 고객 앞에서 막히지 않으려면 — 공부할 것</div>' + bapdItems(bapdGuide(o, E.ff).study, 'study') + fpBoxHtml() +
      '<div class="bapd-q-t" style="margin-top:14px">➡️ 다음 걸음</div>' +
      '<div class="btn-row"><button type="button" class="btn btn-primary" onclick="bapdSw(\'bapd:sum\')">📄 AI 제안서 요약 →</button>' +
      '<button type="button" class="btn btn-ghost" onclick="bapdSw(\'bapd:kakao\')">💬 카카오톡용 요약 →</button>' +
      '<button type="button" class="btn btn-ghost" onclick="bapdSw(\'frmake\')">🔀 전·후 만들기로</button></div>';
    return '<div class="bapd-lead">🧠 <b>윤시현의 두뇌 — 이 고객을 읽었습니다.</b> 고를 것 없이 위에서 아래로 읽으세요. ' +
      '전·후 만들기에 넣은 고객 · 가족 · 지금 보험 · 해지 · 배서를 <b>그대로 읽어</b> 풀었고, 자료로 모르는 것은 <b>지어 채우지 않고</b> 「이렇게 물어보세요」 로 둡니다.</div>' +
      '<div class="bapd-one" id="bapdOne">📌 ' + esc(bapdOneLine(o, E.N, D)) + (D && D.line ? '<br><b>🧭 ' + rich(fill(D.line)) + '</b>' : '') + '</div>' +
      bapdSec(0, '👤', '이 고객은', s0, '<button type="button" class="btn btn-ghost bapd-mini" onclick="bapdSw(\'frmake\')">🔀 거기서 고치기</button>') +
      bapdSec(1, '🛡', '지금 보험은', bapdGapHtml(o)) +
      bapdSec(2, '✂️', '바꾸면', bapdLostHtml()) +
      bapdSec(3, '💭', '그래서 이 고객에게 먼저 필요한 것', s3) +
      bapdSec(4, '🧭', '상담 방향 · 흐름 · 화법', '<div id="bapdDirOut">' + dirOutHtml() + '</div>' + bapdGuideHtml(o, E.ff) +
        '<div class="btn-row" style="margin-top:8px"><button type="button" class="btn btn-ghost bapd-mini" id="bapdDirGo" onclick="bapdDirRun()">✨ AI 로 말 다듬기 (연결돼 있으면)</button></div>') +
      bapdSec(5, '🎭', '이렇게 이야기해 보세요 — 실제 상담처럼', bapdRp(o)) +
      bapdSec(6, '🙋', '아직 모르는 것 — 이렇게 물어보세요', s5) +
      bapdSec(7, '📚', '공부할 것 · 상담자료로 배우기', s6);
  }
  /* 적어 둔 것으로 다시 읽기 */
  window.bapdRead = function () { keepInputs(); S.dirA = null; repaint(); };
  /* 📝 상담카드(fact_find) 한 장 → 두뇌 — 같은 칸을 다시 적지 않는다 */
  function cardLines(c) {
    var L = [];
    try { (typeof FACT_FIELDS !== 'undefined' ? FACT_FIELDS : []).forEach(function (f) { if (f.id === 'name' || f.id === 'contact') return; var v = String(c[f.id] || '').replace(/\s+/g, ' ').trim(); if (v) L.push('- ' + f.l + ': ' + v.slice(0, 300)); }); } catch (e) {}
    try { if (typeof factFpLines === 'function') L = L.concat(factFpLines(c)); } catch (e) {}
    return L.join('\n');
  }
  function fromCard(c) {
    c = c || {};
    S.ff.cardTxt = cardLines(c);
    (c.cats || []).forEach(function (k) { var t = DIR_CAT[k]; if (t && S.ff.worry.indexOf(t) < 0) S.ff.worry.push(t); });
    if (!ffNum(S.ff.budget) && ffNum(c.budget) !== null) S.ff.budget = String(ffNum(c.budget));
  }
  window.bapdCardPick = function (i) {
    keepInputs(); S.ff.card = i;
    var L = (typeof factLoad === 'function') ? factLoad() : [];
    if (i === '' || !L[+i]) { S.ff.cardTxt = ''; } else fromCard(L[+i]);
    repaint();
  };
  /* 상담카드 화면의 「🧠 두뇌로 상담 방향」 — 지금 적힌 카드를 들고 두뇌로 간다 */
  window.bapdFromFact = function (c) { fromCard(c); S.ff.card = ''; S.view = 'brain'; if (typeof go === 'function') go('bapd:brain'); else window.baSubOpen('bapd'); };
  /* 📄 · 💬 머리 — 두뇌가 잡은 방향 한 줄 */
  function dirBox() {
    var c = dirCard(), n = saidAll().length;
    if (!c) return '<div class="bapd-dirbox off">🧠 <b>윤시현의 두뇌</b>에서 상담 방향을 먼저 잡으면 그 방향대로 만듭니다. ' +
      '<button type="button" class="btn btn-ghost bapd-mini" onclick="bapdSw(\'bapd:brain\')">🧠 방향 잡으러 가기</button></div>';
    return '<div class="bapd-dirbox">🧭 <b>' + esc(c.type) + '</b> · ' + rich(fill(c.line)) + (n ? ' <small>· 👂 고객이 한 말 ' + n + '개</small>' : '') +
      ' <button type="button" class="btn btn-ghost bapd-mini" onclick="bapdSw(\'bapd:brain\')">🧠 고치기</button></div>';
  }

  /* ── 화면 ── */
  function fileList(slot) {
    var L = S.files[slot] || [];
    if (!L.length) return '<div class="bapd-none">아직 없음</div>';
    return L.map(function (f, i) {
      return '<div class="bapd-file">📄 ' + esc(f.name) + ' <span>' + Math.round(f.size / 1024) + 'KB</span>' +
        '<button type="button" onclick="bapdDel(\'' + slot + '\',' + i + ')" aria-label="빼기">✕</button></div>';
    }).join('');
  }
  function slotBox(slot, title, desc) {
    return '<div class="bapd-slot"><div class="bapd-slot-t">' + title + '</div><div class="bapd-slot-d">' + desc + '</div>' +
      '<input type="file" id="bapdFile_' + slot + '" accept=".pdf,image/*" multiple style="display:none" onchange="bapdAdd(\'' + slot + '\',this)">' +
      '<button type="button" class="bapd-drop" onclick="document.getElementById(\'bapdFile_' + slot + '\').click()" ' +
      'ondragover="event.preventDefault()" ondrop="bapdDrop(event,\'' + slot + '\')">📎 눌러서 고르기 · 끌어다 놓기</button>' +
      '<div id="bapdList_' + slot + '">' + fileList(slot) + '</div></div>';
  }
  function slotsHtml() {
    return '<div class="g2 bapd-g2">' +
        slotBox('bj', '① 보장분석 · 증권 (있으면)', '지금 가입된 보험이 보여야 컨셉이 맞습니다. 없으면 비워 두세요.') +
        slotBox('pr', '② 제안서 · 가입설계서 (1~' + BAPD_MAXPR + '개)', '여러 개면 「고르기」, 연금·달러면 「연금 순서」 로 풉니다. 제안서마다 카톡 요약도 만듭니다.') +
      '</div>';
  }
  function formHtml() {
    return dirBox() + '<div class="card"><div class="card-body">' + slotsHtml() +
      '<div class="bapd-row">' +
        '<label>고객 호칭<input id="bapdName" placeholder="김○○" value="' + esc(S.nameShow) + '"></label>' +
        '<label>담당 설계사<input id="bapdWho" placeholder="예: 홍길동 컨설턴트" value="' + esc(S.who || '') + '"></label>' +
        '<label>장 수<select id="bapdMode"><option value="auto">알아서</option><option value="short">한눈에 7~8장</option><option value="long">자세히 12~18장</option></select></label>' +
      '</div>' +
      '<div class="bapd-q"><div class="bapd-q-t">상담 방향 <span>골라 주세요 · 여럿 가능</span></div><div class="bapd-chips">' +
        BAPD_GOAL.map(function (t) { return chip('goal', t); }).join('') + '</div></div>' +
      '<label class="bapd-wide">덧붙일 방향 (선택)<textarea id="bapdDir" rows="2" placeholder="예: 운전자보험 4만 9천 원 해지하고 이렇게 가입 / 노후는 달러로 나눠 두고 싶다">' + esc(S.dir) + '</textarea></label>' +
      '<div class="btn-row" style="margin-top:12px"><button type="button" class="btn btn-primary" id="bapdGo" onclick="bapdGen()">📄 AI 제안서 요약 만들기</button>' +
      (S.plan ? '<button type="button" class="btn btn-ghost" onclick="bapdReset()">새로 만들기</button>' : '') + '</div>' +
      '<div class="bapd-fine">고객 이름은 AI 로 보내지 않습니다(자리표로 보내고 이 화면에서 바꿉니다). 파일과 결과는 서버에 남기지 않습니다 — 새로고침하면 사라집니다.</div>' +
      '</div></div><div id="bapdOut">' + (S.plan ? outHtml() : '') + '</div>';
  }
  function css() {
    return '<style>' +
      '.bapd-sw{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0 0 14px;padding:8px;border-radius:14px;background:var(--t-card);border:1px solid var(--t-line-2)}' +
      '.bapd-sw-t{font-size:var(--t6);font-weight:800;color:var(--t-ink);margin:0 8px 0 4px}' +
      '.bapd-sw-b{border:0;border-radius:10px;padding:8px 14px;font-size:var(--t6);font-weight:800;font-family:inherit;cursor:pointer;background:var(--t-bg);color:var(--t-sub)}' +
      '.bapd-sw-b.on{background:var(--t-point);color:#fff}' +
      '.bapd-g2{gap:12px}.bapd-slot{border:1px solid var(--t-line-2);border-radius:13px;padding:13px 15px;background:var(--t-card)}' +
      '.bapd-slot-t{font-size:var(--t6);font-weight:800;color:var(--t-ink)}.bapd-slot-d{font-size:var(--t6);color:var(--t-sub);line-height:1.6;margin:3px 0 9px}' +
      '.bapd-drop{width:100%;border:1.5px dashed var(--t-line-3);border-radius:11px;padding:14px;background:var(--t-card);font-size:var(--t6);font-weight:700;color:var(--t-sub);cursor:pointer;font-family:inherit}' +
      '.bapd-file{display:flex;align-items:center;gap:6px;font-size:var(--t6);color:var(--t-ink);margin-top:6px}.bapd-file span{color:var(--t-sub)}' +
      '.bapd-file button{margin-left:auto;border:0;background:var(--t-bg);border-radius:8px;cursor:pointer;font-size:var(--t6);color:var(--t-sub);padding:2px 8px}' +
      '.bapd-none{font-size:var(--t6);color:var(--t-sub);margin-top:6px}' +
      '.bapd-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-top:12px}' +
      '.bapd-row label,.bapd-wide{display:block;font-size:var(--t6);font-weight:700;color:var(--t-ink)}' +
      '.bapd-row input,.bapd-row select,.bapd-wide textarea{display:block;width:100%;box-sizing:border-box;margin-top:4px;border:1px solid var(--t-line);border-radius:9px;padding:9px 11px;font-size:var(--t6);font-family:inherit;color:var(--t-ink);background:var(--t-card)}' +
      '.bapd-wide{margin-top:10px}.bapd-fine{font-size:var(--t6);color:var(--t-sub);line-height:1.7;margin-top:9px}' +
      '.bapd-concept{border-left:5px solid var(--t-point)}.bapd-cl{display:grid;grid-template-columns:96px 1fr;gap:6px 12px;font-size:var(--t6);color:var(--t-ink);line-height:1.6}' +
      '.bapd-cl b{color:var(--t-sub)}.bapd-line{font-size:var(--t4);font-weight:900;color:var(--t-ink);margin:0 0 10px;line-height:1.45}' +
      '.bapd-chk label{display:flex;gap:9px;align-items:flex-start;font-size:var(--t6);color:var(--t-ink);line-height:1.6;padding:7px 0;border-bottom:1px solid var(--t-line-2)}' +
      '.bapd-chk input{margin-top:4px}.bapd-chk .w{color:var(--t-sub)}' +
      '.bapd-frame{width:100%;aspect-ratio:16/9;border:1px solid var(--t-line);border-radius:14px;background:var(--t-bg);display:block}' +
      '.bapd-q{margin-top:12px}.bapd-q-t{font-size:var(--t6);font-weight:800;color:var(--t-ink);margin-bottom:6px}.bapd-q-t span{font-weight:600;color:var(--t-sub);margin-left:6px}' +
      '.bapd-chips{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:6px}.bapd-chips b{font-size:var(--t6);color:var(--t-sub);min-width:64px}' +
      '.bapd-chip{border:1px solid var(--t-line);background:var(--t-card);color:var(--t-ink);border-radius:999px;padding:7px 13px;font-size:var(--t6);font-weight:700;font-family:inherit;cursor:pointer}' +
      '.bapd-chip.on{background:var(--t-point);border-color:var(--t-point);color:#fff}' +
      '.bapd-heard{width:100%;border-collapse:collapse;font-size:var(--t6);color:var(--t-ink)}.bapd-heard td,.bapd-heard th{border-bottom:1px solid var(--t-line-2);padding:8px 6px;text-align:left;vertical-align:top}' +
      '.bapd-heard th{color:var(--t-sub);font-weight:800}.bapd-heard .no{color:var(--t-warn-d,#C2410C);font-weight:800}' +
      '.bapd-kim{margin-bottom:12px}.bapd-kim-bt{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.bapd-kim-bt .btn{flex:1 1 120px;min-height:48px}' +
      '.bapd-kim-bt .bapd-kim-kk{background:#FEE500;border-color:#FEE500;color:#191F28}' +
      '.bapd-kim-im{text-align:center;background:var(--t-bg);border-radius:12px;padding:10px}.bapd-kim-im img{display:block;width:100%;max-width:420px;margin:0 auto;border-radius:12px;box-shadow:0 4px 14px rgba(0,0,0,.12)}' +
      '.bapd-kk{border:1px solid var(--t-line-2);border-radius:13px;padding:12px 14px;margin-top:10px;background:var(--t-card)}' +
      '.bapd-kk-t{font-size:var(--t6);font-weight:800;color:var(--t-ink)}.bapd-kk-t span{font-weight:600;color:var(--t-sub);margin-left:6px}' +
      '.bapd-kk textarea{display:block;width:100%;box-sizing:border-box;margin:8px 0;border:1px solid var(--t-line);border-radius:10px;padding:10px 12px;font-size:var(--t6);line-height:1.7;font-family:inherit;color:var(--t-ink);background:#FFFDE7;min-height:230px}' +
      '.bapd-ex{margin:8px 0;border:1px solid var(--t-line-2);border-radius:11px;background:var(--t-card)}' +
      '.bapd-ex summary{cursor:pointer;padding:10px 12px;font-size:var(--t6);font-weight:700;color:var(--t-ink);min-height:24px}.bapd-ex summary em{font-style:normal;color:var(--t-warn-d,#C2410C)}' +
      '.bapd-ex table{width:100%;border-collapse:collapse;font-size:var(--t6);color:var(--t-ink)}.bapd-ex td,.bapd-ex th{border-top:1px solid var(--t-line-2);padding:7px 10px;text-align:left;vertical-align:top;line-height:1.55}' +
      '.bapd-ex th{color:var(--t-sub);font-weight:800}.bapd-ex tr.other td,.bapd-ex tr.none td{background:#FFF4E5}.bapd-ex tr.other b,.bapd-ex tr.none b{color:var(--t-warn-d,#C2410C)}' +
      '.bapd-ex td div+div{margin-top:4px;padding-top:4px;border-top:1px dashed var(--t-line-2)}' +
      '.bapd-lead{font-size:var(--t6);color:var(--t-ink);line-height:1.7;margin:0 0 12px;padding:11px 13px;border-radius:12px;background:var(--t-bg)}' +
      '.bapd-facts{margin:0 0 6px;padding:10px 12px;border:1px solid var(--t-line-2);border-radius:12px}.bapd-facts small{color:var(--t-sub)}' +
      '.bapd-facts em{font-style:normal;font-weight:800;border-radius:7px;padding:1px 7px;margin:0 4px 3px 0;display:inline-block;background:var(--t-bg)}' +
      '.bapd-facts em.gA{color:#0F766E}.bapd-facts em.gB{color:#3182F6}.bapd-facts em.gC{color:#B45309}.bapd-facts em.gD,.bapd-facts em.gF{color:#DC2626;background:#FEF2F2}' +
      '.bapd-miss{color:var(--t-warn-d,#C2410C);font-weight:700}' +
      '.bapd-mini{min-height:34px;padding:5px 11px;font-size:var(--t6);margin-left:6px}' +
      '.bapd-dir{border-left:5px solid var(--t-point)}.bapd-dir-k{font-size:var(--t6);font-weight:900;color:var(--t-point);margin-bottom:6px}.bapd-dir-k span{font-weight:600;color:var(--t-sub);margin-left:6px}' +
      '.bapd-li{margin:2px 0}.bapd-li i{font-style:normal;display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;background:var(--t-point);color:#fff;font-size:12px;font-weight:800;margin-right:6px}' +
      '.bapd-qs .bapd-li{font-weight:700}.bapd-warn{margin-top:10px;padding:9px 12px;border-radius:10px;background:#FFF4E5;color:var(--t-warn-d,#C2410C);font-size:var(--t6);line-height:1.6}' +
      '.bapd-dirbox{margin:0 0 12px;padding:11px 14px;border-radius:12px;background:var(--t-card);border:1px solid var(--t-line-2);border-left:5px solid var(--t-point);font-size:var(--t6);color:var(--t-ink);line-height:1.7}' +
      '.bapd-dirbox.off{border-left-color:var(--t-line-3)}.bapd-dirbox small{color:var(--t-sub)}' +
      '.bapd-wide select{display:block;width:100%;box-sizing:border-box;margin-top:4px;border:1px solid var(--t-line);border-radius:9px;padding:9px 11px;font-size:var(--t6);font-family:inherit;color:var(--t-ink);background:var(--t-card)}' +
      '.bapd-steps{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}' +
      '.bapd-sb{flex:1 1 150px;display:flex;align-items:center;gap:6px;border:1px solid var(--t-line);background:var(--t-card);color:var(--t-sub);border-radius:12px;padding:9px 11px;font-size:var(--t6);font-weight:800;font-family:inherit;cursor:pointer;min-height:44px;text-align:left}' +
      '.bapd-sb i,.bapd-st-h i{font-style:normal;display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;background:var(--t-bg);color:var(--t-sub);font-size:12px;font-weight:900;flex:none}' +
      '.bapd-sb.on{background:var(--t-point);border-color:var(--t-point);color:#fff}.bapd-sb.on i{background:#fff;color:var(--t-point)}.bapd-sb.done{color:var(--t-ink)}.bapd-sb.done i{background:#0F766E;color:#fff}' +
      '.bapd-st{display:none}.bapd-st.on{display:block}' +
      /* 판 X827 — 이 고객 읽기 한 장 */
      '.bapd-one{font-size:var(--t5);line-height:1.7;color:var(--t-ink);padding:12px 14px;border-radius:13px;background:#EEF6FF;margin:0 0 12px}' +
      '.bapd-rd{margin-bottom:12px}.bapd-rd-h{display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:var(--t4);font-weight:900;color:var(--t-ink);margin-bottom:8px}.bapd-rd-h span{margin-left:auto}' +
      '.bapd-rd-h i{font-style:normal;display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:50%;background:var(--t-point);color:#fff;font-size:12px;font-weight:900;flex:none}' +
      '.bapd-rp p{margin:0 0 6px;padding:9px 12px;border-radius:14px;font-size:var(--t6);line-height:1.65;max-width:90%}.bapd-rp b{display:block;font-size:12px;color:var(--t-sub);margin-bottom:2px}' +
      '.bapd-rp .me{background:#EEF4FF}.bapd-rp .you{background:#F2F4F6;margin-left:auto}.bapd-rp .tip{background:#FFF8E6;color:#7A5B00;font-size:13px;max-width:100%}' +
      '.bapd-rp-h{margin:14px 0 6px;font-weight:900;font-size:13.5px;color:var(--t-ink)}.bapd-rp-h:first-child{margin-top:0}' +
      '.bapd-need>div,.bapd-ask>div{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px;padding:8px 0;border-bottom:1px solid var(--t-line-2);font-size:var(--t6);line-height:1.6}' +
      '.bapd-need b,.bapd-ask b{min-width:7.5em;font-weight:900;color:var(--t-ink)}.bapd-need small{color:var(--t-sub)}.bapd-need span{flex-basis:100%;color:var(--t-ink)}.bapd-ask span{flex:1 1 260px}' +
      '.bapd-more{margin-top:12px}.bapd-more summary{cursor:pointer;font-weight:800;font-size:var(--t6);min-height:40px;display:flex;align-items:center;gap:6px}.bapd-more summary small{font-weight:600;color:var(--t-sub)}' +
      '.bapd-st-h{display:flex;align-items:center;gap:8px;font-size:var(--t4);font-weight:900;color:var(--t-ink);margin-bottom:8px}.bapd-st-h i{background:var(--t-point);color:#fff}' +
      '.bapd-why{font-size:var(--t6);color:var(--t-ink);line-height:1.7;padding:10px 12px;border-radius:11px;background:#EEF6FF;margin-bottom:12px}' +
      '.bapd-nav{display:flex;justify-content:space-between;gap:8px;margin-top:16px;padding-top:12px;border-top:1px solid var(--t-line-2)}' +
      '.bapd-life{font-size:var(--t6);color:var(--t-ink);line-height:1.7;margin:8px 0 0;padding:8px 12px;border-radius:10px;background:var(--t-bg)}' +
      '.bapd-gbox{margin-top:14px;padding:12px 14px;border:1px solid var(--t-line-2);border-radius:13px;background:var(--t-card)}' +
      '.bapd-gg{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:4px 16px}' +
      '.bapd-gh{font-size:var(--t6);font-weight:900;color:var(--t-ink);margin:12px 0 4px}.bapd-gh span{font-weight:600;color:var(--t-sub)}' +
      '.bapd-gl{font-size:var(--t6);color:var(--t-ink);line-height:1.65;counter-reset:g}.bapd-gl>div{padding:4px 0;border-bottom:1px dashed var(--t-line-2)}.bapd-gl small{color:var(--t-sub);font-size:12px;margin-left:4px}' +
      '.bapd-gl.ol>div:before{counter-increment:g;content:counter(g) ". ";font-weight:900;color:var(--t-point)}' +
      '.bapd-gl.talk>div{font-weight:700}.bapd-gl.talk>div:before{content:"💬 "}.bapd-gl.study>div:before{content:"☐ "}' +
      '.bapd-fill>div{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;padding:6px 0;border-bottom:1px solid var(--t-line-2);font-size:var(--t6);color:var(--t-warn-d,#C2410C);font-weight:700}' +
      '.bapd-fpf{position:fixed;left:0;top:0;width:1280px;height:720px;border:0;visibility:hidden;pointer-events:none;z-index:-1}' +
      'body.bapd-fp-on .bapd-fpf{inset:0;width:100%;height:100%;visibility:visible;pointer-events:auto;z-index:400;background:#fff}' +
      '.bapd-fpx{display:none}body.bapd-fp-on .bapd-fpx{display:block;position:fixed;top:12px;right:12px;z-index:401;border:0;border-radius:999px;padding:9px 16px;font-weight:900;background:#1c2434;color:#fff;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.25)}' +
      '.bapd-fpc .bapd-chip.fp-mine{border-color:var(--t-point);font-weight:900}' +
      '.bapd-fps{margin-top:12px;padding:10px 12px;border:1px solid var(--t-line-2);border-radius:11px;background:var(--t-bg)}' +
      '.bapd-fps-h{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:var(--t6);color:var(--t-ink)}.bapd-fps-h span{flex:1 1 220px;font-weight:700;color:var(--t-sub)}' +
      '.bapd-fpd{margin:4px 0;font-size:var(--t6);color:var(--t-ink)}.bapd-fpd summary{cursor:pointer;font-weight:700;color:var(--t-point)}.bapd-fpd>div{padding:6px 10px;border-left:3px solid var(--t-point);margin:4px 0 0}' +
      '.bapd-ex pre{margin:0;padding:10px 12px;border-top:1px solid var(--t-line-2);white-space:pre-wrap;word-break:keep-all;font-family:inherit;font-size:var(--t6);line-height:1.6;color:var(--t-ink);max-height:420px;overflow:auto}' +
      '</style>';
  }
  /* 💬 카카오톡용 요약 — 설명자료 없이도 따로 만든다 (판 X787) */
  /* 🖼 한 장 그림 — 전·후 만들기의 「📱 카톡 한 장 그림」(ba-rep.js) 을 <b>그대로</b> 이 자리에도 (판 X1097)
     사장님 말씀 (2026-12-21) 「3번에서 이미지로 만드는 부분 … 지금 너무 잘되어있는데, 이거 카카오톡으로도 바로 보낼수 있도록
     오른쪽에 카카오톡 요약에서도 같이 넣어서 만들어줘. 그리고 이미지 복사해서도 바로 보낼수 있도록」.
     ★ 그림은 한 벌입니다 — 안쪽 창(ba.html)의 brpBake 가 굽고, 여기는 받아서 보여 줄 뿐입니다(따로 그리면 두 그림이 어긋납니다 · 5번).
     ★ 보내기 · 복사 · 저장은 안쪽의 btkImg* 한 곳을 부르되, <b>누른 이 창(window)</b>을 넘깁니다 — 복사는 누른 창에서 해야 브라우저가 받아 줍니다.
     AI 도 서버도 안 씁니다 — 이 기기 안에서 굽습니다. 이름은 안쪽의 「이름 넣기」 를 따릅니다(기본 「고객님」 · 3번). */
  var KIM = { img: null, seq: 0 };
  function kimFw() { var w = frameWin(); try { return (w && typeof w.brpBake === 'function' && typeof w.btkImgCopy === 'function' && w.S && (w.S.before.length || w.S.after.length)) ? w : null; } catch (e) { return null; } }
  function kimHtml() {
    var ok = !!kimFw();
    return '<div class="card bapd-kim" id="bapdKim"><div class="card-body"><div class="bapd-line" style="font-size:var(--t5)">🖼 한 장 그림 — 보험이 이렇게 바뀌어요</div>' +
      '<div class="bapd-fine">전·후 만들기에 넣은 보험 그대로 — 점수 · 보험료 · 빠지는 것 · 만나서 볼 것. <b>📋 이미지 복사</b> 하고 카톡 대화창에 붙여 넣으면 바로 갑니다.</div>' +
      (ok ? '<div class="bapd-kim-bt"><button type="button" class="btn btn-primary bapd-kim-kk" onclick="bapdKim(\'share\')">📤 카톡으로 보내기</button>' +
        '<button type="button" class="btn btn-ghost" onclick="bapdKim(\'copy\')">📋 이미지 복사</button>' +
        '<button type="button" class="btn btn-ghost" onclick="bapdKim(\'save\')">💾 저장</button>' +
        '<button type="button" class="btn btn-ghost" onclick="bapdKim(\'make\')">↻ 다시</button></div>' +
        '<div class="bapd-kim-im" id="bapdKimIm"><p class="bapd-fine">그림을 만드는 중…</p></div>' :
        '<div class="bapd-fine">아직 그림을 만들 보험이 없습니다 — 🔀 전·후 만들기에 지금 보험이나 제안서를 넣으면 여기에 그림 한 장이 섭니다. 아무 숫자도 만들지 않습니다.</div>') +
      '</div></div>';
  }
  function kimMake() {
    var fw = kimFw(), im = document.getElementById('bapdKimIm'); if (!fw || !im) return;
    var my = ++KIM.seq; im.innerHTML = '<p class="bapd-fine">그림을 만드는 중…</p>';
    fw.brpBake().then(function (x) {
      if (my !== KIM.seq) return;
      var el = document.getElementById('bapdKimIm'); if (!el) return;
      if (KIM.img && KIM.img.url) URL.revokeObjectURL(KIM.img.url);
      x.url = URL.createObjectURL(x.blob); x.name = fw.brpFile(); KIM.img = x;
      el.innerHTML = '<img src="' + x.url + '" alt="보험이 이렇게 바뀌어요 — 카톡 그림 한 장">';
    }).catch(function (e) { var el = document.getElementById('bapdKimIm'); if (el && my === KIM.seq) el.innerHTML = '<p class="bapd-fine">그림을 만들지 못했습니다 — ' + esc((e && e.message) || e) + ' · 아래 글은 그대로 보내실 수 있습니다</p>'; });
  }
  window.bapdKim = function (act) {
    if (act === 'make') { kimMake(); return; }
    var fw = kimFw(), b = KIM.img && KIM.img.blob;
    if (!fw) return;
    if (!b) { if (typeof toast === 'function') toast('그림이 아직 안 만들어졌습니다', 3000); return; }
    if (act === 'copy') return fw.btkImgCopy(b, KIM.img.name, window);
    if (act === 'share') return fw.btkImgShare(b, KIM.img.name, '보장 한 장', window);
    fw.btkImgSave(b, KIM.img.name, window);
  };
  function kakaoPage() {
    setTimeout(kimMake, 0);   /* 그려진 뒤에 굽습니다 — 열 때마다 지금 넣은 보험으로 새로 */
    return dirBox() + kimHtml() + '<div class="card"><div class="card-body">' + slotsHtml() +
      '<div class="bapd-row"><label>고객 호칭<input id="bapdName" placeholder="김○○" value="' + esc(S.nameShow) + '"></label></div>' +
      '<div class="btn-row" style="margin-top:12px"><button type="button" class="btn btn-primary" id="bapdKkGo" onclick="bapdKakao()">💬 카카오톡용 요약 만들기</button></div>' +
      '<div class="bapd-fine">제안서마다 한 통씩 — 두뇌가 잡은 방향과 고객이 한 말을 같이 보냅니다. 📄 제안서 요약을 먼저 만들었으면 그 컨셉도 씁니다. 고객 이름은 AI 로 보내지 않습니다.</div>' +
      '</div></div><div id="bapdOut">' + kakaoOut() + '</div>';
  }
  function kakaoOut() { return (S.kakao || S.kakaoErr || S.kbusy) ? kakaoHtml() + chkHtml() : ''; }
  function page() { return css() + (S.view === 'brain' ? brainHtml() : (S.view === 'kakao' ? kakaoPage() : formHtml())); }

  /* ── 파일 ── */
  function add(slot, list) {
    var L = [].slice.call(list || []);
    var over = 0;
    L.forEach(function (f) {
      if (!(/\.pdf$|^image\//i.test(f.name) || /^image\//.test(f.type))) return;
      if (slot === 'pr' && S.files.pr.length >= BAPD_MAXPR) { over++; return; }
      S.files[slot].push(f);
    });
    if (over) toastx('제안서는 ' + BAPD_MAXPR + '개까지입니다 — ' + over + '개는 넣지 않았습니다');
    S.userBase = '';
    var box = document.getElementById('bapdList_' + slot); if (box) box.innerHTML = fileList(slot);
  }
  window.bapdAdd = function (slot, inp) { add(slot, inp.files); inp.value = ''; };
  window.bapdDrop = function (ev, slot) { ev.preventDefault(); add(slot, ev.dataTransfer && ev.dataTransfer.files); };
  window.bapdDel = function (slot, i) { S.files[slot].splice(i, 1); S.userBase = ''; var b = document.getElementById('bapdList_' + slot); if (b) b.innerHTML = fileList(slot); };
  window.bapdReset = function () { S.plan = null; S.flags = []; S.ok = {}; S.deck = ''; S.kakao = null; S.kakaoErr = ''; repaint(); };
  function repaint() { var p = document.getElementById('bapdPage'); if (p) p.innerHTML = page(); }

  /* ══ 📋 제안서 담보 발췌 — 원문 그대로 (판 X578 · 사장님 말씀 2026-11-26
     「제안서를 잘 못 읽을때가 있어, 딱 보장부분을 그대로 발췌해서 상품 틀리지 않도록 다시 점검해」) ══
     PDF 글 전체(안내문·환급 예시·다른 회사 견본 문장)를 통째로 보내면 AI 가 설명 문장 속 금액이나
     <b>다른 제안서 금액</b>을 집어 온다. 그래서
       ① 가입설계서의 <b>담보 표</b>(「가입금액 · 보험료」 머리줄 ~ 표 끝)와
          <b>지급금액 표</b>(「급부명 · 지급사유 · 지급금액」 — NH 처럼 가입금액과 받는 돈이 다른 회사)를
          원문 줄 그대로 떼어
       ② 제안서마다 따로 묶어 [첨부 자료] 맨 앞에 싣고
       ③ 카톡·표 장에 나온 금액을 <b>그 제안서 발췌</b>와 앱이 다시 대 본다(exCheck).
     ★ 고치거나 요약하지 않는다 — 줄은 PDF 에서 나온 그대로다(쪽 머리·꼬리말과 ※ 안내문만 건너뜀).
     ★ 실제 제안서 8부(삼성화재·메리츠 3·KB·NH·메트·화재)로 맞췄다 — 점검 check-bapd [9] 이 견본 다섯 꼴을 잰다. */
  var EX_HEAD = /가입금액/, EX_HEAD2 = /(보험료|보험기간|납입|만기|납기)/,
    EX_NOTHEAD = /(니다|경우|따라|가입금액인|감액|기준|지급|곱한|요약|상이)/,
    EX_PAY = /^(급부명|보장명|담보명)?\s*지급사유\s*지급금액$|^급부명\s*지급사유\s*지급금액/,
    EX_END = /^(가입담보리스트는|가입담보목록은|본 가입담보|상품제안서_|◆|※|\*|주\s?\d\)|설계번호|보험계약관계자|보험가입 조건|선택된 특약이 없습니다|주의사항|\d{12,})/,
    EX_SKIP = /(PAGE\s*:|발행일|담당자\s*:|준법|본 자료는|약서와 함께|상품제안서번호|고객콜센터|홈페이지|영업담당자|\[계약자용\]|^\d+\s*\/\s*\d+$)/;
  var EX_SUM_MAX = 6000, EX_PAY_MAX = 5000, EX_DET_MAX = 3000;
  /* 금액 → 원(달러는 센트). 「1천5백만원」「4만3천원」「10,100만원」「1억2천만원」「$6,000.00」 */
  function exVal(s) {
    var tot = 0, cur = 0, num = null, m, re = /(\d[\d,]*(?:\.\d+)?)|(억|만|천|백)/g;
    while ((m = re.exec(s))) {
      if (m[1]) { num = parseFloat(m[1].replace(/,/g, '')); continue; }
      var u = m[2], n = num; num = null;
      if (u === '천' || u === '백') cur += (n === null ? 1 : n) * (u === '천' ? 1000 : 100);
      else { tot += (cur + (n === null ? (cur ? 0 : 1) : n)) * (u === '만' ? 1e4 : 1e8); cur = 0; }
    }
    return Math.round(tot + cur + (num || 0));
  }
  /* 글 속 금액 — 단위(원·만·천·억·달러·$)가 붙은 것만. 「1,280 30년납」 같은 보험료·기간 숫자는 안 센다 */
  function exAmts(t) {
    var out = [], m, re = /\$\s?\d[\d,]*(?:\.\d+)?|(?:\d[\d,]*(?:\.\d+)?\s*(?:억|천|백|만)+\s*)+(?:원|달러)?|\d[\d,]*\s*(?:원|달러)/g;
    t = String(t || '');
    while ((m = re.exec(t))) {
      var raw = m[0].replace(/\s+$/, ''), usd = /^\$|달러/.test(raw), v;
      v = /^\$/.test(raw) ? (parseFloat(raw.replace(/[^\d.]/g, '')) || 0) : exVal(raw);
      if (v > 0) out.push({ raw: raw, key: (usd ? 'USD' : 'KRW') + Math.round(v * (usd ? 100 : 1)) });
    }
    return out;
  }
  function exHead(l) { return l.length <= 60 && !/^[·※(\[→\-–•]/.test(l) && EX_HEAD.test(l) && EX_HEAD2.test(l) && !EX_NOTHEAD.test(l); }
  /* 표 한 줄 = 담보 이름 줄(들) + 금액이 든 줄. 「1,280 30년납 90세만기」 처럼 보험료·기간만 있는 줄은 앞 줄에 붙인다 */
  function exRows(lines, pay) {
    var rows = [], pre = [];
    lines.forEach(function (l) {
      var a = exAmts(l);
      if (!a.length || /합계/.test(l)) {
        if (/합계/.test(l)) { pre = []; return; }
        if (rows.length && !pre.length && /(년납|년\s*\/|세만기|만기|종신|전기납|\d+년\/)/.test(l) && !/[가-힣]{4,}/.test(l.replace(/(년납|세만기|만기|종신|전기납|보험기간|납입)/g, ''))) rows[rows.length - 1].t += ' ' + l;
        else if (/[가-힣A-Za-z]/.test(l)) pre.push(l);
        return;
      }
      rows.push({ t: (pay || '') + pre.concat([l]).join(' ').replace(/\s+/g, ' '), a: a.map(function (x) { return x.key; }) });
      pre = [];
    });
    return rows;
  }
  function prExcerpt(text) {
    var L = String(text || '').split('\n').map(function (l) { return l.replace(/^\s+|\s+$/g, ''); });
    var blocks = [], i, cur = null, prevName = '';
    for (i = 0; i < L.length; i++) {
      var l = L[i];
      if (exHead(l)) { cur = { kind: /보장내용/.test(l) ? 'det' : 'sum', head: l, lines: [] }; blocks.push(cur); continue; }
      if (EX_PAY.test(l)) { cur = { kind: 'pay', head: prevName, lines: [], amt: 0 }; blocks.push(cur); continue; }
      if (l && !/^[※*·]/.test(l) && !EX_SKIP.test(l)) prevName = l;
      if (!cur) continue;
      if (!l || EX_SKIP.test(l)) continue;
      if (cur.kind === 'pay') {
        /* 지급금액 표는 쪽이 갈리며 머리·꼬리말이 끼고, ※ 안내는 금액 <b>뒤</b>에 온다 */
        if (/^※/.test(l)) { if (cur.amt) cur = null; continue; }
        if (exAmts(l).length) cur.amt++;
        if (cur.lines.length > 30) { cur = null; continue; }
        cur.lines.push(l); continue;
      }
      if (EX_END.test(l) || cur.lines.length > 160) { cur = null; continue; }
      cur.lines.push(l);
    }
    var seen = {}, out = { sum: '', pay: '', det: '' }, cap = { sum: EX_SUM_MAX, pay: EX_PAY_MAX, det: EX_DET_MAX }, rows = [];
    blocks.forEach(function (b) {
      var body = b.lines.join('\n'); if (!body || seen[b.head + body]) return; seen[b.head + body] = 1;
      var r = exRows(b.lines, b.kind === 'pay' && b.head ? '[' + b.head + '] ' : '');
      if (!r.length && b.kind !== 'sum') return;
      var piece = (b.kind === 'pay' ? '▸ ' + (b.head || '') + '\n' : b.head + '\n') + body + '\n\n';
      if (out[b.kind].length + piece.length > cap[b.kind]) return;
      out[b.kind] += piece; rows = rows.concat(r);
    });
    var title = '';
    for (i = 0; i < Math.min(L.length, 120) && !title; i++) {
      var m = L[i].match(/^상품명\s*[:：]?\s*(.+)$/);
      if (m) title = m[1];
      else if (/(무배당|\(무\))/.test(L[i]) && L[i].length < 70 && !/(보험료|가입금액|보험금|계약자|피보험자|보험기간|설계사|보험회사|보험업|등록증|대리점)/.test(L[i])) title = L[i];
    }
    return { title: title, sum: out.sum.replace(/\n+$/, ''), pay: out.pay.replace(/\n+$/, ''), det: out.det.replace(/\n+$/, ''), rows: rows };
  }

  /* 제안서마다 발췌를 [첨부 자료] 맨 앞 한 덩이로 — 이름은 파일 이름 그대로(카톡 file 과 맞춘다) */
  function exBlock(parts) {
    var n = 0, out = '';
    parts.forEach(function (p) {
      if (p.slot !== 'pr' || !p.ex) return;
      n++;
      var e = p.ex;
      out += '\n===== 제안서 ' + n + ': ' + p.name + ' =====' + (e.title ? '\n상품: ' + e.title : '') +
        (e.sum ? '\n[담보 표 — 원문]\n' + e.sum : '') + (e.pay ? '\n[받는 돈(지급금액) — 원문]\n' + e.pay : '') +
        (e.det ? '\n[담보별 조건 — 원문]\n' + e.det : '') + (!e.sum && !e.pay ? '\n(담보 표를 글로 못 찾았습니다 — 아래 전체 글·그림에서 이 제안서 부분만 본다)' : '');
    });
    return n ? '\n\n[제안서별 담보 발췌 — 원문 그대로. 담보 이름·금액은 여기서, 그 제안서 것만 쓴다. 제안서끼리 섞지 않는다]' + out : '';
  }
  /* 금액 → 그 금액이 든 원문 줄 — 제안서마다 */
  function exIndex(p) {
    var ix = {}, t = p.ex ? [p.ex.sum, p.ex.pay, p.ex.det].join('\n') : '';
    ((p.ex && p.ex.rows) || []).forEach(function (r) { r.a.forEach(function (k) { (ix[k] = ix[k] || []).push(r.t); }); });
    exAmts(t).forEach(function (a) { if (!ix[a.key]) ix[a.key] = []; });
    return ix;
  }
  function exFind(name) {
    var L = (S.parts || []).filter(function (p) { return p.slot === 'pr'; }), nm = norm(name);
    return L.filter(function (p) { return p.name === name; })[0] ||
      L.filter(function (p) { var a = norm(p.name.replace(/\.pdf$/i, '')); return nm && a && (a.indexOf(nm) >= 0 || nm.indexOf(a) >= 0); })[0] || null;
  }
  function exSim(a, b) {
    var g = function (t) { var h = String(t).replace(/[^가-힣]/g, ''), o = {}, i; for (i = 0; i < h.length - 1; i++) o[h.substr(i, 2)] = 1; return o; };
    var A = g(a), B = g(b), n = 0, k; for (k in A) if (B[k]) n++; return n;
  }
  /* 줄마다: 금액이 그 제안서 발췌에 있나 · 없으면 다른 제안서에 있나 */
  function exCheck(lines, p) {
    var me = p ? exIndex(p) : {}, others = (S.parts || []).filter(function (q) { return q.slot === 'pr' && q !== p && q.ex; });
    return lines.map(function (ln) {
      var a = exAmts(ln), hits = [], miss = [], other = '';
      a.forEach(function (x) {
        if (me[x.key]) { me[x.key].forEach(function (t) { if (hits.indexOf(t) < 0) hits.push(t); }); return; }
        miss.push(x.raw);
        others.forEach(function (q) { if (!other && exIndex(q)[x.key]) other = q.name; });
      });
      /* 같은 금액 담보가 여럿이면 <b>이름이 닮은 줄</b>을 앞에 — 두 글자 조각이 얼마나 겹치나 */
      hits.sort(function (x, y) { return exSim(ln, y) - exSim(ln, x); });
      return { line: ln, n: a.length, hits: hits.slice(0, 2), miss: miss, other: other, st: !a.length ? 'na' : (miss.length ? (other ? 'other' : 'none') : 'ok') };
    });
  }
  /* 카톡 글에서 담보 줄만 — ✔ 로 시작하는 줄(규칙이 그 꼴로 쓰게 한다) */
  function kkLines(msg) { return String(msg || '').split('\n').filter(function (l) { return /^\s*[✔✅☑]/.test(l) && exAmts(l).length; }).map(function (l) { return l.replace(/^\s+|\s+$/g, ''); }); }
  /* 표 장(담보 한눈에)의 줄 — 「받는 돈」 칸 */
  function tblLines(sl) {
    var d = sl.data || {}, hd = (d.head || []).join(' ');
    if (sl.kind !== 'table' || !/받는 돈|금액|보장/.test(hd)) return [];
    return (d.rows || []).map(function (r) { return plain((r || []).filter(function (x) { return String(x || '').replace(/\s+/g, ''); }).join(' — ')); }).filter(function (l) { return exAmts(l).length; });
  }
  function tblPart(sl) {
    var k = plain(sl.kick) + ' ' + plain(sl.h1) + ' ' + plain(sl.src), L = (S.parts || []).filter(function (p) { return p.slot === 'pr' && p.ex; });
    var by = exFind(plain(sl.kick)); if (by) return by;
    var best = null, bs = 0, lines = tblLines(sl);
    L.forEach(function (p) {
      var ix = exIndex(p), sc = 0;
      if (p.ex.title && k.indexOf(p.ex.title) >= 0) sc += 5;
      lines.forEach(function (l) { exAmts(l).forEach(function (x) { if (ix[x.key]) sc++; }); });
      if (sc > bs) { bs = sc; best = p; }
    });
    return best;
  }

  /* ── 읽기 → 컨셉 → 장 ── */
  function readParts() {
    var jobs = [];
    ['bj', 'pr'].forEach(function (slot) {
      S.files[slot].forEach(function (f) {
        if (/\.pdf$/i.test(f.name)) {
          jobs.push(extractPdfSmart(f).then(function (r) {
            return { slot: slot, name: f.name, images: r.images || [], text: r.mode === 'image' ? '' : (r.text || '').slice(0, typeof PDF_TEXT_MAX !== 'undefined' ? PDF_TEXT_MAX : 60000) };
          })['catch'](function () { return { slot: slot, name: f.name, images: [], text: '(읽기 실패)' }; }));
        } else if (typeof prImgToB64 === 'function') {
          jobs.push(prImgToB64(f).then(function (b) { return { slot: slot, name: f.name, images: [b], text: '' }; }));
        }
      });
    });
    return Promise.all(jobs);
  }
  function tagOf(slot) { return slot === 'bj' ? '보장분석·증권(지금)' : '제안서(새로)'; }

  /* 파일 읽기 → AI 주문(S.userBase) 한 벌 — 📄 요약과 💬 카톡이 같이 쓴다 (판 X787) */
  function prep(say) {
    var dir = [S.goal.join(' · '), String(S.dir || '').replace(/^\s+|\s+$/g, '')].filter(Boolean).join(' / ');
    var said = saidAll(); S.saidUsed = said.slice();
    var fact = ffText(), dc = dirCard();
    say('문서 읽는 중…');
    return readParts().then(function (parts) {
      /* 자르기(pdfTrimParts) <b>전에</b> 뜬다 — 담보 표는 앞쪽이지만 잘린 글에서 뜨면 표 끝이 날아간다 */
      S.parts = parts.map(function (p) { return { slot: p.slot, name: p.name, img: !(p.text && p.text.replace(/\s+/g, '').length > 10), ex: p.slot === 'pr' && p.text ? prExcerpt(p.text) : null }; });
      S.exText = exBlock(S.parts);
      var trim = { parts: parts, note: '' };
      try { trim = pdfTrimParts(parts); } catch (e) {}
      var text = '';
      parts.forEach(function (p) { if (p.text && p.text.replace(/\s+/g, '').length > 10) text += '\n\n===== [' + tagOf(p.slot) + '] ' + p.name + ' =====\n' + p.text; });
      var nImg = 0; parts.forEach(function (p) { nImg += (p.images || []).length; });
      if (!nImg) return { text: text, note: trim.note || '' };
      /* 그림 PDF 는 한 번만 읽어 글로 받아 적는다 — 장마다 다시 싣지 않는다 */
      return aiFitImagesFair(parts.map(function (p) { return { slot: p.slot, name: p.name, images: p.images }; }), 'proposal').then(function (fit) {
        var man = [], idx = 0;
        fit.picked.forEach(function (x) { if (!x.imgs.length) return; var a = idx + 1, b = idx + x.imgs.length; idx = b; man.push('· 이미지 ' + a + (a === b ? '' : '~' + b) + '번 = [' + tagOf(x.slot) + '] ' + x.name); });
        say('그림 페이지 읽는 중… (' + fit.imgs.length + '장)');
        return prReadImgs('[첨부 이미지 목차]\n' + man.join('\n'), fit.imgs, null).then(function (read) {
          return { text: text + '\n\n===== [그림 페이지에서 받아 적은 내용] =====\n' + read, note: [trim.note, fit.note].filter(Boolean).join(' ') };
        });
      });
    }).then(function (got) {
      S.src = got.text + (fact ? '\n' + fact : ''); S.readNote = got.note || ''; S.userBase = '';
      var want = { auto: '장 수는 규칙대로 알아서', short: '한눈에 7~8장', long: '자세히 12~18장' }[S.mode];
      var user = '[오늘] ' + (typeof osTodayStr === 'function' ? osTodayStr() : '') + '\n[장 수] ' + want +
        '\n[상담 방향] ' + (dir || '(없음 — 자료만 보고 해석하고 세운 가정을 적는다)') +
        (fact ? '\n[팩트파인딩 — 윤시현의 두뇌]\n' + fact : '') +
        (dc ? '\n[상담 방향 카드 — 윤시현의 두뇌 · 이 방향을 따른다]\n' + JSON.stringify({ type: dc.type, why: dc.why, line: dc.line, anchor: dc.anchor, chain: dc.chain, cautions: dc.cautions }) : '') +
        '\n[고객이 한 말 — 하나도 빼지 말고 각각 답한다. 그 장의 say 에서 고객 말을 그대로 되받아 공감부터 하고 답한다]' +
        (said.length ? said.map(function (x, i) { return '\n' + (i + 1) + ') ' + x; }).join('') : '\n(없음)') +
        '\n[제안서 파일] ' + (S.files.pr.map(function (f) { return f.name; }).join(' · ') || '(없음)') +
        '\n[고객 이름] 쓰지 않는다. 화면과 대본에는 {고객} 이라고만 쓴다.' +
        '\n\n[첨부 자료]' + (S.exText || '') + got.text;
      S.userBase = user;   /* 카톡만 다시 만들 때 PDF 를 다시 안 읽는다 */
      return user;
    });
  }
  window.bapdGen = function () {
    if (S.busy) return;
    if (typeof aiReady === 'function' && !aiReady()) { toastx('설정에서 AI 연결을 먼저 하세요'); return; }
    if (!S.files.pr.length && !S.files.bj.length) { toastx('제안서나 보장분석을 하나 이상 넣으세요'); return; }
    keepInputs(); S.mode = val('bapdMode') || 'auto';
    S.kakao = null; S.kakaoErr = '';
    var btn = document.getElementById('bapdGo');
    var say = function (t) { if (btn) btn.textContent = t; };
    S.busy = true; if (btn) btn.disabled = true;
    prep(say).then(function (user) {
      say('컨셉 잡는 중…');
      var sys1 = BAPD_BRAIN + '\n\n[이번에 할 일] 컨셉 카드만 만든다. JSON 하나만 출력한다:\n' +
        '{"type":"유형","line":"한 줄 컨셉(앵커 금액 포함)","anchor":"앵커","chain":["니즈 고리 3~5단계"],"loses":["빠지는 것·불리한 것"],"alt":"대안","plan":["장 제목 순서"],"assume":["세운 가정"],"added":["제가 덧붙인 안전장치"],"checks":["고객·세무·회사에 확인할 것"],"mismatch":["설계서끼리 다른 곳"],"heard":[{"said":"고객이 한 말 그대로","where":"답하는 장 번호(예: 3장)","how":"어떻게 답하나 한 줄"}]}\n' +
        '[heard] 는 [고객이 한 말] 하나마다 한 줄씩, 빠짐없이. 답할 장이 없으면 장을 하나 더 만든다.';
      return callAI(sys1, user, 2600, 'proposal').then(function (t1) {
        var c = (typeof prJson === 'function') ? prJson(t1) : JSON.parse(t1);
        if (!c || !c.line) throw new Error('컨셉 카드를 만들지 못했습니다');
        S.concept = c;
        say('설명자료 쓰는 중… (30~60초)');
        var sys2 = BAPD_BRAIN + '\n\n' + BAPD_KINDS + '\n\n[이번에 할 일] 아래 컨셉 카드대로 장을 쓴다. JSON 하나만 출력한다:\n' +
          '{"title":"자료 제목","slides":[{"kind":"cover","kick":"…","h1":"…","say":"…","tip":"…","src":"…","data":{…}}]}\n' +
          '[컨셉 카드]\n' + JSON.stringify(c);
        return callAI(sys2, user, 9000, 'proposal');
      });
    }).then(function (t2) {
      var plan = (typeof prJson === 'function') ? prJson(t2) : JSON.parse(t2);
      if (!plan || !plan.slides || !plan.slides.length) throw new Error('장을 정리하지 못했습니다 — 다시 눌러 주세요');
      S.plan = plan; S.ok = {};
      S.flags = audit(plan);
      S.deck = deckHtml(plan, false);
      S.busy = false; repaint();
      toastx('제안서 요약 ' + plan.slides.length + '장 · 확인할 것 ' + S.flags.length + '개' + (S.files.pr.length ? ' · 💬 카톡 요약도 만드는 중…' : ''));
      if (S.files.pr.length) window.bapdKakao();
      var o = document.getElementById('bapdOut'); if (o && o.scrollIntoView) o.scrollIntoView({ behavior: 'smooth', block: 'start' });
    })['catch'](function (e) {
      S.busy = false; if (btn) { btn.disabled = false; btn.textContent = '📄 AI 제안서 요약 만들기'; }
      var m = (e && e.message) || String(e || '');
      var o = document.getElementById('bapdOut');
      if (o) o.innerHTML = '<div class="err-box" style="margin-top:12px">⚠️ 만들지 못했습니다: ' + esc(m) +
        '<div style="margin-top:10px"><button type="button" class="btn btn-ghost" onclick="bapdGen()">🔄 다시 시도</button></div></div>';
      toastx('만들지 못했습니다 — 아래 안내를 보세요');
    });
  };

  /* ── 💬 제안서마다 카카오톡 설명 (사장님 말씀 2026-11-25 「제안서 별로 카카오톡으로 설명해서 보낼수 있도록」) ──
     장(덱)과 따로 한 번 더 부른다 — 한 번에 다 쓰게 하면 길이에 걸려 뒤가 잘린다.
     숫자·세금 점검(audit)을 메시지에도 똑같이 건다. 고객용이라 확인 칸을 다 눌러야 복사가 열린다. */
  var BAPD_KAKAO = [
    '[이번에 할 일] [제안서 파일] 마다 고객에게 카카오톡으로 보낼 설명 메시지를 하나씩 쓴다. JSON 하나만 출력한다:',
    '{"kakao":[{"file":"파일 이름 그대로","title":"한 줄 제목","msg":"본문"}]}',
    '■ {고객}님 으로 시작한다. 다정하고 짧은 줄로 600~950자. 이모지는 2~3개까지. 말투는 지금처럼 따뜻하게(사장님이 좋다고 하신 말투 — 바꾸지 않는다).',
    '■ 먼저 이 제안서로 무엇이 좋아지는지 한두 줄.',
    '■ 그다음 「📋 주요 담보」 를 자세히 — 한 줄에 담보 하나, 6~10줄. 꼴: ✔ 쉬운 담보 이름 — 받는 돈 (조건). 조건은 면책·감액(예: 1년 미만 50%)·갱신·한도·횟수 중 그 담보에 있는 것만 짧게. 가입설계서에 적힌 담보·금액만 쓰고, 금액이 안 보이면 그 줄은 쓰지 않는다. 담보 이름은 고객이 알아듣는 말로(예: 질병입원일당 → 아파서 입원하면 하루).',
    '■ 담보 줄은 [제안서별 담보 발췌 — 원문 그대로] 에서 그 file 의 것만 — 다른 제안서의 담보·금액을 가져오지 않는다. 지급금액 표가 있으면 받는 돈은 지급금액으로. 앱이 줄마다 원문과 대 본다.',
    '■ 불리한 점·조건도 한 가지 솔직하게.',
    '■ [고객이 한 말] 중 이 제안서와 닿는 말이 있으면 그대로 받아 한 줄로 답한다.',
    '■ 마지막 줄 앞은 질문 하나로 맺는다(예: "이 중에 제일 마음에 걸리는 게 뭐세요?").',
    '■ 맨 끝 줄은 그대로: ※ 자세한 보장·조건은 약관과 상품설명서를 따르며, 가입은 심사 결과에 따라 달라질 수 있어요.',
    '■ 세금 한도·세율 숫자, "무조건·최고·확정" 같은 말, 다른 회사 비방, 링크·전화번호는 쓰지 않는다. 고객 이름은 {고객} 그대로.'
  ].join('\n');
  window.bapdKakao = function () {
    if (S.kbusy) return;
    if (!S.files.pr.length) { toastx('제안서를 하나 이상 넣으세요 — 제안서마다 한 통씩 만듭니다'); return; }
    if (typeof aiReady === 'function' && !aiReady()) { toastx('설정에서 AI 연결을 먼저 하세요'); return; }
    keepInputs();
    S.kakao = null; S.kakaoErr = ''; S.kbusy = true; paintKakao();
    var btn = document.getElementById('bapdKkGo'), say = function (t) { if (btn) { btn.disabled = true; btn.textContent = t; } };
    var ready = S.userBase ? Promise.resolve(S.userBase) : prep(say);
    return ready.then(function () {
      say('카톡 요약 쓰는 중… (20~40초)');
      var sys3 = BAPD_BRAIN + '\n\n' + BAPD_KAKAO + '\n[컨셉 카드]\n' + JSON.stringify(S.concept || dirCard() || {});
      return callAI(sys3, S.userBase, 6500, 'proposal');
    }).then(function (t) {   /* 담보를 자세히 쓰면 길어진다 — 6개 × 950자 */
      var o = (typeof prJson === 'function') ? prJson(t) : JSON.parse(t);
      var L = (o && o.kakao) || [];
      if (!L.length) throw new Error('카톡 메시지를 정리하지 못했습니다');
      S.kakao = L; S.kbusy = false; S.flags = audit(S.plan || { slides: [] }); S.ok = {};
      var box = document.getElementById('bapdOut'); if (box) box.innerHTML = outFor();
      if (btn) { btn.disabled = false; btn.textContent = '💬 카카오톡용 요약 만들기'; }
      toastx('카톡 요약 ' + L.length + '개 · 확인할 것 ' + S.flags.length + '개');
    })['catch'](function (e) { S.kbusy = false; S.kakaoErr = (e && e.message) || String(e || ''); if (btn) { btn.disabled = false; btn.textContent = '💬 카카오톡용 요약 만들기'; } paintKakao(); });
  };
  function outFor() { return S.view === 'kakao' ? kakaoOut() : (S.plan ? outHtml() : ''); }
  function kakaoHtml() {
    var allOk = S.flags.every(function (f) { return S.ok[f.k]; });
    var h = '<div class="card" style="margin-top:12px" id="bapdKk"><div class="card-body"><div class="bapd-line" style="font-size:var(--t5)">💬 카카오톡용 요약 — 제안서마다' +
      (S.kakao ? ' ' + S.kakao.length + '개' : '') + '</div>';
    if (!S.kakao) {
      h += '<div class="bapd-fine">' + (S.kakaoErr ? '⚠️ 만들지 못했습니다: ' + esc(S.kakaoErr) : (S.kbusy ? '만드는 중… (20~40초)' : (S.files.pr.length ? '「💬 카카오톡용 요약 만들기」 를 누르면 제안서마다 만듭니다.' : '제안서를 넣으면 제안서마다 만듭니다.'))) + '</div>' +
        (S.kakaoErr ? '<div class="btn-row"><button type="button" class="btn btn-ghost" onclick="bapdKakao()">🔄 카톡 요약만 다시 만들기</button></div>' : '');
      return h + '</div></div>';
    }
    S.kakao.forEach(function (k, i) {
      var msg = fill(k.msg);
      h += '<div class="bapd-kk"><div class="bapd-kk-t">📄 ' + esc(k.file) + '<span>' + esc(fill(k.title)) + ' · ' + msg.length + '자</span></div>' +
        '<textarea id="bapdKkT' + i + '" aria-label="카톡 설명 ' + (i + 1) + '">' + esc(msg) + '</textarea>' + exMatchHtml(k, msg) +
        '<div class="btn-row"><button type="button" class="btn ' + (allOk ? 'btn-primary' : 'btn-ghost') + '" ' + (allOk ? '' : 'disabled ') + 'onclick="bapdKkCopy(' + i + ')">📋 복사' + (allOk ? '' : ' — 아래 확인을 다 누르면 열립니다') + '</button>' +
        (allOk && typeof navigator !== 'undefined' && navigator.share ? '<button type="button" class="btn btn-ghost" onclick="bapdKkShare(' + i + ')">📤 카톡으로 보내기</button>' : '') + '</div></div>';
    });
    return h + '<div class="bapd-fine">칸 안에서 고치셔도 됩니다 — 복사는 고친 글 그대로 나갑니다. 숫자·세금 점검은 아래 확인 칸에 함께 올라가 있습니다.</div>' +
      '<div class="btn-row"><button type="button" class="btn btn-ghost" onclick="bapdKakao()">🔄 카톡 요약만 다시 만들기</button></div></div></div>';
  }
  /* 🔎 카톡 담보 줄 ↔ 제안서 원문 줄 (판 X578) — 사람이 눈으로 한 번에 대 본다 */
  function exMatchHtml(k, msg) {
    var p = exFind(k.file), L = kkLines(msg);
    if (!L.length) return '';
    if (!p || !p.ex || (!p.ex.sum && !p.ex.pay)) return '<div class="bapd-fine">🔎 이 제안서는 담보 원문을 글로 못 떠서 앱이 대 보지 못했습니다 — 제안서와 직접 대 보세요.</div>';
    var R = exCheck(L, p), ok = R.filter(function (r) { return r.st === 'ok'; }).length;
    return '<details class="bapd-ex"' + (ok < R.length ? ' open' : '') + '><summary>🔎 담보 원문 대조 — ' + R.length + '줄 중 <b>' + ok + '줄 일치</b>' + (ok < R.length ? ' · <em>' + (R.length - ok) + '줄 확인</em>' : '') + '</summary>' +
      '<table><tr><th>카톡에 쓴 줄</th><th>제안서 원문(그대로)</th></tr>' + R.map(function (r) {
        return '<tr class="' + r.st + '"><td>' + esc(r.line) + '</td><td>' + (r.st === 'ok' ? r.hits.map(function (t) { return '<div>' + esc(t) + '</div>'; }).join('') :
          '<b>' + (r.st === 'other' ? '⚠ 다른 제안서(' + esc(r.other) + ')의 금액' : '⚠ 이 제안서 담보 표에 없는 금액') + '</b> — ' + esc(r.miss.join(', '))) + '</td></tr>';
      }).join('') + '</table></details>';
  }
  function paintKakao() { var b = document.getElementById('bapdKk'); if (b) { b.outerHTML = kakaoHtml(); return; } if (S.view === 'kakao') { var o = document.getElementById('bapdOut'); if (o) o.innerHTML = kakaoOut(); } }
  function kkText(i) { var t = document.getElementById('bapdKkT' + i); return t ? t.value : fill((S.kakao[i] || {}).msg); }
  window.bapdKkCopy = function (i) {
    if (!S.flags.every(function (f) { return S.ok[f.k]; })) { toastx('확인 칸을 먼저 모두 눌러 주세요'); return; }
    var t = kkText(i);
    if (typeof copyText === 'function') { copyText(t); return; }
    try { navigator.clipboard.writeText(t).then(function () { toastx('복사했습니다 — 카톡에 붙여 넣으세요'); }); } catch (e) { toastx('복사하지 못했습니다'); }
  };
  window.bapdKkShare = function (i) {
    if (!S.flags.every(function (f) { return S.ok[f.k]; })) { toastx('확인 칸을 먼저 모두 눌러 주세요'); return; }
    try { navigator.share({ text: kkText(i) }); } catch (e) { window.bapdKkCopy(i); }
  };

  /* ── 앱이 다시 대 보는 것 — numbers.py 자리 ──
     ① 화면 숫자가 넣은 자료에 그대로 있나(쉼표 빼고 견줌) — 없으면 「계산했거나 지어낸 숫자」
     ② 세금 장에 한도·세율 숫자가 섰나(규칙 2번)
     ③ AI 가 스스로 적은 확인할 것 · 설계서끼리 다른 곳                       */
  function plain(s) { return String(s || '').replace(/<[^>]+>/g, ' '); }
  function slideText(sl) { return plain(sl.h1) + ' ' + plain(JSON.stringify(sl.data || {})); }
  /* 앱이 직접 셈한 값 — 막대 줄 합계와 그 차이는 「자료에 없음」 으로 올리지 않는다(앱이 맞춘 값이라) */
  function sums(plan) {
    var ok = {};
    plan.slides.forEach(function (sl) {
      if (sl.kind !== 'money' || !sl.data || !sl.data.rows) return;
      var t = sl.data.rows.map(function (r) { var s = 0; (r.segs || []).forEach(function (g) { s += (+g.v || 0); }); return Math.round(s); });
      t.forEach(function (a, i) { ok[a] = 1; t.forEach(function (b, j) { if (i !== j) ok[Math.abs(a - b)] = 1; }); });
    });
    return ok;
  }
  function numTax(t, where, F, seen, src, key) {
    (t.match(/\d[\d,]*(?:\.\d+)?/g) || []).forEach(function (n) {
      var d = n.replace(/,/g, '');
      if (d.replace(/\./g, '').length < 4 || seen[d]) return;
      seen[d] = 1;
      if (src.indexOf(d) < 0) F.push({ k: 'n' + d, t: where + ' 「' + n + '」 — 넣은 자료에서 그대로 찾지 못했습니다. 계산한 값이면 맞는지, 아니면 지운다' });
    });
    if (/비과세|과세|세율|건강보험료|건보료|종합과세/.test(t)) {
      var tax = t.match(/\d[\d,]*\s*(?:만\s*원|만원|억|%|세|개월|년)/g);
      if (tax) F.push({ k: 'tax' + key, t: where + ' 세금 이야기에 숫자(' + tax.slice(0, 3).join(', ') + ')가 있습니다 — 한도·나이·개월은 적지 않습니다(요건만 · 세무 확인)' });
    }
  }
  /* 📋 담보 원문 대조 (판 X578) — 카톡 ✔ 줄 · 「담보 한눈에」 표 줄의 금액이 <b>그 제안서</b> 발췌에 있나 */
  function exAudit(plan, F) {
    if (!(S.parts || []).some(function (p) { return p.slot === 'pr'; })) return;
    (S.parts || []).forEach(function (p, j) {
      if (p.slot === 'pr' && (!p.ex || (!p.ex.sum && !p.ex.pay))) F.push({ k: 'exn' + j, t: '「' + p.name + '」 — ' + (p.img ? '그림(스캔) PDF 라' : '담보 표 모양을 못 알아봐') + ' 담보 원문 대조를 못 했습니다. 카톡·표의 담보와 금액을 제안서와 직접 대 보세요' });
    });
    (S.kakao || []).forEach(function (k, i) {
      var p = exFind(k.file);
      if (!p) { F.push({ k: 'exf' + i, t: '카톡 ' + (i + 1) + ' — 「' + (k.file || '') + '」 은 넣은 제안서 이름과 다릅니다. 어느 제안서 설명인지 확인' }); return; }
      if (!p.ex || (!p.ex.sum && !p.ex.pay)) return;
      exCheck(kkLines(fill(k.msg)), p).forEach(function (r, j) {
        if (r.st === 'other') F.push({ k: 'exk' + i + '_' + j, t: '카톡 ' + (i + 1) + ' 「' + r.line + '」 — ' + r.miss.join(', ') + ' 은 이 제안서가 아니라 「' + r.other + '」 의 금액입니다. 상품이 섞였는지 확인' });
        else if (r.st === 'none') F.push({ k: 'exk' + i + '_' + j, t: '카톡 ' + (i + 1) + ' 「' + r.line + '」 — ' + r.miss.join(', ') + ' 이 「' + p.name + '」 담보 표에 없습니다. 고치거나 지운다' });
      });
    });
    (plan.slides || []).forEach(function (sl, i) {
      var lines = tblLines(sl); if (!lines.length) return;
      var p = tblPart(sl); if (!p) return;
      exCheck(lines, p).forEach(function (r, j) {
        if (r.st === 'other' || r.st === 'none') F.push({ k: 'ext' + i + '_' + j, t: (i + 1) + '장 표 「' + r.line + '」 — ' + r.miss.join(', ') + (r.st === 'other' ? ' 은 「' + r.other + '」 의 금액입니다(이 장은 「' + p.name + '」)' : ' 이 「' + p.name + '」 담보 표에 없습니다') + '. 확인' });
      });
    });
  }
  function norm(x) { return String(x || '').replace(/[\s?!.·,~]/g, ''); }
  function audit(plan) {
    var F = [], seen = sums(plan), src = String(S.src || '').replace(/,/g, '');
    /* 👂 고객이 한 말 — 고른 말마다 답한 장이 있나 */
    var heard = (S.concept && S.concept.heard) || [];
    if (plan.slides.length) (S.saidUsed || []).forEach(function (x, j) {
      var h = heard.filter(function (r) { var a = norm(r.said), b = norm(x); return a && b && (a.indexOf(b) >= 0 || b.indexOf(a) >= 0); })[0];
      var no = h && parseInt(String(h.where || '').replace(/[^\d]/g, ''), 10);
      if (!h || !no) F.push({ k: 'hd' + j, t: '고객이 한 말 「' + x + '」 — 답한 장이 없습니다. 대본에 넣거나 다시 만든다' });
      else if (no > plan.slides.length) F.push({ k: 'hd' + j, t: '고객이 한 말 「' + x + '」 — ' + no + '장에 답했다는데 자료는 ' + plan.slides.length + '장입니다' });
    });
    (S.kakao || []).forEach(function (k, i) { numTax(plain(fill(k.msg)), '카톡 ' + (i + 1) + '(' + (k.file || '') + ')', F, seen, src, 'k' + i); });
    exAudit(plan, F);
    plan.slides.forEach(function (sl, i) {
      var t = slideText(sl);
      numTax(t, (i + 1) + '장', F, seen, src, i);   /* 장·카톡이 같은 한 곳으로 잰다 (5번) */
      if (sl.kind === 'money' && sl.data && sl.data.rows) {
        sl.data.rows.forEach(function (r) { (r.segs || []).forEach(function (g) { if (typeof g.v !== 'number' || !isFinite(g.v)) F.push({ k: 'mv' + i, t: (i + 1) + '장 막대 금액 「' + esc(g.t) + '」 이 숫자가 아닙니다 — 확인' }); }); });
        /* 큰 글씨 차액(punch)이 막대 줄 합계의 차이와 같은가 — 11-23 「302,042 ↔ 303,042」 같은 1,000원 어긋남을 여기서 잡는다 */
        var pn = sl.data.punch && String(sl.data.punch.num || '').replace(/[^\d]/g, '');
        if (pn && pn.length >= 3 && !sums({ slides: [sl] })[+pn]) F.push({ k: 'pn' + i, t: (i + 1) + '장 큰 글씨 「' + esc(sl.data.punch.num) + '」 이 막대 합계의 차이와 다릅니다 — 앱이 더하면 ' + (function () { var t = sl.data.rows.map(function (r) { var s = 0; (r.segs || []).forEach(function (g) { s += (+g.v || 0); }); return s; }); return t.length > 1 ? won(Math.abs(t[t.length - 1] - t[0])) : '?'; })() + ' 입니다' });
      }
    });
    var c = S.concept || {};
    (c.mismatch || []).forEach(function (x, j) { F.push({ k: 'mm' + j, t: '설계서끼리 다른 곳 — ' + x }); });
    (c.checks || []).forEach(function (x, j) { F.push({ k: 'ck' + j, t: '확인할 것 — ' + x }); });
    if (plan.slides.length) F.push({ k: 'last', t: '장끼리 숫자가 같은지 봤습니다(표지 금액 = 돈 그림 = 마지막 질문 · 「0원」 칸 = 앞 장 보장분석)' });
    else F.push({ k: 'lastk', t: '카톡 글의 담보 · 금액을 제안서와 한 번 더 눈으로 대 봤습니다' });
    return F;
  }

  /* ── 결과 화면 ── */
  /* 📋 제안서에서 그대로 떠 온 담보 — AI 가 무엇을 보고 썼는지 사람이 본다 (판 X578) */
  function exListHtml() {
    var L = (S.parts || []).filter(function (p) { return p.slot === 'pr'; });
    if (!L.length) return '';
    return '<div class="card" style="margin-top:12px"><div class="card-body"><div class="bapd-line" style="font-size:var(--t5)">📋 제안서에서 그대로 떠 온 담보 — 제안서 ' + L.length + '개</div>' +
      L.map(function (p) {
        var e = p.ex || {}, n = (e.rows || []).length, t = [e.sum ? '[담보 표]\n' + e.sum : '', e.pay ? '[받는 돈(지급금액)]\n' + e.pay : '', e.det ? '[담보별 조건]\n' + e.det : ''].filter(Boolean).join('\n\n');
        return '<details class="bapd-ex"><summary>📄 ' + esc(p.name) + (e.title ? ' · ' + esc(e.title) : '') + ' — ' + (t ? '담보 ' + n + '줄' : '<em>' + (p.img ? '그림 PDF — 글로 못 뜸' : '표를 못 찾음') + '</em>') + '</summary>' +
          (t ? '<pre>' + esc(t) + '</pre>' : '<div class="bapd-fine">AI 는 그림·전체 글에서 읽었습니다. 카톡·표의 담보와 금액을 제안서와 직접 대 보세요.</div>') + '</details>';
      }).join('') + '<div class="bapd-fine">AI 에게는 이 원문을 맨 앞에 붙여 「그 제안서 것만 쓰라」 고 보냈습니다. 카톡·표 장의 금액은 앱이 이 원문과 다시 대 봅니다.</div></div></div>';
  }
  function li(a) { return (a || []).map(function (x) { return esc(x); }).join(' · ') || '—'; }
  function outHtml() {
    var c = S.concept || {}, p = S.plan;
    var allOk = S.flags.every(function (f) { return S.ok[f.k]; });
    var h = '<div class="card bapd-concept" style="margin-top:12px"><div class="card-body">' +
      '<div class="bapd-line">' + rich(fill(c.line)) + '</div><div class="bapd-cl">' +
      '<b>유형</b><span>' + esc(c.type) + '</span><b>앵커</b><span>' + esc(fill(c.anchor)) + '</span>' +
      '<b>니즈 고리</b><span>' + li(c.chain) + '</span><b>불리한 것</b><span>' + li(c.loses) + (c.alt ? ' → <b>대안</b> ' + esc(c.alt) : '') + '</span>' +
      '<b>장 구성</b><span>' + li(c.plan) + '</span><b>세운 가정</b><span>' + li(c.assume) + '</span>' +
      '<b>덧붙인 것</b><span>' + li(c.added) + '</span></div>' +
      (S.readNote ? '<div class="bapd-fine">' + esc(S.readNote) + '</div>' : '') + '</div></div>' + exListHtml();
    h += '<div class="card" style="margin-top:12px"><div class="card-body">' +
      '<iframe class="bapd-frame" id="bapdFrame" title="설명자료 미리보기"></iframe>' +
      '<div class="btn-row" style="margin-top:10px">' +
      '<button type="button" class="btn btn-primary" onclick="bapdOpen()">⛶ 새 창에서 발표 (S 대본 · F 전체화면)</button>' +
      '<button type="button" class="btn btn-ghost" onclick="bapdPrint(false)">🖨 설계사용 PDF (대본 포함)</button>' +
      '<button type="button" class="btn ' + (allOk ? 'btn-primary' : 'btn-ghost') + '" id="bapdCli" ' + (allOk ? '' : 'disabled ') + 'onclick="bapdPrint(true)">🖨 고객용 PDF' + (allOk ? '' : ' — 아래 확인을 다 누르면 열립니다') + '</button>' +
      '</div></div></div>';
    var used = S.saidUsed || [], heard = c.heard || [];
    if (used.length) {
      h += '<div class="card" style="margin-top:12px"><div class="card-body"><div class="bapd-line" style="font-size:var(--t5)">👂 고객이 한 말 → 답한 자리</div>' +
        '<table class="bapd-heard"><tr><th style="width:34%">고객이 한 말</th><th style="width:12%">어디서</th><th>어떻게 답했나</th></tr>' +
        used.map(function (x) {
          var r = heard.filter(function (q) { var a = norm(q.said), b = norm(x); return a && b && (a.indexOf(b) >= 0 || b.indexOf(a) >= 0); })[0];
          return '<tr><td>「' + esc(x) + '」</td>' + (r ? '<td>' + esc(r.where) + '</td><td>' + esc(fill(r.how)) + '</td>' : '<td class="no">없음</td><td class="no">답한 장이 없습니다 — 확인 칸에 올렸습니다</td>') + '</tr>';
        }).join('') + '</table></div></div>';
    }
    if (S.files.pr.length) h += '<div class="bapd-dirbox">💬 <b>카카오톡용 요약</b> ' + (S.kakao ? S.kakao.length + '통 준비됨' : (S.kbusy ? '만드는 중…' : '아직')) +
      ' <button type="button" class="btn btn-ghost bapd-mini" onclick="bapdSw(\'bapd:kakao\')">💬 카톡 요약 보기 →</button></div>';
    h += chkHtml();
    setTimeout(paintFrame, 30);
    return h;
  }
  /* 고객 앞에 내기 전 확인 칸 — 📄 · 💬 가 같은 한 벌을 쓴다 (5번) */
  function chkHtml() {
    if (!S.flags.length) return '';
    return '<div class="card" style="margin-top:12px"><div class="card-body bapd-chk"><div class="bapd-line" style="font-size:var(--t5)">고객 앞에 내기 전에 — 확인 ' + S.flags.length + '개</div>' +
      S.flags.map(function (f) {
        return '<label><input type="checkbox" ' + (S.ok[f.k] ? 'checked ' : '') + 'onchange="bapdTick(\'' + f.k + '\',this.checked)"><span>' + esc(f.t) + '</span></label>';
      }).join('') + '<div class="bapd-fine">AI 가 장끼리 숫자를 어긋나게 쓴 적이 있습니다(시험 2026-11-24). 그래서 사람이 한 번 보고 눌러야 고객용이 열립니다.</div></div></div>';
  }
  function paintFrame() { var f = document.getElementById('bapdFrame'); if (f && S.deck) f.srcdoc = S.deck; }
  window.bapdTick = function (k, on) { S.ok[k] = !!on; var o = document.getElementById('bapdOut'); if (o) { o.innerHTML = outFor(); } };
  window.bapdOpen = function () {
    var w = window.open('', '_blank'); if (!w) { toastx('팝업이 막혔습니다 — 허용 후 다시'); return; }
    w.document.open(); w.document.write(S.deck); w.document.close();
  };
  window.bapdPrint = function (client) {
    if (client && !S.flags.every(function (f) { return S.ok[f.k]; })) { toastx('확인 칸을 먼저 모두 눌러 주세요'); return; }
    var html = deckHtml(S.plan, !!client);
    var w = window.open('', '_blank'); if (!w) { toastx('팝업이 막혔습니다 — 허용 후 다시'); return; }
    w.document.open(); w.document.write(html); w.document.close();
    setTimeout(function () { try { w.focus(); w.print(); } catch (e) {} }, 900);
  };

  /* ── 덱 ── */
  function fill(s) { var n = S.nameShow || '고객'; return String(s == null ? '' : s).replace(/\{고객\}/g, n); }
  function R(s) { return rich(fill(s)); }
  function won(n) { return Math.round(n).toLocaleString('ko-KR'); }
  var SEG_C = { old: '#9ca3af', blue: '#1d4ed8', teal: '#0e7490', gold: '#b8892b', green: '#047857', navy: '#14306e', red: '#c2410c' };
  function top(sl) { return '<div class="top"><div class="kick">' + R(sl.kick) + '</div><div class="brand">에이플러스에셋</div></div><h1>' + R(sl.h1) + '</h1>'; }
  function body(sl) {
    var d = sl.data || {}, k = sl.kind, h = '';
    if (k === 'money') {
      var rows = d.rows || [], tot = rows.map(function (r) { var s = 0; (r.segs || []).forEach(function (g) { s += (+g.v || 0); }); return s; });
      var mx = Math.max.apply(null, tot.concat([1]));
      h += '<div class="grow" style="margin-top:22px">';
      rows.forEach(function (r, i) {
        h += '<div class="mrow"><div class="lb">' + R(r.label) + '<small>' + R(r.sub) + ' · ' + won(tot[i]) + '원</small></div><div class="bars">';
        (r.segs || []).forEach(function (g) {
          var w = Math.max(6, (+g.v || 0) / mx * 100);
          h += '<div style="width:' + w.toFixed(1) + '%;background:' + (SEG_C[g.c] || SEG_C.blue) + '">' + R(g.t) + '<b>' + won(+g.v || 0) + '</b></div>';
        });
        h += '</div></div>';
      });
      if (d.punch) h += '<div class="punch"><div class="num">' + R(d.punch.num) + '<small>' + R(d.punch.unit) + '</small></div><p>' + R(d.punch.text) + '</p></div>';
      return h + '</div>';
    }
    if (k === 'zero3') {
      h += '<div class="grow k3" style="margin-top:24px">';
      (d.cards || []).slice(0, 3).forEach(function (c) {
        h += '<div class="kc"' + (c.hl ? ' style="border:2px solid #e9c46a;background:#fffbf0"' : '') + '><div class="ic">' + esc(c.ic) + '</div><h3>' + R(c.title) + '</h3>' +
          '<div class="fromto">' + (c.from ? '<s>' + R(c.from) + '</s><span class="ar">→</span>' : '') + '<b' + (c.from ? '' : ' class="g"') + '>' + R(c.to) + '</b></div>' +
          '<div class="what">' + R(c.what) + '</div>' + (c.sub ? '<div class="sub">' + R(c.sub) + '</div>' : '') + '</div>';
      });
      return h + '</div>';
    }
    if (k === 'col3') {
      var box = function (b, cls) { b = b || {}; return '<div class="cbox ' + cls + '"><h3>' + R(b.t) + '</h3><ul>' + (b.items || []).map(function (x) { return '<li>' + R(x.t) + (x.s ? '<small>' + R(x.s) + '</small>' : '') + '</li>'; }).join('') + '</ul>' + (cls === 'cb-out' && d.alt ? '<div class="note warn" style="font-size:15.5px;margin-top:12px;padding:10px 12px">' + R(d.alt) + '</div>' : '') + '</div>'; };
      return '<div class="grow col3" style="margin-top:20px">' + box(d.same, 'cb-same') + box(d.plus, 'cb-new') + box(d.minus, 'cb-out') + '</div>';
    }
    if (k === 'ex3') {
      h += '<div class="grow ex3" style="margin-top:22px">';
      (d.cards || []).slice(0, 3).forEach(function (c) {
        h += '<div class="exc"><div class="hd"><div class="ic">' + esc(c.ic) + '</div><h3>' + R(c.title) + '</h3></div><div class="bd">' +
          (c.rows || []).map(function (r) { return '<div>' + R(r[0]) + '<b>' + R(r[1]) + '</b></div>'; }).join('') + '</div>' +
          '<div class="tot"><span>' + R(c.total_label || '받는 돈') + '</span><b>' + R(c.total) + '</b></div>' + (c.foot ? '<div class="ft">' + R(c.foot) + '</div>' : '') + '</div>';
      });
      return h + '</div>';
    }
    if (k === 'chk6') {
      return '<div class="grow chk6" style="margin-top:22px">' + (d.items || []).slice(0, 6).map(function (x) { return '<div><span class="i">' + esc(x.ic) + '</span><span><b>' + R(x.title) + '</b><p>' + R(x.text) + '</p></span></div>'; }).join('') + '</div>';
    }
    if (k === 'table') {
      var hi = d.hi || [];
      var many = (d.rows || []).length;   /* 담보 한눈에 8~12줄 — 많으면 글씨·칸을 줄여 장 안에 (판 X571) */
      h += '<div class="grow" style="margin-top:' + (many > 8 ? 10 : 16) + 'px"><table class="t3' + (many > 10 ? ' t3xs' : many > 7 ? ' t3s' : '') + '"><tr>' + (d.head || []).map(function (x) { return '<th>' + R(x) + '</th>'; }).join('') + '</tr>';
      (d.rows || []).forEach(function (r, i) { h += '<tr' + (hi.indexOf(i) >= 0 ? ' class="money"' : '') + '>' + r.map(function (x) { return '<td>' + R(x) + '</td>'; }).join('') + '</tr>'; });
      return h + '</table>' + (d.note ? '<div class="note" style="margin-top:14px">' + R(d.note) + '</div>' : '') + '</div>';
    }
    if (k === 'years') {
      var B = d.bars || [];
      h += '<div class="grow" style="margin-top:18px"><div class="yb" style="--n:' + Math.max(1, B.length) + ';height:340px">';
      B.forEach(function (b) { var p = Math.max(4, Math.min(100, +b.pct || 0)); h += '<div class="c ' + esc(b.tone || '') + '"><div class="v">' + R(b.v) + '</div><div class="bar" style="height:' + (p * 0.8).toFixed(0) + '%"></div><div class="l">' + R(b.l) + '<small>' + R(b.sub) + '</small></div></div>'; });
      return h + '</div>' + (d.note ? '<div class="note warn" style="margin-top:14px">' + R(d.note) + '</div>' : '') + '</div>';
    }
    if (k === 'timeline') {
      var P = (d.pts || []).slice(0, 7);
      h += '<div class="grow"><div class="tl" style="--n:' + Math.max(1, P.length) + '">';
      P.forEach(function (p) { h += '<div class="p ' + esc(p.tone || '') + '"><div class="dot"></div><div class="age">' + R(p.age) + '<small>' + R(p.unit || '') + '</small></div><h3>' + R(p.title) + '</h3><p>' + R(p.text) + '</p></div>'; });
      return h + '</div>' + (d.note ? '<div class="note" style="margin-top:26px">' + R(d.note) + '</div>' : '') + '</div>';
    }
    if (k === 'cards') {
      var C = (d.cards || []).slice(0, 3);
      h += '<div class="grow cards ' + (C.length === 2 ? 'c2' : 'c3') + '" style="margin-top:22px">';
      C.forEach(function (c) { h += '<div class="card" style="display:flex;flex-direction:column"><div class="ic">' + esc(c.ic) + '</div><h3>' + R(c.title) + '</h3><p>' + R(c.text) + '</p>' + (c.big ? '<div style="margin-top:auto;padding-top:12px;font-size:30px;font-weight:900;color:var(--blue)">' + R(c.big) + '</div>' : '') + '</div>'; });
      return h + '</div>' + (d.note ? '<div class="note">' + R(d.note) + '</div>' : '');
    }
    if (k === 'steps') {
      var T = (d.steps || []).slice(0, 4);
      h += '<div class="grow"><div class="flow" style="grid-template-columns:repeat(' + Math.max(1, T.length) + ',1fr)">';
      T.forEach(function (s, i) { h += '<div class="st"><div class="no">' + (i + 1) + '</div><h3>' + R(s.title) + '</h3><p>' + R(s.text) + '</p></div>'; });
      h += '</div><div class="qbox"><h3>' + esc(fill('{고객}')) + '님께 여쭤볼 것</h3><ol>' + (d.qs || []).slice(0, 3).map(function (q) { return '<li>' + R(q) + '</li>'; }).join('') + '</ol></div></div>';
      return h;
    }
    return '<div class="grow"><div class="note">' + R(JSON.stringify(d)) + '</div></div>';
  }
  function slideHtml(sl, i, n) {
    var a = ' data-say="' + esc(fill(sl.say)) + '" data-tip="' + esc(fill(sl.tip)) + '"';
    if (sl.kind === 'cover') {
      var d = sl.data || {};
      return '<section class="sl cover"' + a + '><div class="brand">에이플러스에셋</div><div class="kick">' + R(sl.kick || d.kick) + '</div>' +
        '<h1>' + R(sl.h1 || d.h1) + '</h1><div class="lead">' + R(d.lead) + '</div>' +
        '<div class="ico3">' + (d.chips || []).slice(0, 4).map(function (c) { return '<span>' + R(c) + '</span>'; }).join('') + '</div>' +
        '<div class="who">담당<b>' + esc(S.who || '') + '</b></div></section>';
    }
    return '<section class="sl"' + a + '>' + top(sl) + body(sl) + '<div class="src">' + R(sl.src) + '</div><div class="pn">' + (i + 1) + '</div></section>';
  }
  function deckHtml(plan, client) {
    var n = plan.slides.length, title = fill(plan.title || '{고객}님 상담 설명자료');
    var sl = plan.slides.map(function (s, i) { return slideHtml(s, i, n); }).join('\n');
    return '<!doctype html><html lang="ko" data-theme="light"><head><meta charset="utf-8"><meta name="color-scheme" content="light"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc(title) + '</title>' +
      '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">' +
      '<style>' + DECK_CSS + '.t3s{font-size:18.5px}.t3s th{font-size:17px;padding:9px 10px}.t3s td{padding:9px 10px}.t3s td small{font-size:15px}.t3xs{font-size:17.5px}.t3xs th{font-size:16px;padding:8px 10px}.t3xs td{padding:7px 10px;line-height:1.3}.t3xs td small{display:inline;font-size:14px;margin-left:4px}.brand{font-weight:800;font-size:15px;color:#1d3a8a}.cover .brand{position:absolute;top:40px;right:56px;background:#fff;padding:8px 14px;border-radius:10px}' + (client ? '#cheat,#drawer{display:none!important}' : '') + '</style></head><body><div id="stage">' + sl + '</div>' +
      (client ? '' : '<aside id="drawer"><h4>대본 · <span id="dno"></span></h4><div id="dsay"></div><div class="tip" id="dtip"></div></aside>') +
      '<div id="nav"><button onclick="go(cur-1)">◀</button>' + (client ? '' : '<button onclick="toggleD()">대본 (S)</button>') + '<button onclick="fs()">전체화면 (F)</button><button onclick="go(cur+1)">▶</button></div>' +
      (client ? '' : '<div id="cheat"></div>') +
      '<script>' + DECK_JS.replace('%%TITLE%%', esc(title).replace(/'/g, '\\\'')) + '<\/script></body></html>';
  }
  var DECK_JS = [
    "var S=[].slice.call(document.querySelectorAll('.sl')),cur=0;",
    "function $i(i){return document.getElementById(i)}",
    "function fit(){var k=Math.min(innerWidth/1280,(innerHeight-8)/720)*.97;S.forEach(function(s){s.style.zoom=k})}",
    "function go(i){cur=Math.max(0,Math.min(S.length-1,i));S.forEach(function(s,j){s.classList.toggle('on',j===cur)});if($i('dno')){$i('dno').textContent=(cur+1)+' / '+S.length;$i('dsay').textContent=S[cur].dataset.say||'';$i('dtip').textContent=S[cur].dataset.tip?'💡 '+S[cur].dataset.tip:''}}",
    "function toggleD(){var d=$i('drawer');if(d)d.classList.toggle('on')}",
    "function fs(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}",
    "addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key===' '||e.key==='PageDown')go(cur+1);else if(e.key==='ArrowLeft'||e.key==='PageUp')go(cur-1);else if(e.key==='s'||e.key==='S')toggleD();else if(e.key==='f'||e.key==='F')fs()});",
    "addEventListener('resize',fit);",
    "$i('stage').addEventListener('click',function(e){if(e.target.closest('button'))return;go(e.clientX>innerWidth/2?cur+1:cur-1)});",
    "var ch=$i('cheat');if(ch){var H=document.createElement('h2');H.textContent='%%TITLE%% · 상담 대본';ch.appendChild(H);S.forEach(function(s,i){var h=s.querySelector('h1'),d=document.createElement('div'),b=document.createElement('b'),p=document.createElement('div');d.className='it';b.textContent=(i+1)+'장 · '+(h?h.textContent:'');p.textContent=s.dataset.say||'';d.appendChild(b);d.appendChild(p);if(s.dataset.tip){var t=document.createElement('i');t.textContent='💡 '+s.dataset.tip;d.appendChild(t);}ch.appendChild(d);});}",
    "addEventListener('beforeprint',function(){S.forEach(function(s){s.style.zoom=''})});addEventListener('afterprint',fit);",
    "fit();go(0);"
  ].join('\n');
  /* ⚠ 자간 눈금은 <b>app/ba.html 의 :root</b> 가 원본입니다 (판 X712). 여기는 <b>다른 문서</b>라(제 :root 를 가진 새 창) 그 값을 물려받지 못해 <b>같은 값을 비춰</b> 둡니다 — 안 적으면 var(--ls1) 이 안 풀려 자간이 통째로 사라집니다. 두 벌이 어긋나면 <b>check-bmtalk 이 빨간불</b>을 켭니다 (5번·8번). */
  var DECK_CSS = ":root{--ls1:-.04em;--ls2:-.03em;--ls3:-.02em;--ls4:-.02em;--ls5:-.01em;--ls6:-.01em;--lsw:.08em;--navy:#14306e;--blue:#1d4ed8;--sky:#e8efff;--gold:#b8892b;--goldbg:#fbf4e4;--ink:#111827;--sub:#4b5563;--mute:#6b7280;--line:#e5e7eb;--bg:#eef1f7;--red:#c2410c;--redbg:#fff1e8;--green:#047857;--greenbg:#e7f7ef}*{box-sizing:border-box;margin:0;padding:0}html,body{background:var(--bg);color:var(--ink);font-family:\"Pretendard Variable\",Pretendard,\"Malgun Gothic\",sans-serif;letter-spacing:var(--ls4);word-break:keep-all}#stage{position:fixed;inset:0;display:flex;align-items:center;justify-content:center}.sl{width:1280px;height:720px;background:#fff;position:relative;padding:50px 64px 44px;display:none;flex-direction:column;overflow:hidden;box-shadow:0 18px 50px rgba(15,23,42,.14);border-radius:6px}.sl.on{display:flex}.top{display:flex;align-items:center;justify-content:space-between;margin-bottom:18px}.kick{font-size:17px;font-weight:800;color:var(--gold);letter-spacing:var(--lsw)}.brand{display:inline-flex;align-items:center;gap:8px;font-weight:800;font-size:15px;color:#1d3a8a;white-space:nowrap}h1{font-size:40px;line-height:1.25;font-weight:800;color:var(--navy);letter-spacing:var(--ls1)}h1 em{font-style:normal;color:var(--blue)}.lead{font-size:20px;color:var(--sub);margin-top:8px;line-height:1.5}.pn{position:absolute;right:28px;bottom:16px;font-size:13px;color:var(--mute)}.src{position:absolute;left:64px;bottom:16px;font-size:12.5px;color:var(--mute)}.grow{flex:1;min-height:0}b.k{color:var(--blue)}.red{color:var(--red)}.grn{color:var(--green)}.cover{background:linear-gradient(135deg,#0f2557 0%,#14306e 55%,#1e3f8f 100%);color:#fff;justify-content:center}.cover .brand{position:absolute;top:40px;right:56px;color:#fff;background:#fff;padding:8px 14px;border-radius:10px;color:#1d3a8a}.cover .kick{color:#e9c46a;font-size:20px}.cover h1{color:#fff;font-size:64px;margin-top:14px}.cover h1 em{color:#ffd36b}.cover .lead{color:#dbe4ff;font-size:24px;margin-top:20px}.cover .who{position:absolute;left:64px;bottom:44px;font-size:18px;color:#c9d6ff}.cover .who b{color:#fff;font-size:22px;margin-left:6px}.ico3{display:flex;gap:14px;margin-top:40px}.ico3 span{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);padding:10px 20px;border-radius:999px;font-size:20px;font-weight:700}.cards{display:grid;gap:18px}.c3{grid-template-columns:repeat(3,1fr)}.c2{grid-template-columns:1fr 1fr}.card{background:#f8faff;border:1px solid #dfe6f5;border-radius:16px;padding:22px 24px}.card .ic{font-size:40px;line-height:1}.card h3{font-size:25px;margin:12px 0 8px;color:var(--navy)}.card p{font-size:18.5px;line-height:1.55;color:#374151}.note{margin-top:16px;background:var(--goldbg);border-left:5px solid var(--gold);padding:14px 18px;border-radius:8px;font-size:19px;line-height:1.5}.warn{background:var(--redbg);border-left-color:var(--red)}table{width:100%;border-collapse:collapse;font-size:17.5px}th{background:var(--navy);color:#fff;font-weight:700;padding:9px 12px;text-align:left}td{padding:8px 12px;border-bottom:1px solid var(--line);vertical-align:middle;line-height:1.35}td.n{font-weight:700;color:#1f2937;white-space:nowrap}tr.hi td{background:#fff8e6}td.bef{color:var(--sub)}td.aft{font-weight:700;color:var(--ink)}.up{display:inline-block;font-size:13px;font-weight:800;color:#fff;background:var(--green);padding:2px 8px;border-radius:999px;margin-left:6px;vertical-align:2px}.dn{background:var(--red)}.same{background:#9ca3af}.pill{display:inline-block;padding:4px 12px;border-radius:999px;font-size:15px;font-weight:800}.p-ok{background:var(--greenbg);color:var(--green)}.p-half{background:#fff4d6;color:#a16207}.p-no{background:var(--redbg);color:var(--red)}.big0{font-size:72px;font-weight:900;color:var(--red);line-height:1}.bign{font-size:44px;font-weight:900;color:var(--navy);line-height:1.1}.kv{display:flex;flex-direction:column;gap:9px}.kv div{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px dashed #d6dbe6;padding:4px 0;font-size:18.5px}.kv div b{font-size:20px;color:var(--navy)}.ba{display:grid;grid-template-columns:330px 1fr;gap:22px}.bef-box{background:#f3f4f6;border-radius:16px;padding:22px;display:flex;flex-direction:column}.aft-box{background:#f5f8ff;border:2px solid #c9d7fb;border-radius:16px;padding:20px 24px}.tag{font-size:15px;font-weight:800;letter-spacing:var(--lsw);margin-bottom:10px}.bef-box .tag{color:var(--mute)}.aft-box .tag{color:var(--blue)}.list{display:grid;gap:8px}.li{display:grid;grid-template-columns:1fr auto;gap:10px;align-items:baseline;font-size:18px;border-bottom:1px solid #e3e9f7;padding:5px 0}.li b{font-size:20px;color:var(--navy);white-space:nowrap}.li small{display:block;font-size:14.5px;color:var(--mute);margin-top:2px}.grp{font-size:15px;font-weight:800;color:var(--gold);margin:6px 0 0}.mx td{padding:6px 12px;font-size:17px}.mx .g td{background:#f1f4fb;font-weight:800;color:var(--navy);font-size:15px;padding:4px 12px}.dot{display:inline-block;width:22px;height:22px;border-radius:50%;border:2.5px solid #9ca3af;vertical-align:middle}.d1{background:linear-gradient(90deg,#f59e0b 50%,#fff 50%);border-color:#f59e0b}.d2{background:var(--green);border-color:var(--green)}.d0{background:#fff}.mx td.c{text-align:center;width:90px}.mx td.arr{text-align:center;color:#9ca3af;width:30px}.wf{display:grid;grid-template-columns:repeat(6,1fr);gap:14px;align-items:end;height:330px;margin-top:10px}.wf .col{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%}.wf .bar{width:100%;border-radius:10px 10px 4px 4px}.wf .v{font-size:19px;font-weight:800;margin-bottom:6px;white-space:nowrap}.wf .l{font-size:16px;color:var(--sub);text-align:center;margin-top:8px;line-height:1.3;min-height:42px}.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:8px}.st{background:#f8faff;border:1px solid #dfe6f5;border-radius:16px;padding:20px}.st .no{width:38px;height:38px;border-radius:50%;background:var(--navy);color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center;font-size:19px}.st h3{font-size:21px;margin:12px 0 6px;color:var(--navy)}.st p{font-size:17px;line-height:1.5;color:#374151}.chk{display:grid;grid-template-columns:1fr 1fr;gap:12px 22px}.chk div{font-size:18px;line-height:1.5;padding:12px 16px;background:#fafafa;border:1px solid var(--line);border-radius:12px}.chk div b{display:block;color:var(--navy);font-size:19px;margin-bottom:2px}#drawer{position:fixed;right:0;top:0;bottom:0;width:420px;background:#0f172a;color:#e2e8f0;padding:24px;transform:translateX(100%);transition:.25s;overflow:auto;z-index:9;font-size:17px;line-height:1.7}#drawer.on{transform:none}#drawer h4{color:#fbbf24;margin-bottom:10px;font-size:15px}#drawer .tip{margin-top:14px;padding-top:12px;border-top:1px solid #334155;color:#94a3b8;font-size:15px}#nav{position:fixed;left:50%;bottom:10px;opacity:.3;transition:opacity .2s;transform:translateX(-50%);display:flex;gap:8px;z-index:8}#nav:hover{opacity:1}#nav button{border:0;background:rgba(15,23,42,.75);color:#fff;font-size:14px;padding:7px 13px;border-radius:999px;cursor:pointer;font-family:inherit}#cheat{display:none}@media print{@page{size:A4 landscape;margin:0}@page port{size:A4 portrait;margin:14mm 14mm}html,body{background:#fff}#stage{position:static;display:block}.sl{display:flex!important;zoom:.876!important;margin:90px auto 0;box-shadow:none;border-radius:0;break-after:page;page-break-after:always;-webkit-print-color-adjust:exact;print-color-adjust:exact}#nav,#drawer{display:none!important}#cheat{display:block;page:port;font-size:12.5pt;line-height:1.65}#cheat h2{font-size:17pt;color:#14306e;margin-bottom:8pt}#cheat .it{break-inside:avoid;border-bottom:1px solid #ddd;padding:7pt 0}#cheat .it b{color:#14306e}#cheat .it i{display:block;font-style:normal;color:#666;font-size:11pt;margin-top:2pt}}.cover h1{font-size:60px}.mrow{display:grid;grid-template-columns:120px 1fr;align-items:center;gap:18px;margin-top:14px}.mrow .lb{font-size:24px;font-weight:800;color:var(--navy)}.mrow .lb small{display:block;font-size:15px;color:var(--mute);font-weight:600}.bars{display:flex;height:104px;gap:4px}.bars div{border-radius:10px;display:flex;flex-direction:column;justify-content:center;padding:0 14px;color:#fff;font-weight:800;font-size:17px;line-height:1.2;white-space:nowrap;overflow:hidden}.bars div b{font-size:28px}.b-old{background:#9ca3af}.b-car{background:#1d4ed8}.b-home{background:#0e7490}.b-care{background:#b8892b}.brace{display:grid;grid-template-columns:120px 1fr;gap:18px;margin-top:6px}.brace .in{display:flex;gap:4px}.brace .in div{font-size:16px;font-weight:700;text-align:center;border-top:3px solid;padding-top:6px;line-height:1.35}.punch{margin-top:40px;display:flex;align-items:center;gap:26px;background:var(--navy);color:#fff;border-radius:18px;padding:22px 30px}.punch .num{font-size:54px;font-weight:900;color:#ffd36b;line-height:1;white-space:nowrap}.punch .num small{font-size:24px;color:#fff;font-weight:700;margin-left:4px}.punch p{font-size:21px;line-height:1.5;color:#dbe4ff}.punch p b{color:#fff}.k3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:6px}.kc{border-radius:20px;padding:26px 26px 22px;background:#f8faff;border:1px solid #dfe6f5;display:flex;flex-direction:column}.kc .ic{font-size:44px;line-height:1}.kc h3{font-size:26px;color:var(--navy);margin:10px 0 14px}.fromto{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap}.fromto s{font-size:30px;color:#9ca3af;font-weight:800;text-decoration-thickness:3px}.fromto .ar{font-size:28px;color:#9ca3af}.fromto b{font-size:58px;font-weight:900;color:var(--blue);line-height:1.05;letter-spacing:var(--ls1)}.fromto b.g{color:var(--green)}.kc .what{font-size:19px;color:var(--sub);margin-top:10px;line-height:1.45}.kc .sub{margin-top:auto;padding-top:14px;border-top:1px dashed #cdd6ea;font-size:18.5px;line-height:1.55;color:#374151}.kc .sub b{color:var(--navy)}.col3{display:grid;grid-template-columns:1fr 1.25fr 1fr;gap:18px}.cbox{border-radius:18px;padding:20px 22px}.cbox h3{font-size:24px;margin-bottom:16px;display:flex;align-items:center;gap:8px}.cbox ul{list-style:none;display:grid;gap:13px}.cbox li{font-size:19.5px;line-height:1.4;padding-left:20px;position:relative}.cbox li:before{content:'';position:absolute;left:2px;top:9px;width:9px;height:9px;border-radius:50%}.cbox li b{white-space:nowrap}.cb-same{background:#f3f4f6}.cb-same h3{color:#374151}.cb-same li:before{background:#9ca3af}.cb-new{background:#eef4ff;border:2px solid #c9d7fb}.cb-new h3{color:var(--blue)}.cb-new li:before{background:var(--blue)}.cb-out{background:var(--redbg)}.cb-out h3{color:var(--red)}.cb-out li:before{background:var(--red)}.cbox li small{display:block;font-size:15.5px;color:var(--mute)}.ex3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.exc{border:1px solid #dfe6f5;border-radius:20px;overflow:hidden;display:flex;flex-direction:column}.exc .hd{background:#f1f5ff;padding:18px 22px}.exc .hd .ic{font-size:34px}.exc .hd h3{font-size:23px;color:var(--navy);margin-top:6px;line-height:1.35}.exc .bd{padding:20px 22px;display:grid;gap:14px;font-size:19.5px}.exc .bd div{display:flex;justify-content:space-between;gap:10px;border-bottom:1px solid #eef1f6;padding-bottom:6px}.exc .bd div b{color:var(--navy);white-space:nowrap}.exc .tot{margin-top:auto;background:var(--navy);color:#fff;padding:14px 22px;display:flex;justify-content:space-between;align-items:baseline}.exc .tot span{font-size:16px;color:#c9d6ff}.exc .tot b{font-size:40px;color:#ffd36b;font-weight:900}.exc .ft{padding:10px 22px 14px;font-size:14.5px;color:var(--mute);line-height:1.45}.chk6{display:grid;grid-template-columns:1fr 1fr;gap:14px 20px}.chk6 div{display:grid;grid-template-columns:56px 1fr;gap:14px;align-items:center;background:#fafafa;border:1px solid var(--line);border-radius:16px;padding:16px 22px}.chk6 .i{font-size:42px;line-height:1.1}.chk6 b{display:block;font-size:23px;color:var(--navy);margin-bottom:6px}.chk6 p{font-size:18.5px;line-height:1.5;color:#374151}.flow{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:8px}.flow .st{position:relative}.flow .st:not(:last-child):after{content:'→';position:absolute;right:-17px;top:50%;transform:translateY(-50%);font-size:26px;color:#9ca3af}.qbox{margin-top:34px;background:var(--goldbg);border-radius:18px;padding:22px 28px}.qbox h3{font-size:19px;color:var(--gold);margin-bottom:10px}.qbox ol{padding-left:26px;display:grid;gap:10px;font-size:23px;line-height:1.45}.cover .pn{color:#8ea2d8}.lgd{display:flex;gap:22px;margin:10px 0 0 138px;font-size:17px;color:var(--sub);font-weight:700}.lgd i{display:inline-block;width:16px;height:16px;border-radius:4px;vertical-align:-2px;margin-right:6px}.b-etc{background:#cbd5e1;color:#334155!important}.b-grn{background:var(--green)}.b-navy{background:var(--navy)}.t3{font-size:20px}.t3 th{text-align:center;font-size:20px;padding:11px 10px}.t3 th:first-child{text-align:left;width:190px}.t3 th small{display:block;font-size:15px;font-weight:600;color:#c9d6ff}.t3 td{padding:12px;text-align:center;line-height:1.35}.t3 td:first-child{text-align:left;font-weight:800;color:var(--navy)}.t3 td b{color:var(--blue)}.t3 td small{display:block;font-size:16px;color:var(--mute)}.t3 td.no,.t3 td.no small{color:#9ca3af}.t3 td.bad,.t3 td.bad small{color:var(--red)}.t3 tr.money td{background:#f5f8ff;font-weight:800}.yb{display:grid;grid-template-columns:repeat(var(--n,10),1fr);gap:12px;align-items:end;height:360px}.yb .c{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%}.yb .v{font-size:20px;font-weight:800;margin-bottom:6px;white-space:nowrap}.yb .bar{width:100%;border-radius:8px 8px 3px 3px;background:#9ca3af}.yb .l{font-size:17px;color:var(--sub);margin-top:8px;text-align:center;line-height:1.25;font-weight:700}.yb .l small{display:block;font-size:14.5px;font-weight:500;color:var(--mute)}.yb .lo .bar{background:#f2a27c}.yb .lo .v{color:var(--red)}.yb .ok .bar{background:var(--green)}.yb .ok .v{color:var(--green)}.yb .tp .bar{background:var(--navy)}.yb .tp .v{color:var(--navy)}.eq{display:grid;grid-template-columns:1fr 60px .8fr 60px 1.25fr;align-items:center;margin-top:10px}.eq .op{font-size:48px;font-weight:900;color:#9ca3af;text-align:center}.eq .bx{background:#f8faff;border:1px solid #dfe6f5;border-radius:22px;padding:48px 24px;text-align:center}.eq .bx.hl{background:var(--navy);border-color:var(--navy);color:#fff}.eq .bx .t{font-size:22px;color:var(--sub);font-weight:700}.eq .bx.hl .t{color:#c9d6ff}.eq .bx .n{font-size:66px;font-weight:900;color:var(--navy);line-height:1.15;margin:8px 0 6px;letter-spacing:var(--ls1)}.eq .bx.hl .n{color:#ffd36b}.eq .bx .s{font-size:20px;color:var(--sub)}.eq .bx.hl .s{color:#dbe4ff}.tl{position:relative;display:grid;grid-template-columns:repeat(var(--n,5),1fr);margin-top:40px}.tl:before{content:'';position:absolute;left:4%;right:4%;top:32px;height:6px;border-radius:3px;background:#cbd5e1}.tl .p{position:relative;text-align:center;padding:0 4px}.tl .dot{width:38px;height:38px;border-radius:50%;background:#fff;border:7px solid var(--navy);margin:16px auto 14px}.tl .p.g .dot{border-color:var(--green)}.tl .p.y .dot{border-color:var(--gold)}.tl .p.r .dot{border-color:var(--red)}.tl .age{font-size:40px;font-weight:900;color:var(--navy);line-height:1}.tl .age small{font-size:17px;font-weight:700}.tl h3{font-size:23px;margin-top:10px;color:var(--ink)}.tl p{font-size:18px;color:var(--sub);line-height:1.4;margin-top:4px}";

  /* ── 등록 — 화면 한 줄 · 머리띠 한 줄 ── */
  function mount() {
    if (typeof CUSTOM === 'undefined') return false;
    CUSTOM.unshift({ tab: TAB, render: function () { return '<div id="bapdPage">' + page() + '</div>'; } });
    if (typeof TAB_ELSEWHERE !== 'undefined') {
      TAB_ELSEWHERE.bapd = { html: function () { return css() + swHtml('bapd'); } };
    }
    if (typeof TAB_META !== 'undefined') {
      var MT = { brain: ['🧠 윤시현의 두뇌', '팩트파인딩을 넣으면 상담 방향(유형 · 출발 금액 · 상담 순서 · 처음 물을 말)을 잡아 드립니다.'],
                 sum: ['📄 AI 제안서 요약', '보장분석 · 제안서를 넣으면 두뇌가 잡은 방향대로 16:9 설명자료(대본 포함)를 만듭니다.'],
                 kakao: ['💬 카카오톡용 요약', '제안서마다 고객에게 보낼 카톡 한 통 — 담보 · 받는 돈 · 조건을 원문과 대 봅니다.'] };
      TAB_META.bapd = { tag: '보장분석 전&후 만들기',
        get title() { return (MT[S.view] || MT.brain)[0]; }, get desc() { return (MT[S.view] || MT.brain)[1]; } };
    }
    /* 🧹 걷은 칸 → 새 자리 (판 X787) — go() 맨 앞이 이 한 표만 봅니다. 메뉴 · 홈 · 고객 · 지도 · 성장 단추가 옛 이름을 불러도 여기로 */
    window.TAB_MOVED = { ai_prop: 'bapd:sum', katalk: 'bapd:kakao', bojang: 'bapd:brain',
      onecmp: 'frmake', treatpay: 'frmake', wallets: 'frmake',
      /* 판 X854 — 자료 조회 네 칸은 🔎 찾아보기의 그 탭으로(「칸:탭」 · index.html TAB_SUB 가 탭을 고릅니다) */
      ref_jeonsan: 'ref_find:co', ref_kcd: 'ref_find:kcd', ref_surgery: 'ref_find:surg', ref_hira: 'ref_find:pub',
      /* 판 X939 — 🌱 성장 과정 화면을 걷고 대표 칸은 🎓 정착 4주 교과서 하나 (홈 · 가이드 · 옛 주소가 edu 를 불러도) */
      edu: 'sinip' };
    /* 옮겨 간 화면 id 만 알려 줍니다(여는 일은 안 함) — 자비스가 걷은 이름 대신 새 화면을 보여 줄 때 씁니다 · 🧠📄💬 는 frmake 안 */
    window.tabMovedTo = function (id) { var mv = window.TAB_MOVED[id]; return mv ? (/^bapd/.test(mv) ? 'frmake' : String(mv).split(':')[0]) : id; };
    return true;
  }
  /* 점검(check-bapd)이 안을 들여다보는 문 — 화면은 이걸 쓰지 않는다 */
  window.bapdT = { dirRules: dirRules, ffRead: ffRead, ffText: ffText, dirOut: dirOutHtml, brainHtml: brainHtml, kakaoPage: kakaoPage, page: page, view: viewOf, fromCard: fromCard,
    audit: audit, deck: deckHtml, S: S, brain: BAPD_BRAIN, sw: swHtml, kakao: kakaoHtml, kim: kimHtml, out: outHtml, said: BAPD_SAID, maxpr: BAPD_MAXPR, kk: BAPD_KAKAO, ex: prExcerpt, amts: exAmts, exCheck: exCheck, exAudit: exAudit, exBlock: exBlock, exMatch: exMatchHtml };
  if (!mount()) document.addEventListener('DOMContentLoaded', mount);
})();
