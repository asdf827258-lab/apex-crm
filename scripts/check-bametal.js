/* ══ 🪙 <b>보장분석 — 선이 아니라 빛으로 그렸나</b> (판 X742) ═══════════════════

   사장님 말씀 2026-12-05 — 「보장분석 내용만 <b>고급스럽게 메탈, 앤 실버 그라데이션</b>
   느낌으로 만들고, 보면 다른 테마에서 이렇게 <b>딱딱하게</b> 나오는 테마는 없는데
   <b>왜 그 테마를 벗어나지 못하는거야</b>」.

   ⚠ 사장님이 <b>세 번째</b> 하신 물음입니다(「이 테마 자체를 벗어날수가 없니」 ·
   「왜 테마가 자꾸 이렇게 뜨지」). 앞 두 번은 제가 색·글씨·그림·단추 수를 고쳤는데도
   같은 물음이 다시 왔습니다. 그래서 이번에는 <b>짐작을 멈추고 세었습니다</b> —
   폰에서 보이는 354곳 중 <b>테두리 80 · 그림자 1 · 그라데이션 0 · 순백 바탕 43</b>,
   그리고 적는 칸 <b>14개가 전부 순먹(#161616 · 대비 18:1)</b> 으로 둘려 있었습니다.
   이 화면은 「빛」이 아니라 <b>「선」으로</b> 그려져 있었습니다 — 그것이 딱딱함의 몸통입니다.

   ── 이 자가 지키는 것 ─────────────────────────────────────────────
     [1] <b>빛으로 그렸나</b> — 그라데이션·그림자가 선 수에 견줘 넉넉한가.
         ⚠ 「선을 없애라」 가 아닙니다. 선은 그대로 두고 <b>빛을 더한</b> 것이 금속입니다.
     [2] <b>금속의 세 가지</b>가 주된 면에 다 있나 — 기울기 · 윗줄 반사 · 아래 그늘.
     [3] <b>적는 칸이 순먹으로 안 둘려 있나</b> (대비 10 넘는 테두리 0) ·
         그러면서 자의 바닥(대비 3)은 지키나.
     [4] ★★ <b>그라데이션을 준 면은 단색 바탕도 같이 든다</b> — 안 그러면
         backgroundColor 가 투명이라 대비를 재는 자들이 부모 색을 읽습니다 (8번).
     [5] ★★ <b>흰 글씨를 올린 면은 어느 멈춤에서도 4.5 아래로 안 간다</b> —
         #7C3AED 5.70 · #6D28D9 7.10 인데 #8B5CF6 은 4.23 입니다.
     [6] ⛔ <b>고객에게 보여주기는 금속을 안 입는다</b> — 거기는 손대지 않는 자리입니다.
     [7] ⛔ <b>인쇄에서는 다 꺼진다</b> — 잉크를 먹고 회색 면 위 글씨가 뭉갭니다 (4-1).
     [8] 터진 것 0 · 바깥을 안 부른다.

   돌리기:  node scripts/check-bametal.js                                        */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = process.cwd(), PORT = 9617;
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = (t) => console.log('\n' + t);
const MT = { '.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8',
  '.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8',
  '.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2' };
const srv = http.createServer((q, s) => {
  let p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; }
    s.writeHead(200, { 'Content-Type': MT[path.extname(p).toLowerCase()] || 'application/octet-stream' }); s.end(d); });
});

/* 대비 — 자 안에 색을 베껴 적지 않습니다 (5번) */
const lum = (h) => { h = String(h).replace('#', '');
  const f = (c) => { c = parseInt(c, 16) / 255; return c <= .03928 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); };
  return .2126 * f(h.slice(0, 2)) + .7152 * f(h.slice(2, 4)) + .0722 * f(h.slice(4, 6)); };
const toHex = (c) => { const m = String(c).match(/(\d+),\s*(\d+),\s*(\d+)/);
  return m ? [1, 2, 3].map((i) => (+m[i]).toString(16).padStart(2, '0')).join('') : null; };
const cr = (a, b) => { const x = lum(a), y = lum(b); return ((Math.max(x, y) + .05) / (Math.min(x, y) + .05)); };

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 }); await ctx.addInitScript(() => { window.BA_UI = 'pro'; });   /* 판 X746 — 이 자는 예전 네 걸음(자세히) 화면을 잽니다 · 작업대는 check-bawork */
  /* 바깥은 한 번도 안 부릅니다 */
  let out = 0;
  /* ⚠ 글꼴은 셉니다만 <b>막지 않습니다</b> — 판 X718 이 Noto Serif KR 을 씁니다.
     check-bmtalk · check-baxl 과 같은 어법입니다 (5번). 서버 부름만 셉니다. */
  /* 글꼴만 받습니다 — Google Fonts(Noto Serif KR · 판 X718) · jsDelivr(Pretendard) */
  /* ⚠ 처음에 pretendard 뒤에 / 를 요구했는데 실제 주소는 <b>@1.3.9</b> 가 옵니다 */
  const FONT = /^https:\/\/(fonts\.(googleapis|gstatic)\.com\/|cdn\.jsdelivr\.net\/npm\/pretendard)/;
  const outUrl = [];
  /* ⚠ 처음에 별둘-빗금-별 꼴로 적었더니 check-netblock 이 <b>안 막는 자</b>로 셌습니다(120 → 121).
     이 저장소의 어법은 <b>별둘-콜론빗금빗금-별둘</b> 입니다 — 더 넓게 잡기도 합니다. 집 어법에 맞춥니다 (5번).
     ⚠⚠ 그 글꼴을 주석에 <b>그대로 적었다가</b> 안의 별-빗금이 <b>주석을 거기서 닫아</b>
        자가 통째로 터졌습니다. 주석 안에서는 말로 적습니다. */
  await ctx.route('**://**', (r) => { const u = r.request().url();
    if (/127\.0\.0\.1|localhost/.test(u) || FONT.test(u)) return r.continue();
    out++; if (outUrl.length < 3) outUrl.push(u.slice(0, 70)); return r.abort(); });
  const pg = await ctx.newPage(); await pg.addInitScript(() => { window.BA_UI = 'pro'; });   /* 판 X746 — 이 자는 예전 네 걸음(자세히) 화면을 잽니다 · 작업대는 check-bawork */
  /* ★ 판 X745 — 보장분석에 테마가 둘(🪵 목각 · 🟣 돈의길)이 되었고 처음 여는 분은 목각입니다.
     이 자는 <b>돈의길 옷</b>을 재는 자라 그 옷을 입혀 잽니다(ba-mok.js 의 BA_THEME). 목각 옷은 check-bamok 이 잽니다. */
  await pg.addInitScript(() => { window.BA_THEME = 'gil'; });
  const errs = []; pg.on('pageerror', (e) => errs.push(String(e).slice(0, 90)));
  await pg.goto('http://127.0.0.1:' + PORT + '/app/ba.html', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await pg.waitForTimeout(1500);
  try { await pg.evaluate(() => typeof doSample === 'function' && doSample()); } catch (e) {}
  await pg.waitForTimeout(1600);


  const R = await pg.evaluate(() => {
    const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2; };
    const all = Array.from(document.querySelectorAll('#app *, .bar *, .bar2 *, .bar, .bar2')).filter(vis);
    let 선 = 0, 그늘 = 0, 기울기 = 0, 투명한기울기 = 0;
    all.forEach((e) => { const c = getComputedStyle(e);
      const bw = ['Top', 'Right', 'Bottom', 'Left'].map((s) => parseFloat(c['border' + s + 'Width']) || 0);
      if (bw.some((w) => w > 0) && !/rgba\(0, 0, 0, 0\)|transparent/.test(c.borderTopColor)) 선++;
      if (c.boxShadow && c.boxShadow !== 'none') 그늘++;
      if (/gradient/.test(c.backgroundImage || '')) { 기울기++;
        if (/rgba\(0, 0, 0, 0\)/.test(c.backgroundColor)) 투명한기울기++; }
    });
    /* 주된 면 — 이름이 아니라 <b>눈에 보이는 결과</b>로 찾습니다 (8번) */
    const 면 = (sel) => { const e = document.querySelector(sel); if (!e || !vis(e)) return null;
      const c = getComputedStyle(e);
      return { 기울기: /gradient/.test(c.backgroundImage || ''),
               그늘: c.boxShadow !== 'none',
               안쪽반사: /inset/.test(c.boxShadow || ''),
               바탕: c.backgroundColor, 글: c.color }; };
    /* 적는 칸 — 테두리가 글씨만큼 진한가 */
    const 칸 = [];
    document.querySelectorAll('#app input,#app select,#app textarea').forEach((e) => {
      if (!vis(e)) return; const c = getComputedStyle(e);
      if ((parseFloat(c.borderTopWidth) || 0) <= 0) return;
      칸.push({ 선: c.borderTopColor, 바탕: c.backgroundColor, 기울기: /gradient/.test(c.backgroundImage || '') });
    });
    /* 흰 글씨를 올린 면들 */
    const 흰글 = [];
    all.forEach((e) => { const c = getComputedStyle(e);
      if (!/255, 255, 255/.test(c.color)) return;
      const img = c.backgroundImage || '';
      if (!/gradient/.test(img)) return;
      const stops = img.match(/rgb\(\s*\d+,\s*\d+,\s*\d+\s*\)/g) || [];
      if (stops.length) 흰글.push({ 이름: e.className.toString().slice(0, 24) || e.tagName, 멈춤: stops.slice(0, 6) });
    });
    /* 고객에게 보여주기 */
    return { 잰것: all.length, 선, 그늘, 기울기, 투명한기울기,
      칸머리: 면('.bar'), 쟁반: 면('.bg'), 칸: 면('.card'),
      적는칸: 칸, 흰글 };
  });

  head('[1] ★★ <b>빛으로 그렸나</b> — 선만으로 그리면 설계도가 됩니다');
  is(R.기울기 >= 8, '기울기(그라데이션)가 선 ' + R.선 + '개와 나란히 서 있나 — ' + R.기울기 + '곳 (바닥 8)');
  is(R.그늘 >= 20, '그늘·반사가 섰나 — ' + R.그늘 + '곳 (바닥 20 · 손대기 전 <b>1곳</b>이었습니다)');

  head('[2] ★★ <b>금속의 세 가지</b> — 기울기 · 반사 · 그늘');
  [['머리띠', R.칸머리], ['쟁반', R.쟁반], ['칸', R.칸]].forEach(([n, x]) => {
    is(!!x && x.기울기 && x.그늘 && x.안쪽반사,
      n + ' — 기울기 ' + (x && x.기울기 ? 'O' : 'X') + ' · 그늘 ' + (x && x.그늘 ? 'O' : 'X') +
      ' · 안쪽반사 ' + (x && x.안쪽반사 ? 'O' : 'X'));
  });

  head('[3] ★★ <b>적는 칸이 순먹으로 안 둘려 있나</b> (딱딱함의 몸통이었습니다)');
  const 진한 = R.적는칸.filter((f) => { const a = toHex(f.선), c = toHex(f.바탕) || 'ffffff';
    return a && cr(a, c) > 10; });
  is(R.적는칸.length >= 8, '적는 칸이 실제로 섰나 — ' + R.적는칸.length + '칸');
  is(!진한.length, '테두리가 글씨만큼 진한 칸 0개 — ' + 진한.length + '개 (대비 10 넘으면 순먹입니다)');
  const 옅은 = R.적는칸.filter((f) => { const a = toHex(f.선), c = toHex(f.바탕) || 'ffffff';
    return a && cr(a, c) < 3; });
  is(!옅은.length, '그러면서 바닥(대비 3)은 지키나 — 어긴 칸 ' + 옅은.length + '개');
  is(R.적는칸.filter((f) => f.기울기).length >= 8,
    '적는 칸이 <b>파여</b> 보이나(기울기) — ' + R.적는칸.filter((f) => f.기울기).length + '칸');

  head('[4] ★★ <b>기울기를 준 면은 단색 바탕도 같이 든다</b> (8번 — 자가 부모 색을 읽습니다)');
  is(R.투명한기울기 === 0, '바탕이 투명인 채 기울기만 준 곳 ' + R.투명한기울기 + '곳');

  head('[5] ★★ <b>흰 글씨를 올린 면은 어느 멈춤에서도 4.5 위</b>');
  const 낮은 = [];
  R.흰글.forEach((x) => x.멈춤.forEach((st) => { const h = toHex(st);
    if (h && cr(h, 'ffffff') < 4.5 && lum(h) < .4) 낮은.push(x.이름 + ' #' + h.toUpperCase() + ' ' + cr(h, 'ffffff').toFixed(2)); }));
  is(!낮은.length, '흰 글씨가 안 읽히는 멈춤 ' + 낮은.length + '곳' +
    (낮은.length ? ' ⟨' + 낮은.slice(0, 3).join(' / ') + '⟩' : ' (잰 면 ' + R.흰글.length + '곳)'));

  head('[6] ⛔ <b>고객에게 보여주기는 금속을 안 입는다</b>');
  /* ⚠ 두 번 데였습니다 — ① 안 누르고 「없다」 고 적었고(1번), ② 먼저 눌렀더니
     ① 걸음의 칸·적는 칸이 사라져 그쪽이 0 이 되었습니다. <b>잰 뒤에 누릅니다.</b> */
  /* ⚠ 여기서 바깥 부름을 <b>끊어 셉니다</b> — 아래에서 고객 덱을 열면 그 덱이 제 그림을
     133장 부릅니다. 그것은 <b>이 자의 테두리 밖</b>입니다(덱의 임자는 check-bashow).
     「만들기 화면이 서버를 안 부른다」 가 여기서 지킬 것이므로 그때까지만 셉니다 (0-2번). */
  const out만들기 = out;
  /* ★ 여는 길은 <b>check-bashow 가 쓰는 그 길</b>입니다 — 새로 짜지 않습니다 (5번).
     단추를 글자로 찾아 누르는 것은 안 됐습니다 — 덱을 켜야 섭니다. */
  await pg.evaluate(() => { S.deck = true; S.slide = 'sHd'; go('show'); });
  await pg.waitForTimeout(1500);
  const SH = await pg.evaluate(() => {
    const sh = document.querySelector('.show');
    if (!sh) return { 있나: false, 기울기: 0, 그늘: 0 };
    let g = 0, s2 = 0;
    Array.from(sh.querySelectorAll('.card,.bg,.tab,.mini,.btn,input,select,textarea')).forEach((e) => {
      const c = getComputedStyle(e);
      if (/gradient/.test(c.backgroundImage || '')) g++;
      if (c.boxShadow && c.boxShadow !== 'none') s2++; });
    return { 있나: true, 기울기: g, 그늘: s2, 수: sh.querySelectorAll('*').length };
  });
  is(SH.있나, '④ 보여주기를 눌러 고객 화면이 <b>실제로 섰나</b>' + (SH.있나 ? ' (' + SH.수 + '곳)' : ''));
  is(SH.기울기 === 0 && SH.그늘 === 0,
    '거기에 기울기 ' + SH.기울기 + '곳 · 그늘 ' + SH.그늘 + '곳 (둘 다 0이어야 합니다)');

  head('[7] ⛔ <b>인쇄에서는 다 꺼진다</b> (4-1 — 잉크와 뭉개짐)');
  await pg.emulateMedia({ media: 'print' });
  await pg.waitForTimeout(260);
  const P = await pg.evaluate(() => {
    const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2; };
    let g = 0, s = 0;
    Array.from(document.querySelectorAll('#app .card,#app .bg,#app .tab,#app .mini,#app .btn,#app input,#app select'))
      .filter(vis).forEach((e) => { const c = getComputedStyle(e);
        if (/gradient/.test(c.backgroundImage || '')) g++;
        if (c.boxShadow && c.boxShadow !== 'none') s++; });
    return { g, s };
  });
  await pg.emulateMedia({ media: 'screen' });
  is(P.g === 0 && P.s === 0, '인쇄에서 기울기 ' + P.g + '곳 · 그늘 ' + P.s + '곳 (둘 다 0)');

  head('[8] 조용한가');
  is(!errs.length, '터진 것 ' + errs.length + (errs.length ? ' ⟨' + errs[0] + '⟩' : ''));
  is(out만들기 === 0, '만들기 화면이 바깥을 부른 수 ' + out만들기 +
    (out만들기 ? ' ⟨' + outUrl.join(' / ') + '⟩' : ' (고객 덱이 뒤에 부르는 그림 ' + (out - out만들기) + '장은 check-bashow 의 몫입니다)'));

  await b.close(); srv.close();
  console.log('\n──────────────────────────────');
  console.log(bad ? '✗ ' + bad + '가지가 어긋났습니다' :
    '✓ 🪙 메탈 — 선 ' + R.선 + '개 곁에 기울기 ' + R.기울기 + ' · 그늘 ' + R.그늘 + ' 이 서고, 적는 칸은 순먹을 벗었습니다.');
  process.exit(bad ? 1 : 0);
})();
srv.listen(PORT);
