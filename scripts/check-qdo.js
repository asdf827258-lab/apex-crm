/* 📋 check-qdo — 「지금 이분」 에서 <b>오늘 뭐 할지</b> 와 <b>어느 칸을 열지</b> (판 X1114 · X1115)
 *
 * 사장님 말씀 (2026-12-21)
 *   「고쳐야지 오늘 이분에서, <b>상품전략만 지금띄우잖아 이러면 안되고, 선택할수 있도록 해야지</b>
 *    클릭하면, <b>오른쪽에 화면을 바로 띄우던가, 핸드폰이면 그쪽 칸으로 변경</b>되도록 바꾸고
 *    오늘 이분이 너무 비효율적이야. 여기서 <b>오늘 이분에게 뭐할지도</b> 띄워야지
 *    그리고 <b>상황별 , 월별로 클릭하면 해당하는 고객들 뜨는지</b>도 정리해」
 *
 * ★ 이 자는 <b>함수를 안 부릅니다</b> — 화면이 주는 단추만 누르고 화면에 찍힌 글자만 읽습니다
 *   (CLAUDE.md 8번 「무엇을 지키는가를 재라 — 지금 어떻게 생겼는가가 아니라」).
 *   그래서 걸개는 <b>태그·클래스 이름이 아니라 눈에 보이는 결과</b>입니다 —
 *   섰나 · 눌리나 · 그 칸으로 가나 · 명단이 나오나.
 *
 * 재는 것
 *   [1] 카드마다 「오늘 이분께」 한 줄이 선다 (한 장도 빠짐없이)
 *   [2] 그 글이 <b>오른쪽 고객 창</b> 「오늘 할 일」 과 같다 — 한 화면 두 답 금지 (5번)
 *   [3] 15px 아래 글씨가 없고 글이 잘리지 않는다 (판 X1071 · 예전 13px 꼬리글 자리)
 *   [4] 열어 볼 칸 — 보장 · 서류 · 정보 칩 셋이 선다(어디에 열리는지는 칩 제 이름표에)
 *   [5] PC — 🩺 보장을 누르면 <b>오른쪽 칸</b>이 그 탭으로 서고 카드를 안 덮는다
 *   [6] 폰 — 같은 칩이 <b>아래에서 올라오는 판</b>을 그 탭으로 연다
 *   [7] 고객 줄이 없는 배정 분께는 칩을 <b>안 세운다</b> — 눌러도 못 가는 단추 금지 (1번)
 *   [8] 상황별(지금 N명) 다섯을 누르면 <b>그 단계 고객 명단</b>이 뜬다
 *   [9] 월별(이번 달) 다섯을 누르면 <b>명단</b>이 뜨거나, 없으면 <b>없다고 말한다</b> — 조용히 비지 않는다
 */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');

const ROOT = path.resolve(__dirname, '..');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json' };

/* 견본은 check-gone 것을 <b>그대로 씁니다</b> — 여기서 또 짓지 않습니다 (5번) */
const GS = fs.readFileSync(path.join(__dirname, 'check-gone.js'), 'utf8');
const g0 = GS.indexOf('const NM = ['), g1 = GS.indexOf('\n};\n', GS.indexOf('const SEED = ('));
const { NM, DB, SEED } = new Function(GS.slice(g0, g1 + 3) + '\nreturn { NM, DB, SEED };')();

let bad = 0, n = 0;
const is = (ok, t) => { n++; if (!ok) bad++; console.log((ok ? '  ✓ ' : '  ✗ ') + t); };

(async () => {
  const srv = http.createServer((rq, rs) => {
    const p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
    const f = path.join(ROOT, p);
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.writeHead(404); rs.end('no'); return; }
    rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'text/plain' });
    fs.createReadStream(f).pipe(rs);
  });
  await new Promise(r => srv.listen(0, r));
  const port = srv.address().port;
  const b = await chromium.launch();

  /* link=true 면 배정 줄이 고객 줄과 이어집니다(사장님 CRM 의 보통 꼴) */
  async function open(w, link) {
    const ctx = await b.newContext({ viewport: { width: w, height: 1100 } });
    await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
    const pg = await ctx.newPage();
    await pg.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForFunction(() => typeof window.OS !== 'undefined' && typeof window.go === 'function', { timeout: 180000 });
    await pg.waitForTimeout(2600);
    await pg.evaluate(SEED, { NM, DB });
    await pg.waitForTimeout(1200);
    await pg.evaluate(lk => {
      const m = (new Date()).toISOString().slice(0, 7);
      /* 📞 이번 달 통화 — AR.calls 의 칸 이름은 본체가 담는 그대로({w,d,h,r,b}) */
      AR.calls = [
        { w: 'me', d: m + '-02', h: 10, r: 'TA완료', b: 'd1' },
        { w: 'me', d: m + '-05', h: 14, r: '부재', b: 'd2' },
        { w: 'me', d: m + '-09', h: 11, r: 'TA완료', b: 'd1' }
      ];
      if (lk) (AR.db || []).forEach((r, i) => { r.client_id = 'c' + (i + 1); });
      try { hmStepsFresh(); } catch (e) {}
      try { HOME_V2.paint(); } catch (e) {}
    }, !!link);
    await pg.waitForTimeout(1800);
    return pg;
  }

  const CH = ['보장', '서류', '정보'];
  const cardsOf = pg => pg.evaluate(() => [...document.querySelectorAll('.hv2 .qc')].map(c => {
    const q = c.querySelector('.qdo');
    const sz = e => { try { return Math.round(parseFloat(getComputedStyle(e).fontSize) * 10) / 10; } catch (x) { return 99; } };
    const todoEl = q ? [...q.children].find(e => /오늘 이분께/.test(e.innerText || '')) : null;
    return {
      k: c.getAttribute('data-k') || '',
      nm: ((c.querySelector('.nm') || {}).innerText || '').trim(),
      todo: todoEl ? (todoEl.innerText || '').replace(/\s+/g, ' ').replace(/^.*오늘 이분께\s*/, '').trim() : '',
      chips: q ? [...q.querySelectorAll('button')].map(e => (e.innerText || '').replace(/\s+/g, ' ').trim()) : [],
      small: q ? [...q.querySelectorAll('*')].map(sz).filter(x => x < 15) : [],
      clip: q ? [...q.querySelectorAll('*')].some(e => e.scrollWidth > e.clientWidth + 2) : false
    };
  }));

  console.log('\n📋 지금 이분 — 오늘 뭐 할지 · 어느 칸을 열지 (판 X1114)\n');

  /* ── PC (이어진 분) ───────────────────────────────────────── */
  const pc = await open(1440, true);
  const C = await cardsOf(pc);
  const noTodo = C.filter(x => !x.todo);
  is(C.length >= 8 && !noTodo.length, '[1] 카드 ' + C.length + '장 모두 「오늘 이분께」 한 줄이 선다 ← 빠진 분 ' + noTodo.length + (noTodo.length ? ' (' + noTodo.slice(0, 3).map(x => x.k).join(',') + ')' : ''));

  const small = C.reduce((a, x) => a.concat(x.small), []);
  is(!small.length, '[3a] 15px 아래 글씨 0개 ← ' + (small.length ? small.join(',') : '없음'));
  is(!C.some(x => x.clip), '[3b] 할 일 글이 한 줄에서 안 잘린다 (예전 13px 꼬리글은 끝이 사라졌습니다)');

  const chipBad = C.filter(x => CH.some(t => !x.chips.some(c => c.indexOf(t) >= 0)));
  is(!chipBad.length, '[4] 모든 카드에 「보장 · 서류 · 정보」 셋이 선다 ← 빠진 분 ' + chipBad.length);

  /* [5] 🩺 보장 → 오른쪽 칸이 그 탭으로 · 카드를 안 덮음 */
  await pc.evaluate(() => {
    const c = document.querySelector('.hv2 .qc');
    const t = [...c.querySelectorAll('.qdo button')].find(e => /보장/.test(e.innerText || ''));
    if (t) t.click();
  });
  await pc.waitForTimeout(2400);
  const P5 = await pc.evaluate(() => {
    const o = document.getElementById('cusOver');
    const on = [...document.querySelectorAll('#cusOver .cus-tabs button')].filter(e => e.className.indexOf('on') >= 0).map(e => (e.innerText || '').trim());
    const c = document.querySelector('.hv2 .qc');
    const r = o ? o.getBoundingClientRect() : null, cr = c ? c.getBoundingClientRect() : null;
    return { open: !!(o && o.className.indexOf('on') >= 0), dock: !!(o && o.className.indexOf('dock') >= 0),
      tab: on.join('/'), over: (r && cr) ? Math.round(Math.max(0, cr.right - r.left)) : -1 };
  });
  is(P5.open && P5.dock && /보장/.test(P5.tab) && P5.over === 0,
    '[5] PC — 🩺 보장을 누르면 오른쪽 칸이 「' + P5.tab + '」 으로 서고 카드와 겹침 ' + P5.over + 'px ← ' + JSON.stringify(P5));

  /* [2] 카드의 할 일 == 오른쪽 창의 할 일 (같은 자를 쓰나) */
  const P2 = await pc.evaluate(() => {
    const pane = document.querySelector('#cusOver .cusq-t');
    const card0 = document.querySelector('.hv2 .qc .qdo');
    /* ★ 칩 줄은 <b>글자가 아니라 칸으로</b> 뗄니다 — 안내 글을 고칠 때마다 자가 울지 않게 (8번) */
    const card = card0 ? card0.cloneNode(true) : null;
    if (card) [...card.querySelectorAll('.qdo-r')].forEach(e => e.remove());
    const cut = s => (s || '').replace(/\s+/g, ' ').replace(/^.*?(오늘 할 일|오늘 이분께)\s*[—-]?\s*/, '').trim();
    return { pane: cut(pane && pane.innerText), card: cut(card && card.textContent).trim() };
  });
  is(!!P2.pane && !!P2.card && P2.pane === P2.card,
    '[2] 카드와 오른쪽 창이 <b>같은 말</b>을 한다 (hmTodoOf 한 곳) ← 카드「' + P2.card.slice(0, 34) + '」 / 창「' + P2.pane.slice(0, 34) + '」');

  /* ── [7] 안 이어진 배정 분께는 칩을 안 세운다 ──────────────── */
  const pc2 = await open(1440, false);
  const C2 = await cardsOf(pc2);
  const db2 = C2.filter(x => /^db:/.test(x.k)), cli2 = C2.filter(x => /^touch:/.test(x.k));
  is(db2.length > 0 && db2.every(x => !x.chips.length) && cli2.length > 0 && cli2.every(x => x.chips.length === 3),
    '[7] 고객 줄이 없는 배정 분 ' + db2.length + '명께는 칩이 안 서고, 고객 줄 ' + cli2.length + '명께는 선다 (못 가는 단추 금지)');
  is(db2.every(x => !!x.todo), '[1b] 칩이 없어도 「오늘 이분께」 는 선다 ← 빠진 분 ' + db2.filter(x => !x.todo).length);
  await pc2.close();

  /* ── [6] 폰 ──────────────────────────────────────────────── */
  const ph = await open(390, true);
  await ph.evaluate(() => {
    const c = document.querySelector('.hv2 .qc');
    const t = [...c.querySelectorAll('.qdo button')].find(e => /서류/.test(e.innerText || ''));
    if (t) t.click();
  });
  await ph.waitForTimeout(2400);
  const P6 = await ph.evaluate(() => {
    const o = document.getElementById('cusOver');
    const on = [...document.querySelectorAll('#cusOver .cus-tabs button')].filter(e => e.className.indexOf('on') >= 0).map(e => (e.innerText || '').trim());
    const r = o ? o.getBoundingClientRect() : null;
    return { open: !!(o && o.className.indexOf('on') >= 0), dock: !!(o && o.className.indexOf('dock') >= 0), tab: on.join('/'), w: r ? Math.round(r.width) : 0 };
  });
  is(P6.open && !P6.dock && /서류/.test(P6.tab) && P6.w >= 380,
    '[6] 폰 — 📄 서류를 누르면 아래에서 올라오는 판이 「' + P6.tab + '」 으로 선다 (폭 ' + P6.w + ') ← ' + JSON.stringify(P6));
  await ph.close();

  /* ── [8][9] 상황별 · 월별을 누르면 그 고객들이 뜨나 ────────── */
  const pg = await open(1440, true);
  const rows = await pg.evaluate(() => {
    const s = document.querySelector('.hv2 .stm'); if (!s) return { now: [], mon: [] };
    const pick = sel => [...s.querySelectorAll(sel)].map((x, i) => ({ i, t: (x.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 18) }));
    return { now: pick('.stm-r.stm1 button'), mon: pick('.act.stmmon .act-r button') };
  });
  async function press(sel, i) {
    await pg.evaluate(() => { try { HOME_V2.close(); } catch (e) {} });
    await pg.waitForTimeout(450);
    const n2 = await pg.$$(sel);
    if (!n2[i]) return null;
    await n2[i].click();
    await pg.waitForTimeout(1100);
    return pg.evaluate(() => {
      const box = document.querySelector('#hv2Sheet .sh-in, #hv2Sheet, .hv2-sheet');
      if (!box) return { open: false };
      const names = [...box.querySelectorAll('button,a')].map(e => (e.innerText || '').replace(/\s+/g, ' ').trim()).filter(t => /님/.test(t));
      const tx = (box.innerText || '').replace(/\s+/g, ' ');
      return { open: true, n: names.length, says: /아직 없어요|없습니다|한 분도|0건|0명/.test(tx), head: tx.slice(0, 46) };
    });
  }
  let okNow = 0, okMon = 0, badNow = [], badMon = [];
  for (const x of rows.now) {
    const r = await press('.hv2 .stm .stm-r.stm1 button', x.i);
    if (r && r.open && (r.n > 0 || r.says)) okNow++; else badNow.push(x.t + '→' + JSON.stringify(r));
  }
  for (const x of rows.mon) {
    const r = await press('.hv2 .stm .act.stmmon .act-r button', x.i);
    if (r && r.open && (r.n > 0 || r.says)) okMon++; else badMon.push(x.t + '→' + JSON.stringify(r));
  }
  is(rows.now.length === 5 && okNow === 5, '[8] 상황별 다섯을 누르면 다섯 다 그 단계 명단이 뜬다 (' + okNow + '/' + rows.now.length + ') ← ' + badNow.join(' | '));
  is(rows.mon.length === 5 && okMon === 5, '[9] 월별 다섯을 누르면 다섯 다 명단이 뜨거나 「없다」고 말한다 (' + okMon + '/' + rows.mon.length + ') ← ' + badMon.join(' | '));

  /* [8b] 좁힌 단계의 명단이 <b>정말 그 단계 분</b>인가 — 이름이 「지금 이분」 과 겹치나 */
  const P8 = await pg.evaluate(() => {
    try { HOME_V2.close(); } catch (e) {}
    const b1 = document.querySelector('.hv2 .stm .stm-r.stm1 button'); if (b1) b1.click();
    return new Promise(r => setTimeout(() => {
      const box = document.querySelector('#hv2Sheet .sh-in, #hv2Sheet, .hv2-sheet');
      const names = box ? [...box.querySelectorAll('button,a')].map(e => ((e.innerText || '').match(/([가-힣]{2,4})님/) || [0, ''])[1]).filter(Boolean) : [];
      const rail = [...document.querySelectorAll('.hv2 .qc .nm')].map(e => (e.innerText || '').replace(/님$/, '').trim());
      r({ names: [...new Set(names)], rail: [...new Set(rail)] });
    }, 1100));
  });
  is(P8.names.length > 0 && P8.names.every(x => P8.rail.indexOf(x) >= 0),
    '[8b] 그 명단의 분들이 모두 「지금 이분」 에도 있는 분이다 (사람을 새로 안 짓는다) ← ' + P8.names.join(','));

  await pg.close();
  await pc.close();
  await b.close(); srv.close();

  console.log('\n' + (bad ? '✗ check-qdo — ' + bad + '개 틀림 (모두 ' + n + '가지)' : '✓ check-qdo — ' + n + '가지 다 맞음'));
  process.exit(bad ? 1 : 0);
})();
