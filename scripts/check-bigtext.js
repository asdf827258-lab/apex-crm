/* check-bigtext.js — 🔠 오늘 화면 작은 글씨 키우기 (판 X1071)

   사장님 말씀 (2026-12-19) 「작은 글씨 키우기」 — 오늘 화면 폰에 15px 아래 글씨가 75곳(13px 46곳 · 14px 29곳)이었습니다.
   home-v2.js css() 맨 끝 <b>바닥 한 곳</b>(#hv2 … font-size:15px)에서 올렸습니다.

   진짜 앱을 견본 서버(check-crmsave 의 STUB · 김견본 오늘 10시 약속)로 폰(390) · 넓은 화면(1440)에 띄워 잽니다 (8번 — 눈에 보이는 결과).
     [1] ★ 오늘 화면(#hv2)에 <b>보이는</b> 글씨 중 15px 아래 0곳
     [2] ★ 글씨가 커져도 좁은 칸이 안 터짐 — 단계 다섯 칸 · 600클럽 머리 제목(안 잘림) · 일정 줄
     [3] 콘솔 에러 0건 */
const { chromium } = require('playwright');
const CLK = require('./lib-clock.js');
const http = require('http'), fs = require('fs'), path = require('path');

const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = t => console.log('\n' + t);

/* ── 견본 서버 — check-crmsave.js 의 STUB 을 그대로 떼어 옵니다(두 벌로 두면 한쪽만 늙습니다) ── */
const CS = fs.readFileSync(path.join(__dirname, 'check-crmsave.js'), 'utf8');
const i0 = CS.indexOf('const STUB = `'), i1 = CS.indexOf('})();`;', i0);
let STUB = i0 > 0 && i1 > i0 ? CS.slice(i0 + 14, i1 + 5) : '';
is(STUB.length > 500, 'check-crmsave.js 의 견본 서버(STUB)를 읽었다');
/* 가짜 이름 다섯 분 — 한 분(김견본)은 오늘 약속이 잡혀 있어 「오늘 약속」 카드로 섭니다.
   시계는 lib-clock 아침(8시 30분 UTC)에 못 박고, 약속은 같은 날 10시(UTC). */
const DAYISO = new Date(CLK.msOf(8)).toISOString().slice(0, 10);
const FIVE = "dbs:[D('d1','홍길동','TA'),D('d2','홍길순','미접촉'),Object.assign(D('d3','김견본','AP'),{next_appt:'" + DAYISO + "T10:00:00.000Z'}),Object.assign(D('d4','이견본','PC'),{client_id:'c1'}),Object.assign(D('d5','박견본','미접촉'),{region:''})]";
const OLD5 = "dbs:[D('d1','홍길동','TA'),D('d2','홍길순','미접촉'),D('d3','김견본','AP')]";
is(STUB.indexOf(OLD5) > 0, '견본 서버의 배정 DB 줄 자리를 찾았다');
STUB = STUB.replace(OLD5, FIVE);
/* 판 X762 — 이어진 분 한 분: 배정 줄 d4 가 고객 365일 c1(가린 이름 이*본)과 이어짐(dbs.client_id) */
const OLDC = "clients:[]};";
is(STUB.indexOf(OLDC) > 0, '견본 서버의 고객 365일 자리를 찾았다');
STUB = STUB.replace(OLDC, "clients:[{id:'c1',advisor_id:'u1',name_masked:'이*본',consent_status:'none',created_at:'2026-09-03T00:00:00Z'}]};");
const NAME = { d1: '홍길동', d2: '홍길순', d3: '김견본', d4: '이견본', d5: '박견본' };

const hardErr = e => e.filter(x => !/favicon|net::ERR|Failed to load resource|ERR_BLOCKED|ERR_FAILED/i.test(x));

(async () => {
  const server = http.createServer((req, res) => {
    const u = decodeURIComponent(req.url.split('?')[0]);
    let f = path.join(ROOT, u === '/' ? 'index.html' : u);
    if (f.startsWith(ROOT) && fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': (MIME[path.extname(f)] || 'application/octet-stream') + '; charset=utf-8' });
    fs.createReadStream(f).pipe(res);
  }).listen(0);
  const BASE = 'http://127.0.0.1:' + server.address().port;
  const browser = await chromium.launch();

  for (const [w, h, label] of [[390, 844, '폰'], [1440, 900, '넓은 화면']]) {
    head(`[${w}×${h}] ${label}`);
    const ctx = await browser.newContext(CLK.ctxOpt({ viewport: { width: w, height: h }, hasTouch: w < 500 }));
    await CLK.pin(ctx, 8);
    await ctx.addInitScript(() => { try { Object.defineProperty(navigator, 'webdriver', { get: () => false }); } catch (e) {} try { localStorage.setItem('apex_home_v2', '1'); localStorage.setItem('apex_ar_brief_off', '1'); } catch (e) {} });
    await ctx.route('**://**', r => {
      const u = r.request().url();
      if (/supabase-js/.test(u)) return r.fulfill({ status: 200, contentType: 'text/javascript', body: STUB });
      if (u.indexOf(BASE) === 0) return r.continue();
      return r.abort();
    });
    const page = await ctx.newPage(), errs = [];
    page.on('pageerror', e => errs.push(String(e && e.message || e) + (process.env.DBG ? ' @ ' + String(e && e.stack || '').slice(0, 400) : '')));
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await page.goto(BASE + '/app/?go=home');
    await page.waitForFunction(() => window.AR && AR.loaded && (AR.db || []).length >= 5 && document.querySelector('.hv2'), null, { timeout: 60000 }).catch(() => {});
    await page.waitForTimeout(800);
    await page.addStyleTag({ content: '#arBriefOvl,#mcPop,#owOvl{display:none!important}' });
    const Q = s => page.evaluate(s);

    const R = await Q(() => { const hv = document.getElementById('hv2'); const bad = [];
      hv.querySelectorAll('*').forEach(e => { if (![...e.childNodes].some(x => x.nodeType === 3 && x.textContent.trim())) return; if (!e.offsetParent) return;
        const cs = getComputedStyle(e); if (cs.visibility === 'hidden') return; const f = parseFloat(cs.fontSize);
        if (f < 15) bad.push((typeof e.className === 'string' ? e.className : e.tagName) + ' ' + f + 'px 「' + e.textContent.trim().slice(0, 12) + '」'); });
      const over = [...hv.querySelectorAll('.stm-r.stm1 button, .cms.c6f .cms-b .mis-t b, .tlx-r .ap, .tlx-r .gp, .tlx-m button')].filter(e => e.offsetParent && e.scrollWidth > e.clientWidth + 1)
        .map(e => (e.className || e.tagName) + ' ' + e.scrollWidth + '/' + e.clientWidth + ' 「' + e.innerText.replace(/\s+/g, ' ').slice(0, 14) + '」');
      return { bad, over, n: hv.querySelectorAll('.stm-r.stm1 button').length, title: !!hv.querySelector('.cms.c6f .cms-b .mis-t b') }; });
    is(R.bad.length === 0, '[1] 보이는 글씨 중 15px 아래 ' + R.bad.length + '곳' + (R.bad.length ? ' ← ' + R.bad.slice(0, 5).join(' / ') : ''));
    is(R.n === 5 && R.title && R.over.length === 0, '[2] 단계 다섯 칸 · 600클럽 제목 · 일정 칸이 안 터짐(안 잘림)' + (R.over.length ? ' ← ' + R.over.slice(0, 4).join(' / ') : ''));
    is(hardErr(errs).length === 0, '[3] 콘솔 에러 0건' + (errs.length ? ' ← ' + hardErr(errs).slice(0, 3).join(' / ') : ''));
    await ctx.close();
  }
  await browser.close(); server.close();
  console.log(bad ? '\n✗ ' + bad + '개 어긋남' : '\n🔠 오늘 화면 글씨 바닥 15px — 좁은 칸도 안 터짐');
  process.exit(bad ? 1 : 0);
})();
