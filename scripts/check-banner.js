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
     [10] 도구 메뉴 🏢 팀 운영 → 🏆 회사 시상(판 X1095) 안에 서고, 누르면 이 화면이 뜬다 (보내기가 iframe 에서도 열리게)
   ── 👥 여러 명 한 번에 (판 X707 · 「사진하고 + 엑셀로 내용정리해서 보내주면 … 한번에 읽어내서 자동으로」)
     [11] 📄 양식이 진짜 .xlsx 이고, 이 화면이 그대로 다시 읽는다 (왕복)
     [12] 사진 짝 — 「사진 파일」 칸 이름 · 비면 파일 이름에 든 성함 · 맥(NFD) 파일 이름도
     [13] ★★ 지어내지 않는다 — 주수·성함·사진 빠진 줄은 안 만들고 까닭을 적는다 ·
          직함이 비면 「지점장」 을 채워 넣지 않는다 · 모르는 색은 기본값 + 그렇게 했다고 적는다
     [14] 모두 만들기 → 만든 수만큼 ZIP 에 들고, 파일 이름이 「3W_주수주_성함.jpg」 · 다 그린 뒤에도 결과가 안 지워진다
     [15] ✏️ 고치기 → 한 명 화면으로 그 줄 값이 그대로 오고, 고친 판을 목록에 바꿔 넣는다
     [16] ★★ 여러 명도 서버로 안 나간다
   ── 몇 명이든 · 어디서든 (판 X840 · 「프로그램 몇명이든 어디서든 작동이 되는지가 중요해」)
     [17] ★★ 열둘을 연달아 만들어도 한 장도 빈 그림이 아니다 (아이폰 사파리는 버린 그림판도 한도에 세어
          넘으면 에러 없이 빈 그림 — 그래서 다 쓴 그림판을 비웁니다) · 남은 시간을 말한다
     [18] 카카오톡 안 브라우저면 「다른 브라우저로 열기」 가 서고, 보통 브라우저면 안 선다
   ── 🧭 차례대로 도움말 (판 X845 · 「여기 들어가면, 차례대로 도움말로 띄워서 뭐부터 해야하는지 알려주면돼」)
     [19] 처음 들어오면 말풍선이 「① 사진 고르기」 부터 뜨고 · 다음 › 으로 차례가 넘어가고 · 다 보면 다시 안 뜨고 ·
          「❓ 사용법」 으로 다시 뜬다 · 여러 명 탭을 처음 열면 그 탭 안내(① 엑셀 양식 받기)가 뜬다
     [20] ★★ 「지금 할 일」 이 차례를 따라간다 — 사진 → 주수 → 성함 → 만들기 → 저장, 금빛 테두리는 늘 한 칸
   ── 📷 사진이 안 될 때 · 사업단·지점 · 짝 고르기 (판 X897 · 도움말 새 양식 문구 X900 · 「사진을 넣으니까 안된다 png로 다시 확인 … 사업단 소속하고 지점소속까지 … 연동」)
     [21] ★★ 사업단 + 지점 두 칸이 「사업단 지점」 한 줄로 · 옛 양식(소속 한 칸)도 그대로 ·
          이름으로 짝이 안 된 줄은 「사진」 칸에서 골라 짝지으면 만들 수 있게 되고, 이미 만든 다른 분 판은 안 지워진다
     [22] ★★ 이미 상반신인 사진(배경 지운 PNG 등)은 몸을 또 안 붙인다 — 얼굴 위주 사진은 붙인다 ·
          흰 배경에서 머리가 사진 맨 위에 닿아도 머리 위에 흰 네모가 안 남는다
     [23] ★★ 남의 사진이 붙지 않는다 (판 X1121) — 양식 견본 「사진 파일: 홍길동.jpg」 를 그대로 두고 성함만
          바꿔 적어도, 그분 이름의 사진이 있으면 그것을 쓰고 · 사진 한 장이 저절로 두 분에게 붙으면 한 분은 멈춘다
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
  /* 말풍선 안내는 [19] 에서 따로 잽니다 — 여기서는 이미 본 기기로 시작 (안내가 단추를 가리지 않게) */
  await pg.addInitScript(() => { try { localStorage.setItem('apex_banner_tour_v1', '{"one":1,"many":1}'); } catch (e) {} });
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
  /* 🏷 판 X984 — apex-onm.js(조직 이름을 우리 조직에만 · 글만 바꾸고 아무것도 안 보냄)는 같은 폴더의 재료로 셈 */
  const odd = reqs.filter(r => r.u.startsWith('http://127.0.0.1') && !/\/app\/(banner\.html|banner-batch\.js|banner-tour\.js|apex-onm\.js|xl-mini\.js|heic-fix\.js|banner\/)/.test(r.u));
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
  /* 판 X878 — 조직 관리를 「팀 운영」 분류판으로 묶었습니다. 지킬 것은 「메뉴 목록에 선다」 가 아니라 <b>메뉴에서 가는 길이 있다</b>입니다 (8번):
     목록에 그대로 서 있거나, 숨겼다면 그 묶음(HUB_MAP 의 band 분류판)이 같은 갈래에 <b>숨지 않고</b> 서 있어야 합니다 */
  /* 판 X1095 — 배너는 🏆 회사 시상 한 판 안으로 들어갔습니다(시상식 PPT 와 같이). 지킬 것은 그대로 <b>메뉴에서 가는 길</b>입니다:
     팀 운영 묶음(band)에 회사 시상이 서고 · 그 판이 banner.html 을 web-share 를 허락한 채 띄우고 · 옛 화면(banner3w)도 같은 판을 배너 쪽으로 엽니다.
     판을 실제로 눌러 오가는 것은 check-awardhub 가 잽니다 (5번 — 두 곳에서 세지 않음) */
  const hubBlk = (IX.match(/org_hub:\{band:1[\s\S]*?\]\}\]\},/) || [''])[0];
  is(/\{id:'award_hub',d:'[^']+'\}/.test(hubBlk) && /\{id:'award_hub',[^}]*title:'회사 시상'/.test(grp), '🏢 팀 운영 → 🏆 회사 시상 칸이 섭니다');
  const awh = (IX.match(/var AWH_ITEMS=\{[\s\S]*?\n\};/) || [''])[0];
  is(/banner:\{[^}]*src:'banner\.html',allow:'web-share'/.test(awh), '회사 시상 판이 banner.html 을 띄운다 · allow="web-share"');
  is(/\bbanner3w:'run'/.test(IX) && /\baward_hub:'run'/.test(IX), '때 표(NAV_WHEN) — 팀 · 설정');
  is(/else if\(tab==='banner3w'\)dyn\.innerHTML=renderBanner3wPage\(\);/.test(IX) && /function renderBanner3wPage\(\)\{ return renderAwardHubPage\('banner'\); \}/.test(IX), '옛 화면(banner3w)도 같은 판을 배너 쪽으로 연다');
  is(/\['award_hub','🏆','회사 시상'\]/.test(IX), '사용가이드 조직 관리 칸에도');

  sec('[11] 📄 양식 왕복');
  await pg.click('#tabs button[data-v=many]');
  const ROWS = [
    /* 칸 차례: 사진 파일 · 성함 · 직함 · 사업단 · 지점 · 주수 · 색 · 배치 · 사진 종류 */
    ['sample.png', '홍길동', '지점장', '온탑사업단', '견본지점', 200, '네이비', 'A', '얼굴 위주'],
    ['', '홍길순', '', '', '', '120주', '와인', 'b', ''],
    ['a1', '홍길삼', '팀장', '', '', '', '', '', ''],
    ['', '홍길사', '', '', '', 30, '', '', ''],
    ['sample', '홍길오', '', '', '견본지점', 70, '보라', '두줄', '상반신']];
  const xl = await pg.evaluate(async (rows) => Array.from(new Uint8Array(await bnbTemplate(rows).arrayBuffer())), ROWS);
  const xlBuf = Buffer.from(xl);
  is(xlBuf[0] === 0x50 && xlBuf[1] === 0x4B, '양식은 zip 묶음(.xlsx)이다');
  const back = await pg.evaluate(async (a) => bnbXlsx(new Uint8Array(a).buffer), xl);
  is(back.length === 6 && back[0][0] === '사진 파일' && back[0][3] === '사업단' && back[0][4] === '지점' && back[0][5] === '주수' && back[1][1] === '홍길동' && back[1][5] === '200',
     '이 화면이 다시 읽으면 머리글·값이 그대로 — ' + JSON.stringify(back[1]));
  const csvRows = await pg.evaluate(() => bnbCsv('\uFEFF성함,주수,사진 파일\r\n"홍길동",50,"a.jpg"\r\n'));
  is(csvRows[0][0] === '성함' && csvRows[1][1] === '50', 'CSV(BOM · 따옴표)도 읽는다');

  sec('[12] 사진 짝 · [13] 지어내지 않는다');
  await pg.setInputFiles('#bnbXl', { name: '명단.xlsx', mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', buffer: xlBuf });
  await pg.setInputFiles('#bnbPh', [
    { name: 'sample.png', mimeType: 'image/png', buffer: buf },
    { name: '홍길순_프로필.png'.normalize('NFD'), mimeType: 'image/png', buffer: buf }]);
  await pg.waitForFunction(() => bnb.items && bnb.items.length === 5 && bnb.files.length === 2, null, { timeout: 20000 });   /* 사진은 HEIC 인지 한 번 보고 들어옵니다 (판 X1110) */
  const its = await pg.evaluate(() => bnb.items.map(it => ({ n: it.name, ok: !it.why.length, why: it.why.join('|'), note: it.note.join('|'),
    f: it.file && it.file.name.normalize('NFC'), th: it.theme, lay: it.layout, mode: it.mode, title: it.title, w: it.weeks })));
  is(its[0].ok && its[0].f === 'sample.png', '「사진 파일」 칸 이름으로 짝 (확장자 달라도) — ' + its[0].f);
  is(its[1].ok && its[1].f === '홍길순_프로필.png' && its[1].w === '120', '칸이 비면 파일 이름에 든 성함으로 · 맥(NFD) 이름도 · 「120주」 → 120');
  is(its[1].title === '', '★★ 직함이 비면 비운 채로 — 「지점장」 을 채워 넣지 않는다');
  is(!its[2].ok && /주수가 비어/.test(its[2].why) && /a1/.test(its[2].why), '★★ 주수 빈 줄은 안 만들고 까닭 — ' + its[2].why);
  is(!its[3].ok && /홍길사/.test(its[3].why), '★★ 사진 없는 줄은 안 만들고 까닭 — ' + its[3].why);
  is(its[4].ok && its[4].th === 'navy' && /보라/.test(its[4].note) && its[4].lay === 'B' && its[4].mode === 'asis',
     '모르는 색은 기본값 + 그렇게 했다고 적음 · 「두줄」→B · 「상반신」→그대로 — ' + its[4].note);
  is(await pg.$eval('#bnbGo', b => !b.disabled && /3명/.test(b.textContent)), '「모두 만들기 (3명)」');

  sec('[14] 모두 만들기 → ZIP');
  await pg.click('#bnbGo');
  await pg.waitForFunction(() => /완성|멈췄/.test(document.getElementById('bnbMsg').textContent), null, { timeout: 180000 });
  const made = await pg.evaluate(() => bnb.items.filter(it => it.blob).length);
  is(made === 3, '세 장 완성 (다 그린 뒤에도 결과가 남아 있다) — ' + made);
  is(await pg.$$eval('#bnbGrid .why', e => e.length) === 2, '건너뛴 두 줄은 칸에 까닭이 선다');
  await pg.click('#bnbZip');
  await pg.waitForFunction(() => !!bnb.lastZip, null, { timeout: 20000 });
  const zl = await pg.evaluate(async () => { const z = bnbZipRead(await bnb.lastZip.arrayBuffer()); return z ? z.names : null; });
  is(zl && zl.length === 3 && zl.indexOf('3W_200주_홍길동.jpg') >= 0 && zl.indexOf('3W_120주_홍길순.jpg') >= 0 && zl.indexOf('3W_70주_홍길오.jpg') >= 0,
     'ZIP 에 세 장 · 이름 「3W_주수주_성함.jpg」 — ' + JSON.stringify(zl));
  const jpg = await pg.evaluate(async () => { const z = bnbZipRead(await bnb.lastZip.arrayBuffer()); return z ? (await z.text('3W_200주_홍길동.jpg') || '').length : 0; });
  is(jpg > 50000, 'ZIP 안 그림이 비어 있지 않다');

  sec('[15] ✏️ 고치기 → 한 명 화면');
  await pg.click('#bnbGrid .bcell[data-i="1"] button[data-a=edit]');
  await pg.waitForFunction(() => !document.getElementById('form').hidden, null, { timeout: 10000 });
  const f1 = await pg.evaluate(() => ({ n: document.getElementById('name').value, w: document.getElementById('weeks').value, t: document.getElementById('title').value, th: bnState.theme, lay: bnState.layout }));
  is(f1.n === '홍길순' && f1.w === '120' && f1.t === '' && f1.th === 'wine' && f1.lay === 'B', '그 줄 값이 그대로 — ' + JSON.stringify(f1));
  await pg.fill('#sSize', '110'); await pg.dispatchEvent('#sSize', 'input');
  await make();
  is(await pg.isVisible('#bnbPut'), '고친 뒤 「목록에 바꿔 넣기」 단추가 선다');
  await pg.click('#bnbPut');
  await pg.waitForFunction(() => /바꿔 넣었/.test(document.getElementById('bnbMsg').textContent), null, { timeout: 10000 });
  is(await pg.evaluate(() => bnb.items[1].size === 110 && !!bnb.items[1].blob), '목록의 그 줄이 고친 판으로 (크기 110%)');

  sec('[21] ★★ 사업단 + 지점 · 사진 짝 고르기');
  await pg.click('#tabs button[data-v=many]'); await pg.waitForTimeout(200);
  const orgs = await pg.evaluate(() => bnb.items.map(it => it.org));
  is(orgs[0] === '온탑사업단 견본지점' && orgs[4] === '견본지점', '사업단 + 지점이 한 줄로 — ' + JSON.stringify(orgs));
  const oldOrg = await pg.evaluate(() => { const m = bnbMap(['성함', '소속', '주수']); return m.org === 1 && m.unit == null; });
  is(oldOrg, '옛 양식 「소속」 한 칸도 소속으로 읽는다');
  const before = await pg.evaluate(() => ({ ok: !bnb.items[3].why.length, made: bnb.items.filter(it => it.blob).length, opts: document.querySelectorAll('select.bnb-pick').length }));
  is(!before.ok && before.opts === 5, '짝 없는 줄(홍길사)도 「사진」 칸이 선다 — ' + JSON.stringify(before));
  /* 판 X900 — 「지금 할 일」 이 짝 안 된 분을 먼저 짚는다(새 양식 도움말) · 이미 만든 판이 있으면 ZIP 이 먼저라 그때는 안 짚음 */
  const nowPick = await pg.evaluate(() => { bnb.items.forEach(it => { it._b = it.blob; it.blob = null; }); bntPaintNext(); const t = document.getElementById('bntNow').textContent; bnb.items.forEach(it => { it.blob = it._b; delete it._b; }); bntPaintNext(); return t; });
  is(/사진 짝이 안 된 분 1명/.test(nowPick), '「지금 할 일」 이 짝 안 된 분을 먼저 짚는다 — ' + nowPick);
  await pg.selectOption('select.bnb-pick[data-ri="3"]', { label: 'sample.png' });
  await pg.waitForTimeout(300);
  const after = await pg.evaluate(() => ({ ok: !bnb.items[3].why.length, how: bnb.items[3].match, made: bnb.items.filter(it => it.blob).length }));
  is(after.ok && after.how === 'hand', '사진을 고르면 그 줄이 「만들 수 있음 · 손으로 고름」 — ' + JSON.stringify(after));
  is(after.made === before.made && after.made >= 3, '이미 만든 다른 분 판은 그대로 (' + before.made + ' → ' + after.made + ')');
  sec('[23] ★★ 남의 사진이 붙지 않는다');
  const share = await pg.evaluate(() => {
    const keep = { rows: bnb.rows, head: bnb.head, map: bnb.map, files: bnb.files, pick: bnb.pick, adj: bnb.adj };
    const F = n => new File([new Uint8Array(8)], n, { type: 'image/png' });
    const run = (rows, files, pick) => {
      bnb.head = ['사진 파일', '성함', '주수']; bnb.map = bnbMap(bnb.head); bnb.rows = rows; bnb.files = files; bnb.pick = pick || {}; bnb.adj = {};
      return bnbItems().map(it => ({ n: it.name, f: it.file ? it.file.name : '', how: it.match, why: it.why.join('|') }));
    };
    /* ① 견본 「홍길동.jpg」 가 남은 줄(시험01) — 시험01 사진이 있으니 그것을 쓴다 */
    const a = run([['홍길동.jpg', '시험01', '200'], ['홍길동_프로필.png', '홍길동', '100']], [F('시험01.jpg'), F('홍길동_프로필.png')]);
    /* ② 시험02 사진이 없으면 — 견본 칸이 홍길동 사진을 집지만, 홍길동 줄이 더 확실하므로 시험02 는 멈춘다 */
    const b = run([['홍길동.jpg', '시험02', '200'], ['홍길동_프로필.png', '홍길동', '100']], [F('홍길동_프로필.png')]);
    /* ③ 손으로 같은 사진을 두 분에게 고르면 — 사람이 정한 것이라 그대로 */
    const c = run([['', '시험03', '50'], ['', '시험04', '60']], [F('단체.png')], { 0: 0, 1: 0 });
    /* ④ 견본 칸이 <b>똑같은</b> 「홍길동.jpg」 를 가리켜도 — 성함이 든 홍길동 줄이 이기고 시험05 가 멈춘다 */
    const d = run([['홍길동.jpg', '시험05', '200'], ['', '홍길동', '100']], [F('홍길동.jpg')]);
    /* ⑤ 엑셀에 같은 파일 이름을 두 분에게 일부러 적은 것은 그대로 */
    const e = run([['공용.png', '시험06', '50'], ['공용.png', '시험07', '60']], [F('공용.png')]);
    Object.assign(bnb, keep); bnbRebuild();
    return { a, b, c, d, e };
  });
  is(share.a[0].f === '시험01.jpg' && share.a[0].how === 'name' && share.a[1].f === '홍길동_프로필.png',
     '견본 「홍길동.jpg」 가 남은 줄도 그분 이름의 사진으로 — ' + JSON.stringify(share.a));
  is(share.b[1].f === '홍길동_프로필.png' && !share.b[0].f && /홍길동 님에게도 붙음/.test(share.b[0].why),
     '★★ 사진 한 장이 저절로 두 분에게 — 더 확실한 홍길동만 남고 시험02 는 멈추고 까닭 — ' + share.b[0].why);
  is(share.c[0].f === '단체.png' && share.c[1].f === '단체.png' && !share.c[0].why && !share.c[1].why,
     '손으로 같은 사진을 고른 것은 그대로 둔다');
  is(share.d[1].f === '홍길동.jpg' && !share.d[0].f && /홍길동 님에게도/.test(share.d[0].why),
     '★★ 견본 칸이 똑같은 「홍길동.jpg」 를 가리켜도 성함이 든 홍길동이 이긴다 — ' + JSON.stringify(share.d));
  is(share.e[0].f === '공용.png' && share.e[1].f === '공용.png' && !share.e[0].why && !share.e[1].why,
     '엑셀에 같은 파일 이름을 일부러 적은 것은 그대로 둔다');
  await pg.click('#tabs button[data-v=one]'); await pg.waitForTimeout(200);

  sec('[22] ★★ 이미 상반신 · 흰 배경 윗머리');
  const ph = await pg.evaluate(async () => {
    async function mk(draw, w, h, png){ const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'));
      const im = new Image(); await new Promise(r => { im.onload = r; im.src = c.toDataURL('image/png'); }); return im; }
    /* ① 배경 지운 상반신 PNG — 머리 작고 몸이 길게 */
    const half = await mk(x => { x.fillStyle = '#5a3424'; x.beginPath(); x.ellipse(300, 160, 120, 150, 0, 0, 7); x.fill();
      x.fillStyle = 'rgb(236,206,190)'; x.beginPath(); x.ellipse(300, 190, 85, 110, 0, 0, 7); x.fill();
      x.fillStyle = '#23212a'; x.beginPath(); x.moveTo(40, 1300); x.lineTo(60, 420); x.quadraticCurveTo(300, 330, 540, 420); x.lineTo(560, 1300); x.fill(); }, 600, 1300);
    const ch = bnCutout(half, 14), ah = bnAuto(ch);
    /* ② 얼굴 위주 사진(회색 바탕) */
    const close = await mk(x => { x.fillStyle = '#c4c4cc'; x.fillRect(0, 0, 600, 900); x.fillStyle = '#23212a'; x.fillRect(0, 700, 600, 200);
      x.fillStyle = '#5a3424'; x.beginPath(); x.ellipse(300, 380, 220, 270, 0, 0, 7); x.fill(); x.fillStyle = 'rgb(236,206,190)'; x.beginPath(); x.ellipse(300, 430, 150, 190, 0, 0, 7); x.fill(); }, 600, 900);
    const ac = bnAuto(bnCutout(close, 14));
    /* ③ 흰 배경 · 머리가 맨 위에 닿음 */
    const white = await mk(x => { x.fillStyle = '#fff'; x.fillRect(0, 0, 600, 1000); x.fillStyle = '#4a2c1e'; x.beginPath(); x.ellipse(300, 120, 150, 180, 0, 0, 7); x.fill();
      x.fillStyle = 'rgb(236,206,190)'; x.beginPath(); x.ellipse(300, 170, 100, 130, 0, 0, 7); x.fill(); x.fillStyle = '#23212a'; x.fillRect(80, 330, 440, 670); }, 600, 1000);
    const cw = bnCutout(white, 14), w = cw.w, aAt = (X, Y) => cw.a[Math.round(Y*cw.h/1000)*w + Math.round(X*w/600)];
    return { halfAuto: !!(ah && ah.half), closeAuto: !!(ac && ac.half), bgTopLeft: aAt(60, 4), bgTopRight: aAt(540, 4), hairTop: aAt(300, 4) };
  });
  is(ph.halfAuto === true, '배경 지운 상반신 PNG → 「이미 상반신」 으로 알아본다');
  is(ph.closeAuto === false, '얼굴 위주 사진 → 몸을 붙인다(상반신 아님)');
  is(ph.bgTopLeft < 0.5 && ph.bgTopRight < 0.5 && ph.hairTop > 0.5, '흰 배경 맨 윗줄 — 바탕은 지우고 머리는 남긴다 ' + JSON.stringify(ph));
  await pg.setInputFiles('#file', { name: 'half.png', mimeType: 'image/png', buffer: Buffer.from(await pg.evaluate(() => {
    const c = document.createElement('canvas'); c.width = 600; c.height = 1300; const x = c.getContext('2d');
    x.fillStyle = '#5a3424'; x.beginPath(); x.ellipse(300, 160, 120, 150, 0, 0, 7); x.fill(); x.fillStyle = 'rgb(236,206,190)'; x.beginPath(); x.ellipse(300, 190, 85, 110, 0, 0, 7); x.fill();
    x.fillStyle = '#23212a'; x.beginPath(); x.moveTo(40, 1300); x.lineTo(60, 420); x.quadraticCurveTo(300, 330, 540, 420); x.lineTo(560, 1300); x.fill();
    return c.toDataURL('image/png').split(',')[1]; }), 'base64') });
  await pg.waitForFunction(() => /상반신/.test(document.getElementById('msg').textContent), null, { timeout: 30000 }).catch(() => {});
  const md = await pg.evaluate(() => ({ mode: bnState.mode, chip: document.querySelector('#modes [aria-pressed=true]').getAttribute('data-v'), msg: document.getElementById('msg').textContent }));
  is(md.mode === 'asis' && md.chip === 'asis' && /이미 상반신/.test(md.msg), '한 명 화면 — 상반신 PNG 를 넣으면 「이미 상반신」 이 저절로 골라지고 그렇다고 말한다 — ' + md.msg.slice(0, 60));
  await pg.click('#modes button[data-v=body]'); await pg.waitForTimeout(400);
  is(await pg.evaluate(() => bnState.mode === 'body' && bnState.modeUser === true), '직접 「얼굴 위주」 를 누르면 그대로 따른다');

  sec('[16] ★★ 여러 명도 서버로 안 나간다');
  const posts2 = reqs.filter(r => r.m !== 'GET' || r.post);
  is(posts2.length === 0, 'GET 말고 보낸 요청 0 — ' + posts2.length);
  const odd2 = reqs.filter(r => r.u.startsWith('http://127.0.0.1') && !/\/app\/(banner\.html|banner-batch\.js|banner-tour\.js|apex-onm\.js|xl-mini\.js|heic-fix\.js|banner\/)/.test(r.u));
  is(odd2.length === 0, '재료 밖으로 부른 것 0 — ' + odd2.map(r => r.u).join(' '));

  sec('[17] ★★ 열둘 연달아 — 빈 그림 0');
  const many = []; for (let i = 0; i < 12; i++) many.push(['sample.png', '홍길' + i, '지점장', '', '견본지점', 10 + i, ['네이비','와인','블랙골드','샴페인'][i % 4], i % 2 ? 'B' : 'A', '']);
  const xl12 = await pg.evaluate(async (r) => Array.from(new Uint8Array(await bnbTemplate(r).arrayBuffer())), many);
  await pg.click('#tabs button[data-v=many]');
  await pg.setInputFiles('#bnbXl', { name: '열둘.xlsx', mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', buffer: Buffer.from(xl12) });
  await pg.setInputFiles('#bnbPh', [{ name: 'sample.png', mimeType: 'image/png', buffer: buf }]);
  await pg.waitForFunction(() => bnb.items && bnb.items.length === 12 && bnb.files.length === 1, null, { timeout: 20000 });
  const msgs = new Set();
  await pg.exposeFunction('__bnMsgSeen', (t) => msgs.add(t));
  await pg.evaluate(() => { const m = document.getElementById('bnbMsg'); new MutationObserver(() => window.__bnMsgSeen(m.textContent)).observe(m, { childList: true, characterData: true, subtree: true }); });
  await pg.click('#bnbGo');
  await pg.waitForFunction(() => /완성|멈췄/.test(document.getElementById('bnbMsg').textContent), null, { timeout: 300000 });
  const res12 = await pg.evaluate(async () => {
    let made = 0, blank = 0;
    for (const it of bnb.items){
      if (!it.blob) continue; made++;
      const bm = await createImageBitmap(it.blob), c = document.createElement('canvas'); c.width = 50; c.height = 150;
      const x = c.getContext('2d'); x.drawImage(bm, 0, 0, 50, 150);
      const a = x.getImageData(25, 20, 1, 1).data, b = x.getImageData(25, 110, 1, 1).data;   /* 위 3W 자리 · 아래 사람 자리 */
      if (a[0] + a[1] + a[2] < 6 || (b[0] === a[0] && b[1] === a[1] && b[2] === a[2])) blank++;
    }
    return { made, blank };
  });
  is(res12.made === 12 && res12.blank === 0, '열둘 모두 그려졌고 빈 그림 0 — ' + JSON.stringify(res12));
  is([...msgs].some(t => /남은 시간 약/.test(t)), '만드는 동안 남은 시간을 말한다 — ' + ([...msgs].find(t => /남은 시간/.test(t)) || '없음'));

  sec('[18] 카카오톡 안 브라우저');
  is(await pg.$eval('#inapp', e => e.hidden), '보통 브라우저에서는 안내가 안 선다');
  const kctx = await br.newContext({ userAgent: 'Mozilla/5.0 (Linux; Android 14; SM-S918N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36 KAKAOTALK 10.4.5' });
  const kp = await kctx.newPage();
  await kp.route('**://**', (rt) => rt.request().url().startsWith('http://127.0.0.1:' + PORT) ? rt.continue() : rt.abort());
  await kp.goto('http://127.0.0.1:' + PORT + '/app/banner.html');
  const kin = await kp.evaluate(() => ({ shown: !document.getElementById('inapp').hidden, href: document.getElementById('inappGo').getAttribute('href') }));
  is(kin.shown && /^kakaotalk:\/\/web\/openExternal\?url=http/.test(kin.href), '카카오톡이면 안내 + 바깥 브라우저 주소 — ' + kin.href.slice(0, 60));
  await kctx.close();

  sec('[19] 🧭 차례대로 도움말');
  const tctx = await br.newContext({ viewport: { width: 390, height: 844 } });
  const tp = await tctx.newPage();
  const terr = []; tp.on('pageerror', e => terr.push(e.message));
  await tp.route('**://**', (rt) => rt.request().url().startsWith('http://127.0.0.1:' + PORT) ? rt.continue() : rt.abort());
  await tp.goto('http://127.0.0.1:' + PORT + '/app/banner.html');
  await tp.waitForSelector('#bntTip', { timeout: 8000 }).catch(() => {});
  const tip1 = await tp.$eval('#bntTip', e => e.innerText).catch(() => '');
  is(/1 \/ 8/.test(tip1) && /사진 고르기/.test(tip1), '처음 들어오면 말풍선 — 「1 / 8 · ① 사진 고르기」 — ' + tip1.split('\n').slice(0, 2).join(' '));
  const inView = await tp.evaluate(() => { const r = document.getElementById('bntTip').getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth; });
  is(inView, '폰 화면(390) 안에 말풍선이 다 들어온다');
  await tp.click('#bntTip button[data-a=next]');
  is(/주수/.test(await tp.$eval('#bntTip', e => e.innerText)), '「다음 ›」 → ② 주수');
  for (let i = 0; i < 7; i++) await tp.click('#bntTip button[data-a=next]');
  is(!(await tp.$('#bntTip')), '끝까지 넘기면 닫힌다');
  await tp.reload(); await tp.waitForTimeout(900);
  is(!(await tp.$('#bntTip')), '한 번 본 기기에는 다시 저절로 안 뜬다');
  await tp.click('#bntHelp'); await tp.waitForSelector('#bntTip', { timeout: 4000 }).catch(() => {});
  is(/사진 고르기/.test(await tp.$eval('#bntTip', e => e.innerText).catch(() => '')), '「❓ 사용법」 으로 다시 뜬다');
  await tp.click('#bntTip button[data-a=stop]');
  await tp.click('#tabs button[data-v=many]'); await tp.waitForSelector('#bntTip', { timeout: 4000 }).catch(() => {});
  is(/엑셀 양식 받기/.test(await tp.$eval('#bntTip', e => e.innerText).catch(() => '')), '여러 명 탭을 처음 열면 그 탭 안내 — ① 엑셀 양식 받기');
  await tp.click('#bntTip button[data-a=stop]');
  await tp.click('#tabs button[data-v=one]'); await tp.waitForTimeout(250);

  sec('[20] ★★ 지금 할 일이 차례를 따라간다');
  const now = async () => tp.evaluate(() => ({ t: document.getElementById('bntNow').textContent, hl: Array.from(document.querySelectorAll('.bnt-next')).map(e => e.id) }));
  let n0 = await now(); is(/사진/.test(n0.t) && n0.hl.join() === 'drop', '처음 — 사진 · 테두리는 사진 칸 하나 — ' + JSON.stringify(n0));
  await tp.setInputFiles('#file', { name: 'sample.png', mimeType: 'image/png', buffer: buf }); await tp.waitForTimeout(700);
  n0 = await now(); is(/주수/.test(n0.t) && n0.hl.join() === 'weeks', '사진 고르면 — 주수 — ' + JSON.stringify(n0));
  await tp.fill('#weeks', '50'); await tp.waitForTimeout(200);
  n0 = await now(); is(/성함/.test(n0.t) && n0.hl.join() === 'name', '주수 적으면 — 성함 — ' + JSON.stringify(n0));
  await tp.fill('#name', '홍길동');
  await tp.waitForFunction(() => !document.getElementById('make').disabled, null, { timeout: 60000 }); await tp.waitForTimeout(300);
  n0 = await now(); is(/배너 만들기/.test(n0.t) && n0.hl.join() === 'make', '성함 적으면 — 만들기 — ' + JSON.stringify(n0));
  await tp.click('#make');
  await tp.waitForFunction(() => /완성/.test(document.getElementById('msg').textContent), null, { timeout: 120000 }); await tp.waitForTimeout(300);
  n0 = await now(); is(/저장|보내/.test(n0.t) && n0.hl.join() === 'share', '만들고 나면 — 저장·보내기 — ' + JSON.stringify(n0));
  is(terr.length === 0, '도움말 화면 오류 0 — ' + terr.join(' | '));
  await tctx.close();

  sec('[화면 오류]');
  is(errs.length === 0, '오류 0 — ' + errs.join(' | '));

  await br.close(); srv.close();
  console.log(bad ? '\n✗ ' + bad + '개 어긋남' : '\n✓ 3W 축하 배너 — 다 맞습니다');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
