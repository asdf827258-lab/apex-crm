/* 🧭🎣 <b>상품전략기 + 미끼상품&접촉전략 = 한 칸</b> — 판 X468
   사장님 말씀 2026-11-17 「미끼상품 접촉전략 + 상품전략기를 하나로 만들자 · 가독성 좋고 사용하기 편하도록」.

   ── 보는 것 ─────────────────────────────────────────────────
     [1] 대본 자료가 <b>한 곳</b>이다 — app/상담자료/mikki-talk-data.js 가 상황 10 · 호칭 7 · script() 를 내고,
         책(RP 제조기)은 그것을 읽을 뿐 표를 또 적지 않는다 (5번)
     [2] 상품전략기가 같은 파일을 싣고 「🎣 문 열기」 탭 · 상품 상세 칸 · 책 펼치기를 가진다.
         대본 글을 쪽에 또 적지 않는다(던지는 한마디가 쪽 안에 글자로 박혀 있으면 두 벌)
     [3] 서랍에는 상품전략기 한 칸 — mikki_talk 는 hide 로 <b>목록에서만</b> 숨고 길(go 분기·주소)은 산다 (6번)
     [4] 대본 함수가 실제로 돈다 — 상황마다 13줄 · 첫 줄에 호칭 · 낱말로 상황을 찾는다
   ⚠ 되돌림: 책에 var CATS={ 를 도로 넣기 · 쪽에서 script 줄 빼기 · hide 빼기 — 셋 다 웁니다.
   브라우저를 안 띄웁니다 — 몇 초면 끝납니다.                                              */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = process.cwd();
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = p => { try { return fs.readFileSync(path.join(ROOT, p), 'utf8'); } catch (e) { return ''; } };

console.log('🧭🎣 상품전략기 + 미끼상품&접촉전략 = 한 칸 (판 X468)');
const DATA = rd('app/상담자료/mikki-talk-data.js');
const BOOK = rd('app/상담자료/미끼상품_접촉전략.html');
const PAGE = rd('app/insight/index.html');
const SRC = rd('app/index.html');

console.log('\n[1] 대본 자료는 한 곳');
is(DATA.length > 0, 'app/상담자료/mikki-talk-data.js 가 있다');
is(/<script src="mikki-talk-data\.js"><\/script>/.test(BOOK), '책이 그 파일을 싣는다');
is(!/var CATS=\{/.test(BOOK) && !/var TYPES=\{/.test(BOOK), '책 안에 상황표·호칭표를 <b>또 적지 않았다</b>');
is(/MK\.script\(curType/.test(BOOK), '책 RP 제조기가 같은 script() 로 대본을 만든다');

console.log('\n[2] 상품전략기 「🎣 문 열기」');
is(PAGE.indexOf('<script src="../상담자료/mikki-talk-data.js"></script>') > 0, '상품전략기가 같은 파일을 싣는다');
is(/data-t="talk"/.test(PAGE) && /talk: renderTalk/.test(PAGE), '「🎣 문 열기」 탭이 서고 그려진다');
is(/이 상품으로 문 여는 법/.test(PAGE) && /tkFrom\(/.test(PAGE), '상품 상세에서 그 상품의 대본으로 간다');
is(/const BOOK_URL = '\.\.\/상담자료\/미끼상품_접촉전략\.html'/.test(PAGE) && fs.existsSync(path.join(ROOT, 'app/상담자료/미끼상품_접촉전략.html')), '책 27장을 그 자리에서 펼친다 — 주소가 실제 파일');
const ctx = { window: {} }; try { vm.runInNewContext(DATA, ctx); } catch (e) { console.log('    ' + e.message); }
const M = ctx.window.MK_TALK || null;
const hooks = M ? Object.keys(M.CATS).map(k => M.CATS[k].hook) : [];
is(hooks.length && hooks.every(h => PAGE.indexOf(h) < 0), '대본 글을 쪽에 글자로 박지 않았다 (두 벌 금지)');

console.log('\n[3] 서랍은 한 칸');
is(/\{id:'insight',icon:'🧭',title:'상품전략기'/.test(SRC), '🧭 상품전략기 칸이 선다');
is(/\{id:'mikki_talk',[^}]*hide:true/.test(SRC), '미끼상품&접촉전략은 <b>목록에서만</b> 숨는다 (hide)');
is(/var MKTALK_URL='상담자료\/미끼상품_접촉전략\.html'/.test(SRC) && /function mountMkTalk/.test(SRC), '숨겨도 책으로 가는 길(go · 주소)은 산다');

console.log('\n[4] 대본이 실제로 돈다');
is(!!M && Object.keys(M.CATS).length === 10 && Object.keys(M.TYPES).length === 7, '상황 10 · 호칭 7');
const r = M ? M.script('head40', ['hospital', 'accident']) : null;
is(!!r && r.lines.length === 13 && r.lines[0][1].indexOf('사장님,') === 0, '대본 13줄 · 첫 줄이 고른 호칭(사장님)으로 열린다');
is(!!r && r.dambo.length === 5, '담보는 다섯까지 합친다');
is(!!M && M.detect('운전자 벌금 합의금')[0] === 'driver', '글에서 상황을 찾는다(운전 → 운전·교통)');
is(!!M && M.script('general', []).keys[0] === 'cancer3', '아무것도 안 고르면 암·뇌·심장 (책과 같은 기본값)');

console.log('\n[5] 약관 직접 비교 · PC 좌우 (같은 판 추가 말씀)');
is(/function cmpBox\(/.test(PAGE) && /const CMP_MAX = 4;/.test(PAGE) && /id="cmp"/.test(PAGE), '약관 비교 탭에 「약관 원문으로 직접 비교」 가 있다 — 4개까지 나란히');
is(/const cmpPool = \(\) => P\.filter\(p => p\.terms\)/.test(PAGE), '고르는 상품은 <b>약관을 연 상품 전부</b>(편집부 다섯 주제에 갇히지 않음)');
is(/cmpOpen\(\[/.test(PAGE), '편집부 비교표에서 그 상품들의 상세 비교로 이어진다');
is(/\.pc2\{display:grid/.test(PAGE) && /\.tc2\{display:grid/.test(PAGE) && /\.tk-grid\{display:grid/.test(PAGE), 'PC 좌우 화면 — 이번 달·추천(pc2) · 약관 비교(tc2) · 문 열기(tk-grid)');

console.log('\n[6] 📑 편집부 비교표 → 줄마다 약관 원문 (판 X472 · 사장님 말씀 「약관 세개 비교해주는 디테일을 더 높여줘」)');
let SEED = null;
// 판 X680 (2026-12 새 달): [6]~[16] 은 11월 판의 상품·약관을 잰 기록이라, 새 달로 갈아 끼운 뒤에는 보관한 11월 판(app/insight/2026-11.html — 11월 마지막 라이브 그대로)을 잰다.
const PAGE11 = rd('app/insight/2026-11.html') || PAGE;
try { const TAG = '<script id="seed" type="application/json">', a = PAGE11.indexOf(TAG) + TAG.length; SEED = JSON.parse(PAGE11.slice(a, PAGE11.indexOf('</script>', a))); } catch (e) {}
const TDS = SEED ? (SEED.editorial.terms_compare || []).filter(t => t.detail) : [];
is(/function tdHTML\(/.test(PAGE) && /tdHTML\(tcs\[TC\]/.test(PAGE), '약관 비교 탭이 편집부 비교 밑에 상세표를 그린다');
is(TDS.length >= 3, '편집부 비교 ' + TDS.length + '개에 상세표가 붙었다 (3개 이상)');
let quoted = 0, okc = 0, badLen = 0, wide = 0, fake = 0;
TDS.forEach(t => (t.detail.rows || []).forEach(r => {
  if ((r.cells || []).length !== t.detail.ids.length) badLen++;
  (r.cells || []).forEach(c => { if (c.quote) { quoted++; if (c.vf && c.vf.ok) okc++; if (!c.vf) fake++; } if (String(c.v || '').length > 70) wide++; });
}));
is(TDS.length && TDS.every(t => t.detail.rows.length >= 15), '표마다 줄 15개 이상 — 요약표(5~8줄)보다 넓다 (' + TDS.map(t => t.detail.rows.length).join('·') + ')');
is(badLen === 0, '줄마다 칸 수 = 상품 수');
is(fake === 0, '원문 문장이 있는 칸은 전부 대조 결과(vf)를 들고 있다 — 대조 안 한 문장을 「약관 문장」 으로 보이지 않게 (' + fake + ')');
is(quoted > 0 && okc / quoted >= 0.95, '원문 대조 ' + okc + '/' + quoted + ' (95% 이상 · 못 한 것은 약관 PDF 가 없는 칸)');
is(wide === 0, '쉬운 한 줄은 짧게 (70자 넘는 칸 ' + wide + ')');
is(/보장을 안 한다는 뜻이 아니라/.test(PAGE), '「약관에서 못 찾음 ≠ 보장 안 함」 을 화면이 말한다');
is(/발췌 — 원문 대조 안 됨/.test(PAGE), '대조 안 된 칸은 「약관 문장 그대로」 라고 부르지 않는다');

console.log('\n[7] 📑 비교 주제 넓히기 — 지난달 상품까지 (판 X480 · 사장님 말씀 「다음 작업 진행해줘」)');
is(TDS.length >= 8, '줄마다 상세표가 붙은 비교 ' + TDS.length + '개 (8개 이상 — 종신·간편·수술비·장기요양·10월 암까지)');
const PIDS = new Set(SEED ? SEED.products.map(p => p.id) : []);
is(TDS.every(t => t.detail.ids.every(id => PIDS.has(id))), '상세표의 상품 id 가 판에 다 있다 (지난달 상품은 2610- 접두어)');
is(TDS.every(t => t.cols && t.cols.length === t.detail.ids.length && (t.rows || []).every(r => r.length === t.cols.length + 1) && (!(t.best || []).length || t.best.length === t.rows.length)), '요약표 칸·줄·유리 표시 수가 상세표와 짝이 맞는다');
// disp = 글자층이 뒤섞인 PDF 를 화면 순서로 되돌린 문장. 순서만 바꿀 수 있다 — 글자 묶음이 quote 와 같아야 한다(verify_detail.py 와 같은 규칙)
const PUA = /[\ue000-\uf8ff]|[\udb80-\udbff][\udc00-\udfff]/g, CIRC = /[\u2460-\u2473\u2776-\u277f]/g;
const nrm = x => String(x || '').normalize('NFKC').replace(/[\s\u00a0·ㆍ‧∙•「」『』“”"'‘’()\[\]<>〈〉《》,.:;~∼\-–—_\/|]/g, '');
const bag = x => [...x].sort().join('');
let dn = 0, dbad = 0;
TDS.forEach(t => t.detail.rows.forEach(r => r.cells.forEach(c => { if (!c.disp) return; dn++;
  if (!(c.vf && c.vf.ok) || bag(nrm(c.quote.replace(PUA, '').replace(CIRC, ''))) !== bag(nrm(c.disp.replace(CIRC, '')))) dbad++; })));
is(dbad === 0, '읽기용 문장(disp) ' + dn + '칸 — 글자는 원문 그대로, 순서만 화면대로 (어긋남 ' + dbad + ')');
is(/c\.disp \? '약관 문장 그대로\(PDF 글자 순서가 섞여/.test(PAGE), 'disp 칸은 「순서를 정리했다」 고 화면에 밝힌다');

console.log('\n[8] 🧑‍⚕️ 간병인 비교 4사 — 약관 없는 칸을 빼고 받을 수 있는 약관으로 (판 X483 · 사장님 말씀 「10. 다음작업 진행해줘」)');
const CARE = TDS.find(t => /^간병인 담보/.test(t.title));
is(CARE && CARE.detail.ids.length === 4 && !CARE.detail.ids.includes('hanwha-fire-01'), '간병인 비교는 메리츠·KB·DB·삼성 4칸 (약관 PDF 없는 한화손보 칸을 뺐다)');
let qn = 0, qbad = 0;
TDS.forEach(t => t.detail.rows.forEach(r => r.cells.forEach(c => { if (!c.quote) return; qn++; if (!(c.vf && c.vf.ok)) qbad++; })));
is(qn > 0 && qbad === 0, '상세표 약관 문장 ' + qn + '칸이 전부 PDF 에서 글자 그대로 (못 맞춘 칸 ' + qbad + ')');

console.log('\n[9] 🔎 「약관에서 못 찾음」 칸 다시 찾기 (판 X485 · 사장님 말씀 「11. 다음작업 진행해줘」)');
// 판 X590 에서 수술비 비교(2사)가 종수술비 4사 + N대 질병수술비 4사로 바뀌어 [14] 가 따로 잰다 — 여기는 나머지 9개
const SURG = /^(수술비 2사|종수술비\(1-5종\)|N대 질병수술비)/;
let mq = 0, mn = 0;
TDS.filter(t => !SURG.test(t.title)).forEach(t => t.detail.rows.forEach(r => r.cells.forEach(c => { if (c.quote) mq++; else mn++; })));
is(mq >= 541 && mn <= 72, '약관 문장 붙은 칸 ' + mq + '개 · 못 찾음 ' + mn + '칸 (수술비 빼고 · 다시 찾기 뒤 541 · 72칸 — 줄면 안 됨)');
is(TDS.every(t => !(t.detail.rows || []).some(r => r.cells.some(c => !c.quote && !/못 찾음/.test(c.v || '')))), '원문 없는 칸은 모두 「약관에서 못 찾음」 이라고 말한다 (지어낸 해설 0)');

console.log('\n[14] ✂️ 수술비 — 종수술비(1-5종) 4사 + N대 질병수술비 4사 (판 X590 · 사장님 말씀 「N대 수술비 / 종수술비 의 약관까지 비교까지 하면 … 완전 디테일한 설계가 가능할거 같은데」)');
const SJ = TDS.find(t => t.title === '종수술비(1-5종) 4사 약관 비교'), SN = TDS.find(t => t.title === 'N대 질병수술비 4사 약관 비교');
is(!TDS.some(t => /^수술비 2사/.test(t.title)), '옛 「수술비 2사」 는 종수술비 4사로 바뀌었다 (두 벌이 아니다)');
is(!!SJ && SJ.detail.ids.join() === 'meritz-fire-02,2610-nh-fire-03,db-fire-05,heungkuk-fire-04', '종수술비 4칸 — 메리츠 체증형 · NH 원더풀 · DB · 흥국 (같은 약관 안 동일질병당·매회형은 줄로 가름)');
is(!!SN && SN.detail.ids.join() === 'samsung-fire-02,meritz-fire-02,hana-fire-01,heungkuk-life-01', 'N대 질병수술비 4칸 — 삼성 111대 · 메리츠 131대 · 하나 136대 · 흥국생명 130대');
const sIdx = TDS.indexOf(SJ), nIdx = TDS.indexOf(SN);
is(sIdx >= 0 && nIdx === sIdx + 1, '두 표가 나란히 선다 (종수술비 바로 뒤 N대)');
let sq = 0, sok = 0, sn = 0;
[SJ, SN].filter(Boolean).forEach(t => t.detail.rows.forEach(r => r.cells.forEach(c => { if (c.quote) { sq++; if (c.vf && c.vf.ok) sok++; } else sn++; })));
is(sq >= 144 && sok === sq, '수술비 두 표 약관 문장 ' + sok + '/' + sq + ' 원문 일치 (144칸 이상 · 못 찾음 ' + sn + '칸)');
is([SJ, SN].every(t => t && t.detail.rows.length >= 20 && t.cols.length === 4 && (t.detail.takeaways || []).length >= 3), '표마다 22줄 안팎 · 요약 4칸 · 약관으로 본 차이 3개 이상');
is(!!SN && /설계서/.test(SN.takeaway) && !!SJ && /설계서/.test(SJ.takeaway), '「실제 플랜에 든 특약·금액은 설계서로」 를 한 줄 결론이 말한다');
is(!!SN && SN.cols.every(c => /\d+대/.test(c)), 'N대 칸 이름에 특약(○○대)이 드러난다 — 소식지 상품 이름만 쓰지 않음');

console.log('\n[10] 📜 상품 카드 약관 근거 넓히기 — 공시실에서 받아 15개 더 (판 X487 · 사장님 말씀 「12. 다음작업 진행해줘」)');
const TP = SEED ? SEED.products.filter(p => p.terms) : [];
is(TP.length >= 52, '약관 발췌(지급기준 5줄 · 유리/주의/비교)가 붙은 상품 ' + TP.length + '개 (37 → 52 이상)');
const NEWT = ['hana-fire-01', 'heungkuk-fire-01', 'lotte-fire-03', 'hyundai-marine-01', 'nh-fire-01', 'kb-fire-03', 'db-fire-05', 'nh-life-02', 'aia-life-03', 'metlife-04', 'kyobo-life-02', 'samsung-life-02', 'shinhan-life-04', 'tongyang-life-02', 'kb-life-01'];
let tq = 0, tbad = 0;
NEWT.forEach(id => { const p = TP.find(x => x.id === id); if (!p) { tbad++; return; }
  [...(p.terms.clauses || []), ...Object.values(p.terms.pay_rules || {})].forEach(q => { if (!q || !q.quote) return; tq++; if (!(q.vf && q.vf.ok)) tbad++; }); });
is(tq > 0 && tbad === 0, '새로 붙인 15개 상품의 약관 문장 ' + tq + '개가 전부 PDF 에서 글자 그대로 (어긋남 ' + tbad + ')');

console.log('\n[11] 📜 약관 근거 두 번째 묶음 — 근거 없던 회사까지 15개 더 (판 X490 · 사장님 말씀 「다음작업 진행해줘」)');
is(TP.length >= 67, '약관 발췌가 붙은 상품 ' + TP.length + '개 (52 → 67 이상)');
const NEWT2 = ['hanwha-life-04', 'hanwha-life-05', 'nh-life-03', 'shinhan-life-03', 'hana-fire-02', 'hana-life-02', 'hana-life-03', 'abl-life-03', 'abl-life-01', 'lina-fire-01', 'lina-fire-02', 'heungkuk-life-02', 'heungkuk-life-05', 'heungkuk-fire-03', 'lina-life-01', 'aia-life-01'];
let tq2 = 0, tbad2 = 0;
NEWT2.forEach(id => { const p = TP.find(x => x.id === id); if (!p) { tbad2++; return; }
  [...(p.terms.clauses || []), ...Object.values(p.terms.pay_rules || {})].forEach(q => { if (!q || !q.quote) return; tq2++; if (!(q.vf && q.vf.ok) || q.quote.indexOf('…') >= 0) tbad2++; }); });
is(tq2 > 0 && tbad2 === 0, '새 15개 + AIA 의 약관 문장 ' + tq2 + '개가 전부 PDF 에서 글자 그대로, 「…」 생략 없음 (어긋남 ' + tbad2 + ')');
const HL3 = SEED ? SEED.products.find(p => p.id === 'hana-life-03') : null;
is(!!HL3 && JSON.stringify(HL3).indexOf('낸 보험료 전부 환급') < 0 && JSON.stringify(HL3).indexOf('지금까지 낸 보험료를 전부') < 0, '하나생명 THE 연결된 종신 — 환급은 「납입하기로 한 보험료 전부」 (「지금까지 낸 보험료」 아님)');


console.log('\n[12] 📜 약관 근거 세 번째 묶음 — 17개 더, 카드 문장도 약관에 맞춤 (판 X492 · 사장님 말씀 「다음 작업 진행해줘」)');
is(TP.length >= 84, '약관 발췌가 붙은 상품 ' + TP.length + '개 (67 → 84 이상)');
const NEWT3 = ['chubb-01', 'chubb-03', 'metlife-03', 'tongyang-life-05', 'samsung-fire-02', 'samsung-fire-03', 'db-fire-02', 'hyundai-marine-02', 'im-life-01', 'kb-life-04', 'miraeasset-life-01', 'kyobo-life-01', 'lina-life-03', 'lotte-fire-02', 'nh-fire-02', 'heungkuk-fire-02', 'heungkuk-life-01'];
let tq3 = 0, tbad3 = 0;
NEWT3.forEach(id => { const p = TP.find(x => x.id === id); if (!p) { tbad3++; return; }
  [...(p.terms.clauses || []), ...Object.values(p.terms.pay_rules || {})].forEach(q => { if (!q || !q.quote) return; tq3++; if (!(q.vf && q.vf.ok) || q.quote.indexOf('…') >= 0) tbad3++; }); });
is(tq3 > 0 && tbad3 === 0, '새 17개 상품의 약관 문장 ' + tq3 + '개가 전부 PDF 에서 글자 그대로, 「…」 생략 없음 (어긋남 ' + tbad3 + ')');
const PJ = id => { const p = SEED ? SEED.products.find(x => x.id === id) : null; return p ? JSON.stringify(p) : ''; };
const MET = PJ('metlife-03');
is(MET.indexOf('달러저축전환 뒤 중도인출') >= 0 && MET.indexOf('"중도인출 1회 해약환급금 50% 한도, 추가납입') < 0, '메트 백만인 달러종신 — 중도인출은 「달러저축전환 뒤」 (주계약은 약관 제33조의3 로 불가)');
const DBF = PJ('db-fire-02');
is(!!DBF && DBF.indexOf('전이암은 원발부위 기준으로 판정') < 0 && DBF.indexOf('전이된 부위') >= 0, 'DB 마니&또 통합암 — 통합전이암은 「전이된 부위의 부위군」 으로 (원발 기준이라 적지 않음)');
const HMR = PJ('hyundai-marine-02');
is(!!HMR && HMR.indexOf('가입금액의 20%') < 0 && HMR.indexOf('일반암 지급액의 20%') >= 0, '현대해상 10억 주요치료 — 기타피부암·갑상선암은 「일반암 지급액의 20%」 (가입금액의 20% 아님)');
const MRA = PJ('miraeasset-life-01');
is(!!MRA && MRA.indexOf('10년마다 갱신') < 0 && MRA.indexOf('치료를 받으실 때마다 정액') < 0, '미래에셋 M-케어 — 신약 특약은 처음 10년 뒤 5년마다 갱신, 특약마다 최초 1회 (「받을 때마다」 아님)');
const KYB = PJ('kyobo-life-01');
is(!!KYB && KYB.indexOf('납입이 끝나면 1형은 30%로 올라가요') < 0 && KYB.indexOf('(납입 중 10%, 납입종료 후 30%)') < 0, '교보 3밸런스 — 지급 비율은 최초 진단 시점으로 고정 (납입이 끝났다고 30% 로 오르지 않음)');

console.log('\n[13] 📜 약관 근거 네 번째 묶음 — 19개 더, 카드 문장 15상품 약관에 맞춤 (판 X494 · 사장님 말씀 「다음 작업 진행해줘」)');
is(TP.length >= 103, '약관 발췌가 붙은 상품 ' + TP.length + '개 (84 → 103 이상)');
const NEWT4 = ['chubb-05', 'kyobo-life-04', 'kb-life-05', 'shinhan-life-02', 'hanwha-life-02', 'db-fire-03', 'heungkuk-fire-04', 'heungkuk-fire-05', 'samsung-fire-04', 'lotte-fire-04', 'nh-life-04', 'nh-life-05', 'lina-life-04', 'heungkuk-life-04', 'hana-life-01', 'hyundai-marine-03', 'nh-fire-03', 'lina-fire-04', 'hana-fire-05'];
let tq4 = 0, tbad4 = 0;
NEWT4.forEach(id => { const p = TP.find(x => x.id === id); if (!p) { tbad4++; return; }
  [...(p.terms.clauses || []), ...Object.values(p.terms.pay_rules || {})].forEach(q => { if (!q || !q.quote) return; tq4++; if (!(q.vf && q.vf.ok) || q.quote.indexOf('…') >= 0) tbad4++; }); });
is(tq4 > 0 && tbad4 === 0, '새 19개 상품의 약관 문장 ' + tq4 + '개가 전부 PDF 에서 글자 그대로, 「…」 생략 없음 (어긋남 ' + tbad4 + ')');
const PJ4 = id => { const p = SEED ? SEED.products.find(x => x.id === id) : null; return p ? JSON.stringify(p) : ''; };
const NHL = PJ4('nh-life-04');
is(!!NHL && NHL.indexOf('16일 이후에는 한도가 줄어들어 지금이') < 0 && NHL.indexOf('그 전에 한번 보시는 게') < 0 && NHL.indexOf('하루 최대 15만원') >= 0, 'NH 간병안심 — 11.16 한도 축소는 지난 일, 「그 전에 가입」 권유 없음 · 입원 간병인 하루 최대 15만원');
const HKF = PJ4('heungkuk-fire-04');
is(!!HKF && HKF.indexOf('"renewal":"비갱신"') < 0 && HKF.indexOf('갱신형_20년') >= 0, '흥국화재 리셋월렛Ⅱ — 「비갱신」 아님, 갱신형_20년');
const KBL = PJ4('kb-life-05');
is(!!KBL && KBL.indexOf('사망보험금의 최대 80%를 미리 받아') < 0 && KBL.indexOf('1년 간격') >= 0, 'KB 라이프 파트너 — 간병 선지급은 1년 간격 10·15·20% (「최대 80% 를 미리」 아님)');
const SHL = PJ4('shinhan-life-02');
is(!!SHL && SHL.indexOf('상급종합병원') >= 0 && SHL.indexOf('여성유방암·전립선암 제외') >= 0, '신한 3케어리워드 — 완납 후 주요치료비는 상급종합병원 등만, 납입면제 암에서 여성유방암·전립선암 제외');
const HKL = PJ4('heungkuk-life-04');
is(!!HKL && HKL.indexOf('선택특약(치매 보장)은 그대로 유지') < 0, '흥국생명 치매담은 — 「특약은 그대로 유지」 를 단정하지 않음 (약관은 전환전 계약 효력 없음만)');
const HNF = PJ4('hana-fire-05');
is(!!HNF && HNF.indexOf('치매가 의심되면 감별검사 100만') < 0, '하나 치매플러스 — 감별검사 100만은 치매로 진단될 때만');
console.log('\n[15] 📜 약관 근거 다섯 번째 묶음 — 못 읽던 회사까지 46개 더, 카드 37장 약관에 맞춤 (판 X624 · 사장님 말씀 「약관을 가져오는건데 … 빈곳 없이 채워서 정확히 알려주고 싶은데」)');
is(TP.length >= 149, '약관 발췌가 붙은 상품 ' + TP.length + '개 (103 → 149 이상)');
const NEWT5 = ['kdb-life-01', 'kdb-life-02', 'kdb-life-03', 'kdb-life-04', 'kdb-life-05', 'db-life-01', 'db-life-02', 'db-life-03', 'db-life-04', 'db-life-05', 'aig-fire-01', 'aig-fire-02', 'aig-fire-03', 'aig-fire-04', 'hyundai-marine-04', 'abl-life-02', 'abl-life-04', 'chubb-02', 'chubb-04', 'tongyang-life-03', 'tongyang-life-04', 'db-fire-04', 'kb-fire-01', 'samsung-fire-05', 'lotte-fire-01', 'nh-fire-04', 'lina-fire-03', 'lina-fire-05', 'hanwha-life-03', 'heungkuk-life-03', 'kyobo-life-03', 'samsung-life-04', 'samsung-life-05', 'nh-life-01', 'im-life-03', 'im-life-04', 'im-life-05', 'kb-life-02', 'kb-life-03', 'shinhan-life-05', 'metlife-01', 'metlife-05', 'lina-life-02', 'lina-life-05', 'miraeasset-life-04', 'meritz-fire-03'];
let tq5 = 0, tbad5 = 0;
NEWT5.forEach(id => { const p = TP.find(x => x.id === id); if (!p) { tbad5++; return; }
  [...(p.terms.clauses || []), ...Object.values(p.terms.pay_rules || {})].forEach(q => { if (!q || !q.quote) return; tq5++; if (!(q.vf && q.vf.ok) || q.quote.indexOf('…') >= 0) tbad5++; }); });
is(tq5 >= 600 && tbad5 === 0, '새 46개 상품(KDB·DB생명·AIG 포함)의 약관 문장 ' + tq5 + '개가 전부 PDF 에서 글자 그대로 (어긋남 ' + tbad5 + ')');
const MA2 = SEED ? SEED.products.find(x => x.id === 'miraeasset-life-02') : null;
is(!!MA2 && !MA2.terms, '미래에셋 M-케어 간편고지는 약관을 안 붙였다 — 간편고지 약관을 못 구해 일반고지 약관으로 말하지 않음');
const PJ5 = id => { const p = SEED ? SEED.products.find(x => x.id === id) : null; return p ? JSON.stringify(p) : ''; };
const K2 = PJ5('kdb-life-02');
const K2P = SEED ? SEED.products.find(x => x.id === 'kdb-life-02') : null, K2F = K2P ? JSON.stringify(K2P.key_features || []) : '';
is(!!K2 && K2F.indexOf('20년납 104.0%') >= 0 && K2F.indexOf('125.0%') < 0, 'KDB 행복플러스종신 — 납입완료보너스 기준율 20년납 104.0% (125.0% 아님)');
const M3 = PJ5('meritz-fire-03');
is(!!M3 && M3.indexOf('약물 치료를 받을 때마다') < 0 && M3.indexOf('2종류') >= 0, '메리츠 내맘 — 「받을 때마다 매년 1억」 아님, 비급여 표적항암 종류(2종류·3종류 이상) 기준 연 1회');
const A4 = PJ5('aig-fire-04');
is(!!A4 && A4.indexOf('소액암제외') >= 0, 'AIG 내심바라던 — 암진단비는 일반암(소액암제외), 유방·갑상선 등 제외');
const A3 = PJ5('aig-fire-03');
is(!!A3 && A3.indexOf('수술 없이') >= 0, 'AIG 꼭 필요한 상해 — 한방 약침은 상해수술 뒤에만 (수술 없이 약침만이면 안 나옴)');
const H4 = PJ5('hyundai-marine-04');
is(!!H4 && H4.indexOf('종합병원 이상') >= 0, '현대해상 3.10.10 — 심뇌 중환자실은 종합병원 이상 (「병원급부터」 아님)');
const L5 = PJ5('lina-life-05');
const L5P = SEED ? SEED.products.find(x => x.id === 'lina-life-05') : null, L5E = L5P ? JSON.stringify(L5P.example || {}) : '';
is(!!L5 && L5E.indexOf('하루 15만원') >= 0 && L5E.indexOf('하루 21만') < 0, '라이나 새로담는 간병 — 무릎관절증(M17)은 특정경증, 하루 15만 (21만 아님)');
const D3 = PJ5('db-life-03');
is(!!D3 && D3.indexOf('수술분류표상 수술에 한해') < 0, 'DB생명 내가고른 — 수술은 「기구로 절단·절제」 정의 (수술분류표 기준 아님)');
const C4 = PJ5('chubb-04');
is(!!C4 && C4.indexOf('간편가입 패밀리케어 정기보험(무) 해약환급금 일부지급형') < 0, '처브 패밀리케어 — 약관에 없는 「해약환급금 일부지급형」 을 상품명에서 뺌');
const KL3 = PJ5('kb-life-03');
is(!!KL3 && KL3.indexOf('종신 아님') >= 0, 'KB 100세든든연금 — 100세까지 나오는 연금(종신 아님)');

console.log('\n[16] 📜 약관 근거 여섯 번째 묶음 — 보호 장치 공시실(메리츠·푸본현대)에서 사람이 받은 약관 6개 (판 X666 · 사장님 말씀 「응, 이어서 해」 · 「켰어, 받아」)');
is(TP.length >= 155, '약관 발췌가 붙은 상품 ' + TP.length + '개 (149 → 155 이상)');
const NEWT6 = ['meritz-fire-05', 'fubon-hyundai-life-01', 'fubon-hyundai-life-02', 'fubon-hyundai-life-03', 'fubon-hyundai-life-04', 'fubon-hyundai-life-05'];
let tq6 = 0, tbad6 = 0;
NEWT6.forEach(id => { const p = TP.find(x => x.id === id); if (!p) { tbad6++; return; }
  [...(p.terms.clauses || []), ...Object.values(p.terms.pay_rules || {})].forEach(q => { if (!q || !q.quote) return; tq6++; if (!(q.vf && q.vf.ok) || q.quote.indexOf('…') >= 0) tbad6++; }); });
is(tq6 >= 80 && tbad6 === 0, '새 6개 상품의 약관 문장 ' + tq6 + '개가 전부 PDF 에서 글자 그대로 (어긋남 ' + tbad6 + ')');
const KF6 = id => { const p = SEED ? SEED.products.find(x => x.id === id) : null; return p ? JSON.stringify(p.key_features || []) : ''; };
is(KF6('meritz-fire-05').indexOf('구속·정식기소 등 지급사유') >= 0 && KF6('meritz-fire-05').indexOf('메리츠 장기보험 외 변호사비 계약이 있으면 비용으로만') >= 0, '메리츠 운전자 — 현물은 구속·정식기소 등 지급사유 때, 다른 변호사비 계약이 있으면 비용으로만 (「경찰조사부터 추가 비용 없음」 아님)');
is(PJ5('fubon-hyundai-life-02').indexOf('매년 받는 연금액은 공시이율에 따라 달라질 수 있') >= 0, '푸본 연금다운 — 보증은 연금 계산 기준금액, 연금액은 공시이율 따라 변함');
is(KF6('fubon-hyundai-life-04').indexOf('진단 첫해분은 확정') >= 0 && KF6('fubon-hyundai-life-04').indexOf('최초 진단 1회만') >= 0, '푸본 마이픽 — 검진지원 첫해 확정 · 최초 진단 1회만');
is(PJ5('fubon-hyundai-life-03').indexOf('3년 미만 해지 시 환급금 0원') >= 0, '푸본 탑픽II — 3년 미만 해지 시 환급금 0원, 3~5년 표준형 50%');
is(KF6('fubon-hyundai-life-05').indexOf('10/20/30년납 또는 전기납') >= 0, '푸본 스마트픽 — 전기납만이 아니라 10/20/30년납도');

console.log('\n[17] 🗓 12월 소식지 새 판 + 🧩 조합 빌더 다시 (판 X680 · 사장님 말씀 「상품 12월거 넣을건데 … 약관도 발췌해와줘 똑같이 그리고 상품 조합기가 빠져있어서 … 원래 있었거든」)');
let S12 = null;
try { const TAG = '<script id="seed" type="application/json">', a = PAGE.indexOf(TAG) + TAG.length; S12 = JSON.parse(PAGE.slice(a, PAGE.indexOf('</script>', a))); } catch (e) {}
const P12 = S12 ? S12.products : [], CUR12 = P12.filter(p => !p.month || p.month >= '2026-12');
is(!!S12 && S12.meta.month_key === '2026-12', '라이브 판은 2026년 12월 (지난달은 app/insight/2026-11.html 로 보관 — 위 [6]~[16] 이 그 판을 잰다)');
is(/"month":\s*"2026-11"/.test(PAGE11) && PAGE11 !== PAGE, '11월 마지막 라이브 판을 그대로 보관 (2026-11.html)');
is(CUR12.length >= 140, '12월 소식지 상품 ' + CUR12.length + '개 (30개사)');
const T12 = CUR12.filter(p => p.terms);
let q12 = 0, b12 = 0;
T12.forEach(p => [...(p.terms.clauses || []), ...Object.values(p.terms.pay_rules || {})].forEach(q => { if (!q || !q.quote) return; q12++; if (!(q.vf && q.vf.ok)) b12++; }));
is(T12.length >= 131, '12월 상품 중 약관 발췌가 붙은 것 ' + T12.length + '개 (못 붙인 9개: 한화손보 4 · 라이나손보 더핏 3 · 메리츠 통합2대 1 · 동양 건강플러스종신 1)');
is(q12 >= 1800 && b12 === 0, '12월 약관 문장 ' + q12 + '개가 전부 PDF 에서 글자 그대로 (어긋남 ' + b12 + ')');
is(T12.every(p => p.customer), '약관이 붙은 12월 상품은 모두 고객 화면이 있다 (' + T12.filter(p => p.customer).length + '/' + T12.length + ')');
const IDS12 = new Set(P12.map(p => p.id));
is(S12 && (S12.editorial.sets || []).length >= 6 && S12.editorial.sets.every(st => st.steps.every(s => IDS12.has(s.id))), '조합 세트 ' + (S12 ? (S12.editorial.sets || []).length : 0) + '가지 — 고른 상품이 판에 다 있다');
is(S12 && (S12.editorial.terms_compare || []).length >= 11 && S12.editorial.terms_compare.every(t => t.ids.every(i => IDS12.has(i)) && (!t.detail || t.detail.ids.every(i => IDS12.has(i)))), '11월 약관 비교표를 이어받고, 칸마다 상품이 있다 (12월에 다시 나온 상품은 12월 판으로 · 10월 상품은 그 상품만 함께 실음)');
console.log('  — 🧩 조합 빌더');
is(/data-t="combo"/.test(PAGE) && /combo: renderCombo/.test(PAGE) && /function renderCombo\(/.test(PAGE), '「🧩 조합 빌더」 탭이 다시 섰다 (11-09 탭을 줄일 때 빠졌던 것)');
is(/const EVENTS = \[\['cancer_dx'/.test(PAGE) && /function cbCV\(/.test(PAGE) && /function cbPitch\(/.test(PAGE), '사건 11가지 · 사건별 보장 지도 · 자동 점검 · 브리핑 · 고객에게 보여주기');
is(/onclick="cbAdd\('\$\{p\.id\}'\)">🧩 담기/.test(PAGE) && /🧩 조합 빌더로 열기/.test(PAGE) && /🧩 이 조합을 빌더로/.test(PAGE), '상품 한 장 · 추천 결과 · 짜 둔 조합에서 바로 담는다');
is(/새로 계산한 숫자 없음/.test(PAGE), '빌더 금액은 소식지·약관 요약뿐이라고 밝힌다 (새 숫자를 만들지 않음)');
is(P12.filter(p => p.plus && p.plus.events).length >= 190, '사건별 금액이 있는 상품 ' + P12.filter(p => p.plus && p.plus.events).length + '개');
console.log('  — 카드 문장을 약관대로 (새 검수자 판정 · 몇 군데만 잰다)');
const J12 = id => { const p = P12.find(x => x.id === id); return p ? JSON.stringify([p.key_features, p.why_good, p.talk_flow, p.plus]) : ''; };
is(!!J12('db-fire-01') && J12('db-fire-01').indexOf('연간한도 없이') < 0, 'DB 디비통치 — 「연간한도 없이 1억 6천만」 을 뺌(비급여 쪽 연간 총 8천만 한도)');
is(!!J12('meritz-fire-02') && J12('meritz-fire-02').indexOf('1~3종은 20%') < 0, '메리츠 1-5종수술비 — 1~3종 체증은 20% 가 아니라 25%p 씩');
is(!!J12('kb-fire-05') && J12('kb-fire-05').indexOf('선행질환(고혈압') < 0, 'KB 신특정 순통치 — 고혈압·당뇨·이상지질혈증은 대상 질병이 아님');
is(!!J12('fubon-hyundai-life-01') && J12('fubon-hyundai-life-01').indexOf('11년째부터는 125%') >= 0, '푸본 원픽 — 사망보장 125% 는 11년째부터');
is(!!J12('metlife-05') && J12('metlife-05').indexOf('최대 150%') >= 0, '메트 백만인 달러종신 — 소식지 $19,880 예시에 약관 체증 한도(최대 150%)를 밝힘');

console.log('\n' + (bad ? '✗ ' + bad + '곳이 어긋났습니다' : '✓ 상품전략기 한 칸에서 「무엇을 권할까」 와 「어떻게 말을 꺼낼까」 가 같은 대본으로 이어집니다.'));
process.exit(bad ? 1 : 0);
