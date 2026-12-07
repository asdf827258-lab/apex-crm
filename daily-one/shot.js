/* 오늘의 한 개 — 릴스에 넣을 <b>진짜 화면</b>을 폰 크기로 찍는다.

   node daily-one/shot.js --screen mikki            out.png   ← 본체 화면 (app/index.html → go('mikki'))
   node daily-one/shot.js --file app/재무설계/계산기.html out.png ← 자료 한 장
   node daily-one/shot.js --file app/상담자료/demo_curve.html --taps 7 out.png ← 탭해서 넘기는 자료는 n 장 넘겨서

   서버·로그인은 가짜로 붙인다 — 그 가짜는 <b>scripts/smoke.js 의 STUB 을 그대로</b> 읽어 쓴다.
   여기 한 벌 더 적지 않는다 (CLAUDE.md 5번: 같은 것을 두 곳에 두지 않는다).

   ⚠ 가짜 서버라 고객 자료가 없다 — 빈 화면이 찍히면 릴스에 넣지 않는다 (RUN.md 3단계).
   ⚠ 실제 고객 이름이 찍힐 길이 없다: 서버를 안 부르고, 이 컨테이너의 브라우저는 비어 있다.  */
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PORT = 8813;

function arg(n) { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : null; }

function stub() {
  const src = fs.readFileSync(path.join(ROOT, 'scripts/smoke.js'), 'utf8');
  const m = src.match(/const STUB = `([\s\S]*?)`;/);
  if (!m) throw new Error('scripts/smoke.js 에서 STUB 을 못 찾았습니다 — 그쪽 이름이 바뀌었으면 여기도 맞추십시오');
  return m[1];
}

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.woff2': 'font/woff2' };

/* 글꼴·공개 라이브러리만 밖에서 받는다. 서버(Supabase·Netlify 함수·AI)는 절대 안 부른다. */
const ALLOW = /^(https:\/\/(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com)\/)/;

async function shot({ screen, file, out, wait = 1800, taps = 0 }) {
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p === '/') p = '/index.html';
    const f = path.join(ROOT, p);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
  }).listen(PORT);
  const browser = await chromium.launch();
  try {
    const ctx = await browser.newContext({ viewport: { width: 430, height: 860 }, deviceScaleFactor: 2.5,
      isMobile: true, hasTouch: true, locale: 'ko-KR' });
    await ctx.route('**/*', route => {
      const u = route.request().url();
      if (u.indexOf('127.0.0.1:' + PORT) >= 0 || ALLOW.test(u)) return route.continue();
      return route.fulfill({ status: 200, contentType: 'application/javascript', body: '' });
    });
    const page = await ctx.newPage();
    if (screen) {
      await page.addInitScript(stub());
      await page.goto('http://127.0.0.1:' + PORT + '/app/index.html#home', { waitUntil: 'domcontentloaded', timeout: 90000 });
      await page.waitForFunction(() => typeof go === 'function' && typeof TABS !== 'undefined', null, { timeout: 60000 });
      await page.waitForTimeout(2500);
      /* 로그인 문·안내 덮개를 걷는다 — scripts/smoke.js 가 하는 것과 같은 자리 (그쪽이 바뀌면 여기도) */
      await page.evaluate(() => {
        document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide').forEach(x => x.remove());
        OS.profile = { id: 'smoke', name: '홍길동', role: 'owner', plan: 'vip' };
        OS.session = { user: { id: 'smoke', email: 'smoke@test' } };
        OS.cfg = { schema_version: '29' };
        window.toast = function () {};
      });
      await page.evaluate(t => { try { go(t); } catch (e) { window.__shotErr = String(e); } window.scrollTo(0, 0); }, screen);
    } else {
      await page.goto('http://127.0.0.1:' + PORT + '/' + file.split('/').map(encodeURIComponent).join('/'),
        { waitUntil: 'load', timeout: 90000 });
    }
    await page.waitForTimeout(wait);
    /* 탭해서 넘기는 자료는 몇 장 넘겨서 찍는다 — 첫 장은 대개 「탭하세요」 뿐이다 */
    for (let i = 0; i < taps; i++) { await page.mouse.click(215, 430); await page.waitForTimeout(1300); }
    await page.evaluate(() => document.fonts && document.fonts.ready);
    const err = await page.evaluate(() => window.__shotErr || null);
    await page.screenshot({ path: out });
    const textLen = await page.evaluate(() => (document.body.innerText || '').replace(/\s+/g, '').length);
    console.log(JSON.stringify({ out, textLen, err }));
  } finally {
    await browser.close();
    server.close();
  }
}

module.exports = { shot };

if (require.main === module) {
  const screen = arg('screen'), file = arg('file');
  const out = process.argv[process.argv.length - 1];
  if ((!screen && !file) || !/\.png$/.test(out)) {
    console.error('쓰기: node daily-one/shot.js --screen <id> | --file <app/...html>  <out.png>');
    process.exit(2);
  }
  shot({ screen, file, out, taps: +(arg('taps') || 0) }).catch(e => { console.error(e); process.exit(1); });
}
