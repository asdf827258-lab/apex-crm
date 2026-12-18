/* 🎓 <b>전문가 2주 — 정착 4주 다음 한 길이 서나</b> — 판 X1038
   사장님 말씀 (2026-12-18) 「4주 교육에서 모든 교육을 추가로 끝내고 싶은데 전문가 2주 과정 을 만들어서」 →
   「한 길로 전문가 2주 만들어줘」.

   지키는 것 —
   [1] 열흘 — 1주차 1~5권(보장) · 2주차 6 · 7 · 8 · 9권 + 종합 모의상담. 7일차는 📈 변액, 8일차는 🛡️ 리스크 매니저로 더 깊게
   [2] ★ 볼 것은 그 권에 실제로 있는 쪽만 · 쪽 제목에 금액 · 비율 · 나이 · 기간 숫자가 박힌 쪽은 칩으로 걸지 않는다 (2번)
   [3] 날 글(목표 · 3점 기준)에 그런 숫자가 없다 · 세금은 「요건 충족 시」 · 세무 전문가 (2번)
   [4] ★ 「다 했나」 는 한 곳 — 점수는 정착 4주 교과서(sinip.html)에서만 매기고, 아카데미 · 성장 길은 그 요약을 읽기만 (5번)
   [5] ★ 눌러 보면 — 교과서에서 찍은 점수가 아카데미 #EX 에 같게 나온다 · 한눈에 표에 칸 · 열흘 다 3점이면 「수료」 ·
       폰(390px)에서 가로로 안 넘친다
   브라우저 씀(5번만). */
const fs = require('fs'), path = require('path'), vm = require('vm'), http = require('http'), url = require('url');
const ROOT = path.resolve(__dirname, '..');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const EXS = rd('app/보험아카데미/excourse.js'), SIN = rd('app/sinip.html'), GROW = rd('app/apex-grow.js');
const BJS = rd('app/보험아카데미/books.js'), AIX = rd('app/보험아카데미/index.html');
/* 금액 · 비율 · 나이 · 기간 — 「1권」 · 「1~4점」 같은 권 · 점수는 빼고 */
const NUM = /\d[\d,.]*\s*(만원|원|억|%|세|일\b|개월|년|만\b|배)/;

console.log('🎓 전문가 2주 — 정착 4주 다음 한 길 (판 X1038)');
const el = () => ({ style: {}, classList: { add(){}, remove(){}, toggle(){} }, appendChild(){}, setAttribute(){}, addEventListener(){} });
const box = { document: { createElement: el, head: el(), documentElement: el(), addEventListener(){}, querySelector(){ return null; }, querySelectorAll(){ return []; }, getElementById(){ return null; } },
  location: { hash: '' }, addEventListener(){}, localStorage: { getItem(){ return null; }, setItem(){} }, setTimeout(){} };
box.window = box; vm.createContext(box);
vm.runInContext(rd('app/보험아카데미/books.js'), box);
vm.runInContext(EXS, box);
const D = box.EX_DAYS || [], B = box.BOOKS || {};

console.log('\n[1] 열흘');
is(D.length === 10 && D.filter(d => d.wk === 1).length === 5 && D.filter(d => d.wk === 2).length === 5, '열흘 — 1주차 다섯 날 · 2주차 다섯 날 ← ' + D.length);
const want = ['BM1', 'BM2', 'BM3', 'BM4', 'BM5', 'BM6', 'BM7', 'BM8', 'BM9'];
is(want.every((k, i) => D[i] && D[i].see.length && D[i].see.filter(x => x.bm).every(x => x.bm === k)), '1~9일차 = 보험 마스터 1~9권 한 권씩 (그날 칩은 그 권 쪽만)');
is(D[9] && D[9].k === 'D10' && /종합 모의상담/.test(D[9].t) && /수료/.test(D[9].t), '10일차 = 종합 모의상담 · 수료');
is(D[6].see.some(x => x.go === 'VAR') && D[7].see.some(x => x.go === 'RM'), '7일차 → 📈 변액 과정 · 8일차 → 🛡️ 리스크 매니저 과정 (더 깊게)');
const used = new Set(); D.forEach(d => d.see.forEach(x => { if (x.bm) used.add(x.bm); }));
is(want.every(k => used.has(k)), '아홉 권이 모두 어딘가의 날에 걸린다 — 「모든 교육을 끝낸다」');

console.log('\n[2] ★ 볼 것 — 있는 쪽만 · 숫자 박힌 쪽 제목은 칩으로 안 건다 (2번)');
const miss = [], numT = [];
D.forEach(d => d.see.forEach(x => { if (!x.bm) return; const bk = B[x.bm], pg = bk && bk.s && bk.s[x.p - 1];
  if (!pg) miss.push(d.k + ':' + x.bm + '-' + x.p); else if (NUM.test(String(pg[1]))) numT.push(d.k + ':' + x.bm + '-' + x.p + ' 「' + String(pg[1]).replace(/\s+/g, ' ') + '」'); }));
is(!miss.length, '칩마다 그 권에 실제로 있는 쪽 ' + (miss.length ? '← ' + miss.join(' · ') : ''));
is(!numT.length, '쪽 제목에 금액 · 비율 · 나이 · 기간 숫자가 박힌 쪽은 칩으로 안 건다 ' + (numT.length ? '← ' + numT.join(' · ') : ''));
is(D.every(d => d.see.filter(x => x.bm).length >= 5), '날마다 볼 쪽 다섯 이상');

console.log('\n[3] 날 글 — 숫자 없음 · 세금은 조건부 (2번)');
const numG = D.filter(d => NUM.test(d.goal + ' ' + d.pass)).map(d => d.k);
is(!numG.length, '목표 · 3점 기준에 금액 · 비율 · 나이 · 기간 숫자가 없다 ' + (numG.length ? '← ' + numG.join(' · ') : ''));
is(/요건 충족 시/.test(D[5].pass) && /세무 전문가/.test(D[5].pass) && !/비과세 상품입니다/.test(EXS), '6일차(세금) — 「요건 충족 시」 · 세무 전문가 · 「비과세 상품」 결론 없음');
is(/심사 결과에 따릅니다/.test(EXS) && /원금이 보장되지/.test(EXS), '머리글에 「심사 결과에 따릅니다」 · 변액 원금 보장 안 됨');

console.log('\n[4] ★ 「다 했나」 는 한 곳 (5번)');
const kEx = (EXS.match(/var EX_SUM = '([^']+)'/) || [])[1], kGr = (GROW.match(/GR_SUM_EX='([^']+)'/) || [])[1];
is(kEx && kEx === kGr && /localStorage\.setItem\(EX_SUM,/.test(SIN), '요약 열쇠 하나 — 교과서가 쓰고(sinip.html) · 아카데미 · 성장 길이 읽는다 ← ' + [kEx, kGr].join(' · '));
is(!/setItem/.test(EXS), 'excourse.js 는 아무것도 쓰지 않는다 — 점수는 교과서 한 곳');
is(/ro: true, state: exState/.test(EXS) && /if\(C\.state\) return C\.state\(\)/.test(rd('app/보험아카데미/varcourse.js')), '아카데미 #EX 는 읽기만(합격 단추 없음 · 교과서 점수를 그대로)');
is(/<script src="보험아카데미\/excourse\.js"><\/script>/.test(SIN) && /function exJudge\(c\)[\s\S]*?SN_SCORE\.done/.test(SIN), '교과서는 같은 날 목록(EX_DAYS)과 4주와 같은 완료 기준(SN_SCORE.done)을 쓴다');
is(/<script src="excourse\.js[^"]*"><\/script>/.test(AIX) && /vcNavHtml\('EX'\)/.test(AIX) && /data-bktab="EX"/.test(BJS), '아카데미 — 싣고 · 왼쪽 메뉴 맨 위 · 맨 위 탭');
is(/\{k:'ex',[^\n]*grOpen\('acad','EX'\)/.test(GROW) && !/\{k:'var',/.test(GROW), '🌱 성장 길 = 정착 4주 → 전문가 2주 (변액 · 리스크 매니저는 그 7 · 8일차를 더 깊게)');

/* ── [5] 눌러 보면 ── */
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png' };
const srv = http.createServer((rq, rs) => {
  let p = decodeURIComponent(url.parse(rq.url).pathname), f = path.join(ROOT, p);
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(rs);
});
srv.listen(0, async () => {
  const PORT = srv.address().port, U = 'http://127.0.0.1:' + PORT + '/app/';
  console.log('\n[5] ★ 눌러 보면 — 교과서에서 찍은 점수가 아카데미에 같게');
  let chromium; try { ({ chromium } = require('playwright')); } catch (e) { is(false, 'playwright 없음'); return fin(); }
  const b = await chromium.launch();
  try {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
    /* 바깥은 막는다 — 진짜 서버를 읽으면 CI 와 손이 다른 값을 잰다 (check-netblock) */
    await ctx.route('**://**', r => { const h = new URL(r.request().url()).hostname; return h === '127.0.0.1' ? r.continue() : r.abort(); });
    const p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('dialog', d => d.accept('홍길동'));
    await p.goto(U + 'sinip.html#ex'); await p.waitForTimeout(600);
    await p.click('#addWho'); await p.waitForTimeout(300);
    await p.click('[data-view="ex"]'); await p.waitForTimeout(200);
    const rows = await p.$$eval('#xlEx tr[data-exrow]', r => r.length);
    is(rows === 10, '「🎓 전문가 2주」 칸 — 열 줄 ← ' + rows);
    await p.click('[data-exscore="D2"][data-v="3"]'); await p.waitForTimeout(150);
    await p.click('[data-exscore="D3"][data-v="2"]'); await p.waitForTimeout(150);
    const sum = await p.evaluate(() => JSON.parse(localStorage.getItem('apex_sinip_ex_sum_v1') || 'null'));
    is(sum && sum.done === 1 && sum.of === 10 && sum.days.D2.s === 3 && /^\d{4}-\d{2}-\d{2}$/.test(sum.days.D2.d) && sum.days.D3.s === 2 && !sum.days.D3.d && sum.next.k === 'D1',
       '3점 = 그날 완료 · 확인일 자동 · 2점 = 재실습(날짜 없음) ← ' + JSON.stringify(sum && { done: sum.done, D2: sum.days.D2, D3: sum.days.D3 }));
    const ow1 = await p.evaluate(() => document.documentElement.scrollWidth);
    is(ow1 <= 390, '390px — 교과서 전문가 2주 칸 가로로 안 넘침 ← ' + ow1);

    const pa = await ctx.newPage(); pa.on('pageerror', e => errs.push('아카데미: ' + e.message));
    await pa.goto(U + encodeURI('보험아카데미/index.html') + '#EX'); await pa.waitForTimeout(1500);
    const A = await pa.evaluate(() => { const h = document.querySelector('.bk.vc[data-vcc="EX"]'); return h ? {
      t: h.innerText, st: h.querySelectorAll('.vc-st').length, btn: h.querySelectorAll('[data-vcpass]').length,
      d2: (h.querySelector('#vc-D2') || {}).innerText || '', d3: (h.querySelector('#vc-D3') || {}).innerText || '',
      deep: !!h.querySelector('#vc-D7 a[href="#VAR"]') && !!h.querySelector('#vc-D8 a[href="#RM"]') } : null; });
    is(A && A.st === 10 && A.btn === 0, '아카데미 #EX — 열 칸 · 스스로 누르는 합격 단추 없음 ← ' + (A && A.st + '칸 · 단추 ' + A.btn));
    is(A && /1 \/ 10일 완료/.test(A.t) && /완료 · \d{4}-\d{2}-\d{2} · 3점/.test(A.d2) && /2점 · 다시 실습/.test(A.d3), '★ 교과서에서 찍은 점수가 아카데미에 같게 — 1 / 10일 · 2일차 3점 완료 · 3일차 2점 다시 실습');
    is(A && A.deep, '7일차 칸 → 📈 변액 과정 · 8일차 칸 → 🛡️ 리스크 매니저 과정');
    is(A && !/undefined|NaN|\[object/.test(A.t), '부서진 값이 없다');
    const ow2 = await pa.evaluate(() => document.documentElement.scrollWidth);
    is(ow2 <= 390, '390px — 아카데미 #EX 가로로 안 넘침 ← ' + ow2);
    await pa.goto(U + encodeURI('보험아카데미/index.html') + '#VAR'); await pa.waitForTimeout(800);
    is(await pa.evaluate(() => !!document.querySelector('a.vc-next[href="#EX"]')), '📈 변액 과정 끝 — 「전문가 2주로 돌아가기」');

    /* 열흘 다 3점 → 수료 · 한눈에 */
    await p.bringToFront();
    for (const k of ['D1', 'D3', 'D4', 'D5', 'D6', 'D7', 'D8', 'D9', 'D10']) { await p.click('[data-exscore="' + k + '"][data-v="' + (k === 'D10' ? 4 : 3) + '"]'); await p.waitForTimeout(60); }
    const v = await p.$eval('[data-ask="전문가판정"] .v', e => e.textContent).catch(() => '');
    is(v === '수료', '열흘 모두 3점 이상 → 「수료」 ← ' + v);
    await p.click('[data-view="all"]'); await p.waitForTimeout(200);
    const al = await p.$$eval('[data-allex]', e => e.map(x => x.getAttribute('data-allex') + ':' + x.textContent));
    is(al.length >= 1 && /^10:/.test(al[0]) && /10\/10/.test(al[0]), '👥 한눈에 — 교육생 줄에 전문가 2주 칸 ← ' + al.join(' · '));
    const ow3 = await p.evaluate(() => document.documentElement.scrollWidth);
    is(ow3 <= 390, '390px — 한눈에 가로로 안 넘침 ← ' + ow3);
    await p.setViewportSize({ width: 1200, height: 900 }); await p.waitForTimeout(300);
    const hd = await p.$$eval('#xlAll th', e => e.map(x => x.textContent));
    is(hd.indexOf('전문가 2주') >= 0, '넓은 화면 — 한눈에 머리 줄에 「전문가 2주」 ← ' + hd.join(' · '));
    is(!errs.length, '오류 없음 ' + errs.slice(0, 2).join(' | '));
  } catch (e) { is(false, '브라우저 — ' + e.message); }
  await b.close(); fin();
});
function fin(){ srv.close(); console.log(bad ? ('\n✗ ' + bad + '건 어긋남') : '\n✓ 전문가 2주 — 열흘 · 있는 쪽만 · 숫자 없음 · 점수 한 곳 · 교과서와 아카데미가 같은 값'); process.exit(bad ? 1 : 0); }
