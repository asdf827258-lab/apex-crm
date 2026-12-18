/* check-todaylist.js — 📇 오늘 볼 분 명단 → 누르면 오른쪽에 그분 고객 창 (판 X1044)

   사장님 말씀 (2026-12-18)
     「한명씩 이 아니라, 우선 고객을 터치하는데 있어서 좋은 시스템들을 다 만들었는데 상품전략기까지 연동시켜서
       오늘 이분에서 고객 한명 한명에 맞게 터치할수 있도록 하는것이 중요하고 중복적인 칸이 있는건 별로고 …
       오늘 고객을 클릭하면 오른쪽에 바로 고객의 현상황 로드맵이 같이 뜨게 하자는거였지 /
       지금 오른쪽은 갖추고 있고, 그걸 맞추어서 같이 띄우자는거지」

   진짜 앱을 견본 서버(check-crmsave 의 것 · 가짜 이름 다섯 분)로 띄워 <b>눌러서</b> 잽니다.
     [1] 넓은 화면(오른쪽 고객 창 칸이 서는 곳) — 「지금 이분」 이 카드 줄이 아니라 명단 · 카드(.qc)는 0장
     [2] ★ 줄 수 = 머리의 「오늘 N분」 = 고객 창 맨 아래 띠가 세는 자(hmLeft) — 같은 물음에 두 답 없음 (5번)
     [3] 줄마다 이름 · 왜 오늘 한 줄 · 600클럽 활동 점수 · 상황이 잡히는 분은 🧭 상품전략 갈래
     [4] ★★ 줄을 누르면 오른쪽에 그분 고객 창(dock) — 창에 그분 이름 · 누른 줄에 불
     [5] ★ 다른 줄을 누르면 창도 불도 그분으로 옮겨 감(한 분만 켜짐 · 이어진 분 두 줄은 함께)
     [6] ★ 창 안 「이분 끝 · 다음 분」 으로 넘어가도 왼쪽 불이 따라감
     [7] ★ 왼쪽에 겹치던 칸(보낼 글 · 결과 단추 · 단계 도구 · 다음 →)이 안 섬 — 그것은 오른쪽 창 한 곳
     [8] 창을 좁히면(1280 아래) 예전 카드 줄로 돌아옴 — 칸이 없는 곳에서 명단만 남지 않음
     [9] 폰 — 예전 카드 그대로 · 명단 없음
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

  for (const [w, h, label] of [[390, 844, '폰'], [1440, 900, '넓은 화면']]) {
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
    const rowsOf = () => page.evaluate(() => [...document.querySelectorAll('#hv2List .ql-r')].map(b => ({ k: b.getAttribute('data-k'), t: b.innerText.replace(/\s+/g, ' '), on: b.classList.contains('on') })));
    if (w < 500) {
      /* [9] */
      const P = await page.evaluate(() => ({ list: !!document.getElementById('hv2List'), qc: document.querySelectorAll('#hv2Rail .qc').length }));
      is(!P.list && P.qc > 0, '[9] 폰은 예전 카드 줄 그대로(카드 ' + P.qc + '장 · 명단 ' + (P.list ? '있음' : '없음') + ')');
    } else {
      /* [1] */
      const P = await page.evaluate(() => ({ list: !!document.getElementById('hv2List'), qc: document.querySelectorAll('.hv2 .qc').length, side: !!document.getElementById('cusSide'),
        hd: ((document.querySelector('.hv2 .qhd span') || {}).textContent || ''), L: hmLeft() }));
      is(P.list && P.qc === 0 && P.side, '[1] 넓은 화면은 명단 · 카드 0장 · 오른쪽 칸 섬 (명단 ' + P.list + ' · 카드 ' + P.qc + ' · 칸 ' + P.side + ')');
      const R = await rowsOf();
      /* [2] */
      const hn = +((P.hd.match(/오늘 (\d+)분/) || [])[1] || -1);
      is(R.length > 1 && R.length === P.L.list.length && hn === P.L.list.length, '[2] 줄 ' + R.length + ' = 머리 「오늘 ' + hn + '분」 = hmLeft ' + P.L.list.length);
      /* [3] */
      const nmOK = R.every(r => /님/.test(r.t)), c6 = R.filter(r => /\dP/.test(r.t)).length, door = R.filter(r => /🧭/.test(r.t)).length;
      is(nmOK && c6 > 0 && door > 0, '[3] 줄마다 이름 · 600클럽 점수 ' + c6 + '줄 · 🧭 상품전략 ' + door + '줄');
      /* [7] */
      const dup = await page.evaluate(() => { const L = document.getElementById('hv2List'); return L ? L.querySelectorAll('.qres,.qmsg,.qsend,.qbtns,.qtools,.needs,.c6x-b,a[href^="tel:"]').length : -1; });
      is(dup === 0, '[7] 왼쪽 명단에 겹치던 칸(보낼 글 · 결과 · 단계 도구 · 다음 →) 0개 (' + dup + ')');
      /* [4] */
      const pick = async (re) => {
        await page.evaluate(re => { const b = [...document.querySelectorAll('#hv2List .ql-r')].find(x => new RegExp(re).test(x.textContent)); b.click(); }, re);
        await page.waitForTimeout(1500);
        return page.evaluate(() => { const o = document.getElementById('cusOver'); return { dock: !!o && o.classList.contains('dock') && o.classList.contains('on'),
          tx: o ? (document.getElementById('cusOverBox') || o).innerText.slice(0, 600) : '' }; });
      };
      /* 창은 그분 이름을 가린 채(김*본)로 세울 수 있습니다 — 첫 글자 · 끝 글자로 봅니다 */
      const hasNm = (tx, nm) => tx.indexOf(nm) >= 0 || new RegExp(nm.charAt(0) + '[*○]+' + nm.slice(-1)).test(tx);
      let A = await pick('김견본'), R1 = await rowsOf();
      const on1 = R1.filter(r => r.on);
            is(A.dock && hasNm(A.tx, '김견본') && on1.length === 1 && /김견본/.test(on1[0].t), '[4] 김견본 줄 → 오른쪽에 김견본 창 (dock ' + A.dock + ' · 불 ' + on1.map(r => r.t.slice(0, 6)).join('|') + ')');
      /* [5] */
      A = await pick('홍길순'); const R2 = await rowsOf(), on2 = R2.filter(r => r.on);
      is(A.dock && hasNm(A.tx, '홍길순') && on2.length === 1 && /홍길순/.test(on2[0].t), '[5] 홍길순 줄 → 창도 불도 옮겨 감 (' + on2.map(r => r.t.slice(0, 6)).join('|') + ')');
      /* [6] */
      const nx = await page.evaluate(() => { const c = cusQCur(); const n = cusQNext(c && c.key); return n ? n.t : ''; });
      await page.evaluate(() => { const b = document.querySelector('#cusQ .cusq-b'); if (b) b.click(); });
      await page.waitForTimeout(1600);
      const R3 = await rowsOf(), on3 = R3.filter(r => r.on), cur = await page.evaluate(() => { const c = cusQCur(); return c ? c.key : ''; });
      is(!!nx && on3.length >= 1 && on3.every(r => r.t.indexOf(nx) >= 0) && R3.some(r => r.on && r.k === cur), '[6] 「이분 끝 · 다음 분」 → 왼쪽 불이 ' + nx + ' 로 (' + on3.map(r => r.t.slice(0, 6)).join('|') + ')');
      /* [8] */
      await page.setViewportSize({ width: 1100, height: 900 }); await page.waitForTimeout(900);
      const N = await page.evaluate(() => ({ list: !!document.getElementById('hv2List'), qc: document.querySelectorAll('#hv2Rail .qc').length }));
      await page.setViewportSize({ width: 1440, height: 900 }); await page.waitForTimeout(900);
      const W = await page.evaluate(() => !!document.getElementById('hv2List'));
      is(!N.list && N.qc > 0 && W, '[8] 1100 으로 좁히면 카드 줄(' + N.qc + '장) · 다시 넓히면 명단 ' + W);
    }
    const E = hardErr(errs);
    is(E.length === 0, '[10] 콘솔 에러 0건' + (E.length ? ' — ' + E.slice(0, 3).join(' / ') : ''));
    await ctx.close();
  }
  await browser.close(); server.close();
  console.log(bad ? '\n✗ 오늘 볼 분 명단 점검 실패 ' + bad + '건' : '\n✓ 오늘 볼 분 명단 — 누르면 오른쪽에 그분 창');
  process.exit(bad ? 1 : 0);
})();
