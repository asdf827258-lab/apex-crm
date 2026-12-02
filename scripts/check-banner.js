/* 🏆 3W 축하 배너 만들기 (판 X681)

   사장님 말씀 2026-12-02 「이 공식으로 프로그램 만들어줘 사진 / 주수 / 성함 / 소속 등
   넣으면 이대로 뽑아주는 프로그램」 · 그 전에 「얼굴의 원본은 절대 건드리지 말고」.

   app/banner.html 이 정말 그런지 봅니다 — 사진은 견본으로 그려서 넣습니다(실제 얼굴 없음).
     [1] 재료가 다 있다 (바탕 8 · 금박 낱글자 48 · 팔짱 몸 받침)
     [2] 사진·주수·성함이 없으면 만들기 단추가 안 눌린다
     [3] 고화질 한 장이 1250×3749 로 나온다 · 화면 오류 0
     [4] ★★ 얼굴 안쪽 픽셀이 원본 그대로다 — 크기만 바뀐다 (색 보정·빛 덧씌움 없음)
     [5] ★★ 사진이 서버로 안 나간다 — 재료를 받는 GET 말고는 요청이 없다
     [6] 「팔짱 상반신으로」 는 몸을 붙이고, 「이미 상반신」 은 안 붙인다
     [7] 주수가 길어도 3W 줄이 판 밖으로 안 나간다 (네 자리 · A·B 둘 다)
     [8] 성함이 길어도 판 밖으로 안 나간다
     [9] 주수를 바꾸면 그 자리 금박 글자가 바뀐다 (지어낸 고정 그림이 아니다)
     [10] 도구 메뉴 🏢 조직 관리에 서고, 누르면 이 화면이 뜬다 (보내기가 iframe 에서도 열리게)
   ⚠ 되돌려 본 것: 인물 전체에 색을 덧씌우면 [4] · 사진을 fetch 로 보내면 [5] ·
     fit(맞춤 줄임)을 빼면 [7] 이 빨간불입니다.  */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = process.cwd(), PORT = 9281;
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const sec = (t) => console.log('\n' + t);
const MT = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.json':'application/json; charset=utf-8',
             '.png':'image/png', '.jpg':'image/jpeg', '.webp':'image/webp' };
const srv = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; }
    s.writeHead(200, { 'Content-Type': MT[path.extname(p)] || 'application/octet-stream' }); s.end(d); });
});

/* 견본 사진: 회색 바탕 · 머리 · 얼굴(한 가지 살색) · 목 · 검정 정장 · 흰 셔츠 V */
const SKIN = [236, 206, 190];
const DRAW = (skin) => {
  const c = document.createElement('canvas'); c.width = 747; c.height = 1280;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 747, 1280); g.addColorStop(0, '#c4c4cc'); g.addColorStop(1, '#b8b8c0');
  x.fillStyle = g; x.fillRect(0, 0, 747, 1280);
  x.fillStyle = 'rgb(' + skin + ')'; x.fillRect(320, 640, 140, 200);                 /* 목 */
  x.fillStyle = '#23212a'; x.beginPath();                                            /* 정장 */
  x.moveTo(0, 960); x.quadraticCurveTo(80, 830, 300, 780); x.lineTo(450, 780); x.quadraticCurveTo(680, 820, 747, 940);
  x.lineTo(747, 1280); x.lineTo(0, 1280); x.closePath(); x.fill();
  x.fillStyle = 'rgb(' + skin + ')'; x.beginPath(); x.moveTo(330, 780); x.lineTo(470, 780); x.lineTo(560, 1060); x.closePath(); x.fill();
  x.fillStyle = '#f2f2f2'; x.beginPath(); x.moveTo(520, 1000); x.lineTo(640, 1000); x.lineTo(630, 1280); x.lineTo(600, 1280); x.closePath(); x.fill();
  x.fillStyle = '#5a3424'; x.beginPath(); x.ellipse(375, 450, 250, 300, 0, 0, Math.PI*2); x.fill();   /* 머리 */
  x.fillStyle = 'rgb(' + skin + ')'; x.beginPath(); x.ellipse(380, 520, 165, 215, 0, 0, Math.PI*2); x.fill();  /* 얼굴 */
  return c.toDataURL('image/png').split(',')[1];
};

(async () => {
  sec('[1] 재료');
  const dir = path.join(ROOT, 'app/banner');
  const meta = JSON.parse(fs.readFileSync(path.join(dir, 'glyphs.json'), 'utf8'));
  is(Object.keys(meta).length === 48, '금박 낱글자 48개 (3W·숫자·주 × 색 셋) — ' + Object.keys(meta).length);
  is(Object.keys(meta).every(k => fs.existsSync(path.join(dir, 'g_' + k + '.png'))), '낱글자 그림이 다 있다');
  let bgs = 0; ['navy', 'wine', 'black', 'cream'].forEach(t => ['A', 'B'].forEach(l => { if (fs.existsSync(path.join(dir, 'bg_' + t + '_' + l + '.jpg'))) bgs++; }));
  is(bgs === 8, '바탕 8장 (색 넷 × 배치 둘) — ' + bgs);
  const body = JSON.parse(fs.readFileSync(path.join(dir, 'body.json'), 'utf8'));
  is(fs.existsSync(path.join(dir, 'body.webp')) && body.vtable.length > 20, '팔짱 몸 받침 + 흰 셔츠 V 표');

  await new Promise(r => srv.listen(PORT, r));
  const br = await chromium.launch();
  const pg = await br.newPage({ viewport: { width: 1100, height: 1500 } });
  const errs = [], reqs = [];
  pg.on('pageerror', e => errs.push(e.message));
  await pg.route('**://**', (rt) => {
    const q = rt.request(); reqs.push({ m: q.method(), u: q.url(), post: q.postData() });
    if (q.url().startsWith('http://127.0.0.1:' + PORT)) return rt.continue();
    return rt.abort();                       /* 바깥(글꼴 CDN) 은 막아도 돌아야 한다 */
  });
  await pg.goto('http://127.0.0.1:' + PORT + '/app/banner.html');
  const b64 = await pg.evaluate(DRAW, SKIN);
  const buf = Buffer.from(b64, 'base64');

  sec('[2] 빈 칸이면 안 눌린다');
  is(await pg.isDisabled('#make'), '처음엔 만들기 단추가 꺼져 있다');
  await pg.setInputFiles('#file', { name: 'sample.png', mimeType: 'image/png', buffer: buf });
  await pg.waitForTimeout(400);
  is(await pg.isDisabled('#make'), '사진만으로는 안 눌린다 (주수·성함 없음)');
  await pg.fill('#weeks', '200'); await pg.fill('#name', '홍길동'); await pg.fill('#org', '온탑사업단 견본지점');
  await pg.waitForFunction(() => !document.getElementById('make').disabled, null, { timeout: 60000 });
  is(true, '사진·주수·성함을 넣으면 눌린다');

  const make = async () => {
    await pg.waitForFunction(() => !bnBusy, null, { timeout: 60000 });
    await pg.evaluate(() => { bnState.lastFull = null; document.getElementById('msg').textContent = ''; });
    await pg.click('#make');
    await pg.waitForFunction(() => /완성|못/.test(document.getElementById('msg').textContent), null, { timeout: 120000 });
  };
  const px = (pts) => pg.evaluate((pts) => {
    const c = bnState.lastFull.getContext('2d');
    return pts.map(p => Array.from(c.getImageData(p[0], p[1], 1, 1).data.slice(0, 3)));
  }, pts);
  /* 금빛(밝고 붉은 기 > 푸른 기) 점의 왼끝·오른끝 x */
  const goldSpan = (y0, y1) => pg.evaluate(([y0, y1]) => {
    const c = bnState.lastFull.getContext('2d'), d = c.getImageData(0, y0, 1250, y1 - y0).data; let mn = 9999, mx = -1;
    for (let i = 0; i < d.length; i += 4){ const r = d[i], g = d[i+1], b = d[i+2]; if (r > 150 && r - b > 50 && g > 90){ const x = (i/4) % 1250; if (x > mx) mx = x; if (x < mn) mn = x; } }
    return [mn, mx];
  }, [y0, y1]);
  const goldRight = async (y0, y1) => (await goldSpan(y0, y1))[1];

  sec('[3] 고화질 한 장');
  await make();
  const sz = await pg.evaluate(() => bnState.lastFull && [bnState.lastFull.width, bnState.lastFull.height]);
  is(sz && sz[0] === 1250 && sz[1] === 3749, '1250×3749 — ' + sz);

  sec('[4] ★★ 얼굴 원본 그대로');
  const face = await pg.evaluate(() => {
    const au = bnState.cut.auto, o = bnOpts();
    const ax = o.flip ? 1250 - BN_ANCHOR.x : BN_ANCHOR.x, S = BN_ANCHOR.headW/au.headW*(o.size/100);
    const TX = ax - S*au.cx + o.dx, TY = BN_ANCHOR.top - S*au.top + o.dy;
    const sc = bnState.cut.w/747;                        /* 견본은 1400 보다 작아 1 */
    const pts = [[380, 520], [330, 470], [430, 600], [380, 650]].map(p => [Math.round(TX + S*p[0]*sc), Math.round(TY + S*p[1]*sc)]);
    const c = bnState.lastFull.getContext('2d');
    return pts.map(p => Array.from(c.getImageData(p[0], p[1], 1, 1).data.slice(0, 3)));
  });
  const off = Math.max(...face.map(c => Math.max(...c.map((v, i) => Math.abs(v - SKIN[i])))));
  is(off <= 3, '얼굴 안쪽 네 점이 원본 살색 그대로 (가장 큰 차이 ' + off + ' ≤ 3) — ' + JSON.stringify(face));

  sec('[5] ★★ 사진이 서버로 안 나간다');
  const posts = reqs.filter(r => r.m !== 'GET' || r.post);
  is(posts.length === 0, 'GET 말고 보낸 요청 0 — ' + posts.length);
  const odd = reqs.filter(r => r.u.startsWith('http://127.0.0.1') && !/\/app\/(banner\.html|banner\/)/.test(r.u));
  is(odd.length === 0, '재료 폴더 밖으로 부른 것 0 — ' + odd.map(r => r.u).join(' '));
  const outside = reqs.filter(r => !r.u.startsWith('http://127.0.0.1') && !/^blob:|^data:/.test(r.u) && !/cdn\.jsdelivr\.net\/gh\/orioncactus\/pretendard/.test(r.u));
  is(outside.length === 0, '바깥은 글꼴(Pretendard) 말고 0 — ' + outside.map(r => r.u).join(' '));

  sec('[6] 팔짱 몸을 붙이나 · 안 붙이나');
  await pg.click('#themes button[data-v=cream]');
  await make();
  const armB = await px([[560, 3300], [700, 3450]]);
  await pg.click('#modes button[data-v=asis]');
  await make();
  const armA = await px([[560, 3300], [700, 3450]]);
  const lum = c => (c[0] + c[1] + c[2]) / 3;
  is(armB.every(c => lum(c) < 120), '「팔짱 상반신으로」 — 가슴 아래에 정장·팔이 선다 ' + JSON.stringify(armB));
  is(armA.every(c => lum(c) > 150), '「이미 상반신」 — 몸을 붙이지 않는다 (샴페인 바탕) ' + JSON.stringify(armA));
  await pg.click('#modes button[data-v=body]');
  await pg.click('#themes button[data-v=navy]');

  sec('[7] 주수가 길어도 판 안');
  for (const lay of ['A', 'B']){
    await pg.click('#layouts button[data-v=' + lay + ']');
    await pg.fill('#weeks', '9999');
    await make();
    const r = await goldRight(lay === 'A' ? 380 : 700, lay === 'A' ? 800 : 960);
    is(r > 0 && r < 1215, lay + ' 배치 · 9999주 — 금빛 오른끝 x=' + r + ' (< 1215)');
  }
  await pg.click('#layouts button[data-v=A]');

  sec('[8] 성함이 길어도 판 안');
  await pg.fill('#weeks', '50'); await pg.fill('#name', '홍길동홍길동홍길동'); await pg.fill('#title', '본부장');
  await make();
  const edge = await pg.evaluate(() => {
    const d = bnState.lastFull.getContext('2d').getImageData(0, 1000, 1250, 170).data; let mn = 9999, mx = -1;
    for (let i = 0; i < d.length; i += 4){ if (d[i] > 200 && d[i+1] > 190){ const x = (i/4) % 1250; if (x < mn) mn = x; if (x > mx) mx = x; } }
    return [mn, mx];
  });
  is(edge[0] > 40 && edge[1] < 1210, '이름 줄 글자 x 범위 ' + edge + ' (40 ~ 1210 안)');

  sec('[9] 주수를 바꾸면 금박 글자가 바뀐다');
  await pg.fill('#name', '홍길동'); await pg.fill('#title', '지점장');
  await make();
  const s50 = await goldSpan(380, 800);
  await pg.fill('#weeks', '1500');
  await make();
  const s1500 = await goldSpan(380, 800);
  const w50 = s50[1] - s50[0], w1500 = s1500[1] - s1500[0];
  is(w1500 > w50 + 60, '50주 → 1500주 — 3W 줄 폭이 넓어진다 (' + w50 + ' → ' + w1500 + ')');
  is(s1500[0] > 40 && s1500[1] < 1215, '1500주도 판 안 — ' + s1500);

  sec('[10] 도구 메뉴');
  const IX = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
  const grp = (IX.match(/\{group:'조직 관리',items:\[[\s\S]*?\n \]\}/) || [''])[0];
  is(/\{id:'banner3w',[^}]*title:'3W 축하 배너'/.test(grp) && !/id:'banner3w'[^}]*hide:true/.test(grp), '🏢 조직 관리 묶음에 「3W 축하 배너」 (숨김 아님)');
  is(/\bbanner3w:'run'/.test(IX), '때 표(NAV_WHEN) — 팀 · 설정');
  is(/else if\(tab==='banner3w'\)dyn\.innerHTML=renderBanner3wPage\(\);/.test(IX), '누르면 renderBanner3wPage 로 열린다');
  const rf = (IX.match(/function renderBanner3wPage\(\)\{[\s\S]*?\n\}/) || [''])[0];
  is(/<iframe src=\\?"banner\.html\\?"/.test(rf) && /allow=\\?"web-share\\?"/.test(rf), '몸은 banner.html 한 파일 · allow="web-share"');
  is(/\['banner3w','🏆','3W 축하 배너'\]/.test(IX), '사용가이드 조직 관리 칸에도');

  sec('[화면 오류]');
  is(errs.length === 0, '오류 0 — ' + errs.join(' | '));

  await br.close(); srv.close();
  console.log(bad ? '\n✗ ' + bad + '개 어긋남' : '\n✓ 3W 축하 배너 — 다 맞습니다');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
