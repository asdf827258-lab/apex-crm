/* 🧩 모듈 켜고 끄기 (판 X951 · mod*)
   사장님 말씀 (2026-12-16) 「모듈 켜고 끄기 해결해」

   모양이 아니라 <b>눈에 보이는 결과</b>를 잽니다 (CLAUDE.md 8번).
   ① 「나」 화면에 법인 · 투자·경제 · 콘텐츠·광고 · 팀 운영 스위치 넷이 서고, 누르면 켜짐/꺼짐이 바뀐다
   ② 끄면 그 칸이 서랍 메뉴 · 간편 메뉴에서 빠지고, 켜면 돌아온다 (손수 꽂아 둔 가로 띠 즐겨찾기는 그대로)
   ③ 끈 것도 <b>찾기 칸</b>에 치면 나오고, 주소(go)로는 그대로 열린다 — 지우지 않는다
   ④ 끈 칸의 화면에 지금 있으면 그 칸은 서랍에 남는다 (길을 잃지 않게)
   ⑤ 기본 — 이미 쓰던 분은 다 켜짐 · 새로 가입한 분은 꺼짐 · 가입일 모르면 켜짐
   ⑥ 고른 것은 apex_mod_v1 하나에 남는다 (사람마다 기기 사이로 따라감)
   ⑦ 누를 것 44px · 글씨 13px · 조용하다                                                   */
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const PORT = 8926;

const STUB = `
window.supabase={createClient:function(){
 var mk=function(){var a={};['select','eq','gte','lte','is','neq','in','not','order','limit','single','range','insert','update','upsert','delete','maybeSingle','or','ilike','like','match','filter','contains','overlaps','textSearch','csv','returns']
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
const ORGRE = /윤시현|온탑본부|(^|[^A-Za-z])TFA(?![A-Za-z])|(^|[^A-Za-z0-9])3W(?![A-Za-z0-9])|(^|[^A-Za-z])EM(?![A-Za-z])/;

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
  await page.waitForFunction(() => typeof go === 'function' && typeof onmDecide === 'function', null, { timeout: 60000 });
  await page.waitForTimeout(1500);
  await page.addStyleTag({ content: '#arBriefOvl,#osLoginGate,#osGuideOvl,#osOvl,#osGuide{display:none!important}' });
  await page.evaluate(() => {
    document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide,#arBriefOvl').forEach(x => x.remove());
    OS.session = { user: { id: 'chk', email: 'chk@test' } };
    window.toast = function () {};
    try { localStorage.clear(); } catch (e) {}
  });
  const base = errs.length;
  const navHas = (grp) => page.evaluate(g => navVisGroups().some(x => x.group === g), grp);
  const drawer = () => page.evaluate(() => { try { renderNav(); } catch (e) {} return (document.getElementById('navHost') || document.body).innerText; });
  const meOpen = async () => { await page.evaluate(() => { try { go('me'); } catch (e) {} }); await page.waitForTimeout(400); };
  const sw = () => page.evaluate(() => Array.from(document.querySelectorAll('.mod-r')).map(r => r.getAttribute('data-mod') + ':' + r.querySelector('.mod-sw').textContent));

  /* ⑤ 기본값 */
  const def = await page.evaluate(() => {
    localStorage.removeItem(MOD_KEY);
    const o = [];
    OS.profile = { id: 'chk', role: 'owner', plan: 'vip', created_at: '2026-03-01T00:00:00Z' }; o.push(modOn('biz'));
    OS.profile = { id: 'chk', role: 'owner', plan: 'vip', created_at: '2027-01-05T00:00:00Z' }; o.push(modOn('biz'));
    OS.profile = { id: 'chk', role: 'owner', plan: 'vip' }; o.push(modOn('biz'));
    return o;
  });
  ok(def[0] === true, '⑤ 이미 쓰시던 분은 켜짐 (바뀌는 것 없음)');
  ok(def[1] === false, '⑤ 새로 가입한 분은 꺼진 채 시작');
  ok(def[2] === true, '⑤ 가입일을 모르면 켜짐 (모름을 꺼짐으로 단정 않음)');

  await page.evaluate(() => { OS.profile = { id: 'chk', role: 'owner', plan: 'vip', created_at: '2026-03-01T00:00:00Z' }; localStorage.removeItem(MOD_KEY); try { localStorage.setItem(EZ_KEY, '0'); } catch (e) {} });
  ok(await navHas('법인 컨설팅') && await navHas('투자·경제') && await navHas('콘텐츠 제작') && await navHas('조직 관리'), '② 켜져 있으면 네 칸이 메뉴에 선다');
  const dt0 = await drawer();
  ok(dt0.indexOf('사업자 진단') >= 0, '② (견줄 것) 켜져 있을 때는 서랍에 「사업자 진단」 이 선다');

  /* ① 나 화면 스위치 */
  await meOpen();
  const s0 = await sw();
  ok(s0.length === 4 && s0.every(x => /켜짐$/.test(x)), '① 「나」 에 스위치 넷이 켜짐으로 선다 ' + JSON.stringify(s0));
  await page.click('.mod-r[data-mod="biz"] .mod-sw'); await page.waitForTimeout(200);
  const s1 = await sw();
  ok(s1[0] === 'biz:꺼짐' && s1.slice(1).every(x => /켜짐$/.test(x)), '① 누른 것만 꺼짐으로 바뀐다 ' + JSON.stringify(s1));
  const cnt = await page.evaluate(() => (document.querySelector('[data-ask="켠모듈수"]') || {}).textContent || '');
  ok(/4개 중 3개/.test(cnt), '① 켠 수를 바로 다시 센다 — ' + cnt.slice(0, 20));

  /* ② 메뉴에서 빠진다 */
  ok(!(await navHas('법인 컨설팅')), '② 끈 법인 칸이 메뉴 목록에서 빠진다');
  const dt = await drawer();
  ok(dt.indexOf('사업자 진단') < 0, '② 서랍에도 「사업자 진단」 이 안 선다');

  /* ③ 찾기 · 주소 */
  const found = await page.evaluate(() => { NAV_Q = '사업자'; const g = navVisGroups(); NAV_Q = ''; return g.some(x => x.group === '법인 컨설팅'); });
  ok(found, '③ 찾기 칸에 치면 끈 것도 나온다');
  await page.evaluate(() => { try { go('biz_diag'); } catch (e) {} }); await page.waitForTimeout(500);
  const opened = await page.evaluate(() => currentTab() === 'biz_diag' && (document.getElementById('dynPane') || {}).innerText.length > 50);
  ok(opened, '③ 주소(go)로는 그대로 열린다 — 지우지 않는다');
  ok(await navHas('법인 컨설팅'), '④ 그 화면에 있는 동안은 서랍에 남는다 (길을 잃지 않게)');

  /* 간편 메뉴 — 팀 운영을 끄면 간편에서도 빠진다 */
  await page.evaluate(() => { try { go('home'); } catch (e) {} modSet('team', false); localStorage.setItem(EZ_KEY, '1'); });
  const ez = await page.evaluate(() => ezGroups().reduce((a, g) => a.concat(g.items.map(i => i.id)), []));
  ok(ez.indexOf('crm') < 0, '② 팀 운영을 끄면 간편 메뉴에서도 「팀·DB 관리」 가 빠진다 ' + JSON.stringify(ez));
  await page.evaluate(() => { modSet('team', true); });
  const ez2 = await page.evaluate(() => ezGroups().reduce((a, g) => a.concat(g.items.map(i => i.id)), []));
  ok(ez2.indexOf('crm') >= 0, '② 다시 켜면 돌아온다');
  await page.evaluate(() => { localStorage.setItem(EZ_KEY, '0'); modSet('biz', true); });
  ok(await navHas('법인 컨설팅'), '② 법인도 다시 켜면 메뉴로 돌아온다');

  /* ⑥ 한 열쇠 */
  const kv = await page.evaluate(() => { modSet('inv', false); return JSON.parse(localStorage.getItem('apex_mod_v1')); });
  ok(kv && kv.inv === false && kv.biz === true && kv.cnt === true && kv.team === true, '⑥ 고른 것이 apex_mod_v1 하나에 남는다 ' + JSON.stringify(kv));
  const fresh = await page.evaluate(() => { OS.profile = { id: 'chk', role: 'owner', plan: 'vip', created_at: '2027-01-05T00:00:00Z' }; return [modOn('inv'), modOn('biz')]; });
  ok(fresh[0] === false && fresh[1] === true, '⑥ 한 번 고르면 기본값보다 고른 것이 앞선다');
  await page.evaluate(() => { OS.profile = { id: 'chk', role: 'owner', plan: 'vip', created_at: '2026-03-01T00:00:00Z' }; modSet('inv', true); });

  /* ⑦ 몸집 */
  await meOpen();
  const fit = await page.evaluate(() => {
    const b = Array.from(document.querySelectorAll('.mod-sw')).map(x => x.getBoundingClientRect().height);
    const t = Array.from(document.querySelectorAll('.mod-d,.mod-n')).map(x => parseFloat(getComputedStyle(x).fontSize));
    return { minH: Math.min.apply(null, b), minF: Math.min.apply(null, t), w: document.documentElement.scrollWidth };
  });
  ok(fit.minH >= 44, '⑦ 스위치 높이 ' + fit.minH + 'px ≥ 44');
  ok(fit.minF >= 13, '⑦ 글씨 ' + fit.minF + 'px ≥ 13');
  ok(fit.w <= 392, '⑦ 폰 폭 넘치지 않음 (' + fit.w + 'px)');
  await page.screenshot({ path: process.env.SHOT || '/dev/null', fullPage: false }).catch(() => {});

  ok(errs.length === base, '조용하다 (콘솔 오류 ' + (errs.length - base) + ')' + (errs.length > base ? ' — ' + errs.slice(base, base + 2).join(' | ') : ''));
  await browser.close(); server.close();
  if (fail) { console.log('\n✗ ' + fail + '개 어긋남'); process.exit(1); }
  console.log('\n✓ 모듈 켜고 끄기 — 끈 일은 메뉴에서만 빠지고, 찾으면 그대로 열립니다.');
})().catch(e => { console.error(e); process.exit(1); });
