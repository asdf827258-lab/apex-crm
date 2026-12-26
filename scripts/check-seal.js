/* check-seal.js — 점검이 <b>바깥을 못 보는가</b> (판 X1210)

   사장님 규칙 — 「점검이 사장님 진짜 서버를 읽지 않는다」 · CLAUDE.md 7번 「서버를 아껴 쓴다」.

   왜 — 2026-12-26 에 재어 보니 브라우저를 띄우는 점검 580개 중 <b>114개가 바깥을 안 막고</b>
   있었고, 그 가운데 <b>79개가 사장님 진짜 Supabase</b>(miakdhxtqofpndtlyzxa)를 불렀습니다.
   한 판이 745가지라, CI 가 돌 때마다 그만큼 무료 한도를 깎았습니다 — 예전에 세 배를 넘겨
   로그인까지 막힌 적이 있는 그 자리입니다.

   ★ 무엇을 지키는가 — <b>막는 자가 진짜로 막는가</b>. 「파일에 route 를 적었나」 가 아니라
     <b>눈에 보이는 결과</b>(바깥에 닿나 · route 로 뚫리나 · 내 집은 열리나)로 잽니다 (8번).

   [1] 막는 자를 걸면 바깥에 못 닿는다
   [2] ★ 점검이 제 route 를 뒤에 걸어도 <b>못 뚫는다</b> (그물 바닥에서 막으므로)
   [3] 내 집(127.0.0.1) 서버는 그대로 열린다 — 헛것을 잡지 않습니다
   [4] 견본 fulfill 은 그대로 된다 — 가짜 서버를 세우는 길을 막지 않습니다
   [5] run-checks 가 점검을 띄울 때 막는 자를 읽힌다 (한 곳 · 5번)
   [6] 「바깥봄OK」 라 적은 점검은 빠져나가되, <b>까닭이 적혀 있다</b>
*/
const fs = require('fs'), path = require('path'), http = require('http'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
let bad = 0;
const is = (ok, m, info) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m + (ok || !info ? '' : ' ← ' + info)); if (!ok) bad++; };

/* [5] 띄우는 자리에 걸려 있나 — 글로 봅니다(그 파일을 돌려 볼 수는 없으므로) */
const RC = fs.readFileSync(path.join(ROOT, 'scripts', 'run-checks.js'), 'utf8');
const SEALSRC = fs.readFileSync(path.join(ROOT, 'scripts', 'lib-seal.js'), 'utf8')
is(/lib-seal\.js/.test(RC) && /APEX_SEAL/.test(RC) && /NODE_OPTIONS/.test(RC),
   '[5] run-checks 가 점검을 띄울 때 막는 자를 읽힌다');
is(/,\s*SEAL\s*\)\s*\}\)/.test(RC) || /SEAL\s*\)/.test(RC), '[5b] 그 설정이 진짜 env 로 넘어간다');
/* [5d] ★ <b>열어 둔 라이브러리 명단에 사장님 서버가 없는가.</b> 한 곩에 적어
   열어 두는 자리라, 여기에 사장님 서버가 들어가면 막는 자가 통째로 헛것이 됩니다.
   글자로 재고, 진짜 닿는지는 [1] 과 [7b] 가 따로 재어 봅니다. */
(function () {
  var m = SEALSRC.match(/var LIB = \[([^\]]*)\]/);
  var lst = m ? m[1].split(',').map(function (x) { return x.replace(/['\s]/g, ''); }).filter(Boolean) : [];
  var bad = lst.filter(function (h) { return /supabase\.co$|netlify\.app$/i.test(h); });
  is(lst.length > 0 && bad.length === 0,
     '[5d] ★ 열어 둔 명단(' + lst.length + '개)에 사장님 서버가 없다',
     bad.join(' ') || (lst.length ? '' : 'LIB 을 못 찾았습니다'));
  is(lst.length <= 8, '[5e] 명단이 짧다 (' + lst.length + '개 · 여덟 이하) — 늘어나면 막는 뜻이 없습니다', String(lst.length));
})();
/* [5c] ★ <b>기본값이 「막기」 인가.</b> ⚠ 이 한 가지만은 <b>글자를 봅니다</b> —
   run-checks 가 제 자식에게 넘기는 env 를 밖에서 볼 길이 없습니다. 못 재는 것은
   못 재는 대로 적습니다 (1번). 그래도 APEX_SEAL 을 'off' 로 바꾸면 여기서 웁니다. */
is(/APEX_SEAL:\s*process\.env\.APEX_SEAL\s*\|\|\s*'block'/.test(RC),
   "[5c] ★ 기본값이 'block' 이다 (글자로만 쟰 — 밖에서 env 를 볼 길이 없습니다)",
   (RC.match(/APEX_SEAL:[^\n]*/) || [''])[0].slice(0, 60));

/* [6] 빠져나간 점검은 까닭이 적혀 있나 */
const dir = path.join(ROOT, 'scripts');
const frees = fs.readdirSync(dir).filter(f => /^check-.*\.js$/.test(f)).filter(f => {
  try { return /바깥봄OK/.test(fs.readFileSync(path.join(dir, f), 'utf8')); } catch (e) { return false; }
}).filter(f => f !== 'check-seal.js');
const noWhy = frees.filter(f => {
  const m = fs.readFileSync(path.join(dir, f), 'utf8').match(/바깥봄OK\s*:?\s*([^\n*]*)/);
  return !m || m[1].trim().length < 4;
});
is(noWhy.length === 0, '[6] 「바깥봄OK」 라 적은 점검 ' + frees.length + '개에 까닭이 적혀 있다', noWhy.join(' '));

/* [7] ★ 「막지말기」 라 적어 route 를 안 거는 점검은 <b>진짜로 사장님 서버를 안 부르는가</b>.
   빠졌다고 끝이 아닙니다 — 그 자를 직접 돌려(듣기만 하는 모드) 무엇을 불렀는지 재어 봅니다 (8번). */
const skips = fs.readdirSync(dir).filter(f => /^check-.*\.js$/.test(f))
  .filter(f => f !== 'check-seal.js')
  .filter(f => { try { return /막지말기/.test(fs.readFileSync(path.join(dir, f), 'utf8')); } catch (e) { return false; } });
const skipNoWhy = skips.filter(f => {
  const m = fs.readFileSync(path.join(dir, f), 'utf8').match(/막지말기\s*:?\s*([^\n*]*)/);
  return !m || m[1].trim().length < 4;
});
is(skipNoWhy.length === 0, '[7] 「막지말기」 라 적은 점검 ' + skips.length + '개에 까닭이 적혀 있다', skipNoWhy.join(' '));
skips.forEach(f => {
  const LOG = path.join(require('os').tmpdir(), 'seal-' + f + '.tsv');
  try { fs.writeFileSync(LOG, ''); } catch (e) {}
  try {
    cp.execSync('node --require ./scripts/lib-seal.js ' + JSON.stringify('scripts/' + f),
      { cwd: ROOT, encoding: 'utf8', timeout: 420000, stdio: ['ignore', 'pipe', 'pipe'],
        env: Object.assign({}, process.env, { APEX_SEAL: 'block', APEX_SEAL_OUT: LOG }) });
  } catch (e) { /* 그 자가 틀렸는지는 그 자의 일 — 여기서는 「어디를 불렀나」만 본다 */ }
  let hit = '';
  try { hit = fs.readFileSync(LOG, 'utf8'); } catch (e) {}
  try { fs.unlinkSync(LOG); } catch (e) {}
  /* ★ 「부르려 한 것」 이 아니라 <b>「진짜 닿은 것」</b>을 봅니다 — 세째 칸(1번).
     페이지가 부르긴 했는데 이름 풀이가 끊겨 못 닿았으면 <b>새지 않은 것</b>입니다. */
  const reached = hit.split('\n').filter(Boolean).map(l => (l.split('\t')[2] || '')).join(' ');
  const mine = (reached.match(/[a-z0-9.-]*(supabase\.co|netlify\.app)/gi) || []);
  is(mine.length === 0, '[7b] ★ ' + f + ' 는 route 를 안 걸어도 사장님 서버에 <b>닿지 못한다</b>', mine.join(' '));
});

/* [1]~[4] — 진짜로 돌려 봅니다 */
const CANARY = path.join(ROOT, 'scripts', '.seal-canary.js');
fs.writeFileSync(CANARY, `
const http = require('http');
const { chromium } = require('playwright');
(async () => {
  const srv = http.createServer((q, s) => { s.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    s.end('<!doctype html><p id=x>HOME-OK</p><script src="https://cdn.example/lib.js"></script>'); }).listen(0);
  const BASE = 'http://127.0.0.1:' + srv.address().port;
  const br = await chromium.launch();
  const out = { out: false, route: false, home: false, stub: false };
  try { const p = await br.newPage(); const r = await p.goto('https://example.com', { timeout: 15000 }); out.out = !!(r && r.status()) && /Example Domain/i.test(await p.content()); } catch (e) {}
  try {
    const c = await br.newContext(); await c.route('**://**', r => r.continue());
    const p = await c.newPage(); const r = await p.goto('https://example.com', { timeout: 15000 }); out.route = !!(r && r.status()) && /Example Domain/i.test(await p.content());
  } catch (e) {}
  try {
    const c = await br.newContext();
    let hit = false;
    await c.route('**://**', r => { const u = r.request().url();
      if (/cdn\\.example/.test(u)) { hit = true; return r.fulfill({ status: 200, contentType: 'text/javascript; charset=utf-8', body: 'window.__stub=1' }); }
      return r.continue(); });
    const p = await c.newPage(); await p.goto(BASE + '/', { timeout: 15000 });
    out.home = (await p.textContent('#x')) === 'HOME-OK';
    out.stub = hit && await p.evaluate(() => !!window.__stub);
  } catch (e) {}
  await br.close(); srv.close();
  console.log('SEALJSON' + JSON.stringify(out));
})();
`);
function run(mode) {
  try {
    const env = Object.assign({}, process.env, { APEX_SEAL: mode, APEX_SEAL_OUT: '' });
    const o = cp.execSync('node --require ./scripts/lib-seal.js ' + JSON.stringify(path.relative(ROOT, CANARY)),
      { cwd: ROOT, encoding: 'utf8', timeout: 180000, stdio: ['ignore', 'pipe', 'pipe'], env });
    const m = String(o).match(/SEALJSON(\{.*\})/);
    return m ? JSON.parse(m[1]) : null;
  } catch (e) {
    const m = String((e.stdout || '') + (e.stderr || '')).match(/SEALJSON(\{.*\})/);
    return m ? JSON.parse(m[1]) : null;
  }
}
const B = run('block');
try { fs.unlinkSync(CANARY); } catch (e) {}
if (!B) { is(false, '카나리아를 돌리지 못했습니다'); }
else {
  is(B.out === false, '[1] 막으면 바깥에 못 닿는다');
  is(B.route === false, '[2] ★ 점검이 제 route 를 뒤에 걸어도 못 뚫는다');
  is(B.home === true, '[3] 내 집(127.0.0.1) 서버는 그대로 열린다 (헛것 금지)');
  is(B.stub === true, '[4] 견본 fulfill 은 그대로 된다');
}
console.log(bad ? '\n✗ ' + bad + '가지 빨간불' : '\n✓ 점검은 바깥을 못 봅니다');
process.exit(bad ? 1 : 0);
