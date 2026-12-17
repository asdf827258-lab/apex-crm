/* 🧭 「우리의 분석은 왜 다른가」 장에 띄울 치료 과정 그림을 뽑는다 (판 X1031)

   사장님 말씀 2026-12-17 「치료과정 이미지도 우리 띄우잖아 이걸 한장으로 만들어 피로도 낮추게」

   ── 왜 뽑나 ──────────────────────────────────────────────
   그림은 보장분석 전·후 보고서(app/ba-report.html)가 <b>직접 그린 SVG 장면</b>(SCENE)입니다.
   그리는 코드(사람 · 방 · 기계 수백 줄)를 상담자료 덱에 한 벌 더 두면 두 곳이 됩니다(5번).
   그래서 보고서를 열어 장면을 그려 받고, 그 결과만 app/상담자료/anw-scenes.js 로 둡니다.
   ★ 그 파일은 <b>손으로 고치지 않습니다</b> — 보고서 그림을 고치면 이것을 다시 돌립니다.
     check-famdeck [17] 이 보고서에서 새로 뽑은 것과 파일이 한 글자라도 다르면 운다.
   ★ 그림 안의 id(그림자 · 무늬)는 덱의 다른 id 와 안 부딪히게 앞에 「anw」 를 붙인다.

   쓰는 법
     node scripts/anw-scenes.js          파일을 새로 씁니다
     (require 하면 build() 만 내줍니다 — check-famdeck 이 씁니다)            */
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'app', '상담자료', 'anw-scenes.js');
const KINDS = ['cancer', 'brain', 'heart'];   /* 장의 단추와 같은 갈래 — 보고서 J 의 열쇠 */

async function build() {
  const { chromium } = require('playwright');
  const srv = http.createServer((q, s) => {
    const f = path.join(ROOT, 'app', decodeURIComponent(q.url.split('?')[0]));
    if (!f.startsWith(path.join(ROOT, 'app')) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404); return s.end(); }
    s.writeHead(200, { 'content-type': f.endsWith('.html') ? 'text/html; charset=utf-8' : 'application/javascript' }); s.end(fs.readFileSync(f));
  });
  await new Promise(r => srv.listen(0, r));
  const b = await chromium.launch();
  try {
    const p = await b.newPage();
    p.on('pageerror', () => {});
    await p.route('**://**', r => (/^https?:\/\/127\.0\.0\.1[:/]/.test(r.request().url()) ? r.continue() : r.abort()));
    await p.goto('http://127.0.0.1:' + srv.address().port + '/ba-report.html', { waitUntil: 'domcontentloaded', timeout: 90000 });
    await p.waitForFunction(() => typeof sceneSvg === 'function' && typeof J === 'object', null, { timeout: 30000 });
    const r = await p.evaluate(K => {
      /* SCN(장면 안 id 번호)을 0 에서 시작해야 몇 번을 뽑아도 같은 글이 나온다 */
      SCN = 0;
      const st = {}, sc = {};
      K.forEach(k => { st[k] = J[k].st.map(s => s.sc); st[k].forEach(c => { if (!(c in sc)) sc[c] = sceneSvg(c, 'anw-scn'); }); });
      return { st, sc, defs: D2DEFS + SDEFS + TSH };
    }, KINDS);
    /* id 에 「anw」 를 붙인다 — 같은 이름이 덱에 있으면 그림자가 엉뚱한 것을 가리킨다 */
    const all = r.defs + Object.values(r.sc).join('');
    const ids = [...new Set([...all.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]))].sort((a, c) => c.length - a.length);
    const fix = t => ids.reduce((x, id) => x.split('id="' + id + '"').join('id="anw' + id + '"')
      .split('url(#' + id + ')').join('url(#anw' + id + ')').split('href="#' + id + '"').join('href="#anw' + id + '"'), t);
    const sc = {}; Object.keys(r.sc).forEach(k => { sc[k] = fix(r.sc[k]); });
    return '/* 🧭 자동으로 뽑은 파일입니다 — 손으로 고치지 마십시오. node scripts/anw-scenes.js (판 X1031)\n' +
      '   보장분석 전·후 보고서(ba-report.html)의 치료 과정 그림 그대로입니다. */\n' +
      'window.ANW_SCN = ' + JSON.stringify({ st: r.st, defs: fix(r.defs), sc }) + ';\n';
  } finally { await b.close(); srv.close(); }
}
module.exports = { build, OUT };

if (require.main === module) {
  build().then(t => { fs.writeFileSync(OUT, t); console.log('치료 과정 그림을 썼습니다 — ' + path.relative(ROOT, OUT) + ' (' + Math.round(t.length / 1024) + 'KB)'); })
    .catch(e => { console.error(e); process.exit(1); });
}
