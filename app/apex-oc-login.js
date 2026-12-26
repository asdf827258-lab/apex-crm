/*
 * APEX — 한장 보험료비교에 CRM 로그인 넘겨주기 (2026-12-18 사장님 「팀 공용으로 바꿔줘」)
 * ════════════════════════════════════════════════════════════════════════
 * 한장비교(apex-hb-onecompare.netlify.app)는 받아 둔 보험료를 팀이 같이 쓰려고 Supabase oc_snap 에 남긴다.
 * 그쪽은 다른 주소라 CRM 로그인을 못 쓴다 — 그래서 한장비교가 열리면 이 창(새 창을 연 쪽 · 액자를 품은 쪽)에
 * {type:'apexOcNeedLogin'} 을 보내고, 여기서 goji-open 함수로 일회용 로그인 표를 받아 돌려준다(고지체크와 같은 길).
 * CRM 토큰을 그대로 넘기지 않는다(두 곳이 같은 토큰을 갱신하면 CRM 이 로그아웃된다).
 * 한장비교 주소에서 온 요청에만, 그 창에만 답한다. 페이지에는 <script> 한 줄만.
 */
(function () {
  'use strict';
  if (window.__apexOcLogin) return; window.__apexOcLogin = 1;
  var OC_ORIGIN = 'https://apex-hb-onecompare.netlify.app';
  var OPEN_FN = 'https://miakdhxtqofpndtlyzxa.supabase.co/functions/v1/goji-open';
  var LS_KEY = 'sb-miakdhxtqofpndtlyzxa-auth-token';

  function token() {
    var sb = typeof osClient === 'function' ? osClient() : null;
    if (sb) return sb.auth.getSession().then(function (r) { return r && r.data && r.data.session && r.data.session.access_token || ''; });
    try {
      var v = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
      if (v && v.access_token && (!v.expires_at || v.expires_at * 1000 > Date.now() + 30000)) return Promise.resolve(v.access_token);
    } catch (e) {}
    return Promise.resolve('');
  }
  window.addEventListener('message', function (e) {
    if (e.origin !== OC_ORIGIN || !e.data || e.data.type !== 'apexOcNeedLogin' || !e.source) return;
    var src = e.source;
    token().then(function (tok) {
      if (!tok) return { error: 'CRM 로그인이 필요해요' };
      return fetch(OPEN_FN, { method: 'POST', headers: { Authorization: 'Bearer ' + tok } }).then(function (r) { return r.json(); });
    }).then(function (d) {
      try { src.postMessage({ type: 'apexOcLogin', h: d && d.h || '' }, OC_ORIGIN); } catch (x) {}
    })['catch'](function () {
      try { src.postMessage({ type: 'apexOcLogin', h: '' }, OC_ORIGIN); } catch (x) {}
    });
  });
})();
