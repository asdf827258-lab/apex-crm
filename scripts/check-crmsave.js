/* check-crmsave.js — 💾 DB 통합 CRM 의 「통화 저장」 · 「저장」 이 <b>손가락으로 눌리는가</b> (판 X734)

   사장님 말씀 (2026-12-04)
     「DB CRM 접촉 작성란 오른쪽에서 수정하는걸루 바꼈던데 통화저장하는 버튼이 ? 이버튼때문에 안눌려요....
       지금 고객 저장도 그렇고 칸 확인해서 DB통합 CRM이 문제 없도록 … 정확히 테스트해」

   ⚠ 글자 점검은 「단추가 있다」 만 압니다. 단추가 있어도 <b>그 위에 다른 것이 앉아 있으면</b> 못 누릅니다.
     그래서 여기서는 앱(부모) 안에 CRM 을 틀로 띄우고 — 앱의 「?」 · 🎙 · 아래 단추 띠를 <b>앱과 같은 자리</b>에
     세운 뒤 — 저장 단추 한가운데에 <b>무엇이 맨 위에 있는지</b> 재고, 그 자리를 실제 마우스로 눌러
     서버(견본)에 한 줄이 들어가는지까지 봅니다. 견본 고객 이름은 「홍길동」 (3번).

   재는 것 (넓은 화면 1280 · 노트북 1100 · 태블릿 1024 · 폰 390)
     [1] 📞 통화 — 표의 「접촉」 단추 → 창 → 「통화 저장」 한가운데 맨 위가 그 단추 · 눌러서 calls 에 한 줄
     [2] ✏️ 고치기 — 이름 단추 → 창 → 「저장」 한가운데 맨 위가 그 단추 · 눌러서 dbs 가 바뀜
     [3] 창이 열린 동안 앱의 떠 있는 것(? · 🎙 · 아래 띠)은 감춰지고, 닫으면 <b>다시 선다</b>
     [4] CRM 알림(토스트)은 사라진 뒤에도 투명하게 남아 있으니 <b>누름을 가로채지 않는다</b>
     [5] 콘솔 에러 0건
     [6] 칸 — 「동네·상세위치」 적는 칸이 「📍 주소로 찾기」 에 밀려 찌그러지지 않는다
     [7] 창이 열린 동안 뜬 알림이 저장 · 취소 단추를 눈으로도 안 가린다                                                                       */
const { chromium } = require('playwright');
const CLK = require('./lib-clock.js');
const http = require('http'), fs = require('fs'), path = require('path');

const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = t => console.log('\n' + t);

/* ── 앱(부모)의 떠 있는 것들 — 자리는 <b>app/index.html 에서 그대로 읽어</b> 세웁니다 ──
   여기 수를 따로 적으면 앱이 자리를 옮겨도 이 점검은 옛 자리를 잽니다 (5번). */
const APP = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
const pick = (re, what) => { const m = APP.match(re); if (!m) { is(false, what + ' — app/index.html 에서 못 찾음'); return ''; } return m[1] || m[0]; };
const fabInline = pick(/b\.id='osGuideFab'[\s\S]*?b\.style\.cssText='([^']+)'/, '「?」 단추 모양');
const vaCss = pick(/'(#osVaFab\{position:fixed;[\s\S]*?\})'/, '🎙 단추 자리 · 모양').replace(/'\+\s*'/g, '');   /* JS 글 잇기('…'+'…')를 풀어 CSS 한 줄로 */
const guideBottom = pick(/'(#osGuideFab\{bottom:18px\})'/, '「?」 아래 자리');
const narrowM = APP.match(/'@media\(max-width:1100px\)\{'\+\s*'(#osGuideFab\{bottom:calc\([^']+)'\+\s*'(#osVaFab\{bottom:calc\([^']+)'/);
const STATIC = ['#crmScreen{', 'body.crm-mode #crmScreen{', '#crmScreen .fin-frame{', '.fin-float{']
  .map(k => { const i = APP.indexOf('\n' + k); return i < 0 ? '' : APP.slice(i + 1, APP.indexOf('\n', i + 1)); });
is(STATIC.every(Boolean), 'CRM 화면 · 아래 단추 띠 CSS 를 app/index.html 에서 읽었다');
const winRule = (APP.match(/body\.crm-mode\.crm-win #osGuideFab[\s\S]*?\{display:none!important;\}/) || [''])[0];
const WRAP = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>:root{--r-pill:999px;--primary:#1A56DB;--t-hero2:#1A56DB;--t2:20px;--shadow-md:none;--shadow-lg:none}
body{margin:0}${STATIC.join('\n')}
#osGuideFab{${fabInline}}${guideBottom}${vaCss}
@media(max-width:1100px){${narrowM ? narrowM[1] + narrowM[2] : ''}}
${winRule}</style></head>
<body class="crm-mode"><div id="crmScreen"><iframe id="crmFrame" class="fin-frame" src="/db-crm.html?v=t"></iframe>
<div class="fin-float"><button class="ff-back">← 워크스페이스</button><button class="ff-ico">🧠</button><button class="ff-ico">📖</button><button class="ff-ico">↺</button><button class="ff-ico">↗</button></div></div>
<button id="osGuideFab">?</button><button id="osVaFab">🎙</button></body></html>`;

/* ── 견본 서버(supabase-js 대신) — 쓴 것은 window.__W__ 에 남깁니다 ── */
const STUB = `(function(){
function D(id,nm,st){return {id:id,customer_name:nm,phone:'010-0000-000'+id.slice(1),region:'순천',stage:st,
  assigned_to:'u1',created_by:'u1',assigned_date:'2026-11-20',created_at:'2026-11-20T00:00:00Z',next_appt:null,memo:'',source:'보장분석'}}
var T={profiles:[{id:'u1',name:'홍길동',role:'admin',active:true}],
  dbs:[D('d1','홍길동','TA'),D('d2','홍길순','미접촉'),D('d3','김견본','AP')],
  calls:[{id:'c1',db_id:'d1',created_by:'u1',result:'부재',call_at:'2026-11-21T01:00:00Z',appointment_at:null,memo:''}],
  attendance:[],teams:[],team_members:[],app_config:[],clients:[]};
window.__W__=[];
function B(tbl){
  var rows=(T[tbl]||[]).slice(),one=false,b={},op='',pay=null;
  b.select=function(){return b};
  ['eq','neq','in','gte','lte','gt','lt','is','like','ilike','not','or','order','limit','range','contains','filter','match']
   .forEach(function(k){b[k]=function(f,v){
     if(k==='eq'&&f&&rows.length&&f in rows[0])rows=rows.filter(function(r){return r[f]===v});
     if(k==='in'&&f&&rows.length&&f in rows[0])rows=rows.filter(function(r){return (v||[]).indexOf(r[f])>=0});
     return b}});
  b.single=b.maybeSingle=function(){one=true;return b};
  ['insert','update','upsert','delete'].forEach(function(k){b[k]=function(p){op=k;pay=p;return b}});
  b.then=function(res,rej){
    var out=rows;
    if(op){window.__W__.push({t:tbl,op:op,p:pay});}
    if(op==='update'&&pay)rows.forEach(function(r){for(var k in pay)r[k]=pay[k]});
    if(op==='insert'&&pay){var L=Array.isArray(pay)?pay:[pay];out=L.map(function(p,i){var r=Object.assign({id:tbl+'_n'+(T[tbl].length+i)},p);T[tbl].push(r);return r})}
    return Promise.resolve({data:one?(out[0]||null):out,error:null}).then(res,rej)};
  b.catch=function(f){return b.then(function(x){return x},f)};
  return b}
var U={id:'u1',email:'u1@example.com'},S={user:U,access_token:'stub'};
window.supabase={createClient:function(){return {from:function(t){return B(t)},
  rpc:function(){return Promise.resolve({data:null,error:null})},
  auth:{onAuthStateChange:function(cb){setTimeout(function(){cb('SIGNED_IN',S)},0);return {data:{subscription:{unsubscribe:function(){}}}}},
    getSession:function(){return Promise.resolve({data:{session:S},error:null})},
    getUser:function(){return Promise.resolve({data:{user:U},error:null})},
    signInWithPassword:function(){return Promise.resolve({error:null})},signOut:function(){return Promise.resolve({error:null})}},
  channel:function(){return {on:function(){return this},subscribe:function(){return this},unsubscribe:function(){}}},
  removeChannel:function(){}}}};
})();`;

const hardErr = e => e.filter(x => !/favicon|net::ERR|Failed to load resource|ERR_BLOCKED|ERR_FAILED/i.test(x));

(async () => {
  const server = http.createServer((req, res) => {
    const u = decodeURIComponent(req.url.split('?')[0]);
    if (u === '/__wrap.html') { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); return res.end(WRAP); }
    const f = path.join(ROOT, u === '/' ? 'index.html' : u);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': (MIME[path.extname(f)] || 'application/octet-stream') + '; charset=utf-8' });
    fs.createReadStream(f).pipe(res);
  }).listen(0);
  const PORT = server.address().port, BASE = 'http://127.0.0.1:' + PORT;
  const browser = await chromium.launch();
  const SIZES = [[1280, 800, '넓은 화면(옆창)'], [1100, 760, '노트북 1100(옆창 경계)'], [1024, 768, '태블릿(가운데 창)'], [390, 844, '폰']];
  const shotDir = process.env.CRMSAVE_SHOTS || '';

  for (const [w, h, label] of SIZES) {
    head(`[${w}×${h}] ${label}`);
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: w < 500 });
    await CLK.pin(ctx);
    const page = await ctx.newPage(), errs = [];
    page.on('pageerror', e => errs.push(String(e && e.message || e)));
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await page.route('**://**', r => {   /* 바깥은 끊습니다(check-netblock) — 견본 서버와 이 통의 파일만 */
      const u = r.request().url();
      if (/supabase-js/.test(u)) return r.fulfill({ status: 200, contentType: 'text/javascript', body: STUB });
      if (u.startsWith(BASE)) return r.continue();
      return r.abort();
    });
    await page.goto(BASE + '/__wrap.html');
    const fh = await page.waitForSelector('#crmFrame'); const fr = await fh.contentFrame();
    await fr.waitForFunction(() => document.querySelector('#dbBody .cus-open') && typeof window.openCall === 'function', null, { timeout: 20000 });
    await fr.evaluate(() => goPage('db'));   /* 사장님이 보시는 그 자리 — 「DB 관리」 표 */

    /* 단추 한가운데에서 — 부모 맨 위가 틀(iframe)이고, 틀 안 맨 위가 그 단추인가 */
    /* 단추 위 다섯 점(가운데 · 네 귀퉁이 안쪽 4px)에서 — 부모 맨 위가 틀(iframe)이고, 틀 안 맨 위가 그 단추인가.
       가운데 한 점만 재면 「?」 가 단추 오른쪽 절반을 덮어도 통과합니다(처음에 그렇게 헛통과했습니다 · 8번). */
    const topAt = async (sel) => {
      await fr.evaluate(s => { const b = document.querySelector(s); b && b.scrollIntoView({ block: 'nearest' }); }, sel);
      const r = await fr.evaluate(s => { const b = document.querySelector(s); if (!b) return null; const q = b.getBoundingClientRect();
        const P = [[.5, .5], [0, 0], [1, 0], [0, 1], [1, 1]].map(([fx, fy]) => {
          const x = q.left + 4 + (q.width - 8) * fx, y = q.top + 4 + (q.height - 8) * fy, t = document.elementFromPoint(x, y);
          return { x, y, inner: !!(t && (t === b || b.contains(t))), who: t ? (t.id || t.className || t.tagName) : '-' }; });
        return { P, w: q.width, h: q.height }; }, sel);
      if (!r) return { ok: false, why: '단추 없음' };
      const fb = await fh.boundingBox();
      const pts = await page.evaluate(L => L.map(p => { const t = document.elementFromPoint(p[0], p[1]); return t ? (t.id || t.className || t.tagName) : '-'; }),
        r.P.map(p => [fb.x + p.x, fb.y + p.y]));
      const vis = r.P.every(p => p.y > 0 && p.y < h && p.x > 0 && p.x < w);
      const badAt = r.P.map((p, i) => (p.inner && pts[i] === 'crmFrame') ? '' : ('점' + (i + 1) + ' 부모=' + pts[i] + ' · 틀=' + p.who)).filter(Boolean);
      const px = fb.x + r.P[0].x, py = fb.y + r.P[0].y;
      return { ok: vis && !badAt.length, px, py, why: !vis ? '화면 밖' : (badAt.length ? badAt.join(' / ') : '다섯 점 모두 그 단추(' + Math.round(r.w) + '×' + Math.round(r.h) + 'px)') };
    };
    const fabsShown = () => page.evaluate(() => ['osGuideFab', 'osVaFab'].map(id => getComputedStyle(document.getElementById(id)).display !== 'none')
      .concat([getComputedStyle(document.querySelector('#crmScreen .fin-float')).display !== 'none']));
    const nW = () => fr.evaluate(() => window.__W__.length);

    is((await fabsShown()).every(Boolean), '창이 없을 때는 앱의 ? · 🎙 · 아래 단추 띠가 그대로 떠 있다');

    /* [4] 알림을 한 번 띄웠다 사라지게 — 투명한 상자가 누름을 가로채면 안 된다 */
    await fr.evaluate(() => toast('견본 알림 — 저장했습니다 길게 길게 적힌 한 줄', 50));
    await fr.waitForFunction(() => !document.getElementById('toast').classList.contains('show'));
    is(await fr.evaluate(() => getComputedStyle(document.getElementById('toast')).pointerEvents === 'none'), '[4] CRM 알림 상자는 누름을 가로채지 않는다(pointer-events:none)');

    /* [1] 📞 통화 — 표의 「접촉」 단추를 손으로 */
    const callBtn = await fr.$('#dbBody [onclick*="openCall(\'d1\')"]');
    is(!!callBtn, '[1] 표에 홍길동님 「접촉」(openCall) 단추가 있다');
    if (callBtn) { await callBtn.scrollIntoViewIfNeeded(); await callBtn.click(); }
    await fr.waitForFunction(() => document.getElementById('callModal').classList.contains('open'));
    const side = await fr.evaluate(w => { const q = document.querySelector('#callModal .modal-box').getBoundingClientRect();
      return Math.round(q.right) === w && Math.round(q.width) === 460 && Math.round(q.top) === 0; }, w);   /* 몸 표(cside)는 폭과 상관없이 붙으니 <b>실제 자리</b>로 잽니다 */
    is(w >= 1100 ? side : !side, '[1] ' + (w >= 1100 ? '오른쪽 옆창으로 열렸다' : '가운데 창으로 열렸다(옆창은 1100px 이상만)'));
    await page.waitForFunction(() => document.body.classList.contains('crm-win'), null, { timeout: 5000 }).catch(() => {});
    is((await fabsShown()).every(v => !v), '[3] 창이 열린 동안 앱의 ? · 🎙 · 아래 단추 띠가 감춰졌다');
    await fr.fill('#callMemo', '견본 통화 — 다음 주 다시');
    const sc = await topAt('#callModal button[onclick*="saveCall"]');
    is(sc.ok, '[1] 「통화 저장」 위 어디를 눌러도 그 단추다 — ' + sc.why);
    if (shotDir) await page.screenshot({ path: path.join(shotDir, `call_${w}.png`) });
    const n0 = await nW();
    if (sc.px) await page.mouse.click(sc.px, sc.py);
    await fr.waitForFunction(n => window.__W__.length > n, n0, { timeout: 5000 }).catch(() => {});
    const wc = await fr.evaluate(() => window.__W__.filter(x => x.t === 'calls' && x.op === 'insert'));
    is(wc.length === 1 && wc[0].p.db_id === 'd1' && wc[0].p.memo === '견본 통화 — 다음 주 다시', '[1] 마우스로 눌러 calls 에 한 줄 들어갔다(홍길동 · 적은 메모 그대로)');
    await fr.evaluate(() => { ['callModal', 'nextModal'].forEach(id => { const m = document.getElementById(id); if (m && m.classList.contains('open')) closeModal(id); }); });
    await page.waitForFunction(() => !document.body.classList.contains('crm-win'), null, { timeout: 5000 }).catch(() => {});
    is((await fabsShown()).every(Boolean), '[3] 창을 닫으니 ? · 🎙 · 아래 단추 띠가 다시 섰다');

    /* [2] ✏️ 고치기 — 이름 단추를 손으로(내 고객 → DB 수정 창) */
    const nm = await fr.$('#dbBody .cus-open[onclick*="cusOpen(\'d2\')"]');
    is(!!nm, '[2] 표에 홍길순님 이름 단추가 있다');
    if (nm) { await nm.scrollIntoViewIfNeeded(); await nm.click(); }
    await fr.waitForFunction(() => document.getElementById('dbModal').classList.contains('open'));
    await page.waitForFunction(() => document.body.classList.contains('crm-win'), null, { timeout: 5000 }).catch(() => {});
    await fr.fill('#dbMemo', '견본 비고 — 저녁 7시 이후');
    const sd = await topAt('#dbModal button[onclick*="saveDb"]');
    /* [6] 칸 — 「동네·상세위치」 가 「📍 주소로 찾기」 에 밀려 찌그러지지 않는다(옆창에서 60px 이었음) */
    const addrW = await fr.evaluate(() => { const i = document.getElementById('dbAddr'); return i ? Math.round(i.getBoundingClientRect().width) : -1; });
    is(addrW >= 150, '[6] 「동네·상세위치」 적는 칸 폭 ' + addrW + 'px — 글을 적을 만하다(150px 이상)');
    /* [7] 창이 열린 동안 뜬 알림은 저장 · 취소 단추를 <b>눈으로도</b> 안 가린다 */
    await fr.evaluate(() => toast('견본 알림 — 창이 열린 동안', 4000));
    await new Promise(r => setTimeout(r, 400));   /* 알림이 미끄러져 자리 잡는 0.22초를 지나서 잽니다 */
    const ov = await fr.evaluate(() => { const t = document.getElementById('toast').getBoundingClientRect();
      return [...document.querySelectorAll('#dbModal .modal-foot button')].some(b => { const q = b.getBoundingClientRect();
        return !(t.right <= q.left || t.left >= q.right || t.bottom <= q.top || t.top >= q.bottom); }); });
    is(!ov, '[7] 창이 열린 동안 뜬 알림이 「저장」 · 「취소」 단추를 가리지 않는다' + (ov ? ' — ' + await fr.evaluate(() => JSON.stringify(document.getElementById('toast').getBoundingClientRect())) : ''));
    await fr.evaluate(() => { document.getElementById('toast').classList.remove('show'); });
    is(sd.ok, '[2] 「저장」 위 어디를 눌러도 그 단추다 — ' + sd.why);
    if (shotDir) await page.screenshot({ path: path.join(shotDir, `edit_${w}.png`) });
    const n1 = await nW();
    if (sd.px) await page.mouse.click(sd.px, sd.py);
    await fr.waitForFunction(n => window.__W__.length > n, n1, { timeout: 5000 }).catch(() => {});
    const wd = await fr.evaluate(n => window.__W__.slice(n).filter(x => x.t === 'dbs' && x.op === 'update' && x.p && 'customer_name' in x.p), n1);   /* 앞의 통화 저장도 dbs 단계를 고치니, 이 누름 뒤 · DB 수정 꼴(이름 칸 있음)만 */
    const tmsg = await fr.evaluate(() => document.getElementById('toast').textContent);
    is(wd.length === 1 && wd[0].p.memo === '견본 비고 — 저녁 7시 이후' && wd[0].p.customer_name === '홍길순', '[2] 마우스로 눌러 dbs 가 바뀌었다(홍길순 · 비고 그대로 · 이름 안 바뀜)' + (wd.length ? '' : ' — 알림: ' + tmsg));
    await page.waitForFunction(() => !document.body.classList.contains('crm-win'), null, { timeout: 5000 }).catch(() => {});
    is(!(await page.evaluate(() => document.body.classList.contains('crm-win'))), '[3] 저장해 창이 닫히니 표가 떨어졌다(떠 있는 단추가 돌아온다)');

    is(hardErr(errs).length === 0, '[5] 콘솔 에러 0건' + (hardErr(errs).length ? ' — ' + hardErr(errs).slice(0, 3).join(' | ') : ''));
    await ctx.close();
  }
  await browser.close(); server.close();
  console.log(bad ? ('\n✗ ' + bad + '건 어긋남') : '\n✓ DB 통합 CRM 의 「통화 저장」 · 「저장」 은 어느 폭에서나 손가락으로 눌리고, 실제로 저장됩니다');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
