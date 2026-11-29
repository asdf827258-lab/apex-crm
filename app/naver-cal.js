/* ══ 🟢 네이버 캘린더 일정을 「내 캘린더」 에 함께 (판 X635) ═══════════════════
 *
 * 사업단장 말씀 (2026-11-29) — 「네이버캘린더 내꺼 내용이 내꺼 캘린더에 뜨도록」.
 * 서버(netlify/functions/naver-sync.js · 30분마다)가 네이버 「개인 스케줄」 을 읽어
 * apex_user_kv 「apex_naver_cal_v1」(본인 칸 · 본인만 읽음)에 적어 둡니다. 여기서는 <b>보여 주기만</b> 합니다.
 *
 * ★ <b>서버를 따로 부르지 않습니다</b> (7번) — 앱이 켜질 때 · 다시 보일 때 apex-kv-sync.js 가 본인 칸을
 *   통째로 한 번 받습니다. 그 줄 가운데 이 칸을 건네받습니다(window.APEX_KV_NAVER · 'apex-kv-naver' 알림).
 *   (판 X635 — 처음엔 「내 캘린더」 를 열 때 따로 받았더니 홈·달력 점검에서 요청이 하나씩 늘었습니다:
 *    check-boot 25 → 26 · check-calmonth 8 → 9.)
 * ★ index.html 은 안 고칩니다 — mcalItems 를 감싸 🟢 줄만 더합니다(MCAL_KIND.nv). go() 는 안 감쌉니다(check-bamake).
 *   지울 수 있는 ✕ 는 없습니다(네이버 일정은 네이버에서 고침).
 * ★ 「📆 이번 달 통째로 넣기」(.ics 내려받기)에는 안 담습니다 — 이미 네이버에 있는 일정이 폰 달력에 두 번 섭니다.
 * ★ 칸이 없으면(설정 전) 아무것도 안 더합니다 — 지어내지 않습니다 (1번).
 */
(function (g) {
  'use strict';
  var KEY = 'apex_naver_cal_v1';
  var S = { loaded: false, doc: null, skip: 0 };

  /* apex-kv-sync 가 받아 둔 줄 → 이 칸 */
  function take() {
    var row = null;
    try { row = g.APEX_KV_NAVER || null; } catch (e) { row = null; }
    var d = null;
    try { d = row && row.v ? JSON.parse(row.v) : null; } catch (e) { d = null; }
    var had = !!(S.doc && S.doc.items && S.doc.items.length);
    S.doc = d; S.loaded = true;
    if (((d && d.items && d.items.length) || had) && g.lastTab === 'mycal') { try { if (typeof g.mcalPaint === 'function') g.mcalPaint(); } catch (e2) {} }
  }
  try { g.addEventListener('apex-kv-naver', take); } catch (e) {}
  if (g.APEX_KV_NAVER !== undefined) take();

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
    /* 색은 우리 색표 토큰(--t-pos-d) — 목각 밖의 새 색을 만들지 않음(check-mokgak) */
    try { if (g.MCAL_KIND && !g.MCAL_KIND.nv) g.MCAL_KIND.nv = { e: '🟢', t: '네이버', c: 'var(--t-pos-d)' }; } catch (e) {}
    var orig = g.mcalItems;
    var wrap = function () {
      var out = orig.apply(this, arguments);
      if (S.skip) return out;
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

  g.NAVER_CAL = { KEY: KEY, take: take, items: items, status: status, _s: S };
})(window);
