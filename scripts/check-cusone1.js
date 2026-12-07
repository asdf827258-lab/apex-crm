/* ══ 👥 <b>고객은 한 곳 · 오늘에 그 한 줄</b> (판 X765) ═══════════════════════

   사장님 말씀 2026-12-07 — 「지금 <b>2가지로 분류</b>되어있는데, 내가 보았을땐
   <b>하나로 만들어서 찾게</b>하고, 그 하나로 된게 → <b>오늘에서 뜨도록</b> 만들어야 할거
   같아 / 보장전후만들기 자료 첨부 / 청구이력 / 고객정보 이거를 <b>한곳에서 관리</b>」.
   여쭈니 두 곳을 짚어 주셨습니다 — ① 👥 고객 과 🗂 팀·DB 관리  ② 오늘 연락할 사람.

   ⚠ <b>먼저 재고, 이미 된 것은 또 만들지 않았습니다</b> (5번 — 쌍둥이).
     · 👥 고객 하나로 묶는 일은 <b>다른 세션이 끝냈습니다</b>(판 X761 · X762).
     · 오늘도 <b>이미 한 명단</b>입니다 — 단계 여덟을 한 분씩 심으니 hmSteps 에 여덟이
       다 섰습니다. 그러니 <b>명단을 새로 만들지 않았습니다.</b>
     · 고객정보 · 청구이력 · 전·후 자료도 <b>이미 고객 한 장</b>에 있습니다
       (정보 탭 · 보장 탭의 「🗓 만기 · 🧾 청구 이력」 · 보장 탭의 저장 자료).
   ★ 모자랐던 것은 <b>명단이 아니라 거기 붙은 말</b>이었습니다 — 2026-09-21 에 AP·PC·CS 를
     🩺 고객 체크로 가르면서, 그 칸이 세우는 <b>「읽은 증권에서 오늘 꺼낼 한 가지」</b> 가
     오늘에는 없었습니다. 그 말을 오늘로 가져왔습니다.

   ── 이 자가 지키는 것 ─────────────────────────────────────────
     [1] <b>오늘이 한 명단인가</b> — 단계 여덟을 심으면 여덟이 다 오늘 줄에 선다.
         (갈라지면 그 자리에서 웁니다)
     [2] <b>그 말이 오늘에 서나</b> — 읽은 증권이 있으면 그분 카드에 🩺 한 줄.
     [3] ★★ <b>안 읽었으면 아무 말도 안 짓는다</b> — CHKS 를 아직 안 받았으면 null.
         「없다」 가 아니라 「모른다」 입니다 (1번). 서버도 새로 안 부릅니다 (7번).
     [4] ★★ <b>말을 짓는 곳이 하나인가</b> — hmChkSay 는 chkSay 를 부르기만 한다.
         새 문구를 여기서 지으면 두 곳이 다른 말을 합니다 (5번).
     [5] ★★ <b>이어 둔 사람만 잇는다</b> — cid 가 없으면 말을 안 붙인다.
         이름이 비슷하다고 붙이면 <b>다른 사람의 증권</b>을 그분 것이라 말합니다 (1번).
     [6] ⛔ <b>지우지 않았다</b> (6번) — 🩺 고객 체크 칸도, 🗂 팀·DB 관리의 「🙋 내 고객」
         단추도 그대로 있고, 둘 다 <b>어디로 가는지 글로</b> 말한다.
     [7] 터진 것 0 · 만들기 화면이 서버를 새로 안 부른다.

   돌리기:  node scripts/check-cusone1.js                                      */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = process.cwd(), PORT = 9618;
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = (t) => console.log('\n' + t);
const MT = { '.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8',
  '.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.svg':'image/svg+xml' };
const srv = http.createServer((q, s) => {
  let p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  try { if (fs.statSync(p).isDirectory()) p = path.join(p, 'index.html'); } catch (e) {}
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; }
    s.writeHead(200, { 'Content-Type': MT[path.extname(p).toLowerCase()] || 'application/octet-stream' }); s.end(d); });
});
/* 씨앗은 <b>이미 있는 자</b>에서 가져옵니다 — 베껴 적지 않습니다 (5번) */
const SRC = fs.readFileSync(path.join(ROOT, 'scripts/check-cusskin.js'), 'utf8');
const a0 = SRC.indexOf('const SEED = () => {'), z0 = SRC.indexOf('\n};', a0) + 3;
const SEEDBODY = SRC.slice(a0, z0).replace('const SEED = () =>', 'window.__SEED = () =>');
const IDX = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
const DBC = fs.readFileSync(path.join(ROOT, 'db-crm.html'), 'utf8');

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 900 }, deviceScaleFactor: 1 });
  await ctx.addInitScript(() => { try { localStorage.setItem('apex_home_v2', '1'); } catch (e) {} });
  /* ★ 7번이 말하는 「서버 부름」은 표를 읽는 것입니다 — 집 꼴은 /rest/v1/ 입니다
     (check-mytodo 와 같은 걸개). 글꼴·라이볠러리 내려받기는 여기서 따로 세지
     않습니다 — check-netblock · check-egress 가 이미 봅니다 (5번). */
  let hit = 0; const HIT = [];
  await ctx.route('**://**', (r) => { const u = r.request().url();
    if (/127\.0\.0\.1|localhost/.test(u)) return r.continue();
    if (/\/(rest|auth)\/v1\//.test(u)) { hit++; HIT.push(u.slice(0, 64)); }
    return r.abort(); });
  const pg = await ctx.newPage();
  const errs = []; pg.on('pageerror', (e) => errs.push(String(e).slice(0, 90)));
  await pg.goto('http://127.0.0.1:' + PORT + '/app/index.html', { waitUntil: 'domcontentloaded', timeout: 80000 });
  await pg.waitForTimeout(3500);
  await pg.evaluate(SEEDBODY + ';window.__SEED();');

  head('[1] ★★ <b>오늘이 한 명단인가</b> — 단계 여덟을 심어 봅니다');
  const eight = await pg.evaluate(() => {
    const ago = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
    const ST = ['TA', 'AP', 'PC', 'CS', '부재', '기고객', '거절', '미접촉'];
    OSC.loaded = true;
    OSC.list = ST.map((s, i) => ({ id: 'c' + i, name: '홍길동' + i, name_masked: '홍○○',
      advisor_id: 'me', stage: s, created_at: ago(40) }));
    if (typeof AR !== 'undefined') { AR.loaded = true;
      AR.cliRows = OSC.list.map((c) => ({ id: c.id, name: c.name, name_masked: c.name_masked, advisor_id: 'me' }));
      AR.db = ST.map((s, i) => ({ id: 'd' + i, who: 'me', name: '홍○○', customer_name: '홍○○',
        stage: s, advisor_id: 'me', assigned_at: ago(40), client_id: 'c' + i })); }
    let n = 0; try { n = (hmSteps() || []).filter((x) => x.id && String(x.id).indexOf('c') === 0).length; } catch (e) {}
    return n;
  });
  is(eight >= 8, '단계 여덟이 <b>오늘 한 줄</b>에 다 섰나 — ' + eight + '명 (갈라지면 여기서 웁니다)');

  head('[3] ★★ <b>안 읽었으면 아무 말도 안 짓는다</b> (1번 · 7번)');
  const quiet = await pg.evaluate(() => {
    const r = { rows: (typeof CHKS !== 'undefined' && CHKS.rows) ? CHKS.rows.length : null };
    try { r.say = hmChkSay({ id: 'c1' }); } catch (e) { r.say = 'x'; }
    return r;
  });
  is(quiet.rows === null, '\uD83E\uDE7A 를 안 열었으면 읽은 기록이 <b>없는 상태</b>인가 — ' + quiet.rows);
  is(quiet.say === null, '그때 말이 <b>null</b> 인가 (0 이나 빈 글이 아니라) — ' + JSON.stringify(quiet.say));

  head('[2] ★★ <b>읽은 증권이 있으면 오늘 카드에 그 말이 선다</b>');
  await pg.evaluate(() => {
    const ago = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
    const SUM = { top: { gain: [{ n: '암진단비', b: 1000, a: 3000 }], loss: [] } };
    CHKS.rows = [{ client_id: 'c1', created_at: ago(5), sum: SUM }];
    CHKS.by = { c1: { at: ago(5), sum: SUM } }; CHKS.busy = false;
  });
  const said = await pg.evaluate(() => {
    let s = null; try { s = hmChkSay({ id: 'c1' }); } catch (e) {}
    return s ? { line: s.line.slice(0, 40), at: s.at } : null;
  });
  is(!!said && said.line.length > 5, '말이 섰나 — ' + (said ? '⟨' + said.line + '…⟩' : '없음'));
  await pg.evaluate(() => go('home'));
  await pg.waitForTimeout(1800);
  await pg.evaluate(() => { try { if (window.HOME_V2 && HOME_V2.paint) HOME_V2.paint(); } catch (e) {} });
  await pg.waitForTimeout(1200);
  const onToday = await pg.evaluate(() => /읽은 증권으로/.test(document.body.innerText));
  is(onToday, '그 말이 <b>오늘 화면</b>에 실제로 서나');
  const acts = await pg.evaluate(() => {
    const c = document.querySelector('#hv2 .qc .qchk');
    if (!c) return { no: '단추 칸이 없음' };
    const B = [].slice.call(c.querySelectorAll('button'));
    return { n: B.length, h: B.map((b) => b.getAttribute('onclick') || ''),
      low: B.filter((b) => b.getBoundingClientRect().height < 44).length };
  });
  is(!acts.no && acts.n >= 2, '그 줄에서 <b>바로 손을 쓰 단추</b>가 서나 — ' +
    (acts.no || acts.n + '개'));
  is(!acts.no && acts.h.join('|').indexOf('chkCopy(') >= 0 &&
     acts.h.join('|').indexOf('hmFinGo(') >= 0,
    '그 단추가 <b>쓰던 함수</b>를 부르나 (chkCopy · hmFinGo — 새로 지은 것 아님 · 5번)');
  is(!acts.no && acts.low === 0, '44px 밑으로 내려간 단추 ' + (acts.low === undefined ? '?' : acts.low) + '개');

  head('[5] ★★ <b>이어 둔 사람만 잇는다</b> (1번 — 남의 증권을 그분 것이라 말하지 않기)');
  const noLink = await pg.evaluate(() => {
    let s = 'x'; try { s = hmChkSay({ id: 'c7' }); } catch (e) {}   /* 읽은 기록이 없는 분 */
    let z = 'x'; try { z = hmChkSay({ id: '없는아이디' }); } catch (e) {}
    return { 다른분: s, 없는분: z };
  });
  is(noLink.다른분 === null && noLink.없는분 === null,
    '읽은 기록이 없는 분 · 없는 아이디에는 말을 <b>안 붙이나</b> — ' + JSON.stringify(noLink));

  head('[4] ★★ <b>말을 짓는 곳이 하나인가</b> (5번)');
  const fn = (IDX.match(/function hmChkSay\(x\)\{[\s\S]*?\n\}/) || [''])[0];
  is(/chkSay\(/.test(fn), 'hmChkSay 가 <b>chkSay 를 부르나</b> (새로 짓지 않고)');
  is(!/osEsc\(|\.split\('\{cov\}'\)|'읽어 보니|한 가지만/.test(fn),
    'hmChkSay 안에 <b>제가 지은 문구가 없나</b> — 있으면 두 곳이 다른 말을 합니다');
  is((IDX.match(/function hmChkSay/g) || []).length === 1, 'hmChkSay 가 <b>한 벌</b>인가');

  head('[6] ⛔ <b>지우지 않았고, 어디로 가는지 말한다</b> (6번)');
  is(/function chkHtml\(\)/.test(IDX), '\uD83E\uDE7A 고객 체크 칸이 <b>그대로 있나</b>');
  /* ★★ 이름으로 잡지 않습니다 — 2026-12-07 에 chk-one 을 걸개로 썼다
     CSS 에도 그 이름이 있어 <b>지워도 우지 않았습니다.</b> 8번에 적힌 그
     자리입니다 — 태그·클래스·함수 이름이 아니라 <b>눌러 가는지</b>로 재세요. */
  /* ★★ <b>죽었던 단추</b> — 2026-12-07 에 재어 보니 오늘에서 🩺 로 가는 길이
     AR.cat 만 바꾸고 <b>화면은 움직이지 않았습니다</b>(arPaint 는 #arPane 이 이미
     서 있어야 가능하고, 새 오늘에는 그 판이 없습니다). 지금은 찾기가 쓰던
     navGoIn 을 부릅니다 — 여기서 <b>정말 그 칸이 설다</b>는 것을 재여 둡니다 (6번). */
  /* ★ 서버 부름은 <b>여기서 자릅니다</b> — 🩺 칸은 역릴 때 제 기록을 한 번
     받아 옵니다(그 칸에 그렇게 적혀 있습니다). 재려는 것은 <b>오늘에 말을
     세우는 동안 서버를 부르는가</b> 이므로, 칸을 여는 지점에서 끔업니다. */
  const hit0 = hit;
  const door = await pg.evaluate(() => {
    try { hmChkGo(); } catch (e) { return { no: 'hmChkGo 없음' }; }
    return {};
  });
  await pg.waitForTimeout(2400);
  const up = await pg.evaluate(() => ({ pane: !!document.getElementById('arPane'),
    chk: !!document.getElementById('chkPane') }));
  is(!door.no && up.chk, '★★ 오늘에서 🩺 로 가는 길이 <b>정말 그 칸을 세우나</b> — ' +
    (door.no || JSON.stringify(up)) + ' (죽은 단추를 안 둡니다 · 6번)');
  const got = await pg.evaluate(() => {
    const host = document.getElementById('chkPane');
    if (!host) return { no: '🩺 칸이 안 섬' };
    const bs = [].slice.call(host.querySelectorAll('button'))
      .filter((b) => /오늘/.test(b.textContent || ''));
    if (!bs.length) return { no: '오늘로 가는 단추가 없음' };
    const t = bs[0].textContent.trim().slice(0, 24);
    bs[0].click();
    return { txt: t };
  });
  await pg.waitForTimeout(1600);
  const landed = await pg.evaluate(() => {
    const h = document.getElementById('hv2');
    return !!(h && h.offsetParent !== null);
  });
  is(!got.no, '그 칸에 <b>오늘로 가는 단추</b>가 서나 — ' +
    (got.no || '⟨' + got.txt + '⟩'));
  is(!got.no && landed,
    '눌렀을 때 <b>정말 오늘로 가나</b> — 눌러서 재었습니다 (이름이 아니라 결과 · 8번)');
  is(/data-page="mine"/.test(DBC), '\uD83D\uDDC2 팀·DB 관리의 「\uD83D\uDE4B 내 고객」 단추가 <b>그대로 있나</b>');
  is(/mine-go/.test(DBC) && /→ 👥 고객/.test(DBC),
    '그 단추가 <b>어디로 가는지</b> 글로 말하나 (또 하나의 명단처럼 안 보이게)');
  is(/pg==="mine"&&mineApp\(\)/.test(DBC), '앱 안에서는 눌러도 <b>\uD83D\uDC65 고객으로</b> 가나 (판 X761 그대로)');

  head('[8] ★★ <b>고객정보 · 증권·전·후 자료 · 증권 읽기가 한 장 에 다 있나</b>');
  /* 사장님 말씀 「보장전후만들기 자료 첨부 / 청구이력 / 고객정보 … 한곳에서 관리」.
     ★ 이미 그렇게 되어 있어 <b>다시 만들지 않았습니다</b>(5번) — 그 대습 빗장으로 재 둡니다.
     넣는 것은 한 장 안에 세 칸이 다 있는가 · 그 장이 <b>하나</b>인가. */
  const one = await pg.evaluate(() => {
    try { cusGo({ cli: 'c1' }); } catch (e) { return { no: 'cusGo 없음' }; }
    return {};
  });
  await pg.waitForTimeout(2200);
  const sec = await pg.evaluate(() => {
    const W = document.querySelectorAll('#cusWin');
    if (!W.length) return { no: '고객 한 장이 안 섬' };
    const w = W[0], q = (id) => !!w.querySelector('#' + id);
    return { win: W.length, info: q('cuwInfo'), clm: q('clmHost'), ba: q('oscBaHost'),
      tabs: [].slice.call(w.querySelectorAll('.cus-tabs button')).map((b) => b.textContent.trim()) };
  });
  is(!sec.no && sec.win === 1, '고객 한 장이 <b>한 벌</b>인가 — ' + (sec.no || sec.win + '개'));
  is(!!sec.info, '① 고객정보 칸이 그 장 안에 있나 (#cuwInfo)');
  is(!!sec.clm, '② 청구 이력 칸이 그 장 안에 있나 (#clmHost)');
  is(!!sec.ba, '③ 보장분석 전·후 자료 칸이 그 장 안에 있나 (#oscBaHost)');
  is(!!sec.tabs && sec.tabs.length >= 3, '한 장 안의 탭 — ' + JSON.stringify(sec.tabs || []));

  head('[7] 조용한가');
  is(!errs.length, '터진 것 ' + errs.length + (errs.length ? ' ⟨' + errs[0] + '⟩' : ''));
  is(hit0 === 0, '오늘에 말을 세우는 동안 서버를 부른 수 ' + hit0 +
    (hit0 ? ' ⟨' + HIT[0] + '⟩' : '') + ' — hmChkSay 는 이미 받은 것만 봅니다 (7번)');

  await b.close(); srv.close();
  console.log('\n──────────────────────────────');
  console.log(bad ? '✗ ' + bad + '가지가 어긋났습니다'
    : '✓ \uD83D\uDC65 고객은 한 곳이고, 오늘 한 줄에 「읽은 증권으로 꺼낼 한 가지」가 같이 섭니다.');
  process.exit(bad ? 1 : 0);
})();
srv.listen(PORT);
