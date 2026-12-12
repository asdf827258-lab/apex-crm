/* check-cusside.js — 📇 넓은 화면 「오늘」 오른쪽 고객 창 칸 (판 X824)

   사장님 말씀 (2026-12-11)
     「컴퓨터로 보면 너무 붕 떠버려, 오른쪽을 효과적으로 어떻게 할지, 고객 창을 그쪽에 띄우면서
       관리하도록 하면 좋을거 같고 연동 시켜서 마무리해줘」

   ⚠ 재어 보니 1920 화면에서 오늘(최대 1080px)이 왼쪽에 붙어 오른쪽 570px 가 통째로 비었고,
     판 X819 로 세 칸을 접자 오른쪽 카드가 사이를 벌려(.sp) 화면 가득 흩어져 떠 보였습니다.

   재는 것 (진짜 app/index.html · 진짜 home-v2.js · 가짜 이름 · 서버는 흉내)
     [1] 1920 — 오른쪽에 「📇 고객 창」 칸이 서고 오늘과 안 겹친다(오늘은 두 칸 그대로)
     [2] 비었을 때 — 최근 본 분 · 이름/번호 끝자리 찾기 · 없으면 그렇다고 말함 · ＋ 고객 넣기 · 고객 전체
     [3] ★★ 칸의 이름을 누르면 그분 창(#cusOver · 판 X814 그대로)이 <b>덮개가 아니라 그 칸 자리</b>에 — 어둡게 안 덮고 오늘이 눌린다
     [4] ★★ 오늘 쪽 이름(HOME_V2 가 부르는 cusGo)도 같은 자리 · 다른 분을 누르면 그 자리에서 바뀜
     [5] ✕ 로 닫으면 오늘을 다시 읽고(go('home') · 연동) 칸은 그대로
     [6] 다른 화면으로 가면 칸이 걷힌다 — 고객 화면에 칸이 남지 않음
     [7] 1440 — 자리가 모자라면 오늘을 좁혀 한 줄(.hv2-one) · 겹침 없음
     [8] 1200 · 폰 — 칸 없음 · 예전 덮개 그대로(판 X814)
     [9] 칸 코드가 저장 · 서버 쓰기를 안 함(명단을 아직 안 읽었을 때 osLoadClients 한 번만) · bal 이 카드 사이를 안 벌림
     [10] 콘솔 에러 0건 */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
               '.css': 'text/css; charset=utf-8', '.json': 'application/json' };
const srv = http.createServer((rq, rs) => {
  const p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  const f = path.join(ROOT, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'text/plain' });
  fs.createReadStream(f).pipe(rs);
});
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8').replace(/\r\n/g, '\n');
const HV = fs.readFileSync(path.join(ROOT, 'app/home-v2.js'), 'utf8').replace(/\r\n/g, '\n');

const SEED = () => {
  document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide').forEach(x => x.remove());
  ['osLoadProfile', 'osProfileApply', 'osShowLoginGate', 'arLoad', 'chkLoad']
    .forEach(k => { window[k] = function () {}; });
  window.__LOAD = 0; window.osLoadClients = function () { window.__LOAD++; };
  window.setupDone = () => true; window.setupCanRun = () => true; window.setupShow = () => false;
  window.osTabAllowed = () => true; window.cmLoadAll = function (cb) { if (cb) cb(); };
  window.toast = function () {};
  localStorage.setItem('apex_home_v2', '1');
  OS.session = { user: { id: 'me' } };
  OS.profile = { id: 'me', user_id: 'me', name: '홍판서', role: 'owner', user_role: 'owner', team: 'A', active: true };
  window.__W = [];
  window.osClient = function () {
    const mk = function (t) {
      const a = {};
      ['select', 'eq', 'order', 'limit', 'in', 'is', 'neq', 'not', 'gte', 'lte', 'single', 'range', 'or', 'filter']
        .forEach(k => { a[k] = function () { return a; }; });
      ['insert', 'upsert', 'update', 'delete'].forEach(k => { a[k] = function () { window.__W.push(t + '.' + k); return a; }; });
      a.then = function (f, g) { return Promise.resolve({ data: [], error: null }).then(f, g); };
      return a;
    };
    return { from: t => mk(t), rpc: () => Promise.resolve({ data: null, error: null }),
             storage: { from: () => ({ upload: () => Promise.resolve({}), remove: () => Promise.resolve({}) }) } };
  };
  CM.loaded = true;
  OSC.loaded = true; OSC.busy = false; OSC.err = '';
  OSC.list = [{ id: 'c1', advisor_id: 'me', name_masked: '홍*동', phone: '010-1111-2222', consent_status: 'none', created_at: '2026-09-03' },
              { id: 'c2', advisor_id: 'me', name_masked: '홍*순', phone: '010-3333-4444', consent_status: 'none', created_at: '2026-09-04' },
              { id: 'c3', advisor_id: 'me', name_masked: '임*정', phone: '', consent_status: 'none', created_at: '2026-09-05' }];
  try { cmRealSet('c1', '홍길동'); cmRealSet('c2', '홍길순'); cmRealSet('c3', '임꺽정'); cmRecentAdd(OSC.list[1]); cmRecentAdd(OSC.list[0]); } catch (e) {}
  AR.loaded = true; AR.calls = []; AR.db = []; AR.cliRows = [];
  go('home');
};
const rect = (p, s) => p.evaluate(s => { const e = document.querySelector(s); if (!e || !e.getClientRects().length) return null; const b = e.getBoundingClientRect(); return { l: Math.round(b.left), t: Math.round(b.top), r: Math.round(b.right), w: Math.round(b.width), h: Math.round(b.height) }; }, s);

(async () => {
  await new Promise(r => srv.listen(0, r));
  const port = srv.address().port;
  const b = await chromium.launch();
  const errs = [];
  const open = async (w, h) => {
    const ctx = await b.newContext({ viewport: { width: w, height: h } });
    await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
    const p = await ctx.newPage();
    p.on('pageerror', e => errs.push(w + ': ' + String(e).slice(0, 160)));
    await p.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
    await p.waitForTimeout(2600);
    await p.evaluate(SEED);
    await p.waitForTimeout(700);
    return { ctx, p };
  };

  console.log('\n📇 넓은 화면 오늘 — 오른쪽 고객 창 칸 (판 X824)');
  {
    const { ctx, p } = await open(1920, 1000);
    console.log('\n[1] 1920 — 오른쪽에 고객 창 칸');
    const S = await rect(p, '#cusSide'), H = await rect(p, '#hv2');
    is(!!S && S.r === 1920 && S.w >= 440 && S.w <= 600 && S.h > 800, '  칸이 오른쪽 끝에 440~600px · 아래까지 — ' + JSON.stringify(S));
    is(!!S && !!H && H.r <= S.l, '  오늘과 안 겹친다 — 오늘 오른끝 ' + (H && H.r) + ' ≤ 칸 왼끝 ' + (S && S.l));
    is(await p.evaluate(() => !document.getElementById('hv2').classList.contains('hv2-one') && getComputedStyle(document.querySelector('#hv2 .hv2-g')).display === 'grid'), '  자리가 넉넉하면 오늘은 두 칸 그대로');

    console.log('\n[2] 비었을 때 — 최근 본 분 · 찾기');
    const t2 = await p.evaluate(() => ({ hd: (document.querySelector('#cusSide .cs-hd') || {}).textContent || '', rows: [...document.querySelectorAll('#cusSide .cs-r .n')].map(e => e.textContent.trim()),
      add: !!document.querySelector('#cusSide .cs-add[onclick="cregOpen()"]'), all: ((document.querySelector('#cusSide .cs-all') || {}).textContent || '') }));
    is(/고객 창/.test(t2.hd) && t2.add, '  머리 「📇 고객 창」 · ＋ 고객 넣기(cregOpen 그대로)');
    is(t2.rows.length === 2 && /홍길동/.test(t2.rows[0]) && /홍길순/.test(t2.rows[1]), '  최근 본 분 — 실명으로 · 최근 차례 — ' + t2.rows.join(' · '));
    is(/고객 전체 보기 \(3분\)/.test(t2.all), '  「👥 고객 전체 보기 (3분)」 — ' + t2.all.trim());
    await p.fill('#cusSideQ', '임꺽');
    let f = await p.evaluate(() => [...document.querySelectorAll('#cusSide .cs-r .n')].map(e => e.textContent.trim()));
    is(f.length === 1 && /임꺽정/.test(f[0]), '  이름으로 찾기 — ' + f.join(' · '));
    await p.fill('#cusSideQ', '4444');
    f = await p.evaluate(() => [...document.querySelectorAll('#cusSide .cs-r .n')].map(e => e.textContent.trim()));
    is(f.length === 1 && /홍길순/.test(f[0]), '  번호 끝자리로 찾기 — ' + f.join(' · '));
    await p.fill('#cusSideQ', '없는사람');
    is(await p.evaluate(() => /내 고객에 없습니다/.test(document.getElementById('cusSideL').textContent)), '  없으면 「내 고객에 없습니다 · ＋ 고객 넣기」 라고 말함(1번)');
    await p.fill('#cusSideQ', '');

    console.log('\n[3] 칸의 이름 → 그분 창이 그 칸 자리에');
    await p.click('#cusSide .cs-r');
    await p.waitForTimeout(700);
    const o3 = await p.evaluate(() => { const o = document.getElementById('cusOver'); return { on: !!document.querySelector('#cusOver.on.dock #cusWin'), dim: !!(o && o.querySelector('.cov-dim')), cov: document.body.classList.contains('cov-on'), cur: OSC.current && OSC.current.id }; });
    const B = await rect(p, '#cusOver .cov-box');
    is(o3.on && o3.cur === 'c1', '  #cusOver.on.dock 안에 그분 창(#cusWin) — ' + o3.cur);
    is(!o3.dim && !o3.cov, '  어둡게 안 덮음(.cov-dim 없음 · body.cov-on 없음)');
    is(!!B && !!S && Math.abs(B.l - S.l) <= 1 && B.r === 1920 && Math.abs(B.t - S.t) <= 1, '  창 자리 = 칸 자리 — ' + JSON.stringify(B));
    const hit = await p.evaluate(() => { const h = document.querySelector('#hv2 .hello') || document.getElementById('hv2'); const r = h.getBoundingClientRect(); const e = document.elementFromPoint(r.left + 20, r.top + r.height / 2); return !!(e && e.closest('#hv2')); });
    is(hit, '  창이 떠 있어도 오늘이 눌린다(덮지 않음)');

    console.log('\n[4] 오늘 쪽 이름도 같은 자리 · 다른 분이면 그 자리에서 바뀜');
    await p.evaluate(() => { CUS_WIN.from = ''; cusGo({ cli: 'c3' }); });
    await p.waitForTimeout(600);
    const o4 = await p.evaluate(() => ({ on: !!document.querySelector('#cusOver.on.dock #cusWin'), cur: OSC.current && OSC.current.id, n: document.querySelectorAll('#cusWin').length, tab: window.lastTab }));
    is(o4.on && o4.cur === 'c3' && o4.n === 1 && o4.tab === 'home', '  오늘에서 cusGo(c3) → 같은 칸 자리 · 창은 하나 · 화면은 오늘 — ' + JSON.stringify(o4));

    console.log('\n[5] ✕ 로 닫기 → 오늘을 다시 읽고 칸은 그대로');
    await p.click('#cusOver .cov-x');
    await p.waitForTimeout(900);
    const o5 = await p.evaluate(() => ({ on: !!document.querySelector('#cusOver.on'), side: !!document.querySelector('#cusSide .cs-hd'), tab: window.lastTab, cur: OSC.current }));
    is(!o5.on && o5.side && o5.tab === 'home' && !o5.cur, '  창은 걷히고 · 칸은 다시 서고 · 오늘 — ' + JSON.stringify(o5));

    console.log('\n[6] 다른 화면으로 가면 칸이 걷힌다');
    await p.evaluate(() => go('clients'));
    await p.waitForTimeout(900);
    const o6 = await p.evaluate(() => ({ side: !!document.getElementById('cusSide'), cls: document.body.classList.contains('cus-side'), tab: window.lastTab }));
    is(!o6.side && !o6.cls && o6.tab === 'clients', '  고객 화면에 칸 없음 — ' + JSON.stringify(o6));
    await p.evaluate(() => go('home'));
    await p.waitForTimeout(700);
    is(!!(await rect(p, '#cusSide')), '  오늘로 돌아오면 다시 섬');
    await ctx.close();
  }
  {
    console.log('\n[7] 1440 — 자리가 모자라면 오늘을 한 줄로');
    const { ctx, p } = await open(1440, 900);
    const S = await rect(p, '#cusSide'), H = await rect(p, '#hv2');
    const one = await p.evaluate(() => document.getElementById('hv2').classList.contains('hv2-one') && getComputedStyle(document.querySelector('#hv2 .hv2-g')).display === 'block');
    is(!!S && S.r === 1440 && S.w === 440, '  칸 440px — ' + JSON.stringify(S));
    is(!!H && H.r <= S.l && H.w >= 560 && one, '  오늘은 한 줄(.hv2-one) · 안 겹침 — 오늘 ' + (H && H.w) + 'px');
    await p.evaluate(() => cusGo({ cli: 'c2' }));
    await p.waitForTimeout(600);
    is(await p.evaluate(() => !!document.querySelector('#cusOver.on.dock #cusWin')), '  이름 → 칸 자리에 그분 창');
    await ctx.close();
  }
  {
    console.log('\n[8] 1200 · 폰 — 칸 없음 · 예전 덮개(판 X814)');
    for (const [w, h] of [[1200, 900], [390, 844]]) {
      const { ctx, p } = await open(w, h);
      is(!(await rect(p, '#cusSide')), '  ' + w + ' — 칸 없음');
      await p.evaluate(() => cusGo({ cli: 'c1' }));
      await p.waitForTimeout(600);
      const o = await p.evaluate(() => ({ on: !!document.querySelector('#cusOver.on #cusWin'), dock: !!document.querySelector('#cusOver.dock'), dim: !!document.querySelector('#cusOver .cov-dim') }));
      is(o.on && !o.dock && o.dim, '  ' + w + ' — 이름 → 덮개 창 그대로 — ' + JSON.stringify(o));
      await ctx.close();
    }
  }

  console.log('\n[9] 칸 코드는 저장 · 서버 쓰기 없음 · 카드 사이를 안 벌림');
  const i0 = SRC.indexOf('/* ══ 📇 <b>넓은 화면 오늘'), i1 = SRC.indexOf('function cusSideFind(');
  const BL = i0 > 0 && i1 > i0 ? SRC.slice(i0, i1 + 400) : '';
  is(BL.length > 3000, '  칸 코드 자리를 찾았다(' + BL.length + '자)');
  is(!/setItem|\.rpc\(|\.from\(|fetch\(|insert|upsert|\.update\(/.test(BL.replace(/\/\*[\s\S]*?\*\//g, '')), '  저장 · 서버 쓰기 0 — 명단은 osLoadClients 한 곳(아직 안 읽었을 때만)');
  is(/if\(typeof OSC!=='undefined'&&!OSC\.loaded&&!OSC\.busy\)\{ try\{ osLoadClients\(\);/.test(BL), '  명단을 이미 읽었으면 안 부름(7번)');
  is(/var dk=\(typeof CUS_SIDE!=='undefined'\)&&CUS_SIDE\.on&&cusSideFit\(\);/.test(SRC) && /if\(typeof CUS_SIDE!=='undefined'&&CUS_SIDE\.on\)cusSideOff\(\);/.test(SRC), '  창은 #cusOver 그대로(dock) · go 머리 cusOverEnd 가 칸도 걷음');
  const BAL = HV.slice(HV.indexOf('  function bal() {'), HV.indexOf('  function fallback('));
  is(BAL.length > 300 && !/classList\.add\('sp'\)/.test(BAL), '  bal 이 오른쪽 카드 사이를 벌리지 않음(.sp 걷음)');
  is(/if \(g\.cusSideLay\) g\.cusSideLay\(\);/.test(HV), '  오늘을 그릴 때마다 칸 자리를 다시 잼(HOME_V2.paint)');

  console.log('\n[10] 콘솔 에러');
  is(errs.length === 0, '  에러 0건' + (errs.length ? ' — ' + errs[0] : ''));

  await b.close(); srv.close();
  console.log(bad ? ('\n✗ 어긋남 ' + bad + '곳') : '\n✓ 다 맞습니다 — 넓은 화면 오늘 오른쪽에 고객 창이 서고 이름을 누르면 그 자리에서 관리합니다');
  process.exit(bad ? 1 : 0);
})();
