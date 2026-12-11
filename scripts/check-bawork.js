/* ══ 🧰 <b>보장분석 — 설계사 작업대</b> (판 X746) ══════════════════════════════

   사장님 말씀 2026-12-05 — 「너가 설계사라고 생각하고, <b>기존 틀 벗어나도 되니</b>, 정말 보기 쉽고
   사용하기 쉽게 만들어줘, <b>모든 기능을 재배치해도 좋아</b> 어떻게 사용하면 좋을지 설계사 관점에서
   분석하고 만들어줘」.

   ── 이 자가 지키는 것 (눈에 보이는 결과로 잽니다 · 8번) ──────────────
     [1] 처음 여는 분은 <b>작업대</b> — 내용보다 먼저 서던 단추 띠 셋(내보내기 · 저장 · 손보기 · 자료)이
         <b>안 보이고</b>, 계약이 없으면 할 일 셋(KB PDF · 손으로 · 예시)만 선다. PDF 를 끌어다 놓는 칸 ·
         읽는 중을 보여 줄 칸(#kbBox)이 그대로 있다.
     [2] 오른쪽 결과의 월 보험료 · 늘고 준 담보 수가 <b>예전 화면 · 엑셀과 같은 자</b> (엑셀 맨 아래 합계까지 · 판 X747)
         (premCalc · diff(calc())) — 아래 한눈에 표가 같은 수를 <b>또</b> 세우지 않는다 (0-1 · 5번).
     [3] 계약 한 줄에서 <b>해지</b>를 누르면 그 자리에서 결과가 바뀌고, 줄이 「해지」 로 보인다(글자로도).
     [4] ✏️ 고치기 → <b>예전 편집판 그대로</b> 펴진다(담보 칸을 두 벌로 만들지 않음).
     [5] <b>지운 기능이 없다</b> — 예전 단추 띠 · 📚 자료 띠의 단추가 하는 일이 작업대 · 📚 자료 · ⋯ 더보기 어딘가에
         <b>같은 부름</b>으로 있다.
     [6] 빈 곳 — 넓은 담보가 좁은 담보를 덮는다(뇌혈관이 있으면 뇌출혈을 「없음」 이라 하지 않음 · rankHave).
     [7] 「🔧 자세히」 ↔ 「🧰 작업대로」 가 오가고, 고른 것이 다시 열어도 남는다.
     [8] 폰(390) — 옆으로 안 밀리고, 누르는 것은 44px, 손 닿는 곳에 결과 한 줄과 「보여주기」.
     [9] 터진 것 0 · 바깥을 안 부른다.

   돌리기:  node scripts/check-bawork.js                                         */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = process.cwd(), PORT = 9633;
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = (t) => console.log('\n' + t);
const MT = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; }
    s.writeHead(200, { 'Content-Type': MT[path.extname(p).toLowerCase()] || 'application/octet-stream' }); s.end(d); });
});
const URL0 = 'http://127.0.0.1:' + PORT + '/app/ba.html';

srv.listen(PORT, async () => {
  const b = await chromium.launch();
  let out = 0; const errs = [];
  const mk = async (vp) => {
    const ctx = await b.newContext({ viewport: vp });
    await ctx.route('**://**', (r) => {
      const u = r.request().url();
      if (u.indexOf('127.0.0.1:' + PORT) >= 0) return r.continue();
      if (/fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net/.test(u)) return r.abort();  /* 글꼴만 — 세지 않습니다 */
      out++; return r.abort();
    });
    const pg = await ctx.newPage();
    pg.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
    pg.on('dialog', (d) => d.accept());
    await pg.goto(URL0, { waitUntil: 'domcontentloaded' });
    await pg.waitForTimeout(700);
    return pg;
  };
  const pg = await mk({ width: 1440, height: 900 });
  await pg.evaluate(() => { localStorage.clear(); window.confirm = () => true; });
  await pg.reload({ waitUntil: 'domcontentloaded' }); await pg.waitForTimeout(600);

  head('[1] 처음은 작업대 — 단추 띠 대신 할 일 셋');
  const e0 = await pg.evaluate(() => {
    const vis = (sel) => { const e = document.querySelector(sel); return !!(e && e.offsetParent !== null && e.getBoundingClientRect().height > 0); };
    const st = [].map.call(document.querySelectorAll('.bwk-start button'), (x) => x.textContent.replace(/\s+/g, ' ').trim());
    return { bwk: !!document.querySelector('#app .bwk'), grp: vis('#baGrp'), doc: vis('#baDocBar'), steps: vis('#bsSteps'),
      st, drop: !!document.getElementById('kbDrop'), box: !!document.getElementById('kbBox') };
  });
  is(e0.bwk, '만들기 화면이 작업대(.bwk)로 선다');
  is(!e0.grp && !e0.doc && !e0.steps, '단추 띠 셋(묶음 · 📚 자료 띠 · 네 걸음)이 안 보인다 — 묶음 ' + e0.grp + ' · 자료 ' + e0.doc + ' · 걸음 ' + e0.steps);
  is(e0.st.length === 3 && /KB/.test(e0.st[0]) && /손으로/.test(e0.st[1]) && /예시/.test(e0.st[2]), '계약 0건 — 할 일 셋만: ' + e0.st.map((x) => x.slice(0, 14)).join(' / '));
  is(e0.drop && e0.box, 'PDF 를 끌어다 놓는 칸(#kbDrop) · 읽는 중을 보일 칸(#kbBox)이 있다');

  await pg.evaluate(() => { doSample(); });
  await pg.waitForTimeout(300);

  head('[2] 결과 칸의 수 = 예전 화면 · 엑셀과 같은 자 · 한 화면에 한 번');
  const r2 = await pg.evaluate(() => {
    const res = document.getElementById('bwkRes'), P = premCalc(), D = diff(calc());
    const pb = res.querySelectorAll('.bwk-prem b');
    const cnt = [].map.call(res.querySelectorAll('.bwk-cnt b'), (x) => x.textContent.trim());
    return { b: pb[0].textContent.trim(), a: pb[1].textContent.trim(), wb: fee(P.monB), wa: fee(P.monA),
      gain: cnt[0], loss: cnt[1], wg: String(D.gain.length), wl: String(D.loss.length),
      kpi: document.querySelectorAll('#app .bwk .bmk-kpi').length, tbl: !!document.querySelector('#app .bwk .bmk-t'),
      have: !!document.getElementById('kbBox'), pp: !!document.getElementById('ppBox') };
  });
  is(r2.b === r2.wb && r2.a === r2.wa, '월 보험료 지금 → 바꾸면 = premCalc 그대로 — ' + r2.b + ' → ' + r2.a + ' (자 ' + r2.wb + ' → ' + r2.wa + ')');
  is(r2.gain === r2.wg && r2.loss === r2.wl, '늘어나는 · 줄어드는 담보 = diff(calc()) 그대로 — ' + r2.gain + ' · ' + r2.loss);
  is(r2.tbl && r2.kpi === 0, '아래에 📋 한눈에 표가 서고, 같은 숫자 칸을 또 세우지 않는다 (숫자 칸 ' + r2.kpi + ')');
  is(r2.have && r2.pp, 'KB · 제안서를 읽는 중을 보일 칸(#kbBox · #ppBox)이 계약이 있어도 있다');
  /* ★ 판 X747 — 엑셀 맨 아래 「월 보험료」 합계도 같은 자(premCalc). calc().premB 는 납입이 끝난 계약까지 더해
     화면 117,500원 · 엑셀 12.99(129,900원) 로 두 답이었습니다 (사장님 말씀 2026-12-06 「응 같게 맞춰주고」) */
  const x2 = await pg.evaluate(() => {
    const f = BA_XL.build({}).files, s1 = Array.isArray(f) ? (f.find((z) => (z.n || z.name) === 'xl/worksheets/sheet1.xml') || {}) : null;
    const xml = s1 ? (s1.d || s1.data || s1.s) : f['xl/worksheets/sheet1.xml'];
    const last = String(xml).split('<row ').pop(), m = last.match(/<c r="E\d+"[^>]*><v>([^<]*)<\/v>/);
    const P = premCalc(), done = S.before.filter((p) => payCalc(p, 'before').done).length;
    return { e: m ? +m[1] : null, want: Math.round(P.monB * 100) / 100, done, say: /납입완료/.test(last) };
  });
  is(x2.e === x2.want, '엑셀 월 보험료 합계 = 화면과 같은 자 — 엑셀 ' + x2.e + '만원 · 화면 ' + x2.want + '만원');
  is(x2.done === 0 || x2.say, '납입완료 계약을 합계에서 뺐다고 엑셀에 밝힌다 (납입완료 ' + x2.done + '건)');

  head('[3] 해지 한 번 → 그 자리에서 결과가 바뀐다');
  const r3 = await pg.evaluate(() => {
    const i = S.before.findIndex((p) => (p.act || 'keep') === 'keep' && payCalc(p, 'before').prem && !payCalc(p, 'before').done);
    const row = document.querySelectorAll('#bwkHave .bwk-row')[i];
    const before = document.querySelectorAll('#bwkRes .bwk-prem b')[1].textContent.trim();
    row.querySelector('.bwk-seg button.cancel').click();
    const row2 = document.querySelectorAll('#bwkHave .bwk-row')[i];
    return { i, act: S.before[i].act, before, after: document.querySelectorAll('#bwkRes .bwk-prem b')[1].textContent.trim(),
      want: fee(premCalc().monA), cls: row2.className, txt: row2.textContent, on: row2.querySelector('.bwk-seg .on').textContent };
  });
  is(r3.act === 'cancel', '눌러 둔 계약이 해지로 — ' + r3.act);
  is(r3.after === r3.want && r3.after !== r3.before, '바꾸면 월 보험료가 그 자리에서 ' + r3.before + ' → ' + r3.after);
  is(/cancel/.test(r3.cls) && /해지/.test(r3.on) && /빠집니다/.test(r3.txt), '줄이 해지로 보이고 글자로도 말한다 — 「' + r3.on + '」');
  await pg.evaluate((i) => setAct(i, 'keep'), r3.i);

  head('[4] ✏️ 고치기 → 예전 편집판 그대로');
  const r4 = await pg.evaluate(() => {
    document.querySelector('#bwkHave .bwk-row .bwk-ic').click();
    const ed = document.querySelector('#bwkHave .bwk-edit .pol.open');
    const has = !!(ed && ed.querySelector('input'));
    polFold(S.before[0].id);
    return { has, back: !document.querySelector('#bwkHave .bwk-edit') && document.querySelectorAll('#bwkHave .bwk-row').length === S.before.length };
  });
  is(r4.has, '편집판(.pol.open · 적는 칸)이 그 줄 자리에 펴진다');
  is(r4.back, '다시 접으면 한 줄로 돌아온다');

  head('[5] 지운 기능이 없다 — 예전 단추가 하는 일이 작업대 어딘가에');
  const r5 = await pg.evaluate(() => {
    const call = (s) => (s || '').replace(/^bwkClose\(\);/, '').split(';')[0].replace(/\s+/g, '').replace(/"/g, "'");
    const old = [].map.call(document.querySelectorAll('#baGrp button, #bkShelfBtns button, #sideBox button'), (x) => call(x.getAttribute('onclick'))).filter(Boolean);
    /* 예전 화면에만 뜻이 있는 것 — 「한 장으로 다 보기」 는 네 걸음을 한 장으로 펴는 단추, 「작업대로」 는 여기로 오는 길 */
    const SKIP = ['bsAllToggle()', "bwkSet('easy')"];
    const seen = {};
    const grab = () => [].forEach.call(document.querySelectorAll('#app .bwk [onclick], #bwkSh [onclick]'), (x) => { seen[call(x.getAttribute('onclick'))] = 1; });
    grab(); bwkSheet('more'); grab(); bwkSheet('doc'); grab(); bwkClose();
    const uniq = old.filter((v, i, a) => a.indexOf(v) === i && SKIP.indexOf(v) < 0);
    return { n: uniq.length, miss: uniq.filter((v) => !seen[v]) };
  });
  is(r5.n >= 20, '예전 단추를 셌다 — ' + r5.n + '가지 (0 이면 이 자가 아무것도 안 본 것)');
  is(r5.miss.length === 0, '작업대에 없는 부름 0 ' + (r5.miss.length ? '⟨' + r5.miss.join(' · ') + '⟩' : ''));

  head('[6] 빈 곳 — 넓은 담보가 좁은 담보를 덮는다');
  const r6 = await pg.evaluate(() => {
    const C = calc(), chips = [].map.call(document.querySelectorAll('#bwkGap .bwk-gapl [data-k]'), (x) => x.getAttribute('data-k'));
    const wrong = chips.filter((k) => gapState(k, rankHave(k, C.a) || C.a[k]) === 'o');
    /* 견본은 바꾸면 뇌혈관이 들어오고 뇌출혈은 따로 없다 — 덮는 규칙이 없으면 「뇌출혈 없음」 이 선다 */
    const cover = !(C.a.brainh > 0) && rankHave('brainh', C.a) >= (SSTD.brainh || 1);
    return { n: chips.length, wrong, cover, brainh: chips.indexOf('brainh') >= 0 };
  });
  is(r6.n > 0, '빈 곳 칩이 섰다 — ' + r6.n + '개');
  is(r6.wrong.length === 0, '찬 자리를 「없음 · 적음」 이라 하지 않는다 ' + (r6.wrong.length ? '⟨' + r6.wrong.join(',') + '⟩' : ''));
  is(r6.cover && !r6.brainh, '뇌혈관이 덮는 뇌출혈을 빈 곳이라 하지 않는다 (덮음 ' + r6.cover + ')');

  head('[7] 🔧 자세히 ↔ 🧰 작업대로 — 다시 열어도 남는다');
  await pg.evaluate(() => bwkSet('pro'));
  await pg.reload({ waitUntil: 'domcontentloaded' }); await pg.waitForTimeout(600);
  const r7 = await pg.evaluate(() => ({ old: !!document.getElementById('bsMain'), bwk: !!document.querySelector('#app .bwk'),
    grp: document.getElementById('baGrp').offsetParent !== null, back: document.getElementById('bwkUiBtn').offsetParent !== null }));
  is(r7.old && !r7.bwk && r7.grp, '자세히 = 예전 네 걸음 화면 · 단추 묶음이 다시 선다 (다시 열어도)');
  is(r7.back, '예전 화면에 「🧰 작업대로」 단추가 있다');
  await pg.click('#bwkUiBtn'); await pg.waitForTimeout(300);
  is(await pg.evaluate(() => !!document.querySelector('#app .bwk') && localStorage.getItem('ba_ui_v1') === 'easy'), '눌러서 작업대로 돌아온다');

  head('[8] 폰(390)');
  const pp = await mk({ width: 390, height: 844 });
  await pp.evaluate(() => { localStorage.clear(); window.confirm = () => true; doSample(); });
  await pp.waitForTimeout(400);
  const r8 = await pp.evaluate(() => {
    const small = [];
    [].forEach.call(document.querySelectorAll('#app .bwk button, #app .bwk select, #app .bwk input'), (x) => {
      const r = x.getBoundingClientRect(); if (!r.width || x.closest('.bwk-edit')) return;
      if (r.height < 44) small.push((x.textContent || x.tagName).trim().slice(0, 12) + ' ' + Math.round(r.height));
    });
    const dk = document.querySelector('.bwk-dock'), ds = dk && getComputedStyle(dk);
    return { sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, small,
      dock: !!(ds && ds.position === 'fixed' && ds.display !== 'none' && /보여주기/.test(dk.textContent) && /원/.test(dk.textContent)) };
  });
  is(r8.sw <= r8.cw + 1, '옆으로 안 밀린다 — ' + r8.sw + ' / ' + r8.cw);
  is(r8.small.length === 0, '누르는 것 44px 아래 0 ' + (r8.small.length ? '⟨' + r8.small.slice(0, 6).join(' / ') + '⟩' : ''));
  is(r8.dock, '손 닿는 아래에 월 보험료 한 줄과 「👤 보여주기」');

  head('[10] 🙋 <b>말풍선은 여기서도 선다</b> — 사장님 말씀 2026-12-11');
  /* ★★ 「지금 이 부분이 <b>다른걸 누르면 사라지는데</b>, <b>절대 안 사라지게</b> 고정값으로 만들어」.
     재어 보니 말풍선은 예전 네 걸음 · 보여주기 · 요청서 · 자료 패널 · 한 장씩 넘기기에서
     모두 서는데 <b>작업대에서만</b> ba-work.js 의 한 줄이 숨기고 있었습니다 (판 X823).
     ⚠ 이름이 아니라 <b>눈에 보이는 결과</b>로 잽니다 — 서 있나 · 글이 있나 · 내려도 그대로인가 (8번). */
  const bm = await pg.evaluate(() => {
    const e = document.getElementById('bmTalk');
    if (!e) return { no: '말풍선 칸이 없음' };
    const st = getComputedStyle(e), r = e.getBoundingClientRect();
    return { 보이나: e.offsetParent !== null && st.display !== 'none' && r.height > 4,
      글: (e.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 40),
      얼굴: !!e.querySelector('svg.bm-f'),
      작업대: document.body.className.indexOf('bwk-on') >= 0 };
  });
  is(!bm.no && bm.작업대, '지금 <b>작업대</b>가 맞나 — ' + (bm.no || bm.작업대));
  is(!bm.no && bm.보이나, '★★ 작업대에서도 말풍선이 <b>선다</b> — ' + (bm.no || '⟨' + bm.글 + '⟩'));
  is(!bm.no && bm.글.length > 5, '그 안에 <b>할 말</b>이 적혀 있나');
  is(!bm.no && bm.얼굴, '얼굴(직접 그린 SVG)도 같이 서나');
  /* 내려도 그대로인가 — 띠가 붙박이라 그 자리에 있어야 합니다 */
  const bmScroll = await pg.evaluate(async () => {
    const e = document.getElementById('bmTalk');
    const a = Math.round(e.getBoundingClientRect().top);
    window.scrollTo(0, 1200); await new Promise((r) => setTimeout(r, 300));
    const r2 = e.getBoundingClientRect();
    window.scrollTo(0, 0);
    return { 전: a, 후: Math.round(r2.top), 화면안: r2.bottom > 0 && r2.top < innerHeight };
  });
  is(bmScroll.화면안 && Math.abs(bmScroll.후 - bmScroll.전) <= 2,
    '★★ 1,200px 내려도 <b>그 자리에</b> 있나 (붙박이) — ' + JSON.stringify(bmScroll));
  /* ⛔ 걸음 띠 · 단추 묶음 · 자료 띠는 <b>그대로 숨어</b> 있어야 합니다 — 작업대가 그 일을
     제 판에서 하므로 같이 세우면 한 화면에 두 벌이 됩니다 (5번). */
  const stillHid = await pg.evaluate(() => {
    const v = (id) => { const e = document.getElementById(id); return !!(e && e.offsetParent !== null); };
    return { 걸음: v('bsSteps'), 묶음: v('baGrp'), 자료띠: v('baDocBar') };
  });
  is(!stillHid.걸음 && !stillHid.묶음 && !stillHid.자료띠,
    '⛔ 걸음 띠 · 단추 묶음 · 자료 띠는 <b>그대로 숨어</b> 있나 (두 벌 금지 · 5번) — ' + JSON.stringify(stillHid));
  const bmP = await pp.evaluate(() => {
    const e = document.getElementById('bmTalk');
    if (!e) return { no: '없음' };
    const st = getComputedStyle(e), r = e.getBoundingClientRect();
    return { 보이나: e.offsetParent !== null && st.display !== 'none' && r.height > 4,
      작업대: document.body.className.indexOf('bwk-on') >= 0,
      옆샘: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1 };
  });
  is(!bmP.no && bmP.보이나, '폰(390)에서도 선다 — ' + (bmP.no || JSON.stringify(bmP)));
  is(!bmP.no && !bmP.옆샘, '말풍선이 서도 폰에서 <b>옆으로 안 밀린다</b>');

  head('[9] 터진 것 · 바깥');
  if (errs.length) errs.slice(0, 4).forEach((e) => console.log('      · ' + e));
  is(errs.length === 0, '터진 것 0');
  is(out === 0, '바깥 부름 0 — ' + out);

  await b.close(); srv.close();
  console.log(bad ? ('\n✗ ' + bad + '가지가 어긋났습니다') : '\n✓ 작업대 — 한 판에서 넣고 · 고르고 · 보여 드립니다 (지운 기능 없음)');
  process.exit(bad ? 1 : 0);
});
