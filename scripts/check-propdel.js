/* 🗑 제안서를 넣었다가 지우면 — 정말 지워지나 (판 X1139)

   사장님 말씀 2026-12-23 「제안서 넣었다가, 삭제해도 문제 없이 삭제되는지도 점검해」

   이 자는 「무엇을 지키는가」 를 잽니다 (8번) — 단추 이름이 아니라 <b>지운 뒤 남는 것</b>을 봅니다.
   [1] 제안서 PDF 하나를 넣고 「🗑 빼기」 → 목록 · 화면 글 · 이 기기 저장 · 월 보험료가 <b>넣기 전으로</b>
   [2] 새로 고쳐도 지운 그대로 · <b>같은 파일을 다시 넣을 수 있다</b>(한 번 넣었던 것이라고 막지 않는다)
   [3] 기존 계약(보장분석 쪽)도 같은 단추로 빠진다
   [4] ★★ 고객 365일에서 다시 열어도 <b>되살아나지 않는다</b> — 제안서만 넣은 고객에서 하나뿐인 제안서를 지워
       목록이 텅 비면, 예전에는 서버의 옛 판이 지운 제안서를 되살렸습니다 · 기존 계약이 있는 고객도 같은지 ·
       다른 기기가 <b>더 나중에</b> 담은 판은 그대로 들어오는지(헛것을 막지 않는다) · 다른 고객은 서버 판으로
   [5] 터진 것 0

   ⚠ 바깥은 막습니다(pdf.js 만 cdnjs) · 가짜 제안서를 이 자가 만듭니다 — 실제 고객 서류는 저장소에 넣지 않습니다.
   ⚠ 되돌림 — ba.html baLoadFromHost 의 보호에 「목록이 비어 있지 않을 때만」 을 되살리면 [4] 가 빨간불입니다. */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os');
const ROOT = path.join(__dirname, '..');
const srv = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (p.indexOf(ROOT) !== 0) { s.writeHead(403); s.end(''); return; }
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; } s.writeHead(200, { 'Content-Type': /\.js$/.test(p) ? 'text/javascript; charset=utf-8' : 'text/html; charset=utf-8' }); s.end(d); });
});
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = (t) => console.log('\n' + t);
const DOC = '<!doctype html><html lang="ko"><meta charset="utf-8"><body style="font-family:sans-serif;font-size:11px;padding:24px">' +
  ['견본화재 · 견본 지움시험 건강보험(무배당)', '합계보험료 48,000원 보험기간 2026-12-23부터 100세만기까지 납입주기 월납', '가입담보 가입금액 보험료(원) 납기/만기',
    '101 암주요치료비(급여) 1,000만원 2,100 20년 / 100세', '102 뇌혈관질환진단비 500만원 600 20년 / 100세', '보장보험료 합계 48,000 원']
    .map(p => '<p style="margin:3px 0">' + p + '</p>').join('') + '</body></html>';

(async () => {
  await new Promise(r => srv.listen(0, r));
  const port = srv.address().port;
  const br = await chromium.launch();
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'propdel-'));
  const FILE = path.join(tmp, 'jiumsiheom.pdf');
  { const mk = await br.newPage(); await mk.setContent(DOC); await mk.pdf({ path: FILE, format: 'A4' }); await mk.close(); }
  const pg = await br.newPage({ viewport: { width: 1280, height: 900 } });
  await pg.route('**://**', r => { const u = r.request().url(); return (u.indexOf('127.0.0.1:' + port) >= 0 || /cdnjs\.cloudflare\.com\/ajax\/libs\/pdf\.js\//.test(u)) ? r.continue() : r.abort(); });
  const errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await pg.addInitScript(() => { window.BA_STEP_DEFAULT = 0; });
  const boot = async () => {
    await pg.waitForFunction(() => typeof ppPick === 'function' && typeof delPol === 'function' && typeof baLoadFromHost === 'function', null, { timeout: 60000 });
    await pg.evaluate(() => { window.confirm = () => true; });
  };
  await pg.goto('http://127.0.0.1:' + port + '/app/ba.html', { waitUntil: 'domcontentloaded' });
  await boot();
  await pg.evaluate(() => { localStorage.clear(); localStorage.setItem('apex_ppb_tour_v1', '1'); doSample(); S.after = []; save(); go('edit'); render(); });
  const st = () => pg.evaluate(() => ({ after: S.after.map(p => p.nm || ''), before: S.before.length,
    ls: (JSON.parse(localStorage.getItem(LS) || '{}').after || []).length, txt: document.body.innerText.indexOf('지움시험') >= 0, prem: premCalc().monA }));
  const put = async () => {
    const [fc] = await Promise.all([pg.waitForEvent('filechooser', { timeout: 15000 }), pg.evaluate(() => ppPick())]);
    await fc.setFiles([FILE]);
    await pg.waitForFunction(() => window.__PP && window.__PP.P, null, { timeout: 60000 });
    return pg.evaluate(() => { const n = S.after.length; ppGo(); return S.after.length - n; });
  };
  const tapDel = (sd, i) => pg.evaluate(([sd, i]) => { const b = [...document.querySelectorAll('button')].find(x => (x.getAttribute('onclick') || '') === "delPol('" + sd + "'," + i + ')'); if (b) b.click(); return !!b; }, [sd, i]);

  head('[1] 넣고 → 🗑 빼기');
  const s0 = await st();
  is((await put()) === 1, '제안서 PDF 하나가 ③ 추가 보험에 들어간다');
  const s1 = await st();
  is(s1.after.length === 1 && s1.txt && s1.ls === 1 && s1.prem > s0.prem, '넣으면 목록 · 화면 · 이 기기 저장 · 월 보험료가 늘어난다 (' + s0.prem + ' → ' + s1.prem + ')');
  is(await tapDel('after', 0), '그 제안서에 「🗑 빼기」 단추가 선다');
  await pg.waitForTimeout(300);
  const s2 = await st();
  is(s2.after.length === 0 && !s2.txt && s2.ls === 0, '빼면 목록 · 화면 글 · 이 기기 저장에서 다 사라진다 — ' + JSON.stringify(s2));
  is(Math.abs(s2.prem - s0.prem) < 1e-9, '월 보험료가 넣기 전으로 (' + s2.prem + ')');

  head('[2] 새로 고쳐도 · 같은 파일 다시');
  await pg.reload({ waitUntil: 'domcontentloaded' }); await boot(); await pg.waitForTimeout(500);
  const s3 = await st();
  is(s3.after.length === 0 && !s3.txt, '새로 고쳐도 지운 그대로');
  await pg.evaluate(() => { go('edit'); render(); });
  is((await put()) === 1 && (await st()).after.length === 1, '같은 파일을 다시 넣을 수 있다 — 한 번 넣었던 것이라고 막지 않는다');
  await tapDel('after', 0); await pg.waitForTimeout(200);

  head('[3] 기존 계약도');
  const bf = await pg.evaluate(() => ({ n: S.before.length, nm: S.before[0] && S.before[0].nm }));
  is(await tapDel('before', 0), '기존 계약에도 「🗑 빼기」');
  await pg.waitForTimeout(200);
  const bf2 = await pg.evaluate(nm => ({ n: S.before.length, still: S.before.some(p => p.nm === nm) }), bf.nm);
  is(bf2.n === bf.n - 1 && !bf2.still, '기존 계약 「' + bf.nm + '」 이 빠진다 (' + bf.n + ' → ' + bf2.n + ')');

  head('[4] ★★ 고객 365일에서 다시 열어도');
  const h = await pg.evaluate(async () => {
    window.toast = function () {};
    const wait = () => new Promise(r => setTimeout(r, 15));
    const prop = { id: 'pX', co: '견본화재', nm: '견본 지움시험 건강보험', term: '', start: '2026-12', years: '20', premMan: '4.8', premMan2: '', act: 'keep', kb: false, cov: { cancer: '1000' }, cov2: {}, pp: 'jiumsiheom.pdf' };
    const mk = (before, at) => { const v = JSON.parse(JSON.stringify(blank())); v.before = before; v.after = [JSON.parse(JSON.stringify(prop))]; v._at = at; return v; };
    const o = {};
    /* ① 제안서만 있는 고객 — 서버의 판을 불러 → 이 기기에서 지우고 → (담기 안 하고) 다시 연다 */
    const sv1 = mk([], Date.now() - 60000);
    baLoadFromHost(JSON.parse(JSON.stringify(sv1)), '홍길동1'); o.load1 = S.after.length; await wait();
    delPol('after', 0); baLoadFromHost(JSON.parse(JSON.stringify(sv1)), '홍길동1'); o.re1 = S.after.length;
    /* ② 기존 계약도 있는 고객 */
    const sv2 = mk([{ id: 'b1', co: '견본생명', nm: '옛 보험', act: 'keep', cov: {}, cov2: {} }], Date.now() - 60000);
    baLoadFromHost(JSON.parse(JSON.stringify(sv2)), '홍길동2'); await wait();
    delPol('after', 0); baLoadFromHost(JSON.parse(JSON.stringify(sv2)), '홍길동2'); o.re2 = S.after.length;
    /* ③ 다른 기기가 <b>더 나중에</b> 담은 판 — 그건 들어와야 한다 */
    await wait(); const sv3 = mk([], Date.now() + 60000);
    baLoadFromHost(JSON.parse(JSON.stringify(sv3)), '홍길동2'); o.newer = S.after.length;
    /* ④ 다른 고객을 열면 그 고객 서버 판 */
    await wait(); baLoadFromHost(JSON.parse(JSON.stringify(sv1)), '홍길순'); o.other = S.after.length + ':' + S._cid;
    return o;
  });
  is(h.load1 === 1, '고객 365일에서 제안서만 있는 고객을 불러온다');
  is(h.re1 === 0, '★★ 하나뿐인 제안서를 지우고 다시 열어도 <b>되살아나지 않는다</b> (예전엔 서버 옛 판이 되살림) — ' + h.re1);
  is(h.re2 === 0, '기존 계약이 있는 고객도 지운 제안서가 안 돌아온다 — ' + h.re2);
  is(h.newer === 1, '다른 기기가 더 나중에 담은 판은 그대로 들어온다 — 헛것을 막지 않는다 (' + h.newer + ')');
  is(h.other === '1:홍길순', '다른 고객을 열면 그 고객 서버 판 (' + h.other + ')');

  head('[5] 터진 것');
  is(!errs.length, '페이지 오류 없음' + (errs.length ? ' — ' + errs.join(' | ') : ''));

  await br.close(); srv.close();
  console.log(bad ? '\n✗ ' + bad + '개 틀림' : '\n✓ 제안서 넣었다 지우기 — 모두 맞음');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
