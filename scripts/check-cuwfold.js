/* check-cuwfold.js — ✂ 고객 창이 <b>통화할 때 쓰는 것부터</b> 서고, 나머지는 한 줄로 접히는가 (판 X847)

   사장님 말씀 (2026-12-12) 「창 줄이기부터해」.
   재어 보니 폰(390)에서 오늘 위에 뜬 고객 창이 2.1화면이었고, 통화하며 누르는 「✍ 기록 한 칸」 이
   <b>첫 화면 밖</b>(y≈900)이었습니다 — 위를 「❓ 여쭙겠습니다」(266px) · 「🔎 한눈에」(323px)가 차지.

   재는 것 (폰 390×844 · 견본 서버는 check-crmsave 의 것 · 가짜 이름)
     [1] ★★ 「✍ 기록 한 칸」 과 「📌 다음 할 일 · 약속」 이 <b>내리지 않고</b> 첫 화면 안에 선다
     [2] ★ 「🔎 한눈에」 · 「🧵 한 줄기」 는 처음부터 <b>펴져 있다</b> (판 X1137 — 사장님 말씀 「숨기지 말고」) · 머리 줄은 44px 이상
     [3] ★ 접은 창이 편 창보다 짧다 — 접는 것이 실제로 창을 줄인다
     [4] 머리를 누르면 접히고 안 글이 숨는다 · 다른 분을 열어도 <b>접은 채</b>(이 기기 기억) · 다시 펴면 편 채
     [5] ★ 인쇄에는 접힌 칸도 다 나온다(지우지 않았습니다)
     [6] 콘솔 에러 0건 */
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
const FIVE = "dbs:[D('d1','홍길동','TA'),D('d2','홍길순','미접촉'),Object.assign(D('d3','김견본','AP'),{next_appt:'" + DAYISO + "T10:00:00.000Z'}),Object.assign(D('d4','이견본','PC'),{client_id:'c1'}),D('d5','박견본','미접촉')]";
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

  for (const [w, h, label] of [[390, 844, '폰']]) {
    head(`[${w}×${h}] ${label}`);
    const ctx = await browser.newContext(CLK.ctxOpt({ viewport: { width: w, height: h }, hasTouch: w < 500 }));
    await CLK.pin(ctx, 8);
    /* 자동 점검 브라우저는 예전 화면을 봅니다(home-v2 robot) — 이 기기는 새 화면을 고른 것으로 */
    await ctx.addInitScript(() => { try { localStorage.setItem('apex_home_v2', '1'); } catch (e) {} });
    await ctx.route('**://**', r => {   /* 바깥은 끊습니다(check-netblock) — 견본 서버와 이 통의 파일만 */
      const u = r.request().url();
      if (/supabase-js/.test(u)) return r.fulfill({ status: 200, contentType: 'text/javascript', body: STUB });
      if (u.indexOf(BASE) === 0) return r.continue();
      return r.abort();
    });
    const page = await ctx.newPage(), errs = [];
    page.on('pageerror', e => errs.push(String(e && e.message || e)));
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await page.goto(BASE + '/app/?go=home');
    await page.waitForFunction(() => window.AR && AR.loaded && (AR.db || []).length >= 5 && document.querySelector('.hv2'), null, { timeout: 60000 }).catch(() => {});
    await page.waitForTimeout(600);
    await page.addStyleTag({ content: '#arBriefOvl,#mcPop{display:none!important}' });
    await page.evaluate(() => { try { localStorage.removeItem('apex_cuw_shut_v1'); } catch (e) {} });
    const open = async () => { await page.evaluate(() => { try { cusOverClose(); } catch (e) {} }); await page.waitForTimeout(250);
      await page.evaluate(() => cusGo({ db: 'd4' })); await page.waitForFunction(() => document.querySelector('#cusOver.on #cusWin #cuwCompose'), null, { timeout: 8000 }).catch(() => {}); await page.waitForTimeout(300); };
    await open();
    const M = () => page.evaluate(() => {
      const box = document.getElementById('cusOverBox'), bt = box ? box.getBoundingClientRect().top : 0;
      const top = id => { const e = document.getElementById(id); if (!e || !e.checkVisibility()) return -1; const r = e.getBoundingClientRect(); return Math.round(r.top - bt); };
      const bot = id => { const e = document.getElementById(id); if (!e || !e.checkVisibility()) return -1; const r = e.getBoundingClientRect(); return Math.round(r.bottom - bt); };
      const f = k => { const d = document.querySelector('#cusWin details[data-fold="' + k + '"]'); const s = d && d.querySelector(':scope>summary');
        return d ? { open: d.open, sumH: s ? Math.round(s.getBoundingClientRect().height) : 0, inVis: !!(d.querySelector(k === 'sum' ? '#cusCard' : '#cuwTl') || {}).checkVisibility && d.querySelector(k === 'sum' ? '#cusCard' : '#cuwTl').checkVisibility() } : null; };
      return { vh: window.innerHeight, compose: [top('cuwCompose'), bot('cuwCompose')], next: [top('cuwNext'), bot('cuwNext')], sum: f('sum'), tl: f('tl'), H: box ? box.scrollHeight : 0 };
    });
    const a = await M();
    is(a.compose[0] >= 0 && a.compose[1] <= a.vh, '[1] 「✍ 기록 한 칸」 이 첫 화면 안 — ' + a.compose.join('~') + 'px (화면 ' + a.vh + ')');
    is(a.next[0] >= 0 && a.next[1] <= a.vh, '[1] 「📌 다음 할 일 · 약속」 도 첫 화면 안 — ' + a.next.join('~') + 'px');
    /* 👁 판 X1137 — 사장님 말씀 (2026-12-23) 「숨기지 말고 직관적으로 볼 수 있는지」.
       X847 에서는 <b>처음엔 접힘</b>이 맞았습니다. 그런데 그때 지키려던 것은 「창 줄이기」 가 아니라
       <b>「✍ 기록 한 칸이 첫 화면 안에 선다」</b>([1])였고, 다시 재어 보니 셋을 다 펴도 기록 한 칸은
       445px 그대로였습니다 — 접는 칸들이 그 <b>밑</b>에 있어서입니다. 그래서 기본을 폈습니다.
       [1] 은 그대로 둡니다 — <b>그쪽이 진짜 약속</b>이고, 펴도 지켜지는지 매번 잽니다. */
    is(a.sum && a.sum.open && a.sum.inVis && a.sum.sumH >= 44, '[2] 「🔎 한눈에」 는 <b>처음부터 펴져</b> 있다 — ' + JSON.stringify(a.sum));
    is(a.tl && a.tl.open && a.tl.inVis && a.tl.sumH >= 44, '[2] 「🧵 한 줄기」 도 처음부터 펴져 있다 — ' + JSON.stringify(a.tl));
    /* [4] 접기 — 접으면 접히고, 그 기기가 기억한다 */
    await page.$eval('#cusWin details[data-fold="sum"]>summary', e => e.click());
    await page.$eval('#cusWin details[data-fold="tl"]>summary', e => e.click());
    await page.waitForTimeout(250);
    const b = await M();
    is(!b.sum.open && !b.sum.inVis && !b.tl.open && !b.tl.inVis, '[4] 누르면 접히고 안 글이 숨는다');
    is(b.H < a.H, '[3] 접은 창이 편 창보다 짧다 — ' + b.H + 'px < ' + a.H + 'px');
    await open();
    const c = await M();
    is(!c.sum.open && !c.tl.open, '[4] 다른 분을 다시 열어도 <b>접은 채</b>(이 기기 기억) — ' + JSON.stringify({ sum: c.sum.open, tl: c.tl.open }));
    await page.$eval('#cusWin details[data-fold="sum"]>summary', e => e.click());
    await page.$eval('#cusWin details[data-fold="tl"]>summary', e => e.click());
    await page.waitForTimeout(200);
    await open();
    const d = await M();
    is(d.sum.open && d.tl.open, '[4] 다시 펴면 편 채 기억');
    /* [5] 인쇄 */
    await page.emulateMedia({ media: 'print' });
    const pr = await page.evaluate(() => ['cusCard', 'cuwTl'].map(id => { const e = document.getElementById(id); return !!(e && e.checkVisibility()); }));
    await page.emulateMedia({ media: 'screen' });
    is(pr[0] && pr[1], '[5] 인쇄에는 접힌 칸도 나온다 — 한눈에 ' + pr[0] + ' · 한 줄기 ' + pr[1]);
    is(hardErr(errs).length === 0, '[6] 콘솔 에러 0건' + (hardErr(errs).length ? ' — ' + hardErr(errs).slice(0, 3).join(' | ') : ''));
    await ctx.close();
  }
  await browser.close(); server.close();
  console.log(bad ? '\n✗ ' + bad + '개 어긋남' : '\n✂ 고객 창 줄이기 점검 통과');
  process.exit(bad ? 1 : 0);
})();
