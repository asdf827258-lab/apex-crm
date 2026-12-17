/* ═══════════════════════════════════════════════════════════════════
   team-board.js — 📊 <b>팀 관리판</b> (판 X1027)

   사업단장 말씀 (2026-12-18) 「CRM카드 PR올라오면 머지해줘 그리고, 각 리더들이, 또는 내가
   전체적인 관리할수 있도록도 시스템 짜줘」

   ── 누가 무엇을 ─────────────────────────────────────────────────
     · 단장님(admin · owner) — 전 지점(팀 소속표 team_members 의 팀마다 · 소속이 없는 분은 「팀 미지정」).
     · 지점장 · 팀장(leader · branch_manager) — <b>우리 팀만</b>: 팀 소속표에서 나와 같은 팀
       (CRM 팀원 실적 권한 is_my_teammate 와 같은 갈림 · ☀ 오늘의 한 걸음 지점장 칸과 같은 teamOf).
       ⚠ 서버 권한(can_see_perf · calls)은 지점장에게 더 넓게 열려 있는 곳이 있어 <b>화면에서 한 번 더 거릅니다</b> —
         받은 줄 가운데 우리 팀원 것만 셈 · 보내기 단추도 우리 팀원에게만.
     · 들어오는 길 — 「☀ 오늘의 한 걸음」 카드의 「📊 팀 관리판」 단추(TBD.open) 하나.

   ── 한 사람 한 줄 (숫자만 · 고객 이름 0) ─────────────────────────
     사다리 칸(① 기록 ② 통화 3 ③ 약속 ④ 만남 ⑤ 계약 ⑥ 목표% — today-step.js 의 ladder 그대로 · 두 벌 금지) ·
     이번 주 통화 · 약속 · 이번 달 계약 건 · 보험료(monthly_perf act_case · act_prem / goal_prem) ·
     오늘 한마디(✅ · 🙏 · 아직 · 안 보냄 — apex_todo_requests kind 'nudge' 오늘 것) · 마지막 통화일(30일 안).
     맨 위: 팀마다 사다리 칸별 인원 · 오늘 한마디 ✅/🙏/아직 · 7일 통화 0 인 사람 수.
     차례: 막힌 사람 먼저(사다리 낮음 → 답 없음 → 이름).
     단추: 💬 한마디(직접 적기) · 🎉 칭찬(미리 적힌 문장) — 둘 다 그 사람에게 kind 'nudge' 한 줄.

   ── 지킬 것 ──
     · 새 표 · 새 저장 자리 없음 — 쓰는 것은 apex_todo_requests insert 하나. localStorage 안 씀.
     · 실적을 못 읽은 분(서버 권한)은 「—」 · 숫자를 지어내지 않음.
   ═══════════════════════════════════════════════════════════════════ */
(function (g) {
  'use strict';
  var KST = 9 * 3600 * 1000, DAY = 86400000;
  var BOSS = ['admin', 'owner'], LEADS = ['leader', 'branch_manager'];
  var SKIP_NAMES = ['본부장(관리자)', 'AI 상담원', '셀프검증계정'];
  var PRAISE = [
    '오늘도 한 걸음 내디딘 거 봤어요 👏 정말 멋져요!',
    '꾸준히 해 주는 모습이 팀에 큰 힘이 돼요 💪',
    '이번 주 정말 애썼어요. 고마워요 🙏',
    '작은 한 통이 쌓여서 큰 결과가 돼요. 잘하고 있어요 🌱',
    '오늘 하루도 수고 많았어요. 덕분에 든든해요 😊'
  ];
  var STAGE = ['① 기록', '② 통화3', '③ 약속', '④ 만남', '⑤ 계약', '⑥ 목표'];

  function ladderOf() {
    var R = (g.TSTEP && g.TSTEP.rule) || (typeof require === 'function' ? T(function () { return require('./today-step.js'); }, null) : null);
    return R;
  }
  function T(fn, d) { try { var v = fn(); return v == null ? d : v; } catch (e) { return d; } }

  /* ── 규칙 (Node 점검도 같은 함수) ───────────────────────────── */
  /* 누가 보이나 — boss 면 전원, 지점장이면 소속표로 같은 팀. 반환 [{id,name,team}] */
  function scope(me, profiles, tm, teams) {
    var role = me && me.role, boss = BOSS.indexOf(role) >= 0, lead = LEADS.indexOf(role) >= 0;
    if (!boss && !lead) return [];
    var tName = {}, mine = {}, of = {};
    (teams || []).forEach(function (t) { if (t) tName[t.id] = t.name || ''; });
    (tm || []).forEach(function (r) { if (!r) return; (of[r.member_id] = of[r.member_id] || []).push(r.team_id); if (r.member_id === me.id) mine[r.team_id] = 1; });
    return (profiles || []).filter(function (p) {
      if (!p || p.id === me.id || p.active === false || BOSS.indexOf(p.role) >= 0 || SKIP_NAMES.indexOf(p.name) >= 0) return false;
      if (boss) return true;
      return (of[p.id] || []).some(function (t) { return mine[t]; });
    }).map(function (p) {
      var ts = (of[p.id] || []).filter(function (t) { return boss || mine[t]; });
      return { id: p.id, name: p.name || '', role: p.role || '', team: ts.length ? (tName[ts[0]] || '팀') : '팀 미지정' };
    });
  }
  /* 한 사람 한 줄 */
  function rows(people, calls, perf, nudges, now, R) {
    var by = {}, pf = {}, nd = {}, w0 = R.weekStartMs(now), d7 = now - 7 * DAY;
    people.forEach(function (p) { by[p.id] = []; });
    (calls || []).forEach(function (c) { if (c && by[c.created_by]) by[c.created_by].push(c); });
    (perf || []).forEach(function (r) { if (r && r.owner_id in by) pf[r.owner_id] = r; });
    (nudges || []).forEach(function (r) {
      if (!r || !(r.to_user in by)) return;
      var o = nd[r.to_user], R2 = { open: 0, rejected: 1, done: 2 };
      if (!o || R2[r.status] < R2[o]) nd[r.to_user] = r.status;   /* 여럿이면 아직 > 바빠요 > 했어요 */
    });
    return people.map(function (p) {
      var cs = by[p.id], wk = 0, ap = 0, c7 = 0, last = null;
      cs.forEach(function (c) {
        var a = c.call_at ? Date.parse(c.call_at) : NaN, b = c.appointment_at ? Date.parse(c.appointment_at) : NaN;
        if (!isNaN(a) && a <= now) { if (a >= w0) wk++; if (a >= d7) c7++; if (last === null || a > last) last = a; }
        if (!isNaN(b) && b >= w0) ap++;
      });
      var m = pf[p.id] || null, L = R.ladder(cs, m, now);
      var gp = m ? +m.goal_prem || 0 : 0;
      return {
        id: p.id, name: p.name, team: p.team, cur: L.cur, all: L.all,
        wk: wk, ap: ap, c7: c7, last: last === null ? '' : new Date(last + KST).toISOString().slice(5, 10).replace('-', '/'),
        perf: m ? { c: +m.act_case || 0, a: +m.act_prem || 0, g: gp, pct: gp > 0 ? Math.floor((+m.act_prem || 0) / gp * 100) : null } : null,
        nudge: nd[p.id] || 'none'
      };
    }).sort(function (a, b) {
      var sa = a.all ? 9 : a.cur, sb = b.all ? 9 : b.cur;
      var N = { open: 0, rejected: 1, none: 2, done: 3 };
      return (sa - sb) || (N[a.nudge] - N[b.nudge]) || String(a.name).localeCompare(String(b.name));
    });
  }
  /* 맨 위 — 팀마다 */
  function summary(list) {
    var T2 = {}, order = [];
    list.forEach(function (r) {
      var s = T2[r.team];
      if (!s) { s = T2[r.team] = { team: r.team, n: 0, st: [0, 0, 0, 0, 0, 0, 0], done: 0, rej: 0, open: 0, none: 0, idle7: 0 }; order.push(r.team); }
      s.n++; s.st[r.all ? 6 : r.cur]++;
      if (r.nudge === 'done') s.done++; else if (r.nudge === 'rejected') s.rej++; else if (r.nudge === 'open') s.open++; else s.none++;
      if (!r.c7) s.idle7++;
    });
    return order.sort(function (a, b) { return a === '팀 미지정' ? 1 : b === '팀 미지정' ? -1 : a.localeCompare(b); }).map(function (k) { return T2[k]; });
  }
  function praise(now, i) { var n = Math.floor((now + KST) / DAY) + (i || 0); return PRAISE[((n % PRAISE.length) + PRAISE.length) % PRAISE.length]; }
  var RULE = { scope: scope, rows: rows, summary: summary, praise: praise, PRAISE: PRAISE };
  if (typeof module !== 'undefined' && module.exports && !g.document) { module.exports = RULE; return; }

  /* ── 화면 ─────────────────────────────────────────────────────── */
  var S = { busy: false, at: 0, me: '', list: null, people: [], err: '', team: '', openId: '', sent: {}, noPerf: false };
  function el(id) { return g.document.getElementById(id); }
  function E(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sb() { return T(function () { return g.osClient(); }, null); }
  function prof() { return T(function () { return g.OS.profile; }, null); }
  function can(p) { return !!(p && (BOSS.indexOf(p.role) >= 0 || LEADS.indexOf(p.role) >= 0)); }

  function css() {
    var d = g.document; if (d.getElementById('tbdCss')) return;
    var st = d.createElement('style'); st.id = 'tbdCss';
    st.textContent = [
      '#tbd{position:fixed;inset:0;z-index:9000;background:#F2F4F6;overflow:auto;-webkit-overflow-scrolling:touch;color:#191F28;font-size:15px;line-height:1.45;word-break:keep-all}',
      '#tbd *{box-sizing:border-box}',
      '#tbd .w{max-width:760px;margin:0 auto;padding:12px 12px 80px}',
      '#tbd .hd{position:sticky;top:0;z-index:2;background:#F2F4F6;display:flex;justify-content:space-between;align-items:center;padding:6px 0 10px}',
      '#tbd .hd b{font-size:20px;font-weight:800}',
      '#tbd button{font:inherit;border:0;cursor:pointer;border-radius:12px;min-height:44px;padding:0 14px;font-weight:800}',
      '#tbd .x{background:#fff;color:#4E5968}',
      '#tbd .chips{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px}',
      '#tbd .chips button{background:#fff;color:#4E5968;white-space:nowrap;min-height:40px}',
      '#tbd .chips button.on{background:#191F28;color:#fff}',
      '#tbd .sm{background:#fff;border-radius:18px;padding:12px 14px;margin:8px 0}',
      '#tbd .sm .tn{font-size:16px;font-weight:800}',
      '#tbd .bar{display:flex;gap:3px;margin:8px 0 6px}',
      '#tbd .bar span{flex:1;text-align:center;border-radius:8px;background:#F2F4F6;font-size:13px;font-weight:800;color:#4E5968;padding:4px 0}',
      '#tbd .bar span em{display:block;font-style:normal;font-size:11.5px;font-weight:700;color:#8B95A1}',
      '#tbd .bar span.hot{background:#FFF1E6;color:#C2410C}',
      '#tbd .kv{display:flex;gap:6px;flex-wrap:wrap;font-size:14px;font-weight:700;color:#4E5968}',
      '#tbd .kv span{background:#F2F4F6;border-radius:9px;padding:4px 9px}',
      '#tbd .kv span.warn{background:#FFF1E6;color:#C2410C}',
      '#tbd .r{background:#fff;border-radius:16px;padding:12px 14px;margin:8px 0}',
      '#tbd .r .t{display:flex;justify-content:space-between;gap:8px;align-items:baseline}',
      '#tbd .r .nm{font-size:16px;font-weight:800}',
      '#tbd .r .tm{font-size:13px;color:#8B95A1;font-weight:700}',
      '#tbd .r .st{display:inline-block;font-size:13px;font-weight:800;border-radius:8px;padding:2px 8px;background:#EAF1FF;color:#1A56DB}',
      '#tbd .r .st.low{background:#FFF1E6;color:#C2410C}',
      '#tbd .r .st.ok{background:#E7F6EE;color:#0B8A4E}',
      '#tbd .r .nums{font-size:14px;color:#4E5968;margin:6px 0 8px}',
      '#tbd .r .bt{display:flex;gap:8px;flex-wrap:wrap}',
      '#tbd .r .bt .say{background:#EAF1FF;color:#1A56DB}',
      '#tbd .r .bt .yay{background:#E7F6EE;color:#0B8A4E}',
      '#tbd .r input{width:100%;min-height:44px;border:1px solid #D1D6DB;border-radius:12px;padding:0 12px;font-size:15px;font-family:inherit;margin:8px 0}',
      '#tbd .mu{font-size:13px;color:#8B95A1;margin:6px 2px}'
    ].join('\n');
    d.head.appendChild(st);
  }
  function nudgeTx(n) { return n === 'done' ? '✅ 했어요' : n === 'rejected' ? '🙏 바빠요' : n === 'open' ? '⏳ 아직' : '— 안 보냄'; }
  function inner() {
    var p = prof(), h = '<div class="w"><div class="hd"><b>📊 팀 관리판</b><button type="button" class="x" onclick="TBD.close()">✕ 닫기</button></div>';
    if (!S.list) return h + '<div class="mu">' + (S.err ? '읽지 못했어요 — 잠시 뒤 다시 열어 주세요' : '읽는 중이에요') + '</div></div>';
    if (!S.list.length) return h + '<div class="mu">' + (BOSS.indexOf(p && p.role) >= 0 ? '보여 드릴 팀원이 없어요' : '팀 소속표에 우리 팀원이 아직 없어요') + '</div></div>';
    var sm = summary(S.list), teams = sm.map(function (s) { return s.team; });
    if (S.team && teams.indexOf(S.team) < 0) S.team = '';
    if (teams.length > 1) {
      h += '<div class="chips"><button type="button" class="' + (S.team ? '' : 'on') + '" onclick="TBD.team(\'\')">전체 ' + S.list.length + '</button>' +
        teams.map(function (t, i) { return '<button type="button" class="' + (S.team === t ? 'on' : '') + '" onclick="TBD.team(' + i + ')">' + E(t) + '</button>'; }).join('') + '</div>';
    }
    sm.filter(function (s) { return !S.team || s.team === S.team; }).forEach(function (s) {
      h += '<div class="sm"><div class="tn">' + E(s.team) + ' · ' + s.n + '명</div><div class="bar">' +
        STAGE.map(function (t, i) { return '<span class="' + (i < 2 && s.st[i] ? 'hot' : '') + '">' + s.st[i] + '<em>' + t + '</em></span>'; }).join('') +
        '<span>' + s.st[6] + '<em>🎉 다</em></span></div>' +
        '<div class="kv"><span>오늘 한마디 ✅ ' + s.done + ' / 🙏 ' + s.rej + ' / 아직 ' + s.open + '</span><span>안 보냄 ' + s.none + '</span><span class="' + (s.idle7 ? 'warn' : '') + '">7일 통화 0 · ' + s.idle7 + '명</span></div></div>';
    });
    if (S.noPerf) h += '<div class="mu">실적 숫자는 서버 권한이 열린 분만 보여요(「—」 = 못 읽음, 0 이 아님)</div>';
    S.list.filter(function (r) { return !S.team || r.team === S.team; }).forEach(function (r) {
      var st = r.all ? '<span class="st ok">🎉 여섯 칸 다</span>' : '<span class="st' + (r.cur <= 1 ? ' low' : '') + '">' + STAGE[r.cur] + '</span>';
      var pf = r.perf ? '계약 ' + r.perf.c + '건 · ' + r.perf.a + '만' + (r.perf.g ? ' / ' + r.perf.g + '만 (' + r.perf.pct + '%)' : ' · 목표 없음') : '실적 —';
      h += '<div class="r"><div class="t"><span class="nm">' + E(r.name) + '</span><span class="tm">' + E(r.team) + '</span></div>' +
        '<div style="margin-top:4px">' + st + '</div>' +
        '<div class="nums">이번 주 통화 ' + r.wk + ' · 약속 ' + r.ap + ' · ' + pf + '<br>오늘 한마디 ' + nudgeTx(S.sent[r.id] || r.nudge) + ' · 마지막 통화 ' + (r.last || '30일 넘음') + '</div>';
      if (S.openId === r.id) {
        h += '<input id="tbdTx" maxlength="120" placeholder="' + E(r.name) + '님께 한마디">' +
          '<div class="bt"><button type="button" class="say" onclick="TBD.say(\'' + E(r.id) + '\',1)">보내기</button><button type="button" class="x" onclick="TBD.say(\'\')">취소</button></div>';
      } else {
        h += '<div class="bt"><button type="button" class="say" onclick="TBD.say(\'' + E(r.id) + '\')">💬 한마디</button><button type="button" class="yay" onclick="TBD.yay(\'' + E(r.id) + '\')">🎉 칭찬</button></div>';
      }
      h += '</div>';
    });
    return h + '<div class="mu">숫자만 보여요 · 고객 이름 없음 · 한마디는 CRM 첫 화면 카드로만 가요(고객에게는 안 가요)</div></div>';
  }
  function paint() { var b = el('tbd'); if (b) { try { b.innerHTML = inner(); } catch (e) {} } }
  function load(force) {
    var c = sb(), p = prof(), R = ladderOf(); if (!c || !can(p) || !R) return;
    if (S.me !== p.id) { S.me = p.id; S.list = null; S.at = 0; S.sent = {}; }
    if (S.busy || (!force && S.at && Date.now() - S.at < 60000)) return;
    S.busy = true; S.at = Date.now(); S.err = '';
    var now = Date.now(), d0 = new Date(R.dayStartMs(now)).toISOString();
    var since = new Date(Math.min(R.weekStartMs(now), now - 30 * DAY)).toISOString(), w0 = new Date(R.weekStartMs(now)).toISOString();
    var ym = T(function () { return g.pfYm(); }, '') || new Date(now + KST).toISOString().slice(0, 7);
    Promise.all([
      c.from('profiles').select('id,name,role,active'),
      c.from('team_members').select('team_id,member_id'),
      c.from('teams').select('id,name')
    ]).then(function (r0) {
      if (r0.some(function (x) { return !x || x.error; })) throw new Error('x');
      var people = scope(p, r0[0].data, r0[1].data, r0[2].data), ids = people.map(function (x) { return x.id; });
      S.people = people;
      if (!ids.length) return [people, [], [], []];
      return Promise.all([
        c.from('calls').select('created_by,call_at,appointment_at').in('created_by', ids).or('call_at.gte.' + since + ',appointment_at.gte.' + w0).limit(20000),
        c.from('monthly_perf').select('owner_id,act_case,act_prem,goal_case,goal_prem').eq('period', ym).in('owner_id', ids),
        c.from('apex_todo_requests').select('to_user,status').eq('kind', 'nudge').gte('created_at', d0).in('to_user', ids).limit(2000)
      ]).then(function (r1) {
        if (r1[0] && r1[0].error) throw new Error('x');
        return [people, (r1[0] && r1[0].data) || [], (r1[1] && !r1[1].error && r1[1].data) || [], (r1[2] && !r1[2].error && r1[2].data) || []];
      });
    }).then(function (z) {
      S.busy = false;
      S.list = rows(z[0], z[1], z[2], z[3], Date.now(), R);
      S.noPerf = S.list.some(function (r) { return !r.perf; });
      paint();
    }, function () { S.busy = false; S.err = 'x'; S.list = null; paint(); });
  }
  function inScope(id) { return S.people.some(function (x) { return x.id === id; }); }
  function send(id, tx) {
    var c = sb(), p = prof(); if (!c || !can(p) || !inScope(id) || !tx) return;   /* 우리 팀원에게만 */
    var R = ladderOf();
    S.sent[id] = 'open'; S.openId = ''; paint();
    c.from('apex_todo_requests').insert({ to_user: id, text: tx.slice(0, 120), kind: 'nudge', due: R.kDay(Date.now()) }).then(function (x) {
      if (x && x.error) { delete S.sent[id]; T(function () { g.toast('보내지 못했어요 — 잠시 뒤 다시'); return 0; }, 0); paint(); return; }
      T(function () { g.toast('보냈어요 — 그분 CRM 첫 화면에 떠요'); return 0; }, 0);
    }, function () { delete S.sent[id]; paint(); });
  }
  var API = {
    rule: RULE,
    can: function () { return can(prof()); },
    open: function () {
      var p = prof(); if (!can(p)) return;
      css();
      var b = el('tbd'); if (!b) { b = g.document.createElement('div'); b.id = 'tbd'; g.document.body.appendChild(b); }
      b.style.display = ''; paint(); load();
    },
    close: function () { var b = el('tbd'); if (b) b.style.display = 'none'; },
    team: function (i) { var sm = S.list ? summary(S.list) : []; S.team = i === '' ? '' : ((sm[i] || {}).team || ''); paint(); },
    say: function (id, go) {
      if (!go) { S.openId = id || ''; paint(); if (id) T(function () { el('tbdTx').focus(); return 0; }, 0); return; }
      var tx = T(function () { return el('tbdTx').value; }, '').replace(/^\s+|\s+$/g, '');
      if (!tx) { T(function () { el('tbdTx').focus(); return 0; }, 0); return; }
      send(id, tx);
    },
    yay: function (id) { var i = S.list ? S.list.map(function (r) { return r.id; }).indexOf(id) : 0; send(id, praise(Date.now(), i)); }
  };
  g.TBD = API;
})(typeof window !== 'undefined' ? window : this);
