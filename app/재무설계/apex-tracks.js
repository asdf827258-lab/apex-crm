/* ══════════════════════════════════════════════════════════════════
   APEX 상담 트랙 — 일곱 트랙 · 트랙마다 다섯 장 (판 X658)
   사장님 말씀 2026-12-01 「주택자금 / 투자 / 배당주 / 해주고 발표덱 전부 재구성해줘
   상담자료로 어필이 안되 이정도로는」

   ★ 트랙 내용은 <b>이 파일 한 곳</b>에만 있습니다 (CLAUDE.md 5번).
     · 상담 덱(재무설계/상담덱.html)이 다섯 장을 다 그립니다.
     · 쉬운 상담(재무설계/쉬운계산기_목업.html) 12 · 13장이 같은 트랙의 ② 현실 · ④⑤ 해답을 그립니다.
   ★ 다섯 장의 흐름 — ① 고객이 하는 말 → ② 숫자로 보는 현실(출처) → ③ 원리 한 장(그림)
     → ④ 고객님 숫자로(셈 · 가정 밝힘) → ⑤ 해답 세 가지 + 다음 걸음
   ★ 지어내지 않습니다 (1 · 9번) — 통계는 출처 · 기준 시점과 함께, 확인 못 한 숫자는 안 적습니다.
     고객 숫자가 비면 셈하지 않고 「칸을 채우면」 이라고 말합니다. 가정(수익률 · 금리)은 화면에서 바꿀 수 있고
     「가정」 이라고 적습니다. 세금 한도 · 세율 숫자는 적지 않습니다 (2번).
   ★ 금액은 만원 (4번). 큰 금액은 억으로.
   지키는 자: check-tracks
   ══════════════════════════════════════════════════════════════════ */
(function(){
'use strict';

/* ── 도구 ─────────────────────────────── */
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const man = v => {
  if (v == null || !isFinite(v)) return '—';
  const n = Math.round(v), a = Math.abs(n), sg = n < 0 ? '−' : '';
  if (a >= 10000) { const e = Math.floor(a / 10000), r = a % 10000; return sg + e + '억' + (r ? ' ' + r.toLocaleString() + '만원' : '원'); }
  return sg + a.toLocaleString() + '만원';
};
const fv = (pm, years, r) => { const n = Math.max(0, years) * 12, i = r / 100 / 12; return i ? pm * (Math.pow(1 + i, n) - 1) / i : pm * n; };
const fvLump = (pv, years, r) => pv * Math.pow(1 + r / 100, Math.max(0, years));
const pay = (amt, years, r) => { const n = years * 12, i = r / 100 / 12; if (n <= 0) return null; return i ? amt * i / (1 - Math.pow(1 + i, -n)) : amt / n; };
const pvAnnuity = (pm, years, r) => { const n = years * 12, i = r / 100 / 12; return i ? pm * (1 - Math.pow(1 + i, -n)) / i : pm * n; };
/* 원리금 균등으로 갚을 때 몇 달 — 못 갚으면 null */
const payoffMonths = (debt, pm, r) => { const i = r / 100 / 12; if (!(debt > 0) || !(pm > 0)) return null; if (!i) return Math.ceil(debt / pm); if (pm <= debt * i) return null; return Math.ceil(-Math.log(1 - i * debt / pm) / Math.log(1 + i)); };
const has = v => v != null && isFinite(v);

/* ── 그림 (직접 그린 SVG · 남의 삽화를 베끼지 않습니다 · 9번) ── */
const C = { blue:'#3182F6', navy:'#0F2A4A', red:'#F04452', green:'#03B26C', orange:'#FE9800', gray:'#8B95A1', light:'#E5E8EB', violet:'#6B5CE7' };
function bars(rows, opt){
  opt = opt || {}; const W = 560, x0 = opt.x0 || 130, bw = W - x0 - 90, H = rows.length * 46 + 10;
  const max = opt.max || Math.max(1, ...rows.map(r => has(r.v) ? r.v : 0));
  let s = `<svg class="at-svg" viewBox="0 0 ${W} ${H + (opt.mark != null ? 24 : 0)}" role="img">`;
  rows.forEach((r, i) => { const y = 8 + i * 46, w = has(r.v) ? Math.max(3, Math.min(1, r.v / max) * bw) : 0;
    s += `<text x="0" y="${y + 21}" font-size="15" font-weight="700" fill="#4E5968">${esc(r.t)}</text><rect x="${x0}" y="${y}" width="${bw}" height="30" rx="8" fill="#F2F4F6"/>`;
    s += has(r.v) ? `<rect x="${x0}" y="${y}" width="${w}" height="30" rx="8" fill="${r.c || C.blue}"/><text x="${x0 + w + 8}" y="${y + 21}" font-size="15" font-weight="800" fill="#191F28">${esc(r.l)}</text>`
                  : `<text x="${x0 + 10}" y="${y + 21}" font-size="14" fill="#8B95A1">칸을 채우면 셉니다</text>`; });
  if (opt.mark != null) { const mx = x0 + Math.min(1, opt.mark / max) * bw; s += `<line x1="${mx}" y1="2" x2="${mx}" y2="${H}" stroke="${C.navy}" stroke-width="2" stroke-dasharray="5 4"/><text x="${mx}" y="${H + 18}" text-anchor="middle" font-size="13" font-weight="800" fill="${C.navy}">${esc(opt.markL || '')}</text>`; }
  return s + '</svg>';
}
function lines(series, years, opt){
  opt = opt || {}; const W = 560, H = 230, x0 = 10, x1 = W - 10, y0 = 200, y1 = 14;
  const max = Math.max(1, ...series.flatMap(s => s.pts));
  let s = `<svg class="at-svg" viewBox="0 0 ${W} ${H}" role="img"><line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="#E5E8EB"/>`;
  series.forEach(se => { const n = se.pts.length - 1; s += `<polyline fill="none" stroke="${se.c}" stroke-width="${se.w || 4}" stroke-linejoin="round" ${se.dash ? 'stroke-dasharray="7 6"' : ''} points="${se.pts.map((v, t) => `${(x0 + t / n * (x1 - x0)).toFixed(1)},${(y0 - v / max * (y0 - y1)).toFixed(1)}`).join(' ')}"/>`; });
  s += `<text x="${x0}" y="${H - 6}" font-size="13" fill="#8B95A1">${esc(opt.from || '지금')}</text><text x="${x1}" y="${H - 6}" text-anchor="end" font-size="13" fill="#8B95A1">${esc(opt.to || years + '년 뒤')}</text>`;
  return s + '</svg>';
}
function stack(cols, opt){
  opt = opt || {}; const W = 560, H = 260, base = 218, top = 16, colW = 150;
  const max = Math.max(1, ...cols.map(c => c.segs.reduce((a, g) => a + (g.v || 0), 0)));
  let s = `<svg class="at-svg" viewBox="0 0 ${W} ${H}" role="img">`;
  cols.forEach((c, i) => { const x = 50 + i * 230; let y = base;
    c.segs.forEach(g => { if (!g.v) return; const h = g.v / max * (base - top); y -= h;
      s += `<rect x="${x}" y="${y}" width="${colW}" height="${h}" fill="${g.c}" ${g.dash ? `fill-opacity=".12" stroke="${C.red}" stroke-width="2" stroke-dasharray="6 5"` : ''}/>`;
      if (h > 22) s += `<text x="${x + colW / 2}" y="${y + h / 2 + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="${g.dash ? C.red : '#fff'}">${esc(g.t)} ${Math.round(g.v)}</text>`; });
    s += `<text x="${x + colW / 2}" y="${base + 24}" text-anchor="middle" font-size="15" font-weight="800" fill="#191F28">${esc(c.t)}</text>`; });
  return s + (opt.note ? `<text x="${W - 4}" y="16" text-anchor="end" font-size="12" fill="#8B95A1">${esc(opt.note)}</text>` : '') + '</svg>';
}
function timeline(segs, from, to, marks){
  const W = 560, X = a => 10 + (a - from) / Math.max(1, to - from) * (W - 20);
  let s = `<svg class="at-svg" viewBox="0 0 ${W} ${36 + segs.length * 40 + 30}" role="img">`;
  segs.forEach((g, i) => { const y = 20 + i * 40; s += `<rect x="${X(g.a)}" y="${y}" width="${Math.max(4, X(g.b) - X(g.a))}" height="28" rx="7" fill="${g.c}"/><text x="${X(g.a) + 8}" y="${y + 19}" font-size="14" font-weight="800" fill="#fff">${esc(g.t)}</text>`; });
  const yb = 20 + segs.length * 40 + 4;
  (marks || []).forEach((m, i) => { s += `<line x1="${X(m.a)}" y1="14" x2="${X(m.a)}" y2="${yb}" stroke="${m.c || C.navy}" stroke-width="2" stroke-dasharray="4 3"/><text x="${X(m.a)}" y="${yb + 18}" text-anchor="${i === 0 ? 'start' : X(m.a) > W - 80 ? 'end' : 'middle'}" font-size="13" font-weight="800" fill="${m.c || C.navy}">${esc(m.t)}</text>`; });
  return s + '</svg>';
}
function flow(steps){
  return `<div class="at-flow">${steps.map((t, i) => `<div class="at-fs"><b>${esc(t[0])}</b><span>${t[1]}</span></div>${i < steps.length - 1 ? '<i>→</i>' : ''}`).join('')}</div>`;
}
const stats = L => `<div class="at-stats">${L.map(x => `<div class="at-stat${x.red ? ' red' : ''}"><b>${x.v}</b><span>${x.l}</span></div>`).join('')}</div>`;
const pts = L => `<div class="at-pts">${L.map((x, i) => `<div class="at-pt"><em>${i + 1}</em><div><b>${x[0]}</b><p>${x[1]}</p></div></div>`).join('')}</div>`;
const table = (head, rows) => `<table class="at-t"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const src = t => `<div class="at-src">${t}</div>`;
const say = t => `<p class="at-say">${t}</p>`;
const need = t => `<div class="at-need">📝 ${t}</div>`;
/* 가정 칸 — 화면에서 바꾸면 그 장만 다시 셉니다 */
const knob = (k, label, v, unit, step) => `<label class="at-knob">${label}<input type="number" data-knob="${k}" value="${v}" step="${step || 0.5}"><em>${unit}</em></label>`;
/* 수치가 아직 확인 안 된 자리 — 숫자를 만들지 않습니다 */
const pending = what => `<div class="at-pending">📊 <b>${what}</b> — 출처를 확인한 숫자만 넣습니다. 확인 전이라 비워 둡니다.</div>`;

/* ══ 트랙 ══════════════════════════════════════════════════════ */
const T = {};

/* ── ₩ 연금 ── */
T.w = { n:'₩ 연금', ico:'🏦', c:C.blue, deck:'w', hook:'「국민연금 있는데, 또 필요해요?」', why:'노후 소득 충족률이 가장 먼저 손볼 자리',
  s: [
    { k:'hook', h:'국민연금은 바닥이에요.<br>사람답게 사는 건 그 위의 차액이에요', sub:'오늘은 「얼마 모았나」가 아니라 <b>「은퇴 뒤 매달 얼마 들어오나」</b>를 봅니다.', chips:['우리나라 노후 준비 현실','연금은 세 층','고객님 빈칸','지금 vs 5년 뒤'] },
    { k:'fact', h:'열에 여덟은 준비한다고 답하지만,<br>스스로 만드는 사람은 100명 중 5명', body: () =>
      stats([{v:'76.5%', l:'「노후 준비를<br>하고 있다」'}, {v:'61.1%', l:'그 방법이<br>국민연금'}, {v:'4.8%', l:'사적연금으로<br>준비', red:1}]) +
      stats([{v:'13%', l:'국민연금 보험료율<br>2033년까지'}, {v:'43%', l:'소득대체율<br>(2026년 개혁)'}, {v:'2055년', l:'기금 소진<br>전망', red:1}]) +
      say('국민연금은 내가 낸 돈이 내 계좌에 쌓이는 구조가 아니에요(부과방식). 더 내고 조금 더 받는 쪽으로 바뀌었지만, 늘어난 급여는 한참 뒤의 이야기예요.'),
      src:'출처: 통계청 사회조사 — 노후 준비 방법(2021년 이후, 전국 기준, 복수응답) · 보건복지부 연금개혁 보도자료 · 국민연금공단 공표 자료(2026년 8월 확인 기준) · APEX 통합상담 덱 「문제 01 · 02」 장' },
    { k:'why', h:'노후 돈은 세 층으로 와요', body: () =>
      flow([['1층 국민연금','나라가 주는 <b>바닥</b> — 끊기지 않게 지키기'], ['2층 퇴직연금','회사가 쌓아 준 <b>기둥</b> — 받는 방법이 중요'], ['3층 개인연금','내가 만드는 <b>차액</b> — 여기서 삶의 질이 갈려요']]) +
      say('셋은 경쟁이 아니라 <b>순서</b>예요. 1 · 2층으로 모자라는 만큼만 3층이 채우면 됩니다. 그리고 3층에서 가장 비싼 건 돈이 아니라 <b>시간</b>이에요 — 늦게 시작할수록 같은 돈으로 받는 연금이 줄어요.') },
    { k:'you', h:'고객님 은퇴 뒤 한 달,<br>이만큼 비어요', knobs:{r:2}, body: (x, k) => {
      if (!has(x.goal) || !has(x.nps)) return need('목표 생활비 · 국민연금 예상액을 채우면 고객님 빈칸을 그립니다');
      const yrs = has(x.age) && has(x.rage) ? Math.max(0, x.rage - x.age) : null, payYrs = has(x.rage) ? Math.max(1, 90 - x.rage) : 30;
      const other = has(x.pacc) ? x.pacc / (payYrs * 12) : 0, have = x.nps + other, gap = Math.max(0, x.goal - have), pm = x.pen || 30;
      const add = yrs != null ? pay(fv(pm, yrs, k.r), payYrs, k.r) : null, late = yrs != null && yrs > 5 ? pay(fv(pm, yrs - 5, k.r), payYrs, k.r) : null;
      return stack([{t:'필요한 돈', segs:[{v:x.goal, c:C.navy, t:'목표'}]}, {t:'준비 + 제안', segs:[{v:x.nps, c:C.gray, t:'국민연금'}, {v:other, c:'#4E5968', t:'쌓인 돈'}, {v:add || 0, c:C.blue, t:'제안'}, {v:Math.max(0, gap - (add || 0)), c:C.red, t:'빈칸', dash:1}]}], {note:'만원 / 월'}) +
        say(`지금 그대로면 매달 <b class="r">${man(gap)}</b>이 비어요. 매달 <b>${man(pm)}</b>을 연금으로 넣으면 ${add != null ? `약 <b>${man(add)}</b>을 더 받고` : ''}${late != null ? `, <b>5년 미루면 ${man(late)}</b>로 줄어요.` : '.'}`) +
        `<div class="at-knobs">${knob('r', '연 수익률 가정', k.r, '%')}</div>` +
        src(`셈: 쌓인 돈은 은퇴~90세 나눠 받기 · 제안 연금은 연 ${k.r}% 단순 복리 예시 — 상품 수익률이 아니며 사업비 · 세금 · 물가 미반영. 실제 수령액은 상품 제안서의 표로만 말씀드립니다.`); } },
    { k:'act', h:'이 순서로 채워요', body: x => pts([
      ['국민연금 — 조회부터', '공단에서 예상액을 확인하고, 끊기지 않게 지켜요.'],
      ['퇴직연금 — 받는 방법', '받는 방법에 따라 세금이 달라져요. 요건 충족 시의 경우를 세무 전문가와 봐요.'],
      ['개인연금 — 차액만큼, 오늘', `빈칸만큼을 은퇴까지 남은 기간에 맞춰 매달 ${x.pen ? man(x.pen) : '정한 금액'}부터. 수령액은 제안서 표로 확인해요.`]]),
      cta:'오늘 정할 것 — 매달 얼마를, 몇 년 넣을지' }
  ] };

/* ── 🏠 주택자금 (새 트랙) ── */
T.h = { n:'🏠 주택자금', ico:'🏠', c:'#0EA5E9', hook:'「집은 언제, 얼마까지 빌려서 사도 되나요?」', why:'집 · 대출을 목표로 고르셨어요',
  s: [
    { k:'hook', h:'집값보다 먼저 정할 것은<br>「매달 갚을 수 있는 돈」이에요', sub:'은행이 빌려주는 한도가 아니라, <b>고객님 생활이 버티는 한도</b>로 정합니다.', chips:['집값과 금리 현실','갚을 돈 → 빌릴 돈','은퇴 전에 끝나나','대출만큼 지키기'] },
    { k:'fact', h:'소득으로 집 사기가<br>점점 길어지고 있어요', facts:'h', body: () => pending('주택가격 · 소득 대비 집값(PIR) · 주택담보대출 금리 · 대출 규제'),
      src:'' },
    { k:'why', h:'빌릴 돈은 거꾸로 셉니다', body: () =>
      flow([['① 들어오는 돈','세후 월 소득'], ['② 사는 데 드는 돈','생활비 · 보험료 · 저축'], ['③ 갚을 수 있는 돈','①−② 중 무리 없는 몫'], ['④ 빌릴 수 있는 돈','③을 금리 · 기간으로 거꾸로 셈']]) +
      say('은행의 한도(DSR 등)는 「얼마까지 <b>빌려줄 수 있나</b>」이고, 우리가 정할 것은 「얼마까지 <b>갚을 수 있나</b>」예요. 그리고 대출이 은퇴 뒤까지 가면 그만큼 <b>노후 생활비를 먹어요</b>.') },
    { k:'you', h:'고객님이 갚을 수 있는 만큼이면,<br>이만큼 빌릴 수 있어요', knobs:{r:4, y:30, s:70}, body: (x, k) => {
      if (!has(x.income) || !has(x.spend)) return need('들어오는 돈 · 생활비를 채우면 갚을 수 있는 돈을 셉니다');
      const left = x.income - x.spend - (x.insPay || 0) - (x.loanPay || 0), canPay = Math.max(0, Math.round(left * k.s / 100)) + (x.loanPay || 0);
      const loan = pvAnnuity(canPay, k.y, k.r);
      const m = has(x.debt) && x.debt > 0 && x.loanPay ? payoffMonths(x.debt, x.loanPay, k.r) : null, endAge = m != null && has(x.age) ? x.age + Math.ceil(m / 12) : null;
      return bars([{t:'매달 갚을 수 있는 돈', v:canPay, l:man(canPay), c:C.green}, {t:'지금 갚는 돈', v:x.loanPay || 0, l:man(x.loanPay || 0), c:C.gray}], {x0:170}) +
        say(`매달 <b>${man(canPay)}</b>${x.loanPay ? `(지금 갚는 ${man(x.loanPay)} 포함)` : ''}을 ${k.y}년 · 연 ${k.r}%로 갚는다면 감당할 수 있는 대출 <b>총액</b>은 약 <b>${man(loan)}</b>이에요.` +
          (has(x.debt) && x.debt > 0 ? (loan > x.debt ? ` 지금 남은 대출 ${man(x.debt)}을 빼면 <b>더 빌릴 수 있는 돈은 약 ${man(loan - x.debt)}</b>이에요.`
            : ` 그런데 <b class="r">지금 남은 대출(${man(x.debt)})이 이미 그보다 많아요</b> — 더 빌리기보다 <b>줄이는 길</b>을 먼저 봐요.`) : '') +
          (endAge != null ? ` 지금 대출은 <b>${endAge}세</b>에 끝나요${has(x.rage) && endAge > x.rage ? ` — <b class="r">은퇴(${x.rage}세) 뒤 ${endAge - x.rage}년</b>을 더 갚아요.` : ' — 은퇴 전에 끝나요.'}`
            : (has(x.debt) && x.debt > 0 && x.loanPay ? ` 지금 갚는 돈으로는 연 ${k.r}% 가정에서 <b>끝나는 해를 셀 수 없어요</b> — 대출별 금리 · 기간을 확인해요.` : ''))) +
        `<div class="at-knobs">${knob('r', '금리 가정', k.r, '%', 0.1)}${knob('y', '기간', k.y, '년', 1)}${knob('s', '남는 돈 중 갚는 몫', k.s, '%', 5)}</div>` +
        src('셈: 원리금 균등 상환 · 금리 · 기간 · 갚는 몫은 가정이라 화면에서 바꿀 수 있어요. 실제 대출 한도와 금리는 은행 심사와 대출 규제(DSR 등)에 따릅니다.'); } },
    { k:'act', h:'집은 이 순서로 준비해요', body: x => pts([
      ['갚을 돈부터 정하기', '남는 돈 안에서 무리 없는 몫을 먼저 정하고, 그걸로 빌릴 돈을 거꾸로 셉니다.'],
      ['은퇴 전에 끝나는 기간', '대출이 은퇴 뒤까지 가지 않게 기간과 금액을 맞춰요. 넘으면 노후 생활비를 먹어요.'],
      ['대출만큼 가족 지키기', `대출이 남아 있는 동안 가장이 없으면 가족이 그 빚을 떠안아요. ${has(x.debt) && x.debt > 0 ? `남은 대출 <b>${man(x.debt)}</b>` : '남은 대출'}만큼은 보장이 있어야 해요. 보장은 심사 결과에 따릅니다.`]]),
      cta:'오늘 정할 것 — 매달 갚을 수 있는 돈과 끝나는 나이' }
  ] };

/* ── 📈 투자 ── */
T.t = { n:'📈 투자', ico:'📈', c:C.violet, deck:'t', hook:'「지금 시작해도 늦지 않았나요?」', why:'목돈을 「오래 굴리기」로 답하셨어요',
  s: [
    { k:'hook', h:'수익률보다 먼저 정할 것은<br>「얼마나 오래, 끝까지」예요', sub:'투자는 고르는 것보다 <b>버티는 것</b>에서 갈립니다.', chips:['투자 현실','시간이 만드는 차이','고객님 숫자로','담는 그릇'] },
    { k:'fact', h:'돈을 그냥 두는 동안에도<br>시장은 움직였어요', facts:'t', body: () => pending('장기 지수 수익률 · 가계 금융자산 중 예금 비중 · 해외 투자 증가'),
      src:'' },
    { k:'why', h:'같은 돈, 같은 수익률이라도<br>시작한 해가 결과를 바꿔요', knobs:{r:6}, body: (x, k) => {
      const pm = x.inv || 30, y = 20;
      const a = [], b = []; for (let t = 0; t <= y; t++) { a.push(fv(pm, t, k.r)); b.push(t < 5 ? 0 : fv(pm, t - 5, k.r)); }
      return lines([{pts:b, c:'#C9CED4'}, {pts:a, c:C.violet}], y) +
        `<div class="at-leg"><span><i style="background:${C.violet}"></i>지금 시작 · <b>${man(a[y])}</b></span><span><i style="background:#C9CED4"></i>5년 뒤 시작 · <b>${man(b[y])}</b></span></div>` +
        say(`매달 ${man(pm)}씩 ${y}년을 그렸어요. 1~2년은 차이가 없지만 <b>이자에 이자가 붙는 시간</b>이 짧아지면 끝에서 크게 벌어져요.`) +
        `<div class="at-knobs">${knob('r', '연 수익률 가정', k.r, '%')}</div>` + src(`연 ${k.r}% 가정의 그림입니다 — 수익을 약속하지 않으며, 실제 투자는 오르내리고 원금 손실이 날 수 있어요.`); } },
    { k:'you', h:'고객님 숫자로 —<br>은퇴까지 넣으면', knobs:{a:2, b:4, c:6}, body: (x, k) => {
      if (!has(x.age) || !has(x.rage)) return need('지금 나이 · 은퇴 나이를 채우면 은퇴까지의 그림을 그립니다');
      const y = Math.max(1, x.rage - x.age), pm = x.inv || 30, paid = pm * y * 12;
      const R = [k.a, k.b, k.c].map(r => ({r, v:fv(pm, y, r)}));
      return bars([{t:'낸 돈', v:paid, l:man(paid), c:C.gray}].concat(R.map(o => ({t:`연 ${o.r}% 가정`, v:o.v, l:man(o.v), c:C.violet}))), {x0:130}) +
        say(`매달 <b>${man(pm)}</b>을 은퇴까지 <b>${y}년</b> 넣으면, 수익률 가정에 따라 이만큼 달라져요.`) +
        `<div class="at-knobs">${knob('a', '가정 ①', k.a, '%')}${knob('b', '가정 ②', k.b, '%')}${knob('c', '가정 ③', k.c, '%')}</div>` +
        src('단순 복리 예시 · 세금 · 수수료 · 물가 미반영 · 수익을 약속하지 않습니다. 변액상품은 원금 손실이 날 수 있어요.'); } },
    { k:'act', h:'투자는 이 세 가지로 정해요', body: x => pts([
      ['끝까지 갈 수 있는 금액', `큰 금액보다 <b>끊기지 않을 금액</b>이에요. ${x.inv ? `오늘 제안은 매달 <b>${man(x.inv)}</b>.` : ''}`],
      ['담는 그릇', '같은 시장에 넣어도 직접 · ISA · 연금저축 · 변액보험 중 어디 담느냐에 따라 세금 · 건보료 · 꺼내 쓰기가 달라요.'],
      ['바닥이 필요한 돈인가', '노후 바닥이 될 돈이라면 최저보증 · 종신 지급처럼 <b>수익률로는 살 수 없는 장치</b>를 같이 봐요. 요건 충족 시의 세제는 세무 전문가와 확인해요.']]),
      cta:'오늘 정할 것 — 매달 넣을 금액과 담을 그릇' }
  ] };

/* ── 💰 배당주 (새 트랙) ── */
T.v = { n:'💰 배당주', ico:'💰', c:'#D97706', hook:'「월급처럼 따박따박 들어오는 돈, 주식으로도 되나요?」', why:'목돈으로 「배당 받기」를 고르셨어요',
  s: [
    { k:'hook', h:'주가는 오르내려도,<br>배당은 「회사가 버는 돈」을 나눠 줘요', sub:'시세 차익을 노리는 대신 <b>매달 · 매 분기 들어오는 돈</b>을 만드는 방법이에요.', chips:['배당 현실','배당이 만드는 복리','고객님 목돈으로','배당주 세 원칙'] },
    { k:'fact', h:'우리나라도 배당을<br>늘리는 쪽으로 가고 있어요', facts:'v', body: () => pending('코스피 배당수익률 · 배당 총액 · 미국 S&P 500 배당 · 배당 관련 제도 변화'),
      src:'' },
    { k:'why', h:'배당을 다시 넣으면,<br>배당이 배당을 낳아요', knobs:{d:2.6}, body: (x, k) => {
      const P = 10000, y = 20, a = [], b = [];
      let reinvest = P, plain = 0;
      for (let t = 0; t <= y; t++) { a.push(reinvest - P); b.push(plain); reinvest *= (1 + k.d / 100); plain += P * k.d / 100; }
      return lines([{pts:b, c:'#C9CED4'}, {pts:a, c:'#D97706'}], y, {to:y + '년 뒤'}) +
        `<div class="at-leg"><span><i style="background:#D97706"></i>배당을 다시 넣으면 · <b>${man(a[y])}</b></span><span><i style="background:#C9CED4"></i>배당을 꺼내 쓰면 · <b>${man(b[y])}</b></span></div>` +
        say(`1억을 배당수익률 연 ${k.d}%로 가정하고, 주가는 그대로라고 두고 <b>배당만</b> 그렸어요. 다시 넣으면 받는 배당이 해마다 커져요.`) +
        `<div class="at-knobs">${knob('d', '배당수익률 가정', k.d, '%', 0.1)}</div>` + src('가정의 그림입니다 — 주가 변동 · 세금 · 수수료를 빼지 않았고, 배당은 회사 사정으로 줄거나 멈출 수 있어요.'); } },
    { k:'you', h:'고객님 목돈으로 —<br>매달 얼마가 들어오나', knobs:{d:2.6, l:10000}, body: (x, k) => {
      const lump = k.l, yearD = lump * k.d / 100, monD = yearD / 12;
      const fill = has(x.goal) && x.goal > 0 ? Math.round(monD / x.goal * 100) : null;
      return bars([{t:'1년 배당 (세전)', v:yearD, l:man(yearD), c:'#D97706'}, {t:'한 달로 나누면', v:monD, l:man(monD), c:'#F59E0B'}].concat(has(x.goal) ? [{t:'은퇴 뒤 목표 생활비', v:x.goal, l:man(x.goal), c:C.navy}] : []), {x0:170}) +
        say(`목돈 <b>${man(lump)}</b>을 배당수익률 연 ${k.d}%로 두면 한 달에 약 <b>${man(monD)}</b>(세전)이에요.` + (fill != null ? ` 은퇴 뒤 목표 생활비의 <b>${fill}%</b>를 채워요.` : '')) +
        `<div class="at-knobs">${knob('l', '목돈', k.l, '만원', 1000)}${knob('d', '배당수익률 가정', k.d, '%', 0.1)}</div>` +
        src('기본 가정 2.6%는 코스피 평균 시가배당률(2025 결산 보통주 2.63%, 한국거래소)에 가깝게 잡은 값이에요. 세전 · 가정 · 배당은 줄 수 있음 · 주가가 내려가면 원금이 줄 수 있어요. 배당소득은 세금이 원천징수되고, 금융소득이 커지면 다른 소득과 합산될 수 있어요 — 기준과 세율은 세무 전문가와 확인합니다.'); } },
    { k:'act', h:'배당주는 이 세 원칙으로', body: () => pts([
      ['「수익률」보다 「지속성」', '올해 배당이 높은 회사보다, <b>오래 꾸준히 배당을 지켜 온 회사</b>를 봐요. 높은 배당은 주가가 떨어져서일 수도 있어요.'],
      ['한 회사 말고 여러 회사', '한 종목이 배당을 끊으면 그 달 수입이 끊겨요. 여러 회사를 담은 배당 ETF로 나눠요.'],
      ['세금 · 건보료까지 같이', '배당이 커지면 금융소득이 합산되고 은퇴 뒤 건보료에도 영향이 올 수 있어요. 확정 지급이 필요한 몫은 연금 · 쿠폰과 나눠 담아요.']]),
      cta:'오늘 정할 것 — 배당으로 채울 몫과 확정으로 채울 몫' }
  ] };

/* ── $ 달러 ── */
T.d = { n:'$ 달러', ico:'💵', c:C.green, deck:'d', hook:'「환율 이렇게 높은데 지금 달러를요?」', why:'목돈을 「달러로 나눠 두기」로 답하셨어요',
  s: [
    { k:'hook', h:'달러는 투자가 아니라<br>보험이에요', sub:'환율을 <b>맞히는 것</b>이 아니라, 위기에 <b>대비하는 것</b>이에요.', chips:['위기와 환율','왜 달러인가','고객님 목돈으로','나눠 두는 법'] },
    { k:'fact', h:'위기가 오면,<br>원화는 약해졌어요', body: () =>
      stats([{v:'1,965원', l:'1997.12.24<br>원/달러 종가', red:1}, {v:'1,574원', l:'2009.03.03<br>원/달러 종가', red:1}, {v:'57.8%', l:'세계 외환보유액 중<br>달러 비중 (2024)'}]) +
      say('한국 경제가 나빠서가 아니라, 위기 때 세계 돈이 안전자산인 <b>달러로 몰리기</b> 때문이에요. 각국 중앙은행이 비상금으로 쌓아 두는 돈의 절반 이상이 달러예요.'),
      src:'출처: 위기 국면 원/달러 환율 종가는 언론 보도 · IMF COFER 세계 외환보유액 통화 비중(2024년 57.8%) · APEX 통합상담 덱 「달러」 장. 수치는 시점에 따라 변동합니다.' },
    { k:'why', h:'원화 자산만 있으면<br>위기에 막을 수단이 없어요', body: () =>
      table(['위기가 오면', '원화 자산만', '달러 자산도'], [['주가 · 집값', '<span class="r">↓</span>', '원화 자산 ↓'], ['환율', '<span class="r">불리</span>', '<span class="g">원화로 바꾼 값 ↑</span>'], ['막을 수단', '<span class="r">없음</span>', '<span class="g">달러가 방어막</span>']]) +
      say('달러 자산은 <b>내 자산이 가장 필요한 바로 그때</b> 원화로 환산한 값이 올라가요. 다만 환율은 한쪽으로만 가지 않아요 — 그래서 「몰빵」이 아니라 「나눠 두기」예요.') },
    { k:'you', h:'고객님 목돈의 일부를<br>달러로 두면', knobs:{l:10000, p:20, f:10}, body: (x, k) => {
      const usd = k.l * k.p / 100, up = usd * (1 + k.f / 100), dn = usd * (1 - k.f / 100);
      return bars([{t:'달러로 둔 몫', v:usd, l:man(usd), c:C.green}, {t:`환율 ${k.f}% 오르면`, v:up, l:man(up), c:'#10B981'}, {t:`환율 ${k.f}% 내리면`, v:dn, l:man(dn), c:C.gray}], {x0:150}) +
        say(`목돈 ${man(k.l)} 중 <b>${k.p}%</b>를 달러로 두면, 환율이 ±${k.f}% 움직일 때 원화로 바꾼 값이 <b>${man(dn)} ~ ${man(up)}</b> 사이로 움직여요. 나머지 ${100 - k.p}%는 원화 그대로예요.`) +
        `<div class="at-knobs">${knob('l', '목돈', k.l, '만원', 1000)}${knob('p', '달러 비중', k.p, '%', 5)}${knob('f', '환율 변동', k.f, '%', 1)}</div>` +
        src('환율 변동만 본 그림 · 이자 · 수수료 · 세금 미반영. 외화상품은 받으실 때 환율에 따라 원화 수령액이 달라져 손실이 날 수 있어요.'); } },
    { k:'act', h:'달러는 이렇게 나눠 둬요', body: () => pts([
      ['나눠 두기', '모든 돈을 바꾸지 않고, 목돈의 일부를 달러로 둬요. 비중은 상담에서 함께 정해요.'],
      ['나눠 사기', '한 번에 바꾸지 않고 여러 번에 나눠 바꾸면 환율을 맞힐 필요가 줄어요.'],
      ['담는 방법', '달러 예금과 달러 보험은 쓰임이 달라요 — 기간 · 이율 · 꺼내 쓰기를 나란히 보여 드려요.']]),
      cta:'오늘 정할 것 — 목돈 중 달러로 둘 비중' }
  ] };

/* ── 🎓 교육 ── */
T.e = { n:'🎓 교육', ico:'🎓', c:'#EC4899', deck:'e', hook:'「지금도 빠듯한데 교육비까지요?」', why:'자녀 목표를 고르셨고 막내가 아직 어려요',
  s: [
    { k:'hook', h:'교육비와 노후가<br>같은 해에 겹쳐요', sub:'아이 교육비가 가장 많이 나가는 해가, <b>노후를 가장 많이 모아야 하는 해</b>예요.', chips:['교육비 현실','겹치는 해','고객님 시간표','따로 모으기'] },
    { k:'fact', h:'아이 하나 가르치는 데<br>월 60만원이 들어요', body: () =>
      stats([{v:'60.4만원', l:'사교육 받는 학생<br>1인당 월평균', red:1}, {v:'79.3만원', l:'고등학생<br>월평균', red:1}, {v:'75.7%', l:'사교육<br>참여율'}]) +
      say('이것은 <b>사교육비만</b>이에요. 학비 · 등록금 · 유학은 들어 있지 않아요. 「사교육 받는 학생」 기준이라, 안 받는 학생까지 넣은 평균과 섞어 말하지 않아요.'),
      src:'출처: 교육부 · 국가데이터처 「2025년 초중고 사교육비 조사」 (2026-03-12 발표) · APEX 통합상담 덱 「교육」 장' },
    { k:'why', h:'교육비 통장과 노후 통장을<br>나눠야 하는 이유', body: () =>
      flow([['한 통장이면','교육비가 먼저 빠져 노후가 <b>밀려요</b>'], ['나눠 두면','각자 <b>끝나는 해</b>가 보여요'], ['지원금은 따로','아이 몫으로 받는 돈을 <b>생활비에 안 섞어요</b>']]) +
      say('교육비는 미룰 수 없고, 노후는 미루기 쉬워요. 그래서 대부분 노후가 밀려요. <b>끝나는 해</b>를 먼저 보면 둘 다 지킬 수 있어요.') },
    { k:'you', h:'고객님 시간표 —<br>교육비와 은퇴가 만나는 해', body: x => {
      if (!has(x.kid) || !has(x.age) || !has(x.rage)) return need('막내 나이 · 지금 나이 · 은퇴 나이를 채우면 겹치는 해를 그립니다');
      const end = x.age + Math.max(0, 25 - x.kid), hi = Math.max(end, x.rage) + 3, ov = end > x.rage;
      return timeline([{a:x.age, b:end, c:'#EC4899', t:'교육비 · 독립까지'}, {a:x.rage, b:hi, c:C.red, t:'은퇴 뒤'}], x.age, hi, [{a:x.age, t:'지금 ' + x.age + '세'}, {a:x.rage, t:'은퇴 ' + x.rage + '세'}, {a:end, t:'막내 독립 ' + end + '세', c:'#EC4899'}]) +
        say(ov ? `막내가 독립할 때 고객님은 <b>${end}세</b> — <b class="r">은퇴 뒤 ${end - x.rage}년</b>이 교육비와 겹쳐요.` : `고객님이 <b>${end}세</b>일 때 막내가 독립해, ${end === x.rage ? '<b>은퇴하는 해에</b>' : '은퇴 전에'} 교육비가 끝나요.`) +
        src('막내 독립 25세는 셈을 위한 가정입니다.'); } },
    { k:'act', h:'교육비는 이렇게 따로 준비해요', body: () => pts([
      ['겹치는 해를 먼저', '교육비가 끝나는 해와 은퇴하는 해를 한 줄에 놓고 봐요.'],
      ['나라가 주는 돈은 따로', '아이 몫으로 받는 지원금을 생활비에 섞지 말고 따로 모아요. 제도와 금액은 상담 시점에 확인해요.'],
      ['유학을 생각하신다면', '학비를 정하는 건 학교가 아니라 환율일 수 있어요 — 달러로 나눠 모으는 길을 같이 봐요.']]),
      cta:'오늘 정할 것 — 교육비 통장과 끝나는 해' }
  ] };

/* ── 🏢 쿠폰 ── */
T.c = { n:'🏢 쿠폰', ico:'🏢', c:'#64748B', deck:'c', hook:'「건물 하나 사서 월세 받고 싶어요」', why:'목돈을 「매달 받기」로 답하셨어요',
  s: [
    { k:'hook', h:'「건물을 갖는 것」과<br>「월세를 받는 것」은 달라요', sub:'원하시는 것이 <b>매달 들어오는 돈</b>이라면, 건물은 그 길 중 하나일 뿐이에요.', chips:['월세의 숨은 비용','받은 것 + 남은 것','고객님 월세로','목돈 나눠 받기'] },
    { k:'fact', h:'「월세 얼마」가<br>곧 「손에 쥐는 돈」은 아니에요', body: () =>
      table(['', '건물로 월세'], [['세금', '임대소득은 다른 소득에 <b>얹혀 합산</b>돼요'], ['건강보험료', '피부양자에서 빠지면 <b>소득 · 재산에</b> 보험료가 붙을 수 있어요'], ['비는 달', '공실 · 수선 · 중개보수 — <b>열두 달이 다 들어오진 않아요</b>'], ['관리', '세입자 · 수리 · 고지서']]) +
      say('세금 · 건보료 기준과 금액은 사람마다 다르고 해마다 바뀌어 여기서 숫자로 말씀드리지 않아요.'),
      src:'근거: 국세청 「주택임대소득 신고안내」 · 국민건강보험 「피부양자 모의계산」 · APEX 통합상담 덱 「쿠폰」 장' },
    { k:'why', h:'목돈 나눠 받기는<br>「받은 것 + 남은 것」으로 봐요', body: () =>
      flow([['목돈을 맡긴다','관리할 건물 없음'], ['정해진 날 받는다','매월 또는 매년'], ['끝에 남은 것','받은 것과 <b>합쳐서</b> 봐요']]) +
      say('받는 동안 남은 잔액만 보면 「원금이 줄었다」로 보여요. 그래서 <b>받은 것과 남은 것을 늘 같이</b> 봐요. 지급 구조와 금액은 상품 제안서의 표로만 말씀드려요.') },
    { k:'you', h:'고객님이 생각하신 월세로 —<br>실제로 손에 쥐는 해', knobs:{m:200, v:2}, body: (x, k) => {
      const exp = k.m * 12, real = k.m * (12 - k.v);
      return bars([{t:'기대 (12달)', v:exp, l:man(exp), c:C.gray}, {t:`비는 달 ${k.v}개월`, v:real, l:man(real), c:'#64748B'}], {x0:150}) +
        say(`월세 <b>${man(k.m)}</b>을 기대하셔도, 한 해에 <b>${k.v}달</b>이 비면 손에 쥐는 돈은 <b>${man(real)}</b>이에요 — 여기서 세금 · 건보료 · 수선비가 또 빠져요.`) +
        `<div class="at-knobs">${knob('m', '월세', k.m, '만원', 10)}${knob('v', '비는 달', k.v, '개월', 1)}</div>` +
        src('고객님이 말씀하신 숫자로 한 단순 셈입니다 — 물건마다 다릅니다. 세금 · 건보료는 빼지 않았어요.'); } },
    { k:'act', h:'매달 받는 돈은 이렇게 정해요', body: () => pts([
      ['받는 방법부터', '매월인지 매년인지, 몇 년 동안인지 — 같은 목돈도 받는 방법에 따라 달라져요.'],
      ['받은 것 + 남은 것', '받는 동안 줄어드는 잔액만 보지 말고 합계로 봐요.'],
      ['세금은 요건으로', '비과세는 요건 충족 시의 이야기예요. 요건과 판단은 세무 전문가와 함께합니다.']]),
      cta:'오늘 정할 것 — 매달 받고 싶은 금액과 기간' }
  ] };

/* ── 통계 · 확인된 것만 (2026-12-01 리서치 · 기사 · 발표 페이지를 직접 열어 확인한 숫자) ──
   ⚠ PIR 은 기준이 둘(KB 대출자 · 국토부 자가가구)이라 섞지 않고 국토부 것만 씁니다.
   ⚠ 코스피 10년 수익률은 기준일이 기사에 없어 안 씁니다. 배당 분리과세는 세율 숫자를 안 적습니다(2번). */
const FACTS = {
  h: { h:'서울에선 한 해 소득을<br>12년 가까이 모아야 집 한 채예요', body: () =>
      stats([{v:'11.7배', l:'서울 자가가구<br>소득 대비 집값(PIR)', red:1}, {v:'8.0년', l:'세대주가 된 뒤<br>첫 집까지'}, {v:'4.98%', l:'주담대 금리<br>(2026년 10월)', red:1}]) +
      say('서울 아파트 평균 매매가는 <b>16억 4,198만원</b>(2026년 11월, KB)이에요. 그리고 2025년 7월 스트레스 DSR 3단계, 10월 수도권 대출 규제가 이어지면서 이제는 <b>집값이 아니라 소득이 빌릴 수 있는 돈을 정해요</b>.'),
    src:'출처: 국토교통부 「2025년도 주거실태조사」 — 서울 자가가구 PIR 11.7배(중위수) · 생애 최초 주택 마련 8.0년 (머니투데이방송 2026-11-17 · 비즈니스워치 2026-11-18 보도) · 한국은행 예금은행 가중평균금리 — 2026년 10월 신규취급 주담대 4.98%, 14년 7개월 만에 최고 (헤럴드경제 2026-11-25) · KB부동산 주택가격동향 — 2026년 11월 서울 아파트 평균 매매가 (헤럴드경제 2026-11-30) · 스트레스 DSR 3단계 2025-07-01 시행 (SBS Biz) · 수도권 주담대 규제 2025-10-16 시행 (금융위원회 · 뉴시스) — 대출 규제는 바뀔 수 있어 상담 시점에 다시 확인합니다.' },
  t: { h:'예금에 두는 사람은 줄고,<br>시장에 두는 사람은 늘고 있어요', body: () =>
      stats([{v:'연 11.5%', l:'S&P 500 연평균 총수익<br>(최근 40년 · 배당 포함)'}, {v:'39.5%', l:'가계 금융자산 중<br>예금 비중', red:1}, {v:'268조원', l:'우리 투자자의<br>미국 주식 보관액'}]) +
      say('가계 금융자산 중 주식 · 펀드 비중은 <b>34.4%</b>까지 올라왔어요. 다만 지난 40년 평균은 <b>앞으로를 약속하지 않아요</b> — 그 사이 반토막 난 해도 있었어요. 그래서 「얼마나 오래, 끝까지」가 먼저예요.'),
    src:'출처: Fidelity — S&P 500 연평균 총수익률 11.5% (1986년 1월~2025년 12월, 배당 포함, 2026-03-06 게시) · 한국은행 자금순환 2026년 2분기 말(잠정) — 예금 등 39.5%, 지분증권 · 투자펀드 34.4% (EBN 2026-10-07 보도) · 한국예탁결제원 — 미국 주식 보관액 268조 3,025억원(2026-10-05 기준, 세계일보 2026-10-07 보도). 과거 수익률은 미래를 보장하지 않습니다.' },
  v: { h:'우리나라 회사들도<br>배당을 늘리고 있어요', body: () =>
      stats([{v:'2.63%', l:'코스피 평균 시가배당률<br>(2025 결산 · 보통주)'}, {v:'35.1조원', l:'코스피 결산 배당 총액<br>전년보다 15.5%↑'}, {v:'16년 연속', l:'S&P 500 주당 배당<br>증가 (2025년 $78.92)'}]) +
      say('코스피 평균 시가배당률(2.63%)은 같은 해 국고채 1년물 평균(2.43%)보다 높았어요. 그리고 2026년 1월 지급분부터 3년 동안 <b>배당을 늘린 회사의 배당</b>에 「배당소득 분리과세」가 시행 중이에요 — 요건에 해당할 때만이고, ETF · 리츠 배당은 빠져요.'),
    src:'출처: 한국거래소 2025 사업연도 결산배당 분석 (전자신문 2026-04-20 보도) · S&P Dow Jones Indices 보도자료 2026-01-07 — 2025년 S&P 500 주당 배당 $78.92, 16년 연속 증가 · 배당소득 분리과세: 2025-12-02 국회 통과, 2026-01-01 이후 지급분부터 3년 한시(뉴시스 · KB Think), ETF · 리츠 배당 제외(농민신문 2025-12-10). 세율 · 요건 충족 여부는 세무 전문가와 확인합니다.' }
};

const ORDER = ['w', 'h', 't', 'v', 'd', 'e', 'c'];
const KIND = { hook:'① 질문', fact:'② 현실', why:'③ 원리', you:'④ 고객님 숫자', act:'⑤ 해답' };

/* 한 장의 몸통 — 덱과 쉬운 상담이 같이 씁니다 */
function body(trk, i, ctx, knobs){
  const t = T[trk], sl = t.s[i]; if (!sl) return '';
  const k = Object.assign({}, sl.knobs || {}, knobs || {});
  if (sl.k === 'fact' && sl.facts && FACTS[sl.facts]) return FACTS[sl.facts].body();
  if (sl.k === 'hook') return `<p class="at-hook-q">${esc(t.hook)}</p><p class="at-sub">${sl.sub}</p><div class="at-chips">${sl.chips.map((c, j) => `<span><em>${j + 1}</em>${esc(c)}</span>`).join('')}</div>`;
  let h = '';
  try { h = sl.body(ctx || {}, k); } catch (e) { h = need('이 장을 그리지 못했어요 — 칸을 확인해 주세요'); }
  if (sl.k === 'act' && sl.cta) h += `<div class="at-cta">✅ ${sl.cta}</div>`;
  return h;
}
function srcOf(trk, i){ const sl = T[trk].s[i]; if (sl.k === 'fact' && sl.facts && FACTS[sl.facts]) return FACTS[sl.facts].src; return sl.src || ''; }
function headOf(trk, i){ const sl = T[trk].s[i]; if (sl.k === 'fact' && sl.facts && FACTS[sl.facts] && FACTS[sl.facts].h) return FACTS[sl.facts].h; return sl.h; }

const CSS = `
.at-svg{width:100%;height:auto;display:block}
.at-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:0 0 12px}
.at-stat{background:#F7F9FB;border-radius:16px;padding:14px 10px;text-align:center}
.at-stat b{display:block;font-size:clamp(22px,3.6vh,40px);font-weight:800;letter-spacing:-.02em;color:#0F2A4A;white-space:nowrap}
.at-stat.red b{color:#F04452}
.at-stat span{display:block;font-size:clamp(12px,1.6vh,16px);color:#4E5968;line-height:1.4;margin-top:4px}
.at-say{font-size:clamp(15px,2.2vh,22px);line-height:1.65;color:#191F28;margin:12px 0 0}
.at-say b{color:#1B64DA}.at-say b.r,.at-t .r,.r{color:#F04452}.g{color:#03B26C}
.at-sub{font-size:clamp(15px,2.3vh,24px);line-height:1.6;color:#4E5968;margin:8px 0 16px}
.at-hook-q{display:inline-block;font-size:clamp(16px,2.6vh,28px);font-weight:800;color:#0F2A4A;background:#E8F3FF;border-radius:14px;padding:10px 16px;margin:0}
.at-chips{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
.at-chips span{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #E5E8EB;border-radius:14px;padding:14px;font-size:clamp(14px,2vh,20px);font-weight:700}
.at-chips em{font-style:normal;width:28px;height:28px;border-radius:50%;background:#0F2A4A;color:#fff;display:flex;align-items:center;justify-content:center;font-size:14px;flex:none}
.at-flow{display:flex;align-items:stretch;gap:8px;flex-wrap:wrap}
.at-fs{flex:1 1 150px;background:#F7F9FB;border-radius:16px;padding:16px 14px;min-width:0}
.at-fs b{display:block;font-size:clamp(15px,2.2vh,22px);font-weight:800;color:#0F2A4A;margin-bottom:6px}
.at-fs span{font-size:clamp(13px,1.8vh,18px);color:#4E5968;line-height:1.55}
.at-fs span b{display:inline;font-size:inherit;color:#1B64DA;margin:0}
.at-flow>i{align-self:center;font-style:normal;font-size:22px;color:#8B95A1}
.at-pts{display:grid;gap:4px}
.at-pt{display:flex;gap:14px;align-items:flex-start;padding:12px 0;border-bottom:1px solid #E5E8EB}
.at-pt:last-child{border-bottom:0}
.at-pt em{font-style:normal;flex:none;width:34px;height:34px;border-radius:50%;background:#0F2A4A;color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center}
.at-pt b{display:block;font-size:clamp(16px,2.3vh,24px);margin-bottom:3px}
.at-pt p{font-size:clamp(13px,1.85vh,19px);color:#4E5968;line-height:1.6;margin:0}
.at-pt p b{display:inline;font-size:inherit;margin:0;color:#1B64DA}
.at-cta{margin-top:12px;background:#0F2A4A;color:#fff;border-radius:14px;padding:14px 16px;font-size:clamp(15px,2.2vh,22px);font-weight:800}
.at-t{width:100%;border-collapse:collapse;font-size:clamp(13px,1.9vh,19px)}
.at-t th{text-align:left;color:#8B95A1;font-weight:700;padding:8px;border-bottom:1px solid #E5E8EB;font-size:clamp(12px,1.6vh,16px)}
.at-t td{padding:10px 8px;border-bottom:1px solid #F2F4F6;line-height:1.5}
.at-src{font-size:clamp(11px,1.4vh,14px);color:#8B95A1;line-height:1.55;margin-top:12px;padding-top:8px;border-top:1px solid #E5E8EB}
.at-need{background:#FFF7E6;border:1px dashed #F5B94A;border-radius:14px;padding:16px;font-size:clamp(14px,2vh,20px);color:#8A5A00}
.at-pending{background:#F1F5F9;border:1px dashed #94A3B8;border-radius:14px;padding:16px;font-size:clamp(14px,2vh,19px);color:#475569;line-height:1.6}
.at-leg{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:clamp(13px,1.8vh,18px);color:#4E5968;margin-top:8px}
.at-leg i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:6px;vertical-align:-1px}
.at-leg b{color:#191F28}
.at-knobs{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.at-knob{display:flex;align-items:center;gap:6px;background:#F7F9FB;border-radius:12px;padding:6px 10px;font-size:clamp(12px,1.6vh,15px);font-weight:700;color:#4E5968}
.at-knob input{width:84px;min-height:36px;border:1px solid #D1D6DB;border-radius:8px;padding:4px 8px;font:inherit;font-weight:800;text-align:right;color:#191F28;background:#fff}
.at-knob em{font-style:normal;color:#8B95A1}
@media (max-width:520px){.at-stats{gap:6px}.at-stat{padding:12px 6px}.at-stat b{font-size:clamp(17px,5.2vw,22px);white-space:normal;word-break:keep-all}.at-stat span{font-size:12px}
  .at-chips{grid-template-columns:1fr}.at-knob input{width:72px}}
@media (min-aspect-ratio:5/4) and (max-height:820px){.at-svg{max-height:34vh}.at-pt{padding:7px 0}.at-pt b{font-size:clamp(15px,2.1vh,20px)}.at-pt p{font-size:clamp(12px,1.7vh,16px);line-height:1.5}
  .at-say{margin-top:8px;line-height:1.55}.at-cta{margin-top:8px;padding:10px 14px}.at-src{margin-top:8px;padding-top:6px}.at-knobs{margin-top:8px}}
`;
function css(){ if (document.getElementById('apexTrackCss2')) return; const st = document.createElement('style'); st.id = 'apexTrackCss2'; st.textContent = CSS; document.head.appendChild(st); }

window.APEX_TRACKS = { T, ORDER, KIND, FACTS, body, srcOf, headOf, css, man, esc, fv, pay, pvAnnuity, payoffMonths,
  /* 확인된 통계를 넣는 자리 — 리서치로 채웁니다 */
  setFacts(k, f){ FACTS[k] = f; } };
})();
