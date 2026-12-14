/* 🧭 제안서 넣기 도우미 — 따라가면 헤매지 않는가 (판 X904)

   사장님 말씀 2026-12-14 「자 너가 사용하면서 어려울것들을 생각해봐. 그리고 정말 따라가면서 할수 있도록
   혹시 헤메지 않도록 도우미를 만들어줘」

   직접 써 보며 막힌 자리 — 이 자는 그 자리마다 「눈에 보이는 결과」 를 잽니다 (8번) —
   [1] 지금 할 일 — 표 맨 위에 늘 「🧭 지금 할 일」 한 줄 + 걸음 띠(올리기 › 읽기 › 주황 칸 › 넣기 › 전·후).
       걸음이 상태와 맞는다(주황 칸이 남으면 3번째 걸음 · 다 고치면 4번째)
   [2] 반짝이는 칸 = 단추가 여는 칸 — 「첫 주황 칸 고치기」 가 여는 그 칸이 반짝인다(엉뚱한 칸이 아니다)
   [3] 처음 한 번 따라하기 — 처음이면 저절로 4걸음, 끝내면 다시 안 뜬다, 「❓ 처음 쓰는 법」 으로 다시 본다
   [4] 돈 단위 — 제안서에 찍힌 보험료 「61,200」 을 그대로 적으면 <b>6만 1,200원</b>(예전엔 만원 칸이라
       6억 1,200만원으로 들어갔습니다 · 4번 「만 배」). 되읽기 「= 6만 1,200원」 이 선다. 터무니없이 크면 묻는다.
       표의 고치기 창 · 「한 장 자세히」 두 곳 다
   [5] 담보 금액 되읽기 — 「400」 → 「= 400만원」 · 400억처럼 크면 묻는다
   [6] 못 읽은 파일에 「왜 · 어떻게」 💡
   [7] 넣은 뒤 — 「다 봤습니다」 가 화면 밖(아래)에 떠서 못 봤습니다. 이제 <b>화면 안</b> 카드가 서고,
       누르면 ① 넣은 것 ② 지금 보험 유지·해지 ③ 전·후 판 으로 간다. 같은 말을 하는 알림띠는 겹치지 않게 감춘다
   [8] 표를 연 채로 새로고침하면 읽은 것이 다 사라집니다 — 떠나기 전에 한 번 묻는다
   [9] 폰 390 — 따라하기 말풍선 · 넣은 뒤 카드가 화면 안 · 옆으로 안 넘침 · 인쇄에는 안 나온다
   [10] 터진 것 0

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
    lines.length ? '가입담보 가입금액 보험료(원) 납기/만기' : '안내 말씀 드립니다'].concat(lines).concat(prem ? ['보장보험료 합계 ' + prem + ' 원'] : [])
    .map(p => '<p style="margin:3px 0">' + p + '</p>').join('') + '</body></html>';
/* 1번 — 보험료 있음 · 칸 모르는 줄(대동맥류) 하나 */
const DA = doc('견본손해보험 · 견본 첫째 건강보험(무배당)', '61,200', ['101 암주요치료비(급여) 2,000만원 3,100 20년 / 100세',
  '102 뇌혈관질환진단비 1,000만원 900 20년 / 100세', '103 대동맥류수술비 400만원 300 20년 / 100세']);
/* 2번 — 보험료를 못 읽음 */
const DB = doc('견본생명 · 견본 둘째 건강보험(무배당)', '', ['101 암주요치료비(급여) 3,000만원 3,900 20년 / 100세',
  '102 뇌혈관질환진단비 500만원 600 20년 / 100세']);
/* 3번 — 담보 표가 없는 안내문 — 못 읽음 */
const DE = doc('견본화재 · 가입 안내문', '', []);

(async () => {
  await new Promise(r => srv.listen(0, r));
  const port = srv.address().port;
  const br = await chromium.launch();
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ppbh-'));
  const F = {};
  for (const [n, d] of [['a.pdf', DA], ['b.pdf', DB], ['e.pdf', DE]]) {
    const mk = await br.newPage(); await mk.setContent(d); F[n] = path.join(tmp, n); await mk.pdf({ path: F[n], format: 'A4' }); await mk.close();
  }
  const open = async (w, h) => {
    const pg = await br.newPage({ viewport: { width: w, height: h } });
    await pg.route('**://**', r => { const u = r.request().url(); return (u.indexOf('127.0.0.1:' + port) >= 0 || /cdnjs\.cloudflare\.com\/ajax\/libs\/pdf\.js\//.test(u)) ? r.continue() : r.abort(); });
    pg.errs = []; pg.on('pageerror', e => pg.errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { window.BA_STEP_DEFAULT = 0; });
    await pg.goto('http://127.0.0.1:' + port + '/app/ba.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForFunction(() => typeof ppMany === 'function' && typeof ppbStart === 'function', null, { timeout: 60000 });
    await pg.evaluate(() => { localStorage.clear(); window.confirm = () => true; doSample(); S.after = []; save(); go('edit'); render(); });
    return pg;
  };
  const pick = async (pg, files) => {
    const [fc] = await Promise.all([pg.waitForEvent('filechooser', { timeout: 15000 }), pg.evaluate(() => ppPick())]);
    await fc.setFiles(files);
    await pg.waitForFunction(n => window.PPB && PPB.items.length === n && PPB.items.every(x => x.st === 'ok' || x.st === 'err'), files.length, { timeout: 60000 });
    await pg.waitForTimeout(500);
  };
  const coach = (pg) => pg.evaluate(() => {
    const c = document.querySelector('#ppbWrap .ppb-coach'); if (!c) return null;
    const li = [].slice.call(c.querySelectorAll('.ppb-steps li'));
    const b = c.querySelector('[data-ppbnext]'), p = document.querySelector('.ppb-pulse');
    return { st: +c.getAttribute('data-ppbstep'), on: li.findIndex(x => x.classList.contains('on')), dn: li.filter(x => x.classList.contains('dn')).length,
      say: c.innerText.replace(/\s+/g, ' '), btn: b ? b.innerText.trim() : '', pulse: p ? (p.getAttribute('data-ppbfi') || (p.hasAttribute('data-ppbgo') ? 'go' : p.className)) : '' };
  });
  const tour = (pg) => pg.evaluate(() => { const b = document.getElementById('ppbTour'); if (!b) return null; const r = b.getBoundingClientRect();
    return { k: b.querySelector('.k').innerText, on: !!document.querySelector('.ppb-tour-on'), l: r.left, r: r.right, t: r.top, b: r.bottom, W: innerWidth, H: innerHeight }; });

  /* ═══ PC ═══ */
  const pg = await open(1280, 900);
  await pick(pg, [F['a.pdf'], F['b.pdf'], F['e.pdf']]);
  await pg.waitForTimeout(600);

  head('[3] 처음 한 번 따라하기');
  let T = await tour(pg);
  is(T && /1 \/ 4/.test(T.k) && T.on, '처음이면 다 읽은 뒤 저절로 「따라하기 1 / 4」 — 가리키는 칸이 밝다 (' + (T ? T.k : '안 뜸') + ')');
  for (let i = 0; i < 4; i++) { await pg.click('#ppbTour .ppb-btn.pri'); await pg.waitForTimeout(150); }
  T = await tour(pg);
  is(!T && await pg.evaluate(() => localStorage.getItem('apex_ppb_tour_v1') === '1'), '「다음 › … › 알겠어요」 로 끝나면 닫히고 이 기기에 기억한다');
  await pg.evaluate(() => ppbDraw()); await pg.waitForTimeout(500);
  is(!(await tour(pg)), '한 번 본 뒤에는 다시 저절로 안 뜬다');
  await pg.click('#ppbWrap [data-ppbhelp]'); await pg.waitForTimeout(200);
  T = await tour(pg);
  is(T && /1 \/ 4/.test(T.k), '「❓ 처음 쓰는 법」 으로 다시 본다');
  await pg.click('#ppbTour .ppb-btn.sec'); await pg.waitForTimeout(150);
  is(!(await tour(pg)), '「그만 보기」 로 닫힌다');

  head('[1] 지금 할 일 · [2] 반짝이는 칸 = 단추가 여는 칸');
  let C = await coach(pg);
  const F0 = await pg.evaluate(() => { const L = ppbFixList(); return L.length ? L[0].i + ':' + L[0].w : ''; });
  is(C && C.st === 2 && C.on === 2 && C.dn === 2, '주황 칸이 남으면 걸음 띠가 「③ 주황 칸 고치기」 — 앞 둘은 ✓ (' + (C ? C.st + '/' + C.on + '/' + C.dn : '없음') + ')');
  is(C && /지금 할 일/.test(C.say) && /주황 칸 2개/.test(C.say), '「🧭 지금 할 일 — 주황 칸 2개만 고르면…」 (' + (C ? C.say.slice(0, 60) : '') + ')');
  is(C && F0 && C.pulse === F0, '반짝이는 칸이 단추가 여는 첫 주황 칸과 같다 (' + (C ? C.pulse : '') + ' = ' + F0 + ')');
  await pg.click('#ppbWrap [data-ppbnext]'); await pg.waitForTimeout(250);
  is(await pg.evaluate(f => PPB.fix && (PPB.fix.i + ':' + PPB.fix.w) === f, F0), '「첫 주황 칸 고치기 ▸」 가 그 칸의 고치기 창을 연다');
  is(!!(await pg.$('#ppbWrap .ppb-sp')), '고치기 창에 「① 원문에서 찾아 → ② 적고 → ③ 되읽기」 세 걸음 안내');

  head('[5] 담보 금액 되읽기 · 터무니없이 크면 묻는다');
  await pg.selectOption('#ppbK', 'heartOp');
  await pg.fill('#ppbV', '400');
  is(/= 400만원/.test(await pg.textContent('#ppbVe')), '「400」 → 「= 400만원」');
  await pg.fill('#ppbV', '4000000');
  is(/400억/.test(await pg.textContent('#ppbVe')), '「4000000」 → 「= 400억원」 이라고 되읽어 잘못 친 것이 보인다');
  await pg.evaluate(() => { window.__ask = 0; window.confirm = () => { window.__ask++; return false; }; ppbSet('row'); });
  is(await pg.evaluate(() => window.__ask === 1 && PPB.fix && PPB.fix.w !== 'prem'), '400억처럼 크면 한 번 묻고, 「아니오」 면 넣지 않는다');
  await pg.fill('#ppbV', '400');
  await pg.evaluate(() => { window.confirm = () => true; ppbSet('row'); }); await pg.waitForTimeout(200);

  head('[4] 보험료는 제안서에 찍힌 그대로 「원」');
  is(await pg.evaluate(() => PPB.fix && PPB.fix.w === 'prem'), '다음 주황 칸(못 읽은 보험료)으로 저절로 넘어간다');
  await pg.fill('#ppbPmW input', '61200000');
  await pg.evaluate(() => { window.__ask = 0; window.confirm = () => { window.__ask++; return false; }; ppbSet('prem'); });
  is(await pg.evaluate(() => window.__ask === 1 && PPB.fix && PPB.fix.w === 'prem'), '6,120만원처럼 터무니없으면 묻고, 「아니오」 면 안 적는다');
  await pg.fill('#ppbPmW input', '61,200');
  const ec = await pg.evaluate(() => (document.getElementById('we_ppb_prem') || {}).textContent || '');
  is(/6만\s*1,200원/.test(ec), '「61,200」 을 적으면 되읽기 「= 6만 1,200원」 (' + ec.trim() + ')');
  await pg.evaluate(() => { window.confirm = () => true; ppbSet('prem'); }); await pg.waitForTimeout(200);
  const pm = await pg.evaluate(() => +PPB.items[1].P.premMan);
  is(Math.abs(pm - 6.12) < 1e-9, '들어간 값 = 6.12만원(6만 1,200원) — 6억 1,200만원이 아니다 (' + pm + '만원)');

  head('[6] 못 읽은 파일에 왜 · 어떻게');
  const eh = await pg.evaluate(() => { const i = PPB.items.findIndex(x => x.st === 'err'); const t = document.getElementById('ppbWrap').innerText; return i >= 0 && /💡[^\n]*(스캔|담보 표)/.test(t) && /손으로/.test(t); });
  is(eh, '「못 읽음」 옆에 💡 글자 없는 스캔 · 담보 표 없는 서류 — 다시 찍거나 「+ 손으로」');

  head('[1] 다 고치면 「넣기」 걸음 · 반짝임이 넣기 단추로');
  C = await coach(pg);
  is(C && C.st === 3 && C.on === 3 && /2개 넣기/.test(C.btn) && C.pulse === 'go', '걸음 띠 「④ 넣기」 · 「2개 넣기 ▸」 · 넣기 단추가 반짝 (' + (C ? C.st + ' ' + C.btn + ' ' + C.pulse : '') + ')');

  head('[8] 표를 연 채로 떠나면 한 번 묻는다');
  is(await pg.evaluate(() => { const e = new Event('beforeunload', { cancelable: true }); window.dispatchEvent(e); return e.defaultPrevented; }), '넣을 것이 남은 채 새로고침 · 닫기 → 브라우저가 묻는다');

  head('[7] 넣은 뒤 — 화면 안 카드 · 누르면 그 자리로');
  await pg.click('#ppbWrap [data-ppbnext]'); await pg.waitForTimeout(700);
  const D = await pg.evaluate(() => { const c = document.getElementById('ppbDone'); if (!c) return null; const r = c.getBoundingClientRect(), t = document.getElementById('baToast');
    return { top: r.top, bot: r.bottom, H: innerHeight, txt: c.innerText.replace(/\s+/g, ' '), n: c.querySelectorAll('.gs button').length, toast: t ? getComputedStyle(t).opacity : '0' }; });
  is(D && D.top >= 0 && D.bot <= D.H, '넣은 뒤 카드가 지금 화면 안에 선다 (' + (D ? Math.round(D.top) + '~' + Math.round(D.bot) + ' / ' + D.H : '없음') + ')');
  is(D && /2개/.test(D.txt) && /못 읽은 1개/.test(D.txt) && D.n === 3, '「제안서 2개를 넣었어요 · 못 읽은 1개는 안 넣음」 + 다음 갈 곳 셋');
  is(D && +D.toast === 0, '같은 말을 하는 알림띠는 감춘다(폰에서 카드와 겹쳤다)');
  for (const [i, id] of [[1, 'bwkHave'], [2, 'bsgBoard'], [0, 'bwkNew']]) {
    await pg.evaluate(i => document.querySelectorAll('#ppbDone .gs button')[i].click(), i); await pg.waitForTimeout(900);
    const g = await pg.evaluate(id => { const e = document.getElementById(id); if (!e) return null; const r = e.getBoundingClientRect(); return { t: r.top, H: innerHeight, f: e.classList.contains('ppb-flash') }; }, id);
    is(g && g.t >= -2 && g.t < g.H * 0.5 && g.f, '「' + ['① 넣은 것', '② 유지·배서·해지', '③ 전·후 한눈에'][i] + '」 → ' + id + ' 이 화면 위쪽으로 와서 반짝 (' + (g ? Math.round(g.t) : '없음') + ')');
  }
  is(await pg.evaluate(() => { const e = new Event('beforeunload', { cancelable: true }); window.dispatchEvent(e); return !e.defaultPrevented; }), '다 넣은 뒤에는 떠나도 묻지 않는다');

  head('[4] 「한 장 자세히」 에서도 보험료는 원');
  await pick(pg, [F['b.pdf'], F['e.pdf']]);
  await pg.evaluate(() => { ppbTour(null); ppbOne(PPB.items.findIndex(x => x.st === 'ok')); }); await pg.waitForTimeout(300);
  await pg.fill('#ppBox .ppwn input', '61,200');
  const one = await pg.evaluate(() => ({ v: +__PP.P.premMan, e: ((document.getElementById('we_pp_prem') || {}).textContent || '').trim() }));
  is(Math.abs(one.v - 6.12) < 1e-9 && /6만\s*1,200원/.test(one.e), '「61,200」 → 6.12만원 · 되읽기 「= 6만 1,200원」 (' + one.v + ' · ' + one.e + ')');
  is(pg.errs.length === 0, 'PC 터진 것 0 ' + pg.errs.join(' | '));
  await pg.close();

  /* ═══ 폰 390 ═══ */
  head('[9] 폰 390');
  const ph = await open(390, 844);
  await pick(ph, [F['a.pdf'], F['e.pdf']]);
  await ph.waitForTimeout(500);
  T = await tour(ph);
  is(T && T.l >= 0 && T.r <= T.W + 0.5 && T.t >= 0 && T.b <= T.H + 0.5, '따라하기 말풍선이 폰 화면 안 (' + (T ? [T.l, T.r, T.t, T.b].map(Math.round).join(',') : '안 뜸') + ')');
  await ph.emulateMedia({ media: 'print' });
  is(await ph.evaluate(() => { const b = document.getElementById('ppbTour'); return !b || getComputedStyle(b).display === 'none'; }), '인쇄에는 따라하기 말풍선이 안 나온다');
  await ph.emulateMedia({ media: 'screen' });
  await ph.click('#ppbTour .ppb-btn.sec');
  is(await ph.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), '도우미가 서도 옆으로 안 넘친다');
  await ph.click('#ppbWrap [data-ppbnext]'); await ph.waitForTimeout(250);
  await ph.selectOption('#ppbK', 'heartOp'); await ph.evaluate(() => ppbSet('row')); await ph.waitForTimeout(250);
  await ph.click('#ppbWrap [data-ppbnext]'); await ph.waitForTimeout(700);
  const PD = await ph.evaluate(() => { const c = document.getElementById('ppbDone'); if (!c) return null; const r = c.getBoundingClientRect(), t = document.getElementById('baToast');
    return { l: r.left, r: r.right, t: r.top, b: r.bottom, W: innerWidth, H: innerHeight, toast: t ? getComputedStyle(t).opacity : '0' }; });
  is(PD && PD.l >= 0 && PD.r <= PD.W + 0.5 && PD.t >= 0 && PD.b <= PD.H + 0.5 && +PD.toast === 0, '넣은 뒤 카드가 폰 화면 안 · 알림띠와 안 겹친다 (' + (PD ? [PD.l, PD.r, PD.t, PD.b].map(Math.round).join(',') : '없음') + ')');
  await ph.emulateMedia({ media: 'print' });
  is(await ph.evaluate(() => { const b = document.getElementById('ppbDone'); return !b || getComputedStyle(b).display === 'none'; }), '인쇄에는 넣은 뒤 카드가 안 나온다');
  is(ph.errs.length === 0, '폰 터진 것 0 ' + ph.errs.join(' | '));

  await br.close(); srv.close();
  console.log(bad ? '\n✗ 제안서 넣기 도우미 — ' + bad + '가지 어긋남' : '\n✓ 제안서 넣기 도우미 — 따라가면 헤매지 않는다');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
