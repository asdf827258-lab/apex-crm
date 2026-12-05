/* check-fp10 — 재무설계 발표가 10장 한 편으로 서나 (판 X673)

   사장님 말씀 (2026-12-02) 「흠 재무설계, 발표덱이 너무 허접해, 내용도 너무 흩어져있고 10장 이내로 만들어」.
   손대기 전: 보여 줄 자료가 주제 일곱 × 다섯 장(35장) · 「현실」 장 넷이 「확인 전이라 비워 둡니다」 자리표 ·
   주택자금 해답에 계산기에서 뺀 보험 말이 남아 있었습니다.

   재는 것
     [1] 한 편이 10장 이내 · 시작 → 현실 → 진단 → 처방 → 실행 차례 · 장마다 화법 노트(묻는 말 ?)가 있다
     [2] 판정은 한 곳 — 쉬운 상담이 APEX_FP 의 indicators · HOW 를 부르고 제 것을 따로 두지 않는다(5번)
     [3] 지어내지 않는다 — 자리표(at-pending) 0 · 보험 말 0 · 모르는 칸은 「칸을 채우면」 · 통계는 출처 붙은 것을 가리킨다
     [4] 고객 숫자가 장을 넘어 이어진다 — 3장의 남는 돈 · 5장의 빈칸이 계산기 셈과 같다
     [5] 계산기에서 열면(grp=재무) 고르기 판 없이 10장 첫 장 · 메뉴 「보여 줄 자료」 가 장 바로 가기 · 여섯 크기에서 한 장 = 한 화면
   ⚠ 바깥을 한 번도 안 부릅니다. */
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const bad = [];
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad.push(m); };
const Q = '?grp=' + encodeURIComponent('재무') + '&income=500&spend=300&insPay=40&loanPay=80&debt=15000&age=45&rage=60&goal=250&nps=90&pacc=6000&kid=10&emerg=500&edu=80';

console.log('[2] 판정 한 곳 (정적)');
const EZ = fs.readFileSync(path.join(ROOT, 'app/재무설계/쉬운계산기_목업.html'), 'utf8');
is(/const \{ indicators, HOW, COL, WORD, fmtV, allocate \} = window\.APEX_FP;/.test(EZ) && !/function indicators\(c\)\{/.test(EZ) && !/\nconst HOW = \{/.test(EZ), '쉬운 상담이 지표 · 처방을 APEX_FP 한 곳에서 부른다 — 제 것을 따로 두지 않는다');
const FP = fs.readFileSync(path.join(ROOT, 'app/재무설계/apex-fp10.js'), 'utf8');
is(!/보장(?!하지)|보험금|사망|진단비|실손|가족 지키기/.test(FP.replace(/\/\*[\s\S]*?\*\//g, '')), '10장 몸통에 보험 말이 없다(판 X664 · 계산기에서 보험을 뺌)');
is(!/\d+(\.\d+)?%[^가-힣]{0,3}(세율|과세)|세율 \d/.test(FP), '세율 숫자를 적지 않는다(2번)');

(async () => {
  const { chromium } = require('playwright');
  const b = await chromium.launch(); const errs = [];
  const open = async (url, vp) => { const p = await b.newPage({ viewport: vp || { width: 1366, height: 768 } }); p.on('pageerror', e => errs.push(e.message));
    await p.route('**://**', r => /^file:/.test(r.request().url()) ? r.continue() : r.abort()); await p.goto(url); await p.waitForTimeout(900); return p; };
  const D = 'file://' + path.join(ROOT, 'app/재무설계/상담덱.html');

  console.log('[1] 한 편 · 10장 이내');
  const p = await open(D + Q);
  const r = await p.evaluate(() => { const t = A.T.fp; return { n: t.s.length, kinds: t.s.map(s => s.k).join(','), trk: S.trk, i: S.i, tabs: document.querySelectorAll('#tabs .tab').length,
    notes: t.s.map((_, i) => A.note('fp', i)).filter(n => n && /\?$/.test(n.ask) && n.say && n.warn).length }; });
  is(r.n <= 10 && r.n >= 8, `재무설계 한 편이 ${r.n}장 — 10장 이내`);
  is(/^open,real,(dx,)+(rx,)+go$/.test(r.kinds), '차례가 시작 → 현실 → 진단 → 처방 → 실행 — ' + r.kinds);
  is(r.notes === r.n, `장마다 화법 노트(먼저 물어보기 ? · 한마디 · 조심할 말) — ${r.notes} / ${r.n}`);
  is(r.trk === 'fp' && r.i === 0 && r.tabs === 1, '계산기에서 열면(grp=재무) 고르기 판 없이 10장 첫 장 · 탭은 한 편');

  console.log('[3] 지어내지 않는다 · [4] 숫자가 이어진다');
  const all = await p.evaluate(() => { const out = []; for (let i = 0; i < A.T.fp.s.length; i++) { open_('fp', i); const m = document.getElementById('main');
    out.push({ i, pend: !!m.querySelector('.at-pending'), need: !!m.querySelector('.at-need'), txt: m.innerText, src: (m.querySelector('.at-src') || {}).innerText || '' }); } return out; });
  is(all.every(x => !x.pend && !x.need), '견본 숫자로 열 장 모두 선다 — 자리표 · 「칸을 채우면」 0');
  is(!all.some(x => /사망보험금|진단비|실손|보험의 보장/.test(x.txt)), '화면 어디에도 보험 말이 없다');
  is(/통계청/.test(all[1].src) && /Fidelity|한국은행/.test(all[8].src), '현실 · 목돈 장의 통계에 출처가 붙는다(apex-tracks 의 출처를 가리킴)');
  is(all.filter(x => x.i >= 2).every(x => x.src.length > 10), '진단 · 처방 · 실행 장마다 셈 방법 · 가정 · 조건 한 줄');
  /* 견본: 들어오는 500 − 생활비 300 − 보험료 40 − 대출 80 = 남는 80 · 준비 = 90 + 6000/(30×12) ≈ 107 → 빈칸 ≈ 143 */
  is(/매달 80만원이 남아요/.test(all[2].txt.replace(/\s+/g, ' ')), '3장 남는 돈 = 500 − 300 − 40 − 80 = 80만원');
  is(/143만원/.test(all[4].txt) && /30일 중 13일/.test(all[4].txt), '5장 빈칸 143만원 · 30일 중 13일 (목표 250 − 준비 107)');
  const g = await p.evaluate(() => { open_('fp', 3); return [...document.querySelectorAll('.fp-gi')].length; });
  is(g === 6, '4장 지표 여섯');
  const e0 = await p.evaluate(() => { const x = {}; open_('fp', 4); return 0; });
  await p.close();
  const p0 = await open(D + '?grp=' + encodeURIComponent('재무') + '&age=45');
  const em = await p0.evaluate(() => { open_('fp', 4); return document.getElementById('main').innerText; });
  is(/채우면/.test(em) && !/\d+만원이 비어/.test(em), '숫자가 비면 셈하지 않고 「채우면」 이라고 말한다(1번)');
  await p0.close();

  console.log('[5] 계산기 메뉴 · 한 화면');
  const f = await open('file://' + path.join(ROOT, 'app/finance.html'), { width: 1440, height: 900 });
  await f.evaluate(() => finSample()); await f.waitForTimeout(500);
  /* 판 X746 — 「발표덱을 없애고 메뉴에 녹여내줘」. 10장의 장은 그 이야기를 하는 칸 오른쪽 끝 「▶ N장」(접는 판 없음) — 읽어 주는 이름에 장 이름이 듭니다 */
  const mm = await f.evaluate(() => ({ items: [...document.querySelectorAll('.top-tab-grid .fst-trk')].filter(b => b.offsetParent).sort((a, b) => a.getAttribute('data-i') - b.getAttribute('data-i')).map(b => (b.getAttribute('aria-label') || '').replace(/^.*장\s*/, '').replace(/\s+/g, '')), want: APEX_FP.chapters().map(c => c.m.replace(/\s+/g, '')) }));   /* 칸 옆에 서므로 메뉴 차례를 따릅니다 — 장 번호로 줄 세워 견줍니다 */
  is(mm.items.length >= 4 && mm.items.join() === mm.want.join(), '메뉴 안 10장의 바로 가기(이름은 장이 들고 있는 한 곳) — ' + mm.items.join(' · '));
  await f.click('.top-tab-grid .fst-trk[data-i="6"]'); await f.waitForTimeout(1200);
  const fr = await f.evaluate(() => decodeURIComponent((document.querySelector('#apexDeckModal iframe') || {}).src || ''));
  /* 판 X732 — 10장을 새 계산기 창 안에 풀었습니다. 바로 가기는 그 창의 「보여 주기」 를 그 장에서 엽니다 */
  const ff = f.frames().find(x => /%EA%B3%84%EC%82%B0%EA%B8%B0|계산기\.html/.test(x.url()));
  const shown = ff ? await ff.evaluate(() => ({ slide: (document.querySelector('#show section.cd') || {}).dataset ? document.querySelector('#show section.cd').dataset.slide : '', txt: (document.querySelector('#show') || {}).innerText || '' })) : {};
  is(/계산기\.html/.test(fr) && /[?&]show=6/.test(fr) && /[?&]income=500/.test(fr) && shown.slide === '6' && /노후 연금/.test(shown.txt), '「노후」 를 누르면 새 계산기의 보여 주기가 그 장(7장)에서 계산기 숫자로 열린다 — ' + (shown.slide || '안 열림'));
  await f.close();
  const over = [];
  for (const [w, h] of [[1366, 768], [1280, 720], [1024, 768], [1920, 1080], [1440, 900]]) {
    const q = await open(D + Q, { width: w, height: h });
    for (let i = 0; i < 10; i++) { await q.evaluate(i => open_('fp', i), i); await q.waitForTimeout(60); const sh = await q.evaluate(() => document.documentElement.scrollHeight); if (sh > h + 2) over.push(`${w}×${h} ${i + 1}장 ${sh}`); }
    await q.close();
  }
  const ph = await open(D + Q, { width: 390, height: 844 }); const pw = [];
  for (let i = 0; i < 10; i++) { await ph.evaluate(i => open_('fp', i), i); if (await ph.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) pw.push(i + 1); }
  is(!over.length, '가로 다섯 크기에서 열 장 모두 한 장 = 한 화면' + (over.length ? ' — ' + over.join(', ') : ''));
  is(!pw.length, '폰(390)에서 옆으로 안 샌다' + (pw.length ? ' — ' + pw.join(',') : ''));

  is(errs.length === 0, '안 터졌다' + (errs.length ? ' — ' + errs[0] : ''));
  await b.close();
  if (bad.length) { console.error(`\n✗ check-fp10 — 고칠 자리 ${bad.length}곳`); process.exit(1); }
  console.log('\n✓ check-fp10 — 재무설계가 10장 한 편으로 서고, 숫자는 고객 것 하나로 이어집니다');
})().catch(e => { console.error(e); process.exit(1); });
