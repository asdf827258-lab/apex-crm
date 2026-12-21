/* check-rtsee.js — 🗺 「오늘 어디로?」 — 동네를 누르면 명단이 화면에 보이나 (판 X1107)

   사장님 말씀 (2026-12-21)
     「단계별 클릭하면 … 눌러서 명단이 안나와서 너무 답답해. 그리고 지도도 그렇고」

   재어 보니 명단은 <b>나오고 있었습니다</b> — 그런데 아무도 못 봤습니다.
     · 폰(390×1100) 에서 첫 이름 줄이 y1110 — 화면 <b>밖</b>이었습니다.
     · PC(1440×1100) 도 y1056 으로 바닥에 걸쳐 있었습니다.
     · 그 위에 떠 있는 자비스 말풍선이 <b>두 줄을 통째로 덮고</b> 있었습니다
       (말풍선이 「수지구 들를 분 3명을 묶어 뒀어요」 라고 말하면서 그 3명을 가렸습니다).

   ★ 이 자가 지키는 것은 「꼴」 이 아니라 <b>눈에 보이는 결과</b>입니다 (CLAUDE.md 8번) —
     클래스 이름·함수 이름이 아니라 「섰나 · 보이나 · 안 덮였나 · 누르면 그분 창이 서나」 로 잽니다.

     [1] 동네 칩이 선다 (내 고객이 있는 동네 · 사람 수)
     [2] ★ 동네를 누르면 그 동네 분들 명단이 <b>화면 안</b>에 선다 (폰 · PC 둘 다)
     [3] ★★ 떠 있는 말풍선이 그 명단을 <b>한 픽셀도 안 덮는다</b>
     [4] ★ 말풍선은 그대로 떠 있다 — 비키는 것은 글이다 (사장님 「절대 안사라지게」 · 판 X823)
     [5] ★ 이름을 누르면 그분 창이 선다 (막다른 길이 아니다)
     [6] 줄마다 💬 가 있다 (판 X1106 — 가는 길에 미리 한 통)
     [7] 콘솔 에러 0건

   ⚠ 견본(이름 · 배정 줄 · 서버)은 check-gone.js 것을 <b>그대로 떼어 옵니다</b> —
     두 벌로 두면 한쪽만 늙습니다 (CLAUDE.md 5번). */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');

const ROOT = path.resolve(__dirname, '..');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json' };
let bad = 0, n = 0;
const is = (c, t) => { n++; if (!c) bad++; console.log((c ? '  ✓ ' : '  ✗ ') + t); };

/* ── 견본 — check-gone.js 의 이름·배정 줄·SEED 를 그대로 떼어 옵니다 ── */
const GS = fs.readFileSync(path.join(__dirname, 'check-gone.js'), 'utf8');
const g0 = GS.indexOf('const NM = ['), g1 = GS.indexOf('\n};\n', GS.indexOf('const SEED = ('));
if (!(g0 > 0 && g1 > g0)) { console.log('  ✗ check-gone.js 에서 견본을 못 떼어 왔습니다'); process.exit(1); }
const { NM, DB, SEED } = new Function(GS.slice(g0, g1 + 3) + '\nreturn { NM, DB, SEED };')();
is(Array.isArray(DB) && DB.length > 5 && typeof SEED === 'function', 'check-gone.js 의 견본(이름 · 배정 줄 · SEED)을 떼어 왔다');

(async () => {
  const srv = http.createServer((rq, rs) => {
    const p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
    const f = path.join(ROOT, p);
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.writeHead(404); rs.end('no'); return; }
    rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'text/plain' });
    fs.createReadStream(f).pipe(rs);
  });
  await new Promise(r => srv.listen(0, r));
  const port = srv.address().port;
  const b = await chromium.launch();
  const errs = [];
  async function open(w) {
    const ctx = await b.newContext({ viewport: { width: w, height: 1100 } });
    await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
    const pg = await ctx.newPage();
    pg.on('pageerror', e => errs.push(e.message));
    await pg.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForFunction(() => typeof window.OS !== 'undefined' && typeof window.go === 'function', { timeout: 180000 });
    await pg.waitForTimeout(2600);
    await pg.evaluate(SEED, { NM, DB });
    await pg.waitForTimeout(2800);
    return pg;
  }
  /* 글로만 찾습니다 — 클래스 이름을 걸개로 삼지 않습니다 (8번) */
  const RE_CHIP = '^[\\uAC00-\\uD7A3]+(\\uAD6C|\\uC2DC|\\uAD70|\\uB3D9|\\uC74D|\\uBA74)( \\d+)?$';
  const RE_NAME = '^\\d \\S+\\uB2D8 ';
  const press = (pg, re) => pg.evaluate(r => {
    const x = [...document.querySelectorAll('#hv2 button, #hv2 a')].find(e => new RegExp(r).test((e.innerText || '').replace(/\s+/g, ' ').trim()));
    if (!x) return null; x.click(); return (x.innerText || '').replace(/\s+/g, ' ').trim();
  }, re);

  for (const W of [1440, 390]) {
    const tag = W === 390 ? '폰' : 'PC';
    console.log('\n── ' + tag + ' (' + W + '×1100)');
    const pg = await open(W);
    /* 접혀 있으면 편다 */
    await pg.evaluate(() => { const x = [...document.querySelectorAll('#hv2 button')].find(e => /어디로/.test((e.innerText || '').replace(/\s+/g, ' '))); if (x && x.getAttribute('aria-expanded') === 'false') x.click(); });
    await pg.waitForTimeout(700);

    const chips = await pg.evaluate(r => [...document.querySelectorAll('#hv2 button, #hv2 a')]
      .filter(e => new RegExp(r).test((e.innerText || '').replace(/\s+/g, ' ').trim()))
      .map(e => (e.innerText || '').replace(/\s+/g, ' ').trim()), RE_CHIP);
    is(chips.length >= 2, '[1] ' + tag + ' 동네 칩이 선다 ← ' + JSON.stringify(chips.slice(0, 5)));

    const got = await press(pg, RE_CHIP);
    await pg.waitForTimeout(2600);   /* 맞추는 세 번째 판까지 기다립니다 (rtSee) */
    const R = await pg.evaluate(r => {
      const rows = [...document.querySelectorAll('#hv2 button, #hv2 a')].filter(e => new RegExp(r).test((e.innerText || '').replace(/\s+/g, ' ').trim()));
      if (!rows.length) return { rows: 0 };
      const top = rows[0].getBoundingClientRect(), bot = rows[rows.length - 1].getBoundingClientRect();
      const jv = document.getElementById('hv2Jvb'), jr = jv ? jv.getBoundingClientRect() : null;
      let cover = 0;
      if (jr) rows.forEach(e => { const q = e.getBoundingClientRect(); cover += Math.max(0, Math.min(q.bottom, jr.bottom) - Math.max(q.top, jr.top)) > 2 && Math.max(0, Math.min(q.right, jr.right) - Math.max(q.left, jr.left)) > 2 ? 1 : 0; });
      return { rows: rows.length, t: Math.round(top.top), b: Math.round(bot.bottom), vh: window.innerHeight,
        inview: top.top >= 0 && bot.bottom <= window.innerHeight, jvb: !!jv, cover,
        chat: rows.filter(e => { const w = e.parentNode; return w && /💬/.test(w.innerText || ''); }).length };
    }, RE_NAME);
    is(R.rows >= 2 && R.inview, '[2] ' + tag + ' 「' + got + '」 누르면 명단 ' + R.rows + '줄이 화면 안에 선다 ← ' + JSON.stringify(R));
    is(R.rows >= 2 && R.cover === 0, '[3] ' + tag + ' 떠 있는 말풍선이 명단을 안 덮는다 ← 덮인 줄 ' + R.cover + '개');
    is(R.jvb, '[4] ' + tag + ' 말풍선은 그대로 떠 있다 (비키는 것은 글 · 판 X823)');
    is(R.chat === R.rows, '[6] ' + tag + ' 줄마다 💬 ← ' + R.chat + '/' + R.rows);

    await press(pg, RE_NAME);
    await pg.waitForTimeout(1900);
    const open1 = await pg.evaluate(() => {
      const q = [...document.querySelectorAll('body *')].filter(e => {
        const st = getComputedStyle(e);
        return (st.position === 'fixed' || st.position === 'absolute') && e.offsetHeight > 200 && e.offsetWidth > 200 &&
          st.display !== 'none' && st.visibility !== 'hidden' && +st.opacity > .1 && /고객 창/.test(e.innerText || '');
      });
      return q.length ? (q[0].innerText || '').replace(/\s+/g, ' ').slice(0, 70) : null;
    });
    is(!!open1, '[5] ' + tag + ' 이름을 누르면 그분 창이 선다 ← ' + (open1 || '안 섬'));
    await pg.close();
  }
  is(errs.length === 0, '[7] 콘솔 에러 0건 ← ' + errs.slice(0, 2).join(' | '));

  await b.close(); srv.close();
  console.log(bad ? '\n✗ ' + bad + '가지 어긋남 (' + n + '가지 중)' : '\n🗺 오늘 어디로? — 눌러서 명단이 보이나 점검 통과 (' + n + '가지)');
  process.exit(bad ? 1 : 0);
})();
