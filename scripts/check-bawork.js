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

  head('[4] ✏️ 고치기 → 예전 편집판 그대로 (판 X943 부터 팝업 안에)');
  const r4 = await pg.evaluate(() => {
    document.querySelector('#bwkHave .bwk-row .bwk-ic').click();
    const ed = document.querySelector('#bwkPop .pol.open');
    const has = !!(ed && ed.querySelector('input'));
    bwkPopClose();
    return { has, back: !document.querySelector('#bwkPop') && document.querySelectorAll('#bwkHave .bwk-row').length === S.before.length };
  });
  is(r4.has, '편집판(.pol.open · 적는 칸)이 팝업에 뜬다');
  is(r4.back, '닫으면 한 줄 그대로 돌아온다');

  head('[5] 지운 기능이 없다 — 예전 단추가 하는 일이 작업대 어딘가에');
  const r5 = await pg.evaluate(() => {
    const call = (s) => (s || '').replace(/^bwkClose\(\);/, '').split(';')[0].replace(/\s+/g, '').replace(/"/g, "'");
    const old = [].map.call(document.querySelectorAll('#baGrp button, #bkShelfBtns button, #sideBox button'), (x) => call(x.getAttribute('onclick'))).filter(Boolean);
    /* 예전 화면에만 뜻이 있는 것 — 「한 장으로 다 보기」 는 네 걸음을 한 장으로 펴는 단추, 「작업대로」 는 여기로 오는 길 */
    const SKIP = ['bsAllToggle()', "bwkSet('easy')"];
    const seen = {};
    const grab = () => [].forEach.call(document.querySelectorAll('#app .bwk [onclick], #bwkSh [onclick]'), (x) => { seen[call(x.getAttribute('onclick'))] = 1; });
    grab(); bwkSheet('more'); grab(); bwkSheet('doc'); grab(); bwkClose();
    /* 판 X966 — 카톡 정리 · 최종 보고서 · 가로 인쇄 · 엑셀은 「📤 고객에게 보내기」 창 안 — 그 창도 작업대의 한 자리로 셉니다 */
    if (typeof bsdOpen === 'function') { bsdOpen(); [].forEach.call(document.querySelectorAll('#bsd [onclick]'), (x) => { (x.getAttribute('onclick') || '').replace(/^bsdClose\(\);/, '').split(';').forEach((c) => { seen[call(c)] = 1; }); }); bsdClose(); }
    /* 판 X827 — 「오른쪽 메뉴에서 중복되는것은 삭제」: 실명 엑셀은 엑셀 미리보기 안의 「실명으로 다시 보기」 로 — 같은 일이라 하나로 셉니다 */
    const SAME = { 'baXlGo(1)': 'baXlGo(0)' };
    const uniq = old.filter((v, i, a) => a.indexOf(v) === i && SKIP.indexOf(v) < 0);
    return { n: uniq.length, miss: uniq.filter((v) => !seen[v] && !(SAME[v] && seen[SAME[v]])) };
  });
  /* 판 X807 — 🧠 두뇌 · 말하기 · 👥 연령대별 기준을 🧠 윤시현의 두뇌 하나로 걷어(BK_SHELF off) 예전 단추가 둘 줄었다.
     이 줄이 지키는 것은 「자가 정말 무엇을 셌나」 이므로 문턱만 내린다 — 0 이나 몇 개면 여전히 운다 */
  is(r5.n >= 15, '예전 단추를 셌다 — ' + r5.n + '가지 (0 이면 이 자가 아무것도 안 본 것)');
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
      const r = x.getBoundingClientRect(); if (!r.width || x.closest('.bwk-edit, .bwk-pop')) return;
      if (r.height < 44) small.push((x.textContent || x.tagName).trim().slice(0, 12) + ' ' + Math.round(r.height));
    });
    const dk = document.querySelector('.bwk-dock'), ds = dk && getComputedStyle(dk);
    return { sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, small,
      dock: !!(ds && ds.position === 'fixed' && ds.display !== 'none' && /보여주기/.test(dk.textContent) && /원/.test(dk.textContent)) };
  });
  is(r8.sw <= r8.cw + 1, '옆으로 안 밀린다 — ' + r8.sw + ' / ' + r8.cw);
  is(r8.small.length === 0, '누르는 것 44px 아래 0 ' + (r8.small.length ? '⟨' + r8.small.slice(0, 6).join(' / ') + '⟩' : ''));
  is(r8.dock, '손 닿는 아래에 월 보험료 한 줄과 「👤 보여주기」');

  head('[8-5] 📂 접는 칸 없이 (판 X773 · 2026-12-07 「접는 칸 없이 전부다 메끄럽게」 · 앞서 X563 「더보기에 숨기지 말고」)');
  /* 되돌림 — WHO_OPEN 을 false 로 · list.slice(0, 8) · bwkSheet 를 서랍으로 · max-height:none 줄 · ba-flat.js 를 빼면 아래 줄이 웁니다 */
  const r85 = await pp.evaluate(() => {
    const app = document.getElementById('app');
    bwkSheet('more');
    const drawer = !!document.getElementById('bwkSh');
    const C = calc(); let gapAll = 0;
    (STD || []).forEach((gp) => gp.rows.forEach((r) => { if (!(SSTD[r.k] > 0)) return;
      const v = rankHave(r.k, C.a) > 0 ? rankHave(r.k, C.a) : C.a[r.k]; if (gapState(r.k, v) !== 'o') gapAll++; }));
    const tw = document.querySelector('.bwk-cmpw .bmk-tw'), twMax = tw ? getComputedStyle(tw).maxHeight : '?';
    const fold = [].filter.call(app.querySelectorAll('button,[onclick]'), (x) => /접기|펼치기|그 밖에 \d+/.test(x.textContent || ''));
    bkGo('guide');
    const shut = app.querySelectorAll('details:not([open])').length, dn = app.querySelectorAll('details').length;
    if (typeof bkBack === 'function') bkBack(); else { S.panel = ''; render(); }
    return { drawer, rail: !!document.getElementById('bwkRail'), tail: !!(document.getElementById('bwkDoc') || document.getElementById('bwkMore')),
      who: !!document.querySelector('.bwk-whofull input'), gaps: document.querySelectorAll('#bwkGap .bwk-gapl [data-k]').length, gapAll,
      twMax, fold: fold.map((x) => (x.textContent || '').trim().slice(0, 14)), shut, dn };
  });
  /* 판 X795 — 맨 밑 ④ ⑤ 칸도 걷고 「🧰 메뉴」 한 곳으로 */
  is(!r85.drawer && r85.rail && !r85.tail, '📚 자료 · 📦 내보내기는 <b>옆 서랍도 · 맨 밑 칸도 아니라</b> 「🧰 메뉴」 한 곳 (서랍 ' + r85.drawer + ' · 맨 밑 칸 ' + r85.tail + ')');
  is(r85.who, '고객 정보(소득 · 연금 · 가족) 칸이 <b>처음부터 펴져</b> 있다');
  is(r85.gaps === r85.gapAll && r85.gapAll > 8, '빈 곳을 8개에서 끊지 않고 <b>전부</b> 세운다 — ' + r85.gaps + ' / ' + r85.gapAll);
  is(r85.twMax === 'none', '한눈에 표가 제 안에서 따로 구르지 않는다 — max-height ' + r85.twMax);
  is(r85.fold.length === 0, '「접기 · 펼치기 · 그 밖에 N」 단추 0 ' + (r85.fold.length ? '⟨' + r85.fold.join(' / ') + '⟩' : ''));
  is(r85.dn >= 5 && r85.shut === 0, '📘 사용방법의 묻고 답하기 · 요령이 <b>다 펴져</b> 있다 — 닫힌 것 ' + r85.shut + ' / ' + r85.dn);

  head('[8-6] 🧭 처음부터 오른쪽에 — 무엇을 쓰면 되는지 (판 X781 · 2026-12-08 「처음에 뭘 사용해야될지 오른쪽에 다 띄워줘야 … 지금 너무 어려워」)');
  /* 되돌림 — guideHtml · railTools 를 빼거나 · 오른쪽 줄을 고객 칸 아래로 내리거나 · 단추 목록을 두 벌로 갈라 한쪽만 고치면 아래 줄이 웁니다 */
  const pk = await mk({ width: 1440, height: 900 });
  const g0 = await pk.evaluate(() => { localStorage.clear(); window.confirm = () => true; S.before = []; S.after = []; save(); render(); window.scrollTo(0, 0);
    const gd = document.getElementById('bwkGuide'), rl = document.getElementById('bwkRail'), mn = document.querySelector('.bwk-main');
    const box = (e) => e ? e.getBoundingClientRect() : { x: 0, y: 9999, height: 0 };
    return { gx: box(gd).x, mx: box(mn).x, gy: box(gd).y, ry: box(rl).y, steps: document.querySelectorAll('#bwkGuide li').length,
      now: ((document.querySelector('#bwkGuide li.now') || {}).textContent || '').slice(0, 12), railN: document.querySelectorAll('#bwkRail button').length,
      tail: !!(document.getElementById('bwkDoc') || document.getElementById('bwkMore')), start: document.querySelectorAll('.bwk-start button').length };
  });
  is(g0.gx > g0.mx && g0.gy < 160, '계약 0건 · 컴퓨터 — 「🧭 이렇게 쓰세요」 가 <b>처음 화면 오른쪽 맨 위</b>에 선다 (x ' + Math.round(g0.gx) + ' · y ' + Math.round(g0.gy) + ')');
  is(g0.steps === 5 && /지금 보험/.test(g0.now), '다섯 걸음 · 「지금 할 일」 = ① 지금 보험 넣기 — ' + g0.now);
  is(g0.railN >= 20 && g0.ry < 900, '「🧰 메뉴」 가 첫 화면 안에서 시작하고 단추를 <b>전부</b> 담는다 — ' + g0.railN + '가지 · y ' + Math.round(g0.ry));
  is(!g0.tail && g0.start === 3, '같은 단추를 맨 밑 ④ ⑤ 에 또 세우지 않는다(판 X795 걷음) · 처음 할 일 셋은 그대로');
  const g1 = await pk.evaluate(async () => { doSample(); window.scrollTo(0, 0);
    const now = ((document.querySelector('#bwkGuide li.now') || {}).textContent || '').slice(0, 12), done = document.querySelectorAll('#bwkGuide li.done').length;
    const res = !!document.querySelector('.bwk-side #bwkRes');
    window.scrollTo(0, document.getElementById('bwkRes').getBoundingClientRect().bottom + window.scrollY + 300);
    await new Promise((r) => setTimeout(r, 400));
    const dk = getComputedStyle(document.querySelector('.bwk-dock')).display;
    const b = document.querySelector('.bar'), m = document.getElementById('bwkRail_doc');
    return { now, done, res, dk, bar: b ? Math.round(b.getBoundingClientRect().height) : 0, sm: m ? parseFloat(getComputedStyle(m).scrollMarginTop) : 0,
      smT: parseFloat(getComputedStyle(document.getElementById('bwkRail')).scrollMarginTop) };
  });
  is(/보여/.test(g1.now) && g1.done >= 2 && g1.res, '견본 고객 — 넣고 고른 걸음은 ✓, 「지금 할 일」 = ⑤ 고객에게 보여 드리기 · 결과 칸도 오른쪽 줄에 — ' + g1.now + ' · ✓' + g1.done);
  is(g1.dk === 'flex', '내려서 결과 칸이 위로 지나가면 <b>아래에 결과 한 줄</b>이 붙는다 (' + g1.dk + ')');
  is(g1.bar > 0 && g1.sm >= g1.bar && g1.smT >= g1.bar, '그 자리로 가면 제목이 위 도구 띠(' + g1.bar + 'px) <b>밑에</b> 선다 — 띄움 ' + g1.sm + ' · ' + g1.smT + 'px');
  await pk.close();
  const g2 = await pp.evaluate(() => { localStorage.clear(); S.before = []; S.after = []; save(); render(); window.scrollTo(0, 0);
    /* 판 X966 — 폰은 오른쪽 지도(🧭 목록) 대신 맨 위 「🧭 따라하기」 띠 하나(ba-walk.js) — 그 띠가 메뉴보다 위 */
    return { gy: Math.round(document.getElementById('bfwBand').getBoundingClientRect().y), wy: Math.round(document.querySelector('.bwk-who').getBoundingClientRect().y),
      ry: Math.round(document.getElementById('bwkRail').getBoundingClientRect().y),
      rail: getComputedStyle(document.getElementById('bwkRail')).display, tail: !!document.getElementById('bwkDoc'),
      sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth };
  });
  is(g2.gy < g2.ry && g2.ry < g2.wy && g2.rail !== 'none' && !g2.tail && g2.sw <= g2.cw + 1, '폰 · 처음 — 🧭 따라하기 띠 → 🧰 메뉴가 고객 칸보다 <b>위</b> · 맨 밑 ④ ⑤ 없음 · 옆으로 안 밀린다 (🧭 ' + g2.gy + ' · 🧰 ' + g2.ry + ' · 고객 ' + g2.wy + ')');

  head('[8-7] 🧰 메뉴 — 자주 쓰는 여섯 + 「더 보기」 (판 X795 → X818 · 2026-12-11 「메뉴가 너무 복잡해 !」)');
  /* 되돌림 — 메뉴를 결과 칸 밑으로 내리거나 · 처음부터 스무 가지를 다 펼치거나 · 앞 여섯을 뒤 묶음에 또 세우면 아래 줄이 웁니다 */
  const pl = await mk({ width: 1280, height: 800 });
  const m1 = await pl.evaluate(() => { localStorage.clear(); window.confirm = () => true; doSample(); window.scrollTo(0, 0);
    const rl = document.getElementById('bwkRail'), r = rl.getBoundingClientRect(), gd = document.getElementById('bwkGuide').getBoundingClientRect();
    const res = document.getElementById('bwkRes').getBoundingClientRect(), mn = document.querySelector('.bwk-main').getBoundingClientRect();
    const seen = (b) => { const q = b.getBoundingClientRect(); return q.width > 0 && q.height > 0; };
    const vis = [].filter.call(rl.querySelectorAll('button'), seen), out = vis.filter((b) => { const q = b.getBoundingClientRect(); return q.bottom > innerHeight || q.top < 0; });
    const top = [].map.call(rl.querySelectorAll('#bwkRail_top button'), (b) => (b.getAttribute('onclick') || '').replace(/^bwkClose\(\);/, ''));
    const topVis = [].filter.call(rl.querySelectorAll('#bwkRail_top button'), seen).length;
    bwkMore(true);
    const rl2 = document.getElementById('bwkRail'), all = [].slice.call(rl2.querySelectorAll('button[onclick^="bwkClose"]'));
    const calls = all.map((b) => (b.getAttribute('onclick') || '').replace(/^bwkClose\(\);/, ''));
    const heads = [].map.call(rl2.querySelectorAll('.bwk-rth'), (x) => x.textContent.trim());
    const cols = getComputedStyle(rl2.querySelector('.bwk-rtg')).gridTemplateColumns.split(' ').length;
    const hues = [].map.call(rl2.querySelectorAll('.bwk-rtg'), (g) => { const q = getComputedStyle(g.querySelector('button')); return q.borderLeftColor + '|' + q.backgroundColor; });
    const openVis = all.filter(seen).length;
    /* 판 X827 — 오른쪽 줄(🧰 메뉴 + 결과 칸)을 통째로: 같은 일을 하는 단추가 두 번 서지 않는다 */
    const side = [].map.call(document.querySelectorAll('#bwkRail button[onclick], #bwkRes button[onclick]'), (b) => (b.getAttribute('onclick') || '').replace(/^bwkClose\(\);/, '').replace(/\((0|1)\)$/, '()'));
    const sideDup = side.filter((c, i) => side.indexOf(c) !== i);
    const resBtns = [].map.call(document.querySelectorAll('#bwkRes button[onclick]'), (b) => b.getAttribute('onclick'));
    bwkMore(false);
    return { hues, x: Math.round(r.x), mx: Math.round(mn.right), y: Math.round(r.top), vh: innerHeight, nVis: vis.length, out: out.length, top, topVis, openVis,
      n: calls.length, above: r.top < gd.top && r.top < res.top, heads, cols, dup: calls.filter((c, i) => calls.indexOf(c) !== i),
      shut: !document.getElementById('bwkRailRest').offsetHeight, side: side.length, sideDup, resBtns };
  });
  is(m1.x > m1.mx && m1.y < 120 && m1.above, '계약을 넣은 뒤 · 노트북(1280) — 🧰 메뉴가 <b>오른쪽 맨 위</b> (🧭 · 결과 칸보다 위 · y ' + m1.y + ')');
  /* 판 X827 — 사장님 말씀 2026-12-12 「오른쪽 메뉴에서 중복되는것은 삭제」 — ▶ 보여주기는 결과 칸의 큰 단추 하나라 앞은 <b>다섯</b> */
  /* 판 X830 — 📋 빠진 보장은 결과 칸 ✂️ 상자의 따라가기 단추 하나로 — 앞은 <b>넷</b> */
  /* 판 X1115 — 사장님 말씀 2026-12-21 「알릴의무/보험금찾아줌/예외질환을 … 오른쪽 메뉴칸에다가 넣어줘」 → 앞은 넷 + 셋(🩺 · 💰 · ⚠️) */
  is(m1.top.length === 7 && m1.topVis === 7 && m1.nVis === 8 && m1.out === 0, '★ 처음엔 <b>자주 쓰는 넷 + 🩺 💰 ⚠️ 셋 + 「더 보기」</b> 만 보인다 — 보이는 단추 ' + m1.nVis + ' · 밖으로 나간 것 ' + m1.out);
  /* 판 X966 — 사장님 말씀 2026-12-16 「신입 입장에서 … 편리한거지?」 → 「응 해보자」: 💬 카톡 정리 자리에 「📤 고객에게 보내기」(카톡 정리 · A4 · 최종 보고서 · 엑셀 … 한 창) */
  is(/bapd:brain/.test(m1.top[0]) && !m1.top.some((c) => /bctSumOpen/.test(c)) && !m1.top.some((c) => /go\('show'\)/.test(c)) && m1.top.some((c) => /bsdOpen\(\)/.test(c)) && m1.top.some((c) => /bltOpen\(\)/.test(c)) && m1.top.some((c) => /utphoto/.test(c)),
    '넷 = 🧠 두뇌 · 📤 고객에게 보내기 · 🎬 간단 PPT · 📸 비대면 (📋 빠진 보장은 ✂️ 상자 하나) — ' + m1.top.map((c) => c.slice(0, 18)).join(' / '));
  is(m1.sideDup.length === 0 && m1.side >= 20, '★ 오른쪽 줄 통째(메뉴 + 결과 칸 ' + m1.side + '개) — 같은 일 단추 두 번 0 ' + (m1.sideDup.length ? '⟨' + m1.sideDup.join(' · ') + '⟩' : '') + ' (엑셀 미리보기 · 실명 엑셀도 하나로 셉니다)');
  is(m1.resBtns.length <= 3 && m1.resBtns.some((c) => /go\('show'\)/.test(c)) && m1.resBtns.some((c) => /baSaveToClient/.test(c)), '결과 칸에는 숫자 · 빠지는 담보 · 👤 보여주기 · 💾 고객 365일에 담기만 (' + m1.resBtns.join(' / ') + ')');
  is(m1.shut && m1.n >= 20 && m1.openVis === m1.n, '「더 보기」 를 누르면 나머지가 서고(지운 기능 없음 · 모두 ' + m1.n + '가지) 다시 누르면 접힌다');
  /* 판 X826 — 2026-12-11 「너무 테마가 복잡해서 어렵다」 → 토스 한 벌: 묶음 넷도 <b>한 색</b>(흰 칸 · 파랑). 예전(판 X795)엔 넷이 다 달랐습니다 */
  is(m1.cols === 3 && m1.heads.length === 5 && new Set(m1.hues).size === 1, '더 보기 안 — 작은 칸 세 개씩 · 묶음 다섯(판 X1115 🔎 다른 보장분석 화면) · 색은 <b>한 벌</b> (' + m1.heads.join(' / ') + ' · ' + new Set(m1.hues).size + '가지 색)');
  is(m1.dup.length === 0, '같은 부름 두 번 0 — 앞 여섯을 뒤에 또 세우지 않는다 (5번) ' + (m1.dup.length ? '⟨' + m1.dup.join(' · ') + '⟩' : ''));
  await pl.close();
  const m2 = await pp.evaluate(() => { localStorage.clear(); window.confirm = () => true; doSample(); window.scrollTo(0, 0);
    const rl = document.getElementById('bwkRail'), r = rl.getBoundingClientRect(), wy = document.querySelector('.bwk-who').getBoundingClientRect().top;
    return { y: Math.round(r.top), wy: Math.round(wy), by: Math.round(document.getElementById('bfwBand').getBoundingClientRect().top), cols: getComputedStyle(rl.querySelector('.bwk-rtop')).gridTemplateColumns.split(' ').length,
      sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth };
  });
  /* 판 X966 — 폰 맨 위는 「🧭 따라하기」 띠(지금 할 일 하나), 🧰 메뉴는 바로 그 밑 — 둘 다 고객 칸보다 위 · 첫 화면 안 */
  is(m2.by < m2.y && m2.y < m2.wy && m2.y < 600 && m2.cols === 2 && m2.sw <= m2.cw + 1, '폰 · 계약 넣은 뒤 — 🧭 따라하기 띠 → 🧰 메뉴(첫 화면 안) · 자주 쓰는 넷이 두 칸씩 · 옆으로 안 밀린다 (띠 ' + m2.by + ' · 메뉴 ' + m2.y + ')');
  head('[11] 🙋 <b>말풍선은 여기서도 선다</b> — 사장님 말씀 2026-12-11');
  /* ★★ 「지금 이 부분이 <b>다른걸 누르면 사라지는데</b>, <b>절대 안 사라지게</b> 고정값으로 만들어」.
     재어 보니 말풍선은 예전 네 걸음 · 보여주기 · 요청서 · 자료 패널 · 한 장씩 넘기기에서
     모두 서는데 <b>작업대에서만</b> ba-work.js 의 한 줄이 숨기고 있었습니다 (판 X823).
     ⚠ 이름이 아니라 <b>눈에 보이는 결과</b>로 잽니다 — 서 있나 · 글이 있나 · 내려도 그대로인가 (8번). */
  /* ★ 앞 칸이 어디에 두고 갔든 <b>제 상태를 스스로 세웁니다</b> — 앞 칸에 기대면
     칸 차례가 바뀔 때 조용히 헛것이 됩니다 (8번). */
  await pg.evaluate(() => { try { bwkSet('easy'); } catch (e) {} });
  await pg.waitForTimeout(500);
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
