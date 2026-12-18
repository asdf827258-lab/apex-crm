/* 💯 한장 보험료비교에 CRM 로그인 넘겨주기 (app/apex-oc-login.js · 판 X1050)

   사장님 말씀(2026-12-18) 「한장보험료비교 … 처음 읽어낸 그 값을 고정시켜 놓고 달이 바뀌면 업데이트 요청을 내게 해줘」
   → 「배포하고 팀 공용으로 바꿔줘」. 한장비교(다른 주소)가 받아 둔 보험료를 Supabase oc_snap 에 팀이 같이 남기려면
   그쪽에도 로그인이 있어야 한다 — 고지체크처럼 CRM 이 goji-open 으로 일회용 표를 받아 건넨다.

   지키는 것
     1. 한장비교를 여는 화면(본체 · 상품전략기 11·12월·목록 · 추천 · 보장 전후)이 이 파일을 싣는다
     2. 한장비교 주소(apex-hb-onecompare)에서 온 「apexOcNeedLogin」 에만 답한다 — 다른 주소는 무시
     3. 답은 그 창에만, 대상 주소를 한장비교로 못 박아(postMessage 두 번째 인자) 보낸다
     4. CRM 토큰은 goji-open 의 Authorization 머리에만 — 답에는 표(h)만, 토큰(access/refresh)은 절대 안 넘긴다
     5. 로그인이 없으면 goji-open 을 부르지 않고 빈 표를 돌려준다 (한장비교는 예전처럼 열쇠 안내)
     6. 되풀이해 부르지 않는다(7번) — 요청이 올 때 한 번만   */
const fs = require('fs');
const vm = require('vm');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const A = __dirname + '/../app/';
const src = fs.readFileSync(A + 'apex-oc-login.js', 'utf8');

/* 1. 싣는 자리 */
[['index.html', 'apex-oc-login.js'], ['ba.html', 'apex-oc-login.js'], ['insight-reco.html', 'apex-oc-login.js'],
 ['insight/index.html', '../apex-oc-login.js'], ['insight/2026-12.html', '../apex-oc-login.js'], ['insight/2026-11.html', '../apex-oc-login.js']]
  .forEach(([f, s]) => { const h = fs.readFileSync(A + f, 'utf8');
    is(h.indexOf('<script src="' + s) >= 0 && /apex-hb-onecompare/.test(h + (f === 'ba.html' ? fs.readFileSync(A + 'ba-cut.js', 'utf8') : '')), f + ' 가 한장비교를 열고 이 파일을 싣는다'); });
is(!/setInterval|setTimeout\s*\(/.test(src), '되풀이 부름 없음(7번)');

function run(session, lsTok) {
  const L = [], posted = [], calls = [];
  const ctx = {
    localStorage: { getItem: k => (k === 'sb-miakdhxtqofpndtlyzxa-auth-token' && lsTok) ? JSON.stringify(lsTok) : null },
    fetch: (url, o) => { calls.push({ url, o }); return Promise.resolve({ json: () => Promise.resolve({ h: 'HASH123' }) }); },
    Date, JSON, Promise,
  };
  if (session !== undefined) ctx.osClient = () => ({ auth: { getSession: () => Promise.resolve({ data: { session } }) } });
  ctx.window = ctx;
  ctx.window.addEventListener = (t, f) => { if (t === 'message') L.push(f); };
  vm.createContext(ctx); vm.runInContext(src, ctx);
  const src2 = { postMessage: (m, o) => posted.push({ m, o }) };
  const send = (origin, data) => L.forEach(f => f({ origin, data, source: src2 }));
  return { send, posted, calls };
}
(async () => {
  const flush = () => new Promise(r => setTimeout(r, 30));
  /* 2·3·4 정상 — 본체(osClient) */
  const S = { access_token: 'ACC.TOKEN', refresh_token: 'REFRESH' };
  const a = run(S);
  a.send('https://evil.example', { type: 'apexOcNeedLogin' }); await flush();
  is(a.calls.length === 0 && a.posted.length === 0, '다른 주소의 요청은 무시');
  a.send('https://apex-hb-onecompare.netlify.app', { type: 'apexOcNeedLogin' }); await flush();
  is(a.calls.length === 1 && /functions\/v1\/goji-open$/.test(a.calls[0].url) && a.calls[0].o.headers.Authorization === 'Bearer ACC.TOKEN', 'goji-open 을 CRM 토큰(머리)으로 한 번 부른다');
  is(!/ACC\.TOKEN|REFRESH/.test(a.calls[0].url), '주소에 토큰을 안 싣는다');
  is(a.posted.length === 1 && a.posted[0].o === 'https://apex-hb-onecompare.netlify.app' && a.posted[0].m.h === 'HASH123', '표(h)를 한장비교 주소로 못 박아 그 창에만 돌려준다');
  is(!/ACC\.TOKEN|REFRESH/.test(JSON.stringify(a.posted)), '답에 CRM 토큰(access/refresh)이 없다');
  /* 상품전략기처럼 osClient 없는 화면 — 저장된 로그인에서 */
  const b = run(undefined, { access_token: 'LS.TOKEN', expires_at: Math.floor(Date.now() / 1000) + 3600 });
  b.send('https://apex-hb-onecompare.netlify.app', { type: 'apexOcNeedLogin' }); await flush();
  is(b.calls.length === 1 && b.calls[0].o.headers.Authorization === 'Bearer LS.TOKEN' && b.posted[0].m.h === 'HASH123', 'osClient 없는 화면(상품전략기)도 저장된 CRM 로그인으로 표를 준다');
  /* 5 로그인 없음 · 만료 */
  const c = run(null);
  c.send('https://apex-hb-onecompare.netlify.app', { type: 'apexOcNeedLogin' }); await flush();
  is(c.calls.length === 0 && c.posted.length === 1 && c.posted[0].m.h === '', '로그인 없으면 goji-open 안 부르고 빈 표');
  const d = run(undefined, { access_token: 'OLD', expires_at: Math.floor(Date.now() / 1000) - 10 });
  d.send('https://apex-hb-onecompare.netlify.app', { type: 'apexOcNeedLogin' }); await flush();
  is(d.calls.length === 0 && d.posted[0].m.h === '', '만료된 로그인으로는 안 부른다');
  console.log(bad ? `✗ ${bad}개 실패` : '✓ 전부 통과'); process.exit(bad ? 1 : 0);
})();
