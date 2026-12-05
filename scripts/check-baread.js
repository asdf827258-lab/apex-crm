/* ══ 📖 칸 안 글이 눈에 들어오나 (판 X714) ═══════════════════════════════

   사장님 말씀 (2026-12-03) 「안에 텍스트를 조금더 <b>잘 구분</b>하고 <b>보기 쉽게</b>
   할수 있도록 만들어 너무 <b>눈에 안들어오는데</b>」.

   ── 손대기 전에 <b>재어 본 것</b> (짐작하지 않았습니다) ──────────────────
     칸 안 글 토막 78개를 재니 세 가지가 걸렸습니다.
       ① <b>본문이 13px</b> 이었습니다 (71/78). 13px 은 이 저장소의 <b>바닥</b>이지
          읽는 글의 크기가 아닙니다 — 바닥에 붙여 두면 설명문도 이름표처럼 보입니다.
       ② <b>한 줄이 78자</b> 였습니다 (55자 넘는 토막 20개). 한글은 한 줄
          <b>35~45자</b>가 읽히고, 그 너머는 <b>줄 끝에서 다음 줄 첫 글자를 눈이
          못 찾습니다.</b> 사장님이 「눈에 안 들어온다」 고 하신 가장 큰 원인입니다.
          사장님 시안도 글을 <b>좁은 단</b>으로 썰어 2단으로 세웁니다.
       ③ 글 토막의 <b>65%가 굵은 글씨</b>(700)였습니다. 다 굵으면 굵은 것이
          <b>강조가 아닙니다</b>.

   ── 이 자가 지키는 것 ───────────────────────────────────────────────
     [1] <b>읽는 글이 바닥에 안 붙나</b> — 25자 넘는 글 토막이 14px 이상인가
         (이름표 · 단추 · 표 칸은 뺍니다 — 거기는 13px 이 맞습니다)
     [2] <b>한 줄이 너무 길지 않나</b> — 55자 넘는 토막 0개
     [3] <b>굵은 것이 강조인가</b> — 굵은 글 토막이 전체의 35% 아래
     [4] <b>줄 사이가 트였나</b> — 읽는 글의 줄간격 1.65 이상
     [5] <b>이름표가 글과 갈리나</b> — 칸 이름표가 본문보다 굵고(800) 앞에 주황 줄
     [6] ⛔ <b>고객 화면에 안 번졌나</b> — .show 안에 .card 가 0개

   ⚠ 길이(화면이 길어졌나)는 <b>안 셉니다</b> — check-baeasy 가 임자입니다 (5번).
     대비·13px 바닥·44px 은 check-read · check-bafit 이 임자입니다.
   ⚠ 되돌림 다섯이 다 웁니다.
                                                                           */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = path.resolve(__dirname, '..');
/* 강조색은 <b>못 박지 않고</b> ba.html 에서 읽습니다 (판 X718 · 8번) */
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

(async () => {
  await new Promise((r) => srv.listen(0, r));
  const port = srv.address().port;
  const br = await chromium.launch();
  const pg = await br.newPage({ viewport: { width: 1440, height: 900 } }); await pg.addInitScript(() => { window.BA_UI = 'pro'; });   /* 판 X746 — 이 자는 예전 네 걸음(자세히) 화면을 잽니다 · 작업대는 check-bawork */
  await pg.route('**://**', (r) => (r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort()));
  const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e).slice(0, 140)));
  await pg.addInitScript(() => { window.BA_STEP_DEFAULT = 0; });
  await pg.goto('http://127.0.0.1:' + port + '/app/ba.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForTimeout(1200);
  await pg.evaluate(() => { localStorage.clear(); doSample(); go('edit'); });
  await pg.waitForTimeout(1200);

  const R = await pg.evaluate(() => {
    const vis = (e) => { const b = e.getBoundingClientRect(); return e.offsetParent && b.width > 1 && b.height > 1; };
    const O = { runs: [], small: [], long: [], boldN: 0, tightLH: [], n: 0 };
    document.querySelectorAll('.card *').forEach((e) => {
      if (e.closest('.show') || !vis(e)) return;
      /* 이름표 · 단추 · 표 칸 · 제목은 읽는 글이 아닙니다 — 거기는 13px 이 맞습니다 */
      if (e.closest('button,label,th,h1,h2,h3,summary,.mini,.btn,.tab')) return;
      if (/^(BUTTON|LABEL|TH|H1|H2|H3|SUMMARY|OPTION|INPUT|SELECT)$/.test(e.tagName)) return;
      const t = [].filter.call(e.childNodes, (n) => n.nodeType === 3)
        .map((n) => n.nodeValue.trim()).join(' ').trim();
      if (t.length < 25) return;
      const cs = getComputedStyle(e), b = e.getBoundingClientRect();
      const px = Math.round(parseFloat(cs.fontSize));
      const lh = parseFloat(cs.lineHeight) / px;
      const perLine = Math.round(b.width / px);
      O.n++;
      if (+cs.fontWeight >= 600) O.boldN++;
      if (px < 14) O.small.push({ px: px, t: t.slice(0, 22), sel: e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0] });
      if (perLine > 55) O.long.push({ n: perLine, t: t.slice(0, 22), sel: e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0] });
      if (lh && lh < 1.65) O.tightLH.push({ lh: +lh.toFixed(2), t: t.slice(0, 18) });
    });
    /* [5] 이름표가 글과 갈리나 */
    const lab = document.querySelector('.card .f label');
    O.lab = lab ? (function () { const c = getComputedStyle(lab);
      return { w: +c.fontWeight, bl: c.borderLeftWidth, bc: c.borderLeftColor, ls: c.letterSpacing }; })() : null;
    return O;
  });

  head('[1] 읽는 글이 바닥(13px)에 안 붙나 — 글 토막 ' + R.n + '개');
  is(R.n >= 25, '읽는 글이 실제로 섰나 — ' + R.n + '개 (0이면 이 자가 아무것도 안 본 것입니다)');
  is(!R.small.length, '25자 넘는 글이 모두 14px 이상인가 — 바닥에 붙은 것 ' + R.small.length +
    (R.small.length ? ' ⟨' + R.small.slice(0, 4).map((x) => x.sel + ' ' + x.px + 'px 「' + x.t + '…」').join(' / ') + '⟩' : ''));

  head('[2] 한 줄이 너무 길지 않나 — 한글은 35~45자');
  is(!R.long.length, '55자 넘는 토막 ' + R.long.length + '개 (손대기 전 20개 · 가장 긴 것 78자)' +
    (R.long.length ? ' ⟨' + R.long.slice(0, 4).map((x) => x.n + '자 ' + x.sel).join(' / ') + '⟩' : ''));

  head('[3] 굵은 것이 강조인가');
  const pct = R.n ? Math.round(100 * R.boldN / R.n) : 0;
  is(pct <= 35, '굵은 글 토막이 ' + R.boldN + '/' + R.n + ' = ' + pct + '% (35% 아래 · 손대기 전 65%)');

  head('[4] 줄 사이가 트였나');
  is(!R.tightLH.length, '읽는 글의 줄간격이 1.65 이상인가 — 좁은 것 ' + R.tightLH.length +
    (R.tightLH.length ? ' ⟨' + R.tightLH.slice(0, 3).map((x) => x.lh + ' 「' + x.t + '…」').join(' / ') + '⟩' : ''));

  head('[5] 이름표가 글과 갈리나');
  is(!!R.lab, '칸 이름표가 있나');
  if (R.lab) {
    is(R.lab.w >= 800, '본문(400)보다 굵은가 — ' + R.lab.w);
    is(parseFloat(R.lab.bl) >= 2, '앞에 세로줄이 섰나 — ' + R.lab.bl);
    /* ⚠ 판 X718 — 여기에 <b>주황을 못 박아</b> 두었습니다(255,123,15). 테마가
       보라로 바뀌자 <b>앱이 아니라 자가</b> 울었습니다 — CLAUDE.md 8번이 적어 둔
       그 자리입니다. 지키려는 것은 「그 줄이 <b>강조색</b>인가」 이지 「주황인가」 가
       아닙니다. 강조색은 ba.html 의 --e-ora 에서 <b>읽어</b> 옵니다 — 못 박지 않습니다.
       ⚠ 넓히되 느슨하게는 안 합니다 — 회색 줄이나 선 색이면 여전히 웁니다. */
    /* ★ 판 X745 — 테마가 <b>둘</b>(목각 · 돈의길)이 되었습니다. 소스의 첫 --e-ora 는 돈의길 값이라
       목각에서는 또 <b>자가</b> 웁니다. 지금 화면이 실제로 입은 --e-ora 를 <b>읽어</b> 옵니다 (8번). */
    const live = await pg.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--e-ora').trim().toUpperCase());
    const acc = /^#[0-9A-F]{6}$/.test(live) ? live : ((BA.match(/--e-ora\s*:\s*(#[0-9A-Fa-f]{6})/) || [])[1] || '');
    const accRgb = acc ? [1, 3, 5].map((i) => parseInt(acc.substr(i, 2), 16)).join(', ') : 'xx';
    is(R.lab.bc.indexOf(accRgb) >= 0,
      '그 줄이 강조색인가 (--e-ora = ' + acc + ' → rgb(' + accRgb + ')) — ' + R.lab.bc);
  }

  /* [6] 고객 화면 */
  await pg.evaluate(() => { S.mode = 'show'; save(); render(); });
  await pg.waitForTimeout(1200);
  const sc = await pg.evaluate(() => ({ card: document.querySelectorAll('.show .card').length,
    stood: !!document.querySelector('.show') }));
  head('[6] ⛔ 고객 화면에 안 번졌나');
  is(sc.stood, '보여주기가 실제로 섰나');
  is(sc.card === 0, '고객 화면 안에 .card 가 ' + sc.card + '개 (0이어야 이 옷이 안 번집니다)');

  head('[7] 조용한가');
  is(!errs.length, '터진 것 ' + errs.length + (errs.length ? ' ⟨' + errs.slice(0, 2).join(' / ') + '⟩' : ''));

  await br.close(); srv.close();
  console.log('\n' + (bad ? '✗ ' + bad + '가지가 어긋났습니다'
    : '✓ 📖 칸 안 글이 눈에 들어옵니다 — 14px · 한 줄 55자 안 · 굵은 것은 강조일 때만.'));
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error('✗ ' + e.message); try { srv.close(); } catch (x) {} process.exit(1); });
