/* 🟣 check-finsig — 재무설계 계산기가 시그널 옷 한 벌을 입나 (판 X1016)

   사장님 말씀 (2026-12-16) 「재무설계계산기도 테마 글씨체 만들어서 해주고, 어떻게 하면 효과적으로 할수 있을지 분석먼저」
   → 카드 「계산기 새 옷을 어느 쪽으로 입힐까요?」 에서 「A · 시그널 보라 (발표덱과 같게)」.

   이 자가 지키는 것 — <b>화면마다 색·글씨가 따로 놀지 않는다.</b>
     2026-12-12 토스 옷이 「더 엉망」 이던 까닭은 대표색만 바꿨기 때문입니다 — 표에서 색을 가져오는 자리가
     1,614곳, 손으로 박은 자리가 1,845곳이라 절반만 바뀌었습니다(248가지 색). 이번 판은 박힌 색까지 표로
     옮겼고, 이 자는 <b>표 밖의 색이 다시 들어오면</b> 웁니다.

   재는 것 (브라우저 없음 · 몇 초)
     [1] 옷 블록 finSigCss 가 하나 있고, 문서의 마지막 <style> 이다 — 앞의 묶음 열세 곳보다 뒤에 와야 이깁니다
     [2] 색 — finance.html 에 적힌 #RRGGBB 는 <b>옷 블록 :root 의 --sg-* 값</b>(표 한 곳 · 5번)과
         그 연한 칸 넷 · 흰색 뿐이다. 「계열색」 이라 적힌 줄(그래프 조각마다 달라야 하는 자리)만 예외.
     [3] 글씨 — Inter 를 안 부른다 · --font 는 Pretendard 로 시작 · 굵기는 600 · 850 · 900 · 950 이 없다(셋만: 400/500 · 700 · 800)
     [4] 배치는 그대로 — 옷 블록이 .sidebar · .top-tab-grid 를 숨기거나 자리를 옮기지 않는다(display:none · position:fixed 없음)
   ★ 되돌려 보았습니다 (8번) — 판 X1016 전 finance.html 을 넣으면 [1] · [2] · [3] 이 웁니다.
     옷 블록 뒤에 #1A56DB 한 자리를 다시 박아 넣으면 [2] 가 웁니다.
   ⚠ 글 · 바탕 대비는 화면을 띄워야 재므로 여기서 안 봅니다. rgba(…) 그림자 · 겹침도 안 셉니다. */
const fs = require('fs'), path = require('path');
const F = process.argv[2] || path.join(__dirname, '..', 'app', 'finance.html');
const S = fs.readFileSync(F, 'utf8');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };

console.log('[1] 옷 블록 한 곳 · 맨 뒤');
const at = S.indexOf('<style id="finSigCss">');
is(at >= 0 && S.indexOf('<style id="finSigCss">', at + 1) < 0, '옷 블록(finSigCss)이 하나 있다');
const lastStyle = S.lastIndexOf('\n<style');
is(at >= 0 && lastStyle === at - 1, '옷 블록이 문서의 마지막 <style> 이다');
const blk = at >= 0 ? S.slice(at, S.indexOf('</style>', at)) : '';

console.log('[2] 색 — 표 밖의 색이 없나');
const root = (/:root\{([\s\S]*?)\}/.exec(blk) || [])[1] || '';
const table = new Set([...root.matchAll(/--sg-[a-z-]+:(#[0-9a-fA-F]{6})/g)].map(m => m[1].toUpperCase()));
is(table.size >= 12, '옷 블록 :root 에 색 표(--sg-*)가 있다 — ' + table.size + '가지');
/* 뜻 색 넷의 연한 칸 · 흰색 — 쪽지(머리글)에 적힌 값과 같습니다 */
['#FDECEC', '#FFF4E5', '#E7F6F0', '#EAF3FF', '#FFFFFF', '#F7F5FF', '#F7F8FA', '#D5D8DE'].forEach(c => table.add(c));
const out = {};
S.split('\n').forEach((L, i) => {
  if (/계열색/.test(L)) return;
  for (const m of L.matchAll(/#[0-9a-fA-F]{6}\b/g)) { const c = m[0].toUpperCase(); if (!table.has(c)) (out[c] = out[c] || []).push(i + 1); }
});
const keys = Object.keys(out);
is(keys.length === 0, keys.length ? '표 밖의 색 ' + keys.length + '가지 — ' + keys.slice(0, 8).map(c => c + '(' + out[c].slice(0, 3).join(',') + '줄)').join(' · ') : '박힌 색이 모두 표 안에 있다');
const all = new Set((S.match(/#[0-9a-fA-F]{6}\b/g) || []).map(c => c.toUpperCase()));
is(all.size <= 24, '쓰는 색이 ' + all.size + '가지다 (24 이하)');

console.log('[3] 글씨 — Pretendard 한 가지 · 굵기 셋');
is(!/fonts\.googleapis\.com\/css2\?family=Inter/.test(S), 'Inter 를 부르지 않는다');
is(/--font:\s*'Pretendard'/.test(blk), '옷 블록의 --font 가 Pretendard 로 시작한다');
const w = (S.match(/font-weight:\s*(600|850|900|950)\b/g) || []);
is(w.length === 0, w.length ? '굵기 600·850·900·950 이 ' + w.length + '곳 남았다' : '굵기는 셋(400/500 · 700 · 800)뿐이다');

console.log('[4] 배치는 그대로 — 옷만 바꾼다');
const lay = [...blk.matchAll(/([^{}]*(?:\.sidebar|\.top-tab-grid|\.report-tab)[^{}]*)\{([^}]*)\}/g)].filter(m => /display:\s*none|position:\s*fixed/.test(m[2]));
is(lay.length === 0, lay.length ? '옷 블록이 배치를 건드린다 — ' + lay[0][1].trim() : '옷 블록이 입력 기둥 · 가로 탭을 숨기거나 옮기지 않는다');

console.log(bad ? '✗ ' + bad + '가지 빨간불 — 계산기 옷이 다시 따로 놉니다' : '✓ 계산기가 시그널 옷 한 벌을 입습니다');
process.exit(bad ? 1 : 0);
