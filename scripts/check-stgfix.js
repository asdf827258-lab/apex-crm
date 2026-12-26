/* check-stgfix.js — 🪜 「단계 바로잡기」 칸이 띠와 <b>같은 뜻</b>으로 서는가 (판 X891)

   사장님 말씀 (2026-12-14) 「단계 바로잡기 화면도 정리해줘」 · 「증권전달 소개 고객관리가 cs야」.
   옛 칸은 단계 값 열 개(옛 「CS」 포함)를 한 줄 고르개로 늘어놓아, 고객 창 띠(TA · AP · PC 청약 · CS 관리)와 말이 달랐습니다.
   뜻을 아는 곳은 apex-stage.js 의 POS 하나 — 이 자는 <b>눈에 보이는 결과</b>로 잽니다(8번).

   재는 것 (폰 390×844 · 견본 서버는 check-crmsave 의 것 · 가짜 이름)
     [1] ★ 고객 창 단계 시트에 칸 넷(TA · AP · PC · CS) + 「띠 밖」(거절) · 칸 안 단추 = POS 의 그 칸 단계 값 그대로
     [2] ★★ 옛 뜻 「CS」 는 <b>고르는 단추로 안 선다</b> · 지금 단계 단추에 표가 붙는다
     [3] ★ 누르면 고르기만 — 바꾸는 단추는 고르기 전엔 잠겨 있고, 고르면 「지금 → 고른 것」 을 말한다 · 지금 것을 다시 누르면 지운다
     [4] ★★ 「바꾸기」 는 hdbTo 하나로만 간다 — 고른 값 그대로 · 단계가 실제로 바뀐다
     [5] ★★ 옛 「CS」 로 적힌 분 — 「옛 뜻(청약)」 이라고 밝히고 PC · 계약완료를 고르라 한다
     [6] 단추 44px 이상 · 글 13px 이상 · 빠른 창 쪽(고객 창 밖)에서도 고른 칩이 바탕과 갈라진다
     [7] 배정 줄이 없으면 단추를 안 세운다 (1번) · 콘솔 에러 0건 */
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
    await page.evaluate(() => { try { localStorage.removeItem('apex_cuw_open_v1'); } catch (e) {} });
    const open = async () => { await page.evaluate(() => { try { cusOverClose(); } catch (e) {} }); await page.waitForTimeout(250);
      await page.evaluate(() => cusGo({ db: 'd4' })); await page.waitForFunction(() => document.querySelector('#cusOver.on #cusWin #cuwCompose'), null, { timeout: 8000 }).catch(() => {}); await page.waitForTimeout(300); };
    await open();
    await open();
    const sheet = () => page.evaluate(() => {
      const box = document.querySelector('#cusOver #cusWin .cstg');
      if (!box) return null;
      const G = [...box.querySelectorAll('.cstg-g')];
      const go = box.querySelector('.cstg-go');
      return { pos: G.map(g => g.getAttribute('data-pos')), chips: G.map(g => [...g.querySelectorAll('[data-st]')].map(b => b.getAttribute('data-st'))),
        cur: [...box.querySelectorAll('[data-st].cur')].map(b => b.getAttribute('data-st')), on: [...box.querySelectorAll('[data-st].on')].map(b => b.getAttribute('data-st')),
        pick: box.getAttribute('data-pick'), dis: !!(go && go.disabled), goT: go ? go.textContent : '', txt: box.textContent,
        small: [...box.querySelectorAll('button')].filter(e => e.getBoundingClientRect().height < 44).length,
        tiny: [...box.querySelectorAll('*')].filter(e => e.childNodes.length && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(e).fontSize) < 13).length,
        id: box.id };
    });
    const openSheet = async () => { await page.evaluate(() => cuwSheet('stage')); await page.waitForTimeout(250); };
    const repaint = () => page.evaluate(() => { const el = document.getElementById('cuwStage'); if (el) el.innerHTML = cuwStageHtml(OSC.current); });
    await openSheet();
    let s = await sheet();
    const P = await page.evaluate(() => APEX_STAGE.pos.map(p => ({ k: p.k, st: p.st.slice() })));
    is(!!s && s.pos.join(',') === P.map(p => p.k).join(',') + ',', '[1] 칸 넷 + 띠 밖 — ' + (s && s.pos.map(x => x || '띠밖').join(' · ')));
    is(!!s && P.every((p, i) => s.chips[i] && s.chips[i].join(',') === p.st.join(',')) && s.chips[P.length].join(',') === '거절',
      '[1] 칸 안 단추 = POS 의 그 칸 값 — ' + (s && s.chips.map(c => c.join('/')).join(' | ')));
    is(!!s && s.id === 'cshStage', '[1] 칸 이름(id) 그대로 — 빠른 창 점검(check-callsheet)이 찾는 자리');
    /* [2] */
    const allSt = s ? [].concat(...s.chips) : [];
    is(!!s && allSt.indexOf('CS') < 0, '[2] 옛 뜻 「CS」 는 고르는 단추로 안 선다');
    is(!!s && s.cur.join(',') === 'PC', '[2] 지금 단계(PC) 단추에 표 — ' + (s && s.cur.join(',')));
    /* [3] */
    is(!!s && s.dis && !s.pick, '[3] 고르기 전엔 바꾸는 단추가 잠겨 있다 — ' + (s && s.goT));
    await page.$eval('#cusOver .cstg [data-st="AP"]', e => e.click()); s = await sheet();
    is(s.on.join(',') === 'AP' && s.pick === 'AP' && !s.dis && /PC → AP/.test(s.goT), '[3] AP 를 고르면 「PC → AP」 — ' + s.goT);
    const st0 = await page.evaluate(() => hdbRow('d4').stage);
    is(st0 === 'PC', '[3] 고르기만으로는 단계가 안 바뀐다 — ' + st0);
    await page.$eval('#cusOver .cstg [data-st="PC"]', e => e.click()); s = await sheet();
    is(!s.on.length && !s.pick && s.dis, '[3] 지금 것(PC)을 다시 누르면 고른 것이 지워진다');
    /* [4] */
    await page.evaluate(() => { window.__to = []; const o = window.hdbTo; window.hdbTo = function (a, b) { __to.push([a, b]); return o.apply(this, arguments); }; });
    await page.$eval('#cusOver .cstg [data-st="AP"]', e => e.click());
    await page.$eval('#cusOver .cstg .cstg-go', e => e.click());
    await page.waitForTimeout(900);
    const to = await page.evaluate(() => ({ to: __to, st: hdbRow('d4').stage }));
    is(JSON.stringify(to.to) === JSON.stringify([['d4', 'AP']]), '[4] hdbTo 로만 간다 — ' + JSON.stringify(to.to));
    is(to.st === 'AP', '[4] 단계가 실제로 바뀌었다 — ' + to.st);
    /* [5] 옛 「CS」 */
    await page.evaluate(() => { hdbRow('d4').stage = 'CS'; hdbRow('d4').contracted_at = null; });
    await openSheet(); await repaint(); s = await sheet();
    is(!!s && /옛 뜻/.test(s.txt) && /PC/.test(s.txt) && /계약완료/.test(s.txt), '[5] 옛 「CS」 — 옛 뜻이라고 밝히고 PC · 계약완료를 고르라 한다');
    is(!!s && !s.cur.length && [].concat(...s.chips).indexOf('CS') < 0, '[5] 옛 「CS」 를 지금 단추로 꾸며 세우지 않는다');
    /* [6] */
    is(!!s && s.small === 0, '[6] 누르는 것 모두 44px 이상' + (s && s.small ? ' — ' + s.small + '개 작음' : ''));
    is(!!s && s.tiny === 0, '[6] 글 13px 이상' + (s && s.tiny ? ' — ' + s.tiny + '곳 작음' : ''));
    const out = await page.evaluate(() => { const d = document.createElement('div'); d.id = 'stgfixOut'; d.innerHTML = cshStageHtml('x', 'd2'); document.body.appendChild(d);
      const b = d.querySelector('[data-st="AP"]'); cshStagePick(b); const card = d.querySelector('.cstg');
      const r = { on: getComputedStyle(b).backgroundColor, card: getComputedStyle(card).backgroundColor, off: getComputedStyle(d.querySelector('[data-st="부재"]')).backgroundColor };
      d.remove(); return r; });
    is(out.on !== out.card && out.on !== out.off, '[6] 고객 창 밖에서도 고른 칩이 갈라진다 — 고름 ' + out.on + ' · 안 고름 ' + out.off + ' · 바탕 ' + out.card);
    /* [7] */
    const none = await page.evaluate(() => cshStageHtml('x', ''));
    is(none.indexOf('data-st') < 0 && /배정 DB 줄/.test(none), '[7] 배정 줄이 없으면 단추를 안 세우고 그렇다고 말한다');
    is(hardErr(errs).length === 0, '[7] 콘솔 에러 0건' + (hardErr(errs).length ? ' — ' + hardErr(errs).slice(0, 3).join(' | ') : ''));
    await ctx.close();
  }
  await browser.close(); server.close();
  console.log(bad ? '\n✗ ' + bad + '개 어긋남' : '\n🪜 단계 바로잡기 점검 통과');
  process.exit(bad ? 1 : 0);
})();
