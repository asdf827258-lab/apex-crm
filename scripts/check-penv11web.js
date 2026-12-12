/* 계산기 연금 탭 — (판 X752) 한 화면 대시보드 · 가입할 상품이 없으면 「0원 / 월」 이 아니라 「아무 숫자도 만들지 않습니다」 (판 X751 · 1번)

   전에는 가입 가능한 상품이 하나도 없으면 상품 전체로 되돌아가 「받는 연금 0원 / 월」 ·
   「달라지는 것 +0원」 을 찍었다. 0 은 「보장이 없다」 는 뜻이 되어 버린다(1번: 모름 ≠ 0).
   엔진 쪽(엑셀 대조 · 세 벌)은 check-penv11.js 가 본다 — 여기서는 화면만 잰다 (5번).
   되돌림 — renderPensionSim 의 「if(noPen || (r && !(r.yearly>0))) r=null;」 을 끄면 셋이 웁니다.

   [9] 판 X752 — 연금 탭 한 화면 대시보드 (사장님 고르심 「A. 한 화면 대시보드」).
       자리 이름이 아니라 <b>눈에 보이는 결과</b>를 잽니다 (8번) —
       · 1440×900 한 화면에 받는 돈 · 상품 비교 · 세 막대가 겹치지 않고 들어오나
       · 상품 줄을 누르면 그 상품으로 바뀌나 (받는 돈 칸의 상품 이름 · 금액이 따라 바뀌나)
       · 해마다 표의 「그해 나이」 가 가입 나이에서 시작해 한 살씩 오르고, 개시 줄이 개시 나이인가
       · 원금 회수 나이가 엔진의 breakEvenM 에서 나오나 (개시 나이 + 회수 개월)
       · 대시보드 안에 13px 아래 글씨가 없나
       되돌림 — ymAge 의 「rage+」 를 「age+」 로 · .psd 의 글씨를 11px 로 · psd-row 의 onclick 을 지우면 웁니다.   */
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

  console.log('\n[9] 한 화면 대시보드 (판 X752)');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.evaluate(() => { try { finSample(); } catch (e) {} });   /* 빈 화면(fin-empty)은 탭을 감춥니다 — 홍길동 견본으로 연다 */
  await page.waitForTimeout(500);
  await at(40, 65, 10);
  await page.evaluate(() => { const b = document.querySelector(".report-tab[onclick*=\"'pension'\"]"); try { switchTab('pension', b); } catch (e) {} renderPensionSim(); });
  await page.waitForTimeout(300);
  const D = await page.evaluate(() => {
    const q = s => document.querySelector('#pension-sim ' + s);
    const box = e => { if (!e) return null; const r = e.getBoundingClientRect(); return { l: r.left, t: r.top + scrollY, r: r.right, b: r.bottom + scrollY, w: r.width, h: r.height }; };
    const hero = q('.psd-hero'), cmp = q('.psd-cmp'), one = q('.psd-one');
    const top = hero ? hero.getBoundingClientRect().top + scrollY : 0;
    const rows = [...document.querySelectorAll('#pension-sim .psd-yr tbody tr')].map(tr => [...tr.cells].map(c => c.textContent.trim()));
    let small = [];
    document.querySelectorAll('#pension-sim .psd *').forEach(el => {
      const own = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
      if (!own || !el.getClientRects().length) return;
      const fs = parseFloat(getComputedStyle(el).fontSize);
      if (fs < 13) small.push(el.className + ':' + fs + ':' + el.textContent.trim().slice(0, 12));
    });
    const r = PENSION.calc(PENSION.products.find(p => p.id === PSIM.pid) || PENSION.products[0], { sex: '남성', age: 40, start: 65, pay: 10, monthly: 1000000 });
    return { hero: box(hero), cmp: box(cmp), one: box(one), top, rows, small, be: r.breakEvenM,
             heroTxt: hero ? hero.textContent.replace(/\s+/g, ' ') : '', pid: PSIM.pid,
             nrow: document.querySelectorAll('#pension-sim .psd-row[data-pid]').length };
  });
  const ov = (a, b) => a && b && a.l < b.r - 1 && b.l < a.r - 1 && a.t < b.b - 1 && b.t < a.b - 1;
  is(D.hero && D.cmp && D.one && !ov(D.hero, D.cmp) && !ov(D.hero, D.one) && !ov(D.cmp, D.one), '받는 돈 · 상품 비교 · 세 막대 칸이 서로 겹치지 않는다');
  is(D.one && D.cmp && D.one.b < D.top + 900 && D.cmp.t < D.top + 700 && D.one.l > D.cmp.l + 200,
    '1440×900 — 받는 돈 밑에 상품 비교(왼쪽)와 세 막대(오른쪽)가 나란히 한 화면에 든다');
  const ym = m => Math.floor(m / 12) + '년' + (m % 12 ? ' ' + (m % 12) + '개월' : '');
  const ya = m => (65 + Math.floor(m / 12)) + '세' + (m % 12 ? ' ' + (m % 12) + '개월' : '');
  is(D.be > 0 && D.heroTxt.indexOf(ym(D.be)) >= 0 && D.heroTxt.indexOf(ya(D.be)) >= 0,
    '원금 회수 = 엔진 breakEvenM ' + D.be + '개월 → ' + ym(D.be) + ' · ' + ya(D.be) + ' (개시 나이부터 셈)');
  const body = D.rows.slice(0, -1), last = D.rows[D.rows.length - 1] || [];
  is(body.length === 25 && body.every((c, i) => c[1] === (40 + i) + '세') && last[1] === '65세' && /연금 개시/.test(last[0] || ''),
    '해마다 표 — 40세부터 한 살씩 ' + body.length + '줄 · 개시 줄 ' + last[1]);
  is(body.slice(0, 10).every(c => /^납입/.test(c[0])) && /^거치/.test((body[10] || [])[0] || '') && (body[9] || [])[2] === '1억 2,000만원' && (body[10] || [])[2] === '1억 2,000만원',
    '납입 10줄(낸 돈 1억 2,000만원) 뒤에 거치가 이어지고 낸 돈은 더 늘지 않는다');
  is(!D.small.length, '대시보드 안 13px 아래 글씨 0 — ' + D.small.slice(0, 3).join(' / '));
  const other = await page.evaluate(() => { const b = [...document.querySelectorAll('#pension-sim .psd-row[data-pid]')].find(x => !x.classList.contains('on')); return b ? b.dataset.pid : null; });
  await page.click('#pension-sim .psd-row[data-pid="' + other + '"]');
  const E = await page.evaluate(() => { const p = PENSION.products.find(x => x.id === PSIM.pid); const h = document.querySelector('#pension-sim .psd-hero');
    return { pid: PSIM.pid, name: p ? p.name : '', on: (document.querySelector('#pension-sim .psd-row.on') || {}).dataset, txt: h ? h.textContent.replace(/\s+/g, ' ') : '' }; });
  is(D.nrow >= 2 && E.pid === other && E.txt.indexOf(E.name) >= 0 && E.on && E.on.pid === other && E.txt !== D.heroTxt,
    '상품 줄을 누르면 그 상품으로 바뀐다 — ' + E.name);
  is(!errs.length, '터진 것 0 — ' + (errs[0] || ''));
  await browser.close(); srv.close();

  console.log('\n' + (fail ? '✗ ' : '✓ ') + pass + ' 통과 · ' + fail + ' 실패');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
