/* check-fv2 — 재무설계 계산기 본체가 「A · PB 대시보드」 로 서나 (판 X701)

   사장님 말씀 (2026-12-03) 「재무설계 계산기 통째로 전부 바꿀꺼라니까 왜 피피티만 바꾸냐고」 → 세 방향 중 「A · PB 대시보드」 를 고르심.
   전에는 메뉴가 이모지 단추 스물다섯 개 세 줄, 왼쪽은 캐릭터 안내 상자와 큰 입력 상자, 칸마다 빨강 · 초록 · 노랑 바탕이었습니다.

   재는 것
     [1] 틀 — 왼쪽 숫자는 한 줄에 「이름 · 숫자」 · 위 머리는 「홍길동님 재무설계」 · 네 단계 지도가 나란히 넷(칸은 전부 보임 · 숨긴 칸 없음) ·
         지금 단계만 남색 · 결론 한 줄이 크게(24px 이상) · 캐릭터 그림 없음
     [2] 색 — 옛 계산기 그리는 코드에 테일윈드 빨강 · 초록 · 노랑 · 보라 · 회색 hex 가 안 남았다(SVG 속성은 pb-theme.css 가 바꿔 입힘) ·
         따로 여는 인쇄 창 일곱 모두 --pb-* 값을 싣는다(finPbRoot)
     [3] 3대 점검 칸 — 흰 바탕(노랑 · 초록 바탕으로 칠하지 않음)
     [4] 폰(390) — 옆으로 넘치지 않는다
   ⚠ 바깥을 한 번도 안 부릅니다. */
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const bad = [];
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad.push(m); };
const FIN = fs.readFileSync(path.join(ROOT, 'app/finance.html'), 'utf8');

console.log('[2] 색 (정적)');
const st = FIN.indexOf('<style id="finV2">');
is(st > 0, 'A 틀 스타일(finV2)이 있다');
const code = FIN.slice(FIN.indexOf('</style>', st));
const TW = /#(047857|059669|065F46|166534|10B981|DC2626|EF4444|B91C1C|991B1B|F59E0B|D97706|F97316|92400E|B45309|C2410C|FEF2F2|ECFDF5|FFFBEB|FDE68A|A7F3D0|94A3B8|64748B|475569|334155|0F172A|101828|E6E0F2|4338CA|2e1c56)\b/gi;
const left = [];
code.split('\n').forEach(ln => { let m; TW.lastIndex = 0; while ((m = TW.exec(ln))) { const pre = ln.slice(Math.max(0, m.index - 40), m.index);
  if (/(stroke|fill|stop-color)\s*=\s*\\?["']?[^"'>]*$/.test(pre)) continue; left.push(m[0] + ' @' + ln.trim().slice(0, 40)); } });
is(left.length === 0, '그리는 코드에 테일윈드 hex 가 없다(색은 --pb-*)' + (left.length ? ` — ${left.length}곳: ` + left.slice(0, 3).join(' / ') : ''));
const roots = (FIN.match(/<style>'\+finPbRoot\(\)\+'<\/style>/g) || []).length;
is(roots >= 7, `따로 여는 인쇄 창 ${roots}곳이 --pb-* 값을 싣는다(일곱 이상)`);

(async () => {
  let chromium; try { ({ chromium } = require('playwright')); } catch (e) { is(false, 'playwright 가 없습니다'); return done(); }
  const b = await chromium.launch(), errs = [];
  const open = async vp => { const p = await b.newPage({ viewport: vp }); p.on('pageerror', e => errs.push(e.message));
    await p.route('**://**', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.goto('file://' + path.join(ROOT, 'app/finance.html')); await p.waitForTimeout(800);
    await p.evaluate(() => finSample()); await p.waitForTimeout(500);
      await p.evaluate(() => switchTab('dashboard', finStepBtn('dashboard'))); await p.waitForTimeout(400);   /* 판 X828 — 견본 · 고객을 불러오면 「맞춤 정리」 가 섭니다. 이 자는 대시보드를 잽니다 */ return p; };

  console.log('[1] 틀 (1440)');
  const p = await open({ width: 1440, height: 900 });
  const r = await p.evaluate(() => {
    /* 판 X822 — 칸은 팩트파인딩 화면 안에 섭니다. 그 화면을 열고 잽니다(ffpFocus 한 곳) */
    const row = id => { if (window.ffpFocus) ffpFocus(id); const i = document.getElementById(id), l = i.parentElement.querySelector('label'); const a = i.getBoundingClientRect(), c = l.getBoundingClientRect();
      return Math.abs((a.top + a.bottom) / 2 - (c.top + c.bottom) / 2) < 14 && a.left > c.left; };
    const rowsOk = ['s_age', 's_rage', 's_gross', 's_food'].every(row);
    switchTab('dashboard', finStepBtn('dashboard'));   /* 판 X822 — 칸을 재러 팩트파인딩 화면을 열었으니, 나머지는 대시보드에서 잽니다 */
    const grps = [...document.querySelectorAll('.top-tab-grid .fst-grp')].map(g => g.getBoundingClientRect());
    const tabs = [...document.querySelectorAll('.top-tab-grid .report-tab:not(.fst-more-tabs *), .top-tab-grid .fst-act')   /* 판 X828 — 팩트파인딩 여섯은 「더 정확히」 문 뒤 */];
    const on = document.querySelector('.top-tab-grid .report-tab.on').closest('.fst-grp');
    const say = document.querySelector('.tab-pane.on .fst-say .tz-bub') || document.querySelector('.tab-pane.on .fst-say');
    const ch = document.querySelector('.tab-pane.on .fst-say .tz-char');
    return { rows: rowsOk, title: (document.getElementById('fv2Title') || {}).textContent,
      /* 판 X706 — 네 단계가 위 띠에 나란히(A) 또는 왼쪽 목차에 위에서 아래로(토스) — 어느 쪽이든 넷이 차례대로 */
      four: grps.length === 4 && ((grps.every(g => Math.abs(g.top - grps[0].top) < 2) && grps[0].left < grps[1].left && grps[2].left < grps[3].left) ||
        (grps[0].top < grps[1].top && grps[1].top < grps[2].top && grps[2].top < grps[3].top)),
      onRow: getComputedStyle(document.querySelector('.top-tab-grid .report-tab.on')).backgroundColor,
      hidden: tabs.filter(t => !t.offsetParent || t.getBoundingClientRect().width === 0).length, n: tabs.length,
      onBg: getComputedStyle(on).backgroundColor, sayPx: say ? parseFloat(getComputedStyle(say).fontSize) : 0, char: ch ? getComputedStyle(ch).display : 'none' }; });
  is(r.rows, '왼쪽 숫자 칸 — 이름과 숫자가 한 줄(이름 왼쪽 · 숫자 오른쪽)');
  is(r.title === '홍길동님 재무설계', '머리가 누구의 재무설계인지 말한다 — 「' + r.title + '」');
  is(r.four, '네 단계가 차례대로 넷(위 띠에 나란히 · 또는 왼쪽 목차에 위에서 아래로 — 판 X706)');
  is(r.n >= 12 && r.hidden === 0, `지도 칸 ${r.n}개가 전부 보인다(숨긴 칸 ${r.hidden})`);
  is(r.onBg === 'rgb(14, 35, 64)' || r.onRow === 'rgb(232, 243, 255)', '지금 칸이 눈에 띈다 — 단계 남색(A) ' + r.onBg + ' · 또는 칸 옅은 파랑(토스 · 판 X706) ' + r.onRow);
  is(r.sayPx >= 24, `결론 한 줄 글자 ${r.sayPx}px (24 이상)`);
  is(r.char === 'none', '결론 줄에 캐릭터 그림이 없다');

  console.log('[3] 3대 점검 칸');
  const fc = await p.evaluate(() => [...document.querySelectorAll('#dash-factcheck .g3 > div')].map(d => getComputedStyle(d).backgroundColor));
  is(fc.length === 3 && fc.every(c => c === 'rgb(255, 255, 255)'), '세 칸 모두 흰 바탕 — ' + fc.join(' · '));
  await p.close();

  console.log('[4] 폰');
  const ph = await open({ width: 390, height: 844 });
  const sw = await ph.evaluate(() => document.documentElement.scrollWidth);
  is(sw <= 391, `옆으로 넘치지 않는다 — 폭 ${sw}px`);
  await ph.close();

  is(errs.length === 0, '안 터졌다' + (errs.length ? ' — ' + errs[0] : ''));
  await b.close(); done();
})().catch(e => { console.error(e); process.exit(1); });
function done(){ if (bad.length) { console.error(`\n✗ check-fv2 — 고칠 자리 ${bad.length}곳`); process.exit(1); }
  console.log('\n✓ check-fv2 — 계산기 본체가 A · PB 대시보드로 섭니다'); }
