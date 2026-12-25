#!/usr/bin/env node
/* =====================================================================
 * check-wkrg.js — 판 X1132 · 🗺 <b>이번 주 일정에 그 동네를 붙였나</b>
 *
 * 사장님 말씀 (2026-12-22) 「지도 이번 주 동선」 ·
 *   앞서 (2026-12-21) 「이번주 스케줄 / 지역동선 추천 잘 되어 있는거,
 *   <b>어떻게 활용할지 계획짜서</b> 해주고」.
 *
 * 둘 다 잘 서 있었는데 서로를 몰랐습니다 — 모레 분당구에 약속이 있어도
 * 이번 주 칸은 그 줄만 적었습니다. 한 번 나가서 한 건만 하고 돌아왔습니다.
 *
 * ★ <b>무엇을 지키는가</b> (8번 — 클래스·함수 이름이 아니라 눈에 보이는 결과)
 *   ① 모레 약속 줄 밑에 그 동네와 「몇 분 더」 가 선다
 *   ② 눌러서 그 동네 명단이 열린다
 *   ③ <b>오늘은 안 붙는다</b> — 🗺 「오늘 어디로?」 가 이미 말합니다 (겹침 금지)
 *   ④ 동네를 모르는 분껜 <b>아무 말도 안 짓는다</b> (1번)
 *   ⑤ 글씨 15px 바닥 (판 X1071)
 *
 * ⚠ 「지난 날엔 안 붙는다」 는 <b>일부러 안 잽니다</b> — 달력이 지난 날 약속을 아예 안 담아
 *   늘 초록인 헛알람이 됩니다 (8번).
 * ⚠ 칸마다 <b>「그 약속이 <u>그 시각으로</u> 화면에 서나」 를 먼저 묻습니다</b> — 안 물으면 줄이 없는
 *   날에도 「안 붙었다」 가 초록이 됩니다. 실제로 두 번 그랬습니다(줄이 아예 없을 때 · 아무 시각이나 받을 때).
 *
 * ⚠ <b>되돌림이 네 개만 웁니다</b> — 솔직히 적습니다.
 *   ① 동네 줄을 안 붙이면 9건 · ② 오늘에도 붙이면 1건 · ③ 약속 당사자를 안 빼면 1건 ·
 *   ④ 글씨를 13px 로 줄이면 1건이 웁니다.
 *   「동네 모르는 분껜 안 짓는다」(5c)만은 한 줄 되돌리기로 울릴 수 없었습니다 — 그 자리를
 *   <b>세 겹</b>이 따로 막고 있어(줄의 울타리 · recBy 의 동네 거르개 · 단계 거르개) 하나를 풀어도
 *   나머지가 잡습니다. 5c 는 결과를 제대로 재고 있고 5a·5b 가 헛초록을 막지만,
 *   <b>그 한 겹만 무너졌을 때 울어 주는 자는 아직 없습니다.</b>
 * ===================================================================== */
'use strict';
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');

/* 걸개는 여기 한 곳 */
const SEL = { week: '#hv2Week', line: '.wknr-b', sheet: '.rt5', go: '.rt-go' };

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml' };
const GS = fs.readFileSync(path.join(__dirname, 'check-gone.js'), 'utf8');
const g0 = GS.indexOf('const NM = ['), g1 = GS.indexOf('\n};\n', GS.indexOf('const SEED = ('));
const { NM, DB, SEED } = new Function(GS.slice(g0, g1 + 3) + '\nreturn { NM, DB, SEED };')();

const out = [];
const ok = (n, p, i) => out.push({ n, p: !!p, i: i == null ? '' : String(i) });

(async () => {
  const srv = http.createServer((q, s) => {
    const u = decodeURIComponent(q.url.split('?')[0]);
    const f = path.join(ROOT, u === '/' ? 'index.html' : u);
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { s.writeHead(404); return s.end(); }
    s.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(s);
  }).listen(0);
  const port = srv.address().port, b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 420, height: 1000 }, deviceScaleFactor: 1 });
  await c.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
  /* ★ 판 X1207 — 시계를 <b>평일 수요일 낮(한국 12시)</b>으로 못 박습니다 (CLAUDE.md 8번 「날짜를 걸개로 삼지 마십시오」).
     「모레」 약속을 이번 주 칸에서 찾는데, 한국이 <b>토 · 일요일</b>이면 모레가 다음 주로 넘어가
     (2026-12-26 토 → 모레 12-28 월) 앱은 멀쩡한데 이 자가 9건 빨간불이었습니다.
     박는 길은 lib-clock 한 곳입니다 — playwright clock 을 따로 쓰지 않습니다 (check-clockhome [9]). */
  await require('./lib-clock').pinIso(c, '2026-12-23T03:00:00Z');
  const pg = await c.newPage();
  const errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 90)));
  await pg.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForFunction(() => typeof window.OS !== 'undefined' && typeof window.go === 'function', { timeout: 180000 });
  await pg.waitForTimeout(2600);
  await pg.evaluate(SEED, { NM, DB }); await pg.waitForTimeout(1200);

  /* 견본 — 모레 수지구 약속(그쪽에 다른 분이 더 있음) · 어제 수지구 약속 · 내일 동네 모르는 분 약속 */
  const sown = await pg.evaluate(() => {
    /* ★ 오늘은 <b>앱의 cmToday()</b> 에 묻습니다 — 날을 제 손으로 만들지 않습니다 (5번 · check-clockfree).
       이 그릇의 시계(UTC)로 세면 한국이 이미 다음 날인 15시(UTC) 뒤에는 하루가 어긋나,
       매일 그 시각부터 CI 가 빨개집니다. 실제로 그랬습니다. */
    const T0 = cmToday();
    const base = new Date(T0 + 'T00:00:00Z');
    /* 하루씩 옮기는 셈만 여기서 합니다 — 기준은 위의 cmToday() 입니다 */
    const ds = n => new Date(base.getTime() + n * 86400000).toISOString().slice(0, 10);
    const db = AR.db || [], sj = db.filter(r => r && r.region === '수지구');
    if (sj.length < 2) return null;
    sj[0].appt = ds(2) + 'T14:00';          /* 모레 — 서야 함 */
    sj[1].appt = ds(-1) + 'T09:00';         /* 어제 — 안 서야 함 */
    /* ★ 동네 모르는 분을 <b>둘</b> 만듭니다 — 일부러 그렇습니다.
       한 분만 두면 「그쪽에 더 갈 분」 이 0이라 막는 자를 풀어도 줄이 안 서서,
       「안 적는다」 가 <b>늘 초록</b>이 됩니다(거짓 초록). 실제로 그랬습니다 (8번). */
    const td = db.find(r => r && r.region === '분당구');
    if (td) td.appt = ds(0) + 'T16:00';     /* 오늘 — 안 서야 합니다 */
    /* ⚠ <b>수지구는 건드리지 않습니다</b> — 여기서 수지구 한 분의 동네를 지웠더니
       아래 「명단이 그 동네 분들이다」 가 엉켰습니다. 다른 동네에서 둘을 고릅니다. */
    const noAll = db.filter(r => r && r.region && r.region !== sj[0].region && r !== td).slice(0, 2);
    noAll.forEach(r => { r.region = ''; r.dong = ''; });
    if (noAll[0]) noAll[0].appt = ds(1) + 'T11:00';
    try { hmStepsFresh(); HOME_V2.paint(); osGuideClose(); } catch (e) { }
    return { rg: sj[0].region, id: sj[0].id, noRg: noAll.length, today: !!td, td: T0 };
  });
  if (!sown) { console.log('✗ 견본을 못 세웠습니다 — 수지구 두 분이 필요합니다'); process.exit(1); }
  await pg.waitForTimeout(2200);

  /* ★ 칸을 <b>단추를 눌러</b> 엽니다 — 함수를 부르면 사장님이 못 여는 자리도 초록이 됩니다 (8번) */
  const openWeek = async () => {
    for (let i = 0; i < 4; i++) {
      const got = await pg.evaluate(() => {
        if (document.querySelector('#hv2Week')) return true;
        const b = [...document.querySelectorAll('button')].filter(e => e.offsetParent)
          .find(e => /이번 주/.test(e.innerText || ''));
        if (b) { b.click(); return false; }
        return null;
      });
      if (got === true) return true;
      await pg.waitForTimeout(1500);
    }
    return await pg.evaluate(() => !!document.querySelector('#hv2Week'));
  };
  const openDay = async (off) => {
    await openWeek();
    await pg.evaluate((a) => {
      /* 월=0 인 자리. 앱이 말하는 오늘로 셉니다 (위와 같은 까닭) */
      const i = ((new Date(a.td + 'T00:00:00Z').getUTCDay() + 6) % 7) + a.o;
      if (i >= 0 && i < 7) HOME_V2.day(i);
    }, { o: off, td: sown.td });
    await pg.waitForTimeout(1900);
    return await pg.evaluate((S) => {
      const w = document.querySelector(S.week);
      const nr = [...document.querySelectorAll(S.line)].filter(e => e.offsetParent);
      const body = w ? (w.innerText || '').replace(/\s+/g, ' ') : '';
      /* ⚠ <b>심은 그 시각</b>을 찾습니다 — 아무 시각이나 받으면 「매일 하는 일」 의 시각도
         통과해 「약속이 섰다」 가 늘 초록이 됩니다 (8번). 실제로 그랬습니다. */
      return { week: !!w, n: nr.length, txt: nr.map(e => (e.innerText || '').replace(/\s+/g, ' ').trim()),
        body: body };
    }, SEL);
  };

  const D2 = await openDay(2);
  ok('1a 이번 주 칸이 「📆 이번 주」 단추로 열린다', D2.week, D2.week ? '' : '안 열림');
  if (!D2.week) {   /* 칸이 없으면 아래 시험은 <b>거짓 초록</b>이 됩니다 — 그냥 멈춥니다 (8번) */
    await b.close(); srv.close();
    console.log('  ✗ 1a 이번 주 칸이 「📆 이번 주」 단추로 열린다 ← 안 열림');
    console.log('\n✗ 1건 어긋남 — 칸이 안 서면 나머지는 재 봐야 거짓입니다');
    process.exit(1);
  }
  ok('1b 모레 <b>14:00 약속</b> 줄 밑에 🗺 동네 줄이 선다', D2.body.indexOf('14:00') >= 0 && D2.n === 1, D2.n + '개 · ' + (D2.body || '').slice(0, 90));
  ok('1c 그 동네 이름과 「몇 분 더」 를 적는다', D2.n === 1 && /수지구/.test(D2.txt[0]) && /\d+분\s*더/.test(D2.txt[0]), D2.txt[0] || '');
  ok('1d 「이분 말고」 라고 밝힌다 — 명단에는 약속 당사자도 들어 있다', D2.n === 1 && /이분 말고/.test(D2.txt[0]), D2.txt[0] || '');

  /* ③ 오늘은 안 붙는다 */
  const D0 = await openDay(0);
  ok('3a 오늘 <b>16:00 약속</b>이 화면에 선다 (안 서면 아래가 헛초록)', D0.body.indexOf('16:00') >= 0, (D0.body || '').slice(0, 80));
  ok('3b 그래도 동네 줄은 안 붙는다 — 🗺 「오늘 어디로?」 가 이미 말한다', D0.body.indexOf('16:00') >= 0 && D0.n === 0, D0.n + '개');

  /* ④ 지난 날 — <b>재지 않습니다.</b> 달력(mcalItems)이 지난 날에는 약속을 아예 안 담습니다
       (어제 칸엔 「매일 하는 일」 뿐). 그래서 「지난 날엔 안 붙는다」 는 <b>결코 울 수 없는 칸</b>이라
       넣어 두면 늘 초록인 헛알람이 됩니다 (8번). 코드의 day <= td 는 그대로 둡니다 — 값싼 울타리이고,
       오늘을 막는 쪽은 바로 위 3a·3b 가 <b>진짜 약속으로</b> 재고 있습니다. */

  /* ⑤ 동네를 모르는 분껜 아무 말도 안 짓는다 */
  const D1 = await openDay(1);
  ok('5a 견본에 동네 모르는 분이 <b>둘</b> 있다 (하나면 아래가 헛초록)', sown.noRg >= 2, sown.noRg + '분');
  ok('5b 그분 <b>11:00 약속</b>이 화면에 선다 (안 서면 아래가 헛초록)', D1.body.indexOf('11:00') >= 0, (D1.body || '').slice(0, 80));
  ok('5c 그래도 동네 말은 안 짓는다 (1번)', sown.noRg >= 2 && D1.body.indexOf('11:00') >= 0 && D1.n === 0, D1.n + '개 · ' + (D1.txt[0] || ''));

  /* ② 눌러서 그 동네 명단이 열린다 — 수를 견준다 */
  await openDay(2);
  const S2 = await pg.evaluate(async (S) => {
    const sleep = m => new Promise(r => setTimeout(r, m));
    const b = document.querySelector(S.line); if (!b) return { why: '줄이 없음' };
    const mine = +((b.innerText || '').match(/(\d+)분\s*더/) || [])[1];
    b.click(); await sleep(2300);
    const sh = [...document.querySelectorAll(S.sheet)].filter(e => e.offsetParent)[0];
    const names = sh ? [...sh.querySelectorAll('.li')].map(e => (e.innerText || '').replace(/\s+/g, ' ').trim()) : [];
    const go = [...document.querySelectorAll(S.go)].filter(e => e.offsetParent).map(e => (e.innerText || '').replace(/\s+/g, ' '));
    return { mine, n: names.length, rg: names.filter(t => /수지구/.test(t)).length, go: go[0] || '', names: names.slice(0, 4) };
  }, SEL);
  ok('2a 누르면 그 동네 명단이 열린다', !S2.why && S2.n > 0, S2.why || (S2.n + '분 · ' + (S2.names || []).join(' / ').slice(0, 70)));
  ok('2b 명단이 <b>그 동네</b> 분들이다', !S2.why && S2.n > 0 && S2.rg === S2.n, S2.why || (S2.rg + '/' + S2.n + '분'));
  ok('2c 「몇 분 더」 = 명단 수 − 1 (약속 당사자 빼고)', !S2.why && S2.mine === S2.n - 1, S2.why || ('줄 ' + S2.mine + '분 더 · 명단 ' + S2.n + '분'));
  ok('2d 거기서 바로 따라갈 수 있다', /차례로/.test(S2.go || ''), S2.go || '없음');

  /* ⑦ 글씨 15px 바닥 · 조용한가 */
  const F = await pg.evaluate((S) => {
    const e = document.querySelector(S.line);
    if (!e) return { px: null };
    const g = getComputedStyle(e);
    return { px: parseFloat(g.fontSize), w: e.getBoundingClientRect().width, over: e.scrollWidth > e.clientWidth + 2 };
  }, SEL);
  ok('7a 글씨가 15px 아래로 안 내려간다 (판 X1071)', F.px != null && F.px >= 15, F.px + 'px');
  ok('7b 폰 420 에서 글이 안 잘린다', F.px != null && !F.over, F.over ? '잘림' : '');
  ok('7c 콘솔이 조용하다', errs.length === 0, errs.slice(0, 2).join(' · '));

  await b.close(); srv.close();
  const bad = out.filter(x => !x.p);
  out.forEach(x => console.log((x.p ? '  ✓ ' : '  ✗ ') + x.n + (x.p ? '' : ' ← ' + x.i)));
  console.log(bad.length ? '\n✗ ' + bad.length + '건 어긋남 — 이번 주와 지도가 서로를 모릅니다' : '\n✓ ' + out.length + '가지 — 이번 주 일정이 그 동네를 같이 말합니다');
  process.exit(bad.length ? 1 : 0);
})();
