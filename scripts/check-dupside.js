/* check-dupside.js — 📇 넓은 화면 좌우가 같은 것을 두 번 말하지 않는다 (판 X1079)

   사장님 말씀 (2026-12-20) 「이미지 부터 띄워줘 <b>좌우가 중복되지 않도록</b>」

   ⚠ 사진을 띄워 놓고 좌우를 재어 보니 세 자리가 겹쳤습니다 —
     ① 「번째」 가 두 곳. 왼쪽 머리는 <b>카드 띠 자리</b>, 오른쪽 아래 띠는 <b>오늘 진도</b>라
        「✅ 이분 끝」 을 두 번 누르면 한 화면에 <b>1번째</b> 와 <b>3번째</b> 가 나란히 섰습니다 (0-1).
     ② 왼쪽 카드 「✍ 결과만」 — 그 단추가 여는 곳(그분 고객 창)이 <b>오른쪽에 이미 떠 있고</b>,
        거기 「✍ 기록 한 칸」 이 같은 일을 합니다 (5번).
     ③ 왼쪽 카드 「📍 지금 상황 … 고르기」 — 오른쪽 창 「❓ 여쭙겠습니다」 ⑦ 과
        <b>같은 칸(care) · 같은 목록(CM_CARE)</b> 입니다 (5번).

   ★ 재는 법은 <b>눈에 보이는 결과</b>입니다 (8번) — 클래스·함수 이름이 아니라
     「화면에 그 글자가 몇 곳에 찍히나 · 눌러서 그 자리로 가나」 로 잽니다.
   ★ 폰 · 1280 아래는 오른쪽 창이 없어 <b>예전 그대로여야</b> 합니다 (6번) — 그것도 같이 잽니다.
     그러지 않으면 「넓은 화면에서 뺀다」 가 「통째로 지운다」 로 미끄러져도 아무도 못 봅니다.

   재는 것 (진짜 app/index.html · 진짜 home-v2.js · 옛이야기 이름 · 서버는 흉내)
     [1] 넓은 화면 — 화면에 적힌 「N번째」 가 <b>한 가지 수</b> (왼쪽 머리엔 없음 · 오른쪽 아래 띠 한 곳)
     [2] 「이분 끝」 을 두 번 눌러도 여전히 한 가지 수 — 갈리지 않는다
     [3] 왼쪽 카드에 「결과만」 0개
     [4] 왼쪽 카드에 「지금 상황」 고르기·바꾸기 단추 0개 (적힌 값은 보여 줘도 됨)
     [5] ★ 길은 안 지웠다 — 카드 이름을 누르면 오른쪽 창이 그분으로 (6번)
     [6] ★ 오른쪽 아래 띠는 그대로 말한다 — 「오늘 볼 분 N분 중 M번째」
     [7] 폰 — 예전 그대로: 머리 「N번째」 · 카드 「✍ 결과만」 · 「📍 지금 상황 … 고르기」 셋 다 있다
     [9] ★ 「🤝 만남 사이 · 지금 할 일 ✍ 통화 결과 · 만난 분 기록」 — 넓은 화면에선 왼쪽에 안 선다
         (오른쪽 창 「✍ 기록 한 칸」 이 바로 옆에서 그 일을 합니다) · 폰에는 그대로 선다
         ※ 시계를 13시(🤝 만남 사이)에 못 박고 잽니다 — 때마다 미션이 달라 안 박으면 CI 가 도는 시각에 매입니다
     [8] 콘솔 에러 0건                                                                         */
const { chromium } = require('playwright');
const CLK = require('./lib-clock.js');   /* 시계를 못 박습니다 — 「지금 할 일」 은 때에 따라 바뀝니다 (lib-clock 한 곳) */
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
               '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml' };
const srv = http.createServer((rq, rs) => {
  const p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { if (/^\/api\//.test(p)) API404 = 1; rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'text/plain' });
  fs.createReadStream(f).pipe(rs);
});
let bad = 0, API404 = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = t => console.log('\n' + t);

/* 견본 — 옛이야기 이름만 (3번) */
const NM = ['홍길동', '홍길순', '임꺽정', '변학도', '심청', '춘향', '방자', '향단'];

const SEED = (NM) => {
  document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide').forEach(x => x.remove());
  ['osLoadProfile', 'osProfileApply', 'osShowLoginGate', 'arLoad', 'chkLoad'].forEach(k => { window[k] = function () {}; });
  window.osLoadClients = function () {}; window.setupDone = () => true; window.setupCanRun = () => true;
  window.setupShow = () => false; window.osTabAllowed = () => true;
  window.cmLoadAll = function (cb) { if (cb) cb(); }; window.toast = function () {};
  localStorage.setItem('apex_home_v2', '1');
  OS.session = { user: { id: 'me' } };
  OS.profile = { id: 'me', user_id: 'me', name: '홍판서', role: 'owner', user_role: 'owner', team: 'A', active: true };
  window.osClient = function () {
    const mk = function () { const a = {};
      ['select', 'eq', 'order', 'limit', 'in', 'is', 'neq', 'not', 'gte', 'lte', 'single', 'range', 'or', 'filter'].forEach(k => { a[k] = function () { return a; }; });
      ['insert', 'upsert', 'update', 'delete'].forEach(k => { a[k] = function () { return a; }; });
      a.then = function (f, g) { return Promise.resolve({ data: [], error: null }).then(f, g); }; return a; };
    return { from: () => mk(), rpc: () => Promise.resolve({ data: null, error: null }),
             storage: { from: () => ({ upload: () => Promise.resolve({}), remove: () => Promise.resolve({}) }) } };
  };
  CM.loaded = true; OSC.loaded = true; OSC.busy = false; OSC.err = '';
  OSC.list = NM.map((n, i) => ({ id: 'c' + (i + 1), advisor_id: 'me', name_masked: n[0] + '*' + n[n.length - 1],
    phone: '010-1111-' + (1000 + i), consent_status: 'none', created_at: '2026-09-0' + ((i % 9) + 1) }));
  try { OSC.list.forEach((r, i) => cmRealSet(r.id, NM[i])); cmRecentAdd(OSC.list[0]); } catch (e) {}
  AR.loaded = true; AR.calls = []; AR.db = []; AR.cliRows = [];
  go('home');
};

/* 화면에 찍힌 「N번째」 를 전부 긁어 서로 다른 수가 몇 가지인지 — 보이는 글만 */
const NTHS = () => {
  const seen = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n; while (n = w.nextNode()) {
    const p = n.parentElement; if (!p) continue;
    const r = p.getBoundingClientRect(); if (!r.width || !r.height) continue;
    if (p.closest('script,style,template')) continue;
    /* 접힌 칸 · 숨은 판은 빼고 */
    let e = p, hid = false;
    while (e && e !== document.body) { const st = getComputedStyle(e); if (st.display === 'none' || st.visibility === 'hidden' || e.hasAttribute('hidden')) { hid = true; break; } e = e.parentElement; }
    if (hid) continue;
    /* 「N번째」 — 바로 앞 글자가 숫자인 것만(쪽 번호 · 안내문은 안 셈) */
    const t = (n.textContent || '');
    if (!/번째/.test(t)) continue;
    /* 숫자가 <b> 안에 들어가 쪼개지므로 그 줄(부모 칸) 통째로 읽습니다 */
    const box = p.closest('[data-ask], .cusq-n, .qhd span, .hm-q-n') || p;
    const tx = (box.innerText || box.textContent || '').replace(/\s+/g, ' ');
    (tx.match(/(\d+)\s*번째/g) || []).forEach(m => seen.push({ n: m.replace(/[^\d]/g, ''), tx: tx.trim().slice(0, 48) }));
  }
  /* 같은 칸을 두 번 긁지 않게 */
  const u = []; seen.forEach(s => { if (!u.some(x => x.tx === s.tx)) u.push(s); });
  return u;
};

(async () => {
  await new Promise(r => srv.listen(0, r));
  const port = srv.address().port;
  const b = await chromium.launch();
  const errs = [];

  const open = async (w, h) => {
    const ctx = await b.newContext(CLK.ctxOpt({ viewport: { width: w, height: h }, hasTouch: w < 500 }));
    await CLK.pin(ctx, 13);   /* 🤝 만남 사이 — 「지금 할 일」 이 ✍ 기록인 때 */
    await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
    const pg = await ctx.newPage();
    /* 바깥 주소(글꼴 · CDN)는 이 자가 일부러 끊습니다 — 그때 나는 net::ERR_FAILED 는 앱 탓이 아닙니다.
       404 처럼 「우리 파일이 없다」 는 글은 그대로 셉니다 (8번 · 헛것을 잡지 않기). */
    /* 이 견본 서버에는 netlify 함수(/api/*)가 없어 404 가 납니다 — 그것도 앱 탓이 아닙니다.
       (앱은 못 받으면 못 받았다고 적습니다 · 1번) */
    const skip = t => /ERR_FAILED|ERR_ABORTED|net::ERR_BLOCKED/.test(t) || (/404/.test(t) && API404);
    pg.on('pageerror', e => { const t = String(e).slice(0, 120); if (!skip(t)) errs.push(t); });
    pg.on('console', m => { if (m.type() !== 'error') return; const t = m.text().slice(0, 120); if (!skip(t)) errs.push(t); });
    await pg.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForTimeout(2500);
    await pg.evaluate(SEED, NM);
    await pg.waitForTimeout(2500);
    return { ctx, pg };
  };

  /* ───────────────────── 넓은 화면 ───────────────────── */
  head('[1440×1200] 넓은 화면 — 왼쪽 오늘 · 오른쪽 그분 창');
  let { ctx, pg } = await open(1440, 1200);
  await pg.evaluate(() => { try { cusGo({ cli: 'c1' }); } catch (e) {} });
  await pg.waitForTimeout(1800);

  const dock = await pg.evaluate(() => !!document.querySelector('#cusOver.dock'));
  is(dock, '[0] 오른쪽 칸에 그분 창이 섰다 (이 자는 그 자리에서만 잽니다)');

  let N = await pg.evaluate(NTHS);
  let set = [...new Set(N.map(x => x.n))];
  is(set.length <= 1, '[1] 화면에 적힌 「N번째」 가 한 가지 수 (' + set.join(' · ') + ') ← ' + N.map(x => x.tx).join(' ║ '));

  /* 「✅ 이분 끝」 두 번 */
  for (let k = 0; k < 2; k++) {
    await pg.evaluate(() => { const x = [...document.querySelectorAll('#cusQ button')].find(e => /이분 끝/.test(e.innerText)); if (x) x.click(); });
    await pg.waitForTimeout(1600);
  }
  N = await pg.evaluate(NTHS);
  set = [...new Set(N.map(x => x.n))];
  is(set.length <= 1, '[2] 「이분 끝」 두 번 뒤에도 한 가지 수 (' + set.join(' · ') + ') ← ' + N.map(x => x.tx).join(' ║ '));

  const C = await pg.evaluate(() => {
    const r = document.getElementById('hv2Rail'); const cs = r ? [...r.children] : [];
    const tx = cs.map(c => (c.innerText || '').replace(/\s+/g, ' ')).join(' ║ ');
    const btn = cs.reduce((a, c) => a.concat([...c.querySelectorAll('button')].map(x => (x.innerText || '').replace(/\s+/g, ' ').trim())), []);
    return { n: cs.length, tx: tx, btn: btn,
             hd: ((document.querySelector('.hv2 .qhd') || {}).innerText || '').replace(/\s+/g, ' ').trim(),
             bar: ((document.querySelector('#cusQ .cusq-n') || {}).innerText || '').replace(/\s+/g, ' ').trim() };
  });
  /* ★ 판 X1090 — [3] [4] [9] 를 <b>뒤집었습니다.</b> 사장님 말씀 (2026-12-21) 「지금 이분에서도, 그렇고」(사라져 있다).
     판 X1079 의 제 판단(「좌우가 겹치니 넓은 화면에선 뺀다」)을 사장님이 뒤집으셨습니다 — <b>기능이 그 자리에
     있는 것</b>이 먼저입니다 (CLAUDE.md 6번). 그래서 이제 「안 선다」 가 아니라 <b>「선다」</b> 를 잽니다.
     ⚠ 그래도 <b>숫자만은</b> 한 곳입니다 — [1] [2] [1b] 는 그대로입니다. 왼쪽 1번째 · 오른쪽 3번째로 갈린
       그 수는 되살리면 사장님께 <b>틀린 숫자</b>를 보여 드립니다 (0-1번). */
  is(C.n > 1 && C.btn.filter(t => /결과만/.test(t)).length > 0, '[3] 왼쪽 카드에 「✍ 결과만」 그대로 선다 (카드 ' + C.n + '장) ← ' + C.btn.join(' · ').slice(0, 90));
  is(C.btn.filter(t => /^(고르기|바꾸기)$/.test(t)).length > 0 || /지금 상황/.test(C.tx),
     '[4] 왼쪽 카드에 「📍 지금 상황 … 고르기」 그대로 선다 ← ' + C.btn.join(' · ').slice(0, 90));
  is(!/\d+\s*번째/.test(C.hd), '[1b] 왼쪽 머리에 「N번째」 없음 ← ' + C.hd);

  /* [5] 길은 안 지웠다 — 두 번째 카드 이름을 누르면 오른쪽 창이 그분으로 */
  const go2 = await pg.evaluate(() => {
    const r = document.getElementById('hv2Rail'); const c = r && r.children[1];
    const nm = c && c.querySelector('.nm'); if (!nm) return { no: 1 };
    const want = (nm.textContent || '').replace('님', '').trim(); nm.click(); return { want: want };
  });
  await pg.waitForTimeout(1800);
  const got = await pg.evaluate(() => ((document.querySelector('#cusOver .cov-nm, #cusOverBox') || {}).innerText || '').replace(/\s+/g, ' ').slice(0, 60));
  is(!go2.no && go2.want && got.indexOf(go2.want) >= 0, '[5] 카드 이름을 누르면 오른쪽 창이 그분(' + (go2.want || '?') + ')으로 — 길은 그대로 ← ' + got.slice(0, 40));
  is(/오늘 볼 분/.test(C.bar) && /\d+\s*번째/.test(C.bar), '[6] 오른쪽 아래 띠는 그대로 말한다 ← ' + C.bar);
  const NOW1 = await pg.evaluate(() => {
    const e = document.querySelector('.hv2 .now1'); return e ? (e.innerText || '').replace(/\s+/g, ' ').trim() : '';
  });
  is(/기록/.test(NOW1), '[9] 넓은 화면 — 왼쪽 「지금 할 일 ✍ … 기록」 그대로 선다 (판 X1090 · 사장님이 뒤집으심) ← ' + (NOW1 || '(줄 없음)'));
  await ctx.close();

  /* ───────────────────── 폰 ───────────────────── */
  head('[390×844] 폰 — 오른쪽 창이 없으니 예전 그대로여야 합니다 (6번)');
  ({ ctx, pg } = await open(390, 844));
  const P = await pg.evaluate(() => {
    const r = document.getElementById('hv2Rail'); const cs = r ? [...r.children] : [];
    return { n: cs.length,
             hd: ((document.querySelector('.hv2 .qhd') || {}).innerText || '').replace(/\s+/g, ' ').trim(),
             tx: cs.map(c => (c.innerText || '').replace(/\s+/g, ' ')).join(' ║ '),
             btn: cs.reduce((a, c) => a.concat([...c.querySelectorAll('button')].map(x => (x.innerText || '').replace(/\s+/g, ' ').trim())), []) };
  });
  is(/\d+\s*번째/.test(P.hd), '[7a] 폰 머리에 「N번째」 그대로 ← ' + P.hd);
  is(P.n > 1 && P.btn.some(t => /결과만/.test(t)), '[7b] 폰 카드에 「✍ 결과만」 그대로 (카드 ' + P.n + '장)');
  is(/지금 상황/.test(P.tx) && P.btn.some(t => /^(고르기|바꾸기)$/.test(t)), '[7c] 폰 카드에 「📍 지금 상황 … 고르기」 그대로');
  const PN = await pg.evaluate(() => { const e = document.querySelector('.hv2 .now1'); return e ? (e.innerText || '').replace(/\s+/g, ' ').trim() : ''; });
  is(/기록/.test(PN), '[9b] 폰 — 「🤝 만남 사이 · 지금 할 일 ✍ … 기록」 그대로 (오른쪽 창이 없으니 여기가 유일한 길 · 6번) ← ' + (PN || '(줄 없음)'));
  await ctx.close();

  is(errs.length === 0, '[8] 콘솔 에러 0건 ' + (errs.length ? '← ' + errs.slice(0, 2).join(' / ') : ''));

  await b.close(); srv.close();
  console.log(bad ? '\ncheck-dupside: ' + bad + '개 틀림' : '\ncheck-dupside: 다 맞음');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.log('  ✗ 자가 터졌습니다 — ' + (e && e.message)); try { srv.close(); } catch (x) {} process.exit(1); });
