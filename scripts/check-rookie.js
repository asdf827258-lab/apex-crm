/* check-rookie — 신입 3개월차가 혼자 끝까지 갈 수 있나 (판 X671)

   사장님 말씀 (2026-12-01) 「이게 신입 3개월차가 할수 있는지 부터 점검해」 → 「전부다해」.
   재어 보니 ① 주거비 칸에 150만원을 「1500000」(원)으로 적으면 매달 150억으로 셌고 경고가 0 ·
   ② 첫 화면 단추 33개에 같은 문이 셋씩 겹침 · ③ 쉬운 상담 14장 중 할 말(메모)이 5장뿐 ·
   ④ 상속 · 부동산 · 종합 재무설계의 어려운 말 열 개가 풀이표에 없었습니다.

   재는 것
     [1] 만원 칸 — 원으로 적으면 그 자리에서 알리고, 누르면 만원으로 바꾼다 · 값을 몰래 안 고친다 ·
         「만」 이나 「/월」 이 붙은 돈 칸이 다 표(FIN_MAN)에 있다 · 그 칸 이름표마다 「만」 이 보인다
     [2] 쉬운 상담도 같은 경고
     [3] 신입 길 — 숫자가 비면 첫 화면 단추가 열둘 이하(메뉴 목차는 빼고 셈) · 맨 위 큰 단추 하나가 쉬운 상담 · 메뉴(목차)는 늘 보임(판 X815) ·
         숫자가 들어오면 메뉴가 다시 선다
     [4] 쉬운 상담 열네 장 모두 「🗣 이렇게」 할 말이 서고 · 묻는 말(?)이 들어 있고 · 세율 · 한도 같은 숫자를 안 적고 ·
         발표(메모 끔)에서는 숨는다
     [5] 어려운 말 열 개가 풀이표(FIN_TERMS)에 있고 · 숫자를 안 적는다(2번)
   ⚠ 바깥을 한 번도 안 부릅니다. */
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const bad = [];
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad.push(m); };
const FIN = fs.readFileSync(path.join(ROOT, 'app', 'finance.html'), 'utf8');

console.log('[5] 어려운 말 풀이 (정적)');
const NEWT = ['과세표준', '누진공제', '연부연납', '법정상속분', '실효세율', '인적공제', '일괄공제', '동거주택', '원리금균등', '추가납입'];
const tt = FIN.slice(FIN.indexOf('var FIN_TERMS={'), FIN.indexOf('};', FIN.indexOf('var FIN_TERMS={')));
const got = NEWT.map(k => (tt.match(new RegExp("'" + k + "':'([^']+)'")) || [])[1]);
is(got.every(Boolean), '열 개가 풀이표에 있다 — 빠짐: ' + (NEWT.filter((k, i) => !got[i]).join(',') || '없음'));
is(got.every(d => d && !/\d/.test(d)), '풀이에 숫자(한도 · 세율)가 없다(2번)');

(async () => {
  const { chromium } = require('playwright');
  const b = await chromium.launch(); const errs = [];
  const open = async (rel, vp) => { const p = await b.newPage({ viewport: vp || { width: 1440, height: 900 } }); p.on('pageerror', e => errs.push(rel + ': ' + e.message)); p.on('dialog', d => d.accept());
    await p.route('**://**', r => /^file:/.test(r.request().url()) ? r.continue() : r.abort()); await p.goto('file://' + path.join(ROOT, rel)); await p.waitForTimeout(1300); return p; };

  console.log('[3] 신입 길 — 첫 화면');
  const f = await open('app/finance.html');
  const s0 = await f.evaluate(() => { const vis = e => { const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 && r.top < innerHeight && r.bottom > 0 && getComputedStyle(e).visibility !== 'hidden'; };
    const big = document.querySelector('#finEmptyCard .fe-b button');
    /* 판 X815 — 사장님 말씀 2026-12-10 「내가 만든 메뉴들 하나도 안 보이고 … 어디에 있는지 하나도 안보이잖아」. 메뉴 목차는 빈 화면에서도 늘 섭니다 —
       그래서 열둘은 목차 <b>밖</b>의 단추만 셉니다(신입에게 한 길 · 목차는 어디에 무엇이 있는지 보이는 지도) */
    return { n: [...document.querySelectorAll('button,a,[onclick]')].filter(e => !e.closest('.top-tab-grid')).filter(vis).length, first: big ? big.getAttribute('onclick') : '', bigH: big ? Math.round(big.getBoundingClientRect().height) : 0,
      menu: (() => { const g = document.querySelector('.top-tab-grid'); return !!g && getComputedStyle(g).display !== 'none'; })(), road: !!document.querySelector('#finEmptyCard .fe-road'),
      on: (document.querySelector('.tab-pane.on') || {}).id, nx: (() => { const x = document.querySelector('.tab-pane.on .ffp-next'); return x && vis(x) ? Math.round(x.getBoundingClientRect().height) : 0; })() }; });
  is(s0.n <= 12, '숫자가 비면 첫 화면 단추가 열둘 이하(목차 밖) — ' + s0.n + '개 (손대기 전 33개)');
  /* 판 X822 — 사장님 말씀 (2026-12-11) 「고객 팩트파인딩은 가족구성원 소득 /지출 / 대출 / 생활비 / 등 큰 틀로」 → 빈 계산기의 한 길은 이제 팩트파인딩 첫 칸(가족)입니다.
     신입 길 카드(숫자가 모자란 채 다른 화면을 누르면 서는 안내)도 첫 단추가 팩트파인딩입니다 */
  /* 판 X828 — 사장님 말씀 (2026-12-12) 「처음에는 정보 전달 먼저 하고 … 질문하는것들이 너무 많아」 → 빈 계산기의 첫 화면은 「오늘 시장 · 상품」,
     한 길은 그 화면 위의 「내 상황 6문항 →」 큰 단추 · 신입 길 카드의 첫 단추도 6문항입니다 */
  is(s0.on === 'tab-ptoday' && s0.nx >= 52, '빈 계산기 첫 화면이 「오늘 시장 · 상품」 이고 「6문항 →」 큰 단추가 창 안에 선다 — ' + s0.on + ' · ' + s0.nx + 'px');
  is(/pquick/.test(s0.first || '') && s0.road, '신입 길 카드의 첫 단추가 「내 상황 6문항」 이고 세 걸음이 적혀 있다');
  is(s0.menu, '메뉴(목차)는 숫자가 비어도 늘 보인다 (판 X815)');
  /* 판 X822 — 빈 계산기는 팩트파인딩 화면이라 신입 길 카드가 가려져 있습니다. 카드 단추는 판에서 누릅니다 */
  await f.evaluate(() => document.querySelector('#finEmptyCard .fe-tools').click()); await f.waitForTimeout(200);
  is(await f.evaluate(() => getComputedStyle(document.querySelector('.top-tab-grid')).display !== 'none'), '「메뉴 전부 보기」 를 누르면 메뉴가 선다');
  await f.evaluate(() => document.querySelector('#finEmptyCard .fe-tools').click());

  console.log('[1] 만원 칸');
  const u = await f.evaluate(() => {
    const e = document.getElementById('s_housing'); e.value = '1500000'; e.dispatchEvent(new Event('input', { bubbles: true }));
    const w = document.getElementById('fuw_s_housing'), kept = e.value;
    if (w) w.querySelector('button').click();
    const after = e.value, gone = !document.getElementById('fuw_s_housing');
    const money = [...document.querySelectorAll('.sidebar input[type=number]')].filter(x => { const l = x.closest('.sf') && x.closest('.sf').querySelector('label'); return l && /만|\/월/.test(l.textContent) && !/%|세\b|년\)|원\/달러/.test(l.textContent); });
    const miss = money.filter(x => !finManKind(x.id)).map(x => x.id);
    const noMan = ['month', 'year', 'asset'].reduce((a, k) => a.concat(FIN_MAN[k]), []).filter(id => { const x = document.getElementById(id), l = x && x.closest('.sf') && x.closest('.sf').querySelector('label'); return l && !/만/.test(l.textContent); });
    return { warn: !!w && /원으로 적으셨나요/.test(w.textContent), kept, after, gone, miss, noMan };
  });
  is(u.warn && u.kept === '1500000', '주거비에 1500000 을 적으면 「원으로 적으셨나요?」 가 서고, 값은 몰래 안 고친다');
  is(u.after === '150' && u.gone, '「150 으로 바꾸기」 를 누르면 150 이 되고 경고가 내려간다');
  is(u.miss.length === 0, '「만」 · 「/월」 돈 칸이 다 표(FIN_MAN)에 있다 — 빠짐: ' + (u.miss.join(',') || '없음'));
  is(u.noMan.length === 0, '표의 칸 이름표마다 「만」 이 보인다 — 빠짐: ' + (u.noMan.join(',') || '없음'));
  await f.evaluate(() => finSample()); await f.waitForTimeout(600);
  is(await f.evaluate(() => getComputedStyle(document.querySelector('.top-tab-grid')).display !== 'none'), '숫자가 들어오면 메뉴가 다시 선다');

  console.log('[5] 어려운 말 밑줄 (상속 탭)');
  const terms = await f.evaluate(async () => { document.getElementById('inh_total').value = '150000';   /* 판 X829 — 상속 재산이 비면 계산서 대신 그 칸을 받습니다(0 을 줄줄이 세우지 않음 · check-finwear). 계산서를 재려면 상속 재산을 먼저 적습니다 */
    switchTab('inherit', document.querySelector('.report-tab[onclick*="inherit"]'));
    document.querySelectorAll('#tab-inherit .card.fold').forEach(c => c.classList.add('open')); await new Promise(r => setTimeout(r, 1500));
    return [...document.querySelectorAll('#tab-inherit abbr.fin-term')].map(a => a.getAttribute('data-t')); });
  is(['과세표준', '연부연납'].every(k => terms.includes(k)), '상속 탭에서 「과세표준」 · 「연부연납」 에 풀이 밑줄이 선다 — ' + terms.slice(0, 8).join(','));
  await f.close();

  console.log('[2] 쉬운 상담 — 만원 칸 · [4] 할 말');
  const z = await open('app/재무설계/쉬운계산기_목업.html', { width: 1366, height: 768 });
  const zw = await z.evaluate(() => { const e = document.querySelector('[data-f="income"]'); e.value = '5000000'; e.dispatchEvent(new Event('input', { bubbles: true }));
    const w = e.closest('.field').querySelector('.fu-warn'); const ok = !!w && /원으로 적으셨나요/.test(w.textContent); if (w) w.querySelector('button').click(); return { ok, after: e.value }; });
  is(zw.ok && zw.after === '500', '쉬운 상담도 원으로 적으면 알리고, 누르면 500 이 된다');
  const say = await z.evaluate(async () => { const out = []; for (let i = 0; i < pages.length; i++) { go(i); out.push(($('sayBox') || {}).textContent || ''); } return { out, n: pages.length, tbl: EZ_SAY.length }; });
  is(say.tbl === say.n && say.out.every(t => /🗣/.test(t) && t.length > 20), `열네 장 모두 「🗣 이렇게」 할 말이 선다 — ${say.out.filter(t => /🗣/.test(t)).length} / ${say.n}`);
  is(say.out.every(t => /\?/.test(t)), '장마다 묻는 말(?)이 들어 있다 — 통보하지 않고 묻기');
  is(say.out.every(t => !/\d+(\.\d+)?%|세율|한도|확정|무조건|보장해/.test(t)), '할 말에 세율 · 한도 · 「확정」 · 「무조건」 이 없다(1 · 2번)');
  await z.evaluate(() => document.body.classList.add('nomemo'));
  is(await z.evaluate(() => getComputedStyle($('sayBox')).display === 'none'), '발표(메모 끔)에서는 할 말이 숨는다 — 고객 화면에 안 섭니다');
  await z.close();

  is(errs.length === 0, '안 터졌다' + (errs.length ? ' — ' + errs[0] : ''));
  await b.close();
  if (bad.length) { console.error(`\n✗ check-rookie — 고칠 자리 ${bad.length}곳`); process.exit(1); }
  console.log('\n✓ check-rookie — 신입이 한 길로 시작하고, 만원 칸에서 안 틀리고, 장마다 할 말이 있습니다');
})().catch(e => { console.error(e); process.exit(1); });
