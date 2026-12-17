/* 🎓 <b>정착 4주 — 과정 이름이 한 가지로 서나</b> — 판 X1026
   사장님 말씀 (2026-12-17) 「아니야. 우선 냅두고, 신입 4주 보다는, 정착4주 어때?」 → 「정착 4주로 바꾸기」.

   지키는 것 —
   [1] 이름은 app/sinip-data.js 의 SN_NAME <b>한 곳</b>(5번). 교과서 · A4 는 그것을 부릅니다.
   [2] 따로 열리는 화면(메뉴 TABS · 아카데미 다음 과정 칸 · 지도 · 홈 · 성장 길)에 적힌 「○○ 4주」 가
       모두 SN_NAME 과 같다 — 반만 바꾸면 한 앱에 두 이름이 섭니다.
   [3] 옛 이름 「신입 4주 · 신입 교과서」 가 화면 글에 남지 않았다. 단, 사장님 말씀을 옮긴 「…」 안은 원문 그대로 둡니다.
   [4] 출처(원본 엑셀 「신입 TFA 개인별 육성관리표」)는 바꾸지 않았다 — 출처는 원문 이름 그대로 (1번).
   브라우저 없음 · 몇 초. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), APP = path.join(ROOT, 'app');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = f => fs.readFileSync(path.join(APP, f), 'utf8');

console.log('🎓 정착 4주 — 과정 이름이 한 가지로 서나 (판 X1026)');
const box = {}; vm.createContext(box); vm.runInContext(rd('sinip-data.js'), box);
const NAME = box.SN_NAME || '';
is(/^\S+ 4주$/.test(NAME), '[1] 이름 한 곳 — sinip-data.js SN_NAME = 「' + NAME + '」');
const W = NAME.split(' ')[0];

/* 「…」 밖의 글만 — 사장님 말씀 인용은 원문 그대로라 셈에서 뺍니다 */
const outside = s => s.split('\n').map(l => { let d = 0, o = ''; for (const c of l) { if (c === '「') d++; else if (c === '」') d = Math.max(0, d - 1); else if (!d) o += c; } return o; }).join('\n');

const files = [];
(function walk(d) { for (const n of fs.readdirSync(d)) { const p = path.join(d, n), st = fs.statSync(p);
  if (st.isDirectory()) { if (!/node_modules|^\./.test(n)) walk(p); } else if (/\.(html|js)$/.test(n) && st.size < 8e6) files.push(p); } })(APP);

const ix = rd('index.html');
const tab = (ix.match(/\{id:'sinip',[^}\n]*?title:'([^']+)'/) || [])[1] || '';
is(tab === NAME + ' 교과서', '[2] 메뉴 TABS 의 칸 이름이 SN_NAME 과 같다 ← 「' + tab + '」');

let old = [], other = [];
for (const p of files) {
  const raw = fs.readFileSync(p, 'utf8'); if (raw.indexOf('4주') < 0 && raw.indexOf('신입 교과서') < 0) continue;
  const rel = path.relative(ROOT, p);
  raw.split('\n').forEach((l0, i) => { if (l0.indexOf('4주') < 0 && l0.indexOf('신입 교과서') < 0) return; const l = outside(l0);
    if (/신입 ?4주|신입 교과서/.test(l)) old.push(rel + ':' + (i + 1));
    const re = /(\S+) 4주 (교과서|다음|→|육성관리표)/g; let m;
    while ((m = re.exec(l))) { const w = m[1].replace(/^.*[^가-힣]/, ''); if (w && w !== W && !/^\d|주$/.test(w)) other.push(rel + ':' + (i + 1) + ' 「' + w + ' 4주」'); }
  });
}
is(!old.length, '[3] 옛 이름 「신입 4주 · 신입 교과서」 가 화면 글에 없다 (말씀 인용 「…」 안은 그대로) ' + (old.length ? '← ' + old.slice(0, 5).join(' · ') : ''));
is(!other.length, '[2] 「○○ 4주 교과서 · 다음 · →」 가 모두 「' + NAME + '」 ' + (other.length ? '← ' + other.slice(0, 5).join(' · ') : ''));

const sn = rd('sinip.html'), a4 = rd('sinip-a4.html');
is(/<h1>🎓 '\+esc\(SN_NAME\)\+' 교과서<\/h1>/.test(sn) && /<h1>'\+SN_NAME\+' 육성관리표/.test(a4), '[1] 교과서 · A4 머리는 SN_NAME 을 부른다 (글자로 또 적지 않음)');
is(/신입 TFA 개인별 육성관리표/.test(sn), '[4] 출처 이름 「신입 TFA 개인별 육성관리표」 는 원문 그대로');

console.log(bad ? ('\n✗ ' + bad + '건 어긋남') : '\n✓ 정착 4주 — 이름 한 곳 · 화면마다 같은 이름 · 출처는 원문 그대로');
process.exit(bad ? 1 : 0);
