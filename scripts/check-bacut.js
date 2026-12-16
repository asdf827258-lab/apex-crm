/* ✂️ 보장 전·후 — 해지 담보 → 한장비교 · 카톡 정리 · 간단 PPT · 두뇌 도우미 (판 X807)
   사장님 말씀 2026-12-09 —
     「CRM 전후 만들기 너무 복잡해, 그리고 해지하면, 어떤 담보가 해지되는지 띄워야지
       그리고 해지되는 담보를 -> 바로 보험료로 비교할수 있도록 한장보험료 비교로 연결시켜
       계속 연결이 끊기는데 안 끊기도록 페이지 불러오면 우선 저장해 새로 업데이트할때까지.
       카톡판 그림은, 너무 허접해 전체 보험이 어떻게 바뀌는지를 보내줘야지 …
       보험료 / 보험 뭐가 해지되고 유지인지 / 보험 전체적으로 어떻게 바뀌는지 / 설명글까지 작성하게해
       질문으로 보기는, PPT 간소화 버전 만들어서, 핵심만 나눠줘
       비대면 상담자료를 여기서 쓸수 있는것에 메뉴에 넣어줘.
       윤시현의 두뇌 상담방향 이거 하나로 연령대별로, 직업에 따라, 니즈에 따라 … 나머지는 모두 지우고 …
       자세히 천천히 하나씩 따라갈수 있도록 도우미를 만들어서」

   [1] ✂️ 해지 → 그 계약 줄 밑에 빠지는 담보 칩 · 결과 칸에 ✂️ 상자 (app/ba-cut.js)
   [2] 💯 한장비교 — 나이 · 성별이 없으면 안 연다(지어내지 않는다 · 1번) · 연 주소에 이름이 없다(3번) · 한 창
   [3] 💯 돌아온 금액을 저장 — 다시 열어도 그대로 · 단순 보험료 · 설계사용 · 심사 결과에 따릅니다
   [4] 🔗 불러오면 우선 저장 — 이 기기에서 더 나중에 고친 것을 예전 판이 덮지 않는다
   [5] 💬 카톡 정리 — 보험료 · 계약마다 · 빠지는 담보 · 전체 · 설명글 · 이름은 기본 「고객님」
   [6] 🎬 간단 PPT — 핵심만 여섯~일곱 장 · 발표자 보기에 다음 장 · Esc 로 닫힘
   [7] 📚 메뉴 — 📸 비대면 상담자료 · 걷은 칸(두뇌 · 말하기 · 연령대별)이 메뉴에 없다
   [8] 🧠 두뇌 — 판 X827 부터 <b>고를 것 없이</b> 이 고객을 읽는다(사장님 말씀 2026-12-12 「선택없이 이 고객의 상황과 보험을
       풀어줘야지」) · 일곱 칸 한 장 · 나이 글은 AGE_GUIDE 를 그대로(5번) · 걱정은 자료에서 읽고 까닭을 적는다 ·
       모르는 것(건강 · 직업)은 지어 채우지 않고 묻게 한다 · 직업 · 니즈 표에 숫자 없음(1 · 2번)

   ⚠ 바깥은 막습니다 — 한장비교 창도 실제로 열지 않고 window.open 을 붙잡아 주소만 봅니다 (7번).
   ⚠ 되돌림 — 각 줄은 그 고침을 일부러 되돌려 울리는 것을 손으로 확인했습니다 (8번).                */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const MT = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webmanifest': 'application/json' };
const srv = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (p.indexOf(ROOT) !== 0) { s.writeHead(403); s.end(''); return; }
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; } s.writeHead(200, { 'Content-Type': MT[path.extname(p)] || 'application/octet-stream' }); s.end(d); });
});
let bad = 0;
const is = (c, t) => { console.log((c ? '  ✓ ' : '  ✗ ') + t); if (!c) bad++; };
const head = (t) => console.log('\n' + t);

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const PORT = srv.address().port, BASE = 'http://127.0.0.1:' + PORT;
  const br = await chromium.launch({ args: ['--no-sandbox'] });
  const ctx = await br.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.route('**://**', r => r.request().url().indexOf(BASE) === 0 ? r.continue() : r.abort());
  const errs = [];
  const pg = await ctx.newPage();
  pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  pg.on('dialog', d => d.accept());
  await pg.goto(BASE + '/app/ba.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForFunction(() => typeof doSample === 'function' && typeof bctAll === 'function', null, { timeout: 60000 });
  /* 견본은 처음부터 배서 하나 · 해지 하나가 골라져 있다 — 다 「유지」 로 돌려 놓고 잰다 */
  const fresh = () => pg.evaluate(() => { localStorage.clear(); window.confirm = () => true; doSample(); S.who.name = '홍길동'; S.before.forEach(p => { p.act = 'keep'; }); save(); render(); });
  await fresh();
  await pg.waitForTimeout(300);

  head('[1] ✂️ 해지하면 어떤 담보가 빠지나 — 그 줄 밑 · 결과 칸');
  const c0 = await pg.evaluate(() => ({ rows: document.querySelectorAll('.bct-row').length, box: !!document.querySelector('.bct-box') }));
  is(c0.rows === 0, '아무것도 안 고르면 칩이 안 선다 (' + c0.rows + ')');
  const c1 = await pg.evaluate(() => {
    setAct(1, 'cancel'); render();
    const X = bctAll(), row = document.querySelector('.bct-row.cancel'), box = document.querySelector('.bct-box');
    return { ks: X.ks.length, chips: row ? row.querySelectorAll('.bct-c').length : 0, rowT: row ? row.innerText : '',
      box: box ? box.innerText : '', go: !!(box && box.querySelector('.bct-go')), lost: Object.keys(bctPolLost(S.before[1])).length };
  });
  is(c1.lost > 0 && c1.ks === c1.lost, '해지한 계약의 담보가 전부 「빠지는 담보」 로 잡힌다 (' + c1.ks + '/' + c1.lost + ')');
  is(c1.chips > 0 && /해지하면 빠지는 담보/.test(c1.rowT), '그 계약 줄 바로 밑에 빠지는 담보 칩 ' + c1.chips + '개');
  is(/해지하면 빠지는 담보/.test(c1.box) && /없어짐/.test(c1.box) && /줄어듦/.test(c1.box) && /채워짐/.test(c1.box) && /아끼는 보험료/.test(c1.box),
    '결과 칸 ✂️ 상자 — 없어짐 · 줄어듦 · 채워짐 · 매달 아끼는 보험료');
  is(c1.go, '「💯 한장 보험료 비교」 단추가 선다');

  head('[2] 💯 한장비교 — 지어내지 않는다 · 이름은 안 나간다');
  const o1 = await pg.evaluate(() => {
    /* 판 X830 — ✂️ 상자는 따라가기(고른 것 · pick)로 간다 — 고른 것을 전부로 두고 잰다 */
    const got = []; window.open = (u, n) => { got.push([u, n]); return {}; }; bctPickAll('all');
    const a = S.who.age, s = S.who.sex; S.who.age = ''; bctOc('pick'); const noAge = got.length; S.who.age = a; S.who.sex = s;
    bctOc('pick'); bctOc('pick');
    return { noAge, n: got.length, u: got[0] ? got[0][0] : '', names: got.map(g => g[1]) };
  });
  is(o1.noAge === 0, '나이가 없으면 한장비교를 <b>안 연다</b> — 보험료를 지어내지 않는다 (1번)');
  is(/from=insight/.test(o1.u) && /needs=/.test(o1.u) && /age=\d+/.test(o1.u) && /sex=[MF]/.test(o1.u) && /rid=ba%7Cpick/.test(o1.u),
    '연 주소 — 담보 · 나이 · 성별 · 돌려받을 표 (' + o1.u.slice(0, 90) + '…)');
  is(!/%ED%99%8D|홍길동|name=/.test(o1.u), '★ 주소에 고객 이름이 없다 (3번)');
  is(o1.n === 2 && o1.names.every(n => n === 'apexBaOc'), '두 번 눌러도 <b>같은 한 창</b>(apexBaOc) — 창이 늘지 않는다');

  head('[3] 💯 돌아온 금액 — 저장해 두고 다시 열어도 그대로');
  const rid = await pg.evaluate(() => JSON.parse(localStorage.getItem('apex_ba_oc_v1')).pick.ask.rid);
  await pg.evaluate((rid) => {
    const fake = (origin) => window.dispatchEvent(new MessageEvent('message', { origin, data: { type: 'apexOcResult', rid, pt: '종합(무해지) · 20년/100세', n: 9,
      A: { mine: { co: '가나손보', pn: '가나 종합', t: 61234 }, best: { co: '다라손보', pn: '다라 종합', t: 48765 } } } }));
    fake('https://evil.example.com');
    window.__evil = !!(JSON.parse(localStorage.getItem('apex_ba_oc_v1') || '{}').pick || {}).A;
    fake(BCT_OC_ORIGIN);
  }, rid);
  const ev = await pg.evaluate(() => window.__evil);
  is(ev === false, '한장비교가 아닌 곳에서 온 금액은 받지 않는다');
  await pg.reload({ waitUntil: 'domcontentloaded' });
  await pg.waitForFunction(() => typeof bctAll === 'function', null, { timeout: 60000 });
  await pg.waitForTimeout(300);
  const r3 = await pg.evaluate(() => { const b = document.querySelector('.bct-box'); return b ? b.innerText : ''; });
  is(/48,765원/.test(r3) && /해지로 아끼는 돈/.test(r3) && /같은 담보 새로 들면/.test(r3), '다시 열어도 저장한 금액이 그 자리에 — 아끼는 돈 vs 새로 들면(최저 48,765원)');
  is(/단순 보험료/.test(r3) && /설계사용/.test(r3) && /심사 결과에 따릅니다/.test(r3), '「단순 보험료 · 설계사용」 · 「심사 결과에 따릅니다」 를 빼지 않는다 (2번)');
  /* 해지를 배서(암 진단비 반만 줄이기)로 바꾸면 한장비교에 들어갈 담보가 달라진다 — 저장한 금액은 「예전 금액」 이어야 한다 */
  const r3b = await pg.evaluate(() => {
    const p = S.before[1]; p.act = 'endo'; p.cov2 = Object.assign({}, p.cov); p.cov2.cancer = Math.round(p.cov.cancer / 2); save(); render();
    const b = document.querySelector('.bct-box'), t = b ? b.innerText : '';
    p.act = 'cancel'; delete p.cov2; save(); render(); return t;
  });
  is(/담보가 바뀌었습니다/.test(r3b), '담보가 바뀌면 저장한 금액을 「예전 금액」 이라고 밝힌다 — 새 것처럼 안 보인다');

  head('[4] 🔗 불러오면 우선 저장 — 예전 판이 이 기기에서 고친 것을 덮지 않는다');
  const r4 = await pg.evaluate(() => {
    const old = JSON.parse(JSON.stringify(S)); old.before = old.before.slice(0, 1); old._at = 1;
    S._cid = 'c1'; save(); const nb = S.before.length;
    baLoadFromHost(old, 'c1'); const kept = S.before.length;
    const newer = JSON.parse(JSON.stringify(old)); newer._at = Date.now() + 60000;
    baLoadFromHost(newer, 'c1'); const took = S.before.length;
    return { nb, kept, took, at: typeof S._at };
  });
  is(r4.kept === r4.nb && r4.nb > 1, '같은 고객 · 이 기기가 더 나중 → 그대로 둔다 (' + r4.kept + '건)');
  is(r4.took === 1, '서버 쪽이 더 나중이면 그것을 받는다 (' + r4.took + '건)');
  await fresh(); await pg.evaluate(() => { setAct(1, 'cancel'); render(); });

  head('[5] 💬 카톡 정리 — 보험이 어떻게 바뀌나 한 통');
  const t5 = await pg.evaluate(() => { const d = BTK.name; const a = btkText(); BTK.name = false; BTK.name = true; const b = btkText(); BTK.name = false; return { a, b, d }; });
  is(/💰/.test(t5.a) && /보험료/.test(t5.a), '💰 보험료');
  is(/📂/.test(t5.a) && /해지/.test(t5.a) && /유지/.test(t5.a), '📂 계약마다 — 해지 · 유지');
  is(/✂️/.test(t5.a) && /빠지는 담보/.test(t5.a), '✂️ 빠지는 담보');
  is(/📈/.test(t5.a), '📈 전체가 어떻게 바뀌나');
  is(/💬 정리하면/.test(t5.a) && /\?/.test(t5.a.split('💬 정리하면')[1] || ''), '💬 설명글 — 질문으로 끝나는 다정한 말');
  is(/심사 결과에 따릅니다/.test(t5.a), '「심사 결과에 따릅니다」');
  is(t5.d === false && !/홍길동/.test(t5.a) && /고객님/.test(t5.a) && /홍길동/.test(t5.b), '★ 이름은 기본 「고객님」 · 「이름 넣기」 를 눌러야 들어간다 (3번)');

  head('[6] 🎬 간단 PPT — 핵심만');
  const p6 = await pg.evaluate(async () => {
    bltOpen(); await new Promise(r => setTimeout(r, 200));
    const n = BLT.sl.length, main = !!document.querySelector('#bltBox .bl-main'), mini0 = !!document.querySelector('#bltBox .bl-mini');
    bltPres(); await new Promise(r => setTimeout(r, 200));
    const mini = !!document.querySelector('#bltBox .bl-mini'), notes = /이 장에서 할 말/.test(document.getElementById('bltBox').innerText);
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true })); const cur = BLT.cur;
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    const shut = getComputedStyle(document.getElementById('bltBox')).display === 'none';
    BLT.pres = false;
    return { n, main, mini0, mini, notes, cur, shut, t: BLT.sl.map(s => s.t).join(' / ') };
  });
  is(p6.n >= 6 && p6.n <= 7, '장 ' + p6.n + '개 — ' + p6.t);
  is(p6.main && !p6.mini0, '보통 보기 — 한 장만 크게');
  is(p6.mini && p6.notes, '★ 발표자 보기 — <b>다음 장</b>이 보이고 「이 장에서 할 말」 이 선다');
  is(p6.cur === 1 && p6.shut, '→ 로 넘기고 Esc 로 닫는다');

  head('[7] 📚 메뉴 — 비대면 상담자료 · 걷은 칸');
  const m7 = await pg.evaluate(() => {
    const t = [].map.call(document.querySelectorAll('#bwkRail [onclick]'), b => (b.getAttribute('onclick') || '') + '|' + b.textContent).join('\n');
    const rail = [].map.call(document.querySelectorAll('#bwkRail [onclick]'), b => b.getAttribute('onclick') || '').join('\n');
    /* 판 X965 — 💬 카톡 정리는 🧰 메뉴의 「📤 고객에게 보내기」 창(ba-send.js · BSD) 안으로 — 메뉴는 그 창을 엽니다 */
    const send = /bsdOpen\(\)/.test(rail) && typeof BSD !== 'undefined' ? BSD.map(g => g.items.map(x => x[3]).join('\n')).join('\n') : '';
    return { t, rail: rail + '\n' + send, off: BK_SHELF.filter(x => x.off).map(x => x.k) };
  });
  is(/baParentGo\('utphoto'\)\|[^\n]*비대면 상담자료/.test(m7.t), '📸 비대면 상담자료가 🧰 메뉴(상담 자료)에 선다');
  is(m7.off.indexOf('brain') >= 0 && m7.off.indexOf('age') >= 0 && !/bkGo\('(brain|age)'\)/.test(m7.t + m7.rail), '두뇌 · 말하기 · 연령대별 기준은 메뉴에서 걷었다 — 🧠 두뇌 하나로');
  is(/btkOpen\(\)/.test(m7.rail) && /bltOpen\(\)/.test(m7.rail) && !/bkOpen\(\)|baqOpen\(\)/.test(m7.rail), '내보내기 — 💬 카톡 정리(판 X965 부터 📤 고객에게 보내기 창 안) · 🎬 간단 PPT (카톡판 그림 · 질문으로 보기 대신)');
  await pg.close();

  head('[8] 🧠 윤시현의 두뇌 — 고를 것 없이 이 고객을 읽는다 (판 X827)');
  const SRC = fs.readFileSync(path.join(ROOT, 'app/ba-pd.js'), 'utf8');
  is(!/var BAPD_AGE\s*=/.test(SRC) && /w\.AGE_GUIDE/.test(SRC) && /w\.ageOf\(/.test(SRC), '★ 나이 글을 따로 적지 않는다 — 전·후 만들기 「연령대별 기준」(AGE_GUIDE · 고친 값 ageOf) 을 그대로 읽는다 (5번)');
  const tbl = (SRC.match(/var BAPD_AGE_STUDY[\s\S]*?function bapdAgeOf/) || [''])[0].replace(/'\d\d':/g, '');
  is(tbl.length > 2000 && !/\d/.test(tbl), '직업 · 니즈 · 공부 표에 숫자가 없다 — 통계 · 한도 · 세율을 외워 적지 않는다 (1 · 2번)');
  is(/요건 충족 시/.test(tbl) && /심사 결과에 따릅니다/.test(tbl), '세금은 「요건 충족 시」 · 보험료는 「심사 결과에 따릅니다」');
  const ip = await ctx.newPage();
  ip.on('pageerror', e => errs.push('index: ' + String(e).slice(0, 160)));
  ip.on('dialog', d => d.accept());
  await ip.goto(BASE + '/app/index.html', { waitUntil: 'domcontentloaded' });
  await ip.waitForFunction(() => typeof openBa === 'function' && typeof baSubOpen === 'function', null, { timeout: 90000 });
  await ip.evaluate(() => openBa());
  let fr = null;
  for (let i = 0; i < 60 && !fr; i++) { await ip.waitForTimeout(250); fr = ip.frames().find(f => /\/ba\.html/.test(f.url())); }
  await fr.waitForFunction(() => typeof doSample === 'function' && typeof AGE_GUIDE !== 'undefined', null, { timeout: 60000 });
  await fr.evaluate(() => { localStorage.clear(); window.confirm = () => true; doSample(); S.who.age = '47'; save(); });
  await ip.evaluate(() => baSubOpen('bapd:brain')); await ip.waitForTimeout(500);
  /* 판 X827 — 사장님 말씀 2026-12-12 「윤시현의 두뇌 너무 선택하고 쓸모없게 되있어, 선택없이 이 고객의 상황과 보험을 풀어줘야지」
     다섯 걸음 · 칩 고르기를 걷고, 전·후 만들기에 넣은 것만으로 한 장에 풀어 쓴다 — 아무것도 누르지 않은 채로 잰다 */
  const b0 = await ip.evaluate(() => {
    const w = document.getElementById('baFrame').contentWindow, g = w.ageOf(w.AGE_GUIDE.filter(x => 47 >= x.range[0] && 47 <= x.range[1])[0]);
    const pg = document.getElementById('bapdPage'), t = pg ? pg.innerText : '', tx = s => { const e = document.querySelector(s); return e ? e.innerText : ''; };
    const secs = [].filter.call(document.querySelectorAll('#bapdPage .bapd-rd'), x => getComputedStyle(x).display !== 'none' && x.getBoundingClientRect().height > 0);
    return { t, picks: pg ? pg.querySelectorAll('[onclick^="bapdChip"], .bapd-sb').length : -1, secs: secs.length,
      one: g.one.replace(/<[^>]+>/g, ''), at: g.t, nq: (g.nq || [])[0] ? g.nq[0].replace(/<[^>]+>/g, '') : '', t5: (g.talk5 || [])[0] ? g.talk5[0].replace(/<[^>]+>/g, '').slice(0, 20) : '',
      dir: tx('#bapdDirCard'), need: tx('#bapdSec3'), guide: tx('#bapdGuide'), ask: tx('#bapdSec6'), lost: tx('#bapdSec2'), study: tx('#bapdSec7'),
      nLost: w.bctAll().ks.length };
  });
  is(b0.picks === 0, '★ 고를 칩 · 걸음 띠가 없다 — 고를 것 없이 읽는다 (' + b0.picks + ')');
  is(b0.secs === 8, '여덟 칸(판 X830 — 🎭 실제 상담처럼 한 칸 더)이 한 장에 <b>한꺼번에</b> 선다 — 넘기지 않는다 (' + b0.secs + ')');
  is(b0.t.indexOf(b0.one) >= 0 && b0.t.indexOf(b0.at) >= 0, '47세 → 「' + b0.at + '」 한 줄을 AGE_GUIDE 에서 그대로 — ' + b0.one.slice(0, 30));
  is(/상담 방향/.test(b0.dir) && /재배치|빈 곳|노후|넉넉/.test(b0.dir), '🧭 상담 방향이 <b>단추를 안 눌러도</b> 선다');
  is(/노후 · 연금/.test(b0.need) && /47세/.test(b0.need), '💭 노후 · 연금 — 「47세」 라는 읽은 까닭과 함께');
  is(/큰 병 치료비/.test(b0.need) && /암 C/.test(b0.need) && /자녀 교육/.test(b0.need) && /자녀 12세/.test(b0.need), '💭 큰 병(암 C) · 자녀 교육(자녀 12세) — 지금 보험 · 가족 칸에서 읽는다');
  is(b0.guide.indexOf(b0.nq) >= 0 && b0.guide.indexOf(b0.t5) >= 0, '★ 깨닫게 하는 질문 · 설계 화법 다섯 걸음을 「연령대별 기준」 에서 그대로 읽는다 — ' + b0.nq.slice(0, 24));
  is(/은퇴하시면 한 달에 얼마 정도/.test(b0.guide) && /상품부터 시작하지 않기/.test(b0.guide), '읽은 노후 걱정 → 노후 흐름 · 「상품부터 시작하지 않기」');
  is(/공부할 것/.test(b0.study) && /세 층 연금/.test(b0.study), '⑧ 이 고객 앞에서 공부할 것이 선다');
  is(new RegExp(b0.nLost + '가지').test(b0.lost) && /유지 \d · 배서 \d · 해지 \d/.test(b0.lost), '③ 바꾸면 — 빠지는 담보 ' + b0.nLost + '가지 · 유지 · 배서 · 해지를 전·후 만들기에서 그대로');
  is(/건강/.test(b0.ask) && /병원이나 드시는 약/.test(b0.ask) && /하시는 일/.test(b0.ask), '🙋 자료로 모르는 건강 · 직업은 <b>지어 채우지 않고</b> 「이렇게 물어보세요」');
  is(!/자영업|회사원|공무원/.test(b0.guide), '고르지 않은 직업 길잡이를 지어 세우지 않는다');
  /* 자료가 바뀌면 다시 읽는다 — 아이를 빼면 자녀 교육이 빠진다 · 상담카드로 건강을 들으면 물을 것에서 빠진다 */
  await fr.evaluate(() => { S.fam = []; save(); });
  const b1 = await ip.evaluate(() => { BAPD.ff.health = ['건강해요']; bapdRead(); return { need: document.getElementById('bapdSec3').innerText, ask: document.getElementById('bapdSec6').innerText }; });
  is(!/자녀 교육/.test(b1.need) && /노후 · 연금/.test(b1.need), '가족 칸에서 아이를 빼면 「자녀 교육」 이 빠진다 — 그때그때 자료를 읽는다');
  is(!/병원이나 드시는 약/.test(b1.ask), '들은 건강은 「물어보세요」 에서 빠진다');
  await ip.evaluate(() => { BAPD.ff.health = []; });

  head('[9] 화면이 안 터졌나');
  is(errs.length === 0, '페이지 오류 0' + (errs.length ? ' — ' + errs.slice(0, 3).join(' / ') : ''));

  await br.close(); srv.close();
  console.log('\n' + (bad ? '✗ ' + bad + '가지가 어긋났습니다' : '✂️ 해지 담보 · 카톡 정리 · 간단 PPT · 두뇌 도우미 점검 통과'));
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
