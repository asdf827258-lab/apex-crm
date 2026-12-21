/* 📋 check-stmsplit — 「총 현재현황 / 이번달현황 그냥 분리해 · 눌러서 명단」 (판 X1103)
 *
 * 사장님 말씀 (2026-12-21)
 *   「단계별 클릭하면 <b>총 현재현황 / 이번달현황 그냥 분리해</b>,
 *    <b>눌러서 명단이 안나와서 너무 답답해</b>」
 *
 * ⚠ 왜 이 자가 있어야 하나 — 두 가지가 조용히 뒤집혔습니다.
 *   ① 판 X825 에 세운 「칸을 누르면 그 단계 분들 한 판」 이, 판 X1058 에서
 *      <b>바로 좁히기</b>로 바뀌며 명단이 「📋 한눈에」 뒤로 숨었습니다.
 *      빨간불이 안 켜진 까닭 — check-stmis 가 <b>stmPop 과 stm 을 둘 다</b> 받았습니다
 *      (8번: 「둘 다 받는다」 와 「아무거나 받는다」 는 다릅니다).
 *   ② 판 X1015 가 세운 「12월 줄」 이 판 X1058 에서 단계 칸 안 작은 글씨로 접혀,
 *      한 칸에 수가 <b>셋</b>(오늘 · 목표 · 12월)이 됐습니다.
 *
 * 재는 것 — 화면에서 <b>눈에 보이는 결과</b>로만 (8번)
 *   ① 단계 칸을 누르면 <b>명단 한 판</b>이 뜬다 (다섯 칸 전부)
 *   ② 그 판 맨 위가 <b>총 현재현황</b> — 「지금 이 단계에 계신 분」 + 이름들
 *   ③ 12월 줄이 <b>따로</b> 서고, 단계 칸 안에는 12월 수가 <b>없다</b>
 *   ④ 12월 칸을 누르면 <b>그 달 명단</b>이 뜬다
 *   ⑤ 총 현재 수의 합 = 배정 줄 사람 수 (한 분이 두 칸에 안 서고, 빠지지도 않는다)
 *   ⑥ 좁히는 길은 <b>그 판 안에 그대로</b> 있다 (6번 — 길을 안 지웁니다)
 *   ⑦ 콘솔 에러 0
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

  /* ───── ① 단계 칸 다섯이 저마다 명단 한 판을 연다 ───── */
  console.log('\n① 단계 칸을 누르면 <b>명단 한 판</b>이 뜬다');
  const keys = await pg.evaluate(() => [...document.querySelectorAll('.stm .stm-r.stm1 button')]
    .map(b => (((b.getAttribute('onclick') || '').match(/HOME_V2\.(\w+)\('(\w*)'/) || [])[2]) || ''));
  is(keys.length === 5 && keys.every(Boolean), '①a 단계 칸 다섯이 선다 — ' + keys.join(' · '));
  const pops = [];
  for (const k of keys) {
    const got = await pg.evaluate(async kk => {
      const b = [...document.querySelectorAll('.stm .stm-r.stm1 button')]
        .find(x => ((x.getAttribute('onclick') || '').indexOf("'" + kk + "'") >= 0));
      if (!b) return { no: 1 };
      b.click(); await new Promise(r => setTimeout(r, 450));
      const sh = document.getElementById('hv2Sheet');
      const t = (sh && sh.innerText || '').replace(/\s+/g, ' ');
      const o = { open: !!(sh && sh.offsetHeight > 50), now: /📌 지금 이 단계에 계신 분 — 모두 \d+명/.test(t),
        names: (t.match(/님/g) || []).length, back: /지금 이분에서 이분들만 차례로/.test(t) || /오늘 목록에서는 다 챙겼어요/.test(t),
        head: (t.match(/^[^·]{0,40}/) || [''])[0].trim() };
      try { HOME_V2.close(); } catch (e) {}
      await new Promise(r => setTimeout(r, 250));
      return o;
    }, k);
    pops.push({ k, got });
  }
  is(pops.every(x => x.got.open), '①b 다섯 칸이 <b>모두</b> 판을 연다 ← ' + pops.map(x => x.k + (x.got.open ? '○' : '✗')).join(' '));
  is(pops.every(x => x.got.now), '②  판 맨 위가 <b>총 현재현황</b>(📌 지금 이 단계에 계신 분 — 모두 N명) ← ' + pops.map(x => x.k + (x.got.now ? '○' : '✗')).join(' '));
  is(pops.some(x => x.got.names > 0), '②b 그 안에 <b>이름</b>이 선다 ← ' + pops.map(x => x.k + ':' + x.got.names).join(' '));
  is(pops.every(x => x.got.back), '⑥  좁히는 길(▶ 지금 이분에서 이분들만 차례로)이 그 판 안에 그대로 ← ' + pops.map(x => x.k + (x.got.back ? '○' : '✗')).join(' '));

  /* ───── ③ 12월 줄은 따로 · 단계 칸 안에는 12월 수가 없다 ───── */
  console.log('\n③ <b>이번달현황</b>은 따로 한 줄');
  const M = await pg.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    return { 줄: document.querySelectorAll('.stm .act-r.act5 button').length,
      /* ★ <b>눈에 보이는</b> 머리글을 봅니다 — .act-h 는 이 카드에서 기본으로 숨겨져 있어(판 X1039)
         그것을 그냥 재면 <b>안 보이는 글</b>로 초록을 받습니다 (8번). 높이까지 같이 재서
         <b>정말 서 있는지</b>를 봅니다. (판 X1105 — 줄머리 40px 가 칸 너비를 빼앗아 글씨가
         12~13px 로 쪼그라들어 check-bigtext 가 울었습니다. 줄머리 대신 <b>머리글</b>로 가릅니다.) */
      머리: (function () { const e = document.querySelector('.stm .act.stmmon .act-h'); return e && e.offsetHeight > 8 ? T(e) : ''; })(),
      줄머리지금: (function () { const e = document.querySelector('.stm .stm-h span'); return e && e.offsetHeight > 8 ? T(e) : ''; })(),
      칸속12월: document.querySelectorAll('.stm .stm-r.stm1 button small.mo').length,
      칸글: [...document.querySelectorAll('.stm .stm-r.stm1 button')].map(b => T(b)) };
  });
  is(M.줄 === 5, '③a 12월 줄이 <b>따로</b> 다섯 칸으로 선다 — ' + M.줄 + '칸');
  is(/\d+월/.test(M.머리), '③b 12월 줄에 <b>눈에 보이는 머리글</b>이 있다 — 「' + M.머리.slice(0, 24) + '」');
  is(/지금/.test(M.줄머리지금), '③e 윗줄은 <b>칸 머리글</b>이 「지금」 이라 말한다 — 두 줄이 무엇인지 칸마다 안 적어도 됩니다 (0-1번) — 「' + M.줄머리지금.slice(0, 12) + '」');
  is(M.칸속12월 === 0, '③c 단계 칸 안에는 12월 수가 <b>없다</b>(한 칸에 수 셋 금지) — ' + M.칸속12월 + '곳');
  is(M.칸글.every(t => !/\d+월/.test(t)), '③d 단계 칸 글에도 「N월」 이 안 섞인다 ← ' + M.칸글.join(' | ').slice(0, 90));

  console.log('\n④ 12월 칸을 누르면 <b>그 달 명단</b>');
  const M2 = await pg.evaluate(async () => {
    const b = [...document.querySelectorAll('.stm .act-r.act5 button')][0]; if (!b) return { no: 1 };
    b.click(); await new Promise(r => setTimeout(r, 700));
    const sh = document.getElementById('hv2Sheet'); const t = (sh && sh.innerText || '').replace(/\s+/g, ' ');
    const o = { open: !!(sh && sh.offsetHeight > 50), mo: /\d+월/.test(t), crm: /DB 통합 CRM 열기/.test(t), t: t.slice(0, 70) };
    try { HOME_V2.close(); } catch (e) {} return o;
  });
  is(!!M2.open && M2.mo && M2.crm, '④  그 달 명단이 뜬다 (이름 → CRM) ← ' + (M2.t || '안 뜸'));

  /* ───── ⑤ 총 현재 수의 합 = 배정 줄 사람 수 ───── */
  console.log('\n⑤ <b>수가 맞나</b> — 한 분이 두 칸에 안 서고, 빠지지도 않는다');
  const S5 = await pg.evaluate(() => {
    const D = HOME_V2.actData && HOME_V2.actData(); if (!D || !D.now) return null;
    const ks = Object.keys(D.now), sum = ks.reduce((a, k) => a + D.now[k].length, 0);
    const ids = {}; let dup = 0;
    ks.forEach(k => D.now[k].forEach(r => { if (ids[r.id]) dup++; ids[r.id] = 1; }));
    const w = (window.hwhoFor && hwhoFor()) || (window.arMyId && arMyId()) || '';
    const mine = ((window.AR && AR.db) || []).filter(r => r && r.id && (!w || r.who === w)).length;
    return { sum: sum, mine: mine, dup: dup, 칸: ks.map(k => k + ' ' + D.now[k].length).join(' · ') };
  });
  is(!!S5 && S5.sum === S5.mine, '⑤a 다섯 칸 합 = 내 배정 줄 사람 수 — ' + (S5 ? S5.sum + ' / ' + S5.mine : '못 잼') + (S5 ? ' (' + S5.칸 + ')' : ''));
  is(!!S5 && S5.dup === 0, '⑤b 같은 분이 <b>두 칸</b>에 서지 않는다 — 겹침 ' + (S5 ? S5.dup : '?'));

  /* ───── ⑦ 콘솔 에러 ───── */
  is(errs.length === 0, '⑦  콘솔 에러 0건 ← ' + errs.slice(0, 2).join(' | '));

  await pg.context().browser().close();
  srv.close();
  console.log('\n──────────────────────────────');
  console.log(bad ? ('✗ check-stmsplit — ' + bad + '곳') : '✓ 총 현재현황 · 이번달현황이 갈라 서고, 누르면 명단이 뜹니다');
  process.exit(bad ? 1 : 0);
})();
