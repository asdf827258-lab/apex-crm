/* check-c6day.js — 📅 600클럽 화면이 「오늘 한 판」 으로 서는가 (판 X893)

   사장님 말씀 (2026-12-14) 「오늘 600클럽 한판앱에 넣어줘」 — 목각 docs/mokgak/오늘600.html.
   (2026-12-12 「지역동선하고, 네이버캘린더 연동해서 스케줄 한번에 띄워주고 … 고객에게 전달할 말도 자동으로 … 카카오톡으로」
    → 「알림톡이랑 반자동으로 진행해」)
   새로 세는 곳이 없어야 합니다 (5번) — 이 자는 화면의 수를 <b>앱이 이미 쓰는 한 곳</b>과 견줍니다.

   재는 것 (폰 390×844 · 아침 9:30 · 저녁 5:30 · 견본 서버는 check-crmsave 의 것 · 가짜 이름)
     [1] 칸 차례 — 📅 시간표가 🎯 오늘 권유 위 · 💬 카톡이 📅 이번 달 위
     [2] ★★ 시간표 = 달력(mcalDay) 의 시각 있는 줄 그대로 · 시각 차례 · 약속 이름은 고객 창으로
     [3] ★★ 빈 시간 — 두 시간 넘게 빈 첫 자리에 「11:00 일정 뒤 · 15:00 전까지」(끝나는 시각을 지어 적지 않음) ·
         근처 분 = 오늘 동선 카드(routeData)의 그분들 · 동네를 모르면 「근처」 라고 안 부르고 이름도 안 세움
     [4] ★★ 💬 보낼 것 — 아침: 오늘 약속(약속 글이 서는 단계만 · 지난 약속 빼고) 당일 아침 인사 + 내일 약속 전날 확인 ·
         저녁: 아침 인사는 빠지고 전날 확인만 · 글 = 고객 창 「약속 안내 문자」(cusApptText) 그대로 · 글에 고객 이름 없음
     [5] ★★ 반자동 — 보내기 창이 「보냈다」 고 답해야 보낸 표시 · 닫으면(취소) 안 침 · 다음 분이 이어서 뜸
     [6] ★ 알림톡 — 아직 안 켜졌다고 말하고, 보낸 척하지 않음
     [7] 누르는 것 44px 이상 · 글 13px 이상 · 콘솔 에러 0건 */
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
const TMR = new Date(CLK.msOf(8) + 86400000).toISOString().slice(0, 10);
/* 오늘 11:00(AP) · 15:00(미접촉 — 약속 글이 안 서는 단계) · 19:00(TA) · 내일 14:00(PC) */
const FIVE = "dbs:[D('d1','홍길동','TA'),Object.assign(D('d2','홍길순','미접촉'),{next_appt:'" + DAYISO + "T15:00:00'}),Object.assign(D('d3','김견본','AP'),{next_appt:'" + DAYISO + "T11:00:00'}),Object.assign(D('d4','이견본','PC'),{client_id:'c1',next_appt:'" + TMR + "T14:00:00'}),Object.assign(D('d5','박견본','TA'),{next_appt:'" + DAYISO + "T19:00:00'})]";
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

  for (const [w, h, label, hr] of [[390, 844, '폰 · 아침 9:30', 0], [390, 844, '폰 · 저녁 5:30', 8]]) {
    head(`[${w}×${h}] ${label}`);
    const ctx = await browser.newContext(CLK.ctxOpt({ viewport: { width: w, height: h }, hasTouch: w < 500 }));
    await CLK.pin(ctx, hr);
    /* 자동 점검 브라우저는 예전 화면을 봅니다(home-v2 robot) — 이 기기는 새 화면을 고른 것으로 */
    await ctx.addInitScript(() => { try { localStorage.setItem('apex_home_v2', '1'); } catch (e) {} });
    /* 🤖 판 X898 — 알림톡 상태 함수 대신 답합니다: 아침 판은 「덜 갖춰짐」, 저녁 판은 「다 갖춰짐」 */
    const ALIM_REPLY = hr === 0
      ? { ok: true, ready: false, miss: ['카카오톡 채널 번호(config/alimtalk.json pfId · KA01PF…)', '카카오 검수를 통과한 틀 번호(config/alimtalk.json eve.templateId · KA01TP…)'], on: false, name: true, plan: { go: [], skip: [] }, sentToday: null, hourKst: 18 }
      : { ok: true, ready: true, miss: [], on: false, name: true, plan: { go: [{ db: 'd4', when: '내일 오후 2시' }], skip: [] }, sentToday: 0, hourKst: 18 };
    let alimHits = 0;
    await ctx.route('**://**', r => {   /* 바깥은 끊습니다(check-netblock) — 견본 서버와 이 통의 파일만 */
      const u = r.request().url();
      if (/\/\.netlify\/functions\/alimtalk$/.test(u)) { alimHits++; return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(ALIM_REPLY) }); }
      if (/supabase-js/.test(u)) return r.fulfill({ status: 200, contentType: 'text/javascript', body: STUB });
      if (u.indexOf(BASE) === 0) return r.continue();
      return r.abort();
    });
    const page = await ctx.newPage(), errs = [];
    page.on('pageerror', e => errs.push(String(e && e.message || e)));
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await page.goto(BASE + '/app/?go=home');
    await page.waitForFunction(() => window.AR && AR.loaded && (AR.db || []).length >= 5 && document.querySelector('.hv2'), null, { timeout: 60000 }).catch(() => {});
    await page.waitForTimeout(600);
    await page.addStyleTag({ content: '#arBriefOvl,#mcPop{display:none!important}' });
    await page.evaluate(() => { try { localStorage.removeItem('apex_cuw_open_v1'); } catch (e) {} });
    const open = async () => { await page.evaluate(() => { try { cusOverClose(); } catch (e) {} }); await page.waitForTimeout(250);
      await page.evaluate(() => cusGo({ db: 'd4' })); await page.waitForFunction(() => document.querySelector('#cusOver.on #cusWin #cuwCompose'), null, { timeout: 8000 }).catch(() => {}); await page.waitForTimeout(300); };
    await open();
    await open();
    const shot = () => page.evaluate(() => {
      const b = document.getElementById('c6pg'); if (!b) return null;
      const tl = b.querySelector('.c6tl'), kk = b.querySelector('.c6kk'), gap = tl && tl.querySelector('.c6gap');
      return { secs: [...b.querySelectorAll('.c6pg-sec h3')].map(e => e.textContent.trim()),
        rows: tl ? [...tl.querySelectorAll('.c6tl-i')].map(e => ({ hm: e.querySelector('.hm').textContent, nm: e.querySelector('b').textContent, go: e.getAttribute('onclick') || '' })) : [],
        gap: gap ? { head: gap.querySelector('b').textContent, who: [...gap.querySelectorAll('.who .mini.b')].map(x => x.textContent) } : null,
        kk: kk ? [...kk.querySelectorAll('.c6kk-r')].map(e => ({ nm: e.querySelector('b').textContent, s: e.querySelector('span').textContent, done: e.classList.contains('done') })) : null,
        al: kk ? (kk.querySelector('.c6kk-al') || {}).textContent || '' : '', kkTxt: kk ? kk.textContent : '',
        small: [...b.querySelectorAll('.c6tl button,.c6kk button')].filter(e => e.getBoundingClientRect().height < 44).length,
        tiny: [...b.querySelectorAll('.c6tl *,.c6kk *')].filter(e => [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(e).fontSize) < 13).length };
    });
    await page.evaluate(() => { try { localStorage.removeItem('apex_c6kk_v1'); } catch (e) {} go('c600'); });
    await page.waitForFunction(() => document.querySelector('#c6pg .c6tl') && document.querySelector('#c6pg .c6kk'), null, { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(800);
    let s = await shot();
    const am = hr === 0;
    /* [1] */
    const ix = k => s.secs.findIndex(t => t.indexOf(k) >= 0);
    is(!!s && ix('시간표') >= 0 && ix('시간표') < ix('오늘 권유') && ix('카톡') >= 0 && ix('카톡') < ix('이번 달'), '[1] 칸 차례 — ' + (s && s.secs.join(' · ')));
    /* [2] 달력 한 곳과 견줌 */
    const cal = await page.evaluate(() => mcalDay(mcalItems(), mcalToday()).filter(z => z && z.k !== 'rt' && /^\d{1,2}:\d{2}/.test(String(z.s || ''))).map(z => String(z.s).slice(0, 5)).sort());
    is(JSON.stringify(s.rows.map(r => r.hm)) === JSON.stringify(cal), '[2] 시간표 = 달력의 시각 있는 줄 그대로 · 시각 차례 — ' + s.rows.map(r => r.hm + ' ' + r.nm).join(' · ') + ' / 달력 ' + cal.join(','));
    is(s.rows.filter(r => /견본|길순/.test(r.nm)).every(r => /HOME_V2\.crm\('d\d'/.test(r.go)), '[2] 약속 줄을 누르면 그분 고객 창으로 (배정 줄 번호)');
    /* [3] */
    const rd = await page.evaluate(() => { const L = HOME_V2 && typeof HOME_V2.c6NearIds === 'function' ? HOME_V2.c6NearIds() : null; return L; });
    is(!!s.gap && /^11:00 일정 뒤 · 15:00 전까지/.test(s.gap.head), '[3] 빈 시간 — 두 시간 넘게 빈 첫 자리 · 시작 시각만으로 — ' + (s.gap && s.gap.head));
    is(!!s.gap && !/11:50|12:00 부터/.test(s.gap.head), '[3] 끝나는 시각을 지어 적지 않음');
    is(!!rd && rd.length > 0 && s.gap.who.length === rd.length && s.gap.who.length <= 3, '[3] 근처 분 = 오늘 동선 카드의 그분들 — ' + (s.gap && s.gap.who.join(',')) + ' / 동선 ' + JSON.stringify(rd));
    /* [4] */
    const want = am ? ['박견본 오늘 19:00 아침 인사', '김견본 오늘 11:00 아침 인사', '이견본 내일 14:00 전날 확인'] : ['이견본 내일 14:00 전날 확인'];
    const got = (s.kk || []).map(r => r.nm.replace('님', '') + ' ' + (r.s.indexOf('오늘') === 0 ? '오늘' : '내일') + ' ' + (r.s.match(/\d{2}:\d{2}/) || [''])[0] + ' ' + (/아침 인사/.test(r.s) ? '아침 인사' : /전날 확인/.test(r.s) ? '전날 확인' : r.s));
    is(want.slice().sort().join('|') === got.slice().sort().join('|'), '[4] ' + (am ? '아침' : '저녁') + ' — 보낼 것 ' + got.join(' · '));
    is(!got.some(x => /홍길순/.test(x)), '[4] 약속 글이 안 서는 단계(미접촉)는 안 넣음');
    const tx = await page.evaluate(() => { const L = HOME_V2.c6KkData(); return L.map(x => { const row = hdbRow(x.db), A = APEX_STAGE.apptOf(row.stage), i = A.findIndex(a => a.t === x.t);
      const me = cusMeOf(OS.profile && OS.profile.id, OS.profile && OS.profile.name), pl = '';
      return { same: x.text === cusApptText(row.stage, i, me, x.ds, x.hm, pl).text, nmIn: /견본|길동님|길순/.test(x.text.replace(/홍길동입니다|홍길동 드림/g, '')) }; }); });
    is(tx.length > 0 && tx.every(x => x.same), '[4] 글 = 고객 창 「약속 안내 문자」(cusApptText) 그대로 — ' + tx.length + '건');
    is(tx.every(x => !x.nmIn), '[4] 글 속에 고객 이름 없음(「고객님」)');
    /* [6] */
    is((am ? /아직 안 켜졌/.test(s.al) : /저녁 18시에 저절로/.test(s.al) && /꺼져 있어요/.test(s.al)) && !/보냈습니다|자동으로 보냈|발송 완료/.test(s.kkTxt), '[6] 알림톡 — ' + (am ? '덜 갖춰졌으면 「아직 안 켜졌다」' : '갖춰져도 켜기 전엔 「꺼져 있어요」') + ' · 보낸 척 안 함');
    /* [7] */
    is(s.small === 0, '[7] 누르는 것 44px 이상' + (s.small ? ' — ' + s.small + '개' : ''));
    is(s.tiny === 0, '[7] 글 13px 이상' + (s.tiny ? ' — ' + s.tiny + '곳' : ''));
    if (am) {
      /* [8] 🤖 알림톡 — 덜 갖춰진 판: 모자란 것을 이름으로 · 줄은 모두 직접 보내기 */
      const k = await page.evaluate(() => { const b = document.querySelector('#c6pg .c6kk'); return { miss: [...b.querySelectorAll('.c6al-miss li')].map(x => x.textContent), auto: b.querySelectorAll('.c6kk-r.auto').length, eve: HOME_V2.c6KkData().filter(x => /:eve$/.test(x.key)).length }; });
      await page.evaluate(() => HOME_V2.c6Alim('on')); await page.waitForTimeout(300);
      const k3 = await page.evaluate(() => ({ auto: document.querySelectorAll('#c6pg .c6kk-r.auto').length, al: document.querySelector('#c6pg .c6kk-al').textContent }));
      is(k.miss.length === 2 && /채널 번호/.test(k.miss[0]) && /틀 번호/.test(k.miss[1]) && k.auto === 0, '[8] 덜 갖춰졌으면 모자란 ' + k.miss.length + '가지를 이름으로 적음');
      is(k.eve > 0 && k3.auto === 0 && /미리 켜 두셨어요/.test(k3.al) && /한 통도 안 가요/.test(k3.al), '[8] 미리 켜도 갖춰지기 전엔 줄을 알림톡으로 안 돌림(보낸 척 안 함)');
      await page.evaluate(() => HOME_V2.c6Alim('on'));
    }
    if (am) {
      /* [5] 반자동 — 보내기 창을 흉내: 처음은 닫기(취소) · 다음은 보냄 */
      await page.evaluate(() => { window.__sh = []; window.__ans = 'no';
        Object.defineProperty(navigator, 'share', { configurable: true, value: o => { __sh.push(o.text); return __ans === 'ok' ? Promise.resolve() : Promise.reject(new Error('AbortError')); } }); });
      await page.evaluate(() => HOME_V2.c6KkNext()); await page.waitForTimeout(500);
      const first = await page.evaluate(() => (document.getElementById('c6kkTx') || {}).value || '');
      await page.evaluate(() => { document.getElementById('c6kkTx').value += '\n(고친 줄)'; HOME_V2.c6KkSend('share'); }); await page.waitForTimeout(400);
      s = await shot();
      is(s.kk.filter(r => r.done).length === 0, '[5] 보내기 창을 닫으면(취소) 보낸 표시 안 함');
      await page.evaluate(() => { __ans = 'ok'; HOME_V2.c6KkSend('share'); }); await page.waitForTimeout(700);
      const after = await page.evaluate(() => ({ sent: __sh.slice(-1)[0] || '', next: (document.getElementById('c6kkTx') || {}).value || '', open: !!document.querySelector('#hv2Sheet.on #c6kkSh') }));
      s = await shot();
      is(/\(고친 줄\)$/.test(after.sent) && after.sent.indexOf(first) === 0, '[5] 고친 글 그대로 보내기 창에 담김');
      is(s.kk.filter(r => r.done).length === 1, '[5] 보냈다고 답하면 그 분만 ✓ 보냄 — ' + s.kk.filter(r => r.done).map(r => r.nm).join(','));
      is(after.open && after.next && after.next !== first, '[5] 다음 분이 이어서 뜸');
      /* [3] 동네를 모르면 */
      await page.evaluate(() => { AR.db.forEach(r => { r.region = ''; r.dong = ''; }); c6PgPaint(); });
      await page.waitForTimeout(300); s = await shot();
      is(!!s.gap && s.gap.who.length === 0 && /비어 있어요/.test(s.gap.head), '[3] 동네를 모르면 근처 이름을 안 세움');
      const gt = await page.evaluate(() => (document.querySelector('#c6pg .c6gap') || {}).textContent || '');
      is(/동네가 적힌 분이 없어/.test(gt) && !/가는 김에 걸 분|추천 동선/.test(gt), '[3] 「근처」 라고 부르지 않고 지역 동선을 안내');
      /* 약속도 동네도 없으면 동선 카드는 「동네 모름」 추천 셋(recAny)을 세웁니다 — 그 셋을 「근처」 라고 부르면 안 됩니다 */
      await page.evaluate(() => { AR.db.forEach(r => { r.appt = null; r.next_appt = null; r.appt_at = null; }); c6PgPaint(); });
      await page.waitForTimeout(300); s = await shot();
      const any = await page.evaluate(() => ({ ids: HOME_V2.c6NearIds(), card: (document.querySelector('#c6pg .c6gap') || {}).textContent || '' }));
      is(any.ids.length === 0 && s.gap && s.gap.who.length === 0 && /동네가 적힌 분이 없어/.test(any.card), '[3] 약속도 동네도 없으면 「동네 모름」 추천을 근처로 안 세움' + (any.ids.length ? ' — ' + any.ids.join(',') : ''));
    }
    if (!am) {
      /* [8] 🤖 알림톡 — 다 갖춰진 판: 켜기 · 내일 약속 줄은 저녁 알림톡으로 · 빼기 · 되돌리기 */
      await page.evaluate(() => c6PgPaint()); await page.waitForTimeout(200);
      const k0 = await page.evaluate(() => { const k = document.querySelector('#c6pg .c6kk'); const sw = k.querySelector('.c6al-sw');
        return { al: k.querySelector('.c6kk-al').textContent, sw: sw ? sw.textContent : '', rows: [...k.querySelectorAll('.c6kk-r')].map(r => r.querySelector('.mini').textContent) }; });
      is(/저녁 18시에 저절로/.test(k0.al) && /꺼져 있어요 — 켜면 오늘 저녁 1분께/.test(k0.al) && k0.sw === '켜기' && k0.rows.every(t => /보내기|보냄/.test(t)), '[8] 다 갖춰져도 <b>꺼진 것이 기본</b> — 켜기 단추 · 줄은 그대로 직접 보내기 — ' + k0.rows.join(','));
      await page.evaluate(() => HOME_V2.c6Alim('on')); await page.waitForTimeout(300);
      const k1 = await page.evaluate(() => { const k = document.querySelector('#c6pg .c6kk'); return { al: k.querySelector('.c6kk-al').textContent, hd: (k.querySelector('.c6kk-hd') || {}).textContent || '',
        rows: [...k.querySelectorAll('.c6kk-r')].map(r => ({ auto: r.classList.contains('auto'), b: r.querySelector('.mini').textContent, s: r.querySelector('span').textContent })), pref: HOME_V2.c6AlimState().pref }; });
      is(k1.pref.on === 1 && /오늘 저녁 1분께 갑니다/.test(k1.al) && k1.rows.length && k1.rows.every(r => r.auto && r.b === '빼기' && /🤖 저녁 알림톡/.test(r.s)) && /0 \/ 0건/.test(k1.hd), '[8] 켜면 내일 약속 줄은 「🤖 저녁 알림톡」 · 빼기 — 직접 보낼 것에서 빠짐 — ' + k1.hd.trim());
      await page.evaluate(() => HOME_V2.c6KkNext()); await page.waitForTimeout(300);
      is(!(await page.evaluate(() => !!document.querySelector('#hv2Sheet.on #c6kkSh'))), '[8] 「한 분씩 차례로」 는 알림톡으로 가는 분을 건너뜀(두 번 안 감)');
      await page.evaluate(() => HOME_V2.c6Alim('off', 'd4')); await page.waitForTimeout(300);
      const k2 = await page.evaluate(() => { const k = document.querySelector('#c6pg .c6kk'), r = k.querySelector('.c6kk-r'); return { b: r.querySelector('.mini').textContent, back: !!r.querySelector('.c6al-back'), s: r.querySelector('span').textContent, off: HOME_V2.c6AlimState().pref.off }; });
      is(k2.b === '💬 보내기' && k2.back && /알림톡에서 뺌/.test(k2.s) && k2.off.indexOf('d4') >= 0, '[8] 빼면 그분만 직접 보내기로 · 「알림톡으로 되돌리기」 · 내 설정(kv.alim.off)에 담김');
      s = await shot();
      is(s.small === 0 && s.tiny === 0, '[8] 알림톡 칸도 누르는 것 44px · 글 13px 이상');
    }
    is(alimHits === 1, '[8] 알림톡 상태는 화면이 몇 번 다시 그려져도 <b>한 번만</b> 물음(7번) — ' + alimHits + '번');
    is(hardErr(errs).length === 0, '[7] 콘솔 에러 0건' + (hardErr(errs).length ? ' — ' + hardErr(errs).slice(0, 3).join(' | ') : ''));
    await ctx.close();
  }
  await browser.close(); server.close();
  console.log(bad ? '\n✗ ' + bad + '개 어긋남' : '\n📅 오늘 한 판 점검 통과');
  process.exit(bad ? 1 : 0);
})();
