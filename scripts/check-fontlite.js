/* ═════════════════════════════════════════════════════════════════════
 * check-fontlite.js — 🪶 글꼴을 통째로 받지 않는다 · 부르는 이름과 싣는 판이 맞는가
 *
 * 왜 있나
 *   고객 앞에서 홈이 뜨는 데 5.1초가 걸렸고, 그 절반 넘는 무게가 글꼴이었습니다.
 *   굵기마다 글꼴 한 벌을 통째로(760~782KB × 여섯) 받고 있었습니다.
 *   쓰는 글자만 받게 바꾸니 같은 화면이 2.9초에 섰습니다 — 글자는 한 픽셀도 안 바뀝니다.
 *
 * ★ 2026-12-25 에 제가 여기서 한 번 데었습니다
 *   `variable/pretendardvariable-dynamic-subset.css` 는 가장 가볍지만(820KB) 글꼴 이름을
 *   **`'Pretendard Variable'`** 로 적습니다. 앱이 `font-family:'Pretendard'` 를 부르면
 *   **그 글꼴이 안 실립니다.** 그런데 사진을 견줘도 안 보입니다 — 이 컨테이너에 한글
 *   글꼴이 없어 전·후가 똑같이 대체 글꼴로 서기 때문입니다. 그래서 이 자는 사진이 아니라
 *   **「부르는 이름을 그 판이 적어 주는가」** 를 봅니다. 그것이 진짜 지키려는 것입니다 (8번).
 *
 * 무엇을 보나 — 네 마디
 *   [1] 통째 판(static/pretendard.css)을 부르는 자리가 app/ 어디에도 없다
 *   [2] 한 파일 안에서 글꼴을 부르는 자리는 다 같은 판이다 (인쇄 창까지 · 5번)
 *   [3] ★ 그 판이 적어 주는 이름을 파일이 실제로 부른다
 *   [4] 쓰는 굵기가 Pretendard Variable 이 덮는 45~920 안이다
 *
 * 돌리기 : node scripts/check-fontlite.js
 * ═════════════════════════════════════════════════════════════════════ */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let bad = 0;
const is = (ok, m, info) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m + (ok || !info ? '' : ' ← ' + info)); if (!ok) bad++; };

/* 어느 판이 어느 이름을 적어 주는가 — 한 곳에만 적습니다 (5번) */
const DECLARES = [
  [/variable\/pretendardvariable[a-z-]*\.css/i, 'Pretendard Variable'],
  [/static\/pretendard-dynamic-subset\.css/i,   'Pretendard'],
  [/static\/pretendard\.css/i,                  'Pretendard'],
];

/* app/ 안의 모든 html 을 모읍니다 */
function walk(d, out) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.html?$/i.test(e.name)) out.push(p);
  }
  return out;
}
const HTML = walk(path.join(ROOT, 'app'), []);
const rel = p => path.relative(ROOT, p);

/* 주석·판 안내글은 뺍니다 — 거기 적힌 주소는 지난 자취입니다 */
const live = s => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/<!--[\s\S]*?-->/g, '');
const RE_CSS = /https?:\/\/cdn\.jsdelivr\.net\/(?:gh\/orioncactus\/|npm\/)pretendard@[^"'\s>)]*\.css/gi;

console.log('[1] 글꼴을 통째로 받지 않는다');
const heavy = [];
for (const p of HTML) {
  const n = (live(fs.readFileSync(p, 'utf8')).match(/pretendard@[^"'\s>)]*\/static\/pretendard\.css/gi) || []).length;
  if (n) heavy.push(rel(p) + ' ' + n + '곳');
}
is(heavy.length === 0, '  통째 판(static/pretendard.css)을 부르는 자리가 없다', heavy.join(' · '));

console.log('[2] 한 파일 안에서는 같은 판을 부른다 (인쇄 창까지 · 5번)');
const mixed = [], loads = new Map();
for (const p of HTML) {
  const u = [...new Set(live(fs.readFileSync(p, 'utf8')).match(RE_CSS) || [])];
  if (!u.length) continue;
  loads.set(p, u);
  if (u.length > 1) mixed.push(rel(p) + ' → ' + u.length + '가지');
}
is(mixed.length === 0, '  글꼴을 부르는 자리가 여러 곳이어도 다 같은 판이다', mixed.join(' · '));
is(loads.size > 0, '  글꼴을 부르는 파일이 있다 (' + loads.size + '개)');

console.log('[3] ★ 그 판이 적어 주는 이름을 실제로 부른다');
const wrong = [];
for (const [p, urls] of loads) {
  const src = fs.readFileSync(p, 'utf8');
  /* 그 파일이 싣는 판들이 적어 주는 이름 */
  const given = new Set();
  for (const u of urls) for (const [re, fam] of DECLARES) if (re.test(u)) { given.add(fam); break; }
  if (!given.size) continue;                                    /* 모르는 판은 넘어갑니다 (8번) */
  /* 그 파일이 부르는 글꼴 이름 — font-family 와 font: 줄임꼴 둘 다 */
  const asks = new Set();
  /* ★ 주소 안의 'pretendard' 는 이름이 아닙니다 — 먼저 지웁니다 */
  const noUrl = src.replace(RE_CSS, '');
  /* font-family · font 줄임꼴 · --xxx-font 같은 변수 정의, 따옴표 안쪽까지 그대로 읽습니다 */
  for (const m of noUrl.match(/(?:font-family|font|--[\w-]*(?:font|ko|en|f)\b[\w-]*)\s*:\s*([^;}{]{0,240})/gi) || [])
    for (const nm of (m.split(':').slice(1).join(':') || '').split(','))
      asks.add(nm.replace(/['"]/g, '').trim());
  const ok = [...given].some(f => asks.has(f));
  if (!ok) wrong.push(rel(p) + ' — 싣는 판은 「' + [...given].join(',') + '」 인데 부르는 이름에 없습니다');
}
is(wrong.length === 0, '  싣는 판이 적어 주는 이름을 그 파일이 부른다', wrong.join(' · '));

console.log('[4] 쓰는 굵기가 45~920 안이다');
const over = [];
for (const [p] of loads) {
  const ws = [...new Set((fs.readFileSync(p, 'utf8').match(/font-weight:\s*[0-9]{3}/g) || []).map(s => +s.replace(/\D/g, '')))];
  const o = ws.filter(w => w < 45 || w > 920);
  if (o.length) over.push(rel(p) + ' ' + o.join(','));
}
is(over.length === 0, '  Pretendard Variable 이 덮는 굵기만 쓴다', over.join(' · '));

console.log(bad ? '\ncheck-fontlite: ' + bad + '개 틀림' : '\ncheck-fontlite: 다 맞음');
process.exit(bad ? 1 : 0);
