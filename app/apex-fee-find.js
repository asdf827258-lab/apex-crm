/*
 * APEX — 💰 수수료·시책 찾기 (판 X1051)
 * ════════════════════════════════════════════════════════════════════════
 * 사장님 말씀(2026-12-18) 「em센터의 수수료와 시책도 물어보면 찾을 수 있도록 따로 메뉴에 구성해줘」
 *   + 열람 범위 = 「CRM 로그인한 팀원 모두」(읽기만 · 고치는 것은 EM센터에서 EM 이상 그대로).
 *
 * 자료는 EM센터(apex-hb-em)의 수수료표(em_commission) · 시책(em_promotions + em_shared 'promo' 고침·지움) 그대로.
 * 원본 표의 규칙은 건드리지 않고, Supabase 함수 fee_lookup() 하나가 승인·활성 CRM 계정에게만 읽기 묶음을 돌려준다.
 * 화면을 여는 것만으로는 부르지 않는다 — 「찾기」 를 누르거나 자비스가 물을 때 처음 한 번(같은 창에선 다시 안 부름).
 *
 * 🤖 자비스(app/apex-map.html)는 window.feeLoad · feeSearch · feeLines 와 askSnapLoad · askSnapFind · askOpen 을 부른다.
 *   애스크나우 받아 둔 답 = 고지체크 상품찾아줌이 남긴 goji_ask_snap(팀 공용) — 새로 묻는 것은 🔎 상품찾아줌 창에서.
 * 점검 : scripts/check-feefind.js
 */
(function () {
  'use strict';

  var F = window.FEE = window.FEE || { st: 'idle', comm: [], promos: [], at: {} };
  var A = window.ASKSNAP = window.ASKSNAP || { st: 'idle', list: [] };

  function sb() { return typeof osClient === 'function' ? osClient() : null; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function nrm(s) { return String(s || '').toLowerCase().replace(/\s+/g, ''); }
  function kstYm() { var d = new Date(Date.now() + 9 * 3600e3); return d.toISOString().slice(0, 7); }
  function md(t) { if (!t) return ''; var d = new Date(new Date(t).getTime() + 9 * 3600e3); return (d.getUTCMonth() + 1) + '월 ' + d.getUTCDate() + '일'; }

  /* ── 불러오기 (한 창에 한 번) ── */
  var feeP = null;
  window.feeLoad = function () {
    if (F.st === 'ok') return Promise.resolve(F);
    if (feeP) return feeP;
    var c = sb(); if (!c) { F.st = 'err'; return Promise.resolve(F); }
    F.st = 'loading';
    feeP = c.rpc('fee_lookup').then(function (r) {
      var d = r && r.data;
      if (r.error || !d) { F.st = 'err'; feeP = null; return F; }
      if (d.error) { F.st = 'deny'; feeP = null; return F; }
      var sh = d.shared || {}, del = {}, ed = sh.promoEdit || {};
      (sh.promoDel || []).forEach(function (id) { del[id] = 1; });
      F.comm = (d.comm || []).filter(function (x) { return x && x.co; });
      F.promos = (d.promos || []).map(function (p) { var x = p.d || {}; return ed[x.id] ? ed[x.id] : x; })
        .filter(function (x) { return x && x.co && !del[x.id]; });
      F.at = { comm: d.comm_at, promo: d.promo_at };
      F.st = 'ok'; return F;
    }, function () { F.st = 'err'; feeP = null; return F; });
    return feeP;
  };

  /* ── 찾기 ── */
  var STOP = /수수료율?|시책|시상금?|프로모션|얼마(?:야|예요|에요|인가요)?|알려\s*(?:줘|주세요|주실래요)?|이번\s*달|이달|뭐야|뭐예요|몇\s*(?:퍼센트|%)|퍼센트|궁금해|찾아\s*(?:줘|주세요)?|보여\s*(?:줘|주세요)?|[?？!.,%]/g;
  function coShort(co) { return co.replace(/\(주\)|주식회사/g, '').replace(/(손해보험|화재해상보험|화재|해상|생명보험|생명|손보)$/, ''); }
  function promoMonth(p) { var ps = p.periods || []; return ps.length && ps[ps.length - 1].to ? String(ps[ps.length - 1].to).slice(0, 7) : ''; }
  function curPromos() {
    var ym = kstYm(), L = F.promos.filter(function (p) { return promoMonth(p) === ym; });
    if (!L.length) { var ms = F.promos.map(promoMonth).filter(Boolean).sort(); var last = ms[ms.length - 1]; L = F.promos.filter(function (p) { return promoMonth(p) === last; }); }
    return L;
  }
  window.feeSearch = function (q) {
    var raw = String(q || ''), n = nrm(raw);
    var wantFee = /수수료|수당|익월|퍼센트|%/.test(raw), wantPro = /시책|시상|프로모션|구간/.test(raw);
    if (!wantFee && !wantPro) { wantFee = wantPro = true; }
    var cos = {}; F.comm.concat(F.promos).forEach(function (x) { cos[x.co] = 1; });
    var hitCo = Object.keys(cos).filter(function (co) { var s = nrm(coShort(co)); return n.indexOf(nrm(co)) >= 0 || (s.length >= 2 && n.indexOf(s) >= 0); });
    /* 「DB · 한화 · 삼성 · 하나 · 흥국 · 라이나」 는 손보·생명이 같이 걸린다 — 「손보 · 화재 · 해상」 / 「생명 · 라이프」 라고 말하면 그쪽만 */
    var nonLife = /손보|손해|화재|해상/.test(raw), life = /생명|라이프/.test(raw);
    if (hitCo.length > 1 && nonLife !== life) {
      var pick = hitCo.filter(function (co) { return nonLife ? /손해|화재|해상/.test(co) : /생명|라이프/.test(co); });
      if (pick.length) hitCo = pick;
    }
    var rest = raw;
    hitCo.forEach(function (co) { rest = rest.replace(new RegExp(coShort(co).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), ' ').replace(co, ' '); });
    rest = rest.replace(/손보|화재|생명|해상/g, ' ').replace(STOP, ' ');
    var toks = rest.split(/\s+/).map(function (w) { return w.replace(/(?:은|는|이|가|의|좀|요|도|를|을)$/, ''); }).filter(function (w) { return w.length >= 2; });
    var inCo = function (x) { return !hitCo.length || hitCo.indexOf(x.co) >= 0; };
    var score = function (hay) { var h = nrm(hay); return toks.reduce(function (a, w) { return a + (h.indexOf(nrm(w)) >= 0 ? 1 : 0); }, 0); };
    var comm = [];
    if (wantFee && (hitCo.length || toks.length)) {
      comm = F.comm.filter(inCo).map(function (r) { return { r: r, s: score([r.name, r.cat, r.cond].join(' ')) }; })
        .filter(function (x) { return !toks.length || x.s > 0; })
        .sort(function (a, b) { return (b.s - a.s) || ((+b.r.total || 0) - (+a.r.total || 0)); }).map(function (x) { return x.r; });
    }
    var pro = [];
    if (wantPro && (hitCo.length || toks.length)) {
      var base = curPromos().filter(inCo);
      var hit = base.filter(function (p) { return score([p.name, (p.kind || []).join(' '), (p.tags || []).join(' ')].join(' ')) > 0; });
      pro = toks.length && hit.length ? hit : (hitCo.length ? base : hit);
    }
    return { q: raw, cos: hitCo, toks: toks, comm: comm, promos: pro, wantFee: wantFee, wantPro: wantPro, ym: (curPromos()[0] && promoMonth(curPromos()[0])) || kstYm() };
  };

  /* 시책 한 줄 설명 — EM센터 app2.js 와 같은 말 */
  function pd(s) { s = String(s || ''); return s ? (+s.slice(5, 7)) + '/' + (+s.slice(8, 10)) : ''; }
  window.feePromoDesc = function (p) {
    var ps = p.periods || [], per = ps[0] || {}, when = ps.map(function (x) { return pd(x.from) + '~' + pd(x.to); }).join(' · ');
    var how;
    if (p.type === 'rate') how = '실적 × ' + p.pct + '%';
    else if (p.type === 'percontract') how = (p.minPrem || 0) + '만↑ 건당 ' + p.amount + '만';
    else if (p.type === 'unit') how = p.unit + '만당 ' + p.amount + '만 (최소 ' + (p.min || 0) + '만)';
    else if (p.type === 'manual') how = '회사 공지대로(금액 직접 확인)';
    else {
      var amt = p.amt || [], th = (ps[ps.length - 1] || {}).th || [];
      var pairs = th.map(function (t, k) { return amt[k] != null ? t + '만↑ ' + amt[k] + '만' : ''; }).filter(Boolean);
      how = (p.type === 'chain' ? '연속가동 · ' : '') + (pairs.length > 5 ? pairs.slice(0, 5).join(' · ') + ' … 최고 ' + pairs[pairs.length - 1] : pairs.join(' · '));
    }
    return { when: when, how: how, pay: p.pay || '', kind: (p.kind || []).join('·'), src: String(p.memo || '').replace(/^출처:\s*/, '').split(' · ')[0] };
  };

  /* 자비스·글로 — 줄 몇 개 */
  window.feeLines = function (R, max) {
    max = max || 8; var L = [];
    if (R.wantFee && R.comm.length) {
      R.comm.slice(0, max).forEach(function (r) { L.push('· ' + coShort(r.co) + ' ' + r.name + (r.cond ? ' (' + r.cond + ')' : '') + ' — 익월 ' + r.next + '% · 총 ' + r.total + '%'); });
      if (R.comm.length > max) L.push('… 외 ' + (R.comm.length - max) + '개 — 「수수료·시책 찾기」 에서 다 보실 수 있어요');
    }
    if (R.wantPro && R.promos.length) {
      R.promos.slice(0, Math.max(3, max - L.length)).forEach(function (p) { var d = window.feePromoDesc(p); L.push('🎯 ' + coShort(p.co) + ' ' + p.name + ' (' + d.when + ') — ' + d.how + (d.pay ? ' · ' + d.pay + ' 지급' : '')); });
    }
    if (!L.length) L.push(R.cos.length || R.toks.length ? '맞는 수수료·시책을 못 찾았어요 — 회사 이름이나 상품 구분(간편·어린이·종신 …)으로 물어봐 주세요.' : '어느 회사·상품인지 같이 말해 주세요 — 예: 「DB 간편 수수료」 「한화 시책」');
    L.push('EM센터 자료 그대로예요(수수료표 ' + md(F.at.comm) + ' · 시책 ' + md(F.at.promo) + ' 고침) — 설계사 내부용, 고객에게 보이지 마세요.');
    return L;
  };

  /* ── 애스크나우 받아 둔 답(goji_ask_snap · 팀 공용) ── */
  var askP = null;
  window.askSnapLoad = function () {
    if (A.st === 'ok') return Promise.resolve(A);
    if (askP) return askP;
    var c = sb(); if (!c) return Promise.resolve(A);
    A.st = 'loading';
    askP = c.from('goji_ask_snap').select('q,answer,refs,fetched_at').order('fetched_at', { ascending: false }).limit(300).then(function (r) {
      if (r.error) { A.st = 'err'; askP = null; return A; }
      A.list = r.data || []; A.st = 'ok'; return A;
    }, function () { A.st = 'err'; askP = null; return A; });
    return askP;
  };
  window.askSnapFind = function (q) {
    var ws = String(q || '').replace(/[?？!.,]/g, ' ').split(/\s+/).map(function (w) { return w.replace(/(?:은|는|이|가|의|좀|요|를|을)$/, ''); })
      .filter(function (w) { return w.length >= 2 && !/^(알려|주세요|줘|어떻게|뭐야|있나요|있어|해줘)$/.test(w); });
    if (!ws.length) return [];
    return A.list.map(function (v) { var h = nrm(v.q + ' ' + String(v.answer || '').slice(0, 400)); var s = ws.reduce(function (a, w) { return a + (h.indexOf(nrm(w)) >= 0 ? (nrm(v.q).indexOf(nrm(w)) >= 0 ? 2 : 1) : 0); }, 0); return { v: v, s: s }; })
      .filter(function (x) { return x.s >= Math.min(3, ws.length + 1); }).sort(function (a, b) { return b.s - a.s; }).slice(0, 3).map(function (x) { return x.v; });
  };
  /* 🔎 상품찾아줌 — CRM 로그인을 이어 고지체크 ask.html 을 연다 (여는 법은 apex-goji-open.js gojiOpen 한 곳) */
  window.askOpen = function () { if (typeof window.gojiOpen === 'function') window.gojiOpen('ask.html'); };

  /* ── 화면 ── */
  var EX = ['DB 간편 수수료', '한화 시책', '어린이 수수료', '메리츠 종신', '삼성 시책'];
  function card() {
    return '' +
    '<div class="card" id="feeCard"><div class="card-hd"><div class="card-title"><span class="ci">💰</span>수수료·시책 찾기</div>' +
    '<div class="card-desc">EM센터에 올라온 <b>수수료표</b>와 <b>이번 달 시책</b>을 찾아요. 회사 · 상품 · 구분으로 물어보세요. 자비스에게 「DB 간편 수수료 얼마야」 라고 물어도 돼요. ' +
    '<b>설계사 내부용 — 고객에게 보이지 마세요.</b></div></div>' +
    '<div class="card-body">' +
      '<form id="feeF" style="display:flex;gap:8px;margin-bottom:10px" onsubmit="feeGo();return false">' +
        '<input id="feeQ" style="flex:1;min-width:0;font-size:16px;padding:10px 12px;border:1px solid var(--ink-6,#D1D6DB);border-radius:10px" placeholder="예: DB 간편 수수료 · 한화 시책" autocomplete="off">' +
        '<button class="btn btn-primary" type="submit">찾기</button></form>' +
      '<div class="btn-row" id="feeEx" style="margin-bottom:10px">' + EX.map(function (t) { return '<button type="button" class="btn btn-ghost" onclick="feeGo(this.textContent)">' + esc(t) + '</button>'; }).join('') + '</div>' +
      '<div id="feeOut"></div>' +
      '<div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--ink-7,#E5E8EB);font-size:var(--t6);color:var(--ink-4)">' +
        '애스크나우에 상품·인수를 물어보려면 <button type="button" class="btn btn-ghost" onclick="askOpen()">🔎 상품찾아줌</button> · 숫자는 EM센터 자료 그대로예요 — 지급 여부·최종 금액은 회사 공지로 확인하세요.</div>' +
    '</div></div>';
  }
  function th(t, r) { return '<th style="text-align:' + (r ? 'right' : 'left') + ';padding:6px 8px;font-size:var(--t6);color:var(--ink-4);font-weight:600;white-space:nowrap">' + t + '</th>'; }
  function td(t, r, b) { return '<td style="text-align:' + (r ? 'right' : 'left') + ';padding:7px 8px;border-top:1px solid var(--ink-7,#EEF0F3);vertical-align:top' + (b ? ';font-weight:700' : '') + (r ? ';white-space:nowrap;font-variant-numeric:tabular-nums' : '') + '">' + t + '</td>'; }
  var SHOW = 30;
  function paint(R, more) {
    var o = document.getElementById('feeOut'); if (!o) return;
    if (F.st === 'deny') { o.innerHTML = '<div class="card-desc">CRM 에 로그인한 팀원만 볼 수 있어요.</div>'; return; }
    if (F.st !== 'ok') { o.innerHTML = '<div class="card-desc">EM센터 자료를 불러오지 못했어요. 잠시 뒤 다시 찾아 주세요.</div>'; return; }
    var h = '';
    if (!R.cos.length && !R.toks.length) { o.innerHTML = '<div class="card-desc">어느 회사 · 상품인지 같이 적어 주세요 — 예: 「DB 간편 수수료」 「한화 시책」</div>'; return; }
    if (R.wantFee) {
      var C = more ? R.comm : R.comm.slice(0, SHOW);
      h += '<h4 style="margin:4px 0 6px;font-size:var(--t4)">수수료 <span style="color:var(--ink-4);font-weight:500;font-size:var(--t6)">' + R.comm.length + '개 · 수수료표 ' + esc(md(F.at.comm)) + ' 고침</span></h4>';
      h += R.comm.length ? '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:var(--t5)"><thead><tr>' + th('회사') + th('상품 · 조건') + th('익월', 1) + th('총', 1) + '</tr></thead><tbody>' +
        C.map(function (r) { return '<tr>' + td(esc(coShort(r.co))) + td('<b>' + esc(r.name) + '</b>' + (r.cat ? ' <span style="color:var(--ink-4)">[' + esc(r.cat) + ']</span>' : '') + (r.cond ? '<div style="color:var(--ink-4);font-size:var(--t6)">' + esc(r.cond) + '</div>' : '')) + td(esc(r.next) + '%', 1, 1) + td(esc(r.total) + '%', 1) + '</tr>'; }).join('') +
        '</tbody></table></div>' + (!more && R.comm.length > SHOW ? '<button type="button" class="btn btn-ghost" style="margin-top:6px" onclick="feeMore()">' + (R.comm.length - SHOW) + '개 더 보기</button>' : '')
        : '<div class="card-desc">맞는 수수료가 없어요 — 상품 구분(간편 · 어린이 · 종신 …)이나 회사 이름으로 찾아보세요.</div>';
    }
    if (R.wantPro) {
      h += '<h4 style="margin:16px 0 6px;font-size:var(--t4)">' + (+R.ym.slice(5)) + '월 시책 <span style="color:var(--ink-4);font-weight:500;font-size:var(--t6)">' + R.promos.length + '개 · ' + esc(md(F.at.promo)) + ' 고침</span></h4>';
      h += R.promos.length ? R.promos.slice(0, more ? 200 : 20).map(function (p) { var d = window.feePromoDesc(p);
        return '<div style="padding:9px 0;border-top:1px solid var(--ink-7,#EEF0F3)"><div><b>' + esc(coShort(p.co)) + '</b> · ' + esc(p.name) + (d.kind ? ' <span style="color:var(--ink-4)">' + esc(d.kind) + '</span>' : '') + '</div>' +
          '<div style="margin-top:2px">' + esc(d.how) + '</div><div style="color:var(--ink-4);font-size:var(--t6);margin-top:2px">' + esc(d.when) + (d.pay ? ' · ' + esc(d.pay) + ' 지급' : '') + (d.src ? ' · 출처 ' + esc(d.src) : '') + '</div></div>'; }).join('')
        + (!more && R.promos.length > 20 ? '<button type="button" class="btn btn-ghost" style="margin-top:6px" onclick="feeMore()">' + (R.promos.length - 20) + '개 더 보기</button>' : '')
        : '<div class="card-desc">이번 달 맞는 시책이 없어요 — 회사 이름으로 찾아보세요(예: 「한화 시책」).</div>';
    }
    o.innerHTML = h;
  }
  var last = null;
  window.feeGo = function (q) {
    var i = document.getElementById('feeQ'); if (q != null && i) i.value = q;
    q = (i && i.value || '').trim(); if (!q) return;
    var o = document.getElementById('feeOut'); if (o && F.st !== 'ok') o.innerHTML = '<div class="card-desc">EM센터 자료를 불러오는 중…</div>';
    window.feeLoad().then(function () { last = F.st === 'ok' ? window.feeSearch(q) : null; paint(last || {}, 0); });
  };
  window.feeMore = function () { if (last) paint(last, 1); };

  function register() {
    if (typeof CUSTOM === 'undefined') return false;
    CUSTOM.unshift({ tab: 'fee_find', render: card });
    /* 판 X1054 — 주소로 바로 열면(?go=fee_find · #fee_find) 본체 go(bootTab()) 가 이 파일보다 먼저 화면을 그려
       「이 도구는 곧 추가됩니다」 가 떴다. 붙는 순간 지금 화면이 이 칸이면 한 번 다시 그린다. */
    try { if (typeof lastTab !== 'undefined' && lastTab === 'fee_find' && typeof go === 'function') go('fee_find'); } catch (e) {}
    return true;
  }
  if (!register()) document.addEventListener('DOMContentLoaded', register);
})();
