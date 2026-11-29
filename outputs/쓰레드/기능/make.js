#!/usr/bin/env node
/* 쓰레드 — 「기능 한눈에」. 기능 한 장 = 위에 무엇을 하는지 세 줄, 아래에 그 기능 자리만
   잘라 2.5배로 키운 <b>실제 앱 화면</b>. 폰 화면을 통째로 줄이면 글자가 안 읽혀서 이렇게 한다.

   화면은 전부 실제 앱이다 — app/index.html (보장 전·후는 app/ba.html).
   로그인·서버는 가짜로 세우고(check-hmk4 와 같은 방식), 견본 고객 8명(가상 인물)을
   seed.js 로 넣는다. 밖으로 나가는 요청은 글꼴 말고는 끊는다 — 진짜 서버를 안 읽는다.

   쓰는 법 (저장소 맨 위에서):
     NODE_PATH=/opt/node22/lib/node_modules node outputs/쓰레드/기능/make.js [편번호]
   나오는 것: outputs/쓰레드/기능/카드/0_지도.png · NN/1.png …  · 글.md

   posts.json 의 기능 한 줄:
     setup — 그 화면을 여는 JS (go('탭') · 값 넣기 · 단추 누르기)
     fr    — 잘라 낼 첫 글자 (그 글자가 있는 줄부터 h px 만큼, 폭 430 기준)
     page  — 'app'(기본) · 'ba'(보장 전·후 만들기, 예시 채워서) · '/app/silson5.html' 처럼
             앱이 안에 끼워 보여 주는 화면의 주소          */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');

const DIR = __dirname, ROOT = path.resolve(DIR, '../../..'), OUT = path.join(DIR, '카드');
const posts = JSON.parse(fs.readFileSync(path.join(DIR, 'posts.json'), 'utf8'));
const SEED = fs.readFileSync(path.join(DIR, 'seed.js'), 'utf8');
const ONLY = process.argv[2] ? +process.argv[2] : 0;
const nn = n => String(n).padStart(2, '0');
const PORT = 8812, VW = 430, VH = 4200;
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css',
  '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/json' };

const HEAD = `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.css">
<style>*{box-sizing:border-box;margin:0}
body{width:1080px;height:1350px;overflow:hidden;background:#F2F4F6;font-family:Pretendard,sans-serif;color:#191F28;
  position:relative;letter-spacing:-.025em;word-break:keep-all}
b{color:#3182F6}
.chip{display:inline-block;background:#E8F3FF;color:#1B64DA;font-weight:700;font-size:28px;padding:10px 22px;border-radius:999px}
.pg{position:absolute;right:72px;top:84px;font-size:26px;color:#8B95A1;font-weight:600}`;

const cover = (p, total) => HEAD + `
.top{padding:96px 80px 0}
h1{font-size:96px;line-height:1.2;font-weight:800;margin-top:44px;letter-spacing:-.045em}
.sub{font-size:38px;color:#6B7684;margin-top:30px;font-weight:600}
.list{position:absolute;left:80px;right:80px;bottom:150px;background:#fff;border-radius:40px;padding:40px 48px;
  box-shadow:0 24px 60px rgba(0,27,55,.08)}
.it{display:flex;align-items:center;gap:22px;font-size:38px;font-weight:700;padding:14px 0}
.it i{width:50px;height:50px;border-radius:16px;background:#3182F6;color:#fff;font-style:normal;font-size:26px;
  display:inline-flex;align-items:center;justify-content:center;flex:none}
.go{position:absolute;left:80px;bottom:70px;font-size:28px;color:#3182F6;font-weight:700}
.real{position:absolute;right:80px;bottom:70px;font-size:26px;color:#8B95A1;font-weight:600}
</style></head><body>
<div class="pg">1 / ${total}</div>
<div class="top"><span class="chip">APEX PRO · 설계사 앱</span><h1>${p.head}</h1><div class="sub">${p.sub}</div></div>
<div class="list">${p.feats.map((f, i) => `<div class="it"><i>${i + 1}</i>${f.name}</div>`).join('')}</div>
<div class="go">넘겨서 실제 화면 보기 →</div><div class="real">견본 고객 · 실제 앱 화면</div>
</body></html>`;

const card = (p, f, img, k, total) => HEAD + `
.top{padding:72px 72px 0}
h2{font-size:76px;font-weight:800;margin-top:30px;letter-spacing:-.04em}
.when{font-size:32px;color:#6B7684;margin-top:14px;font-weight:600}
ul{list-style:none;padding:0;margin-top:30px}
li{display:flex;gap:18px;align-items:flex-start;font-size:35px;line-height:1.42;font-weight:600;padding:9px 0}
li i{width:42px;height:42px;border-radius:50%;background:#3182F6;color:#fff;font-style:normal;font-size:24px;font-weight:800;
  display:inline-flex;align-items:center;justify-content:center;flex:none;margin-top:4px}
.shot{position:absolute;left:44px;right:44px;bottom:0;top:var(--st);border-radius:44px 44px 0 0;overflow:hidden;
  background:#fff;box-shadow:0 -10px 50px rgba(0,27,55,.12);border:1px solid #E5E8EB;border-bottom:0}
.shot img{display:block;width:100%}
</style></head><body>
<div class="pg">${k} / ${total}</div>
<div class="top" id="top"><span class="chip">${p.group}</span><h2>${f.name}</h2><div class="when">${f.when}</div>
<ul>${f.pts.map((t, i) => `<li><i>${i + 1}</i><span>${t}</span></li>`).join('')}</ul></div>
<div class="shot" id="sh"><img src="data:image/png;base64,${img}"></div>
<script>document.getElementById('sh').style.setProperty('--st',(document.getElementById('top').offsetHeight+44)+'px')</script>
</body></html>`;

const overview = () => HEAD + `
.top{padding:76px 72px 0}
h1{font-size:64px;font-weight:800;margin-top:24px;letter-spacing:-.04em}
.g{margin:28px 72px 0;background:#fff;border-radius:32px;padding:26px 38px 18px;box-shadow:0 18px 44px rgba(0,27,55,.06)}
.g h3{font-size:28px;color:#3182F6;font-weight:800;margin-bottom:6px}
.r{display:flex;justify-content:space-between;gap:18px;font-size:31px;padding:8px 0;font-weight:700}
.r span{color:#6B7684;font-weight:500;text-align:right}
.real{position:absolute;left:72px;bottom:56px;font-size:24px;color:#8B95A1;font-weight:600}
</style></head><body>
<div class="top"><span class="chip">APEX PRO · 설계사 앱</span><h1>기능 <b>한눈에</b></h1></div>
${posts.map(p => `<div class="g"><h3>${p.sub.replace('기능 한눈에 ', '')}</h3>${p.feats.map(f =>
  `<div class="r">${f.name}<span>${f.one}</span></div>`).join('')}</div>`).join('')}
<div class="real">넘기는 카드는 전부 실제 앱 화면입니다 (견본 고객 · 가상 인물)</div>
</body></html>`;

/* 그 글자가 든 가장 작은 칸 — 메뉴·머리띠(위 90px) 말고 본문에 선 것 */
async function anchor(pg, txt) {
  for (const h of await pg.getByText(txt).all()) {
    const q = await h.boundingBox();
    if (q && q.width > 0 && q.y > 90) return q;
  }
  return null;
}

(async () => {
  const srv = http.createServer((rq, rs) => {
    let p = decodeURIComponent(rq.url.split('?')[0]); if (p === '/') p = '/index.html';
    if (p.indexOf('/.netlify/functions/') === 0 || p.indexOf('/rest/v1/') === 0) {
      rs.writeHead(200, { 'Content-Type': 'application/json' }); return rs.end('{}'); }
    const f = path.join(ROOT, p);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.writeHead(404); return rs.end(); }
    rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(rs);
  }).listen(PORT);
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: 3 });
  await ctx.route('**://**', r => {
    const u = r.request().url();
    return (u.includes('127.0.0.1:' + PORT) || /jsdelivr|fonts\.googleapis|gstatic/.test(u)) ? r.continue() : r.abort();
  });

  /* 본 앱 — 견본 고객을 넣어 둔다 */
  const a = await ctx.newPage();
  await a.goto('http://127.0.0.1:' + PORT + '/app/index.html', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await a.waitForTimeout(3500);
  await a.evaluate(SEED); await a.waitForTimeout(500);

  /* 보장 전·후 만들기 — 「예시 채워서 둘러보기」 그대로 */
  const ba = await ctx.newPage();
  ba.on('dialog', d => d.accept());
  await ba.goto('http://127.0.0.1:' + PORT + '/app/ba.html', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await ba.waitForTimeout(2500);
  await ba.evaluate(() => doSample()); await ba.waitForTimeout(2000);

  const other = {};                         /* 앱 안에 끼워 넣은 화면(iframe)은 그 화면을 직접 연다 */
  const pageOf = async f => {
    if (f.page === 'ba') return ba;
    if (!f.page || f.page === 'app') return a;
    if (!other[f.page]) {
      const q = await ctx.newPage();
      await q.goto('http://127.0.0.1:' + PORT + f.page, { waitUntil: 'domcontentloaded', timeout: 90000 });
      await q.waitForTimeout(2500); other[f.page] = q;
    }
    return other[f.page];
  };
  const grab = async f => {
    const pg = await pageOf(f);
    if (f.setup) { await pg.evaluate(f.setup); await pg.waitForTimeout(2200); }
    await pg.evaluate(() => {                  /* 아래 탭 띠·떠 있는 단추는 잘라 낸 자리를 덮으므로 숨긴다 */
      window.scrollTo(0, 0);
      document.querySelectorAll('body *').forEach(e => {
        const s = getComputedStyle(e);
        if (s.position === 'fixed' && e.getBoundingClientRect().top > 300) e.style.visibility = 'hidden';
      });
    });
    const bx = await anchor(pg, f.fr);
    if (!bx) throw new Error('못 찾음: ' + f.name + ' / ' + f.fr);
    const y = Math.max(pg === a ? 90 : 0, bx.y - f.pt);
    return (await pg.screenshot({ clip: { x: 0, y, width: VW, height: Math.min(f.h, VH - y) } })).toString('base64');
  };

  const c = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  const render = async (html, file) => {
    await c.setContent(html, { waitUntil: 'networkidle' }); await c.evaluate(() => document.fonts.ready);
    await c.screenshot({ path: file });
  };
  fs.mkdirSync(OUT, { recursive: true });
  if (!ONLY) await render(overview(), path.join(OUT, '0_지도.png'));
  for (const p of posts.filter(p => !ONLY || p.no === ONLY)) {
    const dir = path.join(OUT, nn(p.no)); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
    const total = 1 + p.feats.length;
    await render(cover(p, total), path.join(dir, '1.png'));
    for (let i = 0; i < p.feats.length; i++) {
      await render(card(p, p.feats[i], await grab(p.feats[i]), i + 2, total), path.join(dir, (i + 2) + '.png'));
    }
    console.log('✔', path.relative(ROOT, dir), total + '장');
  }
  await b.close(); srv.close();

  const md = ['# 쓰레드 — 기능 한눈에 (실제 앱 화면)', '',
    '`카드/0_지도.png` 는 한 장짜리 요약(따로 올려도 됨). 편마다 `NN/1.png` 부터 차례로. 주제 태그는 하나만: #보험설계사', '',
    '## 00 · 기능 지도 (한 장)', '', '```',
    '설계사가 하루에 챙기는 것, 생각보다 많죠.\n누구한테 전화할지, 무슨 말로 시작할지, 만기가 언제인지.\n\n그걸 앱 하나에 다 넣었어요.\n하루와 고객 관리, 상담 자리, 바로 쓰는 도구까지.\n\n하나씩 실제 화면으로 넘겨서 보여 드릴게요.\n여러분은 이 중에 뭐가 제일 먼저 궁금하세요?',
    '```', ''];
  for (const p of posts) md.push('## ' + nn(p.no) + ' · ' + p.group + ' (' + (1 + p.feats.length) + '장)', '', '```', p.text, '```', '');
  fs.writeFileSync(path.join(DIR, '글.md'), md.join('\n'));
  console.log('✔ 글.md');
})();
