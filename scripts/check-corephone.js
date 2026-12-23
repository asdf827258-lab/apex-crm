#!/usr/bin/env node
/* 판 X1130 — 13장 「보험의 핵심」 이 폰에서도 선다 (사장님 말씀 2026-12-22 「응 폰도 고치고」)
   라이브 아이폰에서 13장이 깨졌다 — 세 칸이 가로로 붙어 한두 글자씩 끊기고, 맨 위 띠가 위 메뉴에 가리고,
   마지막 한 줄(「아플 때 제일 마음 아픈 건…」)이 아래 넘김 막대에 덮였다.
   이 자는 이름이 아니라 <b>눈에 보이는 결과</b>를 잰다 (8번) —
     [1] 세 칸이 위아래로 쌓였고(칸마다 위치가 다르다) 칸 너비가 화면의 55% 이상이다 (작은 폰은 쪽 맞춤 장치가 칸을 줄인다 — 가로 셋이면 30% 안팎)
     [2] 제목 첫 줄 · 마지막 한 줄의 끝을 눌러 보면 <b>그 글자가 맨 위에 있다</b>(다른 것에 덮이지 않았다)
     [3] 쪽이 넘치지 않는다(넘침 8px 이하)
     [4] PC 1366×768 에서는 세 칸이 그대로 가로 한 줄이다 (폰 고친 것이 PC 를 안 건드린다)
     [5] 조용한가 — 터진 곳 0 · 서버 요청 0 (7번) */
const { chromium, devices } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = path.join(__dirname, '..');
const FILE = 'app/상담자료/메인 상담자료.html';
const SLIDE = 's11';   /* 걸개는 여기 한 곳 */
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.json': 'application/json' };
let bad = 0; const is = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) bad++; };

const srv = http.createServer((q, r) => {
  const p = decodeURIComponent(url.parse(q.url).pathname); const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});

const 잼 = (id) => {
  const s = document.getElementById(id);
  const vis = (e) => {            /* 그 글자의 맨 끝 쪽을 눌러 보면 그 글자가 맨 위인가 */
    const rs = e.getClientRects(); if (!rs.length) return false;
    const pts = [rs[0], rs[rs.length - 1]].map(r => [r.left + Math.min(10, r.width / 2), r.top + r.height / 2]).concat([[rs[rs.length - 1].right - 6, rs[rs.length - 1].top + rs[rs.length - 1].height / 2]]);
    return pts.every(([x, y]) => { const h = document.elementFromPoint(x, y); return !!h && (h === e || e.contains(h)); });
  };
  const pk = [...s.querySelectorAll('.pk')].map(e => { const r = e.getBoundingClientRect(); return { top: Math.round(r.top), w: Math.round(r.width) }; });
  const title = s.querySelector('.ch-title'), say = s.querySelector('.pk-say');
  return { active: (document.querySelector('.slide.active') || {}).id, vw: innerWidth, pk,
    titleVis: !!title && vis(title), sayVis: !!say && vis(say), over: s.scrollHeight - s.clientHeight };
};

srv.listen(0, async () => {
  const P = srv.address().port; const br = await chromium.launch(); const 터짐 = [], 바깥 = [];
  const 열기 = async (o) => {
    const ctx = await br.newContext(o);
    await ctx.route('**://**', r => { const u = r.request().url(); if (u.indexOf('127.0.0.1:' + P) >= 0) return r.continue(); 바깥.push(u); return r.abort(); });
    const pg = await ctx.newPage(); pg.on('pageerror', e => 터짐.push(String(e).slice(0, 100)));
    await pg.goto('http://127.0.0.1:' + P + '/' + FILE.split('/').map(encodeURIComponent).join('/'), { waitUntil: 'load' });
    await pg.waitForTimeout(1800);
    await pg.evaluate((id) => window.goToId && window.goToId(id), SLIDE);
    await pg.waitForTimeout(1600);
    return { ctx, pg };
  };
  const 폰 = [['아이폰 13', devices['iPhone 13']], ['아이폰 SE (1세대 · 320×568)', devices['iPhone SE']], ['갤럭시 S9+', devices['Galaxy S9+']]];
  for (const [n, o] of 폰) {
    const { ctx, pg } = await 열기(o); const r = await pg.evaluate(잼, SLIDE); await ctx.close();
    console.log('\n[' + n + '] ' + r.vw + 'px');
    is(r.active === SLIDE, '  13장(' + SLIDE + ')이 열렸다 — ' + r.active);
    const tops = new Set(r.pk.map(x => x.top));
    is(r.pk.length === 3 && tops.size === 3 && r.pk.every(x => x.w >= r.vw * 0.55),
      '[1] 세 칸이 <b>위아래로</b> 쌓였다 — 칸 너비 ' + r.pk.map(x => x.w).join(' · ') + 'px / 화면 ' + r.vw + 'px');
    is(r.titleVis, '[2] 제목 첫 줄 · 끝이 <b>덮이지 않고</b> 보인다 (위 메뉴 밑에 안 숨는다)');
    is(r.sayVis, '[2] 마지막 한 줄 「아플 때 제일 마음 아픈 건…」 이 <b>덮이지 않고</b> 보인다 (아래 넘김 막대 밑에 안 숨는다)');
    is(r.over <= 8, '[3] 쪽이 넘치지 않는다 — 넘침 ' + r.over + 'px');
  }
  {
    const { ctx, pg } = await 열기({ viewport: { width: 1366, height: 768 } }); const r = await pg.evaluate(잼, SLIDE); await ctx.close();
    console.log('\n[PC 1366×768]');
    is(r.pk.length === 3 && new Set(r.pk.map(x => x.top)).size === 1, '[4] 세 칸이 <b>가로 한 줄</b> 그대로다 (폰 고친 것이 PC 를 안 건드린다)');
    is(r.titleVis && r.sayVis && r.over <= 8, '[4] 제목 · 마지막 한 줄이 보이고 넘치지 않는다 (넘침 ' + r.over + 'px)');
  }
  console.log('\n[5] 조용한가');
  const 터 = [...new Set(터짐)];
  is(터.length === 0, '  터진 곳이 없다' + (터.length ? ' ← ' + 터.slice(0, 2).join(' / ') : ''));
  const 서버로 = 바깥.filter(u => /supabase|netlify|\/api\/|\/functions\//i.test(u));
  is(서버로.length === 0, '  <b>서버</b>로 나가려 한 요청 ' + 서버로.length + '건');
  await br.close(); srv.close();
  console.log(bad ? '\n✗ ' + bad + '자리' : '\n✓ 13장이 폰에서도 선다');
  process.exit(bad ? 1 : 0);
});
