/* 🎓 <b>부자들의 고민, 숫자로 푼다 — 재무 마스터 아카데미 발표 덱</b> — 계산 장이 맞게 세나 · 통계는 출처대로인가 · 세금을 단정하지 않나
   판 X794 · 사장님 말씀 2026-12-05 「이거 보험 재무아카뎀 구축 버전으로 피피티지만, 계산 해서 넣을수 있어서 만들게, 그리고 부자들의 고민들을 풀어줘」
   몸: app/재무설계/부자고민_계산덱.html · 같이 쓰는 몸: app/재무설계/finacad-core.js (교재와 한 벌)

   ── 보는 것 (브라우저 없음 · 몇 초) ───────────────────────────
     [1] 덱 — 장마다 대본 · [시:분 · N분] · 합 60분 안팎 · 아카데미 옷(왼쪽 띠 · LEVEL · CHECK POINT) · 발표자 보기에 다음 장(pvNext)
     [2] 계산 장 넷 — 입력 칸이 있고 · 덱 안에 요율을 박지 않고 BASE 를 부르나 · 기준 금액 칸은 빈칸 · 상속세는 계산하지 않고 받은 값만 쓰나
     [3] 같은 몸 — BASE · crunch 를 덱이 다시 만들지 않나(finacad-core.js 를 부르나) (5번)
     [4] 통계 — KB 「2025 한국 부자 보고서」 · 국세청 값이 그림과 출처 줄에 같은 값으로 · 그림 칸 「계산」 나머지가 맞게 100% 가 되나
     [5] 세금 말 — 「요건 충족 시」 · 「심사 결과에 따릅니다」 · 계약 관계 · 공제 금액 · 기준 금액 · 나이 숫자 0 · 「비과세 상품입니다」 단정 0 (금지 장의 나쁜 예는 뺌)
     [6] 바깥 — tnum 0 · noindex · 서버 부름 0 · 저장 0 · img 는 3D 아이콘만 · 바깥 그림 0 · 견본 이름 홍길동 */
const fs = require('fs');
const vm = require('vm');
const F = 'app/재무설계/부자고민_계산덱.html', CORE = 'app/재무설계/finacad-core.js';
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const src = fs.readFileSync(F, 'utf8'), core = fs.readFileSync(CORE, 'utf8');
/* 판 X798 — 넘기기 · 띠 · 발표자 보기는 클로징 덱과 같이 쓰는 엔진 한 곳(finacad-deck.js · .css)으로 옮겼습니다. 이 덱은 그것을 부르고 계산 장만 둡니다 */
const ENG = fs.readFileSync('app/재무설계/finacad-deck.js', 'utf8'), DCSS = fs.readFileSync('app/재무설계/finacad-deck.css', 'utf8');
const slides = src.split('<section class="s').slice(1).map(s => s.split('</section>')[0]);
const js = ((src.match(/<script>\s*(\(function\(\)\{[\s\S]*?\}\)\(\);)\s*<\/script>/) || [])[1] || '') + '\n' + (/<script src="finacad-deck\.js"><\/script>/.test(src) ? ENG : '');
const noNote = h => h.replace(/<aside class="note">[\s\S]*?<\/aside>/g, '');
const txt = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const h2 = s => ((s.match(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/) || [])[1] || '').replace(/<[^>]+>/g, '');
const find = k => slides.find(x => h2(x).includes(k));
const fnBody = (code, name) => { const i = code.indexOf('function ' + name + '('); if (i < 0) return ''; let d = 0;
  for (let k = code.indexOf('{', i); k < code.length; k++) { if (code[k] === '{') d++; else if (code[k] === '}' && --d === 0) return code.slice(i, k + 1); } return ''; };

function C4ok() { return ['어디에 담아', '고지서를 키우나', '연금저축 · 비과세 · 예금', '빈칸은 얼마'].every(k => { const x = find(k); return !!x && /class="say"/.test(x); }); }
console.log('[1] 덱 · 대본 · 아카데미 옷');
is(slides.length >= 20, '장 ' + slides.length + '개');
const miss = slides.map((s, i) => /class="note"/.test(s) && /\[\d+:\d+ · \d+분\]/.test(s) ? 0 : i + 1).filter(Boolean);
is(miss.length === 0, '대본 · 계획 없는 장 0 ' + miss.join(','));
const mins = slides.reduce((a, s) => a + +((s.match(/\[\d+:\d+ · (\d+)분\]/) || [0, 0])[1]), 0);
is(mins >= 55 && mins <= 65, '계획 분 합 ' + mins + '분 (60분)');
is(/<html[^>]*data-skin="gold"/.test(src) && /pretendard/i.test(src) && /className='rail'/.test(js) && /재무 마스터 아카데미/.test(js), '아카데미 틀 — 옷(네이비 · 골드 기본 · 판 X796) · Pretendard · 장마다 왼쪽 목차 띠');
is(slides.filter(s => /class="kick">LEVEL/.test(s)).length >= 15 && /CHECK POINT/.test(src + DCSS), 'LEVEL 표시 · CHECK POINT 칸');
is(/id=\\?"pvNext\\?"/.test(src + ENG) && /clone\(document\.getElementById\('pvNext'\),cur\+1,true\)/.test(js), '발표자 보기에 다음 장이 다 드러난 채로 보임');
is(C4ok(), '계산 장 넷마다 「이렇게 물어보세요」 질문 칸 (판 X795 다듬기)');
is(!!find('고민 일곱 — 무엇을') && !!find('이렇게 받는다') && /이렇게 말합니다/.test(src), '한 장 정리 · 거절 셋 · 「이렇게 말하지 않고 → 이렇게」 짝');
is(/\{v:vals\(\)\}/.test(js) && /if\(d\.v\)/.test(js), '계산 칸 값 — 발표자 창과 화면 창이 같이 봄');

console.log('[2] 계산 장 넷');
const C4 = [['어디에 담아', ['tX', 'tM', 'tY'], 'tOut'], ['고지서를 키우나', ['hP', 'hR', 'hF', 'hV', 'hN', 'hS', 'hL'], 'hOut'], ['연금저축 · 비과세 · 예금', ['bA', 'bM', 'bT', 'bY', 'bL', 'bF'], 'bOut'], ['빈칸은 얼마', ['iT', 'iC', 'iI'], 'iOut']];
C4.forEach(([k, ids, out]) => { const s = find(k); is(!!s && ids.every(id => new RegExp('id="' + id + '"').test(s)) && new RegExp('id="' + out + '"').test(s), '「' + k + '」 장 — 입력 ' + ids.length + '칸 · 결과 칸'); });
['hS', 'hL', 'bL', 'bF'].forEach(id => is(new RegExp('id="' + id + '"[^>]*value=""').test(src), id + ' — 기준값 · 고지서 칸은 빈칸으로 시작 (지어 넣지 않음)'));
const calcSrc = ['calcTax', 'calcHi', 'calcBowl', 'calcInh'].map(n => fnBody(js, n)).join('\n');
is(calcSrc.length > 2000, '계산 함수 넷 찾음');
const hard = calcSrc.match(/[^\d.](7\.19|0\.0719|13\.9|1\.139|15\.4|16\.5|0\.165|0\.154|211\.5)(?![\d])/g);
is(!hard, '계산 함수에 손으로 박은 요율 0 — BASE 를 부름 ' + (hard ? hard.join(' ') : ''));
const inh = fnBody(js, 'calcInh');
is(/num\('iT'\)/.test(inh) && !/BASE\.|\*\s*0\.\d|공제/.test(inh.replace(/공제 · 세율 적용은/g, '')), '상속세 — 계산하지 않고 받은 값만 씀(세율 · 공제 0)');
is(/상속세를 (<b>)?계산하지 않습니다/.test(src), '상속세 장에 「계산하지 않습니다」 를 밝힘');

console.log('[3] 같은 몸 — finacad-core.js 한 벌');
is(/<script src="finacad-core\.js"><\/script>/.test(src) && !/var BASE=|function crunch\(|var FIGS=/.test(src), '덱은 BASE · crunch · FIGS 를 다시 만들지 않음');
is((core.match(/var BASE=/g) || []).length === 1 && /function crunch\(/.test(core), 'finacad-core.js — BASE · crunch 한 벌');
let r = null;
try { const box = {}; vm.runInNewContext(core.slice(core.indexOf('var BASE='), core.indexOf('function w1(')) + ';out=crunch({P:1200,Rt:2400,A:1800,m:24,pr:5.5,Yr:20,penLim:null,finLim:null});', box); r = box.out; } catch (e) { console.log('    ' + e.message); }
const near = (a, b) => a != null && Math.abs(a - b) < 0.06;
is(!!r && near(r.cur, 245.7) && near(r.pen.hi, 297) && near(r.dep.lo, 277.2) && near(r.dep.hpHi, 147.4) && r.pen.tax === null, '그릇 셋 — 245.7 · 297 · 277.2 · 147.4 · 기준 모르면 null');

console.log('[4] 통계 — 출처 그대로');
const ST = [['47만 6천', /47\.6/, 'KB금융', ['richGrowth'], [/v:13,/, /v:46\.1,/, /v:47\.6,/, /3,066조원/, /69\.2%/]],
  ['부동산', /54\.8%/, '2025 한국 부자 보고서', ['assetMix'], [/v:31\.0/, /v:10\.4/, /v:8\.7/, /v:12\.0/, /v:9\.7/, /v:7\.9/]],
  ['세무 상담', /20\.0%/, '자산관리 관심사', ['richAsk'], [/v:37\.3/, /v:37\.0/, /v:33\.3/, /v:27\.8/, /v:20\.0/, /v:16\.3/]],
  ['부자만 내는', /5\.91%/, '국세청 국세통계포털', ['inhRate'], [/v:3\.34/, /v:4\.01/, /v:4\.23/, /v:5\.66/, /v:5\.91/, /14\.67/, /2만1,193명/]],
  ['또 올랐나', /0\.9994%/, '건강보험정책심의위원회', ['hiTrend'], []]];
ST.forEach(([k, a, who, figs, vals]) => { const s = find(k); const sr = s && (s.split('class="src"')[1] || '');
  is(!!s && a.test(s) && sr.includes(who) && figs.every(f => s.includes('data-fig="' + f + '"')), '「' + k + '」 장 — 값 · 출처 줄에 「' + who + '」 · 그림 ' + figs.join(''));
  vals.forEach(v => is(v.test(core), '   그림 값 ' + v.source.replace(/\\/g, ''))); });
const segs = (core.match(/k:'[^']+',v:([\d.]+),c:'#[0-9A-F]{6}'\}/g) || []).slice(0, 9).map(x => +x.match(/v:([\d.]+)/)[1]);
is(segs.length === 9 && Math.abs(segs.reduce((a, b) => a + b, 0) - 100) < 0.05 && Math.abs(segs.slice(0, 4).reduce((a, b) => a + b, 0) - 54.8) < 0.05 && Math.abs(segs.slice(4, 8).reduce((a, b) => a + b, 0) - 37.1) < 0.05, '자산 막대 — 부동산 54.8 · 금융 37.1 · 합 100 (「계산」 나머지 포함)');
const last = txt(slides[slides.length - 1]);
['2025 한국 부자 보고서', '국세통계포털', '건강보험정책심의위원회', '장기요양위원회', '지역가입자 부과체계', '연금계좌'].forEach(k => is(last.includes(k), '끝 장 출처에 「' + k + '」'));

console.log('[5] 세금 · 건보료 말');
const all = slides.map(txt).join(' ') + ' ' + js;
const banSlide = find('하지 않는') || find('말하지 않습니다') || '';
const plain = slides.filter(s => s !== banSlide).map(s => txt(noNote(s))).join(' ');
is(/요건 충족 시/.test(all), '「요건 충족 시」');
is(/심사 결과에 따릅니다/.test(all), '「심사 결과에 따릅니다」');
is(/계약자 · 피보험자 · 수익자/.test(all), '보험금 과세는 계약 관계에 따른다고 밝힘');
is(!/비과세\s*상품(입니다|이에요|이다)/.test(plain), '「비과세 상품입니다」 단정 0 (금지 장의 나쁜 예는 뺌)');
const visible = src.replace(/<style>[\s\S]*?<\/style>/, '') + core;
const lim = visible.match(/(공제|한도|기준)[^'」<.]{0,10}?\d[\d,]*\s*(억|만\s*원)|(\d[\d,]*\s*(억|만\s*원))\s*(이하|초과|넘|까지)\s*(분리|비과세|공제|피부양)/g);
is(!lim, '공제 · 한도 · 기준 금액 숫자 0 ' + (lim ? lim.join(' / ') : ''));
is(!/(연금소득세|분리과세|피부양자|세액공제)[^.。'」<]{0,30}?\d+\s*세\s*(이상|미만|부터)/.test(visible), '세금 나이 구간 숫자 0');
is(/동결/.test(all) && /\+5\.78%/.test(all), '2027 건보료율 동결 · 장기요양 +5.78%');
is(/세무 전문가/.test(all), '개별 세액은 세무 전문가에게');

console.log('[6] 바깥 · 인쇄 · 이름');
is(!/font-feature-settings[^;}]*tnum|font-variant-numeric\s*:\s*tabular/.test(src + core), 'tnum 0 (4-1번)');
is(/name="robots" content="noindex/.test(src), 'noindex');
is(!/fetch\(|XMLHttpRequest|supabase|sendBeacon|localStorage|sessionStorage/i.test(src + core.replace(/localStorage/g, '')), '서버 부름 0 · 저장 0 — 고객 숫자는 화면 안에서만');
const imgs = src.match(/<img\b[^>]*>/g) || [];
is(imgs.length > 0 && imgs.every(t => /data-ic="/.test(t) && !/\ssrc=/.test(t)), '<img> ' + imgs.length + '개 — 3D 아이콘(data-ic)만');
is(!/(pstatic|naver|daum|kakaocdn|googleusercontent)\./i.test(src + core) && !/<image[^>]+href="http/i.test(src + core), '바깥 그림 주소 0 (9번)');
is(/홍길동/.test(src), '견본 이름 홍길동');

console.log(bad ? '\n✗ ' + bad + '개' : '\n✓ 부자 고민 계산 덱 — 계산 맞음 · 통계 출처대로 · 세금 단정 없음');
process.exit(bad ? 1 : 0);
