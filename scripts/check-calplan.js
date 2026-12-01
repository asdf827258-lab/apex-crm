/* 🗓 달력 한 달 연락 계획 — 판 X645 (app/cal-plan.js · cal-v2.js 세 자리)
   사장님 말씀 2026-12-01 「캘린더에서도 한달 스케줄을 미리 짜달라고 했는데 계속 당일거 밖에 없어서, 확실하게 하고 싶어」

   ── 보는 것 (브라우저 안 띄움 — cal-plan.js 를 가짜 창에서 오늘 목록과 같은 표(TDO)로 돌림) ──
     [1] 싣는 줄 · 새 달력이 그릴 때만 더함(원본 mcalItems 는 안 고침 — 오늘 화면이 그 원본에서 오늘 줄을 꺼냄)
     [2] 다음 연락 날 = 오늘 목록과 같은 규칙(TDO.rule · tdoWait) — 기다림 단계는 마지막 연락 + 기다림, 날마다 단계는 오늘
     [3] 하루 n분을 안 넘김 · 일하는 날(월~금, 토는 켜면)만 · 계약에 가까운 단계가 먼저 · 오늘 칸 = 오늘 목록 앞 n분
     [4] 안 닿으면 다시 — 미접촉 · 부재 · TA 두 번 더 · 거절 한 번 더 · 약속 잡힌 분 · 그만 받으신 거절은 안 섬
     [5] 저장은 고르기 한 줄(apex_cal_plan) · 서버 안 부름                                                         */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = process.cwd();
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = p => { try { return fs.readFileSync(path.join(ROOT, p), 'utf8'); } catch (e) { return ''; } };
const IX = rd('app/index.html'), CV = rd('app/cal-v2.js'), JS = rd('app/cal-plan.js');

console.log('🗓 달력 한 달 연락 계획 (판 X645)');
console.log('\n[1] 싣는 줄 · 그릴 때만');
is(/<script src="cal-v2\.js"><\/script>\r?\n<script src="cal-plan\.js[^"]*"><\/script>/.test(IX), 'cal-v2.js 바로 뒤에 cal-plan.js 한 줄');
is(/PL\.merge\(items\)/.test(CV) && /PL\.cardHtml\(m\)/.test(CV) && /calPlanOpen\(/.test(CV), '새 달력 — 그릴 때 merge · 위에 계획 칸 · 계획 줄을 누르면 그분 고객 창');
is(!/g\.mcalItems\s*=/.test(JS) && !/MCAL_KIND\.(plan|madi)\s*=/.test(JS), '원본 mcalItems · MCAL_KIND 를 안 고침(오늘 화면이 같은 원본을 씀)');

/* TDO 표 — 쪽에서 그대로 꺼내 씀 */
const tdoSrc = (IX.match(/var TDO=\{[\s\S]*?\n\};/) || [''])[0];
const store = {};
const ctx = { console, JSON, Math, Object, Array, String, Date, isFinite,
  localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
  document: { getElementById: () => null, createElement: () => ({}), head: { appendChild() {} } }, setTimeout: () => 0 };
ctx.window = ctx; vm.createContext(ctx);
try { vm.runInContext(tdoSrc, ctx); } catch (e) { console.log('    TDO ' + e.message); }
const TD = '2026-12-01';   /* 화요일 */
Object.assign(ctx, { arToday: () => TD, tdoWait: k => ctx.TDO[k] ? ctx.TDO[k].wait : 3, arDaysAgo: () => 0, rjnOf: id => (id === 'stop' ? { stop: '2026-11-01' } : {}),
  hwhoFor: () => 'me', hwhoIsAll: () => false, osEsc: s => String(s) });
let mk = 0;
const rows = [];
const add = (stage, days, extra) => rows.push(Object.assign({ id: 'r' + (mk++), name: 'n' + mk, stage, days, who: 'me' }, extra || {}));
for (let k = 0; k < 18; k++) add('미접촉', k % 5);
for (let k = 0; k < 8; k++) add('부재', k % 4);
for (let k = 0; k < 6; k++) add('TA', k);
add('AP', 2); add('PC', 3); add('CS', 1);
add('AP', 0, { appt: '2026-12-03 14:00' });          /* 약속 잡힌 분 — 안 섬 */
add('거절', 20, { id: 'stop' });                      /* 그만 받으신 거절 — 안 섬 */
add('거절', 3);
add('미접촉', 9, { who: 'other' });                   /* 남의 분 — 안 섬 */
ctx.AR = { loaded: true, db: rows };
try { vm.runInContext(JS, ctx); } catch (e) { console.log('    ' + e.message); }
const CP = ctx.CAL_PLAN;

console.log('\n[2] 다음 연락 날 = 오늘 목록과 같은 규칙');
is(CP && CP.offOf('미접촉', 0) === 3 && CP.offOf('미접촉', 5) === 0 && CP.offOf('PC', 9) === 0 && CP.offOf('거절', 3) === 11, '미접촉 3일 뒤 · 이미 지났으면 오늘 · PC(날마다) 오늘 · 거절 14일 — TDO 그대로');
const P = CP ? CP.plan() : { days: {} };
const all = [].concat(...Object.values(P.days));
const first = all.filter(x => !x.again), again = all.filter(x => x.again);
is(P.ok && first.length === 36, '첫 연락 ' + first.length + '분(약속 · 그만 받으신 거절 · 남의 분 빼고 36)');

console.log('\n[3] 하루 n분 · 일하는 날 · 차례');
const per = Object.values(P.days).map(L => L.length);
is(per.length && Math.max(...per) <= 10, '하루 10분을 안 넘김 — 가장 많은 날 ' + Math.max(...per));
const wd = Object.keys(P.days).every(ds => { const w = new Date(ds + 'T00:00:00Z').getUTCDay(); return w >= 1 && w <= 5; });
is(wd, '토 · 일에는 안 섬(토요일은 켜야)');
const today = (P.days[TD] || []).map(x => x.st);
is(today.length === 10 && today[0] === 'AP' && today.indexOf('PC') < today.indexOf('미접촉'), '오늘 칸 10분 — 계약에 가까운 단계(AP · PC · CS) 먼저 ← ' + today.slice(0, 4).join(' · '));
ctx.localStorage.setItem('apex_cal_plan', JSON.stringify({ n: 5, sat: true }));
const P5 = CP.plan(), per5 = Object.values(P5.days).map(L => L.length);
is(Math.max(...per5) <= 5 && Object.keys(P5.days).some(ds => new Date(ds + 'T00:00:00Z').getUTCDay() === 6), '하루 5분 · 토요일 켬 — 그대로 따름');
ctx.localStorage.setItem('apex_cal_plan', JSON.stringify({ n: 10, sat: false }));

console.log('\n[4] 안 닿으면 다시');
const ag = {};
again.forEach(x => { ag[x.dbid] = (ag[x.dbid] || 0) + 1; });
const byId = id => rows.find(r => r.id === id) || {};
is(again.length > 0 && Object.keys(ag).every(id => ag[id] <= ({ '미접촉': 2, '부재': 2, 'TA': 2, '거절': 1 })[byId(id).stage]), '다시 ' + again.length + '번 — 미접촉 · 부재 · TA 두 번 더 · 거절 한 번 더를 안 넘김');
is(!all.some(x => byId(x.dbid).stage === 'AP' && x.again), '날마다 단계(AP · PC · CS)는 다시를 안 깖 — 오늘 목록이 매일 세움');
is(!all.some(x => x.dbid === 'stop' || byId(x.dbid).appt || byId(x.dbid).who === 'other'), '약속 잡힌 분 · 그만 받으신 거절 · 남의 분은 한 줄도 안 섬');

console.log('\n[5] 저장 · 서버');
is(!/fetch\(|\.from\(|\.rpc\(|prefPut|XMLHttpRequest/.test(JS) && (JS.match(/localStorage\.setItem/g) || []).length === 1 && /apex_cal_plan/.test(JS), '서버 안 부름 · 이 기기 고르기 한 줄(apex_cal_plan)만');

console.log(bad ? ('\n✗ ' + bad + '건 어긋남') : '\n✓ 달력에 한 달 — 오늘 목록과 같은 규칙으로 다음 연락 날 · 하루 n분 · 안 닿으면 다시');
process.exit(bad ? 1 : 0);
