/* 📚 제안서 여러 개 — 한 표에 나란히 (B) + 원문 옆에 대어 고치기 (C) (판 X894)

   사장님 말씀 2026-12-14 「전후 비교자료 (제안서입력) 하는게 파일이 바뀌니까 어려운데? 이 부분 어떻게 개선할지 디자인 짜봐」
   → 시안 셋 중 「B+C로 만들고 PR올리고 머지해줘」

   예전에는 여러 개를 올리면 1/3 → 2/3 → 3/3 으로 한 장씩 넘어가고, 넘기면 앞의 것이 사라졌습니다.
   이 자는 「무엇을 지키는가」 를 잽니다 (8번) —
   [1] 올린 제안서가 <b>한 표에 동시에</b> 선다 · 같은 담보는 같은 줄 · 큰 쪽이 밝게
   [2] 「—」 는 그 제안서에 <b>없음</b> · 사진에서 짐작해 읽은 것은 「확인 전」 — 없다고 말하지 않는다 (1번)
   [3] 주황 칸은 <b>고칠 곳에만</b> — 보험료를 못 읽은 칸 · 칸을 모르는 담보 줄. 다 읽은 제안서에는 하나도 없다
   [4] 주황 칸을 누르면 왼쪽에 <b>원문 그 줄</b>이 밝게 · 오른쪽에서 사람이 고른다(앱이 짐작해 넣지 않는다) ·
       보험료를 적으면 주황이 풀린다 · 주황 칸이 남은 제안서는 넣지 않는다
   [5] 한 번 고른 칸은 기억해 <b>다음에 올린 제안서</b>의 같은 이름도 그 칸으로 · 「지난번 고르신 칸」 이라고 밝힌다
   [6] 넣으면 ③ 추가 보험에 한 번에 · 표가 닫히고 넣은 것을 이름으로 말한다
   [7] 폰 390 — 칩으로 넘기고 옆으로 넘치지 않는다 · 인쇄에는 표가 안 나온다
   [8] 터진 것 0

   ⚠ 바깥은 막습니다(pdf.js 만 cdnjs) · 가짜 제안서를 이 자가 만듭니다 — 실제 고객 서류는 저장소에 넣지 않습니다.
   ⚠ 되돌림 — 고친 곳을 하나씩 되돌려 울리는 것을 손으로 확인했습니다 (8번).                                   */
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

const doc = (title, prem, lines) => '<!doctype html><html lang="ko"><meta charset="utf-8"><body style="font-family:sans-serif;font-size:11px;padding:24px">' +
  [title, prem ? '합계보험료 ' + prem + '원 보험기간 2026-12-14부터 100세만기까지 납입주기 월납' : '보험기간 2026-12-14부터 100세만기까지 납입주기 월납',
    '가입담보 가입금액 보험료(원) 납기/만기'].concat(lines).concat(prem ? ['보장보험료 합계 ' + prem + ' 원'] : [])
    .map(p => '<p style="margin:3px 0">' + p + '</p>').join('') + '</body></html>';
/* 1번 — 보험료 있음 · 칸 모르는 줄(대동맥류) 하나 */
const DA = doc('견본손해보험 · 견본 첫째 건강보험(무배당)', '61,200', ['101 암주요치료비(급여) 2,000만원 3,100 20년 / 100세',
  '102 뇌혈관질환진단비 1,000만원 900 20년 / 100세', '103 허혈성심장질환진단비 1,000만원 800 20년 / 100세', '104 대동맥류수술비 400만원 300 20년 / 100세']);
/* 2번 — 보험료를 못 읽음 · 담보는 다 아는 이름 */
const DB = doc('견본생명 · 견본 둘째 건강보험(무배당)', '', ['101 암주요치료비(급여) 3,000만원 3,900 20년 / 100세',
  '102 뇌혈관질환진단비 500만원 600 20년 / 100세']);
/* 3번 — 다 읽힘 · 나중에 「더 올리기」 로 — 대동맥류가 지난번 고른 칸으로 가야 한다 */
const DC = doc('견본화재 · 견본 셋째 건강보험(무배당)', '48,000', ['101 암주요치료비(급여) 1,000만원 2,100 20년 / 100세',
  '102 대동맥류수술비 300만원 200 20년 / 100세']);

(async () => {
  await new Promise(r => srv.listen(0, r));
  const port = srv.address().port;
  const br = await chromium.launch();
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ppb-'));
  const F = {};
  for (const [n, d] of [['first_a.pdf', DA], ['second_b.pdf', DB], ['third_c.pdf', DC]]) {
    const mk = await br.newPage(); await mk.setContent(d); F[n] = path.join(tmp, n); await mk.pdf({ path: F[n], format: 'A4' }); await mk.close();
  }
  const open = async (w, h) => {
    const pg = await br.newPage({ viewport: { width: w, height: h } });
    await pg.route('**://**', r => { const u = r.request().url(); return (u.indexOf('127.0.0.1:' + port) >= 0 || /cdnjs\.cloudflare\.com\/ajax\/libs\/pdf\.js\//.test(u)) ? r.continue() : r.abort(); });
    pg.errs = []; pg.on('pageerror', e => pg.errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { window.BA_STEP_DEFAULT = 0; });
    await pg.goto('http://127.0.0.1:' + port + '/app/ba.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForFunction(() => typeof ppMany === 'function' && typeof ppbStart === 'function', null, { timeout: 60000 });
    await pg.evaluate(() => { localStorage.clear(); localStorage.setItem('apex_ppb_tour_v1', '1'); window.confirm = () => true; doSample(); S.after = []; save(); go('edit'); render(); });
    return pg;
  };
  const pick = async (pg, files, how) => {
    /* 「+ 제안서 더 올리기」 도 같은 고르기 창 — 표가 열려 있으면 그 표에 보탭니다 */
    const had = await pg.evaluate(() => window.PPB ? PPB.items.length : 0);
    const [fc] = await Promise.all([pg.waitForEvent('filechooser', { timeout: 15000 }), how === 'more' ? pg.click('#ppbWrap .ppb-hr button:has-text("더 올리기")') : pg.evaluate(() => ppPick())]);
    await fc.setFiles(files);
    await pg.waitForFunction(n => window.PPB && PPB.items.length === n && PPB.items.every(x => x.st === 'ok' || x.st === 'err'), had + files.length, { timeout: 60000 });
  };
  const board = (pg) => pg.evaluate(() => {
    const t = document.querySelector('#ppbWrap table.ppb-t'); if (!t) return null;
    const rows = {}; [].forEach.call(t.querySelectorAll('tbody tr'), tr => { const th = tr.querySelector('th.lb'); if (!th) return;
      rows[th.innerText.trim()] = [].map.call(tr.querySelectorAll('td'), td => ({ t: td.innerText.trim(), c: td.className })); });
    return { hd: [].map.call(t.querySelectorAll('thead th.hd'), x => x.innerText.replace(/\s+/g, ' ')), rows, fix: [].map.call(t.querySelectorAll('td.fix'), td => td.getAttribute('data-ppbfix')), txt: document.getElementById('ppbWrap').innerText };
  });

  const pg = await open(1280, 900);

  head('[1] 한 표에 동시에');
  await pick(pg, [F['first_a.pdf'], F['second_b.pdf']]);
  let B = await board(pg);
  is(!!B && B.hd.length === 2 && /첫째/.test(B.hd[0]) && /둘째/.test(B.hd[1]), '두 제안서가 한 표에 세로 줄 둘로 선다 (' + (B ? B.hd.map(h => h.slice(0, 18)).join(' | ') : '표 없음') + ')');
  const cancer = B && (B.rows['급여 암주요치료비'] || B.rows['암주요치료비'] || Object.keys(B.rows).filter(k => /암주요치료비/.test(k) && !/비급여/.test(k)).map(k => B.rows[k])[0]);
  is(!!cancer && /2,000만/.test(cancer[0].t) && /3,000만/.test(cancer[1].t), '같은 담보는 같은 줄에 나란히 (' + (cancer ? cancer.map(c => c.t).join(' | ') : '줄 없음') + ')');
  is(!!cancer && /best/.test(cancer[1].c) && !/best/.test(cancer[0].c), '큰 쪽이 밝게 — 3,000만');

  head('[2] 「—」 는 없음 · 사진은 「확인 전」');
  const heart = B && Object.keys(B.rows).filter(k => /허혈|심장 진단|심장질환/.test(k)).map(k => B.rows[k])[0];
  is(!!heart && /1,000만/.test(heart[0].t) && heart[1].t === '—' && /no/.test(heart[1].c), '2번에 없는 심장 담보는 「—」 (0 아님) (' + (heart ? heart.map(c => c.t).join(' | ') : '줄 없음') + ')');
  const ocr = await pg.evaluate(() => { const P = PPB.items[1].P; P.ocr = true; P.rows.forEach(r => { r.on = false; }); ppbDraw();
    const t = [].map.call(document.querySelectorAll('#ppbWrap td.unk'), td => td.innerText.trim()); P.ocr = false; P.rows.forEach(r => { r.on = !!r.k; }); ppbDraw(); return t; });
  is(ocr.length >= 2 && ocr.every(t => /확인 전/.test(t)), '사진에서 짐작해 읽은 제안서는 「—」 가 아니라 「확인 전」 (' + ocr.slice(0, 3).join(' · ') + ')');

  head('[3] 주황 칸은 고칠 곳에만');
  is(B && B.fix.length === 2 && B.fix.indexOf('prem') >= 0 && B.fix.indexOf('row') >= 0, '주황 칸 둘 — 2번 보험료(못 읽음) · 1번 대동맥류(칸 모름) (' + (B ? B.fix.join(',') : '') + ')');
  const premCells = B && B.rows['월 보험료'];
  is(!!premCells && /61,200원/.test(premCells[0].t) && !/fix/.test(premCells[0].c) && /fix/.test(premCells[1].c), '읽은 보험료는 그냥 · 못 읽은 보험료만 주황');

  head('[4] 원문 옆에 대어 고치기');
  const nGo0 = await pg.evaluate(() => { const n = S.after.length; let al = ''; const a0 = window.alert; window.alert = m => { al = m; }; ppbGo(); window.alert = a0; return { n: S.after.length - n, al }; });
  is(nGo0.n === 0, '주황 칸이 남은 제안서는 넣지 않는다 (' + (nGo0.al || '알림 없음').slice(0, 30) + ')');
  const fx = await pg.evaluate(() => { document.querySelector('#ppbWrap td.fix[data-ppbfix="row"]').click();
    const hl = document.querySelector('.ppb-fx .ln.hl'), sel = document.getElementById('ppbK');
    return { hl: hl ? hl.textContent : '', sel: sel ? sel.value : '(없음)', hint: [].map.call(document.querySelectorAll('.ppb-fx .ppb-hint button, .ppb-fx button.ppb-hb'), b => b.textContent) }; });
  is(/대동맥류수술비 400만원/.test(fx.hl), '왼쪽에 원문 그 줄이 밝게 (' + fx.hl.slice(0, 40) + ')');
  is(fx.sel === '', '칸은 비워 둔 채 — 앱이 짐작해 고르지 않는다 (고른 값 「' + fx.sel + '」)');
  await pg.evaluate(() => { document.getElementById('ppbK').value = 'heartOp'; ppbSet('row'); });
  const pm = await pg.evaluate(() => { const L = ppbFixList(); if (!L.length) return { n: 0 }; ppbFix(L[0].i, L[0].w);
    document.querySelector('#ppbPmW input').value = '55,000'; ppbSet('prem'); return { n: L.length, left: ppbFixList().length, cell: [].map.call(document.querySelectorAll('#ppbWrap tbody tr'), tr => tr.innerText).filter(t => /월 보험료/.test(t))[0] || '' }; });
  is(pm.n === 1 && pm.left === 0 && /55,000원/.test(pm.cell), '「고르고 다음 주황 칸」 → 보험료 칸으로 · 적으면 주황이 풀린다 (' + (pm.cell || '').replace(/\s+/g, ' ') + ')');
  B = await board(pg);
  is(B && !B.fix.length, '고친 뒤 주황 칸 0');

  head('[5] 한 번 고른 칸은 다음 제안서에도');
  is(/"대동맥류수술비":"heartOp"/.test(await pg.evaluate(() => localStorage.getItem('apex_pp_learn_v1') || '')), '고른 칸을 이 기기에 기억한다');
  await pick(pg, [F['third_c.pdf']], 'more');
  B = await board(pg);
  const op = B && Object.keys(B.rows).filter(k => /심혈관 수술|심장 수술|허혈성.*수술/.test(k)).map(k => B.rows[k])[0];
  is(B && B.hd.length === 3 && !B.fix.length, '「+ 제안서 더 올리기」 로 셋째가 같은 표에 — 대동맥류가 주황 없이 (' + (B ? B.fix.join(',') || '주황 0' : '') + ')');
  is(!!op && /400만/.test(op[0].t) && /300만/.test(op[2].t), '셋째의 대동맥류는 지난번 고른 칸(심혈관 수술비)으로 (' + (op ? op.map(c => c.t).join(' | ') : '줄 없음') + ')');
  is(/지난번 고르신 칸/.test(B ? B.txt : ''), '「지난번 고르신 칸」 으로 넣었다고 밝힌다');

  head('[6] 한 번에 넣기');
  const n0 = await pg.evaluate(() => S.after.length);
  await pg.evaluate(() => ppbGo());
  await pg.waitForFunction(() => /다 봤습니다/.test((document.getElementById('ppBox') || {}).innerText || ''), null, { timeout: 15000 });
  const end = await pg.evaluate(() => ({ n: S.after.length, nm: S.after.map(p => p.nm + ':' + (p.premMan || '')).join(' / '), wrap: !!document.getElementById('ppbWrap'), lock: document.body.classList.contains('ppb-lock'), box: document.getElementById('ppBox').innerText.replace(/\s+/g, ' ') }));
  is(end.n - n0 === 3 && /둘째[^/]*:5\.5/.test(end.nm), '세 계약이 ③ 추가 보험에 한 번에 — 적은 보험료까지 (' + end.nm + ')');
  is(!end.wrap && !end.lock, '표가 닫히고 화면이 다시 내려간다');
  is(/넣은 것 3개/.test(end.box) && /첫째/.test(end.box) && /셋째/.test(end.box), '넣은 것을 이름으로 말한다 (' + end.box.slice(0, 70) + ')');
  is(!pg.errs.length, '페이지 오류 없음' + (pg.errs.length ? ' — ' + pg.errs[0] : ''));

  head('[7] 폰 390 · 인쇄');
  const ph = await open(390, 844);
  await pick(ph, [F['first_a.pdf'], F['second_b.pdf']]);
  const p1 = await ph.evaluate(() => ({ chips: document.querySelectorAll('#ppbWrap .ppb-chip').length, cols: document.querySelectorAll('#ppbWrap thead th.hd').length, sw: document.documentElement.scrollWidth,
    tw: Math.round(document.querySelector('#ppbWrap table.ppb-t').getBoundingClientRect().right) }));
  is(p1.chips === 2 && p1.cols === 1, '폰에서는 칩 둘 · 표는 한 줄씩 (칩 ' + p1.chips + ' · 세로 줄 ' + p1.cols + ')');
  is(p1.sw <= 390 && p1.tw <= 390, '옆으로 넘치지 않는다 (scrollWidth ' + p1.sw + ' · 표 오른쪽 ' + p1.tw + ')');
  await ph.evaluate(() => ppbCur(1));
  const p2 = await ph.evaluate(() => (document.querySelector('#ppbWrap thead th.hd') || {}).innerText || '');
  is(/둘째/.test(p2), '칩을 누르면 그 제안서로 (' + p2.replace(/\s+/g, ' ').slice(0, 20) + ')');
  await ph.emulateMedia({ media: 'print' });
  const pr = await ph.evaluate(() => getComputedStyle(document.getElementById('ppbWrap')).display);
  is(pr === 'none', '인쇄에는 표가 안 나온다 (display ' + pr + ')');
  is(!ph.errs.length, '페이지 오류 없음(폰)' + (ph.errs.length ? ' — ' + ph.errs[0] : ''));

  await br.close(); srv.close();
  console.log(bad ? '\n✗ ' + bad + '가지가 어긋났습니다' : '\n✓ 제안서 여러 개 — 한 표에 나란히 · 원문 옆에 대어 고치기 점검 통과');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
