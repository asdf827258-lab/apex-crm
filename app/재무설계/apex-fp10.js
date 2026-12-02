/* ══════════════════════════════════════════════════════════════════
   재무설계 10장 (판 X673) — 사장님 말씀 2026-12-02
   「흠 재무설계, 발표덱이 너무 허접해, 내용도 너무 흩어져있고 10장 이내로 만들어」

   ★ 왜 다시 짰나 — 보여 줄 자료가 주제 일곱 × 다섯 장(35장)으로 흩어져 있었고, 그중 「현실」 장 넷은
     「출처 확인 전이라 비워 둡니다」 자리표였습니다. 주택자금 해답에는 계산기에서 뺀 보험 말(「대출만큼 가족 지키기」)이 남아 있었습니다.
   ★ 이제 한 편 — 시작 1 · 현실 1 · 진단 4 · 처방 3 · 실행 1 = 10장. 모든 장이 <b>고객 숫자 하나</b>로 이어집니다.
   ★ 판정(지표 여섯 · 고칠 순서 · 남는 돈 나누기)은 <b>여기 한 곳</b>(APEX_FP)이고, 쉬운 상담 14장도 이것을 부릅니다(5번).
   ★ 통계는 apex-tracks.js 의 출처 붙은 것만 <b>가리켜</b> 씁니다 — 숫자를 다시 적지 않습니다(1 · 5 · 9번).
   ★ 모르는 칸은 0 이 아니라 「칸을 채우면」(1번) · 가정(수익률 · 금리)은 화면에서 바꾸고 「가정」 이라 적습니다 ·
     세율 · 한도 숫자는 적지 않습니다(2번) · 금액은 만원(4번).
   지키는 자: check-fp10
   ══════════════════════════════════════════════════════════════════ */
(function(){
'use strict';
const A = window.APEX_TRACKS; if (!A || !A.ui) return;
const U = A.ui, man = A.man, esc = A.esc, has = U.has, C = U.C;
const LIVE_TO = 90, KID_INDEP = 25, RATES = [0, 2, 4];

/* ── 고객 숫자 한 벌 — 주소(계산기 · 쉬운 상담이 넘긴 칸)에서 ── */
function calc(x, k){
  x = x || {}; k = k || {};
  const inc = has(x.income) ? x.income : null, sp = has(x.spend) ? x.spend + (x.insPay || 0) : null, lp = x.loanPay || 0;
  const left = (inc != null && sp != null) ? inc - sp - lp : null;
  const age = has(x.age) ? x.age : null, rage = has(x.rage) ? x.rage : null, goal = has(x.goal) ? x.goal : null, nps = has(x.nps) ? x.nps : null;
  const payYrs = rage != null ? Math.max(1, LIVE_TO - rage) : null, workYrs = (age != null && rage != null) ? Math.max(0, rage - age) : null;
  /* 준비된 연금 — 계산기가 셈한 값(ready)이 있으면 그것 하나(5번). 없으면 국민연금 + 쌓인 돈을 은퇴~90세 나눠 받기 */
  /* 판 X686 — 퇴직연금 예상(월 · retp)을 적으면 함께 셉니다. 비우면 빼고 세고 그렇다고 밝힙니다(1번) */
  const have = has(x.ready) ? x.ready : (nps != null && has(x.pacc) && payYrs ? nps + (has(x.retp) ? x.retp : 0) + x.pacc / (payYrs * 12) : null);
  const gap = (have != null && goal != null) ? Math.max(0, goal - have) : null;
  const debt = x.debt || 0, kid = has(x.kid) ? x.kid : null, noLoan = !lp && !debt;
  /* 대출 끝나는 해 — 적어 준 남은 해가 있으면 그것, 없으면 지금 갚는 돈 · 금리 가정으로 셈(셈이라고 밝힘) */
  let loanYrs = noLoan ? 0 : (has(x.loanYrs) ? x.loanYrs : null), loanEst = false;
  if (loanYrs == null && debt > 0 && lp > 0) { const m = A.payoffMonths(debt, lp, has(k.r) ? k.r : 4); if (m != null) { loanYrs = Math.ceil(m / 12); loanEst = true; } }
  const loanEnd = (age != null && loanYrs != null) ? age + loanYrs : null;
  const edu = has(x.edu) ? x.edu : null, eduYrs = edu === 0 ? 0 : (kid != null ? Math.max(0, KID_INDEP - kid) : null);
  const eduEnd = (age != null && eduYrs != null) ? age + eduYrs : null;
  const over = e => (e != null && rage != null) ? Math.max(0, e - rage) : null;
  const em = has(x.emerg) ? x.emerg : null, emM = (em != null && sp) ? +(em / (sp + lp)).toFixed(1) : null;
  return { inc, sp, lp, left, goal, age, rage, nps, have, gap, payYrs, workYrs, debt, kid, noLoan, loanYrs, loanEst, loanEnd, loanOver: over(loanEnd),
           edu, eduYrs, eduEnd, eduOver: edu === 0 ? 0 : over(eduEnd), em, emM, retpMissing: !has(x.ready) && !has(x.retp), pMonthly: (have != null && nps != null) ? Math.max(0, have - nps) : null };
}

/* ── 지표 여섯 — 기준은 APEX 상담 기준(공식 기준 아님 · 화면에 밝힘) ── */
function indicators(c){
  const lv = (v, g, w, hiGood = true) => v == null ? 'unk' : hiGood ? (v >= g ? 'good' : v >= w ? 'warn' : 'bad') : (v <= g ? 'good' : v <= w ? 'warn' : 'bad');
  const pct = (a, b) => (a != null && b) ? Math.round(a / b * 100) : null;
  const sav = pct(c.left, c.inc), dsr = c.inc ? pct(c.lp, c.inc) : null, ret = (c.have != null && c.goal) ? pct(c.have, c.goal) : null;
  return [
    {k:'emerg', layer:0, g:'emerg', t:'비상예비자금', e:'급할 때 쓸 돈', v:c.emM, u:'개월', s:lv(c.emM, 3, 1), base:'3개월 이상', max:6, mark:3},
    {k:'save', layer:1, g:null, t:'저축 여력률', e:'들어오는 돈 중 남는 몫', v:sav, u:'%', s:lv(sav, 20, 10), base:'20% 이상', max:40, mark:20},
    {k:'debt', layer:1, g:'house', t:'부채 상환 비율', e:'들어오는 돈 중 대출 원리금', v:dsr, u:'%', s:lv(dsr, 20, 35, false), base:'20% 이하', max:50, mark:20, low:true},
    {k:'loan', layer:1, g:'house', t:'대출 — 은퇴 뒤 남는 해', e:'은퇴하고도 대출을 갚는 해', v:c.loanOver, u:'년', s:lv(c.loanOver, 0, 3, false), base:'0년 (은퇴 전에 끝)', max:10, mark:0, low:true},
    {k:'edu', layer:1, g:'kids', t:'교육비 — 은퇴 뒤 남는 해', e:'은퇴하고도 교육비가 나가는 해', v:c.eduOver, u:'년', s:lv(c.eduOver, 0, 3, false), base:'0년 (은퇴 전에 끝)', max:10, mark:0, low:true},
    {k:'retire', layer:2, g:'retire', t:'노후 소득 충족률', e:'은퇴 뒤 필요한 돈 중 준비된 몫', v:ret, u:'%', s:lv(ret, 90, 60), base:'90% 이상', max:120, mark:90}
  ];
}
const COL = {good:'#03B26C', warn:'#FE9800', bad:'#F04452', unk:'#C9CED4'};
const WORD = {good:'튼튼', warn:'보강', bad:'먼저', unk:'확인'};
const fmtV = x => x.v == null ? '확인 필요' : x.v + (x.u === '%' ? '%' : x.u);
const HOW = {
  emerg:['비상금 통장부터', '생활비 석 달치를 연금과 떨어진 통장에 모아요. 급할 때 연금을 깨지 않게요.'],
  loan:['대출 끝나는 해를 은퇴 앞으로', '남는 돈 일부로 원금을 먼저 갚아, 은퇴 뒤까지 원리금이 남지 않게 해요. 대출 조건은 금융기관 심사에 따릅니다.'],
  edu:['교육비를 은퇴 전 통장으로 따로', '은퇴 뒤에도 이어지는 학비는 지금부터 교육 통장에 따로 모아 연금을 깨지 않게 해요.'],
  save:['새는 돈 한 줄 찾기', '고정지출에서 한 줄을 찾아 매달 남는 돈부터 만들어요.'],
  debt:['대출 끝나는 날 당기기', '원리금 비중을 낮추고 은퇴 전에 끝나는 길을 같이 봐요.'],
  retire:['연금으로 빈 날 채우기', '은퇴까지 남은 기간에 맞춰 매달 넣을 연금을 정해요. 수령액은 상품 제안서 표로 확인해요.']
};
/* 고칠 순서 — 나쁨 → 모름 → 보강, 같으면 바닥부터, 같으면 고르신 목표 먼저 */
function priorities(I, goals){
  goals = goals || []; const sev = {bad:0, unk:1, warn:2, good:9};
  const gi = x => x.g && goals.includes(x.g) ? goals.indexOf(x.g) : 9;
  return I.filter(x => x.s !== 'good').sort((a, b) => (sev[a.s] - sev[b.s]) || (a.layer - b.layer) || (gi(a) - gi(b))).slice(0, 3);
}
/* 남는 돈 나누기 — 바닥이 비면 바닥에 먼저 (상담 출발값 · 함께 정함) */
function allocate(c, I){
  const st = k => (I.find(x => x.k === k) || {}).s;
  const W = {emerg: st('emerg') === 'good' ? 0 : 3, goal: (st('loan') !== 'good' || st('edu') !== 'good') ? 2 : 1, pen: st('retire') === 'good' ? 2 : 4, inv: 2};
  const tot = W.emerg + W.goal + W.pen + W.inv, left = Math.max(0, c.left || 0);
  const o = {}; Object.keys(W).forEach(k => o[k] = Math.round(left * W[k] / tot)); return o;
}

/* ── 이 장들만 쓰는 그림 조각 ── */
function gauges(I){
  return `<div class="fp-g">${I.map(x => { const w = x.v == null ? 0 : Math.max(0, Math.min(100, x.v / x.max * 100)), m = x.mark / x.max * 100;
    return `<div class="fp-gi ${x.s}"><div class="fp-gt"><b>${esc(x.t)}</b><span class="fp-bd ${x.s}">${WORD[x.s]}</span></div>
      <div class="fp-gv" style="color:${x.s === 'unk' ? '#8B95A1' : COL[x.s]}">${esc(fmtV(x))}</div>
      <div class="fp-bar"><i style="width:${w}%;background:${COL[x.s]}"></i><u style="left:${m}%"></u></div><small>기준 ${esc(x.base)} · ${x.low ? '낮을수록 좋음' : '높을수록 좋음'}</small></div>`; }).join('')}</div>`;
}
const cols3 = L => `<div class="fp-road">${L.map(([h, li]) => `<div><b>${h}</b><ul>${li.slice(0, 4).map(t => `<li>${t}</li>`).join('')}</ul></div>`).join('')}</div>`;
const firstStats = html => (String(html).match(/<div class="at-stats">[\s\S]*?<\/div><\/div>/) || [''])[0];   /* 출처 붙은 통계 한 줄만 — 숫자를 다시 적지 않습니다 */
const daysOf = (have, goal) => (have != null && goal) ? Math.max(0, Math.min(30, Math.round(have / goal * 30))) : null;
const needAge = U.need('지금 나이 · 은퇴 나이를 채우면 그립니다');

/* ══ 열 장 ══════════════════════════════════════════════════════ */
const S = [
  { k:'open', m:'처음부터', i3:'compass', h:'고객님 재무설계,<br>열 장으로 정리했어요', body: x => {
      const c = calc(x);
      return U.flow([['진단 4장', '돈의 흐름 · 건강 지표 여섯 · 노후 빈칸 · <b>겹치는 해</b>'], ['처방 3장', '노후 · 집과 대출 · <b>목돈 그릇</b>'], ['실행 1장', '고칠 순서 셋과 <b>30일 · 90일 · 1년</b>']]) +
        U.stats([{v: c.age != null ? c.age + '세' : '—', l:'지금 나이'}, {v: c.rage != null ? c.rage + '세' : '—', l:'은퇴하고 싶은 나이'}, {v: c.goal != null ? man(c.goal) : '—', l:'은퇴 뒤 한 달 생활비<br>(오늘 돈)'}]) +
        U.say('오늘은 상품보다 먼저 <b>돈의 구조</b>를 봐요. 숫자는 고객님이 적어 주신 것만 쓰고, 모르는 칸은 0 이 아니라 「확인」 으로 남겨요.'); } },
  { k:'real', h:'열에 여덟은 준비한다지만,<br>스스로 만드는 사람은 드물어요', body: x => {
      const c = calc(x), real = A.body('w', 1, {});
      const tl = (c.age != null && c.rage != null) ? U.timeline([{a:c.age, b:c.rage, c:C.blue, t:`버는 시간 ${c.rage - c.age}년`}, {a:c.rage, b:LIVE_TO, c:C.red, t:`쓰기만 ${LIVE_TO - c.rage}년`}], c.age, LIVE_TO, [{a:c.rage, t:`은퇴 ${c.rage}세`}]) : '';
      return real + '<div class="fp-tl">' + tl + '</div>'; }, src: () => A.srcOf('w', 1) + ' · 「쓰기만」 은 90세까지로 가정한 그림입니다.' },
  { k:'dx', m:'진단', i3:'bars', h:'월급이 들어오면,<br>어디로 가고 있나요', body: x => {
      const c = calc(x); if (c.inc == null || c.sp == null) return U.need('들어오는 돈 · 생활비를 채우면 흐름을 그립니다');
      const I = indicators(c), sv = I.find(i => i.k === 'save');
      return U.bars([{t:'들어오는 돈', v:c.inc, l:man(c.inc), c:C.navy}, {t:'생활비', v:c.sp, l:man(c.sp), c:C.gray}, {t:'대출 원리금', v:c.lp, l:man(c.lp), c:C.orange},
          {t:'남는 돈', v:Math.max(0, c.left), l:man(c.left), c:c.left >= 0 ? C.green : C.red}], {x0:140, max:c.inc}) +
        U.say(c.left < 0 ? `매달 <b class="r">${man(-c.left)}</b>이 모자라요 — 저축을 깨서 메우고 있는 셈이에요.`
          : `매달 <b>${man(c.left)}</b>이 남아요 — 들어오는 돈의 <b>${sv.v}%</b>. 이 돈이 <b>어디에도 정해져 있지 않으면</b> 그냥 쓰여요.`); },
    src: () => '생활비에는 보험료가 들어 있습니다(고객 답) · 남는 돈 = 들어오는 돈 − 생활비 − 대출 원리금' },
  { k:'dx', h:'재무 건강,<br>여섯 개 지표로 봤어요', body: x => {
      const c = calc(x), I = indicators(c), good = I.filter(i => i.s === 'good').length, bad = I.filter(i => i.s === 'bad').length;
      return gauges(I) + U.say(`여섯 중 <b>${good}개가 튼튼</b>해요${bad ? ` · <b class="r">먼저 고칠 곳 ${bad}개</b>` : ''}. 회색은 숫자가 비어 판정하지 않은 칸이에요.`); },
    src: () => '기준선은 공식 기준이 아니라 APEX 상담 기준입니다 — 상담에서 함께 바꿀 수 있어요.' },
  { k:'dx', h:'은퇴 뒤 한 달,<br>이만큼이 비어요', body: x => {
      const c = calc(x); if (c.goal == null || c.have == null) return U.need('목표 생활비 · 국민연금 예상액(또는 계산기의 준비된 연금)을 채우면 빈칸을 그립니다');
      const d = daysOf(c.have, c.goal);
      return U.stack([{t:'필요한 돈', segs:[{v:c.goal, c:C.navy, t:'목표'}]}, {t:'지금 준비', segs:[{v:c.nps || 0, c:C.gray, t:'국민연금'}, {v:c.pMonthly || 0, c:'#4E5968', t:'그 밖의 연금'}, {v:c.gap, c:C.red, t:'빈칸', dash:1}]}], {note:'만원 / 월 · 오늘 돈'}) +
        U.stats([{v:man(c.have), l:'지금 준비된 돈 / 월'}, {v:man(c.gap), l:'매달 비는 돈', red: c.gap > 0}, {v:`30일 중 ${d}일`, l:'은퇴 뒤 한 달 중<br>준비된 날', red: d < 30}]); },
    src: () => '준비된 돈은 계산기의 셈 그대로(국민연금 · 퇴직연금 · 개인연금 · 쌓인 돈) — 계산기 밖에서는 쌓인 돈을 은퇴~90세 나눠 받는다고 단순 가정 · 물가 미반영' },
  { k:'dx', h:'대출 · 교육비 · 은퇴,<br>몇 살에 겹치나요', knobs:{r:4}, body: (x, k) => {
      const c = calc(x, k); if (c.age == null || c.rage == null) return needAge;
      const segs = [{a:c.age, b:c.rage, c:C.blue, t:'일하는 기간'}];
      if (!c.noLoan && c.loanEnd != null) segs.push({a:c.age, b:Math.min(LIVE_TO, c.loanEnd), c:c.loanOver > 0 ? C.red : C.orange, t:`대출 ~${c.loanEnd}세`});
      if (c.edu && c.eduEnd != null) segs.push({a:c.age, b:c.eduEnd, c:c.eduOver > 0 ? C.red : C.violet, t:`교육비 ~${c.eduEnd}세`});
      const hit = [c.loanOver > 0 ? `대출 <b class="r">${c.loanOver}년</b>` : '', c.eduOver > 0 ? `교육비 <b class="r">${c.eduOver}년</b>` : ''].filter(Boolean);
      const sum = (c.loanOver || 0) * 12 * c.lp + (c.eduOver || 0) * 12 * (c.edu || 0);
      return U.timeline(segs, c.age, LIVE_TO, [{a:c.rage, t:`은퇴 ${c.rage}세`}]) +
        U.say(hit.length ? `은퇴 뒤에도 ${hit.join(' · ')}이 남아요 — 그동안 연금에서 <b class="r">${man(sum)}</b>이 먼저 빠져요.`
          : (c.loanEnd == null && !c.noLoan) ? '대출 남은 기간을 몰라 그리지 못했어요 — 대출 서류로 같이 확인해요.' : '대출과 교육비가 <b>은퇴 전에 끝나요</b>.') +
        (c.loanEst ? `<div class="at-knobs">${U.knob('r', '대출 금리 가정', k.r, '%', 0.1)}</div>` : ''); },
    src: () => '교육비는 막내 25세까지 지금 금액 그대로(물가 미반영) · 대출 남은 기간을 모르면 지금 갚는 돈과 금리 가정으로 셈 — 실제 조건은 금융기관 심사에 따릅니다' },
  { k:'rx', m:'노후', i3:'bank', deep:'w', h:'처방 ① 노후 —<br>빈칸을 연금으로 채워요', knobs:{pm:0}, body: (x, k) => {
      const c = calc(x); if (c.workYrs == null || c.goal == null || c.have == null) return U.need('나이 · 은퇴 나이 · 목표 생활비 · 국민연금을 채우면 처방을 셉니다');
      const I = indicators(c), al = allocate(c, I), pm = k.pm > 0 ? k.pm : (al.pen || 0);
      const rows = RATES.map(r => { const f = A.fv(pm, c.workYrs, r), po = A.pay(f, c.payYrs, r); return [`연 ${r}%`, man(f), man(po), c.goal ? Math.min(100, Math.round((c.have + po) / c.goal * 100)) + '%' : '—']; });
      const late = c.workYrs > 5 ? A.pay(A.fv(pm, c.workYrs - 5, 2), c.payYrs, 2) : null, now2 = A.pay(A.fv(pm, c.workYrs, 2), c.payYrs, 2);
      return U.say(`매달 <b>${man(pm)}</b>을 은퇴까지 <b>${c.workYrs}년</b> 넣고, 은퇴부터 ${LIVE_TO}세까지 나눠 받는다고 셌어요.`) +
        U.table(['연 수익률 가정', '은퇴 때 쌓인 돈', '매달 더 받는 돈', '빈칸 채움'], rows) +
        (late != null ? U.say(`<b class="r">5년 미루면</b> 같은 돈으로 매달 받는 돈이 <b>${man(now2)} → <span class="r">${man(late)}</span></b>(연 2% 예시) — 연금에서 가장 비싼 건 <b>시간</b>이에요.`) : '') +
        `<div class="at-knobs">${U.knob('pm', '매달 넣을 돈(만원 · 0 이면 남는 돈에서 셈)', k.pm, '만원', 5)}</div>`; },
    src: () => '단순 복리 예시 — 상품 수익률이 아니며 사업비 · 세금 · 물가를 빼지 않았습니다. 실제 수령액은 상품 제안서의 표로만 말씀드립니다.' },
  { k:'rx', m:'집 · 대출 · 교육', i3:'house', h:'처방 ② 집 · 대출 · 교육 —<br>갚을 수 있는 만큼, 은퇴 전에', knobs:{r:4, y:30, s:70}, body: (x, k) => {
      const c = calc(x, k); if (c.inc == null || c.sp == null) return U.need('들어오는 돈 · 생활비를 채우면 갚을 수 있는 돈을 셉니다');
      const canPay = Math.max(0, Math.round(Math.max(0, c.left) * k.s / 100)) + c.lp, loan = A.pvAnnuity(canPay, k.y, k.r);
      return U.bars([{t:'매달 갚을 수 있는 돈', v:canPay, l:man(canPay), c:C.green}, {t:'지금 갚는 돈', v:c.lp, l:man(c.lp), c:C.gray}], {x0:180}) +
        U.say(`남는 돈의 ${k.s}%까지 갚는 데 쓴다면, ${k.y}년 · 연 ${k.r}%로 감당할 수 있는 대출 <b>총액</b>은 약 <b>${man(loan)}</b>이에요.` +
          (c.debt > 0 ? (loan > c.debt ? ` 지금 대출 ${man(c.debt)}을 빼면 <b>더 빌릴 수 있는 돈은 약 ${man(loan - c.debt)}</b>.` : ` <b class="r">지금 대출(${man(c.debt)})이 이미 그보다 많아요</b> — 더 빌리기보다 <b>줄이는 길</b>이 먼저예요.`) : '') +
          (c.loanOver > 0 ? ` 지금 대출은 은퇴 뒤 <b class="r">${c.loanOver}년</b>을 더 가요 — 원금을 먼저 갚아 <b>은퇴 앞으로</b> 당겨요.` : '') +
          (c.eduOver > 0 ? ` 교육비도 은퇴 뒤 <b class="r">${c.eduOver}년</b> — 지금부터 <b>교육 통장</b>을 따로 둬요.` : '')) +
        `<div class="at-knobs">${U.knob('r', '금리 가정', k.r, '%', 0.1)}${U.knob('y', '기간', k.y, '년', 1)}${U.knob('s', '남는 돈 중 갚는 몫', k.s, '%', 5)}</div>`; },
    src: () => '원리금 균등 상환 · 금리 · 기간 · 갚는 몫은 가정이라 화면에서 바꿀 수 있어요. 실제 대출 한도와 금리는 은행 심사와 대출 규제(DSR 등)에 따릅니다.' },
  { k:'rx', m:'목돈 그릇', i3:'coin', deep:'t', h:'처방 ③ 목돈 —<br>돈마다 담을 그릇이 달라요', body: x => {
      const c = calc(x), I = indicators(c), al = allocate(c, I);
      return '<div class="fp-tight">' + firstStats(A.FACTS.t.body()) +
        U.table(['그릇', '어떤 돈에', '좋은 점', '조심할 점'], [
          ['🏦 연금저축 · IRP', '노후에 쓸 돈', '세액공제 · 연금으로 받을 때 세금이 가벼움(요건 충족 시)', '중간에 꺼내면 혜택을 돌려줄 수 있어요'],
          ['🧺 ISA', '몇 해 안에 쓸 목돈', '예금 · ETF를 한 계좌에, 세금 혜택(요건 충족 시)', '의무 기간 · 한도'],
          ['📈 지수 ETF', '오래 굴릴 돈', '넓게 나눠 시장을 따라가요', '오르내림 · 원금 손실 가능'],
          ['💰 배당주 · 배당 ETF', '매달 받고 싶은 돈', '배당이 현금으로 들어와요', '배당은 줄 수 있어요'],
          ['💵 달러 자산', '나눠 둘 돈', '원화가 약할 때 버팀목', '환율이 반대면 원화로 손해']]) +
        U.say(c.left > 0 ? `남는 돈에서 목돈 · 투자 몫은 매달 약 <b>${man(al.inv)}</b>(출발값) — 그릇은 <b>쓸 때</b>를 먼저 정하고 고르세요.` : '매달 남는 돈이 생기면 그릇을 고를 수 있어요 — 남는 돈부터 만들어요.') + '</div>'; },
    src: () => A.FACTS.t.src + ' · 세제는 요건 충족 시의 경우이며 판단은 세무 전문가와 함께합니다 · 원금 손실이 날 수 있는 상품이 있습니다' },
  { k:'go', m:'실행', i3:'check', h:'이 세 가지를,<br>이 순서로 하시면 됩니다', body: x => {
      const c = calc(x), I = indicators(c), P = priorities(I, String(x.goals || '').split(',').filter(Boolean));   /* 고르신 목표가 오면 그 순서를 먼저 */
      const D30 = []; if (c.nps == null) D30.push('국민연금공단에서 예상 연금액 조회'); if (c.have == null) D30.push('연금 · IRP · 퇴직금 쌓인 돈 확인');
      if (!c.noLoan && !has(x.loanYrs)) D30.push('대출 서류로 남은 기간 · 금리 확인'); if (c.edu == null) D30.push('교육비 · 막내 나이 적기'); if (!D30.length) D30.push('은퇴 생활비를 가족과 함께 정하기');
      const D90 = P.slice(0, 2).map(p => HOW[p.k][0]); if (!D90.length) D90.push('지금 구조 유지');
      return (P.length ? U.pts(P.map(p => [HOW[p.k][0], HOW[p.k][1]])) : U.say('여섯 지표가 모두 튼튼해요 — 오늘은 지키는 법만 정리해요.')) +
        cols3([['30일 안에 · 확인', D30], ['90일 안에 · 실행', D90], ['1년 뒤 · 점검', ['지표 여섯 다시 재기', '소득 · 가족 변화 반영']]]) +
        '<div class="at-cta">✅ 오늘 정할 것 — 첫 번째 한 가지와 다음 만날 날</div>'; },
    src: () => '이 자료는 상담에서 나눈 숫자로 만든 점검용 요약이며 확정 금액을 보장하지 않습니다. 세금은 요건 충족 시의 경우이고, 대출 조건은 금융기관 심사에 따릅니다.' }
];

/* ── 트랙 한 벌로 끼워 넣기 — 덱의 발표자 보기 · 화법 노트 · 카톡 · 수업이 그대로 돕니다 ── */
A.T.fp = { n:'재무설계 10장', ico:'🧭', c:'#1B64DA', g:'재무설계', hook:'「지금 이대로 괜찮을까요?」', why:'재무설계 한 편 — 진단에서 실행까지',
  s: S.map(sl => Object.assign({}, sl, { src: typeof sl.src === 'function' ? '' : (sl.src || '') })) };
Object.assign(A.KIND, { open:'시작', real:'현실', dx:'진단', rx:'처방', go:'실행' });
const srcOf0 = A.srcOf;
A.srcOf = (trk, i) => (trk === 'fp' && S[i] && typeof S[i].src === 'function') ? S[i].src() : srcOf0(trk, i);
A.NOTES.fp = { book:'없음 — 장마다 노트가 대본입니다', s:[
  ['상품 얘기는 잠깐 미뤄 두고, 20분쯤 괜찮으세요?', '진단 넷, 처방 셋, 실행 하나 — 열 장이면 끝나요.', '첫 장부터 상품 이름을 꺼내지 않아요.'],
  ['노후 준비, 주변 분들은 어떻게 하고 계세요?', '준비한다는 분은 많지만, 연금으로 스스로 만드는 분은 드물어요.', '통계는 화면의 출처대로만 말해요.'],
  ['한 달 뒤에 얼마 남는지, 감으로는 어떠셨어요?', '남는 돈이 어디에도 정해져 있지 않으면 그냥 쓰여요.', '지출을 탓하지 않아요 — 숫자만 같이 봐요.'],
  ['여섯 개 중에 어디가 제일 눈에 들어오세요?', '빨간 곳부터 같이 볼게요. 기준은 저희 상담 기준이에요.', '「공식 기준」 이라고 말하지 않아요.'],
  ['은퇴 뒤 한 달, 며칠쯤 준비돼 있을 것 같으세요?', '30일 중 준비된 날만큼만 칠해 봤어요.', '모르는 칸을 0 으로 말하지 않아요 — 「확인」 이에요.'],
  ['대출이랑 아이 학비, 몇 살쯤 끝날 것 같으세요?', '빨간 부분은 은퇴 뒤에도 연금에서 먼저 나가는 돈이에요.', '대출 조건은 금융기관 심사에 따른다고 말해요.'],
  ['수익률, 어느 쪽이 마음 편하세요?', '수익률은 약속할 수 없어서 세 가지로 보여 드려요. 가장 비싼 건 시간이에요.', '예시 수익률을 「받으실 금액」 으로 말하지 않아요.'],
  ['집은 매달 얼마까지 갚으면 마음이 편하세요?', '은행 한도가 아니라 생활이 버티는 만큼으로, 은퇴 전에 끝나게요.', '대출 한도 · 금리를 단정하지 않아요.'],
  ['이 돈, 언제 쓰실 돈이에요?', '쓸 때를 먼저 정하면 그릇이 정해져요.', '세금은 「요건 충족 시」 를 빼지 않아요 · 원금 손실 가능성을 말해요.'],
  ['이 중에 오늘 바로 시작할 수 있는 건 어떤 거예요?', '오늘은 첫 번째 한 가지와 다음 만날 날만 정해요.', '그 자리에서 계약을 재촉하지 않아요.']] };
A.CARDS.fp = ['은퇴 뒤 한 달, 지금 준비로 며칠이 채워질까요?', '대출과 아이 학비, 은퇴 전에 다 끝날까요?'];
A.LESSONS.fp = { obj:[['「재무설계는 돈 많은 사람이 하는 거 아니에요?」', '오히려 반대예요. 남는 돈이 적을수록 어디에 먼저 둘지가 중요해요. 열 장이면 돼요.'],
    ['「연금은 나중에 생각할게요.」', '그럴 수 있어요. 다만 같은 돈이라도 5년 미루면 매달 받는 돈이 이만큼 줄어요 — 숫자만 보고 정하세요.'],
    ['「대출부터 다 갚고 할래요.」', '좋은 순서예요. 그래서 대출이 은퇴 전에 끝나는지부터 같이 봤어요. 비상금은 그 전에 조금이라도요.']],
  quiz:[['노후 빈칸을 말할 때 「준비된 돈」 은?', ['고객이 적은 숫자로 셈한 것', '평균값으로 채운 것', '모르면 0'], 0, '모르는 칸을 0 으로 세지 않고, 적어 준 숫자만 씁니다.'],
        ['처방 ① 표의 수익률은?', ['상품 수익률', '가정(예시)', '약속된 수익률'], 1, '예시 가정이에요. 실제 수령액은 상품 제안서의 표로만 말해요.']] };
A.ORDER_FP = ['fp'];

const CSS = `
.fp-g{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.fp-gi{background:#F7F9FB;border-radius:16px;padding:12px 14px}
.fp-gt{display:flex;justify-content:space-between;align-items:center;gap:6px}
.fp-gt b{font-size:clamp(13px,1.8vh,18px)}
.fp-bd{font-size:12px;font-weight:800;border-radius:99px;padding:2px 8px;color:#fff}
.fp-bd.good{background:#03B26C}.fp-bd.warn{background:#C46A00}.fp-bd.bad{background:#E5484D}.fp-bd.unk{background:#6B7684}
.fp-gv{font-size:clamp(20px,3.2vh,34px);font-weight:800;margin:4px 0}
.fp-bar{position:relative;height:8px;border-radius:99px;background:#E5E8EB}
.fp-bar i{position:absolute;left:0;top:0;bottom:0;border-radius:99px}
.fp-bar u{position:absolute;top:-4px;bottom:-4px;width:2px;background:#0F2A4A}
.fp-gi small{display:block;font-size:clamp(11px,1.4vh,13px);color:#4E5968;margin-top:6px}
.fp-tight .at-stats{margin-bottom:8px}.fp-tight .at-stat{padding:8px 6px}.fp-tight .at-stat b{font-size:clamp(18px,2.8vh,30px)}
.fp-tight .at-t td{padding:6px 8px;line-height:1.4}.fp-tight .at-say{margin-top:8px}
.fp-tl .at-svg{max-height:18vh}
@media (max-width:1100px) and (min-aspect-ratio:5/4){.fp-tight .at-stats{display:none}}
.fp-road{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:12px}
.fp-road>div{background:#F7F9FB;border-radius:14px;padding:12px 14px}
.fp-road b{font-size:clamp(14px,1.9vh,18px);color:#1B64DA}
.fp-road ul{margin:6px 0 0 18px;padding:0;font-size:clamp(13px,1.7vh,17px);line-height:1.6}
@media (max-width:640px){.fp-g{grid-template-columns:1fr 1fr}.fp-road{grid-template-columns:1fr}}
`;
function css(){ A.css(); if (document.getElementById('apexFpCss')) return; const st = document.createElement('style'); st.id = 'apexFpCss'; st.textContent = CSS; document.head.appendChild(st); }

/* 계산기 메뉴의 「바로 가기」 — 이름(m)이 붙은 장만 · 이름 · 그림 · 장 번호는 위 열 장 한 곳에서 */
const chapters = () => S.map((sl, i) => sl.m ? {i, m:sl.m, i3:sl.i3} : null).filter(Boolean);
/* 재무 목표 여섯 — 쉬운 상담 · 새 계산기가 같이 씁니다(5번). g 는 지표의 g 와 짝(고칠 순서에서 고르신 목표 먼저) */
const GOALS = [
  {k:'retire', ic:'🏖', t:'노후 생활비', d:'은퇴 뒤 매달 받을 돈'},
  {k:'emerg',  ic:'🛟', t:'비상금', d:'급할 때 안 깨는 돈'},
  {k:'invest', ic:'📈', t:'목돈 굴리기', d:'투자 · 배당 · 달러'},
  {k:'house',  ic:'🏠', t:'집 · 대출', d:'대출을 언제 끝내나'},
  {k:'kids',   ic:'🎓', t:'자녀 교육 · 독립', d:'교육비와 노후가 겹치나'},
  {k:'estate', ic:'🎁', t:'물려주기', d:'남길 때 드는 세금·현금'}
];
/* 만원 칸 지키기 — 원으로 적으면 만 배(4번). 매달 칸 1억 · 쌓인 돈 칸 1,000억 이상이면 원으로 본 것. 고친 값을 돌려주고, 아니면 null */
const MAN_LIM = { m:10000, a:10000000 };
const manFix = (v, kind) => (isFinite(v) && v >= MAN_LIM[kind]) ? Math.round(v / 10000) : null;
window.APEX_FP = { MAN_LIM, manFix, GOALS, chapters, calc, indicators, priorities, allocate, HOW, COL, WORD, fmtV, LIVE_TO, KID_INDEP, RATES, css, n: S.length };
})();
