/* ══════════════════════════════════════════════════════════════════════
   clock-rot.js — ⏰ 날짜만 지나도 우는 자를 미리 찾습니다 (판 X1187)

   ⚠ <b>점검이 아닙니다</b> — checks.tsv 에 넣지 마십시오. 길잡이입니다
      (lane.js · scan.js · plan-no.js 와 같은 자리). 한 번 도는 데 몇 분 걸리고,
      CI 에 넣으면 PR 마다 그만큼 늘어납니다.

   ── 왜 ─────────────────────────────────────────────────────────────
   2026-12-25 에 main 이 빨간불이었습니다. 앱은 <b>한 글자도 안 바뀌었는데</b>
   check-teamboard 가 울었습니다 — 견본의 통화 날짜가 2026-12-18 로 못 박혀
   있고, 그리기 시험만 app/team-board.js 의 <b>Date.now()</b>(진짜 오늘)를 타서,
   날이 지나자 그 통화가 7일 밖으로 밀렸기 때문입니다.
   (기다린 「7일 통화 0 · 1명」 → 진짜 「· 2명」)

   CI 한 판이 18~20분입니다. 이런 자 하나가 어느 날 아침 갑자기 울면 그날
   모든 갈래가 멈춥니다. <b>터지기 전에 찾는 자리</b>를 만들었습니다.

   ── 어떻게 재나 ────────────────────────────────────────────────────
   시계를 앞으로 돌려 같은 자를 다시 돌립니다. 오늘 초록인데 앞날에 빨강이면
   그 자는 <b>「오늘이 며칠인가」 를 걸개로 삼고</b> 있는 것입니다 (8번).

   ★ <b>바깥 시계만 돌리면 헛것을 잡습니다.</b> 자들은 앱을 vm 상자에서 돌리는데,
     상자는 제 realm 의 Date 를 씁니다. 바깥만 돌리면 <b>둘이 어긋나</b> 멀쩡한
     자가 웁니다 — 실제로 check-homev2 가 그렇게 걸렸고, 상자까지 같이 돌리니
     45·120·400일 뒤 모두 초록이었습니다. 그래서 <b>vm 에 들어가는 상자에도</b>
     같은 시계를 넣습니다.

   ── 쓰는 법 ────────────────────────────────────────────────────────
     node scripts/clock-rot.js                 전부 (오늘 · 45일 · 200일)
     node scripts/clock-rot.js --days 30,365   돌릴 날을 고름
     node scripts/clock-rot.js --only teamboard,homev2
   ══════════════════════════════════════════════════════════════════════ */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const A = process.argv.slice(2);
const argOf = k => { const i = A.indexOf(k); return i >= 0 ? A[i + 1] : ''; };
const DAYS = (argOf('--days') || '45,200').split(',').map(Number).filter(Boolean);
const ONLY = (argOf('--only') || '').split(',').map(s => s.trim()).filter(Boolean);

/* 상자 안까지 시계를 돌리는 앞물림 — 쓸 때마다 새로 적습니다(남겨 두지 않습니다) */
const SHIM = path.join(require('os').tmpdir(), 'apex-clock-shim-' + process.pid + '.js');
fs.writeFileSync(SHIM, `const Real=Date,MS=(+(process.env.DAYSHIFT||0))*86400000;
class D extends Real{constructor(...a){super(...(a.length?a:[Real.now()+MS]))}static now(){return Real.now()+MS}}
globalThis.Date=D;const vm=require('vm');
for(const k of ['runInNewContext','createContext']){const f=vm[k];
 vm[k]=function(a,b,...r){const c=(k==='createContext')?a:b;
  if(c&&typeof c==='object'&&!('Date' in c)){try{c.Date=D}catch(e){}}
  return f.call(vm,a,b,...r)};}`);

/* checks.tsv 의 fast 갈래 중 인자 없이 도는 것 — 브라우저 자는 느려서 뺍니다 */
const rows = fs.readFileSync(path.join(ROOT, 'scripts/checks.tsv'), 'utf8').split('\n')
  .map(l => l.split('\t')).filter(c => c[0] === 'fast' && c[2]);
/* ★ 걸개를 좀게 잡지 않습니다 — check-market-api 처럼 「-」 가 둘인 이름이 여덟 있었고,
   처음엔 [a-z0-9]+ 로 써 <b>여덟을 통째로 안 보고 있었습니다</b> (8번).
   인자를 받는 줄(check-html … 파일목록)과 python 줄은 그대로 둡니다 — 여기선 못 돕니다. */
let list = [...new Set(rows.map(c => (c[2].match(/scripts\/(check-[a-z0-9-]+)\.js\s*$/) || [])[1]).filter(Boolean))];
const skipped = rows.map(c => c[2]).filter(x => !/scripts\/check-[a-z0-9-]+\.js\s*$/.test(x));
if (ONLY.length) list = list.filter(n => ONLY.some(o => n.indexOf(o) >= 0));

const run = (n, d) => {
  try {
    execFileSync(process.execPath, d ? ['-r', SHIM, 'scripts/' + n + '.js'] : ['scripts/' + n + '.js'],
      { cwd: ROOT, timeout: 240000, stdio: 'ignore', env: { ...process.env, DAYSHIFT: String(d || 0) } });
    return true;
  } catch (e) { return false; }
};

if (skipped.length && !ONLY.length) console.log('\n  ⚠ 안 재는 줄 ' + skipped.length + '개 — 인자를 받거나 node 가 아닙니다(눈으로 보십시오)');
console.log('\n  ⏰ 날짜만 지나도 우는 자 찾기 — 자 ' + list.length + '가지 × (오늘 · ' + DAYS.join('일 · ') + '일 뒤)');
console.log('  ─────────────────────────────────────────────────────────');
const rot = [], broke = [];
list.forEach((n, i) => {
  process.stdout.write('\r  재는 중 ' + (i + 1) + '/' + list.length + '  ' + n.padEnd(26));
  if (!run(n, 0)) { broke.push(n); return; }                 /* 오늘 이미 빨강 — 날짜 탓이 아닙니다 */
  const bad = DAYS.filter(d => !run(n, d));
  if (bad.length) rot.push({ n, bad });
});
process.stdout.write('\r' + ' '.repeat(52) + '\r');

if (broke.length) {
  console.log('\n  ⚠ 오늘 이미 빨강 (날짜 탓이 아닙니다 — 따로 보십시오):');
  broke.forEach(n => console.log('     ' + n));
}
if (rot.length) {
  console.log('\n  ✗ 오늘은 초록인데 앞날에 웁니다 — <b>터지기 전에</b> 고치십시오:');
  rot.forEach(r => console.log('     ' + r.n.padEnd(24) + r.bad.join('일 · ') + '일 뒤 빨강'));
  console.log('\n  고치는 법 — 상자에 <b>못 박은 시계</b>를 넣으십시오 (check-teamboard 의 PinnedDate 를 보십시오).');
  console.log('  자가 지키려는 것은 「7일 안에 통화가 없는가」 이지 「오늘이 며칠인가」 가 아닙니다 (8번).');
} else {
  console.log('\n  ⏰ 날짜만 지나도 우는 자는 없습니다 ✓ (' + list.length + '가지)');
}
try { fs.unlinkSync(SHIM); } catch (e) {}
process.exit(0);   /* ★ 점검이 아니므로 빨간불을 켜지 않습니다 — 눈으로 보라고 적어 줄 뿐입니다 */
