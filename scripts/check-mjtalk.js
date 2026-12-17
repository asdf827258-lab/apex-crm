/* 🧑‍🤝‍🧑 돈의 길 합본 — 민수와 준호, 사람 같은 말투로 (판 X835 · 처음 X817 → X819 → X828 로 적었다가 다른 갈래와 겹쳐 세 번 밀었습니다) · 원본 장면 여섯 · 한 걸음씩 (판 X836)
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
     ── 원본(돈의 길 최종 70장 · 2026-11-16 · 사장님이 올리신 PPT)에서 되살린 장면 · 한 걸음씩 (같은 날 두 번째 말씀) ──
     「백지위에 선을 그려서 10년뒤 15년뒤 질문을 한뒤 걱정을 꺼내놓고 해결할수 있도록 애니메이션을 만들어 질문들과 한장에」
     「부모님 노후부족 + 병 -> 나의 지갑에서 반대로 내가 부모님의 나이가 된다면??」 「어머님 보험도 함께」
     [7] 여섯 장(MJX.L 백지 · P 부모님 · N 첫 국민연금 · H 병원 침대 · B 벤치 · W 편지)이 이야기 순서 그 자리에 선다
     [8] 한 걸음씩 — 엔진의 다음 ▶ · → 이 걸음을 먼저 열고, 숨김은 .stp.arm 일 때만(인쇄 · 되돌아온 장은 다 보임) · 걸음 수 = data-n
     [9] 그 여섯 장도 해요체 · 묻는 말 · 장면(10년 뒤 · 15년 뒤 · 걱정 · 반대로 · 어머님 · 제주 한 달 · 미안하다 · 노을 · 편지) · 어머님 칸은 「심사 결과에 따릅니다」 · 지어낸 금액 0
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

console.log('[7] 원본에서 되살린 여섯 장');
/* MJX 묶음을 그대로 돌려 장 여섯을 꺼냅니다 (화면 · 대본을 따로 읽으려고) */
const a0 = s.indexOf('var MJX=(function(){'), a1 = s.indexOf('})();', a0);
let X = {};
try { X = require('vm').runInNewContext(s.slice(a0, a1 + 5) + ';MJX', { window: { CHR: {} } }) || {}; } catch (e) { console.log('    (MJX 를 못 돌림: ' + e.message + ')'); }
const XK = ['L', 'P', 'N', 'H', 'B', 'W'];
is(XK.every(k => X[k] && typeof X[k].html === 'function'), 'MJX 에 여섯 장(L · P · N · H · B · W)이 있다');
const pos = t => s.indexOf(t);
const G = '"Ⓑ 민수와 준호 — 같은 월급, 다른 자리"';
const ORD = ['out.push(mk("mj1",', 'out.push(MJX.L);', 'out.push(mk("mj2",', 'out.push(mk("mj3",', 'out.push(MJX.P);', 'out.push(mk("mj4",', 'out.push(mk("mj5",',
  'out.push(MJX.N);', 'out.push(MJX.H);', 'out.push(mk("mj6",', 'out.push(MJX.B);', 'take("시작 · 돈의 배치",' + G + ');', 'out.push(MJX.W);'].map(pos);
is(ORD.every(x => x > 0) && ORD.every((x, n) => !n || x > ORD[n - 1]), '백지는 「같은 월급」 뒤 · 부모님은 「같은 해 쓰러짐」 뒤 · 첫 연금 · 병원 침대 · 벤치 · 편지가 이야기 순서로');
const xs = k => X[k] ? X[k].title + ' ' + txt(X[k].html()) : '';
const xn = k => X[k] && X[k].notes ? X[k].notes : [];
const xsaid = k => xn(k).filter(n => n.w === '설계사').map(n => n.t);

console.log('[8] 한 걸음씩');
is(/getElementById\('bn'\)\.onclick=function\(\)\{if\(deckStep\(\)\)return;show\(cur\+1\);\}/.test(s), '다음 ▶ 이 걸음을 먼저 연다');
is(/k==='ArrowRight'[^\n]*if\(deckStep\(\)\)return;show\(cur\+1\)/.test(s), '→ · 스페이스 · PageDown 도 걸음을 먼저 연다');
is(/stepArm\(cur<prv\)/.test(s) && /function stepArm\(back\)\{[^}]*if\(!st\|\|back\)return;/.test(s), '앞으로 올 때만 숨겨 둔다(되돌아온 장은 다 보임)');
is(/\.stp\.arm \[data-st\]\{opacity:0/.test(s) && !/\.stp \[data-st\]\{[^}]*opacity:0/.test(s) && !/\[data-st\]\{opacity:0/.test(s.replace(/\.stp\.arm \[data-st\]\{opacity:0/g, '')), '숨김은 .stp.arm 아래에서만 — 인쇄에는 다 나온다');
const steps = ['L', 'P', 'B', 'W'].filter(k => {
  if (!X[k]) return true; const h = X[k].html(), n = +((h.match(/class="stp[^"]*" data-n="(\d+)"/) || [])[1] || 0);
  const st = (h.match(/data-st="(\d+)"/g) || []).map(x => +x.replace(/\D/g, ''));
  return !(n > 0 && Math.max.apply(null, st) === n && [...Array(n)].every((_, i) => st.indexOf(i + 1) >= 0));
});
is(!steps.length, '걸음 장 넷(백지 · 부모님 · 벤치 · 편지) — 걸음 수 data-n 과 1 … n 걸음이 꼭 맞다' + (steps.length ? ' — 어긋남: ' + steps.join(' · ') : ''));
is(/class="drw"/.test(X.L ? X.L.html() : ''), '백지 장 — 선이 그려진다(첫 걸음)');

console.log('[9] 되살린 장도 사람처럼 · 숫자 그대로');
const xstiff = XK.filter(k => STIFF.test(xs(k).replace(/심사 결과에 따릅니다/g, '').replace(/\([^)]*\d{4}\.\d+\)/g, '')));
is(!xstiff.length, '화면 글 해요체' + (xstiff.length ? ' — 남은 장: ' + xstiff.join(' · ') : ''));
const xnoQ = XK.filter(k => !xsaid(k).some(t => /\?/.test(t)));
is(!xnoQ.length, '장마다 설계사가 묻는 말' + (xnoQ.length ? ' — 없음: ' + xnoQ.join(' · ') : ''));
const xpush = XK.filter(k => xsaid(k).some(t => /민수 같으|민수처럼|딱 민수|잘못하셨|틀리셨/.test(t)));
is(!xpush.length, '고객을 민수로 몰지 않는다' + (xpush.length ? ' — ' + xpush.join(' · ') : ''));
const XBEAT = [['L', '10년 뒤'], ['L', '15년 뒤'], ['L', '제일 걱정'], ['L', '꺼내 놓으면'], ['L', '제주 한 달'],
  ['P', '내 지갑'], ['P', '어머님'], ['P', '반대로'], ['P', '부모님 나이가 되면'], ['P', '우리 아이 통장'],
  ['N', '제주 한 달'], ['H', '미안하다'], ['H', '아들의 통장'], ['B', '노을'], ['B', '돈의 자리'], ['W', '나중에요'], ['W', '네 통장을 열지 않아']];
const xlost = XBEAT.filter(([k, b]) => xs(k).indexOf(b) < 0);
is(!xlost.length, '원본 장면 ' + XBEAT.length + '개가 화면에 있다' + (xlost.length ? ' — 빠짐: ' + xlost.map(x => x.join(':')).join(' · ') : ''));
is(/어머님 보험/.test(xs('P')) && /심사 결과에 따릅니다/.test(xs('P')), '어머님 보험 칸 — 「보험료 · 보장은 심사 결과에 따릅니다」');
is(/교육용 가상 인물/.test(xs('P')) && /교육용 단순 계산/.test(xs('N')), '가상 인물 · 단순 계산이라고 화면에 밝힌다');
const XNUM = [['N', '120'], ['N', '110'], ['N', '230'], ['N', '3억 3,000만'], ['P', '370만'], ['P', '코메디닷컴 2026.7']];
const xmiss = XNUM.filter(([k, n]) => xs(k).indexOf(n) < 0);
is(!xmiss.length, '원본 숫자 · 출처 그대로' + (xmiss.length ? ' — 없음: ' + xmiss.map(x => x.join(':')).join(' · ') : ''));
const XOK = ['350', '120', '110', '230', '370', '3,000', '5,000', '30'];
const xall = XK.map(k => xs(k) + ' ' + xn(k).map(n => n.t).join(' ')).join(' ');
const xmoney = (xall.match(/[\d,]+\s?만/g) || []).map(x => x.replace(/\s?만$/, '')).filter(x => XOK.indexOf(x) < 0);
is(!xmoney.length, '지어낸 금액 0' + (xmoney.length ? ' — ' + xmoney.join(' · ') : ''));

console.log(bad ? '\n✗ ' + bad + '곳 어긋남' : '\n✓ 민수와 준호 — 사람 같은 말투 · 감동 장면 · 숫자 그대로 · 원본 장면 여섯 · 한 걸음씩');
process.exit(bad ? 1 : 0);
