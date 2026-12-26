/* ══ 🧭 따라하기 띠 — 신입이 헤매지 않게 (판 X966) ══════════════════════════════════════
   사장님 말씀 (2026-12-16) 「응 이제 신입 입장에서 사용해도 되게 편리한거지?」 → 「응 해보자」.

   오른쪽 「🧭 이렇게 쓰세요」 는 <b>지도</b>(다섯 걸음 목록)였습니다. 무엇을 눌러야 하는지는 말해 주지 않았고,
   폰에서는 메뉴 밑에 묻혔습니다. 이 띠는 <b>지금 할 일 하나</b>를 만들기 화면 맨 위에 붙여 둡니다(내려도 따라옴) —
     · 사람 말로 한두 줄 (무엇을 · 왜) — 설계사 선배가 옆에서 말해 주듯
     · 그 걸음에서 바로 누를 단추 (📄 KB PDF · 다 유지예요 · ⚡ 한 번에 받아오기 · 📤 보내기 …)
     · 「👉 그 자리로」 — 그 칸으로 가서 잠깐 빛납니다
     · 건너뛸 수 있는 걸음(새 보험 없음 · 나중에)은 건너뛰기 — 그 고객 자료(S.flow)에 남습니다
   ★ 「지금 몇째 걸음인가 · 됐나」 는 <b>세지 않습니다</b> — ba-work.js 의 bwkFlow() 하나를 읽습니다 (5번).
     오른쪽 지도도 같은 것을 읽어, 둘이 다른 걸음을 가리키는 일이 없습니다.
   ★ 접기 단추는 두지 않습니다 — 사장님 규칙 「접는 칸 없이」(판 X773 · check-bawork). 대신 내려서 위에 붙으면
     설명 글만 저절로 접혀 화면을 덜 가립니다(걸음 이름 · 단추는 그대로).
   ★ 이름은 bfw* · CSS 는 .bfw-* 안에만.                                                              */
(function (g) {
  'use strict';
  var BFW = { sel: 0, last: -1, stk: false, mb: 0 };
  function E(s) { return typeof g.esc === 'function' ? g.esc(s) : String(s == null ? '' : s); }
  function B(t, fn, cls) { return '<button class="bfw-a' + (cls ? ' ' + cls : '') + '" onclick="' + fn + '">' + t + '</button>'; }
  function NOn(n) { return '<span class="bfw-no">' + n + '</span>'; }

  /* 걸음마다 — 말 한두 줄 + 누를 단추. 숫자는 bwkFlow · 계약 목록에서 읽기만 합니다 */
  function body(Fw, n) {
    var S = g.S, x = Fw.st[n - 1], F = S.flow || {}, say = '', acts = '', to = B('👉 그 자리로', 'bfwGo(' + n + ')', 'ln');
    if (n === 1) {
      if (!Fw.nb) {
        say = '먼저 고객님이 <b>지금 가진 보험</b>부터 넣어 볼까요? KB 보장분석 PDF 한 부만 올리면 계약 · 담보가 그대로 들어와요. PDF가 없으면 상품명 · 보험료만 손으로 적어도 괜찮아요.';
        acts = B('📄 KB PDF 올리기', 'kbPick()', 'pri') + B('✍️ 손으로 적기', "addPol('before')") + B('👀 예시로 먼저 둘러보기', 'doSample()', 'ln');
      } else { say = '지금 보험 <b>' + Fw.nb + '건</b>이 들어 있어요. 더 있으면 같은 칸에서 더 넣으시면 돼요.'; acts = to; }
    } else if (n === 2) {
      var k = 0, e = 0, c = 0; S.before.forEach(function (p) { if (p.act === 'cancel') c++; else if (p.act === 'endo') e++; else k++; });
      say = '계약을 하나씩 보면서 <b>유지 · 배서 · 해지</b> 중 하나를 눌러 주세요. 해지를 누르면 그 계약 밑에 <b>✂️ 빠지는 담보</b>가 바로 떠요 — 고객께 <b>먼저</b> 말씀드려야 할 것들이에요.' +
        (Fw.cut ? '' : ' 전부 그대로 두실 거면 「다 유지예요」 를 눌러 주세요.');
      acts = '<span class="bfw-st">지금 유지 ' + k + ' · 배서 ' + e + ' · 해지 ' + c + '</span>' + B('👉 계약 칸으로', 'bfwGo(2)', Fw.cut || F[2] ? 'ln' : 'pri') +
        (!Fw.cut && !F[2] ? B('✓ 다 유지예요', 'bwkFlowMark(2)') : '') + (F[2] && !Fw.cut ? B('되돌리기', 'bwkFlowMark(2,false)', 'ln') : '');
    } else if (n === 3) {
      if (Fw.na) { say = '새 보험 <b>' + Fw.na + '건</b>이 들어 있어요. 제안서가 더 있으면 같은 칸에서 여러 개를 한 번에 올려도 돼요.'; acts = to; }
      else if (F[3]) { say = '새 보험 없이 <b>유지 · 배서 · 해지만</b> 보여 드리기로 했어요. 제안서가 생기면 언제든 올리시면 돼요.'; acts = B('📄 제안서 올리기', 'ppPick()') + B('되돌리기', 'bwkFlowMark(3,false)', 'ln'); }
      else {
        say = '바꿀 <b>제안서</b>가 있나요? PDF · 사진을 여러 개 한 번에 골라도 한 표에 나란히 서고, 고칠 칸만 주황으로 보여요. 새 보험 없이 유지 · 해지만 보여 드릴 거면 건너뛰셔도 돼요.';
        acts = B('📄 제안서 PDF · 사진 올리기', 'ppPick()', 'pri') + B('건너뛰기 — 새 보험 없음', 'bwkFlowMark(3)');
      }
    } else if (n === 4) {
      if (Fw.gap === 'none') {
        say = !Fw.cut ? '해지 · 배서가 없어서 빠지는 담보가 없어요 — 이 걸음은 넘어가요.' :
          '빠지는 담보 <b>' + Fw.gapN + '가지</b>가 실손 · 일당 · 운전자처럼 한장비교에 없는 것들이라 금액 비교는 넘어가요. 고객께는 ✂️ 상자를 보며 「이건 빠져요」 하고 먼저 말씀드려 주세요.';
        acts = (Fw.cut && typeof g.bflOpen === 'function' ? B('📄 부족한 곳 채우면 — 한장 자료', 'bflOpen()') : '') + to;
      }
      else if (Fw.age === null || !Fw.sex) {
        say = '해지로 빠지는 담보가 <b>' + Fw.gapN + '가지</b>예요. 「이걸 지금 다시 채우면 얼마일까?」 를 받아 올 건데요 — 보험료는 나이 · 성별로 달라서 <b>고객 나이 · 성별</b>부터 적어 주세요.';
        acts = B('👤 고객 나이 · 성별 적기', 'bfwWho()', 'pri') + (F[4] ? '' : B('나중에 할게요', 'bwkFlowMark(4)', 'ln'));
      } else if (Fw.gap === 'wait') { say = '한장비교 창에서 금액을 받아 오는 중이에요… 그 창을 닫지 말고 잠깐만 기다려 주세요.'; acts = to; }
      else if (Fw.gap === 'got') {
        say = '받아 왔어요! 금액이 ✂️ 상자에 저장됐어요. 고객께 「빠지는 것을 채우면 이 정도예요」 하고 같이 보시면 돼요.';
        acts = (typeof g.bflOpen === 'function' ? B('📄 채우면 — 한장 보험료 비교 자료', 'bflOpen()', 'pri') : '') + to;
      } else {
        say = '해지로 빠지는 담보가 <b>' + Fw.gapN + '가지</b>예요(그중 한장비교로 견줄 수 있는 것 ' + Fw.gapC + '가지). 「이걸 지금 다시 채우면 얼마일까?」 — ⚡ 한 번 누르면 한장비교 창이 열리고, 받은 금액이 이 화면에 저장돼요.';
        acts = (typeof g.bctOcAll === 'function' ? B('⚡ 빠진 보장 보험료 한 번에 받아오기', 'bctOcAll()', 'pri') : '') +
          (typeof g.bflOpen === 'function' ? B('📄 채우면 — 한장 자료', 'bflOpen()') : '') + to +
          (F[4] ? B('되돌리기', 'bwkFlowMark(4,false)', 'ln') : B('나중에 할게요', 'bwkFlowMark(4)', 'ln'));
      }
    } else {
      say = '다 왔어요! 노트북으로 <b>한 장씩</b> 보여 드리고, 끝나면 카톡이나 종이로 남겨 드리세요. 무엇을 보낼지 모르겠으면 📤 안의 <b>★ 표시</b>부터요.';
      acts = B('👤 고객에게 보여주기', "go('show')", 'pri') + (typeof g.bsdOpen === 'function' ? B('📤 고객에게 보내기', 'bsdOpen()', 'pri') : '') +
        (F[5] ? B('되돌리기', 'bwkFlowMark(5,false)', 'ln') : B('✓ 다 했어요', 'bwkFlowMark(5)'));
    }
    if (!Fw.nb && n > 1) { say = '이 걸음은 <b>① 지금 보험</b>을 넣으면 열려요.'; acts = B('① 로 가기', 'bfwSel(1)', 'pri'); }
    return '<div class="bfw-b"><b class="bfw-t" onclick="bfwTop()">' + NOn(n) + x.t + (x.done ? ' <i class="ok">✓ 됐어요</i>' : '') + (n !== Fw.cur && Fw.cur ? ' <i class="vw">지금 할 일은 ' + Fw.cur + '번</i>' : '') + '</b>' +
      '<p class="bfw-say">' + say + '</p><div class="bfw-acts">' + acts + '</div>' + ask(n) + '</div>';
  }

  /* 🤖 캐릭터 도우미 — 걸음마다 사용가이드에서 찾을 물음 둘 + 적어서 묻기 (판 X1043).
     물음은 ba.html 의 BM_ASK 한 표, 줄 꼴은 bmAskHtml 하나를 부릅니다 (5번) — 여기서 새로 짓지 않습니다.
     앱 밖에서 열어 자비스가 없으면 bmAskHtml 이 빈 글을 돌려 줄이 안 섭니다 */
  function ask(n) {
    if (typeof g.bmAskHtml !== 'function' || !g.BM_ASK) return '';
    var h = g.bmAskHtml(g.BM_ASK[n] || []);
    return h ? '<div class="bfw-ask">' + h + '</div>' : '';
  }
  function bfwBand() {
    if (typeof g.bwkFlow !== 'function') return '';
    var Fw = g.bwkFlow();
    if (Fw.cur !== BFW.last) { BFW.sel = 0; BFW.last = Fw.cur; }   /* 걸음이 나가면 보던 걸음을 놓고 지금 할 일로 */
    var n = BFW.sel || Fw.cur, doneN = Fw.st.filter(function (x) { return x.done; }).length;
    var dots = Fw.st.map(function (x) {
      var cls = (x.n === n ? 'sel ' : '') + (x.done ? 'done' : (x.n === Fw.cur ? 'now' : ''));
      return '<button class="bfw-d ' + cls + '" onclick="bfwSel(' + x.n + ')" aria-label="' + x.n + ' ' + E(x.t) + (x.done ? ' — 됐음' : '') + '"' + (x.n === n ? ' aria-current="step"' : '') + '><span class="c">' + (x.done ? '✓' : x.n) + '</span></button>';
    }).join('<i class="bfw-ln" aria-hidden="true"></i>');
    var inner = !n ? '<div class="bfw-b"><b class="bfw-t">🎉 다섯 걸음을 다 했어요 — 수고하셨어요!</b><p class="bfw-say">다른 고객을 하실 때는 💾 저장하신 뒤 새로 넣으시면 돼요. 걸음을 다시 보려면 위 동그라미를 누르세요.</p>' +
      '<div class="bfw-acts">' + (typeof g.bsdOpen === 'function' ? B('📤 고객에게 보내기', 'bsdOpen()') : '') + B('① 부터 다시 보기', 'bfwSel(1)', 'ln') + '</div></div>' : body(Fw, n);
    setTimeout(stk, 0);
    return '<i class="bfw-sen" id="bfwSen" aria-hidden="true"></i><section class="bfw' + (BFW.stk ? ' stk' : '') + '"' + (BFW.stk && BFW.mb ? ' style="margin-bottom:' + BFW.mb + 'px"' : '') + ' id="bfwBand" data-cur="' + Fw.cur + '" data-sel="' + n + '" aria-label="따라하기 — 지금 할 일">' +
      '<div class="bfw-h"><span class="bfw-tag">🧭 따라하기</span><div class="bfw-ds">' + dots + '</div><span class="bfw-k">' + doneN + ' / 5</span>' +
'</div>' + inner + '</section>';
  }
  function paint() {
    var o = document.getElementById('bfwBand'); if (!o) return;
    var sen = document.getElementById('bfwSen'); if (sen) sen.remove();
    var t = document.createElement('div'); t.innerHTML = bfwBand();
    o.replaceWith.apply(o, [].slice.call(t.childNodes));
  }
  function bfwSel(n, go) {
    BFW.sel = n; paint();
    if (go) bfwGo(n);
  }
  /* 내려서 띠가 위에 붙으면 말(설명)을 접어 화면을 덜 가립니다 — 걸음 이름과 단추는 그대로.
     받침(#bfwSen)이 위 띠 밑으로 지나갔는가 하나만 봅니다(스크롤마다 한 번 · 서버 부름 없음) */
  /* 붙었을 때(접힌) 띠 높이 — 그 밑으로 붙는 것(제안서 넣기 단추 줄 등)이 띠에 깔리지 않게 --bfwh 로 알립니다 */
  function stkH(b) { var was = b.classList.contains('stk'); b.classList.add('stk'); var h = b.offsetHeight; if (!was) b.classList.remove('stk'); return h; }
  function stk() {
    var sen = document.getElementById('bfwSen'), b = document.getElementById('bfwBand');
    if (!sen || !b) { document.documentElement.style.removeProperty('--bfwh'); return; }
    document.documentElement.style.setProperty('--bfwh', (stkH(b) + 8) + 'px');
    var top = parseFloat(getComputedStyle(b).top) || 0, on = sen.getBoundingClientRect().top < top - 2;
    if (on === !!BFW.stk) return;
    BFW.stk = on;
    /* 접혀 줄어든 만큼 아래 여백으로 채웁니다 — 안 그러면 붙는 순간 아래 글이 위로 튑니다 */
    if (on) { var full = b.offsetHeight; b.classList.add('stk'); BFW.mb = 12 + Math.max(0, full - b.offsetHeight); b.style.marginBottom = BFW.mb + 'px'; }
    else { b.classList.remove('stk'); b.style.marginBottom = ''; BFW.mb = 0; }
  }
  var RAF = 0;
  g.addEventListener('scroll', function () { if (RAF) return; RAF = g.requestAnimationFrame(function () { RAF = 0; stk(); }); }, { passive: true });
  /* 그 자리로 — 가서 잠깐 빛납니다(어디를 보라는지 눈으로) */
  function hi(el) {
    if (!el) return;
    var side = el.closest && el.closest('.bwk-side');
    if (side && getComputedStyle(side).position === 'sticky') el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });   /* 컴퓨터 오른쪽 줄은 제 안에서 구릅니다 */
    else {
      /* 위 도구 띠 + 붙은(접힌) 따라하기 띠 밑으로 — 그냥 scrollIntoView 하면 띠 밑에 깔립니다 */
      var b = document.getElementById('bfwBand'), bar = document.querySelector('.bar'), bh = 0;
      if (b) bh = stkH(b);
      var y = el.getBoundingClientRect().top + g.pageYOffset - (bar ? bar.getBoundingClientRect().bottom : 0) - bh - 16;
      g.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
    el.classList.remove('bfw-hi'); void el.offsetWidth; el.classList.add('bfw-hi');
    setTimeout(function () { el.classList.remove('bfw-hi'); }, 2800);
  }
  /* 📱 판 X1212 — 폰에서 붙은 띠는 <b>한 줄</b>(걸음 이름 + 첫 단추 하나)입니다. 이름을 누르면 띠가 처음 자리로
     돌아가 설명 · 단추가 다 보이는 곳까지 올라갑니다 — 접고 펴는 단추를 따로 두지 않습니다(판 X773 「접는 칸 없이」 · check-bfw [7]) */
  function bfwTop() {
    if (!BFW.stk) return;
    var sen = document.getElementById('bfwSen'), bar = document.querySelector('.bar'); if (!sen) return;
    var y = sen.getBoundingClientRect().top + g.pageYOffset - (bar ? bar.getBoundingClientRect().bottom : 0) - 8;
    g.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  }
  function bfwGo(n) {
    var Fw = g.bwkFlow(), x = Fw.st[n - 1]; if (!x) return;
    var el = n === 4 ? (document.querySelector('#bwkRes .bct-box') || document.getElementById('bwkRes')) :
      (n === 5 ? (document.querySelector('#bwkRes .bwk-go') || document.getElementById('bwkRes')) : document.getElementById(x.to));
    hi(el);
  }
  /* 고객 나이 · 성별 — 폰은 한 줄 + 팝업, 컴퓨터는 늘 펴진 고객 칸 */
  function bfwWho() {
    var btn = document.querySelector('.bwk-whobtn');
    if (btn && btn.offsetParent && typeof g.bwkWhoPop === 'function') { g.bwkWhoPop(); return; }
    hi(document.querySelector('.bwk-whofull') || document.querySelector('.bwk-who'));
  }

  (function () {
    var st = document.createElement('style'); st.id = 'bfwCss';
    st.textContent = [
      /* 옷은 작업대 한 벌 — 보라 하나(--e-ora) · 회색 · 검정 (check-baplain). 끝낸 걸음은 옅은 보라 바탕 + ✓, 보는 걸음은 짙은 보라 */
      '.bfw{position:sticky;top:calc(var(--barh,64px) + 8px);z-index:40;background:#fff;border:2px solid var(--e-ora,#5025FF);border-radius:16px;padding:10px 14px 12px;margin-bottom:12px;box-shadow:0 6px 18px rgba(25,31,40,.10);font-family:inherit}',
      '.bfw-h{display:flex;align-items:center;gap:8px}',
      '.bfw-tag{flex:none;font-size:13px;font-weight:800;color:var(--e-ora,#5025FF);background:var(--e-tint,#F2EEFF);border-radius:999px;padding:4px 10px}',
      '.bfw-ds{display:flex;align-items:center;flex:1;min-width:0}',
      '.bfw-d{appearance:none;flex:none;width:44px;height:44px;border:0;background:none;padding:0;cursor:pointer;display:grid;place-items:center;font-family:inherit}',
      '.bfw-d .c{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;border:2px solid #D1D6DB;background:#fff;color:#4E5968;font-size:13px;font-weight:800;box-sizing:border-box}',
      '.bfw-d.done .c{background:var(--e-tint,#F2EEFF);border-color:var(--e-ora,#5025FF);color:var(--e-ora,#5025FF)}',
      '.bfw-d.now .c{border-color:var(--e-ora,#5025FF);color:var(--e-ora,#5025FF)}',
      '.bfw-d.sel .c{background:var(--e-ora,#5025FF);border-color:var(--e-ora,#5025FF);color:#fff;box-shadow:0 0 0 4px var(--e-tint,#F2EEFF)}',
      '.bfw-ln{flex:1;min-width:2px;max-width:36px;height:2px;background:#E5E8EB}',
      '.bfw-k{flex:none;font-size:13px;font-weight:800;color:#4E5968}',
      '.bfw-b{margin-top:6px}',
      '.bfw-t{display:block;font-size:16px;font-weight:800;color:#191F28}',
      '.bfw-t i{font-style:normal;font-size:12px;font-weight:800;border-radius:999px;padding:2px 8px;margin-left:6px;vertical-align:2px;background:#F2F4F6;color:#4E5968}.bfw-t i.ok{background:var(--e-tint,#F2EEFF);color:var(--e-ora,#5025FF)}',
      '.bfw-no{display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--e-ora,#5025FF);color:#fff;font-size:12.5px;font-weight:800;margin-right:6px;vertical-align:2px}',
      '.bfw-say{margin:4px 0 8px;font-size:14.5px;line-height:1.6;color:#333D4B}.bfw-say b{color:#191F28}',
      '.bfw-acts{display:flex;flex-wrap:wrap;align-items:center;gap:6px}',
      '.bfw-a{appearance:none;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #D1D6DB;background:#fff;color:#191F28;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit}',
      '.bfw-a:hover{border-color:var(--e-ora,#5025FF)}',
      '.bfw-a.pri{background:var(--e-ora,#5025FF);border-color:var(--e-ora,#5025FF);color:#fff}',
      '.bfw-a.ln{border-color:transparent;background:#F2F4F6;color:#333D4B}',
      '.bfw-st{font-size:13px;font-weight:700;color:#4E5968;background:#F9FAFB;border-radius:10px;padding:8px 10px}',
      '.bfw-sen{display:block;height:0}',
      /* 띠 밑으로 붙는 것들 — 위 도구 띠 + 붙은 따라하기 띠 아래에 (안 그러면 띠에 깔려 안 눌립니다 · check-ppfix [9]) */
      '.bwk-main .card[class*="bk-"]>h2{top:calc(var(--barh,0px) + var(--bfwh,0px))}',   /* 제안서 넣기 단추 줄(.ppgo)은 ppGoTop 이 같은 값을 적습니다 */
      '.bfw.stk .bfw-say,.bfw.stk .bfw-st,.bfw.stk .bfw-ask{display:none}.bfw-ask{margin-top:10px}.bfw-ask .bm-ask{margin:0}',
      '.bfw.stk .bfw-say,.bfw.stk .bfw-st{display:none}.bfw.stk .bfw-t{margin-bottom:6px}',
      '@keyframes bfwHi{0%,100%{box-shadow:0 0 0 0 rgba(80,37,255,0)}20%,60%{box-shadow:0 0 0 6px rgba(80,37,255,.40)}}',
      '.bfw-hi{animation:bfwHi 1.3s ease 2;border-radius:16px}',
      /* 폰 — 띠가 화면을 덜 먹게: 말은 작게, 단추는 손가락 크기 그대로 */
      '@media (max-width:760px){.bfw.stk .bfw-h{display:none}.bfw.stk .bfw-b{margin-top:2px}.bfw{top:calc(var(--barh,56px) + 4px);padding:8px 10px 10px;border-radius:14px}.bfw-tag{display:none}.bfw-say{font-size:13.5px;line-height:1.5;margin:2px 0 6px}.bfw-t{font-size:15px}.bfw-a{padding:0 12px;font-size:13.5px}.bfw-st{flex-basis:100%}}',
      /* 📱 판 X1212 — 폰에서 붙으면 <b>한 줄</b>: 걸음 이름(넘치면 …) + 첫 단추 하나. 나머지 단추 · 물음은 처음 자리에서 (bfwTop) */
      '@media (max-width:760px){.bfw.stk{padding:6px 8px 6px 12px}.bfw.stk .bfw-b{display:flex;align-items:center;gap:8px;margin-top:0}' +
      '.bfw.stk .bfw-t{flex:1;min-width:0;margin:0;line-height:44px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer}.bfw.stk .bfw-t i{display:none}.bfw.stk .bfw-t .bfw-no{line-height:22px;vertical-align:middle}' +
      '.bfw.stk .bfw-acts{flex:none;flex-wrap:nowrap;max-width:48%}.bfw.stk .bfw-acts>*{display:none}' +
      '.bfw.stk .bfw-acts>.pri:not(.pri~.pri),.bfw.stk .bfw-acts:not(:has(.pri))>.bfw-a:first-of-type{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:0 10px;font-size:13px}}',
      '@media print{.bfw{display:none!important}}'
].join('');
    document.head.appendChild(st);
  })();

  g.bfwBand = bfwBand; g.bfwSel = bfwSel; g.bfwGo = bfwGo; g.bfwWho = bfwWho; g.bfwTop = bfwTop;
})(window);
