/* check-onmpage.js — 🏷 조직 이름, 따로 열리는 화면까지 (판 X980)

   사장님 말씀 (2026-12-15) 「조직이름은 나, 또는 관리자 본인 팀원들만 보이게끔」 — 판 X949 는 본체(index.html)만 가렸습니다.
   지도 · 교육 캘린더 · 신입 교과서 · 신입 교재 · 하루 · 축하 배너 · 팀 은 <b>따로 열리는 화면</b>이라 그대로 섰습니다.
   (사주MBTI 는 혼자 서는 사이트 site-saju 와 바이트로 같아야 해서(check-sajusite) 안 건드립니다.)

   재는 것 (눈에 보이는 결과 · CLAUDE.md 8번)
     [1] ★★ 본체가 판정을 이 기기에 적음 — 아님 '0' · 대표 '1' · 로그아웃하면 지움(모름)
     [2] ★★ 「아님」 인 기기에서 따로 열리는 화면 일곱 곳 — 보이는 글 · 제목 · 풍선말 어디에도 조직 이름이 없음
     [3] ★ 모를 때 · 우리 조직이면 그대로 — 원래 이름이 선 화면이 있어야 이 자가 헛것을 안 잼
     [4] 낱말 목록은 한 곳(app/apex-onm.js) — 본체에 ONM_WORDS 가 두 벌로 없음
     [5] 입력 칸에 적은 글은 그대로 */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
const PAGES = ['apex-map', 'edu-cal', 'sinip-book', 'day', 'banner', 'sinip', 'team'];
const ORGRE = /윤시현|온탑본부|(^|[^A-Za-z])TFA(?![A-Za-z])|(^|[^A-Za-z0-9])3W(?![A-Za-z0-9])|(^|[^A-Za-z])EM(?![A-Za-z])/;
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const STUB = `window.supabase={createClient:function(){var mk=function(){var a={};['select','eq','gte','lte','is','neq','in','not','order','limit','single','range','insert','update','upsert','delete','maybeSingle','or','ilike','like','match','filter','contains'].forEach(function(k){a[k]=function(){return a}});a.then=function(r){return Promise.resolve({data:[],error:null}).then(r)};return a};
 return {from:mk,rpc:function(){return Promise.resolve({data:null,error:null})},channel:function(){var c={on:function(){return c},subscribe:function(){return c}};return c},removeChannel:function(){},
  auth:{getSession:function(){return Promise.resolve({data:{session:null}})},getUser:function(){return Promise.resolve({data:{user:null}})},onAuthStateChange:function(){return {data:{subscription:{unsubscribe:function(){}}}}},signOut:function(){return Promise.resolve({})}}};}};`;

(async () => {
  /* [4] */
  const IX = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8'), OJ = fs.readFileSync(path.join(ROOT, 'app/apex-onm.js'), 'utf8');
  is(!/var ONM_WORDS\s*=/.test(IX) && /var WORDS = \[/.test(OJ) && /<script src="apex-onm\.js"><\/script>/.test(IX), '[4] 낱말 목록은 app/apex-onm.js 한 곳 · 본체도 그것을 싣음');

  const server = http.createServer((req, res) => {
    const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  }).listen(0);
  const BASE = 'http://127.0.0.1:' + server.address().port;
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.route('**://**', r => {
    const u = r.request().url();
    if (u.indexOf(BASE) === 0) return r.continue();
    if (/supabase-js/.test(u)) return r.fulfill({ status: 200, contentType: 'application/javascript', body: STUB });
    return r.fulfill({ status: 200, contentType: /\.css/.test(u) ? 'text/css' : 'application/javascript', body: '' });
  });

  /* [1] 본체 */
  const pg = await ctx.newPage();
  await pg.goto(BASE + '/app/index.html#home', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await pg.waitForFunction(() => typeof onmApply === 'function' && window.APEX_ONM, null, { timeout: 60000 }).catch(() => {});
  await pg.waitForTimeout(800);
  const b1 = await pg.evaluate(() => {
    const r = {};
    localStorage.removeItem('onm_now');
    OS.profile = { id: 'm9', name: '점검', role: 'member', plan: 'vip' }; ONM.uid = 'm9'; ONM.st = false; onmApply(); r.no = localStorage.getItem('onm_now');
    OS.profile = { id: 'o1', name: '점검', role: 'owner', plan: 'vip' }; onmApply(); r.own = localStorage.getItem('onm_now');
    OS.profile = null; onmApply(); r.out = localStorage.getItem('onm_now');
    r.say = onmSay('윤시현의 두뇌 · TFA 업무관리 · TEAM · EMAIL');
    return r;
  });
  is(b1.no === '0' && b1.own === '1' && b1.out === null, '[1] 본체가 판정을 적음 — 아님 ' + b1.no + ' · 대표 ' + b1.own + ' · 로그아웃 ' + b1.out);
  is(b1.say === '팀 두뇌 · 업무관리 · TEAM · EMAIL', '[1] 본체의 onmSay 도 같은 목록 — ' + b1.say);
  await pg.close();

  /* [2] [3] 따로 열리는 화면 */
  const look = async (name, val) => {
    const p = await ctx.newPage();
    await p.addInitScript(v => { try { if (v === null) localStorage.removeItem('onm_now'); else localStorage.setItem('onm_now', v); } catch (e) {} }, val);
    await p.goto(BASE + '/app/' + name + '.html', { waitUntil: 'domcontentloaded', timeout: 60000 }).catch(() => {});
    await p.waitForTimeout(1500);
    const r = await p.evaluate(src => {
      const re = new RegExp(src), out = [];
      const txt = (document.body ? document.body.innerText : '').split('\n').concat([document.title]);
      document.querySelectorAll('[title],[placeholder],[aria-label]').forEach(e => ['title', 'placeholder', 'aria-label'].forEach(a => { const v = e.getAttribute(a); if (v) txt.push(v); }));
      txt.forEach(l => { if (re.test(l)) out.push(l.trim().slice(0, 50)); });
      return { hits: out, has: !!window.APEX_ONM };
    }, ORGRE.source).catch(e => ({ hits: ['(못 읽음 ' + e.message + ')'], has: false }));
    await p.close();
    return r;
  };
  let shown = 0;
  for (const nm of PAGES) {
    const no = await look(nm, '0'), un = await look(nm, null), ours = await look(nm, '1');
    is(no.has && no.hits.length === 0, '[2] ' + nm + ' — 아님이면 조직 이름 0곳' + (no.hits.length ? ' ← ' + JSON.stringify(no.hits.slice(0, 2)) : '') + ' (모를 때 ' + un.hits.length + '곳)');
    is(un.hits.length === ours.hits.length, '[3] ' + nm + ' — 모를 때와 우리 조직일 때는 같은 화면(' + un.hits.length + '곳)');
    if (un.hits.length) shown++;
  }
  is(shown >= 4, '[3] 원래 조직 이름이 서는 화면이 ' + shown + '곳 — 이 자가 헛것을 재지 않음');

  /* [5] */
  const p5 = await ctx.newPage();
  await p5.addInitScript(() => { try { localStorage.setItem('onm_now', '0'); } catch (e) {} });
  await p5.goto(BASE + '/app/edu-cal.html', { waitUntil: 'domcontentloaded' }); await p5.waitForTimeout(800);
  const v5 = await p5.evaluate(async () => { const i = document.createElement('input'); i.value = '윤시현 TFA'; i.placeholder = '예: 윤시현'; document.body.appendChild(i);
    const d = document.createElement('div'); d.textContent = '윤시현의 두뇌'; document.body.appendChild(d); await new Promise(r => setTimeout(r, 80)); return [i.value, d.textContent, i.placeholder]; });
  is(v5[0] === '윤시현 TFA' && v5[1] === '팀 두뇌' && v5[2] === '예: 대표', '[5] 입력 칸에 적은 글은 그대로 · 안내 글(placeholder)과 나중에 붙은 글은 바뀜 — ' + JSON.stringify(v5));
  await browser.close(); server.close();
  console.log(bad ? '\n✗ ' + bad + '개 어긋남' : '\n🏷 따로 열리는 화면 조직 이름 점검 통과');
  process.exit(bad ? 1 : 0);
})();
