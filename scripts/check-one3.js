/* 🎯 check-one3 — 고객 관리를 원툴로 · 중심 세 가지 · 멘트와 그림 (판 X1117)
 *
 * 사장님 말씀 (2026-12-21)
 *   「고객을 따라가게 그대로 하고 <b>화면 전환시키지말고</b> … 여기서 <b>고객터치 및 관리</b> 를 다할수 있도록」
 *   「계속 <b>상품 요약만 달랑</b> 써져있고 이게 무슨 관리냐고 <b>고객 관리를 원툴로</b>」
 *   「<b>알릴의무/보험금찾아줌 · 상품전략기 · 보장분석 컨설팅</b> 세가지 메뉴가 중심일거고」
 *   「내용을 조금 더 <b>길게 유입되고 관심갖게끔 멘트와 이미지</b>를 제작해」
 *
 * ★ 화면이 주는 단추만 누르고 화면에 찍힌 글자만 읽습니다 (8번).
 *   이름으로 찾는 자리는 아래 ONE 한 곳뿐입니다.
 *
 * 재는 것
 *   [1] 그분 창 머리에 <b>중심 세 가지</b>가 선다
 *   [2] 누르면 <b>화면이 안 바뀌고</b> 그 자리에서 보낼 말이 열린다
 *   [3] 고른 글이 <b>그 갈래</b>다 (🧠 → 보장정리 · 🩺 → 숨은 보험금)
 *   [4] 세 가지는 <b>새 글을 안 짓는다</b> — 있던 목록에서 고르기만 (5번)
 *   [5] 보낼 말이 <b>길다</b> — 아홉이 다 150자 이상
 *   [6] <b>지어낸 숫자·「비과세」 결론</b>이 없다 (1번 · 2번)
 *   [7] <b>그림 한 장</b>이 선다 — 큰 글씨 머리글 · 점 · 담당 설계사
 *   [8] 그림에 <b>고객 실명이 없다</b> (3번)
 *   [9] 미리 보기가 <b>칸 밖으로 안 넘는다</b>
 *   [10] 굽는 길이 <b>한 곳</b> — 뉴스 한 장과 보낼 말 그림이 같은 자를 지난다 (5번)
 *   [11] 새로 세운 줄에 <b>15px 아래 글씨 0개</b> · 콘솔 에러 0건
 *   [12] 이분께 <b>없는 갈래</b>는 「아직 없음」 이라 적는다 (1번)
 *   [13] 눌러도 <b>다른 글을 안 열고</b>, 어디서 생기는지 <b>말해 준다</b> (1번 · 6번)
 */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');

const ROOT = path.resolve(__dirname, '..');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml' };

/* 견본은 check-gone 것을 그대로 — 여기서 또 짓지 않습니다 (5번) */
const GS = fs.readFileSync(path.join(__dirname, 'check-gone.js'), 'utf8');
const g0 = GS.indexOf('const NM = ['), g1 = GS.indexOf('\n};\n', GS.indexOf('const SEED = ('));
const { NM, DB, SEED } = new Function(GS.slice(g0, g1 + 3) + '\nreturn { NM, DB, SEED };')();

/* ★ 이름으로 찾는 자리는 여기 한 곳뿐입니다 (8번) */
const ONE = {
  rail:  '#cusSide',             /* 오른쪽 칸 — 오늘 볼 분 명단 */
  win:   '#cusOver',             /* 그 자리에 서는 그분 창 */
  sheet: '#mv2Sheet',            /* 보낼 말 칸 */
  pic:   '#mv2PicW',             /* 그림 한 장이 서는 자리 */
  three: ['알릴의무', '상품전략기', '보장분석'],   /* 중심 세 가지 — 눈에 보이는 글자 */
  send:  '보낼 말 고르기'           /* 홈 카드가 주는 「💬 보낼 말 고르기」 */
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
    ['osGuideOvl', 'owOvl', 'jvBub'].forEach(id => { const o = document.getElementById(id); if (o) o.remove(); });
  });
  await pg.waitForTimeout(1600);

  console.log('\n🎯 고객 관리를 원툴로 · 중심 세 가지 · 멘트와 그림 (판 X1117)\n');
  console.log('[1440×1100] 넓은 화면 — 오늘 → 그분 창');

  /* ── 오른쪽 칸에서 그분 창을 먼저 엽니다 — 아직 꺼낸 한 줄이 없는 자리 ── */
  await pg.evaluate(S => {
    const sd = document.querySelector(S.rail);
    const row = sd && [...sd.querySelectorAll('button')].find(e => /홍길동/.test(e.innerText || ''));
    if (row) row.click();
  }, ONE);
  await pg.waitForTimeout(1800);

  /* ── 없는 갈래는 있는 척 하지 않는다 (1번) ───────── */
  const NO = await pg.evaluate(S => {
    return new Promise(r => setTimeout(() => {
      const w = document.querySelector(S.win);
      const b = [...w.querySelectorAll('button')].find(e => (e.innerText || '').indexOf('상품전략기') >= 0);
      if (!b) return r({ err: '🧭 칸이 없음' });
      const txt = (b.innerText || '').replace(/\s+/g, ' ').trim();
      const has = (typeof cusV2Has === 'function') ? !!cusV2Has('상품전략기') : null;
      /* ★ 견본이 toast 를 벙어리로 막아 두었으므로(check-gone 의 SEED), 여기서 귀를 답니다 —
         「아무 말도 안 하고 가만히 있는가」 를 재려는 것입니다 (6번 · 죽은 단추 금지). */
      const said = []; const t0 = window.toast;
      window.toast = function (m) { said.push(String(m)); try { return t0.apply(this, arguments); } catch (e) {} };
      b.click();
      setTimeout(() => { window.toast = t0; r({ txt, has, said, open: !!document.querySelector(S.sheet) }); }, 1400);
    }, 300));
  }, ONE);
  is(!NO.err && NO.has === false && /아직 없음/.test(NO.txt || ''),
     '[12] 이분께 없는 갈래는 「아직 없음」 이라 적는다 \u2190 ' + JSON.stringify(NO.txt || NO.err));
  const said = (NO.said || []).join(' ');
  is(!NO.err && NO.open === false && /꺼낼 한 줄|꺼낸 한 줄/.test(said),
     '[13] 눌러도 다른 글을 안 열고, 어디서 생기는지 말해 준다 \u2190 ' + (NO.open ? '열렸습니다' : '안 열림') + ' · 「' + (said.slice(0, 54) || '아무 말 없음') + '」');

  /* ── 홈 카드의 「💬 보낼 말 고르기」 — 있던 목록을 그대로 봅니다 (견줄 자리) ── */
  const ALL = await pg.evaluate(S => {
    /* 시트가 내놓은 <b>글 목록</b>만 걷습니다 — 한 부모 밑에 가장 많이 모인 단추 무리가 목록입니다.
       클래스·id 를 안 보므로 꼴이 바뀌어도 그대로 됩니다 (8번). */
    const LIST = (sel) => {
      const sh = document.querySelector(sel); if (!sh) return [];
      const by = new Map();
      [...sh.querySelectorAll('button')].forEach(e => {
        const k = e.parentElement; if (!k) return;
        if (!by.has(k)) by.set(k, []); by.get(k).push((e.innerText || '').replace(/\s+/g, ' ').trim());
      });
      let big = [];
      by.forEach(v => { if (v.length > big.length) big = v; });
      return big;
    };
    
    const btn = [...document.querySelectorAll('button')].find(e => (e.innerText || '').indexOf(S.send) >= 0);
    if (!btn) return { err: '홈에 「' + S.send + '」 단추가 없음' };
    btn.click();
    return new Promise(r => setTimeout(() => {
      const sh = document.querySelector(S.sheet);
      const L = LIST(S.sheet);
      try { MSG_V2.close(); } catch (e) {}
      r({ labels: L });
    }, 2000));
  }, ONE);

  /* ── 그분 창이 그 길로 같이 섰나 ───────────────────── */
  const T1 = await pg.evaluate(S => {
    const w = document.querySelector(S.win);
    const B = w ? [...w.querySelectorAll('button')] : [];
    const got = S.three.map(t => {
      const e = B.find(x => (x.innerText || '').indexOf(t) >= 0);
      if (!e) return null;
      const sm = [...e.querySelectorAll('*')].concat([e]).map(x => { let z = 99; try { z = Math.round((parseFloat(getComputedStyle(x).fontSize) || 99) * 10) / 10; } catch (q) {} return { z, who: x.tagName.toLowerCase() }; }).filter(o => o.z > 0 && o.z < 15);
      return { t, txt: (e.innerText || '').replace(/\s+/g, ' ').trim(), h: Math.round(e.getBoundingClientRect().height), sm: sm.map(o => o.who + '=' + o.z + 'px') };
    });
    return { got, open: !!w };
  }, ONE);
  const have3 = (T1.got || []).filter(Boolean);
  is(have3.length === 3 && have3.every(o => o.h >= 40),
     '[1] 그분 창 머리에 중심 세 가지가 선다 \u2190 ' + JSON.stringify(have3.map(o => o.txt)));

  /* ── 🧠 를 눌렀을 때 ─────────────────────────────── */
  const T2 = await pg.evaluate(S => {
    /* 시트가 내놓은 <b>글 목록</b>만 걷습니다 — 한 부모 밑에 가장 많이 모인 단추 무리가 목록입니다.
       클래스·id 를 안 보므로 꼴이 바뀌어도 그대로 됩니다 (8번). */
    const LIST = (sel) => {
      const sh = document.querySelector(sel); if (!sh) return [];
      const by = new Map();
      [...sh.querySelectorAll('button')].forEach(e => {
        const k = e.parentElement; if (!k) return;
        if (!by.has(k)) by.set(k, []); by.get(k).push((e.innerText || '').replace(/\s+/g, ' ').trim());
      });
      let big = [];
      by.forEach(v => { if (v.length > big.length) big = v; });
      return big;
    };
    
    const w = document.querySelector(S.win);
    const btn = w && [...w.querySelectorAll('button')].find(e => (e.innerText || '').indexOf('보장분석') >= 0);
    const tab0 = (typeof currentTab === 'function') ? currentTab() : '';
    if (!btn) return { err: '그분 창이 없음', tab0, tab1: tab0, open: false, all: [], pick: [], body: '' };
    btn.click();
    return new Promise(r => setTimeout(() => {
      const sh = document.querySelector(S.sheet);
      const on = sh ? [...sh.querySelectorAll('button')].filter(e => e.classList.contains('on') || e.getAttribute('aria-pressed') === 'true') : [];
      const ta = sh && sh.querySelector('textarea');
      r({ tab0, tab1: (typeof currentTab === 'function') ? currentTab() : '',
          open: !!sh, all: LIST(S.sheet),
          pick: on.map(e => (e.innerText || '').replace(/\s+/g, ' ').trim()),
          body: ta ? (ta.value || '') : (sh ? (sh.innerText || '') : '') });
    }, 1500));
  }, ONE);
  is(T2.open && T2.tab1 === T2.tab0,
     '[2] 누르면 화면이 안 바뀌고(' + T2.tab0 + ' → ' + T2.tab1 + ') 그 자리에서 보낼 말이 열린다');
  is((T2.pick || []).some(x => /보장정리|증권/.test(x)),
     '[3] 🧠 보장분석 → 고른 글이 그 갈래다 ← ' + JSON.stringify(T2.pick));
  const setA = [...new Set(ALL.labels || [])].sort(), setB = [...new Set(T2.all || [])].sort();
  const onlyB = setB.filter(x => setA.indexOf(x) < 0), onlyA = setA.filter(x => setB.indexOf(x) < 0);
  is(!ALL.err && setA.length >= 9 && onlyA.length === 0 && onlyB.length === 0,
     '[4] 세 가지는 새 글을 안 짓는다 — 열린 목록이 💬 목록과 같다 (' + setA.length + '칸)' +
     (ALL.err ? ' \u2190 ' + ALL.err : (onlyA.length + onlyB.length ? ' \u2190 세 가지에만 ' + JSON.stringify(onlyB) + ' · 💬 에만 ' + JSON.stringify(onlyA) : '')));

  /* ── 멘트 길이 · 지어낸 숫자 ────────────────────────── */
  const M = await pg.evaluate(() => {
    const t = (typeof MST_TOUCH !== 'undefined') ? MST_TOUCH : [];
    return t.map(o => ({ t: o.t, len: String(o.say || '').length, hd: !!o.hd, pt: (o.pt || []).length, say: String(o.say || '') }));
  });
  const shortOne = M.filter(o => o.len < 150);
  is(M.length >= 9 && shortOne.length === 0,
     '[5] 보낼 말 ' + M.length + '가지가 다 150자 이상 — ' + Math.min(...M.map(o => o.len)) + '~' + Math.max(...M.map(o => o.len)) + '자' +
     (shortOne.length ? ' ← 짧은 것 ' + JSON.stringify(shortOne.map(o => o.t + ':' + o.len)) : ''));
  const sins = [];
  M.forEach(o => {
    const s = o.say;
    if (/비과세\s*(상품|입니다|됩니다)/.test(s)) sins.push(o.t + ':비과세 결론');
    if (/(다 받으십니다|전액 보장|무조건)/.test(s)) sins.push(o.t + ':단정');
    const won = s.match(/[0-9][0-9,]*\s*(만원|억|원)/g);
    if (won) sins.push(o.t + ':금액 ' + won.join('·'));
    if (/[0-9]+\s*(세|개월)\s*(까지|이상|미만)/.test(s)) sins.push(o.t + ':한도 숫자');
  });
  is(sins.length === 0, '[6] 지어낸 숫자·「비과세」 결론이 없다 (1번·2번)' + (sins.length ? ' ← ' + JSON.stringify(sins) : ''));

  /* ── 그림 한 장 ───────────────────────────────── */
  const P = await pg.evaluate(S => {
    const sh = document.querySelector(S.sheet), box = sh && sh.querySelector(S.pic);
    if (!box) return { err: '그림 칸 없음' };
    const r0 = box.getBoundingClientRect(), r1 = sh.getBoundingClientRect();
    const big = [...box.querySelectorAll('*')].map(e => { let z = 0; try { z = parseFloat(getComputedStyle(e).fontSize) || 0; } catch (x) {} return z; });
    const over = [...box.querySelectorAll('*')].concat([box]).filter(e => {
      const r = e.getBoundingClientRect(); return r.width > 0 && (r.right > r1.right + 1 || r.left < r1.left - 1);
    }).length;
    const sm = [...box.querySelectorAll('*')].map(e => { let z = 99; try { z = Math.round((parseFloat(getComputedStyle(e).fontSize) || 99) * 10) / 10; } catch (x) {} return { z, who: e.tagName.toLowerCase() + (e.className ? '.' + ('' + e.className).trim().split(/\s+/).join('.') : '') }; }).filter(o => o.z > 0 && o.z < 15);
    const pb = sh ? [...sh.querySelectorAll('button')].map(e => (e.innerText || '').trim()).filter(x => /그림/.test(x)) : [];
    return { txt: (box.innerText || '').replace(/\s+/g, ' ').trim(), w: Math.round(r0.width), big: Math.max(0, ...big),
             over, small: sm.map(o => o.who + '=' + o.z + 'px'), pb, me: (window.OS && OS.profile && OS.profile.name) || '' };
  }, ONE);
  is(!P.err && P.big >= 30 && P.pb.length === 2 && /APEX/.test(P.txt || ''),
     '[7] 그림 한 장이 선다 — 가장 큰 글씨 ' + P.big + 'px · 단추 ' + JSON.stringify(P.pb) + ' ← ' + String(P.txt || P.err).slice(0, 70));
  is(!P.err && NM.every(nm => (P.txt || '').indexOf(nm) < 0),
     '[8] 그림에 고객 실명이 없다 (3번) — 담당 「' + (P.me || '?') + '」 만' + (P.err ? ' ← ' + P.err : ''));
  is(!P.err && P.over === 0, '[9] 미리 보기가 칸 밖으로 안 넘는다 — 넘은 것 ' + P.over + '개 (칸 ' + P.w + 'px)');

  /* ── 굽는 길이 한 곳인가 ─────────────────────────── */
  const BK = await pg.evaluate(() => {
    const hit = [];
    const o = window.osImgBake;
    window.osImgBake = function (el, bg) { hit.push(el ? (el.className || el.tagName) : 'none'); return Promise.reject(new Error('재는 중')); };
    try { MSG_V2.pic('save'); } catch (e) {}
    const a = hit.length;
    try { if (typeof hmNw1Down === 'function') hmNw1Down(); } catch (e) {}
    const b2 = hit.length;
    window.osImgBake = o;
    return { msg: a, news: b2 - a, hit };
  });
  is(BK.msg >= 1 && BK.news >= 1,
     '[10] 굽는 길이 한 곳 — 보낼 말 그림 ' + BK.msg + '번 · 뉴스 한 장 ' + BK.news + '번이 같은 자를 지난다');

  const sm3 = have3.reduce((a, o) => a.concat(o.sm || []), []);
  is((P.small || []).length === 0 && sm3.length === 0 && errs.length === 0,
     '[11] 새로 세운 줄에 15px 아래 0개 · 콘솔 에러 0건 ← ' + JSON.stringify((P.small || []).concat(sm3).concat(errs.slice(0, 2))));

  await b.close(); srv.close();
  console.log(bad ? '\n✗ ' + bad + '가지 틀림 (' + n + '가지 중)\n' : '\n✓ ' + n + '가지 다 맞음\n');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error('터짐:', e.message); process.exit(1); });
