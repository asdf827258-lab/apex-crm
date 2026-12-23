/* 📋 <b>단계별 미션 다섯 · 이름을 누르면 「지금 이분」 이 그분들만</b> — 판 X665

   사장님 말씀 (2026-12-01) —
     「오늘의 미션 / TA - 10통 / AP- 1건 + [주변 사람 추천] /
       증권전달 - [안된사람들 모두 띄어줘] / PC - [재 연락] /
       CS - 기 고객 안부연락 …
       지금이분에서 한명만 띄우는데 <b>오늘 미션 이름을 클릭하면 오늘 이분으로
       넘어가서 디테일한 관리를 할수 있도록</b> 만들어」

   ── 재어 보고 찾은 것 ───────────────────────────────────────────────
   ★★ <b>증권을 못 보낸 분이 조용히 사라지고 있었습니다.</b> 오늘 목록을 고르는
      규칙(TDO 증권전달 = within · 기본 15일 · tdoDue 의 <code>d&gt;=0&amp;&amp;d&lt;=w</code>)이
      그 날수를 넘기면 그분을 <b>빼 버립니다</b>. 계약하고 40일·99일이 지나 증권을
      못 보낸 분은 홈 어디에도 안 섰습니다 — 앱이 <b>안 끝난 약속에 입을 다문</b>
      자리입니다. 사장님 말씀 「안된사람들 모두 띄어줘」 가 그곳입니다.
      그래서 배정 줄에서 그 단계인 분 <b>전부</b>를 보고, 오늘 목록에 없던 분은
      <b>⚠ N일째</b> 로 <b>왜 빠져 있었는지까지</b> 적어 따로 세웁니다.

   ── 여기서 재는 것 ─────────────────────────────────────────────────
     [1] ★★ <b>단계 칸 다섯이 서나</b> — TA · AP · 증권전달 · PC · CS
     [2] ★★ <b>이름을 누르면 「지금 이분」 이 그 단계 분들만</b> 되나
     [3] ★★ <b>「✕ 전체」 로 그대로 돌아오나</b> (6번 — 감추는 것이 아니라 좁히는 것)
     [4] ★★ <b>규칙이 뺀 분이 서나</b> · 「N일째」 · <b>왜 빠졌는지</b>를 적나
     [5] ★★ <b>수를 가려 적나</b> (0-1번) — 「오늘 N · 밀린 N」 을 한 수로 안 뭉개나
     [6] ★★ <b>목표는 「목표」 라고 적나</b> (1번) — 세어 본 수가 아닙니다
     [7] ★★ <b>사람을 새로 안 고르나</b> (5번) — hmLeft 가 센 줄에서 가르기만
     [8] ★  <b>AP 는 그 동네 분을 같이 세나</b> · <b>이미 띄운 분은 빼나</b> (5번)
     [9] ★  <b>못 읽었으면 칸을 안 세우나</b> (1번) — 0 은 「없다」 가 아니라 「모른다」
    [10] ★★ <b>바깥을 안 부르나</b> (7번) · 터진 것 0
    [11] ★★ <b>실명이 안 새나</b> (3번) — 이름은 nameOf 한 곳(🙈 이름 가리기를 따름)

   ⚠ <b>안 재는 것과 까닭</b> (8번) —
     · 화면 길이 · 글씨 크기는 안 봅니다 — <b>check-phonefit</b> 이 임자입니다.
     · 미션 다섯 칸(행동)의 완료는 안 봅니다 — <b>check-misdone</b> 이 임자입니다.
     · <b>잰 수가 얼마인지는 안 봅니다</b> — 고객 수는 날마다 바뀝니다. 씨를 심어
       놓고 <b>그 씨에 대한 답</b>만 봅니다.
     · 사장님 <b>진짜 서버는 한 번도 안 부릅니다</b> — 바깥은 전부 끊습니다.

   ⚠ <b>되돌림 열</b>이 다 웁니다 — 칸 안 세우기 · 좁히기 빼기 · 「✕ 전체」 빼기 ·
     「모두」 빼기 · 두 수 뭉개기 · 「목표」 빼기 · 전체를 그대로 주기 ·
     이미 띄운 분 안 빼기 · 못 읽어도 칸 세우기 · 날이름 쓰기.                */
'use strict';
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = process.cwd(), PORT = 9412;
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = (t) => console.log('\n' + t);

const MIME = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8',
  '.css': 'text/css;charset=utf-8', '.json': 'application/json;charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
const srv = http.createServer((rq, rs) => {
  const p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  let f = path.join(ROOT, p);
  if (!fs.existsSync(f)) { const g = path.join(ROOT, 'app', p); if (fs.existsSync(g)) f = g; }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(rs);
});

/* 씨는 check-phonefit 것을 <b>그 파일에서 뽑아</b> 씁니다 — 베껴 두면 한쪽만 늙습니다 (5번) */
const PF = fs.readFileSync(path.join(ROOT, 'scripts/check-phonefit.js'), 'utf8');
const a0 = PF.indexOf('const SEED'), q0 = PF.indexOf('`', a0), e0 = PF.indexOf('`;', q0 + 1);
const SEED = PF.slice(q0 + 1, e0);
const SRC = fs.readFileSync(path.join(ROOT, 'app/home-v2.js'), 'utf8');

(async () => {
  await new Promise((r) => srv.listen(PORT, r));
  const br = await chromium.launch({ args: ['--no-sandbox'] });
  let out = 0;
  const 열기 = async () => {
    const ctx = await br.newContext({ viewport: { width: 390, height: 844 } });
    /* 새 오늘 화면은 점검 브라우저에서 기본이 꺼짐 — 일부러 켭니다 */
    await ctx.addInitScript(() => { try { localStorage.setItem('apex_home_v2', '1'); } catch (e) {} });
    await ctx.route('**://**', (r) => {
      const u = r.request().url();
      if (u.indexOf('127.0.0.1:' + PORT) >= 0) return r.continue();
      out++; return r.abort();
    });
    const pg = await ctx.newPage();
    const errs = []; pg.on('pageerror', (x) => errs.push(String(x && x.message).slice(0, 120)));
    await pg.goto('http://127.0.0.1:' + PORT + '/app/index.html', { waitUntil: 'domcontentloaded', timeout: 60000 });
    await pg.waitForTimeout(3200);
    return { ctx, pg, errs };
  };

  /* ⛔ 씨에 <b>진짜 고객 이름을 쓰지 않습니다</b> — 홍길동 식구뿐입니다 (3번) */
  const 재기 = async (pg, opt) => pg.evaluate(async (a) => {
    (0, eval)(a.seed);
    const O = {}, d = (n) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);
    const mk = (id, st, x) => Object.assign({ id: id, who: 'u1', name: '홍길동' + id, region: '순천',
      dong: '중앙동', src: '일반', stage: st, cAt: '', pAt: '', got: '2026-09-01', n: 1, last: '',
      res: '', appt: '', memo: '', days: 9 }, x || {});
    window.AR = window.AR || {}; AR.busy = false; AR.calls = [];
    /* 기고객 한 분 — CS 칸은 <b>청약(CS) + 기고객 안부</b> 둘을 안습니다 (사장님 말씀
       「CS - 기 고객 안부연락」). 씨가 없으면 그 반쪽을 못 재고 넘어갑니다. */
    AR.cliRows = [{ id: 'c9', who: 'u1', name: '홍길동하', nm: '홍○○', bd: '', plan: '', plans: [],
      due: '', man: null, by: null, hn: '', ever: true, at: '', days: 60 }];
    AR.loaded = !a.notLoaded;
    AR.db = [mk('가', 'TA'), mk('나', '부재'), mk('다', '미접촉'),
      mk('라', 'AP', { appt: d(2) + 'T10:00' }), mk('마', 'PC'), mk('바', 'CS'),
      mk('사', '증권전달', { cAt: d(-3), days: 3 }),       /* 3일째 — 규칙 안 */
      mk('아', '증권전달', { cAt: d(-40), days: 40 }),     /* 40일째 — 규칙이 뺀다 */
      mk('자', '증권전달', { cAt: d(-99), days: 99 }),     /* 99일째 — 규칙이 뺀다 */
      mk('차', 'TA', { days: 1 })];                        /* 아직 차례가 아닌 분 — 주변 추천에만 */
    try { go('home'); } catch (e) { O.goErr = String(e).slice(0, 90); }
    await new Promise((r) => setTimeout(r, 2000));
    try { HOME_V2.paint(); } catch (e) { O.paintErr = String(e).slice(0, 90); }
    await new Promise((r) => setTimeout(r, 900));
    const q = (s) => document.querySelector(s), tx = (s) => ((q(s) || {}).innerText || '');
    const chips = () => Array.from(document.querySelectorAll('.stm-r button'));
    /* 판 X825 — 칸을 누르면 먼저 <b>그 단계 분들 한 판</b>(#hv2Sheet)이 뜹니다. 좁히기는 그 판의 「지금 이분에서 차례로」 = HOME_V2.stm(k) 그대로라
       칸을 눌러 판이 뜨는지 본 뒤, 판을 닫고 같은 좁히기를 부릅니다 (재는 것은 예전 그대로) */
    O.pops = 0;
    /* 🧭 판 X1058 — 칸을 누르면 <b>바로 좁혀지고</b>(사장님 고른 흐름 「누르면 그분들만」) 그 한 판은 좁힌 머리의 「📋 한눈에」 — 둘 다 그대로 잽니다 */
    const pick = async (b) => {
      const k = ((b.getAttribute('onclick') || '').match(/(?:stmPop|stm)\('([a-z]+)'\)/) || [])[1] || '';
      b.click(); await new Promise((r) => setTimeout(r, 300));
      let sh = document.getElementById('hv2Sheet');
      /* ★★ <b>눈에 보이나</b>를 offsetParent 로 물으면 <b>붙박이 판이 거짓으로 안 보인다</b>고 답합니다
         (position:fixed 는 offsetParent 가 null 입니다). 판 X1103 에서 칸이 판을 바로 열자
         이 줄이 그 판을 <b>못 봤습니다</b> — 앱이 아니라 자가 틀린 자리입니다 (8번).
         <b>높이</b>로 묻습니다 — 그것이 「섰나」 의 뜻입니다. */
      if (sh && sh.offsetHeight > 50 && /오늘 남은 분/.test(sh.innerText || '')) O.pops++;
      else { const pb = Array.from(document.querySelectorAll('.qhd button')).find((x) => /한눈에/.test(x.textContent)); if (pb) { pb.click(); await new Promise((r) => setTimeout(r, 300)); sh = document.getElementById('hv2Sheet'); if (sh && /오늘 남은 분/.test(sh.innerText || '')) O.pops++; } }
      try { HOME_V2.close(); } catch (e) {}
      if (!document.querySelector('.stm-r button.on')) { try { HOME_V2.stm(k); } catch (e) {} }
    };

    O.chips = chips().map((b) => b.innerText.replace(/\s+/g, ' ').trim());
    /* 🎯 판 X1105 — 「목표 N」 은 이제 <b>12월 줄</b>에 섭니다(이번 달 수니까). 지키려던 것은
       「칸 어디에 있나」 가 아니라 <b>목표를 목표라고 적나</b> 였으므로 카드 전체에서 찾습니다 (8번). */
    O.card = ((document.querySelector('.hv2 .stm') || {}).innerText || '').replace(/\s+/g, ' ').trim();
    O.stmH = tx('.stm-h').replace(/\s+/g, ' ').trim();
    O.allQhd = tx('.qhd').replace(/\s+/g, ' ').trim();
    O.allCards = document.querySelectorAll('.qc').length;
    /* 미션 다섯 칸(행동)·📊 영업활동·「지금 이분」 은 <b>그대로 있나</b> (6번) */
    O.misRows = document.querySelectorAll('.mis-r').length;
    O.act = document.querySelectorAll('.act-r button').length || document.querySelectorAll('.stm-r button small.mo').length;   /* 판 X1058 — 그 달 영업활동은 단계 칸 안 「N월 n」 */

    /* 눌러서 좁혀지나 — <b>칸을 눌러서</b> 봅니다(이름으로 세지 않습니다 · 8번) */
    O.each = [];
    for (let i = 0; i < chips().length; i++) {
      await pick(chips()[i]);
      await new Promise((r) => setTimeout(r, 650));
      O.each.push({
        lab: (chips()[i].querySelector('em') || {}).textContent || '',
        on: /(^| )on( |$)/.test(chips()[i].className),
        qhd: tx('.qhd').replace(/\s+/g, ' ').trim(),
        sg: Array.from(document.querySelectorAll('.qc .sg')).map((x) => x.textContent),
        aim: tx('.stm-aim').replace(/\s+/g, ' ').trim(),
        off: tx('.stmL:not(.near)').replace(/\s+/g, ' ').trim(),
        near: tx('.stmL.near').replace(/\s+/g, ' ').trim(),
        nearN: document.querySelectorAll('.stmL.near button').length
      });
      /* 다음 칸을 누르기 전에 전체로 — 서로 섞이지 않게 */
      const x = document.querySelector('.stm-x:not(.stm-o)'); if (x) { x.click(); await new Promise((r) => setTimeout(r, 450)); }
    }
    /* ✕ 전체 로 그대로 돌아오나 */
    if (chips()[2]) { await pick(chips()[2]); await new Promise((r) => setTimeout(r, 600)); }
    O.narrowed = tx('.qhd').replace(/\s+/g, ' ').trim();
    O.hasX = !!document.querySelector('.stm-x:not(.stm-o)');   /* 판 X1058 — 📋 한눈에 · 📊 이번 달 명단(.stm-o)은 같은 옷 · 닫기는 ✕ 하나 */
    const xb = document.querySelector('.stm-x:not(.stm-o)'); if (xb) { xb.click(); await new Promise((r) => setTimeout(r, 600)); }
    O.back = tx('.qhd').replace(/\s+/g, ' ').trim();
    O.backCards = document.querySelectorAll('.qc').length;

    /* 🙈 이름 가리기를 따르나 (3번) — 켜면 단계 칸 밑 목록에서도 가려야 합니다 · 밑 목록이 서는 칸은 증권전달(판 X858 부터 넷째) */
    if (chips()[3]) { await pick(chips()[3]); await new Promise((r) => setTimeout(r, 600)); }
    O.offPlain = tx('.stmL:not(.near)');
    try { hmNmToggle(); } catch (e) {}
    try { HOME_V2.paint(); } catch (e) {}
    await new Promise((r) => setTimeout(r, 700));
    O.offMask = tx('.stmL:not(.near)');
    try { hmNmToggle(); } catch (e) {}

    /* hmLeft 가 센 줄에서 <b>가르기만</b> 했나 (5번) — 단계 합이 오늘 목록을 넘지 않나 */
    O.left = (typeof hmLeft === 'function') ? hmLeft().all : null;
    return O;
  }, { seed: SEED, notLoaded: !!(opt && opt.notLoaded) });

  const o = await 열기();
  const R = await 재기(o.pg, {});

  head('📋 [1] 단계 칸 다섯이 서나');
  is(!R.goErr && !R.paintErr, '화면이 터지지 않고 섰나' + (R.goErr || R.paintErr ? ' — ' + (R.goErr || R.paintErr) : ''));
  is(R.chips.length === 5, '칸이 다섯인가 — ' + R.chips.length + '개');
  is(R.pops >= 5, '칸을 누르면 그 단계 분들 한 판이 뜨나 (판 X825 · 남은 분 · 마친 분) — ' + R.pops + '번');
  ['TA', 'AP', 'PC', '증권전달', 'CS'].forEach((k, i) => {
    is(!!R.chips[i] && R.chips[i].indexOf(k) >= 0, '칸 ' + (i + 1) + ' 이 ' + k + '인가 — ' + (R.chips[i] || '(없음)'));
  });
  /* 🏆 판 X733 — 카드엔 ▶ 고객관리 시작 한 줄(나머지 넷은 시트 · 사장님 말씀 「이걸 없애도 되고」) */
  is(R.misRows >= 1, '미션 ▶ 고객관리 시작 줄은 그대로 있나 (6번 · 판 X733 네 줄은 시트로) — ' + R.misRows + '줄');
  is(R.act >= 4, '📊 영업활동(그 달 수)도 그대로 있나 (6번 · 판 X1058 부터 단계 칸 안) — ' + R.act + '칸');

  head('👆 [2] 이름을 누르면 「지금 이분」 이 그 단계 분들만');
  /* 🪜 판 X858 — 사장님 말씀 「pc가 청약 · 증권전달 소개 고객관리가 cs야」: 칸은 흐름대로 TA · AP · PC(청약) · 증권전달 · CS(고객관리).
     팀 DB 의 옛 「CS」(계약 전 · 청약 중)는 PC 칸에 섭니다 */
  const ST = { TA: ['TA', '미접촉', '부재'], AP: ['AP'], PC: ['PC', 'CS'], '증권전달': ['증권전달'], CS: ['소개완료', '기고객'] };
  ['TA', 'AP', 'PC', '증권전달', 'CS'].forEach((k, i) => {
    const e = R.each[i] || {};
    is(!!e.on, k + ' 칸이 눌린 표시가 되나');
    is(String(e.qhd || '').indexOf(k) >= 0, k + ' 를 누르면 머리에 그 이름이 적히나 — ' + String(e.qhd || '').slice(0, 44));
    const ok = (e.sg || []).length ? (e.sg || []).every((s) => ST[k].some((w) => String(s).indexOf(w) >= 0)) : true;
    is(ok, k + ' 카드가 그 단계뿐인가 — ' + ((e.sg || []).join(' / ') || '(카드 없음)'));
    is(String(e.aim || '').indexOf(k) >= 0, k + ' 의 오늘 목표 한 줄이 서나');
  });

  const cs = R.each[4] || {}, pc = R.each[2] || {};
  is((cs.sg || []).some((x) => /기고객/.test(x)) && !(cs.sg || []).some((x) => /\bCS\b|PC/.test(x)),
    'CS 칸이 <b>기고객 안부</b>를 안고 · 청약 중인 분은 안 섞이나 (판 X858) — ' + ((cs.sg || []).join(' / ') || '(없음)'));
  is((pc.sg || []).length === 2 && (pc.sg || []).some((x) => /\bCS\b/.test(x)) && (pc.sg || []).some((x) => /PC/.test(x)),
    'PC(청약) 칸이 <b>PC 와 옛 「CS」(청약 중)</b> 둘을 다 안나 (판 X858) — ' + ((pc.sg || []).join(' / ') || '(없음)'));

  head('↩ [3] 「✕ 전체」 로 그대로 돌아오나 (6번)');
  is(R.hasX, '좁힌 뒤 「✕ 전체」 단추가 서나');
  is(R.narrowed !== R.back, '누르기 전과 뒤가 다른가 — 「' + R.narrowed.slice(0, 32) + '」 → 「' + R.back.slice(0, 32) + '」');
  is(R.back === R.allQhd, '돌아온 머리가 처음과 같은가');
  is(R.backCards === R.allCards, '돌아온 카드 수가 처음과 같은가 — ' + R.backCards + ' / ' + R.allCards);

  head('📜 [4] 규칙이 뺀 분이 서나 · 왜 빠졌는지 적나');
  const pd = (R.each[3] || {}).off || '';   /* 🪜 판 X858 — 증권전달은 넷째 칸 */
  is(/안 된 분\s*2\s*분/.test(pd), '규칙이 뺀 두 분이 서나 — ' + pd.slice(0, 54));
  is(pd.indexOf('99일째') >= 0 && pd.indexOf('40일째') >= 0, '며칠째인지 적나 (99일째 · 40일째)');
  is(/15일이 지나/.test(pd), '왜 빠져 있었는지 적나 (1번) — 날수는 tdoWait 한 곳에서 읽습니다');
  is(pd.indexOf('99일째') < pd.indexOf('40일째'), '오래 밀린 분이 먼저인가');
  is(!/undefined|NaN|null/.test(pd), '모르는 값을 지어내지 않나 (1번)');

  head('🔢 [5] 수를 가려 적나 (0-1번)');
  const c3 = R.chips[3] || '';
  is(/오늘\s*1/.test(c3) && /밀린\s*2/.test(c3), '증권전달 칸이 「오늘 1 · 밀린 2」 로 가려 적나 — ' + c3);
  is(/증권전달\s*3/.test(c3), '칸의 큰 수는 둘을 더한 3인가 — ' + c3);
  is(/증권전달\s*1분\s*·\s*밀린\s*2분/.test((R.each[3] || {}).qhd || ''), '「지금 이분」 머리도 둘을 가려 적나 — ' + String((R.each[3] || {}).qhd || '').slice(0, 44));
  /* ★ <b>「다섯 단계」 라는 글자</b>를 못 박아 두었더니, 판 X1103 에서 머리글이
     「지금 이 단계에 계신 분」 으로 바뀌자 <b>더 또렷해졌는데도</b> 울었습니다 (8번).
     이 줄이 지키려는 것은 <b>「그 수가 무엇을 센 수인지 적었나」</b> 입니다 —
     「단계」 와 <b>언제의 수인지</b>(지금 · 오늘)를 같이 적었으면 됩니다.
     ⚠ 머리글에서 그 말을 빼 보면 그대로 웁니다(되돌려 확인). */
  is(/단계/.test(R.stmH) && /(지금|오늘)/.test(R.stmH), '머리글이 「무엇을 센 수인지」 적나 (0-1번) — ' + R.stmH.slice(0, 40));
  is(!/^\s*모두/.test(R.stmH.replace('📋 단계별', '').trim()), '그냥 「모두 N분」 이라 적지 않나 — 아래 「0 / N」 과 다른 물음입니다');

  head('🎯 [6] 목표는 「목표」 라고 적나 (1번)');
  is(/목표\s*10/.test(R.card || ''), 'TA 목표가 「목표 10」 으로 적혀 있나 — 세어 본 수가 아닙니다 · ' + (R.card || '').slice(0, 90));
  is(/목표\s*1\b/.test(R.card || ''), 'AP 목표가 「목표 1」 로 적혀 있나');
  /* ★ 지금 줄은 <b>지금 몇 명</b>만 말합니다 — 거기 목표를 두면 한 칸에 두 달의 수가 섭니다 (0-1번) */
  is(!(R.chips || []).some(t => /목표/.test(t)), '지금 줄 칸에는 목표를 안 섮는다 (이번 달 수는 12월 줄로) ← ' + (R.chips || []).join(' | ').slice(0, 80));
  is(!/목표/.test(R.chips[2] || '') && !/목표/.test(R.chips[3] || '') && !/목표/.test(R.chips[4] || ''),
    '목표를 안 정한 칸에는 목표를 지어 적지 않나 (1번)');
  /* ⚠ 처음에 <code>const</code> 로 재다 틀렸습니다 — 코드는 <code>var</code> 입니다.
     <b>철자가 아니라 「적는 곳이 하나인가」</b> 를 봅니다 (8번). */
  is((SRC.match(/STM_AP_GOAL\s*=\s*\d/g) || []).length === 1 && /STM_AP_GOAL/.test(SRC),
    'AP 목표 수를 적는 곳이 하나인가 (5번) — ' + (SRC.match(/STM_AP_GOAL\s*=\s*\d/g) || []).length + '곳');
  is(/g\.msN\(\)/.test(SRC), 'TA 목표는 이미 있는 하루 목표(HM_MS_N)를 그 한 곳에서 읽나 (5번)');

  head('👥 [7] 사람을 새로 안 고르나 (5번)');
  const sum = ['TA', 'AP', 'PC', '증권전달', 'CS'].reduce((n, k, i) => {
    const m = /(\d+)\s*분/.exec(String((R.each[i] || {}).qhd || '')); return n + (m ? +m[1] : 0);
  }, 0);
  is(R.left != null && sum <= R.left, '단계 합이 오늘 목록을 넘지 않나 — ' + sum + ' ≤ ' + R.left);
  is(!/arTouch\(|hmStepsBuild|AR\.cliRows/.test(SRC.slice(SRC.indexOf('function stmRows'), SRC.indexOf('function stmHtml'))),
    '가르는 자가 사람을 다시 고르지 않나 (5번)');
  is(/function stmRows\(m, L\)[\s\S]{0,300}L && L\.list/.test(SRC), '사람은 hmLeft 가 센 줄에서 오나 (5번)');

  head('📍 [8] AP 는 그 동네 분을 같이 세나 · 이미 띄운 분은 빼나');
  const ap = R.each[1] || {};
  is(/더 만날 분/.test(ap.near || ''), 'AP 에서 「그 동네에서 더 만날 분」 이 서나 — ' + String(ap.near || '').slice(0, 44));
  is((ap.near || '').indexOf('홍길동차') >= 0, '오늘 목록에 없는 분이 추천에 서나 (홍길동차 = 아직 차례가 아닌 분)');
  is((ap.near || '').indexOf('홍길동라') < 0, '이미 띄운 AP 분은 추천에서 빠지나 (5번) — 두 곳에 서면 두 번 챙기게 됩니다');
  is(/recRoute\(\)/.test(SRC), '동네를 묶는 자는 recRoute 하나인가 (5번)');
  is(!(R.each[0] || {}).near && !(R.each[2] || {}).near, '추천은 AP 에만 서나 — 다른 칸에 지어 붙이지 않습니다');

  head('🙈 [11] 실명이 안 새나 (3번)');
  const nmOf = (t) => (String(t || '').replace(/\s+/g, ' ').match(/홍[^\s·]*님/g) || []).join(' ');
  is(R.offPlain !== R.offMask && nmOf(R.offPlain) !== nmOf(R.offMask),
    '🙈 이름 가리기를 켜면 단계 밑 목록도 따라 가리나 — 「' + nmOf(R.offPlain) + '」 → 「' + nmOf(R.offMask) + '」');
  is(/nameOf\(\{ t: r\.name/.test(SRC), '이름을 짓는 곳이 nameOf 한 곳인가 (5번 · 3번)');
  is(!/r\.name_masked|cmRealOf/.test(SRC.slice(SRC.indexOf('function stmOff'), SRC.indexOf('function stmSeen'))),
    '날이름을 직접 꺼내 쓰지 않나 (3번)');

  head('🚫 [10] 바깥을 안 부르나 (7번) · 터진 것');
  is(o.errs.length === 0, '터진 것이 없나 — ' + (o.errs.slice(0, 2).join(' / ') || '0건'));
  const my = SRC.slice(SRC.indexOf('var STM_AP_GOAL'), SRC.indexOf('/* 📊 이번 달 영업활동'));
  is(!/fetch\(|\.from\(|XMLHttpRequest/.test(my), '단계 칸 코드가 서버를 직접 부르지 않나 (7번)');
  is(!/setInterval|setTimeout/.test(my), '되풀이해서 깨우지 않나 (7번)');

  head('🤷 [9] 못 읽었으면 칸을 안 세우나 (1번)');
  await o.ctx.close();
  const o2 = await 열기();
  const R2 = await 재기(o2.pg, { notLoaded: true });
  is(R2.chips.length === 0, '배정 줄을 못 읽었으면 칸이 0개인가 — ' + R2.chips.length + '개 (0 은 「없다」 가 아니라 「모른다」 입니다)');
  is(R2.misRows >= 1, '그래도 ▶ 고객관리 시작 줄은 그대로 서나 (6번 · 판 X733) — ' + R2.misRows + '줄');
  await o2.ctx.close();

  await br.close(); srv.close();
  console.log('\n' + '─'.repeat(30));
  if (bad) { console.log('✗ ' + bad + '가지가 어긋났습니다'); process.exit(1); }
  console.log('✓ 단계 칸 다섯이 서고, 이름을 누르면 「지금 이분」 이 그분들만 섭니다 — 규칙이 뺐던 분까지.');
})().catch((e) => { console.log('✗ ' + (e && e.message)); try { srv.close(); } catch (x) {} process.exit(1); });
