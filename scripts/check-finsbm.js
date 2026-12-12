/* ══════════════════════════════════════════════════════════════════
   check-finsbm.js — <b>폰에서 계산기가 첫 화면에 서는가.</b>

   사장님 말씀 — 「재무설계계산기도 핸드폰으로 키니까, 안보인다. 왼쪽
   메뉴 위에 카테고리가 창을 다 잡고 있어서」.

   390×844 폰에서 재 본 자리입니다 (2026-09-20) —
     왼쪽 입력칸(.sidebar)   2,258px   ← 화면 2.7 개
     보고서가 시작되는 자리   2,712px   ← <b>3.2 화면</b>을 내려야 나온다
     문서 전체              4,744px    그중 <b>절반 넘게</b>가 입력칸
   폰으로 계산기를 열면 계산기가 아니라 <b>입력칸 목록이 세 화면</b> 섰습니다.

   ── 보는 것 ───────────────────────────────────────────────────────
     [1] 폰에서 <b>열자마자 보고서가 선다</b> — 한 화면 안에서 시작한다
     [2] 입력칸은 <b>가려졌을 뿐</b> 판에 그대로다 — 값이 계속 읽힌다
         (display:none 이라 계산이 안 멈춘다. 지우면 계산이 멈춘다)
     [3] <b>되돌아올 길이 늘 보인다</b> — 머리띠 단추로 열고, 입력칸 맨 위
         단추로 닫는다. 길이 안 보이면 접힌 것이 아니라 없어진 것이다
     [4] 단추는 <b>손가락으로 눌리는 크기</b>다 (44px)
     [5] <b>PC 는 하나도 안 바뀐다</b> — 981px 이상에서는 입력칸이 그대로 서고
         접기 단추는 아예 안 뜬다. 안 그러면 상담 중에 화면이 달라진다
     [6] 접은 채로도 <b>탭을 옮겨 다닐 수 있다</b> — 계산기가 살아 있다
     [7] (판 X816 에서 바뀜 — 접지 않고 한 줄 띠) 메뉴가 창을 안 잡는다 — 입력칸을 접어도 그 위에 카테고리가
         두 칸씩 여섯 줄(282px)로 서서 보고서를 또 밀어냈다. 「위에 카테고리가
         창을 다 잡고 있어서」 는 이 자리를 말씀하신 것이다.
         접힌 동안에도 <b>지금 어느 칸인지</b>는 단추에 적혀 있어야 한다 —
         안 적으면 접힌 것이 아니라 길을 잃은 것이다.
   ══════════════════════════════════════════════════════════════════ */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = process.cwd(), PORT = 8898;
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css' };
const srv = http.createServer((rq, rs) => {
  let p = decodeURIComponent(url.parse(rq.url).pathname);
  let f = path.join(ROOT, p);
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'text/html; charset=utf-8' });
  fs.createReadStream(f).pipe(rs);
});
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };

const look = (page) => page.evaluate(() => {
  const bx = (s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect();
    return { w: Math.round(r.width), h: Math.round(r.height), top: Math.round(r.top + scrollY), disp: getComputedStyle(e).display }; };
  const btn = document.getElementById('sbmBtn');
  const cls = document.querySelector('.sbm-close');
  return {
    sidebar: bx('.sidebar'), pane: bx('.tab-pane.on'), docH: document.documentElement.scrollHeight,
    btn: btn ? { t: (btn.textContent || '').trim(), disp: getComputedStyle(btn).display, h: Math.round(btn.getBoundingClientRect().height) } : null,
    close: cls ? { disp: getComputedStyle(cls).display, h: Math.round(cls.getBoundingClientRect().height) } : null,
    shut: document.body.classList.contains('sbm-shut'),
    top: bx('.report-topbar'),
    grid: bx('.top-tab-grid'),
    tshut: document.body.classList.contains('tbm-shut'),
    tbn: (function(){ var b=document.getElementById('tbmBtn'); if(!b)return null;
      var c=getComputedStyle(b);
      return { t:(b.textContent||'').trim(), disp:c.display,
        h:Math.round(b.getBoundingClientRect().height),
        /* 글자색과 바탕색을 같이 담는다 — 흰 글자에 흰 바탕이면 안 보인다 */
        fg:c.color, bg:c.backgroundColor }; })(),
    tabs: document.querySelectorAll('.top-tab-grid .report-tab').length,
    now: (function(){ var o=document.querySelector('.top-tab-grid .report-tab.on .rt-title');
      return o?(o.textContent||'').trim():''; })(),
    /* 가려도 값이 읽히는가 — 계산이 이 값들 위에 선다 */
    reads: (function () { const e = document.getElementById('s_inf'); return e ? e.value : null; })(),
    age: (function () { const e = document.getElementById('s_age'); return e ? e.value : null; })()
  };
});

(async () => {
  await new Promise(r => srv.listen(PORT, r));
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + PORT) >= 0 ? r.continue() : r.abort());
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(String(e).slice(0, 140)));
  await page.goto('http://127.0.0.1:' + PORT + '/app/finance.html', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2400);
  /* 판 X209 — 계산기 칸은 이제 비어서 열립니다(견본을 미리 넣지 않음 · 1번). 이 자는 견본 고객으로 셈을 재므로 「견본 넣기」 를 누릅니다 */
  await page.evaluate(() => { if (typeof finSample === 'function') finSample(); });
  await page.waitForTimeout(400);

  const shut = await look(page);
  console.log('\n[1] 폰에서 <b>열자마자 보고서가 선다</b>');
  is(shut.shut === true, '  처음 여시면 입력칸은 <b>접힌 채</b>로 시작한다');
  is(!!shut.pane && shut.pane.top < 844,
     '  보고서가 <b>첫 화면 안</b>에서 시작한다 — ' + (shut.pane ? shut.pane.top : '?') + 'px (화면 844px)');
  is(!!shut.sidebar && shut.sidebar.disp === 'none', '  입력칸이 화면을 <b>안 잡고 있다</b>');

  console.log('\n[2] 입력칸은 <b>가려졌을 뿐</b> — 값이 계속 읽힌다');
  is(shut.reads !== null && shut.reads !== '', '  물가상승률이 <b>그대로 읽힌다</b> — ' + shut.reads + '%');
  is(shut.age !== null, '  고객 나이 칸도 <b>판에 있다</b> — ' + shut.age + '세');
  /* 가린 채로 값을 바꾸고 <b>앱이 제 길로</b> 다시 그리게 합니다.
     읽는 함수 이름을 직접 부르면 그 함수가 바뀔 날 헛것을 잡습니다 (8번).
     보고서 글자가 <b>바뀐다면</b> 가린 칸을 읽은 것입니다.
     ⚠ 판 X213 — 바꿔 보는 칸을 물가상승률에서 <b>목표 생활비</b>로 옮겼습니다. 대시보드의 연금 준비율이
     물가를 넣은 목표로 셈해 연금 시뮬레이션 탭(오늘 돈 · 물가는 참고)과 다른 답을 말하던 것을 한 곳으로
     모으자, 대시보드는 이제 물가를 셈에 넣지 않습니다(한 물음에 한 답 · 5번). 이 자가 보려는 것은
     「가린 칸이 계속 읽히나」 이므로 대시보드가 읽는 칸으로 잽니다. */
  const calc = await page.evaluate(async () => {
    const e = document.getElementById('s_target'); if (!e) return { ok: false };
    const pane = () => { const x = document.querySelector('.tab-pane.on'); return x ? (x.innerText || '') : ''; };
    const was = e.value;
    const before = pane();
    e.value = String((+was || 400) + 250);
    e.dispatchEvent(new Event('input', { bubbles: true }));
    await new Promise(r => setTimeout(r, 700));
    const after = pane();
    e.value = was;
    e.dispatchEvent(new Event('input', { bubbles: true }));
    await new Promise(r => setTimeout(r, 400));
    return { ok: true, changed: before !== after, len: before.length };
  });
  is(calc.ok && calc.changed,
     '  가린 채로 목표 생활비를 고쳐도 <b>보고서 숫자가 따라 바뀐다</b> — 계산이 안 멈췄다');

  /* 단추는 <b>판에서</b> 누릅니다 — page.click 은 안 보이면 기다리다 터져서
     「무엇이 틀렸는지」 대신 에러 글을 남깁니다. 보이는지는 바로 위에서
     따로 재서 — 안 보이면 그 줄이 빨간불입니다 (8번). */
  /* ★ 판 X822 — 사장님 말씀 (2026-12-11) 「메뉴가 이렇게 두개 나오는거 부터 너무 별로고」 → 왼쪽 입력 기둥을 없애고
     입력 칸을 메뉴 STEP 1 「팩트파인딩」 여섯 화면으로 옮겼습니다. 여닫는 단추(✏️ 고객정보 입력 · 닫기)는 이제 없고,
     되돌아올 길은 <b>메뉴 띠의 「가족」 칸</b>입니다. 지키려던 뜻(입력으로 돌아갈 길이 늘 보이고 손가락이 닿는다)은 그대로 잽니다 */
  console.log('\n[3] <b>되돌아올 길이 늘 보인다</b> — 메뉴 띠의 「가족」 칸 (판 X822)');
  const fam = await page.evaluate(async () => {
    const b = document.querySelector('.top-tab-grid .fst-more .fst-more-go');   /* 판 X828 — 여섯 칸은 「더 정확히 — 팩트파인딩」 문 하나 뒤로 갔고, 그 문을 누르면 「가족」 칸이 섭니다 */
    if (!b) return null; const h = Math.round(b.getBoundingClientRect().height);
    b.click(); await new Promise(r => setTimeout(r, 500));
    const on = document.querySelector('.tab-pane.on'), a = document.getElementById('s_age'), r = a.getBoundingClientRect();
    return { h, id: on ? on.id : '', ageH: Math.round(r.height), age: a.value };
  });
  is(!!fam && fam.h >= 44, '  메뉴 띠에 <b>「더 정확히 — 팩트파인딩」 문</b>이 있다 — ' + (fam ? fam.h : 0) + 'px');
  is(!!fam && fam.id === 'tab-pfam' && fam.ageH >= 44 && fam.age === shut.age, '  누르면 입력 칸(현재 나이 ' + (fam ? fam.age : '') + '세)이 <b>펴진다</b> — ' + (fam ? fam.id : ''));

  console.log('\n[4] 단추는 <b>손가락으로 눌리는 크기</b>다');
  is(!!fam && fam.h >= 44, '  「가족」 칸 ' + (fam ? fam.h : 0) + 'px (44px 이상)');
  is(!shut.btn || shut.btn.disp === 'none', '  옛 「✏️ 고객정보 입력」 단추는 안 뜬다 — 입력이 메뉴 안에 있어 두 길을 두지 않는다');

  console.log('\n[6] 접은 채로도 <b>탭을 옮겨 다닐 수 있다</b>');
  const tab = await page.evaluate(async () => {
    const b = [...document.querySelectorAll('.report-tab')].find(x => /부동산·대출/.test(x.textContent || ''));
    if (!b) return null;
    b.click(); await new Promise(r => setTimeout(r, 700));
    const on = document.querySelector('.tab-pane.on');
    return { id: on ? on.id : '', h: on ? Math.round(on.getBoundingClientRect().height) : 0,
             shut: document.body.classList.contains('sbm-shut') };
  });
  /* 판 X664 — 보험 대시보드를 뺐으므로 옮겨 갈 칸을 「부동산·대출」 로 */
  is(!!tab && tab.id === 'tab-realestate', '  접은 채로 다른 탭이 <b>열린다</b> — ' + (tab ? tab.id : 'null'));
  is(!!tab && tab.h > 200, '  그 탭에 <b>내용이 그려진다</b> — ' + (tab ? tab.h : 0) + 'px');

  /* ══ 판 X816 — 사장님 말씀 (2026-12-11) 「메뉴가 어느 상황이든 사라지지 않도록 만들어」 ══
     [7] 은 처음에 「카테고리를 접는다」 로 지켰습니다(「위에 카테고리가 창을 다 잡고 있어서」).
     그런데 접힌 메뉴는 사장님 눈에 <b>사라진 메뉴</b>였습니다. 그래서 지키는 뜻은 그대로 두고 모양을 바꿉니다 —
       · 창을 다 잡지 않는다 → 메뉴는 <b>한 줄 가로 띠</b>(높이 80px 아래)
       · 지금 어느 칸인지 보인다 → 띠 안 지금 칸이 <b>진한 색</b>이고 띠 안에 보인다
       · 사라지지 않는다 → 접는 단추가 없고, 굴려도 띠가 화면 맨 위에 있다 */
  console.log('\n[7] <b>메뉴는 한 줄 띠</b> — 창을 안 잡고, 안 접히고, 늘 보인다 (판 X816)');
  const strip = async () => page.evaluate(() => {
    const g = document.querySelector('.top-tab-grid'), r = g.getBoundingClientRect();
    const tabs = [...g.querySelectorAll('.report-tab:not(.fst-more-tabs *)')], on = g.querySelector('.report-tab.on');
    const q = on ? on.getBoundingClientRect() : null, tb = document.getElementById('tbmBtn');
    return { disp: getComputedStyle(g).display, top: Math.round(r.top), h: Math.round(r.height), n: tabs.length,
      tall: tabs.filter(t => t.getBoundingClientRect().height >= 44).length,
      onTxt: on ? (on.textContent || '').trim() : '', onIn: !!q && q.left >= r.left - 1 && q.right <= r.right + 1,
      onBg: on ? getComputedStyle(on).backgroundColor : '', offBg: tabs[0] && tabs[0] !== on ? getComputedStyle(tabs[0]).backgroundColor : '',
      btn: tb ? getComputedStyle(tb).display : 'none' };
  });
  const g1 = await strip();
  is(g1.disp !== 'none' && g1.n >= 11 && g1.tall === g1.n, '  처음 여시면 메뉴 열한 칸이 <b>펴진 채</b> 선다 — ' + g1.tall + '/' + g1.n + '칸 · 44px 이상');
  is(g1.h > 0 && g1.h <= 80, '  메뉴가 <b>한 줄 띠</b>라 창을 안 잡는다 — 높이 ' + g1.h + 'px (80 이하)');
  is(g1.btn === 'none', '  접는 단추(카테고리 ▾)가 <b>없다</b> — 접을 수 없으니 사라질 수도 없다');
  is(!!g1.onTxt && g1.onIn && g1.onBg !== g1.offBg, '  지금 칸(' + g1.onTxt + ')이 <b>띠 안에 진하게</b> 보인다 — ' + g1.onBg);
  /* 굴려도 띠가 위에 있어야 한다 — 내려가서 사라지면 접은 것과 같다 */
  await page.evaluate(() => { const m = document.querySelector('.main'); (m && m.scrollHeight > m.clientHeight ? m : document.scrollingElement).scrollTop = 2500; });
  await page.waitForTimeout(300);
  const g2 = await strip();
  is(g2.top >= -1 && g2.top <= 2, '  아래로 굴려도 띠가 <b>화면 맨 위</b>에 있다 — 위 끝 ' + g2.top + 'px');
  /* 하나 고르면 그 보고서로 가고, 띠는 그대로 · 지금 칸이 따라온다 */
  const pick = await page.evaluate(async () => {
    const b = [...document.querySelectorAll('.top-tab-grid .report-tab')].find(x => /교육자금/.test(x.textContent || ''));
    if (!b) return null;
    b.click(); await new Promise(r => setTimeout(r, 800));
    const on = document.querySelector('.tab-pane.on'), g = document.querySelector('.top-tab-grid');
    return { id: on ? on.id : '', disp: getComputedStyle(g).display, t: ((g.querySelector('.report-tab.on') || {}).textContent || '').trim() };
  });
  is(!!pick && pick.id === 'tab-edufund', '  칸을 고르면 <b>그 보고서가 열린다</b> — ' + (pick ? pick.id : 'null'));
  is(!!pick && pick.disp !== 'none' && /교육자금/.test(pick.t), '  고른 뒤에도 띠는 그대로 · 지금 칸이 <b>교육자금</b>으로 — ' + (pick ? pick.t : ''));

  console.log('\n[5] <b>PC 는 하나도 안 바뀐다</b>');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForTimeout(500);
  const pc = await look(page);
  const pcIn = await page.evaluate(async () => { const b = document.querySelector('.top-tab-grid .fst-more .fst-more-go');
    b.click(); await new Promise(r => setTimeout(r, 400)); const a = document.getElementById('s_age').getBoundingClientRect(); return Math.round(a.width); });
  is(pcIn > 100, '  PC 에서 입력 칸이 팩트파인딩 화면에 <b>선다</b> — 현재 나이 칸 ' + pcIn + 'px (판 X822)');
  is(pc.btn.disp === 'none', '  PC 에서는 접기 단추가 <b>아예 안 뜬다</b>');
  is(pc.close.disp === 'none', '  PC 에서는 닫기 단추도 <b>안 뜬다</b>');
  is(!!pc.grid && pc.grid.disp !== 'none' && pc.tabs >= 11,
     '  PC 에서 카테고리가 <b>그대로 선다</b> — ' + pc.tabs + '칸 (접어 둔 채로 넓혀도)');

  is(errs.length === 0, '  화면이 터지지 않았다' + (errs.length ? ' — ' + errs[0] : ''));

  await ctx.close(); await browser.close(); srv.close();
  console.log('\n' + (bad ? '✗ 폰 계산기 — 고칠 자리 ' + bad + '곳' : '✓ 폰 계산기 — 열자마자 보고서가 서고, 입력칸·카테고리는 한 번 누르면 돌아옵니다'));
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
