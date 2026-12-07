/* 🧾 <b>비과세, 그리고 큰 계약 — 요건 지도 · 세 문 · 고액계약 풀어 가기 20장</b> — 「변액, 파는 사람의 확신 40장」 의 심화 편
   판 X765 · 사장님 말씀 2026-12-07 「비과세에 대해 자세히, 그리고 어떤 식으로 고액계약을 풀어나가면 좋을지도」
   ★ 요건은 소득세법 시행령 제25조(국가법령정보센터 조문정보 · 시행 2026.12.3 판)와 대조해 「무엇을 세나」 만 적었습니다 —
     ③1호 일시납 한도는 계약자 1명당 모든 저축성보험 합계(월적립식 · 종신형은 빼고) · ③2호 월적립식 매달 합계는 추가납입까지 ·
     ④ 종신형은 보험료 합계 한도가 조문에 없고 대신 평생 연금으로만 · ⑥ 계약자 명의 변경(사망 빼고) 등은 그날이 최초납입일.
   몸: app/재무설계/비과세_고액계약_20장.html · 그림은 finacad-core.js 한 곳(tf*) · 넘기기 · 발표자 보기는 finacad-deck.js 한 곳

   ── 보는 것 (브라우저 없음 · 몇 초) ───────────────────────────
     [1] 20장 — 장이 꼭 20 · 장마다 대본 · [시:분 · N분] · 합이 35~55분 · 목차 이름이 DECK.parts 안에
     [2] 계산기 0 · 한 곳 — input 0 · 그림 · data-logic 이 core 에 있다 · 엔진을 다시 만들지 않는다 · 발표자 창 이름이 안 겹친다 · PPT 꼴
     [3] 세금 숫자 0 (2번) — 「한도 · 유지 · 나이 · 기간 · 납입 · 증액 · 공제 · 기준」 곁의 숫자 0 · 금액 · 나이 · 개월 · 배수 숫자 0 (tf* 그림 글까지)
     [4] 조문과 대조한 요건이 화면에 선다 — 「무엇을 세나」 넷이 각자 제 장에
     [5] 조건부 (1 · 2번) — 「요건 충족 시」 · 「심사 결과에 따릅니다」 · 세무 전문가 · 「한도가 없다」 는 「연금으로만」 과 같은 칸에서만 · 단정 말은 하지 않는 말 칸에서만
     [6] 숫자는 한 곳 (5번) — 고액 고객 통계 47만 6천 · 0.92 · 5.91 · 14.67 · 3.34 는 core 의 LOGIC(D1 · D2)에도 같은 값 · 출처 줄
     [7] 쉬운 말 — 2장 풀이표(보험차익 · 최초납입일 · 계약자 1명당) · 「~니다」 말끝 0(출처 줄 · 「심사 결과에 따릅니다」 빼고)
     [8] 바깥 0 — 서버 · 저장 0 · tnum 0 · noindex · 골드 옷 · 실명 0
   되돌려 볼 때: TB_FILE · TB_CORE 로 다른 파일을 물립니다 */
const fs = require('fs');
const D = 'app/재무설계/';
const TB = process.env.TB_FILE || D + '비과세_고액계약_20장.html';
const CORE = process.env.TB_CORE || D + 'finacad-core.js';
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
const tb = rd(TB), core = rd(CORE), eng = rd(D + 'finacad-deck.js');
const txt = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const secs = tb.match(/<section class="s[^"]*"[\s\S]*?<\/section>/g) || [];
const vis = s => s.replace(/<aside class="note">[\s\S]*?<\/aside>/g, '');
const noSrc = s => s.replace(/<p class="src">[\s\S]*?<\/p>/g, '');
const figBody = k => { const i = core.indexOf("put('" + k + "'"); const j = core.lastIndexOf('(function(){', i); return i > 0 && j >= 0 ? core.slice(j, i) : ''; };

console.log('[1] 20장');
is(secs.length === 20, '장이 꼭 20 (지금 ' + secs.length + ')');
const plan = secs.map(s => { const m = s.match(/<aside class="note"><b>\[(\d+):(\d\d) · (\d+)분\]<\/b>/); return m ? { at: +m[1] * 60 + +m[2], n: +m[3] } : null; });
is(plan.every(Boolean), '장마다 대본 · [시:분 · N분]' + (plan.every(Boolean) ? '' : ' — 빠진 장 ' + plan.map((p, i) => p ? 0 : i + 1).filter(Boolean).join(',')));
const tot = plan.reduce((a, p) => a + (p ? p.n : 0), 0);
is(tot >= 35 && tot <= 55, '합 ' + tot + '분 — 45분 안팎');
is(plan.every((p, i) => !p || i === 0 || !plan[i - 1] || p.at === plan[i - 1].at + plan[i - 1].n), '시각이 앞 장 + 분과 맞물린다');
const pm = tb.match(/window\.DECK=\{parts:\[([^\]]*)\]/);
const parts = pm ? pm[1].split(',').map(x => x.replace(/'/g, '').trim()) : [];
const used = secs.map(s => (s.match(/data-part="([^"]+)"/) || [])[1]);
is(parts.length >= 4 && used.every(u => parts.indexOf(u) >= 0) && parts.every(p => used.indexOf(p) >= 0), '목차 ' + parts.length + '갈래 — 장의 data-part 가 모두 DECK.parts 안 · 빈 갈래 0');

console.log('[2] 계산기 0 · 한 곳');
is(!/<input|<select|<textarea|data-step=|data-sc=|oninput=|onchange=/.test(tb) && /계산기 없음/.test(secs[0] || ''), '계산기 0 · 표지에 「계산기 없음」');
const figs = [...new Set((tb.match(/data-fig="([^"]+)"/g) || []).map(x => x.slice(10, -1)))];
const miss = figs.filter(f => !new RegExp("put\\('" + f + "'").test(core));
is(figs.length >= 5 && !miss.length, '그림 ' + figs.length + '개가 core 에 다 있다' + (miss.length ? ' — 없음: ' + miss.join(',') : ''));
const lg = [...new Set((tb.match(/data-logic="([^"]+)"/g) || []).map(x => x.slice(12, -1)))];
is(lg.length >= 4 && lg.every(k => new RegExp("id:'" + k + "'").test(core)), 'data-logic ' + lg.join(' · ') + ' 가 LOGIC 에 있다 — 논리는 교재 · 덱과 한 표');
is(/<script src="finacad-core\.js"><\/script>/.test(tb) && /<script src="finacad-deck\.js"><\/script>/.test(tb) && /href="finacad-deck\.css"/.test(tb) && !/function show\(|new BroadcastChannel|var LOGIC=|put\('/.test(tb), 'core · 엔진 · 옷을 부르고, 안에 다시 만들지 않는다');
is(/chan:'apex-tax-book'/.test(tb) && /win:'apexTaxPv'/.test(tb) && /rail:false/.test(tb) && /CFG\.rail===false/.test(eng), '발표자 창 이름이 다른 덱과 안 겹친다(apex-tax-book) · PPT 꼴(rail:false)');

console.log('[3] 세금 숫자 0');
/* 법 조문 번호 · 날짜 · 판 · 목차 번호는 숫자가 아니라 이름이다 — 지우고 본다 (8번 · 헛것 금지) */
const scrub = t => t.replace(/제\d+조(의\d+)?|제\d+[항호]|[ⅠⅡⅢⅣ]-\d/g, ' ').replace(/\d{4}\.\d{1,2}(\.\d{1,2})?/g, ' ').replace(/\d{4}년/g, ' ').replace(/\[\d+:\d\d · \d+분\]/g, ' ').replace(/\d+장|1명당/g, ' ');
const T3 = scrub(txt(noSrc(tb)));
const KEY = /(한도|유지|나이|기간|납입|증액|선납|공제|기준|최초납입일|비과세|요건)/;
const near = []; let m; const dr = /\d[\d,.]*/g;
while ((m = dr.exec(T3))) { const w = T3.slice(Math.max(0, m.index - 22), m.index + m[0].length + 22); if (KEY.test(w)) near.push(w.trim()); }
is(!near.length, '「한도 · 유지 · 나이 · 기간 · 납입 · 공제 · 기준 · 요건」 곁의 숫자 0' + (near.length ? ' — ' + near.slice(0, 4).join(' / ') : ''));
const UNIT = /\d[\d,.]*\s*(개월|세\s*(이후|부터|이상|이하|미만)|배|만원|억원?)/g;
const u = (T3.replace(/금융자산 10억원 이상/g, ' ').match(UNIT) || []);
is(!u.length, '금액 · 나이 · 개월 · 배수 숫자 0 (고액 고객 정의 「금융자산 10억원 이상」 하나만)' + (u.length ? ' — ' + u.join(' / ') : ''));
const TF = ['tfRoot', 'tfDoors', 'tfClock', 'tfTop', 'tfSteps', 'tfSplit'];
const tfStr = TF.map(k => { const b = figBody(k).replace(/\/\*[\s\S]*?\*\//g, ''); return (b.match(/'[^']*'/g) || []).join(' '); }).join(' ');
is(TF.every(k => figBody(k)) && !/\d\s*(개월|세\b|세 이후|배|만원|억|년)/.test(scrub(tfStr)), 'tf* 그림 ' + TF.length + '장의 글에 기간 · 나이 · 한도 숫자 0 — 세율은 BASE 에서');
is(TF.every(k => /구조 그림|설명용/.test(figBody(k))), 'tf* 그림마다 「구조 그림 · 설명용」 — 숫자를 보여 주는 그림이 아니라고 밝힌다');

console.log('[4] 조문과 대조한 요건');
const S = i => txt(secs[i] || '');
let k;
k = secs.findIndex(s => /<h2>일시납 문/.test(s));
is(k >= 0 && /계약자 1명당/.test(S(k)) && /모든 저축성보험/.test(S(k)) && /월적립식[^.]{0,6}종신형[^.]{0,30}빼/.test(S(k)), '일시납 문 — 「계약자 1명당 · 모든 저축성보험 합계 · 월적립식 · 종신형은 빼고」 (③1호)');
k = secs.findIndex(s => /<h2>월적립식 문/.test(s));
is(k >= 0 && /추가납입까지/.test(S(k)) && /같은 기본보험료/.test(S(k)), '월적립식 문 — 「기본보험료는 같게 · 매달 합계에 추가납입까지」 (③2호)');
k = secs.findIndex(s => /<h2>종신형 연금 문/.test(s));
is(k >= 0 && /계약자 = 피보험자 = 수익자/.test(S(k)) && /보험료 합계 한도가 조문에 없/.test(S(k)) && /연금으로만/.test(S(k)) && /깰 수 없/.test(S(k)), '종신형 연금 문 — 「한 사람 · 평생 연금으로만 · 시작 뒤 못 깸 · 보험료 합계 한도는 조문에 없음」 (④)');
is(/put\('tfClock'/.test(core) && /계약자를 바꿈/.test(figBody('tfClock')) && /돌아가셔서 바뀐 건 빼고/.test(figBody('tfClock')) && /새 최초납입일/.test(txt(tb)), '시계가 다시 도는 날 — 계약자 명의 변경(사망 빼고) · 그날이 새 최초납입일 (⑥)');
is(/시행령 제25조 제3항 제1호/.test(tb) && /제3항 제2호/.test(tb) && /제4항/.test(tb) && /⑥|제6항/.test(tb) && /국가법령정보센터/.test(tb), '출처 줄에 조문(③1호 · ③2호 · ④ · ⑥)과 대조한 곳(국가법령정보센터)');

console.log('[5] 조건부');
const V = txt(vis(tb)), A = txt(tb);
is((V.match(/요건 충족 시/g) || []).length >= 5, '「요건 충족 시」 화면에 ' + (V.match(/요건 충족 시/g) || []).length + '번');
is(/심사 결과에 따릅니다/.test(V) && (A.match(/세무 전문가/g) || []).length >= 8, '「심사 결과에 따릅니다」 · 세무 전문가 ' + (A.match(/세무 전문가/g) || []).length + '번');
const ctxOk = (re, okRe) => { let mm, r = new RegExp(re, 'g'), out = []; while ((mm = r.exec(tb))) {
  const i = mm.index, a = Math.max(...['<td', '<div', '<p ', '<p>', '<aside', '<li', '<h2', '<h3'].map(t => tb.lastIndexOf(t, i)));
  const e = Math.min(...['</td>', '</div>', '</p>', '</aside>', '</li>', '</h2>', '</h3>'].map(t => { const j = tb.indexOf(t, i); return j < 0 ? 1e9 : j; }));
  if (!okRe.test(tb.slice(a, e))) out.push(tb.slice(i, i + 24)); } return out; };
const ban = /xbad|하지 않는 말|말하지 않/;
let o;
o = ctxOk('한도[가는]? (조문에 )?없', /연금으로만|xbad/); is(!o.length, '「한도가 없다」 는 「연금으로만」 과 같은 칸에서만' + (o.length ? ' — ' + o.join(' / ') : ''));
o = ctxOk('비과세 상품이에요|비과세 상품입니다', /대신|아니라|xbad/); is(!o.length, '「비과세 상품이에요」 는 「~대신 · ~아니라」 로만' + (o.length ? ' — ' + o.join(' / ') : ''));
o = ctxOk('무조건', ban); is(!o.length, '「무조건」 은 하지 않는 말 칸에서만' + (o.length ? ' — ' + o.join(' / ') : ''));
o = ctxOk('세금 없어요|상속세 안 내|건보료 안 나와', /xbad|단정하지 않|하지 않는 말/); is(!o.length, '「세금 없어요 · 상속세 안 내요 · 건보료 안 나와요」 는 하지 않는 말 칸에서만' + (o.length ? ' — ' + o.join(' / ') : ''));

console.log('[6] 숫자는 한 곳');
const STATS = ['47만 6천', '0.92%', '5.91%', '14.67%', '3.34%'];
is(STATS.every(s => V.indexOf(s) >= 0 && core.indexOf(s) >= 0), '고액 고객 통계 ' + STATS.length + '개가 화면 · core LOGIC(D1 · D2)에 같은 값');
is(/KB금융지주 경영연구소 「2025 한국 부자 보고서」 \(2025\.12\.14\)/.test(tb) && /국세통계포털/.test(tb), '출처 줄 — KB 보고서 · 국세청 국세통계포털');

console.log('[7] 쉬운 말');
is(/쉽게 말하면/.test(secs[1] || '') && ['보험차익', '최초납입일', '계약자 1명당'].every(w => new RegExp('<td>' + w).test(secs[1] || '')), '2장 풀이표 — 보험차익 · 최초납입일 · 계약자 1명당');
const nd = []; secs.forEach((x, i) => { (txt(noSrc(x)).replace(/심사 결과에 따릅니다/g, '').match(/[가-힣]+니다/g) || []).forEach(w => nd.push((i + 1) + '장 ' + w)); });
is(!nd.length, '말끝은 해요체 — 「~니다」 0' + (nd.length ? ' — ' + nd.slice(0, 5).join(' / ') : ''));

console.log('[8] 바깥 0');
is(!/fetch\(|XMLHttpRequest|supabase|localStorage|sessionStorage|indexedDB/.test(tb), '서버 · 저장 0');
is(!/tnum/.test(tb), 'tnum 0 (4-1번)');
is(/<meta name="robots" content="noindex/.test(tb) && /data-skin="gold"/.test(tb) && /data-theme="light"/.test(tb), 'noindex · 골드 옷 · 밝은 바탕');
is(!/[김이박최정강조윤장임][가-힣]{2}\s*(고객|님)/.test(V.replace(/홍길동/g, '')), '고객 실명 0');

console.log(bad ? '\n✗ ' + bad + '곳' : '\n✓ 비과세 · 큰 계약 20장 — 모두 통과');
process.exit(bad ? 1 : 0);
