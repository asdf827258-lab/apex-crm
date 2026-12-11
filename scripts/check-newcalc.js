/* check-newcalc — 새 재무설계 계산기 창이 네 걸음으로 서나 (판 X724)

   사장님 말씀 (2026-12-02) 「재무설계 계산기 그 창 자체를 다시 만들어줘」.
   옛 창(app/finance.html)은 입력 72칸 · 메뉴 열하나 · 덧칠 여러 겹이라 칸을 고쳐도 덮였습니다.
   새 창(app/재무설계/계산기.html)은 ① 목표 ② 진단 ③ 처방 ④ 실행 — 걸음마다 그 걸음의 칸만 묻고 결과가 옆에 섭니다.

   재는 것
     [1] 셈은 한 곳 — 새 창이 지표 · 처방 · 셈을 제 것으로 두지 않고 APEX_FP · APEX_TRACKS 를 부른다(5번) ·
         서버 · 저장소를 안 부른다(7번 · 3번) · 이름 칸이 없다 · 보험 말 · 세율 숫자가 없다(판 X664 · 2번)
     [2] 네 걸음 — 견본으로 넷 모두 「칸을 채우면」 없이 선다 · 걸음마다 캐릭터 한 줄
     [3] 숫자가 10장과 같다(옛 계산기 메뉴가 아직 10장을 엽니다) — 새 창의 남는 돈 · 빈칸이 같은 숫자로 연 10장의 3장 · 5장과 같다 · 고른 목표 순서가 10장까지 간다
     [4] 지어내지 않는다 — 만원 칸에 원을 적으면 알리고 몰래 안 고친다 · 「모름」 은 0 이 아니라 빈칸 · 비면 「채우면」
     [5] 칸을 적는 동안 포커스가 안 날아간다(결과만 다시 그림)
     [6] 옛 계산기 — 「🆕 새 계산기」 단추가 그 숫자를 들고 새 창을 연다 · 새 창의 「선배 도구」 가 옛 창의 그 칸을 연다
     [8] 판 X732 「발표 덱도 다 풀어서 … 더욱 쉽게 … 각 창마다 이미지 모두 정리해서 띄어줘」 — 10장 열 장이 네 걸음에 다 풀려 있다 ·
         걸음 단추 · 칸 묶음 · 목표 · 카드 · 캐릭터 줄마다 그림 · 카드마다 쉬운 물음(?) · 「보여 주기」 가 같은 카드를 차례로 한 장씩
         (← → · Esc · 메모 숨김 · 손잡이를 돌리면 보여 주기도 다시 셈) · 따로 덱을 열지 않는다
     [9] 판 X689 「전문성은 유지하되, 세부적인 도움을 … 쉽게 풀어줘」 — 카드마다 「🔍 자세히」 넷(어떻게 셌나 · 어려운 말 · 이렇게 해 보세요 · 조심할 점) ·
         셈 줄에 고객 숫자가 그대로 들어간다(옮겨 적은 값이 아니라 같은 셈) · 풀이에 숫자(한도 · 세율)가 없다 · 세제에는 「요건 충족 시」 ·
         숫자를 고쳐도 펼친 채 · 인쇄에는 다 펴서 · 보여 주기에서도 펼 수 있다 · 숫자가 비면 셈 줄 대신 「채우면」
     [10] 판 X702 「말도 … 와닿지 않고, 줄맞춤도 … 엉망 … 신뢰할수 있는 시스템과 테마를 만들어야지」 — 카드 제목이 물음이 아니라 결론(그 카드의 숫자가 든 한 문장) ·
         판정 말은 양호 · 보완 · 우선 · 확인 필요 한 벌 · 카드 열 장의 머리글 크기 · 안쪽 여백 · 둥글기가 같다 · 칸 · 막대 · 시간표 · 표의 줄이 같은 선에 선다
         (입력 칸 왼쪽 끝 · 금액 오른쪽 끝 · 시간표 줄 시작) · 단추 · 제목에 이모지가 없다 · 숫자 폭 맞춤은 화면에서만(인쇄 X · 4-1번)
     [11] 판 X725 「C로 가주고 … 왜 가입해야되는지 명확하고 직관적이게 … 모든 창들을」 — 두 계산기가 pb-theme.css 한 벌 · 카드마다 「왜 지금」 한 줄이 고객 숫자로 ·
         보험 · 세금 결론 말 없음 · 합계는 「단순 합계」 · 금색 글자 대비 4.5 이상 · 보여 주기는 설계사용 칸을 숨김 · 메모는 처음에 접힘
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
is(!/function (indicators|priorities|allocate|calc)\b|const (HOW|GOALS|MAN_LIM) = [\[{]/.test(code) && /FP\.calc\(/.test(code) && /FP\.indicators\(/.test(code) && /FP\.rxPen\(/.test(code) && /FP\.rxLoan\(/.test(code) && /FP\.plan\(/.test(code) && !/A\.(fv|pay|pvAnnuity|payoffMonths)\(/.test(code),
  '지표 · 처방 셈(rxPen · rxLoan · plan) · 목표 · 만원 한도를 제 것으로 두지 않고 APEX_FP 를 부른다(5번)');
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
  is(/채우면|적으면|입력하면/.test(e0) && !/\d+만원이 남습니다/.test(e0), '숫자가 비면 셈하지 않고 「입력하면 계산됩니다」 라고 말한다(1번)');
  is(await p.evaluate(() => /입력하면 계산됩니다/.test(document.querySelector('.pane.on details.fp-deep[data-deep="2"]').textContent) && !/= -?\d+만원/.test(document.querySelector('.pane.on details.fp-deep[data-deep="2"]').textContent)), '「자세히」 도 숫자가 비면 셈 줄 대신 「입력하면 계산됩니다」');
  await p.click('text=견본(홍길동)'); await p.waitForTimeout(300);
  const st = [];
  for (let i = 0; i < 4; i++) st.push(await p.evaluate(i => { go(i); const m = document.querySelector('.pane.on'); return { need: m.querySelectorAll('.at-need,.at-pending').length, say: !!m.querySelector('.say img') && m.querySelector('.say span').innerText.length > 10, inp: m.querySelectorAll('.inp input').length }; }, i));
  is(st.every(x => x.need === 0), '견본으로 네 걸음 모두 「칸을 채우면」 없이 선다 — ' + st.map(x => x.need).join(','));
  is(st.every(x => x.say), '걸음마다 캐릭터가 한 줄로 말한다');
  is(st[0].inp === 4 && st[1].inp === 10 && st[2].inp === 0 && st[3].inp === 0, `칸은 그 걸음에 필요한 것만 — 목표 ${st[0].inp} · 진단 ${st[1].inp} · 처방 ${st[2].inp} · 실행 ${st[3].inp}`);

  console.log('[3] 숫자가 10장과 같다');
  const nc = await p.evaluate(() => { const c = APEX_FP.calc(ctx()); go(1); return { left: c.left, gap: c.gap, txt: document.querySelector('.pane.on .res').innerText.replace(/\s+/g, ' '), }; });
  is(nc.left === 80 && Math.round(nc.gap) === 143 && /매달 80만원이 남습니다/.test(nc.txt) && /143만원/.test(nc.txt), `진단 — 남는 ${nc.left} · 빈칸 ${Math.round(nc.gap)} (500 − 340 − 80 · 250 − 107)`);
  /* 고른 목표가 주소로 10장에 가서, 새 창의 실행 걸음과 10장의 실행 장이 같은 첫 줄을 낸다 */
  const mine = await p.evaluate(() => { S.goals = ['retire', 'house']; paint(); go(3); return document.querySelector('.pane.on section[data-slide="9"]').innerText.replace(/\s+/g, ' '); });
  const url = await p.evaluate(() => { const x = ctx(), q = new URLSearchParams({ grp:'재무', track:'fp' }); Object.keys(x).forEach(k => { if (x[k] != null && x[k] !== '') q.set(k, k === 'goals' ? x[k] : Math.round(x[k])); }); return '상담덱.html?' + q; });
  const d = await open('app/재무설계/' + url);
  const dk = await d.evaluate(() => { const t = []; [2, 4, 9].forEach(i => { open_('fp', i); t.push(document.getElementById('main').innerText.replace(/\s+/g, ' ')); }); return { t, goals: ctx.goals }; });
  is(/매달 80만원이 남아요/.test(dk.t[0]) && /143만원/.test(dk.t[1]), '같은 숫자로 연 10장의 3장 · 5장이 새 창과 같다(남는 80 · 빈칸 143)');
  const first = t => (t.match(/1 ([^ ]+ [^ ]+)/) || [])[1];
  is(dk.goals === 'retire,house' && first(dk.t[2]) && first(dk.t[2]) === first(mine), `고른 목표 순서가 10장 실행 장까지 같이 간다 — ${dk.goals} · 첫 줄 「${first(mine)}」`);
  await d.close();

  console.log('[8] 덱을 풀어 쉽게 · 그림');
  const im = await p.evaluate(() => { const ic = APEX_REPORT_ICONS, isI = e => !!e && Object.values(ic).includes(e.src);
    const slides = [].concat(...STEPS.map(s => s.slides)).sort((a, b) => a - b).join(','), out = [];
    for (let i = 0; i < 4; i++) { go(i); const m = document.querySelector('.pane.on');
      out.push({ cards: [...m.querySelectorAll('section.cd')].map(c => ({ im: isI(c.querySelector('.cd-h img.cd-im')), q: /^(먼저 여쭤보기|오늘 정리)/.test(c.querySelector('.cd-eb').textContent) ? true : !/[?？]$/.test(c.querySelector('.cd-t h3').textContent.trim()) && /^(진단|처방|현실|개요|실행)/.test(c.querySelector('.cd-eb').textContent),   /* 판 X756 — 1장 「먼저 여쭤보기」 · 10장 「오늘 정리」 는 일부러 묻는 장(니즈환기 · 클로징 · check-fpclose 가 잽니다). 나머지 여덟 장은 그대로 결론 */ note: !!c.querySelector('.cd-note') })),
        heads: [...m.querySelectorAll('.inp h4')].filter(h => !/마음 쓰이는/.test(h.textContent) && !/지표 여섯/.test(h.textContent)).map(h => isI(h.querySelector('img'))), say: isI(m.querySelector('.say img')) }); }
    return { slides, n: APEX_FP.n, steps: [...document.querySelectorAll('#steps .step')].map(b => isI(b.querySelector('img'))), goals: (go(0), [...document.querySelectorAll('.goal')].map(b => isI(b.querySelector('img')))), out,
      deck: /상담덱\.html|show10|<iframe/.test(document.documentElement.outerHTML) }; });
  const cards = [].concat(...im.out.map(o => o.cards));
  is(im.slides === [...Array(im.n).keys()].join(','), `10장 열 장이 네 걸음에 다 풀려 있다 — ${im.slides}`);
  is(im.steps.length === 4 && im.steps.every(Boolean) && im.goals.length === 6 && im.goals.every(Boolean), '걸음 단추 넷 · 목표 여섯에 그림');
  is(cards.length === im.n && cards.every(c => c.im), `카드 ${cards.length}장마다 3D 그림`);
  is(im.out.every(o => o.say && o.heads.every(Boolean)), '걸음마다 캐릭터 줄 · 칸 묶음 머리에 그림');
  is(cards.every(c => c.q), '카드 머리는 갈래 이름(진단 1 · 현금흐름 …) + 결론 한 문장(물음 아님 · 판 X702)');
  is(cards.every(c => c.note), '카드마다 설계사 메모 「🗣 먼저 물어보기」');
  is(!im.deck, '따로 덱(상담덱 · iframe)을 열지 않는다 — 같은 창의 「보여 주기」');
  await p.evaluate(() => go(1)); await p.click('.top .tb.pri'); await p.waitForTimeout(200);
  const sh0 = await p.evaluate(() => ({ open: !!document.getElementById('show'), n: document.querySelector('.sh-n').textContent, i: document.querySelector('#show section.cd').dataset.slide, note: getComputedStyle(document.querySelector('#show .cd-note')).display, inp: !document.querySelector('#show input:not([data-knob])') }));
  is(sh0.open && sh0.n === `3 / ${im.n}` && sh0.i === '2', `보여 주기가 지금 걸음(② 진단)의 첫 카드에서 열린다 — ${sh0.n} · ${sh0.i}장`);
  is(sh0.note === 'none' && sh0.inp, '보여 주기에는 설계사 메모 · 입력 칸이 안 보인다');
  const seq = []; for (let j = 0; j < im.n; j++) { seq.push(await p.evaluate(() => document.querySelector('#show section.cd').dataset.slide)); await p.keyboard.press('ArrowRight'); }
  is(seq.join(',') === ['2', '3', '4', '5', '6', '7', '8', '9', '9', '9'].join(','), '→ 로 진단부터 실행까지 차례로 넘어간다(끝에서 멈춤) — ' + seq.join(','));
  await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(100);
  const kb = await p.evaluate(() => { const k = document.querySelector('#show [data-knob="r"]'); if (!k) return 'no-knob'; const before = document.querySelector('#show section.cd').innerText; k.value = '7'; k.dispatchEvent(new Event('input', { bubbles: true })); k.dispatchEvent(new Event('change', { bubbles: true })); return before !== document.querySelector('#show section.cd').innerText; });
  is(kb === true, '보여 주기에서 금리를 바꾸면 그 자리에서 다시 셈한다(7장 집 · 대출) — ' + kb);
  await p.keyboard.press('Escape'); await p.waitForTimeout(100);
  is(await p.evaluate(() => !document.getElementById('show') && !document.body.classList.contains('showing')), 'Esc 로 닫힌다');

  console.log('[9] 자세히 — 전문가 속을 쉽게');
  const dp = await p.evaluate(() => { const out = []; for (let i = 0; i < 4; i++) { go(i); document.querySelectorAll('.pane.on details.fp-deep').forEach(d => {
      out.push({ i: d.dataset.deep, h: [...d.querySelectorAll('.fp-db h5')].map(h => h.textContent.trim()), how: (d.querySelector('.fp-db ul') || {}).textContent || '',
        words: [...d.querySelectorAll('dd')].map(e => e.textContent), txt: d.textContent }); }); } return out; });
  is(dp.length === im.n && dp.every(d => ['계산 근거', '용어 풀이', '실행 가이드', '유의 사항'].every(t => d.h.includes(t))), `카드 ${dp.length}장마다 「🔍 자세히」 넷(셈 · 어려운 말 · 할 일 · 조심)`);
  const how2 = (dp.find(d => d.i === '2') || {}).how || '', how4 = (dp.find(d => d.i === '4') || {}).how || '', how7 = (dp.find(d => d.i === '7') || {}).how || '';
  is(/500만원/.test(how2) && /340만원/.test(how2) && /= 80만원/.test(how2) && /16%/.test(how2), '셈 줄에 고객 숫자 — 남는 돈 = 500 − 340 − 80 = 80 · 16%');
  is(/90만원/.test(how4) && /모름\(제외하고 계산\)/.test(how4) && /107만원/.test(how4) && /143만원/.test(how4), '노후 빈칸 셈 — 국민연금 90 + 퇴직연금(모름은 빼고 셈이라고 밝힘) + 쌓인 연금 → 107 · 빈칸 143');
  /* 앞 [8] 에서 금리 손잡이를 7% 로 돌려 두었습니다 — 셈 줄의 두 금액이 그 카드 겉의 금액과 같은지 봅니다(같은 셈 · 손잡이까지) */
  const card7 = await p.evaluate(() => { go(2); return document.querySelector('.pane.on section[data-slide="7"]').innerText.replace(/\s+/g, ' '); });
  const m7 = [...how7.matchAll(/= ((?:\d+억 ?)?[\d,]+만원)/g)].map(x => x[1]);
  is(m7.length === 2 && m7.every(v => card7.indexOf(v) >= 0) && /연 7%/.test(how7), '집 · 대출 셈 줄의 두 금액이 카드 겉과 같다(손잡이 금리 7% 까지) — ' + m7.join(' · '));
  is(dp.every(d => d.words.every(t => !/\d/.test(t))), '어려운 말 풀이에 숫자(한도 · 세율 · 나이)가 없다(2번)');
  is(dp.every(d => !/세액공제|과세|비과세|세제|세금 혜택/.test(d.txt) || /요건 충족 시/.test(d.txt)), '세금 말이 나오는 카드에는 「요건 충족 시」');
  is(dp.every(d => !/보험금|사망|진단비|실손|보장(?!하지)/.test(d.txt)), '보험 말이 없다(판 X664)');
  await p.evaluate(() => { go(1); document.querySelector('.pane.on details.fp-deep[data-deep="2"]').open = true; }); await p.waitForTimeout(80);
  await p.fill('#i_income', '520'); await p.waitForTimeout(120);
  const kept = await p.evaluate(() => { const d = document.querySelector('.pane.on details.fp-deep[data-deep="2"]'); return { open: d.open, how: d.querySelector('ul').textContent }; });
  is(kept.open && /520만원/.test(kept.how), '숫자를 고치면 펼친 채로 셈 줄이 바로 바뀐다 — 520');
  await p.fill('#i_income', '500'); await p.waitForTimeout(80);
  await p.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
  is(await p.evaluate(() => [...document.querySelectorAll('details.fp-deep')].every(d => d.open)), '인쇄에는 「자세히」 를 다 펴서 낸다');
  await p.evaluate(() => window.dispatchEvent(new Event('afterprint')));
  await p.evaluate(() => showOpen(4)); await p.waitForTimeout(80);
  is(await p.evaluate(() => { const d = document.querySelector('#show details.fp-deep'); return !!d && getComputedStyle(d).display !== 'none'; }), '보여 주기에서도 「자세히」 를 펼 수 있다(고객이 물을 때)');
  await p.evaluate(() => showClose());

  console.log('[10] 믿을 수 있는 체계 — 결론 · 한 벌 · 줄맞춤');
  const ds = await p.evaluate(() => { const out = { head: [], grade: [], box: new Set(), h3: new Set(), fin: [], money: [], tl: [], emo: [], kpi: [] };
    const emoji = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u, L = r => Math.round(r.left), Rr = r => Math.round(r.right);
    for (let i = 0; i < 4; i++) { go(i); const m = document.querySelector('.pane.on');
      m.querySelectorAll('section.cd').forEach(c => { const cs = getComputedStyle(c), h = c.querySelector('.cd-t h3');
        out.head.push({ i: +c.dataset.slide, t: h.textContent.trim() }); out.box.add(cs.paddingTop + cs.paddingLeft + cs.borderRadius); out.h3.add(getComputedStyle(h).fontSize);
        c.querySelectorAll('.chip').forEach(e => out.grade.push(e.textContent.trim()));
        const hv = [...c.querySelectorAll('.hb-v')].map(e => Rr(e.getBoundingClientRect())); if (hv.length) out.money.push(new Set(hv).size);
        const tt = [...c.querySelectorAll('.tl-t')].map(e => L(e.getBoundingClientRect()) + ':' + Rr(e.getBoundingClientRect())); if (tt.length) out.tl.push(new Set(tt).size);
        c.querySelectorAll('.kpis').forEach(k => { const b = [...k.querySelectorAll('.kpi b')].map(e => getComputedStyle(e).fontSize); out.kpi.push(new Set(b).size); });
        if (emoji.test(h.textContent)) out.emo.push(c.dataset.slide); });
      const fi = [...m.querySelectorAll('.inp .fi')].map(e => L(e.getBoundingClientRect()) + ':' + Rr(e.getBoundingClientRect())); if (fi.length) out.fin.push(new Set(fi).size);
      m.querySelectorAll('.next button, .unk').forEach(b => { if (emoji.test(b.textContent)) out.emo.push(b.textContent.trim()); }); }
    document.querySelectorAll('.top .tb, .step').forEach(b => { if (emoji.test(b.textContent)) out.emo.push(b.textContent.trim()); });
    const css = [...document.querySelectorAll('style')].map(s => s.textContent).join('\n'), pr = (css.match(/@media print\{[\s\S]*?\n\}/) || [''])[0];
    return { head: out.head, grade: [...new Set(out.grade)], box: out.box.size, h3: out.h3.size, fin: out.fin, money: out.money, tl: out.tl, kpi: out.kpi, emo: out.emo,
      tnumPrint: /tabular-nums|tnum/.test(pr) || /^[^@]*\{[^}]*(tabular-nums|"tnum")/m.test(css.replace(/@media screen\{[^\n]*\}\}?/g, '')), GRADE: Object.values(APEX_FP.GRADE) }; });
  const H = i => (ds.head.find(x => x.i === i) || {}).t || '';
  is(/80만원/.test(H(2)) && /143만원/.test(H(4)) && /10년/.test(H(5)) && /2억 \d/.test(H(7)) && /\d+개/.test(H(3)) && /^세 가지 중/.test(H(9)),   /* 판 X756 — 실행 카드는 클로징(「세 가지 중, 마음 편한 쪽을 골라 주세요」 · 남는 돈이 없을 때만 「가장 먼저」) */
    '카드 제목이 결론 — 진단 「매달 80만원이 남습니다」 · 노후 「143만원이 부족」 · 일정 「10년」 · 대출 「2억 …」 · 지표 「N개가 양호」 · 오늘 정리 「세 가지 중」');
  is(ds.grade.length > 0 && ds.grade.every(g => ds.GRADE.includes(g)), '판정 말은 한 벌 — ' + ds.grade.join(' · '));
  is(ds.box === 1 && ds.h3 === 1, `카드 열 장의 안쪽 여백 · 둥글기 · 제목 크기가 같다 (여백 ${ds.box}벌 · 제목 ${ds.h3}벌)`);
  is(ds.fin.length === 2 && ds.fin.every(n => n === 1), '입력 칸이 걸음마다 한 줄 선에 선다(왼쪽 끝 · 너비 같음) — ' + ds.fin.join(','));
  is(ds.money.length > 0 && ds.money.every(n => n === 1), '가로 막대의 금액이 오른쪽 끝 한 선에 선다 — ' + ds.money.join(','));
  is(ds.tl.length > 0 && ds.tl.every(n => n === 1), '나이 시간표의 줄들이 같은 시작 · 끝에 선다 — ' + ds.tl.join(','));
  is(ds.kpi.every(n => n === 1), '한 줄의 한눈 숫자는 같은 크기');
  is(!ds.emo.length, '카드 제목 · 단추 · 걸음에 이모지가 없다' + (ds.emo.length ? ' — ' + ds.emo.slice(0, 3).join(' / ') : ''));
  is(!ds.tnumPrint, '숫자 폭 맞춤(tabular-nums)은 @media screen 안에만 — 인쇄 PDF 를 다시 읽을 수 있게(4-1번)');

  console.log('[11] 판 X725 「C로 가주고 … 왜 가입해야되는지 명확하고 직관적이게 … 모든 창들을」');
  const FIN = fs.readFileSync(path.join(ROOT, 'app/finance.html'), 'utf8'), PB = fs.readFileSync(path.join(ROOT, 'app/재무설계/pb-theme.css'), 'utf8');
  is(/href="pb-theme\.css"/.test(NC) && /href="재무설계\/pb-theme\.css"/.test(FIN) && /<style id="finPbTheme">/.test(FIN),
    '두 계산기가 같은 옷 한 벌(pb-theme.css)을 입는다 — 새 창 · 옛 창(finPbTheme)');
  is(/--pb-navy:/.test(PB) && !/--pb-[a-z0-9]+\s*:/.test(NC.replace(/var\(--pb-[a-z0-9]+\)/g, '')) && !/--pb-[a-z0-9]+\s*:/.test(FIN.replace(/var\(--pb-[a-z0-9]+\)/g, '')),
    '색 이름(--pb-*)은 pb-theme.css 한 곳에서만 정한다(5번)');
  const wy = await p.evaluate(() => { const o = []; for (let i = 0; i < 4; i++) { go(i); document.querySelectorAll('.pane.on section.cd').forEach(c => { const w = c.querySelector('.why');
      o.push({ i: +c.dataset.slide, t: w ? w.textContent.replace(/\s+/g, ' ') : '' }); }); }
    const w = document.querySelector('.why'), k = w && w.querySelector('b.k');
    const rgb = s => (s.match(/\d+(\.\d+)?/g) || []).slice(0, 3).map(Number), lum = c => { const a = c.map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * a[0] + .7152 * a[1] + .0722 * a[2]; };
    const cr = (f, g) => { const A = lum(rgb(f)), B = lum(rgb(g)); return (Math.max(A, B) + .05) / (Math.min(A, B) + .05); };
    return { o, cr: k ? cr(getComputedStyle(k).color, getComputedStyle(w).backgroundColor) : 0 }; });
  const noWhy = wy.o.filter(x => !x.t).map(x => x.i), noNum = wy.o.filter(x => x.i > 0 && x.i < 8 && !/\d/.test(x.t)).map(x => x.i);
  is(wy.o.length === 10 && !noWhy.length, '카드 열 장마다 「왜 지금 준비해야 할까요」 한 줄' + (noWhy.length ? ' — 빠짐 ' + noWhy.join(',') : ''));
  is(!noNum.length, '그 줄은 고객 숫자로 말한다(지어낸 말 아님 · 8 통장 · 9 는 바로 위 세 숫자를 가리킴)' + (noNum.length ? ' — 숫자 없음 ' + noNum.join(',') : ''));
  const WT = wy.o.map(x => x.t).join(' ');
  is(!/보험금|사망|진단비|실손|보장|비과세 상품/.test(WT), '「왜」 줄에 보험 · 세금 결론 말이 없다(판 X664 · 2번)');
  is(/단순 합계/.test(WT) && /5억 1,\d{3}만원/.test(WT), '합계는 「단순 합계」 라 밝힌다 — 은퇴 후 비는 돈 월 × 12 × 해');
  is(wy.cr >= 4.5, `금색 글자가 그 바탕에서 읽힌다 (대비 ${wy.cr.toFixed(2)})`);
  const c9 = await p.evaluate(() => { go(3); return document.querySelector('.pane.on section[data-slide="9"]').textContent; });
  is(/기다리면 커지는 숫자[\s\S]*\d[\s\S]*만원/.test(c9), '실행 카드 맨 위에 「기다리면 커지는 숫자」 — 고객 숫자 셋');
  await p.evaluate(() => showOpen(8)); await p.waitForTimeout(80);
  is(await p.evaluate(() => [...document.querySelectorAll('#show .ws')].every(e => getComputedStyle(e).display === 'none') && !!document.querySelector('#show .why')),
    '보여 주기는 설계사용 칸(.ws)을 숨기고 「왜」 줄은 보인다');
  await p.evaluate(() => showClose());
  const fresh = await open('app/재무설계/계산기.html', { width: 1440, height: 900 });
  is(await fresh.evaluate(() => document.body.classList.contains('memo-off')), '설계사 메모는 처음에 접혀 있다(고객 화면이 깨끗하게)');
  await fresh.close();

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
  /* 판 X822 — 사장님 말씀 (2026-12-11) 「새 재무설계 계산기를 한번에 사용할수 있도록」 → 계산기를 한 화면(메뉴 하나 · 팩트파인딩)으로 합치며
     따로 여는 「🆕 새 계산기」 단추는 내렸습니다. 새 창 · 숫자 잇기 · 선배 도구는 그대로라 여는 자(ncOpen)로 엽니다 */
  is(!fi.vis, '옛 계산기 맨 위 「🆕 새 계산기」 단추는 안 보인다 — 한 화면으로 (판 X822)');
  await f.evaluate(() => ncOpen()); await f.waitForTimeout(1300);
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
  console.log('\n✓ check-newcalc — 새 계산기가 네 걸음으로 서고, 10장이 그 안에 풀려 그림과 함께 섭니다');
})().catch(e => { console.error(e); process.exit(1); });
