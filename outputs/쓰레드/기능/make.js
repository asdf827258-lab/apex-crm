#!/usr/bin/env node
/* 쓰레드 — 「기능 한눈에」. 기능 한 장 = 위에 무엇을 하는지 세 줄, 아래에 그 기능 자리만
   잘라 2.5배로 키운 화면. 폰 화면을 통째로 줄이면 글자가 안 읽혀서 이렇게 한다.

   화면 출처 두 가지:
     mock — docs/mokgak/mokgak-phone.html (라이브와 같은 디자인, 가상 인물 데이터)
     app  — app/index.html 을 가짜 로그인으로 띄운 실제 화면 (smoke.js 와 같은 가짜 서버)

   쓰는 법 (저장소 맨 위에서):
     NODE_PATH=/opt/node22/lib/node_modules node outputs/쓰레드/기능/make.js [편번호]
   나오는 것: outputs/쓰레드/기능/카드/0_지도.png · NN/1.png …  · 글.md            */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');

const DIR = __dirname, ROOT = path.resolve(DIR, '../../..'), OUT = path.join(DIR, '카드');
const posts = JSON.parse(fs.readFileSync(path.join(DIR, 'posts.json'), 'utf8'));
const ONLY = process.argv[2] ? +process.argv[2] : 0;
const nn = n => String(n).padStart(2, '0');
const PORT = 8812;

const smoke = fs.readFileSync(path.join(ROOT, 'scripts/smoke.js'), 'utf8');
const STUB = smoke.slice(smoke.indexOf('const STUB = `') + 14, smoke.indexOf('`;', smoke.indexOf('const STUB = `')));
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
.list{position:absolute;left:80px;right:80px;bottom:150px;background:#fff;border-radius:40px;padding:44px 48px;
  box-shadow:0 24px 60px rgba(0,27,55,.08)}
.it{display:flex;align-items:center;gap:22px;font-size:38px;font-weight:700;padding:15px 0}
.it i{width:50px;height:50px;border-radius:16px;background:#3182F6;color:#fff;font-style:normal;font-size:26px;
  display:inline-flex;align-items:center;justify-content:center;flex:none}
.it span{color:#8B95A1;font-weight:500;font-size:30px;margin-left:auto;text-align:right}
.go{position:absolute;left:80px;bottom:70px;font-size:28px;color:#3182F6;font-weight:700}
</style></head><body>
<div class="pg">1 / ${total}</div>
<div class="top"><span class="chip">APEX PRO · 설계사 앱</span><h1>${p.head}</h1><div class="sub">${p.sub}</div></div>
<div class="list">${p.feats.map((f, i) => `<div class="it"><i>${i + 1}</i>${f.name}</div>`).join('')}</div>
<div class="go">넘겨서 하나씩 보기 →</div>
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
.top{padding:70px 72px 0}
h1{font-size:62px;font-weight:800;margin-top:22px;letter-spacing:-.04em}
.g{margin:24px 72px 0;background:#fff;border-radius:32px;padding:24px 38px 16px;box-shadow:0 18px 44px rgba(0,27,55,.06)}
.g h3{font-size:28px;color:#3182F6;font-weight:800;margin-bottom:4px}
.r{display:flex;justify-content:space-between;gap:18px;font-size:30px;padding:6px 0;font-weight:700}
.r span{color:#6B7684;font-weight:500;text-align:right}
</style></head><body>
<div class="top"><span class="chip">APEX PRO · 설계사 앱</span><h1>기능 <b>한눈에</b></h1></div>
${posts.map(p => `<div class="g"><h3>${p.sub.replace('기능 한눈에 ', '')}</h3>${p.feats.map(f =>
  `<div class="r">${f.name}<span>${f.one}</span></div>`).join('')}</div>`).join('')}
</body></html>`;

(async () => {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
    const f = path.join(ROOT, p);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  }).listen(PORT);
  const b = await chromium.launch();

  /* 목각 폰 — 화면을 끝까지 펼쳐 둔다 */
  const m = await b.newPage({ viewport: { width: 430, height: 9000 }, deviceScaleFactor: 3 });
  await m.goto('file://' + path.join(ROOT, 'docs/mokgak/mokgak-phone.html'));
  await m.addStyleTag({ content: '.swch{display:none!important}.phone{height:auto!important}' +
    '.scr{height:auto!important;min-height:844px}.body{overflow:visible!important;flex:none!important}' });
  await m.waitForTimeout(500);

  /* 본 앱 — 가짜 로그인, 밖으로 나가는 요청은 글꼴만 */
  const ctx = await b.newContext({ viewport: { width: 430, height: 1600 }, deviceScaleFactor: 3 });
  await ctx.route('**://**', r => {
    const u = r.request().url();
    if (u.includes('127.0.0.1:' + PORT) || /jsdelivr|fonts\.googleapis|gstatic/.test(u)) return r.continue();
    return r.fulfill({ status: 200, contentType: 'application/javascript', body: '' });
  });
  const a = await ctx.newPage(); await a.addInitScript(STUB);
  await a.goto('http://127.0.0.1:' + PORT + '/app/index.html#home', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await a.waitForTimeout(3000);
  await a.evaluate(() => {
    document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide').forEach(x => x.remove());
    OS.profile = { id: 'smoke', name: '홍길동', role: 'owner', plan: 'vip' };
    OS.session = { user: { id: 'smoke', email: 'x@test' } }; OS.cfg = { schema_version: '29' }; window.toast = function () {};
  });

  const shotMock = async f => {
    await m.getByText(f.screen, { exact: true }).first().click(); await m.waitForTimeout(350);
    const scr = await m.locator('.scr').boundingBox();
    const fr = await m.locator('.scr').getByText(f.fr).first().boundingBox();
    if (!fr) throw new Error('못 찾음: ' + f.fr);
    return (await m.screenshot({ clip: { x: scr.x, y: Math.max(scr.y, fr.y - f.pt), width: scr.width, height: f.h } })).toString('base64');
  };
  const shotApp = async f => {
    await a.evaluate(t => go(t), f.screen); await a.waitForTimeout(1300);
    await a.evaluate(() => { window.scrollTo(0, 0); document.querySelectorAll('*').forEach(e => { if (e.scrollTop) e.scrollTop = 0; }); });
    await a.waitForTimeout(200);
    let bx = null;
    for (const h of await a.getByText(f.fr).all()) {           /* 메뉴·머리띠 말고 본문에 선 것 */
      const q = await h.boundingBox();
      if (q && q.width > 0 && q.y > 90) { bx = q; break; }
    }
    if (!bx) throw new Error('못 찾음: ' + f.screen + ' / ' + f.fr);
    return (await a.screenshot({ clip: { x: 0, y: Math.max(90, bx.y - f.pt), width: 430, height: f.h } })).toString('base64');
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
      const f = p.feats[i];
      const img = f.src === 'mock' ? await shotMock(f) : await shotApp(f);
      await render(card(p, f, img, i + 2, total), path.join(dir, (i + 2) + '.png'));
    }
    console.log('✔', path.relative(ROOT, dir), total + '장');
  }
  await b.close(); srv.close();
  const md = ['# 쓰레드 — 기능 한눈에', '', '`카드/0_지도.png` 는 한 장짜리 요약(따로 올려도 됨). 편마다 `NN/1.png` 부터 차례로. 주제 태그는 하나만: #보험설계사', ''];
  md.push('## 00 · 기능 지도 (한 장)', '', '```', '설계사가 하루에 챙기는 것, 생각보다 많죠.\n누구한테 전화할지, 무슨 말로 시작할지, 만기가 언제인지, 이번 달 얼마 남았는지.\n\n그걸 앱 하나에 다 넣었어요.\n하루와 고객 관리 6가지, 상담 자리 6가지, 숫자와 성장 4가지.\n\n하나씩 자세히는 다음 글부터 넘겨서 보여 드릴게요.\n여러분은 이 중에 뭐가 제일 먼저 궁금하세요?', '```', '');
  for (const p of posts) md.push('## ' + nn(p.no) + ' · ' + p.group + ' (' + (1 + p.feats.length) + '장)', '', '```', p.text, '```', '');
  fs.writeFileSync(path.join(DIR, '글.md'), md.join('\n'));
  console.log('✔ 글.md');
})();
