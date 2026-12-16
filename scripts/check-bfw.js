/* 🧭 따라하기 띠 · 📤 고객에게 보내기 — 신입이 혼자 따라갈 수 있나 (판 X964)

   사장님 말씀 2026-12-16 「응 이제 신입 입장에서 사용해도 되게 편리한거지?」 → 「응 해보자」
   (전체 따라하기 띠 · 결과물 단추를 「고객에게 보내기」 하나로).

   [1] 처음(계약 0) — 맨 위에 띠가 서고 「지금 할 일」 = ① 지금 보험 · 그 자리에서 KB PDF 를 누를 수 있다.
       폰에서도 띠가 <b>메뉴보다 위</b>(무엇부터 할지가 먼저).
   [2] 지금 할 일은 한 곳에서만 센다 — 띠와 오른쪽 「🧭 이렇게 쓰세요」 가 같은 걸음을 가리킨다.
       유지 · 배서 · 해지를 아직 안 골랐으면(전부 처음 값 keep) ② 가 지금 할 일이고, ④ 가 먼저 ✓ 되지 않는다.
   [3] 「다 유지예요」 · 「건너뛰기 — 새 보험 없음」 을 누르면 다음 걸음으로 — 그 고객 자료(S.flow)에 남고 되돌릴 수 있다.
   [4] 해지로 빠지는 담보가 한장비교에 있으면 ④ 에 ⚡ 한 번에 받아오기 · 나이 · 성별이 없으면 그것부터 ·
       받아 오면(bflGot) ④ ✓ → ⑤ 로 넘어간다.
   [5] ⑤ — 👤 보여주기 · 📤 보내기 · 「다 했어요」 → 다섯 걸음 끝.
   [6] 「👉 그 자리로」 — 그 칸이 화면에 들어오고 잠깐 빛난다.
   [7] 접기 단추는 없다 — 사장님 규칙 「접는 칸 없이」(판 X773 · check-bawork 도 지킴).
   [8] 내려도 따라온다 — 띠가 위 도구 띠 밑에 붙고, 붙으면 설명 글은 접혀 화면을 덜 가린다.
   [9] 📤 고객에게 보내기 — 한 창에 여섯(카톡 정리 · 카톡 그림 · A4 · 최종 보고서 · 가로 인쇄 · 엑셀) · 부르는 함수가 다 있다 ·
       「★ 많이 씀」 이 있다 · 「고객님」 · 「심사 결과」 문구 · Esc 로 닫힌다. 🧰 메뉴 앞 넷과 판 머리에서 열리고,
       「더 보기」 에는 그 여섯을 또 세우지 않는다(5번).
   [10] 폰(390) 옆으로 안 넘친다 · 터진 것 0 · 바깥 부름 0

   ⚠ 걸개는 이 파일 맨 위 한 곳(BAND · RAIL · SEND)에 둡니다. 재는 것은 눈에 보이는 결과입니다 (8번).
   ⚠ 견본 자료(홍길동 쪽) — 앱이 스스로 넣는 자리입니다. 실제 고객 이름이 아닙니다.
   ⚠ 되돌림 — ① bwkFlow 의 ④ 에서 「② 를 정했나」 조건을 빼면 [2] 가(④ 가 먼저 ✓),
     ② ba-work.js 의 폰 「.bwk-main{display:contents}」 를 지우면 [1] 이(띠가 메뉴 밑),
     ③ ba-walk.js 의 stk() 를 비우면 [8] 이, ④ 「더 보기」 에 frPrint 를 되살리면 [9] 가 우는 것을 손으로 확인했습니다 (8번). */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const BAND = '#bfwBand', RAIL = '#bwkGuide', SEND = '#bsd';   /* 걸개는 여기 한 곳 */
const srv = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (p.indexOf(ROOT) !== 0) { s.writeHead(403); s.end(''); return; }
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; } s.writeHead(200, { 'Content-Type': /\.js$/.test(p) ? 'text/javascript; charset=utf-8' : 'text/html; charset=utf-8' }); s.end(d); });
});
let bad = 0, out = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = (t) => console.log('\n' + t);

srv.listen(0, async () => {
  const b = await chromium.launch();
  const errs = [], port = srv.address().port;
  const open = async (w, h) => {
    const pg = await b.newPage({ viewport: { width: w, height: h } });
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.route('**://**', r => { const u = r.request().url();
      if (u.indexOf('127.0.0.1:' + port) >= 0) return r.continue();
      if (!/fonts\.|pretendard|jsdelivr|cdnjs/.test(u)) out++;
      return r.abort(); });
    await pg.goto('http://127.0.0.1:' + port + '/app/ba.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForFunction((B) => typeof doSample === 'function' && typeof bwkFlow === 'function' && document.querySelector(B), BAND, { timeout: 60000 });
    await pg.evaluate(() => { localStorage.clear(); window.confirm = () => true; S.before = []; S.after = []; S.who = {}; S.flow = {}; save(); render(); scrollTo(0, 0); });
    return pg;
  };
  /* 띠 · 지도가 지금 무엇을 말하나 — 글자로 읽습니다 */
  const look = (pg) => pg.evaluate((A) => {
    const bd = document.querySelector(A.BAND), rl = document.querySelector(A.RAIL);
    const t = bd ? ((bd.querySelector('.bfw-t') || {}).textContent || '') : '';
    return { cur: bd ? +bd.getAttribute('data-cur') : -1, t: t.trim(),
      acts: bd ? [].map.call(bd.querySelectorAll('.bfw-a'), (x) => x.getAttribute('onclick')) : [],
      railNow: rl ? (((rl.querySelector('li.now .tx b') || {}).textContent) || '').trim() : '',
      railDone: rl ? [].map.call(rl.querySelectorAll('li'), (li) => li.classList.contains('done')) : [],
      dots: bd ? [].map.call(bd.querySelectorAll('.bfw-d'), (d) => d.classList.contains('done')) : [] };
  }, { BAND, RAIL });

  /* ── 컴퓨터 ── */
  const pg = await open(1280, 900);
  head('[1] 처음 — 맨 위에 띠 · 지금 할 일 ① · 그 자리에서 누른다');
  const a1 = await look(pg);
  const top1 = await pg.evaluate((B) => { const e = document.querySelector(B), r = e.getBoundingClientRect(), m = document.querySelector('.bwk-who').getBoundingClientRect();
    const k = e.querySelector('.bfw-a[onclick="kbPick()"]'); return { y: Math.round(r.top), aboveWho: r.bottom <= m.top + 1, kb: k ? Math.round(k.getBoundingClientRect().height) : 0 }; }, BAND);
  is(a1.cur === 1 && /지금 보험/.test(a1.t), '지금 할 일 = ① 지금 보험 넣기 — ' + a1.t);
  is(top1.y < 140 && top1.aboveWho, '띠가 첫 화면 맨 위(고객 칸보다 위) — y ' + top1.y);
  is(top1.kb >= 44, '띠 안 「📄 KB PDF 올리기」 를 그 자리에서 누른다 (' + top1.kb + 'px)');
  const small = await pg.evaluate((B) => [].filter.call(document.querySelectorAll(B + ' button'), (x) => { const r = x.getBoundingClientRect(); return r.height && (r.height < 44 || r.width < 44); }).map((x) => x.textContent.trim() + ' ' + Math.round(x.getBoundingClientRect().height)), BAND);
  is(small.length === 0, '띠 안 누르는 것이 다 44px 이상(동그라미 포함) ' + (small.length ? '⟨' + small.join(' / ') + '⟩' : ''));

  head('[2] 지금 할 일은 한 곳에서 — 띠 = 오른쪽 지도 · 안 고르면 ② · ④ 가 먼저 ✓ 되지 않는다');
  await pg.evaluate(() => { doSample(); S.before.forEach((p) => { p.act = 'keep'; }); S.after = []; S.flow = {}; save(); render(); scrollTo(0, 0); });
  const a2 = await look(pg);
  is(a2.cur === 2 && /유지/.test(a2.t), '계약만 넣고 아무것도 안 골랐으면 지금 할 일 = ② — ' + a2.t);
  is(a2.railNow && a2.t.indexOf(a2.railNow) >= 0, '오른쪽 「🧭 이렇게 쓰세요」 의 「지금 할 일」 이 같은 걸음 — ' + a2.railNow);
  is(!a2.railDone[3] && !a2.dots[3], '② 를 정하기 전에는 ④ 가 「빠지는 것 없음」 으로 먼저 ✓ 되지 않는다 (지도 ' + a2.railDone.map(Number).join('') + ' · 띠 ' + a2.dots.map(Number).join('') + ')');
  is(JSON.stringify(a2.railDone) === JSON.stringify(a2.dots), '지도와 띠의 ✓ 가 걸음마다 같다');

  head('[3] 다 유지예요 · 건너뛰기 → 다음 걸음 · 그 고객 자료에 남고 되돌린다');
  await pg.evaluate(() => { [].find.call(document.querySelectorAll('#bfwBand .bfw-a'), (x) => /bwkFlowMark\(2\)/.test(x.getAttribute('onclick'))).click(); });
  const a3 = await look(pg);
  is(a3.cur === 3 && /새 보험/.test(a3.t), '「✓ 다 유지예요」 → ③ 새 보험 — ' + a3.t);
  await pg.evaluate(() => { [].find.call(document.querySelectorAll('#bfwBand .bfw-a'), (x) => /bwkFlowMark\(3\)/.test(x.getAttribute('onclick'))).click(); });
  const a3b = await look(pg), fl = await pg.evaluate(() => JSON.parse(localStorage.getItem(LS) || '{}').flow || {});
  is(a3b.cur === 5 && fl[2] === 1 && fl[3] === 1, '「건너뛰기 — 새 보험 없음」 → (해지 없어 ④ 는 넘어가고) ⑤ · 저장된 자료에 남음 ' + JSON.stringify(fl));
  await pg.evaluate(() => { bfwSel(3); [].find.call(document.querySelectorAll('#bfwBand .bfw-a'), (x) => /bwkFlowMark\(3,false\)/.test(x.getAttribute('onclick'))).click(); });
  is((await look(pg)).cur === 3, '③ 「되돌리기」 → 다시 ③ 이 지금 할 일');

  head('[4] 빠진 보장 → 보험료 비교 — ⚡ 한 번에 · 나이 · 성별부터 · 받아 오면 ✓');
  await pg.evaluate(() => { doSample(); S.before.forEach((p) => { p.act = 'keep'; }); S.before[1].act = 'cancel'; S.flow = {}; save(); render(); scrollTo(0, 0); });
  const a4 = await look(pg);
  is(a4.cur === 4 && a4.acts.indexOf('bctOcAll()') >= 0, '해지로 한장비교에 있는 담보가 빠지면 ④ 에 「⚡ 한 번에 받아오기」 (' + a4.acts.join(' · ') + ')');
  await pg.evaluate(() => { S.who.age = ''; save(); render(); });
  const a4b = await look(pg);
  is(a4b.cur === 4 && a4b.acts[0] === 'bfwWho()' && a4b.acts.indexOf('bctOcAll()') < 0, '나이가 없으면 「👤 고객 나이 · 성별 적기」 부터 (⚡ 는 아직 안 섬)');
  await pg.evaluate(() => { S.who.age = '45'; window.__got = window.bflGot; window.bflGot = function () { return { ok: true }; }; render(); });
  const a4c = await look(pg);
  await pg.evaluate(() => { window.bflGot = window.__got; render(); });
  is(a4c.cur === 5 && a4c.dots[3], '받아 오면(✂️ 상자 · 📄 채우면 자료와 같은 물음 bflGot) ④ ✓ → ⑤');

  head('[5] ⑤ 보여 드리고 보내기 → 다 했어요');
  await pg.evaluate(() => { S.flow = { 4: 1 }; save(); render(); });
  const a5 = await look(pg);
  is(a5.cur === 5 && a5.acts.indexOf("go('show')") >= 0 && a5.acts.indexOf('bsdOpen()') >= 0, '⑤ 에 👤 보여주기 · 📤 보내기');
  await pg.evaluate(() => { bwkFlowMark(5); });
  const a5b = await look(pg);
  is(a5b.cur === 0 && /다 했어요/.test(a5b.t), '「다 했어요」 → 다섯 걸음 끝 — ' + a5b.t);

  head('[6] 👉 그 자리로 — 그 칸이 화면에 들어오고 잠깐 빛난다');
  await pg.evaluate(() => { S.flow = {}; save(); render(); scrollTo(0, 0); bfwGo(2); });
  await pg.waitForTimeout(1300);
  const g6 = await pg.evaluate(() => { const e = document.getElementById('bwkHave'), r = e.getBoundingClientRect(); return { hi: e.classList.contains('bfw-hi'), y: Math.round(r.top), vh: innerHeight, band: Math.round(document.getElementById('bfwBand').getBoundingClientRect().bottom) }; });
  is(g6.hi && g6.y >= g6.band - 1 && g6.y < g6.vh * 0.6, '② → 「지금 가진 보험」 칸이 <b>띠 밑</b> 화면 위쪽에 · 빛남 ' + g6.hi + ' · y ' + g6.y + ' (띠 아래 ' + g6.band + ')');

  head('[7] 접기 단추는 없다 — 사장님 규칙 「접는 칸 없이」(판 X773)');
  is(await pg.evaluate((B) => ![].some.call(document.querySelectorAll(B + ' button'), (x) => /접기|펼치기/.test(x.textContent)), BAND), '띠에 「접기 · 펼치기」 단추 0 — 대신 내려서 붙으면 설명 글만 저절로 접힌다([8])');
  await pg.evaluate(() => scrollTo(0, 0));

  head('[8] 내려도 따라온다 — 위 도구 띠 밑에 붙고, 설명은 접힌다');
  await pg.evaluate(() => scrollTo(0, 2400)); await pg.waitForTimeout(400);
  const a8 = await pg.evaluate((B) => { const e = document.querySelector(B), bar = document.querySelector('.bar'), say = e.querySelector('.bfw-say');
    return { y: Math.round(e.getBoundingClientRect().top), bar: bar ? Math.round(bar.getBoundingClientRect().bottom) : 0, say: say ? getComputedStyle(say).display : 'x', h: Math.round(e.getBoundingClientRect().height) }; }, BAND);
  is(a8.y >= a8.bar - 1 && a8.y <= a8.bar + 24, '2,400px 내려도 띠가 위 도구 띠 밑에 — 띠 ' + a8.y + ' · 도구 띠 아래 ' + a8.bar);
  is(a8.say === 'none' && a8.h <= 170, '붙으면 설명 글은 접힌다 — 높이 ' + a8.h + 'px');
  await pg.evaluate(() => scrollTo(0, 0)); await pg.waitForTimeout(300);
  is(await pg.evaluate((B) => getComputedStyle(document.querySelector(B + ' .bfw-say')).display !== 'none', BAND), '맨 위로 오면 설명 글이 다시 선다');

  head('[9] 📤 고객에게 보내기 — 한 창 · 여섯 · 언제 쓰는지');
  const m9 = await pg.evaluate(() => {
    const top = [].map.call(document.querySelectorAll('#bwkRail_top button'), (x) => x.getAttribute('onclick'));
    bwkMore(true);
    const more = [].map.call(document.querySelectorAll('#bwkRailRest button'), (x) => x.getAttribute('onclick')).join(' ');
    bwkMore(false);
    return { top: top.some((c) => /bsdOpen\(\)/.test(c)), more, board: !!document.querySelector('#bsgBoard .bsg-one[onclick="bsdOpen()"]') };
  });
  is(m9.top && m9.board, '🧰 메뉴 앞 넷 · 「전 · 후 한눈에」 판 머리에서 연다');
  is(!/btkOpen|frPrint|baPrintLand|baXlGo|brpOpen/.test(m9.more), '「더 보기」 에는 보내기 창의 것을 또 세우지 않는다 (5번)');
  await pg.evaluate(() => bsdOpen());
  const s9 = await pg.evaluate((W) => {
    const w = document.querySelector(W); if (!w) return null;
    const bs = [].map.call(w.querySelectorAll('.bsd-b'), (x) => x.getAttribute('onclick').replace(/^bsdClose\(\);/, ''));
    const miss = bs.filter((c) => c.split(';').some((f) => { const n = f.replace(/\(.*$/, ''); return typeof window[n] !== 'function'; }));
    return { n: bs.length, bs, miss, star: w.querySelectorAll('.bsd-b.pri').length, t: w.textContent, h: Math.min.apply(null, [].map.call(w.querySelectorAll('.bsd-b'), (x) => x.getBoundingClientRect().height)) };
  }, SEND);
  is(s9 && s9.n === 6 && ['btkOpen', "brpTab('kk')", "brpTab('a4')", 'frPrint', 'baPrintLand', 'baXlGo'].every((k) => s9.bs.join(' ').indexOf(k) >= 0), '여섯 — 카톡 정리 · 카톡 그림 · A4 · 최종 보고서 · 가로 인쇄 · 엑셀 (' + (s9 ? s9.n : 0) + ')');
  is(s9 && s9.miss.length === 0, '부르는 함수가 다 있다 ' + (s9 && s9.miss.length ? '⟨' + s9.miss.join(' · ') + '⟩' : ''));
  is(s9 && s9.star >= 1 && /많이 씀/.test(s9.t) && /만나기 전/.test(s9.t) && /상담하고 나서/.test(s9.t), '「★ 많이 씀」 · 언제 쓰는지(카톡 = 만나기 전 · 뒤 / 종이 = 상담하고 나서)');
  is(s9 && /고객님/.test(s9.t) && /심사 결과에 따릅니다/.test(s9.t) && s9.h >= 44, '「고객님」 · 「심사 결과에 따릅니다」 · 단추 ' + (s9 ? Math.round(s9.h) : 0) + 'px');
  await pg.click(SEND + ' .bsd-b[onclick*="brpTab(\'a4\')"]'); await pg.waitForTimeout(300);
  is(await pg.evaluate((W) => !document.querySelector(W) && !!document.getElementById('brpA4'), SEND), '고르면 창이 닫히고 그 화면이 선다(📄 A4 보고서)');
  await pg.evaluate(() => { if (typeof brpClose === 'function') brpClose(); bsdOpen(); });
  await pg.keyboard.press('Escape');
  is(await pg.evaluate((W) => !document.querySelector(W), SEND), 'Esc 로 닫힌다');
  await pg.evaluate(() => { S.before = []; S.after = []; save(); render(); bsdOpen(); });
  is(await pg.evaluate((W) => !document.querySelector(W), SEND), '보낼 것이 없으면(계약 0) 창을 열지 않는다');
  await pg.close();

  /* ── 폰 ── */
  head('[1·10] 폰(390) — 띠가 메뉴보다 위 · 옆으로 안 넘친다');
  const ph = await open(390, 844);
  const p1 = await ph.evaluate((A) => { const bd = document.querySelector(A.BAND).getBoundingClientRect(), rl = document.getElementById('bwkRail').getBoundingClientRect();
    return { b: Math.round(bd.top), r: Math.round(rl.top), sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth,
      rail: getComputedStyle(document.querySelector(A.RAIL)).display }; }, { BAND, RAIL });
  is(p1.b < p1.r && p1.b < 120, '처음 — 띠(y ' + p1.b + ')가 🧰 메뉴(y ' + p1.r + ')보다 위');
  is(p1.rail === 'none', '폰에서는 지도(🧭 목록)를 또 세우지 않는다 — 띠 하나');
  await ph.evaluate(() => { doSample(); S.flow = {}; save(); render(); scrollTo(0, 2400); }); await ph.waitForTimeout(400);
  const p2 = await ph.evaluate((B) => { const e = document.querySelector(B); return { h: Math.round(e.getBoundingClientRect().height), sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }; }, BAND);
  is(p2.h <= 170, '폰에서 내리면 띠가 작아진다 — ' + p2.h + 'px');
  is(p1.sw <= p1.cw + 1 && p2.sw <= p2.cw + 1, '옆으로 안 넘친다 (' + p2.sw + ' / ' + p2.cw + ')');
  await ph.evaluate(() => { scrollTo(0, 0); bsdOpen(); });
  is(await ph.evaluate((W) => { const s = document.querySelector(W + ' .bsd-sh'); return s && s.getBoundingClientRect().right <= innerWidth + 1; }, SEND), '폰 — 보내기 창이 화면 안에 선다');
  await ph.close();

  head('[10] 터진 것 · 바깥');
  if (errs.length) errs.slice(0, 4).forEach((e) => console.log('      · ' + e));
  is(errs.length === 0, '터진 것 0');
  is(out === 0, '바깥 부름 0 — ' + out);
  await b.close(); srv.close();
  console.log(bad ? ('\n✗ ' + bad + '가지가 어긋났습니다') : '\n✓ 따라하기 띠 · 고객에게 보내기 — 신입이 다섯 걸음을 혼자 따라갑니다');
  process.exit(bad ? 1 : 0);
});
