/* 🔬 <b>다음 세션이 본체를 이어서 분석할 수 있나</b> — 판 X602

   사장님 말씀 (2026-11-29) —
     「자 그럼 <b>다른 세션에서 계속 메인세션을 분석</b>할 수 있도록 만들어」

   ── 왜 이 자가 있나 ─────────────────────────────────────────────────
   구독 5,000명을 셈하려고(판 X601) 본체를 열 몇 가지로 재었는데, <b>재는 데 쓴 것이
   전부 그 세션의 임시 파일</b>이라 세션이 끝나자 사라졌습니다. 그래서 <code>scan.js</code>
   로 옮겼습니다. 그런데 <b>자를 만들어 둔 것만으로는 이어지지 않습니다</b> —
   그 자가 지워지거나, 길잡이에서 빠지거나, 눈금을 안 쌓으면 다음 세션은 또 처음부터입니다.

   ★ 그래서 이 자는 <b>수를 안 봅니다</b>. 수는 바뀌는 것이 정상이라 빨간불을 켜면 헛것을
     잡는 자가 됩니다 (CLAUDE.md 8번). 보는 것은 <b>「이어서 할 수 있는 길이 성한가」</b> 입니다.

   ── 여기서 재는 것 ─────────────────────────────────────────────────
     [1] ★★ <b>자가 있고 실제로 돈다</b> — scan.js --fast 가 터지지 않고 답을 낸다
     [2] ★★ <b>본체의 일곱 가지를 다 적는다</b> — 받는 양 · 넓이 · 돈 · 대장 …
     [3] ★★ <b>눈금을 쌓는다</b> — docs/본체눈금.tsv 가 있고 칸 이름이 맞다
     [4] ★★ <b>다음 세션이 찾을 수 있다</b> — CLAUDE.md 와 시뮬레이션 글이 가리킨다
     [5] ★★ <b>점검인 척하지 않는다</b> — checks.tsv 에 scan.js 가 없다 (8번)
     [6] ★★ <b>사장님 진짜 서버를 안 부른다</b> — 가짜 client 로 세기만 한다
     [7] ★  <b>모르는 것은 모른다고 적는다</b> — 못 잰 칸은 「?」 · 못 재는 것을 밝힌다

   ⚠ <b>안 재는 것</b> — 잰 수가 얼마인지는 <b>안 봅니다</b>. 길이·글씨는
     check-phonefit, 되풀이 부름은 check-egress, 빌링은 check-billday 가 임자입니다 (5번).  */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = process.cwd();
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = (t) => console.log('\n' + t);
const 읽기 = (f) => { try { return fs.readFileSync(path.join(ROOT, f), 'utf8'); } catch (e) { return ''; } };

const SCAN0 = 읽기('scripts/scan.js');
/* ★ scan.js 가 <code>require</code> 로 불러 쓰는 자까지 함께 읽습니다 (판 X1219).
   여태는 「<code>createClient:</code> 가 scan.js <b>안에</b> 있나」 를 못 박아 두었는데,
   가짜 client 를 <code>lib-rowbytes.js</code> 로 옮기자 <b>멀정한 자가 웬습니다</b>.
   자가 지키려던 것은 「<b>진짜 서버를 안 부른다</b>」 이지 「그 글자가 어느 파일에 있나」 가
   아닙니다 (CLAUDE.md 8번). 그래서 <b>부르는 자를 따라가 같이 봅니다</b> —
   가짜 client 를 통째로 없애면 여전히 웁니다. */
const SCAN = SCAN0 + (SCAN0.match(/require\(['"]\.\/([a-zA-Z0-9_.-]+\.js)['"]\)/g) || [])
  .map((m) => 읽기('scripts/' + m.replace(/.*\.\//, '').replace(/['"]\)/, ''))).join('\n');
const CLAUDE = 읽기('CLAUDE.md');
const DOC = 읽기('docs/구독_5000명_시뮬레이션.md');
const TSV = 읽기('scripts/checks.tsv');

head('[1] ★★ <b>자가 있고 실제로 돈다</b>');
is(SCAN.length > 3000, '  scripts/scan.js 가 있다 — ' + SCAN.length + '자');
let OUT = '', 돌았나 = false;
try {
  OUT = String(cp.execSync('node scripts/scan.js --fast', { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'], timeout: 120000 }));
  돌았나 = true;
} catch (e) { OUT = String((e && (e.stdout || e.message)) || ''); }
is(돌았나, '  <code>node scripts/scan.js --fast</code> 가 <b>터지지 않고 돈다</b>' + (돌았나 ? '' : ' ← ' + OUT.slice(0, 90)));

head('[2] ★★ <b>본체의 일곱 가지를 다 적는다</b>');
/* ⚠ 처음에 <code>/말씀[\s\S]{0,120}보류/</code> 처럼 <b>간격</b>을 쟀더니, 지난 줄과
   견주는 말(「+1 · 지난번 598」)이 붙자 120자를 넘어 <b>멀쩡한 것을 울렸습니다</b>.
   뜻은 「그 칸을 적는가」 이지 간격이 아닙니다 — <b>있나만</b> 봅니다 (8번). */
[['① 받는 양', ['날것KB', '눌러서KB', '판7일']], ['② 넓이', ['화면수', '서버표자리']],
 ['⑥ 돈', ['요금제화면', '플랜', '빌링서버함수']], ['⑦ 대장', ['점검', '말씀', '됨', '반만', '안됨', '보류']],
 ['판 번호', ['판 2']]].forEach(([n, ks]) =>
  is(ks.every((k) => OUT.indexOf(k) >= 0), '  ' + n + ' 을 적는다 — ' + ks.join(' · ')));
is(/열쇠가코드에/.test(OUT), '  ★ <b>열쇠가 코드에 샜나</b>를 본다 — 샜으면 그것이 사고입니다 (10번)');

head('[3] ★★ <b>눈금을 쌓는다</b> — 그래야 다음 세션이 견줍니다');
const HIST = 읽기('docs/본체눈금.tsv').split('\n').filter(Boolean);
is(HIST.length >= 2, '  docs/본체눈금.tsv 에 머리글과 줄이 있다 — ' + Math.max(0, HIST.length - 1) + '줄');
const 머리 = (HIST[0] || '').split('\t');
['날짜', '판', '눌러서KB', '화면수', '열때표', '오늘px', '요금제화면', '말씀'].forEach((k) =>
  is(머리.indexOf(k) >= 0, '  칸 「' + k + '」 이 있다'));
is(/--save/.test(SCAN) && /appendFileSync/.test(SCAN), '  <code>--save</code> 로 <b>한 줄씩 쌓는다</b>(덮어쓰지 않는다)');
is(/지난번/.test(SCAN), '  <b>지난 줄과 견줘</b> 늘고 준 것을 같이 보여 준다');

head('[4] ★★ <b>다음 세션이 찾을 수 있다</b>');
is(/scripts\/scan\.js/.test(CLAUDE), '  CLAUDE.md 가 이 자를 가리킨다');
is(/0-2\./.test(CLAUDE) && /본체를 재는 자/.test(CLAUDE), '  CLAUDE.md 에 <b>제 마당(0-2)</b>이 있다 — 세션을 열면 읽는 자리');
is(/본체눈금\.tsv/.test(CLAUDE), '  눈금 파일이 어디인지 적혀 있다');
is(/scripts\/scan\.js/.test(DOC) && /이어서 분석하는 법/.test(DOC), '  시뮬레이션 글에 <b>이어서 하는 법</b>이 있다');

head('[5] ★★ <b>점검인 척하지 않는다</b> (8번)');
/* ⚠ 처음에 <b>파일 전체</b>에서 「scripts/scan.js」 를 찾았더니 <b>제 설명 글</b>까지
   잡아 저를 저 자신이 울렸습니다. 뜻은 「<b>명령으로</b> 돌지 않는다」 이니 <b>셋째 칸
   (명령)</b> 만 봅니다 — 설명에 이름을 적는 것은 오히려 잘하는 일입니다 (8번). */
const 명령들 = TSV.split('\n').map((l) => (l.split('\t')[2] || '').trim()).filter(Boolean);
is(!명령들.some((c) => /scripts\/scan\.js/.test(c)),
  '  checks.tsv 의 <b>명령</b>에 scan.js 가 없다 — 바뀌는 수로 빨간불을 켜지 않습니다');
is(/점검이 아닙니다/.test(SCAN), '  자 머리글이 <b>제 입으로</b> 그렇게 말한다');
is(/check-phonefit|check-egress|check-billday/.test(SCAN), '  <b>임자가 따로 있는 것</b>을 적어 둔다 — 두 자가 같은 것을 세지 않게 (5번)');

head('[6] ★★ <b>사장님 진짜 서버를 안 부른다</b>');
is(/createClient:/.test(SCAN) && /window\.__SB/.test(SCAN), '  <b>가짜 client</b> 로 「몇 번 부르려 했나」 만 센다');
is(/LIVE_URL/.test(SCAN) && /if \(LIVE\) 라이브\(\);/.test(SCAN),
  '  바깥은 <code>--live</code> 를 줄 때만 · <b>라이브() 한 곳에서만</b> 부른다');
/* ★ 라이브에 물을 때 <b>절대 charge-due 를 부르지 않는다</b> — 진짜 카드에 돈이 긁힙니다.
     이 줄이 없으면, 뒤에 누가 「결제도 재어 보자」 하고 그것을 부를 수 있습니다. */
is(!/action["']? *: *["']charge-due/.test(SCAN) && !/"action":"charge-due/.test(SCAN),
  '  <b>charge-due 를 보내지 않는다</b> — 진짜 결제가 납니다');
/* ⚠ 2026-11-29 — 이 줄이 <b>글자를 못 박고</b> 있었습니다. 「SUPABASE_SERVICE」 라는
     <b>이름</b>만 보아서, 「어느 환경변수가 비었나」 를 사장님께 알려 주는 <b>안내문</b>까지
     비밀로 읽었습니다. 서버 함수(toss-billing.js)도 그 이름을 그대로 적습니다.
   ★ 10번이 막는 것은 <b>값</b>입니다. 그래서 값꼴과, 그 열쇠를 <b>실제로 쓰는 것</b>을 봅니다. */
is(!/eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}/.test(SCAN)       /* JWT 꼴 열쇠 */
   && !/sb_secret_[A-Za-z0-9_-]{12,}/.test(SCAN)                  /* 새 꼴 열쇠 */
   && !/service_role|SHARED_TOKEN/.test(SCAN)                     /* 쓸 일이 없는 말 */
   && !/process\.env\.SUPABASE_SERVICE_ROLE_KEY/.test(SCAN),      /* 열쇠를 꺼내 쓰는 것 */
  '  비밀 <b>값</b>을 들고 있지 않다 · 열쇠를 꺼내 쓰지 않는다 (10번)');

head('[7] ★ <b>모르는 것은 모른다고 적는다</b> (1번)');
is(/'\?'/.test(SCAN), '  못 잰 칸은 <b>「?」</b> 로 둔다 — 0 으로 적지 않습니다');
is(/아직 못 재는 것/.test(SCAN) && /바이트/.test(SCAN),
  '  <b>못 재는 것(바이트)</b>을 제 입으로 밝힌다 — 다음 세션의 한 걸음');
is(/아직 못 재는 것/.test(OUT), '  돌 때마다 그 말을 <b>화면에도</b> 적는다');

console.log('\n' + '─'.repeat(30));
if (bad) { console.log('✗ 이어서 분석하기 점검 — ' + bad + '가지가 어긋났습니다.'); process.exit(1); }
console.log('✓ 이어서 분석하기 점검 통과 — 다음 세션이 본체를 같은 자로 재고, 지난번과 견줄 수 있습니다.');
