/* ══ 🪪 <b>고객 이 칸에서 한 번에 다 해결되나</b> (판 X822) ═══════════════

   사장님 말씀 2026-12-07 — 「응 하나에서 이제 다 된다면, <b>고객 이 칸에서
   한번에 다 해결</b>되도록해, 안된다면 <b>db crm 들어가서 하나로 된 고객창을
   띄울수 있도록</b> 하던지」.

   ⚠ <b>먼저 재고, 이미 된 것은 또 만들지 않았습니다</b> (5번) —
     · 👥 고객 명단에는 <b>CRM 에만 있는 분도 이미 섭니다</b>(홍만복 · 판 X741).
     · 고객 한 장에 정보 · 보장(만기 · 청구 이력 · 계약 · 전·후 자료) · 서류가
       <b>이미 다 있습니다</b>(판 X765 의 check-cusone1 [8] 이 잽니다).
     · 전·후 만들기도 <b>그분을 들고 갑니다</b>(openBa 가 BA.cid 를 싣습니다).

   ★ 재어 보니 끊긴 자리는 <b>둘</b>이었습니다 —
     ① 만들고 「← 워크스페이스」 로 나오면 <b>오늘로 떨어졌습니다</b>(exitBa 가
        go('home') 으로 못 박혀 있었습니다). 그분을 <b>다시 찾아</b> 들어가야 했습니다.
     ② 「🪪 내 고객으로 올리기」 를 눌러도 <b>얇은 창에 그대로</b> 남아, 네 탭을
        보려면 명단으로 나가 다시 찾아야 했습니다.

   ── 이 자가 지키는 것 ─────────────────────────────────────────
     [1] ★★ <b>만들고 나오면 그분 자리로</b> — 고객 한 장 → 📝 만들기 → 나오면
         같은 분의 <b>보장 탭</b>. (여기가 끊기면 「한 번에」 가 깨집니다)
     [2] ★★ <b>메뉴로 바로 들어왔으면 예전 그대로 오늘</b> — 돌아갈 자리가
         없는데 아무 분에게나 떨어뜨리지 않습니다 (1번).
     [3] ★★ <b>전·후 만들기가 그분을 들고 가나</b> (BA.cid · 이름은 가린 것).
     [4] ★★ <b>올리면 그분 한 장이 열리나</b> — CRM 에만 있던 분이 네 탭짜리
         고객 창으로. 여는 길은 cusGo 하나인가 (5번).
     [5] ⛔ <b>지우지 않았다</b> (6번) — 얇은 창의 단추들(전화 · 고치기 ·
         통화 자세히 · 올리기)이 그대로 있나.
     [6] 터진 것 0 · 돌아오는 동안 표를 읽으러 서버를 안 부르나 (7번).

   돌리기:  node scripts/check-cusone2.js                                   */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = process.cwd(), PORT = 9619;
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = (t) => console.log('\n' + t);
const MT = { '.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8',
  '.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.svg':'image/svg+xml' };
const srv = http.createServer((q, s) => {
  let p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  try { if (fs.statSync(p).isDirectory()) p = path.join(p, 'index.html'); } catch (e) {}
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; }
    s.writeHead(200, { 'Content-Type': MT[path.extname(p).toLowerCase()] || 'application/octet-stream' }); s.end(d); });
});
/* 씨앗은 <b>이미 있는 자</b>에서 가져옵니다 — 베껴 적지 않습니다 (5번) */
const SRC = fs.readFileSync(path.join(ROOT, 'scripts/check-cusskin.js'), 'utf8');
const a0 = SRC.indexOf('const SEED = () => {'), z0 = SRC.indexOf('\n};', a0) + 3;
const SEEDBODY = SRC.slice(a0, z0).replace('const SEED = () =>', 'window.__SEED = () =>');
const IDX = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 900 }, deviceScaleFactor: 1 });
  await ctx.addInitScript(() => { try { localStorage.setItem('apex_home_v2', '1'); } catch (e) {} });
  /* ★ 7번이 말하는 「서버 부름」 은 표를 읽는 것입니다 — 집 꼴은 /rest/v1/ 입니다.
     글꼴·라이브러리 내려받기는 check-netblock · check-egress 가 봅니다 (5번). */
  let hit = 0; const HIT = [];
  await ctx.route('**://**', (r) => { const u = r.request().url();
    if (/127\.0\.0\.1|localhost/.test(u)) return r.continue();
    if (/\/(rest|auth)\/v1\//.test(u)) { hit++; HIT.push(u.slice(0, 64)); }
    return r.abort(); });
  const pg = await ctx.newPage();
  const errs = []; pg.on('pageerror', (e) => errs.push(String(e).slice(0, 90)));
  await pg.goto('http://127.0.0.1:' + PORT + '/app/index.html', { waitUntil: 'domcontentloaded', timeout: 80000 });
  await pg.waitForTimeout(3500);
  await pg.evaluate(SEEDBODY + ';window.__SEED();');
  await pg.evaluate(() => {
    const ago = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
    if (typeof AR !== 'undefined') { AR.loaded = true;
      AR.cliRows = (OSC.list || []).map((c) => ({ id: c.id, name: c.name, name_masked: c.name_masked, advisor_id: 'me' }));
      /* 홍만복 — <b>CRM 에만</b> 있는 분(고객 줄이 없습니다) */
      AR.db = [{ id: 'd9', who: 'me', name: '홍만복', customer_name: '홍만복', stage: 'PC',
        advisor_id: 'me', assigned_at: ago(20), client_id: null }]; }
  });

  head('[3] ★★ <b>전·후 만들기가 그분을 들고 가나</b>');
  await pg.evaluate(() => { try { cusGo({ cli: 'c1', tab: 'cov' }); } catch (e) {} });
  await pg.waitForTimeout(2400);
  const opened = await pg.evaluate(() => ({ 창: !!document.getElementById('cusWin'),
    그분: (typeof OSC !== 'undefined' && OSC.current) ? OSC.current.id : null }));
  is(opened.창 && opened.그분 === 'c1', '고객 한 장이 그분으로 섰나 — ' + JSON.stringify(opened));
  const hit0 = hit;
  const mk = await pg.evaluate(() => {
    const B = [].slice.call(document.querySelectorAll('#cusWin button'))
      .filter((x) => /자료만들기/.test(x.textContent || ''));
    if (!B.length) return { no: '만들기 단추가 없음' };
    B[0].click(); return { t: B[0].textContent.trim().slice(0, 20) };
  });
  await pg.waitForTimeout(3200);
  const ba = await pg.evaluate(() => ({
    cid: (typeof BA !== 'undefined') ? BA.cid : '?', name: (typeof BA !== 'undefined') ? BA.name : '',
    back: (typeof BA !== 'undefined') ? BA.back : '?',
    화면: !!(document.getElementById('baScreen') && document.getElementById('baScreen').classList.contains('on')) }));
  is(!mk.no, '보장 탭에 <b>📝 보장분석 자료만들기</b>가 서나 — ' + (mk.no || '⟨' + mk.t + '⟩'));
  is(ba.화면 && ba.cid === 'c1', '만들기 화면이 서고 <b>그분을 들고</b> 갔나 — ' + JSON.stringify(ba));
  is(!/홍길동/.test(String(ba.name || '')), '들고 간 이름이 <b>가린 것</b>인가 (3번) — ⟨' + ba.name + '⟩');

  head('[1] ★★ <b>그분께로 돌아가는 단추</b> — 「한 번에」 가 깨지던 자리');
  /* ⚠⚠ <b>「← 워크스페이스」 는 안 건드립니다.</b> 그 단추는 사장님이 2026-11-14 에
     「우리 홈 화면으로 돌아오도록」 이라고 하신 자리이고, check-stayput 이 그것을
     지킵니다(예전에 「그 전 화면」 으로 보냈다가 자비스↔CRM 을 오가며 홈에 못 닿은
     일이 라이브에서 있었습니다). 오늘 말씀으로 지난 말씀을 덮지 않습니다 (1번).
     그래서 <b>단추를 하나 더</b> 세웠고, 이 자는 그 새 단추를 잽니다. */
  const outB = await pg.evaluate(() => {
    const E = [].slice.call(document.querySelectorAll('#baScreen button'))
      .filter((x) => x.offsetParent && /님께로/.test(x.textContent || ''));
    if (!E.length) return { no: '그분께로 가는 단추가 없음' };
    const t = E[0].textContent.trim().slice(0, 20);
    E[0].click(); return { t: t };
  });
  await pg.waitForTimeout(2600);
  const land = await pg.evaluate(() => {
    const w = document.getElementById('cusWin');
    return { 고객창: !!w, 그분: (typeof OSC !== 'undefined' && OSC.current) ? OSC.current.id : null,
      탭: w ? (w.getAttribute('data-tab') || '') : '',
      오늘: !!(document.getElementById('hv2') && document.getElementById('hv2').offsetParent !== null) };
  });
  is(!outB.no, '<b>그분께로</b> 가는 단추가 서고 <b>그분 이름</b>이 적히나 — ' +
    (outB.no || '⟨' + outB.t + '⟩'));
  is(!outB.no && /홍/.test(String(outB.t)) && !/홍길동/.test(String(outB.t)),
    '그 단추의 이름이 <b>가린 것</b>인가 (3번) — ⟨' + (outB.t || '') + '⟩');
  is(!outB.no && land.고객창 && land.그분 === 'c1',
    '★★ 나오면 <b>그분 한 장</b>으로 돌아오나 (오늘로 안 떨어지나) — ' + JSON.stringify(land));
  is(!outB.no && land.탭 === 'cov', '돌아온 자리가 <b>보장 탭</b>인가 (만들던 그 칸) — ⟨' + land.탭 + '⟩');
  is(hit - hit0 === 0, '만들러 갔다 돌아오는 동안 표를 읽으러 서버를 부른 수 ' + (hit - hit0) +
    ((hit - hit0) ? ' ⟨' + HIT[HIT.length - 1] + '⟩' : '') + ' (7번)');

  head('[2] ★★ <b>메뉴로 바로 들어왔으면 예전 그대로 오늘</b> (1번)');
  await pg.evaluate(() => { try { go('home'); } catch (e) {} });
  await pg.waitForTimeout(1600);
  await pg.evaluate(() => { try { go('frmake'); } catch (e) {} });
  await pg.waitForTimeout(2600);
  const noBack = await pg.evaluate(() => {
    const e = document.getElementById('baBackCus');
    return { back: (typeof BA !== 'undefined') ? BA.back : '?',
      btn: (e && e.offsetParent !== null) ? e.textContent.trim().slice(0, 20) : '' };
  });
  await pg.evaluate(() => { try { exitBa(); } catch (e) {} });
  await pg.waitForTimeout(2200);
  const home = await pg.evaluate(() => ({ 고객창: !!document.getElementById('cusWin'),
    오늘: !!(document.getElementById('hv2') && document.getElementById('hv2').offsetParent !== null) }));
  is(noBack.back === '', '돌아갈 자리를 <b>안 적어 두었나</b> — ⟨' + noBack.back + '⟩');
  is(!noBack.btn, '그때는 <b>단추도 안 서나</b> (없는 길을 세우지 않습니다 · 1번) — ⟨' +
    (noBack.btn || '안 섬') + '⟩');
  is(home.오늘 && !home.고객창, '예전 그대로 <b>오늘</b>로 나오나 — ' + JSON.stringify(home));
  is(/function exitBa\(\)\{[\s\S]*?go\('home'\);\n\}/.test(IDX),
    '⛔ <b>「← 워크스페이스」 는 여전히 홈</b>인가 (사장님 2026-11-14 말씀 · check-stayput 의 몫 · 1번)');

  head('[4] ★★ <b>올리면 그분 한 장이 열리나</b> — 「하나로 된 고객창」');
  /* ★ 2026-12-24 — 올 괄호(olToMine\(dbId\))를 못 박아 두었더니, 칸이 하나 늘자
       (olToMine(dbId,stay) — ▶ 따라하기가 「창은 바꾸지 말라」 를 전합니다)
       자가 함수를 통째로 못 찾아 아래 둘이 함께 울었습니다 — 앱이 아니라 자였습니다 (8번 ★).
       이 자가 지키는 것은 <b>① 여는 길이 cusGo 하나</b>이고 <b>② 다리를 놓은 뒤에 연다</b>는
       것이지, 칸이 몇 개인가가 아닙니다. 칸은 더 늘어도 됩니다. */
  const fn = (IDX.match(/function olToMine\(dbId[^)]*\)\{[\s\S]*?\n\}/) || [''])[0];
  is(/cusGo\(\{cli:id/.test(fn), '올린 뒤 여는 길이 <b>cusGo 하나</b>인가 (5번)');
  is(/crmLinkSet\(dbId,id,function\(\)\{[\s\S]*?cusGo\(/.test(fn),
    '<b>다리를 놓은 뒤에</b> 여나 (먼저 열면 아직 안 이어진 분을 엽니다 · 1번)');
  const promo = await pg.evaluate(() => {
    /* 서버는 가짜입니다(씨앗의 osClient) — 올리는 길만 봅니다 */
    const seen = { made: 0, linked: 0, opened: '' };
    window.cliMake = function (nm, x, cb) { seen.made++; cb('cNEW', '홍○○', ''); };
    window.crmLinkOn = function () { return true; };
    window.crmLinkSet = function (d, i, cb) { seen.linked++; if (cb) cb(); };
    window.olByDb = function () { return {}; };
    window.crmLinkOf = function () { return null; };
    const og = window.cusGo;
    window.cusGo = function (o) { seen.opened = (o && o.cli) || ''; try { og(o); } catch (e) {} };
    try { olToMine('d9'); } catch (e) { return { err: String(e).slice(0, 60) }; }
    window.cusGo = og;
    return seen;
  });
  is(promo.made === 1 && promo.linked === 1, '고객 줄을 만들고 <b>다리를 놓나</b> — ' + JSON.stringify(promo));
  is(promo.opened === 'cNEW', '★★ 그 <b>새 고객의 한 장</b>을 여나 — ⟨' + promo.opened + '⟩');

  head('[5] ⛔ <b>얇은 창의 단추를 하나도 안 지웠나</b> (6번)');
  await pg.evaluate(() => { try { cusGo({ db: 'd9' }); } catch (e) {} });
  await pg.waitForTimeout(2400);
  /* ★★ <b>글자가 아니라 하는 일로</b> 잽니다 — 2026-12-07 에 「내 고객으로」 라는
     낱말을 걸개로 삼았더니 그 글을 지워도 <b>안 울었습니다</b>(다른 칸에도 그
     낱말이 있었습니다). 8번에 적힌 그 자리입니다. */
  const thin = await pg.evaluate(() => {
    const w = document.getElementById('cusWin'); if (!w) return { no: '얇은 창이 안 섬' };
    const H = [].slice.call(w.querySelectorAll('button,a'))
      .map((e) => (e.getAttribute('onclick') || e.getAttribute('href') || '')).join('|');
    return { 올리기: /olToMine\(/.test(H), 통화: /crmSoloOpen\([^)]*'call'/.test(H),
      고치기: /crmSoloOpen\([^)]*'edit'/.test(H), 표시: /CRM 에만 있는 분/.test(w.innerText) };
  });
  is(!thin.no && thin.올리기, '<b>올리는 단추</b>가 그대로 있나 (olToMine 을 부르는 것) — ' + JSON.stringify(thin));
  is(!thin.no && thin.통화 && thin.고치기, '통화 자세히 · 고치기도 그대로 있나 (6번)');
  is(!thin.no && thin.표시, '<b>CRM 에만 있는 분</b>이라고 제 입으로 말하나 (1번)');

  head('[6] 조용한가');
  is(!errs.length, '터진 것 ' + errs.length + (errs.length ? ' ⟨' + errs[0] + '⟩' : ''));

  await b.close(); srv.close();
  console.log('\n──────────────────────────────');
  console.log(bad ? '✗ ' + bad + '가지가 어긋났습니다'
    : '✓ 👥 고객 한 칸에서 들어가 만들고 <b>그 자리로 돌아옵니다</b>.');
  process.exit(bad ? 1 : 0);
})();
srv.listen(PORT);
