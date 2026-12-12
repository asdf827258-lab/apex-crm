/* 💯 빠진 보장 → 보험료 비교 「따라가기」 · 🎭 두뇌 「실제 상담처럼(RP)」 (판 X830) · ⚡ 한 번에 · 🧠 보여주기 서랍 (판 X831)
   사장님 말씀 2026-12-12 —
     「말투 정말 실제 rp처럼 다정하게 만들고, 빠진 보험으로 보험료 비교하기 눌러서 그대로 따라갈수 있도록 시스템을 만들어.」

   [1] 들어가는 길 — 결과 칸 ✂️ 상자의 큰 단추 하나가 <b>따라가기</b>를 연다(바로 바깥 창이 아니라)
   [2] ⓪ 나이 · 성별이 없으면 거기서 멈추고 그 자리에서 적는다 — 적으면 다음 걸음(보험료를 지어내지 않는다 · 1번)
   [3] ① 고르기 → 「이 n가지로 비교할게요」 를 눌러야 ② · 고른 것을 바꾸면 ① 로 돌아간다(걸음은 상태에서 읽는다 · 5번)
   [4] ② 한장비교 창 열기 → ③ ⏳ 기다리기 → 금액이 오면 ④ 고객께 말씀드리기
   [5] ④ 고객에게 할 말 — 다정하게 · 질문으로 · 「심사 결과」 · <b>한장비교 금액은 대사에 없다</b>(설계사용) · 카톡 · 보여주기로 이어진다
   [6] 새로고침해도 그 걸음에서 다시 선다
   [7] 🧠 두뇌 🎭 — 🧑‍💼 설계사 · 🙂 고객 · 💡 코치 대화 · 숫자는 앱이 셈한 것만 · 고객 말엔 숫자 없음 · 모르는 칸은 대사를 안 세운다
   [8] 🧠 두뇌의 「💯 따라가기」 가 전·후 만들기의 같은 따라가기를 연다(한 곳 · 5번)
   [10] ⚡ 한 번에 받아오기(판 X831 · 「빠진보장 금액을 한번에 받아올수 없는지」) — 누름 한 번에 전체 + 묶음별을 같은 한 창에 차례로 ·
        나이 · 성별을 적고 누른 그 한 번으로 이어서 · 📊 묶음별 표(설계사용) · 🔑 열쇠 만료를 그 자리에
   [11] 🧠 두뇌를 ▶ 고객에게 보여주기의 대본 서랍에(판 X831 · 「두뇌를 고객에게 보여주기에 붙여버리고」) — 📜 | 🧠 탭 · 무대엔 안 섬

   ⚠ 바깥은 막습니다 — 한장비교 창은 열지 않고 window.open 을 붙잡아 주소만 봅니다 (7번).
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
/* 지금 몇 번째 걸음이 켜졌나 — 눈에 보이는 띠에서 읽는다 */
const STEP = () => { const b = [].slice.call(document.querySelectorAll('#bctFlow .bct-fl button')); return b.findIndex(x => x.classList.contains('on')); };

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
  await pg.waitForFunction(() => typeof doSample === 'function' && typeof bctAll === 'function', null, { timeout: 60000 });
  await pg.evaluate(() => {
    localStorage.clear(); window.confirm = () => true; doSample(); S.who.name = '홍길동';
    S.before.forEach(p => { p.act = 'keep'; }); S.before[1].act = 'cancel'; S.before[2].act = 'cancel';
    S.who.age = ''; S.who.sex = ''; save(); render();
    window.__open = []; window.open = (u, n) => { window.__open.push(u); return {}; };
  });

  head('[1] 들어가는 길 — 결과 칸 ✂️ 상자의 큰 단추');
  const r1 = await pg.evaluate((STEPs) => {
    const b = document.querySelector('.bct-box .bct-go'), t = b ? b.textContent : '', oc = b ? b.getAttribute('onclick') : '';
    if (b) b.click();
    const w = document.querySelector('#bctFlow .bct-go');
    return { t, oc, vis: getComputedStyle(document.getElementById('bctSum')).display, opened: window.__open.length, bar: document.querySelectorAll('#bctFlow .bct-fl button').length, who: w ? w.textContent : '' };
  });
  /* 판 X831 — 「빠진보장 금액을 한번에 받아올수 없는지」: 큰 단추는 ⚡ 한 번에 · 나이 · 성별이 없으면 따라가기 ① 에 멈춘다 */
  is(/한 번에 받아오기/.test(r1.t) && r1.oc === 'bctOcAll()', '★ ✂️ 상자의 큰 단추 = 「⚡ 한 번에 받아오기」 (' + r1.t.slice(0, 40) + ')');
  is(r1.vis === 'flex' && r1.opened === 0 && /바로 받아오기/.test(r1.who), '나이 · 성별이 없으면 창을 안 열고 따라가기 ① — 「저장하고 ⚡ 바로 받아오기」 · 창 ' + r1.opened);
  await pg.evaluate(() => { BCT.auto = false; bctSumPaint(); });   /* 아래 [2]~[6] 은 한 걸음씩 길을 잰다 — ⚡ 는 [10] */
  is(r1.bar === 5, '걸음 띠 다섯 — 나이 · 성별 · 고르기 · 열기 · 받기 · 말씀드리기 (' + r1.bar + ')');

  head('[2] ⓪ 나이 · 성별 — 없으면 거기서 멈추고 그 자리에서 적는다');
  const r2 = await pg.evaluate((src) => {
    const STEP = new Function('return (' + src + ')()');
    const s0 = STEP(), inp = !!document.getElementById('bctAge') && !!document.getElementById('bctSex');
    bctOc('pick'); const opened = window.__open.length;
    document.getElementById('bctAge').value = '45'; document.getElementById('bctSex').value = '남';
    document.querySelector('#bctFlow .bct-go').click();
    return { s0, inp, opened, s1: STEP(), age: S.who.age, sex: S.who.sex };
  }, STEP.toString());
  is(r2.s0 === 0 && r2.inp, '★ 나이 · 성별이 비면 ⓪ 에서 멈추고 · 그 자리에 적는 칸');
  is(r2.opened === 0, '나이 없이는 창을 안 연다 — 보험료를 지어내지 않는다 (1번)');
  is(r2.s1 === 1 && r2.age === '45' && /남/.test(r2.sex), '적고 누르면 고객 자료(S.who)에 저장되고 ① 로 — ' + r2.age + ' · ' + r2.sex);

  head('[3] ① 고르기 — 「이 n가지로 비교할게요」 를 눌러야 다음');
  const r3 = await pg.evaluate((src) => {
    const STEP = new Function('return (' + src + ')()');
    const b = document.querySelector('#bctFlow .bct-go'), t = b.textContent, n = Object.keys(bctLostOf('pick')).length;
    b.click(); const s2 = STEP();
    const X = bctAll(), k = X.ks.find(k => bctMap(k)); bctPickSet(k, !bctPickOf(X)[k]); const back = STEP();
    bctPickSet(k, !bctPickOf(bctAll())[k]); const back2 = STEP();
    return { t, n, s2, back, back2 };
  }, STEP.toString());
  is(new RegExp('이 ' + r3.n + '가지로 비교할게요').test(r3.t) && r3.s2 === 2, '★ 「' + r3.t.trim().slice(0, 24) + '」 → ② (' + r3.s2 + ')');
  is(r3.back === 1, '★ 고른 것을 바꾸면 ① 로 돌아간다 — 확인한 것과 다르면 다시 「이걸로」 를 눌러야 (' + r3.back + ')');
  is(r3.back2 === 2, '확인한 그대로 되돌리면 다시 ② — 걸음은 고른 것에서 읽는다 (' + r3.back2 + ')');

  head('[4] ② 열기 → ③ 기다리기 → 금액이 오면 ④');
  const r4 = await pg.evaluate((src) => {
    const STEP = new Function('return (' + src + ')()');
    const b = document.querySelector('#bctFlow .bct-go'), t = b.textContent; b.click();
    return { t, s3: STEP(), u: window.__open[0] || '', wait: document.querySelector('#bctFlow .bct-fc').textContent, rid: JSON.parse(localStorage.getItem(BCT_LS)).pick.ask.rid };
  }, STEP.toString());
  is(/한장비교 창 열기/.test(r4.t) && /needs=/.test(r4.u) && r4.s3 === 3, '★ 「한장비교 창 열기」 → 창이 열리고 ③ (' + r4.s3 + ')');
  is(/⏳/.test(r4.wait) && /저절로/.test(r4.wait), '③ — 「금액이 뜨면 여기로 저절로 옵니다」 기다리는 칸');
  is(!/%ED%99%8D|홍길동|name=/.test(r4.u), '주소에 고객 이름이 없다 (3번)');
  await pg.evaluate((rid) => window.dispatchEvent(new MessageEvent('message', { origin: BCT_OC_ORIGIN, data: { type: 'apexOcResult', rid, pt: '종합(무해지) · 20년/100세', n: 7,
    A: { mine: { co: '가나손보', pn: '가나 종합', t: 51234 }, best: { co: '다라손보', pn: '다라 종합', t: 39876 } } } })), r4.rid);
  await pg.waitForTimeout(200);

  head('[5] ④ 고객께 말씀드리기 — 다정하게 · 질문으로 · 금액은 설계사만');
  const r5 = await pg.evaluate((src) => {
    const STEP = new Function('return (' + src + ')()');
    const fc = document.querySelector('#bctFlow .bct-fc'), me = [].map.call(fc.querySelectorAll('.bct-rp .me, .bct-rp .you'), p => p.textContent);
    const btn = [].map.call(fc.querySelectorAll('button'), b => b.getAttribute('onclick') || '');
    return { s4: STEP(), res: (fc.querySelector('.bct-res') || {}).textContent || '', me, all: fc.textContent, btn, nYou: fc.querySelectorAll('.bct-rp .you').length };
  }, STEP.toString());
  const talk = r5.me.join('\n');
  is(r5.s4 === 4, '★ 금액이 오면 저절로 ④ (' + r5.s4 + ')');
  is(/39,876원/.test(r5.res) && /설계사용/.test(r5.res), '받은 금액은 설계사용 칸에만 — ' + r5.res.slice(0, 40));
  is(r5.me.length >= 6 && r5.nYou >= 1 && !/39,876|51,234|39876|51234/.test(talk), '★ 고객에게 할 말에 한장비교 금액이 <b>없다</b> (설계사용 · 1번) — 대사 ' + r5.me.length + '줄');
  is(/\?/.test(talk) && /남기고 싶/.test(talk) && /심사 결과/.test(talk) && /님/.test(talk) && !/\{고객\}/.test(talk), '다정하게 · 질문으로 끝나고 · 「꼭 남기고 싶은 것」 · 「심사 결과」');
  is(r5.btn.some(c => /btkOpen/.test(c)) && r5.btn.some(c => /go\('show'\)/.test(c)), '④ 에서 💬 카톡 정리 · ▶ 고객에게 보여주기로 이어진다');

  head('[6] 새로고침해도 그 걸음에서');
  await pg.reload({ waitUntil: 'domcontentloaded' });
  await pg.waitForFunction(() => typeof bctAll === 'function', null, { timeout: 60000 });
  const r6 = await pg.evaluate((src) => { const STEP = new Function('return (' + src + ')()'); bctSumOpen(); return STEP(); }, STEP.toString());
  is(r6 === 4, '★ 다시 열어도 ④ — 고른 것 · 확인 · 받은 금액이 저장돼 있다 (' + r6 + ')');
  await pg.close();

  head('[7] 🧠 두뇌 🎭 — 실제 상담처럼');
  const SRC = fs.readFileSync(path.join(ROOT, 'app/ba-pd.js'), 'utf8');
  const tbl = (SRC.match(/var BAPD_RP_GAP[\s\S]*?function bapdRp/) || [''])[0];
  is(tbl.length > 300 && !/\d/.test(tbl), '빈 곳 묻는 말 표에 숫자가 없다 — 지어 적지 않는다 (1번)');
  const ip = await ctx.newPage();
  ip.on('pageerror', e => errs.push('index: ' + String(e).slice(0, 160)));
  ip.on('dialog', d => d.accept());
  await ip.goto(BASE + '/app/index.html', { waitUntil: 'domcontentloaded' });
  await ip.waitForFunction(() => typeof openBa === 'function' && typeof baSubOpen === 'function', null, { timeout: 90000 });
  await ip.evaluate(() => openBa());
  let fr = null;
  for (let i = 0; i < 60 && !fr; i++) { await ip.waitForTimeout(250); fr = ip.frames().find(f => /\/ba\.html/.test(f.url())); }
  await fr.waitForFunction(() => typeof doSample === 'function' && typeof bctAll === 'function', null, { timeout: 60000 });
  await fr.evaluate(() => { localStorage.clear(); window.confirm = () => true; doSample(); save(); });
  await ip.evaluate(() => baSubOpen('bapd:brain')); await ip.waitForTimeout(500);
  const b7 = await ip.evaluate(() => {
    const w = document.getElementById('baFrame').contentWindow, P = w.premCalc();
    const sec = [].find.call(document.querySelectorAll('#bapdPage .bapd-rd'), s => /실제 상담처럼/.test(s.textContent));
    const q = (c) => sec ? [].map.call(sec.querySelectorAll('.bapd-rp .' + c), p => p.textContent) : [];
    return { has: !!sec, me: q('me'), you: q('you'), tip: q('tip'), mon: w.fee(P.monB), n: w.S.before.length,
      go: sec ? !!sec.querySelector('[onclick="bapdLostGo()"]') : false, lost: !!document.querySelector('#bapdSec2 [onclick="bapdLostGo()"]') };
  });
  const me7 = b7.me.join('\n');
  is(b7.has && b7.me.length >= 10 && b7.you.length >= 4 && b7.tip.length >= 4, '★ 🧑‍💼 설계사 ' + b7.me.length + ' · 🙂 고객 ' + b7.you.length + ' · 💡 코치 ' + b7.tip.length + ' — 대화 한 판');
  is(me7.indexOf(b7.n + '건') >= 0 && me7.indexOf(b7.mon) >= 0, '숫자는 이 앱이 셈한 그대로 — 보험 ' + b7.n + '건 · 월 ' + b7.mon);
  is(!/\d/.test(b7.you.join('')), '★ 고객 예상 말에는 숫자가 없다 — 지어 넣지 않는다');
  is(/고마워요/.test(me7) && /\?/.test(me7) && /남기고 싶/.test(me7) && /심사 결과/.test(me7) && !/\{고객\}/.test(me7), '다정하게(「고마워요」) · 질문으로 · 「꼭 남기고 싶은 것」 · 「심사 결과」');
  is(/연금이 한 달/.test(me7), '연금 · 생활비를 알면 ⑥ 노후 — 답 말고 물음으로');
  await fr.evaluate(() => { S.who.pnNat = ''; S.who.pnPriv = ''; save(); });
  const b7b = await ip.evaluate(() => { bapdRead(); const s = [].find.call(document.querySelectorAll('#bapdPage .bapd-rd'), s => /실제 상담처럼/.test(s.textContent)); return s ? s.textContent : ''; });
  is(b7b && !/연금이 한 달/.test(b7b), '연금을 모르면 노후 대사를 <b>세우지 않는다</b> — 모름을 0 으로 채우지 않는다 (1번)');

  head('[8] 두뇌 → 같은 따라가기');
  is(b7.go && b7.lost, '🎭 칸 · ③ 바꾸면 칸에 「💯 따라가기」 단추');
  await ip.evaluate(() => bapdLostGo()); await ip.waitForTimeout(400);
  const b8 = await fr.evaluate(() => ({ vis: getComputedStyle(document.getElementById('bctSum')).display, flow: !!document.getElementById('bctFlow') }));
  is(b8.vis === 'flex' && b8.flow, '★ 누르면 전·후 만들기의 그 따라가기가 뜬다 (bctSumOpen 하나 · 5번)');

  head('[10] ⚡ 한 번에 받아오기 — 같은 한 창에 전체 + 묶음별 차례로');
  const qp = await ctx.newPage();
  qp.on('pageerror', e => errs.push('q: ' + String(e).slice(0, 160)));
  await qp.goto(BASE + '/app/ba.html', { waitUntil: 'domcontentloaded' });
  await qp.waitForFunction(() => typeof bctOcAll === 'function', null, { timeout: 60000 });
  await qp.evaluate(() => {
    localStorage.clear(); window.confirm = () => true; doSample(); S.who.name = '홍길동';
    S.before.forEach(p => { p.act = 'keep'; }); S.before[1].act = 'cancel'; S.before[2].act = 'cancel';
    S.who.age = ''; S.who.sex = ''; save(); render();
    window.__open = []; window.open = (u, n) => { window.__open.push([u, n]); return {}; };
    document.querySelector('.bct-box .bct-go').click();
    document.getElementById('bctAge').value = '45'; document.getElementById('bctSex').value = '남';
    document.querySelector('#bctFlow .bct-go').click();   /* 「저장하고 ⚡ 바로 받아오기」 — 이 한 번으로 이어서 */
  });
  const rid = (u) => decodeURIComponent((u.match(/rid=([^&]*)/) || [])[1] || '');
  const q0 = await qp.evaluate(() => ({ n: window.__open.length, groups: Object.keys(bctNeeds(bctLostOf('pick')).o).length, u: window.__open.map(x => x[0]), nm: window.__open.map(x => x[1]) }));
  is(q0.n === 1 && q0.groups >= 2 && /rid=ba%7Cpick%7C/.test(q0.u[0]), '★ 나이 · 성별을 적고 누른 <b>그 한 번</b>으로 받기가 시작된다 — 먼저 고른 것 전체 (묶음 ' + q0.groups + '가지)');
  /* 한장비교가 금액을 보내면 → 다음 묶음으로 저절로 */
  let k = 0;
  for (; k < q0.groups + 1; k++) {
    const u = await qp.evaluate(() => window.__open.length ? window.__open[window.__open.length - 1][0] : '');
    await qp.evaluate((r) => window.dispatchEvent(new MessageEvent('message', { origin: BCT_OC_ORIGIN, data: { type: 'apexOcResult', rid: r, pt: '종합(무해지) · 20년/100세', n: 5,
      A: { best: { co: '다라손보', pn: '다라 종합', t: 10000 + r.length * 7 } } } })), rid(u));
    await qp.waitForTimeout(600);
  }
  const q1 = await qp.evaluate((src) => {
    const STEP = new Function('return (' + src + ')()');
    const us = window.__open.map(x => x[0]), g = us.slice(1).map(u => decodeURIComponent((u.match(/needs=([^&]*)/) || [])[1] || ''));
    const tb = document.querySelector('#bctFlow .bct-gt'), rows = tb ? [].map.call(tb.querySelectorAll('tbody tr'), r => r.textContent) : [];
    return { n: us.length, g, rows, step: STEP(), cur: BCT.cur, q: BCT.q.length, nm: window.__open.every(x => x[1] === 'apexBaOc') };
  }, STEP.toString());
  is(q1.n === q0.groups + 1 && q1.g.every(x => /^[a-z_]+:\d+$/.test(x)) && new Set(q1.g).size === q0.groups && q1.nm,
    '★ 금액이 올 때마다 <b>누름 없이</b> 다음 묶음으로 — 전체 1 + 묶음 ' + q1.g.length + ' (' + q1.g.join(' · ') + ') · 같은 한 창');
  is(q1.step === 4 && !q1.cur && q1.q === 0, '다 받으면 ⑤ 고객께 말씀드리기 · 줄 세우기 끝');
  is(q1.rows.length === q0.groups && q1.rows.every(r => /\d{1,3}(,\d{3})+원/.test(r) && /다라손보/.test(r)), '★ 📊 묶음별 표 — 묶음마다 새로 들면 최저 월 보험료 (' + q1.rows.map(r => r.slice(0, 22)).join(' / ') + ')');
  const q2 = await qp.evaluate(() => { const t = document.querySelector('#bctFlow .bct-gt'); return t ? t.textContent : ''; });
  is(/설계사용/.test(q2) && /같지 않을 수 있습니다/.test(q2), '묶음별은 설계사용 · 더해도 한 번에 든 금액과 같지 않을 수 있다고 밝힌다');
  /* 담보가 바뀌면 받아 둔 묶음 금액을 새 것처럼 보이지 않는다 */
  const q2b = await qp.evaluate(() => {
    const p = S.before[1], save0 = JSON.stringify(p); p.act = 'endo'; p.cov2 = {}; Object.keys(p.cov || {}).forEach(k => { p.cov2[k] = Math.round(+p.cov[k] / 2); }); save();
    const d = document.createElement('div'); d.innerHTML = bctGrpHtml(bctNeeds(bctLostOf('pick'))); const t = d.textContent;
    Object.assign(p, JSON.parse(save0)); delete p.cov2; if (JSON.parse(save0).cov2) p.cov2 = JSON.parse(save0).cov2; save(); return t;
  });
  is(/예전 금액/.test(q2b) && !/다라손보/.test(q2b), '담보 금액이 바뀌면 받아 둔 묶음 금액은 「예전 금액」 — 새 것처럼 안 보인다 (1번)');
  /* 열쇠 만료 → 기다리는 자리에 말한다 · 지어 채우지 않는다 */
  const q3 = await qp.evaluate(() => {
    localStorage.removeItem(BCT_LS); window.__open = [];   /* 받은 금액을 비우고 다시 */
    bctOcAll(); const r = window.__open.length ? decodeURIComponent((window.__open[0][0].match(/rid=([^&]*)/) || [])[1]) : '';
    window.dispatchEvent(new MessageEvent('message', { origin: BCT_OC_ORIGIN, data: { type: 'apexOcNeedKey', rid: r } }));
    const t = document.getElementById('bctFlow').textContent;
    return { dbg: t.slice(0, 200), key: /접속 열쇠가 만료/.test(t), wait: /받는 중/.test(t), noNum: !/\d{2},\d{3}원/.test((document.querySelector('#bctFlow .bct-gt') || {}).textContent || '') };
  });
  is(q3.key && q3.wait, '🔑 열쇠가 만료되면 그 자리에 말하고 · 묶음은 ⏳ 받는 중으로 둔다' + (q3.key && q3.wait ? '' : ' ⟨' + q3.dbg + '⟩'));
  await qp.close();

  head('[11] 🧠 두뇌를 ▶ 고객에게 보여주기의 대본 서랍에');
  await fr.evaluate(() => { S.who.pnNat = '130'; S.who.pnPriv = '40'; S.mode = 'show'; S.dae = true; S.daeTab = 'brain'; save(); render(); });
  await ip.waitForTimeout(400);
  const d11 = await fr.evaluate(() => {
    const d = document.getElementById('baDae'), t = d ? d.innerText : '';
    const tabs = d ? [].map.call(d.querySelectorAll('.dtab button'), b => b.textContent + (b.classList.contains('on') ? '*' : '')) : [];
    const show = document.querySelector('#app .show'), st = show ? show.innerText : '';
    return { t, tabs, me: d ? d.querySelectorAll('.bbrp .me').length : 0, inShow: /이렇게 이야기해 보세요|코치/.test(st), np: d ? d.classList.contains('noprint') : false,
      one: (window.parent.bapdBriefOf() || {}).one || '' };
  });
  is(d11.tabs.length === 2 && /두뇌/.test(d11.tabs[1]) && /\*$/.test(d11.tabs[1]), '★ 대본 서랍에 「📜 이 장 대본 | 🧠 두뇌」 — ' + d11.tabs.join(' / '));
  is(d11.one && d11.t.indexOf(d11.one) >= 0 && /먼저 필요한 것/.test(d11.t) && d11.me >= 10 && /물어보세요/.test(d11.t), '★ 두뇌가 읽은 것 그대로(한 줄 · 먼저 필요한 것 · 🎭 대화 ' + d11.me + '줄 · 물어보세요) — bapdBriefOf 하나 (5번)');
  is(!d11.inShow && d11.np, '고객 화면(무대)에는 안 서고 · 인쇄되지 않는다 — 설계사만');
  const d12 = await fr.evaluate(() => { baDaeTab('page'); const t = document.getElementById('baDae').innerText; return /여는 말/.test(t) && !/이렇게 이야기해 보세요/.test(t); });
  is(d12, '📜 탭으로 돌리면 이 장 대본(여는 말 …)');

  head('[12] 터진 것');
  if (errs.length) errs.slice(0, 4).forEach(e => console.log('      · ' + e));
  is(errs.length === 0, '터진 것 0');
  await br.close(); srv.close();
  console.log(bad ? ('\n✗ ' + bad + '가지가 어긋났습니다') : '\n✓ 빠진 보장 → 보험료 비교 따라가기 · 두뇌 실제 상담처럼');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
