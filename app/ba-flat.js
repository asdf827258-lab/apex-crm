/* ══════════════════════════════════════════════════════════════════════
   ba-flat.js — 📂 보장분석 <b>접는 칸 없이</b> (판 X773)

   사장님 말씀 (2026-12-07) —
   「지금 보장분석이 좀 바뀌었어 확인하고, <b>접는 칸 없이 전부다 메끄럽게</b> 되도록 하고,
     내가 말한거 기존에 만든거 확인한뒤 적용해」
   (앞서 하신 말씀 — 판 X563 「더보기에 숨겨져있어서 <b>숨기지말고 보이도록</b> 해줘」)

   ── 재어 본 것 (견본 고객 · 1440 · 390) ───────────────────────────
     만들기 화면 · 📚 자료 여섯 칸을 하나씩 열어 「눌러야 펴지는 것」 을 셌습니다.
       사용방법        <details> 12개가 닫힌 채
       윤시현의 두뇌   따라하기 단계 20개가 한 줄로 접힘(「펼치기 ▾」)
       자동 보장분석   6칸 중 1칸만 · 공부 칸은 꺼짐
       작업대          고객 정보(소득 · 연금 · 가족) 접힘 · 빈 곳 8개만 + 「그 밖에 31가지」 ·
                       📚 자료 · ⋯ 더보기 = 옆에서 나오는 서랍 · 한눈에 표가 560px 안에서 따로 굴러감
     하나하나는 ba-work.js · ba.html · ba-brainq.js 제자리에서 고쳤습니다.
     이 파일은 그 나머지 — <b>만들기 화면 안의 모든 &lt;details&gt;</b> 를 연 채로 세웁니다.
     칸이 몇 개든, 다음에 누가 새로 &lt;details&gt; 를 넣든 여기 한 곳이 엽니다 (5번).

   ── 지키는 것 ─────────────────────────────────────────────────────
   ★ 내용은 <b>하나도 안 바꿉니다</b> — 여는 것만 합니다. 제목(summary)은 그대로 제목으로 섭니다.
   ★ 고객에게 보여주기(show) 화면 · 「🔧 자세히(예전 네 걸음)」 만들기 판은 <b>손대지 않습니다</b>.
   ★ 다시 그려도(render · 두뇌 따라하기 bzGoRe) 지켜보다가 새로 선 것을 바로 엽니다.
   이름은 전부 <b>baf*</b> · CSS 는 body.baf-on 안에만.
   ══════════════════════════════════════════════════════════════════════ */
(function (g) {
  'use strict';
  /* 작업대(🧰 · 지금 화면)와 그 위에 펴는 자료 칸(두뇌 · 자동 보장분석 · 기준 · 사전 · 사용방법)만 엽니다.
     「🔧 자세히 — 예전 네 걸음」 만들기 판은 그대로 둡니다(check-baeasy 가 그 판의 길이를 지킵니다) */
  function bafOn() { var S = g.S; if (!S || S.mode === 'show') return false;
    return !!S.panel || (typeof g.bwkOn === 'function' && g.bwkOn()); }
  function bafOpen(root) {
    var on = bafOn();
    try { document.body.classList.toggle('baf-on', on); } catch (e) {}
    if (!on || !root || !root.querySelectorAll) return 0;
    var n = 0;
    [].forEach.call(root.querySelectorAll('details:not([open])'), function (d) {
      /* 「열었나 · 닫았나」 를 기억하던 줄(ontoggle · 예: 순위 칸 S.rankOpen)은 늘 펴 두니 뜻이 없고,
         여는 순간 늦게 울려 페이지를 옮긴 뒤 「S 가 없다」 로 터졌습니다(check-bakakao) — 떼고 엽니다 */
      if (d.hasAttribute('ontoggle')) d.removeAttribute('ontoggle');
      d.open = true; n++;
    });
    return n;
  }
  /* summary 를 눌러도 닫히지 않게 — 「눌렀더니 사라졌다」 가 없게 */
  document.addEventListener('click', function (e) {
    if (!bafOn()) return;
    var sm = e.target && e.target.closest ? e.target.closest('#app details>summary') : null;
    if (sm && !e.target.closest('a,button,input,select,label')) e.preventDefault();
  }, true);
  function bafWatch() {
    var app = document.getElementById('app');
    bafWrap();
    if (!app || app._bafW) return;
    app._bafW = 1;
    bafOpen(app);
    try { new MutationObserver(function () { bafOpen(app); }).observe(app, { childList: true, subtree: true }); } catch (e) {}
  }
  var CSS = [
    'body.baf-on #app details>summary{cursor:default;list-style:none}',
    'body.baf-on #app details>summary::-webkit-details-marker{display:none}',
    'body.baf-on #app details>summary::marker{content:""}',
    /* 「▾ · ▴」 는 「눌러서 펴고 닫는다」 는 표시 — 늘 펴져 있으니 걷습니다 */
    'body.baf-on #app .gd2-more>summary::after,body.baf-on #app .gd2 .gq>summary::after{content:none!important}'
  ].join('\n');
  function bafCss() {
    if (document.getElementById('bafCss')) return;
    var st = document.createElement('style'); st.id = 'bafCss'; st.textContent = CSS;
    document.head.appendChild(st);
  }
  bafCss();
  /* 그리기(render)가 끝나자마자 펴 둡니다 — 지켜보기(MutationObserver)는 한 박자 늦게 돌아,
     그 사이에 「닫힌 칸」 을 세는 것(점검 · 인쇄)이 닫힌 채로 봅니다. 그래서 그리는 자리 끝에도 겁니다.
     render 는 ba.html 의 전역 함수라 감싸기만 합니다(안을 고치지 않음). */
  function bafWrap() {
    /* ⚠ 이 파일은 render 가 적힌 본문 &lt;script&gt; 보다 <b>먼저</b> 읽힙니다 — 읽는 때가 아니라 문서가 다 선 뒤에 감쌉니다 */
    if (typeof g.render !== 'function' || g.render._baf) return;
    var r0 = g.render;
    g.render = function () { var x = r0.apply(this, arguments); bafOpen(document.getElementById('app')); return x; };
    g.render._baf = 1;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bafWatch); else bafWatch();
  g.bafOpen = bafOpen; g.bafWatch = bafWatch;
})(window);
