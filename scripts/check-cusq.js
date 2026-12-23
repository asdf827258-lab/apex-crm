/* check-cusq.js — ⏭ 오늘에서 띄운 고객 창에서 <b>다음 분으로</b> 이어지는가 (판 X843)

   사장님 말씀 (2026-12-12) 「고객창을 오늘에서 띄우고, 여기서 한번에 정리하고 DB통합CRM은 빽으로 두는것으로 하고 해보자 !」
   여태 한 분을 정리하면 ✕ → 오늘 → 「이분 끝」 → 다음 이름(한 분에 세 번)이었습니다.

   재는 것 (폰 390 · 넓은 화면 1280 · 견본 서버는 check-crmsave 의 것 · 가짜 이름 다섯 분)
     [1] 오늘 줄 첫 분을 오늘 이름 단추와 같은 길(HOME_V2.crm)로 열면 창 맨 아래에 「오늘 볼 분 N분 중 1번째」 와 「✅ 이분 끝 · 다음 분 ○○ ›」 가 선다
     [2] ★★ 띠만 눌러 끝까지 간다 — 누를 때마다 <b>다른 분</b>의 창이 그 자리에 서고(창은 안 닫힘) 끝낸 수가 는다 · 마지막엔 「다 보셨습니다」
     [3] ★ 이어진 분(배정 줄 d4 ↔ 고객 365일 c1)은 오늘 줄에 두 번 서도 <b>한 번</b>에 끝 — 다음 분이 또 같은 분이 아니다
     [4] ★ 수는 오늘 화면과 같은 곳(hmLeft)에서 — 띠의 N · 몇 번째가 hmLeft().all · done+1 과 같다
     [5] 고객 화면에서 연 창(오늘 위가 아님)에는 띠가 없다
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

/* 🧭 판 X1118 — <b>띠에서 「다음 분」 으로 가는 길은 여기 한 곳</b> (걸개를 흩어 놓지 않습니다 · 8번).
   판 X1116 부터 「✅ 이분 끝」 은 오늘 적힌 것이 없으면 <b>「무엇을 하셨나요?」 를 먼저 묻습니다</b>
   (적을 곳이 있는 분께만 — 고객 줄이 없는 배정 분은 그냥 넘어갑니다).
   그래서 <b>사람이 보는 대로</b> 따라갑니다 — 단추를 누르고, 물음이 서면 결과를 하나 고릅니다.
   ⚠ 「단추가 하나 더 생겼나」 를 재지 않습니다. 재는 것은 <b>다음 분으로 갔는가</b> 입니다. */
const BAR = { btn: '#cusQ .cusq-b', ask: '#cusQ .cusq-ask .t-chip', skip: '그냥 넘기기' };
const barNext = async (page) => {
  await page.$eval(BAR.btn, e => e.click());
  await page.waitForTimeout(260);
  return page.evaluate((s) => {
    const cs = Array.prototype.slice.call(document.querySelectorAll(s.ask));
    if (!cs.length) return '';
    const real = cs.filter(c => (c.textContent || '').trim() !== s.skip);
    const c = real[0] || cs[0], t = (c.textContent || '').trim();
    c.click(); return t;
  }, BAR);
};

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

  for (const [w, h, label] of [[390, 844, '폰'], [1280, 800, '넓은 화면']]) {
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
    const Q0 = await page.evaluate(() => hmLeft().list.map(x => ({ k: x.k, id: x.id || x.db || '', key: x.key, t: x.t })));
    is(Q0.length >= 3, '[1] 오늘 줄에 사람이 셋 이상 섰다 — ' + Q0.map(x => x.key).join(' · '));
    const f = Q0[0] || {};
    await page.evaluate(([id, key]) => HOME_V2.crm(id, key), [(f.k === 'db' || f.k === 'appt') ? f.id : '', f.key || '']);
    await page.waitForFunction(() => document.querySelector('#cusOver.on #cusQ'), null, { timeout: 8000 }).catch(() => {});
    const read = () => page.evaluate(() => {
      const b = document.getElementById('cusQ'), w = document.getElementById('cusWin'), H = hmLeft();
      return { bar: b ? b.innerText.replace(/\s+/g, ' ').trim() : '', btn: !!document.querySelector('#cusQ .cusq-b'), on: !!(window.CUS_OVER && CUS_OVER.on),
        who: w ? (w.getAttribute('data-db') || ('cli:' + (OSC.current && OSC.current.id))) : '', all: H.all, done: H.done, left: H.n };
    });
    let r = await read();
    is(r.on && /오늘 볼 분 \d+분 중 1번째/.test(r.bar) && /이분 끝 · 다음 분 .+ ›/.test(r.bar), '[1] 첫 분 창 맨 아래 띠 — 「' + r.bar + '」');
    is(new RegExp('오늘 볼 분 ' + r.all + '분 중 ' + (r.done + 1) + '번째').test(r.bar), '[4] 띠의 수가 hmLeft 와 같다 (all ' + r.all + ' · done ' + r.done + ')');
    const seen = [r.who]; let steps = 0, okInc = true, okNew = true;
    while (r.btn && steps < 10) {
      const before = r;
      await barNext(page);                      /* 단추 → (물음이 서면) 결과 한 칸 — 걸개는 맨 위 BAR 한 곳 */
      await page.waitForTimeout(900);
      await page.evaluate(() => { const b = document.getElementById('hmBlankBox'); if (b) { b.classList.remove('on'); b.innerHTML = ''; } });
      r = await read(); steps++;
      if (!(r.done > before.done)) okInc = false;
      if (r.left) { if (seen.indexOf(r.who) >= 0) okNew = false; seen.push(r.who); }
      if (!r.on) break;
    }
    is(r.on, '[2] 띠를 눌러 가는 동안 창이 닫히지 않았다');
    is(okNew, '[2][3] 누를 때마다 <b>다른 분</b> 창 — ' + seen.join(' → '));
    is(okInc, '[2] 누를 때마다 끝낸 수가 는다');
    is(!r.left && /다 보셨습니다/.test(r.bar) && !r.btn, '[2] 마지막엔 「다 보셨습니다」 · 단추 없음 — 「' + r.bar + '」 (누른 수 ' + steps + ')');
    is(steps > 0 && steps < Q0.length, '[3] 이어진 분은 한 번에 끝 — 줄 ' + Q0.length + '개를 ' + steps + '번 눌러 끝냄');
    /* [5] 고객 화면에서 연 창 */
    await page.evaluate(() => { try { cusOverClose(); } catch (e) {} });
    await page.waitForTimeout(300);
    await page.evaluate(() => { go('clients'); });
    await page.waitForTimeout(500);
    await page.evaluate(() => cusGo({ db: 'd1' }));
    await page.waitForTimeout(700);
    const r5 = await page.evaluate(() => ({ win: !!document.getElementById('cusWin'), over: !!(window.CUS_OVER && CUS_OVER.on), bar: !!document.getElementById('cusQ') }));
    is(r5.win && !r5.over && !r5.bar, '[5] 고객 화면에서 연 창에는 띠가 없다 — ' + JSON.stringify(r5));
    is(hardErr(errs).length === 0, '[6] 콘솔 에러 0건' + (hardErr(errs).length ? ' — ' + hardErr(errs).slice(0, 3).join(' | ') : ''));
    await ctx.close();
  }
  await browser.close(); server.close();
  console.log(bad ? '\n✗ ' + bad + '개 어긋남' : '\n⏭ 고객 창 다음 분 점검 통과');
  process.exit(bad ? 1 : 0);
})();
