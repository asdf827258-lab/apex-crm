/* 📄 제안서 읽기 — 한화손해보험 꼴 · 못 읽은 줄은 「못 읽음」 (판 X606)

   사장님 말씀 2026-11-29 「제안서 단어 못 읽는것들 한화손해보험같은 경우는 글씨가 달라서 못 읽는것들은 못 읽었다고 체크해서 알려줘」.

   이 PC 의 PDF 161개(한화손보 7부 포함)를 같은 pdf.js 로 뽑아 보니 글꼴 때문에 깨진 글자는 0건이었다.
   한화에서 틀린 것은 <b>표 꼴</b>이었다. 실제 고객 서류는 저장소에 넣지 않는다 — 틀렸던 <b>모양</b>만 흉내 낸 가짜 제안서를 이 자가 PDF 로 만든다.

     [1] 순번이 다른 줄에 있어도 「4대유사암진단비」 의 4 를 떼지 않는다
     [2] 「- 」 세부 줄을 담보로 읽는다 — 「암진단및치료비 10,100만원」(묶음 합계)이 아니라 암진단비 100 · 비급여 항암 5,000.
         4대유사암 세부 20 × 4 는 서로 대신하는 것이라 20 하나(80 아님)
     [3] 만기 칸이 꺾여도(「100세만기 / 전기납 /」 「20년갱신」) 다음 담보 이름에 안 붙는다
     [4] 아래 「가입담보 및 보장내용」 표를 또 읽지 않는다(「김OO님의가입담보보장내용272.」 같은 이름이 안 생긴다)
     [5] 표 안에 금액이 있는데 못 만든 줄 · 글꼴이 숨긴 글자(U+E000~F8FF)가 든 줄 → 빨간 「❌ 못 읽은 줄」 칸에 원문 그대로 · 넣지 않는다
     [6] 되돌리면 빨간불 — 세부 줄을 다시 버리면 [2] 가 깨진다
     [7] 조용한가
     [8] 「신깁스치료비」 + 「깁스치료비」 · 「5대골절수술비」 + 「골절수술비」 는 따로 붙는 특약 — 더한다 (판 X611)   */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url'), os = require('os');
const ROOT = process.cwd();
const BA = fs.readFileSync(path.join(ROOT, 'app/ba.html'), 'utf8');
let OVR = null;   /* [6] 되돌린 판 */
const srv = http.createServer((rq, rs) => {
  let p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  if (p === '/app/ba.html' && OVR) { rs.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); rs.end(OVR); return; }
  let f = path.join(ROOT, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': /\.js$/.test(f) ? 'text/javascript; charset=utf-8' : 'text/html; charset=utf-8' });
  fs.createReadStream(f).pipe(rs);
});
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = (t) => console.log('\n' + t);
const doc = (ps) => '<!doctype html><html lang="ko"><meta charset="utf-8"><body style="font-family:sans-serif;font-size:11px;padding:24px">' +
  ps.map(p => '<p style="margin:3px 0">' + p + '</p>').join('') + '</body></html>';

/* 한화 꼴 — 위 「가입담보목록」 + 아래 「가입담보 및 보장내용」(같은 담보 + 설명 문장) */
const HANWHA = doc([
  '한화 더건강한 한아름종합보험 무배당2604', '보험회사 한화손해보험(주)', '보험기간 100세만기/25년납', '보험료 79,431원',
  '홍길동님의 가입담보목록',
  '순번 가입담보 가입금액 보험료 만기/납기',
  '1 보통약관(상해사망) 100만원 90원 100세만기 / 25년납',
  '2 보험료납입면제대상보장(8대사유) 10만원 421원 100세만기 / 25년납',
  '66',
  '4대유사암진단비 80만원 69원 100세만기 / 25년납',
  '- 4대유사암진단비(기타피부암) 20만원 15원', '- 4대유사암진단비(제자리암) 20만원 28원',
  '- 4대유사암진단비(경계성종양) 20만원 13원', '- 4대유사암진단비(갑상선암) 20만원 13원',
  '209',
  '암진단및치료비 10,100만원 5,761원 100세만기 / 25년납',
  '- 암진단및치료비(암(4대유사암제외)진단비) 100만원 2,259원',
  '- 암진단및치료비(비급여(전액본인부담급여포함)암(4대유사암제외)항암복합치료비(연간1',
  '회한))', '5,000만원 3,486원',
  '330 암(4대유사암제외)특정항암호르몬약물허가치료비(연간1회한)(갱신형) 200만원 1,608원',
  '100세만기 / 전기납 /', '20년갱신',
  '397',
  '뇌혈관질환진단비 1,000만원 2,000원 100세만기 / 25년납',
  '500 상해80%미만후유장해 1,000만원 300원 100세만기 / 25년납',
  '600 \uE012\uE013\uE014수술비 300만원 100원 100세만기 / 25년납',
  '홍길동님 보장보험료 합계 : 79,431 원',
  '가입담보 및 보장내용 가입금액 보험료 만기/납기',
  '홍길동님의가입담보보장내용',
  '272. 하이클래스III암(4대유사암제외)항암방사선치료비(연간1회한) 2,000만원 960원',
  '보험기간 중 약관에서 정한 암으로 진단확정된 경우 보험가입금액 지급'
]);

(async () => {
  await new Promise(r => srv.listen(0, r));
  const port = srv.address().port;
  const br = await chromium.launch();
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ppmiss-'));
  const mk = await br.newPage(); const f = path.join(tmp, 'hanwha.pdf');
  await mk.setContent(HANWHA); await mk.pdf({ path: f, format: 'A4' }); const B64 = fs.readFileSync(f).toString('base64'); await mk.close();

  async function run() {
    const pg = await br.newPage({ viewport: { width: 1440, height: 900 } });
    await pg.route('**://**', r => { const u = r.request().url();
      return (u.indexOf('127.0.0.1:' + port) >= 0 || /cdnjs\.cloudflare\.com\/ajax\/libs\/pdf\.js\//.test(u)) ? r.continue() : r.abort(); });
    const errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.goto('http://127.0.0.1:' + port + '/app/ba.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForTimeout(800);
    await pg.evaluate(() => { localStorage.clear(); doSample(); go('edit'); });
    const R = await pg.evaluate(async (b64) => {
      const bin = atob(b64), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++)u[i] = bin.charCodeAt(i);
      let txt = await extractPdfText(new File([u], 'hanwha.pdf', { type: 'application/pdf' }));
      /* 크롬 PDF 는 사용자 영역 글자(U+E000~)를 글자로 못 박는다 — 실제 「숨긴 글자」 PDF 와 같은 꼴을 글에 그대로 넣는다 */
      if (!/[\uE000-\uF8FF]/.test(txt)) txt = txt.replace(/600\s+(\S*)수술비/, '600 \uE012\uE013\uE014수술비');
      const P = ppParse(txt, 'hanwha.pdf'); window.__PP = { P: P, name: 'hanwha.pdf' }; ppSet(ppPreview());
      const on = {}; P.rows.filter(r => r.on).forEach(r => { on[r.k] = (on[r.k] || 0) + r.v; });
      const box = document.querySelector('.ppmiss');
      return { co: P.co, on, raws: P.rows.concat(P.ext, P.other).map(r => r.raw), miss: (P.miss || []).map(m => m.raw + ' | ' + m.why),
        bundle: P.bundle || [], garb: P.garb, box: box ? box.textContent : '', chip: (document.querySelector('.ppc') || {}).textContent || '' };
    }, B64);
    await pg.close(); return { R, errs };
  }
  const { R, errs } = await run();

  head('[1] 「4대유사암진단비」 의 4 를 떼지 않는다');
  is(R.co === '한화손해보험', '회사 — ' + R.co);
  is(R.raws.some(r => /^4대유사암진단비\(기타피부암\)/.test(r)) && !R.raws.some(r => /^대유사암/.test(r)), '「4대유사암진단비(…)」 그대로 — 「대유사암진단비」 없음');

  head('[2] 「- 」 세부 줄을 담보로 · 묶음 합계는 빼고');
  is(R.on.cancer === 100, '「- 암진단및치료비(암(4대유사암제외)진단비) 100만원」 → <일반암 진단 100만원> — ' + R.on.cancer);
  is(R.on.cantxN === 5000, '꺾인 세부 줄 「…항암복합치료비(연간1 / 회한)) 5,000만원」 → 비급여 항암 5,000만원 — ' + R.on.cantxN);
  is(R.on.cancer2 === 20, '4대유사암 세부 20 × 4 → <유사암 진단 20만원 하나>(80 아님) — ' + R.on.cancer2);
  is(R.bundle.some(b => /^암진단및치료비 · 10,100만원/.test(b)) && !R.raws.some(r => /^암진단및치료비 · 10,100/.test(r)), '묶음 합계 「암진단및치료비 10,100만원」 은 담보로 안 넣고 따로 알린다');
  is(/묶음 합계 줄/.test(R.chip), '요약 줄에 「묶음 합계 줄 … 세부 줄로 나눠 읽었습니다」');

  head('[3] 꺾인 만기 칸이 다음 이름에 안 붙는다');
  is(R.raws.some(r => /^뇌혈관질환진단비 · 1,000만원/.test(r)) && !R.raws.some(r => /만기\s*\/|갱신뇌혈관/.test(r)), '「100세만기 / 전기납 / 20년갱신」 다음 줄 → 「뇌혈관질환진단비」 그대로');
  is(R.on.brain === 1000, '뇌혈관질환 진단 1,000만원 — ' + R.on.brain);

  head('[4] 아래 「가입담보 및 보장내용」 표를 또 읽지 않는다');
  is(!R.raws.some(r => /님의가입담보|보장내용\d|^\.\s/.test(r)), '「홍길동님의가입담보보장내용272.」 같은 이름이 없다');
  is(!R.raws.some(r => /하이클래스/.test(r)), '보장내용 표에만 있는 줄은 넣지 않는다(위 목록이 기준)');

  head('[5] 못 읽은 줄 — 빨간 칸에 원문 그대로');
  is(R.miss.some(m => /상해80%미만후유장해/.test(m)), '표 안 「상해80%미만후유장해 1,000만원」(설명 문장 거름에 걸림) → 못 읽은 줄');
  is(R.garb >= 3 && R.miss.some(m => /[\uE000-\uF8FF]/.test(m) && /글꼴/.test(m)), '글꼴이 숨긴 글자 ' + R.garb + '개 · 그 줄은 「글꼴이 글자를 숨겨 깨졌습니다」');
  is(!R.raws.some(r => /[\uE000-\uF8FF]/.test(r)), '깨진 줄은 담보로 넣지 않는다');
  is(/못 읽은 줄/.test(R.box) && /넣지 않았습니다/.test(R.box) && /상해80%미만후유장해/.test(R.box), '미리보기에 빨간 「❌ 제안서에서 못 읽은 줄 … 넣지 않았습니다」 칸 · 원문 줄이 보인다');
  is(/못 읽은 줄/.test(R.chip), '요약 줄에도 「❌ 못 읽은 줄 N」');

  head('[6] 되돌리면 빨간불 — 세부 줄을 다시 버리면');
  const a = "      if(sub){name=ppUnwrap(name.replace(/^[-–]\\s*/,''),rows[par].name);rows[par].bundle=true;}\n      else if(";
  if (BA.indexOf(a) < 0 && BA.indexOf(a.replace(/\n/g, '\r\n')) < 0) { is(false, '되돌릴 자리를 못 찾았습니다(ppTables 세부 줄)'); }
  else {
    OVR = BA.replace(a, '      if(sub)continue;\n      else if(').replace(a.replace(/\n/g, '\r\n'), '      if(sub)continue;\r\n      else if(');
    const X = await run(); OVR = null;
    is(X.R.on.cancer !== 100 || X.R.on.cancer2 === 80 || X.R.on.cantxN !== 5000, '세부 줄을 버린 판은 [2] 가 틀린다 — 일반암 ' + X.R.on.cancer + ' · 유사암 ' + X.R.on.cancer2 + ' · 비급여 항암 ' + X.R.on.cantxN);
  }

  head('[8] 앞에 「신」 · 「N대」 만 붙은 특약은 따로 더한다 (판 X611)');
  {
    const pg = await br.newPage();
    await pg.route('**://**', r => (r.request().url().indexOf('127.0.0.1:' + port) >= 0) ? r.continue() : r.abort());
    await pg.goto('http://127.0.0.1:' + port + '/app/ba.html', { waitUntil: 'domcontentloaded' }); await pg.waitForTimeout(600);
    const C = await pg.evaluate(() => {
      const t = ['가입담보 가입금액 보험료(원) 납기/만기', '1. 신깁스치료비(상해및질병) 1백만원 300 20년/90세', '2. 깁스치료비(상해및질병) 50만원 200 20년/90세',
        '3. 5대골절수술비(동일사고당1회지급) 50만원 100 20년/90세', '4. 골절수술비(동일사고당1회지급) 10만원 100 20년/90세',
        '5. 질병입원일당(종합병원)(1인실) 10만원 100 20년/90세', '6. 질병입원일당(종합병원)(1인실)(181일이상) 3만원 10 20년/90세', '합 계 1,000원'].join(String.fromCharCode(10));
      const P = ppParse(t, 'x.pdf'); const on = {}; P.rows.filter(r => r.on).forEach(r => { on[r.k] = (on[r.k] || 0) + r.v; });
      return { on, same: [ppSameBase('신깁스치료비', '깁스치료비'), ppSameBase('대골절수술비', '골절수술비'), ppSameBase('질병입원일당', '질병입원일당181일')] };
    });
    await pg.close();
    is(C.on.cast === 150, '「신깁스치료비 100」 + 「깁스치료비 50」 → 깁스 <150만원>(전에는 100 하나) — ' + C.on.cast);
    is(C.on.fracS === 60, '「5대골절수술비 50」 + 「골절수술비 10」 → 골절수술 <60만원> — ' + C.on.fracS);
    is(C.same[0] === false && C.same[1] === false && C.same[2] === true, '같은 담보 가르기 — 신깁스≠깁스 · 5대골절≠골절 · 조건만 다른 입원일당은 같은 담보 — ' + C.same.join(','));
  }

  head('[7] 조용한가');
  is(errs.length === 0, '페이지 에러 ' + errs.length + '건' + (errs.length ? ' — ' + errs.join(' | ') : ''));

  await br.close(); srv.close();
  console.log('\n──────────────────────────────');
  if (bad) { console.log('✗ 제안서 못 읽은 줄 점검 실패 ' + bad + '개'); process.exit(1); }
  console.log('✓ 제안서 읽기 — 한화 꼴(4대 · 「- 」 세부 줄 · 꺾인 만기 · 보장내용 표)을 맞게 읽고, 못 읽은 줄은 「못 읽음」 으로 보여 줍니다 (판 X606) · 「신」 「N대」 특약은 따로 더합니다 (판 X611)');
})().catch(e => { console.error(e); process.exit(1); });
