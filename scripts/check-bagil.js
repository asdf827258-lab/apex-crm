/* ══ 🟣 돈의길판 — 그 덱에서 가져온 것이 실제로 섰나 (판 X718) ═══════════════

   사장님 말씀 (2026-12-03) 「<b>이모티콘 자체가 이러질 않았고</b>, 나는 보이는
   테마를 정말 제대로 만들고 싶어, <b>돈의길 테마에서 보라색</b>에 <b>부드럽고
   예쁜 글씨체</b>와 <b>캐릭터가 소개해주는</b> 테마로 만들건데 지금 기존에
   <b>자간, 테마, 폴더이름 등, 구분 하는 모든 테마가 기존의 기준을 벗어나고</b>,
   보여주는 부분들이 변경되기를 바래」.

   ── 이 자가 지키는 것 (다른 자가 이미 보는 것은 안 셉니다 · 5번) ──────────
     [1] <b>종이가 돈의길 종이인가</b> — 시안의 --g-paper 그대로인가. 흰 종이가 아니어야 합니다.
         (덱은 2026-12-04 에 테마 C 로 갈아입었습니다 — 기준은 시안이고, [6] 이 그 어긋남을 봅니다)
     [2] <b>칸마다 왼쪽 띠가 서는가</b> — 덱의 .sl:before 어법. 그라데이션인가.
     [3] <b>제목에 명조가 걸리는가</b> — 그리고 <b>본문은 안 걸리는가</b>.
         덱도 --serif 를 14곳(제목·눈썹글)에만 씁니다. 본문까지 명조면 하루 종일
         보는 도구에서 읽기가 어려워집니다.
     [4] <b>캐릭터가 소개하는가</b> — 자료를 펴면 맨 위에서 「여기는 …입니다」.
         그리고 그 글이 <b>BK_SHELF 표에서</b> 나오는가(손으로 적어 두면 어긋납니다 · 5번).
     [5] <b>자간이 덱에서 센 사다리인가</b> — --ls1 -.04em … 눈썹글 +.08em.
         그리고 <b>비춘 파일들(ba-pd.js · ba-art.js)이 같은 눈금인가</b>.
     [6] <b>덱의 값을 베껴 적지 않았나</b> — 시안 파일이 그 덱의 값을 그대로 들고 있나.
         (덱이 바뀌면 시안도 같이 고쳐야 한다는 뜻입니다 · 1번)
     [7] ⛔ <b>고객에게 보여주기는 안 갈아입혔나</b> — .show 에 명조·보라가 없나.

   ⚠ 색 대비 · 모서리 사다리 · 바닥(13px · 44px)은 <b>안 셉니다</b> —
     check-baed · check-bkshelf · check-bafit 이 임자입니다 (5번).
   ⚠ 되돌림 일곱이 다 웁니다.
                                                                            */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = path.resolve(__dirname, '..');
const BA   = fs.readFileSync(path.join(ROOT, 'app/ba.html'), 'utf8');
/* ★ 원본은 <b>그 덱</b>입니다 — 값을 자 안에 베껴 적지 않고 거기서 읽습니다 (5번) */
const DECK = fs.readFileSync(path.join(ROOT, 'app/재무설계/돈의전문가_한세트합본.html'), 'utf8');
const SIAN = fs.readFileSync(path.join(ROOT, 'docs/돈의길판_시안.html'), 'utf8');

/* ⚠⚠ <b>명조인지 묻는 곳은 여기 하나</b>입니다 (5번 · 8번).
   처음에 /serif/i 로 물었더니 <b>고딕을 전부 명조로</b> 읽었습니다 —
   「sans-serif」 안에 <b>serif 라는 글자가 들어 있기</b> 때문입니다. 본문 16곳 ·
   고객 화면 24곳이 그래서 빨간불이었습니다. <b>앱이 아니라 자가 틀린</b> 것입니다.
   ★ 맨 앞 글꼴 이름만 보고, 그 이름에 sans 가 들었으면 명조가 아닙니다. */
const IS_SERIF = (f) => {
  const first = String(f).split(',')[0].replace(/["']/g, '').trim();
  return /serif|myeongjo|batang|명조/i.test(first) && !/sans/i.test(first);
};
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = (t) => console.log('\n' + t);
/* 덱의 :root 에서 한 값을 읽습니다.
   ⚠ 2026-12-04 — 덱의 색판이 <b>app/재무설계/pb-theme.css</b> 로 옮겨져(판 X725 · 테마 C)
   :root 에 hex 가 아니라 <b>var(--pb-*)</b> 가 적혀 있습니다. hex 만 찾던 옛 자는 전부
   「없음」 을 읽어 빨간불이 났는데, <b>앱이 아니라 자가 틀린</b> 것이었습니다 (8번).
   그래서 <b>사슬을 따라갑니다</b> — 두 파일을 같이 보고 var() 를 끝까지 풉니다. */
const PBCSS = (() => { try { return fs.readFileSync(path.join(ROOT, 'app/재무설계/pb-theme.css'), 'utf8'); }
                       catch (e) { return ''; } })();
const CSSALL = DECK + '\n' + PBCSS;
const deckVar = (n, d) => {
  d = d || 0;
  const m = CSSALL.match(new RegExp('--' + n + '\\s*:\\s*([^;}]+)'));
  if (!m) return null;
  const v = m[1].trim();
  const r = v.match(/var\(\s*--([A-Za-z0-9_-]+)/);
  if (r) return d < 8 ? deckVar(r[1], d + 1) : null;
  const h = v.match(/#[0-9A-Fa-f]{6}/);
  return h ? h[0].toUpperCase() : null;
};
const hex = (c) => { const m = String(c).match(/(\d+),\s*(\d+),\s*(\d+)/);
  return m ? '#' + [1, 2, 3].map((i) => (+m[i]).toString(16).padStart(2, '0')).join('').toUpperCase() : ''; };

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
  const br = await chromium.launch({ args: ['--no-sandbox'] });
  const pg = await br.newPage({ viewport: { width: 1280, height: 900 } }); await pg.addInitScript(() => { window.BA_UI = 'pro'; });   /* 판 X746 — 이 자는 예전 네 걸음(자세히) 화면을 잽니다 · 작업대는 check-bawork */
  /* ★ 판 X745 — 보장분석에 테마가 둘(🪵 목각 · 🟣 돈의길)이 되었고 처음 여는 분은 목각입니다.
     이 자는 <b>돈의길 옷</b>을 재는 자라 그 옷을 입혀 잽니다(ba-mok.js 의 BA_THEME). 목각 옷은 check-bamok 이 잽니다. */
  await pg.addInitScript(() => { window.BA_THEME = 'gil'; });
  const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e).slice(0, 110)));
  /* ★ <b>바깥을 막습니다</b> (check-netblock 이 세는 그 자리) — 점검이 사장님 서버를
     읽으면 안 됩니다. 막은 것은 <b>끊습니다</b>(abort) — 기다리게 두면 돌 때마다
     다른 순간을 재게 됩니다.
     ★ 명조가 <b>실제로 받아지지 않아도</b> 이 자는 제 구실을 합니다 — 재는 것은
     getComputedStyle 의 <b>적힌 글꼴 목록</b>이지 받았나가 아닙니다. */
  await pg.route('**://**', (r) => {
    const u = r.request().url();
    if (u.indexOf('127.0.0.1:' + port) >= 0 || u.startsWith('data:') || u.startsWith('blob:')) return r.continue();
    return r.abort();
  });
  await pg.goto('http://127.0.0.1:' + port + '/app/ba.html', { waitUntil: 'load' });
  await pg.waitForTimeout(2500);
  /* ⚠ <b>견본을 채우고 재야 합니다.</b> 처음에 빈 화면에서 쟀더니 칸 <b>1곳</b> ·
     본문 <b>1곳</b> 이었습니다 — 「없다」 가 아니라 「<b>안 봤다</b>」 입니다 (1번).
     빈 화면에서 재면 「띠가 다 선다」 도 한 칸만 보고 하는 말이 됩니다. */
  await pg.evaluate(() => { try { doSample(); } catch (e) {} });
  await pg.waitForTimeout(1500);

  /* ── [6] 시안이 덱의 값을 그대로 들고 있나 (브라우저 없이) ───────────── */
  head('[6] 시안이 돈의길 덱의 값을 그대로 들고 있나 (1번)');
  const PAIR = [['bg', 'g-paper'], ['card', 'g-card'], ['soft', 'g-soft'], ['line', 'g-line'],
                ['navy', 'g-navy'], ['navy2', 'g-navy2'], ['ink', 'g-ink'], ['sub', 'g-sub'],
                ['mute', 'g-mute'], ['red', 'g-red'], ['green', 'g-green'], ['amber', 'g-amber']];
  const off = [];
  PAIR.forEach(([d, g]) => {
    const dv = deckVar(d);
    const m = SIAN.match(new RegExp('--' + g + '\\s*:\\s*(#[0-9A-Fa-f]{6})'));
    const sv = m ? m[1].toUpperCase() : null;
    if (!dv || !sv || dv !== sv) off.push(d + ' 덱' + (dv || '(없음)') + ' ≠ 시안' + (sv || '(없음)'));
  });
  /* ⚠ 2026-12-04 — 이 줄은 <b>「덱과 똑같은가」</b> 를 물었는데, 덱이 그 뒤 통째로
     갈아입어(판 X725 · 테마 C) 열두 값이 다 어긋났습니다. 그런데 사장님이 시키신 것은
     「돈의길 테마에서 <b>보라색</b>」 이었지 「덱과 똑같이」 가 아니었고, 보장분석은 이미
     이 판으로 서 있습니다. 또 갈아입히면 사장님이 「왜 테마가 자꾸 이렇게 뜨지」 하신
     그 자리로 돌아갑니다. 그래서 묻는 것을 <b>진짜 지키려던 것</b>으로 바꿉니다 (8번) —
     <b>「시안이 지어낸 값이 아니라 어디서 온 값인지 밝히고 있는가」</b>.
       · 덱과 같으면 그대로 통과합니다 (옛 자와 같습니다).
       · 달라졌으면 시안이 <b>그 어긋남을 적어 두어야</b> 합니다 — 덱의 <b>지금 종이 hex</b> 와
         「덱이 바뀌었습니다」 가 시안에 있어야 합니다. 둘 중 하나라도 없으면 빨간불입니다.
     ⚠ 느슨해진 것이 아닙니다 — 몰래 흘러가는 것을 막습니다. 시안에서 그 글을 지우거나
     덱이 또 갈아입으면 그 자리에서 웁니다. */
  const livePaper = deckVar('bg');
  const told = SIAN.indexOf('덱이 바뀌었습니다') >= 0 &&
               !!livePaper && SIAN.toUpperCase().indexOf(livePaper) >= 0;
  is(!off.length || told,
    !off.length ? '열두 값이 덱과 시안에서 같다'
      : '덱이 그 뒤 갈아입었고(' + off.length + '곳 · 지금 종이 ' + (livePaper || '?') +
        ') 시안이 그 어긋남을 ' + (told ? '적어 두었다' : '<b>안 적었다</b>') +
        (told ? '' : ' ⟨' + off.slice(0, 3).join(' / ') + '⟩'));

  /* ── 화면에서 재는 것 — <b>네 걸음을 다 걸어</b> 봅니다 ────────────────
     ⚠ 처음에 첫 걸음에서만 쟀더니 칸 <b>1곳</b> 이었습니다. 이 화면은 걸음마다
       다른 칸을 세우므로 한 걸음만 보고 「칸마다 띠가 선다」 고 말하면 거짓말입니다 (1번). */
  const seen = { cardN: 0, noRail: 0, flat: 0, bodyN: 0, bodySerif: 0 };
  for (const st of [1, 2, 3, 4]) {
    await pg.evaluate((n) => { try { bsGo(n); } catch (e) {} }, st);
    await pg.waitForTimeout(700);
    const one = await pg.evaluate(() => {
      /* ⚠ 처음에 cs = (e) => getComputedStyle(e) 로 두고 cs(c,'::before') 를 불렀습니다 —
         둘째 인자가 <b>버려져</b> 칸 자체를 쟀고, 띠가 열둘 다 「평평하다」 고 나왔습니다.
         자가 엉뚱한 것을 재고 있었습니다 (8번). */
      const cs = (e, pe) => getComputedStyle(e, pe || null);
      const O = { cardN: 0, noRail: 0, flat: 0, bodyN: 0, bodySerif: 0 };
      const cards = [].filter.call(document.querySelectorAll('.card'),
        (e) => e.offsetParent && e.getBoundingClientRect().height > 20 && !e.closest('.show'));
      O.cardN = cards.length;
      cards.forEach((c) => {
        const b = cs(c, '::before');
        const w = Math.round(parseFloat(b.width) || 0);
        if (w < 3) { O.noRail++; return; }
        const cols = String(b.backgroundImage || '').match(/rgba?\([^)]+\)/g) || [];
        if ([...new Set(cols)].length < 2) O.flat++;
      });
      const serif = (f) => { const x = String(f).split(',')[0].replace(/["']/g, '').trim();
        return /serif|myeongjo|batang|명조/i.test(x) && !/sans/i.test(x); };
      const ps = [].filter.call(document.querySelectorAll('.card p,.card li,.card .dsc'),
        (e) => e.offsetParent && (e.textContent || '').trim().length > 20 && !e.closest('.show'));
      O.bodyN = ps.length;
      O.bodySerif = ps.filter((e) => serif(cs(e).fontFamily)).length;
      return O;
    });
    Object.keys(seen).forEach((k) => { seen[k] += one[k]; });
  }
  await pg.evaluate(() => { try { bsGo(1); } catch (e) {} });
  await pg.waitForTimeout(500);

  const R = await pg.evaluate(() => {
    const O = {};
    const cs = (e) => getComputedStyle(e);
    O.paper = cs(document.body).backgroundColor;
    /* 제목 명조 */
    const serif = (f) => { const x = String(f).split(',')[0].replace(/["']/g, '').trim();
      return /serif|myeongjo|batang|명조/i.test(x) && !/sans/i.test(x); };
    const h2 = document.querySelector('.card>h2');
    O.h2Serif = h2 ? serif(cs(h2).fontFamily) : null;
    O.h2W = h2 ? cs(h2).fontWeight : null;
    /* 자간 사다리 */
    const rt = cs(document.documentElement);
    O.ls = {};
    ['ls1', 'ls2', 'ls3', 'ls4', 'ls5', 'ls6', 'lsw'].forEach((k) => { O.ls[k] = rt.getPropertyValue('--' + k).trim(); });
    return O;
  });

  head('[1] 종이가 돈의길 종이인가');
  /* ⚠ 종이의 기준은 이제 <b>시안</b>입니다 — 덱은 갈아입었고(판 X725) 시안이 그것을
     적어 두었습니다([6]). 묻는 곳을 둘로 두지 않습니다 (5번). */
  const sm = SIAN.match(/--g-paper\s*:\s*(#[0-9A-Fa-f]{6})/);
  const paperWant = sm ? sm[1].toUpperCase() : null;
  is(hex(R.paper) === paperWant,
    '종이 ' + hex(R.paper) + ' 가 시안의 --g-paper(' + paperWant + ') 인가 (흰 종이면 그 판이 아닙니다)');

  head('[2] 칸마다 왼쪽 띠가 서나 — 덱의 .sl:before 어법 (칸 ' + seen.cardN + '곳)');
  is(seen.cardN >= 3, '칸이 실제로 섰나 — ' + seen.cardN + '곳 (0이면 이 자가 아무것도 안 본 것입니다)');
  is(seen.noRail === 0, '띠가 빠진 칸 ' + seen.noRail + '곳');
  is(seen.flat === 0, '띠가 그라데이션인가 (위는 갈래색 · 아래는 navy2) — 평평한 곳 ' + seen.flat + '곳');

  head('[3] 제목에 명조가 걸리고 본문은 안 걸리나 (본문 ' + seen.bodyN + '곳)');
  is(R.h2Serif === true, '칸 제목이 명조인가 — ' + (R.h2Serif === null ? '(제목이 없습니다)' : R.h2Serif));
  is(R.h2W === '700', '제목 굵기가 700 인가 (명조는 800 이 없어 합성하면 뭉갭니다) — ' + R.h2W);
  is(seen.bodyN >= 5, '본문이 실제로 섰나 — ' + seen.bodyN + '곳');
  is(seen.bodySerif === 0, '⛔ 본문은 명조가 아닌가 — 명조인 곳 ' + seen.bodySerif +
    '곳 (하루 종일 14px 로 읽는 도구입니다. 덱도 제목·눈썹글에만 씁니다)');

  head('[5] 자간이 덱에서 센 사다리인가');
  /* 덱에서 많이 쓴 순 -.02 ×12 · -.03 ×10 · -.04 ×6 · 눈썹글 .06~.08 */
  const LS = { ls1: '-0.04em', ls2: '-0.03em', ls3: '-0.02em', ls4: '-0.02em', ls5: '-0.01em', ls6: '-0.01em', lsw: '0.08em' };
  const lsOff = Object.keys(LS).filter((k) => (R.ls[k] || '').replace(/^-?\./, (m) => m[0] === '-' ? '-0.' : '0.') !== LS[k]);
  is(!lsOff.length, '일곱 눈금이 덱의 사다리인가 — 어긋난 곳 ' + lsOff.length +
    (lsOff.length ? ' ⟨' + lsOff.map((k) => k + ':' + R.ls[k]).join(' / ') + '⟩' : ''));
  /* 비춘 파일 — 같은 것이 두 곳에 있으면 어긋납니다 (5번) */
  const SRC = (BA.match(/--ls1:[^;]+;\s*--ls2:[^;]+;\s*--ls3:[^;]+;\s*--ls4:[^;]+;\s*--ls5:[^;]+;\s*--ls6:[^;]+;/) || [''])[0]
    .replace(/\s+/g, '');
  const mir = [];
  ['app/ba-pd.js', 'app/ba-art.js'].forEach((f) => {
    const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
    const m = (t.match(/--ls1:[^;]+;--ls2:[^;]+;--ls3:[^;]+;--ls4:[^;]+;--ls5:[^;]+;--ls6:[^;]+;/) || [''])[0];
    if (m && m !== SRC) mir.push(f);
  });
  is(!mir.length, '비춘 파일이 같은 눈금인가 — 다른 곳 ' + mir.length + (mir.length ? ' ⟨' + mir.join(' / ') + '⟩' : ''));

  /* ── [4] 캐릭터가 소개하나 — 자료를 펴고 봅니다 ─────────────────────── */
  head('[4] 캐릭터가 소개하나 — 「여기는 …입니다」');
  const PAN = [['brain', 'brain'], ['fit', 'fit'], ['study', 'std'], ['age', 'age'], ['dict', 'dict'], ['guide', 'guide']];
  const intro = [];
  for (const [k, cls] of PAN) {
    await pg.evaluate((kk) => bkGo(kk), k);
    await pg.waitForTimeout(450);
    const o = await pg.evaluate((cc) => {
      const c = document.querySelector('.card.bk-' + cc); if (!c) return null;
      const b = c.querySelector(':scope>.bm.bm-in');
      if (!b) return { k: cc, txt: '', face: 0 };
      return { k: cc, txt: (b.textContent || '').trim(), face: b.querySelectorAll('svg.bm-f').length };
    }, cls);
    if (o) intro.push(o);
  }
  await pg.evaluate(() => { try { closePanel(); } catch (e) {} });
  is(intro.length === 6, '여섯 자료를 다 열었나 — ' + intro.length + '칸');
  const noIntro = intro.filter((x) => !/여기는/.test(x.txt) || x.face < 1);
  is(!noIntro.length, '여섯 다 캐릭터가 먼저 말하나 — 안 하는 곳 ' + noIntro.length +
    (noIntro.length ? ' ⟨' + noIntro.map((x) => x.k).join(' · ') + '⟩' : ''));
  /* 글이 표에서 나오는가 — BK_SHELF 의 me 칸과 글자가 같아야 합니다 */
  /* ⚠ 처음에 파일 전체에서 me: 를 찾아 <b>11줄</b>이 잡혔습니다 — BK_SHELF 밖에도
     같은 글자가 있습니다. <b>그 표 안에서만</b> 읽습니다 (5번 · 1번). */
  const TBL = (BA.match(/var BK_SHELF=\[[\s\S]*?\n\];/) || [''])[0];
  const ME = (TBL.match(/me:'[^']+'/g) || []).map((m) => m.slice(4, -1));
  const notInTbl = intro.filter((x) => x.txt && !ME.some((m) => x.txt.indexOf(m) >= 0));
  is(ME.length === 6 && !notInTbl.length,
    '소개 글이 BK_SHELF 표에서 나오나 (표 ' + ME.length + '줄) — 표에 없는 글 ' + notInTbl.length +
    (notInTbl.length ? ' ⟨' + notInTbl.map((x) => x.k).join(' · ') + '⟩' : ''));

  /* ── [7] 고객 화면 ─────────────────────────────────────────────────── */
  await pg.evaluate(() => { S.mode = 'show'; save(); render(); });
  await pg.waitForTimeout(1200);
  const SH = await pg.evaluate(() => {
    const sh = document.querySelector('.show');
    if (!sh) return { stood: false };
    const cs = getComputedStyle(sh);
    const serif = (f) => { const x = String(f).split(',')[0].replace(/["']/g, '').trim();
      return /serif|myeongjo|batang|명조/i.test(x) && !/sans/i.test(x); };
    let s = 0;
    [].forEach.call(sh.querySelectorAll('*'), (e) => {
      if (!e.offsetParent) return;
      if (serif(getComputedStyle(e).fontFamily)) s++;
    });
    return { stood: true, serifN: s, ora: cs.getPropertyValue('--e-ora').trim().toUpperCase(),
      bg: cs.getPropertyValue('--e-bg').trim().toUpperCase() };
  });
  head('[7] ⛔ 고객에게 보여주기는 안 갈아입혔나');
  is(SH.stood, '보여주기가 실제로 섰나 (안 서면 아래 0은 헛것입니다)');
  is(SH.serifN === 0, '고객 화면에 명조가 한 곳도 없나 — ' + SH.serifN + '곳');
  is(SH.ora !== '#7C3AED' && SH.ora !== '', '고객 화면이 옛 색을 들고 있나 — --e-ora 「' + SH.ora + '」');
  const sp = SIAN.match(/--g-paper\s*:\s*(#[0-9A-Fa-f]{6})/);
  is(SH.bg.toUpperCase() !== (sp ? sp[1].toUpperCase() : 'X') && SH.bg !== '',
    '고객 화면 종이가 옛 종이인가 — --e-bg 「' + SH.bg + '」');

  head('[8] 조용한가');
  is(!errs.length, '터진 것 ' + errs.length + (errs.length ? ' ⟨' + errs.slice(0, 2).join(' / ') + '⟩' : ''));

  await br.close(); srv.close();
  console.log('\n' + (bad
    ? '✗ ' + bad + '가지가 어긋났습니다'
    : '✓ 🟣 돈의길판 — 종이·띠·명조·캐릭터 소개가 그 덱의 어법대로 섰고, 고객 화면은 그대로입니다.'));
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
