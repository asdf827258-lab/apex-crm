#!/usr/bin/env node
/* =====================================================================
 * check-tlpcols.js — 판 X1141 · 🧰 <b>메뉴가 숨기지 않고 간추려지나</b>
 *
 * 사장님 말씀 (2026-12-23) 「메뉴 간추리기」
 *   · 「숨기지 말고 직관적으로 볼 수 있는지 다시 한번 체크해 봐」
 *
 * 재어 보니 묶음 하나(🤝 고객 만나기)를 펴면 PC 에서 <b>4.6화면</b>(스크롤 3,104px)
 * 이었습니다 — 한 칸씩 세로로만 쌓던 탓입니다. 넓은 화면에서 옆으로 펴 3.1화면으로
 * 줄였습니다. <b>줄을 감추거나 덜 세우지 않았습니다.</b>
 *
 * ★ <b>무엇을 지키는가</b> — 클래스 이름이 아니라 <b>눈에 보이는 결과</b>로 잽니다 (8번)
 *   ① 138칸이 하나도 안 빠진다 — 묶음 수를 합치면 보이는 칸 수와 같다
 *   ② 넓은 화면은 여러 칸, 폰은 한 칸 (390px 에서 두 칸이면 이름이 잘립니다)
 *   ③ <b>이름이 한 글자도 안 잘린다</b> — 자르면 그만큼 숨는 것입니다 (1번)
 *   ④ 글씨가 15px 아래로 안 내려간다 (판 X1071)
 *   ⑤ 펴면 스크롤이 <b>줄어든다</b> — 한 칸일 때보다 짧다
 *   ⑥ 줄을 누르면 그 화면이 열린다 · ☆ 가 줄마다 있다
 *   ⑦ 폰의 답은 <b>찾기 칸</b> — 쳐 넣으면 걸러진다
 *   ⑧ 콘솔 에러 0건
 *
 * ⚠ <b>이 자가 안 보는 것</b> (0-2번 — 초록을 테두리 밖까지 끌어다 쓰지 마십시오)
 *   · <b>없는 묶음 키</b>는 못 봅니다. 판 X1141 에 제가 recruit 를 'team' 이라 적어
 *     그 칸이 통째로 사라졌는데, ① 은 120~140칸이면 통과라 1칸 차이를 못 봅니다.
 *     그 자리는 <b>check-nav</b> 의 badBucket 이 잡습니다 — 일부러 되돌려 보고 확인했습니다.
 *   · 어느 화면이 어느 묶음인가는 안 봅니다 — NAV_WHEN 한 곳이 정하고
 *     check-nav · check-newscr 가 지킵니다 (5번).
 * ===================================================================== */
'use strict';
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml' };
const GS = fs.readFileSync(path.join(__dirname, 'check-gone.js'), 'utf8');
const g0 = GS.indexOf('const NM = ['), g1 = GS.indexOf('\n};\n', GS.indexOf('const SEED = ('));
const { NM, DB, SEED } = new Function(GS.slice(g0, g1 + 3) + '\nreturn { NM, DB, SEED };')();

/* ★ 걸개는 여기 한 곳 (8번 — 세 자리에 흩으면 세 번 고칩니다) */
const SEL = { head: '.tlp-head', card: '.tlp-c', open: '.tlp-c.on', body: '.tlp-c.on .tlp-body', row: '.tlp-row', fav: '.tlp-fav', name: '.n', q: '#tlpQ',
  grid: '.tlp-grid', e: '.tlp-head .e', t: '.tlp-head .t', chip: '.tlp-head .t i em', cnt: '.tlp-head .t b', ar: '.tlp-head .ar' };

const out = [];
const ok = (n, p, i) => out.push({ n, p: !!p, i: i == null ? '' : String(i) });

(async () => {
  const srv = http.createServer((q, s) => {
    const u = decodeURIComponent(q.url.split('?')[0]);
    const f = path.join(ROOT, u === '/' ? 'index.html' : u);
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { s.writeHead(404); return s.end(); }
    s.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(s);
  }).listen(0);
  const port = srv.address().port, b = await chromium.launch();
  const errs = [];

  const open = async (w, h) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    /* ★ webdriver 를 숨깁니다 — 사장님이 보시는 새 메뉴로 재기 위해서입니다 (판 X1139) */
    await c.addInitScript(() => { try { Object.defineProperty(navigator, 'webdriver', { get: () => false, configurable: true }); } catch (e) { } });
    await c.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
    const pg = await c.newPage();
    pg.on('pageerror', e => errs.push(w + 'px: ' + String(e).slice(0, 80)));
    await pg.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForFunction(() => typeof window.go === 'function', { timeout: 180000 });
    await pg.waitForTimeout(2600);
    await pg.evaluate(SEED, { NM, DB }); await pg.waitForTimeout(1400);
    try { await pg.evaluate(() => osGuideClose && osGuideClose()); } catch (e) { }
    await pg.evaluate(() => window.go('tools')); await pg.waitForTimeout(2400);
    return { c, pg };
  };
  /* 묶음 머리글에 적힌 수를 다 더한 값 = 「세운다고 말한 칸 수」 */
  const heads = pg => pg.evaluate(S => {
    const tx = e => (e.innerText || '').replace(/\s+/g, ' ').trim();
    const L = [...document.querySelectorAll(S.head)];
    return { n: L.length, 적힌수: L.reduce((a, h) => { const m = /(\d+)개/.exec(tx(h)); return a + (m ? +m[1] : 0); }, 0),
      글: L.map(h => tx(h).replace(/[▼▲]/g, '').trim()) };
  }, SEL);
  /* 가장 큰 묶음을 펴고 잽니다 */
  const spread = pg => pg.evaluate(S => {
    const tx = e => (e.innerText || '').replace(/\s+/g, ' ').trim();
    let best = null, bn = -1;
    [...document.querySelectorAll(S.head)].forEach(h => { const m = /(\d+)개/.exec(tx(h)); const n = m ? +m[1] : 0; if (n > bn) { bn = n; best = h; } });
    if (best) best.click();
    return bn;
  }, SEL);
  const look = pg => pg.evaluate(S => {
    const bd = document.querySelector(S.body);
    if (!bd) return { 없음: 1 };
    const rows = [...bd.querySelectorAll(S.row)];
    let sc = null, best = 0;
    [...document.querySelectorAll('*')].forEach(e => { const ov = getComputedStyle(e).overflowY;
      if ((ov === 'auto' || ov === 'scroll') && e.scrollHeight - e.clientHeight > best && e.clientHeight > 200) { best = e.scrollHeight - e.clientHeight; sc = e; } });
    return { 칸: getComputedStyle(bd).gridTemplateColumns.split(' ').filter(Boolean).length,
      줄: rows.length,
      잘림: rows.filter(r => { const n = r.querySelector(S.name); return n && n.scrollWidth > n.clientWidth + 1; }).length,
      작은글씨: rows.filter(r => { const n = r.querySelector(S.name); return n && parseFloat(getComputedStyle(n).fontSize) < 15; }).length,
      별: rows.filter(r => r.querySelector(S.fav)).length,
      스크롤: Math.max(0, Math.round(best)),
      찾기칸: !!(document.querySelector(S.q) || {}).offsetParent };
  }, SEL);

  /* 🧰 판 X1142 — <b>큰 카드</b>를 잽니다 (사장님 사진 꼴 · 2026-12-23).
     ★ 「소제목을 지어내지 않는가」 는 <b>묶음 설명의 가운뎃점 수</b>와 딱지 수를 견주어 봅니다 (1번). */
  const cards = pg => pg.evaluate(S => {
    const tx = e => (e.innerText || '').replace(/\s+/g, ' ').trim();
    const px = (e, k) => e ? Math.round(parseFloat(getComputedStyle(e)[k || 'fontSize'])) : 0;
    const cs = [...document.querySelectorAll(S.grid + ' ' + S.card)];
    const rows = {};
    cs.forEach(c => { const y = Math.round(c.getBoundingClientRect().top / 8); (rows[y] = rows[y] || []).push(Math.round(c.getBoundingClientRect().height)); });
    const 겹침 = cs.filter(c => {
      const t = c.querySelector(S.t), a = c.querySelector(S.ar);
      if (!t || !a) return false;
      const r1 = t.getBoundingClientRect(), r2 = a.getBoundingClientRect();
      return r1.right > r2.left + 1 && r1.bottom > r2.top && r1.top < r2.bottom;
    }).length;
    const 두줄이름 = cs.filter(c => { const t = c.querySelector(S.t);
      if (!t) return false;
      /* 이름 글자만 — 딱지와 개수는 뺍니다 */
      const first = [...t.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join('');
      return first && t.getBoundingClientRect().width < 10; }).length;
    /* 🎨 판 X1143 — 색이 <b>읽히는가</b>. WCAG 대비(진한 글 : 그 카드 바탕)를 잽니다. */
    const rgb = v => (String(v).match(/\d+(\.\d+)?/g) || [0, 0, 0]).slice(0, 3).map(Number);
    const lum = c => { const a = c.map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); });
      return .2126 * a[0] + .7152 * a[1] + .0722 * a[2]; };
    const ratio = (f, b) => { const L1 = lum(rgb(f)), L2 = lum(rgb(b));
      return Math.round(((Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05)) * 100) / 100; };
    const 색 = cs.map(c => { const g = c.getAttribute('data-g') || '', st = getComputedStyle(c);
      const b = c.querySelector(S.cnt), ch = c.querySelector(S.chip);
      const bg = st.backgroundColor;
      return { g, bg,
        deep: b ? getComputedStyle(b).color : '',
        개수대비: b ? ratio(getComputedStyle(b).color, bg) : 0,
        딱지대비: ch ? ratio(getComputedStyle(ch).color, getComputedStyle(ch).backgroundColor) : 0,
        이름대비: ratio(getComputedStyle(c.querySelector(S.t)).color, bg) };
    });
    const one = cs[0];
    return { n: cs.length,
      키: one ? Math.round(one.getBoundingClientRect().height) : 0,
      그림글자: px(one && one.querySelector(S.e)),
      동그라미: one && one.querySelector(S.e) ? Math.round(one.querySelector(S.e).getBoundingClientRect().width) : 0,
      이름: px(one && one.querySelector(S.t)),
      딱지글씨: Math.min.apply(null, [...document.querySelectorAll(S.chip)].map(e => px(e)).concat([99])),
      개수글씨: px(one && one.querySelector(S.cnt)),
      딱지: cs.map(c => [...c.querySelectorAll(S.chip)].map(e => tx(e))),
      겹침, 두줄이름, 색,
      줄별키: Object.keys(rows).map(k => rows[k]) };
  }, SEL);

  /* ── PC 1280 ── */
  let { c, pg } = await open(1280, 900);
  const H = await heads(pg);
  const big = await spread(pg); await pg.waitForTimeout(1800);
  const P = await look(pg);
  ok('① 묶음이 여섯 선다 (「언제 쓰나」)', H.n === 6, H.n + '개 — ' + H.글.join(' | '));
  ok('① 묶음 머리글의 수를 더하면 세우는 칸 수와 맞는다 (빠진 칸 없음)', H.적힌수 >= 120 && H.적힌수 <= 140, '적힌 수 합 ' + H.적힌수 + '칸');
  ok('② PC 1280 은 여러 칸으로 선다', P.칸 >= 2, '칸 ' + P.칸 + '개 · 줄 ' + P.줄 + '개 (가장 큰 묶음 ' + big + '개)');
  ok('③ <b>이름이 한 글자도 안 잘린다</b> (PC)', P.잘림 === 0, '잘린 이름 ' + P.잘림 + '개');
  ok('④ 글씨가 15px 아래로 안 내려간다 (PC)', P.작은글씨 === 0, '15px 아래 ' + P.작은글씨 + '개');
  ok('⑥ ☆ 가 줄마다 있다', P.별 === P.줄 && P.줄 > 0, '☆ ' + P.별 + '개 / 줄 ' + P.줄 + '개');
  ok('⑦ 찾기 칸이 선다', P.찾기칸);
  /* ── 판 X1142 · 큰 카드 (PC) ── */
  const CD = await pg.evaluate(() => { const t = document.querySelector('.tlp-c.on .tlp-head'); if (t) t.click(); return 1; })
    .then(() => pg.waitForTimeout(1600)).then(() => cards(pg));
  ok('⑨ 묶음 카드가 <b>크다</b> — 그림글자 24px↑ · 동그라미 40px↑ · 이름 18px↑', 
    CD.그림글자 >= 24 && CD.동그라미 >= 40 && CD.이름 >= 18,
    '키 ' + CD.키 + 'px · 그림글자 ' + CD.그림글자 + 'px · 동그라미 ' + CD.동그라미 + 'px · 이름 ' + CD.이름 + 'px');
  ok('⑨ 소제목 딱지와 개수도 15px 바닥 위', CD.딱지글씨 >= 15 && CD.개수글씨 >= 15,
    '딱지 ' + CD.딱지글씨 + 'px · 개수 ' + CD.개수글씨 + 'px');
  /* ⑩ ★ <b>지어내지도, 뭉치지도 않는가</b> — 묶음 설명(NAV_WHEN_G 의 s)을 가운뎃점으로 나눈
       그 수·그 글자와 딱지를 <b>하나씩 견줍니다</b> (1번). 한 덩어리로 뭉쳐 세우면 여기서 웁니다. */
  const SRC = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
  let 바란딱지 = null;
  try {
    const i = SRC.indexOf('var NAV_WHEN_G');
    let j = SRC.indexOf('[', i), d = 0, k = j, q = null;
    for (; k < SRC.length; k++) { const ch = SRC[k];
      if (q) { if (ch === '\\') { k++; continue; } if (ch === q) q = null; continue; }
      if (ch === "'" || ch === '"') { q = ch; continue; }
      if (ch === '/' && SRC[k + 1] === '*') { k = SRC.indexOf('*/', k) + 1; continue; }
      if (ch === '[') d++; else if (ch === ']') { d--; if (!d) { k++; break; } } }
    바란딱지 = new Function('return (' + SRC.slice(j, k) + ')')()
      .map(g => String(g.s).split('\u00B7').map(x => x.trim()).filter(Boolean));
  } catch (e) { 바란딱지 = null; }
  ok('⑩ 묶음 설명(NAV_WHEN_G)을 읽었다', !!바란딱지 && 바란딱지.length === 6, 바란딱지 ? 바란딱지.length + '묶음' : '못 읽음');
  ok('⑩ <b>소제목 딱지가 설명 그대로다</b> — 지어내지도, 뭉치지도 않았다',
    !!바란딱지 && CD.딱지.length === 바란딱지.length &&
      CD.딱지.every((a, i) => a.length === 바란딱지[i].length && a.every((t, j) => t === 바란딱지[i][j])),
    '세운 것 ' + CD.딱지.map(a => a.join('/')).join(' | ') +
    '  ↔  바란 것 ' + (바란딱지 ? 바란딱지.map(a => a.join('/')).join(' | ') : '-'));
  ok('⑪ 이름과 ▼ 가 안 겹친다 (PC)', CD.겹침 === 0, '겹친 카드 ' + CD.겹침 + '개');
  /* ── 판 X1143 · 묶음마다 제 색 (사장님 말씀 2026-12-23 「칸의 색상과 디자인을 다시 짜봐」) ── */
  ok('⑬ 묶음마다 <b>제 이름표</b>가 붙는다 (색을 고르는 걸개)', CD.색.every(x => x.g),
    CD.색.map(x => x.g || '(없음)').join(' '));
  ok('⑬ 여섯이 <b>저마다 다른 색</b>이다 (한 벌로 뭉치지 않았다)',
    new Set(CD.색.map(x => x.deep)).size === CD.색.length,
    CD.색.map(x => x.g + ':' + x.deep).join(' '));
  /* ★ 예쁜 것보다 <b>읽히는 것</b>이 먼저입니다 — 15px 글씨라 4.5:1 을 바닥으로 둡니다. */
  ok('⑬ 이름 · 개수 · 딱지가 바탕에서 <b>읽힌다</b> (대비 4.5:1 위)',
    CD.색.every(x => x.이름대비 >= 4.5 && x.개수대비 >= 4.5 && x.딱지대비 >= 4.5),
    CD.색.map(x => x.g + ' 이름' + x.이름대비 + '/개수' + x.개수대비 + '/딱지' + x.딱지대비).join(' · '));
  ok('⑪ 한 줄에 선 카드는 키가 같다', CD.줄별키.every(r => Math.max.apply(null, r) - Math.min.apply(null, r) <= 2),
    CD.줄별키.map(r => r.join('·')).join(' | '));
  /* ⚠ 위에서 묶음을 <b>닫고</b> 쟀으므로 다시 폅니다 — 안 그러면 아래 ⑥ 이 빈손이 됩니다 */
  await spread(pg); await pg.waitForTimeout(1800);
  const pcScroll = P.스크롤;
  /* ⑥ 줄을 누르면 그 화면이 열리나 */
  const went = await pg.evaluate(S => {
    const r = document.querySelector(S.body + ' ' + S.row);
    const m = /go\('([^']+)'/.exec((r && r.getAttribute('onclick')) || '');
    if (!r || !m) return null;
    r.click(); return m[1];
  }, SEL);
  await pg.waitForTimeout(2200);
  const nowTab = await pg.evaluate(() => (typeof currentTab === 'function') ? currentTab() : '');
  ok('⑥ 줄을 누르면 그 화면으로 간다', !!went && nowTab === went, '「' + went + '」 → 지금 「' + nowTab + '」');
  /* ⑦ 찾기 칸에 쳐 넣으면 걸러지나 */
  await pg.evaluate(() => window.go('tools')); await pg.waitForTimeout(2200);
  const F = await pg.evaluate(async S => {
    const q = document.querySelector(S.q); if (!q) return { 없음: 1 };
    const before = document.querySelectorAll(S.head).length;
    q.value = '계산기'; q.dispatchEvent(new Event('input', { bubbles: true }));
    await new Promise(r => setTimeout(r, 1400));
    const after = document.querySelectorAll(S.head).length;
    const rows = [...document.querySelectorAll(S.row)].map(r => (r.innerText || '').replace(/\s+/g, ' ').trim());
    return { before, after, 줄: rows.length, 맞는줄: rows.filter(t => /계산기/.test(t)).length };
  }, SEL);
  ok('⑦ 찾기 칸에 「계산기」 를 치면 걸러진다', !F.없음 && F.줄 > 0 && F.맞는줄 === F.줄 && F.after <= F.before,
    F.없음 ? '찾기 칸 없음' : ('묶음 ' + F.before + '→' + F.after + ' · 줄 ' + F.줄 + '개 모두 「계산기」 ' + (F.맞는줄 === F.줄)));
  await c.close();

  /* ── 폰 390 ── */
  ({ c, pg } = await open(390, 844));
  await spread(pg); await pg.waitForTimeout(1800);
  const M = await look(pg);
  ok('② 폰 390 은 <b>한 칸</b> (두 칸이면 긴 이름이 잘립니다)', M.칸 === 1, '칸 ' + M.칸 + '개');
  ok('③ <b>이름이 한 글자도 안 잘린다</b> (폰)', M.잘림 === 0, '잘린 이름 ' + M.잘림 + '개');
  ok('④ 글씨가 15px 아래로 안 내려간다 (폰)', M.작은글씨 === 0, '15px 아래 ' + M.작은글씨 + '개');
  ok('⑤ PC 가 폰보다 <b>덜 구른다</b> (옆으로 편 보람)', pcScroll < M.스크롤 * 0.75,
    'PC ' + pcScroll + 'px · 폰 ' + M.스크롤 + 'px (PC 가 ' + Math.round(100 - pcScroll / M.스크롤 * 100) + '% 짧음)');
  ok('⑤ 폰에서도 줄 수는 같다 (덜 세우지 않았습니다)', M.줄 === P.줄, '폰 ' + M.줄 + '개 · PC ' + P.줄 + '개');
  /* ── 판 X1142 · 큰 카드 (폰) ── */
  const CM = await pg.evaluate(() => { const t = document.querySelector('.tlp-c.on .tlp-head'); if (t) t.click(); return 1; })
    .then(() => pg.waitForTimeout(1600)).then(() => cards(pg));
  ok('⑫ 폰은 묶음 카드가 <b>한 칸</b> (두 칸이면 이름이 쪼개집니다)',
    CM.줄별키.length === CM.n, '줄 ' + CM.줄별키.length + '개 / 카드 ' + CM.n + '개');
  ok('⑫ 폰에서도 이름과 ▼ 가 안 겹친다', CM.겹침 === 0, '겹친 카드 ' + CM.겹침 + '개');
  /* ⚠ <b>키로 재지 않습니다.</b> 손대기 전 줄도 93px 였는데 그림글자 19px · 이름 15px ·
       소제목 13px 이라 작아 보였습니다 — 카드를 크게 만드는 것은 키가 아니라 <b>글씨와 동그라미</b>입니다.
       게다가 폰에서 키를 늘리면 check-toolfold(접으면 1,100px 안 · 판 X181)와 바로 부딪힙니다.
       처음에 100px↑ 로 적었다가 그 둘이 부딪혀 알았습니다 (8번 — 꼴이 아니라 뜻으로 재기). */
  ok('⑫ 폰 카드도 <b>크다</b> — 그림글자 24px↑ · 동그라미 40px↑ · 이름 18px↑ · 딱지 15px↑',
    CM.그림글자 >= 24 && CM.동그라미 >= 40 && CM.이름 >= 18 && CM.딱지글씨 >= 15,
    '그림글자 ' + CM.그림글자 + 'px · 동그라미 ' + CM.동그라미 + 'px · 이름 ' + CM.이름 + 'px · 딱지 ' + CM.딱지글씨 + 'px');
  ok('⑫ 그래도 <b>접으면 한 화면 남짓</b> — check-toolfold 의 1,100px 예산을 안 넘긴다 (판 X181)',
    CM.키 * CM.n <= 700, '카드 ' + CM.n + '장 × ' + CM.키 + 'px = ' + (CM.키 * CM.n) + 'px');
  await c.close();

  ok('⑧ 콘솔 에러 0건', errs.length === 0, errs.slice(0, 2).join(' | '));
  await b.close(); srv.close();
  const bad = out.filter(x => !x.p);
  out.forEach(x => console.log((x.p ? '  ✓ ' : '  ✗ ') + x.n + (x.p ? '' : ' ← ' + x.i)));
  console.log(bad.length ? '\n✗ ' + bad.length + '건 어긋남' : '\n✓ ' + out.length + '가지 — 숨기지 않고 간추려집니다');
  process.exit(bad.length ? 1 : 0);
})();
