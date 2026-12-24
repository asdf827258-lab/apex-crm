/* ✍️ 콘텐츠 제작 9칸 → 1칸 · 정책·상품 뉴스 주제 접기 (판 X869) · 📣 광고·유입 8칸 → 1칸 (판 X870) · 🌱 성장 17칸 → 1칸 (판 X871)
   · 🏢 조직 관리 9칸 → 2칸 (판 X878 — 팀·DB 관리는 빽이라 따로 · 나머지 여덟은 「팀 운영」)
   · 🧭 법인 컨설팅 6칸 → 1칸 · 📈 투자·경제 4칸 → 1칸 (판 X879 — 화면에 이미 있는 탭 줄을 묶음으로 씀)
   · 📮 계약·청구 7칸 → 1칸 (판 X880 — 「계약 · 청구」 분류판)
   · ⚙️ 시스템 8칸 → 4칸 (판 X882 — 나 · 공지사항 · 내 캘린더는 그대로 · 나머지 다섯은 「설정 · 안내」)
   사장님 말씀 (2026-12-13) 「콘텐츠 메뉴도 단순화 진행해」 · 「광고 유입 메뉴도 단순화 진행해」 · 「다음 파트 메뉴도 단순화 진행해」 · 「조직 관리 메뉴도 단순화 진행해」
   (뜻: 「전체적인 메뉴에 단순화가 필요하다. 각 파트별로」 · 「가장 중요한건 기존에 기능들을 깔끔하게 정리해서 활용하는게 목적」)

   모양이 아니라 <b>눈에 보이는 결과</b>를 잽니다 (CLAUDE.md 8번). 묶인 화면 목록은 앱의 표(HUB_MAP.content)를 읽습니다 (5번).
   묶음 둘(콘텐츠 제작 · 광고 · 유입)을 같은 자로 잽니다 — ①~⑥ 은 묶음마다
   ① 메뉴 그 갈래에 서는 칸이 <b>하나</b> — 그 묶음
   ② 묶인 여덟은 <b>지우지 않았다</b> — 메뉴 표에 그대로 있고 목록에서만 숨김 · 다른 묶음과 안 겹친다
   ③ 콘텐츠 제작을 누르면 고르는 판에 여덟이 <b>빠짐없이</b> 선다 · 판에는 띠가 안 선다
   ④ 여덟 화면 모두 열면 맨 위에 형제 띠 · 지금 화면이 켜져 있고 폰 폭 밖에 안 잘린다 · 옆으로 안 민다
   ⑤ 띠의 옆 화면 → 그 화면 · 띠의 묶음 단추 → 고르는 판
   ⑥ 숨긴 칸도 ☰ 메뉴 찾기에 <b>제 이름으로</b> 선다
   ⑦ 정책·상품 뉴스 「전체」 — 주제는 머리 한 줄로 접히고(폰 18화면 → 8화면 아래) 소식은 <b>하나도 안 빠진다</b>
      · 머리는 44px 이상 · 누르면 펴진다 · 갈래 칩을 고르면 펴진 채 · 인쇄 직전엔 다 펴지고 뒤엔 되돌아간다
   ⑨ 🌱 성장 — 메뉴엔 🎓 정착 4주 교과서 한 칸(판 X939) · EM 운영센터 · 교육 캘린더는 조직 관리로 · 숨긴 화면은 모두 「전체 과목」 에 · 띠는 같은 과목 형제 · 🌱 단추는 그 과목을 편 채 로드맵으로
   · 🗂 하루 시작 7칸 → 3칸 · 📇 내 고객 4칸 → 2칸 (판 X883 — 홈 · 내 할 일 · 고객 명단은 그대로)
   ⑪ ⚙️ 대표만 여는 문(출발 점검 · 설정)은 대표가 아니면 판 · 띠에 줄이 없다 — 죽은 줄 막기 (판 X882)
   ⑩ 🧭 법인 · 📈 투자 — 메뉴엔 한 칸 · 숨긴 화면은 <b>모두</b> 그 화면 맨 위 탭 줄(.biz-tabs)에 · 탭을 누르면 그 화면 · 메뉴 찾기에도
   ⑧ 조용하다                                                                                        */
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const PORT = 8895;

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

  /* 묶음마다 같은 것을 잽니다 — 묶인 화면 목록은 앱의 표(HUB_MAP)에서 읽습니다 (5번) */
  const HUBS = [
    { host: 'content', group: '콘텐츠 제작', n: 8, side: ['insta', 'simui'],
      find: [['블로그', 'blog'], ['인스타', 'insta'], ['심의', 'simui'], ['정책·상품 뉴스', 'biz_news'], ['콘텐츠 캘린더', 'calendar']] },
    { host: 'mkt_hub', group: '광고·유입', n: 8, side: ['mkt_meta', 'ext_reply'],
      find: [['메타 광고', 'mkt_meta'], ['랜딩', 'mkt_landing'], ['검색량', 'mkt_volume'], ['디지털 명함', 'mkt_card'], ['대량등록', 'ext_naver'], ['광고 · 유입', 'mkt_hub']] },
    /* 🏢 판 X878 — 팀·DB 관리(crm)는 빽이라 메뉴에 <b>같이</b> 섭니다(keep). 교육 캘린더는 온 화면으로 열려 띠가 안 섭니다(full · 상담자료 · 재무설계 계산기와 같음) */
    /* old — 판 X878 <b>전부터</b> 숨은 넷. 사장님 말씀 「TFA 업무관리에서 메뉴 지우기」 로 뺀 것이라 묶음에 다시 안 세웁니다 (찾기 · 주소로 엽니다) */
    /* 🏅 판 X989 — 🏅 시상식 PPT 가 팀 운영(축하 · 기록)에 하나 늘어 8 → 9 */
    /* 🏆 판 X1095 — 축하 배너 · 시상식 PPT 가 🏆 회사 시상 한 칸으로 합쳐져 9 → 8. 옛 둘은 찾기 · 옛 주소로만 엽니다(old) — 열면 같은 판입니다 */
    { host: 'org_hub', group: '조직 관리', n: 8, keep: ['crm'], full: ['educal'], old: ['teamhub', 'daily', 'branch_coach', 'hq', 'banner3w', 'awards_ppt'], side: ['org', 'attend'],
      find: [['조직도', 'org'], ['채용', 'recruit'], ['출근', 'attend'], ['회사 시상', 'award_hub'], ['축하 배너', 'banner3w'], ['시상식 PPT', 'awards_ppt'], ['대표 브리핑', 'report'], ['팀 운영', 'org_hub']] },
    /* 📮 판 X880 — 증권 전달 · 자동차사고는 온 화면으로 열려 띠가 안 섭니다(full). old — 판 X880 전부터 숨은 셋: 🔎 찾아보기로 간 둘 · 🩺 고지체크 안으로 간 보험금 찾아줌 */
    { host: 'cc_hub', group: '계약·청구', n: 7, full: ['pdel', 'car_fault'], old: ['ref_surgery', 'ref_hira', 'ref_hidden'], side: ['contracts', 'claims'],
      find: [['증권 전달', 'pdel'], ['배서', 'endorse'], ['실비', 'med_silbi'], ['건강검진', 'med_checkup'], ['자동차', 'car_fault'], ['계약 · 청구', 'cc_hub']] },
    /* ⚙️ 판 X882 — 매일 여는 나 · 내 캘린더는 그대로 섭니다(keep). old — 판 X882 전부터 숨어 맨 위 단추로 서는 「내 폰에 설치」 */
    { host: 'sys_hub', group: '시스템', n: 5, keep: ['me', 'notice', 'mycal'], old: ['phone_app'], side: ['health', 'terms'],
      find: [['요금제', 'pricing'], ['약관', 'terms'], ['시스템 점검', 'health'], ['설정 · 안내', 'sys_hub']] },
    /* 🗂 📇 판 X883 — 매일 여는 홈 · 내 할 일 · 고객 명단은 그대로 섭니다(keep). old — 판 X883 전부터 숨은 「윤시현의 두뇌」(자비스로 흡수 · 판 X372) */
    /* 고지체크(med_disclosure)는 메인 메뉴로 두라는 말씀(2026-11-26)이 있어 keep 이었다가, 판 X981 에 사장님이 바꾸셔서
       (2026-12-16 「하루 시작 더 줄이기」) 이 판에 묶습니다 — 고객 창 PC 단계 도구에서도 열립니다(check-alrilclaim) */
    /* 🤖 판 X1076 — AI 비서 · 음성 비서는 🤖 물어보기(cs_ai) 한 곳으로 옮겼습니다(moved · check-csgroup 이 그쪽을 봅니다) — 여기 셋 */
    { host: 'day_hub', group: '하루 시작', n: 3, keep: ['home', 'c600', 'mytodo'], old: ['brain'], moved: { assistant: 'cs_ai', voiceasst: 'cs_ai' }, side: ['myperf', 'airep'],
      find: [['업적', 'myperf'], ['알릴의무', 'med_disclosure'], ['하루 도구', 'day_hub']] },
    { host: 'cust_hub', group: '내 고객', n: 3, keep: ['clients'], side: ['keep4', 'rjnews'],
      find: [['4년 유지관리', 'keep4'], ['거절 고객', 'rjnews'], ['팩트파인딩', 'fact_find'], ['고객 관리', 'cust_hub']] },
    /* 🛡 판 X887 — 전&후 만들기는 온 화면(app/ba.html)으로 열려 띠가 안 섭니다(full). old — 판 X787 · X553 에 전&후 만들기 안으로 들어가 숨은 일곱 */
    /* 🧩 판 X967 — 상품 추천 · 가족 한 장(reco)도 상품전략기 틀로 열리는 온 화면이라 띠가 안 섭니다(full) */
    /* 🛡 판 X1115 — 사장님 말씀 (2026-12-21) 「보장분석 전&후 비교자료를 보장분석 컨설팅 자료로 만들어주고, 도구에서 그거 외에는 다 안 보이게 해, 이 안에서도 충분해」.
       묶음에는 컨설팅 자료(frmake) 한 줄 — 🧩 보험추천 · 📊 제안서 비교 · 🧭 보험 해석은 컨설팅 자료 안 오른쪽 메뉴로 옮겨(old) 찾기 · 주소는 그대로(check-kkimg 가 그 단추를 잽니다) */
    { host: 'an_hub', group: '증권 분석', n: 1, full: ['frmake'], old: ['bojang', 'bapd', 'onecmp', 'ai_prop', 'katalk', 'treatpay', 'wallets', 'reco', 'compare', 'interpret'], side: [],
      find: [['제안서 비교', 'compare'], ['보험 해석', 'interpret'], ['보장분석 컨설팅', 'frmake'], ['컨설팅 자료', 'frmake'], ['증권 분석', 'an_hub']] },
  ];
  for (const H of HUBS) {
  /* ① 메뉴 */
  const mn = await page.evaluate(G => {
    const g = TABS.find(x => x.group === G); if (!g) return null;
    return { show: g.items.filter(i => !i.hide).map(i => i.id), all: g.items.map(i => ({ id: i.id, hide: !!i.hide })) };
  }, H.group);
  const wantShow = (H.keep || []).concat([H.host]).sort().join();
  ok(!!mn && mn.show.slice().sort().join() === wantShow, '① 메뉴 「' + H.group + '」 에 서는 칸 ' + (mn ? mn.show.length : 0) + '개 — ' + (mn ? mn.show.join(' · ') : '묶음이 없습니다') + ' (' + wantShow + ')');

  /* ② 묶인 것 */
  const mem = await page.evaluate(h => (typeof csgMembers === 'function') ? csgMembers(h) : [], H.host);
  const others = await page.evaluate(h => { const o = []; Object.keys(HUB_MAP).forEach(k => { if (k !== h && HUB_MAP[k].band) o.push(...csgMembers(k)); }); return o; }, H.host);
  const lost = mem.filter(id => { const r = mn && mn.all.find(i => i.id === id); return !r || !r.hide; });
  const dup = mem.filter(id => others.indexOf(id) >= 0);
  /* 숨긴 칸이 묶음에서 빠지면 메뉴에서도 판에서도 안 보입니다 — 숨긴 것은 <b>모두</b> 묶음에 들어야 하고 한 번씩만 섭니다 */
  /* 판 X1076 — moved: 다른 분류판으로 집을 옮긴 것. 그 집에 <b>실제로</b> 서 있어야 빠져나갑니다(안 그러면 고아로 웁니다) */
  const movedOk = await page.evaluate(M => { const o = {}; Object.keys(M || {}).forEach(id => { o[id] = csgMembers(M[id]).indexOf(id) >= 0; }); return o; }, H.moved || {});
  const orphan = (mn ? mn.all : []).filter(i => i.hide && mem.indexOf(i.id) < 0 && (H.old || []).indexOf(i.id) < 0 && !movedOk[i.id]).map(i => i.id);
  const twice = mem.filter((x, i) => mem.indexOf(x) !== i);
  ok(mem.length === H.n && orphan.length === 0 && twice.length === 0, '② ' + H.group + '에 묶인 화면 ' + mem.length + '개 (' + H.n + ') — ' + mem.join(' · ') +
    (orphan.length ? ' — 숨겼는데 묶음에 없는 것: ' + orphan.join(' · ') : '') + (twice.length ? ' — 두 번 선 것: ' + twice.join(' · ') : ''));
  ok(lost.length === 0 && dup.length === 0, '② ' + H.group + ' — 묶인 화면은 메뉴 표에 그대로 있고 목록에서만 숨깁니다 · 다른 묶음과 안 겹칩니다' + (lost.length ? ' — 숨지 않았거나 없는 것: ' + lost.join(' · ') : '') + (dup.length ? ' — 겹친 것: ' + dup.join(' · ') : ''));

  /* ③ 고르는 판 */
  await page.evaluate(h => go(h), H.host); await page.waitForTimeout(350);
  const hub = await page.evaluate(() => {
    const d = document.getElementById('dynPane');
    const rows = Array.from(d.querySelectorAll('.ct-board .ct-r')).map(b => (b.getAttribute('onclick') || '').replace(/^go\('|'\).*$/g, ''));
    return { at: currentTab(), rows, band: !!d.querySelector('.csg-band') };
  });
  ok(hub.at === H.host && mem.length > 0 && mem.every(id => hub.rows.indexOf(id) >= 0) && !hub.band, '③ ' + H.group + ' 고르는 판에 ' + hub.rows.length + '줄 · 다 섬 (' + hub.rows.join(' · ') + ') · 판에는 띠가 ' + (hub.band ? '섭니다 ✗' : '안 섭니다'));

  /* ④ 묶인 화면 모두 — 판에서 줄을 눌러 엽니다 */
  for (const id of mem) {
    const before = errs.length;
    if ((H.full || []).indexOf(id) >= 0) {   /* 온 화면으로 여는 것 — 판에서 눌러 열리기만 봅니다 */
      await page.evaluate(h => go(h), H.host); await page.waitForTimeout(200);
      await page.evaluate(id => { const b = Array.from(document.querySelectorAll('#dynPane .ct-r')).find(x => (x.getAttribute('onclick') || '').indexOf("'" + id + "'") >= 0); if (b) b.click(); }, id);
      await page.waitForTimeout(600);
      const fa = await page.evaluate(() => currentTab());
      ok(fa === id && errs.length === before, '④ ' + id + ' — 판에서 누르면 온 화면으로 열립니다 (' + fa + ')');
      await page.evaluate(() => { try { osFullMode(''); } catch (e) {} });
      continue;
    }
    await page.evaluate(h => go(h), H.host); await page.waitForTimeout(200);
    await page.evaluate(id => { const b = Array.from(document.querySelectorAll('#dynPane .ct-r')).find(x => (x.getAttribute('onclick') || '').indexOf("'" + id + "'") >= 0); if (b) b.click(); }, id);
    await page.waitForTimeout(450);
    const bd = await page.evaluate(() => {
      const d = document.getElementById('dynPane'), b = d.querySelector('.csg-band'), o = b && b.querySelector('.csg-t.on');
      return { at: currentTab(), host: b ? b.getAttribute('data-host') : '', first: !!b && d.firstElementChild === b, on: o ? o.getAttribute('data-tab') : '',
        n: b ? b.querySelectorAll('.csg-t').length : 0, onR: o ? Math.round(o.getBoundingClientRect().right) : 9999, vw: window.innerWidth,
        hmin: b ? Math.min(...Array.from(b.querySelectorAll('button')).map(x => x.getBoundingClientRect().height)) : 0,
        sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth };
    });
    ok(bd.at === id && bd.host === H.host && bd.first && bd.on === id && bd.n === mem.length && bd.onR <= bd.vw && bd.hmin >= 44 && bd.sw <= bd.cw + 2 && errs.length === before,
      '④ ' + id + ' — 맨 위 형제 띠 ' + bd.n + '칸 · 켜진 것 ' + bd.on + ' · 오른쪽 끝 ' + bd.onR + '/' + bd.vw + ' · 단추 ' + Math.round(bd.hmin) + 'px · 가로 ' + bd.sw + '/' + bd.cw);
  }

  /* ⑤ 옆 화면 · 묶음 단추 — 묶음에 띠 화면이 둘 이상일 때만 (판 X1115 — 🛡 보장분석은 한 줄이라 옆 화면이 없습니다) */
  if (H.side && H.side.length === 2) {
  await page.evaluate(id => go(id), H.side[0]); await page.waitForTimeout(350);
  await tap(page, '#dynPane .csg-band .csg-t[data-tab=' + H.side[1] + ']'); await page.waitForTimeout(350);
  const s5 = await page.evaluate(() => { const b = document.querySelector('#dynPane .csg-band'); return { at: currentTab(), on: b && b.querySelector('.csg-t.on') ? b.querySelector('.csg-t.on').getAttribute('data-tab') : '' }; });
  ok(s5.at === H.side[1] && s5.on === H.side[1], '⑤ ' + H.side[0] + ' 의 띠에서 ' + H.side[1] + ' 를 누르면 그 화면 · 띠가 따라 켜짐 (지금 ' + s5.at + ' · ' + s5.on + ')');
  await tap(page, '#dynPane .csg-band .csg-home'); await page.waitForTimeout(300);
  const s6 = await page.evaluate(() => ({ at: currentTab(), n: document.querySelectorAll('#dynPane .ct-board .ct-r').length }));
  ok(s6.at === H.host && s6.n >= H.n, '⑤ 띠의 묶음 단추 → ' + H.group + ' 고르는 판으로 (' + s6.at + ' · ' + s6.n + '줄)');
  }

  /* ⑥ 메뉴 찾기 — 서랍에 실제로 선 단추 */
  for (const [q, want] of H.find) {
    const ids = await page.evaluate(q => { navFind(q); const r = Array.from(document.querySelectorAll('#sidebar .tab-btn[data-tab]')).map(b => b.getAttribute('data-tab')); navFind(''); return r; }, q);
    ok(ids.indexOf(want) >= 0, '⑥ 메뉴 찾기 「' + q + '」 → ' + want + (ids.indexOf(want) >= 0 ? ' 이 섭니다' : ' 이 안 섭니다 (' + ids.join(' · ') + ')'));
  }
  }

  /* ⑦ 정책·상품 뉴스 — 주제 접기 */
  await page.evaluate(() => { bizNewsCat = 'all'; go('biz_news'); }); await page.waitForTimeout(600);
  const bn = await page.evaluate(() => {
    const d = document.getElementById('dynPane'), all = bizNewsAllTopics();
    const f = Array.from(d.querySelectorAll('details.bzn-fold'));
    return { H: d.scrollHeight, vh: window.innerHeight, topics: all.length, items: all.reduce((a, t) => a + (t.items || []).length, 0),
      folds: f.length, open: f.filter(x => x.open).length, dom: d.querySelectorAll('details.bzn-fold .biz-news-item').length,
      smin: f.length ? Math.min(...f.map(x => x.querySelector('summary').getBoundingClientRect().height)) : 0 };
  });
  ok(bn.folds === bn.topics && bn.topics > 0 && bn.open === 0, '⑦ 「전체」 — 주제 ' + bn.topics + '개가 모두 머리 한 줄로 접힘 (접는 칸 ' + bn.folds + ' · 펴진 것 ' + bn.open + ')');
  ok(bn.dom === bn.items, '⑦ 접어도 소식은 하나도 안 빠집니다 — 표 ' + bn.items + '건 · 화면 ' + bn.dom + '건');
  ok(bn.H < bn.vh * 8, '⑦ 폰 길이 ' + (bn.H / bn.vh).toFixed(1) + '화면 (8 아래 · 접기 전 18.3)');
  ok(bn.smin >= 44, '⑦ 주제 머리 가장 낮은 것 ' + Math.round(bn.smin) + 'px (44 이상)');
  await tap(page, '#dynPane details.bzn-fold summary'); await page.waitForTimeout(200);
  const o1 = await page.evaluate(() => { const f = document.querySelector('#dynPane details.bzn-fold'); const it = f.querySelector('.biz-news-item'); return { open: f.open, vis: !!it && it.getBoundingClientRect().height > 0 }; });
  ok(o1.open && o1.vis, '⑦ 머리를 누르면 펴지고 소식이 보입니다');
  await page.evaluate(() => { cuwFoldPrint(true); });
  const pr = await page.evaluate(() => { const f = Array.from(document.querySelectorAll('#dynPane details.bzn-fold')); return f.filter(x => x.open).length + '/' + f.length; });
  await page.evaluate(() => { cuwFoldPrint(false); });
  const pr2 = await page.evaluate(() => Array.from(document.querySelectorAll('#dynPane details.bzn-fold')).filter(x => x.open).length);
  ok(pr === bn.folds + '/' + bn.folds && pr2 === 1, '⑦ 인쇄 직전엔 다 펴지고(' + pr + ') 뒤엔 누른 하나만 남습니다(' + pr2 + ')');
  const cat = await page.evaluate(() => (BIZ_NEWS_CATS.find(c => c.id !== 'all' && bizNewsAllTopics().some(t => t.cat === c.id)) || {}).id);
  await page.evaluate(c => bizNewsSetCat(c), cat); await page.waitForTimeout(500);
  const oc = await page.evaluate(() => { const f = Array.from(document.querySelectorAll('#dynPane details.bzn-fold')); return { n: f.length, open: f.filter(x => x.open).length }; });
  ok(oc.n > 0 && oc.open === oc.n, '⑦ 갈래 칩(' + cat + ')을 고르면 그 주제들이 펴진 채로 섭니다 (' + oc.open + '/' + oc.n + ')');
  await page.evaluate(() => bizNewsSetCat('all'));

  /* ⑨ 🌱 성장 (판 X871) — 고르는 판은 로드맵의 「📚 전체 과목」(GR_SUBJ) · 띠는 같은 과목 형제 */
  const gw = await page.evaluate(() => {
    const g = TABS.find(x => x.group === '성장'), o = TABS.find(x => x.group === '조직 관리');
    const hid = g.items.filter(i => i.hide).map(i => i.id);
    const subj = (typeof GR_SUBJ !== 'undefined') ? GR_SUBJ : [];
    const inSubj = id => subj.some(S => (S.it || []).some(x => x[0] === id));
    return { show: g.items.filter(i => !i.hide).map(i => i.id), orgAll: o.items.map(i => i.id), host: ['emcenter', 'educal'].map(csgHostOf),
      orphan: hid.filter(id => id !== 'helpme' && !inSubj(id)) };   /* helpme 는 판 X871 전부터 숨어 「도와줘」 로 엽니다 */
  });
  ok(gw.show.length === 1 && gw.show[0] === 'sinip', '⑨ 메뉴 「성장」 에 서는 칸(판 X939 — 🎓 정착 4주 교과서) ' + gw.show.length + '개 — ' + gw.show.join(' · '));
  /* 판 X878 — 조직 관리도 묶었으니 「메뉴에 선다」 가 아니라 「조직 관리 묶음(팀 운영)으로 가는 길이 있다」 를 봅니다 */
  ok(gw.orgAll.indexOf('emcenter') >= 0 && gw.orgAll.indexOf('educal') >= 0 && gw.host.join() === 'org_hub,org_hub', '⑨ EM 운영센터 · 교육 캘린더는 「조직 관리」 의 팀 운영 묶음에 섭니다 (' + gw.host.join(' · ') + ')');
  ok(gw.orphan.length === 0, '⑨ 숨긴 성장 화면은 모두 로드맵 「전체 과목」 에 섭니다' + (gw.orphan.length ? ' — 빠진 것: ' + gw.orphan.join(' · ') : ''));
  /* 판 X1076 — 화법 한 권(talkbook)은 🗣 말하기로 집을 옮겼습니다 · 과목 띠는 DB 가이드북으로 잽니다.
     분류판에 집이 있는 화면은 과목 띠에 안 섭니다 — 섰다가 누르면 띠가 바뀌어 길을 잃습니다 */
  await page.evaluate(() => go('db_guide')); await page.waitForTimeout(450);
  const gb = await page.evaluate(() => {
    const d = document.getElementById('dynPane'), b = d.querySelector('.csg-band'), o = b && b.querySelector('.csg-t.on');
    const S = GR_SUBJ.find(x => (x.it || []).some(i => i[0] === 'db_guide'));
    const inHub = id => Object.keys(HUB_MAP).some(k => HUB_MAP[k].band && (HUB_MAP[k].g || []).some(g => (g.it || []).some(x => x.id === id)));
    const hid = TABS.find(x => x.group === '성장').items.filter(i => i.hide).map(i => i.id);
    const want = S.it.map(i => i[0]).filter(id => hid.indexOf(id) >= 0 && navItemOf(id) && !inHub(id));
    return { host: b ? b.getAttribute('data-host') : '', first: !!b && d.firstElementChild === b, on: o ? o.getAttribute('data-tab') : '',
      sib: b ? Array.from(b.querySelectorAll('.csg-t')).map(x => x.getAttribute('data-tab')) : [], want,
      onR: o ? Math.round(o.getBoundingClientRect().right) : 9999, vw: window.innerWidth };
  });
  ok(gb.host === 'sinip' && gb.first && gb.on === 'db_guide' && gb.sib.join() === gb.want.join() && gb.sib.indexOf('talkbook') < 0 && gb.onR <= gb.vw,
    '⑨ DB 가이드북 — 맨 위 띠가 같은 과목 형제 ' + gb.sib.length + '칸 (' + gb.sib.join(' · ') + ') · 켜진 것 ' + gb.on + ' · 오른쪽 끝 ' + gb.onR + '/' + gb.vw);
  await tap(page, '#dynPane .csg-band .csg-t[data-tab=rej_gym]'); await page.waitForTimeout(450);
  const g2 = await page.evaluate(() => currentTab());
  ok(g2 === 'rej_gym', '⑨ 띠에서 거절 근육 훈련을 누르면 그 화면 (' + g2 + ')');
  await tap(page, '#dynPane .csg-band .csg-home'); await page.waitForTimeout(500);
  const g3 = await page.evaluate(() => ({ at: currentTab(), tab: GR.tab, all: !!document.querySelector('#dynPane details.gr-all[open]'), open: Array.from(document.querySelectorAll('#dynPane .gr-subj.on')).map(x => x.textContent.replace(/\s+/g, ' ').slice(0, 30)),
    rows: Array.from(document.querySelectorAll('#dynPane .gr-subj.on .gr-sb')).map(x => (x.getAttribute('onclick') || '').replace(/^grOpen\('go','|'\).*$/g, '')) }));
  ok(g3.at === 'sinip' && g3.all && g3.open.length === 1 && g3.rows.indexOf('rej_gym') >= 0,
    '⑨ 띠의 🎓 단추 → 교과서 맨 아래 「전체 과목」 이 열리고 그 과목이 펴진 채 (' + g3.at + ' · ' + g3.tab + ' · ' + g3.open.join(' / ') + ')');

  /* ⑩ 🧭 법인 · 📈 투자 (판 X879) — 분류판을 따로 안 만들고 화면에 원래 있던 탭 줄을 묶음으로 씁니다 (5번) */
  for (const T of [{ group: '법인 컨설팅', entry: 'biz_diag', find: [['정책자금', 'biz_fund'], ['퇴직금', 'biz_retire']] },
                   { group: '투자·경제', entry: 'inv_econ', find: [['주식관리', 'inv_stock'], ['펀드관리', 'inv_fund']] }]) {
    const tm = await page.evaluate(G => { const g = TABS.find(x => x.group === G); return g ? { show: g.items.filter(i => !i.hide).map(i => i.id), hid: g.items.filter(i => i.hide).map(i => i.id) } : null; }, T.group);
    ok(!!tm && tm.show.join() === T.entry, '⑩ 메뉴 「' + T.group + '」 에 서는 칸 ' + (tm ? tm.show.length : 0) + '개 — ' + (tm ? tm.show.join(' · ') : '갈래가 없습니다'));
    await page.evaluate(id => go(id), T.entry); await page.waitForTimeout(700);
    const tb = await page.evaluate(() => { const b = document.querySelector('#dynPane .biz-tabs');
      return b ? { ids: Array.from(b.querySelectorAll('button')).map(x => (x.getAttribute('onclick') || '').replace(/^go\('|'\).*$/g, '')), top: Math.round(b.getBoundingClientRect().top), vh: window.innerHeight,
        hmin: Math.min(...Array.from(b.querySelectorAll('button')).map(x => x.getBoundingClientRect().height)) } : null; });
    const miss = tm ? tm.hid.filter(id => !tb || tb.ids.indexOf(id) < 0) : ['?'];
    ok(!!tb && miss.length === 0 && tb.top < tb.vh, '⑩ ' + T.entry + ' 첫 화면 안에 탭 줄 — 숨긴 ' + (tm ? tm.hid.length : 0) + '칸이 다 섭니다' + (miss.length ? ' — 빠진 것: ' + miss.join(' · ') : '') + (tb ? ' (위에서 ' + tb.top + 'px)' : ' (탭 줄 없음)'));
    for (const id of (tm ? tm.hid : [])) {
      await page.evaluate(id => go(id), T.entry); await page.waitForTimeout(400);
      await tap(page, "#dynPane .biz-tabs button[onclick*=\"'" + id + "'\"]"); await page.waitForTimeout(500);
      const at = await page.evaluate(() => { const o = document.querySelector('#dynPane .biz-tabs button.on'); return currentTab() + '|' + (o ? (o.getAttribute('onclick') || '').replace(/^go\('|'\).*$/g, '') : ''); });
      ok(at === id + '|' + id, '⑩ 탭 줄에서 ' + id + ' 를 누르면 그 화면 · 탭이 따라 켜짐 (' + at + ')');
    }
    for (const [q, want] of T.find) {
      const ids = await page.evaluate(q => { navFind(q); const r = Array.from(document.querySelectorAll('#sidebar .tab-btn[data-tab]')).map(b => b.getAttribute('data-tab')); navFind(''); return r; }, q);
      ok(ids.indexOf(want) >= 0, '⑩ 메뉴 찾기 「' + q + '」 → ' + want + (ids.indexOf(want) >= 0 ? ' 이 섭니다' : ' 이 안 섭니다 (' + ids.join(' · ') + ')'));
    }
  }

  /* ⑪ 판 X882 — 대표만 여는 문(출발 점검 · 설정)은 대표가 아니면 판에도 띠에도 줄이 안 섭니다.
     섰으면 눌러도 「대표만」 토스트뿐인 죽은 줄입니다. 대표에게는 섭니다. */
  const gate = await page.evaluate(async () => {
    const keep = OS.profile, out = {};
    const look = async () => { go('sys_hub'); await new Promise(r => setTimeout(r, 300));
      const hub = Array.from(document.querySelectorAll('#dynPane .ct-r')).map(b => (b.getAttribute('onclick') || '').replace(/^go\('|'\).*$/g, ''));
      go('health'); await new Promise(r => setTimeout(r, 300));
      const band = Array.from(document.querySelectorAll('#dynPane .csg-band .csg-t')).map(b => b.getAttribute('data-tab'));
      return { hub, band }; };
    OS.profile = { id: 'chk', name: '점검', role: 'member', plan: 'pro', tier: 'pro' }; out.m = await look();
    OS.profile = keep; out.o = await look();
    return out;
  });
  const dead = gate.m.hub.concat(gate.m.band).filter(id => id === 'ready' || id === 'settings');
  ok(gate.m.hub.length >= 3 && dead.length === 0, '⑪ 대표가 아니면 ⚙️ 판 · 띠에 출발 점검 · 설정 줄이 없습니다 (판 ' + gate.m.hub.join(' · ') + ' / 띠 ' + gate.m.band.join(' · ') + ')');
  ok(gate.o.hub.indexOf('ready') >= 0 && gate.o.hub.indexOf('settings') >= 0 && gate.o.band.indexOf('ready') >= 0, '⑪ 대표에게는 판 · 띠에 출발 점검 · 설정이 섭니다 (판 ' + gate.o.hub.join(' · ') + ')');

  ok(errs.length === base, '⑧ 조용합니다' + (errs.length > base ? ' — ' + errs.slice(base, base + 2).join(' / ') : ''));
  await browser.close(); server.close();
  console.log('\n' + (fail ? '✗ ' + fail + '가지 빨간불' : '콘텐츠 · 광고 · 성장 · 조직 · 법인 · 투자 · 계약·청구 · 시스템 · 하루 시작 · 내 고객 묶음 점검 통과 — 메뉴 한 칸씩 · 묶인 화면 그대로 · 띠로 옆 화면까지 · 뉴스 주제 접기'));
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
