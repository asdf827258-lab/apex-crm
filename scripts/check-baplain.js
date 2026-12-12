/* 🧼 보장 전·후 작업대 — 토스 한 벌 (판 X826)
   사장님 말씀 2026-12-11 「너무 테마가 복잡해서 어렵다」 → 고르신 3번
     「카드 테두리 · 색 띠 · 아이콘 장식을 줄이고, 흰 바탕에 파랑 하나만 쓰는 토스 테마 한 가지로」

   [1] 위 띠 — 파랑 그라데이션 대신 흰 띠
   [2] 카드 · 계약 줄 — 왼쪽 색 띠 0 · 칸 이름 앞 파란 막대 0 · 계약 줄 바탕은 흰색
   [3] 색은 둘 — 작업대 안 강조 글자 · 칸 색이 <b>강조색 하나</b> · 빨강(#E03131) 과 회색 · 검정뿐 (초록 · 주황 0)
       ★ 판 X832 — 사장님 말씀 (2026-12-12) 「시그널플래너 … 글씨, 테마 등은 그대로 복사해서」 → 강조색 하나가 파랑(#1A56DB)에서
         <b>보라(#5025FF · 시그널플래너 화면에서 재어 온 값)</b>로 바뀌었습니다. 「하나 + 빨강」 규칙은 그대로 —
         파랑이 한 자리라도 남으면 두 색이 섞인 것이라 이제 그것도 울립니다.
         다만 같은 날 「전은 빨간색, 후는 파란색」 — 전 · 후 판 안의 「바꾸면」 쪽만 파랑을 받습니다.
   [4] 뜻은 글자로 남는다 — 해지 · 없어짐 · 줄어듦 낱말이 그대로 선다 (색만으로 나르지 않음)
   [5] 옷은 한 벌 — 🎨 테마 단추 없음 · 예전에 돈의길을 골라 두어도 목각
   [6] 고객에게 보여주기(.show)는 손대지 않았다 — 제 파랑(#3182F6) 그대로
   [7] 누르는 것은 그대로 44px 이상

   ⚠ 바깥은 막습니다 (7번).
   ⚠ 되돌림 — 각 줄은 그 고침을 일부러 되돌려 울리는 것을 손으로 확인했습니다 (8번).                */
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
const head = (t) => console.log('\n' + t);

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const PORT = srv.address().port, BASE = 'http://127.0.0.1:' + PORT;
  const br = await chromium.launch({ args: ['--no-sandbox'] });
  const ctx = await br.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.route('**://**', r => r.request().url().indexOf(BASE) === 0 ? r.continue() : r.abort());
  const errs = [];
  const pg = await ctx.newPage();
  pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  pg.on('dialog', d => d.accept());
  await pg.goto(BASE + '/app/ba.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForFunction(() => typeof doSample === 'function' && typeof bwkOn === 'function', null, { timeout: 60000 });
  await pg.evaluate(() => { localStorage.clear(); window.confirm = () => true; doSample(); S.before.forEach(p => { p.act = 'keep'; });
    setAct(1, 'cancel'); const e = S.before[2]; e.act = 'endo'; e.cov2 = {}; save(); render(); window.scrollTo(0, 0); });
  await pg.waitForTimeout(300);

  const R = await pg.evaluate(() => {
    const cs = (e) => getComputedStyle(e);
    const on = document.body.classList.contains('bwk-on');
    const bar = cs(document.querySelector('.bar'));
    const cards = [].slice.call(document.querySelectorAll('.bwk .card'));
    const stripe = cards.filter(c => { const b = getComputedStyle(c, '::before'); return b.display !== 'none' && b.content !== 'none' && parseFloat(b.width) > 2; }).length;
    const labs = [].slice.call(document.querySelectorAll('.bwk .f label')).filter(l => parseFloat(cs(l).borderLeftWidth) > 0).length;
    const rows = [].slice.call(document.querySelectorAll('.bwk-row'));
    const rowBad = rows.filter(r => parseFloat(cs(r).borderLeftWidth) > 1 || cs(r).backgroundColor !== 'rgb(255, 255, 255)').map(r => r.className);
    /* 작업대 안 보이는 모든 칸의 글자색 · 바탕색 — 채도가 있는 색만 모아 */
    const sat = (c) => { const m = c.match(/rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?/); if (!m) return null; if (m[4] !== undefined && +m[4] < 0.05) return null;
      const r = +m[1], g = +m[2], b = +m[3], mx = Math.max(r, g, b), mn = Math.min(r, g, b); if (mx - mn < 40) return null;
      const h = mx === r ? (60 * ((g - b) / (mx - mn)) + 360) % 360 : mx === g ? 60 * ((b - r) / (mx - mn)) + 120 : 60 * ((r - g) / (mx - mn)) + 240; return Math.round(h); };
    const zone = [].slice.call(document.querySelectorAll('.bwk-main *, .bwk-rt *, .bwk-gd *, .bct-box *'));
    const off = {};
    zone.forEach(e => { const r = e.getBoundingClientRect(); if (!r.width || !r.height) return; if (e.closest('.bmk-cmp')) return;   /* 전·후 한눈에 표는 목각(ba-mok) 제 옷 */
      const q = cs(e); [['c', q.color], ['b', q.backgroundColor], ['l', q.borderLeftColor]].forEach(([k, v]) => {
        if (k === 'l' && !(parseFloat(q.borderLeftWidth) > 0)) return;
        if (k === 'c' && !(e.childNodes.length && [].some.call(e.childNodes, n => n.nodeType === 3 && n.textContent.trim()))) return;
        const h = sat(v); if (h === null) return;
        const one = h >= 245 && h <= 262, red = h <= 10 || h >= 345;   /* 판 X832 — 강조색 하나 = 보라 #5025FF(252°) · #3D12E6(252°) */
        /* 판 X832 — 사장님 말씀 「너무 통일된 색상보다는 전은 빨간색, 후는 파란색」: 전 · 후 판(.bsg) · 좌우 칸 이름표 · 남는 계약 칸에서만 파랑(후)을 받습니다.
           그 밖(단추 · 탭 · 칸 번호)에 파랑이 서면 여전히 울립니다 — 옷이 두 벌로 섞인 것이니까요 */
        const after = h >= 200 && h <= 235 && !!e.closest('.bsg, .bsg-keep, .colh');
        if (!one && !red && !after) { const t = (e.className || e.tagName) + ':' + k + ':' + v; off[t] = (off[t] || 0) + 1; } }); });
    const words = document.querySelector('.bwk-main').innerText;
    const seg = [].map.call(document.querySelectorAll('.bwk-seg button'), b => Math.round(b.getBoundingClientRect().height));
    return { on, barBg: bar.backgroundImage + '|' + bar.backgroundColor, stripe, nCards: cards.length, labs, rowBad, nRows: rows.length, off: Object.keys(off),
      words: { cut: /해지 — 바꾼 뒤에서 빠집니다/.test(words), gone: /없어짐/.test(words), endo: /배서/.test(words) }, segMin: Math.min.apply(null, seg) };
  });

  head('[1] 위 띠 — 흰 띠 한 줄');
  is(R.on, '작업대가 섰다 (body.bwk-on)');
  is(/none\|rgb\(255, 255, 255\)/.test(R.barBg), '위 띠가 그라데이션 없는 흰색 — ' + R.barBg);

  head('[2] 카드 · 계약 줄 — 색 띠 0');
  is(R.nCards >= 1 && R.stripe === 0, '카드 왼쪽 색 띠 0 (카드 ' + R.nCards + '장 중 ' + R.stripe + ')');
  is(R.labs === 0, '칸 이름 앞 파란 막대 0 — ' + R.labs);
  is(R.nRows >= 4 && !R.rowBad.length, '계약 줄 — 6px 색 띠 · 칸 바탕색 없이 흰 줄 ' + (R.rowBad.length ? '⟨' + R.rowBad.join(' / ') + '⟩' : '(' + R.nRows + '줄)'));

  head('[3] 색은 둘 — 보라 하나 · 빨강');
  if (R.off.length) R.off.slice(0, 6).forEach(x => console.log('      · ' + x));
  is(R.off.length === 0, '★ 작업대 안 색 = 보라 하나 · 빨강 (+ 회색 · 검정) 뿐 — 다른 색 ' + R.off.length + '자리');

  head('[4] 뜻은 글자로');
  is(R.words.cut && R.words.gone && R.words.endo, '해지 · 배서 · 없어짐 낱말이 그대로 선다 — 색만으로 나르지 않는다');

  head('[5] 옷은 한 벌');
  const t5 = await pg.evaluate(() => ({ btn: !!document.getElementById('bmkThemeBtn'),
    menu: [].some.call(document.querySelectorAll('#bwkRail [onclick]'), b => /bmkThemeToggle/.test(b.getAttribute('onclick'))) }));
  is(!t5.btn && !t5.menu, '🎨 테마 단추가 위 띠에도 · 메뉴(더 보기 포함)에도 없다');
  await pg.evaluate(() => localStorage.setItem('ba_theme_v1', 'gil'));
  await pg.reload({ waitUntil: 'domcontentloaded' }); await pg.waitForTimeout(500);
  is(await pg.evaluate(() => document.documentElement.classList.contains('bmk')), '예전에 돈의길을 골라 둔 기기도 목각으로 연다');

  head('[6] 고객에게 보여주기는 그대로');
  const t6 = await pg.evaluate(() => { const d = document.createElement('div'); d.className = 'show'; document.body.appendChild(d);
    const v = getComputedStyle(d).getPropertyValue('--e-ora').trim().toUpperCase(); d.remove(); return v; });
  is(t6 === '#3182F6', '고객 화면(.show)은 제 파랑 그대로 — ' + t6);

  head('[7] 누르는 것');
  is(R.segMin >= 44, '유지 · 배서 · 해지 단추 44px 이상 — ' + R.segMin + 'px');

  head('[8] 터진 것');
  if (errs.length) errs.slice(0, 4).forEach(e => console.log('      · ' + e));
  is(errs.length === 0, '터진 것 0');

  await br.close(); srv.close();
  console.log(bad ? ('\n✗ ' + bad + '가지가 어긋났습니다') : '\n✓ 옷 한 벌 — 흰 바탕 · 보라 하나 (빨강은 해지 · 빠짐에만)');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
