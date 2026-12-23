/* check-cusband.js — 🪜 고객 창 맨 위 <b>단계 띠</b>가 사장님이 정하신 뜻대로 서는가 (판 X857)

   사장님 말씀 (2026-12-12) 「단계 띠 진행해」 · 「pc가 청약 / cs는 고객관리 야」 ·
   「증권전달 소개 고객관리가 cs야」.
   뜻을 아는 곳은 apex-stage.js 의 POS 하나 — 이 자는 <b>눈에 보이는 결과</b>로 잽니다(8번):
   어느 단추가 「지금」 으로 켜지나 · 그 아래 도구 줄에 무엇이 서나 · 누르면 어디로 가나.

   재는 것 (폰 390×844 · 견본 서버는 check-crmsave 의 것 · 가짜 이름)
     [1] ★ 띠가 고객 창 「✍ 기록 한 칸」 <b>위</b>에 넷(TA · AP · PC · CS)으로 선다 · 이름이 안 잘린다 · 단추는 44px 이상
     [2] ★★ 단계 값 → 「지금」 칸 — 미접촉·부재·TA→TA · AP→AP · <b>PC→PC</b> · <b>계약완료·증권전달·소개완료→CS</b> · 거절→없음(띠 밖이라고 밝힘)
     [3] ★★ 옛 뜻의 「CS」 — 계약일이 없으면 <b>PC(청약)</b> 칸 · 있으면 CS 칸 · 둘 다 「옛 뜻」 이라고 밝히고 바로잡는 단추가 선다
     [4] ★★ 도구 줄의 뜻 — PC 칸엔 「청약」 묶음 도구 · AP 칸엔 「제안」 묶음 도구(판 X858 — 제안은 AP 줄) · CS 칸엔 「소개」(증권전달) 묶음과 사후관리 도구.
         묶음은 apex-stage 의 BOX 를 <b>그 줄의 풀이(sub)</b>로 찾습니다 — 열쇠 이름(st)이 아니라 뜻으로
     [5] 다른 칸을 누르면 그 칸 도구를 미리 본다 — 단계 값은 안 바뀐다 · 「지금」 칸을 누르면 돌아온다 · 창을 다시 열면 미리 보기가 지워진다
     [6] 도구 단추는 메뉴에 있는 것만 · 누르면 창이 닫히고 그 화면으로 간다
     [7] 배정 줄이 없으면 띠를 안 세운다 (1번) · 콘솔 에러 0건 */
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
    const band = () => page.evaluate(() => {
      const w = document.querySelector('#cusOver #cusWin'), b = w && w.querySelector('#cusBand .cusb');
      if (!b) return null;
      const P = [...b.querySelectorAll('.cusb-p')];
      return { y: b.getBoundingClientRect().top, cy: w.querySelector('#cuwCompose').getBoundingClientRect().top,
        pos: P.map(e => e.getAttribute('data-pos')), cur: (b.querySelector('.cusb-p.cur') || {}).getAttribute ? b.querySelector('.cusb-p.cur').getAttribute('data-pos') : '',
        sel: b.getAttribute('data-sel'), cut: P.filter(e => [...e.querySelectorAll('small')].some(s => s.scrollWidth > s.clientWidth + 1)).map(e => e.getAttribute('data-pos')),
        small: [...b.querySelectorAll('button')].filter(e => e.getBoundingClientRect().height < 44).length,
        note: (b.querySelector('.cusb-n') || {}).textContent || '', fix: !!b.querySelector('.cusb-n button'),
        tools: [...b.querySelectorAll('.t-chips [data-tool]')].map(e => e.getAttribute('data-tool')), stage: CUS.db && CUS.db.stage };
    });
    const setSt = (st, won) => page.evaluate(([st, won]) => { CUS.db.stage = st; CUS.db.contracted_at = won || null; CUSB.sel = '';
      document.getElementById('cusBand').innerHTML = cusBandHtml(null); }, [st, won]);
    let b = await band();
    is(!!b && b.pos.join(',') === 'TA,AP,PC,CS', '[1] 띠 넷이 선다 — ' + (b && b.pos.join(' · ')));
    is(!!b && b.y < b.cy, '[1] 「✍ 기록 한 칸」 위 — 띠 ' + (b && Math.round(b.y)) + 'px · 기록 ' + (b && Math.round(b.cy)) + 'px');
    is(!!b && !b.cut.length, '[1] 단추 이름이 안 잘린다' + (b && b.cut.length ? ' — ' + b.cut.join(',') : ''));
    is(!!b && b.small === 0, '[1] 누르는 것 모두 44px 이상' + (b && b.small ? ' — ' + b.small + '개 작음' : ''));
    /* [2] */
    const WANT = { '미접촉': 'TA', '부재': 'TA', 'TA': 'TA', 'AP': 'AP', 'PC': 'PC', '계약완료': 'CS', '증권전달': 'CS', '소개완료': 'CS' };
    const got = {};
    for (const st of Object.keys(WANT)) { await setSt(st); got[st] = (await band()).cur; }
    const miss = Object.keys(WANT).filter(k => got[k] !== WANT[k]);
    is(!miss.length, '[2] 단계 → 지금 칸 — ' + Object.keys(WANT).map(k => k + '→' + got[k]).join(' · '));
    await setSt('거절'); b = await band();
    is(!b.cur && /띠 밖/.test(b.note) && b.fix, '[2] 거절은 「지금」 칸 없음 · 띠 밖이라고 밝힘 — ' + JSON.stringify(b.cur) + ' · ' + b.note.slice(0, 30));
    /* [3] */
    await setSt('CS'); b = await band();
    is(b.cur === 'PC' && /옛 뜻/.test(b.note) && b.fix, '[3] 옛 「CS」(계약일 없음) → PC 칸 · 옛 뜻이라고 밝힘 · 바로잡기 단추 — ' + b.cur);
    await setSt('CS', '2026-11-01'); b = await band();
    is(b.cur === 'CS' && /옛 뜻/.test(b.note), '[3] 옛 「CS」(계약일 있음) → CS 칸 — ' + b.cur);
    /* [4] 도구 줄의 뜻 — BOX 를 풀이(sub)로 찾습니다 */
    const box = await page.evaluate(() => { const nav = id => !!navItemOf(id), f = re => APEX_STAGE.box.filter(r => re.test(r.sub || '')).reduce((a, r) => a.concat(r.items.filter(nav)), []);
      return { cheong: f(/청약/), jean: f(/제안/), sogae: f(/소개/), after: f(/다시 옵니다/) }; });
    const toolsOf = async k => { await page.evaluate(k => cusBandSel(k), k); return (await band()).tools; };
    await setSt('TA');
    const T = { AP: await toolsOf('AP'), PC: await toolsOf('PC'), CS: await toolsOf('CS') };
    const sub = (a, b) => a.length > 0 && a.every(x => b.indexOf(x) >= 0);
    is(sub(box.cheong, T.PC), '[4] PC 칸 = 「청약」 묶음 도구 — ' + box.cheong.join(',') + ' ⊂ ' + T.PC.join(','));
    is(sub(box.jean, T.PC), '[4] PC 칸에 「제안」 묶음 도구 — ' + box.jean.length + '개 (판 X950 — PC = 제안 · 청약)');
    is(sub(box.sogae, T.CS) && sub(box.after, T.CS), '[4] CS 칸 = 「소개」(증권전달) 묶음 + 사후관리 — ' + T.CS.join(','));
    is(!box.jean.filter(x => box.cheong.indexOf(x) < 0).some(x => T.PC.indexOf(x) >= 0), '[4] PC(청약) 칸에 제안서 묶음만의 도구가 안 섞임');
    /* [5] 미리 보기 */
    await setSt('AP');
    await page.$eval('#cusOver .cusb-p[data-pos="CS"]', e => e.click()); b = await band();
    is(b.cur === 'AP' && b.sel === 'CS' && b.stage === 'AP' && sub(box.sogae, b.tools), '[5] 다른 칸을 누르면 그 칸 도구를 미리 봄 · 단계는 그대로 — 지금 ' + b.cur + ' · 보는 칸 ' + b.sel + ' · 단계 ' + b.stage);
    await page.$eval('#cusOver .cusb-p[data-pos="AP"]', e => e.click()); b = await band();
    is(b.sel === 'AP', '[5] 「지금」 칸을 누르면 돌아온다 — ' + b.sel);
    await page.$eval('#cusOver .cusb-p[data-pos="PC"]', e => e.click());
    await open();
    b = await band();
    is(!!b && b.sel === b.cur, '[5] 창을 다시 열면 미리 보기가 지워짐 — 지금 ' + (b && b.cur) + ' · 보는 칸 ' + (b && b.sel));
    /* [6] 도구 단추 */
    const allNav = await page.evaluate(() => [...document.querySelectorAll('#cusOver .cusb [data-tool]')].every(e => !!navItemOf(e.getAttribute('data-tool'))));
    is(allNav && b.tools.length > 0, '[6] 도구 단추는 메뉴에 있는 것만 — ' + b.tools.length + '개');
    /* 메뉴에 없는 이름을 한 칸에 보내 봅니다(설계사가 메뉴 옆에서 보낸 자리 · setMine) — 단추로 서면 안 됩니다 */
    const ghost = await page.evaluate(() => { const keep = APEX_STAGE.mine(); APEX_STAGE.setMine(Object.assign({}, keep, { no_such_tool_x849: 'CS' }));
      CUSB.sel = 'PC'; document.getElementById('cusBand').innerHTML = cusBandHtml(null);
      const has = !!document.querySelector('#cusOver .cusb [data-tool="no_such_tool_x849"]'), ids = APEX_STAGE.posToolIds('PC').indexOf('no_such_tool_x849') >= 0;
      APEX_STAGE.setMine(keep); CUSB.sel = ''; document.getElementById('cusBand').innerHTML = cusBandHtml(null); return { has, ids }; });
    is(ghost.ids && !ghost.has, '[6] 메뉴에 없는 이름은 단추로 안 선다 — 표에는 ' + ghost.ids + ' · 단추 ' + ghost.has);
    const first = b.tools[0];
    await page.$eval('#cusOver .cusb [data-tool]', e => e.click()); await page.waitForTimeout(700);
    const went = await page.evaluate(first => ({ over: !!document.querySelector('#cusOver.on'), tab: lastTab, want: (typeof goMoved === 'function' ? goMoved(first) : first) }), first);
    is(!went.over && went.tab === went.want, '[6] 도구를 누르면 창이 닫히고 그 화면으로 — ' + first + ' → 지금 화면 ' + went.tab);
    /* [7] */
    const none = await page.evaluate(() => { const k = CUS.db; CUS.db = null; const h = cusBandHtml(null); CUS.db = k; return h; });
    is(none === '', '[7] 배정 줄이 없으면 띠를 안 세운다');
    is(hardErr(errs).length === 0, '[7] 콘솔 에러 0건' + (hardErr(errs).length ? ' — ' + hardErr(errs).slice(0, 3).join(' | ') : ''));
    await ctx.close();
  }
  await browser.close(); server.close();
  console.log(bad ? '\n✗ ' + bad + '개 어긋남' : '\n🪜 단계 띠 점검 통과');
  process.exit(bad ? 1 : 0);
})();
