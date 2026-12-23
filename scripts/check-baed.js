/* ══ 🟣 테마가 사장님 시안대로 입었나 (판 X713 → X715 → X716 → <b>X718</b>) ═══

   ★ 판 X718 (2026-12-04) 「<b>돈의길 테마에서 보라색</b>에 부드럽고 예쁜 글씨체와
     <b>캐릭터가 소개해주는</b> 테마로 … <b>자간, 테마, 폴더이름 등, 구분 하는 모든
     테마가 기존의 기준을 벗어나고</b>」 — 시안이 <b>셋</b>이 되었고(편집판 · 토스판 ·
     돈의길판), 강조색이 <b>주황에서 보라</b>로 바뀌었습니다.
   ★ 그래서 <b>걸개를 파일 맨 위 두 곳(ACC · RADS)으로 모았습니다</b> — CLAUDE.md 8번
     「걸개를 세 자리에 흩어 놓으면 세 번 고칩니다」. 실제로 흩어져 있어, 모서리
     사다리를 [3] 에서만 고쳤다가 [5] 가 울었습니다(앱이 아니라 자가 틀림).
   ★ 자가 보는 것은 <b>색 이름이 아니라 약속</b>입니다 — 대비 4.5 · 사다리 한 벌 ·
     큰 소리 하나 · 고객 화면 그대로. 그 넷은 테마가 또 바뀌어도 안 바뀝니다.


   사장님 말씀 (2026-12-03) 「캐릭터 수정하고, <b>입력하는 칸도 전부 재구성</b>하고
   <b>글씨 자간 등 테마 아예</b> 바꾸고 싶은데 <b>색상 디자인을 참조해서 웹사이트
   꾸민것처럼 예쁘게</b> 만들어서 해줘 <b>전체적인 테마를</b>」.

   ── 이 자가 지키는 것 (다른 자가 이미 보는 것은 안 셉니다 · 5번) ──────────
     [1] 테마 색을 <b>지어내지 않았나</b> — :root 의 --e-* 값이 모두
         <b>docs/편집판_시안.html</b> 에 적힌 값인가. 시안을 그때그때 읽습니다.
     [2] ⛔ <b>주황 위에 흰 글씨가 없나</b> — 이 테마에서 제일 틀리기 쉬운 자리입니다.
         주황(#FF7B0F) 위 흰 글씨는 대비 <b>2.60</b> 이고 검정은 8.09 입니다.
         그려진 바탕·글자색을 읽어 4.5 를 못 넘기는 자리를 셉니다.
     [3] <b>각진가</b> — 시안에는 둥근 모서리가 없습니다(동그라미만). 고객 화면 밖에서
         둥근 자리를 셉니다.
     [4] ⛔ <b>고객에게 보여주기는 안 갈아입혔나</b> — .show 안에 주황이 한 점도
         없어야 하고, .show 가 옛 토큰을 되돌려 들고 있어야 합니다.
     [5] <b>적는 칸이 칸으로 보이나</b> — 보이는 input·select·textarea 마다
         테두리 대비 3 이상(전에는 #C9C9C9 로 1.66 이라 어디서 끝나는지 안 보였습니다).
     [6] <b>캐릭터가 직접 그린 SVG 인가</b> — 도형 여섯 이상 · 바깥 그림 0 ·
         쓴 색이 모두 시안 값.
     [7] <b>여섯 칸에 번호 01~06</b> 이 서고 저마다 다른가 · 번호 대비 4.5.

   ⚠ 길이·13px·44px 는 <b>안 셉니다</b> — check-bafit · check-baeasy · check-bkshelf
     가 임자입니다 (5번). 자간 눈금은 check-bmtalk 이 봅니다.
   ⚠ 되돌림 일곱이 다 웁니다(아래 --revert).
                                                                            */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = path.resolve(__dirname, '..');
const BA = fs.readFileSync(path.join(ROOT, 'app/ba.html'), 'utf8');
/* ★★ 판 X716 — 사장님 시안이 <b>둘</b>입니다. 「조금더 부드럽게 다듬어서
   <b>토스 테마와</b> 글씨체, 구분선, 캐릭터까지」 라 하셔서 색은 편집판에서,
   부드러움(잉크 · 모서리)은 토스판에서 가져왔습니다. 둘 다 주신 것입니다.
   ⚠ 「둘 다 받는다」 지 「아무거나 받는다」 가 아닙니다 — 두 파일 밖의 값은
   여전히 정확히 쏵니다 (되돌림 [1] 이 그것을 보여 줍니다).                    */
/* ★★ 판 X718 — 시안이 <b>셋</b>이 되었습니다. 사장님 말씀 「<b>돈의길 테마에서
   보라색</b>에 부드럽고 예쁜 글씨체와 캐릭터가 소개해주는 테마로」.
   돈의길판 시안은 돈의길 덱(app/재무설계/돈의전문가_한세트합본.html)의 종이·선·
   잉크·상태색을 그대로 옮기고, 청록이 하던 역할만 저장소에 있는 보라로 바꾼 것입니다. */
const SIAN = fs.readFileSync(path.join(ROOT, 'docs/편집판_시안.html'), 'utf8')
  + '\n' + fs.readFileSync(path.join(ROOT, 'docs/토스판_사본.html'), 'utf8')
  + '\n' + fs.readFileSync(path.join(ROOT, 'docs/돈의길판_시안.html'), 'utf8');

/* 시안 값을 <b>베껴 적지 않습니다</b> — 그 파일에서 읽습니다 (5번) */
const SIAN_VALS = (SIAN.match(/--[teg]-[a-z0-9-]+\s*:\s*#[0-9A-Fa-f]{6}/g) || [])
  .map((m) => m.split(':')[1].trim().toUpperCase());

/* ★★ <b>걸개는 여기 한 곳</b>입니다 (CLAUDE.md 8번 — 「걸개를 세 자리에 흩어
   놓으면 세 번 고칩니다」). 테마가 또 바뀌면 이 줄 하나만 고치면 됩니다.
   ACC = 지금 테마의 <b>강조색</b>. [2] 글씨 대비 · [9] 통띠 세기 · [4] 고객 화면이
   이 목록을 같이 씁니다. 판 X713~X716 은 주황 둘이었고, 판 X718 은 보라 셋입니다. */
const ACC = ['#7C3AED', '#5B21B6', '#6D28D9'];
/* 모서리 사다리도 <b>여기 한 곳</b>입니다 — 돈의길 덱에서 센 값(12 ×20 · 14 ×9 ·
   10 ×9 · 8 ×8 · 알약 99 · 동그라미 50%). [3] 과 [5] 가 같이 봅니다. */
const RADS = [0, 8, 12, 14, 99];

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
  head('[1] 테마 색을 지어내지 않았나 — 시안 ' + SIAN_VALS.length + '가지와 견줌');
/* ⚠ 처음에 파일 전체에서 --e-* 를 긁었더니 <b>.show 가 되돌려 든 옛 값</b>까지
   「지어낸 색」 으로 세었습니다(밖의 값 15). 보는 자리는 <b>:root 뿐</b>입니다 —
   .show 의 옛 값은 일부러 둔 것이고 [4] 가 따로 잽니다.                      */
  const ROOT = (BA.match(/:root\{[\s\S]*?\n\}/) || [''])[0];
  const rootBlock = (ROOT.match(/--e-[a-z0-9-]+\s*:\s*#[0-9A-Fa-f]{6}/g) || [])
    .map((m) => ({ k: m.split(':')[0].trim(), v: m.split(':')[1].trim().toUpperCase() }));
  is(rootBlock.length >= 14, '편집판 토큰이 섰나 — ' + rootBlock.length + '가지');
  const made = rootBlock.filter((t) => SIAN_VALS.indexOf(t.v) < 0);
  is(!made.length, '모두 시안에 적힌 값인가 — 밖의 값 ' + made.length +
    (made.length ? ' ⟨' + made.slice(0, 4).map((t) => t.k + ' ' + t.v).join(' / ') + '⟩' : ''));

  await new Promise((r) => srv.listen(0, r));
  const port = srv.address().port;
  const br = await chromium.launch();
  const pg = await br.newPage({ viewport: { width: 1440, height: 900 } }); await pg.addInitScript(() => { window.BA_UI = 'pro'; });   /* 판 X746 — 이 자는 예전 네 걸음(자세히) 화면을 잽니다 · 작업대는 check-bawork */
  await pg.route('**://**', (r) => (r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort()));
  const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e).slice(0, 140)));
  /* ★ 판 X745 — 보장분석에 테마가 둘(🪵 목각 · 🟣 돈의길)이 되었고 처음 여는 분은 목각입니다.
     이 자는 <b>돈의길 옷</b>을 재는 자라 그 옷을 입혀 잽니다(ba-mok.js 의 BA_THEME). 목각 옷은 check-bamok 이 잽니다. */
  await pg.addInitScript(() => { window.BA_STEP_DEFAULT = 0; window.BA_THEME = 'gil'; });
  await pg.goto('http://127.0.0.1:' + port + '/app/ba.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForTimeout(800);
  await pg.evaluate(() => { localStorage.clear(); doSample(); go('edit'); });
  await pg.waitForTimeout(1000);

  const R = await pg.evaluate(({ sian, ACC, RADS }) => {
    const O = {};
    const vis = (e) => { const r = e.getBoundingClientRect(); return e.offsetParent && r.width > 1 && r.height > 1; };
    const L = (c) => { const m = String(c).match(/(\d+),\s*(\d+),\s*(\d+)/); if (!m) return null;
      const a = [1, 2, 3].map((i) => { const v = +m[i] / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
      return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]; };
    const C = (f, b) => { const a = L(f), c = L(b); if (a === null || c === null) return null;
      return +(((Math.max(a, c) + 0.05) / (Math.min(a, c) + 0.05)).toFixed(2)); };
    const hex = (c) => { const m = String(c).match(/(\d+),\s*(\d+),\s*(\d+)/);
      return m ? '#' + [1, 2, 3].map((i) => (+m[i]).toString(16).padStart(2, '0')).join('').toUpperCase() : String(c).toUpperCase(); };
    const inShow = (e) => !!(e.closest && e.closest('.show'));
    const ORA = ACC;

    /* [2] 강조색 칸 위 글씨 — 직접 글자를 가진 요소만 */
    O.oraBad = []; O.oraN = 0;
    [].forEach.call(document.querySelectorAll('*'), (e) => {
      if (inShow(e) || !vis(e)) return;
      const cs = getComputedStyle(e);
      if (ORA.indexOf(hex(cs.backgroundColor)) < 0) return;
      let t = ''; [].forEach.call(e.childNodes, (n) => { if (n.nodeType === 3) t += n.textContent; });
      /* ::after · ::before 의 글도 봅니다 — 이름표·번호가 거기 삽니다 */
      const pseudo = [getComputedStyle(e, '::after'), getComputedStyle(e, '::before')]
        .filter((p) => p.content && p.content !== 'none' && p.content !== 'normal' && p.content !== '""');
      if (!t.trim() && !pseudo.length) return;
      O.oraN++;
      const r = C(cs.color, cs.backgroundColor);
      if (r !== null && r < 4.5) O.oraBad.push({ t: (t.trim() || '(이름표)').slice(0, 18), fg: hex(cs.color), bg: hex(cs.backgroundColor), r: r });
      pseudo.forEach((p) => { const r2 = C(p.color, cs.backgroundColor);
        if (r2 !== null && r2 < 4.5) O.oraBad.push({ t: '(' + String(p.content).slice(0, 10) + ')', fg: hex(p.color), bg: hex(cs.backgroundColor), r: r2 }); });
    });

    /* [3] 각진가 — 고객 화면 밖 */
    O.round = [];
    [].forEach.call(document.querySelectorAll('*'), (e) => {
      if (inShow(e) || !vis(e)) return;
      const r = getComputedStyle(e).borderTopLeftRadius || '';
      if (/%/.test(r)) return;                 /* 동그라미는 시안에도 있습니다 */
      const n = parseFloat(r);
      if (n > 0) O.round.push({ tag: e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0], r: r });
    });

    /* [5] 적는 칸이 칸으로 보이나 */
    O.fieldN = 0; O.fieldBad = [];
    [].forEach.call(document.querySelectorAll('input,select,textarea'), (e) => {
      if (inShow(e) || !vis(e)) return;
      if (/^(checkbox|radio|hidden|range|color)$/.test(e.type || '')) return;
      O.fieldN++;
      const cs = getComputedStyle(e);
      const bw = parseFloat(cs.borderTopWidth) || 0;
      const r = C(cs.borderTopColor, cs.backgroundColor);
      const rad = parseFloat(cs.borderTopLeftRadius) || 0;
      /* 판 X716 — 이제 모서리는 둥글어도 됩니다. 다만 <b>사다리 안</b>이어야 합니다 */
      /* ⚠ 모서리 사다리가 <b>여기와 [3] 두 곳</b>에 적혀 있었습니다 — 판 X718 에서
         [3] 만 고쳤더니 적는 칸 열아홉이 다 울었습니다(앱이 아니라 자가 틀린 것).
         <b>위의 RADS 한 곳</b>만 보도록 고쳤습니다 (5번 · 8번).                */
      if (bw < 1 || r === null || r < 3 || RADS.indexOf(Math.round(rad)) < 0)
        O.fieldBad.push({ n: (e.name || e.id || e.placeholder || e.tagName).slice(0, 16), bw: bw, r: r, rad: rad });
    });

    /* [6] 캐릭터 */
    const f = document.querySelector('svg.bm-f');
    O.face = f ? { shapes: f.querySelectorAll('path,circle,rect,ellipse,polygon,line').length,
      img: f.querySelectorAll('image').length,
      cols: [].map.call(f.querySelectorAll('*'), (n) => [n.getAttribute('fill'), n.getAttribute('stroke')])
        .reduce((a, b) => a.concat(b), []).filter((c) => c && /^#/.test(c)).map((c) => c.toUpperCase()) } : null;

    /* [4] 고객 화면 */
    O.showTok = (() => { const s = document.querySelector('.show');
      if (!s) return null; const cs = getComputedStyle(s);
      return { ora: cs.getPropertyValue('--e-ora').trim(), ink: cs.getPropertyValue('--e-ink').trim(),
        bg: cs.getPropertyValue('--e-bg').trim() }; })();
    return O;
  }, { sian: SIAN_VALS, ACC: ACC, RADS: RADS });

  /* 판 X718 — <b>주황일 때와 뒤집혔습니다.</b> 주황은 밝은 색이라 검정 글씨가
     맞았고(8.09) 흰 글씨가 틀렸습니다(2.60). 보라는 짙은 색이라 <b>흰 글씨가 맞고</b>
     잉크 글씨가 틀립니다(2.75). 그래서 자는 색 이름이 아니라 <b>대비 4.5</b> 를 봅니다 —
     그 숫자는 테마가 바뀌어도 안 바뀝니다 (8번). */
  head('[2] ⛔ 강조색 칸 위 글씨가 모두 읽히나 (강조색 바탕 ' + R.oraN + '곳)');
  is(R.oraN > 0, '강조색 바탕이 실제로 섰나 — ' + R.oraN + '곳 (0이면 이 자가 아무것도 안 본 것입니다)');
  is(!R.oraBad.length, '강조색 위 글씨가 모두 4.5 를 넘나 — 못 넘은 곳 ' + R.oraBad.length +
    (R.oraBad.length ? ' ⟨' + R.oraBad.slice(0, 4).map((x) => x.t + ' ' + x.fg + '/' + x.bg + ' ' + x.r).join(' / ') + '⟩' : ''));

  head('[3] 모서리가 한 벌인가');
  /* ⚠ 판 X713 에서는 <b>「각진가」</b> 를 쟀습니다 — 미리비즈 시안에 둥근 모서리가
     없었기 때문입니다. 2026-12-03 에 사장님께서 「조금더 <b>부드럽게</b> 다듬어서
     <b>토스 테마와</b> …」 라고 하셔서 <b>그 말씀이 뒤집었습니다.</b>
     ★ 그렇다고 <b>아무렇게나 둥글어도 된다</b>는 뜻이 아닙니다 — 지키려는 것은
       「<b>모서리가 제멋대로 흩어지지 않았나</b>」 입니다. 열 가지가 섞이면 그것이 바로
       사장님이 말씀하신 「색감이 안 맞는」 자리가 됩니다 (5번).
     ★ 사다리는 <b>셋</b>입니다 — --r1(14px) · --r2(10px) · --r3(7px). 값은 사장님
       토스판 시안이 쓰는 것에서 골랐습니다(거기 많은 순 11 · 14 · 12 · 9 · 10 · 7 · 6 · 5px).
     ⚠ 띠(.bar)와 표는 각진 채로 둡니다 — 창을 가로지르는 것은 둥글면 어색합니다.     */
  const RSET = {};
  R.round.forEach((x) => { RSET[x.r] = (RSET[x.r] || 0) + 1; });
  /* 판 X718 — 사다리를 <b>돈의길 덱에서 세어</b> 다시 잡았습니다(많이 쓴 순
     12px ×20 · 14px ×9 · 10px ×9 · 8px ×8 · 알약 99px ×12 · 동그라미 50% ×24).
     셋 + 알약만 둡니다 — --r1(14) · --r2(12) · --r3(8) · --rp(99). */
  const okR = RADS.map((n) => n + 'px').concat(['50%']);
  const strayR = Object.keys(RSET).filter((k) => okR.indexOf(k) < 0);
  is(R.round.length > 0, '둥근 모서리가 실제로 섰나 — ' + R.round.length + '곳 (0이면 다 각진 것입니다)');
  is(!strayR.length, '모서리가 사다리(8 · 12 · 14 · 99px) 안인가 — 밖의 값 ' + strayR.length +
    (strayR.length ? ' ⟨' + strayR.slice(0, 5).join(' / ') + '⟩' : '') +
    '  ⟨지금 쓰는 것: ' + Object.keys(RSET).sort().join(' · ') + '⟩');

  head('[5] 적는 칸이 칸으로 보이나 (' + R.fieldN + '칸)');
  is(R.fieldN >= 10, '적는 칸이 실제로 섰나 — ' + R.fieldN + '칸');
  is(!R.fieldBad.length, '테두리가 보이고(대비 3) 모서리가 사다리 안인가 — 어긋난 곳 ' + R.fieldBad.length +
    (R.fieldBad.length ? ' ⟨' + R.fieldBad.slice(0, 4).map((x) => x.n + ' 선' + x.bw + 'px 대비' + x.r + ' 둥금' + x.rad).join(' / ') + '⟩' : ''));

  head('[6] 캐릭터가 직접 그린 SVG 인가 (9번)');
  is(!!R.face, '얼굴이 섰나');
  if (R.face) {
    is(R.face.shapes >= 6, '도형이 여섯 이상인가 — ' + R.face.shapes + '개');
    is(R.face.img === 0, '바깥 그림을 안 끌어다 쓰나 — <image> ' + R.face.img + '개');
    const out = R.face.cols.filter((c) => SIAN_VALS.indexOf(c) < 0 && c !== '#FFF');
    is(!out.length, '쓴 색이 모두 시안 값인가 — 밖의 값 ' + out.length + (out.length ? ' ⟨' + out.join(' ') + '⟩' : ''));
  }

  /* [7] 여섯 칸 번호 — ⚠ 처음에 <b>칸을 열지도 않고</b> 쟀습니다(0칸).
     패널은 bkGo 로 열어야 섭니다. 안 열고 0 을 읽으면 「없다」 가 아니라
     「안 봤다」 입니다 — 그 둘을 섞으면 안 됩니다 (1번).                */
  const NOS = [];
  /* ⚠ 여는 이름과 옷 이름이 다릅니다 — 「보장분석 기준」 은 열 때는 study, 옷은 bk-std.
     처음에 둘을 같다고 보고 한 칸을 빠뜨렸습니다(5칸). 한 곳에 적어 둡니다 (5번). */
  const PAN = [['brain', 'brain'], ['fit', 'fit'], ['study', 'std'], ['age', 'age'], ['dict', 'dict'], ['guide', 'guide']];
  for (const [k, cls] of PAN) {
    await pg.evaluate((kk) => bkGo(kk), k);
    await pg.waitForTimeout(500);
    const one = await pg.evaluate((kk) => {
      const c = document.querySelector('.card.bk-' + kk); if (!c) return null;
      /* 판 X718 — 번호 딱지가 아니라 <b>눈썹글(.kk)</b> 을 읽습니다.
         ★ 자는 「지금 어떻게 생겼나」 가 아니라 「<b>무엇을 지키나</b>」 를 재야 합니다 (8번).
           지키려는 것은 <b>「이 칸이 무엇을 하는 칸인지 이름이 서고, 여섯이 서로 다르고,
           읽힌다」</b> 입니다 — 그 이름이 숫자든 낱말이든 상관없습니다. */
      const kk2 = c.querySelector(':scope>.kk');
      const h = c.querySelector(':scope>h2'); if (!h && !kk2) return null;
      const p = kk2 ? getComputedStyle(kk2) : getComputedStyle(h, '::before');
      const L = (c2) => { const m = String(c2).match(/(\d+),\s*(\d+),\s*(\d+)/); if (!m) return null;
        const a = [1, 2, 3].map((i) => { const v = +m[i] / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
        return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]; };
      const hex = (c2) => { const m = String(c2).match(/(\d+),\s*(\d+),\s*(\d+)/);
        return m ? '#' + [1, 2, 3].map((i) => (+m[i]).toString(16).padStart(2, '0')).join('').toUpperCase() : ''; };
      /* 눈썹글은 바탕이 투명합니다 — 뒤에 깔린 칸 바탕을 찾아 올라갑니다.
         투명을 검정으로 읽으면 헛수가 납니다 (판 X715 에서 데인 자리). */
      let bgEl = kk2 || h, bgc = '';
      while (bgEl) { const bb = String(getComputedStyle(bgEl).backgroundColor);
        if (!/transparent/.test(bb) && !/rgba\([^)]*,\s*0\s*\)/.test(bb)) { bgc = bb; break; }
        bgEl = bgEl.parentElement; }
      const la = L(p.color), lb = L(bgc);
      return { k: kk, no: (kk2 ? kk2.textContent : String(p.content).replace(/"/g, '')).trim(),
        fg: hex(p.color), bg: hex(bgc),
        r: (la === null || lb === null) ? null : +(((Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)).toFixed(2)) };
    }, cls);
    if (one) NOS.push(one);
  }
  R.nos = NOS;
  await pg.evaluate(() => { try { closePanel(); } catch (e) {} });
  await pg.waitForTimeout(300);

  /* ── 판 X718 · <b>번호 01~06 에서 「갈래 · 하는 일」 로</b> ────────────────
     사장님 말씀 「<b>폴더이름 등, 구분 하는 모든 테마가 기존의 기준을 벗어나고</b>」.
     번호는 <b>순서</b>를 말하는데 이 여섯은 순서가 없습니다 — 아무 데서나 펴는
     선반입니다. 말투는 돈의길 덱의 눈썹글 40개에서 읽었습니다(「모으기 · 연금 한 장」).
     ⚠ 자가 보는 것은 <b>글자꼴이 아니라 약속</b>입니다 — 이름이 서고 · 여섯이 서로
       다르고 · 가운뎃점으로 두 토막이고 · 읽힙니다. 숫자로 돌아가면 가운뎃점이
       없어 빨간불입니다.                                                      */
  head('[7] 여섯 칸에 「갈래 · 하는 일」 이 서나');
  is(R.nos.length === 6, '여섯 칸이 다 있나 — ' + R.nos.length + '칸');
  const nos = R.nos.map((x) => x.no).filter((x) => x && x.length >= 2);
  is(nos.length === 6 && new Set(nos).size === 6, '이름이 여섯, 저마다 다른가 — ' + JSON.stringify(R.nos.map((x) => x.no)));
  const noDot = R.nos.filter((x) => !/\S\s*·\s*\S/.test(x.no || ''));
  is(!noDot.length, '「갈래 · 하는 일」 꼴인가 (가운뎃점으로 두 토막) — 아닌 곳 ' + noDot.length +
    (noDot.length ? ' ⟨' + noDot.map((x) => x.k + ' 「' + x.no + '」').join(' / ') + '⟩' : ''));
  const dim = R.nos.filter((x) => x.r !== null && x.r < 4.5);
  is(!dim.length, '이름이 읽히나 (대비 4.5) — 못 넘은 곳 ' + dim.length +
    (dim.length ? ' ⟨' + dim.map((x) => x.k + ' ' + x.fg + '/' + x.bg + ' ' + x.r).join(' / ') + '⟩' : ''));

  /* ── 판 X715 · 사장님 말씀 「전체적으로 <b>색감 다 맞추어서 자연스럽고 고급스럽게</b>」 ──
     ★ 짐작하지 않고 화면의 <b>점을 세어</b> 시안과 견줬습니다 — 주황은 오히려 적었고
       (우리 6.2% · 시안 18.4%) 차이는 <b>바탕</b>이었습니다: 시안은 회색 53% 에 흰색이
       조금인데 우리는 <b>흰색이 72%</b> 였습니다. 흰 종이 위에 센 색을 올리면 싸 보입니다.
     ★ 그리고 <b>큰 소리가 둘</b>이었습니다 — 주황 통띠 바로 밑에 검정 통띠.
       고급스러운 편집은 소리를 <b>하나</b>만 냅니다. 아래 둘이 그것을 지킵니다.         */
  const PX = await pg.evaluate((ACC2) => {
    const vis = (e) => { const b = e.getBoundingClientRect(); return e.offsetParent && b.width > 2 && b.height > 2; };
    const hex = (c) => { const m = String(c).match(/(\d+),\s*(\d+),\s*(\d+)/);
      return m ? '#' + [1, 2, 3].map((i) => (+m[i]).toString(16).padStart(2, '0')).join('').toUpperCase() : ''; };
    const W = document.documentElement.clientWidth;
    const O = { bands: [], area: {}, tot: 0 };
    [].forEach.call(document.querySelectorAll('body *'), (e) => {
      if (e.closest('.show') || !vis(e)) return;
      const cs = getComputedStyle(e), b = e.getBoundingClientRect();
      /* ⚠ 투명한 바탕을 세면 안 됩니다 — rgba(0,0,0,0) 이 검정으로 읽혀
         처음에 「흰색 3% · 회색 0%」 라는 헛수가 나왔습니다 (판 X715) */
      const bc = String(cs.backgroundColor);
      const h = hex(bc);
      /* ── 창 폭의 60% 넘는 <b>가로 띠</b> 가운데 강조색 채움 ──────────────────
         ⚠⚠ 판 X718 — 머리띠가 <b>그라데이션</b>이 되면서 backgroundColor 가 투명이
           되었고, 이 셈이 <b>투명 거르기 아래</b>에 있어 띠를 <b>0개</b>로 셌습니다.
           「없다」 가 아니라 「<b>안 봤다</b>」 입니다 — 그 둘을 섞으면 안 됩니다 (1번).
           ★ 그래서 ⑴ 셈을 <b>투명 거르기보다 위로</b> 올리고
             ⑵ background-image 에 강조색이 들었는지도 같이 봅니다.           */
      const bi = String(cs.backgroundImage || '');
      const accIn = ACC2.some((a) => {
        const m = a.match(/#(..)(..)(..)/);
        return bi.indexOf('rgb(' + parseInt(m[1], 16) + ', ' + parseInt(m[2], 16) + ', ' + parseInt(m[3], 16) + ')') >= 0; });
      if (b.width >= W * 0.6 && b.height >= 28 && (ACC2.indexOf(h) >= 0 || accIn))
        O.bands.push({ t: (e.className || e.tagName).toString().slice(0, 18), w: Math.round(b.width), h: Math.round(b.height) });
      /* ⚠ 투명한 바탕을 <b>넓이로</b> 세면 안 됩니다 — rgba(0,0,0,0) 이 검정으로 읽혀
         처음에 「흰색 3% · 회색 0%」 라는 헛수가 나왔습니다 (판 X715) */
      if (/transparent/.test(bc) || /rgba\([^)]*,\s*0\s*\)/.test(bc)) return;
      if (!h) return;
      /* 바탕이 칠해진 넓이 — 겹치면 위엣것이 이기지만, 비율을 보는 데는 넉넉합니다 */
      O.area[h] = (O.area[h] || 0) + Math.round(b.width * b.height);
      O.tot += Math.round(b.width * b.height);
    });
    const g1 = document.querySelector('.bar2'), g2 = document.querySelector('.bgs .bg');
    O.acc = ACC2;
    O.bar2 = g1 ? hex(getComputedStyle(g1).backgroundColor) : '';
    O.bg = g2 ? hex(getComputedStyle(g2).backgroundColor) : '';
    return O;
  }, ACC);
  head('[9] 큰 소리는 하나인가 — 창을 가로지르는 띠');
  is(PX.bands.length === 1, '강조색 통띠가 ' + PX.bands.length + '개 (하나여야 합니다 — 머리띠)' +
    (PX.bands.length !== 1 ? ' ⟨' + PX.bands.map((b) => b.t + ' ' + b.w + 'x' + b.h).join(' / ') + '⟩' : ''));

  head('[10] 흰 종이가 화면을 다 덮지 않나');
  /* ⚠ 처음엔 「칠해진 넓이의 몇 %」 로 쟀는데 겹친 칸을 겹겹이 세어 눈과 안 맞았고,
     게다가 <b>보여주기로 바뀐 뒤</b>에 재고 있었습니다(흰색 37% · 회색 0% 라는 헛수).
     자는 <b>고친 그것</b>을 재야 합니다 — 소리를 하나로 줄이려고 바꾼 두 자리입니다. */
  /* ⚠ 판 X718 — 처음에 <b>#E6E6E6 을 못 박아</b> 두었습니다. 테마를 갈아입히자
     그 자리가 #F3F1ED 이 되어 <b>앱이 아니라 자가</b> 울었습니다 — CLAUDE.md 8번이
     적어 둔 그 자리입니다(「자는 '무엇을 지키는가' 를 재야 합니다」).
     지키려는 것은 두 가지입니다 —
       ⑴ 그 자리가 <b>흰 종이가 아니다</b>(흰색이면 칸이 종이로 안 떠 보입니다)
       ⑵ 그 자리가 <b>강조색 통띠가 아니다</b>(큰 소리가 둘이 됩니다)
     그 둘만 봅니다. 바탕이 어떤 회색인지는 자가 상관할 일이 아닙니다.         */
  const quiet = (v) => !!v && v !== '#FFFFFF' && PX.acc.indexOf(v) < 0;
  is(quiet(PX.bar2),
    '「보는 자료」 띠가 조용한가 — 「' + (PX.bar2 || '(없음)') + '」 (흰 종이도 강조색 통띠도 아니어야 합니다)');
  is(quiet(PX.bg),
    '단추 묶음이 조용한가 — 「' + (PX.bg || '(없음)') + '」 (흰 종이면 칸이 종이로 안 떠 보입니다)');
  /* [4] 고객 화면 — 보여주기로 바꿔 재어 봅니다 */
  await pg.evaluate(() => { S.mode = 'show'; save(); render(); });
  await pg.waitForTimeout(1200);
  const SH = await pg.evaluate((AC) => {
    const vis = (e) => { const r = e.getBoundingClientRect(); return e.offsetParent && r.width > 1 && r.height > 1; };
    const hex = (c) => { const m = String(c).match(/(\d+),\s*(\d+),\s*(\d+)/);
      return m ? '#' + [1, 2, 3].map((i) => (+m[i]).toString(16).padStart(2, '0')).join('').toUpperCase() : ''; };
    const sh = document.querySelector('.show');
    const O = { stood: !!sh && vis(sh), ora: 0, tok: null };
    if (sh) {
      const cs = getComputedStyle(sh);
      O.tok = { ora: cs.getPropertyValue('--e-ora').trim().toUpperCase(), bg: cs.getPropertyValue('--e-bg').trim().toUpperCase() };
      [].forEach.call(sh.querySelectorAll('*'), (e) => {
        if (!vis(e)) return; const c = getComputedStyle(e);
        if (AC.indexOf(hex(c.backgroundColor)) >= 0 ||
            AC.indexOf(hex(c.color)) >= 0) O.ora++;
      });
    }
    return O;
  }, ACC);
  head('[4] ⛔ 고객에게 보여주기는 안 갈아입혔나');
  is(SH.stood, '보여주기가 실제로 섰나 (안 서면 아래 0은 헛것입니다)');
  is(SH.ora === 0, '고객 화면에 이 테마 강조색이 한 점도 없나 — ' + SH.ora + '곳');
  is(!!SH.tok && ACC.indexOf(SH.tok.ora) < 0 && SH.tok.ora !== '',
    '고객 화면이 옛 색을 되돌려 들고 있나 — --e-ora 가 「' + (SH.tok ? SH.tok.ora : '(없음)') + '」');

  head('[8] 조용한가');
  is(!errs.length, '터진 것 ' + errs.length + (errs.length ? ' ⟨' + errs.slice(0, 2).join(' / ') + '⟩' : ''));

  await br.close(); srv.close();
  console.log('\n' + (bad ? '✗ ' + bad + '가지가 어긋났습니다'
    : '✓ 🟣 테마 — 시안 값만 쓰고, 강조색 위 글씨가 읽히고, 고객 화면은 그대로입니다.'));
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error('✗ ' + e.message); try { srv.close(); } catch (x) {} process.exit(1); });
