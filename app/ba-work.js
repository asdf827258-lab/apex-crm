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
    /* 펴면 예전 편집판을 그대로 — 담보 칸을 두 벌로 만들지 않습니다 (5번) */
    if (g.S.polOpen && g.S.polOpen[key]) return '<div class="bwk-edit">' + g.polHtml(p, sd, i) + '</div>';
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
    h += '<div class="ed"><button class="bwk-ic" title="펼쳐서 고치기 — 상품명 · 보험료 · 담보" onclick="polFold(\'' + E(key) + '\')">✏️<span class="lb">고치기</span></button>' +
      '<button class="bwk-ic del" title="목록에서 빼기" onclick="delPol(\'' + sd + '\',' + i + ')">🗑<span class="lb">빼기</span></button></div></div>';
    return h;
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
      '<div class="bwk-dl">' + (d === null ? '보험료를 다 알지 못해 <b>견주지 않습니다</b>' :
        (d === 0 ? '매달 내는 돈은 <b>그대로</b>' : ('매달 <b>' + g.fee(Math.abs(d)) + '</b> ' + (d > 0 ? '더 냅니다' : '덜 냅니다')))) + '</div>' +
      ((P.noPremB || P.noPremA) ? '<div class="bwk-warn">보험료를 안 적은 계약은 합계에서 뺐습니다 (지금 ' + P.noPremB + '건 · 바꾸면 ' + P.noPremA + '건)</div>' : '') +
      '<div class="bwk-cnt"><div class="up"><b>' + D.gain.length + '</b><span>늘어나는 담보</span></div>' +
      '<div class="' + (D.loss.length ? 'dn' : '') + '"><b>' + D.loss.length + '</b><span>줄어드는 담보</span></div>' +
      '<div><b>' + T.keep + '·' + T.endo + '·' + T.cancel + '</b><span>유지·배서·해지</span></div></div>' +
      (D.loss.length ? '<div class="bwk-warn">줄어드는 담보가 있습니다 — 고객께 <b>먼저</b> 말씀드리십시오. 아래 표 「▼ 줄어듦」</div>' : '') +
      '<button class="bwk-go" onclick="go(\'show\')"><span class="t">👤 고객에게 보여주기</span><small>한 장씩 넘기는 보고서</small></button>' +
      '<div class="bwk-acts">' +
      act('📊', '엑셀 미리보기', 'baXlGo(0)') +
      act('📄', '최종 보고서', 'frPrint()') +
      (typeof g.bkOpen === 'function' ? act('📱', '카톡판 그림', 'bkOpen()') : '') +
      act('💬', '카톡 한 장', 'frImage()') +
      (typeof g.baqOpen === 'function' ? act('🙂', '질문으로 보기', 'baqOpen()') : '') +
      act('🖨', '가로 인쇄', 'baPrintLand()') +
      '</div><div class="bwk-save">' +
      '<button onclick="baSaveToClient()"' + (g.INFRAME ? '' : ' class="out" title="워크스페이스(본 앱) 안에서 여셨을 때만 담깁니다 — 지금은 「💾 파일로」 를 쓰십시오"') + '>💾 고객 365일에 담기</button>' +
      '<button onclick="doSave()">💾 파일로</button></div>' +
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
      '<button class="bwk-tb" onclick="bwkSheet(\'doc\')">📚 자료 ↓</button>' +
      '<button class="bwk-tb" onclick="bwkSheet(\'more\')">📦 내보내기 · 저장 ↓</button>' +
      '</div>';
    h += '<div class="bwk-whofull">' + g.whoHtml() + '</div>';   /* 판 X773 — 늘 펴짐 */
    void f; void WHO_OPEN;
    return h;
  }
  function bwkWho() { WHO_OPEN = true; g.render(); }   /* 판 X773 — 접지 않습니다(예전 부름이 남아 있어도 펴기만) */

  /* ── 처음 — 할 일 셋만 ── */
  function emptyHtml() {
    return '<div class="bwk-hero">' +
      '<h2>지금 보험부터 넣으세요 <small>3분이면 한 건이 끝납니다</small></h2>' +
      '<ol class="bwk-flow"><li><b>1</b>지금 보험 넣기</li><li><b>2</b>유지 · 배서 · 해지 누르고 새 보험 더하기</li><li><b>3</b>고객에게 보여 드리기</li></ol>' +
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
    if (!S.before.length && !S.after.length) return '<div class="bwk">' + whoLine() + emptyHtml() + docHtml() + moreHtml() + '</div>';
    var C = g.calc(), P = g.premCalc();
    var sumB = 0, nB = 0; S.before.forEach(function (p) { var c = g.payCalc(p, 'before'); if (c.prem !== null && !c.done) { sumB += c.prem; nB++; } });
    var sumA = 0, nA = 0; S.after.forEach(function (p) { var c = g.payCalc(p, 'after'); if (c.prem !== null) { sumA += c.prem; nA++; } });
    var h = '<div class="bwk">' + whoLine() + '<div class="bwk-grid"><div class="bwk-main">';
    /* ① 지금 보험 */
    h += '<section class="bwk-card" id="bwkHave"><div class="hd"><h3><span class="no">1</span>지금 가진 보험 <em>' + S.before.length + '건</em></h3>' +
      '<span class="r"><button class="bwk-b" onclick="kbPick()">📄 KB PDF</button><button class="bwk-b" onclick="addPol(\'before\')">＋ 손으로</button></span></div>' +
      '<p class="hint">계약마다 <b>유지 · 배서 · 해지</b>만 누르세요 — 오른쪽 결과가 바로 바뀝니다. 담보를 고치려면 ✏️</p>' +
      '<div id="kbBox"></div><div class="drop bwk-mini-drop" id="kbDrop">KB PDF 를 여기에 끌어다 놓으셔도 됩니다</div>' +
      (S.before.length ? S.before.map(function (p, i) { return polRow(p, 'before', i); }).join('') :
        '<div class="bwk-none">아직 지금 보험이 없습니다 — 위 「📄 KB PDF」 나 「＋ 손으로」 로 넣으세요.</div>') +
      (nB ? '<div class="bwk-sum">매달 나가는 돈(납입 중 ' + nB + '건) <b>' + g.fee(sumB) + '</b></div>' : '') + '</section>';
    /* ② 새로 넣을 것 */
    h += '<section class="bwk-card" id="bwkNew"><div class="hd"><h3><span class="no">2</span>새로 넣을 보험 <em>' + S.after.length + '건</em></h3>' +
      '<span class="r"><button class="bwk-b" onclick="ppPick()">📄 제안서 PDF · 사진</button><button class="bwk-b" onclick="addPol(\'after\')">＋ 손으로</button></span></div>' +
      '<p class="hint">제안서를 올리면 회사 · 상품 · 보험료 · 담보를 읽어 표로 띄웁니다 — 틀린 칸은 고쳐서 넣으세요. 여럿이면 <b>순위</b>가 붙습니다.</p>' +
      '<div id="ppBox"></div>' +
      (S.after.length ? S.after.map(function (p, i) { return polRow(p, 'after', i); }).join('') :
        '<div class="bwk-none">새 보험이 없어도 됩니다 — <b>유지 · 배서 · 해지만 눌러도</b> 전 · 후 비교는 나옵니다.</div>') +
      (nA ? '<div class="bwk-sum">새로 더하는 돈 <b>' + g.fee(sumA) + '</b></div>' : '') + '</section>';
    /* ③ 빈 곳 */
    h += '<section class="bwk-card" id="bwkGap"><div class="hd"><h3><span class="no">3</span>빈 곳 — 바꾼 뒤에도 모자란 담보</h3>' +
      '<span class="r"><button class="bwk-b" onclick="bkGo(\'fit\')">📋 자동 보장분석 자세히</button></span></div>' + gapBox(C) + '</section>';
    h += '</div><aside class="bwk-side">' + resultCard(C) + '</aside></div>';
    /* 아래 — 전·후 한눈에 표 (ba-mok.js · 숫자 칸은 오른쪽과 겹치므로 접습니다) */
    if (typeof g.bmkCmpHtml === 'function') h += '<div class="bwk-cmpw">' + g.bmkCmpHtml(false, true) + '</div>';
    /* ④ 📚 자료 · ⑤ 📦 내보내기 · 저장 · 화면 — 서랍이 아니라 아래로 이어지는 칸 (판 X773) */
    h += docHtml() + moreHtml();
    /* 폰 — 손가락 닿는 곳에 결과 한 줄 + 보여주기 */
    var d = P.monD;
    h += '<div class="bwk-dock"><div class="v"><span>월 보험료</span><b>' + g.fee(P.monB) + '<i class="to">' + g.fee(P.monA) + '</i></b>' +
      (d ? '<em class="' + (d > 0 ? 'up' : 'dn') + '">' + (d > 0 ? '+' : '−') + g.fee(Math.abs(d)) + '</em>' : '') + '</div>' +
      '<button onclick="baXlGo(0)" aria-label="엑셀 미리보기">📊</button><button class="pri" onclick="go(\'show\')">👤 보여주기</button></div>';
    return h + '</div>';
  }

  /* ── 📚 자료 · ⋯ 더보기 — 예전 단추 띠 셋이 여기 모입니다 (지운 것 없음) ── */
  function it(ic, t, d, fn) { return '<button onclick="bwkClose();' + fn + '"><span class="ic">' + ic + '</span><b>' + t + '</b>' + (d ? '<small>' + d + '</small>' : '') + '</button>'; }
  function docHtml() {
    return '<section class="bwk-card bwk-tail" id="bwkDoc"><div class="hd"><h3><span class="no">4</span>📚 상담 자료</h3></div>' +
      '<p class="hint">상담 중에 펴 보는 것 — 누르면 이 화면 자리에 서고, 「← 만들기로 돌아가기」 로 옵니다.</p><div class="bwk-sg">' +
        (g.BK_SHELF || []).map(function (x) { return it(x.ic, E(x.t), E(x.sub), 'bkGo(\'' + x.k + '\')'); }).join('') +
        it('📋', '읽은 값 표로', 'KB PDF 에서 읽은 원문과 나란히', 'showPanel(\'raw\')') +
        it('💰', '납입내역', '낸 돈 · 앞으로 낼 돈 · 계약별', 'showPanel(\'pay\')') + '</div></section>';
  }
  function moreHtml() {
    return '<section class="bwk-card bwk-tail" id="bwkMore"><div class="hd"><h3><span class="no">5</span>📦 내보내기 · 저장 · 화면</h3></div>' +
      '<div class="bwk-sgh">내보내기</div><div class="bwk-sg">' +
        it('📊', '엑셀 — 이름 그대로', '가린 이름 대신 실제 이름으로', 'baXlGo(1)') +
        it('🖨', '담보별 분리자료', '묶음마다 한 장 · 직접 그린 도해 · A4', 'baArtGo(0)') +
        it('📋', '가입설계 요청서', '정한 것을 요청서 한 장으로', 'go(\'req\')') +
        it('🖨', '이 화면 인쇄 · PDF', '만들기 칸 전부', 'window.print()') + '</div>' +
        '<div class="bwk-sgh">더 깊이</div><div class="bwk-sg">' +
        it('📑', 'AI 리포트', '', 'baParentSub(\'bojang\')') +
        it('🧠', '제안서 설명자료', '', 'baParentSub(\'bapd\')') +
        it('✏️', '담보 한 칸씩 고치기 · 보험료 · 표준표', '예전 「③ 바꿀 것」 걸음', 'bwkPro(3)') +
        it('💊', '숨은 보험금 · 자동 보장분석 칸', '예전 「② 지금 보험」 걸음', 'bwkPro(2)') + '</div>' +
        '<div class="bwk-sgh">저장 · 불러오기</div><div class="bwk-sg">' +
        it('💾', '파일로 저장', '이 기기에 .json', 'doSave()') +
        it('📂', '불러오기', '저장해 둔 .json', 'document.getElementById(\'loadFile\').click()') +
        it('👀', '예시 채우기', '견본 고객으로 덮어씁니다', 'doSample()') +
        it('🧹', '전부 지우기', '되돌릴 수 없습니다', 'doReset()') + '</div>' +
        '<div class="bwk-sgh">화면</div><div class="bwk-sg">' +
        (typeof g.bmkThemeToggle === 'function' ? it('🎨', '테마 바꾸기', '지금 ' + (g.bmkTheme() === 'mok' ? '목각 → 돈의길' : '돈의길 → 목각'), 'bmkThemeToggle()') : '') +
        it('🔧', '자세히 — 예전 네 걸음 화면', '① 고객 ② 지금 보험 ③ 바꿀 것 ④ 보여주기', 'bwkSet(\'pro\')') + '</div></section>';
  }
  /* 예전 부름(bwkSheet) — 서랍을 여는 대신 그 칸으로 부드럽게 갑니다 */
  function bwkSheet(kind) {
    bwkClose();
    var e = document.getElementById(kind === 'doc' ? 'bwkDoc' : 'bwkMore');
    if (e) e.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function bwkClose() { var x = document.getElementById('bwkSh'); if (x) x.remove(); }
  /* 예전 화면의 그 걸음으로 — 「자세히」 로 바꾸고 그 걸음을 엽니다 */
  function bwkPro(n) {
    try { localStorage.setItem(LSK, 'pro'); } catch (e) {}
    g.BA_UI = 'pro';
    if (typeof g.bsGo === 'function') g.bsGo(n); else g.render();
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') bwkClose(); });

  var CSS = [
    'body.bwk-on #bsSteps,body.bwk-on #baGrp,body.bwk-on #baDocBar,body.bwk-on .bar .bm{display:none!important}',
    '.bwk{--bk-ok:#0E7C4A;--bk-endo:#9A5B13;--bk-no:#C2410C;--bk-bad:#D92D20;max-width:1320px;margin:0 auto;padding-bottom:24px}',
    '.bwk button{font:inherit;cursor:pointer}',
    '.bwk-who{display:flex;align-items:flex-end;gap:10px;flex-wrap:wrap;background:#fff;border:1px solid var(--e-line,#E5E8EB);border-radius:var(--r1,16px);padding:12px 16px;margin:0 0 14px}',
    '.bwk-who .lg{font-weight:800;font-size:17px;color:var(--e-ink,#191F28);align-self:center}.bwk-who .lg small{font-size:14px;color:var(--e-sub,#4E5968);font-weight:700;margin-left:4px}',
    '.bwk-who .sp{flex:1}',
    '.bwk-f{display:flex;flex-direction:column;gap:3px;width:var(--w)}.bwk-f span{font-size:12px;color:var(--e-sub,#4E5968);font-weight:700}',
    '.bwk-f input,.bwk-f select{min-height:44px;padding:8px 10px;border:1px solid var(--e-line,#E5E8EB);border-radius:10px;font:inherit;font-size:15px;background:#fff;width:100%;box-sizing:border-box}',
    '.bwk-f input::placeholder{color:#B0B8C1}',
    '.bwk-lnk{appearance:none;background:none;border:0;color:var(--e-ora,#1A56DB);font-weight:700;min-height:44px;padding:0 6px}',
    '.bwk-tb{white-space:nowrap;appearance:none;min-height:44px;padding:0 16px;border-radius:12px;border:1px solid var(--e-line,#E5E8EB);background:#fff;color:var(--e-ink,#191F28);font-weight:800}',
    '.bwk-tb:hover,.bwk-b:hover{border-color:var(--e-ora,#1A56DB);color:var(--e-ora,#1A56DB)}',
    '.bwk-whofull{margin:-6px 0 14px}',
    '.bwk-grid{display:grid;grid-template-columns:minmax(0,1fr) 380px;gap:16px;align-items:start}',
    '.bwk-side{position:sticky;top:12px}',
    '.bwk-card{background:#fff;border:1px solid var(--e-line,#E5E8EB);border-radius:var(--r1,16px);padding:16px 18px;margin-bottom:14px}',
    '.bwk-card .hd{display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
    '.bwk-card h3{margin:0;font-size:18px;font-weight:800;color:var(--e-ink,#191F28);display:flex;align-items:center;gap:8px}',
    '.bwk-card h3 em{font-style:normal;color:var(--e-sub,#4E5968);font-size:14px;font-weight:700}',
    '.bwk-card .no{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--e-ora,#1A56DB);color:#fff;font-size:14px}',
    '.bwk-card .hd .r{margin-left:auto;display:flex;gap:6px;flex-wrap:wrap}',
    '.bwk-b{appearance:none;min-height:44px;padding:0 14px;border-radius:10px;border:1px solid var(--e-line,#E5E8EB);background:#fff;color:var(--e-ink,#191F28);font-weight:700;font-size:14px}',
    '.bwk-card .hint{margin:8px 0 10px;color:var(--e-sub,#4E5968);font-size:14px;line-height:1.55}',
    '.bwk-card #kbDrop:not(.on){display:none}',
    '.bwk-row{display:grid;grid-template-columns:minmax(0,1fr) auto auto auto;gap:10px;align-items:center;padding:10px 10px 10px 14px;border:1px solid var(--e-line,#E5E8EB);border-left:6px solid var(--bk-ok);border-radius:12px;margin-bottom:8px;background:#fff}',
    '.bwk-row.endo{border-left-color:var(--bk-endo);background:#FFFAF2}.bwk-row.cancel{border-left-color:var(--bk-bad);background:#FBF6F6}.bwk-row.new{border-left-color:var(--e-ora,#1A56DB)}',
    '.bwk-row.cancel .nm b,.bwk-row.cancel .pm{text-decoration:line-through;color:var(--e-mute,#6B7684)}',
    '.bwk-row .nm{min-width:0}.bwk-row .nm b{font-size:15px;color:var(--e-ink,#191F28);margin-right:6px}',
    '.bwk-row .nm small{display:block;color:var(--e-sub,#4E5968);font-size:13px;margin-top:2px}.bwk-row .nm em{font-style:normal;font-weight:700;color:var(--bk-endo)}.bwk-row.cancel .nm em{color:var(--bk-bad)}',
    '.bwk-row .pm{font-size:14px;color:var(--e-ink,#191F28);white-space:nowrap;text-align:right}.bwk-row .pm .ar{color:var(--e-mute,#6B7684)}',
    '.mt{color:var(--e-mute,#6B7684)}',
    '.bwk-tag{display:inline-block;font-size:12px;font-weight:700;padding:2px 7px;border-radius:999px;background:var(--e-tint,#EBF3FF);color:var(--e-ora,#1A56DB);margin-right:4px;vertical-align:1px}.bwk-tag.dn{background:#EEF1F4;color:#4E5968}',
    '.bwk-seg{display:inline-flex;border:1px solid var(--e-line,#E5E8EB);border-radius:12px;overflow:hidden;background:#F7F8FA}',
    '.bwk-seg button{appearance:none;border:0;background:transparent;min-height:44px;min-width:56px;padding:0 12px;font-weight:800;font-size:14px;color:var(--e-sub,#4E5968)}',
    '.bwk-seg button+button{border-left:1px solid var(--e-line,#E5E8EB)}',
    '.bwk-seg button.keep.on{background:var(--bk-ok);color:#fff}.bwk-seg button.endo.on{background:var(--bk-endo);color:#fff}.bwk-seg button.cancel.on{background:var(--bk-bad);color:#fff}',
    '.bwk-row .ed{display:flex;gap:4px}',
    '.bwk-ic{appearance:none;border:1px solid var(--e-line,#E5E8EB);background:#fff;border-radius:10px;min-height:44px;min-width:44px;padding:0 10px;display:inline-flex;align-items:center;gap:4px;font-size:13px;font-weight:700;color:var(--e-sub,#4E5968)}',
    '.bwk-ic.del:hover{border-color:var(--bk-bad);color:var(--bk-bad)}',
    '.bwk-edit{margin-bottom:8px}',
    '.bwk-none{padding:14px;border:1px dashed var(--e-line,#E5E8EB);border-radius:12px;color:var(--e-sub,#4E5968);font-size:14px}',
    '.bwk-sum{text-align:right;font-size:14px;color:var(--e-sub,#4E5968);margin-top:4px}.bwk-sum b{color:var(--e-ink,#191F28);font-size:16px;margin-left:6px}',
    '.bwk-gapk{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}',
    '.bwk-gapk div{background:#F7F8FA;border-radius:12px;padding:10px 12px}.bwk-gapk span{display:block;font-size:13px;color:var(--e-sub,#4E5968);font-weight:700}',
    '.bwk-gapk b{font-size:22px;color:var(--e-sub,#4E5968);font-weight:700}.bwk-gapk i.to{font-style:normal;font-weight:800;color:var(--bk-ok)}.bwk-gapk .h i.to{color:var(--bk-endo)}.bwk-gapk .x i.to{color:var(--bk-no)}',
    '.bwk-gapk i.to::before{content:"→";color:var(--e-mute,#6B7684);font-size:15px;font-weight:600;margin:0 7px;vertical-align:2px}',
    '.bwk-gapl{display:flex;flex-wrap:wrap;gap:6px}',
    '.bwk-gapl span{display:inline-flex;align-items:baseline;gap:5px;padding:7px 11px;border-radius:10px;font-size:14px;color:var(--e-ink,#191F28);border:1px solid var(--e-line,#E5E8EB)}',
    '.bwk-gapl span b{font-size:12px;padding:1px 6px;border-radius:6px}.bwk-gapl span.x b{color:#fff;background:var(--bk-no)}.bwk-gapl span.h b{color:#fff;background:var(--bk-endo)}.bwk-gapl small{color:var(--e-sub,#4E5968);font-size:12px}',
    '.bwk-gapl .more{appearance:none;border:0;background:none;color:var(--e-ora,#1A56DB);font-weight:700;min-height:44px;padding:0 6px}',
    '.bwk-ok{padding:10px 12px;border-radius:10px;background:#ECF8F1;color:var(--bk-ok);font-size:14px}',
    '.bwk-fine{font-size:12px;color:var(--e-sub,#4E5968);margin:10px 0 0;line-height:1.55}',
    '.bwk-res{background:#fff;border:1px solid var(--e-line,#E5E8EB);border-radius:var(--r1,16px);padding:18px}',
    '.bwk-res .hh{font-weight:800;font-size:16px;color:var(--e-ink,#191F28);margin-bottom:10px}',
    '.bwk-prem{display:grid;grid-template-columns:1fr auto 1fr;align-items:end;gap:8px}',
    '.bwk-prem span{display:block;font-size:13px;color:var(--e-sub,#4E5968);font-weight:700;margin-bottom:2px}.bwk-prem b{font-size:24px;color:var(--e-ink,#191F28);letter-spacing:-.5px}',
    '.bwk-prem b.up{color:var(--bk-bad)}.bwk-prem b.dn{color:var(--bk-ok)}.bwk-prem .ar{color:var(--e-mute,#6B7684);font-size:18px;padding-bottom:4px}',
    '.bwk-dl{margin-top:8px;padding:9px 12px;border-radius:10px;background:var(--e-tint,#EBF3FF);font-size:14px;color:var(--e-ink,#191F28)}',
    '.bwk-warn{margin-top:8px;padding:8px 12px;border-radius:10px;background:#FFF4E5;color:#7A3E00;font-size:13px}',
    '.bwk-cnt{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:12px}',
    '.bwk-cnt div{background:#F7F8FA;border-radius:12px;padding:9px 6px;text-align:center}.bwk-cnt b{display:block;font-size:20px;color:var(--e-ink,#191F28)}.bwk-cnt span{font-size:12px;color:var(--e-sub,#4E5968);font-weight:700}',
    '.bwk-cnt .up b{color:var(--bk-ok)}.bwk-cnt .dn b{color:var(--bk-bad)}',
    '.bwk-go{appearance:none;width:100%;margin-top:14px;min-height:60px;border:0;border-radius:14px;background:var(--e-ora,#1A56DB);color:#fff;font-size:17px;font-weight:800;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}',
    '.bwk-go small{font-size:12px;font-weight:600;opacity:.9}',
    '.bwk-acts{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}',
    '.bwk-acts button,.bwk-save button{appearance:none;min-height:44px;border:1px solid var(--e-line,#E5E8EB);background:#fff;border-radius:10px;font-size:14px;font-weight:700;color:var(--e-ink,#191F28);display:flex;align-items:center;gap:6px;padding:0 10px;text-align:left}',
    '.bwk-acts button:hover,.bwk-save button:hover{border-color:var(--e-ora,#1A56DB)}',
    '.bwk-save{display:grid;grid-template-columns:1.4fr 1fr;gap:6px;margin-top:8px}.bwk-save button{justify-content:center}.bwk-save button.out{opacity:.6}',
    '.bwk-cmpw{margin-top:4px}',
    '.bwk-cmpw .bmk-p{white-space:nowrap}',
    '.bwk-cmpw .bmk-tw{max-height:none!important}',   /* 판 X773 — 표가 제 안에서 따로 구르지 않게 */
    '.bwk-tail{margin-top:14px;scroll-margin-top:12px}.bwk-tail .bwk-sg{grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}.bwk-tail .bwk-sgh:first-of-type{margin-top:10px}',
    '.bwk-dock{display:none}',
    '.bwk-hero{background:#fff;border:1px solid var(--e-line,#E5E8EB);border-radius:var(--r1,16px);padding:26px 24px}',
    '.bwk-hero h2{margin:0 0 12px;font-size:22px;color:var(--e-ink,#191F28)}.bwk-hero h2 small{font-size:14px;color:var(--e-sub,#4E5968);font-weight:600;margin-left:8px}',
    '.bwk-flow{list-style:none;display:flex;gap:8px;flex-wrap:wrap;padding:0;margin:0 0 16px}',
    '.bwk-flow li{display:flex;align-items:center;gap:8px;background:#F7F8FA;border-radius:999px;padding:7px 14px 7px 7px;font-size:14px;font-weight:700;color:var(--e-ink,#191F28)}',
    '.bwk-flow li b{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--e-ora,#1A56DB);color:#fff;font-size:13px}',
    '.bwk-start{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}',
    '.bwk-start button{appearance:none;text-align:left;border:1px solid var(--e-line,#E5E8EB);background:#fff;border-radius:14px;padding:18px;min-height:120px;display:flex;flex-direction:column;gap:6px;color:var(--e-ink,#191F28)}',
    '.bwk-start button.pri{border:2px solid var(--e-ora,#1A56DB);background:var(--e-tint,#EBF3FF)}',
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
    '.bwk-sg button:hover{border-color:var(--e-ora,#1A56DB)}',
    '.bwk-sg .ic{position:absolute;left:12px;top:50%;transform:translateY(-50%);font-size:20px}.bwk-sg b{display:block;font-size:15px}.bwk-sg small{display:block;font-size:12px;color:var(--e-sub,#4E5968);margin-top:1px}',
    '@media (max-width:1080px){.bwk-grid{grid-template-columns:minmax(0,1fr)}.bwk-side{position:static}.bwk-res{margin-bottom:14px}}',
    '@media (max-width:640px){',
    ' .bwk-who{padding:10px 12px;gap:8px}.bwk-who .lg{flex:1 1 100%}.bwk-who .sp{display:none}',
    ' .bwk-f[style*="120px"]{flex:1 1 120px}',
    ' .bwk-tb{flex:1 1 40%;white-space:nowrap}.bwk-lnk{flex:1 1 100%;text-align:left}',
    ' .bwk-card{padding:14px 12px}.bwk-card .hd .r{margin-left:0;width:100%}.bwk-card .hd .r .bwk-b{flex:1}',
    ' .bwk-row{grid-template-columns:minmax(0,1fr) auto;padding:10px}',
    ' .bwk-row .bwk-seg{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,1fr)}',
    ' .bwk-row .ed{grid-column:2;grid-row:1}.bwk-row .pm{grid-column:1;grid-row:2;text-align:left}.bwk-row.new .pm{grid-row:2}',
    ' .bwk-ic .lb{display:none}',
    ' .bwk-start{grid-template-columns:1fr}.bwk-start button{min-height:88px}',
    ' .bwk-gapk b{font-size:18px}',
    ' .bwk-side{display:block}',
    ' .bwk{padding-bottom:84px}',
    ' .bwk-dock{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:800;gap:8px;align-items:center;padding:8px 10px calc(8px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid var(--e-line,#E5E8EB);box-shadow:0 -4px 16px rgba(0,0,0,.06)}',
    ' .bwk-dock .v{flex:1;min-width:0}.bwk-dock .v span{display:block;font-size:11px;color:var(--e-sub,#4E5968);font-weight:700}.bwk-dock .v b{font-size:14px;color:var(--e-ink,#191F28);white-space:nowrap}',
    ' .bwk-dock .v i.to{font-style:normal}.bwk-dock .v i.to::before{content:"→";margin:0 4px;color:var(--e-mute,#6B7684)}',
    ' .bwk-dock .v em{font-style:normal;font-size:12px;font-weight:800;margin-left:4px}.bwk-dock .v em.up{color:var(--bk-bad)}.bwk-dock .v em.dn{color:var(--bk-ok)}',
    ' .bwk-dock button{appearance:none;min-height:48px;min-width:48px;border-radius:12px;border:1px solid var(--e-line,#E5E8EB);background:#fff;font-size:18px}',
    ' .bwk-dock button.pri{background:var(--e-ora,#1A56DB);color:#fff;border:0;font-size:15px;font-weight:800;padding:0 14px}',
    '}',
    '@media print{.bwk-tail,.bwk-who,.bwk-dock,.bwk-side .bwk-go,.bwk-acts,.bwk-save,.bwk-seg,.bwk-row .ed,.bwk-card .hd .r{display:none!important}.bwk-grid{grid-template-columns:1fr}}'
  ].join('\n');
  function bwkCssOn() {
    if (document.getElementById('bwkCss')) return;
    var st = document.createElement('style'); st.id = 'bwkCss'; st.textContent = CSS;
    document.head.appendChild(st);
  }

  g.bwkUi = bwkUi; g.bwkOn = bwkOn; g.bwkSet = bwkSet; g.bwkPaint = bwkPaint; g.bwkHtml = bwkHtml;
  g.bwkWho = bwkWho; g.bwkSheet = bwkSheet; g.bwkClose = bwkClose; g.bwkPro = bwkPro;
  bwkCssOn();
})(window);
