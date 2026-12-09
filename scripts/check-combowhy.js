#!/usr/bin/env node
/* ══════════════════════════════════════════════════════════════════
   🧩 상품전략기 조합기 「왜 이 조합?」 — 보장 · 상품 · 약관 세 겹 (판 X783)

   사장님 말씀 (2026-12-07): 「상품전략기 상품조합기가 안맞아서 왜 상품을 이렇게
   조합해야 되는지 약관상 조합과 상품의 조합 보장의 조합을 설명할수 있도록 해줘」

   app/insight/index.html 의 조합 빌더를 브라우저 없이 봅니다.
     ① 「왜 이 조합?」 칸이 선다 — ① 보장의 조합 ② 상품의 조합 ③ 약관상 조합 ④ 고객에게 세 줄
     ② ★ 안 맞던 것 — 암 상황에 순환계 상품의 중환자실이, 뇌·심장 상황에 암 상품이 끼지 않는다(scnLine)
        자동 담기(cbQuick)·「이런 일이 생기면」 칸도 같은 규칙
     ③ 약관 칸은 terms.pay_rules 의 문장·쪽 그대로(새 숫자 없음) — 언제부터·얼마·몇 번·어디서·안 주는 경우
     ④ 조합·세트를 불러오면 그 조합이 제일 많이 받는 상황부터(cbBestScn)
     ⑤ 조사(은/는 · 이/가 · 을/를)가 받침을 따른다
   ══════════════════════════════════════════════════════════════════ */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = process.cwd();
let bad = 0, n = 0;
const is = (ok, m) => { n++; console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = t => console.log('\n' + t);
const H = fs.readFileSync(path.join(ROOT, 'app/insight/index.html'), 'utf8');
const H2 = fs.readFileSync(path.join(ROOT, 'app/insight/2026-12.html'), 'utf8');

head('① 칸');
is(/\['why', '왜 이 조합\?'\]/.test(H), '조합 빌더 칸 줄에 「왜 이 조합?」');
is(/view === 'why'\)\s*\{\s*L \+= cbWhy\(ps, sc\)/.test(H), '그 칸을 누르면 cbWhy 가 그린다');
['<b>보장의 조합</b>', '<b>상품의 조합</b>', '<b>약관상 조합</b>', '고객에게 세 줄로'].forEach(t => is(H.includes(t), '세 겹 + 세 줄 — ' + t.replace(/<\/?b>/g, '')));
is(H.includes("'cb-wt'") && /function cbCopyT\(/.test(H), '세 줄 복사 단추');
is(H.indexOf('function cbWhy(') > 0 && H2.indexOf('function cbWhy(') > 0, '이번 달 판(2026-12.html)에도 같이 들어감');

head('② 안 맞던 것 — 상황과 다른 병의 담보는 그 상황에서 뺀다');
const line = k => { const i = H.indexOf(k); return H.slice(i, H.indexOf('\n', i)); };
const joAt = H.indexOf('function jo(');
const src = [line('const SCN_NOT'), line('function scnLine'), H.slice(joAt, H.indexOf('\n}', joAt) + 2)].join('\n');
const ctx = { evLine: (p, k) => (p.ev || {})[k] || null, esc: s => s, nm: p => p.name };
vm.createContext(ctx); vm.runInContext(src + '\nthis.scnLine=scnLine;this.jo=jo;', ctx);
const sc = k => ({ k });
const circ = { category: 'brainheart', ev: { hosp_care: { amt: '순환계 종합병원 중환자실 2천' } } };
const cancer = { category: 'cancer', ev: { hosp_care: { amt: '암직접치료입원비 1십' } } };
const care = { category: 'care', ev: { hosp_care: { amt: '간병인 1일 7.5만원' } } };
const health = { category: 'health', ev: { hosp_care: { amt: '뇌혈관 수술 동반 입원 1일 10만' } } };
is(!ctx.scnLine(circ, 'hosp_care', sc('cancer')), '암 상황 — 순환계 상품의 중환자실은 빠진다');
is(!!ctx.scnLine(cancer, 'hosp_care', sc('cancer')) && !!ctx.scnLine(care, 'hosp_care', sc('cancer')), '암 상황 — 암 입원·간병인 일당은 남는다');
is(!ctx.scnLine(cancer, 'hosp_care', sc('brain')) && !ctx.scnLine(cancer, 'hosp_care', sc('heart')), '뇌·심장 상황 — 암 상품은 빠진다');
is(!!ctx.scnLine(health, 'hosp_care', sc('brain')) && !ctx.scnLine(health, 'hosp_care', sc('cancer')), '건강 상품도 글이 다른 병이면 그 상황에서 빠진다');
is(!!ctx.scnLine(circ, 'hosp_care', sc('surgery')), '병을 가리지 않는 상황(수술·입원 반복)에서는 그대로');
is(/if \(cbPs\(\)\.some\(p => scnLine\(p, e, sc\)\)\) return; const b = cbBest\(e, SCN_CAT\[k\], i === 0, sc\)/.test(H), '자동 담기(걱정으로 시작)도 같은 규칙');
is(/items: sc\.ev\.map\(k => \[k, scnLine\(p, k, sc\)\]\)/.test(H), '「이런 일이 생기면」 칸도 같은 규칙');

head('③ 약관은 문장·쪽 그대로');
is(/const prOf = \(p, k\) => \(p\.terms && p\.terms\.pay_rules && p\.terms\.pay_rules\[k\]\)/.test(H), '약관 칸은 terms.pay_rules 에서');
is(/\['언제부터', '얼마·몇 번', '어디서', '안 주는 경우'\]\.map\(k => `<div class="cb-lk">/.test(H), '언제부터 · 얼마·몇 번 · 어디서 · 안 주는 경우 네 줄');
is(/약관 문장 그대로<\/div><p>\$\{markQ\(r\.quote, r\.v \|\| ''\)\}<\/p><\/div>` : ''\}\$\{whereHTML\(r\)\}<\/details>/.test(H), '줄을 누르면 약관 문장 + 쪽');
const why = H.slice(H.indexOf('const WHEN = {'), H.indexOf('function cbWhy('));
is(!/\d+\s*만\s*원|\d{2,}%/.test(why.replace(/\/[^/\n]*\//g, '')), '설명 줄이 숫자를 지어내지 않는다(금액은 events·약관 글에서만)');

head('④ 불러오면 맞는 상황부터');
is(/function cbLoad\(ids\) \{ PICK = \(ids \|\| \[\]\)\.filter\(byId\); CB\.view = 'map'; CB\.scn = cbBestScn\(cbPs\(\)\);/.test(H), '세트·조합을 불러오면 cbBestScn');

head('⑤ 조사');
is(ctx.jo('디비통치 1억4천', '는', '은') === '디비통치 1억4천은', '1억4천 → 은');
is(ctx.jo('수술비 체증형(최대 2배)', '는', '은') === '수술비 체증형(최대 2배)는', '(최대 2배) → 는');
is(ctx.jo('하나 운전자(택시플랜)', '가', '이') === '하나 운전자(택시플랜)이', '플랜) → 이');
is(ctx.jo('사망', '를', '을') === '사망을', '사망 → 을');

console.log('\n' + (bad ? '✗ ' + bad + '/' + n + ' 실패' : '✓ ' + n + '개 모두 통과'));
process.exit(bad ? 1 : 0);
