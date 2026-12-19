/* check-finff — 계산기 왼쪽 팩트파인딩이 큰 틀 다섯 칸으로 서나 (판 X867)

   사장님 말씀 (2026-12-13) 「맞아 그리고 팩트파인딩은 깔끔하게 정리해」
   — 11월 판 모양은 그대로, 왼쪽 입력만. 앞서 하신 말씀: 팩트파인딩은 가족 · 소득 · 지출 · 대출 · 생활비 큰 틀로.

   이 자가 지키는 것
     [1] 왼쪽 칸이 1 가족 → 2 소득 → 3 고정 지출 → 4 대출 · 집 → 5 생활비 → 6 저축 · 노후 차례로 선다
     [2] 1~5 는 펴져 있다 (접혀 있으면 「큰 틀」 이 안 보인다)
     [3] 보험 · 달러 · 상속은 「더 자세히」 아래 접힌 칸으로 — 가족 · 소득 사이를 끊지 않는다
     [4] ★ 칸을 옮기기만 했다 — 계산이 읽는 입력칸이 하나도 안 빠지고, 두 번 서지도 않는다
     [5] 보험증권 PDF 카드는 보험 칸 안(#pdfSlot)에 붙는다
     [6] (판 X872 · 「너무 복잡해 지금 · 간단하게 정리해줘」) 1~5 칸은 꼭 묻는 것만 보이고 나머지는 「＋ 더 적기」
     [8] (판 X876 · 「흰색배경으로 조금더 깔끔하게」) 왼쪽 입력 기둥은 흰 바탕 · 검은 글씨.
     [7] (판 X875 · 「지출 구분을 색으로 입혀줘」) 지출 칸 색은 셈의 표 한 곳에서
   ★ 되돌려 보았습니다 (8번) — 판 X867 바로 전 finance.html 을 넣으면 [1] · [3] · [5] 가 웁니다.
   ⚠ 브라우저 없이 몇 초. */
const fs = require('fs'), path = require('path');
const F = process.argv[2] || path.join(__dirname, '..', 'app', 'finance.html');
const S = fs.readFileSync(F, 'utf8');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };

const a = S.indexOf('<div class="sidebar">'), b = S.indexOf('<!-- /sb-scroll -->', a);
const side = a >= 0 && b > a ? S.slice(a, b) : '';
const secs = [];
const re = /<div class="sb-section( on)?[^"]*"[^>]*>\s*<div class="sb-sec-head"[^>]*>\s*<span>(?:<b class="fq-n">(\d)<\/b>)?<span class="ico">[^<]*<\/span>([^<]+)/g;
let m; while ((m = re.exec(side))) secs.push({ on: !!m[1], n: m[2] || '', t: m[3].trim(), at: m.index });

console.log('[1] 큰 틀 차례');
const WANT = ['가족', '소득', '고정 지출', '대출 · 집', '생활비', '저축 · 노후'];
const head = secs.filter(s => s.n).map(s => s.t);
is(head.join(',') === WANT.join(','), '번호 칸 = ' + head.join(' → '));
is(secs.slice(0, 6).every((s, i) => s.n === String(i + 1)), '번호가 1부터 6까지 맨 앞에 선다');

console.log('[2] 1~5 는 펴져 있다');
is(secs.slice(0, 5).length === 5 && secs.slice(0, 5).every(s => s.on), '가족 · 소득 · 고정 지출 · 대출 · 생활비가 펴진 채로 열린다');

console.log('[3] 보험 · 달러 · 상속은 「더 자세히」 아래');
const more = side.indexOf('class="fq-more"');
const rest = secs.filter(s => !s.n);
is(more > 0 && rest.length === 3 && rest.every(s => s.at > more && !s.on), '「더 자세히」 아래 접힌 칸 셋 — ' + rest.map(s => s.t).join(' · '));

console.log('[4] 입력칸이 하나도 안 빠지고 두 번 서지 않는다');
const IDS = ('s_name s_age s_gender s_job s_jobg s_rage s_itype inh_spouse inh_children inh_youngest ' +
  's_gross s_biz_rev s_biz_cost s_self s_spouse s_yellow s_passive s_other ' +
  's_housing s_telecom s_transport s_insurance s_medical s_edu s_support ' +
  's_loan s_debt r_house_type r_house_val r_house_year r_jeonse r_monthly_rent r_mortgage r_mortgage_rate r_region r_inflation r_buy_plan r_target_val s_realty ' +
  's_food s_dining s_shopping s_travel s_choice_etc ' +
  's_emerg s_emerg_acc s_pension s_irp s_isa s_taxfree s_general s_target s_ret s_nps s_retire_pen s_pen_now s_pen_acc s_severance s_sev_years ' +
  'd_pay d_payy d_waity d_tax_year d_rate_now d_rate_target d_refund_rate ' +
  'ins_monthly ins_renewal ins_cancer_dx ins_cancer_treat ins_advanced_cancer ins_brain ins_heart ins_vascular_treat ins_surgery ins_caregiver ins_homecare ins_driver ins_life ins_silson ins_memo ' +
  'inh_total inh_gift inh_life inh_gift_to inh_memo s_inf wk_state flowSlot').split(' ');
const cnt = id => (S.match(new RegExp('id="' + id + '"', 'g')) || []).length;
const off = IDS.filter(id => cnt(id) !== 1);
is(off.length === 0, IDS.length + '칸이 저마다 한 번씩' + (off.length ? ' — 어긋남: ' + off.map(i => i + '×' + cnt(i)).join(' ') : ''));
const nIn = id => side.indexOf('id="' + id + '"') >= 0;
is(IDS.every(nIn), '모두 왼쪽 입력 기둥 안에 있다');

console.log('[5] 보험증권 PDF 카드는 보험 칸 안');
const ins = secs.find(s => s.t === '보험 증권');
is(!!ins && side.indexOf('id="pdfSlot"', ins.at) > ins.at, '보험 증권 칸 안에 #pdfSlot');
is(/\$\('pdfSlot'\)[\s\S]{0,200}pslot\.appendChild\(card\)/.test(S), 'PDF 카드가 #pdfSlot 에 붙는다');

console.log('[6] 칸마다 꼭 묻는 것만 보인다 (판 X872 · 「너무 복잡해 지금 · 간단하게 정리해줘」)');
/* 1~5 칸에서 「＋ 더 적기」(.fq-x) 밖에 선 입력칸 수 — 많아지면 다시 복잡해진 것 */
const MUST = { '가족': ['s_name', 's_age', 's_gender', 'inh_spouse', 'inh_children'], '소득': ['s_gross', 's_spouse'],
  /* 시안(가상 상담 ⑦) — 통신 · 교통 · 쇼핑 · 여행을 폈습니다: 접어 둔 세 칸 때문에 남는 돈이 179만 → 59만으로 세 배 달랐습니다 */
  '고정 지출': ['s_housing', 's_insurance', 's_edu', 's_telecom', 's_transport'], '대출 · 집': ['s_loan', 's_debt', 'r_house_type'], '생활비': ['s_food', 's_dining', 's_shopping', 's_travel'] };
const secBody = t => { const s = secs.find(x => x.t === t); if (!s) return ''; const nx = secs[secs.indexOf(s) + 1]; return side.slice(s.at, nx ? nx.at : side.length); };
for (const t of Object.keys(MUST)) {
  const body = secBody(t), x = body.indexOf('<div class="fq-x">');
  const shown = ((x > 0 ? body.slice(0, x) : body).match(/<(?:input|select)[^>]*id="([a-z_]+)"/g) || []).map(s => /id="([a-z_]+)"/.exec(s)[1]).filter(i => i !== 'wk_state');
  is(x > 0 && shown.join() === MUST[t].join(), t + ' — 보이는 칸 ' + shown.length + '개(' + shown.join(' · ') + ') · 나머지는 「＋ 더 적기」');
}
is(/\.sidebar \.fq-x\{display:none\}/.test(S) && /function fqMore\(/.test(S), '「＋ 더 적기」 를 누르기 전에는 접혀 있다');
is(/function glcFill[\s\S]{0,300}fqOpenFor\(e\)/.test(S), '한눈에 결과의 「그 칸으로」 는 접힌 칸도 펴서 간다');

console.log('[7] 지출 구분 색 (판 X875 · 「지출 구분을 색으로 입혀줘」)');
/* 색을 정하는 곳이 셈의 표(RPT_FIXED · RPT_CHOICE · RPT_SAVE) 하나인가 — 따로 적으면 셈과 색이 따로 놉니다 (5번) */
is(/function fqPaint\(\)\{[\s\S]{0,200}RPT_FIXED[\s\S]{0,60}RPT_CHOICE[\s\S]{0,60}RPT_SAVE/.test(S), '색은 셈의 표 RPT_FIXED · RPT_CHOICE · RPT_SAVE 에서 읽는다');
is(/class="fq-legend"/.test(side) && /fq-lg must/.test(side) && /fq-lg choice/.test(side) && /fq-lg save/.test(side), '왼쪽 맨 위에 세 색 풀이(꼭 나가는 돈 · 줄일 수 있는 돈 · 모으는 돈)');
console.log('[8] 왼쪽 입력은 흰 바탕 (판 X876 · 「흰색배경으로 조금더 깔끔하게」)');
/* 머리(<head>) 안에서 .sidebar 바탕을 마지막으로 정하는 규칙이 흰색인가 — 뒤에 남색이 또 오면 진다 */
{ const head = S.slice(0, S.indexOf('</head>'));
  const bg = [...head.matchAll(/(^|[},\s])\.sidebar\s*\{([^}]*)\}/g)].map(m => (/background:\s*([^;}]+)/.exec(m[2]) || [])[1]).filter(Boolean);
  is(bg.length && /^#fff(fff)?$/i.test(bg[bg.length - 1].trim()), '.sidebar 바탕 마지막 값 = ' + (bg[bg.length - 1] || '없음'));
  is(/\.sidebar \.sf textarea\{[^}]*color:#(?:111827|141824|191F28)!important/.test(head), '글자색이 줄 안에 흰색으로 박힌 특이사항 칸도 검은 글씨로 덮는다');
  is(/\.sidebar \.sf input,\.sidebar \.sf select[^{]*\{[^}]*background:#FFFFFF/.test(head), '입력칸도 흰 칸'); }
console.log('\n' + '─'.repeat(30));
if (bad) { console.log('✗ ' + bad + '가지 빨간불 — 팩트파인딩 큰 틀이 흐트러졌습니다'); process.exit(1); }
console.log('✓ 팩트파인딩이 큰 틀 다섯 칸으로 섭니다 (입력칸은 그대로)');
