/* 오늘의 한 개 — 글(JSON) 하나를 릴스 영상(mp4)과 표지(png)로 만든다.

   node daily-one/reel.js <오늘.json> <나갈폴더>
     → <나갈폴더>/<날짜>_reel.mp4   1080×1920 · 30fps · 25~40초 · 소리 없음 — 인스타 릴스 · 유튜브 쇼츠 같은 한 벌
                                   (음악은 각 앱에서 고르십시오)
     → <나갈폴더>/<날짜>_cover.png  릴스 표지 · 노션 첫 그림

   그리는 법: reel.html 의 render(t) 에 시각을 한 칸씩 넣고 한 장씩 찍어 ffmpeg 로 잇는다.
   브라우저 녹화를 쓰지 않는다 — 컴퓨터가 느리면 녹화는 끊기지만, 한 장씩은 언제나 같다.

   글 규칙 검사(lint.js)를 먼저 지나야 만든다.                                         */
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const { lint } = require('./lint');

const FPS = 30;

async function makeReel(jsonPath, outDir) {
  const d = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const res = lint(d);
  res.warn.forEach(w => console.log('  ⚠ ' + w));
  if (res.err.length) {
    res.err.forEach(e => console.log('  ✗ ' + e));
    throw new Error('글 규칙에 걸렸습니다 — 고친 뒤 다시 돌리십시오');
  }
  fs.mkdirSync(outDir, { recursive: true });
  const data = JSON.parse(JSON.stringify(d));
  /* 이름·시리즈는 brand.json 한 곳에서 — 날마다 글에 따로 적지 않는다 */
  const brandFile = path.join(__dirname, 'brand.json');
  const b = fs.existsSync(brandFile) ? JSON.parse(fs.readFileSync(brandFile, 'utf8')) : {};
  data.brand = data.brand || b.brand;
  data.series = data.series || b.series;
  /* 화면 그림은 글 파일 옆 경로로 적는다 — 브라우저에는 그림을 통째로 넘긴다 */
  data.scenes.forEach(sc => {
    if (sc.type !== 'shot' || !sc.img) return;
    const p = path.isAbsolute(sc.img) ? sc.img : path.resolve(path.dirname(jsonPath), sc.img);
    sc.img = 'data:image/' + (/\.jpe?g$/i.test(p) ? 'jpeg' : 'png') + ';base64,' + fs.readFileSync(p).toString('base64');
  });
  const mp4 = path.join(outDir, d.date + '_reel.mp4');
  const cover = path.join(outDir, d.date + '_cover.png');

  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
    await page.goto('file://' + path.join(__dirname, 'reel.html'), { waitUntil: 'load', timeout: 60000 });
    await page.evaluate(() => document.fonts.ready);
    const fontOk = await page.evaluate(() => document.fonts.check('900 40px Pretendard'));
    if (!fontOk) console.log('  ⚠ Pretendard 를 못 받았습니다 — 기본 글꼴로 그립니다 (글꼴 서버 막힘?)');
    const dur = await page.evaluate(x => setup(x), data);
    await page.waitForTimeout(400);

    /* 넘친 장면이 있으면 말한다 — 잘린 글은 없는 글이다 */
    const over = await page.evaluate(() => Array.prototype.map.call(document.querySelectorAll('.sc'), s => {
      s.style.opacity = 1; const o = s.scrollHeight > s.clientHeight + 4 ? s.id : null; s.style.opacity = 0; return o;
    }).filter(Boolean));
    if (over.length) console.log('  ⚠ 칸을 넘친 장면: ' + over.join(', ') + ' — 글을 줄이십시오');

    await page.evaluate(t => render(t), 2.4);
    await page.screenshot({ path: cover });

    const ff = spawn('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error',
      '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
      '-f', 'lavfi', '-i', 'anullsrc=channel_layout=stereo:sample_rate=44100',
      '-shortest', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p',
      '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', mp4], { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = new Promise((ok, no) => ff.on('close', c => (c === 0 ? ok() : no(new Error('ffmpeg ' + c)))));
    const n = Math.round(dur * FPS);
    for (let i = 0; i < n; i++) {
      await page.evaluate(t => render(t), i / FPS);
      const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (i % 150 === 0) process.stdout.write('  ' + Math.round(i / n * 100) + '% ');
    }
    ff.stdin.end();
    await done;
    console.log('\n' + JSON.stringify({ mp4, cover, seconds: dur, mb: +(fs.statSync(mp4).size / 1048576).toFixed(1) }));
    return { mp4, cover };
  } finally {
    await browser.close();
  }
}

module.exports = { makeReel };

if (require.main === module) {
  const [, , j, out] = process.argv;
  if (!j || !out) { console.error('쓰기: node daily-one/reel.js <오늘.json> <나갈폴더>'); process.exit(2); }
  makeReel(j, out).catch(e => { console.error(e.message || e); process.exit(1); });
}
