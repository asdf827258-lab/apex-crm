/* ✏️ 전·후 만들기 — 계약 고치기가 팝업으로 뜨나 · 폰은 고객 정보가 한 줄인가 (판 X943)

   사장님 말씀 2026-12-15 「기존 보험, 새로운 보험 수정하는 화면은 팝업을 띄워서 수정할수 있도록 만들고」
   + 「(다음 할 일) 1번 — 폰에서 고객 정보 접기」 에 「응」.

   예전에는 ✏️ 를 누르면 그 줄이 그 자리에서 1,000px 남짓 펴지고, 좌우 두 칸(① 지금 · ② 바꾸면)이
   위아래 한 칸으로 무너졌습니다. 폰에서는 고객 칸(1,900px)이 입력보다 먼저 서서 몇 번을 내려야
   제안서 넣는 곳에 닿았습니다.

   [1] ✏️ 고치기 → 화면 위에 뜬 창(가운데 · 화면 안)에 예전 편집판(적는 칸 · 담보판)이 선다.
       뒤의 좌우 두 칸은 그대로 두 칸이다(무너지지 않는다). 뒤 화면은 안 굴러간다.
   [2] 창 안에서 유지 · 배서 · 해지를 눌러 다시 그려도 창은 그대로, 보던 자리(굴린 곳)도 그대로.
   [3] 적은 것은 바로 저장된다 — 창을 닫아도 남는다. Esc · ✕ · 「다 고쳤어요」 로 닫히고, 닫으면 열린 것이 없다.
   [4] 「＋ 손으로」 새 보험 → 창이 바로 뜨고 커서가 창 안에 있다.
   [5] 제안서 여러 장을 넣어도(ppPush) 창이 저절로 뜨지 않는다.
   [6] 폰(390px) — 고객 칸 대신 한 줄 + 「✏️ 고객 정보」 단추, 입력(① · ②)이 예전보다 훨씬 위.
       단추를 누르면 고객 정보 창이 뜨고, 같은 칸이 두 벌(같은 id 두 개) 서지 않는다. 옆으로 안 넘친다.
   [5-2] 인쇄에는 창이 안 나온다   [7] 터진 것 0

   ⚠ 걸개는 이 파일 맨 위 한 곳(POP · BODY · COLS · ROWBTN · WHOBTN)에 둡니다. 재는 것은 눈에 보이는 결과
     (화면 안에 섰나 · 적는 칸이 있나 · 위치)입니다 (8번).
   ⚠ 견본 자료(홍길동) — 앱이 스스로 넣는 자리입니다. 실제 고객 이름이 아닙니다.
   ⚠ 되돌림 — ① polRow 의 「그 자리에서 펴기」 를 되살리면 [1] 이, ② popHtml 의 「옛 창 자리 재기」 를 지우면 [2] 가,
     ③ ppPush 의 작업대 예외를 지우면 [5] 가, ④ 폰 한 줄 CSS 를 지우면 [6] 이 우는 것을 손으로 확인했습니다 (8번). */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const POP = '#bwkPop', BODY = '#bwkPopBd', COLS = '#bsgCols', ROWBTN = '#bwkHave .bwk-row .bwk-ic', WHOBTN = '.bwk-whobtn';   /* 걸개는 여기 한 곳 */
const srv = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (p.indexOf(ROOT) !== 0) { s.writeHead(403); s.end(''); return; }
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; } s.writeHead(200, { 'Content-Type': /\.js$/.test(p) ? 'text/javascript; charset=utf-8' : 'text/html; charset=utf-8' }); s.end(d); });
});
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = (t) => console.log('\n' + t);

srv.listen(0, async () => {
  const b = await chromium.launch();
  const errs = [];
  const open = async (w, h) => {
    const pg = await b.newPage({ viewport: { width: w, height: h } });
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { window.BA_STEP_DEFAULT = 0; });
    await pg.route('**://**', r => /^https?:\/\/127\.0\.0\.1/.test(r.request().url()) ? r.continue() : r.abort());
    await pg.goto('http://127.0.0.1:' + srv.address().port + '/app/ba.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForFunction(() => typeof doSample === 'function', null, { timeout: 60000 });
    await pg.evaluate(() => { localStorage.clear(); window.confirm = () => true; doSample(); go('edit'); render(); window.scrollTo(0, 0); });
    await pg.waitForTimeout(600);
    return pg;
  };
  const popBox = (pg) => pg.evaluate((P) => {
    const e = document.querySelector(P); if (!e) return null;
    const r = e.firstElementChild.getBoundingClientRect();
    return { t: Math.round(r.top), b: Math.round(r.bottom), l: Math.round(r.left), rr: Math.round(r.right), W: innerWidth, H: innerHeight };
  }, POP);
  try {
    head('[1] ✏️ 고치기 → 팝업에 예전 편집판');
    const pg = await open(1280, 900);
    const cols0 = await pg.evaluate((C) => { const c = document.querySelector(C), k = c.children; return k.length > 1 && Math.abs(k[0].getBoundingClientRect().top - k[1].getBoundingClientRect().top) < 4; }, COLS);
    is(cols0, '처음 — ① 지금 · ② 바꾸면이 좌우 두 칸');
    await pg.click(ROWBTN); await pg.waitForTimeout(400);
    const bx = await popBox(pg);
    is(!!bx && bx.t >= 0 && bx.b <= bx.H + 1 && bx.l >= 0 && bx.rr <= bx.W + 1, '창이 화면 안에 선다' + (bx ? ' — ' + bx.t + '~' + bx.b + ' / ' + bx.H : ' — 창이 없음'));
    const r1 = await pg.evaluate((a) => {
      const pop = document.querySelector(a.P), bd = document.querySelector(a.B), c = document.querySelector(a.C), k = c.children;
      return {
        inputs: bd ? bd.querySelectorAll('input').length : 0, cov: !!(bd && bd.querySelector('.padsum, .pad')),
        name: bd ? !!bd.querySelector('input[value="' + S.before[0].nm + '"]') : false,
        two: k.length > 1 && Math.abs(k[0].getBoundingClientRect().top - k[1].getBoundingClientRect().top) < 4,
        inline: !!document.querySelector('#bwkHave .pol.open, #bwkNew .pol.open'),
        lock: getComputedStyle(document.documentElement).overflow === 'hidden' || getComputedStyle(document.body).overflow === 'hidden',
        top: pop && document.elementFromPoint(innerWidth / 2, innerHeight / 2) && pop.contains(document.elementFromPoint(innerWidth / 2, innerHeight / 2))
      };
    }, { P: POP, B: BODY, C: COLS });
    is(r1.inputs >= 5 && r1.name && r1.cov, '창 안에 적는 칸(상품명 · 보험료) + 담보(보장내용 칩 또는 담보판) — 칸 ' + r1.inputs + '개');
    is(r1.two && !r1.inline, '뒤의 좌우 두 칸은 무너지지 않고, 그 자리에서 펴진 편집판도 없다');
    is(r1.lock && r1.top, '창이 맨 위에 있고 뒤 화면은 안 굴러간다');

    head('[2] 창 안에서 다시 그려도 창 · 보던 자리 그대로');
    /* 굴리자마자(굴림 알림이 오기 전에) 다시 그려도 — 손가락으로 내리다 바로 누르는 때 */
    await pg.evaluate(() => { S.padOpen['before0'] = true; render(); }); await pg.waitForTimeout(300);   /* 담보판을 펴 창 안이 충분히 길게 */
    await pg.evaluate((B) => { document.querySelector(B).scrollTop = 500; setAct(0, 'endo'); }, BODY); await pg.waitForTimeout(350);
    const r2 = await pg.evaluate((a) => { const bd = document.querySelector(a.B); return { still: !!document.querySelector(a.P), sc: bd ? Math.round(bd.scrollTop) : -1, act: S.before[0].act }; }, { P: POP, B: BODY });
    is(r2.still && r2.act === 'endo', '배서를 눌러도 창은 그대로 — ' + r2.act);
    is(Math.abs(r2.sc - 500) < 3, '보던 자리 그대로 — ' + r2.sc + 'px (500 이어야)');
    await pg.evaluate(() => setAct(0, 'keep')); await pg.waitForTimeout(200);

    head('[3] 적은 것은 바로 저장 · Esc · ✕ · 다 고쳤어요로 닫힘');
    await pg.evaluate((B) => { const i = document.querySelector(B + ' input'); i.value = '홍길동 테스트 보험사'; i.dispatchEvent(new Event('input', { bubbles: true })); }, BODY);
    await pg.keyboard.press('Escape'); await pg.waitForTimeout(300);
    const r3 = await pg.evaluate((P) => ({ gone: !document.querySelector(P), open: Object.keys(S.polOpen || {}).filter(k => S.polOpen[k]).length, kept: S.before[0].co, saved: (localStorage.getItem(LS) || '').indexOf('홍길동 테스트 보험사') >= 0, lock: getComputedStyle(document.documentElement).overflow === 'hidden' }), POP);
    is(r3.gone && r3.open === 0 && !r3.lock, 'Esc 로 닫히고 열린 것이 없다 · 뒤 화면이 다시 굴러간다');
    is(r3.kept === '홍길동 테스트 보험사' && r3.saved, '창에서 적은 보험사가 남아 있다 — 「' + r3.kept + '」');
    await pg.click(ROWBTN); await pg.waitForTimeout(300);
    await pg.click(POP + ' .bwk-popx'); await pg.waitForTimeout(300);
    is(!(await pg.$(POP)), '✕ 로 닫힌다');
    await pg.click(ROWBTN); await pg.waitForTimeout(300);
    await pg.click(POP + ' .bwk-popok'); await pg.waitForTimeout(300);
    is(!(await pg.$(POP)), '「다 고쳤어요」 로 닫힌다');

    head('[3-2] 배서 계약 — 창 안에서 「배서 후 담보」 를 고칠 수 있다 (판 X1094)');
    /* 사장님 말씀 2026-12-21 「배서에서 수정 버튼 누르면, 담보 수정이 안되는데」 — 「✏️ 담보 고치기로」 가 작업대에 없는
       예전 ③ 칸(#beCard)으로 보내 아무 일도 없었다. 눌러서 <b>창 안에</b> 적는 칸이 서고, 적은 값이 cov2 에 남는지 잰다. */
    await pg.evaluate(() => { S.padOpen = {}; setAct(0, 'endo'); S.polOpen = {}; S.polOpen[S.before[0].id || 'before0'] = true; render(); }); await pg.waitForTimeout(350);
    const shut = await pg.$(POP + ' .padshut');
    if (shut) { await shut.click(); await pg.waitForTimeout(400); }
    const r32 = await pg.evaluate((a) => {
      const bd = document.querySelector(a.B); if (!bd) return { pop: false };
      const ins = [...bd.querySelectorAll('.pad input')].filter(i => /'cov2','/.test(i.getAttribute('oninput') || i.getAttribute('onchange') || ''));
      return { pop: !!document.querySelector(a.P), n: ins.length, be: !!document.getElementById('beCard') };
    }, { P: POP, B: BODY });
    is(!!shut && r32.pop && r32.n >= 10, '「배서 후 담보」 를 누르면 창 안에 적는 칸이 선다 — ' + (r32.n || 0) + '칸' + (shut ? '' : ' (누를 칸이 없음)'));
    const r32b = await pg.evaluate((B) => {
      const i = [...document.querySelectorAll(B + ' .pad input')].filter(x => /'cov2','cancer'/.test(x.getAttribute('oninput') || x.getAttribute('onchange') || ''))[0];
      if (!i) return null; i.value = '4321'; i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true }));
      return { v2: (S.before[0].cov2 || {}).cancer, v1: (S.before[0].cov || {}).cancer };
    }, BODY);
    is(!!r32b && String(r32b.v2) === '4321' && String(r32b.v1) !== '4321', '창 안에서 적은 금액이 「배서 후」 (cov2)에만 남는다 — 후 ' + (r32b && r32b.v2) + ' · 지금 ' + (r32b && r32b.v1));
    await pg.evaluate(() => { bwkPopClose(); setAct(0, 'keep'); S.padOpen = {}; save(); render(); }); await pg.waitForTimeout(200);

    head('[4] ＋ 손으로 새 보험 → 창이 바로 뜨고 커서가 창 안에');
    const n0 = await pg.evaluate(() => S.after.length);
    await pg.evaluate(() => addPol('after')); await pg.waitForTimeout(500);
    const r4 = await pg.evaluate((P) => { const p = document.querySelector(P); return { pop: !!p, ttl: p ? p.textContent.slice(0, 40) : '', focus: !!(p && document.activeElement && p.contains(document.activeElement)), n: S.after.length }; }, POP);
    is(r4.pop && /바꾼 뒤/.test(r4.ttl) && r4.n === n0 + 1, '새 보험 창이 뜬다 — 「' + r4.ttl.slice(0, 16) + '」');
    is(r4.focus, '커서가 창 안에 있다(누르자마자 적을 수 있게)');
    await pg.evaluate(() => { bwkPopClose(); S.after.pop(); save(); render(); });

    head('[5] 제안서를 넣어도 창이 저절로 뜨지 않는다');
    const r5 = await pg.evaluate((P) => {
      const P1 = { co: '홍길동생명', nm: '견본 제안 가', premMan: '5', rows: [{ on: true, k: 'cancer', v: 3000, raw: '암진단비 3,000만원' }], other: [], ext: [] };
      const P2 = { co: '홍길동화재', nm: '견본 제안 나', premMan: '6', rows: [{ on: true, k: 'stroke', v: 2000, raw: '뇌혈관 2,000만원' }], other: [], ext: [] };
      const a = ppPush(P1, 'a.pdf'), b2 = ppPush(P2, 'b.pdf'); save(); render();
      return { ok: !!(a && b2), pop: !!document.querySelector(P) };
    }, POP);
    is(r5.ok && !r5.pop, '두 장을 넣은 뒤 창이 없다');
    await pg.evaluate(() => { S.after.splice(-2, 2); S.polOpen = {}; save(); render(); });
    await pg.emulateMedia({ media: 'print' });
    await pg.click(ROWBTN).catch(() => {});
    await pg.evaluate(() => { S.polOpen[S.before[0].id] = true; render(); }); await pg.waitForTimeout(200);
    const pr = await pg.evaluate((P) => { const p = document.querySelector(P); return p ? getComputedStyle(p).display : 'none'; }, POP);
    head('[5-2] 인쇄');
    is(pr === 'none', '인쇄에는 창이 안 나온다 — display:' + pr);
    await pg.emulateMedia({ media: 'screen' });
    await pg.close();

    head('[6] 폰(390px) — 고객 정보 한 줄 · 입력이 위로');
    const ph = await open(390, 844);
    const r6 = await ph.evaluate((a) => {
      const full = document.querySelector('.bwk-whofull'), btn = document.querySelector(a.W), c = document.querySelector(a.C);
      return { fullH: full ? Math.round(full.getBoundingClientRect().height) : 0, btn: !!(btn && btn.getBoundingClientRect().height >= 44),
        colsTop: Math.round(c.getBoundingClientRect().top + scrollY), wide: document.documentElement.scrollWidth > innerWidth + 2 };
    }, { W: WHOBTN, C: COLS });
    is(r6.fullH === 0 && r6.btn, '고객 칸 대신 한 줄 + 「✏️ 고객 정보」 단추(44px 이상) — 펴진 칸 높이 ' + r6.fullH);
    is(r6.colsTop < 1300, '① · ② 입력이 위로 — ' + r6.colsTop + 'px (예전 1,921px)');
    is(!r6.wide, '옆으로 안 넘친다');
    await ph.click(WHOBTN); await ph.waitForTimeout(400);
    const r6b = await ph.evaluate((P) => { const p = document.querySelector(P); return { pop: !!p, age: !!(p && p.querySelector('input[value="' + S.who.age + '"]')), dup: document.querySelectorAll('#we_who_incMan').length }; }, POP);
    is(r6b.pop && r6b.age, '단추를 누르면 고객 정보 창(나이 칸)이 뜬다');
    is(r6b.dup === 1, '같은 칸이 두 벌 서지 않는다 — 소득 칸 ' + r6b.dup + '개');
    const bx2 = await popBox(ph);
    is(!!bx2 && bx2.l >= 0 && bx2.rr <= bx2.W + 1 && bx2.b <= bx2.H + 1, '폰에서 창이 화면을 넘지 않는다');
    await ph.evaluate(() => bwkPopClose());
    await ph.close();

    head('[7] 터진 것');
    is(errs.length === 0, '페이지 오류 0' + (errs.length ? ' — ' + errs.slice(0, 3).join(' | ') : ''));
  } catch (e) { is(false, '점검이 돌다 멈췄습니다 — ' + String(e).slice(0, 200)); }
  await b.close(); srv.close();
  console.log(bad ? '\n✗ ' + bad + '개 어긋남' : '\n✓ 고치기가 팝업으로 뜹니다');
  process.exit(bad ? 1 : 0);
});
