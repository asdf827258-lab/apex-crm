/* 🧮 <b>재무 마스터 아카데미 — 한 걸음씩 계산 · 국민연금 → 변액 클로징</b> — 걸음끼리 맞나 · 빈칸은 빈칸인가 · 사업비를 단정하지 않나
   판 X749 · 사장님 말씀 2026-12-05 「계산하는 것들이 너무 어렵고, 그 부분에 대해서 아주 자세히 만들어줘 그리고 국민연금이 태어난 배경과,
   왜 지금 어려운지, 왜 개인연금을 준비해야 하는지 하지만, 왜 변액으로 해야하는지까지 제대로 비교해서 클로징 … 사업비의 가치와 동행 상품 …」
   몸: app/재무설계/finacad-core.js (STEP · scHTML · NP · 그림) · finacad-deck.js / .css (두 덱이 같이 쓰는 엔진)
       연금세금_아카데미.html (LEVEL 10 · 11) · 연금변액_클로징덱.html · 부자고민_계산덱.html (엔진만 같이)

   ── 보는 것 (브라우저 없음 · 몇 초) ───────────────────────────
     [1] 한 곳 — STEP · NP 는 core 한 벌 · 덱 엔진은 finacad-deck.js 한 벌이고 두 덱이 부른다 · 화면에 두 벌 0 (5번)
     [2] 숫자 — 계산기 여덟을 실제로 돌려 계산 장 · 논리 카드와 같은 값(475.2 · 245.7 · 99/297 · …)이 나오나
     [3] 걸음끼리 — 걸음의 식(「a × b% = c」 「a + b = c」 「a − b = c」 「a ÷ b = c」)을 다시 셈해 결과와 맞나 — 끝 숫자만 맞고 설명이 틀리면 거짓말 (1번)
     [4] 빈칸 — 기준 금액 · 국민연금 예상액 · 사업비율 · 보수 · 유지보너스 칸은 비어서 시작하고, 비면 「아무 숫자도 만들지 않습니다」 (1번)
     [5] 요율 · 기준 — 계산기에 요율을 손으로 박지 않고 BASE 를 부른다 · 기준 금액 · 나이 · 기간 숫자 0 · 「요건 충족 시」 · 「가정」 · 「조사 평균」 (1 · 2번)
     [6] 사업비 · 동행 — 「사업비를 돌려받는다」 는 금지 칸에서만 · 「지급되지 않습니다」 · 「사업비 환급이라고 정한 것은 아닙니다」 · 지난 수익률엔 「지난 성적」
     [7] 국민연금 숫자 — 그림은 NP 표에서만 읽고(그림 코드에 1755 · 41.5 · 0.72 박지 않음) · 확인 안 된 소진 연도(2064 · 2071) 0 · 출처 줄
     [8] 덱 — 장마다 대본 · [시:분 · N분] · 합 45분 안팎 · 계산 장 넷 · 그림 이름이 다 있다 · 발표자 보기(다음 장) · 바깥 0 · tnum 0 · 홍길동 */
const fs = require('fs');
const vm = require('vm');
const D = 'app/재무설계/';
const CORE = D + 'finacad-core.js', ENGF = D + 'finacad-deck.js', CSSF = D + 'finacad-deck.css';
const TB = D + '연금세금_아카데미.html', CL = D + '연금변액_클로징덱.html', RD = D + '부자고민_계산덱.html';
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
const core = rd(CORE), eng = rd(ENGF), css = rd(CSSF), tb = rd(TB), cl = rd(CL), rich = rd(RD);
const cut = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i + 1); return i >= 0 && j > i ? s.slice(i, j) : ''; };
const stepSrc = cut(core, 'function scM(', 'var STEP_ORDER=');
const npSrc = cut(core, 'var NP={', 'function npClause(');
const txt = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

let S = null, ORDER = null;
try {
  const box = {};
  vm.runInNewContext(core.slice(core.indexOf('var BASE='), core.indexOf('function baseHTML(')) + stepSrc + cut(core, 'var STEP_ORDER=', '\n') + ';out={S:STEP,O:STEP_ORDER};', box);
  S = box.out.S; ORDER = box.out.O;
} catch (e) { console.log('    ' + e.message); }
const dflt = id => { const o = {}; S[id].ins.forEach(n => { o[n.id] = n.blank && n.v === '' ? null : n.v; }); return o; };
const run = (id, over) => { try { return S[id].run(Object.assign(dflt(id), over || {})); } catch (e) { return { err: e.message, steps: [] }; } };
const flat = r => txt([r.big, r.sub, r.note].concat((r.steps || []).map(s => [s.t, s.say, s.f, s.r].join(' '))).join(' '));

console.log('[1] 한 곳');
is(!!S && ORDER.length === 8 && ORDER.every(k => S[k]), 'STEP — 계산기 여덟 (' + (ORDER || []).join(' · ') + ')');
is((core.match(/var STEP=/g) || []).length === 1 && (core.match(/var NP=/g) || []).length === 1 && /function scHTML\(/.test(core), 'core 에 STEP · NP · scHTML 한 벌');
is(![tb, cl, rich, eng].some(s => /var STEP=|var NP=|function scRun\(|function scHTML\(/.test(s)), '교재 · 두 덱 · 엔진에 STEP · NP 두 벌 0');
is(eng.length > 5000 && (eng.match(/function show\(/g) || []).length === 1 && [cl, rich].every(s => /<script src="finacad-deck\.js"><\/script>/.test(s) && /href="finacad-deck\.css"/.test(s) && !/function show\(|function next\(|new BroadcastChannel/.test(s)), '덱 엔진은 finacad-deck.js 한 벌 · 두 덱 모두 부르고 다시 만들지 않는다');
is(css.length > 5000 && ![cl, rich].some(s => /#bar\{|\.rail\{|#pvNext\{/.test((s.match(/<style>[\s\S]*?<\/style>/g) || []).join(''))), '덱 옷 · 틀은 finacad-deck.css 한 벌 — 덱 안 <style> 에 두 벌 0');
is(/var CFG=window\.DECK/.test(eng) && /window\.DECK=\{parts:/.test(cl) && /window\.DECK=\{parts:/.test(rich), '덱마다 다른 것은 window.DECK 하나');

console.log('[2] 숫자 — 실제로 돌린다');
const near = (a, b, t) => Math.abs(a - b) < (t || 0.06);
const has = (r, v) => flat(r).indexOf(v) >= 0;
if (S) {
  const t = run('tax'), h = run('hi'), p = run('pen'), pL = run('pen', { L: 1500 }), f = run('fin', { L: 2000 }), g = run('gap', { np: 90 }), i = run('infl');
  const c = run('cmp', { e: 12, f: 1 }), b = run('bonus', { e: 12, b: 5 }), b2 = run('bonus', { e: 12, bAmt: 300 });
  is(has(t, '475.2') && has(t, '297') && has(t, '277.2'), '① 합산 475.2 · 분리과세 297 · 이자 277.2 (논리 L1 · 계산 장과 같다)');
  is(has(h, '245.7') && has(h, '월 20.5만원'), '② 건보료 소득분 한 해 245.7 · 월 20.5 (논리 L3 와 같다)');
  is(/99만원 또는 297만원/.test(p.big) && /297만원/.test(pL.big), '③ 기준 모르면 「99 또는 297」 · 넘으면 297');
  is(/572만원/.test(f.big) && has(f, '110'), '④ 3,000 · 기준 2,000 · 24% → 원천 462 + 더 냄 110 = 572');
  is(/169\.6만원/.test(g.big) && has(g, '6억 2,430만원'), '⑤ 빈칸 208.1 → 필요 목돈 6억 2,430 → 연 4% 월 169.6 (가정)');
  is(has(i, '4,767.4') && has(i, '2억 605만원') && has(i, '약 29년'), '⑥ 1억 · 물가 2.5% · 30년 → 4,767.4 · 굴리면 2억 605 · 72법칙 29년');
  is(has(c, '1억 4,448만원') && has(c, '1억 1,351만원') && has(c, '4.04%'), '⑦ 사업비 12% · 보수 1% → 변액 1억 4,448 vs 예금 1억 1,351 · 문턱 4.04% (가정)');
  is(has(c, '−2,627.8만원'), '⑦ 수익률이 예금과 같으면 변액이 진다 (−2,627.8) — 숨기지 않음');
  is(has(b, '41.67%') && has(b, '623.7') && has(b2, '41.67%'), '⑧ 사업비 720 · 보너스 300 → 41.67% · 굴러서 623.7 (율로 넣어도 · 금액으로 넣어도 같다)');
  const allR = ORDER.map(k => run(k)).concat([pL, f, g, c, b]);
  is(allR.every(r => !r.err && r.steps.length >= 2 && !/NaN|undefined|Infinity/.test(flat(r))), '계산기 여덟 · 채운 경우 모두 NaN · undefined 0');

  console.log('[3] 걸음끼리 — 식을 다시 셈한다');
  const n = s => parseFloat(String(s).replace(/,/g, ''));
  let checked = 0; const off = [];
  allR.forEach(r => r.steps.forEach(s => {
    const f0 = txt(s.f);
    [[/([\d,.]+) × ([\d.]+)% = ([\d,.]+)(?![\d%])/g, (a, b2) => a * b2 / 100], [/([\d,.]+) \+ ([\d,.]+) = ([\d,.]+)/g, (a, b2) => a + b2],
     [/([\d,.]+) − ([\d,.]+) = ([\d,.]+)/g, (a, b2) => a - b2], [/([\d,.]+) ÷ ([\d,.]+) = ([\d,.]+)(%?)/g, (a, b2, pc) => a / b2 * (pc ? 100 : 1)],
     [/([\d,.]+) × ([\d,.]+)(?:개월|년) = ([\d,.]+)/g, (a, b2) => a * b2]].forEach(([re, fn]) => {
      let m; while ((m = re.exec(f0))) { if (/[(+−×÷]\s*$/.test(f0.slice(Math.max(0, m.index - 3), m.index))) continue;   /* 사슬의 가운데 · 괄호 안은 건너뜀 */
        const want = fn(n(m[1]), n(m[2]), m[4]), got = n(m[3]); checked++;
        if (!(Math.abs(want - got) <= Math.max(0.06, Math.abs(got) * 0.0006))) off.push(s.t + ': ' + m[0] + ' (다시 세면 ' + want.toFixed(2) + ')'); } });
  }));
  is(checked >= 25 && !off.length, '식 ' + checked + '곳을 다시 셈 — 결과와 맞다 ' + (off.length ? '· 어긋남: ' + off.slice(0, 3).join(' / ') : ''));
  const h2 = run('hi'); const st = h2.steps.map(x => txt(x.r));
  is(/600만원/.test(st[2]) && /2,400만원/.test(st[3]) && /3,000만원/.test(st[5]), '② 걸음이 이어진다 — 600 · 2,400 → 3,000 (앞 걸음의 결과를 다음 걸음이 받는다)');
}

console.log('[4] 빈칸은 빈칸');
const BL = { pen: ['L'], fin: ['L'], gap: ['np'], cmp: ['e', 'f'], bonus: ['e', 'b', 'bAmt'] };
if (S) {
  is(Object.keys(BL).every(k => BL[k].every(id => { const x = S[k].ins.filter(q => q.id === id)[0]; return x && x.blank && x.v === ''; })), '기준 금액 · 국민연금 예상액 · 사업비율 · 보수 · 유지보너스 — 빈칸으로 시작 (' + Object.keys(BL).map(k => k + ':' + BL[k].join('/')).join(' · ') + ')');
  const g0 = run('gap'), c0 = run('cmp'), b0 = run('bonus'), b1 = run('bonus', { e: 12 });
  is([g0, c0, b0].every(r => /아무 숫자도 만들지 않습니다/.test(flat(r))) && /넣으세요/.test(g0.big), '빈칸이면 「아무 숫자도 만들지 않습니다」 — 빈칸 · 예금 vs 변액 · 사업비');
  is(!/월 [\d,.]+만원/.test(txt(g0.big + g0.sub)) && !/변액/.test(txt(c0.big)) && !/의 [\d.]+%/.test(flat(b1)), '빈칸일 때 지어낸 결과 0 — 월 저축 · 변액 금액 · 사업비 대비 % 가 서지 않는다');
  is(/0 ~ /.test(flat(run('hi', { fin: 1000 }))) && /기준을 넣으면/.test(flat(run('fin'))), '모르는 기준은 두 경우 · 「기준을 넣으면 셉니다」 (0 으로 채우지 않음)');
}
is((tb.match(/@SC:(\w+)/g) || []).length >= 12 && (cl.match(/data-step="(gap|infl|cmp|bonus)"/g) || []).length === 4, '교재 @SC 자리 ' + (tb.match(/@SC:/g) || []).length + '곳 · 클로징 덱 계산 장 넷(빈칸 · 물가 · 예금 vs 변액 · 사업비)');

console.log('[5] 요율 · 기준 · 말');
const hard = stepSrc.match(/[^\d.](7\.19|0\.0719|13\.9|15\.4|16\.5|211\.5|0\.9994)(?![\d])/g);
is(stepSrc.length > 10000 && !hard, '계산기에 손으로 박은 요율 0 — BASE 를 부름 ' + (hard ? hard.join(' ') : ''));
const F1011 = cut(tb, "{id:'F10'", '\n  ];');
const said = stepSrc + npSrc + F1011 + cl.replace(/<style>[\s\S]*?<\/style>/g, '');
const lim = said.match(/\d[\d,]*\s*(만\s*원|만원|억\s*원|억원)\s*(이하|이상|초과|미만|까지|한도)|(기준|한도)[^'」<]{0,8}?\d[\d,]*\s*만\s*원/g);
is(!lim, '기준 금액 숫자 0 ' + (lim ? lim.join(' / ') : ''));
const age = said.match(/\d+\s*세\s*(이상|미만|부터|까지)/g), per = said.match(/(^|[^\d])\d{1,2}\s*(년|개월)\s*이상\s*(유지|납입)/g);
is(!age && !per, '세금 나이 · 비과세 유지 기간 숫자 0 ' + ((age || []).concat(per || [])).join(' / '));
if (S) {
  is(/요건 충족 시/.test(flat(run('tax'))) && /요건 충족 시/.test(flat(run('cmp', { e: 12, f: 1 }))), '비과세는 「요건 충족 시」 — ① · ⑦');
  is(['gap', 'infl', 'cmp', 'bonus'].every(k => S[k].ins.filter(q => /^(r|r1|r2|inf|yrs)$/.test(q.id)).every(q => /\(가정\)/.test(q.k)) && S[k].ins.some(q => /\(가정\)/.test(q.k))) && /가정/.test(run('cmp', { e: 12, f: 1 }).sub), '수익률 · 물가 · 받는 해 칸 하나하나와 결과에 「가정」');
  is(/조사 평균/.test(S.gap.ins[0].k) && /조사 평균/.test(flat(run('gap', { np: 90 }))) && !/조사 평균/.test(run('gap', { np: 90, need: 250 }).sub), '평균으로 채우면 「조사 평균」 이라고 끝까지 · 고객 값이면 떼어 낸다');
  is(/지금 제도/.test(flat(run('hi'))) && /세무 전문가/.test(flat(run('tax'))), '사적연금 건보료 「지금 제도」 · 개별 세액은 세무 전문가');
}
is(/심사 결과에 따릅니다/.test(F1011) && /심사 결과에 따릅니다/.test(cl), '「심사 결과에 따릅니다」 — 교재 LEVEL 10 · 11 · 클로징 덱');

console.log('[6] 사업비 · 동행');
const banRanges = []; { const re = /ban:\[[\s\S]*?\]\}/g; let m; while ((m = re.exec(F1011))) banRanges.push([m.index, m.index + m[0].length]); }
const refund = [];
[[F1011, 'tb'], [cl, 'cl'], [stepSrc + npSrc, 'core']].forEach(([s, w]) => { const re = /사업비[를을]?\s*(나중에\s*)?(다\s*)?(전액\s*)?돌려/g; let m;
  while ((m = re.exec(s))) { const ctx = s.slice(Math.max(0, m.index - 80), m.index + 90);
    const okCtx = /단정하지 않|xbad|✕|금지|정한 것은 아닙니다|하지 않는 말|바른 말은\?/.test(ctx)   /* 셀프 체크의 틀린 보기도 받음 */ || (w === 'tb' && banRanges.some(r => m.index >= r[0] && m.index < r[1]));
    if (!okCtx) refund.push(w + ': …' + ctx.replace(/\s+/g, ' ').slice(60, 130)); } });
is(!refund.length, '「사업비를 돌려받는다」 는 금지 칸 · 「단정하지 않습니다」 와 함께만 ' + (refund.length ? refund.join(' / ') : ''));
is(/지급되지 않습니다/.test(stepSrc) && /지급되지 않습니다/.test(F1011) && /지급되지 않습니다/.test(cl + npSrc), '유지보너스 — 「생기기 전에 해지하면 지급되지 않습니다」 (계산기 · 교재 · 덱)');
is(/사업비 환급」 이라고 정한 것은 아닙니다/.test(stepSrc), '⑧ 견줌 걸음 — 상품이 「사업비 환급」 이라고 정한 것은 아니라고 밝힌다');
const r354 = []; [F1011, cl].forEach(s => { const re = /354/g; let m; while ((m = re.exec(s))) { const ctx = s.slice(Math.max(0, m.index - 220), m.index + 220); if (!/지난 성적/.test(ctx) && !(s === F1011 && banRanges.some(r => m.index >= r[0] && m.index < r[1]))) r354.push(ctx.slice(200, 260)); } });
is(/r10:354/.test(npSrc) && !r354.length, '지난 수익률(354%)은 「지난 성적」 과 함께만 ' + r354.join(' / '));
is(/위험보험료, 사업비 등이 차감되므로 납입보험료보다 적거나 없을 수도 있습니다/.test(npSrc) && /@CLAUSE/.test(F1011) && /data-clause/.test(cl), '약관 문구는 NP 한 곳 — 교재 · 덱이 그대로 부른다');

console.log('[7] 국민연금 숫자');
const figSrc = cut(core, '/* 1973 → 2025', 'function npTok(').replace(/\/\*[^*]*\*\//g, '');   /* 주석은 뺍니다 */
const fh = figSrc.match(/[^\d.](1755|1,755|41\.5|0\.72|0\.75|1\.24|2055|2041|2060|298\.1|197\.6)(?![\d])/g);
is(figSrc.length > 3000 && !fh, '그림 코드에 박은 국민연금 숫자 0 — NP 표에서만 읽는다 ' + (fh ? fh.join(' ') : ''));
is(/rr:\[\{y:1988,v:70\},\{y:1998,v:60\},\{y:2025,v:41\.5\},\{y:2026,v:43\}\]/.test(npSrc) && /tfr:\[\{y:2015,v:1\.24\},\{y:2023,v:0\.72\},\{y:2024,v:0\.75\}\]/.test(npSrc) && /peakY:2040,peak:1755,defY:2041,outY:2055,ret1:2060/.test(npSrc), 'NP — 소득대체율 70 · 60 · 41.5 · 43 · 출산율 1.24 · 0.72 · 0.75 · 기금 2040 · 1,755조 · 2041 · 2055 · 2060');
is(!/20(64|71)/.test(npSrc + F1011 + cl), '확인 못 한 소진 연도(2064 · 2071) 0 — 「5~7년 늦춰짐」 보도만 (9번)');
is(['통계청', '제5차 국민연금 재정계산', '국가기록원', '국민연금연구원', '메트라이프생명 GA 소식지 2026.10'].every(k => npSrc.includes(k)) && /2025\.2\.26/.test(npSrc) && /2023\.3\.31/.test(npSrc) && /2025\.12\.31/.test(npSrc), '출처 — 기관 · 날짜가 NP 표의 값 옆에');
is(/곡선 모양은 설명용/.test(figSrc) && /선 모양은 설명용/.test(figSrc), '찍힌 점 사이의 선은 「설명용」 이라고 그림에 적는다 (1번)');
is(/망하지 않는다|망하지는 않아요/.test(cl) && /부과식/.test(cl) && /부과식/.test(F1011), '「국민연금 망한다」 대신 부과식 · 지급 의무를 같이 (공포로 팔지 않음)');

console.log('[8] 클로징 덱');
const slides = cl.split('<section class="s').slice(1).map(s => s.split('</section>')[0]);
is(slides.length >= 18, '장 ' + slides.length + '개');
const miss = slides.map((s, i) => /class="note"/.test(s) && /\[\d+:\d+ · \d+분\]/.test(s) ? 0 : i + 1).filter(Boolean);
is(!miss.length, '대본 · 계획 없는 장 0 ' + miss.join(','));
const mins = slides.reduce((a, s) => a + +((s.match(/\[\d+:\d+ · (\d+)분\]/) || [0, 0])[1]), 0);
is(mins >= 40 && mins <= 50, '계획 분 합 ' + mins + '분 (45분)');
const figs = (core.match(/put\('(\w+)'/g) || []).map(x => x.slice(5, -1)).concat((core.match(/FIGS\.(\w+)=/g) || []).map(x => x.slice(5, -1)));
const used = (cl.match(/data-fig="(\w+)"/g) || []).map(x => x.slice(10, -1));
is(used.length >= 8 && used.every(k => figs.indexOf(k) >= 0), '그림 ' + used.length + '장 — 모두 core 에 있다 ' + used.filter(k => figs.indexOf(k) < 0).join(' '));
is(['npHist', 'npRate', 'npTfr', 'npFund', 'npPayGo', 'npCost', 'npBonus'].every(k => used.indexOf(k) >= 0 && F1011.indexOf("x:'" + k + "'") >= 0), '국민연금 · 사업비 · 유지보너스 그림 일곱 — 교재 LEVEL 11 과 덱이 같은 그림');
is(['Ⅰ 태어난 배경', 'Ⅱ 왜 어려운가', 'Ⅲ 개인연금', 'Ⅳ 왜 변액', 'Ⅴ 사업비 · 동행', 'Ⅵ 클로징'].every(p => slides.some(s => s.indexOf('data-part="' + p + '"') >= 0)), '여섯 칸 — 배경 · 어려움 · 개인연금 · 변액 · 사업비 · 클로징');
is(/id=\\?"pvNext\\?"/.test(eng) && /clone\(document\.getElementById\('pvNext'\),cur\+1,true\)/.test(eng), '발표자 보기에 다음 장이 다 드러난 채로');
is(/어느 쪽이 더 (마음 )?편하세요/.test(cl) && /거절 셋/.test(cl) && /하지 않는 말/.test(cl), '클로징 — 「어느 쪽이 더 편하세요?」 · 거절 셋 · 하지 않는 말');
const outside = [stepSrc, npSrc, eng, cl].join('\n');
is(!/fetch\(|XMLHttpRequest|supabase|sendBeacon|localStorage|sessionStorage|document\.cookie/i.test(outside), '서버 부름 0 · 저장 0 — 고객 숫자는 화면 안에서만');
is(!/font-feature-settings[^;}]*tnum|font-variant-numeric\s*:\s*tabular/.test(cl + css + core), 'tnum 0 (4-1번)');
is(/name="robots" content="noindex/.test(cl) && /<html[^>]*data-skin="gold"/.test(cl) && /홍길동/.test(cl) && (cl.match(/<img\b[^>]*>/g) || []).every(t => /data-ic="/.test(t) && !/\ssrc=/.test(t)), 'noindex · 옷 · 견본 이름 홍길동 · 그림은 3D 아이콘(data-ic)만');

console.log(bad ? '\n✗ ' + bad + '개' : '\n✓ 한 걸음씩 계산 · 국민연금 → 변액 클로징 — 걸음끼리 맞음 · 빈칸은 빈칸 · 사업비 단정 없음');
process.exit(bad ? 1 : 0);
