/* 📱 폰 작은 글씨 13px 바닥 (판 X1217)
   사장님 말씀 (2026-12-26) 다음 할 일 「1. 폰 작은 글씨 키우기」 에 「응」.
   고객 앞에서 폰을 같이 보는데 보장분석 컨설팅 자료에 13px 아래 글씨가 79곳(「부족 · 충분」 11px · 「색 = …」 10.8px …)이었습니다.

   [1] 폰(390) 작업대(.bwk) 안 보이는 글 — 13px 아래가 0 (그림 자리는 뺍니다: 동그라미 안 숫자 · 단추 안 개수 꼬리 · ▲▼ 세모)
   [2] 결론 글씨 — 보장 점검 칸 「부족 · 충분 · 없음 · 있음」 이 13px 이상
   [3] 붙은 따라하기 띠의 걸음 이름 — 누르는 높이 44px 이상 (손가락)
   [4] 글씨를 키워도 옆으로 안 넘친다 · 화면 오류 0
   [5] PC(1280)는 그대로 — 보장 점검 칸 글씨가 폰 규칙을 안 탄다
   ⚠ 재는 것은 눈에 보이는 결과(계산된 글씨 크기)입니다 (8번). 빼는 자리는 맨 위 SKIP 한 곳에 둡니다.
   ⚠ 되돌림 — ba-work.js 의 「판 X1217」 @media 한 덩이를 빼면 [1]·[2] 가, ba-walk.js 의 line-height:44px 를 빼면 [3] 이 웁니다. */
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

const SKIP = '[data-noico],.bfw-no,.bsg-ring,button>em,.bwk-tabs em';   /* 그림 자리 — 여기 한 곳 */
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const BASE = 'http://127.0.0.1:' + srv.address().port;
  const br = await chromium.launch();
  async function open(w, h) {
    const pg = await br.newPage({ viewport: { width: w, height: h } });
    pg.on('pageerror', e => { console.log('  ✗ 화면 오류 ' + e.message); bad++; });
    await pg.route('**://**', r => (r.request().url().indexOf('127.0.0.1') >= 0 ? r.continue() : r.abort()));
    await pg.goto(BASE + '/app/ba.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForFunction(() => typeof doSample === 'function' && typeof bfwSel === 'function');
    await pg.waitForTimeout(500);
    await pg.evaluate(() => { localStorage.clear(); window.confirm = () => true; doSample(); render(); });
    await pg.waitForTimeout(1200);
    return pg;
  }
  let pg = await open(390, 844);
  console.log('[1] 폰 — 13px 아래 글씨');
  const small = await pg.evaluate((SKIP) => {
    const out = [];
    document.querySelectorAll('.bwk *').forEach(e => {
      if (!e.offsetParent || e.closest(SKIP)) return;
      const t = [].slice.call(e.childNodes).filter(n => n.nodeType === 3 && n.textContent.trim()).map(n => n.textContent.trim()).join(' ');
      if (!t) return;
      const fs = parseFloat(getComputedStyle(e).fontSize);
      if (fs < 13) out.push(fs + 'px ' + t.slice(0, 20));
    });
    return out;
  }, SKIP);
  is(small.length === 0, '13px 아래 0곳 — ' + (small.length ? small.slice(0, 6).join(' · ') : '없음'));
  console.log('[2] 결론 글씨');
  const tile = await pg.evaluate(() => [].slice.call(document.querySelectorAll('.bwk .bsg-t small')).filter(e => e.offsetParent).map(e => parseFloat(getComputedStyle(e).fontSize)));
  is(tile.length >= 4 && Math.min.apply(null, tile) >= 13, '보장 점검 「부족 · 충분」 ' + tile.length + '칸 · 가장 작은 ' + Math.min.apply(null, tile) + 'px');
  console.log('[4] 옆으로 안 넘친다');
  const ov = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  is(ov <= 0, '옆 넘침 ' + ov + 'px');
  console.log('[3] 붙은 띠 걸음 이름 — 누르는 높이');
  await pg.evaluate(() => scrollTo(0, 2400)); await pg.waitForTimeout(500);
  const th = await pg.evaluate(() => { const b = document.getElementById('bfwBand'); return { stk: b.classList.contains('stk'), h: Math.round(b.querySelector('.bfw-t').getBoundingClientRect().height) }; });
  is(th.stk && th.h >= 44, '붙음 · 이름 높이 ' + th.h + 'px');
  await pg.close();
  pg = await open(1280, 900);
  console.log('[5] PC 는 그대로');
  const pc = await pg.evaluate(() => { const e = [].slice.call(document.querySelectorAll('.bwk .bsg-t small')).find(x => x.offsetParent); return e ? parseFloat(getComputedStyle(e).fontSize) : 0; });
  const pcRule = await pg.evaluate(() => matchMedia('(max-width:640px)').matches);
  is(!pcRule && pc > 0, 'PC 보장 점검 칸 글씨 ' + pc + 'px (폰 규칙 안 탐)');
  await pg.close();
  await br.close(); srv.close();
  console.log(bad ? '✗ ' + bad + '곳이 어긋났습니다' : '✓ 폰 작은 글씨 13px 바닥');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.log('✗ ' + e.message); process.exit(1); });
