/* 🧩 <b>보험추천이 보장분석 전·후와 같은 옷인가 · 8장부터만인가 · 상담자료 끝에서 이어지나</b> — 판 X1059

   사장님 말씀 (2026-12-18) — 「보험추천이 보험 상담자료랑 같이 있어서 그런데, 이거 글씨도 너무 크고 해서,
   보장분석 전후 상담자료에 테마로 만들어, 똑같이 그리고 앞에 상담자료는 다 없애버려 보험추천에서는」
   「보장분석 상담자료에서 맨뒤에 보험추천 누르면 넘어가도록 이어가서 만들고」
   「보험 추천은 오직 8장부터만! 나오게 앞에는 필요가없어」 · 「상담은 보장분석 상담자료에서만 할거야」

   ── 여기서 재는 것 (눈에 보이는 결과로 — 8번) ──────────────────────
     [1] ★★ 보험추천과 보장분석 전·후(ba.html)가 <b>화면에 찍는 색 · 글꼴 · 바탕 글씨 크기</b>가 같은가
     [2] ★★ 보험추천의 상담 순서는 <b>🧩 지금 보장 한눈에(8장)부터</b> — 표지 · 니즈 · 왜 저희인가 장이 없나
     [3] ★★ 보장분석 상담자료의 맨 끝(맺음)에 <b>「🧩 보험추천으로」</b> 가 서고, 누르면 보험추천으로 가나
            (보험추천에서 연 덱에는 안 섬 — 거기서는 이미 보험추천입니다)
     [4] ★  앱이 그 부름(apex:reco)을 받아 보험추천 화면을 여나 — 같은 주소에서 온 것만
*/
'use strict';
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');

const ROOT = path.join(__dirname, '..');
const RECO = '/app/insight-reco.html', BA = '/app/ba.html';
const MAIN = '/app/상담자료/' + encodeURIComponent('메인 상담자료.html');
const FAM = '/app/상담자료/' + encodeURIComponent('가족설계_상담자료.html');
const MT = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2' };
/* 견주는 색 이름 — 걸개는 여기 한 곳 (8번) */
const TOK = ['--t-point', '--t-point-l', '--t-bg', '--t-card', '--t-ink', '--t-sub', '--t-line', '--t-pos', '--t-warn', '--t-neg'];

let fails = 0;
const head = t => console.log('\n' + t);
const is = (ok, msg) => { console.log((ok ? '  ✓ ' : '  ✗ ') + msg); if (!ok) fails++; };

const srv = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (!p.startsWith(ROOT)) { s.writeHead(403); s.end(); return; }
  fs.readFile(p, (e, d) => {
    if (e) { s.writeHead(404); s.end(''); return; }
    s.writeHead(200, { 'Content-Type': MT[path.extname(p).toLowerCase()] || 'application/octet-stream' }); s.end(d);
  });
});

srv.listen(0, async () => {
  const BASE = 'http://127.0.0.1:' + srv.address().port;
  const b = await chromium.launch();
  const errs = [];
  const page = async (url, w, h) => {
    const p = await b.newPage({ viewport: { width: w || 1440, height: h || 900 } });
    await p.route('**://**', r => r.request().url().startsWith(BASE) ? r.continue() : r.abort());
    p.on('pageerror', e => errs.push(url.split('/').pop() + ': ' + e.message));
    await p.goto(BASE + url, { waitUntil: 'load' }); await p.waitForTimeout(1500);
    return p;
  };
  const look = p => p.evaluate(T => { const r = getComputedStyle(document.documentElement), bd = getComputedStyle(document.body);
    const o = {}; T.forEach(t => o[t] = r.getPropertyValue(t).trim().toUpperCase());
    return { tok: o, ff: bd.fontFamily.split(',')[0].replace(/"/g, '').trim(), fs: bd.fontSize }; }, TOK);

  head('[1] ★★ 보험추천 = 보장분석 전·후 — 색 · 글꼴 · 바탕 글씨');
  const pb = await page(BA), ba = await look(pb); await pb.close();
  const pr = await page(RECO), rc = await look(pr);
  const diff = TOK.filter(t => ba.tok[t] !== rc.tok[t]);
  is(!diff.length, '색 ' + TOK.length + '가지가 같다' + (diff.length ? ' — 다름: ' + diff.map(t => t + ' ' + rc.tok[t] + '≠' + ba.tok[t]).join(' · ') : ' (포인트 ' + rc.tok['--t-point'] + ')'));
  is(rc.ff === ba.ff, '글꼴 ' + rc.ff + ' = ' + ba.ff);
  is(rc.fs === ba.fs, '바탕 글씨 ' + rc.fs + ' = ' + ba.fs);
  const big = await pr.evaluate(() => { let n = 0; document.querySelectorAll('.wrap p, .wrap .lead, .wrap .lb, .wrap td').forEach(e => { if (e.offsetParent && parseFloat(getComputedStyle(e).fontSize) > 16) n++; }); return n; });
  is(big === 0, '본문 글(설명 · 이름표 · 표)에 16px 넘는 글씨가 없다 — ' + big + '곳');

  head('[2] ★★ 보험추천의 상담 순서는 8장(🧩 지금 보장 한눈에)부터');
  const rl = await pr.evaluate(() => ({ first: (window.FAM_RAIL[0] || {}).app, names: window.FAM_RAIL.map(r => r.t || r.app),
    at: (window.FAM_STORY || []).filter(r => !r.main && r.in !== 'main').findIndex(r => r.app === 'reco') + 1,
    shown: [...document.querySelectorAll('#rla .rli')].map(e => e.textContent) }));
  is(rl.first === 'reco', '첫 칸이 🧩 지금 보장 한눈에 (예전 보험추천 순서의 ' + rl.at + '장)');
  const pre = ['표지', '보험이란', '두 사람 이야기', '평생을 한 장으로', '우리 집 돈의 길', '가장이 멈추면', '우리가 왜 다른가'];
  is(!rl.names.some(n => pre.includes(n)) && !rl.shown.some(t => /표지|보험의 뜻|민수와 준호|두 개의 월급|월급날 돈의 순서|가장이 1년 쉬면|왜 저희인가/.test(t)), '앞의 상담자료(표지 ~ 왜 저희인가)는 목록에도 순서에도 없다 — ' + rl.shown.length + '칸');
  await pr.close();

  head('[3] ★★ 보장분석 상담자료 맨 끝 「🧩 보험추천으로」');
  const pm = await page(MAIN);
  await pm.evaluate(() => famDeckOpen('맺음')); await pm.waitForTimeout(1500);
  const fr = await (await pm.$('#famDeck iframe')).contentFrame();
  await fr.waitForFunction(() => window.APEX && APEX.count > 0, null, { timeout: 30000 });
  await pm.waitForTimeout(600);
  const bt = await fr.evaluate(() => { const e = document.getElementById('toReco'), s = e && [...document.querySelectorAll('.slide')].find(x => x.contains(e));
    return { ok: !!e && !e.hidden, slide: s ? s.dataset.t : '', last: (window.FAM_MAIN || []).filter(r => r.t).slice(-2).map(r => r.t) }; });
  is(bt.ok && bt.slide === '맺음', '맺음 장에 「🧩 보험추천으로」 가 선다');
  await Promise.all([pm.waitForURL(/insight-reco\.html/, { timeout: 15000 }).catch(() => {}), fr.evaluate(() => document.getElementById('toReco').click())]);
  await pm.waitForTimeout(800);
  is(/insight-reco\.html/.test(pm.url()), '누르면 보험추천으로 간다 (따로 연 상담자료 — ' + pm.url().split('/').pop() + ')');
  await pm.close();
  const pf = await page(FAM + '?from=reco');
  is(await pf.evaluate(() => document.getElementById('toReco').hidden), '보험추천에서 연 덱에는 안 선다');
  await pf.close();

  head('[4] ★  앱이 apex:reco 를 받아 보험추천을 연다 — 같은 주소에서 온 것만');
  const idx = fs.readFileSync(path.join(ROOT, 'app', 'index.html'), 'utf8');
  const at = idx.indexOf("m.t==='apex:reco'");
  const before = idx.lastIndexOf('addEventListener(\'message\'', at), guard = idx.slice(before, at);
  is(at > 0 && /go\('reco'\)/.test(idx.slice(at, at + 120)), '받으면 go(\'reco\') — 이름 · 연락처는 안 넘긴다');
  is(before > 0 && /ev\.origin!==location\.origin\)return/.test(guard), '같은 주소(origin)에서 온 부름만 받는다');

  head('[5] 페이지 오류');
  is(!errs.length, errs.length ? errs.slice(0, 3).join(' | ') : '없음');
  await b.close(); srv.close();
  console.log('\n──────────────────────────────');
  console.log(fails ? '✗ ' + fails + '군데 — 보험추천 옷 · 8장부터 · 끝에서 이어짐이 어긋납니다' : '✓ 보험추천 = 보장분석 전·후 옷 · 8장부터만 · 상담자료 끝에서 바로 (판 X1059)');
  process.exit(fails ? 1 : 0);
});
