/* 📚 지급 결과 이어 쓰기 — 고객 청구 기록 → 지급사례 라이브러리 (판 X933 · 사장님 말씀 2026-12-14 「지급 결과 이어쓰기부터 해」)

   지키는 것
   ① 지급 · 감액 지급이고 지급액이 있는 줄만 넘긴다 (접수 · 부지급 · 금액 없음은 안 넘긴다)
   ② ⛔ 이름 · 주민번호 · 고객 번호 · 치료한 날(일)은 안 넘긴다 — 담긴 칸을 명단과 견준다 (3번)
   ③ 담보별 합이 지급액과 다르면 안 넘긴다 · 못 읽은 줄이 있으면 안 넘긴다 (1번)
   ④ 같은 청구를 두 번 안 넘긴다 (5-1)
   ⑤ 지급안내 확인 + 고객 동의가 둘 다 있을 때만 B, 아니면 D(교육 전용)
   ⑥ 「라이브러리에 무엇이 있나」 는 clmCaseList 하나 — CLAIMS_CASES 를 직접 세는 자리가 없다 (5번)
   ⑦ 회사를 안 고르면 안 넘긴다

   함수를 index.html 에서 그대로 떼어 vm 으로 돌립니다 (서버 0번).
   CLMM_RV=1..7 로 일부러 망가뜨리면 빨간불이 켜져야 합니다 (8번).                        */
'use strict';
const fs = require('fs'), vm = require('vm');
const RV = +(process.env.CLMM_RV || 0);
let H = fs.readFileSync('app/index.html', 'utf8');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };

/* ── 되돌림 ── */
const rv = (a, b) => { if (H.indexOf(a) < 0) { console.log('  ✗ 되돌림 걸개를 못 찾았습니다 — ' + a.slice(0, 60)); process.exit(1); } H = H.replace(a, b); };
if (RV === 1) rv("if(sum!==total){", "if(false){");
if (RV === 2) rv("var row={id:uidOf('mine-'),mine:1,", "var row={id:uidOf('mine-'),mine:1,name:(OSC.current&&OSC.current.name)||'',");
if (RV === 3) rv("if(c.mine)return (c.notice&&c.consent)?'B':'D';", "if(c.mine)return 'B';");
if (RV === 4) rv("if(clmMineOf(r.id)){ toast('이 청구는 이미 사례에 있습니다');", "if(false){ toast('이 청구는 이미 사례에 있습니다');");
if (RV === 5) rv("var CS=clmCaseList(),MN=clmMineAll().length;", "var CS=CLAIMS_CASES,MN=clmMineAll().length;");
if (RV === 6) rv("ym:r.treated_at?(''+r.treated_at).slice(0,7):'',", "ym:r.treated_at||'',");
if (RV === 7) rv("function clmMineCan(r){ return !!r&&(r.status==='paid'||r.status==='reduced')&&r.payout_amount!=null; }",
                 "function clmMineCan(r){ return !!r&&r.payout_amount!=null; }");

/* ── ⑥ 정적: 한 곳에서만 센다 ── */
console.log('\n⑥ 라이브러리는 clmCaseList 하나');
const uses = (H.match(/CLAIMS_CASES/g) || []).length;
is(uses === 2, 'CLAIMS_CASES 는 선언과 clmCaseList 두 자리에만 (지금 ' + uses + ')');
is(/function clmCaseList\(\)\{ return clmMineAll\(\)\.concat\(CLAIMS_CASES\); \}/.test(H), 'clmCaseList 가 내 사례 + 기본 사례를 돌려준다');
is((H.match(/function clmCaseList\(/g) || []).length === 1, 'clmCaseList 는 한 번만 선언');

/* ── 함수 떼기 ── */
function cut(head, end) {
  const i = H.indexOf(head); if (i < 0) throw new Error('못 찾음 ' + head);
  const j = H.indexOf(end, i); if (j < 0) throw new Error('끝 못 찾음 ' + end);
  return H.slice(i, j);
}
const src = [
  cut('function clmGrade(c){', 'function clmExternalOk'),
  cut("var CLM_MINE_KEY='apex_clm_mine_v1';", 'function clmMineDel('),
  cut('function clmMineCan(r){', 'function clmMineOpen('),
  cut('function clmMineSave(){', 'function clmPaint(){')
].join('\n');

function run(rows, fields, store) {
  const toasts = [];
  const ctx = {
    console, Number, Math, JSON, Date, String,
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
    toast: m => toasts.push(m),
    document: { getElementById: id => {
      const k = id.replace(/^clmm_/, '');
      if (!(k in fields)) return null;
      const v = fields[k];
      return typeof v === 'boolean' ? { checked: v, value: '' } : { value: v };
    } },
    OSC: { current: { id: 'c1', name: '홍길동' } },
    CLMW: { mine: rows[0] && rows[0].id }, uidOf: (() => { let n = 0; return p => p + 'u' + (++n); })(), /* ★ 고정 id — Math.random() 끝이 우연히 「c1」 이면 아래 「c1"」 검사가 헛것을 잡았습니다(2026-12-16 CI · PR #1124) */
    clmOf: () => rows,
    clmMineClose: () => {}, clmPaint: () => {},
    CLAIMS_CASES: [{ id: 'claim-001', type: 'insurer_payment_notice', insurer: 'KB손해보험', total: 1 }]
  };
  vm.createContext(ctx);
  vm.runInContext(src + '\nthis.API={clmMineSave,clmMineAll,clmCaseList,clmGrade,clmMineCan,clmMineItems};', ctx);
  return { api: ctx.API, toasts };
}
const PAID = { id: 'r-1', status: 'paid', payout_amount: 800000, diagnosis: '급성 충수염', treated_at: '2026-12-03' };
const F = () => ({ co: '메리츠화재', items: '질병수술비 500000\n질병입원일당 300,000원', lesson: '수술 하나에 두 담보', notice: false, consent: false });

console.log('\n①②⑤⑦ 넘기기');
let st = {}, R = run([PAID], F(), st);
R.api.clmMineSave();
let L = R.api.clmMineAll();
is(L.length === 1, '지급 줄이 사례로 한 건 넘어갔다');
const x = L[0] || {};
const OK = ['id', 'mine', 'src', 'type', 'insurer', 'total', 'st', 'dx', 'ym', 'lesson', 'notice', 'consent', 'at', 'items'];
const extra = Object.keys(x).filter(k => OK.indexOf(k) < 0);
is(extra.length === 0, '⛔ 명단 밖 칸이 없다 (이름 · 고객 번호 · 주민번호 · 날짜) ' + (extra.length ? '— ' + extra.join(',') : ''));
is(!JSON.stringify(x).includes('홍길동') && !JSON.stringify(x).includes('c1"'), '⛔ 고객 이름 · 고객 번호가 담기지 않았다');
is(x.ym === '2026-12' && !JSON.stringify(x).includes('2026-12-03'), '치료한 날은 연월만 (일 안 넘김)');
is(x.total === 800000 && JSON.stringify(x.items) === JSON.stringify([['질병수술비', 500000], ['질병입원일당', 300000]]), '지급액 · 담보별이 원 그대로');
is(R.api.clmGrade(x) === 'D', '확인 · 동의 없으면 D(교육 전용)');
is(R.api.clmCaseList()[0] === undefined ? false : R.api.clmCaseList().length === 2 && R.api.clmCaseList()[0].mine === 1, '라이브러리에 내 사례가 맨 앞에 선다');

console.log('\n④ 두 번 안 넘긴다');
R = run([PAID], F(), st); R.api.clmMineSave();
is(R.api.clmMineAll().length === 1, '같은 청구를 다시 눌러도 한 건');

console.log('\n⑤ 둘 다 있을 때만 B');
let f2 = F(); f2.notice = true; f2.consent = true;
st = {}; R = run([PAID], f2, st); R.api.clmMineSave();
is(R.api.clmGrade(R.api.clmMineAll()[0] || {}) === 'B', '지급안내 확인 + 동의 → B');
f2 = F(); f2.notice = true;
st = {}; R = run([PAID], f2, st); R.api.clmMineSave();
is(R.api.clmGrade(R.api.clmMineAll()[0] || {}) === 'D', '지급안내만 → 여전히 D');

console.log('\n③ 합이 다르거나 못 읽으면 안 넘긴다');
f2 = F(); f2.items = '질병수술비 500000';
st = {}; R = run([PAID], f2, st); R.api.clmMineSave();
is(R.api.clmMineAll().length === 0 && /다릅니다/.test(R.toasts.join()), '담보별 합 ≠ 지급액 → 안 넘기고 까닭을 말한다');
f2 = F(); f2.items = '질병수술비 오십만원';
st = {}; R = run([PAID], f2, st); R.api.clmMineSave();
is(R.api.clmMineAll().length === 0, '못 읽은 줄이 있으면 안 넘긴다');
f2 = F(); f2.items = '';
st = {}; R = run([PAID], f2, st); R.api.clmMineSave();
is(R.api.clmMineAll().length === 1 && !R.api.clmMineAll()[0].items, '담보별을 비우면 지급액만 (지어 나누지 않는다)');

console.log('\n⑦ 회사를 안 고르면');
f2 = F(); f2.co = '';
st = {}; R = run([PAID], f2, st); R.api.clmMineSave();
is(R.api.clmMineAll().length === 0, '회사 없이 안 넘긴다');

console.log('\n① 넘길 수 있는 줄');
is(R.api.clmMineCan({ status: 'reduced', payout_amount: 1 }) === true, '감액 지급은 넘긴다');
is(R.api.clmMineCan({ status: 'intake', payout_amount: 1 }) === false, '접수는 안 넘긴다');
is(R.api.clmMineCan({ status: 'denied', payout_amount: 0 }) === false, '부지급은 안 넘긴다');
is(R.api.clmMineCan({ status: 'paid', payout_amount: null }) === false, '지급액 모름은 안 넘긴다');
st = {}; R = run([{ id: 'r-2', status: 'intake', payout_amount: 5 }], F(), st); R.api.clmMineSave();
is(R.api.clmMineAll().length === 0, '접수 줄은 눌러도 안 넘어간다');

console.log('\n화면 말');
is(/이름 · 주민번호 · 치료한 날\(일\)은 넘기지 않습니다/.test(H) && /보험사 심사 결과에 따릅니다/.test(cut('function clmMineForm(', 'function clmMineSave(')), '넘기기 칸에 「안 넘기는 것」 과 「심사 결과에 따릅니다」 가 적혀 있다');

console.log(bad ? '\n✗ 지급 결과 이어 쓰기 — ' + bad + '가지 어긋남' : '\n✓ 지급 결과 이어 쓰기 — 모두 맞음');
process.exit(bad ? 1 : 0);
