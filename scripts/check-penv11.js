/* 연금 엔진이 엑셀 「연금계산기 11월판」 과 같은 답을 내나 (판 X751)

   사장님 말씀 2026-12-05 「연금 파트에서 우리가 만들어 놓은게 조금 수정된 부분들이 있거든
   추가 된 부분하고, 연금액이 높아진 부분들 체크해서 변경하고, 각 납입연도 나이, 다시 계산해서
   문제 없도록 모든 계산을 시작해봐」.

   바뀐 것 — IBK 지급률·장기유지가산(크게 오름) · 신한 지급률·가산(대부분 내림 · 50~54세 개시 빠짐)
   · KDB 플러스 75세+ · KB 55세 · KB 81~85세 개시(새로 생김) · 가입나이 범위.

   이 자가 보는 것 —
     [1] 엑셀 표(scripts/pension-v11.json)를 옮긴 것이 사람 이름 없이 일곱 상품을 다 담았나
     [2] 엔진의 지급률·장기유지가산이 엑셀 LOOKUP 을 개시나이 범위 안에서 그대로 편 것인가
         (엑셀 LOOKUP 은 첫 칸보다 작으면 #N/A — 엔진은 「지급률 없음」 · 마지막 칸은 끝까지 이어진다)
     [3] 같은 표가 세 곳(엔진 · 통합상담 덱 · 증권전달)에 있다 — 세 벌이 글자 하나까지 같은가 (5번)
     [4] 엑셀 수식을 이 자 안에서 따로 옮겨, 성별 × 가입 0~75 × 개시 30~90 × 납입 7가지를 견준다
         — 엔진이 숫자를 낼 때는 엑셀과 1원도 안 다르고, 엑셀 범위 밖에서는 숫자를 안 내는가 (1번)
         — 원금 회복시점은 엑셀처럼 ROUNDUP(원금 ÷ 월연금) 개월인가
     [5] 엑셀 파일 안에 남은 계산값(40세 남 100만 10년납 55세)과 손으로 푼 답
     [6] eligible() 이 고른 상품은 반드시 숫자를 내는가 — 전에는 지급률 없는 상품도 넘겨 「0원」 이 섰다
     [7] 「원금 회수 나이」 가 개시 나이 + 반올림(년) 이 아니라 다 채운 해 + 개월인가 (덱 · 증권전달)
     [8] 계산기 연금 탭(브라우저)은 check-penv11web.js 가 본다 — fast 갈래는 브라우저를 안 띄운다

   ⚠ 엑셀 행 12(회사명)는 F 열이 「iM라이프」(실제 KDB) · H 열이 「하나상명」(실제 신한)으로 틀려 있어
     옮기지 않았다. 상품 이름으로 맞췄다.
   ⚠ 엑셀은 가입 거치 요건(납입완료 후 5년 등)을 안 본다 — 그 요건은 엔진의 ok() 가 따로 보고,
     이 자는 「엔진이 숫자를 낸 자리」 만 견준다. 엔진이 안 낸 자리는 까닭이 있는지만 본다.      */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = m => { pass++; console.log('  ✓ ' + m); };
const no = m => { fail++; console.log('  ✗ ' + m); };
const is = (c, m) => c ? ok(m) : no(m);
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

/* 걸개는 여기 한 곳 (8번) */
const FILES = [
  { f: 'app/pension-engine.js',          data: 'DATA',  prod: 'P',     calc: 'calcOne' },
  { f: 'app/상담자료/통합상담_APEX.html', data: 'DATA',  prod: 'P',     calc: 'calcOne' },
  { f: 'app/증권전달/index.html',         data: 'PDATA', prod: 'PPROD', calc: 'penCalc' },
];
const grab = (s, re) => { const m = re.exec(s); return m ? m[1] : null; };

function loadEngine() {
  const w = {}; new Function('window', rd('app/pension-engine.js'))(w); return w.PENSION;
}
function loadCopy(F) {
  const s = rd(F.f), i = s.indexOf('const ' + F.data + ' = ');
  const m = new RegExp('function ' + F.calc + '\\(p, inp\\)\\{[\\s\\S]*?\\n\\}').exec(s.slice(i));
  return new Function(s.slice(i, i + m.index + m[0].length) + ';return {P:' + F.prod + ',calc:' + F.calc + ',D:' + F.data + '};')();
}
function LOOKUP(x, K, V) { let r = null; for (let i = 0; i < K.length; i++) if (x >= K[i]) r = V[i]; return r; }
const rng = s => { const a = (s.match(/\d+/g) || []).map(Number); return [a[0], a[1]]; };

(async () => {
  const X = JSON.parse(rd('scripts/pension-v11.json')), XP = X.products, IDS = Object.keys(XP);
  const PEN = loadEngine();

  console.log('\n[1] 엑셀 표를 옮긴 것');
  is(IDS.length === 7 && ['kdb_happy','ibk','im_master','kdb_plus','im_safe','shinhan','kb'].every(k => XP[k]),
    '일곱 상품이 다 있다 — ' + IDS.join(' · '));
  is(!/팀장|사업단/.test(rd('scripts/pension-v11.json')), '사람 이름·소속을 옮기지 않았다 (3번)');
  is(IDS.every(k => XP[k].mK.length === XP[k].mV.length && XP[k].fK.length === XP[k].fV.length && XP[k].bonusK.length === XP[k].bonusV.length),
    'LOOKUP 칸 수와 값 수가 맞다');

  console.log('\n[2] 엔진 표 = 엑셀 LOOKUP');
  const D = JSON.parse(grab(rd('app/pension-engine.js'), /const DATA = (\{.*?\});\n/));
  IDS.forEach(id => {
    const x = XP[id], [s0, s1] = rng(x.start); const bad = [];
    [['남성', x.mK, x.mV], ['여성', x.fK, x.fV]].forEach(([sx, K, V]) => {
      const t = D.rates[id][sx] || {};
      for (let a = 20; a <= 100; a++) {
        const want = (a >= s0 && a <= s1) ? (LOOKUP(a, K, V) || 0) : 0, got = t[a] || 0;
        if (Math.abs(want - got) > 1e-12) bad.push(sx + a + '세 ' + got + '≠' + want);
      }
    });
    for (let T = 0; T <= 100; T++) {
      const want = LOOKUP(T, x.bonusK, x.bonusV) || 0, got = (D.bonus[id] || {})[T] || 0;
      if (Math.abs(want - got) > 1e-12) bad.push('보험기간' + T + '년 가산 ' + got + '≠' + want);
    }
    const p = PEN.products.find(q => q.id === id);
    if (p.payRate !== x.payRate || p.defer.cap !== x.cap || p.defer.hi !== x.hi || p.defer.lo !== x.lo)
      bad.push('부리이율 ' + JSON.stringify([p.payRate, p.defer]) + ' ≠ ' + JSON.stringify([x.payRate, x.cap, x.hi, x.lo]));
    if (p.startAge.replace(/\s/g, '') !== x.start.replace(/세/g, '').replace(/\s/g, '') + '세') bad.push('개시나이 글 ' + p.startAge + ' ≠ ' + x.start);
    const j = rng(x.join); if (p.joinAge.replace(/<[^>]*>.*$/, '').indexOf(j[0] + ' ~ ' + j[1] + '세') !== 0) bad.push('가입나이 글 ' + p.joinAge + ' ≠ ' + x.join);
    is(!bad.length, id + ' ' + x.name + ' — 지급률 · 장기유지가산 · 부리이율 · 가입/개시 글' + (bad.length ? ' ✗ ' + bad.slice(0, 4).join(' / ') : ''));
  });

  console.log('\n[3] 세 벌이 같은가 (5번)');
  const SRC = FILES.map(F => rd(F.f));
  const datas = FILES.map((F, i) => grab(SRC[i], new RegExp('const ' + F.data + ' = (\\{.*?\\});\\n')));
  is(datas.every(d => d && d === datas[0]), '지급률 표 — 엔진 · 덱 · 증권전달 셋이 글자 하나까지 같다');
  const prods = FILES.map((F, i) => grab(SRC[i], new RegExp('const ' + F.prod + ' = \\[\\n([\\s\\S]*?)\\n\\];')));
  is(prods.every(d => d && d === prods[0]), '상품 정의(가입나이·개시나이·요건) — 셋이 같다');
  const calcs = FILES.map((F, i) => (grab(SRC[i], new RegExp('function ' + F.calc + '\\(p, inp\\)\\{([\\s\\S]*?)\\n\\}')) || '').replace(/PDATA/g, 'DATA'));
  is(calcs.every(d => d && d === calcs[0]), '계산 함수 몸통 — 셋이 같다 (표 이름만 다르다)');
  const C = FILES.map(loadCopy); let n3 = 0, b3 = 0;
  for (const p of PEN.products) for (const sex of ['남성', '여성']) for (let age = 0; age <= 75; age += 3) for (let start = 30; start <= 90; start++) for (const pay of [5, 10, 20, 30]) {
    const inp = { sex, age, start, pay, monthly: 1000000 }, a = PEN.calc(p, inp);
    C.slice(1).forEach(K => { const b = K.calc(K.P.find(z => z.id === p.id), inp); n3++;
      if (Math.abs(a.monthlyPay - b.monthlyPay) > 1e-9 || a.reason !== b.reason || a.breakEvenM !== b.breakEvenM) b3++; });
  }
  is(n3 > 50000 && b3 === 0, '덱 · 증권전달 계산이 엔진과 같은 답 — ' + n3 + '경우 중 어긋남 ' + b3);

  console.log('\n[4] 엑셀 수식을 따로 옮긴 자와 전 경우 대조');
  let cmp = 0, bad = [], engOnly = [], refused = 0, refusedNoWhy = 0, beBad = 0;
  for (const id of IDS) {
    const x = XP[id], p = PEN.products.find(q => q.id === id), [j0, j1] = rng(x.join), [s0, s1] = rng(x.start);
    for (const sx of ['남자', '여자']) for (let C4 = 0; C4 <= 75; C4++) for (let C8 = 30; C8 <= 90; C8++) for (const C7 of [3, 5, 7, 10, 12, 15, 20]) {
      const C6 = 1000000, C26 = C7 * 12, C27 = (C8 - C4 - C7) * 12, C28 = C6 * C26;
      const C29 = C6 * x.payRate * (C26 * (C26 + 1) / 24);
      const m7 = Math.max(0, Math.min(C27, Math.round(x.cap * 12) - C26)), m6 = Math.max(0, C27 - m7);
      const C30 = C28 * x.hi * (m7 / 12) + C28 * x.lo * (m6 / 12), C31 = C28 + C29 + C30;
      const C32 = LOOKUP(C8 - C4, x.bonusK, x.bonusV), C33 = sx === '남자' ? LOOKUP(C8, x.mK, x.mV) : LOOKUP(C8, x.fK, x.fV);
      const C23 = (C32 == null || C33 == null) ? null : (C31 + C31 * C32) * C33 / 12;
      const inRange = C4 >= j0 && C4 <= j1 && C8 >= s0 && C8 <= s1 && C27 >= 0;
      const r = PEN.calc(p, { sex: sx === '남자' ? '남성' : '여성', age: C4, start: C8, pay: C7, monthly: C6 });
      if (r.monthlyPay > 0) {
        if (C23 == null || !inRange) { engOnly.push(id + ' ' + sx + C4 + '/' + C8 + '/' + C7); continue; }
        cmp++;
        if (Math.abs(r.monthlyPay - C23) > 1e-6 || Math.abs(r.base - C31) > 1e-6) bad.push(id + ' ' + sx + C4 + '/' + C8 + '/' + C7 + ' ' + r.monthlyPay + '≠' + C23);
        if (r.breakEvenM !== Math.ceil(C28 / C23 - 1e-9)) beBad++;
      } else if (C23 != null && inRange) { refused++; if (!r.reason) refusedNoWhy++; }
    }
  }
  is(cmp > 100000 && !bad.length, '엔진이 숫자를 낸 ' + cmp.toLocaleString() + '경우 — 엑셀과 어긋남 ' + bad.length + (bad.length ? ' ✗ ' + bad.slice(0, 3).join(' / ') : ''));
  is(!engOnly.length, '엑셀 범위 밖(가입·개시 나이 · #N/A)에서 엔진이 숫자를 지어내지 않는다 — ' + engOnly.length + (engOnly.length ? ' ✗ ' + engOnly.slice(0, 3).join(' / ') : ''));
  is(beBad === 0, '원금 회복시점 = 엑셀 ROUNDUP(원금÷월연금) 개월 — 어긋남 ' + beBad);
  is(refusedNoWhy === 0, '엑셀은 숫자를 내는데 엔진이 안 낸 ' + refused.toLocaleString() + '경우(거치 요건) — 까닭이 없는 것 ' + refusedNoWhy);

  console.log('\n[5] 엑셀 파일에 남은 계산값 · 손으로 푼 답 (40세 남 · 월 100만 · 10년납 · 55세 개시)');
  const G = X._input, CA = X._cached;
  IDS.forEach(id => {
    const p = PEN.products.find(q => q.id === id), r = PEN.calc(p, { sex: '남성', age: G.age, start: G.start, pay: G.pay, monthly: G.monthly });
    is(r.principal === CA.principal && Math.abs(r.i2 - CA.i2[String(p.payRate)]) < 1e-6 && r.rate === CA.rate[id] && (r.bonus || 0) === CA.bonus,
      id + ' — 원금 ' + r.principal + ' · 납입이자 ' + r.i2 + ' · 지급률 ' + r.rate + ' (엑셀 ' + CA.rate[id] + ')');
  });
  /* 손으로: IBK 거치 5년 × 8% × 1.2억 = 4,800만 · 기준액 1.2억+4,840만+4,800만 = 2억 1,640만 · ×3.5% ÷ 12 */
  const ib = PEN.calc(PEN.products.find(q => q.id === 'ibk'), { sex: '남성', age: 40, start: 55, pay: 10, monthly: 1000000 });
  is(Math.abs(ib.i3 - 48000000) < 1e-6 && Math.abs(ib.base - 216400000) < 1e-6 && Math.abs(ib.monthlyPay - 631166.6666667) < 1e-3 && ib.breakEvenM === 191,
    'IBK 손으로 — 거치이자 4,800만 · 기준액 2억 1,640만 · 월 631,167원 · 원금 회복 191개월(15년 11개월) — 나온 값 ' + Math.round(ib.monthlyPay) + '원 · ' + ib.breakEvenM + '개월');
  /* 오른 것 — 같은 사람이 65세에 받으면: IBK 남 65~69세 지급률 5.12% · 보험기간 25년 가산 25.2% */
  const ib65 = PEN.calc(PEN.products.find(q => q.id === 'ibk'), { sex: '남성', age: 40, start: 65, pay: 10, monthly: 1000000 });
  const hand65 = (120000000 + 48400000 + 120000000 * 0.08 * 10 + 120000000 * 0.05 * 5) * 0.0512 * 1.252 / 12;
  is(Math.abs(ib65.monthlyPay - hand65) < 1e-6, 'IBK 65세 개시 — 손으로 푼 월 ' + Math.round(hand65).toLocaleString() + '원 = 엔진 ' + Math.round(ib65.monthlyPay).toLocaleString() + '원');
  const kb85 = PEN.calc(PEN.products.find(q => q.id === 'kb'), { sex: '남성', age: 40, start: 85, pay: 10, monthly: 1000000 });
  is(kb85.monthlyPay > 0 && kb85.rate === 0.053, 'KB 85세 개시가 새로 선다 (남 5.3%)');
  const sh50 = PEN.calc(PEN.products.find(q => q.id === 'shinhan'), { sex: '남성', age: 30, start: 50, pay: 10, monthly: 1000000 });
  is(!(sh50.monthlyPay > 0) && /50세 개시 지급률이 없는/.test(sh50.reason), '신한 50세 개시는 빠졌고, 왜 안 되는지 말한다 — 「' + sh50.reason + '」');
  const ib69 = PEN.calc(PEN.products.find(q => q.id === 'ibk'), { sex: '남성', age: 69, start: 85, pay: 5, monthly: 1000000 });
  is(!(ib69.monthlyPay > 0) && /0~68세/.test(ib69.reason), 'IBK 69세 가입은 안 되고 가입나이를 말한다');

  console.log('\n[6] eligible() 이 고른 상품은 숫자를 낸다');
  let e1 = 0, e2 = 0, en = 0;
  for (const sex of ['남성', '여성']) for (let age = 0; age <= 75; age++) for (let start = 30; start <= 90; start++) for (const pay of [5, 7, 10, 12, 15, 20]) {
    const el = PEN.eligible(age, start, pay, sex).map(p => p.id);
    const num = PEN.products.filter(p => PEN.calc(p, { sex, age, start, pay, monthly: 1000000 }).monthlyPay > 0).map(p => p.id);
    en++; if (el.some(id => num.indexOf(id) < 0)) e1++; if (num.some(id => el.indexOf(id) < 0)) e2++;
  }
  is(e1 === 0, '고른 상품이 0원을 내는 조합 ' + e1 + ' / ' + en + ' (전에는 지급률 없는 상품도 넘겼다)');
  is(e2 === 0, '숫자를 내는 상품을 빠뜨린 조합 ' + e2);

  console.log('\n[7] 원금 회수 나이 — 다 채운 해 + 개월');
  const deck = rd('app/상담자료/통합상담_APEX.html'), sec = rd('app/증권전달/index.html');
  const beFns = grab(deck, /(function beYM\(r\)\{[^\n]*\}\nfunction beAge\(r,start\)\{[^\n]*\})/);
  let beOK = false;
  try { const f = new Function(beFns + ';return [beYM({breakEvenM:164}),beAge({breakEvenM:164},55),beYM({breakEvenM:120}),beAge({breakEvenM:120},60)];')();
        beOK = f.join('|') === '13년 8개월|68세 8개월|10년|70세'; console.log('     ' + f.join(' · ')); } catch (e) {}
  is(beOK, '덱 — 164개월이면 「13년 8개월 · 68세 8개월」 (전에는 13.7년 · 69세)');
  is(!/Math\.round\((r|t)\.breakEven\)/.test(deck), '덱에 「개시 나이 + 반올림(년)」 이 남지 않았다');
  const recov = grab(sec, /(const recovM = [^\n]*\n  const recovAge = [^\n]*\n  const recovYM = [^\n]*)/);
  let secOK = false;
  try { const v = new Function('guar', 'prem', 'payY', 'start', recov + ';return [recovM, recovAge, recovYM];')(73.1707, 100, 10, 55);
        secOK = v[0] === 165 && v[1] === 68 && v[2] === '13년 9개월'; console.log('     증권전달 ' + v.join(' · ')); } catch (e) {}
  is(secOK, '증권전달 — 월 100만 10년 · 확정 73.17만이면 165개월 → 68세 (전에는 start+13.67 반올림 → 69세)');

  console.log('\n' + (fail ? '✗ ' : '✓ ') + pass + ' 통과 · ' + fail + ' 실패');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
