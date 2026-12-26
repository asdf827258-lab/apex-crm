/* ═══ 🧮 한 번 열 때 서버에서 몇 바이트 받나 (판 X1219) ═══════════════════

   사장님 규칙 CLAUDE.md 7번 — 「서버를 아껴 쓴다」. 전에 무료 한도를 세 배로
   넘겨 로그인까지 막힌 적이 있습니다.

   여태 재던 것은 <b>「표를 몇 번 읽나」</b> 뿐이었습니다. 그런데 요금을 깎는 것은
   횟수가 아니라 <b>바이트</b>입니다 — 한 번 읽어도 1,000줄을 받으면 1MB 입니다.
   docs/구독_5000명_시뮬레이션.md 가 「바이트는 아직 안 쟀습니다」 라고 적고 있던
   그 자리입니다.

   무엇을 지키나 — <b>한 번 열 때 받을 수 있는 바이트가 늘지 않는 것</b>.
   꼴·함수 이름이 아니라 <b>눈에 보이는 결과</b>로 잽니다 (8번).

   어떻게 — 가짜 supabase 로 앱을 열어 <b>고른 칸과 줄 상한</b>을 적고,
   docs/표한줄바이트.tsv 의 <b>진짜 너비</b>와 곱합니다. 서버는 안 부릅니다.
   셈하는 자는 scripts/lib-rowbytes.js 하나입니다 — scan.js 도 그것을 씁니다 (5번).

   ⚠ 기준선은 <b>세어서 적은 수</b>입니다. 늘면 빨간불, 줄이면 이 줄을 같이 내리십시오 (0-1번).
   ⚠ 압축 전 · 줄 상한 기준입니다 — 진짜 줄 수는 사람마다 다릅니다 (1번).         */
'use strict';
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const RB = require('./lib-rowbytes.js');
const ROOT = path.join(__dirname, '..'), PORT = 8993;

/* ★ 세어서 적은 수입니다 (2026-12-26 · 판 X1219) */
const 선 = { KB: 2600, 모름: 6 };

let bad = 0;
const is = (ok, msg, info) => { console.log((ok ? '  ✓ ' : '  ✗ ') + msg + (ok ? '' : '  ← ' + (info || ''))); if (!ok) bad++; };

const MIME = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8',
  '.css': 'text/css;charset=utf-8', '.json': 'application/json;charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
const srv = http.createServer((rq, rs) => {
  const p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  let f = path.join(ROOT, p);
  if (!fs.existsSync(f)) { const g = path.join(ROOT, 'app', p); if (fs.existsSync(g)) f = g; }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(rs);
});

(async () => {
  console.log('\n🧮 한 번 열 때 서버에서 몇 바이트 받나 (판 X1219)\n');

  /* [1] 잰 값이 남아 있나 — 없으면 아무것도 셀 수 없습니다 */
  const W = RB.widths();
  is(!!W && Object.keys(W).length >= 15,
     '[1] docs/표한줄바이트.tsv 가 있고 표 15가지 이상을 담고 있다',
     W ? Object.keys(W).length + '가지' : '파일이 없습니다');

  /* [2] 모르는 것을 0 으로 적지 않는다 (1번) */
  is(RB.rowBytes(W, '없는표', 'id') === null && RB.rowBytes(W, 'saved_reports', '없는칸') === null,
     '[2] ★ 모르는 표·칸은 <b>0 이 아니라 모름(null)</b> 이다 (1번)');

  /* [3] 큰 칸이 실제로 크다고 적혀 있다 — 자가 헛값을 들고 있지 않은지 */
  const sr = RB.rowBytes(W, 'saved_reports', 'id,title,content,created_at');
  is(sr > 500, '[3] saved_reports 한 줄(제목·내용)이 500바이트를 넘는다 — ' + sr + '바이트', String(sr));

  await new Promise((r) => srv.listen(PORT, r));
  const br = await chromium.launch({ args: ['--no-sandbox'] });
  const ctx = await br.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(RB.STUB);
  await ctx.route('**://**', (r) => r.request().url().indexOf('127.0.0.1:' + PORT) >= 0 ? r.continue() : r.abort());
  const pg = await ctx.newPage();
  await pg.goto('http://127.0.0.1:' + PORT + '/app/index.html', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await pg.waitForTimeout(9000);
  const q = await pg.evaluate('JSON.parse(JSON.stringify((window.__SB&&window.__SB.q)||[]))');

  /* [4] 적기가 실제로 되고 있나 — 헛것을 막습니다 (8번) */
  is(q.length >= 20, '[4] 앱이 표를 부른 것을 적었다 — ' + q.length + '번', String(q.length));
  is(q.some((x) => x.cols && x.cols !== '*'), '[5] 고른 칸이 적힌다 (셈의 바탕)',
     JSON.stringify(q[0] || {}).slice(0, 60));
  is(q.some((x) => x.rows > 1), '[6] 줄 상한(limit·range)이 적힌다',
     String(Math.max.apply(null, q.map((x) => x.rows).concat([0]))));

  const c = RB.calc(q);
  console.log('\n   한 번 열 때 ' + c.kb + 'KB (상한 · 압축 전) · 너비 모르는 자리 ' + c.모름 + '곳');
  c.큰자리.forEach((z) => console.log('     · ' + z));
  if (c.모름표.length) console.log('     너비를 모르는 표 — ' + c.모름표.join(' · '));

  /* [7] 기준선 */
  is(c.kb <= 선.KB, '[7] ★ 한 번 열 때 <b>' + c.kb + 'KB</b> (기준선 ' + 선.KB + 'KB)',
     c.kb + 'KB — 늘었습니다. 무엇을 더 받는지 위 「제일 큰 자리」 를 보십시오 (7번)');
  is(c.모름 <= 선.모름, '[8] 너비 모르는 자리 <b>' + c.모름 + '곳</b> (기준선 ' + 선.모름 + ') — 늘면 셈이 비어 갑니다',
     String(c.모름));

  await br.close(); srv.close();
  console.log(bad ? '\n✗ ' + bad + '가지 빨간불' : '\n✓ 한 번 열 때 받는 바이트가 기준선 안쪽입니다');
  process.exit(bad ? 1 : 0);
})();
