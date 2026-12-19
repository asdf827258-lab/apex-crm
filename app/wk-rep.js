/* ═══════════════════════════════════════════════════════════════════
   wk-rep.js — 📅 <b>주간 보고서 — 팀원마다 자기 것을 받는다</b> (판 X1064)

   사장님 말씀 (2026-12-16) 「이거로 아침문화, 하루 마감, 주간보고서를 어떻게 활용할지와
   <b>주간보고서를 각자 팀원들이 받을수 있도록</b> 만들어주고」.

   ── 받는 길 셋 ────────────────────────────────────────────────────
   ① 📲 금요일 16시 폰 알람 「📅 이번 주 보고서가 왔어요」 — 알람을 켜 둔 폰마다 한 번
        (언제 · 무슨 글은 alm-slots.js ALM_WEEK · 보내는 곳은 push-core.js wkPush · 숫자 없음).
        누르면 #wkrep → 오늘 화면 위에 이 보고서가 열립니다(index.html bootTab · almGoListen 이 wkrGo 를 부름).
   ② 📅 새 오늘 화면 인사 줄 오른쪽 단추 — 금 16시 ~ 월요일에는 빨간 점(아직 안 열어 봤으면).
        🙋 나 · 📘 사용가이드 「④ 팀 루틴」 에서도 엽니다.
   ③ 👥 지점장 · 대표 — 「팀원」 칸에서 팀원마다 보고서를 열고 <b>그 분께 보낼 글</b>을 복사,
        팀 전체 한 덩이(지점장 주간 체크 q1 「주간 숫자 취합」)도 복사.

   ── 숫자는 어디서 오나 — 새로 세지 않고 있던 창고만 읽습니다 (5번) ──
     출근      GB.wkDay.att  (성장판이 읽은 attendance — 출근 현황과 같은 표)
     전화      GB.callDay    (성장판 · 팀 한눈에 · 팀 아침 점검과 같은 자)
     새 고객   GB.wkDay.cli  · 만든 자료 GB.wkDay.rep (성장판이 읽은 그 줄)
     미션 체크 GB.ckIt       (체크판 day — 새 오늘 「🎯 오늘의 미션」 이 찍는 그 칸)
     통화 결과 AR.calls.r    (DB 통합 CRM 통화 장부 — 「상담」 = 약속 잡음, arCrmCalc 와 같은 셈)
     다음 주 약속 AR.db.appt (배정 줄 약속 — 팀 아침 점검과 같은 자)
     이번 달 업적 TEAM_V2.stat (monthly_perf · 진행 중 예상 — 팀 한눈에와 같은 자)
   ★ 성장판은 <b>30일</b>만 읽습니다(GB.ckFrom). 그보다 앞 주는 「못 읽음」 — 0 이 아닙니다 (1번).
   ★ 통화 장부가 4,000통에서 끊겼고 그 주가 끊긴 자리보다 앞이면 결과 칸은 「못 읽음」.
   ★ 고객 이름은 <b>한 자도</b> 안 들어갑니다 — 숫자 · 팀원 이름만 (3번).
   ★ 돌아보기 세 칸(잘된 것 · 막힌 것 · 다음 주 하나)은 <b>본인 기기</b>에 남고(apex_wkr_note_v1 ·
     apex_user_kv 로 본인 기기끼리만 나눔), 지점장에게는 카톡 글로 갑니다. 서버 표에 새로 안 씁니다.

   ── 깨지지 않게 ─────────────────────────────────────────────────
     · 서버에 <b>쓰지 않습니다</b>. 읽기는 있던 gbLoad · arLoad · pfLoad 를 안 읽었을 때만 한 번 (7번).
     · 창은 이 파일의 덮개 하나(#wkrBox) — 새 오늘 화면을 꺼도 열립니다.
     · 이름 접두사 wkr* · WKREP (11번).
   점검: scripts/check-wkrep.js
   ═══════════════════════════════════════════════════════════════════ */
(function (g) {
  'use strict';
  var NOTE_K = 'apex_wkr_note_v1';   /* {주 시작일: {a 잘된 것, b 막힌 것, c 다음 주 하나}} */
  var SEEN_K = 'apex_wkr_seen_v1';   /* 마지막으로 연 「도착한 주」 */
  var DAYS = ['월', '화', '수', '목', '금', '토', '일'];
  var S = { off: -1, id: '', tab: 'me', tries: 0 };

  function E(s) {
    if (typeof g.osEsc === 'function') return g.osEsc(s == null ? '' : String(s));
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function T(fn, def) { try { var v = fn(); return (v === undefined || v === null) ? def : v; } catch (e) { return def; } }
  function Q(s) { return String(s == null ? '' : s).replace(/\\/g, '\\\\').replace(/'/g, "\\'"); }
  function el(id) { return g.document.getElementById(id); }

  /* ── 날짜 — 한국 시각 · 월요일 시작 ─────────────────────────────── */
  function kst() { return new Date(Date.now() + 9 * 3600 * 1000); }
  function today() { return T(function () { return g.arToday(); }, '') || kst().toISOString().slice(0, 10); }
  function addD(ymd, n) { var d = new Date(ymd + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function dowOf(ymd) { return new Date(ymd + 'T00:00:00Z').getUTCDay(); }
  function monOf(ymd) { return addD(ymd, -((dowOf(ymd) + 6) % 7)); }
  function wsOf(off) { return addD(monOf(today()), -7 * (off || 0)); }
  function md(ymd) { return (+ymd.slice(5, 7)) + '/' + (+ymd.slice(8, 10)); }
  function range(ws) { return md(ws) + '(월) ~ ' + md(addD(ws, 6)) + '(일)'; }
  /* 「도착한 주」 — 금 16시 ~ 일요일은 이번 주, 월요일은 지난 주. 그 밖(화 ~ 금 오후)은 아직 안 옴(null).
     알람 시각(ALM_WEEK)과 같은 표를 봅니다 (5번). */
  function arrivedOff() {
    var W = T(function () { return g.ALM_WEEK; }, null) || { dow: 5, h: 16 };
    var k = kst(), dw = k.getUTCDay(), h = k.getUTCHours();
    if ((dw === W.dow && h >= W.h) || dw === 6 || dw === 0) return 0;
    if (dw === 1) return 1;
    return null;
  }
  function seenGet() { try { return g.localStorage.getItem(SEEN_K) || ''; } catch (e) { return ''; } }
  function unread() { var o = arrivedOff(); return o !== null && seenGet() !== wsOf(o); }
  function markSeen() { var o = arrivedOff(); if (o === null) return; try { g.localStorage.setItem(SEEN_K, wsOf(o)); } catch (e) {} }

  /* ── 누구 · 권한 ────────────────────────────────────────────────── */
  function me() { return T(function () { return g.arMyId(); }, '') || ''; }
  function lead() { return !!T(function () { return g.hwhoCan(); }, false); }
  function nameOf(id) {
    if (id === me()) return T(function () { return g.OS.profile.name; }, '') || '나';
    return T(function () { return g.hwhoName(id); }, '') || '팀원';
  }
  function roster() { return lead() ? (T(function () { return g.hwhoRoster().ids; }, []) || []) : [me()]; }

  /* ── 읽기 — 있던 창고에 묻기만 ───────────────────────────────────── */
  function GBo() { return T(function () { return g.GB; }, null); }
  function gbReady() { var B = GBo(); return !!(B && B.loaded && !B.busy && B.wkDay); }
  function ensure() {
    try { if (g.AR && !g.AR.loaded && !g.AR.busy && typeof g.arLoad === 'function') g.arLoad(); } catch (e) {}
    try { var B = GBo(); if (B && (!B.loaded || !B.wkDay) && !B.busy && typeof g.gbLoad === 'function') g.gbLoad(); } catch (e2) {}
    try { if (g.PF && !g.PF.loaded && !g.PF.loading && typeof g.pfLoad === 'function') g.pfLoad(); } catch (e3) {}
  }
  /* 그 주를 다 읽었나 — 성장판은 30일만 읽습니다. 앞 주는 「모름」 (1번) */
  function covered(ws) { var B = GBo(); return gbReady() && !!B.ckFrom && ws >= B.ckFrom; }
  function warned(k) { var B = GBo(); return !!(B && B.warn && B.warn.indexOf(k) >= 0); }
  function sum7(map, ws) { var n = 0, i; if (!map) return 0; for (i = 0; i < 7; i++) n += +map[addD(ws, i)] || 0; return n; }
  function days7(map, ws, fn) { var n = 0, i; if (!map) return 0; for (i = 0; i < 7; i++) if (fn(map[addD(ws, i)])) n++; return n; }
  function anyOn(o) { var k; if (!o) return false; for (k in o) if (o.hasOwnProperty(k) && o[k]) return true; return false; }

  /* 통화 결과 — 통화 장부(AR.calls). 끊긴 자리보다 앞 주면 null */
  function resOf(id, ws) {
    var A = g.AR; if (!A || !A.loaded || !A.calls) return null;
    var we = addD(ws, 6), o = { 상담: 0, 부재: 0, 거절: 0, 그밖: 0, n: 0 }, old = '9999', i, c;
    for (i = 0; i < A.calls.length; i++) {
      c = A.calls[i]; if (c.d && c.d < old) old = c.d;
      if (c.w !== id || !c.d || c.d < ws || c.d > we) continue;
      o.n++; if (o.hasOwnProperty(c.r) && c.r !== 'n') o[c.r]++; else o.그밖++;
    }
    if (A.callsCut && old > ws) return null;
    return o;
  }
  /* 다음 주 약속 — 배정 줄 약속(AR.db appt) */
  function nextAppt(id, ws) {
    var A = g.AR; if (!A || !A.loaded || !A.db) return null;
    var a = addD(ws, 7), b = addD(ws, 13), n = 0, i, r, d;
    for (i = 0; i < A.db.length; i++) { r = A.db[i]; if (!r || r.who !== id || !r.appt) continue; d = String(r.appt).slice(0, 10); if (d >= a && d <= b) n++; }
    return n;
  }
  /* 한 분 한 주 — 못 읽은 칸은 null (0 이 아님 · 1번) */
  function stat(id, ws) {
    var B = GBo() || {}, ok = covered(ws), W = B.wkDay || {}, i, by = [];
    var call = ok && !warned('전화') ? sum7((B.callDay || {})[id], ws) : null;
    if (call !== null) for (i = 0; i < 7; i++) by.push(+((B.callDay || {})[id] || {})[addD(ws, i)] || 0);
    var o = {
      id: id, ws: ws, ok: ok,
      att: ok ? days7((W.att || {})[id], ws, function (v) { return v > 0; }) : null,
      call: call, by: by,
      cli: ok && !warned('고객') ? sum7((W.cli || {})[id], ws) : null,
      rep: ok && !warned('만든 자료') ? sum7((W.rep || {})[id], ws) : null,
      ck: ok && !warned('체크판') ? days7((B.ckIt || {})[id], ws, anyOn) : null,
      res: resOf(id, ws),
      nxt: nextAppt(id, ws)
    };
    o.appt = o.res ? o.res.상담 : null;
    return o;
  }
  /* 이번 달 업적 — 팀 한눈에와 같은 자(TEAM_V2.stat) · 목표 · 실적 · 예상(만원) */
  function perf(id) {
    var t = T(function () { return g.TEAM_V2.stat(id, me(), {}); }, null);
    if (!t || t.goal === null) return null;
    return { goal: t.goal, act: t.act, exp: t.exp };
  }

  /* ── 글 — 카톡 · 복사 (숫자와 팀원 이름만 · 3번) ───────────────────── */
  function v(x, u) { return x === null || x === undefined ? '—' : x + (u || ''); }
  function dlt(a, b) {
    if (a === null || b === null || a === undefined || b === undefined) return '';
    var d = a - b; return d > 0 ? '▲' + d : d < 0 ? '▼' + (-d) : '=';
  }
  function noteGet(ws) { try { return (JSON.parse(g.localStorage.getItem(NOTE_K) || '{}') || {})[ws] || {}; } catch (e) { return {}; } }
  function noteSet(ws, k, val) {
    try {
      var all = JSON.parse(g.localStorage.getItem(NOTE_K) || '{}') || {}, o = all[ws] || {};
      o[k] = String(val || '').slice(0, 300); all[ws] = o;
      var ks = Object.keys(all).sort(); while (ks.length > 12) delete all[ks.shift()];   /* 석 달치만 */
      g.localStorage.setItem(NOTE_K, JSON.stringify(all));
    } catch (e) {}
  }
  function text(id, ws, forMember) {
    var s = stat(id, ws), p = covered(addD(ws, -7)) ? stat(id, addD(ws, -7)) : null, pf = perf(id);
    var L = ['📅 주간 보고 · ' + nameOf(id) + ' (' + md(ws) + '~' + md(addD(ws, 6)) + ')', '━━━━━━━━━━'];
    if (!s.ok) { L.push('이 주는 앱이 아직 다 못 읽었어요 — 숫자를 만들지 않습니다.'); return L.join('\n'); }
    L.push('출근 ' + v(s.att, '일') + ' · 미션 체크 ' + v(s.ck, '일'));
    L.push('전화 ' + v(s.call, '통') + (p && p.call !== null && s.call !== null ? ' (지난 주 ' + p.call + ')' : '') + ' · 상담 약속 ' + v(s.appt, '건'));
    L.push('새 고객 ' + v(s.cli, '분') + ' · 만든 자료 ' + v(s.rep, '건'));
    if (pf && pf.goal) L.push('이번 달 실적 ' + v(pf.act, '만') + ' / 목표 ' + pf.goal + '만' + (pf.exp ? ' · 진행 중 예상 ' + pf.exp + '만' : ''));
    if (s.nxt !== null && ws === wsOf(0)) L.push('다음 주 약속 ' + s.nxt + '건');
    if (id === me() && !forMember) {
      var n = noteGet(ws);
      if (n.a || n.b || n.c) {
        L.push('━ 돌아보기 ━');
        if (n.a) L.push('👍 잘된 것: ' + n.a);
        if (n.b) L.push('🧱 막힌 것: ' + n.b);
        if (n.c) L.push('🎯 다음 주 하나: ' + n.c);
      }
    }
    if (forMember) L.push('', '이번 주도 고생 많았어요. 다음 주에 꼭 해 볼 것 하나만 답장으로 알려 줄래요?');
    return L.join('\n');
  }
  /* 팀 한 덩이 — 지점장 주간 체크 q1 「주간 숫자 취합」 · q3 「2주 연속 약속 0건」 */
  function teamText(ws) {
    var ids = roster(), tc = 0, ta = 0, tn = 0, rows = [], zero = [], i, s, p;
    for (i = 0; i < ids.length; i++) {
      s = stat(ids[i], ws); if (!s.ok) continue;
      tc += s.call || 0; ta += s.appt || 0; tn += s.cli || 0;
      rows.push(nameOf(ids[i]) + ' — 출근 ' + v(s.att) + ' · 전화 ' + v(s.call) + ' · 약속 ' + v(s.appt) + ' · 새 고객 ' + v(s.cli) + ' · 미션 ' + v(s.ck, '일'));
      p = covered(addD(ws, -7)) ? stat(ids[i], addD(ws, -7)) : null;
      if (s.appt === 0 && p && p.appt === 0) zero.push(nameOf(ids[i]));
    }
    var L = ['📅 팀 주간 보고 (' + md(ws) + '~' + md(addD(ws, 6)) + ') · ' + rows.length + '명', '합계 — 전화 ' + tc + '통 · 상담 약속 ' + ta + '건 · 새 고객 ' + tn + '분', '━━━━━━━━━━'].concat(rows);
    if (zero.length) L.push('', '⚠ 2주 연속 약속 0건 — ' + zero.join(', ') + ' (이번 주 1:1 30분)');
    return L.join('\n');
  }

  /* ── 옷 — 토스 테마(밝은 바탕 · 흰 카드 · 파랑) · #wkrBox 아래로만 ─────── */
  function css() {
    var d = g.document; if (d.getElementById('wkrCss')) return;
    var C = [
      '#wkrDim{position:fixed;inset:0;background:rgba(0,0,0,.42);z-index:9990;opacity:0;pointer-events:none;transition:opacity .2s}',
      '#wkrDim.on{opacity:1;pointer-events:auto}',
      '#wkrBox{position:fixed;left:0;right:0;bottom:0;margin:0 auto;max-width:560px;max-height:92vh;overflow:auto;background:#F2F4F6;border-radius:22px 22px 0 0;z-index:9991;padding:10px 16px 28px;transform:translateY(105%);transition:transform .25s;color:#191F28;font-size:15px;line-height:1.5;word-break:keep-all;-webkit-overflow-scrolling:touch}',
      '#wkrBox.on{transform:none}',
      '#wkrBox *{box-sizing:border-box}',
      '#wkrBox .grab{width:40px;height:5px;border-radius:3px;background:#D1D6DB;margin:0 auto 10px}',
      '#wkrBox .x{position:absolute;right:12px;top:10px;width:40px;height:40px;border:0;border-radius:50%;background:#fff;font-size:18px;cursor:pointer}',
      '#wkrBox h1{font-size:22px;font-weight:800;letter-spacing:-.4px;margin:4px 0 2px}',
      '#wkrBox .sub{font-size:14px;color:#6B7684}',
      '#wkrBox .seg{display:flex;background:#E5E8EB;border-radius:12px;padding:3px;margin:12px 0 10px}',
      '#wkrBox .seg button{flex:1;height:38px;border:0;border-radius:10px;background:none;font:inherit;font-size:15px;font-weight:700;color:#6B7684;cursor:pointer}',
      '#wkrBox .seg button.on{background:#fff;color:#191F28;box-shadow:0 1px 3px rgba(0,0,0,.08)}',
      '#wkrBox .wk{display:flex;align-items:center;justify-content:space-between;background:#fff;border-radius:16px;padding:6px;margin:0 0 10px}',
      '#wkrBox .wk button{width:44px;height:44px;border:0;border-radius:12px;background:#F2F4F6;font-size:20px;font-weight:800;cursor:pointer;color:#333D4B}',
      '#wkrBox .wk button:disabled{opacity:.3}',
      '#wkrBox .wk b{font-size:16px}',
      '#wkrBox .hero{background:#3182F6;color:#fff;border-radius:18px;padding:16px;margin-bottom:10px}',
      '#wkrBox .hero .k{font-size:14px;opacity:.85}',
      '#wkrBox .hero .t{font-size:19px;font-weight:800;margin-top:2px}',
      '#wkrBox .grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:10px}',
      '#wkrBox .tile{background:#fff;border-radius:16px;padding:12px 10px}',
      '#wkrBox .tile .n{font-size:22px;font-weight:800}',
      '#wkrBox .tile .l{font-size:13px;color:#6B7684}',
      '#wkrBox .tile .d{font-size:12px;font-weight:700;color:#8B95A1}',
      '#wkrBox .tile .d.up{color:#3182F6}#wkrBox .tile .d.dn{color:#F04452}',
      '#wkrBox .card{background:#fff;border-radius:18px;padding:14px 16px;margin-bottom:10px}',
      '#wkrBox .card h2{font-size:16px;font-weight:800;margin:0 0 8px}',
      '#wkrBox .bars{display:flex;align-items:flex-end;gap:8px;height:110px;padding-top:16px}',
      '#wkrBox .bar{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;font-size:12px;color:#6B7684}',
      '#wkrBox .bar i{display:block;width:100%;max-width:30px;border-radius:7px 7px 3px 3px;background:#3182F6;min-height:3px}',
      '#wkrBox .bar.fu i{background:#E5E8EB}#wkrBox .bar.td span{color:#3182F6;font-weight:800}',
      '#wkrBox .bar em{font-style:normal;font-weight:700;color:#333D4B;font-size:12px}',
      '#wkrBox .res{display:flex;height:12px;border-radius:6px;overflow:hidden;background:#F2F4F6;margin:6px 0}',
      '#wkrBox .res i{display:block;height:100%}',
      '#wkrBox .leg{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:13px;color:#4E5968}',
      '#wkrBox .leg b{display:inline-block;width:9px;height:9px;border-radius:3px;margin-right:4px}',
      '#wkrBox label{display:block;font-size:14px;font-weight:700;margin:10px 0 4px;color:#333D4B}',
      '#wkrBox textarea{width:100%;min-height:52px;border:1px solid #E5E8EB;border-radius:12px;padding:10px 12px;font:inherit;font-size:15px;resize:vertical;background:#F9FAFB}',
      '#wkrBox .btn{display:block;width:100%;min-height:52px;border:0;border-radius:14px;font:inherit;font-size:16px;font-weight:800;margin-top:8px;cursor:pointer}',
      '#wkrBox .btn.p{background:#3182F6;color:#fff}#wkrBox .btn.g{background:#fff;color:#333D4B}',
      '#wkrBox .row{display:flex;align-items:center;gap:10px;padding:12px 0;border-top:1px solid #F2F4F6}',
      '#wkrBox .row:first-of-type{border-top:0}',
      '#wkrBox .row .nm{flex:1 1 auto;min-width:0}',
      '#wkrBox .row .nm b{font-size:16px}#wkrBox .row .nm div{font-size:13px;color:#6B7684}',
      '#wkrBox .row button{flex:none;min-height:40px;padding:0 12px;border:0;border-radius:12px;background:#E8F3FF;color:#1B64DA;font:inherit;font-size:14px;font-weight:800;cursor:pointer}',
      '#wkrBox .warn{background:#FFF4E6;color:#C2410C;border-radius:12px;padding:10px 12px;font-size:14px;margin-bottom:10px}',
      '#wkrBox .wait{background:#fff;border-radius:16px;padding:18px;text-align:center;color:#6B7684}',
      '#wkrBox .foot{font-size:12.5px;color:#8B95A1;margin-top:10px;line-height:1.6}',
      '@media (max-width:360px){#wkrBox .grid{grid-template-columns:1fr 1fr}}',
      '@media print{#wkrDim,#wkrBox .x,#wkrBox .btn,#wkrBox .seg,#wkrBox .wk button{display:none!important}#wkrBox{position:static;transform:none;max-height:none;background:#fff}}'
    ];
    var s = d.createElement('style'); s.id = 'wkrCss'; s.textContent = C.join('\n');
    (d.head || d.documentElement).appendChild(s);
  }

  /* ── 그리기 ────────────────────────────────────────────────────── */
  /* 못 읽었으면 「읽는 중」 이 아니라 <b>못 읽었다고</b> — 끝없이 도는 글은 고장으로 보입니다 (1번 · 6번) */
  function waitHtml(t) {
    var B = GBo();
    if (B && B.loaded && !B.busy && B.err) return '<div class="warn">기록을 못 읽었어요 — ' + E(B.err) + '<br>로그인을 확인하고 다시 열어 주세요. 숫자를 만들지 않습니다.</div>';
    return '<div class="wait">' + E(t) + '</div>';
  }
  function tile(n, l, d) {
    var cls = /^▲/.test(d) ? ' up' : /^▼/.test(d) ? ' dn' : '';
    return '<div class="tile"><div class="n">' + E(n) + '</div><div class="l">' + E(l) + '</div>' + (d ? '<div class="d' + cls + '">지난 주 ' + E(d) + '</div>' : '') + '</div>';
  }
  function headline(s, p) {
    if (!s.call && !s.appt && !s.cli && !s.att) return '이번 주 기록이 아직 없어요';
    if (s.appt && p && p.appt !== null && s.appt > p.appt) return '상담 약속이 지난 주보다 ' + (s.appt - p.appt) + '건 늘었어요';
    if (s.appt) return '상담 약속 ' + s.appt + '건을 잡았어요';
    if (s.call) return '전화 ' + s.call + '통 — 약속은 다음 주에 잡아 봐요';
    return '출근 ' + v(s.att, '일') + ' — 다음 주는 전화부터 열어 봐요';
  }
  function meHtml(id, ws) {
    var s = stat(id, ws), pw = addD(ws, -7), p = covered(pw) ? stat(id, pw) : null, td = today(), i, h = '';
    if (!gbReady()) return waitHtml('이번 주 기록을 읽는 중이에요…');
    if (!s.ok) return '<div class="warn">이 주는 앱이 30일 안쪽만 읽어서 <b>다 못 읽었어요</b>. 숫자를 만들지 않습니다.</div>';
    var B = GBo() || {};
    if (B.warn && B.warn.length) h += '<div class="warn">못 읽은 칸: ' + E(B.warn.join(' · ')) + ' — 그 칸은 「—」 로 둡니다.</div>';
    h += '<div class="hero"><div class="k">' + E(nameOf(id)) + (id === me() ? '' : '님') + ' · ' + E(range(ws)) + (ws === wsOf(0) && td <= addD(ws, 6) ? ' · 진행 중' : '') + '</div><div class="t">' + E(headline(s, p)) + '</div></div>';
    h += '<div class="grid">' +
      tile(v(s.att, '일'), '출근', p && dlt(s.att, p.att)) +
      tile(v(s.call, '통'), '전화', p && dlt(s.call, p.call)) +
      tile(v(s.appt, '건'), '상담 약속', p && dlt(s.appt, p.appt)) +
      tile(v(s.cli, '분'), '새 고객', p && dlt(s.cli, p.cli)) +
      tile(v(s.rep, '건'), '만든 자료', p && dlt(s.rep, p.rep)) +
      tile(v(s.ck, '일'), '미션 체크', p && dlt(s.ck, p.ck)) + '</div>';
    /* 요일별 전화 — 막대 */
    if (s.by.length) {
      var top = Math.max.apply(null, s.by.concat([1]));
      h += '<div class="card"><h2>📞 요일별 전화</h2><div class="bars">';
      for (i = 0; i < 7; i++) {
        var d = addD(ws, i), fu = d > td;
        h += '<div class="bar' + (fu ? ' fu' : '') + (d === td ? ' td' : '') + '"><em>' + (fu ? '' : s.by[i]) + '</em><i style="height:' + (fu ? 3 : Math.max(3, Math.round(s.by[i] / top * 78))) + 'px"></i><span>' + DAYS[i] + '</span></div>';
      }
      h += '</div></div>';
    }
    /* 통화 결과 */
    if (s.res && s.res.n) {
      var R = [['상담', '#3182F6', '상담 약속'], ['부재', '#B0B8C1', '부재'], ['거절', '#F04452', '거절'], ['그밖', '#FFC342', '그 밖']], bar = '', leg = '';
      R.forEach(function (x) {
        var n = s.res[x[0]]; if (!n) return;
        bar += '<i style="width:' + (n / s.res.n * 100) + '%;background:' + x[1] + '"></i>';
        leg += '<span><b style="background:' + x[1] + '"></b>' + x[2] + ' ' + n + '</span>';
      });
      h += '<div class="card"><h2>☎️ 통화 결과 ' + s.res.n + '건</h2><div class="res">' + bar + '</div><div class="leg">' + leg + '</div></div>';
    } else if (s.res === null) h += '<div class="card"><h2>☎️ 통화 결과</h2><div class="sub">통화 장부를 아직 못 읽었어요 — 「—」 로 둡니다.</div></div>';
    /* 이번 달 업적 · 다음 주 */
    var pf = perf(id), extra = [];
    if (pf && pf.goal) extra.push('💰 이번 달 실적 <b>' + v(pf.act, '만') + '</b> / 목표 ' + pf.goal + '만' + (pf.exp ? ' · 진행 중 예상 ' + pf.exp + '만' : ''));
    else if (pf && pf.goal === 0) extra.push('💰 이번 달 목표가 아직 없어요');
    if (s.nxt !== null && ws === wsOf(0)) extra.push('📅 다음 주 약속 <b>' + s.nxt + '건</b>');
    if (extra.length) h += '<div class="card">' + extra.map(function (x) { return '<div style="padding:3px 0">' + x + '</div>'; }).join('') + '</div>';
    /* 돌아보기 — 본인만 */
    if (id === me()) {
      var n = noteGet(ws), ta = function (k, lab, ph) {
        return '<label for="wkrN' + k + '">' + lab + '</label><textarea id="wkrN' + k + '" placeholder="' + E(ph) + '" oninput="wkrNote(\'' + ws + '\',\'' + k + '\',this.value)">' + E(n[k] || '') + '</textarea>';
      };
      h += '<div class="card"><h2>✍️ 돌아보기 — 세 줄이면 충분해요</h2>' +
        ta('a', '👍 이번 주 잘된 것 하나', '예) 부재였던 분이 카톡에 답을 주셨다') +
        ta('b', '🧱 막힌 것 하나', '예) 「생각해 볼게요」 다음 말이 안 나왔다') +
        ta('c', '🎯 다음 주에 꼭 할 것 하나', '예) 화 · 목 오전 10시 전화 20통') + '</div>';
      h += '<button type="button" class="btn p" onclick="wkrShare(\'' + Q(id) + '\',\'' + ws + '\')">💬 지점장님께 카톡으로 보내기</button>' +
        '<button type="button" class="btn g" onclick="wkrCopy(\'' + Q(id) + '\',\'' + ws + '\')">📋 글만 복사</button>';
    } else {
      h += '<button type="button" class="btn p" onclick="wkrCopy(\'' + Q(id) + '\',\'' + ws + '\',1)">💬 ' + E(nameOf(id)) + '님께 보낼 글 복사</button>' +
        '<button type="button" class="btn g" onclick="wkrWho(\'\')">‹ 팀원 목록</button>';
    }
    return h;
  }
  function teamHtml(ws) {
    if (!gbReady()) return waitHtml('팀 기록을 읽는 중이에요…');
    if (!covered(ws)) return '<div class="warn">이 주는 앱이 30일 안쪽만 읽어서 <b>다 못 읽었어요</b>.</div>';
    var ids = roster(), h = '<div class="card">', i, s;
    for (i = 0; i < ids.length; i++) {
      s = stat(ids[i], ws);
      h += '<div class="row"><div class="nm"><b>' + E(nameOf(ids[i])) + '</b><div>출근 ' + v(s.att, '일') + ' · 전화 ' + v(s.call, '통') + ' · 약속 ' + v(s.appt, '건') + ' · 새 고객 ' + v(s.cli, '분') + '</div></div>' +
        '<button type="button" onclick="wkrWho(\'' + Q(ids[i]) + '\')">보고서</button>' +
        (ids[i] === me() ? '' : '<button type="button" onclick="wkrCopy(\'' + Q(ids[i]) + '\',\'' + ws + '\',1)">💬 보낼 글</button>') + '</div>';
    }
    h += '</div><button type="button" class="btn p" onclick="wkrTeamCopy(\'' + ws + '\')">📤 팀 전체 한 덩이 복사 (단톡방 · 대표 보고)</button>';
    return h;
  }
  function inner() {
    var off = S.off < 0 ? 0 : S.off, ws = wsOf(off), L = lead();
    var h = '<button type="button" class="x" onclick="wkrClose()" aria-label="닫기">✕</button><div class="grab"></div>' +
      '<h1>📅 주간 보고서</h1><div class="sub">한 주를 숫자로 돌아보고, 다음 주 하나를 정해요</div>';
    if (L) h += '<div class="seg"><button type="button" class="' + (S.tab === 'me' ? 'on' : '') + '" onclick="wkrTab(\'me\')">나</button><button type="button" class="' + (S.tab === 'team' ? 'on' : '') + '" onclick="wkrTab(\'team\')">👥 팀원</button></div>';
    else h += '<div style="height:10px"></div>';
    h += '<div class="wk"><button type="button" onclick="wkrOff(1)" aria-label="지난 주"' + (off >= 3 ? ' disabled' : '') + '>‹</button><b>' + E(range(ws)) + '</b><button type="button" onclick="wkrOff(-1)" aria-label="다음 주"' + (off <= 0 ? ' disabled' : '') + '>›</button></div>';
    h += (L && S.tab === 'team') ? (S.id ? meHtml(S.id, ws) : teamHtml(ws)) : meHtml(me(), ws);
    h += '<div class="foot">숫자는 출근 · 통화 · 고객 · 만든 자료 · 체크판 기록에서 셉니다(성장판 · 팀 한눈에와 같은 자). 못 읽은 칸은 「—」 — 0 으로 적지 않습니다. 고객 이름은 들어가지 않습니다.</div>';
    return h;
  }
  function paint() { var b = el('wkrBox'); if (b && b.classList.contains('on')) b.innerHTML = inner(); }
  function wait() {
    if (S.tries > 40) return; S.tries++;
    setTimeout(function () { paint(); var A = g.AR; if (!gbReady() || (A && !A.loaded)) wait(); }, 700);
  }

  /* ── 여닫기 · 단추 ──────────────────────────────────────────────── */
  function open(off) {
    css(); ensure();
    var d = g.document, dim = el('wkrDim'), box = el('wkrBox');
    if (!dim) { dim = d.createElement('div'); dim.id = 'wkrDim'; dim.onclick = close; d.body.appendChild(dim); }
    if (!box) { box = d.createElement('div'); box.id = 'wkrBox'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', '주간 보고서'); d.body.appendChild(box); }
    var a = arrivedOff();
    S.off = (typeof off === 'number' && off >= 0) ? off : (a === null ? 0 : a);
    S.tab = 'me'; S.id = ''; S.tries = 0;
    markSeen();
    try { if (g.location && g.location.hash === '#wkrep' && g.history && g.history.replaceState) g.history.replaceState(null, '', g.location.pathname + g.location.search); } catch (eH) {}   /* 새로 고쳐도 또 뜨지 않게 */
    box.classList.add('on'); dim.classList.add('on');
    box.innerHTML = inner(); box.scrollTop = 0;
    try { if (g.HOME_V2 && typeof g.HOME_V2.close === 'function') g.HOME_V2.close(); } catch (e) {}
    try { if (g.HOME_V2 && typeof g.HOME_V2.paint === 'function') setTimeout(g.HOME_V2.paint, 50); } catch (e2) {}   /* 빨간 점을 지움 */
    wait();
  }
  function close() { var a = el('wkrDim'), b = el('wkrBox'); if (a) a.classList.remove('on'); if (b) b.classList.remove('on'); }
  function setOff(dl) { S.off = Math.max(0, Math.min(3, (S.off < 0 ? 0 : S.off) + dl)); paint(); }
  function setTab(t) { S.tab = t; S.id = ''; paint(); }
  function who(id) { S.tab = 'team'; S.id = id || ''; paint(); var b = el('wkrBox'); if (b) b.scrollTop = 0; }
  function copy(id, ws, forMember) {
    var t = text(id, ws, !!forMember);
    try { if (typeof g.copyText === 'function') g.copyText(t); else g.navigator.clipboard.writeText(t); } catch (e) {}
    try { g.toast(forMember ? nameOf(id) + '님께 보낼 글을 복사했어요 — 카톡에 붙여 넣으세요' : '복사했어요 — 카톡에 붙여 넣으세요'); } catch (e2) {}
  }
  function share(id, ws) {
    var t = text(id, ws, false);
    try { if (g.navigator.share) { g.navigator.share({ text: t }).catch(function () {}); return; } } catch (e) {}
    copy(id, ws, false);
  }
  function teamCopy(ws) {
    var t = teamText(ws);
    try { if (typeof g.copyText === 'function') g.copyText(t); else g.navigator.clipboard.writeText(t); } catch (e) {}
    try { g.toast('팀 주간 보고를 복사했어요'); } catch (e2) {}
  }

  /* 📘 사용가이드 「④ 팀 루틴」 의 여는 단추 — 창 셋을 여는 함수는 <b>여기 한 곳</b>이 압니다 (5번).
     열 수 없는 창(새 오늘 화면을 껐거나 아침 점검이 없는 판)은 단추를 안 세웁니다(can). */
  var ACT = {
    am: function () { return typeof g.amV2Open === 'function' ? g.amV2Open : null; },
    night: function () { return g.HOME_V2 && typeof g.HOME_V2.night === 'function' ? g.HOME_V2.night : null; },
    wk: function () { return open; }
  };
  function can(k) { return !!(ACT[k] && T(ACT[k], null)); }
  function act(k) { var f = can(k) ? ACT[k]() : null; if (f) { try { f(); } catch (e) {} } }

  /* 새 오늘 화면 인사 줄 단추 — 도착했는데 안 열어 봤으면 빨간 점 */
  function btnHtml() {
    return '<button type="button" class="mebtn wkr-b" onclick="wkrOpen()" aria-label="주간 보고서' + (unread() ? ' — 새로 왔어요' : '') + '" style="position:relative">📅' +
      (unread() ? '<i style="position:absolute;right:6px;top:6px;width:10px;height:10px;border-radius:50%;background:#F04452;border:2px solid #fff"></i>' : '') + '</button>';
  }

  g.WKREP = { open: open, close: close, can: can, act: act, stat: stat, text: text, teamText: teamText, wsOf: wsOf, arrivedOff: arrivedOff, unread: unread, btnHtml: btnHtml, NOTE_K: NOTE_K, SEEN_K: SEEN_K };
  /* onclick 이 부르는 이름 — 점(.) 없는 함수 */
  g.wkrOpen = open;
  g.wkrClose = close;
  g.wkrOff = setOff;
  g.wkrTab = setTab;
  g.wkrWho = who;
  g.wkrCopy = copy;
  g.wkrShare = share;
  g.wkrTeamCopy = teamCopy;
  g.wkrNote = noteSet;
  g.wkrAct = act;
  /* 알람이 연 주소(#wkrep) — 창은 잠깐 뒤에 열고, 첫 화면은 오늘('home')로 (index.html bootTab · almGoListen) */
  g.wkrGo = function () { setTimeout(function () { try { open(); } catch (e) {} }, 400); return 'home'; };
})(window);
