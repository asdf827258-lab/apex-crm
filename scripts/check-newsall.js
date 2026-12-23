/* ══ 📰 뉴스 — 어디서 열어도 ⭐ 추천 먼저 · 그다음 상황 보고 고르기 (판 X1030) ══════════════════════
 *
 * 사장님 말씀 (2026-12-17)
 *  「근데 뉴스를 정책상품뉴스/상품전략기/등 내가 다른데서도 요청했는데, 그거 부터 확인해봐.
 *   그 부분의 뉴스만들기와 추천을 띄우고, 상황에맞는 다른 뉴스 전달할것들도 선택할 수 있도록」  → 목각 docs/mokgak/뉴스_한곳에서_추천.html 승인
 *
 * 무엇을 지키나 (눈에 보이는 결과로 — CLAUDE.md 8번)
 *  ① 여섯 자리(정책·상품 뉴스 · 고객에게 전할 뉴스 · 상품전략기 · 오늘 600클럽 · 오늘 고객 카드 · 고객 한 장)가 다 같은 ⭐ 창을 연다
 *  ② 갈래 넷(📦 상품 · 📜 정책 · 💰 금리 · 🌐 오늘) · 고객 없이 열면 ⭐ 는 기사 — 오늘 화면 한 줄과 같은 답 (5번)
 *  ③ 📍 상황 칩(고객 「지금 상황」 이름 그대로) → 그 상황에 맞는 상품 · 기사만 · 안 맞는 것은 안 섞음
 *  ④ 이분께 열면 그분 상황이 ⭐ 를 정하고, 한 장 창에 「📌 ○○님께 보냈어요」 한 번에
 *  ⑤ 이분께 이미 보낸 주제는 밀림 ⑥ 상황을 모르면 짐작해 붙이지 않음 (1번) · 서버 안 부름 (7번)
 */
'use strict';
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = path.join(__dirname, '..'), PORT = 9641;
const MIME = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
const srv = http.createServer((rq, rs) => {
  const p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]); let f = path.join(ROOT, p);
  if (!fs.existsSync(f)) { const g = path.join(ROOT, 'app', p); if (fs.existsSync(g)) f = g; }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(rs);
});
const PF = fs.readFileSync(path.join(ROOT, 'scripts/check-phonefit.js'), 'utf8');
const a0 = PF.indexOf('const SEED'), q0 = PF.indexOf('`', a0), e0 = PF.indexOf('`;', q0 + 1), SEED = PF.slice(q0 + 1, e0);
/* 견본 기사 — 제목 · 언론사는 2026-12-17 앱이 받아 둔 기사 꼴 그대로 (본문 없음) */
const NL = [
  { t: '[자산관리와 절세] 비과세 ISA 열린다, 계좌 두 개로 나눠 담아라', u: 'https://example.com/a', s: '뷰어스', d: 'Thu, 17 Dec 2026 01:00:00 GMT', cats: ['tax', 'econ', 'save'] },
  { t: 'ECB, 정책금리 인상…예금금리 연 2.75%', u: 'https://example.com/b', s: '한국경제', d: 'Thu, 17 Dec 2026 02:00:00 GMT', cats: ['econ', 'save'] },
  { t: 'ECB 올해 세 번째 금리 인상…예금금리 연 2.75％', u: 'https://example.com/c', s: 'SBS 뉴스', d: 'Thu, 17 Dec 2026 02:10:00 GMT', cats: ['econ', 'save'] },
  { t: '생명·손해보험협회, 보험범죄방지 기여자 124명 시상', u: 'https://example.com/d', s: '보험신문', d: '', cats: ['ins'] },
  { t: '소상공인 정책자금 내년 1월 접수 시작', u: 'https://example.com/e', s: '연합뉴스', d: 'Wed, 16 Dec 2026 05:00:00 GMT', cats: ['fund'] }
];
let fail = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) fail++; };

const HV = fs.readFileSync(path.join(ROOT, 'app/home-v2.js'), 'utf8'), CV = fs.readFileSync(path.join(ROOT, 'app/cus-v2.js'), 'utf8');

(async () => {
  await new Promise((r) => srv.listen(PORT, r));
  const br = await chromium.launch();
  const ctx = await br.newContext({ viewport: { width: 390, height: 844 }, timezoneId: 'Asia/Seoul' });
  await ctx.addInitScript(() => { try { localStorage.setItem('apex_home_v2', '1'); } catch (e) {} });
  await ctx.route('**://**', (r) => r.request().url().indexOf('127.0.0.1:' + PORT) >= 0 ? r.continue() : r.abort());
  const pg = await ctx.newPage(); await pg.clock.setFixedTime(new Date('2026-12-17T21:30:00+09:00'));
  const errs = []; pg.on('pageerror', (e) => errs.push(String(e && e.message || e)));
  await pg.goto('http://127.0.0.1:' + PORT + '/app/index.html', { waitUntil: 'domcontentloaded' }); await pg.waitForTimeout(3000);

  const R = await pg.evaluate(async (a) => {
    (0, eval)(a.seed);
    const w = (ms) => new Promise((r) => setTimeout(r, ms)), o = {};
    o.pulled = 0; window.nlPull = function (cb) { o.pulled++; if (cb) cb(); };
    localStorage.setItem('apex_newslive', JSON.stringify({ items: a.nl, at: '2026-12-17T09:00:00Z', got: a.nl.length, drop: 0 }));
    try { NLIVE.items = a.nl.slice(); } catch (e) {}
    const box = () => document.getElementById('inwNws'), ls = () => (box() ? box().querySelector('.ls').innerText : '');
    /* ① 문 — 여섯 자리가 다 같은 창 */
    go('biz_news'); await w(1200);
    o.bizDoor = !!document.getElementById('inwNwsDoor');
    o.bizWeek = /이번 주 보낼 한 장 3개/.test((document.getElementById('inwPolBtn') || {}).innerText || '');
    go('news_live'); await w(1000); o.liveDoor = !!document.getElementById('inwNwsDoor');
    o.insDoor = !!document.querySelector('#insightScreen button[onclick="inwNwsOpen(\'prod\')"]');
    o.who = window.INW_NWS.who('c1');
    /* ② 고객 없이 — 갈래 넷 · ⭐ 는 기사에서 · 오늘 화면 한 줄과 같은 답 */
    window.inwNwsOpen(); await w(900);
    o.tabs = Array.from(box().querySelectorAll('.chips button')).map((b) => b.innerText);
    o.cares = Array.from(box().querySelectorAll('.cares button')).map((b) => b.innerText);
    o.careList = (window.CM_CARE || []).filter(Boolean);
    const B0 = window.INW_API.nwsBuild({ D: window.INW_PRODUCTS });
    o.rec0 = B0.rec ? { tab: B0.rec.tab, title: B0.rec.title } : null;
    o.recBox = box().querySelector('.rec') ? box().querySelector('.rec').innerText : '';
    o.line = window.INW_NWS.line();
    window.inwNwsTab('prod'); await w(300); o.prod = ls();
    o.prodWeek = Array.from(box().querySelectorAll('.ls .it')).slice(0, 3).map((b) => b.innerText).join(' | ');
    o.prodAll = !!box().querySelector('[onclick="inwNwsProd()"]');
    window.inwNwsTab('today'); await w(200); o.nw1 = !!box().querySelector('[onclick="inwNwsNw1()"]');
    /* ③ 상황 칩 — 네 갈래를 가로질러 그 상황에 맞는 것만 */
    window.inwNwsCare('개업 · 사업'); await w(200); o.bizCare = ls();
    o.bizItems = Array.from(box().querySelectorAll('.ls .it small')).map((x) => x.innerText);
    window.inwNwsCare('출산 · 육아'); await w(200); o.kidItems = Array.from(box().querySelectorAll('.ls .it small')).map((x) => x.innerText);
    window.inwNwsCare('결혼 준비'); await w(200); o.wed = ls();
    window.inwNwsRec(); await w(1200); o.sheet0 = (document.getElementById('inwSent') || {}).innerText || '';
    window.inwLongClose && window.inwLongClose();
    /* ④ 이분께 — 지금 상황 「부모님 일」 */
    const realOf = window.cmOf, realMeta = window.cmMetaOf;
    window.cmOf = function (id) { var m = realOf ? realOf(id) : {}; m = Object.assign({}, m); m.care = id === 'c1' ? '부모님 일' : ''; return m; };
    window.inwNwsOpen('', 'c1'); await w(500);
    o.hd1 = box().querySelector('.hd b').innerText; o.sit1 = (box().querySelector('.sit') || {}).innerText || '';
    o.rec1 = box().querySelector('.rec').innerText;
    const B1 = window.INW_API.nwsBuild({ cid: 'c1', D: window.INW_PRODUCTS });
    o.r1 = B1.rec ? { tab: B1.rec.tab, cat: B1.rec.cat, topic: B1.rec.topic, sc: B1.rec.sc, why: B1.rec.why.join(' · ') } : null; o.r1p = B1.prod.slice(0,3).map(x=>x.cat+':'+x.sc+':'+x.why.join('/'));
    window.inwNwsRec(); await w(1500);
    o.sheet1 = (document.getElementById('inwSent') || {}).innerText || '';
    o.whoBtn = Array.from(document.querySelectorAll('#inwSent button')).map((b) => b.getAttribute('onclick') || '').join(' ');
    window.inwLongClose && window.inwLongClose();
    /* ⑤ 이분께 이미 보낸 주제는 밀린다 */
    window.cmMetaOf = function (id, d) { if (id === 'c1') return { touch: [{ at: '2026-12-10', how: '카톡', note: '📣 한 장 — 「간병·치매」 고객 소식 보냄 · ⚡ 짧게' }] }; return realMeta ? realMeta(id, d) : d; };
    const B2 = window.INW_API.nwsBuild({ cid: 'c1', D: window.INW_PRODUCTS });
    o.r2 = B2.rec ? { topic: B2.rec.topic, why: B2.rec.why.join(' · ') } : null;
    const cg = B2.prod.filter((x) => x.cat === '간병·치매')[0]; o.cgWhy = cg ? cg.why.join(' · ') : '';
    window.cmMetaOf = realMeta;
    /* ⑥ 상황을 모르는 분 — 짐작 안 함 */
    window.inwNwsOpen('', 'c2'); await w(400);
    o.sit2 = (box().querySelector('.sit') || {}).innerText || ''; o.rec2 = box().querySelector('.rec').innerText;
    window.inwNwsClose(); window.cmOf = realOf;
    o.pulledAll = o.pulled;
    return o;
  }, { seed: SEED, nl: NL });

  console.log('\n① 여섯 자리 — 같은 ⭐ 창');
  is(R.bizDoor && R.liveDoor, '정책·상품 뉴스 · 고객에게 전할 뉴스 맨 위 ⭐ 문');
  is(R.insDoor, '🧭 상품전략기 떠 있는 단추 줄에 「⭐ 보낼 뉴스」 — 📦 상품 갈래로 엶');
  is(/inwNwsOpen\(''\s*,\s*'c1'\)/.test(R.who) && /이분께 보낼 뉴스/.test(R.who), '오늘 고객 카드 · 고객 한 장 「📰 이분께 보낼 뉴스」 → 이분께 맞춘 창');
  is(/g\.INW_NWS\.who\(id\)/.test(HV) && (function (f) { return f.indexOf('g.INW_NWS.who(id)') > 0 && f.indexOf('g.INW_NWS.who(id)') < f.indexOf('g.ccNewsIdx('); })(HV.slice(HV.indexOf('function newsHtml'), HV.indexOf('function newsHtml') + 1200)) && /g\.INW_NWS\.line\(\)/.test(HV), '🏠 오늘 — 600클럽 카드 ⭐ 한 줄 · 고객 카드 📰 는 복사 대신 ⭐ 창(고르는 자 ccNewsIdx 를 따로 안 씀)');
  is(/INW_NWS\.who\(c\.id, 'nwsw'\)/.test(CV), '👤 고객 한 장 — 이분 자세히 맨 위 「📰 이분께 보낼 뉴스」');
  is(!R.bizWeek && /🗓 이번 주 3개/.test(R.prod), '🗓 이번 주 3개 — 정책·상품 칸에서 빠지고 ⭐ 창 📦 상품 안으로(문 하나)');

  console.log('\n② 갈래 넷 · ⭐ 하나');
  is(R.tabs.length === 4 && /📦 상품/.test(R.tabs[0]) && /📜 정책/.test(R.tabs[1]) && /💰 금리/.test(R.tabs[2]) && /🌐 오늘/.test(R.tabs[3]), '갈래 넷 — ' + R.tabs.join(' / '));
  is(R.rec0 && R.rec0.tab !== 'prod' && R.recBox.indexOf(R.rec0.title) >= 0, '고객 없이 열면 ⭐ 는 기사에서 (' + (R.rec0 && R.rec0.title) + ')');
  is(R.rec0 && R.line.indexOf(R.rec0.title.slice(0, 12)) >= 0 && /⭐ 오늘 보낼 뉴스/.test(R.line), '오늘 화면 ⭐ 한 줄 = 창의 ⭐ 와 같은 기사 (5번 — 두 답 없음)');
  is((R.prodWeek.match(/🗓|🆕 이번 달 새로|📅 약관|🔁/g) || []).length >= 3 && R.prodAll, '📦 상품 — 이번 주 3개가 맨 위 · 「상품 n개 전부 보기」 길');
  is(R.nw1, '🌐 오늘 갈래 맨 아래 「🖼 오늘의 뉴스 한 장」 (⚙ 안에 숨어 있던 것)');

  console.log('\n③ 📍 상황으로 고르기');
  is(R.cares.length === 9 && R.cares.join() === R.careList.join(), '상황 칩 아홉 — 고객 「지금 상황」 이름 그대로 (' + R.cares.join(' · ') + ')');
  is(/정책자금/.test(R.bizCare) && R.bizItems.length > 1 && R.bizItems.every((t) => /운전자·상해/.test(t) || /연합뉴스/.test(t)), '「개업 · 사업」 → 운전자·상해 상품 + 소상공인 정책자금 기사만');
  is(R.kidItems.length > 0 && R.kidItems.every((t) => /어린이·태아/.test(t)), '「출산 · 육아」 → 어린이·태아 상품만 (맞는 기사 없음)');
  is(!/ECB|ISA|보험범죄/.test(R.wed), '「결혼 준비」 → 맞지 않는 기사는 안 섞음');
  is(!/님께 보냈어요/.test(R.sheet0), '고객 없이 연 한 장엔 「○○님께 보냈어요」 단추 없음');

  console.log('\n④ 이분께 — 지금 상황 「부모님 일」');
  is(/님께 보낼 뉴스/.test(R.hd1) && /부모님 일/.test(R.sit1), '머리 「○○님께 보낼 뉴스」 · 📍 지금 상황 부모님 일');
  is(R.r1 && R.r1.tab === 'prod' && R.r1.cat === '간병·치매' && /상황 「부모님 일」 과 맞음/.test(R.rec1) && /이분께 아직 안 보낸 주제/.test(R.rec1), '⭐ 이분께 = 간병·치매 상품 · 💡 상황과 맞음 · 아직 안 보낸 주제');
  is(/님께 보냈어요/.test(R.sheet1) && /inwWhoGo\('c1'\)/.test(R.whoBtn), '한 장 창에 「📌 ○○님께 보냈어요」 한 번에 (보낸 기록 · 3일 뒤 한 번 더 · 600클럽 TA 길 그대로)');

  console.log('\n⑤ 이분께 이미 보낸 주제');
  is(R.r2 && R.r2.topic !== '간병·치매' && /이분께 「간병·치매」 이미 보냄/.test(R.cgWhy), '「간병·치매」 를 이분께 보냈으면 ⭐ 가 다른 것으로 (' + (R.r2 && R.r2.topic) + ')');

  console.log('\n⑥ 짐작하지 않기 · 서버');
  is(/몰라요/.test(R.sit2) && !/상황 「/.test(R.rec2), '상황을 모르는 분 — 「몰라요」 · ⭐ 까닭에 상황을 지어 붙이지 않음 (1번)');
  is(R.pulledAll === 0, '받아 둔 뉴스가 있으면 서버를 안 부름 (7번 · ' + R.pulledAll + '번)');
  is(!errs.length, '화면 오류 없음' + (errs.length ? ' — ' + errs.slice(0, 2).join(' | ') : ''));
  await br.close(); srv.close();
  if (fail) { console.log('\n❌ 뉴스 한 곳 점검 — ' + fail + '개 어긋남'); process.exit(1); }
  console.log('\n✅ 뉴스 한 곳 점검 통과 — 여섯 자리 같은 ⭐ 창 · 갈래 넷 · 상황으로 고르기 · 이분께');
})().catch((e) => { console.error(e); process.exit(1); });
