/* 🥇 제안 순위 · 💡 추가 제안 — 판 X396

   사장님 말씀 2026-11-10 「내가 제안서를 넣으면 1순위 2순위 3순위를 넣어줘 · 만약 제안서가 없다면
   추가 제안과 그 이유를 타당하게 만들어서 알려주고」.

     [1] 제안서가 없으면 — 비어 있는 묶음을 급한 순서로 세 개, 권장 금액은 표준 × 나이 배수 그대로(지어낸 숫자 없음)
     [2] 넓은 담보가 있으면 좁은 담보를 따로 권하지 않는다(뇌혈관 ⊃ 뇌졸중 ⊃ 뇌출혈)
     [3] 제안서가 셋이면 — 급한 빈자리를 많이 채우는 순 · 빈자리를 안 채우면 맨 뒤 · 같으면 보험료 적은 쪽
     [4] 계약 카드에 「1순위」 표시 · 발표 화면에 「제안 순위」 장(짧게 보기에도 남는다)
     [5] 나이를 안 적었으면 설계 순서로 매기고 그렇게 밝힌다
     [7] 이유는 큰 자리부터(판 X410) · 💰 보험료 대비 줄 — 순위는 그대로
     [8] ✏️ 1차안 고치기(판 X411) — 순서 · 이유 · 발표 한 마디 · 추가 제안 빼기/넣기 · 1차안으로, 숫자는 그대로
     [6] 조용한가                                                                                   */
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
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = (t) => console.log('\n' + t);

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const port = srv.address().port;
  const br = await chromium.launch();
  const pg = await br.newPage({ viewport: { width: 1400, height: 1000 } }); await pg.addInitScript(() => { window.BA_UI = 'pro'; });   /* 판 X746 — 이 자는 예전 네 걸음(자세히) 화면을 잽니다 · 작업대는 check-bawork */
  const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.route('**://**', r => /^http:\/\/127\.0\.0\.1/.test(r.request().url()) ? r.continue() : r.abort());
  /* 판 X506 — 만들기가 네 걸음으로 나뉘었다. 이 자는 만들기 칸 전부를 보는 자라 「한 장으로 다 보기」 로 연다 */
  await pg.addInitScript(() => { window.BA_STEP_DEFAULT = 0; });
  await pg.goto('http://127.0.0.1:' + port + '/app/ba.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForTimeout(800);

  /* 표본 고객(45세) — 실손 · 암 2,000 · 뇌졸중 2,000 · 급성심근경색 3,000 · 운전자는 해지 */
  const A = await pg.evaluate(() => {
    localStorage.clear(); window.confirm = () => true; doSample(); S.after = []; save(); go('edit');
    const fold = document.getElementById('baRank'), folded = { tag: fold.tagName, open: fold.open, sum: fold.querySelector('summary').innerText };
    S.rankOpen = true; save(); go('edit');
    const G = rankSuggest(), b = ageBand();
    const box = document.getElementById('baRank');
    return { band: b && b.k, n: G.n, pick: G.pick.map(x => ({ mid: x.g.mid, p: x.pr.p, why: x.pr.why, rows: x.rows.map(r => [r.k, r.have, r.t, r.need]) })),
      exp: G.pick.map(x => x.rows.filter(r => r.t !== null).every(r => r.t === agePlanAmt(SSTD[r.k], agePlanOf(b.k, x.g.mid).m))),
      html: box ? box.innerText : '', folded };
  });
  head('[1] 제안서가 없으면 — 추가 제안 세 개와 이유');
  is(A.folded.tag === 'DETAILS' && !A.folded.open && /1순위/.test(A.folded.sum) && /3순위/.test(A.folded.sum), '만들기 화면에서는 한 줄로 접혀 순위만 — 「' + A.folded.sum + '」');
  is(A.band === '40', '나이 45 → 40대 담보안으로 셈 — ' + A.band);
  is(A.pick.length === 3 && A.pick.every(x => x.p >= 1), '비어 있는 묶음에서 급한 것 세 개 — ' + A.pick.map(x => x.mid + '(' + x.p + ')').join(' · '));
  is(A.pick.every((x, i) => i === 0 || A.pick[i - 1].p <= x.p), '「지금 바로」 묶음이 「그다음」 보다 앞');
  is(A.exp.every(Boolean), '권장 금액 = 표준 × 40대 배수(agePlanAmt) 그대로 — 지어낸 숫자 없음');
  is(A.pick.every(x => x.why && x.why.length > 5), '묶음마다 이유(40대 담보안의 「왜」)가 붙는다');
  is(/추가 제안/.test(A.html) && /1순위/.test(A.html) && /3순위/.test(A.html) && /사내 상담 기준/.test(A.html), '만들기 화면 ③ 에 「💡 추가 제안」 1~3순위 · 「사내 상담 기준」');

  head('[2] 넓은 담보가 덮는 자리는 따로 권하지 않는다');
  const B = await pg.evaluate(() => {
    const all = rankSuggest(); const brainG = all.pick.concat([]).find(x => x.g.mid === '뇌');
    S.before = [{ id: nid(), co: '', nm: '뇌', act: 'keep', cov: { brain: '2000' }, cov2: {} }]; save();
    const G2 = rankSuggest(), g2 = G2.all.find(x => x.g.mid === '뇌'), have = rankHave('brainh', rankBase());
    S.before = []; save();
    const G3 = rankSuggest(), g3 = G3.all.find(x => x.g.mid === '뇌');
    return { have, rows2: g2 ? g2.rows.map(r => r.k) : [], rows3: g3 ? g3.rows.map(r => r.k) : null, circ: G3.pick.map(x => x.g.mid) };
  });
  is(B.have === 2000, '뇌혈관 2,000 이 있으면 뇌출혈 자리도 2,000 이 있는 것으로 본다 — ' + B.have);
  is(!B.rows2.some(k => /^(stroke|brainh|braini|brain)$/.test(k)), '뇌혈관 2,000 이 있으면 뇌 묶음에서 진단(뇌졸중 · 뇌출혈 · 뇌경색)을 권하지 않는다 — ' + B.rows2.join(','));
  is(!B.rows3 || (B.rows3.indexOf('brain') >= 0 && B.rows3.indexOf('brainh') < 0 && B.rows3.indexOf('stroke') < 0), '아무것도 없으면 가장 넓은 뇌혈관 하나만 권한다 — ' + (B.rows3 || []).join(','));
  is(!(B.circ.indexOf('순환계 (뇌+심장)') >= 0 && (B.circ.indexOf('뇌') >= 0 || B.circ.indexOf('심장') >= 0)), '뇌 · 심장과 순환계를 함께 고르지 않는다 — ' + B.circ.join(' · '));

  head('[3] 제안서가 셋이면 — 1 · 2 · 3순위');
  const C = await pg.evaluate(() => {
    localStorage.clear(); doSample(); S.after = []; S.rankOpen = true;
    S.after.push({ id: 'pZ', co: 'Z손보', nm: '이미 있는 것만', term: '90세만기', start: '2026-11', years: '20', premMan: '1', cov: { silD: '5000' }, ext: [] });
    S.after.push({ id: 'pB', co: 'B손보', nm: '골절 플랜', term: '90세만기', start: '2026-11', years: '20', premMan: '2', cov: { frac: '30', burn: '30' }, ext: [] });
    S.after.push({ id: 'pA', co: 'A손보', nm: '암 플랜', term: '90세만기', start: '2026-11', years: '20', premMan: '8', cov: { cancer: '5000', cantx: '3000' }, ext: [] });
    save(); go('edit');
    const L = rankProps();
    const tags = {}; document.querySelectorAll('.pol.new').forEach(c => { const t = c.querySelector('.tag[class*="rk"]'); tags[c.querySelector('b').innerText] = t ? t.innerText : ''; });
    /* 같은 점수 둘 — 보험료가 적은 쪽이 앞 */
    S.after = [{ id: 't1', nm: '비싼 쪽', premMan: '9', cov: { burn: '30' }, ext: [] }, { id: 't2', nm: '싼 쪽', premMan: '3', cov: { burn: '30' }, ext: [] }];
    const T = rankProps();
    return { order: L.map(x => x.p.id + ':' + x.rank + ':' + x.sc), zero: L.find(x => x.p.id === 'pZ').sc,
      partsA: L.find(x => x.p.id === 'pA').parts.map(x => [x.k, x.have, x.t, x.add]),
      html: document.getElementById('baRank').innerText, tags, tie: T.map(x => x.p.id), tieFlag: T[1].tie };
  });
  is(C.order[0].startsWith('pA:1') && C.order[1].startsWith('pB:2') && C.order[2].startsWith('pZ:3'), '암(지금 바로) 1 · 골절 2 · 이미 있는 것만 3 — ' + C.order.join(' / '));
  is(C.zero === 0, '실손을 이미 갖춘 분께 실손만 다시 넣는 제안은 채우는 빈자리 0');
  is(C.partsA.some(x => x[0] === 'cancer' && x[1] === 2000 && x[3] === x[2] - 2000), '암 플랜 — 지금 2,000 에서 기준까지 모자란 만큼만 「채움」 으로 센다 — ' + JSON.stringify(C.partsA));
  is(/제안 순위/.test(C.html) && /1순위/.test(C.html) && /새로 채우는 빈자리가 없습니다/.test(C.html), '「🥇 제안 순위」 에 이유 · 빈자리 없는 제안은 그렇다고 적는다');
  is(C.tie.join() === 't2,t1' && C.tieFlag, '채우는 정도가 같으면 월 보험료가 적은 쪽이 앞 — 그렇다고 적는다');

  head('[4] 카드 표시 · 발표 화면');
  is(C.tags['암 플랜'] === '1순위' && C.tags['골절 플랜'] === '2순위' && C.tags['이미 있는 것만'] === '3순위', '계약 카드에 순위 표시 — ' + JSON.stringify(C.tags));
  const D = await pg.evaluate(() => {
    localStorage.clear(); doSample(); S.after = [{ id: 'pA', co: 'A손보', nm: '암 플랜', premMan: '8', cov: { cancer: '5000' }, ext: [] }]; save();
    go('show'); const s1 = document.getElementById('sRank');
    const r = { has: !!s1, nm: s1 && s1.getAttribute('data-nm'), txt: s1 ? s1.innerText : '' };
    baSeePreset('short'); r.short = seeOn('sRank');
    S.after = []; save(); render(); const s2 = document.getElementById('sRank');
    r.nm2 = s2 && s2.getAttribute('data-nm'); r.txt2 = s2 ? s2.innerText : '';
    return r;
  });
  is(D.has && D.nm === '제안 순위' && /오늘 제안 드리는 순서/.test(D.txt) && /암 플랜/.test(D.txt), '발표 화면에 「오늘 제안 드리는 순서」 장');
  is(D.short === true, '「짧게 보기」 에도 제안 순위 장은 남는다');
  is(D.nm2 === '추가 제안' && /더 넣으신다면 이 순서로/.test(D.txt2) && /1순위/.test(D.txt2), '제안이 없으면 같은 자리에 「더 넣으신다면 이 순서로」');

  head('[5] 나이를 모르면 설계 순서로');
  const E = await pg.evaluate(() => {
    S.who.age = ''; S.after = []; S.rankOpen = true; save(); go('edit');
    const G = rankSuggest(); return { src: G.pick.map(x => x.pr.src), html: document.getElementById('baRank').innerText };
  });
  is(E.src.length && E.src.every(s => /설계 순서/.test(s)), '설계 순서 번호로 매김 — ' + E.src.join(' · '));
  is(/나이를 적으시면/.test(E.html), '「고객 나이를 적으시면 나이대 기준으로 다시 매깁니다」');

  head('[7] 이유는 큰 자리부터 · 💰 보험료 대비 (판 X410)');
  const R = await pg.evaluate(() => {
    localStorage.clear(); doSample(); S.rankOpen = true;
    const K = n => Object.keys(SNAME).find(k => SNAME[k] === n);
    /* 실제 KB 제안서와 같은 꼴 — 유사암 · 질병 수술비(작은 것, 100% 채움)가 앞에 놓여 있다 */
    const cov = {}; cov[K('유사암')] = '1000'; cov[K('질병 수술비')] = '30'; cov[K('일반암')] = '5000'; cov[K('급여 암주요치료비')] = '10000'; cov[K('뇌혈관질환 진단')] = '2000';
    S.after = [{ id: 'big', co: 'K손보', nm: '넓은 플랜', premMan: '25', cov, ext: [] },
               { id: 'cheap', co: 'M손보', nm: '알뜰 플랜', premMan: '1', cov: { cancer2: '1000' }, ext: [] }];
    save(); go('edit');
    const L = rankProps(), big = L.find(x => x.p.id === 'big');
    const keys = { 유사암: K('유사암'), 질병수술비: K('질병 수술비'), 일반암: K('일반암'), 급여: K('급여 암주요치료비'), 뇌혈관: K('뇌혈관질환 진단') };
    return { keys, first2: big.parts.slice(0, 2).map(x => SNAME[x.k]), allK: big.parts.map(x => SNAME[x.k] + ':' + x.p + ':' + x.add),
      order: L.map(x => x.p.id + ':' + x.rank), eff: L.map(x => x.p.id + ':' + (x.eff || 0).toFixed(2) + ':' + x.effN), top: L.effTop && L.effTop.p.id,
      html: document.getElementById('baRank').innerText };
  });
  is(Object.values(R.keys).every(Boolean), '담보 이름표 다섯 개를 찾았다 — ' + JSON.stringify(R.keys));
  is(!R.first2.includes('유사암') && !R.first2.includes('질병 수술비'), '1순위 이유 앞 두 줄이 유사암 · 질병 수술비가 아니다 — 「' + R.first2.join(' · ') + '」 (전부: ' + R.allK.join(' / ') + ')');
  is(R.first2.every(n => /일반암|급여 암주요치료비|뇌혈관/.test(n)), '큰 자리(일반암 · 급여 암주요치료비 · 뇌혈관)가 앞에 선다');
  is(R.order[0] === 'big:1', '순위는 그대로 — 넓게 채우는 쪽이 1순위 (' + R.order.join(' / ') + ')');
  is(R.top === 'cheap' && /보험료 대비/.test(R.html) && /1만원당/.test(R.html), '💰 보험료 대비로는 2순위 알뜰 플랜이 앞이라고 적는다 — ' + R.eff.join(' / '));
  is(/알뜰 플랜.* 쪽이 1만원당 가장 많이 채웁니다/.test(R.html) && /채움 점수 = 채우는 비율 × 급함/.test(R.html), '안내 문장 · 점수 풀이가 화면에 있다');
  const R2 = await pg.evaluate(() => { S.after = [S.after[0]]; save(); go('edit'); return document.getElementById('baRank').innerText; });
  is(!/가장 많이 채웁니다/.test(R2) && !/건 중/.test(R2), '제안이 하나면 비교 문장을 안 붙인다');

  head('[8] ✏️ 1차안 고치기 (판 X411)');
  pg.on('dialog', d => d.accept());
  /* 제안 둘 — 1차안은 넓은 플랜 1순위 */
  await pg.evaluate(() => {
    localStorage.clear(); S = blank(); doSample(); S.rankOpen = true; S.rankEd = {};
    const K = n => Object.keys(SNAME).find(k => SNAME[k] === n);
    const cov = {}; cov[K('일반암')] = '5000'; cov[K('급여 암주요치료비')] = '10000'; cov[K('뇌혈관질환 진단')] = '2000';
    S.after = [{ id: 'big', co: 'K손보', nm: '넓은 플랜', premMan: '25', cov, ext: [] },
               { id: 'cheap', co: 'M손보', nm: '알뜰 플랜', premMan: '1', cov: { cancer2: '1000' }, ext: [] }];
    save(); go('edit');
  });
  const auto = await pg.evaluate(() => rankProps().map(x => x.p.id + ':' + x.rank + ':' + x.sc));
  is(/1차안/.test(await pg.locator('#baRank').innerText()) && await pg.locator('#baRank button:has-text("고치기")').count() === 1, '처음엔 「1차안입니다」 와 ✏️ 고치기 단추');
  await pg.locator('#baRank button:has-text("고치기")').click();
  is(await pg.locator('#baRank textarea.rk-t').count() === 3, '고치는 중 — 제안마다 이유 칸 두 개 + 발표 한 마디 칸');
  /* 2순위를 위로 */
  await pg.locator('#baRank .pk-i').nth(1).locator('button:has-text("위로")').click();
  const moved = await pg.evaluate(() => rankProps().map(x => x.p.id + ':' + x.rank + ':' + x.sc));
  is(moved[0].startsWith('cheap:1') && moved[1].startsWith('big:2'), '▲ 로 알뜰 플랜이 1순위 — ' + moved.join(' / '));
  is(moved.map(m => m.split(':')[2]).sort().join() === auto.map(m => m.split(':')[2]).sort().join(), '점수(숫자)는 그대로');
  is(/1차안 2순위/.test(await pg.locator('#baRank').innerText()), '「✏️ 1차안 2순위」 표시');
  is(!/급한 빈자리를 가장 많이 채워 1순위/.test(await pg.locator('#baRank').innerText()), '1차안 1순위가 아니면 「가장 많이 채워 1순위」 문장을 쓰지 않는다');
  /* 이유 문장 · 발표 한 마디 */
  const ta = pg.locator('#baRank .pk-i').nth(0).locator('textarea.rk-t');
  await ta.fill('예산이 빠듯하셔서 이것부터 — 나머지는 다음 달에 보기로 했습니다.');
  await pg.locator('#baRank textarea.rk-t').last().fill('오늘은 알뜰 플랜 하나만 보시면 됩니다.');
  await pg.locator('#baRank button:has-text("다 고쳤습니다")').click();
  const ed = await pg.locator('#baRank').innerText();
  is(/예산이 빠듯하셔서 이것부터/.test(ed) && /고친 순위/.test(ed) && (await pg.locator('#baRank summary').evaluate((e) => {
      /* ⚠ 판 X719 — 전에는 「글에 ✏️ 가 들었나」 로 물었습니다. 그 글자가
         <b>선 그림</b>으로 바뀜어 글에서 사라졌습니다. 지키려는 것은
         <b>「고쳤다는 표가 머리줄에 서나」</b> 입니다 — 그림이든 글자든 상관없습니다 (8번).
         갈아끼운 자리에는 data-emo 표가 남습니다. */
      return /\u270F/.test(e.innerText)
          || !!e.querySelector('[data-emo*="\u270F"], svg.ico')
          || /\u270F/.test(e.getAttribute('data-emo') || '');
    })), '고친 이유가 보이고 「고친 순위」 · 머리줄에 고쳐다는 표');
  const saved = await pg.evaluate(() => JSON.parse(localStorage.getItem(LS)).rankEd);
  is(saved && saved.op && saved.op[0] === 'p:cheap' && /빠듯/.test(saved.why['p:cheap']), '고친 것은 저장된다 — 다시 열어도 남는다');
  await pg.evaluate(() => { S.deck = false; save(); go('show'); });
  const sh = await pg.locator('#sRank').innerText();
  is(/1순위[\s\S]*알뜰 플랜/.test(sh) && /빠듯하셔서/.test(sh) && /오늘은 알뜰 플랜 하나만/.test(sh), '발표 화면도 고친 순서 · 이유 · 한 마디로 나간다');
  is(/상담자가 고객님 상황에 맞게 다듬었습니다/.test(sh) && !/1차안/.test(sh), '발표 화면엔 「상담자가 다듬었습니다」 만 — 「1차안」 같은 안쪽 말은 안 나간다');
  /* 1차안으로 */
  await pg.evaluate(() => go('edit'));
  await pg.locator('#baRank button:has-text("1차안으로")').first().click();
  const back = await pg.evaluate(() => rankProps().map(x => x.p.id + ':' + x.rank + ':' + x.sc));
  is(back.join() === auto.join() && !/빠듯/.test(await pg.locator('#baRank').innerText()), '↺ 1차안으로 — 순서 · 문장이 처음대로');
  /* 추가 제안 — 빼기 · 넣기 */
  await pg.evaluate(() => { S.after = []; S.rankEd = { on: true, why: {} }; save(); go('edit'); });
  const g0 = await pg.evaluate(() => rankSuggest().pick.map(x => x.g.mid));
  await pg.locator('#baRank .pk-i').nth(0).locator('button:has-text("빼기")').click();
  const g1 = await pg.evaluate(() => rankSuggest().pick.map(x => x.g.mid));
  is(g1.length === g0.length - 1 && g1.indexOf(g0[0]) < 0, '빼기 — 「' + g0[0] + '」 가 빠지고 나머지가 당겨진다 (' + g1.join(' · ') + ')');
  /* 1차안에 없던 묶음을 넣는다(방금 뺀 것 말고) */
  const nms = await pg.locator('#baRank .rk-add button').allInnerTexts();
  /* ⚠⚠ 판 X719 — 이 줄은 단추 글을 <b>「+ 이모지 이름」</b> 으로 보고
     앞 두 토막을 깎았습니다. 이모지가 <b>선 그림</b>으로 바뀜어 글은 「+ 이름」 이 되었고,
     그러자 <b>이름까지 깎여</b> 빈 글자가 되었습니다. ★ 이제 「+」 와 <b>이모지가
     있으면 그것만</b> 깎습니다 — 그림이든 글자든 같은 이름이 나옵니다 (8번). */
  const addName = (t) => String(t || '')
    .replace(/^\+\s*/, '')
    .replace(/^[\u{1F000}-\u{1FAFF}\u{2190}-\u{21FF}\u{2300}-\u{27BF}\u{2B00}-\u{2BFF}]\u{FE0F}?\s*/u, '')
    .trim();
  const ix = nms.findIndex(t => !g0.includes(addName(t)));
  const addBtn = pg.locator('#baRank .rk-add button').nth(ix);
  const addNm = addName(nms[ix]);
  await addBtn.click();
  const g2 = await pg.evaluate(() => rankSuggest().pick.map(x => x.g.mid));
  is(g2.length === g1.length + 1 && g2[g2.length - 1] === addNm, '+ 넣기 — 「' + addNm + '」 가 맨 뒤에 붙는다 (' + g2.join(' · ') + ')');
  is(/넣은 묶음/.test(await pg.locator('#baRank').innerText()), '넣은 묶음엔 「✏️ 넣은 묶음」 표시');
  await pg.evaluate(() => { S.rankEd = {}; save(); localStorage.clear(); });

  head('[6] 조용한가');
  is(errs.length === 0, '페이지 에러 ' + errs.length + '건' + (errs.length ? ' — ' + errs.join(' / ') : ''));

  await br.close(); srv.close();
  console.log('\n──────────────────────────────');
  console.log(bad ? '✗ ' + bad + '가지 빨간불' : '✓ 제안서가 있으면 1 · 2 · 3순위와 이유, 없으면 빈자리로 추가 제안과 이유');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.log('ERR', e); process.exit(1); });
