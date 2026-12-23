/* 📄 제안서 넣으면 — 치료 차례(암 · 뇌 · 심장)대로 저절로 갈리나 (판 X865)

   사장님 말씀 2026-12-13 「제안서 넣으면 자동으로 분류 되는지 오류 찾아내서 바로 사용할수 있도록해」
   (앞선 말씀 「암 치료프로세스 약물/수술/방사선 (암주요치료비 + 비급여암주요치료비도 각각) ·
    뇌심 / 혈전용해/제거/수술/중환자실 (순환계에서 읽어내고)」)

   담보 이름 73가지로 재어 보니 넷이 틀린 단계에 섰습니다 —
     ① 「급성심근경색증 혈전용해치료비」 → 심혈관 <b>주요치료비</b>(heartTx) 로 — 「혈전용해」 단계가 아니라 「주요치료비」 단계에 섰다
     ② 「뇌·심장 혈전용해치료비」 → 순환계 <b>주요치료비</b>(cvTx) 로
     ③ 「특정순환계질환(수술·중환자실·혈전제거) 치료비」 → 괄호 안 「혈전제거」 에 끌려 <b>혈전용해</b>(circT) 로 — 셋 중 무엇이든 주는 주요치료비다
     ④ 「관상동맥우회술 수술비」 → <b>어느 칸에도</b> 안 갔다
   고친 것 — 심장 혈전용해 제 칸(heartT · 심장 묶음에 더함 · 치료 차례 「혈전용해」 단계) · 규칙 셋.

   [1] 이름 → 칸 → 치료 차례 단계 (이 자가 따로 적은 정답과 견줌 — 앱의 표를 베끼지 않습니다)
   [2] 진짜 PDF 제안서를 이 자가 만들어 넣는다 → 글자 뽑기 → ppParse → 넣기 → 전 · 후 판 「뇌 · 심장」 · 「암 치료」 탭에
       제 단계 · 제 금액 · 「새로」 로 선다
   [3] 심장 혈전용해는 <b>심장</b> 묶음에만 더한다(뇌에 더하면 두 번 센다) · KB 보장분석의 「혈전용해」 큰 분류도 같은 칸
   [4] 모르는 이름(대동맥류 수술비)은 칸을 지어 고르지 않고 사람에게 맡긴다 (1번)
   [5] 여러 개 한 번에 — 「사장님 말씀 「새로운 제안서 여러개도 받아들일수 있도록 만들어줘」」 · 진짜 파일 고르기 창에 세 개를 넣는다 →
       (판 X894) <b>한 표에 나란히</b> · 못 읽은 것은 「못 읽음」 · 칸 모르는 줄은 주황 칸 · 주황 칸이 남으면 안 넣는다 ·
       한 번 고르면 같은 이름은 다른 제안서도 풀린다 · 끝에 넣은 것 / 못 읽은 것을 이름으로 말한다
       · 좁은 칸(좌우 입력의 오른쪽)에서도 원문 줄이 짓눌리지 않는다 · 혈전용해 · 스텐트 줄에는 제 풀이(cv-clot)
   [6] 터진 것 0

   ⚠ 바깥은 막습니다(pdf.js 만 cdnjs) · 실제 고객 서류는 저장소에 넣지 않습니다 — 가짜 제안서를 이 자가 만듭니다.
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

/* 이 자의 정답 — [이름, 칸, 탭:단계] */
const C = 'circ', K = 'cancer';
const NAMES = [
  ['암주요치료비(급여)', 'cantxG', K + ':주요치료비'], ['비급여암주요치료비', 'cantxN', K + ':주요치료비'],
  ['암주요치료비Ⅱ(비급여,전액본인부담포함)', 'cantxN', K + ':주요치료비'], ['항암약물치료비', 'anticanD', K + ':약물'],
  ['표적항암약물허가치료비', 'target', K + ':약물'], ['면역항암약물허가치료비', 'immuno', K + ':약물'],
  ['암수술비(유사암제외)', 'canSurg', K + ':수술'], ['다빈치로봇암수술비(갑상선암및전립선암제외)', 'robotS', K + ':수술'],
  ['항암방사선치료비', 'antican', K + ':방사선'], ['항암세기조절방사선치료비', 'radIM', K + ':방사선'], ['항암양성자방사선치료비', 'proton', K + ':방사선'],
  ['뇌혈관질환진단비', 'brain', C + ':진단'], ['허혈성심장질환진단비', 'heart', C + ':진단'], ['순환계질환진단비', 'circD', C + ':진단'],
  ['순환계질환주요치료비', 'cvTx', C + ':주요치료비'], ['뇌혈관질환주요치료비', 'brainTx', C + ':주요치료비'], ['허혈성심장질환주요치료비', 'heartTx', C + ':주요치료비'],
  ['특정순환계질환(수술·중환자실·혈전제거)치료비', 'cvTx', C + ':주요치료비'],
  ['뇌졸중혈전용해치료비', 'brainT', C + ':혈전용해'], ['급성심근경색증혈전용해치료비', 'heartT', C + ':혈전용해'],
  ['혈전용해치료비(급성심근경색증)', 'heartT', C + ':혈전용해'], ['뇌·심장혈전용해치료비', 'circT', C + ':혈전용해'],
  ['혈전용해·색전제거치료비', 'circT', C + ':혈전용해'], ['관상동맥중재술치료비', 'stent', C + ':혈전제거 · 혈관중재'],
  ['뇌혈관질환수술비', 'brainS', C + ':수술'], ['허혈성심장질환수술비', 'heartOp', C + ':수술'], ['관상동맥우회술수술비', 'heartOp', C + ':수술'],
  ['순환계질환수술비', 'circS', C + ':수술'], ['순환계질환중환자실입원일당', 'icuC', C + ':중환자실'], ['중환자실입원일당(질병)', 'icu', C + ':중환자실']];

const DOC = '<!doctype html><html lang="ko"><meta charset="utf-8"><body style="font-family:sans-serif;font-size:11px;padding:24px">' + [
  '견본손해보험 · 견본 암뇌심 치료보험(무배당,무해약환급금형)', '합계보험료 61,200원 보험기간 2026-12-13부터 100세만기까지 납입주기 월납',
  '가입담보 가입금액 보험료(원) 납기/만기',
  '101 암주요치료비(급여) 2,000만원 3,100 20년 / 100세', '102 비급여암주요치료비 3,000만원 4,200 20년 / 100세',
  '103 항암약물치료비 1,000만원 1,900 20년 / 100세', '104 항암방사선치료비 500만원 800 20년 / 100세',
  '105 암수술비(유사암제외) 600만원 1,200 20년 / 100세',
  '201 순환계질환주요치료비 1,000만원 2,500 20년 / 100세', '202 뇌졸중혈전용해치료비 700만원 600 20년 / 100세',
  '203 급성심근경색증혈전용해치료비 800만원 500 20년 / 100세', '204 관상동맥중재술치료비 1,500만원 900 20년 / 100세',
  '205 관상동맥우회술수술비 2,500만원 700 20년 / 100세', '206 순환계질환중환자실입원일당 30만원 400 20년 / 100세',
  '207 대동맥류수술비 400만원 300 20년 / 100세',
  '보장보험료 합계 61,200 원'].map(p => '<p style="margin:3px 0">' + p + '</p>').join('') + '</body></html>';

(async () => {
  await new Promise(r => srv.listen(0, r));
  const port = srv.address().port;
  const br = await chromium.launch();
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pptx-'));
  const mk = await br.newPage(); const pf = path.join(tmp, 'tx.pdf');
  await mk.setContent(DOC); await mk.pdf({ path: pf, format: 'A4' }); await mk.close();
  const B64 = fs.readFileSync(pf).toString('base64');
  const pg = await br.newPage({ viewport: { width: 1440, height: 900 } });
  await pg.route('**://**', r => {
    const u = r.request().url();
    return (u.indexOf('127.0.0.1:' + port) >= 0 || /cdnjs\.cloudflare\.com\/ajax\/libs\/pdf\.js\//.test(u)) ? r.continue() : r.abort();
  });
  const errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await pg.addInitScript(() => { window.BA_STEP_DEFAULT = 0; });   /* 만들기 칸 전부(「한 장으로 다 보기」) — 제안서 칸이 화면에 선다 */
  await pg.goto('http://127.0.0.1:' + port + '/app/ba.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForFunction(() => typeof ppRule === 'function' && typeof bsgTab === 'function' && window.BSG_TABS, null, { timeout: 60000 });

  head('[1] 이름 → 칸 → 치료 차례 단계');
  const r1 = await pg.evaluate(L => {
    const st = {}; BSG_TABS.forEach(t => (t.st || []).forEach(s => s[2].forEach(k => { st[k] = t.k + ':' + s[0]; })));
    return L.map(x => { const k = ppRule(x[0]).k; return { n: x[0], want: x[1], k, st: st[k] || '-', wst: x[2] }; });
  }, NAMES);
  const miss = r1.filter(x => x.k !== x.want || x.st !== x.wst);
  is(!miss.length, NAMES.length + '가지 이름이 제 칸 · 제 단계로' + (miss.length ? ' — 어긋남 ' + miss.map(x => x.n + ' → ' + (x.k || '없음') + '[' + x.st + '] (정답 ' + x.want + '[' + x.wst + '])').join(' / ') : ''));
  const one = (n) => r1.filter(x => x.n === n)[0] || {};
  is(one('급성심근경색증혈전용해치료비').st === C + ':혈전용해', '① 심장 혈전용해 → 「혈전용해」 단계 (' + one('급성심근경색증혈전용해치료비').st + ')');
  is(one('뇌·심장혈전용해치료비').k === 'circT', '② 뇌·심장 혈전용해 → 순환계 혈전용해 (' + one('뇌·심장혈전용해치료비').k + ')');
  is(one('특정순환계질환(수술·중환자실·혈전제거)치료비').k === 'cvTx', '③ (수술·중환자실·혈전제거) 묶음 치료비 → 주요치료비 (' + one('특정순환계질환(수술·중환자실·혈전제거)치료비').k + ')');
  is(one('관상동맥우회술수술비').k === 'heartOp', '④ 관상동맥우회술 → 심혈관 수술비 (' + (one('관상동맥우회술수술비').k || '없음') + ')');

  const dct = await pg.evaluate(() => { const d = ppDict(ppRule('급성심근경색증혈전용해치료비').d) || {}, t = ppDict(ppRule('순환계질환주요치료비').d) || {};
    return { clot: d.n || '', tx: t.n || '', stent: (ppDict(ppRule('관상동맥중재술치료비').d) || {}).n || '' }; });
  is(/혈전용해/.test(dct.clot) && !/주요치료비/.test(dct.clot) && dct.clot === dct.stent && /주요치료비/.test(dct.tx),
    '풀이도 제 것 — 혈전용해 · 스텐트 「' + dct.clot + '」 · 주요치료비 「' + dct.tx + '」 (혈전용해 줄에 「주요치료비」 풀이가 붙었다)');

  head('[2] 진짜 PDF 제안서 → 넣기 → 전 · 후 판 치료 차례');
  const r2 = await pg.evaluate(async (b64) => {
    localStorage.clear(); localStorage.setItem('apex_ppb_tour_v1', '1'); window.confirm = () => true; doSample(); S.who.name = '홍길동';
    S.before = S.before.slice(0, 1); S.after = []; save(); render();
    const bin = atob(b64), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    const txt = await extractPdfText(new File([u], 'tx.pdf', { type: 'application/pdf' }));
    const P = ppParse(txt, 'tx.pdf'); window.__PP = { P: P, name: 'tx.pdf' }; ppSet(ppPreview());
    const on = {}; P.rows.filter(r => r.on).forEach(r => { on[r.k] = (on[r.k] || 0) + r.v; });
    const unk = P.rows.concat(P.ext, P.other).filter(r => /대동맥류/.test(r.raw)).map(r => ({ k: r.k || '', on: !!r.on }));
    ppGo(); save(); render();
    const cov = (S.after[S.after.length - 1] || {}).cov || {};
    const tab = (k) => {
      bsgTab(k); const out = {}; let cur = '';
      [].forEach.call(document.getElementById('bsgTabBody').children, e => {
        if (e.classList.contains('bsg-sg')) cur = e.dataset.st;
        else if (e.classList.contains('bsg-r') && e.getBoundingClientRect().height > 0)
          out[e.dataset.k] = { st: cur, txt: e.innerText.replace(/\s+/g, ' '), nw: e.classList.contains('s-nw') || /새로/.test(e.innerText) };
      });
      return out;
    };
    return { on, cov, unk, circ: tab('circ'), can: tab('cancer') };
  }, B64);
  const want2 = { cantxG: 2000, cantxN: 3000, anticanD: 1000, antican: 500, canSurg: 600, cvTx: 1000, brainT: 700, heartT: 800, stent: 1500, heartOp: 2500, icuC: 30 };
  const badOn = Object.keys(want2).filter(k => r2.on[k] !== want2[k]);
  is(!badOn.length, '제안서 열한 줄이 제 칸 · 제 금액으로 골라진다' + (badOn.length ? ' — 어긋남 ' + badOn.map(k => k + '=' + r2.on[k] + '(정답 ' + want2[k] + ')').join(', ') : ''));
  const badCov = Object.keys(want2).filter(k => +r2.cov[k] !== want2[k]);
  is(!badCov.length, '넣으면 새 계약에 그대로 들어간다' + (badCov.length ? ' — ' + badCov.map(k => k + '=' + r2.cov[k]).join(', ') : ''));
  const ST = { cantxG: [K, '주요치료비'], cantxN: [K, '주요치료비'], anticanD: [K, '약물'], antican: [K, '방사선'], canSurg: [K, '수술'],
    cvTx: [C, '주요치료비'], brainT: [C, '혈전용해'], heartT: [C, '혈전용해'], stent: [C, '혈전제거 · 혈관중재'], heartOp: [C, '수술'], icuC: [C, '중환자실'] };
  const badSt = Object.keys(ST).filter(k => { const t = ST[k][0] === C ? r2.circ : r2.can, r = t[k]; return !r || r.st !== ST[k][1] || !r.nw; });
  is(!badSt.length, '★ 전 · 후 판 「암 치료」 · 「뇌 · 심장」 탭에 제 단계로 「새로」 선다' + (badSt.length ? ' — 어긋남 ' + badSt.map(k => { const t = ST[k][0] === C ? r2.circ : r2.can; return k + '→' + (t[k] ? t[k].st : '없음'); }).join(', ') : ''));
  const ht = r2.circ.heartT || {};
  is(/심장 혈전용해/.test(ht.txt || '') && /800만/.test(ht.txt || ''), '심장 혈전용해 줄 — 「심장 혈전용해 치료비 … 800만」 (' + (ht.txt || '없음').slice(0, 60) + ')');

  head('[3] 심장 혈전용해는 심장 묶음에만 · KB 큰 분류도 같은 칸');
  const r3 = await pg.evaluate(() => {
    S.before = []; S.after = [{ id: nid(), co: '견본손해보험', nm: '시험', term: '100세만기', start: '2026-12', years: '20', premMan: '1', premMan2: '', act: 'keep', kb: false, cov: { heartT: '800' }, cov2: {} }];
    save(); render();
    const F = fitCalc(), g = (k) => (F.rows.filter(r => r.k === k)[0] || {}).aft || 0;
    return { heart: g('heart'), brain: g('brain'), kb: typeof kbKeyOf === 'function' ? kbKeyOf('혈전용해', '급성심근경색증(I21) 혈전용해치료') : '(없음)', kbB: typeof kbKeyOf === 'function' ? kbKeyOf('혈전용해', '뇌졸중 혈전용해치료') : '' };
  });
  is(r3.heart >= 800 && r3.brain === 0, '심장 묶음 +800 · 뇌 묶음 0 — 두 번 세지 않는다 (심장 ' + r3.heart + ' · 뇌 ' + r3.brain + ')');
  is(r3.kb === 'heartT' && r3.kbB === 'brainT', 'KB 보장분석 「혈전용해」 — 심근경색은 heartT · 뇌졸중은 brainT (' + r3.kb + ' · ' + r3.kbB + ')');

  head('[4] 모르는 이름은 사람에게 — 지어 고르지 않는다');
  is(r2.unk.length === 1 && !r2.unk[0].k, '「대동맥류 수술비」 는 칸을 고르지 않고 남긴다 (' + JSON.stringify(r2.unk) + ')');
  is(!('' in r2.on), '칸 없는 줄이 계산에 섞이지 않는다');

  head('[5] 여러 개 한 번에 — 한 표에 나란히 (판 X894)');
  const mk2 = await br.newPage();
  /* ⚠ 파일 이름은 영문으로 — 이 자를 돌리는 Playwright 는 여러 파일을 넣을 때 한글 이름이 섞이면 하나만 넘깁니다(도구의 버릇 · 실제 브라우저는 한글 이름 그대로 여러 개 받습니다) */
  const p2 = path.join(tmp, 'second_proposal.pdf'), p3 = path.join(tmp, 'third_blank.pdf');
  await mk2.setContent(DOC.replace('견본 암뇌심 치료보험', '견본 둘째 치료보험')); await mk2.pdf({ path: p2, format: 'A4' });
  await mk2.setContent('<!doctype html><meta charset="utf-8"><body style="font-family:sans-serif"><p>안내문 — 담보 표가 없는 서류입니다. 상담 일정은 따로 정해 주세요. 감사합니다. 견본손해보험 고객센터 안내 문서입니다.</p><p>이 서류에는 가입금액 표가 들어 있지 않습니다. 상품설명서를 함께 받아 보시기 바랍니다.</p></body>'); await mk2.pdf({ path: p3, format: 'A4' });
  await mk2.close();
  await pg.evaluate(() => { localStorage.clear(); localStorage.setItem('apex_ppb_tour_v1', '1'); doSample(); S.before = S.before.slice(0, 1); S.after = []; save(); go('edit'); render(); });
  const n0 = await pg.evaluate(() => S.after.length);
  const [fc] = await Promise.all([pg.waitForEvent('filechooser', { timeout: 15000 }), pg.evaluate(() => ppPick())]);
  const multi = fc.isMultiple();
  await fc.setFiles([pf, p2, p3]);
  const waitBox = async (re) => { await pg.waitForFunction(r => { const b = document.getElementById('ppBox'); return b && new RegExp(r).test(b.innerText); }, re, { timeout: 60000 }); return pg.evaluate(() => document.getElementById('ppBox').innerText.replace(/\s+/g, ' ')); };
  /* 판 X894 — 하나씩 넘기던 차례(1/3 → 2/3)가 아니라 <b>한 표에 나란히</b> 섭니다 (사장님 말씀 「파일이 바뀌니까 어려운데」 → 「B+C로」) */
  await pg.waitForFunction(() => window.PPB && PPB.items.length === 3 && PPB.items.every(x => x.st === 'ok' || x.st === 'err'), null, { timeout: 60000 });
  const bd = await pg.evaluate(() => { const w = document.getElementById('ppbWrap'), hd = [].map.call(document.querySelectorAll('#ppbWrap thead th.hd'), t => t.innerText.replace(/\s+/g, ' '));
    return { show: !!w && w.offsetParent !== null || (w && getComputedStyle(w).display !== 'none'), hd: hd, st: PPB.items.map(x => x.st), fix: document.querySelectorAll('#ppbWrap td.fix').length }; });
  is(bd.show && bd.hd.length === 3, '세 제안서가 <b>한 표에 동시에</b> 선다 — 세로 줄 ' + bd.hd.length + '개');
  is(/견본 암뇌심/.test(bd.hd[0] || '') && /견본 둘째/.test(bd.hd[1] || '') && /third_blank/.test(bd.hd[2] || '') && /못 읽음/.test(bd.hd[2] || ''), '머리에 상품명 · 못 읽은 것은 파일 이름 + 「못 읽음」 (' + bd.hd.map(h => h.slice(0, 24)).join(' | ') + ')');
  is(bd.fix >= 2, '칸을 모르는 줄(대동맥류)은 <b>주황 칸</b>으로 — ' + bd.fix + '칸');
  /* 좁은 칸 — 「한 장 자세히」 는 예전 자세한 화면을 그대로 씁니다 */
  await pg.evaluate(() => ppbOne(0));
  const lay = await pg.evaluate(() => { const v = document.querySelector('#ppBox .ppv'), r = [].map.call(document.querySelectorAll('#ppBox .ppv .ppt[data-a="rows"] td.raw'), td => Math.round(td.getBoundingClientRect().width));
    return { w: v ? Math.round(v.getBoundingClientRect().width) : 0, min: r.length ? Math.min.apply(null, r) : 0, n: r.length, back: /표로 돌아가기/.test(document.getElementById('ppBox').innerText) }; });
  is(lay.n > 0 && lay.min >= Math.min(200, lay.w * 0.5), '좁은 칸(' + lay.w + 'px)에서도 원문 줄이 짓눌리지 않는다 — 가장 좁은 줄 ' + lay.min + 'px (세 글자씩 끊기던 것)');
  is(lay.back, '「한 장 자세히」 에서 「← 표로 돌아가기」');
  await pg.evaluate(() => ppCancel());
  const nGo0 = await pg.evaluate(() => { const n = S.after.length; let al = ''; const a0 = window.alert; window.alert = m => { al = m; }; ppbGo(); window.alert = a0; return { n: S.after.length - n, al: al }; });
  is(nGo0.n === 0 && /넣을/.test(nGo0.al), '주황 칸이 남은 제안서는 <b>넣지 않는다</b> (' + nGo0.al.slice(0, 30) + ')');
  /* 1번의 주황 칸을 「넣지 않음」 → 같은 이름인 2번도 저절로 풀린다(한 번 고르면 같은 이름은 그 칸으로) */
  const fx = await pg.evaluate(() => { const L = ppbFixList(); ppbFix(L[0].i, L[0].w); const src = (document.querySelector('.ppb-fx .ln.hl') || {}).textContent || ''; ppbSet('skip'); return { src: src, left: ppbFixList().length }; });
  is(/대동맥류/.test(fx.src), '고치기 창 왼쪽에 <b>원문 그 줄</b>이 밝게 (' + fx.src.slice(0, 40) + ')');
  is(fx.left === 0, '한 번 고르면 표에 있는 <b>다른 제안서의 같은 이름</b>도 풀린다 — 남은 주황 칸 ' + fx.left);
  await pg.evaluate(() => ppbGo());
  const s4 = await waitBox('다 봤습니다');
  const n1 = await pg.evaluate(() => S.after.length), names = await pg.evaluate(() => S.after.map(p => p.nm).join(' / '));
  is(multi, '파일 고르기 창이 <b>여러 개</b>를 받는다');
  is(/넣은 것 2개/.test(s4) && /못 읽어 안 넣은 것 1개/.test(s4) && /third_blank/.test(s4), '끝에 — 넣은 것 2개 · 못 읽은 것 1개(이름까지) (' + s4.slice(0, 90) + ')');
  is(n1 - n0 === 2 && /견본 암뇌심/.test(names) && /견본 둘째/.test(names), '③ 추가 보험에 두 계약이 한 번에 들어갔다 (' + names + ')');
  const st5 = await pg.evaluate(() => !window.PPB && !window.__PP && !document.getElementById('ppbWrap'));
  is(st5, '다 보면 표가 닫히고 비워진다 — 다음에 고를 때 지난 표가 끼지 않는다');

  head('[6] 터진 것');
  is(!errs.length, '페이지 오류 없음' + (errs.length ? ' — ' + errs[0] : ''));

  await br.close(); srv.close();
  console.log(bad ? '\n✗ ' + bad + '가지가 어긋났습니다' : '\n✓ 제안서 → 치료 차례 자동 분류 점검 통과');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
