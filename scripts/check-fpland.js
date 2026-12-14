#!/usr/bin/env node
/* ══════════════════════════════════════════════════════════════════
   check-fpland — 쉬운 상담 14장이 가로 화면에서 「한 장 = 한 화면」 으로 서나 (판 X669)
   사장님 말씀 2026-12-01 「아까 세로버전으로 고객 퀴즈 맞추면서 했던것들 가로 버전으로
   잘 맞춰서 늘려주고, 한장한장 이미지 모두 찍어줘」.

   보는 것 (app/재무설계/쉬운계산기_목업.html)
     [1] 가로 블록이 있고 장마다 왼쪽(L) · 오른쪽(R) 또는 두 칸(.two) 으로 서나
     [2] 폰에서 <b>순서가 안 바뀌나</b> — 메모 · 출처 · 인쇄 단추가 본문보다 먼저 오면
         폰 화면이 달라집니다(가로를 고치다 세로를 깨지 않기). 그래서 그것들은 L 안에 없어야 합니다
     [3] (브라우저) 가로 여섯 크기(1024×768 · 1280×720 · 1280×800 · 1366×768 · 1920×1080 ·
         2560×1440)에서 열네 장 <b>모두 한 화면 안</b>(세로로 안 넘침 · 옆으로 안 샘)
     [4] (브라우저) 가로에서 L 과 R 이 <b>정말 나란히</b> 서나 · 제목 글자가 화면 높이를 따라 커지나
     [5] (브라우저) 폰(390)에서는 L · R 이 위아래로 서고 옆으로 안 샌다
     ★ 맞추려고 <b>고지 문구를 숨기지 않았나</b> — 크기마다 진단서 고지가 보이고 화면 안에 있나
   ⚠ 파일만 엽니다 — 바깥을 한 번도 안 부릅니다.
   ══════════════════════════════════════════════════════════════════ */
const fs = require('fs'), path = require('path');
const F = path.join(process.cwd(), 'app', '재무설계', '쉬운계산기_목업.html');
const s = fs.readFileSync(F, 'utf8');
const bad = [];
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad.push(m); };

console.log('[1] 가로 블록 · 장마다 두 쪽');
is(/@media screen and \(min-width: 900px\) and \(min-aspect-ratio: 5\/4\) \{/.test(s), '가로 블록(@media … min-aspect-ratio 5/4)이 있다');
const secs = [...s.matchAll(/<section class="pg[^"]*" id="(p\d+)"[^>]*>([\s\S]*?)\n<\/section>/g)];
is(secs.length >= 10, `장 ${secs.length}개를 찾았다`);
const noSplit = secs.filter(([, id, b]) => !(/<div class="L">/.test(b) && /<div class="R">/.test(b)) && !/<div class="two/.test(b)).map(x => x[1]);
is(noSplit.length === 0, '장마다 L·R 또는 두 칸(.two)이 있다' + (noSplit.length ? ' — 없음: ' + noSplit.join(',') : ''));

console.log('[2] 폰 순서 — 메모 · 출처 · 인쇄 단추는 L 안에 없다');
const inL = [];
for (const [, id, b] of secs) {
  const i = b.indexOf('<div class="L">'), j = b.indexOf('<div class="R">'); if (i < 0 || j < 0) continue;
  const L = b.slice(i, j);
  if (/class="memo"|class="src"|class="noprint"|class="small hostOn"/.test(L) && !/class="cover"/.test(L)) inL.push(id);
}
is(inL.length === 0, 'L 안의 뒤꼬리(메모 · 출처 · 인쇄)' + (inL.length ? ' — ' + inL.join(',') : ' 없음'));

(async () => {
  let chromium; try { ({ chromium } = require('playwright')); } catch (e) { is(false, 'playwright 가 없습니다'); return done(); }
  const b = await chromium.launch(); const errs = [];
  const SIZES = [[1024, 768], [1280, 720], [1280, 800], [1366, 768], [1920, 1080], [2560, 1440]];
  console.log('[3] 가로 여섯 크기 — 열네 장이 한 화면 안');
  const h2px = {};
  for (const [W, H] of SIZES) {
    const p = await b.newPage({ viewport: { width: W, height: H } }); p.on('pageerror', e => errs.push(e.message));
    await p.route('**://**', r => /^file:/.test(r.request().url()) ? r.continue() : r.abort());
    await p.goto('file://' + F); await p.waitForTimeout(500);
    await p.evaluate(() => document.body.classList.add('nomemo'));
    const n = await p.evaluate(() => document.querySelectorAll('.pg').length), over = [];
    /* 장마다 + 트랙 장(12 · 13)은 트랙 다섯을 다 — 트랙마다 글 길이가 다릅니다 */
    const plan = []; for (let i = 0; i < n; i++) { if (i === 11 || i === 12) for (const t of ['w', 'h', 't', 'v', 'd', 'e', 'c']) plan.push([i, t]); else plan.push([i, null]); }
    for (const [i, trk] of plan) {
      await p.evaluate(([i, trk]) => { if (trk) setTrk(trk); go(i); }, [i, trk]); await p.waitForTimeout(80);
      const m = await p.evaluate(() => { const pg = document.querySelector('.pg.on'), L = pg.querySelector(':scope > .L'), R = pg.querySelector(':scope > .R'), two = pg.querySelector(':scope > .two');
        const side = (a, c) => { if (!a || !c) return null; const x = a.getBoundingClientRect(), y = c.getBoundingClientRect(); return y.left >= x.right - 2 || y.top >= x.bottom - 2; };
        return { sh: document.documentElement.scrollHeight, sw: document.documentElement.scrollWidth, h2: parseFloat(getComputedStyle(pg.querySelector('h2, .qq') || pg).fontSize),
                 lay: pg.classList.contains('lay-top') ? 'top' : 'split',
                 sideBySide: L && R ? (pg.classList.contains('lay-top') ? null : R.getBoundingClientRect().left >= L.getBoundingClientRect().right - 2) : (two ? two.children.length >= 2 && two.children[1].getBoundingClientRect().left >= two.children[0].getBoundingClientRect().right - 2 : null) }; });
      if (m.sh > H + 1 || m.sw > W + 1) over.push(`${i + 1}장${trk ? '(' + trk + ')' : ''} ${m.sw}×${m.sh}`);
      if (m.sideBySide === false) over.push(`${i + 1}장 L·R 이 나란하지 않음`);
      if (i === 1) h2px[H] = m.h2;
    }
    is(over.length === 0, `${W}×${H} — 열네 장 모두 한 화면` + (over.length ? ' — ' + over.join(' · ') : ''));
    /* 한 화면에 맞추려고 <b>준법 문구를 숨기면</b> 안 됩니다 — 진단서의 고지 · 퀴즈의 「심사 결과에 따릅니다」 (1 · 2번) */
    await p.evaluate(() => go(13)); await p.waitForTimeout(80);
    const nt = await p.evaluate(() => { const e = document.querySelector('#p14 .notice'); const r = e && e.getBoundingClientRect(); return !!e && getComputedStyle(e).display !== 'none' && r.height > 10 && r.bottom <= innerHeight + 1 && /확정 금액을 보장하지 않습니다/.test(e.textContent) && /심사(?: 결과)?에 따릅니다/.test(e.textContent) && /요건 충족 시/.test(e.textContent); });
    is(nt, `${W}×${H} — 진단서 고지(확정 아님 · 대출 심사 · 요건 충족 시 — 판 X664 에서 보험 문구를 대출로)가 <b>보이고</b> 화면 안에 있다`);
    await p.close();
  }
  console.log('[4] 제목 글자가 화면 높이를 따라 커지나');
  is(h2px[1440] > h2px[720], `2장 제목 ${h2px[720]}px(720) → ${h2px[1440]}px(1440)`);
  console.log('[5] 폰(390)은 위아래로');
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto('file://' + F); await p.waitForTimeout(400);
  const ph = [];
  for (let i = 0; i < 14; i++) { await p.evaluate(i => go(i), i); await p.waitForTimeout(60);
    const m = await p.evaluate(() => { const pg = document.querySelector('.pg.on'), L = pg.querySelector(':scope > .L'), R = pg.querySelector(':scope > .R');
      return { sw: document.documentElement.scrollWidth, stacked: L && R ? R.getBoundingClientRect().top >= L.getBoundingClientRect().bottom - 2 : true }; });
    if (m.sw > 391 || !m.stacked) ph.push(`${i + 1}장`); }
  is(ph.length === 0, '폰에서 L · R 이 위아래로 서고 옆으로 안 샌다' + (ph.length ? ' — ' + ph.join(',') : ''));
  is(errs.length === 0, '안 터졌다' + (errs.length ? ' — ' + errs[0] : ''));
  await b.close(); done();
})().catch(e => { console.error(e); process.exit(1); });
function done(){
  if (bad.length) { console.error(`\n✗ check-fpland — 고칠 자리 ${bad.length}곳`); process.exit(1); }
  console.log('\n✓ check-fpland — 쉬운 상담 14장이 가로 여섯 크기에서 한 장 = 한 화면으로 서고, 폰은 그대로입니다');
}
