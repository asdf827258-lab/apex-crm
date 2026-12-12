/* check-findeckout — 발표 자료는 계산기 밖, 본체에 (판 X839)

   사장님 말씀 (2026-12-12) 「B로 가고, 발표덱이 있을건데 그건 없애고, 따로 그 메뉴들을 분리해줘」
   → 결정 카드 「발표덱 메뉴(연금·달러·투자·세금·교육자금...)를 어떻게 할까요?」 에서 고르신 것 「계산기에서 빼서 본체로」.
   그 뒤 결정 카드 「계산기 안 내용까지 11월 판으로 통째로 돌릴까요?」 → 「통째로 11월 판」 — 계산기는 11월 말(01abff1) 판 그대로.
   그 판에는 「재무설계 10장」 이 없어 본체에도 10장 단추를 세우지 않습니다(없는 것을 부르는 문을 달지 않는다 · 1번).

   재는 것
     [1] 계산기(finance.html) — 메뉴 · 첫 화면 · 머리줄 · 함께 점검 정리 장 어디에도 발표 자료 문이 <b>안 선다</b>
         (11월 판의 ▶️ 발표 덱 메뉴 칸 · 머리줄 단추 · 함께 점검 끝 장 문). 토스 옷은 없다(html class 에 pb-toss 없음).
     [2] 본체(index.html) 「재무&보장 상담자료」 맨 위에 📽 발표 자료 칸이 서고 —
         트랙 덱이 <b>apex-track.js 한 곳</b>의 차례 · 이름 그대로 다 선다(본체에 이름을 또 적지 않는다 · 5번)
     [3] 누르면 계산기로 가는 <b>이미 있는 한 길</b>(TOFIN.pend → apexFinReady → osFinFlush)에 실린다 —
         트랙은 pend.deck
     [4] 계산기가 그 쪽지를 받는다 — apexFinDeck → apexPresent(트랙). 여는 자는 계산기 한 곳(5번)
   ★ 눈에 보이는 결과로 잽니다 — [1] 은 「보여 줄 자료 · 발표 자료 · 발표 덱」 이라 적힌 보이는 단추가 없나로 봅니다(클래스 이름에 안 기댐 · 8번).
   ★ 되돌려 보았습니다 (8번) — 11월 판의 ▶️ 발표 덱 메뉴 칸을 되살리면 [1] 이, renderFpDeck 에서 osDeckMenuHtml 을 빼면 [2] 가 웁니다.
   ⚠ 바깥을 한 번도 안 부릅니다. */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');

const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
               '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8' };
const srv = http.createServer((rq, rs) => {
  const p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  let f = path.join(ROOT, p);
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'text/plain' });
  fs.createReadStream(f).pipe(rs);
});
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const DOOR = /보여\s*줄\s*자료|발표\s*자료|발표\s*덱/;

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const PORT = srv.address().port, BASE = 'http://127.0.0.1:' + PORT;
  const br = await chromium.launch({ args: ['--no-sandbox'] });
  const FIN = fs.readFileSync(path.join(ROOT, 'app/finance.html'), 'utf8');
  const errs = [];
  const page = async (vp, rel) => {
    const ctx = await br.newContext({ viewport: vp });
    /* 🔌 바깥을 막습니다 (7번) */
    await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + PORT) >= 0 ? r.continue() : r.abort());
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(rel + ' — ' + String(e).slice(0, 120)));
    await p.goto(BASE + rel, { waitUntil: 'load' }); await p.waitForTimeout(2200); return p;
  };

  console.log('[1] 계산기에는 발표 자료 문이 없다');
  is(!/<html[^>]*class="[^"]*\bpb-toss\b/.test(FIN), '계산기에 토스 옷(html class="pb-toss")이 없다 — 11월 판');
  for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    const p = await page(vp, '/app/finance.html');
    const seen = async () => p.evaluate(src => { const re = new RegExp(src);
      return [...document.querySelectorAll('button, [onclick]')].filter(b => b.offsetParent && re.test(b.innerText || '')).map(b => (b.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 30)); }, DOOR.source);
    const a = await seen();
    is(a.length === 0, `${vp.width}px 빈 계산기 — 보이는 발표 자료 문 ${a.length}개` + (a.length ? ' — ' + a.join(' | ') : ''));
    await p.evaluate(() => finSample()); await p.waitForTimeout(600);
    const b = await seen();
    is(b.length === 0, `${vp.width}px 견본(홍길동) — 메뉴 · 머리줄에 보이는 발표 자료 문 ${b.length}개` + (b.length ? ' — ' + b.join(' | ') : ''));
    await p.evaluate(() => { wkOpen(); WK.i = wkSlides().length - 1; wkPaint(); }); await p.waitForTimeout(500);
    const c = await seen();
    is(c.length === 0, `${vp.width}px 함께 점검 정리 장 — 보이는 발표 자료 문 ${c.length}개` + (c.length ? ' — ' + c.join(' | ') : ''));
    if (vp.width > 980) {
      /* [4] 쪽지를 받나 — 본체가 보내는 것과 같은 모양으로 넣어 봅니다 */
      await p.evaluate(() => { wkClose(); });
      await p.evaluate(() => { if (window.apexCloseModal) apexCloseModal(); window.postMessage({ type: 'apexFinDeck', track: 'w' }, location.origin); }); await p.waitForTimeout(900);
      const s2 = await p.evaluate(() => (f => f ? decodeURIComponent(f.getAttribute('src') || '') : '')(document.querySelector('#apexDeckModal iframe')));
      is(/통합상담_APEX\.html\?/.test(s2) && /[?&]track=w(&|$)/.test(s2) && /[?&]present=1/.test(s2), '[4] apexFinDeck(w) 쪽지 → 그 트랙 덱이 발표 모드로 열린다 — ' + s2.slice(0, 60));
    }
    await p.context().close();
  }

  console.log('[2] 본체 「재무&보장 상담자료」 맨 위에 📽 발표 자료');
  const q = await page({ width: 1440, height: 900 }, '/app/index.html');
  /* 로그인한 설계사로 — check-clichip 과 같은 견본(홍길동 · 서버 안 부름) */
  await q.evaluate(() => {
    try { localStorage.setItem('apex_login_ok', '1'); } catch (e) {}
    window.osLoadProfile = function () {}; window.osShowLoginGate = function () {}; window.osTabAllowed = function () { return true; };
    window.setupDone = function () { return true; }; window.setupCanRun = function () { return true; };
    OS.profile = { id: 'me', user_id: 'me', name: '홍길동', role: 'fp', team: 'A', active: true }; OS.session = { user: { id: 'me' } };
    try { go('fp_deck'); } catch (e) {}
  }); await q.waitForTimeout(1200);
  const m = await q.evaluate(() => {
    const box = document.getElementById('osDeckMenu'), T = window.APEX_TRACK;
    const bs = box ? [...box.querySelectorAll('button')].filter(b => b.offsetParent) : [];
    const first = box && box.parentNode && box.parentNode.querySelector('.card') === box ? 0 : -1;   /* 그 화면의 카드 중 맨 위 */
    return { box: !!box, vis: !!(box && box.offsetParent), first,
      show: bs.filter(b => /재무설계\s*10장/.test(b.innerText)).length,
      tks: bs.map(b => b.getAttribute('data-tk')).filter(Boolean).join(','), want: T && T.keys ? T.keys().join(',') : '',
      names: bs.filter(b => b.getAttribute('data-tk')).every(b => b.innerText.trim() === String(T.name[b.getAttribute('data-tk')]).trim()),
      h: bs.length ? Math.min(...bs.map(b => b.getBoundingClientRect().height)) : 0 };
  });
  is(m.box && m.vis && m.first === 0, '「📽 발표 자료」 칸이 그 화면 맨 위에 보인다');
  is(m.show === 0, '「재무설계 10장」 단추는 안 선다 — 11월 판 계산기에 그 10장이 없다(1번)');
  is(m.want.split(',').length >= 5 && m.tks === m.want, `트랙 덱이 apex-track.js 의 차례 그대로 다 선다 — ${m.tks} (표 ${m.want})`);
  is(m.names, '단추 이름 = apex-track.js 의 이름 그대로(본체에 또 적지 않음 · 5번)');
  is(m.h >= 34, `누르는 자리 ${Math.round(m.h)}px (본체 단추 결 그대로)`);

  console.log('[3] 누르면 계산기로 가는 한 길에 실린다');
  const r = await q.evaluate(async () => {
    const out = {}; const keep = window.osFinPoke; window.osFinPoke = function () {};   /* 계산기 틀까지는 안 갑니다 — 쪽지가 실렸나만 */
    try {
      TOFIN.pend = null; document.querySelector('#osDeckMenu button[data-tk="w"]').click(); out.deck = TOFIN.pend && TOFIN.pend.deck;
    } finally { window.osFinPoke = keep; TOFIN.pend = null; }
    return out;
  });
  is(r.deck === 'w', '트랙 단추 → TOFIN.pend.deck 에 그 트랙 열쇠 — ' + r.deck);
  const IDX = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
  is(!/apexFinShow|osShowGo/.test(IDX), '본체가 없는 10장을 부르는 쪽지(apexFinShow)를 안 보낸다');
  await q.context().close();

  is(errs.length === 0, '화면 오류 0' + (errs.length ? ' — ' + errs[0] : ''));
  await br.close(); srv.close();
  console.log(bad ? `\n✗ ${bad}가지 어긋남` : '\n✓ check-findeckout — 발표 자료는 계산기 밖, 본체 「재무&보장 상담자료」 에 섭니다');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
