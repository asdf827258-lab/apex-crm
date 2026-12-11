/* ══════════════════════════════════════════════════════════════════
   check-onepage.js — 🪪 <b>고객 창 첫 화면 한 장</b> (판 X748 · 고객 창 하나 2판)

   사장님 말씀 (2026-12-05) — 「고객 창을 "하나로" 만들어서 "간소화" 하고
   꾸준히 관리할수 있도록」 → 계획 X744(A 한 장 + 접기) → 「추천으로 해」 →
   「그 다음것해」.

   ── 재어 본 사실 (폰 390×844 · 새 고객 화면) ─────────────────────────
   · 고치기 전 첫 탭 길이 <b>3,008px</b>(폰 화면 3.6장) · 보이는 누를 것 <b>57</b>
     (같은 견본 · 계획 때 다른 견본으로 2,984px · 88).
   · 고친 뒤 <b>791px</b> · <b>12</b>.

   ── 이 자가 보는 것 (눈에 보이는 결과로 잽니다 · 8번) ───────────────
   [1] 새 고객 화면이 켜지고 첫 화면이 「한 장」 꼴이다
   [2] ★★ 길이 — 폰 화면 한 장 안팎(950px 아래)
   [3] ★★ 보이는 누를 것 12 아래 (배정 줄이 있는 분은 목표 금액 단추 하나 더 — 13)
   [4] ★★ 칸이 하나도 안 사라졌다 — 단계 · 지금 상황 · 권할 것 · 아는 것 · 보험 · 탭 넷 ·
       고치기 줄이 접힌 칸 안에 그려져 있다 (「↩ 예전 화면」 은 판 X761 에서 걷었습니다)
   [5] 접힌 칸은 누르면 <b>그 자리에서</b> 펴진다 — 화면 · 탭이 안 옮겨진다
   [6] 「연락 기록 전체」 를 누를 때만 요약 밑 연락 칸이 선다
   [7] 기록 한 칸 — 들은 말 + 결과를 있던 길(cuwLog → cshMark · CSH_RES)로 적는다
   [8] 오늘 약속이면 다음 할 일 띠에 💬 확인 카톡이 남는다
   [9] ★ 예전에 「↩ 예전 화면」 을 고른 기기(old)도 이제 한 장 (판 X761 · 고객 창은 하나)
   [10] 조용히 터진 곳이 없다
   [11] 이름이 겹쳐 남의 단추를 빼앗지 않는다 — 🧭 자세히는 권할 것 시트 · g.cusV2* 는 한 번씩
      (2판을 만들다 기록 한 칸이 cusV2Rec 를 덮어 홈 「권할 것」 이 기록을 적을 뻔했습니다)

   ★ 견본 이름은 홍길동 식구만 씁니다 (3번). 바깥은 다 막고 잽니다 (7번).
   ══════════════════════════════════════════════════════════════════ */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = process.cwd();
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
/* 눈금 — 늘면 빨간불, 줄이면 같이 내립니다 (0-1번) */
const H_MAX = 950, TAP_MAX = 12;

const SEED = () => {
  document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide').forEach(x => x.remove());
  ['osLoadProfile', 'osProfileApply', 'osShowLoginGate', 'arLoad', 'osLoadClients', 'chkLoad']
    .forEach(k => { window[k] = function () {}; });
  window.setupDone = () => true; window.setupCanRun = () => true; window.setupShow = () => false;
  window.osTabAllowed = () => true; window.cmLoadAll = function (cb) { if (cb) cb(); };
  window.__T = ''; window.toast = function (m) { window.__T = String(m); };
  OS.session = { user: { id: 'me' } };
  OS.profile = { id: 'me', user_id: 'me', name: '홍판서', role: 'member', user_role: 'member', team: 'A', active: true };
  window.osClient = function () {
    const mk = function () {
      const a = {};
      ['order', 'limit', 'in', 'is', 'neq', 'not', 'gte', 'lte', 'single', 'range', 'or', 'filter', 'select', 'eq', 'insert', 'upsert', 'delete', 'update']
        .forEach(k => { a[k] = function () { return a; }; });
      a.then = function (f, g) { return Promise.resolve({ data: [], error: null }).then(f, g); };
      return a;
    };
    return { from: () => mk(), rpc: () => Promise.resolve({ data: null, error: null }),
             storage: { from: () => ({ upload: () => Promise.resolve({}), remove: () => Promise.resolve({}) }) } };
  };
  CM.loaded = true;
  CM.meta = { c1: { touch: [{ at: '2026-12-02', how: '전화', note: '보장분석 자료 받기로' }, { at: '2026-11-28', how: '전화', note: '부재' }] } };
  OSC.loaded = true;
  OSC.list = [{ id: 'c1', advisor_id: 'me', name_masked: '홍*동', consent_status: 'none', created_at: '2026-09-03' }];
  AR.loaded = true; AR.calls = []; AR.noLink = false;
  AR.cliRows = [{ id: 'c1', who: 'me', nm: '홍*동' }];
  AR.db = [];
  go('home');
};
/* 보이는 누를 것 — 접힌 칸 안 · 감춘 칸은 안 셉니다. 누를 것 안의 누를 것은 하나로 */
const TAPS = () => {
  const w = document.getElementById('cusWin');
  const sel = 'button,a[href],a[onclick],input:not([type=hidden]),select,textarea,[onclick],[role=button],summary';
  const vis = e => {
    if (!e.offsetParent) return false;
    if (e.checkVisibility && !e.checkVisibility({ checkVisibilityCSS: true, contentVisibilityAuto: true })) return false;
    const R = e.getBoundingClientRect(); return R.width > 0 && R.height > 0;
  };
  const els = [].slice.call(w.querySelectorAll(sel)).filter(vis).filter((e, i, a) => !a.some(o => o !== e && o.contains(e)));
  return { n: els.length, h: Math.round(w.getBoundingClientRect().height),
           list: els.map(e => (e.innerText || e.placeholder || e.tagName).replace(/\s+/g, ' ').slice(0, 14)) };
};

(async () => {
  await new Promise(r => srv.listen(0, r));
  const port = srv.address().port;
  const b = await chromium.launch();
  const open = async (v2, human) => {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.addInitScript(v => { try { localStorage.setItem('apex_cus_v2', v); } catch (e) {} }, v2);
    /* 사람 기기처럼(navigator.webdriver 끔) — 자동 점검 브라우저는 일부러 예전 화면이라, 기기 고르기를 재려면 끕니다 */
    if (human) await ctx.addInitScript(() => { try { Object.defineProperty(navigator, 'webdriver', { get: () => false }); } catch (e) {} });
    await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
    const p = await ctx.newPage();
    p.errs = []; p.on('pageerror', e => p.errs.push(String(e).slice(0, 160)));
    await p.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
    await p.waitForTimeout(2600);
    await p.evaluate(SEED);
    await p.waitForTimeout(300);
    await p.evaluate(() => cusGo({ cli: 'c1' }));
    await p.waitForTimeout(900);
    return { p, ctx };
  };

  console.log('\n🪪 고객 창 첫 화면 한 장 (판 X748 · 고객 창 하나 2판)');
  const { p, ctx } = await open('1');

  console.log('\n[1] 새 고객 화면 · 「한 장」 꼴');
  const R1 = await p.evaluate(() => { const w = document.getElementById('cusWin'); return { on: w.classList.contains('cv2-on'), one: !!w.querySelector('.cv2 .one'), tab: w.getAttribute('data-tab') }; });
  is(R1.on && R1.one && R1.tab === 'sum', '  새 화면(cv2-on) · 요약 탭 · .one — ' + JSON.stringify(R1));

  const M = await p.evaluate(TAPS);
  console.log('\n[2] ★★ 길이 — 폰 화면 한 장 안팎');
  is(M.h > 300 && M.h <= H_MAX, '  첫 화면 ' + M.h + 'px (눈금 ' + H_MAX + 'px · 고치기 전 3,008px · 폰 한 장 844px)');
  console.log('\n[3] ★★ 보이는 누를 것');
  is(M.n >= 8 && M.n <= TAP_MAX, '  ' + M.n + '개 (눈금 ' + TAP_MAX + ' · 고치기 전 57) — ' + M.list.join(' | '));

  console.log('\n[4] ★★ 칸이 하나도 안 사라졌다 — 접힌 칸 안에 그대로');
  const R4 = await p.evaluate(() => {
    const d = document.querySelector('#cusWin .fd[data-fd="deep"]'), m = document.querySelector('#cusWin .fd[data-fd="more"]');
    const dh = d ? d.innerHTML : '', mh = m ? m.innerHTML : '';
    return { deep: ['class="steps"', 'class="sit"', 'class="recc"', '<b>아는 것</b>', '<b>보험</b>'].filter(k => dh.indexOf(k) < 0),
             more: ["cusTab('cov')", "cusTab('doc')", "cusTab('info')", 'cusV2Talk()', 'cusV2Log()', "cuwSheet('base')", "cuwSheet('fam')", "cuwSheet('stage')", "cuwSheet('cns')"].filter(k => mh.indexOf(k) < 0),
             old: mh.indexOf('cusV2Use(false)') >= 0,   /* 판 X761 — 「↩ 예전 화면」 은 걷었습니다(고객 창은 하나) */
             closed: !!d && !d.open && !!m && !m.open };
  });
  is(!R4.deep.length, '  🔎 이분 자세히 안에 단계 · 지금 상황 · 권할 것 · 아는 것 · 보험 — 빠진 것 ' + (R4.deep.join(', ') || '없음'));
  is(!R4.old, '  📂 더 보기에 「↩ 예전 화면」 이 없다 — 고객 창은 하나 (판 X761)');
  is(!R4.more.length, '  📂 더 보기 안에 탭 넷 · 연락 기록 전체 · ✍️ 기록 시트 · 고치기 줄 — 빠진 것 ' + (R4.more.join(', ') || '없음'));
  is(R4.closed, '  처음엔 둘 다 접혀 있다');

  console.log('\n[5] 접힌 칸은 <b>그 자리에서</b> 펴진다');
  const R5 = await p.evaluate(() => {
    document.querySelector('#cusWin .fd[data-fd="deep"]>summary').click();
    const st = document.querySelector('#cusWin .fd[data-fd="deep"] .steps');
    return { open: document.querySelector('#cusWin .fd[data-fd="deep"]').open, vis: !!(st && st.checkVisibility()), tab: currentTab(), over: !!document.querySelector('#cusOver.on #cusWin'), dt: document.getElementById('cusWin').getAttribute('data-tab') };
  });
  /* 판 X814 — 홈에서 열었으면 홈 위 덮개(#cusOver) 안 · 그 자리 그대로 */
  is(R5.open && R5.vis && (R5.tab === 'clients' || (R5.tab === 'home' && R5.over)) && R5.dt === 'sum', '  🔎 이분 자세히 → 단계 칸이 보이고 화면 · 탭 그대로 — ' + JSON.stringify(R5));
  await p.evaluate(() => { document.querySelector('#cusWin .fd[data-fd="deep"]').open = false; });

  console.log('\n[6] 「연락 기록 전체」 를 누를 때만 연락 칸');
  const R6 = await p.evaluate(() => {
    const tl = document.getElementById('cuwTl'), before = !!(tl && tl.checkVisibility());
    document.querySelector('#cusWin .fd[data-fd="more"]>summary').click();
    const btn = [].slice.call(document.querySelectorAll('#cusWin .fd[data-fd="more"] button')).find(x => x.getAttribute('onclick') === 'cusV2Talk()');
    if (btn) btn.click();
    return { before, after: !!(tl && tl.checkVisibility()), btn: !!btn };
  });
  is(!R6.before, '  처음엔 요약 밑 연락 칸(기록 전체)이 안 보인다 — 첫 화면이 길어지지 않게');
  is(R6.btn && R6.after, '  「🧵 연락 기록 전체」 → 그 칸이 선다');

  console.log('\n[7] 기록 한 칸 — 있던 길(cuwLog → cshMark)로');
  await p.evaluate(() => cusGo({ cli: 'c1' }));
  await p.waitForTimeout(500);
  const R7 = await p.evaluate(() => {
    const keep = window.cshMark; let got = null;
    window.cshMark = function (id, key, tc) { got = { id, key, note: tc && tc.note, how: tc && tc.how }; };
    const inp = document.getElementById('cv2Note'); if (inp) inp.value = '다음 주에 가족과 상의';
    const bt = document.querySelector('#cusWin .rec1 [data-res="miss"]'); if (bt) bt.click();
    window.cshMark = keep;
    return { got, n: document.querySelectorAll('#cusWin .rec1 [data-res]').length, all: CSH_RES.length, cleared: inp ? inp.value === '' : false };
  });
  is(R7.n === R7.all && R7.all >= 5, '  결과 ' + R7.n + '/' + R7.all + '개 — CSH_RES 표 그대로');
  is(!!R7.got && R7.got.id === 'c1' && R7.got.key === 'miss' && R7.got.note === '다음 주에 가족과 상의',
     '  「부재」 + 들은 말 → cshMark(c1, miss, 들은 말) — ' + JSON.stringify(R7.got));
  is(R7.cleared, '  적고 나면 칸이 비워진다');

  console.log('\n[8] 오늘 약속이면 💬 확인 카톡이 남는다');
  const R8 = await p.evaluate(() => {
    const t = cuwToday();
    const keep = window.cuwAppt; window.cuwAppt = () => t + 'T12:00:00+09:00';   /* 한국 낮 12시 — 기계 시간대와 상관없이 「오늘」 */
    cusV2Use(true);   /* 다시 그림 */
    const nb = document.querySelector('#cusWin .nxb'), txt = nb ? nb.innerText : '', bt = nb ? nb.querySelector('button') : null;
    window.cuwAppt = keep; cusV2Use(true);
    return { txt: txt.replace(/\s+/g, ' '), bt: bt ? bt.textContent : '' };
  });
  is(/약속/.test(R8.txt) && /확인 카톡/.test(R8.bt), '  ' + R8.txt + ' · ' + R8.bt);

  console.log('\n[11] 이름이 겹쳐 남의 단추를 빼앗지 않는다');
  const R11 = await p.evaluate(() => {
    const sh = document.getElementById('cv2Sheet'); if (sh) sh.innerHTML = '';
    const d = document.querySelector('#cusWin .fd[data-fd="deep"]'); if (d) d.open = true;
    const bt = d && [].slice.call(d.querySelectorAll('.recc button')).find(x => /자세히/.test(x.textContent));
    if (bt) bt.click();
    const s2 = document.getElementById('cv2Sheet');
    return { bt: !!bt, sheet: !!(s2 && /님께 권할 것<\/div><h1>🧭/.test(s2.innerHTML)) };
  });
  is(R11.bt && R11.sheet, '  🔎 안 「🧭 권할 것 · 자세히」 → 권할 것 시트(「○○님께 권할 것」)가 열린다 — 기록 한 칸이 그 이름을 덮지 않았다 — ' + JSON.stringify(R11));
  {
    const CV = fs.readFileSync(path.join(ROOT, 'app/cus-v2.js'), 'utf8'), seen = {}, dup = [];
    (CV.match(/\bg\.(cusV2\w*)\s*=(?!=)/g) || []).forEach(x => { const n = x.match(/cusV2\w*/)[0]; if (seen[n]) dup.push(n); seen[n] = 1; });
    is(Object.keys(seen).length > 10 && !dup.length, '  cus-v2.js 의 바깥 이름(g.cusV2*) ' + Object.keys(seen).length + '개가 한 번씩만 — 두 번 단 이름 ' + (dup.join(', ') || '없음'));
  }

  console.log('\n[10] 조용히 터진 곳이 없다');
  is(!p.errs.length, '  콘솔 터짐 ' + p.errs.length + '건' + (p.errs.length ? ' — ' + p.errs.join(' | ') : ''));
  await ctx.close();

  console.log('\n[9] ★ 예전에 「↩ 예전 화면」 을 골랐던 기기도 이제 한 장 (판 X761 · 고객 창은 하나)');
  const O = await open('old', true);
  const R9 = await O.p.evaluate(() => {
    const w = document.getElementById('cusWin'), c = document.getElementById('cuwCompose');
    return { on: w.classList.contains('cv2-on'), one: !!w.querySelector('.cv2 .one'), compose: !!(c && c.checkVisibility()) };
  });
  is(R9.on && R9.one, '  old 기기 — 새 한 장 꼴이 선다(예전 요약으로 안 돌아감) — ' + JSON.stringify(R9));
  is(!O.p.errs.length, '  old 기기 콘솔 터짐 ' + O.p.errs.length + '건');
  await O.ctx.close();

  await b.close(); srv.close();
  console.log(bad ? ('\n✗ ' + bad + '가지 어긋남') : ('\n✓ 첫 화면이 한 장입니다 — ' + M.h + 'px · 누를 것 ' + M.n));
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
