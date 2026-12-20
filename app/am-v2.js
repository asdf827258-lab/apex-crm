/* ═══════════════════════════════════════════════════════════════════
   am-v2.js — ☀️ <b>팀 아침 점검 · 지점장 체크리스트</b> (판 X589)

   사장님 말씀 (2026-11-27) 「팀원들 아침 관리와 체크리스트 정리 하고 싶어」.

   ── 어디서 여나 ──────────────────────────────────────────────────
   ★ 새 오늘 화면 팀원 동그라미 밑 「📊 우리 팀 한눈에」 아래 한 줄 · 팀 한눈에 시트 맨 아래 단추 — 지점장 · 대표만(hwhoCan).
     아래 탭 띠 · 🎙/? 단추는 그대로(사장님 말씀 「그대로 둬」).

   ── 한 장에 셋 ───────────────────────────────────────────────────
   ① 팀원 한 줄씩 — 출근 · 오늘의 미션 네 칸 · 오늘 약속 · 오늘 전화
       출근 = 성장판이 읽은 출근(GB.rows lastAtt — 출근 현황과 같은 표)
       미션 = 팀원이 찍은 그날 체크판(GB.ckIt — 새 오늘 「🎯 오늘의 미션」 이 찍는 그 칸: 📞 d4·d5 · ✍️ d6·d8 · 🩺 d9 · 📣 d10)
              🤝 약속 미션은 팀원 기기에서만 끝났는지 알아(만났어요 · 이분 끝) — 그래서 여기서는 「오늘 약속 n곳」 으로만 적습니다(지어내지 않음).
       약속 = 배정 줄 약속(AR.db appt · 달력 · 챙기는 중과 같은 자) · 전화 = 성장판 그날 통수(GB.callDay — 팀 한눈에와 같은 자)
       활동 0 = 팀 한눈에(TEAM_V2.team)의 그 판정 그대로
       ⚠ 고객 정보 빈칸 = 팀 한눈에(TEAM_V2.team)의 gp — 오늘 화면 자비스 빈칸과 같은 자(HOME_V2.infoGapOf · 배정 DB 만) · 판 X691
         사장님 고름 (2026-12-03) 「지점장 팀 명단 줄」 — 줄마다 빨간 한 줄 · 넓은 칸을 누르면 빈칸 많은 분부터 · 카톡 문구에 팀원 이름 · 분 수만
     못 읽었으면 「…」 — 0 으로 안 적습니다(1번).
   ② 💬 아침 점검 카톡 문구 — 출근 전 · 미션 안 연 분 · 오늘 약속을 한 덩이로 <b>복사만</b>(보내기는 사장님이 · 저장 없음).
       👥 판 X788 — 팀이 둘 이상이면 📊 전체 한 줄 + 팀마다 「━ ○○팀 n명 ━」 덩이 · 팀 칩을 고르면 그 팀 문구만(그 팀 단톡방용).
       지점장은 명단이 처음부터 자기 팀(hwhoRoster)이라 「[날짜 ○○팀 아침 점검]」 한 덩이 + 지점장 체크리스트로 아침 미팅.
       팀원 이름만 들어가고 고객 이름은 안 들어갑니다.
   ③ 📋 지점장 체크리스트 — 실행 체크판 지점장 탭의 표(CK_LDR a 아침 · b 오전 · c 오후 · d 마감) 그대로.
       ✓ 는 있던 ckToggle('day', id) — 실행 체크판 · 달력과 같은 칸(새 저장 코드 없음).
       칸 옆 숫자(출근 전 · 활동 0 · 먼저 볼 사람)는 ①과 성장판(gbMiss)이 이미 센 것.

   ④ 🤖 판 X1073 — 맨 위 「어제 팀 돌아보기」(사장님 고름 2026-12-20 「안 B 만들기」): 👏 30P 달성 · 🟡 아쉬움 · 📵 기록 없음 세 칸 → 누르면 그 분들
       줄마다 어제 🏆 점수 · 📞 통수(GB.callDay) · 🎯 미션 n/4(GB.ckIt) · 💬 어제 돌아보기 카톡 복사 · 📊 우리 팀 한눈에 단추(빼지 않고 여기로).
       오늘 화면 팀 칸의 단추 둘은 요약 한 줄(sumHtml — 「어제 👏 · 🟡 · 📵 · 오늘 출근」)로 — 누르면 이 시트. 그 줄의 서버 읽기는 그날 한 번(soft).

   ── 깨지지 않게 ─────────────────────────────────────────────────
     · 서버에 새로 묻지 않습니다 — 있던 gbLoad · arLoad 를 안 읽었을 때만 부름.
     · 시트는 새 오늘 화면의 그 시트(HOME_V2.sheet) — 새 화면을 끄면 들어오는 단추도 같이 사라짐.
   점검: scripts/check-amv2.js
   ═══════════════════════════════════════════════════════════════════ */
(function (g) {
  'use strict';
  var MIS4 = [['📞', '전화 · 카톡', ['d4', 'd5']], ['✍️', '기록', ['d6', 'd8']], ['🩺', '내일 자료', ['d9']], ['📣', 'SNS', ['d10']]];
  var LDR = [['a', '☀️', '아침 · 출근 시간'], ['b', '👤', '오전 · 사람에게 물어서'], ['c', '🖥️', '오후 · 화면에서'], ['d', '🌙', '마감 · 퇴근 전']];
  var S = { q: '', tries: 0 };

  function E(s) {
    if (typeof g.osEsc === 'function') return g.osEsc(s == null ? '' : String(s));
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function T(fn, def) { try { var v = fn(); return (v === undefined || v === null) ? def : v; } catch (e) { return def; } }
  function Q(s) { return String(s == null ? '' : s).replace(/\\/g, '\\\\').replace(/'/g, "\\'"); }
  function el(id) { return g.document.getElementById(id); }
  function strip(s) { return String(s == null ? '' : s).replace(/<[^>]*>/g, ''); }

  function css() {
    var d = g.document;
    if (d.getElementById('amV2Css')) return;
    var C = [
      '.am2{--ink:#191F28;--sub:#4E5968;--sub2:#6B7684;--sub3:#8B95A1;--line2:#F2F4F6;--blue:#1A56DB;--blue-l:#EAF1FF;--pos:#0B8A4E;--pos-l:#E7F6EE;--warn:#C2410C;--warn-l:#FFF1E6;color:var(--ink);font-size:15px;line-height:1.45;word-break:keep-all}',
      '.am2 *{box-sizing:border-box}',
      '.am2 h1{font-size:22px;font-weight:800;letter-spacing:-.4px;margin:4px 0 2px}',
      '.am2 h2{display:flex;align-items:baseline;justify-content:space-between;font-size:18px;font-weight:800;margin:22px 2px 8px}.am2 h2 small{font-size:14px;font-weight:700;color:var(--blue)}',
      '.am2 .lead{font-size:14px;color:var(--sub2);margin:0 0 12px}',
      '.am2 .tg{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
      '.am2 .tt{display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:14px;border:0;border-radius:16px;background:#fff;font:inherit;color:inherit;text-align:left;cursor:pointer}',
      '.am2 .tt b{font-size:22px;font-weight:800}.am2 .tt b.w{color:var(--warn)}.am2 .tt span{font-size:13px;color:var(--sub2)}',
      '.am2 .tt.on{background:var(--ink);color:#fff}.am2 .tt.on span{color:#D1D6DB}.am2 .tt.on b.w{color:#FFB38A}',
      '.am2 .tt.wide{grid-column:1/-1}.am2 .tt b.gp{color:#F04452}.am2 .tt.on b.gp{color:#FF9AA2}',   /* 판 X691 */
      '.am2 .rows{background:#fff;border-radius:18px;padding:2px 16px;margin-top:12px}',
      '.am2 .r{display:block;width:100%;padding:12px 0;border:0;border-top:1px solid var(--line2);background:none;font:inherit;color:inherit;text-align:left;cursor:pointer}',
      '.am2 .r:first-child{border-top:0}',
      '.am2 .ra{display:flex;justify-content:space-between;align-items:center;gap:8px}',
      '.am2 .rn{font-size:16px;font-weight:700}.am2 .rn small{font-size:13px;font-weight:600;color:var(--sub3);margin-left:4px}',
      '.am2 .at{flex:none;font-size:13px;font-weight:700;padding:3px 10px;border-radius:99px;background:var(--line2);color:var(--sub2)}',
      '.am2 .at.ok{background:var(--pos-l);color:var(--pos)}.am2 .at.no{background:var(--warn-l);color:var(--warn)}',
      '.am2 .rb{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin-top:7px;font-size:13px;color:var(--sub2)}',
      '.am2 .md{display:inline-flex;gap:3px}.am2 .md i{font-style:normal;display:inline-grid;place-items:center;min-width:28px;height:24px;padding:0 4px;border-radius:8px;background:var(--line2);opacity:.45;font-size:13px}',
      '.am2 .md i.on{background:var(--blue-l);opacity:1}',
      '.am2 .rb em{font-style:normal;font-weight:700;color:var(--warn)}.am2 .rb b{color:var(--ink)}',
      '.am2 .rb em.gp{flex-basis:100%;color:#F04452}',   /* 판 X691 */
      '.am2 .btn{display:flex;align-items:center;justify-content:center;height:52px;width:100%;border:0;border-radius:14px;font:inherit;font-size:16px;font-weight:700;cursor:pointer;margin-top:10px}',
      '.am2 .btn.p{background:var(--blue);color:#fff}.am2 .btn.g{background:#fff;color:var(--ink)}',
      '.am2 .msg{white-space:pre-wrap;background:#FFFBEA;border:1px solid #F5E3A3;border-radius:14px;padding:12px 14px;font-size:14px;line-height:1.6;margin-top:10px}',
      '.am2 .ck{background:#fff;border-radius:18px;padding:4px 16px;margin-top:8px}',
      '.am2 .ckh{display:flex;justify-content:space-between;align-items:center;font-size:14px;font-weight:800;color:var(--sub);padding:12px 0 4px}.am2 .ckh span{color:var(--blue)}',
      '.am2 .ci{display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid var(--line2)}',
      '.am2 .cb{flex:none;width:44px;height:44px;border:0;border-radius:12px;background:var(--line2);font:inherit;font-size:18px;font-weight:800;color:#fff;cursor:pointer}',
      '.am2 .cb.on{background:var(--pos)}',
      '.am2 .ct{flex:1;min-width:0}.am2 .ct b{display:block;font-size:15px;font-weight:700}.am2 .ct small{display:block;font-size:13px;color:var(--sub2)}',
      '.am2 .ci.on .ct b{color:var(--sub2);text-decoration:line-through}',
      '.am2 .ct em{font-style:normal;font-weight:700;color:var(--warn)}',
      '.am2 .cg{flex:none;height:40px;padding:0 8px;border:0;background:none;font:inherit;font-size:14px;font-weight:700;color:var(--blue);cursor:pointer}',
      '.am2 .wait{padding:28px 4px;text-align:center;color:var(--sub2);font-size:15px}',
      '.am2 .foot{font-size:13px;color:var(--sub3);margin-top:12px}',
      /* 👥 판 X788 — 팀 칩 · 팀 머리 */
      '.am2 .tc{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}',
      '.am2 .tch{flex:none;height:44px;padding:0 14px;border:0;border-radius:99px;background:#fff;font:inherit;font-size:14px;font-weight:700;color:var(--sub);cursor:pointer}',
      '.am2 .tch small{font-size:13px;color:var(--sub3);margin-left:2px}.am2 .tch.on{background:var(--ink);color:#fff}.am2 .tch.on small{color:#D1D6DB}',
      '.am2 .tgh{display:flex;justify-content:space-between;align-items:center;font-size:14px;font-weight:800;color:var(--sub);padding:14px 0 4px;border-top:6px solid var(--line2)}',
      '.am2 .tgh:first-child{border-top:0}.am2 .tgh span{font-size:13px;color:var(--sub3)}',
      /* 🤖 판 X1073 — 어제 팀 돌아보기(맨 위) */
      '.am2 .yh{display:flex;align-items:baseline;justify-content:space-between;gap:8px;font-size:18px;font-weight:800;margin:4px 2px 8px}.am2 .yh small{font-size:15px;font-weight:700;color:var(--sub2)}',
      '.am2 .yg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}',
      '.am2 .yt{display:flex;flex-direction:column;align-items:flex-start;gap:2px;min-height:76px;padding:12px;border:0;border-radius:16px;background:#fff;font:inherit;color:inherit;text-align:left;cursor:pointer}',
      '.am2 .yt b{font-size:22px;font-weight:800}.am2 .yt span{font-size:15px;color:var(--sub2);font-weight:700}',
      '.am2 .yt.g b{color:var(--pos)}.am2 .yt.y b{color:#B45309}.am2 .yt.n b{color:var(--sub2)}',
      '.am2 .yt.on{background:var(--ink);color:#fff}.am2 .yt.on b{color:#fff}.am2 .yt.on span{color:#D1D6DB}',
      '.am2 .yrs{background:#fff;border-radius:18px;padding:2px 16px;margin-top:10px}',
      '.am2 .yr{display:block;width:100%;min-height:56px;padding:11px 0;border:0;border-top:1px solid var(--line2);background:none;font:inherit;color:inherit;text-align:left;cursor:pointer}.am2 .yr:first-child{border-top:0}',
      '.am2 .yr .ra em{flex:none;font-style:normal;font-size:15px;font-weight:800}.am2 .yr .ra em.g{color:var(--pos)}.am2 .yr .ra em.y{color:#B45309}.am2 .yr .ra em.n{color:var(--sub2)}',
      '.am2 .yr .yb{margin-top:4px;font-size:15px;color:var(--sub2)}.am2 .yr .yb b{color:var(--ink)}',
      '.am2 .y0{padding:16px 2px;font-size:15px;color:var(--sub2);text-align:center}',
      '.am2 .tvb{display:flex;justify-content:space-between;align-items:center;width:100%;min-height:52px;margin-top:10px;padding:0 16px;border:0;border-radius:14px;background:#fff;font:inherit;font-size:16px;font-weight:700;color:var(--ink);cursor:pointer}.am2 .tvb span{color:#B0B8C1;font-size:18px}'
    ];
    var s = d.createElement('style'); s.id = 'amV2Css'; s.textContent = C.join('\n');
    (d.head || d.documentElement).appendChild(s);
  }
  function sheet(inner) { css(); try { g.HOME_V2.sheet('<div class="am2" data-am="1">' + inner + '</div>'); return true; } catch (e) { return false; } }
  function close() { try { g.HOME_V2.close(); } catch (e) {} }

  /* ── 읽기 — 있던 창고만 ─────────────────────────────────────────── */
  function GBo() { return T(function () { return g.GB; }, null); }
  function ready() { var B = GBo(); return !!(B && B.loaded && !B.busy); }
  function ensure() {
    try { if (g.AR && !g.AR.loaded && typeof g.arLoad === 'function') g.arLoad(); } catch (e) {}
    try { var B = GBo(); if (B && !B.loaded && !B.busy && typeof g.gbLoad === 'function') g.gbLoad(); } catch (e2) {}
  }
  function today() { return T(function () { return g.mcalToday(); }, '') || new Date().toISOString().slice(0, 10); }
  function dayLabel() { var t = today(), d = new Date(t + 'T00:00:00Z'); return (+t.slice(5, 7)) + '/' + (+t.slice(8, 10)) + '(' + '일월화수목금토'.charAt(d.getUTCDay()) + ')'; }
  function apptsOf(id) {
    var td = today();
    if (!T(function () { return g.AR.loaded; }, false)) return null;
    return (T(function () { return g.AR.db; }, []) || []).filter(function (r) { return r && r.who === id && r.appt && String(r.appt).slice(0, 10) === td; })
      .map(function (r) { return String(r.appt).slice(11, 16); }).sort();
  }
  /* ══ 🏆 판 X780 — 600클럽 어제 · 오늘 점수 (사장님 말씀 2026-12-08 「응 자동으로」 — 아침점검 카톡 🏆 · 🟡 · 👥 줄) ══
     팀원 폰이 오늘 화면을 그릴 때 내 daily_checks c600 줄에 적어 둔 총점(tp · 창마다 [점수, 시각])을 <b>읽기만</b> 합니다.
     ★ 서버는 이 덩어리 한 번(select · 1분에 한 번 · 시트를 열었을 때만) — 쓰기 없음 · 새 표 없음(읽기 규칙 = 지점장 · 관리자 · 대표, migration_24).
     ★ 「어제」 = 지난 영업일(월요일이면 금요일). 앱을 안 열어 줄이 없으면 「기록 없음」 — 0 으로 지어내지 않음.
     ★ 점수 = 그날 마지막으로 앱을 열었을 때 센 총점(통화 · 만남 · 계약 · 증권 · SNS 기록 + [했어요] · ＋). */
  var C6R = { at: 0, busy: false, ok: false, by: {}, yd: '', td: '', tried: '' };
  function prevBiz(td) { var d = new Date(td + 'T00:00:00Z'); do { d.setUTCDate(d.getUTCDate() - 1); } while (d.getUTCDay() === 0 || d.getUTCDay() === 6); return d.toISOString().slice(0, 10); }
  function tpOf(it) {
    var t = it && it.tp, best = null, k; if (!t || typeof t !== 'object') return null;
    for (k in t) if (Object.prototype.hasOwnProperty.call(t, k) && t[k] && (!best || +t[k][1] > +best[1])) best = t[k];
    return best ? (+best[0] || 0) : null;
  }
  /* 🤖 판 X1073 — soft = 오늘 화면 요약 줄에서: <b>그날 한 번만</b>(읽었거나 한 번 해 봤으면 다시 안 부름 · 7번). 시트를 열면 예전처럼 1분에 한 번. */
  function c6Load(ids, soft) {
    var sb = T(function () { return g.osClient(); }, null), now = Date.now(), td = today();
    if (!sb || !ids.length || C6R.busy || (C6R.ok && C6R.td === td && now - C6R.at < 60000)) return;
    if (soft && (C6R.tried === td || (C6R.ok && C6R.td === td))) return;
    var yd = prevBiz(td); C6R.busy = true; C6R.at = now; C6R.tried = td;
    try {
      sb.from('daily_checks').select('member_id,check_date,items').eq('scope', 'c600').in('member_id', ids).gte('check_date', yd).lte('check_date', td).then(function (r) {
        C6R.busy = false; if (!r || r.error) { sumPaint(); return; }
        var by = {}; (r.data || []).forEach(function (w) {
          if (!w || !w.member_id) return; var d = String(w.check_date || '').slice(0, 10);
          by[w.member_id] = by[w.member_id] || {}; if (d === td) by[w.member_id].t = w.items || {}; else if (d === yd) by[w.member_id].y = w.items || {};
        });
        C6R.by = by; C6R.yd = yd; C6R.td = td; C6R.ok = true; repaint(); sumPaint();
      }, function () { C6R.busy = false; });
    } catch (e) { C6R.busy = false; }
  }
  /* 🏆 그분 600클럽 — 못 읽었으면 null · 줄이 없으면 y/t = null(기록 없음) */
  function c6Of(id) {
    if (!C6R.ok) return null;
    var b = C6R.by[id] || {}, gy = (b.y && +b.y.goal) || 30, gt = (b.t && +b.t.goal) || gy;
    return { y: b.y ? tpOf(b.y) : null, yg: gy, t: b.t ? tpOf(b.t) : null, tg: gt };
  }
  /* 👥 동행 후보 = 배정 DB 에서 PC(청약) 칸인 분 수(오늘 권유의 「더 하면」 과 같은 칸) — 고객 이름은 안 씀
     판 X858 — 칸 뜻은 APEX_STAGE.posOf 한 곳(옛 뜻 「CS」 로 적힌 청약 중인 분도 PC 칸) */
  function pcOf(id) {
    if (!T(function () { return g.AR.loaded; }, false)) return null;
    return (T(function () { return g.AR.db; }, []) || []).filter(function (r) {
      return r && r.who === id && T(function () { return g.APEX_STAGE.posOf(String(r.stage || '미접촉'), r.cAt).k; }, String(r.stage || '')) === 'PC';
    }).length;
  }
  function md(ds) { return (+String(ds).slice(5, 7)) + '/' + (+String(ds).slice(8, 10)); }
  /* ══ 600클럽 읽기 끝 ══ */
  /* 한 분 — 못 읽은 칸은 null */
  function one(t) {
    var B = GBo() || {}, gd = T(function () { return g.gbDay(0); }, ''), cd = T(function () { return g.ckDayK(); }, '');
    var row = null; (B.rows || []).forEach(function (r) { if (r && r.id === t.id) row = r; });
    var it = ready() ? (T(function () { return B.ckIt[t.id][cd]; }, {}) || {}) : null;
    var mis = it ? MIS4.map(function (m) { return m[2].every(function (k) { return !!it[k]; }); }) : null;
    return {
      id: t.id, nm: t.nm, tm: t.tm, call: t.call, zero: t.zero, gp: t.gp || null,
      att: ready() ? !!(row && row.lastAtt === gd) : null,
      mis: mis, misN: mis ? mis.filter(Boolean).length : null,
      ap: apptsOf(t.id), c6: c6Of(t.id), pc: pcOf(t.id)
    };
  }
  /* 🧹 판 X784 · 사장님 말씀 (2026-12-09) 「인원수만 + 테스트 계정 빼기」 — 성장판 명단(GB.rows · 출근 현황과 같은 표)에 없는 분은 뺌.
     「AI 상담원 · 본부장(관리자) · 셀프검증계정」 처럼 고객 담당(CM.who)에만 걸려 있는 계정이 여기 들던 자리. 명단을 못 읽었으면 예전처럼 다(1번). */
  function roster() {
    var B = GBo(), on = {}, has = !!(B && B.loaded && B.rows && B.rows.length);
    if (has) B.rows.forEach(function (r) { if (r && r.id) on[r.id] = 1; });
    return (T(function () { return g.TEAM_V2.team(); }, []) || []).filter(function (t) { return t && !t.me && (!has || on[t.id]); });
  }
  function rosterIds() { return roster().map(function (t) { return t.id; }); }
  function team() { return roster().map(one); }
  /* 👥 판 X788 · 사장님 말씀 (2026-12-09) 「아침 카톡 정리를 팀별로 깔끔하게 정리 · 지점장들은 내 팀원에 대한 보고를 아침에 미팅 체크」
     팀 = 팀 한눈에(TEAM_V2.team)의 tm 그대로(성장판 팀 이름) — 새로 세지 않음. 「소속 없음」 은 맨 끝.
     지점장은 명단부터 자기 팀만(hwhoRoster) → 팀이 하나라 칩 없이 「○○팀 아침 점검」 · 대표 · 본부장은 팀 칩으로 한 팀씩 골라 그 팀 문구만 복사. */
  var NOTM = '소속 없음';
  function tmOf(t) { return (t && t.tm) || NOTM; }
  function teamsOf(L) {
    var o = []; L.forEach(function (t) { if (o.indexOf(tmOf(t)) < 0) o.push(tmOf(t)); });
    return o.filter(function (k) { return k !== NOTM; }).concat(o.indexOf(NOTM) >= 0 ? [NOTM] : []);
  }
  function inTm(L, k) { return L.filter(function (t) { return tmOf(t) === k; }); }
  function scoped(A) { if (S.tm && teamsOf(A).indexOf(S.tm) < 0) S.tm = ''; return S.tm ? inTm(A, S.tm) : A; }
  /* 🏠 판 X812 · 사장님 말씀 (2026-12-10) 「응 내 팀부터」 — 전 팀이 보이는 분(본부장 · branch_manager 같은 지점장 등)도 처음 열면 내 팀 칩부터.
     대표 · 관리자 · 마스터는 전체 그대로. 팀은 팀 한눈에 tm 과 같은 길(arTeamOf → arTeamName). 명단을 다 읽은 뒤 한 번만 정함(S.want) · 칩을 누르면 그게 우선. */
  function myTm() {
    if (T(function () { return g.osIsOwner(); }, false)) return '';
    var r = T(function () { return g.osRole(); }, '') || '';
    if (r === 'admin' || r === 'owner' || r === 'master') return '';
    var me = T(function () { return g.arMyId(); }, '') || '', tid = me ? T(function () { return g.arTeamOf(me); }, '') : '';
    return (tid && T(function () { return g.arTeamName(tid); }, '')) || '';
  }
  function tmName(L) { var ks = teamsOf(L); return ks.length === 1 && ks[0] !== NOTM ? ks[0] : ''; }
  function sortL(L) {
    if (S.q === 'gap') return L.slice().sort(function (a, b) { return (b.gp ? b.gp.n : 0) - (a.gp ? a.gp.n : 0); });   /* 판 X691 — 빈칸 많은 분부터 */
    return L.slice().sort(function (a, b) {
      var x = (a.att === false ? 0 : 1) - (b.att === false ? 0 : 1); if (x) return x;
      return (a.misN || 0) - (b.misN || 0);
    });
  }
  function counts(L) {
    var c = { noatt: 0, nomis: 0, ap: 0, apN: 0, zero: 0, gp: 0, gpN: 0, gpOk: false };
    L.forEach(function (t) {
      if (t.att === false) c.noatt++;
      if (t.misN === 0) c.nomis++;
      if (t.ap && t.ap.length) { c.ap += t.ap.length; c.apN++; }
      if (t.zero) c.zero++;
      if (t.gp) { c.gpOk = true; if (t.gp.n) { c.gp++; c.gpN += t.gp.n; } }
    });
    return c;
  }

  /* ── ① 팀원 한 줄씩 ─────────────────────────────────────────────── */
  function rowHtml(t) {
    var at = t.att == null ? '<span class="at">출근 …</span>' : t.att ? '<span class="at ok">출근 ✓</span>' : '<span class="at no">출근 전</span>';
    var md = t.mis ? '<span class="md" aria-label="오늘의 미션 ' + t.misN + ' / 4">' + MIS4.map(function (m, i) { return '<i class="' + (t.mis[i] ? 'on' : '') + '" title="' + E(m[1]) + '">' + m[0] + '</i>'; }).join('') + '<b style="margin-left:4px;font-size:13px">' + t.misN + '/4</b></span>' : '<span>미션 …</span>';
    var ap = t.ap == null ? '🤝 …' : t.ap.length ? '🤝 약속 <b>' + t.ap.length + '곳</b>' + (t.ap[0] ? ' · ' + E(t.ap[0]) + '부터' : '') : '🤝 약속 없음';
    return '<button type="button" class="r" onclick="amV2Member(\'' + Q(t.id) + '\')"><div class="ra"><div class="rn">' + E(t.nm) + '<small>' + E(t.tm) + '</small></div>' + at + '</div>' +
      '<div class="rb">' + md + '<span>' + ap + '</span><span>📞 ' + (t.call == null ? '…' : t.call + '통') + '</span>' + c6Span(t) + (t.zero ? '<em>오늘 활동 0</em>' : '') +
      (t.gp && t.gp.n ? '<em class="gp">⚠ 고객 정보 빈칸 ' + t.gp.n + '분 — ' + t.gp.c.map(function (x) { return x.e + ' ' + E(x.t) + ' ' + x.n; }).join(' · ') + '</em>' : '') + '</div></button>';
  }
  function c6Span(t) {
    if (!t.c6) return C6R.ok ? '' : '<span>🏆 …</span>';
    var y = t.c6.y, n = t.c6.t;
    return '<span>🏆 어제 ' + (y == null ? '기록 없음' : '<b>' + y + 'P</b>' + (y >= t.c6.yg ? ' 👏' : '')) + ' · 오늘 ' + (n == null ? '아직' : '<b>' + n + 'P</b>') + '</span>';
  }
  /* ── ② 아침 점검 카톡 문구 — 복사만 ─────────────────────────────── */
  function hitOf(t) { return !!(t.c6 && t.c6.y != null && t.c6.y >= t.c6.yg); }
  /* 한 팀 덩이 — 판 X788 부터 ✅ 출근 · ⏰ 출근 전을 한 줄로(팀마다 줄이 늘어서) · 📵 은 「600클럽을 읽었고 누가 하나라도 적었을 때」 */
  function lines(L) {
    var c = counts(L), na = L.filter(function (t) { return t.att === false; }), nm = L.filter(function (t) { return t.misN === 0; }), ap = L.filter(function (t) { return t.ap && t.ap.length; });
    var nmOf = function (t) { return String(t.nm || '').replace(/님$/, ''); };
    var out = [];
    if (ready()) out.push('✅ 출근 ' + (L.length - c.noatt) + ' / ' + L.length + '명' + (na.length ? ' · ⏰ 출근 전 ' + na.length + '명' : ''));   /* 판 X786 · 사장님 말씀 (2026-12-09) 「응 줄여줘」 — ⏰ · 🎯 도 이름 대신 인원수(누군지는 시트 줄에서) */
    /* 🏆 판 X780 — 어제 600클럽 · 30P 넘김(박수) · 아쉬운 분(판 X810 — 「못 채움」 대신 같이 채우자는 말) · 기록 없음 — 읽은 뒤에만
       🤖 판 X1073 — 그 세 줄은 yLines 한 곳(어제 돌아보기 카톡도 같은 줄) */
    out = out.concat(yLines(L));
    if (ap.length) out.push('🤝 오늘 약속: ' + ap.map(function (t) { return nmOf(t) + ' ' + t.ap.length + '곳'; }).join(' · '));
    var pc = L.filter(function (t) { return t.pc; }).sort(function (a, b) { return b.pc - a.pc; });
    if (pc.length) out.push('👥 동행 후보(PC): ' + pc.map(function (t) { return nmOf(t) + ' ' + t.pc + '분'; }).join(' · '));
    if (nm.length) out.push('🎯 미션 아직 안 연 분 ' + nm.length + '명');
    var gq = L.filter(function (t) { return t.gp && t.gp.n; }).sort(function (a, b) { return b.gp.n - a.gp.n; });   /* 판 X691 — 팀원 이름 · 분 수만 */
    if (gq.length) out.push('📋 고객 정보 빈칸: ' + gq.map(function (t) { return nmOf(t) + ' ' + t.gp.n + '분'; }).join(' · ') + ' — 고객 창 「고치기」 에서 채워 주세요');
    return out;
  }
  /* ══ 🤖 판 X1073 — 어제 팀 돌아보기 (사장님 고름 2026-12-20 「안 B 만들기」 · 팀장 화면 팀원 어제 한눈에) ══
     ★ 새로 세지 않습니다 — 🏆 어제 점수 = 위 600클럽 줄(c6Of · 지난 영업일) · 📞 어제 통수 = 성장판 그날 통수(GB.callDay — 팀 한눈에와 같은 자)
       · 🎯 어제 미션 = 그날 체크판(GB.ckIt — 오늘 점검 네 칸과 같은 MIS4). 못 읽었으면 「…」 · 앱을 안 연 분은 「기록 없음」 — 0 으로 안 적음(1번).
     ★ 세 칸(👏 달성 · 🟡 아쉬움 · 📵 기록 없음)의 판정은 hitOf 와 카톡 yLines 가 쓰는 그 자 하나(5번). */
  function yKind(t) { if (!t.c6) return ''; if (t.c6.y == null) return 'none'; return t.c6.y >= t.c6.yg ? 'hit' : 'low'; }
  function yLines(L) {
    var out = []; if (!C6R.ok) return out;
    var nmOf = function (t) { return String(t.nm || '').replace(/님$/, ''); };
    var hit = L.filter(hitOf).sort(function (a, b) { return b.c6.y - a.c6.y; });
    var low = L.filter(function (t) { return yKind(t) === 'low'; }).sort(function (a, b) { return b.c6.y - a.c6.y; });
    var none = L.filter(function (t) { return yKind(t) === 'none'; });
    var anyY = Object.keys(C6R.by).some(function (k) { return C6R.by[k] && tpOf(C6R.by[k].y) != null; });   /* 누가 하나라도 어제 적었나 — 읽은 명단 전원 기준(고른 팀 하나만 보고 판단 안 함) */
    var yl = md(C6R.yd);
    if (hit.length) out.push('🏆 어제(' + yl + ') 목표 달성 👏 ' + hit.map(function (t) { return nmOf(t) + ' ' + t.c6.y; }).join(' · '));
    if (low.length) out.push('🟡 아쉬운 분 · 오늘 같이 채워요 💪 ' + low.map(function (t) { return nmOf(t) + ' ' + t.c6.y; }).join(' · '));
    if (none.length && anyY) out.push('📵 어제 기록 없음 ' + none.length + '명');   /* 판 X784 — 이름 대신 인원수만(40명씩 늘어서 단톡방에서 안 읽힘) */
    return out;
  }
  function ydOf() { return C6R.ok ? C6R.yd : prevBiz(today()); }
  function ydLabel() { var y = ydOf(), d = new Date(y + 'T00:00:00Z'); return md(y) + ' ' + '일월화수목금토'.charAt(d.getUTCDay()); }
  /* 어제 📞 · 🎯 — 성장판을 읽었으면 숫자(그날 줄이 없으면 정말 0) · 못 읽었으면 null */
  function yAct(id) {
    if (!ready()) return { call: null, misN: null };
    var B = GBo() || {}, yd = ydOf(), it = T(function () { return B.ckIt[id][yd]; }, null) || {};
    return { call: +(T(function () { return B.callDay[id][yd]; }, 0) || 0), misN: MIS4.filter(function (m) { return m[2].every(function (k) { return !!it[k]; }); }).length };
  }
  function yCount(L) {
    var c = { hit: 0, low: 0, none: 0 };
    L.forEach(function (t) { var k = yKind(t); if (k) c[k]++; });
    return c;
  }
  function yRow(t) {
    var k = yKind(t), a = yAct(t.id), em;
    if (k === 'hit') em = '<em class="g">🏆 ' + t.c6.y + 'P 👏</em>';
    else if (k === 'low') em = '<em class="y">🏆 ' + t.c6.y + 'P · ' + (t.c6.yg - t.c6.y) + 'P 모자람</em>';
    else if (k === 'none') em = '<em class="n">📵 기록 없음</em>';
    else em = '<em class="n">🏆 …</em>';
    return '<button type="button" class="yr" onclick="amV2Member(\'' + Q(t.id) + '\')"><div class="ra"><div class="rn">' + E(t.nm) + '<small>' + E(t.tm) + '</small></div>' + em + '</div>' +
      '<div class="yb">📞 어제 ' + (a.call == null ? '…' : '<b>' + a.call + '통</b>') + ' · 🎯 미션 ' + (a.misN == null ? '…' : '<b>' + a.misN + '/4</b>') + '</div></button>';
  }
  function ySec(L) {
    var c = yCount(L), ok = C6R.ok;
    if (ok && S.y == null) S.y = c.low ? 'low' : (c.none ? 'none' : (c.hit ? 'hit' : ''));   /* 처음 열면 같이 채울 분(🟡)부터 */
    var tile = function (k, cls, lab) {
      return '<button type="button" class="yt ' + cls + (S.y === k ? ' on' : '') + '" onclick="amV2Y(\'' + k + '\')"><b>' + (ok ? c[k] + '명' : '…') + '</b><span>' + lab + '</span></button>';
    };
    var R = ok && S.y ? L.filter(function (t) { return yKind(t) === S.y; }).sort(function (a, b) { return ((b.c6 && b.c6.y) || 0) - ((a.c6 && a.c6.y) || 0); }) : [];
    var body = !ok ? '<div class="y0">' + (C6R.busy ? '어제 600클럽 점수를 읽는 중이에요…' : '어제 점수를 못 읽었어요 — 잠시 뒤 다시 열어 주세요') + '</div>'
      : !S.y ? '<div class="y0">칸을 누르면 그 분들 어제 기록이 나와요</div>'
      : R.length ? '<div class="yrs">' + R.map(yRow).join('') + '</div>' : '<div class="y0">해당하는 분이 없어요</div>';
    return '<div class="yh">🤖 어제(' + E(ydLabel()) + ') 팀 돌아보기<small>' + L.length + '명</small></div>' +
      '<div class="yg">' + tile('hit', 'g', '👏 30P 달성') + tile('low', 'y', '🟡 아쉬움') + tile('none', 'n', '📵 기록 없음') + '</div>' + body +
      (ok ? '<button type="button" class="btn p" onclick="amV2YCopy()">💬 어제 돌아보기 카톡 문구 복사</button>' : '') +
      (typeof g.teamV2Open === 'function' ? '<button type="button" class="tvb" onclick="teamV2Open()">📊 우리 팀 한눈에 (목표 · 실적)<span>›</span></button>' : '');
  }
  /* 💬 어제 돌아보기 카톡 — 팀원 이름 · 점수 · 통수만(고객 이름 없음) · 복사만 */
  function yText(L) {
    var out = ['[' + ydLabel().replace(' ', '(') + ') 어제 돌아보기' + (tmName(L) ? ' · ' + tmName(L) : '') + ']'].concat(yLines(L));
    if (ready()) { var n = 0; L.forEach(function (t) { n += yAct(t.id).call || 0; }); out.push('📞 어제 팀 전화 ' + n + '통'); }
    out.push('', '오늘도 30P 같이 채워요 💪');
    return out.join('\n');
  }
  /* 🏠 오늘 화면 팀 칸 한 줄 — 단추 둘(📊 팀 한눈에 · ☀️ 아침 점검)을 이 한 줄로. 누르면 위 시트(맨 위가 어제 돌아보기). 지점장 · 대표만. */
  function sumHtml() {
    if (!T(function () { return g.hwhoCan(); }, false)) return '';
    var L = roster(); if (!L.length) return '';
    c6Load(L.map(function (t) { return t.id; }), true);
    var M = L.map(function (t) { return { id: t.id, c6: c6Of(t.id) }; }), c = yCount(M), ch = [];
    if (C6R.ok) ch.push('<span class="g">👏 달성 ' + c.hit + '</span>', '<span class="y">🟡 아쉬움 ' + c.low + '</span>', '<span>📵 ' + c.none + '</span>');
    else ch.push('<span>' + (C6R.busy ? '어제 점수 읽는 중…' : '어제 점수 못 읽음') + '</span>');
    if (ready()) { var gd = T(function () { return g.gbDay(0); }, ''), on = {}; (GBo().rows || []).forEach(function (r) { if (r && r.lastAtt === gd) on[r.id] = 1; });
      ch.push('<span>오늘 출근 ' + L.filter(function (t) { return on[t.id]; }).length + '/' + L.length + '</span>'); }
    return '<button type="button" class="tmsum" id="hv2TmSum" onclick="amV2Open()"><b>👥 우리 팀 · 어제(' + E(md(ydOf())) + ') 돌아보기<span>›</span></b><div class="l">' + ch.join('') + '</div></button>';
  }
  function sumPaint() { var e = el('hv2TmSum'); if (e) { try { e.outerHTML = sumHtml(); } catch (x) {} } }
  /* ══ 어제 팀 돌아보기 끝 ══ */
  /* 👥 판 X788 — 팀이 둘 이상이면 📊 전체 한 줄 + 「━ ○○팀 n명 ━」 덩이로 · 한 팀이면(지점장 · 팀 칩 고름) 제목에 팀 이름 */
  function msgText(L) {
    var ks = teamsOf(L), out;
    if (ks.length < 2) out = ['[' + dayLabel() + ' ' + (tmName(L) ? tmName(L) + ' ' : '') + '아침 점검]'].concat(lines(L));
    else {
      var c = counts(L);
      out = ['[' + dayLabel() + ' 아침 점검 · ' + ks.length + '개 팀]'];
      if (ready()) out.push('📊 전체 출근 ' + (L.length - c.noatt) + ' / ' + L.length + '명' + (C6R.ok ? ' · 어제 목표 달성 ' + L.filter(hitOf).length + '명' : ''));
      ks.forEach(function (k) { var M = inTm(L, k); out.push('', '━ ' + k + ' ' + M.length + '명 ━'); out = out.concat(lines(M)); });
    }
    out.push('');
    /* 끝 두 줄 — 판 X733 부터 미션 네 줄은 600클럽으로 합쳐져 600클럽 한 줄 + 아침 구호(12-02 사장님 결정) */
    out.push('🏆 오늘 30P = 「고객관리 [600클럽]」 펴서 위에서부터! (지점장 40P)');
    out.push('부정 ✕ 행동 ○ 오케이!');
    return out.join('\n');
  }
  /* ── ③ 지점장 체크리스트 — 실행 체크판 지점장 표 그대로 ──────────── */
  function hintOf(kind, c) {
    if (!ready()) return '';
    if (kind === 'att') return c.noatt ? '출근 전 ' + c.noatt + '명' : '전원 출근';
    if (kind === 'noact') return c.zero ? '오늘 활동 0 · ' + c.zero + '명' : '';
    if (kind === 'miss') { var n = T(function () { return g.gbMiss(g.gbScope()).length; }, null); return n ? '먼저 볼 사람 ' + n + '명' : ''; }
    return '';
  }
  function ckHtml(c) {
    var D = T(function () { return g.CK_LDR; }, null); if (!D || typeof g.ckLoad !== 'function') return '';
    var on = T(function () { return g.ckLoad('day'); }, {}) || {}, all = 0, done = 0;
    var body = LDR.map(function (gp) {
      var L = D[gp[0]] || []; if (!L.length) return '';
      var k = 0;
      var rows = L.map(function (x) {
        var id = x[0], v = !!on[id], hint = hintOf(x[5] || '', c); all++; if (v) { k++; done++; }
        return '<div class="ci' + (v ? ' on' : '') + '"><button type="button" class="cb' + (v ? ' on' : '') + '" aria-label="' + E(strip(x[1])) + (v ? ' 되돌리기' : ' 했어요') + '" onclick="amV2Ck(\'' + Q(id) + '\')">' + (v ? '✓' : '') + '</button>' +
          '<div class="ct"><b>' + E(strip(x[1])) + '</b>' + ((x[2] || hint) ? '<small>' + (hint ? '<em>' + E(hint) + '</em>' + (x[2] ? ' · ' : '') : '') + E(strip(x[2] || '')) + '</small>' : '') + '</div>' +
          (x[4] ? '<button type="button" class="cg" onclick="amV2Go(\'' + Q(x[4]) + '\')">' + E(x[3] || '가기') + ' ›</button>' : '') + '</div>';
      }).join('');
      return '<div class="ckh">' + gp[1] + ' ' + E(gp[2]) + '<span>' + k + ' / ' + L.length + '</span></div>' + rows;
    }).join('');
    return '<h2>📋 지점장 체크리스트<small>' + done + ' / ' + all + '</small></h2><div class="ck">' + body + '</div>' +
      '<div class="foot">실행 체크판 지점장 탭과 같은 칸이에요 — 여기서 누르면 거기도, 달력도 같이 바뀌어요</div>';
  }

  function html() {
    c6Load(rosterIds());   /* 🏆 판 X780 — 명단 먼저 읽고 · 판 X784 — 테스트 계정 뺀 같은 명단 */
    var A = team();
    if (!A.length) return '<h1>☀️ 팀 아침 점검</h1><div class="wait">팀 명단을 읽는 중이에요…</div>' + ckHtml(counts([]));
    var ks = teamsOf(A);
    if (S.want && ready()) { S.want = false; var mk = myTm(); if (mk && ks.length > 1 && ks.indexOf(mk) >= 0) S.tm = mk; }   /* 🏠 판 X812 — 처음엔 내 팀부터 */
    var L0 = scoped(A), nmT = tmName(L0), c = counts(L0);   /* 👥 판 X788 — 고른 팀(지점장은 처음부터 자기 팀) */
    var chips = ks.length > 1 ? '<div class="tc">' + [''].concat(ks).map(function (k) {
      return '<button type="button" class="tch' + (S.tm === k ? ' on' : '') + '" onclick="amV2T(\'' + Q(k) + '\')">' + E(k || '전체') + ' <small>' + (k ? inTm(A, k).length : A.length) + '</small></button>';
    }).join('') + '</div>' : '';
    var L = L0.filter(function (t) {
      if (S.q === 'noatt') return t.att === false; if (S.q === 'nomis') return t.misN === 0; if (S.q === 'ap') return !!(t.ap && t.ap.length); if (S.q === 'zero') return !!t.zero;
      if (S.q === 'gap') return !!(t.gp && t.gp.n);
      return true;
    });
    var r = ready();
    var tile = function (k, big, lab, warn) { return '<button type="button" class="tt' + (S.q === k ? ' on' : '') + '" onclick="amV2Q(\'' + k + '\')"><b class="' + (warn ? 'w' : '') + '">' + big + '</b><span>' + lab + '</span></button>'; };
    var tks = teamsOf(L), rowsH = tks.length > 1 ? tks.map(function (k) {   /* 👥 판 X788 — 팀이 둘 이상이면 팀마다 머리 한 줄(출근 n / 전원) 밑에 그 팀 줄 */
      var M = inTm(L, k), cm = counts(M);
      return '<div class="tgh">' + E(k) + '<span>' + M.length + '명' + (r ? ' · 출근 ' + (M.length - cm.noatt) + ' / ' + M.length : '') + '</span></div>' + sortL(M).map(rowHtml).join('');
    }).join('') : sortL(L).map(rowHtml).join('');
    return '<h1>☀️ ' + (nmT ? E(nmT) + ' ' : '팀 ') + '아침 점검</h1><div class="lead">' + E(dayLabel()) + ' · ' + L0.length + '명 · 어제 돌아보기 → 출근 → 오늘의 미션 → 약속 순서로 보세요</div>' + chips +
      ySec(L0) + '<h2>☀️ 오늘 점검</h2>' +   /* 🤖 판 X1073 — 맨 위가 어제 · 그 밑 오늘 점검은 그대로 */
      '<div class="tg">' + tile('noatt', r ? c.noatt + '명' : '…', '출근 전', c.noatt) + tile('nomis', r ? c.nomis + '명' : '…', '미션 아직 안 연 분', c.nomis) +
        tile('ap', T(function () { return g.AR.loaded; }, false) ? c.ap + '곳' : '…', '오늘 약속' + (c.apN ? ' · ' + c.apN + '명' : '')) + tile('zero', r ? c.zero + '명' : '…', '오늘 활동 0', c.zero) +
        '<button type="button" class="tt wide' + (S.q === 'gap' ? ' on' : '') + '" onclick="amV2Q(\'gap\')"><b class="' + (c.gp ? 'gp' : '') + '">' + (c.gpOk ? c.gp + '명' : '…') + '</b><span>고객 정보 빈칸 있는 팀원' + (c.gpN ? ' · 모두 ' + c.gpN + '분 — 누르면 많은 분부터' : '') + '</span></button>' + '</div>' +
      '<div class="rows">' + (L.length ? rowsH : '<div class="wait">해당하는 사람이 없어요</div>') + '</div>' +
      '<div class="foot">미션 네 칸 = 📞 전화·카톡 · ✍️ 기록 · 🩺 내일 자료 · 📣 SNS (팀원이 「✓ 했어요」 누른 것) · 🤝 약속은 곳 수로 · ⚠ 고객 정보 빈칸 = 배정 DB 의 번호 · 약속 날짜 · 계약일 · 동네 · 이름 칸(오늘 화면 자비스와 같은 자 · 팀원 기고객 명단은 여기서 못 읽어 안 셈)</div>' +
      '<h2>💬 아침 점검 카톡 문구</h2><div class="msg">' + E(msgText(L0)) + '</div>' +
      '<button type="button" class="btn p" onclick="amV2Copy()">📋 ' + (nmT ? E(nmT) + ' 문구 복사 — ' + E(nmT) + ' 단톡방에' : '문구 복사 — 팀 단톡방에') + ' 붙여넣기</button>' +
      ckHtml(c);
  }
  /* 시트는 10ms 뒤에 on 이 붙습니다 — 처음 그릴 때(first)는 on 을 안 봄 · 닫힌 뒤에는 안 그림 */
  function repaint(first) {
    var sh = el('hv2Sheet'), box = sh && sh.querySelector('.am2[data-am]');
    if (!box || (!first && !sh.classList.contains('on'))) return false;
    box.innerHTML = html(); return true;
  }
  function wait() {
    if (S.tries > 40) return;
    S.tries++;
    setTimeout(function () { if (!repaint()) return; if (!ready() || !T(function () { return g.AR.loaded; }, false)) wait(); }, 700);
  }
  function open() {
    if (!T(function () { return g.hwhoCan(); }, false)) return;
    ensure(); S.q = ''; S.tm = ''; S.want = true; S.tries = 0; S.y = null;
    if (!sheet('')) { try { g.go('ckboard'); } catch (e) {} return; }
    repaint(1); wait();
  }
  function setQ(k) { S.q = S.q === k ? '' : k; repaint(); }
  function ck(id) { try { g.ckToggle('day', id); } catch (e) {} repaint(); }
  function setT(k) { S.want = false; S.tm = k || ''; S.q = ''; repaint(); }
  function setY(k) { S.y = S.y === k ? '' : k; repaint(); }
  function yCopy() {
    var t = yText(scoped(team()));
    try { if (typeof g.copyText === 'function') { g.copyText(t); return; } } catch (e) {}
    try { g.navigator.clipboard.writeText(t); if (typeof g.toast === 'function') g.toast('복사되었습니다'); } catch (e2) {}
  }
  function copy() {
    var t = msgText(scoped(team()));
    try { if (typeof g.copyText === 'function') { g.copyText(t); return; } } catch (e) {}
    try { g.navigator.clipboard.writeText(t); if (typeof g.toast === 'function') g.toast('복사되었습니다'); } catch (e2) {}
  }
  function member(id) { try { g.teamV2Open(); g.teamV2Member(id); } catch (e) {} }
  function goTab(tab) { close(); try { g.go(tab); } catch (e) {} }

  g.AM_V2 = { open: open, team: team, msgText: msgText, yText: yText, sumHtml: sumHtml, MIS4: MIS4, LDR: LDR };
  g.amV2Open = open;
  g.amV2Q = setQ;
  g.amV2T = setT;
  g.amV2Y = setY;
  g.amV2YCopy = yCopy;
  g.amV2Ck = ck;
  g.amV2Copy = copy;
  g.amV2Member = member;
  g.amV2Go = goTab;
})(window);
