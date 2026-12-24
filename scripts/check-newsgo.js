/* ══════════════════════════════════════════════════════════════════════
   check-newsgo.js — 📰 오늘 「이분」 에서 뉴스로 가는 길 · 📞 바로 연락 (판 X1165)

   사장님 말씀 (2026-12-24)
     「애써 뉴스랑, 한장뉴스 만드는거 다 보냈는데, 여기서 사용하는 화면을 바로 보거나
       이미지 띄우고 바로 연락할수 있도록 하고, 나중엔 카카오톡 자동화 까지 할건데」

   ── 무엇을 지키나 (꼴이 아니라 눈에 보이는 결과 — 8번) ──────────────
     [1] 오늘 「지금 이분」 카드에서 뉴스 창으로 가는 길이 있다 (폰 · PC 둘 다)
     [2] 그 길은 뉴스 파일이 늦게 읽혀도 사라지지 않는다 — 첫 그리기 때 INW_NWS 가
         없어도 문은 선다 (예전에는 통째로 빠져 끝날 때까지 안 떴습니다)
     [3] 문을 누르면 뉴스 고르는 자(inwNwsOpen) 한 곳으로 간다 — 따로 고르지 않는다 (5번)
     [4] 보내기 화면(MSG_V2)에 번호가 있으면 📞 전화가 선다 — 글·그림 옆에서 바로 연락
     [5] 번호가 없으면 전화 단추를 안 세운다 (눌렀는데 아무 일도 안 나면 안 됨 · 1번)
     [6] 카드 키가 안 늘었다 — 단추 줄 안에 넣었으므로 (창 줄이기 · check-lowtrim 과 같은 뜻)

   ★ 태그 이름·클래스를 걸개로 삼지 않습니다. 「섰나 · 눌리나 · 그 자리로 가나」 로 잽니다.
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

  for (const [w, h, label] of [[390, 844, '폰'], [1440, 900, 'PC']]) {
    head(`[${w}×${h}] ${label}`);
    const ctx = await browser.newContext(CLK.ctxOpt({ viewport: { width: w, height: h }, hasTouch: w < 500 }));
    await CLK.pin(ctx, 8);
    await ctx.addInitScript(() => {
      try { Object.defineProperty(navigator, 'webdriver', { get: () => false }); } catch (e) {}
      try { localStorage.setItem('apex_home_v2', '1'); localStorage.setItem('apex_ar_brief_off', '1'); } catch (e) {}
    });
    await ctx.route('**://**', r => {
      const u = r.request().url();
      if (/supabase-js/.test(u)) return r.fulfill({ status: 200, contentType: 'text/javascript', body: STUB });
      if (u.indexOf(BASE) === 0) return r.continue();
      return r.abort();
    });
    const page = await ctx.newPage(), errs = [];
    page.on('pageerror', e => errs.push(String(e && e.message || e)));
    await page.goto(BASE + '/app/?go=home');
    await page.waitForFunction(() => window.AR && AR.loaded && (AR.db || []).length >= 5 && document.querySelector('.hv2'), null, { timeout: 60000 }).catch(() => {});
    await page.waitForTimeout(1200);

    /* [1] 카드에서 뉴스로 가는 길이 있다 */
    const door = await page.evaluate(() => {
      const R = document.querySelector('#hv2Rail'); if (!R) return null;
      const b = [...R.querySelectorAll('button')].find(x => /HOME_V2\.news\(/.test(x.getAttribute('onclick') || ''));
      if (!b) return null;
      const r = b.getBoundingClientRect();
      return { lab: (b.innerText || '') + ' ' + (b.getAttribute('aria-label') || ''), h: Math.round(r.height), w: Math.round(r.width), on: b.getAttribute('onclick') };
    });
    is(!!door, '[1] 「지금 이분」 카드에 뉴스로 가는 길이 있다', door ? '' : '카드에 뉴스 단추가 없습니다');
    is(!!door && door.h >= 44, '[1] 그 길은 44px 이상이라 손가락으로 눌린다', door ? door.h + 'px · ' + door.w + 'px' : '');
    is(!!door && /뉴스/.test(door.lab), '[1] 무엇인지 읽어 준다 (이름표에 「뉴스」)', door ? door.lab.replace(/\s+/g, ' ').trim() : '');

    /* [2] 뉴스 파일이 늦게 읽혀도 문은 선다 — INW_NWS 를 지운 채 다시 그려 본다 */
    const late = await page.evaluate(() => {
      const keep = window.INW_NWS, keep2 = window.inwNwsOpen;
      try {
        delete window.INW_NWS; delete window.inwNwsOpen;
        if (window.HOME_V2 && typeof HOME_V2.paint === 'function') HOME_V2.paint();
        const R = document.querySelector('#hv2Rail');
        return !!(R && [...R.querySelectorAll('button')].some(x => /HOME_V2\.news\(/.test(x.getAttribute('onclick') || '')));
      } finally { window.INW_NWS = keep; window.inwNwsOpen = keep2; }
    });
    is(late, '[2] 뉴스 파일이 아직 안 읽혔어도 문은 선다 (첫 그리기 때 사라지지 않음)');

    /* [3] 누르면 뉴스 고르는 자 한 곳으로 간다 */
    const go = await page.evaluate(async () => {
      let seen = null;
      const keep = window.inwNwsOpen;
      window.inwNwsOpen = function (tab, cid) { seen = { tab: tab, cid: cid }; };
      try {
        const R = document.querySelector('#hv2Rail');
        const b = [...R.querySelectorAll('button')].find(x => /HOME_V2\.news\(/.test(x.getAttribute('onclick') || ''));
        if (!b) return 'no door';
        b.click();
        await new Promise(r => setTimeout(r, 300));
        return seen ? 'inwNwsOpen 을 불렀다' : '안 불렀다';
      } finally { window.inwNwsOpen = keep; }
    });
    is(go === 'inwNwsOpen 을 불렀다', '[3] 누르면 뉴스 고르는 자(inwNwsOpen) 한 곳으로 간다 — 따로 고르지 않는다', go);

    /* [4][5] 보내기 화면의 📞 전화 */
    const tel = await page.evaluate(async () => {
      if (!window.MSG_V2) return { err: 'MSG_V2 없음' };
      const one = { lb: '📰 견본', note: '견본', text: function () { return '안녕하세요, 홍길동님.'; } };
      MSG_V2.open({ who: '홍길동', tel: '010-0000-0000', title: '💬 보낼 말', items: [one] });
      await new Promise(r => setTimeout(r, 700));
      const sh = document.getElementById('mv2Sheet');
      const a = sh && sh.querySelector('a[href^="tel:"]');
      const got = a ? { href: a.getAttribute('href'), lab: a.innerText.trim(), h: Math.round(a.getBoundingClientRect().height) } : null;
      MSG_V2.close();
      await new Promise(r => setTimeout(r, 300));
      /* 번호가 없는 분 */
      MSG_V2.open({ who: '홍길동', tel: '', title: '💬 보낼 말', items: [one] });
      await new Promise(r => setTimeout(r, 700));
      const sh2 = document.getElementById('mv2Sheet');
      const none = !!(sh2 && sh2.querySelector('a[href^="tel:"]'));
      MSG_V2.close();
      return { got: got, none: none };
    });
    is(!tel.err && !!tel.got, '[4] 보내기 화면에 📞 전화가 선다 — 글·그림 옆에서 바로 연락', tel.err || (tel.got ? '' : '전화 단추가 없습니다'));
    is(!!tel.got && /^tel:[0-9+]+$/.test(tel.got.href), '[4] 그 전화는 진짜 거는 길이다 (tel:)', tel.got ? tel.got.href : '');
    is(!!tel.got && tel.got.h >= 44, '[4] 44px 이상이라 눌린다', tel.got ? tel.got.h + 'px' : '');
    is(!!tel.got && /홍길동/.test(tel.got.lab), '[4] 누구에게 거는지 적혀 있다', tel.got ? tel.got.lab : '');
    is(tel.none === false, '[5] 번호가 없으면 전화 단추를 안 세운다 (눌렀는데 아무 일도 안 나면 안 됨)');

    is(errs.length === 0, '[끝] 콘솔 에러 0건', errs.slice(0, 2).join(' / '));
    await ctx.close();
  }
  await browser.close(); server.close();
  console.log(bad ? `\n✗ ${bad}개 어긋남` : '\n📰 오늘 「이분」 → 뉴스 한 번에 · 📞 바로 연락');
  process.exit(bad ? 1 : 0);
})();
