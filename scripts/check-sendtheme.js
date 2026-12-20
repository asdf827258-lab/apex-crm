/* ══════════════════════════════════════════════════════════════════
   check-sendtheme.js — 💬 <b>보낼 말을 테마로 고른다</b> (판 X1060)

   사장님 말씀 (2026-12-19) — 「근데 카톡이 상품전략기 말만 있고 상품정책뉴스나, 4년분급 관리 등
   여러가지 테마로 선택할수 있도록 하기로 했잖아」.

   ── 이 자가 보는 것 (눈에 보이는 결과로 잽니다 · 8번) ───────────────
   [1] 고객 창 「💬 보낼 말」 — ⭐ 추천이 맨 앞 · 「테마 N개」 가 적힌다
   [2] 보내기 화면 칩에 테마가 선다 — 📆 4년 관리 · 📜 정책 뉴스 · 💰 금리 뉴스 · 안부 · TA
   [3] 뉴스 테마 글 = 기사 제목 · 언론사 · 주소를 그대로 붙인다(9번) · 결론(「비과세입니다」)을 말하지 않는다
   [4] 4년 관리 테마 글 = 그 달 마디 글(mstSay) 그대로 — 따로 지어 쓰지 않는다
   [5] ★ 원본이 비면 테마가 안 선다 — 받아 둔 기사 0건이면 뉴스 칩 0 · 계약일이 없으면 4년 관리 칩 0 (1번)
   [6] 「✅ 보냈어요」 를 누르면 접촉 기록에 어느 테마인지 적힌다(뉴스 · 4년 관리)
   [7] 배정 DB 창에도 뉴스 테마가 선다
   [8] 뉴스 테마를 만드는 자리는 서버를 안 부른다(7번) · 조용히 터진 곳 0
   ★ 견본 이름은 홍길동 식구 · 견본 기사는 「견본일보」 (실제 기사로 보이지 않게).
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
/* 눈금 — 늘면 빨간불, 줄이면 같이 내립니다 (0-1번) */

const SEED = () => {
  document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide').forEach(x => x.remove());
  ['osLoadProfile', 'osProfileApply', 'osShowLoginGate', 'arLoad', 'osLoadClients', 'chkLoad']
    .forEach(k => { window[k] = function () {}; });
  window.setupDone = () => true; window.setupCanRun = () => true; window.setupShow = () => false;
  window.osTabAllowed = () => true; window.cmLoadAll = function (cb) { if (cb) cb(); };
  window.__T = ''; window.toast = function (m) { window.__T = String(m); };
  OS.session = { user: { id: 'me' } };
  OS.profile = { id: 'me', user_id: 'me', name: '홍판서', role: 'member', user_role: 'member', team: 'A', active: true };
  window.osClient = function () {
    const mk = function () {
      const a = {};
      ['order', 'limit', 'in', 'is', 'neq', 'not', 'gte', 'lte', 'single', 'range', 'or', 'filter', 'select', 'eq', 'insert', 'upsert', 'delete', 'update']
        .forEach(k => { a[k] = function () { return a; }; });
      a.then = function (f, g) { return Promise.resolve({ data: [], error: null }).then(f, g); };
      return a;
    };
    return { from: () => mk(), rpc: () => Promise.resolve({ data: null, error: null }),
             storage: { from: () => ({ upload: () => Promise.resolve({}), remove: () => Promise.resolve({}) }) } };
  };
  CM.loaded = true;
  CM.meta = { c1: { touch: [{ at: '2026-12-02', how: '전화', note: '보장분석 자료 받기로' }, { at: '2026-11-28', how: '전화', note: '부재' }] } };
  OSC.loaded = true;
  OSC.list = [{ id: 'c1', advisor_id: 'me', name_masked: '홍*동', consent_status: 'none', created_at: '2026-09-03' }];
  AR.loaded = true; AR.calls = []; AR.noLink = false;
  AR.cliRows = [{ id: 'c1', who: 'me', nm: '홍*동' }];
  AR.db = [];
  go('home');
};
const NEWS = [
  { t: '청년 정책 지원금 신청 시작', u: 'https://example.com/n1', s: '견본일보', d: '2026-12-19', cats: ['help'] },
  { t: '예금 금리 올린 은행 늘었다', u: 'https://example.com/n2', s: '견본경제', d: '2026-12-19', cats: ['save'] }
];
(async () => {
  await new Promise(r => srv.listen(0, r));
  const port = srv.address().port;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(() => { try { localStorage.setItem('apex_cus_v2', '1'); } catch (e) {} });
  await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await p.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2600);
  await p.evaluate(SEED);
  await p.waitForTimeout(300);
  const openC = async (news, cd) => {
    await p.evaluate(([N, cd]) => {
      try { cusOverClose(); } catch (e) {} try { MSG_V2.close(); } catch (e) {}
      NLIVE.items = N; try { localStorage.removeItem(nlKey()); } catch (e) {}
      cmOf('c1').cd = cd;
      cusGo({ cli: 'c1' });
    }, [news, cd]);
    await p.waitForTimeout(900);
  };
  const sheet = async () => {
    await p.evaluate(() => { const k = document.querySelector('#cv2Send .kk'); if (k) k.click(); });
    await p.waitForTimeout(500);
    return p.evaluate(() => { const s = document.querySelector('#mv2Sheet');
      return s ? { open: s.classList.contains('on'), chips: [...s.querySelectorAll('.chips button')].map(x => x.textContent.trim()), tx: s.innerText } : { open: false, chips: [] }; });
  };
  const pick = async re => p.evaluate(src => { const re = new RegExp(src); const B = [...document.querySelectorAll('#mv2Sheet .chips button')]; const i = B.findIndex(x => re.test(x.textContent));
    if (i < 0) return null; B[i].click(); return document.querySelector('#mv2Sheet').innerText; }, re.source);

  console.log('\n💬 보낼 말 — 테마로 고르기 (판 X1060)');
  /* 계약일 = 석 달 전 → 3개월째 마디가 오늘 */
  const CD = await p.evaluate(() => mstAdd(mstToday(), -3) || '');
  await openC(NEWS, CD);

  console.log('\n[1] 고객 창 「💬 보낼 말」');
  const S1 = await p.evaluate(() => { const s = document.querySelector('#cv2Send'); return s ? s.innerText.replace(/\s+/g, ' ') : ''; });
  is(/⭐ 추천 · /.test(S1) && /테마 .* · 글 \d+개/.test(S1), '  ⭐ 추천 먼저 · 「테마 N개」 ← ' + S1.slice(0, 140));
  is(/⭐ 추천 · 📆 4년 관리/.test(S1), '  🎣 넘어온 한 줄이 없고 4년 관리 마디가 오늘이면 그것이 ⭐ 추천 ← ' + S1.slice(0, 60));

  const SUM = (S1.match(/테마 (.*?) · 글 \d+개/) || ['', ''])[1];
  is(/📆/.test(SUM) && /📜/.test(SUM) && /💰/.test(SUM) && /☕/.test(SUM) && !/🩺|📮/.test(SUM), '  단추 밑 테마 그림 = 테마만(안부 여럿은 ☕ 하나) ← ' + SUM);
  console.log('\n[2] 보내기 화면 칩 — 테마');
  const S2 = await sheet();
  const has = re => S2.chips.some(x => re.test(x));
  is(S2.open && has(/4년 관리 · 3개월째/) && has(/정책 뉴스/) && has(/금리 뉴스/), '  📆 4년 관리 · 📜 정책 뉴스 · 💰 금리 뉴스가 칩으로 ← ' + S2.chips.join(' | '));
  is(S2.chips.length >= 4 && /^⭐ 추천/.test(S2.chips[0] || ''), '  맨 앞 칩이 ⭐ 추천 · 칩 ' + S2.chips.length + '개');

  console.log('\n[3] 뉴스 테마 글 = 기사 그대로');
  const T3 = await pick(/금리 뉴스/) || '';
  is(T3.indexOf('예금 금리 올린 은행 늘었다') >= 0 && T3.indexOf('견본경제') >= 0 && T3.indexOf('https://example.com/n2') >= 0, '  제목 · 언론사 · 주소를 그대로 붙임');
  is(!/비과세입니다|받으실 수 있어요/.test(T3), '  결론을 말하지 않음(2번)');

  console.log('\n[4] 4년 관리 테마 글 = 그 달 마디 글');
  const T4 = await pick(/4년 관리/) || '';
  const M4 = await p.evaluate(() => (mstStep(3) || {}).say || '');
  is(!!M4 && T4.replace(/\s+/g, '').indexOf(M4.replace(/\s+/g, '').slice(0, 30)) >= 0, '  mstSay(3개월째) 글이 그대로 — ' + M4.slice(0, 30).replace(/\n/g, ' '));

  console.log('\n[6] ✅ 보냈어요 → 접촉 기록에 테마');
  await pick(/정책 뉴스/);
  const L6 = await p.evaluate(() => { try { MSG_V2.sent(); } catch (e) {} const t = (cmOf('c1').touch || [])[0]; return t ? t.note || t.what || JSON.stringify(t) : ''; });
  is(/^뉴스 · 정책 뉴스/.test(L6) && /청년 정책 지원금/.test(L6), '  「뉴스 · 정책 뉴스 — 제목」 ← ' + L6);

  console.log('\n[5] ★ 원본이 비면 테마가 안 선다');
  await openC([], '');
  const S5 = await sheet();
  is(!S5.chips.some(x => /뉴스|4년 관리/.test(x)), '  기사 0건 · 계약일 없음 → 뉴스 · 4년 관리 칩 0 ← ' + S5.chips.join(' | '));

  console.log('\n[7] 배정 DB 창에도 뉴스 테마');
  const S7 = await p.evaluate(N => { try { MSG_V2.close(); } catch (e) {} NLIVE.items = N; const h = cusV2DbSendHtml({ id: 'd1', stage: 'TA', source: '', customer_name: '홍길동' }); const d = document.createElement('div'); d.innerHTML = h; return d.innerText.replace(/\s+/g, ' '); }, NEWS);
  is(/테마 .* · 글 \d+개/.test(S7) && /📜|💰|⭐/.test(S7), '  DB 창 「💬 보낼 말」 에 테마 ← ' + S7.slice(0, 120));

  console.log('\n[8] 서버 안 부름 · 터진 곳 0');
  const SRC = fs.readFileSync(path.join(ROOT, 'app/apex-insight-news.js'), 'utf8');
  const body = (SRC.split('function nwsSay(cid) {')[1] || '').split('\n  }\n')[0];
  is(!!body && !/fetch\(|osClient|\.from\(|XMLHttpRequest/.test(body), '  nwsSay 안에 서버 부름 없음');
  is(!errs.length, '  콘솔 터짐 ' + errs.length + '건 ' + errs.join(' / '));

  await b.close(); srv.close();
  console.log(bad ? '\n✗ ' + bad + '개 어긋남' : '\n✓ 보낼 말을 테마로 고릅니다 — ⭐ 추천 먼저 · 뉴스 · 4년 관리 · 원본 없으면 안 섬');
  process.exit(bad ? 1 : 0);
})();
