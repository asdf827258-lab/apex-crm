/* ══ 🎤 계산기 맨 위 「컨 설 팅」 칸 — 발표덱 다섯이 큰 단추로 바로 (판 X962) ══════════

   사장님 말씀 (2026-12-16)
     「연금시뮬레이션은 빼도 될거 같아, 발표덱으로 하나로 만들거라서 발표덱 -> 연금,달러컨설팅으로 버튼 크게 띄어줘」
     「응 발표덱을 각자 5개를 나누어서 맨 위에 띄어줘, 큰 테두리는 컨 설 팅 으로 만들고 그 밑에 보이게끔」

   이 자가 지키는 것 (눈에 보이는 결과로 잽니다 — 8번)
     [1] 메뉴 칸보다 <b>위에</b> 「컨 설 팅」 이라 적힌 큰 테두리가 서고, 그 안에 단추 다섯이 <b>보인다</b>
         (넓은 화면 · 폰 둘 다 · 단추는 손가락 크기 44px 이상)
     [2] 다섯 단추가 저마다 <b>다른 트랙</b>(연금 w · 달러 d · 투자 t · 교육 e · 쿠폰 c)의 덱을 발표 모드로 연다
         — 트랙 이름은 APEX_TRACK.name 한 곳에서 읽어 단추 글과 견줍니다(5번). 여기 또 적지 않습니다.
     [3] 메뉴에 「연금 시뮬레이션」 칸이 <b>없다</b> — 그리고 연금으로 가던 옛길(switchTab('pension'))은 연금 덱을 연다
     [4] 판 X975 — 그 밑 메뉴가 세 단계로 서고, 칸마다 고객 말 한 줄(물음)이 보이고, 칸 이름이 안 잘린다
   ★ 되돌려 보았습니다 (8번) — 컨설팅 칸을 지우면 [1] · [2] 가, 연금 칸을 되살리면 [3] 이 웁니다.
   ⚠ 바깥을 한 번도 안 부릅니다. ⚠ 덱 속은 안 봅니다(check-calcfirst · check-trackc 의 몫). */

const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');

const ROOT = process.cwd();
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
               '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8' };
const srv = http.createServer((rq, rs) => {
  const p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.writeHead(404); return rs.end(); }
  rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  rs.end(fs.readFileSync(f));
});

let bad = 0;
const is = (ok, msg) => { if (!ok) bad++; console.log('  ' + (ok ? '✓' : '✗') + '   ' + msg); };
const WANT = ['w', 'd', 't', 'e', 'c'];

(async () => {
  await new Promise(r => srv.listen(0, r));
  const PORT = srv.address().port;
  const b = await chromium.launch();
  for (const [nm, vp] of [['넓은 화면', { width: 1280, height: 900 }], ['폰', { width: 390, height: 844 }]]) {
    console.log('\n── ' + nm + ' (' + vp.width + 'px)');
    const ctx = await b.newContext({ viewport: vp });
    await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + PORT) >= 0 ? r.continue() : r.abort());
    const p = await ctx.newPage();
    const errs = [];
    p.on('pageerror', e => errs.push(String(e).slice(0, 130)));
    await p.goto('http://127.0.0.1:' + PORT + '/app/finance.html', { waitUntil: 'domcontentloaded', timeout: 90000 });
    await p.waitForTimeout(3500);

    /* [1] 「컨 설 팅」 글로 테두리를 찾고, 그 안의 보이는 단추를 셉니다 */
    const box = await p.evaluate(() => {
      const vis = e => { const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 && getComputedStyle(e).visibility !== 'hidden'; };
      const head = [...document.querySelectorAll('body *')].filter(e => e.children.length === 0 && vis(e))
        .find(e => (e.innerText || '').replace(/\s+/g, '') === '컨설팅');
      if (!head) return null;
      let fr = head.parentElement; while (fr && fr.querySelectorAll('button').length < 5) fr = fr.parentElement;
      const btns = fr ? [...fr.querySelectorAll('button')].filter(vis) : [];
      /* 폰에서는 가로 메뉴 칸이 접혀(display:none) 고르기 단추로 바뀝니다 — 그때는 지금 화면 본문보다 위인지 봅니다 */
      const g0 = document.querySelector('.top-tab-grid');
      const tall = e => e && e.getBoundingClientRect().height > 0;
      const pane = document.querySelector('.tab-pane.on');
      /* 둘 다 안 보이면(폰 · 숫자가 비어 본문을 숨긴 때) 견줄 것이 없어 이 칸은 통과로 봅니다 */
      const grid = tall(g0) ? g0 : tall(pane) ? pane : null;
      const fb = fr.getBoundingClientRect(), gb = grid ? grid.getBoundingClientRect() : { top: 1e9 };
      const bw = parseFloat(getComputedStyle(fr).borderTopWidth) || 0;
      return { n: btns.length, above: fb.bottom <= gb.top + 1, border: bw >= 1,
               minH: Math.min(...btns.map(x => x.getBoundingClientRect().height)),
               over: btns.filter(x => x.getBoundingClientRect().right > innerWidth + 1).length,
               txt: btns.map(x => x.innerText.replace(/\s+/g, ' ').trim()) };
    });
    is(!!box, '「컨 설 팅」 이라 적힌 칸이 보인다');
    if (box) {
      is(box.border, '큰 테두리가 있다');
      is(box.n === 5, '그 안에 단추 다섯이 보인다 — ' + box.n + '개');
      is(box.above, '메뉴 칸(폰은 화면 본문)보다 위에 선다');
      is(box.minH >= 44, '단추 높이 44px 이상 — 가장 작은 것 ' + Math.round(box.minH) + 'px');
      is(box.over === 0, '화면 밖으로 넘친 단추 0 — ' + box.over);
    }

    /* [2] 단추마다 다른 트랙 · 발표 모드 · 단추 글에 그 트랙 이름 */
    const got = [];
    for (let i = 0; i < 5; i++) {
      const r = await p.evaluate((i) => {
        const head = [...document.querySelectorAll('body *')].find(e => e.children.length === 0 && (e.innerText || '').replace(/\s+/g, '') === '컨설팅' && e.offsetWidth);
        let fr = head && head.parentElement; while (fr && fr.querySelectorAll('button').length < 5) fr = fr.parentElement;
        const bt = fr ? [...fr.querySelectorAll('button')].filter(x => x.offsetWidth)[i] : null;
        if (!bt) return null;
        let u = ''; const om = window.apexOpenModal; window.apexOpenModal = x => { u = x; };
        try { bt.click(); } finally { window.apexOpenModal = om; }
        const m = /[?&]track=([a-z])/.exec(u || ''); const k = m ? m[1] : '';
        const nm = (window.APEX_TRACK && window.APEX_TRACK.name && window.APEX_TRACK.name[k]) || '';
        return { k, present: /[?&]present=1/.test(u), txt: bt.innerText.replace(/\s+/g, ' ').trim(), nm };
      }, i);
      if (!r) { is(false, (i + 1) + '번 단추가 없다'); continue; }
      got.push(r.k);
      const core = String(r.nm).replace(/[^가-힣]/g, '').slice(0, 2);
      is(r.k && r.present && core && r.txt.replace(/\s/g, '').indexOf(core) >= 0,
         (i + 1) + '번 「' + r.txt + '」 → track=' + (r.k || '없음') + (r.present ? ' · 발표 모드' : ' · 발표 모드 아님') + ' · 트랙 이름 「' + r.nm + '」');
    }
    is(got.slice().sort().join() === WANT.slice().sort().join(), '다섯이 다 다른 덱 — ' + got.join(','));

    /* [3] 연금 시뮬레이션 칸이 메뉴에 없고, 옛길은 연금 덱으로 */
    const pen = await p.evaluate(() => ({
      menu: [...document.querySelectorAll('.top-tab-grid .report-tab')].filter(x => /연금\s*시뮬레이션/.test(x.innerText || '') || /'pension'/.test(x.getAttribute('onclick') || '')).length
    }));
    is(pen.menu === 0, '메뉴에 연금 시뮬레이션 칸 없음 — ' + pen.menu);
    const old = await p.evaluate(() => { let u = ''; const om = window.apexOpenModal; window.apexOpenModal = x => { u = x; };
      try { switchTab('pension'); } catch (e) {} window.apexOpenModal = om; return u; });
    is(/[?&]track=w\b/.test(old), "옛길 switchTab('pension') 은 연금 덱을 연다 — " + (old ? 'track=w' : '안 열림'));
    /* [4] 판 X975 — 컨설팅 밑 메뉴가 세 단계로 서고, 칸마다 고객 말 한 줄이 보이고, 이름이 안 잘린다
       (사장님 말씀 2026-12-16 「컨설팅 밑에 작은 메뉴들 이걸 효율적으로 활용 & 고객이 이해를 하고 싶어」 → 카드 「시안 그대로」).
       폰은 메뉴가 「📂 …」 단추 안에 접혀 있어 펴고 잽니다. */
    await p.evaluate(() => { try { if (typeof tbmSet === 'function') tbmSet(false); } catch (e) {} });
    await p.waitForTimeout(300);
    const mm = await p.evaluate(() => {
      const vis = e => { const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4; };
      const grid = document.querySelector('.top-tab-grid');
      const heads = grid ? [...grid.querySelectorAll('[role="group"]')].filter(vis).map(g => (g.getAttribute('aria-label') || '')) : [];
      const tabs = grid ? [...grid.querySelectorAll('.report-tab')].filter(vis) : [];
      const sub = tabs.filter(t => { const x = t.querySelector('.rt-sub'); return x && vis(x) && (x.textContent || '').trim().length >= 6; }).length;
      const cut = tabs.filter(t => { const x = t.querySelector('.rt-title'); return x && (x.scrollWidth > x.clientWidth + 1 || /…|\.\.\./.test(x.innerText)); }).map(t => (t.querySelector('.rt-title') || {}).innerText || '');
      return { heads, n: tabs.length, sub, cut };
    });
    is(mm.heads.length === 3 && /1단계/.test(mm.heads[0]) && /3단계/.test(mm.heads[2]), '메뉴가 세 단계로 선다 — ' + mm.heads.join(' · '));
    is(mm.n >= 9 && mm.sub === mm.n, '칸마다 고객이 묻는 말 한 줄이 보인다 — ' + mm.sub + ' / ' + mm.n);
    is(mm.cut.length === 0, '칸 이름이 잘리지 않는다 — ' + (mm.cut.length ? mm.cut.join(', ') : '0'));
    is(errs.length === 0, '페이지 에러 없음' + (errs.length ? ' — ' + errs.slice(0, 3).join(' | ') : ''));
    await ctx.close();
  }
  await b.close(); srv.close();
  console.log('\n' + '─'.repeat(30));
  if (bad) { console.log('✗ ' + bad + '가지 빨간불 — 계산기 맨 위 컨설팅 칸에서 발표덱으로 바로 못 갑니다'); process.exit(1); }
  console.log('✓ 계산기 맨 위 「컨 설 팅」 칸에서 발표덱 다섯으로 바로 갑니다');
})().catch(e => { console.error(e); process.exit(1); });
