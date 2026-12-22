#!/usr/bin/env node
/* check-tfadeck — TFA 종합재무설계 고객용 12장 · 설계사용 25장 (판 X1129)
   사장님 말씀 2026-12-22 「연금을 둘다 100만원으로 해서 비교하고 원금회수시점 … 화면이 너무 어둡기만한데」 →
   「그렇게 해줘」(고객용 12장 + 고객 숫자 칸) → 「앱 매뉴에 붙이고 PR열고 합쳐줘」.

   지키는 것 (눈에 보이는 결과로 잽니다 · 8번)
   ① 두 덱이 서고 장 수가 맞다 (12 · 25)
   ② 어느 PC에서나 같은 글자로 선다 — 글꼴이 파일 안에 들어 있다 (받는 PC에 Pretendard 가 없어 줄이 깨졌던 자리)
   ③ tnum 은 화면에서만 (4-1번 — 인쇄한 PDF 를 다시 읽을 수 있게)
   ④ 비과세를 말하는 장에는 「요건 충족」 이, 보험료를 말하는 장에는 「심사 결과에 따릅니다」 가 있다 (2번)
   ⑤ 고객 숫자는 저장도 전송도 안 한다 · 국민연금 칸은 비워 둔다 (1 · 3번)
   ⑥ 브라우저로: 숫자를 넣으면 비교 · 방향 장이 그 숫자로 바뀐다 · 국민연금이 비면 빈칸을 계산하지 않는다 ·
      소식지에 없는 나이는 KDB 숫자를 만들지 않는다 · 입력 칸에서 Enter 를 쳐도 장이 넘어가지 않는다 */
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..', 'app', '재무설계');
const F12 = path.join(DIR, 'TFA_종합재무설계_고객용_12장.html'), F25 = path.join(DIR, 'TFA_달러와보험_은퇴_25장.html');
let fail = 0;
const is = (ok, msg) => { console.log((ok ? '  ✅ ' : '  ❌ ') + msg); if (!ok) fail++; };
const secs = s => s.split(/<section\b/).slice(1).map(x => x.split('</section>')[0]);
const txt = h => h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

console.log('check-tfadeck — TFA 고객용 12장 · 설계사용 25장 (판 X1129)');
const ok12 = fs.existsSync(F12), ok25 = fs.existsSync(F25);
is(ok12 && ok25, '① 두 덱 파일이 있다');
if (!ok12 || !ok25) process.exit(1);
const A = fs.readFileSync(F12, 'utf8'), B = fs.readFileSync(F25, 'utf8');
const SA = secs(A), SB = secs(B);
is(SA.length === 12, '① 고객용은 12장 — 실제 ' + SA.length);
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
  await p.goto('file://' + F12 + '#8'); await p.waitForTimeout(800);
  const T = k => p.evaluate(k => (document.querySelector('[data-o="' + k + '"]') || {}).textContent || '', k);
  const go = i => p.evaluate(i => document.querySelectorAll('#nav i')[i - 1].click(), i);
  is(/월 약 155\.3만원/.test(await T('mpMon')) && /71세/.test(await T('mpPb')), '⑥ 처음 숫자(40세 · 월 100만원) — 변액 평생 월 약 155.3만원 · 원금 회수 71세 · 「' + (await T('mpMon')) + ' · ' + (await T('mpPb')) + '」');
  await go(11); await p.waitForTimeout(300);
  is(/국민연금을 넣으면/.test(await T('gapT')), '⑥ 국민연금이 비면 빈칸을 계산하지 않는다 — 「' + (await T('gapT')).trim() + '」');
  await go(8);
  await p.evaluate(() => { const set = (id, v) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input')); }; set('in-pay', '70'); set('in-nps', '90'); });
  await go(9); await p.waitForTimeout(300);
  is(/8,400만원/.test(await T('paidT')) && /약 1,304만원/.test(await T('mpYr')), '⑥ 월 70만원을 넣으면 비교 장이 그 숫자로 — 「' + (await T('paidT')) + ' · ' + (await T('mpYr')) + '」');
  await go(11); await p.waitForTimeout(300);
  is(/빈칸 약 258만원/.test(await T('gapT')), '⑥ 국민연금 90만원을 넣으면 방향 장에 빈칸이 선다 — 「' + (await T('gapT')).trim() + '」');
  await go(8); await p.evaluate(() => document.querySelector('[data-k="age"] [data-v="45"]').click());
  await go(9); await p.waitForTimeout(300);
  const kd = await p.evaluate(() => { const b = document.querySelector('[data-box="kd"]'); return { no: b.classList.contains('nodata'), vis: getComputedStyle(b.querySelector('.has')).display }; });
  is(kd.no && kd.vis === 'none', '⑥ 45세 — 소식지에 없는 KDB 숫자를 만들지 않는다(칸이 비고 「가입설계서로」)');
  await go(8); await p.focus('#in-nps'); await p.keyboard.press('Backspace'); await p.keyboard.type('5'); await p.keyboard.press('Enter'); await p.keyboard.press(' ');
  const h = await p.evaluate(() => location.hash);
  is(h === '#8', '⑥ 입력 칸에서 숫자 · Enter · 스페이스를 쳐도 장이 안 넘어간다 — 지금 ' + h);
  is(!errs.length, '⑥ 화면 오류 없음' + (errs.length ? ' — ' + errs.slice(0, 2).join(' / ') : ''));
  await b.close(); done();
})();
function done() { console.log(fail ? '\n❌ ' + fail + '개가 어긋났습니다' : '\n✅ 모두 통과'); process.exit(fail ? 1 : 0); }
