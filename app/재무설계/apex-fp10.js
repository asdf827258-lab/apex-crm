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
  /* 판 X724 — 퇴직연금 예상(월 · retp)을 적으면 함께 셉니다. 비우면 빼고 세고 그렇다고 밝힙니다(1번) */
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

/* ── 처방 셈 한 곳(판 X702) — 10장 처방 ① · ② · 자세히 · 새 계산기 카드가 같은 숫자를 부릅니다(5번) ── */
function rxPen(c, k){ if (c.workYrs == null || c.goal == null || c.have == null) return null;
  const al = allocate(c, indicators(c)), pm = k.pm > 0 ? k.pm : (al.pen || 0), own = k.pm > 0;
  const rows = RATES.map(r => { const f = A.fv(pm, c.workYrs, r), po = A.pay(f, c.payYrs, r); return { r, f, po, fill: c.goal ? Math.min(100, Math.round((c.have + po) / c.goal * 100)) : null }; });
  const late = c.workYrs > 5 ? A.pay(A.fv(pm, c.workYrs - 5, 2), c.payYrs, 2) : null, now2 = A.pay(A.fv(pm, c.workYrs, 2), c.payYrs, 2);
  return { pm, own, rows, late, now2 }; }
function rxLoan(c, k){ if (c.inc == null || c.sp == null) return null;
  const canPay = Math.max(0, Math.round(Math.max(0, c.left) * k.s / 100)) + c.lp, loan = A.pvAnnuity(canPay, k.y, k.r);
  return { canPay, loan, room: c.debt > 0 ? loan - c.debt : null }; }
/* 상태 말 — 화면에 적는 판정 낱말(새 계산기). 10장 · 쉬운 상담은 WORD(쉬운 말)를 그대로 씁니다 */
const GRADE = {good:'양호', warn:'보완', bad:'우선', unk:'확인 필요'};
/* 목돈 그릇 — 10장 처방 ③ 표와 새 계산기가 같은 줄을 씁니다(5번) */
const VESSELS = [
  ['🏦 연금저축 · IRP', '노후에 쓸 돈', '세액공제 · 연금으로 받을 때 세금이 가벼움(요건 충족 시)', '중간에 꺼내면 혜택을 돌려줄 수 있어요'],
  ['🧺 ISA', '몇 해 안에 쓸 목돈', '예금 · ETF를 한 계좌에, 세금 혜택(요건 충족 시)', '의무 기간 · 한도'],
  ['📈 지수 ETF', '오래 굴릴 돈', '넓게 나눠 시장을 따라가요', '오르내림 · 원금 손실 가능'],
  ['💰 배당주 · 배당 ETF', '매달 받고 싶은 돈', '배당이 현금으로 들어와요', '배당은 줄 수 있어요'],
  ['💵 달러 자산', '나눠 둘 돈', '원화가 약할 때 버팀목', '환율이 반대면 원화로 손해']];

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
  /* 판 X756 — 첫 장은 차례 소개가 아니라 <b>고객이 자기 입으로</b> 필요를 말하는 장(니즈환기). 답은 뒤 장 셈과 끝 장 「오늘 정리」 로 이어집니다 */
  { k:'open', m:'먼저 여쭤보기', i3:'compass', h:'은퇴하고 나면,<br>어떤 한 달을<br>보내고 싶으세요?', body: x => askHTML(x) },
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
      const { pm, rows: R, late, now2 } = rxPen(c, k), rows = R.map(o => [`연 ${o.r}%`, man(o.f), man(o.po), o.fill != null ? o.fill + '%' : '—']);
      return U.say(`매달 <b>${man(pm)}</b>을 은퇴까지 <b>${c.workYrs}년</b> 넣고, 은퇴부터 ${LIVE_TO}세까지 나눠 받는다고 셌어요.`) +
        U.table(['연 수익률 가정', '은퇴 때 쌓인 돈', '매달 더 받는 돈', '빈칸 채움'], rows) +
        (late != null ? U.say(`<b class="r">5년 미루면</b> 같은 돈으로 매달 받는 돈이 <b>${man(now2)} → <span class="r">${man(late)}</span></b>(연 2% 예시) — 연금에서 가장 비싼 건 <b>시간</b>이에요.`) : '') +
        `<div class="at-knobs">${U.knob('pm', '매달 넣을 돈(만원 · 0 이면 남는 돈에서 셈)', k.pm, '만원', 5)}</div>`; },
    src: () => '단순 복리 예시 — 상품 수익률이 아니며 사업비 · 세금 · 물가를 빼지 않았습니다. 실제 수령액은 상품 제안서의 표로만 말씀드립니다.' },
  { k:'rx', m:'집 · 대출 · 교육', i3:'house', h:'처방 ② 집 · 대출 · 교육 —<br>갚을 수 있는 만큼, 은퇴 전에', knobs:{r:4, y:30, s:70}, body: (x, k) => {
      const c = calc(x, k); if (c.inc == null || c.sp == null) return U.need('들어오는 돈 · 생활비를 채우면 갚을 수 있는 돈을 셉니다');
      const { canPay, loan } = rxLoan(c, k);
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
        U.table(['그릇', '어떤 돈에', '좋은 점', '조심할 점'], VESSELS) +
        U.say(c.left > 0 ? `남는 돈에서 목돈 · 투자 몫은 매달 약 <b>${man(al.inv)}</b>(출발값) — 그릇은 <b>쓸 때</b>를 먼저 정하고 고르세요.` : '매달 남는 돈이 생기면 그릇을 고를 수 있어요 — 남는 돈부터 만들어요.') + '</div>'; },
    src: () => A.FACTS.t.src + ' · 세제는 요건 충족 시의 경우이며 판단은 세무 전문가와 함께합니다 · 원금 손실이 날 수 있는 상품이 있습니다' },
  /* 판 X756 — 끝 장은 통보(「이 순서로 하시면 됩니다」)가 아니라 <b>고르게 해서</b> 마무리하는 장(클로징). 「지금 이대로」 를 같은 자로 나란히 둡니다 */
  { k:'go', m:'오늘 정리', i3:'check', h:'세 가지 중,<br>마음 편한 쪽을<br>골라 주세요', body: x => closeHTML(x),
    src: () => '세 안은 매달 남는 돈에서 셈한 출발값 · 받는 돈은 연 2% 단순 복리 예시(은퇴~90세 나눠 받기 · 물가 · 사업비 · 세금 미반영)로 확정 금액이 아닙니다. 보험료 · 수령액은 상품 제안서와 심사 결과에 따릅니다.' }
];

/* ── 트랙 한 벌로 끼워 넣기 — 덱의 발표자 보기 · 화법 노트 · 카톡 · 수업이 그대로 돕니다 ── */
A.T.fp = { n:'재무설계 10장', ico:'🧭', c:'#1B64DA', g:'재무설계', hook:'「지금 이대로 괜찮을까요?」', why:'재무설계 한 편 — 진단에서 실행까지',
  s: S.map(sl => Object.assign({}, sl, { src: typeof sl.src === 'function' ? '' : (sl.src || '') })) };
Object.assign(A.KIND, { open:'먼저 여쭤볼게요', real:'현실', dx:'진단', rx:'처방', go:'오늘 정리' });
const srcOf0 = A.srcOf;
A.srcOf = (trk, i) => (trk === 'fp' && S[i] && typeof S[i].src === 'function') ? S[i].src() : srcOf0(trk, i);
A.NOTES.fp = { book:'없음 — 장마다 노트가 대본입니다', s:[
  ['은퇴하고 나면, 어떤 하루를 보내고 싶으세요?', '세 가지만 여쭤볼게요. 정답은 없고, 고르신 답이 마지막 장에 그대로 다시 나와요. 점수는 왜 그 점수인지 한 번 더 여쭤봐요.', '답을 대신 골라 드리지 않아요 — 고객님이 직접 누르시게 해요 · 상품 이름은 꺼내지 않아요.'],
  ['노후 준비, 주변 분들은 어떻게 하고 계세요?', '준비한다는 분은 많지만, 연금으로 스스로 만드는 분은 드물어요.', '통계는 화면의 출처대로만 말해요.'],
  ['한 달 뒤에 얼마 남는지, 감으로는 어떠셨어요?', '남는 돈이 어디에도 정해져 있지 않으면 그냥 쓰여요.', '지출을 탓하지 않아요 — 숫자만 같이 봐요.'],
  ['여섯 개 중에 어디가 제일 눈에 들어오세요?', '빨간 곳부터 같이 볼게요. 기준은 저희 상담 기준이에요.', '「공식 기준」 이라고 말하지 않아요.'],
  ['은퇴 뒤 한 달, 며칠쯤 준비돼 있을 것 같으세요?', '30일 중 준비된 날만큼만 칠해 봤어요.', '모르는 칸을 0 으로 말하지 않아요 — 「확인」 이에요.'],
  ['대출이랑 아이 학비, 몇 살쯤 끝날 것 같으세요?', '빨간 부분은 은퇴 뒤에도 연금에서 먼저 나가는 돈이에요.', '대출 조건은 금융기관 심사에 따른다고 말해요.'],
  ['수익률, 어느 쪽이 마음 편하세요?', '수익률은 약속할 수 없어서 세 가지로 보여 드려요. 가장 비싼 건 시간이에요.', '예시 수익률을 「받으실 금액」 으로 말하지 않아요.'],
  ['집은 매달 얼마까지 갚으면 마음이 편하세요?', '은행 한도가 아니라 생활이 버티는 만큼으로, 은퇴 전에 끝나게요.', '대출 한도 · 금리를 단정하지 않아요.'],
  ['이 돈, 언제 쓰실 돈이에요?', '쓸 때를 먼저 정하면 그릇이 정해져요.', '세금은 「요건 충족 시」 를 빼지 않아요 · 원금 손실 가능성을 말해요.'],
  ['처음에 「한 달 얼마면 편하다」 하셨죠 — 네 칸 중에 어느 쪽이 마음 편하세요?', '「지금 이대로」 도 같은 자로 나란히 뒀어요. 고르시면 그 금액으로 제안서 표를 받아 다음에 숫자를 다시 확인해요. 오늘 안 고르셔도 괜찮아요.', '재촉하지 않아요 · 예시 수익률을 「받으실 금액」 으로 말하지 않아요 · 보험료 · 수령액은 제안서와 심사 결과에 따른다고 말해요.']] };
A.CARDS.fp = ['은퇴 뒤 한 달, 지금 준비로 며칠이 채워질까요?', '대출과 아이 학비, 은퇴 전에 다 끝날까요?'];
A.LESSONS.fp = { obj:[['「재무설계는 돈 많은 사람이 하는 거 아니에요?」', '오히려 반대예요. 남는 돈이 적을수록 어디에 먼저 둘지가 중요해요. 열 장이면 돼요.'],
    ['「연금은 나중에 생각할게요.」', '그럴 수 있어요. 다만 같은 돈이라도 5년 미루면 매달 받는 돈이 이만큼 줄어요 — 숫자만 보고 정하세요.'],
    ['「대출부터 다 갚고 할래요.」', '좋은 순서예요. 그래서 대출이 은퇴 전에 끝나는지부터 같이 봤어요. 비상금은 그 전에 조금이라도요.'],
    ['「생각해 볼게요.」', '그럼요, 천천히 보셔도 돼요. 어떤 게 제일 마음에 걸리세요? 금액이세요, 아니면 아직 잘 모르겠는 부분이세요?'],
    ['「지금은 좀 부담돼요.」', '그래서 가볍게 안도 같이 뒀어요. 「지금 이대로」 와 며칠 차이인지만 한 번 보실래요?'],
    ['「다른 데도 알아볼게요.」', '좋아요, 꼭 비교해 보세요. 오늘 화면을 그대로 드릴게요 — 같은 자(30일 중 며칠)로 견줘 보시면 쉬워요.']],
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
function css(){ A.css(); if (document.getElementById('apexFpCss')) return; const st = document.createElement('style'); st.id = 'apexFpCss'; st.textContent = CSS + DEEP_CSS + CLOSE_CSS; document.head.appendChild(st); }

/* 계산기 메뉴의 「바로 가기」 — 이름(m)이 붙은 장만 · 이름 · 그림 · 장 번호는 위 열 장 한 곳에서 */
const chapters = () => S.map((sl, i) => sl.m ? {i, m:sl.m, i3:sl.i3, k:sl.k, deep:sl.deep} : null).filter(Boolean);   /* k · deep — 계산기 메뉴가 그 장을 어느 칸 밑에 둘지 읽습니다(판 X754) */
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
/* 실행 계획 한 곳(판 X702) — 10장의 실행 장과 새 계산기의 실행 카드가 같은 것을 부릅니다(5번) */
function plan(x){
  x = x || {}; const c = calc(x), I = indicators(c), P = priorities(I, String(x.goals || '').split(',').filter(Boolean));   /* 고르신 목표가 오면 그 순서를 먼저 */
  const D30 = []; if (c.nps == null) D30.push('국민연금공단에서 예상 연금액 조회'); if (c.have == null) D30.push('연금 · IRP · 퇴직금 쌓인 돈 확인');
  if (!c.noLoan && !has(x.loanYrs)) D30.push('대출 서류로 남은 기간 · 금리 확인'); if (c.edu == null) D30.push('교육비 · 막내 나이 적기'); if (!D30.length) D30.push('은퇴 생활비를 가족과 함께 정하기');
  const D90 = P.slice(0, 2).map(p => HOW[p.k][0]); if (!D90.length) D90.push('지금 구조 유지');
  return { P, D30, D90, D365: ['지표 여섯 다시 재기', '소득 · 가족 변화 반영'] };
}
/* ══ 니즈환기 → 클로징 한 곳(판 X756) ═══════════════════════════════════════════════
   사장님 말씀 2026-12-06 「발표덱에 있는 상담자료 고객에게 <b>니즈환기 그리고 클로징까지</b> 제대로 만들고 싶어」.
   손대기 전: 10장이 진단 · 처방 · 실행만 말했습니다 — 고객이 <b>자기 입으로</b> 필요를 말하는 장도, <b>고르게 해서</b>
   마무리하는 장도 없었습니다. 첫 장은 「열 장으로 정리했어요」(차례 소개), 끝 장은 「이 순서로 하시면 됩니다」(통보).
   이제 —
     1장 「먼저 여쭤볼게요」 : Q1 한 달 생활비 · Q2 마음 쓰이는 것(GOALS · 누른 순서 = 고칠 순서) · Q3 지금 준비 점수
     10장 「오늘 정리」     : 고객님이 하신 말 그대로 → <b>지금 이대로</b> 와 세 안(가볍게 · 권장 · 든든하게)을 나란히 → 다음 걸음 셋
   ★ 세 안은 <b>남는 돈 기준</b> — 권장 = 남는 돈에서 연금 몫(allocate · rxPen 그대로), 가볍게 0.6배 · 든든하게 1.5배(남는 돈을 넘지 않게).
     받는 돈은 처방 ① 과 같은 연 2% 예시(now2)이고 「예시」 라고 적습니다. 남는 돈이 없으면 안을 세우지 않습니다(1번).
   ★ 그리기도 여기 한 곳 — 상담덱(10장)과 새 계산기(보여 주기 카드)가 같은 askHTML · closeHTML 을 부릅니다(5번).
     누름은 data-ask 로만 알리고, 답을 어디에 담을지는 그 창이 정합니다(상담덱 = ctx · 계산기 = S).
   ★ 재촉하지 않습니다 — 「오늘 안 고르셔도 괜찮아요」 · 보험료 · 수령액은 상품 제안서와 심사 결과에 따른다는 말을 빼지 않습니다(2번).
   지키는 자: check-fpclose ═══════════════════════════════════════════════════════════════ */
const ASK_GOAL = [150, 200, 250, 300, 400];   /* Q1 고르기 칸(만원 · 오늘 돈) — 고객이 적은 금액이 여기 없으면 그 금액도 한 칸으로 섭니다 */
const askOf = x => { x = x || {}; return { goal: has(x.goal) ? x.goal : null, goals: String(x.goals || '').split(',').filter(k => GOALS.some(g => g.k === k)),
  score: has(x.score) && x.score >= 1 && x.score <= 10 ? Math.round(x.score) : null, pick: has(x.pick) ? Math.round(x.pick) : null }; };
const askBtn = (k, v, on, t) => `<button type="button" class="fp-ch${on ? ' on' : ''}" data-ask="${k}" data-v="${esc(v)}" aria-pressed="${on}">${t}</button>`;
function askHTML(x){
  const a = askOf(x), G = ASK_GOAL.concat(a.goal != null && !ASK_GOAL.includes(a.goal) ? [a.goal] : []).sort((p, q) => p - q);
  return `<div class="fp-ask">
    <div class="fp-q"><p><em>Q1</em>은퇴하고 나서, 한 달에 얼마면 마음이 편하실까요?</p><div class="fp-chs">${G.map(v => askBtn('goal', v, v === a.goal, man(v))).join('')}</div></div>
    <div class="fp-q"><p><em>Q2</em>돈 걱정 중에, 제일 마음 쓰이는 건 뭐예요? <small>여러 개 · 누른 순서대로</small></p><div class="fp-chs">${GOALS.map(g => { const r = a.goals.indexOf(g.k);
      return askBtn('goals', g.k, r >= 0, (r >= 0 ? `<i>${r + 1}</i>` : '') + esc(g.t)); }).join('')}</div></div>
    <div class="fp-q"><p><em>Q3</em>지금 준비에 점수를 주신다면, 10점 중 몇 점쯤이세요?</p><div class="fp-chs fp-sc">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(v => askBtn('score', v, v === a.score, v)).join('')}</div></div>
    <p class="fp-tip">정답은 없어요 — 고르신 답은 마지막 장 「오늘 정리」 에 고객님 말 그대로 다시 나와요</p></div>`;
}
/* 고객님이 하신 말 — 고르지 않은 것은 「아직」 이라고 적습니다(지어 채우지 않음 · 1번) */
function saidHTML(x){
  const a = askOf(x), nm = k => (GOALS.find(g => g.k === k) || {}).t || k;
  const L = [a.goal != null ? `한 달 <b>${man(a.goal)}</b>이면 편하다` : '한 달 생활비 — <u>아직</u>',
    a.goals.length ? `마음 쓰이는 것 ${a.goals.slice(0, 3).map((k, i) => `<b>${i + 1} ${esc(nm(k))}</b>`).join(' · ')}` : '마음 쓰이는 것 — <u>아직</u>',
    a.score != null ? `지금 준비 <b>${a.score}점</b>` : '준비 점수 — <u>아직</u>'];
  return `<div class="fp-said"><span class="fp-said-h">오늘 고객님이 하신 말</span>${L.map(t => `<span>${t}</span>`).join('')}</div>`;
}
/* 세 안 — 「지금 이대로」 를 맨 앞에 두고 같은 자로 잽니다. 셈은 처방 ① 의 rxPen 그대로(5번) */
function closeOpts(c){
  const r = rxPen(c, {}); if (!r || !(c.left > 0) || !(r.pm > 0) || !c.goal) return null;
  const r5 = v => Math.max(5, Math.round(v / 5) * 5), cap = Math.max(5, Math.floor(c.left / 5) * 5), base = Math.min(cap, r5(r.pm));
  const L = [['지금 이대로', 0], ['가볍게', Math.min(cap, r5(base * 0.6))], ['권장', base], ['든든하게', Math.min(cap, r5(base * 1.5))]];
  const out = [], seen = {};
  L.forEach(([t, pm]) => { if (seen[pm]) return; seen[pm] = 1; const po = pm ? rxPen(c, {pm}).now2 : 0;
    out.push({ t, pm, po, rec: t === '권장', days: daysOf(c.have + po, c.goal), base: daysOf(c.have, c.goal) }); });
  return out;
}
const dots30 = (base, days) => `<span class="fp-d" aria-hidden="true">${Array.from({length:30}, (_, i) => `<i class="${i < base ? 'h' : i < days ? 'n' : ''}"></i>`).join('')}</span>`;
function closeHTML(x){
  x = x || {}; const c = calc(x), a = askOf(x), O = closeOpts(c), pl = plan(x), pk = O && a.pick != null && O[a.pick] ? O[a.pick] : null;
  const opts = O ? `<div class="fp-opts">${O.map((o, i) => `<button type="button" class="fp-op${o.pm ? '' : ' now'}${o.rec ? ' rec' : ''}${a.pick === i ? ' on' : ''}" data-ask="pick" data-v="${i}" aria-pressed="${a.pick === i}">
      ${o.rec ? `<span class="fp-tag">남는 돈 ${man(c.left)} 기준</span>` : ''}<span class="fp-op-t">${o.t}</span><b class="fp-op-v">${o.pm ? '월 ' + man(o.pm) : '0원'}</b>${dots30(o.base, o.days)}
      <span class="fp-op-s">은퇴 뒤 30일 중 <b>${o.days}일</b></span><span class="fp-op-s">${o.pm ? `매달 더 받는 돈 약 ${man(o.po)}` : `빈 <b class="r">${30 - o.days}일</b>은 저축 · 가족에게서`}</span></button>`).join('')}</div>`
    : `<div class="at-need">📝 ${c.left != null && c.left <= 0 ? '매달 남는 돈이 생기면 세 안을 셉니다 — 오늘은 남는 돈부터 만드는 길을 정해요' : '나이 · 은퇴 나이 · 생활비 · 들어오는 돈 · 국민연금을 채우면 세 안을 셉니다'}</div>`;
  const step1 = pk ? (pk.pm ? `고르신 <b>「${pk.t} · 월 ${man(pk.pm)}」</b> 으로 상품 제안서 표 받아 보기` : '<b>지금 이대로</b> — 오늘은 숫자만 가져가세요. 다음에 다시 봐요')
    : '네 칸 중 마음 가는 쪽을 눌러 주세요 — <b>오늘 안 고르셔도 괜찮아요</b>';
  return saidHTML(x) + opts + `<div class="fp-next">
    <div><b>① 오늘</b><span>${step1}</span><small>보험료 · 수령액은 상품 제안서와 심사 결과에 따릅니다</small></div>
    <div><b>② 30일 안 · 확인</b><span>${pl.D30.slice(0, 2).map(esc).join(' · ')}</span></div>
    <div><b>③ 90일 · 1년</b><span>${pl.D90.slice(0, 2).map(esc).join(' · ')} → 1년 뒤 다시 재기</span></div></div>`;
}
const CLOSE_CSS = `
.fp-ask{display:grid;gap:10px}
.fp-q{background:#fff;border:1px solid var(--pb-line,#E5E8EB);border-radius:16px;padding:12px 16px}
.fp-q p{font-size:clamp(15px,2.2vh,21px);font-weight:800;color:var(--pb-navy,#0F2A4A);margin:0 0 8px;line-height:1.35}
.fp-q p em{font-style:normal;color:var(--pb-goldT,#8A6A2B);margin-right:6px}.fp-q p small{font-size:13px;font-weight:600;color:var(--pb-sub,#4E5968)}
.fp-chs{display:flex;flex-wrap:wrap;gap:6px}
.fp-ch{min-height:40px;padding:6px 14px;border-radius:99px;border:1px solid var(--pb-line,#E5E8EB);background:var(--pb-ivory,#F7F9FB);font:inherit;font-size:clamp(14px,1.9vh,17px);font-weight:700;color:var(--pb-sub,#4E5968);cursor:pointer}
.fp-ch:hover{border-color:var(--pb-gold,#B08D57)}
.fp-ch.on{background:var(--pb-navy,#0F2A4A);border-color:var(--pb-navy,#0F2A4A);color:#fff}
.fp-ch i{font-style:normal;display:inline-grid;place-items:center;width:20px;height:20px;border-radius:99px;background:var(--pb-gold,#B08D57);color:#fff;font-size:12px;margin-right:6px}
.fp-sc .fp-ch{min-width:40px;padding:6px 0}
.fp-tip{font-size:13px;color:var(--pb-goldT,#8A6A2B);background:var(--pb-goldL,#FBF6EC);border-radius:10px;padding:7px 12px;margin:0}
.fp-said{display:flex;flex-wrap:wrap;align-items:center;gap:4px 14px;background:var(--pb-goldL,#FBF6EC);border-radius:12px;padding:8px 14px;font-size:clamp(13px,1.8vh,16px);color:var(--pb-ink,#191F28);margin-bottom:10px}
.fp-said-h{font-weight:800;color:var(--pb-goldT,#8A6A2B)}.fp-said b{color:var(--pb-navy,#0F2A4A)}.fp-said u{text-decoration:none;color:var(--pb-mute,#8B95A1)}
.fp-opts{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:10px}
.fp-op{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;background:#fff;border:1.5px solid var(--pb-line,#E5E8EB);border-radius:16px;padding:14px 8px 10px;font:inherit;color:inherit;cursor:pointer;text-align:center}
.fp-op:hover{border-color:var(--pb-gold,#B08D57)}
.fp-op.now{background:#F7F7F8}.fp-op.rec{border:2px solid var(--pb-gold,#B08D57)}
.fp-op.on{border:2.5px solid var(--pb-navy,#0F2A4A);box-shadow:0 6px 16px rgba(15,42,74,.12)}
.fp-tag{position:absolute;top:-10px;left:50%;transform:translateX(-50%);white-space:nowrap;background:var(--pb-gold,#B08D57);color:#fff;font-size:11px;font-weight:800;border-radius:99px;padding:2px 8px}
.fp-op-t{font-size:clamp(13px,1.8vh,16px);font-weight:800;color:var(--pb-sub,#4E5968)}
.fp-op-v{font-size:clamp(18px,3vh,30px);font-weight:800;color:var(--pb-navy,#0F2A4A)}
.fp-op-s{font-size:clamp(12px,1.6vh,14px);color:var(--pb-sub,#4E5968);line-height:1.35}.fp-op-s b{color:var(--pb-navy,#0F2A4A)}.fp-op-s b.r{color:#C8343B}
.fp-d{display:grid;grid-template-columns:repeat(30,1fr);gap:1.5px;width:100%;margin:4px 0}
.fp-d i{height:16px;border-radius:2px;background:#fff;border:1px dashed rgba(200,52,59,.45)}.fp-d i.h{background:var(--pb-navy,#0F2A4A);border:0}.fp-d i.n{background:#03B26C;border:0}
.fp-next{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.fp-next>div{background:#F7F9FB;border-radius:12px;padding:9px 12px;font-size:clamp(13px,1.7vh,15px);line-height:1.45}
.fp-next b{display:block;color:var(--pb-navy,#0F2A4A)}.fp-next span b{display:inline}.fp-next small{display:block;font-size:11.5px;color:var(--pb-sub,#4E5968);margin-top:3px}
@media (max-width:640px){.fp-opts{grid-template-columns:1fr 1fr}.fp-next{grid-template-columns:1fr}}
@media print{.fp-ch,.fp-op{cursor:default}}
`;
/* ══ 🔍 자세히 — 장마다 「쉬운 겉 · 전문가 속」 (판 X689) ═══════════════════════════════════
   사장님 말씀 2026-12-02 「많이 쉬워졌는데 하나 전문성은 유지하되, 세부적인 도움을 줄수있는것들을 쉽게 풀어줘야한다고」.
   겉(쉬운 물음 · 한눈 숫자 · 그림)은 그대로 두고, 펼치면 넷이 섭니다 —
     🧮 how   이 숫자는 이렇게 셌어요 — 고객 숫자를 넣은 식(셈은 위의 calc · indicators · allocate 한 곳 · 5번)
     📖 words 어려운 말 — 한 줄 풀이(★ 숫자 없음 — 한도 · 세율 · 나이는 바뀌는 값이라 적지 않음 · 2번)
     ✅ todo  이렇게 해 보세요 — 어디서 무엇을 확인하나(기관 · 서비스 이름만 · 주소는 적지 않음)
     ⚠️ care  조심할 점 — 요건 충족 시 · 심사 결과 · 단순 셈이라는 것(1 · 2번)
   숫자가 비면 식을 세우지 않고 「채우면 셈이 섭니다」 라고 말합니다(1번). ═══════════════════════════════════════════ */
const pc = (a, b) => (a != null && b) ? Math.round(a / b * 100) : null;
const WANT = t => `<span class="fp-dz">${t}을(를) 입력하면 계산됩니다</span>`;
function deep(i, x, kn){
  x = x || {}; const sl = S[i]; if (!sl) return null;
  const k = Object.assign({}, sl.knobs || {}, kn || {}), c = calc(x, k), I = indicators(c), al = allocate(c, I), w = man;
  const D = {
    0: { how:['오늘은 <b>진단 → 처방 → 실행</b> 차례로 봅니다. 상품 이름은 맨 끝, 고칠 순서가 정해진 뒤에 나옵니다.',
              '숫자는 고객님이 적어 주신 것만 씁니다. 모르는 칸은 0 이 아니라 「확인」 으로 남겨, 다음 만남 전에 채웁니다.'],
         words:[['재무설계', '돈의 목표 · 들어오고 나가는 흐름 · 쌓인 것 · 갚을 것을 한 장에 놓고, 무엇부터 할지 순서를 정하는 일'], ['오늘 돈', '물가가 오르기 전, 지금 가치로 적은 금액 — 화면의 금액은 모두 오늘 돈입니다']],
         todo:['최근 급여명세서 — 세금 · 공제가 빠진 실수령액', '은행 앱의 대출 잔액 · 금리 · 만기', '국민연금공단 「내 곁에 국민연금」 의 예상 연금액', '금융감독원 「통합연금포털」 의 퇴직연금 · 개인연금 쌓인 돈'],
         care:['오늘 숫자는 상담용 점검값이에요 — 확정 금액이 아닙니다.'] },
    1: { how:['위 통계는 화면 아래 <b>출처(기관 · 날짜)</b> 그대로입니다. 고객님 숫자로 바꾼 것은 아래 시간표 하나 — ' + (c.workYrs != null ? `버는 시간 <b>${c.workYrs}년</b> · 쓰기만 하는 시간 <b>${c.payYrs}년</b>(${LIVE_TO}세까지 가정)` : '나이 · 은퇴 나이를 채우면 셉니다') + '.'],
         words:[['연금 세 층', '국민연금(나라) · 퇴직연금(회사) · 개인연금(나) — 세 층을 합쳐야 은퇴 뒤 한 달이 섭니다'], ['부과방식', '지금 일하는 사람이 낸 돈으로 지금 받는 분께 드리는 방식 — 내 계좌에 쌓이는 구조가 아니에요'], ['소득대체율', '일할 때 벌던 돈 중 연금으로 받는 몫']],
         todo:['「통합연금포털」 에서 세 층을 한 번에 조회해 보세요 — 흩어진 퇴직연금 · 개인연금이 한 화면에 나옵니다'],
         care:['통계는 발표된 날짜 기준이라, 새 자료가 나오면 바뀝니다.'] },
    2: { how: c.inc == null || c.sp == null ? [WANT('들어오는 돈 · 생활비')] :
           [`남는 돈 = 들어오는 돈 <b>${w(c.inc)}</b> − 생활비 <b>${w(c.sp)}</b> − 대출 원리금 <b>${w(c.lp)}</b> = <b>${w(c.left)}</b>`,
            `저축 여력률 = 남는 돈 ÷ 들어오는 돈 = <b>${pc(c.left, c.inc)}%</b> (APEX 상담 기준 20% 이상이면 양호)`],
         words:[['세후 소득', '세금 · 공제가 빠지고 통장에 실제로 들어오는 돈'], ['고정지출 · 변동지출', '매달 같은 돈(관리비 · 통신비 · 원리금)과 달마다 다른 돈(식비 · 쇼핑)'], ['선저축', '월급날 저축 몫을 먼저 떼고, 남은 돈으로 생활하는 방식']],
         todo:['통장을 넷으로 나눠요 — 월급 → 생활비 · 비상금 · 목적자금 · 노후/투자', '월급날 다음 날 자동이체 — 남는 돈이 「남으면」 이 아니라 「먼저」 빠지게', '한 해에 한 번 나가는 돈(자동차세 · 명절 · 연납)은 달로 나눠 생활비에 넣어 두세요'],
         care:['생활비가 실제보다 적게 적히면 남는 돈이 부풀어요 — 카드 명세서 석 달 평균으로 맞춰 보세요.'] },
    3: { how: I.map(t => `${esc(t.t)} — ${({emerg:'쌓인 비상금 ÷ (생활비 + 대출 원리금)', save:'남는 돈 ÷ 들어오는 돈', debt:'대출 원리금 ÷ 들어오는 돈', loan:'대출 끝나는 나이 − 은퇴 나이', edu:'교육비 끝나는 나이 − 은퇴 나이', retire:'준비된 돈 ÷ 목표 생활비'})[t.k]} = <b>${fmtV(t)}</b> <span class="fp-dz">· 기준 ${t.base}</span>`),
         words:[['비상예비자금', '갑자기 일이 끊겨도 생활할 수 있는 돈 — 연금 · 투자와 떨어진 통장에'], ['부채 상환 비율', '들어오는 돈 중 원리금으로 나가는 몫 — 은행이 한도를 볼 때 쓰는 DSR 과 비슷하지만, 은행은 모든 대출을 한 해 단위로 따로 셉니다']],
         todo:['빨간 지표 하나만 오늘 정해요 — 여섯을 한꺼번에 고치지 않습니다', '회색 칸은 숫자가 빈 곳 — 다음 만남 전에 확인해 오시면 판정이 섭니다'],
         care:['기준선은 공식 기준이 아니라 APEX 상담 기준이에요 — 가정 형편에 맞춰 함께 바꿀 수 있어요.'] },
    4: { how: c.have == null || c.goal == null ? [WANT('목표 생활비 · 국민연금 · 쌓인 연금')] :
           (x.ready != null ? [`준비된 돈 = 계산기가 셈한 값 <b>${w(c.have)}</b> (국민연금 · 퇴직연금 · 개인연금 · 쌓인 돈)`] :
           [`준비된 돈 = 국민연금 <b>${w(c.nps)}</b> + 퇴직연금 <b>${x.retp != null ? w(x.retp) : '모름(제외하고 계산)'}</b> + 쌓인 연금 <b>${w(x.pacc)}</b> ÷ (${c.payYrs}년 × 12달) = <b>${w(c.have)}</b>`])
           .concat([`빈칸 = 목표 <b>${w(c.goal)}</b> − 준비 <b>${w(c.have)}</b> = <b>${w(c.gap)}</b> · 한 달 30일 중 준비된 날 <b>${daysOf(c.have, c.goal)}일</b>`]),
         words:[['국민연금 예상액', '지금까지 낸 기록으로 공단이 어림한 값 — 앞으로 더 내면 늘어요'], ['퇴직연금', '회사가 쌓아 주는 연금 — 퇴직 때 IRP 로 옮겨 연금으로 받을 수 있어요(요건 충족 시)'], ['오늘 돈', '물가가 오르기 전 지금 가치 — 실제 은퇴 때 금액은 더 커 보여요']],
         todo: [c.nps == null ? '「내 곁에 국민연금」 에서 예상 연금액을 조회해 칸을 채워요' : '', x.retp == null && x.ready == null ? '퇴직연금 예상액을 회사 담당 부서 · 「통합연금포털」 에서 확인하면 빈칸이 정확해져요' : '', '목표 생활비는 배우자와 함께 — 한 사람 숫자로 정하면 나중에 흔들려요'].filter(Boolean),
         care:['쌓인 돈을 은퇴부터 90세까지 똑같이 나눠 받는다는 단순 셈이에요 — 물가 · 수익률은 빼고 셌어요.'] },
    5: { how: c.age == null || c.rage == null ? [WANT('나이 · 은퇴 나이')] : [
           c.noLoan ? '대출이 없어요 — 겹칠 것이 없습니다.' : c.loanEnd == null ? WANT('대출 남은 기간(또는 남은 원금 · 갚는 돈)') :
             `대출 끝 = 지금 <b>${c.age}세</b> + 남은 기간 <b>${c.loanYrs}년</b>${c.loanEst ? ` <span class="fp-dz">(남은 원금 ${w(c.debt)}을 매달 ${w(c.lp)}씩, 연 ${k.r}% 원리금균등으로 갚는다고 어림)</span>` : ''} = <b>${c.loanEnd}세</b> → 은퇴 뒤 <b>${c.loanOver}년</b>`,
           c.edu == null ? WANT('자녀 교육비') : c.edu === 0 ? '교육비가 없어요.' : c.eduEnd == null ? WANT('막내 나이') : `교육비 끝 = 지금 <b>${c.age}세</b> + (독립 ${KID_INDEP}세 − 막내 <b>${c.kid}세</b>) = <b>${c.eduEnd}세</b> → 은퇴 뒤 <b>${c.eduOver}년</b>`],
         words:[['원리금균등', '매달 같은 돈을 갚는 방식 — 처음엔 이자 몫이 크고 원금은 천천히 줄어요'], ['중도상환수수료', '약속보다 일찍 원금을 갚을 때 은행이 받는 수수료 — 일정 기간이 지나면 없어지기도 해요'], ['변동금리 · 고정금리', '시장 금리에 따라 바뀌는 금리와, 정해진 기간 동안 그대로인 금리']],
         todo:['대출 약정서나 은행 앱에서 만기 · 금리 종류 · 중도상환수수료 기간을 확인해요', '교육비는 막내가 언제 독립할지 가족과 먼저 정해요 — 대학 · 유학 · 결혼 지원에 따라 크게 달라요'],
         care:['교육비는 지금 금액 그대로(물가 미반영) · 대출 조건은 금융기관 심사에 따릅니다.'] },
    6: (() => { const R = rxPen(c, k), ok = !!R, pm = R ? R.pm : 0;
         return { how: !ok ? [WANT('나이 · 은퇴 나이 · 목표 생활비 · 국민연금')] : [
           `매달 넣을 돈 <b>${w(pm)}</b> ${k.pm > 0 ? '(직접 정한 금액)' : `= 남는 돈 ${w(c.left)} 중 연금 몫(출발값)`}`,
           `은퇴 때 쌓인 돈 = 매달 ${w(pm)} × <b>${c.workYrs}년</b>, 연 수익률 0 · 2 · 4% 세 가지 가정의 복리`,
           `매달 더 받는 돈 = 쌓인 돈을 은퇴부터 ${LIVE_TO}세까지 <b>${c.payYrs}년</b> 동안 나눠 받는다고 셈`],
         words:[['복리', '이자에 또 이자가 붙는 것 — 기간이 길수록 차이가 커져서, 연금에서 가장 비싼 건 시간이에요'], ['연금저축 · IRP', '노후를 위해 모으는 계좌 — 넣을 때 세액공제, 연금으로 받을 때 세금이 가벼워요(요건 충족 시)'], ['DB형 · DC형', 'DB 는 회사가 굴려 퇴직 때 정해진 금액을, DC 는 회사가 넣어 주고 내가 굴려요']],
         todo:['회사 퇴직연금이 DB 인지 DC 인지 먼저 확인해요 — DC 면 운용을 같이 봐요', '매달 넣을 돈은 자동이체로 — 「남으면 넣기」 는 거의 안 남아요', '실제 수령액은 상품 제안서의 표로만 확인해요'],
         care:['단순 복리 예시예요 — 사업비 · 세금 · 물가를 빼지 않았고, 수익률은 약속이 아닙니다.', '세액공제 · 연금 과세는 요건 충족 시의 이야기이고, 판단은 세무 전문가와 함께합니다.'] }; })(),
    7: (() => { if (c.inc == null || c.sp == null) return { how:[WANT('들어오는 돈 · 생활비')], words:[], todo:[], care:[] };
         const { canPay, loan } = rxLoan(c, k);
         return { how:[`매달 갚을 수 있는 돈 = 남는 돈 <b>${w(Math.max(0, c.left))}</b> × ${k.s}% + 지금 갚는 돈 <b>${w(c.lp)}</b> = <b>${w(canPay)}</b>`,
           `감당할 수 있는 대출 총액 = 매달 ${w(canPay)}을 <b>${k.y}년 · 연 ${k.r}%</b> 원리금균등으로 거꾸로 셈 = <b>${w(loan)}</b>` + (c.debt > 0 ? ` · 지금 대출 ${w(c.debt)}과 견줌` : '')],
         words:[['LTV', '집값 중 대출로 빌릴 수 있는 몫 — 지역 · 집 수에 따라 규제가 달라요'], ['DSR', '모든 대출의 한 해 원리금 ÷ 한 해 소득 — 은행이 한도를 정할 때 봐요'], ['원리금균등 · 원금균등', '매달 같은 돈을 갚거나, 원금을 같게 갚아 처음엔 많이 내고 갈수록 줄거나']],
         todo:['은행 상담 전에 소득 증빙 · 지금 대출 목록(잔액 · 금리 · 만기)을 준비해요', '금리 가정을 한두 칸 올려 보세요 — 금리가 오를 때도 버티는지 미리 봐요', '갚는 몫을 남는 돈의 절반 아래로 낮춰 보면, 비상금 · 연금 몫이 남는지 같이 보여요'],
         care:['실제 한도 · 금리는 은행 심사와 그때의 대출 규제에 따릅니다 — 이 셈은 생활이 버티는 만큼만 본 것이에요.'] }; })(),
    8: { how: c.left == null ? [WANT('들어오는 돈 · 생활비')] : [
           `남는 돈 <b>${w(Math.max(0, c.left))}</b>을 이렇게 나눠 봤어요(출발값) — 비상금 <b>${w(al.emerg)}</b> · 목적자금 <b>${w(al.goal)}</b> · 연금 <b>${w(al.pen)}</b> · 목돈 · 투자 <b>${w(al.inv)}</b>`,
           '튼튼하지 않은 지표 쪽에 더 줍니다 — 비상금이 모자라면 비상금 몫, 노후가 모자라면 연금 몫을 키워요. 상담에서 함께 바꿔요.'],
         words:[['ISA', '예금 · 펀드 · ETF 를 한 계좌에 담아 굴리고, 세금 혜택을 받는 계좌(요건 충족 시)'], ['ETF', '여러 종목을 한 바구니로 묶어 주식처럼 사고파는 상품 — 지수를 따라가는 것이 많아요'], ['분산', '한곳에 몰지 않고 나눠 담는 것 — 한쪽이 흔들려도 전체가 덜 흔들려요']],
         todo:['돈마다 「언제 쓸 돈인지」 먼저 적어요 — 곧 쓸 돈 · 몇 해 뒤 쓸 돈 · 은퇴 뒤 쓸 돈', '곧 쓸 돈은 원금이 흔들리지 않는 곳에, 오래 둘 돈만 오르내림을 견디는 곳에', '달러는 목돈의 일부만 — 환율이 반대로 가도 버틸 만큼'],
         care:['과거 수익률은 미래를 약속하지 않아요 · 원금 손실이 날 수 있는 상품이 있습니다.', '계좌별 세제는 요건 충족 시의 경우이고, 판단은 세무 전문가와 함께합니다.'] },
    9: { how:(() => { const O = closeOpts(c); return O ? ['세 안은 <b>매달 남는 돈 ' + w(c.left) + '</b>에서 셈했어요 — 권장 = 연금 몫 출발값 <b>' + w((O.find(o => o.rec) || O[0]).pm) + '</b>(남는 돈을 비상금 · 목적자금 · 연금 · 투자로 나눈 몫), 가볍게 0.6배 · 든든하게 1.5배(남는 돈을 넘지 않게 · 5만원 단위).',
              '30일 중 며칠 = (지금 준비 ' + w(c.have) + ' + 그 안으로 매달 더 받는 돈) ÷ 목표 ' + w(c.goal) + ' × 30 — 더 받는 돈은 은퇴까지 ' + c.workYrs + '년 넣고 연 2% 로 불려 ' + LIVE_TO + '세까지 나눠 받는다는 예시예요.'] : [WANT('들어오는 돈 · 생활비 · 나이 · 은퇴 나이 · 목표 생활비 · 국민연금')]; })().concat(['고칠 순서는 이렇게 정했어요 — <b>빨간(먼저) → 회색(확인) → 주황(보강)</b>. 숫자가 빈 회색은 확인이 먼저라 보강보다 앞에 섭니다. 같은 색이면 고객님이 고르신 목표 순서가 앞섭니다.',
              '30일은 「확인」, 90일은 「실행」, 1년 뒤는 「다시 재기」 — 한 번에 하나씩입니다.']),
         words:[['점검 주기', '한 해에 한 번, 그리고 이직 · 출산 · 이사처럼 큰일이 생길 때 다시 재요']],
         todo:['다음 만날 날을 오늘 달력에 적어요 — 30일 할 일을 확인하는 날', '30일 할 일 중 고객님이 하실 것 · 제가 할 것을 나눠 적어요'],
         care:['이 정리는 상담에서 나눈 숫자로 만든 점검용 요약이에요 — 확정 금액을 보장하지 않습니다.'] }
  };
  return D[i] || null;
}
function deepHTML(i, x, kn){
  const d = deep(i, x, kn); if (!d) return '';
  const blk = (ic, t, inner) => inner ? `<div class="fp-db"><h5>${t}</h5>${inner}</div>` : '';
  const ul = L => L && L.length ? '<ul>' + L.map(t => `<li>${t}</li>`).join('') + '</ul>' : '';
  return `<details class="fp-deep" data-deep="${i}"><summary>자세히 보기<span class="fp-ds">&nbsp;· 계산 근거 · 용어 풀이 · 실행 가이드</span></summary><div class="fp-dg">` +
    blk('', '계산 근거', ul(d.how)) +
    blk('', '용어 풀이', d.words && d.words.length ? '<dl>' + d.words.map(([t, e]) => `<dt>${t}</dt><dd>${e}</dd>`).join('') + '</dl>' : '') +
    blk('', '실행 가이드', ul(d.todo)) +
    blk('', '유의 사항', ul(d.care)) + '</div></details>';
}
const DEEP_CSS = `.fp-deep{margin-top:12px;border:1px solid #E5E8EB;border-radius:14px;background:#FAFBFC}
.fp-deep>summary{cursor:pointer;list-style:none;min-height:44px;display:flex;align-items:center;padding:0 14px;font-size:15px;font-weight:800;color:#1B64DA}
.fp-deep>summary::-webkit-details-marker{display:none}.fp-deep>summary::after{content:'펼치기 ▾';margin-left:auto;font-size:13px;color:#6B7684}
.fp-deep[open]>summary::after{content:'접기 ▴'}
.fp-dg{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:0 12px 12px}
.fp-db{background:#fff;border-radius:12px;padding:10px 12px}.fp-db h5{margin:0 0 6px;font-size:14px;color:#191F28}
.fp-db ul{margin:0;padding-left:18px}.fp-db li{font-size:14px;line-height:1.6;color:#333D4B;margin:2px 0}.fp-db li b{color:#1B64DA}
.fp-db dl{margin:0}.fp-db dt{font-size:14px;font-weight:800;color:#191F28;margin-top:4px}.fp-db dd{margin:0 0 4px;font-size:14px;line-height:1.55;color:#4E5968}
.fp-dz{color:#6B7684;font-size:13px}
@media (max-width:700px){.fp-dg{grid-template-columns:1fr}.fp-ds{display:none}}
@media print{.fp-deep{break-inside:avoid}.fp-deep>summary::after{content:''}}`;
/* 장마다 손잡이 출발값 — 새 계산기가 셈에 같은 출발값을 씁니다 */
const knobsOf = (i, kn) => Object.assign({}, (S[i] || {}).knobs || {}, kn || {});
window.APEX_FP = { plan, askHTML, closeHTML, closeOpts, askOf, rxPen, rxLoan, knobsOf, GRADE, VESSELS, daysOf, deep, deepHTML, DEEP_CSS, MAN_LIM, manFix, GOALS, chapters, calc, indicators, priorities, allocate, HOW, COL, WORD, fmtV, LIVE_TO, KID_INDEP, RATES, css, n: S.length };
})();
