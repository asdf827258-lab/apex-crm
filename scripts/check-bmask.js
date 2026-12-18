/* check-bmask — 🤖 캐릭터 도우미가 걸음마다 사용가이드에서 찾아 주나 (판 X1042)
   사장님 말씀 (2026-12-18) 「캐릭터 도우미도 매번 메뉴얼에 추천 또는 궁금한 점을 물어보거나 찾아줘」.

   지키는 것 — 눈에 보이는 결과로 잽니다 (8번 · 이름이 아니라 「섰나 · 눌리나 · 답이 오나」)
   [1] 보장분석 전·후 만들기를 앱 안에서 열면, 처음 보이는 🧭 따라하기 띠에 물음 둘 + 적어서 묻기 칸이 <b>보인다</b>
   [2] 물음을 누르면 앱 아래 🤖 자비스가 펴지고 <b>그 물음을 받아 답한다</b> — 전·후 만들기는 그대로 떠 있다
   [3] 적어서 물어도 똑같이 건너간다
   [4] 걸음이 바뀌면 물음도 그 걸음 것으로 바뀐다 (예시 채우기 → 다음 걸음)
   [5] 표에 있는 물음마다 자비스가 답을 낸다 — 「모르겠다」 로 끝나지 않는다
   [6] 앱 밖(새 탭)에서 열면 줄을 안 세운다 — 눌러도 아무 일 없는 단추를 두지 않는다 (6번)
   [7] 인쇄에는 안 나온다
   [8] 물음은 한 표(BM_ASK)에만 — 말풍선과 띠가 각자 적지 않는다 (5번)
   ★ 견본은 홍길동 · 바깥 주소는 모두 막습니다 (서버 0번).                                         */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), PORT = 9263;
let bad = 0;
const ok = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) bad++; };

/* [8] 정적 — 물음이 BM_ASK 한 표에만 */
const BA = fs.readFileSync(path.join(ROOT, 'app/ba.html'), 'utf8');
const WK = fs.readFileSync(path.join(ROOT, 'app/ba-walk.js'), 'utf8');
console.log('[8] 물음은 한 표에만');
ok(/var BM_ASK=\{/.test(BA), 'ba.html 에 BM_ASK 표가 있다');
const SAY = (BA.split('function bmSay(){')[1] || '').split('\n}')[0];
ok(SAY.length > 50 && !/ask:\[/.test(SAY) && (SAY.match(/ask:BM_ASK/g) || []).length === 4, 'bmSay 네 걸음이 물음을 따로 적지 않고 BM_ASK 를 가리킨다');
ok(/bmAskHtml\(/.test(WK) && !/bm-q/.test(WK), '따라하기 띠는 bmAskHtml 을 불러 쓴다 (단추를 따로 짓지 않는다)');

const MT = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml' };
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
/* 자비스 창의 말 — 내가 건넨 말 · 마지막 답 */
const jv = p => p.evaluate(() => {
  const f = document.getElementById('apexMapFrame'), d = f && f.contentDocument;
  const me = d ? [...d.querySelectorAll('.msg.me')].map(x => x.innerText.replace(/\s+/g, ' ').trim()) : [];
  const j = d ? [...d.querySelectorAll('.msg.j')] : [];
  const ba = document.getElementById('baScreen');
  const dock = document.querySelector('.jv-dock');
  return { me, nj: j.length, last: j.length ? j[j.length - 1].innerText.replace(/\s+/g, ' ').slice(0, 200) : '',
    ba: !!(ba && ba.offsetHeight), dock: !!(dock && dock.offsetHeight > 100) };
});

(async () => {
  await new Promise(r => srv.listen(PORT, r));
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1366, height: 900 } });
  await ctx.route('**://**', rt => { const u = rt.request().url(); if (u.indexOf('127.0.0.1:' + PORT) >= 0) return rt.continue(); return rt.abort(); });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.message || e)));
  try {
    await p.goto('http://127.0.0.1:' + PORT + '/app/index.html', { waitUntil: 'domcontentloaded' });
    await p.waitForTimeout(2400); await p.evaluate(SEED); await p.waitForTimeout(800);
    await p.evaluate(() => openBa()); await p.waitForTimeout(3500);
    const fr = p.frames().find(f => /ba\.html/.test(f.url()));

    console.log('[1] 처음 보이는 따라하기 띠에 묻기 줄이 선다');
    const s1 = await fr.evaluate(() => { const a = document.querySelector('#bfwBand .bm-ask');
      return a ? { h: a.offsetHeight, q: [...a.querySelectorAll('.bm-q')].filter(x => x.offsetHeight).map(x => x.textContent), inp: !!(a.querySelector('input') && a.querySelector('input').offsetHeight), tbl: BM_ASK } : null; });
    ok(s1 && s1.h > 0, '묻기 줄이 눈에 보인다');
    ok(s1 && s1.q.length === 2 && s1.q.join() === s1.tbl[1].join(), '1번 걸음 물음 둘이 BM_ASK[1] 그대로 — ' + (s1 ? s1.q.join(' · ') : '없음'));
    ok(s1 && s1.inp, '적어서 묻기 칸이 보인다');

    console.log('[2] 물음을 누르면 자비스가 받아 답한다');
    const q0 = s1 ? s1.q[0] : '';
    await fr.click('#bfwBand .bm-q >> nth=0'); await p.waitForTimeout(3500);
    let r = await jv(p);
    ok(r.dock, '앱 아래 자비스 띠가 펴졌다');
    ok(r.me.indexOf(q0) >= 0, '자비스가 「' + q0 + '」 를 받았다');
    ok(r.nj > 0 && r.last.length > 10, '자비스가 답했다 — ' + r.last.slice(0, 60));
    ok(r.ba, '전·후 만들기는 그대로 떠 있다');

    console.log('[3] 적어서 물어도 건너간다');
    await fr.fill('#bfwBand .bm-af input', '통합암 진단비가 뭐야');
    await fr.click('#bfwBand .bm-af button'); await p.waitForTimeout(3000);
    r = await jv(p);
    ok(r.me.indexOf('통합암 진단비가 뭐야') >= 0, '적은 말이 자비스에게 갔다');
    ok(/통합암/.test(r.last), '그 말의 답이 왔다 (담보 사전) — ' + r.last.slice(0, 60));
    ok(await fr.evaluate(() => document.querySelector('#bfwBand .bm-af input').value === ''), '보낸 뒤 칸이 비었다');

    console.log('[4] 걸음이 바뀌면 물음도 바뀐다');
    await fr.evaluate(() => { doSample(); }); await p.waitForTimeout(1500);
    const s4 = await fr.evaluate(() => { const bd = document.getElementById('bfwBand'); const n = bd ? +bd.getAttribute('data-cur') : 0;
      return { n, q: bd ? [...bd.querySelectorAll('.bm-q')].map(x => x.textContent) : [], want: BM_ASK[n] || [] }; });
    ok(s4.n > 1, '예시를 채우니 다음 걸음(' + s4.n + ')으로 갔다');
    ok(s4.q.length === 2 && s4.q.join() === s4.want.join(), s4.n + '번 걸음 물음이 그 걸음 것 — ' + s4.q.join(' · '));

    console.log('[5] 표의 물음마다 자비스가 답을 낸다');
    const all = await fr.evaluate(() => { const o = {}; Object.keys(BM_ASK).forEach(k => BM_ASK[k].forEach(q => { o[q] = 1; })); return Object.keys(o); });
    for (const q of all) {
      const n0 = (await jv(p)).nj;
      await p.evaluate(q => jvDockAsk(q), q); await p.waitForTimeout(2600);
      r = await jv(p);
      ok(r.nj > n0 && !/모르겠|찾지 못|못 찾/.test(r.last.slice(0, 80)), '「' + q + '」 → ' + r.last.slice(0, 50));
    }

    console.log('[7] 인쇄에는 안 나온다');
    await p.evaluate(() => { try { jvDockOpen(false); } catch (e) {} });
    await fr.evaluate(() => { try { bfwSel(1); } catch (e) {} });
    const pp = fr.page(); await pp.emulateMedia({ media: 'print' });
    ok(await fr.evaluate(() => { const a = document.querySelector('.bm-ask'); return !a || getComputedStyle(a).display === 'none'; }), '인쇄할 때 묻기 줄이 숨는다');
    await pp.emulateMedia({ media: 'screen' });

    console.log('[6] 앱 밖에서 열면 줄을 안 세운다');
    const q = await ctx.newPage();
    await q.goto('http://127.0.0.1:' + PORT + '/app/ba.html', { waitUntil: 'domcontentloaded' }); await q.waitForTimeout(2500);
    ok(await q.evaluate(() => typeof bmAskHtml === 'function' && !document.querySelector('.bm-ask')), '새 탭(자비스 없음)에서는 묻기 줄이 없다');
    await q.close();

    ok(!errs.length, '화면 오류 없음' + (errs.length ? ' — ' + errs.slice(0, 2).join(' | ') : ''));
  } catch (e) { ok(false, '돌다 멈춤 — ' + String(e.message || e).slice(0, 200)); }
  await b.close(); srv.close();
  console.log(bad ? '\n✗ check-bmask — ' + bad + '곳' : '\n✓ check-bmask — 캐릭터 도우미가 걸음마다 사용가이드에서 찾아 줍니다');
  process.exit(bad ? 1 : 0);
})();
