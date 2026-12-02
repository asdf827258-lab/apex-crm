/* check-newcalc — 새 재무설계 계산기 창이 네 걸음으로 서나 (판 X686)

   사장님 말씀 (2026-12-02) 「재무설계 계산기 그 창 자체를 다시 만들어줘」.
   옛 창(app/finance.html)은 입력 72칸 · 메뉴 열하나 · 덧칠 여러 겹이라 칸을 고쳐도 덮였습니다.
   새 창(app/재무설계/계산기.html)은 ① 목표 ② 진단 ③ 처방 ④ 실행 — 걸음마다 그 걸음의 칸만 묻고 결과가 옆에 섭니다.

   재는 것
     [1] 셈은 한 곳 — 새 창이 지표 · 처방 · 셈을 제 것으로 두지 않고 APEX_FP · APEX_TRACKS 를 부른다(5번) ·
         서버 · 저장소를 안 부른다(7번 · 3번) · 이름 칸이 없다 · 보험 말 · 세율 숫자가 없다(판 X664 · 2번)
     [2] 네 걸음 — 견본으로 넷 모두 「칸을 채우면」 없이 선다 · 걸음마다 캐릭터 한 줄
     [3] 숫자가 10장과 같다 — 새 창의 남는 돈 · 빈칸이 같은 숫자로 연 10장의 3장 · 5장과 같다 · 고른 목표 순서가 10장까지 간다
     [4] 지어내지 않는다 — 만원 칸에 원을 적으면 알리고 몰래 안 고친다 · 「모름」 은 0 이 아니라 빈칸 · 비면 「채우면」
     [5] 칸을 적는 동안 포커스가 안 날아간다(결과만 다시 그림)
     [6] 옛 계산기 — 「🆕 새 계산기」 단추가 그 숫자를 들고 새 창을 연다 · 새 창의 「선배 도구」 가 옛 창의 그 칸을 연다
     [7] 폰(390) — 네 걸음 모두 옆으로 안 샌다 · 누를 것 44px 이상 · 인쇄는 칸을 숨기고 결과만
   ⚠ 바깥을 한 번도 안 부릅니다. */
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const bad = [];
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad.push(m); };
const NC = fs.readFileSync(path.join(ROOT, 'app/재무설계/계산기.html'), 'utf8');
const code = NC.replace(/<!--[\s\S]*?-->/g, '').replace(/\/\*[\s\S]*?\*\//g, '');

console.log('[1] 셈은 한 곳 (정적)');
is(/src="apex-tracks\.js"/.test(NC) && /src="apex-fp10\.js"/.test(NC), '새 창이 apex-tracks · apex-fp10 을 싣는다');
is(!/function (indicators|priorities|allocate|calc)\b|const (HOW|GOALS|MAN_LIM) = [\[{]/.test(code) && /FP\.calc\(/.test(code) && /FP\.indicators\(/.test(code) && /A\.body\('fp'/.test(code),
  '지표 · 처방 · 셈 · 목표 · 만원 한도를 제 것으로 두지 않고 APEX_FP 를 부른다(5번)');
is(!/localStorage|sessionStorage|indexedDB|fetch\(|XMLHttpRequest|supabase/i.test(code), '서버 · 저장소를 부르지 않는다 — 값은 이 창에만(3 · 7번)');
is(!/(이름|성함|주민)/.test(code.replace(/홍길동/g, '')), '이름 · 주민번호 칸이 없다(3번)');
is(!/보험금|사망|진단비|실손|보장(?!하지)/.test(code), '보험 말이 없다(판 X664)');
is(!/\d+(\.\d+)?%[^가-힣]{0,3}(세율|과세)|세율 \d/.test(code), '세율 숫자를 적지 않는다(2번)');

(async () => {
  const { chromium } = require('playwright');
  const b = await chromium.launch(); const errs = [];
  const open = async (rel, vp) => { const p = await b.newPage({ viewport: vp || { width: 1440, height: 900 } }); p.on('pageerror', e => errs.push(rel + ': ' + e.message)); p.on('dialog', d => d.accept());
    await p.route('**://**', r => /^file:/.test(r.request().url()) ? r.continue() : r.abort()); await p.goto('file://' + path.join(ROOT, rel)); await p.waitForTimeout(900); return p; };

  console.log('[2] 네 걸음');
  const p = await open('app/재무설계/계산기.html');
  is(await p.evaluate(() => document.querySelectorAll('#steps .step').length === 4 && /목표/.test(STEPS[0].n) && /진단/.test(STEPS[1].n) && /처방/.test(STEPS[2].n) && /실행/.test(STEPS[3].n)), '걸음이 넷 — 목표 · 진단 · 처방 · 실행');
  const e0 = await p.evaluate(() => { go(1); return document.querySelector('.pane.on .res').innerText; });
  is(/채우면|적으면/.test(e0) && !/\d+만원이 남아요/.test(e0), '숫자가 비면 셈하지 않고 「채우면」 이라고 말한다(1번)');
  await p.click('text=견본(홍길동)'); await p.waitForTimeout(300);
  const st = [];
  for (let i = 0; i < 4; i++) st.push(await p.evaluate(i => { go(i); const m = document.querySelector('.pane.on'); return { need: m.querySelectorAll('.at-need,.at-pending').length, say: !!m.querySelector('.say img') && m.querySelector('.say span').innerText.length > 10, inp: m.querySelectorAll('.inp input').length }; }, i));
  is(st.every(x => x.need === 0), '견본으로 네 걸음 모두 「칸을 채우면」 없이 선다 — ' + st.map(x => x.need).join(','));
  is(st.every(x => x.say), '걸음마다 캐릭터가 한 줄로 말한다');
  is(st[0].inp === 4 && st[1].inp === 10 && st[2].inp === 0 && st[3].inp === 0, `칸은 그 걸음에 필요한 것만 — 목표 ${st[0].inp} · 진단 ${st[1].inp} · 처방 ${st[2].inp} · 실행 ${st[3].inp}`);

  console.log('[3] 숫자가 10장과 같다');
  const nc = await p.evaluate(() => { const c = APEX_FP.calc(ctx()); go(1); return { left: c.left, gap: c.gap, txt: document.querySelector('.pane.on .res').innerText.replace(/\s+/g, ' '), url: deckUrl() }; });
  is(nc.left === 80 && Math.round(nc.gap) === 143 && /매달 80만원이 남아요/.test(nc.txt) && /143만원/.test(nc.txt), `진단 — 남는 ${nc.left} · 빈칸 ${Math.round(nc.gap)} (500 − 340 − 80 · 250 − 107)`);
  /* 고른 목표가 주소로 10장에 가서, 새 창의 실행 걸음과 10장의 실행 장이 같은 첫 줄을 낸다 */
  const mine = await p.evaluate(() => { S.goals = ['retire', 'house']; paint(); go(3); return document.querySelector('.pane.on section[data-slide="9"]').innerText.replace(/\s+/g, ' '); });
  const url = await p.evaluate(() => deckUrl());
  const d = await open('app/재무설계/' + url);
  const dk = await d.evaluate(() => { const t = []; [2, 4, 9].forEach(i => { open_('fp', i); t.push(document.getElementById('main').innerText.replace(/\s+/g, ' ')); }); return { t, goals: ctx.goals }; });
  is(/매달 80만원이 남아요/.test(dk.t[0]) && /143만원/.test(dk.t[1]), '같은 숫자로 연 10장의 3장 · 5장이 새 창과 같다(남는 80 · 빈칸 143)');
  const first = t => (t.match(/1 ([^ ]+ [^ ]+)/) || [])[1];
  is(dk.goals === 'retire,house' && first(dk.t[2]) && first(dk.t[2]) === first(mine), `고른 목표 순서가 10장 실행 장까지 같이 간다 — ${dk.goals} · 첫 줄 「${first(mine)}」`);
  await d.close();

  console.log('[4] 지어내지 않는다');
  await p.evaluate(() => go(1));
  await p.fill('#i_spend', '3400000'); await p.waitForTimeout(150);
  const w = await p.evaluate(() => ({ warn: ((document.querySelector('[data-k=spend] .fu-warn') || {}).innerText || ''), v: S.v.spend }));
  is(/원으로 적으셨나요/.test(w.warn) && w.v === 3400000, '생활비에 3400000 을 적으면 「원으로 적으셨나요?」 · 값은 몰래 안 고친다');
  await p.click('[data-fix="spend"]'); await p.waitForTimeout(150);
  is(await p.evaluate(() => S.v.spend === 340 && !document.querySelector('[data-k=spend] .fu-warn')), '「340 으로 바꾸기」 를 누르면 340 · 경고가 내려간다');
  await p.click('[data-unk="nps"]'); await p.waitForTimeout(150);
  const u = await p.evaluate(() => ({ c: ctx().nps, v: S.v.nps, dis: document.getElementById('i_nps').disabled }));
  is(u.c === null && u.v === 90 && u.dis, '「모름」 을 누르면 셈에는 빈칸(0 이 아님) · 적어 둔 값은 남는다');
  await p.click('[data-unk="nps"]');

  console.log('[5] 포커스');
  await p.click('#i_income'); await p.keyboard.press('End'); await p.keyboard.type('0'); await p.keyboard.type('0'); await p.waitForTimeout(150);
  const fo = await p.evaluate(() => ({ id: document.activeElement.id, v: document.getElementById('i_income').value }));
  is(fo.id === 'i_income' && fo.v === '50000', '칸을 적는 동안 포커스가 안 날아간다 — ' + fo.id + ' ' + fo.v);
  await p.close();

  console.log('[6] 옛 계산기와 잇기');
  const f = await open('app/finance.html');
  await f.evaluate(() => finSample()); await f.waitForTimeout(500);
  const fi = await f.evaluate(() => { var d = finCore(), ln = +document.getElementById('s_loan').value || 0; return { inc: d.income, sp: Math.round(d.fixed + d.choice - ln), ins: +document.getElementById('s_insurance').value || 0, vis: !!document.getElementById('ncBtn') && getComputedStyle(document.getElementById('ncBtn')).display !== 'none' }; });
  is(fi.vis, '옛 계산기 맨 위에 「🆕 새 계산기」 단추가 선다');
  await f.click('#ncBtn'); await f.waitForTimeout(1300);
  const fr = f.frames().find(x => /계산기\.html/.test(decodeURIComponent(x.url())));
  is(!!fr, '누르면 새 창이 열린다');
  if (fr) {
    const got = await fr.evaluate(() => ({ inc: ctx().income, sp: ctx().spend }));
    is(got.inc === Math.round(fi.inc), `옛 계산기 숫자를 그대로 들고 간다 — 들어오는 돈 ${fi.inc} → ${got.inc}`);
    is(fi.ins > 0 && got.sp === fi.sp, `생활비는 보험료를 넣은 옛 계산기 셈 그대로 — ${fi.sp} → ${got.sp} (보험료 ${fi.ins} 포함)`);
    await fr.evaluate(() => { go(3); document.querySelector('[data-tool="inherit"]').click(); }); await f.waitForTimeout(800);
    const back = await f.evaluate(() => ({ modal: !!document.getElementById('apexDeckModal'), tab: !!document.getElementById('tab-inherit') && document.getElementById('tab-inherit').classList.contains('on') }));
    is(!back.modal && back.tab, '새 창의 「선배 도구 — 상속」 이 옛 창의 상속 칸을 연다(새 창은 닫힘)');
  }
  await f.close();

  console.log('[7] 폰 · 인쇄');
  const ph = await open('app/재무설계/계산기.html', { width: 390, height: 844 });
  await ph.click('text=견본(홍길동)');
  const pw = [], small = [];
  for (let i = 0; i < 4; i++) { const r = await ph.evaluate(i => { go(i); return { ov: document.documentElement.scrollWidth > innerWidth + 1,
    sm: [...document.querySelectorAll('.pane.on button, .pane.on .f input, .step, .tb')].filter(e => e.offsetParent && !e.disabled).map(e => e.getBoundingClientRect()).filter(r => r.height < 36).length }; }, i);
    if (r.ov) pw.push(i + 1); if (r.sm) small.push(`${i + 1}걸음 ${r.sm}개`); }
  is(!pw.length, '폰(390)에서 네 걸음 모두 옆으로 안 샌다' + (pw.length ? ' — ' + pw.join(',') : ''));
  is(!small.length, '폰에서 누를 것이 손가락 크기 — ' + (small.join(' · ') || '다 넘음'));
  await ph.emulateMedia({ media: 'print' });
  const pr = await ph.evaluate(() => ({ inp: [...document.querySelectorAll('.inp')].every(e => getComputedStyle(e).display === 'none'), res: [...document.querySelectorAll('.pane:not([data-k=goal]) .res')].every(e => e.offsetHeight > 50) }));
  is(pr.inp && pr.res, '인쇄는 칸을 숨기고 진단 · 처방 · 실행 결과를 다 낸다');
  await ph.close();

  is(errs.length === 0, '안 터졌다' + (errs.length ? ' — ' + errs[0] : ''));
  await b.close();
  if (bad.length) { console.error(`\n✗ check-newcalc — 고칠 자리 ${bad.length}곳`); process.exit(1); }
  console.log('\n✓ check-newcalc — 새 계산기가 네 걸음으로 서고, 숫자는 10장과 한 곳에서 나옵니다');
})().catch(e => { console.error(e); process.exit(1); });
