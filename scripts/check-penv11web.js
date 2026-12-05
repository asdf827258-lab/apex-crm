/* 계산기 연금 탭 — 가입할 상품이 없으면 「0원 / 월」 이 아니라 「아무 숫자도 만들지 않습니다」 (판 X743 · 1번)

   전에는 가입 가능한 상품이 하나도 없으면 상품 전체로 되돌아가 「받는 연금 0원 / 월」 ·
   「달라지는 것 +0원」 을 찍었다. 0 은 「보장이 없다」 는 뜻이 되어 버린다(1번: 모름 ≠ 0).
   엔진 쪽(엑셀 대조 · 세 벌)은 check-penv11.js 가 본다 — 여기서는 화면만 잰다 (5번).
   되돌림 — renderPensionSim 의 「if(noPen || (r && !(r.yearly>0)))」 를 끄면 셋이 웁니다.          */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = m => { pass++; console.log('  ✓ ' + m); };
const no = m => { fail++; console.log('  ✗ ' + m); };
const is = (c, m) => c ? ok(m) : no(m);

(async () => {
console.log('\n[8] 계산기 연금 탭 — 가입할 상품이 없을 때');
  const { chromium } = require('playwright'), http = require('http');
  const PORT = 8952;
  const srv = http.createServer((req, res) => {
    const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': /\.js$/.test(f) ? 'text/javascript; charset=utf-8' : 'text/html; charset=utf-8' });
    fs.createReadStream(f).pipe(res);
  }).listen(PORT);
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
  await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + PORT) >= 0 ? r.continue() : r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', e => errs.push(e.message));
  await page.goto('http://127.0.0.1:' + PORT + '/app/finance.html', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForFunction(() => window.PENSION && typeof renderPensionSim === 'function', null, { timeout: 30000 });
  const at = (age, rage, pay) => page.evaluate(([a, r, y]) => {
    document.getElementById('s_age').value = a; document.getElementById('s_rage').value = r;
    const g = document.getElementById('s_gender'); if (g) { for (const o of g.options) if (/남/.test(o.textContent + o.value)) g.value = o.value; }
    PSIM.pay = y; PSIM.prem = 100; PSIM.pid = null; renderPensionSim();
    const h = document.getElementById('pension-sim');
    return { t: h.innerText || h.textContent, nopen: h.querySelectorAll('.ps-nopen').length };
  }, [age, rage, pay]);
  const A = await at(75, 80, 10);
  is(/아무 숫자도 만들지 않습니다/.test(A.t) && A.nopen >= 2, '75세 가입 · 80세 개시 · 10년납 — 「가입할 수 있는 상품이 없습니다 · 아무 숫자도 만들지 않습니다」 가 선다');
  if (process.env.PENV11_DUMP) console.log(A.t);
  is(!/받는 연금 — 최저보증/.test(A.t) && !/달라지는 것/.test(A.t) && !/함께라면[^\n]*\n?[^\n]*\+0원/.test(A.t),
    '그때 「받는 연금 0원 / 월」 · 「달라지는 것 +0원」 을 찍지 않는다');
  is(/IBK생명[^\n]*0~68세/.test(A.t), '상품마다 왜 안 되는지 적는다 (IBK — 가입나이 0~68세)');
  const B = await at(40, 65, 10);
  is(/받는 연금 — 최저보증/.test(B.t) && B.nopen === 0, '40세 · 65세 개시 · 10년납 — 숫자가 그대로 선다');
  is(!errs.length, '터진 것 0 — ' + (errs[0] || ''));
  await browser.close(); srv.close();

  console.log('\n' + (fail ? '✗ ' : '✓ ') + pass + ' 통과 · ' + fail + ' 실패');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
