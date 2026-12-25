/* 🤖 말풍선 = 🧭 따라하기 띠 — 「지금 할 일」 을 한 곳에서만 센다 (판 X1190)
   사장님 말씀 (2026-12-24) 「자 또 돌려봐 안되는거 있는지 더 쉽게 사용할 아이디어 없는지」.
   돌려 보니 작업대 맨 위 말풍선은 예전 네 걸음(① 고객 ② 지금 보험 ③ 바꿀 것 ④ 보여주기)으로 따로 세어,
   띠는 「1 지금 보험 넣기」 인데 말풍선은 「① 고객 칸에 나이부터」, 끝에는 띠 「5」 · 말풍선 「④ 보여주기」 였습니다 (5번).

   [1] 빈 화면 · 지금 보험만 · 해지 1건 · 새 보험까지 · 다섯 걸음 끝 — 다섯 상태마다 말풍선의 걸음 번호(①~⑤)가 띠의 지금 걸음과 같다
   [2] 말풍선이 띠의 걸음 이름을 그대로 말한다 (따로 지은 말이 아니다)
   [3] 예전 네 걸음 화면(작업대 밖 · BA_UI=pro)은 예전 말 그대로 — 이 판이 거기까지 바꾸지 않았다
   ⚠ 되돌림 — bmSay 첫 줄 `var w=bmSayWork(); if(w)return w;` 를 빼면 [1] [2] 가 웁니다 (8번).                 */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const MT = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webmanifest': 'application/json' };
const srv = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (p.indexOf(ROOT) !== 0) { s.writeHead(403); s.end(''); return; }
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; } s.writeHead(200, { 'Content-Type': MT[path.extname(p)] || 'application/octet-stream' }); s.end(d); });
});
let bad = 0;
const is = (c, t) => { console.log((c ? '  ✓ ' : '  ✗ ') + t); if (!c) bad++; };
const NO = ['', '①', '②', '③', '④', '⑤'];

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const BASE = 'http://127.0.0.1:' + srv.address().port;
  const br = await chromium.launch();
  const ctx = await br.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.route('**://**', r => (r.request().url().indexOf('127.0.0.1') >= 0 ? r.continue() : r.abort()));
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('dialog', d => d.accept());
  await pg.goto(BASE + '/app/ba.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForFunction(() => typeof doSample === 'function' && typeof bwkFlow === 'function', null, { timeout: 60000 });
  await pg.evaluate(() => { localStorage.clear(); S = load(); save(); render(); }); await pg.waitForTimeout(600);
  const look = () => pg.evaluate(() => {
    const F = bwkFlow(), x = F.st[F.cur - 1];
    return { cur: F.cur, t: x ? x.t : '', band: !!document.getElementById('bfwBand'), on: document.body.classList.contains('bwk-on'),
      talk: ((document.getElementById('bmTalk') || {}).textContent || '').replace(/\s+/g, ' ').trim() };
  });
  const steps = [
    ['빈 화면', () => {}],
    ['지금 보험만(모두 유지)', () => { window.confirm = () => true; doSample(); S.after = []; S.flow = {}; S.before.forEach(p => { p.act = 'keep'; }); save(); render(); }],
    ['해지 1건', () => { S.before[2].act = 'cancel'; save(); render(); }],
    ['새 보험까지', () => { const b = S.before; doSample(); S.before = b; S.flow = {}; save(); render(); }],
    ['다섯 걸음 끝', () => { S.flow = { 2: 1, 3: 1, 4: 1, 5: 1 }; save(); render(); }]];
  console.log('\n[1] [2] 상태마다 말풍선 걸음 = 띠 걸음');
  const seen = {};
  for (const [nm, fn] of steps) {
    await pg.evaluate(fn); await pg.waitForTimeout(400);
    const L = await look(); seen[L.cur] = 1;
    if (!L.cur) { is(/다섯 걸음/.test(L.talk) && !/[①②③④⑤]/.test(L.talk), nm + ' — 띠 끝 · 말풍선 「다섯 걸음을 다 했어요」 — ⟨' + L.talk.slice(0, 40) + '⟩'); continue; }
    const m = L.talk.match(/[①②③④⑤]/);
    is(L.on && L.band && m && m[0] === NO[L.cur], nm + ' — 띠 ' + L.cur + ' · 말풍선 ' + (m ? m[0] : '없음') + ' ⟨' + L.talk.slice(0, 40) + '⟩');
    is(L.talk.indexOf(L.t) >= 0, nm + ' — 말풍선이 띠의 걸음 이름 「' + L.t + '」 을 그대로 말한다');
  }
  is(Object.keys(seen).length >= 4, '다섯 상태가 서로 다른 걸음을 지났다 — ' + Object.keys(seen).join(','));
  is(errs.length === 0, '터진 것 0 ' + (errs[0] || ''));

  console.log('\n[3] 예전 네 걸음 화면은 그대로');
  const pg2 = await ctx.newPage(); await pg2.addInitScript(() => { window.BA_UI = 'pro'; });
  await pg2.goto(BASE + '/app/ba.html', { waitUntil: 'domcontentloaded' });
  await pg2.waitForFunction(() => typeof doSample === 'function', null, { timeout: 60000 });
  const old = await pg2.evaluate(async () => { localStorage.clear(); S = load(); S.step = 1; save(); render(); await new Promise(r => setTimeout(r, 500));
    return { on: document.body.classList.contains('bwk-on'), t: ((document.getElementById('bmTalk') || {}).textContent || '').replace(/\s+/g, ' ').trim() }; });
  is(!old.on && /① 고객|나이/.test(old.t), '작업대 밖 말풍선은 예전 말(① 고객 · 나이) — ⟨' + old.t.slice(0, 36) + '⟩');

  console.log('\n' + (bad ? '✗ ' + bad + '가지 빨간불' : '✓ 모두 통과'));
  await br.close(); srv.close();
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
