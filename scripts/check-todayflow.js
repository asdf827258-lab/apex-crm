/* check-todayflow.js — 🧭 오늘 한 화면 흐름 A~J (판 X1058)

   사장님 말씀 (2026-12-18)
     「단계와 600클럽 오늘할일은 같이 떠야하고, 고객 만나는것 캘린더 / 지도 를 어떻게 더 효율적으로 만들까?」
     「핸드폰 버전 pc버전 과 효율성 점검 하고 검토하고 누구나 따라할수 있는지 확인해보자」
     「클릭 했을때 화면이 어떻게 달라지는지 보여줘」 → 목각 docs/mokgak/오늘_눌러보기.html → 「이 흐름대로 만들기」.

   진짜 앱을 견본 서버(check-crmsave 의 STUB · 가짜 이름 다섯 분 · 김견본 오늘 10시 약속 · 박견본은 동네 모름)로 띄워 <b>눌러서</b> 잽니다.
     [F] 🏆 600클럽 머리에 오늘 체크 칩 · 단계 다섯 칸마다 「오늘 · N월」 두 수 · 칸을 누르면 카드가 그 단계 분들만 · 다시 누르면 전체
     [G] 📅 오늘 일정 · 동선 — 약속 칩(10:00) · 누르면 그분 창 · 🗺 지도 · 📆 이번 주(누르면 펴짐) · 접힌 「오늘 일정」 칸은 따로 안 섬(같은 일정 두 곳 X)
     [I] 약속 있는 날 카드 첫 분 = 약속 분 · 머리 「동선 차례」
     [H] 카드 📍 동네 · ⏰ 시각 — 동네를 모르면 「📍 동네 적기」(지어내지 않음 · 1번)
     [D] ◀ ▶ · ← → 키로 <b>앞에 선 카드</b>가 바뀜 (폰은 「N번째」 글자도 · 넓은 화면은 그 글자가 없어야 함 — 판 X1079)
     [C] 🎣 꺼낼 한 줄 = HM_DOOR.line 그대로 · 🏆 「소식지 기준」
     [E] 카드의 <b>💬 단추</b> → 그분 창 「💬 보낼 말」 맨 위가 그 🎣 한 줄 (글자는 안 박음 · 8번)
     [B] 고객 창 — 결과 단추 다음 「💬 보낼 말」 · 단추는 「💬 카톡으로 보내기」 하나(고쳐 쓰기 · 다른 글 · 복사는 보내기 화면 안) · 같은 글이 두 번 안 섬
     [J] 「📅 약속 잡혔어요」 → 오늘 화면의 그 일정 넣기 판(HOME_V2.sched · 그분이 골라진 채)
     [A] 「✓ 봤어요」 뒤엔 인사 줄 「🤖 어제 ›」 하나 · 누르면 다시 폄
     [글씨] 새로 세운 칸(체크 칩 · 단계 칸 · 일정 · 언제·어디 · 🎣)에 13px 아래 글씨 0
     [끝] 콘솔 에러 0건 */
const { chromium } = require('playwright');
const CLK = require('./lib-clock.js');
const http = require('http'), fs = require('fs'), path = require('path');

const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
/* ★★ <b>걸개는 여기 한 곳</b> (8번 · 판 X1101).
   [E] 가 카드의 보낼 말 단추를 <b>글자 「이 말로 보내기」</b> 로 찾고 있었습니다.
   판 X1106 에서 사장님 말씀대로 그 단추가 <b>「💬 보낼 말 고르기」</b> 가 되자
   자가 못 찾아 CI 가 빨간불이 됐습니다 — 앱이 아니라 <b>자가 틀린</b> 자리입니다.
   이 자가 지키려는 것은 <b>「카드에서 눌러 그분 창 보낼 말로 가는가」</b> 이지
   단추에 무슨 글자가 적혔는가가 아닙니다. 그래서 <b>💬 하나</b>로 넓힙니다 —
   카드 안(#hv2Rail .qc)에 💬 단추는 그 하나뿐이라 느슨해지지 않습니다.
   ⚠ 단추를 빼면 E1.none 으로 그대로 웁니다(되돌려 보고 확인했습니다). */
const MSG_BTN = '💬';
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = t => console.log('\n' + t);

/* ── 견본 서버 — check-crmsave.js 의 STUB 을 그대로 떼어 옵니다(두 벌로 두면 한쪽만 늙습니다) ── */
const CS = fs.readFileSync(path.join(__dirname, 'check-crmsave.js'), 'utf8');
const i0 = CS.indexOf('const STUB = `'), i1 = CS.indexOf('})();`;', i0);
let STUB = i0 > 0 && i1 > i0 ? CS.slice(i0 + 14, i1 + 5) : '';
is(STUB.length > 500, 'check-crmsave.js 의 견본 서버(STUB)를 읽었다');
/* 가짜 이름 다섯 분 — 한 분(김견본)은 오늘 약속이 잡혀 있어 「오늘 약속」 카드로 섭니다.
   시계는 lib-clock 아침(8시 30분 UTC)에 못 박고, 약속은 같은 날 10시(UTC). */
const DAYISO = new Date(CLK.msOf(8)).toISOString().slice(0, 10);
const FIVE = "dbs:[D('d1','홍길동','TA'),D('d2','홍길순','미접촉'),Object.assign(D('d3','김견본','AP'),{next_appt:'" + DAYISO + "T10:00:00.000Z'}),Object.assign(D('d4','이견본','PC'),{client_id:'c1'}),Object.assign(D('d5','박견본','미접촉'),{region:''})]";
const OLD5 = "dbs:[D('d1','홍길동','TA'),D('d2','홍길순','미접촉'),D('d3','김견본','AP')]";
is(STUB.indexOf(OLD5) > 0, '견본 서버의 배정 DB 줄 자리를 찾았다');
STUB = STUB.replace(OLD5, FIVE);
/* 판 X762 — 이어진 분 한 분: 배정 줄 d4 가 고객 365일 c1(가린 이름 이*본)과 이어짐(dbs.client_id) */
const OLDC = "clients:[]};";
is(STUB.indexOf(OLDC) > 0, '견본 서버의 고객 365일 자리를 찾았다');
STUB = STUB.replace(OLDC, "clients:[{id:'c1',advisor_id:'u1',name_masked:'이*본',consent_status:'none',created_at:'2026-09-03T00:00:00Z'}]};");
const NAME = { d1: '홍길동', d2: '홍길순', d3: '김견본', d4: '이견본', d5: '박견본' };

const hardErr = e => e.filter(x => !/favicon|net::ERR|Failed to load resource|ERR_BLOCKED|ERR_FAILED/i.test(x));

(async () => {
  const server = http.createServer((req, res) => {
    const u = decodeURIComponent(req.url.split('?')[0]);
    let f = path.join(ROOT, u === '/' ? 'index.html' : u);
    if (f.startsWith(ROOT) && fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': (MIME[path.extname(f)] || 'application/octet-stream') + '; charset=utf-8' });
    fs.createReadStream(f).pipe(res);
  }).listen(0);
  const BASE = 'http://127.0.0.1:' + server.address().port;
  const browser = await chromium.launch();

  for (const [w, h, label] of [[390, 844, '폰'], [1440, 900, '넓은 화면']]) {
    head(`[${w}×${h}] ${label}`);
    const ctx = await browser.newContext(CLK.ctxOpt({ viewport: { width: w, height: h }, hasTouch: w < 500 }));
    await CLK.pin(ctx, 8);
    await ctx.addInitScript(() => { try { Object.defineProperty(navigator, 'webdriver', { get: () => false }); } catch (e) {} try { localStorage.setItem('apex_home_v2', '1'); localStorage.setItem('apex_ar_brief_off', '1'); } catch (e) {} });
    await ctx.route('**://**', r => {
      const u = r.request().url();
      if (/supabase-js/.test(u)) return r.fulfill({ status: 200, contentType: 'text/javascript', body: STUB });
      if (u.indexOf(BASE) === 0) return r.continue();
      return r.abort();
    });
    const page = await ctx.newPage(), errs = [];
    page.on('pageerror', e => errs.push(String(e && e.message || e) + (process.env.DBG ? ' @ ' + String(e && e.stack || '').slice(0, 400) : '')));
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await page.goto(BASE + '/app/?go=home');
    await page.waitForFunction(() => window.AR && AR.loaded && (AR.db || []).length >= 5 && document.querySelector('.hv2'), null, { timeout: 60000 }).catch(() => {});
    await page.waitForTimeout(800);
    await page.addStyleTag({ content: '#arBriefOvl,#mcPop,#owOvl{display:none!important}' });
    const Q = (s, arg) => (arg === undefined ? page.evaluate(s) : page.evaluate(s, arg));   /* 판 X1101 — 걸개(MSG_BTN)를 넘길 수 있게 */

    /* [F] */
    const F = await Q(() => { const h = document.querySelector('.hv2'); const ck = h.querySelector('.cms .c6ck');
      const cells = [...h.querySelectorAll('.stm-r button')];
      return { ck: ck ? ck.innerText.replace(/\s+/g, ' ') : '', cols: ck ? getComputedStyle(ck).gridTemplateColumns.split(' ').length : 0, n: cells.length, mo: cells.filter(b => b.querySelector('small.mo')).length,
        /* 📅 판 X1103 — 「N월 n」 은 칸 안 작은 글(small.mo)이 아니라 <b>아랫줄 다섯 칸</b>에 섭니다.
           사장님 말씀 (2026-12-21) 「총 현재현황 / 이번달현황 그냥 분리해」. 지키려는 것은
           <b>이번 달 수가 actData 와 같은가</b>이지 「어느 태그에 있나」 가 아닙니다 (8번). */
        mcell: [...h.querySelectorAll('.stm .act.stmmon .act-r.act5 button')].map(b => ((b.querySelector('b') || {}).textContent || '').trim()),
        ap: HOME_V2.actData().ap.length, m: (+HOME_V2.actData().ym.slice(5)) + '월' }; });
    /* 판 X1067 안 B — 칸 넷 한 줄 · 숫자가 위(「0 📞 통화」) */
    is(/\d 📞 통화/.test(F.ck) && /\d 🤝 만남/.test(F.ck) && /\d 📄 증권전달/.test(F.ck) && F.cols >= 4,
      '[F] 🏆 600클럽 머리에 오늘 체크 칩(통화 · 만남 · 증권전달 …) ← ' + F.ck);
    is(F.n === 5 && F.mcell.length === 5 && F.mo === 0 && F.mcell[1] === String(F.ap),
      '[F] 이번 달 수는 <b>아랫줄 다섯 칸</b>에 · AP 칸 = actData 약속 수 ← 지금 ' + F.n + '칸 · ' + F.m + ' ' + F.mcell.join('/') + ' · actData ' + F.ap);
    is(F.mo === 0, '[F] 단계 칸 안에는 「N월」 이 안 섮인다 (한 칸에 수 셋 금지 · 0-1번) — ' + F.mo + '곳');
    const before = await Q(() => document.querySelectorAll('#hv2Rail .qc').length);
    /* ★ <b>사람이 있는</b> 칸을 골라 누릅니다 — 빈 칸을 누르면 좁혀도 줄 수가 같아
       「좁혀졌나」 를 재지 못합니다(전엔 AP 칸을 고정으로 눌렀습니다). */
    const pick = await Q(() => { const bs = [...document.querySelectorAll('.stm-r button')];
      /* ★ <b>「오늘 N분」 이 있는</b> 칸을 골라야 좁히기가 뜻이 있습니다. 판 X1103 부터 상자의 큰 수는
         「지금 몇 명」(총 현재)이라, 그걸로 고르면 오늘 차례가 비어 좁힐 게 없는 칸을 고릅니다. */
      const i = bs.findIndex(b => +((((b.querySelector('small') || {}).textContent || '').match(/오늘\s*(\d+)분/) || [0, 0])[1]) > 0);
      const j = i < 0 ? 1 : i; bs[j].click();
      return ((bs[j].querySelector('em') || {}).textContent || '').trim(); });
    await page.waitForTimeout(800);
    /* ★ 판 X1103 — 칸을 누르면 <b>먼저 명단 한 판</b>이 섭니다. 좁히는 길은 그 판 안에 그대로 있습니다. */
    await Q(() => { const sh = document.getElementById('hv2Sheet');
      if (!sh || sh.offsetHeight < 50) return; const b = [...sh.querySelectorAll('button,a')].find(x => /이분들만 차례로/.test(x.innerText || '')); if (b) b.click(); });
    await page.waitForTimeout(900);
    const F2 = await Q(() => ({ n: document.querySelectorAll('#hv2Rail .qc').length, hd: (document.querySelector('.hv2 .qhd') || {}).innerText || '',
      on: !!document.querySelector('.stm-r button.on') }));
    is(F2.on && /✕ 전체/.test(F2.hd) && /이번 달 명단/.test(F2.hd) && F2.n <= before, '[F] 단계 칸(' + pick + ')을 누르면 카드가 그 단계 분들만 · 머리에 「📊 이번 달 명단」 · 「✕ 전체」 · 머리「' + String(F2.hd).replace(/\s+/g, ' ').slice(0, 44) + '」 ← ' + before + ' → ' + F2.n);
    /* ★ 「✕ 전체」 로 되돌아옵니다 — 칸을 다시 누르면 이제 한 판이 열립니다 (길은 둘 다 살아 있습니다) */
    await Q(() => { const b = [...document.querySelectorAll('.hv2 .qhd button,.hv2 .qhd a')].find(x => /전체/.test(x.innerText || '')); if (b) b.click(); });
    await page.waitForTimeout(600);
    is(await Q(() => !document.querySelector('.stm-r button.on')), '[F] 「✕ 전체」 로 다시 전체로 (6번)');

    /* [G] */
    /* 판 X1067 안 B — 머리줄(📅 오늘 일정 · 동선)은 안 세우고 🗺 지도 · 📆 이번 주가 일정 줄 끝 두 칸(.tlx-m) */
    const G = await Q(() => { const t = document.getElementById('hv2Tl'); return t ? { tx: t.innerText.replace(/\s+/g, ' '), hd: !!t.querySelector('.tlx-h'), mn: [...t.querySelectorAll('.tlx-m button')].map(x => x.innerText.replace(/\s+/g, ' ')), chips: [...t.querySelectorAll('.tlx-r > *')].map(x => x.innerText.replace(/\s+/g, ' ')),
      plan: !!document.querySelector('.hv2 details[data-fd="plan"], .hv2 [data-fold="plan"]') } : null; });
    /* ★ 2026-12-24 — 단추를 <b>딱 둘로</b> 못 박아 둔 자리였습니다(G.mn.length === 2).
       판 X1067 이 지키려던 것은 「<b>머리줄을 안 세우고</b> 단추를 일정 줄 끝에 붙인다 · 접힌 일정 칸은 따로 안 섬」
       입니다 — 몇 개인가가 아닙니다. ★ 같은 것을 check-lowtrim [3] 도 재고 있어(앵혀 안 잘리나 · 44px)
       여기서 또 세지 않습니다 (5번). 📅 내 일정 문이 하나 늘었습니다 (판 X1155).
       ⚠ 느슨하게 한 것이 아닙니다 — 🗺 · 📆 둘 중 하나만 지워도 여전히 웁니다 (8번). */
    is(!!G && !G.hd && G.mn.length >= 2 && G.mn.some(x => /🗺 지도/.test(x)) && G.mn.some(x => /📆 이번 주/.test(x)) && G.chips.some(c => /10:00/.test(c)) && !G.plan,
      '[G] 오늘 일정 · 동선 한 칸 — 10:00 약속 칩 + 끝에 🗺 지도 · 📆 이번 주 · 머리줄 · 접힌 일정 칸은 따로 안 섬 ← ' + (G ? G.chips.join(' | ') + ' ‖ ' + G.mn.join(' | ') : '없음'));
    await Q(() => HOME_V2.tlWeek()); await page.waitForTimeout(250);
    is(await Q(() => { const t = document.getElementById('hv2Tl'); return !!t && !!t.querySelector('.tlx-m button.on') && /접기/.test(t.innerText) && !!t.querySelector('.tlx-w') && t.innerText.length > 60; }), '[G] 📆 이번 주를 누르면 그 칸 안에서 펴짐(단추는 「접기」)');
    await Q(() => HOME_V2.tlWeek()); await page.waitForTimeout(250);

    /* [I] · [H] */
    const I = await Q(() => { const c = [...document.querySelectorAll('#hv2Rail .qc')]; return { first: c[0] ? c[0].querySelector('.nm').textContent : '', hd: (document.querySelector('.hv2 .qhd') || {}).innerText || '',
      wh: c.map(x => [x.querySelector('.nm').textContent, (x.querySelector('.qwhere') || {}).innerText || '']) }; });
    is(/김견본/.test(I.first) && /동선 차례/.test(I.hd), '[I] 약속 있는 날 — 첫 카드 = 약속 분(김견본) · 머리 「동선 차례」 ← ' + I.first + ' · ' + I.hd.replace(/\s+/g, ' '));
    const kim = I.wh.find(x => /김견본/.test(x[0])) || ['', ''], park = I.wh.find(x => /박견본/.test(x[0]));
    const kimAll = await Q(() => { const c = [...document.querySelectorAll('#hv2Rail .qc')].find(x => /김견본/.test(x.querySelector('.nm').textContent)); return c ? c.innerText.replace(/\s+/g, ' ') : ''; });
    is(/10:00/.test(kimAll) && /순천/.test(kimAll) && (kimAll.match(/10:00/g) || []).length === 1, '[H] 약속 분 카드에 시각 · 동네가 한 번씩(이미 적힌 것은 📍 줄에 또 안 적음) ← ' + kimAll.slice(0, 80));
    is(!park || /동네 적기/.test(park[1]) && !/순천/.test(park[1]), '[H] 동네를 모르는 분은 「📍 동네 적기」 — 동네를 지어 적지 않음 ← ' + (park ? park[1] : '(카드에 없음)'));

    /* [D] — ★ 이 자가 <b>지키려던 것</b>: ◀ ▶ · ← → 로 <b>앞에 선 카드가 바뀌는가</b> (8번).
       판 X1079 로 넓은 화면에서는 머리의 「N번째」 를 뺐습니다 — 오른쪽 창 아래 띠가 「오늘 볼 분 N분 중 M번째」 를
       말하고 있어 한 화면이 같은 물음에 두 답이었습니다(재어 보니 왼쪽 1 · 오른쪽 3). 그래서 걸개를
       <b>글자(hv2Nth)에서 눈에 보이는 결과</b>(지금 앞에 선 카드가 누구인가 · 켜진 점)로 옮깁니다.
       폰은 「N번째」 가 그대로 있으므로 거기서도 같이 봅니다 — 글자를 없애면 폰 쪽이 웁니다. */
    const at = () => Q(() => {
      const r = document.getElementById('hv2Rail'); if (!r || !r.children.length) return '(카드없음)';
      const d = [...document.querySelectorAll('#hv2Dots i')], j = d.findIndex(x => x.classList.contains('on'));
      const w0 = r.children[0].offsetWidth + 10;
      const i = Math.max(0, Math.min(r.children.length - 1, Math.round(r.scrollLeft / (w0 || 1))));
      const c = r.children[i], nm = (c && c.querySelector('.nm') || {}).textContent || '';
      return i + '/' + j + ':' + nm + ':' + ((document.getElementById('hv2Nth') || {}).textContent || '-');
    });
    const d0 = await at(); await Q(() => HOME_V2.nextNow()); await page.waitForTimeout(700); const d1 = await at();
    if (w < 500) await Q(() => HOME_V2.prev()); else await page.keyboard.press('ArrowLeft');   /* 폰은 키보드가 없어 ◀ · 넓은 화면은 ← 키 */
    await page.waitForTimeout(900); const d2 = await at();
    const pn = w < 500 ? ':1' : ':-';   /* 폰은 「1번째」 글자까지 · 넓은 화면은 그 글자가 없어야 함(판 X1079) */
    is(/^0\/0:/.test(d0) && /^1\/1:/.test(d1) && d2 === d0 && d0 !== d1 && d0.endsWith(pn),
      '[D] ▶ 다음 · ' + (w < 500 ? '◀ 앞' : '← 키 앞') + ' — 앞에 선 카드 · 켜진 점이 따라 바뀜' + (w < 500 ? ' · 폰은 「N번째」 글자도' : ' · 넓은 화면엔 「N번째」 글자 없음') + ' ← ' + [d0, d1, d2].join(' → '));

    /* [C] */
    const C = await Q(() => { const c = document.querySelector('#hv2Rail .qc .qdoor'); return c ? c.innerText.replace(/\s+/g, ' ') : ''; });
    is(/🎣/.test(C) && (!/🏆/.test(C) || /소식지 기준/.test(C)) && !/\d+(,\d{3})*\s*(만원|원)/.test(C), '[C] 🎣 꺼낼 한 줄 · 🏆 는 「소식지 기준」 · 금액을 지어 적지 않음 ← ' + C.slice(0, 120));

    /* [E] → [B] */
    const E1 = await Q(RES => { const RE = new RegExp(RES); const b = [...document.querySelectorAll('#hv2Rail .qc')][0]; const go = b && [...b.querySelectorAll('button')].find(x => RE.test(x.textContent));
      if (!go) return { none: 1, btns: b ? [...b.querySelectorAll('button')].map(x => x.textContent.trim()).join('|') : '' }; go.click(); return { t: (window.HV2_PASS || {}).t || '' }; }, MSG_BTN);
    await page.waitForTimeout(1200);
    const B1 = await Q(() => { const s = document.querySelector('#cv2Send'); const w = s && s.closest('#cusOver, .cv2, body');
      const all = document.querySelectorAll('#cv2Send'); return s ? { tx: s.innerText.replace(/\s+/g, ' '), n: all.length,
        afterRes: (() => { const r = [...document.querySelectorAll('[data-res], .cv2 .r1c button')].filter(b => !/약속 잡혔어요/.test(b.textContent))[0]; return !r || !!(r.compareDocumentPosition(s) & 4); })() } : null; });
    if (E1.none) is(false, '[E] 카드에 💬 보낼 말 단추가 없음 ← ' + E1.btns);
    else is(!!B1 && E1.t && B1.tx.indexOf(E1.t.slice(0, 12)) >= 0 && /추천 · 🎣 상품전략기/.test(B1.tx), '[E] 카드의 💬 단추 → 그분 창 「💬 보낼 말」 맨 위가 그 🎣 한 줄 ← ' + (B1 ? B1.tx.slice(0, 90) : '창에 보낼 말 없음'));
    is(!!B1 && B1.n === 1 && /카톡으로 보내기/.test(B1.tx) && /복사/.test(B1.tx) && !/카드에서 넘어옴/.test(B1.tx) && B1.afterRes, '[B] 고객 창 결과 단추 다음 「💬 보낼 말」 한 곳 · 단추 「💬 카톡으로 보내기」(고쳐 쓰기 · 다른 글 · 복사는 그 안)');
    /* 그 단추가 정말 보내기 화면을 열고, 거기 맨 앞이 그 글인가 — 「복사」 · 「다른 글」 을 따로 안 둔 대신 */
    const B2k = await Q(() => { const k = document.querySelector('#cv2Send .kk'); if (k) k.click(); return !!k; });
    await page.waitForTimeout(500);
    const B2 = !B2k ? null : await Q(() => {
      const sh = document.querySelector('#mv2Sheet'); return sh ? { open: sh.classList.contains('on'), tx: sh.innerText.replace(/\s+/g, ' ') } : { open: false }; });
    is(!!B2 && B2.open && /복사/.test(B2.tx) && !/님님/.test(B2.tx) && (!E1.t || B2.tx.indexOf(E1.t.slice(0, 12)) >= 0), '[B] 「💬 카톡으로 보내기」 → 보내기 화면(MSG_V2) · 맨 앞이 그 글 · 복사는 거기서 · 「님님」 없음 ← ' + (B2 ? B2.tx.slice(0, 80) : '없음'));
    await Q(() => { try { MSG_V2.close(); } catch (e) {} });

    /* [J] */
    const J = await Q(() => { const b = [...document.querySelectorAll('.cv2 button.ap')].find(x => /약속 잡혔어요/.test(x.textContent)); if (!b) return { none: 1 };
      const o = HOME_V2.sched, o2 = window.crmSoloOpen; let got = null; HOME_V2.sched = a => { got = a; }; window.crmSoloOpen = (id, t) => { got = { db: id, tab: t }; };
      b.click(); HOME_V2.sched = o; window.crmSoloOpen = o2; return { got }; });
    is(!J.none && J.got && (J.got.cid || J.got.db && J.got.tab === 'call'), '[J] 「📅 약속 잡혔어요」 → 고객이면 오늘 화면 일정 넣기 판(HOME_V2.sched · 그분이 골라진 채) · 배정 DB 분이면 그 줄 통화 기록 약속 칸 ← ' + JSON.stringify(J));
    await Q(() => { try { cusOverClose(); } catch (e) {} }); await page.waitForTimeout(400);

    /* [A] */
    await Q(() => HOME_V2.yrvSeen()); await page.waitForTimeout(300);
    const A1 = await Q(() => ({ card: !!document.querySelector('.hv2 .yrv:not(.yrv-o)'), btn: (document.querySelector('.hv2 .hello .yrv-o.yb') || {}).textContent || '' }));
    is(!A1.card && /🤖 어제/.test(A1.btn), '[A] 봤으면 카드는 안 서고 인사 줄 「🤖 어제 ›」 하나 ← ' + A1.btn);
    await Q(() => document.querySelector('.hv2 .hello .yrv-o.yb').click()); await page.waitForTimeout(300);
    is(await Q(() => !!document.querySelector('.hv2 .yrv:not(.yrv-o)')), '[A] 누르면 어제 돌아보기가 다시 펴짐');

    /* [글씨] */
    const small = await Q(() => { const out = []; document.querySelectorAll('.hv2 .c6ck, .hv2 .stm-r, .hv2 .tlx, .hv2 .qwhere, .hv2 .qdoor, .hv2 .qb2').forEach(r => r.querySelectorAll('*').forEach(e => {
      if (![...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) return; const cs = getComputedStyle(e); if (cs.display === 'none' || !e.offsetParent) return;
      if (parseFloat(cs.fontSize) < 13) out.push(e.className + ':' + cs.fontSize + ':' + e.textContent.trim().slice(0, 12)); })); return out; });
    is(small.length === 0, '[글씨] 새로 세운 칸에 13px 아래 글씨 0 ← ' + small.slice(0, 5).join(' / '));

    is(hardErr(errs).length === 0, '[끝] 콘솔 에러 0건' + (errs.length ? ' ← ' + hardErr(errs).slice(0, 3).join(' / ') : ''));
    await ctx.close();
  }
  await browser.close(); server.close();
  console.log(bad ? '\n✗ ' + bad + '개 어긋남' : '\n🧭 오늘 한 화면 흐름 A~J 점검 통과');
  process.exit(bad ? 1 : 0);
})();
