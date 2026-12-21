#!/usr/bin/env node
/* ═════════════════════════════════════════════════════════════════
   check-awardhub.js — 🏆 <b>회사 시상</b> 한 판 (판 X1095)

   사장님 말씀 (2026-12-21) 「배너/ 시상식 다 따로 있는데 그냥 - 회사 시상 칸 안에서
   같이 할수 있도록 시상 및 배너는 하나로 합치고」

   모양이 아니라 <b>눈에 보이는 결과</b>를 잽니다 (CLAUDE.md 8번).
   ① 🏢 팀 운영 판에 「회사 시상」 한 줄 — 축하 배너 · 시상식 PPT 가 따로 서지 않는다
   ② 그 줄을 누르면 고르는 단추 둘(시상식 PPT · 3W 축하 배너)과 시상식 틀이 선다
   ③ 「3W 축하 배너」 를 누르면 배너 틀이 보이고(보내기 허락 web-share) 시상식 틀은 가려진다 —
      <b>지우지 않는다</b>: 다시 누르면 같은 틀이 그대로 (적던 명단이 안 날아감)
   ④ 옛 화면(banner3w · awards_ppt)으로 열어도 같은 판이 그 쪽을 켠 채로 선다
   ⑤ 폰 너비에서 가로로 넘치지 않고 단추는 손가락 크기(44px 이상)
   ⑥ 화면 오류 0

   되돌려 본 것 — awhPick 이 틀을 새로 만들게 하면 ③ 이 울립니다 · 옛 화면을 따로 두면 ④ 가 울립니다.
   ═════════════════════════════════════════════════════════════════ */
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const PORT = 8998;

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
  await page.waitForFunction(() => typeof go === 'function' && typeof renderAwardHubPage === 'function', null, { timeout: 60000 });
  await page.waitForTimeout(1500);
  await page.addStyleTag({ content: '#arBriefOvl,#osLoginGate,#osGuideOvl,#osOvl,#osGuide,#mcPop,.mcal-pop{display:none!important}' });
  await page.evaluate(() => {
    document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide,#arBriefOvl,#mcPop').forEach(x => x.remove());
    OS.session = { user: { id: 'chk', email: 'chk@test' } };
    window.toast = function () {};
  });
  const base = errs.length;
  /* 눌러 봅니다 — 다른 화면의 뜨는 창(달력 풍선 등)이 덮어도 헛울리지 않게 단추 자신을 누릅니다 (8번) */
  const tapPick = k => page.evaluate(k => { const b = document.querySelector('#dynPane .awh-b[data-awh=' + k + ']'); if (b) b.click(); return !!b; }, k);
  const st = () => page.evaluate(() => {
    const d = document.getElementById('dynPane');
    const fr = Array.from(d.querySelectorAll('iframe[data-awh]')).map(f => ({ k: f.getAttribute('data-awh'), src: f.getAttribute('src'), allow: f.getAttribute('allow') || '', vis: f.offsetHeight > 0 }));
    const bs = Array.from(d.querySelectorAll('.awh-pick .awh-b'));
    return { at: currentTab(), fr, n: bs.length, on: bs.filter(b => b.classList.contains('on')).map(b => b.getAttribute('data-awh')),
      hmin: bs.length ? Math.min(...bs.map(b => b.getBoundingClientRect().height)) : 0, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth };
  });

  /* ① */
  await page.evaluate(() => go('org_hub')); await page.waitForTimeout(500);
  const rows = await page.evaluate(() => Array.from(document.querySelectorAll('#dynPane .ct-board .ct-r')).map(b => (b.getAttribute('onclick') || '').replace(/^go\('|'\).*$/g, '')));
  ok(rows.indexOf('award_hub') >= 0, '① 팀 운영 판에 「회사 시상」 한 줄 (' + rows.join(' · ') + ')');
  ok(rows.indexOf('banner3w') < 0 && rows.indexOf('awards_ppt') < 0, '① 축하 배너 · 시상식 PPT 가 따로 서지 않는다');

  /* ② */
  await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#dynPane .ct-r')).find(x => (x.getAttribute('onclick') || '').indexOf("'award_hub'") >= 0); if (b) b.click(); });
  await page.waitForTimeout(700);
  let s = await st();
  ok(s.at === 'award_hub' && s.n === 2, '② 회사 시상 판 — 고르는 단추 ' + s.n + '개 (지금 ' + s.at + ')');
  const aw = s.fr.find(f => f.k === 'awards');
  ok(s.on[0] === 'awards' && aw && aw.vis && aw.src === 'awards.html' && s.fr.length === 1, '② 처음엔 시상식 PPT 틀만 선다 (' + JSON.stringify(s.fr) + ')');

  /* ③ */
  await page.evaluate(() => { document.querySelector('#dynPane iframe[data-awh=awards]').setAttribute('data-mark', 'kept'); });
  await tapPick('banner'); await page.waitForTimeout(400);
  s = await st();
  const bn = s.fr.find(f => f.k === 'banner'), aw2 = s.fr.find(f => f.k === 'awards');
  ok(s.on.join() === 'banner' && bn && bn.vis && bn.src === 'banner.html', '③ 「3W 축하 배너」 를 누르면 배너 틀이 보인다');
  ok(bn && /web-share/.test(bn.allow), '③ 배너 틀은 보내기(web-share)를 허락한다');
  ok(aw2 && !aw2.vis, '③ 시상식 틀은 가려진다 — 지우지 않고');
  await tapPick('awards'); await page.waitForTimeout(300);
  const kept = await page.evaluate(() => { const f = document.querySelectorAll('#dynPane iframe[data-awh=awards]'); return { n: f.length, mark: f[0] && f[0].getAttribute('data-mark'), vis: f[0] && f[0].offsetHeight > 0 }; });
  ok(kept.n === 1 && kept.mark === 'kept' && kept.vis, '③ 다시 누르면 <b>같은</b> 시상식 틀이 그대로 — 적던 명단이 안 날아간다 (' + JSON.stringify(kept) + ')');

  /* ④ */
  await page.evaluate(() => go('banner3w')); await page.waitForTimeout(500);
  s = await st();
  ok(s.n === 2 && s.on.join() === 'banner' && s.fr.length === 1 && s.fr[0].k === 'banner', '④ 옛 화면 banner3w → 같은 판 · 배너 쪽이 켜짐');
  await page.evaluate(() => go('awards_ppt')); await page.waitForTimeout(500);
  s = await st();
  ok(s.n === 2 && s.on.join() === 'awards' && s.fr.length === 1 && s.fr[0].k === 'awards', '④ 옛 화면 awards_ppt → 같은 판 · 시상식 쪽이 켜짐');
  const found = await page.evaluate(() => { navFind('회사 시상'); const r = Array.from(document.querySelectorAll('#sidebar .tab-btn[data-tab]')).map(b => b.getAttribute('data-tab')); navFind(''); return r; });
  ok(found.indexOf('award_hub') >= 0, '④ 메뉴 찾기 「회사 시상」 → award_hub');

  /* ⑤ */
  ok(s.sw <= s.cw + 2 && s.hmin >= 44, '⑤ 폰 너비 — 가로 ' + s.sw + '/' + s.cw + ' · 단추 ' + Math.round(s.hmin) + 'px');

  /* ⑥ */
  ok(errs.length === base, '⑥ 화면 오류 0' + (errs.length > base ? ' — ' + errs.slice(base)[0] : ''));

  await browser.close(); server.close();
  console.log(fail ? '✗ ' + fail + '가지 어긋남' : '✓ 회사 시상 — 모두 통과');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
