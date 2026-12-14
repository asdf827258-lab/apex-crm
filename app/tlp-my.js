/* tlp-my.js — 🧰 도구 메뉴를 <b>내 마음대로</b> — 묶음 옮기기 · 내 묶음 만들기 · 🙈 빼기 (판 X625)

   사장님 말씀 (2026-11-29) 「머지하고, 내가 분류 또는 삭제 / 안보이게 할수 있도록 만들어」
   (바로 앞 판 X623 — 왼쪽 메뉴 목록을 거두고 메뉴는 🧰 도구 한 곳에서).

   ★ <b>내 것만</b> 바뀝니다 — 남의 도구 화면은 그대로. 이 기기(apex_tlp_my_<나>) + 내 계정 한 줄(user_prefs 의 tlp_my ·
     HOME_V2.prefPut)에 같이 담아 폰 · PC 가 같은 메뉴를 봅니다. 서버 표 · 규칙은 안 바뀝니다(이미 있는 내 설정 한 줄).
   ★ 「빼기」 는 <b>도구 목록에서만</b> 뺍니다 — 화면 자체는 안 지워집니다(지우면 고객 카드 · 자비스 · 다른 화면의 길이 끊깁니다).
     뺀 메뉴는 맨 아래 「🙈 뺀 메뉴」 에서 다시 꺼내고, 도구 찾기 칸으로 찾으면 그대로 섭니다(찾기는 언제나 전부).
   ★ 묶음 표(NAV_WHEN_G · NAV_WHEN)는 손대지 않습니다 — 아래 탭 불 · 예전 서랍이 그 표를 씁니다. 여기서는 <b>도구 화면에
     세울 때만</b> 내 것을 얹습니다(tlpGroupsBy 를 감쌈). 줄 그리기(☆ · 열기)는 원래 tlpBodyHtml 그대로.
   ★ 아무것도 안 고친 사람(자동 점검 브라우저 포함)은 예전과 한 글자도 다르지 않습니다 — 위 「✏️ 메뉴 정리」 단추 한 줄만 더해짐.
   재는 자: scripts/check-tlpmy.js                                                                           */
(function (g) {
  'use strict';
  if (!g || typeof g.tlpGroupsBy !== 'function' || typeof g.tlpBodyHtml !== 'function') return;   /* 도구 화면이 없는 판 — 아무것도 안 함 */
  var O = { by: g.tlpGroupsBy, body: g.tlpBodyHtml };
  var ED = { on: false, reset: false };
  function T(f, d) { try { return f(); } catch (e) { return d; } }
  function esc(s) { return T(function () { return g.osEsc(s); }, String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; })); }

  /* ── 담는 곳: 이 기기 + 내 계정 한 줄 ─────────────────────────── */
  function key() { return 'apex_tlp_my_' + T(function () { return g.navWho(); }, 'local'); }
  function blank() { return { mv: {}, hide: [], grp: [], at: 0 }; }
  function clean(o) {
    var b = blank();
    if (!o || typeof o !== 'object') return b;
    if (o.mv && typeof o.mv === 'object') Object.keys(o.mv).forEach(function (k) { if (typeof o.mv[k] === 'string') b.mv[k] = o.mv[k]; });
    if (o.hide && o.hide.push) b.hide = o.hide.filter(function (x) { return typeof x === 'string'; }).slice(0, 300);
    if (o.grp && o.grp.push) b.grp = o.grp.filter(function (x) { return x && typeof x.k === 'string' && typeof x.t === 'string'; })
      .slice(0, 20).map(function (x) { return { k: x.k, t: x.t.slice(0, 20) }; });
    b.at = +o.at || 0;
    return b;
  }
  function my() {
    var loc = clean(T(function () { return JSON.parse(g.localStorage.getItem(key()) || 'null'); }, null));
    /* 다른 기기에서 고친 것이 계정에 더 새로 있으면 그것으로(받은 뒤 이 기기에도 둠) */
    var acc = clean(T(function () { return g.HOME_V2 && g.HOME_V2.prefGet('tlp_my'); }, null));
    if (acc.at > loc.at) { T(function () { g.localStorage.setItem(key(), JSON.stringify(acc)); }); return acc; }
    return loc;
  }
  function save(o) {
    o.at = Date.now();
    T(function () { g.localStorage.setItem(key(), JSON.stringify(o)); });
    T(function () { if (g.HOME_V2 && typeof g.HOME_V2.prefPut === 'function') g.HOME_V2.prefPut('tlp_my', o); });
    T(function () { g.tlpPaint(); });
  }
  function base() { return T(function () { return g.NAV_WHEN_G; }, []) || []; }
  /* 내 묶음(앞) + 원래 여섯(뒤). 내 묶음 꼴은 원래와 같은 {k,e,t,s} */
  function groups(M) {
    var L = [];
    M.grp.forEach(function (x) { L.push({ k: x.k, e: '📁', t: x.t, s: '내 묶음', mine: true }); });
    base().forEach(function (x) { L.push(x); });
    return L;
  }
  function has(L, k) { for (var i = 0; i < L.length; i++) if (L[i].k === k) return true; return false; }

  /* ── 도구 화면에 세울 때만 내 것을 얹음 ─────────────────────────── */
  g.tlpGroupsBy = function (q, loose) {
    var out = O.by.apply(this, arguments), M = my();
    if (!M.grp.length && !M.hide.length && !Object.keys(M.mv).length) return out;    /* 안 고친 사람 — 예전 그대로 */
    var L = groups(M), rows = {}, hid = [];
    L.forEach(function (x) { rows[x.k] = []; });
    out.forEach(function (o) {
      o.rows.forEach(function (it) {
        if (M.hide.indexOf(it.id) >= 0) { hid.push(it); return; }
        var k = M.mv[it.id]; if (!k || !has(L, k)) k = o.g.k;
        (rows[k] || (rows[k] = [])).push(it);
      });
    });
    var res = [];
    L.forEach(function (x) { if (rows[x.k] && rows[x.k].length) res.push({ g: x, rows: rows[x.k] }); });
    /* 뺀 메뉴도 <b>찾을 때는</b> 섭니다 — 찾기는 언제나 전부 */
    if (q && hid.length) res.push({ g: { k: '_hid', e: '🙈', t: '뺀 메뉴', s: '찾을 때만 섭니다' }, rows: hid });
    return res;
  };

  /* ── 「✏️ 메뉴 정리」 — 위 한 줄 · 고치는 화면 ─────────────────────── */
  function css() {
    var d = g.document; if (d.getElementById('tlpMyCss')) return;
    var st = d.createElement('style'); st.id = 'tlpMyCss';
    st.textContent =
      '.tm-bar{display:flex;justify-content:flex-end;margin:0 0 10px}' +
      '.tm-btn{min-height:44px;padding:0 16px;border:1px solid var(--t-line);border-radius:var(--t-r-btn,12px);background:var(--t-card);' +
        'font-family:inherit;font-size:14px;font-weight:700;color:var(--t-ink);cursor:pointer}' +
      '.tm-btn.pri{background:var(--t-point,#3182F6);border-color:transparent;color:#fff}' +
      '.tm-btn.warn{color:#D64545}' +
      '.tm-ed{display:flex;flex-direction:column;gap:12px}' +
      '.tm-hd{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:14px 16px;border-radius:var(--t-r,16px);background:var(--t-point-l,#EAF2FE)}' +
      '.tm-hd b{font-size:16px;color:var(--t-ink)}.tm-hd span{flex:1;min-width:200px;font-size:13px;line-height:1.6;color:var(--t-sub)}' +
      '.tm-new{display:flex;gap:8px}.tm-new input{flex:1;min-width:0;min-height:44px;padding:0 12px;border:1px solid var(--t-line);' +
        'border-radius:12px;font-family:inherit;font-size:14px;background:var(--t-card);color:var(--t-ink)}' +
      '.tm-g{border:1px solid var(--t-line);border-radius:var(--t-r,16px);background:var(--t-card);overflow:hidden}' +
      '.tm-gh{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:12px 14px;background:var(--t-bg-3);font-size:15px;font-weight:800;color:var(--t-ink)}' +
      '.tm-gh i{font-style:normal;font-size:13px;font-weight:600;color:var(--t-sub)}' +
      '.tm-gh input{flex:1;min-width:120px;min-height:44px;padding:0 10px;border:1px solid var(--t-line);border-radius:10px;font-family:inherit;font-size:14px;font-weight:700;background:var(--t-card);color:var(--t-ink)}' +
      '.tm-r{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 14px;border-top:1px solid var(--t-line)}' +
      '.tm-r .e{flex:none;width:28px;text-align:center;font-size:18px}.tm-r .n{flex:1;min-width:120px;font-size:14px;font-weight:700;color:var(--t-ink)}' +
      '.tm-r select{min-height:44px;max-width:180px;padding:0 8px;border:1px solid var(--t-line);border-radius:10px;font-family:inherit;font-size:13px;background:var(--t-card);color:var(--t-ink)}' +
      '.tm-r .tm-btn{min-height:44px;padding:0 12px;font-size:13px}' +
      '.tm-g.hid{border-style:dashed}.tm-empty{padding:12px 14px;font-size:13px;color:var(--t-sub)}' +
      '.tm-foot{display:flex;gap:8px;justify-content:space-between;flex-wrap:wrap}';
    d.head.appendChild(st);
  }
  function opts(L, cur) {
    return L.map(function (x) { return '<option value="' + esc(x.k) + '"' + (x.k === cur ? ' selected' : '') + '>' + (x.e || '') + ' ' + esc(x.t) + '</option>'; }).join('');
  }
  function editHtml() {
    var M = my(), L = groups(M), all = O.by.call(g, '', false), where = {}, items = {}, i;
    /* 원래 자리 → 내 자리 */
    all.forEach(function (o) { o.rows.forEach(function (it) { items[it.id] = it; var k = M.mv[it.id]; where[it.id] = (k && has(L, k)) ? k : o.g.k; }); });
    var h = '<div class="tm-ed">' +
      '<div class="tm-hd"><b>✏️ 메뉴 정리</b><span>줄마다 <b>묶음</b>을 바꾸거나 <b>🙈 빼기</b>를 누르세요. 내 화면에만 바뀌고, ' +
        '빼도 화면은 안 지워집니다(맨 아래에서 다시 꺼내기 · 찾기 칸으로는 그대로 찾힘).</span>' +
        '<button type="button" class="tm-btn pri" onclick="tlpMyDone()">✓ 다 했어요</button></div>' +
      '<div class="tm-new"><input id="tmNew" maxlength="20" placeholder="새 묶음 이름 — 예) 매일 쓰는 것" ' +
        'onkeydown="if(event.key===\'Enter\')tlpMyNew()"><button type="button" class="tm-btn" onclick="tlpMyNew()">＋ 묶음 만들기</button></div>';
    L.forEach(function (x) {
      var ids = Object.keys(items).filter(function (id) { return where[id] === x.k && M.hide.indexOf(id) < 0; });
      h += '<div class="tm-g"><div class="tm-gh">' + (x.mine
          ? '📁 <input value="' + esc(x.t) + '" maxlength="20" aria-label="묶음 이름" onchange="tlpMyRen(\'' + esc(x.k) + '\',this.value)">' +
            '<i>' + ids.length + '개</i><button type="button" class="tm-btn warn" onclick="tlpMyDel(\'' + esc(x.k) + '\')">묶음 지우기</button>'
          : (x.e || '') + ' ' + esc(x.t) + ' <i>· ' + ids.length + '개</i>') + '</div>';
      if (!ids.length) h += '<div class="tm-empty">' + (x.mine ? '아래 줄에서 묶음을 「' + esc(x.t) + '」 로 바꾸면 여기로 옵니다.' : '비어 있습니다 — 도구 화면에는 안 섭니다.') + '</div>';
      ids.forEach(function (id) {
        var it = items[id];
        h += '<div class="tm-r"><span class="e">' + (it.icon || '🧰') + '</span><span class="n">' + esc(it.title || id) + '</span>' +
          '<select aria-label="묶음" onchange="tlpMyMove(\'' + esc(id) + '\',this.value)">' + opts(L, x.k) + '</select>' +
          '<button type="button" class="tm-btn" onclick="tlpMyHide(\'' + esc(id) + '\')">🙈 빼기</button></div>';
      });
      h += '</div>';
    });
    var hid = M.hide.filter(function (id) { return items[id]; });
    h += '<div class="tm-g hid"><div class="tm-gh">🙈 뺀 메뉴 <i>· ' + hid.length + '개</i></div>';
    if (!hid.length) h += '<div class="tm-empty">뺀 메뉴가 없습니다.</div>';
    for (i = 0; i < hid.length; i++) {
      var it2 = items[hid[i]];
      h += '<div class="tm-r"><span class="e">' + (it2.icon || '🧰') + '</span><span class="n">' + esc(it2.title || hid[i]) + '</span>' +
        '<button type="button" class="tm-btn" onclick="tlpMyShow(\'' + esc(hid[i]) + '\')">다시 보이기</button></div>';
    }
    h += '</div><div class="tm-foot">' +
      '<button type="button" class="tm-btn warn" onclick="tlpMyReset()">' + (ED.reset ? '한 번 더 누르면 처음대로' : '↺ 처음대로') + '</button>' +
      '<button type="button" class="tm-btn pri" onclick="tlpMyDone()">✓ 다 했어요</button></div></div>';
    return h;
  }
  g.tlpBodyHtml = function () {
    css();
    if (ED.on) return editHtml();
    var q = T(function () { return String(g.TLP_Q || '').replace(/^\s+|\s+$/g, ''); }, '');
    var bar = q ? '' : '<div class="tm-bar"><button type="button" class="tm-btn" onclick="tlpMyEdit()">✏️ 메뉴 정리 — 묶음 · 빼기</button></div>';
    return bar + O.body.apply(this, arguments);
  };

  /* ── 누르는 것들 (모두 my() → 고침 → save 한 길) ──────────────────── */
  g.tlpMyEdit = function () { ED.on = true; ED.reset = false; T(function () { g.tlpPaint(); }); };
  g.tlpMyDone = function () { ED.on = false; ED.reset = false; T(function () { g.tlpPaint(); }); };
  g.tlpMyMove = function (id, k) { var M = my(); M.mv[id] = k; save(M); };
  g.tlpMyHide = function (id) { var M = my(); if (M.hide.indexOf(id) < 0) M.hide.push(id); save(M); T(function () { g.toast('🙈 도구에서 뺐습니다 — 맨 아래 「뺀 메뉴」 에서 다시 꺼낼 수 있어요'); }); };
  g.tlpMyShow = function (id) { var M = my(); M.hide = M.hide.filter(function (x) { return x !== id; }); save(M); };
  g.tlpMyNew = function () {
    var el = g.document.getElementById('tmNew'), t = String((el && el.value) || '').replace(/^\s+|\s+$/g, '').slice(0, 20);
    if (!t) { T(function () { g.toast('묶음 이름을 적어 주세요'); }); return; }
    var M = my(); M.grp.push({ k: 'my' + Date.now().toString(36), t: t }); save(M);
  };
  g.tlpMyRen = function (k, t) {
    t = String(t || '').replace(/^\s+|\s+$/g, '').slice(0, 20); if (!t) return;
    var M = my(); M.grp.forEach(function (x) { if (x.k === k) x.t = t; }); save(M);
  };
  /* 내 묶음을 지우면 그 안 메뉴는 <b>원래 묶음</b>으로 돌아갑니다(안 사라짐) */
  g.tlpMyDel = function (k) {
    var M = my(); M.grp = M.grp.filter(function (x) { return x.k !== k; });
    Object.keys(M.mv).forEach(function (id) { if (M.mv[id] === k) delete M.mv[id]; });
    save(M);
  };
  g.tlpMyReset = function () {
    if (!ED.reset) { ED.reset = true; T(function () { g.tlpPaint(); }); return; }
    ED.reset = false; save(blank());
  };
  g.TLP_MY = { my: my, groups: groups, ed: ED };
})(typeof window !== 'undefined' ? window : this);
