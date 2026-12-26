/* ══════════════════════════════════════════════════════════════════════
   ba-work.js — 🧰 보장분석 <b>설계사 작업대</b> (판 X746)

   사장님 말씀 (2026-12-05) —
   「너가 설계사라고 생각하고, <b>기존 틀 벗어나도 되니</b>, 정말 보기 쉽고 사용하기
     쉽게 만들어줘, <b>모든 기능을 재배치해도 좋아</b> 어떻게 사용하면 좋을지 설계사
     관점에서 분석하고 만들어줘」

   ── 설계사가 이 화면에서 실제로 하는 일 (재어 본 것) ───────────────────
     예전 화면은 내용이 시작되기 전에 <b>단추 띠 세 줄 · 단추 21개</b>가 먼저 섰습니다
     (내보내기 6 · 저장 3 · 더 깊이 2 · 손보기 4 · 자료 6). 그런데 고객 앞에서 하는 일은
       ① 지금 보험을 넣는다 (KB PDF 한 부 · 없으면 손으로)
       ② 계약마다 <b>유지 · 배서 · 해지</b>를 누른다            ← 제일 많이 하는 일
       ③ 새로 넣을 보험(제안서)을 더한다
       ④ 「그래서 얼마가 바뀌나」 를 본다 (월 보험료 · 늘고 준 담보 · 빈 곳)
       ⑤ 고객에게 보여 주고 · 엑셀/종이/카톡으로 남긴다
     ②③을 하면서 ④를 <b>계속</b> 봐야 하는데, 예전에는 ②가 「지금 보험」 걸음, ③이
     「바꿀 것」 걸음, 결과는 「보여주기」 걸음에 있어 <b>걸음을 오가야</b> 했습니다.

   ── 그래서 한 판에 놓았습니다 ─────────────────────────────────────
     왼쪽 = 할 일(① 지금 보험 → ② 새로 넣을 것 → ③ 빈 곳), 오른쪽 = <b>늘 보이는 결과</b>
     (월 보험료 지금 → 바꾸면 · 늘고 준 담보 · 고객에게 보여주기 · 내보내기).
     유지/배서/해지를 누르면 오른쪽이 <b>그 자리에서</b> 바뀝니다.
     아래 = 📋 전·후 한눈에 표(ba-mok.js 의 것 그대로).
     자료(두뇌 · 기준 · 사전 …)는 「📚 자료」, 드물게 쓰는 것은 「⋯ 더보기」 한 곳에.
     ★ 판 X773 (2026-12-07 「접는 칸 없이 전부다 메끄럽게」 · 앞서 판 X563 「더보기에 숨기지 말고 보이도록」) —
       📚 자료 · ⋯ 더보기는 옆에서 나오는 서랍이 아니라 <b>아래로 이어지는 두 칸(④ ⑤)</b>입니다.
       위 단추는 그 칸으로 가는 길입니다. 고객 정보(소득 · 연금 · 가족)도 늘 펴져 있고,
       빈 곳은 8개에서 끊지 않고 <b>전부</b>, 한눈에 표는 제 안에서 따로 구르지 않고 <b>통째로</b> 섭니다.
     ★ 판 X781 (2026-12-08 「처음에 뭘 사용해야될지 <b>오른쪽에 다 띄워줘야</b> 어떻게 사용할건데 지금 너무 어려워」) —
       컴퓨터에서는 처음 여는 순간부터 <b>오른쪽 줄</b>에 「🧭 이렇게 쓰세요」(다섯 걸음 · 지금 할 일 표시)와
       「🧰 여기서 쓸 수 있는 것」(④ ⑤ 칸에 있던 단추 전부)이 섭니다. 결과 칸은 그 사이에 있고,
       내려서 결과 칸이 위로 지나가면 아래에 결과 한 줄(폰과 같은 띠)이 붙습니다. 폰은 🧭 를 맨 위에 둡니다.
     ★ <b>지운 기능은 없습니다</b> — 예전 단추 21개가 모두 이 판 어딘가에 있습니다.
       「🔧 자세히(예전 화면)」 로 예전 네 걸음 화면에 언제든 갑니다(이 기기에 기억).

   ── 지키는 것 ─────────────────────────────────────────────────────
   ★ <b>숫자를 다시 세지 않습니다</b> (5번) — 월 보험료 premCalc() · 늘고 준 담보
     diff(calc()) · 유지/배서/해지 tally() · 빈 곳 gapState() · 순위 rankTag().
     예전 화면 · 엑셀 · 한눈에 표와 <b>같은 자</b>에서 나옵니다.
   ★ 모르는 값은 「—」 · 「모름」 — 0 으로 적지 않습니다 (1번).
   ★ 계약을 고칠 때는 <b>예전 편집판(polHtml)을 그대로</b> 폅니다 — 담보 칸 77개를
     두 벌로 만들지 않습니다 (5번).
   ★ 기준 금액은 사내 상담 기준이지 정답이 아니라고 적습니다. 보장·보험료는
     「심사 결과에 따릅니다」.
   ⛔ 고객에게 보여주기(show) · 요청서(req)는 그대로 — 이 판은 「만들기」 만 바꿉니다.

   이름은 전부 <b>bwk*</b> · CSS 는 .bwk* 안에만 (CLAUDE.md 11번).
   ══════════════════════════════════════════════════════════════════════ */
(function (g) {
  'use strict';
  var LSK = 'ba_ui_v1';
  var WHO_OPEN = true;                /* 고객 정보 더 적기 칸 — 판 X773 부터 늘 펴짐(접는 단추 없음) */

  /* ── 어느 화면인가 — 묻는 곳은 여기 하나 (5번) ── */
  function bwkUi() {
    if (g.BA_UI === 'pro' || g.BA_UI === 'easy') return g.BA_UI;
    var t = null;
    try { t = localStorage.getItem(LSK); } catch (e) {}
    return t === 'pro' ? 'pro' : 'easy';
  }
  function bwkOn() { return bwkUi() === 'easy'; }
  function bwkSet(u) {
    try { localStorage.setItem(LSK, u); } catch (e) {}
    g.BA_UI = u;
    bwkClose();
    var S = g.S; if (S) { S.panel = ''; S.mode = 'edit'; }
    if (typeof g.save === 'function') g.save();
    g.render(); window.scrollTo(0, 0);
    if (typeof g.toast === 'function') g.toast(u === 'easy' ? '🧰 작업대 — 한 판에서 넣고 · 고르고 · 보여 드립니다' : '🔧 자세히 — 예전 네 걸음 화면입니다. 「🧰 작업대」 로 돌아오실 수 있습니다');
  }
  /* 머리 띠 · 단추 묶음을 접고 펴는 자리도 하나 (renderIn 이 그릴 때마다 부릅니다) */
  function bwkPaint() {
    var S = g.S, on = bwkOn() && S && S.mode === 'edit';
    try { document.body.classList.toggle('bwk-on', !!on); } catch (e) {}
    var b = document.getElementById('bwkUiBtn');
    if (b) b.style.display = bwkOn() ? 'none' : '';
  }

  function E(s) { return typeof g.esc === 'function' ? g.esc(s) : String(s == null ? '' : s); }
  function N(v) { return typeof g.num === 'function' ? g.num(v) : (v === '' || v == null ? null : +v); }
  function covN(p, f) { var n = 0, k, o = p[f] || {}; for (k in o) if (o.hasOwnProperty(k) && N(o[k]) !== null) n++; return n; }

  /* ── 계약 한 줄 ── */
  function polRow(p, sd, i) {
    var isB = sd === 'before', key = p.id || (sd + i);
    /* 판 X943 — 고치기는 그 자리에서 펴지 않고 <b>팝업</b>(popHtml)으로 — 편집판은 예전 것(polHtml) 그대로 (5번) */
    var act = isB ? (p.act || 'keep') : 'new';
    var pc = g.payCalc(p, isB ? 'before' : 'after'), pa = isB && act === 'endo' ? g.payCalc(p, 'after') : null;
    var prem = pc.prem === null ? '<span class="mt">월 모름</span>' : ('월 <b>' + g.fee(pc.prem) + '</b>');
    if (pa && pa.prem !== null && pa.prem !== pc.prem) prem += ' <span class="ar">→</span> <b>' + g.fee(pa.prem) + '</b>';
    var nm = p.nm || (isB ? '계약 ' + (i + 1) : '새 제안 ' + (i + 1));
    var tags = '';
    if (pc.done) tags += '<span class="bwk-tag dn">납입완료</span>';
    if (!isB && typeof g.rankTag === 'function') tags += g.rankTag(p);
    if (p.kb) tags += '<span class="bwk-tag">KB</span>'; else if (p.pp) tags += '<span class="bwk-tag">제안서</span>';
    var sub = [p.co ? E(p.co) : '', '담보 ' + covN(p, (isB && act === 'endo') ? 'cov2' : 'cov') + '개'].filter(Boolean).join(' · ');
    var h = '<div class="bwk-row ' + act + '" data-key="' + E(key) + '">' +
      '<div class="nm"><b>' + E(nm) + '</b>' + tags + '<small>' + sub +
      (act === 'endo' ? ' · <em>배서 — 바꿀 담보는 ✏️ 에서</em>' : '') +
      (act === 'cancel' ? ' · <em>해지 — 바꾼 뒤에서 빠집니다</em>' : '') + '</small></div>' +
      '<div class="pm">' + prem + '</div>';
    if (isB) {
      var bt = function (a, lb) {
        return '<button class="' + a + (act === a ? ' on' : '') + '" aria-pressed="' + (act === a) + '" onclick="setAct(' + i + ',\'' + a + '\')">' + lb + '</button>'; };
      h += '<div class="bwk-seg" role="group" aria-label="이 계약을 어떻게">' + bt('keep', '유지') + bt('endo', '배서') + bt('cancel', '해지') + '</div>';
    }
    h += '<div class="ed"><button class="bwk-ic" title="팝업으로 고치기 — 상품명 · 보험료 · 담보" onclick="polFold(\'' + E(key) + '\')">✏️<span class="lb">고치기</span></button>' +
      '<button class="bwk-ic del" title="목록에서 빼기" onclick="delPol(\'' + sd + '\',' + i + ')">🗑<span class="lb">빼기</span></button></div>';
    /* 판 X807 — 해지 · 배서를 누르면 <b>빠지는 담보</b>를 그 줄 바로 밑에 (app/ba-cut.js) */
    if (isB && typeof g.bctRow === 'function') h += g.bctRow(p, i);
    return h + '</div>';
  }

  /* ── 빈 곳 — gapState 그대로 (5번) ──
     ★ 기준 금액이 있는 담보만 셉니다 — 기준이 없는 담보(골절 · 생활비 …)까지 「없음」 으로 세면
       77칸 중 50칸이 「없음」 이 되어 고객 앞에서 겁부터 줍니다. 그 전부는 「📋 자동 보장분석」 에 그대로 있습니다.
     ⚠ ✗ △ → 같은 기호는 쓰지 않습니다 — 이 화면의 그림 바꾸개(icoOpen)가 기호를 그림으로 갈아 빈 알약이 됐습니다.
       뜻은 글자(「없음」 · 「적음」)로 나릅니다. 화살표는 CSS 가 그립니다. */
  function have(k, base) {
    var v = typeof g.rankHave === 'function' ? g.rankHave(k, base) : base[k];
    return v > 0 ? v : base[k];
  }
  function gapBox(C) {
    var o = { o: 0, h: 0, x: 0 }, ob = { o: 0, h: 0, x: 0 }, list = [], tot = 0;
    (g.STD || []).forEach(function (gp) {
      gp.rows.forEach(function (r) {
        if (!(g.SSTD[r.k] > 0)) return;
        /* 넓은 담보가 좁은 담보를 덮습니다 — 뇌혈관 2,000 이 있으면 뇌출혈 자리도 찬 것 (rankHave · RANK_UP 그대로).
           안 그러면 뇌혈관을 넣은 분께 「뇌출혈 없음」 이라고 말하게 됩니다 (실제로 그렇게 떴습니다) */
        var hb = have(r.k, C.b), ha = have(r.k, C.a);
        var sb = g.gapState(r.k, hb), sa = g.gapState(r.k, ha);
        tot++; ob[sb]++; o[sa]++;
        if (sa !== 'o') list.push({ gp: gp, r: r, sa: sa, v: ha });
      });
    });
    /* 급한 것부터 — 사건(암·뇌·심장…)에 바로 걸리는 담보 · 아예 없는 것 먼저 · 묶음마다 하나씩 돌아가며 */
    var ev = {};
    (g.EVENTS || []).forEach(function (e) { (e.lump || []).concat(e.day || [], e.month || []).forEach(function (k) { ev[k] = 1; }); });
    list.sort(function (a, b) { return (ev[b.r.k] ? 1 : 0) - (ev[a.r.k] ? 1 : 0) || (a.sa === 'x' ? 0 : 1) - (b.sa === 'x' ? 0 : 1); });
    var seen = {}, first = [], rest = [];
    list.forEach(function (x) { if (seen[x.gp.mid]) rest.push(x); else { seen[x.gp.mid] = 1; first.push(x); } });
    list = first.concat(rest);
    var k = function (cls, lb, b, a) { return '<div class="' + cls + '"><span>' + lb + '</span><b>' + b + '<i class="to">' + a + '</i></b></div>'; };
    var h = '<div class="bwk-gapk">' + k('o', '갖춤', ob.o, o.o) + k('h', '기준보다 적음', ob.h, o.h) + k('x', '없음', ob.x, o.x) + '</div>';
    if (list.length) {
      /* 판 X773 — 8개에서 끊고 「그 밖에 N가지」 로 넘기지 않습니다 — 전부 섭니다 */
      h += '<div class="bwk-gapl">' + list.map(function (x) {
        var sd = g.SSTD[x.r.k];
        return '<span class="' + x.sa + '" data-k="' + E(x.r.k) + '"><b>' + (x.sa === 'x' ? '없음' : '적음') + '</b>' + E(g.SNAME[x.r.k] || x.r.n) +
          '<small>' + (x.sa === 'h' ? (g.man(x.v) + ' / ') : '') + '기준 ' + g.man(sd) + '</small></span>';
      }).join('') + '</div>';
    } else {
      h += '<div class="bwk-ok">기준 금액이 있는 담보는 <b>바꾼 뒤 모두 갖춥니다</b>.</div>';
    }
    return h + '<p class="bwk-fine">기준 금액이 있는 담보 ' + tot + '가지 · 왼쪽 수 = 지금, 오른쪽 = 바꾸면 · 기준 금액은 <b>사내 상담 기준</b>이지 정답이 아닙니다 — 고객 사정에 맞게 고르십시오. 금액 만원.</p>';
  }

  /* ── 오른쪽 — 늘 보이는 결과 ── */
  function resultCard(C) {
    var P = g.premCalc(), D = g.diff(C), T = g.tally(), d = P.monD;
    var h = '<div class="bwk-res" id="bwkRes"><div class="hh">바꾸면 이렇게 됩니다</div>' +
      '<div class="bwk-prem"><div><span>🔵 월 보험료 · 지금</span><b>' + g.fee(P.monB) + '</b></div>' +
      '<div class="ar" aria-hidden="true">→</div>' +
      '<div><span>🟢 바꾸면</span><b class="' + (d > 0 ? 'up' : (d < 0 ? 'dn' : '')) + '">' + g.fee(P.monA) + '</b></div></div>' +
      '<div class="bwk-dl">' + (P.noneB && d !== null ? '지금 넣은 보험이 없어 <b>새로 드는 보험료만</b> — 매달 <b>' + g.fee(P.monA) + '</b>' :   /* 판 X1097 */
        d === null ? '보험료를 다 알지 못해 <b>견주지 않습니다</b>' :
        (d === 0 ? '매달 내는 돈은 <b>그대로</b>' : ('매달 <b>' + g.fee(Math.abs(d)) + '</b> ' + (d > 0 ? '더 냅니다' : '덜 냅니다')))) + '</div>' +
      ((P.noPremB || P.noPremA) ? '<div class="bwk-warn">보험료를 안 적은 계약은 합계에서 뺐습니다 (지금 ' + P.noPremB + '건 · 바꾸면 ' + P.noPremA + '건)</div>' : '') +
      '<div class="bwk-cnt"><div class="up"><b>' + D.gain.length + '</b><span>늘어나는 담보</span></div>' +
      '<div class="' + (D.loss.length ? 'dn' : '') + '"><b>' + D.loss.length + '</b><span>줄어드는 담보</span></div>' +
      '<div><b>' + T.keep + '·' + T.endo + '·' + T.cancel + '</b><span>유지·배서·해지</span></div></div>' +
      (D.loss.length ? '<div class="bwk-warn">줄어드는 담보가 있습니다 — 고객께 <b>먼저</b> 말씀드리십시오. 아래 표 「' + (g.bmkAr ? g.bmkAr('▼') : '▼') + ' 줄어듦」</div>' : '') +
      (typeof g.bctBox === 'function' ? g.bctBox() : '') +   /* 판 X807 — ✂️ 빠지는 담보 · 💯 한장 보험료 비교 */
      '<button class="bwk-go" onclick="go(\'show\')"><span class="t">👤 고객에게 보여주기</span><small>한 장씩 넘기는 보고서</small></button>' +
      /* 판 X827 — 사장님 말씀 2026-12-12 「오른쪽 메뉴에서 중복되는것은 삭제」.
         여기 있던 카톡 정리 · 간단 PPT(🧰 메뉴 맨 앞과 같은 것) · 가로 인쇄 · 엑셀 · 최종 보고서(📤 내보내기로) · 💾 파일로(💾 저장으로)는
         <b>한 자리씩만</b> 둡니다 — 결과 칸에는 숫자 · 빠지는 담보 · 보여주기 · 고객 365일에 담기만. */
      '<div class="bwk-save">' +
      '<button onclick="baSaveToClient()"' + (g.INFRAME ? '' : ' class="out" title="워크스페이스(본 앱) 안에서 여셨을 때만 담깁니다 — 지금은 🧰 메뉴 › 더 보기 › 💾 파일로 저장을 쓰십시오"') + '>💾 고객 365일에 담기</button></div>' +
      '<p class="bwk-fine">보장·보험료는 <b>심사 결과에 따릅니다.</b></p></div>';
    return h;
  }
  function act(ic, t, fn) { return '<button onclick="' + fn + '"><span class="ic">' + ic + '</span>' + t + '</button>'; }

  /* ── 고객 한 줄 ── */
  function whoLine() {
    var w = g.S.who || {};
    var f = function (k, lb, ph, wd, im) {
      return '<label class="bwk-f" style="--w:' + wd + '"><span>' + lb + '</span><input value="' + E(w[k]) + '" placeholder="' + ph + '"' + (im ? ' inputmode="numeric"' : '') +
        ' oninput="setWho(\'' + k + '\',this.value)"></label>'; };
    var h = '<div class="bwk-who">' +
      /* 판 X773 — 고객 정보 칸(whoHtml)이 늘 펴져 있으니 이름 · 나이 · 성별을 여기 <b>또</b> 세우지 않습니다(한 화면에 같은 칸 두 벌) */
      '<span class="lg">🧑 ' + (w.name ? E(w.name) + ' 님' : '고객') + (w.age ? ' <small>' + E(w.age) + '세</small>' : '') + '</span>' +
      '<span class="sp"></span>' +
      /* 판 X943 — 폰에서는 고객 칸(1,900px)이 입력보다 먼저 서서 몇 번을 내려야 제안서에 닿았습니다.
         폰만 <b>한 줄</b>로 적고, 고치기는 팝업 — 접는 칸이 아니라 누르면 뜨는 창입니다(판 X773 「접는 칸 없이」 를 지킵니다) */
      '<span class="bwk-whosum">' + whoSum(w) + '</span>' +
      '<button class="bwk-b bwk-whobtn" onclick="bwkWhoPop()">✏️ 고객 정보</button>' +
      '</div>';
    if (!WHO_POP) h += '<div class="bwk-whofull">' + g.whoHtml() + '</div>';   /* 판 X773 — 늘 펴짐 · 팝업에 떠 있을 때는 한 벌만(같은 칸 두 벌 · 같은 id 두 개) */
    void f; void WHO_OPEN;
    return h;
  }
  function bwkWho() { WHO_OPEN = true; g.render(); }
  /* 판 X943 — 폰 한 줄: 무엇이 적혔는지만 (금액은 man() 한 곳 — 만원을 받습니다 · 4번) */
  function whoSum(w) {
    var a = [];
    if (w.sex) a.push(E(w.sex));
    if (w.retire) a.push('은퇴 ' + E(w.retire) + '세');
    var inc = parseFloat(w.incMan), exp = parseFloat(w.expMan);
    if (inc > 0) a.push('소득 ' + g.man(inc) + '원'); 
    if (exp > 0) a.push('생활비 ' + g.man(exp) + '원');
    if (g.S.fam && g.S.fam.length) a.push('가족 ' + g.S.fam.length + '명');
    return a.length ? a.join(' · ') : '나이 · 소득 · 생활비를 적어 주세요';
  }

  /* ══ ✏️ 고치기 팝업 (판 X943) ══════════════════════════════════════════
     사장님 말씀 (2026-12-15) 「기존 보험, 새로운 보험 수정하는 화면은 팝업을 띄워서 수정할수 있도록 만들고」.
     예전에는 ✏️ 를 누르면 그 줄이 그 자리에서 펴져(편집판 1,000px 남짓) 좌우 두 칸이 위아래로 무너졌습니다.
     ■ 무엇이 열렸나는 <b>S.polOpen 한 곳</b>이 압니다 — 손으로 새로 넣기(addPol) · 옛 화면의 「고치기」 도 그대로 팝업이 됩니다.
     ■ 편집판은 예전 것(polHtml) 그대로 — 담보 칸을 두 벌로 만들지 않습니다 (5번).
     ■ 적는 칸은 그 자리에서 저장(setPol · setCov) — 「다 고쳤어요」 는 닫기일 뿐 잃는 것이 없습니다.
     ■ 닫으면 열린 것을 <b>전부</b> 닫습니다 — 하나 닫았는데 다음 것이 또 뜨면 끝나지 않는 창이 됩니다. */
  var WHO_POP = false, POP_SC = { k: '', t: 0 }, POP_LAST = '';
  function popCur() {
    var o = g.S.polOpen || {}, r = null;
    ['before', 'after'].forEach(function (sd) {
      (g.S[sd] || []).forEach(function (p, i) { var k = p.id || (sd + i); if (!r && o[k]) r = { p: p, sd: sd, i: i, k: k }; });
    });
    return r;
  }
  function popHtml() {
    var x = WHO_POP ? null : popCur(), ttl, sub = '', body, k;
    /* 다시 그리기 직전 — 아직 옛 창이 있으니 보던 자리를 지금 잽니다(굴림 알림을 기다리지 않습니다) */
    var ob = document.getElementById('bwkPopBd'), op = document.getElementById('bwkPop');
    if (ob && op && ob.getAttribute('data-ok') === '1') POP_SC = { k: op.getAttribute('data-k'), t: ob.scrollTop };   /* 자리를 되돌리기 전에 또 그리면 0 을 잡지 않게 */
    if (WHO_POP) { k = 'who'; ttl = '🧑 고객 정보 고치기'; sub = '적는 대로 바로 저장됩니다'; body = g.whoHtml(); }
    else if (x) {
      k = x.k; ttl = x.sd === 'before' ? '① 지금 보험 고치기' : '② 바꾼 뒤 보험 고치기';
      sub = E(x.p.nm || (x.sd === 'before' ? '계약 ' + (x.i + 1) : '새 제안 ' + (x.i + 1))) + (x.p.co ? ' · ' + E(x.p.co) : '');
      /* 담보판은 예전처럼 — 적힌 담보가 있으면 병별 「보장내용」 칩(판 X872)으로 먼저 보이고 「펴기」 로 고칩니다.
         새로 만든 계약(＋ 손으로)은 addPol 이 이미 펴 둡니다. */
      POP_LAST = x.k;
      body = g.polHtml(x.p, x.sd, x.i);
    } else { POP_LAST = ''; return ''; }
    return '<div class="bwk-pop" id="bwkPop" data-k="' + E(k) + '" role="dialog" aria-modal="true" aria-label="' + ttl + '" onmousedown="if(event.target===this)bwkPopClose()">' +
      '<div class="bwk-popbox"><div class="bwk-pophd"><div><b>' + ttl + '</b><small>' + sub + '</small></div>' +
      '<button class="bwk-popx" onclick="bwkPopClose()" aria-label="닫기">✕</button></div>' +
      '<div class="bwk-popbd" id="bwkPopBd">' + body + '</div>' +
      '<div class="bwk-popft"><span>적는 대로 바로 저장되고, 결과도 바로 바뀝니다</span><button class="bwk-popok" onclick="bwkPopClose()">✓ 다 고쳤어요</button></div>' +
      '</div></div>';
  }
  /* 그린 뒤 — 뒤 화면은 안 굴러가게 · 다시 그려도 보던 자리 그대로 */
  function popAfter() {
    var pop = document.getElementById('bwkPop'), bd = document.getElementById('bwkPopBd');
    document.documentElement.classList.toggle('bwk-popon', !!pop);
    if (!pop || !bd) { POP_SC = { k: '', t: 0 }; return; }
    var k = pop.getAttribute('data-k');
    if (POP_SC.k === k) bd.scrollTop = POP_SC.t; else POP_SC = { k: k, t: 0 };
    bd.setAttribute('data-ok', '1');
    bd.onscroll = function () { if (bd.isConnected) POP_SC = { k: k, t: bd.scrollTop }; };   /* 떼어 낸 옛 창은 0 으로 굴러 알림을 보냅니다 — 그건 안 받습니다 */
  }
  function bwkWhoPop() { WHO_POP = true; g.render(); }
  function bwkPopClose() {
    var had = WHO_POP || !!popCur();
    WHO_POP = false; g.S.polOpen = {};
    if (had) { g.save(); g.render(); }
  }   /* 판 X773 — 접지 않습니다(예전 부름이 남아 있어도 펴기만) */

  /* ── 처음 — 할 일 셋만 ── */
  function emptyHtml() {
    /* 판 X781 — 걸음(1 · 2 · 3) 알약은 오른쪽 「🧭 이렇게 쓰세요」 가 맡습니다(한 화면에 두 벌 두지 않음) */
    return '<div class="bwk-hero" id="bwkHero">' +
      '<h2>지금 보험부터 넣으세요 <small>3분이면 한 건이 끝납니다</small></h2>' +
      '<div class="bwk-start">' +
      '<button class="pri" onclick="kbPick()"><span class="ic">📄</span><b>KB 보장분석 PDF 올리기</b><small>한 부만 올리면 계약 · 담보가 그대로 섭니다 (글자 그대로 읽습니다)</small></button>' +
      '<button onclick="addPol(\'before\')"><span class="ic">✍️</span><b>손으로 적기</b><small>상품명 · 보험료 · 담보를 말하듯 한 줄로</small></button>' +
      '<button onclick="doSample()"><span class="ic">👀</span><b>예시로 둘러보기</b><small>견본 고객으로 한 바퀴 — 언제든 지울 수 있습니다</small></button>' +
      '</div>' +
      '<div class="drop" id="kbDrop">여기에 <b>KB 보장분석 PDF 를 끌어다</b> 놓으셔도 됩니다 · 사진 · 캡처는 못 읽습니다</div>' +
      '<div id="kbBox"></div>' +
      '<div class="bwk-hl"><button class="bwk-lnk" onclick="bkGo(\'guide\')">📘 사용방법 보기</button>' +
      '<button class="bwk-lnk" onclick="document.getElementById(\'loadFile\').click()">📂 저장해 둔 파일 불러오기</button></div></div>';
  }

  /* ── 작업대 ── */
  function bwkHtml() {
    var S = g.S;
    /* 판 X781 — 처음(계약 0건)에도 오른쪽 줄이 섭니다: 🧭 이렇게 쓰세요 + 🧰 쓸 수 있는 것 전부 */
    if (!S.before.length && !S.after.length) {
      setTimeout(bwkDockWatch, 0); setTimeout(popAfter, 0);
      return '<div class="bwk"><div class="bwk-grid"><div class="bwk-main">' + (typeof g.bfwBand === 'function' ? g.bfwBand() : '') + whoLine() + emptyHtml() + '</div>' +
        '<aside class="bwk-side">' + guideHtml() + railTools() + '</aside></div>' + popHtml() + '</div>';   /* 판 X795 — 아래 ④ ⑤ 칸 걷음(🧰 메뉴 한 곳) */
    }
    var C = g.calc(), P = g.premCalc();
    var sumB = 0, nB = 0; S.before.forEach(function (p) { var c = g.payCalc(p, 'before'); if (c.prem !== null && !c.done) { sumB += c.prem; nB++; } });
    var sumA = 0, nA = 0; S.after.forEach(function (p) { var c = g.payCalc(p, 'after'); if (c.prem !== null) { sumA += c.prem; nA++; } });
    var h = '<div class="bwk"><div class="bwk-grid"><div class="bwk-main">' + (typeof g.bfwBand === 'function' ? g.bfwBand() : '') + whoLine();   /* 판 X966 — 🧭 따라하기 띠(ba-walk.js) */
    /* 판 X832 — 사장님 말씀 (2026-12-12) 「좌우로 해서 전과 후의 보험이 어떻게 차이나는지까지 … 전후 입력하는 것도 좌우로」.
       🟣 전 · 후 한눈에 판(ba-sig.js — 판 X937 부터 입력 밑), 입력도 <b>좌우</b> — 왼쪽 ① 지금 · 오른쪽 ② 바꾸면.
       계약 하나를 펴서 고칠 때(✏️)는 칸이 넓어야 하니 그때만 위아래로 섭니다. */
    /* 판 X937 — 사장님 말씀 (2026-12-15) 「제안서 전후 입력하는 부분을 맨 위로 올려줘 고객정보 밑에」.
       입력(① 지금 · ② 바꾸면 — 제안서 넣는 곳)이 고객 줄 바로 밑, 🟣 전 · 후 한눈에 판은 그 아래로 내립니다. */
    /* 판 X943 — 고치기가 팝업이라 좌우 두 칸은 무너지지 않습니다(예전에는 펴면 위아래 한 칸으로) */
    h += '<div class="bsg-cols" id="bsgCols">';
    /* ① 지금 보험 */
    h += '<section class="bwk-card" id="bwkHave"><span class="colh">지금</span><div class="hd"><h3><span class="no">1</span>지금 가진 보험 <em>' + S.before.length + '건</em></h3>' +
      '<span class="r"><button class="bwk-b" onclick="kbPick()">📄 KB PDF</button><button class="bwk-b" onclick="addPol(\'before\')">＋ 손으로</button></span></div>' +
      '<p class="hint">계약마다 <b>유지 · 배서 · 해지</b>만 누르세요 — 오른쪽 결과가 바로 바뀝니다. 담보를 고치려면 ✏️</p>' +
      '<div id="kbBox"></div><div class="drop bwk-mini-drop" id="kbDrop">KB PDF 를 여기에 끌어다 놓으셔도 됩니다</div>' +
      (S.before.length ? S.before.map(function (p, i) { return polRow(p, 'before', i); }).join('') :
        '<div class="bwk-none">아직 지금 보험이 없습니다 — 위 「📄 KB PDF」 나 「＋ 손으로」 로 넣으세요.</div>') +
      (nB ? '<div class="bwk-sum">매달 나가는 돈(납입 중 ' + nB + '건) <b>' + g.fee(sumB) + '</b></div>' : '') + '</section>';
    /* ② 새로 넣을 것 */
    h += '<section class="bwk-card" id="bwkNew"><span class="colh">바꾸면</span><div class="hd"><h3><span class="no">2</span>바꾼 뒤 보험 <em>새로 ' + S.after.length + '건</em></h3>' +
      '<span class="r"><button class="bwk-b" onclick="ppPick()" title="여러 개를 한 번에 골라도 됩니다 — 한 표에 나란히 섭니다">📄 제안서 PDF · 사진 (여러 개)</button><button class="bwk-b" onclick="addPol(\'after\')">＋ 손으로</button></span></div>' +
      '<p class="hint">제안서를 올리면 회사 · 상품 · 보험료 · 담보를 읽어 표로 띄웁니다 — 틀린 칸은 고쳐서 넣으세요. 여럿이면 <b>순위</b>가 붙습니다.</p>' +
      '<div id="ppBox"></div>' +
      (typeof g.bsgKeepRows === 'function' ? g.bsgKeepRows() : '') +   /* 판 X832 — 남는 계약(유지 · 배서)을 오른쪽에도 — 누르는 곳은 왼쪽 한 곳 */
      (S.after.length ? S.after.map(function (p, i) { return polRow(p, 'after', i); }).join('') :
        '<div class="bwk-none">새 보험이 없어도 됩니다 — <b>유지 · 배서 · 해지만 눌러도</b> 전 · 후 비교는 나옵니다.</div>') +
      (nA ? '<div class="bwk-sum">새로 더하는 돈 <b>' + g.fee(sumA) + '</b></div>' : '') + '</section></div>';
    if (typeof g.bsgBoard === 'function') h += g.bsgBoard();   /* 판 X937 — 입력 밑으로 */
    /* ③ 빈 곳 */
    h += '<section class="bwk-card" id="bwkGap"><div class="hd"><h3><span class="no">3</span>빈 곳 — 바꾼 뒤에도 모자란 담보</h3>' +
      '<span class="r"><button class="bwk-b" onclick="bkGo(\'fit\')">📋 자동 보장분석 자세히</button></span></div>' + gapBox(C) + '</section>';
    /* 판 X795 — 계약을 넣고 나면 🧰 메뉴가 오른쪽 <b>맨 위</b>(첫 화면 안에 다 보이게) → 🧭 → 결과.
       처음(계약 0건)에는 🧭 이 맨 위 — 무엇부터 할지가 먼저입니다. 결과는 내려가면 아래 띠(bwk-dock)가 따라옵니다 */
    h += '</div><aside class="bwk-side">' + railTools() + guideHtml() + resultCard(C) + '</aside></div>';
    /* 아래 — 전·후 한눈에 표 (ba-mok.js · 숫자 칸은 오른쪽과 겹치므로 접습니다) */
    /* 판 X1197 — 폰에서는 표 대신 한 줄 요약 + ⤢ 크게 보기(같은 표를 팝업으로 · bmkCmpOpen) — 아래 cmpMini 참고 */
    if (typeof g.bmkCmpHtml === 'function') h += '<div class="bwk-cmpw' + (S.before.length || S.after.length ? ' m' : '') + '">' + cmpMini() + g.bmkCmpHtml(false, true) + '</div>';
    /* 판 X773 의 ④ 📚 자료 · ⑤ 📦 내보내기 칸은 판 X795 에서 걷었습니다 — 같은 단추가 「🧰 메뉴」 한 곳에 있습니다 */
    /* 폰 — 손가락 닿는 곳에 결과 한 줄 + 보여주기 */
    var d = P.monD;
    h += '<div class="bwk-dock"><div class="v"><span>월 보험료</span><b>' + g.fee(P.monB) + '<i class="to">' + g.fee(P.monA) + '</i></b>' +
      (d ? '<em class="' + (d > 0 ? 'up' : 'dn') + '">' + (d > 0 ? '+' : '−') + g.fee(Math.abs(d)) + '</em>' : '') + '</div>' +
      '<button onclick="baXlGo(0)" aria-label="엑셀 미리보기">📊</button><button class="pri" onclick="go(\'show\')">👤 보여주기</button></div>';
    setTimeout(bwkDockWatch, 0); setTimeout(popAfter, 0);
    return h + popHtml() + '</div>';   /* 판 X943 — ✏️ 고치기 팝업 */
  }

  /* 판 X781 — 단추 목록은 <b>여기 한 곳</b>. 오른쪽 「🧰 메뉴」 가 이 목록을 그립니다 (5번)
     🧹 판 X795 — 사장님 말씀 2026-12-09 「보장분석 맨밑에 5번인가 6번 오른쪽 메뉴에다가 칸 조절해서 한번에 선택할수 있도록 도와줘
        어디있는지 찾기가 어려워, 또는 맨 상단에, 메뉴를 깔끔하게 일괄정리해줘」
     → 맨 밑 ④ 📚 상담 자료 · ⑤ 📦 내보내기 · 저장 · 화면 두 칸을 걷고(같은 단추가 오른쪽과 두 곳에 있었음),
       오른쪽 위(좁은 화면에서는 맨 위) 「🧰 메뉴」 한 판에 다섯 묶음 · 작은 칸으로 <b>한눈에</b> 모읍니다.
       묶음 = 하는 일 — 🧠 두뇌 · 요약 / 📚 상담 자료 / 📤 내보내기 / 💾 저장 / 🔧 손보기 · 화면. 지운 기능 없음.
     줄 = [그림, 이름, 하는 일, 부름, 칸에 쓰는 짧은 이름] — 긴 이름 · 하는 일은 칸 위에 손을 올리면 뜹니다(title) */
  /* 판 X818 — 사장님 말씀 (2026-12-11) 「메뉴가 너무 복잡해 !」
     자주 쓰는 <b>여섯</b>만 크게 앞에 두고, 나머지는 「🗂 더 보기」 를 눌러야 섭니다. 지운 기능은 없습니다.
     단추 목록은 이 한 곳(top · tools) — 앞 여섯을 뒤에 또 세우지 않습니다 (5번)
     판 X827 — 사장님 말씀 (2026-12-12) 「오른쪽 메뉴에서 중복되는것은 삭제」 — ▶️ 보여주기는 결과 칸의 큰 단추 하나로, 앞은 <b>다섯</b> · 판 X830 — 📋 빠진 보장은 ✂️ 상자의 따라가기 하나로, 앞은 <b>넷</b> */
  function topTools() {
    return [
      ['🧠', '윤시현의 두뇌 · 이 고객 읽기', '고를 것 없이 — 이 고객 상황 · 보험 · 방향 · 화법을 풀어 줍니다', 'baParentSub(\'bapd:brain\')', '윤시현의 두뇌'],
      /* 판 X830 — 「빠진 보장 → 보험료 비교」 는 결과 칸 ✂️ 상자의 큰 단추 하나로(따라가기) — 여기 두면 두 벌 */
      /* 판 X966 — 💬 카톡 정리 · 📱 카톡 한 장 · 📄 A4 보고서 · 📚 최종 보고서 · 🖨 가로 인쇄 · 📊 엑셀을 「📤 고객에게 보내기」 한 창으로(ba-send.js).
         신입이 「무엇을 보내야 하나」 를 단추 여섯 앞에서 고르지 않게 — 그 창이 <b>언제 쓰는지</b>와 함께 고르게 합니다 */
      ['📤', '고객에게 보내기 — 카톡 · 종이 · 엑셀', '카톡 정리 · 카톡 그림 · A4 보고서 · 최종 보고서 · 가로 인쇄 · 엑셀을 한 창에서', 'bsdOpen()', '고객에게 보내기'],
      ['🎬', '간단 PPT — 핵심만', '묻는 말 하나 · 답 하나씩 · 발표자 보기', 'bltOpen()', '간단 PPT'],
      ['📸', '비대면 상담자료', '사진 + 보낼 멘트 한 카드 · 카톡으로', 'baParentGo(\'utphoto\')', '비대면 상담자료'],
      /* 🩺 판 X1115 — 사장님 말씀 (2026-12-21) 「알릴의무/보험금찾아줌/예외질환을 … 오른쪽 메뉴칸에다가 넣어줘」.
         이 화면을 떠나지 않고 <b>이 안 칸</b>에서 엽니다(ba-pd.js 의 BA_IN 한 표 · baSubOpen) — 적던 고객 · 보험은 그대로 */
      ['🩺', '알릴의무 — 고지 · 가입 경로', '병력 · 투약을 넣으면 알릴 것 · 가입 길까지', 'baParentSub(\'med_disclosure\')', '알릴의무'],
      ['💰', '보험금 찾아줌 — 숨은 보험금', '미청구 · 휴면 보험금 조회', 'baParentSub(\'ref_hidden\')', '보험금 찾아줌'],
      ['⚠️', '예외질환 인수확인', '질환 · 상황을 넣으면 인수 가능성 · 고지 포인트', 'baParentSub(\'ref_underwrite\')', '예외질환']];
  }
  function tools() {
    /* 판 X807 — 걷은 칸(off: 두뇌 · 말하기 · 연령대별 기준)은 빼고 · 판 X818 — 📸 은 앞 여섯으로 */
    var doc = [
      ['📄', 'AI 제안서 요약', '제안서 → 설명자료 · 대본', 'baParentSub(\'bapd:sum\')', '제안서 요약'],
      ['💬', '카카오톡용 요약', '제안서마다 카톡 한 통', 'baParentSub(\'bapd:kakao\')', '카톡 요약']].concat(
      (g.BK_SHELF || []).filter(function (x) { return !x.off; }).map(function (x) { return [x.ic, E(x.t), E(x.sub), 'bkGo(\'' + x.k + '\')', E(String(x.t).replace(/^윤시현의 /, ''))]; }), [
      ['📋', '읽은 값 표로', 'KB PDF 에서 읽은 원문과 나란히', 'showPanel(\'raw\')', '읽은 값 표'],
      ['💰', '납입내역', '낸 돈 · 앞으로 낼 돈 · 계약별', 'showPanel(\'pay\')']]);
    return [
      { k: 'doc', h: '📚 자료 · 요약', items: doc },
      { k: 'out', h: '🖨 그 밖에 뽑을 것', items: [
        /* 판 X827 — 엑셀은 하나: 미리보기 안에 「실명으로 다시 보기」 가 있습니다. 가로 인쇄 · 최종 보고서는 결과 칸에서 이리로 */
        /* 판 X966 — 엑셀 · 가로 인쇄 · 최종 보고서는 「📤 고객에게 보내기」 창으로 옮겼습니다(앞 넷의 둘째 칸) — 여기 또 두면 두 벌 */
        ['🖨', '담보별 분리자료', '묶음마다 한 장 · 직접 그린 도해 · A4', 'baArtGo(0)', '담보별 자료'],
        ['📋', '가입설계 요청서', '정한 것을 요청서 한 장으로', 'go(\'req\')', '설계 요청서'],
        ['🖨', '이 화면 인쇄 · PDF', '만들기 칸 전부', 'window.print()', '인쇄 · PDF']] },
      /* 판 X1115 — 「🛡 보장분석」 묶음(도구)에서 걷은 셋 — 지우지 않고 여기로 (index.html HUB_MAP.an_hub) */
      { k: 'more', h: '🔎 다른 보장분석 화면', items: [
        ['🧩', '보험추천 · 가족 한 장', '빈칸마다 이번 달 상품 · 우리 기준 조합 근거서 · 약관 원문', 'baParentGo(\'reco\')', '보험추천'],
        ['📊', '제안서 비교', '여러 보험사 제안서의 담보 · 보험료를 한눈에', 'baParentGo(\'compare\')', '제안서 비교'],
        ['🧭', '보험 해석 — 가이드 상담', '첫 목표에 맞춰 무엇을 · 왜 물을지', 'baParentGo(\'interpret\')', '보험 해석']] },
      { k: 'save', h: '💾 저장 · 불러오기', items: [
        ['💾', '파일로 저장', '이 기기에 .json', 'doSave()'],
        ['📂', '불러오기', '저장해 둔 .json', 'document.getElementById(\'loadFile\').click()'],
        ['👀', '예시 채우기', '견본 고객으로 덮어씁니다', 'doSample()'],
        ['🧹', '전부 지우기', '되돌릴 수 없습니다', 'doReset()']] },
      { k: 'view', h: '🔧 손보기 · 화면', items: [
        /* 판 X826 — 🎨 테마 바꾸기는 걷었습니다(옷은 한 벌)
           판 X827 — 같은 예전 화면으로 가는 단추 셋(③ 걸음 · ② 걸음 · 처음)을 둘로: 담보 고치기 · 예전 화면 */
        ['✏️', '담보 한 칸씩 고치기 · 보험료 · 표준표', '예전 「③ 바꿀 것」 걸음', 'bwkPro(3)', '담보 고치기'],
        ['🔧', '자세히 — 예전 네 걸음 화면', '① 고객 ② 지금 보험(숨은 보험금) ③ 바꿀 것 ④ 보여주기', 'bwkSet(\'pro\')', '예전 화면']].filter(Boolean) }];
  }

  /* ── 📋 폰 · 전·후 한눈에 한 줄 (판 X1197) ─────────────────────────────
     사장님 말씀 (2026-12-25) 「폰 화면 더 줄이기 해줘」 — 판 X1172 뒤에도 폰에서 「📋 전 · 후 한눈에」 표가 약 2,000px 였고,
     위 「이럴 때 얼마가 나오나요」(📊 전·후 판)와 같은 담보를 한 번 더 세웁니다. 그 자리를 <b>한 줄 + ⤢ 크게 보기</b> 로 바꿉니다.
     ★ 숨기는 것이 아닙니다 — 누르면 <b>같은 표 전부</b>(bmkCmpOpen · 거르기 · 엑셀 미리보기까지)가 한 화면으로 뜹니다.
       세는 곳은 bmkData 한 곳 — 여기서 다시 세지 않습니다 (5번). 컴퓨터 · 인쇄 · 고객에게 보여주기는 표 그대로입니다.
     지키는 자: check-bwkphone [7] */
  function cmpMini() {
    var S = g.S; if (!(S.before.length || S.after.length) || typeof g.bmkData !== 'function') return '';
    var c = g.bmkData().cnt;
    return '<div class="bwk-cmpm"><div class="t"><b>📋 전 · 후 한눈에</b><span>바뀐 담보 ' + c.chg + '가지 — ' + g.bmkAr('▲') + ' 늘어남 ' + c.up + ' · ' + g.bmkAr('▼') + ' 줄어듦 ' + c.dn + '</span></div>' +
      '<button type="button" class="bwk-b pri" onclick="bmkCmpOpen()">⤢ 크게 보기</button></div>';
  }

  /* ── 🧭 지금 어디까지 했나 — <b>여기 한 곳</b>에서만 셉니다 (5번 · 「지금 됐나」 를 두 곳에서 따로 세지 않는다) ──
     판 X966 — 사장님 말씀 (2026-12-16) 「신입 입장에서 사용해도 되게 편리한거지?」 → 「응 해보자」.
     오른쪽 「🧭 이렇게 쓰세요」 목록과 위 「따라하기」 띠(ba-walk.js)가 <b>둘 다 이것을</b> 읽습니다.
     ⚠ 예전에는 「유지 · 배서 · 해지를 눌렀나」 를 p.act 가 있나로 봤는데, act 는 처음부터 'keep' 이라
       계약만 넣으면 늘 ✓ 였습니다(신입이 아무것도 안 골라도 「다 했다」). 이제 해지 · 배서가 하나라도 있거나
       「다 유지예요」 를 눌렀을 때만 ✓ 입니다. 손으로 넘긴 걸음은 그 고객 자료(S.flow)에 남습니다. */
  function bwkFlow() {
    var S = g.S, nb = S.before.length, na = S.after.length, F = S.flow || {};
    var cut = S.before.some(function (p) { return p.act === 'cancel' || p.act === 'endo'; });
    var W = typeof g.bctWho === 'function' ? g.bctWho() : { age: null, sex: '' };
    /* ④ 빠진 보장 — 빠지는 것이 없거나 한장비교에 견줄 담보가 없으면 저절로 넘어갑니다.
       받았는지는 ✂️ 상자 · 📄 채우면 자료가 쓰는 그 물음(bflGot)을 그대로 씁니다 */
    var gap = '', gapN = 0, gapC = 0;
    if (nb && !cut) gap = 'none';
    else if (nb) {
      try {
        var X = g.bctAll(); gapN = X.ks.length; gapC = X.ks.length ? g.bctNeeds(X.keys).n : 0;
        if (!X.ks.length || !gapC) gap = 'none';
        else {
          var a = g.bflGot('pick', g.bctNeeds(g.bctLostOf('pick')).sig), b = g.bflGot('fill', g.bflPlan().nd.sig);
          gap = (a.ok || b.ok) ? 'got' : (a.wait || b.wait ? 'wait' : '');
        }
      } catch (e) { gap = ''; }
    }
    var st = [
      { n: 1, t: '지금 보험 넣기', how: 'KB 보장분석 PDF 한 부 — 없으면 「손으로 적기」', to: nb ? 'bwkHave' : 'bwkHero', done: nb > 0 },
      { n: 2, t: '계약마다 유지 · 배서 · 해지', how: '해지를 누르면 빠지는 담보가 그 계약 밑에 바로 뜹니다', to: 'bwkHave', done: nb > 0 && (cut || !!F[2]) },
      { n: 3, t: '새 보험 더하기', how: '제안서 PDF · 사진 — 없으면 건너뛰어도 됩니다', to: 'bwkNew', done: na > 0 || !!F[3], skip: !na && !!F[3] },
      /* ② 를 정하기 전에는 ④ 가 「빠지는 것 없음」 으로 먼저 ✓ 되지 않게 — 해지를 아직 안 눌렀을 뿐입니다 */
      { n: 4, t: '빠진 보장 → 보험료 비교', how: '빠지는 담보를 지금 얼마면 다시 채우나', to: 'bwkRes', done: nb > 0 && (cut || !!F[2]) && (gap === 'none' || gap === 'got' || !!F[4]), auto: gap === 'none' },
      { n: 5, t: '고객에게 보여 드리고 보내기', how: '한 장씩 보여 드리고 → 카톡 · 종이로 남기기', to: 'bwkRes', done: !!F[5] }];
    var cur = 0; st.forEach(function (x) { if (!cur && !x.done) cur = x.n; });
    return { st: st, cur: cur, nb: nb, na: na, cut: cut, gap: gap, gapN: gapN, gapC: gapC, age: W.age, sex: W.sex };
  }
  /* 걸음을 손으로 넘기기 · 되돌리기 — 그 고객 자료에 남습니다 */
  function bwkFlowMark(n, on) {
    var S = g.S; S.flow = S.flow || {};
    if (on === false) delete S.flow[n]; else S.flow[n] = 1;
    g.save(); g.render();
  }
  /* ── 오른쪽 줄 ① 🧭 이렇게 쓰세요 — 다섯 걸음 지도. 누르면 위 「따라하기」 띠가 그 걸음을 펴고 그 자리로 갑니다 ── */
  function guideHtml() {
    var Fw = bwkFlow(), cur = Fw.cur;
    var li = function (x) {
      var lock = !Fw.nb && x.n > 1, cls = x.n === cur ? 'now' : (lock ? 'lock' : (x.done ? 'done' : ''));
      var fn = typeof g.bfwSel === 'function' ? 'bfwSel(' + x.n + ',1)' : (lock ? 'bwkTo(\'bwkHero\')' : 'bwkTo(\'' + x.to + '\')');
      return '<li class="' + cls + '"><button onclick="' + fn + '"' + (lock ? ' title="① 지금 보험을 넣으면 열립니다"' : '') + '>' +
        '<span class="n">' + (cls === 'done' ? '' : x.n) + '</span><span class="tx"><b>' + x.t + (x.skip ? ' <i class="sk">건너뜀</i>' : '') + (x.auto && x.done ? ' <i class="sk">' + (Fw.cut ? '견줄 담보 없음' : '해지 · 배서 없음') + '</i>' : '') + '</b><small>' + x.how + '</small></span>' +
        (x.n === cur ? '<em>지금 할 일</em>' : '') + '</button></li>'; };
    return '<section class="bwk-gd" id="bwkGuide"><div class="hh">🧭 이렇게 쓰세요 <small>위에서부터 차례로 · 누르면 위 따라하기 띠가 그 걸음을 알려 줍니다</small></div><ol>' +
      Fw.st.map(li).join('') +
      '</ol>' + (cur ? '' : '<p class="bwk-gdn bwk-gdk">🎉 다섯 걸음을 다 했습니다.</p>') +
      '<p class="bwk-gdn">고객 정보(나이 · 은퇴 · 소득 · 연금)는 아무 때나 — 맨 위 고객 칸. 나이 · 성별은 ④ 보험료 비교에 꼭 필요합니다.</p></section>';
  }
  /* ── 오른쪽 줄 ② 🧰 메뉴 — 판 X818: 자주 쓰는 여섯(큰 칸 두 줄씩) + 「🗂 더 보기」(누르면 나머지 · 묶음마다 색) ── */
  var BWK_MORE = false;
  function railBtn(x, big) {
    return '<button onclick="bwkClose();' + x[3] + '" title="' + x[1] + (x[2] ? ' — ' + x[2] : '') + '"><span class="ic">' + x[0] + '</span><b>' + (x[4] || x[1]) + '</b>' + (big && x[2] ? '<small>' + x[2] + '</small>' : '') + '</button>';
  }
  function railTools() {
    var T = tools(), n = 0; T.forEach(function (gp) { n += gp.items.length; });
    return '<section class="bwk-rt" id="bwkRail"><div class="hh">🧰 메뉴 <small>자주 쓰는 넷 — 나머지는 아래 「더 보기」</small></div>' +
      '<div class="bwk-rtop" id="bwkRail_top">' + topTools().map(function (x) { return railBtn(x, 1); }).join('') + '</div>' +
      '<button class="bwk-rmb" id="bwkRailMore" aria-expanded="' + BWK_MORE + '" onclick="bwkMore()">🗂 ' + (BWK_MORE ? '더 보기 닫기' : '더 보기 — 자료 · 내보내기 · 저장 · 손보기 ' + n + '가지') + '</button>' +
      '<div class="bwk-rmore" id="bwkRailRest"' + (BWK_MORE ? '' : ' hidden') + '>' +
      T.map(function (gp) {
        return '<div class="bwk-rth g-' + gp.k + '" id="bwkRail_' + gp.k + '">' + gp.h + '</div><div class="bwk-rtg g-' + gp.k + '">' + gp.items.map(function (x) { return railBtn(x); }).join('') + '</div>'; }).join('') + '</div></section>';
  }
  function bwkMore(on) {
    BWK_MORE = on === undefined ? !BWK_MORE : !!on;
    var r = document.getElementById('bwkRail'); if (r) r.outerHTML = railTools();
  }
  /* 그 자리로 부드럽게 — 위 도구 띠(붙박이) 밑으로 섭니다(scroll-margin-top) */
  function bwkTo(id) { var e = document.getElementById(id); if (e) e.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  /* 컴퓨터에서 결과 칸이 위로 지나가면 아래에 결과 한 줄(폰의 띠와 같은 것)을 붙입니다 — 결과를 늘 보며 고르게 */
  var DOCK_IO = null, DOCK_LAST = null, DOCK_ON = 0;
  function bwkDockSet() {
    var e = DOCK_LAST; if (!DOCK_IO || !e || !document.body.classList.contains('bwk-on')) return;
    var hid = !e.isIntersecting || e.intersectionRatio < 0.98;   /* 반쯤 잘려 숫자가 안 읽히면 「안 보임」 */
    document.body.classList.toggle('bwk-resoff', hid && (e.boundingClientRect.top < 0 || (window.scrollY || 0) > 40));
  }
  function bwkDockWatch() {
    if (DOCK_IO) { try { DOCK_IO.disconnect(); } catch (e) {} DOCK_IO = null; }
    try { document.body.classList.remove('bwk-resoff'); } catch (e) {}
    /* 판 X885 — 오른쪽 줄이 따라오면(sticky) 결과 칸은 위로 안 지나가고 <b>그 줄 아래에 잘려</b> 숨습니다.
       그래서 「결과 칸 전체」 대신 <b>월 보험료 숫자 줄</b>(.bwk-prem)이 보이나를 봅니다 — 위로 지나갔든, 줄 안에서 잘렸든
       숫자가 (반쯤 잘려서라도) 안 보이면 아래 결과 띠를 붙입니다. 맨 위(안 내린 때)에는 붙이지 않습니다 — 전과 같습니다. */
    var r = document.querySelector('#bwkRes .bwk-prem') || document.getElementById('bwkRes');
    if (!r || typeof IntersectionObserver !== 'function') return;
    DOCK_LAST = null;
    DOCK_IO = new IntersectionObserver(function (es) { DOCK_LAST = es[es.length - 1]; bwkDockSet(); }, { threshold: [0, 0.98, 1] });
    DOCK_IO.observe(r);
    if (!DOCK_ON) { DOCK_ON = 1; window.addEventListener('scroll', bwkDockSet, { passive: true }); }
  }
  /* 예전 부름(bwkSheet) — 서랍을 여는 대신 그 칸으로 부드럽게 갑니다 */
  function bwkSheet(kind) {
    bwkClose(); if (!BWK_MORE) bwkMore(true);   /* 판 X818 — 묶음은 「더 보기」 안이라 먼저 폅니다 */
    var e = document.getElementById(kind === 'doc' ? 'bwkRail_doc' : 'bwkRail_out');   /* 판 X795 — 어느 화면이든 🧰 메뉴의 그 묶음 */
    if (e) e.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function bwkClose() { var x = document.getElementById('bwkSh'); if (x) x.remove(); }
  /* 예전 화면의 그 걸음으로 — 「자세히」 로 바꾸고 그 걸음을 엽니다 */
  function bwkPro(n) {
    try { localStorage.setItem(LSK, 'pro'); } catch (e) {}
    g.BA_UI = 'pro';
    if (typeof g.bsGo === 'function') g.bsGo(n); else g.render();
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { bwkClose(); if (document.getElementById('bwkPop')) bwkPopClose(); } });   /* 판 X943 — Esc 로 팝업도 닫힘 */

  var CSS = [
    /* 🙋 판 X823 — ★★ <b>말풍선은 여기서도 섭니다.</b> 사장님 말씀 2026-12-11
       「지금 이 부분이 <b>다른걸 누르면 사라지는데</b>, <b>절대 안 사라지게</b> 고정값으로 만들어」.
       재어 보니 말풍선은 예전 네 걸음 · 보여주기 · 요청서 · 자료 패널 · 한 장씩 넘기기에서
       모두 서는데 <b>여기(작업대)에서만</b> 이 줄이 숨기고 있었습니다. 띠는 이미 붙박이라
       내려도 그 자리에 섭니다 — 뺄 것은 이 한 자리뿐이었습니다.
       ⚠ 걸음 띠(#bsSteps)·단추 묶음(#baGrp)·자료 띠(#baDocBar)는 <b>그대로 숨깁니다</b> —
         작업대가 그 일을 제 판에서 하므로 두 벌이 됩니다 (5번). 말풍선만 뺍니다. */
    'body.bwk-on #bsSteps,body.bwk-on #baGrp,body.bwk-on #baDocBar{display:none!important}',
    /* 작업대 띠는 한 줄이라 말풍선이 <b>옆에 나란히</b> 섭니다.
       ★★ <b>한 줄로 접어 세웁니다.</b> 처음엔 안 접고 세웠더니 말풍선이 <b>154px</b> 이 되어
         띠가 50px → <b>174px</b> 로 부풀었고, 그 바람에 따라하기 띠의 「묻기」 줄이
         y324 → <b>y447</b> 로 내려가 <b>자비스 띠(아래 520px)에 가려</b> 눌리지 않았습니다
         — <code>check-bmask</code> 가 그 자리에서 울었습니다(클릭 30초 시간 끊김).
         말풍선은 <b>그대로 서 있고</b>(사장님 말씀) 글만 한 줄로 접습니다 (6번 — 눌리는
         자리를 가리지 않습니다). 되돌리려면 이 줄을 빼 보십시오 — 다시 울립니다. */
    'body.bwk-on .bar .bm{flex:1 1 auto;margin:0 0 0 6px;min-width:0;align-items:center}',
    'body.bwk-on .bar .bm .bm-b{padding:6px 10px}',
    /* ★ 말풍선 속 <b>묻기 줄은 여기서 뺍니다</b> — 따라하기 띠(#bfwBand)에 이미
       한 줄이 서 있어 두 벌이 됩니다 (5번). 그 90px 이 띠를 부풀려 「묻기」 를
       자비스 띠 밑으로 밀어 넣던 장본인입니다. 묻는 길은 그대로 있습니다 (6번). */
    'body.bwk-on .bar .bm .bm-ask{display:none}',
    'body.bwk-on .bar .bm .bm-n{display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}',
    /* 📱 ★★ <b>폰에서는 한 줄로</b> 세웁니다 — 두 줄짜리를 그대로 두면 띠가 166px 이 되어
       🧰 메뉴가 맨 위에서 182px 로 밀립니다([8-7] 이 재는 자리 · 사장님 말씀 2026-12-11
       「메뉴가 너무 …」 · 판 X818). <b>두 말씀을 다 지킵니다</b> — 말풍선은 안 사라지고,
       메뉴도 맨 위에 그대로입니다. 「그다음 →」 줄은 넓은 화면과 다른 모든 화면에서
       여전히 섭니다 (6번 — 길을 지우지 않습니다). */
    '@media(max-width:899px){body.bwk-on .bar .bm .bm-x{display:none}}',
    '.bwk{--bk-ok:#0E7C4A;--bk-endo:#9A5B13;--bk-no:#C2410C;--bk-bad:#D92D20;max-width:1320px;margin:0 auto;padding-bottom:24px}',
    '.bwk button{font:inherit;cursor:pointer}',
    '.bwk-who{display:flex;align-items:flex-end;gap:10px;flex-wrap:wrap;background:#fff;border:1px solid var(--e-line,#E5E8EB);border-radius:var(--r1,16px);padding:12px 16px;margin:0 0 14px}',
    '.bwk-who .lg{font-weight:800;font-size:17px;color:var(--e-ink,#191F28);align-self:center}.bwk-who .lg small{font-size:14px;color:var(--e-sub,#4E5968);font-weight:700;margin-left:4px}',
    '.bwk-who .sp{flex:1}',
    '.bwk-f{display:flex;flex-direction:column;gap:3px;width:var(--w)}.bwk-f span{font-size:12px;color:var(--e-sub,#4E5968);font-weight:700}',
    '.bwk-f input,.bwk-f select{min-height:44px;padding:8px 10px;border:1px solid var(--e-line,#E5E8EB);border-radius:10px;font:inherit;font-size:15px;background:#fff;width:100%;box-sizing:border-box}',
    '.bwk-f input::placeholder{color:#B0B8C1}',
    '.bwk-lnk{appearance:none;background:none;border:0;color:var(--e-ora,#5025FF);font-weight:700;min-height:44px;padding:0 6px}',
    '.bwk-tb{white-space:nowrap;appearance:none;min-height:44px;padding:0 16px;border-radius:12px;border:1px solid var(--e-line,#E5E8EB);background:#fff;color:var(--e-ink,#191F28);font-weight:800}',
    '.bwk-tb:hover,.bwk-b:hover{border-color:var(--e-ora,#5025FF);color:var(--e-ora,#5025FF)}',
    '.bwk-whofull{margin:-6px 0 14px}',
    '.bwk-grid{display:grid;grid-template-columns:minmax(0,1fr) 380px;gap:16px;align-items:start}',
    '.bwk-side{display:flex;flex-direction:column;gap:14px;min-width:0}',   /* 판 X781 — 붙박이 대신 🧭 · 결과 · 🧰 를 맨 위부터 차례로(아래 결과 띠가 따라옴) */
    /* 판 X885 — 사장님 말씀 2026-12-14 「오른쪽 메뉴 부터 하단 메뉴는 드래그해서 내리더라도 따라오도록 만들어」.
       왼쪽(계약 적는 칸)을 길게 내려도 오른쪽 줄(🧰 메뉴 → 🧭 → 결과)이 <b>위 띠 바로 밑에 붙어 따라옵니다</b>.
       오른쪽 줄이 화면보다 길면 <b>그 줄 안에서만</b> 내려 봅니다(max-height + 안쪽 스크롤) — 아래 칸이 잘려 못 닿는 일이 없게.
       ● 넓은 화면(두 칸)에서만 — 좁으면 오른쪽 줄이 왼쪽 위로 올라가(display:contents) 따라올 자리가 없습니다.
       ● screen 에서만 — 인쇄에 max-height 가 걸리면 종이에서 잘립니다.
       ● 위 띠 높이는 숫자로 적지 않고 bkBarH() 가 잰 --barh 를 씁니다. */
    '@media screen and (min-width:1081px){.bwk-side{position:sticky;top:calc(var(--barh,64px) + 12px);max-height:calc(100vh - var(--barh,64px) - 24px);overflow-y:auto;scrollbar-width:thin;border-radius:var(--r1,16px)}}',
    '.bwk-card{background:#fff;border:1px solid var(--e-line,#E5E8EB);border-radius:var(--r1,16px);padding:16px 18px;margin-bottom:14px}',
    '.bwk-card .hd{display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
    '.bwk-card h3{margin:0;font-size:18px;font-weight:800;color:var(--e-ink,#191F28);display:flex;align-items:center;gap:8px}',
    '.bwk-card h3 em{font-style:normal;color:var(--e-sub,#4E5968);font-size:14px;font-weight:700}',
    '.bwk-card .no{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--e-ora,#5025FF);color:#fff;font-size:14px}',
    '.bwk-card .hd .r{margin-left:auto;display:flex;gap:6px;flex-wrap:wrap}',
    '.bwk-b{appearance:none;min-height:44px;padding:0 14px;border-radius:10px;border:1px solid var(--e-line,#E5E8EB);background:#fff;color:var(--e-ink,#191F28);font-weight:700;font-size:14px}',
    '.bwk-card .hint{margin:8px 0 10px;color:var(--e-sub,#4E5968);font-size:14px;line-height:1.55}',
    '.bwk-card #kbDrop:not(.on){display:none}',
    '.bwk-row{display:grid;grid-template-columns:minmax(0,1fr) auto auto auto;gap:10px;align-items:center;padding:10px 10px 10px 14px;border:1px solid var(--e-line,#E5E8EB);border-left:6px solid var(--bk-ok);border-radius:12px;margin-bottom:8px;background:#fff}',
    '.bwk-row.endo{border-left-color:var(--bk-endo);background:#FFFAF2}.bwk-row.cancel{border-left-color:var(--bk-bad);background:#FBF6F6}.bwk-row.new{border-left-color:var(--e-ora,#5025FF)}',
    '.bwk-row.cancel .nm b,.bwk-row.cancel .pm{text-decoration:line-through;color:var(--e-mute,#6B7684)}',
    '.bwk-row .nm{min-width:0}.bwk-row .nm b{font-size:15px;color:var(--e-ink,#191F28);margin-right:6px}',
    '.bwk-row .nm small{display:block;color:var(--e-sub,#4E5968);font-size:13px;margin-top:2px}.bwk-row .nm em{font-style:normal;font-weight:700;color:var(--bk-endo)}.bwk-row.cancel .nm em{color:var(--bk-bad)}',
    '.bwk-row .pm{font-size:14px;color:var(--e-ink,#191F28);white-space:nowrap;text-align:right}.bwk-row .pm .ar{color:var(--e-mute,#6B7684)}',
    '.mt{color:var(--e-mute,#6B7684)}',
    '.bwk-tag{display:inline-block;font-size:12px;font-weight:700;padding:2px 7px;border-radius:999px;background:var(--e-tint,#F2EEFF);color:var(--e-ora,#5025FF);margin-right:4px;vertical-align:1px}.bwk-tag.dn{background:#EEF1F4;color:#4E5968}',
    '.bwk-seg{display:inline-flex;border:1px solid var(--e-line,#E5E8EB);border-radius:12px;overflow:hidden;background:#F7F8FA}',
    '.bwk-seg button{appearance:none;border:0;background:transparent;min-height:44px;min-width:56px;padding:0 12px;font-weight:800;font-size:14px;color:var(--e-sub,#4E5968)}',
    '.bwk-seg button+button{border-left:1px solid var(--e-line,#E5E8EB)}',
    '.bwk-seg button.keep.on{background:var(--bk-ok);color:#fff}.bwk-seg button.endo.on{background:var(--bk-endo);color:#fff}.bwk-seg button.cancel.on{background:var(--bk-bad);color:#fff}',
    '.bwk-row .ed{display:flex;gap:4px}',
    '.bwk-ic{appearance:none;border:1px solid var(--e-line,#E5E8EB);background:#fff;border-radius:10px;min-height:44px;min-width:44px;padding:0 10px;display:inline-flex;align-items:center;gap:4px;font-size:13px;font-weight:700;color:var(--e-sub,#4E5968)}',
    '.bwk-ic.del:hover{border-color:var(--bk-bad);color:var(--bk-bad)}',
    /* 판 X943 — ✏️ 고치기 팝업 · 폰 고객 한 줄 */
    '.bwk-pop{position:fixed;inset:0;z-index:9000;background:rgba(25,31,40,.45);display:flex;align-items:center;justify-content:center;padding:24px}',
    '.bwk-popbox{background:#fff;border-radius:18px;width:min(920px,100%);max-height:calc(100vh - 48px);display:flex;flex-direction:column;box-shadow:0 20px 60px rgba(0,0,0,.25);overflow:hidden}',
    '.bwk-pophd{display:flex;align-items:center;gap:12px;padding:16px 18px;border-bottom:1px solid var(--e-line,#E5E8EB)}.bwk-pophd>div{flex:1;min-width:0}',
    '.bwk-pophd b{display:block;font-size:18px;color:var(--e-ink,#191F28)}.bwk-pophd small{display:block;font-size:13px;color:var(--e-sub,#4E5968);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.bwk-popx{appearance:none;border:0;background:#F2F4F6;border-radius:12px;min-width:44px;min-height:44px;font-size:18px;cursor:pointer}',
    '.bwk-popbd{flex:1;overflow:auto;padding:14px 18px;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}',
    '.bwk-popbd .pol{margin:0;border:0;box-shadow:none}.bwk-popbd .pol>.ph .pcar{display:none}.bwk-popbd .pol>.ph b{pointer-events:none}',
    '.bwk-popbd .jb-who,body.bwk-on .bwk-popbd .card.jb-who{margin:0;border:0!important;box-shadow:none!important;padding:0;background:none}',
    '.bwk-popft{display:flex;align-items:center;gap:12px;padding:12px 18px;border-top:1px solid var(--e-line,#E5E8EB);background:#FAFBFC}.bwk-popft span{flex:1;font-size:13px;color:var(--e-sub,#4E5968)}',
    '.bwk-popok{appearance:none;border:0;background:var(--bsg-pu,#5025FF);color:#fff;font-weight:700;font-size:15px;border-radius:12px;min-height:46px;padding:0 20px;cursor:pointer}',
    'html.bwk-popon,html.bwk-popon body{overflow:hidden}',
    '.bwk-whosum,.bwk-whobtn{display:none}',
    '@media (max-width:640px){.bwk-whofull{display:none}.bwk-whosum{display:block;flex:1 1 100%;font-size:13px;color:var(--e-sub,#4E5968)}.bwk-whobtn{display:inline-flex;flex:1 1 100%;justify-content:center;align-items:center;min-height:48px}',
    ' .bwk-pop{padding:0;align-items:stretch}.bwk-popbox{border-radius:0;max-height:none;height:100%;width:100%}.bwk-popft span{display:none}.bwk-popok{flex:1}}',
    '@media print{.bwk-pop{display:none!important}}',
    '.bwk-none{padding:14px;border:1px dashed var(--e-line,#E5E8EB);border-radius:12px;color:var(--e-sub,#4E5968);font-size:14px}',
    '.bwk-sum{text-align:right;font-size:14px;color:var(--e-sub,#4E5968);margin-top:4px}.bwk-sum b{color:var(--e-ink,#191F28);font-size:16px;margin-left:6px}',
    '.bwk-gapk{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}',
    '.bwk-gapk div{background:#F7F8FA;border-radius:12px;padding:10px 12px}.bwk-gapk span{display:block;font-size:13px;color:var(--e-sub,#4E5968);font-weight:700}',
    '.bwk-gapk b{font-size:22px;color:var(--e-sub,#4E5968);font-weight:700}.bwk-gapk i.to{font-style:normal;font-weight:800;color:var(--bk-ok)}.bwk-gapk .h i.to{color:var(--bk-endo)}.bwk-gapk .x i.to{color:var(--bk-no)}',
    '.bwk-gapk i.to::before{content:"→";color:var(--e-mute,#6B7684);font-size:15px;font-weight:600;margin:0 7px;vertical-align:2px}',
    '.bwk-gapl{display:flex;flex-wrap:wrap;gap:6px}',
    '.bwk-gapl span{display:inline-flex;align-items:baseline;gap:5px;padding:7px 11px;border-radius:10px;font-size:14px;color:var(--e-ink,#191F28);border:1px solid var(--e-line,#E5E8EB)}',
    '.bwk-gapl span b{font-size:12px;padding:1px 6px;border-radius:6px}.bwk-gapl span.x b{color:#fff;background:var(--bk-no)}.bwk-gapl span.h b{color:#fff;background:var(--bk-endo)}.bwk-gapl small{color:var(--e-sub,#4E5968);font-size:12px}',
    '.bwk-gapl .more{appearance:none;border:0;background:none;color:var(--e-ora,#5025FF);font-weight:700;min-height:44px;padding:0 6px}',
    '.bwk-ok{padding:10px 12px;border-radius:10px;background:#ECF8F1;color:var(--bk-ok);font-size:14px}',
    '.bwk-fine{font-size:12px;color:var(--e-sub,#4E5968);margin:10px 0 0;line-height:1.55}',
    '.bwk-res{background:#fff;border:1px solid var(--e-line,#E5E8EB);border-radius:var(--r1,16px);padding:18px}',
    '.bwk-res .hh{font-weight:800;font-size:16px;color:var(--e-ink,#191F28);margin-bottom:10px}',
    '.bwk-prem{display:grid;grid-template-columns:1fr auto 1fr;align-items:end;gap:8px}',
    '.bwk-prem span{display:block;font-size:13px;color:var(--e-sub,#4E5968);font-weight:700;margin-bottom:2px}.bwk-prem b{font-size:24px;color:var(--e-ink,#191F28);letter-spacing:-.5px}',
    '.bwk-prem b.up{color:var(--bk-bad)}.bwk-prem b.dn{color:var(--bk-ok)}.bwk-prem .ar{color:var(--e-mute,#6B7684);font-size:18px;padding-bottom:4px}',
    '.bwk-dl{margin-top:8px;padding:9px 12px;border-radius:10px;background:var(--e-tint,#F2EEFF);font-size:14px;color:var(--e-ink,#191F28)}',
    '.bwk-warn{margin-top:8px;padding:8px 12px;border-radius:10px;background:#FFF4E5;color:#7A3E00;font-size:13px}',
    '.bwk-cnt{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:12px}',
    '.bwk-cnt div{background:#F7F8FA;border-radius:12px;padding:9px 6px;text-align:center}.bwk-cnt b{display:block;font-size:20px;color:var(--e-ink,#191F28)}.bwk-cnt span{font-size:12px;color:var(--e-sub,#4E5968);font-weight:700}',
    '.bwk-cnt .up b{color:var(--bk-ok)}.bwk-cnt .dn b{color:var(--bk-bad)}',
    '.bwk-go{appearance:none;width:100%;margin-top:14px;min-height:60px;border:0;border-radius:14px;background:var(--e-ora,#5025FF);color:#fff;font-size:17px;font-weight:800;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}',
    '.bwk-go small{font-size:12px;font-weight:600;opacity:.9}',
    '.bwk-acts{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}',
    '.bwk-acts button,.bwk-save button{appearance:none;min-height:44px;border:1px solid var(--e-line,#E5E8EB);background:#fff;border-radius:10px;font-size:14px;font-weight:700;color:var(--e-ink,#191F28);display:flex;align-items:center;gap:6px;padding:0 10px;text-align:left}',
    '.bwk-acts button:hover,.bwk-save button:hover{border-color:var(--e-ora,#5025FF)}',
    '.bwk-save{display:grid;grid-template-columns:1.4fr 1fr;gap:6px;margin-top:8px}.bwk-save button{justify-content:center}.bwk-save button.out{opacity:.6}',
    '.bwk-cmpw{margin-top:4px}',
    '.bwk-cmpw .bmk-p{white-space:nowrap}',
    '.bwk-cmpw .bmk-tw{max-height:none!important}',   /* 판 X773 — 표가 제 안에서 따로 구르지 않게 */
    '.bwk-dock{display:none;position:fixed;left:0;right:0;bottom:0;z-index:800;gap:8px;align-items:center;padding:8px 10px calc(8px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid var(--e-line,#E5E8EB);box-shadow:0 -4px 16px rgba(0,0,0,.06)}',
    '.bwk-dock .v{flex:1;min-width:0}.bwk-dock .v span{display:block;font-size:11px;color:var(--e-sub,#4E5968);font-weight:700}.bwk-dock .v b{font-size:14px;color:var(--e-ink,#191F28);white-space:nowrap}',
    '.bwk-dock .v i.to{font-style:normal}.bwk-dock .v i.to::before{content:"→";margin:0 4px;color:var(--e-mute,#6B7684)}',
    '.bwk-dock .v em{font-style:normal;font-size:12px;font-weight:800;margin-left:4px}.bwk-dock .v em.up{color:var(--bk-bad)}.bwk-dock .v em.dn{color:var(--bk-ok)}',
    '.bwk-dock button{appearance:none;min-height:48px;min-width:48px;border-radius:12px;border:1px solid var(--e-line,#E5E8EB);background:#fff;font-size:18px}',
    '.bwk-dock button.pri{background:var(--e-ora,#5025FF);color:#fff;border:0;font-size:15px;font-weight:800;padding:0 14px}',
    'body.bwk-resoff .bwk-dock{display:flex}body.bwk-resoff .bwk{padding-bottom:84px}',
    '@media (min-width:641px){.bwk-dock{padding-left:max(16px,calc(50% - 650px));padding-right:max(16px,calc(50% - 650px))}.bwk-dock .v b{font-size:17px}}',
    /* 판 X781 — 오른쪽 줄 🧭 이렇게 쓰세요 */
    '.bwk-gd,.bwk-rt{background:#fff;border:1px solid var(--e-line,#E5E8EB);border-radius:var(--r1,16px);padding:16px 16px 14px;scroll-margin-top:calc(var(--barh,64px) + 12px)}',
    '.bwk-gd .hh,.bwk-rt .hh{font-weight:800;font-size:16px;color:var(--e-ink,#191F28);margin-bottom:10px}.bwk-gd .hh small,.bwk-rt .hh small{display:block;font-size:12px;font-weight:600;color:var(--e-sub,#4E5968);margin-top:2px}',
    '.bwk-gd ol{list-style:none;margin:0;padding:0;display:grid;gap:6px}',
    '.bwk-gd li button{appearance:none;width:100%;min-height:52px;display:flex;align-items:center;gap:10px;text-align:left;border:1px solid var(--e-line,#E5E8EB);background:#fff;border-radius:12px;padding:8px 10px;color:var(--e-ink,#191F28)}',
    '.bwk-gd li button:hover{border-color:var(--e-ora,#5025FF)}',
    '.bwk-gd .n{flex:none;display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#EEF1F4;color:var(--e-sub,#4E5968);font-size:13px;font-weight:800}',
    '.bwk-gd .tx{flex:1;min-width:0}.bwk-gd .tx b{display:block;font-size:14.5px}.bwk-gd .tx small{display:block;font-size:12px;color:var(--e-sub,#4E5968);line-height:1.45;margin-top:1px}',
    '.bwk-gd em{flex:none;font-style:normal;font-size:11.5px;font-weight:800;padding:3px 8px;border-radius:999px;background:var(--e-ora,#5025FF);color:#fff}.bwk-gd em.o{background:#F2F4F6;color:var(--e-sub,#4E5968)}',
    '.bwk-gd li.now button{border:2px solid var(--e-ora,#5025FF);background:var(--e-tint,#F2EEFF)}.bwk-gd li.now .n{background:var(--e-ora,#5025FF);color:#fff}',
    '.bwk-gd li.done .n{background:var(--bk-ok);color:#fff}.bwk-gd li.done .n::before{content:"✓"}.bwk-gd li.done .tx b{color:var(--e-sub,#4E5968)}',
    '.bwk-gd li.done button{min-height:44px;padding-top:5px;padding-bottom:5px}.bwk-gd li.done .tx small{display:none}',   /* 판 X795 — 끝낸 걸음은 한 줄 */
    '.bwk-gd li.lock button{background:#FAFBFC}.bwk-gd li.lock .tx b,.bwk-gd li.lock .tx small{color:var(--e-mute,#6B7684)}',
    '.bwk-gdn{margin:10px 2px 0;font-size:12px;color:var(--e-sub,#4E5968);line-height:1.5}',
    /* 판 X966 — 건너뛴 걸음 · 다 한 줄 */
    '.bwk-gd i.sk{font-style:normal;font-size:11px;font-weight:700;color:var(--e-sub,#4E5968);background:#F2F4F6;border-radius:999px;padding:1px 6px;margin-left:4px}.bwk-gdk{font-weight:800;color:var(--e-ink,#191F28)}',
    /* 판 X966 — 폰 · 태블릿은 오른쪽 줄이 위로 쌓여 지도와 띠가 둘 다 맨 위에 섭니다(같은 것 두 벌) → 띠(🧭 따라하기)만 */
    '@media (max-width:1080px){.bwk-gd{display:none}}',
    /* 판 X966 — 폰 · 태블릿은 띠가 <b>맨 위</b>(메뉴보다 먼저 — 무엇부터 할지가 먼저). 본문 칸을 풀어 띠만 앞으로 */
    '@media (max-width:1080px){.bwk-main{display:contents}.bwk-main>.bfw{order:-2}.bwk-main>.bfw-sen{order:-3}}',
    /* 판 X781 → X795 — 오른쪽 줄 🧰 메뉴: 묶음 이름 한 줄 + 작은 칸 세 개씩(긴 이름은 title) — 한눈에 다 보이게 */
    '.bwk-rth{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:800;color:var(--gc,#4E5968);margin:12px 0 5px;scroll-margin-top:calc(var(--barh,64px) + 12px)}.bwk-rth:first-of-type{margin-top:0}',
    '.bwk-rth:before{content:"";flex:none;width:4px;height:13px;border-radius:2px;background:var(--gc,#8B95A1)}',
    '.bwk-rtg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}',
    '.bwk-rtg button{appearance:none;display:flex;align-items:center;gap:5px;text-align:left;min-height:40px;border:1px solid var(--gl,#E5E8EB);border-left:3px solid var(--gc,#8B95A1);background:var(--gb,#fff);border-radius:10px;padding:5px 6px;color:var(--e-ink,#191F28);min-width:0;cursor:pointer}',
    '.bwk-rtg button:hover{border-color:var(--gc,#5025FF);background:#fff}',
    /* 판 X795 — 묶음마다 색: 두뇌 파랑 · 자료 초록 · 내보내기 주황 · 저장 보라 · 손보기 회색 */
    '.g-deep{--gc:#5025FF;--gb:#F2EEFF;--gl:#C9DAF8}.g-doc{--gc:#0E8A5F;--gb:#E9F7F0;--gl:#BDE5D1}.g-out{--gc:#C2570C;--gb:#FFF3E6;--gl:#F7D3AE}.g-save{--gc:#6D3FD6;--gb:#F3EEFF;--gl:#D8CBF7}.g-more{--gc:#4E5968;--gb:#F2F4F6;--gl:#D9DDE2}.g-view{--gc:#4E5968;--gb:#F2F4F6;--gl:#D9DDE2}',
    '.bwk-rtg .ic{flex:none;font-size:15px;line-height:1}',
    /* 판 X818 — 자주 쓰는 여섯: 큰 칸 두 개씩(이름 + 한 줄 설명) · 「더 보기」 는 누르면 */
    '.bwk-rtop{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}',
    '.bwk-rtop button{appearance:none;display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:8px;align-items:center;text-align:left;min-height:58px;border:1px solid #C9DAF8;background:#F5F9FF;border-radius:12px;padding:8px 10px;color:var(--e-ink,#191F28);cursor:pointer}',
    '.bwk-rtop button:hover{border-color:#5025FF;background:#fff}',
    '.bwk-rtop button:last-child:nth-child(odd){grid-column:1/-1}',   /* 판 X827 — 다섯이면 끝 칸은 한 줄 통째 */
    '.bwk-rtop .ic{grid-row:1/3;font-size:20px;line-height:1}.bwk-rtop b{font-size:14px;font-weight:800;line-height:1.25;word-break:keep-all}',
    '.bwk-rtop small{font-size:11.5px;color:var(--e-sub,#4E5968);line-height:1.3;word-break:keep-all;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
    '.bwk-rmb{appearance:none;width:100%;margin-top:8px;min-height:42px;border:1px dashed #B0B8C1;background:#fff;border-radius:10px;font-size:13px;font-weight:700;color:var(--e-sub,#4E5968);cursor:pointer}',
    '.bwk-rmore{margin-top:10px}.bwk-rmore[hidden]{display:none}',
    '.bwk-rtg b{display:block;min-width:0;font-size:12.5px;font-weight:700;line-height:1.25;word-break:keep-all}',
    '.bwk-hero{background:#fff;border:1px solid var(--e-line,#E5E8EB);border-radius:var(--r1,16px);padding:26px 24px}',
    '.bwk-hero h2{margin:0 0 12px;font-size:22px;color:var(--e-ink,#191F28)}.bwk-hero h2 small{font-size:14px;color:var(--e-sub,#4E5968);font-weight:600;margin-left:8px}',
    '.bwk-flow{list-style:none;display:flex;gap:8px;flex-wrap:wrap;padding:0;margin:0 0 16px}',
    '.bwk-flow li{display:flex;align-items:center;gap:8px;background:#F7F8FA;border-radius:999px;padding:7px 14px 7px 7px;font-size:14px;font-weight:700;color:var(--e-ink,#191F28)}',
    '.bwk-flow li b{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--e-ora,#5025FF);color:#fff;font-size:13px}',
    '.bwk-start{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}',
    '.bwk-start button{appearance:none;text-align:left;border:1px solid var(--e-line,#E5E8EB);background:#fff;border-radius:14px;padding:18px;min-height:120px;display:flex;flex-direction:column;gap:6px;color:var(--e-ink,#191F28)}',
    '.bwk-start button.pri{border:2px solid var(--e-ora,#5025FF);background:var(--e-tint,#F2EEFF)}',
    '.bwk-start .ic{font-size:28px}.bwk-start b{font-size:17px}.bwk-start small{font-size:13px;color:var(--e-sub,#4E5968);line-height:1.5}',
    '.bwk-hero #kbDrop{margin-top:12px}',
    '.bwk-hl{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}',
    '.bwk-shw{position:fixed;inset:0;z-index:9000;display:flex;justify-content:flex-end}',
    '.bwk-shb{position:absolute;inset:0;background:rgba(17,24,39,.35)}',
    '.bwk-sh{position:relative;width:min(440px,100%);height:100%;overflow:auto;background:#fff;padding:22px 20px 40px;box-sizing:border-box;box-shadow:-8px 0 30px rgba(0,0,0,.12)}',
    '.bwk-sh h3{margin:0 0 6px;font-size:20px;color:var(--e-ink,#191F28)}.bwk-sh p{margin:0 0 12px;font-size:13px;color:var(--e-sub,#4E5968)}',
    '.bwk-x{position:absolute;top:12px;right:12px;appearance:none;border:0;background:#F2F4F6;border-radius:50%;width:44px;height:44px;font-size:16px}',
    '.bwk-sgh{font-size:13px;font-weight:800;color:var(--e-sub,#4E5968);margin:16px 0 6px}',
    '.bwk-sg{display:grid;gap:6px}',
    '.bwk-sg button{appearance:none;text-align:left;border:1px solid var(--e-line,#E5E8EB);background:#fff;border-radius:12px;min-height:52px;padding:8px 12px 8px 46px;position:relative;font:inherit;cursor:pointer;color:var(--e-ink,#191F28)}',
    '.bwk-sg button:hover{border-color:var(--e-ora,#5025FF)}',
    '.bwk-sg .ic{position:absolute;left:12px;top:50%;transform:translateY(-50%);font-size:20px}.bwk-sg b{display:block;font-size:15px}.bwk-sg small{display:block;font-size:12px;color:var(--e-sub,#4E5968);margin-top:1px}',
    /* 좁은 화면 — 🧭 는 맨 위, 결과는 할 일 아래, 🧰 는 아래 ④ ⑤ 칸이 맡습니다 */
    /* 판 X795 — 좁은 화면(노트북에서 본 앱 안 · 태블릿 · 폰)도 🧰 메뉴가 🧭 바로 아래 <b>맨 위</b>에 섭니다(맨 밑 ④ ⑤ 대신) */
    '@media (max-width:1080px){.bwk-grid{grid-template-columns:minmax(0,1fr);gap:0}.bwk-side{display:contents}.bwk-gd,.bwk-rt{order:-1;margin-bottom:14px}.bwk-res{margin-bottom:14px}}',
    '@media (min-width:641px) and (max-width:1080px){.bwk-rtg{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}}',
    '@media (max-width:640px){',
    ' .bwk-who{padding:10px 12px;gap:8px}.bwk-who .lg{flex:1 1 100%}.bwk-who .sp{display:none}',
    ' .bwk-f[style*="120px"]{flex:1 1 120px}',
    ' .bwk-tb{flex:1 1 40%;white-space:nowrap}.bwk-lnk{flex:1 1 100%;text-align:left}',
    ' .bwk-rtg button{min-height:44px;padding:4px 5px;gap:4px}.bwk-rtg b{font-size:12px}',   /* 폰도 세 칸씩 — 메뉴가 첫 화면을 다 덮지 않게 */
    ' .bwk-card{padding:14px 12px}.bwk-card .hd .r{margin-left:0;width:100%}.bwk-card .hd .r .bwk-b{flex:1}',
    ' .bwk-row{grid-template-columns:minmax(0,1fr) auto;padding:10px}',
    ' .bwk-row .bwk-seg{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,1fr)}',
    ' .bwk-row .ed{grid-column:2;grid-row:1}.bwk-row .pm{grid-column:1;grid-row:2;text-align:left}.bwk-row.new .pm{grid-row:2}',
    ' .bwk-ic .lb{display:none}',
    ' .bwk-start{grid-template-columns:1fr}.bwk-start button{min-height:88px}',
    ' .bwk-gapk b{font-size:18px}',
    ' .bwk{padding-bottom:84px}',
    ' .bwk-dock{display:flex}',
    '}',
    /* 판 X1172 — 사장님 말씀 (2026-12-24) 「1번 폰 화면 줄이기」 — 견본(계약 6건) 폰이 10,892px(화면 13장)이었습니다.
       ⛔ <b>접지 않습니다</b> — 판 X773 「접는 칸 없이 전부다 메끄럽게」 · X563 「더보기에 숨기지 말고」. 칸은 전부 그대로 서고
       <b>빈자리만</b> 걷습니다: ① 계약 줄 맨 윗줄에 ✏️🗑 만 서던 것 → 이름 옆으로 ② 점검 결과 8칸 두 칸씩 → 네 칸씩
       ③ 담보 이름이 좁은 칸에서 두세 줄로 꺾이던 것 → 이름 칸을 넓혀 한 줄 ④ 빈 곳 담보 한 줄에 하나 → 촘촘히.
       작업대(.bwk) 안에서만 — 고객에게 보여주기 · 예전 네 걸음의 같은 표는 그대로입니다. 지키는 자: check-bwkphone */
    '@media (max-width:640px){',
    ' .bwk .bsg-cols .bwk-row{grid-template-columns:minmax(0,1fr) auto;row-gap:6px}',
    ' .bwk .bsg-cols .bwk-row>.nm{grid-column:1;grid-row:1}.bwk .bsg-cols .bwk-row>.ed{grid-column:2;grid-row:1;align-self:start}',
    ' .bwk .bsg-cols .bwk-row>.pm{grid-column:1/-1;grid-row:2;text-align:left}',
    ' .bwk .bsg-tiles{grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}',
    ' .bwk .bsg-t{padding:8px 4px;border-radius:12px;gap:3px;align-items:center;text-align:center}',
    ' .bwk .bsg-t .tn{font-size:12.5px;line-height:1.25}.bwk .bsg-t small{font-size:11px;line-height:1.3}',
    ' .bwk .bsg-t .sy{gap:3px}.bwk .bsg-t .sy i,.bwk .bsg-t .sy i svg{width:17px;height:17px}.bwk .bsg-t .sy i.to{width:7px;height:2px}',
    ' .bwk .bsg-th,.bwk .bsg-r{grid-template-columns:minmax(0,2fr) minmax(0,.85fr) 8px minmax(0,.85fr) 52px;gap:4px;font-size:13px}',
    ' .bwk .bsg-r{padding:7px 8px}.bwk .bsg-r em{font-size:11px;padding:2px 0}',
    ' .bwk .bmk-t th,.bwk .bmk-t td{padding:7px 5px}.bwk .bmk-t td.n{width:50%;font-size:13px}.bwk .bmk-t td.n small{font-size:11.5px}',
    ' .bwk .bmk-p{font-size:11px;padding:2px 5px}.bwk .bmk-t tr.bmk-gp td{padding:7px 8px;font-size:13px}.bwk .bmk-t tr.bmk-pm td{white-space:nowrap;font-size:12.5px}',
    ' .bwk .bwk-gapl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}',
    ' .bwk .bwk-gapl span{display:block;padding:6px 8px;font-size:13px;line-height:1.3}.bwk .bwk-gapl span b{margin-right:4px}.bwk .bwk-gapl span small{display:block;font-size:11px;margin-top:1px}',
    '}',
    /* 판 X1197 — 폰(화면)에서만 전·후 한눈에 표 자리를 한 줄 + ⤢ 크게 보기로. 인쇄는 screen 이 아니라 표 그대로 나갑니다 */
    '.bwk-cmpm{display:none}',
    '@media screen and (max-width:640px){',
    ' .bwk-cmpw.m>.bmk-cmp{display:none}',
    ' .bwk-cmpw.m>.bwk-cmpm{display:flex;align-items:center;gap:10px;padding:14px 12px;border:1px solid var(--e-line,#E5E8EB);border-radius:16px;background:#fff}',
    ' .bwk-cmpm .t{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}.bwk-cmpm .t b{font-size:15px}.bwk-cmpm .t span{font-size:13px;color:var(--e-sub,#4E5968);line-height:1.35}',
    ' #bmkOv .bmk-t th,#bmkOv .bmk-t td{padding:7px 5px}#bmkOv .bmk-t td.n{width:44%;font-size:13px}#bmkOv .bmk-t td.n small{font-size:11.5px}',
    ' #bmkOv .bmk-p{font-size:11px;padding:2px 5px;white-space:nowrap}#bmkOv .bmk-t tr.bmk-gp td{padding:7px 8px;font-size:13px}#bmkOv .bmk-t tr.bmk-pm td{white-space:nowrap;font-size:12.5px}',
    ' .bwk-cmpm .bwk-b{flex:none;background:var(--e-ora,#5025FF);border-color:var(--e-ora,#5025FF);color:#fff}',
    '}',
    /* 📱 판 X1217 — 폰 작은 글씨 13px 바닥 (사장님 말씀 2026-12-26 「응」 — 폰 작은 글씨 키우기)
       고객 앞에서 폰을 같이 보는데 「부족 · 충분」 11px · 「색 = …」 10.8px 같은 글씨가 79곳이었습니다.
       작업대(.bwk) 폰에서만 — 결론 · 꼬리표 · 풀이 글을 13px 아래로 내리지 않습니다. 동그라미 안 숫자(걸음 번호 · 점수)와
       ▲▼ 세모처럼 <b>그림 자리</b>는 그대로 둡니다. 지키는 자: check-bwkfont */
    '@media screen and (max-width:640px){',
    ' body.bwk-on .bwk .bsg-t .tn{font-size:13.5px;word-break:keep-all}body.bwk-on .bwk .bsg-t{padding:8px 2px}body.bwk-on .bwk .bsg-t small,body.bwk-on .bwk .bsg-t small b{font-size:13px;line-height:1.3;letter-spacing:-.3px;word-break:keep-all}',
    ' body.bwk-on .bwk .bsg-th,body.bwk-on .bwk .bsg-r{grid-template-columns:minmax(0,2fr) minmax(0,.85fr) 8px minmax(0,.85fr) 64px}',
    ' body.bwk-on .bwk .bsg-r em{font-size:13px}body.bwk-on .bwk .bsg-k .tg,body.bwk-on .bwk .bwk-tag{font-size:13px}',
    ' body.bwk-on .bwk .bsg-bh span,body.bwk-on .bwk .bsg-bar small,body.bwk-on .bwk .bsg-fine,body.bwk-on .bwk .bsg-fine b,body.bwk-on .bwk .cv em{font-size:13px}',
    ' body.bwk-on .bwk .bct-t,body.bwk-on .bwk .bct-t small,body.bwk-on .bwk .bct-c b,body.bwk-on .bwk .bct-cs small{font-size:13px}',
    ' body.bwk-on .bwk .bwk-fine,body.bwk-on .bwk .bwk-fine b,body.bwk-on .bwk .hh small,body.bwk-on .bwk .bwk-go small,body.bwk-on .bwk button small{font-size:13px}',
    ' body.bwk-on .bwk .bwk-gapl span small{font-size:13px}body.bwk-on .bwk-cmpm span,body.bwk-on .bwk .bwk-cnt span,body.bwk-on .bwk .bct-k span{font-size:13px}',
    ' body.bwk-on .bwk-dock .v span,body.bwk-on .bwk-dock .v em{font-size:13px}',
    ' body.bwk-on .bwk .bmk-p,body.bwk-on #bmkOv .bmk-p,body.bwk-on #bmkOv .bmk-t td.n small{font-size:13px}',
    '}',
    /* ══ 판 X826 — 🧼 토스 한 벌 (사장님 말씀 2026-12-11 「너무 테마가 복잡해서 어렵다」 → 고르신 3번
         「카드 테두리 · 색 띠 · 아이콘 장식을 줄이고, 흰 바탕에 파랑 하나만 쓰는 토스 테마 한 가지」)
       ★ 작업대(body.bwk-on)에서만 — 고객에게 보여주기(.show) · 예전 네 걸음은 손대지 않습니다.
       ★ 색은 둘만 남깁니다 — 파랑(#5025FF · 고르는 것 · 누르는 것)과 빨강(#E03131 · 해지 · 빠짐 · 없어짐).
         뜻을 색만으로 나르지 않습니다 — 「해지 · 없어짐 · 줄어듦」 낱말은 그대로 섭니다. */
    '@media screen{',
    /* 위 띠 — 파랑 그라데이션 대신 흰 띠 한 줄 */
    ' body.bwk-on .bar{background:#fff!important;background-image:none!important;color:#191F28;border-bottom:0!important;box-shadow:inset 0 -1px 0 #E5E8EB!important}',
    ' body.bwk-on .bar .lg{color:#191F28}body.bwk-on .bar .lg em{background:#F2EEFF;color:#5025FF;border:0;box-shadow:none}',
    ' body.bwk-on .bar .tab,body.bwk-on .bar .mini,body.bwk-on .bar .btn{background:#fff!important;background-image:none!important;border:1px solid #E5E8EB!important;color:#4E5968!important;box-shadow:none!important}',
    ' body.bwk-on .bar .tab.on,body.bwk-on .bar .mini.on{background:#5025FF!important;border-color:#5025FF!important;color:#fff!important}',
    ' body.bwk-on .bar .who{color:#4E5968}',
    /* 카드 — 왼쪽 색 띠 · 칸 이름 앞 막대 · 알약(누구인가 · 돈 …)을 걷고 흰 판 한 장 */
    ' body.bwk-on .bwk .card::before{display:none!important}',
    ' body.bwk-on .bwk .card>h2::before{display:none!important}',
    ' body.bwk-on .bwk .card{border:1px solid #E5E8EB;box-shadow:none}',
    ' body.bwk-on .bwk .f label{border-left:0!important;padding-left:0!important;color:#6B7684}',
    /* 계약 줄 — 6px 색 띠 · 칸 바탕색 대신 흰 줄. 해지만 글자로 · 빨강 한 점으로 */
    ' body.bwk-on .bwk-row,body.bwk-on .bwk-row.endo,body.bwk-on .bwk-row.cancel,body.bwk-on .bwk-row.new{border-left:1px solid #E5E8EB;background:#fff}',
    ' body.bwk-on .bwk-row .nm em{color:#4E5968}body.bwk-on .bwk-row.cancel .nm em{color:#E03131}',
    ' body.bwk-on .bwk-seg{background:#F2F4F6;border:0;padding:3px;gap:2px}body.bwk-on .bwk-seg button{border:0!important;border-radius:9px;min-height:44px}',
    ' body.bwk-on .bwk-seg button.keep.on,body.bwk-on .bwk-seg button.endo.on{background:#fff;color:#5025FF;box-shadow:0 1px 2px rgba(0,0,0,.08)}',
    ' body.bwk-on .bwk-seg button.cancel.on{background:#fff;color:#E03131;box-shadow:0 1px 2px rgba(0,0,0,.08)}',
    ' body.bwk-on .bwk-tag{background:#F2F4F6;color:#4E5968}',
    /* 빈 곳 칩 · 빠지는 담보 칩 — 색 덩어리 대신 글자 색 하나 */
    ' body.bwk-on .bwk-gapl span{border-color:#EEF0F3;background:#fff}',
    ' body.bwk-on .bwk-gapl span.x b,body.bwk-on .bwk-gapl span.h b{background:none;padding:0;font-size:13px}',
    ' body.bwk-on .bwk-gapl span.x b{color:#E03131}body.bwk-on .bwk-gapl span.h b{color:#4E5968}',
    ' body.bwk-on .bwk-gapk i.to,body.bwk-on .bwk-gapk .h i.to,body.bwk-on .bwk-gapk .x i.to{color:#191F28}',
    ' body.bwk-on .bct-row,body.bwk-on .bct-row.endo{background:#F9FAFB;border:0}',
    ' body.bwk-on .bct-box{background:#fff;border:1px solid #E5E8EB}',
    ' body.bwk-on .bct-c{border-color:#EEF0F3}body.bwk-on .bct-c b{background:none!important;padding:0;font-size:12.5px}',
    ' body.bwk-on .bct-c.x b{color:#E03131}body.bwk-on .bct-c.h b{color:#4E5968}body.bwk-on .bct-c.o b{color:#5025FF}',
    ' body.bwk-on .bct-k .h b,body.bwk-on .bct-cnt .h b{color:#191F28}body.bwk-on .bct-k .o b{color:#5025FF}',
    /* 결과 칸 · 할 일 — 초록 · 주황 대신 파랑 · 빨강 */
    ' body.bwk-on .bwk-cnt .up b,body.bwk-on .bwk-prem b.dn{color:#5025FF}body.bwk-on .bwk-cnt .dn b,body.bwk-on .bwk-prem b.up{color:#E03131}',
    ' body.bwk-on .bwk-warn{background:#F9FAFB;color:#191F28}',
    ' body.bwk-on .bwk-gd li.done .n{background:#5025FF}',
    /* 🧰 메뉴 — 앞 여섯도 · 더 보기 묶음도 한 옷(흰 칸 · 파랑 글자 하나) */
    ' body.bwk-on .bwk-rtop button{background:#fff;border-color:#E5E8EB}body.bwk-on .bwk-rtop button:hover{border-color:#5025FF}',
    ' body.bwk-on .bwk-rt .g-deep,body.bwk-on .bwk-rt .g-doc,body.bwk-on .bwk-rt .g-out,body.bwk-on .bwk-rt .g-save,body.bwk-on .bwk-rt .g-more,body.bwk-on .bwk-rt .g-view{--gc:#5025FF;--gb:#fff;--gl:#E5E8EB}',
    ' body.bwk-on .bwk-rtg button{border-left-width:1px}',
    '}',
    '@media print{.bwk-gd,.bwk-rt,.bwk-who,.bwk-dock,.bwk-side .bwk-go,.bwk-acts,.bwk-save,.bwk-seg,.bwk-row .ed,.bwk-card .hd .r{display:none!important}.bwk-grid{grid-template-columns:1fr}}'
  ].join('\n');
  function bwkCssOn() {
    if (document.getElementById('bwkCss')) return;
    var st = document.createElement('style'); st.id = 'bwkCss'; st.textContent = CSS;
    document.head.appendChild(st);
  }

  g.bwkUi = bwkUi; g.bwkOn = bwkOn; g.bwkSet = bwkSet; g.bwkPaint = bwkPaint; g.bwkHtml = bwkHtml;
  g.bwkFlow = bwkFlow; g.bwkFlowMark = bwkFlowMark;
  g.bwkWho = bwkWho; g.bwkWhoPop = bwkWhoPop; g.bwkPopClose = bwkPopClose; g.bwkSheet = bwkSheet; g.bwkClose = bwkClose; g.bwkPro = bwkPro; g.bwkTo = bwkTo; g.bwkMore = bwkMore;
  bwkCssOn();
})(window);
