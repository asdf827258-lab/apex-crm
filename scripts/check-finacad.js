/* 🎓 <b>재무 마스터 아카데미 — 연금 · 세금 · 건강보험료 · 비과세</b> — 계산이 맞나 · 기준 금액을 지어 적지 않나 · 세금을 단정하지 않나
   판 X793 · 사장님 말씀 2026-12-05 「연금과 연저펀 irp 가 건강보험료와 재산에 미치는 영향과 세금의 무서움, 그로부터 지킬수 있는
   비과세가 왜 매력적인지 정확하게 계산하는 방법 … 임대 수입은 종합과세 … 디자인은 보험 재무아카데미에서 따와서 만들어」
   몸: app/재무설계/연금세금_아카데미.html

   ── 보는 것 (브라우저 없음 · 몇 초) ───────────────────────────
     [1] 틀 — 아카데미와 같은 틀(사이드 목차 · LEVEL · 탭 다섯) · 옷은 셋(판 X796 · check-finskin) · 레벨 11개(판 X798 에 10 · 11)가 화법 · 질문지 · 셀프 체크 · 금지 표현을 다 갖췄나
     [2] 한 곳 — 세율 · 보험료율은 BASE 에만, 계산 함수(crunch · calcRun · workedHTML)는 숫자를 손으로 박지 않고 BASE 를 부르나 (5번)
     [3] 기준 금액 — 사적연금 · 금융소득 기준 칸은 비어 있고, 기준 금액(1,200만 · 2,000만 · 1,000만 따위)을 어디에도 적지 않았나 (2번)
     [4] 계산 — 홍길동 견본을 실제로 돌려 245.7 · 297 · 277.2 · 147.4 가 나오나 · 기준을 모르면 두 경우를 다 내놓나(지어내지 않나)
     [5] 세금 말 — 「요건 충족 시」 · 「심사 결과에 따릅니다」 · 「지금 제도」 · 2027 건보료율 동결 + 장기요양 인상 · 「비과세 상품입니다」 단정 0
     [6] 바깥 — tnum 0 · noindex · 서버 부름 0 · 저장은 완료 표시(finacad_done) 하나 · 그림은 3D 아이콘뿐 · 견본 이름 홍길동 (3 · 4-1 · 9번) */
const fs = require('fs');
const vm = require('vm');
const F = 'app/재무설계/연금세금_아카데미.html';
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const src = fs.readFileSync(F, 'utf8');
const CORE = 'app/재무설계/finacad-core.js';                      /* 판 X794 — 요율 · 계산 · 그림은 덱과 같이 쓰는 이 파일 한 곳 */
const core = fs.existsSync(CORE) ? fs.readFileSync(CORE, 'utf8') : '';
const js = core + '\n' + ((src.match(/<script>\s*\(function\(\)\{([\s\S]*?)\}\)\(\);\s*<\/script>/) || [])[1] || '');
const fnBody = name => { const i = js.indexOf('function ' + name + '('); if (i < 0) return ''; let d = 0, j = js.indexOf('{', i);
  for (let k = j; k < js.length; k++) { if (js[k] === '{') d++; else if (js[k] === '}' && --d === 0) return js.slice(i, k + 1); } return ''; };

console.log('[1] 아카데미 틀');
is(/<script src="finacad-core\.js"><\/script>/.test(src) && (src.match(/var BASE=/g) || []).length === 0, '요율 · 계산은 finacad-core.js 를 부른다 (교재 안에 BASE 두 벌 0)');
is(/<html[^>]*data-skin="gold"/.test(src) && /skinPicker\(\)/.test(src) && /pretendard/i.test(src), '옷 — 네이비 · 골드로 열리고 점 셋으로 바꾼다 · Pretendard (판 X796 · 옷의 색은 check-finskin 이 봅니다)');
is(/id="side"/.test(src) && /id="nav"/.test(src) && /class="brand"/.test(src) && /id="pgb"/.test(src), '사이드 목차 · 학습 진도');
is(['학습', '화법', '질문지', '셀프 체크', '금지 표현'].every(t => js.includes(t)), '탭 다섯 (학습 · 화법 · 질문지 · 셀프 체크 · 금지 표현)');
const ids = (js.match(/\{id:'F\d+',lv:\d+/g) || []).length;   /* 판 X798 — LEVEL 10 계산 따라 하기 · LEVEL 11 국민연금 → 변액 클로징 */
is(ids === 11, '레벨 ' + ids + '개');
const lvAt = js.indexOf('var LV='), lvSrc = js.slice(lvAt, js.indexOf('\n  ];', lvAt) + 5);
['scripts:', 'ask:', 'quiz:', 'ban:'].forEach(k => is((lvSrc.match(new RegExp(k, 'g')) || []).length >= 9, '레벨마다 ' + k.replace(':', '')));
['건강보험료', '연금저축 · IRP', '세금의 무서움', '비과세의 매력', '정확히 계산', '계산기', '임대'].forEach(k => is(lvSrc.includes(k), '「' + k + '」 다룸'));

console.log('[2] 세율 · 보험료율은 BASE 한 곳');
is(/var BASE=\{/.test(js) && (js.match(/var BASE=/g) || []).length === 1, 'BASE 한 벌');
['hi', 'ltc', 'pt', 'evPub', 'evBiz', 'intTax', 'sep'].forEach(k => is(new RegExp(k + ":\\{v:[^}]*src:'[^']+'").test(js), 'BASE.' + k + ' — 값 옆에 출처'));
const calcSrc = ['crunch', 'calcRun', 'workedHTML', 'hiF'].map(fnBody).join('\n');
is(calcSrc.length > 500, '계산 함수 찾음');
const hard = calcSrc.match(/[^\d.](7\.19|0\.0719|13\.9|0\.139|1\.139|15\.4\/100|0\.154|211\.5)(?![\d])/g);
is(!hard, '계산 함수에 손으로 박은 요율 0 ' + (hard ? hard.join(' ') : ''));

console.log('[3] 기준 금액은 비워 두고 지어 적지 않는다 (2번)');
is(/id="'\+id\+'"[^>]*value="'\+v\+'"/.test(js) && /inp\('kL','[^']*',''/.test(js) && /inp\('kF','[^']*',''/.test(js), '사적연금 · 금융소득 기준 칸은 빈칸으로 시작');
const visible = src.replace(/<style>[\s\S]*?<\/style>/, '') + core;
const lim = visible.match(/(1,?500|1,?200|2,?000|1,?000|2천|1천)\s*만\s*원?\s*(이하|초과|넘|까지|한도|기준)|(기준|한도)[^'」<]{0,8}?(1,?500|1,?200|2,?000|1,?000|2천|1천)\s*만/g);
is(!lim, '기준 금액 숫자 0 ' + (lim ? lim.join(' / ') : ''));
const age = visible.match(/(연금소득세|세액공제|분리과세|피부양자|연금\s*수령)[^.。'」<]{0,30}?\d+\s*세\s*(이상|미만|부터|까지)|\d+\s*세\s*(이상|미만|부터)[^.。'」<]{0,15}?(5\.5|4\.4|3\.3)\s*%/g);
is(!age, '세금 나이 구간 숫자 0 (통계의 「65세 이상」 은 뺌) ' + (age ? age.join(' / ') : ''));
is(!/\d+\s*(년|개월)\s*이상\s*(유지|납입)/.test(visible), '비과세 유지 · 납입 기간 숫자 0');

console.log('[4] 계산 — 견본을 실제로 돌린다');
let R = null, R2 = null;
try {
  const box = { };
  vm.runInNewContext(fnBody('w1') ? js.slice(js.indexOf('var BASE='), js.indexOf('function w1(')) + fnBody('w1') +
    ';out=crunch({P:1200,Rt:2400,A:1800,m:24,pr:5.5,Yr:20,penLim:null,finLim:null});' +
    'out2=crunch({P:1200,Rt:2400,A:1800,m:24,pr:5.5,Yr:20,penLim:1e9,finLim:1e9});' +
    'out3=crunch({P:1200,Rt:2400,A:1800,m:24,pr:5.5,Yr:20,penLim:0,finLim:0});' : '', box);
  R = box.out; R2 = box.out2; box.out3 && (R2.o3 = box.out3);
} catch (e) { console.log('    ' + e.message); }
const near = (a, b) => a != null && Math.abs(a - b) < 0.06;
is(!!R, 'crunch() 가 돈다');
if (R) {
  is(near(R.cur, 245.7), '지금 건보료 소득분 (1,200×50% + 2,400×100%) × 7.19% × 1.139 = ' + R.cur.toFixed(2) + ' (245.7)');
  is(near(R.pen.lo, 99) && near(R.pen.hi, 297) && R.pen.pick === '16.5% 분리과세', '연금저축 기준 이하 99 · 초과 min(475.2, 297) = 297 · 분리과세 고름');
  is(near(R.pen.hpIf, 73.7) && R.pen.hp === 0, '연금저축 건보료 지금 0 · 부과된다면 73.7');
  is(near(R.dep.lo, 277.2) && near(R.dep.hpHi, 147.4), '예금 이자 세금 277.2 · 기준 초과 건보료 147.4');
  is(R.nt.tax === 0 && R.nt.hp === 0, '비과세 0 · 0');
  is(R.pen.tax === null && R.dep.tax === null && R.dep.hp === null, '기준을 모르면 「모름(null)」 — 0 으로 채우지 않음 (1번)');
  is(R2 && near(R2.pen.tax, 99) && near(R2.dep.tax, 277.2) && R2.dep.hp === 0, '기준 안쪽이면 낮은 쪽');
  is(R2 && R2.o3 && near(R2.o3.pen.tax, 297) && near(R2.o3.dep.tax, 277.2 + 1800 * (0.264 - 0.154)) && near(R2.o3.dep.hp, 147.4), '기준 넘으면 높은 쪽 · 종합과세 몫 더함');
}
is(/두 경우/.test(js) && /r\.pen\.tax==null/.test(js), '계산기 — 기준 빈칸이면 두 경우를 나란히');

console.log('[5] 세금 · 건보료 말');
is(/요건 충족 시/.test(js), '「요건 충족 시」');
is(/심사 결과에 따릅니다/.test(js), '「심사 결과에 따릅니다」');
is(/지금 제도/.test(js) && /검토/.test(js), '사적연금 건보료 — 「지금 제도」 · 검토 보도');
is(/건보료율 동결|건강보험료율은 동결/.test(js) && /\+5\.78%/.test(js) && /0\.9994/.test(js), '2027 건보료율 동결 · 장기요양 +5.78% (「또 올랐다」 를 바로잡음)');
is(/사업소득/.test(js) && /종합과세/.test(js), '임대 = 사업소득 · 종합과세');
const banLess = lvSrc.replace(/ban:\[[^\]]*\]/g, '');
is(!/비과세\s*상품(입니다|이에요|이다)/.test(banLess), '「비과세 상품입니다」 단정 0 (금지 표현 칸의 나쁜 예는 뺌)');
is(/세무 전문가/.test(js), '개별 세액은 세무 전문가에게');

console.log('[6] 바깥 · 인쇄 · 이름');
is(!/font-feature-settings[^;}]*tnum|font-variant-numeric\s*:\s*tabular/.test(src), 'tnum 0 (4-1번)');
is(/name="robots" content="noindex/.test(src), 'noindex');
is(!/fetch\(|XMLHttpRequest|supabase|sendBeacon|navigator\.share/i.test(src), '서버 부름 0 — 계산은 이 기기 안에서만');
const keys = (src.match(/localStorage\.\w+\('([^']+)'/g) || []).map(s => s.match(/'([^']+)'/)[1]);
is(keys.length > 0 && keys.every(k => k === 'finacad_done'), '저장은 완료 표시 하나(finacad_done) — 고객 숫자 저장 0');
const imgs = src.match(/<img\b[^>]*>/g) || [];
is(imgs.every(t => /data-ic="/.test(t) && !/\ssrc=/.test(t)), '<img> 는 3D 아이콘(data-ic)만');
is(!/(pstatic|naver|daum|kakaocdn|googleusercontent)\./i.test(src) && !/<image[^>]+href="http/i.test(src), '바깥 그림 주소 0 (9번)');
is(/홍길동/.test(src), '견본 이름 홍길동');

console.log(bad ? '\n✗ ' + bad + '개' : '\n✓ 재무 아카데미 — 계산 맞음 · 기준 금액 지어 적지 않음 · 세금 단정 없음');
process.exit(bad ? 1 : 0);
