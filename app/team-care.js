/* ═══════════════════════════════════════════════════════════════════
   team-care.js — 💛 <b>팀원 누적 숫자로 격려 + 오늘 할 일</b> (판 X1154)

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
    var s = { wk: null, avg3: null, ap28: null, mc: null, cum: null, last: null, lastDays: null, prev: null, join: null, dayCalls: null, d14: null };
    if (calls) {
      var w0 = weekStart(now), p0 = w0 - 21 * DAY, a0 = now - 28 * DAY, wk = 0, pv = 0, ap = 0, last = null, dbs = {}, nDb = 0;
      var b0 = dayStart(now) - 13 * DAY, d14 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];   /* 📊 판 X1154 — 최근 14일 하루 통화(맨 끝 = 오늘) */
      calls.forEach(function (c) {
        var t = c && c.call_at ? Date.parse(c.call_at) : NaN; if (isNaN(t) || t > now) return;
        if (t >= b0) d14[Math.min(13, Math.floor((t - b0) / DAY))]++;
        if (t >= w0) wk++; else if (t >= p0) pv++;
        if (t >= a0 && c.appointment_at) ap++;   /* 지난 28일 동안 잡은 약속 */
        if (last === null || t > last) last = t;
        if (c.db_id && !dbs[c.db_id]) { dbs[c.db_id] = 1; nDb++; }
      });
      s.wk = wk; s.avg3 = Math.round(pv / 3 * 10) / 10; s.ap28 = ap; s.prev = nDb; s.last = last; s.d14 = d14;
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
  /* ── 📋 판 X1154 — 그 사람 <b>실제 일감</b>(앱이 이미 읽은 배정 DB 줄 AR.db 그대로 · 새로 안 읽음) ──
     rows = [{ who, name, appt, n, last, got, closed, cAt, k }] · k = 단계 칸(APEX_STAGE.posOf · 앱 쪽에서 붙임)
     · 오늘 약속 = 약속 시각이 오늘(KST)
     · 결과 안 적은 약속 = 지난 30일 안 약속인데 그날 · 그 뒤 통화 기록이 없음(계약 · 닫힘 · 청약/증권 칸은 뺌)
     · 안 건 분 = 통화 0번 · 약속 없음 · 계약 · 닫힘 아님
     고객 이름은 가운데 글자를 가림(mask). 못 읽었으면 null — 지어내지 않음. */
  function mask(nm) {
    var s = String(nm == null ? '' : nm).replace(/\s+/g, '').replace(/님$/, '');
    if (!s || /^\(|이름\s*없음/.test(s)) return '고객';
    var a = s.split('');
    if (a.length <= 2) return a[0] + '*';
    return a[0] + new Array(a.length - 1).join('*') + a[a.length - 1];
  }
  function work(rows, id, now) {
    if (!rows) return null;
    var td = kDay(now), lo = kDay(now - 30 * DAY), o = { ap: [], nores: [], fresh: [] };
    rows.forEach(function (r) {
      if (!r || r.who !== id) return;
      var shut = !!(r.closed || r.cAt) || r.k === 'PC' || r.k === 'CS';
      var at = r.appt ? Date.parse(r.appt) : NaN, aD = isNaN(at) ? '' : kDay(at);
      if (aD === td && !r.closed) o.ap.push({ t: new Date(at + KST).toISOString().slice(11, 16), nm: mask(r.name) });
      else if (aD && aD < td && aD >= lo && !shut && String(r.last || '') < aD) o.nores.push({ d: aD, nm: mask(r.name) });
      if (!aD && !shut && !(+r.n)) {
        var g0 = r.got ? Date.parse(String(r.got).slice(0, 10) + 'T00:00:00+09:00') : NaN;
        o.fresh.push({ nm: mask(r.name), days: isNaN(g0) ? null : Math.max(0, Math.round((dayStart(now) - g0) / DAY)) });
      }
    });
    o.ap.sort(function (x, y) { return x.t < y.t ? -1 : x.t > y.t ? 1 : 0; });
    o.nores.sort(function (x, y) { return x.d < y.d ? -1 : x.d > y.d ? 1 : 0; });
    o.fresh.sort(function (x, y) { return (y.days == null ? -1 : y.days) - (x.days == null ? -1 : x.days); });
    return o;
  }
  /* 🏆 이번 달 600클럽 — 팀원 폰이 daily_checks c600 줄에 적어 둔 그날 총점(tp)을 <b>더하기만</b>(am-v2 어제 · 오늘과 같은 자) */
  function tpOf(it) {
    var t = it && it.tp, best = null, k; if (!t || typeof t !== 'object') return null;
    for (k in t) if (Object.prototype.hasOwnProperty.call(t, k) && t[k] && (!best || +t[k][1] > +best[1])) best = t[k];
    return best ? (+best[0] || 0) : null;
  }
  function c6Month(rows, now) {
    if (!rows) return null;
    var ym = ymOf(now), p = 0, d = 0;
    rows.forEach(function (w) { if (!w || String(w.check_date || '').slice(0, 7) !== ym) return; var v = tpOf(w.items); if (v != null) { p += v; d++; } });
    return { p: p, d: d };
  }
  function few(L, k) { return L.slice(0, 2).map(function (x) { return (k ? x[k] + ' ' : '') + x.nm + '님'; }).join(' · ') + (L.length > 2 ? ' …' : ''); }
  /* 일감 → 할 일 { t: 화면 글(가린 이름), p: 담는 글(이름 없음 — 보내는 글에는 이름을 안 담음), why: 왜 } */
  function jobs(w, gp) {
    var o = [];
    if (w && w.ap.length) o.push({ t: w.ap.length === 1 ? '오늘 ' + w.ap[0].t + ' 약속 1곳(' + w.ap[0].nm + '님)' : '오늘 약속 ' + w.ap.length + '곳(' + few(w.ap, 't') + ')',
      p: '오늘 ' + w.ap[0].t + (w.ap.length > 1 ? ' 등 약속 ' + w.ap.length + '곳' : ' 약속 1곳'), why: '오늘 날짜로 잡힌 약속',
      k: w.ap[0].t + (w.ap.length > 1 ? ' 등 약속 ' + w.ap.length + '곳' : ' 약속') + ' 잘 다녀오기' });
    if (w && w.nores.length) o.push({ t: '약속했는데 결과 안 적은 ' + w.nores.length + '건(' + few(w.nores) + ')', p: '약속했는데 결과 안 적은 ' + w.nores.length + '건',
      why: '약속 날 ' + md(Date.parse(w.nores[0].d + 'T12:00:00+09:00')) + (w.nores.length > 1 ? '부터' : '') + ' 지남 · 그 뒤 통화 기록 없음' });
    if (w && w.fresh.length) o.push({ t: '배정 DB 안 건 분 ' + w.fresh.length + '분(' + few(w.fresh) + ') 첫 통화', p: '배정 DB 안 건 분 ' + w.fresh.length + '분 첫 통화',
      why: w.fresh[0].days != null ? '제일 오래된 분 받은 지 ' + w.fresh[0].days + '일' : '아직 통화 0번' });
    if (gp) o.push({ t: '고객 정보 빈칸 ' + gp + '분 채우기', p: '고객 정보 빈칸 ' + gp + '분 채우기', why: '고객 창 「고치기」 · 빈칸이면 약속 · 청구 때 막혀요' });
    return o;
  }
  /* 격려 한 줄 + 오늘 할 일 — ctx = { lead: '팀장 이름', best: 팀에서 이번 달 계약 제일 많음, w: work(…) 일감, gp: 고객 정보 빈칸 분 수 }
     할 일 = 실제 일감 먼저(최대 2) + 숫자로 고른 것 — 셋까지. 30일 넘게 쉰 분은 「지점장이 먼저 전화」 를 꼭 남김. */
  function say(s, ctx) {
    ctx = ctx || {};
    if (s.wk == null) return null;   /* 통화를 못 읽음 — 지어내지 않음 */
    var st = states(s), has = function (k) { return st.indexOf(k) >= 0; }, lead = ctx.lead ? ctx.lead + ' 팀장' : '팀장님';
    var noRec = !!s.mc && s.wk === 0 && (s.lastDays == null || s.lastDays > 7);   /* 계약은 있는데 통화 기록이 없음 */
    var c = '', it = [], call = false;
    var add = function (t, why) { it.push({ t: t, p: t, why: why || '' }); };
    var restWhy = s.lastDays == null ? '통화 기록 없음' : '마지막 통화 ' + s.lastDays + '일 전 · 지난 3주 ' + Math.round(s.avg3 * 3) + '통';
    if (has('up')) {
      c = '이번 주 ' + s.wk + '통 — ' + (times(s) ? '지난 3주 평균의 ' + times(s) + '예요.' : '지난 3주엔 없던 흐름이에요.') + (s.ap28 ? ' 약속 ' + s.ap28 + '건까지 왔어요.' : '') + ' 지금 흐름 그대로 가면 돼요!';
      add(s.ap28 ? '약속 ' + s.ap28 + '건 — 다음 만남 날짜 하나 잡기' : '통화하신 분 중 1분께 약속 잡기', s.ap28 ? '28일 약속 ' + s.ap28 + '건' : '이번 주 ' + s.wk + '통 · 약속 0');
      if (s.mc) add('이번 달 계약 ' + s.mc + '분 중 1분께 소개 부탁하기', '이번 달 계약 ' + s.mc + '건');
      add('오늘도 ' + Math.max(3, s.dayCalls || 0) + '통 이어 가기', '이번 주 하루 ' + (s.dayCalls || 0) + '통꼴');
    } else if (noRec) {
      c = '이번 달 계약 ' + s.mc + '건' + (ctx.best ? ' — 팀에서 제일 많아요!' : '') + ' 🎉 만나신 분들이 CRM 에 안 남아 있어서, 기록만 붙으면 더 크게 도와 드릴 수 있어요.';
      add('이번 주 만난 분 3분만 CRM 에 한 줄씩 적기', '이번 달 계약 ' + s.mc + '건인데 이번 주 통화 기록 0');
      add('계약 ' + s.mc + '분 증권 전달 날짜 적어 두기', '이번 달 계약 ' + s.mc + '건');
    } else if (has('rest')) {
      var far = s.lastDays == null || s.lastDays > 30;
      c = s.mc ? '이번 달에도 계약 ' + s.mc + '건 지켜 냈어요. ' + (s.prev ? '예전에 통화한 분이 ' + s.prev + '분이나 있어요 — 안부부터 가볍게 시작해요.' : '오늘 한 분께 안부부터 가볍게 시작해요.')
        : far ? '다시 시작하는 하루가 제일 중요해요. 오늘은 숫자 말고 한 사람만요.'
          : (s.prev ? '예전에 통화한 분이 ' + s.prev + '분 있어요 — 안부 한 통부터 가볍게 시작해요.' : '오늘 한 분께 안부 한 통부터 가볍게 시작해요.');
      if (far && !s.mc) add('아는 분 1명에게 안부 카톡', restWhy);
      else add(s.prev ? '예전 통화 ' + s.prev + '분 중 3분께 안부 전화' : '아는 분 1명에게 안부 카톡', restWhy);
      if (far) { add('👉 지점장이 먼저 전화 (글보다 목소리)', s.lastDays == null ? '통화 기록 없음' : s.lastDays + '일째 쉼'); call = true; }
      else add(lead + '과 10분 이야기', restWhy);
    } else if (has('win')) {
      c = '이번 달 계약 ' + s.mc + '건' + (ctx.best ? ' — 팀에서 제일 많아요!' : '') + ' 축하해요 🎉 ' + (s.wk ? '이번 주 ' + s.wk + '통 하신 흐름이 이어지고 있어요.' : '이 흐름 그대로 가요.');
      add('계약 ' + s.mc + '분 증권 전달 날짜 적어 두기', '이번 달 계약 ' + s.mc + '건');
      add('계약 ' + s.mc + '분 중 1분께 소개 부탁하기', '계약 직후가 소개 받기 제일 좋은 때');
    } else if (has('ok')) {
      c = '이번 주 ' + s.wk + '통 지켜 냈어요' + (s.ap28 ? ' · 약속 ' + s.ap28 + '건' : '') + '. 하나만 더 해 봐요!';
      if (s.ap28) add('약속 ' + s.ap28 + '건 — 만남 전에 고객 창 한 번 보기', '28일 약속 ' + s.ap28 + '건');
      else add('통화하신 분 중 1분께 약속 잡기', '28일 약속 0건');
      add('오늘 1통만 더 하기', '이번 주 ' + s.wk + '통 · 3주 평균 ' + s.avg3 + '통');
    } else if (has('nw')) {
      c = '입사 ' + s.join + '일째 — 첫 통화 1통이면 충분해요. 천천히 같이 가요 🌱';
      add('첫 통화 1통', '입사 ' + s.join + '일째');
      add('교육 한 꼭지 듣기', '입사 30일 안');
    } else {
      c = '마지막 통화가 ' + s.lastDays + '일 전이에요 — 이번 주 첫 통화 한 통으로 다시 흐름 만들어요.';
      add('이번 주 첫 통화 1통', '이번 주 0통 · 마지막 ' + s.lastDays + '일 전');
      add(s.prev ? '예전 통화 ' + s.prev + '분 중 1분께 안부' : '아는 분 1명에게 안부 카톡', '예전 통화 ' + (s.prev || 0) + '분');
    }
    if (has('nw') && !has('up') && !it.some(function (x) { return x.t === '교육 한 꼭지 듣기'; })) add('교육 한 꼭지 듣기', '입사 30일 안');
    /* 실제 일감이 있으면 앞에(최대 2) — 숫자로 고른 것과 합쳐 셋 */
    var J = jobs(ctx.w, ctx.gp).slice(0, 2), out = J.concat(it).slice(0, 3);
    if (call && !out.some(function (x) { return /^👉 지점장/.test(x.t); })) out[out.length - 1] = it.filter(function (x) { return /^👉 지점장/.test(x.t); })[0];
    return { cheer: c, todo: out.map(function (x) { return x.t; }), items: out, call: call, st: st };
  }
  /* 📋 판 X1154 ＋ 사장님 말씀 (2026-12-18) 「카톡 문구 복사 단추 달고 머지해줘」 — 그 팀원 1:1 카톡에 붙일 글(복사만 · 저장 · 서버 없음)
     · 부르는 이름 = 성 뺀 이름 + 님(세 글자 이상일 때 · 두 글자면 그대로)
     · 보통: 💛 격려 한 줄 + 할 일 최대 둘(이름 없는 쪽 p · 약속은 「14:00 약속 잘 다녀오기」) + 「막히면 편하게 말해 줘요 😊」
     · 🙋 도움 요청 · 💤 30일 넘게 쉰 분: 숫자 없이 한 줄(전화 먼저)
     ★ 고객 이름은 가린 것도 안 넣음(시각 · 건수만) · 「지점장이 먼저 전화」 처럼 팀장에게 하는 말은 안 넣음 */
  function callName(nm) { var a = String(nm || '').replace(/\s+/g, '').replace(/님$/, '').split(''); return (a.length >= 3 ? a.slice(1).join('') : a.join('')) + '님'; }
  function kakaoText(nm, sy, opt) {
    opt = opt || {}; var n = callName(nm);
    if (opt.help) return n + ', 도움 요청 봤어요. 오늘 몇 시에 5분 통화 괜찮아요? 같이 풀어 봐요 🙂';
    if (opt.far || (sy && sy.call)) return n + ', 요즘 어떻게 지내요? 오늘 몇 시에 5분 통화 괜찮아요? 얼굴 보고 편하게 이야기해요 🙂';
    if (!sy) return n + ', 오늘도 응원해요 💛 막히면 편하게 말해 줘요 😊';
    var L = (sy.items || []).filter(function (x) { return !/^👉/.test(x.t); }).slice(0, 2).map(function (x) { return x.k || x.p; });
    var o = [n + ' 💛 ' + sy.cheer];
    if (L.length) { o.push('오늘은 딱 ' + (L.length === 1 ? '한 가지만요 —' : '두 가지만요 —')); L.forEach(function (t, i) { o.push(['①', '②'][i] + ' ' + t); }); }
    o.push('막히면 편하게 말해 줘요 😊');
    return o.join('\n');
  }
  /* 보내는 글 — 이름 없는 쪽(p)만 담음 · 「☐ 할 일 (왜)」 */
  function nudgeText(sy) { return sy ? (sy.cheer + '\n' + (sy.items || sy.todo.map(function (t) { return { p: t }; })).map(function (x) { return '☐ ' + x.p + (x.why ? ' (' + x.why + ')' : ''); }).join('\n')).slice(0, 400) : ''; }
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
  /* 🏅 판 X1154 — A+World 업적 더하기(고른 사람들 것만 · 숫자를 새로 짓지 않음). asof 가 섞이면 제일 최근 날짜 · 줄이 하나도 없으면 null */
  function awSum(rows) {
    var o = { n: 0, cnt: 0, hw: 0, asof: '', prev: '', ups: [] };
    (rows || []).forEach(function (x) {
      if (!x) return; o.n++; o.cnt += +x.cnt || 0; o.hw += +x.hw || 0;
      if (String(x.asof || '') > o.asof) { o.asof = String(x.asof); o.prev = String(x.prev || ''); }
      if (+x.up_cnt || +x.up_hw) o.ups.push({ id: x.owner_id, c: +x.up_cnt || 0, h: +x.up_hw || 0 });
    });
    o.ups.sort(function (a, b) { return b.h - a.h || b.c - a.c; });
    return o.n ? o : null;
  }
  function rank(s) { var st = states(s); for (var i = 0; i < ST_ORDER.length; i++) if (st.indexOf(ST_ORDER[i]) >= 0) return ST_ORDER[i] === 'rest' ? 9 : i; return 5; }
  /* ── 🔔 판 X1154 — 폰 알람 글 · 누구에게(서버 push-core.js carePush 가 이 파일을 그대로 읽음 · 두 벌 안 둠) ──
     · 💛 한마디 → 받은 팀원 한 사람 폰. 보내는 사람이 그분의 팀장 · 지점장(같은 팀) 또는 대표 · 관리자일 때만
       (= 앱의 apex_req_i_lead 와 같은 자: profiles.team_id 같음 · 또는 팀 소속표 team_members 같은 팀).
     · 🙋 도와주세요 → 그 팀원의 팀장 · 지점장(팀 소속표 기준 · 활동 중) 폰. ★ 대표 · 관리자 · 마스터에게는 안 보냄
       (사장님 「알림은 할 일 앱 하나로」 2026-12-18 — 사장님 몫은 카톡 비서가 할 일 앱으로 올림).
     · 알람 글에 고객 이름 없음(할 일 개수 · 팀원 이름만). 누르면 → ?tc=mine(오늘의 미션 💛 칸) · ?tc=help.<팀원>(팀 아침 점검 그분 카드). */
  var CARE_BOSS = ['admin', 'owner'], CARE_LEAD = ['leader', 'branch_manager'], CARE_WIN = 10 * 60000;
  var GO_MINE = '/app/index.html?tc=mine#home';
  function goHelp(id) { return '/app/index.html?tc=help.' + id + '#home'; }
  function canNudge(me, target, prof, tms) {
    var p = prof && prof[me]; if (!p || !target || me === target) return false;
    if (CARE_BOSS.indexOf(p.role) >= 0) return true;
    if (CARE_LEAD.indexOf(p.role) < 0 || p.active === false) return false;
    var t = prof[target];
    if (p.team_id && t && t.team_id === p.team_id) return true;
    var mine = (tms || []).filter(function (x) { return x && x.member_id === me; }).map(function (x) { return x.team_id; });
    return (tms || []).some(function (x) { return x && x.member_id === target && mine.indexOf(x.team_id) >= 0; });
  }
  function helpTo(me, prof, tms) {
    var teams = (tms || []).filter(function (x) { return x && x.member_id === me; }).map(function (x) { return x.team_id; }), o = [];
    (tms || []).forEach(function (x) {
      if (!x || x.member_id === me || teams.indexOf(x.team_id) < 0 || o.indexOf(x.member_id) >= 0) return;
      var p = prof && prof[x.member_id];
      if (p && CARE_LEAD.indexOf(p.role) >= 0 && p.active !== false) o.push(x.member_id);
    });
    return o;
  }
  function pushNudge(row) {
    var n = (String((row && row.text) || '').match(/^☐ /gm) || []).length, who = String((row && row.from_name) || '').replace(/님$/, '') || '팀장';
    return { title: '💛 ' + who + ' 팀장님 한마디' + (n ? ' — 오늘 할 일 ' + n + '개' : ''), body: '눌러서 오늘의 미션 맨 위에서 보기', go: GO_MINE, tag: 'apex-care-nudge' };
  }
  function pushHelp(nm, id) {
    return { title: '🙋 ' + (String(nm || '').replace(/님$/, '') || '팀원') + '님이 도움을 요청했어요', body: '눌러서 팀 아침 점검 그분 카드 보기', go: goHelp(id), tag: 'apex-care-help-' + id };
  }
  /* 서버가 부르기 전에 보는 것 — 무엇을 · 누가 · 언제(10분 안) — 맞으면 '' · 아니면 이유 */
  function careBad(what, row, uid, now) {
    if (!row || row.kind !== 'nudge') return '그런 한마디가 없습니다';
    if (what === 'nudge') {
      if (row.from_user !== uid) return '내가 보낸 한마디만 울릴 수 있습니다';
      if (!(now - Date.parse(row.created_at) < CARE_WIN)) return '방금 보낸 한마디만 울립니다';
      return '';
    }
    if (what === 'help') {
      if (row.to_user !== uid) return '내가 받은 한마디만 울릴 수 있습니다';
      if (row.status !== 'open' || row.reply !== '도와주세요') return '도와주세요를 누른 한마디가 아닙니다';
      if (!(now - Date.parse(row.updated_at) < CARE_WIN)) return '방금 누른 도와주세요만 울립니다';
      return '';
    }
    return '무엇을 울릴지 모릅니다';
  }
  var RULE = { kakaoText: kakaoText, callName: callName, canNudge: canNudge, helpTo: helpTo, pushNudge: pushNudge, pushHelp: pushHelp, careBad: careBad, CARE_BOSS: CARE_BOSS, CARE_LEAD: CARE_LEAD, CARE_WIN: CARE_WIN, GO_MINE: GO_MINE, goHelp: goHelp,
    stat: stat, states: states, chipOf: chipOf, say: say, mask: mask, work: work, jobs: jobs, tpOf: tpOf, c6Month: c6Month, nudgeText: nudgeText, praiseText: praiseText, teamSum: teamSum, awSum: awSum, rank: rank, ST: ST, ST_ORDER: ST_ORDER, dayStart: dayStart, weekStart: weekStart, kDay: kDay, md: md, ymOf: ymOf };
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
  var D = { at: 0, key: '', busy: false, ok: false, calls: null, perf: null, c6: null, join: {}, nudge: {}, tel: {}, aw: null, err: '' };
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
      q(c.from('apex_todo_requests').select('id,to_user,status,reply,created_at,updated_at').eq('kind', 'nudge').gte('created_at', d0).in('to_user', ids).order('created_at', { ascending: true })),
      q(c.from('org_members').select('member_id,phone').in('member_id', ids)),
      /* 🏆 이번 달 600클럽 — 팀원 폰이 적어 둔 그날 총점 줄(읽기만 · 읽기 규칙 = 지점장 · 관리자 · 대표, migration_24) */
      q(c.from('daily_checks').select('member_id,check_date,items').eq('scope', 'c600').in('member_id', ids).gte('check_date', ymOf(Date.now()) + '-01').limit(5000)),
      /* 🏅 판 X1154 — A+World 업적(사람마다 최신 한 줄 · PC 비서가 올림). 누구 것이 보이나는 서버(can_see_aworld): 대표 · 관리자 전체 · 팀장 · 지점장 자기 팀 · 팀원 0줄 */
      q(c.from('aworld_perf').select('owner_id,cnt,hw,up_cnt,up_hw,asof,prev').limit(2000))
    ]).then(function (r) {
      D.busy = false; D.ok = true;
      D.aw = null; if (r[6] && !r[6].error && r[6].data && r[6].data.length) { D.aw = {}; r[6].data.forEach(function (x) { if (x && x.owner_id) D.aw[x.owner_id] = x; }); }
      D.calls = r[0] && !r[0].error ? group(r[0].data, 'created_by') : null;
      D.perf = r[1] && !r[1].error ? group(r[1].data, 'owner_id') : null;
      D.join = {}; if (r[2] && !r[2].error) (r[2].data || []).forEach(function (p) { if (p) D.join[p.id] = p.created_at; });
      if (r[3] && !r[3].error) { var nd = {}; (r[3].data || []).forEach(function (x) { if (x && x.to_user) nd[x.to_user] = x; }); Object.keys(D.nudge).forEach(function (k) { if (D.nudge[k] && D.nudge[k].mine && !nd[k]) nd[k] = D.nudge[k]; }); D.nudge = nd; }
      D.c6 = r[5] && !r[5].error ? group(r[5].data, 'member_id') : null;
      D.tel = {}; if (r[4] && !r[4].error) (r[4].data || []).forEach(function (x) { if (x && x.member_id && x.phone) D.tel[x.member_id] = String(x.phone); });
      if (typeof done === 'function') T(function () { done(); return 0; }, 0);
    }, function () { D.busy = false; D.ok = true; if (typeof done === 'function') T(function () { done(); return 0; }, 0); });
  }
  /* 📋 그 사람 일감 — 앱이 이미 읽은 배정 DB 줄(AR.db) 그대로 · 안 읽혔으면 null(「…」) */
  function workOf(id, now) {
    if (!T(function () { return g.AR.loaded; }, false)) return null;
    var rows = (T(function () { return g.AR.db; }, null) || []).filter(function (r) { return r && r.who === id; }).map(function (r) {
      return { who: r.who, name: r.name, appt: r.appt, n: r.n, last: r.last, got: r.got, closed: r.closed, cAt: r.cAt,
        k: T(function () { return g.APEX_STAGE.posOf(String(r.stage || '미접촉'), r.cAt).k; }, '') };
    });
    return work(rows, id, now || Date.now());
  }
  /* 한 사람 — am-v2 가 카드를 그릴 때 · ctx.gp = 고객 정보 빈칸 분 수(am-v2 가 앎) */
  function person(id, ctx) {
    var now = Date.now(), calls = D.ok ? (D.calls ? (D.calls[id] || []) : null) : null, perf = D.ok ? (D.perf ? (D.perf[id] || []) : null) : null;
    var s = stat(calls, perf, D.join[id] || null, now), w = workOf(id, now), cx = {};
    ctx = ctx || {}; Object.keys(ctx).forEach(function (k) { cx[k] = ctx[k]; }); cx.w = w;
    return { s: s, say: say(s, cx), w: w, c6: D.ok && D.c6 ? c6Month(D.c6[id] || [], now) : null, nudge: D.nudge[id] || null, tel: D.tel[id] || '', aw: D.aw ? (D.aw[id] || null) : null };
  }
  /* 🙋 오늘 도와주세요를 누른 분(아직 안 끝난 것) */
  function helps(ids) { return (ids || []).filter(function (id) { var n = D.nudge[id]; return !!(n && n.status === 'open' && n.reply === '도와주세요'); }); }
  /* 🔔 폰 알람 — 서버(push?a=care)가 「진짜 그분의 팀장인가 · 방금 것인가」 를 다시 보고 보냄. 앱은 부르기만 · 답은 done(j) */
  function ring(id, what, done) {
    var f = function (tok) {
      if (!tok || typeof g.fetch !== 'function') { if (done) done(null); return; }
      try {
        g.fetch('/.netlify/functions/push?a=care', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: tok, id: id, what: what }) })
          .then(function (r) { return r.json(); }).then(function (j) { if (done) done(j || null); }, function () { if (done) done(null); });
      } catch (e) { if (done) done(null); }
    };
    if (typeof g.almkTok === 'function') T(function () { g.almkTok(f); return 0; }, 0);
    else f(T(function () { return g.OS.session.access_token; }, ''));
  }
  function rangTx(j, who) { return j && j.ok && j.sent ? who + ' 폰에도 알람이 갔어요 🔔' : j && j.ok ? who + ' 폰 알람은 꺼져 있어요(앱 안에는 떠요)' : '폰 알람은 못 보냈어요(앱 안에는 떠요)'; }
  /* ③ 보내기 — 하루 한 사람 한 번 · 범위(ids) 밖은 안 보냄 */
  function send(id, text, inScope, done) {
    var c = sb(); if (!c || !id || !text || D.nudge[id] || (typeof inScope === 'function' && !inScope(id))) return false;
    D.nudge[id] = { status: 'open', reply: '', mine: true };
    c.from('apex_todo_requests').insert({ to_user: id, text: String(text).slice(0, 400), kind: 'nudge', due: kDay(Date.now()) }).select('id').then(function (x) {
      if (x && x.error) { delete D.nudge[id]; T(function () { g.toast('보내지 못했어요 — 잠시 뒤 다시'); return 0; }, 0); }
      else {
        var rid = T(function () { return x.data[0].id; }, '');
        if (!rid) T(function () { g.toast('보냈어요 — 그분 「오늘의 미션」 맨 위에 떠요'); return 0; }, 0);
        if (rid) { D.nudge[id].id = rid; ring(rid, 'nudge', function (j) { D.nudge[id].rang = j; T(function () { g.toast('보냈어요 — ' + rangTx(j, '그분')); return 0; }, 0); if (typeof done === 'function') done(); }); }
      }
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
      '.tcm .rp{margin-top:6px;font-size:13px;font-weight:700;color:#0B8A4E}',
      '.tcm .td small{font-size:13px;color:#6B7684}'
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
    var sy = M.s ? say(M.s, { w: workOf(M.me) }) : null;
    if (!sy) return '';
    return '<div class="k">💛 내 숫자로 본 오늘 한마디</div><div class="tx">' + E(sy.cheer) + '</div>' +
      '<div class="td">' + sy.items.filter(function (x) { return !/^👉 지점장/.test(x.t); }).map(function (x) { return '<div>' + E(x.t) + (x.why ? ' <small>(' + E(x.why) + ')</small>' : '') + '</div>'; }).join('') + '</div>';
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
      else if (k === 'help') ring(r.id, 'help', function (j) { T(function () { g.toast('🙋 팀장님께 전했어요 — ' + rangTx(j, '팀장님')); return 0; }, 0); });
      minePaint();
    }, function () { M.sending = false; r.status = old.status; r.reply = old.reply; minePaint(); });
  }

  /* ── 🔔 알람을 누르고 들어왔을 때 — ?tc=mine → 오늘의 미션 💛 칸 · ?tc=help.<팀원> → 팀 아침 점검 그분 카드 ──
     앱이 닫혀 있었으면 주소(location.search)로 · 열려 있었으면 알람 일꾼(sw.js)이 보낸 go 로. 화면이 다 그려질 때까지 몇 번 더 봄. */
  function tryN(fn) { var n = 0; (function k() { if (T(fn, false) || ++n > 40) return; setTimeout(k, 500); })(); }
  function deep(u) {
    var m = /[?&]tc=(mine|help\.([0-9a-f-]{36}))(?:[&#]|$)/i.exec(String(u || '')); if (!m) return false;
    setTimeout(function () {
      if (m[1] === 'mine') tryN(function () { var b = g.document.getElementById('tcMine'); if (!b || b.style.display === 'none') return false; b.scrollIntoView({ block: 'center' }); return true; });
      else tryN(function () { return typeof g.amV2Help === 'function' && g.amV2Help(m[2]); });
    }, 400);
    return true;
  }
  T(function () {
    if (deep(g.location.search)) T(function () { g.history.replaceState(null, '', g.location.pathname + g.location.hash); return 0; }, 0);
    g.navigator.serviceWorker.addEventListener('message', function (e) { var m = (e && e.data) || {}; if (m.t === 'go' && m.go) deep(m.go); });
    return 0;
  }, 0);

  g.TEAM_CARE = { rule: RULE, load: load, person: person, send: send, helps: helps, ring: ring, data: D, mineHtml: mineHtml, answer: answer, deep: deep, _m: M };
})(typeof window !== 'undefined' ? window : this);
