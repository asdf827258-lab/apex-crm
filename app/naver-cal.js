/* ══ 🟢 네이버 캘린더 일정을 「내 캘린더」 에 함께 (판 X616) ═══════════════════
 *
 * 사업단장 말씀 (2026-11-29) — 「네이버캘린더 내꺼 내용이 내꺼 캘린더에 뜨도록」.
 * 서버(netlify/functions/naver-sync.js · 30분마다)가 네이버 「개인 스케줄」 을 읽어
 * apex_user_kv 「apex_naver_cal_v1」(본인 칸 · 본인만 읽음)에 적어 둡니다. 여기서는 <b>읽어서 보여 주기만</b> 합니다.
 *
 * ★ index.html 은 안 고칩니다 — mcalItems 를 감싸 🟢 줄만 더합니다(MCAL_KIND.nv). 지울 수 있는 ✕ 는 없습니다
 *   (네이버 일정은 네이버에서 고침 · 여기서 지우면 다음 판에 다시 섬).
 * ★ 「📆 이번 달 통째로 넣기」(.ics 내려받기)에는 안 담습니다 — 이미 네이버에 있는 일정이 폰 달력에 두 번 섭니다.
 * ★ 칸이 없으면(설정 전) 아무것도 안 더합니다 — 지어내지 않습니다 (1번).
 */
(function (g) {
  'use strict';
  var KEY = 'apex_naver_cal_v1';
  var S = { loaded: false, busy: false, at: 0, doc: null, skip: 0 };
  var TTL = 10 * 60 * 1000;

  function sb() { try { return typeof g.osClient === 'function' ? g.osClient() : null; } catch (e) { return null; } }
  function load(force) {
    if (S.busy || (!force && S.at && Date.now() - S.at < TTL)) return;
    var c = sb(); if (!c) return;
    S.busy = true;
    try {
      c.auth.getUser().then(function (u) {
        var me = u && u.data && u.data.user && u.data.user.id;
        if (!me) { S.busy = false; return; }
        return c.from('apex_user_kv').select('v,updated_at').eq('user_id', me).eq('k', KEY).maybeSingle().then(function (r) {
          S.busy = false; S.at = Date.now(); S.loaded = true;
          var d = null;
          try { d = r && r.data && r.data.v ? JSON.parse(r.data.v) : null; } catch (e) { d = null; }
          var had = !!(S.doc && S.doc.items && S.doc.items.length);
          S.doc = d;
          if ((d && d.items && d.items.length) || had) { try { if (typeof g.mcalPaint === 'function') g.mcalPaint(); } catch (e2) {} }
        }, function () { S.busy = false; S.at = Date.now(); });
      }, function () { S.busy = false; });
    } catch (e) { S.busy = false; }
  }
  /* 네이버 줄 [{d, hm, t, ad}] — 칸이 없거나 깨졌으면 [] */
  function items() {
    var d = S.doc; if (!d || !d.items || !d.items.push) return [];
    return d.items.filter(function (x) { return x && /^\d{4}-\d{2}-\d{2}$/.test(String(x.d || '')) && x.t; });
  }
  function status() {
    var d = S.doc; if (!d) return S.loaded ? '네이버 연동 전' : '';
    if (d.ok === false) return '네이버를 못 읽었어요 — ' + (d.err || '') + ' (앞 판 목록을 보여 드려요)';
    return '🟢 네이버 ' + items().length + '개 · ' + String(d.at || '').slice(5, 16).replace('T', ' ') + ' 기준';
  }
  /* 「내 캘린더」 에 🟢 를 더함 — 원래 함수는 그대로 두고 감쌈 */
  function hook() {
    if (typeof g.mcalItems !== 'function' || g.mcalItems.__nv) return false;
    try { if (g.MCAL_KIND && !g.MCAL_KIND.nv) g.MCAL_KIND.nv = { e: '🟢', t: '네이버', c: '#03A94D' }; } catch (e) {}
    var orig = g.mcalItems;
    var wrap = function () {
      var out = orig.apply(this, arguments);
      if (S.skip) return out;
      load(false);
      try {
        items().forEach(function (x) {
          (out[x.d] = out[x.d] || []).push({ k: 'nv', t: x.t, s: x.hm ? x.hm + ' · 네이버' : '네이버 · 종일' });
        });
      } catch (e) {}
      return out;
    };
    wrap.__nv = 1;
    g.mcalItems = wrap;
    /* 폰 달력 파일에는 안 담음 — 네이버 일정이 두 번 서지 않게 */
    if (typeof g.mcalMonthEvents === 'function' && !g.mcalMonthEvents.__nv) {
      var om = g.mcalMonthEvents;
      var mw = function () { S.skip++; try { return om.apply(this, arguments); } finally { S.skip--; } };
      mw.__nv = 1;
      g.mcalMonthEvents = mw;
    }
    return true;
  }
  if (!hook()) { var n = 0, t = setInterval(function () { if (hook() || ++n > 40) clearInterval(t); }, 500); }

  g.NAVER_CAL = { KEY: KEY, load: load, items: items, status: status, _s: S };
})(window);
