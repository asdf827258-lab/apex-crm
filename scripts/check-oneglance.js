/* <b>한 장</b>으로 보이는가 — 연금 · 투자 · 상속.

   사장님 말씀은 이랬다 — 「무언가를 들어가서 보지 않고 한번에 고객의
   상황을 보여줘야 한다」, 「상속-증여도 어렵다」.

   맞는 말이다. 표가 맞아도 고객은 첫 표에서 손을 놓는다. 숫자를 읽어
   드리는 것과 <b>보이게 하는 것</b>은 다르다. 그래서 세 화면 맨 앞에
   그림 한 장씩을 세웠다.

     · 연금 — 목표 · 지금 · 함께라면 세 막대. 빈 자리가 눈에 보인다.
     · 투자 — 나눈 자리 다섯 · 기간이 만드는 곡선 · 수익률이 만드는 표.
     · 상속 — (판 X664) 맨 앞은 상속세 계산서 · 사망보험금 세 길은 뺐다.

   그리고 이 세 장은 <b>지어내지 않는다.</b> 넣으신 값이 없으면 그림을
   세우지 않고 무엇을 채워야 하는지 말한다. 세금은 「요건 충족 시」로만
   적고 단정하지 않는다.

   여기서 확인한다.

     1. 세 화면 맨 앞에 한 장이 서는가
     2. 값이 없으면 <b>안 지어내는가</b>
     3. 그림이 실제로 그려지는가 — 빈 껍데기가 아닌가
     4. 세금을 단정하지 않는가
     5. 숫자가 <b>사이드바 값</b>에서 나오는가 — 바꾸면 따라 바뀌는가     */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');

const ROOT = process.cwd();
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
               '.css': 'text/css; charset=utf-8' };
const srv = http.createServer((rq, rs) => {
  let p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  let f = path.join(ROOT, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'text/plain' });
  fs.createReadStream(f).pipe(rs);
});

let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };

(async () => {
  await new Promise(r => srv.listen(0, r));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 1000 } });
  const errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 150)));
  await page.goto('http://127.0.0.1:' + srv.address().port + '/app/finance.html',
                  { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2600);
  /* 판 X209 — 계산기 칸은 이제 비어서 열립니다(견본을 미리 넣지 않음 · 1번). 이 자는 견본 고객으로 셈을 재므로 「견본 넣기」 를 누릅니다 */
  await page.evaluate(() => { if (typeof finSample === 'function') finSample(); });
  await page.waitForTimeout(400);

  console.log('\n[1] 투자 — 나눈 자리 · 기간 · 수익률이 한 장에');
  const iv = await page.evaluate(() => {
    switchTab('invest');
    const b = document.getElementById('ivOne');
    return { has: !!b, svg: b ? b.querySelectorAll('svg').length : 0,
             paths: b ? b.querySelectorAll('svg path').length : 0,
             rows: b ? b.querySelectorAll('table tbody tr').length : 0,
             txt: b ? b.textContent.replace(/\s+/g, ' ') : '' };
  });
  is(iv.has && iv.svg === 1, '  그래프가 한 장 선다');
  is(iv.paths >= 4, '  원금선 + 수익률 곡선 셋 — 선 ' + iv.paths + '개');
  is(iv.rows >= 2, '  기간 × 수익률 표가 ' + iv.rows + '줄');
  ['연금저축', 'IRP', 'ISA', '비과세 저축', '일반 투자'].forEach(k =>
    is(iv.txt.indexOf(k) >= 0, '  나눈 자리 — ' + k));
  is(/요건.{0,6}충족/.test(iv.txt), '  세제는 「요건 충족 시」 로만 말한다');
  is(/보장하지 않습니다/.test(iv.txt), '  미래 수익을 보장하지 않는다고 밝힌다');
  is(/같은 돈입니다/.test(iv.txt), '  「같은 돈인데 달라지는 것은 나누는 자리와 기간」 을 말한다');

  console.log('\n[2] 투자 — 넣은 값이 없으면 지어내지 않는다');
  const iv0 = await page.evaluate(() => {
    const keep = {};
    ['s_pension', 's_irp', 's_isa', 's_taxfree', 's_general'].forEach(id => {
      const e = document.getElementById(id); keep[id] = e.value; e.value = '0';
    });
    ivOnePaint();
    const t = document.getElementById('ivOne').textContent.replace(/\s+/g, ' ');
    const n = document.getElementById('ivOne').querySelectorAll('svg').length;
    for (const k in keep) document.getElementById(k).value = keep[k];
    ivOnePaint();
    return { t: t, n: n };
  });
  is(iv0.n === 0, '  금액이 0 이면 그래프를 안 그린다');
  is(/아무 숫자도 만들지 않습니다/.test(iv0.t), '  「아무 숫자도 만들지 않습니다」 라고 적는다');

  console.log('\n[3] 투자 — 사이드바 값을 그대로 쓴다');
  const ivFollow = await page.evaluate(() => {
    const e = document.getElementById('s_pension'), old = e.value;
    e.value = '999'; ivOnePaint();
    const a = document.getElementById('ivOne').textContent.indexOf('999') >= 0 ||
              /1,0[0-9][0-9]만/.test(document.getElementById('ivOne').textContent);
    e.value = old; ivOnePaint();
    return a;
  });
  is(ivFollow, '  연금저축 칸을 바꾸면 한 장이 따라 바뀐다');

  console.log('\n[4] 연금 — 목표 · 지금 · 함께라면 세 막대');
  const ps = await page.evaluate(() => {
    document.getElementById('s_target').value = '300';
    switchTab('pension'); renderPensionSim();
    /* 판 X752 — 연금 탭이 한 화면 대시보드가 되어 맨 앞은 「받는 돈」 큰 숫자, 세 막대는 그 옆 칸(ONE PAGE)입니다.
       막대도 SVG 를 줄이면 글씨가 5px 로 찍혀 글과 같은 줄의 칸(.pso-r)으로 그립니다 — 자리 대신 「섰나 · 칠해졌나」 를 잽니다 */
    const c = [...document.querySelectorAll('#pension-sim .card')].find(x => /ONE PAGE/.test((x.querySelector('.card-tag') || {}).textContent || ''));
    const rows = c ? [...c.querySelectorAll('.pso-r')] : [];
    return { tag: c ? 'ONE PAGE' : '(없음)',
             rows: rows.length,
             filled: rows.filter(r => { const f = r.querySelector('.pso-f'); return f && f.getBoundingClientRect().width > 4; }).length,
             txt: c ? c.textContent.replace(/\s+/g, ' ') : '' };
  });
  is(ps.tag === 'ONE PAGE', '  한 장 칸이 선다 — ' + ps.tag);
  is(ps.rows === 3 && ps.filled >= 2, '  막대 셋이 서고 칠해졌다 — ' + ps.rows + '줄 · 칠한 것 ' + ps.filled);
  ['목표', '지금 이대로', '함께라면'].forEach(k =>
    is(ps.txt.indexOf(k) >= 0, '  ' + k + ' 막대가 있다'));
  is(/물가상승률은 넣지 않았습니다/.test(ps.txt), '  물가를 넣지 않았다고 밝힌다');

  console.log('\n[5] 연금 — 목표가 없으면 막대를 세우지 않는다');
  const ps0 = await page.evaluate(() => {
    const e = document.getElementById('s_target'), old = e.value;
    e.value = '0'; renderPensionSim();
    const c = [...document.querySelectorAll('#pension-sim .card')].find(x => /ONE PAGE/.test((x.querySelector('.card-tag') || {}).textContent || ''));
    const r = { svg: c ? c.querySelectorAll('svg, .pso-r').length : -1,
                txt: c ? c.textContent.replace(/\s+/g, ' ') : '' };
    e.value = old; renderPensionSim();
    return r;
  });
  is(ps0.svg === 0, '  목표가 비면 그림을 안 그린다');
  is(/아무 숫자도 만들지 않습니다/.test(ps0.txt), '  무엇을 채워야 하는지 말한다');

  /* 판 X664 — 사장님 말씀 2026-12-01 「재무설계 계산기에서 보험은 전부 빼버려」. 상속 맨 앞의 「사망보험금 · 은행 · 현금」 한 장과
     「사망보장금으로 상속세」 를 뺐습니다. 이제 맨 앞은 상속세 계산서이고, 낼 현금은 「상속세 낼 현금 준비」 한 칸입니다 */
  console.log('\n[6] 상속 — 맨 앞은 계산서 · 보험 세 길은 빠졌다 (판 X664)');
  const lg = await page.evaluate(() => {
    /* 판 X829 — 상속 재산이 비면 계산서 대신 그 칸을 받습니다(0 을 줄줄이 세우지 않음 · check-finwear). 계산서를 재려면 상속 재산을 먼저 적습니다 */ if (!(+document.getElementById('inh_total').value > 0)) document.getElementById('inh_total').value = '150000';
    switchTab('inherit'); renderInherit();
    const all = document.getElementById('inherit-content'), c = all.querySelector('.card');
    return { tag: c ? (c.querySelector('.card-tag') || {}).textContent : '', txt: all.textContent.replace(/\s+/g, ' '),
             lgv: typeof window.lgvSet === 'function' || typeof window.lgvHtml === 'function' };
  });
  is(/INHERITANCE TAX/.test(lg.tag), '  맨 앞 카드가 상속세 계산서다 — ' + lg.tag);
  is(!/ONE QUESTION|DEATH BENEFIT/.test(lg.txt) && !/사망보험금|사망보장금|종신보험/.test(lg.txt) && !lg.lgv, '  사망보험금 · 사망보장금 · 종신보험 이야기가 돌아오지 않았다');

  console.log('\n[7] 상속 — 세금을 단정하지 않는다');
  is(/세무사 확인/.test(lg.txt), '  실제 신고는 세무사 확인이라고 적는다');
  is(/6개월/.test(lg.txt), '  상속세는 6개월 안에 낸다는 것을 말한다');

  console.log('\n[8] 상속 — 낼 현금을 바꾸면 따라 바뀐다');
  const lgFollow = await page.evaluate(() => {
    const e = document.getElementById('inh_cash'); const old = e.value;
    e.value = '30000'; renderInherit();
    const t = document.getElementById('inherit-content').textContent.replace(/\s+/g, ' ');
    e.value = old; renderInherit();
    return /준비한 현금\s*(30,000만원|3억)/.test(t);   /* 판 X829 — 큰 돈은 억으로 */
  });
  is(lgFollow, '  「상속세 낼 현금 준비」 를 3억으로 바꾸면 계산서의 준비한 현금이 3억으로 선다');

  console.log('\n[9] 종합 재무설계 — 그 자리에서 연금 · 달러 · 일시납');
  const cz = await page.evaluate(() => {
    switchTab('total');
    CZ.mode = 'month'; CZ.amt = 50; CZ.years = 10; czPaint();
    const b = document.getElementById('closeOne');
    return { tag: (b.querySelector('.card-tag') || {}).textContent || '',
             txt: b.textContent.replace(/\s+/g, ' ') };
  });
  is(cz.tag === 'CLOSING', '  맨 앞에 클로징 한 장이 선다 — ' + cz.tag);
  ['연금', '달러', '일시납'].forEach(k =>
    is(cz.txt.indexOf(k) >= 0, '  ' + k + ' 갈래가 있다'));
  is(/오늘 정하실 것은 셋입니다/.test(cz.txt), '  「오늘 정하실 것」 으로 닫는다');
  is(/50만원 \(매달\)/.test(cz.txt), '  적으신 금액을 그대로 되짚어 준다');
  is(!/억/.test(cz.txt.split('오늘 정하실 것은 셋입니다')[1] || ''),
     '  50만원을 「50억」 으로 찍지 않는다 — 단위가 맞다');
  is(/서로 대신하지 않습니다/.test(cz.txt), '  세 갈래가 서로 대신하지 않는다고 짚는다');
  is(/심사 결과/.test(cz.txt), '  실제 계약은 심사에 따른다고 밝힌다');
  is(/요건을 충족할 때/.test(cz.txt), '  세제는 「요건 충족 시」 로만 말한다');
  is(/환율 변동/.test(cz.txt), '  외화는 환율로 손실이 날 수 있다고 밝힌다');
  is(/5년납 제안서/.test(cz.txt) && /다른 납입기간 표는 만들지 않습니다/.test(cz.txt),
     '  달러는 제안서에 있는 5년납만 쓰고, 없는 표는 만들지 않는다');

  const cz2 = await page.evaluate(() => {
    CZ.mode = 'lump'; CZ.amt = 10000; czPaint();
    const t = document.getElementById('closeOne').textContent.replace(/\s+/g, ' ');
    CZ.amt = 0; czPaint();
    const t0 = document.getElementById('closeOne').textContent.replace(/\s+/g, ' ');
    CZ.mode = 'month'; CZ.amt = 50; czPaint();
    return { lump: t, zero: t0 };
  });
  is(/해마다 받는 쿠폰/.test(cz2.lump), '  목돈으로 바꾸면 쿠폰을 계산한다');
  is(/비례 환산한 <b>참고치<\/b>|비례 환산한 참고치/.test(cz2.lump),
     '  제안서 기준을 비례 환산한 참고치라고 밝힌다');
  is(/매달 넣는 방식입니다/.test(cz2.lump), '  안 맞는 갈래는 왜 안 되는지 말한다');
  is(/아무 숫자도 만들지 않습니다/.test(cz2.zero), '  금액이 0 이면 지어내지 않는다');

  console.log('\n[10] 부동산 — 내 몫 · 은행 몫 · 매달 나가는 돈');
  const re = await page.evaluate(() => {
    switchTab("realestate"); renderRealEstate();
    const c = document.querySelector('#realestate-content .card');
    return { tag: (c.querySelector('.card-tag') || {}).textContent || '',
             txt: c.textContent.replace(/\s+/g, ' ') };
  });
  is(re.tag === 'ONE PAGE', '  맨 앞 카드가 한 장이다 — ' + re.tag);
  ['내 몫', '은행 몫', '원리금'].forEach(k =>
    is(re.txt.indexOf(k) >= 0, '  ' + k + ' 이 보인다'));
  is(/소득의 \d+%/.test(re.txt), '  소득 대비 몇 퍼센트인지 말해 준다');
  is(/억/.test(re.txt), '  큰 금액은 억으로 적는다 — 「50,000만원」 이 아니라');
  is(/30년 원리금균등 가정/.test(re.txt), '  무엇을 가정했는지 밝힌다');
  is(/금융기관 심사/.test(re.txt), '  한도·금리는 심사에 따른다고 밝힌다');

  console.log('\n[11] 콘솔이 조용하다');
  is(errs.length === 0, '  오류 없음' + (errs.length ? ' — ' + errs.join(' | ') : ''));

  await browser.close();
  srv.close();
  console.log(bad ? '\n✗ ' + bad + '개 어긋남\n'
                  : '\n──────────────────────────────\n한 장 점검 통과 — 다 맞습니다.\n');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
