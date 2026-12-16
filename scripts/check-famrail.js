/* 판 X991 — 🧭 상담 레일: 🧩 보험추천에서 가족 설계 상담자료로 이어 넘기나 (A안 · B안)

   사장님 말씀 (2026-12-16) 「신입들이 전에 만들었던 상담자료도 쭉 이어갈수 있도록」 → 「A안이랑 B안이랑 둘다 앱에 넣어줘」

   보는 것 — 눈에 보이는 결과로 (8번)
     [1] 순서는 한 곳(fam-rail.js) — 덱의 장 차례와 똑같다 · 덱의 여쭐 말도 거기서 온다 (5번)
     [2] A안(넓은 화면): 오른쪽 목록이 서고, 지금 칸이 ● · 다음 장을 누르면 앱 화면 → 덱으로 이어진다
         덱이 덮여도 목록이 가려지지 않는다
     [3] 덱 안에서 앱 칸과 맞닿은 장을 넘기면 다시 보험추천으로 돌아온다 (앞 · 뒤 둘 다)
     [4] B안(폰): 아래 띠가 서고(n/17) · 목록이 펼쳐지고 · 띠가 마지막 내용을 가리지 않는다
     [5] 저장 0 · 인쇄에 안 찍힌다                                                        */
const { chromium } = require('playwright');
const http = require('http'); const fs = require('fs'); const path = require('path');
const ROOT = process.cwd(), PORT = 8874;
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}).listen(PORT);
const RECO = '/app/insight-reco.html';
const DECK = '/app/' + encodeURIComponent('상담자료') + '/' + encodeURIComponent('가족설계_상담자료.html');
const fail = [];
const ok = (c, m) => { if (!c) fail.push(m); else console.log('  ✓ ' + m); };
const block = p => p.route('**://**', r => (/^https?:\/\/127\.0\.0\.1[:/]/.test(r.request().url()) ? r.continue() : r.abort()));
const at = p => p.evaluate(() => APEX_RECO.rail());
const deckShown = p => p.evaluate(() => getComputedStyle(document.getElementById('famDeck')).display !== 'none');
const frameOf = async p => { const f = await (await p.$('#famFrame')).contentFrame(); await f.waitForFunction(() => window.APEX && APEX.count > 0, null, { timeout: 30000 }); return f; };

(async () => {
  const browser = await chromium.launch();
  const errs = [];

  /* ══ [1] 순서는 한 곳 ══ */
  console.log('\n[1] 순서는 fam-rail.js 한 곳');
  const dp = await browser.newPage({ viewport: { width: 1600, height: 900 } });
  dp.on('pageerror', e => errs.push('덱: ' + e.message)); await block(dp);
  await dp.goto('http://127.0.0.1:' + PORT + DECK, { waitUntil: 'domcontentloaded' });
  await dp.waitForFunction(() => window.APEX && APEX.count > 0);
  const r1 = await dp.evaluate(() => ({
    deck: Array.from({ length: APEX.count }, (_, i) => APEX.title(i)),
    rail: (window.FAM_RAIL || []).filter(r => r.t).map(r => r.t),
    apps: (window.FAM_RAIL || []).filter(r => r.app).map(r => r.app),
    askSame: (window.FAM_RAIL || []).filter(r => r.t && r.ask).every(r => { for (let i = 0; i < APEX.count; i++) if (APEX.title(i) === r.t) return (APEX.note(i) || [])[2] === r.ask; return false; })
  }));
  ok(r1.rail.length > 0 && JSON.stringify(r1.rail) === JSON.stringify(r1.deck), '레일의 덱 칸 = 덱의 장 차례 (' + r1.deck.length + '장)');
  ok(r1.apps.join() === 'reco,fam', '앱 칸 둘 — 🧩 보험추천 · 👨‍👩‍👧 가족 한 장');
  ok(r1.askSame, '덱의 「여쭐 말」 이 레일에서 온다 — 두 곳에 따로 적지 않는다');
  await dp.close();

  /* ══ [2] A안 ══ */
  console.log('\n[2] A안 — 넓은 화면');
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  p.on('pageerror', e => errs.push('A: ' + e.message)); await block(p);
  await p.goto('http://127.0.0.1:' + PORT + RECO, { waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => window.APEX_RECO && document.querySelector('#rla .rli'));
  await p.evaluate(() => APEX_RECO.setView('c'));
  const a0 = await p.evaluate(() => { const r = document.getElementById('rla').getBoundingClientRect(), w = document.querySelector('.wrap').getBoundingClientRect();
    return { vis: getComputedStyle(document.getElementById('rla')).display !== 'none' && r.width > 200, apart: w.right <= r.left + 1, b: getComputedStyle(document.getElementById('rlb')).display,
      on: (document.querySelector('#rla .rli.on') || {}).textContent || '', n: document.querySelectorAll('#rla .rli').length }; });
  ok(a0.vis, '오른쪽 목록이 선다');
  ok(a0.apart, '본문과 겹치지 않는다');
  ok(a0.b === 'none', '넓은 화면에는 아래 띠가 없다');
  ok(/지금 보장/.test(a0.on), '지금 칸 ● = 🧩 지금 보장 한눈에 — ' + a0.on.trim());
  await p.locator('#rla .rlnav .nx').click(); await p.waitForTimeout(300);
  ok(await p.evaluate(() => APEX_RECO.S.view) === 'f', '다음 장 → 👨‍👩‍👧 가족 한 장 화면으로 바뀐다');
  await p.locator('#rla .rlnav .nx').click();
  const f = await frameOf(p);
  ok(await deckShown(p), '다음 장 → 가족 설계 상담자료가 덮여 열린다');
  ok(await f.evaluate(() => document.getElementById('ttl').textContent).then(t => /보장 배치도/.test(t)), '그 장(보장 배치도)부터 열린다');
  const cov = await p.evaluate(() => { const d = document.getElementById('famDeck').getBoundingClientRect(), r = document.getElementById('rla').getBoundingClientRect(); return d.right <= r.left + 1; });
  ok(cov, '덱이 덮여도 오른쪽 목록은 보인다');
  ok(await f.evaluate(() => document.getElementById('back').textContent) === '← 보험추천', '덱의 돌아가기 단추가 「← 보험추천」');

  /* ══ [3] 덱 ↔ 앱 칸 ══ */
  console.log('\n[3] 덱 안에서 넘기면 앱 칸으로');
  await f.evaluate(() => document.getElementById('next').click()); await p.waitForTimeout(400);
  const t2 = await f.evaluate(() => document.getElementById('ttl').textContent);
  const i2 = await at(p);
  ok(/배치도|아프면/.test(t2) && i2 >= 9, '덱 안에서 넘기면 레일도 따라온다 — ' + i2);
  await p.evaluate(() => { const r = (window.FAM_RAIL || []).findIndex(x => x.t === '보장 배치도'); APEX_RECO.railGo(r); }); await p.waitForTimeout(400);
  await f.evaluate(() => document.getElementById('prev').click()); await p.waitForTimeout(500);
  ok(!(await deckShown(p)) && await p.evaluate(() => APEX_RECO.S.view) === 'f', '배치도에서 「앞」 → 덱이 걷히고 👨‍👩‍👧 가족 한 장으로');
  await p.evaluate(() => { const r = (window.FAM_RAIL || []).findIndex(x => x.t === '가장이 멈추면'); APEX_RECO.railGo(r); }); await p.waitForTimeout(500);
  ok(await deckShown(p), '레일에서 덱 장을 누르면 다시 덮인다');
  for (let k = 0; k < 8 && await deckShown(p); k++) { await f.evaluate(() => document.getElementById('next').click()); await p.waitForTimeout(250); }
  ok(!(await deckShown(p)) && await p.evaluate(() => APEX_RECO.S.view) === 'c', '「가장이 1년 쉬면」 끝에서 「다음」 → 🧩 보험추천(고객과 함께 보기)으로');
  await p.evaluate(() => { const r = (window.FAM_RAIL || []).findIndex(x => x.t === '맺음'); APEX_RECO.railGo(r); }); await p.waitForTimeout(400);
  await f.evaluate(() => document.getElementById('back').click()); await p.waitForTimeout(300);
  ok(!(await deckShown(p)), '「← 보험추천」 을 누르면 덱이 걷힌다');
  await p.evaluate(() => APEX_RECO.setView('p')); await p.waitForTimeout(200);
  ok(/지금 보장/.test(await p.evaluate(() => document.querySelector('#rla .rli.on').textContent)), '탭으로 화면을 바꾸면 그 앱 칸이 「지금」');

  /* ══ [5] 저장 · 인쇄 ══ */
  console.log('\n[5] 저장 0 · 인쇄');
  const keys = await p.evaluate(() => Object.keys(localStorage).filter(k => /rail|fam/i.test(k)));
  ok(keys.length === 0, '레일 · 덱이 저장칸을 안 쓴다');
  await p.emulateMedia({ media: 'print' });
  ok(await p.evaluate(() => ['rla', 'rlb', 'famDeck'].every(id => getComputedStyle(document.getElementById(id)).display === 'none')), '인쇄에는 레일 · 띠 · 덱이 안 찍힌다');
  await p.close();

  /* ══ [4] B안 ══ */
  console.log('\n[4] B안 — 폰');
  const m = await browser.newPage({ viewport: { width: 390, height: 844 } });
  m.on('pageerror', e => errs.push('B: ' + e.message)); await block(m);
  await m.goto('http://127.0.0.1:' + PORT + RECO, { waitUntil: 'domcontentloaded' });
  await m.waitForFunction(() => window.APEX_RECO && document.querySelector('#rlb .cnt'));
  await m.evaluate(() => APEX_RECO.setView('c')); await m.waitForTimeout(200);
  const b0 = await m.evaluate(() => ({ a: getComputedStyle(document.getElementById('rla')).display, cnt: document.getElementById('rlCnt').textContent,
    bar: document.getElementById('rlb').getBoundingClientRect(), ask: (document.querySelector('#rlb .rlask') || {}).textContent || '' }));
  ok(b0.a === 'none', '폰에는 오른쪽 목록이 없다');
  ok(/상담자료 8\/17/.test(b0.cnt), '아래 띠에 「상담자료 8/17」 — ' + b0.cnt);
  ok(b0.bar.bottom >= 843 && b0.bar.height < 200, '띠가 화면 아래에 붙는다 (' + Math.round(b0.bar.height) + 'px)');
  ok(/여쭐 말/.test(b0.ask), '띠에 여쭐 말이 한 줄');
  await m.locator('#rlCnt').click(); await m.waitForTimeout(200);
  ok(await m.evaluate(() => !document.getElementById('rlsheet').hidden && document.querySelectorAll('#rlsheet .rli').length === 17), '▾ 를 누르면 17칸 목록이 펼쳐진다');
  await m.locator('#rlsheet .rli').nth(0).click(); await m.waitForTimeout(300);
  ok(await deckShown(m), '목록에서 고르면 그 장이 열린다 (표지)');
  await m.evaluate(() => { document.getElementById('famDeck').style.display = 'none'; APEX_RECO.setView('c'); scrollTo(0, 1e6); }); await m.waitForTimeout(300);
  const lastOk = await m.evaluate(() => { const bar = document.getElementById('rlb').getBoundingClientRect().top; const els = Array.from(document.querySelectorAll('#cv *')).filter(e => e.getBoundingClientRect().height > 0 && (!e.checkVisibility || e.checkVisibility())); const last = els.reduce((a, e) => Math.max(a, e.getBoundingClientRect().bottom), 0); return last <= bar + 1; });
  ok(lastOk, '맨 아래까지 내려도 띠가 마지막 내용을 가리지 않는다');
  await m.close();

  ok(errs.length === 0, '스크립트 오류 없음' + (errs.length ? ' — ' + errs.slice(0, 3).join(' / ') : ''));
  await browser.close(); srv.close();
  console.log('\n──────────────────────────────');
  if (fail.length) { console.log('✗ ' + fail.length + '가지 빨간불'); fail.forEach(x => console.log('  ✗ ' + x)); process.exit(1); }
  console.log('✓ 상담 레일 — 보험추천에서 가족 설계 상담자료로 이어 넘깁니다 (A안 · B안).');
  process.exit(0);
})().catch(e => { console.error(e); srv.close(); process.exit(1); });
