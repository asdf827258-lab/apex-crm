#!/usr/bin/env node
/* =====================================================================
 * check-jvbflow.js — 판 X1137 · 🤖 <b>자비스 말풍선이 아무것도 안 덮는가</b>
 *
 * 사장님 말씀 (2026-12-23) 「숨기지 말고 <b>직관적으로 볼 수 있는지</b> 다시 한번
 *   체크해 봐 — 내가 봐도 지금 사용하기 어려워서」.
 *
 * 재어 보니 말풍선이 <b>떠 있어서</b>(position:fixed · bottom 126px) 폰에서
 * 단계별 숫자 칸을 통째로 덮고 있었습니다 — TA·AP·PC 세 수가 안 보였습니다.
 * 맨 아래만 비우던 --jvb-h 로는 <b>가운데를 보고 있을 때</b>를 못 막습니다.
 *
 * ★ <b>무엇을 지키는가</b> (8번 — 클래스·CSS 글자가 아니라 눈에 보이는 결과)
 *   ① 말풍선이 선다 (없애는 것이 아닙니다 — 자리를 옮겼을 뿐)
 *   ② <b>덮은 것이 0개다</b> — 폰 390 · PC 1440 둘 다, 픽셀로 겹침을 잽니다
 *   ③ 첫 화면 안에 있다 — 내려야 보이면 옮긴 뜻이 없습니다
 *   ④ 단계별 다섯 수(TA·AP·PC·증권전달·CS)가 폰 첫 화면에서 <b>다 보인다</b>
 *   ⑤ ✕ 로 닫으면 사라지고, 다시 그려도 안 뜬다 (예전 그대로)
 *   ⑥ 콘솔 에러 0건
 * ===================================================================== */
'use strict';
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml' };
const GS = fs.readFileSync(path.join(__dirname, 'check-gone.js'), 'utf8');
const g0 = GS.indexOf('const NM = ['), g1 = GS.indexOf('\n};\n', GS.indexOf('const SEED = ('));
const { NM, DB, SEED } = new Function(GS.slice(g0, g1 + 3) + '\nreturn { NM, DB, SEED };')();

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

    const R = await pg.evaluate(() => {
      const jv = document.getElementById('hv2Jvb');
      if (!jv) return { no: 1 };
      const r = jv.getBoundingClientRect();
      /* 겹침은 <b>픽셀로</b> 잽니다 — 말풍선 네모와 겹치는 누를 것이 몇 개인가.
         ★ 말풍선 제 식구(안의 🤖 · 열기 · ✕)는 뺍니다. */
      const over = [...document.querySelectorAll('#hv2 button,#hv2 a,#hv2 [onclick]')].filter(e => {
        if (jv.contains(e) || !e.offsetParent) return false;
        const q = e.getBoundingClientRect();
        if (q.width < 3 || q.height < 3) return false;
        return Math.min(q.bottom, r.bottom) - Math.max(q.top, r.top) > 3
            && Math.min(q.right, r.right) - Math.max(q.left, r.left) > 3;
      });
      /* 단계별 다섯 수가 첫 화면에 다 보이나 */
      const tx = e => (e.innerText || '').replace(/\s+/g, ' ').trim();
      const stg = ['TA', 'AP', 'PC', '증권전달', 'CS'].map(k => {
        const e = [...document.querySelectorAll('#hv2 button,#hv2 a,#hv2 [onclick]')]
          .filter(x => x.offsetParent).find(x => new RegExp('(^|[^A-Za-z])' + k + '([^A-Za-z]|$)').test(tx(x)) && /\d/.test(tx(x)));
        if (!e) return { k, seen: false };
        const q = e.getBoundingClientRect();
        return { k, seen: q.top >= 0 && q.top < window.innerHeight - 20 };
      });
      return { pos: getComputedStyle(jv).position, top: Math.round(r.top), h: Math.round(r.height),
        over: over.length, names: over.slice(0, 3).map(tx).map(t => t.slice(0, 18)),
        vh: window.innerHeight, stg };
    });
    return { tag, pg, c, R };
  };

  const P = await look(390, 844, '폰');
  const D = await look(1440, 1000, 'PC');

  [P, D].forEach(({ tag, R }) => {
    ok(tag + ' ① 말풍선이 선다 (없앤 것이 아니라 옮긴 것)', !R.no && R.h > 20, R.no ? '없음' : R.h + 'px');
    ok(tag + ' ② <b>덮은 것 0개</b>', !R.no && R.over === 0, R.no ? '' : R.over + '개 ' + (R.names || []).join(' / '));
    ok(tag + ' ③ 첫 화면 안에 있다', !R.no && R.top >= 0 && R.top < R.vh, R.no ? '' : R.top + 'px / 화면 ' + R.vh);
  });
  const bad5 = (P.R.stg || []).filter(x => !x.seen).map(x => x.k);
  ok('④ 폰 첫 화면에서 단계별 다섯 수가 다 보인다', bad5.length === 0, bad5.length ? '안 보임: ' + bad5.join(' · ') : '');

  /* ⑤ ✕ 로 닫으면 사라지고 다시 그려도 안 뜬다 */
  const X = await P.pg.evaluate(async () => {
    const sleep = m => new Promise(r => setTimeout(r, m));
    const x = document.querySelector('#hv2Jvb .jvb-x'); if (!x) return { no: 1 };
    x.click(); await sleep(600);
    const gone1 = !document.getElementById('hv2Jvb');
    try { HOME_V2.paint(); } catch (e) { } await sleep(900);
    return { gone1, gone2: !document.getElementById('hv2Jvb') };
  });
  ok('⑤ ✕ 로 닫으면 사라지고 다시 그려도 안 뜬다', !X.no && X.gone1 && X.gone2, JSON.stringify(X));
  ok('⑥ 콘솔 에러 0건', errs.length === 0, errs.slice(0, 2).join(' | '));

  await P.c.close(); await D.c.close(); await b.close(); srv.close();
  const bad = out.filter(x => !x.p);
  out.forEach(x => console.log((x.p ? '  ✓ ' : '  ✗ ') + x.n + (x.p ? '' : ' ← ' + x.i)));
  console.log(bad.length ? '\n✗ ' + bad.length + '건 어긋남 — 말풍선이 무언가를 덮고 있습니다'
                         : '\n✓ ' + out.length + '가지 — 말풍선이 아무것도 안 덮습니다');
  process.exit(bad.length ? 1 : 0);
})();
