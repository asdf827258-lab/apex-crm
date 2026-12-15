/* 👋 첫 시작 · 고객 넣기 — 연락처 · 다른 CRM 파일 · 「이미 계약한 분」 (판 X943 · fst*)
   사장님 말씀 (2026-12-15) 「첫 시작이랑 고객넣기부터 진행해」
   (뜻: 「보험설계사 누구나 사용할수 있도록」 의 첫 문 — 구독 시뮬레이션의 실패 원인 1위 「첫 7일에 내 고객이 여기 없다」)

   모양이 아니라 <b>눈에 보이는 결과</b>를 잽니다 (CLAUDE.md 8번).
   ① 첫 시작 카드는 내 고객이 <b>한 분도 없다고 확실할 때만</b> 선다 — 명단을 못 읽었으면 안 서고(모름 ≠ 없음),
      한 분이라도 있으면 안 선다. 오늘 · 고객 명단 둘 다. 세 문(엑셀 · 연락처 · 한 분씩)이 눌려 그 창이 뜬다
   ② 📱 .vcf 연락처 파일을 넣으면 이름 · 휴대폰 · 생년으로 읽힌다 — QUOTED-PRINTABLE · +82 · 휴대폰 먼저
   ③ 📱 폰이 연락처 고르기를 알면 단추가 서고, 고르신 분만 칸 맞추기로 간다 · 모르는 폰에선 단추가 안 선다
   ④ 🛡 계약 칸 — 「계약여부」 는 잡고 「계약자」(사람 이름)는 안 잡는다 · 「미계약」 은 아니라고 읽는다
   ⑤ 🛡 넣으면 계약한 분만 DB 통합 CRM 에 <b>증권전달(CS)</b> 로, 나머지는 안 건드린다 · 끝 화면이 그 수를 말한다
   ⑥ 🛡 「모두 이미 계약한 분」 을 누르면 아니라고 적힌 분만 빼고 다 CS
   ⑦ 🛡 단계는 정해 둔 것만 받는다 — 엉뚱한 글이면 첫 연락(미접촉)
   ⑧ ✍️ 한 분씩 넣기에서도 「이미 계약」 을 누르면 증권전달로 간다
   ⑨ 누를 것 44px · 글씨 13px · 조용하다                                                                */
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const PORT = 8922;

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
  /* 새 오늘 화면(사람이 쓰는 기본)으로 — 자동 점검은 예전 화면이 기본이라 이 기기에 「새 화면」 을 고릅니다 */
  await page.addInitScript(() => { try { localStorage.setItem('apex_home_v2', '1'); } catch (e) {} });
  await page.goto('http://127.0.0.1:' + PORT + '/app/index.html#home', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForFunction(() => typeof go === 'function' && typeof TABS !== 'undefined', null, { timeout: 60000 });
  await page.waitForTimeout(1500);
  await page.evaluate(() => {
    document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide,#arBriefOvl').forEach(x => x.remove());
    OS.profile = { id: 'chk', name: '점검', role: 'owner', plan: 'vip' };
    OS.session = { user: { id: 'chk', email: 'chk@test' } };
    window.toast = function () {};
  });
  await page.addStyleTag({ content: '#arBriefOvl,#osLoginGate,#osGuideOvl,#osOvl,#osGuide{display:none!important}' });
  const base = errs.length;

  /* ① 첫 시작 카드 — 모름 · 없음 · 있음 */
  const seen = async (tab) => {
    await page.evaluate(t => { try { go(t); } catch (e) {} try { if (t === 'clients' && typeof osRenderList === 'function') osRenderList(); } catch (e) {} }, tab);
    await page.waitForTimeout(400);
    return page.evaluate(() => Array.from(document.querySelectorAll('.fst')).some(c => c.checkVisibility()));
  };
  /* 「모름」 — 읽어 오는 자를 잠시 멈추고(견본 서버는 늘 빈 명단을 돌려줘 「없음」 이 되어 버림) */
  await page.evaluate(() => { window.__ol = osLoadClients; window.__al = arLoad; window.osLoadClients = function () {}; window.arLoad = function () {};
    OSC.loaded = false; OSC.list = []; AR.loaded = false; AR.db = null; });
  ok(!(await seen('home')), '① 명단을 아직 못 읽었으면 오늘에 첫 시작 카드가 안 섭니다 (모름 ≠ 없음)');
  await page.evaluate(() => { OSC.loaded = false; OSC.list = []; AR.loaded = true; AR.db = []; });
  ok(!(await seen('home')), '① 배정 DB 만 읽고 고객 명단을 못 읽었어도 안 섭니다');
  await page.evaluate(() => { OSC.loaded = true; OSC.list = []; AR.loaded = false; AR.db = null; });
  ok(!(await seen('home')), '① 고객 명단만 읽고 배정 DB 를 못 읽었어도 안 섭니다');
  await page.evaluate(() => { OSC.loaded = true; OSC.list = []; AR.loaded = true; AR.db = []; });
  ok(await seen('home'), '① 내 고객이 한 분도 없다고 확실하면 오늘 맨 위에 첫 시작 카드가 섭니다');
  ok(await seen('clients'), '① 고객 명단이 비었을 때도 섭니다');
  await page.evaluate(() => { OSC.loaded = true; OSC.list = [{ id: 'c1', advisor_id: 'chk', name_masked: '홍○동' }]; AR.loaded = true; AR.db = []; });
  ok(!(await seen('home')), '① 내 고객이 한 분이라도 있으면 안 섭니다');
  await page.evaluate(() => { OSC.list = []; AR.db = [{ id: 'd1', who: 'chk', name: '홍길동' }]; });
  ok(!(await seen('home')), '① 배정 DB 에 내 줄이 있어도 안 섭니다');
  await page.evaluate(() => { OSC.loaded = true; OSC.list = []; AR.loaded = true; AR.db = []; });
  await seen('home');
  const doors = await page.evaluate(() => {
    const B = Array.from(document.querySelectorAll('.fst .fst-b')), out = [];
    const on = id => { const e = document.getElementById(id); return !!(e && e.classList.contains('on')); };
    B.forEach(b => { try { cimpClose(); cregClose(); } catch (e) {} b.click(); out.push({ t: b.querySelector('b').textContent, cimp: on('cimpSheet'), creg: on('cregSheet') }); });
    try { cimpClose(); cregClose(); } catch (e) {}
    return out;
  });
  ok(doors.length === 3 && doors[0].cimp && doors[1].cimp && doors[2].creg,
    '① 세 문이 그 창을 엽니다 — ' + doors.map(d => d.t + '→' + (d.cimp ? '가져오기' : (d.creg ? '한 분씩' : '없음'))).join(' · '));

  /* ② .vcf 연락처 파일 */
  const vcf = [
    'BEGIN:VCARD', 'VERSION:3.0', 'FN:홍길동', 'TEL;TYPE=HOME:02-123-4567', 'TEL;TYPE=CELL:+82 10-1234-5678', 'BDAY:1985-03-04', 'END:VCARD',
    'BEGIN:VCARD', 'VERSION:2.1', 'N;CHARSET=UTF-8;ENCODING=QUOTED-PRINTABLE:=ED=99=8D;=EA=B0=91=EB=8F=8C;;;', 'TEL;CELL:010-9876-5432', 'END:VCARD',
    'BEGIN:VCARD', 'VERSION:3.0', 'TEL;TYPE=CELL:010-0000-0000', 'END:VCARD'
  ].join('\r\n');
  const vr = await page.evaluate(async (txt) => {
    cimpOpen('cli');
    const f = new File([txt], 'contacts.vcf', { type: 'text/vcard' });
    cimpRead(f);
    for (let i = 0; i < 40 && CIMP.step !== 'map'; i++) await new Promise(r => setTimeout(r, 100));
    const S = cimpSort();
    return { step: CIMP.step, rows: CIMP.rows, map: CIMP.map, ok: S.ok.map(o => [o.nm, o.ex.ph || '', o.ex.by || '']) };
  }, vcf);
  ok(vr.step === 'map', '② .vcf 를 넣으면 칸 맞추기로 갑니다 (지금 ' + vr.step + ')');
  ok(vr.ok.length === 2 && vr.ok[0][0] === '홍길동' && vr.ok[0][1] === '010-1234-5678' && vr.ok[0][2] === 1985,
    '② 첫 분 — 이름 · 휴대폰(집 전화보다 먼저 · +82 를 0 으로) · 생년: ' + JSON.stringify(vr.ok[0]));
  ok(vr.ok[1] && vr.ok[1][0] === '홍갑돌' && vr.ok[1][1] === '010-9876-5432', '② 옛 안드로이드 꼴(QUOTED-PRINTABLE · 성;이름) 도 읽습니다: ' + JSON.stringify(vr.ok[1]));
  ok(vr.rows.length === 3, '② 이름 없는 카드는 줄로 안 만듭니다 (머리글 + ' + (vr.rows.length - 1) + '분)');

  /* ③ 폰 연락처 고르기 */
  const tp = await page.evaluate(async () => {
    cimpOpen('cli');
    const no = !!document.querySelector('#cimpSheet .fst-telb');
    Object.defineProperty(navigator, 'contacts', { configurable: true, value: { select: function (p, o) { window.__sel = { p, o }; return Promise.resolve([{ name: ['홍길동'], tel: ['+82 10-1111-2222'] }, { name: [''], tel: ['010-3'] }]); } } });
    cimpPaint();
    const b = document.querySelector('#cimpSheet .fst-telb');
    const yes = !!(b && b.checkVisibility());
    b && b.click();
    for (let i = 0; i < 30 && CIMP.step !== 'map'; i++) await new Promise(r => setTimeout(r, 100));
    return { no, yes, step: CIMP.step, rows: CIMP.rows, sel: window.__sel };
  });
  ok(!tp.no, '③ 연락처 고르기를 모르는 폰에서는 그 단추가 안 섭니다 (.vcf 안내만)');
  ok(tp.yes && tp.sel && tp.sel.o && tp.sel.o.multiple === true && tp.sel.p.join() === 'name,tel', '③ 아는 폰에서는 단추가 서고, 이름 · 번호만 묻습니다');
  ok(tp.step === 'map' && tp.rows.length === 2 && tp.rows[1][0] === '홍길동' && /^010/.test(tp.rows[1][1]), '③ 고르신 분이 칸 맞추기로 갑니다 (이름 없는 분은 뺌): ' + JSON.stringify(tp.rows));
  await page.evaluate(() => { try { delete navigator.contacts; } catch (e) {} cimpClose(); });

  /* ④ 계약 칸 */
  const cc = await page.evaluate(() => {
    cimpOpen('cli');
    cimpTake([['이름', '연락처', '계약자', '계약여부'],
      ['홍길동', '010-1000-0001', '홍길동', '계약'],
      ['홍갑돌', '010-1000-0002', '홍갑돌', '미계약'],
      ['홍을동', '010-1000-0003', '', '']], '');
    const m = CIMP.map, h = CIMP.head;
    const kOf = n => m[h.indexOf(n)];
    CIMP.step = 'sort'; CIMP.sort = null;
    const S = cimpSort(); const P = cimpPickList();
    return { kCt: kOf('계약여부'), kWho: kOf('계약자'), ct: P.map(o => o.ex.ct || ''), n: cimpCtN(P), all: S.all.length };
  });
  ok(cc.kCt === 'ct', '④ 「계약여부」 머리글은 계약 칸으로 잡힙니다 (' + cc.kCt + ')');
  ok(cc.kWho !== 'ct', '④ 「계약자」(사람 이름) 는 계약 칸으로 안 잡힙니다 (' + JSON.stringify(cc.kWho) + ')');
  ok(cc.ct.join() === 'y,n,' && cc.n === 1, '④ 계약 · 미계약 · 빈칸을 가립니다 (' + cc.ct.join('|') + ' → CS ' + cc.n + '분)');

  /* ⑤ 넣기 — 계약한 분만 증권전달로 */
  const put = await page.evaluate(async () => {
    window.__calls = [];
    const realMany = cliMakeMany, realRows = crmOneRows, realMake = crmOneMake;
    window.cliMakeMany = function (L, step, done) {
      const out = { ok: 0, fail: 0, noid: 0, why: '', note: '', ids: [], put: [] };
      L.slice().reverse().forEach((x, j) => { out.ok++; out.ids.push('id' + x.k); out.put.push({ id: 'id' + x.k, g: x.g, k: x.k }); });
      done(out);
    };
    window.crmOneRows = function (cb) { cb([], ''); };
    window.crmOneMake = function (cid, nm, o, done) { window.__calls.push({ cid, nm, stage: o.stage, memo: o.memo || '' }); done(true, '', 'new'); };
    window.cmSrcSaveMany = function (a, cb) { cb && cb(''); };
    CIMP.sort = null; CIMP.sort = cimpSort(); CIMP.sort.have.loaded = true;
    cimpGo();
    await new Promise(r => setTimeout(r, 300));
    const done = document.querySelector('#cimpSheet').innerText;
    window.cliMakeMany = realMany; window.crmOneRows = realRows; window.crmOneMake = realMake;
    return { calls: window.__calls, done, res: CIMP.res };
  });
  ok(put.calls.length === 1 && put.calls[0].nm === '홍길동' && put.calls[0].stage === '증권전달',
    '⑤ 계약한 분만 DB 통합 CRM 에 증권전달(CS) 로 갑니다 — ' + JSON.stringify(put.calls.map(c => c.nm + ':' + c.stage)));
  ok(put.calls[0] && put.calls[0].cid === 'id1', '⑤ 돌아온 번호를 줄 번호로 짝짓습니다 (차례를 거꾸로 돌려줘도 ' + (put.calls[0] && put.calls[0].cid) + ')');
  ok(put.calls[0] && /계약일 모름/.test(put.calls[0].memo), '⑤ 계약일은 지어 적지 않고 「모름」 이라 적습니다');
  ok(/CS · 고객관리로 섬/.test(put.done) && put.res.cs === 1, '⑤ 끝 화면이 CS 로 선 수를 말합니다 (' + put.res.cs + '분)');

  /* ⑥ 모두 이미 계약 */
  const all = await page.evaluate(() => {
    cimpOpen('cli');
    cimpTake([['이름', '연락처', '계약여부'], ['홍길동', '010-2000-0001', ''], ['홍갑돌', '010-2000-0002', '아니오'], ['홍을동', '010-2000-0003', '']], '');
    CIMP.step = 'sort'; CIMP.sort = null;
    const a = cimpCtN(cimpPickList());
    cimpCtSet(true);
    const P = cimpPickList(), b = cimpCtN(P);
    const t = document.querySelector('#cimpSheet .cimp-ctn');
    return { a, b, txt: t ? t.textContent : '', cs: Array.from(document.querySelectorAll('#cimpSheet .cimp-cs')).length };
  });
  ok(all.a === 0 && all.b === 2, '⑥ 「모두 이미 계약」 을 누르면 아니라고 적힌 분만 빼고 다 CS (' + all.a + ' → ' + all.b + ')');
  ok(/2분/.test(all.txt) && all.cs === 2, '⑥ 화면도 그 수를 말하고 줄마다 CS 표시가 붙습니다: ' + all.txt.slice(0, 60));

  /* ⑦ 단계는 정해 둔 것만 */
  const wl = await page.evaluate(async () => {
    const realC = osClient, realL = crmLinkOn; let got = [];
    window.crmLinkOn = function () { return true; };
    window.osClient = function () { return { from: function () { const a = {}; a.insert = function (p) { got.push(p.stage); return a; }; a.select = function () { return a; }; a.then = function (r) { return Promise.resolve({ data: [{ id: 'x' }], error: null }).then(r); }; return a; } }; };
    await new Promise(r => crmOneMake('c9', '홍길동', { stage: 'CS' }, r, []));
    await new Promise(r => crmOneMake('c8', '홍길동', { stage: '증권전달' }, r, []));
    await new Promise(r => crmOneMake('c7', '홍길동', {}, r, []));
    window.osClient = realC; window.crmLinkOn = realL;
    return got;
  });
  ok(wl.join() === '미접촉,증권전달,미접촉', '⑦ 단계는 정해 둔 것만 받습니다 — 엉뚱한 글 · 빈 칸은 첫 연락(' + wl.join(' · ') + ')');

  /* ⑧ 한 분씩 */
  const one = await page.evaluate(async () => {
    const realMk = cliMake, realOm = crmOneMake; let st = null;
    window.cliMake = function (nm, ex, then) { then('n1', '홍○동', ''); };
    window.crmOneMake = function (cid, nm, o, done) { st = o.stage; done(true, ''); };
    window.cusGo = function () {}; window.cmSave = function (a, b, c) { c && c(); };
    cregOpen(); document.getElementById('cregNm').value = '홍길동'; document.getElementById('cregPh').value = '010-3000-0001'; cregStep(3);
    const box = document.querySelector('#cregSheet .creg-ct');
    const vis = !!(box && box.checkVisibility()), bh = box ? box.getBoundingClientRect().height : 0;
    const cb = document.getElementById('cregCt'); cb.checked = true; cb.dispatchEvent(new Event('change'));
    cregMake();
    await new Promise(r => setTimeout(r, 100));
    window.cliMake = realMk; window.crmOneMake = realOm;
    return { vis, st, h: bh };
  });
  ok(one.vis && one.st === '증권전달', '⑧ 한 분씩 넣기에서도 「이미 계약」 을 누르면 증권전달로 갑니다 (' + one.st + ')');

  /* ⑨ 누를 것 · 글씨 */
  await page.evaluate(() => { try { cregClose(); cimpClose(); } catch (e) {} OSC.loaded = true; OSC.list = []; AR.loaded = true; AR.db = []; });
  await seen('home');
  const sz = await page.evaluate(() => {
    const out = [];
    document.querySelectorAll('.fst .fst-b').forEach(b => out.push(b.getBoundingClientRect().height));
    const fs = Array.from(document.querySelectorAll('.fst, .fst *')).filter(e => e.checkVisibility() && e.childNodes.length && Array.from(e.childNodes).some(n => n.nodeType === 3 && n.textContent.trim()))
      .map(e => parseFloat(getComputedStyle(e).fontSize));
    return { minH: Math.min.apply(null, out), minF: Math.min.apply(null, fs), w: document.documentElement.scrollWidth };
  });
  ok(sz.minH >= 44 && one.h >= 44, '⑨ 누를 것 44px 이상 (첫 시작 ' + Math.round(sz.minH) + ' · 계약 칸 ' + Math.round(one.h) + ')');
  ok(sz.minF >= 13, '⑨ 글씨 13px 이상 (가장 작은 ' + sz.minF + 'px)');
  ok(sz.w <= 390, '⑨ 폰 폭을 옆으로 안 밉니다 (' + sz.w + 'px)');
  ok(errs.length === base, '⑨ 조용합니다' + (errs.length > base ? ' — ' + errs.slice(base).join(' / ') : ''));

  await browser.close(); server.close();
  console.log(fail ? '\n✗ ' + fail + '가지 — 첫 시작 · 고객 넣기가 어긋났습니다.' : '\n✓ 첫 시작 · 고객 넣기 — 모름은 모름대로, 계약한 분은 CS 로 섭니다.');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
