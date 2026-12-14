/* ══════════════════════════════════════════════════════════════════
   check-onewin.js — 🪪 <b>여는 창 하나</b> (판 X743 · 고객 창 하나 1판)

   사장님 말씀 (2026-12-05) — 「고객 창을 "하나로" 만들어서 "간소화" 하고
   꾸준히 관리할수 있도록 하는게 목표야」 → 계획 · 목업(docs/고객창_하나_목업.html)
   → 「추천으로 해」(1판부터).

   ── 재어 본 사실 (2026-12-05) ────────────────────────────────────
   · 한 분을 여는 창이 <b>넷</b>이었습니다 — ① 고객 창(cusGo) ② 홈 빠른 창
     (cshSheetOpen) ③ CRM 카드(db-crm.html cusOpen) ④ CRM 그분 창(crmSoloOpen ·
     판 X734). 아직 고객 365일에 안 올린 <b>배정 줄만 있는 분</b>은 어디서
     눌렀느냐에 따라 ②③④ 가운데 하나가 떴습니다.

   ── 이 자가 보는 것 (눈에 보이는 결과로 잽니다 · 8번) ───────────────
   [1] 배정 줄만 있는 분을 cusGo 로 열면 <b>고객 창 껍데기</b>(#cusWin)가 서고
       빠른 창 · CRM 덮개는 안 뜬다 · 이어진 분은 예전 그대로 고객 창(detail)
   [2] 그 창이 「CRM 에만 있는 분」 이라고 말하고, 없는 칸(보장·서류·가족·정보)을
       <b>지어 세우지 않는다</b> (1번)
   [3] 이름은 <b>가려서</b> 선다 — 👁 를 눌러야 실명 (3번)
   [4] 할 일 — 📞 걸기(번호 있을 때만) · ✏️ 고치기(CRM 창) · 🪪 올리기 · 기록 한 칸(결과 다섯)
   [5] 기록 한 칸은 <b>있던 규칙</b>(CSH_RES · cshMark)으로 적는다 — 고객 번호가 없으니
       고객 쪽(cmNextSave)은 안 건드린다 · 저장 후 창이 새 기록으로 다시 선다
   [6] 열 때 서버를 <b>안 부른다</b> (7번) · 쓰지도 않는다
   [7] ← 돌아가기 — 누르던 자리로
   [8] 남의 고객이면 보기만 — 고치기 · 올리기 · 기록 단추를 안 세운다
   [9] 모르는 줄이면 막히지 않고 예전 기록 창으로
   [10] 다섯 군데 「그분 열기」 가 다 cusGo — 홈 이름 · 고객 명단(cus-v2) ·
        달력 계획 · CRM 명단(남의 줄) · CRM 카드(앱 안)
   [11] 이어진 분 창에도 ✏️ CRM 칸 고치기(판 X734 의 고치기가 사라지지 않게)
   [12] 빠른 기록 창(☎️ 「그 자리에서」 · 판 X123)은 그대로이고 「🪪 이분 창 열기」 가 있다
   [13] 조용히 터진 곳이 없다

   ★ 견본 이름은 홍길동 식구만 씁니다 (3번).
   ══════════════════════════════════════════════════════════════════ */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = process.cwd();
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
               '.css': 'text/css; charset=utf-8', '.json': 'application/json' };
const srv = http.createServer((rq, rs) => {
  const p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  const f = path.join(ROOT, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'text/plain' });
  fs.createReadStream(f).pipe(rs);
});
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const R = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

const SEED = () => {
  document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide').forEach(x => x.remove());
  ['osLoadProfile', 'osProfileApply', 'osShowLoginGate', 'arLoad', 'osLoadClients', 'chkLoad']
    .forEach(k => { window[k] = function () {}; });
  window.setupDone = () => true; window.setupCanRun = () => true; window.setupShow = () => false;
  window.osTabAllowed = () => true; window.cmLoadAll = function (cb) { if (cb) cb(); };
  window.__T = ''; window.toast = function (m) { window.__T = String(m); };
  OS.session = { user: { id: 'me' } };
  OS.profile = { id: 'me', user_id: 'me', name: '홍판서', role: 'member', user_role: 'member', team: 'A', active: true };
  window.__Q = [];
  window.osClient = function () {
    const mk = function (t) {
      const q = { t: t, eq: [], w: '' }, a = {};
      ['order', 'limit', 'in', 'is', 'neq', 'not', 'gte', 'lte', 'single', 'range', 'or', 'filter', 'select']
        .forEach(k => { a[k] = function () { return a; }; });
      ['insert', 'upsert', 'delete', 'update'].forEach(k => { a[k] = function () { q.w = k; return a; }; });
      a.eq = function (k, v) { q.eq.push(k + '=' + v); return a; };
      a.then = function (f, g) { window.__Q.push(q); return Promise.resolve({ data: [], error: null }).then(f, g); };
      return a;
    };
    return { from: t => mk(t), rpc: () => Promise.resolve({ data: null, error: null }),
             storage: { from: () => ({ upload: () => Promise.resolve({}), remove: () => Promise.resolve({}) }) } };
  };
  CM.loaded = true; CM.meta = {};
  OSC.loaded = true;
  OSC.list = [{ id: 'c1', advisor_id: 'me', name_masked: '홍*동', consent_status: 'none', created_at: '2026-09-03' }];
  AR.loaded = true; AR.calls = []; AR.noLink = false;
  AR.cliRows = [{ id: 'c1', who: 'me', nm: '홍*동' }];
  AR.db = [{ id: 'd1', who: 'me', name: '홍길동', stage: 'AP', days: 5, region: '강남구', src: '소개', client_id: 'c1', got: '2026-09-03', phone: '010-1111-2222' },
           { id: 'd2', who: 'me', name: '홍길순', stage: 'TA', days: 9, region: '서초구', dong: '반포동', src: '배정', got: '2026-09-10', phone: '010-3333-4444', n: 0 },
           { id: 'd3', who: 'other', name: '홍갑돌', stage: 'TA', days: 2, region: '마포구', src: '배정', got: '2026-09-12' }];
  go('home');
};

(async () => {
  await new Promise(r => srv.listen(0, r));
  const port = srv.address().port;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await p.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2600);
  await p.evaluate(SEED);
  await p.waitForTimeout(500);

  console.log('\n🪪 여는 창 하나 (판 X743 · 고객 창 하나 1판)');

  console.log('\n[1] 배정 줄만 있는 분도 <b>고객 창 껍데기</b>에서 열린다');
  const R1 = await p.evaluate(() => {
    window.__Q.length = 0;
    cusGo({ db: 'd2' });
    const w = document.getElementById('cusWin');
    const sh = document.getElementById('cshSheet');
    return { tab: currentTab(), over: !!document.querySelector('#cusOver.on #cusWin'), view: OSC.view, win: !!w && w.getAttribute('data-db'), shown: !!(w && w.offsetParent),
             sheet: !!(sh && sh.classList.contains('on')), solo: document.body.classList.contains('crm-solo'),
             q: window.__Q.length, txt: w ? w.innerText.replace(/\s+/g, ' ') : '', html: w ? w.innerHTML : '' };
  });
  /* 판 X814 — 홈에서 부르면 홈을 안 떠나고 그 위 덮개(#cusOver)에 · 다른 화면에서 부르면 예전처럼 고객 화면 */
  is((R1.tab === 'clients' || (R1.tab === 'home' && R1.over)) && R1.view === 'dbwin' && R1.win === 'd2' && R1.shown,
     '  cusGo({db:d2}) → 고객 창(#cusWin · data-db=d2)이 화면에 선다 — ' + [R1.tab, R1.view, R1.win, R1.shown].join(' · '));
  is(!R1.sheet && !R1.solo, '  빠른 창 · CRM 덮개는 <b>안 뜬다</b> — 창이 하나');
  const R1b = await p.evaluate(() => { cusGo({ db: 'd1' }); return { view: OSC.view, cur: OSC.current && OSC.current.id }; });
  is(R1b.view === 'detail' && R1b.cur === 'c1', '  이어진 분(d1 → c1)은 예전 그대로 고객 창(detail) — ' + R1b.view + ' · ' + R1b.cur);

  console.log('\n[2] 「CRM 에만 있는 분」 이라고 말하고, 없는 칸은 <b>지어 세우지 않는다</b> (1번)');
  is(/CRM 에만 있는 분/.test(R1.txt), '  머리에 「📥 CRM 에만 있는 분」');
  is(/보장 · 서류 · 가족 · 정보/.test(R1.txt) && /담을 자리가 없습니다/.test(R1.txt), '  없는 칸은 한 줄로 말한다(🔒 보장 · 서류 · 가족 · 정보)');
  is(!/id="(oscPolHost|ctrHost|clmHost|oscDocs|cliPhone|cuwInfo)"/.test(R1.html), '  고객 번호에 붙는 칸(보장 · 서류 · 정보 고치기)은 <b>안 세운다</b> — 빈 번호로 저장하는 자리가 생깁니다');

  console.log('\n[3] 이름은 <b>가려서</b> 선다 — 한 번 더 눌러야 실명 (3번)');
  is(!/홍길순/.test(R1.txt) && /홍.길?순|홍○순|홍\*순/.test(R1.txt), '  처음엔 가린 이름 — ' + ((R1.txt.match(/홍\S{1,3}님/) || [''])[0]));
  const R3 = await p.evaluate(() => {
    cusGo({ db: 'd2' });
    const b = [].slice.call(document.querySelectorAll('#cusWin button')).find(x => /이름 보기/.test(x.textContent));
    if (b) b.click();
    const t1 = (document.getElementById('cusWin') || {}).innerText || '';
    return { had: !!b, real: /홍길순/.test(t1) };
  });
  is(R3.had && R3.real, '  👁 이름 보기 → 실명 — ' + (R3.had ? (R3.real ? '보임' : '안 보임') : '단추 없음'));
  const R3b = await p.evaluate(() => { osBackToList(); cusGo({ db: 'd2' }); return /홍길순/.test(document.getElementById('cusWin').innerText); });
  is(!R3b, '  다시 열면 <b>다시 가린다</b> — 켜 둔 채 다음에 열지 않는다');

  console.log('\n[4] 할 일 — 걸기 · 고치기 · 올리기 · 기록 한 칸');
  const R4 = await p.evaluate(() => {
    const w = document.getElementById('cusWin');
    const oc = [].slice.call(w.querySelectorAll('[onclick]')).map(x => x.getAttribute('onclick'));
    return { tel: (w.querySelector('a[href^="tel:"]') || {}).getAttribute ? w.querySelector('a[href^="tel:"]').getAttribute('href') : '',
             edit: oc.some(s => s === "crmSoloOpen('d2','edit')"), call: oc.some(s => s === "crmSoloOpen('d2','call')"),
             mine: oc.some(s => s === "olToMine('d2')"), res: w.querySelectorAll('[data-res]').length, all: CSH_RES.length,
             stage: !!w.querySelector('select') };
  });
  is(R4.tel === 'tel:01033334444', '  📞 걸기 — 번호가 있으면 tel: — ' + (R4.tel || '없음'));
  is(R4.edit && R4.call, '  ✏️ 고치기 · 📝 통화 자세히 → 그분 CRM 창(crmSoloOpen · 판 X734 그대로)');
  is(R4.mine, '  🪪 내 고객으로 올리기 → olToMine(있던 길 · 줄은 하나)');
  is(R4.res === R4.all && R4.all >= 5, '  기록 한 칸 — 결과 ' + R4.res + '/' + R4.all + '개(CSH_RES 표 그대로) · 단계 고르개 ' + (R4.stage ? '있음' : '없음'));
  const R4b = await p.evaluate(() => {
    const keep = AR.db[1].phone; AR.db[1].phone = '';
    osBackToList(); cusGo({ db: 'd2' });
    const w = document.getElementById('cusWin'), t = w.innerText;
    AR.db[1].phone = keep;
    return { tel: !!w.querySelector('a[href^="tel:"]'), say: /번호가 안 적혀 있습니다/.test(t) };
  });
  is(!R4b.tel && R4b.say, '  번호가 없으면 걸기 단추를 안 세우고 「번호가 안 적혀 있습니다」 — 0 이나 - 로 안 채운다 (1번)');

  console.log('\n[5] 기록 한 칸은 <b>있던 규칙</b>으로 — 고객 쪽은 안 건드린다');
  const R5 = await p.evaluate(() => {
    osBackToList(); cusGo({ db: 'd2' });
    const log = { call: [], to: [], next: 0, mark: 0 };
    const keep = { hdbCall: window.hdbCall, hdbTo: window.hdbTo, cmNextSave: window.cmNextSave, ccMark: window.ccMark, cmTouchAdd: window.cmTouchAdd };
    window.hdbCall = function (id, r) { log.call.push(id + ':' + r); hdbLocal(id, { n: 1, res: r, last: '2026-12-05', days: 0 }); hdbPaint(); };
    window.hdbTo = function (id, to) { log.to.push(id + ':' + to); };
    window.cmNextSave = function () { log.next++; }; window.ccMark = function () { log.mark++; }; window.cmTouchAdd = function () { log.mark++; };
    const b = document.querySelector('#cusWin [data-res="miss"]'); if (b) b.click();
    const after = (document.getElementById('cusWin') || {}).innerText || '';
    Object.keys(keep).forEach(k => { window[k] = keep[k]; });
    return { log: log, still: OSC.view === 'dbwin' && !!document.getElementById('cusWin'), redrawn: /통화 1번/.test(after), toast: window.__T };
  });
  is(R5.log.call.join() === 'd2:부재' && R5.log.to.join() === 'd2:부재',
     '  「부재」 → calls 에 부재 · 단계 부재 (CSH_RES 표 · cshMark) — ' + JSON.stringify(R5.log));
  is(R5.log.next === 0 && R5.log.mark === 0, '  고객 번호가 없으니 cmNextSave · 접촉 기록은 <b>안 부른다</b>(빈 번호 줄이 안 생긴다)');
  is(R5.still && R5.redrawn, '  저장 뒤에도 그 창 그대로 · 새 기록(통화 1번)으로 다시 선다');
  is(/고객 쪽 기록·다음 할 일은 안 남았습니다/.test(R5.toast), '  무엇이 안 남았는지 <b>말한다</b> (1번)');

  console.log('\n[6] 열 때 서버를 <b>안 부른다</b> (7번)');
  is(R1.q === 0, '  cusGo({db}) 로 열 때 서버 부름 ' + R1.q + '번');

  console.log('\n[7] ← 돌아가기 — 누르던 자리로');
  const R7 = await p.evaluate(() => {
    osBackToList(); go('home'); cusGo({ db: 'd2' });
    const back = document.querySelector('#cusWin .osc-detail-back');
    const label = back ? back.textContent : '';
    if (back) back.click();
    return { label: label, tab: currentTab(), view: OSC.view, db: CUS_WIN.db };
  });
  is(/돌아가기/.test(R7.label) && R7.tab === 'home' && R7.view === 'list' && !R7.db, '  홈에서 열고 돌아가면 홈 — ' + [R7.label, R7.tab, R7.view].join(' · '));

  console.log('\n[8] 남의 고객이면 <b>보기만</b>');
  const R8 = await p.evaluate(() => {
    cusGo({ db: 'd3' });
    const w = document.getElementById('cusWin'), oc = [].slice.call(w.querySelectorAll('[onclick]')).map(x => x.getAttribute('onclick')).join(' ');
    return { edit: /'edit'/.test(oc), mine: /olToMine/.test(oc), res: w.querySelectorAll('[data-res]').length, say: /보기만/.test(w.innerText) };
  });
  is(!R8.edit && !R8.mine && !R8.res && R8.say, '  고치기 · 올리기 · 기록 단추 0 · 「보기만」 이라고 말한다 — ' + JSON.stringify(R8));

  console.log('\n[9] 모르는 줄이면 막히지 않는다');
  const R9 = await p.evaluate(() => {
    osBackToList(); go('home');
    const keep = window.cshOpen; let got = '';
    window.cshOpen = function (a, b) { got = (a || '') + '|' + (b || ''); };
    cusGo({ db: 'zz' });
    window.cshOpen = keep;
    return { got: got, view: OSC.view };
  });
  is(R9.got === '|zz' && R9.view !== 'dbwin', '  앱이 모르는 줄(zz) → 예전 기록 창(cshOpen) — ' + R9.got);

  console.log('\n[10] 「그분 열기」 다섯 군데가 다 <b>cusGo</b>');
  const HV = R('app/home-v2.js'), CV = R('app/cus-v2.js'), CP = R('app/cal-plan.js'), CS = R('crm-side.js'), CRM = R('db-crm.html');
  const crmGo = HV.slice(HV.indexOf('function crmGo(id, key)'), HV.indexOf('function nmGo('));
  is(crmGo.length > 50 && /g\.cusGo\(\{ db: id \}\)/.test(crmGo) && !/g\.crmSoloOpen\(/.test(crmGo),
     '  홈 이름(HOME_V2.crm) → cusGo({db}) · 오늘 위 CRM 덮개로 곧장 안 감');
  is(/var go = db \? 'cusGo\(\{db:/.test(CV), '  고객 명단(cus-v2)의 배정 줄 → cusGo({db})');
  const cpo = CP.slice(CP.indexOf('g.calPlanOpen'), CP.indexOf('g.CAL_PLAN'));
  is(cpo.indexOf('g.cusGo({ db: dbid })') > 0 && cpo.indexOf('g.cusGo(') < cpo.indexOf('g.cshOpen('), '  달력 계획 줄 → cusGo({db}) 먼저');
  const clk = CS.slice(CS.indexOf('if (!can(d)) {'), CS.indexOf('W.openDb(mm[1]);'));
  is(/P\.cusGo\(\{ db: mm\[1\] \}\)/.test(clk), '  CRM 명단 이름(남의 줄 · 앱 안) → 앱의 cusGo({db})');
  const co = CRM.slice(CRM.indexOf('function cusOpen(id){'), CRM.indexOf('function cusShow(id)'));
  is(/P\.cusGo\(\{db:d\.id\}\)/.test(co) && co.indexOf('P.cusGo({db:d.id})') < co.indexOf('cusCardHtml(cusView(d))'),
     '  CRM 카드(앱 안 · 안 이어진 분) → 앱의 cusGo({db}) · 단독 CRM 이면 카드 그대로');
  /* CRM 카드는 <b>실제로 돌려 봅니다</b> — 글자만 보면 조건이 죽어 있어도(&&false) 초록입니다 (8번) */
  const vm = require('vm');
  const runCo = (solo, known) => {
    const got = [], P = { cusGo: o => got.push(JSON.stringify(o)), cusDbGo: () => {}, hdbRow: id => (known ? { id } : null) };
    const W = { parent: P };
    const sb = { window: W, dbs: [{ id: 'd2', client_id: null }], toast: () => got.push('toast'),
                 document: { documentElement: { classList: { contains: k => solo && k === 'cs-solo' } } }, $: () => ({ classList: { add() {} } }) };
    P.parent = P;
    try { vm.runInNewContext(co + '\ncusOpen("d2");', sb, { timeout: 2000 }); } catch (e) { got.push('err:' + e.message); }
    return got.join(',');
  };
  const co1 = runCo(false, true), co2 = runCo(true, true), co3 = runCo(false, false);
  is(co1 === '{"db":"d2"}', '  ★ 앱 안 CRM 카드(안 이어진 d2)를 실제로 열면 앱의 cusGo({db:d2}) — ' + co1);
  is(co2.indexOf('"db"') < 0 && co3.indexOf('"db"') < 0, '  홀로 창(cs-solo) · 앱이 그 줄을 모를 때는 카드 그대로(앱으로 안 넘김) — ' + co2 + ' / ' + co3);
  /* 실제로 눌러 봅니다 — 홈 이름 */
  const R10 = await p.evaluate(() => {
    if (typeof HOME_V2 === 'undefined' || typeof HOME_V2.crm !== 'function') return { skip: true };
    osBackToList(); go('home'); HOME_V2.crm('d2', 'db:d2:TA');
    return { view: OSC.view, db: CUS_WIN.db, solo: document.body.classList.contains('crm-solo') };
  });
  if (!R10.skip) is(R10.view === 'dbwin' && R10.db === 'd2' && !R10.solo, '  ★ 홈 이름을 실제로 누르면 고객 창 — ' + JSON.stringify(R10));

  console.log('\n[11] 이어진 분 창에도 ✏️ CRM 칸 고치기 (판 X734 가 안 사라지게)');
  const R11 = await p.evaluate(() => {
    osBackToList(); cusGo({ cli: 'c1' });
    return [].slice.call(document.querySelectorAll('#cusWin [onclick]')).some(x => x.getAttribute('onclick') === "crmSoloOpen('d1','edit')");
  });
  is(R11, "  c1 고객 창 → crmSoloOpen('d1','edit')");

  console.log('\n[12] 빠른 기록 창(☎️ 그 자리에서 · 판 X123)은 그대로 · 「🪪 이분 창 열기」');
  const R12 = await p.evaluate(() => {
    osBackToList(); go('home');
    cshOpen('', 'd2');
    const sh = document.getElementById('cshSheet');
    const b = sh ? [].slice.call(sh.querySelectorAll('button')).find(x => /이분 창 열기/.test(x.textContent)) : null;
    const r = { tab: currentTab(), sheet: !!sh, oc: b ? b.getAttribute('onclick') : '' };
    if (b) b.click();
    r.after = OSC.view + ':' + CUS_WIN.db;
    return r;
  });
  is(R12.sheet && R12.tab === 'home', '  📞 기록 창은 화면을 안 옮기고 그 자리에서 — ' + R12.tab);
  is(R12.oc === "cusGo({db:'d2'})" && R12.after === 'dbwin:d2', '  「🪪 이분 창 열기」 → 같은 고객 창 — ' + R12.oc + ' → ' + R12.after);

  console.log('\n[13] 조용히 터진 곳이 없다');
  is(!errs.length, '  콘솔 터짐 ' + errs.length + '건' + (errs.length ? ' — ' + errs.join(' | ') : ''));

  console.log('\n  창: 4 → 1 (고객 창 · 「CRM 에만 있는 분」 도 같은 껍데기). 빠른 기록 창은 사람을 보는 창이 아니라 적는 칸입니다.');
  await b.close(); srv.close();
  console.log(bad ? ('\n✗ ' + bad + '가지 어긋남') : '\n✓ 한 분을 여는 창이 하나입니다');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
