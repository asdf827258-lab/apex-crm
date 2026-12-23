#!/usr/bin/env node
/* 판 X1139 — 🎓 강의자료 덱을 따로 (사장님 말씀 2026-12-23 「강의자료 덱 따로 만들어줘」)
   보장분석 상담자료의 부록 다섯 장(보험이란 · 평생을 한 장으로 · 우리 집 돈의 길 · 우리가 왜 다른가 ·
   상황별 한 장 로드맵)은 맺음까지 다 넘겨야 나왔다. 강의 때는 그 다섯 장만 처음부터 연다.
   ★ 장을 두 벌 두지 않는다 (5번) — 가족 설계 상담자료를 ?set=lecture 로 열면 강의 표지 + 부록만 선다.
   이 자는 이름이 아니라 <b>눈에 보이는 결과</b>를 잰다 (8번) —
     [1] 강의자료로 열면 첫 장이 강의 표지이고, 뒤로 부록 다섯 장이 그 차례로 선다 — 상담 장은 하나도 안 선다
     [2] 다음 ▶ 만 눌러 표지에서 마지막 장까지 간다 (넘김이 접힌 장에 걸리지 않는다)
     [3] 상담으로 열면 장 수 · 첫 장 · 끝 장이 그대로이고 강의 표지가 안 선다 (상담을 안 건드렸다)
     [4] 보장분석 상담자료 ☰ 메뉴에 「🎓 강의자료」 가 있고, 누르면 <b>새 창</b>으로 강의자료가 열린다 —
         지금 상담 화면(올려 둔 증권)은 그 자리에 그대로 있다
     [5] 새 창 강의 표지에 강사 이름이 보장분석 상담자료의 소개에서 넘어온다 (지어내지 않는다 · 홍길동 견본)
     [6] 조용한가 — 터진 곳 0 · 서버 요청 0 (7번) */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = path.join(__dirname, '..');
const FAM = 'app/상담자료/가족설계_상담자료.html';
const MAIN = 'app/상담자료/메인 상담자료.html';
/* 걸개는 여기 한 곳 — 강의 장 차례 */
const LEC = ['강의 표지', '보험이란', '평생을 한 장으로', '우리 집 돈의 길', '우리가 왜 다른가', '상황별 한 장 로드맵'];
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.json': 'application/json' };
let bad = 0; const is = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) bad++; };
const enc = f => '/' + f.split('/').map(encodeURIComponent).join('/');

const srv = http.createServer((q, r) => {
  const p = decodeURIComponent(url.parse(q.url).pathname); const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});

srv.listen(0, async () => {
  const P = srv.address().port, O = 'http://127.0.0.1:' + P; const br = await chromium.launch(); const 터짐 = [], 바깥 = [];
  const ctx = await br.newContext({ viewport: { width: 1600, height: 900 } });
  await ctx.route('**://**', r => { const u = r.request().url(); if (u.indexOf('127.0.0.1:' + P) >= 0) return r.continue(); 바깥.push(u); return r.abort(); });
  ctx.on('page', pg => pg.on('pageerror', e => 터짐.push(String(e).slice(0, 100))));
  const 보이는장 = pg => pg.evaluate(() => [...document.querySelectorAll('#deck > section.slide')].filter(s => getComputedStyle(s).display !== 'none').map(s => s.dataset.t));

  console.log('\n[1] 강의자료로 열면 — 강의 표지 + 부록 다섯 장');
  const L = await ctx.newPage();
  await L.goto(O + enc(FAM) + '?set=lecture', { waitUntil: 'load' }); await L.waitForTimeout(1200);
  const lv = await 보이는장(L);
  is(JSON.stringify(lv) === JSON.stringify(LEC), '  선 장 ' + lv.length + '장 — ' + lv.join(' → '));
  is(!lv.includes('표지') && !lv.includes('맺음') && !lv.includes('어느 평범한 화요일'), '  상담 장(표지 · 화요일 · 맺음 …)은 하나도 안 선다');
  is(/강의자료/.test(await L.title()), '  창 제목이 강의자료다 — ' + await L.title());

  console.log('\n[2] 다음 ▶ 만 눌러 끝까지');
  const 지나간 = [];
  for (let k = 0; k < 60; k++) {
    const t = await L.evaluate(() => { const d = document.getElementById('deck'); const i = Math.round(d.scrollLeft / d.clientWidth); return [...d.children].filter(s => !s.hidden)[i]?.dataset.t; });
    if (지나간[지나간.length - 1] !== t) 지나간.push(t);
    if (t === LEC[LEC.length - 1]) break;
    await L.click('#next'); await L.waitForTimeout(420);
  }
  is(JSON.stringify(지나간) === JSON.stringify(LEC), '  눌러서 지나간 장 — ' + 지나간.join(' → '));
  await L.close();

  console.log('\n[3] 상담으로 열면 — 그대로');
  const C = await ctx.newPage();
  await C.goto(O + enc(FAM), { waitUntil: 'load' }); await C.waitForTimeout(1000);
  const cv = await 보이는장(C);
  is(cv[0] === '표지' && cv.length >= 15 && !cv.includes('강의 표지'), '  상담 덱 ' + cv.length + '장 · 첫 장 「' + cv[0] + '」 · 끝 장 「' + cv[cv.length - 1] + '」 · 강의 표지 없음');
  is(LEC.slice(1).every(t => cv.includes(t)), '  부록 다섯 장은 상담 덱 뒤에도 그대로 있다 (지우지 않았다)');
  await C.close();

  console.log('\n[4] 보장분석 상담자료 ☰ → 🎓 강의자료 (새 창)');
  const M = await ctx.newPage();
  await M.goto(O + enc(MAIN), { waitUntil: 'load' }); await M.waitForTimeout(1800);
  /* 강사 이름이 넘어오는지 보려고 이 덱의 소개를 홍길동으로 (실명 금지 · 3번) */
  await M.evaluate(() => { window.apexDeckIntro = { name: '홍길동', title: '팀장' }; });
  await M.evaluate(() => { if (typeof toggleHamMenu === 'function') toggleHamMenu(true); });
  await M.waitForTimeout(400);
  const 단추 = M.locator('#hamPanel a, #hamPanel button').filter({ hasText: '강의자료' });
  const n단추 = await 단추.count();
  is(n단추 >= 1 && await 단추.first().isVisible(), '  ☰ 메뉴에 「🎓 강의자료」 가 보인다');
  let W = null;
  if (n단추) {
    const 앞 = M.url();
    [W] = await Promise.all([ctx.waitForEvent('page', { timeout: 8000 }).catch(() => null), 단추.first().click()]);
    await M.waitForTimeout(300);
    is(!!W, '  누르면 <b>새 창</b>이 열린다');
    is(M.url() === 앞, '  지금 상담 화면은 그 자리에 그대로다 (주소가 안 바뀌었다)');
  }
  if (W) {
    await W.waitForLoadState('load'); await W.waitForTimeout(1400);
    const wv = await 보이는장(W);
    is(JSON.stringify(wv) === JSON.stringify(LEC), '  새 창이 강의자료다 — ' + wv.length + '장 · 첫 장 「' + wv[0] + '」');
    console.log('\n[5] 강사 이름이 넘어오나');
    const nm = await W.evaluate(() => (document.getElementById('lcName') || {}).textContent || '');
    is(nm === '홍길동', '  강의 표지 강사 칸 — 「' + nm + '」 (보장분석 상담자료의 소개에서)');
    await W.close();
  }
  await M.close();

  console.log('\n[6] 조용한가');
  const 터 = [...new Set(터짐)];
  is(터.length === 0, '  터진 곳이 없다' + (터.length ? ' ← ' + 터.slice(0, 2).join(' / ') : ''));
  const 서버로 = 바깥.filter(u => /supabase|netlify|\/api\/|\/functions\//i.test(u));
  is(서버로.length === 0, '  <b>서버</b>로 나가려 한 요청 ' + 서버로.length + '건');
  await br.close(); srv.close();
  console.log(bad ? '\n✗ ' + bad + '자리' : '\n✓ 강의자료 덱이 따로 선다');
  process.exit(bad ? 1 : 0);
});
