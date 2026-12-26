#!/usr/bin/env node
/* ══════════════════════════════════════════════════════════════════
   ⚖ 상품전략기 약관 비교 「원문끼리 비교」 (판 X821)

   사장님 말씀 (2026-12-09): 「약관 발췌해서 비교하는것도 약관 실제 내용을
   발췌한것들을 서로 비교하는건 어떄?」

   app/insight/index.html 의 약관 비교를 브라우저 없이 봅니다.
     ① 📑 줄마다 상세 비교 · 📘 직접 비교 둘 다 「⚖ 원문끼리 비교」 단추가 있고, 위 비교표에서 바로 가는 단추
     ② 다른 상품 원문에 없는 핵심어만 노랗게 — 「최초 1회」 vs 「연간 1회」 면 최초·연간만, 1회는 같은 말
     ③ 회사마다 붙이는 이름(1-5종/1~5종 · 별표 번호 · 띄어쓰기)은 차이로 치지 않는다
     ④ 칠한 말은 전부 그 원문 안의 글자 — 새 숫자·판정 없음, 원문이 하나뿐이면 칠하지 않음
     ⑤ 원문 글은 HTML 로 새지 않게 막고, 글자 13px 이상
   ══════════════════════════════════════════════════════════════════ */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = process.cwd();
let bad = 0, n = 0;
const is = (ok, m) => { n++; console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = t => console.log('\n' + t);
const H = fs.readFileSync(path.join(ROOT, 'app/insight/index.html'), 'utf8');
const H2 = fs.readFileSync(path.join(ROOT, 'app/insight/2026-12.html'), 'utf8');

head('① 단추');
is(H.includes("['2', '⚖ 원문끼리 비교']") && /TD\.raw = v === '2'/.test(H), '📑 상세 비교에 「⚖ 원문끼리 비교」');
is(H.includes("['raw', '⚖ 원문끼리 비교']") && H.includes("CMP.full === 'raw'"), '📘 직접 비교에도 「⚖ 원문끼리 비교」');
is(/onclick="tdRaw\(\)"/.test(H) && /function tdRaw\(/.test(H), '위 비교표에서 바로 가는 단추');
is((H.match(/QD_HINT/g) || []).length >= 3, '두 곳 모두 「노란 말 = 다른 상품 원문에는 없는 말」 안내');
is(H.indexOf('function qdRow(') > 0 && H2.indexOf('function qdRow(') > 0, '이번 달 판(2026-12.html)에도 같이 들어감');

const a = H.indexOf('const QD_NUM'), b = H.indexOf('\n', H.indexOf('const QD_HINT'));
const ctx = { esc: s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') };
vm.createContext(ctx); vm.runInContext(H.slice(a, b) + '\nthis.qdRow=qdRow;this.qdCommon=qdCommon;this.qdMark=qdMark;this.qdText=qdText;', ctx);
const ms = r => r.map(x => x.map(y => y.m).join('·'));

head('② 다른 말만');
let r = ctx.qdRow(['진단확정시 최초 1회에 한하여 지급합니다.', '진단확정시 연간 1회에 한하여 지급합니다.']);
is(ms(r)[0] === '최초' && ms(r)[1] === '연간', '최초 1회 vs 연간 1회 → 최초 · 연간만 (' + ms(r).join(' / ') + ')');
is(ctx.qdCommon(['진단확정시 최초 1회', '진단확정시 연간 1회']).map(x => x.m).includes('1회'), '1회는 「같은 말」');
r = ctx.qdRow(['계약일부터 1년 미만 50% 지급', '계약일부터 1년 미만 100% 지급', '계약일부터 그 날을 포함하여 90일이 지난날']);
is(ms(r)[0].includes('50%') && !ms(r)[0].includes('계약일') && ms(r)[2].includes('90일'), '숫자 차이(50% · 100% · 90일)를 잡고 모두 있는 말은 안 칠함 (' + ms(r).join(' / ') + ')');

head('③ 이름·표기 차이는 차이 아님');
r = ctx.qdRow(['【별표3】 1-5종 수술분류표에서 정한 수술', '【별표160】 1~5종 수술분류표에서 정한 수술']);
is(ms(r).every(x => x === ''), '1-5종/1~5종 · 별표 번호는 안 칠함');
r = ctx.qdRow(['8시간 이상 간병', '8시간이상 간병']);
is(ms(r).every(x => x === ''), '띄어쓰기만 다른 「8시간 이상」 은 같은 말');
r = ctx.qdRow(['치료를 직접적인 목적으로', '치료를 직접목적으로']);
is(ms(r).every(x => x === ''), '「직접적인 목적」 = 「직접목적」');

head('④ 원문 글자 그대로 · 하나뿐이면 안 칠함');
const qs = ['보험기간 중 사망한 경우(단, 계약일로부터 2년 미만에 재해 이외의 원인으로 지급사유가 발생한 경우에는 50%를 지급)', '“암” 보장개시일은 계약일부터 그 날을 포함하여 90일이 지난날의 다음날', '의료비지급한도금액: 보험가입금액의 80%'];
r = ctx.qdRow(qs);
is(r.every((x, i) => x.every(y => qs[i].includes(y.m))), '칠한 말은 모두 그 원문 안에 있는 글자');
is(r.every((x, i) => x.every(y => !/\d/.test(y.m) || qs.some(q => q.includes(y.m)))), '새 숫자 없음');
is(ctx.qdRow(['최초 1회', '']).every(x => x.length === 0), '원문이 하나뿐인 줄은 칠하지 않음');
is(ctx.qdText({ quote: 'A', disp: 'B', vf: { ok: true } }) === 'B' && ctx.qdText({ quote: 'A', disp: 'B', vf: { ok: false } }) === 'A' && ctx.qdText({}) === '', '대조된 칸은 화면 순서 정리본, 아니면 발췌 그대로');

head('⑤ 안전 · 글자 크기');
const mk = ctx.qdMark('<b>최초</b> 1회', [{ m: '최초' }]);
is(!mk.includes('<b>') && mk.includes('<mark>최초</mark>'), '원문의 < > 는 글자로만 (HTML 안 샘)');
is(ctx.qdMark('보험금(1.5배) 지급', [{ m: '1.5배' }]).includes('<mark>1.5배</mark>'), '정규식 글자(. ( ))가 든 말도 칠함');
const css = (H.match(/\.qd-[^{]*\{[^}]*\}/g) || []).join('\n');
const fs13 = [...css.matchAll(/font-size:(\d+)px/g)].map(m => +m[1]);
is(fs13.length > 0 && fs13.every(x => x >= 13), '원문끼리 글자 13px 이상 (' + fs13.join(',') + ')');

console.log(`\n${n - bad}/${n} 통과`);
process.exit(bad ? 1 : 0);
