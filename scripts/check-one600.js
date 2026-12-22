#!/usr/bin/env node
/* =====================================================================
 * check-one600.js — 판 X1124 · 600클럽을 <b>한 칸으로만 굴리는가</b>
 *
 * 사장님 말씀 (2026-12-22) 「600클럽은 <b>한 칸으로 굴려야 되는데 너무 겹쳐</b>」.
 *
 * 그날 재어 보니 같은 8분이 홈 · 🏆 600클럽 · 🙋 비서 <b>세 칸</b>에 섰고,
 * 「했어요」 를 누르는 자리가 600클럽 화면(8개)과 비서 두 군데였습니다.
 * <b>굴리는 칸이 둘</b>이면 어느 쪽이 오늘인지 알 수 없습니다 (5번).
 *
 * ★ <b>무엇을 지키는가</b> — 「어떻게 생겼는가」 가 아닙니다 (8번).
 *   ① 「했어요」 를 누르는 자리가 <b>한 화면에 한 묶음</b>뿐인가
 *   ② 「N / 30P」 가 <b>한 화면에 한 번</b>만 적히는가
 *   ③ 세 화면의 그 수가 <b>같은가</b>
 *   ④ 600클럽 화면에서도 <b>따라만 가면 넘어가는가</b>
 *
 * ⚠ 클래스 이름 · 함수 이름을 걸개로 삼지 않습니다. 걸개는 아래 SEL 한 곳.
 * ===================================================================== */
'use strict';
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');

/* 걸개는 여기 한 곳 (8번) */
const SEL = { page: '#c6pg', follow: '#bsFollow6', start: '[data-bs=start]', yes: '[data-bs=yes]' };
const SCORE = /(\d+)\s*\/\s*30P/g;

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml' };
const GS = fs.readFileSync(path.join(__dirname, 'check-gone.js'), 'utf8');
const g0 = GS.indexOf('const NM = ['), g1 = GS.indexOf('\n};\n', GS.indexOf('const SEED = ('));
const { NM, DB, SEED } = new Function(GS.slice(g0, g1 + 3) + '\nreturn { NM, DB, SEED };')();

const out = [];
const ok = (name, pass, info) => out.push({ name, pass: !!pass, info: info == null ? '' : String(info) });

(async () => {
  const srv = http.createServer((q, s) => {
    const u = decodeURIComponent(q.url.split('?')[0]);
    const f = path.join(ROOT, u === '/' ? 'index.html' : u);
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { s.writeHead(404); return s.end(); }
    s.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(s);
  }).listen(0);
  const port = srv.address().port, b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 1440, height: 1100 }, deviceScaleFactor: 1 });
  await c.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
  const pg = await c.newPage();
  await pg.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForFunction(() => typeof window.OS !== 'undefined' && typeof window.go === 'function', { timeout: 180000 });
  await pg.waitForTimeout(2600);
  await pg.evaluate(SEED, { NM, DB }); await pg.waitForTimeout(1200);
  await pg.evaluate(() => { (AR.db || []).forEach((r, i) => { r.client_id = 'c' + (i + 1); }); try { hmStepsFresh(); HOME_V2.paint(); osGuideClose(); } catch (e) { } });
  await pg.waitForTimeout(2000);

  /* 화면 하나를 열고 <b>눈에 보이는 것만</b> 셉니다 */
  const look = async (tab) => {
    await pg.evaluate(t => { try { go(t); } catch (e) { } }, tab);
    await pg.waitForTimeout(3200);
    return await pg.evaluate((S) => {
      const T = document.body.innerText || '';
      const vis = [...document.querySelectorAll('button,a,[role=button]')].filter(e => e.offsetParent);
      const did = vis.filter(e => /^했어요/.test((e.innerText || '').trim()));
      const fol = document.querySelector(S.follow);
      return {
        did: did.length,
        didOut: did.filter(e => !(fol && fol.contains(e))).length,   /* 따라가기 <b>밖</b>의 「했어요」 */
        score: (T.match(/(\d+)\s*\/\s*30P/g) || []),
        p: (() => { const m = /(\d+)\s*\/\s*30P/.exec(T); return m ? +m[1] : null; })()
      };
    }, SEL);
  };

  const H = await look('home'), C = await look('c600'), A = await look('assistant');

  /* ① 「했어요」 를 누르는 자리 */
  ok('1a 홈(오늘)에 「했어요」 가 따로 없다', H.didOut === 0, '따라가기 밖 ' + H.didOut + '개');
  ok('1b 🏆 600클럽 화면에 「했어요」 가 따로 없다 — 따라가기 한 곳뿐', C.didOut === 0, '따라가기 밖 ' + C.didOut + '개');
  ok('1c 🙋 비서 화면도 같다', A.didOut === 0, '따라가기 밖 ' + A.didOut + '개');

  /* ② 「N / 30P」 는 한 화면에 한 번 */
  ok('2a 홈 — 「N / 30P」 한 번', H.score.length === 1, H.score.join(' · ') || '0번');
  ok('2b 600클럽 — 「N / 30P」 한 번', C.score.length === 1, C.score.join(' · ') || '0번');
  ok('2c 비서 — 「N / 30P」 한 번', A.score.length === 1, A.score.join(' · ') || '0번');

  /* ③ 세 화면이 같은 수 */
  ok('3  세 화면의 오늘 점수가 같다', H.p !== null && H.p === C.p && C.p === A.p, '홈 ' + H.p + ' · 600클럽 ' + C.p + ' · 비서 ' + A.p);

  /* ④ 600클럽 화면에서도 따라만 가면 넘어간다 */
  await pg.evaluate(t => { try { go(t); } catch (e) { } }, 'c600');
  await pg.waitForTimeout(3200);
  const rolled = await pg.evaluate(async (S) => {
    const sleep = m => new Promise(r => setTimeout(r, m));
    /* ⚠ 누를 때마다 화면이 다시 그려지므로 <b>매번 다시 찾습니다</b> — 쥐고 있으면 낡습니다 */
    const fol = () => document.querySelector(S.follow);
    const find = (q) => { const f = fol(); return f ? f.querySelector(q) : null; };
    if (!fol()) return { why: '따라가기 칸이 없음' };
    for (let i = 0; i < 6 && find(S.start); i++) { find(S.start).click(); await sleep(900); }
    let y = null;
    for (let i = 0; i < 8 && !(y = find(S.yes)); i++) await sleep(700);
    if (!y) return { why: '「했어요」 단추가 안 섬 · 칸 글 ' + ((fol() || {}).innerText || '').replace(/\s+/g, ' ').slice(0, 90) };
    const before = (document.body.innerText.match(/(\d+)\s*\/\s*30P/) || [])[1];
    const card0 = (fol().innerText || '').slice(0, 160);
    y.click(); await sleep(2200);
    const after = (document.body.innerText.match(/(\d+)\s*\/\s*30P/) || [])[1];
    const card1 = ((document.querySelector(S.follow) || {}).innerText || '').slice(0, 160);
    return { before: +before, after: +after, moved: card0 !== card1, dup: (document.body.innerText.match(/(\d+)\s*\/\s*30P/g) || []).length };
  }, SEL);
  ok('4a 600클럽에서 「했어요」 를 누르면 점수가 오른다', rolled.after > rolled.before, rolled.why || (rolled.before + ' → ' + rolled.after));
  ok('4b 누르면 다음 장으로 넘어간다', !!rolled.moved, rolled.why || '');
  ok('4c 누른 뒤에도 「N / 30P」 는 한 번', rolled.dup === 1, rolled.why || (rolled.dup + '번'));

  await b.close(); srv.close();

  const bad = out.filter(x => !x.pass);
  out.forEach(x => console.log((x.pass ? '  ✓ ' : '  ✗ ') + x.name + (x.pass ? '' : ' ← ' + x.info)));
  console.log(bad.length ? '\n✗ ' + bad.length + '건 어긋남 — 600클럽을 굴리는 칸이 둘로 갈렸습니다' : '\n✓ ' + out.length + '가지 — 600클럽은 한 칸으로만 굴러갑니다');
  process.exit(bad.length ? 1 : 0);
})();
