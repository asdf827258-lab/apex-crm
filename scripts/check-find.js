/* 🔎 찾아보기 — 자료 조회 네 칸을 한 칸으로 모은 자리를 잰다 (판 X844 · X845)
   사장님 말씀 (2026-12-12) 「보험사 전산부터해서, 이걸 전체적인 메뉴에 단순화가 필요하다. 각 파트별로」
                          「응 찾아보기 앱에 넣고 목각 도구로 그려줘」

   모양(클래스 이름)이 아니라 <b>눈에 보이는 결과</b>를 잽니다 (CLAUDE.md 8번).
   ① 메뉴에 「찾아보기」 한 칸이 서고, 옛 네 칸은 메뉴에서 빠진다.
      판 X845 — 옛 주소 · 옛 단추로 부르면 <b>찾아보기의 그 탭</b>으로 간다(ref_kcd → 질병코드 탭)
   ② 옛 보험사 전산 · 심평원 화면에 있던 주소가 <b>하나도 안 빠지고</b> 찾아보기 어딘가에 선다
   ③ 같은 회사가 두 줄로 서지 않는다 · 공용 조회에 같은 주소가 두 번 서지 않는다
   ④ 「전산」 단추에는 <b>전산 주소만</b> — 홈페이지 주소를 전산이라고 내밀지 않는다.
      전산 주소가 없는 회사는 「전산 없음」 이라고 적는다 (지어내지 않는다 · 1번)
   ⑤ ☆ 를 누르면 위 「자주 쓰는 회사」 로 올라오고, 화면을 다시 열어도 남는다
   ⑥ 회사 이름 찾기는 생명·손해·공제를 가로질러 찾는다
   ⑦ 질병코드 칸에서 실제로 찾아진다 · 수술명 칸이 빈 화면이 아니다
   ⑧ 폰 폭(390)에서 옆으로 밀리지 않는다
   ── 판 X845 · 사장님 말씀 「응 찾아보기 마무리해」 — 한 화면은 <b>한 이름</b>으로만 선다 ──
   ⑨ ☰ 메뉴 찾기에 「전산」 「질병코드」 「수술명」 「심평원」 … 을 치면 <b>찾아보기만</b> 선다(옛 칸이 나란히 안 선다)
   ⑩ 고객 창 단계 도구 · 🧰 도구 화면이 읽는 단계표(APEX_STAGE)에 옛 네 이름이 없다 · 찾아보기가 있다
   ⑪ 홈 「다른 메뉴」 에 옛 네 이름이 없다 · 찾아보기가 있다                                   */
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const PORT = 8813;
const OLD = ['ref_jeonsan', 'ref_kcd', 'ref_surgery', 'ref_hira'];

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
    try { localStorage.removeItem('apex_find_fav_v1'); } catch (e) {}
  });
  /* 늦게 뜨는 덮개(오늘 브리핑 등)가 단추를 가리지 않게 — 화면 자체는 안 건드립니다 */
  await page.addStyleTag({ content: '#arBriefOvl,#osLoginGate,#osGuideOvl,#osOvl,#osGuide{display:none!important}' });
  const base = errs.length;

  /* ① 메뉴 */
  const menu = await page.evaluate((OLD) => {
    const m = {};
    TABS.forEach(g => (g.items || []).forEach(i => { m[i.id] = { hide: !!i.hide, g: g.group }; }));
    return { find: m.ref_find, old: OLD.map(id => m[id]) };
  }, OLD);
  ok(menu.find && !menu.find.hide, '① 메뉴에 「찾아보기」 한 칸이 섭니다' + (menu.find ? ' (' + menu.find.g + ')' : ''));
  ok(menu.old.every(x => x && x.hide), '① 옛 네 칸(보험사 전산 · 질병코드 · 수술명 · 심평원)은 메뉴에서 빠졌습니다');
  const WANT = { ref_jeonsan: 'co', ref_kcd: 'kcd', ref_surgery: 'surg', ref_hira: 'pub' };
  for (const id of OLD) {
    const before = errs.length;
    const o = await page.evaluate(id => { go(id); const p = document.getElementById('fdPane');
      return { at: (typeof currentTab === 'function') ? currentTab() : '', k: p ? p.getAttribute('data-k') : '', len: p ? p.textContent.replace(/\s+/g, '').length : 0 }; }, id);
    await page.waitForTimeout(120);
    ok(o.at === 'ref_find' && o.k === WANT[id] && o.len > 20 && errs.length === before,
      '① 옛 주소 ' + id + ' → 찾아보기의 「' + WANT[id] + '」 탭 (지금 ' + o.at + ' · ' + o.k + ')');
  }

  /* ② ~ ④ 보험사 · 공용 */
  /* 찾아보기는 마지막에 본 탭을 기억합니다 — 위에서 옛 주소로 공용 탭까지 왔으니 보험사 탭으로 돌려 놓고 잽니다 */
  await page.evaluate(() => { FD.k = 'co'; go('ref_find'); });
  await page.waitForTimeout(200);
  const tabs = await page.$$eval('#fdWrap [role=tab]', b => b.map(x => x.textContent.trim()));
  ok(tabs.length === 4, '② 찾아보기 안 탭 넷: ' + tabs.join(' / '));

  /* 옛 화면 주소 — 앱의 LINKS 를 그대로 읽습니다 (목록을 여기 따로 안 적습니다 · 5번) */
  const src = await page.evaluate(() => {
    const login = [], home = [], pub = [], all = [];
    LINKS.forEach(l => {
      if (l.tab !== 'ref_jeonsan' && l.tab !== 'ref_hira') return;
      l.links.forEach(x => {
        all.push(x.u);
        if (/설계사 로그인|통합 보험 전산|공제·유사보험 전산/.test(l.title)) login.push(x.u);
        else if (/공식 홈페이지/.test(l.title)) home.push(x.u);
        else pub.push(x.u);
      });
    });
    return { login, home, pub, all };
  });

  const seen = {};
  const coRows = [];
  for (const g of ['life', 'nl', 'coop']) {
    const btn = await page.$('#fdPane .fd-g[data-g=' + g + ']');
    ok(!!btn, '② 「' + ({ life: '생명', nl: '손해', coop: '공제' })[g] + '」 묶음 단추가 섭니다');
    if (!btn) continue;
    await btn.evaluate(e => e.click());
    await page.waitForTimeout(80);
    const rows = await page.$$eval('#fdList .fd-row', rs => rs.map(r => ({
      nm: (r.querySelector('.fd-nm') || {}).textContent || '',
      jeon: r.querySelector('a.fd-go') ? r.querySelector('a.fd-go').getAttribute('href') : null,
      none: !!r.querySelector('.fd-none'),
      hrefs: Array.from(r.querySelectorAll('a[href]')).map(a => a.getAttribute('href'))
    })));
    rows.forEach(r => { r.g = g; coRows.push(r); r.hrefs.forEach(h => { seen[h] = 1; }); });
  }
  (await page.$$eval('#fdPane a[href]', as => as.map(a => a.getAttribute('href')))).forEach(h => { seen[h] = 1; }); /* 통합 전산 줄 */
  await tap(page, '#fdWrap [role=tab][data-k=pub]');
  await page.waitForTimeout(100);
  const pubHrefs = await page.$$eval('#fdPane a[href]', as => as.map(a => a.getAttribute('href')));
  pubHrefs.forEach(h => { seen[h] = 1; });

  const lost = src.all.filter(u => !seen[u]);
  ok(src.all.length >= 70 && lost.length === 0, '② 옛 화면 주소 ' + src.all.length + '개가 하나도 안 빠지고 섭니다' + (lost.length ? ' — 빠진 것: ' + lost.slice(0, 4).join(' · ') : ''));

  const key = n => n.replace(/\([^)]*\)/g, '').replace(/\s+/g, '');
  const dupNm = {};
  coRows.forEach(r => { const k = r.g + ':' + key(r.nm); dupNm[k] = (dupNm[k] || 0) + 1; });
  const twice = Object.keys(dupNm).filter(k => dupNm[k] > 1);
  ok(coRows.length > 30 && twice.length === 0, '③ 회사 ' + coRows.length + '줄 — 같은 회사가 두 줄로 서지 않습니다' + (twice.length ? ' — ' + twice.join(' · ') : ''));
  const pubTwice = pubHrefs.filter((h, i) => pubHrefs.indexOf(h) !== i);
  ok(pubHrefs.length > 0 && pubTwice.length === 0, '③ 공용 조회 ' + pubHrefs.length + '줄 — 같은 주소가 두 번 서지 않습니다' + (pubTwice.length ? ' — ' + pubTwice.join(' · ') : ''));

  const fake = coRows.filter(r => r.jeon && src.login.indexOf(r.jeon) < 0);
  ok(fake.length === 0, '④ 「전산」 단추에는 전산 주소만 — 홈페이지를 전산이라 내밀지 않습니다' + (fake.length ? ' — ' + fake.map(r => r.nm).join(' · ') : ''));
  const bare = coRows.filter(r => !r.jeon && !r.none);
  const noneN = coRows.filter(r => r.none).length;
  ok(bare.length === 0, '④ 전산 주소가 없는 회사 ' + noneN + '곳은 「전산 없음」 이라고 적습니다' + (bare.length ? ' — 말 없는 줄: ' + bare.map(r => r.nm).join(' · ') : ''));
  const loginLost = src.login.filter(u => !coRows.some(r => r.jeon === u)) .filter(u => !seen[u]);
  ok(loginLost.length === 0, '④ 전산 주소는 모두 「전산」 단추(또는 통합 전산 줄)로 섭니다');

  /* ⑤ 자주 쓰는 회사 */
  await tap(page, '#fdWrap [role=tab][data-k=co]');
  await page.waitForTimeout(80);
  await tap(page, '#fdPane .fd-g[data-g=life]');
  const first = await page.$eval('#fdList .fd-row .fd-nm', e => e.textContent.trim());
  await tap(page, '#fdList .fd-row .fd-star');
  await page.waitForTimeout(80);
  const favNow = await page.$$eval('#fdFavBox a', as => as.map(a => a.textContent));
  ok(favNow.some(t => t.indexOf(key(first)) >= 0), '⑤ ☆ 를 누르면 「' + first + '」 이 위 자주 쓰는 회사로 올라옵니다');
  /* 「다시 열어도」 는 <b>페이지를 새로 띄워서</b> 잽니다 — 같은 페이지 안에서 화면만 바꾸면
     기억(변수)에만 둔 것도 남아 보입니다 (일부러 저장을 꺼 보고 알았습니다) */
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof go === 'function' && typeof TABS !== 'undefined', null, { timeout: 60000 });
  await page.waitForTimeout(1200);
  await page.addStyleTag({ content: '#arBriefOvl,#osLoginGate,#osGuideOvl,#osOvl,#osGuide{display:none!important}' });
  await page.evaluate(() => { OS.profile = { id: 'chk', name: '점검', role: 'owner', plan: 'vip' }; window.toast = function () {}; FD.k = 'co'; go('ref_find'); });
  await page.waitForTimeout(150);
  const favAfter = await page.$$eval('#fdFavBox a', as => as.map(a => a.textContent));
  ok(favAfter.some(t => t.indexOf(key(first)) >= 0), '⑤ 화면을 다시 열어도 남아 있습니다 (이 기기)');
  await tap(page, '#fdList .fd-row .fd-star.on');
  await page.waitForTimeout(80);
  const favOff = await page.$$eval('#fdFavBox a', as => as.length);
  ok(favOff === 0, '⑤ ★ 를 다시 누르면 내려갑니다');

  /* ⑥ 찾기 */
  await page.fill('#fdQ', '삼성');
  await page.waitForTimeout(100);
  const found = await page.$$eval('#fdList .fd-nm', e => e.map(x => x.textContent.trim()));
  ok(found.length >= 2 && found.every(n => n.indexOf('삼성') >= 0) && found.some(n => /생명/.test(n)) && found.some(n => /화재/.test(n)),
    '⑥ 「삼성」 으로 찾으면 생명·손해를 가로질러 ' + found.join(' · '));
  await page.fill('#fdQ', '');

  /* ⑦ 질병코드 · 수술명 */
  await tap(page, '#fdWrap [role=tab][data-k=kcd]');
  await page.waitForTimeout(150);
  const hasQ = await page.$('#fdPane #kcd_q');
  if (hasQ) { await page.fill('#fdPane #kcd_q', '위암'); await page.evaluate(() => { if (typeof kcdSearch === 'function') kcdSearch(); }); await page.waitForTimeout(150); }
  const kcdTxt = hasQ ? await page.$eval('#kcd_res', e => e.textContent.replace(/\s+/g, '')) : '';
  ok(!!hasQ && /C16/.test(kcdTxt), '⑦ 질병코드 칸에서 「위암」 이 찾아집니다' + (kcdTxt ? '' : ' (결과 없음)'));
  await tap(page, '#fdWrap [role=tab][data-k=surg]');
  await page.waitForTimeout(150);
  const surg = await page.$eval('#fdPane', e => ({ len: e.textContent.replace(/\s+/g, '').length, inp: e.querySelectorAll('input,textarea,select').length }));
  ok(surg.len > 20 && surg.inp > 0, '⑦ 수술명 칸이 빈 화면이 아닙니다 (' + surg.len + '자 · 칸 ' + surg.inp + ')');

  /* ⑧ 폰 폭 */
  await tap(page, '#fdWrap [role=tab][data-k=co]');
  await page.waitForTimeout(100);
  const over = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
  ok(over.sw <= over.cw + 2, '⑧ 폰 폭 390 에서 옆으로 밀리지 않습니다 (' + over.sw + ' / ' + over.cw + ')');

  /* ⑨ 메뉴 찾기 — 서랍에 실제로 선 단추를 셉니다 */
  for (const q of ['전산', '보험사 전산', '질병코드', 'KCD', '수술명', '심평원', '건강보험심사평가원', '특약']) {
    const ids = await page.evaluate(q => { navFind(q); const r = Array.from(document.querySelectorAll('#sidebar .tab-btn[data-tab]')).map(b => b.getAttribute('data-tab')); navFind(''); return r; }, q);
    const old = ids.filter(x => OLD.indexOf(x) >= 0);
    const has = ids.indexOf('ref_find') >= 0;
    ok(has && old.length === 0, '⑨ 메뉴 찾기 「' + q + '」 → ' + (has ? '찾아보기' : '찾아보기가 안 섭니다') + (old.length ? ' — 옛 칸이 같이 섭니다: ' + old.join(' · ') : (has ? ' 하나만 (옛 칸 0)' : '')));
  }
  /* ⑩ 단계표 — 고객 창 · 🧰 도구 화면 · 홈이 다 이 표를 읽습니다 */
  const stg = await page.evaluate(() => {
    const A = window.APEX_STAGE || {}; const all = [];
    (A.box || []).forEach(b => (b.items || []).forEach(x => all.push(x)));
    (A.order || []).forEach(st => { try { (A.toolIds(st) || []).forEach(x => all.push(x)); } catch (e) {} });
    return all;
  });
  const stOld = stg.filter(x => OLD.indexOf(x) >= 0);
  ok(stg.length > 20 && stOld.length === 0 && stg.indexOf('ref_find') >= 0, '⑩ 단계표(고객 창 · 🧰 도구)에 옛 이름 ' + stOld.length + ' · 찾아보기 ' + (stg.indexOf('ref_find') >= 0 ? '있음' : '없음') + (stOld.length ? ' — ' + stOld.join(' · ') : ''));
  /* ⑪ 홈 「다른 메뉴」 — 펼쳐서 선 단추를 셉니다 */
  const hm = await page.evaluate(() => {
    /* 판 X819 부터 「다른 메뉴」 는 오늘 화면에 안 그리고 🧰 도구 판이 같은 묶음(menuHtml)을 씁니다 — 그 글을 그대로 읽습니다 */
    let h = '';
    try { HOME_V2.menu(); for (let i = 0; i < 20; i++) HOME_V2.mg(i); h = HOME_V2.menuHtml(); h = h.slice(Math.max(0, h.indexOf('class="mmb"'))); } catch (e) {}
    /* 찾아보기가 <b>어느 묶음 밑에</b> 섰나 — 표에서 빠지면 「자료 조회」 같은 예전 묶음 이름 밑으로 떨어집니다 */
    const at = h.indexOf("'ref_find'"), heads = at < 0 ? [] : (h.slice(0, at).match(/class="mmg[^"]*"[^>]*><b>[^<]*<\/b>/g) || []);
    const grp = heads.length ? heads[heads.length - 1].replace(/.*<b>|<\/b>/g, '') : '';
    return { has: h.length, ids: (h.match(/ref_[a-z]+/g) || []), grp: grp };
  });
  const hmOld = hm.ids.filter(x => OLD.indexOf(x) >= 0);
  ok(hm.has > 0 && hmOld.length === 0 && hm.ids.indexOf('ref_find') >= 0, '⑪ 홈 「다른 메뉴」 에 옛 이름 ' + hmOld.length + ' · 찾아보기 ' + (hm.ids.indexOf('ref_find') >= 0 ? '있음' : '없음') + (hm.has ? '' : ' (다른 메뉴를 못 폈습니다)'));
  ok(/찾아보기/.test(hm.grp), '⑪ 찾아보기가 「🔎 찾아보기」 묶음 밑에 섭니다 (지금: ' + (hm.grp || '못 찾음') + ')');

  const fresh = errs.slice(base);
  ok(fresh.length === 0, '오류 없이 돌았습니다' + (fresh.length ? ' — ' + fresh[0].slice(0, 120) : ''));

  await browser.close(); server.close();
  console.log(fail ? '\n✗ 찾아보기 ' + fail + '가지 어긋남' : '\n✓ 찾아보기 — 모두 통과');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('✗ ' + e.message); process.exit(1); });
