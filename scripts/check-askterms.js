#!/usr/bin/env node
/* ══════════════════════════════════════════════════════════════════
   🔎 상품전략기 약관 탭 네 가지 (판 X829)

   사장님 말씀 (2026-12-12): 「그다음에 좋은아이디어를 제출해」 → 네 가지 제안에 「응 순서대로해」

   app/insight/index.html 을 브라우저 없이 봅니다.
     ① 🔎 고객 질문 → 약관 원문 찾기 — 질문에서 찾을 말을 뽑고(요양병원은 요양병원만), 발췌 문장을 상품끼리 나란히, 복사 한 줄
     ② 📅 이번 달 약관 판이 바뀐 상품 — 같은 상품의 지난 판 발췌와 맞대기(빌드가 terms_changes 로 실음), 다른 특약끼리는 짝 안 지음
     ③ ⚠ 이 상품 원문에만 있는 제한 말 — 감액·면책·제외·지급하지 않음, 숫자는 그 문장/줄이 제한일 때만
     ④ 🧩 조합기 「왜 이 조합?」 → 「⚖ 원문끼리」 로 바로
     ⑤ 📋 질문 10개 × 상품 한 장 표 + 인쇄(판 X834 · 「다음 좋은 아이디어 또 제출해」 → 「응 순서대로 하는데…」)
   ★ 전부 발췌 글자로만 — 못 찾음 ≠ 보장 안 함, 판정·새 숫자 없음
   ══════════════════════════════════════════════════════════════════ */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = process.cwd();
let bad = 0, n = 0;
const is = (ok, m) => { n++; console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = t => console.log('\n' + t);
const H = fs.readFileSync(path.join(ROOT, 'app/insight/index.html'), 'utf8');
const H2 = fs.readFileSync(path.join(ROOT, 'app/insight/2026-12.html'), 'utf8');
const a = H.indexOf('const QD_NUM'), b = H.indexOf('\n', H.indexOf('const QD_HINT'));
const ctx = { esc: s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') };
vm.createContext(ctx); vm.runInContext(H.slice(a, b) + '\nthis.askWords=askWords;this.qdUniq=qdUniq;this.qdLimAdd=qdLimAdd;this.qdSnip=qdSnip;this.ASK_Q=ASK_Q;', ctx);

head('① 고객 질문 → 약관 원문 찾기');
is(/askHTML\(\) \+ tcgHTML\(\) \+ `<div class="tc2">/.test(H), '약관 탭 맨 위에 「🔎 고객 질문으로 약관 찾기」 + 「📅 판이 바뀐 상품」');
is(H.indexOf('function askHTML(') > 0 && H2.indexOf('function askHTML(') > 0, '이번 달 판(2026-12.html)에도 같이 들어감');
const w = q => ctx.askWords(q).join(',');
is(w('요양병원도 돼요?') === '요양병원', '「요양병원도 돼요?」 → 요양병원만 (' + w('요양병원도 돼요?') + ')');
is(/재발/.test(w('재발·전이돼도 또 줘요?')) && /전이/.test(w('재발·전이돼도 또 줘요?')), '재발·전이 → 재발 · 전이 (' + w('재발·전이돼도 또 줘요?') + ')');
is(!/가입|보장돼/.test(w('가입하고 바로 보장돼요?')) && /90일/.test(w('가입하고 바로 보장돼요?')), '「가입하고 바로」 → 보장개시·90일·면책 (가입 같은 흔한 말 빠짐)');
is(/상급종합병원/.test(w('상급병원 가야 돼요?')), '「상급병원」 → 상급종합병원');
is(ctx.ASK_Q.length >= 8, '자주 묻는 질문 칩 ' + ctx.ASK_Q.length + '개');
is(/약관 발췌에는 이 말이 없어요 — 보장을 안 한다는 뜻은 아니에요/.test(H), '못 찾으면 「보장 안 함」 이 아니라고 적음');
is(/function askLine\(/.test(H) && /에 이렇게 적혀 있어요/.test(H) && /a\.q\.length > 160/.test(H), '고객에게 보낼 한 줄 복사 — 상품 · 쪽 · 문장(160자에서 자름)');
is(/\['pick', `🧩 조합에 담은/.test(H) && /\['cmp', `📘 직접 비교에 고른/.test(H) && /\['all', `약관 있는 전체/.test(H), '찾는 범위: 조합에 담은 · 직접 비교에 고른 · 전체');

head('② 이번 달 약관 판이 바뀐 상품');
const si = H.indexOf('<script id="seed"'), seed = JSON.parse(H.slice(H.indexOf('>', si) + 1, H.indexOf('</script>', si)).replace(/<\\\//g, '</'));
const tc = (seed.editorial || {}).terms_changes || [];
is(Array.isArray(tc) && tc.length > 0, '빌드가 판이 바뀐 상품을 실음 (' + tc.map(g => g.company + ' ' + g.old_ed + '→' + g.new_ed).join(' · ') + ')');
is(tc.every(g => g.old_ed < g.new_ed), '지난 판이 이번 판보다 이름');
const tno = w => { const m = /^\s*(\d+(?:-\d+)?)\b/.exec(String(w || '').replace(/(?:PDF|인쇄|약관)?\s*p\.?\s*\d+(?:\s*~\s*\d+)?|[()]/g, ' ')); return m ? m[1] : ''; };
is(tc.every(g => g.pairs.every(p => !tno(p.old.where) || !tno(p.new.where) || tno(p.old.where) === tno(p.new.where))), '다른 특약끼리는 「바뀐 문장」 짝을 짓지 않음');
is(/두 판에서 같이 읽은 문장 <b>\$\{g\.same\}개<\/b>는 글자 그대로 같아요/.test(H) && /지난 판과 다른 특약을 발췌해서 맞댈 문장이 없어요/.test(H), '바뀐 문장이 없으면 그렇다고만 적음(같은 문장 수 · 맞댈 문장 없음)');

head('②+ 지난 판 PDF 전체와 맞대기 (판 X834 ④)');
{ const ok = tc.filter(g => g.pdf && g.pdf.checked);
  is(ok.length === tc.length, '판 바뀐 상품마다 지난 판 PDF 를 찾아 맞댐 (' + ok.map(g => g.company + ' ' + g.pdf.same + '/' + g.pdf.checked).join(' · ') + ')');
  is(ok.every(g => g.pdf.same + (g.pdf.new_only || []).length === g.pdf.checked), '센 문장 = 그대로 있음 + 그대로는 없음 (빠짐·겹침 0)');
  is(ok.some(g => g.pdf.same > 0), '글자 그대로 있는 문장이 잡힌다(PDF 글 뽑기가 맞음)');
  is(ok.every(g => (g.pdf.new_only || []).every(a => a.quote && a.pid && 'tno' in a)), '그대로 없는 문장마다 문장 · 상품 · 특약 번호');
  is(ok.every(g => !('changed' in g.pdf)) && !/가장 비슷한 지난 판 문장/.test(H.replace(/\/\*[\s\S]*?\*\//g, '')), '「가장 비슷한 옛 문장」 짝짓기는 안 함 — 다른 특약 문구를 짝지었음');
}
is(/새로 생긴 특약일 수 있어요\(약관 목차로 확인\)/.test(H) && /새로 생긴 특약이거나 글이 바뀐 곳 — 약관 원문으로 확인/.test(H), '판정 없이 「확인할 곳」 으로만 말한다');

head('③ 이 상품 원문에만 있는 제한 말');
let u = ctx.qdUniq(['계약일부터 1년 미만 보험가입금액의 50%를 감액하여 지급', '보험가입금액을 지급합니다'], '가입 초기 감액');
is(u[0].map(x => x.m).includes('감액') && u[0].some(x => x.m === '50%'), '한 상품만 감액 → 감액 · 50% (' + u[0].map(x => x.m).join('·') + ')');
u = ctx.qdUniq(['20년납 계약일로부터 20년미만 150%', '10년미만 100%'], '체증(늘어나는 금액)');
is(u.every(x => x.length === 0), '체증처럼 제한이 아닌 줄의 숫자는 안 잡음');
u = ctx.qdUniq(['미용 목적 수술은 제외', '미용 목적 수술은 제외합니다'], '제외');
is(u.every(x => x.length === 0), '둘 다 있는 제외는 「이 상품에만」 아님');
const L = [[], []]; ctx.qdLimAdd(L, '줄', ['1년 미만 50% 감액', '지급']); ctx.qdLimAdd(L, '줄', ['1년 미만 50% 감액', '지급']);
is(L[0].length === 1 && L[0][0].ms.length >= 2, '한 문장의 제한 말은 한 줄로 묶음');
is(ctx.qdSnip('앞'.repeat(40) + '감액' + '뒤'.repeat(40), ['감액']).includes('<mark>감액</mark>'), '문장 조각에 제한 말을 칠함');
is(/qdLimHTML\(ps\.map\(\(p, i\) => name\(p, i\)\), LIM\)/.test(H) && /qdLimHTML\(ps\.map\(p => nm\(p\)\), LIM\)/.test(H), '📑 상세 · 📘 직접 비교 두 곳의 원문끼리 보기 위에');
is(/다른 상품에 그런 제한이 없다는 뜻은 아니에요/.test(H), '「다른 상품엔 없다」 로 읽히지 않게 안내');

head('④ 조합기 → 원문끼리');
is(/function cbToRaw\(ids\) \{ CMP\.full = 'raw'; go\('terms'\); cmpOpen\(ids\); \}/.test(H), 'cbToRaw — 약관 탭 · 원문끼리 · 그 상품들');
is(/onclick="cbToRaw\(\['\$\{ids\.join/.test(H) && /⚖ 이 상품들 약관 원문끼리 맞대 보기/.test(H), '「왜 이 조합?」 ③ 약관상 조합에 단추');

head('⑤ 글자 · 단추 크기');
const css = (H.match(/\.(qa|tcg|qd-lim)[^{]*\{[^}]*\}/g) || []).join('\n');
const fsz = [...css.matchAll(/font-size:(\d+)px/g)].map(m => +m[1]);
head('⑤ 질문 10개 × 상품 한 장 표 (판 X834)');
is(/function askGrid\(ps\)/.test(H) && /function askGridHTML\(/.test(H) && /function askPrint\(/.test(H), '표 · 인쇄 함수가 있다');
is(/📋 질문 \$\{ASK_Q\.length\}개 × 상품 한 장 표/.test(H), '찾기 칸 아래 「📋 질문 10개 × 상품 한 장 표」 단추');
is(/전체 상품으로는 표를 못 만들어요/.test(H), '전체(196개)로는 표를 안 그린다 — 조합·직접 비교에 고른 상품만');
is(/ASK\.grid=false;askGo\(/.test(H), '칸을 누르면 그 질문의 원문 찾기로');
is(/「발췌에 없음」 은 보장을 안 한다는 뜻이 아니에요/.test(H) && /「발췌에 없음」 은 보장 안 함이 아님/.test(H), '화면·인쇄 모두 「발췌에 없음 ≠ 보장 안 함」');
is(/\.qg-c\{[^}]*white-space:normal/.test(H) && /\.qg-c\{[^}]*min-height:44px/.test(H), '칸은 줄바꿈 · 44px 이상');
is(/ASK_Q\.map\(q => \(\{ q, cs: ps\.map\(p => askFind\(p, askWords\(q\)\)\[0\] \|\| null\)/.test(H), '질문마다 상품 칸 하나 — 위 찾기와 같은 askFind(첫 문장)');
is(/ps = ps\.slice\(0, CMP_MAX\)/.test(H), '상품은 직접 비교 한도(CMP_MAX)까지');

is(fsz.length > 0 && fsz.every(x => x >= 13), '글자 13px 이상 (' + [...new Set(fsz)].join(',') + ')');
is(/\.qa-in input\{[^}]*min-height:48px/.test(H) && /\.qa-chips \.chip\{min-height:44px/.test(H) && /\.qa-cp\{min-height:44px/.test(H), '입력칸·칩·복사 단추 44px 이상');

console.log(`\n${n - bad}/${n} 통과`);
process.exit(bad ? 1 : 0);
