/* check-pbglance — 재무설계 계산기가 「한눈에」 서고, 발표 덱이 움직임 없이 다 보이나 (판 X726)

   사장님 말씀 (2026-12-03) 「애니메이션 효과등을 고정시키고, 보일수 있도록 만들어줘 그리고 전체적으로 한눈에
   안들어오는것들을 테마를 다시 정리해 종합대시보드도 그렇고 다 비슷해 … 발표덱도 모두 해서 다 열어봐」.

   재어 둔 값(고치기 전) — 1440×900 에서 메뉴 머리띠가 <b>380px</b> 이고 sticky 라 내려도 늘 그 자리를 잡았습니다(본문 반쪽).
   종합 대시보드 첫 화면에 숫자 칸이 하나도 안 보였고, 지출 도넛이 <b>열두 빛깔</b>, 화면 곳곳에 파랑 · 보라 · 청록 글자가 박혀 있었습니다.
   합본 덱은 장을 열면 글 · 표 · 그림이 최대 1초 남짓 늦게 하나씩 나타나 발표자 미리보기 · 캡처에서 비어 보였습니다.

   재는 것
     [1] 메뉴 — 컴퓨터(1440)에서 머리띠가 따라 내려오지 않는다(sticky 아님) · 높이 260px 이하 · 종합 대시보드의 한눈 숫자 칸이 첫 화면(900) 안에 선다
     [2] 색 — 옛 계산기 그리는 코드에 토스 파랑 · 보라 · 청록 hex 가 안 남았다(SVG 속성 제외) · 색은 pb-theme.css 한 곳(--pb-*) ·
         도넛은 큰 순서 다섯 + 「그 밖」(여섯 칸 이하) · 합계는 그대로
     [3] 인쇄 창 — 따로 여는 인쇄 창(가이드맵 · 한 장 인쇄)이 <style> 만 옮기므로 --pb-* 값을 같이 싣는다(finPbRoot) — 안 그러면 남색 머리가 흰 글씨만 남습니다
     [4] 발표 덱 — 합본 · 쉬운 상담 · 상담덱 · 새 계산기 보여 주기: 장을 연 <b>바로 그 순간</b> 움직임(animation)이 걸린 것이 없고 다 보인다(불투명)
   ⚠ 바깥을 한 번도 안 부릅니다. */
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const bad = [];
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad.push(m); };
const FIN = fs.readFileSync(path.join(ROOT, 'app/finance.html'), 'utf8');

console.log('[2] 색 (정적)');
const st = FIN.indexOf('</style>', FIN.indexOf('<style id="finPbTheme"')   /* 판 X831 — 꺼 둔 덮개(media="not all")도 같은 자리 */);
const code = FIN.slice(st);
const TOSS = /#(1A56DB|1D4ED8|2563EB|3182F6|1B64DA|3B82F6|60A5FA|93C5FD|38BDF8|7C3AED|8B5CF6|6D28D9|5B34AD|0891B2|06B6D4|0E7490)\b/gi;
const left = [];
code.split('\n').forEach((ln, i) => { let m; TOSS.lastIndex = 0; while ((m = TOSS.exec(ln))) { const pre = ln.slice(Math.max(0, m.index - 40), m.index);
  if (/(stroke|fill|stop-color)\s*=\s*["']?[^"'>]*$/.test(pre)) continue; left.push(m[0] + ' @' + ln.trim().slice(0, 50)); } });
is(left.length === 0, '옛 계산기 그리는 코드에 파랑 · 보라 · 청록 hex 가 없다(색은 --pb-*)' + (left.length ? ` — ${left.length}곳: ` + left.slice(0, 3).join(' / ') : ''));
is(/function finRank\(/.test(FIN) && /finRank\(expSegs\)/.test(FIN) && /finRank\(savSegs\)/.test(FIN), '지출 · 저축 도넛은 finRank 하나로 큰 순서 + 「그 밖」');
const PBT = fs.readFileSync(path.join(ROOT, 'app/재무설계/pb-theme.css'), 'utf8');
is(['3182F6', 'F04452', '03B26C', 'FE9800', '6B5CE7', 'EC4899', '0EA5E9'].every(h => new RegExp('svg \\[fill="#' + h + '" i\\]\\{fill:var\\(--pb-').test(PBT)),
  '덱 · 계산기 그림(apex-tracks · apex-fp10) 속 토스 색을 pb-theme.css 한 곳에서 남색 · 금 · 뜻 색으로 바꿔 입힌다');
is(/function finPbRoot\(/.test(FIN) && (FIN.match(/\+= ?finPbRoot\(\)/g) || []).length >= 2, '따로 여는 인쇄 창 둘 다 --pb-* 값을 싣는다(finPbRoot)');

(async () => {
  let chromium; try { ({ chromium } = require('playwright')); } catch (e) { is(false, 'playwright 가 없습니다'); return done(); }
  const b = await chromium.launch(), errs = [];
  const open = async (rel, vp) => { const p = await b.newPage({ viewport: vp || { width: 1440, height: 900 } }); p.on('pageerror', e => errs.push(rel + ': ' + e.message));
    await p.route('**://**', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.goto('file://' + path.join(ROOT, 'app', rel)); await p.waitForTimeout(700); return p; };

  console.log('[1] 메뉴 · 첫 화면');
  const p = await open('finance.html');
  await p.evaluate(() => finSample()); await p.waitForTimeout(600);
  const m = await p.evaluate(() => { const t = document.querySelector('.report-topbar'), k = document.querySelector('#tab-dashboard .mb, .mb'), r = t.getBoundingClientRect();
    const pane = document.querySelector('.tab-pane.on').getBoundingClientRect();
    return { pos: getComputedStyle(t).position, h: Math.round(r.height), w: Math.round(r.width), side: r.width <= 300 && r.right <= pane.left + 1, kpi: k ? Math.round(k.getBoundingClientRect().bottom) : 9999 }; });
  /* 판 X706 — 사장님 말씀 「모든 메뉴를 목차로 토스테마로」 로 메뉴가 <b>위 머리띠</b>에서 <b>왼쪽 목차 기둥</b>으로 옮겨 갔습니다.
     이 자가 막던 것은 「메뉴가 본문 위를 덮고 따라 내려와 첫 화면을 먹는 것」 입니다 — 옆 기둥은 본문 위를 안 덮으므로 그 뜻을 그대로 잽니다 */
  if (m.side) is(true, `메뉴가 본문 옆 목차 기둥(${m.w}px) — 본문 위를 덮지 않는다(판 X706)`);
  else {
    is(m.pos !== 'sticky' && m.pos !== 'fixed', '컴퓨터에서 메뉴 머리띠가 따라 내려오지 않는다 — ' + m.pos);
    is(m.h <= 260, `메뉴 머리띠 높이 ${m.h}px (260 이하 · 전에는 380)`);
  }
  is(m.kpi <= 900, `종합 대시보드 한눈 숫자 칸이 첫 화면 안에 선다 — 아래 끝 ${m.kpi}px`);
  const ph = await open('finance.html', { width: 390, height: 844 });
  is(await ph.evaluate(() => getComputedStyle(document.querySelector('.report-topbar')).position) === 'sticky', '폰에서는 머리띠가 그대로 붙어 있다(고객정보 입력 단추)');
  await ph.close();
  const dn = await p.evaluate(() => [...document.querySelectorAll('#expense-donut-wrap .leg-item, #saving-donut-wrap .leg-item')].length);
  const lg = await p.evaluate(() => { const L = id => [...document.querySelectorAll('#' + id + ' .leg-item')].length; return { e: L('expense-donut-wrap'), s: L('saving-donut-wrap') }; });
  is(dn > 0 && lg.e <= 6 && lg.s <= 6, `도넛 칸 — 지출 ${lg.e} · 저축 ${lg.s} (여섯 이하 · 열두 빛깔 아님)`);
  const pr = await p.evaluate(() => { const css = finPbRoot(); return /--pb-navy:\s*#/.test(css); });
  is(pr, '인쇄 창에 싣는 :root 에 --pb-navy 값이 들어 있다');
  await p.close();

  console.log('[4] 발표 덱 — 연 바로 그 순간 다 보이나');
  /* 장을 연 즉시 — 움직임이 걸린 요소 · 투명한 요소를 셉니다(숨김 칸 display:none 은 셈 밖) */
  const still = () => { let an = 0, op = 0; const ex = [];
    document.querySelectorAll('body *').forEach(e => { if (!e.offsetParent && getComputedStyle(e).position !== 'fixed') return; const cs = getComputedStyle(e);
      if (cs.animationName && cs.animationName !== 'none' && parseFloat(cs.animationDuration) > 0) { an++; if (ex.length < 3) ex.push(e.tagName + '.' + String(e.className).slice(0, 20) + ':' + cs.animationName); }
      if (parseFloat(cs.opacity) < 0.95 && e.textContent.trim().length > 3 && !e.closest('[aria-hidden="true"],.ws,button')) op++; });
    return { an, op, ex }; };
  const decks = [
    ['재무설계/돈의전문가_한세트합본.html', 'onShowList'],
    ['재무설계/쉬운계산기_목업.html', 'ez'],
    ['재무설계/상담덱.html?age=35&rage=65&goal=250&income=500&spend=370&nps=90&grp=%EC%9E%AC%EB%AC%B4', 'deck'],
    ['재무설계/계산기.html?show=4', 'nc']];
  for (const [rel] of decks) {
    const d = await open(rel); await d.waitForTimeout(50);
    const n = await d.evaluate(() => { /* 장 넘기기는 → 키 하나로 — 덱마다 같은 길 */ return document.querySelectorAll('section, .sl, .pg').length; });
    const seen = []; let worst = { an: 0, op: 0, ex: [] };
    for (let i = 0; i < Math.min(n, 60); i++) {
      const r = await d.evaluate(still); if (r.an + r.op > worst.an + worst.op) worst = r; seen.push(r.an + r.op);
      await d.keyboard.press('ArrowRight'); await d.waitForTimeout(0);
    }
    is(worst.an === 0 && worst.op === 0, `${rel.split('?')[0].split('/').pop()} — 장을 연 즉시 움직임 ${worst.an} · 투명 ${worst.op}` + (worst.ex.length ? ' — ' + worst.ex.join(' / ') : ''));
    await d.close();
  }
  is(errs.length === 0, '안 터졌다' + (errs.length ? ' — ' + errs[0] : ''));
  await b.close(); done();
})().catch(e => { console.error(e); process.exit(1); });
function done(){ if (bad.length) { console.error(`\n✗ check-pbglance — 고칠 자리 ${bad.length}곳`); process.exit(1); }
  console.log('\n✓ check-pbglance — 계산기가 한눈에 서고, 발표 덱은 움직임 없이 다 보입니다'); }
