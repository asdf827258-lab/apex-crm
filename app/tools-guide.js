/* tools-guide.js — 🧭 도구 맨 위 「지금 할 일」 — 상황에 맞는 메뉴를 골라 주고 다음 길을 알려 줌 (판 X640)

   사장님 말씀 (2026-12-01) 「너무 메뉴가 많고, 이것들을 상황에 맞게 메뉴를 추천하고 방향성을 잡아주길 원하는거거든」

   무엇을 하나
     ① 길 한 줄 — 첫 연락 → TA → AP → PC → CS → 계약 뒤, 칸마다 <b>내 고객이 몇 분</b> 서 있나
     ② 그중 <b>지금 할 칸 하나</b>를 골라 줌 — 오늘 약속이 있는 분의 칸 → 없으면 계약에 가장 가까운 칸
        (왜 골랐는지 한 줄로 · 다른 칸을 눌러 바꿀 수 있음)
     ③ 그 칸의 목표 한 줄 + 먼저 열 메뉴 셋(①②③) + 나머지는 「더 보기」
     ④ 「다음 →」 그 다음 칸이 무엇인지 — 방향
     ⑤ 단계 밖의 상황(사후관리 · 언제나 찾아보는 것 · 법인 · 투자)은 아래 칩 한 줄

   ★ 새로 정한 것이 <b>없습니다</b> — 칸과 메뉴는 apex-stage.js 의 BOX(「언제 쓰는가」 표) · 목표 문장은 MAP.aim/way ·
     다음 칸은 APEX_STAGE.next · 고객 단계는 고객 목록과 같은 CUS_V2.clStage · 메뉴 이름은 navItemOf(등급에 막힌 화면은 안 섬).
     표를 고치면 여기도 따라 바뀝니다(베끼지 않음).
   ★ 저장 없음 — 고른 칸은 이 화면에서만, 「접기」 한 가지만 이 기기(apex_tg_fold)에.
   ★ 🙈 빼신 메뉴(tlp-my)는 여기서도 안 섬 · 찾는 중 · ✏️ 메뉴 정리 중에는 안 섬.
   ★ 자동 점검 브라우저(webdriver)는 예전 도구 화면 그대로 — 화면 점검이 재는 길이 · 단추 수가 안 바뀜.
   재는 자: scripts/check-toolsguide.js                                                                  */
(function (g) {
  'use strict';
  if (!g || typeof g.tlpBodyHtml !== 'function') return;          /* 도구 화면이 없는 판 — 아무것도 안 함 */
  var O = g.tlpBodyHtml;
  var S = { pick: -1, more: false };                                 /* 이 화면에서만(저장 안 함) */
  var FOLD = 'apex_tg_fold';
  /* 길 칸 짧은 이름 — 칸의 첫 단계로 찾음(표 BOX 의 when 은 길어서 폰 한 줄에 안 들어감) */
  var SHORT = { '미접촉': '첫 연락', 'TA': 'TA 날짜', 'AP': 'AP 만남', 'PC': 'PC 제안', 'CS': 'CS 청약', '계약완료': '계약 뒤' };
  /* 계약에 가까운 차례 — 오늘 약속이 없을 때 이 차례로 고름(앞이 먼저) */
  var NEAR = ['CS', 'PC', 'AP', 'TA', '미접촉', '계약완료'];

  function T(f, d) { try { return f(); } catch (e) { return d; } }
  function esc(s) { return T(function () { return g.osEsc(s); }, String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; })); }
  function on() {
    if (T(function () { return !!g.navigator.webdriver; }, false)) return false;
    return !!(g.APEX_STAGE && g.APEX_STAGE.box && g.APEX_STAGE.box.length);
  }
  function folded() { return T(function () { return g.localStorage.getItem(FOLD) === '1'; }, false); }
  function boxes() { return T(function () { return g.APEX_STAGE.box; }, []) || []; }
  /* 단계 칸(st 가 있는 것)과 단계 밖 칸(사후관리 · 언제나 · 법인 · 투자) */
  function path() { return boxes().map(function (b, i) { return { b: b, i: i }; }).filter(function (x) { return x.b.st && x.b.st.length; }); }
  function side() { return boxes().map(function (b, i) { return { b: b, i: i }; }).filter(function (x) { return !(x.b.st && x.b.st.length); }); }
  function label(b) { return (b.st && SHORT[b.st[0]]) || String(b.when || '').split(' — ')[0]; }
  function hidden() { return T(function () { return g.TLP_MY.my().hide; }, []) || []; }
  /* 그 칸의 메뉴 — 보이는 것만(등급 · 🙈 빼기) · 이름은 메뉴 한 곳(navItemOf) */
  function items(b) {
    var H = hidden(), out = [];
    (b.items || []).concat(T(function () { return b.st && b.st.length ? g.APEX_STAGE.mineIds(b.st[0]) : []; }, []) || []).forEach(function (id) {
      if (H.indexOf(id) >= 0 || out.some(function (x) { return x.id === id; })) return;
      var it = T(function () { return g.navItemOf(id); }, null);
      if (it) out.push({ id: id, icon: it.icon || '🧰', title: it.title || id });
    });
    return out;
  }
  /* 내 고객 — 고객 목록과 같은 줄(olRows) · 같은 단계 읽기(CUS_V2.clStage). 지점장이 팀원 것까지 받아 둔 줄은 뺌 */
  function rows() {
    var me = T(function () { return g.OS.profile.id; }, ''), L = T(function () { return g.olRows(g.OSC.list || []); }, null);
    if (!L) L = T(function () { return g.OSC.list; }, []) || [];
    return L.filter(function (x) { return x && (!x.advisor_id || !me || x.advisor_id === me); });
  }
  function stageOf(x) { return String(T(function () { return g.CUS_V2.clStage(x); }, '') || (x && (x.stage || x.tk)) || ''); }
  function todayOf(x) {
    var t = T(function () { return g.cuwToday(); }, ''), a = x && (x._db ? x.appt : x.next_appt);
    if (!t || !a) return false;
    return T(function () { return g.cuwApptDay(a); }, String(a).slice(0, 10)) === t;
  }
  /* 칸마다 몇 분 · 오늘 약속 몇 분 */
  function tally() {
    var P = path(), R = rows(), n = {}, td = {}, i, j, st;
    P.forEach(function (x) { n[x.i] = 0; td[x.i] = 0; });
    for (i = 0; i < R.length; i++) {
      st = stageOf(R[i]);
      if (!st || st === '거절' || st === '소개완료') continue;      /* 거절은 권하지 않음 · 소개완료는 끝난 분 */
      for (j = 0; j < P.length; j++) if (P[j].b.st.indexOf(st) >= 0) { n[P[j].i]++; if (todayOf(R[i])) td[P[j].i]++; break; }
    }
    return { n: n, td: td, all: R.length };
  }
  function idxOfStage(s) { var P = path(), j; for (j = 0; j < P.length; j++) if (P[j].b.st.indexOf(s) >= 0) return P[j].i; return -1; }
  /* 🧭 지금 할 칸 — 오늘 약속 → 계약에 가까운 칸 → (고객이 없으면) 첫 연락. 왜 골랐는지 한 줄과 같이 */
  function rec(C) {
    var k, i;
    for (k = 0; k < NEAR.length; k++) { i = idxOfStage(NEAR[k]); if (i >= 0 && C.td[i]) return { i: i, why: '오늘 약속 ' + C.td[i] + '분이 이 칸이에요' }; }
    for (k = 0; k < NEAR.length; k++) { i = idxOfStage(NEAR[k]); if (i >= 0 && C.n[i]) return { i: i, why: NEAR[k] === '미접촉' ? '아직 연락 전인 분이 ' + C.n[i] + '분 있어요' : (NEAR[k] === '계약완료' ? '계약하신 분 ' + C.n[i] + '분 — 증권 전달 · 소개 차례예요' : '이 칸 ' + C.n[i] + '분이 계약에 가장 가까워요') }; }
    i = idxOfStage('미접촉');
    return { i: i < 0 ? (path()[0] || { i: 0 }).i : i, why: C.all ? '지금 단계가 적힌 분이 없어요 — 칸을 눌러 고르세요' : '고객을 넣으면 단계에 맞춰 골라 드려요' };
  }
  function css() {
    if (!g.document || g.document.getElementById('tgCss')) return;
    var st = g.document.createElement('style'); st.id = 'tgCss';
    st.textContent =
      '.tg{margin-top:13px;border:1px solid var(--t-line);border-radius:var(--t-r);background:var(--t-card);padding:15px 15px 13px}' +
      '.tg-h{display:flex;align-items:center;gap:8px;font-size:var(--t4);font-weight:800;color:var(--t-ink)}' +
      '.tg-h .x{margin-left:auto;min-width:44px;min-height:44px;border:0;background:none;color:var(--t-sub);font-family:inherit;font-size:var(--t6);font-weight:700;cursor:pointer}' +
      '.tg-path{display:flex;gap:6px;overflow-x:auto;margin:8px -2px 0;padding:2px;scrollbar-width:none}.tg-path::-webkit-scrollbar{display:none}' +
      '.tg-st{flex:none;min-height:44px;padding:0 12px;border:1px solid var(--t-line);border-radius:var(--t-r-sm);background:var(--t-bg-2);font-family:inherit;font-size:var(--t6);font-weight:700;color:var(--t-sub2);cursor:pointer;white-space:nowrap}' +
      '.tg-st b{margin-left:5px;color:var(--t-ink)}.tg-st.rec{border-color:var(--t-point)}' +
      '.tg-st.on{background:var(--t-point);border-color:var(--t-point);color:#fff}.tg-st.on b{color:#fff}' +
      '.tg-ar{flex:none;align-self:center;color:var(--t-sub);font-size:var(--t6)}' +
      '.tg-why{display:flex;align-items:center;flex-wrap:wrap;gap:4px;min-height:24px;margin-top:10px;font-size:var(--t6);font-weight:700;color:var(--t-point)}' +
      '.tg-back{min-height:44px;margin:-10px 0;padding:0 10px;border:0;background:none;font-family:inherit;font-size:var(--t6);font-weight:800;color:var(--t-point);text-decoration:underline;cursor:pointer}' +
      '.tg-aim{margin-top:4px;font-size:var(--t5);font-weight:800;color:var(--t-ink);word-break:keep-all}' +
      '.tg-way{margin-top:3px;font-size:var(--t6);line-height:1.6;color:var(--t-sub);word-break:keep-all}' +
      '.tg-row{display:flex;align-items:center;gap:11px;width:100%;min-height:52px;margin-top:8px;padding:8px 12px;border:1px solid var(--t-line);border-radius:var(--t-r-sm);background:var(--t-bg-3);font-family:inherit;text-align:left;cursor:pointer}' +
      '.tg-row .k{flex:0 0 24px;height:24px;border-radius:50%;background:var(--t-point);color:#fff;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center}' +
      '.tg-row .e{flex:none;font-size:var(--t4)}.tg-row .n{flex:1;min-width:0;font-size:var(--t5);font-weight:700;color:var(--t-ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '.tg-row .o{flex:none;font-size:var(--t6);font-weight:700;color:var(--t-point)}' +
      '.tg-row.sm{min-height:46px;background:none}.tg-row.sm .k{background:var(--t-bg-2);color:var(--t-sub2)}' +
      '.tg-more,.tg-next,.tg-open{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;min-height:44px;margin-top:8px;border:0;border-radius:var(--t-r-sm);background:none;font-family:inherit;font-size:var(--t6);font-weight:700;color:var(--t-sub2);cursor:pointer}' +
      '.tg-next{justify-content:flex-start;padding:0 12px;background:var(--t-point-l);color:var(--t-ink)}.tg-next b{color:var(--t-point)}' +
      '.tg-open{border:1px dashed var(--t-line);margin-top:13px}' +
      '.tg-side{display:flex;flex-wrap:wrap;gap:6px;margin-top:11px;padding-top:11px;border-top:1px solid var(--t-line-2)}' +
      '.tg-side span{align-self:center;font-size:var(--t6);color:var(--t-sub);margin-right:2px}';
    g.document.head.appendChild(st);
  }
  function card() {
    if (folded()) return '<button type="button" class="tg-open" onclick="tgFold(false)">🧭 지금 할 일 — 상황에 맞는 메뉴 펴기</button>';
    var C = tally(), R = rec(C), P = path(), B = boxes();
    var cur = (S.pick >= 0 && B[S.pick]) ? S.pick : R.i, b = B[cur] || {}, stage = (b.st && b.st[0]) || '';
    var h = '<div class="tg" id="tgCard"><div class="tg-h">🧭 지금 할 일<button type="button" class="x" onclick="tgFold(true)" aria-label="지금 할 일 접기">접기</button></div>';
    /* ① 길 한 줄 — 칸마다 내 고객 수 */
    h += '<div class="tg-path">';
    P.forEach(function (x, k) {
      if (k) h += '<span class="tg-ar">›</span>';
      h += '<button type="button" class="tg-st' + (x.i === cur ? ' on' : '') + (x.i === R.i ? ' rec' : '') + '" onclick="tgPick(' + x.i + ')">' +
        esc(label(x.b)) + '<b>' + (C.n[x.i] || 0) + '</b></button>';
    });
    h += '</div>';
    /* ② 왜 이 칸인가 · ③ 목표 한 줄 */
    h += '<div class="tg-why">' + (cur === R.i ? '👉 ' + esc(R.why) :
      '✋ 고르신 칸 <button type="button" class="tg-back" onclick="tgPick(-1)">👉 추천 칸으로</button>') + '</div>';
    var aim = stage ? T(function () { return g.APEX_STAGE.aimText(stage); }, '') : '', way = stage ? T(function () { return g.APEX_STAGE.wayText(stage); }, '') : '';
    h += '<div class="tg-aim">' + esc(aim || b.when || '') + '</div>' +
      '<div class="tg-way">' + esc(way || b.sub || '') + '</div>';
    /* 먼저 열 메뉴 셋 + 나머지 */
    var L = items(b), i;
    for (i = 0; i < L.length && (i < 3 || S.more); i++)
      h += '<button type="button" class="tg-row' + (i < 3 ? '' : ' sm') + '" onclick="go(\'' + esc(L[i].id) + '\')"><span class="k">' + (i + 1) + '</span>' +
        '<span class="e">' + L[i].icon + '</span><span class="n">' + esc(L[i].title) + '</span><span class="o">열기</span></button>';
    if (L.length > 3) h += '<button type="button" class="tg-more" onclick="tgMore()">' + (S.more ? '▲ 접기' : '▼ 이 칸 메뉴 ' + (L.length - 3) + '개 더') + '</button>';
    /* ④ 다음 → 방향 */
    var nx = stage ? T(function () { return g.APEX_STAGE.next(stage); }, '') : '', ni = nx ? idxOfStage(nx) : -1;
    if (ni >= 0 && ni !== cur) {
      var nb = B[ni], nAim = T(function () { return g.APEX_STAGE.aimText(nx); }, '');
      h += '<button type="button" class="tg-next" onclick="tgPick(' + ni + ')">다음 → <b>' + esc(label(nb)) + '</b> ' + esc(nAim || nb.sub || '') + '</button>';
    }
    /* ⑤ 단계 밖 상황 */
    var SD = side();
    if (SD.length) {
      h += '<div class="tg-side"><span>그 밖에</span>';
      SD.forEach(function (x) {
        h += '<button type="button" class="tg-st' + (x.i === cur ? ' on' : '') + '" onclick="tgPick(' + x.i + ')">' + esc(String(x.b.when || '').replace(' — ', ' · ')) + '</button>';
      });
      h += '</div>';
    }
    return h + '</div>';
  }
  function show() {
    if (!on()) return false;
    if (String(T(function () { return g.TLP_Q; }, '') || '').replace(/^\s+|\s+$/g, '')) return false;   /* 찾는 중에는 안 섬 */
    if (T(function () { return g.TLP_MY.ed.on; }, false)) return false;                                  /* ✏️ 메뉴 정리 중에는 안 섬 */
    return true;
  }
  g.tlpBodyHtml = function () {
    var h = O.apply(this, arguments);
    if (!show()) return h;
    css();
    T(function () { g.setTimeout(align, 0); });
    return T(card, '') + h;
  };
  /* 고른 칸이 폰 한 줄 밖으로 밀려 안 보이지 않게 — 길 줄만 옆으로 밀어 맞춤(화면은 안 움직임) */
  function align() {
    T(function () {
      var p = g.document.querySelector('#tgCard .tg-path'), b = p && p.querySelector('.tg-st.on');
      if (p && b) p.scrollLeft = Math.max(0, b.offsetLeft - p.offsetLeft - (p.clientWidth - b.offsetWidth) / 2);
    });
  }
  function repaint() { T(function () { g.tlpPaint(); }); }
  g.tgPick = function (i) { S.pick = +i; S.more = false; repaint(); };
  g.tgMore = function () { S.more = !S.more; repaint(); };
  g.tgFold = function (v) { T(function () { if (v) g.localStorage.setItem(FOLD, '1'); else g.localStorage.removeItem(FOLD); }); S.pick = -1; repaint(); };
  g.TOOLS_GUIDE = { on: on, show: show, tally: tally, rec: rec, items: items, path: path, side: side, card: card, S: S };
})(typeof window !== 'undefined' ? window : this);
