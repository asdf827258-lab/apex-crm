/* check-finwear — 재무설계 계산기가 「한 벌」 옷을 입었나 (판 X829)
   사장님 말씀 (2026-12-12) 「토스 테마로 해놓고 더 엉망이 되었어」 → 「한 벌로 정리 + 시장 숫자 각 화면에」.
   손대기 전 견본(홍길동)으로 화면 열둘을 재어 보니 — 초록 글씨 · 호박 글씨 · 보라 칸 · 검정 칸 · 그러데이션 머리가
   화면마다 제각각이었습니다(투자 화면 하나에 호박 글씨 43곳 · 상속 표 머리 검정 · 상담 가이드 파란 그러데이션).
   재는 것 — 눈에 보이는 화면 안에서
     [1] 뜻 색은 셋: 글씨 색이 파랑 · 빨강 · 무채색(회색 · 검정 · 흰) 밖이면 빨간불 (초록 · 호박 · 보라 0곳)
     [2] 칸 바탕도 셋: 흰 · 옅은 회색 · 옅은 파랑 · 파랑(단추) · 옅은 빨강 밖의 「색 있는 판」 0곳
     [3] 글이 든 짙은 판(검정 · 남색 바탕) 0곳 · 글이 든 그러데이션 판 0곳 (그림 · 막대는 안 셉니다)
     [4] 상속 재산이 비면 0 을 줄줄이 세우지 않고 그 칸을 받는다 · 큰 돈은 「억」 으로 (120,000만 → 12억)
     [5] 시장 값 한 줄(오늘 시장)이 대시보드 · 부동산 · 투자 · 연금 · 현금흐름 맨 위에 선다 — 못 받으면 못 받았다고(숫자 0개)
   ⚠ 그림(SVG) · 막대 채움은 계열을 가르는 색이라 안 셉니다. 글자 크기 · 대비는 check-read · check-phonefit 이 봅니다(5번). */
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const bad = []; const is = (ok, msg) => { console.log((ok ? '  ✓ ' : '  ✗ ') + msg); if (!ok) bad.push(msg); };
(async () => {
  let chromium; try { ({ chromium } = require('playwright')); } catch (e) { is(false, 'playwright 가 없습니다'); return end(); }
  const b = await chromium.launch(), errs = [];
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } }); p.on('pageerror', e => errs.push(e.message));
  await p.route('**://**', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
  await p.goto('file://' + path.join(ROOT, 'app/finance.html')); await p.waitForTimeout(1200);
  await p.evaluate(() => finSample()); await p.waitForTimeout(600);
  const TABS = ['dashboard', 'factcheck', 'cashflow', 'pension', 'invest', 'realestate', 'edufund', 'inherit', 'total', 'guide', 'ptoday', 'pmine'];
  console.log('[1~3] 화면 열둘 — 뜻 색 셋 · 칸 색 셋 · 짙은 판 · 그러데이션 판');
  for (const t of TABS) {
    await p.evaluate(t => switchTab(t, finStepBtn(t)), t); await p.waitForTimeout(350);
    const r = await p.evaluate(() => {
      const rgb = s => { const m = String(s).match(/rgba?\(([^)]+)\)/); if (!m) return null; const v = m[1].split(',').map(Number); return { r: v[0], g: v[1], b: v[2], a: v.length > 3 ? v[3] : 1 }; };
      const hsl = c => { const r = c.r / 255, g = c.g / 255, b = c.b / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
        if (!d) return { h: 0, s: 0, l }; const s = d / (1 - Math.abs(2 * l - 1)); let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360; return { h, s, l }; };
      const kind = c => { const q = hsl(c); if (q.s < 0.18 || q.l > 0.965) return 'gray'; if (q.h >= 200 && q.h <= 232) return 'blue'; if (q.h >= 345 || q.h <= 8) return 'red'; return 'other'; };
      const nm = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/)[0] : '');
      const pane = document.querySelector('.tab-pane.on'), o = { fg: [], bg: [], dark: [], grad: [] };
      pane.querySelectorAll('*').forEach(e => {
        if (!e.offsetParent || e.closest('svg, [id$="-chart"], [id$="-stack"], [id$="-donut-wrap"]')) return;   /* 그림 칸(막대 · 도넛) 안은 계열 색이라 안 셉니다 */ const cs = getComputedStyle(e), q = e.getBoundingClientRect(); if (q.width < 1) return;
        let own = ''; e.childNodes.forEach(n => { if (n.nodeType === 3) own += n.nodeValue; }); own = own.trim();
        const fg = rgb(cs.color); if (own && fg && fg.a > 0.5 && kind(fg) === 'other') o.fg.push(nm(e) + ' 「' + own.slice(0, 12) + '」');
        const bg = rgb(cs.backgroundColor), hasTxt = (e.innerText || '').trim().length > 2;
        if (bg && bg.a > 0.5 && q.width * q.height > 600) {
          if (hasTxt && kind(bg) === 'other') o.bg.push(nm(e) + ' 「' + (e.innerText || '').trim().slice(0, 10) + '」');   /* 글이 없는 막대 · 점은 그림이라 안 셉니다 */
          if (hasTxt && hsl(bg).l < 0.3 && q.width * q.height > 4000) o.dark.push(nm(e) + ' 「' + (e.innerText || '').trim().slice(0, 12) + '」');
        }
        if (hasTxt && /gradient/.test(cs.backgroundImage) && q.width * q.height > 8000) o.grad.push(nm(e));
      });
      return o;
    });
    const u = a => [...new Set(a)].slice(0, 3).join(' · ');
    is(r.fg.length === 0, `${t} — 초록 · 호박 · 보라 글씨 ${r.fg.length}곳 ${u(r.fg)}`);
    is(r.bg.length === 0, `${t} — 색 있는 판 ${r.bg.length}곳 ${u(r.bg)}`);
    is(r.dark.length === 0 && r.grad.length === 0, `${t} — 글이 든 짙은 판 ${r.dark.length} · 그러데이션 판 ${r.grad.length} ${u(r.dark.concat(r.grad))}`);
  }
  console.log('[4] 상속 — 비면 받고, 차면 억으로');
  await p.evaluate(() => switchTab('inherit', finStepBtn('inherit'))); await p.waitForTimeout(300);
  const e0 = await p.evaluate(() => { const c = document.getElementById('inherit-content'); return { inp: !!c.querySelector('[data-fq-in="inh_total"]'), zero: (c.innerText.match(/(^|\D)0만원?/g) || []).length }; });
  is(e0.inp && e0.zero === 0, `상속 재산이 비면 그 칸을 받고 0만원을 안 세운다 (칸 ${e0.inp} · 0만 ${e0.zero}곳)`);
  await p.fill('#inherit-content [data-fq-in="inh_total"]', '150000'); await p.evaluate(() => document.activeElement.blur()); await p.waitForTimeout(400);
  const e1 = await p.evaluate(() => { const c = document.getElementById('inherit-content'); return { t: c.innerText, v: document.getElementById('inh_total').value }; });
  is(e1.v === '150000', `적은 값이 원래 칸(inh_total)에 들어간다 (지금: ${e1.v})`); if (process.env.DBG) console.log(e1.t.slice(0, 400));
  is(/15억/.test(e1.t) && !/\d{2,3},\d{3}만/.test(e1.t), `큰 돈은 억으로 — 15억이 서고 「150,000만」 꼴이 0곳 ` + (e1.t.match(/.{0,20}(\d{2,3},\d{3}만|15억).{0,6}/g) || []).slice(0, 3).join(' / '));
  console.log('[5] 오늘 시장 한 줄');
  for (const t of ['dashboard', 'realestate', 'invest', 'pension', 'cashflow']) {
    await p.evaluate(t => switchTab(t, finStepBtn(t)), t); await p.waitForTimeout(250);
    const s = await p.evaluate(() => { const b = document.querySelector('.tab-pane.on > .fq-strip'); if (!b) return null; const r = b.getBoundingClientRect();
      return { txt: b.innerText, top: Math.round(r.top), vis: r.height > 0, nums: b.querySelectorAll('.fq-si').length }; });
    is(!!s && s.vis && s.top < 400 && /오늘 시장/.test(s.txt) && s.nums === 0 && /못 받아/.test(s.txt), `${t} — 맨 위에 「오늘 시장」 한 줄 · 파일로 열면 못 받았다고(숫자 ${s ? s.nums : '-'}개 · 위 ${s ? s.top : '-'}px)`);
  }
  is(!errs.length, '터진 곳 없음 ' + errs.slice(0, 2).join(' / '));
  await b.close(); end();
})();
function end() { console.log(bad.length ? `\n✗ ${bad.length}곳 — 계산기 옷이 한 벌이 아닙니다` : '\n✓ 계산기가 한 벌 옷 — 뜻 색 셋 · 칸 색 셋 · 짙은 판 0 · 오늘 시장 한 줄'); process.exit(bad.length ? 1 : 0); }
