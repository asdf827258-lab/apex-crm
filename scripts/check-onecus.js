/* ══════════════════════════════════════════════════════════════════
   check-onecus.js — 👥 <b>고객은 한 곳</b> (판 X761)

   사장님 말씀 (2026-12-06) — 「DB통합CRM하고, 고객하고 하나로 만들기로 했고, 이렇게 분산되서 안하기로 했잖아.」
   → 고객이 세 군데(메뉴 「DB 통합 CRM」 의 🙋 내 고객 표 · 메뉴 「고객 365일」 · 그 안의 「↩ 예전 화면」)였습니다.
   → 「👥 고객 하나 (추천)」 를 고르셨습니다.

   ── 이 자가 보는 것 (진짜 앱 · 폰 390px · 눈에 보이는 결과로 · 8번) ──────────
   [1] ★★ 메뉴 「내 고객」 묶음에 고객 명단은 「👥 고객」 하나 — DB 통합 CRM 은 그 묶음에 없고 「조직 관리」 의 「🗂 팀·DB 관리」
   [2] ★★ 예전에 「↩ 예전 화면」 을 눌렀던 기기(old · 사람 기기)도 새 명단 · 명단과 고객 창 어디에도 「↩ 예전 화면」 · 「예전 목록」 이 없다
   [3] ★★ CRM 에만 있는 분 창에 「🔗 같은 분 같습니다」 — 번호가 같은 내 고객이 한 분일 때만 · 누르면 그 두 번호로 잇고 그분 창이 열린다
   [4] 짝이 둘이면(번호 같은 분 둘) 잇기 칸을 안 세운다 — 짐작으로 잇지 않는다 (1번)
   [5] 앱이 CRM 을 띄울 때 page=mine 을 안 붙인다 · CRM 안 「내 고객」 단추는 앱 「👥 고객」 으로 (자세한 것은 check-crmmine [7])
   [6] 조용히 터진 곳이 없다

   ★ 견본 이름은 홍길동 식구만 (3번). 바깥은 다 막고 잽니다 (7번). 잇기는 서버로 안 가게 crmLinkSet 을 받아 적기만 합니다.
   ══════════════════════════════════════════════════════════════════ */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = process.cwd();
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

const SEED = () => {
  document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide').forEach(x => x.remove());
  ['osLoadProfile', 'osProfileApply', 'osShowLoginGate', 'arLoad', 'osLoadClients', 'chkLoad']
    .forEach(k => { window[k] = function () {}; });
  window.setupDone = () => true; window.setupCanRun = () => true; window.setupShow = () => false;
  window.osTabAllowed = () => true; window.cmLoadAll = function (cb) { if (cb) cb(); };
  window.__T = ''; window.toast = function (m) { window.__T = String(m); };
  OS.session = { user: { id: 'me' } };
  OS.profile = { id: 'me', user_id: 'me', name: '홍판서', role: 'member', user_role: 'member', team: 'A', active: true };
  window.osClient = function () {
    const mk = function () {
      const a = {};
      ['order', 'limit', 'in', 'is', 'neq', 'not', 'gte', 'lte', 'single', 'range', 'or', 'filter', 'select', 'eq', 'insert', 'upsert', 'delete', 'update']
        .forEach(k => { a[k] = function () { return a; }; });
      a.then = function (f, g) { return Promise.resolve({ data: [], error: null }).then(f, g); };
      return a;
    };
    return { from: () => mk(), rpc: () => Promise.resolve({ data: null, error: null }),
             storage: { from: () => ({ upload: () => Promise.resolve({}), remove: () => Promise.resolve({}) }) } };
  };
  CM.loaded = true;
  CM.meta = { c1: { touch: [{ at: '2026-12-02', how: '전화', note: '보장분석 자료 받기로' }, { at: '2026-11-28', how: '전화', note: '부재' }] } };
  OSC.loaded = true;
  OSC.list = [{ id: 'c1', advisor_id: 'me', name_masked: '홍*동', consent_status: 'none', created_at: '2026-09-03' }];
  AR.loaded = true; AR.calls = []; AR.noLink = false;
  AR.cliRows = [{ id: 'c1', who: 'me', nm: '홍*동' }];
  AR.db = [];
  go('home');
};


(async () => {
  await new Promise(r => srv.listen(0, r));
  const port = srv.address().port;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  /* 사람 기기 · 예전에 「↩ 예전 화면」 을 눌렀던 기기(old) */
  await ctx.addInitScript(() => { try { localStorage.setItem('apex_cus_v2', 'old'); Object.defineProperty(navigator, 'webdriver', { get: () => false }); } catch (e) {} });
  await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await p.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2500);
  await p.evaluate(SEED); await p.waitForTimeout(300);
  await p.evaluate(() => {
    OSC.list = [
      { id: 'c1', advisor_id: 'me', name_masked: '홍*동', phone: '010-1111-2222', consent_status: 'none', created_at: '2026-09-03' },
      { id: 'c2', advisor_id: 'me', name_masked: '홍*순', phone: '010-3333-4444', consent_status: 'none', created_at: '2026-09-04' },
      { id: 'c3', advisor_id: 'me', name_masked: '홍*일', phone: '010-3333-4444', consent_status: 'none', created_at: '2026-09-05' }];
    AR.cliRows = OSC.list.map(c => ({ id: c.id, who: 'me', name: c.name_masked, days: 1, plan: '다음 할 일 있음' }));
    AR.db = [
      { id: 'd1', who: 'me', assigned_to: 'me', name: '홍길남', phone: '01011112222', region: '서울 마포', stage: 'TA', days: 2, src: '배정' },
      { id: 'd2', who: 'me', assigned_to: 'me', name: '홍길자', phone: '01033334444', region: '서울 마포', stage: 'TA', days: 2, src: '배정' }];
    window.arMyId = function () { return 'me'; };
    window.olByDb = function () { return {}; };
    window.__LK = [];
    window.crmLinkSet = function (db, cli, done) { window.__LK.push([db, cli]); (AR.db || []).forEach(r => { if (r.id === db) r.client_id = cli; }); if (done) done(); };
    OSC.loaded = true; go('clients');
  });
  await p.waitForTimeout(600);
  await p.evaluate(() => { try { osRenderList(); } catch (e) {} }); await p.waitForTimeout(300);

  console.log('\n👥 고객은 한 곳 (판 X761)');
  console.log('\n[1] ★★ 메뉴 — 고객 명단은 「👥 고객」 하나');
  const M = await p.evaluate(() => {
    const g = (TABS || []).filter(x => x.group === '내 고객')[0] || { items: [] }, o = (TABS || []).filter(x => x.group === '조직 관리')[0] || { items: [] };
    return { mine: g.items.map(x => x.id + ':' + x.title), org: o.items.filter(x => x.id === 'crm').map(x => x.title) };
  });
  is(M.mine[0] === 'clients:고객' && !M.mine.some(x => /^crm:/.test(x)) && !M.mine.some(x => /고객 365일|DB 통합 CRM/.test(x)), '  내 고객 묶음 — ' + M.mine.join(' · '));
  is(M.org.length === 1 && M.org[0] === '팀·DB 관리', '  DB 통합 CRM 은 「조직 관리 · 🗂 팀·DB 관리」 — ' + JSON.stringify(M.org));

  console.log('\n[2] ★★ old 기기도 새 명단 · 「↩ 예전 화면」 없음');
  const L2 = await p.evaluate(() => {
    const pg = document.getElementById('dynPane') || document.body;
    return { cl2: !!document.getElementById('cl2'), gh: document.querySelectorAll('#oscList .gh').length, old: /예전 화면|예전 목록/.test(pg.textContent) };
  });
  is(L2.cl2 && L2.gh > 0 && !L2.old, '  새 명단(묶음 ' + L2.gh + ') · 「예전 화면 · 예전 목록」 글자 0 — ' + JSON.stringify(L2));
  await p.evaluate(() => cusGo({ cli: 'c2' })); await p.waitForTimeout(500);
  const W2 = await p.evaluate(() => { const w = document.getElementById('cusWin'); return { on: !!(w && w.classList.contains('cv2-on')), old: !!(w && /cusV2Use\(false\)|↩ 예전 화면/.test(w.innerHTML)) }; });
  is(W2.on && !W2.old, '  고객 창도 새 한 장 · 「↩ 예전 화면」 단추 0 — ' + JSON.stringify(W2));

  console.log('\n[3] ★★ CRM 에만 있는 분 창 — 「🔗 같은 분 같습니다」 · 누르면 잇고 그분 창으로');
  await p.evaluate(() => { try { osBackToList(); } catch (e) {} cusGo({ db: 'd1' }); }); await p.waitForTimeout(500);
  const W3 = await p.evaluate(() => { const c = document.querySelector('#cusWin [data-db-link]'); return { win: !!document.querySelector('#cusWin[data-db="d1"]'), card: c ? c.textContent.replace(/\s+/g, ' ') : '' }; });
  is(W3.win && /같은 분 같습니다/.test(W3.card) && /홍\*동님/.test(W3.card) && /번호가 같습니다/.test(W3.card), '  잇기 칸 — ' + W3.card.slice(0, 70));
  await p.click('#cusWin [data-db-link] button'); await p.waitForTimeout(500);
  const L3 = await p.evaluate(() => ({ lk: window.__LK, cur: (OSC.current || {}).id || '', view: OSC.view }));
  is(JSON.stringify(L3.lk) === JSON.stringify([['d1', 'c1']]) && L3.cur === 'c1' && L3.view !== 'dbwin', '  누르니 d1 ↔ c1 한 번만 잇고 홍*동님 창이 열림 — ' + JSON.stringify(L3));
  await p.evaluate(() => { try { osBackToList(); } catch (e) {} try { osRenderList(); } catch (e) {} }); await p.waitForTimeout(300);
  const n1 = await p.evaluate(() => [].slice.call(document.querySelectorAll('#oscList .li')).filter(e => /홍\*동님|홍\*남님/.test(e.textContent)).length);
  is(n1 === 1, '  이은 뒤 명단에 한 줄(' + n1 + ')');

  console.log('\n[4] 짝이 둘이면 안 세운다');
  await p.evaluate(() => cusGo({ db: 'd2' })); await p.waitForTimeout(500);
  const W4 = await p.evaluate(() => ({ win: !!document.querySelector('#cusWin[data-db="d2"]'), card: !!document.querySelector('#cusWin [data-db-link]') }));
  is(W4.win && !W4.card, '  번호가 같은 내 고객이 두 분(홍*순 · 홍*일) — 잇기 칸 없음 — ' + JSON.stringify(W4));

  console.log('\n[5] CRM 은 팀 자리 — 앱이 page=mine 을 안 붙인다');
  {
    const APP = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
    const mount = (APP.match(/function mountCrm\(\)\{[\s\S]*?f\._mounted=true;/) || [''])[0].replace(/\/\*[\s\S]*?\*\//g, '');
    const CR = fs.readFileSync(path.join(ROOT, 'db-crm.html'), 'utf8');
    is(/f\.src=CRM_URL/.test(mount) && !/page=mine/.test(mount) && /function goPage\(pg,btn\)\{if\(pg==="mine"&&mineApp\(\)\)\{mineOld\(\);return\}/.test(CR),
       '  mountCrm 에 page=mine 없음 · CRM goPage("mine") 은 앱 안이면 「👥 고객」 으로');
  }

  console.log('\n[6] 조용히 터진 곳이 없다');
  is(!errs.length, '  콘솔 터짐 ' + errs.length + '건' + (errs.length ? ' — ' + errs.join(' | ') : ''));

  await b.close(); srv.close();
  console.log(bad ? ('\n✗ ' + bad + '가지 어긋남') : '\n✓ 고객은 「👥 고객」 한 곳입니다');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
