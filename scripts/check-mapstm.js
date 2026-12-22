/* 🗺📋 check-mapstm — 「<b>지도와 단계별 활용</b>」 (판 X1119)
 *
 * 사장님 말씀 (2026-12-22) 「지도와 단계별 활용」.
 *
 * ⚠ 재어 보니 둘은 <b>서로를 끄는 사이</b>였습니다.
 *   ① 레일이 「!fm && RT_F」 일 때만 동네로 걸렀고, rtGo 가 STM_F 를 지웠습니다 —
 *      그래서 「<b>TA 3명 중 수지구 2분</b>」 을 묶을 길이 <b>아예 없었습니다</b>.
 *      단계별 명단은 「홍길동님 미접촉 · <b>수지구</b>」 라고 동네를 이미 적고 있었는데도 그랬습니다.
 *   ② 🗺 지도 단추로 연 <b>시트</b>가 접힌 「오늘 어디로?」 칸보다 <b>적게</b> 주고 있었습니다 —
 *      접힌 칸에는 줄마다 💬 보낼 말이 있고 「▶ 이 동네 분들만 차례로」 가 서는데 시트엔 둘 다 없어,
 *      한 분씩 창을 열고 돌아와야 했습니다. <b>눈에 더 잘 띄는 길이 할 수 있는 일이 더 적었습니다.</b>
 *
 * ★ 걸개는 <b>눈에 보이는 결과</b>입니다 (CLAUDE.md 8번) — 함수 이름·클래스 이름을 못 박지 않고
 *   <b>화면이 주는 단추만 누르고 화면에 찍힌 글자만 읽습니다</b>. 섰나 · 눌리나 · 그 사람들로 바뀌나.
 *
 * 재는 것
 *   [1] 📋 단계 칸을 누르면 그 판에 <b>🗺 동네 칩</b>이 선다 (동네가 둘 이상일 때)
 *   [2] 칩에 적힌 수 = <b>그 아래 「오늘 남은 분」 수</b> — 한 화면이 두 답을 하지 않는다 (0-1번)
 *   [3] 칩을 누르면 「지금 이분」 이 <b>단계 ∩ 동네</b>로 좁혀지고, 선 카드가 다 그 동네다
 *   [4] 띠가 <b>무엇으로 좁혔는지</b> 말한다 — 단계와 동네를 둘 다
 *   [5] ✕ 로 <b>동네만</b> 푼다 — 단계는 그대로 (감추는 것이 아니라 좁히는 것 · 6번)
 *   [6] 단계를 바꾸면 <b>앞 단계에서 고른 동네가 따라오지 않는다</b> (고르지도 않은 동네로 좁힘 금지)
 *   [7] 🗺 지도 시트에 줄마다 <b>💬 보낼 말</b>이 있다
 *   [8] 🗺 지도 시트에 <b>「▶ 이 동네 분들만 차례로」</b> 가 서고, 누르면 시트가 닫히고 좁혀진다
 *   [9] 동네가 안 적힌 분이 있으면 <b>몇 명인지 말한다</b> — 조용히 빼지 않는다 (1번)
 *  [10] 15px 아래 글씨 없음 (판 X1071) · 콘솔 에러 0건
 */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');

const ROOT = path.resolve(__dirname, '..');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml' };

/* 견본은 check-gone 것을 <b>그대로 씁니다</b> — 여기서 또 짓지 않습니다 (5번) */
const GS = fs.readFileSync(path.join(__dirname, 'check-gone.js'), 'utf8');
const g0 = GS.indexOf('const NM = ['), g1 = GS.indexOf('\n};\n', GS.indexOf('const SEED = ('));
const { NM, DB, SEED } = new Function(GS.slice(g0, g1 + 3) + '\nreturn { NM, DB, SEED };')();

let bad = 0, n = 0;
const is = (ok, t) => { n++; if (!ok) bad++; console.log((ok ? '  ✓ ' : '  ✗ ') + t); };

/* 🧭 걸개는 이 파일 <b>맨 위 한 곳</b>에만 둡니다 — 세 자리에 흩어 놓으면 세 번 고칩니다 (8번) */
const SEL = {
  stmBtn: '.hv2-stm .stm-r button',          /* 단계 칸 다섯 */
  sheet: '#hv2Sheet',
  rail: '#hv2Rail',
  card: '.qc',
  band: '.hv2 .qhd'
};
const TXT = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
/* ✅ 「이분 끝」 — 판 X1116 부터 먼저 「무엇을 하셨나요?」 를 묻습니다 (check-cusq 와 같은 걸개) */
const BAR = { btn: '#cusQ .cusq-b', ask: '#cusQ .cusq-ask .t-chip', skip: '그냥 넘기기' };
const barDone = async (page) => {
  const has = await page.$(BAR.btn); if (!has) return '';
  await page.$eval(BAR.btn, e => e.click());
  await page.waitForTimeout(300);
  return page.evaluate(s2 => {
    const cs = [...document.querySelectorAll(s2.ask)];
    if (!cs.length) return '';
    const c = cs.filter(x => (x.textContent || '').trim() !== s2.skip)[0] || cs[0];
    const t = (c.textContent || '').trim(); c.click(); return t;
  }, BAR);
};

(async () => {
  const srv = http.createServer((rq, rs) => {
    const p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
    const f = path.join(ROOT, p);
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.writeHead(404); rs.end('no'); return; }
    rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'text/plain' });
    fs.createReadStream(f).pipe(rs);
  });
  await new Promise(r => srv.listen(0, r));
  const port = srv.address().port;
  const b = await chromium.launch();
  const errs = [];

  const ctx = await b.newContext({ viewport: { width: 1440, height: 1100 } });
  await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
  const pg = await ctx.newPage();
  pg.on('pageerror', e => errs.push(e.message));
  await pg.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForFunction(() => typeof window.OS !== 'undefined' && typeof window.go === 'function', { timeout: 180000 });
  await pg.waitForTimeout(2600);
  await pg.evaluate(SEED, { NM, DB });
  await pg.waitForTimeout(1200);
  await pg.evaluate(() => {
    (AR.db || []).forEach((r, i) => { r.client_id = 'c' + (i + 1); });
    try { hmStepsFresh(); } catch (e) {}
    try { HOME_V2.paint(); } catch (e) {}
    try { osGuideClose(); } catch (e) {}
  });
  await pg.waitForTimeout(1800);

  console.log('\n🗺📋 지도와 단계별 활용 — 단계 ∩ 동네 (판 X1119)\n');

  /* 단계 칸 하나를 눌러 판을 연다 — 「명단에 동네가 적힌」 단계를 찾습니다 */
  const openStm = async (want) => {
    await pg.evaluate(() => { try { HOME_V2.close(); } catch (e) {} });
    await pg.waitForTimeout(500);
    return pg.evaluate(w => {
      const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
      const bs = [...document.querySelectorAll('.hv2-stm .stm-r button')];
      const t = bs.find(x => new RegExp(w).test(T(x)));
      if (!t) return '';
      t.click(); return T(t);
    }, want);
  };

  /* ───── [1][2][9] 🗺 동네 칩이 서고 수가 맞나 ───── */
  console.log('[1·2·9] 📋 단계 한 판의 🗺 동네 칩');
  const hit = await openStm('TA');
  await pg.waitForTimeout(1500);
  const A = await pg.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const sh = document.getElementById('hv2Sheet');
    if (!sh) return null;
    const chips = [...sh.querySelectorAll('button')].filter(x => x.offsetParent && /^[가-힣\s]+ \d+$/.test(T(x)));
    /* 「📞 오늘 남은 분 N」 블록의 사람 줄들 — 그 줄 글에 동네가 적혀 있습니다 */
    const lbs = [...sh.querySelectorAll('*')].filter(x => /^📞 오늘 남은 분/.test(T(x)) && T(x).length < 20);
    const blk = lbs.length ? lbs[0].parentElement : null;
    const rows = blk ? [...blk.querySelectorAll('button')].map(x => T(x)) : [];
    /* 🧭 <b>새로 세운 칩만</b> 잽니다 — 시트 전체를 재면 예전 단추의 글씨까지 끌어와 헛것을 잡습니다 (8번) */
    const sm = chips.map(x => Math.round(parseFloat(getComputedStyle(x).fontSize) * 10) / 10).filter(v => v < 15);
    return { chips: chips.map(x => T(x)), rows: rows, no: (T([...sh.querySelectorAll('*')].find(x => /동네가 안 적힌 분/.test(T(x)) && T(x).length < 70) || null)), small: sm };
  });
  is(!!A && A.chips.length >= 2, '[1] 「' + hit + '」 한 판에 🗺 동네 칩이 선다 — ' + (A ? A.chips.join(' | ') : '판이 안 뜸'));
  const sum = A ? A.chips.reduce((s, c) => s + (+(c.match(/(\d+)$/) || [0, 0])[1]), 0) : 0;
  const noN = A ? (A.no.match(/(\d+)명/) || [0, 0])[1] : 0;
  is(!A || !A.rows.length || (A.rows.length === sum + (+noN)), '[9] 동네가 안 적힌 분은 숨기지 않고 센다 — 남은 ' + (A ? A.rows.length : '?') + '분 = 동네 ' + sum + ' + 안 적힌 ' + (+noN));

  /* ───── [3][4] 칩을 누르면 단계 ∩ 동네 ───── */
  console.log('\n[3·4] 칩을 누르면 — 단계 ∩ 동네');
  const pick = A && A.chips.length ? A.chips[0] : '';
  const rgNm = pick.replace(/\s+\d+$/, ''), rgN = +(pick.match(/(\d+)$/) || [0, 0])[1];
  await pg.evaluate(p => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const sh = document.getElementById('hv2Sheet');
    const c = sh ? [...sh.querySelectorAll('button')].find(x => T(x) === p) : null;
    if (c) c.click();
  }, pick);
  await pg.waitForTimeout(1700);
  const B = await pg.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const rail = document.getElementById('hv2Rail');
    const cs = rail ? [...rail.querySelectorAll('.qc')] : [];
    return { n: cs.length, cards: cs.map(c => T(c).slice(0, 120)), band: T(document.querySelector('.hv2 .qhd')),
      open: !!(document.getElementById('hv2Sheet') && document.getElementById('hv2Sheet').classList.contains('on')) };
  });
  is(B.n === rgN, '[3a] 「' + pick + '」 을 누르면 「지금 이분」 이 ' + rgN + '분이 된다 ← 지금 ' + B.n + '분');
  const allRg = B.cards.length && B.cards.every(t => t.indexOf(rgNm) >= 0);
  is(allRg, '[3b] 선 카드가 <b>다</b> ' + rgNm + ' 분이다');
  is(!B.open, '[3c] 칩을 누르면 판이 닫히고 레일로 간다');
  is(/TA/.test(B.band) && B.band.indexOf(rgNm) >= 0, '[4] 띠가 단계와 동네를 <b>둘 다</b> 말한다 ← ' + B.band.slice(0, 70));

  /* ───── [2] 칩마다 눌러 그 수가 맞나 — 적힌 수와 서는 수가 갈리면 그 수는 거짓말 ───── */
  console.log('\n[2] 칩에 적힌 수 = 실제로 서는 수 (칩마다)');
  const wrong = [];
  for (const c of (A ? A.chips : [])) {
    const want = +(c.match(/(\d+)$/) || [0, 0])[1];
    await openStm('TA');
    await pg.waitForTimeout(1200);
    await pg.evaluate(p => {
      const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
      const sh = document.getElementById('hv2Sheet');
      const t = sh ? [...sh.querySelectorAll('button')].find(x => T(x) === p) : null;
      if (t) t.click();
    }, c);
    await pg.waitForTimeout(1400);
    const got = await pg.evaluate(() => { const r = document.getElementById('hv2Rail'); return r ? r.querySelectorAll('.qc').length : -1; });
    if (got !== want) wrong.push(c + ' → ' + got + '분');
  }
  is(!wrong.length, '[2] 칩마다 적힌 수대로 선다 (' + (A ? A.chips.length : 0) + '개) ' + (wrong.length ? '← ' + wrong.join(' · ') : ''));
  /* 다시 첫 칩으로 돌려 놓고 [5] 로 */
  await openStm('TA');
  await pg.waitForTimeout(1200);
  await pg.evaluate(p => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const sh = document.getElementById('hv2Sheet');
    const t = sh ? [...sh.querySelectorAll('button')].find(x => T(x) === p) : null;
    if (t) t.click();
  }, pick);
  await pg.waitForTimeout(1400);

  /* ───── [5] ✕ 로 동네만 푼다 ───── */
  console.log('\n[5] ✕ — 동네만 풀고 단계는 그대로');
  await pg.evaluate(rg => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const hd = document.querySelector('.hv2 .qhd');
    if (!hd) return;
    /* 동네 글자를 품은 가장 작은 칸의 ✕ 를 누릅니다 — 「✕ 전체」(단계까지 풀기)가 아니라 */
    const box = [...hd.querySelectorAll('*')].filter(x => T(x).indexOf(rg) >= 0 && T(x).length < 20).pop();
    const x = box ? box.querySelector('button') : null;
    if (x) x.click();
  }, rgNm);
  await pg.waitForTimeout(1500);
  const C = await pg.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const rail = document.getElementById('hv2Rail');
    return { n: rail ? rail.querySelectorAll('.qc').length : 0, band: T(document.querySelector('.hv2 .qhd')) };
  });
  is(C.n > rgN && /TA/.test(C.band), '[5a] ✕ 를 누르면 동네만 풀려 ' + rgN + '분 → ' + C.n + '분, 단계는 그대로 ← ' + C.band.slice(0, 50));
  is(C.band.indexOf(rgNm) < 0, '[5b] 띠에서 ' + rgNm + ' 이 사라진다');

  /* ───── [6] 단계를 바꾸면 동네가 따라오지 않는다 ───── */
  console.log('\n[6] 단계를 바꾸면 앞 동네가 안 따라온다');
  await pg.evaluate(p => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const sh = document.getElementById('hv2Sheet');
    const c = sh ? [...sh.querySelectorAll('button')].find(x => T(x) === p) : null;
    if (c) { c.click(); return; }
  }, pick);
  await pg.waitForTimeout(400);
  await openStm('TA');                      /* 다시 TA 판을 열어 칩을 누르고 */
  await pg.waitForTimeout(1300);
  await pg.evaluate(p => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const sh = document.getElementById('hv2Sheet');
    const c = sh ? [...sh.querySelectorAll('button')].find(x => T(x) === p) : null;
    if (c) c.click();
  }, pick);
  await pg.waitForTimeout(1400);
  const moved = await openStm('CS');        /* 다른 단계로 옮기면 */
  await pg.waitForTimeout(1300);
  await pg.evaluate(() => {
    const sh = document.getElementById('hv2Sheet');
    const b2 = sh ? [...sh.querySelectorAll('button,a')].find(x => /이분들만 차례로/.test(x.innerText || '')) : null;
    if (b2) b2.click(); else { try { HOME_V2.close(); } catch (e) {} }
  });
  await pg.waitForTimeout(1500);
  const D = await pg.evaluate(() => ((document.querySelector('.hv2 .qhd') || {}).innerText || '').replace(/\s+/g, ' ').trim());
  is(moved && D.indexOf(rgNm) < 0, '[6] 「' + (moved || 'CS').slice(0, 12) + '」 로 옮기면 ' + rgNm + ' 이 안 따라온다 ← ' + D.slice(0, 60));

  /* ───── [7][8] 🗺 지도 시트 ───── */
  console.log('\n[7·8] 🗺 지도 시트 — 접힌 칸만큼 준다');
  await pg.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    try { HOME_V2.close(); } catch (e) {}
    const b2 = [...document.querySelectorAll('.hv2 button')].filter(x => x.offsetParent && /^🗺\s*지도$/.test(T(x)))[0];
    if (b2) b2.click();
  });
  await pg.waitForTimeout(1600);
  const E = await pg.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const sh = document.getElementById('hv2Sheet');
    if (!sh) return null;
    const bs = [...sh.querySelectorAll('button')].filter(x => x.offsetParent);
    /* 💬 만 적힌 작은 단추 = 보낼 말 고르기 · 「차례로」 가 든 단추 = 따라가기 */
    return { say: bs.filter(x => /^💬$/.test(T(x))).length,
      rows: [...sh.querySelectorAll('button')].filter(x => /님/.test(T(x)) && /·/.test(T(x))).length,
      go: T(bs.find(x => /차례로/.test(T(x))) || null) };
  });
  is(!!E && E.say > 0 && E.say === E.rows, '[7] 줄마다 💬 보낼 말이 있다 — 줄 ' + (E ? E.rows : '?') + ' · 💬 ' + (E ? E.say : '?'));
  is(!!E && /차례로/.test(E.go), '[8a] 「▶ 이 동네 분들만 차례로」 가 선다 ← ' + (E ? E.go : '시트 없음'));
  await pg.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const sh = document.getElementById('hv2Sheet');
    const g2 = sh ? [...sh.querySelectorAll('button')].find(x => /차례로/.test(T(x))) : null;
    if (g2) g2.click();
  });
  await pg.waitForTimeout(1600);
  const F = await pg.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const sh = document.getElementById('hv2Sheet'), rail = document.getElementById('hv2Rail');
    return { open: !!(sh && sh.classList.contains('on')), band: T(document.querySelector('.hv2 .qhd')),
      n: rail ? rail.querySelectorAll('.qc').length : 0 };
  });
  is(!F.open, '[8b] 누르면 시트가 닫힌다 — 뒤에서만 좁혀져 아무 일도 안 난 것처럼 보이지 않는다');
  is(F.n > 0 && /동네|구|시|동/.test(F.band), '[8c] 「지금 이분」 이 그 동네 ' + F.n + '분으로 좁혀진다 ← ' + F.band.slice(0, 50));

  /* ───── [11] 칩은 <b>오늘 남은 분</b>을 센다 — 배정 줄 전체가 아니라 ─────
     한 분을 ✅ 끝내면 그 동네 칩의 수가 <b>하나 줄어야</b> 합니다. 배정 줄 전체(bk)로 세면
     끝낸 분이 그대로 남아, 「수지구 2」 를 눌렀는데 1분만 서는 거짓말이 됩니다 (1번). */
  console.log('\n[11] 한 분을 끝내면 칩의 수가 준다 — 배정 줄 전체가 아니라 오늘 남은 분');
  await openStm('TA');
  await pg.waitForTimeout(1300);
  const G0 = await pg.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const sh = document.getElementById('hv2Sheet');
    const cs = sh ? [...sh.querySelectorAll('button')].filter(x => x.offsetParent && /^[가-힣\s]+ \d+$/.test(T(x))) : [];
    return cs.reduce((a, x) => a + (+(T(x).match(/(\d+)$/) || [0, 0])[1]), 0);
  });
  /* 그 단계 분들만 세워 놓고, 맨 앞 한 분을 ✅ 끝냅니다 */
  await pg.evaluate(() => {
    const sh = document.getElementById('hv2Sheet');
    const b2 = sh ? [...sh.querySelectorAll('button,a')].find(x => /이분들만 차례로/.test(x.innerText || '')) : null;
    if (b2) b2.click();
  });
  await pg.waitForTimeout(1500);
  const said = await barDone(pg);
  await pg.waitForTimeout(1600);
  await openStm('TA');
  await pg.waitForTimeout(1400);
  const G1 = await pg.evaluate(() => {
    const T = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
    const sh = document.getElementById('hv2Sheet');
    const cs = sh ? [...sh.querySelectorAll('button')].filter(x => x.offsetParent && /^[가-힣\s]+ \d+$/.test(T(x))) : [];
    return cs.reduce((a, x) => a + (+(T(x).match(/(\d+)$/) || [0, 0])[1]), 0);
  });
  is(!!said && G1 === G0 - 1, '[11] 「' + (said || '끝') + '」 로 한 분을 끝내면 칩 합이 ' + G0 + ' → ' + G1 + ' 로 준다');
  await pg.evaluate(() => { try { HOME_V2.close(); } catch (e) {} });
  await pg.waitForTimeout(500);

  /* ───── [10] 글씨 · 에러 ───── */
  console.log('\n[10] 글씨 · 에러');
  is(!A || !A.small.length, '[10a] 새 칩에 15px 아래 글씨 없음 ' + (A && A.small.length ? '← ' + A.small.join(' ') : ''));
  is(errs.length === 0, '[10b] 콘솔 에러 0건 ' + (errs.length ? '← ' + errs.slice(0, 2).join(' / ') : ''));

  await b.close(); srv.close();
  console.log('\n' + (bad ? '✗ check-mapstm: ' + bad + '개 틀림 (' + n + '가지 중)' : '✓ check-mapstm: ' + n + '가지 다 맞음'));
  process.exit(bad ? 1 : 0);
})();
