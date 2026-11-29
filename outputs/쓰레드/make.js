#!/usr/bin/env node
/* 쓰레드 카드 만들기 — 설계사가 「이거 내 얘기다」 하고 멈추게.

   화면은 docs/mokgak/mokgak-phone.html (라이브와 같은 디자인의 폰 그림)에서
   그대로 찍는다. 이름은 전부 가상 인물이다 (CLAUDE.md 3번).

   쓰는 법 (저장소 맨 위에서):
     NODE_PATH=/opt/node22/lib/node_modules node outputs/쓰레드/make.js        # 전부
     NODE_PATH=/opt/node22/lib/node_modules node outputs/쓰레드/make.js 3      # 3번만

   새 글은 posts.json 끝에 한 줄 보태면 된다. screen 은 목각 폰의 단추 이름 그대로.
   나오는 것: outputs/쓰레드/카드/NN.png (1080×1350, 쓰레드 4:5) · 글.md        */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');

const DIR = __dirname;
const ROOT = path.resolve(DIR, '../..');
const MOCK = path.join(ROOT, 'docs/mokgak/mokgak-phone.html');
const OUT = path.join(DIR, '카드');
const posts = JSON.parse(fs.readFileSync(path.join(DIR, 'posts.json'), 'utf8'));
const only = process.argv[2] ? +process.argv[2] : 0;

const card = (p, img) => `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.css">
<style>
*{box-sizing:border-box;margin:0}
body{width:1080px;height:1350px;overflow:hidden;background:#F2F4F6;font-family:Pretendard,sans-serif;color:#191F28;position:relative;letter-spacing:-.02em;word-break:keep-all}
.top{padding:84px 80px 0}
.tag{display:inline-block;background:#E8F3FF;color:#1B64DA;font-weight:700;font-size:30px;padding:12px 24px;border-radius:999px}
h1{font-size:84px;line-height:1.22;font-weight:800;margin-top:36px;letter-spacing:-.04em}
h1 b{color:#3182F6}
.sub{font-size:36px;line-height:1.5;color:#6B7684;margin-top:26px;font-weight:500}
.ph{position:absolute;right:70px;top:590px;width:490px;border-radius:64px;overflow:hidden;
  box-shadow:0 40px 80px rgba(0,27,55,.18),0 8px 20px rgba(0,27,55,.08)}
.ph img{display:block;width:100%}
.ans{position:absolute;left:70px;top:820px;width:470px;background:#fff;border-radius:36px;padding:40px 40px 44px;
  box-shadow:0 24px 60px rgba(0,27,55,.12);z-index:2}
.ans .k{font-size:26px;font-weight:700;color:#3182F6;display:flex;align-items:center;gap:12px}
.ans .k i{width:40px;height:40px;border-radius:12px;background:#3182F6;color:#fff;font-style:normal;font-size:22px;
  display:inline-flex;align-items:center;justify-content:center;font-weight:800}
.ans p{font-size:40px;line-height:1.38;font-weight:700;margin-top:18px}
.ans p b{color:#3182F6}
.no{position:absolute;left:80px;bottom:70px;font-size:26px;color:#8B95A1;font-weight:600}
</style></head><body>
<div class="top"><span class="tag">${p.tag}</span><h1>${p.head}</h1><div class="sub">${p.sub}</div></div>
<div class="ph"><img src="data:image/png;base64,${img}"></div>
<div class="ans"><div class="k"><i>A</i>APEX PRO 에서는</div><p>${p.ans}</p></div>
<div class="no">설계사의 하루 · ${String(p.no).padStart(2, '0')}</div>
</body></html>`;

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch();
  const m = await b.newPage({ viewport: { width: 430, height: 1000 }, deviceScaleFactor: 3 });
  await m.goto('file://' + MOCK);
  await m.addStyleTag({ content: '.swch{display:none!important}' });
  await m.waitForTimeout(600);
  const c = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  const list = posts.filter(p => !only || p.no === only);
  for (const p of list) {
    await m.getByText(p.screen, { exact: true }).first().click();
    await m.waitForTimeout(400);
    const img = (await m.locator('.phone .scr').screenshot()).toString('base64');
    await c.setContent(card(p, img), { waitUntil: 'networkidle' });
    await c.evaluate(() => document.fonts.ready);
    const f = path.join(OUT, String(p.no).padStart(2, '0') + '.png');
    await c.screenshot({ path: f });
    console.log('✔', path.relative(ROOT, f));
  }
  await b.close();

  /* 글.md — 복사해 붙이기 좋게 */
  const md = ['# 쓰레드 글 모음', '', '카드: `카드/NN.png` · 글은 그대로 복사해 붙이면 됩니다. 주제 태그는 하나만: #보험설계사', ''];
  for (const p of posts) md.push('## ' + String(p.no).padStart(2, '0') + ' · ' + p.tag, '', '```', p.text, '```', '');
  fs.writeFileSync(path.join(DIR, '글.md'), md.join('\n'));
  console.log('✔ outputs/쓰레드/글.md');
})();
