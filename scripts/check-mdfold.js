/* 🩺 알릴의무/보험금찾아줌 — 폰 4.8화면이던 것을 줄인다 (판 X930)
   사장님 말씀 (2026-12-14) 「다음 파트도 진행해」
   (뜻: 메뉴 단순화 다음 걸음 — 긴 화면 줄이기 · 「가장 중요한건 기존에 기능들을 깔끔하게 정리해서 활용하는게 목적」)

   모양이 아니라 <b>눈에 보이는 결과</b>를 잽니다 (CLAUDE.md 8번).
   ① 폰(390×844)에서 두 화면 반 아래로 선다 (전에는 4.8화면)
   ② 「이 화면 안에서 열기」 를 누르기 전에는 <b>빈 상자가 안 선다</b> — 누르면 그때 선다 (전에는 0.8화면짜리 빈 상자)
   ③ 「고지체크」 카드는 <b>한 장</b> — 그 안에 PDF 로 여는 길과 <b>고객 본인인증으로 여는 단추(gojiOpen)</b>가 같이 있다
   ④ 가입 경로 다섯은 <b>하나도 안 빠지고</b> 저마다 한 줄로 접혀 있다 · 누르면 언제 · ▲ · ▼ 가 선다 · 고지 질문표도 접혀 있고 줄은 그대로
   ⑤ 「사실대로·빠짐없이」 원칙 글은 접지 않고 늘 보인다
   ⑥ 인쇄하면 다 펴지고, 끝나면 도로 접힌다
   ⑦ 접힌 머리 줄은 44px 이상 · 「펴기」 글씨 13px 이상 · 폰 폭을 옆으로 안 민다
   ⑧ 조용하다                                                                                        */
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const PORT = 8919;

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
  await page.evaluate(() => go('med_disclosure'));
  await page.waitForTimeout(600);

  /* 판 X1027 — 진료분석이 바로 서므로(틀 하나가 한 화면 가까이) 그 틀을 <b>빼고</b> 잽니다 — 재는 것은 「둘레 글이 길어지지 않았나」 */
  const h = await page.evaluate(() => { const f = document.querySelector('#dynPane iframe[data-alc]'); return document.getElementById('dynPane').scrollHeight - (f ? f.getBoundingClientRect().height : 0); });
  ok(h > 0 && h <= 844 * 2.5, '① 폰에서 ' + (h / 844).toFixed(1) + '화면 (진료분석 틀 빼고 · 두 화면 반 아래 · 전에는 4.8화면)');

  /* ② 바로 들어가기 — 판 X1027 사장님 「알릴의무/보험금 찾아줌 하면, 바로 들어가지도록 해 어디 안 거치고」
     (전에는 「누르기 전에는 빈 상자가 안 선다」 를 쟀습니다 — X930. 이제는 메뉴를 누르면 진료분석이 바로 섭니다) */
  const fr = await page.evaluate(() => {
    const f = document.querySelector('#dynPane iframe[data-alc]'); if (!f) return null;
    return { vis: f.checkVisibility(), src: f.getAttribute('src') || '', h: Math.round(f.getBoundingClientRect().height),
      again: Array.from(document.querySelectorAll('#dynPane button')).some(x => /이 화면 안에서 열기/.test(x.textContent)) };
  });
  ok(!!fr && fr.vis && /jinryo\.html#goji$/.test(fr.src) && fr.h > 300 && !fr.again, '② 메뉴를 누르면 진료분석이 바로 섭니다 (' + (fr && fr.h) + 'px · 한 번 더 누르는 단추 없음)');

  /* ③ 고지체크 카드 한 장 · 본인인증 단추 */
  const gc = await page.evaluate(() => {
    const cards = Array.from(document.querySelectorAll('#dynPane .card')).filter(c => /^\s*\S*\s*고지체크/.test((c.querySelector('.card-title') || {}).textContent || ''));
    const btn = cards[0] && Array.from(cards[0].querySelectorAll('button')).find(b => /gojiOpen\(\)/.test(b.getAttribute('onclick') || ''));
    return { n: cards.length, auth: !!btn && btn.checkVisibility(), msg: document.querySelectorAll('#dynPane #gjo_msg').length, pdf: !!(cards[0] && cards[0].querySelector('a[target=_blank]')) };
  });
  ok(gc.n === 1 && gc.auth && gc.pdf && gc.msg === 1, '③ 고지체크 카드 ' + gc.n + '장 · 그 안에 PDF 로 여는 길 ' + (gc.pdf ? '있음' : '없음') + ' · 본인인증 단추 ' + (gc.auth ? '있음' : '없음'));

  /* ④ 경로 다섯 · 질문표 — 앱의 표(UW_PATHS · UW_TERMS)를 그대로 읽습니다 (5번) */
  const pm = await page.evaluate(() => {
    const ps = Array.from(document.querySelectorAll('#dynPane details.uw-path'));
    const names = ps.map(d => (d.querySelector('.nm') || {}).textContent);
    const miss = UW_PATHS.filter(p => names.indexOf(p.name) < 0).map(p => p.name);
    const open0 = ps.filter(d => d.open).length;
    const p = ps[1]; p.querySelector('summary').click();
    const shown = ['.uw-when', '.uw-good', '.uw-care'].every(k => p.querySelector(k) && p.querySelector(k).checkVisibility());
    p.open = false;
    const t = document.querySelector('#dynPane details.uw-termsec');
    return { want: UW_PATHS.length, n: ps.length, miss, open0, shown, tOpen: t ? t.open : null, tRows: t ? t.querySelectorAll('tbody tr').length : 0, tWant: UW_TERMS.length };
  });
  ok(pm.n === pm.want && pm.miss.length === 0 && pm.open0 === 0, '④ 가입 경로 ' + pm.n + '개 (표 ' + pm.want + ') 가 한 줄씩 접혀 있습니다 · 펴진 것 ' + pm.open0 + (pm.miss.length ? ' — 빠진 것 ' + pm.miss.join(' · ') : ''));
  ok(pm.shown, '④ 경로를 누르면 언제 · ▲ · ▼ 가 섭니다');
  ok(pm.tOpen === false && pm.tRows === pm.tWant, '④ 고지 질문표는 접혀 있고 줄은 ' + pm.tRows + '개 그대로 (표 ' + pm.tWant + ')');

  /* ⑤ 원칙 글 */
  const lg = await page.evaluate(() => {
    const el = Array.from(document.querySelectorAll('#dynPane .notice')).find(n => /사실대로·빠짐없이/.test(n.textContent));
    return !!el && !el.closest('details') && el.checkVisibility();
  });
  ok(lg, '⑤ 「고지는 사실대로·빠짐없이」 원칙 글이 접히지 않고 보입니다');

  /* ⑥ 인쇄 */
  const pr = await page.evaluate(() => {
    const all = () => Array.from(document.querySelectorAll('#dynPane details.uw-fold'));
    window.dispatchEvent(new Event('beforeprint'));
    const on = all().filter(d => d.open).length, n = all().length;
    window.dispatchEvent(new Event('afterprint'));
    return { n, on, after: all().filter(d => d.open).length };
  });
  ok(pr.n > 0 && pr.on === pr.n && pr.after === 0, '⑥ 인쇄하면 ' + pr.on + '/' + pr.n + '칸이 펴지고, 끝나면 ' + pr.after + '칸만 펴진 채 (0)');

  /* ⑦ 손가락 · 글씨 · 폭 */
  const sz = await page.evaluate(() => {
    const s = Array.from(document.querySelectorAll('#dynPane details.uw-fold>summary'));
    return { n: s.length, lo: s.filter(e => e.getBoundingClientRect().height < 44).length,
      small: Array.from(document.querySelectorAll('#dynPane .uw-ed')).filter(e => parseFloat(getComputedStyle(e).fontSize) < 13).length,
      wide: document.documentElement.scrollWidth };
  });
  ok(sz.n > 0 && sz.lo === 0 && sz.small === 0 && sz.wide <= 390, '⑦ 접힌 머리 ' + sz.n + '줄 · 44px 아래 ' + sz.lo + ' · 13px 아래 「펴기」 ' + sz.small + ' · 폭 ' + sz.wide);

  ok(errs.length === base, '⑧ 조용합니다' + (errs.length > base ? ' — ' + errs.slice(base, base + 2).join(' / ') : ''));
  await browser.close(); server.close();
  console.log('\n' + (fail ? '✗ ' + fail + '가지 빨간불' : '알릴의무 화면 점검 통과 — 두 화면 반 아래 · 빈 상자 없음 · 고지체크 한 장 · 경로 다섯 그대로'));
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
