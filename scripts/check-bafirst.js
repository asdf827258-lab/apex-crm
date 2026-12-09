/* ══ 🌱 처음 여는 사람에게 「지금 할 일」만 보이나 (판 X736) ════════════════

   사장님 말씀 (2026-12-04) 「너가 보았을떄 <b>설계사가 이 테마를 쓰면 신입입장에서
   어려울거 같은데</b>, 왜 테마가 자꾸 이렇게 뜨지」.

   ── 왜 이 자가 있나 ──────────────────────────────────────────────────
   판 X713~X719 에서 색·글씨·자간·모서리·그림을 <b>다섯 번</b> 갈아입혔습니다.
   그런데 <b>다섯 다 옷만</b> 갈았습니다 — 화면에 <b>무엇이 몇 개 보이는지</b>는
   한 번도 안 건드렸습니다. 재어 보니 폰 첫 화면에 <b>단추가 24개</b>였고,
   그중 「지금 할 일」은 <b>넷</b>(①②③④)뿐이었습니다. 나머지 20개는
   <b>다 만든 뒤에 쓰는 것</b>입니다 — 계약이 0건인데 <b>내보낼 단추가 다섯</b>.
   신입이 어려운 까닭은 색이 아니라 <b>무엇부터 눌러야 하는지 모르는 것</b>입니다.

   ── 이 자가 지키는 것 (다른 자가 이미 보는 것은 안 셉니다 · 5번) ────────
     [1] <b>처음 열면 첫 화면 단추가 16개 아래</b>인가 (전에는 24개). 그리고
         <b>남아야 하는 것이 남았나</b> — 네 걸음(①②③④)과 들어가는 문 셋
         (예시 채우기 · 불러오기 · 사용방법). ⚠ 수만 세면 묶음을 통째로 감춰도
         칭찬합니다 — 일부러 그렇게 해 보고 이 줄을 보탰습니다 (8번).
     [2] ⛔ <b>지우지 않았나</b> — 계약이 한 건이라도 생기면 <b>감춘 것이 다</b>
         돌아오는가. 「없앤다」와 「때가 되면 나온다」는 다릅니다 (6번).
     [3] <b>내보내기·저장·인쇄는 정말로 할 일이 없을 때만</b> 감추는가 —
         계약 0건일 때만 감기고, 한 건이면 바로 선다.
     [4] <b>어디 갔는지 말해 주는가</b> — 감춘 자리에 「언제 나오는지」 한 줄 (1번).
     [5] <b>처음 여는 사람에게 길이 보이는가</b> — 캐릭터가 「무엇부터」를 말하고,
         그 말이 첫 화면 안에 선다.
     [6] <b>묻는 곳이 하나인가</b> — baEmpty() 하나 (5번).
     [7] ⛔ <b>고객에게 보여주기는 이 셈이 안 닿나</b> — 거기는 통째로 접는 자리.

   ⚠ 색·그림·숫자·길이·바닥은 <b>안 셉니다</b> — check-baed · check-baico ·
     check-bagil · check-baeasy · check-bafit 이 임자입니다 (5번).
   ⚠ 되돌림 다섯이 다 웁니다.
                                                                            */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = path.resolve(__dirname, '..');
const BA = fs.readFileSync(path.join(ROOT, 'app/ba.html'), 'utf8');

let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = (t) => console.log('\n' + t);

const srv = http.createServer((rq, rs) => {
  let p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  let f = path.join(ROOT, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': /\.js$/.test(f) ? 'text/javascript; charset=utf-8' : 'text/html; charset=utf-8' });
  fs.createReadStream(f).pipe(rs);
});

/* 폰에서 <b>첫 화면에 보이는</b> 단추만 셉니다 — 스크롤해야 보이는 것은
   「처음 여는 사람이 한눈에 마주하는 수」가 아닙니다. */
const SEE = function () {
  const vis = (e) => { const b = e.getBoundingClientRect(); return e.offsetParent && b.width > 2 && b.height > 2; };
  const all = [].filter.call(document.querySelectorAll('button'), vis);
  const first = all.filter((e) => e.getBoundingClientRect().top < window.innerHeight);
  const bub = document.querySelector('.bar .bm .bm-b');
  return {
    all: all.length,
    first: first.length,
    names: first.map((e) => (e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 14)),
    idleShown: [].filter.call(document.querySelectorAll('#baGrp [data-idle]'), vis).length,
    idleTotal: document.querySelectorAll('#baGrp [data-idle]').length,
    note: (function () { const g = document.getElementById('baGrp');
      return g ? String(getComputedStyle(g, '::after').content || '').replace(/^"|"$/g, '') : ''; })(),
    bub: bub ? (bub.textContent || '').trim().slice(0, 40) : '',
    bubTop: bub ? Math.round(bub.getBoundingClientRect().top) : -1,
    bubIn: !!bub && bub.getBoundingClientRect().bottom < window.innerHeight,
  };
};

(async () => {
  await new Promise((r) => srv.listen(0, r));
  const port = srv.address().port;
  const br = await chromium.launch({ args: ['--no-sandbox'] });
  const pg = await br.newPage({ viewport: { width: 390, height: 844 } }); await pg.addInitScript(() => { window.BA_UI = 'pro'; });   /* 판 X746 — 이 자는 예전 네 걸음(자세히) 화면을 잽니다 · 작업대는 check-bawork */
  const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e).slice(0, 110)));
  /* ★ 바깥을 막습니다 — 점검이 사장님 서버를 읽으면 안 됩니다 (check-netblock) */
  await pg.route('**://**', (r) => {
    const u = r.request().url();
    if (u.indexOf('127.0.0.1:' + port) >= 0 || u.startsWith('data:') || u.startsWith('blob:')) return r.continue();
    return r.abort();
  });
  await pg.goto('http://127.0.0.1:' + port + '/app/ba.html', { waitUntil: 'load' });
  await pg.waitForTimeout(2300);
  /* 처음 여는 사람 — 적어 둔 것이 하나도 없는 상태 */
  await pg.evaluate(() => { try { localStorage.clear(); S = load(); render(); } catch (e) {} });
  await pg.waitForTimeout(900);
  const A = await pg.evaluate(SEE);

  head('[1] 처음 열면 첫 화면이 조용한가 (폰 390×844)');
  is(A.first > 0, '단추가 실제로 섰나 — ' + A.first + '개 (0이면 이 자가 아무것도 안 본 것입니다 · 1번)');
  is(A.first < 16, '첫 화면 단추가 16개 아래인가 — ' + A.first + '개 (전에는 24개)  ⟨' + A.names.join(' · ') + '⟩');
  /* ⚠⚠ <b>수만 세면 안 됩니다.</b> 일부러 묶음을 통째로 감춰 보니 단추가 더 줄어
     이 자가 <b>칭찬을 했습니다</b> — 그런데 그때 「예시 채우기」와 「불러오기」까지
     사라집니다. 그 둘은 <b>처음 여는 사람이 들어가는 문</b>입니다.
     ★ 적은 것이 좋은 것이 아니라 <b>「할 일만 남는 것」</b>이 좋은 것입니다 —
       그래서 <b>남아야 하는 것</b>을 따로 묻습니다 (8번 · 1번). */
  const DOOR = ['예시 채우기', '불러오기', '사용방법'];
  const miss = DOOR.filter((d) => !A.names.some((n) => n.indexOf(d) >= 0));
  is(!miss.length, '처음 여는 사람이 들어가는 문 셋이 다 섰나 — 빠진 것 ' + miss.length +
    (miss.length ? ' ⟨' + miss.join(' · ') + '⟩' : ' ⟨' + DOOR.join(' · ') + '⟩'));
  const STEP = ['① 고객', '② 지금 보험', '③ 바꿀 것', '④ 보여주기'];
  const sMiss = STEP.filter((d) => !A.names.some((n) => n.indexOf(d) >= 0));
  is(!sMiss.length, '네 걸음이 다 섰나 — 빠진 것 ' + sMiss.length +
    (sMiss.length ? ' ⟨' + sMiss.join(' · ') + '⟩' : ''));

  head('[3] 내보내기 · 저장 · 인쇄는 할 일이 없을 때만 접히나');
  is(A.idleTotal >= 8, '접을 수 있는 단추에 표가 달렸나 — ' + A.idleTotal + '개 (data-idle)');
  is(A.idleShown === 0, '계약 0건일 때 그 단추가 ' + A.idleShown + '개 섰나 (0이어야 합니다)');

  head('[4] 어디 갔는지 말해 주나 (1번)');
  is(/적으시면|여기 섭니다|나옵니다/.test(A.note),
    '감춘 자리에 「언제 나오는지」 한 줄이 있나 — 「' + (A.note || '(없음)') + '」');

  head('[5] 처음 여는 사람에게 길이 보이나');
  is(/적어|넣|고르|주십시오|넘기/.test(A.bub),
    '캐릭터가 「무엇부터」를 말하나 — 「' + (A.bub || '(없음)') + '」');
  is(A.bubIn, '그 말이 첫 화면 안에 서나 (아래쪽 ' + A.bubTop + 'px)');

  /* ── [2] ⛔ 지우지 않았나 — 한 건 생기면 다 돌아오나 ──────────────── */
  await pg.evaluate(() => { try { doSample(); } catch (e) {} });
  await pg.waitForTimeout(1400);
  const B = await pg.evaluate(SEE);
  head('[2] ⛔ 지우지 않았나 — 계약이 생기면 감춘 것이 다 돌아오나 (6번)');
  is(B.idleShown === A.idleTotal,
    '접었던 ' + A.idleTotal + '개가 모두 돌아왔나 — ' + B.idleShown + '개');
  is(B.all > A.all, '화면 전체 단추가 늘었나 — ' + A.all + '개 → ' + B.all + '개');

  head('[6] 묻는 곳이 하나인가 (5번)');
  const askN = (BA.match(/function baEmpty\(/g) || []).length;
  is(askN === 1, '「아직 아무것도 없나」 를 아는 함수가 하나인가 — ' + askN + '개');
  /* ⚠ 걸개를 글자로 삼지 않습니다 — <b>정말로 그 함수 하나가 답하는가</b>를
     화면에서 물어봅니다 (8번). 끄면 접히는 것이 풀려야 맞습니다. */
  const one = await pg.evaluate(() => {
    try {
      const was = window.baEmpty;
      window.baEmpty = function () { return true; };
      baIdlePaint();
      const off = [].filter.call(document.querySelectorAll('#baGrp [data-idle]'),
        (e) => e.offsetParent).length;
      window.baEmpty = was; baIdlePaint();
      return off;
    } catch (e) { return -1; }
  });
  is(one === 0, 'baEmpty() 가 「비었다」 고 하면 바로 접히나 — 그때 선 단추 ' + one + '개');

  /* ── [7] ⛔ 고객 화면 ──────────────────────────────────────────── */
  await pg.evaluate(() => { try { S.mode = 'show'; save(); render(); } catch (e) {} });
  await pg.waitForTimeout(1200);
  const SH = await pg.evaluate(() => {
    const g = document.getElementById('baGrp');
    return { stood: !!document.querySelector('.show'),
      grp: g ? (g.offsetParent ? 'selo' : 'jeobim') : 'eopsm' };
  });
  await pg.evaluate(() => { try { S.mode = 'edit'; save(); render(); } catch (e) {} });
  head('[7] ⛔ 고객에게 보여주기는 통째로 접히나 (이 셈이 안 닿는 자리)');
  is(SH.stood, '보여주기가 실제로 섰나');
  is(SH.grp === 'jeobim', '단추 묶음이 통째로 접혔나 — ' + SH.grp);

  head('[8] 조용한가');
  is(!errs.length, '터진 것 ' + errs.length + (errs.length ? ' ⟨' + errs.slice(0, 2).join(' / ') + '⟩' : ''));

  await br.close(); srv.close();
  console.log('\n' + (bad
    ? '✗ ' + bad + '가지가 어긋났습니다'
    : '✓ 🌱 처음 여는 사람에게는 「지금 할 일」만 서고, 한 건이라도 생기면 감춘 것이 다 돌아옵니다.'));
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
