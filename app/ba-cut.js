/* ══ ✂️ 해지하면 빠지는 담보 → 💯 한장 보험료 비교 (판 X807) ═══════════════════════
   사장님 말씀 (2026-12-09) —
     「해지하면, 어떤 담보가 해지되는지 띄워야지
       그리고 해지되는 담보를 -> 바로 보험료로 비교할수 있도록 한장보험료 비교로 연결시켜
       계속 연결이 끊기는데 안 끊기도록 페이지 불러오면 우선 저장해 새로 업데이트할때까지」

   ── 이 파일이 하는 일 ───────────────────────────────────────────────
   ① 「해지」 를 누른 계약 줄 바로 밑에 <b>빠지는 담보</b>를 전부 띄웁니다 — 담보마다
      바꾼 뒤에 어떻게 되는지(🟢 새 보험·다른 계약으로 그대로 · 🟠 줄어듦 · 🔴 없어짐)를 같이.
   ② 오른쪽 결과 칸에 「✂️ 해지하면 빠지는 담보」 한 덩이 — 없어짐 · 줄어듦 · 채워짐 수와
      <b>매달 아끼는 돈</b>(납입이 끝난 계약은 0 — 보장만 빠진다고 말합니다).
   ③ 「💯 이 담보로 한장 보험료 비교」 — 빠지는 담보를 한장비교(apex-hb-onecompare)의
      담보 묶음(needs)으로 옮겨 <b>새 창 하나</b>로 엽니다. 나이 · 성별만 싣습니다(이름 없음 · 3번).
   ④ 한장비교가 돌려준 월 보험료(apexOcResult)를 <b>이 기기에 저장</b>해 두고, 다시 비교해서
      새 금액이 올 때까지 그 자리에 계속 띄웁니다 — 창을 닫아도 · 새로고침해도 · 다른 메뉴에 갔다 와도.
      담보가 바뀌었으면 지운다고 하지 않고 「담보가 바뀌었습니다 — 다시 비교하면 새 금액으로」 라고 적습니다.
      ★ 창은 이름 붙은 <b>한 창</b>(apexBaOc)이라 누를 때마다 새 창이 늘지 않고 그 창이 새 조건으로 바뀝니다.

   ── 지키는 것 ─────────────────────────────────────────────────────
   ★ 숫자를 다시 세지 않습니다 (5번) — 바꾼 뒤 합계는 calc() · 보험료는 payCalc() 그대로.
   ★ 지어내지 않습니다 (1번) — 한장비교에 없는 담보(실손 · 일당 · 운전자 · 사망 …)는 「한장비교에 없는 담보」
     로 따로 적고 금액을 만들지 않습니다. 나이 · 성별을 모르면 창을 열지 않고 무엇을 채울지 말합니다.
   ★ 한장비교 금액은 <b>회사 한장비교 단순 보험료 · 설계사용</b>(고객 제시 불가)이라고 끝까지 적습니다.
     보험료 · 보장은 「심사 결과에 따릅니다」.
   ★ 이름은 전부 bct* · CSS 는 .bct* 안에만 (CLAUDE.md 11번).
   ══════════════════════════════════════════════════════════════════════ */
var BCT_OC_URL = 'https://apex-hb-onecompare.netlify.app/';
var BCT_OC_ORIGIN = 'https://apex-hb-onecompare.netlify.app';
var BCT_LS = 'apex_ba_oc_v1';   /* apex_ — 본인만 보는 서버 칸(apex_user_kv)으로 올라가 다른 기기에서도 그대로 (판 X465 · check-kvall). 이름 · 주민번호는 안 담깁니다 */
/* 한장비교 담보 묶음(needs) ← 이 화면 담보 — 묶음 안에서는 <b>가장 큰 금액</b> 하나(겹쳐 보는 담보라 더하지 않음) */
var BCT_NEED = [
  { key: 'cancer_diag',   t: '암 진단비',        ks: ['cancer', 'cancerI'] },
  { key: 'cancer_main',   t: '암 치료비',        ks: ['cantx', 'target', 'immuno', 'antican', 'anticanD'] },
  { key: 'cancer_nonpay', t: '비급여 암 치료비', ks: ['cantxN'] },
  { key: 'brain',         t: '뇌혈관',           ks: ['brain', 'stroke', 'brainh', 'braini'] },
  { key: 'heart',         t: '심장',             ks: ['heartA', 'heart', 'mi'] },
  { key: 'circ',          t: '2·3대 포괄',       ks: ['circD'] },
  { key: 'surgery',       t: '수술비',           ks: ['surg'] },
  { key: 'nsurg',         t: '큰 수술(1~5종)',   ks: ['surg5D'] },
  { key: 'care',          t: '간병 · 치매',      ks: ['ltcD', 'dem2'] }
];

function bctNm(k) { return (typeof beNm === 'function') ? beNm(k) : (SNAME[k] || NAME[k] || k); }
function bctAmt(k, v) { var u = UNIT[k] || 'L'; return (u === 'D' ? '하루 ' : u === 'M' ? '매달 ' : u === 'A' ? '한도 ' : '') + man(v) + '원'; }
function bctOrd(ks) {   /* STD 순서 그대로 — 암 → 뇌 → 심장 → 수술 … */
  var o = {}, n = 0; STD.forEach(function (g) { g.rows.forEach(function (r) { o[r.k] = n++; }); });
  return ks.sort(function (a, b) { return (o[a] === undefined ? 999 : o[a]) - (o[b] === undefined ? 999 : o[b]); });
}

/* ── 빠지는 담보 — 계약 하나(p) 또는 전체 ──
   해지: 그 계약 담보 전부 · 배서: 고친 뒤(cov2)에 없거나 줄어든 담보 */
function bctPolLost(p) {
  var a = p.act || 'keep', b = p.cov || {}, L = {}, k;
  if (a === 'cancel') { for (k in b) if (b.hasOwnProperty(k) && num(b[k]) > 0) L[k] = num(b[k]); }
  else if (a === 'endo') {
    var c2 = p.cov2 || {};
    for (k in b) if (b.hasOwnProperty(k) && num(b[k]) > 0) { var va = num(c2[k]); if (va === null || va < num(b[k])) L[k] = num(b[k]) - (va || 0); }
  }
  return L;
}
/* 담보 하나가 바꾼 뒤 어떻게 되나 — calc() 의 지금(b) · 바꾸면(a) 합계로만 */
function bctState(k, C) {
  var bb = C.b[k] || 0, aa = C.a[k] || 0;
  if (aa <= 0) return 'x';            /* 없어짐 */
  if (aa < bb) return 'h';            /* 줄어듦 */
  return 'o';                         /* 새 보험 · 다른 계약으로 그대로(또는 더) */
}
var BCT_ST = { x: ['없어짐', '바꾼 뒤 이 담보가 하나도 없습니다'], h: ['줄어듦', '바꾼 뒤 남는 금액이 지금보다 적습니다'], o: ['채워짐', '새 보험 · 남는 계약으로 지금만큼(또는 더) 남습니다'] };

function bctAll() {
  var C = calc(), keys = {}, pols = [], save = 0, saveKnown = true;
  S.before.forEach(function (p, i) {
    var a = p.act || 'keep'; if (a !== 'cancel' && a !== 'endo') return;
    var L = bctPolLost(p), pc = payCalc(p, 'before'), pa = a === 'endo' ? payCalc(p, 'after') : null, sv = null;
    if (a === 'cancel') sv = pc.done ? 0 : pc.prem;
    else if (pc.prem !== null && pa && pa.prem !== null) sv = pc.done ? 0 : Math.max(0, pc.prem - pa.prem);
    if (sv === null) saveKnown = false; else save += sv;
    pols.push({ p: p, i: i, act: a, lost: L, prem: pc.prem, done: pc.done, save: sv });
    for (var k in L) if (L.hasOwnProperty(k)) keys[k] = (keys[k] || 0) + L[k];
  });
  var st = { x: 0, h: 0, o: 0 }, ks = bctOrd(Object.keys(keys));
  ks.forEach(function (k) { st[bctState(k, C)]++; });
  return { C: C, pols: pols, keys: keys, ks: ks, st: st, save: saveKnown ? save : null };
}

/* ── 계약 한 줄 밑 — 빠지는 담보 칩 (ba-work.js polRow 가 부릅니다) ── */
function bctChips(L, C, max) {
  var ks = bctOrd(Object.keys(L)), more = 0;
  if (max && ks.length > max) { more = ks.length - max; ks = ks.slice(0, max); }
  return ks.map(function (k) {
    var s = bctState(k, C);
    return '<span class="bct-c ' + s + '" title="' + BCT_ST[s][1] + '"><b>' + BCT_ST[s][0] + '</b>' + esc(bctNm(k)) + ' <i>' + bctAmt(k, L[k]) + '</i></span>';
  }).join('') + (more ? '<span class="bct-c more">외 ' + more + '가지</span>' : '');
}
function bctRow(p, i) {
  var a = p.act || 'keep'; if (a !== 'cancel' && a !== 'endo') return '';
  var L = bctPolLost(p), n = Object.keys(L).length;
  if (!n) return a === 'cancel' ? '<div class="bct-row"><p class="bct-t">✂️ 이 계약에는 적힌 담보가 없습니다 — ✏️ 고치기에서 담보를 넣으면 무엇이 빠지는지 섭니다.</p></div>' : '';
  var C = calc(), nd = bctNeeds(L);
  return '<div class="bct-row ' + a + '"><p class="bct-t">' + (a === 'cancel' ? '✂️ 해지하면 빠지는 담보 <b>' + n + '가지</b>' : '✂️ 배서로 줄어드는 담보 <b>' + n + '가지</b>') +
    ' <small>색 = 바꾼 뒤 전체에서 어떻게 되나</small></p><div class="bct-cs">' + bctChips(L, C) + '</div>' +
    (nd.n ? '<button class="bct-go" onclick="bctOc(\'' + esc(p.id || ('b' + i)) + '\')">💯 이 담보로 한장 보험료 비교</button>' + bctResLine(p.id || ('b' + i), nd) : '') + '</div>';
}

/* ── 오른쪽 결과 칸 안 — 한 덩이 ── */
function bctBox() {
  var X = bctAll(); if (!X.pols.length) return '';
  var nC = X.pols.filter(function (x) { return x.act === 'cancel'; }).length;
  if (!X.ks.length) return '<div class="bct-box"><div class="hh">✂️ 해지 · 배서로 빠지는 담보</div><p class="bct-t">계약에 담보가 적혀 있지 않아 무엇이 빠지는지 셀 수 없습니다 — ✏️ 고치기에서 담보를 넣어 주세요.</p></div>';
  var nd = bctNeeds(X.keys);
  var sv = X.save === null ? '<b>모름</b> <small>(보험료를 안 적은 계약이 있습니다)</small>' : (X.save > 0 ? '<b>' + fee(X.save) + '</b>' : '<b>0원</b> <small>— 납입이 끝난 계약이라 보장만 빠집니다</small>');
  return '<div class="bct-box"><div class="hh">✂️ ' + (nC ? '해지' : '배서') + '하면 빠지는 담보 <em>' + X.ks.length + '가지</em></div>' +
    '<button class="bct-all" onclick="bctSumOpen()">📋 빠진 보장 한눈에 — 골라서 보험료 비교</button>' +
    '<div class="bct-k"><div class="x"><b>' + X.st.x + '</b><span>없어짐</span></div><div class="h"><b>' + X.st.h + '</b><span>줄어듦</span></div><div class="o"><b>' + X.st.o + '</b><span>채워짐</span></div></div>' +
    /* 결과 칸은 좁아 <b>없어짐 · 줄어듦</b>만 칩으로 — 채워짐까지 전부는 계약 줄 밑에 섭니다 */
    (X.st.x + X.st.h ? '<div class="bct-cs">' + bctChips(bctPick(X, ['x', 'h']), X.C) + '</div>' : '<p class="bct-t">🟢 빠지는 담보가 <b>모두</b> 새 보험 · 남는 계약으로 채워집니다.</p>') +
    (X.st.o && (X.st.x + X.st.h) ? '<p class="bct-t">🟢 채워지는 ' + X.st.o + '가지는 각 계약 줄 밑에 있습니다.</p>' : '') +
    '<p class="bct-sv">매달 아끼는 보험료 ' + sv + '</p>' +
    (X.st.x ? '<p class="bct-w">🔴 <b>없어지는 담보 ' + X.st.x + '가지</b> — 고객께 먼저 말씀드리고, 새 보험으로 채울지 함께 정하십시오.</p>' : '') +
    (nd.n ? '<button class="bct-go" onclick="bctOc(\'all\')">💯 빠지는 담보 전부 — 한장 보험료 비교</button>' + bctResLine('all', nd) :
      '<p class="bct-t">빠지는 담보가 한장비교에 없는 것(실손 · 일당 · 운전자 · 사망 등)뿐이라 금액 비교는 열지 않습니다.</p>') +
    '</div>';
}

/* ══ 📋 빠진 보장 한눈에 — 골라서 💯 한장 보험료 비교 (판 X818) ══════════════════════
   사장님 말씀 (2026-12-11) 「빠진 보험 보장들을 총 정리해서 한번에 띄우고
                            그 담보를 보험료 비교할 수 있도록 해야지」
   ① 해지 · 배서한 계약 <b>전부</b>에서 빠지는 담보를 한 화면에 — 묶음(암 · 뇌 · 심장 …)마다,
      담보마다 빠지는 금액 · 어느 계약에서 · 지금 → 바꾼 뒤 · 없어짐/줄어듦/채워짐.
   ② 담보마다 ☑ — 처음엔 🔴 없어짐 · 🟠 줄어듦이 골라져 있고 🟢 채워짐은 빠져 있습니다.
      고른 것(S.bctPick — 고객 자료와 같이 저장)만 한장비교로 보냅니다.
   ③ 한장비교에 없는 담보(실손 · 일당 · 운전자 · 사망 …)는 ☑ 를 세우지 않고 「한장비교에 없음」 이라 적습니다 —
      금액을 만들지 않습니다 (1번).
   ★ 다시 세지 않습니다 (5번) — 담보 · 상태 · 아끼는 돈은 bctAll() · bctState() 그대로, 보내기는 bctOc('pick') 하나. */
function bctMap(k) { for (var i = 0; i < BCT_NEED.length; i++) if (BCT_NEED[i].ks.indexOf(k) >= 0) return BCT_NEED[i]; return null; }
function bctPickOf(X) {
  var P = S.bctPick || {}, o = {};
  X.ks.forEach(function (k) { if (!bctMap(k)) return; o[k] = P.hasOwnProperty(k) ? !!P[k] : bctState(k, X.C) !== 'o'; });
  return o;
}
function bctPickSet(k, on) { S.bctPick = S.bctPick || {}; S.bctPick[k] = !!on; save(); bctSumPaint(); }
function bctPickAll(how) {   /* all · lost(없어짐 · 줄어듦만) · none */
  var X = bctAll(); S.bctPick = {};
  X.ks.forEach(function (k) { if (bctMap(k)) S.bctPick[k] = how === 'all' ? true : (how === 'none' ? false : bctState(k, X.C) !== 'o'); });
  save(); bctSumPaint();
}
function bctPolNm(x) { return x.p.nm || ('계약 ' + (x.i + 1)); }
function bctSumHtml() {
  var X = bctAll(), nd, pk = bctPickOf(X), nC = 0, nE = 0;
  X.pols.forEach(function (x) { if (x.act === 'cancel') nC++; else nE++; });
  var hh = '<div class="bct-sh"><b>📋 빠진 보장 한눈에</b><span>해지 · 배서로 빠지는 담보 전부 — 골라서 한장 보험료 비교</span><button class="bct-sx" onclick="bctSumClose()" aria-label="닫기">✕ 닫기</button></div>';
  if (!X.pols.length) return hh + '<div class="bct-sb"><p class="bct-t">아직 해지 · 배서한 계약이 없습니다 — 계약 줄에서 「해지」 나 「배서」 를 누르면 빠지는 담보가 여기 모입니다.</p></div>';
  if (!X.ks.length) return hh + '<div class="bct-sb"><p class="bct-t">해지 · 배서한 계약에 담보가 적혀 있지 않아 무엇이 빠지는지 셀 수 없습니다 — ✏️ 고치기에서 담보를 넣어 주세요.</p></div>';
  var sv = X.save === null ? '<b>모름</b> <small>보험료를 안 적은 계약이 있습니다</small>' : '<b>' + fee(X.save) + '</b>';
  var h = '<div class="bct-sk"><div><span>바꾸는 계약</span><b>' + (nC ? '해지 ' + nC + '건' : '') + (nC && nE ? ' · ' : '') + (nE ? '배서 ' + nE + '건' : '') + '</b></div>' +
    '<div><span>빠지는 담보</span><b>' + X.ks.length + '가지</b></div>' +
    '<div class="x"><span>🔴 없어짐</span><b>' + X.st.x + '</b></div><div class="h"><span>🟠 줄어듦</span><b>' + X.st.h + '</b></div><div class="o"><span>🟢 채워짐</span><b>' + X.st.o + '</b></div>' +
    '<div><span>매달 아끼는 보험료</span>' + sv + '</div></div>';
  /* 계약마다 한 줄 — 무엇을 바꿨나 */
  h += '<div class="bct-sp">' + X.pols.map(function (x) {
    var n = Object.keys(x.lost).length;
    return '<span class="' + x.act + '"><em>' + (x.act === 'cancel' ? '해지' : '배서') + '</em>' + esc(bctPolNm(x)) + ' <i>담보 ' + n + '가지' +
      (x.save === null ? ' · 월 모름' : (x.save > 0 ? ' · 월 ' + fee(x.save) + ' 아낌' : ' · 납입 끝남')) + '</i></span>'; }).join('') + '</div>';
  /* 묶음마다 — STD 순서 */
  var by = {}; X.ks.forEach(function (k) { by[k] = 1; });
  var from = function (k) { return X.pols.filter(function (x) { return x.lost[k] > 0; }).map(function (x) { return esc(bctPolNm(x)); }).join(' · '); };
  var rows = function (ks) {
    return ks.map(function (k) {
      var s = bctState(k, X.C), m = bctMap(k), on = !!pk[k];
      return '<label class="bct-sr ' + s + (m ? '' : ' nm') + (on ? ' on' : '') + '">' +
        (m ? '<input type="checkbox" ' + (on ? 'checked ' : '') + 'onchange="bctPickSet(\'' + k + '\',this.checked)" aria-label="' + esc(bctNm(k)) + ' 한장비교에 넣기">' : '<span class="bct-nb" title="한장비교에 없는 담보 — 금액을 만들지 않습니다">—</span>') +
        '<span class="n"><b>' + esc(bctNm(k)) + '</b><small>' + from(k) + (m ? '' : ' · 한장비교에 없음') + '</small></span>' +
        '<span class="v"><small>빠지는 금액</small><b>' + bctAmt(k, X.keys[k]) + '</b></span>' +
        '<span class="v"><small>지금 → 바꾼 뒤</small><b>' + man(X.C.b[k] || 0) + ' → ' + ((X.C.a[k] || 0) > 0 ? man(X.C.a[k]) : '0') + '</b></span>' +
        '<span class="s"><em>' + BCT_ST[s][0] + '</em></span></label>'; }).join('');
  };
  var seen = {};
  STD.forEach(function (gp) {
    var ks = gp.rows.map(function (r) { return r.k; }).filter(function (k) { return by[k] && !seen[k]; });
    if (!ks.length) return; ks.forEach(function (k) { seen[k] = 1; });
    h += '<div class="bct-sg"><h4>' + (gp.ic || '') + ' ' + esc(gp.mid || gp.big) + ' <small>' + ks.length + '가지</small></h4>' + rows(ks) + '</div>';
  });
  var rest = X.ks.filter(function (k) { return !seen[k]; });
  if (rest.length) h += '<div class="bct-sg"><h4>그 밖 <small>' + rest.length + '가지</small></h4>' + rows(rest) + '</div>';
  /* 고른 것 → 한장비교 */
  var L = bctLostOf('pick'); nd = bctNeeds(L);
  var nPick = Object.keys(L).length;
  var ft = '<div class="bct-sf"><div class="bct-sq"><button onclick="bctPickAll(\'lost\')">🔴🟠 없어짐 · 줄어듦만</button><button onclick="bctPickAll(\'all\')">☑ 전부</button><button onclick="bctPickAll(\'none\')">☐ 모두 빼기</button></div>' +
    (nd.n ? '<button class="bct-go" onclick="bctOc(\'pick\')">💯 고른 ' + nPick + '가지로 한장 보험료 비교 <small>(한장비교 묶음 ' + nd.n + '개)</small></button>' :
      '<p class="bct-t">☑ 고른 담보가 없습니다 — 비교할 담보를 골라 주세요.</p>') +
    (nd.n ? bctResLine('pick', nd) : '') +
    '<p class="bct-f">한장비교는 손보 종합(무해지) · 20년납/100세 조건 · 나이 · 성별만 보냅니다(이름 없음). 담보가 겹치는 묶음은 가장 큰 금액 하나로 봅니다. 보험료 · 보장은 심사 결과에 따릅니다.</p></div>';
  return hh + '<div class="bct-sb">' + h + '</div>' + ft;
}
function bctSumOpen() {
  if (!S.before.length) { toast('지금 보험부터 넣어 주세요', 4000); return; }
  var box = document.getElementById('bctSum');
  if (!box) { box = document.createElement('div'); box.id = 'bctSum'; box.className = 'noprint'; document.body.appendChild(box); box.onclick = function (e) { if (e.target === box) bctSumClose(); }; }
  box.innerHTML = '<div class="bct-sum" role="dialog" aria-label="빠진 보장 한눈에">' + bctSumHtml() + '</div>';
  box.style.display = 'flex'; BCT_SUM.on = true;
}
function bctSumPaint() { var box = document.getElementById('bctSum'); if (!box || !BCT_SUM.on) return; var sc = box.querySelector('.bct-sb'), y = sc ? sc.scrollTop : 0; box.firstChild.innerHTML = bctSumHtml(); sc = box.querySelector('.bct-sb'); if (sc) sc.scrollTop = y; }
function bctSumClose() { var box = document.getElementById('bctSum'); if (box) box.style.display = 'none'; BCT_SUM.on = false; }
var BCT_SUM = { on: false };
document.addEventListener('keydown', function (e) { if (BCT_SUM.on && (e.key === 'Escape' || e.key === 'Esc')) bctSumClose(); });

function bctPick(X, sts) { var o = {}; X.ks.forEach(function (k) { if (sts.indexOf(bctState(k, X.C)) >= 0) o[k] = X.keys[k]; }); return o; }

/* ── 한장비교 담보 묶음으로 옮기기 ── */
function bctNeeds(L) {
  var o = {}, n = 0, used = {}, miss = [];
  BCT_NEED.forEach(function (d) {
    var m = 0; d.ks.forEach(function (k) { if ((L[k] || 0) > m) m = L[k]; used[k] = 1; });
    if (m > 0) { o[d.key] = Math.round(m); n++; }
  });
  for (var k in L) if (L.hasOwnProperty(k) && !used[k] && L[k] > 0) miss.push(k);
  var sig = BCT_NEED.map(function (d) { return o[d.key] ? d.key + ':' + o[d.key] : ''; }).filter(Boolean).join(',');
  return { o: o, n: n, miss: bctOrd(miss), sig: sig };
}
function bctWho() {
  var w = S.who || {}, age = num(w.age), sx = String(w.sex || '');
  var sex = /^(남|M|m)/.test(sx) ? 'M' : (/^(여|F|f)/.test(sx) ? 'F' : '');
  return { age: age !== null && age > 0 && age < 100 ? Math.round(age) : null, sex: sex };
}
function bctLostOf(scope) {
  if (scope === 'all') return bctAll().keys;
  if (scope === 'pick') { var X = bctAll(), pk = bctPickOf(X), o = {}; X.ks.forEach(function (k) { if (pk[k]) o[k] = X.keys[k]; }); return o; }
  var p = S.before.filter(function (x, i) { return (x.id || ('b' + i)) === scope; })[0];
  return p ? bctPolLost(p) : {};
}
function bctOc(scope) {
  var W = bctWho(), nd = bctNeeds(bctLostOf(scope));
  if (!nd.n) { toast('한장비교에 있는 담보가 없습니다 (실손 · 일당 · 운전자 등은 한장비교에 없습니다)', 5000); return; }
  if (W.age === null || !W.sex) {
    toast('고객 칸에 나이 · 성별을 먼저 적어 주세요 — 보험료는 나이 · 성별로 달라서, 모르면 금액을 만들지 않습니다', 6000);
    try { var f = document.querySelector('.bwk-whofull input, .bwk-whofull select'); if (f) { f.scrollIntoView({ block: 'center', behavior: 'smooth' }); f.focus(); } } catch (e) {}
    return;
  }
  var rid = 'ba|' + scope + '|' + W.age + W.sex + '|' + nd.sig;
  var q = { from: 'insight', kind: 'F', ptype: '종합(무해지)', term: '20년/100세', age: W.age, sex: W.sex, needs: nd.sig, rid: rid.slice(0, 160) };
  if (/^https?:$/.test(location.protocol)) q.ret = location.origin;   /* 한장비교가 금액을 돌려보낼 곳 — 우리 CRM 주소만 받아 줍니다 */
  var u = BCT_OC_URL + '?' + Object.keys(q).map(function (k) { return k + '=' + encodeURIComponent(q[k]); }).join('&');
  /* 이름 붙은 한 창 — 누를 때마다 새 창이 늘지 않고 그 창이 새 조건으로 바뀝니다 */
  var w = null; try { w = window.open(u, 'apexBaOc'); } catch (e) {}
  if (!w) { toast('팝업이 막혀 한장비교 창을 못 열었습니다 — 주소창 오른쪽에서 팝업을 허용해 주세요', 7000); return; }
  BCT.wait[rid] = scope;
  var R = bctRes(); R[scope] = R[scope] || {}; R[scope].ask = { rid: rid, at: Date.now(), sig: nd.sig, age: W.age, sex: W.sex }; bctResSave(R);
  toast('💯 한장비교 창에서 금액을 띄웁니다 — 돌아오면 이 자리에 저장해 둡니다', 4000);
  bctRepaint();
}

/* ── 돌아온 금액 — 이 기기에 저장(다시 비교할 때까지 그대로) ── */
var BCT = { wait: {} };
function bctRes() { try { return JSON.parse(localStorage.getItem(BCT_LS) || '{}') || {}; } catch (e) { return {}; } }
function bctResSave(R) {
  var ks = Object.keys(R).sort(function (a, b) { return ((R[b].at || (R[b].ask && R[b].ask.at) || 0) - (R[a].at || (R[a].ask && R[a].ask.at) || 0)); });
  ks.slice(60).forEach(function (k) { delete R[k]; });
  try { localStorage.setItem(BCT_LS, JSON.stringify(R)); } catch (e) {}
}
function bctN(v) { return Math.max(0, Math.round(+v || 0)); }
function bctCol(x) { return x && typeof x === 'object' ? { co: String(x.co || '').slice(0, 40), pn: String(x.pn || '').slice(0, 80), t: bctN(x.t), miss: bctN(x.miss), rk: bctN(x.rk) } : null; }
window.addEventListener('message', function (e) {
  if (e.origin !== BCT_OC_ORIGIN) return;
  var d = e.data; if (!d || typeof d !== 'object' || typeof d.rid !== 'string' || d.rid.indexOf('ba|') !== 0) return;
  var scope = d.rid.split('|')[1] || 'all';
  if (d.type === 'apexOcNeedKey') { toast('회사 접속 열쇠가 만료됐어요 — 한장비교 창의 안내대로 🔑 를 다시 눌러 주세요', 6000); return; }
  if (d.type !== 'apexOcResult') return;
  var A = d.A || {}, R = bctRes(), sig = d.rid.split('|').slice(3).join('|');
  R[scope] = { at: Date.now(), rid: d.rid.slice(0, 160), sig: sig, none: d.none ? String(d.none).slice(0, 60) : '', pt: String(d.pt || '').slice(0, 60), n: bctN(d.n),
    A: { mine: bctCol(A.mine), best: bctCol(A.best) }, ask: (R[scope] || {}).ask || null };
  bctResSave(R); delete BCT.wait[d.rid];
  toast('💯 한장비교 금액을 받아 저장했습니다', 3000);
  bctRepaint();
});
function bctResLine(scope, nd) {
  var r = bctRes()[scope], h = '';
  if (nd.miss.length) h += '<p class="bct-t">한장비교에 없는 담보 <b>' + nd.miss.length + '가지</b>(' + nd.miss.slice(0, 4).map(function (k) { return esc(bctNm(k)); }).join(' · ') + (nd.miss.length > 4 ? ' …' : '') + ')는 금액에서 빠집니다.</p>';
  if (!r || (!r.A && !r.none)) return h + (r && r.ask ? '<p class="bct-t">⏳ 한장비교 창에서 금액이 오면 여기 저장됩니다.</p>' : '');
  var dt = new Date(r.at), when = (dt.getMonth() + 1) + '월 ' + dt.getDate() + '일';
  var old = r.sig !== nd.sig;
  if (r.none) return h + '<div class="bct-res' + (old ? ' old' : '') + '"><p>💰 ' + when + ' 한장비교: ' + esc(r.none) + '</p></div>';
  var b = r.A && r.A.best;
  var X = (scope === 'all' || scope === 'pick') ? bctAll() : null, sv = X ? X.save : null;
  if (scope !== 'all') { var p = S.before.filter(function (x, i) { return (x.id || ('b' + i)) === scope; })[0]; if (p) { var pc = payCalc(p, 'before'); sv = pc.done ? 0 : pc.prem; } }
  var cmp = '';
  if (b && b.t && sv !== null) {
    var nw = b.t / 10000;    /* 한장비교는 원 · 이 화면 보험료는 만원 — 견주기 전에 만원으로 (4번) 「원단위OK」 */
    cmp = '<div class="bct-vs"><div><span>해지로 아끼는 돈</span><b>' + fee(sv) + '</b></div><i>vs</i><div><span>같은 담보 새로 들면 (최저)</span><b>' + fee(nw) + '</b></div></div>' +
      '<p class="bct-t">' + (nw > sv ? '새로 들면 매달 <b>' + fee(nw - sv) + '</b> 더 듭니다' : (nw < sv ? '새로 들어도 매달 <b>' + fee(sv - nw) + '</b> 덜 듭니다' : '매달 같습니다')) + ' — 갱신 · 납입기간 · 보장 범위가 달라 <b>보험료만으로 정하지 마십시오</b>.</p>';
  }
  return h + '<div class="bct-res' + (old ? ' old' : '') + '">' +
    (old ? '<p class="bct-o">⚠ 담보가 바뀌었습니다 — 아래는 ' + when + '의 금액입니다. 다시 비교하면 새 금액으로 바뀝니다.</p>' : '') +
    '<p>💰 같은 담보 · 월 보험료 최저 <b>' + (b && b.t ? b.t.toLocaleString() + '원' : '—') + '</b>' + (b && b.co ? ' (' + esc(b.co) + ')' : '') + (r.n ? ' · ' + r.n + '곳 중' : '') + '</p>' + cmp +
    '<p class="bct-f">' + when + ' 저장 · ' + esc(r.pt || '종합(무해지) · 20년/100세') + ' · 회사 한장비교 <b>단순 보험료 · 설계사용(고객 제시 불가)</b> · 최종 금액은 회사 설계 시스템에서 · 보험료 · 보장은 <b>심사 결과에 따릅니다</b></p></div>';
}
function bctRepaint() { try { if (typeof render === 'function') render(); } catch (e) {} bctSumPaint(); }

(function () {
  var st = document.createElement('style'); st.id = 'bctCss'; st.textContent = [
    '.bct-row{grid-column:1/-1;margin-top:8px;padding:10px 12px;border-radius:10px;background:#FFF5F5;border:1px dashed #F3B4B4}',
    '.bct-row.endo{background:#FFF9EF;border-color:#F0CF97}',
    '.bct-t{margin:0 0 6px;font-size:13px;color:#4B5563;line-height:1.5}.bct-t small{color:#8B95A1;font-weight:600}',
    '.bct-cs{display:flex;flex-wrap:wrap;gap:6px}',
    '.bct-c{display:inline-flex;align-items:center;gap:6px;font-size:13px;padding:5px 9px;border-radius:8px;background:#fff;border:1px solid #E5E8EB;line-height:1.3}',
    '.bct-c b{font-size:11.5px;padding:2px 6px;border-radius:6px;color:#fff;white-space:nowrap;flex:none}',
    '.bct-c i{font-style:normal;color:#6B7684;font-weight:600;white-space:nowrap;flex:none}',
    '.bct-c.x b{background:#E03131}.bct-c.h b{background:#E8590C}.bct-c.o b{background:#2F9E44}',
    '.bct-c.x{border-color:#F5B5B5}.bct-c.more{color:#6B7684}',
    '.bct-go{margin-top:8px;width:100%;min-height:44px;border-radius:10px;border:0;background:#1B64DA;color:#fff;font-weight:800;font-size:14px;cursor:pointer}',
    '.bct-go:hover{background:#1957C2}',
    '.bct-box{margin:12px 0;padding:12px;border-radius:12px;background:#FFF8F8;border:1px solid #F7D4D4}',
    '.bct-box .hh{font-weight:800;font-size:15px;margin-bottom:8px}.bct-box .hh em{font-style:normal;color:#E03131}',
    '.bct-k{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:8px}',
    '.bct-k div{background:#fff;border-radius:8px;padding:6px;text-align:center}.bct-k b{display:block;font-size:20px}.bct-k span{font-size:12px;color:#6B7684}',
    '.bct-k .x b{color:#E03131}.bct-k .h b{color:#E8590C}.bct-k .o b{color:#2F9E44}',
    '.bct-sv{margin:8px 0 4px;font-size:14px}.bct-sv small{color:#6B7684}',
    '.bct-w{margin:6px 0;font-size:13px;color:#C92A2A;line-height:1.5}',
    '.bct-res{margin-top:8px;padding:10px;border-radius:10px;background:#EEF4FF;font-size:13.5px}.bct-res p{margin:0 0 4px}',
    '.bct-res.old{background:#F4F4F5;opacity:.92}.bct-o{color:#B45309;font-weight:700}',
    '.bct-vs{display:flex;align-items:center;gap:8px;margin:8px 0}.bct-vs div{flex:1;background:#fff;border-radius:8px;padding:8px;text-align:center}',
    '.bct-vs span{display:block;font-size:12px;color:#6B7684}.bct-vs b{font-size:16px}.bct-vs i{font-style:normal;color:#8B95A1;font-weight:800}',
    '.bct-f{font-size:11.5px;color:#6B7684;line-height:1.5}',
    '#bctSum{position:fixed;inset:0;z-index:9500;background:rgba(17,24,39,.55);display:none;align-items:center;justify-content:center;padding:16px}',
    '.bct-sum{background:#fff;border-radius:16px;width:min(980px,100%);max-height:calc(100vh - 32px);display:flex;flex-direction:column;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,.25)}',
    '.bct-sh{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid #EEF0F3}.bct-sh b{font-size:18px}.bct-sh span{flex:1;font-size:12.5px;color:#6B7684}',
    '.bct-sx{border:0;background:#F2F4F6;border-radius:10px;min-height:40px;padding:0 12px;font-weight:700;cursor:pointer}',
    '.bct-sb{overflow:auto;padding:12px 16px;flex:1}',
    '.bct-sk{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;margin-bottom:10px}.bct-sk div{background:#F7F8FA;border-radius:10px;padding:8px;text-align:center}',
    '.bct-sk span{display:block;font-size:11.5px;color:#6B7684}.bct-sk b{font-size:16px}.bct-sk .x b{color:#E03131}.bct-sk .h b{color:#E8590C}.bct-sk .o b{color:#2F9E44}',
    '.bct-sp{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}.bct-sp span{font-size:13px;padding:5px 9px;border-radius:8px;background:#FFF5F5;border:1px solid #F5C2C2}',
    '.bct-sp span.endo{background:#FFF9EF;border-color:#F0CF97}.bct-sp em{font-style:normal;font-weight:800;margin-right:5px;color:#C92A2A}.bct-sp .endo em{color:#B45309}.bct-sp i{font-style:normal;color:#6B7684}',
    '.bct-sg{margin-top:10px}.bct-sg h4{margin:0 0 5px;font-size:14px}.bct-sg h4 small{color:#8B95A1;font-weight:600}',
    '.bct-sr{display:grid;grid-template-columns:28px minmax(0,1.6fr) minmax(0,1fr) minmax(0,1fr) 64px;align-items:center;gap:8px;padding:8px 10px;border:1px solid #E5E8EB;border-radius:10px;margin-bottom:5px;cursor:pointer;background:#fff}',
    '.bct-sr.on{background:#F3F8FF;border-color:#A9C7F5}.bct-sr.nm{cursor:default;background:#FAFBFC}',
    '.bct-sr input{width:20px;height:20px;margin:0}.bct-nb{text-align:center;color:#ADB5BD}',
    '.bct-sr .n b{display:block;font-size:14px}.bct-sr small{display:block;font-size:11.5px;color:#8B95A1;font-weight:600}.bct-sr .v b{font-size:13.5px}',
    '.bct-sr .s em{font-style:normal;font-size:12px;font-weight:800;color:#fff;padding:3px 7px;border-radius:6px}.bct-sr.x .s em{background:#E03131}.bct-sr.h .s em{background:#E8590C}.bct-sr.o .s em{background:#2F9E44}',
    '.bct-sf{border-top:1px solid #EEF0F3;padding:10px 16px 12px;background:#FBFCFD;max-height:45vh;overflow:auto}',
    '.bct-sq{display:flex;gap:6px;flex-wrap:wrap}.bct-sq button{border:1px solid #D9DDE2;background:#fff;border-radius:8px;min-height:36px;padding:0 10px;font-size:12.5px;font-weight:700;cursor:pointer}',
    '.bct-go small{font-weight:600;opacity:.85}',
    '.bct-all{width:100%;min-height:44px;margin:0 0 8px;border-radius:10px;border:1px solid #1B64DA;background:#fff;color:#1B64DA;font-weight:800;font-size:14px;cursor:pointer}',
    '@media (max-width:720px){.bct-sh span{display:none}.bct-sk{grid-template-columns:repeat(3,minmax(0,1fr))}.bct-sr{grid-template-columns:24px minmax(0,1fr) auto;row-gap:2px}.bct-sr .v{grid-column:2/4;display:flex;gap:6px;align-items:baseline}.bct-sr .v small{display:inline}.bct-sr .s{grid-column:3;grid-row:1}#bctSum{padding:0}.bct-sum{max-height:100vh;height:100%;border-radius:0}}',
    '@media print{.bct-go,.bct-all,#bctSum{display:none}}'
  ].join('\n'); document.head.appendChild(st);
})();
