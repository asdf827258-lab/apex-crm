/* cal-plan.js — 🗓 달력에 <b>한 달 연락 계획</b>을 미리 깔기 (판 X645)

   사장님 말씀 (2026-12-01) 「캘린더에서도 한달 스케줄을 미리 짜달라고 했는데 계속 당일거 밖에 없어서, 확실하게 하고 싶어」

   ── 왜 오늘 것밖에 없었나 (재어 보고 안 것) ─────────────────────────────
   ① 배정 DB 연락(미접촉 · 부재 · TA · AP · PC · CS · 계약 뒤 · 거절)은 <b>달력에 아예 없었습니다</b> —
      「오늘 할 분」(arTouch)이 그날그날 「오늘 걸 차례인가」 만 물었습니다. 앞날은 아무도 안 셌습니다.
   ② 그래서 기한이 된 분이 <b>그날 한꺼번에</b> 몰리고(미접촉 수십 분이 같은 날), 다음 날은 비어 보였습니다.

   ── 무엇을 하나 ───────────────────────────────────────────────────
   ★ 단계 규칙은 <b>새로 정하지 않습니다</b> — 오늘 목록과 같은 표(TDO · tdoWait · tdoDue)로 「다음에 연락할 날」 을 셉니다:
       다시 걸 때까지 기다리는 단계(TA · 부재 · 미접촉 · 거절 · 소개완료)는 마지막 연락 + 기다림,
       날마다 챙기는 단계(AP · PC · CS · 계약완료)는 오늘, 「며칠 안에」 단계(증권전달)는 그 안에.
       며칠 지났나도 오늘 목록과 같은 셈(계약일 · 전달일 · 거절 소식 보낸 날).
   ★ 그 날짜에 <b>하루 n분씩</b>(기본 10 · 5 · 15 · 20) 나눕니다 — 계약에 가까운 단계 먼저(TDO.ord), 같은 단계면 오래 밀린 분 먼저.
       넘치는 분은 다음 일하는 날로(월~금 · 토요일은 켜면). 약속이 잡힌 분은 약속 칸에 이미 있어서 빼고, 그만 받으신 거절은 안 세웁니다.
   ★ 오늘 칸 = 오늘 목록과 <b>같은 차례의 앞 n분</b>. 연락해서 단계 · 연락일이 바뀌면 다음 날짜는 저절로 다시 잡힙니다(따로 저장 안 함).
   ★ 관리 마디(계약 뒤 몇 달 · mstDueList)도 그 날짜에 함께 찍습니다(이번 달 것).
   ★ <b>새 달력 화면이 그릴 때만</b> 더합니다(cal-v2.js 가 CAL_PLAN.merge 를 부름). 달력 원본(mcalItems)은 안 건드립니다 —
       오늘 화면이 그 원본에서 오늘 줄을 꺼내 쓰기 때문입니다(섞이면 오늘 목록이 두 겹이 됨).
   ★ 저장: 「하루 몇 분 · 토요일」 고르기만 이 기기(apex_cal_plan). 서버 안 부름 · 고객 줄 안 고침.
   재는 자: scripts/check-calplan.js                                                                 */
(function (g) {
  'use strict';
  var KEY = 'apex_cal_plan', HORIZON = 62;   /* 오늘부터 두 달 남짓 — 다음 달을 넘겨 봐도 비지 않게 */
  var PER = [5, 10, 15, 20];
  function T(f, d) { try { var v = f(); return (v === undefined || v === null) ? d : v; } catch (e) { return d; } }
  function cfg() {
    var o = T(function () { return JSON.parse(g.localStorage.getItem(KEY) || 'null'); }, null) || {};
    return { n: PER.indexOf(+o.n) >= 0 ? +o.n : 10, sat: !!o.sat };
  }
  function cfgSet(o) { T(function () { g.localStorage.setItem(KEY, JSON.stringify(o)); }); }
  function today() { return T(function () { return g.arToday(); }, '') || T(function () { return g.mcalToday(); }, '') || new Date().toISOString().slice(0, 10); }
  function addDays(ds, n) { var d = new Date(ds + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function dow(ds) { return new Date(ds + 'T00:00:00Z').getUTCDay(); }
  function work(ds, sat) { var w = dow(ds); return w >= 1 && w <= 5 || (sat && w === 6); }
  function nextWork(ds, sat) { var d = ds, i = 0; while (!work(d, sat) && i++ < 8) d = addDays(d, 1); return d; }

  /* 며칠 지났나 — 오늘 목록(arTouch)과 같은 셈 */
  function daysOf(r) {
    var st = r.stage, d = r.days;
    if (st === '계약완료' && r.cAt) d = T(function () { return g.arDaysAgo(r.cAt); }, d);
    if ((st === '증권전달' || st === '소개완료') && r.pAt) d = T(function () { return g.arDaysAgo(r.pAt); }, d);
    if (st === '거절' && typeof g.rjnOf === 'function') {
      var rj = T(function () { return g.rjnOf(r.id); }, {}) || {};
      if (rj.stop) return null;                                   /* 그만 받으신 분 — 안 세움 */
      if (rj.sent) { var sd = T(function () { return g.arDaysAgo(rj.sent); }, d); if (typeof d !== 'number' || sd < d) d = sd; }
    }
    return d;
  }
  /* 다음에 연락할 날까지 며칠 — 오늘 목록과 같은 표(TDO · tdoWait). 모르면 null(안 세움) */
  function offOf(st, d) {
    var m = T(function () { return g.TDO[st]; }, null); if (!m || m.src !== 'db') return null;
    if (m.rule === 'daily') return 0;
    if (typeof d !== 'number' || !isFinite(d)) return 0;
    var w = T(function () { return g.tdoWait(st); }, m.wait);
    if (m.rule === 'within') return (d >= 0 && d <= w) ? 0 : null;   /* 「며칠 안에」 를 넘겼으면 오늘 목록도 안 세움 */
    return Math.max(0, w - d);
  }
  function who() { return { w: T(function () { return g.hwhoFor(); }, '') || T(function () { return g.arMyId(); }, '') || '', all: T(function () { return g.hwhoIsAll(); }, false) }; }
  function nm(r) { var t = r.name || '고객'; return T(function () { return g.hmFullNm(t); }, t); }

  /* ── 배정 DB → 날짜별 계획 ── */
  function plan() {
    var C = cfg(), td = today(), W = who();
    if (!T(function () { return g.AR.loaded; }, false)) return { ok: false, days: {}, n: C.n, sat: C.sat, total: 0 };
    var rows = (T(function () { return g.AR.db; }, []) || []).filter(function (r) { return r && r.id && (W.all || !W.w || r.who === W.w); });
    var L = [];
    rows.forEach(function (r) {
      var st = r.stage || '미접촉', m = T(function () { return g.TDO[st]; }, null);
      if (!m || m.src !== 'db') return;
      if (r.appt && String(r.appt).slice(0, 10) >= td) return;                 /* 약속 칸에 이미 있음 */
      var d = daysOf(r); if (d === null) return;
      var off = offOf(st, d); if (off === null) return;
      L.push({ r: r, st: st, due: addDays(td, off), ord: m.ord, d: typeof d === 'number' ? d : 0 });
    });
    L.sort(function (a, b) { return a.due < b.due ? -1 : a.due > b.due ? 1 : (a.ord - b.ord) || (b.d - a.d); });
    var days = {}, cnt = {}, end = addDays(td, HORIZON), over = 0, R = [];
    var place = function (x, due, again) {
      var ds = nextWork(due < td ? td : due, C.sat), guard = 0;
      while (ds <= end && (cnt[ds] || 0) >= C.n && guard++ < 200) ds = nextWork(addDays(ds, 1), C.sat);
      if (ds > end) return '';
      cnt[ds] = (cnt[ds] || 0) + 1;
      var e = T(function () { return g.TDO[x.st].e; }, '☎️');
      (days[ds] = days[ds] || []).push({ k: 'plan', dbid: x.r.id, t: nm(x.r), who: x.r.who || '', st: x.st, again: again || 0,
        s: e + ' ' + x.st + (again ? ' · 다시 ' + (again + 1) + '번째 — 앞에서 안 닿았으면' : (x.d > 0 ? ' · ' + x.d + '일 전 마지막' : '')) + (x.r.region ? ' · ' + x.r.region : ''),
        moved: !again && ds > due ? due : '' });
      return ds;
    };
    /* ① 첫 연락 — 기한 순 · 계약에 가까운 단계 먼저 */
    L.forEach(function (x) { var ds = place(x, x.due, 0); if (!ds) { over++; return; } x.at = ds; });
    /* ② 안 닿으면 다시 — 오늘 목록의 규칙 그대로(기다림 = tdoWait). 미접촉 · 부재 · TA 는 두 번 더(세 번째 부재부터는
          전화를 멈추고 문자 한 줄 — apex-stage SAY 부재 「멈출 때」), 거절 · 소개완료는 한 번 더. 날마다 챙기는 단계는 오늘 목록이 매일 세움 */
    var RETRY = { '미접촉': 2, '부재': 2, 'TA': 2, '거절': 1, '소개완료': 1 };
    L.forEach(function (x) {
      if (!x.at || !RETRY[x.st]) return;
      var w = T(function () { return g.tdoWait(x.st); }, 3) || 3;
      for (var k = 1; k <= RETRY[x.st]; k++) R.push({ x: x, due: addDays(x.at, w * k), k: k });
    });
    R.sort(function (a, b) { return a.due < b.due ? -1 : a.due > b.due ? 1 : (a.x.ord - b.x.ord); });
    var again = 0;
    R.forEach(function (y) { if (place(y.x, y.due, y.k)) again++; });
    return { ok: true, days: days, n: C.n, sat: C.sat, total: L.length, over: over, again: again };
  }
  /* ── 관리 마디(계약 뒤 · 이번 달) — 날짜 그대로 ── */
  function madi() {
    var out = {}, M = T(function () { return g.mstDueList(); }, null);
    ((M && M.mon) || []).forEach(function (x) {
      var at = String((x.hit && x.hit.at) || '').slice(0, 10), c = x.c || {};
      if (!at || (x.hit && x.hit.done)) return;
      var t = T(function () { return g.cmName(c); }, '') || c.name_masked || '고객';
      (out[at] = out[at] || []).push({ k: 'madi', id: c.id, t: t, who: c.advisor_id || '', s: (x.hit && x.hit.step ? (x.hit.step.ic || '💌') + ' ' + (x.hit.step.t || '관리 마디') + ' · ' + (x.hit.step.m || '') + '개월' : '💌 관리 마디') });   /* MST_STEPS 한 칸 그대로 */
    });
    return out;
  }
  /* 새 달력이 그릴 때 — 원본을 고치지 않고 새 묶음을 돌려줌 */
  var LAST = null;
  function merge(items) {
    var P = plan(), D = madi(), out = {};
    Object.keys(items || {}).forEach(function (k) { out[k] = (items[k] || []).slice(); });
    Object.keys(P.days).forEach(function (k) { out[k] = (out[k] || []).concat(P.days[k]); });
    Object.keys(D).forEach(function (k) { var have = {}; (out[k] || []).forEach(function (x) { if (x.id) have[x.id + x.k] = 1; }); out[k] = (out[k] || []).concat(D[k].filter(function (x) { return !have[x.id + 'madi']; })); });
    LAST = P;
    if (!P.ok) T(function () { if (!g.AR.busy && typeof g.arLoad === 'function') { g.arLoad(); g.setTimeout(function () { T(function () { g.mcalPaint(); }); }, 2500); } });
    return out;
  }
  /* 달력 위 한 칸 — 하루 몇 분 · 토요일 · 이번 달 몇 분 */
  function cardHtml(ym) {
    var P = LAST || plan(), n = 0, a = 0, days = 0;
    Object.keys(P.days || {}).forEach(function (k) { if (k.slice(0, 7) === ym) { P.days[k].forEach(function (x) { if (x.again) a++; else n++; }); days++; } });
    return '<div class="cpl"><div class="cpl-h"><b>🗓 한 달 연락 계획</b><span>' + (P.ok ? (n + a ? '첫 연락 ' + n + ' · 다시 ' + a + ' · ' + days + '일' : '이달은 계획할 분이 없어요') : '배정 DB 를 읽는 중…') + '</span></div>' +
      '<div class="cpl-s">단계 규칙(TA · 부재 · 미접촉은 마지막 연락 뒤 며칠, 거절은 더 길게 …)대로 <b>다음 연락 날</b>을 세우고, 안 닿으면 같은 규칙으로 <b>다시</b>(세 번째 부재부터는 문자 한 줄) — 하루 <b>' + P.n + '분</b>씩 나눴어요. 연락하면 남은 날은 저절로 다시 짜여요.' +
        (P.over ? ' 두 달 안에 못 넣은 분 ' + P.over + '분 — 하루 분량을 늘려 보세요.' : '') + '</div>' +
      '<div class="cpl-r"><span>하루</span>' + PER.map(function (k) { return '<button type="button" class="' + (k === P.n ? 'on' : '') + '" onclick="calPlanN(' + k + ')">' + k + '분</button>'; }).join('') +
        '<button type="button" class="sat' + (P.sat ? ' on' : '') + '" onclick="calPlanSat()">' + (P.sat ? '토요일 ✓' : '토요일도') + '</button></div></div>';
  }
  function css() {
    if (g.document.getElementById('cplCss')) return;
    var s = g.document.createElement('style'); s.id = 'cplCss';
    s.textContent = '.cal2 .cpl{background:#fff;border-radius:20px;padding:14px 16px;margin:10px 0}.cal2 .cpl-h{display:flex;align-items:center;gap:8px}.cal2 .cpl-h b{font-size:16px}.cal2 .cpl-h span{margin-left:auto;font-size:13px;font-weight:700;color:#3182F6}' +
      '.cal2 .cpl-s{font-size:12.5px;line-height:1.65;color:#6B7684;margin-top:6px}.cal2 .cpl-r{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:10px}.cal2 .cpl-r span{font-size:13px;font-weight:700;color:#4E5968}' +
      '.cal2 .cpl-r button{min-height:40px;padding:0 12px;border:1px solid #E5E8EB;border-radius:12px;background:#fff;font:inherit;font-size:13px;font-weight:700;color:#4E5968;cursor:pointer}.cal2 .cpl-r button.on{background:#3182F6;border-color:#3182F6;color:#fff}';
    (g.document.head || g.document.documentElement).appendChild(s);
  }
  g.calPlanN = function (n) { var c = cfg(); c.n = n; cfgSet(c); T(function () { g.mcalPaint(); }); };
  g.calPlanSat = function () { var c = cfg(); c.sat = !c.sat; cfgSet(c); T(function () { g.mcalPaint(); }); };
  /* 계획 줄을 누르면 — 그분 고객 창(배정 줄 · 오늘 화면 이름 누르기와 같은 길) */
  g.calPlanOpen = function (dbid) {
    /* 🪪 판 X743 — 고객 창 하나(cusGo · db): 이어진 분은 고객 창 · CRM 에만 있는 분도 같은 껍데기 */
    if (typeof g.cusGo === 'function') { try { g.cusGo({ db: dbid }); return; } catch (e0) {} }
    if (typeof g.cshOpen === 'function') { try { g.cshOpen('', dbid); return; } catch (e) {} }
    T(function () { g.hmRtPerson(dbid); });
  };
  g.CAL_PLAN = { plan: plan, madi: madi, merge: merge, cardHtml: function (ym) { T(css); return cardHtml(ym); }, cfg: cfg, KIND: {
    plan: { e: '🗓', t: '계획 연락', c: '#2563EB' }, madi: { e: '💌', t: '관리 마디', c: '#DB2777' } }, offOf: offOf, daysOf: daysOf };
})(typeof window !== 'undefined' ? window : this);
