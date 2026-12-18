/* ═══════════════════════════════════════════════════════════════════
   team-care.js — 💛 <b>팀원 누적 숫자로 격려 + 오늘 할 일</b> (판 X1034)

   사장님 말씀 (2026-12-18) 「팀원의 그동안 누적된 데이터로 격려 + 오늘 해야 될 것들을 개별적으로 알려 주고,
   그걸 팀별로 정리해 두는 것이 제일 중요」 → 시안(코드\팀관리_시안) 「응, 이대로」.

   ── 이 파일이 하는 일 ─────────────────────────────────────────────
     ① 규칙(RULE) — 숫자 몇 개만 보고 상태 · 격려 한 줄 · 오늘 할 일 2~3개를 고릅니다. <b>지어내지 않습니다.</b>
          🔥 오르는 중 = 이번 주 통화 ≥ 지난 3주 평균 × 1.5 (그리고 5통 이상)
          🎉 계약 축하 = 이번 달 계약 있음
          ✅ 꾸준     = 이번 주 통화 있음
          🌱 새내기   = 입사 30일 안
          💤 쉬는 중   = 마지막 통화 14일 넘음(30일 넘으면 「지점장 직접 전화」) — 새내기는 💤 로 안 셈
          계약은 있는데 통화 기록이 없으면 → 「만난 분 3분 기록」
        못 읽은 숫자는 null → 화면에 「…」 (0 으로 안 적음).
     ② 읽기 — 지점장 화면(☀️ 팀 아침 점검 · am-v2.js)이 부르는 load(ids) 와 팀원 홈 칸이 부르는 mine().
          calls(created_by · call_at · appointment_at · db_id) · monthly_perf(owner_id · period · act_case) ·
          profiles(created_at) · apex_todo_requests(kind 'nudge' · 오늘 것) · org_members(phone — 팀원 번호, 「📞 직접 전화」).
          1분에 한 번 · 새 표 · 새 정책 없음(권한은 있던 RLS 그대로 — migration_92 · 93).
     ③ 쓰기 — 둘뿐: 「💬 이 글 보내기 · 🎉 칭찬」 = apex_todo_requests insert(kind 'nudge' · 하루 한 사람 한 번) ·
          팀원의 [✅ 했어요][🙋 도와주세요] = 자기에게 온 nudge 의 status · reply 만.
     ④ 팀원 홈 — 「🎯 오늘의 미션」 맨 위 한 칸(home-v2.js misHtml 이 TEAM_CARE.mineHtml() 을 부름).
          오늘 받은 한마디가 있으면 그 글 · 없으면 내 숫자로 같은 규칙이 고른 격려 + 할 일.
   고객 이름 · 번호는 한 글자도 안 씁니다(숫자만). 점검: scripts/check-teamcare.js
   ═══════════════════════════════════════════════════════════════════ */
(function (g) {
  'use strict';
  var KST = 9 * 3600 * 1000, DAY = 86400000;

  /* ── 날짜 (KST) ── */
  function dayStart(now) { return Math.floor((now + KST) / DAY) * DAY - KST; }
  function weekStart(now) { var d0 = dayStart(now), wd = new Date(d0 + KST).getUTCDay(); return d0 - ((wd + 6) % 7) * DAY; }   /* 월요일 */
  function kDay(ms) { return new Date(ms + KST).toISOString().slice(0, 10); }
  function md(ms) { var s = kDay(ms); return (+s.slice(5, 7)) + '/' + (+s.slice(8, 10)); }
  function ymOf(now) { return kDay(now).slice(0, 7); }

  /* ── ① 한 사람의 숫자 — 못 읽은 것은 null ── */
  function stat(calls, perf, createdAt, now) {
    var s = { wk: null, avg3: null, ap28: null, mc: null, cum: null, last: null, lastDays: null, prev: null, join: null, dayCalls: null };
    if (calls) {
      var w0 = weekStart(now), p0 = w0 - 21 * DAY, a0 = now - 28 * DAY, wk = 0, pv = 0, ap = 0, last = null, dbs = {}, nDb = 0;
      calls.forEach(function (c) {
        var t = c && c.call_at ? Date.parse(c.call_at) : NaN; if (isNaN(t) || t > now) return;
        if (t >= w0) wk++; else if (t >= p0) pv++;
        if (t >= a0 && c.appointment_at) ap++;   /* 지난 28일 동안 잡은 약속 */
        if (last === null || t > last) last = t;
        if (c.db_id && !dbs[c.db_id]) { dbs[c.db_id] = 1; nDb++; }
      });
      s.wk = wk; s.avg3 = Math.round(pv / 3 * 10) / 10; s.ap28 = ap; s.prev = nDb; s.last = last;
      s.lastDays = last === null ? null : Math.round((dayStart(now) - dayStart(last)) / DAY);
      var days = Math.min(5, Math.floor((dayStart(now) - w0) / DAY) + 1);   /* 이번 주 며칠째(평일 기준 최대 5) */
      s.dayCalls = days > 0 ? Math.round(wk / days) : 0;
    }
    if (perf) {
      var ym = ymOf(now), mc = 0, cum = 0;
      perf.forEach(function (r) { if (!r) return; var n = +r.act_case || 0; cum += n; if (String(r.period || '') === ym) mc += n; });
      s.mc = mc; s.cum = cum;
    }
    if (createdAt) { var c0 = Date.parse(createdAt); if (!isNaN(c0)) s.join = Math.round((dayStart(now) - dayStart(c0)) / DAY) + 1; }
    return s;
  }
  /* 상태 — 여럿 겹칠 수 있음(칸 위 숫자도 겹쳐 셈) · 순서 = 칩 순서 */
  var ST = {
    up: ['🔥', '오르는 중', 'up'], win: ['🎉', '계약', 'gold'], ok: ['✅', '꾸준', 'ok'], nw: ['🌱', '새내기', 'new'], rest: ['💤', '쉬는 중', 'rest']
  };
  var ST_ORDER = ['up', 'win', 'ok', 'nw', 'rest'];
  function isUp(s) { return s.wk != null && s.wk >= 5 && s.wk >= s.avg3 * 1.5; }
  function states(s) {
    var o = [];
    if (isUp(s)) o.push('up');
    if (s.mc) o.push('win');
    if (s.wk) o.push('ok');
    var nw = s.join != null && s.join <= 30;
    if (nw) o.push('nw');
    if (!nw && s.wk === 0 && (s.lastDays == null ? s.last === null && s.wk != null : s.lastDays > 14)) o.push('rest');
    return o;
  }
  function chipOf(k, s) {
    var d = ST[k], t = d[1];
    if (k === 'win') t = '계약 ' + s.mc + '건';
    if (k === 'rest') t = s.lastDays == null ? '통화 기록 없음' : s.lastDays >= 60 ? Math.floor(s.lastDays / 30) + '달 쉼' : s.lastDays + '일 쉼';
    return { k: k, e: d[0], t: t, c: d[2] };
  }
  function times(s) {
    if (!s.avg3) return null;
    var r = s.wk / s.avg3; return r >= 2 ? Math.floor(r) + '배' : (Math.round(r * 10) / 10) + '배';
  }
  /* 격려 한 줄 + 오늘 할 일 — ctx = { lead: '팀장 이름', best: 팀에서 이번 달 계약 제일 많음 } */
  function say(s, ctx) {
    ctx = ctx || {};
    if (s.wk == null) return null;   /* 통화를 못 읽음 — 지어내지 않음 */
    var st = states(s), has = function (k) { return st.indexOf(k) >= 0; }, lead = ctx.lead ? ctx.lead + ' 팀장' : '팀장님';
    var noRec = !!s.mc && s.wk === 0 && (s.lastDays == null || s.lastDays > 7);   /* 계약은 있는데 통화 기록이 없음 */
    var c = '', todo = [], call = false;
    if (has('up')) {
      c = '이번 주 ' + s.wk + '통 — ' + (times(s) ? '지난 3주 평균의 ' + times(s) + '예요.' : '지난 3주엔 없던 흐름이에요.') + (s.ap28 ? ' 약속 ' + s.ap28 + '건까지 왔어요.' : '') + ' 지금 흐름 그대로 가면 돼요!';
      todo.push(s.ap28 ? '약속 ' + s.ap28 + '건 — 다음 만남 날짜 하나 잡기' : '통화하신 분 중 1분께 약속 잡기');
      if (s.mc) todo.push('이번 달 계약 ' + s.mc + '분 중 1분께 소개 부탁하기');
      todo.push('오늘도 ' + Math.max(3, s.dayCalls || 0) + '통 이어 가기');
    } else if (noRec) {
      c = '이번 달 계약 ' + s.mc + '건' + (ctx.best ? ' — 팀에서 제일 많아요!' : '') + ' 🎉 만나신 분들이 CRM 에 안 남아 있어서, 기록만 붙으면 더 크게 도와 드릴 수 있어요.';
      todo.push('이번 주 만난 분 3분만 CRM 에 한 줄씩 적기', '계약 ' + s.mc + '분 증권 전달 날짜 적어 두기');
    } else if (has('rest')) {
      var far = s.lastDays == null || s.lastDays > 30;
      c = s.mc ? '이번 달에도 계약 ' + s.mc + '건 지켜 냈어요. ' + (s.prev ? '예전에 통화한 분이 ' + s.prev + '분이나 있어요 — 안부부터 가볍게 시작해요.' : '오늘 한 분께 안부부터 가볍게 시작해요.')
        : far ? '다시 시작하는 하루가 제일 중요해요. 오늘은 숫자 말고 한 사람만요.'
          : (s.prev ? '예전에 통화한 분이 ' + s.prev + '분 있어요 — 안부 한 통부터 가볍게 시작해요.' : '오늘 한 분께 안부 한 통부터 가볍게 시작해요.');
      if (far && !s.mc) todo.push('아는 분 1명에게 안부 카톡');
      else todo.push(s.prev ? '예전 통화 ' + s.prev + '분 중 3분께 안부 전화' : '아는 분 1명에게 안부 카톡');
      if (far) { todo.push('👉 지점장이 먼저 전화 (글보다 목소리)'); call = true; }
      else todo.push(lead + '과 10분 이야기');
    } else if (has('win')) {
      c = '이번 달 계약 ' + s.mc + '건' + (ctx.best ? ' — 팀에서 제일 많아요!' : '') + ' 축하해요 🎉 ' + (s.wk ? '이번 주 ' + s.wk + '통 하신 흐름이 이어지고 있어요.' : '이 흐름 그대로 가요.');
      todo.push('계약 ' + s.mc + '분 증권 전달 날짜 적어 두기', '계약 ' + s.mc + '분 중 1분께 소개 부탁하기');
    } else if (has('ok')) {
      c = '이번 주 ' + s.wk + '통 지켜 냈어요' + (s.ap28 ? ' · 약속 ' + s.ap28 + '건' : '') + '. 하나만 더 해 봐요!';
      todo.push(s.ap28 ? '약속 ' + s.ap28 + '건 — 만남 전에 고객 창 한 번 보기' : '통화하신 분 중 1분께 약속 잡기', '오늘 1통만 더 하기');
    } else if (has('nw')) {
      c = '입사 ' + s.join + '일째 — 첫 통화 1통이면 충분해요. 천천히 같이 가요 🌱';
      todo.push('첫 통화 1통', '교육 한 꼭지 듣기');
    } else {
      c = '마지막 통화가 ' + s.lastDays + '일 전이에요 — 이번 주 첫 통화 한 통으로 다시 흐름 만들어요.';
      todo.push('이번 주 첫 통화 1통', s.prev ? '예전 통화 ' + s.prev + '분 중 1분께 안부' : '아는 분 1명에게 안부 카톡');
    }
    if (has('nw') && !has('up') && todo.indexOf('교육 한 꼭지 듣기') < 0 && todo.length < 3) todo.push('교육 한 꼭지 듣기');
    return { cheer: c, todo: todo.slice(0, 3), call: call, st: st };
  }
  function nudgeText(sy) { return sy ? (sy.cheer + '\n' + sy.todo.map(function (t) { return '☐ ' + t; }).join('\n')).slice(0, 400) : ''; }
  var PRAISE = ['오늘도 한 걸음 내디딘 거 봤어요 👏 정말 멋져요!', '꾸준히 해 주는 모습이 팀에 큰 힘이 돼요 💪', '이번 주 정말 애썼어요. 고마워요 🙏'];
  function praiseText(s, i) {
    var p = PRAISE[(i || 0) % PRAISE.length], n = [];
    if (s && s.wk) n.push('이번 주 ' + s.wk + '통');
    if (s && s.mc) n.push('이번 달 계약 ' + s.mc + '건');
    return (n.length ? n.join(' · ') + ' — ' : '') + p;
  }
  /* 팀 한 덩이 — 칸 · 검은 띠 숫자(못 읽은 것은 null) */
  function teamSum(list) {
    var o = { n: list.length, wk: 0, ap: 0, mc: 0, cum: 0, st: { up: 0, win: 0, ok: 0, nw: 0, rest: 0 } }, okC = true, okP = true;
    list.forEach(function (x) {
      var s = x.s || {};
      if (s.wk == null) okC = false; else { o.wk += s.wk; o.ap += s.ap28; }
      if (s.mc == null) okP = false; else { o.mc += s.mc; o.cum += s.cum; }
      states(s).forEach(function (k) { o.st[k]++; });
    });
    if (!okC) { o.wk = null; o.ap = null; }
    if (!okP) { o.mc = null; o.cum = null; }
    return o;
  }
  function rank(s) { var st = states(s); for (var i = 0; i < ST_ORDER.length; i++) if (st.indexOf(ST_ORDER[i]) >= 0) return ST_ORDER[i] === 'rest' ? 9 : i; return 5; }
  var RULE = { stat: stat, states: states, chipOf: chipOf, say: say, nudgeText: nudgeText, praiseText: praiseText, teamSum: teamSum, rank: rank, ST: ST, ST_ORDER: ST_ORDER, dayStart: dayStart, weekStart: weekStart, kDay: kDay, md: md, ymOf: ymOf };
  if (typeof module !== 'undefined' && module.exports && !g.document) { module.exports = RULE; return; }

  /* ── ② 읽기 ─────────────────────────────────────────────────────── */
  function T(fn, d) { try { var v = fn(); return v == null ? d : v; } catch (e) { return d; } }
  function E(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sb() { return T(function () { return g.osClient(); }, null); }
  function myId() { return T(function () { return g.OS.profile.id; }, '') || T(function () { return g.arMyId(); }, ''); }
  function q(p) { return p.then(function (r) { return r; }, function (e) { return { error: e || { message: '실패' } }; }); }
  function pageAll(c, tbl, cols, ids, key, order) {
    if (typeof g.arAll === 'function') return g.arAll(c, tbl, cols, order, function (x) { return x.in(key, ids); }, 20000);
    return q(c.from(tbl).select(cols).in(key, ids).limit(20000));
  }
  /* 지점장 화면 — ids(우리 팀원)만 · D = { at, key, busy, ok, calls:{id:[…]}|null, perf:{id:[…]}|null, join:{id:at}, nudge:{id:{status,reply}}, tel:{id:'010…'} } */
  var D = { at: 0, key: '', busy: false, ok: false, calls: null, perf: null, join: {}, nudge: {}, tel: {}, err: '' };
  function group(rows, key) { var o = {}; (rows || []).forEach(function (r) { if (r && r[key]) (o[r[key]] = o[r[key]] || []).push(r); }); return o; }
  function load(ids, done, force) {
    var c = sb(); ids = (ids || []).filter(Boolean);
    var key = ids.slice().sort().join(',');
    if (!c || !ids.length) return;
    if (D.busy || (!force && D.key === key && D.at && Date.now() - D.at < 60000)) return;
    D.busy = true; D.at = Date.now(); D.key = key;
    var d0 = new Date(dayStart(Date.now())).toISOString();
    Promise.all([
      pageAll(c, 'calls', 'created_by,call_at,appointment_at,db_id', ids, 'created_by', ['-call_at', 'created_by']),
      q(c.from('monthly_perf').select('owner_id,period,act_case').in('owner_id', ids)),
      q(c.from('profiles').select('id,created_at').in('id', ids)),
      q(c.from('apex_todo_requests').select('to_user,status,reply,created_at').eq('kind', 'nudge').gte('created_at', d0).in('to_user', ids)),
      q(c.from('org_members').select('member_id,phone').in('member_id', ids))
    ]).then(function (r) {
      D.busy = false; D.ok = true;
      D.calls = r[0] && !r[0].error ? group(r[0].data, 'created_by') : null;
      D.perf = r[1] && !r[1].error ? group(r[1].data, 'owner_id') : null;
      D.join = {}; if (r[2] && !r[2].error) (r[2].data || []).forEach(function (p) { if (p) D.join[p.id] = p.created_at; });
      if (r[3] && !r[3].error) { var nd = {}; (r[3].data || []).forEach(function (x) { if (x && x.to_user) nd[x.to_user] = x; }); Object.keys(D.nudge).forEach(function (k) { if (D.nudge[k] && D.nudge[k].mine && !nd[k]) nd[k] = D.nudge[k]; }); D.nudge = nd; }
      D.tel = {}; if (r[4] && !r[4].error) (r[4].data || []).forEach(function (x) { if (x && x.member_id && x.phone) D.tel[x.member_id] = String(x.phone); });
      if (typeof done === 'function') T(function () { done(); return 0; }, 0);
    }, function () { D.busy = false; D.ok = true; if (typeof done === 'function') T(function () { done(); return 0; }, 0); });
  }
  /* 한 사람 — am-v2 가 카드를 그릴 때 */
  function person(id, ctx) {
    var calls = D.ok ? (D.calls ? (D.calls[id] || []) : null) : null, perf = D.ok ? (D.perf ? (D.perf[id] || []) : null) : null;
    var s = stat(calls, perf, D.join[id] || null, Date.now());
    return { s: s, say: say(s, ctx), nudge: D.nudge[id] || null, tel: D.tel[id] || '' };
  }
  /* ③ 보내기 — 하루 한 사람 한 번 · 범위(ids) 밖은 안 보냄 */
  function send(id, text, inScope, done) {
    var c = sb(); if (!c || !id || !text || D.nudge[id] || (typeof inScope === 'function' && !inScope(id))) return false;
    D.nudge[id] = { status: 'open', reply: '', mine: true };
    c.from('apex_todo_requests').insert({ to_user: id, text: String(text).slice(0, 400), kind: 'nudge', due: kDay(Date.now()) }).then(function (x) {
      if (x && x.error) { delete D.nudge[id]; T(function () { g.toast('보내지 못했어요 — 잠시 뒤 다시'); return 0; }, 0); }
      else T(function () { g.toast('보냈어요 — 그분 「오늘의 미션」 맨 위에 떠요'); return 0; }, 0);
      if (typeof done === 'function') done();
    }, function () { delete D.nudge[id]; if (typeof done === 'function') done(); });
    return true;
  }

  /* ── ④ 팀원 홈 한 칸 ─────────────────────────────────────────────── */
  var M = { at: 0, busy: false, me: '', ok: false, s: null, rq: null, err: false, sending: false };
  function mineLoad() {
    var c = sb(), me = myId(); if (!c || !me) return;
    if (M.me !== me) { M.me = me; M.ok = false; M.at = 0; M.s = null; M.rq = null; }
    if (M.busy || (M.at && Date.now() - M.at < 60000)) return;
    M.busy = true; M.at = Date.now();
    var d0 = new Date(dayStart(Date.now())).toISOString(), ca = T(function () { return g.OS.profile.created_at; }, null);
    Promise.all([
      pageAll(c, 'calls', 'created_by,call_at,appointment_at,db_id', [me], 'created_by', ['-call_at', 'created_by']),
      q(c.from('monthly_perf').select('owner_id,period,act_case').eq('owner_id', me)),
      q(c.from('apex_todo_requests').select('id,from_name,text,status,reply,created_at').eq('to_user', me).eq('kind', 'nudge').gte('created_at', d0).order('created_at', { ascending: false }).limit(1)),
      ca ? Promise.resolve({ data: [{ created_at: ca }] }) : q(c.from('profiles').select('created_at').eq('id', me).limit(1))
    ]).then(function (r) {
      M.busy = false; M.ok = true;
      var cj = r[3] && !r[3].error && r[3].data && r[3].data[0] ? r[3].data[0].created_at : null;
      M.s = stat(r[0] && !r[0].error ? (r[0].data || []) : null, r[1] && !r[1].error ? (r[1].data || []) : null, cj, Date.now());
      M.rq = r[2] && !r[2].error && r[2].data && r[2].data[0] ? r[2].data[0] : null;
      minePaint();
    }, function () { M.busy = false; M.ok = true; minePaint(); });
  }
  function css() {
    var d = g.document; if (d.getElementById('tcCss')) return;
    var st = d.createElement('style'); st.id = 'tcCss';
    st.textContent = [
      '.tcm{border:2px solid #3182F6;border-radius:14px;padding:11px 12px;background:#F7FBFF;margin:10px 0 6px;font-size:15px;line-height:1.5;word-break:keep-all}',
      '.tcm .k{font-size:13px;font-weight:800;color:#1A56DB;margin-bottom:4px}',
      '.tcm .tx{white-space:pre-wrap;color:#191F28}',
      '.tcm .td{margin-top:4px;color:#333D4B}.tcm .td div::before{content:"☐ ";color:#3182F6}',
      '.tcm .bt{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap}',
      '.tcm .bt button{font:inherit;font-size:14px;font-weight:800;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #D1D6DB;background:#fff;color:#333D4B;cursor:pointer}',
      '.tcm .bt button.p{background:#3182F6;border-color:#3182F6;color:#fff}',
      '.tcm .rp{margin-top:6px;font-size:13px;font-weight:700;color:#0B8A4E}'
    ].join('\n');
    (d.head || d.documentElement).appendChild(st);
  }
  function mineInner() {
    if (M.rq) {
      var r = M.rq, who = String(r.from_name || '').replace(/님$/, ''), lines = String(r.text || '').split('\n');
      var tx = lines.filter(function (l) { return !/^☐ /.test(l); }).join('\n'), td = lines.filter(function (l) { return /^☐ /.test(l); }).map(function (l) { return l.slice(2); });
      var done = r.status === 'done', help = r.reply === '도와주세요';
      return '<div class="k">💛 ' + E(who || '팀장') + ' 팀장님이 오늘 챙긴 것</div><div class="tx">' + E(tx) + '</div>' +
        (td.length ? '<div class="td">' + td.map(function (t) { return '<div>' + E(t) + '</div>'; }).join('') + '</div>' : '') +
        (done ? '<div class="rp">✅ 했어요 — 팀장님께 전해졌어요</div>' : help ? '<div class="rp" style="color:#C2410C">🙋 도와주세요 — 팀장님께 전해졌어요</div>' : '') +
        (done ? '' : '<div class="bt"><button type="button" class="p" onclick="TEAM_CARE.answer(\'done\')"' + (M.sending ? ' disabled' : '') + '>✅ 했어요</button>' +
          (help ? '' : '<button type="button" onclick="TEAM_CARE.answer(\'help\')"' + (M.sending ? ' disabled' : '') + '>🙋 도와주세요</button>') + '</div>');
    }
    var sy = M.s ? say(M.s, {}) : null;
    if (!sy) return '';
    return '<div class="k">💛 내 숫자로 본 오늘 한마디</div><div class="tx">' + E(sy.cheer) + '</div>' +
      '<div class="td">' + sy.todo.filter(function (t) { return !/^👉 지점장/.test(t); }).map(function (t) { return '<div>' + E(t) + '</div>'; }).join('') + '</div>';
  }
  function minePaint() {
    var b = T(function () { return g.document.getElementById('tcMine'); }, null); if (!b) return;
    var h = mineInner(); b.innerHTML = h; b.className = h ? 'tcm' : ''; b.style.display = h ? '' : 'none';
  }
  function mineHtml() {
    if (!myId() || !sb()) return '';
    css(); mineLoad();
    var h = M.ok ? mineInner() : '';
    return '<div id="tcMine" class="' + (h ? 'tcm' : '') + '"' + (h ? '' : ' style="display:none"') + '>' + h + '</div>';
  }
  function answer(k) {
    var c = sb(), r = M.rq; if (!c || !r || M.sending) return;
    var st = k === 'done' ? 'done' : 'open', rp = k === 'done' ? '했어요' : '도와주세요', old = { status: r.status, reply: r.reply };
    M.sending = true; r.status = st; r.reply = rp; minePaint();
    c.from('apex_todo_requests').update({ status: st, reply: rp }).eq('id', r.id).eq('to_user', M.me).then(function (x) {
      M.sending = false; if (x && x.error) { r.status = old.status; r.reply = old.reply; T(function () { g.toast('못 보냈어요 — 잠시 뒤 다시'); return 0; }, 0); }
      minePaint();
    }, function () { M.sending = false; r.status = old.status; r.reply = old.reply; minePaint(); });
  }

  g.TEAM_CARE = { rule: RULE, load: load, person: person, send: send, data: D, mineHtml: mineHtml, answer: answer, _m: M };
})(typeof window !== 'undefined' ? window : this);
