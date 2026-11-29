/* 💳 결제가 칸마다 끝까지 가나 · 화면이 거짓말하지 않나 (판 X622)
   사장님 말씀 2026-11-29 「그럼 내가 연결만 하면 고객이 결제하는 칸에 따라서 갈수 있도록 할거니」

   ⚠ 재어 보니 셋이 어긋나 있었습니다 —
     ① 안내 글 둘이 <b>서로 다른 말</b>을 했습니다. 결제 칸은 「운영자 승인으로 활성화」,
        설정 카드는 「자동 활성화 · 관리자 승인 불필요」. <b>둘 다 반만 맞았습니다</b>
        (카드·자동결제는 자동 · 나머지 셋은 승인). 한 화면이 같은 물음에 두 답 (0-1번).
     ② 계좌이체·네이버·카카오로 낸 고객의 「확인 요청」 이 payment_requests 에 쌓이는데
        <b>그 표를 읽는 화면이 0곳</b>이었습니다(insert 1 · select 0). 돈이 들어와도
        사장님이 앱에서는 모르는 상태였습니다.
     ③ osPayReq 가 <b>저장이 실패해도</b> 「접수되었습니다」 라고 했습니다 (1번).

   ★ 이 자가 보는 것 — <b>글자가 아니라 뜻</b>입니다. 실제로 화면을 띄워 결제수단 칸을
     열고, 안내 글을 읽고, 승인 화면의 단추를 눌러 봅니다.
   ⚠ 이 자는 사장님 진짜 서버를 부르지 않습니다 — <b>가짜 supabase</b> 를 끼웁니다.
   ⚠ <b>진짜 결제는 한 번도 안 부릅니다</b> — 토스 SDK 도 가짜입니다.                     */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.resolve(__dirname, '..');
const IX = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
const PORT = 9387;
let bad = 0, n = 0;
const is = (ok, m) => { n++; if (ok) console.log('  ✓   ' + m); else { bad++; console.log('  ✗   ' + m); } };
const head = (t) => console.log('\n' + t);

/* ── [1] 묻는 곳이 하나인가 (5번) ───────────────────────────────── */
head('[1] ★★ <b>「자동인가 승인인가」 를 아는 곳이 하나</b>인가 (5번)');
is(/var OS_PAY_WAY *= *\{/.test(IX), '  표가 하나 있다 — <code>OS_PAY_WAY</code>');
['bill', 'card', 'bank', 'naver', 'kakao'].forEach(k =>
  is(new RegExp('\\b' + k + ' *: *\\{[^}]*auto *: *(true|false)').test(IX), '  결제수단 <b>' + k + '</b> 이 표에 있고 auto 를 달고 있다'));
is(/function osPayAuto\(/.test(IX) && /function osPayWayList\(/.test(IX), '  표에 묻는 함수가 있다');
/* ★ 글을 손으로 적어 두면 또 어긋난다 — 표에서 짓는지 본다 */
is(/function osPayNoteHtml\(/.test(IX) && /osPayWayList\(true\)/.test(IX) && /osPayWayList\(false\)/.test(IX),
  '  결제 칸 안내 글을 <b>표에서 짓는다</b> — 손으로 적지 않는다');
is(!/구독은 결제\/입금 확인 후 운영자 승인으로 활성화됩니다/.test(IX),
  '  옛 글(「운영자 승인으로 활성화」)이 <b>남아 있지 않다</b>');
is(!/결제 성공 시 구독이 자동 활성화<\/b>됩니다\(관리자 승인 불필요\)/.test(IX),
  '  설정 카드의 어긋난 글(「관리자 승인 불필요」)이 <b>남아 있지 않다</b>');
is(/osPayWayList\(true\)\.join/.test(IX) && /osPayWayList\(false\)\.join/.test(IX),
  '  설정 카드도 <b>같은 표</b>를 읽는다 (두 자리가 같이 바뀐다)');

/* ── [2] 확인 요청을 읽는 화면이 있나 ──────────────────────────── */
head('[2] ★★ <b>들어온 확인 요청을 읽는 화면</b>이 있나');
const selN = (IX.match(/from\('payment_requests'\)\s*\.?\s*\n?\s*\.select/g) || []).length
  + (IX.match(/from\('payment_requests'\)\.select/g) || []).length;
is(selN >= 1, '  <code>payment_requests</code> 를 <b>읽는</b> 자리가 있다 (전에는 0곳이었습니다)');
is(/function osPrqCardHtml\(/.test(IX), '  카드를 그리는 자리가 있다');
is(/osPrqCardHtml\(\)\+/.test(IX), '  설정 <b>결제·구독</b> 섹션에서 <b>부른다</b> (베끼지 않고 한 줄 · 5번)');
is(/function osPrqOk\(/.test(IX) && /function osPrqNo\(/.test(IX), '  승인·거절 두 길이 있다');
is(/update\(\{plan:x\.plan,plan_until:until\}\)/.test(IX),
  '  승인하면 <b>등급과 이용기간을 같이</b> 올린다 (등급만 올리면 만료 셈이 어긋납니다)');
is(/function osPrqUntil\(/.test(IX), '  기간 셈하는 곳이 <b>하나</b>다 (5번)');
is(/osIsAppAdmin\(\)\)\)return ''/.test(IX.replace(/\s+/g, '')) || /if\(!\(typeof osIsAppAdmin==='function'&&osIsAppAdmin\(\)\)\)return '';/.test(IX),
  '  <b>관리자만</b> 본다 (3번)');

/* ── [3] 서버를 아껴 쓰나 (7번) ─────────────────────────────────── */
head('[3] ★ <b>서버를 아껴 쓰나</b> (7번)');
is(!/setInterval[^)]*osPrq/.test(IX), '  되풀이해서 부르지 않는다 (setInterval 없음)');
is(/onclick="osPrqLoad\(\)"/.test(IX), '  <b>누를 때만</b> 읽는다');

head('[4] ★★ <b>화면을 띄워 실제로</b> — 글과 단추 (브라우저)');

(async () => {
  const srv = http.createServer((q, r) => {
    const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    try {
      const b = fs.readFileSync(f);
      r.writeHead(200, { 'Content-Type': /\.js$/.test(f) ? 'text/javascript' : /\.css$/.test(f) ? 'text/css' : 'text/html; charset=utf-8' });
      r.end(b);
    } catch (e) { r.writeHead(404); r.end(''); }
  }).listen(PORT);
  const br = await chromium.launch();
  const pg = await br.newPage({ viewport: { width: 420, height: 900 } });
  pg.on('dialog', d => d.accept());
  /* ★★ <b>바깥을 막습니다</b> — 127.0.0.1 밖으로는 한 발도 못 나갑니다.
       ⚠ check-netblock 이 저를 잡아 주었습니다: 가짜 supabase 를 끼우는 것만으로는
         부족합니다. 창이 뜨는 동안 앱이 제 손으로 부르는 자리가 있기 때문입니다.
         <b>자가 맞고 제가 틀렸습니다</b> (8번 · 7번). */
  await pg.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + PORT) >= 0
                                  ? r.continue() : r.abort());
  /* ★ 바깥으로 나간 부름을 셉니다 — 글을 읽는 것만으로는 「안 불렀다」 를 못 잽니다 */
  await pg.addInitScript(() => {
    window.__NET = [];
    const of = window.fetch;
    window.fetch = function (u) { try { window.__NET.push('' + ((u && u.url) || u)); } catch (e) {} return of.apply(this, arguments); };
  });
  await pg.goto('http://127.0.0.1:' + PORT + '/app/index.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForTimeout(2500);

  /* ★ 가짜 supabase — 진짜 서버를 한 번도 안 부릅니다 */
  const got = await pg.evaluate(() => {
    const out = { calls: [], err: null };
    try {
      window.__ROWS = [
        { id: 'r1', created_at: '2026-11-29T01:00:00Z', user_id: 'u1', name: '홍길동', plan: 'pro', amount: 49900, cycle: 'month', method: 'bank', status: 'pending' },
        { id: 'r2', created_at: '2026-11-28T01:00:00Z', user_id: 'u2', name: '홍길순', plan: 'team', amount: 1190000, cycle: 'year', method: 'kakao', status: 'approved' }
      ];
      const mk = (t) => {
        const q = {
          _t: t, _upd: null,
          select() { return q; }, order() { return q; }, limit() { return q; }, eq() { return q; },
          update(o) { q._upd = o; out.calls.push({ t: t, update: o }); return q; },
          then(ok) {
            out.calls.push({ t: t, read: !q._upd });
            if (q._upd) return Promise.resolve(ok({ data: [], error: null }));
            if (t === 'payment_requests') return Promise.resolve(ok({ data: window.__ROWS, error: null }));
            if (t === 'profiles') return Promise.resolve(ok({ data: [{ plan_until: null }], error: null }));
            return Promise.resolve(ok({ data: [], error: null }));
          }
        };
        return q;
      };
      window.osClient = () => ({ from: mk });
      window.osIsAppAdmin = () => true;
      window.OS = window.OS || {}; OS.profile = { id: 'me', name: '홍길동', role: 'owner' };
    } catch (e) { out.err = '' + e; }
    return out;
  });
  is(!got.err, '  가짜 서버를 끼웠다 — 진짜 Supabase 를 안 부른다' + (got.err ? (' (' + got.err + ')') : ''));

  /* ① 결제수단 칸의 안내 글이 표와 같은 말을 하나 */
  const note = await pg.evaluate(() => {
    try {
      const h = window.osPayNoteHtml();
      const d = document.createElement('div'); d.innerHTML = h;
      return { txt: d.textContent || '', auto: window.osPayWayList(true), hand: window.osPayWayList(false) };
    } catch (e) { return { err: '' + e }; }
  });
  is(!note.err, '  안내 글이 선다' + (note.err ? (' — ' + note.err) : ''));
  if (!note.err) {
    is(note.auto.every(x => note.txt.indexOf(x) >= 0), '  <b>자동인 것</b>이 글에 그 이름으로 적힌다 — ' + note.auto.join(' · '));
    is(note.hand.every(x => note.txt.indexOf(x) >= 0), '  <b>승인인 것</b>도 그 이름으로 적힌다 — ' + note.hand.join(' · '));
    is(/바로 켜집니다|바로 켜/.test(note.txt) && /운영자가 입금을 확인한 뒤|운영자가 입금/.test(note.txt),
      '  두 갈래를 <b>또렷이 갈라</b> 말한다');
  }

  /* ② 「아직 안 봤다」 와 「0건」 을 가르나 (1번) */
  const beforeLoad = await pg.evaluate(() => { window.OS_PRQ = null; window.OS_PRQ_ERR = ''; const d = document.createElement('div'); d.innerHTML = window.osPrqBodyHtml(); return d.textContent || ''; });
  is(/아직 불러오지 않았습니다/.test(beforeLoad) && !/0건/.test(beforeLoad),
    '  안 불렀으면 <b>「아직 안 불렀다」</b> 라 한다 — <b>0건이라 적지 않는다</b> (1번)');
  const zero = await pg.evaluate(() => { window.OS_PRQ = []; window.OS_PRQ_ERR = ''; const d = document.createElement('div'); d.innerHTML = window.osPrqBodyHtml(); return d.textContent || ''; });
  is(/없습니다/.test(zero), '  진짜 0건이면 <b>「없습니다」</b> 라 한다 (둘이 다른 말이다)');

  /* ③ 표가 없을 때 — 지어내지 않고 준비 SQL 을 준다 */
  const errTxt = await pg.evaluate(() => { window.OS_PRQ = null; window.OS_PRQ_ERR = 'relation "payment_requests" does not exist'; const d = document.createElement('div'); d.innerHTML = window.osPrqBodyHtml(); return d.textContent || ''; });
  is(/불러오지 못했습니다/.test(errTxt) && /준비 SQL/.test(errTxt),
    '  못 읽으면 <b>못 읽었다고</b> 하고 준비 SQL 을 내준다 (1번)');

  /* ④ 실제로 불러 — 줄이 서나 */
  const loaded = await pg.evaluate(async () => {
    window.OS_PRQ = null; window.OS_PRQ_ERR = '';
    const box = document.createElement('div'); box.id = 'osPrqBox'; document.body.appendChild(box);
    window.osPrqLoad();
    await new Promise(r => setTimeout(r, 300));
    return { txt: box.textContent || '', n: (window.OS_PRQ || []).length, btn: box.querySelectorAll('button').length };
  });
  is(loaded.n === 2, '  <b>실제로 불러</b> 두 줄을 받았다 (' + loaded.n + ')');
  is(/홍길동/.test(loaded.txt) && /홍길순/.test(loaded.txt), '  이름이 줄에 선다');
  is(/49,900원/.test(loaded.txt), '  금액이 <b>원</b>으로 맞게 찍힌다 (4번 — 만 배 안 틀린다)');
  is(/기다리는 요청/.test(loaded.txt) && /1건/.test(loaded.txt), '  기다리는 것만 <b>1건</b>으로 센다 (처리한 것과 가른다)');
  is(/계좌이체/.test(loaded.txt) && /카카오/.test(loaded.txt), '  결제수단 이름이 <b>표에서</b> 온다');

  /* ⑤ 승인을 실제로 눌러 — 등급과 기간이 같이 올라가나 */
  const ok = await pg.evaluate(async () => {
    window.__CALLS = [];
    const mkr = (t) => { const q = { _u: null, select() { return q; }, order() { return q; }, limit() { return q; }, eq() { return q; }, update(o) { q._u = o; window.__CALLS.push({ t: t, u: o }); return q; }, then(f) { if (q._u) return Promise.resolve(f({ data: [], error: null })); if (t === 'profiles') return Promise.resolve(f({ data: [{ plan_until: null }], error: null })); return Promise.resolve(f({ data: window.__ROWS, error: null })); } }; return q; };
    window.osClient = () => ({ from: mkr });
    window.OS_PRQ = window.__ROWS.slice();
    window.osPrqOk('r1');
    await new Promise(r => setTimeout(r, 400));
    return window.__CALLS;
  });
  const pf = ok.filter(c => c.t === 'profiles' && c.u);
  const pr = ok.filter(c => c.t === 'payment_requests' && c.u);
  is(pf.length === 1, '  승인하면 <b>profiles 를 한 번</b> 고친다 (' + pf.length + ')');
  is(pf.length === 1 && pf[0].u.plan === 'pro', '  <b>등급</b>을 그 플랜으로 올린다 (plan=' + (pf[0] ? pf[0].u.plan : '?') + ')');
  is(pf.length === 1 && !!pf[0].u.plan_until, '  <b>이용기간</b>도 같이 올린다');
  if (pf.length === 1 && pf[0].u.plan_until) {
    const d = new Date(pf[0].u.plan_until).getTime(), nowT = Date.now();
    const days = (d - nowT) / 86400000;
    is(days > 25 && days < 35, '  월간이면 <b>한 달쯤</b> 뒤다 (' + Math.round(days) + '일) — 지어낸 날이 아니다');
  }
  is(pr.length === 1 && pr[0].u.status === 'approved', '  요청 줄을 <b>approved</b> 로 닫는다');

  /* ⑥ 연간이면 1년 · 남은 기간이 있으면 이어 붙이나 */
  const until = await pg.evaluate(() => {
    const now = Date.now();
    const m = new Date(window.osPrqUntil('month', null)).getTime();
    const y = new Date(window.osPrqUntil('year', null)).getTime();
    const later = new Date(now + 200 * 86400000).toISOString();
    const ext = new Date(window.osPrqUntil('month', later)).getTime();
    return { m: (m - now) / 86400000, y: (y - now) / 86400000, ext: (ext - now) / 86400000 };
  });
  is(until.y > 360 && until.y < 370, '  연간은 <b>1년</b>이다 (' + Math.round(until.y) + '일)');
  is(until.ext > 225, '  남은 기간이 있으면 <b>거기서 이어</b> 붙인다 (' + Math.round(until.ext) + '일) — 남은 것을 잡아먹지 않는다');

  /* ⑦ 거절은 등급을 안 건드리나 */
  const no = await pg.evaluate(async () => {
    window.__CALLS = [];
    const mkr = (t) => { const q = { _u: null, select() { return q; }, order() { return q; }, limit() { return q; }, eq() { return q; }, update(o) { q._u = o; window.__CALLS.push({ t: t, u: o }); return q; }, then(f) { return Promise.resolve(f({ data: [], error: null })); } }; return q; };
    window.osClient = () => ({ from: mkr });
    window.OS_PRQ = window.__ROWS.slice();
    window.osPrqNo('r1');
    await new Promise(r => setTimeout(r, 300));
    return window.__CALLS;
  });
  is(no.filter(c => c.t === 'profiles').length === 0, '  거절은 <b>등급을 한 번도 안 건드린다</b>');
  is(no.filter(c => c.t === 'payment_requests' && c.u && c.u.status === 'rejected').length === 1, '  거절로만 표시한다');

  /* ⑧ 못 남겼으면 「접수되었습니다」 라 하지 않나 (1번) */
  const lie = await pg.evaluate(async () => {
    const seen = [];
    const realShell = window.osPayShell;
    window.osPayShell = (t, inner) => { const d = document.createElement('div'); d.innerHTML = inner; seen.push({ t: t, txt: d.textContent || '' }); };
    window.osClient = () => ({ from: () => ({ insert: () => ({ then: (okf) => Promise.resolve(okf({ error: { message: 'relation does not exist' } })) }) }) });
    window.PRICE_CYCLE = 'month';
    window.osPayReq('pro', 'bank');
    await new Promise(r => setTimeout(r, 300));
    window.osPayShell = realShell;
    return seen;
  });
  is(lie.length === 1, '  저장이 실패해도 화면이 하나 선다');
  is(lie.length === 1 && !/확인 요청이 접수되었습니다/.test(lie[0].txt),
    '  ★★ 못 남겼으면 <b>「접수되었습니다」 라 하지 않는다</b> (1번)');
  is(lie.length === 1 && /접수되지 않았습니다/.test(lie[0].txt),
    '  <b>안 됐다고 또렷이</b> 말한다');
  is(lie.length === 1 && /운영자에게 직접 알려/.test(lie[0].txt),
    '  무엇을 해야 하는지 알려 준다 (돈은 이미 나갔을 수 있습니다)');

  /* ⑨ ★ 진짜 결제를 안 불렀나 — <b>헛적힌 줄을 두지 않습니다</b> (8번).
       처음에 is(true, …) 로 적어 두었는데 그것은 <b>안 울리는 알람</b>입니다.
       이제 ⓐ 바깥으로 나간 부름을 세고 ⓑ 앱 글에 charge-due 를 보내는 자리가 없는지 봅니다. */
  const outside = await pg.evaluate(() => (window.__NET || []).slice());
  const dueOut = outside.filter(u => /charge-due|toss-billing/.test(u));
  is(dueOut.length === 0, '  브라우저가 결제 서버를 <b>한 번도 안 불렀다</b> (' + outside.length + '번 중 ' + dueOut.length + ')');
  is(!/action["']? *: *["']charge-due/.test(IX) && !/"action":"charge-due/.test(IX),
    '  ★★ 앱이 <b>charge-due 를 보내지 않는다</b> — 그것은 크론만 부릅니다 (진짜 결제가 납니다)');

  await br.close(); srv.close();
  console.log('\n' + '─'.repeat(30));
  if (bad) { console.log('✗ 결제 길 점검 — ' + bad + '가지가 어긋났습니다 (' + n + '가지 중).'); process.exit(1); }
  console.log('✓ ' + n + '가지 통과 — 결제수단마다 길이 끝까지 가고, 화면이 거짓말하지 않습니다.');
})().catch(e => { console.log('✗ 터졌습니다 — ' + (e && e.message)); process.exit(1); });
