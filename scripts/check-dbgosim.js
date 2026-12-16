/* ══════════════════════════════════════════════════════════════════
   check-dbgosim.js — ▶ <b>영업 프로세스 시뮬레이션</b> (판 X945)

   사장님 말씀 (2026-12-15) — 「pr올리고 영업프로세스 따라할수 있도록해봐 그리고 한번 시뮬레이션 해봐
   이거로 부족한데」.

   ── 시뮬레이션에서 찾은 것 (판 X946 · 고치기 전) ─────────────────────────
   · 따라하기가 <b>고객을 몰랐습니다</b> — 기억하는 것이 「몇 번째 걸음」 하나라, 홍길동을 3걸음
     하고 홍길순을 열면 홍길순도 3걸음이었습니다. 고객이 둘만 돼도 못 씁니다.
   · 「했어요」 를 눌러도 <b>앱에 아무것도 안 남았습니다</b> — 접촉 기록 0줄 · 단계 그대로 · 다음 연락일 없음.
     따라한 것과 CRM 이 따로 놀았습니다.
   · 길이 <b>TA 직후</b>부터라, 배정 DB 를 받고 처음 거는 전화(TA)가 없었습니다.

   ── 이 자가 하는 것 — 앱을 띄우고 설계사 한 사람이 실제로 누르듯 ───────────
   배정 DB 홍길동(미접촉) · 내 고객 홍길순(AP) 두 분을 두고, 가이드북 ▶ 따라하기에서
   홍길동을 골라 <b>첫 통화부터 소개 · 관리까지</b> 「했어요」 로만 걸어 갑니다.
   걸음마다 CRM 단계 · 접촉 기록 수 · 다음 연락일을 적어 표로 찍습니다.
   [1] 고객 고르기 — 두 분이 뜨고 배정 DB 는 이름이 가려짐(3번)
   [2] 첫 통화 — 통화 결과 적기가 앱의 결과 창을 엶
   [3] ★★ 내 고객으로 → 「했어요」 → 접촉 기록 한 줄 · 단계 미접촉 → AP
   [4] ★★ 다음 연락일이 필요한 걸음 → 앱의 「다음엔 언제?」 가 뜨고 고르면 그 날이 남음
   [5] ★★ 다른 고객으로 바꿔도 걸음이 안 섞임 · 돌아오면 이어서
   [6] 되돌아가 같은 걸음을 또 눌러도 기록이 두 줄이 안 됨
   [7] 청약 → PC · 계약완료는 단추로만(앱이 날짜를 물음) · 증권 전달 → 증권전달 · 소개 → 소개완료
   [8] 끝까지 — 기록 수 = 기록하는 걸음 수 · 기기에 남은 것에 이름 없음 · 서버는 앱의 넷(calls · dbs · saved_reports)뿐
   [9] 고객 창 연락 탭 「▶ 이 분 가이드북대로 따라하기」 → 그 분으로 바로
   [10] 조용히 터진 곳 없음

   ★ 서버는 막고 앱의 저장 함수가 부르는 자리만 받아 줍니다(시늉). 「내 고객으로」 의 서버 두 칸
     (cliMake · crmLinkSet)만 시늉으로 바꿉니다 — olToMine 자체는 앱 것 그대로 돕니다.
   ★ 견본 이름은 홍길동 식구만 (3번).
   ══════════════════════════════════════════════════════════════════ */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = process.cwd();
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json' };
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
  document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide,#arBriefOvl').forEach(x => x.remove());
  ['osLoadProfile', 'osProfileApply', 'osShowLoginGate', 'arLoad', 'osLoadClients', 'chkLoad'].forEach(k => { window[k] = function () {}; });
  window.setupDone = () => true; window.setupCanRun = () => true; window.setupShow = () => false;
  window.osTabAllowed = () => true; window.cmLoadAll = function (cb) { if (cb) cb(); };
  window.__T = []; window.toast = function (m) { window.__T.push(String(m)); };
  window.__W = [];   /* 서버에 쓰려던 것 — [표, 동작] */
  OS.session = { user: { id: 'me' } };
  OS.profile = { id: 'me', user_id: 'me', name: '홍판서', role: 'member', user_role: 'member', team: 'A', active: true };
  window.osClient = function () {
    return { from: t => {
      const a = {}; let op = 'select';
      ['order', 'limit', 'in', 'is', 'neq', 'not', 'gte', 'lte', 'single', 'range', 'or', 'filter', 'eq', 'select'].forEach(k => { a[k] = function () { return a; }; });
      ['insert', 'upsert', 'delete', 'update'].forEach(k => { a[k] = function () { op = k; window.__W.push([t, k]); return a; }; });
      a.then = function (f, g) { return Promise.resolve({ data: op === 'select' ? [] : [{ id: 'x1' }], error: null }).then(f, g); };
      return a; },
      rpc: () => Promise.resolve({ data: null, error: null }), storage: { from: () => ({ upload: () => Promise.resolve({}), remove: () => Promise.resolve({}) }) } };
  };
  /* 「내 고객으로」 의 서버 두 칸만 시늉 — olToMine 은 앱 것 그대로 */
  window.cliMake = function (name, x, cb) { OSC.list.push({ id: 'c1', advisor_id: 'me', name_masked: '홍*동', created_at: '2026-12-15' }); window.__W.push(['clients', 'insert']); cb('c1', '홍*동'); };
  window.crmLinkSet = function (dbId, id, cb) { AR.db.forEach(r => { if (r.id === dbId) r.client_id = id; }); window.__W.push(['dbs', 'update']); if (cb) cb(); };
  CM.loaded = true; CM.meta = {};
  OSC.loaded = true;
  OSC.list = [{ id: 'c2', advisor_id: 'me', name_masked: '홍*순', created_at: '2026-11-01' }];
  AR.loaded = true; AR.calls = []; AR.noLink = false;
  AR.cliRows = [{ id: 'c2', who: 'me', nm: '홍*순' }];
  AR.db = [{ id: 'd1', who: 'me', name: '홍길동', stage: '미접촉', n: 0, res: '', days: 0 },
           { id: 'd2', who: 'me', name: '홍길순', stage: 'AP', client_id: 'c2', n: 2, res: '상담', days: 3 }];
  try { localStorage.removeItem('apex_dbgo_cli_v1'); localStorage.removeItem('apex_dbgo_step'); } catch (e) {}
  go('home');
};

(async () => {
  await new Promise(r => srv.listen(0, r));
  const port = srv.address().port;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 420, height: 900 } });
  await ctx.addInitScript(() => { try { localStorage.setItem('apex_cus_v2', '1'); } catch (e) {} });
  await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await p.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2500);
  await p.evaluate(SEED);
  await p.waitForTimeout(300);
  const W = ms => p.waitForTimeout(ms || 400);

  /* 가이드북 → 따라하기 (앱 안 틀) */
  await p.evaluate(() => go('db_guide')); await W(900);
  const fr = () => p.frames().find(f => /db-guide-go\.html/.test(f.url()));
  const gf = p.frames().find(f => /db-guide\.html/.test(f.url()));
  is(!!gf, '앱 안에서 가이드북이 열림');
  await gf.evaluate(() => document.querySelector('a.gobig').click()); await W(900);
  let F = fr();
  is(!!F, '표지 「▶ 그대로 따라하기」 → 따라하기 화면');
  if (!F) { console.log('\n✗ 따라하기를 못 엶'); await b.close(); srv.close(); process.exit(1); }
  F.on && 0;
  const st = () => p.evaluate(() => { const r = hdbRow('d1'); return r ? r.stage : ''; });
  const tc = () => p.evaluate(() => ((CM.meta.c1 && CM.meta.c1.touch) || []).length);
  const nxd = () => p.evaluate(() => { try { const t = cmNextTop('c1'); return t ? t.due : ''; } catch (e) { return ''; } });
  const view = () => fr().evaluate(() => ({ h1: (document.querySelector('#view h1') || {}).textContent || '', me: (document.querySelector('.me') || {}).innerText || '', who: (document.getElementById('who') || {}).innerText || '', cur: cur }));
  const LOG = [];
  const nxGo = () => p.evaluate(() => { try { const t = cmNextAll('c1').find(x => /^▶ /.test(x.what || '')); return t ? t.due + ' ' + t.what : ''; } catch (e) { return ''; } });
  /* 표 한 줄 — 「했어요」 를 누른 걸음(pv)과 누른 뒤 앱에 남은 것 */
  const log = async (what, pv) => { const v = pv || await view(); LOG.push([v.cur + 1, v.h1.slice(0, 20), what, await st(), await tc(), await nxGo()]); };
  const nxSheet = () => p.evaluate(() => !!document.getElementById('cusNxSheet'));
  const pickNx = () => p.evaluate(() => { const c = document.querySelector('#cusNxSheet .t-chip[data-nx]'); if (c) c.click(); const o = document.getElementById('cusNxOk'); if (o && !o.disabled) o.click(); });
  const doneBtn = async () => { await fr().evaluate(() => document.getElementById('next').click()); await W(700); };

  await p.evaluate(() => { window.__W.length = 0; });   /* 앱이 열 때 스스로 쓰는 것(health 등)은 빼고 — 걷는 동안만 */
  console.log('\n▶ 영업 프로세스 시뮬레이션 (판 X945)');
  console.log('\n[1] 고객 고르기');
  let F2 = fr();
  const startTxt = await F2.evaluate(() => document.getElementById('view').innerText);
  is(/고객 한 분 골라 따라가기/.test(startTxt), '첫 화면에 「👥 고객 한 분 골라 따라가기」');
  await F2.evaluate(() => document.querySelector('[data-pick]').click()); await W();
  const pk = await fr().evaluate(() => [...document.querySelectorAll('.pick button')].map(b => b.innerText.replace(/\s+/g, ' ')));
  is(pk.length === 2, '두 분이 뜸 — ' + JSON.stringify(pk));
  is(pk.some(t => /홍길순/.test(t) || /홍\*순/.test(t)) && pk.some(t => /홍○동|홍\*동/.test(t) && /배정 DB/.test(t)) && !pk.some(t => /홍길동/.test(t)), '배정 DB(아직 내 고객 아님)는 이름을 가림 — 「홍길동」 이 안 보임 (3번)');
  await fr().evaluate(() => document.querySelector('.pick button[data-db="d1"]').click()); await W();
  let v = await view();
  is(/어디부터/.test(v.h1) && /미접촉/.test(v.who), '홍길동 선택 → 맨 위 「CRM 단계 미접촉」 · 어디부터 — ' + v.who.replace(/\s+/g, ' '));
  const here = await fr().evaluate(() => [...document.querySelectorAll('.map button.here')].map(b => (b.querySelector('span') || b).innerText.split('\n')[0].trim()));
  is(here.length === 1 && /TA 전화/.test(here[0]), '지금 CRM 단계에 맞는 갈래(TA 전화)만 파랗게 — ' + JSON.stringify(here));

  console.log('\n[2] 첫 통화 — TA 전화');
  await fr().evaluate(() => document.querySelector('.map button.here').click()); await W();
  v = await view();
  is(/첫 통화/.test(v.h1) && v.cur === 0, '1걸음 「' + v.h1 + '」');
  await fr().evaluate(() => document.querySelector('[data-act="call"]').click()); await W();
  const csh = await p.evaluate(() => !!document.getElementById('cshSheet'));
  is(csh, '「📞 통화 결과 적기」 → 앱의 결과 창(통화됐어요 · 부재 · 거절 …)이 열림');
  await p.evaluate(() => cshMark('', 'call', { note: '약속 잡음', how: '전화' })); await W();
  await p.evaluate(() => { try { cshClose(); } catch (e) {} }); await W(300);
  let pv = await view();
  await log('📞 통화됐어요', pv);
  await doneBtn();

  console.log('\n[3] ★★ 약속 잡힘 — 내 고객으로 · 기록 · 단계');
  v = await view();
  is(/고객 등록/.test(v.h1) && /내 고객으로/.test(v.me) && /미접촉 → AP/.test(v.me), '2걸음 「고객 등록」 — 「했어요」 가 할 일을 미리 보여 줌: ' + v.me.replace(/\s+/g, ' ').slice(0, 140));
  await fr().evaluate(() => document.querySelector('[data-act="mine"]').click()); await W(1100);
  const linked = await p.evaluate(() => hdbRow('d1').client_id);
  is(linked === 'c1', '「🪪 내 고객으로 옮기기」 → 앱의 olToMine 이 돌아 배정 줄과 고객이 이어짐');
  v = await view();
  is(/접촉 기록 한 줄/.test(v.me), '이어지자 같은 화면에서 「접촉 기록 한 줄」 로 바뀜(다시 안 골라도 됨)');
  /* 고객이 직접 적어 둔 할 일 하나 — 따라하기가 이것을 옮기거나 이름을 바꾸면 안 됩니다 */
  await p.evaluate(() => { const m = cmOf('c1'); m.nx = [{ k: 'own1', what: '보장분석 자료 받기', due: '2026-12-30', at: '2026-12-15' }]; });
  pv = await view(); await doneBtn(); await log('🪪 내 고객으로 → 했어요', pv);
  is((await tc()) === 1 && (await st()) === 'AP', '★★ 「했어요」 → 접촉 기록 1줄 · 단계 미접촉 → AP');
  const t0 = await p.evaluate(() => CM.meta.c1.touch[0]);
  is(t0 && t0.how === '전화' && /TA — 약속 잡음/.test(t0.note), '기록 한 줄 = ' + JSON.stringify(t0));

  console.log('\n[4] ★★ 다음 연락일');
  pv = await view(); await doneBtn(); await log('했어요', pv);
  pv = await view(); await doneBtn(); await log('했어요', pv);
  v = await view();
  is(/연락 날짜/.test(v.h1) && /다음 연락일을 여쭙니다/.test(v.me), '5걸음 「' + v.h1 + '」 — 다음 연락일을 여쭙는다고 미리 적음');
  pv = await view(); await doneBtn();
  is(await nxSheet(), '「했어요」 → 앱의 「📅 다음엔 언제?」 시트가 뜸');
  await pickNx(); await W();
  const due1 = await nxd();
  is(!!due1 && !(await nxSheet()), '고르면 닫히고 그 날(' + due1 + ')이 이 분 다음 연락으로 남음');
  await log('했어요 → 📅 날짜 고름', pv);
  let NX = await p.evaluate(() => cmNextAll('c1').map(x => x.what + '@' + x.due));
  is(NX.length === 2 && NX.some(x => x.indexOf('▶ AP 전 짧은 안부@' + due1) === 0) && NX.some(x => x === '보장분석 자료 받기@2026-12-30'),
     '할 일에 「▶ AP 전 짧은 안부」 한 줄이 보태지고, 고객이 적은 「보장분석 자료 받기 · 12/30」 은 그대로 — ' + JSON.stringify(NX));
  v = await view();
  is(/다음 연락/.test(v.who) && v.who.indexOf('안 정함') < 0, '맨 위 줄이 새 날짜를 다시 읽음 — ' + v.who.replace(/\s+/g, ' '));

  console.log('\n[5] ★★ 다른 고객으로 바꿔도 안 섞임');
  const at1 = (await view()).cur;
  await fr().evaluate(() => document.querySelector('#who [data-pick]').click()); await W();
  await fr().evaluate(() => document.querySelector('.pick button[data-cli="c2"]').click()); await W();
  v = await view();
  is(v.cur === -1 && /홍길순|홍\*순/.test(v.h1), '홍길순은 자기 자리(아직 시작 전)에서 — 홍길동 걸음(' + (at1 + 1) + ')을 안 물려받음');
  const here2 = await fr().evaluate(() => [...document.querySelectorAll('.map button.here')].map(b => (b.querySelector('span') || b).innerText.split('\n')[0].trim()));
  is(here2.length >= 4 && here2.every(t => /AP|TA 직후|PC 만남/.test(t)), 'CRM 단계 AP 에 맞는 갈래들이 파랗게 — ' + JSON.stringify(here2));
  await fr().evaluate(() => document.querySelector('#who [data-pick]').click()); await W();
  await fr().evaluate(() => document.querySelector('.pick button[data-cli="c1"]').click()); await W();
  v = await view();
  is(v.cur === at1, '홍길동으로 돌아오면 ' + (at1 + 1) + '걸음부터 이어서');

  console.log('\n[6] 같은 걸음을 또 눌러도 두 줄이 안 됨');
  await fr().evaluate(() => document.querySelector('[data-pick]') && 0);
  const before = await tc();
  await fr().evaluate(() => show(2)); await W();
  v = await view();
  is(/이미 남겼어요/.test(v.me), '되돌아간 「약속 확인 문자」 — 「이미 남겼어요」');
  await doneBtn();
  is((await tc()) === before, '또 「했어요」 해도 기록 수 그대로(' + before + ')');
  await fr().evaluate(n => show(n), at1); await W();

  console.log('\n[7] 끝까지 — 단계가 따라 움직임');
  let guard = 0, sawContract = false, sawPC = false;
  while (guard++ < 30) {
    v = await view();
    if (v.cur < 0 || v.cur >= 19) break;
    if (await nxSheet()) { await pickNx(); await W(); }
    if (/청약 직후/.test(v.h1)) {
      is(/계약이 성립됐으면/.test(await fr().evaluate(() => document.querySelector('.me').innerText)), '「청약 직후」 — 계약완료는 저절로 안 바꾸고 단추로만');
      await fr().evaluate(() => document.querySelector('[data-act="ask"]').click()); await W();
      sawContract = await p.evaluate(() => (hdbRow('d1').stage !== '계약완료') && !!document.querySelector('#hdbHost .t-sheet, #hdbSheet, .hdb-sheet, #hdbOvl, [id^="hdb"][class*="on"]'));
      is((await st()) !== '계약완료', '단추 → 앱이 계약 날짜를 먼저 물음(바로 안 바뀜) · hdbTo 의 규칙 그대로');
      await p.evaluate(() => { hdbLocal('d1', { stage: '계약완료', cAt: '2026-12-20' }); document.querySelectorAll('[id^="hdb"]').forEach(x => { if (x.id !== 'hdbHost') x.classList && x.classList.remove('on'); }); }); await W(200);
      await log('🪜 계약 성립 → 앱 창에서 날짜(시늉)', v);
    }
    await doneBtn();
    let nxs = false;
    if (await nxSheet()) { nxs = true; await pickNx(); await W(); }
    await log(nxs ? '했어요 → 📅 날짜 고름' : '했어요', v);
    if ((await st()) === 'PC') sawPC = true;
  }
  v = await view();
  is(v.cur === 19 && /끝까지/.test(v.h1), '마지막 걸음까지 — 「' + v.h1 + '」');
  is(sawPC, '「청약」 걸음에서 단계 AP → PC');
  const fin = await st();
  is(fin === '증권전달', '증권 전달 → 단계 증권전달 (소개완료는 「소개를 받았으면」 단추로만이라 그대로) — 지금 ' + fin);

  console.log('\n[8] 남은 것');
  NX = await p.evaluate(() => cmNextAll('c1').map(x => x.what + '@' + x.due));
  is(NX.length === 2 && NX.filter(x => /^▶ /.test(x)).length === 1 && /^▶ 다음 안부@/.test(NX.find(x => /^▶ /.test(x)) || '') && NX.indexOf('보장분석 자료 받기@2026-12-30') >= 0,
     '★ 다음 연락은 「▶」 한 줄이 걸음마다 옮겨 감(쌓이지 않음) · 끝에 「▶ 다음 안부」 · 고객이 적은 할 일은 끝까지 그대로 — ' + JSON.stringify(NX));
  const recN = await fr().evaluate(() => DG_GO.filter(g => g.rec).length);
  const tn = await tc();
  is(tn === recN, '접촉 기록 ' + tn + '줄 = 기록하는 걸음 ' + recN + '개 (중복 없음)');
  const notes = await p.evaluate(() => CM.meta.c1.touch.map(t => t.how + ':' + t.note));
  is(notes.every(n => /^(전화|카톡|만남|문자):▶ /.test(n)), '기록은 앱의 방법 넷 중 하나 · 「▶」 로 따라하기에서 남긴 줄임을 알 수 있음');
  const ls = await p.evaluate(() => localStorage.getItem('apex_dbgo_cli_v1') || '');
  is(ls.length > 0 && !/홍|길동|길순|010/.test(ls) && /"c1"/.test(ls), '기기에 남은 것 = 고객 번호별 걸음뿐 · 이름 · 전화번호 없음 — ' + ls.slice(0, 120));
  const tabs = await p.evaluate(() => [...new Set(window.__W.map(w => w[0]))]);
  is(tabs.length && tabs.every(t => ['calls', 'dbs', 'saved_reports', 'clients'].includes(t)), '서버에 쓰려던 표 = ' + JSON.stringify(tabs) + ' — 앱 저장 함수의 표뿐(새 표 없음)');

  console.log('\n[9] 고객 창에서 바로 — 「▶ 이 분 가이드북대로 따라하기」');
  await p.evaluate(() => cusGo({ cli: 'c2', tab: 'talk' })); await W(900);
  await p.evaluate(() => { try { cusTab('talk'); } catch (e) {} }); await W(400);
  await p.evaluate(() => { const d = document.querySelector('#cusWin details[data-fd="more"]'); if (d) d.open = true; }); await W(300);   /* 「📂 더 보기」 맨 위에 있습니다 */
  const hasBtn = await p.evaluate(() => { const b = [...document.querySelectorAll('.dbgo-go,[data-dbgo]')].find(x => x.checkVisibility && x.checkVisibility()); if (b) b.click(); return !!b; });
  await W(1200);
  const F3 = p.frames().find(f => /db-guide-go\.html\?c=c2/.test(f.url()));
  let v3 = null; if (F3) v3 = await F3.evaluate(() => ({ who: (document.getElementById('who') || {}).innerText || '', h1: (document.querySelector('#view h1') || {}).textContent || '' }));
  is(hasBtn && !!F3 && /홍길순|홍\*순/.test(v3.who) && /AP/.test(v3.who), '홍길순 고객 창 「📂 더 보기」 의 단추 → 따라하기가 그 분으로 바로 열림 — ' + (v3 ? v3.who.replace(/\s+/g, ' ') : '안 열림'));

  console.log('\n[10] 조용히 터진 곳');
  is(!errs.length, '페이지 오류 0' + (errs.length ? ' — ' + errs.join(' | ') : ''));

  console.log('\n  걸음 | 할 일 | 한 것 | CRM 단계 | 접촉 기록 | 다음 연락');
  LOG.forEach(r => console.log('  ' + r.join(' | ')));
  if (process.env.DBGO_SIM_OUT) fs.writeFileSync(process.env.DBGO_SIM_OUT, JSON.stringify({ log: LOG, errs }, null, 1));
  await b.close(); srv.close();
  console.log(bad ? '\n✗ ' + bad + '곳 어긋남' : '\n✓ 모두 맞음');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
