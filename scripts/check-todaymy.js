/* check-todaymy.js — 📋 단계 칸 한 판 · 💬 카톡 문구 고치기 · ✏️ 오늘 꾸미기 (판 X825)

   사장님 말씀 (2026-12-11)
     「오늘을 내 마음대로 위치와 자료를 구성하고 수정할수 있도록 만들면 어떄?」 → 「응 그렇게 만들어줘」
     「단계별 누르면, 팝업으로 띄우고 여기에 해당되는 고객들 정리해서 띄어줘야지 완료되신분들」
     「카톡 내용도 수정할수 있도록 하고」

   재는 것 (진짜 app/index.html · 진짜 home-v2.js · 가짜 이름 · 서버는 흉내)
     [1] ★★ 📋 단계 칸을 누르면 한 판(#hv2Sheet) — 오늘 남은 분 · ✅ 오늘 마친 분(hmQfin 한 분이 그쪽으로) · 이름 → 그분 고객 창
     [2] 「지금 이분에서 차례로」 는 예전 좁히기(HOME_V2.stm) 그대로
     [3] ★★ 💬 문구 고치기 — 「이분께만」 은 그분 카드만 · 「다음부터」 는 내 설정(이 기기 + 계정 한 줄) · 「↺ 원래 문구」
     [4] ★★ ✏️ 오늘 꾸미기 — 순서 · 왼쪽/오른쪽 · 숨기기/보이기 · 🔒 미션(📊 영업활동)은 못 숨김 · ↺ 처음대로
     [5] 안 고친 분은 옛 차례 그대로 · 엉뚱한 설정이 들어와도 미션은 한 번 · 왼쪽에
     [6] 새 코드가 서버를 따로 안 부름(계정 한 줄은 prefPut 한 곳) · 콘솔 에러 0 */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = path.join(__dirname, '..');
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
const HV = fs.readFileSync(path.join(ROOT, 'app/home-v2.js'), 'utf8').replace(/\r\n/g, '\n');

const SEED = () => {
  document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide').forEach(x => x.remove());
  ['osLoadProfile', 'osProfileApply', 'osShowLoginGate', 'arLoad', 'osLoadClients', 'chkLoad'].forEach(k => { window[k] = function () {}; });
  window.setupDone = () => true; window.setupCanRun = () => true; window.setupShow = () => false;
  window.osTabAllowed = () => true; window.cmLoadAll = function (cb) { if (cb) cb(); };
  window.__T = ''; window.toast = function (m) { window.__T = m; };
  localStorage.setItem('apex_home_v2', '1');
  localStorage.removeItem('apex_hv2_lay1'); localStorage.removeItem('apex_hv2_msg1');
  OS.session = { user: { id: 'me' } };
  OS.profile = { id: 'me', user_id: 'me', name: '홍판서', role: 'owner', user_role: 'owner', team: 'A', active: true };
  window.__W = [];
  window.osClient = function () {
    const mk = function (t) {
      const a = {};
      ['select', 'eq', 'order', 'limit', 'in', 'is', 'neq', 'not', 'gte', 'lte', 'single', 'maybeSingle', 'range', 'or', 'filter'].forEach(k => { a[k] = function () { return a; }; });
      ['insert', 'upsert', 'update', 'delete'].forEach(k => { a[k] = function () { window.__W.push(t + '.' + k); return a; }; });
      a.then = function (f, g) { return Promise.resolve({ data: [], error: null }).then(f, g); };
      return a;
    };
    return { from: t => mk(t), rpc: () => Promise.resolve({ data: null, error: null }) };
  };
  CM.loaded = true; OSC.loaded = true; OSC.list = [];
  AR.loaded = true; AR.calls = []; AR.cliRows = [];
  AR.db = [['d1', '홍길동', 'TA'], ['d2', '홍길순', 'TA'], ['d3', '홍갑돌', '미접촉'], ['d4', '홍말순', 'AP'], ['d5', '임꺽정', 'PC'], ['d6', '이몽룡', '증권전달']]
    .map(a => ({ id: a[0], who: 'me', name: a[1], stage: a[2], days: 3, region: '강남구', src: '배정', got: '2026-12-01', phone: '010-1111-2222' }));
  go('home');
};

(async () => {
  await new Promise(r => srv.listen(0, r));
  const port = srv.address().port;
  const b = await chromium.launch();
  const errs = [];
  const ctx = await b.newContext({ viewport: { width: 1920, height: 1000 } });
  await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
  const p = await ctx.newPage();
  p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await p.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2600);
  await p.evaluate(SEED);
  await p.waitForTimeout(900);
  const sheetTx = () => p.evaluate(() => ((document.getElementById('hv2Sheet') || {}).innerText || ''));

  console.log('\n📋💬✏️ 오늘 — 단계 한 판 · 문구 고치기 · 오늘 꾸미기 (판 X825)');

  console.log('\n[1] 📋 단계 칸 → 그 단계 분들 한 판');
  const on = await p.evaluate(() => [...document.querySelectorAll('#hv2 .stm-r button')].map(x => x.getAttribute('onclick')));
  /* 판 X1058 → X1103 — 사장님 말씀 (2026-12-21) 「단계별 클릭하면 … <b>눌러서 명단이 안나와서 너무 답답해</b>」.
     이제 칸을 누르면 <b>바로 한 판</b>이 섭니다. 좁히는 길은 그 판 안 「▶ 지금 이분에서 이분들만 차례로」 로
     갑니다 — 길은 안 지웠습니다 (6번 · check-stmsplit ⑥ 가 그걸 지킵니다).
     ★ 자는 <b>어느 함수를 부르나</b>가 아니라 <b>그 단계 분들에게 닿는가</b>를 재니다 (8번). 둘 다
     받되, <b>어느 것이든 빈 칸은 안 받습니다</b> — 단계 이름이 그대로 붙어 있어야 합니다. */
  is(on.length === 5 && on.every(o => /^HOME_V2\.(stm|stmPop)\('(ta|ap|pdel|pc|cs)'\)$/.test(o || '')), '  단계 칸 다섯 → 그 단계로 (좁히기 또는 한 판) — ' + on.join(' · '));
  await p.evaluate(() => { const x = hmLeft().list.find(r => r.k === 'db' && r.tk === 'TA'); if (x) hmQfin(x.key); });
  await p.waitForTimeout(300);
  await p.click('#hv2 .stm-r button');
  await p.waitForTimeout(700);
  /* ★ 한 판이 바로 서면 그대로, 좁히기가 먼저면 좁힌 머리의 「📋 한눈에」 를 한 번 더 —
     두 꼴을 다 받되, <b>끝에 서는 판은 똑같이</b> 재서 느슨해지지 않게 합니다 (8번). */
  if (!(await sheetTx())) {
    await p.evaluate(() => { const x = document.querySelector('#hv2 .qhd .stm-o, #hv2 .stm-x.stm-o'); if (x) x.click(); });
    await p.waitForTimeout(600);
  }
  let t1 = await sheetTx();
  is(/☎️ TA — /.test(t1) && /2\s*남은 분/.test(t1) && /1\s*마친 분/.test(t1), '  머리 — ☎️ TA · 남은 2 · 마친 1 ← ' + String(t1).slice(0, 60));
  is(/오늘 남은 분 2[\s\S]*홍길순님[\s\S]*홍갑돌님/.test(t1) && /오늘 마친 분 1[\s\S]*✅ 홍길동님/.test(t1), '  남은 분(홍길순 · 홍갑돌) · ✅ 마친 분(홍길동)');
  const go1 = await p.evaluate(() => [...document.querySelectorAll('#hv2Sheet .spr')].map(x => x.getAttribute('onclick')));
  /* ★ 판 X1103 으로 판에 「📌 지금 이 단계에 계신 분」 명단이 한 묶음 더 섬니다 — 줄 수는 늘어납니다.
     지키려는 것은 <b>이름을 누르면 그분 고객 창이 열리나</b> 이므로, 줄 수는 열고 <b>줄마다</b> 제대로
     가는지는 그대로 재니다 — 한 줄이라도 말짱이면 빨간불입니다 (8번). */
  is(go1.length >= 3 && go1.every(o => /^HOME_V2\.close\(\);HOME_V2\.crm\('d\d'/.test(o)), '  이름 → 판 닫고 그분 고객 창(HOME_V2.crm) · ' + go1.length + '줄 — ' + go1[0]);
  await p.evaluate(() => HOME_V2.stmPop('pdel')); await p.waitForTimeout(300);
  t1 = await sheetTx();
  is(/📜 증권전달/.test(t1) && /이몽룡님/.test(t1), '  📜 증권전달 칸도 — 이몽룡님');

  console.log('\n[2] 「지금 이분에서 차례로」 는 예전 좁히기 그대로');
  await p.evaluate(() => HOME_V2.stmPop('ta')); await p.waitForTimeout(300);
  await p.evaluate(() => { const x = [...document.querySelectorAll('#hv2Sheet .btn.p')].find(e => /차례로/.test(e.textContent)); if (x) x.click(); });
  await p.waitForTimeout(400);
  const q2 = await p.evaluate(() => ({ sh: (document.getElementById('hv2Sheet') || {}).className || '', hd: ((document.querySelector('#hv2 .qhd') || {}).innerText || '').replace(/\s+/g, ' ') }));
  is(/TA 2분/.test(q2.hd) && /✕ 전체/.test(q2.hd), '  지금 이분 머리 = 「☎️ TA 2분 · ✕ 전체」 — ' + q2.hd);
  await p.evaluate(() => HOME_V2.stm('ta'));   /* 켜진 좁히기를 풀기(같은 칸을 한 번 더) */
  await p.waitForTimeout(300);

  console.log('\n[3] 💬 카톡 문구 고치기');
  /* 판 X1058 — 오늘 카드는 폰 · PC 모두 짧은 카드(🎣 한 줄 · 보낼 말은 고객 창)라 「보낼 문구 칸」 은 고객 창이 없을 때의 긴 카드에만 섭니다.
     그 긴 카드에서 고치기가 그대로 도는지 잽니다(폰 폭 · 고객 창 없이). ⚠ 짧은 카드에서 이 고치기로 가는 길은 아직 없음 — 대장 X1058 메모 */
  await p.setViewportSize({ width: 390, height: 844 });
  await p.evaluate(() => { try { cusOverDrop(); } catch (e) {} window.__cot = window.cusOverTry; window.cusOverTry = undefined; HOME_V2.paint(); });
  await p.waitForTimeout(400);
  /* 문구가 서는 카드(전화 카드가 아닌 분)가 나올 때까지 옆으로 */
  const has = await p.evaluate(() => { for (let i = 0; i < 8; i++) { if (document.querySelector('#hv2 .qmsg .ed')) return true; try { HOME_V2.next(0); } catch (e) {} } return !!document.querySelector('#hv2 .qmsg .ed'); });
  is(has, '  보낼 문구 칸에 「✏️ 고치기」 단추');
  const orig = await p.evaluate(() => (document.querySelector('#hv2 .qmsg .tx') || {}).textContent || '');
  await p.click('#hv2 .qmsg .ed'); await p.waitForTimeout(300);
  const ta = await p.evaluate(() => { const t = document.getElementById('hv2MsgEd'); return t ? t.value : null; });
  is(ta === orig && orig.length > 5, '  고치는 칸에 지금 문구가 그대로 담겨 열림');
  await p.fill('#hv2MsgEd', '고객님 안녕하세요 — 이분께만 고친 글');
  await p.evaluate(() => { const x = [...document.querySelectorAll('#hv2 .medb button')].find(e => e.textContent === '이분께만'); x.click(); });
  await p.waitForTimeout(300);
  let m3 = await p.evaluate(() => ({ tx: (document.querySelector('#hv2 .qmsg .tx') || {}).textContent, lb: (document.querySelector('#hv2 .qmsg .lb') || {}).textContent, ls: localStorage.getItem('apex_hv2_msg1') }));
  is(m3.tx === '고객님 안녕하세요 — 이분께만 고친 글' && /고친 글/.test(m3.lb) && !m3.ls, '  「이분께만」 — 카드 글이 바뀌고 「고친 글」 · 내 설정엔 안 담김');
  await p.click('#hv2 .qmsg .ed'); await p.waitForTimeout(200);
  await p.fill('#hv2MsgEd', '고객님 안녕하세요 — 다음부터 이 글로');
  await p.evaluate(() => { const x = [...document.querySelectorAll('#hv2 .medb button')].find(e => /다음부터/.test(e.textContent)); x.click(); });
  await p.waitForTimeout(300);
  m3 = await p.evaluate(() => ({ tx: (document.querySelector('#hv2 .qmsg .tx') || {}).textContent, ls: JSON.parse(localStorage.getItem('apex_hv2_msg1') || '{}'), pf: HOME_V2.prefGet('hv2_msg') }));
  const k3 = Object.keys(m3.ls)[0] || '';
  is(m3.tx === '고객님 안녕하세요 — 다음부터 이 글로' && /\|(kakao|sms)$/.test(k3) && m3.ls[k3] === m3.tx, '  「다음부터 이 문구로」 — 이 기기에 갈래 × 카톡/문자로 담김 — ' + k3);
  is(!!m3.pf && m3.pf[k3] === m3.tx, '  계정 한 줄(user_prefs · prefPut hv2_msg)에도 같은 글 — 폰 · 컴퓨터 같이');
  await p.click('#hv2 .qmsg .ed'); await p.waitForTimeout(200);
  await p.fill('#hv2MsgEd', '   ');
  await p.evaluate(() => { const x = [...document.querySelectorAll('#hv2 .medb button')].find(e => /다음부터/.test(e.textContent)); x.click(); });
  await p.waitForTimeout(200);
  is(/문구가 비었어요/.test(await p.evaluate(() => window.__T)) && !!(await p.$('#hv2MsgEd')), '  빈 글은 안 담고 그렇다고 말함(1번)');
  await p.evaluate(() => { const x = [...document.querySelectorAll('#hv2 .medb button')].find(e => /원래 문구/.test(e.textContent)); x.click(); });
  await p.waitForTimeout(300);
  m3 = await p.evaluate(() => ({ tx: (document.querySelector('#hv2 .qmsg .tx') || {}).textContent, ls: JSON.parse(localStorage.getItem('apex_hv2_msg1') || '{}') }));
  is(m3.tx === orig && !Object.keys(m3.ls).length, '  「↺ 원래 문구」 — 처음 글로 돌아오고 담긴 것 지움(6번)');

  await p.evaluate(() => { window.cusOverTry = window.__cot; });
  await p.setViewportSize({ width: 1920, height: 1000 });
  await p.evaluate(() => HOME_V2.paint()); await p.waitForTimeout(400);
  console.log('\n[4] ✏️ 오늘 꾸미기');
  const cols = () => p.evaluate(() => [...document.querySelectorAll('#hv2 .hv2-g > .hv2-c')].map(c => [...c.children].map(e => e.getAttribute('data-f') || (e.querySelector('[data-f]') ? e.querySelector('[data-f]').getAttribute('data-f') : '') || (e.className || '').toString().split(' ')[0])));
  const c0 = await cols();
  /* 판 X1058 — 📅 오늘 일정 · 동선은 따로 칸이 아니라 🎯 미션 카드 안(단계 표 밑 · #hv2Tl). 오른쪽엔 상품전략 → 「✏️ 오늘 꾸미기」 */
  /* ⚠ 판 X1090 — 이 줄은 전에 <b>「route 칸이 없다」</b> 를 재었습니다(판 X1058 이 통째로 끐 채로).
     그런데 사장님 말씀 (2026-12-21) 「지역동선 해서, 지역별로 추천하는 고객들 띄웠는데 <b>그것도 지금 사라져있고</b>」 로
     그 칸을 되살렸습니다 — 이 줄은 <b>사장님이 고치라 하신 그 버그를 지키고</b> 있었습니다.
     판 X1058 이 진짜 지키려던 것은 <b>📅 오늘 일정(#hv2Tl)이 🎯 미션 카드 안에 · 한 곳에만</b> 선다 였으므로
     걸개를 그리로 옮깁니다 (8번 — 꼴이 아니라 뜻). */
  const tlIn = await p.evaluate(() => !!document.querySelector('#hv2 [data-f="mis"] #hv2Tl, #hv2 .hv2-c:first-child #hv2Tl'));
  const tlN = await p.evaluate(() => document.querySelectorAll('#hv2 #hv2Tl, #hv2 .tlx').length);
  const rtRec = await p.evaluate(() => {
    const e = document.querySelector('#hv2 [data-f="route"]');
    if (!e) return 'none';
    const t = (e.innerText || '').replace(/\s+/g, ' ');
    return (/추천|들를|동네/.test(t) ? 'rec' : '') + (e.querySelector('#hv2Tl') ? '+tl' : '');
  });
  is(c0.length === 2 && c0[0][0] === 'mis' && tlIn && c0[1].indexOf('insc') < 0 && c0[1].indexOf('mon') < 0 &&   /* 판 X1063 — 목표 · 상품전략 칸은 처음엔 숨김(목표는 단계별 머리 칩) */ c0[0].concat(c0[1]).indexOf('plan') < 0 && c0[1].indexOf('week') < 0 && tlN === 1 && rtRec !== '+tl' && c0[1][c0[1].length - 1] === 'hv2-my',
    '  안 고쳤으면 처음 차례 — 왼쪽 미션(안에 📅 오늘 일정 · 동선 한 칸) · 오른쪽 「✏️ 오늘 꾸미기」(목표 · 상품전략은 숨긴 칸 · 판 X1063) — ' + JSON.stringify(c0) + ' · 미션 안 일정 ' + tlIn + ' · 일정 칸 수 ' + tlN + ' · 🗺 칸 ' + rtRec);
  await p.click('#hv2 .hv2-my'); await p.waitForTimeout(300);
  const s4 = await p.evaluate(() => [...document.querySelectorAll('#hv2Sheet .myr')].map(r => r.querySelector('.mnm').textContent + '|' + [...r.querySelectorAll('button')].map(b => b.textContent).join(',')));
  const misRow = s4.find(r => /오늘의 미션/.test(r)) || '';
  is(s4.length === 7, '  칸 일곱이 다 목록에(판 X1007 — 이번 주 · 오늘 어디로? 가 한 칸 · 자비스는 맨 위 어제 돌아보기로) — ' + s4.length);
  is(/🔒 늘 보임/.test(misRow) && !/숨기기/.test(misRow), '  🎯 미션 · 📊 영업활동 — 🔒 숨기기 단추 없음(사장님 말씀 「영업활동 네칸은 빼지마」)');
  is(s4.filter(r => /＋ 보이기/.test(r)).length === 5, '  숨긴 칸 다섯(목표 · 상품전략 · 다섯 걸음 · 내 고객 한눈에 · 다른 메뉴) — 「＋ 보이기」 (판 X1063 — 지우지 않고 숨김)');
  await p.evaluate(() => { HOME_V2.myOff('mis'); HOME_V2.myCol('plan'); HOME_V2.myOff('road'); HOME_V2.myOff('insc'); HOME_V2.myMv('insc', -1); });
  await p.waitForTimeout(400);
  const c4 = await cols(), L4 = await p.evaluate(() => HOME_V2.myGet()), ls4 = await p.evaluate(() => JSON.parse(localStorage.getItem('apex_hv2_lay1') || 'null'));
  is(L4.L[0] === 'mis' && L4.off.indexOf('mis') < 0, '  미션은 숨기기를 눌러도 그대로');
  const planRow = s4.find(r => /오늘 일정/.test(r)) || '';
  /* ⚠ 이 줄은 전에 그 줄의 단추가 <b>하나도 없어야</b> 통과였습니다 —
     그때는 🗺 칸이 꺼져 있어 눌러도 아무 일이 없었기 때문입니다(6번 — 할 일 없는 단추는 안 세운다).
     판 X1090 으로 그 칸이 <b>정말 설니다</b> — 이제 단추는 일을 합니다. 단추가 있나 없나를 묻지 않고
     <b>눌렀을 때 정말 움직이나</b> 를 재다 — 안 움직이면 여전히 헛단추입니다 (8번). */
  const rtWas = (await cols())[1].indexOf('route') >= 0 ? 'R' : ((await cols())[0].indexOf('route') >= 0 ? 'L' : '');
  await p.evaluate(() => HOME_V2.myCol('plan')); await p.waitForTimeout(400);
  const rtNow = (await cols())[1].indexOf('route') >= 0 ? 'R' : ((await cols())[0].indexOf('route') >= 0 ? 'L' : '');
  is((!(planRow.split('|')[1] || '') && !rtWas) || (rtWas && rtNow && rtWas !== rtNow), '  🗺 지역동선 칸의 옮기기 단추는 <b>정말 옮긴다</b> — 할 일 없는 단추는 안 세운다 (6번 · 판 X1090 · ' + (rtWas || '칸 없음') + ' → ' + (rtNow || '칸 없음') + ')');
  /* ★ 재고 나서 <b>제자리로</b> 돌려 둡니다 — 뒤에 오는 줄들이 앞에서 쟴 자리(c4 · L4)와 견줭니다. */
  if (rtWas && rtNow && rtWas !== rtNow) { await p.evaluate(() => HOME_V2.myCol('plan')); await p.waitForTimeout(400); }
  is(c4[1].indexOf('insc') >= 0 && L4.off.indexOf('insc') < 0, '  상품전략 「＋ 보이기」 → 오른쪽에 섬(판 X1063 — 처음엔 숨김)');
  is(c4[1].indexOf('road') >= 0, '  내 고객 한눈에 「＋ 보이기」 → 오른쪽에 섬');
  is(!!ls4 && JSON.stringify(ls4) === JSON.stringify(L4) && JSON.stringify(await p.evaluate(() => HOME_V2.prefGet('hv2_lay'))) === JSON.stringify(L4), '  이 기기 + 계정 한 줄(prefPut hv2_lay)에 같이 담김');
  await p.evaluate(() => go('home')); await p.waitForTimeout(500);
  is(JSON.stringify(await cols()) === JSON.stringify(c4), '  다시 그려도 내가 둔 자리 그대로(bal 이 안 옮김)');
  await p.evaluate(() => HOME_V2.my()); await p.waitForTimeout(200);
  await p.evaluate(() => { const x = [...document.querySelectorAll('#hv2Sheet .btn')].find(e => /처음대로/.test(e.textContent)); x.click(); });
  await p.waitForTimeout(400);
  is(JSON.stringify(await cols()) === JSON.stringify(c0) && !(await p.evaluate(() => localStorage.getItem('apex_hv2_lay1'))), '  「↺ 처음대로」 — 옛 차례로 · 담긴 것 지움');

  console.log('\n[5] 엉뚱한 설정이 들어와도');
  await p.evaluate(() => { localStorage.setItem('apex_hv2_lay1', JSON.stringify({ L: ['zzz', 'week', 'week'], R: [], off: ['mis', 'mon'] })); go('home'); });
  await p.waitForTimeout(500);
  const L5 = await p.evaluate(() => HOME_V2.myGet());
  const all5 = L5.L.concat(L5.R, L5.off);
  is(L5.L[0] === 'mis' && all5.filter(k => k === 'mis').length === 1 && all5.filter(k => k === 'plan').length === 1 && all5.indexOf('week') < 0 && all5.indexOf('zzz') < 0 && all5.length === 7,
     '  모르는 칸은 버리고 · 겹친 칸은 한 번 · 빠진 칸은 제자리 · 미션은 왼쪽 맨 위 · 예전에 담아 둔 「이번 주」 는 📅 오늘 일정 · 동선 으로(판 X1007) — ' + JSON.stringify(L5));
  await p.evaluate(() => { localStorage.removeItem('apex_hv2_lay1'); go('home'); });

  console.log('\n[6] 서버 · 에러');
  const B6 = HV.slice(HV.indexOf('/* ══ 📋 <b>단계 칸을 누르면'), HV.indexOf('\n  function html() {')).replace(/\/\*[\s\S]*?\*\//g, '');
  is(B6.length > 3000 && !/\.from\(|\.rpc\(|fetch\(|insert|upsert/.test(B6), '  새 코드가 서버를 따로 안 부름 — 계정 한 줄은 prefPut 한 곳');
  is(/prefPut\('hv2_msg', o\)/.test(B6) && /prefPut\('hv2_lay', o \|\| ''\)/.test(B6), '  담는 곳 = prefPut(hv2_msg · hv2_lay)');
  is(errs.length === 0, '  콘솔 에러 0건' + (errs.length ? ' — ' + errs[0] : ''));

  await b.close(); srv.close();
  console.log(bad ? ('\n✗ 어긋남 ' + bad + '곳') : '\n✓ 다 맞습니다 — 단계 칸은 한 판으로, 카톡 문구는 그 자리에서, 오늘은 내 마음대로');
  process.exit(bad ? 1 : 0);
})();
