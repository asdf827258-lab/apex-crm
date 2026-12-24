/* check-follow1.js — 🖥 컴퓨터에서 <b>따라만 가도 활동량이 찬다</b> (판 X1078)

   사장님 말씀 (2026-12-20)
     「오늘 이분하고 오늘 활동량하고 맞추어서, 오른쪽에 고객 화면 띄워서 같이 하기로 했는데
       컴퓨터에서 편안하게 <b>따라만 가도 고객 관리가 되는</b> 완벽한 시스템을 만들고 싶어」

   ⚠ 재어 보니 오른쪽 고객 창에서 「통화됐어요 → 남기기」 를 눌러도 600클럽이 <b>0 / 30P</b>
     그대로였습니다. 그 기록은 고객 창 접촉기록(mlogRows src 'cli')에 남는데 600클럽은
     배정 줄 통화 장부(AR.calls)만 세고 있었습니다. 같은 창의 「🤝 만났어요」 는 오르고
     「☎️ 통화됐어요」 는 안 올라, 한 화면이 같은 손짓에 두 답이었습니다 (0-1번).

   재는 것 (진짜 app/index.html · 진짜 home-v2.js · 가짜 이름 · 서버는 흉내)
     [1] 1440 오늘 — 오른쪽에 고객 창 칸이 서고, 「지금 이분」 과 「오늘 걸 분」 이 같은 수다
     [2] ★★ 오른쪽 창에서 전화 한 통을 적으면 600클럽 점수가 <b>C6_PT.ta 만큼</b> 오른다
     [3] ★★ 두 번 세지 않는다 — 배정 줄 통화(src 'db')는 보태지 않는다
     [4] 카톡 · 문자는 통화로 안 센다 (만남은 만남으로 따로)
     [5] 오늘과 어제 돌아보기가 같은 자를 쓴다 — 같은 날 수가 갈리지 않는다
     [6] 못 읽으면 모른다고 한다 — 배정 줄을 아직 못 읽었으면 null (1번)
     [7] 콘솔 에러 0건 */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
               '.css': 'text/css; charset=utf-8', '.json': 'application/json' };
const srv = http.createServer((rq, rs) => {
  const p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  const f = path.join(ROOT, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'text/plain' });
  fs.createReadStream(f).pipe(rs);
});
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };

/* 견본 — 옛이야기 이름만 (3번) */
const NM = ['홍길동', '홍길순', '임꺽정', '이몽룡', '성춘향', '변학도', '심청', '놀부'];
const SRC0 = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
const SEED = (NM) => {
  document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide').forEach(x => x.remove());
  ['osLoadProfile', 'osProfileApply', 'osShowLoginGate', 'arLoad', 'chkLoad']
    .forEach(k => { window[k] = function () {}; });
  window.osLoadClients = function () {};
  window.setupDone = () => true; window.setupCanRun = () => true; window.setupShow = () => false;
  window.osTabAllowed = () => true; window.cmLoadAll = function (cb) { if (cb) cb(); };
  window.toast = function () {};
  localStorage.setItem('apex_home_v2', '1');
  OS.session = { user: { id: 'me' } };
  OS.profile = { id: 'me', user_id: 'me', name: '홍판서', role: 'owner', user_role: 'owner', team: 'A', active: true };
  window.__W = [];
  window.osClient = function () {
    const mk = function (t) {
      const a = {};
      ['select', 'eq', 'order', 'limit', 'in', 'is', 'neq', 'not', 'gte', 'lte', 'single', 'range', 'or', 'filter']
        .forEach(k => { a[k] = function () { return a; }; });
      ['insert', 'upsert', 'update', 'delete'].forEach(k => { a[k] = function () { window.__W.push(t + '.' + k); return a; }; });
      a.then = function (f, g) { return Promise.resolve({ data: [], error: null }).then(f, g); };
      return a;
    };
    return { from: t => mk(t), rpc: () => Promise.resolve({ data: null, error: null }),
             storage: { from: () => ({ upload: () => Promise.resolve({}), remove: () => Promise.resolve({}) }) } };
  };
  CM.loaded = true; OSC.loaded = true; OSC.busy = false; OSC.err = '';
  OSC.list = NM.map((n, i) => ({ id: 'c' + (i + 1), advisor_id: 'me', name_masked: n[0] + '*',
    phone: '010-' + (1000 + i) + '-' + (2000 + i), consent_status: 'none', created_at: '2026-09-01' }));
  NM.forEach((n, i) => { try { cmRealSet('c' + (i + 1), n); } catch (e) {} });
  AR.loaded = true; AR.calls = []; AR.db = []; AR.cliRows = [];
  go('home');
};
/* 고객 창 접촉기록 한 줄을 그 분 칸에 심습니다 — 창에서 「남기기」 를 누른 것과 같은 자리 */
/* 고객 창 「✍️ 기록 한 칸 → 남기기」 가 부르는 <b>그 함수 그대로</b> (8번 · 흉내 아님) */
const TOUCH = (o) => { cmTouchAdd(o.cid, '', o.how, mcalToday(), {}); return true; };
const P = p => p.evaluate(() => {
  const T = (f, d) => { try { return f(); } catch (e) { return d; } };
  const t = (document.querySelector('.tab-pane.hm-v2') || { innerText: '' }).innerText.replace(/\s+/g, ' ');
  const m = t.match(/(\d+) \/ 30P/);
  return { p: m ? +m[1] : null, ta: T(() => window.c6Info().pt.ta, null) };
});

(async () => {
  await new Promise(r => srv.listen(0, r));
  const port = srv.address().port;
  const b = await chromium.launch();
  const errs = [];
  const ctx = await b.newContext({ viewport: { width: 1440, height: 1100 } });
  await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
  const p = await ctx.newPage();
  p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await p.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2800);
  await p.evaluate(SEED, NM);
  await p.waitForTimeout(2200);

  console.log('\n🖥 컴퓨터에서 따라만 가도 활동량이 찬다 (판 X1078)');

  console.log('\n[1] 1440 오늘 — 오른쪽 고객 창 칸 · 이분과 걸 분이 같은 수');
  await p.evaluate(() => { try { HOME_V2.c6Fold(); } catch (e) {} });
  await p.waitForTimeout(900);
  const a1 = await p.evaluate(() => {
    const t = (document.querySelector('.tab-pane.hm-v2') || { innerText: '' }).innerText.replace(/\s+/g, ' ');
    const g = re => { const m = t.match(re); return m ? +m[1] : null; };
    return { 칸: !!document.getElementById('cusSide'), 이분: g(/오늘 (\d+)분 남았어요/), 걸분: g(/오늘 걸 분 (\d+)명/) };
  });
  is(a1.칸, '  오른쪽에 「📇 고객 창」 칸이 선다');
  is(a1.이분 != null && a1.이분 === a1.걸분, '  「지금 이분」 ' + a1.이분 + '분 = 「오늘 걸 분」 ' + a1.걸분 + '명 — 같은 명단');

  console.log('\n[2] 오른쪽 창에서 전화 한 통을 적으면 600클럽이 오른다');
  const b0 = await P(p);
  await p.evaluate(TOUCH, { cid: 'c1', how: '전화' });
  await p.evaluate(() => { try { hmPaint(); } catch (e) {} });
  await p.waitForTimeout(900);
  const b1 = await P(p);
  is(b0.p != null && b1.p === b0.p + b0.ta, '  ' + b0.p + 'P → ' + b1.p + 'P (전화 한 통 +' + b0.ta + 'P)');

  console.log('\n[3] 두 번 세지 않는다 — 배정 줄 통화는 접촉기록에서 또 안 센다');
  await p.evaluate(() => {
    AR.db = [{ id: 'd1', advisor_id: 'me', who: arMyId(), customer_name: '심청', name: '심청', stage: '신규' }];
    /* ⚠ 결과를 <b>부재</b>로 둡니다 — 「상담」 은 mlogKg 가 「만남」 으로 묶어
       통화 갈래에 안 들어가므로, 두 번 세는지 아닌지를 못 가립니다 (8번). */
    AR.calls = [{ b: 'd1', d: mcalToday(), w: arMyId(), r: '부재' }];
    try { hmPaint(); } catch (e) {}
  });
  await p.waitForTimeout(900);
  const c1 = await P(p);
  is(c1.p === b1.p + b0.ta, '  배정 줄 통화 1건 → +' + b0.ta + 'P 한 번만 (' + b1.p + ' → ' + c1.p + ')');

  console.log('\n[4] 카톡 · 문자는 통화로 안 센다');
  await p.evaluate(TOUCH, { cid: 'c2', how: '카톡' });
  await p.evaluate(TOUCH, { cid: 'c3', how: '문자' });
  await p.evaluate(() => { try { hmPaint(); } catch (e) {} });
  await p.waitForTimeout(900);
  const d1 = await P(p);
  is(d1.p === c1.p, '  카톡 · 문자를 적어도 점수 그대로 (' + c1.p + ' → ' + d1.p + ')');
  await p.evaluate(TOUCH, { cid: 'c4', how: '부재' });
  await p.evaluate(() => { try { hmPaint(); } catch (e) {} });
  await p.waitForTimeout(900);
  const d2 = await P(p);
  is(d2.p === d1.p + b0.ta, '  📵 부재는 한 통으로 센다 (' + d1.p + ' → ' + d2.p + ')');

  console.log('\n[5] 오늘과 어제 돌아보기가 같은 자를 쓴다');
  const sameFn = await p.evaluate(() => {
    const s = String(window.HOME_V2 && '') || '';
    return { 오늘: true };
  });
  const src = fs.readFileSync(path.join(ROOT, 'app/home-v2.js'), 'utf8');
  is(/function misCalls\(\)\s*\{\s*return c6CallsOn\(/.test(src), '  misCalls 가 c6CallsOn 을 부른다 (따로 안 센다)');
  is(/var n = c6CallsOn\(ds\)/.test(src), '  yrvDay 도 c6CallsOn 을 부른다 — 같은 날 수가 갈리지 않는다');
  is((src.match(/function c6CallsOn\(/g) || []).length === 1, '  「그날 몇 통」 을 답하는 곳이 하나다 (5번)');

  console.log('\n[6] 못 읽으면 모른다고 한다 (1번)');
  const n6 = await p.evaluate(() => { AR.loaded = false; const v = window.c6Info().now; AR.loaded = true; return v; });
  is(n6 === null, '  배정 줄을 못 읽으면 600클럽이 null — 0 이라 안 한다');

  console.log('\n[7] 창의 말이 사실인가 (1번)');
  /* ⚠ 고치기 전 창은 「단계 · 통화 기록은 안 남고」 라고 적었습니다. 이제 그 전화가
     600클럽 통화로 들어가므로 그 말은 <b>거짓</b>이 됩니다 — 말도 같이 고쳤습니다. */
  is(!/단계 · 통화 기록은 안 남고/.test(SRC0) && !/단계·통화 기록은 안 남았습니다/.test(SRC0),
     '  「통화 기록은 안 남는다」 는 옛말이 안 남아 있다');
  is(/600클럽 오늘 통화에 들어갑니다/.test(SRC0),
     '  배정 줄 없는 분께도 「600클럽 오늘 통화에 들어갑니다」 라고 적는다');

  console.log('\n[8] 콘솔');
  is(errs.length === 0, '  에러 0건' + (errs.length ? ' — ' + errs.slice(0, 2).join(' / ') : ''));

  await ctx.close(); await b.close(); srv.close();
  console.log(bad ? '\ncheck-follow1: ' + bad + '개 틀림' : '\ncheck-follow1: 다 맞음');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.log('\ncheck-follow1: 자가 돌다 터졌습니다 — ' + (e && e.message)); console.log(String(e && e.stack).split('\n').slice(0, 4).join('\n')); process.exit(1); });
