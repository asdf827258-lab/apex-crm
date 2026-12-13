/* 🎨 보장내용 칩이 질병 묶음별로 갈리고 묶음마다 색이 다른가 (판 X877)

   사장님 말씀 2026-12-13 「보장내용 11개 적혀 있는거 질병 별로 구분해서 정리해줘 색 다르게 입혀주고」.

   계약 카드의 「보장내용 N개 적혀 있습니다」 아래 칩이 금액 순으로 한 줄에 섞여 있어,
   암 · 뇌 · 심장 담보를 눈으로 다시 골라야 했습니다.

   [1] 담보 하나하나가 <b>제 병 줄</b>에 선다 — 이 자가 따로 적은 정답(아래 WANT)과 견줍니다.
       「암」 과 「암 치료비」 는 한 줄(암)로 모인다.
   [2] 적은 담보가 <b>하나도 빠지지 않는다</b> — 칩 수 = 적은 담보 수 (「외 N개」 로 숨기지 않는다)
   [3] 줄 차례가 암 → 뇌 → 심장 → 순환계 → 수술 → 입원·간병 … 이다
   [4] 줄마다 <b>색이 다르다</b> — 화면에 실제로 칠해진 왼쪽 띠 색을 읽어, 한 계약 안의 줄끼리
       같은 색이 없고, 암 · 뇌 · 심장 · 순환계 · 수술(예전에 다 주황·빨강이던 자리)이
       서로 <b>색상(hue)이 25° 넘게</b> 떨어진다
   [5] 줄 이름표에 담보 개수가 붙는다 · 칩 글꼴이 시그널플래너 글꼴(Pretendard)이다 · 폰(390px)에서 옆으로 안 넘친다
   [6] 터진 것 0

   ⚠ 견본 자료(홍길동) — 앱이 스스로 넣는 자리입니다. 실제 고객 이름이 아닙니다.
   ⚠ 되돌림 — padSum 을 예전(한 줄 · 금액 순)으로 되돌려 울리는 것을 손으로 확인했습니다 (8번).  */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const srv = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (p.indexOf(ROOT) !== 0) { s.writeHead(403); s.end(''); return; }
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; } s.writeHead(200, { 'Content-Type': /\.js$/.test(p) ? 'text/javascript; charset=utf-8' : 'text/html; charset=utf-8' }); s.end(d); });
});
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = (t) => console.log('\n' + t);

/* 이 자의 정답 — 담보 칸 → 서야 할 병 줄 (앱의 표를 베끼지 않습니다) */
const WANT = {
  cancer: '암', cantx: '암', target: '암', canSurg: '암',
  stroke: '뇌', brainT: '뇌',
  mi: '심장', heartT: '심장',
  cvTx: '순환계 (뇌+심장)', stent: '순환계 (뇌+심장)',
  surgA: '수술비', inpD: '입원 · 간병', silD: '실손의료비', deathD: '사망 · 장해'
};
const ORDER = ['암', '뇌', '심장', '순환계 (뇌+심장)', '수술비', '입원 · 간병', '실손의료비', '사망 · 장해'];
const VAL = { cancer: '3000', cantx: '2000', target: '1000', canSurg: '600', stroke: '2000', brainT: '500', mi: '2000', heartT: '800',
  cvTx: '1000', stent: '1500', surgA: '50', inpD: '3', silD: '5000', deathD: '1000' };

function hue(rgb) {
  const m = rgb.match(/\d+(\.\d+)?/g); if (!m) return null;
  const r = m[0] / 255, g = m[1] / 255, b = m[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  if (!d) return null;
  let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  h *= 60; return h < 0 ? h + 360 : h;
}
const hd = (a, b) => { const x = Math.abs(a - b); return Math.min(x, 360 - x); };

srv.listen(0, async () => {
  const b = await chromium.launch();
  const errs = [];
  const run = async (w) => {
    const pg = await b.newPage({ viewport: { width: w, height: 900 } });
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { window.BA_STEP_DEFAULT = 0; });
    await pg.route('**://**', r => /^https?:\/\/127\.0\.0\.1/.test(r.request().url()) ? r.continue() : r.abort());
    await pg.goto('http://127.0.0.1:' + srv.address().port + '/app/ba.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForTimeout(600);
    const R = await pg.evaluate((VAL) => {
      localStorage.clear(); doSample();
      /* 견본 계약 하나에 병마다 담보를 넣고(카드는 펴고 담보판은 접은 채) 칩을 읽는다 */
      var p = S.before[0]; p.cov = {}; for (var k in VAL) p.cov[k] = VAL[k];
      S.polOpen = {}; S.polOpen[p.id] = true; S.padOpen = {}; save(); go('edit'); render();
      var pol = document.querySelectorAll('.pol')[0], sum = pol && pol.querySelector('.padsum');
      if (!sum) return { none: true };
      var rows = [].slice.call(sum.querySelectorAll('.pdg')).map(function (g) {
        var cs = getComputedStyle(g);
        return { dis: g.getAttribute('data-dis'), head: (g.querySelector('.pdh') || {}).textContent || '',
          chips: [].slice.call(g.querySelectorAll('span')).map(function (s) { return s.textContent; }),
          band: cs.borderLeftColor, bandW: parseFloat(cs.borderLeftWidth) };
      });
      var names = {}; for (var k2 in VAL) names[k2] = NAME[k2];
      var chip = sum.querySelector('span');
      return { rows: rows, names: names, font: chip ? getComputedStyle(chip).fontFamily : '', chipN: sum.querySelectorAll('span').length, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth };
    }, VAL);
    await pg.close();
    return R;
  };

  const R = await run(1200);
  head('[1] 담보마다 제 병 줄에 선다');
  if (R.none) { is(false, '보장내용 칩 칸(.padsum)이 안 섰다'); }
  else {
    const where = {};
    R.rows.forEach(r => r.chips.forEach(c => { for (const k in R.names) if (c.indexOf(R.names[k] + ' ') === 0) where[k] = r.dis; }));
    const wrong = Object.keys(WANT).filter(k => where[k] !== WANT[k]);
    is(R.rows.length >= ORDER.length, '병 줄이 ' + R.rows.length + '줄 섰다 — ' + R.rows.map(r => r.dis).join(' · '));
    is(wrong.length === 0, wrong.length ? ('제 줄에 안 선 담보 — ' + wrong.map(k => R.names[k] + ' → ' + (where[k] || '없음') + ' (정답 ' + WANT[k] + ')').join(' / '))
      : '담보 ' + Object.keys(WANT).length + '개가 모두 제 병 줄에 섰다 (암 치료비도 「암」 줄로 모임)');

    head('[2] 하나도 빠지지 않는다');
    is(R.chipN === Object.keys(VAL).length, '칩 ' + R.chipN + '개 = 적은 담보 ' + Object.keys(VAL).length + '개');

    head('[3] 줄 차례');
    const seen = R.rows.map(r => r.dis).filter(d => ORDER.indexOf(d) >= 0);
    is(JSON.stringify(seen) === JSON.stringify(ORDER), '차례 — ' + seen.join(' → '));

    head('[4] 줄마다 색이 다르다');
    const bands = R.rows.map(r => r.band);
    is(R.rows.every(r => r.bandW >= 3), '줄마다 왼쪽 색 띠가 칠해져 있다');
    is(new Set(bands).size === bands.length, '한 계약 안의 줄끼리 같은 색이 없다 (' + bands.length + '줄 · ' + new Set(bands).size + '색)');
    const H = {}; R.rows.forEach(r => { H[r.dis] = hue(r.band); });
    const hot = ['암', '뇌', '심장', '순환계 (뇌+심장)', '수술비'];
    let close = [];
    for (let i = 0; i < hot.length; i++) for (let j = i + 1; j < hot.length; j++)
      if (H[hot[i]] == null || H[hot[j]] == null || hd(H[hot[i]], H[hot[j]]) < 25) close.push(hot[i] + '·' + hot[j] + ' ' + Math.round(hd(H[hot[i]] || 0, H[hot[j]] || 0)) + '°');
    is(close.length === 0, close.length ? ('색이 너무 가까운 줄 — ' + close.join(' / ')) : '암 · 뇌 · 심장 · 순환계 · 수술 색이 서로 25° 넘게 떨어진다');

    head('[5] 이름표 · 글꼴 · 폰');
    /* 사장님 말씀 「글씨체도 기존 시그널플래너 글씨체로」 — 칩도 시그널 옷과 같은 Pretendard 가 맨 앞 */
    is(/^["']?Pretendard/.test(R.font), '칩 글꼴이 시그널플래너 글꼴(Pretendard)부터 — 「' + R.font.split(',').slice(0, 2).join(',') + '」');
    const can = R.rows.find(r => r.dis === '암');
    is(can && /4/.test(can.head), '「암」 이름표에 개수가 붙는다 — 「' + (can ? can.head.trim() : '') + '」');
  }
  const P = await run(390);
  is(!P.none && P.sw <= P.cw + 1, '폰 390px 에서 옆으로 안 넘친다 (' + P.sw + ' ≤ ' + P.cw + ')');

  head('[6] 터진 것');
  is(errs.length === 0, errs.length ? errs.join(' / ') : '페이지 오류 0');

  await b.close(); srv.close();
  console.log('\n' + '─'.repeat(30));
  if (bad) { console.log('✗ ' + bad + '가지 빨간불'); process.exit(1); }
  console.log('✓ 보장내용 칩 — 질병 묶음별 · 색 다르게 점검 통과');
});
