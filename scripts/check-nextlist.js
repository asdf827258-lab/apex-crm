/* ══════════════════════════════════════════════════════════════════
   check-nextlist.js — 👥 <b>고객 명단 하나 · 다음 연락일 차례</b> (판 X748 · 고객 창 하나 4판)

   사장님 말씀 (2026-12-06) — 「메인 홈에서 고객 들어가면, 복잡하게 분류 안되고, 딱 DB통합CRM에서
   고객 일괄로 합쳐져서 띄워진거지?」 → 칩 넷 · 단계 칩이 아직 남아 있다고 말씀드림 → 「응 진행해」.

   ── 이 자가 보는 것 (진짜 앱 · 폰 390px · 눈에 보이는 결과로 · 8번) ──────────
   [1] ★★ 분류 칩이 없다 — 명단 위 누를 것은 찾기 칸뿐 · 묶음 머리글은 누를 것이 아님
   [2] ★★ 위에서부터 ⏰ 밀림 → 📌 오늘 연락할 분 → 🗓 이번 주 → 나중 → 날짜 없음, 사람마다 제 묶음
   [3] ★ 홈 오늘 목록(cliFToday = hmSteps)에 든 분은 명단에서도 밀림 · 오늘 안에 있다 (두 화면이 같은 말)
   [4] 고객 365일 분과 CRM 에만 있는 분이 한 명단 (배정 줄도 섬)
   [5] 머리글 수 = 그 묶음 줄 수 · 이름표는 check-onesay 대장에 있는 것
   [6] 「다음엔 언제?」(판 X747)로 날을 잡으면 「날짜 없음」 에서 그 묶음으로 올라간다
   [7] CRM 「🙋 내 고객」 표는 지우지 않고(🔗 잇기 · 365 로 넘기기), 앱 안이면 「매일 보는 명단은 👥 고객 하나」 띠
   [8] 조용히 터진 곳이 없다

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

const SEED2 = () => {
  const t = cmToday(), P = n => cshDayPlus(n), M = n => { const d = new Date(new Date(t + 'T00:00:00Z').getTime() - n * 864e5); return d.toISOString().slice(0, 10); };
  OSC.list = [
    { id: 'c1', advisor_id: 'me', name_masked: '홍*동', consent_status: 'none', created_at: '2026-09-03' },
    { id: 'c2', advisor_id: 'me', name_masked: '홍*순', consent_status: 'none', created_at: '2026-09-04' },
    { id: 'c3', advisor_id: 'me', name_masked: '홍*일', consent_status: 'none', created_at: '2026-09-05' },
    { id: 'c4', advisor_id: 'me', name_masked: '홍*이', consent_status: 'none', created_at: '2026-09-06' },
    { id: 'c5', advisor_id: 'me', name_masked: '홍*삼', consent_status: 'none', created_at: '2026-09-07' },
    { id: 'c6', advisor_id: 'me', name_masked: '홍*사', consent_status: 'none', created_at: '2026-09-08' },
    { id: 'c7', advisor_id: 'me', name_masked: '홍*칠', consent_status: 'none', created_at: '2026-09-09' }];
  CM.meta = {
    c1: { touch: [{ at: M(2), how: '전화', note: '자료 받기로' }] },
    c2: { nx: [{ k: 'a', what: '보장분석 자료 전화', due: M(3), at: M(10) }], touch: [{ at: M(3), how: '전화', note: '' }] },
    c3: { nx: [{ k: 'b', what: '전날 확인', due: t, at: M(5) }], touch: [{ at: M(1), how: '전화', note: '' }] },
    c4: { nx: [{ k: 'c', what: '제안서 보내기', due: P(3), at: M(1) }], touch: [{ at: M(1), how: '전화', note: '' }] },
    c5: { nx: [{ k: 'd', what: '만기 안내', due: P(20), at: M(1) }], touch: [{ at: M(1), how: '전화', note: '' }] },
    c6: { nx: [{ k: 'e', what: '증권 전달', due: M(9), at: M(20) }], touch: [{ at: M(9), how: '전화', note: '' }] },
    c7: { nx: [{ k: 'f', what: '갱신 안내', due: P(10), at: M(1) }], touch: [{ at: M(1), how: '전화', note: '' }] } };
  /* CRM 줄은 실제처럼 「다음 할 일」(plan) · 지난 날 수를 들고 옵니다 — 빈 채면 arTouch 가 모두를
     「안 챙긴 분」으로 홈 오늘에 세웁니다(그건 맞는 말이라 견본이 틀린 것) */
  AR.cliRows = OSC.list.map(c => ({ id: c.id, who: 'me', name: c.name_masked, days: 1, plan: c.id === 'c7' ? '' : '다음 할 일 있음' }));
  /* 홍*칠은 날짜는 열흘 뒤인데 CRM 에 다음 할 일이 비어 홈 「오늘」 에 섭니다 — [3] 이 이 분을 잽니다 */
  AR.db = [{ id: 'd1', who: 'me', name: '홍길남', region: '서울 마포', stage: '미접촉', days: 2, src: '배정' }];
  window.olByDb = function () { return {}; };
  go('clients');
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
  await p.evaluate(SEED); await p.waitForTimeout(300);
  await p.evaluate(SEED2); await p.waitForTimeout(800);
  await p.evaluate(() => { try { osRenderList(); } catch (e) {} }); await p.waitForTimeout(400);
  const READ = () => p.evaluate(() => {
    const box = document.getElementById('oscList'), out = { grp: [], who: {}, n: {}, ask: {}, taps: 0, ghTap: 0 };
    let cur = '';
    [].slice.call(box.querySelectorAll('.gh, .li')).forEach(e => {
      if (e.classList.contains('gh')) { cur = e.getAttribute('data-grp'); out.grp.push(cur); const sm = e.querySelector('small'); out.n[cur] = parseInt(sm.textContent, 10); if (sm.getAttribute('data-ask')) out.ask[cur] = sm.getAttribute('data-ask');
        if (e.matches('button,[onclick]') || e.querySelector('button,[onclick],a')) out.ghTap++; return; }
      const nm = (e.querySelector('.t1') || {}).textContent || ''; const k = (nm.match(/홍\*.(?=님)/) || [''])[0];
      (out.who[cur] = out.who[cur] || []).push(k);
    });
    const cl2 = document.getElementById('cl2');
    out.chip = cl2.querySelectorAll('.fchip,.chips,[onclick^="cusV2ListF"]').length;
    const lst = box.querySelector('.list'); const first = lst ? lst.firstElementChild : null;
    out.firstIsGh = !!(first && first.classList.contains('gh'));
    out.tod = Object.keys((typeof cliFToday === 'function' && cliFToday()) || {});
    return out;
  });
  let R = await READ();

  console.log('\n👥 고객 명단 하나 · 다음 연락일 차례 (판 X748 · 고객 창 하나 4판)');
  console.log('\n[1] ★★ 분류 칩이 없다');
  is(R.chip === 0 && R.ghTap === 0, '  칩(오늘 · 영업 · 관리 · 전체 · 단계) 0개 · 묶음 머리글에 누를 것 0 — ' + JSON.stringify({ chip: R.chip, ghTap: R.ghTap }));

  console.log('\n[2] ★★ 위에서부터 밀림 → 오늘 → 이번 주 → 나중 → 날짜 없음');
  const ORD = ['late', 'today', 'week', 'later', 'none'];
  is(R.grp.length >= 4 && R.grp.every((g, i) => i === 0 || ORD.indexOf(g) > ORD.indexOf(R.grp[i - 1])), '  묶음 차례 ' + R.grp.join(' → '));
  is(JSON.stringify(R.who.late) === JSON.stringify(['홍*사', '홍*순']), '  밀림 — 9일 밀린 홍*사가 3일 밀린 홍*순보다 위 — ' + JSON.stringify(R.who.late));
  is((R.who.today || []).indexOf('홍*일') >= 0, '  오늘 날짜인 홍*일은 「오늘 연락할 분」 — ' + JSON.stringify(R.who.today));
  is(JSON.stringify(R.who.week) === JSON.stringify(['홍*이']) && JSON.stringify(R.who.later) === JSON.stringify(['홍*삼']), '  3일 뒤 = 이번 주 · 20일 뒤 = 나중 — ' + JSON.stringify([R.who.week, R.who.later]));
  const where = k => ORD.find(g => (R.who[g] || []).indexOf(k) >= 0) || '';
  is(where('홍*동') === 'none' || where('홍*동') === 'today', '  다음 할 일이 없는 홍*동 — 날짜를 지어 넣지 않음(날짜 없음, 홈 오늘 목록에 있으면 오늘) → ' + where('홍*동'));

  console.log('\n[3] ★ 홈 오늘 목록에 든 분은 명단에서도 밀림 · 오늘 안에');
  const NM = { c1: '홍*동', c2: '홍*순', c3: '홍*일', c4: '홍*이', c5: '홍*삼', c6: '홍*사', c7: '홍*칠' };
  const inTop = R.tod.filter(id => NM[id]).map(id => NM[id]);
  is(R.tod.indexOf('c7') >= 0 && where('홍*칠') === 'today', '  날짜는 열흘 뒤지만 홈 오늘에 선 홍*칠 → 명단도 「오늘 연락할 분」 — ' + where('홍*칠'));
  is(inTop.length >= 4 && inTop.every(k => ['late', 'today'].indexOf(where(k)) >= 0), '  홈 오늘 목록의 고객 ' + inTop.length + '분 — ' + inTop.map(k => k + ':' + where(k)).join(' · '));

  console.log('\n[4] 고객 365일 분과 CRM 에만 있는 분이 한 명단');
  const dbAt = await p.evaluate(() => { const e = [].slice.call(document.querySelectorAll('#oscList .li')).find(x => /cusGo\(\{db:'d1'\}\)/.test(x.getAttribute('onclick') || '')); return e ? e.textContent.replace(/\s+/g, ' ') : ''; });
  is(/홍\*남님/.test(dbAt) && /배정 DB/.test(dbAt), '  CRM 배정 줄 홍*남이 같은 명단에(가린 이름) — ' + dbAt.slice(0, 50));

  console.log('\n[5] 머리글 수 = 그 묶음 줄 수 · 이름표는 대장에 있는 것');
  const OS = fs.readFileSync(path.join(ROOT, 'scripts/check-onesay.js'), 'utf8');
  is(Object.keys(R.n).every(g => R.n[g] === (R.who[g] || []).length), '  ' + Object.keys(R.n).map(g => g + ' ' + R.n[g] + '/' + (R.who[g] || []).length).join(' · '));
  is(R.ask.late === '명단밀린분' && R.ask.today === '명단오늘분' && /'명단밀린분':/.test(OS) && /'명단오늘분':/.test(OS), '  data-ask 명단밀린분 · 명단오늘분 — check-onesay 대장에 있음');

  console.log('\n[6] 「다음엔 언제?」 로 날을 잡으면 그 묶음으로 올라간다');
  const w0 = ORD.find(g => (R.who[g] || []).indexOf('홍*동') >= 0);
  await p.evaluate(() => new Promise(res => cusNxPut('c1', cshDayPlus(3), () => res())));
  await p.evaluate(() => { try { osRenderList(); } catch (e) {} }); await p.waitForTimeout(300);
  R = await READ();
  const w1 = ORD.find(g => (R.who[g] || []).indexOf('홍*동') >= 0);
  is(w1 === 'week' && w0 !== 'week', '  홍*동 ' + w0 + ' → 3일 뒤로 잡으니 ' + w1);

  console.log('\n[7] CRM 「🙋 내 고객」 표 — 안 지우고, 앱 안이면 「매일 보는 명단은 👥 고객 하나」');
  {
    const CR = fs.readFileSync(path.join(ROOT, 'db-crm.html'), 'utf8');
    const rm = CR.slice(CR.indexOf('function renderMine(){'), CR.indexOf('function mineOpen('));
    is(/const appBand=mineApp\(\)\?/.test(rm) && /매일 보는 명단은 앱 「👥 고객」 하나/.test(rm) && /onclick="mineOld\(\)">👥 고객 명단으로/.test(rm) && /\$\("mineNote"\)\.innerHTML=appBand\+/.test(rm),
       '  앱 안(mineApp)일 때만 띠 · 단추는 있던 mineOld(앱 고객 명단으로)');
    is(/mineLink\('/.test(rm) && /toClient\('/.test(rm) && /function goPage\(pg,btn\)\{document\.querySelectorAll/.test(CR),
       '  🔗 잇기 · 365 로 넘기기는 그대로 · 「내 고객」 탭은 예전처럼 선다(가로채지 않음)');
  }

  console.log('\n[8] 조용히 터진 곳이 없다');
  is(!errs.length, '  콘솔 터짐 ' + errs.length + '건' + (errs.length ? ' — ' + errs.join(' | ') : ''));

  await b.close(); srv.close();
  console.log(bad ? ('\n✗ ' + bad + '가지 어긋남') : '\n✓ 고객 명단은 하나 — 위에서부터 연락하시면 됩니다');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
