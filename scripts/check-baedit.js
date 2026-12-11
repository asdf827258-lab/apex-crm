/* 보장 전·후 <b>만들기</b> 화면이 눈에 들어오는가.

   계약 여섯 건을 넣으면 만들기 화면이 <b>아홉 화면</b>이 됐다. 그런데
   사장님이 여기서 제일 많이 하는 일은 <b>유지·배서·해지를 누르는 것</b>이다.
   그 셋을 누르려고 여섯 번을 내려야 했다. 그래서 계약을 한 줄로 접었다.

   접는 것은 <b>숨기는 것과 다르다.</b> 접힌 줄에도 담보 수와 돈이 적혀
   있고, 펴면 전부 그대로 있다. 여기서 못 박는 것은 이렇다.

     1. 계약은 접혀 있는 것이 기본. 한 줄에 상품명·회사·담보 수·돈 둘·
        유지/배서/해지가 다 선다.
     2. 펴면 폼·납입줄·담보판이 그대로 나오고, 다시 접힌다.
     3. 접힘·펼침은 <b>계약 id</b> 로 기억한다. 번호로 들면 위의 계약을
        지웠을 때 <b>엉뚱한 계약</b>이 펴진다.
     4. <b>접힌 줄에서도 유지·배서·해지가 눌린다.</b> 이게 안 되면 접은
        의미가 없다 — 누르려고 매번 펴야 한다.
     5. 접힌 줄의 돈과 펼친 줄의 돈이 <b>같은 값</b>이다. 세는 자리가
        둘이면 두 숫자가 갈라지고, 고객 앞에서 어느 쪽이 맞는지 모른다.
     6. <b>「외 N개」 · 「그 밖에 N건」 으로 담보를 숨기지 않는다.</b>
        열일곱 건 중 일곱만 보이면 나머지 열 건은 사장님에게 「없는 것」이
        되고, 고객 앞에서 「이게 다입니다」 라고 말하게 된다. 실제로 이
        화면에 세 군데 있었다 — 담보 요약 · 비는 자리 · 채우는 자리.
     7. 위 띠는 자주 쓰는 것만. 나머지는 「⋯ 더보기」 안에 있고,
        밖을 누르면 닫힌다.
     8. 새로 만든 계약은 <b>펴진 채로</b> 나온다 — 적으려고 누른 것이다.  */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');

const ROOT = process.cwd();
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
               '.css': 'text/css; charset=utf-8' };
const srv = http.createServer((rq, rs) => {
  let p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  let f = path.join(ROOT, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'text/plain' });
  fs.createReadStream(f).pipe(rs);
});

let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = (t) => console.log('\n' + t);

(async () => {
  await new Promise(r => srv.listen(0, r));
  const br = await chromium.launch();
  const pg = await br.newPage({ viewport: { width: 1440, height: 900 } }); await pg.addInitScript(() => { window.BA_UI = 'pro'; });   /* 판 X746 — 이 자는 예전 네 걸음(자세히) 화면을 잽니다 · 작업대는 check-bawork */
  const errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  /* 판 X506 — 만들기가 네 걸음으로 나뉘었다. 이 자는 만들기 칸 전부를 보는 자라 「한 장으로 다 보기」 로 연다(안 그러면 높이 자가 ① 칸만 잼) */
  await pg.addInitScript(() => { window.BA_STEP_DEFAULT = 0; });
  /* 판 X630 — 두뇌가 쉬운판부터 열린다. 이 자는 예전 다섯 구역(전체 두뇌)을 보는 자라 전체로 연다 */
  await pg.addInitScript(() => { window.BA_BRAIN_DEFAULT = 'full'; });
  await pg.goto('http://127.0.0.1:' + srv.address().port + '/app/ba.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForTimeout(700);
  /* 견본 — 앱이 스스로 넣는 홍철호다. 실제 고객 이름이 아니다. */
  await pg.evaluate(() => { localStorage.clear(); doSample(); go('edit'); });
  await pg.waitForTimeout(500);

  const snap = () => pg.evaluate(() => ({
    h: document.body.scrollHeight,
    pols: [].slice.call(document.querySelectorAll('.pol')).map(function (p) {
      return {
        open: p.classList.contains('open'),
        nm: ((p.querySelector('.ph b') || {}).textContent || '').trim(),
        band: getComputedStyle(p).borderLeftColor,
        money: [].slice.call(p.querySelectorAll('.paym span')).map(function (s) { return s.textContent.replace(/\s+/g, ' ').trim(); }),
        forms: p.querySelectorAll('.f input').length,
        payl: p.querySelectorAll('.payl span').length,
        pad: p.querySelectorAll('.padshut, .pad').length,
        tg: p.querySelectorAll('.tg button').length
      };
    }),
    /* 화면 어디에도 「외 N개」 · 「그 밖에 N건」 이 없어야 한다 */
    cut: ((document.getElementById('app') || {}).textContent || '').match(/외\s*\d+\s*개|그\s*밖에\s*\d+\s*건/g) || [],
    gainN: document.querySelectorAll('.sum.gain .li').length,
    lossN: document.querySelectorAll('.sum.loss .li').length,
    side: getComputedStyle(document.querySelector('.side')).position
  }));

  head('[1] 계약은 접혀 있는 것이 기본 — 한 줄에 필요한 것이 다 선다');
  const A = await snap();
  is(A.pols.length >= 4, '견본을 넣으면 계약이 ' + A.pols.length + '건 선다');
  is(A.pols.every(p => !p.open), '여섯 건 모두 접혀 있다');
  is(A.pols.every(p => p.forms === 0 && p.pad === 0), '접힌 줄에는 입력칸·담보판이 안 그려진다 — 화면이 짧아진다');
  is(A.pols.every(p => p.nm.length > 0), '접혀 있어도 상품명이 다 보인다');

  head('[2] 접힌 줄의 돈은 <둘> · 펼친 줄과 같은 값');
  const two = A.pols.filter(p => p.money.length === 2).length;
  is(two === A.pols.length, '계약 ' + A.pols.length + '건 모두 돈이 <두 칸>이다 — 다섯을 늘어놓으면 어느 것이 중요한지 안 보인다');
  is(A.pols.every(p => /^월 /.test(p.money[0])), '첫 칸은 <월 보험료>다');
  is(A.pols.every(p => /앞으로|납입완료/.test(p.money[1])), '둘째 칸은 <앞으로 낼 돈>이다');

  head('[3] 펴면 그대로 나오고 · 다시 접힌다 · 값이 갈라지지 않는다');
  await pg.evaluate(() => { document.querySelectorAll('.pol .pcar')[1].click(); });
  await pg.waitForTimeout(300);
  const B = await snap();
  is(B.pols[1].open, '둘째 계약이 펴졌다');
  is(B.pols[1].forms >= 6, '펴니 입력칸이 ' + B.pols[1].forms + '개 나온다');
  is(B.pols[1].pad >= 1, '담보판도 그대로 나온다');
  is(B.pols.filter(p => p.open).length === 1, '누른 하나만 펴진다 — 나머지는 그대로 접혀 있다');
  /* 접힌 줄의 「월」 과 펼친 줄의 「월」 이 같은 값인가 */
  const mm = await pg.evaluate(() => {
    var p = document.querySelectorAll('.pol')[1];
    var mini = ((p.querySelector('.paym span') || {}).textContent || '').replace(/[^0-9]/g, '');
    var full = '';
    [].slice.call(p.querySelectorAll('.payl span')).forEach(function (s) {
      if (/^월 /.test(s.textContent) && !full) full = s.textContent.replace(/[^0-9]/g, '');
    });
    return { mini: mini, full: full };
  });
  is(mm.mini && mm.mini === mm.full, '접힌 줄과 펼친 줄이 <같은 월 보험료>를 말한다 (' + mm.mini + ' / ' + mm.full + ')');
  await pg.evaluate(() => { document.querySelectorAll('.pol .pcar')[1].click(); });
  await pg.waitForTimeout(250);
  is(!(await snap()).pols[1].open, '다시 누르면 접힌다');

  head('[4] 접힘·펼침은 <계약 id> 로 기억한다 — 위를 지워도 안 엉킨다');
  const keep = await pg.evaluate(() => {
    document.querySelectorAll('.pol .pcar')[2].click();          /* 셋째를 편다 */
    var openName = ((document.querySelectorAll('.pol')[2].querySelector('.ph b')) || {}).textContent.trim();
    window.confirm = function () { return true; };
    delPol('before', 0);                                          /* 첫째를 지운다 */
    return openName;
  });
  await pg.waitForTimeout(350);
  const C = await snap();
  const nowOpen = C.pols.filter(p => p.open).map(p => p.nm);
  is(nowOpen.length === 1 && nowOpen[0] === keep,
     '위 계약을 지워도 펴 둔 것은 그대로 「' + keep + '」 — 지금 ' + (nowOpen[0] || '(없음)'));
  await pg.evaluate(() => { localStorage.clear(); doSample(); go('edit'); });
  await pg.waitForTimeout(400);

  head('[5] 접힌 줄에서 유지·배서·해지가 눌린다 — 이게 안 되면 접은 뜻이 없다');
  const act = await pg.evaluate(() => {
    var before = S.before[0].act;
    var p = document.querySelectorAll('.pol')[0];
    var btn = [].slice.call(p.querySelectorAll('.tg button')).filter(function (b) { return b.textContent.indexOf('해지') >= 0; })[0];
    var folded = !p.classList.contains('open');
    if (btn) btn.click();
    return { folded: folded, before: before, after: S.before[0].act, had: !!btn };
  });
  await pg.waitForTimeout(300);
  is(act.folded && act.had, '접힌 줄에 유지·배서·해지 단추가 있다');
  is(act.before !== 'cancel' && act.after === 'cancel', '접힌 채로 눌러 「' + act.before + '」 → 「' + act.after + '」 로 바뀐다');
  const D = await snap();
  is(!D.pols[0].open, '눌러도 줄이 펴지지 않는다 — 자리가 안 튄다');

  head('[6] 왼쪽 색 띠가 유지·배서·해지마다 다르다 — 글자 없이 색으로 센다');
  const bands = await pg.evaluate(() => {
    S.before[0].act = 'keep'; S.before[1].act = 'endo'; S.before[2].act = 'cancel'; save(); render();
    return [].slice.call(document.querySelectorAll('.pol')).slice(0, 3)
      .map(function (p) { return getComputedStyle(p).borderLeftColor; });
  });
  await pg.waitForTimeout(200);
  is(new Set(bands).size === 3, '유지·배서·해지의 띠 색이 셋 다 다르다 — ' + bands.join(' / '));
  is(bands.every(b => b !== 'rgb(229, 232, 235)'), '셋 다 회색(기본)이 아니다');

  head('[7] 「외 N개」 · 「그 밖에 N건」 으로 담보를 숨기지 않는다');
  const E = await pg.evaluate(() => {
    /* 담보판을 펴서 요약 칩까지 다 그려 본다 */
    S.polOpen = {}; S.before.forEach(function (p) { S.polOpen[p.id] = true; });
    S.after.forEach(function (p) { S.polOpen[p.id] = true; });
    save(); render();
    var C = calc(), D = diff(C);
    return {
      cut: (document.getElementById('app').textContent || '').match(/외\s*\d+\s*개|그\s*밖에\s*\d+\s*건/g) || [],
      gainN: document.querySelectorAll('.sum.gain .li').length, gain: D.gain.length,
      lossN: document.querySelectorAll('.sum.loss .li').length, loss: D.loss.length,
      chips: document.querySelectorAll('.padsum span').length
    };
  });
  await pg.waitForTimeout(250);
  is(E.cut.length === 0, E.cut.length ? ('아직 자르는 자리가 있다 — ' + E.cut.join(' / ')) :
     '만들기 화면 어디에도 「외 N개」·「그 밖에 N건」 이 없다');
  is(E.gainN === E.gain, '채우는 자리 ' + E.gain + '건이 <전부> 서 있다 (' + E.gainN + '개)');
  is(E.lossN === E.loss, '비는 자리 ' + E.loss + '건이 <전부> 서 있다 (' + E.lossN + '개)');

  head('[8] 숨긴 단추가 없나 · 붙박이 띠가 가벼운가 · 묶음마다 이름표가 있나');
  /* ⚠⚠ <b>사장님 말씀이 이 자를 뒤집었습니다</b> (2026-12-03 · 판 X712)
     — 「<b>메뉴 숨기지말고 다 보여주고 칸 재배치해</b>」.
     여기 있던 것은 「위 띠는 자주 쓰는 것만 · 나머지는 <b>⋯ 더보기 안에</b>」 였습니다.
     그때(판 X541)는 단추 열하나가 한 줄에 늘어서 어느 것이 오늘 쓰는 것인지
     안 보여서 뚜껑을 덮었습니다. 그런데 뚜껑 안의 <b>여섯</b>은 눌러 열지 않으면
     <b>있는 줄도 모르는</b> 것이 되었습니다 — 사장님이 그걸 보신 것입니다.
     ★ 이제 <b>뚜껑은 없습니다.</b> 대신 묶음마다 <b>이름표</b>를 달아 갈랐습니다
       (📤 내보내기 · 💾 저장·불러오기 · 🧠 더 깊이 · 🛠 손보기).
     ★ 그래서 이 자가 지키는 것도 바뀝니다 — 전에는 「몇 개가 뚜껑 안에 있나」,
       이제는 <b>「숨은 것이 0개인가 · 붙박이 띠가 가벼운가 · 이름표가 있나」</b>.
       <b>둘 다 「열한 개 한 줄」 로 돌아가는 것을 막습니다</b> — 막는 길만 바뀌었습니다. */
  const bar = await pg.evaluate(() => {
    const vis = (e) => e.offsetParent !== null;
    const grp = [].slice.call(document.querySelectorAll('.bgs .bg'));
    return {
      /* 붙박이 띠(.bar) 안에 남은 단추 — 네 걸음뿐이어야 가볍습니다 */
      top: [].slice.call(document.querySelectorAll('.bar button')).filter(b => vis(b)).length,
      /* 묶음 수 · 묶음마다 이름표가 있나 */
      grp: grp.length,
      lab: grp.filter(g => ((g.querySelector('.bgl') || {}).textContent || '').trim()).length,
      /* 가장 큰 묶음이 몇 개인가 — 한 묶음에 다 몰면 도로 「열한 개 한 줄」 입니다 */
      max: grp.reduce((m, g) => Math.max(m, g.querySelectorAll('button').length), 0),
      /* ★★ 숨은 단추 — 띠와 묶음 어디에도 뚜껑이 없어야 합니다 */
      hid: [].slice.call(document.querySelectorAll('.bar button,.bgs button,.bar2 button'))
             .filter(b => !vis(b) && !b.hidden).length,
      more: document.querySelectorAll('#barMoreBox button').length
    };
  });
  is(bar.hid === 0, '★★ <b>뚜껑 안에 숨은 단추가 0개</b>다 (' + bar.hid + ') — 사장님 말씀 「메뉴 숨기지말고 다 보여주고」');
  is(bar.more === 0, '「⋯ 더보기」 상자가 <b>없어졌다</b> (' + bar.more + '개)');
  is(bar.top <= 6, '붙박이 띠에 남은 단추가 ' + bar.top + '개다 — 네 걸음만 따라오면 됩니다');
  is(bar.grp >= 3 && bar.lab === bar.grp, '묶음 ' + bar.grp + '개가 <b>저마다 이름표</b>를 달았다 (' + bar.lab + ')');
  is(bar.max <= 7, '가장 큰 묶음이 ' + bar.max + '개다 — 한 줄에 열한 개로 돌아가지 않았다');
  /* ⬇ <b>판 X712 이전의 자리</b>입니다 — 지우지 않고 글로 남깁니다. 뚜껑(⋯ 더보기)을
     다시 덮게 되는 날이 오면 이 다섯을 되살리면 됩니다 (사장님 말씀 「함수를 지우지
     마십시오」). 판 X541 때 기준을 5 → 6 으로 올렸던 까닭도 함께 남깁니다 —
     「파일로저장 옆에 원래 고객 파일에 저장 있었는데 그 칸 다시 확인」(2026-11-24).
       is(bar.top <= 6,   '위 띠에 늘 보이는 단추가 N개다 — 예전에는 열한 개였다');
       is(bar.more >= 5,  '나머지 N개가 「⋯ 더보기」 안에 있다');
       is(!bar.openBefore,'처음에는 닫혀 있다');
       barMore(true)   → '누르면 열린다'
       밖을 누르면     → '닫힌다 — 열어 둔 채로 두면 아래가 가려진 줄 모른다'      */

  head('[9] 새로 만든 계약은 펴진 채로 나온다');
  const nw = await pg.evaluate(() => {
    var n0 = S.after.length;
    addPol('after');
    var pols = [].slice.call(document.querySelectorAll('.pol'));
    return { was: n0, now: S.after.length, lastOpen: pols[pols.length - 1].classList.contains('open') };
  });
  await pg.waitForTimeout(250);
  is(nw.now === nw.was + 1 && nw.lastOpen, '「+ 제안 더하기」 로 만든 계약은 <펴진 채로> 선다 — 적으려고 누른 것이다');

  head('[10] 화면이 실제로 짧아졌다 · 옆 칸은 붙박이다');
  await pg.evaluate(() => { localStorage.clear(); doSample(); go('edit'); });
  await pg.waitForTimeout(400);
  const F = await snap();
  /* 2026-10 — 담보 6줄(비급여 암주요치료비 · 골절·화상 다섯)이 늘어 약 +670px.
     늘어난 것은 <b>적을 칸</b>이지 군살이 아니다 — 그만큼만 기준을 옮긴다. */
  /* 2026-11 판 X319 — 요즘 담보 6줄 + 연금 칸 한 줄(국민 · 개인 · 받는 나이 · 유족)이 늘어 약 +530px. 적을 칸이다 */
  /* 2026-11 판 X330 — ③ 추가 보험 위에 「상품 제안서 PDF」 칸(고르기 + 끌어다 놓기) 한 칸 +약 90px. 적을 칸이다 */
  /* 2026-11 판 X349 — 시나리오 아래 「숨은 · 미청구 보험금 조회」 칸(조회일 · 숨은 · 미청구 건수·금액 · 메모 한 줄) +약 120px. 적을 칸이다 */
  /* 2026-11 판 X357 — 담보 칸 여섯(뇌혈관 · 심혈관 · 순환계 주요치료비 · 특정 심장질환 · 간호간병통합 · 장기요양 진단비) +약 570px. 실제 제안서에 있는데 적을 칸이 없던 담보다 */
  is(F.h < 10500, '계약 6건 · 화면 높이 ' + F.h + 'px (' + (F.h / 900).toFixed(1) + '화면) — 담보 77가지 · 연금 · 제안서 · 미청구 칸 기준 10,500px 안이다');
  is(F.side === 'sticky', '옆 요약 칸은 <붙박이>라 내려도 따라온다');

  head('[11] 자동 보장분석이 다섯 칸으로 나뉜다 — 화면에도 종이에도 전부 선다 (판 X773)');
  await pg.evaluate(() => { localStorage.clear(); doSample(); showPanel('fit'); go('edit'); });
  await pg.waitForTimeout(500);
  const fit = await pg.evaluate(() => ({
    tabs: [].slice.call(document.querySelectorAll('.ftb')).map(b => (b.textContent || '').replace(/\s+/g, ' ').trim()),
    secs: document.querySelectorAll('.fitsec').length,
    open: [].slice.call(document.querySelectorAll('.fitsec')).filter(x => x.offsetParent !== null).length,
    keys: [].slice.call(document.querySelectorAll('.fitsec')).map(x => x.getAttribute('data-k'))
  }));
  is(fit.tabs.length >= 5, '칸이 ' + fit.tabs.length + '개 서 있다 — ' + fit.tabs.map(t => t.slice(0, 8)).join(' / '));
  is(fit.secs === fit.tabs.length, '칸 수와 구역 수가 같다 (' + fit.tabs.length + ' / ' + fit.secs + ') — 단추만 있고 내용이 없는 칸이 없다');
  is(fit.open === fit.secs, '칸이 <전부> 이어서 보인다 — 접힌 칸 없음 (지금 ' + fit.open + '/' + fit.secs + '칸)');
  const jump = await pg.evaluate(() => {
    fitTab('cap');
    const on = document.querySelector('.ftb.on');
    return { vis: [].slice.call(document.querySelectorAll('.fitsec')).filter(x => x.offsetParent !== null).length,
             on: on ? on.getAttribute('onclick') : '' };
  });
  await pg.waitForTimeout(700);
  const capTop = await pg.evaluate(() => Math.round(document.querySelector('.fitsec[data-k=cap]').getBoundingClientRect().top));
  is(jump.vis === fit.secs && /cap/.test(jump.on) && capTop >= -5 && capTop < 200,
     '4번을 누르면 다른 칸을 닫지 않고 <그 칸으로 간다> — 보이는 칸 ' + jump.vis + ' · 그 칸 위끝 ' + capTop + 'px');
  await pg.emulateMedia({ media: 'print' });
  await pg.waitForTimeout(250);
  const fp = await pg.evaluate(() => [].slice.call(document.querySelectorAll('.fitsec'))
    .filter(x => getComputedStyle(x).display !== 'none').length);
  is(fp === fit.secs, '인쇄하면 다섯 칸이 <전부> 나온다 (' + fp + '/' + fit.secs + ') — 진단서는 통째로 드리는 종이다');
  await pg.emulateMedia({ media: 'screen' });
  await pg.waitForTimeout(200);

  head('[12] 윤시현의 두뇌 — 되받아침까지 주고받는 대본이 있다 · 겁주지 않는다');
  await pg.evaluate(() => { showPanel('brain'); });
  await pg.waitForTimeout(500);
  const rp = await pg.evaluate(() => {
    var cards = document.querySelectorAll('.bn').length;
    var deck = document.querySelectorAll('.brp').length;
    var turns = document.querySelectorAll('.brp .brc').length;
    /* 고객에게 그대로 하는 말에서 <b>겁주는 말투</b>가 빠졌는지 */
    var you = [].slice.call(document.querySelectorAll('.byou')).map(function (x) { return x.textContent; }).join(' ');
    var hard = (you.match(/한 푼도 안 나옵니다|그냥 사라집니다|아무도 안 냅니다|아예 없으십니다|정리 대상이 아닙니다/g) || []);
    return { cards: cards, deck: deck, turns: turns, hard: hard, you: you.length };
  });
  is(rp.deck >= 5, '카드 ' + rp.cards + '개 가운데 ' + rp.deck + '개에 롤플레잉 대본이 붙어 있다');
  is(rp.turns >= rp.deck * 2, '되받아침이 모두 ' + rp.turns + '번 — 한 방향 대본이 아니다');
  is(rp.hard.length === 0, rp.hard.length ? ('아직 겁주는 말이 남아 있다 — ' + rp.hard.join(' / ')) :
     '「이 고객에게」 에서 겁주는 말투가 빠졌다 (글자 ' + rp.you + '자)');
  const soft = await pg.evaluate(() => {
    var t = [].slice.call(document.querySelectorAll('.byou')).map(function (x) { return x.textContent; }).join(' ');
    return { keep: /안 열리는|맡는 자리가 아닙니다|두시는 편이|들어오지 않습니다/.test(t) };
  });
  is(soft.keep, '같은 사실을 <부드러운 말>로 옮겨 두었다');

  head('[13] 추가 보험은 부위별로만 — 기존 보험은 전부 보기가 그대로');
  await pg.evaluate(() => {
    closePanel();
    S.polOpen = {}; S.after.forEach(function (p) { S.polOpen[p.id] = true; });
    S.before.forEach(function (p) { S.polOpen[p.id] = true; });
    S.padOpen['after0'] = true; S.padOpen['before0'] = true; save(); render();
  });
  await pg.waitForTimeout(500);
  const part = await pg.evaluate(() => {
    function selOf(pol) {
      var g = pol.querySelector('.gsel');
      if (!g) return null;
      return {
        all: [].slice.call(g.querySelectorAll('button')).filter(function (b) { return /전부 보기/.test(b.textContent); }).length,
        parts: g.querySelectorAll('button').length,
        pads: pol.querySelectorAll('.pad').length,
        note: pol.querySelectorAll('.gnote').length
      };
    }
    var pols = [].slice.call(document.querySelectorAll('.pol'));
    var b = null, a = null;
    pols.forEach(function (p) {
      var s = selOf(p); if (!s) return;
      if (p.classList.contains('new')) { if (!a) a = s; } else if (!b) b = s;
    });
    return { before: b, after: a, groups: STD.length };
  });
  is(part.after && part.after.all === 0, '추가 보험에는 「전부 보기」 단추가 없다');
  is(part.after && part.after.parts === part.groups,
     '부위 단추가 ' + (part.after ? part.after.parts : 0) + '개 — 묶음 ' + part.groups + '개 전부다. 고를 자리가 안 빠진다');
  is(part.after && part.after.pads === 1, '한 번에 <부위 하나>만 펴진다 (지금 ' + (part.after ? part.after.pads : 0) + '개)');
  is(part.after && part.after.note === 1, '안 보이는 담보가 <다른 부위 칸에 있다>고 적어 둔다 — 없어진 것이 아니다');
  is(part.before && part.before.all === 1, '기존 보험에는 「전부 보기」가 그대로 있다 — 읽어 온 것을 훑는 자리다');

  /* ── [14] 보험료 칸은 <b>원</b>, 담는 값은 <b>만원</b> ────────────────
     2026-10-23 · 판 X165 · 사장님 말씀 「만원단위 표기 말고 원 단위로
     표기해줘 … 새로 입력 넣는 칸에 봐봐」.

     ★★ 이 자리에서 <b>만 배</b>가 틀리면 고객 앞에서 「50만원」 이 「50억」
     으로 찍힙니다 (CLAUDE.md 4번 · 실제로 있었던 사고). 그래서 적는 칸만
     원으로 바꾸고 <b>담는 값은 만원 그대로</b> 뒀습니다 — 이 자가 그것을
     지킵니다. 담는 값이 원으로 바뀌는 순간 여기서 빨간불입니다.

     ★ <b>쉼표</b>를 반드시 봅니다. 「124,000」 을 그냥 parseFloat 에 주면
     124 가 됩니다 — <b>천 배</b>입니다. 원으로 적으면 쉼표가 사람의
     버릇이라, 안 지우면 바꾸자마자 사고가 납니다.

     ★ 담보금액은 <b>만원 그대로</b>여야 합니다 (2026-10-23 사장님 결정).  */
  head('[14] 보험료 칸은 원으로 적고, 담는 값은 만원 그대로인가');
  {
    const M = await pg.evaluate(async () => {
      const O = {};
      /* ① 바꾸는 손 */
      O.has = ['wonOfMan','manOfWon','wonEcho','wonBox'].every(n => typeof window[n] === 'function');
      O.toWon = wonOfMan('12.4');
      O.toMan = manOfWon('124000');
      O.comma = manOfWon('124,000');
      O.wonTxt = manOfWon('124,000원');
      O.trip = ['124000','123456','5000','0','50000000'].map(v => wonOfMan(manOfWon(v))).join(',');
      O.empty = [wonOfMan(''), manOfWon(''), wonEcho('')].join('|');
      O.echo = wonEcho('124000');
      O.echo0 = wonEcho('1240000');
      O.echoBig = wonEcho('120000000');
      /* ② 담는 값을 아래쪽(fee)이 만원으로 읽는가 — 양쪽이 같은 뜻이어야 한다 */
      O.fee = fee(num(manOfWon('124000')));
      /* ③ 사람처럼 친다 */
      const el = Array.prototype.slice.call(document.querySelectorAll('input'))
        .find(x => (x.getAttribute('oninput')||'').indexOf(',"premMan"') >= 0);
      if (el) {
        O.unit = (el.parentElement.querySelector('i')||{}).textContent || '';
        O.shown = el.value;
        el.focus(); el.value = '124,000';
        el.dispatchEvent(new Event('input', { bubbles: true }));
        await new Promise(r => setTimeout(r, 250));
        O.stored = String(S.before[0].premMan);
        /* ★ 그 칸의 <b>제 되읽기</b>를 집는다 — 아무 .wec 이나 집으면 월 소득(450만원)을
           제 되읽기로 착각한다. 실제로 한 번 그랬다 (8번 · 헛것을 잡는 자가 더 나쁘다) */
        const e = el.closest('.uw') ? el.closest('.uw').querySelector('.wec') : null;
        O.liveEcho = e ? e.textContent : '';
        /* 0 을 하나 더 쳐 보면 되읽기가 바뀌는가 */
        el.value = '1,240,000';
        el.dispatchEvent(new Event('input', { bubbles: true }));
        await new Promise(r => setTimeout(r, 250));
        O.liveEcho2 = e ? e.textContent : '';
        O.stored2 = String(S.before[0].premMan);
        /* ★ <b>계약 머리의 칩</b>도 같이 바뀌는가 (판 X168 · 사장님 말씀 「고쳐줘」).
           전에는 보험료를 쳐 넣는 동안 바로 위가 「월 미입력」 그대로였습니다 —
           고객 앞에서 금액을 적는데 위가 「미입력」 이면 안 들어간 줄 압니다 (1번). */
        const chip = document.getElementById('pm_before_0');
        O.chip = chip ? chip.textContent.replace(/\s+/g, ' ').trim() : '(칩 없음)';
      } else O.noInput = true;
      /* ④ 담보금액은 만원 그대로인가 */
      O.covUnit = (typeof UNIT_LB !== 'undefined') ? UNIT_LB.L : '';
      return O;
    });

    is(M.has, '바꾸는 손 넷이 다 있다 — wonOfMan · manOfWon · wonEcho · wonBox');
    is(M.toWon === '124000', '만원 → 원 — 12.4 → ' + M.toWon);
    is(M.toMan === '12.4', '원 → 만원 — 124000 → ' + M.toMan);
    is(M.comma === '12.4', '★ <b>쉼표를 쳐도 천 배가 안 틀린다</b> — 「124,000」 → ' + M.comma);
    is(M.wonTxt === '12.4', '「원」 글자를 붙여도 같다 — 「124,000원」 → ' + M.wonTxt);
    is(M.trip === '124000,123456,5000,0,50000000', '되돌려도 같은 수다 — ' + M.trip);
    is(M.empty === '||', '빈칸은 <b>빈칸으로</b> 둔다 — 0 으로 메우지 않는다 (1번)');
    is(M.echo === '= 12만 4,000원', '되읽기 — 124000 → ' + M.echo);
    is(M.echo0 === '= 124만원', '★ 0 을 하나 더 치면 되읽기가 <b>달라진다</b> — ' + M.echo0);
    is(M.echoBig === '= 1억 2,000만원', '억도 사람 말로 — ' + M.echoBig);
    is(M.fee === '124,000원', '담은 값을 아래쪽이 <b>만원으로</b> 읽는다 — fee → ' + M.fee);
    is(!M.noInput, '월 납입보험료 칸을 찾았다');
    is(M.unit === '원', '칸의 단위 글자가 <b>원</b>이다 — 「' + M.unit + '」');
    is(M.shown === '12400', '견본 1.24만원이 칸에는 <b>12400</b> 으로 선다 — ' + M.shown);
    is(M.stored === '12.4', '★★ 「124,000」 을 쳤을 때 <b>담기는 값은 만원</b>(12.4)이다 — ' + M.stored +
       ' (여기가 원이 되면 저장해 둔 고객 자료가 전부 만 배 틀립니다 · 4번)');
    is(M.liveEcho === '= 12만 4,000원', '치는 대로 <b>그 자리에서</b> 되읽어 준다 — ' + M.liveEcho);
    is(M.liveEcho2 === '= 124만원' && M.stored2 === '124',
       '★ 0 을 하나 더 치면 되읽기도 담긴 값도 <b>같이</b> 바뀐다 — ' + M.liveEcho2 + ' · ' + M.stored2);
    is(M.covUnit === '만원', '★ <b>담보금액은 만원 그대로</b>다 — 사장님이 「보험료 칸만」 으로 고르셨다');
    is(/1,240,000원/.test(M.chip) && !/미입력/.test(M.chip),
       '★ 치는 대로 <b>계약 머리의 칩</b>도 같이 바뀐다 — 「' + M.chip + '」');
  }

  head('[15] 조용한가');
  is(errs.length === 0, errs.length ? ('콘솔 에러 — ' + errs.join(' / ')) : '콘솔에 에러가 없다');

  console.log('\n──────────────────────────────');
  console.log(bad ? ('✗ ' + bad + '가지 빨간불') :
    '만들기 화면 점검 통과 — 접어도 아무것도 안 숨습니다.');
  await br.close(); srv.close();
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); srv.close(); process.exit(1); });
