/* check-todaycrm.js — ✏️ 「오늘」 의 고객 이름을 누르면 <b>그분 DB 통합 CRM 창</b>이 오늘 위에 뜨는가 (판 X740)

   사장님 말씀 (2026-12-04 · 12-05)
     「처음 홈에서 고객 제대로 안될거면 DB통합CRM에서 수정하고, 오늘에서 바로 변경 가능하도록」
     「응 절대 이 부분 문제 없게하고」

   ⚠ check-crmsave [8] 은 견본 오늘 화면(단추 둘)으로 잽니다. 여기서는 <b>진짜 앱(app/index.html) · 진짜 새 오늘(home-v2.js) ·
     진짜 DB 통합 CRM(db-crm.html 틀)</b>을 견본 서버(가짜 이름 다섯 분)로 로그인시켜 띄우고, 오늘 화면에 뜬
     <b>이름 단추를 하나도 빼지 않고</b> 실제 마우스로 눌러 봅니다. 견본 서버는 check-crmsave 의 것을 그대로 씁니다(5번).

   재는 것 (폰 390 · 넓은 화면 1280)
     [1] 진짜 앱이 견본 계정으로 서고 새 오늘 화면(.hv2)에 이름 단추가 있다 — 오늘 약속 카드 포함
     [2] ★★ 이름 단추마다 → 그분 고객 창 하나(판 X743 · 고객 창 하나) → ✏️ 고치기 → 그 위에 그분 ✏️ DB 수정 창 → 닫으면 고객 창 → ← 돌아가기 → 오늘
     [3] ★★ 오늘 약속 카드 이름(달력 줄)도 그분 창 — 예전엔 번호가 비어 「이분 자세히」 로 갔습니다(판 X740)
     [4] ★  그 창의 「저장」 자리 맨 위가 CRM 틀(가리는 것 없음) · 마우스로 눌러 dbs 에 그대로 들어감 · 고객 창 → 오늘로 돌아옴
     [5] ★  창이 떠 있을 때 다른 화면으로 가면(go) 창도 덮개도 같이 걷힌다
     [6] 콘솔 에러 0건
     [7] ★★ 이어진 분(배정 줄 d4 ↔ 고객 365일 c1 · 판 X762) — 이름 → 고객 365일 고객 창 → 맨 아래 「✏️ CRM 칸 고치기」 →
          그분 ✏️ DB 수정 창 → 마우스로 저장(dbs) → 고객 창 그대로 → ← 돌아가기 → 오늘
     [8] ★  홈 배정 줄의 「✏️ 고치기」 · 지역 동선의 「📮 지역 적기」 도 같은 CRM 수정 창(crmSoloOpen · 판 X762) · 못 열면 예전 홈 고치기 창(hdbOpen)
     ※ 「이분 자세히」 · 「📞 번호 보고 걸기」 도 이름과 같은 길(HOME_V2.crm) — [1] · [2] 가 이름 단추와 같이 셉니다(판 X762).
        고객 365일 분(배정 줄 없음) 단추는 번호 없이 crm('', key) → 그분 고객 창(hmOpen → navGoCli)이 맞습니다. */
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
const FIVE = "dbs:[D('d1','홍길동','TA'),D('d2','홍길순','미접촉'),Object.assign(D('d3','김견본','AP'),{next_appt:'" + DAYISO + "T10:00:00.000Z'}),Object.assign(D('d4','이견본','PC'),{client_id:'c1'}),D('d5','박견본','미접촉')]";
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
  const shotDir = process.env.TODAYCRM_SHOTS || '';

  for (const [w, h, label] of [[390, 844, '폰'], [1280, 800, '넓은 화면']]) {
    head(`[${w}×${h}] ${label}`);
    const ctx = await browser.newContext(CLK.ctxOpt({ viewport: { width: w, height: h }, hasTouch: w < 500 }));
    await CLK.pin(ctx, 8);
    /* 자동 점검 브라우저는 예전 화면을 봅니다(home-v2 robot) — 이 기기는 새 화면을 고른 것으로 */
    await ctx.addInitScript(() => { try { localStorage.setItem('apex_home_v2', '1'); } catch (e) {} });
    /* ★ 주인에게 하루 한 번 <b>3.2초 뒤에 저절로 뜨는 덮개</b>(owMaybe · z=10000)를 재워 둡니다.
       느린 기계에선 덮개를 걷은 <b>뒤에</b> 그 타이머가 터져 단추를 덮고, 그러면 「단추가 없다」 고 울어
       헛것을 잡습니다(8번). 재는 것은 「단추가 서고 눌리는가」 이지 「덮개가 언제 뜨나」 가 아닙니다. */
    await ctx.addInitScript(() => { try { localStorage.setItem('apex_ow_snooze', new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10)); localStorage.setItem('apex_guide_seen_v2', '1'); } catch (e) {} });
    await ctx.route('**://**', r => {   /* 바깥은 끊습니다(check-netblock) — 견본 서버와 이 통의 파일만 */
      const u = r.request().url();
      if (/supabase-js/.test(u)) return r.fulfill({ status: 200, contentType: 'text/javascript', body: STUB });
      if (u.indexOf(BASE) === 0) return r.continue();
      return r.abort();
    });
    const page = await ctx.newPage(), errs = [];
    page.on('pageerror', e => errs.push(String(e && e.message || e)));
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await page.goto(BASE + '/app/?go=home');
    await page.waitForFunction(() => window.AR && AR.loaded && (AR.db || []).length >= 5 && document.querySelector('.hv2'), null, { timeout: 60000 }).catch(() => {});
    await page.waitForTimeout(2500);
    /* 처음 들어온 날에만 뜨는 안내 · 아침 브리핑 · 대표 알림(…Ovl)은 사람이 한 번 닫는 것 — 여기서는 걷고 잽니다 */
    const clearOvl = () => page.evaluate(() => [...document.querySelectorAll('[id$=Ovl]')].forEach(o => o.remove()));
    await clearOvl();
    /* 판 X814 — 600클럽 맞춤 걸 분(앞당긴 분 이름)은 「고객관리 [600클럽]」 을 펴야 섭니다 — 펴고 다섯 분을 셉니다 */
    await page.evaluate(() => { if (!document.querySelector('.hv2 .c6p') && window.HOME_V2 && HOME_V2.c6Fold) HOME_V2.c6Fold(); });
    await page.waitForTimeout(300);

    const NB = await page.evaluate(() => [...document.querySelectorAll('[onclick]')]
      .filter(e => e.getAttribute('onclick').indexOf('HOME_V2.crm(') >= 0 && e.closest('.hv2') && e.getClientRects().length)
      .map(e => ({ t: e.textContent.trim().slice(0, 20), on: e.getAttribute('onclick'), id: (e.getAttribute('onclick').match(/HOME_V2\.crm\('([^']*)'/) || [])[1] || '' })));
    const ids = [...new Set(NB.map(b => b.id))];
    is(NB.length >= 5 && ['d1', 'd2', 'd3', 'd4', 'd5'].every(d => ids.indexOf(d) >= 0),
      '[1] 진짜 앱이 견본 계정으로 서고, 새 오늘 화면에 다섯 분 이름 단추가 모두 있다 — ' + NB.map(b => b.t + '(' + (b.id || '번호 없음') + ')').join(' · '));
    const ap = NB.find(b => b.on.indexOf("'appt:") >= 0);
    is(!!ap && ap.id === 'd3', '[3] 오늘 약속 카드 이름(달력 줄)도 그분 배정 번호를 싣는다 — ' + (ap ? ap.on : '약속 카드 없음'));
    /* 판 X762 — 번호 없는 단추는 고객 365일 분(배정 줄 없음)만 · 그 단추도 아래 [2] 에서 그분 고객 창으로 열리는지 잽니다 */
    const WANT = b => b.id === 'd4' ? 'cli:c1' : (b.id ? b.id : 'cli:*');
    /* 판 X1058 — 짧은 카드(폰 · PC 같은 꼴)는 「이분 자세히」 자리에 「✍ 결과만」(같은 길 · 그분 창이 열려 결과를 누름). 긴 카드는 그대로 「이분 자세히」 */
    is(NB.filter(b => b.id).length >= 5 && NB.some(b => (b.t.indexOf('이분 자세히') === 0 || b.t.indexOf('✍ 결과만') === 0) && b.id),
      '[2] 「이분 자세히」(짧은 카드는 「✍ 결과만」) 도 이름과 같은 길(HOME_V2.crm · 배정 번호를 싣는다)');

    const box = (sel, on) => page.evaluate(([s, o]) => {
      const e = [...document.querySelectorAll(s)].find(x => (o == null || x.getAttribute('onclick') === o) && x.getClientRects().length);
      if (!e) return null;
      /* 고객 창은 머리가 위에 붙어 있어(sticky) — 사람처럼 맨 위(폰은 main 이 굴림)에서 보고, 아래에 있어 안 보일 때만 가운데로 굴림(아래 끝은 폰 아래 띠 뒤) */
      if (e.closest('#cusWin')) { const m = document.getElementById('main'), ob = document.getElementById('cusOverBox'); if (ob) ob.scrollTop = 0; else { if (m) m.scrollTop = 0; window.scrollTo(0, 0); } const q = e.getBoundingClientRect(); if (q.bottom > innerHeight - 70) e.scrollIntoView({ block: 'center' }); }
      else e.scrollIntoView({ block: 'center', inline: 'center' });
      const r = e.getBoundingClientRect(), x = r.left + Math.min(r.width / 2, 40), y = r.top + r.height / 2, t = document.elementFromPoint(x, y);
      return { x, y, hit: !!t && (t === e || e.contains(t)), top: t ? (t.id || t.className || t.tagName) + '' : '' };
    }, [sel, on == null ? null : on]);
    const nameBox = on => box('.hv2 [onclick]', on);
    const st = () => page.evaluate(() => {
      const f = document.getElementById('crmFrame'), w = document.getElementById('cusWin'); let open = [], nm = '';
      try { const d = f && f.contentDocument; open = d ? [...d.querySelectorAll('.modal.open')].map(m => m.id) : []; nm = d ? ((d.getElementById('customerName') || {}).value || '') : ''; } catch (e) {}
      return { solo: document.body.classList.contains('crm-solo'), tab: window.lastTab, over: !!document.querySelector('#cusOver.on #cusWin'), win: w && w.getClientRects().length ? (w.getAttribute('data-db') || ('cli:' + ((window.OSC && OSC.current && OSC.current.id) || ''))) : '', open, nm };
    });
    const fr = () => page.frame({ url: /db-crm\.html/ });
    /* 이름 → 그분 고객 창(#cusWin data-db) */
    const openName = async b => {
      await clearOvl();
      const p = await nameBox(b.on);
      if (!p) return '단추를 다시 못 찾음';
      if (!p.hit) return '단추 위를 다른 것(' + p.top + ')이 덮고 있다';
      await page.mouse.click(p.x, p.y);
      await page.waitForFunction(want => { const w = document.getElementById('cusWin'); if (!w || !w.getClientRects().length) return false;
        if (want.indexOf('cli:') !== 0) return w.getAttribute('data-db') === want;
        const c = window.OSC && OSC.current; return !w.getAttribute('data-db') && !!c && (want === 'cli:*' || 'cli:' + c.id === want); }, WANT(b), { timeout: 15000 }).catch(() => {});
      await page.waitForTimeout(400);   /* 창이 뜨고 손이 닿기까지 */
      return '';
    };
    /* 고객 창의 ✏️ 고치기 → 그분 CRM 창 */
    const openEdit = async id => {
      await clearOvl();
      /* 머리가 자리를 잡을 때까지 기다림(느린 기계 · 최대 15초) — 덮인 채로 굳으면 아래에서 그대로 빨간불
         ★ 3초였는데 2026-12-25 에 CI 에서만 한 번 울었습니다 — 제 자리에선 네 번 다 초록이고 main 도 초록이었습니다.
         이 자가 지키려는 것은 「단추가 서고 눌린다」 이지 「3초 안에」 가 아닙니다 (8번).
         옆에 있는 같은 종류 대기(고객 창이 뜨는 것)가 15초라 거기 맞춥니다. 안 서면 15초 뒤에 그대로 빨간불입니다. */
      await page.waitForFunction(o => {
        const e = [...document.querySelectorAll('#cusWin [onclick]')].find(x => x.getAttribute('onclick') === o);
        if (!e) return false;
        const m = document.getElementById('main'), ob = document.getElementById('cusOverBox'); if (ob) ob.scrollTop = 0; else if (m) m.scrollTop = 0;
        if (e.getBoundingClientRect().bottom > innerHeight - 70) e.scrollIntoView({ block: 'center' });
        const r = e.getBoundingClientRect(), t = document.elementFromPoint(r.left + Math.min(r.width / 2, 40), r.top + r.height / 2);
        return !!t && (t === e || e.contains(t));
      }, "crmSoloOpen('" + id + "','edit')", { timeout: 15000 }).catch(() => {});
      const p = await box('#cusWin [onclick]', "crmSoloOpen('" + id + "','edit')");
      if (!p) return '✏️ 고치기 단추가 없다';
      if (!p.hit) { const why = await page.evaluate(([x, y]) => { const t = document.elementFromPoint(x, y); const c = []; for (let e = t; e && c.length < 5; e = e.parentElement) c.push(e.tagName + '.' + (e.className + '').slice(0, 24) + '#' + e.id); return c.join(' < ') + ' | ' + ((t && t.textContent) || '').trim().slice(0, 30); }, [p.x, p.y]); if (shotDir) await page.screenshot({ path: path.join(shotDir, 'cover_' + id + '_' + w + '.png') }); return '✏️ 고치기 위를 다른 것(' + why + ')이 덮고 있다'; }
      await page.mouse.click(p.x, p.y);
      await page.waitForFunction(() => { try { return document.body.classList.contains('crm-solo') && !!document.getElementById('crmFrame').contentDocument.querySelector('#dbModal.open'); } catch (e) { return false; } }, null, { timeout: 30000 }).catch(() => {});
      return '';
    };
    const backHome = async () => {
      await clearOvl();
      const p = await box('#cusWin .osc-detail-back');
      if (!p || !p.hit) { is(false, '← 돌아가기 ' + (p ? '위를 다른 것(' + p.top + ')이 덮고 있다' : '단추가 없다')); return; }
      await page.mouse.click(p.x, p.y);
      await page.waitForFunction(() => window.lastTab === 'home' && document.querySelector('.hv2') && !document.querySelector('#cusOver.on'), null, { timeout: 8000 }).catch(() => {});
      await page.waitForTimeout(300);
    };

    /* [2] 이름 단추를 하나씩 — 고객 창 → ✏️ 고치기 → 그분 CRM 창 → 닫고 → ← 돌아가기 */
    const seen = {};
    for (const b of NB) {
      if (seen[b.on]) continue; seen[b.on] = 1;
      const e1 = await openName(b);
      if (e1) { is(false, '[2] ' + b.t + ' — ' + e1); continue; }
      let s = await st(); const want = WANT(b);
      is(s.tab === 'home' && s.over && !s.solo && (want === 'cli:*' ? /^cli:.+/.test(s.win) : s.win === want), '[2] ' + b.t + ' → 오늘을 떠나지 않고 그 위에 그분 고객 창 하나(X814 · ' + want + ') — ' + JSON.stringify(s));
      if (!b.id) { await backHome(); s = await st(); is(s.tab === 'home', '[2] ' + b.t + ' (고객 365일 분) — ← 돌아가기 → 오늘로'); continue; }
      if (shotDir && b.id === 'd3') await page.screenshot({ path: path.join(shotDir, `today_appt_win_${w}.png`) });
      const e2 = await openEdit(b.id);
      s = await st();
      is(!e2 && s.solo && s.open.join() === 'dbModal' && s.nm === NAME[b.id],
        '[2] ' + b.t + ' — ✏️ 고치기 → 그 위에 ' + NAME[b.id] + ' ✏️ DB 수정 창 하나 ' + (e2 || JSON.stringify(s)));
      if (shotDir && b.id === 'd3') await page.screenshot({ path: path.join(shotDir, `today_appt_${w}.png`) });
      await page.evaluate(() => crmSoloEnd());
      await page.waitForTimeout(400);
      s = await st();
      is(!s.solo && !s.open.length && s.win === want, '[2] ' + b.t + ' — 닫으면 그분 고객 창 그대로(덮개 · 창 없음)');
      await backHome();
      s = await st();
      is(s.tab === 'home' && !s.win, '[2] ' + b.t + ' — ← 돌아가기 → 오늘로');
    }

    /* [4] 저장 — 홍길순님 비고를 고쳐 마우스로 「저장」 */
    {
      const b = NB.find(x => x.id === 'd2');
      const e1 = (await openName(b)) || (await openEdit('d2'));
      is(!e1, '[4] 홍길순님 고객 창 → ✏️ 고치기 ' + (e1 || ''));
      const F = fr();
      await F.fill('#dbMemo', '오늘에서 고침 — 저녁에 통화');
      const fh = await page.$('#crmFrame'), fb = await fh.boundingBox();
      const sv = await F.evaluate(() => { const q = document.querySelector('#dbModal button[onclick*="saveDb"]'); q.scrollIntoView({ block: 'nearest' }); const r = q.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
      const topIs = await page.evaluate(([x, y]) => { const t = document.elementFromPoint(x, y); return t && (t.id || t.className); }, [fb.x + sv.x, fb.y + sv.y]);
      is(topIs === 'crmFrame', '[4] 「저장」 자리 맨 위가 CRM 틀 — 「?」 · 🎙 · 아래 띠가 안 가린다(' + topIs + ')');
      const n0 = await F.evaluate(() => window.__W__.length);
      await page.mouse.click(fb.x + sv.x, fb.y + sv.y);
      await F.waitForFunction(n => window.__W__.length > n, n0, { timeout: 8000 }).catch(() => {});
      const wd = await F.evaluate(n => window.__W__.slice(n).filter(x => x.t === 'dbs' && x.op === 'update' && x.p && 'customer_name' in x.p), n0);
      is(wd.length === 1 && wd[0].p.memo === '오늘에서 고침 — 저녁에 통화' && wd[0].p.customer_name === '홍길순',
        '[4] 마우스로 저장 → dbs 에 홍길순님 비고가 그대로 들어갔다(이름은 그대로)');
      await page.waitForFunction(() => !document.body.classList.contains('crm-solo'), null, { timeout: 8000 }).catch(() => {});
      let s = await st();
      is(!s.solo && s.win === 'd2', '[4] 저장하니 덮개가 걷히고 홍길순님 고객 창으로 돌아왔다 — ' + JSON.stringify(s));
      await backHome();
      s = await st();
      is(s.tab === 'home', '[4] ← 돌아가기 → 오늘로');
    }

    /* [7] 이어진 분 — 고객 365일 고객 창 맨 아래 「✏️ CRM 칸 고치기」 로 고쳐 저장 (판 X762) */
    {
      const b = NB.find(x => x.id === 'd4' && x.t.indexOf('이분 자세히') < 0);
      const e1 = !b ? '이견본님 이름 단추가 없다' : ((await openName(b)) || (await openEdit('d4')));
      let s = await st();
      is(!e1 && s.solo && s.open.join() === 'dbModal' && s.nm === '이견본', '[7] 이어진 분 이름 → 고객 365일 창 → 「✏️ CRM 칸 고치기」 → 이견본님 ✏️ DB 수정 창 ' + (e1 || JSON.stringify(s)));
      if (!e1) {
        const F = fr();
        await F.fill('#dbMemo', '이어진 분 — 고객 창에서 고침');
        const fh = await page.$('#crmFrame'), fb = await fh.boundingBox();
        const sv = await F.evaluate(() => { const q = document.querySelector('#dbModal button[onclick*="saveDb"]'); q.scrollIntoView({ block: 'nearest' }); const r = q.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
        const topIs = await page.evaluate(([x, y]) => { const t = document.elementFromPoint(x, y); return t && (t.id || t.className); }, [fb.x + sv.x, fb.y + sv.y]);
        is(topIs === 'crmFrame', '[7] 「저장」 자리 맨 위가 CRM 틀(' + topIs + ')');
        const n0 = await F.evaluate(() => window.__W__.length);
        await page.mouse.click(fb.x + sv.x, fb.y + sv.y);
        await F.waitForFunction(n => window.__W__.length > n, n0, { timeout: 8000 }).catch(() => {});
        const wd = await F.evaluate(n => window.__W__.slice(n).filter(x => x.t === 'dbs' && x.op === 'update' && x.p && 'customer_name' in x.p), n0);
        is(wd.length === 1 && wd[0].p.memo === '이어진 분 — 고객 창에서 고침' && wd[0].p.customer_name === '이견본',
          '[7] 마우스로 저장 → dbs 에 이견본님 비고가 그대로 들어갔다(이름은 그대로)');
        await page.waitForFunction(() => !document.body.classList.contains('crm-solo'), null, { timeout: 8000 }).catch(() => {});
        s = await st();
        is(!s.solo && s.win === 'cli:c1', '[7] 저장하니 덮개가 걷히고 이*본님 고객 365일 창 그대로 — ' + JSON.stringify(s));
        await backHome();
        s = await st();
        is(s.tab === 'home', '[7] ← 돌아가기 → 오늘로');
      }
    }

    /* [8] 홈 배정 줄 ✏️ 고치기 · 📮 지역 적기 — 같은 CRM 수정 창 · 못 열면 예전 hdbOpen (판 X762) */
    {
      await clearOvl();
      await page.evaluate(() => { const d = document.createElement('div'); d.id = 'tcStrip'; d.style.cssText = 'position:fixed;left:8px;right:8px;top:120px;z-index:5;background:#fff'; d.innerHTML = hdbStripHtml({ k: 'db', id: 'd5' }); document.body.appendChild(d); });
      const p = await box('#tcStrip [onclick]', "crmSoloOpen('d5','edit','hdb')");
      is(!!p && p.hit, '[8] 홈 배정 줄 「✏️ 고치기」 가 CRM 수정 창을 부른다(crmSoloOpen · edit · hdb) ' + (p ? '' : '— 단추 없음'));
      if (p && p.hit) {
        await page.mouse.click(p.x, p.y);
        await page.waitForFunction(() => { try { return document.body.classList.contains('crm-solo') && !!document.getElementById('crmFrame').contentDocument.querySelector('#dbModal.open'); } catch (e) { return false; } }, null, { timeout: 30000 }).catch(() => {});
        const s = await st();
        is(s.solo && s.open.join() === 'dbModal' && s.nm === '박견본', '[8] → 박견본님 ✏️ DB 수정 창(고객 창 안 ✏️ 고치기와 같은 창) — ' + JSON.stringify(s));
        await page.evaluate(() => { crmSoloEnd(); document.getElementById('tcStrip').remove(); });
      }
      const rt = await page.evaluate(() => { const s = String(hmRtBody); const i = s.indexOf('hm-rt-norg"><span'); const seg = i > 0 ? s.slice(i, i + 900) : ''; return { cso: seg.indexOf('crmSoloOpen(') >= 0 && /edit.{0,6}hdb/.test(seg), old: seg.indexOf('hdbOpen(') >= 0, n: seg.length }; });
      is(rt.n > 0 && rt.cso && !rt.old, '[8] 지역 동선 「📮 지역 적기」 칩도 같은 CRM 수정 창(crmSoloOpen · hdb) — ' + JSON.stringify(rt));
      const fb = await page.evaluate(async () => { window.__HO = []; const o = window.hdbOpen; window.hdbOpen = function (a) { window.__HO.push(a); }; crmSoloOpen('zz', 'edit', 'hdb');
        for (let i = 0; i < 80 && !window.__HO.length; i++) await new Promise(r => setTimeout(r, 250)); window.hdbOpen = o; return { ho: window.__HO, solo: document.body.classList.contains('crm-solo') }; });
      is(fb.ho.join() === 'zz' && !fb.solo, '[8] CRM 이 그 줄을 못 열면 예전 홈 고치기 창(hdbOpen)으로 — 빠른 기록 창이 아니라 — ' + JSON.stringify(fb));
    }

    /* [5] CRM 창이 떠 있을 때 다른 화면으로 가면 같이 걷힌다 */
    {
      const b = NB.find(x => x.id === 'd1');
      await openName(b); await openEdit('d1');
      await page.evaluate(() => go('home'));
      await page.waitForTimeout(600);
      const s = await st();
      is(!s.solo && s.tab === 'home' && !s.open.length && !s.over && !s.win, '[5] CRM 창이 떠 있을 때 다른 화면(오늘)으로 가면 창도 덮개도 같이 걷힌다(오늘 위 고객 창도) — ' + JSON.stringify(s));
    }

    /* [9] 판 X814 — 오늘 위 고객 창을 ✕ 로 닫으면 오늘 그 자리(굴린 높이)로 · 다른 화면으로 안 감 */
    {
      const b = NB.find(x => x.id === 'd3') || NB[NB.length - 1];
      await clearOvl();
      const p = await nameBox(b.on);
      const y0 = await page.evaluate(() => { const m = document.getElementById('main'); return (m ? m.scrollTop : 0) + window.scrollY; });
      if (p && p.hit) await page.mouse.click(p.x, p.y);
      await page.waitForFunction(() => !!document.querySelector('#cusOver.on #cusWin'), null, { timeout: 15000 }).catch(() => {});
      await page.waitForTimeout(400);
      const x = await box('#cusOver .cov-x');
      is(!!x && x.hit, '[9] ✕ 단추가 보이고 눌린다 ' + (x ? x.top : '— 없음'));
      if (x && x.hit) await page.mouse.click(x.x, x.y);
      await page.waitForFunction(() => !document.querySelector('#cusOver.on'), null, { timeout: 8000 }).catch(() => {});
      await page.waitForTimeout(500);
      const s = await st(), y1 = await page.evaluate(() => { const m = document.getElementById('main'); return (m ? m.scrollTop : 0) + window.scrollY; });
      is(s.tab === 'home' && !s.over && !s.win && y0 > 0 && Math.abs(y1 - y0) <= 40, '[9] ✕ → 오늘 그대로 · 보던 높이로(' + y0 + ' → ' + y1 + ') — ' + JSON.stringify(s));
    }

    is(hardErr(errs).length === 0, '[6] 콘솔 에러 0건' + (hardErr(errs).length ? ' — ' + hardErr(errs).slice(0, 3).join(' | ') : ''));
    await ctx.close();
  }
  await browser.close(); server.close();
  console.log(bad ? ('\n✗ ' + bad + '건 어긋남') : '\n✓ 「오늘」 의 고객 이름은 어디를 눌러도 그분 고객 창 하나로 열리고, ✏️ 고치기로 DB 통합 CRM 창에서 고쳐 저장하면 다시 오늘로 돌아옵니다');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
