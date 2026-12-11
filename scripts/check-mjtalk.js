/* 🧑‍🤝‍🧑 돈의 길 합본 — 민수와 준호, 사람 같은 말투로 (판 X817)
   사장님 말씀 2026-12-11 「돈의길 합친것은, 원본에서 감동 있었던 부분이 많이 빠져서 두 사람의 인생을 비교한것에서 사람 같은 말투로 바꿨으면」.
   몸: app/재무설계/돈의전문가_한세트합본.html 의 PPS 표 mj0 ~ mj6 (Ⓑ 민수와 준호 — 같은 월급, 다른 자리)

   ── 보는 것 (브라우저 없음 · 몇 초) ───────────────────────────
     [1] 일곱 장이 그 순서로 선다 — mk("mj0") … mk("mj6") · 빠진 장 0
     [2] 화면 글은 해요체 — 제목 · 화면 글에 「~습니다 · ~했다 · ~였다」 같은 딱딱한 끝맺음 0
     [3] 대본은 사람처럼 — 장마다 설계사가 묻는 말(?) 하나 이상 · 쉬어 가는 지문 · 첫 장에서 「가상 인물」 을 밝힌다
         · 고객을 민수로 몰지 않는다(「민수 같으세요」 「민수처럼」 「잘못하셨」 0)
     [4] 감동이 남았나 — 이야기의 장면(점심 · 백지 한 장 · 좋은 아빠 · 같은 해 · 마처세대 · 멈춘 월급 · 오늘부터 그리면) 이 다 있다
     [5] 숫자는 그대로 — 350만 · 마흔셋 · 120만 · 월 30만 · 보험 7개 · 5,000만 · 2년 · 기사 둘의 출처 · 지어낸 숫자 0
     [6] 세금은 조건부 — 퇴직소득세를 말하는 자리에 「요건 충족 시」
   되돌려 볼 때: MJ_FILE 로 다른 파일을 물립니다 */
const fs = require('fs');
const FILE = process.env.MJ_FILE || 'app/재무설계/돈의전문가_한세트합본.html';
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const s = fs.existsSync(FILE) ? fs.readFileSync(FILE, 'utf8') : '';
const i = s.indexOf('var PPS='), j = s.indexOf('\n', i);
let P = {}; try { P = JSON.parse(s.slice(i + 8, j).replace(/;\s*$/, '')); } catch (e) {}
const K = ['mj0', 'mj1', 'mj2', 'mj3', 'mj4', 'mj5', 'mj6'];
const txt = h => (h || '').replace(/@@IMG:[^@]+@@/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const screen = k => P[k] ? (P[k].title + ' ' + txt(P[k].body)) : '';
const notes = k => P[k] && P[k].notes ? P[k].notes : [];
const said = k => notes(k).filter(n => n.w === '설계사').map(n => n.t);

console.log('[1] 일곱 장');
is(K.every(k => P[k]), 'PPS 에 mj0 ~ mj6 이 다 있다');
const at = K.map(k => s.indexOf('out.push(mk("' + k + '"'));
is(at.every(x => x > 0) && at.every((x, n) => !n || x > at[n - 1]), '합본에 그 순서로 선다');

console.log('[2] 화면 글은 해요체');
/* 기사 제목 · 출처 괄호는 빼고 봅니다 */
const STIFF = /(습니다|합니다|했다|였다|깼다|냈다|넜다|댔다|렸다|않았다|쓴다|나눈다|지켜짐)(?=[\s.,!?·—」』"”)]|$)/;
const stiff = K.filter(k => STIFF.test(screen(k).replace(/\([^)]*\d{4}\.\d+\)/g, '')));
is(!stiff.length, '딱딱한 끝맺음 0' + (stiff.length ? ' — 남은 장: ' + stiff.join(' · ') : ''));

console.log('[3] 대본은 사람처럼');
const noQ = K.filter(k => !said(k).some(t => /\?/.test(t)));
is(!noQ.length, '장마다 설계사가 묻는 말이 하나 이상' + (noQ.length ? ' — 없음: ' + noQ.join(' · ') : ''));
is(notes('mj6').some(n => n.w === '지문' && /멈추|기다린/.test(n.t)), '마지막 장에서 말을 멈추고 기다린다(지문)');
is(said('mj0').some(t => /가상|교육용/.test(t)), '첫 장에서 교육용 가상 인물이라고 밝힌다');
const push = K.filter(k => said(k).some(t => /민수 같으|민수처럼|딱 민수|잘못하셨|틀리셨/.test(t)));
is(!push.length, '고객을 민수로 몰지 않는다' + (push.length ? ' — ' + push.join(' · ') : ''));
is(said('mj6').some(t => /민수 씨가 뭘 잘못한 게 아니/.test(t)), '민수를 「틀린 사람」 으로 두지 않는다(그래프 장)');

console.log('[4] 감동이 남았나');
const all = K.map(k => screen(k) + ' ' + notes(k).map(n => n.t).join(' ')).join(' ');
const BEAT = ['점심도 같이', '백지 한 장', '꿈 세 개', '좋은 아빠', '같은 해', '마처세대', '멈춘 월급', '누구라도 어려워요', '오늘부터 그리면'];
const lost = BEAT.filter(b => all.indexOf(b) < 0);
is(!lost.length, '이야기 장면 ' + BEAT.length + '개가 다 있다' + (lost.length ? ' — 빠짐: ' + lost.join(' · ') : ''));

console.log('[5] 숫자는 그대로');
const NUM = [['mj0', '350만'], ['mj0', '마흔셋'], ['mj0', '120만'], ['mj4', '월 30만'], ['mj4', '보험 7개'], ['mj4', '5,000만'], ['mj4', '2년'], ['mj5', '2년'],
  ['mj3', '경기일보 2024.6'], ['mj5', '쿠키뉴스 2025.8'], ['mj5', '4명 중 1명']];
const miss = NUM.filter(([k, n]) => screen(k).indexOf(n) < 0);
is(!miss.length, '화면 숫자 · 출처가 그대로' + (miss.length ? ' — 없음: ' + miss.map(x => x.join(':')).join(' · ') : ''));
/* 이야기에 원래 없는 돈 숫자가 새로 생기지 않았나 — 만원 단위 숫자는 이 목록 안에서만 */
const OK_MAN = ['350', '120', '30', '5,000'];
const money = (all.match(/[\d,]+\s?만/g) || []).map(x => x.replace(/\s?만$/, '')).filter(x => OK_MAN.indexOf(x) < 0);
is(!money.length, '지어낸 금액 0' + (money.length ? ' — ' + money.join(' · ') : ''));

console.log('[6] 세금은 조건부');
const taxK = K.filter(k => /퇴직소득세/.test(screen(k)));
is(taxK.length > 0 && taxK.every(k => /요건 충족 시/.test(screen(k))), '화면에 퇴직소득세를 말하면 「요건 충족 시」');
is(K.every(k => !said(k).some(t => /퇴직소득세/.test(t)) || said(k).some(t => /요건/.test(t))), '대본에서도 퇴직소득세는 요건과 함께');

console.log(bad ? '\n✗ ' + bad + '곳 어긋남' : '\n✓ 민수와 준호 — 사람 같은 말투 · 감동 장면 · 숫자 그대로');
process.exit(bad ? 1 : 0);
