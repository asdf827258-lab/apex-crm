/* check-todaytop.js — 📋 오늘 맨 위 정리 (판 X1063)

   사장님 말씀 (2026-12-19)
     「단계별 맨위로 하고, 어제 돌아보기 / 자비스챙기기를 하나로해 그리고 a부터 e까지 해줘」
     A 빈 상자는 한 줄 · B 「지금 할 일」 은 한 번만 · C 목표는 한 곳 · D 단계 메뉴 줄 빼기 · E 상품전략 펼치기 칸 접기

   진짜 app/index.html + home-v2.js 를 폰(390)으로 띄워 <b>눈에 보이는 결과</b>로 잽니다 (8번 — 이름이 아니라 섰나 · 어디 섰나).
     [1] ★ 📋 단계별이 600클럽 카드 <b>바로 위</b> · 그 위에는 인사 · 어제 돌아보기뿐(맨 위)
     [2] ★ 어제 돌아보기와 🛰 자비스 챙기는 중이 <b>한 칸</b> — 챙기는 중은 화면에 한 번 · 그 칸 안
         · 「✓ 봤어요」 는 머리 줄 안 작은 단추(그 칸 맨 위 줄 높이 안) · 기록이 없으면 빈 상자 없이 머리 한 줄
     [3] ★ 팀 명단을 못 읽은 지점장 화면 — 팀 칸이 한 줄(64px 아래) · 「↻ 팀 명단 읽기」 는 그대로 눌림
     [4] ★ 「지금 할 일」 한 번 — 600클럽 머리 꼬리 「펴면 이번 달 · 걸 분」 없음 · 떠 있는 풍선이 「오늘 미션 …」 을 안 함
     [5] ★ 목표는 단계별 머리 🎯 칩 한 곳 — 따로 선 목표 카드 없음 · 칩을 누르면 목표 시트
     [6] ★ 「단계마다 여는 메뉴 · 도구에서 흐름으로」 줄 없음
     [7] ★ 상품전략 펼치기 칸 · 목표 칸은 기본 숨김 — 그러나 ✏️ 오늘 꾸미기에 「＋ 보이기」 로 남음(지우지 않음 · 6번)
     [8] 콘솔 에러 0건 */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml' };
const srv = http.createServer((rq, rs) => {
  const p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'text/plain' });
  fs.createReadStream(f).pipe(rs);
});
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };

/* 견본 — 로그인 · 서버는 흉내(바깥은 안 부름) · 이름은 홍길동 계열(3번) */
const SEED = (lead) => {
  document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide,#owOvl').forEach(x => x.remove());
  ['osLoadProfile', 'osProfileApply', 'osShowLoginGate', 'arLoad', 'osLoadClients', 'chkLoad', 'owOpen'].forEach(k => { window[k] = function () {}; });
  window.setupDone = () => true; window.setupCanRun = () => true; window.setupShow = () => false;
  window.osTabAllowed = () => true; window.cmLoadAll = function (cb) { if (cb) cb(); };
  OS.session = { user: { id: 'me' } };
  OS.profile = { id: 'me', user_id: 'me', name: '홍판서', role: lead ? 'branch_manager' : 'member', user_role: lead ? 'branch_manager' : 'member', team: 'A', active: true };
  window.osClient = function () {
    const mk = function () {
      const a = {};
      ['order', 'limit', 'in', 'is', 'neq', 'not', 'gte', 'lte', 'single', 'range', 'or', 'filter', 'select', 'eq', 'insert', 'upsert', 'delete', 'update'].forEach(k => { a[k] = function () { return a; }; });
      a.then = function (f, g) { return Promise.resolve({ data: [], error: null }).then(f, g); };
      return a;
    };
    return { from: () => mk(), rpc: () => Promise.resolve({ data: null, error: null }), storage: { from: () => ({ upload: () => Promise.resolve({}), remove: () => Promise.resolve({}) }) } };
  };
  if (window.arIsLead && lead) window.arIsLead = () => true;
  CM.loaded = true; CM.meta = {};
  OSC.loaded = true;
  OSC.list = [{ id: 'c1', advisor_id: 'me', name_masked: '홍*동', consent_status: 'none', created_at: '2026-09-03' }];
  AR.loaded = true; AR.calls = []; AR.noLink = false; AR.cliRows = [{ id: 'c1', who: 'me', nm: '홍*동' }];
  AR.db = [{ id: 'p1', who: 'me', name: '홍길동가', region: '순천', src: '일반', stage: 'PC', n: 1, days: 3 }];
  if (window.PF) { PF.loaded = true; PF.mine = { goal_prem: 150, act_prem: 42 }; }
  go('home');
};

(async () => {
  await new Promise(r => srv.listen(0, r));
  const port = srv.address().port;
  const b = await chromium.launch();
  const errs = [];
  const open = async (lead) => {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.addInitScript(() => { try { localStorage.setItem('apex_home_v2', '1'); localStorage.setItem('apex_ar_brief_off', '1'); } catch (e) {} });
    await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
    const p = await ctx.newPage();
    p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await p.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
    await p.waitForTimeout(2600);
    await p.evaluate(SEED, lead);
    await p.waitForTimeout(400);
    await p.evaluate(() => { try { HOME_V2.paint(); } catch (e) {} });
    await p.waitForTimeout(500);
    return { p, ctx };
  };

  console.log('\n📋 오늘 맨 위 정리 (판 X1063)');
  const { p, ctx } = await open(true);
  const R = await p.evaluate(() => {
    const hv = document.getElementById('hv2');
    const vis = e => !!e && !!e.offsetParent && e.getBoundingClientRect().height > 0;
    const top = e => e ? Math.round(e.getBoundingClientRect().top) : -1;
    const stmBox = [...hv.querySelectorAll('div')].find(d => vis(d) && /^📋\s*단계별/.test((d.innerText || '').trim()) && d.querySelector('button'));
    const cmsHead = [...hv.querySelectorAll('button')].find(x => vis(x) && /고객관리 \[600클럽\]/.test(x.innerText || ''));
    const yrv = [...hv.querySelectorAll('div')].find(d => vis(d) && /^🤖\s*어제 돌아보기/.test((d.innerText || '').replace(/\s+/g, ' ').trim()));
    const jvs = [...hv.querySelectorAll('button')].filter(x => vis(x) && /자비스가 챙기는 중/.test(x.innerText || ''));
    const seen = yrv ? [...yrv.querySelectorAll('button')].find(x => /봤어요/.test(x.innerText || '')) : null;
    const yHead = yrv ? yrv.firstElementChild : null;
    /* 맨 위 — 단계별 위에 선 큰 칸들(화면 맨 위 띠 · 인사 · 어제 돌아보기 · 팀 칸 말고는 없어야) */
    const above = [...hv.children].filter(c => vis(c) && stmBox && c.getBoundingClientRect().bottom <= stmBox.getBoundingClientRect().top + 1)
      .map(c => (c.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 16));
    const team = [...hv.querySelectorAll('div')].find(d => vis(d) && /팀 명단을 아직 못 읽었/.test(d.innerText || '') && d.querySelector('button'));
    const teamBtn = team ? [...team.querySelectorAll('button')].find(x => /팀 명단 읽기/.test(x.innerText || '')) : null;
    const flowLine = [...hv.querySelectorAll('button')].filter(x => vis(x) && /도구에서 흐름으로/.test(x.innerText || '')).length;
    const goalCards = [...hv.querySelectorAll('button')].filter(x => vis(x) && /목표/.test(x.innerText || '') && !(stmBox && stmBox.contains(x)) && /만|정하기|읽는 중/.test(x.innerText || '')).length;
    const chip = stmBox ? [...stmBox.querySelectorAll('button')].find(x => /🎯/.test(x.innerText || '')) : null;
    const insc = [...hv.querySelectorAll('*')].filter(x => vis(x) && /이번 달 상품전략/.test(x.innerText || '') && x.children.length < 4).length;
    const bub = document.getElementById('hv2Jvb');
    return {
      stm: !!stmBox, stmTop: top(stmBox), cmsTop: top(cmsHead), gap: stmBox && cmsHead ? Math.round(cmsHead.getBoundingClientRect().top - stmBox.getBoundingClientRect().bottom) : -1,
      above, yrv: !!yrv, jvN: jvs.length, jvIn: !!(yrv && jvs[0] && yrv.contains(jvs[0])),
      seenInHead: !!(seen && yHead && yHead.contains(seen)), seenH: seen ? Math.round(seen.getBoundingClientRect().height) : 0,
      yrvTxt: yrv ? (yrv.innerText || '').replace(/\s+/g, ' ') : '',
      teamH: team ? Math.round(team.getBoundingClientRect().height) : -1, teamBtn: !!teamBtn && teamBtn.getBoundingClientRect().height >= 44,
      cmsSub: cmsHead ? (cmsHead.innerText || '').replace(/\s+/g, ' ') : '',
      bub: bub && vis(bub) ? (bub.innerText || '').replace(/\s+/g, ' ') : '',
      flowLine, goalCards, chip: chip ? (chip.innerText || '').trim() : '', chipGo: chip ? chip.getAttribute('onclick') : '', insc
    };
  });

  console.log('\n[1] ★ 📋 단계별 — 맨 위 · 600클럽 카드 바로 위');
  is(R.stm && R.cmsTop > R.stmTop && R.gap >= 0 && R.gap < 60, '  단계별 바로 밑이 🏆 600클럽 머리 — 틈 ' + R.gap + 'px');
  is(R.above.length <= 5 && R.above.every(t => /월|일|팀|님|어제|이름|보기|APEX/.test(t)), '  단계별 위엔 날짜 · 팀 · 인사 · 어제 돌아보기뿐 — ' + JSON.stringify(R.above));

  console.log('\n[2] ★ 어제 돌아보기 + 🛰 자비스 챙기는 중 = 한 칸');
  is(R.yrv && R.jvN === 1 && R.jvIn, '  챙기는 중은 화면에 한 번 · 어제 돌아보기 칸 안 — ' + R.jvN + '개 · 안 ' + R.jvIn);
  is(R.seenInHead && R.seenH >= 44 && R.seenH <= 56, '  「✓ 봤어요」 는 머리 줄 안 작은 단추(' + R.seenH + 'px) — 큰 파란 단추 아님');
  is(/기록 없음/.test(R.yrvTxt) && !/어제 기록이 없어요|오늘 시작/.test(R.yrvTxt), '  기록이 없으면 머리 한 줄 「· 기록 없음」 — 빈 상자 없음 · 「오늘 시작」 큰 단추 없음 — ' + R.yrvTxt.slice(0, 60));

  console.log('\n[3] ★ 팀 명단 못 읽은 지점장 — 팀 칸 한 줄');
  is(R.teamH > 0 && R.teamH < 64 && R.teamBtn, '  팀 칸 ' + R.teamH + 'px (한 줄) · 「↻ 팀 명단 읽기」 는 44px 그대로 (사라지지 않음 · 6번)');

  console.log('\n[4] ★ 「지금 할 일」 은 한 번');
  is(!!R.cmsSub && !/펴면 이번 달|걸 분/.test(R.cmsSub), '  600클럽 머리 꼬리 「· 펴면 이번 달 · 걸 분」 없음 — ' + R.cmsSub.slice(0, 50));
  is(!/오늘 미션 \d|다음은 「/.test(R.bub), '  떠 있는 풍선이 미션 말(「오늘 미션 n / 5 — 다음은 …」)을 또 안 함 — ' + (R.bub || '안 뜸'));

  console.log('\n[5] ★ 목표는 한 곳(단계별 머리 🎯 칩)');
  is(/^🎯 \d+월 42 \/ 150만 ›$/.test(R.chip) && /HOME_V2\.goal\(\)/.test(R.chipGo || '') && R.goalCards === 0, '  칩 「' + R.chip + '」 · 따로 선 목표 카드 ' + R.goalCards + '개');
  await p.evaluate(() => { const c = [...document.querySelectorAll('#hv2 .hv2-stm button')].find(x => /🎯/.test(x.innerText)); c && c.click(); });
  await p.waitForTimeout(300);
  is(await p.evaluate(() => /내 목표/.test((document.getElementById('hv2Sheet') || {}).innerText || '')), '  칩을 누르면 목표 시트가 열림');
  await p.evaluate(() => { try { HOME_V2.close && HOME_V2.close(); } catch (e) {} go('home'); });
  await p.waitForTimeout(400);

  console.log('\n[6] ★ 단계 메뉴 줄');
  is(R.flowLine === 0, '  「단계마다 여는 메뉴 · 도구에서 흐름으로」 줄 없음');

  console.log('\n[7] ★ 상품전략 · 목표 칸 — 숨겼지만 지우지 않음');
  is(R.insc === 0, '  「이번 달 상품전략」 펼치기 칸이 처음엔 안 섬');
  await p.evaluate(() => HOME_V2.my()); await p.waitForTimeout(300);
  const rows = await p.evaluate(() => [...document.querySelectorAll('#hv2Sheet .myr')].map(r => (r.innerText || '').replace(/\s+/g, ' ')));
  const inscRow = rows.find(r => /상품전략/.test(r)) || '', monRow = rows.find(r => /목표/.test(r)) || '';
  is(/＋ 보이기/.test(inscRow) && /＋ 보이기/.test(monRow), '  ✏️ 오늘 꾸미기에 「＋ 보이기」 로 남음 — ' + inscRow.slice(0, 30) + ' | ' + monRow.slice(0, 30));
  await p.evaluate(() => { HOME_V2.myOff('insc'); }); await p.waitForTimeout(400);
  is(await p.evaluate(() => [...document.querySelectorAll('#hv2 [data-f="insc"]')].some(x => x.offsetParent && /상품전략/.test(x.innerText))), '  「＋ 보이기」 를 누르면 상품전략 칸이 다시 섬(접힌 한 줄)');
  await p.evaluate(() => { localStorage.removeItem('apex_hv2_lay1'); });

  console.log('\n[8] 콘솔');
  is(errs.length === 0, '  페이지 에러 ' + errs.length + '건' + (errs.length ? ' — ' + errs.slice(0, 2).join(' / ') : ''));

  await ctx.close(); await b.close(); srv.close();
  console.log(bad ? '\n✗ 오늘 맨 위 정리 — ' + bad + '곳 어긋남' : '\n✓ 오늘 맨 위 정리 — 단계별 맨 위 · 어제+자비스 한 칸 · 목표 한 곳 · 같은 말 한 번');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
