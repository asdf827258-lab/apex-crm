/* ══ 📋 내 할 일 알람 — <b>세는 규칙 한 곳</b> (판 X614) ═══════════════════
 *
 * 사업단장 말씀 (2026-11-29) — 「어떻게 내게 스케줄을 관리하고 공유하고 알림을 띄울지 해결해봐」.
 * 개인 할 일은 「📋 APEX 할 일」 앱(apex-hb-todo · CRM 아이디)이 apex_user_kv 의
 * 「apex_biseo_todos_v1」 한 칸(JSON 글)에 적습니다. 이제까지 알림은 PC 의 카톡 비서가
 * 보내서 <b>PC 가 꺼지면 안 왔습니다</b>. 이 파일로 CRM 서버(promise-cron)가 직접 보냅니다.
 *
 * ★ 서버(scripts/push-core.js todoPush)가 netlify.toml included_files 로 이 파일을 읽습니다.
 *   할 일 앱도 <script src="https://apex-os-yunpro.netlify.app/app/todo-rule.js"> 로 같은 파일을
 *   읽을 수 있게 브라우저에서도 돕니다(window.TDR). 「늦음」·「오늘」 을 다른 데 다시 적지 마십시오 —
 *   두 벌이 되는 순간 앱 화면과 폰 알람이 <b>다른 수</b>를 말합니다 (5번).
 *
 * ★ 판정 — 할 일 앱 화면의 묶음과 같습니다.
 *     done   끝냄
 *     late   마감(due)이 오늘보다 앞 — 「늦음」. <b>끝낼 때까지 계속 오늘 것으로 셉니다</b>
 *     today  마감이 오늘 · 또는 날짜 없이 중요(prio 1)
 *     open   그 밖 (아직 여유 · 날짜 없음)
 *   「오늘 할 일」 = late + today.
 *
 * ★ 알람 (본인 폰에만 · push_subs.owner_id = 칸 주인)
 *     8시          📋 오늘 할 일 N · 늦음 M  — 칸(업무지원 · 행정 · 개인)마다 앞 두 줄
 *     12시 · 17시  📋 남은 할 일 N · 늦음 M  — 남은 게 있을 때만(다 끝냈으면 안 울림)
 *     시각 있는 일  ⏰ 30분 전               — promise-cron 이 30분마다 깨어나 30~59분 뒤 일을 봄
 *   지점장 · 대표 보고에는 <b>안 들어갑니다</b> — 개인 할 일입니다.
 *
 * ★ 잠긴 화면에 뜹니다 — 전화번호 · 「○○님」 앞 이름은 MPR(promise-rule.js)의 가리기로 가립니다 (3번).
 * ★ 못 읽으면(JSON 이 깨짐 · todos 가 목록이 아님) <b>null</b> — 숫자를 지어내지 않고 안 보냅니다 (1번).
 * ★ 날짜는 <b>한국 시각</b>으로 셉니다.
 */
(function (root) {
  'use strict';

  var KEY = 'apex_biseo_todos_v1';       /* apex_user_kv.k — 할 일 앱 · 카톡 비서와 같은 칸 */
  var MEM_H = [8, 12, 17];               /* 본인 알람 시각(한국 시각) — 팀원 약속과 같은 판 */
  var SOON_MIN = 30;
  var CATS = ['업무지원', '행정', '개인'];
  var IC = { '업무지원': '🤝', '행정': '🗂', '개인': '🏠' };
  var PER_CAT = 2;                       /* 칸마다 적는 줄 수 — 잠긴 화면에 다 들어가게 */
  var GO = 'https://apex-hb-todo.netlify.app/';
  /* 폰 알람 딱지 — sw.js 는 같은 딱지면 덮어씁니다. 팀원 약속(apex-promise-me · -soon)과 서로 안 지우게 따로 */
  var TAG_ME = 'apex-todo-me';
  var TAG_SOON = 'apex-todo-soon';

  function kstYmd(ms) {
    var d = new Date((ms == null ? Date.now() : ms) + 9 * 3600 * 1000);
    return d.toISOString().slice(0, 10);
  }
  function hmOf(t) {             /* '15:00' · '15:00:00' → 900 · 없으면 -1 */
    var m = /^(\d{1,2}):(\d{2})/.exec(String(t || ''));
    return m ? (+m[1]) * 60 + (+m[2]) : -1;
  }
  function hhmm(n) { return ('0' + Math.floor(n / 60)).slice(-2) + ':' + ('0' + (n % 60)).slice(-2); }
  function ymdOk(s) { return /^\d{4}-\d{2}-\d{2}$/.test(String(s || '')); }
  function daysBetween(a, b) { return Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 864e5); }

  /* 칸의 글(JSON) → {todos:[…]} · 못 읽으면 null */
  function parse(v) {
    var d = v;
    if (typeof v === 'string') { try { d = JSON.parse(v); } catch (e) { return null; } }
    if (!d || typeof d !== 'object' || !Array.isArray(d.todos)) return null;
    return d;
  }

  function state(t, today) {
    today = today || kstYmd();
    if (!t || t.done) return { k: 'done' };
    var due = ymdOk(t.due) ? t.due : '';
    if (due && due < today) return { k: 'late', days: daysBetween(due, today) };
    if (due === today || (!due && +t.prio === 1)) return { k: 'today' };
    return { k: 'open' };
  }
  function mustToday(t, today) { var k = state(t, today).k; return k === 'late' || k === 'today'; }
  function count(todos, today) {
    var c = { must: 0, late: 0, today: 0, open: 0, done: 0 };
    (todos || []).forEach(function (t) { var k = state(t, today).k; c[k]++; if (k === 'late' || k === 'today') c.must++; });
    return c;
  }
  /* 늦은 것 먼저 → 마감 → 시각 → 중요 */
  function sort(L, today) {
    var key = function (t) {
      var s = state(t, today);
      return (s.k === 'late' ? '0' : '1') + (t.due || '9999') + (t.time || '99') + (t.prio || 2) + (t.created || '');
    };
    return L.slice().sort(function (a, b) { return key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0; });
  }
  function catOf(t) { return CATS.indexOf(t && t.cat) >= 0 ? t.cat : '개인'; }

  function M() { try { return root.MPR || (typeof require === 'function' ? require('./promise-rule.js') : null); } catch (e) { return null; } }
  function clean(s, n) {         /* 잠긴 화면 글 — 전화번호 · 「○○님」 앞 이름 가림 */
    var m = M(), t = String(s || '').replace(/\s+/g, ' ').trim();
    if (m && m.maskText) t = m.maskText(t);
    else t = t.replace(/01[016789][-.\s]?\d{3,4}[-.\s]?\d{4}/g, '010-****-****');
    return t.length > n ? t.slice(0, n - 1) + '…' : t;
  }
  function tail(t, today) {
    var s = state(t, today), n = hmOf(t.time);
    if (s.k === 'late') return s.days + '일 늦음';
    if (t.due === today && n >= 0) return hhmm(n);
    return '';
  }

  /* h = 한국 시각(8 · 12 · 17). 오늘 할 일이 없으면 null — 「0건」 알람은 방해입니다. */
  function slotPush(todos, h, today) {
    today = today || kstYmd();
    if (MEM_H.indexOf(h) < 0 || !Array.isArray(todos)) return null;
    var L = sort(todos.filter(function (t) { return mustToday(t, today); }), today);
    if (!L.length) return null;
    var late = L.filter(function (t) { return state(t, today).k === 'late'; }).length;
    var title = (h === MEM_H[0] ? '📋 오늘 할 일 ' : '📋 남은 할 일 ') + L.length + (late ? ' · 늦음 ' + late : '');
    var B = [];
    CATS.forEach(function (c) {
      var C = L.filter(function (t) { return catOf(t) === c; });
      if (!C.length) return;
      var lines = C.slice(0, PER_CAT).map(function (t) { var x = tail(t, today); return clean(t.text, 22) + (x ? '(' + x + ')' : ''); });
      B.push(IC[c] + ' ' + c + ' ' + C.length + ' — ' + lines.join(' · ') + (C.length > PER_CAT ? ' 외 ' + (C.length - PER_CAT) : ''));
    });
    B.push('끝냈으면 할 일 앱에서 ✓ — 다음 알림에서 빠져요');
    return { title: title, body: B.join('\n'), go: GO, tag: TAG_ME, n: L.length, late: late };
  }
  /* nowMin = 깨어난 시각(한국 시각, 하루의 분). 오늘 마감 · 시각이 nowMin+30 ~ nowMin+59 인 일.
     30분마다 깨어나므로 한 일은 <b>한 번만</b> 걸립니다(창이 겹치지 않음). */
  function soonPush(todos, today, nowMin) {
    today = today || kstYmd();
    if (!Array.isArray(todos)) return null;
    var a = nowMin + SOON_MIN, b = a + 30;
    var L = todos.filter(function (t) {
      if (!t || t.done || t.due !== today) return false;
      var n = hmOf(t.time); return n >= a && n < b;
    }).sort(function (x, y) { return hmOf(x.time) - hmOf(y.time); });
    if (!L.length) return null;
    var one = function (t) { return hhmm(hmOf(t.time)) + ' ' + clean(t.text, 30); };
    if (L.length === 1) return { title: '⏰ ' + one(L[0]), body: '30분쯤 뒤예요 · 끝나면 할 일 앱에서 ✓', go: GO, tag: TAG_SOON, n: 1 };
    return { title: '⏰ 곧 할 일 ' + L.length + '건', body: L.map(one).join('\n'), go: GO, tag: TAG_SOON, n: L.length };
  }

  var API = {
    KEY: KEY, MEM_H: MEM_H, SOON_MIN: SOON_MIN, CATS: CATS, PER_CAT: PER_CAT, GO: GO, TAG_ME: TAG_ME, TAG_SOON: TAG_SOON,
    kstYmd: kstYmd, hmOf: hmOf, parse: parse, state: state, mustToday: mustToday, count: count, sort: sort,
    slotPush: slotPush, soonPush: soonPush
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;   /* 서버 */
  root.TDR = API;                                                             /* 브라우저 */
})(typeof globalThis !== 'undefined' ? globalThis : this);
