/* 🔺 전·후 한눈에 — 늘고 줄었다는 표시는 어디서나 <b>세모 ▲▼ 하나</b> (판 X1207)
   사장님 말씀 (2026-12-25) 「화살표 모양 맞추기」 — 같은 「늘어남 · 줄어듦」 이 화면 칸에서는 꺾쇠(⌃⌄ · 접고 펴는
   모양)로, 크게 보기 창에서는 세모로 섰습니다. 선 그림 갈아끼우기(apex-icon)가 화면 칸만 건드렸기 때문입니다.
   이 자는 <b>눈에 보이는 결과</b>로 잽니다 — 그 자리에 꺾쇠 그림이 섰나, 세모 글자가 섰나 (8번).

   [1] PC 화면 칸 — 거르기 단추 · 묶음 줄 · 결과 칸의 늘어남/줄어듦 앞에 꺾쇠 그림이 0 · 세모 글자가 선다
   [2] 크게 보기 창 — 같은 자리가 세모 글자 (창과 화면 칸이 같은 모양)
   [3] 폰 한 줄(바뀐 담보 N가지 — ▲ 늘어남 · ▼ 줄어듦) — 꺾쇠 0 · 세모 둘
   [4] 다른 선 그림은 그대로 — ⤢ 크게 보기 · 📊 엑셀 단추는 여전히 선 그림 (통째로 끄지 않았다)
   [5] 전 · 후 좌우 판(시그널 · ba-sig)의 줄도 세모 — 그리고 꼬리표가 <b>글자로 찍히지 않는다</b>(g.BMK_PL 은 글자 그대로)
   ⚠ 되돌림 — ba-mok.js 의 AR() 가 data-noico 를 안 달면 [1]·[3]·[5] 가 웁니다. PL 에 HTML 을 섞으면 [5] 가 웁니다.                                   */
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
  async function open(w, h) {
    const pg = await br.newPage({ viewport: { width: w, height: h } });
    pg.on('pageerror', e => { console.log('  ✗ 화면 오류 ' + e.message); bad++; });
    await pg.route('**://**', r => (r.request().url().indexOf('127.0.0.1') >= 0 ? r.continue() : r.abort()));
    await pg.goto(BASE + '/app/ba.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForFunction(() => typeof doSample === 'function' && typeof bmkCmpOpen === 'function');
    await pg.waitForTimeout(500);
    await pg.evaluate(() => { localStorage.clear(); window.confirm = () => true; doSample(); render(); });
    await pg.waitForTimeout(1500);
    return pg;
  }
  /* 한 덩이 안에서 「늘어남·줄어듦」 표시 — 꺾쇠 그림(caretU/D 의 path)과 세모 글자를 셉니다 */
  const look = (pg, sel) => pg.evaluate(sel => {
    const R = document.querySelector(sel); if (!R) return null;
    const car = [].slice.call(R.querySelectorAll('svg path')).filter(p => /^m6\.4 (14\.6 5\.6-5\.6|9\.4 5\.6 5\.6)/.test(p.getAttribute('d') || '')).length;
    const pick = q => [].slice.call(R.querySelectorAll(q));
    const chips = pick('.bmk-chips button').filter(b => /늘어남|줄어듦/.test(b.textContent));
    const gps = pick('tr.bmk-gp em');
    const pills = pick('.bmk-p.up, .bmk-p.dn');
    const tri = el => /[▲▼]/.test(el.textContent);
    const lineIco = pick('button.bmk-b svg').length;
    return { car, chips: chips.length, chipsTri: chips.filter(tri).length, gpsTri: gps.filter(tri).length,
             pills: pills.length, pillsTri: pills.filter(tri).length, lineIco };
  }, sel);

  let pg = await open(1280, 900);
  console.log('[1] PC 화면 칸');
  const a = await look(pg, '.bwk-cmpw .bmk-cmp');
  is(a && a.car === 0, '꺾쇠 그림 0 (지금 ' + (a && a.car) + ')');
  is(a && a.chips === 2 && a.chipsTri === 2, '거르기 단추 늘어남·줄어듦 둘 다 세모 (' + (a && a.chipsTri) + '/' + (a && a.chips) + ')');
  is(a && a.gpsTri >= 3, '묶음 줄에 세모가 선다 (' + (a && a.gpsTri) + '줄)');
  is(a && a.pills >= 3 && a.pillsTri === a.pills, '결과 칸 늘어남·줄어듦이 모두 세모 (' + (a && a.pillsTri) + '/' + (a && a.pills) + ')');
  console.log('[4] 다른 선 그림은 그대로');
  is(a && a.lineIco >= 1, '⤢ 크게 보기 · 📊 엑셀 단추는 선 그림 (' + (a && a.lineIco) + ')');
  console.log('[2] 크게 보기 창');
  await pg.evaluate(() => bmkCmpOpen()); await pg.waitForTimeout(800);
  const b = await look(pg, '#bmkOv');
  is(b && b.car === 0, '꺾쇠 그림 0 (지금 ' + (b && b.car) + ')');
  is(b && b.chipsTri === a.chipsTri && b.pillsTri === b.pills && b.pills === a.pills, '창과 화면 칸이 같은 모양 · 같은 수 (' + (b && b.pillsTri) + '/' + (a && a.pills) + ')');
  await pg.evaluate(() => { if (typeof bmkClose === 'function') bmkClose(); });
  console.log('[5] 전 · 후 좌우 판 (시그널)');
  const tabs = await pg.evaluate(() => (window.BSG_TABS || []).map(t => t.k));
  let rows = 0, rowsTri = 0, car5 = 0, leak = 0;
  for (const k of tabs) {
    const q = await pg.evaluate(k => {
      const btn = [].slice.call(document.querySelectorAll('#bsgTabs button')).filter(b => (b.getAttribute('onclick') || '').indexOf("'" + k + "'") >= 0)[0];
      if (btn) btn.click();
      const R = document.getElementById('bsgBoard'); if (!R) return null;
      const em = [].slice.call(R.querySelectorAll('.bsg-r.s-up em, .bsg-r.s-dn em'));
      const car = [].slice.call(R.querySelectorAll('.bsg-r svg path')).filter(p => /^m6\.4 (14\.6 5\.6-5\.6|9\.4 5\.6 5\.6)/.test(p.getAttribute('d') || '')).length;
      return { n: em.length, tri: em.filter(e => /^[▲▼]/.test(e.textContent.trim())).length, car, leak: /bmk-ar|data-noico|&lt;|<span/.test(R.textContent) ? 1 : 0 };
    }, k);
    await pg.waitForTimeout(150);
    if (q) { rows += q.n; rowsTri += q.tri; car5 += q.car; leak += q.leak; }
  }
  is(rows >= 3 && rowsTri === rows, '늘어남 · 줄어듦 줄이 모두 세모로 시작 (' + rowsTri + '/' + rows + ')');
  is(car5 === 0, '판 줄에 꺾쇠 그림 0 (지금 ' + car5 + ')');
  is(leak === 0, '꼬리표가 글자로 찍히지 않는다');
  const plText = await pg.evaluate(() => window.BMK_PL && window.BMK_PL.up);
  is(plText === '▲ 늘어남', 'g.BMK_PL 은 글자 그대로 — ' + plText);
  await pg.close();

  pg = await open(390, 844);
  console.log('[3] 폰 한 줄');
  const c = await pg.evaluate(() => {
    const R = document.querySelector('.bwk-cmpm'); if (!R) return null;
    const car = [].slice.call(R.querySelectorAll('svg path')).filter(p => /^m6\.4 (14\.6 5\.6-5\.6|9\.4 5\.6 5\.6)/.test(p.getAttribute('d') || '')).length;
    return { car, tri: (R.textContent.match(/[▲▼]/g) || []).length, vis: R.getBoundingClientRect().height > 0 };
  });
  is(c && c.vis, '한 줄이 선다');
  is(c && c.car === 0 && c.tri === 2, '꺾쇠 0 · 세모 둘 (꺾쇠 ' + (c && c.car) + ' · 세모 ' + (c && c.tri) + ')');
  await pg.close();

  await br.close(); srv.close();
  console.log(bad ? '✗ ' + bad + '곳이 어긋났습니다' : '✓ 늘고 줄었다는 표시는 어디서나 세모 하나');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.log('✗ ' + e.message); process.exit(1); });
