#!/usr/bin/env node
/* 쓰레드 — 세미나 발표 자료(경력자 여덟 가지 질문)로 만드는 넘겨 보기 묶음.

   발표 자료 장 그림은 저장소에 넣지 않는다 — 사업단장 사진·연락처·수수료 표가
   들어 있고, 이 저장소 루트는 netlify 가 통째로 게시한다. 그래서 그림은 밖에서
   뽑아 넣고, 여기엔 글과 만드는 법만 둔다.

   1) 장 그림 뽑기 (python-pptx):
      python3 outputs/쓰레드/세미나/뽑기.py <발표자료.pptx> <장그림폴더>
   2) 카드 만들기:
      NODE_PATH=/opt/node22/lib/node_modules node outputs/쓰레드/세미나/make.js <장그림폴더> <내보낼폴더> [편번호]

   posts.json — 한 편 = 표지 + 장(slides: n=장 번호, c=그 장 아래 한 줄).      */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');

const [SLIDES, OUT, ONLY] = process.argv.slice(2);
if (!SLIDES || !OUT) { console.error('쓰는 법: make.js <장그림폴더> <내보낼폴더> [편번호]'); process.exit(1); }
const posts = JSON.parse(fs.readFileSync(path.join(__dirname, 'posts.json'), 'utf8'));
const nn = n => String(n).padStart(2, '0');

/* 아래 띠(VER.01 · 로고)를 뺀 본문만 — 1920×1080 기준 [x, y, x2, y2] */
const CROP = { def: [110, 24, 1810, 975], 71: [70, 30, 1900, 1080] };

const CSS = `
*{box-sizing:border-box;margin:0}
body{width:1080px;height:1350px;overflow:hidden;font-family:Pretendard,sans-serif;color:#fff;position:relative;
  letter-spacing:-.025em;word-break:keep-all;
  background:linear-gradient(180deg,#646d8a 0%,#3d4359 52%,#23273a 100%)}
em{font-style:normal;color:#E2F25C}
.lab{color:#E2F25C;font-weight:700;font-size:30px}
.foot{position:absolute;left:72px;right:72px;bottom:56px;display:flex;justify-content:space-between;
  font-size:25px;color:#AEB5C8;font-weight:600}
.foot .go{color:#E2F25C}`;
const head = `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.css">
<style>${CSS}`;

const cover = (p, total) => head + `
.ghost{position:absolute;right:-30px;bottom:40px;font-size:470px;font-weight:900;line-height:1;color:rgba(255,255,255,.06);letter-spacing:-.06em}
.box{position:absolute;left:80px;right:80px;top:170px}
h1{font-size:88px;line-height:1.24;font-weight:800;margin-top:44px;letter-spacing:-.045em}
.sub{font-size:38px;line-height:1.5;color:#CBD1E0;margin-top:44px;font-weight:500}
.bar{width:84px;height:8px;background:#E2F25C;border-radius:4px;margin-top:56px}
</style></head><body>
<div class="ghost">${p.no ? p.q.split(' ')[0] : 'Q&amp;A'}</div>
<div class="box"><div class="lab">${p.no ? '경력자의 질문 · ' + p.q : 'APEX 사업단 세미나에서'}</div>
<h1>${p.head}</h1><div class="bar"></div><div class="sub">${p.sub}</div></div>
<div class="foot"><span>APEX 사업단 · A+에셋</span><span class="go">넘겨서 ${p.no ? '답' : '질문'} 보기 → &nbsp;1 / ${total}</span></div>
</body></html>`;

const card = (p, s, img, k, total) => head + `
.lab{position:absolute;left:72px;top:78px}
.w{position:absolute;left:0;right:0;top:140px;bottom:130px;display:flex;flex-direction:column;justify-content:center}
.w img{display:block;width:100%;box-shadow:0 30px 60px rgba(0,0,0,.28)}
.c{padding:0 72px;margin-top:64px;font-size:52px;line-height:1.48;font-weight:700}
</style></head><body>
<div class="lab">${p.no ? p.q : '세미나'} · ${k} / ${total}</div>
<div class="w"><img src="data:image/png;base64,${img}"><div class="c">${s.c}</div></div>
<div class="foot"><span>APEX 사업단 · A+에셋</span><span>${k} / ${total}</span></div>
</body></html>`;

(async () => {
  const b = await chromium.launch();
  const c = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  const cp = await b.newPage();
  const shot = async (html, file) => {
    await c.setContent(html, { waitUntil: 'networkidle' });
    await c.evaluate(() => document.fonts.ready);
    await c.screenshot({ path: file });
  };
  /* 장 그림을 잘라 base64 로 — 브라우저 캔버스로 자른다 */
  const cut = async (n) => {
    const f = path.join(SLIDES, nn(n) + '.png');
    const [x, y, x2, y2] = CROP[n] || CROP.def;
    const data = fs.readFileSync(f).toString('base64');
    return cp.evaluate(async ({ data, x, y, w, h }) => {
      const im = new Image(); im.src = 'data:image/png;base64,' + data; await im.decode();
      const k = im.naturalWidth / 1920, cv = document.createElement('canvas');
      cv.width = w * k; cv.height = h * k;
      cv.getContext('2d').drawImage(im, x * k, y * k, w * k, h * k, 0, 0, w * k, h * k);
      return cv.toDataURL('image/png').split(',')[1];
    }, { data, x, y, w: x2 - x, h: y2 - y });
  };
  for (const p of posts.filter(p => ONLY == null || p.no === +ONLY)) {
    const dir = path.join(OUT, nn(p.no));
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
    const total = 1 + p.slides.length;
    await shot(cover(p, total), path.join(dir, '1.png'));
    for (let i = 0; i < p.slides.length; i++) {
      await shot(card(p, p.slides[i], await cut(p.slides[i].n), i + 2, total), path.join(dir, (i + 2) + '.png'));
    }
    console.log('✔', dir, total + '장');
  }
  await b.close();
  const md = ['# 쓰레드 — 세미나 시리즈 (경력자 여덟 가지 질문)', '',
    '한 편 = 카드 묶음(`NN/1.png` 부터 차례로) + 아래 글. 주제 태그는 하나만: #보험설계사', ''];
  for (const p of posts) md.push('## ' + nn(p.no) + ' · ' + p.q + ' (' + (1 + p.slides.length) + '장)', '', '```', p.text, '```', '');
  fs.writeFileSync(path.join(OUT, '글.md'), md.join('\n'));
  fs.writeFileSync(path.join(__dirname, '글.md'), md.join('\n'));
  console.log('✔ 글.md');
})();
