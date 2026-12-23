/* ══════════════════════════════════════════════════════════════════
   check-nextday.js — 📅 <b>다음엔 언제?</b> (판 X749 · 고객 창 하나 3판)

   사장님 말씀 (2026-12-05) — 「고객 창을 "하나로" 만들어서 "간소화" 하고 꾸준히 관리할수
   있도록」 → 계획 X744 에서 「다음 연락일은 꼭 정하게(안 고르면 한 번 더 묻기)」 → 「응 진행해」.

   ── 재어 찾은 것 (2026-12-06 · 고치기 전) ──────────────────────────────
   · 다음 할 일이 <b>없는</b> 분에게 결과를 누르면 날짜가 <b>안 남았습니다</b> — 그런데 알림은
     「다음에 뜰 날은 2026-12-07 입니다」 라고 적었습니다 (1번).
   · <b>밀린</b> 할 일(12/01)이 있는 분은 새 날이 <b>하나 더 쌓여</b>(12/09) 밀린 줄이 맨 위에
     그대로 남았습니다 — 연락을 해도 「밀림」.

   ── 이 자가 보는 것 (눈에 보이는 결과로 · 8번) ───────────────────────
   [1] ★★ 할 일 없는 분 → 결과 → 「다시 연락」 한 줄이 그 날로 남고, 알림 말이 그 날 그대로
   [2] ★★ 밀린 할 일 → 쌓지 않고 옮김
   [3] 앞날로 잡힌 약속은 규칙이 덮지 않음
   [4] ★★ 적고 나면 「다음엔 언제?」 시트 — 칩 다섯 + 날짜 칸 · 규칙 날이 골라져 있음
   [5] 다른 날을 고르면 그 날로 옮김(줄은 안 늘어남) · 지난 날은 못 고름
   [6] ★★ 날짜가 없으면 닫아도 한 번 더 · 그래도 안 고르면 「날짜 없음」 이라고 말함
   [7] 결과 없는 기록 — 단계 기다림 일수(tdoWait)가 있으면 그 날을 골라 둠
   [8] 새 고객 화면 「기록 한 칸」 · 「✍️ 기록 남기기」 도 같은 길
   [9] CRM 에만 있는 분(고객 번호 없음)은 안 물음
   [10] 서버 · 기기 저장 · 새 옷 없음 · cshMark 가 옛 길(cmNextSave)로 안 감
   [11] 조용히 터진 곳 없음

   ★ 견본 이름은 홍길동 식구만 (3번). 바깥은 다 막고 잽니다 (7번).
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

(async () => {
  await new Promise(r => srv.listen(0, r));
  const port = srv.address().port;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(() => { try { localStorage.setItem('apex_cus_v2', '1'); } catch (e) {} });
  await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await p.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2500);
  await p.evaluate(SEED);
  await p.waitForTimeout(300);
  await p.evaluate(() => {
    window.__T = []; window.toast = m => window.__T.push(String(m));
    window.__S = 0; const k = window.cmSave; window.cmSave = function () { window.__S++; return k.apply(this, arguments); };
    window.__D = n => cshDayPlus(n);
  });
  const W = ms => p.waitForTimeout(ms || 350);
  const nx = () => p.evaluate(() => cmNextAll('c1').map(x => [x.what, x.due]));
  const sheet = () => p.evaluate(() => { const s = document.getElementById('cusNxSheet');
    return s ? { on: s.checkVisibility(), txt: s.innerText.replace(/\s+/g, ' '), sel: (s.querySelector('.t-chip.on') || {}).getAttribute ? s.querySelector('.t-chip.on').getAttribute('data-nx') : '',
                 chips: s.querySelectorAll('.t-chip[data-nx]').length, date: !!s.querySelector('input[type=date]'), ok: (s.querySelector('#cusNxOk') || {}).disabled } : null; });
  const reset = nxv => p.evaluate(v => { CM.meta.c1.nx = v; CM.meta.c1.next = null; window.__T.length = 0; window.__S = 0; cusNxShut(); }, nxv);
  const today = await p.evaluate(() => cmToday());
  const D = n => p.evaluate(x => cshDayPlus(x), n);

  console.log('\n📅 다음엔 언제? (판 X749 · 고객 창 하나 3판)');

  console.log('\n[1] ★★ 다음 할 일이 없는 분 — 결과를 누르면 날짜가 정말 남는다');
  await reset([]);
  await p.evaluate(() => cshMark('c1', 'miss', { note: '부재', how: '전화' })); await W();
  let L = await nx(), d1 = await D(1), T = await p.evaluate(() => window.__T.join(' | '));
  is(L.length === 1 && L[0][1] === d1 && L[0][0] === '다시 연락', '  부재(1일 뒤) → 「다시 연락 · ' + d1 + '」 한 줄 — ' + JSON.stringify(L));
  is(!/무엇을 할지 한 줄만/.test(T) && T.indexOf('다음 연락은 ' + d1) >= 0, '  알림 말이 저장된 날 그대로(거짓 날짜 없음) — ' + T.slice(0, 120));

  console.log('\n[2] ★★ 밀린 할 일이 있는 분 — 쌓지 않고 옮긴다');
  await reset([{ k: 'a', what: '보장분석 자료 전화', due: '2026-01-05', at: '2026-01-01' }]);
  await p.evaluate(() => cshMark('c1', 'call', { note: '통화', how: '전화' })); await W();
  L = await nx(); const d3 = await D(3);
  is(L.length === 1 && L[0][0] === '보장분석 자료 전화' && L[0][1] === d3, '  밀린 「보장분석 자료 전화」 가 ' + d3 + ' 로 옮겨짐 · 한 줄 그대로 — ' + JSON.stringify(L));

  console.log('\n[3] 앞날로 잡힌 약속은 규칙이 덮지 않는다');
  const far = await D(20);
  await reset([{ k: 'b', what: '증권 전달', due: far, at: today }]);
  await p.evaluate(() => cshMark('c1', 'miss', { note: '부재', how: '전화' })); await W();
  L = await nx(); T = await p.evaluate(() => window.__T.join(' | '));
  is(L.length === 1 && L[0][1] === far, '  「증권 전달 · ' + far + '」 그대로 — ' + JSON.stringify(L));
  is(T.indexOf('잡혀 있던 ' + far + ' 그대로') >= 0, '  그렇다고 말한다');
  let S = await sheet();
  is(S && S.on && S.sel === '' && /잡혀 있던 날/.test(S.txt), '  묻는 시트도 그 날을 골라 둔다(칩에 없는 날이면 날짜 칸에) — ' + JSON.stringify(S && { sel: S.sel, t: S.txt.slice(0, 60) }));
  const dv = await p.evaluate(() => document.getElementById('cusNxDate').value);
  is(dv === far, '  날짜 칸 = ' + dv);

  console.log('\n[4] ★★ 적고 나면 「다음엔 언제?」 — 규칙 날을 먼저 골라 둔다');
  await reset([]);
  await p.evaluate(() => cshMark('c1', 'call', { note: '통화', how: '전화' })); await W();
  S = await sheet();
  is(S && S.on && S.chips === 5 && S.date && S.sel === d3, '  시트가 뜬다 · 칩 다섯(내일 · 3일 · 1주 · 2주 · 1달) + 날짜 칸 · 통화(3일)가 골라져 있다 — ' + JSON.stringify(S && { sel: S.sel, chips: S.chips }));
  is(/다음엔 언제/.test(S.txt) && /규칙대로/.test(S.txt) && /홍\*동님/.test(S.txt), '  「홍*동님 — 다음엔 언제?」 · 왜 골라 두었는지(규칙대로) — 이름은 가린 채');
  const S0 = await p.evaluate(() => window.__S);
  await p.evaluate(() => document.getElementById('cusNxOk').click()); await W();
  is(await p.evaluate(() => !document.getElementById('cusNxSheet')) && (await p.evaluate(() => window.__S)) === S0, '  골라 둔 그대로 「정하기」 → 닫히고 서버 한 번 더 안 부름(이미 저장됨)');

  console.log('\n[5] 다른 날을 고르면 그 날로 옮긴다 — 줄은 안 늘어난다');
  await reset([]);
  await p.evaluate(() => cshMark('c1', 'miss', { note: '부재', how: '전화' })); await W();
  const d7 = await D(7);
  await p.evaluate(v => document.querySelector('#cusNxSheet .t-chip[data-nx="' + v + '"]').click(), d7); await W(100);
  S = await sheet();
  is(S.sel === d7 && /정하기/.test(S.txt), '  「1주」 를 누르면 그것이 켜진다');
  await p.evaluate(() => document.getElementById('cusNxOk').click()); await W();
  L = await nx(); T = await p.evaluate(() => window.__T.join(' | '));
  is(L.length === 1 && L[0][1] === d7, '  다음 연락 ' + d7 + ' · 한 줄 — ' + JSON.stringify(L));
  is(/로 잡았습니다/.test(T), '  잡았다고 말한다');
  const past = await p.evaluate(() => { cusNxAsk('c1', ''); cusNxPick('2020-01-01'); return CUS_NX.sel; });
  is(past === '', '  지난 날은 못 고른다');
  await p.evaluate(() => cusNxShut());

  console.log('\n[6] ★★ 날짜가 없으면 닫아도 한 번 더 묻는다 — 그래도 안 고르면 「날짜 없음」 이라고 말한다');
  await reset([]);
  await p.evaluate(() => cusNxAskFree('c1')); await W(100);
  S = await sheet();
  is(S && S.on && S.ok === true && S.sel === '', '  결과 없는 기록 뒤 — 아무것도 안 골라 둠(단계를 모름) · 「정하기」 는 못 누름');
  await p.evaluate(() => document.getElementById('cusNxDim').click()); await W(100);
  S = await sheet();
  is(S && S.on && /날짜 없음/.test(S.txt) && /날짜 없이 두기/.test(S.txt), '  닫으면 한 번 더 — 「날짜가 없으면 명단 맨 아래 「날짜 없음」」');
  await p.evaluate(() => document.getElementById('cusNxDim').click()); await W(100);
  T = await p.evaluate(() => window.__T.join(' | '));
  is(!(await sheet()) && /다음 연락일 없이 남았습니다/.test(T) && (await nx()).length === 0, '  두 번째도 닫으면 시트가 사라지고, 날짜 없이 남았다고 말함 · 지어 잡지 않음');
  await p.evaluate(() => { CM.meta.c1.nx = []; window.__T.length = 0; cusNxAskFree('c1'); }); await W(100);
  await p.evaluate(v => document.querySelector('#cusNxSheet .t-chip[data-nx="' + v + '"]').click(), d3); await W(100);
  await p.evaluate(() => document.getElementById('cusNxOk').click()); await W();
  L = await nx();
  is(L.length === 1 && L[0][1] === d3 && L[0][0] === '다시 연락', '  고르면 그 날로 「다시 연락」 이 잡힌다 — ' + JSON.stringify(L));

  console.log('\n[7] 단계 기다림 일수가 있으면 그 날을 골라 둔다(결과 없는 기록)');
  await reset([]);
  const W7 = await p.evaluate(() => { OSC.list[0].stage = '증권전달'; cusNxAskFree('c1'); return [tdoWait('증권전달'), CUS_NX.sel, CUS_NX.why]; });
  const dw = await D(W7[0]);
  is(W7[0] > 0 && W7[1] === dw && /증권전달 단계 기다림/.test(W7[2]), '  증권전달 기다림 ' + W7[0] + '일 → ' + W7[1] + ' 골라 둠 — ' + W7[2]);
  await p.evaluate(() => { OSC.list[0].stage = 'AP'; cusNxShut(); });

  console.log('\n[8] 새 고객 화면 「기록 한 칸」 · 「기록 남기기」 도 같은 길');
  await reset([]);
  await p.evaluate(() => cusGo({ cli: 'c1' })); await W(900);
  await p.evaluate(() => { document.getElementById('cv2Note').value = '다음 주 상의'; document.querySelector('#cusWin .rec1 [data-res="later"]').click(); }); await W();
  S = await sheet(); L = await nx(); const d7b = await D(7);
  is(S && S.on && S.sel === d7b && L.length === 1 && L[0][1] === d7b, '  기록 한 칸 「다음에」 → 7일 뒤가 잡히고 「다음엔 언제?」 — ' + JSON.stringify(L));
  await p.evaluate(() => cusNxShut());
  await reset([]);
  await p.evaluate(() => { cusV2Log(); }); await W(200);
  await p.evaluate(() => { document.getElementById('cv2LogIn').value = '카톡으로 자료 보냄'; cusV2LogPut(); }); await W(600);
  S = await sheet();
  is(S && S.on && /다음엔 언제/.test(S.txt), '  ✍️ 기록 남기기(카톡 · 만남 · 결과 없이) → 적고 나면 「다음엔 언제?」');
  await p.evaluate(() => cusNxShut());

  console.log('\n[9] CRM 에만 있는 분(고객 번호 없음)은 안 묻는다 — 담을 자리가 없다(1번)');
  await reset([]);
  await p.evaluate(() => { CSH.dbid = ''; cshMark('', 'miss'); }); await W(200);
  is(!(await sheet()), '  cshMark(빈 번호) → 시트 없음');

  console.log('\n[10] 서버 · 저장 · 옷');
  {
    const IX = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
    const a = IX.indexOf('var CUS_NX='), z = IX.indexOf('function cmSayHtml(');
    const body = IX.slice(a, z);
    is(a > 0 && z > a && !/fetch\(|\.from\(|\.rpc\(|setItem\(|<style|cssText/.test(body) && (body.match(/cmSave\(/g) || []).length === 1,
       '  다음엔 언제 — 서버 · 기기 저장 · 새 옷 없음, 저장은 cmSave 한 곳');
    const mk = IX.slice(IX.indexOf('function cshMark('), IX.indexOf('var CUS_NX='));
    is(!/cmNextSave\(/.test(mk.replace(/\/\*[\s\S]*?\*\//g, '')) && /cusNxRule\(id,due\)/.test(mk) && /cusNxAsk\(id,due/.test(mk),
       '  cshMark 는 cmNextSave 를 안 부르고 cusNxRule · cusNxAsk 로 간다');
  }

  console.log('\n[11] 조용히 터진 곳이 없다');
  is(!errs.length, '  콘솔 터짐 ' + errs.length + '건' + (errs.length ? ' — ' + errs.join(' | ') : ''));

  await b.close(); srv.close();
  console.log(bad ? ('\n✗ ' + bad + '가지 어긋남') : '\n✓ 적고 나면 다음 연락일이 남습니다 — 쌓지 않고 옮기고, 안 고르면 한 번 더 묻습니다');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
