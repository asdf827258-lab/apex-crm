/* 재무설계 계산기 — 메뉴를 줄였나 · 줄이면서 잃은 화면은 없나 (판 X745)

   사장님 말씀 2026-12-05 「재무설계 계산기 테마만이야 … 연금이나 이런건 기존에 그대로 하되, 페이지가 너무 많아서 함축시켜」
   → 고르심 「A+B로 잘 짜보자」 (A. 4단계 칸 · B. 화면을 합쳐 줄이기).

   메뉴가 27줄이었습니다 — 위 단추 3 · 내 발표 자료 5 · STEP1 2 · STEP2 3 · STEP3 6 · STEP4 2 · 10장 6.
     · 진단 셋(대시보드 · 현금흐름 · 팩트체크)은 「종합 진단」 한 칸 — 누르면 셋이 위에서 아래로 이어 섭니다
     · 투자 컨설팅 + 투자 포트폴리오 → 「투자」 (컨설팅은 투자 화면의 안쪽 탭이었습니다)
     · 부동산·대출 + 교육자금 → 「부동산·대출·교육」
     · 내 발표 자료 · 10장 · 인쇄 둘 → 「📽 발표 · 인쇄」 한 단추 밑
   어느 칸이 어느 칸과 함께인가는 FIN_STEPS 의 with 하나만 압니다 (5번).

   여기서 재는 것 — 꼴이 아니라 지키는 것 (8번)
     [1] 1440×900 — 눈에 보이는 메뉴가 12줄 아래이고, 목차 기둥이 한 화면에 든다(굴리지 않아도 끝까지 보인다)
     [2] ★★ 잃은 화면 0 — 옛 메뉴의 칸 열하나를 하나씩 불러도 그 화면이 켜지고 내용이 그려진다 (6번)
     [3] 「종합 진단」 을 누르면 진단 셋이 다 서고, 「부동산·대출·교육」 을 누르면 둘이 다 선다 · 메뉴에서는 머리 칸이 켜진다
     [4] 「📽 발표 · 인쇄」 는 처음엔 접혀 있고, 펴면 내 발표 자료 · 10장 · 인쇄 둘이 다 보인다
     [5] 함께 서는 칸 목록을 FIN_STEPS 밖에 또 적지 않았다 (5번)
   되돌림 — .fst-sub 를 감추는 줄을 지우면 [1] · finMergeShow 의 classList.add('on') 을 지우면 [2][3] ·
            finPresBuild 의 finShowRow 를 지우면 [4] 가 웁니다.                                                         */
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const is = (c, m) => { if (c) { pass++; console.log('  ✓ ' + m); } else { fail++; console.log('  ✗ ' + m); } };

const src = fs.readFileSync(path.join(ROOT, 'app/finance.html'), 'utf8');

(async () => {
  const { chromium } = require('playwright');
  const srv = http.createServer((q, r) => {
    const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'Content-Type': /\.js$/.test(f) ? 'text/javascript; charset=utf-8' : /\.css$/.test(f) ? 'text/css' : 'text/html; charset=utf-8' });
    fs.createReadStream(f).pipe(r);
  });
  await new Promise(r => srv.listen(0, r));
  const PORT = srv.address().port;
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + PORT) >= 0 ? r.continue() : r.fulfill({ status: 200, body: '' }));
  await p.goto('http://127.0.0.1:' + PORT + '/app/finance.html', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.waitForFunction(() => typeof finStepsBuild === 'function' && document.querySelector('.top-tab-grid.fst-on'), null, { timeout: 30000 });
  await p.evaluate(() => { window.confirm = () => true; try { finSample(); } catch (e) {} });   /* 숫자가 비면 메뉴가 일부러 숨습니다 — 홍길동 견본 */
  await p.waitForTimeout(2500);

  console.log('\n[1] 1440×900 — 메뉴가 줄었나');
  const m = await p.evaluate(() => {
    const g = document.querySelector('.top-tab-grid'), tb = document.querySelector('.report-topbar');
    const vis = e => { const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 && getComputedStyle(e).visibility !== 'hidden'; };
    const items = [...g.querySelectorAll('button, summary')].filter(e => !e.closest('.fst-pres-in') && vis(e));
    const last = items[items.length - 1], tr = tb.getBoundingClientRect();
    return { n: items.length, names: items.map(e => (e.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 12)),
             bottom: last ? Math.round(last.getBoundingClientRect().bottom) : 9999, tbH: Math.round(tr.height), sh: tb.scrollHeight, ch: tb.clientHeight };
  });
  is(m.n >= 6 && m.n <= 12, '눈에 보이는 메뉴 ' + m.n + '줄 (12줄 아래 · 전에는 27줄) — ' + m.names.join(' · '));
  is(m.bottom <= 900 && m.sh <= m.ch + 2, '목차가 굴리지 않아도 끝까지 한 화면에 든다 — 마지막 칸 아래 ' + m.bottom + 'px · 기둥 ' + m.sh + '/' + m.ch);

  console.log('\n[2] ★★ 잃은 화면 0 (6번)');
  const all = await p.evaluate(() => [...document.querySelectorAll('.top-tab-grid .report-tab')].map(finTabKey));
  const lost = [];
  for (const k of all) {
    const r = await p.evaluate(async (k) => {
      const btn = finStepBtn(k);
      if (k === 'consult') goConsult(btn); else switchTab(k, btn);
      await new Promise(r => setTimeout(r, 500));
      const id = k === 'consult' ? 'invest' : k, pane = document.getElementById('tab-' + id);
      return { on: !!pane && pane.classList.contains('on') && !!pane.offsetParent, h: pane ? Math.round(pane.getBoundingClientRect().height) : 0 };
    }, k);
    if (!r.on || r.h < 150) lost.push(k + '(' + (r.on ? r.h + 'px' : '안 켜짐') + ')');
  }
  is(all.length >= 11 && !lost.length, '옛 메뉴의 칸 ' + all.length + '개를 하나씩 불러도 그 화면이 켜지고 그려진다' + (lost.length ? ' — 잃은 것: ' + lost.join(', ') : ''));

  console.log('\n[3] 합친 칸 — 누르면 함께 선다');
  const grp = async (re) => p.evaluate(async (re) => {
    const b = [...document.querySelectorAll('.top-tab-grid .report-tab:not(.fst-sub)')].find(x => new RegExp(re).test(x.textContent || ''));
    if (!b) return null;
    b.click(); await new Promise(r => setTimeout(r, 700));
    return { on: [...document.querySelectorAll('.tab-pane.on')].filter(x => x.offsetParent).map(x => x.id.replace('tab-', '')),
             btn: (document.querySelector('.top-tab-grid .report-tab.on .rt-title') || {}).textContent || '' };
  }, re);
  const D = await grp('종합 진단');
  is(!!D && ['dashboard', 'cashflow', 'factcheck'].every(k => D.on.indexOf(k) >= 0) && D.btn === '종합 진단',
    '「종합 진단」 → 대시보드 · 현금흐름 · 팩트체크가 다 선다 — ' + (D ? D.on.join(' · ') + ' (켜진 칸 ' + D.btn + ')' : '칸 없음'));
  const H = await grp('부동산·대출·교육');
  is(!!H && ['realestate', 'edufund'].every(k => H.on.indexOf(k) >= 0) && H.on.indexOf('dashboard') < 0,
    '「부동산·대출·교육」 → 부동산·대출 · 교육자금이 다 서고 앞 묶음은 내려간다 — ' + (H ? H.on.join(' · ') : '칸 없음'));
  const C = await p.evaluate(async () => { switchTab('cashflow', finStepBtn('cashflow')); await new Promise(r => setTimeout(r, 400));
    return (document.querySelector('.top-tab-grid .report-tab.on .rt-title') || {}).textContent || ''; });
  is(C === '종합 진단', '숨은 칸(현금흐름)으로 가도 메뉴에서는 머리 칸이 켜진다 — ' + C);

  console.log('\n[4] 📽 발표 · 인쇄 — 한 단추 밑');
  const P0 = await p.evaluate(() => { const d = document.querySelector('.top-tab-grid .fst-pres'); return { has: !!d, open: !!(d && d.open) }; });
  is(P0.has && !P0.open, '처음엔 접혀 있다');
  await p.click('.top-tab-grid .fst-pres > summary'); await p.waitForTimeout(300);
  const P1 = await p.evaluate(() => {
    const vis = e => { const r = e.getBoundingClientRect(); return r.width > 4 && r.height >= 40; };
    const d = document.querySelector('.top-tab-grid .fst-pres');
    return { deck: [...d.querySelectorAll('.fst-deck')].filter(vis).length, want: window.APEX_TRACK ? APEX_TRACK.keys().length : 0,
             trk: [...d.querySelectorAll('.fst-trk')].filter(vis).length, ch: window.APEX_FP ? APEX_FP.chapters().length : 0,
             prn: [...d.querySelectorAll('.fst-prn button')].filter(vis).map(x => x.textContent.trim()) };
  });
  is(P1.want > 0 && P1.deck === P1.want, '펴면 내 발표 자료 ' + P1.deck + '/' + P1.want + '개가 보인다');
  is(P1.ch >= 4 && P1.trk === P1.ch, '보여 줄 자료(10장) 바로 가기 ' + P1.trk + '/' + P1.ch + '개가 보인다');
  is(P1.prn.some(t => /가이드맵/.test(t)) && P1.prn.some(t => /상담가이드 인쇄/.test(t)), '인쇄 둘(전체 가이드맵 · 상담가이드)이 그 안에 있다 — ' + P1.prn.join(' · '));

  console.log('\n[5] 함께 서는 칸을 한 곳만 안다 (5번)');
  const fnBody = (n) => { const i = src.indexOf('function ' + n + '('); return i < 0 ? '' : src.slice(i, src.indexOf('\n}', i)); };
  is(['finMergeOf', 'finMergeShow', 'finHeadOf'].every(n => fnBody(n) && !/'cashflow'|'factcheck'|'edufund'|'realestate'/.test(fnBody(n).replace(/indexOf\('edufund'\)/, ''))),
    '합치는 자(finMergeOf · finMergeShow · finHeadOf)가 칸 이름을 따로 적지 않고 FIN_STEPS 의 with 를 읽는다');
  is(!errs.length, '페이지 오류 0 — ' + (errs[0] || ''));

  await b.close(); srv.close();
  console.log('\n' + (fail ? '✗ ' : '✓ ') + pass + ' 통과 · ' + fail + ' 실패 — 계산기 메뉴 줄이기 (판 X745)');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
