/* ══ 🟣 전 · 후 좌우 비교판 + 보라 옷 (판 X832) ═══════════════════════════════════
   사장님 말씀 (2026-12-12) —
     「시그널플래너에 정책 방향이 있어 이미지 테마도 너무 내 마음에 들고, 고객에게 직관적으로
       보여줄 수 있는 보고서, 그리고 처음에 보장분석 전후 비교자료로 할 때, 좌우로 해서 전과 후의
       보험이 어떻게 차이나는지까지 보여줄 수 있도록 해줘 만들기에서」
     「전후 입력하는 것도 좌우로 비교되게끔 하고, 글씨, 테마 등은 그대로 복사해서 쓸 수 있도록 해.
       우리도 다 보여줄 수 있도록 하고 우리 자료로 다 가능하잖아」

   ── 이 파일이 하는 일 ─────────────────────────────────────────────
   ① 만들기 맨 위 「전 · 후 한눈에」 판 — 지금 | 바꾸면 두 카드(계약 수 · 월 보험료 · 보장 점수 원),
      한 줄 말(「매달 ○원 더 내고, 보장 점수는 57점 → 83점이 돼요」), 8칸 판정(○ 충분 · △ 부족 · ✕ 없음),
      ★ 색은 「전은 빨간색, 후는 파란색」(사장님 말씀) — 지금 쪽 빨강 · 바꾸면 쪽 파랑, 단추 · 탭 강조만 보라.
      묶음마다 나비 막대(왼쪽 지금 · 오른쪽 바꾸면 · 세로선 = 필요한 만큼),
      상황 탭(일상에서 · 암 치료 · 뇌 · 심장 · 간병 · 사망·장해 — 암은 진단 → 주요치료비(급여 · 비급여) → 약물 → 수술 → 방사선,
      뇌 · 심장은 진단 → 주요치료비 → 혈전용해 → 혈전제거 · 중재 → 수술 → 중환자실, 순환계 담보까지 읽어 단계마다 지금 → 바꾸면).
   ② 「⤢ 고객에게 크게」 — 같은 판을 화면 가득(고객 앞에서 그대로).
   ③ 입력도 좌우 — 왼쪽 ① 지금(유지 · 배서 · 해지), 오른쪽 ② 바꾸면(남는 계약 + 새 보험). ba-work.js 가 부릅니다.
   ④ 보라 옷 — 시그널플래너 화면에서 <b>재어 온</b> 색(보라 #5025FF · 연보라 #F2EEFF · 회색 바탕 #F2F3F6 ·
      글씨 #141824)과 글꼴(Pretendard 굵게) · 둥근 흰 카드(24px · 테두리 없음). 만들기 화면(.bwk)에만 입힙니다.

   ── 지키는 것 ────────────────────────────────────────────────────
   ★ <b>숫자를 새로 세지 않습니다</b> (5번) — 점수 · 필요액 fitCalc() · 월 보험료 premCalc() ·
     담보 지금/바꾸면 bmkData() · 금액 글 bmkAmt(). 한 화면에 같은 물음 두 답이 서지 않게 그 자를 그대로 씁니다.
   ★ <b>모르면 모른다고</b> (1번) — 소득 · 생활비가 없어 필요액을 못 셈하면 점수 원을 세우지 않고
     「있음」 만 말합니다(「충분」 이라 하지 않습니다). 적힌 담보가 없는 탭은 「아무 숫자도 만들지 않습니다」.
   ⛔ <b>가져오지 않은 것</b> — 「또래 평균보다 ○원 더」(믿을 출처가 없는 숫자 · 1번), 실비 세대별
     자기부담 비율 같은 법령 숫자(2번), 그쪽 캐릭터 그림 · 로고(9번 — 그림은 직접 그린 SVG 만).
   ★ 기호(○ △ ✕)는 글자로 쓰지 않고 SVG 로 그립니다 — 이 화면의 그림 바꾸개가 기호를 그림으로 갈아
     빈 알약이 된 적이 있습니다(ba-work.js gapBox 머리글).
   ★ 보험료 · 보장은 「심사 결과에 따릅니다」 를 판 아래에 둡니다 (2번).
   ══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var g = window;
  var TAB = 'daily';

  function E(s) { return typeof g.esc === 'function' ? g.esc(s) : String(s == null ? '' : s); }
  function amt(v, k) { return typeof g.bmkAmt === 'function' ? g.bmkAmt(v, k) : (v == null ? '—' : g.man(v)); }

  /* ── 기호 — SVG 로 그립니다 ── */
  var LB = { o: '충분', h: '부족', x: '없음', y: '있음' };
  var RK = { x: 0, h: 1, y: 2, o: 3 };
  function sym(s) {
    if (s === 'o') return '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>';
    if (s === 'h') return '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3.6 17 16H3z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg>';
    if (s === 'y') return '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="5" fill="currentColor"/></svg>';
    return '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';
  }
  /* 필요액이 있으면 그것에 견주고(충분 · 부족 · 없음), 없으면 <b>있느냐</b>만 (있음 · 없음) */
  function rs(rate, v) {
    if (rate === null || rate === undefined) return v > 0 ? 'y' : 'x';
    return rate >= 100 ? 'o' : (rate > 0 ? 'h' : 'x');
  }

  /* ── 8칸 ── */
  function tiles(F, D, noId) {
    var R = {}; F.rows.forEach(function (r) { R[r.k] = r; });
    var anyIn = function (mid, side) {
      return D.rows.some(function (o) { return o.gp.mid === mid && o[side] !== undefined && o[side] > 0; }); };
    var T = [];
    [['cancer', '암'], ['brain', '뇌혈관'], ['heart', '심장'], ['care', '간병'], ['death', '사망'], ['disab', '장해']].forEach(function (x) {
      var r = R[x[0]]; if (!r) return;
      T.push({ k: x[0], t: x[1], b: rs(r.rate, r.now), a: rs(r.rateA, r.aft) });
    });
    T.push({ k: 'sil', t: '실손', b: F.have.sil ? 'y' : 'x', a: F.have.silA ? 'y' : 'x' });
    T.push({ k: 'car', t: '운전자 · 배상', b: anyIn('배상 · 운전자', 'b') ? 'y' : 'x', a: anyIn('배상 · 운전자', 'a') ? 'y' : 'x' });
    return '<div class="bsg-tiles"' + (noId ? '' : ' id="bsgTiles"') + '>' + T.map(function (t) {
      var up = RK[t.a] > RK[t.b], dn = RK[t.a] < RK[t.b];
      return '<div class="bsg-t' + (up ? ' up' : (dn ? ' dn' : '')) + '" data-k="' + t.k + '" data-b="' + t.b + '" data-a="' + t.a + '">' +
        '<span class="tn">' + t.t + '</span>' +
        '<span class="sy"><i class="s-' + t.b + '">' + sym(t.b) + '</i><i class="to" aria-hidden="true"></i><i class="s-' + t.a + '">' + sym(t.a) + '</i></span>' +
        '<small>' + LB[t.b] + '<i class="ta" aria-hidden="true"></i><b>' + LB[t.a] + '</b></small></div>';
    }).join('') + '</div>';
  }

  /* ── 나비 막대 — 왼쪽 지금 · 오른쪽 바꾸면 · 세로선 = 필요한 만큼 ── */
  function bars(F, noId) {
    var h = '', n = 0;
    F.rows.forEach(function (r) {
      var b = r.now || 0, a = r.aft || 0, f = r.fit > 0 ? r.fit : 0, mx = Math.max(b, a, f);
      if (!mx) return;
      n++;
      var w = function (v) { return Math.round(v / mx * 1000) / 10; };
      var ln = f ? '<i class="need" style="--x:' + w(f) + '%" title="필요한 만큼 ' + g.man(f) + '"></i>' : '';
      h += '<div class="bsg-bar" data-k="' + r.k + '"><span class="lb">' + E(r.t) + '</span>' +
        '<div class="l"><i class="bf" style="width:' + w(b) + '%"></i>' + ln + '<b>' + (b ? g.man(b) : '없음') + '</b></div>' +
        '<div class="r"><i class="bf" style="width:' + w(a) + '%"></i>' + ln + '<b>' + (a ? g.man(a) : '없음') + '</b></div>' +
        '<small>' + (f ? '필요한 만큼 ' + g.man(f) : '필요액 기준 없음') + '</small></div>';
    });
    if (!n) return '';
    return '<div class="bsg-bars"' + (noId ? '' : ' id="bsgBars"') + '><div class="bsg-bh"><span></span><span>지금</span><span>바꾸면</span></div>' + h +
      '<p class="bsg-fine">막대 = 진단 · 사망 같은 <b>목돈</b> 합계(만원) · 세로선 = 이 고객에게 <b>필요한 만큼</b>(치료비 + 그 기간 생활비 · 사내 상담 기준).</p></div>';
  }

  /* ── 상황 탭 — 치료가 흘러가는 차례로 (판 X832 · 사장님 말씀 2026-12-12 「암 치료프로세스 약물/수술/방사선
        (암주요치료비 + 비급여암주요치료비도 각각 분류) · 뇌심 / 혈전용해/제거/수술/중환자실로 나누어 (순환계에서 읽어내고)」)
     ★ 단계는 담보 열쇠(STD 의 k)로만 가릅니다 — 이름을 다시 읽어 짐작하지 않습니다.
     ★ 순환계 담보(circD · circT · circS · icuC · cvTx)는 뇌 · 심장 둘 다에 열리므로 「뇌 · 심장」 한 탭에서 읽습니다.
     ★ 혈전용해 · 색전제거 치료비(circT)는 한 담보가 둘 다 줍니다 — 「혈전용해」 단계에 한 번만 세우고 이름이 그것을 말합니다(두 번 세우면 두 번 받는 줄 압니다).
     ★ 주요치료비(둘 다 cantx · 급여만 cantxG · 비급여만 cantxN — 판 X1011)는 수술 · 약물 · 방사선 어느 것을 받아도 나오는 담보라 <b>제 단계</b>에 각각 한 줄씩 둡니다.
     ★ 단계에 적힌 담보가 없으면 「지금도 바꾼 뒤도 없음」 이라고 그대로 말합니다 — 빈 단계가 곧 빈 곳입니다(숫자는 만들지 않습니다). */
  var TABS = [
    { k: 'daily', t: '일상에서', gp: ['실손의료비', '수술비', '골절 · 화상', '배상 · 운전자'] },
    { k: 'cancer', t: '암 치료', st: [
      ['진단', '', ['cancer', 'cancerI', 'cancerH', 'cancerR', 'cancerM']],
      ['주요치료비', '수술 · 약물 · 방사선 어느 것을 받아도 — 그냥 「암주요치료비」 는 급여 · 비급여 둘 다, 「비급여」 가 적힌 것은 비급여만', ['cantx', 'cantxG', 'cantxN']],
      ['약물', '항암약물 · 표적 · 면역', ['anticanD', 'target', 'immuno']],
      ['수술', '', ['canSurg', 'robotS']],
      ['방사선', '', ['antican', 'radIM', 'proton']],
      ['입원 · 생활비', '', ['inpC', 'canNur', 'canLiv']]] },
    { k: 'circ', t: '뇌 · 심장', st: [
      ['진단', '뇌 · 심장 · 순환계', ['brain', 'stroke', 'braini', 'brainh', 'heartA', 'heart', 'mi', 'heartW', 'arrhy', 'circD']],
      ['주요치료비', '용해 · 중재 · 수술 어느 것을 받아도', ['brainTx', 'heartTx', 'cvTx']],
      ['혈전용해', '', ['brainT', 'heartT', 'circT']],   /* 판 X865 — 심장 혈전용해(heartT)도 이 단계에 */
      ['혈전제거 · 혈관중재', '스텐트 · 관상동맥중재', ['stent']],
      ['수술', '', ['brainS', 'heartOp', 'circS']],
      ['중환자실', '', ['icuC', 'icu']]] },
    { k: 'care', t: '간병', ev: 'care' },
    { k: 'death', t: '사망 · 장해', gp: ['사망 · 장해'] }];
  g.BSG_TABS = TABS;
  function byKey(D) { var m = {}; D.rows.forEach(function (o) { if (!m[o.rw.k]) m[o.rw.k] = o; }); return m; }
  function tabRows(tb, D) {
    if (tb.st) {
      var m = byKey(D), out = [];
      tb.st.forEach(function (x) { x[2].forEach(function (k) { var o = m[k]; if (o && o.s !== 'no') out.push(o); }); });
      return out;
    }
    var ks = null;
    if (tb.ev) {
      ks = {};
      (g.EVENTS || []).forEach(function (e) { if (e.k === tb.ev) (e.lump || []).concat(e.month || [], e.day || []).forEach(function (k) { ks[k] = 1; }); });
    }
    var seen = {};
    return D.rows.filter(function (o) {
      if (o.s === 'no' || seen[o.rw.k]) return false;
      var hit = ks ? !!ks[o.rw.k] : tb.gp.indexOf(o.gp.mid) >= 0;
      if (hit) seen[o.rw.k] = 1;
      return hit;
    });
  }
  function rowHtml(o) {
    var PL = g.BMK_PL || {};
    return '<div class="bsg-r s-' + o.s + '" data-k="' + E(o.rw.k) + '"><span class="n">' + E((g.SNAME && g.SNAME[o.rw.k]) || o.rw.n) + '</span>' +
      '<span class="b">' + amt(o.b, o.rw.k) + '</span><span class="ar" aria-hidden="true"></span><span class="a">' + amt(o.a, o.rw.k) + '</span>' +
      '<em>' + (g.bmkPlHtml ? g.bmkPlHtml(o.s) : E(PL[o.s] || '')) + '</em></div>';   /* 판 X1207 — ▲▼ 는 세모 그대로(전 · 후 한눈에와 같은 모양) */
  }
  function tabs(D) {
    var cur = TABS.filter(function (t) { return t.k === TAB; })[0] || TABS[0];
    var h = '<div class="bsg-tabs" role="tablist" id="bsgTabs">' + TABS.map(function (t) {
      var L = tabRows(t, D), c = L.filter(function (o) { return o.s !== 'sm'; }).length;
      return '<button role="tab" aria-selected="' + (t === cur) + '" class="' + (t === cur ? 'on' : '') + '" data-tab="' + t.k + '" onclick="bsgTab(\'' + t.k + '\')">' +
        t.t + (c ? '<em>' + c + '</em>' : '') + '</button>';
    }).join('') + '</div>';
    var L = tabRows(cur, D);
    h += '<div class="bsg-tl" id="bsgTabBody" data-tab="' + cur.k + '">';
    if (!L.length) h += '<p class="bsg-none">이 상황에 적힌 담보가 없어요 — 아무 숫자도 만들지 않습니다.</p>';
    else {
      h += '<div class="bsg-th"><span>담보</span><span>지금</span><span></span><span>바꾸면</span><span></span></div>';
      if (cur.st) {
        var m = byKey(D);
        cur.st.forEach(function (x, n) {
          var R = x[2].map(function (k) { return m[k]; }).filter(function (o) { return o && o.s !== 'no'; });
          h += '<div class="bsg-sg" data-st="' + E(x[0]) + '"><b><i>' + (n + 1) + '</i>' + x[0] + '</b>' + (x[1] ? '<small>' + x[1] + '</small>' : '') + '</div>' +
            (R.length ? R.map(rowHtml).join('') : '<p class="bsg-sn">이 단계 담보는 <b>지금도 바꾼 뒤도 없어요</b></p>');
        });
      } else h += L.map(rowHtml).join('');
    }
    return h + '</div>';
  }
  function bsgTab(k) {
    TAB = k;
    ['bsgTabWrap', 'bsgBigTabs'].forEach(function (id) {
      var w = document.getElementById(id); if (w) w.innerHTML = tabs(g.bmkData());
    });
  }

  /* ── 두 카드 ── */
  function ring(sc, cls) {
    if (sc === null || sc === undefined) return '';
    var c = 2 * Math.PI * 26, v = Math.max(0, Math.min(100, sc));
    return '<span class="bsg-ring ' + cls + '"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" class="bg"/>' +
      '<circle cx="32" cy="32" r="26" class="fg" stroke-dasharray="' + (c * v / 100).toFixed(1) + ' ' + c.toFixed(1) + '"/></svg><b>' + sc + '<small>점</small></b></span>';
  }
  function card(cls, t, n, mon, sc, gd) {
    return '<div class="bsg-c ' + cls + '"><div class="ct">' + t + '</div>' +
      '<div class="cb"><div class="cv"><span>보험 ' + n + '건</span><b>월 ' + g.fee(mon) + '</b>' +
      (gd && sc !== null && sc !== undefined ? '<em>' + E(gd.t) + '</em>' : '') + '</div>' + ring(sc, cls) + '</div></div>';
  }
  function sentence(P, F) {
    var d = P.monD, a = '', b = '';
    /* 판 X1097 — 지금 보험 0건(제안서만): 「더 내고」 가 아니라 새로 드는 보험료 그대로 */
    if (P.noneB && d !== null) a = '지금 넣은 보험이 없어 <b>새로 드는 보험료 월 ' + g.fee(P.monA) + '</b>을 내고';
    else if (d === null) a = '보험료를 다 알지 못해 <b>견주지 않아요</b>';
    else if (d === 0) a = '매달 내는 돈은 <b>그대로</b>이고';
    else a = '매달 <b>' + g.fee(Math.abs(d)) + '</b> ' + (d > 0 ? '더 내고' : '덜 내고');
    if (F.score !== null && F.scoreA !== null) b = ' 보장 점수는 <b>' + F.score + '점<i class="ta" aria-hidden="true"></i>' + F.scoreA + '점</b>이 돼요';
    else b = d === null ? '' : ' 보장은 아래처럼 바뀌어요';
    if (d === null && b) a += ',';
    return '<p class="bsg-say">바꾸면 ' + a + b + '.</p>';
  }

  /* ── 판 한 장 ── */
  function bsgBoard(big) {
    var S = g.S; if (!S || (!S.before.length && !S.after.length)) return '';
    var F = g.fitCalc(), P = g.premCalc(), D = g.bmkData();
    var hint = (F.score === null) ? '<p class="bsg-fine">월 소득 · 생활비를 넣으시면 <b>보장 점수</b>와 <b>필요한 만큼</b>이 섭니다 — 그 전에는 「있음 · 없음」 만 말합니다.</p>' : '';
    return '<section class="bsg' + (big ? ' big' : '') + '" id="' + (big ? 'bsgBigBoard' : 'bsgBoard') + '">' +
      '<div class="bsg-hd"><h3>전 · 후 한눈에</h3><span class="sub">지금 보험과 바꾼 뒤를 나란히</span>' +
      (big ? '<button class="bsg-x" onclick="bsgBigClose()" aria-label="닫기">✕</button>' :
        /* 판 X951 — 이 판 그대로 고객용 한 장(A4 · 카톡 그림)으로 — ba-rep.js */
        /* 판 X966 — 보내는 것은 「📤 고객에게 보내기」 한 창(ba-send.js) — A4 · 카톡 한 장도 그 안에 */
        (typeof g.bsdOpen === 'function' ? '<button class="bsg-one" onclick="bsdOpen()">📤 고객에게 보내기</button>' : (typeof g.brpOpen === 'function' ? '<button class="bsg-one" onclick="brpOpen()">📄 A4 · 카톡 한 장</button>' : '')) +
        '<button class="bsg-big" onclick="bsgBig()">⤢ 고객에게 크게</button>') + '</div>' +
      '<div class="bsg-pair">' + card('now', '지금', D.nB, P.monB, F.score, F.grade) +
      '<div class="bsg-mid" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>' +
      card('aft', '바꾸면', D.nA, P.monA, F.scoreA, F.gradeA) + '</div>' +
      sentence(P, F) + hint +
      '<h4>보장 점검 결과</h4>' + tiles(F, D) +
      bars(F) +
      '<h4>이럴 때 얼마가 나오나요</h4><div id="' + (big ? 'bsgBigTabs' : 'bsgTabWrap') + '">' + tabs(D) + '</div>' +
      '<p class="bsg-fine">금액은 만원 · 빈 칸(—)은 <b>안 적힘</b>이지 0 이 아닙니다 · 보장 · 보험료는 <b>심사 결과에 따릅니다</b>.</p></section>';
  }
  function bsgBig() {
    bsgBigClose();
    var d = document.createElement('div'); d.id = 'bsgBig'; d.className = 'bsg-ov';
    d.innerHTML = '<div class="bsg-ovin">' + bsgBoard(true) + '</div>';
    d.addEventListener('click', function (e) { if (e.target === d) bsgBigClose(); });
    document.body.appendChild(d);
    document.body.classList.add('bsg-lock');
  }
  function bsgBigClose() {
    var d = document.getElementById('bsgBig'); if (d) d.remove();
    document.body.classList.remove('bsg-lock');
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.getElementById('bsgBig')) bsgBigClose(); });

  /* ── 오른쪽 칸(바꾸면)에 남는 계약 — 지금 칸의 유지 · 배서를 그대로 옮겨 적습니다(누르는 곳은 왼쪽 한 곳) ── */
  function bsgKeepRows() {
    var S = g.S, h = '', nC = 0;
    S.before.forEach(function (p, i) {
      var a = p.act || 'keep';
      if (a === 'cancel') { nC++; return; }
      var pc = g.payCalc(p, a === 'endo' ? 'after' : 'before');
      h += '<div class="bsg-k ' + a + '"><span class="tg">' + (a === 'endo' ? '배서' : '그대로') + '</span>' +
        '<b>' + E(p.nm || ('계약 ' + (i + 1))) + '</b>' +
        '<span class="pm">' + (pc.done ? '납입완료' : (pc.prem === null ? '월 모름' : '월 ' + g.fee(pc.prem))) + '</span></div>';
    });
    if (nC) h += '<p class="bsg-cut">해지한 ' + nC + '건은 바꾼 뒤에서 빠집니다 — 빠지는 담보는 왼쪽 그 줄 밑에 있어요.</p>';
    return h ? '<div class="bsg-keep">' + h + '</div>' : '';
  }

  /* ── 옷 — 시그널플래너 화면에서 재어 온 값 ── */
  var CSS = [
    'body.bwk-on{background:#F2F3F6}',
    'body.bwk-on .bwk{--e-ora:#5025FF;--e-ora-p:#3D12E6;--e-ora-d:#3D12E6;--e-ora-l:#C7B2FF;--e-tint:#F2EEFF;--e-ink:#141824;--e-ink2:#3A3F4B;--e-sub:#5F6573;--e-mute:#9097A3;--e-line:#ECEDF1;--r1:24px;--sf:"Pretendard Variable",Pretendard,-apple-system,"Malgun Gothic",sans-serif;color:#141824;letter-spacing:-.02em}',
    'body.bwk-on .bwk .bwk-card,body.bwk-on .bwk .bwk-res,body.bwk-on .bwk .bwk-gd,body.bwk-on .bwk .bwk-rt,body.bwk-on .bwk .bwk-who{border-color:transparent;box-shadow:0 1px 2px rgba(20,24,36,.04)}',
    'body.bwk-on .bwk .bwk-card{padding:20px 22px}',
    'body.bwk-on .bwk .bwk-card h3,body.bwk-on .bwk .bwk-res .hh{font-weight:800;letter-spacing:-.03em}',
    'body.bwk-on .bwk .bwk-row{border-color:#ECEDF1;border-radius:16px}',
    'body.bwk-on .bwk .bwk-tag{background:#F2EEFF;color:#5025FF}',
    'body.bwk-on .bwk .bwk-go{border-radius:16px}',
    /* 판 */
    '.bsg{background:#fff;border-radius:24px;padding:22px 24px;margin:0 0 14px;color:#141824;letter-spacing:-.02em;box-shadow:0 1px 2px rgba(20,24,36,.04)}',
    '.bsg-hd{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin-bottom:14px}.bsg-hd h3{margin:0;font-size:22px;font-weight:800;letter-spacing:-.04em}',
    '.bsg-hd .sub{color:#8B90A0;font-size:14px;font-weight:600}',
    '.bsg-one{margin-left:auto;appearance:none;border:0;min-height:44px;padding:0 16px;border-radius:12px;background:#EAF3FF;color:#1B64DA;font:inherit;font-weight:800;font-size:14px;cursor:pointer}.bsg-one+.bsg-big{margin-left:0}',
    '.bsg-big,.bsg-x{margin-left:auto;appearance:none;border:0;min-height:44px;padding:0 16px;border-radius:12px;background:#F2EEFF;color:#5025FF;font:inherit;font-weight:800;font-size:14px;cursor:pointer}',
    '.bsg-pair{display:grid;grid-template-columns:minmax(0,1fr) 40px minmax(0,1fr);align-items:stretch;gap:6px}.bsg-pair>*{min-width:0}',
    '.bsg-c{border-radius:20px;padding:16px 18px;background:#FFF1F0}.bsg-c.aft{background:#EAF3FF}',   /* 판 X832 — 사장님 말씀 「전은 빨간색, 후는 파란색」 */
    '.bsg-c .ct{font-size:14px;font-weight:800;color:#D92D20;margin-bottom:6px}.bsg-c.aft .ct{color:#1B64DA}',
    '.bsg-c .cb{display:flex;align-items:center;gap:10px}.bsg-c .cv{flex:1;min-width:0}',
    '.bsg-c .cv span{display:block;font-size:14px;color:#5F6573;font-weight:600}',
    '.bsg-c .cv b{display:block;font-size:26px;font-weight:800;letter-spacing:-.04em;line-height:1.25;white-space:nowrap}.bsg-c.now .cv b{color:#D92D20}.bsg-c.aft .cv b{color:#1B64DA}',
    '.bsg-c.now .cv em{color:#D92D20}.bsg-c.aft .cv em{color:#1B64DA}.bsg-c .cv em{display:inline-block;margin-top:4px;font-style:normal;font-size:12.5px;font-weight:800;color:#5F6573;background:#fff;border-radius:999px;padding:2px 9px}',
    '.bsg-mid{display:grid;place-items:center;color:#B9BDC7}.bsg-mid svg{width:26px;height:26px}',
    '.bsg-ring{position:relative;flex:none;width:72px;height:72px}.bsg-ring svg{width:72px;height:72px;transform:rotate(-90deg)}',
    '.bsg-ring circle{fill:none;stroke-width:7;stroke-linecap:round}.bsg-ring .bg{stroke:#FFD9D6}.bsg-ring.aft .bg{stroke:#CFE2FF}',
    '.bsg-ring .fg{stroke:#F0443C}.bsg-ring.aft .fg{stroke:#3182F6}',
    '.bsg-ring b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:800;letter-spacing:-.04em}.bsg-ring b small{font-size:11px;font-weight:700;margin-left:1px}',
    '.bsg-say{margin:14px 0 4px;padding:14px 16px;border-radius:16px;background:#F6F7F9;font-size:16px;font-weight:600;line-height:1.5}.bsg-say b{color:#1B64DA;font-weight:800}',
    '.bsg h4{margin:20px 0 10px;font-size:17px;font-weight:800;letter-spacing:-.03em}',
    '.bsg-tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}',
    '.bsg-t{border:2px solid transparent;background:#F6F7F9;border-radius:16px;padding:11px 12px;display:flex;flex-direction:column;gap:4px}',
    '.bsg-t.up{border-color:#3182F6;background:#fff}.bsg-t.dn{border-color:#F0443C;background:#fff}',
    '.bsg-t .tn{font-size:14.5px;font-weight:800}',
    '.bsg-t .sy{display:flex;align-items:center;gap:6px}.bsg-t .sy i{display:inline-flex;width:22px;height:22px}.bsg-t .sy i svg{width:22px;height:22px}',
    '.bsg-t .sy i.to{width:14px;height:2px;background:#C9CDD5;border-radius:2px}',
    '.s-o{color:#3182F6}.s-h{color:#F0443C}.s-x{color:#F0443C}.s-y{color:#8B90A0}',   /* ○ 파랑 · △ ✕ 빨강 (check-baplain) — △ · ✕ 는 모양과 글자로 가릅니다 */
    '.bsg-t small{font-size:12px;color:#5F6573}.bsg-t small b{color:#141824}',
    /* → 는 글자로 쓰지 않습니다 — 이 화면의 그림 바꾸개가 화살표를 그림으로 갈아 글이 비었습니다(재어 보니 「57점  83점」) */
    '.bsg i.ta{display:inline-block;width:7px;height:7px;border-top:2px solid currentColor;border-right:2px solid currentColor;transform:rotate(45deg);margin:0 7px 1px 4px;opacity:.6}',
    '.bsg-bars{margin-top:20px}',
    '.bsg-bh,.bsg-bar{display:grid;grid-template-columns:76px 1fr 1fr;gap:4px 8px;align-items:center}',
    '.bsg-bh span{font-size:12.5px;font-weight:800;color:#8B90A0}.bsg-bh span:nth-child(2){text-align:right;color:#D92D20}.bsg-bh span:nth-child(3){color:#1B64DA}',
    '.bsg-bar{padding:6px 0;border-top:1px solid #F1F2F5}.bsg-bar .lb{font-size:14px;font-weight:800}',
    '.bsg-bar .l,.bsg-bar .r{position:relative;height:30px;background:#F6F7F9;border-radius:8px;overflow:hidden}',
    '.bsg-bar .bf{position:absolute;top:0;bottom:0;border-radius:8px}',
    '.bsg-bar .l .bf{right:0;background:#F0443C}.bsg-bar .r .bf{left:0;background:#3182F6}',
    '.bsg-bar .need{position:absolute;top:-2px;bottom:-2px;width:0;border-left:2px dashed #141824;opacity:.55}',
    '.bsg-bar .l .need{right:var(--x)}.bsg-bar .r .need{left:var(--x)}',
    '.bsg-bar .l b,.bsg-bar .r b{position:absolute;top:50%;transform:translateY(-50%);font-size:13px;font-weight:800;white-space:nowrap;padding:1px 6px;border-radius:6px;background:rgba(255,255,255,.88)}',
    '.bsg-bar .l b{left:4px;color:#D92D20}.bsg-bar .r b{right:4px;color:#1B64DA}',
    '.bsg-bar small{grid-column:2/4;font-size:12px;color:#8B90A0;text-align:center;margin-top:-2px}',
    '.bsg-tabs{display:flex;gap:0;overflow-x:auto;border-bottom:1px solid #ECEDF1;margin-bottom:6px;scrollbar-width:none}',
    '.bsg-tabs button{appearance:none;flex:none;border:0;background:none;min-height:46px;padding:0 14px;font:inherit;font-size:15px;font-weight:700;color:#A0A5B1;border-bottom:3px solid transparent;margin-bottom:-1px;cursor:pointer;white-space:nowrap}',
    '.bsg-tabs button.on{color:#141824;font-weight:800;border-bottom-color:#141824}',
    '.bsg-tabs button em{font-style:normal;font-size:11.5px;font-weight:800;color:#5025FF;background:#F2EEFF;border-radius:999px;padding:1px 7px;margin-left:5px;vertical-align:1px}',
    '.bsg-th,.bsg-r{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr) 18px minmax(0,1fr) 78px;gap:6px;align-items:center}',
    '.bsg-th{font-size:12px;font-weight:800;color:#8B90A0;padding:6px 10px}',
    '.bsg-r{padding:10px;border-radius:14px;font-size:14.5px}.bsg-r+.bsg-r{margin-top:2px}',
    '.bsg-r .n{font-weight:700}.bsg-r .b{color:#D92D20;text-align:right}.bsg-r .a{font-weight:800;text-align:right}',
    '.bsg-r .ar::before{content:"";display:block;width:10px;height:10px;border-top:2px solid #C9CDD5;border-right:2px solid #C9CDD5;transform:rotate(45deg);margin:0 auto}',
    '.bsg-r em{font-style:normal;font-size:12px;font-weight:800;text-align:center;border-radius:8px;padding:3px 0;color:#5F6573;background:#F1F2F5}',
    '.bsg-r .a{color:#1B64DA}.bsg-r.s-up,.bsg-r.s-nw{background:#EAF3FF}.bsg-r.s-up em,.bsg-r.s-nw em{color:#fff;background:#3182F6}',
    '.bsg-r.s-dn,.bsg-r.s-go{background:#FFF1F0}.bsg-r.s-dn em,.bsg-r.s-go em{color:#fff;background:#F0443C}',
    '.bsg-sg{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;margin:14px 0 4px;padding:0 4px}.bsg-sg b{display:inline-flex;align-items:center;gap:6px;font-size:15px;font-weight:800}',
    '.bsg-sg b i{font-style:normal;display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#141824;color:#fff;font-size:11.5px}.bsg-sg small{font-size:12.5px;color:#8B90A0;font-weight:600}',
    '.bsg-sn{margin:0;padding:9px 10px;border-radius:12px;background:#F6F7F9;font-size:13.5px;color:#8B90A0}.bsg-sn b{color:#5F6573}',
    '.bsg-none{padding:16px;color:#8B90A0;font-size:14px;text-align:center}',
    '.bsg-fine{margin:10px 0 0;font-size:12.5px;color:#8B90A0;line-height:1.55}.bsg-fine b{color:#5F6573}',
    /* 크게 */
    '.bsg-ov{position:fixed;inset:0;z-index:2000;background:rgba(20,24,36,.55);overflow:auto;padding:24px 16px}',
    '.bsg-ovin{max-width:1080px;margin:0 auto}.bsg.big{margin:0;padding:30px 34px}.bsg.big .bsg-hd h3{font-size:28px}',
    '.bsg.big .bsg-c .cv b{font-size:34px}.bsg.big .bsg-say{font-size:19px}.bsg.big .bsg-r{font-size:16px}',
    'body.bsg-lock{overflow:hidden}',
    /* 좌우 입력 */
    '.bsg-cols{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px;align-items:start}',
    '.bsg-cols>.bwk-card{margin-bottom:14px}',
    '.bsg-cols .bwk-row{grid-template-columns:minmax(0,1fr) auto auto}',
    '.bsg-cols .bwk-row>.nm{grid-column:1/-1}.bsg-cols .bwk-row>.bct-row{grid-column:1/-1}.bsg-cols .bwk-row .pm{min-width:0}',
    '.bsg-cols .bwk-ic .lb{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}',   /* 칸이 반이라 ✏️ 🗑 은 그림만 — 이름은 읽는 기계에 남김 */
    'body.bwk-on .bwk .bct-go{background:#5025FF}body.bwk-on .bwk .bct-fc .bct-go1+.bct-go{background:#fff;color:#5025FF;border-color:#5025FF}',
    '.bsg-cols .bwk-card .hd .r{margin-left:0;width:100%}',
    '.bsg-cols .colh{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:800;border-radius:999px;padding:3px 11px;margin-bottom:8px;background:#F1F2F5;color:#5F6573}',
    '.bsg-cols #bwkHave .colh{background:#FFF1F0;color:#D92D20}.bsg-cols #bwkNew .colh{background:#EAF3FF;color:#1B64DA}',
    '.bsg-cols.one{grid-template-columns:minmax(0,1fr)}',
    '.bsg-keep{display:grid;gap:6px;margin:4px 0 10px}',
    '.bsg-k{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:8px;align-items:center;padding:10px 12px;border-radius:14px;background:#F6F7F9;font-size:14px}',
    '.bsg-k .tg{font-size:12px;font-weight:800;border-radius:8px;padding:2px 8px;background:#EAF3FF;color:#1B64DA}.bsg-k.endo .tg{background:#E9EAEE;color:#3A3F4B}',
    '.bsg-k b{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bsg-k .pm{color:#5F6573;white-space:nowrap}',
    '.bsg-cut{margin:2px 2px 0;font-size:13px;color:#D92D20;font-weight:600}',
    '@media (max-width:760px){.bsg{padding:18px 16px}.bsg-pair{grid-template-columns:1fr 1fr;gap:8px}.bsg-mid{display:none}.bsg-c{padding:13px}.bsg-c{position:relative}.bsg-c .cv b{font-size:17px}.bsg-c .cv em{white-space:nowrap}.bsg-ring{position:absolute;top:8px;right:8px}.bsg-ring,.bsg-ring svg{width:42px;height:42px}.bsg-ring circle{stroke-width:6}.bsg-ring b{font-size:12.5px}.bsg-ring b small{display:none}',
    ' .bsg-tiles{grid-template-columns:repeat(2,1fr)}.bsg-bh,.bsg-bar{grid-template-columns:56px 1fr 1fr}',
    ' .bsg-th,.bsg-r{grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) 12px minmax(0,1fr) 58px;font-size:13.5px}.bsg-cols{grid-template-columns:minmax(0,1fr)}}',
    '@media print{.bsg-big,.bsg-x,.bsg-one{display:none!important}.bsg{break-inside:avoid}}'
  ].join('\n');
  function css() {
    if (document.getElementById('bsgCss')) return;
    var st = document.createElement('style'); st.id = 'bsgCss'; st.textContent = CSS;
    document.head.appendChild(st);
  }
  if (document.head) css(); else document.addEventListener('DOMContentLoaded', css);

  /* 기호 · 판정 · 점수 원은 여기 한 곳 — 📄 채우면 고객용(ba-fill.js)이 그대로 빌려 씁니다(다시 만들지 않습니다 · 5번) */
  g.bsgSym = sym; g.bsgRs = rs; g.BSG_LB = LB; g.bsgRing = ring;
  /* 판 X951 — 📄 고객용 한 장(ba-rep.js)이 이 판의 두 카드 · 한 줄 말 · 8칸 · 막대를 그대로 빌려 씁니다(다시 만들지 않습니다 · 5번) */
  g.bsgCard = card; g.bsgSay = sentence; g.bsgTiles = tiles; g.bsgBars = bars;
  g.bsgBoard = bsgBoard; g.bsgTab = bsgTab; g.bsgBig = bsgBig; g.bsgBigClose = bsgBigClose; g.bsgKeepRows = bsgKeepRows;
})();
