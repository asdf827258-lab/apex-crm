/* ══ 👥 활동 없는 팀원 — <b>세는 규칙 한 곳</b> (판 X725) ═══════════════════
 *
 * 사업단장 말씀 (2026-12-04) — 「EM 한테도 이거 뜨게하고, 애들 활동량도 체크해서 알릴수 있도록 해」.
 * 고른 답: EM = 지점장·팀장들 · 알림 = 위젯 할 일 줄 + 아침 폰 알림.
 *
 * 매일 8시(promise-cron 8:00 판) 서버가
 *   ① EM(leader · branch_manager · master)마다 그 사람이 속한 팀(team_members — 💬 팀원 약속 보고와 같은 갈림)의
 *      팀원(다른 EM 은 빼고) 가운데 <b>7일 통화 0 · 앞으로 7일 약속 0</b> 인 사람을 묶어
 *   ② 그 EM <b>본인 칸</b>(apex_user_kv 「apex_biseo_todos_v1」)에 팀마다 한 줄을 넣고
 *   ③ 아침 조회 알림(MPR.pushFor)에 「👥 활동 없는 팀원 n명」 한 줄을 더합니다.
 *
 * ★ 숫자의 출처는 calls 표 created_by 하나 — 카톡 비서 crm_team.sql 과 같은 셈
 *     통화 = call_at 이 지금부터 7일 안 · 약속 = appointment_at(한국 날짜)이 오늘 ~ 오늘+7
 * ★ 고객 이름은 한 글자도 안 들어갑니다 — 팀원 이름과 숫자만 (3번).
 * ★ 날마다 갈아 끼웁니다 — 칸의 <b>안 끝난 from:'crm'</b> 줄만 지우고 새로 넣습니다. 끝낸 줄 · 다른 줄은 그대로.
 * ★ admin(사업단장)은 뺍니다 — PC 카톡 비서가 아침마다 같은 줄을 이미 넣습니다(겹침).
 * ★ team_members 에 팀이 없는 EM 은 건너뜁니다 — 누구를 맡길지 정해지기 전에 지어내지 않습니다 (1번).
 * ★ 서버(scripts/push-core.js activityRun)가 netlify.toml included_files 로 이 파일을 읽습니다.
 */
(function (root) {
  'use strict';
  var KEY = 'apex_biseo_todos_v1';
  var EM_ROLES = ['leader', 'branch_manager', 'master'];
  /* crm_team.sql 과 같은 빼는 이름 — 시험·관리 계정 */
  var SKIP_NAMES = ['본부장(관리자)', 'AI 상담원', '셀프검증계정', '윤시현', '장다정'];
  var SKIP_ROLES = ['admin', 'owner'];
  var DAYS = 7;
  var NAMES_MAX = 6;          /* 한 줄에 적는 이름 수 — 넘으면 「외 n명」 */
  var BY = 'CRM 서버';

  function kstYmd(ms) {
    var d = new Date((ms == null ? Date.now() : ms) + 9 * 3600 * 1000);
    return d.toISOString().slice(0, 10);
  }
  function addDays(ymd, n) {
    var t = Date.parse(ymd + 'T00:00:00Z') + n * 864e5;
    return new Date(t).toISOString().slice(0, 10);
  }
  function kstDateOf(iso) {
    var t = Date.parse(iso || '');
    return isNaN(t) ? '' : kstYmd(t);
  }

  /* 사람마다 숫자 — {id: {calls, appts}} */
  function counts(calls, today, nowMs) {
    var from = (nowMs == null ? Date.now() : nowMs) - DAYS * 864e5, end = addDays(today, DAYS), out = {};
    (calls || []).forEach(function (c) {
      if (!c || !c.created_by) return;
      var x = out[c.created_by] || (out[c.created_by] = { calls: 0, appts: 0 });
      var ct = Date.parse(c.call_at || '');
      if (!isNaN(ct) && ct >= from) x.calls++;
      var ad = kstDateOf(c.appointment_at);
      if (ad && ad >= today && ad <= end) x.appts++;
    });
    return out;
  }

  /* EM 마다 · 팀마다 한 묶음 — [{emId, emName, teamId, team, none:[이름], has:[{name, calls, appts}]}]
     in: {profiles:[{id,name,role,active}], teams:[{id,name}], members:[{team_id,member_id}], calls:[…], today, nowMs} */
  function plan(inp) {
    inp = inp || {};
    var today = inp.today || kstYmd(inp.nowMs);
    var P = {}, T = {}, inTeam = {}, teamsOf = {};
    (inp.profiles || []).forEach(function (p) { if (p && p.id) P[p.id] = p; });
    (inp.teams || []).forEach(function (t) { if (t && t.id) T[t.id] = t.name || '팀'; });
    (inp.members || []).forEach(function (m) {
      if (!m || !m.team_id || !m.member_id) return;
      (inTeam[m.team_id] = inTeam[m.team_id] || []).push(m.member_id);
      (teamsOf[m.member_id] = teamsOf[m.member_id] || []).push(m.team_id);
    });
    var N = counts(inp.calls, today, inp.nowMs);
    var out = [], skipped = [];
    Object.keys(P).forEach(function (id) {
      var em = P[id];
      if (em.active === false || EM_ROLES.indexOf(em.role) < 0 || SKIP_NAMES.indexOf(em.name) >= 0) return;
      var ts = teamsOf[id] || [];
      if (!ts.length) { skipped.push(em.name || id); return; }
      ts.forEach(function (tid) {
        var none = [], has = [];
        (inTeam[tid] || []).forEach(function (mid) {
          var p = P[mid];
          if (!p || mid === id || p.active === false || SKIP_ROLES.indexOf(p.role) >= 0 || SKIP_NAMES.indexOf(p.name) >= 0) return;
          if (EM_ROLES.indexOf(p.role) >= 0) return;          /* 같은 팀의 다른 EM(지점장·팀장·master)은 팀원으로 안 셈 — 「애들」 활동량 */
          var c = N[mid] || { calls: 0, appts: 0 };
          if (!c.calls && !c.appts) none.push(p.name || '팀원');
          else has.push({ name: p.name || '팀원', calls: c.calls, appts: c.appts });
        });
        none.sort(function (a, b) { return String(a).localeCompare(String(b)); });
        has.sort(function (a, b) { return a.calls + a.appts - b.calls - b.appts || String(a.name).localeCompare(String(b.name)); });
        out.push({ emId: id, emName: em.name || '', teamId: tid, team: T[tid] || '팀', none: none, has: has });
      });
    });
    return { today: today, rows: out, skipped: skipped };
  }

  function namesText(L) {
    return L.slice(0, NAMES_MAX).join(', ') + (L.length > NAMES_MAX ? ' 외 ' + (L.length - NAMES_MAX) + '명' : '');
  }
  /* 한 묶음 → 할 일 한 줄 (활동 없는 사람이 없으면 null) */
  function itemFor(row, today) {
    if (!row || !row.none || !row.none.length) return null;
    var hasTxt = row.has.length
      ? row.has.map(function (h) { return h.name + ' 통화 ' + h.calls + (h.appts ? '·약속 ' + h.appts : ''); }).join(', ')
      : '없음';
    return {
      id: 'act-' + today + '-' + String(row.teamId).replace(/[^A-Za-z0-9]/g, '').slice(0, 8),
      text: '[' + row.team + '] 활동 없는 팀원 ' + row.none.length + '명 챙기기 — ' + namesText(row.none),
      cat: '업무지원', from: 'crm', due: today, time: '', prio: 1,
      who: row.emName, room: '팀 점검',
      src: DAYS + '일 통화 0 · 약속 0 / 통화 있는 사람: ' + hasTxt,
      created: today + 'T08:00', done: false, doneAt: '', by: BY
    };
  }
  /* 칸(JSON 글 또는 객체) + 새 줄들 → 새 칸 객체 · 안 끝난 from:'crm' 줄만 지움 */
  function merge(v, items) {
    var d = v;
    if (typeof v === 'string') { try { d = JSON.parse(v); } catch (e) { return null; } }
    if (d == null) d = {};
    if (typeof d !== 'object' || Array.isArray(d)) return null;
    if (d.todos != null && !Array.isArray(d.todos)) return null;      /* 모르는 모양이면 안 건드림 (1번) */
    var todos = (d.todos || []).filter(function (t) { return !(t && t.from === 'crm' && !t.done); });
    (items || []).forEach(function (it) {
      if (it && !todos.some(function (t) { return t && t.id === it.id; })) todos.push(it);
    });
    var f = {};
    Object.keys(d).forEach(function (k) { f[k] = d[k]; });
    f.todos = todos; if (!Array.isArray(f.inbox)) f.inbox = [];
    f.updated = new Date().toISOString(); f.by = BY;
    return f;
  }
  /* 아침 알림 한 줄 — 그 EM 의 묶음들(팀 둘 이상이면 합침) · 없으면 '' */
  function pushLine(rows) {
    var names = [];
    (rows || []).forEach(function (r) { (r.none || []).forEach(function (n) { if (names.indexOf(n) < 0) names.push(n); }); });
    if (!names.length) return '';
    return '👥 활동 없는 팀원 ' + names.length + '명(' + DAYS + '일 통화·약속 0) — ' + namesText(names);
  }

  var API = {
    KEY: KEY, EM_ROLES: EM_ROLES, SKIP_NAMES: SKIP_NAMES, DAYS: DAYS, NAMES_MAX: NAMES_MAX, BY: BY,
    kstYmd: kstYmd, counts: counts, plan: plan, itemFor: itemFor, merge: merge, pushLine: pushLine
  };
  if (typeof module === 'object' && module.exports) module.exports = API;
  else root.ACT = API;
})(typeof window !== 'undefined' ? window : this);
