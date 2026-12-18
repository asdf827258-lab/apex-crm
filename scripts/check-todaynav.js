/* check-todaynav.js — 🧭 오늘 내비 (판 X1043)

   사장님 말씀 (2026-12-18)
     「더 좋은 방법 그리고 고민없이 따라만 가면 하루가 마무리 되도록 고민없이 따르게 하고싶고
       어렵지 않고 누구나 할 수 있고 따르는게 가장 중요해」 → 목각 docs/mokgak/오늘_내비.html → 「응 오늘 내비로 만들어줘봐」.

   진짜 앱(app/index.html · home-v2.js)을 견본 서버(check-crmsave 의 것 · 가짜 이름)로 띄워 <b>눌러서</b> 잽니다.
     [1] 자동 점검 브라우저는 고른 적이 없으면 예전처럼 전체 화면 — 맨 위 「🧭 오늘 내비로」 한 번이면 내비
     [2] ★ 내비 = 왼쪽 「오늘 길」 + 가운데 지금 할 일 <b>한 장</b> · 큰 단추(.tdn-big)는 그 장에 <b>하나</b>
     [3] ★ 길의 칸 수 = tdnSteps() · 첫 칸은 ☀️ 어제 돌아보기 · 끝 칸은 🌙 마감
     [4] ★★ 「봤어요」 → 저절로 🎯 오늘 목표 → 「좋아요 — 시작」 → 저절로 사람 한 분(이름이 제목에)
     [5] ★★ 「⏭ 이분은 나중에」 → 다른 분이 저절로 · 「끝냄」(hmQfin) → 길에 ✓ 하나 더 · 다음 분이 저절로
     [6] ★ 약속 30분 전 → 맨 위 ⏰ 띠(그 분 이름)
     [7] ★ 넓은 화면(1440)에서 내비면 오른쪽 고객 창 칸을 안 세움 · 전체 화면이면 그대로 섬(문이 그 이름표 하나)
     [8] 🌙 마감 → 「오늘 끝 ✓」 → 그 칸에 ✓
     [9] 「☰ 오늘 전체 보기」 → 예전 칸(미션 카드)이 그대로 · 이 기기에 남음
     [10] 콘솔 에러 0건 */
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
/* 김견본은 오늘 10시(UTC) 약속 · 시계는 9시 30분(UTC)에 못 박음 → 30분 전 */
const DAYISO = new Date(CLK.msOf(9)).toISOString().slice(0, 10);
const FIVE = "dbs:[D('d1','홍길동','TA'),D('d2','홍길순','PC'),Object.assign(D('d3','김견본','AP'),{next_appt:'" + DAYISO + "T10:00:00.000Z'}),Object.assign(D('d4','이견본','PC'),{client_id:'c1'}),D('d5','박견본','미접촉')]";
const OLD5 = "dbs:[D('d1','홍길동','TA'),D('d2','홍길순','미접촉'),D('d3','김견본','AP')]";
is(STUB.indexOf(OLD5) > 0, '견본 서버의 배정 DB 줄 자리를 찾았다');
STUB = STUB.replace(OLD5, FIVE);
const OLDC = "clients:[]};";
is(STUB.indexOf(OLDC) > 0, '견본 서버의 고객 365일 자리를 찾았다');
STUB = STUB.replace(OLDC, "clients:[{id:'c1',advisor_id:'u1',name_masked:'이*본',consent_status:'none',created_at:'2026-09-03T00:00:00Z'}]};");
const NAMES = /홍길동|홍길순|김견본|이견본|박견본/;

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
    await CLK.pin(ctx, 9);
    await ctx.addInitScript(() => { try { localStorage.setItem('apex_home_v2', '1'); localStorage.setItem('apex_ar_brief_off', '1'); } catch (e) {} });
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
    await page.waitForTimeout(700);
    await page.addStyleTag({ content: '#arBriefOvl,#mcPop{display:none!important}' });
    const st = () => page.evaluate(() => {
      const c = document.querySelector('.hv2 .tdn-card');
      return {
        nav: !!document.querySelector('#hv2.hv2-nav'), cards: document.querySelectorAll('.hv2 .tdn-card').length,
        k: c ? c.getAttribute('data-k') : '', t: c ? ((c.querySelector('.tdn-t') || {}).textContent || '') : '',
        big: c ? c.querySelectorAll('.tdn-big').length : 0, li: document.querySelectorAll('.hv2 .tdn-rail li').length,
        dn: document.querySelectorAll('.hv2 .tdn-rail li.dn').length, steps: HOME_V2.tdnSteps().length,
        first: (HOME_V2.tdnSteps()[0] || {}).k, last: (HOME_V2.tdnSteps().slice(-1)[0] || {}).k,
        side: document.body.classList.contains('cus-side'), alm: ((document.querySelector('.hv2 .tdn-alm') || {}).textContent || ''),
        mis: !!document.querySelector('.hv2 .hv2-g'), ls: localStorage.getItem('apex_home_nav')
      };
    });
    const click = async (sel, re) => page.evaluate(([s, r]) => { const b = [...document.querySelectorAll(s)].find(x => new RegExp(r).test(x.textContent || '')); if (b) { b.click(); return true; } return false; }, [sel, re]);

    /* [1] */
    let S = await st();
    is(!S.nav && S.mis, '[1] 자동 점검 브라우저 · 고른 적 없음 → 예전 전체 화면');
    is(await click('.hv2 .tdn-back', '오늘 내비로'), '[1] 맨 위 「🧭 오늘 내비로」 단추가 섬');
    await page.waitForTimeout(500);
    S = await st();
    is(S.nav && S.ls === '1', '[1] 누르면 내비 · 이 기기에 남음 (' + S.ls + ')');

    /* [2][3] */
    is(S.cards === 1, '[2] 지금 할 일 카드는 한 장 (' + S.cards + ')');
    is(S.li === S.steps && S.steps >= 4, '[3] 길의 칸 수 = tdnSteps (' + S.li + ' / ' + S.steps + ')');
    is(S.first === 'yrv' && S.last === 'end', '[3] 첫 칸 어제 돌아보기 · 끝 칸 마감 (' + S.first + ' · ' + S.last + ')');
    is(S.k === 'yrv', '[4] 처음엔 ☀️ 어제 돌아보기 (' + S.k + ')');

    /* [4] */
    is(await click('.hv2 .tdn-card button', '봤어요'), '[4] 「봤어요」 를 누름');
    await page.waitForTimeout(400); S = await st();
    is(S.k === 'goal' && S.big === 1, '[4] 저절로 🎯 오늘 목표 · 큰 단추 하나 (' + S.k + ' · ' + S.big + ')');
    is(await click('.hv2 .tdn-card .tdn-big', '시작'), '[4] 「좋아요 — 시작」 을 누름');
    await page.waitForTimeout(400); S = await st();
    is(S.k === 'p' && NAMES.test(S.t), '[4] 저절로 사람 한 분 — 「' + S.t.trim() + '」');
    is(S.big === 1, '[2] 사람 카드도 큰 단추 하나 (' + S.big + ')');
    is(S.dn === 2, '[4] 길에 ✓ 둘 (' + S.dn + ')');

    /* [6] */
    is(/30분 뒤/.test(S.alm) && /김견본/.test(S.alm), '[6] 약속 30분 전 ⏰ 띠 — 「' + S.alm.trim() + '」');

    /* [5] */
    const t1 = S.t;
    is(await click('.hv2 .tdn-card .tdn-sm button', '나중에'), '[5] 「⏭ 이분은 나중에」 를 누름');
    await page.waitForTimeout(500); S = await st();
    is(S.k === 'p' && S.t !== t1 && NAMES.test(S.t), '[5] 다른 분이 저절로 — 「' + S.t.trim() + '」');
    const dn0 = S.dn, t2 = S.t;
    await page.evaluate(() => { const L = HOME_V2.tdnSteps(); const at = L.find(s => s.k === 'p' && !s.dn && !s.sk); if (at) hmQfin(at.x.key); });
    await page.waitForTimeout(500); S = await st();
    is(S.dn === dn0 + 1, '[5] 끝내면 길에 ✓ 하나 더 (' + dn0 + ' → ' + S.dn + ')');
    is(S.k === 'p' && S.t !== t2, '[5] 다음 분이 저절로 — 「' + S.t.trim() + '」');

    /* [7] */
    if (w >= 1280) {
      is(!S.side && !(await page.evaluate(() => !!document.getElementById('cusSide'))), '[7] 내비면 오른쪽 고객 창 칸 없음');
    }

    /* [8] */
    await page.evaluate(() => HOME_V2.tdnPick(HOME_V2.tdnSteps().length - 1)); await page.waitForTimeout(300); S = await st();
    is(S.k === 'end', '[8] 길에서 🌙 마감을 누르면 마감 장 (' + S.k + ')');
    is(await click('.hv2 .tdn-card .tdn-big', '오늘 끝'), '[8] 「오늘 끝 ✓」 을 누름');
    await page.waitForTimeout(300);
    const endDn = await page.evaluate(() => !!HOME_V2.tdnSteps().slice(-1)[0].dn);
    is(endDn, '[8] 마감 칸에 ✓');

    /* [9] */
    is(await click('.hv2 .tdn-all', '오늘 전체 보기'), '[9] 「☰ 오늘 전체 보기」 를 누름');
    await page.waitForTimeout(700); S = await st();
    is(!S.nav && S.mis && S.ls === 'all', '[9] 예전 칸 그대로 · 이 기기에 남음 (' + S.ls + ')');
    if (w >= 1280) is(S.side, '[7] 전체 화면에선 오른쪽 고객 창 칸이 그대로 섬 — 문은 내비 이름표 하나');

    /* [10] */
    const E = hardErr(errs);
    is(E.length === 0, '[10] 콘솔 에러 0건' + (E.length ? ' — ' + E.slice(0, 3).join(' | ') : ''));
    await ctx.close();
  }
  await browser.close(); server.close();
  console.log(bad ? '\n✗ ' + bad + '가지가 어긋났습니다' : '\n오늘 내비 점검 통과');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
