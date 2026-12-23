/* 💰 수수료·시책 찾기 + 🤖 자비스가 수수료·시책 · 애스크나우 받아 둔 답으로 답하기 (판 X1051)
   사장님 말씀 2026-12-18 「애스크나우와 + 자비스를 합쳐서 무엇이든 물어보면 가져올수 있을만큼 가져오고 싶고,
   em센터의 수수료와 시책도 물어보면 찾을수 있도록 따로 메뉴에 구성해줘. 그리고, 상품찾아줌 단추 잘 만들고」
   열람 범위 = 「CRM 로그인한 팀원 모두」(사장님 고른 안 · 읽기만).

   지키는 것
     1. 메뉴 「자료 조회」 에 💰 수수료·시책 찾기 한 칸 — 누구나(tk 홈) · 찾기 낱말 「수수료」 「시책」
     2. 자료는 Supabase fee_lookup() 하나로만 — 원본 표(em_commission · em_promotions)를 이 파일이 직접 읽지 않는다
     3. 화면을 여는 것만으로는 서버를 안 부른다(찾기를 누를 때 · 자비스가 물을 때)
     4. 숫자는 EM센터 그대로(익월 · 총 %) — 지어 보태지 않는다 · 「고객에게 보이지 마세요」 를 말한다
     5. 자비스(apex-map.html)는 본체 함수(feeSearch · feeLines · askSnapFind · askOpen)를 부른다 — 서버를 따로 안 부른다
     6. 🔎 상품찾아줌 단추는 주 단추로 · 여는 법은 gojiOpen 한 곳
   node scripts/check-feefind.js */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const R = p => fs.readFileSync(path.join(__dirname, '..', p), 'utf8');
let bad = 0;
const is = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m.replace(/<\/?b>/g, '')); if (!c) bad++; };

const IDX = R('app/index.html'), JS = R('app/apex-fee-find.js'), MAP = R('app/apex-map.html'), ALC = R('app/apex-alril-claim.js');

console.log('\n① 메뉴');
is(/\{id:'fee_find',tk:'홈',icon:'💰',title:'수수료·시책 찾기'/.test(IDX), '  「자료 조회」 에 💰 수수료·시책 찾기 — 누구나(tk 홈)');
is(/'수수료':'fee_find'/.test(IDX) && /'시책':'fee_find'/.test(IDX), '  찾기 낱말 「수수료」 「시책」');
is((IDX.match(/<script src="apex-fee-find\.js\?v=\d+[a-z]?"><\/script>/g) || []).length === 1, '  index.html 에는 script 한 줄');
is(/"fee_find": \{/.test(MAP), '  자비스 지도 사전에도 한 칸(check-guidemap)');

console.log('\n② 자료 · 조용함');
is(/\.rpc\('fee_lookup'\)/.test(JS) && !/from\('em_(commission|promotions|shared)'\)/.test(JS), '  fee_lookup() 하나로만 읽는다 — 원본 표를 직접 안 읽는다');
is(!/feeLoad\(\)\s*;?\s*\}\s*\)\s*\(\)/.test(JS) && !/register\(\)[^\n]*feeLoad/.test(JS), '  화면을 여는 것만으로는 안 부른다(찾기 · 자비스 때만)');
is(/고객에게 보이지 마세요/.test(JS), '  「고객에게 보이지 마세요」 를 말한다');

console.log('\n③ 찾기 — 실제 자료 모양으로');
const ym = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 7);
const FIX = {
  comm: [
    { co: 'DB손해보험', cat: '간편', name: '참좋은 간편건강보험', cond: '3.10.5', next: 520, total: 610.5 },
    { co: 'DB손해보험', cat: '어린이', name: '참좋은 어린이보험', cond: '', next: 480, total: 560 },
    { co: '한화손해보험', cat: '간편', name: '한화 간편건강', cond: '3.5.5', next: 500, total: 590 },
    { co: 'DB생명', cat: '종신', name: 'DB 종신보험', cond: '', next: 300, total: 400 },
    { co: '롯데손해보험', cat: '어린이', name: 'Let : PLAY 자녀보험 (도담도담)', cond: '해지환급금 미지급형 보장담보', next: 550, total: 641.68 }
  ],
  promos: [
    { month: ym, d: { id: 'p1', co: 'DB손해보험', name: 'A+ 익월 통합시책', type: 'bracket', amt: [15, 30, 60], pay: '익월', kind: ['인보험'], memo: '출처: 손해보험사 시책 공지.pdf · AI 2회 일치', periods: [{ from: ym + '-01', to: ym + '-15', th: [5, 10, 20] }] } },
    { month: ym, d: { id: 'p2', co: '한화손해보험', name: '단체보험 익월 시상', type: 'rate', pct: 100, pay: '익월', kind: ['인보험'], periods: [{ from: ym + '-01', to: ym + '-28' }] } },
    { month: ym, d: { id: 'p3', co: '한화손해보험', name: '지운 시책', type: 'rate', pct: 50, periods: [{ from: ym + '-01', to: ym + '-28' }] } }
  ],
  shared: { promoDel: ['p3'], promoEdit: {} }, comm_at: '2026-10-28T10:00:00Z', promo_at: '2026-12-03T01:00:00Z'
};
let rpcCalls = 0;
const W = { CUSTOM: [], document: { addEventListener() {}, getElementById() { return null; } },
  osClient: () => ({ rpc: (n) => { rpcCalls++; return Promise.resolve({ data: n === 'fee_lookup' ? FIX : null }); },
    from: () => ({ select: () => ({ order: () => ({ limit: () => Promise.resolve({ data: [{ q: '순환계 주요치료비 판매 중인 상품', answer: '**한화손해보험**과 DB손해보험에서 판매 중이에요.', fetched_at: '2026-12-18T02:00:00Z' }] }) }) }) }) }) };
W.window = W;
vm.createContext(W); vm.runInContext(JS, W);
is(W.CUSTOM.length === 1 && W.CUSTOM[0].tab === 'fee_find' && rpcCalls === 0, '  화면 등록만으로는 서버 0번');
(async () => {
  await W.feeLoad(); await W.feeLoad();
  is(rpcCalls === 1 && W.FEE.st === 'ok', '  한 창에 한 번만 읽는다 (' + rpcCalls + '번)');
  is(W.FEE.promos.length === 2 && !W.FEE.promos.some(p => p.id === 'p3'), '  EM센터에서 지운 시책(em_shared promoDel)은 안 보인다');
  let r = W.feeSearch('DB 간편 수수료 얼마야');
  is(r.cos.indexOf('DB손해보험') >= 0 && r.comm.length === 1 && r.comm[0].name === '참좋은 간편건강보험' && r.wantFee && !r.wantPro, '  「DB 간편 수수료 얼마야」 → DB 간편 한 줄 (' + r.comm.map(x => x.name).join(',') + ')');
  const L = W.feeLines(r, 6).join('\n');
  is(/익월 520% · 총 610\.5%/.test(L) && /고객에게 보이지 마세요/.test(L), '  숫자는 EM센터 그대로 — 익월 520% · 총 610.5%');
  r = W.feeSearch('DB 수수료');
  is(r.cos.length === 2, '  「DB」 만 말하면 DB손해보험 · DB생명 둘 다 (' + r.cos.join(',') + ')');
  r = W.feeSearch('DB손보 수수료');
  is(r.cos.join() === 'DB손해보험' && r.comm.every(x => x.co === 'DB손해보험'), '  「DB손보」 라고 하면 DB손해보험만');
  r = W.feeSearch('DB생명 종신 수수료');
  is(r.cos.join() === 'DB생명' && r.comm.length === 1, '  「DB생명 종신」 → DB생명 종신 한 줄');
  r = W.feeSearch('한화 시책');
  is(r.promos.length === 1 && r.promos[0].name === '단체보험 익월 시상' && !r.wantFee, '  「한화 시책」 → 이달 한화 시책 (' + r.promos.length + '개)');
  is(W.feePromoDesc(FIX.promos[0].d).how === '5만↑ 15만 · 10만↑ 30만 · 20만↑ 60만', '  구간 시책 한 줄 — 5만↑ 15만 · 10만↑ 30만 · 20만↑ 60만');
  r = W.feeSearch('어린이 수수료');
  is(r.comm.length === 2 && r.comm[0].total >= r.comm[1].total, '  회사 없이 「어린이 수수료」 → 어린이 두 줄(총 % 높은 순)');
  r = W.feeSearch('수수료');
  is(!r.comm.length && /어느 회사/.test(W.feeLines(r).join('')), '  「수수료」 만 물으면 어느 회사·상품인지 되묻는다(전부 쏟지 않음)');
  await W.askSnapLoad();
  const A = W.askSnapFind('순환계 주요치료비 상품');
  is(A.length === 1, '  애스크나우 받아 둔 답 — 「순환계 주요치료비 상품」 에 맞는 것 1개');

  console.log('\n④ 자비스');
  is(/JV_FIND\.push\(\{k:'fee', id:'fee_find'/.test(MAP) && /P\.feeSearch\(q\)/.test(MAP) && /P\.feeLines\(R, 6\)/.test(MAP), '  「…수수료 · 시책」 을 물으면 본체 찾기로 답한다');
  is(/JV_FIND\.push\(\{k:'asknow'/.test(MAP) && /P\.askSnapFind\(q\)/.test(MAP) && /fn:'askOpen'/.test(MAP), '  상품 · 인수 질문엔 애스크나우 받아 둔 답 + 「🔎 상품찾아줌에서 새로 묻기」');
  const seg = MAP.slice(MAP.indexOf("JV_FIND.push({k:'fee'"), MAP.indexOf('/* 두 갈래로 — 「무엇을 · 어떻게」'));
  is(seg.length > 0 && !/fetch\(|\.rpc\(|\.from\('/.test(seg), '  자비스 쪽은 서버를 따로 안 부른다(본체 함수만)');

  console.log('\n⑤ 🔎 상품찾아줌 단추');
  is(/ASK_BTN = '<button type="button" class="btn btn-primary"[^']*gojiOpen\(\\'ask\.html\\'\)[^']*🔎 상품찾아줌/.test(ALC), '  알릴의무/보험금찾아줌 위 주 단추 · 여는 법 gojiOpen 한 곳');
  is(/window\.askOpen = function \(\) \{ if \(typeof window\.gojiOpen === 'function'\) window\.gojiOpen\('ask\.html'\)/.test(JS), '  수수료·시책 화면 · 자비스에서도 같은 길(askOpen → gojiOpen)');

  console.log('\n⑥ 주소로 바로 열기 (판 X1054)');
  is(/lastTab === 'fee_find' && typeof go === 'function'\) go\('fee_find'\)/.test(JS), '  ?go=fee_find 로 바로 열어도 붙는 순간 다시 그림 — 「곧 추가됩니다」 안 뜸');

  console.log(bad ? `\n✗ ${bad}건 실패` : '\n✓ 전부 통과');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
