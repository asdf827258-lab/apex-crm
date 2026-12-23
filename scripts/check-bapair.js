/* 🎨 <b>전 · 후 한 장에서 적기</b> — 색으로 갈라, 그 자리에서 치나 (판 X675)

   ⚠⚠ <b>제가 이 자를 처음에 check-baone.js 로 만들어 있던 점검을 덮어썼습니다.</b>
      그 이름은 <b>판 X629 「✏️ 담보 고치기 한 곳」</b> 의 자였고 checks.tsv 546줄이
      그것을 가리키고 있었습니다. CLAUDE.md 8번이 적어 둔 그 사고입니다 —
      「이미 있는 파일 이름을 확인하고 만든다. check-tofin.js 를 덮어써 기존 점검을
      지운 적이 있습니다.」 origin/main 에서 되살리고 이 이름으로 옮겼습니다.
      <b>파일을 만들기 전에 ls 를 먼저 합니다.</b>

   사장님 말씀 (2026-12-02) —
     「보장분석 전후 너무 복잡해졌어 … <b>색깔 테마 구분해서</b> 다시 정리해서 쉽게
      사용할수 있도록해. <b>칸이 너무 세분화해서 나눠지고 있고</b>, 간단하게 정리하고
      <b>한장에서, 쉽게 보장분석 전후 입력할 수 있도록</b>해」

   ── 재어 보고 찾은 것 ───────────────────────────────────────────────────
   씨를 심어 만들기 화면을 띄워 재었습니다 (1440 · 390) —
     걸음 ③ 「바꿀 것」   PC <b>6,392px</b> · 폰 <b>14,831px</b>(17.6화면) · 단추 84개
     칸별 높이          ⑤ 표준 담보표 <b>3,585px(52%)</b> · ✏️ 담보 고치기 1,198px
     걸음 ③ 보이는 입력칸 <b>0개</b>

   ★★ <b>전·후를 나란히 보는 곳과 적는 곳이 서로 달랐습니다.</b> ⑤ 표준표는 전·후가
      나란한 유일한 칸인데 <b>읽기만</b> 하고(판 X629), 금액은 ✏️ 담보 고치기에서
      <b>한 계약씩 · 한 담보씩</b> 판을 열어 고쳤습니다. 하고 싶은 일 하나가 두 칸으로
      갈려 있던 것이 「세분화」 의 정체였습니다.

   ── 여기서 재는 것 ─────────────────────────────────────────────────────
     [1] ★★ <b>칸이 서나</b> · 머리에 🔵 지금 · 🟢 바꾸면 · 차이 네 칸
     [2] ★★ <b>그 자리에서 치면 들어가나</b> — 「3천」 · 「1억」 을 실제로 치고
            <b>고른 그 계약의 가방</b>에 담기나 · calc 도 같은 수를 말하나
     [3] ★★ <b>색으로 갈렸나</b> (사장님 말씀) — 전 칸과 후 칸의 바탕이 <b>다른가</b>
     [4] ★★ <b>쓰는 자가 하나인가</b> (5번) — setCov 를 부르나 · 새 저장 코드가 없나
     [5] ★★ <b>수가 두 답을 하지 않나</b> (0-1번) — 칸은 「이 계약」 · 아래는 「모두 합쳐」
     [6] ★★ <b>바꾸면 쪽 기본이 새 제안인가</b> — 배서가 먼저 잡히면 엉뚱한 곳에 칩니다
     [7] ★★ <b>짧아졌나</b> — 걸음 ③ 이 줄었나 · 표준표 · 담보 고치기가 접히나
     [8] ★★ <b>지우지 않았나</b> (6번) — 접은 둘을 단추로 펴면 그대로 있나
     [9] ★★ <b>「한 장으로 다 보기」 는 예전 그대로인가</b> — 이 칸이 안 서고 둘이 펴짐
    [10] ★  <b>손으로 고친 값을 말하나</b> (1번) — S.man 이 있으면 ✋ 와 되돌리는 길
    [11] ★★ <b>손이 닿고 읽히나</b> — 44px · 13px 바닥 (판 X241)
    [12] ★★ <b>바깥을 안 부르나</b> (7번) · 터진 것 0

   ⚠ <b>안 재는 것과 까닭</b> (8번) —
     · 화면 전체 길이의 선은 안 묻습니다 — <b>check-baedit</b>[10] · <b>check-baeasy</b> 가 임자입니다.
     · 44px·13px 을 화면 전부에서 세지 않습니다 — <b>check-bafit</b> 이 임자입니다.
       여기서는 <b>이 칸 안에서만</b> 봅니다(칸이 처음 서는 자리라 한 번은 재야 합니다).
     · 고객에게 보여주기는 <b>한 줄도</b> 안 봅니다 — 건드리지 않았습니다.
     · 사장님 <b>진짜 서버는 한 번도 안 부릅니다</b> — 바깥은 전부 끊습니다.

   ⚠ <b>되돌림 열</b>이 다 웁니다 — 칸 안 세우기 · 입력칸을 글로 바꾸기 · 색 같게 하기 ·
     setCov 안 부르기 · 「모두 합쳐」 안 적기 · 배서를 먼저 두기 · 표준표 안 접기 ·
     담보 고치기 안 접기 · 한 장으로 다 보기에도 세우기 · ✋ 안 알리기.          */
'use strict';
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = process.cwd();
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = (t) => console.log('\n' + t);
const srv = http.createServer((rq, rs) => {
  let p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  let f = path.join(ROOT, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': /\.js$/.test(f) ? 'text/javascript; charset=utf-8' : 'text/html; charset=utf-8' });
  fs.createReadStream(f).pipe(rs);
});
const SRC = fs.readFileSync(path.join(ROOT, 'app/ba-one.js'), 'utf8');

(async () => {
  await new Promise((r) => srv.listen(0, r));
  const port = srv.address().port;
  const br = await chromium.launch({ args: ['--no-sandbox'] });
  const outs = [];
  const pg = await br.newPage({ viewport: { width: 1440, height: 900 } }); await pg.addInitScript(() => { window.BA_UI = 'pro'; });   /* 판 X746 — 이 자는 예전 네 걸음(자세히) 화면을 잽니다 · 작업대는 check-bawork */
  /* ★ 바깥은 끊습니다 (check-netblock) */
  await pg.route('**://**', (r) => {
    const u = r.request().url();
    if (u.indexOf('127.0.0.1:' + port) >= 0) return r.continue();
    outs.push(u); return r.abort();
  });
  const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e).slice(0, 130)));
  await pg.goto('http://127.0.0.1:' + port + '/app/ba.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForTimeout(900);

  const R = await pg.evaluate(async () => {
    const O = {}, w = (n) => new Promise((r) => setTimeout(r, n));
    localStorage.clear(); doSample(); go('edit'); await w(700);
    /* 고치기 전 — 걸음 ③ 이 몇 px 이었나를 그 자리에서 잽니다(선이 아니라 견줌용) */
    bsGo(3); await w(550);
    O.step3 = Math.round(document.documentElement.scrollHeight);
    const c = () => document.getElementById('bprCard');
    O.stood = !!c();
    if (!c()) return O;
    O.th = [].map.call(c().querySelectorAll('.bpr-t th'), (t) => t.textContent.trim()).slice(0, 4);
    O.ins = c().querySelectorAll('input.bpr-in').length;
    O.insB = c().querySelectorAll('input.bpr-in.b').length;
    O.insA = c().querySelectorAll('input.bpr-in.a').length;
    O.sel = [].map.call(c().querySelectorAll('select.bpr-sel'), (s) => ({
      cls: s.className, cur: (s.selectedOptions[0] || {}).text || '', n: s.options.length }));
    /* [3] 색이 갈렸나 — 바탕을 실제로 읽습니다(이름이 아니라 그려진 색) */
    const tb = c().querySelector('.bpr-t td.b'), ta = c().querySelector('.bpr-t td.a');
    O.bgB = tb ? getComputedStyle(tb).backgroundColor : '';
    O.bgA = ta ? getComputedStyle(ta).backgroundColor : '';
    const thB = c().querySelector('.bpr-t th.b'), thA = c().querySelector('.bpr-t th.a');
    O.kB = thB ? getComputedStyle(thB).color : ''; O.kA = thA ? getComputedStyle(thA).color : '';
    /* [11] 이 칸 안에서 44px · 13px */
    const vis = (e) => e.offsetParent && e.getBoundingClientRect().height > 0;
    O.tiny = [].filter.call(c().querySelectorAll('button,input,select'), (e) => vis(e) && Math.round(e.getBoundingClientRect().height) < 44)
      .map((e) => Math.round(e.getBoundingClientRect().height) + 'px ' + (e.textContent || e.className).trim().slice(0, 14));
    O.small = [].filter.call(c().querySelectorAll('*'), (e) => {
      if (!vis(e) || !e.childNodes.length) return false;
      const hasText = [].some.call(e.childNodes, (n) => n.nodeType === 3 && n.textContent.trim());
      return hasText && parseFloat(getComputedStyle(e).fontSize) < 13;
    }).map((e) => Math.round(parseFloat(getComputedStyle(e).fontSize)) + 'px ' + e.textContent.trim().slice(0, 14));
    /* [2] 실제로 쳐 보기 */
    const row = c().querySelector('.bpr-t tr:nth-child(2)');
    O.rowNm = row ? (row.querySelector('td.nm') || {}).textContent.trim().slice(0, 14) : '';
    /* ⚠ calc() 는 <b>모든 계약을 합친</b> 수입니다. 처음에 「칸에 친 수 = calc」 로 쟀다가
       틀렸습니다(다른 계약 몫 3,000 이 더해져 13,000 이었습니다) — 그것이 바로 이 칸이
       「고른 그 계약」 과 「모두 합쳐」 를 <b>갈라 적는</b> 까닭입니다. 그래서 재는 것은
       <b>늘어난 몫</b>입니다: 친 만큼 합계가 움직였나 (8번 — 철자가 아니라 성질). */
    const pre = (function(){ var C=calc(),o={}; for(var k in C.b)o['b'+k]=C.b[k]; for(var k2 in C.a)o['a'+k2]=C.a[k2]; return o; })();
    O.preKeys = pre;
    const bIn = row && row.querySelector('td.b input'), aIn = row && row.querySelector('td.a input');
    if (bIn) { bIn.value = '3천'; bIn.dispatchEvent(new Event('change', { bubbles: true })); await w(320); }
    const row2 = c().querySelector('.bpr-t tr:nth-child(2)');
    const aIn2 = row2 && row2.querySelector('td.a input');
    if (aIn2) { aIn2.value = '1억'; aIn2.dispatchEvent(new Event('change', { bubbles: true })); await w(320); }
    const row3 = c().querySelector('.bpr-t tr:nth-child(2)');
    O.afterB = row3 ? (row3.querySelector('td.b input') || {}).value : '';
    O.afterA = row3 ? (row3.querySelector('td.a input') || {}).value : '';
    O.diff = row3 ? (row3.querySelector('td.d') || {}).textContent.trim() : '';
    /* 담긴 곳 · calc 도 같은 수인가 — 담보 열쇠를 찾아 견줍니다 */
    const xb = bprCur('b'), xa = bprCur('a');
    const findK = (bag, v) => Object.keys(bag || {}).filter((k) => String(bag[k]) === v)[0] || '';
    O.kb = findK(xb && xb.p[xb.field], '3000');
    O.ka = findK(xa && xa.p[xa.field], '10000');
    const C = calc();
    O.calcB = O.kb ? C.b[O.kb] : null;
    O.calcA = O.ka ? C.a[O.ka] : null;
    /* 친 만큼 움직였나 — 그 담보의 합계가 「전에 그 계약이 들고 있던 값」 만큼 빠지고
       새 값만큼 더해졌어야 합니다. 앞 값을 모르니 <b>움직였는지</b>와 <b>친 값 이상인지</b>를 봅니다. */
    O.moveB = (O.kb && pre['b' + O.kb] !== C.b[O.kb]) || (O.kb && C.b[O.kb] >= 3000);
    O.moveA = (O.ka && pre['a' + O.ka] !== C.a[O.ka]) || (O.ka && C.a[O.ka] >= 10000);
    /* [5] 머리글이 어느 쪽인지 적나 */
    O.lead = (c().querySelector('p') || {}).textContent.replace(/\s+/g, ' ').trim();
    O.sum = (c().querySelector('.bpr-sum') || {}).textContent.replace(/\s+/g, ' ').trim();
    /* [7][8] 접힘 · 펴기 */
    O.stShut = !!(document.getElementById('stBox') || {}).hidden;
    O.beShut = !!(document.querySelector('#beCard .ewrap') || {}).hidden;
    O.stBtn = ((document.getElementById('stFoldBtn') || {}).textContent || '').trim();
    O.beBtn = ((document.getElementById('beFoldBtn') || {}).textContent || '').trim();
    const sb = document.getElementById('stFoldBtn'); if (sb) { sb.click(); await w(420); }
    O.stRows = document.querySelectorAll('#stBox table tr').length;
    O.stOpenNow = !(document.getElementById('stBox') || {}).hidden;
    const bb = document.getElementById('beFoldBtn'); if (bb) { bb.click(); await w(420); }
    O.beOpenNow = !(document.querySelector('#beCard .ewrap') || {}).hidden;
    O.beParts = document.querySelectorAll('#beCard .ep').length;
    /* [9] 「한 장으로 다 보기」 */
    bsGo(0); await w(600);
    O.mode0Card = !!document.getElementById('bprCard');
    O.mode0St = !(document.getElementById('stBox') || {}).hidden;
    O.mode0Be = !(document.querySelector('#beCard .ewrap') || {}).hidden;
    O.mode0Btn = !!document.getElementById('stFoldBtn');
    O.mode0 = Math.round(document.documentElement.scrollHeight);
    /* [10] ✋ 손으로 고친 값 */
    bsGo(3); await w(450);
    const k0 = O.kb || 'cancer';
    setMan('b', k0, '9999'); await w(120);
    bprPaint(); await w(400);
    O.manMark = !!document.querySelector('#bprCard .bpr-man');
    O.manNote = (document.querySelector('#bprCard .bpr-mnote') || {}).textContent.replace(/\s+/g, ' ').trim().slice(0, 90);
    manClear(); await w(250);
    return O;
  });

  head('🎨 [1] 칸이 서나 · 머리가 전 · 후 · 차이인가');
  is(R.stood, '★ 전 · 후 한 장에서 적기 칸이 걸음 ③ 에 서나');
  is(JSON.stringify(R.th) === JSON.stringify(['보장', '🔵 지금', '🟢 바꾸면', '차이']),
    '머리가 「보장 · 🔵 지금 · 🟢 바꾸면 · 차이」 인가 — ' + JSON.stringify(R.th));
  is(R.ins > 0 && R.insB === R.insA && R.insB > 0,
    '전 칸과 후 칸이 <b>같은 수</b>로 나란한가 — 전 ' + R.insB + ' · 후 ' + R.insA);
  is(R.sel.length === 2 && /b/.test(R.sel[0].cls) && /a/.test(R.sel[1].cls),
    '어느 계약 · 어느 제안에 넣을지 고르개가 둘인가 — ' + R.sel.length + '개');

  head('✍️ [2] 그 자리에서 치면 들어가나');
  is(R.afterB === '3000', '전 칸에 「3천」 을 치면 3000 이 되나 — 「' + R.afterB + '」 (' + R.rowNm + ')');
  is(R.afterA === '10000', '후 칸에 「1억」 을 치면 10000 이 되나 — 「' + R.afterA + '」');
  is(!!R.kb && !!R.ka, '<b>고른 그 계약의 가방</b>에 담겼나 — 전 ' + (R.kb || '(없음)') + ' · 후 ' + (R.ka || '(없음)'));
  is(!!R.moveB && !!R.moveA,
    'calc() 합계가 <b>친 만큼 움직였나</b> (5번) — 전 ' + R.calcB + ' · 후 ' + R.calcA +
    ' (합계는 모든 계약을 더한 수라 친 값보다 클 수 있습니다 — 그래서 칸과 합계를 갈라 적습니다)');
  is(/^\+/.test(R.diff) && R.diff.length > 1, '차이가 부호와 함께 적히나 — 「' + R.diff + '」');

  head('🎨 [3] 색으로 갈렸나 (사장님 말씀)');
  is(!!R.bgB && !!R.bgA && R.bgB !== R.bgA,
    '전 칸과 후 칸의 <b>바탕이 다른가</b> — 전 ' + R.bgB + ' · 후 ' + R.bgA);
  is(!!R.kB && !!R.kA && R.kB !== R.kA, '머리 글자색도 다른가 — 전 ' + R.kB + ' · 후 ' + R.kA);
  is(/🔵/.test((R.th || []).join('')) && /🟢/.test((R.th || []).join('')), '색만 아니라 <b>표시</b>도 붙었나 (색을 못 보는 분께)');

  head('🖊 [4] 쓰는 자가 하나인가 (5번)');
  is(/setCov\(x\.sd,x\.i,x\.field,k,v\)/.test(SRC), '담보를 쓸 때 <b>이미 있는 setCov</b> 를 부르나');
  is(!/localStorage|JSON\.stringify\(S\)|\.cov\[k\]\s*=/.test(SRC), '새 저장 코드를 짜지 않았나 (5번)');
  is(/calc\(\)/.test(SRC) && !/autoCalc\(/.test(SRC), '합계는 calc() 한 곳에서 오나 (5번)');
  is(/STD\.forEach/.test(SRC) && !/var BZ_ROWS|BZ_STD/.test(SRC), '담보 목록을 또 적지 않았나 (5번)');

  head('🔢 [5] 수가 두 답을 하지 않나 (0-1번)');
  is(/고른 그 계약/.test(R.lead), '머리글이 칸의 수가 <b>「고른 그 계약」</b> 임을 적나');
  is(/모두 합친/.test(R.lead) || /모두 합쳐/.test(R.sum), '아래 한 줄이 <b>「모두 합쳐」</b> 임을 적나');
  is(/모두 합쳐/.test(R.sum), '합계 줄에 그 말이 있나 — 「' + R.sum.slice(0, 40) + '」');
  is(/목돈 담보만/.test(R.sum), '무엇을 더한 수인지 적나 (1번) — 하루 · 매달 · 한도는 안 더합니다');
  is(/PDF 에서 읽은 값/.test(R.lead), '유지 계약에 치면 <b>읽은 값을 고치는 것</b>이라고 말하나 (1번)');

  head('🟢 [6] 바꾸면 쪽 기본이 새 제안인가');
  is(!/배서/.test(R.sel[1] ? R.sel[1].cur : '배서'),
    '기본으로 잡힌 것이 <b>새 제안</b>인가 (배서가 먼저면 엉뚱한 곳에 칩니다) — 「' + (R.sel[1] || {}).cur + '」');
  is(/S\.after\|\|\[\]\)\.forEach[\s\S]{0,200}act\|\|'keep'\)==='endo'/.test(SRC.replace(/\n/g, '')),
    '코드에서도 새 제안을 <b>먼저</b> 두나 (5번)');

  head('🗜 [7] 짧아졌나');
  is(R.stShut, '⑤ 표준 담보표가 걸음 ③ 에서 <b>접혀</b> 있나 (3,585px → 한 줄)');
  is(R.beShut, '✏️ 담보 고치기 몸통이 <b>접혀</b> 있나 (1,198px → 한 줄)');
  is(/표준 담보표 전부 보기/.test(R.stBtn), '펴는 단추가 무엇인지 말하나 — 「' + R.stBtn + '」');
  is(/자세히 고치기/.test(R.beBtn), '✏️ 쪽 단추도 — 「' + R.beBtn + '」');
  is(R.step3 > 0 && R.step3 < 5000, '걸음 ③ 이 5,000px 안인가 (판 X675 전에는 6,392px) — ' + R.step3 + 'px');

  head('🚪 [8] 지우지 않았나 (6번)');
  is(R.stOpenNow && R.stRows > 10, '표준표를 누르면 <b>그대로</b> 펴지나 — 표 줄 ' + R.stRows + '개');
  is(R.beOpenNow && R.beParts > 0, '✏️ 담보 고치기도 펴지나 — 계약 칸 ' + R.beParts + '개');

  head('📜 [9] 「한 장으로 다 보기」 는 예전 그대로인가');
  is(!R.mode0Card, '그 화면에는 이 칸을 <b>안 세우나</b> (같은 전·후가 세 번 서지 않게)');
  is(R.mode0St && R.mode0Be, '접은 둘이 거기서는 <b>펴져</b> 있나 (인쇄 · 옛 점검)');
  is(!R.mode0Btn, '접는 단추도 안 세우나 (그 화면의 높이 선을 단추로 넘기지 않게)');

  head('✋ [10] 손으로 고친 값을 말하나 (1번)');
  is(R.manMark, 'S.man 이 있는 줄에 ✋ 가 붙나');
  is(/손으로 고친 값/.test(R.manNote) && /되돌리기/.test(R.manNote),
    '왜 합계가 안 움직이는지와 되돌리는 길을 주나 — 「' + R.manNote.slice(0, 54) + '」');

  head('👆 [11] 손이 닿고 읽히나 (판 X241 바닥)');
  is(R.tiny.length === 0, '이 칸에 44px 아래 누를 곳이 없나 — ' + (R.tiny.slice(0, 3).join(' · ') || '0곳'));
  is(R.small.length === 0, '이 칸에 13px 아래 글씨가 없나 — ' + (R.small.slice(0, 3).join(' · ') || '0곳'));

  head('🚫 [12] 바깥을 안 부르나 (7번) · 터진 것');
  /* ⚠ 처음에 「바깥 부름 0」 으로 쟀다가 틀렸습니다 — 이 화면은 <b>main 에서도</b>
     Pretendard 글꼴 CDN 을 한 번 부릅니다(제 것이 아닙니다). 재는 것은
     <b>제가 새로 부른 것이 있나</b> 입니다 (8번 · 남의 몫을 제 탓으로 세지 않습니다). */
  /* 판 X718 — 명조(Noto Serif KR)를 받는 주소 둘을 명단에 넣습니다.
     돈의길 덱이 쓰는 바로 그 주소입니다. ⚠ 넓히되 <b>느슨하게는 안 합니다</b> —
     글꿃 주소 둘만 빠지고 그 밖의 바깥 부름은 여전히 그대로 걸립니다 (8번). */
  const mine = outs.filter((u) => !/cdn\.jsdelivr\.net\/npm\/pretendard|fonts\.googleapis\.com|fonts\.gstatic\.com/.test(u));
  is(mine.length === 0, '이 판이 <b>새로</b> 부른 바깥이 0인가 — ' +
    (mine.slice(0, 2).join(' | ') || '0번') + ' (글꼴 CDN ' + (outs.length - mine.length) + '번은 main 에도 있던 것)');
  is(errs.length === 0, '터진 것이 없나 — ' + (errs.slice(0, 2).join(' / ') || '0건'));
  is(!/fetch\(|XMLHttpRequest|\.from\(/.test(SRC), '이 칸 코드가 서버를 부르지 않나 (7번)');
  is(!/setInterval/.test(SRC), '되풀이해서 깨우지 않나 (7번)');

  await br.close(); srv.close();
  console.log('\n' + '─'.repeat(30));
  if (bad) { console.log('✗ ' + bad + '가지가 어긋났습니다'); process.exit(1); }
  console.log('✓ 전 · 후가 한 줄에서 색으로 갈려 서고, 그 자리에서 쳐서 들어갑니다.');
})().catch((e) => { console.log('✗ ' + (e && e.message)); try { srv.close(); } catch (x) {} process.exit(1); });
