#!/usr/bin/env node
/* =====================================================================
 * check-tilerow.js — 판 X1138 · 🔢 <b>숫자 타일 두 줄이 세로로 맞나</b>
 *
 * 사장님 말씀 (2026-12-23) 「숫자 타일 정리」.
 *
 * 📋 단계별은 <b>두 줄</b>입니다 — 윗줄 「지금 이 단계에 계신 분」 · 아랫줄 「📊 N월 한 일」.
 * 사장님 말씀 (2026-12-22) 「총 현재현황 / 이번달현황 <b>그냥 분리해</b>」 라 갈라 세웠고,
 * 두 줄이 <b>같은 차례</b>(TA·AP·PC·증권전달·CS)로 서는 것이 그 갈라 세움의 전부입니다.
 * 차례가 같아도 <b>세로로 어긋나면</b> 무엇이 무엇의 이번 달인지 알 수 없습니다.
 *
 * 실제로 어긋나 있었습니다 — 판 X1039 가 줄머리(「오늘」 「12월」)를 두려고 잡아 둔
 * <b>40px 칸을 짓는 자리가 없어</b>, 다섯 칸이 여섯 칸 자리에 밀려 들어가 맨 앞 칸(TA)만
 * 40px 로 찌그러졌습니다. 판 X1103 이 윗줄만 고치고 아랫줄을 안 고쳐, 폰에서 맨 끝 칸이
 * <b>50px</b> 엇갈렸습니다. 자 다섯(stmsplit · stmis · todayflow · pcboard · phonefit)이
 * 모두 초록이었습니다 — <b>아무도 줄이 맞는지 안 봤습니다</b> (8번).
 *
 * ★ <b>무엇을 지키는가</b> — 클래스 이름이 아니라 <b>픽셀</b>로 잽니다
 *   ① 두 줄이 다 선다 (다섯 칸씩) — 합치지 않았다 (사장님 「그냥 분리해」)
 *   ② <b>칸이 세로로 맞는다</b> — 같은 차례 칸의 한가운데가 6px 안
 *   ③ <b>한 줄 안에서 칸 너비가 고르다</b> — 제일 좁은 칸이 제일 넓은 칸의 85% 이상
 *      (찌그러진 40px 칸을 잡는 자리입니다)
 *   ④ 윗줄은 <b>칸마다 수가 같은 높이</b>에 선다 — 이름이 두 줄인 칸(📜 증권전달)만
 *      수가 내려가 있었습니다
 *   ⑤ 칸이 서로 겹치지 않는다
 *   ⑥ <b>수와 단위가 한 줄</b>에 선다 — 「3」 과 「명」 이 두 줄이면 칸마다 한 줄씩 길어집니다
 *   ⑦ 콘솔 에러 0건
 * ===================================================================== */
'use strict';
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml' };
const GS = fs.readFileSync(path.join(__dirname, 'check-gone.js'), 'utf8');
const g0 = GS.indexOf('const NM = ['), g1 = GS.indexOf('\n};\n', GS.indexOf('const SEED = ('));
const { NM, DB, SEED } = new Function(GS.slice(g0, g1 + 3) + '\nreturn { NM, DB, SEED };')();

/* 걸개는 여기 한 곳입니다 (8번) */
const SEL = { up: '#hv2 .stm .stm-r.stm1', dn: '#hv2 .stm .act-r.act5' };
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

  const look = async (w, h, tag) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await c.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
    const pg = await c.newPage();
    pg.on('pageerror', e => errs.push(tag + ': ' + String(e).slice(0, 80)));
    await pg.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForFunction(() => typeof window.go === 'function', { timeout: 180000 });
    await pg.waitForTimeout(2600);
    await pg.evaluate(SEED, { NM, DB }); await pg.waitForTimeout(1400);
    try { await pg.evaluate(() => osGuideClose && osGuideClose()); } catch (e) { }
    await pg.evaluate(() => go('home')); await pg.waitForTimeout(2400);
    const R = await pg.evaluate(S => {
      const grab = sel => {
        const r = document.querySelector(sel); if (!r) return null;
        return [...r.children].filter(e => e.offsetParent).map(e => {
          const q = e.getBoundingClientRect();
          /* 수가 어디에 섰나 — 칸 안의 큰 수(b) 한가운데 */
          const nb = e.querySelector('b'), nq = nb && nb.getBoundingClientRect();
          /* 수의 단위(「명」)가 수와 <b>같은 줄</b>에 섰나 — 제 줄을 차지하면 칸마다 한 줄씩 길어집니다 */
          const un = nb && nb.querySelector('i'), uq = un && un.getBoundingClientRect();
          return { x: q.left, w: q.width, cx: q.left + q.width / 2, r: q.right,
            ny: nq ? Math.round(nq.top + nq.height / 2) : null,
            ud: (uq && nq) ? Math.round(uq.top - nq.top) : null,
            t: (e.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 10) };
        });
      };
      return { up: grab(S.up), dn: grab(S.dn) };
    }, SEL);
    await c.close();
    return { tag, R };
  };

  for (const [w, h, tag] of [[390, 844, '폰'], [1440, 1000, 'PC']]) {
    const { R } = await look(w, h, tag);
    const U = R.up, D = R.dn;
    ok(tag + ' ① 두 줄이 다섯 칸씩 선다 (합치지 않았다)',
      U && D && U.length === 5 && D.length === 5,
      (U ? U.length : '없음') + ' / ' + (D ? D.length : '없음'));
    if (!U || !D || U.length !== 5 || D.length !== 5) continue;

    const off = U.map((u, i) => Math.abs(u.cx - D[i].cx));
    const worst = Math.max.apply(null, off);
    ok(tag + ' ② <b>칸이 세로로 맞는다</b> (한가운데 6px 안)', worst <= 6,
      '제일 어긋난 칸 ' + Math.round(worst) + 'px — ' + U.map((u, i) => u.t.split(' ')[0] + Math.round(u.cx - D[i].cx)).join(' '));

    [['윗줄', U], ['아랫줄', D]].forEach(([nm, A]) => {
      const mn = Math.min.apply(null, A.map(e => e.w)), mx = Math.max.apply(null, A.map(e => e.w));
      ok(tag + ' ③ ' + nm + ' 칸 너비가 고르다 (좁은 칸 ≥ 넓은 칸의 85%)', mn >= mx * 0.85,
        '제일 좁은 ' + Math.round(mn) + 'px / 제일 넓은 ' + Math.round(mx) + 'px — ' + A.map(e => Math.round(e.w)).join(' '));
    });

    const ys = U.map(e => e.ny).filter(y => y != null);
    const yd = ys.length === 5 ? Math.max.apply(null, ys) - Math.min.apply(null, ys) : 999;
    ok(tag + ' ④ 윗줄은 칸마다 <b>수가 같은 높이</b>에 선다 (4px 안)', yd <= 4,
      '제일 벌어진 것 ' + yd + 'px — ' + U.map(e => e.t.split(' ')[0] + '@' + e.ny).join(' '));

    const lap = [].concat(
      U.slice(0, 4).filter((u, i) => u.r > U[i + 1].x + 0.6),
      D.slice(0, 4).filter((d, i) => d.r > D[i + 1].x + 0.6));
    ok(tag + ' ⑤ 칸이 서로 겹치지 않는다', lap.length === 0, lap.length + '곳');

    /* ⑥ 「3」 과 「명」 은 <b>한 줄</b>입니다. 제 줄을 차지하고 있어 칸마다 한 줄씩 길었고,
       그만큼 아랫줄(📊 N월 한 일)이 첫 화면 밖으로 더 밀려났습니다.
       ★ 키를 숫자로 못 박지 않습니다 — 글이 늘면 키는 늘어도 됩니다 (8번).
         여기서 보는 것은 <b>수와 그 단위가 떨어져 있지 않은가</b> 하나입니다. */
    const uds = U.map(e => e.ud).filter(d => d != null);
    ok(tag + ' ⑥ 수와 단위(「명」)가 한 줄에 선다', uds.length === 5 && Math.max.apply(null, uds) < 12,
      uds.length === 5 ? '제일 벌어진 것 ' + Math.max.apply(null, uds) + 'px' : '단위를 못 찾음 ' + uds.length + '/5');
  }
  ok('⑦ 콘솔 에러 0건', errs.length === 0, errs.slice(0, 2).join(' | '));

  await b.close(); srv.close();
  const bad = out.filter(x => !x.p);
  out.forEach(x => console.log((x.p ? '  ✓ ' : '  ✗ ') + x.n + (x.p ? '' : ' ← ' + x.i)));
  console.log(bad.length ? '\n✗ ' + bad.length + '건 어긋남 — 숫자 타일 두 줄이 안 맞습니다'
                         : '\n✓ ' + out.length + '가지 — 숫자 타일 두 줄이 세로로 맞습니다');
  process.exit(bad.length ? 1 : 0);
})();
