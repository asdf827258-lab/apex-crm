/* 🧩 전·후 만들기 → 빠진 만큼 상품 추천 · 판 X1035 (app/ba-cut.js bctReco* · app/insight-reco.html ?from=ba)

   사장님 말씀 2026-12-18 「보장분석 전후 만들기에서도 잘 되는지 찾아봐
                          뺀 보장만큼 보험을 비교해서 바로 화면에 추천 띄울수 있도록」

   보는 것
     [1] 뺀 금액 = 「줄어드는 담보」 와 같은 수 — 남는 계약 · 새 보험으로 채운 만큼은 빠진다 · 한 칸 안에서는 큰 것 하나
     [2] 추천 칸이 없는 담보(사망 · 유사암 …)는 버리지 않고 「설계서로」 이름이 넘어간다
     [3] 주소에 이름이 안 실린다 (3번) · 나이 · 성별만
     [4] 결과 칸에 단추가 서고, 누르면 <b>이 화면 위에</b> 추천이 뜬다 — 칸마다 「뺀 만큼」 · 카드가 선다
     [5] 나이를 모르면 40세로 짐작하지 않는다 (1번)
     [6] 「← 전·후 만들기」 가 덮개를 닫는다
     [7] 그냥 연 보험추천은 예전 그대로 (뺀 만큼 칸 없음 · 보장분석 넣기 칸 있음)
     [8] 오류 0 · 바깥 요청 0(글꼴 빼고)                                                                   */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = process.cwd();
const srv = http.createServer((rq, rs) => {
  let f = path.join(ROOT, decodeURIComponent(url.parse(rq.url).pathname));
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': /\.js$/.test(f) ? 'text/javascript; charset=utf-8' : /\.css$/.test(f) ? 'text/css; charset=utf-8' : 'text/html; charset=utf-8' });
  fs.createReadStream(f).pipe(rs);
});
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = t => console.log('\n' + t);
const FONT = /fonts\.googleapis|fonts\.gstatic|cdn\.jsdelivr\.net\/npm\/pretendard/;

const PLAN = () => {
  S.who.name = '홍길동'; S.who.age = '45'; S.who.sex = '남';
  S.before = [
    { nm: '견본 암보험', premMan: '8', act: 'cancel', cov: { antican: 5000, anticanD: 4000, cancerI: 3000, stroke: 1000, brain: 2000, nurUD: 15, cancer2: 600, deathD: 1000 } },
    { nm: '견본 건강', premMan: '5', act: 'keep', cov: { brain: 1000, heartA: 1000 } }
  ];
  S.after = [];
  render();
};

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const port = srv.address().port, B = 'http://127.0.0.1:' + port + '/app/';
  const br = await chromium.launch();
  const page = await br.newPage({ viewport: { width: 1366, height: 900 } });
  const errs = [], out = [];
  page.on('pageerror', e => errs.push(e.message));
  await page.route('**://**', r => { const u = r.request().url(); if (/^http:\/\/127\.0\.0\.1[:/]/.test(u)) return r.continue(); if (!FONT.test(u)) out.push(u); r.abort(); });
  await page.goto(B + 'ba.html', { waitUntil: 'load' });
  await page.waitForTimeout(600);
  await page.evaluate(PLAN);
  await page.waitForTimeout(300);

  head('[1] 뺀 금액 = 줄어드는 담보 · 채운 만큼 빠짐 · 큰 것 하나');
  const g1 = await page.evaluate(() => bctRecoGap());
  is(g1.g.ctreat === 5000, '항암 방사선 5천 · 약물 4천 → 한 칸 큰 것 5천 (지금 ' + g1.g.ctreat + ')');
  is(g1.g.cdiag === 3000, '통합암 3천 → 암 진단비 3천');
  is(g1.g.brain === 2000, '뇌혈관 3천 중 남는 계약 1천 → 2천 (뇌졸중 1천보다 큼)');
  is(g1.g.care === 15, '간병인 일당 15만 → 간병인 칸 (한장비교 묶음에 없는 담보도)');
  is(!('heart' in g1.g), '남는 계약의 심장은 안 빠졌으니 칸이 없다');
  const g2 = await page.evaluate(() => { S.after = [{ nm: '견본 새 암', premMan: '3', cov: { cancerI: 3000 } }]; render(); const r = bctRecoGap(); S.after = []; render(); return r; });
  is(!('cdiag' in g2.g), '새 보험으로 통합암 3천을 채우면 암 진단비 칸이 빠진다');

  head('[2] 추천 칸이 없는 담보 — 「설계서로」');
  is(g1.miss.length === 2 && g1.miss.every(n => typeof n === 'string' && n.length > 1), '사망 · 유사암 두 건이 이름으로 넘어간다 (' + g1.miss.join(' · ') + ')');

  head('[3] 주소 — 이름 없음');
  const u = await page.evaluate(() => bctRecoUrl());
  is(!/홍길동|%ED%99%8D/.test(u), '주소에 이름이 없다');
  is(/age=45/.test(u) && /sex=M/.test(u), '나이 · 성별은 실린다');

  head('[4] 단추 → 이 화면 위에 추천');
  const btn = await page.$('.bct-rc');
  is(!!btn && /4칸/.test(await btn.innerText()), '결과 칸에 「🧩 빠진 만큼 상품 추천 · 4칸」');
  if (btn) await btn.click();
  await page.waitForTimeout(2500);
  const fr = page.frames().find(f => /insight-reco\.html\?from=ba/.test(f.url()));
  is(!!fr, '덮개 안에 보험추천이 열린다');
  if (fr) {
    const r = await fr.evaluate(() => ({
      gap: !document.getElementById('gapBox').hidden, sec2: document.getElementById('sec2').hidden,
      cov: [...document.querySelectorAll('#cov .cv1')].map(x => x.innerText.replace(/\s+/g, ' ')),
      cards: document.querySelectorAll('#cards > .card, #cards > article, #cards > section, #cards > div:not(.none)').length,
      miss: document.getElementById('gapBox').innerText, card1: (document.querySelector('#cards') || {}).innerText || ''
    }));
    is(r.gap && r.sec2, '「뺀 만큼」 칸이 서고 보장분석 넣기 칸은 접힌다');
    is(r.cov.length === 4 && r.cov.every(t => /뺀 만큼/.test(t)), '칸 넷 모두 「뺀 만큼」 (' + r.cov.length + ')');
    is(r.cov.some(t => /항암약물.*뺀 만큼 5,000만/.test(t)) && r.cov.some(t => /간병인.*15만\/일/.test(t)), '금액이 그대로 — 항암 5,000만 · 간병인 15만/일');
    is(r.cards === 4, '추천 카드 넷 (' + r.cards + ')');
    is(/설계서로/.test(r.miss) && r.miss.includes(g1.miss[0]), '칸 없는 담보 이름이 화면에 선다');
    is(/뺀 만큼 5,000만 중 지금/.test(r.card1), '카드도 「목표」 가 아니라 「뺀 만큼」');

    head('[6] ← 전·후 만들기');
    await fr.click('.bar a.bk');
    await page.waitForTimeout(300);
    is(await page.evaluate(() => getComputedStyle(document.getElementById('bctReco')).display) === 'none', '덮개가 닫힌다');
  }

  head('[5] 나이를 모르면');
  const p2 = await br.newPage();
  p2.on('pageerror', e => errs.push(e.message));
  await p2.route('**://**', r => /^http:\/\/127\.0\.0\.1[:/]/.test(r.request().url()) ? r.continue() : r.abort());
  await p2.goto(B + 'insight-reco.html?from=ba&gap=cdiag%3A3000&sex=F', { waitUntil: 'load' });
  await p2.waitForTimeout(1500);
  const n5 = await p2.evaluate(() => ({ cards: document.getElementById('cards').innerText, age: document.getElementById('age').value }));
  is(/짐작한 나이로는 만들지 않습니다/.test(n5.cards) && n5.age === '', '카드 대신 「나이를 넣으면」 — 40세로 세우지 않는다');

  head('[7] 그냥 연 보험추천은 그대로');
  await p2.goto(B + 'insight-reco.html', { waitUntil: 'load' });
  await p2.waitForTimeout(1500);
  const n7 = await p2.evaluate(() => ({ gap: document.getElementById('gapBox').hidden, sec2: document.getElementById('sec2').hidden, t: document.getElementById('cov').innerText }));
  is(n7.gap && !n7.sec2 && /목표/.test(n7.t) && !/뺀 만큼/.test(n7.t), '뺀 만큼 칸 없음 · 보장분석 넣기 있음 · 「목표」');

  head('[8] 오류 · 바깥 요청');
  is(!errs.length, '오류 0' + (errs.length ? ' — ' + errs.slice(0, 3).join(' | ') : ''));
  is(!out.length, '바깥 요청 0' + (out.length ? ' — ' + out.slice(0, 3).join(' ') : ''));

  await br.close(); srv.close();
  console.log(bad ? '\n✗ ' + bad + '곳' : '\n✓ 전·후 만들기 → 빠진 만큼 추천');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
