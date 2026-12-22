#!/usr/bin/env node
/* 판 X1127 — 보험의 핵심 · 보험과 보장자산 한 장 비교 (사장님 말씀 2026-12-22)
   「80세까지 보장받을수 있을까요? 와닿지가 않아. 보험의 핵심을 전달해줘 — 보험은 아프게 되었을떄, 제대로 된 보장부터,
    -> 노후까지 어떻게 지킬수있는 "자산" 인지 · 보험과 보장자산의 차이를 한장으로 비교해」
   브라우저 없이 몇 초 — 보장분석 상담자료(메인 상담자료.html)의 세 장을 잰다.
     [1] s11 — 핵심 한 문장(나를 지키는 것이 아니라, 내 가족을 힘들지 않게 하는 자산) + 세 칸(아플 때 · 쉬는 동안 · 나이 들어서) · 출처 없는 숫자가 되살아나지 않나(1번)
     [2] s12 — 「그냥 든 보험 ↔ 보장자산」 비교 줄이 여섯 이상이고 칸이 비지 않나 · 끝줄이 고객에게 묻나
     [3] s10 — 고객 화면 머리글에 AI 상표가 서지 않나 (「AI 점검보다는 우리의 분석은 왜 다른가」)
     [4] 대본(화법) — s11 · s12 에 숫자를 지어 말하지 않는다 · 심사 · 약관 문구 */
const fs = require('fs'), path = require('path');
const F = path.join(__dirname, '..', 'app', '상담자료', '메인 상담자료.html');
const s = fs.readFileSync(F, 'utf8');
let bad = 0; const ok = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) bad++; };
const slide = id => { const a = s.indexOf('<div class="slide" id="' + id + '">'); if (a < 0) return ''; const re = /<div class="slide[" ][^>]*\bid="s\w+"/g; re.lastIndex = a + 10; const m = re.exec(s); return s.slice(a, m ? m.index : undefined); };   /* slide-bg · slide-content 에 걸리지 않게 — 다음 장(id 가 있는 .slide)에서 끊는다 */
const txt = h => h.replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

console.log('\n[1] s11 — 보험의 핵심');
const s11 = slide('s11'), t11 = txt(s11);
ok(/나를 지키는 것이 아니라/.test(t11) && /가족을 힘들지 않게 하는 자산/.test(t11), '핵심 한 문장 — 「나를 지키는 것이 아니라, 내 가족을 힘들지 않게 하는 자산」 (사장님 말씀 2026-12-22)');
const pk = (s11.match(/class="pk"/g) || []).length;
ok(pk === 3 && /아플 때/.test(t11) && /쉬는 동안/.test(t11) && /나이 들어서/.test(t11) && (t11.match(/가족|아이|자식/g) || []).length >= 4, '세 칸 — 아플 때 · 쉬는 동안 · 나이 들어서, 칸마다 가족 이야기 (' + pk + ')');
ok(!/80세까지 지켜/.test(t11), '「80세까지 지켜드릴 수 있을까요」 가 되살아나지 않는다');
const junk = ['70%', '×1.4', '9,000만', '35만원', '보험료 폭탄'].filter(x => t11.indexOf(x) >= 0);
ok(junk.length === 0, '출처 없는 숫자가 없다' + (junk.length ? ' — ' + junk.join(', ') : ''));

console.log('\n[2] s12 — 보험과 보장자산 한 장');
const s12 = slide('s12'), t12 = txt(s12);
const rows = s12.split('class="pa-row').slice(1).map(r => { const g = k => { const m = r.match(new RegExp('class="' + k + '"[^>]*>([\\s\\S]*?)</div>')); return m ? txt(m[1]).trim() : ''; }; return [g('pa-k'), g('pa-l'), g('pa-r')]; });
ok(rows.length >= 6, '비교 줄 ' + rows.length + '개 (여섯 이상)');
ok(rows.length > 0 && rows.every(r => r[0] && r[1] && r[2]), '줄마다 세 칸(무엇 · 그냥 든 보험 · 보장자산)이 비지 않는다');
ok(/보장자산/.test(t12) && /그냥 든 보험/.test(t12), '머리 두 칸 — 그냥 든 보험 · 설계된 보장자산');
ok(['아플 때', '일하는 동안', '노후에'].every(k => rows.some(r => r[0] === k)), '사장님 말씀의 세 때(아플 때 · 일하는 동안 · 노후에)가 다 줄로 선다');
ok(/class="pa-say[^"]*"[^>]*>[^<]*[\s\S]*?\?<\/div>/.test(s12) && /노후까지 남는 자산/.test(t12), '끝줄 — 「노후까지 남는 자산」 · 고객에게 묻는다');
ok(!/\d+(\.\d+)?\s*%/.test(t12), '퍼센트를 지어 적지 않는다');

console.log('\n[3] s10 — 머리글');
const s10 = slide('s10');
const h10 = (s10.match(/<div class="slide-title">[\s\S]*?<\/div>\s*<div class="slide-sub"[^>]*>[\s\S]*?<\/div>/) || [''])[0];
ok(h10 && !/Gemini|AI/.test(txt(h10)), '고객 화면 머리글에 AI 상표가 없다 — ' + txt(h10).trim().slice(0, 40));

console.log('\n[4] 대본');
const note = id => { const m = s.match(new RegExp('\\n\\s*' + id + ': \\[\\d+, \'([\\s\\S]*?)\'\\],?\\n')); return m ? m[1] : ''; };
const n11 = note('s11'), n12 = note('s12');
ok(n11.length > 140 && /가족을 힘들지 않게 하는 자산/.test(n11) && /\?/.test(n11) && /심사/.test(n11), 's11 대본 — 핵심 문장 · 묻는 말 · 심사 · 약관');
ok(n12.length > 140 && /\?/.test(n12) && /심사/.test(n12), 's12 대본 — 묻는 말 · 심사 · 약관');
ok(!/\d+\s*%/.test(n11 + n12), '대본에도 퍼센트를 지어 말하지 않는다');

console.log('\n' + '─'.repeat(30));
console.log(bad ? '✗ 보험의 핵심 · 보장자산 한 장 — ' + bad + '가지 어긋납니다' : '✓ 보험의 핵심 · 보장자산 한 장 (판 X1127)');
process.exit(bad ? 1 : 0);
