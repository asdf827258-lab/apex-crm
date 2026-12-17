/* 🏷 조직 이름 — 우리 조직에만 (판 X949 · onm*)
   사장님 말씀 (2026-12-15) 「조직이름은 나, 또는 관리자 본인 팀원들만 보이게끔」

   모양이 아니라 <b>눈에 보이는 결과</b>를 잽니다 (CLAUDE.md 8번).
   ① 판정 — 관리자(대표·관리자·본부장·마스터)가 든 팀의 팀원이면 우리 조직, 아니면 아님.
      팀은 team_members · profiles.team_id 두 곳에 나뉘어 적혀 있어 둘 다 본다
   ② 우리 조직이 아니면 메뉴 · 화면 어디에도 「윤시현 · 온탑본부 · TFA · EM · 3W」 가 안 보인다
      — 나중에 그려진 화면에도 (홈 → 업무관리 → 두뇌 → 축하 배너)
   ③ 고객이 적은 글(입력 칸)은 손대지 않는다
   ④ 대표 · 관리자에게는 원래 이름 그대로
   ⑤ 모를 때(서버를 못 읽음 · 로그인 전)는 안 바꾼다 — 사장님 화면이 깜빡이지 않게
   ⑥ 영어 낱말 속 글자(TEAM · EMAIL · 3WAY)는 안 바꾼다 · 조용하다                    */
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const PORT = 8924;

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

  /* ① 판정 */
  const d = await page.evaluate(() => {
    const admins = [{ id: 'a1', team_id: null }, { id: 'a2', team_id: 'T2' }];
    const mem = [{ team_id: 'T1', member_id: 'a1' }, { team_id: 'T1', member_id: 'm1' }, { team_id: 'T3', member_id: 'm3' }];
    return {
      viaTm: onmDecide({ id: 'm1' }, admins, mem),
      viaProf: onmDecide({ id: 'm2', team_id: 'T2' }, admins, mem),
      other: onmDecide({ id: 'm3' }, admins, mem),
      none: onmDecide({ id: 'm4' }, admins, mem)
    };
  });
  ok(d.viaTm === true, '① 관리자가 든 팀(team_members)의 팀원 → 우리 조직');
  ok(d.viaProf === true, '① 관리자 팀이 profiles.team_id 에만 적혀 있어도 → 우리 조직');
  ok(d.other === false, '① 다른 팀 팀원 → 아님');
  ok(d.none === false, '① 팀 없음 → 아님');

  /* 화면을 차례로 그리고 보이는 글에 조직 이름이 있나 */
  const tour = async (tabs) => {
    const out = {};
    for (const t of tabs) {
      await page.evaluate(x => { try { go(x); } catch (e) {} }, t);
      await page.waitForTimeout(500);
      out[t] = await page.evaluate(src => {
        const re = new RegExp(src);
        const txt = (document.getElementById('dynPane') || document.body).innerText + '\n' + (document.querySelector('nav,#nav,.nav,#navList') ? document.querySelector('nav,#nav,.nav,#navList').innerText : '');
        const m = txt.split('\n').filter(l => re.test(l));
        return m.slice(0, 3);
      }, ORGRE.source);
    }
    return out;
  };
  const TABS = ['home', 'airep', 'brain', 'emcenter', 'banner3w'];

  /* ④ 대표 — 원래 이름 */
  await page.evaluate(() => { OS.profile = { id: 'chk', name: '점검', role: 'owner', plan: 'vip' }; onmApply(); try { renderNav(); } catch (e) {} });
  const own = await tour(TABS);
  ok((own.airep || []).length + (own.brain || []).length > 0, '④ 대표에게는 원래 이름이 그대로 보인다 (' + JSON.stringify((own.airep || []).concat(own.brain || []).slice(0, 1)) + ')');

  /* ⑤ 모름 — 바꾸지 않는다 */
  await page.evaluate(() => { OS.profile = { id: 'm9', name: '점검', role: 'member', plan: 'vip' }; ONM.uid = ''; ONM.st = null; onmApply(); });
  const unk = await page.evaluate(() => onmOurs());
  ok(unk === null, '⑤ 서버를 못 읽은 설계사는 「모름」 (기억도 없음)');
  const unkT = await tour(['airep']);
  ok((unkT.airep || []).length > 0, '⑤ 모를 때는 바꾸지 않는다 (사장님 화면 깜빡임 막기)');

  /* ② 아님 — 어디에도 안 보인다 · 나중에 그린 화면도 */
  await page.evaluate(() => { ONM.uid = 'm9'; ONM.st = false; onmApply(); try { renderNav(); } catch (e) {} });
  await page.waitForTimeout(300);
  const oth = await tour(TABS);
  const leak = Object.keys(oth).filter(k => oth[k].length);
  ok(leak.length === 0, '② 우리 조직이 아니면 화면 다섯 어디에도 조직 이름이 없다' + (leak.length ? ' — ' + JSON.stringify(oth[leak[0]]) : ''));
  const navT = await page.evaluate(src => { const re = new RegExp(src); return Array.from(document.querySelectorAll('button,a,[onclick]')).map(b => (b.innerText || '') + ' ' + (b.getAttribute('title') || '')).filter(t => re.test(t)).slice(0, 3); }, ORGRE.source);
  ok(navT.length === 0, '② 단추 글 · 풍선말(title)에도 없다' + (navT.length ? ' — ' + JSON.stringify(navT) : ''));
  const gen = await page.evaluate(() => document.body.innerText.indexOf('업무관리') >= 0 || document.body.innerText.indexOf('팀 두뇌') >= 0);
  ok(gen, '② 그 자리에는 일반 이름(업무관리 · 팀 두뇌)이 선다');

  /* 나중에 붙은 글도 바뀐다 */
  const late = await page.evaluate(async () => {
    const el = document.createElement('div'); el.id = 'onmLate'; el.textContent = '윤시현의 두뇌 · TFA 업무관리 · 3W 축하';
    document.body.appendChild(el); await new Promise(r => setTimeout(r, 60));
    const t = el.textContent; el.remove(); return t;
  });
  ok(!ORGRE.test(late) && /팀 두뇌/.test(late), '② 나중에 붙은 글도 바뀐다 → ' + late);

  /* ③ 입력 칸은 손대지 않는다 */
  const inp = await page.evaluate(async () => {
    const i = document.createElement('input'); i.value = '윤시현 TFA'; const ta = document.createElement('textarea'); ta.textContent = '온탑본부 메모';
    const ce = document.createElement('div'); ce.setAttribute('contenteditable', 'true'); ce.textContent = 'TFA 고객 메모';
    document.body.appendChild(i); document.body.appendChild(ta); document.body.appendChild(ce); await new Promise(r => setTimeout(r, 60));
    const v = [i.value, ta.value, ce.textContent]; i.remove(); ta.remove(); ce.remove(); return v;
  });
  ok(inp[0] === '윤시현 TFA' && inp[1] === '온탑본부 메모' && inp[2] === 'TFA 고객 메모', '③ 입력 칸 · 메모 칸 · 직접 적는 칸의 글은 그대로 → ' + JSON.stringify(inp));

  /* ⑥ 영어 낱말 속 글자 */
  const w = await page.evaluate(() => onmSay('TEAM · EMAIL · 3WAY · APEX TFA · EM 전용'));
  ok(w === 'TEAM · EMAIL · 3WAY · APEX 업무관리 · 교육담당 전용', '⑥ 영어 낱말 속 글자는 그대로 → ' + w);

  /* 서버를 못 읽으면 모름 그대로 */
  const fl = await page.evaluate(async () => {
    ONM.uid = ''; ONM.st = null; try { localStorage.clear(); } catch (e) {}
    const bak = osClient;
    window.osClient = function () { return { from: function () { const a = {}; ['select', 'in'].forEach(k => a[k] = () => a); a.then = r => Promise.resolve({ data: null, error: { message: 'x' } }).then(r); return a; } }; };
    onmCheck(); await new Promise(r => setTimeout(r, 120));
    window.osClient = bak; return onmOurs();
  });
  ok(fl === null, '⑤ 팀을 못 읽으면 「아님」 이라고 단정하지 않는다');

  /* 읽으면 기억한다 */
  const rd = await page.evaluate(async () => {
    ONM.uid = ''; ONM.st = null;
    const bak = osClient;
    window.osClient = function () { return { from: function (t) { const a = {}; ['select', 'in'].forEach(k => a[k] = () => a); a.then = r => Promise.resolve({ data: t === 'profiles' ? [{ id: 'a1', team_id: 'T1' }] : [{ team_id: 'T1', member_id: 'a1' }, { team_id: 'T9', member_id: 'm9' }], error: null }).then(r); return a; } }; };
    onmCheck(); await new Promise(r => setTimeout(r, 150));
    window.osClient = bak; ONM.uid = ''; ONM.st = null; return [localStorage.getItem('apex_onm_m9'), onmOurs()];
  });
  ok(rd[0] === '0' && rd[1] === false, '① 다른 팀이라고 읽으면 이 기기에 기억해 다음에도 바로 쓴다');

  ok(errs.length === base, '조용하다 (콘솔 오류 ' + (errs.length - base) + ')' + (errs.length > base ? ' — ' + errs.slice(base, base + 2).join(' | ') : ''));
  await browser.close(); server.close();
  if (fail) { console.log('\n✗ ' + fail + '개 어긋남'); process.exit(1); }
  console.log('\n✓ 조직 이름 — 우리 조직에만, 나머지는 일반 이름으로 섭니다.');
})().catch(e => { console.error(e); process.exit(1); });
