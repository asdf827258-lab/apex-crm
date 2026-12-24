/* 📋 빠진 보장 한눈에 — 골라서 💯 한장 보험료 비교 · 🧰 메뉴 줄이기 (판 X818)
   사장님 말씀 2026-12-11 —
     「빠진 보험 보장들을 총 정리해서 한번에 띄우고 그 담보를 보험료 비교할 수 있도록 해야지
       그리고 메뉴가 너무 복잡해 !」

   [1] 한 화면 — 해지 · 배서한 계약 <b>전부</b>의 빠지는 담보가 빠짐없이 · 겹침 없이 선다 (이 자가 따로 센 것과 견줌)
   [2] 담보마다 — 어느 계약에서 · 빠지는 금액 · 지금 → 바꾼 뒤 · 없어짐/줄어듦/채워짐
   [3] ☑ 고르기 — 처음엔 없어짐 · 줄어듦만 · 한장비교에 없는 담보는 ☑ 가 없고 「한장비교에 없음」 (1번)
   [4] 💯 고른 것만 보낸다 — 뺀 담보는 주소에 없다 · 나이 없으면 안 연다(1번) · 이름 없음(3번)
   [5] 저장 — 고른 것 · 돌아온 금액이 새로고침 뒤에도 그대로
   [6] 들어가는 길 — 결과 칸 ✂️ 상자 · 🧰 메뉴 맨 앞 여섯 · Esc 로 닫힘 · 인쇄에 안 나옴
   [7] 🧰 메뉴 — 처음엔 여섯 + 「더 보기」 만 · 지운 기능 없음

   ⚠ 바깥은 막습니다 — 한장비교 창은 열지 않고 window.open 을 붙잡아 주소만 봅니다 (7번).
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
  await pg.waitForFunction(() => typeof doSample === 'function' && typeof bctAll === 'function', null, { timeout: 60000 });
  /* 견본 — 둘은 해지 · 하나는 배서(담보 하나를 줄여) · 나머지는 유지 */
  await pg.evaluate(() => {
    localStorage.clear(); window.confirm = () => true; doSample(); S.who.name = '홍길동';
    S.before.forEach(p => { p.act = 'keep'; });
    S.before[1].act = 'cancel'; S.before[2].act = 'cancel';
    const e = S.before[0], ks = Object.keys(e.cov || {}).filter(k => +e.cov[k] > 0);
    e.act = 'endo'; e.cov2 = Object.assign({}, e.cov); e.cov2[ks[0]] = Math.round(+e.cov[ks[0]] / 2);
    save(); render();
  });

  head('[1] 한 화면 — 해지 · 배서한 계약 전부의 빠지는 담보');
  const r1 = await pg.evaluate(() => {
    /* 이 자가 따로 셉니다 — 해지는 담보 전부 · 배서는 줄거나 없어진 것 */
    const want = {}, from = {};
    S.before.forEach((p, i) => {
      const a = p.act; if (a !== 'cancel' && a !== 'endo') return;
      Object.keys(p.cov || {}).forEach(k => { const b = +p.cov[k]; if (!(b > 0)) return;
        if (a === 'cancel' || !(+((p.cov2 || {})[k]) >= b)) { want[k] = 1; (from[k] = from[k] || []).push(p.nm || ('계약 ' + (i + 1))); } });
    });
    bctSumOpen();
    const box = document.getElementById('bctSum'), rows = [].slice.call(box.querySelectorAll('.bct-sr'));
    const got = rows.map(r => r.querySelector('.n b').textContent.trim());
    const names = Object.keys(want).map(k => bctNm(k));
    const pol = [].map.call(box.querySelectorAll('.bct-sp span'), s => s.textContent);
    const fromOk = Object.keys(want).every(k => { const r = rows[got.indexOf(bctNm(k))]; return r && from[k].every(n => r.querySelector('.n small').textContent.indexOf(n) >= 0); });
    return { vis: getComputedStyle(box).display, want: names.length, got: got.length, miss: names.filter(n => got.indexOf(n) < 0), dup: got.filter((n, i) => got.indexOf(n) !== i),
      pol, fromOk, kpi: box.querySelector('.bct-sk').textContent.replace(/\s+/g, ' ') };
  });
  is(r1.vis === 'flex', '「📋 빠진 보장 한눈에」 가 한 화면으로 뜬다');
  is(r1.got === r1.want && !r1.miss.length && !r1.dup.length && r1.want >= 8,
    '★ 빠지는 담보가 <b>빠짐없이 · 겹침 없이</b> — ' + r1.got + ' / ' + r1.want + (r1.miss.length ? ' ⟨빠짐 ' + r1.miss.join(' · ') + '⟩' : '') + (r1.dup.length ? ' ⟨겹침 ' + r1.dup.join(' · ') + '⟩' : ''));
  is(r1.pol.length === 3 && r1.pol.filter(t => /^해지/.test(t)).length === 2 && r1.pol.filter(t => /^배서/.test(t)).length === 1, '바꾸는 계약 셋이 한 줄씩 — 해지 둘 · 배서 하나');
  is(/해지 2건 · 배서 1건/.test(r1.kpi) && /매달 아끼는 보험료/.test(r1.kpi), '맨 위 — 바꾸는 계약 · 빠지는 담보 수 · 매달 아끼는 보험료 (' + r1.kpi.slice(0, 80) + ')');

  head('[2] 담보마다 — 어느 계약 · 빠지는 금액 · 지금 → 바꾼 뒤 · 상태');
  const r2 = await pg.evaluate(() => {
    const X = bctAll(), rows = [].slice.call(document.querySelectorAll('#bctSum .bct-sr'));
    const bad = [];
    X.ks.forEach(k => {
      const r = rows.find(x => x.querySelector('.n b').textContent.trim() === bctNm(k)); if (!r) { bad.push(k + ':없음'); return; }
      const st = bctState(k, X.C), v = [].map.call(r.querySelectorAll('.v b'), b => b.textContent);
      if (!r.classList.contains(st)) bad.push(k + ':상태');
      if (v[0] !== bctAmt(k, X.keys[k])) bad.push(k + ':금액 ' + v[0]);
      if (v[1].indexOf(man(X.C.b[k] || 0)) !== 0) bad.push(k + ':지금 ' + v[1]);
    });
    return { bad, groups: document.querySelectorAll('#bctSum .bct-sg h4').length };
  });
  is(r2.bad.length === 0, '★ 줄마다 빠지는 금액 · 지금 → 바꾼 뒤 · 상태가 bctAll() 그대로 — 다시 세지 않는다 (5번) ' + (r2.bad.length ? '⟨' + r2.bad.slice(0, 4).join(' · ') + '⟩' : ''));
  is(r2.groups >= 3, '묶음(암 · 뇌 · 심장 …)마다 나눠 선다 — ' + r2.groups + '묶음');

  head('[3] ☑ 고르기 — 처음엔 없어짐 · 줄어듦만 · 한장비교에 없는 담보는 ☑ 없음');
  const r3 = await pg.evaluate(() => {
    const X = bctAll(), MAP = {}; BCT_NEED.forEach(d => d.ks.forEach(k => { MAP[k] = 1; }));
    const rows = [].slice.call(document.querySelectorAll('#bctSum .bct-sr')), bad = [];
    X.ks.forEach(k => {
      const r = rows.find(x => x.querySelector('.n b').textContent.trim() === bctNm(k)), cb = r && r.querySelector('input[type=checkbox]');
      if (!MAP[k]) { if (cb || !/한장비교에 없음/.test(r.textContent)) bad.push(k + ':없는 담보에 ☑'); return; }
      if (!cb) { bad.push(k + ':☑ 없음'); return; }
      if (cb.checked !== (bctState(k, X.C) !== 'o')) bad.push(k + ':처음 ' + cb.checked);
    });
    return { bad, nMap: X.ks.filter(k => MAP[k]).length, nNo: X.ks.filter(k => !MAP[k]).length };
  });
  is(r3.nMap >= 2 && r3.nNo >= 1, '견본에 한장비교 담보 ' + r3.nMap + ' · 없는 담보 ' + r3.nNo + ' 가 섞여 있다');
  is(r3.bad.length === 0, '★ 처음엔 🔴 없어짐 · 🟠 줄어듦만 ☑ · 한장비교에 없는 담보는 ☑ 를 안 세우고 「한장비교에 없음」 (1번) ' + (r3.bad.length ? '⟨' + r3.bad.join(' · ') + '⟩' : ''));

  head('[4] 💯 고른 것만 한장비교로');
  const r4 = await pg.evaluate(() => {
    const got = []; window.open = (u, n) => { got.push([u, n]); return {}; };
    bctPickAll('all');
    const allSig = bctNeeds(bctLostOf('pick')).sig;
    const X = bctAll(), MAP = {}; BCT_NEED.forEach(d => d.ks.forEach(k => { MAP[d.key] = MAP[d.key] || []; MAP[d.key].push(k); }));
    /* 한 묶음을 통째로 뺀다 — 그 묶음의 담보를 다 ☐ */
    const drop = BCT_NEED.find(d => d.ks.some(k => X.keys[k] > 0));
    drop.ks.forEach(k => { if (X.keys[k] > 0) document.querySelector('#bctSum .bct-sr input[aria-label^="' + bctNm(k) + ' "]').click(); });
    /* 판 X830 — 따라가기: ② 「이 n가지로 비교할게요」 → ③ 「한장비교 창 열기」 */
    const btn = document.querySelector('#bctSum .bct-go'), bt = btn ? btn.textContent : '';
    const a = S.who.age; S.who.age = ''; bctOc('pick'); const noAge = got.length; S.who.age = a;
    btn.click(); const b3 = document.querySelector('#bctSum .bct-go'), bt3 = b3 ? b3.textContent : ''; b3.click();
    bctPickAll('none'); const goNone = !!document.querySelector('#bctSum .bct-go');
    bctPickAll('lost');
    return { allSig, drop: drop.key, u: got[0] ? got[0][0] : '', noAge, bt, bt3, goNone, nm: got[0] ? got[0][1] : '' };
  });
  const needs = decodeURIComponent((r4.u.match(/needs=([^&]*)/) || [])[1] || '');
  is(r4.noAge === 0, '나이가 없으면 안 연다 — 보험료를 지어내지 않는다 (1번)');
  is(r4.allSig.indexOf(r4.drop + ':') >= 0 && needs && needs.indexOf(r4.drop + ':') < 0 && /rid=ba%7Cpick%7C/.test(r4.u),
    '★ ☐ 로 뺀 묶음(' + r4.drop + ')은 주소에 <b>없다</b> — 고른 것만 보낸다 (needs ' + needs + ')');
  is(/이 \d+가지로 비교할게요/.test(r4.bt) && /한장비교 창 열기/.test(r4.bt3) && r4.nm === 'apexBaOc', '단추에 고른 수가 적히고(「이 n가지로 비교할게요」 → 「한장비교 창 열기」) · 같은 한 창(apexBaOc)으로 연다');
  is(!/%ED%99%8D|홍길동|name=/.test(r4.u), '주소에 고객 이름이 없다 (3번)');
  is(!r4.goNone, '하나도 안 고르면 비교 단추가 안 선다 — 빈 비교를 열지 않는다');

  head('[5] 저장 — 고른 것 · 돌아온 금액이 새로고침 뒤에도');
  const rid = await pg.evaluate(() => {
    const X = bctAll(), k = X.ks.find(k => bctMap(k) && bctState(k, X.C) !== 'o');
    bctPickSet(k, false); window.__k = k; bctFlowOk();
    const got = []; window.open = (u, n) => { got.push(u); return {}; }; bctOc('pick');
    return JSON.parse(localStorage.getItem(BCT_LS)).pick.ask.rid;
  });
  const k5 = await pg.evaluate(() => window.__k);
  await pg.evaluate((rid) => window.dispatchEvent(new MessageEvent('message', { origin: BCT_OC_ORIGIN, data: { type: 'apexOcResult', rid, pt: '종합(무해지) · 20년/100세', n: 7,
    A: { mine: { co: '가나손보', pn: '가나 종합', t: 51234 }, best: { co: '다라손보', pn: '다라 종합', t: 39876 } } } })), rid);
  await pg.reload({ waitUntil: 'domcontentloaded' });
  await pg.waitForFunction(() => typeof bctAll === 'function', null, { timeout: 60000 });
  const r5 = await pg.evaluate((k) => {
    bctSumOpen();
    /* 판 X1156 — 금액을 받은 뒤에는 한 창(결과 먼저)이라 목록이 접혀 있습니다 — 「▾ 다시 보기」 로 펴고 봅니다 */
    if (!document.querySelector('#bctSum .bct-sr') && document.querySelector('#bctSum .bct-lt')) bctListTg();
    const r = [].find.call(document.querySelectorAll('#bctSum .bct-sr'), x => x.querySelector('.n b').textContent.trim() === bctNm(k));
    const res = document.querySelector('#bctSum .bct-res');
    return { off: r && r.querySelector('input') && !r.querySelector('input').checked, res: res ? res.textContent : '' };
  }, k5);
  is(r5.off, '★ ☐ 로 뺀 담보가 새로고침 뒤에도 빠져 있다 (고객 자료와 같이 저장)');
  is(/39,876원/.test(r5.res) && /설계사용/.test(r5.res) && /심사 결과에 따릅니다/.test(r5.res), '★ 돌아온 금액이 새로고침 뒤에도 그 자리에 — 설계사용 · 심사 결과에 따릅니다');

  head('[6] 들어가는 길 · 닫기 · 인쇄');
  const r6 = await pg.evaluate(() => {
    bctSumClose(); render();
    const box = !!document.querySelector('.bct-box [onclick="bctSumOpen()"]');
    const menu = [].map.call(document.querySelectorAll('#bwkRail button[onclick]'), b => b.getAttribute('onclick')).filter(c => /bctSumOpen/.test(c)).join(' / ');
    bctSumOpen(); document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    const esc = getComputedStyle(document.getElementById('bctSum')).display;
    const css = [].map.call(document.querySelectorAll('style'), s => s.textContent).join('\n');
    return { box, menu, esc, pr: /@media print\{[^}]*#bctSum[^}]*display:none/.test(css), noprint: document.getElementById('bctSum').classList.contains('noprint') };
  });
  /* 판 X830 — 「빠진 보험으로 보험료 비교하기 눌러서 그대로 따라갈수 있도록」: 들어가는 길은 결과 칸 ✂️ 상자의 큰 단추 하나(메뉴엔 두 벌 안 둠) */
  is(r6.box, '★ 결과 칸 ✂️ 상자에 「💯 빠진 보장으로 보험료 비교 — 따라가기」 단추');
  is(!r6.menu, '🧰 메뉴에는 같은 단추를 또 두지 않는다 — 한 자리 (' + (r6.menu || '없음') + ')');
  is(r6.esc === 'none', 'Esc 로 닫힌다');
  is(r6.pr && r6.noprint, '인쇄 · PDF 에는 안 나온다');

  head('[7] 🧰 메뉴 — 처음엔 넷 + 「더 보기」');
  const r7 = await pg.evaluate(() => {
    window.scrollTo(0, 0);
    const seen = (b) => { const q = b.getBoundingClientRect(); return q.width > 0 && q.height > 0; };
    const vis = [].filter.call(document.querySelectorAll('#bwkRail button'), seen).length;
    bwkMore(true); const all = [].filter.call(document.querySelectorAll('#bwkRail button[onclick^="bwkClose"]'), seen).length; bwkMore(false);
    return { vis, all };
  });
  /* 판 X1115 — 사장님 말씀 2026-12-21 「알릴의무/보험금찾아줌/예외질환을 … 오른쪽 메뉴칸에다가 넣어줘」 → 넷 + 🩺 💰 ⚠️ 셋 + 더 보기 */
  is(r7.vis === 8, '★ 처음 보이는 메뉴 단추 8개(넷 + 🩺 💰 ⚠️ 셋 + 더 보기 · 판 X830 · X1115) — ' + r7.vis + '개 (예전엔 스물 넘게 한 판)');
  is(r7.all >= 20, '「더 보기」 를 누르면 나머지가 다 선다 — 지운 기능 없음 (' + r7.all + '가지)');

  head('[8] 터진 것');
  if (errs.length) errs.slice(0, 4).forEach(e => console.log('      · ' + e));
  is(errs.length === 0, '터진 것 0');

  await br.close(); srv.close();
  console.log(bad ? ('\n✗ ' + bad + '가지가 어긋났습니다') : '\n✓ 빠진 보장 한눈에 — 골라서 한장 보험료 비교 · 메뉴는 넷 + 더 보기');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
