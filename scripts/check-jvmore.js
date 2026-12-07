/* 🔎 <b>자비스가 새로 들어온 자료를 정말 꺼내는가</b> (판 X776)

   사장님 말씀 2026-12-07 — 「자비스가 이제 모든것까지 안에 있는 내용들을 활용해서 도와줄수 있는거지?」 → 「응 잘 풀어줘~!」.
   라이브 자비스에 물어보니 지난 한 달 새로 들어온 자료(담보 사전 · TA 반론 사례 · 화제별 전화 대본 · 걱정 물꼬 ·
   상품전략기 · 지인 영업 · 600클럽 · 보험 마스터 교재)를 <b>못 꺼냈습니다</b> — 「찾아본 곳」 에 그 자료가 없었습니다.
   자비스(app/apex-map.html)에 그 갈래를 이었고, 여기서 <b>실제로 물어</b> 그 갈래가 답하는지 봅니다.

     [1] 물음마다 <b>그 자료의 갈래</b>가 줄을 들고 나온다 — 갈래 이름(k) · 줄 제목에 든 글자로 잽니다
         (태그 · 클래스 이름이 아니라 <b>무엇이 나오는가</b>로 잽니다 · 8번)
     [2] 헛것을 안 잡는다 — 「소개 받는 화법」 이 담보 사전의 「…나눠 받는…」 담보로 끌려가지 않는다
     [3] 600클럽은 못 읽었을 때 <b>0점이라 말하지 않는다</b> (1번 — 「모름」 ≠ 0)
   ★ 견본 고객은 홍길동 · AI 는 끄고 앱 자료만으로 묻습니다 (3번). 서버는 부르지 않습니다. */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = process.env.JV_ROOT || path.join(__dirname, '..'), PORT = +(process.env.JV_PORT || 9233);
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };

/* 물음 · 나와야 하는 갈래(k) · 그 줄 제목에 들어야 하는 글자 */
const QS = [
  ['통합암 진단비가 뭐야', 'kjdict', /통합암/],
  ['관리해주는 분 있는데요', 'tabest', /관리|담당/],
  ['독감 화제로 전화 대본', 'tatrend', /독감/],
  ['상속세 걱정 어떻게 꺼내', 'mktalk', /상속/],
  ['우리WON 스테이블종신', 'insp', /스테이블/],
  ['이번 달 신상품 뭐 있어', 'insnew', /신상품/],
  ['너 금방 그만두는 거 아니야', 'jiin', /그만/],
  ['600클럽이 뭐야', 'c600', /600클럽/],
  ['보험 마스터 3권', 'deck', /보험 마스터 3권/]
];

const MT = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8' };
const srv = http.createServer((q, s) => {
  let p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  try { if (fs.statSync(p).isDirectory()) p = path.join(p, 'index.html'); } catch (e) {}
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; }
    s.writeHead(200, { 'Content-Type': MT[path.extname(p)] || 'application/octet-stream' }); s.end(d); });
});
const SEED = () => {
  try { localStorage.setItem('apex_login_ok', '1'); } catch (e) {}
  window.osLoadProfile = function(){}; window.osProfileApply = function(){};
  window.osShowLoginGate = function(){}; window.arLoad = function(){};
  window.osLoadClients = function(){}; window.cmLoadAll = function(cb){ if (cb) cb(); };
  window.toast = function(){};
  window.setupDone = function(){ return true; }; window.setupCanRun = function(){ return true; };
  window.osTabAllowed = function(){ return true; };
  OS.profile = { id: 'me', user_id: 'me', name: '윤설계', role: 'fp', team: 'A', active: true };
  OS.session = { user: { id: 'me' } };
  OSC.loaded = true; OSC.busy = false; OSC.err = '';
  CM.loaded = true; AR.loaded = true; AR.busy = ''; AR.cliRows = []; AR.db = [];
  OSC.list = [{ id: 'c0', name_masked: '홍○○', advisor_id: 'me', stage: 'AP', created_at: '2026-08-01', phone: '010-1234-5678' }];
  CM.meta = { c0: { nx: [], touch: [] } };
  try { cmRealSet('c0', '홍길동'); } catch (e) {}
  try { osHideLoginGate(); } catch (e) {}
  try { renderNav(); } catch (e) {}
  go('home');
};

(async () => {
  console.log('🔎 자비스가 새로 들어온 자료를 꺼내는가 (판 X776)');
  await new Promise(r => srv.listen(PORT, r));
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.route('**://**', rt => { const u = rt.request().url();
    if (u.indexOf('127.0.0.1:' + PORT) >= 0) return rt.continue();
    return rt.fulfill({ status: 200, contentType: 'application/javascript', body: '' }); });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(String(e.message || e)));
  await p.goto('http://127.0.0.1:' + PORT + '/app/index.html', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2400);
  await p.evaluate(SEED); await p.waitForTimeout(800);
  await p.evaluate(() => go('apexmap')); await p.waitForTimeout(2200);
  const f = p.frame({ url: /apex-map\.html/ });
  if (!f) { console.log('  ✗ 자비스 모드가 안 열립니다'); await b.close(); srv.close(); process.exit(1); }
  await f.evaluate(() => { ['gproxy', 'proxy', 'apikey', 'gkey'].forEach(k => LS.del(k)); jvExtLoad(); });
  await p.waitForTimeout(5000);

  console.log('\n[1] 물음마다 그 자료의 갈래가 답한다');
  for (const [q, k, re] of QS){
    const r = await f.evaluate(q => { let F = []; try { F = jvFind(q); } catch (e) { return { err: String(e) }; }
      return { L: F.filter(x => (x.rows || []).length).map(x => ({ k: x.k, n: x.n, t: x.rows.map(r => r.t).slice(0, 4) })) }; }, q);
    if (r.err){ is(false, '「' + q + '」 — 찾다 터짐: ' + r.err); continue; }
    const hit = r.L.find(x => x.k === k);
    const ok = !!hit && hit.t.some(t => re.test(t));
    is(ok, '「' + q + '」 → ' + (hit ? hit.n + ' · ' + hit.t[0] : '「' + k + '」 갈래가 안 나옴 — 나온 것: ' + (r.L.map(x => x.n).slice(0, 3).join(' / ') || '없음')));
  }

  console.log('\n[2] 헛것을 안 잡는다');
  const fz = await f.evaluate(() => { const F = jvFind('소개 받는 화법'); const x = F.find(s => s.k === 'kjdict' && (s.rows || []).length); return x ? x.rows.map(r => r.t).join(' / ') : ''; });
  is(!fz, '「소개 받는 화법」 에 담보 사전이 끼지 않는다' + (fz ? ' — 끼어든 것: ' + fz : ''));

  console.log('\n[3] 600클럽 — 못 읽으면 0점이라 하지 않는다');
  const c6 = await f.evaluate(() => { const P = window.parent; const keep = P.c6Info; P.c6Info = undefined;
    let t = ''; try { const x = jvFind('600클럽 이번 달 몇 점이야').find(s => s.k === 'c600'); t = x ? JSON.stringify(x.rows) : ''; } catch (e) { t = 'ERR ' + e; }
    P.c6Info = keep; return t; });
  is(!!c6 && !/\b0\s*P\b|0점/.test(c6) && /못|모르|읽지/.test(c6), '점수를 못 읽은 때 — 「0점」 대신 못 읽었다고 말한다' + (c6 ? '' : ' (600클럽 갈래가 안 나옴)'));

  is(!errs.length, '페이지 오류 0' + (errs.length ? ' — ' + errs.slice(0, 2).join(' | ') : ''));
  await b.close(); srv.close();
  console.log('\n' + (bad ? '✗ ' + bad + '곳이 어긋났습니다' : '✓ 자비스가 새로 들어온 자료를 꺼냅니다'));
  process.exit(bad ? 1 : 0);
})();
