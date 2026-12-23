/* check-pcboard.js — 📋 단계별 · 12월 한 판(B′) · 📝 PC 띠 · PC 한 판 · 컨셉 · 목표업적 · 고객 창 「할 일 띠」 (판 X1039)

   사장님 말씀 (2026-12-18)
     「단계별 밑에 월별 영업활동도 같이 전체적으로 보면서 체크 좋은데 어떻게 하면 크기나 가독성을 더 올릴까 …
       PC 누르면, 컨셉 + 목표업적 입력하는 칸을 단계별과 월별 영업활동 같이 만들어서 같이 터치하고 관리할 수 있도록」
     → 「우선 B인데 조금 더 다듬고 PC는 누르면 고객 누르면 어떻게 되는지 재구성해줘」
     → 목각 docs/mokgak/단계월별_PC컨셉.html · docs/mokgak/고객창_할일모드.html 「응 목각대로 하고, 디자인은 다듬고」.

   진짜 앱(app/index.html · home-v2.js · cus-v2.js)을 견본 서버(check-crmsave 의 것 · 가짜 이름 다섯 분)로 띄워 <b>눌러서</b> 잽니다.
     [1] 단계 표 — 「지금」·「12월」 두 줄이 갈라 서고 다섯 칸(TA · AP · PC · 증권전달 · CS) 같은 차례 · 12월 수 = 그 달 영업활동(actData 한 곳) (판 X1103 부터 갈라 섬)
     [2] ★ 표 바로 밑 📝 PC 띠 — 「PC N분」 의 N 이 12월 영업활동 PC 칸과 같은 자(actData().pc) · 목표업적 합 · 컨셉 a/N
     [3] ★ PC 띠를 누르면 PC 한 판 — 「지금 PC 전부」 줄 수 = N · 줄마다 🎯 컨셉 · 💰 목표업적 단추
     [4] ★★ 컨셉 칩 + 목표업적 만원 → 저장 → 서버 문 pipeline_save 하나에 {concept, expect_premium(원)} · 손의 줄도 바뀜 · 띠 글도 바뀜
     [5] ★ 서버에 컨셉 칸이 없으면(concept undefined) 컨셉 칸을 안 세움 — 적어도 안 남는 칸을 세우지 않음 (1번)
     [6] ★★ 「▶ 차례로 보기」 → 고객 창 맨 위 「📝 PC 관리」 띠(컨셉 · 목표업적 · ✓ 계약됐어요) · 맨 아래 「다음 PC 분」 → 누르면 다른 분 창
     [7] ★ 오늘 이름으로 연 창의 띠는 「오늘 할 일」 한 줄 — 몇 번째인지는 맨 아래 띠 한 곳(같은 수를 두 번 안 적음 · 5번)
     [8] ★ 차례 안에서 「다음엔 언제?」 를 고르면 「· 다음 분 →」 — 누르면 저장한 뒤 다음 분 창
     [9] 콘솔 에러 0건 */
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

  for (const [w, h, label] of [[390, 844, '폰'], [1280, 800, '넓은 화면']]) {
    head(`[${w}×${h}] ${label}`);
    const ctx = await browser.newContext(CLK.ctxOpt({ viewport: { width: w, height: h }, hasTouch: w < 500 }));
    await CLK.pin(ctx, 8);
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
    await page.waitForTimeout(600);
    await page.addStyleTag({ content: '#arBriefOvl,#mcPop{display:none!important}' });
    /* 견본: 홍길순(d2)도 PC 로 · 이견본(d4)은 컨셉 · 목표업적이 적힌 분 · 서버 문 부름을 적어 둠 */
    await page.evaluate(() => {
      AR.db.forEach(r => { if (r.id === 'd2') { r.stage = 'PC'; r.k = 'PC'; r.concept = ''; r.expect = 0; } if (r.id === 'd4') { r.concept = '치료비 통장'; r.expect = 300000; } });
      window.__rpc = []; const sb = osClient(); const o = sb.rpc.bind(sb);
      sb.rpc = (n, a) => { window.__rpc.push([n, JSON.parse(JSON.stringify(a || {}))]); return o(n, a); };
      HOME_V2.paint();
    });
    await page.waitForTimeout(300);
    const pcN = await page.evaluate(() => HOME_V2.actData().pc.length);

    /* [1] 🧭 판 X1103 — 사장님 말씀 (2026-12-21) 「총 현재현황 / 이번달현황 그냥 분리해」.
           판 X1058 은 「N월 n」 을 칸 안에 넣었는데(두 층), 그 뒤에 사장님이 갈라 세우라 하셨습니다.
           ★ 이 자가 지키는 것은 「꼴」 이 아니라 — 다섯 칸이 같은 차례로 서고 · 그 달 수를 actData 한 곳에서만 가져오고 ·
             같은 수를 두 번 안 적는 것입니다 (5번 · 8번). 그래서 어느 줄에 섫든 그 줄에서 잽니다. */
    const T1 = await page.evaluate(() => {
      const s = document.querySelector('.hv2 .stm'); if (!s) return null;
      const ky = b => ((b.getAttribute('onclick') || '').match(/'(\w+)'/) || [0, ''])[1];
      const r1 = s.querySelector('.stm-r.stm1'), bs = r1 ? [...r1.querySelectorAll('button')] : [];
      const mr = s.querySelector('.act.stmmon .act-r'), ms = mr ? [...mr.querySelectorAll('button')] : [];
      const D = HOME_V2.actData(), M = { ta: D.taN, ap: D.ap.length, pc: D.pc.length, pdel: D.pdel.length, cs: D.cs.length };
      return { n1: bs.length, o1: bs.map(ky).join(','), n2: ms.length, o2: ms.map(ky).join(','),
        same: ms.length === 5 && ms.every(b => +(((b.querySelector('b') || {}).textContent || '').trim()) === M[ky(b)]),
        twice: bs.some(b => /\d+\uc6d4\s*\d/.test(b.innerText || '')),
        grid: r1 ? getComputedStyle(r1).gridTemplateColumns.split(' ').length : 0 };
    });
    is(T1 && T1.n1 === 5 && T1.o1 === 'ta,ap,pc,pdel,cs' && T1.n2 === 5 && T1.o2 === T1.o1 && T1.same && !T1.twice && T1.grid === 5,
      '[1] 단계 표 — 「지금」·「12월」 두 줄이 갈라 서고 다섯 칸 같은 차례 · 12월 수 = 그 달 영업활동(actData 같은 자) · 같은 수를 칸 안에 또 안 적음 ← ' + JSON.stringify(T1));

    /* [2] */
    const bar = await page.evaluate(() => { const b = document.querySelector('.hv2 .stm .pcbar'); return b ? b.innerText.replace(/\s+/g, ' ') : ''; });
    is(new RegExp('PC ' + pcN + '분').test(bar) && /목표업적 30만/.test(bar) && /컨셉 1\/2/.test(bar), '[2] 표 밑 📝 PC 띠 — PC ' + pcN + '분(12월 영업활동 PC 와 같은 자) · 목표업적 합 · 컨셉 ← ' + bar);

    /* [3] */
    await page.evaluate(() => { const b = document.querySelector('.hv2 .stm .pcbar'); if (b) b.click(); });   /* 덮는 안내 창(첫 시작 · 내가 할 일)이 떠도 그 단추를 누름 */ await page.waitForTimeout(400);
    await page.evaluate(() => { const b = [...document.querySelectorAll('#hv2Sheet .pctab button')].find(x => /전부/.test(x.textContent)); if (b) b.click(); });
    await page.waitForTimeout(300);
    const B3 = await page.evaluate(() => { const sh = document.getElementById('hv2Sheet'); return { h1: (sh.querySelector('h1') || {}).textContent || '', rows: sh.querySelectorAll('.pcrow .fx').length,
      cf: [...sh.querySelectorAll('.pcrow .fx')].every(f => /컨셉|🎯/.test(f.textContent) && /목표/.test(f.textContent)) }; });
    is(/PC 한 판/.test(B3.h1) && B3.rows === pcN && B3.cf, '[3] PC 한 판 — 지금 PC 전부 ' + B3.rows + '줄 · 줄마다 컨셉 · 목표업적');

    /* [4] */
    await page.evaluate(() => { const b = [...document.querySelectorAll('#hv2Sheet .pcrow .fx button')].find(x => /컨셉 ＋/.test(x.textContent)); if (b) b.click(); });
    await page.waitForTimeout(300);
    await page.evaluate(() => { const b = [...document.querySelectorAll('#hv2Cf button')].find(x => x.textContent === '간병'); if (b) b.click(); const i = document.getElementById('hv2Num'); if (i) i.value = '20'; });
    await page.evaluate(() => { const b = [...document.querySelectorAll('#hv2Sheet .btn.p')].find(x => /저장/.test(x.textContent)); if (b) b.click(); });
    await page.waitForTimeout(500);
    const R4 = await page.evaluate(() => ({ rpc: window.__rpc.filter(x => x[0] === 'pipeline_save'), row: (() => { const r = AR.db.find(x => x.id === 'd2'); return { cf: r.concept, ex: r.expect }; })(),
      bar: (document.querySelector('.hv2 .stm .pcbar') || {}).innerText || '' }));
    const p4 = (R4.rpc[0] || [])[1] || {};
    is(R4.rpc.length === 1 && p4.p_id === 'd2' && p4.p && p4.p.concept === '간병' && p4.p.expect_premium === '200000' && R4.row.cf === '간병' && R4.row.ex === 200000 && /컨셉 2\/2/.test(R4.bar) && /목표업적 50만/.test(R4.bar),
      '[4] 컨셉 · 목표업적 저장 — pipeline_save 한 번 {concept:간병, expect_premium:200000(원)} · 손의 줄 · 띠 글 ← ' + JSON.stringify(p4) + ' · ' + R4.bar.replace(/\s+/g, ' '));

    /* [5] */
    const R5 = await page.evaluate(() => {
      const keep = AR.db.map(r => [r, r.concept]); AR.db.forEach(r => { r.concept = undefined; }); HOME_V2.paint();
      const bar = (document.querySelector('.hv2 .stm .pcbar') || {}).innerText || '';
      HOME_V2.pcEdit('d2'); const sh = document.getElementById('hv2Sheet'); const chips = sh.querySelectorAll('#hv2Cf button').length;
      HOME_V2.close(); keep.forEach(([r, c]) => { r.concept = c; }); HOME_V2.paint();
      return { bar, chips };
    });
    is(!/컨셉/.test(R5.bar) && R5.chips === 0, '[5] 서버에 컨셉 칸이 없으면 띠 · 시트에 컨셉 칸을 안 세움 ← ' + JSON.stringify(R5));
    await page.waitForTimeout(300);

    /* [6] */
    await page.evaluate(() => { HOME_V2.pcBoard('mon'); });
    await page.waitForTimeout(300);
    await page.evaluate(() => { const b = [...document.querySelectorAll('#hv2Sheet .btn.p')].find(x => /차례로 보기/.test(x.textContent)); if (b) b.click(); });
    await page.waitForTimeout(900);
    const S6 = async () => page.evaluate(() => { const t = document.getElementById('cusTodo') || document.getElementById('cusQT'), q = document.getElementById('cusQ');   /* 판 X1058 — 오늘 차례의 할 일 한 줄은 맨 아래 띠 첫 줄(cusQT) */
      return { t: t ? t.innerText.replace(/\s+/g, ' ') : '', q: q ? q.innerText.replace(/\s+/g, ' ') : '', who: OSC.view === 'dbwin' ? 'db:' + CUS_WIN.db : 'cli:' + (OSC.current && OSC.current.id),
        inWin: !!(t && t.closest('#cusOver')), won: t ? !!t.querySelector('button.won') : false }; });
    const a6 = await S6();
    is(/PC 관리/.test(a6.t) && /컨셉/.test(a6.t) && /목표/.test(a6.t) && a6.won && a6.inWin && new RegExp('PC ' + pcN + '분 중 1번째').test(a6.q) && /다음 PC 분/.test(a6.q),
      '[6] 차례로 보기 → 창 맨 위 📝 PC 관리 띠(컨셉 · 목표업적 · ✓ 계약됐어요) · 맨 아래 다음 PC 분 ← ' + a6.t.slice(0, 60) + ' | ' + a6.q);
    await page.evaluate(() => { const b = document.querySelector('#cusQ .cusq-b'); if (b) b.click(); });
    await page.waitForTimeout(900);
    const b6 = await S6();
    is(b6.who !== a6.who && /2번째/.test(b6.q) && /PC 관리/.test(b6.t), '[6] 「다음 PC 분」 → 다른 분 창 · 2번째 ← ' + a6.who + ' → ' + b6.who);

    /* [8] 차례 안에서 다음엔 언제? — 이어진 분(c1)이 PC 차례 첫 분이 되게 다시 시작 */
    await page.evaluate(() => { cusOverClose(); }); await page.waitForTimeout(500);
    await page.evaluate(() => { cusQPcStart(['d4', 'd2'], '청약 서류와 날짜를 잡습니다'); }); await page.waitForTimeout(900);
    const R8 = await page.evaluate(() => { const c = OSC.current; if (!c) return { err: 'no cli', view: OSC.view };
      cusNxAsk(c.id, cshDayPlus(3), '시험'); const b = document.getElementById('cusNxOk'); return { id: c.id, ok: b ? b.textContent : '' }; });
    is(/다음 분 →/.test(R8.ok || ''), '[8] 차례 안의 「다음엔 언제?」 — 「· 다음 분 →」 ← ' + JSON.stringify(R8));
    /* 견본 서버는 고객 쪽 저장(cmSave · upsert)을 못 받습니다 — 저장 자리를 「0.3초 뒤 끝났다」 로 바꿔 <b>저장이 끝난 뒤에</b> 넘어가는지 잽니다 */
    await page.evaluate(() => { window.__cms = []; window.cmSave = function (id, p, cb) { window.__cms.push({ id: id, at: OSC.current && OSC.current.id }); setTimeout(function () { if (cb) cb(); }, 300); }; });
    await page.evaluate(() => { const b = document.getElementById('cusNxOk'); if (b) b.click(); });
    const mid8 = await S6();
    await page.waitForTimeout(1500);
    const a8 = await S6();
    const cms = await page.evaluate(() => window.__cms);
    is(cms.length === 1 && cms[0].id === 'c1' && mid8.who === 'cli:c1' && a8.who === 'db:d2' && /2번째/.test(a8.q),
      '[8] 누르면 그분(c1) 다음 연락을 저장하고 · 저장이 끝난 뒤에 다음 분 창(d2) ← 저장 ' + JSON.stringify(cms) + ' · 누른 즉시 ' + mid8.who + ' → ' + a8.who + ' · ' + a8.q);

    /* [7] */
    await page.evaluate(() => { cusOverClose(); }); await page.waitForTimeout(500);
    await page.evaluate(() => { const L = hmLeft().list; cusQOpen(L[0]); }); await page.waitForTimeout(900);
    const a7 = await S6();
    is(a7.t && /오늘 (할 일|약속)/.test(a7.t) && !/분 중|\/ \d+분|\d+번째/.test(a7.t) && /오늘 볼 분 \d+분 중/.test(a7.q),
      '[7] 오늘 이름으로 연 창 — 띠는 할 일 한 줄 · 몇 번째는 맨 아래 띠 한 곳 ← ' + a7.t.slice(0, 50) + ' | ' + a7.q);

    is(hardErr(errs).length === 0, '[9] 콘솔 에러 0건' + (errs.length ? ' ← ' + hardErr(errs).slice(0, 3).join(' / ') : ''));
    await ctx.close();
  }
  await browser.close(); server.close();
  console.log(bad ? '\n✗ ' + bad + '개 어긋남' : '\n📋 단계별 · 12월 한 판 · PC 한 판 · 할 일 띠 점검 통과');
  process.exit(bad ? 1 : 0);
})();
