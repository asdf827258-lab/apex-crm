/* ══ 📤 고객에게 보내기 — 보내는 것은 한 창에서 (판 X965) ═══════════════════════════════
   사장님 말씀 (2026-12-16) 「응 이제 신입 입장에서 사용해도 되게 편리한거지?」 → 「응 해보자」.

   보내는 단추가 여섯 군데에 흩어져 있었습니다 — 💬 카톡 정리(🧰 메뉴) · 📄 A4 · 카톡 한 장(전·후 판 머리) ·
   📄 최종 보고서 · 🖨 가로 인쇄 · 📊 엑셀(🗂 더 보기). 신입은 「무엇을 보내야 하나」 를 모릅니다.
   → 「📤 고객에게 보내기」 한 창. 묶음은 <b>언제 쓰나</b>로 나눕니다(카톡 — 만나기 전·후 짧게 / 종이 — 상담 뒤 정리 / 엑셀).

   ★ 새로 만드는 것은 없습니다 — 단추마다 원래 함수를 그대로 부릅니다(btkOpen · brpOpen · frPrint · baPrintLand · baXlGo).
     숫자 · 이름 가리기 · 심사 문구는 각 화면이 지키던 그대로입니다 (5번).
   ★ 이름은 bsd* · CSS 는 .bsd-* 안에만.                                                              */
(function (g) {
  'use strict';
  /* 줄 = [그림, 이름, 언제 · 무엇, 부름, 많이 씀?] — 목록은 여기 한 곳 */
  var BSD = [
    { k: 'kk', h: '📱 카톡으로 보내기', sub: '만나기 전 · 뒤에 짧게 — 답을 다 주지 않고 「만나서 볼 것」 을 남깁니다', items: [
      ['💬', '카톡 정리 — 보낼 글 + 그림', '보험료 · 해지/유지 · 전체가 어떻게 바뀌나 · 설명글까지 글로 써 줍니다', 'btkOpen()', 1],
      ['📱', '카톡 한 장 그림', '점수 · 보험료 · 빠지는 것 · 만나서 볼 것 셋 — 세로 그림 한 장', "brpOpen();brpTab('kk')"]] },
    { k: 'pp', h: '📄 종이 · PDF로 드리기', sub: '상담하고 나서 정리해 드릴 때', items: [
      ['📄', 'A4 보고서 두 쪽', '결론부터 · 바뀌는 것 · 계약마다 — 고객이 한눈에 보는 것', "brpOpen();brpTab('a4')", 1],
      ['📚', '최종 보고서 책자', '여러 쪽 · 테두리 — 자세히 다 드릴 때', 'frPrint()'],
      ['🖨', '보여 드린 화면 그대로 가로 인쇄', '「고객에게 보여주기」 를 한 장씩 종이로', 'baPrintLand()']] },
    { k: 'xl', h: '📊 엑셀', sub: '담보 한 줄씩 — 실명은 미리보기 안에서 한 번 더 눌러야 들어갑니다', items: [
      ['📊', '엑셀 미리보기 · 내려받기', '전 · 후 담보를 한 줄씩', 'baXlGo(0)']] }];

  function bsdHtml() {
    return '<div class="bsd-sh" role="dialog" aria-modal="true" aria-labelledby="bsdT">' +
      '<div class="bsd-hd"><h3 id="bsdT">📤 고객에게 보내기</h3><button class="bsd-x" onclick="bsdClose()" aria-label="닫기">✕</button></div>' +
      '<p class="bsd-lead">무엇을 보낼지 모르겠으면 <b>★ 표시</b>부터 — 카톡은 만나기 전 · 뒤에, 종이는 상담하고 나서 드립니다.</p>' +
      BSD.map(function (gp) {
        return '<section class="bsd-g g-' + gp.k + '"><div class="bsd-gh"><b>' + gp.h + '</b><small>' + gp.sub + '</small></div>' +
          gp.items.map(function (x) {
            return '<button class="bsd-b' + (x[4] ? ' pri' : '') + '" onclick="bsdClose();' + x[3] + '"><span class="ic">' + x[0] + '</span>' +
              '<span class="tx"><b>' + x[1] + (x[4] ? ' <em>★ 많이 씀</em>' : '') + '</b><small>' + x[2] + '</small></span><span class="ar" aria-hidden="true">›</span></button>';
          }).join('') + '</section>';
      }).join('') +
      '<p class="bsd-fine">이름은 기본 <b>「고객님」</b>으로 나갑니다(넣으려면 각 화면에서 한 번 더) · 보장 · 보험료는 <b>심사 결과에 따릅니다.</b></p></div>';
  }
  function bsdOpen() {
    var S = g.S;
    if (!S || (!S.before.length && !S.after.length)) { if (g.toast) g.toast('지금 보험부터 넣어 주세요 — 보낼 것이 아직 없습니다', 4000); return; }
    bsdClose();
    var w = document.createElement('div'); w.id = 'bsd'; w.className = 'bsd-w';
    w.innerHTML = '<div class="bsd-bg" onclick="bsdClose()"></div>' + bsdHtml();
    document.body.appendChild(w);
    var f = w.querySelector('.bsd-b'); if (f) try { f.focus({ preventScroll: true }); } catch (e) {}
  }
  function bsdClose() { var w = document.getElementById('bsd'); if (w) w.remove(); }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') bsdClose(); });

  (function () {
    var st = document.createElement('style'); st.id = 'bsdCss';
    st.textContent = [
      '.bsd-w{position:fixed;inset:0;z-index:9100;display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box}',
      '.bsd-bg{position:absolute;inset:0;background:rgba(17,24,39,.42)}',
      '.bsd-sh{position:relative;width:min(560px,100%);max-height:calc(100vh - 32px);overflow:auto;background:#F2F4F6;border-radius:20px;padding:20px 18px 16px;box-sizing:border-box;box-shadow:0 18px 50px rgba(0,0,0,.2);font-family:inherit}',
      '.bsd-hd{display:flex;align-items:center;gap:8px;margin-bottom:4px}.bsd-hd h3{flex:1;margin:0;font-size:20px;font-weight:800;color:#191F28}',
      '.bsd-x{appearance:none;border:0;background:#fff;width:44px;height:44px;border-radius:12px;font-size:16px;color:#4E5968;cursor:pointer}',
      '.bsd-lead{margin:0 2px 12px;font-size:14px;line-height:1.55;color:#4E5968}.bsd-lead b{color:#191F28}',
      '.bsd-g{background:#fff;border-radius:16px;padding:12px;margin-bottom:10px}',
      '.bsd-gh{margin:2px 4px 8px}.bsd-gh b{display:block;font-size:15px;color:#191F28}.bsd-gh small{display:block;font-size:13px;color:#4E5968;line-height:1.45;margin-top:2px}',
      '.bsd-b{appearance:none;width:100%;min-height:60px;display:flex;align-items:center;gap:12px;text-align:left;border:1px solid #E5E8EB;background:#fff;border-radius:12px;padding:10px 12px;margin-top:6px;cursor:pointer;color:#191F28;font-family:inherit}',
      '.bsd-b:hover,.bsd-b:focus-visible{border-color:var(--e-ora,#5025FF);outline:none}',
      '.bsd-b.pri{border:2px solid var(--e-ora,#5025FF);background:var(--e-tint,#F2EEFF)}',
      '.bsd-b .ic{flex:none;font-size:22px;width:30px;text-align:center}',
      '.bsd-b .tx{flex:1;min-width:0}.bsd-b .tx b{display:block;font-size:15px}.bsd-b .tx small{display:block;font-size:13px;color:#4E5968;line-height:1.45;margin-top:2px}',
      '.bsd-b em{font-style:normal;font-size:11.5px;font-weight:800;color:#fff;background:var(--e-ora,#5025FF);border-radius:999px;padding:2px 7px;margin-left:4px;vertical-align:2px}',
      '.bsd-b .ar{flex:none;font-size:22px;color:#8B95A1}',
      '.bsd-fine{margin:6px 4px 0;font-size:12.5px;color:#4E5968;line-height:1.5}',
      '@media (max-width:600px){.bsd-w{align-items:flex-end;padding:0}.bsd-sh{border-radius:20px 20px 0 0;max-height:92vh}}',
      '@media print{.bsd-w{display:none!important}}'].join('');
    document.head.appendChild(st);
  })();

  g.BSD = BSD; g.bsdOpen = bsdOpen; g.bsdClose = bsdClose;
})(window);
