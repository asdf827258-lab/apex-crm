#!/usr/bin/env node
/* 쓰레드 카드 만들기 — 설계사가 「이거 내 얘기다」 하고 멈추게.

   한 편 = 넘겨 보는 묶음. 1장은 표지(갈증 + 화면), 2장부터는 기능을 하나씩
   크게 잘라 보여 준다. 화면은 docs/mokgak/mokgak-phone.html (라이브와 같은
   디자인의 폰 그림)에서 그대로 찍는다. 이름은 전부 가상 인물이다 (CLAUDE.md 3번).

   쓰는 법 (저장소 맨 위에서):
     NODE_PATH=/opt/node22/lib/node_modules node outputs/쓰레드/make.js        # 전부
     NODE_PATH=/opt/node22/lib/node_modules node outputs/쓰레드/make.js 3      # 3번만

   새 글은 posts.json 끝에 한 덩이 보탠다.
     screen  : 목각 폰 위쪽 단추 이름 그대로 (예: "⑭ 통화 멘트")
     details : 자세히 보여 줄 장면들. fr 글자가 있는 줄부터, 그 아래 처음 나오는
               to 글자가 있는 줄까지 잘라 낸다. mark 글자가 든 칸에 파란 테를 두른다.
               pt/pb 는 위아래 여백(px, 기본 24).
   나오는 것: outputs/쓰레드/카드/NN/1.png … (1080×1350, 쓰레드 4:5) · 글.md     */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');

const DIR = __dirname;
const ROOT = path.resolve(DIR, '../..');
const MOCK = path.join(ROOT, 'docs/mokgak/mokgak-phone.html');
const OUT = path.join(DIR, '카드');
const posts = JSON.parse(fs.readFileSync(path.join(DIR, 'posts.json'), 'utf8'));
const only = process.argv[2] ? +process.argv[2] : 0;
const nn = n => String(n).padStart(2, '0');

const HEAD = `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.css">
<style>
*{box-sizing:border-box;margin:0}
body{width:1080px;height:1350px;overflow:hidden;background:#F2F4F6;font-family:Pretendard,sans-serif;color:#191F28;
  position:relative;letter-spacing:-.02em;word-break:keep-all}
b{color:#3182F6}
.tag{display:inline-block;background:#E8F3FF;color:#1B64DA;font-weight:700;font-size:30px;padding:12px 24px;border-radius:999px}
.foot{position:absolute;left:80px;right:80px;bottom:62px;display:flex;justify-content:space-between;font-size:26px;color:#8B95A1;font-weight:600}
.foot .go{color:#3182F6}
</style><style>`;

const cover = (p, img, total) => HEAD + `
.top{padding:84px 80px 0}
h1{font-size:84px;line-height:1.22;font-weight:800;margin-top:36px;letter-spacing:-.04em}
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
.foot{right:auto}
</style></head><body>
<div class="top"><span class="tag">${p.tag}</span><h1>${p.head}</h1><div class="sub">${p.sub}</div></div>
<div class="ph"><img src="data:image/png;base64,${img}"></div>
<div class="ans"><div class="k"><i>A</i>APEX PRO 에서는</div><p>${p.ans}</p></div>
<div class="foot"><span>설계사의 하루 · ${nn(p.no)} &nbsp;·&nbsp; <span class="go">넘겨서 자세히 보기 →</span></span></div>
</body></html>`;

const detail = (p, d, img, k, total) => HEAD + `
body{display:flex;flex-direction:column;padding:80px 80px 140px}
h2{font-size:60px;line-height:1.28;font-weight:800;margin-top:30px;letter-spacing:-.035em}
.desc{font-size:32px;line-height:1.55;color:#6B7684;margin-top:20px;font-weight:500}
.wrap{flex:1;min-height:0;margin-top:44px;display:flex;align-items:flex-start;justify-content:center}
.wrap img{display:block;max-width:100%;max-height:100%;border-radius:36px;background:#F2F4F6;
  box-shadow:0 30px 70px rgba(0,27,55,.14),0 6px 16px rgba(0,27,55,.06);border:1px solid #E5E8EB}
</style></head><body>
<div><span class="tag">${p.tag} · 자세히 ${k}</span></div>
<h2>${d.title}</h2><div class="desc">${d.desc}</div>
<div class="wrap"><img src="data:image/png;base64,${img}"></div>
<div class="foot"><span>설계사의 하루 · ${nn(p.no)}</span><span>${k + 1} / ${total}</span></div>
</body></html>`;

async function pick(m, screen) {
  await m.getByText(screen, { exact: true }).first().click();
  await m.waitForTimeout(350);
}

/* fr 줄부터 그 아래 처음 나오는 to 줄까지 — 폰 화면 폭 그대로 잘라 낸다 */
async function crop(m, d) {
  await pick(m, d.screen);
  const scr = await m.locator('.scr').boundingBox();
  const fr = await m.locator('.scr').getByText(d.fr).first().boundingBox();
  if (!fr) throw new Error('못 찾음 fr: ' + d.fr);
  let to = null;
  for (const h of await m.locator('.scr').getByText(d.to).all()) {
    const b = await h.boundingBox();
    if (b && b.y >= fr.y - 1) { to = b; break; }
  }
  if (!to) throw new Error('못 찾음 to: ' + d.to);
  if (d.mark) {
    await m.locator('.scr').getByText(d.mark).first().evaluate(el => {
      const t = el.closest('.note,.row,.mini,.kvp,.chips,.say,.ment,.box,.stats,.card') || el;
      t.setAttribute('data-mk', '1');
    });
  }
  const pt = d.pt != null ? d.pt : 24, pb = d.pb != null ? d.pb : 24;
  const y = Math.max(scr.y, fr.y - pt), y2 = Math.min(scr.y + scr.height, to.y + to.height + pb);
  const buf = await m.screenshot({ clip: { x: scr.x, y, width: scr.width, height: y2 - y } });
  await m.evaluate(() => document.querySelectorAll('[data-mk]').forEach(e => e.removeAttribute('data-mk')));
  return buf.toString('base64');
}

(async () => {
  const b = await chromium.launch();
  /* 표지용 — 폰 한 화면 그대로 */
  const f = await b.newPage({ viewport: { width: 430, height: 1000 }, deviceScaleFactor: 3 });
  await f.goto('file://' + MOCK);
  await f.addStyleTag({ content: '.swch{display:none!important}' });
  /* 자세히용 — 화면을 끝까지 펼쳐 둔다 */
  const m = await b.newPage({ viewport: { width: 430, height: 9000 }, deviceScaleFactor: 3 });
  await m.goto('file://' + MOCK);
  await m.addStyleTag({ content: '.swch{display:none!important}.phone{height:auto!important}' +
    '.scr{height:auto!important;min-height:844px}.body{overflow:visible!important;flex:none!important}' +
    '[data-mk]{outline:4px solid #3182F6!important;outline-offset:3px;border-radius:14px;box-shadow:0 0 0 10px rgba(49,130,246,.14)!important}' });
  await m.waitForTimeout(500);
  const c = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  const shot = async (html, file) => {
    await c.setContent(html, { waitUntil: 'networkidle' });
    await c.evaluate(() => document.fonts.ready);
    await c.screenshot({ path: file });
  };

  for (const p of posts.filter(p => !only || p.no === only)) {
    const dir = path.join(OUT, nn(p.no));
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
    const total = 1 + (p.details || []).length;
    await pick(f, p.screen);
    const img = (await f.locator('.phone .scr').screenshot()).toString('base64');
    await shot(cover(p, img, total), path.join(dir, '1.png'));
    for (let k = 0; k < (p.details || []).length; k++) {
      const d = p.details[k];
      await shot(detail(p, d, await crop(m, d), k + 1, total), path.join(dir, (k + 2) + '.png'));
    }
    console.log('✔', path.relative(ROOT, dir), total + '장');
  }
  await b.close();

  const md = ['# 쓰레드 글 모음', '',
    '한 편 = 카드 묶음(`카드/NN/1.png` 부터 차례로) + 아래 글. 글은 그대로 복사해 붙이면 됩니다. 주제 태그는 하나만: #보험설계사', ''];
  for (const p of posts) {
    md.push('## ' + nn(p.no) + ' · ' + p.tag + ' (' + (1 + (p.details || []).length) + '장)', '', '```', p.text, '```', '');
  }
  fs.writeFileSync(path.join(DIR, '글.md'), md.join('\n'));
  console.log('✔ outputs/쓰레드/글.md');
})();
