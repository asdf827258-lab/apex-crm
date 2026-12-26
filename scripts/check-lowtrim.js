/* check-lowtrim.js — 🗜 오늘 아래쪽 줄이기 안 B (판 X1067)

   사장님 말씀 (2026-12-19)
     「응 1번부터 해보자」(오늘 아래쪽 줄이기) → 목각 두 안(지금 1,127px · 안 A 970 · 안 B 904) → 「응 안 B로 만들어줘」.
     ★ 기능은 하나도 안 뺍니다 — 겹친 말 하나만 빼고, 나머지는 자리만 옮깁니다(6번 「단추는 정말로 할 일이 없을 때만 감춘다」).

   진짜 앱을 견본 서버(check-crmsave 의 STUB · 김견본 오늘 10시 약속)로 띄워 <b>눈에 보이는 결과</b>로 잽니다 (8번).
     [1] ★ 600클럽 체크 칸(통화 · 만남 · 증권전달 · SNS)이 <b>한 줄</b> — 칸 넷의 윗변이 같음 · 숫자가 위
     [2] ★ 아침 「☀️ 지금 할 일 · 📞 고객관리 시작」 줄이 안 섬 — 바로 밑 「지금 이분」 카드가 그 일(같은 말 두 번 X)
     [3] ★ 일정 칸에 머리줄이 따로 없음 — 🗺 지도 · 📆 이번 주가 <b>일정 줄 안</b> · 둘 다 화면 안에 다 보이고(안 잘림) 44px 이상 · 누르면 그대로 돎
     [4] ★ 🎣 꺼낼 한 줄은 그대로 — 상품 이름 줄 · 「걱정을 몰라 …」 꼬리는 안 서고 「더 보기 ›」 는 그대로(상품전략기로)
     [5] ★ 「뒤로」 는 이름 줄 안 작은 단추(44px 이상 · hmSkip) — 카드 밑 따로 선 「오늘은 뒤로」 줄 없음
     [6] ★ 키 — 폰 아래쪽(.hv2-g) 1,100px 아래 · 넓은 화면 1,020px 아래
         ★★ <b>기준선이 왜 옮겨갔나</b> (판 X1105) — 이 칸은 「끄없이 길어지지 않게」 를 지키는 자이지,
         사장님이 시키신 칸을 못 서게 막는 자가 아닙니다. 900/800 은 아래쪽에 <b>600클럽 칸 하나뿐</b>이고
         인사가 없을 때 쟰 수입니다(835/759). 그 뒤 두 말씀이 칸을 보킬습니다 —
           · 🙋 인사(2026-12-20 「오늘 영업 제가 도와드릴게요? 이런 느낌의 도움말과 오늘을 이어서」) — 160px
           · 🗺 지역동선 칸(2026-12-21 「지역별로 추천하는 고객들 띄웠는데 그것도 지금 사라져있고」) — 74px(접힌 채)
         그래서 1,078/994 가 지금의 정직한 바닥입니다. 다만 <b>군더더기는 그대로 잡힙니다</b> —
         인사를 다시 세 줄로 돌리면 설명이 26자 → 70자+꼬리글이 돼 바로 웬니다(되돌림으로 재 보았습니다).
         ⚠ 칸을 더 보태서 여기가 울면 <b>숫자부터 옮기지 마십시오</b> — 접을 수 있는 칸인지 먼저 보십시오.
     [끝] 콘솔 에러 0건 */
const { chromium } = require('playwright');
const CLK = require('./lib-clock.js');
const http = require('http'), fs = require('fs'), path = require('path');

const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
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
    const Q = s => page.evaluate(s);

    /* [1] */
    const A = await Q(() => { const ck = document.querySelector('.hv2 .cms .c6ck'); if (!ck) return null;
      const c = [...ck.children].filter(x => !x.classList.contains('ed') && x.offsetParent);
      return { n: c.length, tops: [...new Set(c.map(x => Math.round(x.getBoundingClientRect().top)))].length,
        numFirst: c.every(x => x.firstElementChild && x.firstElementChild.tagName === 'B'), tx: ck.innerText.replace(/\s+/g, ' ') }; });
    is(!!A && A.n >= 4 && A.tops === 1 && A.numFirst, '[1] 600클럽 체크 칸 ' + (A ? A.n : 0) + '개가 한 줄 · 숫자가 위 ← ' + (A ? A.tx : '없음'));

    /* [2] */
    const B = await Q(() => ({ now: !!document.querySelector('.hv2 .now1'), card: !!document.querySelector('#hv2Rail .qc'), c6: !!document.querySelector('.hv2 .cms.c6f') }));
    is(B.c6 && B.card && !B.now, '[2] 아침 📞 고객관리 + 600클럽 — 「지금 할 일」 줄 없음 · 밑 「지금 이분」 카드가 그 일');

    /* [3] */
    const C = await Q(() => { const t = document.getElementById('hv2Tl'); if (!t) return null; const box = t.getBoundingClientRect();
      const m = [...t.querySelectorAll('.tlx-m button')];
      return { hd: !!t.querySelector('.tlx-h'), n: m.length, lab: m.map(x => x.innerText.replace(/\s+/g, ' ')),
        inBox: m.every(x => { const r = x.getBoundingClientRect(); return r.left >= box.left - 0.5 && r.right <= box.right + 0.5 && r.right <= innerWidth + 0.5; }),
        tall: m.every(x => x.getBoundingClientRect().height >= 44), oc: m.map(x => x.getAttribute('onclick') || ''),
        chip: !!t.querySelector('.tlx-r button.ap') }; });
    /* ★ 2026-12-24 — 이 줄은 단추를 <b>딱 둘로</b> 못 박아 두었습니다(C.n === 2).
       판 X1064 가 지키려던 것은 「<b>머리줄을 따로 안 세우고</b> 단추를 일정 줄 끝에 붙인다」 입니다 —
       몇 개인가가 아닙니다. 단추가 하나 늘면 앵기는데, <b>앵히는지는 바로 아래 줄이</b>
       재고 있습니다(칸 안에 다 보임 · 44px 이상) — 거기서 또 세지 않습니다 (5번).
       그래서 ① 머리줄 없음 ② ������ 지도와 ������ 이번 주가 <b>둘 다 있음</b> ③ 칩 있음 만 재고,
       몇 개까지인가는 묻지 않습니다. (������ 내 일정 문이 한 개 늘었습니다 · 판 X1155)
       ⚠ 느슨하게 한 것이 아닙니다 — 둘 중 하나를 지우면 여전히 웁니다(일부러 해 보았습니다 · 8번). */
    is(!!C && !C.hd && C.n >= 2 && C.lab.some(x => /🗺 지도/.test(x)) && C.lab.some(x => /📆 이번 주/.test(x)) && C.chip, '[3] 일정 칸 머리줄 없음 · 일정 줄 끝에 🗺 지도 · 📆 이번 주 ← ' + (C ? C.lab.join(' | ') : '없음'));
    is(!!C && C.inBox && C.tall, '[3] 두 단추가 일정 칸 안에 다 보임(안 잘림) · 44px 이상');
    is(!!C && /HOME_V2\.route\(\)/.test(C.oc[0]) && /HOME_V2\.tlWeek\(\)/.test(C.oc[1]), '[3] 🗺 → 지도 · 📆 → 이번 주(같은 길 그대로)');

    /* [4] */
    const D = await Q(() => { const d = document.querySelector('#hv2Rail .qc .qdoor'); if (!d) return null; const b = d.querySelector('small button');
      return { tx: d.innerText.replace(/\s+/g, ' '), i: !!d.querySelector('i'), span: !!d.querySelector('small span'), more: !!b && /더 보기/.test(b.innerText) && /hmDoorGo\(/.test(b.getAttribute('onclick') || ''),
        title: b ? b.getAttribute('title') || '' : '', bh: b ? Math.round(b.getBoundingClientRect().height) : 0 }; });
    is(!!D && /🎣 꺼낼 한 줄/.test(D.tx), '[4] 🎣 꺼낼 한 줄은 그대로 ← ' + (D ? D.tx.slice(0, 60) : '없음'));
    is(!!D && !D.i && !D.span && !/소식지 기준/.test(D.tx), '[4] 상품 이름 줄 · 「걱정을 몰라 …」 꼬리는 카드에 안 섬');
    is(!!D && D.more && D.bh >= 44 && /이번 달 1위/.test(D.title), '[4] 「더 보기 ›」 → 상품전략기(hmDoorGo) 그대로 · 44px · 상품 이름은 단추 설명에 남음 ← ' + (D ? D.title : ''));

    /* [5] */
    const E = await Q(() => { const c = document.querySelector('#hv2Rail .qc'); if (!c) return null; const top = c.querySelector('.qtop'), sk = c.querySelector('.qsk');
      return { inTop: !!(sk && top && top.contains(sk)), h: sk ? Math.round(sk.getBoundingClientRect().height) : 0, oc: sk ? sk.getAttribute('onclick') || '' : '',
        loose: [...c.querySelectorAll('button')].filter(b => /오늘은 뒤로/.test(b.innerText)).length, mob: innerWidth < 800 }; });
    if (E && E.mob) {
      is(E.inTop && E.h >= 44 && /hmSkip\(/.test(E.oc), '[5] 「뒤로」 는 이름 줄 안 작은 단추 · ' + E.h + 'px · hmSkip');
      is(E.loose === 0, '[5] 카드 밑에 따로 선 「오늘은 뒤로」 줄 없음');
    } else is(!!E, '[5] 넓은 화면 카드는 누르는 칸 없이(판 X1061) — 카드가 섬');

    /* [6] */
    const G = await Q(() => Math.round(document.querySelector('.hv2 .hv2-g').offsetHeight));
    /* ★ 판 X1105 — <b>숫자 하나에 매달지 않습니다.</b> 같은 코드를 CI 는 폰에서 <b>26px 크게</b>
       쟰습니다(1,116 ↔ 1,142 · 글꼴 폭이 달라 한 줄이 더 접힙니다). 그래서 키는 <b>느슨하게</b> 재
       끄없이 늘어나는 것만 막고, 정말 지키려는 것—<b>묻는 판이 한 줄인가</b>—는 <b>글자 수</b>로 따로 재니다 (8번).
       세 줄로 되돌리면 설명 줄이 24px → 72px 가 돼 어느 기계에서든 바로 웁니다. */
    const ASK = await Q(() => { const a = document.querySelector('.hv2 .hfw.ask'); if (!a) return null;
      const sp = a.querySelector(':scope > span');
      const tx = sp ? sp.innerText.replace(/\s+/g, ' ').trim() : '';
      return { em: !!(sp && sp.querySelector('em')), len: tx.length, tx: tx.slice(0, 70) }; });
    /* ★ 길이는 <b>글자 수</b>로 재니다 — px 로 재면 CI 의 글꼴이 한 줄 더 접어 헛 빨간불이 납니다.
       두툼하던 판은 70자가 넘고 <em>꼬리글</em>이 한 줄 더 있었습니다. 글자 수는 어느 기계에서나 같습니다. */
    if (ASK) is(ASK.len > 0 && ASK.len <= 45 && !ASK.em, '[6] 묻는 판 설명은 <b>한 줄</b> ' + ASK.len + '자' + (ASK.em ? ' · 꼬리글이 또 있습니다' : '') + ' (두툼할 땐 70자+꼬리글 · 판 X1105) ← ' + ASK.tx);
    /* ★ 2026-12-24 — 기준선을 한 번 더 옮깁니다 (위 [6] 머리글이 적어 둔 그 길입니다).
         · ☀ 오늘의 한 걸음(판 X1150 · 사업단장 말씀 2026-12-18 「작은거 부터 터치할수 있도록」)
           — <b>접힌 채</b> 폰 139px · 넓은 화면 155px. 펴면 398px 라, 처음엔 접힌 채로 섭니다
             (사장님 말씀 2026-12-24 「폰에서 접기」 · today-step.js 의 S.open).
         그래서 1,280/1,210 이 지금의 정직한 바닥입니다. 군더더기는 그대로 잡힙니다 —
         이 카드를 펴진 채로 돌리면 폰 1,527px 가 되어 바로 웁니다(되돌림으로 재 보았습니다).
         ⚠ 이 자는 「끝없이 길어지지 않게」 를 지키지, 사장님이 시키신 칸을 막지 않습니다. */
    const LIM = w < 800 ? 1280 : 1210;
    is(G > 200 && G < LIM, '[6] 아래쪽 키 ' + G + 'px (< ' + LIM + ' · 인사·지역동선 없던 때 ' + (w < 800 ? '835' : '759') + ' · 판 X1105)');

    is(hardErr(errs).length === 0, '[끝] 콘솔 에러 0건' + (errs.length ? ' ← ' + hardErr(errs).slice(0, 3).join(' / ') : ''));
    await ctx.close();
  }
  await browser.close(); server.close();
  console.log(bad ? '\n✗ ' + bad + '개 어긋남' : '\n🗜 오늘 아래쪽 안 B — 한 줄 칸 · 같은 말 한 번 · 기능은 그대로');
  process.exit(bad ? 1 : 0);
})();
