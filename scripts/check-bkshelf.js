/* ══ 🧠 두뇌 · 기준 선반 — 여섯 칸이 한 벌 옷을 입었나 (판 X717) ══════════════

   사장님 말씀 (2026-12-03) 「<b>윤시현의 두뇌 보장분석 기준 전부 디자인
   갈아엎어서 처음부터 다시 만들어</b>」.

   ── 손대기 전에 재어 본 것 (이 자가 있기 전에는 아무도 안 쟀습니다) ──────
     · 패널마다 <b>거대한 카드 하나</b> — 두뇌 10,508px · 연령대 17,863px ·
       <b>담보 사전 43,102px</b>(폰 46화면).
     · <b>13px 아래 글씨 619곳</b> — 사전 553 · 연령대 37 · 두뇌 15 · 기준 14.
     · <b>44px 아래 누를 곳 4곳</b> — 연령대 담보안 탭(39px).
     · 겉옷 세 벌(br2 · st2 · gd2) · 목차 만드는 자리 둘 · 꼭지 머리 넷.
     · 두뇌 쉬운판(ba-brainq.js)이 <b>제 사설 테마 16색</b>을 들고 있어
       앱의 나머지와 파랑·초록·빨강·주황·보라가 전부 다른 색이었습니다.
   ⚠ <b>check-bafit 이 초록이었습니다.</b> 그 자는 <b>만들기 화면만</b> 보고
     패널은 한 번도 열지 않습니다 — 자의 초록을 그 자의 테두리 밖까지 끌어다
     쓰면 안 됩니다 (0-2번). 그래서 이 자를 만들었습니다.

   ── 이 자가 지키는 것 ───────────────────────────────────────────────
     [1] 여섯 패널이 <b>다 열리나</b> · 콘솔이 조용한가
     [2] 칸마다 <b>셋이 같이</b> 서나 — 왼쪽 6px 띠 · 제목 앞 알약 · 제목 밑 선
     [3] 빛깔이 <b>사장님 시안(docs/토스판_사본.html)</b>에 있는 값인가
         (진한 넷은 시안에 없어 본체에서 빌려 온 값 — 본체에 있는지 봅니다)
     [4] 여섯 낱말이 <b>저마다 다른가</b> (말 · 진단 · 근거 · 순서 · 범위 · 길)
     [5] <b>13px 아래 글씨 0곳</b> · <b>44px 아래 누를 곳 0곳</b> — 폰 · 컴퓨터 둘 다
     [6] 이름 글자 <b>대비 4.5</b> 를 넘나
     [7] <b>목차</b>가 서고, 눌러서 그 자리로 가나
     [8] <b>붙박이 제목이 도구 띠에 안 가리나</b> — 실제로 가렸던 자리입니다
     [9] <b>글이 줄지 않았나</b> — 옷을 갈아입히다 내용을 잃으면 여기서 웁니다
    [10] 두뇌 쉬운판에 <b>사설 테마가 돌아오지 않았나</b>
    [11] <b>인쇄</b>에서 알약이 접히고 띠가 가늘어지나
                                                                       */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = path.resolve(__dirname, '..');
const BA = fs.readFileSync(path.join(ROOT, 'app/ba.html'), 'utf8');
const BQ = fs.readFileSync(path.join(ROOT, 'app/ba-brainq.js'), 'utf8');
/* ★★ 판 X713 — <b>시안이 두 장이 됐습니다.</b> 사장님께서 2026-12-03 에
   <b>편집판 시안</b>(미리비즈 트렌드 보고서)을 주시면서 「전체적인 테마를」 바꾸라
   하셨습니다. 이 자가 지키는 것은 <b>「색을 지어내지 않았나」</b> 이지
   <b>「어느 파일을 보나」</b> 가 아닙니다 (8번 · 자는 지키려는 것을 재야 합니다).
   그래서 <b>주신 시안 둘을 다 읽어</b> 견줭니다. ⚠ 「둘 다 받는다」 지
   「아무거나 받는다」 가 아닙니다 — 두 파일 밖의 값은 여전히 정확히 쏵니다. */
const SIAN = fs.readFileSync(path.join(ROOT, 'docs/토스판_사본.html'), 'utf8')
  + '\n' + fs.readFileSync(path.join(ROOT, 'docs/편집판_시안.html'), 'utf8')
  /* ★ 판 X718 — 시안이 <b>셋</b>입니다. 돈의길판은 돈의길 덱의 종이·선·잉크·상태색을
     그대로 옮기고 청록이 하던 역할만 저장소에 있는 보라로 바꾼 것입니다. */
  + '\n' + fs.readFileSync(path.join(ROOT, 'docs/돈의길판_시안.html'), 'utf8')
  /* ★ 판 X832 — 시안이 <b>넷</b>입니다. 사장님 말씀 2026-12-12 「시그널플래너 … 글씨, 테마 등은 그대로 복사해서」 —
     강조색이 시그널 보라(#5025FF)로 바뀌었고, 그 값과 출처는 docs/시그널판_시안.html 에 적혀 있습니다(check-bajob 과 같은 시안). */
  + '\n' + fs.readFileSync(path.join(ROOT, 'docs/시그널판_시안.html'), 'utf8');
const IDX = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8').toUpperCase();

/* 시안의 값을 <b>달달 외워 적지 않습니다</b> — 그 파일에서 읽습니다.
   베껴 적으면 시안이 바뀌어도 이 자는 옛 값을 옳다고 합니다 (5번). */
const SIAN_VALS = (SIAN.match(/--[teg]-[a-z0-9-]+\s*:\s*#[0-9A-Fa-f]{6}/g) || [])
  .map((m) => m.split(':')[1].trim().toUpperCase());

const PAN = ['brain', 'study', 'age', 'fit', 'dict', 'guide'];
/* 패널마다 <b>글자 수 바닥</b> — 옷만 갈아입혔으니 글은 줄면 안 됩니다.
   재어 둔 값에서 3% 를 뺀 수입니다(알약으로 바꾸며 목차 수가 몇 자 늘고 줄 수 있어). */
const CHAR_FLOOR = { brain: 2900, study: 3600, age: 8300, fit: 520, dict: 20800, guide: 1700 };

const bad = [];
const say = [];
const fail = (s) => bad.push(s);

/* 대비 — 흰 바탕이 아니라 <b>이름 바탕</b> 위에서 잽니다 */
function lum(c) {
  const m = String(c).match(/(\d+),\s*(\d+),\s*(\d+)/); if (!m) return null;
  const a = [1, 2, 3].map((i) => { let v = +m[i] / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
  return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
}
function ratio(f, b) { const a = lum(f), c = lum(b); if (a === null || c === null) return null;
  return Math.round(((Math.max(a, c) + 0.05) / (Math.min(a, c) + 0.05)) * 100) / 100; }
function hex(c) { const m = String(c).match(/(\d+),\s*(\d+),\s*(\d+)/); if (!m) return '';
  return '#' + [1, 2, 3].map((i) => (+m[i]).toString(16).padStart(2, '0')).join('').toUpperCase(); }

/* ── [10] 사설 테마가 돌아오지 않았나 — 브라우저를 안 띄우고 먼저 본다 ── */
const PRIV = (BQ.match(/\.bz\{[^}]*\}/) || [''])[0];
const PRIVHEX = (PRIV.match(/#[0-9A-Fa-f]{3,6}/g) || []);
if (PRIVHEX.length) fail('[10] 두뇌 쉬운판이 <b>제 색 ' + PRIVHEX.length + '가지</b>를 다시 들었습니다 (' +
  PRIVHEX.slice(0, 4).join(' · ') + ') — .bz{} 는 ba.html 토큰만 가리켜야 합니다 (5번)');
else say.push('쉬운판이 제 색을 안 가집니다 (사설 0가지)');

/* ── 선반 표가 한 곳인가 ── */
const SHELF = (BA.match(/var BK_SHELF=\[[\s\S]*?\];/) || [''])[0];
if (!SHELF) fail('[0] BK_SHELF 표를 못 찾았습니다 — 여섯 칸을 적는 자리가 하나여야 합니다 (5번)');
/* ⚠ 판 X713 — 전에는 <b>--jbn 이 블록 맨 끝인가</b>(\}) 를 보고 있었습니다.
   그래서 뒤에 --jbno:"01" 을 한 칸 붙였더니 <b>여섯이 통째로 안 보였습니다</b>(13→7).
   자가 <b>꼴</b>을 먼박았기 때문입니다 — 지키려던 것은 「낱말이 저마다 다른가」
   였습니다. <b>값을 뽑아 가짓수를 썰니다</b> — 뒤에 무엇이 붙든 상관없습니다 (8번). */
const JOBS = new Set((BA.match(/--jbn:"([^"]+)"/g) || []).map((m) => m.split('"')[1])).size;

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
  const errs = [];
  const seenJob = {};

  for (const W of [430, 1280]) {
    const pg = await br.newPage({ viewport: { width: W, height: 932 } }); await pg.addInitScript(() => { window.BA_UI = 'pro'; });   /* 판 X746 — 이 자는 예전 네 걸음(자세히) 화면을 잽니다 · 작업대는 check-bawork */
    pg.on('pageerror', (e) => errs.push(W + 'px ' + String(e).slice(0, 110)));
    /* ⚠ 바깥(글꼴 · CDN)은 <b>이 자가 일부러 막습니다</b>. 그 막힘이 콘솔에
       ERR_FAILED 로 찍히는데, 그것을 앱의 잘못으로 세면 <b>헛것을 잡는 자</b>가
       됩니다 (8번). 처음에 그렇게 세어 빨간불이 떴습니다 — 걸러 냅니다. */
    pg.on('console', (m) => { if (m.type() !== 'error') return;
      const t = m.text(); if (/ERR_FAILED|ERR_BLOCKED|Failed to load resource/.test(t)) return;
      errs.push(W + 'px 콘솔 ' + t.slice(0, 110)); });
    await pg.route('**://**', (r) => (r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort()));
    await pg.goto('http://127.0.0.1:' + port + '/app/ba.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForTimeout(1100);
    await pg.evaluate(async () => { localStorage.clear(); doSample(); go('edit'); await new Promise((r) => setTimeout(r, 900)); });

    for (const k of PAN) {
      const o = await pg.evaluate(async (k) => {
        const w = (m) => new Promise((r) => setTimeout(r, m));
        bkGo(k); await w(850); window.scrollTo(0, 0); await w(220);
        const card = [].filter.call(document.querySelectorAll('.card'), (c) => c.offsetParent && /\bbk-/.test(c.className))[0];
        if (!card) return { none: 1 };
        const h2 = card.querySelector('h2');
        const bf = getComputedStyle(card, '::before'), af = getComputedStyle(h2, '::after'), hs = getComputedStyle(h2);
        /* ── ⚠⚠ 판 X718 · <b>이 자가 두 번 헛디뎠습니다</b> ─────────────────────
           ⑴ 하는 일 이름이 <b>알약(h2::after)에서 눈썹글(.kk)</b>로 옮겨졌는데 자는
              여전히 알약을 보고 있어서 여섯 칸 모두 「none」 을 읽었습니다.
           ⑵ 띠가 <b>그라데이션</b>이 되어 backgroundColor 가 투명이 되었습니다.
           둘 다 <b>앱이 아니라 자가 틀린</b> 것입니다 (CLAUDE.md 8번).
           ★ 지키려는 것은 그대로입니다 — 「이름이 서고 · 여섯이 다르고 · 읽히는가」.
             이름이 알약이든 눈썹글이든 상관없이 <b>둘 중 선 쪽</b>을 읽습니다.   */
        const kkEl = card.querySelector(':scope>.kk');
        const kk = kkEl ? getComputedStyle(kkEl) : null;
        const labTxt = kkEl ? (kkEl.textContent || '').trim()
                            : String(af.content || '').replace(/^"|"$/g, '');
        const labK2 = kk ? kk.color : af.color;
        const labDisp2 = kk ? kk.display : af.display;
        /* 눈썹글은 바탕이 없습니다 — 뒤에 깔린 칸 바탕이 임자입니다 */
        const labBg2 = (function () {
          const b = String(kk ? kk.backgroundColor : af.backgroundColor);
          return (/transparent/.test(b) || /rgba\([^)]*,\s*0\s*\)/.test(b))
            ? getComputedStyle(card).backgroundColor : b; })();
        const railC = (function () {
          const b = String(bf.backgroundColor);
          if (!/transparent/.test(b) && !/rgba\([^)]*,\s*0\s*\)/.test(b)) return b;
          const m = String(bf.backgroundImage || '').match(/rgba?\([^)]+\)/); return m ? m[0] : b; })();
        const small = [].filter.call(document.querySelectorAll('*'), (e) => {
          if (!e.offsetParent || !e.textContent.trim() || e.children.length) return false;
          return parseFloat(getComputedStyle(e).fontSize) < 13; });
        const tap = [].filter.call(document.querySelectorAll('button,a,input,select,textarea,summary'), (e) => {
          if (!e.offsetParent) return false; const r = e.getBoundingClientRect();
          return r.height > 0 && r.height < 44; });
        /* [7] 목차 — 누르면 정말 그 자리로 가나 */
        let jumped = null;
        const jb = document.querySelectorAll('.bk-jump button');
        if (jb.length > 1) {
          const before = window.scrollY; jb[jb.length - 1].click(); await w(700);
          jumped = Math.round(window.scrollY) > before + 60;
        }
        /* [8] 붙박이 제목이 도구 띠에 안 가리나 — 실제로 내려 보고 잰다 */
        window.scrollTo(0, Math.min(2600, document.documentElement.scrollHeight - 900)); await w(450);
        const bar = document.querySelector('.bar');
        const bb = bar ? bar.getBoundingClientRect() : null;
        const hb = h2.getBoundingClientRect();
        const covered = bb ? (hb.top < bb.bottom - 2) : false;
        window.scrollTo(0, 0); await w(200);
        return {
          rail: railC, railW: Math.round(parseFloat(bf.width) || 0),
          lab: labTxt, labBg: labBg2, labK: labK2, labDisp: labDisp2,
          line: Math.round(parseFloat(hs.borderBottomWidth) || 0),
          stick: hs.position, h2h: Math.round(hb.height), covered: covered,
          barH: bb ? Math.round(bb.height) : 0,
          jumpN: jb.length, jumped: jumped,
          secs: document.querySelectorAll('.bk-h,.gd2-h,.kjh').length,
          subs: document.querySelectorAll('.ghd,.sh3').length,
          small: small.length, smallEg: small.slice(0, 2).map((e) => (e.textContent || '').trim().slice(0, 12)),
          tap: tap.length, tapEg: tap.slice(0, 2).map((e) => (e.textContent || '').trim().slice(0, 12)),
          chars: (document.getElementById('dynPane') || document.body).innerText.replace(/\s+/g, '').length
        };
      }, k);

      const W0 = W + 'px ' + k;
      if (o.none) { fail('[1] ' + W0 + ' — 선반 옷을 입은 칸이 안 섭니다'); continue; }
      /* [2] 셋이 같이 */
      if (o.railW !== 6) fail('[2] ' + W0 + ' — 왼쪽 띠가 ' + o.railW + 'px 입니다(6px 이어야)');
      if (!o.lab) fail('[2] ' + W0 + ' — 하는 일 이름이 비었습니다');
      if (o.labDisp === 'none') fail('[2] ' + W0 + ' — 하는 일 이름이 안 섭니다');
      /* 판 X718 — 밑선을 2px → 1px 로 얇혔습니다(덱에는 굵은 선이 없습니다).
         재려는 것은 「선이 <b>있는가</b>」 이지 「몇 px 인가」 가 아닙니다 (8번). */
      if (o.line < 1) fail('[2] ' + W0 + ' — 제목 밑 선이 ' + o.line + 'px 입니다(선이 있어야)');
      /* [3] 빛깔이 시안 값인가 */
      const rh = hex(o.rail), kh = hex(o.labK), bh = hex(o.labBg);
      [[rh, '띠'], [bh, '이름 바탕']].forEach(([h, nm]) => {
        if (h && SIAN_VALS.indexOf(h) < 0) fail('[3] ' + W0 + ' — ' + nm + ' ' + h + ' 는 <b>시안에 없는 색</b>입니다');
      });
      if (kh && SIAN_VALS.indexOf(kh) < 0 && IDX.indexOf(kh) < 0)
        fail('[3] ' + W0 + ' — 이름 글자 ' + kh + ' 는 시안에도 본체에도 없습니다 (지어낸 값 · 1번)');
      /* [4] 낱말이 저마다 다른가 */
      if (W === 430) { if (seenJob[o.lab]) fail('[4] 「' + o.lab + '」 가 ' + seenJob[o.lab] + ' 와 ' + k + ' 두 칸에 있습니다'); seenJob[o.lab] = k; }
      /* [5] 바닥 */
      if (o.small) fail('[5] ' + W0 + ' — 13px 아래 글씨 ' + o.small + '곳 (예: ' + o.smallEg.join(' · ') + ')');
      if (o.tap) fail('[5] ' + W0 + ' — 44px 아래 누를 곳 ' + o.tap + '곳 (예: ' + o.tapEg.join(' · ') + ')');
      /* [6] 대비 */
      const cr = ratio(o.labK, o.labBg);
      if (cr !== null && cr < 4.5) fail('[6] ' + W0 + ' — 이름 글자 대비 ' + cr + ' (4.5 바닥)');
      /* [7] 목차 */
      if (o.jumpN > 1 && o.jumped === false) fail('[7] ' + W0 + ' — 목차를 눌러도 그 자리로 안 갑니다');
      /* [8] 붙박이 제목 */
      if (o.stick !== 'sticky') fail('[8] ' + W0 + ' — 제목이 붙박이가 아닙니다');
      if (o.covered) fail('[8] ' + W0 + ' — 붙박이 제목이 <b>도구 띠(' + o.barH + 'px)에 가립니다</b> — 내려가면 어느 칸인지 알 길이 없습니다');
      if (W === 430 && o.h2h > 70) fail('[8] 폰 ' + k + ' — 붙박이 제목이 ' + o.h2h + 'px(두 줄)입니다. 도구 띠 ' + o.barH + 'px 와 합쳐 화면을 너무 먹습니다');
      /* [9] 글이 줄지 않았나 */
      if (W === 430 && o.chars < CHAR_FLOOR[k])
        fail('[9] ' + W0 + ' — 글자가 ' + o.chars + '자뿐입니다(바닥 ' + CHAR_FLOOR[k] + '자). 옷을 갈아입히다 <b>내용을 잃었습니다</b>');
      if (W === 430) say.push(k + ' 띠' + rh + ' 알약「' + o.lab + '」대비' + cr + ' 꼭지' + o.secs + '+' + o.subs + ' 목차' + o.jumpN + ' 제목' + o.h2h + 'px 글자' + o.chars);
    }
    /* [11] 인쇄 */
    if (W === 1280) {
      await pg.evaluate(async () => { bkGo('study'); await new Promise((r) => setTimeout(r, 800)); });
      await pg.emulateMedia({ media: 'print' });
      await pg.waitForTimeout(350);
      const pr = await pg.evaluate(() => {
        const c = [].filter.call(document.querySelectorAll('.card'), (x) => /\bbk-/.test(x.className))[0];
        if (!c) return null;
        const h2 = c.querySelector('h2');
        return { lab: getComputedStyle(h2, '::after').display,
                 rail: Math.round(parseFloat(getComputedStyle(c, '::before').width) || 0),
                 stick: getComputedStyle(h2).position,
                 jump: document.querySelector('.bk-jump') ? getComputedStyle(document.querySelector('.bk-jump')).display : 'none' };
      });
      await pg.emulateMedia({ media: 'screen' });
      if (!pr) fail('[11] 인쇄 — 칸을 못 찾았습니다');
      else {
        if (pr.lab !== 'none') fail('[11] 인쇄에서 알약이 안 접힙니다 (' + pr.lab + ')');
        if (pr.rail > 3) fail('[11] 인쇄 띠가 ' + pr.rail + 'px 입니다(3px 이하여야 잉크를 안 먹습니다)');
        if (pr.stick === 'sticky') fail('[11] 인쇄에서 제목이 붙박이로 남아 쪽마다 겹칩니다');
        if (pr.jump !== 'none') fail('[11] 인쇄에 목차가 따라 나옵니다');
        else say.push('인쇄 — 알약 접힘 · 띠 ' + pr.rail + 'px · 목차 안 나옴');
      }
    }
    await pg.close();
  }
  await br.close(); srv.close();

  if (errs.length) fail('[1] 콘솔이 안 조용합니다 — ' + errs.slice(0, 3).join(' | '));
  if (JOBS < 13) fail('[4] 하는 일 낱말이 ' + JOBS + '가지뿐입니다 (만들기 일곱 + 선반 여섯)');

  if (bad.length) {
    console.log('\n✗ 두뇌 · 기준 선반 점검 — ' + bad.length + '곳\n');
    bad.forEach((b) => console.log('   ' + b));
    console.log('');
    process.exit(1);
  }
  console.log('✓ 🧠 두뇌 · 기준 선반 여섯이 한 벌 옷을 입었습니다 — 띠 · 알약 · 밑선 셋');
  say.forEach((s) => console.log('   ' + s));
})().catch((e) => { console.log('✗ 점검이 터졌습니다 — ' + e.message); try { srv.close(); } catch (x) {} process.exit(1); });
