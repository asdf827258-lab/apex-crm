/* check-homeflow.js — 🧭 오늘 화면 → 도구 「상담 흐름」 이 이어지나 (판 X1002)

   사장님 말씀 (2026-12-17) 「머지되면 오늘 화면에도 연결흐름 만들어줘」 — 도구에 세운 TA → CS 흐름(판 X1001)을
   오늘 화면의 📋 단계별 칸에서 바로 타고 들어가게 합니다.

   재는 것 (진짜 app/index.html 을 띄워서 · 바깥은 안 부름 · 폰 390 · PC 1440)
     [1] 📋 단계별 아래 「🧭 단계마다 여는 메뉴 · 도구에서 흐름으로」 한 줄이 서고 눌림 → 도구로 가서 흐름 판이 섬
     [2] 단계 칸(TA · AP · PC · 증권전달 · CS)을 누른 판에 「이 단계에서 여는 메뉴」 ①②③ —
         도구 흐름의 그 칸 앞 셋과 <b>같은 메뉴</b>(도구에서 차례를 바꾸면 여기도 바뀜) · 누르면 그 화면이 열림
     [3] 「도구에서 흐름 전체 보기」 → 도구 · 그 칸에 표시가 붙고 화면 안에 들어와 있음
   ★ 도구 흐름(tools-guide.js)은 자동 점검 브라우저에선 꺼지므로, 여기서는 사람 브라우저처럼 띄웁니다. */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), PORT = 8917;
const SM = fs.readFileSync(path.join(__dirname, 'smoke.js'), 'utf8');
const STUB = eval(SM.match(/const STUB = (`[^`]*`);/)[1]);   /* 로그인 · 서버를 흉내 내는 판은 smoke.js 한 곳에서 빌림 */
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/json' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/app/index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}).listen(PORT);
const fail = [];
const ok = (c, m) => { if (!c) { fail.push(m); console.log('  ✗ ' + m); } else console.log('  ✓ ' + m); };
const STAGES = [['ta', 'TA'], ['ap', 'AP'], ['pc', 'PC'], ['pdel', '증권전달'], ['cs', '소개완료']];

async function boot(browser, vp, errs) {
  const ctx = await browser.newContext({ viewport: vp });
  await ctx.addInitScript(() => { Object.defineProperty(navigator, 'webdriver', { get: () => false }); });
  /* 🧭 판 X1043 — 사람 기기의 기본은 오늘 내비(한 장씩) · 이 자가 재는 것은 전체 화면이라 「오늘 전체 보기」 를 고른 기기로 둠 (내비는 check-todaynav) */
  await ctx.addInitScript(() => { try { localStorage.setItem('apex_home_nav', 'all'); } catch (e) {} });
  await ctx.route('**://**', r => (/^https?:\/\/127\.0\.0\.1[:/]/.test(r.request().url()) ? r.continue() : r.abort()));
  const p = await ctx.newPage();
  p.on('pageerror', e => errs.push(vp.width + ': ' + e.message.split('\n')[0]));
  await p.addInitScript(STUB);
  await p.goto('http://127.0.0.1:' + PORT + '/app/index.html#home', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.waitForFunction(() => typeof go === 'function' && window.HOME_V2 && window.TOOLS_GUIDE, null, { timeout: 60000 });
  await p.evaluate(() => {
    setInterval(() => document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide,#arBriefOvl,#mcPop').forEach(x => x.remove()), 200);
    window.toast = function () {};
    OS.profile = { id: 'smoke', name: '점검', role: 'owner', plan: 'vip' }; OS.session = { user: { id: 'smoke' } };
    try { AR.loaded = true; AR.db = AR.db || []; } catch (e) {}
    go('home');
  });
  await p.waitForTimeout(1200);
  return { p, ctx };
}
/* 눈에 보이고 손가락이 닿나 — 가운데 점이 그 단추에 맞나 */
const hit = (p, sel) => p.evaluate(s => {
  const e = document.querySelector(s); if (!e) return false;
  e.scrollIntoView({ block: 'center' });
  const r = e.getBoundingClientRect(); if (!r.width || !r.height) return false;
  const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
  return !!t && (t === e || e.contains(t));
}, sel);
const flowOn = p => p.evaluate(() => { const c = document.querySelector('#tgCard.tg-fl'); return !!c && c.getBoundingClientRect().height > 0; });

(async () => {
  const browser = await chromium.launch(), errs = [];
  for (const vp of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
    console.log('\n── ' + vp.width + 'px');
    let { p, ctx } = await boot(browser, vp, errs);

    console.log('[1] 📋 단계별 → 도구 흐름');
    const strip = await p.$$eval('.stm button', bs => bs.filter(b => /도구에서 흐름/.test(b.textContent)).length);
    ok(strip === 1, '단계별 칸 아래 「도구에서 흐름으로」 한 줄');
    await p.evaluate(() => { const b = [...document.querySelectorAll('.stm button')].find(b => /도구에서 흐름/.test(b.textContent)); if (b) b.setAttribute('data-hf', 'strip'); });
    ok(await hit(p, '[data-hf="strip"]'), '손가락이 닿음(가려지지 않음)');
    if (strip) { await p.click('[data-hf="strip"]'); await p.waitForTimeout(900); }
    ok(await flowOn(p), '누르면 도구 「상담 흐름」 이 섬');

    console.log('[2] 단계 칸 → 이 단계에서 여는 메뉴 = 도구 흐름의 그 칸 앞 셋');
    for (const [k, st] of STAGES) {
      await p.evaluate(() => { HOME_V2.close && HOME_V2.close(); go('home'); }); await p.waitForTimeout(500);
      await p.evaluate(k => HOME_V2.stmPop(k), k); await p.waitForTimeout(300);
      const r = await p.evaluate(st => {
        const box = document.querySelector('#hv2Sheet');
        const sec = box && [...box.querySelectorAll('div')].find(d => /이 단계에서 여는 메뉴/.test((d.firstElementChild || {}).textContent || ''));
        const shown = sec ? [...sec.querySelectorAll('button')].filter(b => !/흐름 전체/.test(b.textContent)).map(b => (b.getAttribute('onclick') || '').match(/go\('([^']+)'\)/)).map(m => m && m[1]) : null;
        const c = TOOLS_GUIDE.col(st);
        return { shown, want: c ? c.items.slice(0, 3).map(x => x.id) : null, label: c && c.label, all: !!sec && [...sec.querySelectorAll('button')].some(b => /흐름 전체/.test(b.textContent)) };
      }, st);
      ok(r.shown && r.want && r.want.length && JSON.stringify(r.shown) === JSON.stringify(r.want) && r.all, k + ' → ' + (r.label || '?') + ' ①②③ ' + (r.shown || []).join(' · ') + ' + 흐름 전체 보기');
    }
    /* 도구에서 차례를 바꾸면 오늘에도 따라옴 — 따로 고른 목록이 아님 */
    const moved = await p.evaluate(() => {
      const c = TOOLS_GUIDE.col('AP'), m = TOOLS_GUIDE.my(), L = c.items.map(x => x.id); const t = L[3]; L.splice(3, 1); L.unshift(t);
      m.box[TOOLS_GUIDE.keyOf(TOOLS_GUIDE.boxes()[c.i])] = L; localStorage.setItem('apex_tg_my_' + navWho(), JSON.stringify(Object.assign(m, { at: Date.now() })));
      HOME_V2.stmPop('ap');
      const b = document.querySelector('#hv2Sheet .sfl-r button, #hv2Sheet button[onclick*="go("]');
      const first = [...document.querySelectorAll('#hv2Sheet button')].map(b => (b.getAttribute('onclick') || '').match(/go\('([^']+)'\)/)).filter(Boolean)[0];
      const back = first && first[1];
      localStorage.removeItem('apex_tg_my_' + navWho());
      return { back, t };
    });
    ok(moved.back === moved.t, '도구 흐름에서 AP 칸 차례를 바꾸면 오늘 판 ①도 바뀜(같은 한 곳) — ' + moved.t);
    await p.evaluate(() => HOME_V2.stmPop('ap')); await p.waitForTimeout(300);
    const firstId = await p.evaluate(() => TOOLS_GUIDE.col('AP').items[0].id);
    await p.evaluate(() => { const b = [...document.querySelectorAll('#hv2Sheet button')].find(b => /go\('/.test(b.getAttribute('onclick') || '')); b && b.setAttribute('data-hf', 'm1'); });
    await p.click('[data-hf="m1"]'); await p.waitForTimeout(900);
    ok(await p.evaluate(id => location.hash === '#' + id || (typeof curTab !== 'undefined' && curTab === id), firstId), '① 을 누르면 그 화면이 열림 — ' + firstId);

    console.log('[3] 흐름 전체 보기 → 그 칸');
    await p.evaluate(() => go('home')); await p.waitForTimeout(500);
    await p.evaluate(() => HOME_V2.stmPop('pc')); await p.waitForTimeout(300);
    await p.evaluate(() => { const b = [...document.querySelectorAll('#hv2Sheet button')].find(b => /흐름 전체/.test(b.textContent)); b && b.setAttribute('data-hf', 'all'); });
    await p.click('[data-hf="all"]'); await p.waitForTimeout(1200);
    const f = await p.evaluate(() => {
      const c = document.querySelector('#tgCard .tg-col.fo'); if (!c) return null;
      const r = c.getBoundingClientRect(); return { n: c.dataset.tgCol, inView: r.top < innerHeight - 80 && r.bottom > 80 };
    });
    ok(await flowOn(p) && f && /^PC/.test(f.n), 'PC 칸에 표시 — ' + (f && f.n));
    ok(f && f.inView, '그 칸이 화면 안에 들어와 있음(내려 찾지 않아도 됨)');
    await ctx.close();
  }
  ok(!errs.length, '페이지 오류 없음' + (errs.length ? ' — ' + errs.slice(0, 3).join(' | ') : ''));
  await browser.close(); srv.close();
  console.log(fail.length ? '\n✗ ' + fail.length + '건 어긋남' : '\n✓ 오늘 단계 칸 → 도구 상담 흐름으로 이어집니다.');
  process.exit(fail.length ? 1 : 0);
})().catch(e => { console.error(e); srv.close(); process.exit(1); });
