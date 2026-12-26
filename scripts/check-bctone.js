/* 🪟 빠진 보장 → 보험료 비교 — 받은 금액은 한 창으로 (판 X1156)
   사장님 말씀 (2026-12-24) 「빠진 보장 보험료 한번에 받아오기 누르면 창이 바뀌는데 거기에 같은 담보였을때
                             이게 밑에 뜨는데 이거 한창으로 떠야지 안 헷갈리지」

   예전에는 금액을 받은 뒤에도 창이 <b>위(담보 목록) · 아래(결과) 두 칸</b>으로 갈려 저마다 따로 스크롤했고,
   「같은 담보 · 월 보험료 최저」 는 아래 칸(높이 45%)에 끼여 밑에 떴습니다.

   [1] ⚡ 누른 뒤 ③ 받는 중 — 결과 칸이 창의 <b>유일한</b> 스크롤 칸 안에 있고, 담보 목록은 접혀 있다
   [2] ④ 받은 뒤 — 「같은 담보 · 월 보험료 최저 · 해지로 아끼는 돈 vs 새로 들면」 이 창 맨 위(머리 띠 바로 밑)에 보인다
       · PC · 폰 둘 다 스크롤 없이 첫 화면에 vs 칸이 들어온다
   [3] 「▾ 다시 보기」 를 누르면 목록이 결과 <b>밑에</b> 펴지고, 다시 누르면 접힌다 · 걸음 ② 로 돌아가면 예전처럼 목록이 위
   [4] 오른쪽 결과 칸에 「🪟 받은 금액 한 창으로 크게 보기」 — 누르면 그 한 창이 다시 열린다
   ⚠ 바깥은 막습니다 — window.open 을 붙잡고 금액은 postMessage 를 흉내 내 보냅니다 (7번).
   ⚠ 되돌림 — `one` 을 false 로 두면 [1] [2] 가 웁니다 (8번).                                  */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const MT = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webmanifest': 'application/json' };
const srv = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (p.indexOf(ROOT) !== 0) { s.writeHead(403); s.end(''); return; }
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; } s.writeHead(200, { 'Content-Type': MT[path.extname(p)] || 'application/octet-stream' }); s.end(d); });
});
let bad = 0;
const is = (c, t) => { console.log((c ? '  ✓ ' : '  ✗ ') + t); if (!c) bad++; };

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const BASE = 'http://127.0.0.1:' + srv.address().port;
  const br = await chromium.launch();
  for (const [W, H, nm] of [[1280, 900, 'PC'], [390, 844, '폰']]) {
    console.log('\n── ' + nm + ' ' + W + '×' + H);
    const ctx = await br.newContext({ viewport: { width: W, height: H } });
    await ctx.route('**://**', r => (r.request().url().indexOf('127.0.0.1') >= 0 ? r.continue() : r.abort()));
    const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e)));
    await pg.goto(BASE + '/app/ba.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForFunction(() => typeof bctOcAll === 'function' && typeof doSample === 'function', null, { timeout: 60000 });
    await pg.evaluate(() => { localStorage.clear(); window.confirm = () => true; doSample();
      S.before.forEach(p => { p.act = 'keep'; }); S.before[1].act = 'cancel'; S.before[2].act = 'cancel'; save(); render();
      window.__o = []; window.open = (u) => { window.__o.push(u); return {}; }; });
    await pg.waitForTimeout(400);
    await pg.evaluate(() => document.querySelector('.bct-box .bct-go').click()); await pg.waitForTimeout(400);
    const lay = () => pg.evaluate(() => {
      const box = document.querySelector('#bctSum .bct-sum'), sb = box && box.querySelector('.bct-sb'), fl = document.getElementById('bctFlow');
      const scrollers = box ? [...box.querySelectorAll('*')].filter(e => { const c = getComputedStyle(e); return /(auto|scroll)/.test(c.overflowY) && e.scrollHeight > e.clientHeight + 2; }).length : -1;
      const vs = box && box.querySelector('.bct-vs'), hd = box && box.querySelector('.bct-sh');
      const r = vs && vs.getBoundingClientRect();
      return { open: !!box && getComputedStyle(document.getElementById('bctSum')).display !== 'none', flowIn: !!(sb && fl && sb.contains(fl)),
        list: !!(box && box.querySelector('.bct-sr')), tg: box && box.querySelector('.bct-lt') ? box.querySelector('.bct-lt').textContent : '', scrollers,
        vsTop: r ? Math.round(r.top) : null, vsBot: r ? Math.round(r.bottom) : null, hdBot: hd ? Math.round(hd.getBoundingClientRect().bottom) : null, vh: innerHeight,
        flowFirst: !!(sb && sb.firstElementChild && sb.firstElementChild.id === 'bctFlow') };
    });
    let L = await lay();
    console.log('\n[1] ⚡ 누른 뒤 — 받는 중');
    is(L.open, '창이 열려 있다');
    is(L.flowIn && L.flowFirst, '걸음 칸(받기)이 창의 스크롤 칸 <b>맨 앞</b>에 있다 — 아래 칸으로 따로 안 갈린다');
    is(!L.list && /빠지는 담보 \d+가지/.test(L.tg), '담보 목록은 접혀 있고 「▾ 빠지는 담보 N가지 · 다시 보기」 단추가 있다 — ' + L.tg);
    is(L.scrollers <= 1, '스크롤 칸이 하나 이하다 — ' + L.scrollers);
    const rid = (u) => decodeURIComponent((u.match(/rid=([^&]*)/) || [])[1] || '');
    const send = async (t) => { const u = await pg.evaluate(() => window.__o[window.__o.length - 1]); await pg.evaluate(([r, t]) => window.dispatchEvent(new MessageEvent('message', { origin: BCT_OC_ORIGIN, data: { type: 'apexOcResult', rid: r, pt: '종합(무해지) · 20년/100세', n: 10, A: { best: { co: t[1], pn: '종합', t: t[0] } } } })), [rid(u), t]); await pg.waitForTimeout(700); };
    for (const t of [[23310, '가나손보'], [17420, '가나손보'], [6400, '다라손보'], [6400, '다라손보']]) await send(t);
    await pg.waitForTimeout(1200);
    L = await lay();
    console.log('\n[2] ④ 받은 뒤 — 한 창');
    is(L.flowIn && L.flowFirst && !L.list, '받은 금액이 창 맨 앞 · 목록은 접힘');
    is(L.vsTop !== null && L.vsTop >= L.hdBot && L.vsBot <= L.vh, '「해지로 아끼는 돈 vs 같은 담보 새로 들면」 이 머리 띠 밑 첫 화면에 다 보인다 — ' + L.vsTop + '~' + L.vsBot + ' / ' + L.vh);
    is(L.scrollers <= 1, '스크롤 칸이 하나다 — ' + L.scrollers);
    const sum = await pg.evaluate(() => document.querySelector('#bctSum .bct-sh span') ? document.querySelector('#bctSum .bct-sh span').textContent : '');
    is(/한 창/.test(sum) || W < 720, '머리 띠가 「받은 금액 — 이 한 창에서」 라고 말한다');
    console.log('\n[3] ▾ 다시 보기');
    await pg.evaluate(() => document.querySelector('#bctSum .bct-lt').click()); await pg.waitForTimeout(250);
    const o = await pg.evaluate(() => { const sb = document.querySelector('#bctSum .bct-sb'), fl = document.getElementById('bctFlow'), ll = sb && sb.querySelector('.bct-ll');
      return { list: !!(ll && ll.querySelector('.bct-sr')), after: !!(ll && fl && (fl.compareDocumentPosition(ll) & Node.DOCUMENT_POSITION_FOLLOWING)) }; });
    is(o.list && o.after, '누르면 목록이 결과 <b>밑에</b> 펴진다');
    await pg.evaluate(() => document.querySelector('#bctSum .bct-lt').click()); await pg.waitForTimeout(250);
    is(!(await lay()).list, '다시 누르면 접힌다');
    await pg.evaluate(() => bctFlowBack(1)); await pg.waitForTimeout(250);
    L = await lay();
    is(L.list && !L.flowIn, '걸음 ② 로 돌아가면 예전처럼 목록이 위 · 걸음 칸은 아래 (고를 때는 목록이 먼저)');
    console.log('\n[4] 오른쪽 결과 칸');
    await pg.evaluate(() => { bctSumClose(); S.bctFlow = { ok: bctNeeds(bctLostOf('pick')).sig }; save(); render(); }); await pg.waitForTimeout(300);
    const btn = await pg.evaluate(() => { const b = [...document.querySelectorAll('.bct-box button')].find(x => /한 창으로 크게/.test(x.textContent)); if (b) b.click(); return !!b; });
    await pg.waitForTimeout(300);
    L = await lay();
    is(btn && L.open && L.flowFirst, '「🪟 받은 금액 한 창으로 크게 보기」 가 있고 누르면 한 창이 다시 열린다');
    is(!errs.length, '화면 오류 없음 ' + errs.slice(0, 2).join(' | '));
    await ctx.close();
  }
  await br.close(); srv.close();
  console.log(bad ? '\n✗ ' + bad + '군데가 걸렸습니다.' : '\n받은 금액 한 창 점검 통과');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
