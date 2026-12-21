/* 🔎 check-gone — 「만들어 놓으라 하신 것이 사라지지 않았나」 (판 X1090)
 *
 * 사장님 말씀 (2026-12-21)
 *   「단계별에서도 클릭하면 <b>그 단계에 있는 고객들</b>을 볼수 있도록 만들었는데 그것도 사라져있고
 *    <b>지금 이분</b>에서도, 그렇고
 *    지역동선 해서, <b>지역별로 추천하는 고객들</b> 띄웠는데 그것도 지금 사라져있고
 *    지금 그따구로 하면 안된다고」
 *
 * ⚠ 왜 이 자가 있어야 하나 — 셋 다 <b>git 충돌 없이</b> 조용히 사라졌습니다.
 *   ① 📋 단계별이 레일 밑으로 밀림 — 판 X1088 의 hfwTop() 이 레일을 인사 바로 뒤로 올려,
 *      사장님 말씀 (2026-12-19) 「단계별 맨위로 하고」(판 X1063)를 <b>오늘 말씀이 덮었습니다</b>.
 *   ② 🗺 지역별 추천 고객이 통째로 사라짐 — 판 X1058 이 「같은 것 두 곳 X」 라며 plan 칸을 껐는데,
 *      대신 선 tlHtml 은 「오늘 일정」 만 들고 있었습니다. 사장님 말씀 (2026-12-01) 「지역을 선택하면
 *      <b>추천 5명</b>을 띄워보는건 어때? 동선까지해서」(판 X658) 가 그 자리입니다.
 *   ③ 「지금 이분」 의 단추 넷 — 판 X1079 에서 <b>제가</b> 「좌우가 겹친다」 며 넓은 화면에서 뺐습니다.
 *
 *   셋 다 <b>점검이 없어서</b> 아무도 못 봤습니다. 이 자가 그 자리를 지킵니다.
 *
 * ★ 걸개는 <b>눈에 보이는 결과</b>입니다 (CLAUDE.md 8번) — 「클래스가 있나」 가 아니라
 *   「섰나 · 눌리나 · 누르면 그 사람들로 바뀌나」 를 잽니다. 함수를 직접 부르지 않고
 *   <b>화면이 주는 단추만</b> 누릅니다.
 */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');

const ROOT = path.resolve(__dirname, '..');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json' };

/* 옛이야기 이름만 — 실제 고객 이름 금지 (CLAUDE.md 3번) */
const NM = ['홍길동', '홍길순', '임꺽정', '변학도', '심청', '춘향', '방자', '향단'];

/* 견본 배정 줄 — 다섯 단계에 고루 · 지역도 섞어 (옛이야기 이름만 · CLAUDE.md 3번) */
const DB = [
  { id: 'd1', name: '홍길동', who: 'me', stage: '미접촉', days: 9,  region: '수지구', src: '보장분석' },
  { id: 'd2', name: '홍길순', who: 'me', stage: 'TA',     days: 12, region: '수지구', src: '보장분석' },
  { id: 'd3', name: '임꺽정', who: 'me', stage: '부재',   days: 7,  region: '기흥구', src: '연금' },
  { id: 'd4', name: '변학도', who: 'me', stage: 'AP',     days: 5,  region: '수지구', src: '보장분석' },
  { id: 'd5', name: '심청',   who: 'me', stage: 'PC',     days: 4,  region: '분당구', src: '보장분석' },
  { id: 'd6', name: '춘향',   who: 'me', stage: 'CS',     days: 6,  region: '분당구', src: '연금' },
  { id: 'd7', name: '방자',   who: 'me', stage: '증권전달', days: 3, region: '기흥구', src: '보장분석' },
  { id: 'd8', name: '향단',   who: 'me', stage: '소개완료', days: 44, region: '수지구', src: '보장분석' },
  { id: 'd9', name: '몽룡',   who: 'me', stage: '기고객',  days: 70, region: '기흥구', src: '보장분석' }
];

const SEED = ({ NM, DB }) => {
  document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide').forEach(x => x.remove());
  ['osLoadProfile', 'osProfileApply', 'osShowLoginGate', 'arLoad', 'chkLoad'].forEach(k => { window[k] = function () {}; });
  window.osLoadClients = function () {}; window.setupDone = () => true; window.setupCanRun = () => true; window.setupShow = () => false;
  window.osTabAllowed = () => true; window.cmLoadAll = function (cb) { if (cb) cb(); }; window.toast = function () {};
  localStorage.setItem('apex_home_v2', '1');
  OS.session = { user: { id: 'me' } };
  OS.profile = { id: 'me', user_id: 'me', name: '홍판서', role: 'owner', user_role: 'owner', team: 'A', active: true };
  /* 서버는 한 번도 안 부릅니다 — 사장님 진짜 서버를 점검이 읽지 않습니다 */
  window.osClient = function () {
    const mk = function (t) {
      const a = {};
      ['select', 'eq', 'order', 'limit', 'in', 'is', 'neq', 'not', 'gte', 'lte', 'single', 'range', 'or', 'filter'].forEach(k => { a[k] = function () { return a; }; });
      ['insert', 'upsert', 'update', 'delete'].forEach(k => { a[k] = function () { return a; }; });
      a.then = function (f, g) { return Promise.resolve({ data: [], error: null }).then(f, g); };
      return a;
    };
    return { from: t => mk(t), rpc: () => Promise.resolve({ data: null, error: null }), storage: { from: () => ({ upload: () => Promise.resolve({}), remove: () => Promise.resolve({}) }) } };
  };
  CM.loaded = true; OSC.loaded = true; OSC.busy = false; OSC.err = '';
  OSC.list = NM.map((n, i) => ({ id: 'c' + (i + 1), advisor_id: 'me', name_masked: n[0] + '*' + n[n.length - 1], phone: '010-1111-' + (1000 + i), consent_status: 'none', created_at: '2026-09-0' + ((i % 9) + 1) }));
  try { OSC.list.forEach((r, i) => cmRealSet(r.id, NM[i])); cmRecentAdd(OSC.list[0]); } catch (e) {}
  AR.loaded = true; AR.calls = []; AR.db = DB || []; AR.cliRows = [];
  go('home');
};


let bad = 0, n = 0;
const is = (c, t) => { n++; if (!c) bad++; console.log((c ? '  ✓ ' : '  ✗ ') + t); };
const TX = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();

/* 견본 배정 줄 — 다섯 단계 · 동네 셋 (옛이야기 이름만 · CLAUDE.md 3번) */

(async () => {
  const srv = http.createServer((rq, rs) => {
    const p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
    const f = path.join(ROOT, p);
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.writeHead(404); rs.end('no'); return; }
    rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'text/plain' });
    fs.createReadStream(f).pipe(rs);
  });
  await new Promise(r => srv.listen(0, r));
  const port = srv.address().port;
  const b = await chromium.launch();
  const errs = [];
  async function open(w) {
    const ctx = await b.newContext({ viewport: { width: w, height: 1100 } });
    await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
    const pg = await ctx.newPage();
    pg.on('pageerror', e => errs.push(e.message));
    await pg.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForFunction(() => typeof window.OS !== 'undefined' && typeof window.go === 'function', { timeout: 180000 });
    await pg.waitForTimeout(2600);
    await pg.evaluate(SEED, { NM, DB });
    await pg.waitForTimeout(2800);
    return pg;
  }

  const pg = await open(1440);

  /* ───── ① 📋 단계별 — 누르면 그 단계 고객들 (사장님 말씀 첫째 줄) ───── */
  console.log('\n① 📋 단계별 — 「클릭하면 그 단계에 있는 고객들」');
  const A = await pg.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const rail = document.getElementById('hv2Rail');
    return {
      chips: [...document.querySelectorAll('.hv2-stm .stm-r button')].map(b => T(b)),
      all: rail ? rail.querySelectorAll('.qc').length : 0
    };
  });
  is(A.chips.length >= 5, '①a 단계 칩 다섯이 선다 (' + A.chips.length + '개) ← ' + A.chips.map(c => c.split(' ')[1] || '').join(' · '));
  is(A.all > 3, '①b 좁히기 전 「지금 이분」 은 전체 (' + A.all + '분)');
  /* TA 를 눌러 본다 */
  const A2 = await pg.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const bs = [...document.querySelectorAll('.hv2-stm .stm-r button')];
    const ta = bs.find(b => / TA /.test(' ' + T(b) + ' ') || /☎️ TA/.test(T(b)));
    if (!ta) return { no: 1 };
    ta.click(); return { ok: 1 };
  });
  await pg.waitForTimeout(1600);
  /* 📋 판 X1103 — 사장님 말씀 (2026-12-21) 「눌러서 명단이 안나와서 너무 답답해」 로
     칸을 누르면 <b>먼저 명단 한 판</b>이 섭니다. 좁히는 길은 그 판 안으로 옮겨갔고, 여기서
     지키려는 것은 여전히 <b>「지금 이분」 이 그 단계 분들로 좁혀지나</b> 입니다 — 길이 한 칸
     깊어졌을 뿐 사라지지 않았음을 <b>끝까지 가 보고</b> 재니다 (6번 · 8번). */
  await pg.evaluate(() => {
    const sh = document.getElementById('hv2Sheet');
    if (!sh || sh.offsetHeight < 50) return 0;
    const b = [...sh.querySelectorAll('button,a')].find(x => /이분들만 차례로/.test((x.innerText || '')));
    if (b) { b.click(); return 1; }
    return 0;
  });
  await pg.waitForTimeout(1400);
  const A3 = await pg.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const rail = document.getElementById('hv2Rail');
    const cs = rail ? [...rail.querySelectorAll('.qc')] : [];
    return {
      n: cs.length,
      on: [...document.querySelectorAll('.hv2-stm .stm-r button.on')].map(b => T(b).split(' ')[1] || ''),
      hd: T(document.querySelector('.hv2 .qhd')),
      tk: cs.map(c => (T(c).match(/미접촉|TA|부재|AP|PC|CS|증권전달|소개완료|기고객/) || [''])[0])
    };
  });
  is(!A2.no && A3.on.length === 1, '①c 칩을 누르면 그 칩이 켜진다 ← ' + A3.on.join(' · '));
  is(A3.n > 0 && A3.n < A.all, '①d 누르면 「지금 이분」 이 ' + A.all + '분 → ' + A3.n + '분으로 좁혀진다');
  is(A3.tk.length > 0 && A3.tk.every(t => ['미접촉', 'TA', '부재'].indexOf(t) >= 0),
     '①e 남은 분이 <b>정말 그 단계</b>다 (TA = 미접촉·TA·부재) ← ' + A3.tk.join(' · '));
  is(/전체/.test(A3.hd), '①f 「✕ 전체」 로 되돌아갈 길이 있다 (6번) ← ' + A3.hd.slice(0, 70));

  /* ───── ② 📋 단계별이 레일보다 <b>위</b> — 따라가는 중에도 (판 X1063 말씀) ───── */
  console.log('\n② 📋 단계별이 맨 위를 지킨다 — 사장님 말씀 (2026-12-19) 「단계별 맨위로 하고」');
  await pg.evaluate(() => { HOME_V2.stm(''); });
  await pg.waitForTimeout(1200);
  const B1 = await pg.evaluate(() => {
    const hv = document.getElementById('hv2'), kid = [...(hv ? hv.children : [])];
    const where = sel => { const e = document.querySelector(sel); if (!e) return -1; let x = e; while (x && x.parentNode !== hv) x = x.parentNode; return x ? kid.indexOf(x) : -1; };
    return { stm: where('.hv2-stm'), rail: where('.hv2 .c6rail') };
  });
  is(B1.stm >= 0 && B1.rail >= 0 && B1.stm < B1.rail, '②a 따라가기 끈 채 — 단계별(' + B1.stm + ') 이 레일(' + B1.rail + ') 보다 위');
  await pg.evaluate(() => { HOME_V2.hfwGo(); });
  await pg.waitForTimeout(2200);
  const B2 = await pg.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const hv = document.getElementById('hv2'), kid = [...(hv ? hv.children : [])];
    const where = sel => { const e = document.querySelector(sel); if (!e) return -1; let x = e; while (x && x.parentNode !== hv) x = x.parentNode; return x ? kid.indexOf(x) : -1; };
    return { stm: where('.hv2-stm'), rail: where('.hv2 .c6rail'),
             chips: document.querySelectorAll('.hv2-stm .stm-r button').length,
             fw: T(document.querySelector('.hv2 .hfw')).slice(0, 50) };
  });
  is(B2.stm >= 0 && B2.rail >= 0 && B2.stm < B2.rail,
     '②b ★ 따라가는 중에도 — 단계별(' + B2.stm + ') 이 레일(' + B2.rail + ') 보다 위 (판 X1088 이 덮었던 자리)');
  is(B2.chips >= 5, '②c 따라가는 중에도 단계 칩 다섯이 그대로 (' + B2.chips + '개)');
  is(!!B2.fw, '②d 따라가기 머리도 같이 선다 ← ' + B2.fw);
  /* 따라가는 중에 단계를 좁혀도 그 단계 분들만 */
  const B3 = await pg.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const bs = [...document.querySelectorAll('.hv2-stm .stm-r button')];
    const ap = bs.find(b => /🤝 AP/.test(T(b)));
    if (!ap) return { no: 1 };
    ap.click(); return { ok: 1 };
  });
  await pg.waitForTimeout(1600);
  /* ★ 판 X1103 — 여기도 한 판을 지나 좁힙니다 (①c~①e 와 같은 길) */
  await pg.evaluate(() => {
    const sh = document.getElementById('hv2Sheet');
    if (!sh || sh.offsetHeight < 50) return 0;
    const b = [...sh.querySelectorAll('button,a')].find(x => /이분들만 차례로/.test((x.innerText || '')));
    if (b) { b.click(); return 1; }
    return 0;
  });
  await pg.waitForTimeout(1400);
  const B4 = await pg.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const rail = document.getElementById('hv2Rail');
    const cs = rail ? [...rail.querySelectorAll('.qc')] : [];
    return { n: cs.length, tk: cs.map(c => (T(c).match(/미접촉|TA|부재|AP|PC|CS|증권전달/) || [''])[0]) };
  });
  is(!B3.no && B4.n > 0 && B4.tk.every(t => t === 'AP'),
     '②e ★ 따라가는 중에 단계를 눌러도 그 단계 분들만 (' + B4.n + '분) ← ' + B4.tk.join(' · '));
  await pg.evaluate(() => { HOME_V2.stm(''); HOME_V2.hfwOff(); });
  await pg.waitForTimeout(1500);

  /* ───── ③ 🗺 지역동선 — 지역을 고르면 그 지역 추천 고객 (판 X658 말씀) ───── */
  console.log('\n③ 🗺 지역동선 — 사장님 말씀 (2026-12-01) 「지역을 선택하면 추천 5명을 … 동선까지해서」');
  const C1 = await pg.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const f = document.querySelector('.hv2 [data-f="route"]');
    return { on: !!f, hd: T(f && f.querySelector('.hv2-fh')).slice(0, 70) };
  });
  is(C1.on, '③a 🗺 지역동선 칸이 선다 (판 X1058 이 통째로 껐던 자리) ← ' + C1.hd);
  await pg.evaluate(() => { const f = document.querySelector('.hv2 [data-f="route"]'); if (f && f.className.indexOf('on') < 0) HOME_V2.fold('route'); });
  await pg.waitForTimeout(1300);
  const C2 = await pg.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const f = document.querySelector('.hv2 [data-f="route"]');
    const bs = [...(f ? f.querySelectorAll('.hv2-fb button') : [])];
    const rg = bs.filter(x => /^[가-힣]+(구|동|시|군|읍|면)\s*\d+$/.test(T(x)));
    return { rg: rg.map(x => T(x)), who: bs.filter(x => /님/.test(T(x))).map(x => T(x).slice(0, 26)), tx: T(f && f.querySelector('.hv2-fb')).slice(0, 120) };
  });
  is(C2.rg.length >= 2, '③b 내 고객이 있는 동네 단추가 선다 (' + C2.rg.length + '곳) ← ' + C2.rg.join(' · '));
  is(C2.who.length > 0, '③c ★ 그 동네 <b>추천 고객</b>이 뜬다 (' + C2.who.length + '분) ← ' + C2.who.join(' · ').slice(0, 80));
  /* 다른 동네를 누르면 추천 고객이 <b>그 동네 분들로 바뀐다</b> */
  const C3 = await pg.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const f = document.querySelector('.hv2 [data-f="route"]');
    const bs = [...(f ? f.querySelectorAll('.hv2-fb button') : [])];
    const rg = bs.filter(x => /^[가-힣]+(구|동|시|군|읍|면)\s*\d+$/.test(T(x)));
    const off = rg.find(x => x.className.indexOf('on') < 0);
    if (!off) return { no: 1 };
    const nm = T(off).replace(/\s*\d+$/, ''); off.click(); return { want: nm };
  });
  await pg.waitForTimeout(1600);
  const C4 = await pg.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const f = document.querySelector('.hv2 [data-f="route"]');
    const bs = [...(f ? f.querySelectorAll('.hv2-fb button') : [])];
    return { on: bs.filter(x => x.className.indexOf('on') >= 0).map(x => T(x)),
             who: bs.filter(x => /님/.test(T(x))).map(x => T(x).slice(0, 26)) };
  });
  is(!C3.no && C4.on.some(t => t.indexOf(C3.want) >= 0), '③d 다른 동네를 누르면 그 동네가 켜진다 (' + (C3.want || '?') + ') ← ' + C4.on.join(' · '));
  is(C4.who.length > 0 && C4.who.every(t => t.indexOf(C3.want) >= 0),
     '③e ★ 추천 고객이 <b>그 동네 분들로 바뀐다</b> (' + C4.who.length + '분) ← ' + C4.who.join(' · ').slice(0, 80));
  is(C4.who.join(' ') !== C2.who.join(' '), '③f 동네를 바꾸면 명단이 실제로 달라진다 (헛 초록 막기 · 8번)');
  /* ③g · ③h — 판 X1058 이 지키려던 뜻을 <b>화면에서</b> 잽니다 (check-homev2 에서 옮겨 옴 · 8번).
     「오늘 일정」 은 🎯 미션 카드 안 📅 한 곳이고, 🗺 지역동선 칸에 <b>또</b> 서면 안 됩니다. */
  const C5 = await pg.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    return { tlx: document.querySelectorAll('.hv2 .tlx').length,
             week: document.querySelectorAll('.hv2 [data-f="week"]').length,
             route: document.querySelectorAll('.hv2 [data-f="route"]').length,
             mapBtn: [...document.querySelectorAll('.hv2 .tlx-m button')].map(x => T(x)) };
  });
  is(C5.tlx === 1 && C5.route === 1, '③g 📅 오늘 일정 한 칸 · 🗺 지역동선 한 칸 — 저마다 하나씩 (tlx ' + C5.tlx + ' · route ' + C5.route + ')');
  is(C5.week === 0, '③h ★ 📅 오늘 일정이 <b>두 곳에 안 선다</b> — 미션 카드 안 한 곳 (판 X1058 의 뜻 · 접힌 📆 이번 주 ' + C5.week + '개)');

  /* ───── ④ 「지금 이분」 의 단추 넷 — 넓은 화면에도 (판 X1090 · 사장님이 뒤집으심) ───── */
  console.log('\n④ 👤 「지금 이분」 — 사장님 말씀 (2026-12-21) 「지금 이분에서도, 그렇고」');
  const D1 = await pg.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const c = document.querySelector('#hv2Rail .qc');
    return { btn: c ? [...c.querySelectorAll('button')].map(x => T(x)) : [], tx: T(c).slice(0, 200),
             now1: T(document.querySelector('.hv2 .now1')) };
  });
  const hasW = r => D1.btn.some(t => r.test(t));
  is(hasW(/결과만/), '④a 넓은 화면에도 「✍ 결과만」 ← ' + D1.btn.join(' · ').slice(0, 80));
  is(hasW(/^(고르기|바꾸기)$/) || /지금 상황/.test(D1.tx), '④b 넓은 화면에도 「📍 지금 상황 … 고르기」');
  is(hasW(/뒤로/), '④c 넓은 화면에도 「뒤로」 (오늘은 이분 뒤로 — 오른쪽 창에 없는 길)');

  /* 폰과 견줘 본다 — 폰에만 있는 것이 없어야 한다 */
  const pg2 = await open(390);
  const D2 = await pg2.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const c = document.querySelector('#hv2Rail .qc');
    return c ? [...c.querySelectorAll('button')].map(x => T(x)) : [];
  });
  const only = D2.filter(t => D1.btn.indexOf(t) < 0);
  is(D2.length > 0 && only.length === 0, '④d ★ 폰에만 있는 단추가 없다 — 넓은 화면이 폰보다 할 수 있는 게 적지 않다 ← ' + (only.join(' · ') || '(없음)'));

  /* ───── ④e~④h 📏 되살린 것이 <b>따라가기를 화면 밖으로 밀지 않나</b> ───── */
  /* ⚠ 판 X1090 에서 실제로 그랬습니다 — 📋 단계별을 되살리자 그 291px 가 「✅ 했어요」 를
     노트북(720)·폰에서 <b>화면 밖</b>으로 밀어 냈습니다. check-hfw 는 1000px 창에서만 재어
     못 봤습니다. 사장님이 쓰시는 크기로 잽니다 (8번 — 넓히되 느슨하게 하지 않습니다). */
  console.log('\n📏 되살린 것이 따라가기를 밀어 내지 않나 — 사장님이 쓰시는 화면 크기로');
  const SZ = [[1280, 720, '노트북'], [390, 844, '폰'], [390, 667, '작은 폰']];
  for (const [w, h, lab] of SZ) {
    const ctx = await b.newContext({ viewport: { width: w, height: h } });
    await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
    const p3 = await ctx.newPage();
    p3.on('pageerror', e => errs.push(e.message));
    await p3.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
    await p3.waitForFunction(() => typeof window.OS !== 'undefined' && typeof window.go === 'function', { timeout: 180000 });
    await p3.waitForTimeout(2600);
    await p3.evaluate(SEED, { NM, DB });
    await p3.waitForTimeout(2600);
    await p3.evaluate(() => { HOME_V2.hfwGo(); });
    await p3.waitForTimeout(2200);
    const F = await p3.evaluate(() => {
      const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
      const H = innerHeight, bs = [...document.querySelectorAll('.hv2 .hfw-go button')];
      const bad = [];
      bs.forEach(e => {
        const q = e.getBoundingClientRect(), cx = q.left + q.width / 2, cy = q.top + q.height / 2;
        const nm = T(e).slice(0, 10);
        if (q.top < 0 || q.bottom > H) { bad.push(nm + ' 화면 밖 ' + Math.round(q.top) + '~' + Math.round(q.bottom) + '/' + H); return; }
        const top = document.elementFromPoint(cx, cy);
        if (!(top && (e === top || e.contains(top) || top.contains(e)))) bad.push(nm + ' 가림(' + (top ? String(top.className || top.tagName) : '?') + ')');
      });
      const stm = document.querySelector('.hv2-stm'), fw = document.querySelector('.hv2 .hfw');
      return { n: bs.length, bad: bad.join(' · '),
               stmTop: stm ? Math.round(stm.getBoundingClientRect().top) : -1,
               fwTop: fw ? Math.round(fw.getBoundingClientRect().top) : -1,
               chips: document.querySelectorAll('.hv2-stm .stm-r button').length,
               jvb: (function () { const e = document.querySelector('.jvb'); return e ? T(e).slice(0, 30) : ''; })() };
    });
    is(F.n >= 2 && !F.bad, '④e ' + lab + ' ' + w + '×' + h + ' — 「했어요 · 못 했어요」 가 스크롤 없이 눌린다 ← ' + (F.bad || F.n + '개 다 눌림'));
    is(F.chips >= 5 && F.stmTop >= 0 && F.stmTop < F.fwTop,
       '④f ' + lab + ' — 📋 단계별도 같이, 따라가기 위에 (칩 ' + F.chips + '개 · 단계별 ' + F.stmTop + ' < 따라가기 ' + F.fwTop + ')');
    is(!F.jvb, '④g ' + lab + ' — 따라가는 중에는 🤖 말풍선을 안 띄운다 (같은 말 두 번 · 카드를 덮었음) ← ' + (F.jvb || '(없음)'));
    /* 끄면 말풍선이 바로 돌아오나 — 끄는 게 아니라 비키는 것 (6번) */
    await p3.evaluate(() => { HOME_V2.hfwOff(); });
    await p3.waitForTimeout(1600);
    const J = await p3.evaluate(() => {
      const e = document.querySelector('.jvb');
      return e ? ((e.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 30)) : '';
    });
    is(!!J, '④h ' + lab + ' — 「그냥 볼게요」 로 끄면 말풍선이 바로 돌아온다 ← ' + (J || '(안 돌아옴)'));
    await ctx.close();
  }

  /* ───── ⑤ 숫자는 그래도 한 곳 (되살리며 되살리면 안 되는 것 · 0-1번) ───── */
  console.log('\n⑤ 🔢 그래도 「N번째」 는 한 곳 — 되살리면 안 되는 것');
  const E1 = await pg.evaluate(() => {
    const out = [];
    document.querySelectorAll('.hv2, #cusQ, #cusOver').forEach(r => {
      (r.innerText || '').replace(/\s+/g, ' ').replace(/(\d+)\s*번째/g, (m, d) => { out.push(+d); return m; });
    });
    return out;
  });
  const set = [...new Set(E1)];
  is(set.length <= 1, '⑤a 화면에 적힌 「N번째」 가 한 가지 수 (' + (set.join(' · ') || '없음') + ')');

  is(errs.length === 0, '\n⑥ 콘솔 에러 0건 ' + (errs.length ? '← ' + errs.slice(0, 2).join(' / ') : ''));

  await b.close(); srv.close();
  console.log('\n' + (bad ? '✗ check-gone: ' + bad + '개 틀림 (' + n + '가지 중)' : '✓ check-gone: ' + n + '가지 다 맞음'));
  process.exit(bad ? 1 : 0);
})();
