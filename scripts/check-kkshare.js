/* ══════════════════════════════════════════════════════════════════════
   check-kkshare.js — 💬 카톡으로 한 번에 보내기 (글 + 그림) · 판 X1171

   사장님 말씀 (2026-12-24) 「카카오톡 자동화」
     · (2026-12-21) 「기존 프로그램을 통해서 연동시켜서 카톡 메시지를 클릭하면
        예쁘게 짜서 보낼수 있도록하고,, 수정할수 있도록해」

   전에는 두 앱을 네 번 오갔습니다 — 글 복사 → 카톡 → 붙여넣기 → 돌아와 그림 복사 →
   다시 붙여넣기. 이제 폰에서는 한 번입니다. 받는 분 고르기만 사람이 합니다.

   ── 무엇을 지키나 (눈에 보이는 결과로 — 8번) ──────────────────────
     [1] 파일 나눠주기가 되는 곳에서 「한 번에 보내기」 가 선다
     [2] 누르면 글과 그림이 <b>함께</b> 나간다 (png 한 장)
     [3] 그림이 없는 글은 글만 나간다 — 없는 그림을 지어내지 않는다 (1번)
     [4] 나눠주기가 없는 곳(PC)은 <b>예전 길(복사)이 그대로</b> 선다 — 길을 안 지운다 (6번)
     [5] 사람이 보내기를 닫으면 아무 말도 안 한다 (잘못이 아니다)
     [6] 나눠주기가 거절되면 글을 복사하고 <b>그렇게 말한다</b> (1번 — 조용히 실패 금지)
     [7] 그림에 고객 이름이 없다 — 기기 밖으로 나가는 것이다 (3번)
   ══════════════════════════════════════════════════════════════════════ */
const { chromium } = require('playwright');
const CLK = require('./lib-clock.js');
const http = require('http'), fs = require('fs'), path = require('path');

const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
let bad = 0;
const is = (ok, m, info) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m + (ok || !info ? '' : ' ← ' + info)); if (!ok) bad++; };
const head = t => console.log('\n' + t);

const CS = fs.readFileSync(path.join(__dirname, 'check-crmsave.js'), 'utf8');
const i0 = CS.indexOf('const STUB = `'), i1 = CS.indexOf('})();`;', i0);
const STUB = i0 > 0 && i1 > i0 ? CS.slice(i0 + 14, i1 + 5) : '';
is(STUB.length > 500, 'check-crmsave.js 의 견본 서버(STUB)를 읽었다');

/* 굽는 자(osImgBake)는 바깥에서 html2canvas 를 받습니다. 점검은 바깥을 안 부르므로
   같은 모양(캔버스를 돌려주는 Promise)으로 흉내만 냅니다 — 재는 것은 「File 이 붙어
   나가는가」 이지 html2canvas 가 잘 그리는가가 아닙니다 (자의 테두리 · 0-2번). */
const BAKE = `window.osImgBake = function (el, bg) {
  var c = document.createElement('canvas'); c.width = 720; c.height = 300;
  var x = c.getContext('2d'); x.fillStyle = bg || '#fff'; x.fillRect(0, 0, 720, 300);
  x.fillStyle = '#111'; x.font = '28px sans-serif'; x.fillText('견본', 40, 80);
  return Promise.resolve(c);
};`;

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
  const browser = await chromium.launch({ args: ['--no-sandbox'] });

  /* mode — 'ok' 나눠주기 됨 · 'no' 없음 · 'abort' 사람이 닫음 · 'fail' 거절됨 */
  async function open(mode, w, h) {
    const ctx = await browser.newContext(CLK.ctxOpt({ viewport: { width: w, height: h }, hasTouch: w < 500 }));
    await CLK.pin(ctx, 8);
    await ctx.addInitScript(([mode, bake]) => {
      try { Object.defineProperty(navigator, 'webdriver', { get: () => false }); } catch (e) {}
      try { localStorage.setItem('apex_home_v2', '1'); localStorage.setItem('apex_ar_brief_off', '1'); } catch (e) {}
      window.__shared = []; window.__toast = [];
      if (mode === 'no') { try { delete navigator.share; } catch (e) {} try { delete navigator.canShare; } catch (e) {} }
      else {
        navigator.canShare = function () { return true; };
        navigator.share = function (o) {
          window.__shared.push({ text: String(o.text || ''), files: (o.files || []).map(x => ({ n: x.name, t: x.type, s: x.size })) });
          if (mode === 'abort') { var e = new Error('x'); e.name = 'AbortError'; return Promise.reject(e); }
          if (mode === 'fail') return Promise.reject(new Error('안 됨'));
          return Promise.resolve();
        };
      }
      (new Function(bake))();
      var t0 = window.toast;
      window.toast = function (m) { window.__toast.push(String(m)); if (typeof t0 === 'function') try { t0(m); } catch (e) {} };
    }, [mode, BAKE]);
    await ctx.route('**://**', r => {
      const u = r.request().url();
      if (/supabase-js/.test(u)) return r.fulfill({ status: 200, contentType: 'text/javascript', body: STUB });
      if (u.indexOf(BASE) === 0) return r.continue();
      return r.abort();
    });
    const page = await ctx.newPage(), errs = [];
    page.on('pageerror', e => errs.push(String(e && e.message || e)));
    await page.goto(BASE + '/app/?go=home');
    await page.waitForFunction(() => window.MSG_V2 && window.AR && AR.loaded, null, { timeout: 60000 }).catch(() => {});
    await page.waitForTimeout(900);
    /* ★ index.html 이 읽히면서 osImgBake · toast 를 제 흉내 위에 다시 깝니다 —
       읽힌 뒤에 한 번 더 입혀야 합니다 (처음에 여기서 틀렸습니다). */
    await page.evaluate((bake) => {
      (new Function(bake))();
      var t0 = window.toast;
      window.toast = function (m) { window.__toast.push(String(m)); if (typeof t0 === 'function') try { t0(m); } catch (e) {} };
      /* 설계사 이름을 고객 이름과 다르게 둡니다 — 그림 밑에 서는 것은 설계사입니다 */
      try { window.OS = window.OS || {}; OS.profile = OS.profile || {}; OS.profile.name = '윤시현'; } catch (e) {}
    }, BAKE);
    return { ctx, page, errs };
  }

  const ITEM = (withPic) => ({
    lb: '📰 오늘 뉴스', note: '견본',
    hd: withPic ? '병원비, 나라가 다 내주지 않습니다' : null,
    pt: withPic ? ['도수치료 · 주사 · MRI 는 비급여'] : null
  });

  async function show(page, withPic) {
    return page.evaluate((w) => {
      window.__shared = []; window.__toast = [];
      const it = { lb: '📰 오늘 뉴스', note: '견본', text: function () { return '안녕하세요, 홍길동님.'; } };
      if (w) { it.hd = '병원비, 나라가 다 내주지 않습니다'; it.pt = ['도수치료 · 주사 · MRI 는 비급여']; }
      MSG_V2.open({ who: '홍길동', tel: '010-0000-0000', title: '💬 보낼 말', items: [it] });
      return true;
    }, withPic);
  }
  const btns = page => page.evaluate(() => {
    const sh = document.getElementById('mv2Sheet');
    return sh ? [...sh.querySelectorAll('.btn')].map(b => b.innerText.replace(/\s+/g, ' ').trim()) : [];
  });
  const press = page => page.evaluate(async () => {
    const b = [...document.querySelectorAll('#mv2Sheet .btn')].find(x => /한 번에 보내기/.test(x.innerText));
    if (!b) return 'no button';
    b.click();
    await new Promise(r => setTimeout(r, 3500));
    return { shared: window.__shared, toast: window.__toast };
  });

  /* ── [1][2][7] 폰 · 그림 있는 글 ───────────────────────────── */
  {
    head('[390×844] 폰 — 나눠주기 되는 곳');
    const { ctx, page, errs } = await open('ok', 390, 844);
    await show(page, true); await page.waitForTimeout(2200);
    const B = await btns(page);
    is(B.some(x => /한 번에 보내기/.test(x)), '[1] 「카톡으로 한 번에 보내기」 가 선다', B.join(' | '));
    is(B.some(x => /글만 복사/.test(x)), '[1] 예전 길(글만 복사)도 옆에 그대로 있다 (6번)', B.join(' | '));
    const r = await press(page);
    const one = r.shared && r.shared[0];
    is(!!one && /홍길동/.test(one.text), '[2] 글이 나간다', one ? one.text.slice(0, 30) : String(r));
    is(!!one && one.files.length === 1 && one.files[0].t === 'image/png' && one.files[0].s > 500,
       '[2] 그림도 같이 나간다 — png 한 장', one && one.files.length ? one.files[0].n + ' ' + one.files[0].s + 'B' : '그림이 안 붙었습니다');
    is(!!one && !/\.png\.png/.test(one.files[0] ? one.files[0].n : ''), '[2] 파일 이름에 .png 가 두 번 붙지 않는다', one && one.files[0] ? one.files[0].n : '');
    const nm = await page.evaluate(() => {
      const w = document.querySelector('#mv2Sheet .picw');
      return w ? w.innerText : '';
    });
    is(!!nm && nm.indexOf('홍길동') < 0 && nm.indexOf('안녕하세요') < 0,
       '[7] 그림에 고객 이름도, 그분께 쓴 글도 없다 — 기기 밖으로 나가는 것 (3번)', nm.replace(/\s+/g, ' ').slice(0, 60));
    is(!!nm && nm.indexOf('윤시현') >= 0, '[7] 그림 밑에 서는 이름은 설계사 것이다', nm.replace(/\s+/g, ' ').slice(-40));
    is(errs.length === 0, '[끝] 콘솔 에러 0건', errs.slice(0, 1).join(''));
    await ctx.close();
  }

  /* ── [3] 그림이 없는 글 ───────────────────────────────────── */
  {
    head('[390×844] 폰 — 그림이 없는 글');
    const { ctx, page } = await open('ok', 390, 844);
    await show(page, false); await page.waitForTimeout(1200);
    const r = await press(page);
    const one = r.shared && r.shared[0];
    is(!!one && one.files.length === 0, '[3] 그림이 없으면 글만 나간다 — 지어내지 않는다 (1번)', one ? JSON.stringify(one.files) : String(r));
    await ctx.close();
  }

  /* ── [4] PC — 나눠주기가 없는 곳 ───────────────────────────── */
  {
    head('[1440×900] PC — 나눠주기가 없는 곳');
    const { ctx, page } = await open('no', 1440, 900);
    await show(page, true); await page.waitForTimeout(1200);
    const B = await btns(page);
    is(!B.some(x => /한 번에 보내기/.test(x)), '[4] 할 수 없는 곳에는 그 단추를 안 세운다 (1번)', B.join(' | '));
    is(B.some(x => /복사하고 카톡에 붙여 넣기/.test(x)), '[4] 예전 길이 그대로 선다 — 길을 안 지운다 (6번)', B.join(' | '));
    await ctx.close();
  }

  /* ── [5] 사람이 닫음 · [6] 거절됨 ──────────────────────────── */
  {
    head('[390×844] 폰 — 사람이 닫았을 때 · 거절됐을 때');
    const a = await open('abort', 390, 844);
    await show(a.page, true); await a.page.waitForTimeout(2200);
    const ra = await press(a.page);
    is(Array.isArray(ra.toast) && !ra.toast.some(x => /복사/.test(x)),
       '[5] 사람이 보내기를 닫으면 아무 말도 안 한다 (잘못이 아니다)', JSON.stringify(ra.toast));
    await a.ctx.close();

    const b = await open('fail', 390, 844);
    await show(b.page, true); await b.page.waitForTimeout(2200);
    const rb = await press(b.page);
    is(Array.isArray(rb.toast) && rb.toast.some(x => /복사/.test(x)),
       '[6] 나눠주기가 거절되면 글을 복사하고 그렇게 말한다 (조용히 실패하지 않음 · 1번)', JSON.stringify(rb.toast));
    await b.ctx.close();
  }

  await browser.close(); server.close();
  console.log(bad ? `\n✗ ${bad}개 어긋남` : '\n💬 카톡 한 번에 — 글 + 그림 · 안 되는 곳은 예전 길 그대로');
  process.exit(bad ? 1 : 0);
})();
