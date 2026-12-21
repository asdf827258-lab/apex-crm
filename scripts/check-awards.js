/* 🏅 시상식 PPT 만들기 (판 X989)

   사장님 말씀 2026-12-15 「각자 업적에 맞는, 등급에 맞는 사람만 입력하면 자동으로 어워즈 자료가
   완성되는 pptx 버전으로 자동화 되는 시상식 자료 … mvp 대상이전엔 화려한 영화시상식처럼
   소개영상을 넣어서 … 테마는 5가지정도로 아예 다르게」
   2026-12-16 「디자인은 내가 다시 짤거니까 우선 그 다음것들 부터」 — 그래서 이 자는 <b>꼴(색·자리)</b>을
   재지 않습니다. 디자인을 갈아도 울지 않게, <b>무엇이 들어가고 무엇이 안 들어가나</b>만 봅니다 (8번).
   2026-12-16 「너무 복잡하게 되어있는데 더 쉽게」 — 시트 하나(「수상자」 · 한 줄에 한 분) · 세 단계.
   2026-12-16 (판 X983) 사장님이 APEX 디자인 PPT 를 보내시며 「디자인도 비슷하게 전체 재구성해줘」 — 기본 테마가 APEX.
   여기서도 색·자리는 안 잽니다. <b>사장님 무대가 실제로 깔리나</b>(그림을 다 받나 · 맨 위 등급은 금빛 · 아래 등급은 남색)만 봅니다.

   app/awards.html · app/awards-deck.js 가 정말 그런지 봅니다 — 이름은 견본(홍길동 · ○예시)만 씁니다 (3번).
     [1] 엑셀 한 벌 — xl-mini.js 를 배너와 같이 쓴다 · 두 화면 어디에도 엑셀 읽기가 또 없다 (5번)
     [2] 📄 양식이 진짜 .xlsx 이고 <b>적는 시트는 하나</b> · 이 화면이 그대로 다시 읽는다 (왕복) · 예시 줄이 남으면 알린다 ·
         ★ 쉬움 — 접힌 「더 바꾸기」 밖에 적을 칸은 본부 이름 하나 · 「상」 칸 글자로 3W · 클럽 · MVP 가 저절로 갈린다 ·
         등급 차례를 안 적어도 NOBLESS → PREMIUM → ROYAL (엑셀에 거꾸로 적어도)
     [3] ★★ 지어내지 않는다 (1번) — 상 · 성함 · (3W 의) 주수가 빠진 줄은 안 넣고 까닭을 적는다 ·
         주수가 숫자가 아니면 안 넣는다 · 직함이 비면 비운 채로 (「지점장」 을 채우지 않는다) ·
         업적이 비면 업적 글이 안 선다
     [4] 사람이 다 들어간다 — 넣은 이름은 전부 PPT 글에 있고, 뺀 이름은 없다 · 한 장 12분 넘으면 나눠 싣는다 ·
         이름은 PowerPoint 에서 고칠 수 있는 글이다 (그림이 아니다)
     [5] ★★ 발표자 보기 — 클릭 애니메이션이 없고, 장마다 넘김이 있다 (사장님 말씀 2026-11) ·
         ★ 판 X1042 (사장님 2026-12-18 「애니메이션등 효과등을 넣어서 … 더욱 빛날수 있도록」) — 효과는 넣되 <b>모두 장이 열리면 저절로</b>:
         등장 효과마다 After/With Previous 이고 맨 위가 onBegin · 그림 이름표(awd-…) 하나마다 효과 하나 ·
         화려한 넘김(프레스티지 · 커튼 · 반짝 · 번쩍)은 mc:Fallback(페이드)을 꼭 달고 선다 — 못 읽는 프로그램도 넘어간다
     [6] ★★ MVP 소개 영상 — MVP 부문마다 영상 장이 발표 장 바로 앞에 서고, 장이 열리면 저절로 튼다 ·
         그냥 MP4(조각 아님 · moov 가 앞) · H.264 · 소리가 AAC 가 아니면 <b>그렇다고 알린다</b> ·
         판 X1042 — 오프닝 영상은 표지 바로 앞 · 등급마다 입장 영상은 그 등급 표지 바로 앞 · 마지막 장 뒤 불꽃은 <b>되풀이</b>(repeatCount) ·
         소리 없는 불꽃 영상은 「AAC 로 못 만들었다」 셈에 넣지 않는다 ·
         ★ 판 X1094 (사장님 2026-12-21 「더 웅장하도록 · 노래도 웅장하게 · 등급별로 점점 더 효과적으로 올라 갈수 있도록」) —
         같은 무대·같은 글자로 등급 높이만 바꿔 구워 보면 <b>길이 · 밝기 · 소리 크기</b>가 아래 → 가운데 → 맨 위로 갈수록 커진다 (눈과 귀로 재는 결과)
     [7] 테마 여섯 — 고르면 그 테마로 나온다 (바탕 그림이 테마마다 다르다) · ★ 기본은 APEX —
         사장님 바탕·로고 그림 여덟을 우리 서버에서 다 받는다 · 맨 위 등급 장은 금빛 실크(따뜻한 빛) · 맨 아래 등급 장은 남색(찬 빛)
     [8] ★★ 엑셀·사진·PPT 가 서버로 안 나간다 — 만드는 동안 요청 0
     [11] ✍️ 바로 적기 (판 X988 「프로그램으로 편안하게」) — 한 줄 가르기 · 칸 → 명단 · 주수 빠진 줄은 「어느 칸 몇 번째 줄」 · 고른 사진이 안 풀림 · 다시 열면 그대로
     [9] 사진 짝 — 「사진 파일」 칸 · 파일 이름 속 성함 · 짝 없으면 고르는 칸 · 성함이 든 사진이 둘이면 안 고른다
     [10] 도구 메뉴 🏢 팀 운영(축하 · 기록) → 🏆 회사 시상(판 X1095) 안에 서고, 누르면 이 화면이 뜬다
   되돌림 (일부러 망가뜨려 울음을 봄) — 주수 검사 빼기 → [3] · 넘김 빼기 → [5] · 등장 효과를 클릭으로 → [5] · Fallback 빼기 → [5] · 불꽃 되풀이 빼기 → [6] · 오프닝을 표지 뒤로 → [6] · 등급 높이를 무시(모두 같은 영상) → [6] · 구울 수 있는데 녹화 길로 → [6] · 녹화 길 알림 빼기 → [6] ·
     엑셀 읽기를 awards.html 에 한 벌 더 → [1] · 등급 무대를 하나로 고정 → [7] · 기본 테마를 다른 것으로 → [7] ·
     그림을 페이지 열 때 안 받기 → [8]
*/
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const ROOT = process.cwd(), PORT = 9293;
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const sec = (t) => console.log('\n' + t);
const MT = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.json':'application/json; charset=utf-8', '.png':'image/png', '.jpg':'image/jpeg' };
const srv = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; }
    s.writeHead(200, { 'Content-Type': MT[path.extname(p)] || 'application/octet-stream' }); s.end(d); });
});

/* 작은 zip 읽기 (점검용) */
function unzip(buf) {
  let eo = -1; for (let i = buf.length - 22; i >= 0; i--) if (buf.readUInt32LE(i) === 0x06054b50) { eo = i; break; }
  const n = buf.readUInt16LE(eo + 10); let p = buf.readUInt32LE(eo + 16); const out = {};
  for (let k = 0; k < n; k++) {
    const meth = buf.readUInt16LE(p + 10), csz = buf.readUInt32LE(p + 20), nl = buf.readUInt16LE(p + 28), lo = buf.readUInt32LE(p + 42);
    const name = buf.slice(p + 46, p + 46 + nl).toString('utf8');
    const st = lo + 30 + buf.readUInt16LE(lo + 26) + buf.readUInt16LE(lo + 28), body = buf.slice(st, st + csz);
    out[name] = meth === 0 ? body : zlib.inflateRawSync(body);
    p += 46 + nl + buf.readUInt16LE(p + 30) + buf.readUInt16LE(p + 32);
  }
  return out;
}
const slidesOf = (z) => Object.keys(z).filter(n => /^ppt\/slides\/slide\d+\.xml$/.test(n))
  .sort((a, b) => +a.match(/(\d+)\.xml/)[1] - +b.match(/(\d+)\.xml/)[1]).map(n => ({ n, x: z[n].toString('utf8'), rel: (z[n.replace('slides/', 'slides/_rels/') + '.rels'] || '').toString() }));
const runsOf = (x) => (x.match(/<a:t>([^<]*)<\/a:t>/g) || []).map(t => t.replace(/<\/?a:t>/g, '')).join(' ');
/* 판 X993 — 이름은 명조 금속 그림으로 새기고 대체 글(descr)에 남긴다 → 「글」 은 글 + 대체 글 */
const textOf = (x) => runsOf(x) + ' ' + (x.match(/descr="([^"]*)"/g) || []).map(t => t.slice(7, -1)).join(' ');

/* 견본 명단 — 일부러 빠진 칸을 섞었습니다 */
const NM = ['홍길동','홍길순','김예시','이예시','박예시','최예시','정예시','강예시','조예시','윤예시','장예시','임예시','한예시','오예시'];
const HEAD = ['상','성함','직함','사업단','지점','3W 주수','사진 파일'];
const SHEETS = [
  { name:'수상자', rows:[HEAD,
    ['3W','홍길동','지점장','견본사업단','견본지점','75','g1.png'],
    ['3W','빠진주수','지점장','','','',''],
    ['3W','글자주수','지점장','','','오십',''],
    ['3W','직함없음','','견본사업단','견본지점','50',''],
    ['ROYAL CLUB','왕관예시','','','','',''],                      /* 맨 위 등급을 먼저 적어도 */
    ['ROYAL CLUB','','지점장','','','','']]
    .concat(NM.map((n, i) => ['NOBLESS CLUB', n, i % 2 ? 'TFA' : '지점장', '견본사업단', '견본지점', '', '']))
    .concat([['', '상없음', 'TFA', '', '', '', ''],
      ['최우수 지점 MVP','견본지점','','견본사업단','','',''], ['MVP','홍길동','지점장','견본사업단','견본지점','','']]) },
  { name:'쓰는 법', rows:[['「상」 칸에 적는 것','나오는 장'],['3W','3W 시상']] },
  { name:'공지', rows:[['공지'],['견본 공지 한 줄']] },
  { name:'사업단리뷰', rows:[['사업단','단장','지난달 환산'],['견본사업단','홍길동','']] }
];

(async () => {
  sec('[1] 엑셀 한 벌 (5번)');
  const AH = fs.readFileSync(path.join(ROOT, 'app/awards.html'), 'utf8'), BH = fs.readFileSync(path.join(ROOT, 'app/banner.html'), 'utf8');
  const BB = fs.readFileSync(path.join(ROOT, 'app/banner-batch.js'), 'utf8'), XL = fs.readFileSync(path.join(ROOT, 'app/xl-mini.js'), 'utf8');
  is(/<script src="xl-mini\.js"><\/script>/.test(AH) && /<script src="xl-mini\.js"><\/script>/.test(BH), '두 화면 모두 xl-mini.js 를 싣는다');
  const READERS = ['bnbZipRead', 'bnbXlsxSheets', 'bnbXlsx', 'bnbCsv', 'bnbZip', 'bnbXlsxWrite', 'DecompressionStream'];
  is(READERS.slice(0, 6).every(f => new RegExp('function ' + f + '\\(').test(XL)), '엑셀 읽기 · 쓰기는 xl-mini.js 에 있다');
  const dupA = READERS.filter(f => new RegExp('function ' + f + '\\(|' + (f === 'DecompressionStream' ? 'new DecompressionStream' : '\\bfunction\\s+' + f + '\\b')).test(AH));
  const dupB = READERS.filter(f => new RegExp('function ' + f + '\\(|' + (f === 'DecompressionStream' ? 'new DecompressionStream' : '\\bfunction\\s+' + f + '\\b')).test(BB));
  is(!dupA.length, 'awards.html 에 엑셀 읽기가 또 없다' + (dupA.length ? ' — ' + dupA.join(',') : ''));
  is(!dupB.length, 'banner-batch.js 에도 없다' + (dupB.length ? ' — ' + dupB.join(',') : ''));
  const DK = fs.readFileSync(path.join(ROOT, 'app/awards-deck.js'), 'utf8');
  is(!/apex-logo|ART\.apex\b/.test(DK) && !fs.existsSync(path.join(ROOT, 'app/awards-art/apex-logo.png')), 'APEX 로고는 어느 장에도 안 들어간다 (판 X995 · 「에이팩스 로고 빼줘」)');
  is(/ontop:\s*'ontop-logo\.png'/.test(DK) && fs.existsSync(path.join(ROOT, 'app/awards-art/ontop-logo.png')) && /function apexLogos[\s\S]{0,200}ontopLogo\(/.test(DK) && /T\.apex && ART\.ontop\) crownC = ontopLogo/.test(DK), 'ONTOP 로고가 장마다 위 가운데 · MVP 영상에 들어간다 (판 X1029 · 「이게 온탑로고야. 프로그램에도 자동으로 넣어줘」)');
  is(/vendor\/pptxgen-[\d.]+\.bundle\.js/.test(AH) && /vendor\/mp4-muxer-[\d.]+\.js/.test(AH), 'PPT · MP4 셈틀은 우리 서버에서 (app/vendor · CDN 이 막혀도 돈다)');

  await new Promise(r => srv.listen(PORT, r));
  const br = await chromium.launch();
  const ctx = await br.newContext({ acceptDownloads: true, viewport: { width: 1280, height: 1000 } });
  const pg = await ctx.newPage();
  const errs = [], reqs = [];
  pg.on('pageerror', e => errs.push(e.message));
  await pg.route('**://**', (rt) => {
    const q = rt.request(); reqs.push({ m: q.method(), u: q.url() });
    return q.url().startsWith('http://127.0.0.1:' + PORT) ? rt.continue() : rt.abort();   /* 글꼴 CDN 은 막아도 돌아야 한다 */
  });
  await pg.goto('http://127.0.0.1:' + PORT + '/app/awards.html');
  await pg.waitForFunction(() => window.AWD && window.PptxGenJS && window.Mp4Muxer && window.bnbXlsxSheets);

  sec('[2] 양식 왕복');
  is(await pg.isDisabled('#awdGo'), '처음엔 만들기 단추가 꺼져 있다');
  is(await pg.isVisible('#awtBox') && !(await pg.isVisible('#awdTpl')), '★ 처음 길은 「바로 적기」 — 엑셀 칸은 탭 뒤에 (판 X988)');
  await pg.click('#awtTabs [data-m=xl]');
  const [d1] = await Promise.all([pg.waitForEvent('download'), pg.click('#awdTpl')]);
  const tplPath = path.join(require('os').tmpdir(), 'awd_tpl_' + process.pid + '.xlsx'); await d1.saveAs(tplPath);
  const tz = unzip(fs.readFileSync(tplPath)), wb = tz['xl/workbook.xml'].toString();
  const names = (wb.match(/<sheet [^>]*name="([^"]*)"/g) || []).map(t => t.match(/name="([^"]*)"/)[1]);
  is(names[0] === '수상자' && names.length <= 2, '진짜 .xlsx · 적는 시트는 하나 — ' + names.join(' · '));
  await pg.setInputFiles('#awdXl', tplPath);
  await pg.waitForFunction(() => window.awd && awd.parsed);
  const t1 = await pg.evaluate(() => ({ w3: awd.parsed.parts.w3.rows.length, cl: awd.parsed.parts.clubs.rows.length, mv: awd.parsed.parts.mvps.rows.length, bad: awd.parsed.rows.filter(r => r.why).length, sum: document.getElementById('awdSum').textContent, go: document.getElementById('awdGo').disabled }));
  is(t1.w3 === 1 && t1.cl === 2 && t1.mv === 2 && !t1.bad && !t1.go, '받은 양식을 그대로 다시 읽는다 (3W 1 · 클럽 2 · MVP 2 · 뺀 줄 0) — 「상」 칸으로 저절로 갈림');
  is(/예시 이름/.test(t1.sum), '예시 줄(홍길동)이 남아 있으면 알린다');
  const easy = await pg.evaluate(() => Array.from(document.querySelectorAll('input[type=text],input[type=number]')).filter(e => !e.closest('details') && !e.closest('#awtBox')).map(e => e.id));
  is(easy.length === 1 && easy[0] === 'awdOrg', '★ 쉬움 — 접힌 「더 바꾸기」 밖에 적을 칸은 본부 이름 하나 (' + easy.join(',') + ')');
  is(await pg.evaluate(() => !document.querySelector('details.more').open), '「더 바꾸기」 는 처음에 접혀 있다');
  fs.unlinkSync(tplPath);

  sec('[3] 지어내지 않는다');
  await pg.evaluate((S) => awdLoad(S, '점검 명단'), SHEETS);
  const P = await pg.evaluate(() => { const o = {}; Object.keys(awd.parsed.parts).forEach(k => { o[k] = awd.parsed.parts[k].rows.map(r => ({ n: r.name || r.unit || r.text, why: r.why })); });
    o.all = awd.parsed.rows.map(r => ({ n: r.name, why: r.why })); return o; });
  const why = (k, n) => (P[k].find(r => r.n === n) || {}).why;
  is(/주수/.test(why('w3', '빠진주수') || ''), '3W 주수가 비면 안 넣고 까닭을 적는다 — ' + why('w3', '빠진주수'));
  is(/숫자/.test(why('w3', '글자주수') || ''), '3W 주수가 숫자가 아니면 안 넣는다 — ' + why('w3', '글자주수'));
  is(/상/.test(why('all', '상없음') || ''), '「상」 칸이 비면 안 넣는다 (어느 장인지 짐작하지 않는다)');
  is(P.clubs.some(r => !r.n && /성함/.test(r.why || '')), '성함이 비면 안 넣는다');
  const shown = await pg.textContent('#awdList');
  is(/넣지 않음 — 「?(3W )?주수/.test(shown), '화면에 「넣지 않음 — 까닭」 이 선다');

  /* 만들기 — 단추로 (영상 끔 · 빠르게) */
  await pg.evaluate(() => { ['awdVideo', 'awdFxOpen', 'awdFxTier', 'awdFxClose'].forEach(id => { document.getElementById(id).checked = false; }); });   /* 영상만 끔 — 효과 · 넘김은 그대로 ([5] 가 잰다) */
  const reqBefore = reqs.length;
  const [d2] = await Promise.all([pg.waitForEvent('download', { timeout: 120000 }), pg.click('#awdGo')]);
  const deckPath = path.join(require('os').tmpdir(), 'awd_deck_' + process.pid + '.pptx'); await d2.saveAs(deckPath);
  await pg.waitForTimeout(300); const warnTxt = await pg.textContent('#awdWarns');
  const madeReqs = reqs.slice(reqBefore);
  const z = unzip(fs.readFileSync(deckPath)), SL = slidesOf(z), ALL = SL.map(s => textOf(s.x)).join(' | ');
  /* 장의 바탕 그림 — [7] 에서 빛깔을 본다 */
  const bgOf = (sl) => { const m = sl && sl.x.match(/<p:bg>[\s\S]*?r:embed="(rId\d+)"/); if (!m) return null; const t = (sl.rel.match(new RegExp('Id="' + m[1] + '"[^>]*Target="([^"]+)"')) || [])[1]; const b = t && z['ppt/' + t.replace(/^\.\.\//, '')]; return b ? 'data:image/jpeg;base64,' + b.toString('base64') : null; };
  const divOf = (t) => SL.find(s => new RegExp('descr="' + t + '"').test(s.x) && !NM.concat('왕관예시').some(n => textOf(s.x).includes(n)));
  const bgRoyal = bgOf(divOf('ROYAL CLUB')), bgNob = bgOf(divOf('NOBLESS CLUB'));
  fs.unlinkSync(deckPath);
  is(!/빠진주수|글자주수|상없음/.test(ALL), '뺀 줄의 이름은 PPT 어디에도 없다');
  const tierAt = (t) => SL.findIndex(s => new RegExp('descr="' + t + '"').test(s.x));
  is(tierAt('NOBLESS CLUB') >= 0 && tierAt('NOBLESS CLUB') < tierAt('ROYAL CLUB'), '등급 차례를 안 적어도 NOBLESS → ROYAL (엑셀엔 ROYAL 을 먼저 적었음)');
  const w3Slide = SL.find(s => /직함없음/.test(textOf(s.x)));
  is(w3Slide && !/직함없음\s*지점장|지점장\s*직함없음/.test(textOf(w3Slide.x)), '직함이 비면 비운 채로 — 「지점장」 을 채우지 않는다');
  const mvpSlide = SL.find(s => /홍길동 지점장/.test(textOf(s.x)) && /MVP/.test(s.x));
  is(!!mvpSlide && textOf(mvpSlide.x).trim().split(/\s+\|\s+|\s{2,}/).length >= 1 && !/업적/.test(textOf(mvpSlide.x)), '업적이 비면 업적 글이 안 선다');
  is(/환산 —/.test(ALL), '사업단 리뷰 — 모르는 숫자는 「—」 (0 으로 채우지 않는다)');

  sec('[4] 사람이 다 들어간다');
  is(NM.every(n => ALL.includes(n)) && ALL.includes('왕관예시') && ALL.includes('견본지점'), '넣은 이름 ' + (NM.length + 2) + '개가 전부 PPT 에 있다 (새긴 그림의 대체 글 · 발표자 메모)');
  const nob = SL.filter(s => (s.x.match(/descr="NOBLESS CLUB"/g) || []).length && NM.some(n => textOf(s.x).includes(n)));
  const per = nob.map(s => NM.filter(n => textOf(s.x).includes(n)).length);
  is(nob.length === 2 && per.every(c => c <= 12) && per.reduce((a, b) => a + b, 0) === NM.length, 'NOBLESS 14분 → 두 장에 고르게 (' + per.join(' + ') + ') · 한 장 12분 넘지 않음');
  is(SL.some(s => /descr="ROYAL CLUB"/.test(s.x) && /왕관예시/.test(textOf(s.x))), '맨 위 등급(ROYAL)도 선다');
  is(/견본 공지 한 줄/.test(ALL), '공지 시트가 들어간다');
  const eng = SL.filter(s => /descr="홍길순 TFA · /.test(s.x));
  is(eng.length > 0 && eng.every(s => !/홍길순/.test(runsOf(s.x))), '★ 이름은 무대와 같은 명조 금속 그림으로 새긴다 — 맑은 고딕 글로 떠 있지 않다 (판 X993)');
  is(NM.every(n => SL.some(s => new RegExp('descr="' + n + '[^"]*"').test(s.x))), '새긴 이름마다 대체 글에 「성함 직함 · 소속」 이 남는다 (읽어 주기 · 찾기)');
  is(!SL.some(s => /C0FFE[12]/.test(s.x)), '표식 색(C0FFE1·C0FFE2)이 하나도 안 남았다');

  const sr = await pg.evaluate(() => AWD.serifReady());
  is(sr || /명조/.test(warnTxt), '명조를 못 받으면 그렇다고 알린다 (조용히 고딕으로 새기지 않는다) — ' + (sr ? '받음' : '못 받음 · 알림'));

  sec('[5] 발표자 보기 — 클릭 애니메이션 없음 · 넘김만');
  is(SL.every(s => /<p:transition\b[^>]*>[\s\S]*?<\/p:transition>/.test(s.x)), '장마다 넘김이 있다 — ' + SL.length + '장');
  is(!SL.some(s => /<p:bldLst>|presetClass="(emph|exit|path)"|nodeType="clickEffect"/.test(s.x)), '클릭 애니메이션이 하나도 없다 (누를 때 뜨는 것 0)');
  const nodesOf = (x) => (x.match(/<p:cTn id="\d+" presetID="\d+" presetClass="entr"[^>]*>/g) || []);
  const fxSl = SL.filter(s => nodesOf(s.x).length);
  is(fxSl.length >= SL.length / 2 && fxSl.every(s => nodesOf(s.x).every(n => /nodeType="(afterEffect|withEffect)"/.test(n)) && /<p:cond evt="onBegin" delay="0"><p:tn val="2"\/><\/p:cond>/.test(s.x)),
    '등장 효과는 모두 저절로 (After/With Previous · 장이 열리면 시작) — 효과 있는 장 ' + fxSl.length + '/' + SL.length);
  is(SL.every(s => (s.x.match(/name="awd-(title|photo|band|name|line)-\d+"/g) || []).length === nodesOf(s.x).length), '이름표 붙은 그림 하나마다 효과 하나 (빠지거나 겹치지 않는다)');
  const fancy = SL.filter(s => /<mc:AlternateContent\b/.test(s.x));
  is(fancy.length >= 3 && fancy.every(s => /<mc:Choice [^>]*Requires="p1[45]">\s*<p:transition\b[\s\S]*?<\/mc:Choice>\s*<mc:Fallback>\s*<p:transition\b/.test(s.x)),
    '화려한 넘김(프레스티지·커튼·반짝·번쩍) ' + fancy.length + '장 — 모두 페이드로 물러설 자리(mc:Fallback)가 있다');
  is(/prst="prestige"/.test(SL[0].x), '표지는 프레스티지로 연다');

  sec('[8] 서버로 안 나간다');
  is(madeReqs.length === 0, '만드는 동안 요청 0 — ' + madeReqs.length + (madeReqs.length ? ' · ' + madeReqs[0].u.slice(0, 60) : ''));

  sec('[6] MVP 소개 영상');
  await pg.evaluate(() => { document.getElementById('awdVideo').checked = true; });
  const r6 = await pg.evaluate(async () => {
    const D = awdData(); const o = await AWD.build(D, { theme: 'noir', video: true, fx: { open: true, tier: true, close: true } });
    const u8 = new Uint8Array(await o.blob.arrayBuffer()); let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
    return { b64: btoa(s), videos: o.videos, clips: o.clips, audio: o.videoAudio, how: o.videoHow, warns: o.warns, mvps: D.mvps.length, tiers: new Set(D.clubs.map(p => p.tier)).size, wc: !!(await AWD.wcSupport()) };
  });
  const vz = unzip(Buffer.from(r6.b64, 'base64')), VS = slidesOf(vz);
  const kindIdx = (k) => VS.map((s, i) => new RegExp('name="awd-vid-' + k + '-').test(s.x) ? i : -1).filter(i => i >= 0);
  const vidIdx = kindIdx('mvp'), allVid = VS.map((s, i) => /<a:videoFile\b/.test(s.x) ? i : -1).filter(i => i >= 0);
  is(r6.videos === r6.mvps && vidIdx.length === r6.mvps, 'MVP 부문마다 영상 한 편 — ' + vidIdx.length + '/' + r6.mvps);
  is(vidIdx.every(i => VS[i + 1] && /MVP/.test(VS[i + 1].x) && !/<a:videoFile\b/.test(VS[i + 1].x)), '영상 장 바로 다음이 발표 장');
  is(allVid.every(i => /presetClass="mediacall"[\s\S]*cmd="playFrom\(0\.0\)"/.test(VS[i].x) && /<p:cMediaNode\b/.test(VS[i].x) && /nodeType="afterEffect"/.test(VS[i].x)), '영상은 모두 장이 열리면 저절로 튼다 (누르지 않아도) — ' + allVid.length + '편');
  const op = kindIdx('open'), tv = kindIdx('tier'), cl = kindIdx('close');
  is(op.length === 1 && op[0] === 0 && /AWARDS/.test(textOf(VS[1].x)) && /prst="prestige"/.test(VS[1].x), '오프닝 영상은 맨 앞 — 바로 다음이 표지');
  is(tv.length === r6.tiers && tv.every(i => VS[i + 1] && !/<a:videoFile\b/.test(VS[i + 1].x) && /<p:pic>/.test(VS[i + 1].x)), '등급마다 입장 영상 한 편 — 그 등급 표지 바로 앞 (' + tv.length + '/' + r6.tiers + ')');
  is(cl.length === 1 && cl[0] === VS.length - 1 && /repeatCount="indefinite"/.test(VS[cl[0]].x) && /CONGRATULATIONS/.test(textOf(VS[cl[0]].x)), '마지막 장 — 축하 글 뒤에서 불꽃이 되풀이된다 (멈추지 않는다)');
  const esc = await pg.evaluate(async () => {   /* 같은 무대 · 같은 글자 — 등급 높이(L)만 바꾼다 */
    const T = AWD.THEMES.apex, D = { year: 2026, monthEn: 'DECEMBER', brand: 'ONTOP', org: '견본본부', month: 12 };
    const lv = [0, 0.5, 1].map(L => AWD._clips.tier(T, D, 'ROYAL CLUB', 'navySpot', 3, L)), lum = [], rms = [];
    for (const c of lv) {
      const cv = document.createElement('canvas'); cv.width = 1280; cv.height = 720; const x = cv.getContext('2d'); let s = 0, n = 0;
      for (const t of [c.hit + 0.25, c.hit + 0.9, c.hit + 1.6]) { c.frame(x, t); const d = x.getImageData(0, 0, 1280, 720).data; for (let i = 0; i < d.length; i += 4 * 97) { s += d[i] + d[i + 1] + d[i + 2]; n++; } }
      lum.push(Math.round(s / n));
      const oac = new OfflineAudioContext(2, Math.round(48000 * c.dur), 48000); c.audio(oac, oac.destination, 0); const bf = await oac.startRendering(), ch = bf.getChannelData(0);
      let q = 0; const a = Math.round(48000 * (c.hit + 1.0)), e = Math.round(48000 * (c.dur - 0.6)); for (let i = a; i < e; i++) q += ch[i] * ch[i]; rms.push(+Math.sqrt(q / (e - a)).toFixed(4));
    }
    return { dur: lv.map(c => c.dur), lum, rms };
  });
  const up = (a, k) => a[1] > a[0] * k && a[2] > a[1] * k;
  is(up(esc.dur, 1.05), '등급이 오를수록 입장 영상이 길다 — ' + esc.dur.join(' → ') + '초');
  is(up(esc.lum, 1.08), '등급이 오를수록 화면이 화려하다 (빛·불꽃 밝기 ' + esc.lum.join(' → ') + ')');
  is(up(esc.rms, 1.05) && esc.rms[2] > esc.rms[0] * 1.5, '등급이 오를수록 소리가 웅장하다 (「쿵」 뒤 소리 크기 ' + esc.rms.join(' → ') + ')');
  const mp4n = Object.keys(vz).filter(n => /^ppt\/media\/.*\.mp4$/.test(n));
  const relMp4 = (i) => { const t = i == null ? null : (VS[i].rel.match(/Target="\.\.\/media\/([^"]+\.mp4)"/) || [])[1]; return t ? vz['ppt/media/' + t] : null; };
  const mp4 = relMp4(vidIdx[0]) || Buffer.alloc(0);   /* 소리 있는 MVP 영상으로 잰다 (불꽃은 소리가 없다) */
  const at = (t) => mp4.indexOf(Buffer.from(t));
  /* 이 브라우저가 H.264 를 빨리 구울 수 있으면(WebCodecs) 반드시 그 길 · 그냥 MP4.
     못 구우면(CI 의 Playwright 크롬이 그렇습니다 — 2026-12-16 #1128) 녹화 길로 가되 「조각 MP4 라 안 열릴 수 있다」 고 <b>알려야</b> 합니다.
     둘 다 받는 것이 아니라 <b>브라우저마다 정해진 하나</b>만 받습니다 — 구울 수 있는데 녹화로 가면 빨간불 (8번) */
  is(mp4n.length === r6.mvps + r6.tiers + 2 && r6.clips === mp4n.length && at('ftyp') >= 0, 'MP4 — MVP ' + r6.mvps + ' + 등급 ' + r6.tiers + ' + 오프닝 · 불꽃 = ' + mp4n.length + '편');
  const cm = relMp4(cl[0]); is(!!cm && cm.indexOf(Buffer.from('mp4a')) < 0 && cm.indexOf(Buffer.from('Opus')) < 0, '불꽃 영상은 소리 없이 (발표자 말소리를 덮지 않는다)');
  if (r6.wc) is(r6.how === 'webcodecs' && at('moov') >= 0 && at('moov') < at('mdat') && at('moof') < 0, 'H.264 를 구울 수 있는 브라우저 → 그냥 MP4 — moov 가 앞 · 조각(moof) 아님 (' + r6.how + ')');
  else is(r6.how === 'recorder' && (r6.warns || []).some(w => /조각 MP4/.test(w)), 'H.264 를 못 굽는 브라우저 → 녹화로 대신하고 「조각 MP4 라 안 열릴 수 있다」 고 알린다 (' + r6.how + ')');
  is(at('avc1') >= 0 || at('avcC') >= 0, '그림은 H.264');
  const aac = at('mp4a') >= 0, warned = (r6.warns || []).some(w => /AAC/.test(w));
  is(aac ? !warned : warned, '소리 ' + (aac ? 'AAC — 알릴 것 없음' : (r6.audio || '없음') + ' — 「AAC 로 못 만들었다」 고 알린다'));

  sec('[7] 테마 여섯 · 기본 APEX');
  const th = await pg.evaluate(() => AWD.THEME_KEYS.map(k => { const c = AWD.background(AWD.THEMES[k], 'cover', 1), x = document.createElement('canvas'); x.width = 8; x.height = 8; x.getContext('2d').drawImage(c, 0, 0, 8, 8); return Array.from(x.getContext('2d').getImageData(0, 0, 8, 8).data).join(','); }));
  is(th.length === 6 && new Set(th).size === 6, '테마 여섯 — 바탕이 서로 다르다');
  const tb = await pg.$$eval('#awdThemes button', bs => bs.map(b => b.getAttribute('data-v') + ':' + b.getAttribute('aria-pressed')));
  is(tb.length === 6 && tb[0] === 'apex:true', '화면에 테마 여섯 칸 · 맨 앞 APEX 가 기본으로 골라져 있다 — ' + tb[0]);
  const art = await pg.evaluate(async () => ({ miss: await AWD.loadArt(), have: Object.keys(AWD.ART).length }));
  const artFiles = fs.readdirSync(path.join(ROOT, 'app/awards-art'));
  is(art.miss.length === 0 && art.have === 9 && artFiles.length === 9, 'APEX 바탕·로고 그림 아홉을(APEX 로고는 판 X995 에서 빼고 ONTOP 로고를 판 X1029 에 넣음) 우리 서버(app/awards-art)에서 다 받는다' + (art.miss.length ? ' — 못 받음 ' + art.miss.join(',') : ''));
  const tone = await pg.evaluate(async (us) => Promise.all(us.map(u => new Promise(res => { if (!u) return res(null); const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = 48; c.height = 27; const x = c.getContext('2d'); x.drawImage(im, 0, 0, 48, 27); const d = x.getImageData(0, 0, 48, 27).data; let r = 0, b = 0; for (let i = 0; i < d.length; i += 4) { r += d[i]; b += d[i + 2]; } res({ r: r / (d.length / 4), b: b / (d.length / 4) }); }; im.onerror = () => res(null); im.src = u; }))), [bgRoyal, bgNob]);
  is(!!tone[0] && tone[0].r > tone[0].b * 1.25, '기본(APEX)으로 만든 PPT — 맨 위 등급(ROYAL) 장은 금빛 실크 (따뜻한 빛 ' + (tone[0] ? Math.round(tone[0].r) + '/' + Math.round(tone[0].b) : '없음') + ')');
  is(!!tone[1] && tone[1].b > tone[1].r * 1.1, '맨 아래 등급(NOBLESS) 장은 남색 무대 (찬 빛 ' + (tone[1] ? Math.round(tone[1].r) + '/' + Math.round(tone[1].b) : '없음') + ')');

  sec('[9] 사진 짝');
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');
  await pg.setInputFiles('#awdPh', [
    { name: 'g1.png', mimeType: 'image/png', buffer: png },               /* 「사진 파일」 칸 → 홍길동(3W) */
    { name: '김예시_프로필.png', mimeType: 'image/png', buffer: png },     /* 이름으로 */
    { name: '이예시.png', mimeType: 'image/png', buffer: png }, { name: '이예시 (2).png', mimeType: 'image/png', buffer: png },   /* 둘 — 안 고름 */
    { name: 'IMG_0001.png', mimeType: 'image/png', buffer: png }]);
  /* 사진은 고르는 순간 HEIC 인지 한 번 보고(판 X1098 · heic-fix.js) 들어옵니다 — 다 들어올 때까지 기다립니다 */
  await pg.waitForFunction(() => awd.files.length === 5, null, { timeout: 30000 });
  const m9 = await pg.evaluate(() => { const f = (k, n) => awd.parsed.parts[k].rows.find(r => r.name === n);
    return { file: awdPhotoFor(f('w3', '홍길동')).how, name: awdPhotoFor(f('clubs', '김예시')).how, dup: awdPhotoFor(f('clubs', '이예시')).how, miss: awdPhotoFor(f('clubs', '박예시')).how,
      sel: document.querySelectorAll('#awdList select[data-k]').length, dataPhoto: !!awdData().clubs.find(p => p.name === '김예시').photo, noPhoto: !awdData().clubs.find(p => p.name === '이예시').photo }; });
  is(m9.file === 'file', '「사진 파일」 칸 이름으로 짝');
  is(m9.name === 'name' && m9.dataPhoto, '파일 이름 속 성함으로 짝 → PPT 로 넘어간다');
  is(m9.dup === 'dup' && m9.noPhoto, '성함이 든 사진이 둘이면 고르지 않는다');
  is(m9.miss === 'miss' && m9.sel > 0, '짝 없으면 고르는 칸이 선다');

  sec('[11] ✍️ 엑셀 없이 바로 적기 (판 X988)');
  const L = await pg.evaluate(() => [awtLine('홍길동 50 지점장 견본사업단 견본지점', true), awtLine('홍길순\tTFA\t견본지점', false), awtLine('50주 김예시', true)]);
  is(L[0].name === '홍길동' && L[0].weeks === '50' && L[0].title === '지점장' && L[0].unit === '견본사업단' && L[0].branch === '견본지점', '한 줄을 성함 · 주수 · 직함 · 사업단 · 지점으로 가른다 — ' + JSON.stringify(L[0]));
  is(L[1].name === '홍길순' && L[1].title === 'TFA' && L[1].branch === '견본지점', '엑셀에서 붙여 넣은 줄(탭)도 읽는다');
  is(L[2].name === '김예시' && L[2].weeks === '50', '「50주」 가 앞에 와도 주수 · 성함은 뒤');
  await pg.click('#awtTabs [data-m=type]');
  await pg.evaluate(() => { awt.groups = AWT_START.map(g => ({ award: g.award, text: '' })); awtPaint(); });
  const ta = (i) => '#awtBox .awt-g[data-i="' + i + '"] .awt-t';
  await pg.fill(ta(0), '홍길동 50 지점장 견본지점\n주수없음 지점장');
  await pg.fill(ta(1), '홍길순 TFA 견본지점\n김예시 TFA 견본지점');
  await pg.fill(ta(3), '이예시 지점장 견본사업단 견본지점');
  await pg.fill(ta(5), '박예시 지점장');
  await pg.waitForFunction(() => awd.parsed && awd.parsed.rows.length === 6);
  const T = await pg.evaluate(() => { const ok = k => awd.parsed.parts[k].rows.filter(r => !r.why); const D = awdData();
    return { w3: ok('w3').length, cl: ok('clubs').length, mv: ok('mvps').length, tiers: D.tiers, roy: (D.clubs.find(p => p.name === '이예시') || {}).unit, go: document.getElementById('awdGo').disabled, list: document.getElementById('awdList').textContent }; });
  is(T.w3 === 1 && T.cl === 3 && T.mv === 1 && !T.go, '칸에 적은 그대로 명단이 선다 (3W 1 · 클럽 3 · MVP 1) · 만들기 단추가 켜진다');
  is(T.tiers.join('>') === 'NOBLESS CLUB>ROYAL CLUB' && T.roy === '견본사업단', '비운 등급(PREMIUM)은 장을 안 세우고 · 사업단이 PPT 로 넘어간다 — ' + T.tiers.join('>'));
  is(/「3W」 칸 2번째 줄 넣지 않음 — 「3W 주수」/.test(T.list), '주수가 빠진 줄은 넣지 않고 「어느 칸 몇 번째 줄」 인지 말한다 (지어내지 않음 · 1번)');
  await pg.setInputFiles('#awdPh', [{ name: 'IMG_0001.png', mimeType: 'image/png', buffer: png }]);
  await pg.waitForFunction(() => awd.files.length === 1 && document.querySelectorAll('#awdList select[data-k]').length > 0);
  await pg.evaluate(() => { const s = Array.from(document.querySelectorAll('#awdList select[data-k]')).find(x => /박예시/.test(x.getAttribute('data-k'))); s.value = '0'; s.dispatchEvent(new Event('change', { bubbles: true })); });
  await pg.fill(ta(2), '정예시 지점장 견본지점');
  await pg.waitForFunction(() => awd.parsed && awd.parsed.rows.length === 7);
  is(await pg.evaluate(() => !!(awdData().mvps.find(p => p.name === '박예시') || {}).photo), '골라 준 사진이 더 적어도 안 풀린다 (줄 번호가 아니라 상 · 성함으로 기억)');
  await pg.fill('#awdOrg', '견본본부');
  await pg.waitForTimeout(400);
  await pg.reload(); await pg.waitForFunction(() => window.awt && awt.groups && window.awd && awd.parsed, null, { timeout: 8000 }).catch(() => {});   /* 안 남으면 명단이 안 선다 — 터지지 말고 아래에서 운다 */
  const R = await pg.evaluate(() => ({ t: document.querySelector('#awtBox .awt-g[data-i="1"] .awt-t').value, org: document.getElementById('awdOrg').value, n: awd.parsed ? awd.parsed.rows.length : 0 }));
  is(/홍길순/.test(R.t) && R.org === '견본본부' && R.n === 7, '적은 것이 이 기기에 남는다 — 다시 열면 그대로 (다음 달엔 고칠 줄만)');
  is(!errs.length, '바로 적기 중 화면 오류 0' + (errs.length ? ' — ' + errs[0] : ''));
  await pg.evaluate(() => localStorage.removeItem('apex_awards_draft_v1'));

  sec('[10] 도구 메뉴');
  const IX = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
  /* 판 X1095 — 시상식 PPT 는 🏆 회사 시상 한 판 안으로 들어갔습니다(3W 축하 배너와 같이). 지킬 것은 <b>메뉴에서 가는 길</b>입니다.
     판을 실제로 눌러 오가는 것은 check-awardhub 가 잽니다 */
  is(/\{id:'awards_ppt',[^}]*title:'시상식 PPT'/.test(IX), 'TABS 에 「시상식 PPT」 (찾기 · 옛 주소)');
  const hub = (IX.match(/org_hub:\{band:1[\s\S]*?\]\}\]\},/) || [''])[0];
  is(/\{id:'award_hub',d:'[^']*시상식 PPT[^']*'\}/.test(hub), '🏢 팀 운영 — 축하 · 기록 칸의 🏆 회사 시상에 「시상식 PPT」 가 섭니다');
  is(/\bawards_ppt:'run'/.test(IX) && /else if\(tab==='awards_ppt'\)dyn\.innerHTML=renderAwardsPptPage\(\);/.test(IX) && /function renderAwardsPptPage\(\)\{ return renderAwardHubPage\('awards'\); \}/.test(IX), '옛 화면(awards_ppt)도 같은 판을 시상식 쪽으로 연다');
  const awh = (IX.match(/var AWH_ITEMS=\{[\s\S]*?\n\};/) || [''])[0];
  is(/awards:\{[^}]*src:'awards\.html'/.test(awh), '몸은 awards.html 한 파일');

  sec('[0] 화면 오류');
  is(!errs.length, '화면 오류 0' + (errs.length ? ' — ' + errs[0] : ''));

  await br.close(); srv.close();
  console.log('\n' + (bad ? '✗ ' + bad + '가지 어긋남' : '✓ 시상식 PPT — 모두 통과'));
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
