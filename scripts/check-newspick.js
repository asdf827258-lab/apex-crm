/* ══ 📰 고객에게 보낼 뉴스 — ⭐ 추천 먼저 · 그다음 고르기 · 카톡 문구 셋 (판 X1026) ══════════════════════
 *
 * 사장님 말씀 (2026-12-17)
 *  「뉴스 고객에게 보내는건 정책상품 뉴스, 금리 좋은 뉴스. 오늘의 뉴스 / 이미지 + 카톡 문구까지 맞추어서 정리하고
 *   내가 어떤 글을 선택할수 있도록 글과 이미지에 대한 메뉴를 만들어서 선택해서 보낼수 있도록해」
 *  「고객들을 터치하는데 있어서 고민 하지 않도록 먼저 추천 띄우고 그 다음에 고를수 있도록 하자!
 *   상품전략기에 뉴스부터 정책상품 뉴스까지 다 만들 수 있으니까」
 *
 * 무엇을 지키나 (눈에 보이는 결과로 잽니다 — CLAUDE.md 8번)
 *  ① 📰 고객에게 전할 뉴스 · 정책·상품 뉴스 두 화면 맨 위에 「⭐ 오늘 보낼 뉴스 추천」 문이 서고, 누르면 창이 열린다
 *  ② 창 맨 위는 ⭐ 추천 한 건 — 까닭(💡)을 말한다 · 그 아래 갈래 셋(정책·상품 · 금리 · 오늘의 뉴스)
 *  ③ 같은 일을 여러 언론사가 쓴 것은 한 줄 (「같은 일 n곳」) · 날짜를 못 읽은 기사는 날짜를 안 적는다 (9번)
 *  ④ 이번 주 이미 보낸 주제는 추천에서 밀린다
 *  ⑤ 추천 → 📜 한 장 창이 열리고, 💬 카톡 문구 셋(짧게 · 물어보며 · 만나자고)을 고르고 고칠 수 있다
 *  ⑥ 문구는 「고객님」 · 묻는 말 · 숫자 없음 · 결론(「비과세입니다」 · 「받으실 수 있」) 없음
 *  ⑦ 「카톡으로 보내기」 를 누르면 고른 문구도 복사된다
 *  ⑧ 정책·상품 갈래에서 상품전략기 상품 · 오늘의 카드뉴스로 가는 길이 있다
 *  ⑨ 받아 둔 뉴스가 없을 때만 한 번 모은다 (7번 — 서버를 되풀이해 부르지 않음)
 */
'use strict';
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = path.join(__dirname, '..'), PORT = 8913;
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
    /* ⑨ 비어 있을 때 — 한 번 모은다 */
    localStorage.removeItem('apex_newslive'); try { NLIVE.items = []; } catch (e) {}
    window.inwNwsOpen(); await w(300); o.pullEmpty = o.pulled; window.inwNwsClose();
    localStorage.setItem('apex_newslive', JSON.stringify({ items: a.nl, at: '2026-12-17T09:00:00Z', got: a.nl.length, drop: 0 }));
    try { NLIVE.items = a.nl.slice(); } catch (e) {}
    /* ① 문 둘 */
    go('news_live'); await w(1000); o.door1 = !!document.getElementById('inwNwsDoor');
    go('biz_news'); await w(1200); o.door2 = !!document.getElementById('inwNwsDoor');
    const d = document.getElementById('inwNwsDoor'); o.pull0 = o.pulled; if (d) d.click(); await w(500);
    o.pullFull = o.pulled - o.pull0;
    const B = document.getElementById('inwNws'); o.box = B ? B.innerText : '';
    const rec = B && B.querySelector('.rec'); o.rec = rec ? rec.innerText : '';
    o.recTop = !!(rec && B.querySelector('.chips') && (rec.compareDocumentPosition(B.querySelector('.chips')) & 4));
    o.tabs = B ? Array.from(B.querySelectorAll('.chips button')).map((b) => b.innerText) : [];
    window.inwNwsTab('rate'); await w(200); o.rate = document.getElementById('inwNws').querySelector('.ls').innerText;
    window.inwNwsTab('today'); await w(200); o.today = document.getElementById('inwNws').querySelector('.ls').innerText;
    window.inwNwsTab('pol'); await w(200); o.pol = document.getElementById('inwNws').querySelector('.ls').innerText;
    window.inwNwsTab('prod'); await w(200); o.polProd = !!document.querySelector('#inwNws [onclick="inwNwsProd()"]');   /* 판 X1027 — 상품전략기 길은 📦 상품 갈래로 옮김 */
    /* ④ 이번 주 이미 보낸 주제는 밀린다 — 보낸 기록 셈(sentStats)을 「ISA 보냄」 으로 바꿔 봄 */
    return o;
  }, { seed: SEED, nl: NL });

  console.log('\n① 문 · ② ⭐ 추천 먼저');
  is(R.door1 && R.door2, '📰 고객에게 전할 뉴스 · 정책·상품 뉴스 맨 위에 「⭐ 오늘 보낼 뉴스 추천」 문');
  is(/⭐ 오늘은 이걸 보내 보세요/.test(R.rec) && /ISA/.test(R.rec) && /💡 .*오늘 나온 기사/.test(R.rec), '창 맨 위 ⭐ 추천 한 건 + 💡 까닭 (오늘 나온 반가운 ISA 기사가 1등)');
  is(R.recTop, '⭐ 추천이 갈래 고르기보다 위');
  is(R.tabs.length === 4 && /상품/.test(R.tabs[0]) && /정책/.test(R.tabs[1]) && /금리/.test(R.tabs[2]) && /오늘/.test(R.tabs[3]), '갈래 넷 — 📦 상품 · 📜 정책 · 💰 금리 · 🌐 오늘 (판 X1027 · ' + R.tabs.join(' / ') + ')');

  console.log('\n③ 같은 일 한 줄 · 날짜 지어내지 않기 · 갈래 나누기');
  is(/같은 일 2곳/.test(R.rate) && (R.rate.match(/ECB/g) || []).length === 1, 'ECB 기사 둘(한국경제 · SBS) → 한 줄 「같은 일 2곳」');
  is(/ISA/.test(R.rate) && !/보험범죄/.test(R.rate), '💰 금리 = 금리 · 예금 · ISA 기사');
  is(/보험범죄/.test(R.today) && /보험신문(?! ·)/.test(R.today) && !/보험신문 · \d/.test(R.today), '🌐 오늘의 뉴스 — 날짜를 못 읽은 기사는 날짜 칸을 비움 (9번)');
  is(/정책자금/.test(R.pol) && R.polProd, '📜 정책 — 정책 기사 · 📦 상품 갈래에 상품전략기 상품 전부 보기 길 (⑧)');

  console.log('\n⑨ 서버를 아낀다');
  is(R.pullEmpty === 1 && R.pullFull === 0, '받아 둔 뉴스가 없을 때만 한 번 모은다 (빈 때 ' + R.pullEmpty + '번 · 있을 때 ' + R.pullFull + '번)');

  /* ④ 이번 주 보낸 주제는 밀린다 */
  const R4 = await pg.evaluate(() => {
    const A = window.INW_API.nwsBuild(), B = window.INW_API.nwsBuild({ sent: { ISA: 1 } });
    const isa = B.rate.filter((x) => /ISA/.test(x.title))[0];
    return { a: A.rec && A.rec.topic, b: B.rec && B.rec.topic, why: isa ? isa.why.join(' · ') : '' };
  });
  console.log('\n④ 이번 주 이미 보낸 주제');
  is(R4.a === 'ISA' && R4.b !== 'ISA' && /이번 주 「ISA」 이미 보냄/.test(R4.why), '「ISA」 를 이번 주 보냈으면 ⭐ 추천이 다른 주제로 (' + R4.a + ' → ' + R4.b + ') · 까닭에 「이미 보냄」');

  /* ⑤ ⑥ ⑦ 추천 → 한 장 창 · 문구 셋 */
  const R5 = await pg.evaluate(async () => {
    const w = (ms) => new Promise((r) => setTimeout(r, ms)), o = {};
    window.inwNwsOpen(); await w(300); window.inwNwsRec(); await w(1500);
    o.long = !!document.getElementById('inwLong'); o.nwsGone = !document.getElementById('inwNws');
    const m = document.getElementById('inwMsg'); o.tones = m ? Array.from(m.querySelectorAll('.len button')).map((b) => b.innerText.replace(/\s+/g, ' ')) : [];
    o.ask = (document.getElementById('inwMsgT') || {}).value || '';
    window.inwMsgTone('short'); await w(100); o.short = (document.getElementById('inwMsgT') || {}).value || ''; o.saved = localStorage.getItem('apex_inw_tone');
    window.inwMsgTone('meet'); await w(100); o.meet = (document.getElementById('inwMsgT') || {}).value || '';
    window.inwMsgEdit('고객님, 고친 문구예요?'); o.copied = '';
    try { Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: (t) => { o.copied = t; return Promise.resolve(); } } }); } catch (e) {}
    try { Object.defineProperty(navigator, 'share', { configurable: true, value: () => Promise.resolve() }); } catch (e) {}
    window.inwLongShare(); await w(300);
    o.img = !!document.querySelector('#inwLong img.pv');
    return o;
  });
  console.log('\n⑤ ⑥ ⑦ 한 장 창 · 💬 카톡 문구');
  is(R5.long && R5.nwsGone && R5.img, '⭐ 추천 → 📜 한 장 창(그림 · 저장 · 카톡 · 보낸 분 적기) 그대로 열림');
  is(R5.tones.length === 3 && /짧게/.test(R5.tones[0]) && /물어보며/.test(R5.tones[1]) && /만나자고/.test(R5.tones[2]), '문구 셋 — 짧게 · 물어보며 · 만나자고');
  const T = [R5.ask, R5.short, R5.meet];
  is(T.every((t) => /^고객님/.test(t) && /「ISA」/.test(t)), '셋 다 「고객님」 으로 시작 · 주제 「ISA」 (고객 이름 없음 — 3번)');
  is(T.every((t) => /\?/.test(t) || /보세요/.test(t)) && /\?/.test(R5.ask) && /\?/.test(R5.meet), '묻는 말이 섞임 (사람처럼 · 다정하게)');
  is(T.every((t) => !/\d/.test(t) && !/비과세입니다|받으실 수 있|가입하세요|무조건|확정/.test(t)), '숫자 · 결론 · 권유 말 없음 (1번 · 2번)');
  is(R5.saved === 'short', '고른 말투를 이 기기에 기억');
  is(R5.copied === '고객님, 고친 문구예요?', '「카톡으로 보내기」 → 고친 문구가 같이 복사됨 (⑦)');

  is(!errs.length, '화면 오류 없음' + (errs.length ? ' — ' + errs.slice(0, 2).join(' | ') : ''));
  await br.close(); srv.close();
  if (fail) { console.log('\n❌ 고객에게 보낼 뉴스 점검 — ' + fail + '개 어긋남'); process.exit(1); }
  console.log('\n✅ 고객에게 보낼 뉴스 점검 통과 — ⭐ 추천 먼저 · 갈래 셋 · 문구 셋');
})().catch((e) => { console.error(e); process.exit(1); });
