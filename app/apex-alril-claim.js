/*
 * APEX — 🩺 고지체크 (메인 메뉴 한 곳) · 💰 보험금 찾아줌
 * ════════════════════════════════════════════════════════════════════════
 * 사장님 말씀(2026-11-26) 「CRM 메뉴 나누길 원해」 — 고지체크 진료분석(jinryo.html)을
 * 맨 위 메뉴 「📋 알릴의무 · 💰 보험금 찾아줌 · 🧾 청구 한 건」 으로 나눈 것(고지체크 v18)을
 * CRM 메뉴에서도 따로 연다.
 *
 *   🩺 고지체크      = 원래 「알릴의무 필터」(med_disclosure) 화면 맨 위 → jinryo.html#goji
 *                     2026-11-26 「단숨에 고지체크가 메인메뉴가 되고 여기 안에서 예외질환에 맞는 상품까지」 —
 *                     메뉴 「하루 시작」 홈 아래. 안에서 알릴의무 → 가입 가능한 회사·이번 달 상품 → 보험금 찾아줌 → 청구 한 건
 *   💰 보험금 찾아줌 = 원래 「숨은보험금찾기」(ref_hidden) 화면 맨 위 → jinryo.html#claim (메뉴에선 숨김 · 고지체크 안에 있음)
 *
 * 화면 id 는 그대로 둔다(찾기 낱말 · 영업 한 바퀴 · 지도 · 점검이 모두 id 로 가리킨다).
 * 아래 AI 「알릴의무 필터」 와 「내보험찾아줌」 링크는 그대로 남는다(지우지 않는다).
 *
 * 진료분석은 고객 PDF 를 그 기기 안에서만 읽는다 — 서버로 보내지 않는다. 로그인도 필요 없다.
 * index.html 에는 <script> 한 줄만. 화면 등록은 전역 CUSTOM 배열에 밀어 넣는 것이 전부다.
 * 점검 : scripts/check-alrilclaim.js
 */
(function () {
  'use strict';

  var JINRYO = 'https://apex-hb-goji.netlify.app/jinryo.html';

  var PANES = {
    med_disclosure: {
      hash: 'goji', icon: '🩺', title: '고지체크 — 알릴의무부터 가입 가능한 상품까지',
      desc: '고객 「내 진료정보 열람」 PDF(기본·세부·처방)를 넣으면 <b>알릴의무 → 예외질환에 맞는 가입 가능한 회사 → 이번 달 상품 이름</b>까지 한 번에 나옵니다. 위 메뉴에서 <b>💰 보험금 찾아줌 · 🧾 청구 한 건</b>도 이 안에서 엽니다.'
    },
    ref_hidden: {
      hash: 'claim', icon: '💰', title: '보험금 찾아줌 — 못 받은 보험금 찾기',
      desc: '심평원 PDF 와 보험 자료(KB 보장분석 · 내보험다보여)를 넣으면 <b>받을 수 있는 돈 · 청구 시효 · 실손 세대 비교 · 고객에게 보낼 글</b>까지 나옵니다.'
    }
  };

  /* ✂ 판 X930 — 이 화면에는 「고지체크」 카드가 <b>둘</b> 섰다(PDF 로 여는 것 · 고객 본인인증으로 여는 것). 같은 앱이라
     한 장으로 합쳤다 — 본인인증 단추는 apex-goji-open.js 의 gojiOpen 을 그대로 부른다(여는 법은 거기 한 곳 · 5번).
     [⚠️ 예외질환 인수확인](ref_underwrite) 화면의 카드는 그대로다. */
  var GOJI_AUTH = '<button type="button" class="btn btn-ghost" id="gjo_btn" onclick="gojiOpen()">🔐 고객 본인인증으로 열기</button>';
  /* 🔎 판 X1027 — 사장님 2026-12-18 「(애스크나우 묻기는 고지체크에) 있으면 안 되니까 상품찾아줌으로 하고, 다른 곳에 매칭해도 된다」 →
     고지체크 화면에서는 바로가기를 빼고, 이 화면(설계사 전용) 위 단추로 엽니다. 여는 법은 gojiOpen 한 곳(CRM 로그인을 그대로 이어 줌 · 팀 공용 답). */
  /* 판 X1051 — 사장님 「상품찾아줌 단추 잘 만들고」: 눈에 띄게(주 단추) · 무엇을 하는지 한 줄(title) · 애스크나우 탭과는 고지체크 창끼리 이어짐(ask.html) */
  var ASK_BTN = '<button type="button" class="btn btn-primary" title="애스크나우 답 + 이번 달 소식지 상품을 한 화면에 — 받아 둔 답은 팀 공용" onclick="gojiOpen(\'ask.html\')">🔎 상품찾아줌</button>';
  /* ▶ 판 X1027 — 사장님 2026-12-18 「알릴의무/보험금 찾아줌 하면, 바로 들어가지도록 해 어디 안 거치고」.
     전에는 설명 카드 → 「새 창으로 크게 열기 / 이 화면 안에서 열기」 를 한 번 더 눌러야 했습니다(X930 빈 상자 막기).
     이제 메뉴를 누르면 진료분석이 <b>바로</b> 이 화면에 섭니다. 위에는 단추 한 줄만(새 창 · 본인인증 · 상품찾아줌).
     (틀 안의 진료분석은 고객 PDF 를 그 기기 안에서만 읽습니다 — check-tap44 는 틀 안 요청을 세지 않아 서버 눈금 4 그대로) */
  function card(id) {
    var p = PANES[id], src = JINRYO + '#' + p.hash;
    return '' +
    '<div class="card" id="alc_' + p.hash + '" style="padding-bottom:6px"><div class="card-hd" style="padding-bottom:6px"><div class="card-title"><span class="ci">' + p.icon + '</span>' + p.title + '</div></div>' +
    '<div class="card-body">' +
      '<div class="btn-row" style="margin-bottom:6px">' +
        '<a class="btn btn-ghost" href="' + src + '" target="_blank" rel="noopener">' + p.icon + ' 새 창으로 크게</a>' +
        (id === 'med_disclosure' ? GOJI_AUTH + ASK_BTN : '') +
      '</div>' +
      (id === 'med_disclosure' ? '<div id="gjo_msg" style="font-size:var(--t6);color:var(--ink-4);margin:0 0 6px"></div>' : '') +
      '<div style="font-size:var(--t6);color:var(--ink-4);margin:0 0 8px">PDF 는 이 기기 안에서만 읽고 서버로 보내지 않습니다.</div>' +
      '<iframe data-alc title="' + p.title + '" src="' + src + '" allow="clipboard-write" ' +
        'style="display:block;width:100%;height:calc(100vh - 220px);min-height:560px;border:1px solid var(--ink-7,#E5E8EB);border-radius:12px;background:#fff"></iframe>' +
    '</div></div>';
  }

  function register() {
    if (typeof CUSTOM === 'undefined') return false;
    CUSTOM.unshift({ tab: 'ref_hidden', render: function () { return card('ref_hidden'); } });
    CUSTOM.unshift({ tab: 'med_disclosure', render: function () { return card('med_disclosure'); } });
    return true;
  }
  if (!register()) document.addEventListener('DOMContentLoaded', register);
})();
