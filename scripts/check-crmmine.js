/* check-crmmine.js — 🙋 DB 통합 CRM 「내 고객」 — 고객 365일과 CRM 을 <b>한 명단</b>으로 (판 X741)

   사장님 말씀 (2026-12-04)
     「DB통합CRM과 고객 이게 자꾸 깨지는데 … DB통합CRM에서 고객의 정보를 저장할수 있다면 … 고객을 밀어버리고
       여기에 DB통합CRM을해 바로 자기 고객을 볼수 있도록 · 문제 없는지 몇번 점검해」
     → 점검해 보니 고객(clients)을 밀면 <b>저장 리포트 102건이 같이 지워지고</b>(ON DELETE CASCADE)
       지인 실명이 팀에 열려서 → 「A로 가자」(밀지 않고 보이는 곳만 하나로).

   그래서 이 자가 지키는 것은 「화면이 섰나」 보다 <b>「아무것도 안 지우고 · 안 옮기나」</b> 입니다.

   재는 것 (견본 서버 · 견본 고객 이름은 「홍길동」 식 · 3번)
     [1] 내 고객 화면이 선다 — 고객 365일 분 · CRM 개인 분 · CRM 계약 분이 한 명단에
     [2] 이어진 분(dbs.client_id)은 <b>한 줄</b> — 두 번 서지 않는다
     [3] <b>내 것만</b> — 팀원 고객 · 회사 배정 중인 줄은 안 선다
     [4] 그리기만으로는 서버에 <b>한 줄도 안 쓴다</b> · 지우는 말(delete)은 어디서도 안 나간다
     [5] 번호가 같은 분 「🔗 잇기」 — 누르면 dbs.client_id 한 줄만 바뀌고 한 줄로 합쳐진다 · 둘이 같으면 안 세운다
     [6] 옛 서버(clients 에 연락처·약속 칸이 없음) — 예전 세 칸으로 다시 받아 <b>잇기 견주기가 안 비고</b> 명단도 선다
     [7] ★ 앱 안 — 「🙋 내 고객」 표는 <b>안 선다</b>. page=mine 으로 와도 · 그 단추를 눌러도 앱 「👥 고객」 으로 간다
         (판 X761 · 사장님 말씀 2026-12-06 「DB통합CRM하고, 고객하고 하나로 … 분산되서 안하기로 했잖아」)
     [8] (혼자 연 CRM) page=mine 이면 내 고객부터 · 없으면 예전 대시보드 · ★ 앱은 page=mine 을 <b>안</b> 붙인다(판 X761)
     [9] 🙈 이름 가리기 — 실명이 안 보인다
     [10] 콘솔 에러 0건                                                                                   */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');

const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = t => console.log('\n' + t);

/* ── [8] 앱이 처음 띄울 때 page=mine — 글로 봅니다 (mountCrm 한 곳) ── */
const APP = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
const mount = (APP.match(/function mountCrm\(\)\{[\s\S]*?f\._mounted=true;/) || [''])[0];
head('[8] 앱 — CRM 은 팀 대시보드부터 (고객 명단은 앱 「👥 고객」 하나 · 판 X761)');
is(/f\.src=CRM_URL/.test(mount) && !/page=mine/.test(mount.replace(/\/\*[\s\S]*?\*\//g, '')), 'mountCrm 이 CRM 주소에 page=mine 을 안 붙인다');

/* ── 견본 서버 — 쓴 것은 window.__W__, 고른 칸은 window.__SEL__ 에 남깁니다 ──
   OLD=1 이면 clients 에 phone 칸이 없는 옛 서버처럼 굽니다(그 칸을 고르면 에러). */
const STUB = old => `(function(){
var ME='u1',TM='u2';
function D(id,nm,src,st,who,tel,cid){return {id:id,customer_name:nm,phone:tel||'',region:'순천',stage:st,source:src,
  assigned_to:who||ME,created_by:who||ME,assigned_date:'2026-11-20',created_at:'2026-11-20T00:00:00Z',next_appt:null,memo:'',client_id:cid||null}}
var T={profiles:[{id:ME,name:'홍설계',role:'member',active:true},{id:TM,name:'김팀원',role:'member',active:true}],
  clients:[
    {id:'k1',advisor_id:ME,name_masked:'홍*동',phone:'010-1111-2222',next_appt:null,created_at:'2026-10-01T00:00:00Z'},  /* 이어진 분 */
    {id:'k2',advisor_id:ME,name_masked:'홍*순',phone:'010-3333-4444',next_appt:'2026-12-10T01:00:00Z',created_at:'2026-10-02T00:00:00Z'},  /* 365 에만 · 번호 짝 */
    {id:'k3',advisor_id:ME,name_masked:'박*호',phone:'',next_appt:null,created_at:'2026-10-03T00:00:00Z'},
    {id:'k4',advisor_id:ME,name_masked:'최*리',phone:'010-7777-8888',next_appt:null,created_at:'2026-10-04T00:00:00Z'},  /* 번호가 같은 두 분 ① */
    {id:'k5',advisor_id:ME,name_masked:'최*라',phone:'010-7777-8888',next_appt:null,created_at:'2026-10-05T00:00:00Z'},  /* ② — 짝 안 세움 */
    {id:'k9',advisor_id:TM,name_masked:'남*객',phone:'010-9999-0000',next_appt:null,created_at:'2026-10-06T00:00:00Z'}], /* 팀원 고객 */
  dbs:[
    D('d1','홍길동','소개','TA',ME,'010-1111-2222','k1'),            /* 개인 출처라 거르개로는 안 빠짐 — 이어짐으로만 한 줄 */
    D('d2','홍길순','지인','미접촉',ME,'010-3333-4444'),          /* 개인 · 번호가 k2 와 같음 */
    D('d3','김계약','보장분석','계약완료',ME,'010-5555-6666'),     /* 회사 배정이지만 계약 → 내 고객 */
    D('d4','이배정','보장분석','TA',ME,'010-1212-3434'),           /* 회사 배정 진행중 → 안 섬 */
    D('d5','정소개','소개','AP',TM,'010-4545-6767'),               /* 팀원 것 → 안 섬 */
    D('d6','최지인','지인','미접촉',ME,'010-7777-8888')],          /* 번호 같은 분이 둘 → 잇기 안 세움 */
  calls:[{id:'c1',db_id:'d1',created_by:ME,result:'상담',call_at:'2026-11-21T01:00:00Z',appointment_at:null,memo:''}],
  attendance:[],teams:[],team_members:[],app_config:[]};
window.__W__=[];window.__SEL__=[];
function B(tbl){
  var rows=(T[tbl]||[]).slice(),one=false,b={},op='',pay=null,err=null;
  b.select=function(c){ if(!op){window.__SEL__.push(tbl+':'+(c||'*'));
      if(${old ? 1 : 0}&&tbl==='clients'&&/phone/.test(c||''))err={message:'column clients.phone does not exist'};
      if(tbl==='clients'&&c&&c!=='*'){var ks=c.split(',');rows=rows.map(function(r){var o={};ks.forEach(function(k){if(k in r)o[k]=r[k]});return o})} }
    return b};
  ['eq','neq','in','gte','lte','gt','lt','is','like','ilike','not','or','order','limit','range','contains','filter','match']
   .forEach(function(k){b[k]=function(f,v){
     if(k==='range'&&typeof f==='number'&&f>0)rows=[];
     if(k==='eq'&&f&&rows.length&&f in rows[0])rows=rows.filter(function(r){return r[f]===v});
     if(k==='in'&&f&&rows.length&&f in rows[0])rows=rows.filter(function(r){return (v||[]).indexOf(r[f])>=0});
     return b}});
  b.single=b.maybeSingle=function(){one=true;return b};
  ['insert','update','upsert','delete'].forEach(function(k){b[k]=function(p){op=k;pay=p;return b}});
  b.then=function(res,rej){
    if(err)return Promise.resolve({data:null,error:err}).then(res,rej);
    var out=rows;
    if(op){window.__W__.push({t:tbl,op:op,p:pay,ids:rows.map(function(r){return r.id})});}
    if(op==='update'&&pay){rows.forEach(function(r){var R=(T[tbl]||[]).find(function(x){return x.id===r.id});for(var k in pay){r[k]=pay[k];if(R)R[k]=pay[k]}})}
    if(op==='insert'&&pay){var L=Array.isArray(pay)?pay:[pay];out=L.map(function(p,i){var r=Object.assign({id:tbl+'_n'+(T[tbl].length+i)},p);T[tbl].push(r);return r})}
    return Promise.resolve({data:one?(out[0]||null):out,error:null}).then(res,rej)};
  b.catch=function(f){return b.then(function(x){return x},f)};
  return b}
var U={id:ME,email:'u1@example.com'},S={user:U,access_token:'stub'};
window.supabase={createClient:function(){return {from:function(t){return B(t)},
  rpc:function(){return Promise.resolve({data:null,error:null})},
  auth:{onAuthStateChange:function(cb){setTimeout(function(){cb('SIGNED_IN',S)},0);return {data:{subscription:{unsubscribe:function(){}}}}},
    getSession:function(){return Promise.resolve({data:{session:S},error:null})},
    getUser:function(){return Promise.resolve({data:{user:U},error:null})},
    signInWithPassword:function(){return Promise.resolve({error:null})},signOut:function(){return Promise.resolve({error:null})}},
  channel:function(){return {on:function(){return this},subscribe:function(){return this},unsubscribe:function(){}}},
  removeChannel:function(){}}}};
})();`;

/* 앱(부모) 견본 — 고객 창 하나(cusGo)와 이름(cmName)만 셉니다 */
const WRAP = `<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0">
<iframe id="crmFrame" src="/db-crm.html?v=t&page=mine" style="width:100%;height:96vh;border:0"></iframe>
<script>window.OSC={list:[]};window.GOES=[];window.cusGo=function(o){GOES.push(o)};
window.cmName=function(c){return {k1:'홍길동',k2:'홍길순',k3:'박민호'}[c.id]||''};window.go=function(t){GOES.push({go:t})};</script></body></html>`;

const hardErr = e => e.filter(x => !/favicon|net::ERR|Failed to load resource|ERR_BLOCKED|ERR_FAILED/i.test(x));
const mineTxt = fr => fr.evaluate(() => [...document.querySelectorAll('#mineBody tr')].map(t => t.innerText.replace(/\s+/g, ' ')));

(async () => {
  const server = http.createServer((req, res) => {
    const u = decodeURIComponent(req.url.split('?')[0]);
    if (u === '/__wrap.html') { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); return res.end(WRAP); }
    const f = path.join(ROOT, u === '/' ? 'index.html' : u);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': (MIME[path.extname(f)] || 'application/octet-stream') + '; charset=utf-8' });
    fs.createReadStream(f).pipe(res);
  }).listen(0);
  const BASE = 'http://127.0.0.1:' + server.address().port;
  const browser = await chromium.launch();
  const errs = [];
  const open = async (url, old, real) => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 860 } });
    const page = await ctx.newPage();
    page.on('pageerror', e => errs.push(String(e && e.message || e)));
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    if (real) await ctx.addInitScript(o => { try { localStorage.setItem('apex_cli_real_u1', JSON.stringify(o)); } catch (e) {} }, real);
    await page.route('**://**', r => {
      const u = r.request().url();
      if (/supabase-js/.test(u)) return r.fulfill({ status: 200, contentType: 'text/javascript', body: STUB(old) });
      if (u.startsWith(BASE)) return r.continue();
      return r.abort();
    });
    await page.goto(BASE + url);
    let fr = page.mainFrame();
    if (url.startsWith('/__wrap')) fr = await (await page.waitForSelector('#crmFrame')).contentFrame();
    await fr.waitForFunction(() => typeof DBL !== 'undefined' && DBL.loaded && document.querySelector('#mineBody tr'), null, { timeout: 20000 });
    return { ctx, page, fr };
  };

  /* ── 혼자 열림 · page=mine ── */
  head('[1]~[5] · [8] · [9] 혼자 열림 (page=mine) · 이 기기에 실명 있음');
  let { ctx, fr } = await open('/db-crm.html?v=t&page=mine', false, { k1: '홍길동', k2: '홍길순', k3: '박민호', k4: '최수리', k5: '최수라' });
  is(await fr.evaluate(() => document.getElementById('page-mine').classList.contains('active')), '[8] page=mine 이면 내 고객 화면부터 선다');
  let rows = await mineTxt(fr);
  const has = s => rows.some(t => t.includes(s));
  const cnt = s => rows.filter(t => t.includes(s)).length;
  is(has('홍길순') && has('박민호') && has('김계약'), '[1] 고객 365일 분(박민호) · CRM 개인(홍길순) · CRM 계약(김계약)이 한 명단에 선다');
  is(cnt('홍길동') === 1, '[2] 이어진 분(홍길동 · client_id)은 한 줄 — 두 번 안 선다');
  is(rows.some(t => t.includes('홍길동') && t.includes('이어짐')), '[2] 그 줄에 「🔗 둘 다 · 이어짐」 이 적힌다');
  is(rows.some(t => t.includes('홍길동') && t.includes('TA')), '[2] 이어진 줄은 CRM 단계(TA)를 같이 보여 준다');
  is(!has('이배정'), '[3] 회사 배정 진행중인 줄(이배정)은 안 선다 — DB 관리에 있습니다');
  is(!has('정소개') && !has('남*객'), '[3] 팀원의 고객 · 팀원의 CRM 줄은 안 선다 (내 것만)');
  /* 로그인 때 출근표(attendance)에 한 줄 남는 것은 예전부터 있던 일입니다 — 고객이 든 표만 셉니다 */
  const CUS_T = ['dbs', 'clients', 'calls'];
  const cusW = () => fr.evaluate(T => (window.__W__ || []).filter(w => T.indexOf(w.t) >= 0), CUS_T);
  is((await cusW()).length === 0, '[4] 그리기만으로는 고객 표(dbs · clients · calls)에 한 줄도 안 쓴다');
  is(await fr.evaluate(() => /phone/.test((window.__SEL__ || []).filter(s => s.startsWith('clients:')).join('|'))), '[4] clients 는 이미 받던 그 자리에서 칸만 더 받는다(새로 부르지 않음)');
  /* [5] 잇기 */
  const pairBtn = await fr.$$eval('#mineBody tr', T => T.map(t => ({ t: t.innerText, b: !!t.querySelector('button[onclick^="mineLink"]') })));
  is(pairBtn.some(x => x.t.includes('홍길순') && x.b && x.t.includes('CRM')), '[5] 번호가 같은 CRM 줄(홍길순)에 「🔗 잇기」 가 선다');
  is(!pairBtn.some(x => x.t.includes('최지인') && x.b), '[5] 번호가 같은 분이 둘이면 「잇기」 를 안 세운다 (짐작으로 안 고름)');
  const before = cnt('홍길순');
  await fr.click('#mineBody tr:has-text("CRM") button[onclick^="mineLink"]');
  await fr.waitForFunction(() => (window.__W__ || []).some(w => w.t === 'dbs'), null, { timeout: 5000 }).catch(() => {});
  const W = await cusW();
  is(W.length === 1 && W[0].t === 'dbs' && W[0].op === 'update' && JSON.stringify(W[0].p) === '{"client_id":"k2"}' && W[0].ids.join() === 'd2',
     '[5] 누르면 dbs 한 줄(d2)의 client_id 만 k2 로 — 다른 칸·다른 표는 안 건드린다');
  rows = await mineTxt(fr);
  is(before === 2 && rows.filter(t => t.includes('홍길순')).length === 1 && rows.some(t => t.includes('홍길순') && t.includes('이어짐')),
     '[5] 이은 뒤에는 두 줄이 한 줄로 합쳐진다');
  /* [9] 가리기 */
  await fr.click('#mineMaskBtn');
  rows = await mineTxt(fr);
  is(!has('홍길동') && !rows.some(t => t.includes('홍길동')) && rows.some(t => t.includes('홍*동')), '[9] 🙈 이름 가리기 — 실명이 사라지고 가린 이름만');
  await fr.click('#mineMaskBtn');
  /* [4] 지우는 말은 어디서도 */
  const SRC = fs.readFileSync(path.join(ROOT, 'db-crm.html'), 'utf8');
  const mineSrc = (SRC.match(/\/\* ══ 🙋 <b>내 고객<\/b>[\s\S]*?function mineOld\(\)\{[\s\S]*?\n\}/) || [''])[0];
  is(mineSrc.length > 2000, '[4] 내 고객 코드 묶음을 읽었다');
  is(!/\.delete\(|\.insert\(|\.upsert\(|from\("clients"\)/.test(mineSrc), '[4] 내 고객 묶음에는 지우기 · 넣기 · clients 쓰기가 한 줄도 없다');
  await ctx.close();

  /* ── page 없이 — 예전 대시보드 ── */
  head('[8] page 없이 열면 예전 그대로');
  ({ ctx, fr } = await open('/db-crm.html?v=t', false));
  is(await fr.evaluate(() => document.getElementById('page-dashboard').classList.contains('active')), '[8] page 가 없으면 대시보드가 그대로 첫 화면');
  rows = await mineTxt(fr);
  is(rows.some(t => t.includes('홍*순')), '[1] 이 기기에 실명이 없으면 가린 이름(홍*순)을 그대로 — 이름을 지어내지 않는다');
  await ctx.close();

  /* ── 옛 서버 ── */
  head('[6] 옛 서버 — clients 에 연락처·약속 칸이 없음');
  ({ ctx, fr } = await open('/db-crm.html?v=t&page=mine', true));
  is(await fr.evaluate(() => Object.keys(cliIds).length) === 6, '[6] 예전 세 칸으로 다시 받아 잇기 견주기(cliIds)가 안 빈다');
  rows = await mineTxt(fr);
  is(rows.some(t => t.includes('홍*동') && t.includes('이어짐')) && rows.some(t => t.includes('박*호')), '[6] 명단도 그대로 선다');
  is(!(await fr.evaluate(() => MINE.cliErr)), '[6] 「고객 365일 명단을 못 받았다」 는 안 뜬다 (다시 받아 왔으니)');
  await ctx.close();

  /* ── 앱 안 ── */
  head('[7] 앱 안 — 「🙋 내 고객」 표는 안 서고 앱 「👥 고객」 으로 (판 X761)');
  let page; ({ ctx, page, fr } = await open('/__wrap.html', false));
  let G = await page.evaluate(() => window.GOES);
  is(G.some(x => x.go === 'clients') && !(await fr.evaluate(() => document.getElementById('page-mine').classList.contains('active'))),
     '[7] page=mine 으로 열려도 내 고객 표가 안 서고 앱 「👥 고객」(go clients)으로 간다');
  const btn = await fr.evaluate(() => { const b = document.querySelector('[data-page="mine"]'); return b ? b.textContent : ''; });
  is(/👥 고객/.test(btn) && !/🙋 내 고객/.test(btn), '[7] 메뉴 단추 이름도 「👥 고객 (앱 한 곳)」 — 두 번째 명단처럼 안 보인다 — ' + btn);
  await page.evaluate(() => { window.GOES.length = 0; });
  await fr.click('[data-page="mine"]');
  G = await page.evaluate(() => window.GOES);
  is(G.length === 1 && G[0].go === 'clients' && !(await fr.evaluate(() => document.getElementById('page-mine').classList.contains('active'))),
     '[7] 그 단추를 눌러도 표 대신 앱 「👥 고객」 으로');
  await ctx.close();

  head('[10] 콘솔 에러');
  const he = hardErr(errs);
  is(he.length === 0, '[10] 콘솔 에러 0건' + (he.length ? ' — ' + he.slice(0, 3).join(' | ') : ''));

  await browser.close(); server.close();
  console.log(bad ? `\n✗ ${bad}가지 어긋남` : '\n✓ 내 고객 — 다 맞습니다');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
