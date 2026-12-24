/* ═══════════════════════════════════════════════════════════════════
   today-step.js — ☀ <b>오늘의 한 걸음</b> (판 X1150)

   사업단장 말씀 (2026-12-18)
     「응 CRM카드로 그리고 업적까지 독려할수 있도록 작은거 부터 터치할수 있도록
       이제 우리가 만든 시스템으로 오늘에서 해결해주고 독려해줘야만해,
       그리고 오늘의 동기부여 명언까지 !!」
     (앞에서 고름: 「팀원에게 자동으로 보내기」 는 CRM 첫 화면 카드로 — 할 일 앱은 단장님 1명, CRM 은 35명이 씀)

   ── 무엇을 하나 (새 「오늘」 화면 인사 바로 밑 · 로그인한 모든 사람) ──
     ① 오늘의 한 줄 — today-quotes.js 60개를 날짜로 돌림(직접 쓴 응원 · 속담 · 인물 이름 없음).
     ② 💬 받은 한마디 — apex_todo_requests 에서 to_user = 나 · status 'open'(nudge · ask 둘 다).
        「✅ 했어요」 → done · '했어요' / 「🙏 바빠요」 → rejected · '바빠요'(+ 고르면 한 줄).
        누르면 카드에서 빠지고 「고마워요!」 한 줄. ★ 고칠 수 있는 칸은 서버 트리거가 status · reply 로 묶어 둠.
     ③ 📈 작은 것부터 업적 사다리 — 내 것만 · 읽기만:
          ① 오늘 CRM 기록 1건 ② 이번 주 통화 3통 ③ 약속 1건 ④ 만남(약속 시각 지남)
          ⑤ 이번 달 계약 1건 ⑥ 이번 달 목표 100%
        calls(created_by = 나: call_at · appointment_at) · monthly_perf(PF.mine — 「이번 달 목표」 칸이 읽는 그 줄 그대로).
        아직 안 된 첫 칸 하나만 「오늘 한 걸음」 으로 크게 · 지난 칸 ✓ · 앞 칸 흐리게 · 다 채우면 축하 한 줄.
     ④ 지점장 · 팀장(role leader · branch_manager)만 — 우리 팀 오늘 한마디(kind 'nudge' · 오늘 보낸 것):
        보냄 n · ✅ n · 🙏 n · 아직 n + 이름 · 우리 팀원(팀 소속표 team_members 로 같은 팀)에게 한마디 보내기.

   ── 지킬 것 ──
     · 새 표 · 새 저장 자리 없음 — apex_todo_requests 하나만 읽고 씀(나머지는 읽기만). localStorage 도 안 씀.
     · 고객 이름은 한 자도 안 나옴(받는 글은 단장님 · 지점장이 쓴 글, 팀원 이름은 동료 이름).
     · 고객에게는 아무것도 안 감.
     · 서버는 1분에 한 번만(홈을 오갈 때마다 부르지 않음 · 7번).
     · 새 화면(#hv2)이 없으면(예전 화면 · 자동 점검 브라우저) 아무것도 안 그림 — 옛 홈 높이 자를 안 건드림.
   ═══════════════════════════════════════════════════════════════════ */
(function (g) {
  'use strict';
  var KST = 9 * 3600 * 1000, DAY = 86400000;
  var STEPS = [
    { k: 'rec',   e: '✍️', t: 'CRM 기록 1건',      s: '오늘 통화 · 만남 한 줄 남기기' },
    { k: 'call3', e: '📞', t: '이번 주 통화 3통',   s: '월요일부터 센 통화' },
    { k: 'appt',  e: '📅', t: '약속 1건',           s: '이번 주 · 앞으로 잡힌 약속' },
    { k: 'meet',  e: '🤝', t: '만남 1번',           s: '이번 주 약속 시각이 지난 만남' },
    { k: 'ct',    e: '📝', t: '이번 달 계약 1건',   s: '이번 달 목표 칸의 실적 건수' },
    { k: 'goal',  e: '🏆', t: '이번 달 목표 100%',  s: '이번 달 목표 칸의 보험료' }
  ];
  var LEADS = ['leader', 'branch_manager'];
  var SKIP_NAMES = ['본부장(관리자)', 'AI 상담원', '셀프검증계정'];

  /* ── 규칙 (Node 점검도 같은 함수를 부름) ───────────────────────── */
  function dayStartMs(now) { return Math.floor((now + KST) / DAY) * DAY - KST; }
  function weekStartMs(now) {
    var d0 = dayStartMs(now), dow = new Date(d0 + KST).getUTCDay();   /* 0=일 */
    return d0 - ((dow + 6) % 7) * DAY;
  }
  function kDay(ms) { return new Date(ms + KST).toISOString().slice(0, 10); }
  function ts(v) { var t = v ? Date.parse(v) : NaN; return isNaN(t) ? null : t; }
  /* calls: [{call_at, appointment_at}] (내 것만) · mine: monthly_perf 이번 달 내 줄(없으면 {}) · null = 아직 못 읽음 */
  function ladder(calls, mine, now) {
    var d0 = dayStartMs(now), w0 = weekStartMs(now);
    var v = { rec: null, call3: null, appt: null, meet: null, ct: null, goal: null }, pct = null, gp = 0;
    if (calls) {
      var rec = 0, wk = 0, ap = 0, mt = 0;
      calls.forEach(function (c) {
        var a = ts(c && c.call_at), p = ts(c && c.appointment_at);
        if (a !== null && a >= d0 && a <= now) rec++;
        if (a !== null && a >= w0 && a <= now) wk++;
        if (p !== null && p >= w0) ap++;
        if (p !== null && p >= w0 && p <= now) mt++;
      });
      v.rec = rec; v.call3 = wk; v.appt = ap; v.meet = mt;
    }
    if (mine) {
      v.ct = +mine.act_case || 0;
      gp = +mine.goal_prem || 0;
      pct = gp > 0 ? Math.floor((+mine.act_prem || 0) / gp * 100) : null;
      v.goal = pct;
    }
    var need = { rec: 1, call3: 3, appt: 1, meet: 1, ct: 1 };
    var steps = STEPS.map(function (s) {
      var n = v[s.k], done;
      if (s.k === 'goal') done = pct !== null && pct >= 100;
      else done = n !== null && n >= need[s.k];
      return { k: s.k, e: s.e, t: s.t, s: s.s, n: n, need: need[s.k] || 100, done: done, known: s.k === 'goal' ? !!mine : n !== null, noGoal: s.k === 'goal' && !!mine && !(gp > 0) };
    });
    var cur = -1;
    for (var i = 0; i < steps.length; i++) if (!steps[i].done) { cur = i; break; }
    return { steps: steps, cur: cur, all: cur < 0 };
  }
  function quote(now, list) {
    if (!list || !list.length) return '';
    var n = Math.floor((now + KST) / DAY);
    return list[((n % list.length) + list.length) % list.length];
  }
  /* rows: 오늘 보낸 nudge 줄들 · mem: [{id,name}] 우리 팀원 — 팀원에게 간 것만 셈 */
  function leadSum(rows, mem) {
    var ids = {}, by = {};
    (mem || []).forEach(function (m) { ids[m.id] = m.name || ''; });
    var o = { sent: 0, done: 0, rej: 0, open: 0, names: [] };
    (rows || []).forEach(function (r) {
      if (!r || !(r.to_user in ids)) return;
      o.sent++;
      if (r.status === 'done') o.done++; else if (r.status === 'rejected') o.rej++; else o.open++;
      var b = by[r.to_user] || (by[r.to_user] = { nm: ids[r.to_user], st: r.status });
      if (r.status === 'open' || (b.st !== 'open' && r.status === 'rejected')) b.st = r.status;   /* 한 사람에게 여럿이면 아직 > 바빠요 > 했어요 */
    });
    Object.keys(by).forEach(function (k) { o.names.push(by[k]); });
    o.names.sort(function (a, b) { var R = { open: 0, rejected: 1, done: 2 }; return (R[a.st] - R[b.st]) || String(a.nm).localeCompare(String(b.nm)); });
    return o;
  }
  /* 우리 팀 = 팀 소속표(team_members)에서 나와 같은 팀 — CRM 팀원 실적 권한(is_my_teammate)과 같은 갈림.
     ⚠ profiles.team_id 는 소속표와 많이 다릅니다(예: 소속표 건우TEAM 인 팀장이 직원 정보로는 「APEX 직할」) — 그걸 쓰면 남의 팀이 섭니다. */
  function teamOf(profiles, me, tm) {
    var mine = {}, ids = {};
    (tm || []).forEach(function (r) { if (r && r.member_id === me) mine[r.team_id] = 1; });
    (tm || []).forEach(function (r) { if (r && mine[r.team_id]) ids[r.member_id] = 1; });
    return (profiles || []).filter(function (p) {
      return p && ids[p.id] && p.id !== me && p.active !== false && ['admin', 'owner'].indexOf(p.role) < 0 && SKIP_NAMES.indexOf(p.name) < 0;
    }).map(function (p) { return { id: p.id, name: p.name || '' }; })
      .sort(function (a, b) { return String(a.name).localeCompare(String(b.name)); });
  }
  var RULE = { STEPS: STEPS, ladder: ladder, quote: quote, leadSum: leadSum, teamOf: teamOf, dayStartMs: dayStartMs, weekStartMs: weekStartMs, kDay: kDay };
  if (typeof module !== 'undefined' && module.exports && !g.document) { module.exports = RULE; return; }

  /* ── 화면 ─────────────────────────────────────────────────────── */
  /* ★ open — 처음엔 <b>접힌 채</b>로 섭니다 (사장님 2026-12-24 「폰에서 접기」).
       펴 두면 아래쪽 두 칸(.hv2-g)이 398px 늘어 check-lowtrim [6] 예산을 넘습니다 (판 X1105).
       ★★ 기억하는 곳은 <b>앱의 hmFoldOpen / hmFoldSet 하나</b>입니다 — 여기서 새로 담지
          않습니다 (사장님 말씀 「홈에 저장 코드를 새로 짜지 마십시오. 기존 함수를 부르기만」).
          그래서 다른 접이 칸들과 한 자리에 같이 적힙니다 (5번). */
  var FOLD_K = 'tstep';
  var S = { at: 0, busy: false, me: '', calls: null, reqs: [], err: '', thanks: '', busyId: '', lead: null, sendOpen: false, sending: false };
  function isOpen() { return T(function () { return !!g.hmFoldOpen(FOLD_K); }, false); }
  function el(id) { return g.document.getElementById(id); }
  function E(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function T(fn, d) { try { var v = fn(); return v == null ? d : v; } catch (e) { return d; } }
  function sb() { return T(function () { return g.osClient(); }, null); }
  function prof() { return T(function () { return g.OS.profile; }, null); }
  function isLead(p) { return !!(p && LEADS.indexOf(p.role) >= 0); }

  function css() {
    var d = g.document; if (d.getElementById('tstepCss')) return;
    var st = d.createElement('style'); st.id = 'tstepCss';
    st.textContent = [
      '.tsp{background:#fff;border-radius:20px;padding:16px 16px 14px;margin:0 0 12px;box-shadow:0 1px 0 rgba(0,0,0,.02)}',
      '.tsp .th{display:flex;justify-content:space-between;align-items:baseline;gap:8px}',
      '.tsp .th b{font-size:17px;font-weight:800;letter-spacing:-.3px}',
      /* ★ 2026-12-24 모아 붙이며 — 15px 아래 글씨 10곳을 15px 로 올렸습니다.
         사장님 말씀 (2026-12-19) 「작은 글씨 키우기」 · 판 X1071 이 15px 를 바닥으로
         못 박았고 check-bigtext 가 지킵니다. 이 카드는 그 판보다 먼저 만들어져
         13~14px 가 남아 있었습니다. <b>새 글씨는 15px 아래로 두지 마십시오.</b> */
      '.tsp .th span{font-size:15px;color:#6B7684;font-weight:700}',
      '.tsp .qt{margin:8px 0 0;font-size:15px;line-height:1.5;color:#191F28;background:#FFF8E1;border-radius:14px;padding:10px 12px;font-weight:600}',
      '.tsp .sec{margin-top:14px}',
      '.tsp .sh{font-size:15px;font-weight:800;color:#4E5968;margin:0 0 6px}',
      '.tsp .rq{border:1px solid #E5E8EB;border-radius:14px;padding:10px 12px;margin-top:6px}',
      '.tsp .rq .who{font-size:15px;color:#6B7684;font-weight:700}',
      '.tsp .rq .tx{font-size:15px;margin:2px 0 8px;white-space:pre-wrap;word-break:break-word}',
      '.tsp .bt{display:flex;gap:8px;flex-wrap:wrap}',
      '.tsp .bt button,.tsp .go{min-height:44px;padding:0 14px;border-radius:12px;font-size:15px;font-weight:800;border:0;cursor:pointer;font-family:inherit}',
      '.tsp .ok{background:#E7F6EE;color:#0B8A4E}',
      '.tsp .no{background:#F2F4F6;color:#4E5968}',
      '.tsp .pri{background:#1A56DB;color:#fff}',
      '.tsp input,.tsp select{min-height:44px;border:1px solid #D1D6DB;border-radius:12px;padding:0 12px;font-size:15px;font-family:inherit;width:100%;box-sizing:border-box;margin-top:6px;background:#fff}',
      '.tsp .thx{margin-top:8px;font-size:15px;font-weight:700;color:#0B8A4E}',
      '.tsp .lad{display:flex;gap:4px;margin:2px 0 8px}',
      '.tsp .lad i{flex:1;height:30px;border-radius:9px;background:#F2F4F6;color:#8B95A1;font-style:normal;font-size:15px;font-weight:800;display:flex;align-items:center;justify-content:center}',
      '.tsp .lad i.d{background:#E7F6EE;color:#0B8A4E}',
      '.tsp .lad i.c{background:#1A56DB;color:#fff}',
      '.tsp .now{border-radius:16px;background:#EAF1FF;padding:12px 14px}',
      '.tsp .now .nt{font-size:15px;font-weight:800;color:#1A56DB}',
      '.tsp .now .nb{font-size:19px;font-weight:800;margin:2px 0}',
      '.tsp .now .ns{font-size:15px;color:#4E5968}',
      '.tsp .now .go{margin-top:10px;width:100%;text-align:center}',
      '.tsp .yay{border-radius:16px;background:#E7F6EE;color:#0B8A4E;padding:12px 14px;font-size:16px;font-weight:800}',
      '.tsp .ld{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0}',
      '.tsp .ld span{font-size:15px;font-weight:800;border-radius:10px;padding:6px 10px;background:#F2F4F6;color:#4E5968}',
      '.tsp .nm{font-size:15px;color:#4E5968;line-height:1.6}',
      '.tsp .mu{font-size:15px;color:#8B95A1;margin-top:6px}',
      /* ★ 펼치기 단추 — 눈에 바로 띄고 눌리는 크기(44px 위)로. 글씨 15px 바닥 (판 X1071). */
      '.tsp .tspf{display:block;width:100%;min-height:46px;margin:10px 0 0;padding:12px;border:1px solid #E5E8EB;border-radius:14px;background:#F7F9FC;color:#1A56DB;font-size:15px;font-weight:800;cursor:pointer}',
      '.tsp .tspf:hover{background:#EBF3FF;border-color:#1A56DB}'
    ].join('\n');
    d.head.appendChild(st);
  }

  /* 판 X1154 — 오늘 받은 가장 새 한마디는 오늘의 미션 맨 위 💛 칸(team-care.js)에 이미 서 있음 → 여기서는 그 하나만 뺌(같은 글 두 번 안 섬 · 부탁 · 지난 것은 그대로) */
  function reqsHere(L, care, now) {
    if (!care) return L;
    var d0 = dayStartMs(now), top = null;
    L.forEach(function (r) { var t = r && r.kind === 'nudge' ? Date.parse(r.created_at) : NaN; if (t >= d0 && (!top || t > Date.parse(top.created_at))) top = r; });
    return top ? L.filter(function (r) { return r !== top; }) : L;
  }
  function rqHtml() {
    var h = '', L = reqsHere(S.reqs, !!g.TEAM_CARE, Date.now());
    if (L.length) {
      h += '<div class="sec"><div class="sh">💬 받은 한마디</div>';
      L.forEach(function (r) {
        var id = E(r.id);
        h += '<div class="rq"><div class="who">' + E(r.from_name || '보낸 분') + (r.kind === 'ask' ? ' · 부탁' : '') + '</div>' +
          '<div class="tx">' + E(r.text) + '</div>' +
          (S.busyId === r.id
            ? '<input id="tstepWhy" maxlength="60" placeholder="한 줄 (안 적어도 돼요)">' +
              '<div class="bt" style="margin-top:8px"><button type="button" class="no" onclick="TSTEP.busy(\'' + id + '\',1)">🙏 바빠요 보내기</button><button type="button" class="no" onclick="TSTEP.busy(\'\')">취소</button></div>'
            : '<div class="bt"><button type="button" class="ok" onclick="TSTEP.done(\'' + id + '\')">✅ 했어요</button><button type="button" class="no" onclick="TSTEP.busy(\'' + id + '\')">🙏 바빠요</button></div>') +
          '</div>';
      });
      h += '</div>';
    }
    if (S.thanks) h += '<div class="thx">' + E(S.thanks) + '</div>';
    return h;
  }
  function goBtn(st) {
    if (st.k === 'ct' || st.k === 'goal') return '<button type="button" class="go pri" onclick="TSTEP.go(\'goal\')">' + (st.noGoal ? '🎯 이번 달 목표 정하기' : '📊 이번 달 목표 보기') + '</button>';
    return '<button type="button" class="go pri" onclick="TSTEP.go(\'crm\')">📞 고객관리 열기</button>';
  }
  function ladHtml(now) {
    var mine = T(function () { return g.PF && g.PF.loaded ? (g.PF.mine || {}) : null; }, null);
    var L = ladder(S.calls, mine, now), h = '<div class="sec"><div class="sh">📈 작은 것부터 업적 사다리</div><div class="lad">';
    L.steps.forEach(function (s, i) { h += '<i class="' + (s.done ? 'd' : i === L.cur ? 'c' : '') + '" title="' + E(s.t) + '">' + (s.done ? '✓' : (i + 1)) + '</i>'; });
    h += '</div>';
    if (L.all) return h + '<div class="yay">🎉 여섯 칸 다 채웠어요! 이번 달 목표까지 해냈어요</div></div>';
    var c = L.steps[L.cur], cnt;
    if (!c.known) cnt = '읽는 중이에요';
    else if (c.k === 'goal') cnt = c.noGoal ? '아직 목표가 없어요' : '지금 ' + c.n + '%';
    else cnt = '지금 ' + c.n + (c.k === 'call3' ? '통' : c.k === 'meet' ? '번' : '건') + ' / ' + c.need;
    if (S.err && c.k !== 'ct' && c.k !== 'goal') cnt = '기록을 못 읽었어요 — 잠시 뒤 다시';
    return h + '<div class="now"><div class="nt">오늘 한 걸음 · ' + (L.cur + 1) + '번째 칸</div><div class="nb">' + c.e + ' ' + E(c.t) + '</div>' +
      '<div class="ns">' + E(c.s) + ' · ' + E(cnt) + '</div>' + goBtn(c) + '</div></div>';
  }
  function leadHtml() {
    var p = prof(); if (!isLead(p)) return '';
    var Ld = S.lead;
    if (!Ld) return '<div class="sec"><div class="sh">👥 우리 팀 오늘 한마디</div><div class="mu">읽는 중이에요</div></div>';
    var o = leadSum(Ld.rows, Ld.mem), h = '<div class="sec"><div class="sh">👥 우리 팀 오늘 한마디</div>';
    h += '<div class="ld"><span>보냄 ' + o.sent + '</span><span>✅ ' + o.done + '</span><span>🙏 ' + o.rej + '</span><span>아직 ' + o.open + '</span></div>';
    if (o.names.length) h += '<div class="nm">' + o.names.map(function (x) { return (x.st === 'done' ? '✅ ' : x.st === 'rejected' ? '🙏 ' : '⏳ ') + E(x.nm); }).join(' · ') + '</div>';
    if (!Ld.mem.length) return h + '<div class="mu">같은 팀으로 묶인 팀원이 아직 없어요</div></div>';
    if (!S.sendOpen) return h + '<div class="bt" style="margin-top:8px"><button type="button" class="no" onclick="TSTEP.send(0)">✉️ 팀원에게 한마디 보내기</button></div></div>';
    h += '<select id="tstepTo"><option value="*">👥 우리 팀 모두 (' + Ld.mem.length + '명)</option>' +
      Ld.mem.map(function (m) { return '<option value="' + E(m.id) + '">' + E(m.name) + '</option>'; }).join('') + '</select>' +
      '<input id="tstepTx" maxlength="120" placeholder="예) 오늘 한 분만 더 연락해 봐요 💪">' +
      '<div class="bt" style="margin-top:8px"><button type="button" class="pri" onclick="TSTEP.send(1)"' + (S.sending ? ' disabled' : '') + '>보내기</button><button type="button" class="no" onclick="TSTEP.send(-1)">닫기</button></div>';
    return h + '<div class="mu">CRM 첫 화면 이 카드에 떠요 · 고객에게는 안 가요</div></div>';
  }
  /* 📊 판 X1152 — 팀 관리판(team-board.js)으로 가는 단추 하나 · 단장님 · 지점장 · 팀장만 */
  function boardBtn() {
    if (!T(function () { return g.TBD.can(); }, false)) return '';
    return '<button type="button" class="go no" style="width:100%;margin-top:12px;text-align:center" onclick="TBD.open()">📊 팀 관리판 — 팀원 한눈에 · 한마디 · 칭찬</button>';
  }
  function inner() {
    var now = Date.now(), d = new Date(now + KST);
    var q = quote(now, T(function () { return g.TSTEP_QUOTES.list; }, []));
    return '<div class="th"><b>☀ 오늘의 한 걸음</b><span>' + (d.getUTCMonth() + 1) + '월 ' + d.getUTCDate() + '일</span></div>' +
      (q ? '<div class="qt">' + E(q) + '</div>' : '') + rqHtml() +
      /* ★ 2026-12-24 — 사장님 말씀 (2026-12-24) 「폰에서 접기」. 제목 · 오늘의 한 줄 ·
           부탁받은 것은 늘 보이고, 그 아래(사다리 · 지점장 · 판 단추)는 접습니다.
           까닭: 이 카드가 펴진 채로 아래쪽 두 칸(.hv2-g)에 서면 398px 가 붙어
           check-lowtrim [6] 의 예산(폰 1,130px)을 넘었습니다 — 사장님께서 「창 줄이기」
           (판 X1105)를 시키신 그 자입니다. 접으면 <b>한 줄 단추</b>만 남습니다.
           ⚠ 접은 채로도 숨지 않습니다 — 단추가 서 있고 눌러서 폅니다 (6번). */
      '<button type="button" class="tspf" onclick="TSTEP.fold()" aria-expanded="' + (isOpen() ? 'true' : 'false') + '">' +
        (isOpen() ? '접기 \u25B4' : '\uD83D\uDCC8 \uC624\uB298\uC758 \uC0AC\uB2E4\uB9AC \uBCF4\uAE30 \u25BE') + '</button>' +
      (isOpen() ? ladHtml(now) + leadHtml() + boardBtn() : '');
  }
  function html() {
    var p = prof(); if (!p || !p.id) return '';
    css(); load();
    return '<section class="tsp" id="tstep">' + T(inner, '') + '</section>';
  }
  /* ★ 펴고 접는 것도 앱의 hmFoldSet 하나입니다 — 여기서 담지 않습니다 (5번). */
  function fold() { T(function () { g.hmFoldSet(FOLD_K, !isOpen()); return 0; }, 0); paint(); }
  function paint() { var b = el('tstep'); if (b) { try { b.innerHTML = inner(); } catch (e) {} } }

  function load(force) {
    var c = sb(), p = prof(); if (!c || !p || !p.id) return;
    if (S.me !== p.id) { S.me = p.id; S.at = 0; S.calls = null; S.reqs = []; S.lead = null; }
    if (S.busy || (!force && S.at && Date.now() - S.at < 60000)) return;
    S.busy = true; S.at = Date.now();
    var now = Date.now(), w0 = new Date(weekStartMs(now)).toISOString(), d0 = new Date(dayStartMs(now)).toISOString();
    var jobs = [
      c.from('apex_todo_requests').select('id,from_name,text,kind,created_at').eq('to_user', p.id).eq('status', 'open').order('created_at', { ascending: false }).limit(10),
      c.from('calls').select('call_at,appointment_at').eq('created_by', p.id).or('call_at.gte.' + w0 + ',appointment_at.gte.' + w0).limit(2000)
    ];
    if (isLead(p)) {
      jobs.push(c.from('profiles').select('id,name,role,active'));
      jobs.push(c.from('team_members').select('team_id,member_id'));
      jobs.push(c.from('apex_todo_requests').select('to_user,status,created_at').eq('kind', 'nudge').gte('created_at', d0).limit(500));
    }
    Promise.all(jobs).then(function (r) {
      S.busy = false;
      S.reqs = (r[0] && !r[0].error && r[0].data) || [];
      if (r[1] && !r[1].error) { S.calls = r[1].data || []; S.err = ''; } else S.err = (r[1] && r[1].error && r[1].error.message) || 'x';
      if (r[2]) S.lead = { mem: teamOf((r[2] && r[2].data) || [], p.id, (r[3] && r[3].data) || []), rows: (r[4] && r[4].data) || [] };
      paint();
    }, function () { S.busy = false; S.err = 'x'; paint(); });
    /* 사다리 ⑤⑥ — 「이번 달 목표」 칸과 같은 PF. 아직 안 읽었으면 그 읽기를 한 번 부르고, 다 읽으면 다시 그림 */
    T(function () {
      if (g.PF && !g.PF.loaded && !g.PF.loading && typeof g.pfLoad === 'function') g.pfLoad();
      var n = 0, t = setInterval(function () { n++; if ((g.PF && g.PF.loaded) || n > 30) { clearInterval(t); paint(); } }, 500);
      return 0;
    }, 0);
  }
  function answer(id, st, reply) {
    var c = sb(); if (!c || !id) return;
    var r = S.reqs.filter(function (x) { return x.id === id; })[0]; if (!r) return;
    S.reqs = S.reqs.filter(function (x) { return x.id !== id; }); S.busyId = '';
    S.thanks = st === 'done' ? '고마워요! ' + (r.from_name || '보낸 분') + '님께 「했어요」 가 전해져요 👏' : '고마워요! 바쁜 날도 괜찮아요 🙏';
    paint();
    c.from('apex_todo_requests').update({ status: st, reply: reply }).eq('id', id).eq('to_user', S.me).then(function (x) {
      if (x && x.error) { S.reqs.unshift(r); S.thanks = '전하지 못했어요 — 다시 눌러 주세요'; paint(); }
    }, function () { S.reqs.unshift(r); S.thanks = '전하지 못했어요 — 다시 눌러 주세요'; paint(); });
  }
  function send(mode) {
    if (mode === 0) { S.sendOpen = true; paint(); return; }
    if (mode === -1) { S.sendOpen = false; paint(); return; }
    var c = sb(), p = prof(), Ld = S.lead; if (!c || !isLead(p) || !Ld || S.sending) return;
    var to = T(function () { return el('tstepTo').value; }, ''), tx = T(function () { return el('tstepTx').value; }, '').replace(/^\s+|\s+$/g, '').slice(0, 120);
    if (!tx) { T(function () { el('tstepTx').focus(); return 0; }, 0); return; }
    var ids = to === '*' ? Ld.mem.map(function (m) { return m.id; }) : Ld.mem.filter(function (m) { return m.id === to; }).map(function (m) { return m.id; });
    if (!ids.length) return;
    var due = kDay(Date.now());
    S.sending = true; paint();
    c.from('apex_todo_requests').insert(ids.map(function (u) { return { to_user: u, text: tx, kind: 'nudge', due: due }; })).then(function (x) {
      S.sending = false;
      if (x && x.error) { T(function () { g.toast('보내지 못했어요 — 잠시 뒤 다시'); return 0; }, 0); paint(); return; }
      S.sendOpen = false; T(function () { g.toast(ids.length + '명에게 보냈어요'); return 0; }, 0);
      load(true);
    }, function () { S.sending = false; paint(); });
  }
  var API = {
    html: html, paint: paint, load: load, rule: RULE, fold: fold,
    done: function (id) { answer(id, 'done', '했어요'); },
    busy: function (id, go) {
      if (!go) { S.busyId = id || ''; paint(); if (id) T(function () { el('tstepWhy').focus(); return 0; }, 0); return; }
      var why = T(function () { return el('tstepWhy').value; }, '').replace(/^\s+|\s+$/g, '').slice(0, 60);
      answer(id, 'rejected', why ? '바빠요 — ' + why : '바빠요');
    },
    send: send,
    go: function (k) { if (k === 'goal') T(function () { g.HOME_V2.goal(); return 0; }, 0); else T(function () { g.go('crm'); return 0; }, 0); }
  };
  g.TSTEP = API;
})(typeof window !== 'undefined' ? window : this);
