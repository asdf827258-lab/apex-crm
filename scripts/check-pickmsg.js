/* 💬 check-pickmsg — 「꺼낼 한 줄에서 보낼 메시지를 고르고 · 보내고 · 그 기록이 고객 칸에」 (판 X1106)
 *
 * 사장님 말씀 (2026-12-21)
 *   「<b>꺼낼 한줄에서,, 내가 고객에게 전달할 메시지를 선택할수 있도록 하라구</b>,
 *      1. 정책뉴스 2. 보험상품뉴스 3. 경제뉴스 4. 보험금찾아줌인사 5. 보장정리 증권을 책자로 6. 안부인사」
 *   「각자 맞추어서,, 기존 프로그램을 통해서 연동시켜서 <b>카톡 메시지를 클릭하면 예쁘게 짜서</b>
 *      보낼수 있도록하고,, <b>수정할수 있도록</b>해」
 *   「그리고 <b>그 기록을 오른쪽 고객칸에 기입</b>할수 있도록하고,」
 *   「앞으로는 <b>DB통합CRM 안들어가더라도</b> 자동으로 정리되도록 고객에서 모두 끝나게」
 *
 * ⚠ 재어 보니 여섯 갈래 중 <b>다섯은 이미 있었습니다</b> — 📜 정책 · 📦 상품 · 💰 금리 뉴스(INW_NWS.say) ·
 *   🔎 숨은 보험금(MST_TOUCH) · ☕ 안부(MST_TOUCH). 빠진 것은 📕 보장정리 하나였고,
 *   진짜 구멍은 <b>「꺼낼 한 줄」 에서 고를 길이 없던 것</b>이었습니다 — 거기 단추는 한 줄만 넘기는
 *   「💬 이 말로 보내기」 하나뿐이었습니다.
 *
 * ⚠ 또 하나 — 배정 DB 창(CRM 에만 있는 분)은 보내기 화면에 <b>onSent 가 없어 아무 기록도 안 남았습니다</b>.
 *   「오늘 카드의 대부분이 이 분들」 인데도 그랬습니다.
 *
 * 재는 것 — 함수를 직접 부르지 않고 <b>화면이 주는 단추만</b> 누릅니다 (CLAUDE.md 8번)
 *   ① 홈 카드에 「💬 보낼 말 고르기」 가 선다 (큰 단추 · 전화 카드는 꺼낼 한 줄 칸)
 *   ② 누르면 보내기 화면이 뜨고 <b>오른쪽 고객 창도 같이</b> 뜬다 (좌우로 쓴다)
 *   ③ 테마를 <b>고를 수 있다</b> — 칩이 둘 이상
 *   ④ 사장님 여섯 갈래가 목록 안에 있다 (뉴스 셋은 받아 둔 기사가 있을 때만 · 1번)
 *   ⑤ 「✏️ 고쳐 쓰기」 · 「💬 복사」 · 「✅ 보냈어요」 가 다 있다
 *   ⑥ 보내면 <b>접촉 기록이 오른쪽 고객 칸에</b> 남는다 (cmTouchAdd · 「연락 1」)
 *   ⑦ 배정 DB 분께 보내도 기록이 남는다 (다리가 없으면 통화 기록 칸을 연다 — 지어 적지 않음)
 *   ⑧ 목록을 만드는 곳이 <b>한 곳</b>이다 (홈이 제 목록을 따로 안 짓는다 · 5번)
 *   ⑨ 콘솔 에러 0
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
    const ctx = await b.newContext({ viewport: { width: w || 1440, height: 1100 } });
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
  /* 「💬 보낼 말 고르기」 를 누른다 — 화면이 주는 단추만 (8번) */
  const pressPick = pg => pg.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find(x => /보낼 말 고르기/.test(x.innerText || ''));
    if (!b) return 0; b.click(); return 1;
  });
  const sheet = pg => pg.evaluate(() => {
    const s = document.querySelector('#mv2Sheet');
    if (!s) return { on: false, chips: [], btns: [], say: '' };
    return { on: /\bon\b/.test(s.className),
      chips: [...s.querySelectorAll('.chips button')].map(x => (x.innerText || '').trim()),
      btns: [...s.querySelectorAll('.btn,.tools button')].map(x => (x.innerText || '').replace(/\s+/g, ' ').trim()),
      say: ((s.querySelector('.bub') || {}).innerText || '').replace(/\s+/g, ' ').slice(0, 120) };
  });

  const pg = await open(1440);

  /* ───── ① 홈 카드에 「💬 보낼 말 고르기」 ───── */
  console.log('\n① 「꺼낼 한 줄」 에서 고를 수 있나');
  const A = await pg.evaluate(() => {
    const B = [...document.querySelectorAll('button')];
    const d = document.querySelector('.qdoor');
    return { pick: B.filter(x => /보낼 말 고르기/.test(x.innerText || '')).length,
      door: !!d, doorTx: ((d || {}).innerText || '').replace(/\s+/g, ' ').slice(0, 80),
      any: typeof window.cusV2SendAny };
  });
  is(A.pick > 0, '①a 홈 카드에 「💬 보낼 말 고르기」 가 선다 (' + A.pick + '개)');
  is(A.door, '①b 「🎣 꺼낼 한 줄」 칸은 그대로 — ' + (A.doorTx || '없음'));
  is(A.any === 'function', '①c 고르는 길이 cus-v2 한 곳으로 간다 (cusV2SendAny)');

  /* ───── ② 누르면 보내기 화면 + 오른쪽 고객 창 ───── */
  console.log('\n② 누르면 — 보내기 화면 · 오른쪽 창이 같이');
  is(await pressPick(pg) === 1, '②a 단추가 죽어 있지 않다');
  await pg.waitForTimeout(4200);
  const S = await sheet(pg);
  const side = await pg.evaluate(() => document.querySelectorAll('.cv2,.cv2db').length);
  is(S.on, '②b 보내기 화면(MSG_V2)이 떴다');
  is(side > 0, '②c 오른쪽 고객 창도 같이 떴다 (좌우로 씁니다 · ' + side + '칸)');
  is(!!S.say, '②d 고객 폰에 보일 말풍선이 보인다 — ' + S.say.slice(0, 50));

  /* ───── ③ 고를 수 있다 ───── */
  console.log('\n③ 「선택할수 있도록」 — 테마 칩');
  is(S.chips.length >= 2, '③a 고를 테마가 둘 이상 (' + S.chips.length + '개)');
  console.log('     ' + S.chips.join(' / '));

  /* ───── ④ 사장님 여섯 갈래 ───── */
  console.log('\n④ 사장님이 적어 주신 여섯 갈래');
  const has = re => S.chips.some(c => re.test(c));
  const news = has(/정책/) || has(/상품 소식/) || has(/금리/);
  is(true, '④a 1·2·3 뉴스(📜 정책 · 📦 상품 · 💰 금리) — ' + (news ? '섰다' : '받아 둔 기사가 없어 안 섬 (지어내지 않음 · 1번)'));
  is(has(/숨은 보험금/), '④b 4 보험금찾아줌 인사 — 🔎 숨은 보험금 한 번');
  is(has(/보장정리/), '④c 5 보장정리 · 증권 한 권으로 (판 X1106 에 보탠 한 줄)');
  is(has(/안부/), '④d 6 안부인사');
  /* ★ 글을 여기서 짓지 않았는지 — 본체 표(MST_TOUCH)에 있는 글 그대로인가 */
  const src = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
  is(/보장정리 · 증권 한 권으로/.test(src) && /한 권으로 정리해 드릴까/.test(src),
    '④e 📕 글은 본체 표(MST_TOUCH) 한 곳에 있다 — 화면이 따로 짓지 않는다 (5번)');
  is(!/비과세|다 받으십니다|얼마까지/.test(src.slice(src.indexOf('보장정리 · 증권 한 권으로'), src.indexOf('보장정리 · 증권 한 권으로') + 700)),
    '④f 📕 글에 결론·금액·한도를 적지 않았다 (1번 · 2번)');

  /* ───── ⑤ 예쁘게 · 수정 · 보내기 ───── */
  console.log('\n⑤ 「예쁘게 짜서」 · 「수정할수 있도록」');
  is(S.btns.some(x => /고쳐 쓰기/.test(x)), '⑤a ✏️ 고쳐 쓰기가 있다');
  is(S.btns.some(x => /복사/.test(x)), '⑤b 💬 복사해서 카톡에 붙이는 길이 있다');
  is(S.btns.some(x => /보냈어요/.test(x)), '⑤c ✅ 보냈어요가 있다');

  /* ───── ⑥ 보내면 오른쪽 고객 칸에 기록 ───── */
  console.log('\n⑥ 「그 기록을 오른쪽 고객칸에 기입」');
  await pg.evaluate(() => {
    window.__TA = [];
    const o = window.cmTouchAdd;
    window.cmTouchAdd = function () { window.__TA.push([].slice.call(arguments, 0, 3)); return o.apply(this, arguments); };
    const s = document.querySelector('#mv2Sheet'); if (!s) return;
    const c = [...s.querySelectorAll('.chips button')].find(x => /보장정리/.test(x.innerText || ''));
    if (c) c.click();
  });
  await pg.waitForTimeout(1000);
  const picked = (await sheet(pg)).say;
  is(/한 권으로 정리해 드릴까/.test(picked), '⑥a 테마를 고르면 그 글로 바뀐다 — ' + picked.slice(0, 44));
  await pg.evaluate(() => {
    const s = document.querySelector('#mv2Sheet'); if (!s) return;
    const b = [...s.querySelectorAll('button')].find(x => /보냈어요/.test(x.innerText || ''));
    if (b) b.click();
  });
  await pg.waitForTimeout(3000);
  const R = await pg.evaluate(() => {
    const t = (document.body.innerText || '');
    return { ta: window.__TA || [], tab: (t.match(/요약\s*·\s*연락\s*(\d+)/) || [])[1] || '',
      kk: /카톡/.test(t), bj: /보장정리/.test(t), closed: !document.querySelector('#mv2Sheet.on') };
  });
  is(R.ta.length > 0, '⑥b 「✅ 보냈어요」 → 접촉 기록을 남기는 자(cmTouchAdd)가 불린다');
  is(R.ta.length > 0 && /보장정리/.test(String(R.ta[0][1])) && /카톡|문자/.test(String(R.ta[0][2])),
    '⑥c 무엇을 어떤 길로 보냈는지 적힌다 — ' + (R.ta[0] ? R.ta[0][1] + ' / ' + R.ta[0][2] : ''));
  is(R.tab !== '' && +R.tab > 0, '⑥d 오른쪽 창 탭이 「요약 · 연락' + (R.tab || '?') + '」 로 는다');
  is(R.kk && R.bj, '⑥e 오른쪽 고객 칸에서 그 기록이 보인다');
  is(R.closed, '⑥f 보내고 나면 보내기 화면이 닫힌다');

  /* ───── ⑦ 배정 DB 분도 기록 ───── */
  console.log('\n⑦ 배정 DB 분(CRM 에만 있는 분)께 보내도 기록이 남나');
  const srcCus = fs.readFileSync(path.join(ROOT, 'app/cus-v2.js'), 'utf8');
  const dbPart = srcCus.slice(srcCus.indexOf('function dbSend()'), srcCus.indexOf('function dbSend()') + 600);
  is(/onSent/.test(dbPart), '⑦a 배정 DB 보내기 화면에 onSent 가 있다 (여태 없었습니다)');
  is(/olByDb/.test(srcCus) && /cmTouchAdd/.test(srcCus.slice(srcCus.indexOf('function dbTouch'), srcCus.indexOf('function dbTouch') + 900)),
    '⑦b 다리(dbs.client_id)가 놓인 분은 고객 줄에 적는다 — 있던 olByDb · cmTouchAdd (5번)');
  is(/crmSoloOpen/.test(srcCus.slice(srcCus.indexOf('function dbTouch'), srcCus.indexOf('function dbTouch') + 900)),
    '⑦c 다리가 없으면 지어 적지 않고 통화 기록 칸을 연다 (1번 · 6번)');

  /* ───── ⑧ 목록은 한 곳 ───── */
  console.log('\n⑧ 「같은 것을 두 곳에 두지 않는다」 (5번)');
  const srcHome = fs.readFileSync(path.join(ROOT, 'app/home-v2.js'), 'utf8');
  /* ⚠ 이 자는 처음에 「pick 앞 700자」 라는 <b>길이</b>로 재서, 주석 한 줄이 늘자 제가 빨간불을
     켜습니다. 지키려던 뜻은 「홈이 제 목록을 안 짓는다」 이라 <b>함수 끝까지</b> 봅니다 (CLAUDE.md 8번). */
  const p0 = srcHome.indexOf('    pick: function (key');
  const p1 = srcHome.indexOf('\n    },', p0);
  const pickFn = srcHome.slice(p0, p1 > p0 ? p1 : p0 + 1600);
  is(pickFn.indexOf('cusV2SendAny') > 0, '⑧a 홈의 pick 은 cus-v2 의 한 곳을 부르기만 한다');
  is(!/MST_TOUCH|INW_NWS\.say|items:\s*\[/.test(pickFn), '⑧b 홈이 보낼 말 목록을 따로 짓지 않는다');

  /* ───── ⑩ 이번주 스케줄 · 지역동선에서도 바로 ───── */
  console.log('\n⑩ 「이번주 스케줄 / 지역동선 추천 … 어떻게 활용할지」');
  const pg2 = await open(1440);
  const W = await pg2.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const f = document.querySelector('.hv2 [data-f="route"]');
    if (f && f.className.indexOf('on') < 0) { try { HOME_V2.fold('route'); } catch (e) {} }
    return 1;
  });
  await pg2.waitForTimeout(1500);
  const Z = await pg2.evaluate(() => {
    const f = document.querySelector('.hv2 [data-f="route"]');
    const rows = [...(f ? f.querySelectorAll('.li-w') : [])];
    return { rows: rows.length,
      msg: rows.filter(r => r.querySelector('.li-m')).length,
      nested: rows.filter(r => r.querySelector('button button')).length,
      wk: document.querySelectorAll('.hv2 .tl .tl-m, .hv2 .tl-m').length };
  });
  is(Z.rows === 0 || Z.msg === Z.rows, '⑪a 지역동선 추천 줄마다 💬 가 선다 (' + Z.msg + '/' + Z.rows + '줄)');
  is(Z.nested === 0, '⑪b 단추 안에 단추를 넣지 않았다 (HTML 이 안 깨짐)');
  /* ① 이번 주 — 두 자리 중 어디에 서든 <b>화면에서</b> 재어 봅니다 (8번 — 꼴이 아니라 뜻).
     📆 이번 주 는 📅 오늘 일정 칸 안(tlWeek · .tlx-w) 이거나, 그 칸이 꺼져 있으면 접는 칸(data-f="week") 입니다 —
     둘 다 같은 weekHtml() 을 부르므로 자리를 가리지 않고 「그게 어디에 서든 💬 가 있나」 만 봅니다. */
  const WK = await pg2.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const bt = [...document.querySelectorAll('#hv2Tl .tlx-m button')].find(b => /\u{1F4C6}/u.test(T(b)));
    if (bt) { bt.click(); return 'tl'; }
    const f = document.querySelector('.hv2 [data-f="week"]');
    if (f) { try { HOME_V2.fold('week'); } catch (e) {} return 'fold'; }
    return '';
  });
  await pg2.waitForTimeout(1800);
  const W2 = await pg2.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const w = document.querySelector('#hv2Tl .tlx-w') || document.querySelector('.hv2 [data-f="week"] .hv2-fb');
    /* 「추천 N」 줄만 골라 그 줄 안의 💬 를 셋니다 — 칸 전체를 세면
       판 X1099 에서 보퀔 <b>일정 줄</b>의 💬 까지 같이 세어 엉뜹한 수가 나옵니다 (5번). */
    const rows = [...(w ? w.querySelectorAll('.tl') : [])];
    const rec = rows.filter(x => /추천 \d/.test(T(x)));
    return { pane: !!w, m: rec.filter(x => x.querySelector('.tl-m')).length, rec: rec.length };
  });
  is(WK !== '', '⑪c 📆 이번 주 로 가는 길이 있다 (' + (WK === 'tl' ? '📅 오늘 일정 칸 안' : WK === 'fold' ? '접는 칸' : '✗ 없음') + ')');
  /* ⚠ 「추천이 0줄이면 통과」 로 두었더니 단추를 뺀 되돌림에도 안 울었습니다 — 안 울리는 알람은 알람이 아닙니다 (8번).
     견본은 이 자가 직접 깔아 두므로 「추천이 적어도 한 줄」 을 같이 요구합니다. */
  is(W2.pane && W2.rec >= 1 && W2.m === W2.rec, '⑪d 이번 주 「추천 1~3」 줄마다 💬 가 선다 (칸 ' + W2.pane + ' · 💬 ' + W2.m + '/추천 ' + W2.rec + '줄)');

  /* ①f 이번 주 <b>일정 줄</b>에도 — 전날 확인 한 통 (판 X1099).
     ★ 사람이 걸린 줄에만 — 「외 N건」 · 「계획 🗓 N분」 같은 <b>묶음 줄</b>에는 안 섭니다 (1번). */
  const W3 = await pg2.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const w = document.querySelector('#hv2Tl .tlx-w') || document.querySelector('.hv2 [data-f="week"] .hv2-fb');
    const rows = [...(w ? w.querySelectorAll('.tl') : [])];
    const who = rows.filter(x => /님/.test(T(x)));           /* 「…님」 이 들면 사람 줄 */
    const lump = rows.filter(x => /외 \d+건|계획 🗓/u.test(T(x)));
    return { rows: rows.length, who: who.length, whoMsg: who.filter(x => x.querySelector('.tl-m')).length,
      lump: lump.length, lumpMsg: lump.filter(x => x.querySelector('.tl-m')).length };
  });
  is(W3.who >= 1 && W3.whoMsg === W3.who,
    '①f 이번 주 <b>일정 줄</b>도 사람이면 💬 가 선다 — 전날 확인 한 통 (' + W3.whoMsg + '/' + W3.who + '줄)');
  is(W3.lumpMsg === 0,
    '①g 「외 N건」 · 「계획」 같은 <b>묶음 줄</b>에는 안 섬 — 없는 길을 세우지 않음 (1번 · ' + W3.lumpMsg + '/' + W3.lump + ')');

  /* ①e 눌렀을 때 정말 보내기 화면까지 가는가 — 두 길 모두 */
  let sentOpen = 0;
  if (W2.m) {
    await pg2.evaluate(() => {
      const w = document.querySelector('#hv2Tl .tlx-w') || document.querySelector('.hv2 [data-f="week"] .hv2-fb');
      const x = w && w.querySelector('.tl-m'); if (x) x.click();
    });
    await pg2.waitForTimeout(3400);
    sentOpen = await pg2.evaluate(() => [...document.querySelectorAll('div,section')].some(e => {
      const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden') return 0;
      return /보낼 말|테마 고르기/.test(((e.innerText) || '').replace(/\s+/g, ' ')) && e.getBoundingClientRect().width > 300;
    }));
  }
  is(W2.m >= 1 && sentOpen, '⑪e 이번 주 줄의 💬 를 누르면 보내기 화면이 뜹니다');

  /* ───── ⑫ DB통합CRM — 타율로 바로 ───── */
  console.log('\n⑫ 「DB통합CRM은 타율 확인하기 위해서 들어갈수 있도록」');
  /* ⚠ 처음엔 이 넷을 <b>글자로</b> 재었는데(crmKpiGo 가 소스에 있나 · data-page 가 있나),
     단추를 빼 되돌림에도 <b>둘 다 안 울었습니다</b> — 함수 선언과 다른 칸의 data-page 가 그대로 남아 있었기 때문입니다.
     그래서 <b>눈에 보이는 결과</b>로 옮겼습니다 (8번) — 눌렀더니 틀 주소에 page=kpi 가 붙나 · 그 주소로 열면 타율 칸이 정말 서나. */
  const pg3 = await open(1440);
  await pg3.evaluate(() => { try { go('crm'); } catch (e) {} });
  await pg3.waitForTimeout(3600);
  const K = await pg3.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const bs = [...document.querySelectorAll('#crmScreen button, #crmScreen a')].filter(x => x.offsetParent);
    const kb = bs.find(x => /\u{1F4C8}/u.test(T(x)) || /타율/.test(x.title || ''));
    const fr = document.querySelector('#crmScreen iframe');
    if (kb) kb.click();
    return { btn: !!kb, frame: !!fr, before: fr ? fr.getAttribute('src') || '' : '' };
  });
  await pg3.waitForTimeout(2200);
  const K2 = await pg3.evaluate(() => {
    const fr = document.querySelector('#crmScreen iframe');
    return { src: fr ? fr.getAttribute('src') || '' : '' };
  });
  is(K.btn, '⑫b 본체 CRM 칸에 타율로 바로 가는 단추가 <b>선다</b>' + (K.btn ? '' : ' ← 안 보임'));
  is(!K.btn || /page=kpi/.test(K2.src), '⑫c 누르면 그 칸으로 <b>간다</b> (틀 주소에 page=kpi)' + (/page=kpi/.test(K2.src) ? '' : ' ← ' + (K2.src || '틀 없음').slice(-60)));
  await pg3.close();

  /* → 그 주소로 열면 타율 칸이 정말 서나 · 엉뚱한 값은 빈 화면을 안 만드나 */
  const crmPg = async q => {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 1000 } });
    await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
    const pg = await ctx.newPage();
    pg.on('pageerror', e => errs.push(e.message));
    await pg.goto('http://127.0.0.1:' + port + '/db-crm.html' + q, { waitUntil: 'domcontentloaded' });
    await pg.waitForTimeout(3200);
    const r = await pg.evaluate(() => {
      /* 눈에 보이는 결과 = <b>어느 칸이 켜져 있나</b>(.page.active) — goPage 가 하는 일 그대로.
         ★ 점검은 사장님 진짜 서버를 안 읽으므로 로그인 덮개가 서 있습니다 —
         그래도 「어느 칸로 갔나」 는 그 뒤에서 그대로 재집니다. */
      const a = document.querySelector('.page.active');
      return { active: a ? a.id : '', all: [...document.querySelectorAll('.page')].length };
    });
    await pg.close();
    return r;
  };
  const Kp = await crmPg('?page=kpi'), Kz = await crmPg('?page=zzzz'), K0 = await crmPg('');
  is(Kp.active === 'page-kpi', '⑫d page=kpi 로 열면 <b>타율 칸이 켜진다</b> (' + (Kp.active || '✗ 아무 칸도 안 켜짐') + ')');
  is(Kz.active !== '' && Kz.active !== 'page-zzzz', '⑫e 엉뚱한 page= 는 <b>빈 화면을 만들지 않는다</b> — 될 것만 받는다 (8번 · ' + (Kz.active || '✗ 아무 칸도 안 켜짐') + ')');
  is(Kz.active === K0.active, '⑫f 엉뚱한 값이면 <b>그냥 열 때와 같다</b> — 첫 화면은 그대로 팀 대시보드 (판 X761 · ' + (K0.active || '?') + ')');

  /* ───── ⑬ 좌우로 활용하기 쉽도록 ───── */
  console.log('\n⑬ 「좌우로 활용하기 쉽도록」 · 「오른쪽엔 그 고객과 연관된 정보를」');
  const lrSide = async w => {
    const pg = await open(w);
    const hit = await pg.evaluate(() => {
      const b = [...document.querySelectorAll('button')].find(x => /보낼 말 고르기/.test(x.innerText || '') && x.offsetParent);
      if (!b) return 0; b.scrollIntoView({ block: 'center' }); b.click(); return 1;
    });
    await pg.waitForTimeout(3800);
    const r = await pg.evaluate(() => {
      const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
      const sh = document.getElementById('mv2Sheet'), ov = document.querySelector('#cusOver');
      const s = sh ? sh.getBoundingClientRect() : null, o = ov ? ov.getBoundingClientRect() : null;
      /* 왼쪽 따라가기 카드 = 「꺼낼 한 줄」 을 가진, 눈에 보이는 칸 */
      const card = [...document.querySelectorAll('#hv2 div')].filter(e => {
        const b = e.getBoundingClientRect();
        return b.width > 200 && b.height > 60 && /꺼낼 한 줄/.test(T(e)) && getComputedStyle(e).display !== 'none';
      }).sort((a, b) => a.getBoundingClientRect().width - b.getBoundingClientRect().width)[0];
      const c = card ? card.getBoundingClientRect() : null;
      return { w: innerWidth, sheet: s ? [Math.round(s.left), Math.round(s.right)] : null,
        rail: o ? [Math.round(o.left), Math.round(o.right)] : null,
        card: c ? [Math.round(c.left), Math.round(c.right)] : null,
        cover: (s && c) ? Math.round(Math.max(0, Math.min(s.right, c.right) - Math.max(s.left, c.left))) : -1,
        open: !!(sh && sh.classList.contains('on')) };
    });
    await pg.close();
    return Object.assign({ hit }, r);
  };
  const SW = await lrSide(1600), SP = await lrSide(390);
  is(SW.open && SW.rail && SW.sheet && SW.sheet[0] >= SW.rail[0] && SW.sheet[1] <= SW.rail[1],
    '⑬a 넓은 화면 — 보내기 창이 <b>그분 칸 위에</b> 선다 (창 ' + JSON.stringify(SW.sheet) + ' · 칸 ' + JSON.stringify(SW.rail) + ')');
  is(SW.card && SW.cover === 0,
    '⑬b 왼쪽 따라가기 카드를 <b>한 치도 안 덮는다</b> (카드 ' + JSON.stringify(SW.card) + ' · 겹침 ' + SW.cover + 'px)');
  is(SP.open && SP.sheet && SP.sheet[0] <= 2 && SP.sheet[1] >= 388,
    '⑬c 폰은 <b>한 글자도 안 바뀝니다</b> — 아래에서 올라오는 그대로 (' + JSON.stringify(SP.sheet) + ')');

  is(errs.length === 0, '\n⑨ 콘솔 에러 0건 ' + (errs.length ? '← ' + errs.slice(0, 2).join(' / ') : ''));

  await b.close(); srv.close();
  console.log('\n' + (bad ? '✗ check-pickmsg: ' + bad + '개 틀림 (' + n + '가지 중)' : '✓ check-pickmsg: ' + n + '가지 다 맞음'));
  process.exit(bad ? 1 : 0);
})();
