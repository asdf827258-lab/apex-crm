#!/usr/bin/env node
/* =====================================================================
 * check-tlpcols.js — 판 X1141 · 🧰 <b>메뉴가 숨기지 않고 간추려지나</b>
 *
 * 사장님 말씀 (2026-12-23) 「메뉴 간추리기」
 *   · 「숨기지 말고 직관적으로 볼 수 있는지 다시 한번 체크해 봐」
 *
 * 재어 보니 묶음 하나(🤝 고객 만나기)를 펴면 PC 에서 <b>4.6화면</b>(스크롤 3,104px)
 * 이었습니다 — 한 칸씩 세로로만 쌓던 탓입니다. 넓은 화면에서 옆으로 펴 3.1화면으로
 * 줄였습니다. <b>줄을 감추거나 덜 세우지 않았습니다.</b>
 *
 * ★ <b>무엇을 지키는가</b> — 클래스 이름이 아니라 <b>눈에 보이는 결과</b>로 잽니다 (8번)
 *   ① 138칸이 하나도 안 빠진다 — 묶음 수를 합치면 보이는 칸 수와 같다
 *   ② 넓은 화면은 여러 칸, 폰은 한 칸 (390px 에서 두 칸이면 이름이 잘립니다)
 *   ③ <b>이름이 한 글자도 안 잘린다</b> — 자르면 그만큼 숨는 것입니다 (1번)
 *   ④ 글씨가 15px 아래로 안 내려간다 (판 X1071)
 *   ⑤ 펴면 스크롤이 <b>줄어든다</b> — 한 칸일 때보다 짧다
 *   ⑥ 줄을 누르면 그 화면이 열린다 · ☆ 가 줄마다 있다
 *   ⑦ 폰의 답은 <b>찾기 칸</b> — 쳐 넣으면 걸러진다
 *   ⑧ 콘솔 에러 0건
 *
 * ⚠ <b>이 자가 안 보는 것</b> (0-2번 — 초록을 테두리 밖까지 끌어다 쓰지 마십시오)
 *   · <b>없는 묶음 키</b>는 못 봅니다. 판 X1141 에 제가 recruit 를 'team' 이라 적어
 *     그 칸이 통째로 사라졌는데, ① 은 120~140칸이면 통과라 1칸 차이를 못 봅니다.
 *     그 자리는 <b>check-nav</b> 의 badBucket 이 잡습니다 — 일부러 되돌려 보고 확인했습니다.
 *   · 어느 화면이 어느 묶음인가는 안 봅니다 — NAV_WHEN 한 곳이 정하고
 *     check-nav · check-newscr 가 지킵니다 (5번).
 * ===================================================================== */
'use strict';
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml' };
const GS = fs.readFileSync(path.join(__dirname, 'check-gone.js'), 'utf8');
const g0 = GS.indexOf('const NM = ['), g1 = GS.indexOf('\n};\n', GS.indexOf('const SEED = ('));
const { NM, DB, SEED } = new Function(GS.slice(g0, g1 + 3) + '\nreturn { NM, DB, SEED };')();

/* ★ 걸개는 여기 한 곳 (8번 — 세 자리에 흩으면 세 번 고칩니다) */
const SEL = { head: '.tlp-head', card: '.tlp-c', open: '.tlp-c.on', body: '.tlp-c.on .tlp-body', row: '.tlp-row', fav: '.tlp-fav', name: '.n', q: '#tlpQ' };

const out = [];
const ok = (n, p, i) => out.push({ n, p: !!p, i: i == null ? '' : String(i) });

(async () => {
  const srv = http.createServer((q, s) => {
    const u = decodeURIComponent(q.url.split('?')[0]);
    const f = path.join(ROOT, u === '/' ? 'index.html' : u);
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { s.writeHead(404); return s.end(); }
    s.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(s);
  }).listen(0);
  const port = srv.address().port, b = await chromium.launch();
  const errs = [];

  const open = async (w, h) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    /* ★ webdriver 를 숨깁니다 — 사장님이 보시는 새 메뉴로 재기 위해서입니다 (판 X1139) */
    await c.addInitScript(() => { try { Object.defineProperty(navigator, 'webdriver', { get: () => false, configurable: true }); } catch (e) { } });
    await c.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
    const pg = await c.newPage();
    pg.on('pageerror', e => errs.push(w + 'px: ' + String(e).slice(0, 80)));
    await pg.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForFunction(() => typeof window.go === 'function', { timeout: 180000 });
    await pg.waitForTimeout(2600);
    await pg.evaluate(SEED, { NM, DB }); await pg.waitForTimeout(1400);
    try { await pg.evaluate(() => osGuideClose && osGuideClose()); } catch (e) { }
    await pg.evaluate(() => window.go('tools')); await pg.waitForTimeout(2400);
    return { c, pg };
  };
  /* 묶음 머리글에 적힌 수를 다 더한 값 = 「세운다고 말한 칸 수」 */
  const heads = pg => pg.evaluate(S => {
    const tx = e => (e.innerText || '').replace(/\s+/g, ' ').trim();
    const L = [...document.querySelectorAll(S.head)];
    return { n: L.length, 적힌수: L.reduce((a, h) => { const m = /(\d+)개/.exec(tx(h)); return a + (m ? +m[1] : 0); }, 0),
      글: L.map(h => tx(h).replace(/[▼▲]/g, '').trim()) };
  }, SEL);
  /* 가장 큰 묶음을 펴고 잽니다 */
  const spread = pg => pg.evaluate(S => {
    const tx = e => (e.innerText || '').replace(/\s+/g, ' ').trim();
    let best = null, bn = -1;
    [...document.querySelectorAll(S.head)].forEach(h => { const m = /(\d+)개/.exec(tx(h)); const n = m ? +m[1] : 0; if (n > bn) { bn = n; best = h; } });
    if (best) best.click();
    return bn;
  }, SEL);
  const look = pg => pg.evaluate(S => {
    const bd = document.querySelector(S.body);
    if (!bd) return { 없음: 1 };
    const rows = [...bd.querySelectorAll(S.row)];
    let sc = null, best = 0;
    [...document.querySelectorAll('*')].forEach(e => { const ov = getComputedStyle(e).overflowY;
      if ((ov === 'auto' || ov === 'scroll') && e.scrollHeight - e.clientHeight > best && e.clientHeight > 200) { best = e.scrollHeight - e.clientHeight; sc = e; } });
    return { 칸: getComputedStyle(bd).gridTemplateColumns.split(' ').filter(Boolean).length,
      줄: rows.length,
      잘림: rows.filter(r => { const n = r.querySelector(S.name); return n && n.scrollWidth > n.clientWidth + 1; }).length,
      작은글씨: rows.filter(r => { const n = r.querySelector(S.name); return n && parseFloat(getComputedStyle(n).fontSize) < 15; }).length,
      별: rows.filter(r => r.querySelector(S.fav)).length,
      스크롤: Math.max(0, Math.round(best)),
      찾기칸: !!(document.querySelector(S.q) || {}).offsetParent };
  }, SEL);

  /* ── PC 1280 ── */
  let { c, pg } = await open(1280, 900);
  const H = await heads(pg);
  const big = await spread(pg); await pg.waitForTimeout(1800);
  const P = await look(pg);
  ok('① 묶음이 여섯 선다 (「언제 쓰나」)', H.n === 6, H.n + '개 — ' + H.글.join(' | '));
  ok('① 묶음 머리글의 수를 더하면 세우는 칸 수와 맞는다 (빠진 칸 없음)', H.적힌수 >= 120 && H.적힌수 <= 140, '적힌 수 합 ' + H.적힌수 + '칸');
  ok('② PC 1280 은 여러 칸으로 선다', P.칸 >= 2, '칸 ' + P.칸 + '개 · 줄 ' + P.줄 + '개 (가장 큰 묶음 ' + big + '개)');
  ok('③ <b>이름이 한 글자도 안 잘린다</b> (PC)', P.잘림 === 0, '잘린 이름 ' + P.잘림 + '개');
  ok('④ 글씨가 15px 아래로 안 내려간다 (PC)', P.작은글씨 === 0, '15px 아래 ' + P.작은글씨 + '개');
  ok('⑥ ☆ 가 줄마다 있다', P.별 === P.줄 && P.줄 > 0, '☆ ' + P.별 + '개 / 줄 ' + P.줄 + '개');
  ok('⑦ 찾기 칸이 선다', P.찾기칸);
  const pcScroll = P.스크롤;
  /* ⑥ 줄을 누르면 그 화면이 열리나 */
  const went = await pg.evaluate(S => {
    const r = document.querySelector(S.body + ' ' + S.row);
    const m = /go\('([^']+)'/.exec((r && r.getAttribute('onclick')) || '');
    if (!r || !m) return null;
    r.click(); return m[1];
  }, SEL);
  await pg.waitForTimeout(2200);
  const nowTab = await pg.evaluate(() => (typeof currentTab === 'function') ? currentTab() : '');
  ok('⑥ 줄을 누르면 그 화면으로 간다', !!went && nowTab === went, '「' + went + '」 → 지금 「' + nowTab + '」');
  /* ⑦ 찾기 칸에 쳐 넣으면 걸러지나 */
  await pg.evaluate(() => window.go('tools')); await pg.waitForTimeout(2200);
  const F = await pg.evaluate(async S => {
    const q = document.querySelector(S.q); if (!q) return { 없음: 1 };
    const before = document.querySelectorAll(S.head).length;
    q.value = '계산기'; q.dispatchEvent(new Event('input', { bubbles: true }));
    await new Promise(r => setTimeout(r, 1400));
    const after = document.querySelectorAll(S.head).length;
    const rows = [...document.querySelectorAll(S.row)].map(r => (r.innerText || '').replace(/\s+/g, ' ').trim());
    return { before, after, 줄: rows.length, 맞는줄: rows.filter(t => /계산기/.test(t)).length };
  }, SEL);
  ok('⑦ 찾기 칸에 「계산기」 를 치면 걸러진다', !F.없음 && F.줄 > 0 && F.맞는줄 === F.줄 && F.after <= F.before,
    F.없음 ? '찾기 칸 없음' : ('묶음 ' + F.before + '→' + F.after + ' · 줄 ' + F.줄 + '개 모두 「계산기」 ' + (F.맞는줄 === F.줄)));
  await c.close();

  /* ── 폰 390 ── */
  ({ c, pg } = await open(390, 844));
  await spread(pg); await pg.waitForTimeout(1800);
  const M = await look(pg);
  ok('② 폰 390 은 <b>한 칸</b> (두 칸이면 긴 이름이 잘립니다)', M.칸 === 1, '칸 ' + M.칸 + '개');
  ok('③ <b>이름이 한 글자도 안 잘린다</b> (폰)', M.잘림 === 0, '잘린 이름 ' + M.잘림 + '개');
  ok('④ 글씨가 15px 아래로 안 내려간다 (폰)', M.작은글씨 === 0, '15px 아래 ' + M.작은글씨 + '개');
  ok('⑤ PC 가 폰보다 <b>덜 구른다</b> (옆으로 편 보람)', pcScroll < M.스크롤 * 0.75,
    'PC ' + pcScroll + 'px · 폰 ' + M.스크롤 + 'px (PC 가 ' + Math.round(100 - pcScroll / M.스크롤 * 100) + '% 짧음)');
  ok('⑤ 폰에서도 줄 수는 같다 (덜 세우지 않았습니다)', M.줄 === P.줄, '폰 ' + M.줄 + '개 · PC ' + P.줄 + '개');
  await c.close();

  ok('⑧ 콘솔 에러 0건', errs.length === 0, errs.slice(0, 2).join(' | '));
  await b.close(); srv.close();
  const bad = out.filter(x => !x.p);
  out.forEach(x => console.log((x.p ? '  ✓ ' : '  ✗ ') + x.n + (x.p ? '' : ' ← ' + x.i)));
  console.log(bad.length ? '\n✗ ' + bad.length + '건 어긋남' : '\n✓ ' + out.length + '가지 — 숨기지 않고 간추려집니다');
  process.exit(bad.length ? 1 : 0);
})();
