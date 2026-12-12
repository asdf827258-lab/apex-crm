#!/usr/bin/env node
/* ══════════════════════════════════════════════════════════════════
   check-plandoc — 자료 재구성 계획(docs/자료_재구성_계획.md)이 자료를 하나도 빠뜨리지 않았나 (판 X659)
   사장님 말씀 2026-12-01 「상담자료 이외 다른 자료도 전부 재구성하고 활용할건데 이건 어떻게
   활용할지 계획 짜보고, 전체적으로 다시 짜보자」

   보는 것
     [1] 상담 자료 갈래(상담자료/ · 재무설계/ · kijun-*)의 HTML 하나하나가 계획의 3장 표에 이름으로 적혀 있나
         (다른 갈래 화면은 알려만 줍니다 — 남의 갈래에 빨간불을 켜지 않습니다)
         — 새 자료를 만들고 계획에 안 넣으면 그 자료는 어디에 쓰는지 아무도 모릅니다
     [2] 계획에 적힌 자료 이름이 <b>정말 있나</b> (없는 이름은 거짓 안심 · 8번)
     [3] 다섯 장 틀 · 다섯 단계 · 고르실 것 세 가지가 서 있나 · 단계마다 재는 자를 적었나
   ⚠ 계획은 「바뀌는 것이 정상」 인 글입니다. 이 자는 <b>빠진 것</b>만 잡습니다 — 내용을 판정하지 않습니다.
   ══════════════════════════════════════════════════════════════════ */
const fs = require('fs'), path = require('path');
const ROOT = process.cwd(), APP = path.join(ROOT, 'app'), DOC = path.join(ROOT, 'docs', '자료_재구성_계획.md');
const bad = []; const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad.push(m); };
if (!fs.existsSync(DOC)) { console.error('✗ 계획 파일이 없습니다: ' + DOC); process.exit(1); }
const d = fs.readFileSync(DOC, 'utf8');
function walk(dir, out){ for (const n of fs.readdirSync(dir)) { const p = path.join(dir, n), st = fs.statSync(p);
  if (st.isDirectory()) { if (n === 'guide' || n.startsWith('.')) continue; walk(p, out); } else if (n.endsWith('.html')) out.push(path.relative(APP, p).split(path.sep).join('/')); } return out; }
const files = walk(APP, []);
console.log('[1] 자료 ' + files.length + '개가 계획에 다 있나');
is(files.length >= 50, `app/ 의 HTML ${files.length}개를 찾았다 (0개면 이 자가 아무것도 못 보는 것입니다)`);
/* 반드시 계획에 있어야 하는 것은 <b>상담 자료 갈래</b>(상담자료/ · 재무설계/ · 보험의 기준 낱장)뿐입니다.
   다른 갈래(블로그 · 팀 화면 …)가 새 화면을 만들 때 이 계획 때문에 빨간불이 켜지면 헛것입니다(8번 · 11번) — 그것들은 알려만 줍니다 */
const MUST = f => /^(상담자료|재무설계)\//.test(f) || /^kijun-/.test(f);
const miss = files.filter(f => MUST(f) && !d.includes('`' + f + '`'));
is(miss.length === 0, '상담 자료 갈래에서 계획에 빠진 자료' + (miss.length ? ' — ' + miss.join(', ') : ' 없음'));
const info = files.filter(f => !MUST(f) && !d.includes('`' + f + '`'));
if (info.length) console.log('  · (알림) 다른 갈래 화면 중 계획에 없는 것 — ' + info.join(', '));
console.log('[2] 계획에 적힌 이름이 정말 있나');
const named = [...d.matchAll(/`([^`\s][^`]*?\.(html|js))`/g)].map(m => m[1]).filter(n => !/^check-|scripts\//.test(n));
const ghost = [...new Set(named)].filter(n => !fs.existsSync(path.join(APP, n)) && !fs.existsSync(path.join(ROOT, n)));
is(ghost.length === 0, '없는 자료 이름' + (ghost.length ? ' — ' + ghost.join(', ') : ' 없음'));
console.log('[3] 틀 · 단계 · 고르실 것');
is(/고객이 하는 말[^\n]*숫자로 보는 현실[^\n]*원리 한 장[^\n]*고객님 숫자로[^\n]*해답/.test(d), '다섯 장 틀이 적혀 있다');
const steps = [...d.matchAll(/^\| \*\*([1-5])\*\* \|[^\n]*\| (check-[a-z]+[^|]*)\|$/gm)];
is(steps.length === 5, `만드는 순서 다섯 단계에 재는 자가 적혀 있다 — ${steps.length}단계`);
is(/## 7\. 사장님이 고르실 것/.test(d) && /\*\*A\. /.test(d) && /\*\*B\. /.test(d) && /\*\*C\. /.test(d), '고르실 것 — 어디부터(A · B · C)가 있다');
if (bad.length) { console.error(`\n✗ check-plandoc — 고칠 자리 ${bad.length}곳`); process.exit(1); }
console.log(`\n✓ check-plandoc — 자료 ${files.length}개가 모두 계획의 행선지 표에 있습니다`);
