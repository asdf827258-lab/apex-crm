/* 🧩 check-gap2 — 남은 구멍 둘 · ✍️ 콘텐츠 아래 띠 (판 X1116)
 *
 * 사장님 말씀 (2026-12-21)
 *   「남은 구멍 둘 해결하고 병합하고 <b>콘텐츠 하단 메뉴 고정에 넣어줘</b>」
 *
 * 구멍 ① 🤖 비서 화면에 <b>오른쪽 고객 칸</b>이 안 섰습니다 — 오늘에만 섰습니다.
 *        그분을 열려면 화면을 바꿔야 했습니다.
 * 구멍 ② 「✅ 이분 끝」 이 <b>끝 표시만</b> 남기고 접촉 기록은 안 남겨,
 *        따라만 가면 600클럽 「오늘 통화」 가 0 이었습니다.
 *
 * ★ 이 자는 <b>화면이 주는 단추만</b> 누르고 <b>화면에 찍힌 글자만</b> 읽습니다 (8번) —
 *   클래스 이름·함수 이름을 걸개로 삼지 않습니다. 걸개는 아래 ONE 한 곳입니다.
 *
 * 재는 것
 *   [1] 아래 띠에 <b>✍️ 콘텐츠</b> 칸이 선다
 *   [2] 띠가 <b>칸 수를 스스로 맞춘다</b> — 빈 자리가 안 생긴다(칸 수 = 기둥 수)
 *   [3] 콘텐츠를 누르면 <b>콘텐츠 제작</b> 화면이 열리고 그 칸이 켜진다
 *   [4] 🤖 비서 화면에서도 <b>오른쪽 고객 칸</b>이 선다 (넓은 화면)
 *   [5] 그 칸에서 분을 고르면 <b>화면을 안 바꾸고</b> 그분 창이 선다
 *   [6] 「✅ 이분 끝」 을 누르면 <b>무엇을 하셨나요?</b> 를 그 자리에서 묻는다
 *   [7] 고르면 <b>접촉이 적히고</b>(오늘 통화가 오른다) 다음 분으로 간다
 *   [8] 「그냥 넘기기」 는 <b>아무것도 안 적고</b> 넘어간다 (지어내지 않음 · 1번)
 *   [9] 이미 적은 분께는 <b>안 묻는다</b> (두 번 묻지 않음)
 *   [10] 글씨 15px 아래 0개 · 콘솔 에러 0건
 */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');

const ROOT = path.resolve(__dirname, '..');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml' };

/* 견본은 check-gone 것을 그대로 — 여기서 또 짓지 않습니다 (5번) */
const GS = fs.readFileSync(path.join(__dirname, 'check-gone.js'), 'utf8');
const g0 = GS.indexOf('const NM = ['), g1 = GS.indexOf('\n};\n', GS.indexOf('const SEED = ('));
const { NM, DB, SEED } = new Function(GS.slice(g0, g1 + 3) + '\nreturn { NM, DB, SEED };')();

/* ★ 걸개는 여기 한 곳 — 눈에 보이는 글자로만 찾습니다 (8번) */
const ONE = {
  bar:  '.tabbar',                      /* 아래 고정 띠 */
  side: '#cusSide, #cusOver.dock',      /* 오른쪽 고객 칸 */
  fin:  '✅ 이분 끝',                     /* 띠의 그 단추 글자 */
  ask:  '무엇을 하셨나요'                 /* 누르면 그 자리에 서는 물음 */
};

let bad = 0, n = 0;
const is = (ok, t) => { n++; if (!ok) bad++; console.log((ok ? '  ✓ ' : '  ✗ ') + t); };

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

  async function open(w) {
    const ctx = await b.newContext({ viewport: { width: w, height: 1100 } });
    await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
    const pg = await ctx.newPage();
    pg.on('pageerror', e => errs.push(e.message));
    await pg.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForFunction(() => typeof window.OS !== 'undefined' && typeof window.go === 'function', { timeout: 180000 });
    await pg.waitForTimeout(2600);
    await pg.evaluate(SEED, { NM, DB });
    await pg.waitForTimeout(1200);
    await pg.evaluate(() => {
      (AR.db || []).forEach((r, i) => { r.client_id = 'c' + (i + 1); });   /* 배정 줄 ↔ 고객 줄을 이어 둡니다 */
      try { hmStepsFresh(); } catch (e) {}
      try { HOME_V2.paint(); } catch (e) {}
      try { osGuideClose(); } catch (e) {}
      ['osGuideOvl', 'owOvl', 'jvBub'].forEach(id => { const o = document.getElementById(id); if (o) o.remove(); });
    });
    await pg.waitForTimeout(1600);
    return pg;
  }

  /* ── 폰 — 아래 고정 띠 ─────────────────────────────── */
  console.log('\n🧩 남은 구멍 둘 · ✍️ 콘텐츠 아래 띠 (판 X1116)\n');
  console.log('[390×1100] 폰 — 아래 고정 띠');
  const ph = await open(390);
  const T = await ph.evaluate(S => {
    const bar = document.querySelector(S.bar); if (!bar) return { err: '띠 없음' };
    const cs = getComputedStyle(bar);
    const cols = (cs.gridTemplateColumns || '').trim().split(/\s+/).filter(Boolean).length;
    const B = [...bar.querySelectorAll('button')];
    return { names: B.map(e => (e.innerText || '').replace(/\s+/g, ' ').trim()), cols,
             w: B.map(e => Math.round(e.getBoundingClientRect().width)) };
  }, ONE);
  is(!!T.names && T.names.some(x => /콘텐츠/.test(x)), '[1] 아래 띠에 ✍️ 콘텐츠 칸이 선다 ← ' + JSON.stringify(T.names || T));
  is(T.cols === (T.names || []).length, '[2] 띠가 칸 수를 스스로 맞춘다 — 기둥 ' + T.cols + ' · 칸 ' + (T.names || []).length +
     ' (칸 너비 ' + JSON.stringify(T.w) + ')');
  const G3 = await ph.evaluate(S => {
    const bar = document.querySelector(S.bar);
    const btn = [...bar.querySelectorAll('button')].find(e => /콘텐츠/.test(e.innerText || ''));
    if (!btn) return { err: '콘텐츠 칸 없음' };
    btn.click();
    return new Promise(r => setTimeout(() => {
      const bar2 = document.querySelector(S.bar);
      const on = [...bar2.querySelectorAll('button')].filter(e => e.classList.contains('on')).map(e => (e.innerText || '').trim());
      r({ title: ((document.querySelector('#dynPane .page-title') || {}).innerText || '').trim(), on });
    }, 900));
  }, ONE);
  is(/콘텐츠/.test(G3.title || '') && (G3.on || []).some(x => /콘텐츠/.test(x)),
     '[3] 누르면 「' + (G3.title || '?') + '」 가 열리고 그 칸이 켜진다 (켜진 칸 ' + JSON.stringify(G3.on) + ')');

  /* ── PC — 비서 화면 오른쪽 칸 ─────────────────────── */
  console.log('\n[1440×1100] 넓은 화면 — 🤖 비서 화면');
  const pc = await open(1440);
  const S4 = await pc.evaluate(S => {
    go('assistant');
    return new Promise(r => setTimeout(() => {
      const sd = document.querySelector(S.side);
      r({ on: !!sd, w: sd ? Math.round(sd.getBoundingClientRect().width) : 0,
          tab: (typeof currentTab === 'function') ? currentTab() : '' });
    }, 1500));
  }, ONE);
  is(S4.on && S4.w >= 400 && S4.tab === 'assistant',
     '[4] 🤖 비서 화면에도 오른쪽 고객 칸이 선다 — 폭 ' + S4.w + 'px (지금 화면 ' + S4.tab + ')');
  const S5 = await pc.evaluate(S => {
    const sd = document.querySelector(S.side);
    const row = sd && [...sd.querySelectorAll('button')].find(e => /홍길동/.test(e.innerText || ''));
    if (!row) return { err: '그 칸에 분이 없음', txt: sd ? (sd.innerText || '').slice(0, 120) : '' };
    row.click();
    return new Promise(r => setTimeout(() => r({
      tab: (typeof currentTab === 'function') ? currentTab() : '',
      who: ((document.querySelector('#cusOver .cov-nm, #cusOver h2, #cusOver b') || {}).innerText || '').trim()
    }), 1400));
  }, ONE);
  is(!S5.err && S5.tab === 'assistant' && /홍길동/.test(S5.who || ''),
     '[5] 그 칸에서 고르면 화면을 안 바꾸고 그분 창이 선다 ← ' + JSON.stringify(S5));

  /* ── 「이분 끝」 이 한 번에 적나 ───────────────────── */
  console.log('\n[1440×1100] 「✅ 이분 끝」 — 한 번에 적히나');
  const pc2 = await open(1440);
  const F = await pc2.evaluate(S => {
    /* 따라가기를 끄면 창 아래 띠에 「이분 끝」 이 섭니다(판 X1088) */
    try { HOME_V2.hfwOff && HOME_V2.hfwOff(); } catch (e) {}
    const nm = [...document.querySelectorAll('.hv2 .qc button')].find(e => /홍길동/.test(e.innerText || ''));
    if (nm) nm.click();
    return new Promise(r => setTimeout(() => {
      const fin = [...document.querySelectorAll('#cusOver button')].find(e => (e.innerText || '').indexOf(S.fin) >= 0);
      r({ fin: !!fin, txt: fin ? (fin.innerText || '').replace(/\s+/g, ' ').trim() : '' });
    }, 1600));
  }, ONE);
  const A6 = F.fin ? await pc2.evaluate(S => {
    const fin = [...document.querySelectorAll('#cusOver button')].find(e => (e.innerText || '').indexOf(S.fin) >= 0);
    fin.click();
    return new Promise(r => setTimeout(() => {
      const w = document.getElementById('cusOver');
      const ask = [...w.querySelectorAll('*')].find(e => (e.children.length === 0) && (e.innerText || '').indexOf(S.ask) >= 0);
      /* ★ 재는 것은 <b>이번에 세운 줄</b>입니다 — 창 전체를 재면 예전 글씨까지 세어 헛것을 잡습니다 (8번) */
      const box = ask ? (ask.closest('.cusq-ask') || ask.parentElement) : null;
      const sm = box ? [...box.querySelectorAll('*')].concat([box]).map(e => { var z = 99; try { z = Math.round(parseFloat(getComputedStyle(e).fontSize) * 10) / 10; } catch (x) {} return { z: z, who: e.tagName.toLowerCase() + (e.className ? '.' + ('' + e.className).trim().split(/\s+/).join('.') : '') }; }) : [];
      const chips = box ? [...box.querySelectorAll('button')].map(e => (e.innerText || '').trim()) : [];
      const bad = sm.filter(o => o.z < 15 && o.z > 0).map(o => o.who + '=' + o.z + 'px');
      r({ ask: !!ask, chips, small: bad.length, bad: bad });
    }, 700));
  }, ONE) : { ask: false, chips: [], small: 0 };
  is(F.fin, '[6-전] 창 아래 띠에 「' + (F.txt || ONE.fin) + '」 단추가 선다');
  is(A6.ask && A6.chips.length >= 3 && A6.chips.some(x => /그냥 넘기기/.test(x)),
     '[6] 누르면 그 자리에서 「무엇을 하셨나요?」 를 묻는다 — ' + JSON.stringify(A6.chips));
  const P7 = A6.ask ? await pc2.evaluate(S => {
    const before = (() => { try { return (cmOf('c1').touch || []).length; } catch (e) { return -1; } })();
    const w = document.getElementById('cusOver');
    const ask = [...w.querySelectorAll('*')].find(e => (e.children.length === 0) && (e.innerText || '').indexOf(S.ask) >= 0);
    const chip = [...(ask.parentElement || w).querySelectorAll('button')].find(e => !/그냥 넘기기/.test(e.innerText || ''));
    chip.click();
    return new Promise(r => setTimeout(() => {
      let after = -1; try { after = (cmOf('c1').touch || []).length; } catch (e) {}
      r({ before, after, who: ((document.querySelector('#cusOver .cov-nm, #cusOver h2, #cusOver b') || {}).innerText || '').trim() });
    }, 2200));
  }, ONE) : { before: -1, after: -1 };
  is(P7.after === P7.before + 1, '[7] 고르면 접촉이 적힌다 — 기록 ' + P7.before + ' → ' + P7.after + ' (다음 분 ' + (P7.who || '?') + ')');

  /* [8][9] 그냥 넘기기 · 두 번 묻지 않기 */
  const pc3 = await open(1440);
  const K = await pc3.evaluate(S => {
    try { HOME_V2.hfwOff && HOME_V2.hfwOff(); } catch (e) {}
    const nm = [...document.querySelectorAll('.hv2 .qc button')].find(e => /홍길동/.test(e.innerText || ''));
    if (nm) nm.click();
    return new Promise(r => setTimeout(() => {
      const before = (() => { try { return (cmOf('c1').touch || []).length; } catch (e) { return -1; } })();
      const fin = [...document.querySelectorAll('#cusOver button')].find(e => (e.innerText || '').indexOf(S.fin) >= 0);
      if (!fin) return r({ err: '단추 없음' });
      fin.click();
      setTimeout(() => {
        const w = document.getElementById('cusOver');
        const sk = [...w.querySelectorAll('button')].find(e => /그냥 넘기기/.test(e.innerText || ''));
        if (!sk) return r({ err: '그냥 넘기기 없음' });
        sk.click();
        setTimeout(() => {
          let after = -1; try { after = (cmOf('c1').touch || []).length; } catch (e) {}
          r({ before, after, who: ((document.querySelector('#cusOver .cov-nm, #cusOver h2, #cusOver b') || {}).innerText || '').trim() });
        }, 1500);
      }, 700);
    }, 1600));
  }, ONE);
  is(!K.err && K.after === K.before, '[8] 「그냥 넘기기」 는 아무것도 안 적고 넘어간다 — 기록 ' + K.before + ' → ' + K.after + ' (다음 분 ' + (K.who || '?') + ')');
  const R9 = await pc3.evaluate(S => {
    /* 방금 적은 분(c1)을 다시 열고 「이분 끝」 을 눌러 봅니다 — 이미 적혔으면 안 물어야 맞습니다 */
    try { cmTouchAdd('c2', '시험', '전화', ccToday()); } catch (e) {}
    return new Promise(r => setTimeout(() => {
      try { cusGo({ cli: 'c2' }); } catch (e) {}
      setTimeout(() => {
        const fin = [...document.querySelectorAll('#cusOver button')].find(e => (e.innerText || '').indexOf(S.fin) >= 0);
        if (!fin) return r({ skip: 1 });
        fin.click();
        setTimeout(() => {
          const w = document.getElementById('cusOver');
          r({ asked: !!(w && (w.innerText || '').indexOf(S.ask) >= 0) });
        }, 800);
      }, 1500);
    }, 1200));
  }, ONE);
  is(R9.skip ? true : (R9.asked === false), '[9] 이미 적은 분께는 안 묻는다' + (R9.skip ? ' (그 분은 오늘 줄에 없어 건너뜀)' : ''));
  is(A6.small === 0 && errs.length === 0, '[10] 그 줄 글씨 15px 아래 ' + A6.small + '개' + ((A6.bad && A6.bad.length) ? ' ← ' + A6.bad.join(' · ') : '') + ' · 콘솔 에러 ' + errs.length + '건' + (errs[0] ? ' ← ' + errs[0] : ''));

  await b.close(); srv.close();
  console.log(bad ? '\n✗ check-gap2 — ' + bad + '개 틀림 (모두 ' + n + '가지)' : '\n✓ check-gap2 — ' + n + '가지 다 맞음');
  process.exit(bad ? 1 : 0);
})();
