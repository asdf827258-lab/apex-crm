/* check-c6edu.js — 🎓 600클럽 맨 위 「교육」 · 📜 단계 줄 「증권전달」 (판 X979)

   사장님 말씀 (2026-12-16) 「600클럽 띄어주는거에서 증권전달 칸이 없었어 , 그리고 교육 일정도 만들어서 교육 점수도
   넣어줘야 하는데 교육을 맨 위에 올리고 체크할 수 있도록 해줘」 → 고르신 것 「교육 1번 참석 = 10P」 · 「600클럽에서 새로 적기」.

   재는 것 (폰 390×844 · 견본 서버는 check-crmsave 의 것 · 가짜 이름)
     [1] 🎓 교육 칸이 600클럽 화면 <b>맨 위</b> — 오늘 점수 줄보다 위
     [2] ★★ 오늘 교육 ✓ 하나 = 오늘 점수 +10P · 이번 달 +10P · 다시 누르면 빠짐 · 머리 「참석 n / m」
     [3] ★ 다가오는 날 교육은 볼 수만 — ✓ 단추가 안 섬(지난 · 다음 날 ✓ 로 점수를 만들지 않음)
     [4] ★ 자비스 권유 — 오늘 안 간 교육이 있으면 맨 앞 줄 「🎓 교육 n번 참석」
     [5] 일정 넣기 — 날짜 · 시각 · 이름을 적고 누르면 목록에 서고 내 설정(apex_c6edu_v1)에 담김 · 이름이 비면 안 담김 · ✕ 로 지움
     [6] ★★ 단계 줄에 증권전달 칸 — 증권 전달일이 없으면 단계만 바꾸지 않고 DB 통합 CRM 고치기 창(날짜 칸)을 엶 · 서버에 안 씀
     [7] 누르는 것 44px 이상 · 글 13px 이상 · 콘솔 에러 0건
     [8] ★★ 판 X1122 — 300클럽(위촉 6개월 이내)이면 교육 점수는 포스터대로(반나절 5 · 종일 15 · 행사 15) · 600클럽은 10P 그대로 */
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

  for (const [w, h, label, hr] of [[390, 844, '폰 · 아침 9:30', 0]]) {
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
    await page.addStyleTag({ content: '#arBriefOvl,#mcPop,#owOvl,#osGuideOvl{display:none!important}' });
    await page.evaluate(() => { try { localStorage.removeItem('apex_cuw_open_v1'); } catch (e) {} });
    await page.evaluate(() => { try { owClose(); } catch (e) {} });
    const TD = await page.evaluate(() => { go('c600'); return HOME_V2.c6Plan() ? HOME_V2.c6Plan().td : ''; });
    is(/^\d{4}-\d{2}-\d{2}$/.test(TD), '오늘 권유가 섰다 — ' + TD);
    const nxt = (() => { const d = new Date(TD + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + 3); return d.toISOString().slice(0, 10); })();
    await page.evaluate(([td, nx]) => {
      localStorage.setItem('apex_c6edu_v1', JSON.stringify([{ id: 'e1', d: td, tm: '14:00', t: '손해보험 트렌드' }, { id: 'e2', d: td, tm: '', t: 'TA 콜 연습' }, { id: 'e3', d: nx, tm: '09:30', t: '상담 롤플레잉' }]));
      go('c600');
    }, [TD, nxt]);
    await page.waitForFunction(() => document.querySelector('#c6pg .c6ed'), null, { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(500);
    const read = () => page.evaluate(() => {
      const b = document.getElementById('c6pg'), ed = b.querySelector('.c6ed'), num = s => +(String(s || '').match(/(\d+)\s*\//) || [])[1];
      const mon = b.querySelector('.c6m-h span');
      return { first: (() => { const q = b.querySelector('.c6pg-q'); return !!(ed && q && (ed.compareDocumentPosition(q) & 4)); })(),
        today: num(b.querySelector('[data-ask=오늘600]').textContent), mon: mon ? num(mon.textContent) : NaN,
        head: (b.querySelector('[data-ask=교육600]') || {}).textContent || '',
        rows: [...ed.querySelectorAll('.c6ed-r')].map(r => ({ t: r.querySelector('b').textContent, up: !!r.closest('.c6ed-up'), ck: [...r.querySelectorAll('.mini')].filter(m => !m.classList.contains('x')).map(m => m.textContent) })),
        adv: [...b.querySelectorAll('.c6s-r > div span')].map(e => e.textContent.trim()),
        small: [...ed.querySelectorAll('button,input')].filter(e => e.getBoundingClientRect().height < 44).length,
        tiny: [...ed.querySelectorAll('*')].filter(e => [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(e).fontSize) < 13).length };
    });
    let a = await read();
    /* [1] */
    is(a.first, '[1] 🎓 교육 칸이 맨 위 — 오늘 점수 줄보다 위');
    /* [3] */
    const up = a.rows.filter(r => r.up), td = a.rows.filter(r => !r.up);
    is(td.length === 2 && td.every(r => r.ck.length === 1 && /참석/.test(r.ck[0])), '[2] 오늘 교육 두 줄마다 참석 ✓ 단추 — ' + JSON.stringify(td));
    is(up.length === 1 && up[0].ck.length === 0, '[3] 다가오는 날 교육은 ✓ 단추가 안 섬 — ' + JSON.stringify(up));
    /* [4] */
    is(/^🎓 교육 2번 참석/.test(a.adv[0] || ''), '[4] 자비스 권유 맨 앞 「🎓 교육 2번 참석」 — ' + a.adv.join(' | '));
    /* [2] */
    const t0 = a.today, m0 = a.mon;
    await page.evaluate(() => HOME_V2.c6EdCk('e1')); await page.waitForTimeout(400);
    let b1 = await read();
    is(b1.today === t0 + 10 && b1.mon === m0 + 10, '[2] ✓ 하나 = 오늘 +10P · 이번 달 +10P — 오늘 ' + t0 + '→' + b1.today + ' · 달 ' + m0 + '→' + b1.mon);
    is(/참석 1 \/ 2/.test(b1.head) && /\+10P/.test(b1.head), '[2] 머리 「참석 1 / 2 · +10P」 — ' + b1.head);
    is(/^🎓 교육 1번 참석/.test(b1.adv[0] || ''), '[4] ✓ 뒤 권유는 남은 교육만 — ' + b1.adv[0]);
    const kept = await page.evaluate(td => { const k = Object.keys(localStorage).find(x => x.indexOf('apex_c6_day_') === 0 && x.slice(-10) === td); const o = k ? JSON.parse(localStorage.getItem(k)) : null; return o && o.ed ? o.ed : null; }, TD);
    is(!!kept && kept.e1 && kept.e1[0] === 1, '[2] ✓ 는 그날 한 줄(apex_c6_day_ · ed)에 담김 — 폰 · PC 가 같이 봄');
    await page.evaluate(() => HOME_V2.c6EdCk('e3')); await page.waitForTimeout(300);
    let b2 = await read();
    is(b2.today === b1.today, '[3] 다가오는 날 교육은 불러 ✓ 해도 점수가 안 늘어남 — ' + b2.today);
    /* 다른 기기에서 다른 날 ✓ 가 실려 와도(그날 한 줄에 e3 가 섞여도) 오늘 점수엔 오늘 교육만 */
    await page.evaluate(td => { const k = Object.keys(localStorage).find(x => x.indexOf('apex_c6_day_') === 0 && x.slice(-10) === td); const o = JSON.parse(localStorage.getItem(k)); o.ed.e3 = [1, Date.now()]; localStorage.setItem(k, JSON.stringify(o)); go('c600'); }, TD);
    await page.waitForTimeout(400);
    b2 = await read();
    is(b2.today === b1.today, '[3] 그날 한 줄에 다른 날 교육 ✓ 가 섞여 와도 오늘 교육만 셈 — ' + b2.today);
    await page.evaluate(() => HOME_V2.c6EdCk('e1')); await page.waitForTimeout(400);
    b2 = await read();
    is(b2.today === t0 && b2.mon === m0, '[2] 다시 누르면 빠짐 — 오늘 ' + b2.today + ' · 달 ' + b2.mon);
    /* [5] */
    await page.fill('#c6edN', ''); await page.evaluate(() => document.querySelector('.c6ed-add .mini').click()); await page.waitForTimeout(300);
    let L = await page.evaluate(() => JSON.parse(localStorage.getItem('apex_c6edu_v1') || '[]').length);
    is(L === 3, '[5] 이름이 비면 안 담김 — ' + L + '개');
    await page.fill('#c6edD', TD); await page.fill('#c6edT', '16:30'); await page.fill('#c6edN', '보장분석 실습'); await page.evaluate(() => document.querySelector('.c6ed-add .mini').click()); await page.waitForTimeout(400);
    const c = await page.evaluate(() => ({ L: JSON.parse(localStorage.getItem('apex_c6edu_v1') || '[]'), rows: [...document.querySelectorAll('#c6pg .c6ed-r b')].map(e => e.textContent) }));
    is(c.L.length === 4 && c.L.some(e => e.t === '보장분석 실습' && e.tm === '16:30' && e.d === TD) && c.rows.indexOf('보장분석 실습') >= 0, '[5] 넣은 교육이 목록에 서고 내 설정에 담김 — ' + c.rows.join(' · '));
    a = await read();
    is(/참석 0 \/ 3/.test(a.head), '[5] 오늘 교육 수가 셋으로 — ' + a.head);
    const id4 = c.L.find(e => e.t === '보장분석 실습').id;
    await page.evaluate(id => HOME_V2.c6EdDel(id), id4); await page.waitForTimeout(300);
    L = await page.evaluate(() => JSON.parse(localStorage.getItem('apex_c6edu_v1') || '[]').length);
    is(L === 3, '[5] ✕ 로 지움 — ' + L + '개');
    /* [7] */
    a = await read();
    is(a.small === 0 && a.tiny === 0, '[7] 교육 칸 — 누르는 것 44px · 글 13px 이상 (작은 것 ' + a.small + ' · 잔 글 ' + a.tiny + ')');
    /* [8] 🌱 판 X1122 — 300클럽(위촉 6개월 이내)이면 교육 점수는 포스터대로: 반나절 5P · 종일 15P · 행사(CIS) 15P */
    await page.evaluate(td => {
      const d = new Date(td + 'T00:00:00Z'); d.setUTCMonth(d.getUTCMonth() - 2);
      localStorage.setItem('apex_c6_start_v1', d.toISOString().slice(0, 10));
      localStorage.setItem('apex_c6edu_v1', JSON.stringify([{ id: 'f1', d: td, tm: '09:00', t: '신입 종일 과정', k: 'full' }, { id: 'f2', d: td, tm: '', t: '예전 일정(길이 없음)' }]));
      go('c600');
    }, TD);
    await page.waitForTimeout(500);
    let s0 = await read();
    const s0rows = await page.evaluate(() => [...document.querySelectorAll('#c6pg .c6ed-r .c6ed-k')].map(e => e.textContent));
    const sel = await page.evaluate(() => [...document.querySelectorAll('#c6edK option')].map(o => o.textContent));
    is(s0rows.join('|') === '종일 15P|반나절 5P' && sel.join('|') === '반나절 5P|종일 15P|행사 · CIS 15P', '[8] 300클럽 — 일정마다 길이 · 점수가 섬(길이 없는 예전 일정은 반나절 5P) · 넣을 때 고르는 칸 — ' + s0rows.join(' · ') + ' / ' + sel.join(' · '));
    const sAdv = await page.evaluate(() => { const r = document.querySelector('#c6pg .c6s-r > div'); return r ? r.textContent.replace(/\s+/g, ' ').trim() : ''; });
    is(/^🎓 교육 2번 참석\s*\+20P/.test(sAdv), '[8] 권유 맨 앞 「🎓 교육 2번 참석 +20P」(15 + 5) — ' + sAdv);
    await page.evaluate(() => HOME_V2.c6EdCk('f1')); await page.waitForTimeout(400);
    let s1 = await read();
    is(s1.today === s0.today + 15 && s1.mon === s0.mon + 15 && /\+15P/.test(s1.head), '[8] 종일 ✓ = +15P — 오늘 ' + s0.today + '→' + s1.today + ' · 달 ' + s0.mon + '→' + s1.mon + ' · ' + s1.head);
    await page.evaluate(() => HOME_V2.c6EdCk('f2')); await page.waitForTimeout(400);
    let s2 = await read();
    is(s2.today === s1.today + 5 && /\+20P/.test(s2.head), '[8] 반나절 ✓ = +5P — ' + s2.today + ' · ' + s2.head);
    await page.fill('#c6edD', TD); await page.fill('#c6edN', 'CIS 행사'); await page.selectOption('#c6edK', 'event'); await page.evaluate(() => document.querySelector('.c6ed-add .mini').click()); await page.waitForTimeout(400);
    const sL = await page.evaluate(() => JSON.parse(localStorage.getItem('apex_c6edu_v1') || '[]').find(e => e.t === 'CIS 행사'));
    is(!!sL && sL.k === 'event', '[8] 고른 길이가 일정에 담김 — ' + JSON.stringify(sL));
    await page.evaluate(() => { localStorage.removeItem('apex_c6_start_v1'); go('c600'); }); await page.waitForTimeout(500);
    let s3 = await read();
    const s3k = await page.evaluate(() => ({ k: document.querySelectorAll('#c6pg .c6ed-k').length, sel: !!document.getElementById('c6edK') }));
    is(s3.today === s2.today - 20 + 20 && /\+20P/.test(s3.head) && s3k.k === 0 && !s3k.sel, '[8] 위촉일을 지우면(600클럽) 다시 한 번 10P — 둘 ✓ = +20P · 길이 칸 안 섬 — ' + s3.head);
    await page.evaluate(([td, nx]) => {
      localStorage.setItem('apex_c6edu_v1', JSON.stringify([{ id: 'e1', d: td, tm: '14:00', t: '손해보험 트렌드' }, { id: 'e2', d: td, tm: '', t: 'TA 콜 연습' }, { id: 'e3', d: nx, tm: '09:30', t: '상담 롤플레잉' }]));
      go('c600');
    }, [TD, nxt]);
    await page.waitForTimeout(400);
    /* [6] */
    const sg = await page.evaluate(() => [...document.querySelectorAll('#c6pg .c6r-st')].map(e => [...e.querySelectorAll('button')].map(x => x.textContent)));
    is(sg.length > 0 && sg.every(r => r.join(',') === 'TA,AP,PC,증권전달'), '[6] 단계 줄 넷 — ' + JSON.stringify(sg[0]));
    const g6 = await page.evaluate(() => {
      const r = AR.db.find(x => x.id === 'd4'); r.cAt = r.cAt || '2026-10-01';   /* 계약일은 있고 전달일만 없는 분 — 이때도 날짜 창이어야 함 */
      const st0 = r.stage, pa = r.pAt;
      HOME_V2.c6Stg('d4', '증권전달');
      return { st0: st0, pa: pa || '', st1: AR.db.find(x => x.id === 'd4').stage, open: HDB.open, want: HDB.want, id: HDB.id };
    });
    await page.waitForTimeout(300);
    is(!g6.pa && g6.open && g6.want === '증권전달' && g6.id === 'd4' && g6.st1 === g6.st0, '[6] 계약일이 있어도 전달일이 없으면 단계만 안 바꾸고 고치기 창(날짜 칸)을 엶 — ' + JSON.stringify(g6));
    is(hardErr(errs).length === 0, '[7] 콘솔 에러 0건' + (hardErr(errs).length ? ' — ' + hardErr(errs).slice(0, 3).join(' | ') : ''));
    await ctx.close();
  }
  await browser.close(); server.close();
  console.log(bad ? '\n✗ ' + bad + '개 어긋남' : '\n🎓 600클럽 교육 · 증권전달 점검 통과');
  process.exit(bad ? 1 : 0);
})();
