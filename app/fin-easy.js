/* ═══ 🌅 쉬운 계산 — 목적 고르기 → 한 장에 질문 하나 → 결론 먼저 (판 X975) ═══════════════
   사장님 말씀 2026-12-16 「재무설계 계산기 디자인만 조금 쉽게 할거야 누구나 사용할수 있도록」
   → 그림 셋 중 「목적 고르기 → 질문 하나씩 → 결론 먼저」 에 「응. 그렇게해」.
   ★ 이 파일은 <b>문</b>일 뿐입니다. 숫자는 계산기 칸(s_age · s_target · s_nps …)에 그대로 적고,
     셈은 finReady() <b>한 곳</b>이 합니다 — 여기서 연금을 따로 세면 한 고객에게 답이 둘이 됩니다(5번).
   ★ 빈칸은 끝까지 「모름」 입니다. 「없어요」 를 눌러야 0 입니다 — 둘을 섞으면 「퇴직연금이 없다」 가 됩니다(1번).
     finReady() 는 빈칸을 0 으로 더하므로, 결과에서 <b>모름인 칸을 이름으로 밝히고</b> 「빼고 셈했어요」 라고 적습니다.
   ★ 나이를 모르면 결과를 세우지 않습니다 — 연금저축이 은퇴까지 몇 년 불어나는지를 셀 수 없습니다(psAccPlan 은 비면 40세로 셉니다).
   ★ 밖으로 나가는 글(카톡)은 이름을 가립니다(rptMask · 3번). 서버는 한 번도 부르지 않습니다(7번).
   이름 접두사: fez* · FEZ (다른 세션과 안 겹치게 · 11번)
   ══════════════════════════════════════════════════════════════════════════════ */
(function (g) {
  'use strict';
  var d = g.document;

  /* 목적 카드 — 늘어도 빠뜨릴 자리가 없게 표 하나(5번). on:false 는 아직 안 만든 것(지어내지 않음 · 1번) */
  var FEZ_PURPOSE = [
    { k: 'pen',  ico: '🌅', t: '노후 연금', s: '은퇴 뒤 매달 얼마?',     on: true  },
    { k: 'edu',  ico: '🎓', t: '자녀 교육', s: '대학까지 얼마 필요?',     on: false, tab: 'edufund' },
    { k: 'ins',  ico: '🛡️', t: '보험 점검', s: '지금 보장 충분?',         on: false, tab: 'insurance' },
    { k: 'home', ico: '🏠', t: '집 · 대출', s: '갚으면서 모을 수 있나',   on: false, tab: 'realestate' }
  ];
  /* ★ 사장님 말씀 2026-12-19 「다른 메뉴가 다 사라지잖아」 — 문이 넷만 보여 주자 계산기의 나머지 화면
     (현금흐름 · 투자 · 상속 · 팩트체크 · 상담 가이드 …)으로 갈 길이 안 보였습니다.
     그래서 <b>모든 메뉴</b>를 문 안에 같이 세웁니다. 목록은 여기 적지 않고 계산기 머리줄 단추
     (.top-tab-grid .report-tab)에서 <b>그대로 읽습니다</b> — 메뉴가 늘어도 빠뜨릴 자리가 없습니다(5번).
     누르면 그 단추를 그대로 누릅니다(여는 자를 두 벌 만들지 않음). 쉬운 질문이 아직 없는 목적도
     막다른 길이 아니라 그 목적의 <b>지금 화면</b>(tab)으로 갑니다. */
  function menuBtns() {
    var a = d.querySelectorAll('.top-tab-grid .report-tab'), o = [];
    for (var i = 0; i < a.length; i++) {
      var b = a[i], ico = b.querySelector('.rt-ico'), tt = b.querySelector('.rt-title'), sb = b.querySelector('.rt-sub');
      var t = tt ? tt.textContent.trim() : b.textContent.trim();
      if (t) o.push({ b: b, ico: ico ? ico.textContent.trim() : '', t: t, s: sb ? sb.textContent.trim() : '' });
    }
    return o;
  }

  /* 질문 — 한 장에 하나. f 의 id 는 계산기의 진짜 칸입니다(새 칸을 만들지 않습니다) */
  var FEZ_STEPS = {
    pen: [
      { k: 'age', q: '몇 살이세요?<br>언제 은퇴하고 싶으세요?', sub: '대략이면 돼요',
        need: 's_age',
        f: [ { id: 's_age', l: '지금 나이', u: '세' },
             { id: 's_rage', l: '은퇴하고 싶은 나이', u: '세', chips: [55, 60, 65, 70], hint: '비워 두면 65세로 셉니다' },
             { id: 's_gender', l: '성별', pick: ['남성', '여성'] } ] },
      { k: 'goal', q: '은퇴하고 한 달에<br>얼마면 살 수 있을까요?', sub: '오늘 물가로 · 부부라면 둘이 함께 쓰는 돈',
        f: [ { id: 's_target', l: '은퇴 후 한 달 생활비', u: '만원', chips: [200, 250, 300, 400], unk: true } ] },
      { k: 'nps', q: '국민연금은<br>얼마 나온대요?', sub: '국민연금공단 「내 연금 알아보기」 에서 조회한 월 금액',
        f: [ { id: 's_nps', l: '국민연금 (매달)', u: '만원', unk: true, none: true } ],
        extra: { id: 's_gross', l: '조회액을 모르면 — 연봉', u: '만원', note: '어림만 보여 드려요 · 셈에는 넣지 않아요' } },
      { k: 'retp', q: '회사 퇴직연금은요?', sub: '퇴직금을 연금으로 받으면 매달 얼마인지 · 회사나 퇴직연금 앱에서 확인',
        f: [ { id: 's_retire_pen', l: '퇴직연금 (매달)', u: '만원', unk: true, none: true } ] },
      { k: 'acc', q: '연금저축 · IRP,<br>지금 얼마나 모였어요?', sub: '쌓인 돈이 있어야 은퇴 때 매달 얼마인지 셉니다',
        f: [ { id: 's_pen_acc', l: '지금 쌓인 돈', u: '만원', unk: true, none: true },
             { id: 's_pension', l: '매달 넣는 돈 — 연금저축', u: '만원', none: true } ] }
    ]
  };

  var S = { p: 'pen', i: 0, view: 'door' };

  function $(id) { return d.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function raw(id) { var e = $(id); return e ? String(e.value == null ? '' : e.value).trim() : ''; }
  function known(id) { var r = raw(id); return r !== '' && isFinite(+r); }
  function num(id) { var r = raw(id); return r !== '' && isFinite(+r) ? +r : null; }
  function man(v) {
    v = Math.round(v); if (!v) return '0원';
    var a = Math.abs(v), e = Math.floor(a / 10000), r = a % 10000;
    return (v < 0 ? '-' : '') + (e ? e + '억' + (r ? ' ' + r.toLocaleString() + '만원' : '') : r.toLocaleString() + '만원');
  }

  /* 칸에 적고 계산기에게 알립니다 — 칸의 oninput="render()" 가 그대로 돕니다 */
  function put(id, v) {
    var e = $(id); if (!e) return;
    e.value = v == null ? '' : String(v);
    try { e.dispatchEvent(new Event(e.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true })); } catch (x) {}
    try { d.body.removeAttribute('data-sample'); } catch (x) {}   /* 사람이 고친 칸이 생기면 견본 띠를 내립니다(계산기 규칙 그대로) */
  }

  /* ── 결과 — finReady() 가 센 것 그대로 + 모름을 이름으로 ─────────────────── */
  function result() {
    if (!known('s_age')) return { ok: false, why: 'age' };
    if (!known('s_target') || !(num('s_target') > 0)) return { ok: false, why: 'goal' };
    var R = g.finReady(), target = num('s_target'), rage = known('s_rage') ? num('s_rage') : 65;
    var unk = [];
    if (!known('s_nps')) unk.push('국민연금');
    if (!known('s_retire_pen')) unk.push('퇴직연금');
    if (!R.acc) unk.push('연금저축 · IRP');
    var parts = R.parts.filter(function (p) { return p.v > 0; });
    var est = null;
    try { if (!known('s_nps') && typeof g.finNpsEst === 'function') { var N = g.finNpsEst(); if (N && N.est && N.monthly > 0) est = N; } } catch (x) {}
    return { ok: true, target: target, rage: rage, rageSet: known('s_rage'), total: R.total, gap: Math.max(target - R.total, 0),
      parts: parts, unk: unk, est: est, sample: d.body.hasAttribute('data-sample') };
  }

  /* ── 그리기 ─────────────────────────────────────────────────────────── */
  var CSS = '' +
    '#fezDim{position:fixed;inset:0;z-index:9800;background:#F2F4F6;display:none;overflow:auto;-webkit-overflow-scrolling:touch;font-family:inherit;color:#191F28;letter-spacing:-.02em}' +
    '#fezDim.on{display:block}' +
    '#fezBox{max-width:480px;margin:0 auto;min-height:100%;display:flex;flex-direction:column;padding:14px 18px 0}' +
    '.fez-top{display:flex;align-items:center;gap:10px;min-height:44px}' +
    '.fez-top .fez-k{flex:1;font-size:14px;font-weight:800;color:#1B64DA}' +
    '.fez-x{border:0;background:#fff;border-radius:12px;width:44px;height:44px;font-size:20px;color:#4E5968;cursor:pointer}' +
    '.fez-bar{height:6px;background:#E5E8EB;border-radius:3px;margin:4px 0 18px;overflow:hidden}' +
    '.fez-bar b{display:block;height:6px;background:#3182F6;border-radius:3px;transition:width .25s}' +
    '.fez-h{font-size:26px;font-weight:800;line-height:1.32;margin:4px 0 0}' +
    '.fez-sub{font-size:15px;color:#4E5968;margin-top:8px;line-height:1.5}' +
    '.fez-body{flex:1;padding-bottom:20px}' +
    '.fez-pur{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:20px}' +
    '.fez-pc{border:0;background:#fff;border-radius:18px;padding:18px 14px;text-align:left;font:inherit;font-size:17px;font-weight:800;color:#191F28;cursor:pointer;min-height:118px}' +
    '.fez-pc i{font-style:normal;font-size:30px;display:block;margin-bottom:8px}' +
    '.fez-pc span{display:block;font-size:13px;color:#6B7684;font-weight:600;margin-top:4px}' +
    '.fez-pc.off{color:#6B7684}' +
    '.fez-pc.off em{display:inline-block;font-style:normal;font-size:13px;font-weight:800;color:#4E5968;background:#F2F4F6;border-radius:6px;padding:2px 6px;margin-top:6px}' +
    '.fez-pc.all{grid-column:span 2;min-height:0;display:flex;align-items:center;gap:10px}' +
    '.fez-pc.all i{font-size:24px;margin:0}' +
    '.fez-f{background:#fff;border-radius:16px;padding:14px 16px;margin-top:12px}' +
    '.fez-f label{display:block;font-size:14px;color:#6B7684;font-weight:700}' +
    '.fez-f .fez-in{display:flex;align-items:baseline;gap:6px;margin-top:4px}' +
    '.fez-f input{flex:1;min-width:0;border:0;outline:0;font:inherit;font-size:28px;font-weight:800;color:#191F28;background:transparent;padding:2px 0}' +
    '.fez-f input::placeholder{color:#C9CFD6}' +
    '.fez-f input{-moz-appearance:textfield;appearance:textfield}.fez-f input::-webkit-inner-spin-button,.fez-f input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}' +
    '.fez-f .fez-u{font-size:17px;color:#6B7684;font-weight:700}' +
    '.fez-f .fez-st{font-size:13px;font-weight:700;margin-top:4px;color:#6B7684}' +
    '.fez-f .fez-st.zero{color:#1B64DA}' +
    '.fez-chips{display:flex;gap:7px;flex-wrap:wrap;margin-top:10px}' +
    '.fez-chips button{border:0;background:#F2F4F6;border-radius:10px;padding:10px 13px;font:inherit;font-size:15px;font-weight:700;color:#4E5968;cursor:pointer;min-height:44px}' +
    '.fez-chips button.on{background:#E8F3FF;color:#1B64DA}' +
    '.fez-ex{border:1.5px dashed #C9CFD6;background:transparent}' +
    '.fez-ex .fez-note{font-size:13px;color:#4E5968;margin-top:6px;line-height:1.5}' +
    '.fez-ex .fez-est{font-size:15px;font-weight:800;color:#1B64DA;margin-top:6px}' +
    '.fez-foot{position:sticky;bottom:0;background:#F2F4F6;padding:12px 0 18px}' +
    '.fez-go{display:block;width:100%;border:0;background:#3182F6;color:#fff;border-radius:16px;font:inherit;font-size:18px;font-weight:800;padding:16px;cursor:pointer;min-height:56px}' +
    '.fez-go:disabled{background:#C9CFD6;cursor:default}' +
    '.fez-go2{display:block;width:100%;border:0;background:#E8F3FF;color:#1B64DA;border-radius:16px;font:inherit;font-size:16px;font-weight:800;padding:14px;margin-top:8px;cursor:pointer;min-height:50px}' +
    '.fez-sm{display:flex;justify-content:space-between;margin-top:10px}' +
    '.fez-sm button{border:0;background:transparent;font:inherit;font-size:15px;color:#4E5968;font-weight:700;padding:8px 4px;cursor:pointer;min-height:44px}' +
    '.fez-card{background:#fff;border-radius:20px;padding:20px 18px;margin-top:12px}' +
    '.fez-tag{display:inline-block;background:#FFF4E6;color:#B54708;font-size:13px;font-weight:800;border-radius:7px;padding:3px 8px;margin-bottom:6px}' +
    '.fez-k2{font-size:16px;font-weight:800}' +
    '.fez-big{font-size:38px;font-weight:900;color:#3182F6;margin-top:4px;letter-spacing:-.03em}' +
    '.fez-big small{font-size:18px;color:#191F28;font-weight:800;margin-left:2px}' +
    '.fez-gap{font-size:16px;color:#333D4B;margin-top:6px;line-height:1.5;font-weight:600}' +
    '.fez-gap b{color:#D92D20}' +
    '.fez-gap b.ok{color:#0A7D4B}' +
    '.fez-dn{display:flex;align-items:center;gap:16px;margin-top:14px}' +
    '.fez-lg{font-size:14px;line-height:1.9;font-weight:700;color:#4E5968}' +
    '.fez-lg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:7px}' +
    '.fez-unk{background:#F9FAFB;border-radius:12px;padding:12px 14px;margin-top:14px;font-size:14px;line-height:1.6;color:#4E5968}' +
    '.fez-unk b{color:#191F28}' +
    '.fez-nx button{display:flex;align-items:center;gap:10px;width:100%;border:0;background:transparent;font:inherit;font-size:16px;font-weight:700;color:#191F28;text-align:left;padding:13px 0;border-bottom:1px solid #F2F4F6;cursor:pointer;min-height:50px}' +
    '.fez-nx button:last-child{border:0}' +
    '.fez-nx button em{font-style:normal;color:#1B64DA;font-weight:900;width:20px}' +
    '.fez-nx button span{flex:1}' +
    '.fez-nx button i{font-style:normal;color:#B0B8C1}' +
    '.fez-fine{font-size:13px;color:#4E5968;line-height:1.6;margin-top:12px}' +
    '.fez-toast{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);background:#191F28;color:#fff;border-radius:12px;padding:12px 16px;font-size:15px;font-weight:700;z-index:9810;max-width:88vw;text-align:center}' +
    /* 빈 계산기 카드에 서는 작은 문 */
    '#fezDoor{margin:0 0 14px}' +
    '#fezDoor .fez-dk{font-size:14px;font-weight:800;color:#1B64DA}' +
    '#fezDoor .fez-dh{font-size:18px;font-weight:800;margin-top:2px}' +
    '#fezDoor .fez-pur{margin-top:10px;grid-template-columns:repeat(4,1fr);gap:6px}' +
    '#fezDoor .fez-pc{background:#E8F3FF;min-height:64px;padding:8px 4px;text-align:center;font-size:14px;border-radius:14px}' +
    '#fezDoor .fez-pc.off{background:#F2F4F6;color:#4E5968}' +
    '#fezDoor .fez-pc i{font-size:22px;margin:0 0 2px}' +
    '#fezDoor .fez-pc span,#fezDoor .fez-pc em{display:none}' +
    '#fezDoor .fez-dn2{display:block;width:100%;border:0;background:#fff;border:1px solid #E5E8EB;border-radius:12px;font:inherit;font-size:15px;font-weight:800;color:#1B64DA;margin-top:8px;min-height:44px;cursor:pointer}' +
    '.fez-allh{font-size:17px;font-weight:800;margin:26px 0 0}' +
    '.fez-allh span{font-size:14px;color:#4E5968;font-weight:700;margin-left:4px}' +
    '.fez-all{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}' +
    '.fez-all button{display:flex;flex-direction:column;align-items:flex-start;border:0;background:#fff;border-radius:14px;padding:12px;font:inherit;text-align:left;cursor:pointer;min-height:64px;color:#191F28}' +
    '.fez-all button i{font-style:normal;font-size:20px}' +
    '.fez-all button b{font-size:15px;font-weight:800;margin-top:2px}' +
    '.fez-all button span{font-size:13px;color:#6B7684;font-weight:600}';

  function ensure() {
    if ($('fezDim')) return;
    var st = d.createElement('style'); st.id = 'fezCss'; st.textContent = CSS; d.head.appendChild(st);
    var dim = d.createElement('div'); dim.id = 'fezDim'; dim.setAttribute('role', 'dialog'); dim.setAttribute('aria-label', '쉬운 계산');
    dim.innerHTML = '<div id="fezBox"></div>';
    d.body.appendChild(dim);
  }

  function purHtml(withAll) {
    var h = FEZ_PURPOSE.map(function (p) {
      return '<button type="button" class="fez-pc' + (p.on ? '' : ' off') + '" onclick="fezPick(\'' + p.k + '\')"><i>' + p.ico + '</i>' + esc(p.t) +
        '<span>' + esc(p.s) + '</span>' + (p.on ? '' : '<em>지금 화면으로 ›</em>') + '</button>';
    }).join('');
    if (withAll) h += '<button type="button" class="fez-pc all" onclick="fezAll()"><i>📊</i><div>전부 한 번에 (종합 재무설계)<span>지금처럼 모든 칸</span></div></button>';
    return '<div class="fez-pur">' + h + '</div>';
  }

  function nameOf() { var n = raw('s_name'); return n ? n : ''; }

  function allHtml() {
    var M = menuBtns();
    if (!M.length) return '';
    return '<div class="fez-allh" id="fezAllH">📂 모든 메뉴 <span>' + M.length + '개 — 바로 열기</span></div><div class="fez-all">' +
      M.map(function (m, i) {
        return '<button type="button" onclick="fezMenu(' + i + ')"><i>' + esc(m.ico) + '</i><b>' + esc(m.t) + '</b>' + (m.s ? '<span>' + esc(m.s) + '</span>' : '') + '</button>';
      }).join('') + '</div>';
  }

  function doorView() {
    var nm = nameOf();
    return '<div class="fez-top"><div class="fez-k">🌅 쉬운 계산</div><button type="button" class="fez-x" onclick="fezClose()" aria-label="닫기">✕</button></div>' +
      '<div class="fez-body"><div class="fez-h">' + (nm ? esc(nm) + ' 님,<br>' : '') + '오늘 무엇이 궁금하세요?</div>' +
      '<div class="fez-sub">하나만 고르면 그 얘기에 필요한 칸만 나와요.</div>' + purHtml(true) + allHtml() + '</div>';
  }

  function fieldHtml(f) {
    var v = raw(f.id), h = '<div class="fez-f"><label for="fez_' + f.id + '">' + esc(f.l) + '</label>';
    if (f.pick) {
      h += '<div class="fez-chips">' + f.pick.map(function (o) {
        return '<button type="button" class="' + (v === o ? 'on' : '') + '" onclick="fezSet(\'' + f.id + '\',\'' + o + '\')">' + esc(o) + '</button>';
      }).join('') + '<button type="button" class="' + (v === '' ? 'on' : '') + '" onclick="fezSet(\'' + f.id + '\',\'\')">모름</button></div></div>';
      return h;
    }
    h += '<div class="fez-in"><input id="fez_' + f.id + '" type="number" inputmode="numeric" min="0" placeholder="' + (f.unk ? '모름' : '—') + '" value="' + esc(v) + '" oninput="fezIn(\'' + f.id + '\',this.value)"><span class="fez-u">' + esc(f.u) + '</span></div>';
    var st = v === '' ? (f.unk ? '비워 두면 「모름」 — 셈에서 빼고 이름을 밝혀요' : (f.hint || '')) : (v === '0' ? '「없어요」 — 0 으로 셉니다' : '');
    h += '<div class="fez-st' + (v === '0' ? ' zero' : '') + '" id="fezSt_' + f.id + '">' + esc(st) + '</div>';
    var chips = (f.chips || []).map(function (c) { return '<button type="button" class="' + (v === String(c) ? 'on' : '') + '" onclick="fezSet(\'' + f.id + '\',\'' + c + '\')">' + c + '</button>'; });
    if (f.none) chips.push('<button type="button" class="' + (v === '0' ? 'on' : '') + '" onclick="fezSet(\'' + f.id + '\',\'0\')">없어요</button>');
    if (f.unk) chips.push('<button type="button" class="' + (v === '' ? 'on' : '') + '" onclick="fezSet(\'' + f.id + '\',\'\')">모름</button>');
    if (chips.length) h += '<div class="fez-chips">' + chips.join('') + '</div>';
    return h + '</div>';
  }

  function extraHtml(x) {
    if (!x || known('s_nps')) return '';
    var v = raw(x.id), est = '';
    try { var N = g.finNpsEst && g.finNpsEst(); if (N && N.est && N.monthly > 0) est = '어림 — 월 ' + man(N.monthly) + ' 안팎 (' + (g.FIN_NPS_GUESS ? g.FIN_NPS_GUESS.from : 27) + '세부터 ' + N.years + '년 낸다고 가정 · 추정)'; } catch (e) {}
    return '<div class="fez-f fez-ex"><label for="fez_' + x.id + '">' + esc(x.l) + '</label><div class="fez-in"><input id="fez_' + x.id + '" type="number" inputmode="numeric" min="0" placeholder="모름" value="' + esc(v) + '" oninput="fezIn(\'' + x.id + '\',this.value)"><span class="fez-u">' + esc(x.u) + '</span></div>' +
      '<div class="fez-est" id="fezEst">' + esc(est) + '</div><div class="fez-note">' + esc(x.note) + ' — 공단 조회액을 넣으면 그 숫자로 셉니다.</div></div>';
  }

  function stepView() {
    var L = FEZ_STEPS[S.p], st = L[S.i], P = FEZ_PURPOSE.filter(function (p) { return p.k === S.p; })[0];
    var can = !st.need || known(st.need), last = S.i === L.length - 1;
    return '<div class="fez-top"><div class="fez-k">' + P.ico + ' ' + esc(P.t) + ' · ' + (S.i + 1) + ' / ' + L.length + '</div><button type="button" class="fez-x" onclick="fezClose()" aria-label="닫기">✕</button></div>' +
      '<div class="fez-bar"><b style="width:' + Math.round((S.i + 1) / L.length * 100) + '%"></b></div>' +
      '<div class="fez-body"><div class="fez-h">' + st.q + '</div><div class="fez-sub">' + esc(st.sub) + '</div>' +
      st.f.map(fieldHtml).join('') + extraHtml(st.extra) + '</div>' +
      '<div class="fez-foot"><button type="button" class="fez-go" id="fezGo" onclick="fezNext()"' + (can ? '' : ' disabled') + '>' + (last ? '결과 보기 ›' : '다음 ›') + '</button>' +
      '<div class="fez-sm"><button type="button" onclick="fezPrev()">‹ 이전</button>' + (st.need ? '<span></span>' : '<button type="button" onclick="fezNext()">건너뛰기 — 모름으로 둡니다</button>') + '</div></div>';
  }

  var COL = { nps: '#3182F6', retp: '#5EA0FF', priv: '#93C2FF', house: '#B8D8FF', acc: '#1B64DA' };
  function donut(r) {
    var tot = Math.max(r.target, r.total), off = 25, seg = '';
    r.parts.forEach(function (p) {
      var len = p.v / tot * 100;
      seg += '<circle cx="21" cy="21" r="15.9155" fill="none" stroke="' + (COL[p.k] || '#3182F6') + '" stroke-width="6" stroke-dasharray="' + len.toFixed(2) + ' ' + (100 - len).toFixed(2) + '" stroke-dashoffset="' + off.toFixed(2) + '"/>';
      off -= len;
    });
    var lg = r.parts.map(function (p) { return '<div><i style="background:' + (COL[p.k] || '#3182F6') + '"></i>' + esc(p.label) + ' ' + man(p.v) + '</div>'; }).join('');
    if (r.gap > 0) lg += '<div><i style="background:#E5E8EB"></i>비는 돈 ' + man(r.gap) + '</div>';
    return '<div class="fez-dn"><svg width="112" height="112" viewBox="0 0 42 42" aria-hidden="true"><circle cx="21" cy="21" r="15.9155" fill="none" stroke="#E5E8EB" stroke-width="6"/>' + seg + '</svg><div class="fez-lg">' + (lg || '<div>아직 확인된 연금이 없어요</div>') + '</div></div>';
  }

  function resView() {
    var r = result(), top = '<div class="fez-top"><div class="fez-k">🌅 노후 연금 · 결과</div><button type="button" class="fez-x" onclick="fezClose()" aria-label="닫기">✕</button></div>';
    if (!r.ok) {
      var need = r.why === 'age' ? ['지금 나이', 0] : ['은퇴 후 한 달 생활비', 1];
      return top + '<div class="fez-body"><div class="fez-card"><div class="fez-k2">아직 결과를 세울 수 없어요</div><div class="fez-gap">「' + need[0] + '」 를 알아야 비는 돈을 셀 수 있어요. 지금은 아무 숫자도 만들지 않습니다.</div></div></div>' +
        '<div class="fez-foot"><button type="button" class="fez-go" onclick="fezAt(' + need[1] + ')">' + need[0] + ' 적으러 가기 ›</button></div>';
    }
    var nm = nameOf(), unk = r.unk.length
      ? '<div class="fez-unk">🔎 <b>' + esc(r.unk.join(' · ')) + '</b> — 아직 모름이라 <b>빼고</b> 셈했어요. 확인하면 비는 돈이 줄어들 수 있어요.' +
        (r.est ? '<br>국민연금 어림: 월 ' + man(r.est.monthly) + ' 안팎 (추정 · 셈에는 안 넣음)' : '') + '</div>'
      : '';
    return top + '<div class="fez-body">' +
      '<div class="fez-card">' + (r.sample ? '<span class="fez-tag">견본 · 홍길동 — 실제 고객이 아닙니다</span>' : '') +
        '<div class="fez-k2">' + (nm ? esc(nm) + ' 님이 ' : '') + r.rage + '세부터 매달 받을 돈' + (r.rageSet ? '' : ' <span style="color:#6B7684;font-weight:600;font-size:13px">(은퇴 나이를 비워 65세로 셈)</span>') + '</div>' +
        '<div class="fez-big">' + Math.round(r.total).toLocaleString() + '<small>만원 / 월</small></div>' +
        '<div class="fez-gap">필요한 생활비 ' + man(r.target) + ' 중 — ' + (r.gap > 0 ? '<b>' + man(r.gap) + '이 비어요</b>' : '<b class="ok">다 채워져요</b>') + '</div>' +
        donut(r) + unk + '</div>' +
      '<div class="fez-card fez-nx">' +
        '<button type="button" onclick="fezDeep()"><em>1</em><span>' + (r.gap > 0 ? '비는 ' + man(r.gap) + '을 채우는 길 — 연금 시뮬레이션' : '연금 시뮬레이션에서 자세히') + '</span><i>›</i></button>' +
        '<button type="button" onclick="fezDeck()"><em>2</em><span>고객에게 보여 주기 — 발표 덱</span><i>›</i></button>' +
        '<button type="button" onclick="fezAt(0)"><em>3</em><span>숫자 고치기</span><i>›</i></button>' +
        '<button type="button" onclick="fezOpen(\'menu\')"><em>📂</em><span>다른 메뉴 보기</span><i>›</i></button>' +
      '</div>' +
      '<div class="fez-fine">지금 적은 숫자로만 셈했어요. 실제 연금액은 공단 · 회사 조회액과 다를 수 있어요. 연금저축 · IRP 는 지금 넣는 돈을 은퇴까지 이어 간다고 보고, 계산기의 기대 수익률로 셉니다(가정).</div>' +
      '</div>' +
      '<div class="fez-foot"><button type="button" class="fez-go" onclick="fezShare()">💬 카톡으로 보내기</button><button type="button" class="fez-go2" onclick="fezCopy()">📋 글만 복사</button></div>';
  }

  function paint() {
    ensure();
    var box = $('fezBox');
    box.innerHTML = S.view === 'door' ? doorView() : S.view === 'res' ? resView() : stepView();
    $('fezDim').scrollTop = 0;
  }

  /* 칸 하나만 다시 — 타자 치는 중에 다시 그리면 글자판이 내려갑니다 */
  function refresh(id) {
    var st = $('fezSt_' + id), f = null;
    FEZ_STEPS[S.p].forEach(function (s) { s.f.forEach(function (x) { if (x.id === id) f = x; }); });
    var v = raw(id);
    if (st && f) { st.textContent = v === '' ? (f.unk ? '비워 두면 「모름」 — 셈에서 빼고 이름을 밝혀요' : (f.hint || '')) : (v === '0' ? '「없어요」 — 0 으로 셉니다' : ''); st.classList.toggle('zero', v === '0'); }
    var go = $('fezGo'), step = FEZ_STEPS[S.p][S.i];
    if (go && step) go.disabled = !!(step.need && !known(step.need));
    var est = $('fezEst');
    if (est) { var t = ''; try { var N = g.finNpsEst && g.finNpsEst(); if (N && N.est && N.monthly > 0) t = '어림 — 월 ' + man(N.monthly) + ' 안팎 (' + (g.FIN_NPS_GUESS ? g.FIN_NPS_GUESS.from : 27) + '세부터 ' + N.years + '년 낸다고 가정 · 추정)'; } catch (e) {} est.textContent = t; }
    var box = d.querySelectorAll('#fezBox .fez-chips button[onclick*="\'' + id + '\'"]');
    for (var i = 0; i < box.length; i++) { var m = /,'([^']*)'\)/.exec(box[i].getAttribute('onclick')); if (m) box[i].classList.toggle('on', m[1] === v); }
  }

  function toast(t) {
    var o = d.createElement('div'); o.className = 'fez-toast'; o.textContent = t; d.body.appendChild(o);
    setTimeout(function () { if (o.parentNode) o.parentNode.removeChild(o); }, 2400);
  }

  /* 밖으로 나가는 글 — 이름은 가리고(3번), 답을 다 주지 않고 만날 까닭을 남깁니다 */
  function text() {
    var r = result(); if (!r.ok) return '';
    var nm = g.rptMask ? g.rptMask(raw('s_name')) : '고객';
    var L = [(nm === '고객' ? '' : nm + ' 님, ') + '노후 연금을 같이 점검해 봤어요 🙂', ''];
    if (r.sample) L.push('(견본 숫자 — 실제 고객이 아닙니다)');
    L.push('• 은퇴 나이 ' + r.rage + '세' + (r.rageSet ? '' : ' (정하지 않아 65세로 셈)'));
    L.push('• 필요한 생활비 월 ' + man(r.target));
    L.push('• 지금 확인된 연금 월 ' + man(r.total));
    L.push(r.gap > 0 ? '• 비는 돈 월 ' + man(r.gap) : '• 비는 돈 없음');
    if (r.unk.length) L.push('• 아직 모름: ' + r.unk.join(' · ') + ' (빼고 셈)');
    L.push('');
    L.push(r.gap > 0 ? '비는 만큼을 어떻게 채울 수 있는지, 만나서 같이 볼까요?' : '이대로 괜찮은지 몇 가지만 더 같이 확인해 볼까요?');
    L.push('※ 적어 주신 숫자로만 셈했어요. 실제 연금액은 공단 · 회사 조회액과 다를 수 있어요.');
    return L.join('\n');
  }
  function copy(t) {
    try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).then(function () { toast('복사했어요 — 카톡에 붙여 넣으세요'); }, function () { toast('복사를 못 했어요'); }); return; } } catch (e) {}
    try { var a = d.createElement('textarea'); a.value = t; d.body.appendChild(a); a.select(); d.execCommand('copy'); d.body.removeChild(a); toast('복사했어요 — 카톡에 붙여 넣으세요'); } catch (e) { toast('복사를 못 했어요'); }
  }

  /* ── 손잡이 ─────────────────────────────────────────────────────────── */
  function open(k) {
    ensure();
    if (k && FEZ_STEPS[k]) { S.p = k; S.i = 0; S.view = 'step'; } else { S.view = 'door'; }
    $('fezDim').classList.add('on');
    try { d.documentElement.style.overflow = 'hidden'; } catch (e) {}
    paint();
    if (k === 'menu') { var h = $('fezAllH'); if (h && h.scrollIntoView) try { h.scrollIntoView({ block: 'start' }); } catch (e) { h.scrollIntoView(); } }
  }
  function close() {
    var dim = $('fezDim'); if (dim) dim.classList.remove('on');
    try { d.documentElement.style.overflow = ''; } catch (e) {}
  }

  /* 그 화면 열기 — 계산기 머리줄 단추를 그대로 누릅니다(switchTab 을 따로 부르지 않음 · 5번) */
  function goTab(tab, msg) {
    var b = d.querySelector('.top-tab-grid .report-tab[onclick*="\'' + tab + '\'"]');
    close();
    if (b) b.click(); else if (typeof g.switchTab === 'function') g.switchTab(tab, null);
    /* 빈 계산기에서는 분석 화면이 숨어 있습니다(body.fin-empty) — 아무 일도 안 난 것처럼 보이지 않게 까닭을 말합니다(1번) */
    if (d.body.classList.contains('fin-empty')) toast('그 화면은 소득 · 지출 칸을 채우면 섭니다');
    else if (msg) toast(msg);
    try { var p = $('tab-' + tab); if (p && p.scrollIntoView) p.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {}
  }
  g.fezMenu = function (i) {
    var m = menuBtns()[i]; if (!m) return;
    close();
    m.b.click();
    if (d.body.classList.contains('fin-empty') && !/apexPickTrack/.test(m.b.getAttribute('onclick') || '')) toast('그 화면은 소득 · 지출 칸을 채우면 섭니다');
    try { var pane = d.querySelector('.tab-pane.on'); if (pane && pane.scrollIntoView) pane.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {}
  };
  g.fezOpen = open;
  g.fezClose = close;
  g.fezPick = function (k) {
    var P = FEZ_PURPOSE.filter(function (p) { return p.k === k; })[0];
    if (!P) return;
    if (!P.on) { goTab(P.tab, P.t + ' 쉬운 질문은 다음 순서예요 — 지금 화면을 엽니다'); return; }
    open(k);
  };
  g.fezAll = function () {
    close();
    /* 폰에서 입력 칸이 닫혀 있으면 계산기의 여닫이(sbmSet) 그대로 엽니다 — 여는 자를 두 벌 만들지 않습니다(5번) */
    try { if (typeof g.sbmShut === 'function' && typeof g.sbmSet === 'function' && g.sbmShut()) { g.sbmSet(false); return; } } catch (e) {}
    try { var s = d.querySelector('.sb-section'); if (s && s.scrollIntoView) s.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {}
  };
  g.fezIn = function (id, v) { put(id, v); refresh(id); };
  g.fezSet = function (id, v) {
    put(id, v);
    var inp = $('fez_' + id); if (inp) inp.value = v;
    refresh(id);
  };
  g.fezNext = function () {
    var L = FEZ_STEPS[S.p], st = L[S.i];
    if (st.need && !known(st.need)) return;
    if (S.i < L.length - 1) { S.i++; S.view = 'step'; } else S.view = 'res';
    paint();
  };
  g.fezPrev = function () { if (S.i > 0) { S.i--; S.view = 'step'; } else S.view = 'door'; paint(); };
  g.fezAt = function (i) { S.i = i; S.view = 'step'; paint(); };
  g.fezDeep = function () { goTab('pension'); };
  g.fezDeck = function () { close(); if (typeof g.apexPickTrack === 'function') g.apexPickTrack(); };
  g.fezShare = function () {
    var t = text(); if (!t) return;
    if (navigator.share) { navigator.share({ text: t }).catch(function () {}); return; }
    copy(t);
  };
  g.fezCopy = function () { var t = text(); if (t) copy(t); };

  /* 빈 계산기 카드 맨 위에 서는 작은 문 — finEmptyPaint 가 부릅니다 */
  function doorHtml() {
    ensure();
    var n = menuBtns().length;
    return '<div id="fezDoor"><div class="fez-dk">🌅 쉬운 계산</div><div class="fez-dh">무엇이 궁금하세요?</div>' + purHtml(false) +
      '<button type="button" class="fez-dn2" onclick="fezOpen(\'menu\')">📂 다른 메뉴' + (n ? ' ' + n + '개' : '') + ' 모두 보기 ›</button></div>';
  }

  g.FEZ = { open: open, close: close, result: result, text: text, doorHtml: doorHtml, PURPOSE: FEZ_PURPOSE, STEPS: FEZ_STEPS, state: function () { return S; } };
})(window);
