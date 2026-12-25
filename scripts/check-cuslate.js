/* check-cuslate.js — 🪪 <b>늦게 온 배정 줄</b>: 고객 창이 굳지 않고 다시 그려지는가

   사장님 말씀 (2026-12-07) 「응 하나에서 이제 다 된다면, 고객 이 칸에서 한번에 다 해결되도록해」
   CLAUDE.md 6번 「다 됐다로 보이는 상태에서 고칠 단추를 감추지 않는다」

   ★ 무엇을 지키는가 — 「느린 망에서 고객을 열어도, 배정 줄이 도착하면 ✏️ 고치기 단추가
     <b>다시 열지 않아도</b> 저절로 선다」. 함수 이름이나 꼴이 아니라 <b>눈에 보이는 결과</b>로 잽니다 (8번).

   왜 만들었나
     cusDbHtml 은 hdbRow(dbid) 가 없으면 「그 배정 줄을 이 기기에서 못 찾았습니다」 를 세우고,
     있어도 hdbCan(r) 이 거짓이면 ✏️ 고치기 · 🪪 올리기 · 📞 어떻게 됐나요 를 안 세웁니다.
     배정 줄(AR.db)은 서버에서 늦게 옵니다. 그런데 도착해도 고객 창을 다시 그리는 자리가 없어서,
     설계사가 느린 망에서 고객을 열면 단추 없는 창이 <b>다시 열 때까지</b> 그대로 굳었습니다.
     check-todaycrm 이 CI 에서만 들쭉날쭉했던 까닭도 이것입니다(초록 2번 · 빨강 3번 · 판 X1203).

   재는 법 — 진짜 앱 · 진짜 새 오늘 · 견본 서버(check-crmsave 의 STUB)
     [1] 배정 줄이 오기 전 상태(AR.db=null)로 고객 창을 열면 「아직 명단을 못 읽었습니다」 라고 <b>말한다</b> (1번)
     [2] 그때 ✏️ 고치기 단추는 없다 (지어내지 않음)
     [3] ★ 진짜 arLoad() 가 줄을 받아 오면 — <b>다시 열지 않아도</b> ✏️ 고치기 단추가 선다
     [4] 그 단추가 진짜 눌리는 자리에 있다 (덮이지 않았다)
*/
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..');
const CLK = require(path.join(__dirname, 'lib-clock.js'));
let bad = 0;
const is = (ok, m, info) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m + (ok || !info ? '' : ' ← ' + info)); if (!ok) bad++; };

/* 견본 서버 — check-crmsave.js 의 것을 그대로 떼어 옵니다 (두 벌로 두면 한쪽만 늙습니다 · 5번) */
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
  /* ★ 주인에게 하루 한 번 <b>3.2초 뒤에 저절로 뜨는 덮개</b>(owMaybe · z=10000)를 재워 둡니다.
     느린 기계에선 덮개를 걷은 <b>뒤에</b> 그 타이머가 터져 단추를 덮고, 그러면 「단추가 없다」 고 울어
     헛것을 잡습니다(8번). 재는 것은 「단추가 서고 눌리는가」 이지 「덮개가 언제 뜨나」 가 아닙니다. */
  await ctx.addInitScript(() => { try { localStorage.setItem('apex_ow_snooze', new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10)); localStorage.setItem('apex_guide_seen_v2', '1'); } catch (e) {} });
  await ctx.route('**://**', r => {              /* 바깥은 끊습니다 — 견본 서버와 이 통의 파일만 */
    const u = r.request().url();
    if (/supabase-js/.test(u)) return r.fulfill({ status: 200, contentType: 'text/javascript', body: STUB });
    if (u.indexOf(BASE) === 0) return r.continue();
    return r.abort();
  });
  const page = await ctx.newPage();
  await page.goto(BASE + '/app/?go=home');
  await page.waitForFunction(() => window.AR && AR.loaded && (AR.db || []).length >= 3, null, { timeout: 60000 }).catch(() => {});
  await page.evaluate(() => [...document.querySelectorAll('[id$=Ovl]')].forEach(o => o.remove()));

  const ok0 = await page.evaluate(() => !!(window.AR && (AR.db || []).length >= 3 && typeof arLoad === 'function'));
  is(ok0, '진짜 앱이 견본 계정으로 서고 배정 줄이 들어왔다');
  if (!ok0) { await browser.close(); server.close(); console.log(bad ? '\n✗ ' + bad + '가지 빨간불' : ''); process.exit(1); }

  /* 줄이 오기 전으로 되돌립니다 — 5964줄의 처음 상태 그대로(AR.db=null) */
  const dbid = await page.evaluate(() => {
    const r = (AR.db || []).filter(x => x && x.id)[1] || AR.db[0];
    window.__keep = AR.db; AR.db = null; AR.loaded = false;
    return r.id;
  });
  await page.evaluate(id => { if (window.HOME_V2 && HOME_V2.crm) HOME_V2.crm(id); else cusDbGo(id); }, dbid);
  await page.waitForTimeout(900);

  const said = await page.evaluate(() => {
    const w = document.getElementById('cusWin');
    return { open: !!w, txt: w ? w.textContent : '', fix: !!(w && [...w.querySelectorAll('[onclick]')].some(e => /crmSoloOpen\([^)]*'edit'\)/.test(e.getAttribute('onclick') || ''))) };
  });
  is(said.open && /아직 명단을 못 읽었습니다|못 찾았습니다/.test(said.txt), '[1] 줄이 오기 전에는 「아직 못 읽었습니다」 라고 말한다 (1번)', said.txt.slice(0, 50));
  is(said.open && !said.fix, '[2] 그때는 ✏️ 고치기 단추를 세우지 않는다 (지어내지 않음)');

  /* ★ 여기가 본론 — 진짜 arLoad() 가 줄을 받아 옵니다. 다시 열지 않습니다. */
  await page.evaluate(() => { AR.at = ''; arLoad(true); });
  await page.waitForFunction(() => window.AR && (AR.db || []).length >= 3, null, { timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(1200);
  /* ★ arLoad 는 <b>제가 아침 브리핑(arBriefOvl)을 엽니다</b> — 재려는 것은 「단추가 다시 섬」 이지
     「브리핑이 뜨나」 가 아니므로, 재기 전에 사람이 닫듯 걷습니다 (8번 · 헛것 금지). */
  await page.evaluate(() => [...document.querySelectorAll('[id$=Ovl]')].forEach(o => o.remove()));
  await page.waitForTimeout(250);

  const now = await page.evaluate(() => {
    const w = document.getElementById('cusWin');
    const b = w ? [...w.querySelectorAll('[onclick]')].filter(e => /crmSoloOpen\([^)]*'edit'\)/.test(e.getAttribute('onclick') || '')) : [];
    const e = b[0];
    /* 눈에 들어오게 한 뒤 잮니다 — 화면 밖에 있으면 elementFromPoint 가 못 봅니다(자의 흔, 앱의 흔이 아닙니다) */
    if (e) try { e.scrollIntoView({ block: 'center' }); } catch (x) {}
    const r = e ? e.getBoundingClientRect() : null;
    return { rows: (AR.db || []).length, fix: b.length > 0, txt: w ? w.textContent.slice(0, 50) : '(창 없음)',
             hit: !!(r && r.width > 20 && r.height > 20 && document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) &&
                     (document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) === e ||
                      e.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)))) };
  });
  is(now.rows >= 3, '배정 줄이 진짜 arLoad() 로 다시 들어왔다', '줄 ' + now.rows);
  is(now.fix, '[3] ★ 다시 열지 않아도 ✏️ 고치기 단추가 저절로 선다', now.txt);
  is(now.fix && now.hit, '[4] 그 단추가 진짜 눌리는 자리에 있다 (덮이지 않았다)');

  await browser.close(); server.close();
  console.log(bad ? '\n✗ ' + bad + '가지 빨간불' : '\n✓ 늦게 온 배정 줄에도 고객 창이 굳지 않습니다');
  process.exit(bad ? 1 : 0);
})();
