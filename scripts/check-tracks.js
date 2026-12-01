#!/usr/bin/env node
/* ══════════════════════════════════════════════════════════════════
   check-tracks — 상담 덱 일곱 트랙이 설득하는 순서로 서고, 지어내지 않나 (판 X658)
   사장님 말씀 2026-12-01 「주택자금 / 투자 / 배당주 / 해주고 발표덱 전부 재구성해줘
   상담자료로 어필이 안되 이정도로는」

   보는 것 (app/재무설계/apex-tracks.js · app/재무설계/상담덱.html)
     [1] 트랙 일곱(연금 · 주택자금 · 투자 · 배당주 · 달러 · 교육 · 쿠폰) · 트랙마다 다섯 장이
         ① 질문 → ② 현실 → ③ 원리 → ④ 고객님 숫자 → ⑤ 해답 순서인가
     [2] ② 현실 장마다 출처가 있고, 「확인 중」 빈자리가 화면에 안 남았나
     [3] 통계마다 그 근처에 출처 기관이 적혀 있나 · 기준이 다른 PIR 둘을 섞지 않았나
     [4] 세율 · 한도 숫자를 적지 않았나 (2번)
     [5] (계산) 고객 숫자가 비면 ④ 장이 셈하지 않고 「칸을 채우면」 이라고 말하나 (1번) ·
         숫자가 있으면 NaN · undefined 없이 서나 · 주택 장이 남은 대출을 빼고 「더 빌릴 돈」 을 말하나
     [6] (브라우저) 가로 여섯 크기 · 서른여섯 화면이 한 화면 안 · 폰은 옆으로 안 샘 · 안 터짐
     [7] (브라우저) 주소로 받은 고객 숫자가 장에 그대로 서고, 없으면 「예시 고객」 띠가 선다 ·
         가정 칸을 바꾸면 그 장이 다시 셈한다 · 원본 덱으로 가는 길이 트랙을 달고 선다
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
is(!!A && A.ORDER.join(',') === 'w,h,t,v,d,e,c', '트랙 순서 — ' + (A ? A.ORDER.join(' · ') : '없음'));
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
  ['16억 4,198만원', 'KB부동산'], ['연 11.5%', 'Fidelity'], ['39.5%', '자금순환'], ['268조원', '예탁결제원'], ['2.63%', '한국거래소'], ['35.1조원', '한국거래소'], ['16년 연속', 'S&P Dow Jones']];
for (const [v, w] of STATS) { const i = tf.indexOf(v); is(i >= 0 && tf.slice(i, i + 2600).includes(w), `${v} — 출처 「${w}」`); }
is(!(tf.includes('10.2배') && tf.includes('11.7배')), '기준이 다른 PIR(KB 10.2배 · 국토부 11.7배)을 한 자리에 섞지 않았다');

console.log('[4] 세율 · 한도 숫자 없음 (2번)');
const tfCode = tf.replace(/\/\*[\s\S]*?\*\//g, '');   /* 주석(「세율 숫자를 안 적습니다(2번)」 같은 설명)은 빼고 잽니다 — 헛것 금지(8번) */
const tax = tfCode.match(/세율[^<'`]{0,12}\d|\d+(\.\d+)?%의 세율|비과세 한도[^<'`]{0,8}\d|공제[^<'`]{0,6}\d+만원/g) || [];
is(tax.length === 0, '세율 · 비과세 한도 · 공제액 숫자를 안 적었다' + (tax.length ? ' — ' + tax.join(' / ') : ''));

console.log('[5] 고객 숫자로 셈 — 비면 「칸을 채우면」');
for (const k of ['w', 'h', 't', 'e']) { const i = A.T[k].s.findIndex(x => x.k === 'you'); is(/at-need/.test(A.body(k, i, {})), `${A.T[k].n} ④ — 숫자가 비면 셈하지 않는다`); }
const CTX = { age:45, rage:60, income:500, spend:300, loanPay:80, insPay:40, debt:15000, goal:250, nps:90, pacc:6000, kid:10, life:10000, pen:29, inv:15 };
const broken = [];
for (const k of A.ORDER) A.T[k].s.forEach((x, i) => { const h = A.body(k, i, CTX); if (/NaN|undefined|Infinity/.test(h.replace(/<[^>]+>/g, ''))) broken.push(k + (i + 1)); });
is(broken.length === 0, '서른다섯 장 어디에도 NaN · undefined 가 없다' + (broken.length ? ' — ' + broken.join(',') : ''));
const hy = A.body('h', 3, CTX).replace(/<[^>]+>/g, '');
is(/총액/.test(hy) && /더 빌릴 수 있는 돈/.test(hy), '주택 ④ — 남은 대출을 빼고 「더 빌릴 수 있는 돈」 을 말한다 (총액과 섞지 않기)');
const hy2 = A.body('h', 3, Object.assign({}, CTX, { debt: 45000 })).replace(/<[^>]+>/g, '');
is(/이미 그보다 많아요/.test(hy2) && !/약 0만원/.test(hy2), '주택 ④ — 남은 대출이 감당할 총액보다 많으면 「0만원」 대신 그렇다고 말한다');
is(/끝나는 해를 셀 수 없어요/.test(hy2), '주택 ④ — 지금 갚는 돈이 이자에도 못 미치면 끝나는 해를 지어내지 않는다');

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
  is(errs.length === 0, '안 터졌다' + (errs.length ? ' — ' + errs[0] : ''));
  await b.close(); done();
})().catch(e => { console.error(e); process.exit(1); });
function done(){
  if (bad.length) { console.error(`\n✗ check-tracks — 고칠 자리 ${bad.length}곳`); process.exit(1); }
  console.log('\n✓ check-tracks — 일곱 트랙 × 다섯 장이 출처와 고객 숫자로 서고, 가로 · 폰 어디서나 한 화면입니다');
}
