/* check-fpclose — 재무설계 10장이 니즈환기에서 시작해 클로징으로 끝나나 (판 X751)

   사장님 말씀 (2026-12-06) 「자 발표덱에 있는 상담자료 고객에게 <b>니즈환기 그리고 클로징까지</b> 제대로 만들고 싶어」.
   손대기 전: 첫 장은 차례 소개(「열 장으로 정리했어요」), 끝 장은 통보(「이 순서로 하시면 됩니다」) —
   고객이 자기 입으로 필요를 말하는 장도, 고르게 해서 마무리하는 장도 없었습니다.

   재는 것 (이름이 아니라 <b>눈에 보이는 결과</b>로 — CLAUDE.md 8번)
     [1] 한 곳 — 물음 · 세 안을 그리는 것은 apex-fp10.js 하나, 상담덱 · 새 계산기는 그것을 부른다(5번)
     [2] 니즈환기 — 1장에 물음 셋(생활비 · 마음 쓰이는 것 · 준비 점수)이 눌리고, 고른 생활비로 <b>뒤 장 셈이 다시 선다</b>
     [3] 클로징 — 10장에 고객이 한 말이 그대로 · 「지금 이대로」 와 세 안이 같은 자(30일 중 며칠)로 · 고르면 「오늘」 칸이 그 안을 말한다
     [4] 지어내지 않고 재촉하지 않는다 — 남는 돈이 없으면 안을 세우지 않는다 · 「오늘 안 고르셔도」 · 「심사 결과에 따릅니다」 · 「예시」
     [5] 새 계산기 「보여 주기」 에서도 같은 장 · 같은 누름 · 같은 숫자
     [6] 발표자 창도 답을 받는다(같은 줄로 보냄)
   ⚠ 바깥을 한 번도 안 부릅니다. 한 장 = 한 화면은 check-fp10 이 잽니다(거기서 또 세지 않음 · 5번). */
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const bad = [];
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad.push(m); };
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const Q = '&income=500&spend=300&insPay=40&loanPay=80&debt=15000&age=45&rage=60&goal=250&nps=90&pacc=6000&kid=10&emerg=500&edu=80';

console.log('[1] 한 곳 (정적)');
const FPJ = rd('app/재무설계/apex-fp10.js'), DK = rd('app/재무설계/상담덱.html'), NC = rd('app/재무설계/계산기.html');
is(/function askHTML\(/.test(FPJ) && /function closeHTML\(/.test(FPJ) && /function closeOpts\(/.test(FPJ), 'apex-fp10.js 에 물음 · 세 안 · 클로징이 한 벌');
is(/FP\.askHTML\(x\)/.test(NC) && /FP\.closeHTML\(x\)/.test(NC) && !/fp-opts|fp-said|class="fp-q"/.test(NC), '새 계산기는 그것을 부르고 제 것을 따로 그리지 않는다');
is(!/fp-opts|fp-said|class="fp-q"/.test(DK) && /data-ask/.test(DK), '상담덱도 따로 그리지 않고 누름(data-ask)만 받는다');
is(/ask:\{goal:ctx\.goal, goals:ctx\.goals, score:ctx\.score, pick:ctx\.pick\}/.test(DK) && /if \(d\.ask\) Object\.assign\(ctx, d\.ask\)/.test(DK), '[6] 발표자 창과 같은 줄(BroadcastChannel)로 답까지 보낸다 · 받는다');

(async () => {
  const { chromium } = require('playwright');
  const b = await chromium.launch(); const errs = [];
  const open = async (url, vp) => { const p = await b.newPage({ viewport: vp || { width: 1366, height: 768 } }); p.on('pageerror', e => errs.push(e.message));
    await p.route('**://**', r => /^file:/.test(r.request().url()) ? r.continue() : r.abort()); await p.goto(url); await p.waitForTimeout(800); return p; };
  const D = 'file://' + path.join(ROOT, 'app/재무설계/상담덱.html') + '?grp=' + encodeURIComponent('재무');
  const txt = p => p.evaluate(() => document.getElementById('main').innerText.replace(/\s+/g, ' '));

  console.log('[2] 니즈환기 — 1장');
  const p = await open(D + Q);
  const q = await p.evaluate(() => ({ h: document.querySelector('main h2').innerText.replace(/\s+/g, ' '), goal: document.querySelectorAll('[data-ask="goal"]').length,
    goals: document.querySelectorAll('[data-ask="goals"]').length, score: document.querySelectorAll('[data-ask="score"]').length, on: (document.querySelector('[data-ask="goal"].on') || {}).textContent || '',
    note: A.note('fp', 0) }));
  is(/[?？]\s*$/.test(q.h) && q.goal >= 3 && q.goals === 6 && q.score === 10, `첫 장이 묻는다 — 「${q.h}」 · 생활비 ${q.goal}칸 · 걱정 ${q.goals}칸 · 점수 ${q.score}칸`);
  is(/250/.test(q.on), '고객이 적어 온 생활비(250만원)가 이미 눌려 있다 — 지어 고르지 않는다');
  is(q.note && /\?$/.test(q.note.ask) && /대신 골라 드리지 않아요/.test(q.note.warn), '화법 노트 — 묻는 말 · 「대신 골라 드리지 않아요」');
  await p.click('[data-ask="goal"][data-v="300"]'); await p.click('[data-ask="goals"][data-v="house"]'); await p.click('[data-ask="goals"][data-v="retire"]'); await p.click('[data-ask="score"][data-v="4"]');
  const ord = await p.evaluate(() => [...document.querySelectorAll('[data-ask="goals"].on')].map(b => b.dataset.v + (b.querySelector('i') || {}).textContent).join(','));
  is(ord === 'retire2,house1', `누른 순서가 번호로 선다 — ${ord}`);
  await p.evaluate(() => open_('fp', 4)); const t5 = await txt(p);
  /* 견본: 준비 = 90 + 6000/(30×12) ≈ 107 → 목표 300 이면 빈칸 193 · 30일 중 11일 */
  is(/193/.test(t5) && /30일 중 11일/.test(t5), '고른 생활비(300만원)로 5장 빈칸이 다시 선다 — 193만원 · 30일 중 11일');

  console.log('[3] 클로징 — 10장');
  await p.evaluate(() => open_('fp', 9)); const t10 = await txt(p);
  const o = await p.evaluate(() => { const c = APEX_FP.calc(ctx); return { O: APEX_FP.closeOpts(c), base: APEX_FP.daysOf(c.have, c.goal), pen: APEX_FP.rxPen(c, {}).pm, left: c.left,
    h: document.querySelector('main h2').innerText.replace(/\s+/g, ' '), cards: [...document.querySelectorAll('.fp-op')].map(b => b.querySelector('.fp-op-t').innerText + ' ' + b.innerText.replace(/\s+/g, ' ')), note: A.note('fp', 9) }; });
  is(/한 달 300만원이면 편하다/.test(t10) && /1 집 · 대출/.test(t10) && /2 노후 생활비/.test(t10) && /지금 준비 4점/.test(t10), '1장에서 한 말이 그대로 — 300만원 · 1 집 · 대출 · 2 노후 생활비(누른 순서) · 4점');
  is(/골라 주세요/.test(o.h) && o.cards.length === 4 && /^지금 이대로/.test(o.cards[0]) && /가볍게/.test(o.cards[1]) && /권장/.test(o.cards[2]) && /든든하게/.test(o.cards[3]), '「지금 이대로」 를 맨 앞에 두고 세 안 — ' + o.cards.map(c => c.split(' ')[0]).join(' · '));
  is(o.O[0].pm === 0 && o.O[0].days === o.base && new RegExp('30일 중 ' + o.base + '일').test(o.cards[0]), `「지금 이대로」 는 5장과 같은 자 — 30일 중 ${o.base}일`);
  is(o.O.every((x, i) => !i || (x.pm > o.O[i - 1].pm && x.days >= o.O[i - 1].days)) && o.O.every(x => x.pm <= o.left), '넣는 돈이 클수록 채워지는 날이 줄지 않고 · 어느 안도 남는 돈을 넘지 않는다');
  is(o.O[2].pm === Math.min(Math.floor(o.left / 5) * 5, Math.max(5, Math.round(o.pen / 5) * 5)) && /남는 돈 80만원 기준/.test(o.cards[2]), `권장 = 처방 ① 의 연금 몫(${o.pen}만원 → ${o.O[2].pm}만원) · 「남는 돈 기준」 이라고 밝힌다`);
  is(/오늘 안 고르셔도 괜찮아요/.test(t10), '고르기 전 「오늘」 칸 — 「오늘 안 고르셔도 괜찮아요」');
  await p.click('.fp-op[data-v="2"]'); const t10b = await txt(p);
  is(/고르신 「권장 · 월 \d+만원」/.test(t10b) && (await p.evaluate(() => document.querySelectorAll('.fp-op.on').length)) === 1, '고르면 「오늘」 칸이 그 안을 말한다 — 「권장 · 월 N만원」 으로 제안서 표');
  await p.click('.fp-op[data-v="2"]'); is(/오늘 안 고르셔도/.test(await txt(p)), '같은 칸을 다시 누르면 고름이 풀린다');
  is(o.note && /\?$/.test(o.note.ask) && /재촉하지 않아요/.test(o.note.warn), '화법 노트 — 묻는 말 · 「재촉하지 않아요」');
  const ob = await p.evaluate(() => A.LESSONS.fp.obj.map(x => x[0]).join(' '));
  is(/생각해 볼게요/.test(ob) && /부담/.test(ob) && /다른 데도/.test(ob), '클로징에서 나오는 말 셋(생각해 볼게요 · 부담돼요 · 다른 데도)에 답이 있다');

  console.log('[4] 지어내지 않는다 · 재촉하지 않는다');
  const src = await p.evaluate(() => (document.querySelector('main .at-src') || {}).innerText || '');
  is(/심사 결과에 따릅니다/.test(t10) && /예시/.test(src) && /확정 금액이 아닙니다/.test(src), '「심사 결과에 따릅니다」 · 받는 돈은 「예시」 · 「확정 금액이 아닙니다」');
  await p.close();
  const p2 = await open(D + Q.replace('spend=300', 'spend=420'));
  await p2.evaluate(() => open_('fp', 9)); const t0 = await txt(p2);
  is(!(await p2.evaluate(() => document.querySelectorAll('.fp-op').length)) && /남는 돈이 생기면 세 안을 셉니다/.test(t0), '남는 돈이 없으면 안을 세우지 않고 그렇다고 말한다(1번)');
  await p2.close();
  const p3 = await open(D + '&age=45');
  await p3.evaluate(() => open_('fp', 9)); const t3 = await txt(p3);
  is(!(await p3.evaluate(() => document.querySelectorAll('.fp-op').length)) && /채우면 세 안을 셉니다/.test(t3) && /한 달 생활비 — 아직/.test(t3), '숫자가 비면 안 · 한 말을 지어 채우지 않는다 — 「채우면」 · 「아직」');
  await p3.close();

  console.log('[5] 새 계산기 「보여 주기」');
  const n = await open('file://' + path.join(ROOT, 'app/재무설계/계산기.html') + '?' + Q.slice(1) + '&show=0', { width: 1440, height: 900 });
  const n0 = await n.evaluate(() => ({ eb: (document.querySelector('#show .cd-eb') || {}).textContent, q: document.querySelectorAll('#show .fp-q').length }));
  is(/먼저 여쭤보기/.test(n0.eb) && n0.q === 3, '보여 주기 첫 장 = 「먼저 여쭤보기」 · 물음 셋');
  await n.click('#show [data-ask="goals"][data-v="emerg"]'); await n.click('#show [data-ask="score"][data-v="6"]');
  await n.evaluate(() => { SH.k = showList().length - 1; showPaint(); }); await n.waitForTimeout(150);
  await n.click('#show .fp-op[data-v="1"]'); await n.waitForTimeout(150);
  const n9 = await n.evaluate(() => ({ eb: document.querySelector('#show .cd-eb').textContent, t: document.querySelector('#show').innerText.replace(/\s+/g, ' '), k: document.querySelectorAll('#show .kpi').length }));
  is(/오늘 정리/.test(n9.eb) && /1 비상금/.test(n9.t) && /지금 준비 6점/.test(n9.t) && /고르신 「가볍게 · 월 \d+만원」/.test(n9.t), '보여 주기 끝 장 = 「오늘 정리」 — 한 말 · 고른 안이 이어진다');
  is(/기다리면 커지는 숫자/.test(n9.t) && n9.k >= 3, '「기다리면 커지는 숫자」 셋은 끝 장에 그대로');
  await n.close();

  is(errs.length === 0, '안 터졌다' + (errs.length ? ' — ' + errs[0] : ''));
  await b.close();
  if (bad.length) { console.error(`\n✗ check-fpclose — 고칠 자리 ${bad.length}곳`); process.exit(1); }
  console.log('\n✓ check-fpclose — 10장이 고객의 말로 시작해 고객의 고름으로 끝납니다');
})().catch(e => { console.error(e); process.exit(1); });
