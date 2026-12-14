/* 🧭 사업자 진단 — 입력 칸 13개가 한 줄에 하나씩 서서 폰 3.8화면이던 것을 <b>두 줄 · 다 적으면 한 줄로 접기</b>로 (판 X921)
   사장님 말씀 (2026-12-14) 「다음 파트도 진행해 이제 뭐할거니」
   (뜻: 메뉴 단순화 다음 걸음 — 「③ 안 줄이기 · 긴 화면을 먼저 고르고 그것만 보기로」.
    「가장 중요한건 기존에 기능들을 깔끔하게 정리해서 활용하는게 목적」)

   모양이 아니라 <b>눈에 보이는 결과</b>를 잽니다 (CLAUDE.md 8번).
   ① 빈 사업자: 입력 칸이 펴져 있고, 폰에서 <b>두 칸씩</b> 나란히 선다 · 화면은 3.5화면 아래
   ② 칸은 하나도 안 빠진다 — 법인 14칸(가지급금 · 퇴직급여충당 포함) · 개인 12칸
   ③ 다 적은 사업자: 입력 칸이 <b>한 줄로 접히고</b> 그 줄에 상호 · 「몇/몇칸」 이 선다 · 진단(2 · 3)은 그대로 보인다 · 3화면 아래
   ④ 접힌 줄을 누르면 칸이 다 서고, 값을 고치면 접힌 줄의 수가 따라 바뀐다
   ⑤ 한 번 편 것은 법인↔개인을 바꿔 화면을 다시 그려도 편 채로 있다
   ⑥ 인쇄하면 펴지고, 끝나면 도로 접힌다
   ⑦ 접힌 머리 줄은 44px 이상 · 폰 폭을 옆으로 안 민다
   ⑨ 정책자금 매칭 — 12종이 카드로 다 펴져 8.5화면이던 것: 적합도 맨 위 한 종만 펴고 나머지는 이름 · 적합도 한 줄
   ⑧ 조용하다                                                                                        */
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const PORT = 8920;

const STUB = `
window.supabase={createClient:function(){
 var mk=function(){var a={};['select','eq','gte','lte','is','neq','in','not','order','limit','single','range','insert','update','upsert','delete','maybeSingle','or','ilike','like','match','filter','contains']
   .forEach(function(k){a[k]=function(){return a}});
   a.then=function(res){return Promise.resolve({data:[],error:null}).then(res)};return a};
 return {from:mk,rpc:function(){return Promise.resolve({data:null,error:null})},
  channel:function(){var c={on:function(){return c},subscribe:function(){return c}};return c},removeChannel:function(){},
  storage:{from:function(){return {upload:function(){return Promise.resolve({data:null,error:null})},getPublicUrl:function(){return {data:{publicUrl:''}}}}}},
  auth:{getSession:function(){return Promise.resolve({data:{session:{user:{id:'chk',email:'chk@test'}}}})},
   getUser:function(){return Promise.resolve({data:{user:{id:'chk'}}})},
   onAuthStateChange:function(){return {data:{subscription:{unsubscribe:function(){}}}}},
   signOut:function(){return Promise.resolve({})}}};}};
`;
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
function serve() {
  return http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    const file = path.join(ROOT, p);
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  }).listen(PORT);
}


let fail = 0;
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) fail++; };

(async () => {
  const server = serve();
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + PORT) >= 0 ? r.continue() : r.fulfill({ status: 200, contentType: 'application/javascript', body: '' }));
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push(e.message));
  await page.addInitScript(STUB);
  await page.goto('http://127.0.0.1:' + PORT + '/app/index.html#home', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForFunction(() => typeof go === 'function' && typeof TABS !== 'undefined', null, { timeout: 60000 });
  await page.waitForTimeout(1500);
  await page.evaluate(() => {
    document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide,#arBriefOvl').forEach(x => x.remove());
    OS.profile = { id: 'chk', name: '점검', role: 'owner', plan: 'vip' };
    OS.session = { user: { id: 'chk', email: 'chk@test' } };
    window.toast = function () {};
  });
  await page.addStyleTag({ content: '#arBriefOvl,#osLoginGate,#osGuideOvl,#osOvl,#osGuide{display:none!important}' });
  const base = errs.length;
  const T = 844;
  /* 새 사업자 하나를 세워 빈 칸에서 시작합니다 (견본 이름은 홍길동) */
  await page.evaluate(() => { localStorage.removeItem('apex_biz'); go('biz_diag'); });
  await page.waitForTimeout(500);

  /* ① 빈 사업자 */
  const e = await page.evaluate(() => {
    const d = document.querySelector('#dynPane details.bz-form');
    const ins = d ? Array.from(d.querySelectorAll('.biz-f')).filter(x => x.checkVisibility()) : [];
    const tops = {}; ins.forEach(x => { const t = Math.round(x.getBoundingClientRect().top); tops[t] = (tops[t] || 0) + 1; });
    const rows = Object.keys(tops).length;
    return { has: !!d, open: d && d.open, n: ins.length, rows, h: document.getElementById('dynPane').scrollHeight };
  });
  ok(e.has && e.open, '① 빈 사업자는 입력 칸이 펴져 있습니다');
  ok(e.n > 0 && e.rows <= Math.ceil(e.n / 2), '① 폰에서 ' + e.n + '칸이 ' + e.rows + '줄로 섭니다 (두 칸씩)');
  ok(e.h > 0 && e.h <= T * 3.5, '① 빈 사업자 ' + (e.h / T).toFixed(1) + '화면 (3.5 아래 · 전에는 3.8)');

  /* ② 칸 수 — 법인 / 개인 */
  const nk = await page.evaluate(() => {
    const cnt = () => document.querySelectorAll('#dynPane details.bz-form .biz-f').length;
    const c = cnt(); bizSetKind('sole'); const s = cnt(); bizSetKind('corp'); return { c, s };
  });
  ok(nk.c === 14 && nk.s === 12, '② 칸이 안 빠집니다 — 법인 ' + nk.c + '칸 · 개인 ' + nk.s + '칸 (14 · 12)');

  /* ③ 다 적은 사업자 — 화면을 처음 여는 것처럼 BZF 를 비우고 다시 엽니다 */
  const f = await page.evaluate(() => {
    const o = { bizName: '홍길동상사', ceoName: '홍길동', ceoAge: '57', foundYear: '2015', revenue: '120000', profit: '9000', ceoSalary: '8000', empCount: '8', assets: '50000', debt: '60000', garizip: '3000' };
    for (const k in o) bizSet(k, o[k]);
    BZF.open = false; go('biz_diag');
    const d = document.querySelector('#dynPane details.bz-form');
    const sum = d && d.querySelector('summary').innerText.replace(/\s+/g, ' ');
    const kpi = document.querySelector('#dynPane #bizDiagCalc .rpt-kpis');
    const visIn = d ? Array.from(d.querySelectorAll('.biz-f')).filter(x => x.checkVisibility()).length : -1;
    return { open: d && d.open, sum, visIn, kpi: !!kpi && kpi.checkVisibility(), h: document.getElementById('dynPane').scrollHeight };
  });
  ok(f.open === false && f.visIn === 0, '③ 다 적으면 입력 칸이 한 줄로 접힙니다 (보이는 칸 ' + f.visIn + ')');
  ok(/홍길동상사/.test(f.sum || '') && /11\/12칸/.test(f.sum || ''), '③ 접힌 줄에 상호와 적은 수가 섭니다 — 「' + f.sum + '」');
  ok(f.kpi, '③ 핵심 지표는 접히지 않고 보입니다');
  ok(f.h > 0 && f.h <= T * 3, '③ 다 적은 사업자 ' + (f.h / T).toFixed(1) + '화면 (세 화면 아래)');

  /* ④ 누르면 서고, 고치면 수가 따라 바뀝니다 */
  const t = await page.evaluate(() => {
    const d = document.querySelector('#dynPane details.bz-form');
    d.querySelector('summary').click();
    const vis = Array.from(d.querySelectorAll('.biz-f')).filter(x => x.checkVisibility()).length;
    const inp = Array.from(d.querySelectorAll('.biz-f input')).find(i => /retireReserve/.test(i.getAttribute('onchange') || ''));
    inp.value = '500'; inp.dispatchEvent(new Event('change', { bubbles: true }));
    return { open: d.open, vis, all: d.querySelectorAll('.biz-f').length, sum: d.querySelector('.bz-fc').textContent };
  });
  ok(t.open && t.vis === t.all, '④ 접힌 줄을 누르면 ' + t.vis + '/' + t.all + '칸이 다 섭니다');
  ok(/12\/12칸/.test(t.sum), '④ 한 칸을 더 적으면 접힌 줄이 「' + t.sum + '」 로 바뀝니다');

  /* ⑤ 편 채로 다시 그려도 편 채 */
  const k = await page.evaluate(() => { bizSetKind('sole'); const a = document.querySelector('#dynPane details.bz-form').open; bizSetKind('corp'); return a; });
  ok(k === true, '⑤ 편 뒤 법인↔개인을 바꿔 다시 그려도 펴 둔 채입니다');

  /* ⑥ 인쇄 */
  const pr = await page.evaluate(() => {
    BZF.open = false; go('biz_diag');
    const d = () => document.querySelector('#dynPane details.bz-form');
    const before = d().open;
    window.dispatchEvent(new Event('beforeprint')); const on = d().open;
    window.dispatchEvent(new Event('afterprint')); return { before, on, after: d().open };
  });
  ok(pr.before === false && pr.on === true && pr.after === false, '⑥ 인쇄하면 펴지고(' + pr.on + '), 끝나면 도로 접힙니다(' + pr.after + ')');

  /* ⑦ 손가락 · 폭 */
  const sz = await page.evaluate(() => ({ h: document.querySelector('#dynPane details.bz-form>summary').getBoundingClientRect().height, wide: document.documentElement.scrollWidth }));
  ok(sz.h >= 44 && sz.wide <= 392, '⑦ 접힌 머리 줄 ' + Math.round(sz.h) + 'px (44 이상) · 폭 ' + sz.wide + 'px');

  /* ⑨ 정책자금 — 12종이 다 펴져 8.5화면이던 것: 맨 위 한 종만 펴고 나머지는 한 줄 (종 수는 앱의 BIZ_FUNDS 에서 읽습니다 · 5번) */
  const fu = await page.evaluate(() => {
    go('biz_fund');
    const ds = Array.from(document.querySelectorAll('#dynPane details.bf-fold'));
    const ids = ds.map(d => d.getAttribute('data-f'));
    const miss = BIZ_FUNDS.filter(f => ids.indexOf(f.id) < 0).map(f => f.name);
    const open = ds.filter(d => d.open).length, firstOpen = !!ds[0] && ds[0].open;
    const closedGrid = ds.slice(1).filter(d => d.querySelector('.biz-fund-grid').checkVisibility()).length;
    const badges = ds.filter(d => d.querySelector('summary .biz-badge') && d.querySelector('summary .biz-badge').checkVisibility()).length;
    const h = document.getElementById('dynPane').scrollHeight;
    const last = ds[ds.length - 1]; last.querySelector('summary').click();
    const lastGrid = last.querySelector('.biz-fund-grid').checkVisibility(); last.open = false;
    const sum = ds.map(d => d.querySelector('summary').getBoundingClientRect().height).filter(x => x < 44).length;
    window.dispatchEvent(new Event('beforeprint')); const pOn = ds.filter(d => d.open).length;
    window.dispatchEvent(new Event('afterprint')); const pAfter = ds.filter(d => d.open).length;
    return { n: ds.length, want: BIZ_FUNDS.length, miss, open, firstOpen, closedGrid, badges, h, lastGrid, sum, pOn, pAfter };
  });
  ok(fu.n === fu.want && fu.miss.length === 0, '⑨ 정책자금 ' + fu.n + '종이 다 있습니다 (자료 ' + fu.want + '종)' + (fu.miss.length ? ' — 빠진 것: ' + fu.miss.join(' · ') : ''));
  ok(fu.open === 1 && fu.firstOpen && fu.closedGrid === 0, '⑨ 적합도 맨 위 한 종만 펴져 있고 나머지 ' + (fu.n - 1) + '종은 한 줄입니다 (펴진 것 ' + fu.open + ')');
  ok(fu.badges === fu.n, '⑨ 접혀도 적합도는 줄마다 보입니다 (' + fu.badges + '/' + fu.n + ')');
  ok(fu.lastGrid, '⑨ 접힌 줄을 누르면 대상 · 용도 · 한도 · 금리가 섭니다');
  ok(fu.h > 0 && fu.h <= 844 * 4, '⑨ 정책자금 ' + (fu.h / 844).toFixed(1) + '화면 (네 화면 아래 · 전에는 8.5)');
  ok(fu.sum === 0 && fu.pOn === fu.n && fu.pAfter === 1, '⑨ 줄은 44px 이상 · 인쇄하면 ' + fu.pOn + '/' + fu.n + '종이 펴지고 끝나면 ' + fu.pAfter + '종만 (1)');

  /* ⑧ */
  ok(errs.length === base, '⑧ 조용합니다' + (errs.length > base ? ' — ' + errs.slice(base).join(' / ') : ''));

  await browser.close(); server.close();
  console.log(fail ? '\n✗ ' + fail + '건' : '\n✓ 사업자 진단 · 정책자금 접기 — 모두 통과');
  process.exit(fail ? 1 : 0);
})();
