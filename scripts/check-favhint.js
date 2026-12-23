#!/usr/bin/env node
/* =====================================================================
 * check-favhint.js — 판 X1139 · ⭐ <b>안내가 가리키는 곳에 정말 ☆ 가 있나</b>
 *
 * 사장님 말씀 (2026-12-23) 「안내 칩 고치기」.
 *
 * 즐겨찾기 띠가 비면 안내 한 줄이 섭니다 — 「☆ 를 누르면 여기 위에 늘 떠 있습니다」.
 * 그 안내가 <b>없는 곳을 가리키고 있었습니다.</b> 새 메뉴(navSlim)에서는 메뉴 목록이
 * 🧰 도구 화면 한 곳으로 옮겨 가 ☰ 서랍에는 ☆ 가 <b>0개</b>인데, 안내는 「☰ 메뉴에서」
 * 라고 말했습니다. 그대로 따라가면 ☆ 를 못 찾습니다 (1번 — 지어내지 않는다).
 *
 * ⚠ <b>여태 아무 자도 이 자리를 못 봤습니다.</b> navSlim() 은 navigator.webdriver 면
 *   false 를 돌려줍니다 — 브라우저로 도는 자는 모두 <b>옛 메뉴</b>만 보고, 사장님이
 *   실제로 쓰시는 새 메뉴는 한 번도 열리지 않았습니다. 이 자는 webdriver 를 숨겨
 *   <b>두 메뉴를 다</b> 엽니다.
 *
 * ★ <b>무엇을 지키는가</b> — 글자가 아니라 <b>따라가 본 결과</b>로 잽니다 (8번)
 *   ① 즐겨찾기가 비면 안내가 선다 (있으면 안 선다)
 *   ② 안내가 <b>이름 댄 곳에 ☆ 가 있다</b> — 그 길로 가서 세어 봅니다
 *   ③ ☆ 를 한 번 누르면 띠에 딱지가 서고 <b>안내가 사라진다</b>
 *   ④ 두 메뉴(새 navSlim · 옛 메뉴) <b>둘 다</b> 그렇다
 *   ⑤ 콘솔 에러 0건
 * ===================================================================== */
'use strict';
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml' };
const GS = fs.readFileSync(path.join(__dirname, 'check-gone.js'), 'utf8');
const g0 = GS.indexOf('const NM = ['), g1 = GS.indexOf('\n};\n', GS.indexOf('const SEED = ('));
const { NM, DB, SEED } = new Function(GS.slice(g0, g1 + 3) + '\nreturn { NM, DB, SEED };')();

const out = [];
const ok = (n, p, i) => out.push({ n, p: !!p, i: i == null ? '' : String(i) });
const CHIP = '.tn-fnone';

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

  /* slim=true 면 사장님이 보시는 새 메뉴, false 면 옛 메뉴 */
  const run = async (slim, tag) => {
    const c = await b.newContext({ viewport: { width: 1280, height: 1000 }, deviceScaleFactor: 1 });
    /* ★ webdriver 를 숨깁니다 — 안 숨기면 navSlim() 이 늘 false 라 새 메뉴를 못 봅니다 */
    await c.addInitScript(() => { try { Object.defineProperty(navigator, 'webdriver', { get: () => false, configurable: true }); } catch (e) { } });
    if (!slim) await c.addInitScript(() => { try { localStorage.setItem('apex_nav_old', '1'); } catch (e) { } });
    await c.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
    const pg = await c.newPage();
    pg.on('pageerror', e => errs.push(tag + ': ' + String(e).slice(0, 80)));
    await pg.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForFunction(() => typeof window.go === 'function', { timeout: 180000 });
    await pg.waitForTimeout(2600);
    await pg.evaluate(SEED, { NM, DB }); await pg.waitForTimeout(1400);
    try { await pg.evaluate(() => osGuideClose && osGuideClose()); } catch (e) { }
    await pg.evaluate(() => go('home')); await pg.waitForTimeout(2200);

    const A = await pg.evaluate(S => {
      const e = document.querySelector(S);
      return { slim: (typeof navSlim === 'function') ? !!navSlim() : null,
        보임: !!(e && e.offsetParent), 글: (e && e.innerText || '').replace(/\s+/g, ' ').trim(),
        딱지: [...document.querySelectorAll('.tn-fi')].filter(x => x.offsetParent).length };
    }, CHIP);
    ok(tag + ' ① 즐겨찾기가 비면 안내가 선다', A.보임 && A.딱지 === 0, '딱지 ' + A.딱지 + '개 · navSlim ' + A.slim);
    ok(tag + '   메뉴 갈래가 뜻대로 섰다 (webdriver 를 숨겨 새 메뉴도 열립니다)', A.slim === slim, '바란 것 ' + slim + ' · 실제 ' + A.slim);

    /* ② 안내가 이름 댄 곳으로 <b>실제로 갑니다</b> — 글에서 길을 읽습니다 */
    const 말 = A.글;
    const 길 = /🧰\s*도구/.test(말) ? 'tools' : (/☰\s*메뉴/.test(말) ? 'burger' : '');
    ok(tag + ' ②a 안내가 갈 곳을 이름 댄다 (🧰 도구 · ☰ 메뉴 중 하나)', !!길, '「' + 말 + '」');
    let 별 = -1;
    if (길 === 'tools') {
      /* 아래 칸 「🧰 도구」 — 안내가 가리킨 그대로 누릅니다 */
      await pg.evaluate(() => {
        const tx = e => (e.innerText || '').replace(/\s+/g, ' ').trim();
        const e = [...document.querySelectorAll('button,a,[onclick]')].filter(x => x.offsetParent && /도구/.test(tx(x)) && tx(x).length <= 8)[0];
        if (e) e.click();
      });
      await pg.waitForTimeout(2200);
      /* 안내가 「묶음을 열고」 라 하면 그대로 묶음 하나를 엽니다 — 말에 없는 걸음은 걷지 않습니다 */
      if (/묶음을 열/.test(말)) await pg.evaluate(() => {
        const h = document.querySelector('#tlpBody .tlp-g>button,#tlpBody .tlp-gh,#tlpBody summary,#tlpBody [onclick*="tlpTog"]');
        if (h) h.click();
      });
    } else if (길 === 'burger') {
      await pg.evaluate(() => { const e = document.querySelector('.tn-burger'); if (e) e.click(); });
    }
    await pg.waitForTimeout(2400);
    if (길) {
      별 = await pg.evaluate(() => [...document.querySelectorAll('button,a,[onclick],span,[role=button]')]
        .filter(e => e.offsetParent && /^[☆★]$/.test((e.innerText || '').trim())).length);
      ok(tag + ' ②b <b>그곳에 ☆ 가 있다</b> (말대로 따라가 세어 봤습니다)', 별 > 0, '☆ ' + 별 + '개 — 「' + 말 + '」');
    }

    /* ③ ☆ 를 누르면 딱지가 서고 안내가 사라진다 */
    if (별 > 0) {
      await pg.evaluate(() => {
        const e = [...document.querySelectorAll('button,a,[onclick],span,[role=button]')]
          .filter(x => x.offsetParent && /^[☆★]$/.test((x.innerText || '').trim()))[0];
        if (e) e.click();
      });
      await pg.waitForTimeout(1200);
      await pg.evaluate(() => go('home')); await pg.waitForTimeout(2000);
      const C = await pg.evaluate(S => ({ 칩: !!(document.querySelector(S) || {}).offsetParent,
        딱지: [...document.querySelectorAll('.tn-fi')].filter(x => x.offsetParent).length }), CHIP);
      ok(tag + ' ③ ☆ 를 누르면 띠에 딱지가 서고 안내가 사라진다', C.딱지 >= 1 && !C.칩,
        '딱지 ' + C.딱지 + '개 · 안내 ' + (C.칩 ? '아직 보임' : '사라짐'));
    }
    await c.close();
  };

  await run(true, '새 메뉴');
  await run(false, '옛 메뉴');
  ok('⑤ 콘솔 에러 0건', errs.length === 0, errs.slice(0, 2).join(' | '));

  await b.close(); srv.close();
  const bad = out.filter(x => !x.p);
  out.forEach(x => console.log((x.p ? '  ✓ ' : '  ✗ ') + x.n + (x.p ? '' : ' ← ' + x.i)));
  console.log(bad.length ? '\n✗ ' + bad.length + '건 어긋남 — 안내가 없는 곳을 가리킵니다'
                         : '\n✓ ' + out.length + '가지 — 안내대로 따라가면 ☆ 가 있습니다');
  process.exit(bad.length ? 1 : 0);
})();
