/* 📘 <b>변액, 파는 사람의 확신 — 실제 데이터 · 해부 · 현장 대본 40장</b> — 40장인가 · 계산기 0 · 숫자마다 출처 · 숫자는 PX 표 한 곳 · 단점을 숨기지 않나 · 단정하지 않나 · PPT 꼴
   판 X750 · 사장님 말씀 2026-12-06 「계산기는 빼고 오직 지식과 분석 변액에 대한 확신이 생기도록 교재를 40장으로 맞춰서 짜」
   판 X751 · 같은 날 「이대로는 전혀 와닿지가 않고, 그냥 지식만 겉도는 느낌 … 변액을 전문적으로 판매해야 하는 사람의 입장에서는 아쉬워」
          → 「응 추천안으로 가고, 왼쪽에 목록을 없애고 PPT 버전으로 가보자」 — 성적표(실제 데이터) 뼈대 + 해부(도구) + 현장(대본)
   판 X764 · 같은 날 「더욱 이제 쉽게 이해할수 있도록 단어와 말투를 바꿔줘」 — 숫자 · 출처 · 40장 그대로, 말만 쉽게(해요체 · 어려운 말은 풀어서)
     [9] PX 표 — 화면에 찍힌 소수점 % 가 PX 표(금감원 유지율 · Morningstar 갭 · 102.1 · 공시 환급률)의 값과 같다 · 「다섯 중 셋」 같은 부풀림 0 · 미국 자료 · 보험사 전체 기준을 밝힌다
     [10] PPT 꼴 — window.DECK.rail=false · 엔진이 왼쪽 띠 대신 아래 띠를 단다 · 교재 · 두 덱의 띠 있는 꼴은 그대로
     [11] 쉬운 말 — 2장에 「어려운 말 → 쉽게 말하면」 풀이표(환급률 · 유지율 · 사업비 · 좌수 · 해지공제) · 그 밖의 장 · 이 교재 그림 글에 특별계정 · 좌수 · 기준가 · 해지공제 · 해지환급금 · 위험보험료 0 · 화면 · 대본에 「~니다」 말끝 0(출처 줄 · 「심사 결과에 따릅니다」 는 빼고)
   몸: app/재무설계/변액확신_40장.html · 그림은 finacad-core.js 한 곳(cv* 넷은 이 교재 몫) · 넘기기 · 발표자 보기는 finacad-deck.js 한 곳

   ── 보는 것 (브라우저 없음 · 몇 초) ───────────────────────────
     [1] 40장 — 장이 꼭 40 · 장마다 대본 · [시:분 · N분] · 합이 한 시간 안팎 · 목차 이름이 DECK.parts 안에
     [2] 계산기 0 — input · select · data-step · data-sc · oninput 0 (말씀 「계산기는 빼고」)
     [3] 한 곳 — 그림 이름 · data-npt · data-logic 이 core 에 다 있다 · 엔진 · 옷을 다시 만들지 않는다 (5번)
     [4] 출처 — 통계 그림이 선 장에는 출처 줄 · 모양만 보이는 cv* 그림엔 「설명용」 · cv* 그림에 숫자(% · 만원) 박음 0 (1 · 9번)
     [5] 단점 — 「손실 가능」 · 「사업비」 를 먼저 · 「예금이 이기는 때」 · 「요건 충족 시」 · 「심사 결과에 따릅니다」 · 「조사 평균」 (1 · 2번)
     [6] 단정 0 — 「사업비 돌려받는다」 · 「원금 보장」 · 「비과세 상품이에요」 · 「무조건」 은 하지 않는 말 칸에서만 · 354 는 「지난 성적」 과 함께 · 2064/2071 0
     [7] 세금 숫자 0 — 유지 기간 · 납입 한도 · 수령 나이 · 기준 금액을 적지 않는다 (2번)
     [8] 바깥 0 — 서버 · 저장 0 · tnum 0 · noindex · 골드 옷 · 홍길동 말고 실명 0 */
const fs = require('fs');
const vm = require('vm');
const D = 'app/재무설계/';
const VB = process.env.VB_FILE || D + '변액확신_40장.html';
const CORE = process.env.VB_CORE || D + 'finacad-core.js';
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
const vb = rd(VB), core = rd(CORE), eng = rd(D + 'finacad-deck.js');
const txt = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const secs = vb.match(/<section class="s[^"]*"[\s\S]*?<\/section>/g) || [];
const vis = s => s.replace(/<aside class="note">[\s\S]*?<\/aside>/g, '');

console.log('[1] 40장');
is(secs.length === 40, '장이 꼭 40 (지금 ' + secs.length + ')');
const plan = secs.map(s => { const m = s.match(/<aside class="note"><b>\[(\d+):(\d\d) · (\d+)분\]<\/b>/); return m ? { at: +m[1] * 60 + +m[2], n: +m[3] } : null; });
is(plan.every(Boolean), '장마다 대본 · [시:분 · N분] — 빠진 장 ' + plan.map((p, i) => p ? 0 : i + 1).filter(Boolean).join(','));
const tot = plan.reduce((a, p) => a + (p ? p.n : 0), 0);
is(tot >= 55 && tot <= 80, '합 ' + tot + '분 — 한 시간 안팎');
is(plan.every((p, i) => !p || i === 0 || !plan[i - 1] || p.at === plan[i - 1].at + plan[i - 1].n), '시각이 앞 장 + 분과 맞물린다');
const pm = vb.match(/window\.DECK=\{parts:\[([^\]]*)\]/);
const parts = pm ? pm[1].split(',').map(x => x.replace(/'/g, '').trim()) : [];
const used = secs.map(s => (s.match(/data-part="([^"]+)"/) || [])[1]);
is(parts.length >= 7 && used.every(u => parts.indexOf(u) >= 0) && parts.every(p => used.indexOf(p) >= 0), '목차 ' + parts.length + '갈래 — 장의 data-part 가 모두 DECK.parts 안 · 빈 갈래 0');

console.log('[2] 계산기 0');
const calc = (vb.match(/<input|<select|<textarea|data-step=|data-sc=|oninput=|onchange=/g) || []);
is(calc.length === 0, 'input · select · data-step · data-sc · oninput 0 (지금 ' + calc.length + ')');
is(/계산기 없음/.test(secs[0] || ''), '표지에 「계산기 없음」 — 무엇인지 처음에 말한다');

console.log('[3] 한 곳');
const figs = [...new Set((vb.match(/data-fig="([^"]+)"/g) || []).map(x => x.slice(10, -1)))];
const figDef = f => new RegExp("put\\('" + f + "'|FIGS\\." + f + "=|(lifeRuler|bigBars)\\('" + f + "'|scene\\('" + f + "'").test(core);
const miss = figs.filter(f => !figDef(f));
is(figs.length >= 18 && !miss.length, '그림 ' + figs.length + '개가 core 에 다 있다' + (miss.length ? ' — 없음: ' + miss.join(',') : ''));
const npt = [...new Set((vb.match(/data-npt="([^"]+)"/g) || []).map(x => x.slice(10, -1)))];
const npSrc = core.slice(core.indexOf('var NP={'), core.indexOf('function npClause('));
const nptMiss = npt.filter(k => !/^(histSrc|rrSrc|tfrSrc|fundSrc|dhSrc|r10|asOf)$/.test(k) || (k === 'r10' && !/r10:/.test(npSrc)));
is(npt.length >= 3 && !nptMiss.length && /function npTok\(/.test(core), 'data-npt ' + npt.length + '곳 — 국민연금 · 동행 숫자는 NP 표에서만 읽는다');
const lg = [...new Set((vb.match(/data-logic="([^"]+)"/g) || []).map(x => x.slice(12, -1)))];
is(lg.every(k => new RegExp("\\b" + k + "\\s*:\\s*\\{|id:'" + k + "'").test(core)), 'data-logic ' + lg.join(' · ') + ' 가 LOGIC 에 있다');
is(/<script src="finacad-core\.js"><\/script>/.test(vb) && /<script src="finacad-deck\.js"><\/script>/.test(vb) && /href="finacad-deck\.css"/.test(vb), 'core · 엔진 · 옷을 부른다');
is(!/function show\(|function next\(|new BroadcastChannel|var NP=|var STEP=|put\('/.test(vb), '교재 안에 엔진 · NP · 그림을 다시 만들지 않는다');
is(/chan:'apex-var-book'/.test(vb) && /win:'apexVarPv'/.test(vb) && /CFG\.chan/.test(eng), '발표자 창 이름이 다른 덱과 안 겹친다(apex-var-book)');

console.log('[4] 출처 · 설명용');
const STAT = ['px102', 'pxKeep', 'pxNation', 'pxLong', 'pxGap', 'scLife', 'scLife2', 'scPoor', 'scMed', 'scNeed', 'npHist', 'npRate', 'scGap', 'npTfr', 'npFund', 'scBill', 'bars72', 'barsTax', 'taxStairs', 'fourGates', 'scUmb', 'scDca', 'barsSurr', 'scSplit', 'scClip'];
const noSrc = secs.map((s, i) => { const f = (s.match(/data-fig="([^"]+)"/) || [])[1]; return f && STAT.indexOf(f) >= 0 && !/class="src"/.test(s) ? (i + 1) + ':' + f : ''; }).filter(Boolean);
is(!noSrc.length, '통계 그림이 선 장마다 출처 줄' + (noSrc.length ? ' — 없음: ' + noSrc.join(',') : ''));
const srcAll = (vb.match(/<p class="src">[\s\S]*?<\/p>/g) || []);
is(srcAll.length >= 12 && srcAll.every(s => /출처|설명용/.test(s)), '출처 줄 ' + srcAll.length + '개 — 모두 「출처」 나 「설명용」 으로 시작');
const cvBody = k => { const i = core.indexOf("put('" + k + "'"); const j = core.lastIndexOf('(function(){', i); return i > 0 && j >= 0 ? core.slice(j, i) : ''; };
is(['cvTime', 'cvCost'].every(k => /모양은 설명용/.test(cvBody(k))), 'cvTime · cvCost 그림 안에 「모양은 설명용」');
is(/손실(이|은) 날 수 있/.test(cvBody('cvWhyLoss')) && /적합성/.test(cvBody('cvFit')), 'cvWhyLoss 에 「손실이 날 수 있다」 · cvFit 에 「적합성」');
is(['cvTime', 'cvCost', 'cvWhyLoss', 'cvFit'].every(k => { const b = cvBody(k).replace(/\/\*[\s\S]*?\*\//g, ''); const strs = (b.match(/'[^']*'/g) || []).join(' '); return b && !/\d\s*%|\d\s*만원|\d\s*억/.test(strs); }), 'cv* 그림 글에 % · 만원 · 억 숫자 0 — 모양만 보인다');
is((core.match(/put\('cvTime'/g) || []).length === 1, 'cv* 는 core 한 곳');

console.log('[5] 단점을 숨기지 않는다');
const V = txt(vis(vb)), A = txt(vb);
is(/손실 가능/.test(V) && (V.match(/손실/g) || []).length >= 8, '「손실 가능」 · 손실 ' + (V.match(/손실/g) || []).length + '번 화면에');
is(/<h2>[^<]*예금이 이기는 때/.test(vb) && /변액이 (집니다|져요)/.test(V), '「예금이 이기는 때」 · 「변액이 집니다」 — 지는 자리를 먼저 말한다');
is(/data-clause/.test(vb) && /적거나 없을 수/.test(A), '사업비 약관 문구를 그대로 · 「적거나 없을 수」');
is(/요건 충족 시/.test(V) && (V.match(/요건 충족 시/g) || []).length >= 3 && (A.match(/요건 충족 시/g) || []).length >= 6, '「요건 충족 시」 ' + (V.match(/요건 충족 시/g) || []).length + '번');
is(/심사 결과에 따릅니다/.test(V), '「심사 결과에 따릅니다」');
is(/설명용/.test(V), '「미국 자료」 · 「보험사 전체 기준」 · 「설명용」 — 숫자의 테두리를 밝힌다');

console.log('[6] 단정 0');
/* 단정 말이 선 자리 — 그 말을 품은 칸(td · div · p · aside · li) 하나만 본다. 옆 칸의 「아니라」 로 빠져나가지 않게 */
const ctxOk = (re, okRe) => { let m, r = new RegExp(re, 'g'), out = []; while ((m = r.exec(vb))) {
  const i = m.index, a = Math.max(...['<td', '<div', '<p ', '<p>', '<aside', '<li', '<h2', '<h3'].map(t => vb.lastIndexOf(t, i)));
  const e = Math.min(...['</td>', '</div>', '</p>', '</aside>', '</li>', '</h2>', '</h3>'].map(t => { const j = vb.indexOf(t, i); return j < 0 ? 1e9 : j; }));
  if (!okRe.test(vb.slice(a, e))) out.push(vb.slice(i, i + 24)); } return out; };
const ban = /xbad|단정하지 않|하지 않는 말|말하지 않|말하는 순간|라는 질문/;
let o;
o = ctxOk('사업비[^<。]{0,14}돌려받', ban); is(!o.length, '「사업비 돌려받는다」 는 하지 않는 말 칸에서만' + (o.length ? ' — ' + o.join(' / ') : ''));
o = ctxOk('원금 보장|원금이 보장', ban); is(!o.length, '「원금 보장」 은 하지 않는 말 칸에서만' + (o.length ? ' — ' + o.join(' / ') : ''));
o = ctxOk('비과세 상품이에요|비과세 상품입니다', ban); is(!o.length, '「비과세 상품이에요」 는 하지 않는 말 칸에서만' + (o.length ? ' — ' + o.join(' / ') : ''));
o = ctxOk('무조건', ban); is(!o.length, '「무조건」 은 하지 않는 말 칸에서만' + (o.length ? ' — ' + o.join(' / ') : ''));
o = ctxOk('곧 망해', ban); is(!o.length, '「국민연금 곧 망해요」 는 하지 않는 말 칸에서만');
o = ctxOk('354', /지난 성적|xbad/); is(!o.length && /data-npt="r10"/.test(vb), '354 · 10년 수익률은 「지난 성적」 과 함께만' + (o.length ? ' — ' + o.join(' / ') : ''));
is(!/2064|2071/.test(vb), '확인 안 된 소진 연도 2064 · 2071 0');

console.log('[7] 세금 숫자 0');
/* 세금 요건 숫자 — 「비과세 · 요건」 곁에 붙은 기간 · 한도만 본다. 「10년 이상 유지한 계약의 환급률」 같은 통계의 테두리는 세금 숫자가 아니다 (8번 · 헛것 금지) */
const TXR = /(비과세|요건)[^.。」]{0,24}(\d+\s*년\s*이상|월\s*\d+(\.\d+)?\s*만원|\d+\s*세\s*(이후|부터)|\d+(,\d+)?억)|(\d+\s*년\s*이상\s*(유지|납입)|월\s*\d+(\.\d+)?\s*만원\s*(이하|한도)|\d+\s*세\s*(이후|부터)\s*(수령|연금))[^.。」]{0,24}(비과세|요건)|(1,?200|1,?500|2,?000)\s*만원\s*(이하|초과|넘)/g;
const tx = (V.match(TXR) || []);
is(tx.length === 0, '유지 기간 · 납입 한도 · 수령 나이 · 기준 금액 숫자 0' + (tx.length ? ' — ' + tx.join(' / ') : ''));

console.log('[9] PX 표 — 숫자 한 곳');
let PXv = null; try { const box = {}; vm.runInNewContext(core.slice(core.indexOf('var PX={'), core.indexOf('function pxTok(')) + ';out=PX;', box); PXv = box.out; } catch (e) { console.log('    ' + e.message); }
is(!!PXv && PXv.gap && PXv.keep && PXv.r102 && PXv.long && PXv.nation && /function pxTok\(/.test(core) && (core.match(/var PX=\{/g) || []).length === 1, 'PX 표 한 벌 · pxTok');
const pxNums = new Set(); const walk = o => { if (typeof o === 'number') pxNums.add(+o.toFixed(1)); else if (o && typeof o === 'object') Object.values(o).forEach(walk); }; walk(PXv);
if (PXv) pxNums.add(+(PXv.gap.fund - PXv.gap.inv).toFixed(1));
[15.4, 2.5, 62.6, 51.5, 103.0, 103.3].forEach(x => pxNums.add(x));   /* 세율 · 다른 출처(APEX 인사이트 · 이미 다른 자가 지킴) */
const shown = (A.match(/\d+\.\d(?=\s*%)/g) || []).map(Number);
const stray = [...new Set(shown.filter(x => !pxNums.has(+x.toFixed(1))))];
is(shown.length >= 10 && !stray.length, '화면 · 대본의 소수점 % ' + shown.length + '곳이 PX 표 값과 같다' + (stray.length ? ' — 표에 없는 값: ' + stray.join(', ') : ''));
is(!!PXv && /미국 자료/.test(PXv.gap.src) && /보험사 전체 기준/.test(PXv.keep.src) && /보도에 없/.test(PXv.r102.src), '출처 줄이 숫자의 테두리를 밝힌다 — 갭은 「미국 자료」 · 유지율은 「보험사 전체 기준」 · 102.1 은 산정 기준이 「보도에 없」 다');
is(!/다섯 중 셋|열에 여섯/.test(A), '「다섯 중 셋」 같은 부풀림 0 — 5년 유지율 45.7%는 「절반 넘게」');
is(/data-px="r102Src"/.test(vb) && /data-px="keepSrc"/.test(vb) && /data-px="gapSrc"/.test(vb) && /data-px="longSrc"/.test(vb), '성적표 네 장의 출처 줄은 PX 표에서 읽는다(data-px)');
is(/\[data-px\]/.test(eng) && /pxTok/.test(eng), '엔진이 data-px 를 채운다');
const s102 = secs.findIndex(x => /data-fig="px102"/.test(x)), sLong = secs.findIndex(x => /data-fig="pxLong"/.test(x));
is(s102 >= 0 && sLong >= 0 && s102 !== sLong && /같은 줄에 놓고 견주지 않/.test(secs[sLong]), '102.1%(실제 평균)와 공시 환급률을 한 장에 견주지 않는다 · 그렇게 적어 둔다');

console.log('[10] PPT 꼴');
is(/rail:false/.test(vb) && /CFG\.rail===false/.test(eng) && /className='ppf'/.test(eng), 'DECK.rail=false · 엔진이 왼쪽 띠 대신 아래 띠(.ppf)');
is(/\.norail \.m\{/.test(rd(D + 'finacad-deck.css')) && !/rail:false/.test(rd(D + '연금변액_클로징덱.html') + rd(D + '부자고민_계산덱.html')), 'PPT 꼴 옷은 .norail 아래에만 — 두 덱은 띠 있는 꼴 그대로');

console.log('[11] 쉬운 말');
const JARGON = ['특별계정', '좌수', '기준가', '해지공제', '해지환급금', '위험보험료'];
const s2 = secs[1] || '';
is(/쉽게 말하면/.test(s2) && ['환급률', '유지율', '사업비', '좌수', '해지공제'].every(w => new RegExp('<td>[^<]*' + w).test(s2)), '2장에 풀이표 — 환급률 · 유지율 · 사업비 · 좌수 · 해지공제를 쉬운 말로');
const jg = []; secs.forEach((x, i) => { if (i === 1) return; const t = txt(x.replace(/<p class="src">[\s\S]*?<\/p>/g, '')); JARGON.forEach(w => { if (t.indexOf(w) >= 0) jg.push((i + 1) + '장 ' + w); }); });
is(!jg.length, '2장 밖의 화면 · 대본에 어려운 말 0' + (jg.length ? ' — ' + jg.join(' / ') : ''));
const pxOwn = ['px102', 'pxKeep', 'pxNation', 'pxLong', 'pxGap', 'pxFormula', 'pxFlow', 'pxDays', 'cvTime', 'cvCost', 'cvWhyLoss', 'cvFit'];
const fj = []; pxOwn.forEach(k => { const b = cvBody(k).replace(/\/\*[\s\S]*?\*\//g, ''); const strs = (b.match(/'[^']*'/g) || []).join(' '); JARGON.forEach(w => { if (strs.indexOf(w) >= 0) fj.push(k + ' ' + w); }); });
is(pxOwn.every(k => cvBody(k)) && !fj.length, '이 교재 그림 ' + pxOwn.length + '장의 글에 어려운 말 0' + (fj.length ? ' — ' + fj.join(' / ') : ''));
const nd = []; secs.forEach((x, i) => { const t = txt(x.replace(/<p class="src">[\s\S]*?<\/p>/g, '')).replace(/심사 결과에 따릅니다/g, ''); (t.match(/[가-힣]+니다/g) || []).forEach(w => nd.push((i + 1) + '장 ' + w)); });
is(!nd.length, '화면 · 대본 말끝은 해요체 — 「~니다」 0' + (nd.length ? ' — ' + nd.slice(0, 6).join(' / ') : ''));

console.log('[8] 바깥 0');
is(!/fetch\(|XMLHttpRequest|supabase|localStorage|sessionStorage|indexedDB/.test(vb), '서버 · 저장 0');
is(!/tnum/.test(vb), 'tnum 0 (4-1번)');
is(/<meta name="robots" content="noindex/.test(vb) && /data-skin="gold"/.test(vb) && /data-theme="light"/.test(vb), 'noindex · 골드 옷 · 밝은 바탕');
is(!/[김이박최정강조윤장임][가-힣]{2}\s*(고객|님)/.test(V.replace(/홍길동/g, '')), '고객 실명 0');

console.log(bad ? '\n✗ ' + bad + '곳' : '\n✓ 변액 확신 40장 — 모두 통과');
process.exit(bad ? 1 : 0);
