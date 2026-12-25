/* 📱 따라하기 띠 — 폰에서 붙으면 한 줄 (판 X1212)
   사장님 말씀 (2026-12-26) 「따라하기 띠 폰에서 한줄로 줄여줘」 — 내려서 띠가 위에 붙으면 폰 화면 위쪽 1/4 을
   가렸습니다(걸음 이름 + 단추 셋이 두 줄 · 약 150px). 붙었을 때만 「걸음 이름 + 첫 단추 하나」 한 줄로 섭니다.
   ⛔ 접고 펴는 단추는 만들지 않습니다 — 판 X773 「접는 칸 없이」 (check-bfw [7]). 이름을 누르면 띠가 처음 자리로 돌아가
   설명 · 단추가 다 보입니다. 이 자는 <b>눈에 보이는 결과</b>(높이 · 보이는 단추 수 · 한 줄인가)로 잽니다 (8번).

   [1] 폰(390) — 내려서 붙으면 띠 높이 76px 안 · 보이는 단추 하나 · 걸음 이름이 한 줄
   [2] 그 한 단추가 그 걸음의 <b>첫 보라 단추</b>(⑤ 는 「고객에게 보여주기」) — 누르면 진짜 그 일이 된다(함수가 있다)
   [3] 걸음을 바꿔 봐도(②) 한 줄 · 단추 하나
   [4] 걸음 이름을 누르면 띠가 처음 자리로 — 안 붙고, 설명 글과 단추가 다 선다
   [5] 맨 위(안 붙음)에서는 폰도 예전 그대로 — 설명 · 단추 셋
   [6] PC(1280) 붙은 띠는 예전 그대로 — 단추 셋
   ⚠ 되돌림 — ba-walk.js 의 「판 X1212」 @media 한 덩이를 빼면 [1]·[3] 이 웁니다.                         */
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
    await pg.waitForFunction(() => typeof doSample === 'function' && typeof bfwSel === 'function');
    await pg.waitForTimeout(500);
    await pg.evaluate(() => { localStorage.clear(); window.confirm = () => true; doSample(); render(); });
    await pg.waitForTimeout(1200);
    return pg;
  }
  const look = pg => pg.evaluate(() => {
    const b = document.getElementById('bfwBand'), t = b.querySelector('.bfw-t'), say = b.querySelector('.bfw-say');
    const vis = [].slice.call(b.querySelectorAll('.bfw-acts > *')).filter(e => getComputedStyle(e).display !== 'none' && e.getBoundingClientRect().width > 0);
    const lh = parseFloat(getComputedStyle(t).lineHeight) || (parseFloat(getComputedStyle(t).fontSize) * 1.4);
    return { stk: b.classList.contains('stk'), h: Math.round(b.getBoundingClientRect().height), n: vis.length,
      first: vis[0] ? vis[0].textContent.trim() : '', fn: vis[0] ? (vis[0].getAttribute('onclick') || '') : '',
      oneLine: t.getBoundingClientRect().height <= lh * 1.6, say: say ? getComputedStyle(say).display !== 'none' : false };
  });
  const down = async (pg, y) => { await pg.evaluate(y => scrollTo(0, y), y); await pg.waitForTimeout(500); };

  let pg = await open(390, 844);
  console.log('[5] 폰 맨 위 — 예전 그대로');
  let a = await look(pg);
  is(!a.stk && a.say && a.n >= 3, '안 붙음 · 설명 글 · 단추 ' + a.n + '개');
  console.log('[1] 폰 — 붙으면 한 줄');
  await down(pg, 2400); a = await look(pg);
  is(a.stk, '내려서 띠가 붙었다');
  is(a.h <= 76, '띠 높이 76px 안 — ' + a.h + 'px');
  is(a.n === 1, '보이는 단추 하나 — ' + a.n + '개');
  is(a.oneLine, '걸음 이름이 한 줄');
  console.log('[2] 그 한 단추');
  is(/보여주기/.test(a.first), '⑤ 의 첫 보라 단추 「고객에게 보여주기」 — ' + a.first);
  const fname = (a.fn.match(/^([A-Za-z_$][\w$]*)\(/) || [])[1];
  is(fname && await pg.evaluate(f => typeof window[f] === 'function', fname), '누르면 부르는 함수가 있다 — ' + a.fn);
  console.log('[3] ② 로 바꿔 봐도');
  await pg.evaluate(() => bfwSel(2)); await pg.waitForTimeout(300); await down(pg, 1800); a = await look(pg);
  is(a.stk && a.n === 1 && a.oneLine && a.h <= 76, '한 줄 · 단추 하나 (' + a.h + 'px · ' + a.first + ')');
  console.log('[4] 이름을 누르면 처음 자리로');
  await pg.evaluate(() => document.querySelector('#bfwBand .bfw-t').click()); await pg.waitForTimeout(1300);
  a = await look(pg);
  is(!a.stk && a.say && a.n >= 2, '안 붙음 · 설명 글 · 단추 ' + a.n + '개');
  await pg.close();

  pg = await open(1280, 900);
  console.log('[6] PC 붙은 띠 — 예전 그대로');
  await down(pg, 1500); a = await look(pg);
  is(a.stk && a.n >= 3, '붙음 · 단추 ' + a.n + '개');
  await pg.close();

  await br.close(); srv.close();
  console.log(bad ? '✗ ' + bad + '곳이 어긋났습니다' : '✓ 폰에서 붙은 따라하기 띠는 한 줄');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.log('✗ ' + e.message); process.exit(1); });
