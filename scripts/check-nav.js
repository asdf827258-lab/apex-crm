/* 메뉴 — 하루 동선대로 묶고, <b>기본은 펴져 있다.</b>

   화면이 예순 개가 넘어서 예전에는 카테고리로 묶어 <b>평소엔 접어</b> 뒀다.
   그런데 접힌 칸은 <b>없어진 것처럼</b> 보인다 — 「메뉴가 안 보인다」 는 말이
   여기서 나왔다. 접혀 있는 줄 모르면 아무리 찾아도 못 찾는다.
   그래서 접기를 <b>통째로</b> 걷어냈다.

   ── <b>2026-09-20 에 사장님이 되돌리라 하셨다.</b> ───────────────────
   「메인 메뉴 카테고리도 숨길수 있도록하고 다 펼쳐져있어서 어지러워」.
   폰에서 재 보니 서랍이 <b>4,125px</b>, 화면 다섯 개였다 — 열네 묶음이 전부
   펴져 있어서다. 그래서 <b>접기가 돌아왔다.</b> 다만 <b>기본은 그대로 펴짐</b>
   이고, 접는 것은 누르셨을 때만이다. 지난번에 깨졌던 자리(「접힌 것이
   없어진 것으로 보인다」)는 <b>check-navgrp</b> 가 따로 지킨다 — 접힌 줄에도
   칸 수가 남는가 · 「접어 둔 묶음 n개 · 다 펴기」 가 서는가 · 찾을 때는 다
   펴지는가. <b>여기서 그것을 또 재지 않는다</b> — 같은 것을 두 곳에서 재면
   한쪽만 늙는다 (CLAUDE.md 5번).

   메뉴를 건드리는 것은 위험하다. 잘못하면 화면이 아예 안 보이거나 —
   더 나쁘게는 — 요금제 문이 조용히 따라 움직인다. 그래서 여기서 직접
   눌러 보고 확인한다.

     · 칸이 다 나오는가, 메뉴가 한 개도 안 빠졌는가
     · 메뉴마다 원래 구분(ak)을 달고 다니는가 — 이게 없으면 유료 문이 움직인다
     · <b>처음 열면 모든 칸이 펴져 있는가</b> — 안 보이는 메뉴 단추가 하나도 없는가
     · <b>예전</b> 접기 함수가 되살아나지 않았는가 — 지금은 navGrp* 하나뿐이다.
       둘이 같이 있으면 <b>쌍둥이</b>가 돈다 (5번)
     · 칸 이름이 <b>눌러도 되는 것처럼</b> 보이는가 — 이제는 정말 눌리므로
     · 위에서 아래로 색이 한 줄기로 옅어지는가, 글씨가 배경에 안 묻는가
     · 다른 데서 건너뛴 화면도 메뉴에서 바로 보이는가
     · 좁은 화면에서 이름이 안 잘리고 옆으로 안 밀리는가                 */
const { chromium } = require('playwright');
const http = require('http'); const fs = require('fs'); const path = require('path');
const ROOT = process.cwd(), PORT = 8829;
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css' };

const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}).listen(PORT);

const STUB = `
window.supabase={createClient:function(){
 var mk=function(){var a={
   select:function(){return a},eq:function(){return a},gte:function(){return a},lte:function(){return a},
   is:function(){return a},neq:function(){return a},in:function(){return a},not:function(){return a},
   order:function(){return a},limit:function(){return a},single:function(){return a},range:function(){return a},
   insert:function(){return a},update:function(){return a},upsert:function(){return a},
   then:function(res){return Promise.resolve({data:[],error:null}).then(res)}};
  a['delete']=function(){return a};return a};
 return {from:mk,rpc:function(){return Promise.resolve({data:null,error:null})},
  storage:{from:function(){return {upload:function(){return Promise.resolve({data:null,error:null})},
    getPublicUrl:function(){return {data:{publicUrl:''}}}}}},
  auth:{
   getSession:function(){return Promise.resolve({data:{session:{user:{id:'nav',email:'nav@test'}}}})},
   getUser:function(){return Promise.resolve({data:{user:{id:'nav'}}})},
   onAuthStateChange:function(){return {data:{subscription:{unsubscribe:function(){}}}}},
   signOut:function(){return Promise.resolve({})}}};}};
`;

/* overflow:hidden 으로 잘린 것은 자기 키를 그대로 말한다.
   그래서 "눈에 보이는 만큼" 은 감싼 칸과 겹치는 높이로 잰다. */
/* 눈에 실제로 보이는 높이.
   예전에는 「바로 위 부모」 와 견줬다. 메뉴 한 줄이 별표를 달면서
   .nav-row 로 한 겹 깊어지자, 바로 위 부모는 잘라 내는 쪽이 아니게 됐고
   접혀 있어도 「보인다」 고 답했다. 잘라 내는 조상(overflow)을 찾아 견준다. */
const VIS_H = `(function(b){
  var box=b.parentElement, n=b.parentElement;
  while(n && n!==document.body){
    var ov=getComputedStyle(n).overflow;
    if(ov==='hidden'||ov==='auto'||ov==='scroll'){box=n;break;}
    n=n.parentElement;
  }
  var bb=box.getBoundingClientRect(), r=b.getBoundingClientRect();
  return Math.max(0, Math.min(r.bottom,bb.bottom)-Math.max(r.top,bb.top));
})`;

let pass = 0, fail = 0;
function ok(m) { pass++; console.log('  ✓ ' + m); }
function no(m) { fail++; console.log('  ✗ ' + m); }
function is(cond, m) { cond ? ok(m) : no(m); }

async function boot(page) {
  await page.goto('http://127.0.0.1:' + PORT + '/app/index.html#home', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(2200);
  await page.evaluate(() => {
    document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide').forEach(x => x.remove());
    OS.profile = { id: 'nav', name: '점검', role: 'owner', plan: 'vip' };
    OS.session = { user: { id: 'nav', email: 'nav@test' } };
    window.toast = function () {};
    /* ⚠ 2026-09-24 · 서랍이 <b>간편으로 기본</b>이 됐습니다. 이 점검은
       <b>전체 메뉴</b>(열네 묶음)를 재는 자리라, 어느 쪽을 재는지
       <b>말해 두고</b> 잽니다. 재는 것을 줄인 것이 아닙니다 — 간편 쪽은
       check-navez 가 따로 잽니다. 안 적어 두면 기본값이 바뀔 때마다
       이 점검이 엉뚱하게 빨간불이 납니다 (8번). */
    if (typeof ezSet === 'function') ezSet(false);
    renderNav();
  });
  await page.waitForTimeout(200);
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.route('**://**', route => {
    const u = route.request().url();
    if (u.indexOf('127.0.0.1:' + PORT) >= 0) return route.continue();
    return route.fulfill({ status: 200, contentType: 'application/javascript', body: '' });
  });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push(e.message));
  await page.addInitScript(STUB);
  await boot(page);

  const booted = await page.evaluate(() => typeof renderNav === 'function' && typeof navMark === 'function');
  if (!booted) {
    console.log('✗ 앱이 뜨지 않았습니다.');
    errs.slice(0, 4).forEach(m => console.log('    ' + m));
    await browser.close(); srv.close(); process.exit(1);
  }

  /* ── 1) 칸이 다 나오는가 ── */
  console.log('\n[1] 카테고리가 다 나오는가');
  const groups = await page.evaluate(() => {
    var want = (typeof visibleTabs === 'function' ? visibleTabs() : TABS).filter(function (g) { return !g.hide; });
    var got = [].slice.call(document.querySelectorAll('#navHost .nav-group'));
    return {
      /* 눈에서 뺀(hide) 칸은 세지 않는다 — 일부러 안 보이게 한 것이다 */
      want: want.map(function (g) {
        return { name: g.group, n: g.items.filter(function (it) { return !it.hide; }).length };
      }),
      got: got.map(function (el) {
        var t = el.querySelector('.ngl-t'), n = el.querySelector('.ngl-n'), ic = el.querySelector('.ngl-ic');
        return {
          name: t ? t.textContent : '',
          badge: n ? n.textContent : '',
          /* ⚠ 2026-10-21 (판 X151) — <b>그림 표시가 선 그림이 됐습니다.</b>
             사장님 말씀 「남은 이모지도 바꿔」. 이 칸(.ngl-ic)은 이제 이모지
             글자가 아니라 <svg class="ico"> 를 담고 있어 textContent 가
             빈 글자입니다. <b>자를 무르게 한 것이 아니라</b>, 약속이
             「그림 표시가 붙는다」 이므로 <b>이모지든 선 그림이든</b>
             붙어 있는지를 봅니다 (8번). 무엇이었는지는 data-emo 에 남습니다. */
          icon: ic ? ((ic.textContent || '').trim() ||
                      (ic.querySelector('svg.ico')
                        ? ('선그림:' + (ic.getAttribute('data-emo') || '?')) : '')) : '',
          tint: el.style.getPropertyValue('--gc'),
          items: el.querySelectorAll('.tab-btn').length,
          collapsed: el.classList.contains('collapsed')   /* 이제는 늘 false 여야 한다 */
        };
      })
    };
  });
  is(groups.got.length === groups.want.length,
    '카테고리 ' + groups.got.length + '칸 (기대 ' + groups.want.length + '칸)');
  const nameOk = groups.want.every((w, i) => groups.got[i] && groups.got[i].name === w.name);
  is(nameOk, '칸 이름과 순서가 그대로다');
  if (!nameOk) console.log('    나온 것: ' + groups.got.map(g => g.name).join(' / '));
  is(groups.want.every((w, i) => groups.got[i] && groups.got[i].items === w.n),
    '칸마다 메뉴 개수가 맞는다');
  is(groups.got.every(g => g.badge && +g.badge > 0), '칸마다 개수 표시가 붙는다');
  is(groups.got.every(g => g.icon && g.icon !== '•'), '칸마다 그림 표시가 붙는다');

  /* 메뉴가 하나도 빠지지 않았는가 — 접는 과정에서 통째로 날아가는 것이 가장 무섭다.
     단, hide 를 단 칸은 <b>일부러</b> 눈에서 뺀 것이다. 그건 아래에서 따로 본다. */
  const lost = await page.evaluate(() => {
    var want = (typeof visibleTabs === 'function' ? visibleTabs() : TABS).filter(function (g) { return !g.hide; });
    var ids = {}, miss = [];
    [].slice.call(document.querySelectorAll('#navHost .tab-btn')).forEach(function (b) { ids[b.getAttribute('data-tab')] = 1; });
    want.forEach(function (g) {
      g.items.forEach(function (it) { if (!it.hide && !ids[it.id]) miss.push(g.group + '/' + it.id); });
    });
    return miss;
  });
  is(lost.length === 0, '눈에 보이기로 한 칸은 한 개도 안 빠졌다' + (lost.length ? ' — 빠진 것: ' + lost.slice(0, 6).join(', ') : ''));

  /* 눈에서 뺀 칸 — 지운 게 아니다. 찾기로 치면 나와야 한다.
     안 나오면 그건 숨긴 게 아니라 <b>없앤 것</b>이다. */
  const hid = await page.evaluate(() => {
    var all = (typeof visibleTabs === 'function' ? visibleTabs() : TABS).filter(function (g) { return !g.hide; });
    var want = [];
    all.forEach(function (g) { g.items.forEach(function (it) { if (it.hide) want.push(it); }); });
    NAV_Q = ''; renderNav();
    var shown = {};
    [].slice.call(document.querySelectorAll('#navHost .tab-btn')).forEach(function (b) { shown[b.getAttribute('data-tab')] = 1; });
    var stillSeen = want.filter(function (it) { return shown[it.id]; }).map(function (it) { return it.id; });
    var notFound = [];
    want.forEach(function (it) {
      NAV_Q = it.title; renderNav();
      /* 판 X854 — 옮겨 간 칸(TAB_MOVED)은 제 이름으로 치면 <b>옮겨 간 자리</b>가 섭니다(같은 것이 두 줄로 안 서게).
         그 자리가 서면 찾은 것입니다 — 지우지 않았습니다. 옮겨 간 곳은 앱의 tabMovedTo 한 곳에 묻습니다 */
      var to = (typeof tabMovedTo === 'function') ? tabMovedTo(it.id) : it.id;
      var ok = !!document.querySelector('#navHost .tab-btn[data-tab="' + to + '"]');
      if (!ok) notFound.push(it.id);
    });
    NAV_Q = ''; renderNav();
    return { n: want.length, stillSeen: stillSeen, notFound: notFound };
  });
  /* 여섯이었는데 AI 조직 라이브를 아예 지워 다섯이 됐다.
     숫자를 못 박기보다 「감춘 칸이 있고, 찾으면 나온다」 를 본다. */
  is(hid.n >= 5, '눈에서 뺀 칸이 ' + hid.n + '개 있다');
  is(hid.stillSeen.length === 0, '평소 목록에는 안 보인다' + (hid.stillSeen.length ? ' — 아직 보임: ' + hid.stillSeen.join(', ') : ''));
  is(hid.notFound.length === 0, '이름으로 찾으면 나온다 — 지운 게 아니다' + (hid.notFound.length ? ' — 못 찾음: ' + hid.notFound.join(', ') : ''));

  /* 메뉴를 다른 칸으로 옮길 때 열쇠를 안 달고 가면 요금제 문이 조용히 따라 움직인다.
     화면으로는 절대 안 보이는 사고라, 여기서 못을 박아 둔다.

     ⚠ 2026-09-28 · <b>열쇠는 ak 가 아니라 osItemKey(g,it) 입니다.</b>
       찾기 낱말(ak)과 등급 열쇠(tk)를 갈라 놓았습니다 — ak 는 「연금 노후
       은퇴…」 처럼 <b>찾으라고 늘리는 말</b>이고, 문을 여는 것은 tk 입니다.
       여기서 ak 를 읽으면, 찾기 낱말을 한 줄 늘릴 때마다 「설정 표에서
       빠졌다」 고 빨간불이 켜집니다 — 문은 멀쩡한데 말입니다 (8번).
       앱이 실제로 문을 열 때 쓰는 함수에 그대로 묻습니다 (5번).        */
  const gate = await page.evaluate(() => {
    var known = {}, noAk = [], badAk = [], mixed = [];
    /* 문 열쇠로 쓸 수 있는 이름 = 등급표·직급표에 등록돼 있거나 무료(기본) */
    TABS.forEach(function (g) {
      (g.items || []).forEach(function (it) {
        /* <b>자기 열쇠</b>를 들고 있어야 한다 — 칸에서 물려받으면 옮길 때 딸려 간다 */
        if (!it.tk && !it.ak) { noAk.push(it.id); return; }
        var key = osItemKey(g, it);
        if (!known[key]) known[key] = [];
        known[key].push(it.id);
      });
    });
    /* 같은 열쇠를 단 것들은 등급 판정이 반드시 같아야 한다 */
    var k;
    for (k in known) {
      if (!known.hasOwnProperty(k)) continue;
      var t = null, i;
      for (i = 0; i < known[k].length; i++) {
        var cur = osNeedTierFor(known[k][i]);
        if (t === null) t = cur; else if (t !== cur) { mixed.push(k); break; }
      }
    }
    /* 설정 표가 그 열쇠들을 하나도 안 빠뜨리고 세우는가 */
    var rows = osAccessKeys().map(function (r) { return r.key; });
    for (k in known) if (known.hasOwnProperty(k) && rows.indexOf(k) < 0) badAk.push(k);
    return { noAk: noAk, badAk: badAk, mixed: mixed, keys: rows.length,
      items: rows.length ? Object.keys(known).length : 0 };
  });
  is(gate.noAk.length === 0,
    '메뉴마다 <b>자기 열쇠</b>(tk 또는 ak)가 붙어 있다' + (gate.noAk.length ? ' — 없는 것: ' + gate.noAk.slice(0, 6).join(', ') : ''));
  is(gate.mixed.length === 0,
    '같은 구분끼리는 등급 판정이 같다' + (gate.mixed.length ? ' — 어긋남: ' + gate.mixed.join(', ') : ''));
  is(gate.badAk.length === 0,
    '설정 표가 구분을 하나도 안 빠뜨린다 (' + gate.keys + '개)' + (gate.badAk.length ? ' — 빠짐: ' + gate.badAk.join(', ') : ''));

  /* ── 2) 색 ── */
  /* ⚠ 2026-09-27 — <b>이 자를 뒤집었습니다.</b> 여기는 「위에서 아래로 한
     줄기로 흐르는가」, 곧 <b>묶음마다 색이 다른가</b> 를 재고 있었습니다.
     묶음을 접어도 「한 줄기」 가 보이라고 navRamp 이 보라→금빛 이음새를
     만들던 것입니다.
     사장님 말씀 「1번으로 해줘 <b>목각처럼 색 싹 빼</b>」 로 그 결이
     없어졌습니다 — 목각 서랍에는 갈래색이 아예 없습니다.
     ★ <b>자를 지우지 않고 뒤집습니다</b> — 이제 「색이 <b>없는가</b>」 를
       재고, 색이 다시 생기면 빨간불입니다. 지워 버리면 누가 색을 도로
       넣어도 아무도 모릅니다 (8번).
     ★ 아래 <b>글씨 크기·굵기·명암비·개수 딱지</b> 는 그대로 둡니다 —
       색과 상관없이 지켜야 하는 것들입니다.                            */
  console.log('\n[2] 목각처럼 <b>갈래색이 없는가</b>');
  const tints = groups.got.map(g => (g.tint || '').trim()).filter(Boolean);
  is(tints.length === groups.got.length, '칸마다 --gc 가 들어 있다 (navRamp 이 아직 부릅니다)');
  is(new Set(tints).size === 1,
    '★ ' + groups.got.length + '칸이 <b>다 같은 값</b>이다 — 갈래색이 없다 (' +
    new Set(tints).size + '가지)');

  const paint = await page.evaluate(() => {
    var out = [], els = [].slice.call(document.querySelectorAll('#navHost .nav-group-label'));
    els.forEach(function (el) {
      var s = getComputedStyle(el);
      out.push({ bg: s.backgroundColor, fg: s.color, size: parseFloat(s.fontSize), w: s.fontWeight });
    });
    return out;
  });
  is(paint.length > 0 && paint.every(p => p.size >= 13),
    '카테고리 글씨가 커졌다 (' + (paint[0] ? paint[0].size : 0) + 'px)');
  is(paint.every(p => +p.w >= 700), '카테고리 글씨가 굵다');
  is(new Set(paint.map(p => p.bg)).size === 1,
    '★ 배경이 <b>칸마다 같다</b> (' + new Set(paint.map(p => p.bg)).size + '가지)');
  is(new Set(paint.map(p => p.fg)).size === 1,
    '★ 글씨색이 <b>한 가지</b>다 (' + new Set(paint.map(p => p.fg)).size + '가지)');
  /* 목각 서랍의 묶음에는 <b>바탕이 없습니다</b> — 칠해져 있으면 안 됩니다.
     ★ 글자로 견주면 안 됩니다 — rgba(26, 86, 219, 0) 도 <b>투명</b>인데
       'rgba(0, 0, 0, 0)' 과 글자가 달라 헛것을 잡습니다. <b>투명도를</b> 봅니다. */
  const alpha = v => { const m = (v || '').match(/[\d.]+/g) || []; return m.length > 3 ? +m[3] : (m.length ? 1 : 0); };
  is(paint.every(p => alpha(p.bg) < 0.02),
    '★ 묶음 바탕이 <b>안 칠해져 있다</b> — 목각처럼 (가장 짙은 것 ' +
    Math.max.apply(null, paint.map(p => alpha(p.bg))).toFixed(2) + ')');

  /* 색을 입히다 글씨가 배경에 묻으면 가독성을 올린 것이 아니라 내린 것이다.
     눈으로는 알기 어려우니 명암비를 직접 재서 못을 박아 둔다 (WCAG AA 4.5). */
  const contrast = await page.evaluate(() => {
    function px(v) { var m = (v || '').match(/[\d.]+/g) || []; return [+m[0] || 0, +m[1] || 0, +m[2] || 0, m.length > 3 ? +m[3] : 1]; }
    function over(f, b) { var a = f[3]; return [f[0] * a + b[0] * (1 - a), f[1] * a + b[1] * (1 - a), f[2] * a + b[2] * (1 - a), 1]; }
    function lum(c) { var r = [0, 1, 2].map(function (i) { var v = c[i] / 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); });
      return .2126 * r[0] + .7152 * r[1] + .0722 * r[2]; }
    function ratio(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }
    var page = px(getComputedStyle(document.querySelector('.sidebar')).backgroundColor);
    var worstT = 99, worstB = 99, worstName = '', tints = [], tintOk = 0;
    [].slice.call(document.querySelectorAll('#navHost .nav-group')).forEach(function (g) {
      var lab = g.querySelector('.nav-group-label'), s = getComputedStyle(lab);
      var bg = over(px(s.backgroundColor), page), fg = over(px(s.color), bg);
      var t = ratio(fg, bg);
      if (t < worstT) { worstT = t; worstName = (g.querySelector('.ngl-t') || {}).textContent; }
      var chip = g.querySelector('.ngl-n');
      if (chip) { var cs = getComputedStyle(chip), cbg = over(px(cs.backgroundColor), bg);
        worstB = Math.min(worstB, ratio(over(px(cs.color), cbg), cbg)); }
      tints.push(ratio(bg, page));
      /* ⚠ 2026-09-26 · 밝은 서랍. 색 차이 하나로만 보면 <b>어두운 서랍의
         자</b>입니다 — 검은 바탕에서는 작은 차이도 비율이 크고, 흰 바탕에서는
         같은 차이가 작게 나옵니다. 목업의 카드가 그렇듯 <b>테두리로도</b>
         구분되므로, 둘 중 하나면 구분된 것으로 봅니다.                   */
      var gs = getComputedStyle(g), bw = parseFloat(gs.borderTopWidth) || 0;
      var bc = px(gs.borderTopColor);
      if (bw >= 1 && bc[3] > 0 && ratio(over(bc, page), page) >= 1.08) tintOk++;
    });
    /* 「아래에서 위로 갈수록 진해진다」 — 눈이 아니라 숫자로 확인한다.
       이제 칸은 다 같은 상태(늘 펴짐)라 전부 견줄 수 있다. */
    /* ⚠ 2026-09-26 · 예전에는 <b>바탕 밝기(lum)</b>로 쟀습니다. 그것은
       어두운 서랍을 전제한 자라, 서랍이 밝아지면 <b>거꾸로</b> 읽힙니다
       (흰 바탕 위 옅은 색은 아래로 갈수록 밝기가 커집니다).
       ★ 그런데 「한 줄기로 흐른다」 를 실제로 보여 주는 것은 바탕이 아니라
         <b>왼쪽 색 띠</b>입니다 — navRamp 의 --gb 가 .94 에서 .32 로
         내려갑니다. 바탕이 밝든 어둡든 <b>바탕에서 얼마나 멀어졌나</b>로
         재면 같은 뜻이 됩니다. 자를 지운 것이 아니라 옮긴 것입니다.     */
    var depth = [];
    [].slice.call(document.querySelectorAll('#navHost .nav-group')).forEach(function (g) {
      var bl = px(getComputedStyle(g.querySelector('.nav-group-label')).borderLeftColor);
      depth.push(ratio(over(bl, page), page));
    });
    var back = 0, i;
    for (i = 1; i < depth.length; i++) if (depth[i] > depth[i - 1] + 0.002) back++;
    var wid = 0;
    [].slice.call(document.querySelectorAll('#navHost .nav-group-label')).forEach(function (l) {
      wid = Math.max(wid, parseFloat(getComputedStyle(l).borderLeftWidth) || 0);
    });
    return { wid: wid, t: +worstT.toFixed(2), badge: +worstB.toFixed(2), name: worstName,
      tintMin: +Math.min.apply(null, tints).toFixed(3), tintOk: tintOk, n: tints.length,
      back: back, span: depth.length ? +(depth[0] / depth[depth.length - 1]).toFixed(2) : 0,
      steps: depth.length };
  });
  is(contrast.t >= 4.5, '가장 흐린 칸도 글씨가 읽힌다 — 「' + contrast.name + '」 명암비 ' + contrast.t + ' (4.5 이상)');
  is(contrast.badge >= 3, '개수 표시도 읽힌다 (명암비 ' + contrast.badge + ')');
  is(contrast.tintMin >= 1.15 || contrast.tintOk === contrast.n,
    '칸이 사이드바와 구분된다 — 색 차이 ' + contrast.tintMin +
    ' · 테두리로 구분된 칸 ' + contrast.tintOk + '/' + contrast.n);
  /* ⚠ 이 둘도 <b>뒤집었습니다.</b> 왼쪽 색 띠가 위에서 아래로 옅어지는지를
     재던 자입니다 — 띠 자체가 없어졌으므로 이제 <b>띠가 없는지</b> 를 봅니다.
     띠가 다시 생기면 span 이 1 을 넘어 빨간불이 켜집니다 (8번).        */
  is(contrast.span <= 1.01,
    '★ 왼쪽 색 띠가 <b>없다</b> — 맨 위·맨 아래 차이 ' + contrast.span + '배 (목각에는 띠가 없습니다)');
  is(contrast.wid === 0,
    '★ 띠가 <b>자리도 안 차지한다</b> — 굵기 ' + contrast.wid + 'px');

  /* ── 3) 왼쪽 메뉴는 <b>늘 펴져 있다</b> ────────────────────────────
     예전에는 칸 이름을 눌러 접었다 폈다 했다. 그런데 접힌 칸은 <b>없어진
     것처럼</b> 보인다 — 「메뉴가 안 보인다」 는 말이 여기서 나왔다.
     지금은 접을 수 있지만 <b>기본은 펴짐</b>이다. 여기서 재는 것은 <b>결과</b>다:
     「처음 열었을 때, 메뉴 단추가 눈에 보이는가」. 어떻게 만들든 이
     질문에 답하면 된다 (CLAUDE.md 8번). 접어 둔 뒤의 일은 check-navgrp 가 본다. */
  console.log('\n[3] 처음 열면 왼쪽 메뉴가 <b>다 펴져</b> 있다');
  const alwaysOpen = await page.evaluate(new Function(`
    var visH=${VIS_H};
    var els = [].slice.call(document.querySelectorAll('#navHost .nav-group'));
    var shortest = 1e9, shortName = '', hidden = 0;
    els.forEach(function (g) {
      var box = g.querySelector('.nav-group-items');
      var h = box ? box.getBoundingClientRect().height : -1;
      if (h < shortest) { shortest = h; shortName = (g.querySelector('.ngl-t') || {}).textContent || ''; }
      [].slice.call(g.querySelectorAll('.tab-btn')).forEach(function (b) { if (visH(b) <= 0) hidden++; });
    });
    return { n: els.length, shortest: Math.round(shortest), shortName: shortName, hidden: hidden,
      seen: [].slice.call(document.querySelectorAll('#navHost .nav-group-items .tab-btn'))
              .filter(function (b) { return visH(b) > 0; }).length,
      all: document.querySelectorAll('#navHost .nav-group-items .tab-btn').length,
      /* 접는 장치가 <b>코드에도</b> 안 남아 있어야 한다 — 죽은 판이 돌면 안 된다 (5번) */
      hasToggle: typeof window.navToggle === 'function',
      hasAllSet: typeof window.navAllSet === 'function',
      hasReveal: typeof window.navReveal === 'function',
      /* <b>지금 쓰는 이름</b>으로 센다 — 안 쓰는 이름(.collapsed · .ngl-caret)을
         세면 늘 0 이 나와, 아무것도 안 재고도 통과한다 (8번). */
      shut: document.querySelectorAll('#navHost .nav-group.shut').length,
      ars: document.querySelectorAll('#navHost .ngl-ar').length,
      bar: document.querySelectorAll('#navHost .nav-grp-bar').length };
  `));
  is(alwaysOpen.shut === 0,
     '처음 열면 접힌 칸이 <b>하나도 없다</b> (' + alwaysOpen.shut + '/' + alwaysOpen.n + ')');
  is(alwaysOpen.shortest > 20,
     '가장 짧은 칸도 <b>속이 보인다</b> — 「' + alwaysOpen.shortName + '」 ' + alwaysOpen.shortest + 'px');
  is(alwaysOpen.hidden === 0,
     '눈에 안 보이는 메뉴 단추가 <b>없다</b>' + (alwaysOpen.hidden ? ' ← ' + alwaysOpen.hidden + '개' : ''));
  /* 판 X878 — 「60개 넘게」 로 박아 두었더니 메뉴를 묶어 줄일 때마다 헛울었습니다(8번 · 수를 박지 않는다).
     지킬 것은 「선 단추가 <b>전부</b> 보인다」 — 그리고 서랍이 비어 아무것도 안 재는 일만 막습니다 */
  is(alwaysOpen.all >= 20 && alwaysOpen.seen === alwaysOpen.all, '메뉴가 다 보인다 (' + alwaysOpen.seen + '/' + alwaysOpen.all + '개)');

  /* ── 4) 접는 장치는 <b>한 벌뿐</b>이다 ── */
  console.log('\n[4] 접는 장치는 <b>한 벌뿐</b>이다 (navGrp*)');
  is(alwaysOpen.ars === alwaysOpen.n,
     '묶음마다 접힘 화살표가 <b>하나씩</b> 있다 (' + alwaysOpen.ars + '/' + alwaysOpen.n + ')');
  is(alwaysOpen.bar === 1,
     '접기 안내줄은 <b>한 줄뿐</b>이다 (' + alwaysOpen.bar + '줄) — 둘이면 쌍둥이다 (5번)');
  const alive = [alwaysOpen.hasToggle && 'navToggle', alwaysOpen.hasAllSet && 'navAllSet',
                 alwaysOpen.hasReveal && 'navReveal'].filter(Boolean);
  is(alive.length === 0,
     '<b>예전</b> 접기 함수(navToggle · navAllSet · navReveal)는 <b>안 되살아났다</b>' +
     (alive.length ? ' ← 아직 있습니다: ' + alive.join(', ') : ''));
  /* 칸 이름은 이제 <b>누르면 접힌다</b> — 누를 수 있는 것처럼 <b>보여야</b> 한다.
     생김새만 이름표면 아무도 안 눌러 보셔서 「접기」 를 넣은 뜻이 없다. */
  const labelKind = await page.evaluate(() => {
    var L = [].slice.call(document.querySelectorAll('#navHost .nav-group-label'));
    return { n: L.length, btn: L.filter(function (e) { return e.tagName === 'BUTTON'; }).length,
             ptr: L.filter(function (e) { return getComputedStyle(e).cursor === 'pointer'; }).length };
  });
  is(labelKind.n > 0 && labelKind.btn === labelKind.n && labelKind.ptr === labelKind.n,
     '칸 이름은 <b>누를 수 있게</b> 보인다 — 단추 ' + labelKind.btn + '/' + labelKind.n +
     ' · 손가락 커서 ' + labelKind.ptr + '/' + labelKind.n);
  is(labelKind.n >= 10, '카테고리 이름은 다 보인다 (' + labelKind.n + '칸)');

  /* ── 5) 어느 화면으로 건너뛰어도 그 메뉴가 바로 보인다 ── */
  console.log('\n[5] 다른 데서 건너뛴 화면도 메뉴에서 바로 보인다');
  const jump = await page.evaluate(new Function(`
    var visH=${VIS_H};
    /* 판 X553 — AI 보장분석(bojang)은 전&후 만들기 안으로 들어가 목록에서 숨었다. 판 X887 — 제안서 비교도 「🛡 보장분석」 묶음으로 들어가 숨었다. 같은 칸의 그 묶음으로 잰다 */ go('an_hub');
    var b = document.querySelector('#navHost .tab-btn[data-tab="an_hub"]');
    var g = b ? b.parentElement : null;
    while (g && !(g.classList && g.classList.contains('nav-group'))) g = g.parentElement;
    return { marked: !!(b && b.classList.contains('on')), h: b ? visH(b) : 0,
             group: g ? ((g.querySelector('.ngl-t') || {}).textContent || '') : '' };
  `));
  await page.waitForTimeout(350);
  is(jump.marked === true, 'go(\'an_hub\') 하면 그 메뉴에 눌린 표시가 붙는다');
  is(jump.h > 10,
     '그 메뉴가 <b>그냥 눈에 보인다</b> — 「' + jump.group + '」 칸 안 (' + Math.round(jump.h) + 'px)');

  /* 눌린 표시는 하나뿐이어야 한다 */
  const onCount = await page.evaluate(() => document.querySelectorAll('#navHost .tab-btn.on').length);
  is(onCount === 1, '눌린 표시는 한 개뿐이다 (' + onCount + '개)');

  /* ── 6) 눌러서 화면이 실제로 바뀌는가 ── */
  console.log('\n[6] 눌러서 화면이 바뀌는가');
  const clicked = await page.evaluate(() => {
    var b = document.querySelector('#navHost .tab-btn[data-tab="clients"]');
    if (!b) return { ok: false, why: '메뉴를 못 찾음' };
    b.click();
    return { ok: true, tab: (typeof lastTab !== 'undefined') ? lastTab : '' };
  });
  await page.waitForTimeout(400);
  is(clicked.ok && clicked.tab === 'clients', '메뉴를 누르면 그 화면으로 간다 (' + clicked.tab + ')');

  /* ── 7) 좁은 화면 ── */
  console.log('\n[7] 좁은 화면');
  await page.setViewportSize({ width: 430, height: 900 });
  await page.waitForTimeout(300);
  const narrow = await page.evaluate(() => {
    var host = document.getElementById('navHost');
    var over = [].slice.call(document.querySelectorAll('#navHost .nav-group-label'))
      .filter(function (e) { return e.scrollWidth > e.clientWidth + 2; }).length;
    return { over: over, sw: host ? host.scrollWidth : 0, cw: host ? host.clientWidth : 0 };
  });
  is(narrow.over === 0, '좁은 화면에서도 카테고리 이름이 안 잘린다');
  is(narrow.sw <= narrow.cw + 2, '메뉴가 옆으로 안 밀린다 (' + narrow.sw + ' / ' + narrow.cw + ')');

  /* ── [8] 눌러도 없는 화면으로 보내는 단추가 없는가 ──────────────────
     메뉴를 24칸에서 12칸으로 줄일 때 화면 이름이 바뀌었는데, 다른 화면에서
     옛 이름으로 부르던 곳이 안 따라왔다. 성장판의 「더 자세히」 다섯 단추 중
     셋(ckteam·teamx·growth)이 눌러도 아무 일이 없었다. 소리 없이 죽는 종류라
     아무도 신고하지 않는다. 여기서 전부 대조한다. */
  console.log('\n[8] 눌러도 없는 화면으로 보내는 단추');
  const src = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
  const called = {};
  const reGo = /go\(\\?'([a-z_0-9]{2,24})\\?'\)/g;
  let mg;
  while ((mg = reGo.exec(src))) called[mg[1]] = (called[mg[1]] || 0) + 1;

  const known = await page.evaluate(() => {
    const s = new Set();
    (window.TABS || []).forEach(g => (g.items || []).forEach(i => s.add(i.id)));
    return [...s];
  });
  const K = new Set(known);
  const dead = Object.keys(called).filter(id => !K.has(id)).sort();

  is(known.length > 60, '메뉴에 등록된 화면을 읽었다 (' + known.length + '개)');
  is(Object.keys(called).length > 20,
    '앱 안에서 go() 로 부르는 화면을 모았다 (' + Object.keys(called).length + '종류)');
  is(dead.length === 0, dead.length === 0
    ? '모든 단추가 실제로 있는 화면으로 간다'
    : '없는 화면으로 보내는 단추가 있다 — ' + dead.map(d => d + '(×' + called[d] + ')').join(', '));

  /* ── [9] 접어 둔 화면을 정말 열 수 있는가 ──────────────────────────
     메뉴를 열두 칸으로 줄이면서 화면 넷을 숨김 그룹으로 넣고, 다른 화면 안에
     「칸」으로 접어 넣었다 — 내 코칭과 본인 점검란은 TFA 업무관리(AR_CAT) 안에,
     실행 체크판은 조직 관리에 그대로 있다.

     접는 것 자체는 맞다. 다만 접어 놓고 그 칸까지 지우면 화면이 통째로
     사라진다. go() 로 부르는 곳이 없어도 「칸」으로 살아 있으면 되므로,
     두 가지를 다 인정하고 하나라도 남아 있는지만 본다. */
  console.log('\n[9] 숨겨 둔 화면을 정말 열 수 있는가');
  const hidden = await page.evaluate(() => {
    const out = [];
    (window.TABS || []).forEach(g => {
      if (!g.hide) return;
      (g.items || []).forEach(i => out.push(i.id));
    });
    return out;
  });
  const folded = await page.evaluate(() => ({
    ar: (window.AR_CAT || []).map(c => c[0]),
    th: (window.TH_CAT || []).map(c => c[0])
  }));
  /* 숨은 화면 id → 어느 칸으로 접혔는가 */
  const FOLD = { mycoach: 'coach', academy: 'acad', growboard: null, ckboard: null, voice: null };
  const stranded = hidden.filter(id => {
    if (called[id]) return false;                       /* 어디선가 go() 로 연다 */
    const k = FOLD[id];
    if (k && (folded.ar.indexOf(k) >= 0 || folded.th.indexOf(k) >= 0)) return false;  /* 칸으로 산다 */
    return true;
  });

  is(hidden.length > 0, '숨김 그룹에 있는 화면을 읽었다 (' + hidden.join(', ') + ')');
  is(folded.ar.length > 0, 'TFA 업무관리가 칸 목록을 들고 있다 (' + folded.ar.length + '칸)');
  /* ── 2026-09-21 · <b>TFA 에서 빠지고 서랍으로 갔다</b> ──────────────
     사장님 말씀 「TFA 업무관리가 <b>간소화</b>할것 … 내 코칭 · 본인 점검란
     없애기」. TFA 왼쪽에서 뺐다.
     ⚠ 그때 이 점검이 <b>「열 길이 없어진 화면이 있다 — mycoach」</b> 로
       잡았다. 가려 둔 까닭이 「다른 화면 안에서 열린다」 였는데 그 다른
       화면이 바로 TFA 였기 때문이다. 그래서 가림을 풀어 ☰ 서랍에 세웠다.
     <b>없애기와 옮기기를 가른다</b> — TFA 에는 없고, 서랍에는 있어야 한다. */
  is(folded.ar.indexOf('coach') < 0 && folded.ar.indexOf('acad') < 0,
     'TFA 업무관리에서 <b>내 코칭·본인 점검란이 빠졌다</b> — 간소화');
  const drawer = await page.evaluate(() => {
    const out = [];
    try { (window.TABS || []).forEach(g => { if (g.hide) return;
      (g.items || []).forEach(it => out.push(it.id)); }); } catch (e) {}
    return out;
  });
  is(drawer.indexOf('mycoach') >= 0 && drawer.indexOf('academy') >= 0,
     '<b>지운 것이 아니다</b> — ☰ 서랍에 「내 코칭」·「APEX 본인 점검란」이 선다');
  is(stranded.length === 0, stranded.length === 0
    ? '숨은 화면이 전부 어딘가에서 열린다 — go() 로든, 칸으로든'
    : '열 길이 없어진 화면이 있다 — ' + stranded.join(', '));

  /* ══ <b>간편 버전</b> — 메뉴가 너무 많다 ═══════════════════════════
     사장님 말씀 — 「간편 버전도 만들어서 … 메뉴가 너무 많아서 효율적인
     방안을 찾고 개선해보자. <b>단 하나도 빼놓지 말고</b>, 정확히 하나씩
     분류해서 토스 어플처럼 쉽게」.

     여기서 재는 것 —
       · 화면 <b>전부</b>가 「쓰는 때」 로 분류돼 있다 (하나도 안 빠진다)
       · 간편으로 바꾸면 <b>정말로</b> 줄이 줄어든다
       · 세는 숫자와 <b>서는 줄 수</b>가 같다 (95 라 적고 83개 서면 안 된다)
       · <b>찾기는 언제나 전부</b>에서 — 간편이라고 못 찾으면 없어진 것이다
       · 「전체」 를 누르면 <b>다 돌아온다</b>                              */
  console.log('\n[10] <b>간편 버전</b> — 쓰는 때로 분류하고, 매일 여는 것만');
  const EZ = await page.evaluate(() => {
    const src = { };
    /* ★ 판 X341 — 간편에서 <b>서는 칸</b>은 「오늘 하루」 기둥(#navMain) + 「자주 여는 것」 입니다.
       기둥은 간편·전체 모두 서 있으므로, <b>간편일 때만</b> 기둥 칸을 같이 셉니다(같은 화면은 한 번). */
    const rows = () => { const ids = {};
      [].slice.call(document.querySelectorAll('#navBody .nav-group .nav-row .tab-btn[data-tab]')).forEach(b => ids[b.getAttribute('data-tab')] = 1);
      const n0 = document.querySelectorAll('#navBody .nav-group .nav-row').length;
      if (!ezOn()) return n0;
      [].slice.call(document.querySelectorAll('#navMain .t-nav[data-go]')).forEach(b => { const id = b.getAttribute('data-go'); if (navItemOf(id)) ids[id] = 1; });
      return Object.keys(ids).length; };
    const bar  = () => (document.querySelector('.nav-ez-n') || {}).textContent || '';
    const gs   = () => [].slice.call(document.querySelectorAll('#navBody .nav-group'))
      .map(g => ((g.querySelector('.ngl-t') || {}).textContent || '') + ':' +
                ((g.querySelector('.ngl-n') || {}).textContent || ''));
    /* 분류표가 화면 전부를 덮나 — <b>여기가 핵심</b> */
    const ids = []; (typeof TABS !== 'undefined' ? TABS : []).forEach(
      g => (g.items || []).forEach(it => ids.push(it.id)));
    src.total = ids.length;
    src.miss  = ids.filter(id => !NAV_WHEN[id]);
    src.ghost = Object.keys(NAV_WHEN).filter(k => ids.indexOf(k) < 0);
    src.buckets = NAV_WHEN_G.map(w => w.k);
    src.badBucket = ids.filter(id => src.buckets.indexOf(NAV_WHEN[id]) < 0);
    /* 간편에 세운 것이 <b>진짜 있는 화면</b>인가 */
    src.pickGhost = EZ_PICK.filter(id => ids.indexOf(id) < 0);
    /* 판 X341 — 홈은 이제 「오늘 하루」 기둥(TB)에 섭니다. 다섯이 <b>간편 서랍 어딘가에</b> 서면 됩니다 */
    src.pickAsked = ['home','airep','crm','frmake','bohum'].filter(id => EZ_PICK.indexOf(id) < 0 && navMainIds().indexOf(id) < 0);
    ezSet(false); renderNav();
    src.allRows = rows(); src.allBar = bar(); src.allNote = !!document.querySelector('.nav-ez-note');
    ezSet(true);  renderNav();
    src.ezRows = rows(); src.ezBar = bar(); src.ezGroups = gs();
    src.ezNote = ((document.querySelector('.nav-ez-note') || {}).textContent || '');
    /* 간편인데도 찾기는 전부에서 */
    NAV_Q = '세금'; renderNav();
    src.findRows = rows(); src.findG = gs();
    NAV_Q = ''; ezSet(false); renderNav();
    src.backRows = rows();
    return src;
  });
  is(EZ.miss.length === 0,
    '화면 <b>' + EZ.total + '개가 하나도 안 빠지고</b> 분류돼 있다' +
    (EZ.miss.length ? (' ← ' + EZ.miss.join(', ') + ' 가 빠졌다') : ''));
  is(EZ.ghost.length === 0,
    '<b>없는 화면</b>을 분류해 두지 않았다' + (EZ.ghost.length ? (' ← ' + EZ.ghost.join(', ')) : ''));
  is(EZ.badBucket.length === 0,
    '분류가 <b>여섯 묶음 안</b>에 있다 — ' + EZ.buckets.join(' · ') +
    (EZ.badBucket.length ? (' ← ' + EZ.badBucket.join(', ')) : ''));
  is(EZ.pickGhost.length === 0,
    '간편에 세운 것이 <b>진짜 있는 화면</b>이다' + (EZ.pickGhost.length ? (' ← ' + EZ.pickGhost.join(', ')) : ''));
  is(EZ.pickAsked.length === 0,
    '사장님이 짚어 주신 <b>다섯이 다 들어</b> 있다 — 홈 · TFA · DB CRM · 전&후 만들기 · 아카데미' +
    (EZ.pickAsked.length ? (' ← ' + EZ.pickAsked.join(', ') + ' 없음') : ''));
  is(EZ.allBar === EZ.allRows + ' / ' + EZ.allRows,
    '전체에서 <b>세는 숫자와 서는 줄이 같다</b> — ' + EZ.allBar + ' (줄 ' + EZ.allRows + ')');
  is(!EZ.allNote, '전체일 때는 <b>안내줄이 없다</b> — 다 보이는데 설명할 것이 없다');
  /* 2026-12-14 (판 X883) — 「전체의 1/3 아래」 는 메뉴가 99칸이던 때 못 박은 값입니다. 메뉴를 파트마다 묶어 30칸대로 줄이자
     간편(핵심 11칸)은 그대로인데 이 줄만 울었습니다(30 → 11). 지키려던 것은 「간편으로 바꾸면 <b>눈에 띄게</b> 줄어드나」 라
     전체의 절반 아래로 잽니다 — 간편이 전체만큼 늘어나면 여전히 웁니다 (CLAUDE.md 8번). */
  is(EZ.ezRows > 0 && EZ.ezRows < EZ.allRows / 2,
    '간편으로 바꾸면 <b>정말 줄어든다</b> — ' + EZ.allRows + '줄 → ' + EZ.ezRows + '줄');
  is(EZ.ezBar === EZ.ezRows + ' / ' + EZ.allRows,
    '간편에서도 <b>숫자와 줄이 같다</b> — ' + EZ.ezBar);
  /* ⚠ 판 X341 (2026-11-05) — 사장님이 「핵심 11칸 + 자비스」 를 고르셨습니다. 간편은 이제 쓰는 때 여섯
     갈래가 아니라 <b>「자주 여는 것」 한 묶음</b>입니다(오늘 하루는 위 기둥에). 「전체」 는 그대로 여섯 갈래입니다. */
  is(EZ.ezGroups.length === 1 && /자주 여는 것/.test(EZ.ezGroups[0] || ''),
    '간편은 <b>「자주 여는 것」 한 묶음</b>으로 선다 — ' + EZ.ezGroups.join(' · '));
  is(/없어진 것이 아닙니다/.test(EZ.ezNote) && /찾기/.test(EZ.ezNote),
    '<b>없어진 것이 아니라고</b> 그 자리에서 말한다 (1번)');
  is(EZ.findRows > 0 && /법인/.test(EZ.findG.join(' ')),
    '간편이어도 <b>찾기는 전부</b>에서 — 「세금」 을 치니 ' + EZ.findG.join(' · '));
  is(EZ.backRows === EZ.allRows,
    '「전체」 를 누르면 <b>다 돌아온다</b> — ' + EZ.backRows + '줄');

  const hard = errs.filter(m => !/ResizeObserver|Failed to fetch|NetworkError/i.test(m));
  is(hard.length === 0, '중간에 터진 곳이 없다' + (hard.length ? ' — ' + hard[0].slice(0, 90) : ''));

  console.log('\n──────────────────────────────');
  console.log(fail === 0
    ? '메뉴 점검 통과 — ' + pass + '가지 다 맞습니다.'
    : '메뉴 점검 실패 — ' + fail + '가지 어긋납니다 (통과 ' + pass + ').');
  await browser.close(); srv.close();
  process.exit(fail === 0 ? 0 : 1);
})().catch(e => { console.log('✗ 점검 자체가 터졌습니다: ' + e.message); srv.close(); process.exit(1); });
