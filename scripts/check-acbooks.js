/* <b>교재 맨 위 탭 — 보험 마스터 · TA · AP · PC · CS</b> (판 X737)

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

   12-05 (판 X737) — 사장님 말씀 「레벨업이든 뭐든 다 지워버리고 … 교육 교재 1권으로 만들어서
   어디까지 올라왔는지 만들고 싶고, 7권에서는 실제 재무설계를 … 애니메이션 효과등을 모두」.
   LEVEL 메뉴 · 레벨 완료 단추는 지웠고 보험 마스터는 일곱 권(BM1~BM7)입니다. 이 일곱 권은 그림이 아니라
   덱 HTML(books/bm/BMn.html — 움직임이 살아 있음)이라, 「목차 쪽 수 = 그림 수」 대신 「목차 쪽 수 = 덱의 장 수」 를 견줍니다.
   옛 주소 #L0~#L10 은 그 내용이 든 권으로 갑니다(🌱 성장판 · 로드맵의 「교재 열기」 가 안 끊기게).

   지키는 것
     1. 네 권(TA · AP · PC · CS)이 다 있고 차례가 그대로다 · 보험 마스터 일곱 권(BM1~BM7)도 차례대로 있다
     2. 네 권은 목차 쪽 수 = 그림 수(001 부터 빈 번호 없이) · 일곱 권은 목차 쪽 수 = 덱의 장 수
     3. 장 단추마다 그 장으로 시작하는 쪽이 정말 있다
     4. 교재가 books.js 를 부르고, router 가 네 권을 연다 · 「보험 마스터」 탭이 있다
     5. 그림이 너무 크지 않다(한 장 250KB 밑) — 폰에서 받는다
     6. 서버를 안 부른다(7번) · 글씨 13px 밑이 없다 · tnum 을 안 켠다(4-1번)

   12-06 (판 X757) — 사장님 말씀 「6번 저축 연금 … 건강보험 이야기는 빼고 다시 · 7번도 퀄리티 ·
   그림과 임팩트 → 뒤 설명 · 케이스 스터디를 심화과정2로」. 6권을 저축 · 연금 · 세금만으로 다시 쓰고,
   6권에 있던 종합 설계(케이스)를 심화과정 2(BM9 케이스 스터디, 가상 고객 아홉 명)로 옮겼습니다.
   옛 주소 #L10 · #CASE 는 BM9 로 갑니다.

   12-06 (판 X760) — 사장님 말씀 「TA 녹음본을 토대로 틀어줘서, 어떤 부분이 왜 좋았는지 … 전부다 발표버전으로 만들어줘
   전체화면 다 정리해서」. TA · AP · PC · CS 네 권도 그림(webp)이 아니라 덱 HTML(books/bm/TA.html …)이고, 모든 권에
   「⛶ 발표 모드」(덱 틀 전체 화면 + 한 장씩)가 있습니다. TA 덱은 실제 통화 삐 처리본(ta_call.m4a)을 틉니다. */

const fs = require('fs'), path = require('path');

let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };

const DIR = 'app/보험아카데미';
const JS = fs.readFileSync(path.join(DIR, 'books.js'), 'utf8');
const HTML = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');

console.log('교재 탭 — 보험 마스터 아홉 권 · TA · AP · PC · CS 모두 덱 · 발표 모드 (판 X737 · X760)');

let B = null;
try { B = JSON.parse(JS.match(/var BOOKS = (\{[\s\S]*?\});\nvar BOOK_ORDER/)[1]); } catch (e) { B = null; }
is(!!B, 'BOOKS 를 읽을 수 있다');
if (!B) { console.log('\n✗ 교재 네 권 — BOOKS 를 못 읽었습니다'); process.exit(1); }

const ORDER = (JS.match(/var BOOK_ORDER = (\[[^\]]*\])/) || [])[1];
is(ORDER && JSON.stringify(JSON.parse(ORDER.replace(/'/g, '"'))) === '["TA","AP","PC","CS"]', '차례가 TA → AP → PC → CS 다');

const BMO = (JS.match(/var BM_ORDER = (\[[^\]]*\])/) || [])[1];
is(BMO && JSON.stringify(JSON.parse(BMO.replace(/'/g, '"'))) === '["BM1","BM2","BM3","BM4","BM5","BM6","BM7","BM8","BM9"]', '보험 마스터 일곱 권 + 심화 두 과정 차례가 BM1 → BM7 → BM8 → BM9 다');

/* 일곱 권 — 덱 HTML. 목차 쪽 수 = 덱의 장 수, 진도를 알려 오는 장치가 들어 있다 */
['BM1', 'BM2', 'BM3', 'BM4', 'BM5', 'BM6', 'BM7', 'BM8', 'BM9'].forEach(k => {
  const b = B[k];
  if (!b) { is(false, k + ' 권이 있다'); return; }
  const f = path.join(DIR, 'books', 'bm', k + '.html');
  const h = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
  const n = (h.match(/<section class="s[ "]/g) || []).length;
  is(!!h && n === b.s.length, k + ' — 목차 ' + b.s.length + '쪽 = 덱 ' + n + '장');
  is(/apexBmProg/.test(h) && /apexBmGo/.test(h), k + ' — 덱이 진도를 알려 오고(apexBmProg) 장 이동을 받는다(apexBmGo)');
  is(/name="robots" content="noindex"/.test(h), k + ' — 검색에 안 잡힌다(noindex)');
  is(h.length < 1.6 * 1024 * 1024, k + ' — 덱 1.6MB 밑 (' + Math.round(h.length / 1024) + 'KB)');
  const miss = b.ch.filter((c, j) => !b.s.some(r => r[0] === j + 1));
  is(b.ch.length > 0 && miss.length === 0, k + ' — 장 단추 ' + b.ch.length + '개가 다 제 쪽이 있다' + (miss.length ? ' (없음: ' + miss.join(', ') + ')' : ''));
  is(Array.isArray(b.x) && b.x.length === b.s.length, k + ' — 검색용 장 글이 쪽마다 있다');
});
is(fs.existsSync(path.join(DIR, 'books', 'bm', 'APEX_lockup_navy.png')), '덱 바닥 로고 그림이 같이 있다(books/bm/APEX_lockup_navy.png)');
is(!fs.existsSync(path.join(DIR, 'books', 'bm1')), '옛 여섯 권 그림 폴더(books/bm1 …)는 지웠다 — 두 곳에 두지 않기(5번)');

/* 실전 교과서 네 권 — 12-06 부터 덱 HTML (그림 폴더는 지움 · 두 곳에 두지 않기 5번) */
['TA', 'AP', 'PC', 'CS'].forEach(k => {
  const b = B[k];
  if (!b) { is(false, k + ' 권이 있다'); return; }
  const f = path.join(DIR, 'books', 'bm', k + '.html');
  const h = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
  const n = (h.match(/<section class="s[ "]/g) || []).length;
  is(!!h && n === b.s.length, k + ' — 목차 ' + b.s.length + '쪽 = 덱 ' + n + '장');
  is(/apexBmProg/.test(h) && /apexBmPresent/.test(h), k + ' — 덱이 진도를 알려 오고 발표 모드를 받는다');
  is(/name="robots" content="noindex"/.test(h), k + ' — 검색에 안 잡힌다(noindex)');
  is(h.length < 1.6 * 1024 * 1024, k + ' — 덱 1.6MB 밑 (' + Math.round(h.length / 1024) + 'KB)');
  const miss = b.ch.filter((c, j) => !b.s.some(r => r[0] === j + 1));
  is(miss.length === 0, k + ' — 장 단추 ' + b.ch.length + '개가 다 제 쪽이 있다' + (miss.length ? ' (없음: ' + miss.join(', ') + ')' : ''));
  is(b.s.every(r => typeof r[1] === 'string' && r[1].trim()), k + ' — 쪽마다 제목이 있다');
  is(!fs.existsSync(path.join(DIR, 'books', k.toLowerCase())), k + ' — 옛 그림 폴더(books/' + k.toLowerCase() + ')는 지웠다');
});
{
  const ta = fs.readFileSync(path.join(DIR, 'books', 'bm', 'TA.html'), 'utf8');
  const au = path.join(DIR, 'books', 'bm', 'ta_call.m4a');
  is(/ta_call\.m4a/.test(ta) && fs.existsSync(au) && fs.statSync(au).size < 4 * 1024 * 1024, 'TA — 실제 통화(삐 처리본 ta_call.m4a)를 틀고 좋았던 순간에 멈춘다');
  is(!/김미라|정찬|전주|메가커피/.test(ta), 'TA — 화면에 고객 실명 · 지점장 이름 · 지역 · 장소명이 없다');
}
is(/data-bkshow/.test(JS) && /requestFullscreen/.test(JS) && /allowfullscreen/.test(JS) && /apexBmPresent/.test(JS), '모든 권에 ⛶ 발표 모드(덱 틀 전체 화면 + 한 장씩)가 있다');

is(/<script src="books\.js\?v=\d+[a-z]?"><\/script>/.test(HTML), '교재가 books.js 를 부른다(?v= 붙음)');
is(/else if\(window\.BOOKS && BOOKS\[bkSplit\(id\)\.k\]\)\{ v\.innerHTML = bkView\(id\); \}/.test(HTML), 'router 가 #TA · #BM3 · #BM3-12(그 장) 를 연다');
is(/data-bktab="HOME"/.test(JS) && /보험 <\/span>마스터/.test(JS), '맨 앞 탭이 「보험 마스터」 다');
is(/id = 'bkSub'/.test(JS) && /data-bmk="BMHOME"/.test(JS) && !/data-bmk="LV"/.test(JS), '「보험 마스터」 탭 아래 줄 = 🧗 내 진도 + 일곱 권 (LEVEL 원문 단추 없음)');
is(/if\(id==='BMHOME'\)\{ v\.innerHTML = bmHome\(\);/.test(HTML) && /\|\| 'BMHOME'/.test(HTML), '교재 첫 화면이 🧗 내 진도(일곱 권 계단)다');
const OLD = (JS.match(/var BM_OLD = (\{[^}]*\})/) || [])[1];
let om = null; try { om = JSON.parse(OLD.replace(/(\w+):/g, '"$1":').replace(/'/g, '"')); } catch (e) {}
is(om && ['L0','L1','L2','L3','L4','L5','L6','L7','L8','L9','L10'].every(l => /^BM[1-9]$/.test(om[l])) && om.CASE === 'BM9' && /BM_OLD\[id\]/.test(HTML),
  '옛 주소 #L0~#L10 · #CASE 가 그 내용이 든 권으로 간다(성장판 · 로드맵 「교재 열기」 · 케이스 스터디 = 심화과정 2)');
is(!/C\.map\(function\(c\)\{\s*return '<a href="#'\+c\.id/.test(HTML) && !/'GROW',title/.test(HTML) && !/학습 완료로 표시/.test(HTML.slice(HTML.indexOf('function buildNav'), HTML.indexOf('function buildNav') + 3000)),
  '왼쪽 메뉴에 LEVEL 목록 · 성장 경로가 없다(레벨업 지움)');
is(/window\.bmPush = pPush/.test(HTML) && /bmOut\(\)/.test(HTML), '일곱 권 진도가 진도표(bohum_progress)로 같이 올라간다');

is(!/fetch\(|XMLHttpRequest|supabase/i.test(JS) && /600000/.test(JS), '서버를 직접 부르지 않는다 · 팀 진도는 SYNC 로 10분에 한 번(7번)');
const px = [...JS.matchAll(/font-size:(\d+(?:\.\d+)?)px/g)].map(m => +m[1]).filter(v => v < 13);
is(px.length === 0, '글씨 13px 밑이 없다' + (px.length ? ' (' + px.join(', ') + ')' : ''));
is(!/tnum|font-variant-numeric/.test(JS), 'tnum 을 켜지 않는다(4-1번 — 인쇄에서 숫자가 안 읽힘)');

if (bad) { console.log('\n✗ 교재 네 권 — ' + bad + '곳'); process.exit(1); }
console.log('\n✓ 교재 네 권 — 다 맞습니다');
