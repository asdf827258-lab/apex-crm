/* check-finnov — 재무설계 계산기는 11월 말 판 그대로 (판 X852)

   사장님 말씀 (2026-12-12) 「11월달로 가봐」 → 카드 「11월 계산기가 이 화면 맞나요?」 에서 「맞아, 이 모양으로」
   → 「근데 안에 있는 내용은 다 바껴져있는데?」 → 카드 「계산기 안 내용까지 11월 판으로 통째로 돌릴까요?」 에서 「통째로 11월 판」.

   이 자가 지키는 것 — <b>12월 계산기가 조용히 되살아나지 않는다.</b>
     대장에서 12월 계산기 말씀들(X670 · X701 · X704 · X706 · X815 …)을 「보류」 로 돌린 까닭이 이 결정입니다.
     그 보류가 아직 참인지를 이 자가 잽니다 — 누가 12월 판을 다시 붙이면 여기서 웁니다.

   재는 것 (눈에 보이는 결과에 가깝게 — 메뉴 칸이 무엇으로 서는가 · 8번)
     [1] 위 가로 메뉴 칸(top-tab-grid)에 11월의 열세 칸(▶️ 발표 덱 포함)이 그 차례로 선다 — 보험 대시보드 포함
     [2] 12월에 덧입힌 것이 없다 — STEP 묶음(FIN_STEPS) · 토스 옷(finToss · pb-toss) · 쉬운 상담(ezOpen) · 10장(finShow)
     [3] 발표 덱도 11월처럼 계산기 안에 있다 — 메뉴 칸 · 머리줄 단추 · 함께 점검 끝 장
         (한때 본체로 옮겼다가 사장님 말씀 「발표덱을 본체 … 왜 옮겼어? 우선 복원해봐」 로 되돌림 · 눈에 보이나는 check-fdeck 이 봄)
     [4] 본체가 계산기를 부르는 쪽지(apexFinDeck · apexFinReady)는 계산기에 그대로 있다 — 본체 📽 발표 자료 칸이 그 길로 엽니다
   ★ 되돌려 보았습니다 (8번) — 판 X852 바로 전 finance.html(12월 판)을 넣으면 [1] · [2] 가 웁니다.
   ⚠ 브라우저 없이 몇 초. 바깥을 안 부릅니다. */
const fs = require('fs'), path = require('path');
const F = process.argv[2] || path.join(__dirname, '..', 'app', 'finance.html');
const S = fs.readFileSync(F, 'utf8');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };

console.log('[1] 위 가로 메뉴 칸 — 세 단계 아홉 칸 (판 X975)');
const g = S.search(/<div class="top-tab-grid[ "]/);   /* 판 X975 — 세 단계 묶음은 class="top-tab-grid mm" */
const grid = g >= 0 ? S.slice(g, S.indexOf('</div>\n  </div>', g)) : '';
const tabs = (grid.match(/<button class="report-tab[^"]*" onclick="([^"]+)"/g) || [])
  .map(b => { const m = /switchTab\('(\w+)'/.exec(b); return m ? m[1] : (/goConsult/.test(b) ? 'consult' : /apexPickTrack/.test(b) ? 'deck' : '?'); });
/* 판 X962 — 사장님 말씀 (2026-12-16) 「연금시뮬레이션은 빼도 될거 같아, 발표덱으로 하나로 만들거라서」 → 연금 칸만 빠지고
   열두 칸. 연금은 메뉴 위 「컨 설 팅」 칸의 연금 발표덱 단추가 엽니다(check-cslbox). */
/* 판 X975 — 사장님 말씀 (2026-12-16) 「컨설팅 밑에 작은 메뉴들 이걸 효율적으로 활용 & 고객이 이해를 하고 싶어」 → 카드 「시안 그대로」:
   세 단계(지금 우리 집 → 목표별 준비 → 오늘 정리) 아홉 칸. 투자 두 칸은 한 칸(같은 화면), 상담 가이드는 머리줄 「상담가이드 보기」,
   발표 덱 칸은 위 「컨 설 팅」 칸과 같아서 뺌. */
const WANT = ['dashboard', 'cashflow', 'factcheck', 'insurance', 'invest', 'realestate', 'edufund', 'inherit', 'total'];
is(g >= 0, '위 가로 메뉴 칸(top-tab-grid)이 있다');
is(tabs.join(',') === WANT.join(','), '칸 차례 = 11월 판 — ' + tabs.join(','));
is(/id="tab-insurance"/.test(S), '🛡️ 보험 대시보드 화면이 11월처럼 다시 선다');

console.log('[2] 12월에 덧입힌 것이 없다');
for (const [re, nm] of [[/FIN_STEPS|finStepsBuild|fst-grp/, 'STEP 묶음 메뉴'], [/id="finToss|finTossTheme|class="[^"]*\bpb-toss\b/, '토스 옷'],
                        [/function ezOpen|EZ_URL/, '쉬운 상담'], [/function finShow\b/, '재무설계 10장']])
  is(!re.test(S), nm + ' 없음');

console.log('[3] 발표 덱도 11월처럼 계산기 안에 있다');
/* 판 X975 — 머리줄 단추 · 메뉴 칸 대신 「컨 설 팅」 칸(판 X962)이 덱 다섯으로 바로 갑니다 · 눈에 보이나는 check-cslbox 가 봅니다 */
is(/id="cslBox"/.test(S) && (S.match(/class="csl-go"[^>]*onclick="apexPresent\('[wdtec]'\)"/g) || []).length === 5, '메뉴 위 「컨 설 팅」 칸 — 발표 덱 다섯 단추');
is(!/id="dkmBtn"/.test(S) && !/report-tab"[^>]*onclick="apexPickTrack\(\)/.test(S), '같은 곳으로 가는 단추가 겹치지 않는다(머리줄 · 메뉴 칸 발표 덱 없음)');
is(/wk-door-deck/.test(S), '함께 점검 끝 장 「발표 덱으로 이어 보기」');

console.log('[4] 본체 오늘 화면이 부르는 길도 그대로');
is(/d\.type==='apexFinDeck'/.test(S) && /function apexPresent\(/.test(S), 'apexFinDeck 쪽지 → apexPresent');
is(/type:'apexFinReady'/.test(S), '계산기가 「준비됐다」(apexFinReady)를 알린다');

console.log(bad ? `\n✗ ${bad}가지 — 계산기가 11월 판에서 벗어났습니다` : '\n✓ check-finnov — 계산기는 11월 말 판 그대로');
process.exit(bad ? 1 : 0);
