/* check-todaysync.js — 📇 오늘 카드 ↔ 오른쪽 고객 창 같이 가기 · 카드엔 상품전략기 (판 X1061)

   사장님 말씀 (2026-12-18)
     「오늘 고객을 클릭하면 오른쪽에 바로 고객의 현상황 로드맵이 같이 뜨게 하자는거였지 / 지금 오른쪽은 갖추고 있고, 그걸 맞추어서 같이 띄우자」
     → 「아니야 왼쪽은 지금 그대로인데,, 지금 만났어요 뭐 클릭하는거 다 없애고 상품전략기 내용 붙이고, 오른쪽에 고객 내용들어가면
         어디까지 진행되었는지로 바로 같이 연동되도록 하라는거야」

   진짜 앱을 견본 서버(check-crmsave 의 것 · 가짜 이름 다섯 분)로 띄워 <b>넘기고 눌러서</b> 잽니다.
     [1] 넓은 화면 — 「지금 이분」 은 예전처럼 옆으로 넘기는 카드(명단으로 바꾸지 않음)
     [2] ★ 카드에 누르는 칸이 없음 — 결과 · 보낼 글 · 만났어요 · 단계 도구 · 다음 → · 목표 계약금액 · 전화 (오른쪽 창 한 곳 · 5번)
     [3] ★ 카드마다 🧭 상품전략기 내용(HM_DOOR — 꺼낼 한 줄 · 이번 달 상품)
     [4] ★★ 열자마자 오른쪽 창에 첫 카드 분 · 창에 「오늘 할 일」 띠와 단계 띠(어디까지 왔나)
     [5] ★★ 카드를 넘기면 오른쪽 창이 그분으로 따라감 · 카드는 그 자리에 남음(창이 바뀌는 동안 다시 그려도 안 튕김)
     [6] ★ 창 안 「이분 끝 · 다음 분」 → 왼쪽 카드도 그분으로
     [7] ★ 오른쪽에서 직접 연 다른 분은 다시 그리기만으로 빼앗지 않음(넘길 때만 바뀜)
     [8] 1280 아래로 좁히면 예전 카드(누르는 칸 그대로) · 다시 넓히면 상품전략 카드
     [9] 폰 — 예전 카드 그대로
     [10] 콘솔 에러 0건 */
const { chromium } = require('playwright');
const CLK = require('./lib-clock.js');
const http = require('http'), fs = require('fs'), path = require('path');

const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
/* ★ 「눌러도 아무 일 없는 자리」 — 걸개는 <b>여기 한 곳</b>입니다 (CLAUDE.md 8번).
   클래스 이름(.qgo · .qwhy)을 못 박아 두었더니 판 X1114 에서 카드 속이 바뀌자 자가 울었습니다 —
   앱은 멀쩡했고 자가 틀렸습니다. 그래서 <b>꼴이 아니라 결과</b>로 찾습니다:
   글이 있고 · 눌리는 것이 아니고(단추·링크·onclick 조상 없음) · 손가락이 닿을 만한 크기. */
const DEAD_SPOT = function (card) {
  var NO = { BUTTON: 1, A: 1, INPUT: 1, SELECT: 1, TEXTAREA: 1, LABEL: 1, SUMMARY: 1 };
  var all = card.querySelectorAll('*'), i, el, p, ok, r;
  for (i = 0; i < all.length; i++) {
    el = all[i];
    if (el.children.length) continue;                       /* 글만 든 가장 안쪽 칸 */
    if (!(el.textContent || '').replace(/\s+/g, '')) continue;
    ok = true;
    for (p = el; p && p !== card; p = p.parentElement)
      if (NO[p.tagName] || p.getAttribute('onclick') || p.getAttribute('role') === 'button') { ok = false; break; }
    if (!ok) continue;
    r = el.getBoundingClientRect();
    if (r.width >= 40 && r.height >= 10) return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  }
  return null;
};
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = t => console.log('\n' + t);

/* ── 견본 서버 — check-crmsave.js 의 STUB 을 그대로 떼어 옵니다(두 벌로 두면 한쪽만 늙습니다) ── */
const CS = fs.readFileSync(path.join(__dirname, 'check-crmsave.js'), 'utf8');
const i0 = CS.indexOf('const STUB = `'), i1 = CS.indexOf('})();`;', i0);
let STUB = i0 > 0 && i1 > i0 ? CS.slice(i0 + 14, i1 + 5) : '';
is(STUB.length > 500, 'check-crmsave.js 의 견본 서버(STUB)를 읽었다');
/* 가짜 이름 다섯 분 — 한 분(김견본)은 오늘 약속이 잡혀 있어 「오늘 약속」 카드로 섭니다.
   시계는 lib-clock 아침(8시 30분 UTC)에 못 박고, 약속은 같은 날 10시(UTC). */
const DAYISO = new Date(CLK.msOf(8)).toISOString().slice(0, 10);
const FIVE = "dbs:[D('d1','홍길동','TA'),D('d2','홍길순','미접촉'),Object.assign(D('d3','김견본','AP'),{next_appt:'" + DAYISO + "T10:00:00.000Z'}),Object.assign(D('d4','이견본','PC'),{client_id:'c1'}),D('d5','박견본','미접촉')]";
const OLD5 = "dbs:[D('d1','홍길동','TA'),D('d2','홍길순','미접촉'),D('d3','김견본','AP')]";
is(STUB.indexOf(OLD5) > 0, '견본 서버의 배정 DB 줄 자리를 찾았다');
STUB = STUB.replace(OLD5, FIVE);
/* 판 X762 — 이어진 분 한 분: 배정 줄 d4 가 고객 365일 c1(가린 이름 이*본)과 이어짐(dbs.client_id) */
const OLDC = "clients:[]};";
is(STUB.indexOf(OLDC) > 0, '견본 서버의 고객 365일 자리를 찾았다');
STUB = STUB.replace(OLDC, "clients:[{id:'c1',advisor_id:'u1',name_masked:'이*본',consent_status:'none',created_at:'2026-09-03T00:00:00Z'}]};");
const NAME = { d1: '홍길동', d2: '홍길순', d3: '김견본', d4: '이견본', d5: '박견본' };

const hardErr = e => e.filter(x => !/favicon|net::ERR|Failed to load resource|ERR_BLOCKED|ERR_FAILED/i.test(x));

/* 🧭 판 X1118 — <b>띠에서 「다음 분」 으로 가는 길은 여기 한 곳</b> (걸개를 흩어 놓지 않습니다 · 8번).
   판 X1116 부터 「✅ 이분 끝」 은 오늘 적힌 것이 없으면 <b>「무엇을 하셨나요?」 를 먼저 묻습니다</b>
   (적을 곳이 있는 분께만 — 고객 줄이 없는 배정 분은 그냥 넘어갑니다).
   그래서 <b>사람이 보는 대로</b> 따라갑니다 — 단추를 누르고, 물음이 서면 결과를 하나 고릅니다.
   ⚠ 「단추가 하나 더 생겼나」 를 재지 않습니다. 재는 것은 <b>다음 분으로 갔는가</b> 입니다. */
const BAR = { btn: '#cusQ .cusq-b', ask: '#cusQ .cusq-ask .t-chip', skip: '그냥 넘기기' };
const barNext = async (page) => {
  await page.$eval(BAR.btn, e => e.click());
  await page.waitForTimeout(260);
  return page.evaluate((s) => {
    const cs = Array.prototype.slice.call(document.querySelectorAll(s.ask));
    if (!cs.length) return '';
    const real = cs.filter(c => (c.textContent || '').trim() !== s.skip);
    const c = real[0] || cs[0], t = (c.textContent || '').trim();
    c.click(); return t;
  }, BAR);
};

(async () => {
  const server = http.createServer((req, res) => {
    const u = decodeURIComponent(req.url.split('?')[0]);
    let f = path.join(ROOT, u === '/' ? 'index.html' : u);
    if (f.startsWith(ROOT) && fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': (MIME[path.extname(f)] || 'application/octet-stream') + '; charset=utf-8' });
    fs.createReadStream(f).pipe(res);
  }).listen(0);
  const BASE = 'http://127.0.0.1:' + server.address().port;
  const browser = await chromium.launch();

  for (const [w, h, label] of [[390, 844, '폰'], [1440, 900, '넓은 화면']]) {
    head(`[${w}×${h}] ${label}`);
    const ctx = await browser.newContext(CLK.ctxOpt({ viewport: { width: w, height: h }, hasTouch: w < 500 }));
    await CLK.pin(ctx, 8);
    await ctx.addInitScript(() => { try { localStorage.setItem('apex_home_v2', '1'); localStorage.setItem('apex_ar_brief_off', '1'); } catch (e) {} });
    await ctx.route('**://**', r => {
      const u = r.request().url();
      if (/supabase-js/.test(u)) return r.fulfill({ status: 200, contentType: 'text/javascript', body: STUB });
      if (u.indexOf(BASE) === 0) return r.continue();
      return r.abort();
    });
    const page = await ctx.newPage(), errs = [];
    page.on('pageerror', e => errs.push(String(e && e.message || e) + (process.env.DBG ? ' @ ' + String(e && e.stack || '').slice(0, 400) : '')));
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await page.goto(BASE + '/app/?go=home');
    await page.waitForFunction(() => window.AR && AR.loaded && (AR.db || []).length >= 5 && document.querySelector('.hv2'), null, { timeout: 60000 }).catch(() => {});
    await page.waitForTimeout(600);
    await page.addStyleTag({ content: '#arBriefOvl,#mcPop{display:none!important}' });
    /* 견본: 홍길순(d2)도 PC 로 · 이견본(d4)은 컨셉 · 목표업적이 적힌 분 · 서버 문 부름을 적어 둠 */
    await page.evaluate(() => {
      AR.db.forEach(r => { if (r.id === 'd2') { r.stage = 'PC'; r.k = 'PC'; r.concept = ''; r.expect = 0; } if (r.id === 'd4') { r.concept = '치료비 통장'; r.expect = 300000; } });
      window.__rpc = []; const sb = osClient(); const o = sb.rpc.bind(sb);
      sb.rpc = (n, a) => { window.__rpc.push([n, JSON.parse(JSON.stringify(a || {}))]); return o(n, a); };
      HOME_V2.paint();
    });
    await page.waitForTimeout(300);
    const BAD = '.qres,.qmsg,.qsend,.qbtns,.qamt,.needs,.qneed,.qhelp,.btn.ok,a[href^="tel:"]';
    const view = () => page.evaluate(BAD => {
      const r = document.getElementById('hv2Rail'); if (!r) return null;
      const w = r.children[0].offsetWidth + 10, i = Math.max(0, Math.min(r.children.length - 1, Math.round(r.scrollLeft / (w || 1))));
      const c = r.children[i], k = c.getAttribute('data-k');
      return { n: r.children.length, i, k, nm: (c.querySelector('.nm') || {}).textContent || '', dk: c.classList.contains('dk'),
        bad: r.querySelectorAll(BAD).length, door: [...r.querySelectorAll('.qc')].filter(c => c.querySelector('.hm-door, .qdoor')).length,
        same: !!(window.CUS_OVER && CUS_OVER.on && cusQIs(hmStepOf(k))), dock: !!document.querySelector('#cusOver.dock.on'),
        win: (document.getElementById('cusOverBox') || {}).innerText || '' };
    }, BAD);
    if (w < 500) {
      /* [9] */
      const V = await view();
      is(V && !V.dk && V.bad > 0, '[9] 폰은 예전 카드 그대로(누르는 칸 ' + (V && V.bad) + ' · 상품전략 카드 ' + (V && V.dk) + ')');
    } else {
      await page.waitForTimeout(1200);
      let V = await view();
      /* [1] [2] [3] */
      is(!!V && V.n > 2 && V.dk, '[1] 넓은 화면도 옆으로 넘기는 카드 ' + (V && V.n) + '장');
      is(V && V.bad === 0, '[2] 카드에 누르는 칸(결과 · 보낼 글 · 만났어요 · 단계 도구 · 다음 · 목표 계약금액 · 전화) 0개 (' + (V && V.bad) + ')');
      is(V && V.door === V.n, '[3] 카드마다 🧭 상품전략기 내용 ' + (V && V.door) + '/' + (V && V.n));
      /* [4] */
      is(V && V.dock && V.same && /오늘 할 일|오늘 약속/.test(V.win) && /TA[\s\S]*AP[\s\S]*PC[\s\S]*CS/.test(V.win), '[4] 열자마자 오른쪽에 첫 카드 분(' + (V && V.nm) + ') · 오늘 할 일 띠 · 단계 띠 (창 ' + (V && V.dock) + ' · 같은 분 ' + (V && V.same) + ')');
      /* [5] */
      /* 사람처럼 — 카드 줄을 눌러 잡고(진짜 마우스 눌림) 옆으로 넘김. 다시 그릴 때 앱이 되살리는 scroll 과 다른 점이 「손이 닿았나」 입니다 */
      const RB = await page.evaluate((src) => { try { osGuideClose(); } catch (e) {} ['osGuideOvl', 'owOvl'].forEach(id => { const o = document.getElementById(id); if (o) o.remove(); });   /* 처음 한 번 뜨는 안내 덮개 */
        const r = document.getElementById('hv2Rail'); r.scrollIntoView({ block: 'center' });
        return (new Function('return (' + src + ')'))()(r.children[0]);   /* 눌러도 아무 일 없는 글자리 — 걸개는 맨 위 DEAD_SPOT 한 곳 */
      }, DEAD_SPOT.toString());
      is(!!RB, '[5-전] 카드 안에 눌러도 아무 일 없는 글자리가 있다' + (RB ? '' : ' ← 못 찾음'));
      if (RB) { await page.mouse.move(RB.x, RB.y); await page.mouse.down(); await page.mouse.up(); }
      await page.evaluate(() => { const r = document.getElementById('hv2Rail'); r.scrollLeft = 2 * (r.children[0].offsetWidth + 10); });
      await page.waitForTimeout(1800);
      V = await view();
      is(V && V.i === 2 && V.same, '[5] 셋째 카드로 넘기면 창도 그분(' + (V && V.nm) + ') · 카드 자리 ' + (V && V.i));
      /* [6] */
      const nx = await page.evaluate(() => { const c = cusQCur(); const n = cusQNext(c && c.key); return n ? n.t : ''; });
      await barNext(page);                      /* 단추 → (물음이 서면) 결과 한 칸 — 걸개는 맨 위 BAR 한 곳 */
      await page.waitForTimeout(2200);
      V = await view();
      is(!!nx && V && V.same && V.nm.indexOf(nx) === 0, '[6] 「이분 끝 · 다음 분」 → 왼쪽 카드도 그분(' + (V && V.nm) + ')');
      /* [7] */
      await page.evaluate(() => { cusGo({ db: 'd5' }); }); await page.waitForTimeout(1500);
      await page.evaluate(() => HOME_V2.paint()); await page.waitForTimeout(1500);
      const W7 = await page.evaluate(() => (document.getElementById('cusOverBox') || {}).innerText || '');
      is(/박[*○]*견?본|박견본/.test(W7), '[7] 오른쪽에서 직접 연 분(박견본)은 다시 그려도 그대로');
      /* [8] */
      await page.setViewportSize({ width: 1100, height: 900 }); await page.waitForTimeout(900);
      const N = await view();
      await page.setViewportSize({ width: 1440, height: 900 }); await page.waitForTimeout(900);
      const Wd = await view();
      is(N && !N.dk && N.bad > 0 && Wd && Wd.dk && Wd.bad === 0, '[8] 1100 은 예전 카드(누르는 칸 ' + (N && N.bad) + ') · 다시 넓히면 상품전략 카드 ' + (Wd && Wd.dk));
    }
    const E = hardErr(errs);
    is(E.length === 0, '[10] 콘솔 에러 0건' + (E.length ? ' — ' + E.slice(0, 3).join(' / ') : ''));
    await ctx.close();
  }
  await browser.close(); server.close();
  console.log(bad ? '\n✗ 오늘 카드 ↔ 오른쪽 창 점검 실패 ' + bad + '건' : '\n✓ 오늘 카드를 넘기면 오른쪽 창이 그분으로 · 카드엔 상품전략기');
  process.exit(bad ? 1 : 0);
})();
