/* check-finmenu — 재무설계 계산기: 사장님이 만든 메뉴가 늘 보이나 (판 X815)

   사장님 말씀 (2026-12-10) 「재무설계 계산기, 전에 내가 했던 내용으로 그냥 다시 만들어라, 내가 만든 메뉴들 하나도 안 보이고
   안에 보이는 이미지만 바꾸고 목차나 메뉴는 그대로여야 하는데 어디에 있는지 하나도 안보이잖아」.

   무엇이 그랬나
     ① 앱에서 열면 새 계산기(재무설계/계산기.html)가 화면 가득 먼저 섰다(판 X700) — 메뉴는 그 뒤, 「전체 도구 보기 ✕」 를 눌러야 나왔다.
     ② 메뉴 27줄을 11줄로 접었다(판 X753) — 팩트체크 · 현금흐름 분석 · 투자 포트폴리오 · 교육자금이 안 보였고 이름도 바뀌었다.
     ③ 고객 숫자가 비면 목차 칸이 통째로 비어 「새 계산기」 단추 하나만 섰다(판 X671 신입 길).
   그래서 재는 것
     [1] 앱이 계산기를 start=nc 없이 문다 — 메뉴가 첫 화면
     [2] 빈 계산기에서도 메뉴 열한 칸이 <b>처음 이름 그대로 · 처음 차례대로</b> 눈에 보인다 (STEP 1~4 머리 넷도)
     [3] 숫자 없이 메뉴를 누르면 그 화면 이름을 말한다(눌러도 아무것도 안 바뀌는 일이 없게) — 숫자는 안 만든다(1번)
     [4] 견본(홍길동)을 넣으면 열한 칸이 그대로 보이고, 누르면 저마다 제 화면이 선다 · 「보여 줄 자료 · 10장」 줄도 메뉴에 있다
     [5] 새 계산기는 목차 맨 위 단추로 그대로 열린다
   ★ 눈에 보이는 결과(보이나 · 누르면 서나)로 잽니다 — 클래스 이름을 걸개로 삼는 곳은 맨 위 한 곳(8번).
   ⚠ 바깥을 한 번도 안 부릅니다. */
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const bad = [];
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad.push(m); };

/* 걸개 — 여기 한 곳 */
const MENU = '.top-tab-grid .report-tab';
const NAMES = ['팩트체크', '종합 대시보드', '현금흐름 분석', '연금 시뮬레이션', '투자 컨설팅', '투자 포트폴리오', '부동산·대출', '교육자금', '상속·증여', '종합 재무설계', '상담 가이드'];
const STEPS = ['목표', '진단', '처방', '실행'];

console.log('[1] 앱이 메뉴를 먼저 연다 (정적)');
const APP = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
is(!/FIN_URL\+'\?start=nc'/.test(APP), '앱은 계산기를 start=nc 없이 문다(틀 · 새 창)');

(async () => {
  let chromium; try { ({ chromium } = require('playwright')); } catch (e) { is(false, 'playwright 가 없습니다'); return done(); }
  const b = await chromium.launch(), errs = [];
  const open = async (vp) => { const p = await b.newPage({ viewport: vp || { width: 1440, height: 900 } }); p.on('pageerror', e => errs.push(e.message));
    await p.route('**://**', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.goto('file://' + path.join(ROOT, 'app/finance.html')); await p.waitForTimeout(1200); return p; };
  const seen = p => p.evaluate(sel => [...document.querySelectorAll(sel)].filter(e => e.offsetParent && e.getBoundingClientRect().width > 0)
    .map(e => (e.querySelector('.rt-title') || e).textContent.replace(/\s+/g, ' ').trim()), MENU);
  const heads = p => p.evaluate(() => [...document.querySelectorAll('.top-tab-grid .fst-hd')].filter(e => e.offsetParent).map(e => e.textContent.replace(/\s+/g, ' ').trim()));

  console.log('[2] 빈 계산기에서도 메뉴가 다 보인다');
  const p = await open();
  const empty = await p.evaluate(() => document.body.classList.contains('fin-empty'));
  is(empty, '숫자가 빈 채로 열렸다(신입 길 상태)');
  const m0 = await seen(p);
  is(JSON.stringify(m0) === JSON.stringify(NAMES), `메뉴 열한 칸이 처음 이름 · 차례 그대로 보인다 — ${m0.length}칸 ${m0.join(' · ')}`);
  const h0 = (await heads(p)).filter(h => /^STEP/.test(h));   /* 맨 위 「📽 내 발표 자료」 머리는 STEP 이 아니라 뺍니다 */
  is(STEPS.every((s, i) => (h0[i] || '').includes('STEP ' + (i + 1)) && (h0[i] || '').includes(s)), 'STEP 1 목표 · 2 진단 · 3 처방 · 4 실행 머리가 선다 — ' + h0.map(h => h.slice(0, 10)).join(' / '));

  console.log('[3] 숫자 없이 누르면 그 화면 이름을 말한다');
  await p.click(MENU + '[onclick*="pension"]'); await p.waitForTimeout(300);
  const say = await p.evaluate(() => { const h = document.querySelector('#finEmptyCard h3'); return h && h.offsetParent ? h.textContent : ''; });
  is(/「연금 시뮬레이션」/.test(say) && /채우면/.test(say) && !/\d+만원/.test(say), '「연금 시뮬레이션」 — … 칸을 채우면 이 화면이 섭니다 (숫자 안 만듦) — ' + say);
  await p.close();

  console.log('[4] 견본(홍길동)을 넣으면 — 열한 칸이 저마다 제 화면');
  const q = await open();
  await q.click('.fin-sample-btn'); await q.waitForTimeout(500);
  await q.evaluate(() => { const g = document.querySelector('.gen-btn'); if (g) g.click(); }); await q.waitForTimeout(1500);
  const m1 = await seen(q);
  is(JSON.stringify(m1) === JSON.stringify(NAMES), `숫자를 넣어도 열한 칸 그대로 — ${m1.length}칸`);
  const cnt = await q.evaluate(sel => document.querySelectorAll(sel).length, MENU);
  const miss = [];
  for (let i = 0; i < cnt; i++) {
    const r = await q.evaluate(({ sel, i }) => { const t = document.querySelectorAll(sel)[i], nm = (t.querySelector('.rt-title') || t).textContent.trim(); t.click();
      return new Promise(res => setTimeout(() => { const on = [...document.querySelectorAll('.tab-pane')].filter(e => e.offsetParent && e.getBoundingClientRect().height > 80);
        const modal = !!document.getElementById('apexDeckModal') || !!document.querySelector('.wk-ov, #wkModal, [id^=wk][style*="fixed"]');
        res({ nm, ok: on.length > 0 || modal }); }, 400)); }, { sel: MENU, i });
    if (!r.ok) miss.push(r.nm);
    await q.evaluate(() => { try { if (window.apexCloseModal) apexCloseModal(); } catch (e) {} document.querySelectorAll('.wk-ov').forEach(e => e.remove()); });
  }
  is(miss.length === 0, '누르면 저마다 제 화면이 선다' + (miss.length ? ' — 안 선 칸: ' + miss.join(', ') : ''));
  const show = await q.evaluate(() => [...document.querySelectorAll('.top-tab-grid *')].some(e => e.offsetParent && /보여 줄 자료/.test(e.textContent) && e.children.length < 3));
  is(show, '「보여 줄 자료 · 10장」 줄이 메뉴에 있다');

  console.log('[5] 새 계산기는 목차 맨 위 단추로');
  const nc = q.locator('.report-top-head .nc-btn, .report-top-head [onclick*="ncOpen"]').first();
  is(await nc.count() > 0 && await nc.isVisible(), '「🆕 새 계산기」 단추가 보인다');
  if (await nc.count()) { await nc.click(); await q.waitForTimeout(400);
    const src = await q.evaluate(() => { const f = document.getElementById('apexDeckFrame'); return f ? f.getAttribute('src') : ''; });
    is(/^재무설계\/계산기\.html/.test(src), '누르면 새 계산기가 열린다 — ' + (src || '안 열림').slice(0, 60)); }
  await q.close();

  is(errs.length === 0, '화면 오류 0' + (errs.length ? ' — ' + errs[0] : ''));
  await b.close(); done();
})().catch(e => { console.error(e); process.exit(1); });
function done(){ if (bad.length) { console.error(`\n✗ check-finmenu — 고칠 자리 ${bad.length}곳`); process.exit(1); }
  console.log('\n✓ check-finmenu — 사장님 메뉴 열한 칸이 늘 보이고, 누르면 저마다 섭니다'); }
