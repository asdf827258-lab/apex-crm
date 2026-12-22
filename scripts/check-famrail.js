/* 판 X991 — 🧭 상담 레일: 🧩 보험추천에서 가족 설계 상담자료로 이어 넘기나 (A안 · B안)

   사장님 말씀 (2026-12-16) 「신입들이 전에 만들었던 상담자료도 쭉 이어갈수 있도록」 → 「A안이랑 B안이랑 둘다 앱에 넣어줘」

   보는 것 — 눈에 보이는 결과로 (8번)
     [1] 순서는 한 곳(fam-rail.js) — 덱의 장 차례와 똑같다 · 덱의 여쭐 말도 거기서 온다 (5번)
     [2] A안(넓은 화면): 오른쪽 목록이 서고, 지금 칸이 ● · 다음 장을 누르면 앱 화면 → 덱으로 이어진다
         덱이 덮여도 목록이 가려지지 않는다
     [3] 덱 안에서 앱 칸과 맞닿은 장을 넘기면 다시 보험추천으로 돌아온다 (앞 · 뒤 둘 다)
     [4] B안(폰): 아래 띠가 서고(n/17) · 목록이 펼쳐지고 · 띠가 마지막 내용을 가리지 않는다
     [5] 저장 0 · 인쇄에 안 찍힌다
     [6] 판 X1000 · 앱(index.html) 안에서 — 설계사 동선 시험(2026-12-17)에서 본 자리
         · 폰: 앱이 띄운 아래 단추 줄(← 워크스페이스 · 🧩 보험추천 · 자료 넣기)이 「← 앞 장 · 다음 장」 을 덮지 않는다
           덱을 열어도 아래 띠가 덱 밑에 남는다
         · 덱 장에서 레일의 「다음」 은 그림을 한 칸씩 채운 뒤 넘어간다 (빈 그림을 건너뛰지 않는다)
         · 넓은 화면: 목록에서 바로 고른 장은 다 채운 채로 선다                                */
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
    first: ((window.FAM_RAIL || [])[0] || {}).app,
    askSame: (window.FAM_RAIL || []).filter(r => r.t && r.ask).every(r => { for (let i = 0; i < APEX.count; i++) if (APEX.title(i) === r.t) return (APEX.note(i) || [])[2] === r.ask; return false; })
  }));
  /* 판 X1065 — 사장님 말씀 (2026-12-18) 「보험 추천은 오직 8장부터만」 — 레일은 🧩 지금 보장 한눈에부터, 덱 칸은 그 뒤 장들 차례 그대로 */
  const d0 = r1.deck.indexOf(r1.rail[0]);
  /* 판 X1125 — 덱 뒤쪽의 부록 · 강의자료(FAM_STORY 의 in:'main')는 보험추천 순서에 안 선다 — 그것만 빼고 차례가 같아야 한다 */
  const appx = await dp.evaluate(() => (window.FAM_STORY || []).filter(r => r.t && r.in === 'main').map(r => r.t));
  ok(appx.length >= 4 && r1.rail.length > 0 && d0 > 0 && JSON.stringify(r1.rail) === JSON.stringify(r1.deck.slice(d0).filter(t => appx.indexOf(t) < 0)), '레일의 덱 칸 = 덱의 「' + r1.rail[0] + '」 부터 차례 (' + r1.rail.length + '장)');
  ok(r1.first === 'reco' && !r1.rail.some(t => ['표지', '보험이란', '가장이 멈추면', '우리가 왜 다른가'].includes(t)), '보험추천 레일은 8장(🧩 지금 보장 한눈에)부터 — 앞의 니즈 · 왜 저희인가 장은 없다');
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
  /* 판 X1125 — 레일의 첫 덱 장은 대장(FAM_RAIL)에서 읽는다 — 이야기 순서를 바꿀 때마다 자를 고치지 않게 (8번) */
  const D1 = await p.evaluate(() => (window.FAM_RAIL || []).find(r => r.t).t);
  ok(await f.evaluate(() => document.getElementById('ttl').textContent).then(t => t.indexOf(D1) >= 0), '그 장(' + D1 + ')부터 열린다');
  const cov = await p.evaluate(() => { const d = document.getElementById('famDeck').getBoundingClientRect(), r = document.getElementById('rla').getBoundingClientRect(); return d.right <= r.left + 1; });
  ok(cov, '덱이 덮여도 오른쪽 목록은 보인다');
  ok(await f.evaluate(() => document.getElementById('back').textContent) === '← 보험추천', '덱의 돌아가기 단추가 「← 보험추천」');

  /* ══ [3] 덱 ↔ 앱 칸 ══ */
  console.log('\n[3] 덱 안에서 넘기면 앱 칸으로');
  /* 판 X1125 — 첫 덱 장(가장이 받았을 때)에는 애니메이션 단계가 있어 「다음」 을 몇 번 눌러야 장이 바뀐다 — 장이 바뀔 때까지 누른다 */
  for (let k = 0; k < 12; k++) { await f.evaluate(() => document.getElementById('next').click()); await p.waitForTimeout(250); if ((await f.evaluate(() => document.getElementById('ttl').textContent)).indexOf(D1) < 0) break; }
  await p.waitForTimeout(300);
  const t2 = await f.evaluate(() => document.getElementById('ttl').textContent);
  const i2 = await at(p);
  const i9 = await p.evaluate(t => window.FAM_RAIL.findIndex(r => r.t === t), D1);   /* 칸 번호는 대장에서 센다 — 못 박지 않는다 (8번) */
  const t2want = await p.evaluate(i => (window.FAM_RAIL[i + 1] || {}).t || '', i9);
  ok(t2want && t2.indexOf(t2want) >= 0 && i2 === i9 + 1 && i9 > 0, '덱 안에서 넘기면 레일도 따라온다 — ' + i2 + ' (' + t2want + ')');
  await p.evaluate(r => APEX_RECO.railGo(r), i9); await p.waitForTimeout(400);
  await f.evaluate(() => document.getElementById('prev').click()); await p.waitForTimeout(500);
  ok(!(await deckShown(p)) && await p.evaluate(() => APEX_RECO.S.view) === 'f', '첫 덱 장(' + D1 + ')에서 「앞」 → 덱이 걷히고 👨‍👩‍👧 가족 한 장으로');
  await p.evaluate(() => { const r = (window.FAM_RAIL || []).findIndex(x => x.t === '보장 배치도'); APEX_RECO.railGo(r); }); await p.waitForTimeout(500);
  ok(await deckShown(p), '레일에서 덱 장을 누르면 다시 덮인다');
  /* 판 X1065 — 첫 칸(🧩 지금 보장 한눈에)에서는 「앞 장」 이 없다 — 니즈 장으로 돌아가지 않는다 */
  await p.evaluate(() => APEX_RECO.railGo(0)); await p.waitForTimeout(300);
  ok(!(await deckShown(p)) && await p.evaluate(() => !!document.querySelector('#rla [data-rlgo="-1"][disabled]')), '첫 칸에서는 「앞 장」 이 잠겨 있다 — 앞의 상담자료로 안 돌아간다');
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
    bar: document.getElementById('rlb').getBoundingClientRect(), ask: (document.querySelector('#rlb .rlask') || {}).textContent || '',
    /* 판 X1018 — 「몇 번째 / 몇 개」 는 순서 대장(fam-rail.js)에서 셉니다 — 숫자를 못 박으면 장을 고칠 때마다 웁니다 (8번) */
    want: (window.FAM_RAIL.findIndex(r => r.app === 'reco') + 1) + '/' + window.FAM_RAIL.length }));
  ok(b0.a === 'none', '폰에는 오른쪽 목록이 없다');
  ok(b0.want.length > 2 && b0.cnt.indexOf('상담자료 ' + b0.want) >= 0, '아래 띠에 「상담자료 ' + b0.want + '」 (보험추천 칸의 차례) — ' + b0.cnt);
  ok(b0.bar.bottom >= 843 && b0.bar.height < 200, '띠가 화면 아래에 붙는다 (' + Math.round(b0.bar.height) + 'px)');
  ok(/여쭐 말/.test(b0.ask), '띠에 여쭐 말이 한 줄');
  await m.locator('#rlCnt').click(); await m.waitForTimeout(200);
  ok(await m.evaluate(() => !document.getElementById('rlsheet').hidden && document.querySelectorAll('#rlsheet .rli').length === window.FAM_RAIL.length), '▾ 를 누르면 순서 대장 칸 수만큼 목록이 펼쳐진다');   /* 판 X1022 — 칸 수는 대장에서 (8번)
  await m.locator('#rlsheet .rli[data-rl="' + await m.evaluate(() => window.FAM_RAIL.findIndex(r => r.t)) + '"]').click(); await m.waitForTimeout(300);
  ok(await deckShown(m), '목록에서 덱 장을 고르면 그 장이 열린다');
  await m.evaluate(() => { document.getElementById('famDeck').style.display = 'none'; APEX_RECO.setView('c'); scrollTo(0, 1e6); }); await m.waitForTimeout(300);
  const lastOk = await m.evaluate(() => { const bar = document.getElementById('rlb').getBoundingClientRect().top; const els = Array.from(document.querySelectorAll('#cv *')).filter(e => e.getBoundingClientRect().height > 0 && (!e.checkVisibility || e.checkVisibility())); const last = els.reduce((a, e) => Math.max(a, e.getBoundingClientRect().bottom), 0); return last <= bar + 1; });
  ok(lastOk, '맨 아래까지 내려도 띠가 마지막 내용을 가리지 않는다');
  await m.close();

  /* ══ [6] 앱 안에서 ══ — 로그인·서버는 smoke.js 의 가짜를 그대로 빌린다 (두 벌 두지 않는다 · 5번) */
  console.log('\n[6] 앱(index.html) 안에서 — 폰 · 넓은 화면');
  const STUB = eval(fs.readFileSync(path.join(ROOT, 'scripts/smoke.js'), 'utf8').match(/const STUB = (`[^`]*`);/)[1]);
  const inApp = async vp => {
    const pg = await browser.newPage({ viewport: vp }); pg.on('pageerror', e => errs.push('앱: ' + e.message)); await block(pg);
    await pg.addInitScript(STUB);
    await pg.goto('http://127.0.0.1:' + PORT + '/app/index.html#home', { waitUntil: 'domcontentloaded', timeout: 90000 });
    await pg.waitForFunction(() => typeof go === 'function', null, { timeout: 60000 }); await pg.waitForTimeout(1500);
    await pg.evaluate(() => { document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide,#arBriefOvl').forEach(x => x.remove());
      OS.profile = { id: 'smoke', name: '점검', role: 'owner', plan: 'vip' }; OS.session = { user: { id: 'smoke' } }; window.toast = function () {};
      setInterval(() => { document.querySelectorAll('#arBriefOvl,#mcPop').forEach(o => o.remove()); }, 200);   /* 「오늘 아침 보고」 · 달력 알림은 늦게 뜬다 — 사람은 닫고 간다 */
      RECO_FROM = 'home'; go('reco'); });
    const fr = await (await pg.waitForSelector('#insightFrame')).contentFrame();
    await fr.waitForFunction(() => window.APEX_RECO && document.querySelector('.rl'), null, { timeout: 30000 }); await pg.waitForTimeout(1800);
    return { pg, fr };
  };
  /* 단추 한가운데를 눌렀을 때 실제로 닿는 것이 보험추천 틀인가 — 앱이 띄운 것이 덮으면 그것이 잡힌다 */
  const hit = async (pg, fr, sel) => { const bx = await (await fr.$(sel)).boundingBox(); if (!bx) return 'no box';
    const pts = [[.5, .5], [.15, .2], [.85, .2], [.15, .85], [.85, .85]].map(([u, v]) => [bx.x + bx.width * u, bx.y + bx.height * v]);
    return pg.evaluate(P => { for (const [x, y] of P) { const e = document.elementFromPoint(x, y); if (!e || e.id !== 'insightFrame') return e ? (e.id || e.className || e.tagName) + '' : 'none'; } return 'insightFrame'; }, pts); };
  const pageNo = (df, t) => df.evaluate(t => { for (let i = 0; i < APEX.count; i++) if (APEX.title(i) === t) return i + 1; return -1; }, t);
  const ttl = df => df.evaluate(() => document.getElementById('ttl').innerText);
  {
    const { pg, fr } = await inApp({ width: 390, height: 844 });
    const h1 = await hit(pg, fr, '#rlb .nx'), h0 = await hit(pg, fr, '#rlb [data-rlgo="-1"]');
    ok(h1 === 'insightFrame' && h0 === 'insightFrame', '폰: 「다음 장 · 앞 장」 을 어디를 눌러도 그 단추에 닿는다 — 앱이 띄운 단추 줄 · 동그란 단추가 안 덮는다 (' + h1 + ' · ' + h0 + ')');
    /* 띠 전체가 앱이 띄운 아래 줄(떠 있는 단추 줄 · 아래 탭)과 한 줄도 안 겹치나 — 걸개는 이 한 곳 (8번) */
    const clash = await pg.evaluate(() => { const F = document.getElementById('insightFrame'), fb = F.getBoundingClientRect();
      const bar = F.contentDocument.getElementById('rlb').getBoundingClientRect(), bot = fb.top + bar.bottom;
      const tops = Array.from(document.querySelectorAll('.fin-float,#tabBar')).filter(e => { const q = e.getBoundingClientRect(), st = getComputedStyle(e);
        return st.display !== 'none' && st.visibility !== 'hidden' && q.height > 0 && q.top < innerHeight; }).map(e => e.getBoundingClientRect().top);
      return tops.length ? Math.round(bot - Math.min(...tops)) : -999; });
    ok(clash !== -999 && clash <= 0, '폰: 아래 띠가 앱의 아래 단추 줄과 겹치지 않는다 (겹친 높이 ' + clash + 'px)');
    await fr.evaluate(() => APEX_RECO.railGo(window.FAM_RAIL.findIndex(r => r.t === '가장은 크게, 평생은 두 겹으로'))); await pg.waitForTimeout(400);
    const df = await frameOf(fr); await pg.waitForTimeout(1200);
    const g = await fr.evaluate(() => ({ deck: document.getElementById('famDeck').getBoundingClientRect().bottom, bar: document.getElementById('rlb').getBoundingClientRect().top }));
    ok(g.deck <= g.bar + 1 && await hit(pg, fr, '#rlb .nx') === 'insightFrame', '폰: 덱을 열어도 아래 띠가 덱 밑에 남고 눌린다');
    const t0 = await ttl(df); await fr.evaluate(() => document.querySelector('#rlb .nx').click()); await pg.waitForTimeout(600); const t1 = await ttl(df);   /* 덮였는지는 위에서 따로 잰다 — 여기서는 「다음」 이 하는 일만 */
    const n0 = +((t0.match(/남은 애니메이션 (\d+)/) || [])[1] || 0), n1 = +((t1.match(/남은 애니메이션 (\d+)/) || [])[1] || 0);
    /* 판 X1124 — 장 번호를 박아 두지 않는다(장이 늘면 헛울음). 그 장이 몇 번째인지 덱에 물어 견준다 (8번) */
    const pnA = await pageNo(df, '가장은 크게, 평생은 두 겹으로');
    ok(n0 > 0 && n1 === n0 - 1 && new RegExp('(^|\\D)' + pnA + ' / \\d+').test(t1), '덱 장에서 「다음」 은 그림을 한 칸 채운다 — 빈 그림을 건너뛰지 않는다 (' + n0 + ' → ' + n1 + ')');
    ok(/그림 채우기/.test(await fr.locator('#rlb .nx').innerText()), '남은 그림이 있으면 단추가 「그림 채우기」 라고 말한다');
    await pg.close();
  }
  {
    const { pg, fr } = await inApp({ width: 1440, height: 900 });
    await fr.locator('#rla [data-rl="' + await fr.evaluate(() => window.FAM_RAIL.findIndex(r => r.t === '가장은 크게, 평생은 두 겹으로')) + '"]').click(); await pg.waitForTimeout(400);
    const df = await frameOf(fr); await pg.waitForTimeout(1200);
    const t = await ttl(df), pnB = await pageNo(df, '가장은 크게, 평생은 두 겹으로');
    ok(new RegExp('(^|\\D)' + pnB + ' / \\d+').test(t) && !/남은 애니메이션/.test(t), '넓은 화면: 목록에서 고른 장은 다 채운 채로 선다 — ' + t.replace(/\s+/g, ' '));
    await pg.close();
  }

  ok(errs.length === 0, '스크립트 오류 없음' + (errs.length ? ' — ' + errs.slice(0, 3).join(' / ') : ''));
  await browser.close(); srv.close();
  console.log('\n──────────────────────────────');
  if (fail.length) { console.log('✗ ' + fail.length + '가지 빨간불'); fail.forEach(x => console.log('  ✗ ' + x)); process.exit(1); }
  console.log('✓ 상담 레일 — 보험추천에서 가족 설계 상담자료로 이어 넘깁니다 (A안 · B안).');
  process.exit(0);
})().catch(e => { console.error(e); srv.close(); process.exit(1); });
