/* ═══════════════════════════════════════════════════════════════
   check-fineasy.js — 🌅 <b>쉬운 계산 — 누구나 쓸 수 있나</b> (판 X1065)

   사장님 말씀 (2026-12-16) 「재무설계 계산기 디자인만 조금 쉽게 할거야 누구나 사용할수 있도록」
   → 그림 「목적 고르기 → 질문 하나씩 → 결론 먼저」 에 「응. 그렇게해」.

   ── 보는 것 ─────────────────────────────────────────────────────
     [1] ★★ 문이 선다 — 빈 계산기 카드의 🌅 단추 · 머리줄 🌅 단추(숫자가 다 찬 뒤에도) · 안 만든 목적은 지어 세우지 않고 지금 화면으로 · ★★ 다른 메뉴가 사라지지 않음(모든 메뉴 · 사장님 말씀 2026-12-19 「다른 메뉴가 다 사라지잖아」)
     [2] ★★ 한 장에 질문 하나 — 나이를 안 적으면 다음으로 못 감 · 적은 값이 <b>계산기의 진짜 칸</b>에 들어감
     [3] ★★ 「모름」 ≠ 「없어요」 — 모름은 빈칸(셈에서 빼고 이름을 밝힘) · 없어요는 0 (1번)
     [4] ★★ 결과 = 계산기 — 받을 돈 · 비는 돈이 finCore() 와 <b>같은 수</b>(셈을 따로 두지 않음 · 5번)
     [5] ★★ 값이 없으면 결과를 세우지 않음 — 생활비가 비면 「만원 / 월」 숫자 0개 (1번)
     [6] ★★ 카톡 글 — 이름은 가림(3번) · 견본은 견본이라 밝힘 · 만날 까닭으로 맺음
     [7] ★  서버 0번(7번) · 누르는 자리 44px
   ═══════════════════════════════════════════════════════════════ */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), url = require('url');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const FIN = fs.readFileSync(path.join(ROOT, 'app/finance.html'), 'utf8');
const FEZ = fs.readFileSync(path.join(ROOT, 'app/fin-easy.js'), 'utf8');
const 걷기 = s => s.replace(/\/\*[\s\S]*?\*\//g, '');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };

const MIME = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
const srv = http.createServer((rq, rs) => {
  const p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(rs);
});

/* ── 브라우저 없이 ───────────────────────────────────────────────── */
console.log('\n[1] 싣기 · 문');
is(/<script src="apex_report_engine\.js"><\/script>[\s\S]{0,200}<script src="fin-easy\.js"><\/script>/.test(FIN), 'finance.html 에 fin-easy.js 한 줄 — 결과지 엔진(rptMask) 뒤, 계산기 본문 앞');
is(/\(window\.FEZ\?'<button type="button" class="fe-fez" onclick="fezOpen\(\)">🌅 쉬운 계산<\/button>':''\)\+[^\n]*\n\s*'<button type="button" class="fe-s" onclick="finSample\(\)">/.test(FIN), '빈 계산기 카드에 🌅 쉬운 계산 단추 — 견본과 한 줄(첫 화면 키를 안 늘려 「컨 설 팅」 칸이 폰 첫 화면에 남음 · check-fdeck)');
is(/id="fezBtn" onclick="fezOpen\(\)"/.test(FIN), '머리줄 🌅 쉬운 계산 단추 — 숫자가 다 찬 뒤에도 문을 다시 엶');
const code = 걷기(FEZ);
is(/g\.finReady\(\)/.test(code) && !/annuityFactor|Math\.pow/.test(code), '★★ 셈은 finReady() 한 곳 — 이 파일에 연금 셈(전환계수 · 복리)이 없음 (5번)');
is(!/fetch\(|XMLHttpRequest|supabase|sbFetch|localStorage/.test(code), '서버 · 저장소를 안 부름 — 값은 계산기 칸에만 (7번)');
is(/g\.rptMask \? g\.rptMask\(raw\('s_name'\)\)/.test(code), '카톡 글의 이름은 계산기의 가림 자(rptMask) 하나로 (3번 · 5번)');

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const PORT = srv.address().port, BASE = 'http://127.0.0.1:' + PORT;
  const br = await chromium.launch();
  let outside = 0, seen = [], 셈시작 = false;   /* 계산기 본문이 처음 열 때 받는 글꼴 · pdf.js 는 이 파일 몫이 아닙니다 — 문을 연 뒤부터 셉니다 */
  const page = async () => {
    const ctx = await br.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.route('**://**', r => { if (r.request().url().indexOf(BASE) === 0) return r.continue(); if (셈시작) { outside++; seen.push(r.request().url().slice(0, 80)); } return r.abort(); });
    const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(e.message));
    await pg.goto(BASE + '/app/finance.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForFunction(() => window.FEZ && document.getElementById('finEmptyCard'), null, { timeout: 20000 });
    await pg.waitForTimeout(300);
    pg._errs = errs; return pg;
  };
  try {
    const pg = await page();
    await pg.waitForTimeout(800); 셈시작 = true;
    const v = id => pg.evaluate(i => document.getElementById(i).value, id);
    const st = () => pg.evaluate(() => { const s = FEZ.state(); return s.view + ':' + s.i; });

    is(await pg.evaluate(() => { const b = document.querySelector('#finEmptyCard .fe-fez'); return !!b && b.offsetParent !== null; }), '★★ 빈 계산기에 🌅 쉬운 계산 단추가 보임');
    await pg.click('#finEmptyCard .fe-fez'); await pg.waitForTimeout(150);
    is(await pg.evaluate(() => document.getElementById('fezDim').classList.contains('on') && document.querySelectorAll('#fezBox .fez-pur .fez-pc').length === FEZ.PURPOSE.length + 1), '★★ 누르면 「무엇이 궁금하세요?」 — 목적 카드가 표(FEZ_PURPOSE) 그대로 + 전부 한 번에');
    await pg.click('#fezBox .fez-pc.off >> nth=0');
    is(await pg.evaluate(() => !document.getElementById('fezDim').classList.contains('on') && FEZ.state().view === 'door' && !!document.querySelector('.top-tab-grid .report-tab.on[onclick*="\'edufund\'"]')),
       '★ 쉬운 질문이 아직 없는 목적(자녀 교육)은 빈 화면을 지어 세우지 않고 계산기의 지금 화면(교육자금)으로 (1번)');

    console.log('\n[2] 한 장에 질문 하나');
    await pg.click('#finEmptyCard .fe-fez'); await pg.waitForTimeout(150);
    await pg.click('#fezBox .fez-pur .fez-pc:not(.off):not(.all) >> nth=0'); await pg.waitForTimeout(150);
    is(await st() === 'step:0' && await pg.isDisabled('#fezGo'), '★★ 노후 연금 1/5 — 나이를 안 적으면 「다음」 이 잠김 (나이 없이는 몇 년 불어날지 못 셈)');
    await pg.fill('#fez_s_age', '45');
    is(!(await pg.isDisabled('#fezGo')) && await v('s_age') === '45', '★★ 적은 나이가 계산기의 진짜 칸(s_age)에 — 새 칸을 만들지 않음');
    await pg.click('#fezBox .fez-chips button:text-is("60")');
    await pg.click('#fezBox .fez-chips button:text-is("여성")');
    is(await v('s_rage') === '60' && await v('s_gender') === '여성', '칩을 누르면 은퇴 나이 · 성별 칸에 들어감');
    await pg.click('#fezGo'); await pg.waitForTimeout(100);

    /* 생활비를 비운 채 끝까지 → 결과를 세우지 않아야 */
    await pg.click('#fezBox .fez-chips button:text-is("모름")');
    for (let i = 0; i < 4; i++) { await pg.click('#fezGo'); await pg.waitForTimeout(80); }
    console.log('\n[5] 값이 없으면 세우지 않음');
    const noGoal = await pg.evaluate(() => ({ v: FEZ.state().view, t: document.getElementById('fezBox').innerText }));
    is(noGoal.v === 'res' && /아직 결과를 세울 수 없어요/.test(noGoal.t) && !/만원\s*\/\s*월/.test(noGoal.t) && !/비어요/.test(noGoal.t), '★★ 생활비가 비면 결과 숫자 0개 — 「적으러 가기」 만 (1번)');
    await pg.click('#fezBox .fez-go'); await pg.waitForTimeout(100);
    is(await st() === 'step:1', '「적으러 가기」 가 생활비 장으로 데려감');
    await pg.click('#fezBox .fez-chips button:text-is("300")');
    await pg.click('#fezGo'); await pg.waitForTimeout(100);

    console.log('\n[3] 모름 ≠ 없어요');
    await pg.fill('#fez_s_nps', '95');
    await pg.click('#fezGo'); await pg.waitForTimeout(100);
    await pg.click('#fezBox .fez-chips button:text-is("없어요")');
    is(await v('s_retire_pen') === '0', '★★ 「없어요」 → 0 (아는 0)');
    await pg.click('#fezBox .fez-chips button:text-is("모름")');
    is(await v('s_retire_pen') === '', '★★ 「모름」 → 빈칸 (모르는 것 · 0 이 아님)');
    await pg.click('#fezGo'); await pg.waitForTimeout(100);
    await pg.fill('#fez_s_pen_acc', '3000'); await pg.fill('#fez_s_pension', '30');
    await pg.click('#fezGo'); await pg.waitForTimeout(200);

    console.log('\n[4] 결과 = 계산기');
    const R = await pg.evaluate(() => { const r = FEZ.result(), c = finCore(); return { r, tp: c.totalPension, gap: c.pensionGap, txt: document.getElementById('fezBox').innerText }; });
    is(R.r.ok && Math.abs(R.r.total - R.tp) < 1e-9 && Math.abs(R.r.gap - R.gap) < 1e-9, '★★ 받을 돈 · 비는 돈이 finCore() 와 같은 수 — ' + Math.round(R.tp) + ' · ' + Math.round(R.gap));
    is(R.txt.indexOf(Math.round(R.tp).toLocaleString() + '만원 / 월') >= 0 || R.txt.indexOf(Math.round(R.tp).toLocaleString() + '\n만원 / 월') >= 0 || new RegExp(Math.round(R.tp) + '\\s*만원\\s*/\\s*월').test(R.txt), '화면 큰 숫자가 그 수');
    is(R.r.unk.length === 1 && R.r.unk[0] === '퇴직연금' && /퇴직연금[\s\S]{0,20}아직 모름이라[\s\S]{0,4}빼고/.test(R.txt), '★★ 모름인 칸을 이름으로 밝힘 — 「퇴직연금 — 아직 모름이라 빼고 셈했어요」');
    is(/비는\s*[\d,]+만원을 채우는 길/.test(R.txt) && /발표 덱/.test(R.txt), '결론 다음은 할 일 — 채우는 길(연금 시뮬레이션) · 발표 덱');
    /* 없어요(0)를 누르면 모름 목록에서 빠져야 */
    await pg.evaluate(() => { fezAt(3); fezSet('s_retire_pen', '0'); fezAt(4); fezNext(); });
    is(!(await pg.evaluate(() => FEZ.result().unk.indexOf('퇴직연금') >= 0)), '★ 「없어요」 를 고르면 모름 목록에서 빠짐 (아는 0)');

    console.log('\n[6] 카톡 글');
    await pg.evaluate(() => { const e = document.getElementById('s_name'); e.value = '홍길동'; e.dispatchEvent(new Event('input', { bubbles: true })); });
    const T = await pg.evaluate(() => FEZ.text());
    is(T.indexOf('홍길동') < 0 && T.indexOf('홍○○') >= 0, '★★ 이름은 가림 — 홍○○ (3번)');
    is(/만나서 같이 볼까요\?|같이 확인해 볼까요\?/.test(T) && /조회액과 다를 수 있어요/.test(T), '만날 까닭으로 맺고 · 「조회액과 다를 수 있어요」 를 빼지 않음');

    console.log('\n[7] 누르는 자리 · 서버');
    await pg.evaluate(() => { FEZ.open('pen'); });
    const small = await pg.evaluate(() => [...document.querySelectorAll('#fezBox button')].filter(b => b.offsetParent && b.getBoundingClientRect().height < 44).map(b => b.textContent.trim()));
    is(small.length === 0, '★ 누르는 자리 44px 이상' + (small.length ? ' — 작은 것: ' + small.join(', ') : ''));
    is(pg._errs.length === 0, '페이지 오류 0' + (pg._errs.length ? ' — ' + pg._errs[0] : ''));

    /* 견본 — 견본이라 밝히나 */
    셈시작 = false; const p2 = await page(); await p2.waitForTimeout(800); 셈시작 = true;
    await p2.evaluate(() => { finSample(); }); await p2.waitForTimeout(300);
    const S2 = await p2.evaluate(() => { FEZ.open('pen'); fezAt(4); fezNext(); return { t: document.getElementById('fezBox').innerText, k: FEZ.text(), btn: !!document.getElementById('fezBtn') && document.getElementById('fezBtn').offsetParent !== null }; });
    is(/견본 · 홍길동 — 실제 고객이 아닙니다/.test(S2.t) && /견본 숫자 — 실제 고객이 아닙니다/.test(S2.k), '★★ 견본 숫자는 화면 · 카톡 글 둘 다 「견본」 이라 밝힘 (1번)');
    is(S2.btn, '★ 숫자가 찬 뒤(빈 카드가 사라진 뒤)에도 머리줄 🌅 단추가 보임');
    console.log('\n[8] 다른 메뉴가 사라지지 않음');
    const M = await p2.evaluate(() => { FEZ.open('menu'); const tabs = [...document.querySelectorAll('.top-tab-grid .report-tab')].map(b => b.querySelector('.rt-title') ? b.querySelector('.rt-title').textContent.trim() : ''); const got = [...document.querySelectorAll('#fezBox .fez-all button b')].map(b => b.textContent.trim()); return { tabs, got, res: /다른 메뉴 보기/.test((()=>{ fezAt(4); fezNext(); return document.getElementById('fezBox').innerText; })()) }; });
    is(M.tabs.length >= 5 && JSON.stringify(M.tabs) === JSON.stringify(M.got), '★★ 문 안에 계산기 메뉴가 <b>전부</b> — ' + M.got.length + '/' + M.tabs.length + '개 (머리줄 단추에서 그대로 읽음 · 5번)');
    is(M.res, '결과 화면에서도 「📂 다른 메뉴 보기」 로 돌아감');
    await p2.evaluate(() => { FEZ.open('menu'); });
    await p2.click('#fezBox .fez-all button:has-text("상속")'); await p2.waitForTimeout(300);
    is(await p2.evaluate(() => !document.getElementById('fezDim').classList.contains('on') && document.getElementById('tab-inherit').classList.contains('on') && document.getElementById('tab-inherit').offsetParent !== null), '★★ 모든 메뉴에서 누르면 그 화면(상속·증여)이 실제로 열림');
    is(outside === 0, '★ 문을 연 뒤 바깥 주소를 한 번도 안 부름 (7번) — ' + outside + '번' + (seen.length ? ' · ' + seen.slice(0, 3).join(' · ') : ''));
  } catch (e) { is(false, '돌다가 멈춤 — ' + e.message); }
  await br.close(); srv.close();
  console.log('\n' + '─'.repeat(30));
  if (bad) { console.log('✗ 쉬운 계산 점검 — ' + bad + '가지가 어긋났습니다.'); process.exit(1); }
  console.log('✓ 쉬운 계산 점검 — 다 맞습니다.');
})();
