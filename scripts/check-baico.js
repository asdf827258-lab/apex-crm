/* ══ 🖊 보장분석 — 이모지가 아니라 <b>우리가 그린 그림</b>인가 (판 X719) ═════

   사장님 말씀 (2026-12-04) 「<b>하 이 테마 자체를 벗어날수가 없니 색깔만 그러고</b>,
   <b>토스 아이콘과 글씨처럼</b> 숫자부터 <b>하나도 빠지지 않고</b> 체크해줘」.

   ── 왜 이 자가 있나 ──────────────────────────────────────────────────
   판 X713~X718 에서 색·글씨·자간·모서리를 네 번 갈아입혔는데도 화면이
   <b>같은 테마로 보였습니다.</b> 재어 보니 까닭이 하나였습니다 —
   <b>색 이모지가 654개</b>(74가지) 떠 있었습니다. 이모지는 <b>운영체제 글꼴</b>로
   뜹니다. 색도 굵기도 우리가 못 바꿉니다. 그러니 색판을 아무리 갈아도
   <b>그림은 그대로</b>이고, 그것이 「테마를 못 벗어나는」 자리였습니다.

   ── 이 자가 지키는 것 (다른 자가 이미 보는 것은 안 셉니다 · 5번) ────────
     [1] <b>명단(ICO_KEEP) 밖의 색 이모지가 0인가</b> — 만들기 쪽 화면 넷과 자료 칸 여섯을 다 걸어
         ★ 판 X763 · 사장님 말씀 「<b>자주 쓰는 그림은 이모지로 돌려</b>」 — 이제 0 이 아니라
           <b>명단에 적힌 열여섯만</b> 이모지로 남습니다. 명단은 app/apex-icon.js 한 곳에 있고
           자는 그것을 <b>페이지에서 읽습니다</b>(베껴 적지 않습니다 · 5번).
           ★ 수만 0 으로 지키면 「다 그림으로 돌려놓기」 로도 통과하므로, <b>명단의 열 가지
             이상이 실제로 이모지로 서는지</b>를 같이 묻습니다 (8번).
         글토막을 읽습니다. 하나라도 남으면 어느 것인지 적습니다.
     [2] <b>그림이 실제로 섰나</b> — 0이면 이 자가 아무것도 안 본 것입니다 (1번).
     [3] <b>그림이 글자색을 따라오나</b> — stroke="currentColor". 색을 박아 두면
         테마를 갈아입힐 때 그림만 옛 색으로 남습니다.
     [4] <b>바깥 그림이 0인가</b> — &lt;img&gt;·url(http…)·png·jpg (9번).
     [5] ⛔ <b>고객에게 보여주는 장은 안 건드렸나</b> — .show 안의 이모지 수가
         <b>그대로</b>인가. 사장님 말씀 「지금 좋으니까 냅두고」.
     [6] ⛔ <b>본체는 이모지 그대로인가</b> — ICO_SWAP 이 false 인가 (판 X157).
     [7] <b>숫자가 자릿수 고정인가</b> — 숫자가 든 글토막이 모두 tabular-nums.
     [8] ⛔ <b>인쇄에서는 꺼지나</b> — tnum 을 켠 채 PDF 로 저장하면 숫자가
         유니코드를 잃어 <b>우리가 만든 제안서를 우리가 못 읽습니다</b> (4-1).

   ⚠ 색·모서리·자간·길이·바닥은 <b>안 셉니다</b> — check-baed · check-bagil ·
     check-baeasy · check-bafit 이 임자입니다 (5번).
   ⚠ 되돌림 여섯이 다 웁니다.
                                                                            */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = path.resolve(__dirname, '..');
const ICOJS = fs.readFileSync(path.join(ROOT, 'app/apex-icon.js'), 'utf8');
const BA = fs.readFileSync(path.join(ROOT, 'app/ba.html'), 'utf8');

let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = (t) => console.log('\n' + t);

const srv = http.createServer((rq, rs) => {
  let p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  let f = path.join(ROOT, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': /\.js$/.test(f) ? 'text/javascript; charset=utf-8' : 'text/html; charset=utf-8' });
  fs.createReadStream(f).pipe(rs);
});

/* 화면에서 <b>색 이모지</b>만 셉니다 — → ▾ ① 같은 단색 활자는 글자이지 그림이
   아닙니다. 그것까지 세면 헛것을 잡는 자가 됩니다 (8번). */
const SCAN = function () {
  /* ⚠⚠ 판 X763 — 이 줄이 <b>헛것을 잡았습니다</b>(8번). 🎗️ 처럼 꼬리(U+FE0F)가 붙은
     이모지에서 <b>앞 글자와 꼬리를 따로</b> 세어, 명단에 든 🎗️ 의 꼬리 27개가
     「명단 밖 이모지」 로 잡혔습니다. 꼬리는 <b>그 이모지의 일부</b>이지 다른 이모지가
     아닙니다. 그래서 앞 글자가 <b>꼬리까지 먹게</b> 합니다.
     ★ <b>홀로 남은 꼬리</b>는 그대로 잡습니다 — 맨 끝 갈래입니다. 판 X719 에서 밑글자만
       지우고 꼬리를 남겨 <b>빈 네모 17개</b>가 떴던 그 자리라, 그 알람은 살려 둡니다. */
  const COL = /[\u{1F000}-\u{1FAFF}]\u{FE0F}?|[\u{2600}-\u{27BF}]\u{FE0F}|\u{FE0F}/gu;
  const vis = (e) => { const b = e.getBoundingClientRect(); return e.offsetParent && b.width > 0 && b.height > 0; };
  /* ══ ⛔ <b>일부러 남긴 네</b> — 예외는 여기 한 줄에 (CLAUDE.md 8번) ════
     🔵 🟢 🟠 🔴 는 <b>꾸민이 아니라 뜻</b>입니다 — 전·후를 <b>색을 못 보시는
     분께</b> 알려 주는 표입니다(「뜻을 색만으로 나르지 않습니다」).
     ⚠ 제가 한 번 그림으로 바꿨다가 <b>check-bapair 가 울어 되돌렸습니다</b> — 둘을
       같은 dot 그림으로 바꾸면 currentColor 를 따라가 <b>구별이 사라집니다.</b>
       그러면 남는 것은 색뿐이고, 그것이 바로 금하는 일입니다. <b>자가 맞고 제가 틀렸습니다.</b>
     ★ 그래서 여기서 <b>빼고 세고</b>, 아래 [1-2] 에서 <b>그 표가 서 있는지를 따로
       묻습니다</b> — 다음 세션이 이것까지 그림으로 바꾸면 그때 웁니다.      */
  /* ★ 판 X763 — 사장님 말씀 「<b>자주 쓰는 그림은 이모지로 돌려</b>」.
     이제 이모지가 0 이 아니라 <b>명단에 적힌 것만</b> 남습니다. 명단은
     app/apex-icon.js 의 <b>ICO_KEEP 한 곳</b>에 있고, 자는 그것을 <b>페이지에서 읽어</b>
     씁니다 — 여기 베껴 적으면 두 곳이 되어 어긋납니다 (5번). */
  const KEEPMAP = (typeof ICO_KEEP === 'object' && ICO_KEEP) ? ICO_KEEP : {};
  const KEEP = '\u{1F535}\u{1F7E2}\u{1F7E0}\u{1F534}';
  const o = { n: 0, kinds: {}, where: [], ico: 0, hard: [], img: 0, show: 0, num: 0, numBad: [], keep: 0, keepKind: {}, keepList: Object.keys((typeof ICO_KEEP === 'object' && ICO_KEEP) || {}) };
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let t;
  while ((t = w.nextNode())) {
    const el = t.parentElement; if (!el || !vis(el)) continue;
    let ms = (t.nodeValue || '').match(COL);
    if (ms) {
      if (el.closest('.show')) { o.show += ms.length; continue; }
      const keepRe = new RegExp('[' + KEEP + ']', 'u');
      const inKeep = (m) => keepRe.test(m) ||
        !!(KEEPMAP[m] || KEEPMAP[m.replace(/\uFE0F/g, '')]);
      const kept = ms.filter(inKeep);
      o.keep += kept.length;
      kept.forEach((m) => { const b = m.replace(/\uFE0F/g, '');
        o.keepKind[b] = (o.keepKind[b] || 0) + 1; });
      ms = ms.filter((m) => !inKeep(m));
      o.n += ms.length;
      ms.forEach((m) => { o.kinds[m] = (o.kinds[m] || 0) + 1; });
      if (ms.length && o.where.length < 6) o.where.push(ms[0] + ' ⟨' + (t.nodeValue || '').trim().slice(0, 18) + '⟩');
    }
    /* [7] 숫자 — 보이는 글토막마다 */
    if (/\d/.test(t.nodeValue || '') && (t.nodeValue || '').trim() && !el.closest('.show')) {
      o.num++;
      const fv = getComputedStyle(el).fontVariantNumeric || '';
      if (!/tabular/.test(fv)) o.numBad.push((t.nodeValue || '').trim().slice(0, 18));
    }
  }
  [].forEach.call(document.querySelectorAll('svg.ico'), (s) => {
    if (s.closest('.show')) return;
    o.ico++;
    const st = String(s.getAttribute('stroke') || '');
    if (st && st.toLowerCase() !== 'currentcolor') o.hard.push(st);
  });
  o.img = document.querySelectorAll('img, image').length;
  return o;
};

(async () => {
  await new Promise((r) => srv.listen(0, r));
  const port = srv.address().port;
  const br = await chromium.launch({ args: ['--no-sandbox'] });
  const pg = await br.newPage({ viewport: { width: 1280, height: 900 } }); await pg.addInitScript(() => { window.BA_UI = 'pro'; });   /* 판 X746 — 이 자는 예전 네 걸음(자세히) 화면을 잽니다 · 작업대는 check-bawork */
  const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e).slice(0, 110)));
  /* ★ 바깥을 막습니다 — 점검이 사장님 서버를 읽으면 안 됩니다 (check-netblock) */
  await pg.route('**://**', (r) => {
    const u = r.request().url();
    if (u.indexOf('127.0.0.1:' + port) >= 0 || u.startsWith('data:') || u.startsWith('blob:')) return r.continue();
    return r.abort();
  });
  await pg.goto('http://127.0.0.1:' + port + '/app/ba.html', { waitUntil: 'load' });
  await pg.waitForTimeout(2200);
  await pg.evaluate(() => { try { doSample(); } catch (e) {} });
  await pg.waitForTimeout(1500);

  /* ⚠ <b>걸음 넷과 자료 칸 여섯을 다 걸어</b> 봅니다 — 한 걸음만 보고 「0개」 라
     하면 그것이 사장님께서 말씀하신 「빠지는 것」 입니다 (1번). */
  const T = { n: 0, kinds: {}, where: [], ico: 0, hard: [], img: 0, show: 0, num: 0, numBad: [], keep: 0, keepKind: {}, keepList: [] };
  const sum = (o) => {
    T.n += o.n; T.ico += o.ico; T.img = Math.max(T.img, o.img); T.show += o.show; T.keep += o.keep;
    /* 판 X763 — 명단은 걸음마다 같고, 선 가짓수는 <b>합쳐서</b> 봅니다 */
    if ((o.keepList || []).length > T.keepList.length) T.keepList = o.keepList;
    Object.keys(o.keepKind || {}).forEach((k) => { T.keepKind[k] = (T.keepKind[k] || 0) + o.keepKind[k]; });
    T.num += o.num;
    Object.keys(o.kinds).forEach((k) => { T.kinds[k] = (T.kinds[k] || 0) + o.kinds[k]; });
    o.where.forEach((x) => { if (T.where.length < 6) T.where.push(x); });
    o.hard.forEach((x) => T.hard.push(x));
    o.numBad.forEach((x) => { if (T.numBad.length < 6) T.numBad.push(x); });
  };
  for (const st of [1, 2, 3, 4]) {
    await pg.evaluate((n) => { try { bsGo(n); } catch (e) {} }, st);
    await pg.waitForTimeout(650);
    sum(await pg.evaluate(SCAN));
  }
  for (const k of ['brain', 'fit', 'study', 'age', 'dict', 'guide']) {
    await pg.evaluate((kk) => { try { bkGo(kk); } catch (e) {} }, k);
    await pg.waitForTimeout(550);
    sum(await pg.evaluate(SCAN));
  }
  await pg.evaluate(() => { try { closePanel(); } catch (e) {} });

  head('[1] ⛔ <b>명단에 없는</b> 색 이모지가 0인가 — 만들기 넷 · 자료 여섯을 다 걸어 봄');
  const kn = Object.keys(T.kinds);
  is(T.n === 0, '명단 밖 색 이모지 ' + T.n + '개 · ' + kn.length + '가지 (전에는 654개 · 74가지 · 명단과 🔵🟢🟠🔴 ' + T.keep + '개는 미포함)' +
    (T.n ? '  ⟨' + T.where.join(' / ') + '⟩' : ''));
  /* ★ 판 X763 — <b>되돌린 것이 정말 이모지로 서는지</b>도 묻습니다.
     수만 0 으로 지키면 「다 그림으로 돌려놓기」 로도 통과합니다 — 그것은
     사장님 말씀의 <b>반대</b>입니다. 명단에 적힌 열여섯 중 <b>열 가지 이상</b>이
     화면에 이모지로 서야 합니다(걸음·칸마다 쓰이는 것이 달라 전부는 아닙니다). */
  const kk = Object.keys(T.keepKind || {});
  is(T.keepList.length >= 16,
    '명단(ICO_KEEP)이 <b>앱에 서 있나</b> — ' + T.keepList.length + '가지 (\uFE0F 붙은 짝 포함)');
  is(kk.length >= 10,
    '그중 <b>이모지로 실제로 선 것</b> ' + kk.length + '가지 · ' + T.keep + '개 ⟨' + kk.slice(0, 8).join(' ') + '⟩');

  head('[1-2] ⛔ 색을 못 보시는 분께 알려 주는 표(🔵🟢)는 <b>남아 있나</b>');
  is(T.keep > 0, '그 표가 ' + T.keep + '개 서 있나 (0이면 누가 그림으로 바꿔 뜻을 <b>색만으로</b> 나르게 된 것입니다)');

  head('[2] 그림이 실제로 선 것인가');
  is(T.ico > 50, '선 그림이 ' + T.ico + '곳 (0이면 이 자가 아무것도 안 본 것입니다 · 1번)');
  is(ICOJS.indexOf('icoOpen') > 0 && BA.indexOf('icoOpen(') > 0,
    '보장분석이 그림 문을 제 손으로 여나 (icoOpen)');

  head('[3] 그림이 글자색을 따라오나 — 색을 박아 두면 테마만 따로 놉니다');
  is(!T.hard.length, '색이 박힌 그림 ' + T.hard.length + '곳' +
    (T.hard.length ? ' ⟨' + T.hard.slice(0, 3).join(' / ') + '⟩' : ''));

  head('[4] 바깥 그림을 안 끌어다 쓰나 (9번)');
  is(T.img === 0, '<img> ' + T.img + '개');
  is(!/<image|url\(https?:|\.png|\.jpg/i.test(ICOJS), '그림 한 벌에 바깥 주소가 없나');

  /* ── [5] ⛔ 고객 화면 — <b>글자로 찾지 않고 실제로 열어 봅니다</b> ────
     ⚠ 처음에 「data-noico 라는 글자가 파일에 있나」 로 물었는데, 그 글자가
       <b>제가 쓴 주석에도</b> 있어서 떼어 보아도 자가 안 울었습니다. 자는
       <b>「무엇을 지키는가」 를 재야 합니다</b> — 「지금 어떤 글자가 있나」 가
       아닙니다 (CLAUDE.md 8번). 지키려는 것은 <b>고객 장의 이모지가
       그대로 있는가</b> 입니다 — 사장님 말씀 「지금 좋으니까 냅두고」.    */
  await pg.evaluate(() => { try { S.mode = 'show'; save(); render(); } catch (e) {} });
  await pg.waitForTimeout(1300);
  const SH = await pg.evaluate(() => {
    const COL = /[\u{1F000}-\u{1FAFF}]\u{FE0F}?|[\u{2600}-\u{27BF}]\u{FE0F}/gu;
    const sh = document.querySelector('.show');
    if (!sh || !sh.offsetParent) return { stood: false };
    let emo = 0, ico = 0;
    const w = document.createTreeWalker(sh, NodeFilter.SHOW_TEXT);
    let t; while ((t = w.nextNode())) { const m = (t.nodeValue || '').match(COL); if (m) emo += m.length; }
    /* ⚠⚠ 처음에 「고객 장에 svg.ico 가 0곳인가」 로 물어 <b>22곳</b>이 나왔는데,
       그것은 제가 넣은 것이 아니라 <b>발표 장이 원래 가지고 있던</b>(.baic) 그림
       이었습니다. 자가 <b>엉뚱한 것을 재고</b> 있었습니다 (8번).
       지키려는 것은 「그림이 없나」 가 아니라 <b>「제가 갈아끼운 것이 없나」</b>
       입니다. 갈아끼운 자리에는 <b>data-emo</b> 표가 붙습니다 — 그것만 셉니다. */
    ico = sh.querySelectorAll('[data-emo] svg.ico, svg.ico[data-emo]').length;
    return { stood: true, emo: emo, ico: ico, own: sh.querySelectorAll('svg.ico').length };
  });
  await pg.evaluate(() => { try { S.mode = 'edit'; save(); render(); } catch (e) {} });
  await pg.waitForTimeout(800);
  head('[5] ⛔ 고객에게 보여주는 장은 안 건드렸나 — 열어서 재었습니다');
  is(SH.stood, '보여주기가 실제로 선나 (안 서면 아래 수는 헛것입니다 · 1번)');
  is(SH.stood && SH.emo > 0,
    '고객 장의 이모지가 <b>그대로 있나</b> — ' + SH.emo + '개 (0이면 제가 고객 화면까지 갈아입힌 것입니다)');
  is(SH.stood && SH.ico === 0,
    '고객 장에 <b>제가 갈아끼운 그림</b>이 0인가 — ' + SH.ico + '곳 (그 장이 원래 가진 그림 세지 않음: ' + SH.own + '곳)');

  head('[6] ⛔ 본체는 이모지 그대로인가 (판 X157 · 사장님 말씀)');
  is(/var ICO_SWAP\s*=\s*false/.test(ICOJS), 'ICO_SWAP 이 false 인가 — 켜면 본체가 같이 바뀝니다');

  head('[7] 숫자가 자릿수 고정인가 (숫자가 든 글토막 ' + T.num + '곳)');
  is(T.num > 30, '숫자가 실제로 섰나 — ' + T.num + '곳');
  is(!T.numBad.length, '자릿수 고정이 안 된 곳 ' + T.numBad.length +
    (T.numBad.length ? ' ⟨' + T.numBad.map((x) => '「' + x + '」').join(' ') + '⟩' : ''));

  head('[8] ⛔ 인쇄에서는 자릿수 고정을 끄나 (4-1)');
  /* ★ 재는 것은 <b>인쇄 모드에서 실제로 꺼지나</b> 입니다 — 글자로 안 찾습니다 (8번) */
  await pg.evaluate(() => { try { bsGo(1); } catch (e) {} });
  await pg.waitForTimeout(400);
  await pg.emulateMedia({ media: 'print' });
  await pg.waitForTimeout(400);
  const pr = await pg.evaluate(() => getComputedStyle(document.body).fontVariantNumeric || '');
  await pg.emulateMedia({ media: 'screen' });
  is(!/tabular/.test(pr), '인쇄에서 body 가 tabular 가 아닌가 — 「' + (pr || 'normal') + '」' +
    ' (켜 두면 PDF 에서 숫자가 유니코드를 잃어 우리가 다시 못 읽습니다)');

  head('[9] 조용한가');
  is(!errs.length, '터진 것 ' + errs.length + (errs.length ? ' ⟨' + errs.slice(0, 2).join(' / ') + '⟩' : ''));

  await br.close(); srv.close();
  console.log('\n' + (bad
    ? '✗ ' + bad + '가지가 어긋났습니다'
    : '✓ 🖊 <b>자주 쓰는 것은 이모지</b>, 나머지는 우리가 그린 그림이 서고, 숫자는 자릿수가 맞고, 고객 화면과 본체는 그대로입니다.'));
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
