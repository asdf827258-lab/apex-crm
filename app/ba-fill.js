/* ══ 📄 빠진 보장 + 부족한 곳을 채우면 — 한장 보험료 비교 자료 (판 X844) ════════════════
   사장님 말씀 (2026-12-12) —
     「해지해서 빠진담보+부족한 부분들을 채웠을때 한장 보험료비교자료로 만들어서 바로 정리해줘」

   ── 이 파일이 하는 일 ───────────────────────────────────────────────
   ① <b>채울 보장 표</b> — 한장비교 묶음(BCT_NEED)마다
        빠진 것   = 해지 · 배서로 지금보다 줄어든 만큼(calc() 의 지금 − 바꾼 뒤 · 묶음 안에선 가장 큰 것 하나)
        더 부족한 것 = 빠진 것을 다시 채워도 <b>필요한 만큼</b>(fitCalc 의 fit)에 못 미치는 만큼 — 100만원 단위로 올림
        채울 금액 = 둘을 더한 것
      「부족」 은 전·후 판(ba-sig)의 8칸과 <b>같은 셈</b>(fitCalc) 하나만 씁니다 — 다시 세지 않습니다 (5번).
   ② 그 표 그대로 한장비교에 묻습니다 — 전체 한 번 + 묶음마다 하나씩, <b>같은 한 창</b>(bctOc · bctQNext 그대로).
   ③ 한 장으로 정리 — 지금 · 바꾸면 · <b>채우면</b> 월 보험료와 점수 · 채울 보장 표(묶음별 최저) ·
      한장비교에 없는 것(사망 · 장해 · 실손 …) · 설계사 정리 · 고객께 할 말 · 🖨 인쇄/PDF.

   ── 지키는 것 ─────────────────────────────────────────────────────
   ★ 지어내지 않습니다 (1번) — 필요한 만큼을 모르면(소득 · 생활비 · 기준 치료비가 비면) 「더 부족한 것」 칸은
     「모름」 이고 빠진 것만 채웁니다. 한장비교에 없는 담보는 금액을 만들지 않고 「따로 설계」 라고 적습니다.
   ★ 한장비교 금액은 <b>회사 한장비교 단순 보험료 · 설계사용(고객 제시 불가)</b> — 종이에도 끝까지 적고,
     「고객용으로」 를 누르면 그 금액 칸과 설계사 메모(정리 · 고객께 할 말)가 통째로 빠집니다. 고객께 할 말에는 한장비교 금액을 넣지 않습니다.
   ★ 이름은 싣지 않습니다(고객님 · 나이 · 성별만 · 3번). 보험료 · 보장은 「심사 결과에 따릅니다」.
   ★ 이름은 전부 bfl* · CSS 는 .bfl* 안에만 (CLAUDE.md 11번).
   ══════════════════════════════════════════════════════════════════════ */
/* 부족분을 어느 묶음에 얹나 — fitCalc 줄 → 한장비교 묶음(진단비로 채운다고 보고 묻습니다) */
var BFL_ROW = { cancer: 'cancer_diag', brain: 'brain', heart: 'heart', care: 'care' };

function bflUp(v) { return v > 0 ? Math.ceil(v / 100 - 1e-9) * 100 : 0; }   /* 만원 → 100만원 단위 올림 */

/* 채울 표 — 한 곳에서만 셉니다 (5번) */
function bflPlan() {
  var X = bctAll(), C = X.C, F = fitCalc(), d = {}, k;
  /* 빠진 것: 해지 · 배서한 계약의 담보 중, 바꾼 뒤 전체에서 지금보다 줄어든 만큼 */
  for (k in X.keys) if (X.keys.hasOwnProperty(k)) { var dv = Math.max(0, (C.b[k] || 0) - (C.a[k] || 0)); if (dv > 0) d[k] = dv; }
  var G = {}, other = [];
  BCT_NEED.forEach(function (n) {
    var m = 0, mk = '';
    n.ks.forEach(function (kk) { if ((d[kk] || 0) > m) { m = d[kk]; mk = kk; } });
    G[n.key] = { d: n, lost: Math.round(m), lostK: mk, extra: 0, ex: null, row: null };
  });
  for (k in d) if (d.hasOwnProperty(k) && !bctMap(k)) other.push(k);
  /* 더 부족한 것: fitCalc 줄마다 — 빠진 것을 다 채운 뒤에도 필요한 만큼에 못 미치는 만큼 */
  var rows = {}, outRows = [];
  F.rows.forEach(function (r) {
    rows[r.k] = r;
    var refill = 0;
    BCT_NEED.forEach(function (n) { var g = G[n.key]; if (g.lost > 0 && r.keys.indexOf(g.lostK) >= 0) refill += g.lost; });
    var ex = r.gapA === null ? null : Math.max(0, r.gapA - refill);
    var gk = BFL_ROW[r.k];
    if (gk) { G[gk].row = r; G[gk].ex = ex; G[gk].extra = ex === null ? 0 : bflUp(ex); G[gk].refill = refill; }
    else outRows.push({ r: r, ex: ex });
  });
  var L = {}, list = [];
  BCT_NEED.forEach(function (n) {
    var g = G[n.key]; g.fill = g.lost + g.extra;
    if (g.fill > 0) { L[n.ks[0]] = g.fill; list.push(g); }
    else if (g.row && g.ex === null && g.row.aft !== undefined) list.push(g);   /* 필요한 만큼을 몰라 비어 있는 줄 — 「모름」 으로 세운다 */
  });
  var nd = bctNeeds(L);
  /* 채우면 점수 — fitCalc 와 같은 식(scoreA)에서, 채운 줄만 바꿉니다 */
  var sc = [], unk = false;
  F.rows.forEach(function (r) {
    if (!(r.fit && r.fit > 0)) return;
    var gk = BFL_ROW[r.k], v = r.aft;
    if (gk) { var g = G[gk]; v = r.aft + (g.refill || 0) + g.extra; }
    sc.push(Math.min(100, v / r.fit * 100));
  });
  F.rows.forEach(function (r) { if (BFL_ROW[r.k] && r.gapA === null) unk = true; });
  var P = premCalc();
  return { X: X, F: F, G: G, list: list, other: bctOrd(other), d: d, outRows: outRows, L: L, nd: nd, unk: unk,
    scoreF: sc.length ? Math.round(sc.reduce(function (a, b) { return a + b; }, 0) / sc.length) : null, P: P };
}
/* bctLostOf('fill' · 'fg:묶음') 가 부릅니다 — 보내는 길은 bctOc 하나 (5번) */
function bflLostOf(scope) {
  var Q = bflPlan();
  if (scope === 'fill') return Q.L;
  var key = scope.slice(3), g = Q.G[key], o = {};
  if (g && g.fill > 0) o[g.d.ks[0]] = g.fill;
  return o;
}

/* ⚡ 채울 표로 한 번에 받아오기 — 전체 한 번 + 묶음마다 하나씩(같은 한 창) */
function bflOcAll() {
  var Q = bflPlan(), W = bctWho();
  if (!Q.nd.n) { toast('채울 보장이 한장비교에 있는 담보에 없습니다 — 금액을 만들지 않습니다', 5000); return null; }
  if (W.age === null || !W.sex) { toast('고객 칸에 나이 · 성별을 먼저 적어 주세요 — 보험료는 나이 · 성별로 달라서, 모르면 금액을 만들지 않습니다', 6000); bflPaint(); return null; }
  BCT.q = Q.nd.n > 1 ? BCT_NEED.filter(function (n) { return Q.nd.o[n.key]; }).map(function (n) { return 'fg:' + n.key; }) : [];
  BCT.key = false;
  var rid = bctOc('fill', true);
  BCT.cur = rid || ''; if (!rid) BCT.q = [];
  if (rid) toast('⚡ 한장비교 창 하나로 ' + (BCT.q.length + 1) + '번 차례로 받아 옵니다 — 창을 닫지 마세요', 5000);
  bflPaint();
  return rid;
}

/* 받은 금액 — 지금 표와 같은 조건(sig)일 때만 「지금 금액」, 아니면 「예전 금액」 */
function bflGot(scope, sig) {
  var r = bctRes()[scope];
  if (!r || (!r.A && !r.none)) return { r: r || null, ok: false, wait: !!(r && r.ask && (BCT.cur === r.ask.rid || BCT.q.indexOf(scope) >= 0)) };
  return { r: r, ok: r.sig === sig, old: r.sig !== sig, b: r.A ? r.A.best : null, none: r.none };
}
function bflWon(t) { return t ? Math.round(t).toLocaleString() + '원' : '—'; }

function bflHtml() {
  var Q = bflPlan(), P = Q.P, F = Q.F, W = bctWho(), h = '';
  var all = bflGot('fill', Q.nd.sig), best = all.ok && all.b && all.b.t ? all.b.t : 0;
  var fillMon = best ? P.monA + best / 10000 : null;   /* 한장비교는 원 · 이 화면은 만원 (4번) 「원단위OK」 */
  var dt = new Date(), when = dt.getFullYear() + '. ' + (dt.getMonth() + 1) + '. ' + dt.getDate() + '.';
  var who = (W.age !== null ? W.age + '세 ' : '') + (W.sex === 'M' ? '남' : (W.sex === 'F' ? '여' : ''));

  h += '<div class="bfl-hd"><div><b>한장 보험료 비교</b><span>빠진 보장 + 부족한 곳을 채우면</span></div>' +
    '<p>고객님' + (who ? ' · ' + esc(who) : '') + ' · ' + when + '<em class="bfl-oc">설계사용</em></p></div>';

  /* ① 세 칸 — 지금 · 바꾸면 · 채우면 */
  h += '<div class="bfl-3">' +
    '<div class="bfl-c now"><span>지금</span><b>' + fee(P.monB) + '</b><i>보장 점수 ' + (F.score === null ? '—' : F.score + '점') + '</i></div>' +
    '<div class="bfl-c aft"><span>바꾸면</span><b>' + fee(P.monA) + '</b><i>보장 점수 ' + (F.scoreA === null ? '—' : F.scoreA + '점') + '</i></div>' +
    '<div class="bfl-c fil"><span>빠진 것 + 부족한 곳 채우면</span><b class="bfl-oc">' + (fillMon === null ? '<small>한장비교에서 받아 오면 섭니다</small>' : fee(fillMon)) + '</b>' +
      '<i>보장 점수 ' + (Q.scoreF === null ? '—' : Q.scoreF + '점') + (Q.unk ? ' <small>(모르는 줄 빼고)</small>' : '') + '</i></div></div>';
  if (fillMon !== null) h += '<p class="bfl-say bfl-oc">바꾼 뒤 <b>' + fee(P.monA) + '</b>에 채울 보장 최저 <b>' + bflWon(best) + '</b>' + (all.b.co ? '(' + esc(all.b.co) + ')' : '') + '을 더하면 매달 <b>' + fee(fillMon) + '</b> — 지금보다 <b>' + fee(Math.abs(fillMon - P.monB)) + ' ' + (fillMon >= P.monB ? '더' : '덜') + '</b> 냅니다.</p>';
  else if (all.old) h += '<p class="bfl-say bfl-oc bfl-old">⚠ 채울 표가 바뀌었습니다 — 예전에 받은 금액은 쓰지 않습니다. 아래 ⚡ 로 다시 받아 오세요.</p>';

  /* ② 채울 보장 표 */
  h += '<h4 class="bfl-h">채울 보장 <small>금액 = 만원 · 묶음 안에서 겹치는 담보는 가장 큰 것 하나</small></h4>';
  if (!Q.list.length) h += '<p class="bfl-n">빠지는 담보도, 필요한 만큼보다 모자란 곳도 한장비교 묶음에는 없습니다 — 아무 금액도 만들지 않습니다.</p>';
  else {
    h += '<table class="bfl-t"><thead><tr><th>묶음</th><th class="k-b">지금<i class="bfl-ar"></i>바꾸면</th><th class="k-x">빠진 것</th><th class="k-g">더 부족한 것</th><th class="k-f">채울 금액</th><th class="bfl-oc">새로 들면 (최저 · 월)</th></tr></thead><tbody>' +
      Q.list.map(function (g) {
        var r = g.row, sig = g.d.key + ':' + g.fill, got = g.fill > 0 ? bflGot('fg:' + g.d.key, sig) : null;
        var ba = r ? man(r.now) + '<i class="bfl-ar"></i>' + man(r.aft) : '—';
        var oc = !got ? '—' : (got.ok ? (got.none ? esc(got.none) : (got.b && got.b.t ? '<b>' + bflWon(got.b.t) + '</b> <small>' + esc(got.b.co || '') + '</small>' : '—')) : (got.wait ? '⏳ 받는 중' : (got.old ? '<small>예전 금액 — 다시 받기</small>' : '—')));
        return '<tr data-g="' + g.d.key + '"><td><b>' + esc(g.d.t) + '</b>' + (r ? '<small>필요한 만큼 ' + (r.fit === null ? '모름' : man(r.fit)) + (r.fit && g.lost && r.aft >= r.fit ? '<em class="bfl-me"> · 바꿔도 넘어요 — 다시 채울지 여쭤보기</em>' : '') + '</small>' : '') + '</td>' +
          '<td class="k-b">' + ba + '</td><td class="k-x">' + (g.lost ? man(g.lost) : '—') + '</td>' +
          '<td class="k-g">' + (g.row ? (g.ex === null ? '<small>모름</small>' : (g.extra ? man(g.extra) : '—')) : '<small>셈 없음</small>') + '</td>' +
          '<td class="k-f">' + (g.fill ? '<b>' + man(g.fill) + '</b>' : '—') + '</td><td class="bfl-oc">' + oc + '</td></tr>';
      }).join('') + '</tbody></table>';
    h += '<p class="bfl-f">더 부족한 것 = 빠진 것을 다 채워도 <b>필요한 만큼</b>(전·후 판의 「부족」 과 같은 셈 · 치료비 + 그 기간 생활비)에 못 미치는 만큼 · 진단비로 채운다고 보고 100만원 단위로 올렸습니다.' +
      (Q.unk ? ' <b>「모름」</b> 줄은 소득 · 생활비 · 기준 치료비가 비어 필요한 만큼을 셀 수 없어 빠진 것만 채웁니다.' : '') + '</p>';
  }

  /* ③ 한장비교에 없는 것 — 금액을 만들지 않습니다 */
  var outs = [];
  Q.outRows.forEach(function (o) { if (o.ex) outs.push('<li><b>' + esc(o.r.t) + '</b> 바꾼 뒤 필요한 만큼보다 <b>' + man(o.ex) + '</b> 모자람</li>'); });
  if (Q.other.length) outs.push('<li><b>빠지는 담보</b> ' + Q.other.map(function (k) { return esc(bctNm(k)) + ' ' + bctAmt(k, Q.d[k]); }).join(' · ') + '</li>');
  if (!F.have.silA) outs.push('<li><b>실손의료비</b> 바꾼 뒤 없음</li>');
  if (outs.length) h += '<h4 class="bfl-h">한장비교에 없는 것 <small>따로 설계 · 이 종이에선 금액을 만들지 않았습니다</small></h4><ul class="bfl-u">' + outs.join('') + '</ul>';

  /* ④ 정리 · 고객께 할 말 (한장비교 금액은 넣지 않습니다 — 설계사용) */
  var lostN = Q.list.filter(function (g) { return g.lost > 0; }), gapN = Q.list.filter(function (g) { return g.extra > 0; });
  var nm = function (A) { return A.map(function (g) { return g.d.t; }).join(' · '); };
  h += '<div class="bfl-me"><h4 class="bfl-h">정리 <small>설계사 메모</small></h4><ul class="bfl-u">' +
    (lostN.length ? '<li>바꾸면 <b>' + esc(nm(lostN)) + '</b> 보장이 빠집니다 — 다시 채울지 먼저 여쭙니다.</li>' : '') +
    (gapN.length ? '<li>원래도 <b>' + esc(nm(gapN)) + '</b> 쪽이 필요한 만큼보다 모자랐습니다 — 같이 채우면 한 번에 정리됩니다.</li>' : '') +
    '<li>바꾸면 매달 <b>' + fee(Math.abs(P.monA - P.monB)) + ' ' + (P.monA >= P.monB ? '더' : '덜') + '</b> 내고, 보장 점수는 <b>' + (F.scoreA === null ? '—' : F.scoreA) + '점</b>' +
      (Q.scoreF !== null ? '<i class="bfl-ar"></i>다 채우면 <b>' + Q.scoreF + '점</b>' : '') + '입니다.</li></ul>';
  var first = gapN[0] || lostN[0];
  h += '<div class="bfl-talk"><b>💬 고객께 이렇게</b>' +
    '<p>「고객님, 이번에 정리하면 보험료는 ' + (P.monA >= P.monB ? '조금 더 드는' : '조금 줄어드는') + '데요, 그 대신 빠지는 보장이 있어서 먼저 보여 드리고 싶었어요.」</p>' +
    (first ? '<p>「특히 <b>' + esc(first.d.t) + '</b> 쪽은 ' + (first.extra > 0 ? '원래도 조금 모자랐거든요. 혹시 이 부분은 평소에 걱정되신 적 있으셨어요?' : '이번에 빠지게 돼요. 이건 남겨 두시는 게 마음 편하실까요?') + '」</p>' : '') +
    '<p>「빠지는 것하고 모자란 곳을 한 번에 채우면 어떻게 되는지, 여러 회사 걸 견줘 봤어요. 금액은 심사 결과에 따라 달라질 수 있어서 대략 이 정도구나 하고 봐 주시면 돼요.」</p>' +
    '<p>「다 채우실 필요는 없어요. 이 중에 꼭 챙기고 싶으신 게 있으실까요?」</p></div></div>';

  h += '<p class="bfl-ft"><span class="bfl-oc">새로 들면 · 채우면 금액 = 회사 한장비교 <b>단순 보험료 · 설계사용(고객 제시 불가)</b> · 손보 종합(무해지) · 20년납/100세 · 나이 · 성별만 보냈습니다(이름 없음) · 묶음마다 따로 물은 금액은 더해도 한 번에 든 금액과 같지 않을 수 있습니다 · 최종 금액은 회사 설계 시스템에서 · </span>' +
    '지금 · 바꾸면 보험료와 점수는 이 앱이 적힌 증권으로 셈한 것입니다 · 보험료 · 보장은 <b>심사 결과에 따릅니다</b>.</p>';
  return h;
}

/* ══ 🙈 고객용 — 시그널플래너처럼 한눈에 (판 X846) ══════════════════════════════════════
   사장님 말씀 (2026-12-12) 「고객용 화면도 시그널플래너처럼 더 직관적으로 바꿔줘」
   설계사용 표(숫자 칸 다섯)를 가리는 것이 아니라 <b>고객이 읽는 한 장을 따로</b> 세웁니다 —
     ① 점수 원 셋 — 지금(빨강) · 바꾸면(파랑) · 함께 채우면(보라) · 아래에 월 보험료(지금 · 바꾸면만)
     ② 한 줄 말 — 무엇이 빠지고 무엇이 원래 모자랐는지, 채우면 점수가 어떻게 되는지
     ③ 묶음 카드 — 판정(○ 충분 · △ 부족 · ✕ 없음)이 지금 → 바꾸면 → 채우면 으로 어떻게 바뀌나 +
        막대 셋(지금 · 바꾸면 · 채우면 · 세로선 = 필요한 만큼) + 쉬운 말 한 줄
     ④ 따로 함께 볼 것 — 한장비교에 없는 것(장해 · 수술 · 입원 …) — 금액을 만들지 않습니다
   ★ 셈은 설계사용과 <b>같은 bflPlan() 하나</b>, 판정 · 기호 · 점수 원은 전·후 판(ba-sig)의 것을 빌려 씁니다 (5번).
   ★ 한장비교 금액 · 회사 이름 · 설계사 메모는 <b>처음부터 그리지 않습니다</b> — 숨긴 것이 아니라 없습니다(회사 한장비교 = 고객 제시 불가).
   ★ 「채우면」 보험료는 적지 않습니다 — 「함께 확인해요 · 심사 결과에 따릅니다」 (1번 · 2번).
   ★ 기호는 SVG(bsgSym) · 화살표는 CSS(.bfl-ar) — 이 화면의 그림 바꾸개가 글자 기호를 빈 그림으로 바꿉니다. */
function bflCustRow(g) {
  var r = g.row; if (!r) return null;
  var filled = r.aft + (g.refill || 0) + g.extra;
  var rateF = r.fit > 0 ? Math.round(filled / r.fit * 100) : null;
  return { b: bsgRs(r.rate, r.now), a: bsgRs(r.rateA, r.aft), f: bsgRs(rateF, filled), filled: filled };
}
function bflCustHtml() {
  var Q = bflPlan(), P = Q.P, F = Q.F, W = bctWho(), h = '';
  var dt = new Date(), when = dt.getFullYear() + '. ' + (dt.getMonth() + 1) + '. ' + dt.getDate() + '.';
  var who = (W.age !== null ? W.age + '세 ' : '') + (W.sex === 'M' ? '남' : (W.sex === 'F' ? '여' : ''));
  var ar = '<i class="bfl-ar"></i>';
  h += '<div class="bfc-hd"><div><b>고객님 보장 리포트</b><span>정리하면 빠지는 것 + 원래 모자랐던 곳을 함께 채우면</span></div>' +
    '<p>고객님' + (who ? ' · ' + esc(who) : '') + ' · ' + when + '</p></div>';

  /* ① 점수 원 셋 */
  var step = function (cls, t, sc, sub) {
    return '<div class="bfc-s ' + cls + '"><span class="t">' + t + '</span>' + (sc === null || sc === undefined ? '<span class="bfc-nos">점수 —</span>' : bsgRing(sc, cls)) + '<span class="m">' + sub + '</span></div>';
  };
  h += '<div class="bfc-3">' + step('now', '지금', F.score, '월 ' + fee(P.monB)) + '<i class="bfc-ar" aria-hidden="true"></i>' +
    step('aft', '바꾸면', F.scoreA, '월 ' + fee(P.monA)) + '<i class="bfc-ar" aria-hidden="true"></i>' +
    step('fil', '함께 채우면', Q.scoreF, '보험료는 함께 확인해요') + '</div>';

  /* ② 한 줄 말 */
  var lostN = Q.list.filter(function (g) { return g.lost > 0; }), gapN = Q.list.filter(function (g) { return g.extra > 0; });
  var nm = function (A) { return A.map(function (g) { return g.d.t; }).join(' · '); };
  var say = [];
  if (lostN.length) say.push('정리하면 <b class="bfc-x">' + esc(nm(lostN)) + '</b> 보장이 빠지고');
  if (gapN.length) say.push('<b class="bfc-gp">' + esc(nm(gapN)) + '</b> 쪽은 원래도 조금 모자랐어요');
  var tail = (Q.scoreF !== null && F.score !== null) ? '함께 채우면 보장 점수가 <b class="bfc-f">' + F.score + '점' + ar + Q.scoreF + '점</b>이 돼요.' : '함께 채우면 아래처럼 바뀌어요.';
  h += '<p class="bfc-say">' + (say.length ? say.join(', ') + '. ' : '') + tail + '</p>';

  /* ③ 묶음 카드 */
  if (!Q.list.length) h += '<p class="bfc-none">빠지는 보장도, 필요한 만큼보다 모자란 곳도 없어요.</p>';
  else {
    h += '<h4 class="bfc-h">보장 점검 결과 <small>금액 = 만원</small></h4><div class="bfc-gs">';
    Q.list.forEach(function (g) {
      var r = g.row, s = bflCustRow(g); if (!r || !s) return;
      var mx = Math.max(r.now || 0, r.aft || 0, s.filled, r.fit > 0 ? r.fit : 0) || 1;
      var w = function (v) { return Math.round(Math.max(0, v) / mx * 1000) / 10; };
      var ln = r.fit > 0 ? '<i class="need" style="left:' + w(r.fit) + '%"></i>' : '';
      var bar = function (cls, t, v, base) {
        return '<div class="bfc-b ' + cls + '"><span>' + t + '</span><div class="tr">' +
          (base !== undefined ? '<i class="bf aft" style="width:' + w(base) + '%"></i><i class="bf add" style="left:' + w(base) + '%;width:' + w(v - base) + '%"></i>' : '<i class="bf" style="width:' + w(v) + '%"></i>') +
          ln + '</div><b>' + (v > 0 ? man(v) : '없음') + '</b></div>';
      };
      var tg = function (k, lab, st) { return '<span class="bfc-st ' + k + '"><small>' + lab + '</small><i class="s-' + st + '">' + bsgSym(st) + '</i><b>' + BSG_LB[st] + '</b></span>'; };
      var note = [];
      if (g.lost > 0) note.push('바꾸면 <b class="bfc-x">' + man(g.lost) + '</b>이 빠져요');
      if (g.ex === null) note.push('필요한 만큼을 아직 몰라 빠진 것만 다시 채워요');
      else if (g.extra > 0) note.push('원래도 <b class="bfc-gp">' + man(g.extra) + '</b> 모자랐어요');
      if (g.lost > 0 && r.fit > 0 && r.aft >= r.fit) note.push('바꿔도 필요한 만큼은 넘어요 — 다시 채울지는 함께 정해요');
      else if (g.fill > 0) note.push('<b class="bfc-f">' + man(g.fill) + '</b> 채우면 ' + (r.fit > 0 ? (s.filled >= r.fit ? '필요한 만큼을 넘어요' : '필요한 만큼에 가까워져요') : '빠지기 전만큼 돼요'));
      h += '<div class="bfc-g" data-g="' + g.d.key + '" data-b="' + s.b + '" data-a="' + s.a + '" data-f="' + s.f + '">' +
        '<div class="gh"><b>' + esc(g.d.t) + '</b><div class="sts">' + tg('now', '지금', s.b) + '<i class="bfl-ar"></i>' + tg('aft', '바꾸면', s.a) + '<i class="bfl-ar"></i>' + tg('fil', '채우면', s.f) + '</div></div>' +
        bar('now', '지금', r.now || 0) + bar('aft', '바꾸면', r.aft || 0) + bar('fil', '채우면', s.filled, r.aft || 0) +
        '<p class="nt">' + note.join(' · ') + (r.fit > 0 ? '<small>세로선 = 필요한 만큼 ' + man(r.fit) + '</small>' : '') + '</p></div>';
    });
    h += '</div>';
  }

  /* ④ 따로 함께 볼 것 — 금액(보험료)을 만들지 않습니다 */
  var outs = [];
  Q.outRows.forEach(function (o) { if (o.ex) outs.push('<li><i class="s-x">' + bsgSym('h') + '</i><b>' + esc(o.r.t) + '</b> 필요한 만큼보다 ' + man(o.ex) + ' 모자라요</li>'); });
  if (Q.other.length) outs.push('<li><i class="s-x">' + bsgSym('x') + '</i><b>빠지는 보장</b> ' + Q.other.map(function (k) { return esc(bctNm(k)) + ' ' + bctAmt(k, Q.d[k]); }).join(' · ') + '</li>');
  if (!F.have.silA) outs.push('<li><i class="s-x">' + bsgSym('x') + '</i><b>실손의료비</b> 바꾼 뒤 없어요</li>');
  if (outs.length) h += '<h4 class="bfc-h">따로 함께 볼 것 <small>설계사와 하나씩 짚어 봐요</small></h4><ul class="bfc-o">' + outs.join('') + '</ul>';

  h += '<p class="bfl-ft">점수 · 지금 · 바꾸면 보험료는 적힌 증권으로 셈한 것이에요 · 필요한 만큼 = 치료비 + 그 기간 생활비(사내 상담 기준) · 「채우면」 은 설계사와 함께 정하는 안이고 보험료는 함께 확인해요 · 보험료 · 보장은 <b>심사 결과에 따릅니다</b>.</p>';
  return h;
}

function bflBar() {
  var Q = bflPlan(), W = bctWho(), busy = BCT.cur && /\|(fill|fg:)/.test(BCT.cur);
  return '<div class="bfl-bar">' +
    (W.age === null || !W.sex ? '<span class="bfl-w">나이 · 성별을 고객 칸에 적어야 받아 옵니다 — 모르면 금액을 만들지 않습니다</span>' :
      (Q.nd.n ? '<button class="bfl-go" onclick="bflOcAll()">' + (busy ? '⏳ 받는 중 — 남은 묶음 ' + BCT.q.length + '가지' : '⚡ 이 표로 한장비교 한 번에 받아오기') + '</button>' : '')) +
    (BCT.key ? '<span class="bfl-w">🔑 회사 접속 열쇠가 만료됐어요 — 한장비교 창의 🔑 를 다시 누르면 이어서 받아 옵니다</span>' : '') +
    '<button onclick="bflCust()" class="bfl-sm" id="bflCustBtn">' + (BFL.cust ? '🔓 설계사용으로' : '🙈 고객용으로 (한장비교 금액 빼기)') + '</button>' +
    '<button onclick="bflPrint()" class="bfl-sm">🖨 인쇄 · PDF</button>' +
    '<button onclick="bflClose()" class="bfl-sm">✕ 닫기</button></div>';
}

var BFL = { on: false, cust: false };
function bflOpen() {
  var box = document.getElementById('bfl');
  if (!box) { box = document.createElement('div'); box.id = 'bfl'; box.className = 'bfl-ov'; box.onclick = function (e) { if (e.target === box) bflClose(); }; document.body.appendChild(box); }
  BFL.on = true; box.style.display = 'flex'; document.body.classList.add('bfl-on');
  bflPaint();
}
function bflPaint() {
  var box = document.getElementById('bfl'); if (!box || !BFL.on) return;
  var sc = box.querySelector('.bfl-pg'), top = sc ? sc.scrollTop : 0;
  box.innerHTML = '<div class="bfl-pg' + (BFL.cust ? ' cust' : '') + '">' + bflBar() + '<div class="bfl-sh' + (BFL.cust ? ' bfc' : '') + '" id="bflSheet">' + (BFL.cust ? bflCustHtml() : bflHtml()) + '</div></div>';
  sc = box.querySelector('.bfl-pg'); if (sc) sc.scrollTop = top;
}
function bflClose() { var box = document.getElementById('bfl'); if (box) box.style.display = 'none'; BFL.on = false; document.body.classList.remove('bfl-on'); }
function bflCust() { BFL.cust = !BFL.cust; bflPaint(); }
function bflPrint() { try { window.print(); } catch (e) {} }
document.addEventListener('keydown', function (e) { if (BFL.on && (e.key === 'Escape' || e.key === 'Esc')) bflClose(); });

(function () {
  var st = document.createElement('style'); st.id = 'bflCss'; st.textContent = [
    '#bfl{position:fixed;inset:0;z-index:9600;background:rgba(17,24,39,.55);display:none;align-items:flex-start;justify-content:center;overflow:auto;padding:16px}',
    'body.bfl-on{overflow:hidden}',
    '.bfl-pg{width:min(860px,100%);font-family:Pretendard,-apple-system,"Apple SD Gothic Neo",sans-serif;color:#141824}',
    '.bfl-bar{position:sticky;top:0;z-index:2;display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:10px;padding:8px;border-radius:16px;background:#fff;box-shadow:0 6px 20px rgba(0,0,0,.12)}',
    '.bfl-go{flex:1 1 260px;min-height:46px;border:0;border-radius:12px;background:#5025FF;color:#fff;font-weight:800;font-size:15px;cursor:pointer}',
    '.bfl-sm{min-height:44px;border:1px solid #DDE0E6;background:#fff;border-radius:12px;padding:0 12px;font-weight:700;font-size:13.5px;cursor:pointer}',
    '.bfl-w{flex:1 1 100%;font-size:13px;color:#B45309;font-weight:700}',
    '.bfl-sh{background:#fff;border-radius:24px;padding:26px 28px;box-shadow:0 10px 30px rgba(0,0,0,.14)}',
    '.bfl-hd{display:flex;justify-content:space-between;align-items:flex-end;gap:10px;flex-wrap:wrap;border-bottom:2px solid #141824;padding-bottom:10px;margin-bottom:14px}',
    '.bfl-hd b{display:block;font-size:24px;letter-spacing:-.5px}.bfl-hd span{font-size:14px;color:#5F6573;font-weight:700}',
    '.bfl-hd p{margin:0;font-size:13px;color:#5F6573}.bfl-hd em{font-style:normal;margin-left:6px;padding:2px 8px;border-radius:999px;background:#F2EEFF;color:#5025FF;font-weight:800;font-size:12px}',
    '.bfl-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}',
    '.bfl-c{border-radius:18px;padding:14px 14px 12px;min-width:0}.bfl-c span{display:block;font-size:13px;font-weight:800}.bfl-c b{display:block;font-size:23px;margin:4px 0 2px;letter-spacing:-.5px}.bfl-c i{font-style:normal;font-size:12.5px;color:#5F6573;font-weight:700}',
    '.bfl-c b small{font-size:13px;color:#8B90A0;font-weight:700}',
    '.bfl-c.now{background:#FFF1F0}.bfl-c.now span,.bfl-c.now b{color:#D92D20}',
    '.bfl-c.aft{background:#EAF3FF}.bfl-c.aft span,.bfl-c.aft b{color:#1B64DA}',
    '.bfl-c.fil{background:#F2EEFF}.bfl-c.fil span,.bfl-c.fil b{color:#3D12E6}',
    '.bfl-say{margin:10px 0 0;padding:10px 12px;border-radius:14px;background:#F6F7F9;font-size:14.5px;line-height:1.6}.bfl-say b{color:#3D12E6}.bfl-old{color:#B45309}',
    '.bfl-h{margin:18px 0 6px;font-size:16px}.bfl-h small{font-size:12px;color:#8B90A0;font-weight:600;margin-left:6px}',
    '.bfl-t{width:100%;border-collapse:collapse;font-size:14px}.bfl-t th{font-size:12px;color:#5F6573;text-align:right;padding:6px 8px;border-bottom:1px solid #ECEDF1;white-space:nowrap}.bfl-t th:first-child{text-align:left}',
    '.bfl-t td{padding:9px 8px;border-bottom:1px solid #F2F3F6;text-align:right;vertical-align:middle}.bfl-t td:first-child{text-align:left}.bfl-t td small{display:block;font-size:11.5px;color:#8B90A0;font-weight:600}',
    '.bfl-t td:not(:first-child){white-space:nowrap}.bfl-ar{display:inline-block;width:14px;height:10px;margin:0 5px;vertical-align:middle;background:currentColor;opacity:.55;clip-path:polygon(0 40%,62% 40%,62% 0,100% 50%,62% 100%,62% 60%,0 60%)}',
    '.bfl-t td.k-b{color:#5F6573}.bfl-t th.k-x,.bfl-t td.k-x{color:#D92D20}.bfl-t th.k-g,.bfl-t td.k-g{color:#B45309}.bfl-t th.k-f,.bfl-t td.k-f{color:#3D12E6}.bfl-t td.k-f b{font-size:15px}',
    '.bfl-t td.bfl-oc b{color:#141824}.bfl-t td.bfl-oc small{display:inline}',
    '.bfl-f,.bfl-n{font-size:12px;color:#5F6573;line-height:1.55;margin:6px 0 0}',
    '.bfl-u{margin:0;padding-left:18px;font-size:14px;line-height:1.7}',
    '.bfl-talk{margin-top:14px;padding:12px 14px;border-radius:16px;background:#F6F7F9}.bfl-talk>b{display:block;font-size:13px;color:#5F6573;margin-bottom:4px}.bfl-talk p{margin:0 0 6px;font-size:14.5px;line-height:1.6}',
    '.bfl-ft{margin:16px 0 0;padding-top:10px;border-top:1px solid #ECEDF1;font-size:11.5px;color:#8B90A0;line-height:1.6}',
    '.bfl-me{font-style:normal}',
    /* 🙈 고객용 — 시그널플래너 옷(흰 카드 · 큰 원 · 보라 강조) · 지금 빨강 / 바꾸면 파랑 / 채우면 보라 */
    '.bfc-hd{display:flex;justify-content:space-between;align-items:flex-end;gap:10px;flex-wrap:wrap;margin-bottom:16px}.bfc-hd b{display:block;font-size:26px;letter-spacing:-.6px}.bfc-hd span{font-size:14.5px;color:#5F6573;font-weight:700}.bfc-hd p{margin:0;font-size:13px;color:#8B90A0}',
    '.bfc-3{display:grid;grid-template-columns:minmax(0,1fr) 22px minmax(0,1fr) 22px minmax(0,1fr);align-items:center;gap:6px;padding:18px 12px;border-radius:22px;background:#F6F7F9}',
    '.bfc-s{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;min-width:0}.bfc-s .t{font-size:14px;font-weight:800}.bfc-s .m{font-size:13.5px;font-weight:700;color:#3A3F4B}.bfc-s.fil .m{color:#5025FF;font-size:12.5px}',
    '.bfc-s.now .t{color:#D92D20}.bfc-s.aft .t{color:#1B64DA}.bfc-s.fil .t{color:#5025FF}.bfc-s .bsg-ring{width:84px;height:84px}.bfc-s .bsg-ring svg{width:84px;height:84px}.bfc-s .bsg-ring b{font-size:23px}',
    '.bsg-ring.fil .bg{stroke:#E3DBFF}.bsg-ring.fil .fg{stroke:#5025FF}.bsg-ring.fil b{color:#3D12E6}.bfc-nos{font-size:14px;color:#8B90A0;font-weight:700;padding:28px 0}',
    '.bfc-ar{display:block;width:18px;height:14px;background:#C9CDD5;clip-path:polygon(0 38%,58% 38%,58% 0,100% 50%,58% 100%,58% 62%,0 62%)}',
    '.bfc-say{margin:12px 0 0;padding:13px 16px;border-radius:16px;background:#F2EEFF;font-size:16px;line-height:1.6;font-weight:600}.bfc-say .bfc-x{color:#D92D20}.bfc-say .bfc-gp{color:#B45309}.bfc-say .bfc-f{color:#3D12E6}',
    '.bfc-h{margin:20px 0 8px;font-size:17px}.bfc-h small{font-size:12px;color:#8B90A0;font-weight:600;margin-left:6px}',
    '.bfc-gs{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:10px}',
    '.bfc-g{border:1px solid #ECEDF1;border-radius:20px;padding:14px 14px 12px;min-width:0}.bfc-g[data-f="o"]{border-color:#C9BDFF;box-shadow:0 0 0 2px #F2EEFF inset}',
    '.bfc-g .gh{display:flex;flex-direction:column;gap:8px;margin-bottom:8px}.bfc-g .gh>b{font-size:17px}',
    '.bfc-g .sts{display:grid;grid-template-columns:minmax(0,1fr) 10px minmax(0,1fr) 10px minmax(0,1fr);align-items:center;gap:3px}.bfc-g .sts .bfl-ar{width:10px;margin:0;color:#C9CDD5;opacity:1}',
    '.bfc-st{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 2px;border-radius:12px;background:#F6F7F9;min-width:0}.bfc-st small{font-size:11px;color:#8B90A0;font-weight:700}.bfc-st i{display:inline-flex;width:18px;height:18px}.bfc-st i svg{width:18px;height:18px}.bfc-st b{font-size:12.5px;white-space:nowrap}',
    '.bfc-st.fil{background:#F2EEFF}.bfc-st.fil b{color:#3D12E6}',
    '.bfc-b{display:grid;grid-template-columns:44px minmax(0,1fr) 64px;align-items:center;gap:6px;margin:4px 0}.bfc-b>span{font-size:12px;font-weight:800}.bfc-b>b{font-size:13px;text-align:right;white-space:nowrap}',
    '.bfc-b .tr{position:relative;height:12px;border-radius:999px;background:#F1F2F5}.bfc-b .bf{position:absolute;top:0;bottom:0;left:0;border-radius:999px}',
    '.bfc-b.now>span,.bfc-b.now>b{color:#D92D20}.bfc-b.now .bf{background:#F0443C}.bfc-b.aft>span,.bfc-b.aft>b{color:#1B64DA}.bfc-b.aft .bf{background:#3182F6}',
    '.bfc-b.fil>span,.bfc-b.fil>b{color:#3D12E6}.bfc-b.fil .bf.aft{background:#3182F6}.bfc-b.fil .bf.add{background:#5025FF;border-radius:0 999px 999px 0}',
    '.bfc-b .need{position:absolute;top:-4px;bottom:-4px;width:2px;margin-left:-1px;background:#141824;border-radius:2px}',
    '.bfc-g .nt{margin:8px 0 0;font-size:13.5px;line-height:1.55;color:#3A3F4B}.bfc-g .nt small{display:block;font-size:11.5px;color:#8B90A0;margin-top:2px}.bfc-g .nt .bfc-x{color:#D92D20}.bfc-g .nt .bfc-gp{color:#B45309}.bfc-g .nt .bfc-f{color:#3D12E6}',
    '.bfc-o{list-style:none;margin:0;padding:0;display:grid;gap:6px}.bfc-o li{display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:14px;background:#FFF5F4;font-size:14px}.bfc-o li i{display:inline-flex;width:16px;height:16px;flex:none}.bfc-o li i svg{width:16px;height:16px}',
    '.bfc-none{padding:16px;color:#5F6573;text-align:center;font-size:15px}',
    '@media (max-width:640px){#bfl{padding:8px}.bfl-sh{padding:16px 14px;border-radius:18px}.bfl-3{grid-template-columns:minmax(0,1fr)}.bfl-c b{font-size:20px}',
    '  .bfl-t thead{display:none}.bfl-t tr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px 8px;padding:8px 0;border-bottom:1px solid #ECEDF1}.bfl-t td{border:0;padding:2px 0;text-align:left}.bfl-t td:first-child,.bfl-t td.k-b,.bfl-t td.bfl-oc{grid-column:1/-1}',
    '  .bfl-t td.k-x::before{content:"빠진 것 "}.bfl-t td.k-g::before{content:"더 부족 "}.bfl-t td.k-f::before{content:"채울 금액 "}.bfl-t td.k-b::before{content:"지금 · 바꾸면 "}.bfl-t td.bfl-oc::before{content:"새로 들면 "}.bfl-t td::before{font-size:11.5px;color:#8B90A0;font-weight:600}}',
    '@media (max-width:640px){.bfc-hd b{font-size:21px}.bfc-3{grid-template-columns:repeat(3,minmax(0,1fr));padding:14px 6px}.bfc-ar{display:none}.bfc-s .bsg-ring{position:relative;top:auto;right:auto}.bfc-s .bsg-ring,.bfc-s .bsg-ring svg{width:68px;height:68px}.bfc-s .bsg-ring circle{stroke-width:7}.bfc-s .bsg-ring b{font-size:19px}.bfc-s .bsg-ring b small{display:inline}.bfc-s .m{font-size:12px}.bfc-say{font-size:15px}.bfc-gs{grid-template-columns:minmax(0,1fr)}}',
    '@media print{body.bfl-on>*:not(#bfl){display:none!important}body.bfl-on #bfl{position:static;display:block!important;background:none;padding:0;overflow:visible}',
    '  .bfl-bar{display:none!important}.bfl-sh{box-shadow:none;padding:0;border-radius:0}.bfl-pg{width:auto}.bfl-c,.bfl-say,.bfl-talk{-webkit-print-color-adjust:exact;print-color-adjust:exact}}'
  ].join('\n'); document.head.appendChild(st);
})();
