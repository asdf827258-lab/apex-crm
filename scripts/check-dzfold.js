/* 🩺 질병 보험가이드 — 40종이 다 펴져 폰 16화면이던 것을 <b>묶음 접기 · 찾기 칸</b>으로 (판 X905)
   사장님 말씀 (2026-12-14) 「다음 파트도 진행해」
   (뜻: 메뉴 단순화 다음 걸음 — 「③ 안 줄이기 · 긴 화면을 먼저 고르고 그것만 보기로」.
    「가장 중요한건 기존에 기능들을 깔끔하게 정리해서 활용하는게 목적」)

   모양이 아니라 <b>눈에 보이는 결과</b>를 잽니다 (CLAUDE.md 8번).
   ① 폰(390×844)에서 화면이 <b>세 화면 아래</b>로 선다
   ② 질병은 <b>하나도 안 빠진다</b> — 자료(DZ_DATA)의 종 수 그대로 줄이 있다 · 묶음마다 한 줄로 접혀 있다
   ③ 접힌 묶음을 누르면 그 묶음의 질병이 다 선다
   ④ 찾기 칸 — 이름으로 찾으면 묶음을 건너 바로 서고, 없으면 「없다」 고 말하고(지어내지 않음), 비우면 묶음으로 돌아온다
   ⑤ 인쇄하면 묶음 · 도구 설명이 다 펴지고, 인쇄가 끝나면 도로 접힌다
   ⑥ 「보험사 심사 결과에 따릅니다」 는 접지 않고 늘 보인다 (CLAUDE.md 2번)
   ⑦ 접힌 머리 줄은 44px 이상 · 글씨 13px 이상 · 폰 폭을 옆으로 안 민다
   ⑧ 조용하다                                                                                        */
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const PORT = 8918;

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
  await page.evaluate(() => go('dz_guide'));
  await page.waitForTimeout(500);

  /* ① 길이 */
  const h = await page.evaluate(() => document.getElementById('dynPane').scrollHeight);
  ok(h > 0 && h <= 844 * 3, '① 폰에서 ' + (h / 844).toFixed(1) + '화면 (세 화면 아래 · 전에는 16화면)');

  /* ② 하나도 안 빠진다 — 자료의 종 수를 앱에서 읽습니다 (여기 따로 안 적습니다 · 5번) */
  const st = await page.evaluate(() => {
    const D = window.DZ_DATA || { list: [], grp: [] };
    const want = D.list.length, grp = D.grp.filter(g => D.list.some(x => x.grp === g.k)).length;
    const folds = Array.from(document.querySelectorAll('#dynPane details.dz-fold'));
    const ids = Array.from(document.querySelectorAll('#dynPane .dz-row .dz-go')).map(b => (b.getAttribute('onclick') || '').replace(/^dzGuideOpen\('|'\).*$/g, ''));
    const miss = D.list.filter(x => ids.indexOf(x.id) < 0).map(x => x.name);
    const vis = Array.from(document.querySelectorAll('#dynPane .dz-row')).filter(r => r.checkVisibility()).length;
    return { want, grp, folds: folds.length, open: folds.filter(f => f.open).length, rows: ids.length, miss, vis };
  });
  ok(st.want > 0 && st.rows === st.want && st.miss.length === 0, '② 질병 ' + st.rows + '종이 다 있습니다 (자료 ' + st.want + '종)' + (st.miss.length ? ' — 빠진 것: ' + st.miss.join(' · ') : ''));
  ok(st.folds === st.grp && st.open === 0 && st.vis === 0, '② 묶음 ' + st.folds + '개 (자료 ' + st.grp + ') 가 한 줄씩 접혀 있습니다 · 펴진 것 ' + st.open + ' · 보이는 질병 줄 ' + st.vis);

  /* ③ 누르면 그 묶음이 다 섭니다 */
  const op = await page.evaluate(() => {
    const f = document.querySelector('#dynPane details.dz-fold'); if (!f) return null;
    const g = f.getAttribute('data-g'); f.querySelector('summary').click();
    const want = (window.DZ_DATA.list || []).filter(x => x.grp === g).length;
    const vis = Array.from(f.querySelectorAll('.dz-row')).filter(r => r.checkVisibility()).length;
    const r = { g, open: f.open, want, vis }; f.open = false; return r;
  });
  ok(!!op && op.open && op.want > 0 && op.vis === op.want, '③ 「' + (op && op.g) + '」 을 누르면 ' + (op && op.vis) + '종이 섭니다 (자료 ' + (op && op.want) + ')');

  /* ④ 찾기 — 자료에서 첫 질병 이름을 빌려 씁니다 */
  const fd = await page.evaluate(() => {
    const L = window.DZ_DATA.list, pick = L[L.length - 1], inp = document.getElementById('dzQ');
    const typ = v => { inp.value = v; inp.dispatchEvent(new Event('input', { bubbles: true })); };
    typ(pick.name);
    const hit = Array.from(document.querySelectorAll('#dzListPane .dz-row .dn')).map(e => e.textContent);
    const hitFolds = document.querySelectorAll('#dzListPane details.dz-fold').length;
    typ('없는병ㅎㅎzz');
    const none = document.getElementById('dzListPane').innerText, noneRows = document.querySelectorAll('#dzListPane .dz-row').length;
    typ('');
    const back = document.querySelectorAll('#dzListPane details.dz-fold').length;
    return { name: pick.name, hit, hitFolds, none, noneRows, back };
  });
  ok(fd.hit.indexOf(fd.name) >= 0 && fd.hitFolds === 0, '④ 「' + fd.name + '」 로 찾으면 묶음을 건너 바로 섭니다 (' + fd.hit.length + '종)');
  ok(fd.noneRows === 0 && /없습니다/.test(fd.none), '④ 없는 이름은 「없습니다」 라고 말하고 아무 줄도 세우지 않습니다');
  ok(fd.back === st.folds, '④ 찾기를 비우면 묶음 ' + fd.back + '개로 돌아옵니다');

  /* ⑤ 인쇄 */
  const pr = await page.evaluate(() => {
    const all = () => Array.from(document.querySelectorAll('#dynPane details.dz-fold,#dynPane details.dz-how'));
    window.dispatchEvent(new Event('beforeprint'));
    const on = all().filter(d => d.open).length, n = all().length;
    window.dispatchEvent(new Event('afterprint'));
    return { n, on, after: all().filter(d => d.open).length, how: document.querySelectorAll('#dynPane details.dz-how').length };
  });
  ok(pr.n > 0 && pr.how === 1 && pr.on === pr.n && pr.after === 0, '⑤ 인쇄하면 ' + pr.on + '/' + pr.n + '칸이 펴지고, 끝나면 ' + pr.after + '칸만 펴진 채 (0)');

  /* ⑥ 심사 문구는 접힌 칸 밖에서 늘 보입니다 */
  const lg = await page.evaluate(() => {
    const el = Array.from(document.querySelectorAll('#dynPane .notice')).find(n => /심사 결과에 따릅니다/.test(n.textContent));
    return !!el && !el.closest('details') && el.getBoundingClientRect().height > 0;
  });
  ok(lg, '⑥ 「보험사 심사 결과에 따릅니다」 가 접히지 않고 보입니다');

  /* ⑦ 손가락 · 글씨 · 폭 */
  const sz = await page.evaluate(() => {
    const s = Array.from(document.querySelectorAll('#dynPane details.dz-fold>summary,#dynPane details.dz-how>summary'));
    const lo = s.filter(e => e.getBoundingClientRect().height < 44).length;
    const small = Array.from(document.querySelectorAll('#dynPane details.dz-fold>summary em,#dynPane .dz-ed,#dynPane details.dz-how>summary')).filter(e => parseFloat(getComputedStyle(e).fontSize) < 13).length;
    return { n: s.length, lo, small, wide: document.documentElement.scrollWidth };
  });
  ok(sz.n > 0 && sz.lo === 0 && sz.small === 0 && sz.wide <= 390, '⑦ 접힌 머리 ' + sz.n + '줄 · 44px 아래 ' + sz.lo + ' · 13px 아래 글씨 ' + sz.small + ' · 폭 ' + sz.wide);

  ok(errs.length === base, '⑧ 조용합니다' + (errs.length > base ? ' — ' + errs.slice(base, base + 2).join(' / ') : ''));
  await browser.close(); server.close();
  console.log('\n' + (fail ? '✗ ' + fail + '가지 빨간불' : '질병 가이드 점검 통과 — 세 화면 아래 · 40종 그대로 · 찾기 · 인쇄는 다 펴짐'));
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
