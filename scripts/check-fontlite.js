/* ══════════════════════════════════════════════════════════════════════
   check-fontlite.js — 🪶 글꼴을 통째로 받지 않는다 (판 X1187)

   ── 왜 ─────────────────────────────────────────────────────────────
   사장님이 <b>고객 앞에서</b> 여는 화면입니다. 재어 보니 폰·LTE 에서 홈이
   서기까지 <b>5.1초</b>였고, 받는 8,682KB 가운데 <b>글꼴이 5,417KB</b>였습니다 —
   index.html(2,062KB)의 두 배가 넘습니다. `static/pretendard.css` 가 굵기마다
   <b>글꼴 한 벌을 통째로</b>(760~782KB) 받고 있었기 때문입니다.

   쪼개 받는 판으로 바꾸니 글꼴 <b>820KB</b> · 모두 <b>4,085KB</b> · 홈까지
   <b>2.9초</b>가 되었고, <b>여섯 화면을 찍어 픽셀로 견주니 하나도 안 달랐습니다</b>
   (home · clients · settings · guide · ba · mkt · sha256 일치).

   ── 무엇을 지키나 ──────────────────────────────────────────────────
     [1] 본체가 <b>통째 판</b>(static/pretendard.css)을 다시 부르지 않는다
     [2] 부르는 자리가 <b>다 같은 판</b>이다 — 인쇄 창까지 (5번)
         ⚠ 인쇄 창은 따로 선 문서라 ui.css 가 안 잡힙니다. 거기만 옛 판이면
           <b>인쇄물 글꼴이 화면과 달라집니다</b> — 고객에게 내미는 종이입니다.
     [3] 글꼴 이름은 그대로 'Pretendard' 다 — 이름이 바뀌면 글자가 바뀝니다
     [4] 쓰는 굵기가 Pretendard Variable 이 덮는 범위(45~920) 안이다

   ⚠ 이 자는 <b>바깥을 부르지 않습니다</b> — 글자만 봅니다. CI 가 막혀 있어도 돕니다.
   ★ 「몇 KB 인가」 는 여기서 안 셉니다 — 그것은 scan.js 가 재는 눈금이고,
     바뀌는 것이 정상이라 빨간불을 켜면 헛것을 잡습니다 (0-2번 · 8번).
   ══════════════════════════════════════════════════════════════════════ */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let bad = 0;
const is = (ok, m, info) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m + (ok || !info ? '' : ' ← ' + info)); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');

/* 주석·판 안내글은 뺍니다 — 거기 적힌 주소는 지난 자취입니다 */
const LIVE = SRC.replace(/\/\*[\s\S]*?\*\//g, '').replace(/<!--[\s\S]*?-->/g, '');

console.log('\n[1] 글꼴을 통째로 받지 않는다');
const whole = (LIVE.match(/pretendard@[^"'\s]*\/static\/pretendard\.css/g) || []);
is(whole.length === 0,
   '  통째 판(static/pretendard.css)을 부르는 자리가 ' + whole.length + '곳',
   '통째 판은 굵기마다 760~782KB 를 받습니다 — 쪼개 받는 판을 쓰십시오');

console.log('\n[2] 부르는 자리가 다 같은 판이다 — 인쇄 창까지 (5번)');
const links = (LIVE.match(/https:\/\/cdn\.jsdelivr\.net\/gh\/orioncactus\/pretendard@[^"'\s>]*\.css/g) || []);
const uniq = [...new Set(links)];
is(links.length >= 4, '  Pretendard 를 부르는 자리를 <b>찾았다</b> — ' + links.length +
   '곳 (0곳이면 자가 못 찾은 것입니다 · 8번)');
is(uniq.length === 1, '  ★ ' + links.length + '곳이 <b>다 같은 판</b>이다',
   uniq.map(u => u.split('/web/')[1]).join(' · ') + ' — 인쇄 창만 옛 판이면 종이 글꼴이 화면과 달라집니다');
is(uniq.length === 1 && /dynamic-subset/.test(uniq[0]),
   '  ★ 그 판이 <b>쪼개 받는 판</b>(dynamic-subset)이다',
   uniq[0] ? uniq[0].split('/web/')[1] : '(없음)');

console.log('\n[3] 글꼴 이름은 그대로다');
is(/--font:\s*'Pretendard'/.test(SRC), "  --font 가 'Pretendard' 로 시작한다 — 이름이 바뀌면 글자가 바뀝니다");

console.log('\n[4] 쓰는 굵기가 Variable 이 덮는 안에 있다');
const ws = [...new Set((SRC.match(/font-weight:\s*[0-9]{3}/g) || []).map(s => +s.replace(/\D/g, '')))].sort((a, b) => a - b);
const over = ws.filter(w => w < 45 || w > 920);
is(over.length === 0, '  굵기 ' + ws.join(' · ') + ' 가 45~920 안이다', over.join(','));

console.log(bad ? `\n✗ ${bad}가지 어긋남 — 글꼴을 통째로 받으면 고객 앞에서 두 배 넘게 기다립니다`
                : '\n🪶 글꼴을 쪼개 받습니다 — 고객 앞에서 홈이 2.9초에 섭니다');
process.exit(bad ? 1 : 0);
