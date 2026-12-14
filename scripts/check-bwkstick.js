/* 📌 전·후 만들기 — 왼쪽을 길게 내려도 오른쪽 줄(🧰 메뉴 → 🧭 → 결과)이 따라오나 (판 X885)

   사장님 말씀 2026-12-14 「오른쪽 메뉴 부터 하단 메뉴는 드래그해서 내리더라도 따라오도록 만들어」.

   계약 · 담보를 적는 왼쪽 칸은 4,000px 넘게 길어지는데, 오른쪽 줄은 화면 높이만 하여
   조금만 내려도 🧰 메뉴와 결과가 위로 사라졌습니다. 다시 올라가야 눌렀습니다.

   [1] 넓은 화면(1400×900) — 왼쪽 칸 한가운데까지 내려도 오른쪽 줄 <b>윗변이 위 띠 바로 밑</b>에 있고,
       🧰 메뉴가 화면 안에 보인다. 아랫변도 화면 밖으로 안 나간다.
   [2] 오른쪽 줄이 화면보다 길어도 <b>맨 아래(결과 · 💾 담기)까지 닿는다</b> — 그 줄 안에서 끝까지 내리면
       결과 칸 아랫변이 보인다 (잘려서 못 닿으면 따라와도 소용없습니다).
   [3] 맨 아래 「전·후 한눈에」 표로 넘어가 오른쪽 줄이 끝나면, 아래 결과 띠(bwk-dock)가 대신 선다
       — 어디서든 결과가 눈에 있습니다. 오른쪽 줄 아래에 숫자가 잘려 있을 때도 띠가 서고,
       줄 안에서 숫자가 보이면 띠는 안 섭니다 [2-2].
   [4] 폰(390px) — 오른쪽 줄이 따로 붙박이지 않는다(위아래로 쌓임) · 옆으로 안 넘친다
   [5] 인쇄 — 오른쪽 줄에 높이 제한이 안 걸린다(종이에서 안 잘림)
   [6] 터진 것 0

   ⚠ 걸개는 클래스 이름이 아니라 <b>눈에 보이는 자리</b>(화면 위치)로 잽니다 (8번).
   ⚠ 견본 자료(홍길동) — 앱이 스스로 넣는 자리입니다. 실제 고객 이름이 아닙니다.
   ⚠ 되돌림 — ba-work.js 의 sticky 한 줄을 지워 [1] [2] 가 우는 것을 손으로 확인했습니다 (8번). */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const SIDE = '.bwk-side', RAIL = '#bwkRail', RES = '#bwkRes', PREM = '.bwk-prem', GRID = '.bwk-grid', DOCK = '.bwk-dock';   /* 걸개는 여기 한 곳 */
const srv = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (p.indexOf(ROOT) !== 0) { s.writeHead(403); s.end(''); return; }
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; } s.writeHead(200, { 'Content-Type': /\.js$/.test(p) ? 'text/javascript; charset=utf-8' : 'text/html; charset=utf-8' }); s.end(d); });
});
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = (t) => console.log('\n' + t);

srv.listen(0, async () => {
  const b = await chromium.launch();
  const errs = [];
  const open = async (w, h) => {
    const pg = await b.newPage({ viewport: { width: w, height: h } });
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { window.BA_STEP_DEFAULT = 0; });
    await pg.route('**://**', r => /^https?:\/\/127\.0\.0\.1/.test(r.request().url()) ? r.continue() : r.abort());
    await pg.goto('http://127.0.0.1:' + srv.address().port + '/app/ba.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForTimeout(700);
    await pg.evaluate(() => { localStorage.clear(); doSample(); go('edit'); render(); });
    await pg.waitForTimeout(500);
    return pg;
  };
  const rect = (pg, sel) => pg.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { t: Math.round(r.top), b: Math.round(r.bottom), w: Math.round(r.width), h: Math.round(r.height) }; }, sel);
  try {
    /* ── [1] [2] [3] 넓은 화면 ── */
    head('[1] 넓은 화면 — 왼쪽 한가운데까지 내려도 오른쪽 줄이 따라오나');
    const pg = await open(1400, 900);
    const g = await pg.evaluate(s => { const e = document.querySelector(s); const r = e.getBoundingClientRect(); return { top: r.top + scrollY, h: r.height }; }, GRID);
    const barh = await pg.evaluate(() => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--barh')) || 0);
    is(g.h > 2500, '왼쪽 칸이 충분히 길다(견본) — ' + Math.round(g.h) + 'px');
    for (const f of [0.35, 0.6]) {
      const y = Math.round(g.top + g.h * f - 450);
      await pg.evaluate(y => window.scrollTo(0, y), y); await pg.waitForTimeout(250);
      const s = await rect(pg, SIDE), r = await rect(pg, RAIL);
      const sy = await pg.evaluate(() => Math.round(scrollY));
      is(sy > 1000, '  (실제로 ' + sy + 'px 내려왔다)');
      is(s && s.t >= barh - 2 && s.t <= barh + 40, '오른쪽 줄 윗변이 위 띠 바로 밑 — ' + (s && s.t) + 'px (위 띠 ' + barh + 'px)');
      is(r && r.t >= barh - 2 && r.t < 400 && r.b > 0, '🧰 메뉴가 화면 안에 보인다 — 윗변 ' + (r && r.t) + 'px');
      is(s && s.b <= 900 + 1, '오른쪽 줄 아랫변이 화면 밖으로 안 나간다 — ' + (s && s.b) + 'px');
    }
    head('[2] 오른쪽 줄 맨 아래(결과)까지 닿나');
    await pg.evaluate(s => { const e = document.querySelector(s); e.scrollTop = e.scrollHeight; }, SIDE);
    await pg.waitForTimeout(250);
    const s2 = await rect(pg, SIDE), res = await rect(pg, RES);
    is(res && s2 && res.b <= s2.b + 2 && res.b > s2.t, '그 줄 안에서 끝까지 내리면 결과 칸 아랫변이 보인다 — 결과 ' + (res && res.b) + 'px · 줄 ' + (s2 && s2.b) + 'px');

    head('[2-2] 결과 숫자가 오른쪽 줄 아래에 잘려 안 보이면 결과 띠 · 보이면 띠 없음');
    const dk = () => pg.evaluate(s => { const e = document.querySelector(s); return e ? getComputedStyle(e).display : 'none'; }, DOCK);
    await pg.evaluate(s => { document.querySelector(s).scrollTop = 0; }, SIDE);
    await pg.evaluate(y => window.scrollTo(0, y), Math.round(g.top + g.h * 0.5 - 450)); await pg.waitForTimeout(400);
    const pv = await pg.evaluate((a) => { const s = document.querySelector(a[0]).getBoundingClientRect(), p = document.querySelector(a[1] + ' ' + a[2]).getBoundingClientRect(); return p.bottom > s.bottom - 1 || p.top < s.top; }, [SIDE, RES, PREM]);
    if (pv) is((await dk()) !== 'none', '숫자 줄이 줄 아래로 잘린 채 내려오면 아래 결과 띠가 선다');
    await pg.evaluate((a) => { const s = document.querySelector(a[0]), p = document.querySelector(a[1] + ' ' + a[2]); s.scrollTop += p.getBoundingClientRect().top - s.getBoundingClientRect().top - 120; }, [SIDE, RES, PREM]);
    await pg.waitForTimeout(400);
    is((await dk()) === 'none', '오른쪽 줄 안에서 숫자 줄이 보이면 아래 띠는 안 선다(같은 숫자를 두 번 안 세움)');

    head('[3] 맨 아래 「전·후 한눈에」 로 넘어가면 결과 띠가 대신 서나');
    await pg.evaluate(s => { const e = document.querySelector(s); e.scrollTop = 0; }, SIDE);
    await pg.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await pg.waitForTimeout(400);
    const d = await pg.evaluate(s => { const e = document.querySelector(s); return e ? getComputedStyle(e).display : 'none'; }, DOCK);
    const s3 = await rect(pg, SIDE);
    is(s3 && s3.b < 0, '오른쪽 줄은 제 칸이 끝나 위로 지나갔다 — 아랫변 ' + (s3 && s3.b) + 'px');
    is(d !== 'none', '아래 결과 띠가 섰다 — display ' + d);

    head('[5] 인쇄 — 오른쪽 줄에 높이 제한이 안 걸리나');
    await pg.emulateMedia({ media: 'print' });
    const pr = await pg.evaluate(s => { const cs = getComputedStyle(document.querySelector(s)); return { pos: cs.position, mh: cs.maxHeight, ov: cs.overflowY }; }, SIDE);
    is(pr.pos !== 'sticky' && pr.mh === 'none' && pr.ov === 'visible', '인쇄에서는 붙박이 · 높이 제한 · 안쪽 스크롤이 없다 — ' + JSON.stringify(pr));
    await pg.close();

    /* ── [4] 폰 ── */
    head('[4] 폰(390px) — 오른쪽 줄이 따로 붙박이지 않나');
    const ph = await open(390, 844);
    const pinfo = await ph.evaluate(s => { const e = document.querySelector(s); const cs = getComputedStyle(e); return { d: cs.display, pos: cs.position, mh: cs.maxHeight, sw: document.documentElement.scrollWidth }; }, SIDE);
    is(pinfo.pos !== 'sticky' && pinfo.mh === 'none', '폰에서는 붙박이 · 높이 제한이 없다 — ' + JSON.stringify(pinfo));
    is(pinfo.sw <= 392, '옆으로 안 넘친다 — 폭 ' + pinfo.sw + 'px');
    await ph.close();

    head('[6] 터진 것');
    is(errs.length === 0, '페이지 오류 0' + (errs.length ? ' — ' + errs.slice(0, 3).join(' | ') : ''));
  } catch (e) { is(false, '점검이 돌다 멈췄습니다 — ' + String(e).slice(0, 200)); }
  await b.close(); srv.close();
  console.log(bad ? '\n✗ ' + bad + '개 어긋남' : '\n✓ 오른쪽 줄이 따라옵니다');
  process.exit(bad ? 1 : 0);
});
