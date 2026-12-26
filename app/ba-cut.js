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
  { key: 'cancer_diag',   t: '암 진단비',        ks: ['cancer', 'cancerI'],                                        reco: 'cdiag' },
  { key: 'cancer_main',   t: '암 치료비',        ks: ['cantx', 'cantxG', 'target', 'immuno', 'antican', 'anticanD'], reco: 'ctreat' },
  { key: 'cancer_nonpay', t: '비급여 암 치료비', ks: ['cantxN'],                                                   reco: 'cnon' },
  { key: 'brain',         t: '뇌혈관',           ks: ['brain', 'stroke', 'brainh', 'braini'],                      reco: 'brain' },
  { key: 'heart',         t: '심장',             ks: ['heartA', 'heart', 'mi'],                                    reco: 'heart' },
  { key: 'circ',          t: '2·3대 포괄',       ks: ['circD'] },
  { key: 'surgery',       t: '수술비',           ks: ['surg'] },
  { key: 'nsurg',         t: '큰 수술(1~5종)',   ks: ['surg5D'],                                                   reco: 'surg' },
  { key: 'care',          t: '간병 · 치매',      ks: ['ltcD', 'dem2'],                                             reco: 'ltc' }
];
/* 🧩 보험추천 칸(reco) — 위 묶음의 reco 가 1차 · 한장비교에 묶음이 없는 담보만 여기 (판 X1035 · 겹치는 담보 없음).
   circD(순환계 <b>진단</b>) · surg(작은 질병수술비)는 추천 칸(순환계 <b>치료비</b> · 큰 수술)과 뜻이 달라 옮기지 않는다 (1번) */
var BCT_RECO_ADD = [
  { reco: 'care', ks: ['nurUD'] },
  { reco: 'circ', ks: ['cvTx', 'brainTx', 'heartTx'] }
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
    /* 판 X827 — 「📋 빠진 보장 한눈에」 는 🧰 메뉴 두 번째 칸 한 자리에만 (사장님 말씀 「오른쪽 메뉴에서 중복되는것은 삭제」) */
    '<div class="bct-k"><div class="x"><b>' + X.st.x + '</b><span>없어짐</span></div><div class="h"><b>' + X.st.h + '</b><span>줄어듦</span></div><div class="o"><b>' + X.st.o + '</b><span>채워짐</span></div></div>' +
    /* 결과 칸은 좁아 <b>없어짐 · 줄어듦</b>만 칩으로 — 채워짐까지 전부는 계약 줄 밑에 섭니다 */
    (X.st.x + X.st.h ? '<div class="bct-cs">' + bctChips(bctPick(X, ['x', 'h']), X.C) + '</div>' : '<p class="bct-t">🟢 빠지는 담보가 <b>모두</b> 새 보험 · 남는 계약으로 채워집니다.</p>') +
    (X.st.o && (X.st.x + X.st.h) ? '<p class="bct-t">🟢 채워지는 ' + X.st.o + '가지는 각 계약 줄 밑에 있습니다.</p>' : '') +
    '<p class="bct-sv">매달 아끼는 보험료 ' + sv + '</p>' +
    (X.st.x ? '<p class="bct-w">🔴 <b>없어지는 담보 ' + X.st.x + '가지</b> — 고객께 먼저 말씀드리고, 새 보험으로 채울지 함께 정하십시오.</p>' : '') +
    /* 판 X830 — 누르면 바로 바깥 창이 아니라 <b>따라가기</b>(고르기 → 열기 → 받기 → 말씀드리기). 결과는 그 걸음에서 받은 것 */
    /* 판 X831 — 「한번에 받아올수 없는지」: 큰 단추는 ⚡ 한 번에(나이 · 성별이 없으면 따라가기 ① 에 섭니다) · 작은 단추는 담보 보고 고르기 */
    (nd.n ? '<button class="bct-go" onclick="bctOcAll()">⚡ 빠진 보장 보험료 한 번에 받아오기</button>' +
      '<div class="bct-sq"><button onclick="bctSumOpen()">📋 담보 보고 골라서 · 한 걸음씩</button></div>' + bctResLine('pick', bctNeeds(bctLostOf('pick'))) +
      /* 판 X1156 — 받은 금액은 여기서도 보이지만 <b>한 창</b>(같은 담보 · 묶음별 · 말씀드리기)으로 크게 다시 엽니다 */
      (bctRes().pick && (bctRes().pick.A || bctRes().pick.none) ? '<button class="bct-all" onclick="bctSumOpen()">🪟 받은 금액 한 창으로 크게 보기</button>' : '') :
      '<p class="bct-t">빠지는 담보가 한장비교에 없는 것(실손 · 일당 · 운전자 · 사망 등)뿐이라 금액 비교는 열지 않습니다.</p>') +
    /* 판 X844 — 「빠진담보+부족한 부분들을 채웠을때 한장 보험료비교자료로」 — 빠진 것이 한장비교에 없어도 부족한 곳은 채울 수 있어 밖에 둡니다 */
    bctRecoBtn() +
    (typeof bflOpen === 'function' ? '<button class="bct-go2" onclick="bflOpen()">📄 빠진 것 + 부족한 곳 채우면 — 한장 보험료 비교 자료</button>' : '') +
    '</div>';
}

/* ══ 🧩 빠진 만큼 상품 추천 — 이 화면 위에 (판 X1035) ═════════════════════════════
   사장님 말씀 (2026-12-18) 「보장분석 전후 만들기에서도 잘 되는지 찾아봐
                             뺀 보장만큼 보험을 비교해서 바로 화면에 추천 띄울수 있도록」
   · 금액은 <b>diff(calc()).loss</b> — 「줄어드는 담보」 와 같은 수(새 보험 · 남는 계약으로 채워진 만큼은 이미 빠짐 · 5번)
   · 칸 옮기기는 BCT_NEED.reco + BCT_RECO_ADD 한 곳. 한 칸 안에서는 <b>가장 큰 금액 하나</b>(겹쳐 보는 담보라 더하지 않음 — bctNeeds 와 같은 셈)
   · 추천 엔진은 🧩 보험추천(insight-reco.html) 하나 — 그 화면을 「뺀 만큼」 으로 이 위에 띄운다
   · 주소에는 나이 · 성별 · 금액 · 담보 이름만 (이름 · 생년월일 · 주민번호 없음 · 3번) · 나이 · 성별을 모르면 짐작하지 않고 그 화면이 묻는다 (1번)
   · 추천 칸이 없는 담보(실손 · 사망 · 일당 …)는 버리지 않고 「설계서로」 이름을 넘긴다 */
function bctRecoGap() {
  var L = diff(calc()).loss, by = {}, g = {}, used = {}, miss = [], i;
  for (i = 0; i < L.length; i++) by[L[i].k] = L[i].v;
  BCT_NEED.concat(BCT_RECO_ADD).forEach(function (d) {
    if (!d.reco) return; var m = 0;
    d.ks.forEach(function (k) { if (by[k] > 0) { used[k] = 1; if (by[k] > m) m = by[k]; } });
    if (m > 0) g[d.reco] = Math.max(g[d.reco] || 0, d.reco === 'ltc' ? 1 : Math.round(m));
  });
  for (i = 0; i < L.length; i++) if (!used[L[i].k]) miss.push(bctNm(L[i].k));
  return { g: g, n: Object.keys(g).length, miss: miss };
}
function bctRecoUrl() {
  var R = bctRecoGap(), W = bctWho(), q = 'from=ba&gap=' + encodeURIComponent(Object.keys(R.g).map(function (k) { return k + ':' + R.g[k]; }).join(','));
  if (W.age !== null) q += '&age=' + W.age;
  if (W.sex) q += '&sex=' + W.sex;
  if (R.miss.length) q += '&miss=' + encodeURIComponent(R.miss.slice(0, 20).join('|'));
  return 'insight-reco.html?' + q;
}
function bctRecoBtn() {
  var R = bctRecoGap(); if (!R.n) return '';
  return '<button class="bct-go2 bct-rc" onclick="bctRecoOpen()">🧩 빠진 만큼 상품 추천 <small>' + R.n + '칸 · 이 화면에서</small></button>';
}
function bctRecoOpen() {
  var o = document.getElementById('bctReco');
  if (!o) { o = document.createElement('div'); o.id = 'bctReco'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', '빠진 만큼 상품 추천');
    o.innerHTML = '<div class="hd"><b>🧩 빠진 만큼 상품 추천</b><button type="button" onclick="bctRecoClose()">✕ 닫기</button></div><iframe title="빠진 만큼 상품 추천"></iframe>';
    document.body.appendChild(o); }
  o.querySelector('iframe').src = bctRecoUrl(); o.style.display = 'flex';
}
function bctRecoClose() { var o = document.getElementById('bctReco'); if (o) { o.style.display = 'none'; o.querySelector('iframe').src = 'about:blank'; } }
window.baRecoClose = bctRecoClose;   /* 추천 화면의 「← 컨설팅 자료」 가 부른다 */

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
  var X = bctAll(), pk = bctPickOf(X), nC = 0, nE = 0;
  X.pols.forEach(function (x) { if (x.act === 'cancel') nC++; else nE++; });
  /* 🪟 판 X1156 — 사장님 말씀 (2026-12-24) 「같은 담보였을때 이게 밑에 뜨는데 이거 한창으로 떠야지 안 헷갈리지」
     금액을 보내 받는 걸음(③ 받기 · ④ 말씀드리기)부터는 창을 <b>위 목록 · 아래 결과 두 칸</b>으로 나누지 않고
     결과 하나가 창 전체를 씁니다 — 스크롤도 하나. 담보 목록은 「▾ 다시 보기」 를 눌러야 결과 <b>밑에</b> 펴집니다. */
  var one = X.pols.length && X.ks.length && bctFlowOf(X).cur >= 3;
  var hh = '<div class="bct-sh"><b>💯 빠진 보장 → 보험료 비교</b><span>' + (one ? '받은 금액 — 이 한 창에서 다 봅니다' : '빠지는 담보 전부 — 아래 걸음대로 따라오세요') + '</span><button class="bct-sx" onclick="bctSumClose()" aria-label="닫기">✕ 닫기</button></div>';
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
  /* 판 X830 — 아래는 한 걸음씩 따라가기(bctFlowHtml) — 고르기 · 열기 · 받기 · 말씀드리기 */
  if (one) return hh + '<div class="bct-sb bct-one">' + bctFlowHtml(X) +
    '<button class="bct-lt" onclick="bctListTg()" aria-expanded="' + (BCT_SUM.list ? 'true' : 'false') + '">' + (BCT_SUM.list ? '▴ 빠지는 담보 목록 접기' : '▾ 빠지는 담보 ' + X.ks.length + '가지 · 고른 것 다시 보기') + '</button>' +
    (BCT_SUM.list ? '<div class="bct-ll">' + h + '</div>' : '') + '</div>';
  return hh + '<div class="bct-sb">' + h + '</div>' + bctFlowHtml(X);
}
function bctListTg() { BCT_SUM.list = !BCT_SUM.list; bctSumPaint(); }
/* ══ 💯 빠진 보장 → 보험료 비교 — 한 걸음씩 따라가기 (판 X830) ══════════════════════
   사장님 말씀 2026-12-12 「빠진 보험으로 보험료 비교하기 눌러서 그대로 따라갈수 있도록 시스템을 만들어」
   ■ 걸음은 <b>상태에서 읽습니다</b>(다시 세지 않음 · 5번) — ⓪ 나이 · 성별(S.who) → ① 고르기(S.bctFlow.ok === 고른 것의 sig)
     → ② 한장비교 열기(저장된 ask.sig) → ③ 금액 받기(돌아온 sig) → ④ 고객께 말씀드리기. 고른 것을 바꾸면 ① 로 돌아갑니다.
   ■ 걸음마다 <b>할 일 한 줄 · 단추 하나 · 고객에게 할 말</b> — 닫았다 열어도(새로고침해도) 그 걸음에서 다시 섭니다.
   ■ 한장비교 금액은 <b>설계사용</b> — 고객에게 할 말에는 숫자를 넣지 않습니다(「심사 결과에 따릅니다」 · 1번). */
function bctFlowOf(X) {
  var W = bctWho(), L = bctLostOf('pick'), nd = bctNeeds(L), r = bctRes().pick || null, F = S.bctFlow || {};
  var st = { who: W.age !== null && !!W.sex, pick: !!nd.n && F.ok === nd.sig, open: !!(r && r.ask && r.ask.sig === nd.sig),
    got: !!(r && (r.A || r.none) && r.sig === nd.sig) };
  var cur = !st.who ? 0 : (!st.pick ? 1 : (!st.open ? 2 : (!st.got ? 3 : 4)));
  return { W: W, L: L, nd: nd, r: r, st: st, cur: cur, n: Object.keys(L).length };
}
var BCT_STEPS = ['나이 · 성별', '비교할 담보 고르기', '한장비교 열기', '금액 받아 오기', '고객께 말씀드리기'];
function bctFlowOk() { var f = bctFlowOf(bctAll()); S.bctFlow = { ok: f.nd.sig }; save(); bctSumPaint(); }
function bctFlowBack() { S.bctFlow = {}; save(); bctSumPaint(); }
function bctWhoSet() {
  var a = document.getElementById('bctAge'), s = document.getElementById('bctSex');
  S.who = S.who || {}; if (a) S.who.age = String(a.value || '').replace(/[^\d]/g, ''); if (s) S.who.sex = s.value;
  save(); try { render(); } catch (e) {} bctSumPaint();
  /* ⚡ 로 들어왔다 나이 · 성별에서 멈췄으면 — 적고 누른 그 한 번으로 이어서 받아 옵니다 */
  if (BCT.auto && bctWho().age !== null && bctWho().sex) bctOcAll();
}
function bctNames(L, sts, X) { return bctOrd(Object.keys(L)).filter(function (k) { return !sts || sts.indexOf(bctState(k, X.C)) >= 0; }).map(bctNm); }
/* 고객에게 할 말 — 다정하게, 질문으로. 숫자는 이 화면이 셈한 것만(아끼는 보험료) · 한장비교 금액은 넣지 않는다 */
function bctTalk(X, f) {
  var x = bctNames(X.keys, ['x'], X), h = bctNames(X.keys, ['h'], X), o = bctNames(X.keys, ['o'], X), T = [];
  function me(t) { T.push(['me', t]); } function you(t) { T.push(['you', t]); } function tip(t) { T.push(['tip', t]); }
  me('{고객}님, 정리하시기 전에 제가 꼭 먼저 말씀드리고 싶은 게 있어서요. 잠깐 같이 봐 주실래요?');
  if (X.save !== null && X.save > 0) me('이렇게 바꾸시면 한 달에 ' + fee(X.save) + ' 정도 덜 내시게 돼요. 그건 좋은데요 —');
  if (x.length) me('대신 ' + x.slice(0, 3).join(', ') + (x.length > 3 ? ' 같은 ' + x.length + '가지' : '') + '는 바꾼 뒤엔 아예 없어져요. 이건 제가 숨기면 안 되는 거라서요.');
  if (h.length) me((x.length ? '그리고 ' : '') + h.slice(0, 3).join(', ') + (h.length > 3 ? ' 등' : '') + '는 지금보다 조금 줄어들어요.');
  if (!x.length && !h.length && o.length) me('빠지는 보장은 새로 드시는 보험이 다 채워 줘서, 지키실 건 그대로 지키면서 정리하시는 거예요.');
  you('아… 그게 빠지는 거예요? 그럼 어떡해요?');
  me('그래서 제가 미리 견줘 봤어요 — 같은 보장을 새로 드는 것과 지금 걸 그대로 두는 것 중에 뭐가 {고객}님께 나은지요.');
  me('정확한 금액은 회사 설계로 다시 뽑아서 보여 드릴게요. 보험료랑 보장은 심사 결과에 따라 조금 달라질 수 있거든요.');
  me('혹시 이 중에 「이건 꼭 남기고 싶다」 하시는 거 있으세요?');
  tip('한장비교 금액은 설계사용 단순 비교입니다 — 숫자를 고객께 그대로 말하지 말고, 남길 것 · 채울 것을 같이 정하는 데 쓰세요. 해지는 새 계약 승인(심사 통과)을 확인한 뒤에.');
  return '<div class="bct-rp">' + T.map(function (t) {
    var s = esc(String(t[1]).replace(/\{고객\}/g, '고객'));
    return t[0] === 'me' ? '<p class="me"><b>🧑‍💼 설계사</b>' + s + '</p>' : (t[0] === 'you' ? '<p class="you"><b>🙂 고객(이렇게 물으실 수 있어요)</b>' + s + '</p>' : '<p class="tip">💡 ' + s + '</p>');
  }).join('') + '</div>';
}
/* ⚡ 묶음별 금액 표 — 묶음마다 하나씩 새로 들 때의 최저 월 보험료(설계사용). 받는 중이면 ⏳, 안 받았으면 — (지어 채우지 않음 · 1번) */
function bctGrpHtml(nd) {
  if (nd.n < 2) return '';
  var R = bctRes(), any = false;
  var rows = BCT_NEED.filter(function (d) { return nd.o[d.key]; }).map(function (d) {
    var r = R['g:' + d.key], sig = d.key + ':' + nd.o[d.key], ok = r && (r.A || r.none) && r.sig === sig, b = ok && r.A ? r.A.best : null;
    var wait = !ok && (BCT.cur === (r && r.ask && r.ask.rid) || BCT.q.indexOf('g:' + d.key) >= 0);
    if (ok) any = true;
    return '<tr><td>' + esc(d.t) + '</td><td>' + man(nd.o[d.key]) + '원</td><td>' +
      (ok ? (r.none ? esc(r.none) : (b && b.t ? '<b>' + b.t.toLocaleString() + '원</b> <small>' + esc(b.co || '') + '</small>' : '—')) : (wait ? '⏳ 받는 중' : (r && r.A && r.sig !== sig ? '<small>예전 금액 — 다시 받기</small>' : '—'))) + '</td></tr>';
  }).join('');
  return '<div class="bct-gt"><div class="bct-fh">📊 묶음별 — 하나씩 새로 들면 (최저 · 월)</div><table><thead><tr><th>묶음</th><th>빠지는 금액</th><th>새로 들면</th></tr></thead><tbody>' + rows + '</tbody></table>' +
    '<p class="bct-f">묶음마다 따로 물은 단순 보험료 · 설계사용(고객 제시 불가) — 더해도 한 번에 든 금액과 같지 않을 수 있습니다' + (any ? '' : ' · 아직 받은 묶음이 없습니다') + '.</p></div>';
}
function bctGrpHas(nd) { var R = bctRes(); return BCT_NEED.some(function (d) { var r = R['g:' + d.key]; return nd.o[d.key] && r && (r.A || r.none) && r.sig === d.key + ':' + nd.o[d.key]; }); }
function bctKeyHtml() { return BCT.key ? '<p class="bct-o">🔑 회사 접속 열쇠가 만료됐어요 — 한장비교 창의 안내대로 🔑 를 다시 누르면 이어서 받아 옵니다.</p>' : ''; }
function bctFlowHtml(X) {
  var f = bctFlowOf(X), c = f.cur, body = '';
  var bar = '<div class="bct-fl">' + BCT_STEPS.map(function (t, i) {
    var done = i < c || (i === 4 && f.st.got);
    return '<button class="' + (i === c ? 'on' : (done ? 'done' : '')) + '"' + (i < c && i === 1 ? ' onclick="bctFlowBack(1)"' : (i < c && i === 2 ? ' onclick="bctOc(\'pick\')"' : ' disabled')) + '><i>' + (done && i !== c ? '✓' : (i + 1)) + '</i>' + t + '</button>'; }).join('') + '</div>';
  if (c === 0) body = '<p class="bct-fq"><b>먼저 나이 · 성별</b> — 보험료는 나이 · 성별로 달라서, 모르면 금액을 만들지 않습니다.</p>' +
    '<div class="bct-fw"><label>나이 <input id="bctAge" inputmode="numeric" value="' + esc(f.W.age === null ? '' : f.W.age) + '" placeholder="예: 45"></label>' +
    '<label>성별 <select id="bctSex"><option value="">고르기</option><option' + (f.W.sex === 'M' ? ' selected' : '') + '>남</option><option' + (f.W.sex === 'F' ? ' selected' : '') + '>여</option></select></label>' +
    '<button class="bct-go" onclick="bctWhoSet()">' + (BCT.auto ? '저장하고 ⚡ 바로 받아오기' : '저장하고 다음 →') + '</button></div>';
  else if (c === 1) body = '<p class="bct-fq"><b>비교할 담보를 ☑ 고르세요</b> — 위 목록에서 고릅니다. 처음엔 🔴 없어짐 · 🟠 줄어듦만 골라 두었어요.</p>' +
    '<div class="bct-sq"><button onclick="bctPickAll(\'lost\')">🔴🟠 없어짐 · 줄어듦만</button><button onclick="bctPickAll(\'all\')">☑ 전부</button><button onclick="bctPickAll(\'none\')">☐ 모두 빼기</button></div>' +
    (f.nd.n ? '<button class="bct-go1" onclick="bctOcAll()">⚡ 한 번에 받아오기 — 고른 ' + f.n + '가지 전체' + (f.nd.n > 1 ? ' + 묶음별 ' + f.nd.n + '가지' : '') + '</button>' +
      '<button class="bct-go" onclick="bctFlowOk()">☑ 이 ' + f.n + '가지로 비교할게요 → 한 걸음씩</button>' : '<p class="bct-t">☑ 한장비교에 있는 담보를 하나 이상 골라 주세요(실손 · 일당 · 운전자 · 사망은 한장비교에 없습니다).</p>') +
    '<p class="bct-fs">💬 고객께 — 「{고객}님, 이번에 정리하면 빠지는 보장이 있어서요, 그중에 다시 챙길 만한 것만 골라서 보험료를 한번 견줘 볼게요. 괜찮으세요?」</p>';
  else if (c === 2) body = '<p class="bct-fq"><b>한장비교 창을 엽니다</b> — 고른 ' + f.n + '가지 · ' + f.W.age + '세 ' + (f.W.sex === 'M' ? '남' : '여') + ' · 손보 종합(무해지) 20년납/100세. 이름은 보내지 않습니다.</p>' +
    '<button class="bct-go" onclick="bctOc(\'pick\')">💯 한장비교 창 열기 → 다음</button>' +
    (f.nd.n > 1 ? '<button class="bct-go2" onclick="bctOcAll()">⚡ 묶음별 금액까지 한 번에</button>' : '') +
    '<p class="bct-fs">💬 고객께 — 「잠깐만요, 여러 회사 걸 한 번에 견줘 볼게요. 금방 나와요 😊」</p>';
  else if (c === 3) body = '<p class="bct-fq"><b>⏳ 한장비교 창에서 금액이 뜨면 여기로 저절로 옵니다</b> — 창을 닫지 말고 금액이 뜰 때까지 기다리세요. 오면 다음 걸음으로 넘어갑니다.</p>' +
    bctKeyHtml() + (BCT.cur ? '<p class="bct-t">⚡ 차례로 받는 중 — 남은 묶음 ' + BCT.q.length + '가지</p>' : '') +
    '<div class="bct-sq"><button onclick="bctOc(\'pick\')">↻ 창 다시 열기</button><button onclick="bctFlowBack(1)">← 고른 것 바꾸기</button></div>' + bctResLine('pick', f.nd) + bctGrpHtml(f.nd);
  else body = '<p class="bct-fq"><b>✅ 금액을 받았습니다 — 이제 고객께 말씀드릴 차례예요</b> (아래 금액은 설계사만 봅니다)</p>' + bctKeyHtml() + bctResLine('pick', f.nd) + bctGrpHtml(f.nd) +
    (f.nd.n > 1 && !BCT.cur && !bctGrpHas(f.nd) ? '<div class="bct-sq"><button onclick="bctOcAll()">⚡ 묶음별 금액도 받아오기</button></div>' : '') +
    '<div class="bct-fh">🗣 이렇게 이야기해 보세요</div>' + bctTalk(X, f) +
    (typeof bflOpen === 'function' ? '<button class="bct-go1" onclick="bctSumClose();bflOpen()">📄 빠진 것 + 부족한 곳 채우면 — 한장 보험료 비교 자료</button>' : '') +
    '<div class="bct-sq"><button onclick="bctSumClose();btkOpen()">💬 카톡 정리로 보내기</button><button onclick="bctSumClose();go(\'show\')">▶ 고객에게 보여주기</button><button onclick="bctFlowBack(1)">↺ 다른 담보로 다시 비교</button></div>';
  return '<div class="bct-sf" id="bctFlow">' + bar + '<div class="bct-fc">' + body.replace(/\{고객\}/g, '고객') + '</div>' +
    '<p class="bct-f">한장비교는 손보 종합(무해지) · 20년납/100세 · 나이 · 성별만 보냅니다(이름 없음). 담보가 겹치는 묶음은 가장 큰 금액 하나로 봅니다. 보험료 · 보장은 심사 결과에 따릅니다.</p></div>';
}
function bctSumOpen() {
  if (!S.before.length) { toast('지금 보험부터 넣어 주세요', 4000); return; }
  var box = document.getElementById('bctSum');
  BCT_SUM.list = false;
  if (!box) { box = document.createElement('div'); box.id = 'bctSum'; box.className = 'noprint'; document.body.appendChild(box); box.onclick = function (e) { if (e.target === box) bctSumClose(); }; }
  box.innerHTML = '<div class="bct-sum" role="dialog" aria-label="빠진 보장 한눈에">' + bctSumHtml() + '</div>';
  box.style.display = 'flex'; BCT_SUM.on = true;
}
function bctSumPaint() { var box = document.getElementById('bctSum'); if (!box || !BCT_SUM.on) return; var sc = box.querySelector('.bct-sb'), y = sc ? sc.scrollTop : 0; box.firstChild.innerHTML = bctSumHtml(); sc = box.querySelector('.bct-sb'); if (sc) sc.scrollTop = y; }
function bctSumClose() { var box = document.getElementById('bctSum'); if (box) box.style.display = 'none'; BCT_SUM.on = false; }
var BCT_SUM = { on: false, list: false };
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
  /* 판 X844 — 📄 빠진 것 + 부족한 곳 채우면(ba-fill.js) — 채울 표는 거기 한 곳에서 셉니다 (5번) */
  if ((scope === 'fill' || /^fg:/.test(scope)) && typeof bflLostOf === 'function') return bflLostOf(scope);
  if (scope === 'pick') { var X = bctAll(), pk = bctPickOf(X), o = {}; X.ks.forEach(function (k) { if (pk[k]) o[k] = X.keys[k]; }); return o; }
  /* 판 X831 — 묶음 하나(g:cancer_diag …) — 고른 것 중 그 묶음 담보만 (⚡ 한 번에 받아오기가 묶음마다 하나씩 묻는다) */
  if (/^g:/.test(scope)) { var gd = BCT_NEED.filter(function (d) { return 'g:' + d.key === scope; })[0], all = bctLostOf('pick'), og = {};
    if (gd) gd.ks.forEach(function (k) { if (all[k]) og[k] = all[k]; }); return og; }
  var p = S.before.filter(function (x, i) { return (x.id || ('b' + i)) === scope; })[0];
  return p ? bctPolLost(p) : {};
}
function bctOc(scope, quiet) {
  var W = bctWho(), nd = bctNeeds(bctLostOf(scope));
  if (!nd.n) { if (!quiet) toast('한장비교에 있는 담보가 없습니다 (실손 · 일당 · 운전자 등은 한장비교에 없습니다)', 5000); return null; }
  if (W.age === null || !W.sex) {
    toast('고객 칸에 나이 · 성별을 먼저 적어 주세요 — 보험료는 나이 · 성별로 달라서, 모르면 금액을 만들지 않습니다', 6000);
    try { var f = document.querySelector('.bwk-whofull input, .bwk-whofull select'); if (f) { f.scrollIntoView({ block: 'center', behavior: 'smooth' }); f.focus(); } } catch (e) {}
    return null;
  }
  var rid = 'ba|' + scope + '|' + W.age + W.sex + '|' + nd.sig;
  var q = { from: 'insight', kind: 'F', ptype: '종합(무해지)', term: '20년/100세', age: W.age, sex: W.sex, needs: nd.sig, rid: rid.slice(0, 160) };
  if (/^https?:$/.test(location.protocol)) q.ret = location.origin;   /* 한장비교가 금액을 돌려보낼 곳 — 우리 CRM 주소만 받아 줍니다 */
  var u = BCT_OC_URL + '?' + Object.keys(q).map(function (k) { return k + '=' + encodeURIComponent(q[k]); }).join('&');
  /* 이름 붙은 한 창 — 누를 때마다 새 창이 늘지 않고 그 창이 새 조건으로 바뀝니다 */
  /* 판 X831 — 열어 둔 창이 있으면 그 창의 주소만 바꿉니다(⚡ 줄 세우기 중엔 누름 없이 넘어가야 해서 · 팝업 막힘 피함) */
  var w = null;
  try { if (BCT.w && !BCT.w.closed) { BCT.w.location.href = u; w = BCT.w; } } catch (e) { w = null; }
  if (!w) { try { w = window.open(u, 'apexBaOc'); } catch (e) {} BCT.w = w; }
  if (!w) { toast('팝업이 막혀 한장비교 창을 못 열었습니다 — 주소창 오른쪽에서 팝업을 허용해 주세요', 7000); return null; }
  BCT.wait[rid] = scope;
  var R = bctRes(); R[scope] = R[scope] || {}; R[scope].ask = { rid: rid, at: Date.now(), sig: nd.sig, age: W.age, sex: W.sex }; bctResSave(R);
  if (!quiet) toast('💯 한장비교 창에서 금액을 띄웁니다 — 돌아오면 이 자리에 저장해 둡니다', 4000);
  bctRepaint();
  return rid;
}
/* ⚡ 한 번에 받아오기 (판 X831 · 사장님 말씀 2026-12-12 「빠진보장 금액을 한번에 받아올수 없는지」)
   ■ 누름 한 번 — 고른 것 전부(pick) 한 번 + 묶음마다 하나씩(g:…) 을 <b>같은 한 창</b>에 차례로 묻고, 금액이 올 때마다 다음으로 넘어갑니다.
   ■ 한장비교는 회사 접속 열쇠가 있는 <b>그 창</b>에서만 금액이 나옵니다 — 창 없이 서버로 받는 길은 없습니다(우리 서버가 안 받음 · 7 · 9번).
   ■ 나이 · 성별이 없으면 열지 않고 따라가기 ① 에 세웁니다 — 지어내지 않습니다 (1번).
   ■ 고른 게 없으면 처음 값(없어짐 · 줄어듦)으로 고릅니다. 누르는 순간 「이걸로 비교」 도 같이 확인한 것으로 봅니다. */
function bctOcAll() {
  bctSumOpen();
  var W = bctWho(); if (W.age === null || !W.sex) { BCT.auto = true; bctSumPaint(); toast('나이 · 성별을 먼저 적어 주세요 — 적고 누르면 바로 받아 옵니다', 6000); return null; }
  BCT.auto = false;
  var nd = bctNeeds(bctLostOf('pick'));
  if (!nd.n) { bctPickAll('lost'); nd = bctNeeds(bctLostOf('pick')); }
  if (!nd.n) { toast('한장비교에 있는 담보가 없습니다 (실손 · 일당 · 운전자 등은 한장비교에 없습니다)', 5000); return null; }
  S.bctFlow = { ok: nd.sig }; save();
  BCT.q = nd.n > 1 ? BCT_NEED.filter(function (d) { return nd.o[d.key]; }).map(function (d) { return 'g:' + d.key; }) : [];
  BCT.key = false;
  var rid = bctOc('pick', true);
  BCT.cur = rid || ''; if (!rid) BCT.q = [];
  if (rid) toast('⚡ 한장비교 창 하나로 ' + (BCT.q.length + 1) + '번 차례로 받아 옵니다 — 창을 닫지 마세요', 5000);
  bctSumPaint();
  return rid;
}
function bctQNext(rid) {
  if (!rid || rid !== BCT.cur) return;
  var sc = BCT.q.shift(); if (!sc) { BCT.cur = ''; bctSumPaint(); if (typeof bflPaint === 'function') bflPaint(); return; }
  setTimeout(function () { var r = bctOc(sc, true); if (r) BCT.cur = r; else { BCT.cur = rid; bctQNext(rid); return; } bctSumPaint(); }, 400);
}

/* ── 돌아온 금액 — 이 기기에 저장(다시 비교할 때까지 그대로) ── */
var BCT = { wait: {}, q: [], cur: '', key: false, w: null };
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
  if (d.type === 'apexOcNeedKey') { if (!BCT.key) toast('회사 접속 열쇠가 만료됐어요 — 한장비교 창의 안내대로 🔑 를 다시 눌러 주세요', 6000); BCT.key = true; bctSumPaint(); return; }
  if (d.type !== 'apexOcResult') return;
  var A = d.A || {}, R = bctRes(), sig = d.rid.split('|').slice(3).join('|');
  R[scope] = { at: Date.now(), rid: d.rid.slice(0, 160), sig: sig, none: d.none ? String(d.none).slice(0, 60) : '', pt: String(d.pt || '').slice(0, 60), n: bctN(d.n),
    A: { mine: bctCol(A.mine), best: bctCol(A.best) }, ask: (R[scope] || {}).ask || null };
  bctResSave(R); delete BCT.wait[d.rid]; BCT.key = false;
  if (!BCT.q.length || d.rid !== BCT.cur) toast(BCT.cur === d.rid ? '⚡ 다 받았습니다 — 묶음별 금액까지 저장했습니다' : '💯 한장비교 금액을 받아 저장했습니다', 3000);
  bctRepaint(); bctQNext(d.rid);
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
function bctRepaint() { try { if (typeof render === 'function') render(); } catch (e) {} bctSumPaint(); if (typeof bflPaint === 'function') bflPaint(); }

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
    '.bct-go{margin-top:8px;width:100%;min-height:44px;border-radius:10px;border:0;background:#5025FF;color:#fff;font-weight:800;font-size:14px;cursor:pointer}',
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
    /* 판 X1156 — 한 창: 받은 뒤에는 따라가기 칸이 창 전체(높이 제한 · 위 테두리 없음) · 목록은 그 밑에 접어 둠 */
    '.bct-one .bct-sf{max-height:none;overflow:visible;border:0;padding:0;background:none}',
    '.bct-lt{display:block;width:100%;min-height:44px;margin:12px 0 0;border:1px dashed #C9CED6;background:#fff;border-radius:10px;font-size:13.5px;font-weight:700;color:#4E5968;cursor:pointer}',
    '.bct-ll{margin-top:10px}',
    '.bct-sq{display:flex;gap:6px;flex-wrap:wrap}.bct-sq button{border:1px solid #D9DDE2;background:#fff;border-radius:8px;min-height:36px;padding:0 10px;font-size:12.5px;font-weight:700;cursor:pointer}',
    '.bct-go small{font-weight:600;opacity:.85}',
    '.bct-all{width:100%;min-height:44px;margin:0 0 8px;border-radius:10px;border:1px solid #5025FF;background:#fff;color:#5025FF;font-weight:800;font-size:14px;cursor:pointer}',
    '@media (max-width:720px){.bct-sh span{display:none}.bct-sk{grid-template-columns:repeat(3,minmax(0,1fr))}.bct-sr{grid-template-columns:24px minmax(0,1fr) auto;row-gap:2px}.bct-sr .v{grid-column:2/4;display:flex;gap:6px;align-items:baseline}.bct-sr .v small{display:inline}.bct-sr .s{grid-column:3;grid-row:1}#bctSum{padding:0}.bct-sum{max-height:100vh;height:100%;border-radius:0}}',
    /* 판 X830 — 따라가기 */
    '.bct-fl{display:flex;gap:4px;margin-bottom:8px;overflow-x:auto}.bct-fl button{flex:1 0 auto;display:flex;align-items:center;gap:5px;border:1px solid #E5E8EB;background:#fff;border-radius:999px;min-height:34px;padding:0 10px;font-size:12.5px;font-weight:700;color:#8B95A1;white-space:nowrap}',
    '.bct-fl i{font-style:normal;display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;background:#F2F4F6;font-size:11px}',
    '.bct-fl button.on{border-color:#5025FF;color:#5025FF;background:#EEF4FF}.bct-fl button.on i{background:#5025FF;color:#fff}.bct-fl button.done{color:#5025FF;cursor:pointer}.bct-fl button.done i{background:#DCE8FC;color:#5025FF}',
    '.bct-fc{padding:10px 12px;border-radius:12px;background:#fff;border:1px solid #DCE8FC}.bct-fq{margin:0 0 8px;font-size:14px;line-height:1.55}',
    '.bct-fs{margin:8px 0 0;font-size:13.5px;line-height:1.6;color:#333D4B;background:#F7F8FA;border-radius:10px;padding:8px 10px}',
    '.bct-fw{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end}.bct-fw label{font-size:13px;font-weight:700;display:flex;flex-direction:column;gap:4px}.bct-fw input,.bct-fw select{min-height:44px;border:1px solid #D1D6DB;border-radius:10px;padding:0 10px;font-size:15px;width:110px}.bct-fw .bct-go{flex:1;min-width:180px;margin:0}',
    '.bct-fh{margin:10px 0 4px;font-weight:800;font-size:14px}',
    '.bct-go1{display:block;width:100%;min-height:48px;margin:6px 0;border:0;border-radius:12px;background:#5025FF;color:#fff;font-weight:800;font-size:15px;cursor:pointer}',
    '.bct-fc .bct-go1+.bct-go{background:#fff;color:#5025FF;border:1px solid #5025FF}',
    '.bct-go2{display:block;width:100%;min-height:44px;margin:6px 0 0;border:1px solid #5025FF;border-radius:12px;background:#fff;color:#5025FF;font-weight:800;font-size:14px;cursor:pointer}',
    '.bct-gt table{width:100%;border-collapse:collapse;font-size:13.5px}.bct-gt th{text-align:left;color:#6B7684;font-weight:700;font-size:12px;padding:4px 6px;border-bottom:1px solid #E5E8EB}.bct-gt td{padding:6px;border-bottom:1px solid #F2F4F6}.bct-gt small{color:#6B7684}',
    '.bct-rp p{margin:0 0 6px;font-size:14px;line-height:1.65;padding:8px 11px;border-radius:12px;max-width:92%}.bct-rp b{display:block;font-size:11.5px;color:#6B7684;margin-bottom:2px}',
    '.bct-rp .me{background:#EEF4FF}.bct-rp .you{background:#F2F4F6;margin-left:auto}.bct-rp .tip{background:#FFF8E6;color:#7A5B00;font-size:12.5px;max-width:100%}',
    '#bctReco{display:none;position:fixed;inset:0;z-index:9500;background:rgba(10,18,32,.55);flex-direction:column;padding:14px}',
    '#bctReco .hd{display:flex;align-items:center;justify-content:space-between;background:#fff;border-radius:12px 12px 0 0;padding:8px 12px;font-size:16px}',
    '#bctReco .hd button{min-height:40px;padding:0 14px;border-radius:10px;border:1px solid #D1D6DB;background:#fff;font-weight:700;cursor:pointer}',
    '#bctReco iframe{flex:1;border:0;background:#fff;border-radius:0 0 12px 12px;width:100%}',
    '.bct-rc small{font-weight:600;opacity:.8;margin-left:4px}',
    '@media print{.bct-go,.bct-all,#bctSum,.bct-rc,#bctReco{display:none}}'
  ].join('\n'); document.head.appendChild(st);
})();
