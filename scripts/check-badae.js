/* 📜 보장 전·후 — 가로 보여주기 「설계사 대본」 · 🧠 두뇌가 재무&보장 상담자료로 가르친다 (판 X808)
   사장님 말씀 2026-12-09 —
     「재무&보장 상담자료를 통해서, 그걸 너가 공부하고, 알려줄수 있도록 해.
       그리고 가로버전으로 고객에게 보여주기에, 대본을 삽입해서 바로 확인할 수 있도록 만들어보자」

   [1] 📜 대본 — 처음엔 닫혀 있다 · 아래 띠 「대본」 단추 · N 키로 열고 닫는다
   [2] 📜 대본 말 — 여는 말 · 묻는 말은 BA_WALK 한 곳에서(5번) · 「화면 말」 은 그 장의 따옴표 한 줄 그대로(1번) ·
       다음 장 이름 · 장을 넘기면 따라 바뀐다
   [3] 📜 대본 말에 금액 · 세율 · 나이 숫자가 없다(2번) · 묻는 말은 질문(?)이다
   [4] 📜 인쇄 · 가로 PDF 에 안 나간다 · 대본을 열면 떠 있는 길잡이와 겹치지 않는다
   [5] 📊 두뇌 — 상담자료 묶음의 장을 덱에서 <b>전부</b> 찾는다(머리글로) · 못 찾으면 못 찾았다고 적는다
   [6] 📊 두뇌 — 대본을 덱에서 그대로 읽는다(옮겨 적지 않는다) · 고객 말 → 연습 · 조심 · 알기
   [7] 📊 두뇌 — 고른 걱정에 맞는 묶음에 ★ · ④ 길잡이에도 · 설계사용(부록)은 고객용 목록에 없다
   [8] 📊 두뇌 — ▶ 이 장 열어 보기 → 그 장이 뜨고 ✕ 로 두뇌로 돌아온다
   [9] 화면이 안 터졌나

   ⚠ 바깥은 막습니다 (7번). 덱은 이 저장소의 정적 파일입니다.
   ⚠ 되돌림 — 각 줄은 그 고침을 일부러 되돌려 울리는 것을 손으로 확인했습니다 (8번).                */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const MT = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webmanifest': 'application/json' };
const srv = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (p.indexOf(ROOT) !== 0) { s.writeHead(403); s.end(''); return; }
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; } s.writeHead(200, { 'Content-Type': MT[path.extname(p)] || 'application/octet-stream' }); s.end(d); });
});
let bad = 0;
const is = (c, t) => { console.log((c ? '  ✓ ' : '  ✗ ') + t); if (!c) bad++; };
const head = (t) => console.log('\n' + t);

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const PORT = srv.address().port, BASE = 'http://127.0.0.1:' + PORT;
  const br = await chromium.launch({ args: ['--no-sandbox'] });
  const ctx = await br.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.route('**://**', r => r.request().url().indexOf(BASE) === 0 ? r.continue() : r.abort());
  const errs = [];
  const pg = await ctx.newPage();
  pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  pg.on('dialog', d => d.accept());
  await pg.goto(BASE + '/app/ba.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForFunction(() => typeof doSample === 'function' && typeof deckPaint === 'function', null, { timeout: 60000 });
  await pg.evaluate(() => { localStorage.clear(); window.confirm = () => true; doSample(); S.who.name = '홍길동'; S.deck = true; go('show'); });
  await pg.waitForTimeout(500);

  head('[1] 📜 대본 — 처음엔 닫혀 있고 · 띠 단추 · N 키');
  const d0 = await pg.evaluate(() => ({ btn: !!document.querySelector('#deckBar .dnav.dae'), html: (document.getElementById('baDae') || {}).innerHTML || '' }));
  is(d0.btn, '아래 띠에 「대본」 단추가 선다');
  is(d0.html === '', '처음엔 닫혀 있다 — 고객 화면을 가리지 않는다');
  await pg.evaluate(() => { document.activeElement && document.activeElement.blur && document.activeElement.blur(); });
  await pg.keyboard.press('n'); await pg.waitForTimeout(200);
  const d1 = await pg.evaluate(() => (document.getElementById('baDae') || {}).innerText || '');
  is(/대본/.test(d1) && /여는 말/.test(d1), 'N 키로 열린다');
  await pg.evaluate(() => document.querySelector('#deckBar .dnav.dae').click()); await pg.waitForTimeout(150);
  const d2 = await pg.evaluate(() => (document.getElementById('baDae') || {}).innerHTML || '');
  is(d2 === '', '띠 단추로 닫힌다');
  await pg.evaluate(() => baDaeSet(true));

  head('[2] 📜 대본 말 — 한 표(BA_WALK)에서 · 화면 말은 그 장 그대로 · 다음 장');
  const R = await pg.evaluate(() => {
    const L = deckList(), out = [];
    for (let i = 0; i < L.length; i++) {
      deckJump(i);
      const el = L[i], w = baWalkOf(el.id), say = el.querySelector('.say'), d = document.getElementById('baDae');
      const t = d ? d.innerText.replace(/\s+/g, ' ') : '', nx = L[i + 1];
      out.push({ id: el.id, has: !!w, op: w ? w.op : '', ask: w ? w.ask : '', say: say ? say.innerText.replace(/\s+/g, ' ').trim() : '',
        nx: nx ? String(secName(nx) || '').replace(/^[^가-힣A-Za-z0-9]+/, '') : '', t });
    }
    return out;
  });
  const wk = R.filter(x => x.has);
  is(R.length >= 10 && wk.length >= R.length - 2, '장 ' + R.length + '개 중 ' + wk.length + '개가 길잡이 표에 있다');
  const noOp = wk.filter(x => !x.op || !x.ask).map(x => x.id);
  is(noOp.length === 0, '장마다 여는 말 · 묻는 말이 있다' + (noOp.length ? ' — 없음: ' + noOp.join(', ') : ''));
  const opBad = wk.filter(x => x.t.indexOf(x.op.replace(/\s+/g, ' ')) < 0 || x.t.indexOf(x.ask.replace(/\s+/g, ' ')) < 0).map(x => x.id);
  is(opBad.length === 0, '대본의 여는 말 · 묻는 말 = BA_WALK 의 op · ask 그대로' + (opBad.length ? ' — 어긋남: ' + opBad.join(', ') : ''));
  const sayHas = R.filter(x => x.say), sayBad = sayHas.filter(x => x.t.indexOf(x.say) < 0).map(x => x.id);
  is(sayHas.length >= 5 && sayBad.length === 0, '★ 「화면 말」 = 그 장 따옴표 한 줄 그대로 (' + sayHas.length + '장) — 숫자를 새로 짓지 않는다' + (sayBad.length ? ' — 어긋남: ' + sayBad.join(', ') : ''));
  const nxBad = R.slice(0, -1).filter(x => x.nx && x.t.indexOf('「' + x.nx + '」') < 0).map(x => x.id);
  is(nxBad.length === 0, '「다음 장」 이 실제 다음 장 이름을 말한다' + (nxBad.length ? ' — 어긋남: ' + nxBad.join(', ') : ''));
  is(/마지막 장/.test(R[R.length - 1].t), '마지막 장에서는 「마지막 장입니다」');
  const SRC = fs.readFileSync(path.join(ROOT, 'app/ba.html'), 'utf8');
  is(!/var\s+BA_DAE\s*=|var\s+DAE_\w*\s*=\s*\[/.test(SRC), '대본 표를 따로 두지 않는다 — BA_WALK 한 곳 (5번)');

  head('[3] 📜 대본 말에 금액 · 세율 · 나이 숫자가 없다 · 묻는 말은 질문');
  const W = await pg.evaluate(() => BA_WALK.map(w => ({ k: w.k, op: w.op || '', ask: w.ask || '' })));
  const numBad = W.filter(w => /\d[\d,.]*\s*(만|억|원|%|세|살|년|개월)/.test(w.op + ' ' + w.ask)).map(w => w.k);
  is(numBad.length === 0, '여는 말 · 묻는 말에 돈 · 퍼센트 · 나이 · 기간 숫자가 없다 (1 · 2번)' + (numBad.length ? ' — ' + numBad.join(', ') : ''));
  const askBad = W.filter(w => w.ask && !/\?$/.test(w.ask.trim())).map(w => w.k);
  is(askBad.length === 0, '묻는 말은 모두 질문(?)으로 끝난다 — 다정하게, 단정하지 않게' + (askBad.length ? ' — ' + askBad.join(', ') : ''));
  is(/심사 결과에 따릅니다/.test(R[0].t) && /요건 충족 시/.test(R[0].t), '대본에 「심사 결과에 따릅니다」 · 「요건 충족 시」');

  head('[4] 📜 인쇄에 안 나간다 · 길잡이와 겹치지 않는다');
  await pg.evaluate(() => { baWalkSet(true); baDaeSet(true); });
  const w4 = await pg.evaluate(() => ({ walk: (document.getElementById('baWalk') || {}).innerHTML || '', dae: (document.getElementById('baDae') || {}).innerHTML || '', np: document.getElementById('baDae').classList.contains('noprint') }));
  is(w4.dae && w4.walk === '', '대본을 열면 떠 있는 길잡이는 걷힌다 — 같은 말이 두 칸에 서지 않는다');
  await pg.evaluate(() => baDaeSet(false));
  const w5 = await pg.evaluate(() => (document.getElementById('baWalk') || {}).innerHTML || '');
  is(w5 !== '', '대본을 닫으면 길잡이가 돌아온다');
  await pg.evaluate(() => baDaeSet(true));
  await pg.emulateMedia({ media: 'print' });
  const pr = await pg.evaluate(() => getComputedStyle(document.getElementById('baDae')).display);
  await pg.emulateMedia({ media: 'screen' });
  is(w4.np && pr === 'none', '인쇄 · 가로 PDF 에는 안 나간다 (.noprint · display:' + pr + ')');
  await pg.evaluate(() => save());
  await pg.reload({ waitUntil: 'domcontentloaded' });
  await pg.waitForFunction(() => typeof deckPaint === 'function', null, { timeout: 60000 }); await pg.waitForTimeout(300);
  const d6 = await pg.evaluate(() => ({ on: baDaeOn(), html: (document.getElementById('baDae') || {}).innerHTML || '' }));
  is(d6.on && d6.html !== '', '연 대본은 그 기기에 남는다 — 다시 열어도 열려 있다');

  head('[5] 📊 두뇌 — 재무&보장 상담자료의 장을 덱에서 찾는다');
  const ip = await ctx.newPage();
  ip.on('pageerror', e => errs.push('index: ' + String(e).slice(0, 160)));
  ip.on('dialog', d => d.accept());
  await ip.goto(BASE + '/app/index.html', { waitUntil: 'domcontentloaded' });
  await ip.waitForFunction(() => typeof openBa === 'function' && typeof baSubOpen === 'function' && typeof bapdFpGo === 'function', null, { timeout: 90000 });
  await ip.evaluate(() => openBa());
  let fr = null;
  for (let i = 0; i < 60 && !fr; i++) { await ip.waitForTimeout(250); fr = ip.frames().find(f => /\/ba\.html/.test(f.url())); }
  await fr.waitForFunction(() => typeof doSample === 'function' && typeof AGE_GUIDE !== 'undefined', null, { timeout: 60000 });
  await fr.evaluate(() => { localStorage.clear(); window.confirm = () => true; doSample(); S.who.age = '47'; save(); });
  await ip.evaluate(() => baSubOpen('bapd:brain')); await ip.waitForTimeout(500);
  const f0 = await ip.evaluate(() => ({ n: BAPD_FP.length, frame: !!document.getElementById('bapdFpFrame') }));
  is(f0.n >= 10, '상담자료를 ' + f0.n + '묶음으로 나눠 가르친다');
  is(!f0.frame, '덱은 누르기 전엔 안 읽는다 — 두뇌를 열 때마다 큰 파일을 받지 않는다 (7번)');
  await ip.evaluate(() => bapdFpGo(0));
  await ip.waitForFunction(() => document.getElementById('bapdFpLesson'), null, { timeout: 30000 });
  const f1 = await ip.evaluate(() => {
    const w = document.getElementById('bapdFpFrame').contentWindow, L = w.DECK.slides, kk = s => String(typeof s.kicker === 'function' ? s.kicker() : s.kicker);
    const miss = [], cnt = {};
    BAPD_FP.forEach(t => t.kk.forEach(k => { const n = L.filter(s => kk(s) === k).length; if (!n) miss.push(k); cnt[k] = n; }));
    return { miss, total: L.length, used: Object.keys(cnt).reduce((a, k) => a + cnt[k], 0) };
  });
  is(f1.miss.length === 0, '묶음의 장 머리글을 덱(' + f1.total + '장)에서 전부 찾는다' + (f1.miss.length ? ' — 못 찾음: ' + f1.miss.join(' · ') : ''));
  is(f1.used >= 40, '덱의 ' + f1.used + '장을 배우기에 쓴다');
  const f2 = await ip.evaluate(() => {
    const t = BAPD_FP[0], keep = t.kk; t.kk = keep.concat(['없는 머리글 시험']); bapdFpGo(0);
    const x = document.getElementById('bapdFpLesson').innerText; t.kk = keep; bapdFpGo(0); return x;
  });
  is(/못 찾은 장: 없는 머리글 시험/.test(f2), '못 찾은 장은 「못 찾은 장」 이라고 적는다 — 지어 채우지 않는다 (1번)');

  head('[6] 📊 두뇌 — 대본을 덱에서 그대로 읽는다 · 연습 · 조심 · 알기');
  const iDx = await ip.evaluate(() => BAPD_FP.findIndex(t => /진단비/.test(t.k)));
  await ip.evaluate(i => bapdFpGo(i), iDx); await ip.waitForTimeout(200);
  const f3 = await ip.evaluate(() => {
    const w = document.getElementById('bapdFpFrame').contentWindow, L = w.DECK.slides, kk = s => String(typeof s.kicker === 'function' ? s.kicker() : s.kicker);
    const t = BAPD_FP[BAPD.fpT], S0 = L.filter(s => t.kk.indexOf(kk(s)) >= 0);
    const txt = document.getElementById('bapdFpLesson').innerText.replace(/\s+/g, ' ');
    const strip = s => String(s).replace(/\*\*/g, '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    const N = [].concat.apply([], S0.map(s => (typeof s.notes === 'function' ? s.notes() : s.notes) || []));
    const say = N.filter(o => !o.w || o.w === '설계사').map(o => strip(o.t));
    const cust = N.filter(o => o.w === '고객').length, warn = N.filter(o => /조심/.test(o.w || '')).map(o => strip(o.t)), know = N.filter(o => /알기/.test(o.w || '')).map(o => strip(o.t));
    const all = document.getElementById('bapdFpLesson').textContent.replace(/\s+/g, ''), sq = x => x.replace(/\s+/g, '');
    const sayMiss = say.filter(x => all.indexOf(sq(x)) < 0);
    return { first: say[0] || '', inFirst: say.length > 0 && sayMiss.length === 0, nSay: say.length, sayMiss: sayMiss.slice(0, 2), cust, drill: document.querySelectorAll('#bapdFpLesson .bapd-fpd.drill').length,
      warn: warn.length && warn.every(x => txt.indexOf(x) >= 0), know: know.length && know.every(x => txt.indexOf(x) >= 0), slides: S0.length,
      opens: document.querySelectorAll('#bapdFpLesson [onclick^="bapdFpShow"]').length };
  });
  is(f3.inFirst, '★ 설계사 말 ' + f3.nSay + '줄이 덱 대본 그대로 선다(접힌 줄까지) — 「' + f3.first.slice(0, 30) + '…」' + (f3.sayMiss.length ? ' — 어긋남: ' + f3.sayMiss.join(' / ').slice(0, 80) : ''));
  is(f3.cust > 0 && f3.drill === f3.cust, '고객이 하는 말마다 🙋 연습 칸 (' + f3.drill + ' / ' + f3.cust + ')');
  is(f3.warn && f3.know, '⚠️ 조심 · 📌 알아 둘 것을 덱에서 그대로 옮긴다');
  is(f3.opens === f3.slides && f3.slides > 0, '장마다 「▶ 이 장 열어 보기」 (' + f3.opens + ')');
  const PD = fs.readFileSync(path.join(ROOT, 'app/ba-pd.js'), 'utf8');
  const fpTbl = (PD.match(/var BAPD_FP = \[[\s\S]*?\n  \];/) || [''])[0];
  const said = (fpTbl.match(/(?:one|learn): '[^']*'/g) || []).join(' ');
  is(fpTbl.length > 1500 && !/\d/.test(said), '묶음마다 적은 한 줄 · 익힐 것에 숫자가 없다 — 숫자는 덱이 말한다 (1 · 2번)');
  is(!/notes:\s*\[|w: '설계사'/.test(fpTbl), '대본을 두뇌에 옮겨 적지 않는다 — 덱이 하나 (5번)');

  head('[7] 📊 두뇌 — 고른 걱정 → ★ 묶음 · ④ 길잡이 · 설계사용은 고객용에 없다');
  const f4 = await ip.evaluate(() => {
    BAPD.ff.worry = ['노후 · 연금']; bapdStep(3);
    const g = [].map.call(document.querySelectorAll('#bapdGuide .fp-mine'), e => e.textContent);
    bapdStep(4); const star = [].map.call(document.querySelectorAll('#bapdFp .bapd-fpc .fp-mine'), e => e.textContent);
    BAPD.ff.worry = Object.keys({ '노후 · 연금': 1, '큰 병 치료비': 1, '간병 · 요양': 1, '가족 생활비(사망)': 1, '자녀 교육': 1, '집 · 대출': 1, '목돈 모으기': 1, '상속 · 남겨 주기': 1, '사업 · 소득 끊김': 1 });
    bapdStep(3); const gAll = [].map.call(document.querySelectorAll('#bapdGuide .fp-mine'), e => e.textContent).join(' | ');
    return { g, star, gAll, mine: BAPD_FP.filter(t => t.mine).map(t => t.k) };
  });
  is(f4.g.some(x => /노후 · 연금/.test(x)) && f4.star.some(x => /노후 · 연금/.test(x)), '「노후 · 연금」 을 고르면 ④ 길잡이 · ⑤ 배우기에 ★ 노후 · 연금 묶음');
  is(f4.mine.length > 0 && f4.mine.every(k => f4.gAll.indexOf(k) < 0), '설계사용(부록) 묶음은 「이 고객에게 보여 줄 상담자료」 에 없다');
  const f5 = await ip.evaluate(() => { bapdFpGo(BAPD_FP.length - 1); return { st: BAPD.bstep, txt: document.getElementById('bapdFpLesson').innerText }; });
  is(f5.st === 4 && /설계사용 — 고객에게 보여 주지 않는 장/.test(f5.txt), '설계사용 묶음은 「고객에게 보여 주지 않는 장」 이라고 밝힌다 · 배우기는 ⑤ 에서 선다');

  head('[8] 📊 ▶ 이 장 열어 보기 → ✕ 두뇌로');
  await ip.evaluate(i => bapdFpGo(i), iDx); await ip.waitForTimeout(200);
  const want = await ip.evaluate(() => { const b = document.querySelector('#bapdFpLesson [onclick^="bapdFpShow"]'); const n = +b.getAttribute('onclick').match(/\d+/)[0];
    const w = document.getElementById('bapdFpFrame').contentWindow, s = w.DECK.slides[n - 1]; b.click(); return String(typeof s.kicker === 'function' ? s.kicker() : s.kicker); });
  await ip.waitForTimeout(500);
  const f6 = await ip.evaluate(() => {
    const f = document.getElementById('bapdFpFrame'), r = f.getBoundingClientRect(), d = f.contentDocument;
    const kk = [].map.call(d.querySelectorAll('.kk'), e => ({ t: e.textContent, v: e.getBoundingClientRect().width > 0 && e.offsetParent !== null })).filter(x => x.v).map(x => x.t);
    return { on: document.body.classList.contains('bapd-fp-on'), vis: getComputedStyle(f).visibility, w: r.width, kk, x: !!document.getElementById('bapdFpX') && getComputedStyle(document.getElementById('bapdFpX')).display !== 'none' };
  });
  is(f6.on && f6.vis === 'visible' && f6.w > 600, '덱이 두뇌 위에 화면 가득 뜬다');
  is(f6.kk.indexOf(want) >= 0, '누른 그 장(「' + want + '」)이 뜬다');
  is(f6.x, '「✕ 두뇌로 돌아가기」 단추가 선다 — 「← 워크스페이스」 로 튕겨 나가지 않는다');
  await ip.evaluate(() => document.getElementById('bapdFpX').click()); await ip.waitForTimeout(150);
  const f7 = await ip.evaluate(() => ({ on: document.body.classList.contains('bapd-fp-on'), vis: getComputedStyle(document.getElementById('bapdFpFrame')).visibility, lesson: !!document.getElementById('bapdFpLesson') }));
  is(!f7.on && f7.vis === 'hidden' && f7.lesson, '✕ 로 두뇌(배우던 자리)로 돌아온다');

  head('[9] 화면이 안 터졌나');
  is(errs.length === 0, '페이지 오류 0' + (errs.length ? ' — ' + errs.slice(0, 3).join(' / ') : ''));

  await br.close(); srv.close();
  console.log('\n' + (bad ? '✗ ' + bad + '가지가 어긋났습니다' : '📜 대본 · 📊 상담자료로 배우기 점검 통과'));
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
