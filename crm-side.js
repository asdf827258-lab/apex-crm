/* ═══════════════════════════════════════════════════════════════════
   crm-side.js — 🗂 <b>DB 통합 CRM 고객 옆창</b> (판 X594)

   사장님 말씀 (2026-11-27)
     「DB통합CRM과 고객칸을 페이지이동없이 유지시키는게 가능할까? …
       DB통합CRM으로 바로 하지만, 고객 누르면 현재 고객 수정하는것처럼 하고싶은데 디자인부터 짜볼까」
     시안(메뉴정리_1단계\CRM_고객옆창_시안.html)을 보시고 「그치 이거지 이대로 만들어 한번에 관리되도록」

   ── 무엇을 하나 ──────────────────────────────────────────────────
   ★ 명단에서 <b>이름을 누르면</b> 그분 「DB 수정」 창이 열립니다(내 고객일 때 · 아니면 예전처럼 고객 한 장).
   ★ 넓은 화면(1100px 이상)에서는 그 창이 <b>가운데를 덮지 않고 오른쪽 옆창</b>으로 섭니다 —
     왼쪽 명단은 그대로 남고(좁은 줄: 고객 · 단계 · 상담 약속 · 관리), 다른 분을 누르면 옆창만 바뀝니다.
   ★ 옆창 맨 위 = 그분 머리(이름 · 단계 · 약속 · 💰 목표 계약금액) + 📞 전화 · 📋 단톡 문구 · ➡️ 다음 단계 +
     칸 세 개 ✏️ 고치기(DB 수정 창) · 📞 통화(TA 결과 기록 창) · 📇 고객 한 장(고객 한 장 창).
   ★ 홈(오늘 화면)에서 이름을 누르면 앱이 DB 통합 CRM 을 열고 window.apexCrmSide(id) 로 그분 옆창을 바로 띄웁니다.
     주소 ?open=<id> 로 열어도 같습니다.

   ── 새로 안 짠 것 ────────────────────────────────────────────────
   ★ <b>저장 코드 없음</b> — 칸 · 저장은 있던 창(openDb · saveDb / openCall · saveCall / cusOpen) 그대로.
     옆창은 그 창들의 <b>자리와 머리</b>만 바꿉니다. 그래서 홈 · 고객 화면 · 업적 숫자가 같이 움직입니다.
   ★ 프로그램으로 부르는 cusOpen(id) 는 예전 그대로(고객 한 장) — 바뀌는 것은 <b>명단의 이름 단추를 손으로 누를 때</b>뿐.
   ★ 좁은 화면(폰)은 창 자리는 예전 그대로(가운데) · 머리와 칸 세 개만 붙습니다.
   ★ 이 파일을 빼면(db-crm.html 맨 아래 한 줄) 예전 화면 그대로 — 되돌리는 길.
   ═══════════════════════════════════════════════════════════════════ */
(function (W) {
  'use strict';
  var D = W.document, MIN = 1100;
  var MD = { edit: 'dbModal', call: 'callModal', card: 'cusModal' }, IDS = ['dbModal', 'callModal', 'cusModal'];
  var SIDE = { on: false, id: '', tab: '' };
  var O = { openDb: W.openDb, openCall: W.openCall, cusOpen: W.cusOpen, closeModal: W.closeModal, renderDb: W.renderDb };
  if (typeof O.openDb !== 'function' || typeof O.openCall !== 'function' || typeof O.cusOpen !== 'function' || typeof O.closeModal !== 'function') return;

  function el(id) { return D.getElementById(id); }
  function E(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function T(f, d) { try { var v = f(); return v === undefined ? d : v; } catch (e) { return d; } }
  function rows() { return T(function () { return dbs; }, []) || []; }                          /* eslint-disable-line no-undef */
  function find(id) { var L = rows(), i; for (i = 0; i < L.length; i++) if (L[i] && L[i].id === id) return L[i]; return null; }
  function can(d) { return !!(d && T(function () { return W.canEditDb(d); }, false)); }
  function anyOpen() { return IDS.some(function (k) { var m = el(k); return m && m.classList.contains('open'); }); }

  function css() {
    if (el('csCss')) return;
    var s = D.createElement('style'); s.id = 'csCss';
    s.textContent = [
      '.cs-head{padding:16px 20px 0;border-bottom:1px solid #E5E8EB;background:#fff;position:sticky;top:0;z-index:2}',
      '.cs-h1{display:flex;align-items:center;gap:12px}',
      '.cs-av{flex:none;width:44px;height:44px;border-radius:22px;background:#EAF1FF;color:#1A56DB;font-weight:800;font-size:18px;display:flex;align-items:center;justify-content:center}',
      '.cs-nm{flex:1;min-width:0}.cs-nm b{display:block;font-size:20px;font-weight:800;color:#191F28}.cs-nm small{display:block;font-size:13px;color:#6B7684}',
      '.cs-x{flex:none;width:40px;height:40px;border-radius:20px;border:0;background:#F2F4F6;font-size:17px;cursor:pointer}',
      '.cs-pills{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}',
      '.cs-pl{display:inline-flex;align-items:center;min-height:30px;padding:0 10px;border-radius:9px;font-size:13px;font-weight:800;background:#EAF1FF;color:#1A56DB}',
      '.cs-pl.g{background:#F2F4F6;color:#4E5968}.cs-pl.amt{background:#FFF8E6;color:#8A5A00}.cs-pl.miss{background:#FFF1E6;color:#C2410C}',
      '.cs-qa{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px}',
      '.cs-qa a,.cs-qa button{display:flex;align-items:center;justify-content:center;min-height:44px;padding:0 6px;border-radius:12px;border:0;background:#F2F4F6;font:inherit;font-size:14px;font-weight:700;color:#191F28;text-decoration:none;cursor:pointer;text-align:center}',
      '.cs-qa .p{background:#1A56DB;color:#fff}.cs-qa .off{opacity:.45;cursor:default}',
      '.cs-tabs{display:flex;gap:2px;overflow-x:auto}',
      '.cs-tabs button{flex:none;height:44px;padding:0 12px;border:0;background:none;font:inherit;font-size:15px;font-weight:700;color:#6B7684;border-bottom:2.5px solid transparent;cursor:pointer}',
      '.cs-tabs button.on{color:#191F28;border-color:#191F28}',
      '.modal.cs .modal-head{display:none}',
      /* 판 X734 — 폰(가운데 창)에서는 칸이 길어 「저장」 이 창 맨 아래로 밀려 내려가야 보였습니다 → 단추 줄을 창 바닥에 붙박음 */
      '.modal.cs .modal-foot{position:sticky;bottom:0;background:#fff;z-index:2}',
      /* 🙈 판 X734 — 창이 열린 동안 알림은 <b>저장 · 취소 단추에서 먼 위쪽</b>으로 비킵니다(가운데 창은 단추 줄이 화면 어디든 올 수 있어 아래는 다 위험 — 재어 보니 96px 띄워도 겹침). 누름은 원래 안 가로챕니다(db-crm .toast) */
      'body.cs-win .toast{top:16px;bottom:auto}',
      /* ✏️ 판 X734 — 홀로 창(오늘 화면 위): CRM 화면은 감추고 바탕은 비쳐 보이게 · 흐림은 한 겹만(몸에) */
      'html.cs-solo{background:transparent!important}',
      'html.cs-solo body{background:rgba(10,16,24,.38)!important}',
      'html.cs-solo .app{visibility:hidden}',
      'html.cs-solo .modal.open{background:transparent}',
      '@media(min-width:' + MIN + 'px){',
      'body.cside .main{margin-right:460px}',
      'body.cside .modal.cs{inset:0 0 0 auto;width:460px;background:transparent;padding:0;align-items:stretch;justify-content:flex-end;pointer-events:none;z-index:90}',
      'body.cside .modal.cs .modal-box{pointer-events:auto;width:460px;max-width:none;max-height:none;height:100vh;border-radius:0;box-shadow:-8px 0 30px rgba(15,23,42,.12);display:flex;flex-direction:column;overflow:hidden}',
      'body.cside .modal.cs .modal-body{flex:1;overflow:auto}',
      /* 판 X734 — 옆창(460px)은 두 줄 칸이라 「동네·상세위치」 가 「📍 주소로 찾기」 에 밀려 손가락 하나 폭으로 찌그러졌습니다 → 그 칸만 한 줄을 통째로 */
      'body.cside .modal.cs .field:has(#dbAddr){grid-column:1/-1}',
      /* 옆창이 서 있으면 알림은 옆창을 덮지 않고 명단 쪽(옆창 왼쪽)에 뜹니다 */
      'body.cside.cs-win .toast{right:484px;top:auto;bottom:24px}',
      'body.cside #dbBody td[data-th="배정일"],body.cside #dbBody td[data-th="담당자"],body.cside #dbBody td[data-th="종류"],body.cside #dbBody td[data-th="지역"],' +
        'body.cside #dbBody td[data-th="결과"],body.cside #dbBody td[data-th="접촉"],body.cside #dbBody td[data-th="녹음"],body.cside #dbBody td[data-th="단톡 문구"],body.cside th.cs-hide{display:none}',
      'body.cside #dbBody tr.cs-on td{background:#F5F8FF}body.cside #dbBody tr.cs-on td.name{box-shadow:inset 3px 0 0 #1A56DB}',
      '}'
    ].join('\n');
    D.head.appendChild(s);
  }
  function tagTh() {
    var b = el('dbBody'), t = b && b.closest ? b.closest('table') : null; if (!t || t.__cs) return;
    var HIDE = ['배정일', '담당자', '종류', '지역', '결과', '접촉', '녹음', '단톡 문구'];
    [].forEach.call(t.querySelectorAll('thead th'), function (th) { if (HIDE.indexOf((th.textContent || '').trim()) >= 0) th.classList.add('cs-hide'); });
    t.__cs = 1;
  }
  function mark() {
    var b = el('dbBody'); if (!b) return;
    [].forEach.call(b.querySelectorAll('tr.cs-on'), function (tr) { tr.classList.remove('cs-on'); });
    if (!SIDE.on || !SIDE.id) return;
    var btn = b.querySelector('.cus-open[onclick*="\'' + SIDE.id.replace(/["\\]/g, '') + '\'"]');
    var tr = btn && btn.closest ? btn.closest('tr') : null; if (tr) tr.classList.add('cs-on');
  }
  function off() {
    SIDE.on = false; SIDE.id = ''; SIDE.tab = '';
    D.body.classList.remove('cside');
    IDS.forEach(function (k) { var m = el(k); if (!m) return; m.classList.remove('cs'); var h = m.querySelector('.cs-head'); if (h) h.parentNode.removeChild(h); });
    mark();
  }
  function won(v) { var n = Math.round((+v || 0) / 10000); return n > 0 ? n + '만원' : ''; }
  function head(m, id, tab) {
    var d = find(id), box = m.querySelector('.modal-box'); if (!d || !box) return;
    var old = box.querySelector('.cs-head'); if (old) old.parentNode.removeChild(old);
    var st = T(function () { return W.stageOf(d); }, d.stage || '미접촉') || '미접촉';
    var ap = T(function () { return W.nextAppt(d); }, '') || '';
    var apT = ap ? T(function () { return W.fmt(ap, true); }, ap) : '';
    var amt = won(d.expect_premium), ed = can(d);
    var tel = String(d.phone || '').replace(/[^0-9+]/g, '');
    var nx = ed ? T(function () { return W.sgNextOf(d); }, '') : '';
    var nCall = T(function () { return W.getCalls(id).length; }, 0) || 0;
    var linked = !!(d.client_id && W.parent && W.parent !== W && T(function () { return typeof W.parent.cusGo === 'function'; }, false));
    var nm = String(d.customer_name || '이름 없음');
    var sub = [tel ? '…' + tel.slice(-4) : '', d.region || '', T(function () { return W.srcOf(d); }, '')].filter(Boolean).join(' · ');
    var tb = function (k, lab) { return '<button type="button" class="' + (k === tab ? 'on' : '') + '" onclick="apexCsTab(\'' + k + '\')">' + lab + '</button>'; };
    var h = '<div class="cs-head"><div class="cs-h1"><span class="cs-av">' + E(nm.charAt(0)) + '</span><div class="cs-nm"><b>' + E(nm) + '님</b>' + (sub ? '<small>' + E(sub) + '</small>' : '') + '</div>' +
      '<button type="button" class="cs-x" onclick="apexCsClose()" aria-label="닫기">✕</button></div>' +
      '<div class="cs-pills"><span class="cs-pl">' + E(st) + '</span>' + (apT && apT !== '-' ? '<span class="cs-pl g">🤝 ' + E(apT) + '</span>' : '') +
      '<span class="cs-pl ' + (amt ? 'amt' : 'miss') + '">💰 목표 계약금액 ' + (amt || '?') + '</span></div>' +
      '<div class="cs-qa">' + (tel ? '<a class="p" href="tel:' + E(tel) + '">📞 전화</a>' : '<button type="button" class="off" disabled>📞 번호 없음</button>') +
      '<button type="button" onclick="apexCsCopy()">📋 단톡 문구</button>' +
      (nx ? '<button type="button" onclick="apexCsNext()">➡️ ' + E(nx) + '로</button>' : '<button type="button" onclick="apexCsTab(\'call\')">✍️ 통화 남기기</button>') + '</div>' +
      '<div class="cs-tabs">' + (ed ? tb('edit', '✏️ 고치기') : '') + tb('call', '📞 통화 ' + nCall) + tb('card', linked ? '📇 고객 365일 ↗' : '📇 고객 한 장') + '</div></div>';
    box.insertAdjacentHTML('afterbegin', h);
  }
  /* 칸 하나 열기 — 다른 두 창은 자리만 비우고(닫기 함수 안 부름) 그 창은 있던 함수로 엶 */
  function run(tab, fn, args) {
    var id = args && args[0];
    if (!id) { off(); return fn.apply(W, args); }
    css(); tagTh();
    IDS.forEach(function (k) { if (k !== MD[tab]) { var m = el(k); if (m) { m.classList.remove('open', 'cs'); var h = m.querySelector('.cs-head'); if (h) h.parentNode.removeChild(h); } } });
    var r = fn.apply(W, args), m = el(MD[tab]);
    if (m && m.classList.contains('open')) {
      SIDE.on = true; SIDE.id = id; SIDE.tab = tab;
      D.body.classList.add('cside'); m.classList.add('cs'); head(m, id, tab); mark();
    } else if (!anyOpen()) off();
    return r;
  }
  W.openDb = function (id) { return run('edit', O.openDb, [].slice.call(arguments)); };
  W.openCall = function (id) { return run('call', O.openCall, [].slice.call(arguments)); };
  W.cusOpen = function (id) { return run('card', O.cusOpen, [].slice.call(arguments)); };
  W.closeModal = function (id) {
    var r = O.closeModal.apply(this, arguments);
    if (IDS.indexOf(id) >= 0) { var m = el(id); if (m) { m.classList.remove('cs'); var h = m.querySelector('.cs-head'); if (h) h.parentNode.removeChild(h); } if (!anyOpen()) off(); }
    return r;
  };
  if (typeof O.renderDb === 'function') W.renderDb = function () { var r = O.renderDb.apply(this, arguments); try { tagTh(); mark(); } catch (e) {} return r; };

  /* 명단의 이름 단추를 <b>손으로</b> 누를 때만 — 내 고객이면 ✏️ 고치기로(아니면 예전처럼 고객 한 장) */
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('#dbBody .cus-open') : null; if (!b) return;
    var mm = /cusOpen\('([^']+)'\)/.exec(b.getAttribute('onclick') || ''); if (!mm) return;
    /* ✏️ 판 X734 — 사장님 말씀 「홈에서 고객 제대로 안될거면 DB통합CRM에서 수정하고」: <b>내 고객이면 앱 안에서도</b>
       이 CRM 의 ✏️ 고치기 옆창으로 엽니다(예전 판 X609 는 앱 안이면 부모 빠른 창으로 보냈는데, 거기서는 단계밖에 못 고쳤습니다).
       이어진 분의 고객 365일은 옆창 위 「📇 고객 365일 ↗」 칸 그대로입니다.
       👥 판 X609 — <b>내 고객이 아니면</b>(고칠 수 없으면) 앱 안에서는 예전처럼 앱의 고객 창(부모 cshOpen). */
    var d = find(mm[1]);
    if (!can(d)) {
      var P = app(mm[1]);
      /* 🪪 판 X743 — 앱의 <b>고객 창 하나</b>(cusGo · db). 없는 판이면 예전 빠른 창 */
      if (P) { ev.preventDefault(); ev.stopPropagation(); if (ev.stopImmediatePropagation) ev.stopImmediatePropagation(); try { if (typeof P.cusGo === 'function') P.cusGo({ db: mm[1] }); else P.cshOpen('', mm[1]); } catch (e0) {} }
      return;
    }
    ev.preventDefault(); ev.stopPropagation(); if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
    W.openDb(mm[1]);
  }, true);
  function app(id) {
    return T(function () { var P = W.parent; return (P && P !== W && typeof P.cshOpen === 'function' && typeof P.hdbRow === 'function' && P.hdbRow(id)) ? P : null; }, null);
  }

  /* 🚪 판 X610 — 고객 한 경로 ④: 앱 안이면 위 단추 줄 맨 앞에 「👥 고객」(앱 고객 화면으로). 이 화면은 팀 · DB 관리판 */
  function door() {
    var P = T(function () { return W.parent && W.parent !== W && typeof W.parent.go === 'function' ? W.parent : null; }, null);
    var bar = D.querySelector('.top-actions'); if (!P || !bar || D.getElementById('csCust')) return;
    var b = D.createElement('button'); b.className = 'btn btn-light'; b.id = 'csCust'; b.type = 'button'; b.textContent = '👥 고객';
    b.title = '고객 한 분은 앱의 「고객」 화면에서 — 이 화면은 팀 · DB 관리';
    b.onclick = function () { try { P.go('clients'); } catch (e) {} };
    bar.insertBefore(b, bar.firstChild);
  }
  try { door(); } catch (eD) {}
  /* 🙈 판 X734 — <b>앱의 떠 있는 단추가 저장 단추를 덮지 않게</b>
     사장님 말씀 (2026-12-04) 「접촉 작성란 오른쪽에서 수정하는걸루 바꼈던데 통화저장하는 버튼이
       ? 이버튼때문에 안눌려요 … 고객 저장도 그렇고」
     ⚠ 재어 보니 옆창(460px · 화면 높이 그대로)의 맨 아래 「통화 저장」 · 「저장」 자리에
       앱(부모)의 「?」(오른쪽 18px · 아래 18px · 46px)가 그대로 앉아 있었습니다. 🎙 · 아래 단추 띠 ·
       자비스 띠도 같은 바닥에 뜹니다 — 앱은 틀 안의 창이 열렸는지 모릅니다.
     ★ 그래서 <b>창(.modal.open · 지역 동선 #rtWrap.on)이 열려 있는 동안</b> 부모 몸에 표 하나(crm-win)를 붙이고,
       부모 CSS(app/index.html 한 줄)가 그 표가 있을 때만 떠 있는 것들을 감춥니다. 창을 닫으면 그대로 돌아옵니다.
     ★ 저장 · 서버는 안 건드립니다 — 자리만. 부모가 없거나(단독 CRM) 못 닿으면 그냥 지나갑니다. */
  function winOpen() { return !!D.querySelector('.modal.open, #rtWrap.on'); }
  function winTell(on) {
    D.body.classList.toggle('cs-win', !!on); css();   /* 이 틀 안의 표 — 알림 자리만 바꿉니다 */
    T(function () { var P = W.parent; if (P && P !== W && P.document && P.document.body) P.document.body.classList.toggle('crm-win', !!on); });
  }
  /* ✏️ 판 X734 — <b>오늘에서 바로 고치기</b> (홀로 창 · cs-solo)
     사장님 말씀 (2026-11-27) 「고객 이름 … 클릭하면 고객 메뉴로 들어가지는거 같은데, 이분 CRM으로 들어가서 수정할수 있도록」
       → (2026-12-04) 「홈에서 고객 제대로 안될거면 DB통합CRM에서 수정하고, 오늘에서 바로 변경 가능하도록」
     ⚠ 재어 보니 오늘 화면 이름 → 빠른 창(단계만 · 통화 결과 다섯)이라 연락처 · 지역 · 비고 · 목표 계약금액 · 더한 칸은
       오늘에서 못 고쳤습니다.
     ★ 그래서 앱(부모)이 이 틀을 <b>오늘 화면 위에 투명하게</b> 띄우고 apexCrmSolo(id) 를 부르면, CRM 화면(명단 · 메뉴)은
       감추고 <b>그분 창 하나만</b> 섭니다 — 위의 옆창 그대로(✏️ 고치기 · 📞 통화 · 📇 고객 한 장). 저장은 있던 saveDb · saveCall.
     ★ 창이 다 닫히면(저장 · ✕ · 바깥 누름 · Esc) 홀로 창을 끝내고 부모에게 apexCrmSoloDone 으로 알립니다 —
       부모는 덮개를 걷고 오늘 숫자를 다시 읽습니다. 화면을 옮기지 않습니다. */
  var SOLO = false;
  function soloEnd() {
    if (!SOLO) return; SOLO = false;
    D.documentElement.classList.remove('cs-solo');
    T(function () { var P = W.parent; if (P && P !== W && typeof P.crmSoloDone === 'function') P.crmSoloDone(); });
  }
  W.apexCrmSolo = function (id, tab) {
    var d = find(id); if (!d) return false;
    css(); SOLO = true; D.documentElement.classList.add('cs-solo');
    tab = MD[tab] ? tab : (can(d) ? 'edit' : 'call');
    W[{ edit: 'openDb', call: 'openCall', card: 'cusOpen' }[tab]](id);
    if (!winOpen()) { SOLO = false; D.documentElement.classList.remove('cs-solo'); return false; }
    return true;
  };
  /* 오늘 위 창에서 통화를 저장하면 「다음 한 분」(nxShow · CRM 명단에서 이어 거는 흐름)은 <b>안 띄웁니다</b> —
     저장하면 창이 닫히고(오늘로 돌아감) 서버를 다시 읽은 <b>뒤에</b> 그 창이 떠서, 감춰진 틀 안에 남아 있었습니다
     (점검 [8] 이 잡음). 오늘에는 오늘의 다음 분이 있습니다. CRM 화면에서 저장할 때는 예전 그대로 뜹니다. */
  var NX_SKIP = false;
  if (typeof W.saveCall === 'function') { var oSC = W.saveCall; W.saveCall = function () { NX_SKIP = SOLO; return oSC.apply(this, arguments); }; }
  if (typeof W.nxShow === 'function') { var oNx = W.nxShow; W.nxShow = function () { if (NX_SKIP) { NX_SKIP = false; return; } return oNx.apply(this, arguments); }; }
  /* 부모가 다른 화면으로 가면(go) 열린 창을 닫습니다 — 덮개만 걷히고 창이 남으면 다음에 CRM 을 열 때 엉뚱한 창이 섭니다 */
  W.apexCrmSoloEnd = function () {
    if (!SOLO) return;
    [].forEach.call(D.querySelectorAll('.modal.open'), function (m) { T(function () { W.closeModal(m.id); }); m.classList.remove('open'); });
    soloEnd();
  };
  /* 홀로 창에서는 바깥(흐린 자리)을 누르면 닫습니다 — 시트와 같은 손버릇 */
  D.addEventListener('click', function (ev) {
    if (!SOLO) return; var t = ev.target;
    if (t === D.body || t === D.documentElement || (t && t.classList && t.classList.contains('modal') && t.classList.contains('open'))) {
      [].forEach.call(D.querySelectorAll('.modal.open'), function (m) { T(function () { W.closeModal(m.id); }); });
    }
  });
  T(function () {
    var last = null, tick = function () { var on = winOpen(); if (on !== last) { last = on; winTell(on); } if (!on && SOLO) soloEnd(); };
    new W.MutationObserver(tick).observe(D.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
    tick();
    /* 틀을 새로 읽거나 닫을 때 표가 남지 않게 — 남으면 「?」 가 CRM 에서 영영 안 보입니다 */
    W.addEventListener('pagehide', function () { winTell(false); });
  });
  W.apexCsTab = function (tab) { var id = SIDE.id; if (!id || !MD[tab]) return; W[{ edit: 'openDb', call: 'openCall', card: 'cusOpen' }[tab]](id); };
  W.apexCsClose = function () { var t = SIDE.tab; if (t) W.closeModal(MD[t]); else off(); };
  W.apexCsCopy = function () { var d = find(SIDE.id); if (!d) return; try { W.copyText(W.report(d)); } catch (e) {} };
  W.apexCsNext = function () { var id = SIDE.id; if (!id) return; W.closeModal(MD[SIDE.tab] || 'dbModal'); try { W.sgUp(id); } catch (e) {} };
  /* 홈(오늘 화면) · 주소 ?open= 에서 — 그분 옆창을 바로 */
  W.apexCrmSide = function (id, tab) {
    var d = find(id); if (!d) return false;
    try { W.goPage('db'); } catch (e) {}
    tab = MD[tab] ? tab : (can(d) ? 'edit' : 'call');
    W[{ edit: 'openDb', call: 'openCall', card: 'cusOpen' }[tab]](id);
    try { var b = el('dbBody'), btn = b && b.querySelector('.cus-open[onclick*="\'' + String(id).replace(/["\\]/g, '') + '\'"]'); if (btn) btn.scrollIntoView({ block: 'center' }); } catch (e2) {}
    return anyOpen();
  };
  try {
    var want = new W.URLSearchParams(W.location.search).get('open');
    if (want) {
      var n = 0, tick = function () {
        var ok = T(function () { return typeof W.apexCrmReady !== 'function' || W.apexCrmReady(); }, false);
        if (ok && find(want)) { W.apexCrmSide(want); return; }
        if (++n < 60) W.setTimeout(tick, 250);
      };
      W.setTimeout(tick, 200);
    }
  } catch (e) {}
  W.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && SIDE.on) W.apexCsClose(); });
})(window);
