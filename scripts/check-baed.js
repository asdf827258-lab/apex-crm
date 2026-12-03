/* ══ 🟧 편집판 테마 — 사장님 시안대로 입었나 (판 X713) ═════════════════════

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
const SIAN = fs.readFileSync(path.join(ROOT, 'docs/편집판_시안.html'), 'utf8')
  + '\n' + fs.readFileSync(path.join(ROOT, 'docs/토스판_사본.html'), 'utf8');

/* 시안 값을 <b>베껴 적지 않습니다</b> — 그 파일에서 읽습니다 (5번) */
const SIAN_VALS = (SIAN.match(/--[te]-[a-z0-9-]+\s*:\s*#[0-9A-Fa-f]{6}/g) || [])
  .map((m) => m.split(':')[1].trim().toUpperCase());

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
  const pg = await br.newPage({ viewport: { width: 1440, height: 900 } });
  await pg.route('**://**', (r) => (r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort()));
  const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e).slice(0, 140)));
  await pg.addInitScript(() => { window.BA_STEP_DEFAULT = 0; });
  await pg.goto('http://127.0.0.1:' + port + '/app/ba.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForTimeout(800);
  await pg.evaluate(() => { localStorage.clear(); doSample(); go('edit'); });
  await pg.waitForTimeout(1000);

  const R = await pg.evaluate((sian) => {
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
    const ORA = ['#FF7B0F', '#DF6B0D'];

    /* [2] 주황 위 글씨 — 직접 글자를 가진 요소만 */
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
      if (bw < 1 || r === null || r < 3 || [0, 7, 10, 14].indexOf(Math.round(rad)) < 0)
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
  }, SIAN_VALS);

  head('[2] ⛔ 주황 위에 흰 글씨가 없나 (주황 바탕 ' + R.oraN + '곳)');
  is(R.oraN > 0, '주황 바탕이 실제로 섰나 — ' + R.oraN + '곳 (0이면 이 자가 아무것도 안 본 것입니다)');
  is(!R.oraBad.length, '주황 위 글씨가 모두 4.5 를 넘나 — 못 넘은 곳 ' + R.oraBad.length +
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
  const okR = ['0px', '7px', '10px', '14px', '50%'];
  const strayR = Object.keys(RSET).filter((k) => okR.indexOf(k) < 0);
  is(R.round.length > 0, '둥근 모서리가 실제로 섰나 — ' + R.round.length + '곳 (0이면 다 각진 것입니다)');
  is(!strayR.length, '모서리가 사다리 셋(7 · 10 · 14px) 안인가 — 밖의 값 ' + strayR.length +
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
      const h = c.querySelector(':scope>h2'); if (!h) return null;
      const p = getComputedStyle(h, '::before');
      const L = (c2) => { const m = String(c2).match(/(\d+),\s*(\d+),\s*(\d+)/); if (!m) return null;
        const a = [1, 2, 3].map((i) => { const v = +m[i] / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
        return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]; };
      const hex = (c2) => { const m = String(c2).match(/(\d+),\s*(\d+),\s*(\d+)/);
        return m ? '#' + [1, 2, 3].map((i) => (+m[i]).toString(16).padStart(2, '0')).join('').toUpperCase() : ''; };
      const la = L(p.color), lb = L(p.backgroundColor);
      return { k: kk, no: String(p.content).replace(/"/g, ''), fg: hex(p.color), bg: hex(p.backgroundColor),
        r: (la === null || lb === null) ? null : +(((Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)).toFixed(2)) };
    }, cls);
    if (one) NOS.push(one);
  }
  R.nos = NOS;
  await pg.evaluate(() => { try { closePanel(); } catch (e) {} });
  await pg.waitForTimeout(300);

  head('[7] 여섯 칸에 번호 01~06');
  is(R.nos.length === 6, '여섯 칸이 다 있나 — ' + R.nos.length + '칸');
  const nos = R.nos.map((x) => x.no).filter((x) => /^\d\d$/.test(x));
  is(nos.length === 6 && new Set(nos).size === 6, '번호가 여섯, 저마다 다른가 — ' + JSON.stringify(R.nos.map((x) => x.no)));
  const dim = R.nos.filter((x) => x.r !== null && x.r < 4.5);
  is(!dim.length, '번호가 읽히나 (대비 4.5) — 못 넘은 곳 ' + dim.length +
    (dim.length ? ' ⟨' + dim.map((x) => x.k + ' ' + x.fg + '/' + x.bg + ' ' + x.r).join(' / ') + '⟩' : ''));

  /* ── 판 X715 · 사장님 말씀 「전체적으로 <b>색감 다 맞추어서 자연스럽고 고급스럽게</b>」 ──
     ★ 짐작하지 않고 화면의 <b>점을 세어</b> 시안과 견줬습니다 — 주황은 오히려 적었고
       (우리 6.2% · 시안 18.4%) 차이는 <b>바탕</b>이었습니다: 시안은 회색 53% 에 흰색이
       조금인데 우리는 <b>흰색이 72%</b> 였습니다. 흰 종이 위에 센 색을 올리면 싸 보입니다.
     ★ 그리고 <b>큰 소리가 둘</b>이었습니다 — 주황 통띠 바로 밑에 검정 통띠.
       고급스러운 편집은 소리를 <b>하나</b>만 냅니다. 아래 둘이 그것을 지킵니다.         */
  const PX = await pg.evaluate(() => {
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
      if (/transparent/.test(bc) || /rgba\([^)]*,\s*0\s*\)/.test(bc)) return;
      const h = hex(bc);
      if (!h) return;
      /* 바탕이 칠해진 넓이 — 겹치면 위엣것이 이기지만, 비율을 보는 데는 넉넉합니다 */
      O.area[h] = (O.area[h] || 0) + Math.round(b.width * b.height);
      O.tot += Math.round(b.width * b.height);
      /* 창 폭의 60% 넘는 <b>가로 띠</b> 가운데 주황 채움 */
      if (b.width >= W * 0.6 && b.height >= 28 && ['#FF7B0F', '#DF6B0D'].indexOf(h) >= 0)
        O.bands.push({ t: (e.className || e.tagName).toString().slice(0, 18), w: Math.round(b.width), h: Math.round(b.height) });
    });
    const g1 = document.querySelector('.bar2'), g2 = document.querySelector('.bgs .bg');
    O.bar2 = g1 ? hex(getComputedStyle(g1).backgroundColor) : '';
    O.bg = g2 ? hex(getComputedStyle(g2).backgroundColor) : '';
    return O;
  });
  head('[9] 큰 소리는 하나인가 — 창을 가로지르는 띠');
  is(PX.bands.length === 1, '주황 통띠가 ' + PX.bands.length + '개 (하나여야 합니다 — 머리띠)' +
    (PX.bands.length !== 1 ? ' ⟨' + PX.bands.map((b) => b.t + ' ' + b.w + 'x' + b.h).join(' / ') + '⟩' : ''));

  head('[10] 흰 종이가 화면을 다 덮지 않나');
  /* ⚠ 처음엔 「칠해진 넓이의 몇 %」 로 쟀는데 겹친 칸을 겹겹이 세어 눈과 안 맞았고,
     게다가 <b>보여주기로 바뀐 뒤</b>에 재고 있었습니다(흰색 37% · 회색 0% 라는 헛수).
     자는 <b>고친 그것</b>을 재야 합니다 — 소리를 하나로 줄이려고 바꾼 두 자리입니다. */
  is(!!PX.bar2 && PX.bar2 === '#E6E6E6',
    '「보는 자료」 띠가 바탕색인가 — 「' + (PX.bar2 || '(없음)') + '」 (검정 통띠면 큰 소리가 둘입니다)');
  is(!!PX.bg && PX.bg === '#E6E6E6',
    '단추 묶음이 바탕 위에 앉았나 — 「' + (PX.bg || '(없음)') + '」 (흰 종이면 칸이 종이로 안 떠 보입니다)');
  /* [4] 고객 화면 — 보여주기로 바꿔 재어 봅니다 */
  await pg.evaluate(() => { S.mode = 'show'; save(); render(); });
  await pg.waitForTimeout(1200);
  const SH = await pg.evaluate(() => {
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
        if (['#FF7B0F', '#DF6B0D'].indexOf(hex(c.backgroundColor)) >= 0 ||
            ['#FF7B0F', '#DF6B0D'].indexOf(hex(c.color)) >= 0) O.ora++;
      });
    }
    return O;
  });
  head('[4] ⛔ 고객에게 보여주기는 안 갈아입혔나');
  is(SH.stood, '보여주기가 실제로 섰나 (안 서면 아래 0은 헛것입니다)');
  is(SH.ora === 0, '고객 화면에 주황이 한 점도 없나 — ' + SH.ora + '곳');
  is(!!SH.tok && SH.tok.ora !== '#FF7B0F' && SH.tok.ora !== '',
    '고객 화면이 옛 색을 되돌려 들고 있나 — --e-ora 가 「' + (SH.tok ? SH.tok.ora : '(없음)') + '」');

  head('[8] 조용한가');
  is(!errs.length, '터진 것 ' + errs.length + (errs.length ? ' ⟨' + errs.slice(0, 2).join(' / ') + '⟩' : ''));

  await br.close(); srv.close();
  console.log('\n' + (bad ? '✗ ' + bad + '가지가 어긋났습니다'
    : '✓ 🟧 편집판 테마 — 시안 값만 쓰고, 주황 위엔 검정이고, 고객 화면은 그대로입니다.'));
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error('✗ ' + e.message); try { srv.close(); } catch (x) {} process.exit(1); });
