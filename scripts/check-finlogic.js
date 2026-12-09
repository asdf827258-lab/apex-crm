/* 🧠 <b>재무 마스터 아카데미 — 논리 · 근거</b> — 숫자가 왜 그렇게 나오는지를 지어내지 않고 보여 주나
   판 X797 · 사장님 말씀 2026-12-05 「실제 논리와, 관련된 자료 이해를 높일수 있도록 도와줘」
   몸: app/재무설계/finacad-core.js (LOGIC · logicCard · 논리 지도) · 연금세금_아카데미.html (논리 · 근거 탭 · #LOGIC) · 부자고민_계산덱.html (🧠 논리 · L 키)

   ── 보는 것 (브라우저 없음 · 몇 초) ───────────────────────────
     [1] 한 곳 — LOGIC 표는 finacad-core.js 한 벌 · 두 화면은 logicCard 로 그리기만 (5번)
     [2] 숫자 — 카드의 「홍길동 님 숫자」 를 실제로 돌려 계산 장과 같은 값(245.7 · 196.5 · 73.7 · 297 · 277.2 · 147.4)이 나오나 · NaN · undefined 0
     [3] 요율을 손으로 박지 않았나 — LOGIC 안에 7.19 · 13.9 · 15.4 · 16.5 · 211.5 를 숫자로 적으면 BASE 와 두 벌이 된다
     [4] 근거 — 카드마다 근거가 있고, 적은 조문은 <b>국가법령정보센터에서 대조한 명단</b>(아래 OK_LAW) 안에만 있나 — 조문 번호를 지어내지 않게 (1번)
     [5] 기준 금액 · 나이 · 기간 0 (2번) — 단 「금융자산 10억원 이상」 은 세법 기준이 아니라 KB 보고서의 「부자」 정의라 그 한 자리만 뺍니다
     [6] 세금 말 — 비과세 카드에 「요건 충족 시」 · 사적연금 건보료에 「지금 제도」 · 꼬리에 세무 전문가 · 「비과세 상품입니다」 는 오해 칸에서 「결론이 아니라」 와 함께만
     [7] 이어짐 — 덱이 단 data-logic 이 모두 LOGIC 에 있고, 논리 여덟이 모두 교재 레벨과 덱 장에 하나 이상 걸렸나 · L 키 · 🧠 단추 · #LOGIC 길 */
const fs = require('fs');
const vm = require('vm');
const CORE = 'app/재무설계/finacad-core.js';
const TB = 'app/재무설계/연금세금_아카데미.html', DK = 'app/재무설계/부자고민_계산덱.html';
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const core = fs.readFileSync(CORE, 'utf8'), tb = fs.readFileSync(TB, 'utf8');
/* 판 X798 — 덱의 L 키 · 🧠 단추 · 띠는 같이 쓰는 엔진 finacad-deck.js 한 곳에 있습니다 */
const dk = fs.readFileSync(DK, 'utf8') + '\n' + fs.readFileSync('app/재무설계/finacad-deck.js', 'utf8');

/* 국가법령정보센터 · 해설 자료로 조문 이름을 대조한 명단 (판 X797). 새 조문을 적으려면 먼저 대조하고 여기에 보탭니다. */
const OK_LAW = ['소득세법 제4조', '소득세법 제14조', '소득세법 제55조', '소득세법 제19조', '소득세법 제59조의3', '소득세법 제64조의4',
  '소득세법 제62조', '소득세법 제16조 제1항 제9호', '소득세법 시행령 제25조', '국민건강보험법 시행령 제41조', '국민건강보험법 시행규칙 제44조',
  '상속세 및 증여세법 제8조', '상속세 및 증여세법 시행령 제4조'];

const a = core.indexOf('function lgHong('), b = core.indexOf('function lgById(');
const lgSrc = a >= 0 && b > a ? core.slice(a, b) : '';
let L = null;
try {
  const s0 = core.indexOf('var BASE='), s1 = core.indexOf('function baseHTML(');
  const cr0 = core.indexOf('function crunch('), cr1 = core.indexOf('function w1(');
  const box = {}; vm.runInNewContext(core.slice(s0, s1) + core.slice(cr0, cr1) + lgSrc + ';out=LOGIC;', box); L = box.out;
} catch (e) { console.log('    ' + e.message); }

console.log('[1] 논리 표는 한 곳');
is(!!L && (core.match(/var LOGIC=/g) || []).length === 1, 'finacad-core.js 에 LOGIC 한 벌 (' + (L ? L.length : 0) + '장)');
is(![tb, dk].some(s => /var LOGIC=|function logicCard\(/.test(s)), '두 화면에 LOGIC · logicCard 두 벌 0');
is(/logicCard\)/.test(tb) && /logicCard\(/.test(dk), '두 화면 모두 logicCard 로 그린다');

console.log('[2] 홍길동 숫자 — 계산 장과 같은 값');
const ex = {};
if (L) L.forEach(c => { try { ex[c.id] = c.ex(); } catch (e) { ex[c.id] = 'ERR ' + e.message; } });
is(L && L.every(c => typeof ex[c.id] === 'string' && ex[c.id].length > 20 && !/NaN|undefined|ERR /.test(ex[c.id])), '카드 ' + (L ? L.length : 0) + '장 숫자가 다 선다 (NaN · undefined 0)');
[['L3', '245.7', '지금 건보료 소득분'], ['L2', '196.5', '임대 건보료'], ['L4', '73.7', '연금저축에 부과된다면'], ['L5', '297', '연금저축 기준 초과'],
 ['L6', '277.2', '예금 이자 세금'], ['L6', '147.4', '예금 이자 건보료'], ['L1', '475.2', '합쳐서 받을 때']].forEach(([id, v, k]) => is((ex[id] || '').indexOf(v) >= 0, id + ' — ' + k + ' ' + v));

/* 끝 숫자만 맞고 가운데 걸음이 틀리면 설명이 거짓말이 됩니다 — 걸음끼리 더해 보고 곱해 봅니다 */
{ const e = (ex.L3 || '').replace(/<[^>]+>/g, ''), n = s => parseFloat(s.replace(/,/g, ''));
  const m = e.match(/= ([\d,.]+) · 임대 [\d,]+ × [\d.]+% = ([\d,.]+) → 합 ([\d,.]+)만원 × ([\d.]+)% × \(1 \+ ([\d.]+)%\) = 한 해 ([\d,.]+)만원/);
  is(!!m && Math.abs(n(m[1]) + n(m[2]) - n(m[3])) < 0.06 && Math.abs(n(m[3]) * n(m[4]) / 100 * (1 + n(m[5]) / 100) - n(m[6])) < 0.06 && n(m[1]) === 600,
    'L3 — 걸음끼리 맞다 (600 + 2,400 = 3,000 → × 요율 = 245.7) ' + (m ? '' : '· 꼴을 못 읽음'));
  const e2 = (ex.L2 || '').replace(/<[^>]+>/g, ''), m2 = e2.match(/([\d,]+) × ([\d.]+)% × ([\d.]+)% × \(1 \+ ([\d.]+)%\) = ([\d,.]+)만원/);
  is(!!m2 && Math.abs(n(m2[1]) * n(m2[2]) / 100 * n(m2[3]) / 100 * (1 + n(m2[4]) / 100) - n(m2[5])) < 0.06, 'L2 — 식을 다시 곱하면 196.5'); }
console.log('[3] 요율은 BASE 에서만');
const hard = lgSrc.replace(/'[^']*(?:2025|2026|2027)\.\d+\.\d+[^']*'/g, '').match(/[^\d.](7\.19|0\.0719|13\.9|15\.4|16\.5|211\.5|0\.9994)(?![\d])/g);
is(lgSrc.length > 3000 && !hard, 'LOGIC 안에 손으로 박은 요율 0 ' + (hard ? hard.join(' ') : ''));

console.log('[4] 근거 — 대조한 조문만');
is(L && L.every(c => c.law && c.law.length > 0), '카드마다 근거 한 줄 이상');
const cited = [];
if (L) L.forEach(c => c.law.forEach(x => { const m = x[0].match(/^(.*?(?:법|시행령|시행규칙))\s*(제\d+조(?:의\d+)?(?:\s*제\d+항)?(?:\s*제\d+호)?)/); if (m) cited.push(m[1].trim() + ' ' + m[2].trim()); }));
const stray = cited.filter(x => OK_LAW.indexOf(x) < 0);
is(cited.length >= 10 && !stray.length, '조문 ' + cited.length + '곳 — 모두 대조한 명단 안 ' + (stray.length ? '· 명단 밖: ' + stray.join(' / ') : ''));
const news = L ? L.filter(c => c.law.some(x => /보도|뉴시스|머니투데이|뉴데일리/.test(x[0]))).every(c => c.law.filter(x => /보도|뉴시스|머니투데이|뉴데일리/.test(x[0])).every(x => /\d{4}\.\d{1,2}\.\d{1,2}/.test(x[0]))) : false;
is(news, '보도를 근거로 쓴 자리는 언론사 · 날짜까지 (9번)');

console.log('[5] 기준 금액 · 나이 · 기간 0 (2번)');
const txt = lgSrc.replace(/금융자산 10억원 이상/g, '');
const lim = txt.match(/\d[\d,]*\s*(만\s*원|만원|억\s*원|억원)\s*(이하|이상|초과|미만|넘|까지|한도)/g);
is(!lim, '기준 금액 0 ' + (lim ? lim.join(' / ') : ''));
const age = txt.match(/\d+\s*세\s*(이상|미만|부터|까지)/g), per = txt.match(/(^|[^\d])\d{1,2}\s*(년|개월)\s*(이상|미만|유지|납입)/g);   /* 「2027년 유지」 같은 연도는 기간이 아님 */
is(!age && !per, '나이 · 기간 숫자 0 ' + ((age || []).concat(per || [])).join(' / '));

console.log('[6] 세금 말');
const card = id => (L || []).filter(c => c.id === id)[0] || {};
const all = c => JSON.stringify(c) + (ex[c.id] || '');
is(/요건 충족 시/.test(all(card('L6'))) && /요건 충족 시/.test(core.slice(core.indexOf("put('logicMap'"), core.indexOf("put('logicMap'") + 3000)), '비과세 카드 · 논리 지도에 「요건 충족 시」');
is(/지금 제도/.test(all(card('L4'))), '사적연금 건보료는 「지금 제도」');
is(/세무 전문가/.test(core.slice(core.indexOf('function logicFoot('), core.indexOf('function logicFoot(') + 400)), '꼬리 — 개별 세액은 세무 전문가');
const banHits = (lgSrc.match(/[^「]{0,6}비과세\s*상품(입니다|이에요|이다)[^。]{0,30}/g) || []);
is(banHits.every(h => /결론이 아니라/.test(lgSrc.slice(lgSrc.indexOf(h), lgSrc.indexOf(h) + 60))), '「비과세 상품입니다」 는 오해 칸에서 「결론이 아니라」 와 함께만');

console.log('[7] 이어짐');
const dl = [].concat(...(dk.match(/data-logic="[^"]+"/g) || []).map(s => s.slice(12, -1).split(' ')));
const ids = (L || []).map(c => c.id);
is(dl.length >= 10 && dl.every(x => ids.indexOf(x) >= 0), '덱 data-logic ' + dl.length + '곳 — 모두 LOGIC 에 있다');
const logics = (L || []).filter(c => c.kind === 'logic');
is(logics.length === 8 && logics.every(c => dl.indexOf(c.id) >= 0 && c.lv.length > 0), '논리 여덟이 모두 덱 장 · 교재 레벨에 걸렸다');
is(/k==='l'\|\|k==='L'\)lgOpen\(\)/.test(dk) && /id=\\?"bLogic\\?"/.test(dk) && /data-lgo/.test(dk), '덱 — L 키 · 🧠 논리 단추 · 띠의 「왜 그런가」');
is(/href:'#LOGIC'/.test(tb) && /id==='LOGIC'/.test(tb) && /data-p=\\?"logic\\?"/.test(tb), '교재 — 논리 지도(#LOGIC) · 레벨마다 논리 · 근거 탭');
is(/put\('logicMap'/.test(core), '논리 지도는 직접 그린 그림 (9번)');

console.log(bad ? '\n✗ ' + bad + '개' : '\n✓ 논리 · 근거 — 한 곳 · 계산 장과 같은 숫자 · 대조한 조문만 · 기준 금액 0');
process.exit(bad ? 1 : 0);
