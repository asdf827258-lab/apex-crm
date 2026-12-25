/* 📱 폰 만들기 화면 — 접지 않고 촘촘하게 (판 X1172)
   사장님 말씀 (2026-12-24) 「1번 폰 화면 줄이기」 — 견본(계약 6건)을 폰(390)으로 열면 10,892px(화면 13장)이었습니다.
   ⛔ 접어서 줄이지 않습니다 — 판 X773 「접는 칸 없이 전부다 메끄럽게」 · X563 「더보기에 숨기지 말고」 (check-bawork [8-5] 가 그쪽을 봅니다).
   빈자리만 걷었습니다 — 이 자는 <b>눈에 보이는 결과</b>(높이 · 한 줄에 몇 칸 · 같은 줄에 섰나)로 잽니다 (8번).

   [1] 폰 견본 만들기 화면 높이가 9,400px 안 (전에는 10,892px)
   [2] 계약 줄 — ✏️ 🗑 이 이름과 <b>같은 줄</b>에 선다 (예전에는 맨 윗줄에 ✏️ 🗑 만 따로 섰습니다)
   [3] 보장 점검 결과 8칸이 한 줄에 <b>네 칸</b>씩
   [4] 「이럴 때 얼마가 나오나요」 담보 줄이 대부분 한 줄 (높이 44px 안인 줄이 8할 넘게)
   [5] 빈 곳 담보가 한 줄에 <b>두 칸</b>씩 — 그리고 여전히 <b>전부</b> 선다(끊지 않는다)
   [6] 옆으로 안 밀린다 · PC(1280)의 빈 곳은 예전 모양(flex) 그대로
   [7] 판 X1197 — 폰에서는 「📋 전 · 후 한눈에」 표 자리가 한 줄 + ⤢ 크게 보기 · 누르면 <b>같은 표 전부</b>가 뜬다 · 인쇄와 PC 는 표 그대로 · 화면 8,000px 안
      (2026-12-25 「폰 화면 더 줄이기 해줘」 — 숨기지 않고 한 번 눌러 크게 보는 것입니다)
   ⚠ 되돌림 — ba-work.js 의 「판 X1172」 @media 한 덩이를 빼면 [1]~[5] 가, 「판 X1197」 덩이를 빼면 [7] 이 웁니다.                      */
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
  const open = async (W, H) => {
    const ctx = await br.newContext({ viewport: { width: W, height: H } });
    await ctx.route('**://**', r => (r.request().url().indexOf('127.0.0.1') >= 0 ? r.continue() : r.abort()));
    const pg = await ctx.newPage(); pg.__errs = []; pg.on('pageerror', e => pg.__errs.push(String(e)));
    await pg.goto(BASE + '/app/ba.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForFunction(() => typeof doSample === 'function' && typeof render === 'function', null, { timeout: 60000 });
    await pg.evaluate(() => { localStorage.clear(); window.confirm = () => true; doSample(); render(); });
    await pg.waitForTimeout(800);
    return pg;
  };
  const pg = await open(390, 844);
  const R = await pg.evaluate(() => {
    const top = (e) => Math.round(e.getBoundingClientRect().top);
    const rows = [...document.querySelectorAll('.bwk .bsg-cols .bwk-row')].filter(r => r.querySelector('.ed') && r.querySelector('.nm'));
    const sameLine = rows.filter(r => Math.abs(top(r.querySelector('.ed')) - top(r.querySelector('.nm'))) <= 14).length;
    const tiles = [...document.querySelectorAll('.bwk #bsgTiles .bsg-t')];
    const perRow = tiles.length ? tiles.filter(t => top(t) === top(tiles[0])).length : 0;
    const tr = [...document.querySelectorAll('.bwk #bsgTabWrap .bsg-r')];
    const thin = tr.filter(r => r.getBoundingClientRect().height <= 44).length;
    const gp = [...document.querySelectorAll('.bwk #bwkGap .bwk-gapl [data-k]')];
    const gapRow = gp.length > 1 ? (top(gp[0]) === top(gp[1])) : false;
    return { h: document.documentElement.scrollHeight, rows: rows.length, sameLine, tiles: tiles.length, perRow,
      tr: tr.length, thin, gaps: gp.length, gapRow, sw: document.documentElement.scrollWidth };
  });
  /* 빈 곳 전부 — check-bawork [8-5] 와 같은 셈 */
  const gapAll = await pg.evaluate(() => { const C = calc(); let n = 0;
    (STD || []).forEach((gp) => gp.rows.forEach((r) => { if (!(SSTD[r.k] > 0)) return;
      const v = rankHave(r.k, C.a) > 0 ? rankHave(r.k, C.a) : C.a[r.k]; if (gapState(r.k, v) !== 'o') n++; })); return n; });

  console.log('\n── 폰 390×844 · 견본(계약 6건)');
  is(R.h < 9400, '[1] 만들기 화면 높이 ' + R.h + 'px — 9,400px 안 (전에는 10,892px)');
  is(R.rows >= 6 && R.sameLine === R.rows, '[2] 계약 줄 ' + R.rows + '개 모두 ✏️ 🗑 이 이름과 같은 줄 — ' + R.sameLine + ' / ' + R.rows);
  is(R.tiles === 8 && R.perRow === 4, '[3] 점검 결과 ' + R.tiles + '칸 · 한 줄에 ' + R.perRow + '칸 (네 칸씩)');
  is(R.tr >= 10 && R.thin / R.tr > 0.8, '[4] 「이럴 때 얼마가 나오나요」 줄 ' + R.tr + '개 중 한 줄(44px 안) ' + R.thin + '개');
  is(R.gapRow, '[5] 빈 곳 담보가 한 줄에 두 칸씩');
  is(R.gaps === gapAll && gapAll > 8, '[5] 빈 곳은 끊지 않고 <b>전부</b> — ' + R.gaps + ' / ' + gapAll + ' (판 X773)');
  is(R.sw <= 392, '[6] 옆으로 안 밀린다 — ' + R.sw + 'px');
  is(pg.__errs.length === 0, '터진 것 0 ' + (pg.__errs[0] || ''));

  console.log('\n── [7] 전 · 후 한눈에 (판 X1197)');
  const M = await pg.evaluate(async () => {
    const w = document.querySelector('.bwk-cmpw'), t = w && w.querySelector('.bmk-cmp'), m = w && w.querySelector('.bwk-cmpm');
    const vis = e => !!e && e.getBoundingClientRect().height > 0 && getComputedStyle(e).display !== 'none';
    const r = { tVis: vis(t), mVis: vis(m), mH: m ? Math.round(m.getBoundingClientRect().height) : 0, txt: m ? m.innerText.replace(/\s+/g, ' ') : '',
      h: document.documentElement.scrollHeight, rows0: t ? t.querySelectorAll('.bmk-t tbody tr .bmk-p').length : 0 };
    const b = m && m.querySelector('button'); if (b) b.click(); await new Promise(z => setTimeout(z, 300));
    const ov = document.getElementById('bmkOv');
    r.ov = vis(ov); r.ovRows = ov ? ov.querySelectorAll('.bmk-t tbody tr .bmk-p').length : 0; r.ovChips = ov ? ov.querySelectorAll('.bmk-chips button').length : 0;
    if (typeof bmkClose === 'function') bmkClose();
    return r;
  });
  is(!M.tVis && M.mVis && M.mH <= 120, '[7] 폰 — 표 대신 한 줄(' + M.mH + 'px) · ⟨' + M.txt.slice(0, 60) + '⟩');
  is(/전 · 후 한눈에/.test(M.txt) && /\d+가지/.test(M.txt) && /크게 보기/.test(M.txt), '[7] 한 줄에 몇 가지 · 늘고 준 수 · ⤢ 크게 보기');
  is(M.ov && M.ovRows > 0 && M.ovRows === M.rows0 && M.ovChips >= 5, '[7] 누르면 같은 표 전부 — 담보 ' + M.ovRows + ' / ' + M.rows0 + ' · 거르기 ' + M.ovChips);
  is(M.h < 8000, '[7] 폰 견본 화면 ' + M.h + 'px — 8,000px 안 (판 X1172 뒤 약 9,000px)');
  await pg.emulateMedia({ media: 'print' });
  const PR = await pg.evaluate(() => { const t = document.querySelector('.bwk-cmpw .bmk-cmp'), m = document.querySelector('.bwk-cmpw .bwk-cmpm');
    return { t: t ? getComputedStyle(t).display : '?', m: m ? getComputedStyle(m).display : '?' }; });
  await pg.emulateMedia({ media: 'screen' });
  is(PR.t !== 'none' && PR.m === 'none', '[7] 인쇄에는 표 그대로 · 한 줄은 안 나감 — 표 ' + PR.t + ' · 한 줄 ' + PR.m);

  const pc = await open(1280, 900);
  const P = await pc.evaluate(() => { const g = document.querySelector('#bwkGap .bwk-gapl'); return g ? getComputedStyle(g).display : '?'; });
  console.log('\n── PC 1280×900');
  is(P === 'flex', '[6] PC 의 빈 곳은 예전 모양 그대로 — display ' + P);
  const PC7 = await pc.evaluate(() => { const t = document.querySelector('.bwk-cmpw .bmk-cmp'), m = document.querySelector('.bwk-cmpw .bwk-cmpm');
    return { t: t ? getComputedStyle(t).display : '?', m: m ? getComputedStyle(m).display : '?' }; });
  is(PC7.t !== 'none' && PC7.m === 'none', '[7] PC 는 전 · 후 한눈에 표 그대로 — 표 ' + PC7.t + ' · 한 줄 ' + PC7.m);

  console.log('\n' + (bad ? '✗ ' + bad + '가지 빨간불' : '✓ 모두 통과'));
  await br.close(); srv.close();
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
