/* 📄 고객용 한 장 — A4 보고서 · 카톡 그림이 판과 같은 답을 하나 (판 X951)

   사장님 말씀 2026-12-15 — 다음 할 일 1번 「전·후 결과를 고객용 한 장으로 뽑기」 에 「응 1번 부터해」.
   「전 · 후 한눈에」 판 머리의 「📄 A4 · 카톡 한 장」 → 창 하나에 📄 A4 보고서 · 📱 카톡 그림.

   [1] 판 머리 단추를 누르면 창이 뜨고 A4 보고서가 선다 — 결론 · 보장 점검 · 묶음별 · 계약마다 · 바뀌는 것 · 정리하면.
   [2] 같은 물음에 두 답이 없다 — 한 줄 말 · 8칸 판정 · 월 보험료가 판(#bsgBoard)과 <b>글자 그대로</b> 같다.
       계약 줄 수 = 지금 + 새로 · 없어지는 담보 = ✂️(bctAll) 의 「없어짐」 수. 같은 id 가 두 벌 서지 않는다.
   [3] 이름은 기본 「고객님」 — 「이름 넣기」 를 눌러야 실명. 「심사 결과에 따릅니다」 · 해지 불이익 문구가 있다.
   [4] 점수 원은 점수를 셈했을 때만 선다 — 못 셈하면 원 없이 「있음 · 없음」 안내(모르면 모른다고 — 판과 같은 자 fitCalc).
   [5] 인쇄 — A4 <b>두 쪽</b> · 종이에서도 PC 모양(8칸 두 줄 · 카드 나란히 — 종이 폭이 판의 폰 기준 밑이라 접혀 세 쪽이 되던 것) · 창 밖 화면은 안 나온다 · 숫자에 tnum 이 없다(4-1번).
   [6] 📱 카톡 그림 — 핵심만: 표 · 금액 줄(.brp-cv · 계약 줄)이 없고, 「만나서 같이 볼 것」 은 셋 이하. 1080px 그림으로 구워진다.
   [7] 폰(390px) — 옆으로 안 넘친다 · Esc 로 닫힌다   [8] 터진 것 0

   ⚠ 걸개는 이 파일 맨 위 한 곳(BTN · BOX · A4)에 둡니다. 재는 것은 눈에 보이는 결과(섰나 · 같은 글인가 · 몇 쪽인가)입니다 (8번).
   ⚠ 견본 자료(홍길동) — 앱이 스스로 넣는 자리입니다. 실제 고객 이름이 아닙니다.
   ⚠ 바깥은 끊습니다 — 그림 굽는 html2canvas 만 cdnjs 에서 받습니다(check-bakakao · check-baterm 과 같음).
   ⚠ 되돌림 — ① 인쇄용 「PC 모양 그대로」 CSS 를 지우면 [5] 가(8칸 네 줄), ② ba-sig.js tiles 의 noId 를 지우면 [2] 가(id 두 벌),
     ③ 한 줄 말을 따로 셈하면(bsgSay 대신 글을 새로 만들면) [2] 가, ④ who() 가 실명을 기본으로 쓰면 [3] 이 우는 것을 손으로 확인했습니다 (8번). */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const BTN = '#bsgBoard .bsg-one', BOX = '#brp', A4 = '#brpA4';   /* 걸개는 여기 한 곳 */
/* 판 X964 — 판 머리 단추는 「📤 고객에게 보내기」 창(ba-send.js)을 엽니다. A4 보고서는 그 창 안의 한 줄 */
const PICK = '#bsd .bsd-b[onclick*="brpTab(\'a4\')"]';
const srv = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (p.indexOf(ROOT) !== 0) { s.writeHead(403); s.end(''); return; }
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; } s.writeHead(200, { 'Content-Type': /\.js$/.test(p) ? 'text/javascript; charset=utf-8' : 'text/html; charset=utf-8' }); s.end(d); });
});
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = (t) => console.log('\n' + t);

srv.listen(0, async () => {
  const b = await chromium.launch();
  const errs = [], port = srv.address().port;
  const open = async (w, h) => {
    const pg = await b.newPage({ viewport: { width: w, height: h } });
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { window.BA_STEP_DEFAULT = 0; });
    await pg.route('**://**', r => { const u = r.request().url();
      return (u.indexOf('127.0.0.1:' + port) >= 0 || /cdnjs\.cloudflare\.com\/ajax\/libs\/html2canvas\//.test(u)) ? r.continue() : r.abort(); });
    await pg.goto('http://127.0.0.1:' + port + '/app/ba.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForFunction(() => typeof doSample === 'function', null, { timeout: 60000 });
    await pg.evaluate(() => { localStorage.clear(); window.confirm = () => true; doSample(); S.who.name = '홍길동'; S.before[1].act = 'cancel'; save(); go('edit'); render(); window.scrollTo(0, 0); });
    await pg.waitForTimeout(600);
    return pg;
  };
  try {
    head('[1] 판 머리 단추 → A4 보고서');
    const pg = await open(1280, 900);
    const hasBtn = await pg.evaluate((B) => { const x = document.querySelector(B); if (!x) return false; x.scrollIntoView({ block: 'center' }); return x.getBoundingClientRect().height >= 40; }, BTN);
    is(hasBtn, '「전 · 후 한눈에」 판 머리에 「📄 A4 · 카톡 한 장」 단추(40px 이상)');
    await pg.click(BTN); await pg.waitForTimeout(300); await pg.click(PICK); await pg.waitForTimeout(400);
    const r1 = await pg.evaluate((a) => {
      const box = document.querySelector(a.BOX), s = document.querySelector(a.A4);
      const h2 = s ? [].map.call(s.querySelectorAll('.brp-s h2'), (h) => h.childNodes[1] ? h.childNodes[1].textContent : h.textContent) : [];
      return { vis: !!(box && getComputedStyle(box).display !== 'none'), sheet: !!s, h2: h2 };
    }, { BOX, A4 });
    is(r1.vis && r1.sheet, '창이 뜨고 A4 보고서가 선다');
    const want = ['결론부터', '보장 점검', '묶음별', '계약마다', '바꾸면 달라지는 것', '정리하면'];
    is(want.every((w) => r1.h2.some((h) => h.indexOf(w) >= 0)), '결론부터 → 점검 → 묶음별 → 계약마다 → 바뀌는 것 → 정리하면 — ' + r1.h2.join(' / '));

    head('[2] 판과 같은 답 — 두 벌로 셈하지 않는다');
    const r2 = await pg.evaluate((A) => {
      const s = document.querySelector(A), bd = document.getElementById('bsgBoard');
      const T = (root) => [].map.call(root.querySelectorAll('.bsg-t'), (t) => t.getAttribute('data-k') + ':' + t.getAttribute('data-b') + t.getAttribute('data-a')).join(',');
      const M = (root) => [].map.call(root.querySelectorAll('.bsg-c .cv b'), (x) => x.textContent).join('|');
      const X = bctAll(), gone = X.ks.filter((k) => bctState(k, X.C) === 'x').length;
      return { say: s.querySelector('.bsg-say').textContent, say0: bd.querySelector('.bsg-say').textContent, t: T(s), t0: T(bd), m: M(s), m0: M(bd),
        pl: s.querySelectorAll('.brp-pl li').length, pl0: S.before.length + S.after.length,
        gone: s.querySelectorAll('.brp-gone span').length, gone0: gone,
        dupT: document.querySelectorAll('#bsgTiles').length, dupB: document.querySelectorAll('#bsgBars').length };
    }, A4);
    is(r2.say === r2.say0 && r2.say.length > 10, '한 줄 말이 판과 같다 — 「' + r2.say + '」');
    is(r2.t === r2.t0 && r2.t.split(',').length === 8, '8칸 판정이 판과 같다 — ' + r2.t);
    is(r2.m === r2.m0 && /월/.test(r2.m), '월 보험료가 판과 같다 — ' + r2.m);
    is(r2.pl === r2.pl0, '계약 줄 = 지금 + 새로 — ' + r2.pl + ' / ' + r2.pl0);
    is(r2.gone === r2.gone0 && r2.gone > 0, '없어지는 담보 = ✂️ 의 「없어짐」 — ' + r2.gone + ' / ' + r2.gone0);
    is(r2.dupT === 1 && r2.dupB === 1, '같은 id 가 두 벌 서지 않는다 — #bsgTiles ' + r2.dupT + ' · #bsgBars ' + r2.dupB);

    head('[3] 이름 · 안내 문구');
    const r3 = await pg.evaluate((A) => { const t = document.querySelector(A).textContent; return { nm: /홍길동/.test(t), def: /고객님/.test(t), sim: /심사 결과에 따릅니다/.test(t), cxl: t.indexOf(BTK_CXL.slice(0, 20)) >= 0 }; }, A4);
    is(!r3.nm && r3.def, '이름은 기본 「고객님」 — 실명이 안 들어간다');
    is(r3.sim && r3.cxl, '「심사 결과에 따릅니다」 · 해지 불이익 문구가 있다');
    const r3b = await pg.evaluate((A) => { brpName(true); const on = /홍길동/.test(document.querySelector(A).textContent); brpName(false); const off = /홍길동/.test(document.querySelector(A).textContent); return { on, off }; }, A4);
    is(r3b.on && !r3b.off, '「이름 넣기」 를 눌러야 실명 — 켜면 ' + r3b.on + ' · 끄면 ' + r3b.off);

    head('[5] 인쇄 — A4 두 쪽 · 창 밖은 안 나옴 · tnum 없음');
    /* 종이 폭(A4 190mm ≈ 718px) — 화면 폭(1280)으로 재면 종이에서 접히는 것을 못 봅니다 */
    await pg.setViewportSize({ width: 718, height: 1000 });
    await pg.emulateMedia({ media: 'print' }); await pg.waitForTimeout(200);
    const r5 = await pg.evaluate((A) => {
      const other = [].filter.call(document.body.children, (e) => e.id !== 'brp' && e.tagName !== 'SCRIPT' && e.tagName !== 'STYLE' && getComputedStyle(e).display !== 'none' && e.getBoundingClientRect().height > 0).length;
      const tn = [].filter.call(document.querySelectorAll(A + ' *'), (e) => /tnum/.test(getComputedStyle(e).fontFeatureSettings)).length;
      const tops = new Set([].map.call(document.querySelectorAll(A + ' .bsg-t'), (t) => Math.round(t.getBoundingClientRect().top))).size;
      const c = document.querySelectorAll(A + ' .bsg-c'), side = c.length === 2 && Math.abs(c[0].getBoundingClientRect().top - c[1].getBoundingClientRect().top) < 3;
      return { other, tn, bar: getComputedStyle(document.querySelector('.brp-bar')).display, tops, side };
    }, A4);
    const pdf = await pg.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true });
    const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
    await pg.emulateMedia({ media: 'screen' }); await pg.setViewportSize({ width: 1280, height: 900 });
    is(pages === 2, 'A4 두 쪽에 담긴다 — ' + pages + '쪽 (판이 폰 모양으로 접히면 세 쪽)');
    is(r5.tops === 2 && r5.side, '종이에서는 PC 모양 그대로 — 8칸이 두 줄(' + r5.tops + '줄) · 지금 | 바꾸면 카드가 나란히(' + r5.side + ')');
    is(r5.other === 0 && r5.bar === 'none', '창 밖 화면 · 위 띠는 종이에 안 나온다 — 남은 것 ' + r5.other);
    is(r5.tn === 0, '숫자에 tnum 이 없다(4-1번 — 우리 종이를 우리가 다시 읽도록) — ' + r5.tn + '곳');

    head('[6] 📱 카톡 그림 — 핵심만');
    await pg.evaluate(() => brpTab('kk'));
    const r6 = await pg.evaluate(() => { const d = document.createElement('div'); d.innerHTML = brpKkHtml(); const t = d.textContent;
      return { cv: d.querySelectorAll('.brp-cv, .brp-pl, .bsg-bars').length, q: d.querySelectorAll('.brp-ka .q').length, nm: /홍길동/.test(t), sim: /심사 결과에 따릅니다/.test(t), meet: /만나서/.test(t) }; });
    is(r6.cv === 0, '표 · 금액 줄 · 계약 줄 · 막대가 없다(답을 다 주지 않음) — ' + r6.cv);
    is(r6.q >= 1 && r6.q <= 3 && r6.meet, '「만나서 같이 볼 것」 ' + r6.q + '가지');
    is(!r6.nm && r6.sim, '이름은 「고객님」 · 「심사 결과에 따릅니다」');
    let got = null;
    try { await pg.waitForFunction(() => { const i = document.querySelector('#brpIm img'); return i && i.naturalWidth > 0; }, null, { timeout: 30000 });
      got = await pg.evaluate(() => document.querySelector('#brpIm img').naturalWidth); } catch (e) {}
    is(got === 1080, '그림으로 구워진다 — 너비 ' + got + 'px' + (got ? '' : ' (html2canvas 를 못 받았으면 인터넷 연결 문제일 수 있음)'));

    head('[4] 점수 원은 점수를 셈했을 때만');
    const r4 = await pg.evaluate((A) => { brpTab('a4'); const s = document.querySelector(A), F = fitCalc();
      return { sc: F.score, scA: F.scoreA, ring: s.querySelectorAll('.bsg-ring').length, fine: /있음 · 없음/.test(s.textContent) }; }, A4);
    is(r4.ring === (r4.sc === null ? 0 : 1) + (r4.scA === null ? 0 : 1) && r4.fine === (r4.sc === null), '점수 ' + r4.sc + ' → ' + r4.scA + ' · 원 ' + r4.ring + '개 · 「있음 · 없음」 안내 ' + r4.fine);

    head('[7] Esc 로 닫힌다');
    await pg.keyboard.press('Escape'); await pg.waitForTimeout(200);
    const r7 = await pg.evaluate((B) => ({ hid: getComputedStyle(document.querySelector(B)).display === 'none', cls: document.body.classList.contains('brp-on') }), BOX);
    is(r7.hid && !r7.cls, 'Esc 로 닫히고 화면이 다시 굴러간다');
    await pg.close();

    head('[7] 폰(390px)');
    const ph = await open(390, 844);
    await ph.evaluate((A) => { document.querySelector(A.B).click(); document.querySelector(A.P).click(); }, { B: BTN, P: PICK }); await ph.waitForTimeout(400);
    const r8 = await ph.evaluate((A) => { const s = document.querySelector(A); return { wide: document.documentElement.scrollWidth > innerWidth + 2, sw: s.scrollWidth <= s.clientWidth + 2 }; }, A4);
    is(!r8.wide && r8.sw, '폰에서 옆으로 안 넘친다');
    await ph.close();

    head('[8] 터진 것');
    is(errs.length === 0, '페이지 오류 0' + (errs.length ? ' — ' + errs.slice(0, 3).join(' | ') : ''));
  } catch (e) { is(false, '점검이 돌다 멈췄습니다 — ' + String(e).slice(0, 200)); }
  await b.close(); srv.close();
  console.log(bad ? '\n✗ ' + bad + '개 어긋남' : '\n✓ 고객용 한 장이 판과 같은 답을 합니다');
  process.exit(bad ? 1 : 0);
});
