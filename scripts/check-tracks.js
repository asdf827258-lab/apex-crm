#!/usr/bin/env node
/* ══════════════════════════════════════════════════════════════════
   check-tracks — 상담 덱 일곱 트랙이 설득하는 순서로 서고, 지어내지 않나 (판 X658)
   사장님 말씀 2026-12-01 「주택자금 / 투자 / 배당주 / 해주고 발표덱 전부 재구성해줘
   상담자료로 어필이 안되 이정도로는」

   보는 것 (app/재무설계/apex-tracks.js · app/재무설계/상담덱.html)
     [1] 트랙 열셋(소개 · 보장 다섯 — 암 · 뇌혈관 · 심장 · 간병 · 실비 — · 재무 일곱, 판 X660) · 트랙마다 다섯 장이
         ① 질문 → ② 현실 → ③ 원리 → ④ 고객님 숫자 → ⑤ 해답 순서인가
     [2] ② 현실 장마다 출처가 있고, 「확인 중」 빈자리가 화면에 안 남았나
     [3] 통계마다 그 근처에 출처 기관이 적혀 있나 · 기준이 다른 PIR 둘을 섞지 않았나
     [4] 세율 · 한도 숫자를 적지 않았나 (2번)
     [5] (계산) 고객 숫자가 비면 ④ 장이 셈하지 않고 「칸을 채우면」 이라고 말하나 (1번) ·
         숫자가 있으면 NaN · undefined 없이 서나 · 주택 장이 남은 대출을 빼고 「더 빌릴 돈」 을 말하나
     [6] (브라우저) 가로 여섯 크기 · 서른여섯 화면이 한 화면 안 · 폰은 옆으로 안 샘 · 안 터짐
     [7] (브라우저) 주소로 받은 고객 숫자가 장에 그대로 서고, 없으면 「예시 고객」 띠가 선다 ·
         가정 칸을 바꾸면 그 장이 다시 셈한다 · 원본 덱으로 가는 길이 트랙을 달고 선다
     [8] (판 X661) 예순다섯 장마다 화법 노트 세 줄(먼저 물어보기 · 한마디 · 조심할 말)이 있고 물어보기는 「?」 로 끝나나 ·
         노트에 세율 · 한도 숫자가 없나 · 화법서 장을 가리키나
     [9] (브라우저) 발표자 보기 — 다음 장 미리보기가 정말 다음 장이고, 두 창이 서로 따라 넘어가나
    [10] (판 X662) 카톡 카드 — 트랙마다 점검 질문 둘(「?」 로 끝남) · <b>숫자 · 답을 안 적음</b>(만나서 드림) ·
         이름을 안 적음(3번) · 세로 360×640 안에 섬 · 이미지 도구(html2canvas)는 누를 때만 부름(7번)
    [11] (판 X663) 트랙 수업 — 트랙마다 거절 셋 · 퀴즈 둘 · 정답 번호가 보기 안에 있나 · 대답에 숫자 · 단정 ·
         절판 말이 없나 · (브라우저) 수업 화면이 서고 「보기」 로 화법 노트가 펴지고 퀴즈가 채점되나
   ⚠ 파일만 엽니다 — 바깥(글꼴 포함)을 막고 잽니다. 글꼴이 안 와도 한 화면에 서야 합니다.
   ══════════════════════════════════════════════════════════════════ */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = process.cwd(), TF = path.join(ROOT, 'app', '재무설계', 'apex-tracks.js'), DF = path.join(ROOT, 'app', '재무설계', '상담덱.html');
const tf = fs.readFileSync(TF, 'utf8'), df = fs.readFileSync(DF, 'utf8');
const bad = []; const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad.push(m); };
const sb = { window: {}, document: { getElementById: () => null, createElement: () => ({}), head: { appendChild(){} } }, console };
vm.createContext(sb); vm.runInContext(tf, sb);
const A = sb.window.APEX_TRACKS;

console.log('[1] 일곱 트랙 · 다섯 장 순서');
is(!!A && A.ORDER.join(',') === 'me,ca,br,hr,cr,sb,w,h,t,v,d,e,c', '트랙 순서(소개 → 보장 다섯 → 재무 일곱) — ' + (A ? A.ORDER.join(' · ') : '없음'));
is(A.GROUPS && A.GROUPS.join(',') === '소개,보장,재무' && A.ORDER.every(k => A.GROUPS.includes(A.T[k].g)), '트랙마다 묶음(소개 · 보장 · 재무)이 있다');
const want = 'hook,fact,why,you,act';
const wrong = A.ORDER.filter(k => A.T[k].s.map(x => x.k).join(',') !== want);
is(wrong.length === 0, '트랙마다 ① 질문 → ② 현실 → ③ 원리 → ④ 고객님 숫자 → ⑤ 해답' + (wrong.length ? ' — 어긋남: ' + wrong.join(',') : ''));
is(A.ORDER.every(k => A.T[k].hook && A.T[k].why && A.T[k].n), '트랙마다 고객이 하는 말(hook) · 고른 까닭(why)이 있다');

console.log('[2] ② 현실 장 — 출처 · 빈자리');
for (const k of A.ORDER) {
  const i = A.T[k].s.findIndex(x => x.k === 'fact'), html = A.body(k, i, {}), src = A.srcOf(k, i);
  is(src.length > 20 && /출처|근거/.test(src), `${A.T[k].n} — 출처가 있다`);
  is(!/at-pending/.test(html), `${A.T[k].n} — 「확인 전」 빈자리가 화면에 안 남았다`);
}

console.log('[3] 통계마다 출처 · PIR 섞지 않기');
const STATS = [['76.5%', '통계청'], ['57.8%', 'IMF COFER'], ['60.4만원', '사교육비 조사'], ['11.7배', '주거실태조사'], ['8.0년', '주거실태조사'], ['4.98%', '한국은행'],
  ['16억 4,198만원', 'KB부동산'], ['연 11.5%', 'Fidelity'], ['39.5%', '자금순환'], ['268조원', '예탁결제원'], ['2.63%', '한국거래소'], ['35.1조원', '한국거래소'], ['16년 연속', 'S&P Dow Jones'],
  ['10.3조원', '금융위원회'], ['44.6%', '국가암등록통계'], ['73.7%', '국가암등록통계'], ['11만 3,098건', '질병관리청'], ['25.3%', '질병관리청'], ['3만 4,768건', '질병관리청'], ['16.1%', '질병관리청'],
  ['123만 명', '국민건강보험공단'], ['약 97만 명', '보건복지부'], ['약 4천만 명', '금융위원회'], ['57.1%', '금융감독원']];
for (const [v, w] of STATS) { const i = tf.indexOf(v); is(i >= 0 && tf.slice(i, i + 2600).includes(w), `${v} — 출처 「${w}」`); }
is(!(tf.includes('10.2배') && tf.includes('11.7배')), '기준이 다른 PIR(KB 10.2배 · 국토부 11.7배)을 한 자리에 섞지 않았다');
is(!/실손[^\n]{0,40}가입자[^\n]{0,20}3,622만|3,622만[^\n]{0,10}명/.test(tf), '실손 「계약 3,622만 건」 을 「가입자」 로 바꿔 쓰지 않았다');
is(!/간병인 하루 일당|19\.8%/.test(tf.replace(/\/\*[\s\S]*?\*\//g, '')), '출처끼리 다른 수치(간병 일당 · 뇌졸중 치명률)를 화면에 안 썼다');

console.log('[4] 세율 · 한도 숫자 없음 (2번)');
const tfCode = tf.replace(/\/\*[\s\S]*?\*\//g, '');   /* 주석(「세율 숫자를 안 적습니다(2번)」 같은 설명)은 빼고 잽니다 — 헛것 금지(8번) */
const tax = tfCode.match(/세율[^<'`]{0,12}\d|\d+(\.\d+)?%의 세율|비과세 한도[^<'`]{0,8}\d|공제[^<'`]{0,6}\d+만원/g) || [];
is(tax.length === 0, '세율 · 비과세 한도 · 공제액 숫자를 안 적었다' + (tax.length ? ' — ' + tax.join(' / ') : ''));

console.log('[5] 고객 숫자로 셈 — 비면 「칸을 채우면」');
for (const k of ['w', 'h', 't', 'e', 'ca', 'br', 'hr', 'cr']) { const i = A.T[k].s.findIndex(x => x.k === 'you'); is(/at-need/.test(A.body(k, i, {})), `${A.T[k].n} ④ — 숫자가 비면 셈하지 않는다`); }
/* 보장 ④ 의 12개월은 공식 기준이 아니라고 밝히나 · 보장 ⑤ 마다 「심사 결과에 따릅니다」 */
for (const k of ['ca', 'hr']) { const i = A.T[k].s.findIndex(x => x.k === 'you'); is(/APEX 상담 기준/.test(A.body(k, i, { spend:300, dxC:3000, dxH:1000 })), `${A.T[k].n} ④ — 12개월이 APEX 상담 기준이라고 밝힌다`); }
for (const k of ['ca', 'br', 'hr', 'cr', 'sb']) { const i = A.T[k].s.findIndex(x => x.k === 'act'); is(/심사 결과에 따릅니다/.test(A.body(k, i, {})), `${A.T[k].n} ⑤ — 「심사 결과에 따릅니다」`); }
const CTX = { age:45, rage:60, income:500, spend:300, loanPay:80, insPay:40, debt:15000, goal:250, nps:90, pacc:6000, kid:10, life:10000, pen:29, inv:15, dxC:3000, dxB:1000, dxH:1000, silson:'2세대' };
const broken = [];
for (const k of A.ORDER) A.T[k].s.forEach((x, i) => { const h = A.body(k, i, CTX); if (/NaN|undefined|Infinity/.test(h.replace(/<[^>]+>/g, ''))) broken.push(k + (i + 1)); });
is(broken.length === 0, '예순다섯 장 어디에도 NaN · undefined 가 없다' + (broken.length ? ' — ' + broken.join(',') : ''));
const hy = A.body('h', 3, CTX).replace(/<[^>]+>/g, '');
is(/총액/.test(hy) && /더 빌릴 수 있는 돈/.test(hy), '주택 ④ — 남은 대출을 빼고 「더 빌릴 수 있는 돈」 을 말한다 (총액과 섞지 않기)');
const hy2 = A.body('h', 3, Object.assign({}, CTX, { debt: 45000 })).replace(/<[^>]+>/g, '');
is(/이미 그보다 많아요/.test(hy2) && !/약 0만원/.test(hy2), '주택 ④ — 남은 대출이 감당할 총액보다 많으면 「0만원」 대신 그렇다고 말한다');
is(/끝나는 해를 셀 수 없어요/.test(hy2), '주택 ④ — 지금 갚는 돈이 이자에도 못 미치면 끝나는 해를 지어내지 않는다');

console.log('[8] 화법 노트');
const noNote = [], noQ = [];
for (const k of A.ORDER) for (let i = 0; i < 5; i++) { const n = A.note(k, i); if (!n || !n.ask || !n.say || !n.warn) noNote.push(k + (i + 1)); else if (!/[?？]\s*$/.test(n.ask)) noQ.push(k + (i + 1)); }
is(noNote.length === 0, '예순다섯 장마다 노트 세 줄' + (noNote.length ? ' — 빠짐: ' + noNote.join(',') : ''));
is(noQ.length === 0, '「먼저 물어보기」 가 질문(?)으로 끝난다 — 단정하지 않고 묻기' + (noQ.length ? ' — ' + noQ.join(',') : ''));
const notesTxt = JSON.stringify(A.NOTES);
is(!/세율[^"]{0,8}\d|\d+%의 세율|한도[^"]{0,6}\d+만원/.test(notesTxt), '노트에 세율 · 한도 숫자가 없다 (2번)');
is(A.ORDER.every(k => A.NOTES[k] && A.NOTES[k].book), '트랙마다 실전 화법서의 장(또는 「없음」)을 가리킨다');

console.log('[10] 카톡 카드 (정적)');
const badCard = A.ORDER.filter(k => { const c = A.card(k); return !c || c.pts.length !== 2 || !c.pts.every(p => /[?？]$/.test(p)) || /\d/.test(c.pts.join('') + c.hook); });
is(badCard.length === 0, '카드마다 질문 둘 · 「?」 로 끝남 · 숫자(답) 없음' + (badCard.length ? ' — ' + badCard.join(',') : ''));
is(!/<script[^>]+html2canvas/.test(df), '상담 덱이 열 때 이미지 도구를 안 부른다 — 누를 때만');

console.log('[11] 트랙 수업 (정적)');
const badL = A.ORDER.filter(k => { const L = A.LESSONS[k]; return !L || L.obj.length !== 3 || L.quiz.length !== 2 || L.quiz.some(q => !(q[2] >= 0 && q[2] < q[1].length) || !q[3]); });
is(badL.length === 0, '트랙마다 거절 셋 · 퀴즈 둘 · 정답이 보기 안' + (badL.length ? ' — ' + badL.join(',') : ''));
const ansTxt = A.ORDER.map(k => A.LESSONS[k].obj.map(o => o[1]).join(' ')).join(' ');
/* 「15분이면 돼요」 는 만남 길이 약속이지 금액 · 수익이 아니라 뺍니다 — 헛것 금지(8번) */
is(!/\d/.test(ansTxt.replace(/15분/g, '')), '거절 대답에 금액 · 수익 · 한도 숫자를 안 적었다');
is(!/무조건|반드시 오릅|확정 수익|지금 안 하면|원금 보장/.test(ansTxt), '거절 대답에 단정 · 절판 말이 없다');

(async () => {
  let chromium; try { ({ chromium } = require('playwright')); } catch (e) { is(false, 'playwright 가 없습니다'); return done(); }
  const b = await chromium.launch(); const errs = [];
  console.log('[6] 가로 여섯 크기 · 폰 — 서른여섯 화면');
  for (const [W, H] of [[1024, 768], [1280, 720], [1280, 800], [1366, 768], [1920, 1080], [390, 844]]) {
    const p = await b.newPage({ viewport: { width: W, height: H } }); p.on('pageerror', e => errs.push(e.message));
    await p.route('**://**', r => /^file:/.test(r.request().url()) ? r.continue() : r.abort());
    await p.goto('file://' + DF); await p.waitForTimeout(400);
    const over = [];
    for (const k of A.ORDER) for (let i = 0; i < 5; i++) {
      await p.evaluate(([k, i]) => open_(k, i), [k, i]); await p.waitForTimeout(40);
      const m = await p.evaluate(() => ({ sh: document.documentElement.scrollHeight, sw: document.documentElement.scrollWidth }));
      if (m.sw > W + 1 || (W > 900 && m.sh > H + 1)) over.push(`${k}${i + 1} ${m.sw}×${m.sh}`);
    }
    is(over.length === 0, `${W}×${H} — ${W > 900 ? '서른다섯 장이 한 화면' : '옆으로 안 샌다'}` + (over.length ? ' — ' + over.slice(0, 6).join(' · ') : ''));
    await p.close();
  }
  console.log('[7] 고객 숫자 · 가정 칸 · 원본 덱 길');
  const p = await b.newPage({ viewport: { width: 1600, height: 900 } }); p.on('pageerror', e => errs.push(e.message));
  await p.route('**://**', r => /^file:/.test(r.request().url()) ? r.continue() : r.abort());
  await p.goto('file://' + DF); await p.waitForTimeout(300);
  is(await p.evaluate(() => document.getElementById('sample').classList.contains('on')), '숫자 없이 열면 「예시 고객」 띠가 선다');
  await p.goto('file://' + DF + '?track=w&i=3&age=40&rage=65&goal=320&nps=70&pacc=0&pen=40'); await p.waitForTimeout(300);
  const g = await p.evaluate(() => ({ s: document.getElementById('sample').classList.contains('on'), t: document.querySelector('.sl .R').innerText }));
  is(!g.s && /목표 320/.test(g.t), '주소로 받은 숫자(목표 320)가 장에 서고 「예시」 띠는 안 선다');
  const before = await p.evaluate(() => document.querySelector('.sl .R .at-say').innerText);
  await p.evaluate(() => { const i = document.querySelector('[data-knob="r"]'); i.value = '5'; i.dispatchEvent(new Event('change', { bubbles: true })); }); await p.waitForTimeout(200);
  const after = await p.evaluate(() => document.querySelector('.sl .R .at-say').innerText);
  is(before !== after, '가정 칸(수익률)을 바꾸면 그 장이 다시 셈한다');
  await p.evaluate(() => open_('d', 4)); await p.waitForTimeout(100);
  const link = await p.evaluate(() => { const a = document.querySelector('a.more'); return a ? a.getAttribute('href') : ''; });
  is(/통합상담_APEX\.html\?track=d/.test(link), '원본 덱으로 가는 길이 트랙을 달고 선다 — ' + (link || '없음').slice(0, 60));
  console.log('[9] 발표자 보기');
  const ctx2 = await b.newContext(); const pa = await ctx2.newPage(), pp = await ctx2.newPage();
  for (const x of [pa, pp]) { x.on('pageerror', e => errs.push(e.message)); await x.route('**://**', r => /^file:/.test(r.request().url()) ? r.continue() : r.abort()); }
  await pa.setViewportSize({ width: 1600, height: 900 }); await pp.setViewportSize({ width: 1280, height: 800 });
  await pa.goto('file://' + DF); await pp.goto('file://' + DF + '?presenter=1'); await pa.waitForTimeout(400);
  await pa.evaluate(() => open_('ca', 4)); await pa.waitForTimeout(400);
  const pr = await pp.evaluate(() => ({ at: S.trk + S.i, lab: (document.querySelectorAll('.pr-lab')[1] || {}).textContent || '', note: !!document.querySelector('.pr-note b'), prev: !!document.querySelector('.pv-box.sm .pv .sl') }));
  is(pr.at === 'ca4', '관객 화면에서 넘기면 발표자 보기가 따라온다 — ' + pr.at);
  is(/뇌혈관/.test(pr.lab) && /질문/.test(pr.lab) && pr.prev, '트랙 끝 장의 「다음」 미리보기는 다음 트랙 ① — ' + pr.lab.trim());
  is(pr.note, '발표자 보기에 화법 노트가 선다');
  await pp.click('#next'); await pa.waitForTimeout(400);
  is(await pa.evaluate(() => S.trk + S.i) === 'br0', '발표자 보기에서 넘기면 관객 화면이 따라온다');
  is(await pa.evaluate(() => !document.querySelector('.pr-note')), '관객 화면에는 화법 노트가 안 나온다');
  await ctx2.close();
  console.log('[10] 카톡 카드 (브라우저)');
  const pc = await b.newPage({ viewport: { width: 390, height: 844 } }); pc.on('pageerror', e => errs.push(e.message));
  await pc.route('**://**', r => /^file:/.test(r.request().url()) ? r.continue() : r.abort());
  await pc.goto('file://' + DF + '?track=ca&dxC=3000&spend=300'); await pc.waitForTimeout(300);
  const over = [];
  for (const k of A.ORDER) { await pc.evaluate(k => { open_(k, 0); openCard(); }, k); await pc.waitForTimeout(30);
    const o = await pc.evaluate(() => { const c = document.getElementById('kcCard'); return { sh: c.scrollHeight, h: c.clientHeight, w: c.clientWidth, t: c.innerText }; });
    if (o.sh > o.h + 1 || o.w !== 360 || o.h !== 640) over.push(k); if (/홍|○/.test(o.t)) over.push(k + '(이름)'); }
  is(over.length === 0, '열세 장 모두 세로 360×640 안에 서고 이름이 없다' + (over.length ? ' — ' + over.join(',') : ''));
  is(await pc.evaluate(() => !window.html2canvas), '카드를 열기만 해서는 이미지 도구를 안 불렀다');
  await pc.close();
  console.log('[11] 트랙 수업 (브라우저)');
  const pl = await b.newPage({ viewport: { width: 1280, height: 800 } }); pl.on('pageerror', e => errs.push(e.message));
  await pl.route('**://**', r => /^file:/.test(r.request().url()) ? r.continue() : r.abort());
  await pl.goto('file://' + DF); await pl.waitForTimeout(300);
  await pl.evaluate(() => { open_('hr', 2); openLesson(); }); await pl.waitForTimeout(100);
  const L1 = await pl.evaluate(() => ({ items: document.querySelectorAll('#lsOv .ls-item').length, hidden: [...document.querySelectorAll('#lsOv .ls-a')].every(x => x.hidden) }));
  is(L1.items === 10 && L1.hidden, `수업 화면 — 롤플레이 다섯 · 거절 셋 · 퀴즈 둘(${L1.items}칸) · 처음엔 답이 접혀 있다`);
  await pl.click('#lsOv .ls-rev'); 
  is(await pl.evaluate(() => !document.querySelector('#lsOv .ls-a').hidden && /🗣/.test(document.querySelector('#lsOv .ls-a').innerText)), '「보기」 를 누르면 그 장의 화법 노트가 펴진다');
  await pl.click('#lsOv [data-qi="0"] .ls-opts button >> nth=0'); await pl.click('#lsOv [data-qi="1"] .ls-opts button >> nth=0');
  is(/퀴즈 1 \/ 2 맞힘/.test(await pl.evaluate(() => document.getElementById('lsScore').textContent)), '퀴즈가 채점된다(하나 틀리면 1 / 2)');
  await pl.close();
  /* [12] 판 X664 — 사장님 말씀 「재무설계 계산기에서 보험은 전부 빼버려」. 계산기에서 여는 덱은 grp=재무 로 재무 일곱 트랙만 */
  console.log('[12] 묶음 하나만 열기 (grp=재무)');
  const pg = await b.newPage({ viewport: { width: 1280, height: 800 } }); pg.on('pageerror', e => errs.push(e.message));
  await pg.route('**://**', r => /^file:/.test(r.request().url()) ? r.continue() : r.abort());
  await pg.goto('file://' + DF + '?grp=' + encodeURIComponent('재무') + '&track=ca&income=500'); await pg.waitForTimeout(300);
  const G = await pg.evaluate(() => ({ tabs: [...document.querySelectorAll('#tabs .tab')].map(x => x.textContent), trk: S.trk, grps: [...document.querySelectorAll('.grp h3')].map(x => x.textContent), sample: document.getElementById('sample').classList.contains('on') }));
  const fin7 = A.ORDER.filter(k => A.T[k].g === '재무').map(k => A.T[k].n);
  is(G.tabs.join('|') === fin7.join('|') && G.trk === null && G.grps.join() === '재무', `재무 일곱 트랙만 서고 보장 트랙(track=ca)은 안 열린다 — ${G.tabs.length}개 · ${G.grps.join()}`);
  await pg.evaluate(() => open_('c', 4)); await pg.evaluate(() => step(1));
  is(await pg.evaluate(() => S.trk) === null, '재무 마지막 트랙 끝에서 「다음」 은 보장으로 넘어가지 않고 고르기로 돌아간다');
  await pg.evaluate(() => open_('w', 0));
  is(await pg.evaluate(() => !/보험의 보장/.test(document.querySelector('.sl .foot').textContent)), '재무 장의 바닥 글에 보험 문구가 없다');
  await pg.close();
  is(errs.length === 0, '안 터졌다' + (errs.length ? ' — ' + errs[0] : ''));
  await b.close(); done();
})().catch(e => { console.error(e); process.exit(1); });
function done(){
  if (bad.length) { console.error(`\n✗ check-tracks — 고칠 자리 ${bad.length}곳`); process.exit(1); }
  console.log('\n✓ check-tracks — 열세 트랙 × 다섯 장이 출처 · 고객 숫자 · 화법 노트와 함께 서고, 발표자 보기와 카톡 카드까지 섭니다');
}
