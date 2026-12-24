#!/usr/bin/env node
/* check-tfadeck — TFA 종합재무설계 고객용 16장 · 설계사용 25장 (판 X1129 · X1167 · X1173)
   사장님 말씀 2026-12-22 「연금을 둘다 100만원으로 해서 비교하고 원금회수시점 … 화면이 너무 어둡기만한데」 →
   「그렇게 해줘」(고객용 12장 + 고객 숫자 칸) → 「앱 매뉴에 붙이고 PR열고 합쳐줘」.
   2026-12-24 「흠 고객용 12장에서 좀 와닿지 않은것도 있고 피부양자 탈락의 무서움과 건보료의 상승에 대한 무서움등이 있어」
   → 건보료 장을 두 장(피부양자 절벽 · 오르는 건보료율)으로 나눠 13장 · 파일 이름에서 장 수를 뺌 (X1167).
   같은 날 「세금구조를 이해해야하는 이유를 알려줘 이젠 그 세금을 지키는 방법으로 가자! 해서 변액과 달러로 핸들링」
   → 「왜 알아야 하나 → 이제 지키러」 한 장 + 달러를 어디에 담나 · 지키는 달러 + 키우는 달러(25장 덱의 장을 그대로 가져옴) = 16장.

   지키는 것 (눈에 보이는 결과로 잽니다 · 8번)
   ① 두 덱이 서고 장 수가 맞다 (16 · 25)
   ② 어느 PC에서나 같은 글자로 선다 — 글꼴이 파일 안에 들어 있다 (받는 PC에 Pretendard 가 없어 줄이 깨졌던 자리)
   ③ tnum 은 화면에서만 (4-1번 — 인쇄한 PDF 를 다시 읽을 수 있게)
   ④ 비과세를 말하는 장에는 「요건 충족」 이, 보험료를 말하는 장에는 「심사 결과에 따릅니다」 가 있다 (2번)
   ⑤ 고객 숫자는 저장도 전송도 안 한다 · 국민연금 칸은 비워 둔다 (1 · 3번)
   ⑥ 브라우저로: 숫자를 넣으면 비교 · 방향 장이 그 숫자로 바뀐다 · 국민연금이 비면 빈칸을 계산하지 않는다 ·
      소식지에 없는 나이는 KDB 숫자를 만들지 않는다 · 입력 칸에서 Enter 를 쳐도 장이 넘어가지 않는다
   ⑦ 브라우저로: 피부양자 장 — 이자 · 배당 990만원이면 0원, 1,010만원이면 「탈락」 과 매달 금액이 선다(1,000만원 넘으면 전액) ·
      건보료율 장 — 상한 8% 선이 있다 · 두 장 모두 원문을 연 기사만 인용한다(제목 · 언론사 · 날짜 · 9번)
   ⑧ 「세금 구조를 알아야 하는 이유」 다음에 「이제 지키러」 — 달러 · 변액 두 문이 서고, 바로 뒤에 달러 · 변액 장이 따라온다
   ⑨ 클로징 (X1173 · 「클로징 멘트도 더 강하게 바꿔줘」) — 그대로 두면 vs 오늘 나누면 · 10년 숫자는 「그릇만 바꾸면」 장과 같다(두 벌 안 둠) ·
      고객 숫자를 넣으면 클로징의 생활비 빈칸 · 평생 바닥이 그 숫자로 바뀐다 · 끝은 둘 중 하나로 묻는다 */
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..', 'app', '재무설계');
const F12 = path.join(DIR, 'TFA_종합재무설계_고객용.html'), F25 = path.join(DIR, 'TFA_달러와보험_은퇴_25장.html');
let fail = 0;
const is = (ok, msg) => { console.log((ok ? '  ✅ ' : '  ❌ ') + msg); if (!ok) fail++; };
const secs = s => s.split(/<section\b/).slice(1).map(x => x.split('</section>')[0]);
const txt = h => h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

console.log('check-tfadeck — TFA 고객용 16장 · 설계사용 25장 (판 X1129 · X1167 · X1173)');
const ok12 = fs.existsSync(F12), ok25 = fs.existsSync(F25);
is(ok12 && ok25, '① 두 덱 파일이 있다');
if (!ok12 || !ok25) process.exit(1);
const A = fs.readFileSync(F12, 'utf8'), B = fs.readFileSync(F25, 'utf8');
const SA = secs(A), SB = secs(B);
is(SA.length === 16, '① 고객용은 16장 — 실제 ' + SA.length);
is(SB.length === 25, '① 설계사용은 25장 — 실제 ' + SB.length);

for (const [nm, s] of [['고객용', A], ['설계사용', B]]) {
  const faces = (s.match(/@font-face\{font-family:"Pretendard";font-weight:[^;]+;[^}]*src:url\(data:font\/woff2;base64,/g) || []).length;
  is(faces >= 3, '② ' + nm + ' — Pretendard 글꼴 ' + faces + '벌이 파일 안에 (보통 · 굵게 · 더 굵게)');
  const bare = s.replace(/@media screen\{[^{}]*\{[^}]*\}\}/g, '');
  is(!/font-variant-numeric:\s*tabular-nums|font-feature-settings:\s*"tnum"/.test(bare), '③ ' + nm + ' — tnum 은 @media screen 안에만');
}

/* ④ 장마다 — 비과세면 요건 충족, 보험료면 심사 결과 */
for (const [nm, L] of [['고객용', SA], ['설계사용', SB]]) {
  const badT = [], badP = [];
  L.forEach((h, i) => { const t = txt(h); if (/비과세/.test(t) && !/요건\s*충족/.test(t)) badT.push(i + 1); if (/(?<!건강|재산분 ?)보험료/.test(t) && !/심사 결과에 따릅니다/.test(t)) badP.push(i + 1); /* 건강보험료 · 재산분 보험료는 보험 상품 값이 아니라 빼고 잽니다 */ });
  is(!badT.length, '④ ' + nm + ' — 비과세를 말하는 장마다 「요건 충족」' + (badT.length ? ' · 빠진 장 ' + badT.join(', ') : ''));
  is(!badP.length, '④ ' + nm + ' — 보험료를 말하는 장마다 「심사 결과에 따릅니다」' + (badP.length ? ' · 빠진 장 ' + badP.join(', ') : ''));
}

/* ⑤ 저장 · 전송 없음 · 국민연금 비워 둠 */
const code = (A.match(/<script>[\s\S]*?<\/script>/g) || []).join('\n');
is(!/localStorage|sessionStorage|indexedDB|fetch\(|XMLHttpRequest|sendBeacon|document\.cookie/.test(code), '⑤ 고객용 — 넣은 숫자를 저장하거나 보내는 코드가 없다');
const nps = (A.match(/<input id="in-nps"[^>]*>/) || [''])[0];
is(!!nps && !/\svalue=/.test(nps) && /nps:null/.test(code), '⑤ 고객용 — 국민연금 칸은 비어서 시작한다(지어 넣지 않음)');

/* ⑥ 브라우저 */
(async () => {
  let chromium; try { ({ chromium } = require('playwright')); } catch (e) { is(false, '⑥ playwright 를 못 불렀습니다 — ' + e.message); return done(); }
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  await p.route('**://**', r => /^(file|data):/.test(r.request().url()) ? r.continue() : r.abort());  /* 바깥은 끊는다 — 이 덱은 바깥을 부르지 않는다 */
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + F12 + '#12'); await p.waitForTimeout(800);
  const T = k => p.evaluate(k => (document.querySelector('[data-o="' + k + '"]') || {}).textContent || '', k);
  const go = i => p.evaluate(i => document.querySelectorAll('#nav i')[i - 1].click(), i);
  is(/월 약 155\.3만원/.test(await T('mpMon')) && /71세/.test(await T('mpPb')), '⑥ 처음 숫자(40세 · 월 100만원) — 변액 평생 월 약 155.3만원 · 원금 회수 71세 · 「' + (await T('mpMon')) + ' · ' + (await T('mpPb')) + '」');
  await go(15); await p.waitForTimeout(300);
  is(/국민연금을 넣으면/.test(await T('gapT')), '⑥ 국민연금이 비면 빈칸을 계산하지 않는다 — 「' + (await T('gapT')).trim() + '」');
  await go(12);
  await p.evaluate(() => { const set = (id, v) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input')); }; set('in-pay', '70'); set('in-nps', '90'); });
  await go(13); await p.waitForTimeout(300);
  is(/8,400만원/.test(await T('paidT')) && /약 1,304만원/.test(await T('mpYr')), '⑥ 월 70만원을 넣으면 비교 장이 그 숫자로 — 「' + (await T('paidT')) + ' · ' + (await T('mpYr')) + '」');
  await go(15); await p.waitForTimeout(300);
  is(/빈칸 약 258만원/.test(await T('gapT')), '⑥ 국민연금 90만원을 넣으면 방향 장에 빈칸이 선다 — 「' + (await T('gapT')).trim() + '」');
  is(/매달 약 258만원/.test(await T('clGap')) && /약 108\.7만원/.test(await T('mpMon')), '⑨ 클로징도 고객 숫자로 — 빈칸 「' + (await T('clGap')) + '」 · 평생 바닥 「' + (await T('mpMon')) + '」');
  await go(12); await p.evaluate(() => document.querySelector('[data-k="age"] [data-v="45"]').click());
  await go(13); await p.waitForTimeout(300);
  const kd = await p.evaluate(() => { const b = document.querySelector('[data-box="kd"]'); return { no: b.classList.contains('nodata'), vis: getComputedStyle(b.querySelector('.has')).display }; });
  is(kd.no && kd.vis === 'none', '⑥ 45세 — 소식지에 없는 KDB 숫자를 만들지 않는다(칸이 비고 「가입설계서로」)');
  await go(12); await p.focus('#in-nps'); await p.keyboard.press('Backspace'); await p.keyboard.type('5'); await p.keyboard.press('Enter'); await p.keyboard.press(' ');
  const h = await p.evaluate(() => location.hash);
  is(h === '#12', '⑥ 입력 칸에서 숫자 · Enter · 스페이스를 쳐도 장이 안 넘어간다 — 지금 ' + h);
  /* ⑦ 피부양자 절벽 · 오르는 건보료 */
  const DP = () => p.evaluate(() => { const b = document.getElementById('dep'); return { fail: b.classList.contains('fail'), mon: (b.querySelector('[data-dp="mon"]') || {}).textContent || '', eq: (b.querySelector('[data-dp="eq"]') || {}).textContent || '' }; });
  const pick = (k, v) => p.evaluate(([k, v]) => document.querySelector('#dep [data-dk="' + k + '"] [data-dv="' + v + '"]').click(), [k, v]);
  await go(5); await p.waitForTimeout(300);
  await pick('nps', 85); await pick('fin', 990); let d = await DP();
  is(!d.fail && /1,020만원/.test(d.eq), '⑦ 국민연금 월 85만 + 이자 · 배당 990만원 — 피부양자 그대로(1,000만원 이하는 안 셈) · 「' + d.eq.trim() + '」');
  await pick('fin', 1010); d = await DP();
  is(d.fail && /2,030만원/.test(d.eq) && /약 10\.4만원/.test(d.mon), '⑦ 1,010만원이면 전액이 들어와 2,030만원 → 「탈락」 · 매달 ' + d.mon);
  await pick('fin', 990); d = await DP();
  is(!d.fail, '⑦ 다시 990만원을 누르면 0원으로 돌아온다');
  const sx = [SA[4], SA[5]].map(txt).join(' ');
  is(/SBS Biz 「국민연금 때문에 땅치고 후회\?…31만명 건보료 유탄」 \(2025\.04\.24\)/.test(sx) && /SBS Biz 「건보재정 1분기 3\.9조 적자…2021년 이후 흑자 흐름 끊겼다」 \(2026\.08\.09\)/.test(sx), '⑦ 기사는 제목 · 언론사 · 날짜를 그대로 적는다(9번)');
  is(/법으로 정한 상한 8%/.test(txt(SA[5])) && /국민건강보험법 제73조/.test(txt(SA[5])), '⑦ 건보료율 장 — 상한 8% 선과 그 근거(국민건강보험법 제73조)');
  /* ⑧ 왜 알아야 하나 → 이제 지키러 */
  const vis = h => txt(h.split('<div class="note">')[0]);  /* 대본(N)은 빼고 — 화면에 보이는 글만 */
  const w7 = vis(SA[6]), w8 = vis(SA[7]), w9 = vis(SA[8]);
  is(/세금 구조를 알아야 하는 이유/.test(w7) && /꺼낼 때/.test(w7) && /합쳐서/.test(w7) && /지키러/.test(w7) && /달러로/.test(w7) && /변액으로/.test(w7), '⑧ 7장 — 왜 알아야 하나(꺼낼 때 · 합쳐서 · 한꺼번에) → 「이제 지키러」 달러 · 변액 두 문');
  is(/어디에 담느냐 ?에 따라 세금이 달라요/.test(w8) && /키우는 달러/.test(w9) && /변액/.test(w9), '⑧ 8 · 9장 — 달러를 어디에 담나 → 지키는 달러 + 키우는 달러(변액)');
  /* ⑨ 클로징 */
  const cl = vis(SA[SA.length - 1]), grw = (SA.find(h => /같은 돈, 그릇만 바꾸면/.test(h)) || '').match(/data-count="(\d+)"/g) || [];
  const m2 = v => { v = +v.match(/\d+/)[0]; const e = Math.floor(v / 10000), m = v - e * 10000; return (e ? e + '억' + (m ? ' ' : '') : '') + (m ? m.toLocaleString('en-US') + '만' : '') + '원'; };
  is(/그대로 두면/.test(cl) && /오늘 나누면/.test(cl) && grw.length === 2 && cl.includes(m2(grw[0])) && cl.includes(m2(grw[1])), '⑨ 클로징 — 그대로 두면 vs 오늘 나누면 · 10년 숫자가 그릇 장과 같다(' + grw.map(m2).join(' · ') + ')');
  is(/은퇴하는 날까지 지키는 사람/.test(cl) && /평생 바닥.{0,6}부터 깔까요.{0,6}달러.{0,6}부터 모을까요\?/.test(cl), '⑨ 클로징 — 포지션 한 줄 · 끝은 둘 중 하나로 묻는다');
  is(!errs.length, '⑥ 화면 오류 없음' + (errs.length ? ' — ' + errs.slice(0, 2).join(' / ') : ''));
  await b.close(); done();
})();
function done() { console.log(fail ? '\n❌ ' + fail + '개가 어긋났습니다' : '\n✅ 모두 통과'); process.exit(fail ? 1 : 0); }
