/* check-short.js — 🗜 <b>짧게</b>가 적은 대로 접는가 (판 X1207)

   사장님 말씀 (2026-12-12) 「창 줄이기부터해」 · (2026-12-19) 「작은 글씨 키우기」 와 같은 줄의 말씀입니다.

   ★ 무엇을 지키는가 — <b>안내 줄이 「접었다」 고 적은 것은 진짜로 사라져 있어야 한다</b> (1번).
     꼴·클래스·함수 이름이 아니라 <b>눈에 보이는 결과</b>(그 글이 화면에 있나 · 화면이 짧아졌나)로 잽니다 (8번).

   왜 만들었나 — 2026-12-25 에 재어 보니 두 가지를 거짓말하고 있었습니다.
     ① 📆 이번 주를 켠 채 🗜 짧게를 누르면 <b>짧게인데 더 길었습니다</b> (2307 → 2803 → 2654px).
        안내 줄은 「이번 주」 를 접었다고 적는데 그 판은 그대로 펴져 있었습니다.
     ② 안내 줄이 아홉을 글로 박아 두어, <b>오늘 꾸미기에서 꺼 둔 칸</b>(화면에 처음부터 없던 것)까지
        「접었다」 고 적었습니다.
     고친 뒤 — 이번 주를 켠 채 짧게를 누르면 2803 → <b>2135px</b> (668px · 24% 줄어듦).

   재는 법 — 진짜 앱 · 진짜 새 오늘(home-v2) · 견본 서버(check-crmsave 의 STUB)
     [1] 🗜 짧게를 누르면 안내 줄이 선다
     [2] ★ 안내 줄이 적은 이름이 <b>하나도 화면에 남아 있지 않다</b> (거짓말 금지 · 1번)
     [3] ★ 📆 이번 주를 켠 채 짧게를 누르면 <b>평소보다 짧아진다</b> (「창 줄이기」)
     [4] 🗜 다 보기로 돌아오면 켜 두셨던 📆 이번 주가 <b>그대로 돌아온다</b> (사람의 선택을 안 지움)
*/
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..');
const CLK = require(path.join(__dirname, 'lib-clock.js'));
let bad = 0;
const is = (ok, m, info) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m + (ok || !info ? '' : ' ← ' + info)); if (!ok) bad++; };

const CS = fs.readFileSync(path.join(__dirname, 'check-crmsave.js'), 'utf8');
const i0 = CS.indexOf('const STUB = `'), i1 = CS.indexOf('})();`;', i0);
const STUB = i0 > 0 && i1 > i0 ? CS.slice(i0 + 14, i1 + 5) : '';
is(STUB.length > 500, 'check-crmsave.js 의 견본 서버(STUB)를 읽었다');

(async () => {
  const server = http.createServer((req, res) => {
    const u = decodeURIComponent(req.url.split('?')[0]);
    let f = path.join(ROOT, u === '/' ? 'index.html' : u);
    if (f.startsWith(ROOT) && fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    fs.createReadStream(f).pipe(res);
  }).listen(0);
  const BASE = 'http://127.0.0.1:' + server.address().port;
  const browser = await chromium.launch();
  const ctx = await browser.newContext(CLK.ctxOpt({ viewport: { width: 390, height: 844 }, hasTouch: true }));
  await CLK.pin(ctx, 8);
  await ctx.addInitScript(() => { try { localStorage.setItem('apex_home_v2', '1'); } catch (e) {} });
  /* 덮개 셋(owMaybe · osGuideOpen)은 타이머로 떠 글을 가립니다 — 재는 것은 「접혔나」 이지 「덮개가 뜨나」 가 아닙니다 (8번) */
  await ctx.addInitScript(() => { try { localStorage.setItem('apex_ow_snooze', new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10)); localStorage.setItem('apex_guide_seen_v2', '1'); } catch (e) {} });
  await ctx.route('**://**', r => {
    const u = r.request().url();
    if (/supabase-js/.test(u)) return r.fulfill({ status: 200, contentType: 'text/javascript', body: STUB });
    if (u.indexOf(BASE) === 0) return r.continue();
    return r.abort();
  });
  const page = await ctx.newPage();
  await page.goto(BASE + '/app/?go=home');
  await page.waitForFunction(() => window.AR && AR.loaded && document.querySelector('.hv2'), null, { timeout: 60000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const clear = () => page.evaluate(() => [...document.querySelectorAll('[id$=Ovl]')].forEach(o => o.remove()));
  await clear();

  const look = () => page.evaluate(() => {
    const hv = document.querySelector('.hv2');
    const sn = hv ? hv.querySelector('.hv2-sn') : null;
    const btn = hv ? [...hv.querySelectorAll('button')].filter(b => /이번 주/.test(b.getAttribute('aria-label') || ''))[0] : null;
    return {
      h: hv ? hv.scrollHeight : 0,
      note: sn ? sn.textContent.trim() : '',
      /* 안내 줄 자신의 글은 빼고 본다 — 안 그러면 제 이름을 제가 보고 「남아 있다」 고 합니다.
         ★ <b>다시 폼 수 있는 단추의 이름도 빼습니다</b> — 접힌 칸을 다시 뛰우는 단추는 남아야 합니다(6번
         「단추는 정말로 할 일이 없을 때만 감춘다」). 칸이 정말 안 접히면 단추 하나가 아니라
         그 안의 줄들이 그대로 서 있어, 빼도 되돌리면 반드시 웁니다(아래 되돌림 시험에서 확인했습니다). */
      body: hv ? [...hv.querySelectorAll('*')].filter(e => !e.children.length && !(sn && sn.contains(e))
        && !e.closest('button') && !e.closest('[role=button]')
        && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden')
        .map(e => e.textContent.trim()).join(' ¶ ') : '',
      wkOn: !!(btn && / on|^on| on$|\bon\b/.test(btn.className)),
      wkPanel: !!(hv && hv.querySelector('.tlx-w')),
    };
  });

  const full0 = await look();
  is(!full0.note && full0.h > 500, '처음에는 「다 보기」 — 안내 줄이 없다', String(full0.h) + 'px');

  /* 📆 이번 주를 켭니다 (사장님이 켜 두신 상태) */
  await page.evaluate(() => { if (window.HOME_V2 && HOME_V2.tlWeek) HOME_V2.tlWeek(); });
  await page.waitForTimeout(900); await clear();
  const wk = await look();
  is(wk.wkPanel && wk.h > full0.h, '📆 이번 주를 켜면 그 판이 선다 (길어진다)', full0.h + '→' + wk.h + 'px');

  /* 🗜 짧게 */
  await page.evaluate(() => { const b = [...document.querySelectorAll('[onclick]')].filter(e => /짧게/.test(e.textContent) && !/다 보기/.test(e.textContent))[0]; if (b) b.click(); });
  await page.waitForTimeout(1200); await clear();
  const sh = await look();
  is(!!sh.note && /짧게/.test(sh.note), '[1] 🗜 짧게를 누르면 안내 줄이 선다', sh.note.slice(0, 40));

  /* [2] 적은 이름이 진짜 사라졌나 */
  /* ★ 안내 줄을 글로 헤집지 않습니다 — 안내 줄과 <b>같은 자</b>(HOME_V2.shortFolded)에게 묻습니다 (5번).
     그래야 이름 안에 가운뙙점이 있어도 칸 수를 틀리지 않고, 표를 두 벌 들지도 않습니다. */
  const list = await page.evaluate(() => (window.HOME_V2 && HOME_V2.shortFolded) ? HOME_V2.shortFolded() : []);
  const inNote = list.filter(n => sh.note.indexOf(n) >= 0);
  /* ★ [2b] — <b>꺼 둔 칸을 「접었다」 고 말하지 않는다</b> (1번).
     사장님이 꾸미기에서 내린 칸(off)은 <b>처음부터 화면에 없었으니</b> 접을 것도 없습니다.
     ⚠ 이것은 shortFolded 에게 다시 묻지 않습니다 — 그 자 안의 잘못은 그 자에게 물어 못 잡습니다.
     저장된 차례(localStorage apex_hv2_lay)를 <b>따로</b> 읽어 견줭니다. 꾸미지 않으셨으면 저장된 것이
     없어 기본 차례라, 그때는 재지 않고 넘어갑니다(헛것 금지 · 8번). */
  const saved = await page.evaluate(() => { try { return JSON.parse(localStorage.getItem('apex_hv2_lay') || 'null'); } catch (e) { return null; } });
  if (saved && saved.off && saved.off.length) {
    const offNm = await page.evaluate(ks => (window.HOME_V2 && HOME_V2.layLabel) ? ks.map(k => HOME_V2.layLabel(k)) : [], saved.off);
    const liar = offNm.filter(n => n && sh.note.indexOf(n) >= 0);
    is(liar.length === 0, '[2b] ★ 꺼 둔 칸을 「접었다」 고 말하지 않는다 (1번)', liar.join(' · '));
  } else {
    /* 꾸미지 않은 기기 — 기본 차례로 재어 봅니다 */
    await page.evaluate(() => { try { localStorage.setItem('apex_hv2_lay', JSON.stringify({ L: ['mis'], R: ['plan'], off: ['mon', 'insc', 'steps', 'road', 'menu'] })); } catch (e) {} });
    await page.reload(); await page.waitForFunction(() => window.AR && AR.loaded && document.querySelector('.hv2'), null, { timeout: 60000 }).catch(() => {});
    await page.waitForTimeout(2000); await clear();
    await page.evaluate(() => { if (window.HOME_V2 && HOME_V2.tlWeek) HOME_V2.tlWeek(); });
    await page.waitForTimeout(600);
    await page.evaluate(() => { const b = [...document.querySelectorAll('[onclick]')].filter(e => /짧게/.test(e.textContent) && !/다 보기/.test(e.textContent))[0]; if (b) b.click(); });
    await page.waitForTimeout(1200); await clear();
    const n2 = await look();
    const offNm = await page.evaluate(ks => (window.HOME_V2 && HOME_V2.layLabel) ? ks.map(k => HOME_V2.layLabel(k)) : [], ['mon', 'insc', 'steps', 'road', 'menu']);
    const liar = offNm.filter(n => n && n2.note.indexOf(n) >= 0);
    is(offNm.length > 0 && liar.length === 0, '[2b] ★ 꺼 둔 칸 다섯을 「접었다」 고 말하지 않는다 (1번)',
       offNm.length ? liar.join(' · ') : '(layLabel 이 없어 못 재었습니다)');
  }

  is(list.length >= 3 && inNote.length === list.length,
     '안내 줄이 접은 칸을 <b>빠짐없이</b> 적는다', '접은 칸 ' + list.length + '개 · 적힌 것 ' + inNote.length + '개: ' + list.join(' · '));
  const left = list.filter(n => sh.body.indexOf(n) >= 0);
  is(left.length === 0, '[2] ★ 적은 이름이 하나도 화면에 남아 있지 않다 (1번)', left.length ? ('아직 보임 — ' + left.join(' · ')) : '');

  /* [3] 켠 채 짧게 → 평소보다 짧다 */
  is(sh.h < full0.h, '[3] ★ 📆 이번 주를 켠 채 짧게를 눌러도 평소보다 짧다 (「창 줄이기」)',
     '다 보기 ' + full0.h + ' · 이번 주 켬 ' + wk.h + ' · 짧게 ' + sh.h + 'px');
  is(!sh.wkPanel, '[3b] 짧게에서는 📆 이번 주 판이 접혀 있다');

  /* [4] 다 보기로 돌아오면 켜 두신 것이 그대로 */
  await page.evaluate(() => { const b = [...document.querySelectorAll('[onclick]')].filter(e => /다 보기/.test(e.textContent))[0]; if (b) b.click(); });
  await page.waitForTimeout(1200); await clear();
  const back = await look();
  is(!back.note && back.wkPanel, '[4] 🗜 다 보기로 돌아오면 켜 두셨던 📆 이번 주가 그대로 돌아온다', back.wkPanel ? '' : '사람의 선택이 지워졌습니다');

  await browser.close(); server.close();
  console.log(bad ? '\n✗ ' + bad + '가지 빨간불' : '\n✓ 🗜 짧게가 적은 대로 접습니다');
  process.exit(bad ? 1 : 0);
})();
