/* <b>교재 맨 위 탭 — 보험 마스터 · TA · AP · PC · CS</b> (판 X736)

   사장님 말씀 2026-12-04 — 「네 권 CRM 교재에 TA/AP/PC/CS 탭으로 합쳐줘 ·
   보험마스터 아카데미도 여기에 넣으려고해」.

   그래서 교재(app/보험아카데미) 맨 위에 탭 줄이 하나 섰습니다. 첫 탭이
   지금까지의 LEVEL 교재(보험 마스터)이고, 나머지 넷이 실전 교과서 네 권입니다.
   쪽은 그림(books/<권>/NNN.webp)이고, 목차·그림 설명은 books.js 의 BOOKS 한 벌입니다.

   ── 여기서 제일 조심할 것 ─────────────────────────────────────────
   <b>목차와 그림이 어긋나는 것</b>입니다. 원본 덱을 고쳐 다시 뽑으면 쪽 수가
   바뀌는데, 그림만 갈아 끼우고 BOOKS 를 안 고치면 「24. 거절 공식」 을 눌러
   엉뚱한 쪽이 열립니다(1번 — 없는 것을 있다고 말하지 않기). 그래서 쪽 수와
   그림 수를 견줍니다.

   12-05 — 「보험 마스터」 탭 안에 여섯 권(#BM1~#BM6)이 들어왔습니다(사장님 말씀 12-04
   「보험마스터 아카데미를 녹여내서 여기 교재에 다시 재구성 … 같은 테마로 더 자세하게, 실용성 있게」).
   LEVEL 원문은 지우지 않고 탭 아래 줄 「LEVEL 원문」 으로 그대로 엽니다.

   지키는 것
     1. 네 권(TA · AP · PC · CS)이 다 있고 차례가 그대로다 · 보험 마스터 여섯 권(BM1~BM6)도 차례대로 있다
     2. 권마다 목차 쪽 수 = 그림 수, 001 부터 빈 번호가 없다
     3. 장 단추마다 그 장으로 시작하는 쪽이 정말 있다
     4. 교재가 books.js 를 부르고, router 가 네 권을 연다 · 「보험 마스터」 탭이 있다
     5. 그림이 너무 크지 않다(한 장 250KB 밑) — 폰에서 받는다
     6. 서버를 안 부른다(7번) · 글씨 13px 밑이 없다 · tnum 을 안 켠다(4-1번) */

const fs = require('fs'), path = require('path');

let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };

const DIR = 'app/보험아카데미';
const JS = fs.readFileSync(path.join(DIR, 'books.js'), 'utf8');
const HTML = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');

console.log('교재 네 권 탭 (판 X736)');

let B = null;
try { B = JSON.parse(JS.match(/var BOOKS = (\{[\s\S]*?\});\nvar BOOK_ORDER/)[1]); } catch (e) { B = null; }
is(!!B, 'BOOKS 를 읽을 수 있다');
if (!B) { console.log('\n✗ 교재 네 권 — BOOKS 를 못 읽었습니다'); process.exit(1); }

const ORDER = (JS.match(/var BOOK_ORDER = (\[[^\]]*\])/) || [])[1];
is(ORDER && JSON.stringify(JSON.parse(ORDER.replace(/'/g, '"'))) === '["TA","AP","PC","CS"]', '차례가 TA → AP → PC → CS 다');

const BMO = (JS.match(/var BM_ORDER = (\[[^\]]*\])/) || [])[1];
is(BMO && JSON.stringify(JSON.parse(BMO.replace(/'/g, '"'))) === '["BM1","BM2","BM3","BM4","BM5","BM6"]', '보험 마스터 여섯 권 차례가 BM1 → BM6 다');

['TA', 'AP', 'PC', 'CS', 'BM1', 'BM2', 'BM3', 'BM4', 'BM5', 'BM6'].forEach(k => {
  const b = B[k];
  if (!b) { is(false, k + ' 권이 있다'); return; }
  const dir = path.join(DIR, 'books', b.dir);
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => /\.webp$/.test(f)).sort() : [];
  is(files.length === b.s.length, k + ' — 목차 ' + b.s.length + '쪽 = 그림 ' + files.length + '장');
  const gap = files.findIndex((f, i) => f !== String(i + 1).padStart(3, '0') + '.webp');
  is(gap === -1, k + ' — 001 부터 빈 번호 없이 이어진다' + (gap === -1 ? '' : ' (' + files[gap] + ' 자리)'));
  const big = files.filter(f => fs.statSync(path.join(dir, f)).size > 250 * 1024);
  is(big.length === 0, k + ' — 한 장 250KB 밑' + (big.length ? ' (' + big.join(', ') + ')' : ''));
  const miss = b.ch.filter((c, j) => !b.s.some(r => r[0] === j + 1));
  is(miss.length === 0, k + ' — 장 단추 ' + b.ch.length + '개가 다 제 쪽이 있다' + (miss.length ? ' (없음: ' + miss.join(', ') + ')' : ''));
  is(b.s.every(r => typeof r[1] === 'string' && r[1].trim()), k + ' — 쪽마다 제목이 있다(그림 설명으로 씀)');
});

is(/<script src="books\.js\?v=\d+[a-z]?"><\/script>/.test(HTML), '교재가 books.js 를 부른다(?v= 붙음)');
is(/else if\(window\.BOOKS && BOOKS\[id\]\)\{ v\.innerHTML = bkView\(id\); \}/.test(HTML), 'router 가 #TA · #AP · #PC · #CS 를 연다');
is(/data-bktab="HOME"/.test(JS) && /보험 <\/span>마스터/.test(JS), '맨 앞 탭이 「보험 마스터」(지금까지의 LEVEL 교재)다');
is(/id = 'bkSub'/.test(JS) && /data-bmk="LV"/.test(JS), '「보험 마스터」 탭 아래 줄에 여섯 권 + 「LEVEL 원문」 이 있다(원문을 지우지 않음)');

is(!/fetch\(|XMLHttpRequest|supabase/i.test(JS), '서버를 부르지 않는다(7번)');
const px = [...JS.matchAll(/font-size:(\d+(?:\.\d+)?)px/g)].map(m => +m[1]).filter(v => v < 13);
is(px.length === 0, '글씨 13px 밑이 없다' + (px.length ? ' (' + px.join(', ') + ')' : ''));
is(!/tnum|font-variant-numeric/.test(JS), 'tnum 을 켜지 않는다(4-1번 — 인쇄에서 숫자가 안 읽힘)');

if (bad) { console.log('\n✗ 교재 네 권 — ' + bad + '곳'); process.exit(1); }
console.log('\n✓ 교재 네 권 — 다 맞습니다');
