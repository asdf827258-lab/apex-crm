/* 🏆 팀 운영(실행 체크판 · 지점장) — 묶음 여섯이 다 펴져 폰 6.8화면이던 것을 <b>지금 할 묶음만 펴기</b>로 (판 X922)
   사장님 말씀 (2026-12-15) 「다음 파트도 진행해」
   (뜻: 긴 화면 줄이기 — 「③ 안 줄이기 · 긴 화면을 먼저 고르고 그것만 보기로」.
    「가장 중요한건 기존에 기능들을 깔끔하게 정리해서 활용하는게 목적」)

   모양이 아니라 <b>눈에 보이는 결과</b>를 잽니다 (CLAUDE.md 8번).
   ① 폰(390×844)에서 지점장 체크판이 4.6화면 아래로 선다 (전에는 6.8)
   ② 한국 시각 8시 · 11시 · 15시 · 19시에 각각 아침 · 오전 · 오후 · 마감 묶음 <b>하나만</b> 펴져 있다
      금요일 묶음은 금요일에만 · 월 1회는 1~7일에만 펴져 있다
   ③ 체크 항목은 하나도 안 빠진다 — 앱의 CK_LDR 여섯 묶음 수 그대로
   ④ 접혀도 「몇 / 몇」 이 보이고, 편 묶음에서 한 칸을 누르면 그 수가 따라 바뀐다
   ⑤ 한 번 편 묶음은 화면을 다시 그려도 편 채로 있다
   ⑥ 인쇄하면 다 펴지고, 끝나면 도로 접힌다
   ⑦ 접힌 머리 줄은 44px 이상 · 폰 폭을 옆으로 안 민다
   ⑧ 조용하다                                                                                        */
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const PORT = 8921;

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
  const base = errs.length;
  const T = 844;
  /* 지점장으로 엽니다 — 체크판은 지점장 칸(ck_lead)입니다 */
  const open = async (kstH, dow, dom) => page.evaluate(([kstH, dow, dom]) => {
    window.gbIsLead = function () { return true; };
    /* 한국 시각을 정해 둡니다: 2026-12 의 요일·날짜를 골라 그 날 kstH 시 */
    const pick = () => { for (let d = 1; d <= 31; d++) { const t = Date.UTC(2026, 11, d, kstH, 5); const x = new Date(t); if ((dow == null || x.getUTCDay() === dow) && (dom == null || d === dom)) return t; } return Date.UTC(2026, 11, 15, kstH, 5); };
    const fake = pick() - 9 * 3600 * 1000; const realNow = Date.now; Date.now = function () { return fake; };
    CK.fold = {}; TH.cat = 'ck_lead'; CK.tab = 'leader'; go('teamhub');
    const ds = Array.from(document.querySelectorAll('#dynPane details.ck-fold[data-k]'));
    const st = {}; ds.forEach(d => { st[d.getAttribute('data-k')] = d.open; });
    Date.now = realNow;   /* 시계를 되돌려 놓습니다 (check-clockfree [3]) */
    return { st, h: document.getElementById('dynPane').scrollHeight };
  }, [kstH, dow, dom]);

  /* ① 길이 */
  const a = await open(19, 2, null);
  ok(a.h > 0 && a.h <= T * 4.6, '① 지점장 체크판 ' + (a.h / T).toFixed(1) + '화면 (4.6 아래 · 전에는 6.8)');

  /* ② 시각마다 그 묶음 하나만 */
  const slots = [[8, 'la', '아침'], [11, 'lb', '오전'], [15, 'lc', '오후'], [19, 'ld', '마감']];
  for (const [hh, k, nm] of slots) {
    const r = await open(hh, 2, null);   /* 화요일 · 8일 아님 */
    const on = ['la', 'lb', 'lc', 'ld'].filter(x => r.st[x]);
    ok(on.length === 1 && on[0] === k && !r.st.lw && !r.st.lno, '② ' + hh + '시에는 「' + nm + '」 만 펴져 있습니다 (펴진 것: ' + on.join(',') + (r.st.lw ? ',lw' : '') + ')');
  }
  const fri = await open(15, 5, null);
  ok(fri.st.lw === true, '② 금요일에는 「금요일」 묶음이 펴져 있습니다');
  const d3 = await open(15, null, 3), d20 = await open(15, null, 20);
  ok(d3.st.lm === true && d20.st.lm === false, '② 「월 1회」 는 1~7일에만 펴져 있습니다 (3일 ' + d3.st.lm + ' · 20일 ' + d20.st.lm + ')');

  /* ③ 하나도 안 빠진다 */
  const c = await page.evaluate(() => {
    const want = ['a', 'b', 'c', 'd', 'week', 'month'].reduce((s, k) => s + (CK_LDR[k] || []).length, 0);
    const got = Array.from(document.querySelectorAll('#dynPane details.ck-fold[data-k] .ck-it')).length;
    return { want, got, folds: document.querySelectorAll('#dynPane details.ck-fold[data-k^="l"]').length };
  });
  ok(c.want > 0 && c.got === c.want && c.folds === 7, '③ 체크 ' + c.got + '칸이 다 있습니다 (자료 ' + c.want + ') · 접는 묶음 ' + c.folds + '개 (여섯 + 하지 않는 것)');

  /* ④ 접혀도 수가 보이고, 누르면 따라 바뀐다 */
  const n = await page.evaluate(() => {
    const ds = Array.from(document.querySelectorAll('#dynPane details.ck-fold[data-k]'));
    const closedN = ds.filter(d => !d.open && d.getAttribute('data-k') !== 'lno').filter(d => { const e = d.querySelector('summary .ck-n'); return e && e.checkVisibility() && /\d+ \/ \d+/.test(e.textContent); }).length;
    const closed = ds.filter(d => !d.open && d.getAttribute('data-k') !== 'lno').length;
    const d = ds.find(x => x.getAttribute('data-k') === 'lc'); d.open = true;
    const before = d.querySelector('.ck-n').textContent;
    d.querySelector('.ck-it').click();
    const after = d.querySelector('.ck-n').textContent;
    d.querySelector('.ck-it').click();   /* 되돌려 둡니다 */
    return { closedN, closed, before, after };
  });
  ok(n.closed > 0 && n.closedN === n.closed, '④ 접힌 묶음 ' + n.closed + '개 모두 「몇 / 몇」 이 보입니다');
  ok(n.before !== n.after, '④ 편 묶음에서 한 칸을 누르면 수가 바뀝니다 (' + n.before + ' → ' + n.after + ')');

  /* ⑤ 편 것은 다시 그려도 편 채 */
  const keep = await page.evaluate(() => {
    const d = document.querySelector('#dynPane details.ck-fold[data-k="lw"]');
    d.open = true; d.dispatchEvent(new Event('toggle'));
    ckPaint(); if (typeof thGo === 'function') thGo('ck_lead');
    return document.querySelector('#dynPane details.ck-fold[data-k="lw"]').open;
  });
  ok(keep === true, '⑤ 펴 둔 「금요일」 묶음이 다시 그려도 펴져 있습니다');

  /* ⑥ 인쇄 */
  const pr = await page.evaluate(() => {
    const all = () => Array.from(document.querySelectorAll('#dynPane details.ck-fold'));
    const before = all().filter(d => d.open).length;
    window.dispatchEvent(new Event('beforeprint')); const on = all().filter(d => d.open).length, n = all().length;
    window.dispatchEvent(new Event('afterprint')); return { n, on, before, after: all().filter(d => d.open).length };
  });
  ok(pr.n > 0 && pr.on === pr.n && pr.after === pr.before, '⑥ 인쇄하면 ' + pr.on + '/' + pr.n + '묶음이 펴지고, 끝나면 ' + pr.after + '묶음만 펴진 채 (전 ' + pr.before + ')');

  /* ⑦ 손가락 · 폭 */
  const sz = await page.evaluate(() => ({ lo: Array.from(document.querySelectorAll('#dynPane details.ck-fold>summary')).filter(e => e.getBoundingClientRect().height < 44).length, wide: document.documentElement.scrollWidth }));
  ok(sz.lo === 0 && sz.wide <= 392, '⑦ 머리 줄 모두 44px 이상 (낮은 것 ' + sz.lo + ') · 폭 ' + sz.wide + 'px');

  ok(errs.length === base, '⑧ 조용합니다' + (errs.length > base ? ' — ' + errs.slice(base).join(' / ') : ''));
  await browser.close(); server.close();
  console.log(fail ? '\n✗ ' + fail + '건' : '\n✓ 팀 운영 체크판 접기 — 모두 통과');
  process.exit(fail ? 1 : 0);
})();
