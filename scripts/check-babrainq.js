/* 🧠 윤시현의 두뇌 — 쉬운판 · 판 X630 (app/ba-brainq.js)

   사장님 말씀 2026-11-19 「윤시현의 두뇌도 그렇고, 단어들 전체적으로 쉽게 재구성하고 쉽게 사용할수 있도록」 →
   11-20 「응 차례대로 진행해」.

   보는 것
     [1] 두뇌를 열면 쉬운판 — 고객이 한 말 12개가 세 묶음으로 · 카드 하나도 안 빠짐
     [2] ★★ 글이 두뇌 그대로 — 12장 모두 한 줄 그림 · 이렇게 말하세요 · 주고받기 수가 BRAIN_DOC 과 같다(지어낸 말 없음)
     [3] 이 고객에게 바로 걸리는 말(brainPick().hot)은 🎯 · 그 고객 숫자 줄이 맨 위
     [4] 「📚 전체 두뇌 보기」 → 예전 다섯 구역 그대로 · 「🙂 쉬운판으로」 돌아오기
     [0-0] 🎓 따라하기(판 X657) — 준비 → 1차 → 2차 → 계약 → 계약 후, 단계마다 끝나면 · 가는 기준 · 목표 · 그대로 읽을 말 · 넘어가는 때 · 하지 말 것, 🎭 연습 · 교재
     [5] 누를 때 화면 전체를 다시 안 그린다 · 44px · 폰 390 한 줄로 · 보내는 요청 0 · 오류 0                    */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = process.cwd();
const srv = http.createServer((rq, rs) => {
  let p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  let f = path.join(ROOT, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': /\.js$/.test(f) ? 'text/javascript; charset=utf-8' : 'text/html; charset=utf-8' });
  fs.createReadStream(f).pipe(rs);
});
/* ⚠⚠ 판 X719 — <b>이모지를 걸개로 삼지 않습니다.</b> 그 글자들은 이제
   <b>선 그림</b>으로 바뀝니다(654개 → 0개). 글자로 찾으면 앞으로도 못 찾습니다.
   ★ 지키려는 것은 <b>「그 단추가 서고 눌리나」</b> 이지 「이모지가 붙어 있나」 가
     아닙니다 — CLAUDE.md 8번 「걸개를 이름으로 삼지 말고 눈에 보이는 결과로」.
   ★ 그래서 <b>글자 부스러기를 벗기고 낱말로</b> 견줭니다. 이모지가 있든 없든
     같은 단추를 찾습니다. ⚠ 넓히되 <b>느슨하게는 안 합니다</b> — 낱말은 그대로 같아야 합니다. */
const noEmo = (s) => String(s || '').replace(/[\u{1F000}-\u{1FAFF}\u{2190}-\u{21FF}\u{2300}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu, '').replace(/\s+/g, ' ').trim();
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = (t) => console.log('\n' + t);

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const port = srv.address().port;
  const br = await chromium.launch();
  const pg = await br.newPage({ viewport: { width: 1360, height: 900 } });
  const errs = [], out = []; pg.on('pageerror', e => errs.push(e.message));
  pg.on('request', q => { if (q.method() !== 'GET') out.push(q.method() + ' ' + q.url()); });
  await pg.route('**://**', r => /^http:\/\/127\.0\.0\.1/.test(r.request().url()) ? r.continue() : r.abort());
  await pg.goto('http://127.0.0.1:' + port + '/app/ba.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForTimeout(800);
  await pg.evaluate(() => { localStorage.clear(); window.confirm = () => true; doSample(); showPanel('brain'); go('edit'); });
  await pg.waitForTimeout(200);

  /* 판 X657 — 사장님 말씀 2026-12-01 「신입이 보고 따라만 해도 … 따라만 해도 계약까지 가능하도록 점검하고, 교육 시스템을」 */
  head('[0-0] 🎓 따라하기 — 준비 → 1차 → 2차 → 계약 → 계약 후 · 1~2차 말은 flowCalc 그대로');
  await pg.evaluate(() => { if (S.before[1]) S.before[1].act = 'cancel'; save(); render(); });
  await pg.waitForTimeout(150);
  const GO = await pg.evaluate(() => { const g = document.getElementById('bzGo'), f = flowCalc(), X = bzSteps();
    const strip = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent.replace(/["“”]/g, '').replace(/\s+/g, ' ').trim(); };
    const rows = [].slice.call(document.querySelectorAll('#bzGo .bz-gr')), nF = f.steps.reduce((a, st) => a + st.rows.length, 0);
    const cur = document.querySelector('#bzGo .bz-gr.cur'), sign = X.st[3].rows.map(r => r.t), aft = X.st[4].rows.map(r => r.t);
    const noGo = f.steps.reduce((a, st) => a.concat(st.rows.filter(r => !BZ_GO[r.t]).map(r => r.t)), []);
    const stg = [].map.call(document.querySelectorAll('#bzGo .bz-stg'), e => e.innerText.replace(/["“”]/g, '').replace(/\s+/g, ' '));
    return { on: !!g, tab: (document.querySelector('.bz-tabs button.on') || {}).textContent, tabs: [].map.call(document.querySelectorAll('.bz-tabs button'), b => b.textContent),
      n: rows.length, nF: nF, nS: sign.length, nA: aft.length, sign: sign, aft: aft, cur: cur ? cur.innerText.replace(/["“”]/g, '').replace(/\s+/g, ' ') : '', close: strip(f.close),
      shut: document.querySelectorAll('#bzGo .bz-gr.shut').length, kt: document.querySelectorAll('#bzGo .bz-gr .bz-kt').length, peek: document.querySelectorAll('#bzGo .g-peek').length, noGo: noGo, stg: stg, map: document.querySelectorAll('#bzGo .bz-map button').length,
      prep: !!document.querySelector('#bzS0 ~ #bzRp, #bzGo #bzRp'), kit: document.querySelectorAll('#bzGo .bz-kit .y, #bzGo .bz-kit .n').length,
      cx: X.st[3].rows.some(r => r.say === BZ_CX), alril: sign.some(t => /알릴 의무/.test(t)), intro: aft.some(t => /소개/.test(t)) }; });
  is(GO.on && /따라하기/.test(GO.tab || '') && GO.tabs.map(noEmo).join('|') === '따라하기|보험 하나씩|고객이 이렇게 말하면|연습 · 교재',
    '두뇌를 열면 「🎓 따라하기」 가 먼저 — 탭 넷: ' + GO.tabs.join(' · '));
  is(GO.stg.length === 5 && GO.map === 5 && GO.stg.every(t => /이 단계가 끝나면/.test(t) && /다음 단계로 가는 기준/.test(t)),
    '다섯 단계(준비 · 1차 · 2차 · 계약 · 계약 후) — 단계마다 「끝나면」 · 「가는 기준」, 위 단계 띠에서 바로 가기');
  is(GO.prep && GO.kit === 4, '상담 전 준비 — 화면에 넣어 둘 것 4칸 · 이 고객 한눈에 · 연령대 먼저 챙길 것 · 보험 정리 순서(예전 「오늘 순서」)');
  is(GO.n === 1 + GO.nF + GO.nS + GO.nA, '단계 ' + GO.n + '개 = 준비 1 + 1·2차 ' + GO.nF + '(flowCalc) + 계약 ' + GO.nS + ' + 계약 후 ' + GO.nA);
  is(GO.cur.indexOf(GO.close) >= 0 && GO.shut === 0, '처음 「지금 여기」 = 준비(오늘 마지막에 할 말 = flowCalc 그대로) · 접힌 단계 ' + GO.shut + '개 — 판 X773 「접는 칸 없이」 · 나머지 단계도 다 펴져 있음');
  is(GO.kt === GO.n && GO.peek === 0, '단계 ' + GO.n + '개 모두 대본(카톡 대화)까지 펴져 있다 — 펴진 ' + GO.kt + ' · 「펼치기」 단추 ' + GO.peek + ' (판 X773)');
  is(GO.noGo.length === 0, '1·2차 모든 단계에 넘어가는 때 · 하지 말 것이 있다' + (GO.noGo.length ? ' — 없음: ' + GO.noGo.join(' / ') : ''));
  is(GO.cx && GO.alril && GO.intro, '계약 — 알릴 의무 · 해지 불이익(심의 문구 BZ_CX 그대로) / 계약 후 — 소개는 보험금 나온 날: ' + GO.aft.join(' / '));
  await pg.click('#bzGo .bz-gr.cur .g-next'); await pg.waitForTimeout(150);
  const GO2 = await pg.evaluate(() => { const f = flowCalc(), r0 = f.steps[0].rows[0];
    const strip = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent.replace(/["“”]/g, '').replace(/\s+/g, ' ').trim(); };
    const c = document.querySelector('#bzGo .bz-gr.cur');
    return { done: document.querySelectorAll('#bzGo .bz-gr.done').length, prog: (document.querySelector('#bzGo .gp em') || {}).textContent || '',
      t: c ? c.querySelector('.gh b').textContent : '', want: r0.t, txt: c ? c.innerText.replace(/["“”]/g, '').replace(/\s+/g, ' ') : '', say0: strip(r0.say), goal0: strip(r0.goal) }; });
  is(GO2.done === 1 && /^1 \//.test(GO2.prog) && GO2.t === GO2.want, '「✓ 했어요」 → 준비가 접히고 1차 첫 단계(' + GO2.t + ')가 「지금 여기」 · ' + GO2.prog);
  is(GO2.txt.indexOf(GO2.say0) >= 0 && GO2.txt.indexOf(GO2.goal0) >= 0 && /넘어가도 되는 때/.test(GO2.txt) && /하지 마세요/.test(GO2.txt) && /전문가로 보이는 이유/.test(GO2.txt),
    '단계 카드 — 목표 · 그대로 읽을 말(flowCalc 그대로) · 넘어가는 때 · 하지 말 것 · 전문가 이유');
  await pg.click('.bz-tabs button:has-text("연습 · 교재")'); await pg.waitForTimeout(120);
  await pg.click('.bz-pq .g-next'); await pg.waitForTimeout(120);
  const PR = await pg.evaluate(() => { const L = bzPool(), q = L[((S.bzPq || 0) % L.length + L.length) % L.length];
    const strip = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent.replace(/["“”]/g, '').replace(/\s+/g, ' ').trim(); };
    const say = document.querySelector('#bzGo .bz-say .t'), bad = L.filter(x => x.i !== undefined && x.a !== BRAIN_DOC[x.i].back).length;
    return { n: L.length, nDoc: BRAIN_DOC.filter(d => d.q && d.back).length, ok: !!say && say.textContent.replace(/["“”]/g, '').replace(/\s+/g, ' ').trim() === strip(q.a), bad: bad, self: document.querySelectorAll('#bzGo .bz-self input').length }; });
  is(PR.n > PR.nDoc && PR.ok && PR.bad === 0 && PR.self === 3, '🎭 연습 · 교재 ' + PR.n + '문제(두뇌 ' + PR.nDoc + ' + 단계 「하시면」) — 모범 답은 두뇌 글 그대로 · 스스로 점검 3칸');
  const [pop] = await Promise.all([pg.waitForEvent('popup'), pg.click('.bz-sub button.pr')]);
  await pop.waitForLoadState('domcontentloaded');
  const PT = await pop.evaluate(() => ({ t: document.body.innerText, rows: document.querySelectorAll('table tr').length, pq: document.querySelectorAll('.pq li').length }));
  is(/단장 점검표/.test(PT.t) && PT.rows === GO.n + 1 && PT.pq === PR.n && /상담 전 준비/.test(PT.t) && /다음 단계로 가는 기준/.test(PT.t) && /고객 배포 금지/.test(PT.t), '🖨 교육 교재 — 단계 ' + GO.n + '개 · 단장 점검표 · 역할극 ' + PT.pq + '문제 · 「고객 배포 금지」');
  await pop.close();
  await pg.evaluate(() => { bzTabSet('go'); bzGoReset(); });
  await pg.waitForTimeout(150);

  /* 판 X654 — 사장님 말씀 2026-11-29 「이분의 보험 rp를 어떤 순서대로 하는지 고객의 상황에 맞게」 · 「연령대별」 */
  head('[0] 🧭 상담 전 준비 안 — 이분 RP 순서(연령대 · 보험 정리 순서)');
  const RP = await pg.evaluate(() => { const r = document.getElementById('bzRp'), f = flowCalc(), R = rankSuggest(), b = ageBand();
    const strip = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent.replace(/["“”]/g, '').replace(/\s+/g, ' ').trim(); };
    return { on: !!r, txt: r ? r.innerText.replace(/["“”]/g, '').replace(/\s+/g, ' ') : '', steps: r ? r.querySelectorAll('.bz-step:not(.bz-pols)').length : 0, fsteps: f.steps.length,
      say0: f.steps[0] && f.steps[0].rows[0] ? strip(f.steps[0].rows[0].say) : '', kind: f.kind, band: b ? b.t : '', pick: (R.pick || []).map(x => x.g.mid),
      pols: r ? [].map.call(r.querySelectorAll('.bz-pols li > b'), x => x.textContent) : [], nPol: S.before.length + S.after.length }; });
  is(RP.on, '따라하기 「상담 전 준비」 안에 이분 RP 순서');
  is(RP.steps === 0, '준비 칸에는 상담 순서를 또 적지 않는다(아래 1 · 2차 단계와 같은 글 — 겹침 0)');
  is(!!RP.band && RP.txt.indexOf(RP.band + ' 기준 — 먼저 챙길 것') >= 0 && RP.pick.every(m => RP.txt.indexOf(m) >= 0), '연령대별 — ' + RP.band + ' 기준 먼저 챙길 묶음이 ③ 제안 순위와 같다(' + RP.pick.join(' · ') + ')');
  const order = RP.pols.map(t => /다 낸/.test(t) ? 0 : /그대로/.test(t) ? 1 : /일부/.test(t) ? 2 : /정리/.test(t) ? 3 : 4);
  is(RP.pols.length === RP.nPol && order.every((v, i) => !i || order[i - 1] <= v), '이분 보험 ' + RP.pols.length + '건을 다 낸 것 → 그대로 → 일부 → 정리 → 새로 순서로 — ' + RP.pols.join(' / '));
  is(RP.txt.indexOf('① 질병이력, 연령증가 등으로 가입이 거절되거나 보험료가 인상될 수 있습니다.') >= 0, '정리하는 계약이 있어 해지 불이익 ①② 를 심의 문구 그대로');

  /* 판 X655 — 사장님 말씀 2026-11-30 「윤시현의 두뇌랑 보험설명 알려주는 부분 자세히 … 토스테마로 각각 분류해서」 */
  head('[0-2] 📋 보험 하나씩 — 계약마다 숫자가 화면 셈 그대로');
  await pg.evaluate(() => { if (S.before[1]) S.before[1].act = 'cancel'; save(); });
  await pg.click('.bz-tabs button:has-text("보험 하나씩")'); await pg.waitForTimeout(150);
  const PC = await pg.evaluate(() => { const T = autoCalc(), P = bzPols(), cards = [].slice.call(document.querySelectorAll('#bzPol .bz-pc')), bad = [];
    P.forEach((x, i) => { const c = cards[i]; if (!c) { bad.push(i + ':카드 없음'); return; }
      const t = c.innerText.replace(/["“”]/g, '').replace(/\s+/g, ' '), pc = payCalc(x.p, 'before');
      if (pc.prem !== null && x.a !== 'endo' && t.indexOf(fee(pc.prem)) < 0) bad.push(i + ':매달');
      bzRows(x.p.cov).forEach(gr => gr.rows.forEach(r => { if (x.a !== 'endo' && t.indexOf(amt(r.k, num(x.p.cov[r.k]))) < 0) bad.push(i + ':' + r.k); }));
      if (x.a === 'cancel') bzRows(x.p.cov).forEach(gr => gr.rows.forEach(r => { const want = (T.a[r.k] || 0) > 0 ? '남는 보험' : '빠지면 비어요';
        const row = [].filter.call(c.querySelectorAll('.bz-cr'), e => e.querySelector('.n').textContent === bzNm(r.k))[0];
        if (!row || row.innerText.indexOf(want) < 0) bad.push(i + ':정리 ' + r.k); }));
    });
    const cx = cards.filter(c => /정리하는 보험/.test(c.querySelector('.ph').textContent));
    return { n: cards.length, nP: P.length, bad: bad, cx: cx.length, cxNote: cx.every(c => c.innerText.indexOf('① 질병이력, 연령증가 등으로 가입이 거절되거나 보험료가 인상될 수 있습니다.') >= 0),
      groups: document.querySelectorAll('#bzPol .bz-cg .gh').length }; });
  is(PC.n === PC.nP && PC.n > 0, '계약 ' + PC.n + '건 모두 카드 하나씩');
  is(PC.bad.length === 0 && PC.groups > 0, '매달 · 담보 금액이 payCalc · amt 그대로, 담보는 묶음 ' + PC.groups + '개로' + (PC.bad.length ? ' — 다름: ' + PC.bad.slice(0, 4).join(' / ') : ''));
  is(PC.cx > 0 && PC.cxNote, '정리하는 계약 — 담보마다 「남는 보험에 있음 / 빠지면 비어요」 가 autoCalc 후 합계와 같고, 해지 불이익 ①② 그대로');
  await pg.click('.bz-tabs button:has-text("고객이 이렇게 말하면")'); await pg.waitForTimeout(150);

  head('[1] 쉬운판이 먼저');
  const L = await pg.evaluate(() => ({ easy: !!document.querySelector('.card.bz'), full: !!document.getElementById('bq1'),
    q: document.querySelectorAll('.bz-q').length, g: [].map.call(document.querySelectorAll('.bz-g'), g => g.textContent.trim()), n: BRAIN_DOC.length }));
  is(L.easy && !L.full, '두뇌를 열면 쉬운판(예전 다섯 구역은 안 섬)');
  is(L.q === L.n, '고객이 한 말 ' + L.q + '개 = 두뇌 카드 ' + L.n + '장 — 하나도 안 빠짐');
  is(L.g.length >= 3 && /보험료/.test(L.g[0]) && /이미 있어요/.test(L.g[1]) && /나중에/.test(L.g[2]), '묶음 — ' + L.g.join(' / '));

  head('[2] ★★ 글이 두뇌 그대로');
  const same = await pg.evaluate(async () => {
    const strip = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent.replace(/["“”]/g, '').replace(/\s+/g, ' ').trim(); };
    const bad = [];
    for (let i = 0; i < BRAIN_DOC.length; i++) {
      bzPick(i); const d = BRAIN_DOC[i], a = document.getElementById('bzAns');
      const fig = a.querySelector('.bz-fig .t').textContent.replace(/["“”]/g, '').replace(/\s+/g, ' ').trim(), say = a.querySelector('.bz-say .t').textContent.replace(/["“”]/g, '').replace(/\s+/g, ' ').trim();
      const rp = a.querySelectorAll('.bz-b').length;
      if (fig !== strip(d.fig) || say !== strip(d.back) || rp !== (d.rp || []).length * 2) bad.push(i + ':' + d.t);
      ['next', 'show', 'no'].forEach(f => { const e = a.querySelector('.bz-' + f + ' .t'); if (d[f] && (!e || e.textContent.replace(/["“”]/g, '').replace(/\s+/g, ' ').trim() !== strip(d[f]))) bad.push(i + ':' + f); });
    }
    return bad;
  });
  is(same.length === 0, '12장 모두 한 줄 그림 · 이렇게 말하세요 · 주고받기 · 그다음 물을 말 · 어디서 보여 주나 · 하지 말 말이 BRAIN_DOC 그대로' + (same.length ? ' — 다름: ' + same.join(' / ') : ''));

  head('[3] 이 고객에게');
  const H = await pg.evaluate(() => { const hot = {}; brainPick().hot.forEach(x => { const i = BRAIN_DOC.indexOf(x.d); if (i >= 0 && !hot[i]) hot[i] = x; });
    const ks = Object.keys(hot); bzPick(+ks[0]); const you = (document.querySelector('#bzAns .bz-you .t') || {}).textContent || '';
    const w = document.createElement('div'); w.innerHTML = hot[ks[0]].you || '';
    return { n: ks.length, mark: document.querySelectorAll('.bz-q.hot').length, you: you.replace(/["“”]/g, '').replace(/\s+/g, ' ').trim(), want: w.textContent.replace(/["“”]/g, '').replace(/\s+/g, ' ').trim() }; });
  is(H.n > 0 && H.mark === H.n, '🎯 표시 ' + H.mark + '개 = 바로 걸리는 말 ' + H.n + '개');
  is(!!H.want && H.you.indexOf(H.want) === 0, '고른 말 맨 위에 그 고객 숫자 줄 — ' + H.you.slice(0, 50));

  head('[4] 전체 두뇌 · 돌아오기');
  /* ⚠ 전에는 '.bz h2 .mini...' 라고 <b>단추가 어느 줄에 있는지까지</b> 못 박아
     두었습니다. 판 X717 에서 보기 바꾸는 단추를 <b>붙박이 제목 줄 밖</b>으로
     내리자(폰에서 그 줄이 94px·두 줄이 되어) 이 자가 울었습니다 — 길은 그대로
     있는데 <b>자리만</b> 바뀐 것입니다. 이 자가 지키려는 것은 「전체 두뇌로 갔다
     돌아오나」 이지 「그 단추가 h2 안에 있나」 가 아닙니다. 자리를 풀었습니다 (8번). */
  await pg.click('.card.bz .mini:has-text("전체 두뇌")'); await pg.waitForTimeout(150);
  const F = await pg.evaluate(() => ({ secs: ['bq1', 'bq2', 'bq3', 'bq4', 'bq5'].filter(id => document.getElementById(id)).length, easy: !!document.querySelector('.card.bz') }));
  is(F.secs === 5 && !F.easy, '「📚 전체 두뇌 보기」 → 예전 다섯 구역 그대로');
  await pg.click('.mini:has-text("쉬운판으로")'); await pg.waitForTimeout(150);
  is(await pg.evaluate(() => !!document.querySelector('.card.bz')), '「🙂 쉬운판으로」 돌아온다');

  head('[4-9] 👓 글씨가 읽히나 — 탭 넷 모두 대비 4.5(큰 글씨 3) · 12px 이상 (판 X657 · 「가독성까지 체크해」)');
  const RD = [];
  for (const t of ['따라하기', '보험 하나씩', '고객이 이렇게 말하면', '연습 · 교재']) {
    await pg.click('.bz-tabs button:has-text("' + t + '")'); await pg.waitForTimeout(150);
    RD.push(await pg.evaluate(t => { const root = document.querySelector('.card.bz'), bad = [];
      const lum = c => { const m = c.match(/[\d.]+/g); if (!m) return null; const a = m.slice(0, 3).map(v => { v = v / 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return { L: .2126 * a[0] + .7152 * a[1] + .0722 * a[2], a: m[3] === undefined ? 1 : +m[3] }; };
      const bgOf = el => { for (let e = el; e; e = e.parentElement) { const l = lum(getComputedStyle(e).backgroundColor); if (l && l.a > .5) return l.L; } return 1; };
      root.querySelectorAll('*').forEach(el => { const cs = getComputedStyle(el), r = el.getBoundingClientRect();
        if (!r.width || cs.visibility === 'hidden' || ![].some.call(el.childNodes, n => n.nodeType === 3 && /[가-힣0-9A-Za-z]/.test(n.textContent))) return;
        const fs = parseFloat(cs.fontSize), fg = lum(cs.color), bg = bgOf(el), cr = (Math.max(fg.L, bg) + .05) / (Math.min(fg.L, bg) + .05);
        const big = fs >= 18.66 || (fs >= 14 && +cs.fontWeight >= 700);
        if (fs < 12 || cr < (big ? 3 : 4.5)) bad.push(t + ' ' + fs + 'px ' + cr.toFixed(1) + ' 「' + el.textContent.trim().slice(0, 14) + '」'); });
      return bad; }, t));
  }
  const RDall = [].concat.apply([], RD);
  is(RDall.length === 0, '탭 넷 모두 글씨 대비 · 크기 통과' + (RDall.length ? ' — 걸림 ' + RDall.length + ': ' + RDall.slice(0, 4).join(' / ') : ''));
  await pg.click('.bz-tabs button:has-text("고객이 이렇게 말하면")'); await pg.waitForTimeout(150);

  head('[5] 다시 그리지 않기 · 44px · 폰 · 조용함');
  const keep = await pg.evaluate(() => { window.__bzCard = document.querySelector('.card.bz'); bzPick(2); return document.querySelector('.card.bz') === window.__bzCard; });
  is(keep, '말을 눌러도 화면 전체를 다시 안 그린다(답 칸만)');
  const tiny = await pg.evaluate(() => [].filter.call(document.querySelectorAll('.bz button, .bz summary'), b => b.offsetParent && Math.round(b.getBoundingClientRect().height) < 44).map(b => b.textContent.trim().slice(0, 10)));
  is(tiny.length === 0, '누르는 자리 44px 아래 0개' + (tiny.length ? ' — ' + tiny.join(' / ') : ''));
  await pg.setViewportSize({ width: 390, height: 844 }); await pg.waitForTimeout(200);
  const ph = await pg.evaluate(() => { const w = document.querySelector('.bz-w'); return { cols: getComputedStyle(w).gridTemplateColumns.split(' ').length, sw: document.documentElement.scrollWidth }; });
  is(ph.cols === 1 && ph.sw <= 390, '폰 390 — 한 줄로 · 옆으로 안 밀림 (' + ph.sw + ')');
  is(out.length === 0, '보내는 요청 0' + (out.length ? ' — ' + out.slice(0, 2).join(' / ') : ''));
  is(errs.length === 0, '오류 0' + (errs.length ? ' — ' + errs.join(' / ') : ''));

  await br.close(); srv.close();
  console.log('\n' + (bad ? '✗ ' + bad + '개 빨간불' : '두뇌 쉬운판 점검 통과'));
  process.exit(bad ? 1 : 0);
})().catch(e => { console.log('ERR', e.message); process.exit(1); });
