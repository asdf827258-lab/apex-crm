/* =====================================================================
   app/biseo-follow.js — 오늘의 비서 「따라가기」

   사장님 말씀 (2026-12-18~20)
     「선택의 고민 없이 따라만 가면 하루를 해낼 수 있도록 복잡하지 않게」
     「오늘의 비서로 해서 내용을 구체적으로 연결 시켜서 만들어보자」
     「오늘 영업 제가 도와드릴게요? 이런 느낌의 도움말과 오늘을 이어서」

   하는 일 — 「오늘의 AI 비서」(renderAssistant) 맨 위에 한 판.
     ① 인사 + 아침 브리핑 : "오늘 영업, 제가 도와드릴게요?" → [네, 시작할게요]
     ② 카드 한 장씩 : 했어요 / 못 했어요 둘만
     ③ 퇴근 전 브리핑 : 오늘 한 것 · 못 한 것(내일 아침 맨 앞)

   ★ 새로 세는 자가 없습니다 (5번)
     · 점수 · 목표  : c6Data() 한 곳. 이 파일은 점수를 더하거나 담지 않습니다.
     · 「했어요」    : HOME_V2.c6Did(key) / c6EdCk(id) / 기존 SNS 체크를 부릅니다.
     · 청구 · 기한 · 재연락 : OS_ASST_Q (osAsstSpecs 에서 꺼낸 함수) 를 같이 부릅니다.
     · 어디까지 했나(fw) : c6Sv(td,{fw}) — 600클럽 하루 줄 그대로.

   ⚠ 2026-12-20 — 다른 세션이 넘겨준 글이 옮겨지면서 <태그>가 지워져 그대로는
     돌지 않았습니다. <b>셈(bsQueue · createFlow · 견본 · 재는 자)은 받은 그대로</b>이고,
     지워진 <b>그리는 쪽</b>만 아래 CSS(클래스 이름 전부가 살아 있습니다)와
     check-biseo 가 요구하는 글자에 맞춰 되살렸습니다. 지어낸 규칙은 없습니다 (1번).
   ===================================================================== */
(function (G) {
  'use strict';

  /* ---------------------------------------------------------------
     0. 본체와 잇는 곳 (ADAPTER) — 본체 이름이 다르면 여기만 고칩니다.
        ★ 표시 = 본체에서 이름을 한 번 확인할 곳
     --------------------------------------------------------------- */
  function H() { return G.HOME_V2 || {}; }
  function call(f, a, b) { try { return typeof f === 'function' ? f(a, b) : undefined; } catch (e) { if (G.console) console.warn('[biseo-follow]', e); return undefined; } }
  function Q(name) {   /* osAsstSpecs 와 같은 질의 — 복사하지 않고 같이 부릅니다 */
    var f = G.OS_ASST_Q && G.OS_ASST_Q[name];
    if (typeof f !== 'function') return Promise.resolve([]);
    return Promise.resolve().then(f).then(function (r) { return r || []; }, function () { return []; });
  }
  /* ⚠ 판 X1120 — 하루 줄 열쇠를 여기서 짓던 자리였습니다. <b>지웠습니다</b> —
     본체 열쇠는 「apex_c6_day_<b>누구</b>_날짜」 라 여기서 흉내 내면 다른 줄에 적었습니다.
     읽고 쓰는 길은 이제 HOME_V2.c6Ld · c6Sv <b>하나</b>입니다 (5번). */

  /* ⚠ 판 X1120 — 600클럽 함수들은 <b>home-v2.js 안</b>에 있습니다. window 에 없습니다.
     재어 보니 c6Data · c6Td · c6Pool · c6Day · c6EdDay · c6SnsDay · c6How · c6Ld · c6Sv ·
     C6_TAMIN · C6_ACT <b>열하나가 다 undefined</b> 였습니다 — 목각은 window 에 있다고 보고 썼습니다.
     그래서 <b>HOME_V2 가 낸 문</b>으로 들어갑니다 (판 X1120 에서 낸 문 · 5번).
     없으면 지어내지 않고 빈 값을 돌려줍니다 — 화면은 「아직 없어요」 라고 적습니다 (1번). */
  var SRC = {
    me: function () { try { return (G.OS && G.OS.profile && G.OS.profile.name) || ''; } catch (e) { return ''; } },
    now: function () { return new Date(); },
    td: function () { return call(H().c6Td) || ymd(new Date()); },
    plan: function () { return call(H().c6Plan) || { items: [] }; },
    data: function () { return call(H().c6Data) || { p: 0, goal: 30, R: [] }; },
    /* ⚠ 판 X1120 — 본체 c6Pool() 의 줄은 <b>{nm,pos,go,ds}</b> 입니다(cid 도 ta 도 없습니다).
       누구인지는 go 안에 있습니다 — 본체가 거기서 지어 넣는 「HOME_V2.crm('<고객>','<열쇠>')」 입니다.
       ★ 읽는 자리를 <b>여기 한 곳</b>으로 둡니다 — 흩어 놓으면 본체가 go 를 바꿀 때 세 곳을 고칩니다 (5번).
       ★ 이 명단은 600클럽이 「오늘 통화 N통」 으로 고른 분들이라 <b>다 거는 분</b>입니다. */
    pool: function () {
      var P = call(H().c6Pool) || { rows: [] };
      return { need: P.need, rows: (P.rows || []).map(function (r) {
        var m = /crm\(\s*'([^']*)'\s*,\s*'([^']*)'/.exec(r.go || '') || [];
        return { cid: m[1] || '', key: m[2] || '', go: r.go || '', name: r.nm || '', line: '', ta: true, pos: r.pos || '' };
      }) };
    },
    /* ⚠ 판 X1120 — 본체 c6EdDay(ds) 는 <b>줄의 배열</b>을 돌려줍니다(없으면 []). 목각은 한 덩이로 보았습니다.
       오늘 교육이 여럿이면 <b>맨 앞 하나</b>만 카드로 세웁니다 — 교육 점수는 C6_ACT.edu 한 곳입니다 (5번). */
    ed: function (td) {
      var e = call(H().c6EdDay, td);
      if (e && e.length != null) e = e[0] || null;
      if (!e) return null;
      return { id: e.id || e.key || 'ed', t: e.t || e.time || null, title: e.title || e.nm || e.t2 || '오늘 교육',
               place: e.place || e.pl || '', p: +(e.p != null ? e.p : (call(H().c6ActAll) || {}).edu && (call(H().c6ActAll)).edu.p) || 0,
               done: !!(e.done || e.ok || e.c) };
    },
    /* ⚠ 본체 c6Day(ds) 도 <b>줄의 배열</b>입니다 — {items:[…]} 가 아닙니다 */
    day: function (td) {
      var d = call(H().c6Day, td);
      if (d && d.length != null) return { items: d };
      return d || {};
    },
    snsDay: function (td) { return !!call(H().c6SnsDay, td); },
    snsDone: function () { var m = call(G.hmMsCk); return !!(m && m.d10); },
    snsP: function () { var A = call(H().c6ActAll) || {}; return (A.sns && +A.sns.p) || 0; },
    how: function (a, key) { return call(H().c6How, a, key) || ''; },
    nb: function () { var N = G.NB || {}; return { rows: N.rows || [], content: N.content || [] }; },
    tamin: function () { return +call(H().c6Tamin) || 3; },
    /* ★ 본체의 아래 고정 띠(폰 탭바) 걸개 — 단추 칸이 그 밑으로 숨지 않게 높이를 잽니다.
         본체 이름은 여기 한 곳에만 둡니다 (8번 · 걸개는 파일 맨 위 한 곳). */
    botBarSel: '.tabbar',
    /* ★ 통화 한 통을 **적는 곳** — 본체 <code>hdbCall</code> 하나입니다.
         그 자가 calls 표에 한 줄 넣고, AR.calls 가 그것을 세고, c6Data() 가 점수로 바꿉니다.
         따라가기는 여기서 **한 톨도 따로 세지 않습니다** (5번).
       ⚠ 결과 낱말도 본체가 쓰는 그대로(부재 · 상담)입니다. 거절은 바로 안 적습니다 —
         본체 말 그대로 「한 번 적히면 그 고객께 다시 전화를 안 겁니다」. */
    callLog: function (cid, result) { return call(G.hdbCall, cid, result); },
    /* ★ 머리띠(아침 브리핑 띠)를 대신하므로, 머리띠가 지던 말을 그대로 부릅니다 (5번).
         본체 = osBriefLabel(osBriefKind()) · osTodayStr(). 「지금 어느 브리핑인가」를
         여기서 다시 세지 않습니다 — 없으면 날짜만 섭니다 (1번 · 모르면 모른다). */
    brief: function () {
      var k = call(G.osBriefKind), lab = k ? call(G.osBriefLabel, k) : '';
      var dt = call(G.osTodayStr);
      return (lab || '') + (lab && dt ? ' · ' : '') + (dt || '');
    },
    claimsFix: function () { return Q('claimsFix'); },      /* claims.status='보완' */
    due: function () { return Q('dueConsults'); },          /* consultations.due_date <= 오늘 */
    recontact: function () { return Q('recontact'); },      /* notifications kind=재연락, 미확인 */
    /* ★ c6 하루 줄 — 열쇠가 「apex_c6_day_<b>누구</b>_날짜」 라 밖에서 흉내 내면 <b>다른 줄</b>에 적습니다.
         그래서 localStorage 를 직접 건드리지 않고 반드시 HOME_V2 의 문으로만 들어갑니다 (5번).
         문이 없으면 <b>안 적습니다</b> — 엉뚱한 줄에 적는 것보다 안 적는 편이 낫습니다 (1번). */
    fwGet: function (td) {
      var d = call(H().c6Ld, td);
      return (d && d.fw) || null;
    },
    fwSave: function (td, fw) {                              /* c6Sv 가 폰·PC 공유 길(판 X770)로 */
      var d = call(H().c6Ld, td) || {};
      d.fw = fw;
      return call(H().c6Sv, td, d);
    },
    did: function (key) { return call(H().c6Did, key); },
    edCk: function (id) { return call(H().c6EdCk, id); },
    /* ★ SNS 체크 — 본체 snsDid() 가 ckToggle('day','d10') 을 부르고 토스트까지 냅니다.
         여기서 ckToggle 을 직접 부르면 <b>두 번째 길</b>이 생겨 한쪽만 고쳐집니다 (5번). */
    snsCk: function () { return call(G.snsDid); },
    goClaims: function () { return call(G.go, 'claims'); },
    /* ★ 고객 창 — 넓은 화면이면 오른쪽 칸, 폰이면 올라오는 판. 그 갈림을 아는 곳은 HOME_V2.crm 하나입니다. */
    openCust: function (cid, key) {
      /* 본체 crm(cid, key) — 고객 줄이 있으면 cid, 배정만 있으면 열쇠(「db:d5:PC」) 로 엽니다.
         열쇠를 cid 자리에 그냥 넣으면 <b>아무도 안 열립니다</b> — 조용히 아무 일 없는 단추가 됩니다 (6번). */
      var isKey = cid && cid.indexOf(':') >= 0;
      return call(H().crm, isKey ? '' : (cid || ''), key || (isKey ? cid : ''));
    },
    /* ★ 홈 · 600클럽 다시 그리기 — HOME_V2.paint 하나입니다. */
    after: function () { call(H().paint); },
    /* ★ 🙈 이름 가리기 — 홈이 쓰는 그 자(hmFullNm)를 지납니다. 띠를 누르면 여기도 같이 가려집니다
         (2026-11-09 사장님 결정 · 판 X399 · CLAUDE.md 3번 「홈에 이름을 세울 때는 hmFullNm」). */
    nm: function (s) { return (typeof G.hmFullNm === 'function') ? G.hmFullNm(s) : (s || ''); }
  };

  /* ---------------------------------------------------------------
     1. 작은 도구
     --------------------------------------------------------------- */
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function hm(t) { var m = String(t || '').match(/(\d{1,2}):(\d{2})/); return m ? (+m[1]) * 60 + (+m[2]) : null; }
  function fmt(min) { min = Math.floor(min); return pad(Math.floor(min / 60)) + ':' + pad(min % 60); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function arr(x) { return Array.isArray(x) ? x : []; }

  /* 기본 칸 — 시각이 없는 일만 여기로 */
  var SLOT = { clm: 8 * 60 + 40, ed: 9 * 60, deliv: 10 * 60, ta: 10 * 60 + 30, meet: 11 * 60 + 30,
               cho: 14 * 60, ct: 15 * 60, ref: 15 * 60 + 30, sns: 18 * 60, pm: 18 * 60 + 30 };
  /* 그림 글자만 여기서 — 이름·점수는 C6_ACT 가 먼저 */
  var ICO = { clm: '🧾', ed: '🎓', deliv: '📄', cho: '🧾', ct: '✍️', ref: '🎁', meet: '🤝', ta: '📞', sub: '📞', sns: '📣', pm: '🌙' };
  var LB = { clm: '청구 보완', ed: '교육', deliv: '증권전달', cho: '초회상담', ct: '계약', ref: '소개', meet: '얼굴 찍기', ta: '전화', sub: '대신 전화', sns: 'SNS', pm: '퇴근 전 브리핑' };
  /* 판 X1120 — 본체 C6_ACT 는 window 가 아니라 HOME_V2 안에 있고, 이름 칸은 <b>t</b>, 말은 <b>how</b> 입니다 */
  function act6(k) { var A = call(H().c6ActAll) || {}; return A[k] || null; }
  function lb(k) { var a = act6(k) || (G.C6_ACT && G.C6_ACT[k]); return (a && (a.lb || a.label || a.nm || a.t)) || LB[k] || k; }
  function howOf(k) { var a = act6(k); return (a && a.how) || ''; }
  /* ⚠ 판 X1120 — <b>갈래 이름이 본체와 다릅니다.</b> 재어 보니 본체 C6_ACT 의 열쇠는
     ta · cho · eol · dong · con · pol · ref · myn · rec · edu 입니다.
     목각이 지어 둔 deliv · meet · ct 는 본체에 <b>없습니다</b>.
     ★ 삼항 사슬로 늘어놓으면 하나를 빠뜨립니다 (5번) — <b>표 하나</b>로 둡니다.
     ★ 본체에 있는 갈래는 <b>하나도 안 빠뜨립니다</b> — 빠뜨리면 그 분이 조용히 사라지고,
       「따라만 가면 다 된다」 가 거짓이 됩니다 (사장님 말씀 2026-12-20). */
  var ACT_MAP = { pol: 'deliv', eol: 'meet', con: 'ct', cho: 'cho', ref: 'ref',
                  ta: 'ta6', dong: 'dong', myn: 'myn', rec: 'rec', edu: 'edu6' };
  /* ⚠ ta6(600클럽 TA 전화)는 <b>일부러 뺍니다</b> — 전화는 이미 「전화 N통」 카드 한 장이
     맡고 있습니다. 카드를 또 세우면 같은 분이 두 장에 서고 한 화면이 같은 물음에 두 답을 합니다 (5번 · 0-1번).
     대신 600클럽이 고른 그 분들을 <b>전화 카드의 명단으로</b> 넘깁니다 — 아래 planTA. */
  var C6_KINDS = { deliv: 1, cho: 1, ct: 1, ref: 1, meet: 1,
                   dong: 1, myn: 1, rec: 1, edu6: 1 };   /* c6Plan().items 에서 오는 것 */
  var SUB_MAX = 5;

  /* 자료 모양 맞추기 (본체 필드 이름이 조금 달라도 받습니다) */
  /* 🙈 판 X1120 — 이름은 <b>들어오는 길 한 곳</b>에서 hmFullNm 을 지납니다.
     그리는 자리마다 부르면 한 곳을 빠뜨려 「여기만 실명」 이 됩니다 (5번 · 3번). */
  function NM(s) { return call(SRC.nm, s) || (s || ''); }
  /* ⚠ 판 X1120 — 본체 c6Plan().items 의 <b>진짜 모양</b>은 {key,id,k,a,t,s,c,st,opt} 입니다.
     목각은 {act,name,cid,p,done,line} 으로 보고 썼는데 <b>여섯 다 이름이 다릅니다</b> —
       act→a · name→<b>t</b> · cid→id(+k 가 db 인지 touch 인지) · done→c · line→s ·
       <b>p 는 아예 없습니다</b>(C6_ACT[a].p 한 곳에서 옵니다 — 여기서 점수를 짓지 않습니다 · 5번).
     ⚠ it.t 는 <b>이름</b>입니다(「심청」). 목각은 시각으로 보았습니다 — 시각 꼴일 때만 시각으로 읽습니다. */
  function actP(a) { var A = call(H().c6ActAll) || {}; return (A[a] && +A[a].p) || 0; }
  function nItem(it) {
    var a = it.a || it.act || it.k || it.type, tt = it.t;
    return { key: it.key || it.id, act: ACT_MAP[a] || it.act || a, a6: a,
             cid: it.cid || it.customer_id || ((it.k === 'touch' || it.k === 'db' || it.k === 'appt') ? (it.id || '') : ''),
             ck: it.k || '',
             name: NM(it.name || it.nm || (typeof tt === 'string' && !/^\d{1,2}:\d{2}$/.test(tt) ? tt : '')),
             p: +(it.p != null ? it.p : actP(a)) || 0,
             t: (typeof tt === 'string' && /^\d{1,2}:\d{2}$/.test(tt)) ? tt : (it.time || null),
             done: !!(it.done || it.ok || it.c), line: it.line || it.memo || it.s || '', carry: !!it.carry };
  }
  function nPerson(r, tag) {
    return { cid: r.cid || r.customer_id || r.client_id || r.id || '', name: NM(r.name || r.nm || ''),
             line: r.line || r.memo || r.note || '', tag: tag || r.tag || '' };
  }
  function isTA(r) { return !!(r.ta || r.kind === 'TA' || r.act === 'ta' || r.type === 'TA'); }
  function nPrep(r) { var b = r.body || r.json || r; return { cid: r.cid || r.customer_id, check: arr(b.check || b.first), avoid: arr(b.avoid || b.dont) }; }
  function callsNeeded(data, tamin) { var m = arr(data.R).join(' ').match(/통화\s*(\d+)\s*통/); return Math.max(m ? +m[1] : 0, tamin); }

  /* ---------------------------------------------------------------
     2. 자료 모으기 — 한 번에 읽어 ctx 하나로
     --------------------------------------------------------------- */
  function loadCtx(src) {
    var td = src.td();
    return Promise.all([src.claimsFix(), src.due(), src.recontact()]).then(function (q) {
      var nb = src.nb(), prep = {};
      arr(nb.rows).forEach(function (r) { if (!r.kind || r.kind === 'consult_prep') { var p = nPrep(r); if (p.cid) prep[p.cid] = p; } });
      var d = src.day(td);
      return {
        td: td, now: src.now(), me: src.me(), brief: (src.brief ? src.brief() : ''),
        plan: arr((src.plan() || {}).items).map(nItem),
        data: src.data() || { p: 0, goal: 30 },
        pool: arr((src.pool() || {}).rows).map(function (r) {
          var o = nPerson(r); o.ta = isTA(r); o.key = r.key || ''; o.go = r.go || '';
          if (!o.cid && o.key) o.cid = o.key;        /* 고객 줄이 없는 분은 열쇠로 가립니다 — 두 번 세지 않게 */
          return o;
        }),
        ed: src.ed(td),
        sched: Array.isArray(d) ? d : arr(d && (d.items || d.list)),
        sns: src.snsDay(td), snsDone: src.snsDone(), snsP: src.snsP(),
        prep: prep, content: arr(nb.content),
        claims: arr(q[0]).map(function (r) { return nPerson(r); }),
        due: arr(q[1]).map(function (r) { return r.cid || r.customer_id; }),
        recon: arr(q[2]).map(function (r) { return nPerson(r, '재연락'); }),
        tamin: src.tamin(), fw: normFw(src.fwGet(td))
      };
    });
  }
  function normFw(fw) {
    fw = fw || {};
    return { st: fw.st || 0, i: fw.i || 0, tan: +fw.tan || 0, done: fw.done || {}, add: arr(fw.add), drop: arr(fw.drop), chk: fw.chk || {}, res: fw.res || {}, end: fw.end || 0 };
  }

  /* ---------------------------------------------------------------
     3. bsQueue(ctx) — 카드 줄 세우기 (순수 함수 · 지어내지 않습니다)
     --------------------------------------------------------------- */
  function bsQueue(ctx) {
    var cards = [], seq = 0;
    function push(c) { c.seq = seq++; cards.push(c); return c; }
    function schedT(cid, act) {
      for (var i = 0; i < ctx.sched.length; i++) {
        var s = ctx.sched[i];
        if ((cid && (s.cid || s.customer_id) === cid) && (!act || !s.act || s.act === act)) return hm(s.t || s.time);
      }
      return null;
    }

    /* 점수 없는 일 — 출근 직후 */
    if (ctx.claims.length) {
      push({ id: 'clm', kind: 'clm', slot: SLOT.clm, p: 0, names: ctx.claims,
             title: '청구 보완 ' + ctx.claims.length + '건 먼저 정리해요',
             say: '점수는 없지만 고객이 제일 기다리는 일이에요. 출근하자마자 끝내 두면 하루가 가벼워져요.',
             src: '청구 · 보완 요청 ' + ctx.claims.length + '건' });
    }

    /* 교육 */
    if (ctx.ed) {
      var e = ctx.ed;
      push({ id: 'ed:' + (e.id || 'ed'), kind: 'ed', edId: e.id,
             slot: hm(e.t || e.time) != null ? hm(e.t || e.time) : SLOT.ed,
             p: +(e.p || 0), done: !!(e.done || e.ok), title: e.title || e.nm || '오늘 교육',
             line: e.place || '', say: '교육부터 들어요. 들은 것 한 줄은 오늘 상담에서 바로 써먹어요.',
             src: '600클럽 교육 일정' + (e.t ? ' · ' + e.t : '') });
    }

    /* 600클럽 오늘 권유 (c6Plan().items) */
    var ctSlot = {}, planTA = [];
    ctx.plan.forEach(function (it) {
      /* 600클럽이 「오늘 이분께 전화」 라고 고른 분 — 카드로 세우지 않고 전화 카드 명단 맨 앞에 둡니다 */
      if (it.act === 'ta6') {
        if (!it.done) planTA.push({ cid: it.cid || it.key, key: it.key, name: it.name, line: it.line || '', tag: '', c6: 1 });
        return;
      }
      if (!C6_KINDS[it.act]) return;
      var t = hm(it.t); if (t == null) t = schedT(it.cid, it.act);
      var c = { id: it.act + ':' + (it.key || it.cid), kind: it.act, key: it.key, cid: it.cid, name: it.name, p: it.p,
                done: it.done, line: it.line, carry: it.carry, timed: t != null, slot: t != null ? t : SLOT[it.act] };
      /* ★ 판 X1120 — 아래 if 가 하나도 안 맞는 갈래(동행 · 면담 · 채용 · 600클럽 TA · 교육)도
         <b>제목 없이 서지 않게</b> 기본 제목을 먼저 둡니다. 말은 C6_ACT 의 how 한 곳에서 옵니다 (5번). */
      c.title = (it.name ? it.name + '님 ' : '') + lb(it.a6 || it.act);
      c.say = howOf(it.a6) || '';
      if (it.act === 'deliv') { c.title = it.name + '님 증권 전달'; c.say = '증권은 오전에 전해요. 받는 날 기분이 제일 좋아서 소개 얘기가 잘 나와요.'; }
      if (it.act === 'meet')  { c.title = it.name + '님 얼굴 찍고 오기'; c.say = '오늘은 팔지 않아요. 얼굴만 보고 안부만 남겨요.'; }
      if (it.act === 'cho') {
        c.title = it.name + '님 초회상담';
        c.prep = ctx.prep[it.cid] || null;           /* 없으면 null — 지어내지 않습니다 */
        c.say = c.prep ? '밤사이 상담 준비를 해 뒀어요. 이것만 보고 들어가세요.' : '이분은 아직 준비 카드가 없어요. 지난 메모를 먼저 봐 주세요.';
      }
      if (it.act === 'ct') {
        c.title = it.name + '님 계약';
        c.due = ctx.due.indexOf(it.cid) >= 0;
        c.say = c.due ? '오늘이 청약 기한이에요. 오늘 꼭 마무리해요.' : '오늘 서명까지 가 봐요. 끝나면 바로 소개 한 분 여쭤요.';
        ctSlot[it.cid] = c.slot;
      }
      if (it.act === 'ref') { c.title = it.name + '님께 소개 여쭙기'; c.say = '계약 끝나고 기분 좋을 때가 소개 받기 제일 좋은 때예요.'; }
      if (it.carry) c.say = '어제 못 만난 분이라 오늘 맨 앞에 뒀어요. ' + c.say;
      c.src = '600클럽 오늘 권유 · ' + lb(it.act) + (c.timed ? ' · 일정 ' + fmt(c.slot) : '');
      push(c);
    });
    /* 소개 → 같은 분 계약 바로 뒤 */
    cards.forEach(function (c) { if (c.kind === 'ref' && !c.timed && ctSlot[c.cid] != null) c.slot = ctSlot[c.cid] + 0.2; });

    /* 전화 N통 — 재연락 먼저, 그다음 TA 명단
       ★ 오늘 걸기로 한 통 수는 <b>하루에 한 번</b> 정하고 그대로 둡니다.
         600클럽의 「통화 N통」 은 적을수록 <b>줄어드는 수</b>(남은 통)라서, 그것을 그대로
         머리글에 쓰면 한 통 적을 때마다 「전화 5통」 이 「4통」 이 되어 <b>눈앞에서 목표가
         줄고 명단에서 사람이 사라집니다</b> — 한 화면이 같은 물음에 두 답입니다 (0-1번).
       ★ 정한 수는 <b>하루 줄(fw)</b> 에 담습니다. 새로 세는 자가 아니라 「어디까지 했나」 를
         담던 그 자리이고, 점수는 여전히 c6Data() 한 곳에서만 나옵니다 (5번). */
    var n = (ctx.fw && +ctx.fw.tan) || callsNeeded(ctx.data, ctx.tamin), seen = {}, names = [];
    ctx.recon.concat(planTA).concat(ctx.pool.filter(function (r) { return r.ta; })).forEach(function (r) {
      if (!r.cid || seen[r.cid] || names.length >= n) return; seen[r.cid] = 1; names.push(r);
    });
    if (names.length) {
      var rc = names.filter(function (r) { return r.tag === '재연락'; }).length;
      push({ id: 'ta', kind: 'ta', slot: SLOT.ta, p: 0, n: n, names: names,
             title: '전화 ' + n + '통',
             say: rc ? '재연락 약속한 분 ' + rc + '분이 맨 위예요. 약속부터 지켜요.' : '오전 전화 시간이에요. 위에서부터 차례로 걸어요.',
             src: (rc ? '재연락 알림 ' + rc + '분 · ' : '') + '600클럽 TA 명단 · 한 통마다 바로 적힙니다' });
    }

    /* SNS — 하는 날만 */
    if (ctx.sns) {
      var ct0 = ctx.content[0] || null;
      push({ id: 'sns', kind: 'sns', slot: SLOT.sns, p: ctx.snsP, done: ctx.snsDone, content: ct0,
             title: 'SNS 글 하나 올리기',
             say: ct0 ? '오늘 글감을 밤사이 골라 뒀어요. 그대로 올려도 돼요.' : '오늘 글감은 아직 없어요. 오늘 상담에서 들은 말 한 줄이면 충분해요.',
             src: ct0 ? '밤사이 글감' : 'SNS 하는 날' });
    }

    /* 마지막 장 */
    push({ id: 'pm', kind: 'pm', slot: SLOT.pm + 1000, p: 0, title: '퇴근 전 브리핑', say: '오늘 하루 정리해 드릴게요.', src: '오늘 따라가기' });

    /* 못 했어요 — 끼운 카드 · 뺀 카드 (fw 에 담긴 것) */
    var byId = {}; cards.forEach(function (c) { byId[c.id] = c; });
    ctx.fw.add.forEach(function (a) {
      var at = byId[a.after]; if (!at || byId[a.id]) return;
      var c = { id: a.id, kind: 'sub', slot: at.slot + 0.1, seq: at.seq + 0.5, p: 0, n: a.n, names: arr(a.names), after: a.after,
                title: '대신 전화 ' + a.n + '통',
                say: '괜찮아요. 못 채운 ' + a.n + 'P는 전화 ' + a.n + '통으로 메워요. 그분은 내일 아침 맨 앞에 둘게요.',
                src: '600클럽 TA 명단 다음 분들 · 한 통마다 바로 적힙니다' };
      cards.push(c); byId[c.id] = c;
    });
    cards = cards.filter(function (c) { return ctx.fw.drop.indexOf(c.id) < 0; });

    cards.sort(function (a, b) { return (a.slot - b.slot) || (a.seq - b.seq); });
    cards.forEach(function (c, i) {
      c.i = i; c.t = c.kind === 'pm' ? '' : fmt(c.slot);
      var f = ctx.fw.done[c.id];
      c.state = f ? f : (c.done ? 'y' : '');
    });
    return cards;
  }

  /* 못 했어요 → 대신 전화 N통 (c6Data 가 모자란 점수를 「통화 N통」으로 메우는 것과 같은 셈) */
  function subFor(card, ctx, cards) {
    var n = Math.min(SUB_MAX, card.p || 0);
    if (n <= 0) return null;
    var used = {};
    cards.forEach(function (c) { arr(c.names).forEach(function (r) { used[r.cid] = 1; }); if (c.cid) used[c.cid] = 1; });
    var names = ctx.pool.filter(function (r) { return r.cid && !used[r.cid]; }).slice(0, n);
    return { id: 'sub:' + card.id, after: card.id, n: n, names: names.map(function (r) { return { cid: r.cid, name: r.name, line: r.line }; }) };
  }

  /* ---------------------------------------------------------------
     4. 흐름 — 했어요 / 못 했어요 (DOM 없이도 돕니다: check-biseo 가 이걸 부릅니다)
     --------------------------------------------------------------- */
  function createFlow(srcOver) {
    var src = {};
    Object.keys(SRC).forEach(function (k) { src[k] = (srcOver && srcOver[k]) || SRC[k]; });
    var F = { src: src, ctx: null, cards: [] };

    F.load = function () { return loadCtx(src).then(function (c) { F.ctx = c; F.cards = bsQueue(c); return F; }); };
    F.reload = function () {   /* 했어요 뒤 — 점수·완료를 원본에서 다시 읽습니다 (질의는 다시 안 함) */
      var c = F.ctx, td = c.td;
      c.plan = arr((src.plan() || {}).items).map(nItem); c.data = src.data() || c.data;
      c.ed = src.ed(td); c.snsDone = src.snsDone();
      F.cards = bsQueue(c); return F;
    };
    F.current = function () { for (var i = 0; i < F.cards.length; i++) if (!F.cards[i].state) return F.cards[i]; return null; };
    F.nextOf = function (card) { for (var i = card.i + 1; i < F.cards.length; i++) if (!F.cards[i].state) return F.cards[i]; return null; };
    F.byId = function (id) { for (var i = 0; i < F.cards.length; i++) if (F.cards[i].id === id) return F.cards[i]; return null; };
    F.stage = function () {
      var fw = F.ctx.fw; if (fw.end) return 'end'; if (!fw.st) return 'am';
      var c = F.current(); return c && c.kind === 'pm' ? 'pm' : 'card';
    };
    F.score = function () { var d = F.ctx.data || {}; return { p: +d.p || 0, goal: +d.goal || 30 }; };
    function save() { var c = F.current(); F.ctx.fw.i = c ? c.i : F.cards.length; src.fwSave(F.ctx.td, F.ctx.fw); }

    F.start = function () {
      F.ctx.fw.st = 1;
      /* ★ 오늘의 전화 통 수를 여기서 한 번 얼립니다 — 이미 돌던 save() 를 쓰므로
         서버를 더 부르지 않습니다 (7번). */
      if (!F.ctx.fw.tan) { var ta = F.byId('ta'); if (ta) F.ctx.fw.tan = ta.n; }
      save(); return F;
    };
    /* result 를 주면 **정말로 적습니다** — src.callLog(본체 hdbCall) 를 부르고,
       그 줄은 다시 못 지웁니다. 건 전화를 「안 걸었다」 로 되돌릴 수는 없습니다 (1번). */
    F.tick = function (id, cid, result) {
      var l = F.ctx.fw.chk[id] = F.ctx.fw.chk[id] || [], k = l.indexOf(cid);
      if (result) {
        if (k < 0) {
          src.callLog(cid, result); l.push(cid); F.ctx.fw.res[cid] = result;
          /* ★ 판 X1120 — 600클럽이 고른 분이면 그 권유도 같이 「했음」 으로 둡니다.
             통화 기록만 남기면 <b>점수가 안 오릅니다</b> — 점수는 c6Did 가 담는 o.man 에서 나옵니다.
             점수를 여기서 더하지는 않습니다. 부르기만 합니다 (5번). */
          var nm0 = null, cc = F.byId(id);
          arr(cc && cc.names).forEach(function (r0) { if (r0.cid === cid) nm0 = r0; });
          if (nm0 && nm0.c6 && nm0.key) src.did(nm0.key);
          F.reload();
        }
      } else if (k >= 0) { if (!F.ctx.fw.res[cid]) l.splice(k, 1); }   /* 이미 적힌 통화는 못 지웁니다 */
      else l.push(cid);
      save(); return F;
    };
    F.allTicked = function (card) { var l = F.ctx.fw.chk[card.id] || []; return arr(card.names).every(function (r) { return l.indexOf(r.cid) >= 0; }); };

    F.yes = function (id) {
      var c = F.byId(id); if (!c || c.state) return F;
      if (C6_KINDS[c.kind]) src.did(c.key);
      else if (c.kind === 'ed') src.edCk(c.edId);
      else if (c.kind === 'sns') src.snsCk();
      else if (c.kind === 'clm') src.goClaims();
      else if (c.kind === 'pm') F.ctx.fw.end = 1;
      /* ta · sub : 통화는 AR.calls 가 이미 셉니다 — 여기선 세지 않습니다 */
      F.ctx.fw.done[c.id] = 'y';
      F.reload(); save(); src.after();
      return F;
    };
    F.no = function (id) {
      var c = F.byId(id); if (!c || c.state || c.kind === 'pm') return F;
      var fw = F.ctx.fw;
      fw.done[c.id] = 'n';
      if (c.kind !== 'ta' && c.kind !== 'sub' && c.kind !== 'clm') {
        var s = subFor(c, F.ctx, F.cards);
        if (s && !fw.add.some(function (a) { return a.id === s.id; })) fw.add.push(s);
      }
      if (c.kind === 'ct') { F.cards.forEach(function (x) { if (x.kind === 'ref' && x.cid === c.cid && fw.drop.indexOf(x.id) < 0) fw.drop.push(x.id); }); }
      F.cards = bsQueue(F.ctx); save();
      return F;
    };
    F.html = function (opt) { return render(F, opt || {}); };
    return F;
  }

  /* ---------------------------------------------------------------
     5. 그리기 — 토스 테마 (APEX CRM 토큰 · 글씨 15px 아래 없음)
        한 화면 한 가지 · 큰 제목 · 카드 · 아래 고정 단추
     ⚠ 이 마당은 옮겨지며 <태그>가 지워져 되살린 자리입니다 — 클래스 이름은
       아래 CSS 에서, 글자·이름표는 check-biseo 가 요구하는 그대로입니다.
     --------------------------------------------------------------- */
  function ic(k, cls) { return '<span class="bsf-ic' + (cls ? ' ' + cls : '') + '" aria-hidden="true">' + (ICO[k] || k) + '</span>'; }
  function workCards(F) { return F.cards.filter(function (x) { return x.kind !== 'pm'; }); }

  function greet(F) {
    var h = F.ctx.now.getHours(), me = F.ctx.me ? esc(F.ctx.me) + '님' : '', st = F.stage();
    if (st === 'end') return { hi: '오늘 고생 많으셨어요' + (me ? ', ' + me : '') + '.', ask: '내일 아침에<br>또 같이 시작해요' };
    if (st === 'pm')  return { hi: (me ? me + ', ' : '') + '오늘 카드 다 넘기셨어요.', ask: '퇴근 전에<br>하루만 정리하고 가요' };
    if (st === 'card') {
      var c = F.current();
      return { hi: '이어서 할게요' + (me ? ', ' + me : '') + '.', ask: c ? (c.t ? c.t + ' ' : '') + esc(lb(c.kind)) + ' 차례예요' : '' };
    }
    var hi = h < 11 ? '좋은 아침이에요' : h < 14 ? '점심 맛있게 드셨어요?' : '오후도 힘내요';
    return { hi: hi + (me ? ', ' + me : '') + '.',
             ask: h < 14 ? '오늘 영업,<br>제가 도와드릴게요?' : '오늘 영업, 지금부터라도<br>제가 도와드릴게요?' };
  }

  /* 점수 — c6Data() 를 그대로 보여 줄 뿐 (data-ask="오늘600") */
  function scorePill(F) {
    var s = F.score();
    return '<span class="bsf-score" data-ask="오늘600" data-p="' + s.p + '">' +
      '<span class="bsf-score-ic" aria-hidden="true">🏅</span><b class="bsf-num">' + s.p + '</b>/ ' + s.goal + 'P</span>';
  }
  function goalBar(F) {
    var s = F.score(), pc = Math.max(0, Math.min(100, Math.round(s.p / s.goal * 100)));
    return '<div class="bsf-bar" role="img" aria-label="' + s.p + ' / ' + s.goal + 'P"><i style="width:' + pc + '%"></i></div>';
  }

  /* ★ 머리띠를 대신합니다 (사장님 2026-12-20 「오늘을 이어서」).
       ⛔ 눈썹글 「오늘의 비서」는 두지 않습니다 — 화면 제목이 이미 「오늘의 AI 비서」라
          한 화면에 같은 말이 두 번 섭니다 (0-1번 · 스스로 어긋난 자리).
       대신 머리띠가 지고 있던 ① 브리핑 이름 · 날짜를 그대로 옮겨 답니다 → .bsf-when
         (6번 · 말을 지우지 않는다).
       ② 머리띠의 「AI 없이 실제 데이터 집계 … 근거를 확인하고」 한 줄은 **옮기지 않습니다** —
          화면 부제(osPage 3번째 칸)가 이미 「근거와 함께 알려드립니다(무-AI 집계 우선)」 라고
          말합니다. 옮기면 한 화면이 같은 말을 두 번 합니다 (0-1번). 머리띠가 그 말을 두 번째로
          하고 있던 것이고, 머리띠를 빼면 그 겹침도 같이 없어집니다.
       ⚠ 본체에 붙이는 판에서 할 일 —
          ⓐ renderAssistant 의 머리띠(hd)를 **뺀다**. 안 빼면 브리핑 이름·날짜가 두 벌이 됩니다.
          ⓑ osPage 의 **부제는 남긴다**. 그것까지 빼면 「무-AI 집계」 라는 말이 사라집니다. */
  function head(F) {
    var g = greet(F), st = F.stage();
    var top = '<div class="bsf-top"><span class="bsf-when">' + esc(F.ctx.brief || F.ctx.td) + '</span>' + scorePill(F) + '</div>';
    if (st === 'card') {
      var w = workCards(F), d = w.filter(function (x) { return x.state; }).length,
          pc = Math.round(d / Math.max(1, w.length) * 100);
      return '<div class="bsf-head" data-stage="card">' + top +
        '<div class="bsf-step"><span><b class="bsf-num">' + (d + 1) + '</b> / ' + w.length + '장</span><span>' + g.ask + '</span></div>' +
        '<div class="bsf-bar"><i style="width:' + pc + '%"></i></div></div>';
    }
    return '<div class="bsf-head" data-stage="' + st + '">' + top +
      '<p class="bsf-hi">' + g.hi + '</p><h2 class="bsf-h1">' + g.ask + '</h2></div>';
  }

  function row(icon, title, sub, right, cls) {
    return '<li class="bsf-row' + (cls ? ' ' + cls : '') + '">' + icon +
      '<div class="bsf-row-t"><b>' + title + '</b>' + (sub ? '<span>' + sub + '</span>' : '') + '</div>' +
      (right ? '<div class="bsf-row-r">' + right + '</div>' : '') + '</li>';
  }

  function amView(F) {
    var ctx = F.ctx, todo = F.cards.filter(function (c) { return !c.state && c.kind !== 'pm'; });
    var gain = todo.reduce(function (a, c) { return a + (c.p || 0); }, 0), s = F.score();
    var preps = F.cards.filter(function (c) { return c.kind === 'cho' && c.prep; }).length;
    var dueN = F.cards.filter(function (c) { return c.due && !c.state; }).length;
    var ta = F.cards.filter(function (c) { return c.kind === 'ta' && !c.state; })[0];
    var rm = arr(ctx.data.R).join(' ').match(/통화\s*(\d+)\s*통/), rn = rm ? +rm[1] : 0;   /* c6Data 가 말한 「통화 N통」 그대로 */

    var ready = [];
    if (preps) ready.push(row(ic('🌙'), '밤사이 상담 준비 ' + preps + '건', '먼저 확인할 것 · 꺼내지 말 것'));
    if (ctx.recon.length) ready.push(row(ic('📞'), '재연락 약속 ' + ctx.recon.length + '분', esc(ctx.recon.map(function (r) { return r.name + '님'; }).join(' · '))));
    if (ctx.claims.length) ready.push(row(ic('🧾'), '청구 보완 ' + ctx.claims.length + '건', '출근하자마자 먼저'));
    if (ctx.sns && ctx.content.length) ready.push(row(ic('✏️'), '오늘 글감 ' + ctx.content.length + '개', esc(ctx.content[0].title || '')));

    var pre = todo.slice(0, 4).map(function (c) {
      return row(ic(c.kind), esc(c.title), c.t, c.p ? '<span class="bsf-chip bsf-chip-p">+' + c.p + 'P</span>' : '');
    }).join('');

    return '<div class="bsf-panel bsf-am">' +
      '<div class="bsf-c">' +
        '<div class="bsf-stats"><div><span>오늘 카드</span><b class="bsf-num">' + todo.length + '<small>장</small></b></div>' +
        '<div><span>카드 점수</span><b class="bsf-num">+' + gain + '<small>P</small></b></div>' +
        (ta ? '<div><span>전화</span><b class="bsf-num">' + ta.n + '<small>통</small></b></div>' : '') + '</div>' +
        goalBar(F) +
        '<p class="bsf-lead">고민하지 말고 한 장씩만 따라오세요. 지금 ' + s.p + 'P' +
          (gain ? ', 카드를 다 하면 <b>' + (s.p + gain) + 'P</b>' : '') +
          (ta && rn && s.p + gain + rn >= s.goal ? ', 전화 ' + rn + '통까지 걸면 목표 <b>' + s.goal + 'P</b>예요.' : '예요.') + '</p>' +
      '</div>' +
      (dueN ? '<div class="bsf-box bsf-box-red">⏰ 오늘이 청약 기한인 분이 ' + dueN + '분 있어요.</div>' : '') +
      (ready.length ? '<div class="bsf-c"><h3 class="bsf-h3">제가 준비해 둔 것</h3><ul class="bsf-rows">' + ready.join('') + '</ul></div>' : '') +
      '<div class="bsf-c"><h3 class="bsf-h3">오늘 차례</h3><ul class="bsf-rows">' + pre + '</ul>' +
        (todo.length > 4 ? '<button class="bsf-more" data-bs="list">' + todo.length + '장 모두 보기 ›</button>' : '') + '</div>' +
      '<div class="bsf-dock"><button class="bsf-btn" data-bs="start">네, 첫 장부터 갈게요</button>' +
        '<button class="bsf-txt" data-bs="list">오늘 차례 먼저 볼게요</button></div>' +
      '</div>';
  }

  /* 통화 결과 — 본체 홈 카드와 **같은 두 낱말**입니다 (5번).
     [적는 값, 보이는 글]. 「🚫 거절」 은 여기서 안 적습니다 — 고객 창으로 보냅니다. */
  var CALL_RES = [['부재', '📵 부재'], ['상담', '🤝 통화됨']];
  function namesList(F, c, checkable) {
    var l = F.ctx.fw.chk[c.id] || [], R = F.ctx.fw.res || {};
    return '<ul class="bsf-rows bsf-names">' + arr(c.names).map(function (r) {
      var on = l.indexOf(r.cid) >= 0, said = R[r.cid] || '';
      return '<li class="bsf-row' + (on ? ' on' : '') + '">' +
        (checkable ? '<span class="bsf-ck' + (on ? ' on' : '') + '" aria-hidden="true">' + (on ? '✓' : '📞') + '</span>' : ic('👤')) +
        '<div class="bsf-row-t"><b>' + esc(r.name) + '님' + (r.tag ? ' <span class="bsf-chip bsf-chip-or">' + esc(r.tag) + '</span>' : '') + '</b>' +
        (r.line ? '<span>' + esc(r.line) + '</span>' : '') + '</div>' +
        '<div class="bsf-row-r">' +
        (checkable
          ? (on ? '<span class="bsf-said">' + esc(said === '상담' ? '통화됨' : said || '적었어요') + '</span>'
                : r.cid
                  ? CALL_RES.map(function (v) {
                      return '<button class="bsf-call" data-bs="tick" data-id="' + esc(c.id) + '" data-cid="' + esc(r.cid) +
                        '" data-res="' + esc(v[0]) + '">' + v[1] + '</button>';
                    }).join('')
                  /* 번호를 못 읽으면 **적는 단추를 세우지 않습니다** — 눌러도 아무 일이 없는
                     단추가 제일 나쁩니다. 모르면 모른다고 적습니다 (1번 · 6번). */
                  : '<span class="bsf-said bsf-said-no">번호를 못 읽어 여기서는 못 적어요</span>')
          : '') +
        (r.cid ? '<button class="bsf-link" data-bs="cust" data-cid="' + esc(r.cid) + '" data-ckey="' + esc(r.key || '') + '">고객 창 ›</button>' : '') +
        '</div></li>';
    }).join('') +
    '</ul>' + (checkable ? '<p class="bsf-note">누르면 <b>그 자리에서 통화로 적힙니다</b> — 600클럽 점수도 같이 오릅니다. ' +
      '🚫 거절은 <b>고객 창</b>에서 적습니다: 한 번 적히면 그 고객께 다시 전화를 안 겁니다.</p>' : '');
  }

  function cardView(F, c) {
    var nx = F.nextOf(c), body = '';
    if (c.kind === 'cho') {
      body = c.prep
        ? '<div class="bsf-box bsf-box-blue"><div class="bsf-cap">✅ 먼저 확인할 것</div><ul class="bsf-ul">' +
            c.prep.check.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
          (c.prep.avoid.length ? '<div class="bsf-box bsf-box-red"><div class="bsf-cap">🙅 꺼내지 말 것</div><ul class="bsf-ul">' +
            c.prep.avoid.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' : '')
        : '<div class="bsf-box bsf-box-gray">준비 카드가 아직 없어요 — 고객 창에서 지난 메모를 보세요.</div>';
    }
    if (c.kind === 'ta' || c.kind === 'sub') {
      var got = (F.ctx.fw.chk[c.id] || []).length;
      body = '<div class="bsf-cnt"><span>걸었어요</span><b class="bsf-num">' + got + ' / ' + (c.n || arr(c.names).length) + '</b></div>' +
        namesList(F, c, true) +
        '';
    }
    if (c.kind === 'clm') body = namesList(F, c, false);
    if (c.kind === 'sns' && c.content) {
      body = '<div class="bsf-box bsf-box-gray"><div class="bsf-cap">✏️ 오늘 글감</div>' +
        esc(c.content.title || c.content.hook || c.content.text || '') +
        (c.content.body ? '<p class="bsf-note">' + esc(c.content.body) + '</p>' : '') + '</div>';
    }

    var how = (C6_KINDS[c.kind] || c.kind === 'ta' || c.kind === 'sub') ? F.src.how(c.kind === 'sub' ? 'ta' : c.kind, c.key || c.id) : '';
    var chips = '<span class="bsf-chip">' + (c.t || '') + '</span>' +
      '<span class="bsf-chip ' + (c.p ? 'bsf-chip-p' : '') + '">' + (c.p ? '+' + c.p + 'P' : (c.kind === 'ta' || c.kind === 'sub') ? '한 통마다 점수' : '점수 없음') + '</span>' +
      (c.due ? '<span class="bsf-chip bsf-chip-red">기한 오늘</span>' : '') +
      (c.carry ? '<span class="bsf-chip bsf-chip-or">어제 못 한 분</span>' : '');
    var yesLb = c.kind === 'clm' ? '청구 화면 열기' : (c.kind === 'ta' || c.kind === 'sub') ? '다 걸었어요' : '했어요' + (c.p ? ' +' + c.p + 'P' : '');
    var yesOff = (c.kind === 'ta' || c.kind === 'sub') && !F.allTicked(c);
    if (yesOff) yesLb = '다 걸었어요 · ' + (F.ctx.fw.chk[c.id] || []).length + ' / ' + (c.n || arr(c.names).length);

    return '<div class="bsf-panel bsf-card" data-card="' + esc(c.id) + '" data-kind="' + c.kind + '">' +
      '<div class="bsf-c">' +
        '<div class="bsf-say"><span class="bsf-av" aria-hidden="true">🤖</span><p>' + esc(c.say) + '</p></div>' +
        '<div class="bsf-qh">' + ic(c.kind, 'bsf-ic-lg') + '<div><div class="bsf-eb2">' + esc(lb(c.kind)) + '</div><h3 class="bsf-title">' + esc(c.title) + '</h3></div></div>' +
        (c.line ? '<p class="bsf-who">' + esc(c.line) + '</p>' : '') +
        '<div class="bsf-chips">' + chips + '</div>' +
        body +
      '</div>' +
      (how ? '<div class="bsf-c bsf-how"><div class="bsf-cap">💬 이렇게 말해요</div><p>“' + esc(how) + '”</p></div>' : '') +
      '<div class="bsf-src"><span>근거 · ' + esc(c.src) + '</span>' +
        (c.cid ? '<button class="bsf-link" data-bs="cust" data-cid="' + esc(c.cid) + '" data-ckey="' + esc(c.key || '') + '">고객 창 열기 ›</button>' : '') + '</div>' +
      (nx ? '<div class="bsf-c bsf-next"><ul class="bsf-rows">' + row(ic(nx.kind), esc(nx.title), '다음 · ' + (nx.t || '마지막'), '') + '</ul></div>' : '') +
      '<div class="bsf-dock">' +
        '<button class="bsf-btn" data-bs="yes" data-id="' + esc(c.id) + '"' + (yesOff ? ' disabled' : '') + '>' + yesLb + '</button>' +
        '<button class="bsf-txt" data-bs="no" data-id="' + esc(c.id) + '">못 했어요</button></div>' +
      '</div>';
  }

  function pmView(F) {
    var did = F.cards.filter(function (x) { return x.state === 'y' && x.kind !== 'pm'; });
    var miss = F.cards.filter(function (x) { return x.state === 'n'; });
    var s = F.score(), left = Math.max(0, s.goal - s.p);
    var tomorrow = miss.filter(function (x) { return x.cid; });
    return '<div class="bsf-panel bsf-pm">' +
      '<div class="bsf-c">' +
        '<div class="bsf-cnt"><span>오늘 점수</span><b class="bsf-num">' + s.p + ' / ' + s.goal + 'P</b></div>' + goalBar(F) +
        '<div class="bsf-stats"><div><span>했어요</span><b class="bsf-num">' + did.length + '<small>장</small></b></div>' +
        '<div><span>못 했어요</span><b class="bsf-num">' + miss.length + '<small>장</small></b></div>' +
        '<div><span>' + (left ? '남은 점수' : '목표') + '</span><b class="bsf-num">' + (left ? left + '<small>P</small>' : '달성') + '</b></div></div>' +
        '<p class="bsf-lead">' + (left
          ? '오늘 ' + s.p + 'P까지 왔어요. 남은 ' + left + 'P는 내일 아침에 이어가요.'
          : '오늘 목표 ' + s.goal + 'P 채웠어요. 정말 잘하셨어요! 🎉') + '</p>' +
      '</div>' +
      (tomorrow.length ? '<div class="bsf-c"><h3 class="bsf-h3">내일 아침 맨 앞</h3><ul class="bsf-rows">' +
        tomorrow.map(function (x) { return row(ic(x.kind), esc(x.title), '오늘 못 했어요', ''); }).join('') +
        '</ul><p class="bsf-note">못 만난 분은 600클럽이 내일 한 번 앞으로 밀어 드려요.</p></div>' : '') +
      '<div class="bsf-dock"><button class="bsf-btn" data-bs="yes" data-id="pm">오늘 마무리</button></div>' +
      '</div>';
  }

  function endView(F) {
    var s = F.score();
    return '<div class="bsf-panel bsf-end"><div class="bsf-c bsf-endc">' +
      '<div class="bsf-ok" aria-hidden="true">✓</div>' +
      '<h3 class="bsf-title">오늘 따라가기 끝!</h3>' +
      '<div class="bsf-big bsf-num">' + s.p + ' / ' + s.goal + 'P</div>' +
      '<p class="bsf-note">아래 「전체 보기」에서 오늘 비서 카드를 다시 볼 수 있어요.</p>' +
      '</div></div>';
  }

  function listView(F, open) {
    var n = workCards(F).length, cur = F.current();
    return '<details class="bsf-all bsf-c"' + (open ? ' open' : '') + '><summary>오늘 차례 전체<span class="bsf-mute">' + n + '장 + 퇴근 전 브리핑</span></summary><ul class="bsf-rows">' +
      F.cards.map(function (c) {
        var st = c.state === 'y' ? '<span class="bsf-chip bsf-chip-g">했어요</span>'
               : c.state === 'n' ? '<span class="bsf-chip bsf-chip-red">못 했어요</span>'
               : cur === c ? '<span class="bsf-chip bsf-chip-now">지금</span>'
               : (c.p ? '<span class="bsf-chip bsf-chip-p">+' + c.p + 'P</span>' : '');
        return row(ic(c.kind), esc(c.title), c.t || '마지막', st,
          (c.state === 'y' ? 'y' : c.state === 'n' ? 'n' : '') + (cur === c ? ' cur' : ''));
      }).join('') + '</ul></details>';
  }

  function render(F, opt) {
    var st = F.stage(), c = F.current(), main;
    if (st === 'am') main = amView(F);
    else if (st === 'end') main = endView(F);
    else if (st === 'pm') main = pmView(F);
    else main = cardView(F, c);
    return '<div class="bsf">' + head(F) + main + listView(F, opt.listOpen) + '</div>';
  }

  /* ---------------------------------------------------------------
     6. 붙이기 — renderAssistant 맨 위에서 BSF.mount(el)
     --------------------------------------------------------------- */
  /* ★★ 색은 <b>본체 :root 의 --t-* 한 벌</b>을 그대로 씁니다 (2026-12-20 재어 보고 고침).
     ⚠ 넘겨받은 글은 --bg · --card · --blue 를 가정했는데 <b>본체에 그 이름이 없습니다</b>
       (열여섯 중 넷만 있고, 실제 색판은 --t-point #1A56DB · --t-bg · --t-card · --t-sub …).
       더 나쁜 것은 그 CSS 가 <b>--t-bg · --t-card · --t-ink · --t-line 을 제 것으로 덮어써</b>
       본체 색을 .bsf 안에서 깨뜨린다는 것이었습니다. 그래서 색판을 통째로 걷어냈습니다.
     ★ 사장님 말씀 「디자인도 원래 토스디자인에서 다 망가졌는데 다시해」 — 다시 칠하지 않고
       <b>본체가 쓰는 그 색</b>을 그대로 씁니다. 본체 테마가 바뀌면 따라갑니다 (5번).
     ⛔ --t-seal · --t-sealk 는 광고심의 색이라 쓰지 않습니다. */
  var CSS = [
    /* 🖥 판 X1120 — <b>오른쪽 고객 칸 밑으로 들어가지 않게.</b>
       재어 보니 1280px 에서 414px · 1440px 에서 322px · 1600px 에서 162px 이 칸 밑에
       깔려 「했어요」 단추의 오른쪽이 가려졌습니다. (옛 비서 카드도 main 에서 똑같이
       깔려 있었습니다 — 제가 만든 것은 아니지만, <b>여기서는 그 자리가 단추</b>라
       하루가 멈춥니다. 사장님 말씀 「따라만 가면」.)
       ★ 너비를 새로 정하지 않습니다 — 본체가 칸을 세우며 적어 두는 --cus-side-w 를
         그대로 읽습니다. 칸이 걷히면 body.cus-side 가 빠져 저절로 돌아옵니다 (5번).
       ★ 폰은 한 글자도 안 바뀝니다 — 폰에서는 이 칸이 아예 안 섭니다. */
    'body.cus-side .bsf,body.cus-side .bsf-rest{margin-right:calc(var(--cus-side-w,0px) + 16px)}',
    '.bsf{font-family:var(--t-font);font-size:16px;line-height:1.6;letter-spacing:-.015em;word-break:keep-all;overflow-wrap:anywhere;color:var(--t-ink);display:flex;flex-direction:column;gap:12px;margin:0 0 20px;max-width:100%;padding-bottom:var(--bsf-bot,0px)}',
    '.bsf *{box-sizing:border-box;margin:0;padding:0}',
    '.bsf button{font:inherit;color:inherit;cursor:pointer;border:0;background:none}',
    '.bsf button:focus-visible{outline:3px solid var(--t-point);outline-offset:2px;border-radius:var(--t-r-xs)}',
    '.bsf-num{font-variant-numeric:tabular-nums}',
    '.bsf-panel{display:flex;flex-direction:column;gap:12px;scroll-margin-top:var(--bsf-top,72px);animation:bsfIn .35s ease both}',
    '@keyframes bsfIn{from{transform:translateY(8px);opacity:.4}to{transform:none;opacity:1}}',
    '.bsf-c{background:var(--t-card);border-radius:var(--t-r-sheet);padding:22px 20px;box-shadow:var(--shadow-sm);min-width:0}',
    '.bsf-head{display:flex;flex-direction:column;gap:6px;padding:4px 4px 2px}',
    '.bsf-top{display:flex;align-items:center;justify-content:space-between;gap:8px}',
    '.bsf-call{font:inherit;font-size:15px;font-weight:700;color:var(--t-ink-2);background:var(--t-bg-2);border:1px solid var(--t-line);border-radius:var(--t-r-xs);padding:9px 11px;margin-left:6px;cursor:pointer;min-height:44px}',
    '.bsf-call:hover{background:var(--t-point-l);color:var(--t-point);border-color:var(--t-point-l)}',
    '.bsf-said{font-size:15px;font-weight:800;color:var(--t-pos);margin:0 10px 0 6px}',
    '.bsf-said-no{color:var(--t-sub);font-weight:700}',
    '.bsf-ck{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;flex:0 0 30px;font-size:15px;border-radius:50%;background:var(--t-bg-2);color:var(--t-sub)}',
    '.bsf-ck.on{background:var(--t-pos-l);color:var(--t-pos);font-weight:800}',
    '.bsf-note b{color:var(--t-ink-2);font-weight:800}',
    '.bsf-when{font-size:15px;font-weight:700;color:var(--t-sub);letter-spacing:.2px}',
    /* 🙋 판 X1123 — 둘러싼 화면이 이미 「오늘 N/30P」 를 적었으면(600클럽 화면) 딱지를 접습니다.
       ★ 지우지 않습니다 — 그 이름표로 세 화면이 같은 수인지 재기 때문입니다 (0-1번). */
    '.bsf-nos .bsf-score{display:none}',
    '.bsf-score{display:inline-flex;align-items:center;gap:5px;background:var(--t-card);border-radius:20px;padding:5px 14px 5px 8px;box-shadow:var(--shadow-sm);font-size:15px;font-weight:800;color:var(--t-sub)}',
    '.bsf-score b{font-size:17px;color:var(--t-ink)}',
    '.bsf-score-ic{font-size:17px}',
    '.bsf-hi{font-size:17px;font-weight:600;color:var(--t-sub);margin-top:6px}',
    '.bsf-h1{font-size:clamp(26px,7vw,32px);line-height:1.32;font-weight:800;letter-spacing:-.035em}',
    '.bsf-step{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font-size:16px;font-weight:700;color:var(--t-sub);margin-top:6px}',
    '.bsf-step b{font-size:20px;color:var(--t-point)}',
    '.bsf-bar{height:6px;border-radius:3px;background:var(--t-line);overflow:hidden}',
    '.bsf-bar i{display:block;height:100%;background:var(--t-point);border-radius:3px;transition:width .4s ease}',
    '.bsf-c .bsf-bar{margin:16px 0 12px}',
    '.bsf-stats{display:flex;gap:8px}',
    '.bsf-stats>div{flex:1;min-width:0;background:var(--t-bg-2);border-radius:var(--t-r-sm);padding:12px 10px;display:flex;flex-direction:column;gap:2px}',
    '.bsf-stats span{font-size:15px;font-weight:700;color:var(--t-sub)}',
    '.bsf-stats b{font-size:24px;font-weight:800;letter-spacing:-.03em}',
    '.bsf-stats small,.bsf-big small{font-size:16px;font-weight:700;color:var(--t-sub);margin-left:1px}',
    '.bsf-c .bsf-stats{margin-top:4px}',
    '.bsf-big{font-size:clamp(40px,11vw,52px);font-weight:900;letter-spacing:-.04em;line-height:1.15}',
    '.bsf-lead{font-size:16px;color:var(--t-sub)}',
    '.bsf-lead b{color:var(--t-ink)}',
    '.bsf-h3{font-size:18px;font-weight:800;letter-spacing:-.02em;margin-bottom:6px}',
    '.bsf-rows{list-style:none}',
    '.bsf-row{display:flex;align-items:center;gap:12px;padding:12px 0}',
    '.bsf-row+.bsf-row{border-top:1px solid var(--t-line)}',
    '.bsf-row-t{flex:1;min-width:0;display:flex;flex-direction:column}',
    '.bsf-row-t b{font-size:17px;font-weight:700;line-height:1.4}',
    '.bsf-row-t span{font-size:15px;color:var(--t-sub2);line-height:1.45}',
    '.bsf-row-r{flex:none}',
    /* 전화 줄은 오른쪽에 단추가 둘 더 붙습니다 — 폰에서는 이름을 밀어내
       「뺑덕어멈님」 이 한 글자씩 세로로 쌓였습니다. 좁으면 **아랫줄로 내립니다**. */
    '.bsf-names .bsf-row{flex-wrap:wrap}',
    '.bsf-names .bsf-row-t{flex:1 1 auto;min-width:150px}',
    '@media(max-width:620px){.bsf-names .bsf-row-r{flex:1 0 100%;display:flex;align-items:center;justify-content:flex-end;margin:6px 0 0}.bsf-names .bsf-call{margin:0 0 0 8px}}',
    '.bsf-row.y .bsf-row-t b{color:var(--t-sub2);text-decoration:line-through}',
    '.bsf-row.cur .bsf-row-t b{color:var(--t-point)}',
    '.bsf-ic{flex:none;width:40px;height:40px;border-radius:50%;background:var(--t-bg-2);display:grid;place-items:center;font-size:20px;line-height:1}',
    '.bsf-ic-lg{width:56px;height:56px;border-radius:var(--t-r);font-size:28px}',
    '.bsf-more{display:block;width:100%;margin-top:6px;padding:12px;border-radius:var(--t-r-sm);background:var(--t-bg-2);font-size:16px!important;font-weight:700;color:var(--t-sub)}',
    '.bsf-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}',
    '.bsf-chip{display:inline-flex;align-items:center;border-radius:20px;padding:3px 11px;font-size:15px;font-weight:700;background:var(--t-bg-2);color:var(--t-sub);white-space:nowrap;vertical-align:middle}',
    '.bsf-chip-p{background:var(--t-point-l);color:var(--t-point)}',
    '.bsf-chip-red{background:var(--t-neg-l);color:var(--t-neg)}',
    '.bsf-chip-or{background:var(--t-pur-l);color:var(--t-pur)}',
    '.bsf-chip-g{background:var(--t-pos-l);color:var(--t-pos)}',
    '.bsf-chip-now{background:var(--t-point);color:#fff}',
    '.bsf-say{display:flex;gap:10px;align-items:flex-start;background:var(--t-point-l);color:var(--t-point-d);border-radius:var(--t-r-sm);padding:13px 14px;margin-bottom:18px}',
    '.bsf-say p{font-size:16px;font-weight:600;line-height:1.55}',
    '.bsf-av{flex:none;font-size:20px;line-height:1.3}',
    '.bsf-qh{display:flex;align-items:center;gap:14px}',
    '.bsf-eb2{font-size:15px;font-weight:800;color:var(--t-point)}',
    '.bsf-title{font-size:clamp(23px,6.2vw,27px);line-height:1.32;font-weight:800;letter-spacing:-.03em}',
    '.bsf-who{font-size:16px;color:var(--t-sub);margin-top:8px}',
    '.bsf-box{border-radius:var(--t-r-sm);padding:15px 16px;font-size:16px;line-height:1.6}',
    '.bsf-c .bsf-box{margin-top:12px}',
    '.bsf-box-gray{background:var(--t-bg-2);color:var(--t-ink-2)}',
    '.bsf-box-red{background:var(--t-neg-l);color:var(--t-neg);font-weight:700}',
    '.bsf-box-red .bsf-ul{font-weight:600}',
    '.bsf-box-blue{background:var(--t-point-l);color:var(--t-point-d);font-weight:700}',
    '.bsf-box-green{background:var(--t-pos-l);color:var(--t-pos);font-weight:700}',
    '.bsf-cap{font-size:15px;font-weight:800;margin-bottom:4px}',
    '.bsf-ul{padding-left:20px!important}',
    '.bsf-ul li+li{margin-top:4px}',
    '.bsf-how p{font-size:18px;font-weight:700;line-height:1.55;color:var(--t-ink)}',
    '.bsf-how .bsf-cap{color:var(--t-point)}',
    '.bsf-src{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;font-size:15px;color:var(--t-sub2);padding:0 6px}',
    '.bsf-link{font-size:15px!important;font-weight:700;color:var(--t-sub)!important;padding:6px 0!important;white-space:nowrap;flex:none}',
    '.bsf-next{padding-top:6px;padding-bottom:6px}',
    '.bsf-next .bsf-row-t span{color:var(--t-point);font-weight:700}',
    '.bsf-cnt{display:flex;justify-content:space-between;align-items:baseline;margin-top:16px;font-size:15px;font-weight:700;color:var(--t-sub)}',
    '.bsf-cnt b{font-size:18px;color:var(--t-point)}',
    '.bsf-names{margin-top:4px}',
    '.bsf-row.on .bsf-row-t>b{color:var(--t-sub2)}',
    '.bsf-note{font-size:15px;color:var(--t-sub2);margin-top:10px}',
    '.bsf-dock{position:sticky;bottom:var(--bsf-bot,0px);z-index:3;display:flex;flex-direction:column;align-items:stretch;gap:2px;padding:22px 0 calc(8px + env(safe-area-inset-bottom,0px));margin-top:-4px;background:linear-gradient(transparent,var(--t-bg) 20px)}'   /* ★ 20px 부터 <b>꽉 찬 바탕</b> — 단추가 22px 에서 시작하므로 그 밑으로 글자가 비쳐 보이지 않습니다. 26% 로 두었더니 띠가 길어질수록 비치는 자리가 같이 길어졌습니다 */,
    '.bsf-btn{width:100%;border-radius:var(--t-r-btn)!important;padding:17px!important;font-size:17px!important;font-weight:800;background:var(--t-point)!important;color:#fff!important;transition:opacity .2s,transform .1s}',
    '.bsf-btn:active{transform:scale(.98)}',
    '.bsf-btn[disabled]{opacity:.35;cursor:default}',
    '.bsf-txt{padding:12px!important;font-size:16px!important;font-weight:700;color:var(--t-sub)!important}',
    '.bsf-hint{text-align:center;font-size:15px;font-weight:700;color:var(--t-sub2);margin-bottom:6px}',
    '.bsf-endc{display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px;padding:32px 20px}',
    '.bsf-ok{width:64px;height:64px;border-radius:50%;background:var(--t-pos);color:#fff;display:grid;place-items:center;font-size:32px;font-weight:900}',
    '.bsf-all{padding-top:6px;padding-bottom:6px}',
    '.bsf-all summary{list-style:none;display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:48px;cursor:pointer;font-size:17px;font-weight:800}',
    '.bsf-all summary::-webkit-details-marker{display:none}',
    '.bsf-all summary::after{content:"›";font-size:22px;color:var(--t-sub2);transition:transform .2s;margin-left:4px}',
    '.bsf-all[open] summary::after{transform:rotate(90deg)}',
    '.bsf-mute{margin-left:auto;font-size:15px;font-weight:600;color:var(--t-sub2)}',
    '.bsf-all .bsf-rows{border-top:1px solid var(--t-line)}',
    '.bsf-rest{margin-top:4px}',
    '.bsf-rest>summary{list-style:none;cursor:pointer;font-size:16px;font-weight:700;color:var(--t-sub2);min-height:48px;display:flex;align-items:center;padding:0 4px}',
    '.bsf-rest>summary::-webkit-details-marker{display:none}',
    '@media (min-width:900px){.bsf-c{padding:26px 28px}}'
  ].join('\n');

  function injectCss(doc) {
    if (doc.getElementById('bsf-css')) return;
    var s = doc.createElement('style'); s.id = 'bsf-css'; s.textContent = CSS; doc.head.appendChild(s);
  }

  function mount(el, srcOver) {
    if (!el) return null;
    var doc = el.ownerDocument;
    injectCss(doc);
    var F = createFlow(srcOver), listOpen = false;
    function draw() { el.innerHTML = F.html({ listOpen: listOpen }); fitBot(); }
    el.innerHTML = '<div class="bsf"><div class="bsf-head"><span class="bsf-when">오늘을 읽는 중…</span></div>' +
      '<div class="bsf-c"><p class="bsf-lead">오늘 할 일을<br>모으는 중이에요…</p></div></div>';
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-bs]');
      if (!b || !el.contains(b)) return;
      var a = b.getAttribute('data-bs'), id = b.getAttribute('data-id');
      if (a === 'start') F.start();
      else if (a === 'list') {
        listOpen = true; draw();
        var d = el.querySelector('.bsf-all'); if (d) d.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      else if (a === 'yes') F.yes(id);
      else if (a === 'no') F.no(id);
      else if (a === 'tick') F.tick(id, b.getAttribute('data-cid'), b.getAttribute('data-res'));
      else if (a === 'cust') { F.src.openCust(b.getAttribute('data-cid'), b.getAttribute('data-ckey') || ''); return; }
      listOpen = !!(el.querySelector('.bsf-all') || {}).open;
      draw();
      if (a === 'start' || a === 'yes' || a === 'no') {
        /* 새 카드는 늘 첫 줄(비서 한마디)부터 보이게 */
        var t = el.querySelector('.bsf-card,.bsf-pm,.bsf-end'), vh = (doc.defaultView || {}).innerHeight || 800;
        if (t) { var top = t.getBoundingClientRect().top; if (top < 0 || top > vh * 0.5) t.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
      }
    });
    /* 아래 고정 띠 밑으로 단추가 숨지 않게 — 재어서 깝니다.
       ⚠ 폰에서만 서는 띠라 창 크기가 바뀌면 다시 잽니다. 띠가 없으면 0 입니다. */
    function fitBot() {
      var w = doc.defaultView || G, h = 0;
      try {
        var b = src0.botBarSel && doc.querySelector(src0.botBarSel), cs = b && w.getComputedStyle(b);
        if (cs && cs.position === 'fixed' && cs.display !== 'none') {
          var top = b.getBoundingClientRect().top;
          h = Math.max(0, Math.round((w.innerHeight || 0) - top));          /* ① 띠 높이만큼 올린다 */
          el.style.setProperty('--bsf-bot', h + 'px');
          /* ② 그래도 겹치면 **겹친 만큼** 더 올린다 — 붙는 자리가 창이 아니라
                스크롤 칸에 붙어서, 띠 높이만으로는 모자랄 때가 있습니다.
                아래에 아직 내용이 있을 때(= 정말 붙어 있을 때)만 잽니다. */
          var root = el.querySelector('.bsf'), dock = el.querySelector('.bsf-dock');
          if (dock && root && root.getBoundingClientRect().bottom > top) {
            var over = Math.round(dock.getBoundingClientRect().bottom - top);
            if (over > 0) h += over;
          }
        }
      } catch (e) {}
      el.style.setProperty('--bsf-bot', h + 'px');
    }
    var src0 = F.src;
    try { (doc.defaultView || G).addEventListener('resize', fitBot); } catch (e) {}
    fitBot();

    F.redraw = draw;
    F.fitBot = fitBot;
    F.ready = F.load().then(function () { draw(); fitBot(); return F; });
    el._bsf = F;
    return F;
  }

  /* 기존 비서 카드들은 지우지 않고 접어 둡니다 — renderAssistant 에서 감싸기 (6번) */
  function wrapRest(html) {
    return '<details class="bsf-rest"><summary>전체 보기 ▸</summary>' + html + '</details>';
  }

  var BSF = { mount: mount, createFlow: createFlow, bsQueue: bsQueue, loadCtx: loadCtx, subFor: subFor,
              wrapRest: wrapRest, SRC: SRC, CSS: CSS, SUB_MAX: SUB_MAX };
  G.BSF = BSF;
  G.bsQueue = bsQueue;
  if (typeof module !== 'undefined' && module.exports) module.exports = BSF;
})(typeof window !== 'undefined' ? window : globalThis);
