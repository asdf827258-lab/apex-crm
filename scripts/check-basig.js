/* 🟣 보장 전 · 후 — 좌우 비교판 · 좌우 입력 · 시그널플래너 옷 (판 X832) · 전 빨강 / 후 파랑 · 치료 차례로 (판 X833)
   사장님 말씀 2026-12-12 —
     「처음에 보장분석 전후 비교자료로 할 때, 좌우로 해서 전과 후의 보험이 어떻게 차이나는지까지 보여줄 수 있도록 해줘 만들기에서」
     「전후 입력하는 것도 좌우로 비교되게끔 하고, 글씨, 테마 등은 그대로 복사해서 쓸 수 있도록 해. 우리도 다 보여줄 수 있도록」

   [1] 전·후 입력(제안서 넣는 곳)이 고객 줄 바로 밑 · 판은 그 아래 (판 X937 「제안서 전후 입력하는 부분을 맨 위로 올려줘 고객정보 밑에」) — 지금 | 바꾸면 두 카드 · 계약 수 · 월 보험료가 premCalc() 와 같다(한 화면 두 답 0 · 5번)
   [2] 한 줄 말 — 보험료 차이 · 점수가 fitCalc() 와 같다 · 화살표 글자가 그림으로 갈려 비지 않는다
   [3] 8칸 판정 — fitCalc() 등급 그대로(○ 충분 · △ 부족 · ✕ 없음) · 좋아진 칸만 테두리 ·
       소득 · 생활비가 없으면 「충분」 이라 하지 않고 「있음 · 없음」 만(지어내지 않음 · 1번)
   [4] 나비 막대 — 왼쪽 지금 · 오른쪽 바꾸면 길이가 금액에 맞고, 필요액이 있을 때만 세로선
   [5-0] 견본 그대로 뇌 · 심장 여섯 단계가 다 찬다 (판 X861 · 「뇌심장 치료과정도 견본에 담보 넣어서 보여줘」)
   [5] 상황 탭 — 치료 차례로(사장님 말씀 「암 치료프로세스 약물/수술/방사선 (암주요치료비 + 비급여암주요치료비도 각각) ·
       뇌심 / 혈전용해/제거/수술/중환자실 (순환계에서 읽어내고)」) · 빈 단계는 「없어요」 · 한 담보를 두 번 세우지 않음 ·
       새로 든 담보는 「새로」 · 적힌 것이 없으면 숫자를 안 만든다
   [6] 입력도 좌우 — 왼쪽 ① 지금 · 오른쪽 ② 바꾸면이 나란히 · 오른쪽에 남는 계약이 서고 해지하면 그 자리에서 빠진다 ·
       ✏️ 를 눌러도 좌우 그대로(고치기는 팝업 · 판 X943) · 폰은 위아래
   [7] 빈 곳은 접지 않는다 — 판 X773 「접는 칸 없이 전부다」 그대로(계획에는 접는다고 적었으나 그 말씀이 먼저 섰습니다)
   [8] ⤢ 고객에게 크게 — 같은 숫자 · Esc 로 닫힌다
   [9] 옷 — 회색 바탕 · 보라 강조 · Pretendard (시그널플래너 화면에서 재어 온 값) · 「전은 빨간색, 후는 파란색」
   [10] 터진 것 0

   ⚠ 바깥은 막습니다 (7번).
   ⚠ 되돌림 — 각 줄은 그 고침을 일부러 되돌려 울리는 것을 손으로 확인했습니다 (8번).                */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const MT = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webmanifest': 'application/json' };
const srv = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (p.indexOf(ROOT) !== 0) { s.writeHead(403); s.end(''); return; }
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; } s.writeHead(200, { 'Content-Type': MT[path.extname(p)] || 'application/octet-stream' }); s.end(d); });
});
let bad = 0;
const is = (c, t) => { console.log((c ? '  ✓ ' : '  ✗ ') + t); if (!c) bad++; };
const head = (t) => console.log('\n' + t);

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const PORT = srv.address().port, BASE = 'http://127.0.0.1:' + PORT;
  const br = await chromium.launch({ args: ['--no-sandbox'] });
  const ctx = await br.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.route('**://**', r => r.request().url().indexOf(BASE) === 0 ? r.continue() : r.abort());
  const errs = [];
  const pg = await ctx.newPage();
  pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  pg.on('dialog', d => d.accept());
  await pg.goto(BASE + '/app/ba.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForFunction(() => typeof doSample === 'function' && typeof bsgBoard === 'function' && typeof bwkOn === 'function', null, { timeout: 60000 });
  await pg.evaluate(() => {
    localStorage.clear(); window.confirm = () => true; doSample(); S.who.name = '홍길동';
    S.who.age = '45'; S.who.sex = '남'; S.who.incMan = '450'; S.who.expMan = '280';
    S.before.forEach(p => { p.act = 'keep'; }); S.before[1].act = 'cancel'; save(); render(); window.scrollTo(0, 0);
  });
  await pg.waitForTimeout(300);

  head('[1] 입력이 고객 줄 바로 밑 · 판은 그 아래 — 지금 | 바꾸면 두 카드');
  const r1 = await pg.evaluate(() => {
    const b = document.getElementById('bsgBoard'), c = document.getElementById('bsgCols');
    if (!b) return { has: false, now: '', aft: '' };
    const P = premCalc(), D = bmkData();
    const card = (k) => { const e = b.querySelector('.bsg-c.' + k); return e ? e.querySelector('.cv').innerText.replace(/\s+/g, ' ') : ''; };
    const pv = c && c.previousElementSibling;
    return { has: !!b, order: !!(b && c && (c.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING)),
      under: !!(pv && /bwk-who/.test(pv.className + ' ' + (pv.querySelector('.bwk-who') ? 'bwk-who' : ''))), prev: pv ? pv.className : '',
      now: card('now'), aft: card('aft'), monB: fee(P.monB), monA: fee(P.monA), nB: D.nB, nA: D.nA,
      sideBySide: (() => { const a = b.querySelector('.bsg-c.now').getBoundingClientRect(), z = b.querySelector('.bsg-c.aft').getBoundingClientRect(); return Math.abs(a.top - z.top) < 2 && a.right <= z.left; })() };
  });
  is(r1.has && r1.order, '전·후 입력 칸(① 지금 · ② 바꾸면 · 제안서)이 「전 · 후 한눈에」 판보다 위에 선다');
  is(r1.under, '입력 칸이 고객 줄 바로 밑에 선다 (바로 앞: ' + r1.prev + ')');
  if (!r1.has) { console.log('\n✗ 판이 없어 뒤는 재지 않습니다'); await br.close(); srv.close(); process.exit(1); }
  is(r1.sideBySide, '지금 | 바꾸면 두 카드가 좌우로 나란히');
  is(r1.now.indexOf('보험 ' + r1.nB + '건') >= 0 && r1.now.indexOf('월 ' + r1.monB) >= 0, '지금 카드 = 계약 ' + r1.nB + '건 · 월 ' + r1.monB + ' (premCalc 그대로) — 「' + r1.now + '」');
  is(r1.aft.indexOf('보험 ' + r1.nA + '건') >= 0 && r1.aft.indexOf('월 ' + r1.monA) >= 0, '바꾸면 카드 = 계약 ' + r1.nA + '건 · 월 ' + r1.monA + ' — 「' + r1.aft + '」');

  head('[2] 한 줄 말');
  const r2 = await pg.evaluate(() => {
    const e = document.querySelector('#bsgBoard .bsg-say'), P = premCalc(), F = fitCalc();
    return { t: e.innerText.replace(/\s+/g, ' '), h: e.innerHTML, d: P.monD, dt: fee(Math.abs(P.monD)), s: F.score, a: F.scoreA,
      rings: [].map.call(document.querySelectorAll('#bsgBoard .bsg-ring b'), x => parseInt(x.textContent, 10)) };
  });
  is(r2.t.indexOf(r2.dt) >= 0 && r2.t.indexOf(r2.d > 0 ? '더 내고' : '덜 내고') >= 0, '매달 ' + r2.dt + ' ' + (r2.d > 0 ? '더' : '덜') + ' — premCalc().monD 그대로 — 「' + r2.t + '」');
  is(r2.t.indexOf(r2.s + '점') >= 0 && r2.t.indexOf(r2.a + '점') >= 0 && r2.rings.join() === [r2.s, r2.a].join(), '점수 ' + r2.s + ' → ' + r2.a + ' — fitCalc() 그대로 · 두 원도 같은 수(' + r2.rings.join(' · ') + ')');
  is(!/→|<img/.test(r2.h), '화살표를 글자로 쓰지 않는다(그림 바꾸개가 갈아 비었던 자리) — CSS 로 그림');

  head('[3] 8칸 판정');
  const r3 = await pg.evaluate(() => {
    const F = fitCalc(), R = {}; F.rows.forEach(r => { R[r.k] = r; });
    const want = (rate, v) => (rate === null || rate === undefined) ? (v > 0 ? 'y' : 'x') : (rate >= 100 ? 'o' : (rate > 0 ? 'h' : 'x'));
    const T = [].map.call(document.querySelectorAll('#bsgBoard .bsg-t'), t => ({ k: t.dataset.k, b: t.dataset.b, a: t.dataset.a, up: t.classList.contains('up'), w: t.innerText.replace(/\s+/g, ' ') }));
    const RK = { x: 0, h: 1, y: 2, o: 3 };
    const wrong = T.filter(t => R[t.k] && (t.b !== want(R[t.k].rate, R[t.k].now) || t.a !== want(R[t.k].rateA, R[t.k].aft))).map(t => t.k);
    const upBad = T.filter(t => t.up !== (RK[t.a] > RK[t.b])).map(t => t.k);
    return { n: T.length, wrong, upBad, ks: T.map(t => t.k).join(','), any: T.some(t => t.up), sil: T.filter(t => t.k === 'sil')[0] };
  });
  is(r3.n === 8, '8칸 — ' + r3.ks);
  is(r3.wrong.length === 0, '암 · 뇌 · 심장 · 간병 · 사망 · 장해 = fitCalc() 등급 그대로' + (r3.wrong.length ? ' — 어긋남 ' + r3.wrong.join(',') : ''));
  /* 경계 — 필요액의 80% 를 가진 칸은 「부족」(100% 를 넘어야 「충분」) */
  const r3c = await pg.evaluate(() => {
    const sv = JSON.stringify(S.scen), ex = S.who.expMan;
    S.who.expMan = ''; const now = fitCalc().rows.filter(r => r.k === 'cancer')[0].now;
    S.scen.cancer.cost = String(Math.round(now / 0.8)); render();
    const t = document.querySelector('#bsgBoard .bsg-t[data-k="cancer"]'), rate = fitCalc().rows.filter(r => r.k === 'cancer')[0].rate;
    const out = { b: t.dataset.b, rate: Math.round(rate) };
    S.scen = JSON.parse(sv); S.who.expMan = ex; save(); render();
    return out;
  });
  is(r3c.b === 'h', '필요액의 ' + r3c.rate + '% 를 가진 칸은 「부족」 — 100% 를 넘어야 「충분」 (' + r3c.b + ')');
  is(r3.any && r3.upBad.length === 0, '좋아진 칸에만 테두리' + (r3.upBad.length ? ' — 어긋남 ' + r3.upBad.join(',') : ''));
  /* 필요액을 모르면 — 그 칸은 「충분/부족」 이 아니라 「있음 · 없음」 만 */
  const r3b = await pg.evaluate(() => {
    const sv = JSON.stringify(S.scen);
    S.who.incMan = ''; S.who.expMan = ''; save(); render();
    const F = fitCalc(), nul = F.rows.filter(r => !(r.fit > 0)).map(r => r.k);
    const bad1 = nul.filter(k => { const t = document.querySelector('#bsgBoard .bsg-t[data-k="' + k + '"]'); return !t || /[oh]/.test(t.dataset.b + t.dataset.a) || /충분|부족/.test(t.innerText); });
    /* 기준 치료비까지 비우면 점수 자체가 없다 → 원 0 · 무엇을 넣을지 말한다 · 「충분」 0 */
    Object.keys(S.scen).forEach(k => { S.scen[k].cost = ''; }); render();
    const b = document.getElementById('bsgBoard'), F2 = fitCalc();
    const out = { nul, bad1, sc: F2.score, rings: b.querySelectorAll('.bsg-ring').length, hint: /월 소득 · 생활비를 넣으시면/.test(b.innerText), full: /충분|부족/.test(b.querySelector('#bsgTiles').innerText) };
    S.scen = JSON.parse(sv); S.who.incMan = '450'; S.who.expMan = '280'; save(); render();
    return out;
  });
  is(r3b.nul.length > 0 && r3b.bad1.length === 0, '필요액을 모르는 칸(' + r3b.nul.join(',') + ')은 「있음 · 없음」 만 — 「충분」 이라 하지 않는다');
  is(r3b.sc === null && r3b.rings === 0 && r3b.hint && !r3b.full, '점수를 셈할 수 없으면 원 0 · 「충분/부족」 0 · 무엇을 넣을지 말한다');

  head('[4] 나비 막대');
  const r4 = await pg.evaluate(() => {
    const F = fitCalc(), out = [];
    F.rows.forEach(r => {
      const e = document.querySelector('#bsgBars .bsg-bar[data-k="' + r.k + '"]'); if (!e) { out.push({ k: r.k, miss: 1, mx: Math.max(r.now, r.aft, r.fit || 0) }); return; }
      const wl = e.querySelector('.l .bf').getBoundingClientRect().width, wr = e.querySelector('.r .bf').getBoundingClientRect().width,
        W = e.querySelector('.l').getBoundingClientRect().width, mx = Math.max(r.now, r.aft, r.fit > 0 ? r.fit : 0);
      out.push({ k: r.k, okL: Math.abs(wl - W * r.now / mx) < 2, okR: Math.abs(wr - W * r.aft / mx) < 2, need: e.querySelectorAll('.need').length, fit: r.fit });
    });
    return out;
  });
  const shown = r4.filter(x => !x.miss);
  is(shown.length >= 5 && r4.filter(x => x.miss).every(x => !x.mx), '금액이 있는 묶음마다 막대 한 줄 (' + shown.map(x => x.k).join(',') + ')');
  is(shown.every(x => x.okL && x.okR), '왼쪽(지금) · 오른쪽(바꾸면) 길이 = 금액 비례');
  is(shown.every(x => (x.fit > 0) === (x.need === 2)), '세로선(필요한 만큼)은 필요액이 있을 때만');

  head('[5-0] 견본 그대로 — 뇌 · 심장 여섯 단계가 다 찬다 (판 X861)');
  /* 사장님 말씀 2026-12-13 「뇌심장 치료과정도 견본에 담보 넣어서 보여줘」 — 손대지 않은 견본으로 잰다 */
  const r50 = await pg.evaluate(() => {
    document.querySelector('#bsgTabs button[data-tab="circ"]').click();
    const out = { st: [], n: {}, empty: [], cut: 0, nw: 0 }; let cur = '';
    [].forEach.call(document.getElementById('bsgTabBody').children, e => {
      if (e.classList.contains('bsg-sg')) { cur = e.dataset.st; out.st.push(cur); out.n[cur] = 0; }
      else if (e.classList.contains('bsg-r') && e.getBoundingClientRect().height > 0) { out.n[cur]++; if (/빠짐/.test(e.innerText)) out.cut++; if (/새로/.test(e.innerText)) out.nw++; }
      else if (e.classList.contains('bsg-sn') && e.getBoundingClientRect().height > 0 && /없어요/.test(e.innerText)) out.empty.push(cur);
    });
    document.querySelector('#bsgTabs button[data-tab="daily"]').click();
    return out;
  });
  is(r50.st.length === 6 && r50.st.every(k => r50.n[k] > 0) && !r50.empty.length, '견본만으로 여섯 단계마다 담보가 선다 (' + r50.st.map(k => k + ' ' + r50.n[k]).join(' · ') + (r50.empty.length ? ' · 빈 곳 ' + r50.empty.join(',') : '') + ')');
  is(r50.cut >= 2 && r50.nw >= 5, '해지로 빠지는 것(' + r50.cut + ')과 새로 드는 것(' + r50.nw + ')이 함께 보인다');

  head('[5] 상황 탭 — 치료 차례로');
  const r5 = await pg.evaluate(() => {
    const keep = JSON.stringify(S);
    /* 단계마다 한 담보씩 — 바꾸면 쪽 새 보험에 */
    Object.assign(S.after[0].cov, { cantx: '2000', cantxN: '3000', anticanD: '1000', canSurg: '500', radIM: '1000', circT: '1000', stent: '1000', circS: '2000', icuC: '20' });
    delete S.after[0].cov.target; S.before.forEach(p => { delete p.cov.target; delete p.cov.immuno; }); render();
    const stOf = (tab) => {
      document.querySelector('#bsgTabs button[data-tab="' + tab + '"]').click();
      const out = { st: [], at: {}, empty: [] }; let cur = '';
      [].forEach.call(document.getElementById('bsgTabBody').children, e => {
        if (e.classList.contains('bsg-sg')) { cur = e.dataset.st; out.st.push(cur); }
        else if (e.classList.contains('bsg-r')) out.at[e.dataset.k] = cur;
        else if (e.classList.contains('bsg-sn') && e.getBoundingClientRect().height > 0 && /없어요/.test(e.innerText)) out.empty.push(cur);
      });
      return out;
    };
    const C = stOf('cancer'), V = stOf('circ');
    const twoRows = document.querySelectorAll('#bsgTabBody .bsg-r[data-k="circT"]').length;
    document.querySelector('#bsgTabs button[data-tab="cancer"]').click();
    const nw = [].filter.call(document.querySelectorAll('#bsgTabBody .bsg-r.s-nw'), r => /새로/.test(r.innerText)).length;
    /* 적힌 담보가 없는 상황 */
    S.after = []; S.before = S.before.slice(0, 1); S.before[0].act = 'keep'; save(); render();
    document.querySelector('#bsgTabs button[data-tab="care"]').click();
    const none = document.getElementById('bsgTabBody').innerText, nNone = document.querySelectorAll('#bsgTabBody .bsg-r').length;
    const S2 = JSON.parse(keep); Object.keys(S2).forEach(k => { S[k] = S2[k]; }); save(); render();
    document.querySelector('#bsgTabs button[data-tab="daily"]').click();
    return { C, V, twoRows, nw, none: /아무 숫자도 만들지 않습니다/.test(none), nNone };
  });
  is(r5.C.st.join('>') === '진단>주요치료비>약물>수술>방사선>입원 · 생활비', '암 치료 — 진단 → 주요치료비 → 약물 → 수술 → 방사선 → 입원 · 생활비 (' + r5.C.st.join(' > ') + ')');
  is(r5.C.at.cantx === '주요치료비' && r5.C.at.cantxN === '주요치료비', '급여 암주요치료비 · 비급여 암주요치료비가 각각 한 줄씩 「주요치료비」 에');
  is(r5.C.at.anticanD === '약물' && r5.C.at.canSurg === '수술' && r5.C.at.radIM === '방사선', '항암약물 → 약물 · 암수술 → 수술 · 세기조절 → 방사선');
  is(r5.C.empty.indexOf('입원 · 생활비') >= 0, '빈 단계는 「지금도 바꾼 뒤도 없어요」 로 그대로 선다 — 빈 곳이 곧 보인다 (' + (r5.C.empty.join(',') || '없음') + ')');
  is(r5.V.st.join('>') === '진단>주요치료비>혈전용해>혈전제거 · 혈관중재>수술>중환자실', '뇌 · 심장 — 진단 → 주요치료비 → 혈전용해 → 혈전제거 · 중재 → 수술 → 중환자실');
  is(r5.V.at.circD === '진단' || r5.V.at.brain === '진단', '진단에 뇌 · 심장 · 순환계 진단이 함께');
  is(r5.V.at.circT === '혈전용해' && r5.V.at.stent === '혈전제거 · 혈관중재' && r5.V.at.circS === '수술' && r5.V.at.icuC === '중환자실', '순환계 담보를 읽는다 — 혈전용해 · 색전제거 → 혈전용해 · 스텐트 → 혈전제거 · 순환계 수술 → 수술 · 순환계 중환자실 → 중환자실');
  is(r5.twoRows <= 1, '한 담보(혈전용해 · 색전제거)를 두 단계에 두 번 세우지 않는다(두 번 받는 줄 안다)');
  is(r5.nw > 0, '새로 드는 담보는 「새로」 — ' + r5.nw + '줄');
  is(r5.none && r5.nNone === 0, '적힌 담보가 없는 상황 — 줄 0 · 「아무 숫자도 만들지 않습니다」');

  head('[6] 입력도 좌우');
  const r6 = await pg.evaluate(() => {
    const L = document.getElementById('bwkHave').getBoundingClientRect(), R = document.getElementById('bwkNew').getBoundingClientRect();
    const keepN = () => document.querySelectorAll('#bwkNew .bsg-keep .bsg-k').length;
    const want = S.before.filter(p => p.act !== 'cancel').length, k0 = keepN(), cut0 = (document.querySelector('#bwkNew .bsg-cut') || {}).innerText || '';
    setAct(0, 'cancel');
    const k1 = keepN(), w1 = S.before.filter(p => p.act !== 'cancel').length;
    setAct(0, 'keep');
    /* 판 X943 — 고치기가 팝업이라 ✏️ 를 눌러도 좌우 두 칸이 그대로(예전에는 위아래로 무너졌습니다) */
    const key = S.before[0].id || 'before0'; polFold(key);
    const cs = document.getElementById('bsgCols').children;
    const one = !!document.getElementById('bwkPop') && Math.abs(cs[0].getBoundingClientRect().top - cs[1].getBoundingClientRect().top) < 2;
    bwkPopClose();
    const back = !document.getElementById('bwkPop') && Math.abs(cs[0].getBoundingClientRect().top - cs[1].getBoundingClientRect().top) < 2;
    return { side: Math.abs(L.top - R.top) < 2 && L.right <= R.left, want, k0, cut0, k1, w1, one, back,
      leftRows: document.querySelectorAll('#bwkHave .bwk-row').length, nB: S.before.length };
  });
  is(r6.side, '왼쪽 ① 지금 · 오른쪽 ② 바꾸면이 나란히 선다');
  is(r6.k0 === r6.want && /해지한 1건/.test(r6.cut0), '오른쪽에 남는 계약 ' + r6.k0 + '건(유지 · 배서) · 「해지한 1건은 … 빠집니다」');
  is(r6.k1 === r6.w1 && r6.k1 === r6.k0 - 1, '왼쪽에서 해지를 누르면 오른쪽에서 그 자리에서 빠진다 (' + r6.k0 + ' → ' + r6.k1 + ')');
  is(r6.leftRows === r6.nB, '누르는 곳은 왼쪽 한 곳 — 유지 · 배서 · 해지 줄 ' + r6.leftRows + '개(오른쪽은 옮겨 적기)');
  is(r6.one && r6.back, '✏️ 를 눌러도 좌우 그대로(고치기는 팝업 · 판 X943) · 닫아도 좌우');

  head('[7] 빈 곳은 접지 않는다 (판 X773 「접는 칸 없이 전부」 그대로)');
  const r7 = await pg.evaluate(() => {
    const g = document.querySelector('#bwkGap .bwk-gapl'), n = g ? g.querySelectorAll('span').length : 0;
    return { n, vis: !!g && g.getBoundingClientRect().height > 0, det: document.querySelectorAll('#bwkGap details').length };
  });
  is(r7.n > 0 && r7.vis && r7.det === 0, '빈 곳 칩 ' + r7.n + '개가 누르지 않아도 전부 선다');

  head('[8] ⤢ 고객에게 크게');
  const r8 = await pg.evaluate(() => {
    document.querySelector('#bsgBoard .bsg-big').click();
    const o = document.getElementById('bsgBig'), a = o && o.querySelector('.bsg-say').innerText, b = document.querySelector('#bsgBoard .bsg-say').innerText;
    const full = o && o.getBoundingClientRect().width >= innerWidth - 1;
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    return { open: !!o, same: a === b, full, closed: !document.getElementById('bsgBig') };
  });
  is(r8.open && r8.full && r8.same, '화면 가득 · 같은 숫자');
  is(r8.closed, 'Esc 로 닫힌다');

  head('[9] 옷 — 시그널플래너 화면에서 재어 온 값');
  const r9 = await pg.evaluate(() => {
    const cs = getComputedStyle, w = document.querySelector('.bwk');
    return { bg: cs(document.body).backgroundColor, ora: cs(w).getPropertyValue('--e-ora').trim(), btn: cs(document.querySelector('#bsgBoard .bsg-big')).color,
      ff: cs(document.querySelector('#bsgBoard h3')).fontFamily, aft: cs(document.querySelector('#bsgBoard .bsg-c.aft')).backgroundColor,
      now: cs(document.querySelector('#bsgBoard .bsg-c.now')).backgroundColor,
      barL: cs(document.querySelector('#bsgBars .l .bf')).backgroundColor, barR: cs(document.querySelector('#bsgBars .r .bf')).backgroundColor,
      monL: cs(document.querySelector('#bsgBoard .bsg-c.now .cv b')).color, monR: cs(document.querySelector('#bsgBoard .bsg-c.aft .cv b')).color,
      rad: cs(document.querySelector('#bwkHave')).borderTopLeftRadius,
      sym: [].map.call(document.querySelectorAll('#bsgBoard .bsg-t .sy i[class^="s-"]'), i => cs(i).color).filter((v, i, a) => a.indexOf(v) === i) };
  });
  is(r9.bg === 'rgb(242, 243, 246)', '회색 바탕 #F2F3F6 — ' + r9.bg);
  is(/^#5025FF$/i.test(r9.ora) && r9.btn === 'rgb(80, 37, 255)', '단추 · 탭 강조는 보라 #5025FF — ' + r9.ora);
  const hue = (v) => { const m = /(\d+), (\d+), (\d+)/.exec(v); if (!m) return -1; const r = +m[1], g = +m[2], b = +m[3], mx = Math.max(r, g, b), mn = Math.min(r, g, b); if (mx === mn) return -1;
    return Math.round(mx === r ? (60 * ((g - b) / (mx - mn)) + 360) % 360 : mx === g ? 60 * ((b - r) / (mx - mn)) + 120 : 60 * ((r - g) / (mx - mn)) + 240); };
  const isRed = (v) => { const h = hue(v); return h >= 345 || (h >= 0 && h <= 10); }, isBlue = (v) => { const h = hue(v); return h >= 200 && h <= 235; };
  is([r9.now, r9.barL, r9.monL].every(isRed) && [r9.aft, r9.barR, r9.monR].every(isBlue), '「전은 빨간색, 후는 파란색」 — 지금 카드 · 막대 · 금액 빨강 / 바꾸면 파랑 (' + [r9.now, r9.barL, r9.aft, r9.barR].join(' · ') + ')');
  /* 기호 색 — 보라 하나 + 빨강 + 회색 (check-baplain 은 글자 색만 봅니다 · 기호는 SVG 라 여기서) */
  const okC = { 'rgb(49, 130, 246)': 1, 'rgb(240, 68, 60)': 1, 'rgb(139, 144, 160)': 1 };
  is(r9.sym.length && r9.sym.every(c => okC[c]), '○ 파랑 · △ ✕ 빨강 · 있음 회색뿐 — ' + r9.sym.join(' / '));
  is(/Pretendard/.test(r9.ff) && r9.rad === '24px', 'Pretendard · 둥근 흰 카드 24px — ' + r9.rad);

  /* 폰 — 위아래 */
  const ph = await ctx.newPage(); ph.on('pageerror', e => errs.push('폰:' + String(e).slice(0, 160)));
  await ph.setViewportSize({ width: 390, height: 844 });
  await ph.goto(BASE + '/app/ba.html', { waitUntil: 'domcontentloaded' });
  await ph.waitForFunction(() => typeof bsgBoard === 'function' && typeof bwkOn === 'function', null, { timeout: 60000 });
  const r10 = await ph.evaluate(() => {
    render();
    const L = document.getElementById('bwkHave').getBoundingClientRect(), R = document.getElementById('bwkNew').getBoundingClientRect();
    const b = document.getElementById('bsgBoard'), over = b.scrollWidth > b.clientWidth + 1;
    return { stack: R.top >= L.bottom - 1, over };
  });
  is(r10.stack && !r10.over, '폰(390px) — 입력은 위아래 · 판이 옆으로 넘치지 않는다');

  head('[10] 터진 것');
  is(errs.length === 0, '터진 것 0' + (errs.length ? ' — ' + errs.join(' / ') : ''));

  await br.close(); srv.close();
  console.log(bad ? ('\n✗ ' + bad + '가지가 어긋났습니다') : '\n✓ 전 · 후 좌우 판 · 좌우 입력 · 시그널 옷');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
