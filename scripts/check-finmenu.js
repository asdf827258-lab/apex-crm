/* check-finmenu — 재무설계 계산기: 사장님이 만든 메뉴가 늘 보이나 (판 X815 · X816 · X820)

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
   ── 판 X816 · 사장님 말씀 (2026-12-11) 「메뉴가 어느 상황이든 사라지지 않도록 만들어」 ──
     [6] 컴퓨터 화면 크기마다(1920×1080 · 1440×900 · 1366×768 · 1280×720) 열한 칸이 <b>창 안에 있고 손가락이 닿는다</b>
         (다른 것에 안 덮였다 — 그 자리를 눌렀을 때 그 칸이 눌린다) · 숨긴 칸 0(보여 줄 자료 10장 · 내 발표 자료까지)
     [7] 창(새 계산기 · 쉬운 상담 · 함께 점검 상담 · 보여 줄 자료 · 한눈에 결과)이 열려도 열한 칸이 닿고,
         창의 닫기 단추도 안 가려진다 · 메뉴를 누르면 창이 닫히고 그 화면이 선다
     [8] 폰(390×844) — 메뉴는 한 줄 띠: 굴려도 · 창이 열려도 화면 맨 위 · 칸은 옆으로 밀면 다 있다(숨긴 칸 0) · 누르면 그 화면
   ── 판 X820 · 사장님 말씀 (2026-12-11) 「디자인좀 깔끔하고 모든메뉴과 계속 일괄적으로 보이게 해」 ──
     [9] 컴퓨터 네 크기 모두 메뉴의 <b>모든 칸이 한 모양</b> — 같은 높이 · 같은 바탕(지금 칸만 옅은 파랑) · 같은 글씨 크기 ·
         묶음마다 두 칸씩(칸 왼쪽 끝이 두 줄기) · 이름이 안 잘린다(… 없음 · 넘침 없음) · 묶음 머리가 같은 글씨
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
const EXTRA = '.top-tab-grid .fst-act';   /* 메뉴 안 다른 칸 — 쉬운 상담 · 함께 점검 상담 · 보여 줄 자료 10장 · 내 발표 자료 */
const OVERLAYS = { '새 계산기': 'ncOpen()', '쉬운 상담': 'ezOpen()', '함께 점검 상담': 'wkOpen()', '보여 줄 자료': 'finShow(0)', '한눈에 결과': 'glcOpen()' };
/* 그 칸 가운데를 눌렀을 때 정말 그 칸이 눌리나 — 창 밖 · 덮임 · 숨김을 한 번에 잽니다 */
const HIT = `function(e,minH){ if(!e||!e.offsetParent) return false; var r=e.getBoundingClientRect(); if(r.width<1||r.height<(minH==null?44:minH)) return false;
  if(r.top<0||r.left<0||r.bottom>innerHeight+0.5||r.right>innerWidth+0.5) return false;
  var x=document.elementFromPoint(r.left+r.width/2, r.top+r.height/2); return !!x && e.contains(x); }`;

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
  /* 판 X831 — 사장님이 고르신 「11월 모양」(2026-12-12 「11월달로 가봐」 → 「맞아, 이 모양으로」)은 위에 가로 칸 한 판이라 STEP 머리가 화면에 안 섭니다.
     네 단계 차례는 칸 차례(위 NAMES)와 각 화면의 「STEP n · 진단 2/3」 띠가 말합니다. 머리가 서 있으면(폰 띠 · 다른 옷) 예전처럼 차례를 잽니다 */
  const stepsDom = await p.evaluate(() => [...document.querySelectorAll('.top-tab-grid .fst-grp')].map(g => g.getAttribute('data-step')).join(','));
  is(h0.length ? STEPS.every((s, i) => (h0[i] || '').includes('STEP ' + (i + 1)) && (h0[i] || '').includes(s)) : stepsDom === '1,2,3,4',
     'STEP 1 목표 · 2 진단 · 3 처방 · 4 실행 — ' + (h0.length ? '머리 ' + h0.map(h => h.slice(0, 10)).join(' / ') : '묶음 차례 ' + stepsDom + ' (11월 모양 · 머리 안 보임)'));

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
  /* 판 X831 — 사장님 말씀 (2026-12-12) 「발표덱 … 그건 없애고, 따로 그 메뉴들을 분리해줘」 → 보여 줄 자료 10장 · 내 발표 자료는 본체로(check-findeckout) */
  is(!show, '「보여 줄 자료 · 10장」 줄이 계산기 메뉴에 <b>없다</b>(본체로 옮김 · 판 X831)');

  console.log('[5] 새 계산기는 목차 맨 위 단추로');
  const nc = q.locator('.report-top-head .nc-btn, .report-top-head [onclick*="ncOpen"]').first();
  is(await nc.count() > 0 && await nc.isVisible(), '「🆕 새 계산기」 단추가 보인다');
  if (await nc.count()) { await nc.click(); await q.waitForTimeout(400);
    const src = await q.evaluate(() => { const f = document.getElementById('apexDeckFrame'); return f ? f.getAttribute('src') : ''; });
    is(/^재무설계\/계산기\.html/.test(src), '누르면 새 계산기가 열린다 — ' + (src || '안 열림').slice(0, 60)); }
  await q.close();

  console.log('[6] 컴퓨터 — 화면 크기마다 열한 칸이 창 안에서 닿는다 · 숨긴 칸 0');
  for (const vp of [{ width: 1920, height: 1080 }, { width: 1440, height: 900 }, { width: 1366, height: 768 }, { width: 1280, height: 720 }]) {
    const w = await open(vp);
    await w.click('.fin-sample-btn'); await w.waitForTimeout(600);
    const r = await w.evaluate(({ M, X, H }) => { const hit = eval('(' + H + ')');
      const t = [...document.querySelectorAll(M)], x = [...document.querySelectorAll(X)];
      return { n: t.length, ok: t.filter(e => hit(e)).length, off: t.filter(e => !hit(e)).map(e => (e.querySelector('.rt-title') || e).textContent.trim()),
        xn: x.length, hid: x.filter(e => !e.offsetParent || e.getBoundingClientRect().height < 44).length }; }, { M: MENU, X: EXTRA, H: HIT });
    is(r.n === NAMES.length && r.ok === r.n, `${vp.width}×${vp.height} — 열한 칸이 창 안에서 닿는다 ${r.ok}/${r.n}` + (r.off.length ? ' · 안 닿음: ' + r.off.join(', ') : ''));
    is(r.xn >= 2 && r.hid === 0, `${vp.width}×${vp.height} — 메뉴 안 다른 칸 ${r.xn}개도 숨긴 것 0 (기둥을 굴리면 다 있다) — 숨김 ${r.hid}`);
    await w.close();
  }

  /* 판 X831 — 12-03 PB 옷(위 STEP 격자)으로 돌아가며 「두 칸씩」(토스 왼쪽 기둥의 짜임)은 재지 않습니다.
     지키려던 뜻 — 모든 칸이 한 모양(높이 · 바탕 · 글씨) · 이름이 안 잘림 — 은 그대로 잽니다 */
  console.log('[9] 모든 칸이 한 모양 — 높이 · 바탕 · 글씨 · 이름이 안 잘림 (판 X820 · X831)');
  for (const vp of [{ width: 1920, height: 1080 }, { width: 1440, height: 900 }, { width: 1366, height: 768 }, { width: 1280, height: 720 }]) {
    const u = await open(vp);
    await u.click('.fin-sample-btn'); await u.waitForTimeout(600);
    const r = await u.evaluate(({ M, X }) => {
      const all = [...document.querySelectorAll(M)].concat([...document.querySelectorAll(X)]).filter(e => e.offsetParent);
      const off = all.filter(e => !e.classList.contains('on'));
      const txt = e => e.querySelector('.rt-title, .fst-at') || e;
      const uniq = a => [...new Set(a)];
      const lefts = uniq(all.map(e => Math.round(e.getBoundingClientRect().left)));
      const hd = uniq([...document.querySelectorAll('.top-tab-grid .fst-hd')].filter(e => e.offsetParent).map(e => { const t = e.querySelector('span'); return t ? getComputedStyle(t).fontSize : ''; }));
      return { n: all.length, h: uniq(all.map(e => Math.round(e.getBoundingClientRect().height))), bg: uniq(off.map(e => getComputedStyle(e).backgroundColor)),
        fs: uniq(all.map(e => getComputedStyle(txt(e)).fontSize)), lefts,
        cut: all.filter(e => { const t = txt(e); return t.scrollWidth > t.clientWidth + 1 || t.scrollHeight > t.clientHeight + 1 || /…|\.\.\./.test(t.textContent); }).map(e => txt(e).textContent.trim()), hd };
    }, { M: MENU, X: EXTRA });
    const tag = `${vp.width}×${vp.height}`;
    is(r.n >= 13 && r.h.length === 1 && r.h[0] >= 44, `${tag} — 칸 ${r.n}개가 모두 같은 높이 — ${r.h.join(' · ')}px`);
    is(r.bg.length === 1, `${tag} — 칸 바탕이 한 색(지금 칸만 다름) — ${r.bg.join(' · ')}`);
    is(r.fs.length === 1, `${tag} — 칸 글씨가 한 크기 — ${r.fs.join(' · ')}`);
    /* 두 칸씩(lefts) — 판 X831 에서 뺌(위 주석) */
    is(r.cut.length === 0, `${tag} — 이름이 안 잘린다` + (r.cut.length ? ' — 잘림: ' + r.cut.join(', ') : ''));
    is(r.hd.length <= 1, `${tag} — 묶음 머리가 한 글씨(11월 모양은 머리 없음) — ${r.hd.join(' · ') || '없음'}`);
    await u.close();
  }

  console.log('[7] 창이 열려도 메뉴가 닿고, 누르면 창이 닫히며 그 화면이 선다');
  for (const vp of [{ width: 1440, height: 900 }, { width: 1280, height: 720 }]) {
    const o = await open(vp);
    await o.click('.fin-sample-btn'); await o.waitForTimeout(600);
    for (const [nm, fn] of Object.entries(OVERLAYS)) {
      await o.evaluate(fn => { try { eval(fn); } catch (e) {} }, fn); await o.waitForTimeout(700);
      const r = await o.evaluate(({ M, H }) => { const hit = eval('(' + H + ')');
        const ov = document.querySelector('body > #apexDeckModal, body > .wk-ov');
        const t = [...document.querySelectorAll(M)].filter(e => hit(e));
        /* 창의 닫기 단추 — 「닫기」 · ✕ 라고 적힌 단추 */
        const cl = ov ? [...ov.querySelectorAll('button, [onclick]')].filter(e => /닫기|✕|×/.test(e.textContent || '') && e.offsetParent) : [];
        const tb = document.querySelector('.report-topbar').getBoundingClientRect(), orr = ov ? ov.getBoundingClientRect() : null;
        return { ov: !!ov, ok: t.length, n: document.querySelectorAll(M).length, ovL: orr ? Math.round(orr.left) : -1, mR: Math.round(tb.right), ovT: orr ? Math.round(orr.top) : -1, mB: Math.round(document.querySelector('.top-tab-grid').getBoundingClientRect().bottom), close: cl.length === 0 ? null : cl.some(e => hit(e, 1)) }; }, { M: MENU, H: HIT });   /* 닫기 단추는 「가려졌나」 만 — 크기는 이 자가 재는 것이 아닙니다 */
      is(r.ov && r.ok === r.n, `${vp.width}×${vp.height} · 「${nm}」 창이 열려도 열한 칸이 닿는다 — ${r.ov ? r.ok + '/' + r.n : '창이 안 열림'}`);
      /* 판 X831 — 메뉴가 왼쪽 기둥(토스)이면 창은 그 옆, 위 격자(12-03 PB)면 그 밑 — 어느 쪽이든 창이 메뉴에 안 깔린다 */
      is(r.ovL >= r.mR - 1 || r.ovT >= r.mB - 1, `${vp.width}×${vp.height} · 「${nm}」 창이 메뉴 <b>옆이나 밑에서</b> 열린다(창 안 내용이 메뉴 밑에 안 깔린다) — 창 왼쪽 ${r.ovL}px · 위 ${r.ovT}px · 메뉴 오른쪽 ${r.mR}px · 아래 ${r.mB}px`);
      if (r.close !== null) is(r.close, `${vp.width}×${vp.height} · 「${nm}」 창의 닫기 단추가 메뉴에 안 가려진다`);
      const go = await o.evaluate(async M => { const b = [...document.querySelectorAll(M)].find(e => /교육자금/.test(e.textContent)); b.click();
        await new Promise(r => setTimeout(r, 700)); const on = document.querySelector('.tab-pane.on');
        return { ov: !!document.querySelector('body > #apexDeckModal, body > .wk-ov'), id: on ? on.id : '', h: on ? on.getBoundingClientRect().height : 0 }; }, MENU);
      is(!go.ov && go.id === 'tab-edufund' && go.h > 80, `「${nm}」 창에서 메뉴 「교육자금」 을 누르면 창이 닫히고 그 화면 — ${go.ov ? '창이 남음' : go.id}`);
      await o.evaluate(M => document.querySelector(M + '[onclick*="dashboard"]') && document.querySelector(M + '[onclick*="dashboard"]').click(), MENU); await o.waitForTimeout(300);
    }
    await o.close();
  }

  console.log('[8] 폰 — 한 줄 띠: 굴려도 · 창이 열려도 맨 위 · 칸은 옆으로 밀면 다 있다');
  const ph = await open({ width: 390, height: 844 });
  await ph.evaluate(() => finSample()); await ph.waitForTimeout(600);   /* 폰은 입력 기둥이 접혀 견본 단추가 안 보입니다 */
  const band = () => ph.evaluate(({ M, X, H }) => { const hit = eval('(' + H + ')');
    const g = document.querySelector('.top-tab-grid'), r = g.getBoundingClientRect();
    const all = [...document.querySelectorAll(M)].concat([...document.querySelectorAll(X)]);
    return { top: Math.round(r.top), h: Math.round(r.height), hits: [...document.querySelectorAll(M)].filter(e => hit(e)).length,
      n: all.length, hid: all.filter(e => !e.offsetParent || e.getBoundingClientRect().height < 44).length }; }, { M: MENU, X: EXTRA, H: HIT });
  const b0 = await band();
  is(b0.h > 0 && b0.h <= 80 && b0.hits >= 2, `처음 — 띠 높이 ${b0.h}px · 닿는 칸 ${b0.hits}개`);
  is(b0.n >= 13 && b0.hid === 0, `칸 ${b0.n}개(열한 칸 · 쉬운 상담 · 함께 점검)가 다 띠 안에 있다 — 숨김 ${b0.hid}`);
  await ph.evaluate(() => { const m = document.querySelector('.main'); (m && m.scrollHeight > m.clientHeight ? m : document.scrollingElement).scrollTop = 3000; }); await ph.waitForTimeout(300);
  const b1 = await band();
  is(b1.top >= -1 && b1.top <= 2 && b1.hits >= 2, `아래로 굴려도 띠가 맨 위에서 닿는다 — 위 끝 ${b1.top}px · 닿는 칸 ${b1.hits}개`);
  for (const [nm, fn] of Object.entries(OVERLAYS)) {
    await ph.evaluate(fn => { try { eval(fn); } catch (e) {} }, fn); await ph.waitForTimeout(700);
    const r = await band();
    const ovTop = await ph.evaluate(() => { const ov = document.querySelector('body > #apexDeckModal, body > .wk-ov'); return ov ? Math.round(ov.getBoundingClientRect().top) : -1; });
    is(r.top >= -1 && r.top <= 2 && r.hits >= 2 && ovTop >= r.h - 2, `「${nm}」 창이 열려도 띠가 맨 위에서 닿고, 창은 띠 밑에서 연다 — 띠 ${r.top}~${r.top + r.h}px · 창 ${ovTop}px`);
    const go = await ph.evaluate(async M => { const b = [...document.querySelectorAll(M)].find(e => /교육자금/.test(e.textContent));
      b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); await new Promise(r => setTimeout(r, 200));
      const q = b.getBoundingClientRect(), x = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2);
      if (!x || !b.contains(x)) return { blocked: true }; x.click();
      await new Promise(r => setTimeout(r, 700)); const on = document.querySelector('.tab-pane.on');
      return { ov: !!document.querySelector('body > #apexDeckModal, body > .wk-ov'), id: on ? on.id : '' }; }, MENU);
    is(!go.blocked && !go.ov && go.id === 'tab-edufund', `「${nm}」 창에서 띠의 「교육자금」 을 누르면 창이 닫히고 그 화면 — ${go.blocked ? '눌리지 않음' : go.ov ? '창이 남음' : go.id}`);
  }
  await ph.close();

  is(errs.length === 0, '화면 오류 0' + (errs.length ? ' — ' + errs[0] : ''));
  await b.close(); done();
})().catch(e => { console.error(e); process.exit(1); });
function done(){ if (bad.length) { console.error(`\n✗ check-finmenu — 고칠 자리 ${bad.length}곳`); process.exit(1); }
  console.log('\n✓ check-finmenu — 사장님 메뉴 열한 칸이 어느 화면 · 어느 창에서도 보이고 닿고, 누르면 저마다 섭니다'); }
