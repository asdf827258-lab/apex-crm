/* 📋 보험추천 → 조합 근거서 (app/reco-basis.html) — 판 X1158 · X1159 · X1170 · X1180 · X1202 · X1219
   사장님 말씀 2026-12-24 「매번 상품 조합을 이 기준으로 할 수 있는 프로그램을 만들어서 넣을거야. 우리만의 기준을 세우고 상품 조합과 그 근거를 정확히 준비할수 있는 프로그램
   · 약관상 유리한 부분들을 발췌 불리한 부분은 왜 불리한지 유리한건 왜 유리한지」 → 「응 그 방식으로 보험추천에 넣어줘」(약관 지면 사진은 빼고 짧은 문장과 쪽수만)

   지키는 것 — 눈에 보이는 결과로 (8번)
     [1] 약관 지면 사진이 없다 · 문장은 300자까지 · 조항마다 쪽수와 이유, 불리한 조항마다 채우는 법 · 서버 부름과 저장이 없다
     [2] 보험추천이 읽은 빈칸이 근거서에 선다 — 있는 칸은 뒤로, 빈 금액이 적힌다
     [3] 두 화면이 한 답 — 근거서가 고른 상품을 추천 카드가 「우리 기준」 으로 세우거나 다르면 밝힌다 · 상황을 누르면 카드도 바뀐다
     [4] 「간편」 과 건강 상황이 서로 맞는다
     [5] 기준 고치기는 대표 · 관리자만 · 저장은 app_config 의 reco_basis 한 칸 · 저장한 기준이 다른 사람 화면에 선다
     [6] 나이 · 성별 · 상황 · 심사를 바꿔 돌려 추천이 빈 칸 0 · 가입나이 밖 추천 0
     [8] 세트 — 한 번 눌러 조합 · 근거 · 추천 카드가 같이 바뀐다 · 못 드는 상품 0 · 건강 상황을 벗어난 상품 0 · 보험료가 옛 상품을 안 따라온다
     [9] 시뮬레이션 — 상품 자료의 금액만 더한다 · 모르는 칸은 「확인」 · 90일 안 암은 0원 · 갱신은 따로 밝힌다
     [10] 세트의 종류 · 이름도 고친다 — 이름 · 방법 · 담을 칸 · 정해 둔 상품 · 순서 · 더하기 · 지우기가 카드 · 추천 카드 · 팀원 화면까지 간다 (「세트 종류와 이름도 내가 수정할수 있게 해줘」)
     [11] 시뮬레이션 금액도 고친다 — 1년 안 · 1년 뒤 · 90일 안, 비우면 「설계서로 확인」, 팀원 화면까지 · 추천 상품은 안 바뀐다 (「시뮬레이션 금액도 내가 수정할수 있게 해줘」)
     [12] 비어 있던 금액은 약관에서 찾은 만큼만 — 출처 쪽수를 적고, 가입금액을 모르는 것은 비워 둔다 (「비어 있는 금액 약관에서 찾아줘」)
     [13] 설계 기준 — 최소 금액 · 보험료 상한 · 예외 확인을 단장이 정하고 「전체 팀원에게 고정」 하면 팀원 화면에 그대로 선다 · 상황별 값이 먼저 · 다른 탭에서 고치던 것은 안 보낸다 (「기준은 내가 설정해서 고정값 누르면 전체 팀원에게 고정되도록해, 각 고객의 상황별로 내가 수정해볼게」)
     [14] 진단비가 기준보다 모자라면 저절로 알린다 — 지금 있는 보험 + 새로 설계한 금액 · 모르는 금액은 0 으로 치지 않는다 · 좁은 진단은 빼고 센다 · 다른 고객이면 비운다 (「진단비가 기준보다 모자르면 자동으로 알려줘」)
     [7] 고객 화면과 종이(⌘P)에는 근거서가 안 나간다 · 폰에서 옆으로 안 넘친다 · 나이를 모르면 안 만든다 · 자녀는 안 만든다
   node scripts/check-recobasis.js */
'use strict';
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), H = fs.readFileSync(path.join(ROOT, 'app/reco-basis.html'), 'utf8');
let bad = 0; const is = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) bad++; };
console.log('📋 보험추천 → 조합 근거서\n\n[1] 약관은 짧은 문장과 쪽수만');
is(!/data:image|data:font|<img/.test(H), '지면 사진이 없다');
is(!/fetch\(|XMLHttpRequest|localStorage|sessionStorage|supabase/.test(H), '서버를 안 부르고 저장하지 않는다');
is(/noindex/.test(H) && /설계사용이에요/.test(H), 'noindex · 「설계사용」 이라고 밝힌다');
const F = JSON.parse(H.match(/window\.FACTS=(\{[\s\S]*?\});window\.NOFACT=/)[1]), all = Object.values(F).flat();
is(all.length > 50 && all.every(f => f.q && f.q.length <= 300 && f.pg > 0 && f.w && f.l), `조항 ${all.length}개 — 문장 300자까지 · 쪽수 · 이유 · 출처`);
is(all.filter(f => f.s === '-').every(f => f.x), '불리한 조항마다 채우는 법');
const MT = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript' };
/* 앱 흉내 — 설정 한 칸과 권한만 */
const APP = `<!DOCTYPE html><script>var A=/admin/.test(location.search),CF={reco_basis:decodeURIComponent((location.hash||'#').slice(1))},SAVED=[];function osCfgGet(k,d){return CF[k]||d}function osIsAppAdmin(){return A}function osCfgSet(k,v,cb){SAVED.push(k);CF[k]=v;cb()}</script><iframe src="insight-reco.html" style="width:100%;height:880px;border:0"></iframe>`;
const srv = http.createServer((q, s) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/app.html') { s.writeHead(200, { 'content-type': MT['.html'] }); s.end(APP); return; }
  fs.readFile(path.join(ROOT, 'app', u), (e, b) => { s.writeHead(e ? 404 : 200, { 'content-type': MT[path.extname(u)] || 'application/octet-stream' }); s.end(e ? '' : b); }); });
srv.listen(0, async () => { const B = 'http://127.0.0.1:' + srv.address().port, br = await chromium.launch(), errs = [];
  const open = async (u, w, h) => { const p = await br.newPage({ viewport: { width: w || 1360, height: h || 900 } }); p.on('pageerror', e => errs.push(e.message)); p.on('dialog', d => d.accept());
    await p.route('**://**', r => r.request().url().startsWith(B) ? r.continue() : r.abort()); await p.goto(B + u); let r = null, f = null;
    for (let i = 0; i < 100 && !f; i++) { await p.waitForTimeout(100); r = p.frames().find(x => /insight-reco/.test(x.url())); f = p.frames().find(x => /reco-basis/.test(x.url())); if (f && !(await f.evaluate(() => { const y = document.getElementById('yes'), n = document.getElementById('no'); return !!window.BASIS && (!y.hidden || !/에서 열어/.test(n.textContent)); }).catch(() => false))) f = null; }
    if (!f) throw new Error('근거서가 안 열렸다 ' + u); return { p, r, f }; };
  try {
    { const { p, r, f } = await open('/insight-reco.html');
      console.log('\n[2] 빈칸이 이어진다');
      await p.click('#src [data-v=txt]'); await p.fill('#txt', '암진단비(유사암제외) 2,000만원\n간병인사용일당 20만원\n질병수술비 30만원'); await p.click('#parse'); await p.click('#bsGo [data-bs]');
      is(await p.isVisible('#bsFrame'), '「근거 보기」 를 누르면 근거서가 선다');
      const st = await f.textContent('#steps'), sh = await f.textContent('#sheetB');
      is(/수술비 970만 비어 있음\(지금 30만\)/.test(st) && /암 진단비 1,000만 비어 있음\(지금 2,000만\)/.test(st), '빈 금액이 칸마다 선다');
      is(await f.evaluate(() => !!document.querySelector('.hv[data-act="2"]')) && !/③ 간병인/.test(sh), '있는 칸(간병인)은 뒤로 가고 근거서에서 빠진다');
      is(/왜 유리해요/.test(sh) && /왜 불리해요/.test(sh) && /이렇게 채워요/.test(sh) && /왜 저에게 맡기셔도 되는지/.test(sh), '유리 · 불리 이유 · 채우는 법 · 맡기셔도 되는 까닭');
      console.log('\n[3] 두 화면이 한 답');
      const same = () => r.evaluate(() => { const A = window.APEX_RECO, bad = []; let std = 0; A.recoGaps().forEach(x => { const s = A.stdOf(x), c = [...document.querySelectorAll('.card')].find(e => e.querySelector('.g').textContent.includes(A.rowNm(x))); if (!s || !c) { bad.push(x.k); return; }
        const t = c.querySelector('.bsl').textContent, top = A.cands(x)[0]; if (top && top.id === s.seed) { std++; if (!/같은 상품/.test(t) || !c.querySelector('.co').textContent.includes(A.basis().label())) bad.push(x.k); } else if (!t.includes(s.nm)) bad.push(x.k); }); return { bad, std }; });
      const a = await same(); is(!a.bad.length && a.std >= 2, `카드마다 우리 기준과 같은지 밝힌다 · 맨 앞에 선 칸 ${a.std}` + (a.bad.length ? ' — ' + a.bad : ''));
      const nm0 = await r.evaluate(() => APEX_RECO.basis().pick(0).nm); await f.click('[data-st=solo]'); const nm1 = await r.evaluate(() => APEX_RECO.basis().pick(0).nm), b2 = await same();
      is(nm0 !== nm1 && !b2.bad.length, `상황을 누르면 조합과 카드가 같이 바뀐다 (${nm0} → ${nm1})`);
      await f.evaluate(() => document.querySelector('#sheet [data-pick^="0:"]').click()); const b3 = await same(); is(!b3.bad.length, '후보를 직접 바꿔도 카드가 따라온다');
      console.log('\n[4] 간편과 건강 상황');
      await f.click('[data-st=lite]'); is(await r.evaluate(() => APEX_RECO.S.uw) === 'simple', '최근 입원 · 수술을 누르면 심사가 「간편」');
      await f.click('[data-st=lite]'); is(await r.evaluate(() => APEX_RECO.S.uw) === 'std', '끄면 표준체로');
      await p.click('#vwP'); await p.click('#uw [data-v=simple]'); is(await f.evaluate(() => document.querySelector('[data-st=med]').getAttribute('aria-pressed') === 'true' && !document.getElementById('hint').hidden), '「간편」 을 누르면 약 드시는 기준으로 서고 그렇다고 적는다');
      await p.click('#uw [data-v=std]'); is(await f.evaluate(() => !document.querySelector('[data-st=med]').matches('[aria-pressed=true]')), '표준체로 돌리면 꺼진다');
      console.log('\n[6] 빈 칸 0');
      const z = await f.evaluate(() => { const T = BASIS._t; let n = 0, e = 0, o = 0; for (const sex of ['F', 'M']) for (const jan of [false, true]) for (let age = 19; age <= 75; age++) for (const x of [null, ...T.CFG.sits]) for (let i = 0; i < 6; i++) { n++; const s = { ...T.S, sex, jan, age, on: x ? { [x.id]: 1 } : {} }, r = T.rec(i, s); if (!r) e++; else { const a = T.PD[r.id].age; if (a && (age < a[0] || age > a[1])) o++; } } return { n, e, o }; });
      is(z.n > 20000 && !z.e && !z.o, `${z.n}가지 — 빈 칸 ${z.e} · 가입나이 밖 ${z.o}`);
      console.log('\n[8] 세트 고르기');
      await f.evaluate(() => { BASIS._t.S.pick = {}; }); await p.click('#vwB'); const cards = await f.$$eval('[data-set].st1', a => a.map(x => x.dataset.set)); is(cards.length >= 3 && cards[0] === 'base', `한눈에 ${cards.length}세트`);
      await f.fill('#sheetB [data-fee^="0:"]', '20000'); await f.evaluate(() => document.activeElement.blur());
      let off = 0; for (const k of cards.slice(1)) { await f.click('.st1[data-set=' + k + ']'); const b4 = await same(), z4 = await f.evaluate(k => { const T = BASIS._t, D = T.sheetData(), s = T.setOf(k); return D.rows.length === s.need.length && D.rows.every(x => x.id === s.p[x.i]) && document.querySelectorAll('.st1[aria-pressed=true]').length === 1; }, k); if (b4.bad.length || !z4) { off++; console.log('    어긋남 ' + k + ' ' + b4.bad); } }
      is(!off, '세트를 누르면 순서 · 근거서 · 추천 카드가 같이 바뀐다');
      const fee = await f.evaluate(() => { const T = BASIS._t; return T.sheetData().rows.filter(x => x.i === 0 && T.S.fee['0:' + x.id] == null).every(x => document.querySelector('[data-fee="0:' + x.id + '"]').value === ''); }); is(fee, '상품이 바뀌면 옛 상품 보험료가 안 따라온다');
      await f.click('.st1[data-set=base]');
      const q = await f.evaluate(() => { const T = BASIS._t, keep = { ...T.S }; let n = 0, bad = [], sim = 0; const H = T.CFG.sits.filter(x => x.g === '건강').map(x => x.id);
        for (const sex of ['F', 'M']) for (const jan of [false, true]) for (let age = 19; age <= 75; age += 2) for (const x of [null, ...T.CFG.sits]) { Object.assign(T.S, { sex, jan, age, have: {}, pick: {}, on: x ? { [x.id]: 1 } : {} }); T.setClear();
          for (const k of ['base', 'two', 'early', 'paid', 'few']) { const s = T.setOf(k); n++; if (k !== 'two' && s.need.length !== 6) bad.push('빈칸 ' + k + age);
            s.need.forEach(i => { const id = s.p[i]; if (T.no(id)) bad.push('못 듦 ' + id + age); if (x && H.includes(x.id) && id !== T.rec(i).id && !(x.p[i] || []).some(c => c.id === id)) bad.push('건강 밖 ' + id); });
            for (const m of T.SIM) for (const w of ['d90', 'y1', 'after', 'ret']) { T.S.when = w; const r = T.run(m, i => s.p[i], s.need); sim++; if (!(r.sum >= 0) || r.rn > r.sum || r.sum !== r.L.reduce((a, l) => a + (l.v || 0), 0) || r.q !== r.L.filter(l => l.v == null).length || (w === 'd90' && m.ca && r.sum)) bad.push('셈 ' + m.k + w); } }
          const c = k => new Set(T.setOf(k).need.map(i => T.PD[T.setOf(k).p[i]].co)).size; if (c('few') > c('base')) bad.push('회사 적게가 더 많다'); }
        Object.assign(T.S, keep); T.setClear(); return { n, sim, bad: [...new Set(bad)].slice(0, 5) }; });
      is(!q.bad.length, `세트 ${q.n}가지 — 빈칸 · 못 드는 상품 · 건강 상황 밖 0 ` + q.bad); console.log('\n[9] 시뮬레이션'); is(!q.bad.length, `${q.sim}가지를 돌려 합이 맞고, 90일 안 암은 0원`);
      await f.click('[data-sim=stent]'); await f.click('[data-when=d90]'); const t9 = await f.textContent('#simB'); await f.click('[data-sim=stomach]'); const t8 = await f.textContent('#simB'); is(/원/.test(t9) && /아직 안 나와요/.test(t8), '일과 때를 누르면 바로 다시 셈한다'); await f.click('[data-when=after]');
      is(/더 좋은 상품이라는 뜻은 아니에요/.test(await f.textContent('.simn')), '예시 금액이라고 밝힌다');
      console.log('\n[7] 고객 · 종이 · 폰');
      await p.click('#vwB'); await p.emulateMedia({ media: 'print' }); is(!(await p.isVisible('#bv')) && !/왜 불리해요/.test(await p.evaluate(() => document.body.innerText)), '이 화면을 그냥 뽑으면 근거서는 안 나간다'); await p.emulateMedia({ media: 'screen' });
      await p.click('#vwC'); is(!/우리 기준|왜 불리해요/.test(await p.evaluate(() => document.querySelector('.wrap').innerText)), '고객과 함께 보기에는 안 선다');
      await p.click('#vwF'); is((await p.textContent('#fv')).length > 200, '가족 한 장이 그대로 선다');
      await p.click('#vwP'); await p.fill('#age', '10'); is(await f.evaluate(() => document.getElementById('yes').hidden && /어른용/.test(document.getElementById('no').textContent)), '자녀는 어른 기준으로 안 만든다');
      is(await f.evaluate(() => document.getElementById('eb').hidden), '앱 밖에서는 기준 고치기가 없다'); await p.close(); }
    { const { p, f } = await open('/insight-reco.html?from=home&view=b', 390, 844); is(await f.evaluate(() => document.getElementById('yes').hidden && /나이를 먼저/.test(document.getElementById('no').textContent)), '나이를 모르면 만들지 않는다');
      await p.click('#vwP'); await p.fill('#age', '45'); await p.click('#vwB'); await p.waitForTimeout(200); is(await f.evaluate(() => document.documentElement.scrollWidth <= innerWidth) && await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), '폰(390px)에서 옆으로 안 넘친다');
      const sm = await f.evaluate(() => { const o = []; document.querySelectorAll('body *').forEach(e => { if (e.offsetParent && [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim()) && parseFloat(getComputedStyle(e).fontSize) < 13) o.push(e.className + ':' + e.textContent.slice(0, 12)); }); return o; }); is(!sm.length, '글씨가 13px 아래로 안 내려간다 ' + sm.slice(0, 3)); await p.close(); }
    console.log('\n[5] 기준 고치기는 대표 · 관리자만');
    { const { p, r, f } = await open('/app.html?admin'); await r.click('#vwB'); await f.click('#eb'); await f.click('[data-et=line]'); await f.click('[data-f="st:0"]'); const n = await f.evaluate(() => BASIS.pick(1).nm);
      is(!/5\.10\.5 굿플러스/.test(n), '「약관을 확인한 상품만」 을 켜면 약관 없는 상품을 건너뛴다 → ' + n);
      is((await p.evaluate(() => SAVED.length)) === 0, '누르기 전에는 팀에 저장하지 않는다'); await f.click('[data-x=team]'); await p.waitForTimeout(200); const sv = await p.evaluate(() => [SAVED, CF.reco_basis]);
      is(sv[0].join() === 'reco_basis' && sv[1].length < 200 && JSON.parse(sv[1]).strict === 1, `「팀 전체에 적용」 → 달라진 것만 한 칸에 (${sv[1].length}자)`); await p.close();
      const m = await open('/app.html?member#' + encodeURIComponent(sv[1])); is(await m.f.evaluate(() => document.getElementById('eb').hidden) && await m.f.evaluate(() => BASIS.pick(1).nm) === n, '팀원에게는 고치기가 없고, 저장한 기준 그대로 선다'); await m.p.close();
      const x = await open('/app.html?member#' + encodeURIComponent('{깨진')); is(await x.f.evaluate(() => !!BASIS.pick(1)), '저장된 값이 깨져도 처음 기준으로 선다'); await x.p.close(); }
    console.log('\n[10] 세트의 종류와 이름도 고친다');
    { const { p, r, f } = await open('/app.html?admin'); await r.click('#vwB'); await f.click('#eb'); await f.click('[data-et=set]');
      const names = () => f.$$eval('.st1', a => a.map(x => x.querySelector('b').firstChild.data)), P = () => f.evaluate(() => { const T = BASIS._t; T.setClear(); return T.setOf(T.S.set); });
      is((await f.$$eval('#ebody [data-op]', a => a.length)) === 5, '세트 다섯 개가 고치기에 선다');
      await f.click('[data-op=zbase]'); await f.fill('[data-f="zn:0"]', '윤단장 <b>기본'); await f.press('[data-f="zn:0"]', 'Tab');
      is((await names())[0] === '윤단장 b기본' && await f.evaluate(() => document.activeElement.dataset.f === 'zt:0') && /윤단장 b기본/.test(await r.evaluate(() => APEX_RECO.basis().label())), '이름을 고치면 카드와 추천 카드의 이름표가 같이 바뀌고, 쓰던 칸을 안 잃는다');
      await f.click('[data-za]'); const zi = await f.$$eval('#ebody [data-op]', a => a.length - 1), F = (k, x) => '[data-f="' + k + ':' + zi + (x == null ? '' : ':' + x) + '"]';
      await f.fill(F('zn'), '암 집중'); await f.press(F('zn'), 'Tab'); await f.selectOption(F('zb'), 'paid'); is(/은퇴 전에/.test(await f.inputValue(F('zt'))), '방법을 바꾸면 처음 설명도 그 방법으로 바뀐다');
      await f.selectOption(F('zc'), 'x'); for (const i of [1, 2, 3, 5]) await f.uncheck(F('zx', i));
      const pin = await f.$eval(F('zp', 0), e => [...e.options].map(o => o.value).filter(Boolean).pop()); await f.selectOption(F('zp', 0), pin);
      is((await names()).includes('암 집중'), '더한 세트가 카드로 선다'); await f.click('.st1:last-child'); const s1 = await P();
      is(s1.need.slice().sort().join() === '0,4' && s1.p[0] === pin && await f.evaluate(() => BASIS._t.sheetData().rows.length === 2) && (await r.evaluate(() => APEX_RECO.basis().pick(0).why)).includes('정해 둔 상품'), '고른 두 칸만, 정해 둔 상품으로 선다 (' + pin + ')');
      await f.uncheck(F('zx', 0)); await f.click(F('zx', 4)); is((await P()).need.join() === '4' && await f.isChecked(F('zx', 4)), '담을 칸을 다 비울 수는 없다'); await f.check(F('zx', 0));
      const bf = (await names()).length; await f.click('[data-op=ztwo]'); await f.click('[data-zd="1"]'); is((await names()).length === bf - 1 && !(await names()).includes('먼저 두 칸'), '세트를 지운다');
      await f.click('[data-mv="set:' + (zi - 1) + ':-1"]'); const od = await f.evaluate(() => BASIS._t.CFG.sets.map(x => x.n)); is(od[zi - 2] === '암 집중', '순서를 바꾼다');
      for (let i = zi - 2; i > 0; i--) await f.click('[data-mv="set:' + i + ':-1"]');
      const q = await f.evaluate(() => { const T = BASIS._t, keep = { ...T.S }, sets = T.CFG.sets, bad = []; let n = 0, lost = 0, seed = 7; const rnd = m => (seed = seed * 48271 % 2147483647) % m, HT = T.CFG.sits.filter(x => x.g === '건강').map(x => x.id), all = T.CFG.lineup;
        for (let j = 0; j < 4000; j++) { const x = rnd(3) ? T.CFG.sits[rnd(T.CFG.sits.length)] : null, pin = {}; for (let i = 0; i < 6; i++) if (rnd(2)) pin[i] = all[i][rnd(all[i].length)];
          T.CFG.sets = [{ k: 'q', n: 'q', t: '', by: ['base', 'early', 'paid', 'few'][rnd(4)], cnt: rnd(6), ...(rnd(2) ? { bx: [...new Set([rnd(6), rnd(6), rnd(6)])].sort() } : {}), pin }];
          Object.assign(T.S, { set: 'q', sex: rnd(2) ? 'F' : 'M', jan: !!rnd(2), age: 19 + rnd(57), have: rnd(3) ? {} : { [rnd(6)]: 1 }, pick: {}, on: x ? { [x.id]: 1 } : {} }); T.setClear(); const m = T.CFG.sets[0], s = T.setOf('q'); n++; lost += s.lost.length;
          if (m.bx ? s.need.some(i => !m.bx.includes(i)) : m.cnt && s.need.length > m.cnt) bad.push('칸 밖'); if (s.need.some(i => T.S.have[i])) bad.push('있는 칸');
          s.need.forEach(i => { const id = s.p[i]; if (!T.PD[id] || T.no(id)) bad.push('못 듦 ' + id); if (pin[i] && id !== pin[i] && !s.lost.includes(i)) bad.push('말없이 바뀜'); if (x && HT.includes(x.id) && id !== T.rec(i).id && !(x.p[i] || []).some(c => c.id === id)) bad.push('건강 밖 ' + id); }); }
        T.CFG.sets = sets; Object.assign(T.S, keep); T.setClear(); return { n, lost, bad: [...new Set(bad)].slice(0, 5) }; });
      is(!q.bad.length && q.lost > 0, `아무렇게나 만든 세트 ${q.n}가지 — 못 드는 상품 · 건강 상황 밖 · 말없이 바뀐 상품 0 (못 들어 바꾸고 알린 칸 ${q.lost}) ` + q.bad);
      await f.click('[data-x=team]'); await p.waitForTimeout(200); const sv = await p.evaluate(() => CF.reco_basis), o = JSON.parse(sv); is(Object.keys(o).sort().join() === 'sets,stamp,v' && sv.length < 1500, `팀 저장에는 세트만 (${sv.length}자)`); await p.close();
      const m = await open('/app.html?member#' + encodeURIComponent(sv), 390, 844); await m.r.click('#vwB'); const mn = await m.f.$$eval('.st1', a => a.map(x => [x.querySelector('b').firstChild.data, x.getAttribute('aria-pressed')])); is(mn[0][0] === '암 집중' && mn[0][1] === 'true' && !mn.some(x => x[0] === '먼저 두 칸'), '팀원에게 고친 세트가 서고, 맨 위 세트가 처음에 골라져 있다'); is(await m.f.evaluate(() => document.documentElement.scrollWidth <= innerWidth), '폰에서 안 넘친다'); await m.p.close();
      const b = await open('/app.html?admin#' + encodeURIComponent(JSON.stringify({ v: 1, strict: 1, sets: [{ k: 'a b' }, null, { k: 'ok', n: '', by: 'constructor', cnt: 99, bx: ['x'], pin: { 0: '없는것' } }] }))); const y = await b.f.evaluate(() => BASIS._t.CFG.sets); is(y.length === 1 && y[0].n === '이름 없는 세트' && y[0].by === 'base' && !y[0].cnt && !Object.keys(y[0].pin).length, '엉뚱한 값은 걸러 낸다'); await b.p.close();
      const z = await open('/app.html?admin#' + encodeURIComponent(JSON.stringify({ v: 1, strict: 1 }))); is(await z.f.evaluate(() => BASIS._t.CFG.sets.length === 5 && BASIS._t.CFG.strict === 1), '예전에 저장한 기준에는 처음 세트 다섯 개가 그대로'); await z.p.close(); }
    console.log('\n[11] 시뮬레이션 금액도 고친다');
    { const { p, r, f } = await open('/app.html?admin'); await r.click('#vwB'); await f.evaluate(() => { BASIS._t.S.ret = 60; }); const F = (k, c) => '[data-f="am:' + c + ':' + k + '"]', put = async (k, c, v) => { await f.fill(F(k, c), v); await f.press(F(k, c), 'Tab'); };
      const run = (m, w, i, id) => f.evaluate(([m, w, i, id]) => { const T = BASIS._t, o = T.S.when; T.S.when = w; const x = T.run(T.SIM.find(y => y.k === m), () => id, [i]); T.S.when = o; return x.sum + '/' + x.q; }, [m, w, i, id]), msg = () => f.textContent('#esv');
      const picks = () => f.evaluate(() => { const T = BASIS._t; T.setClear(); return JSON.stringify(T.CFG.sets.map(m => T.setOf(m.k).p)); }), p0 = await picks();
      const ids = await f.evaluate(() => { const T = BASIS._t; return { a: T.setOf(T.S.set).p[0], b: T.setOf(T.S.set).p[1] }; });
      await f.click('[data-sim=stomach]'); await f.click('#ab'); is(await f.isVisible('#edit') && (await f.getAttribute('[data-et=amt]', 'aria-pressed')) === 'true', '「금액 고치기」 를 누르면 그 일의 금액이 바로 열린다');
      is(await f.evaluate(() => { const T = BASIS._t; return T.CFG.amt && !Object.keys(T.CFG.amt).length; }), '처음에는 고친 금액이 없다');
      const ka = 'stomach:0:' + ids.a; await put(ka, 1, '7,000만원'); is((await run('stomach', 'after', 0, ids.a)) === '7000/0' && /팀이 넣은 금액/.test(await f.textContent('#simB')) && (await f.inputValue(F(ka, 1))) === '7,000', '금액을 고치면 시뮬레이션이 바로 바뀌고 팀이 넣었다고 적는다');
      is((await run('stomach', 'd90', 0, ids.a)) === '0/0' && !(await f.$(F(ka, 2))), '암은 90일 안이 늘 0원 — 고치는 칸도 없다');
      await put(ka, 1, ''); is((await run('stomach', 'after', 0, ids.a)) === '0/1', '비우면 「설계서로 확인」');
      for (const v of ['오천', '-5', '9999999', '12.5']) await put(ka, 1, v); is((await run('stomach', 'after', 0, ids.a)) === '0/1' && /만원 단위 숫자/.test(await msg()), '엉뚱한 값은 안 받고 까닭을 적는다');
      await put(ka, 1, '100'); is(/앞 기간 금액이/.test(await msg()), '첫해가 더 크면 다시 보라고 적는다'); await f.click('[data-ar=stomach]'); is(await f.evaluate(() => !Object.keys(BASIS._t.CFG.amt).length), '이 일만 처음 금액으로 돌린다');
      await f.click('[data-asc=surg]'); await put('surg:3:kbs', 0, '300'); await put('surg:3:kbs', 1, '600'); is((await run('surg', 'd90', 3, 'kbs')) === '0/1' && (await run('surg', 'y1', 3, 'kbs')) === '300/0', '90일 안에 더 줄어드는 상품은 따로 넣기 전까지 「확인」'); await put('surg:3:kbs', 2, '60'); is((await run('surg', 'd90', 3, 'kbs')) === '60/0' && (await run('surg', 'after', 3, 'kbs')) === '600/0', '90일 안 금액도 넣는다');
      await f.click('[data-asc=care]'); await put('careh:2:mzc', 1, '8.5'); is((await run('care', 'after', 2, 'mzc')) === '255/0', '간병은 하루 금액에 30일을 곱한다 (8.5 → 255)');
      await f.evaluate(() => { BASIS._t.S.on.full = 1; }); is((await run('care', 'after', 2, 'mzc')) === '450/0', '하루 종일 금액은 따로'); await f.evaluate(() => { delete BASIS._t.S.on.full; });
      const all = await f.evaluate(() => { const T = BASIS._t; let n = 0, bad = 0; const K = [...document.querySelectorAll('[data-asc]')].map(x => x.dataset.asc); for (const k of K) { document.querySelector('[data-asc=' + k + ']').click(); const s = T.SIM.find(x => x.k === k); for (const i of s.at) for (const id of T.CFG.lineup[i]) { n++; if (!document.querySelector('[data-ak="' + (k === 'care' ? 'careh' : k) + ':' + i + ':' + id + '"]')) bad++; } } return { n, bad }; }); is(all.n > 20 && !all.bad, `쓰는 상품마다 고치는 칸이 있다 (${all.n}개)`);
      is((await picks()) === p0, '금액을 고쳐도 추천 상품은 안 바뀐다');
      await f.click('[data-x=team]'); await p.waitForTimeout(200); const sv = await p.evaluate(() => CF.reco_basis), o = JSON.parse(sv); is(Object.keys(o).sort().join() === 'amt,stamp,v' && Object.keys(o.amt).length === 2, `팀 저장에는 고친 금액만 (${sv.length}자)`); await p.close();
      const m = await open('/app.html?member#' + encodeURIComponent(sv), 390, 844); await m.r.click('#vwB'); is(await m.f.evaluate(() => BASIS._t.amtOf('careh', 2, 'mzc')[1] === 8.5 && BASIS._t.amtOf('surg', 3, 'kbs')[2] === 60 && document.getElementById('ab').hidden), '팀원은 고친 금액으로 보고, 고치는 단추는 없다'); await m.p.close();
      const g = await open('/app.html?admin#' + encodeURIComponent(JSON.stringify({ v: 1, amt: { 'surg:3:kbs': [1, 'x'], 'surg:3:없음': [1, 2], 'zz:0:mirae': [1, 2], 'stomach:0:mirae': [-1, 2], 'surg:9:kbs': [1, 2], 'surg:3:mzs': [10, 20] } })), 390, 844); is(await g.f.evaluate(() => Object.keys(BASIS._t.CFG.amt).join()) === 'surg:3:mzs', '저장된 엉뚱한 금액은 걸러 낸다');
      await g.r.click('#vwB'); await g.f.click('#ab'); let wide = 0; for (const k of ['stomach', 'breast', 'stent', 'surg', 'care']) { await g.f.click('[data-asc=' + k + ']'); if (await g.f.evaluate(() => document.documentElement.scrollWidth > innerWidth || [...document.querySelectorAll('.am input')].some(e => e.getBoundingClientRect().height < 44))) wide++; } is(!wide, '폰에서 안 넘치고 칸이 손가락만 하다'); await g.p.close(); }
    console.log('\n[13] 설계 기준을 정하고 고정한다');
    { const { p, r, f } = await open('/app.html?admin'); await r.click('#vwB'); const F = (i, k) => '[data-f="gv:' + i + ':' + k + '"]', put = async (i, k, v) => { await f.fill(F(i, k), v); await f.press(F(i, k), 'Tab'); }, card = () => f.textContent('#std'), std = () => f.evaluate(() => JSON.stringify(BASIS._t.CFG.std));
      is(/아직 정한 기준이 없어요/.test(await card()) && (await std()) === '{"all":{},"who":"","by":{}}', '처음에는 비어 있다 — 값을 지어내지 않는다');
      await f.click('[data-et=line]').catch(() => {}); await f.click('#sb'); is(await f.isVisible(F('all', 'c')) && await f.isDisabled('[data-gpin]'), '「기준 정하기」 를 누르면 바로 열리고, 바꾼 것이 없으면 고정이 꺼져 있다');
      await put('all', 'c', '5,000만원'); await put('all', 'p', '8'); await f.fill('[data-f="gw:0"]', '지점장님'); await f.press('[data-f="gw:0"]', 'Tab');
      is(/5,000만원 이상/.test(await card()) && /아직 고정 전/.test(await card()) && await f.isEnabled('[data-gpin]'), '넣으면 카드에 바로 서고 「아직 고정 전」 이라고 적는다');
      const was = await std(); for (const [k, v] of [['c', '오천'], ['c', '-3'], ['p', '0'], ['p', '101'], ['c', '99999999']]) await put('all', k, v); is((await std()) === was && (await f.inputValue(F('all', 'c'))) === '5,000', '엉뚱한 값은 안 받고 쓰던 값이 남는다');
      await f.click('[data-op=gfam]'); await put('fam', 'c', '7000'); await f.click('[data-op=gtight]'); await put('tight', 'p', '5'); const now = () => f.evaluate(() => BASIS._t.stdNow());
      is((await now()).c.v === 5000, '상황을 안 누르면 기본 값'); await f.click('[data-st=fam]'); const n1 = await now(); is(n1.c.v === 7000 && n1.p.v === 8 && /유방암 가족력/.test(await card()), '상황을 누르면 그 상황 값, 비운 칸은 기본 값'); await f.click('[data-st=fam]');
      await f.fill('#inc', '300'); await f.press('#inc', 'Tab'); is(/한 달 24만원까지/.test(await card()), '월 소득 300에 8% → 24만원');
      const fee = f.locator('#sheet [data-fee]').first(); await fee.fill('250000'); await fee.press('Tab'); is(/24만원을 넘었어요/.test(await f.textContent('#sheetB')) && /지점장님 확인/.test(await f.textContent('#sheetB')) && /팀 설계 기준/.test(await f.evaluate(() => BASIS._t.sheetText())), '설계한 보험료가 넘으면 근거서에 적는다');
      await f.click('[data-et=line]'); await f.click('[data-f="st:0"]'); await f.click('[data-et=std]'); is((await p.evaluate(() => SAVED.length)) === 0, '누르기 전에는 팀에 저장하지 않는다'); await f.click('[data-gpin]'); await p.waitForTimeout(200);
      const [n, v] = await p.evaluate(() => [SAVED, CF.reco_basis]), o = JSON.parse(v); is(n.join() === 'reco_basis' && o.std.all.c === 5000 && o.std.by.fam.c === 7000 && !('strict' in o), '고정하면 설계 기준만 팀에 가고, 다른 탭에서 고치던 것은 안 간다');
      is(/고정했어요/.test(await f.textContent('.gst')) && /전체 팀원에게 고정된/.test(await card()) && await f.isDisabled('[data-gpin]') && await f.evaluate(() => BASIS._t.CFG.strict) === 1, '고정 뒤에도 고치던 것은 내 화면에 남는다'); await p.close();
      for (const w of [1360, 390]) { const m = await open('/app.html?member#' + encodeURIComponent(v), w); await m.r.click('#vwB'); const t = await m.f.textContent('#std'); is(/5,000만원 이상/.test(t) && /8%까지/.test(t) && await m.f.evaluate(() => document.getElementById('sb').hidden && document.getElementById('edit').hidden && document.documentElement.scrollWidth <= innerWidth), '팀원 화면(' + w + ') — 같은 값이 서고 고치기는 없고 안 넘친다');
        await m.f.click('[data-st=tight]'); is(/5%까지/.test(await m.f.textContent('#std')), '팀원이 상황을 눌러도 상황별 값이 선다'); await m.p.close(); }
      const e = await open('/app.html?member'); await e.r.click('#vwB'); is(await e.f.evaluate(() => document.getElementById('std').hidden), '정한 것이 없으면 팀원에게는 안 보인다'); await e.p.close(); }
    console.log('\n[14] 진단비가 기준보다 모자라면 저절로 알린다');
    for (const w of [1360, 390]) { const { p, r, f } = await open('/app.html?member#' + encodeURIComponent(JSON.stringify({ v: 1, std: { all: { c: 5000, b: 2000, h: 2000 }, who: '지점장님', by: { fam: { c: 7000 } } } })), w);
      const row = k => f.textContent('[data-lk="' + k + '"] .lkr'), top = () => f.evaluate(() => { const e = document.getElementById('lkA'); return e.hidden ? '' : e.textContent; }), put = async (a, v) => { await f.fill(a, v); await f.press(a, 'Tab'); await p.waitForTimeout(120); }, bar = () => r.textContent('#bsGo'), sh = () => f.textContent('#sheetB .rd');
      const age = async v => { await r.evaluate(v => { const a = document.getElementById('age'); a.value = v; a.dispatchEvent(new Event('input', { bubbles: true })); }, v); await p.waitForTimeout(120); };
      const load = async L => { await r.evaluate(L => { document.getElementById('txt').value = L; document.getElementById('parse').click(); }, L); await p.waitForTimeout(150); };
      await r.click('#vwB'); is((await top()) === '' && /넣어 주세요/.test(await row('c')) && /필요해요: 암, 뇌, 심장/.test(await sh()) && !/모자라요/.test(await bar()), w + ' — 지금 보험을 모르면 모자란다고 하지 않고 물어본다');
      await load('암진단비 3,000만원\n뇌혈관질환진단비 1,000만원\n뇌졸중진단비 2,000만원');
      is(/암 2,000만원, 뇌 1,000만원, 심장 2,000만원/.test(await top()) && /지점장님 확인/.test(await top()), '보장분석을 읽으면 누르지 않아도 모자란 금액이 선다'); is(/뇌졸중이나 뇌출혈만 되는 2,000만원은 빼고/.test(await row('b')), '좁은 진단은 빼고 셌다고 적는다');
      is(/모자라요: 암 2,000만원/.test(await sh()) && !(await f.$('#sheetB .rd.ok')) && /모자라요: 암 2,000만원/.test(await bar()) && /확인: 진단비가/.test(await f.evaluate(() => BASIS._t.sheetText())), '근거서 · 복사한 글 · 보험추천 첫 화면이 같은 말을 한다');
      await put('[data-nw=c]', '1,500만원'); is(/500만원 모자라요$/.test(await row('c')) && /암 500만원/.test(await bar()), '새로 설계한 금액을 더해 다시 센다'); await put('[data-nw=c]', '2000'); is(/채웠어요/.test(await row('c')) && !/암/.test((await top()).split('뇌')[0].split(':')[1]), '기준과 똑같으면 채운 것'); await put('[data-nw=c]', '-5'); is((await f.inputValue('[data-nw=c]')) === '2,000' && /숫자로/.test(await f.textContent('#lkE')), '엉뚱한 값은 안 받는다');
      await f.click('[data-st=fam]'); is(/2,000만원 모자라요/.test(await row('c')), '상황별 기준이 서면 그 기준으로'); await f.click('[data-st=fam]');
      await put('[data-cv=b]', '2000'); is((await r.evaluate(() => APEX_RECO.S.edit.brain)) === 2000 && /채웠어요/.test(await row('b')), '여기서 고친 지금 금액은 설계사 보기 칸과 한 값'); await put('[data-nw=h]', '2500'); is((await top()) === '' && !/모자라요/.test(await sh()) && !/모자라요/.test(await bar()), '다 채우면 알림이 사라진다');
      is(await f.evaluate(() => document.documentElement.scrollWidth <= innerWidth), '옆으로 안 넘친다'); await age('55'); is(await f.evaluate(() => !Object.keys(BASIS._t.S.nw).length), '나이가 바뀌면(다른 고객) 새로 적은 금액을 비운다');
      await put('[data-nw=h]', '2500'); await load('암진단비 5,000만원'); is(await f.evaluate(() => !Object.keys(BASIS._t.S.nw).length) && /채웠어요/.test(await row('c')) && /2,000만원 모자라요/.test(await row('h')), '다른 보장분석을 읽어도 비운다'); await p.close(); }
    { const { p, r, f } = await open('/insight-reco.html?from=ba&age=45&sex=F&gap=cdiag:3000'); await f.evaluate(() => { const T = BASIS._t; T.CFG.std.all.c = 5000; }); await r.evaluate(() => APEX_RECO.render()); await p.waitForTimeout(150); is(await f.evaluate(() => BASIS._t.lack()[0].st) === 'ask', '뺀 만큼 추천에서는 뺀 금액을 지금 보험으로 치지 않는다'); await f.evaluate(() => { const e = document.querySelector('[data-cv=c]'); e.value = '4000'; e.dispatchEvent(new Event('change', { bubbles: true })); }); is(await f.evaluate(() => BASIS._t.lack()[0].g) === 1000 && await r.evaluate(() => APEX_RECO.S.edit.cdiag == null), '적은 금액이 뺀 만큼 칸에 섞이지 않는다'); await p.close(); }
    console.log('\n[15] 들어가는 길 — 첫 화면에서 바로 열고, 목표는 팀 기준과 한 값');
    { const V = std => '#' + encodeURIComponent(JSON.stringify({ v: 1, std })), T = { all: { c: 5000, b: 1500 }, who: '', by: { fam: { c: 7000 } } };
      for (const w of [1360, 390]) for (const who of ['admin', 'member']) { const { p, r, f } = await open('/app.html?' + who + V(T), w), t = who + ' ' + w + ' — ';
        const cov = () => r.textContent('#cov'); is(/팀 기준 5,000만/.test(await cov()) && /팀 기준 1,500만/.test(await cov()) && !/8,000만/.test(await cov()) && /심장.*?목표 2,000만/.test(await cov()), t + '정한 칸은 팀 기준, 안 정한 칸(심장)은 예전 목표');
        is(/암 · 뇌 진단비 목표는 팀 설계 기준/.test(await r.textContent('#tgtSay')) && /암 5,000만원/.test(await r.textContent('#stdGo')), t + '첫 화면 맨 위에 기준이 선다');
        await r.click('#stdGo button'); await p.waitForTimeout(250);
        const at = await r.evaluate(id => { const g = document.getElementById('bsFrame'), e = g.contentDocument.getElementById(id); return e.hidden ? -1 : g.getBoundingClientRect().top + e.getBoundingClientRect().top; }, who === 'admin' ? 'edit' : 'std');
        is(at > 40 && at < 260, t + '단추 한 번에 ' + (who === 'admin' ? '고치는 칸' : '기준 카드') + '이 눈앞에 선다 ' + Math.round(at)); is(who === 'admin' ? await f.isVisible('[data-f="gv:all:c"]') : await f.evaluate(() => document.getElementById('edit').hidden), t + (who === 'admin' ? '바로 적을 수 있다' : '고치기는 안 열린다'));
        await f.click('[data-st=fam]'); await p.waitForTimeout(120); is(/팀 기준 7,000만/.test(await cov()), t + '상황을 누르면 그 상황 기준으로');
        if (who === 'admin') { await f.fill('[data-f="gv:all:h"]', '3000'); await f.press('[data-f="gv:all:h"]', 'Tab'); await p.waitForTimeout(150); is(/팀 기준 3,000만/.test(await cov()) && /고정 전/.test(await r.textContent('#stdGo')), t + '적는 대로 목표가 따라오고 고정 전이라고 적는다'); }
        const fam = await r.evaluate(() => { const A = APEX_RECO; A.S.role = 'kid'; A.render(); const kid = document.getElementById('cov').textContent + document.getElementById('stdGo').hidden; A.S.role = 'sp1'; A.render(); return [kid, document.getElementById('cov').textContent, document.documentElement.scrollWidth <= innerWidth]; });
        is(!/팀 기준/.test(fam[0]) && /true$/.test(fam[0]) && /팀 기준/.test(fam[1]) && fam[2], t + '자녀에게는 안 쓰고 배우자에게는 쓴다 · 옆으로 안 넘친다'); await p.close(); }
      const a = await open('/app.html?admin'); is(/목표 8,000만/.test(await a.r.textContent('#cov')) && !/팀 기준/.test(await a.r.textContent('#cov')) && /아직 정한 기준이 없어요/.test(await a.r.textContent('#stdGo')), '정한 것이 없으면 목표는 예전 그대로'); await a.p.close();
      const m = await open('/app.html?member'); is(await m.r.evaluate(() => document.getElementById('stdGo').hidden), '정한 것이 없으면 팀원에게는 안 보인다'); await m.p.close(); }
    console.log('\n[12] 비어 있던 금액은 약관에서');
    { const { p, r, f } = await open('/app.html?admin', 390, 844); await r.click('#vwB'); await f.evaluate(() => { BASIS._t.S.ret = 60; });
      const run = (m, i, id) => f.evaluate(([m, i, id]) => { const T = BASIS._t, o = T.S.when, z = {}; for (const w of ['d90', 'y1', 'after']) { T.S.when = w; const l = T.run(T.SIM.find(y => y.k === m), () => id, [i]).L[0]; z[w] = [l.v, l.tg]; } T.S.when = o; return z; }, [m, i, id]);
      const V = z => [z.d90[0], z.y1[0], z.after[0]].join();
      const want = { 'surg:3:mzs': '1250,1250,1250', 'breast:1:kb05': '0,5000,5000', 'stent:1:kb05': '300,1500,3000', 'stent:1:kb51': '100,500,1000', 'stomach:1:nh1040': '0,2000,2000', 'stent:1:nh1040': '2000,2000,2000', 'breast:1:hww': '0,,5000', 'stent:5:dbh': '200,2000,4000', 'care:2:mzc': '225,225,225' }, off = [];
      for (const k in want) { const [m, i, id] = k.split(':'), g = V(await run(m, +i, id)); if (g !== want[k]) off.push(k + '=' + g); } is(!off.length, '찾은 금액 = 예시 가입금액 × 약관 비율 ' + off);
      const e = []; for (const [m, i, id] of [['surg', 3, 'hws'], ['surg', 3, 'kbs'], ['breast', 1, 'nh5'], ['stent', 1, 'hww']]) { const z = await run(m, i, id); if (V(z) !== (m === 'breast' ? '0,,' : ',,') || !z.after[1]) e.push(id); } is(!e.length, '약관에 금액이 없는 것은 지어내지 않고 까닭을 적는다 ' + e);
      is(/예시 1천만원/.test((await run('stomach', 1, 'kb51')).y1[1]) && /180일/.test((await run('stent', 1, 'kb05')).y1[1]) && !(await run('stent', 1, 'kb05')).after[1], '예시 기준과 180일 조건을 그때만 적는다');
      await f.click('#ab'); await f.click('[data-asc=surg]'); is(/p\.649/.test(await f.textContent('[data-ak="surg:3:mzs"]')) && await f.evaluate(() => document.documentElement.scrollWidth <= innerWidth), '고치는 칸 밑에 약관 쪽수가 서고 폰에서 안 넘친다');
      await f.fill('[data-f="am:1:surg:3:mzs"]', '1500'); await f.press('[data-f="am:1:surg:3:mzs"]', 'Tab'); is((await run('surg', 3, 'mzs')).after.join() === '1500,', '팀이 넣은 금액이 먼저다'); await p.close(); }
    is(!errs.length, '화면 오류 0' + (errs.length ? ' — ' + errs.slice(0, 3).join(' / ') : ''));
  } catch (e) { is(false, e.message.slice(0, 400)); }
  await br.close(); srv.close(); console.log(bad ? `\n✗ ${bad}가지` : '\n✓ 다 맞습니다'); process.exit(bad ? 1 : 0); });
