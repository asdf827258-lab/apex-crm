/* 초보 설계사 길잡이 — 처음 여는 설계사가 길을 잃지 않나 (판 X1069)

   사장님 말씀 (2026-12-19) 「설계사들이 이걸 쓰려면 쉽게 따라가야 하는데, 초보 설계사 입장에서 어려운 점을 파악하고
   개선할 점을 분석해」 → 분석 16가지 → 카드 「1순위 · 길 하나로」.

   이 자가 지키는 것 — <b>눈에 보이는 결과</b>로 잽니다(8번).
     [1] 빈 화면의 큰 단추는 하나 — 누르면 모자란 칸(연 총급여)에 실제로 커서가 간다
     [2] 빈 화면에서 메뉴를 누르면 안내가 그 화면 이름을 말한다 — 「아무것도 안 바뀜」 이 아니다
     [3] 화면 머리 작은 글이 메뉴 칸 이름과 같다 — 같은 화면을 세 이름으로 부르지 않는다
     [4] 영어 머리글(COMPREHENSIVE DASHBOARD …)이 화면에 안 보인다
     [5] 「보고서 새로고침」 단추가 없다 — 적으면 바로 바뀐다
     [6] 숫자가 있을 때 메뉴를 누르면 그 화면 머리가 화면 안으로 들어온다
     [7] 폰에서도 [1] 이 된다(입력 칸이 접혀 있어도 펴고 데려간다)
   상담 순서가 메뉴 번호와 같은지는 check-flow 가 잽니다 (5번 · 두 곳에서 세지 않기).            */
const { chromium } = require('playwright');
const path = require('path');
const URL = 'file://' + path.join(process.cwd(), 'app', 'finance.html');
let bad = 0; const is = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) bad++; };

(async () => {
  const b = await chromium.launch();
  for (const [nm, vp] of [['컴퓨터', { width: 1440, height: 900 }], ['폰', { width: 390, height: 844 }]]) {
    console.log('\n[' + nm + ']');
    const p = await b.newPage({ viewport: vp }); const errs = [];
    await p.route('**://**', (r) => r.request().url().startsWith('file:') ? r.continue() : r.abort());   /* 바깥 서버는 막습니다 — 같은 코드는 어디서나 같은 답 (check-netblock) */ p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(URL); await p.waitForFunction(() => document.getElementById('finEmptyCard') && typeof switchTab === 'function', null, { timeout: 15000 }); await p.waitForTimeout(2200);
    const big = await p.evaluate(() => [...document.querySelectorAll('#finEmptyCard button')].filter((x) => x.offsetParent && x.getBoundingClientRect().height >= 44).map((x) => x.textContent.trim()));
    is(big.length === 1, '[1] 빈 화면의 큰 단추는 하나 — ' + big.join(' / '));
    await p.click('#finEmptyCard button >> nth=0'); await p.waitForTimeout(900);
    is(await p.evaluate(() => document.activeElement && document.activeElement.id === 's_gross' && !!document.activeElement.offsetParent), (nm === '폰' ? '[7] ' : '[1] ') + '누르면 연 총급여 칸에 커서가 간다(접혀 있어도 펴서)');
    if (nm === '폰') { await p.evaluate(() => { try { sbmSet(true); } catch (e) {} scrollTo(0, 0); }); if ((await p.getAttribute('#tbmBtn', 'aria-expanded')) !== 'true') await p.click('#tbmBtn'); await p.waitForTimeout(300); }
    await p.click('.top-tab-grid .report-tab:has-text("물려주기")'); await p.waitForTimeout(700);
    const h3 = await p.textContent('#finEmptyCard h3');
    const cardIn = await p.evaluate(() => { const r = document.getElementById('finEmptyCard').getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; });
    is(/물려주기/.test(h3) && cardIn, '[2] 빈 화면에서 메뉴를 누르면 안내가 그 화면 이름을 말하고 눈앞에 있다 — ' + h3);
    await p.evaluate(() => finSample()); await p.waitForTimeout(900);
    const tags = await p.evaluate(() => [...document.querySelectorAll('.top-tab-grid .report-tab')].map((btn) => {
      const t = (/switchTab\('([a-z]+)'/.exec(btn.getAttribute('onclick') || '') || [])[1], name = (btn.querySelector('.rt-title') || {}).textContent || '';
      const tag = document.querySelector('#tab-' + t + ' .sec-hd .sec-tag');
      return { t, name: name.trim(), tag: tag ? tag.textContent.trim() : null };
    }).filter((x) => x.tag !== null));
    const off = tags.filter((x) => x.tag.indexOf(x.name) < 0);
    is(tags.length >= 8 && !off.length, '[3] 화면 머리 작은 글 = 메뉴 칸 이름 (' + tags.length + '화면)' + (off.length ? ' — 어긋남 ' + off.map((x) => x.t + ':' + x.tag).join(', ') : ''));
    if (nm === '폰') { await p.evaluate(() => scrollTo(0, 0)); if ((await p.getAttribute('#tbmBtn', 'aria-expanded')) !== 'true') await p.click('#tbmBtn'); await p.waitForTimeout(300); }
    else await p.evaluate(() => document.querySelector('.main').scrollTo(0, 0));
    await p.click('.top-tab-grid .report-tab:has-text("돈의 흐름")'); await p.waitForTimeout(1200);
    const head = await p.evaluate(() => { const h = document.querySelector('#tab-cashflow .sec-hd'); const r = h.getBoundingClientRect(); return { top: Math.round(r.top), h: innerHeight }; });
    is(head.top >= -10 && head.top < head.h * 0.5, '[6] 메뉴를 누르면 그 화면 머리가 화면 위쪽으로 온다 — ' + head.top + 'px / ' + head.h);
    /* [4] 아홉 화면을 다 엽니다 — 두 화면만 보다가 보장 점검 · 한 장 정리에 남은 머리글을 놓쳤습니다(가상 상담에서 찾음) */
    const en = [];
    for (const t of ['dashboard', 'cashflow', 'factcheck', 'insurance', 'invest', 'realestate', 'edufund', 'inherit', 'total']) {
      await p.evaluate((t) => switchTab(t), t); await p.waitForTimeout(500);
      en.push(...await p.evaluate((t) => [...document.querySelectorAll('#tab-' + t + ' *, .report-kicker')].filter((e) => e.offsetParent && [...e.childNodes].some((n) => n.nodeType === 3 && /^[A-Z][A-Z0-9 ·&\-\/+.]{5,}$/.test(n.textContent.trim()))).map((e) => t + ':' + e.textContent.trim().slice(0, 30)), t));
    }
    is(!en.length, '[4] 아홉 화면 어디에도 영어 머리글이 안 보인다' + (en.length ? ' — ' + en.slice(0, 3).join(', ') : ''));
    is(!(await p.evaluate(() => [...document.querySelectorAll('button')].some((x) => /보고서 새로고침/.test(x.textContent) && !/보험/.test(x.textContent)))), '[5] 「보고서 새로고침」 단추가 없다 — 칸에 적으면 바로 바뀐다');
    is(!errs.length, '페이지 오류 0' + (errs.length ? ' — ' + errs[0] : ''));
    await p.close();
  }
  await b.close();
  console.log('\n' + (bad ? '✗ ' + bad + '개 어긋남 — 초보 설계사가 첫 1분에 길을 잃습니다' : '✓ 초보 설계사 길잡이 — 큰 단추 하나 · 눌러도 안 바뀌는 메뉴 없음 · 이름 한 벌'));
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
