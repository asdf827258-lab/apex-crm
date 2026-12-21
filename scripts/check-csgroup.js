/* 💬 상담 도구 15칸 → 7칸 — 묶음 넷이 서고, 묶인 열둘이 안 사라지고, 옆으로 바로 넘어가나 (판 X863)
   사장님 말씀 (2026-12-13) 「상담도구 단순화 진행해」
   (뜻: 「전체적인 메뉴에 단순화가 필요하다. 각 파트별로」 · 「가장 중요한건 기존에 기능들을 깔끔하게 정리해서 활용하는게 목적」)

   모양이 아니라 <b>눈에 보이는 결과</b>를 잽니다 (CLAUDE.md 8번).
   ① 메뉴 「상담 도구」 에 서는 칸이 <b>일곱</b> — 상품전략기 · 상담자료 · 말하기 · AI 에게 묻기 · 계산기 · 비대면 사진 · 질병 가이드
   ② 묶인 열둘은 <b>지우지 않았다</b> — 메뉴 표에 그대로 있고(목록에서만 숨김), 저마다 묶음 <b>하나</b>에만 든다
   ③ 묶음을 누르면 고르는 판이 서고, 묶인 화면이 <b>빠짐없이</b> 한 줄씩 선다
   ④ 판에서 한 줄을 누르면 <b>그 화면</b>이 열리고, 맨 위에 형제 띠(묶음 · 옆 도구)가 선다 · 지금 화면이 켜져 있고 폰 폭 밖에 안 잘린다
   ⑤ 띠의 옆 도구를 누르면 그 화면으로 · ⑥ 띠의 묶음 단추를 누르면 고르는 판으로 돌아온다
   ⑦ 화면 가득 여는 것(보장분석 상담자료 · 재무설계 계산기)도 판에서 열린다
   ⑧ 숨긴 칸도 ☰ 메뉴 찾기에 <b>제 이름으로</b> 선다 (「TA 스크립트」 · 「금소법」) · 묶음 이름으로 찾으면 묶음이 선다
   ⑨ 폰 폭(390)에서 띠가 화면을 옆으로 밀지 않는다 · 띠 단추는 44px 이상
   ⑩ 조용하다
   🗣 🤖 판 X1076 — 「물어보기 말하기 먼저」: 말하기에 대본 · 화법 일곱(성장에서 셋 · 상담 도구에서 하나 더),
      물어보기(옛 「AI 에게 묻기」)에 AI 여덟(하루 도구에서 둘 · 성장에서 둘)이 모입니다. 묶인 것은 이제 20.
      숨었는지는 <b>그 화면이 든 메뉴 묶음</b>에서 봅니다(성장 · 하루 시작에서 온 것도 있습니다).
   ↔ 🔎 판 X1076 — 「가로 버전으로 해서 다시 만들고 검색해서 찾을수 있도록도 만들어」
   ⑪ 판의 갈래 카드가 <b>옆으로</b> 선다 — 폰(390)은 한 줄에 나란히(둘째 카드가 첫째 오른쪽 · 위가 같음) 그리고 화면은 안 밀림,
      넓은 화면(1200)은 두 칸 이상 나란히
   ⑫ 판 안 찾기 — 이름 · 초성(띄어 쓴 이름도) · 한/영 안 바꾼 것 · 한 글자 오타로 그 한 줄만 남고,
      없으면 「☰ 메뉴 전체에서 찾기」 가 서서 누르면 서랍 찾기에 같은 말이 들어가 다른 판의 화면이 선다           */
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const PORT = 8879;
const HOSTS = { cs_deck: '상담자료', cs_say: '말하기', cs_ai: '물어보기', cs_calc: '계산기' };
/* 판 X1076 — 한 곳에 모였는지 (같은 일을 하는 문이 다른 묶음에 남지 않았나) */
const ONE = { cs_say: ['ta_script', 'silson5', 'ta_say', 'saybook', 'mikki_talk', 'ta_train', 'talkbook'],
  cs_ai: ['assistant', 'voiceasst', 'cs_assist', 'cs_needs', 'ins_asst', 'cs_gso', 'apexmap', 'helpme'] };
const SEVEN = ['insight', 'cs_deck', 'cs_say', 'cs_ai', 'cs_calc', 'utphoto', 'dz_guide'];

const STUB = `
window.supabase={createClient:function(){
 var mk=function(){var a={};['select','eq','gte','lte','is','neq','in','not','order','limit','single','range','insert','update','upsert','delete','maybeSingle','or','ilike','like','match','filter','contains']
   .forEach(function(k){a[k]=function(){return a}});
   a.then=function(res){return Promise.resolve({data:[],error:null}).then(res)};return a};
 return {from:mk,rpc:function(){return Promise.resolve({data:null,error:null})},
  channel:function(){var c={on:function(){return c},subscribe:function(){return c}};return c},removeChannel:function(){},
  storage:{from:function(){return {upload:function(){return Promise.resolve({data:null,error:null})},getPublicUrl:function(){return {data:{publicUrl:''}}}}}},
  auth:{getSession:function(){return Promise.resolve({data:{session:{user:{id:'chk',email:'chk@test'}}}})},
   getUser:function(){return Promise.resolve({data:{user:{id:'chk'}}})},
   onAuthStateChange:function(){return {data:{subscription:{unsubscribe:function(){}}}}},
   signOut:function(){return Promise.resolve({})}}};}};
`;
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
function serve() {
  return http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    const file = path.join(ROOT, p);
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  }).listen(PORT);
}

let fail = 0;
/* 늦게 뜨는 남의 덮개(브리핑 · 달력 팝업)가 가려도 단추 자체는 누릅니다 — 덮개를 하나씩 쫓지 않습니다 */
const tap = (page, sel) => page.$eval(sel, e => e.click());
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) fail++; };

(async () => {
  const server = serve();
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + PORT) >= 0 ? r.continue() : r.fulfill({ status: 200, contentType: 'application/javascript', body: '' }));
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push(e.message));
  await page.addInitScript(STUB);
  await page.goto('http://127.0.0.1:' + PORT + '/app/index.html#home', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForFunction(() => typeof go === 'function' && typeof TABS !== 'undefined', null, { timeout: 60000 });
  await page.waitForTimeout(1500);
  await page.evaluate(() => {
    document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide,#arBriefOvl').forEach(x => x.remove());
    OS.profile = { id: 'chk', name: '점검', role: 'owner', plan: 'vip' };
    OS.session = { user: { id: 'chk', email: 'chk@test' } };
    window.toast = function () {};
  });
  /* 늦게 뜨는 덮개(오늘 브리핑 등)가 단추를 가리지 않게 — 화면 자체는 안 건드립니다 */
  await page.addStyleTag({ content: '#arBriefOvl,#osLoginGate,#osGuideOvl,#osOvl,#osGuide{display:none!important}' });
  await page.evaluate(() => { try { go('home'); } catch (e) {} });
  await page.waitForTimeout(300);
  const base = errs.length;

  /* ① 메뉴 */
  const mn = await page.evaluate(() => {
    const g = TABS.find(x => x.group === '상담 도구'); if (!g) return null;
    const all = []; TABS.forEach(G => (G.items || []).forEach(i => all.push({ id: i.id, hide: !!i.hide })));   /* 판 X1076 — 다른 묶음에서 온 것도 */
    return { show: g.items.filter(i => !i.hide).map(i => i.id), all };
  });
  ok(!!mn && mn.show.length === 7 && SEVEN.every(id => mn.show.indexOf(id) >= 0),
    '① 메뉴 「상담 도구」 에 서는 칸 ' + (mn ? mn.show.length : 0) + '개 — ' + (mn ? mn.show.join(' · ') : '묶음이 없습니다'));

  /* ② 묶인 것 — 앱의 표(HUB_MAP)를 그대로 읽습니다 (여기 따로 안 적습니다 · 5번) */
  const mem = await page.evaluate((H) => {
    const o = {}; Object.keys(H).forEach(h => { o[h] = (typeof csgMembers === 'function') ? csgMembers(h) : []; }); return o;
  }, HOSTS);
  const allMem = [].concat(...Object.values(mem));
  const twice = allMem.filter((x, i) => allMem.indexOf(x) !== i);
  const lost = allMem.filter(id => { const r = mn && mn.all.find(i => i.id === id); return !r || !r.hide; });
  ok(allMem.length === 20 && twice.length === 0, '② 묶인 화면 ' + allMem.length + '개 (20) · 두 묶음에 든 것 ' + twice.length + (twice.length ? ' — ' + twice.join(' · ') : ''));
  ok(lost.length === 0, '② 묶인 스물은 메뉴 표에 그대로 있고 목록에서만 숨깁니다' + (lost.length ? ' — 아닌 것: ' + lost.join(' · ') : ''));
  /* 판 X1076 — 한 집: 모일 것이 다 모였고, 그 화면이 <b>다른 분류판</b>에 또 서지 않고, 열면 띠가 이 묶음 것입니다 */
  const home = await page.evaluate(O => { const r = {}; Object.keys(O).forEach(h => { r[h] = O[h].map(id => ({ id, host: csgHostOf(id),
    other: Object.keys(HUB_MAP).filter(k => k !== h && (HUB_MAP[k].g || []).some(g => (g.it || []).some(x => x.id === id))) })); }); return r; }, ONE);
  for (const h of Object.keys(ONE)) {
    const miss = home[h].filter(x => mem[h].indexOf(x.id) < 0 || x.host !== h || x.other.length).map(x => x.id + '(' + (x.host || '집 없음') + (x.other.length ? ' · ' + x.other.join(',') + ' 에도' : '') + ')');
    ok(miss.length === 0, '② ' + HOSTS[h] + ' — 같은 일을 하는 ' + ONE[h].length + '개가 이 한 곳에 모이고 띠도 여기 것' + (miss.length ? ' — 어긋난 것: ' + miss.join(' · ') : ''));
  }

  for (const h of Object.keys(HOSTS)) {
    /* ③ 고르는 판 */
    const before = errs.length;
    await page.evaluate(h => go(h), h);
    await page.waitForTimeout(250);
    const hub = await page.evaluate(() => {
      const d = document.getElementById('dynPane');
      const rows = Array.from(d.querySelectorAll('.ct-board .ct-r')).map(b => (b.getAttribute('onclick') || '').replace(/^go\('|'\).*$/g, ''));
      return { at: currentTab(), title: (d.querySelector('.page-title') || {}).textContent || '', rows, band: !!d.querySelector('.csg-band') };
    });
    ok(hub.at === h && hub.title.indexOf(HOSTS[h]) >= 0 && mem[h].length > 0 && mem[h].every(id => hub.rows.indexOf(id) >= 0) && !hub.band && errs.length === before,
      '③ ' + HOSTS[h] + ' — 고르는 판에 ' + hub.rows.length + '줄 (' + mem[h].length + ' 다 섬 · ' + hub.rows.join(' · ') + ')');

    /* ④ 화면 가득이 아닌 첫 줄을 눌러 엽니다 */
    const pick = mem[h].find(id => id !== 'sangdam' && id !== 'finance');
    await page.evaluate(id => { const b = Array.from(document.querySelectorAll('#dynPane .ct-r')).find(x => (x.getAttribute('onclick') || '').indexOf("'" + id + "'") >= 0); b.click(); }, pick);
    await page.waitForTimeout(350);
    const bd = await page.evaluate(() => {
      const d = document.getElementById('dynPane'), b = d.querySelector('.csg-band');
      const r = b ? b.getBoundingClientRect() : null;
      return { at: currentTab(), host: b ? b.getAttribute('data-host') : '', first: d.firstElementChild === b,
        sib: b ? Array.from(b.querySelectorAll('.csg-t')).map(x => x.getAttribute('data-tab')) : [],
        on: b ? (b.querySelector('.csg-t.on') || { getAttribute: () => '' }).getAttribute('data-tab') : '',
        top: r ? Math.round(r.top) : -1,
        onR: (() => { const o = b && b.querySelector('.csg-t.on'); return o ? Math.round(o.getBoundingClientRect().right) : 9999; })(), vw: window.innerWidth,
        hmin: b ? Math.min(...Array.from(b.querySelectorAll('button')).map(x => x.getBoundingClientRect().height)) : 0 };
    });
    ok(bd.at === pick && bd.host === h && bd.first && bd.on === pick && mem[h].every(id => bd.sib.indexOf(id) >= 0),
      '④ ' + HOSTS[h] + ' › ' + pick + ' 이 열리고 맨 위에 형제 띠 (' + bd.sib.join(' · ') + ' · 켜진 것 ' + bd.on + ')');
    ok(bd.onR <= bd.vw, '④ ' + HOSTS[h] + ' — 지금 연 도구 단추가 폰 폭 안에 보입니다 (오른쪽 끝 ' + bd.onR + ' / ' + bd.vw + ')');
    ok(bd.hmin >= 44, '⑨ ' + HOSTS[h] + ' 띠 단추 가장 낮은 것 ' + Math.round(bd.hmin) + 'px (44 이상)');
    const ov = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
    ok(ov.sw <= ov.cw + 2, '⑨ ' + HOSTS[h] + ' — 폰 폭 390 에서 띠가 화면을 옆으로 밀지 않습니다 (' + ov.sw + ' / ' + ov.cw + ')');

    /* ⑤ 옆 도구 — 화면 가득이 아닌 다른 하나 */
    const nx = mem[h].find(id => id !== pick && id !== 'sangdam' && id !== 'finance');
    if (nx) {
      await tap(page, '#dynPane .csg-band .csg-t[data-tab=' + nx + ']');
      await page.waitForTimeout(350);
      const s = await page.evaluate(() => { const b = document.querySelector('#dynPane .csg-band'); return { at: currentTab(), on: b && b.querySelector('.csg-t.on') ? b.querySelector('.csg-t.on').getAttribute('data-tab') : '' }; });
      ok(s.at === nx && s.on === nx, '⑤ ' + HOSTS[h] + ' 띠에서 ' + nx + ' 를 누르면 그 화면 · 띠가 따라 켜짐 (지금 ' + s.at + ' · ' + s.on + ')');
    }
    /* ⑥ 묶음 단추 */
    await tap(page, '#dynPane .csg-band .csg-home');
    await page.waitForTimeout(300);
    const back = await page.evaluate(() => ({ at: currentTab(), n: document.querySelectorAll('#dynPane .ct-board .ct-r').length }));
    ok(back.at === h && back.n > 0, '⑥ ' + HOSTS[h] + ' 띠의 묶음 단추 → 고르는 판으로 (' + back.at + ')');
  }

  /* ⑦ 화면 가득 여는 둘 */
  for (const [h, id] of [['cs_deck', 'sangdam'], ['cs_calc', 'finance']]) {
    const before = errs.length;
    await page.evaluate(h => go(h), h);
    await page.waitForTimeout(250);
    await page.evaluate(id => { const b = Array.from(document.querySelectorAll('#dynPane .ct-r')).find(x => (x.getAttribute('onclick') || '').indexOf("'" + id + "'") >= 0); if (b) b.click(); }, id);
    await page.waitForTimeout(600);
    const at = await page.evaluate(() => currentTab());
    ok(at === id && errs.length === before, '⑦ ' + HOSTS[h] + ' 판에서 ' + id + ' (화면 가득) 이 열립니다 (지금 ' + at + ')');
    await page.evaluate(() => go('home')); await page.waitForTimeout(250);
  }

  /* ⑧ 메뉴 찾기 — 서랍에 실제로 선 단추를 셉니다 */
  for (const [q, want] of [['TA 스크립트', 'ta_script'], ['금소법', 'cs_gso'], ['보낼 말', 'saybook'], ['말하기', 'cs_say'], ['물어보기', 'cs_ai'], ['AI 에게 묻기', 'cs_ai'], ['음성 비서', 'voiceasst'], ['TA 전체 대본', 'ta_say'], ['실무 계산기', 'calc']]) {
    const ids = await page.evaluate(q => { navFind(q); const r = Array.from(document.querySelectorAll('#sidebar .tab-btn[data-tab]')).map(b => b.getAttribute('data-tab')); navFind(''); return r; }, q);
    ok(ids.indexOf(want) >= 0, '⑧ 메뉴 찾기 「' + q + '」 → ' + want + (ids.indexOf(want) >= 0 ? ' 이 섭니다' : ' 이 안 섭니다 (' + ids.join(' · ') + ')'));
  }

  /* ⑪ 옆으로 */
  await page.evaluate(() => go('cs_ai')); await page.waitForTimeout(350);
  const hz = await page.evaluate(() => {
    const G = Array.from(document.querySelectorAll('#dynPane .ct-board .ct-row > .ct-g')).map(g => g.getBoundingClientRect());
    return { n: G.length, a: G[0] ? [Math.round(G[0].left), Math.round(G[0].top)] : [], b: G[1] ? [Math.round(G[1].left), Math.round(G[1].top)] : [],
      sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth };
  });
  ok(hz.n >= 2 && hz.b[0] > hz.a[0] && Math.abs(hz.b[1] - hz.a[1]) <= 2 && hz.sw <= hz.cw + 2,
    '⑪ 폰 390 — 갈래 카드 ' + hz.n + '장이 옆으로 나란히 (첫째 ' + hz.a.join(',') + ' · 둘째 ' + hz.b.join(',') + ') · 화면은 안 밀림 ' + hz.sw + '/' + hz.cw);
  await page.setViewportSize({ width: 1200, height: 900 }); await page.evaluate(() => go('cs_say')); await page.waitForTimeout(400);
  const wd = await page.evaluate(() => { const T = Array.from(document.querySelectorAll('#dynPane .ct-board .ct-row > .ct-g')).map(g => Math.round(g.getBoundingClientRect().top)); return { n: T.length, first: T.filter(t => Math.abs(t - T[0]) <= 2).length }; });
  ok(wd.first >= 2, '⑪ 넓은 화면 1200 — 맨 윗줄에 갈래 카드 ' + wd.first + '장 나란히 (전체 ' + wd.n + ')');
  await page.setViewportSize({ width: 390, height: 844 });

  /* ⑫ 판 안 찾기 */
  await page.evaluate(() => go('cs_ai')); await page.waitForTimeout(350);
  for (const [q, want] of [['자비스', 'apexmap'], ['ㅇㅅㅂㅅ', 'voiceasst'], ['dmatjd', 'voiceasst'], ['금소뻡', 'cs_gso']]) {
    await page.fill('#ctFind', q); await page.waitForTimeout(120);
    const r = await page.evaluate(() => ({ vis: Array.from(document.querySelectorAll('#dynPane .ct-r')).filter(b => !b.hidden && b.offsetParent).map(b => (b.getAttribute('onclick') || '').replace(/^go\('|'\).*$/g, '')),
      n: (document.getElementById('ctFindN') || {}).textContent || '', none: !document.getElementById('ctNone').hidden }));
    ok(r.vis.length === 1 && r.vis[0] === want && !r.none, '⑫ 「' + q + '」 → ' + want + ' 한 줄만 (' + r.vis.join(' · ') + ' · ' + r.n + ')');
  }
  await page.fill('#ctFind', '수수료'); await page.waitForTimeout(120);
  const no = await page.evaluate(() => ({ vis: Array.from(document.querySelectorAll('#dynPane .ct-r')).filter(b => !b.hidden && b.offsetParent).length, none: !document.getElementById('ctNone').hidden }));
  await tap(page, '#ctNone button'); await page.waitForTimeout(300);
  const dr = await page.evaluate(() => ({ v: (document.getElementById('navFind') || {}).value, ids: Array.from(document.querySelectorAll('#sidebar .tab-btn[data-tab]')).map(b => b.getAttribute('data-tab')) }));
  ok(no.vis === 0 && no.none && dr.v === '수수료' && dr.ids.indexOf('fee_find') >= 0, '⑫ 이 판에 없는 「수수료」 — 줄 ' + no.vis + ' · 「메뉴 전체에서 찾기」 → 서랍 찾기 「' + dr.v + '」 에 ' + (dr.ids.indexOf('fee_find') >= 0 ? '수수료·시책 찾기가 섭니다' : '안 섭니다'));
  await page.evaluate(() => { try { navFind(''); } catch (e) {} go('home'); }); await page.waitForTimeout(200);

  ok(errs.length === base, '⑩ 조용합니다' + (errs.length > base ? ' — ' + errs.slice(base, base + 2).join(' / ') : ''));
  await browser.close(); server.close();
  console.log('\n' + (fail ? '✗ ' + fail + '가지 빨간불' : '상담 도구 묶음 점검 통과 — 메뉴 일곱 칸 · 묶인 스물 그대로 · 말하기 · 물어보기는 한 곳 · 판은 옆으로 · 판 안 찾기 · 띠로 옆 도구까지'));
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
