/* =====================================================================
   scripts/check-bsapp.js — 🙋 비서 「따라가기」 가 <b>본체에서</b> 도는가 (판 X1120)

   사장님 말씀 (2026-12-20)
     「오늘 영업 제가 도와드릴게요? 이런 느낌의 도움말과 오늘을 이어서」
     「본체 crm과 협업해서 만들어봐 <b>지금 기능들 다 만들어놓았단 말이야</b>」
     「따라만 가면 고객 한명 한명 제대로 관리 되도록해」
     (2026-12-21) 「머리띠를 대신하는걸로 가고 <b>눈썹글도 빼줘</b>」

   ★ 이 자가 있는 까닭 — scripts/check-biseo.js 는 <b>견본</b>으로만 돕니다.
     2026-12-22 에 그 자가 36가지 다 초록인데 본체에서는 카드가 <b>한 장도</b>
     안 섰습니다. 목각이 c6Data · c6Td · c6Pool … <b>열하나를 window 에 있다고</b>
     보고 썼는데 본체에서는 전부 HOME_V2 안에 있었고, c6Plan().items 의 칸 이름도
     여섯이 달랐습니다. 견본만 보는 자는 그것을 <b>영영 못 봅니다</b> (8번).

   ★ 그래서 이 자는 <b>화면만</b> 봅니다 — 함수 이름도 클래스 이름도 걸개로 삼지
     않고, 사람이 하듯 단추를 누르고 글자를 읽습니다. 걸개는 아래 SEL 한 곳입니다.
   ===================================================================== */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');

/* 걸개 — 바뀌면 여기 한 곳만 (8번) */
const SEL = {
  panel:  '.bsf',                       /* 따라가기 판 */
  slot:   '#bsFollow',                  /* 비서 화면에서 판이 서는 자리 */
  card:   '.bsf-card',                  /* 한 장 */
  rest:   '.bsf-rest',                  /* 「전체 보기 ▸」 로 접힌 옛 비서 카드 */
  score:  '[data-ask="오늘600"]',       /* 점수 — c6Data 와 같아야 하는 그 수 */
  band:   '[style*="linear-gradient(135deg,#0F172A"]'   /* 옛 머리띠(검은 띠) */
};
const BROW = /했어요|적었어요|걸었어요|끝냈/, NOT = /못 했/;
const CALL = /통화/;

const GS = fs.readFileSync(path.join(__dirname, 'check-gone.js'), 'utf8');
const g0 = GS.indexOf('const NM = ['), g1 = GS.indexOf('\n};\n', GS.indexOf('const SEED = ('));
const { NM, DB, SEED } = new Function(GS.slice(g0, g1 + 3) + '\nreturn { NM, DB, SEED };')();

const out = [];
const ok = (n, pass, info) => out.push({ n, pass: !!pass, info: info == null ? '' : String(info) });

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml' };

(async () => {
  const srv = http.createServer((q, s) => {
    const u = decodeURIComponent(q.url.split('?')[0]);
    const f = path.join(ROOT, u === '/' ? 'index.html' : u);
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { s.writeHead(404); return s.end(); }
    s.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(s);
  }).listen(0);
  const port = srv.address().port, b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1440, height: 1100 }, deviceScaleFactor: 1 });
  await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
  const pg = await ctx.newPage();
  const errs = [];
  pg.on('pageerror', e => errs.push(e.message));

  await pg.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForFunction(() => typeof window.OS !== 'undefined' && typeof window.go === 'function', { timeout: 180000 });
  await pg.waitForTimeout(2600);
  await pg.evaluate(SEED, { NM, DB });
  await pg.waitForTimeout(1200);
  await pg.evaluate(() => { (AR.db || []).forEach((r, i) => { r.client_id = 'c' + (i + 1); }); try { hmStepsFresh(); HOME_V2.paint(); osGuideClose(); } catch (e) {} });
  await pg.waitForTimeout(1800);

  /* 600클럽이 오늘 무엇을 권하나 — 따라가기가 이것을 다 들어야 합니다 */
  const plan = await pg.evaluate(() => {
    const P = (window.HOME_V2 && HOME_V2.c6Plan && HOME_V2.c6Plan()) || { items: [] };
    return (P.items || []).map(x => ({ a: x.a, t: x.t, key: x.key }));
  });

  await pg.evaluate(() => { try { go('assistant'); } catch (e) {} });
  await pg.waitForTimeout(3400);

  const S = await pg.evaluate((s) => {
    const el = document.querySelector(s.panel), slot = document.querySelector(s.slot);
    return {
      panel: !!(el && el.offsetParent), slot: !!slot,
      rest: !!document.querySelector(s.rest),
      band: !!document.querySelector(s.band),
      txt: el ? (el.innerText || '') : '',
      score: (document.querySelector(s.panel + ' ' + s.score) || {}).innerText || '',
      small: el ? [...el.querySelectorAll('*')].filter(x => x.offsetParent && (x.innerText || '').trim() && parseFloat(getComputedStyle(x).fontSize) < 15)
        .map(x => Math.round(parseFloat(getComputedStyle(x).fontSize)) + 'px 「' + (x.innerText || '').trim().slice(0, 18) + '」').slice(0, 4) : []
    };
  }, SEL);

  /* [1] 섰나 */
  ok('1a 비서 화면에 따라가기 판이 선다', S.panel && S.slot);
  ok('1b 「오늘 영업, 제가 도와드릴게요?」 가 적힌다', /오늘 영업/.test(S.txt) && /도와드릴게요/.test(S.txt), S.txt.slice(0, 40));
  ok('1c 인사에 설계사 이름이 들어간다', /님[,.]/.test(S.txt), (S.txt.match(/[^\n]*님[,.][^\n]*/) || [''])[0].slice(0, 30));

  /* [2] 머리띠를 대신하고 눈썹글을 뺀다 (사장님 말씀 2026-12-21) */
  ok('2a 옛 검은 머리띠가 안 선다', !S.band);
  ok('2b 눈썹글(「AI 없이 실제 데이터 집계」)이 없다', !/AI 없이 실제 데이터 집계/.test(await pg.evaluate(() => document.body.innerText)));

  /* [3] 옛 비서 카드를 안 지우고 접었다 (6번 — 길을 안 지웁니다) */
  ok('3  기존 비서 카드가 「전체 보기 ▸」 로 접혀 남아 있다', S.rest);

  /* [4] 600클럽 권유가 한 사람도 안 빠진다 */
  const Q = await pg.evaluate(() => {
    const F = window.BSF && BSF.createFlow({});
    if (!F) return null;
    return F.load().then(() => ({ kinds: F.cards.map(c => c.kind), names: F.cards.map(c => c.name || ''), ta: (F.byId('ta') || {}).names || [] }));
  });
  const planNames = plan.filter(x => x.a !== 'ta').map(x => x.t);
  const taNames = plan.filter(x => x.a === 'ta').map(x => x.t);
  const shown = Q ? Q.names.concat((Q.ta || []).map(r => r.name)) : [];
  const miss = planNames.concat(taNames).filter(t => !shown.some(s => s && s.indexOf(t) >= 0));
  ok('4a 600클럽 오늘 권유 ' + plan.length + '건이 한 분도 안 빠진다', plan.length > 0 && miss.length === 0, miss.join(','));
  /* ★ TA 는 「전화 N통」 한 장이 맡습니다 — 따로 카드를 또 세우면 같은 분이 두 장에 섭니다 (5번) */
  ok('4b 전화는 카드 한 장이 맡는다 (같은 분이 두 장에 안 선다)',
     Q && Q.kinds.filter(k => k === 'ta').length <= 1 && !Q.kinds.some(k => k === 'ta6'), Q && Q.kinds.join(','));

  /* [5] ★ 따라만 가면 하루가 끝난다 — 화면이 주는 단추만 누릅니다 */
  await pg.evaluate(() => { const x = [...document.querySelectorAll('.bsf button')].filter(e => e.offsetParent && /첫 장부터|시작/.test(e.innerText)); if (x[0]) x[0].click(); });
  await pg.waitForTimeout(900);
  const p0 = await pg.evaluate(() => HOME_V2.c6Data().p);
  const steps = []; let guard = 0, stuck = null;
  while (guard++ < 40) {
    const st = await pg.evaluate((s) => {
      const c = document.querySelector(s.card);
      if (!c) return { end: true };
      return { end: false, id: c.getAttribute('data-card') || '', ttl: (c.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 40) };
    }, SEL);
    if (st.end) break;
    const did = await pg.evaluate(({ s, br, nt, cl }) => {
      const c = document.querySelector(s.card), B = x => [...c.querySelectorAll('button')].filter(e => e.offsetParent && !e.disabled && x(e.innerText || ''));
      const call = B(t => new RegExp(cl).test(t));
      if (call.length) { call[0].click(); return '통화'; }
      const yes = B(t => new RegExp(br).test(t) && !new RegExp(nt).test(t));
      if (yes.length) { yes[0].click(); return yes[0].innerText.replace(/\s+/g, ' ').trim(); }
      return null;
    }, { s: SEL, br: BROW.source, nt: NOT.source, cl: CALL.source });
    if (!did) { stuck = st.id + ' 「' + st.ttl + '」'; break; }
    steps.push(st.id);
    await pg.waitForTimeout(950);
  }
  ok('5a 따라만 가면 끝까지 간다 (멈추는 카드가 없다)', !stuck, stuck);
  const fin = await pg.evaluate((s) => ({
    p: HOME_V2.c6Data().p, goal: HOME_V2.c6Data().goal,
    ask: (document.querySelector(s.panel + ' ' + s.score) || {}).innerText || '',
    end: /정리하고 가요|다 넘기셨|마무리/.test((document.querySelector(s.panel) || {}).innerText || '')
  }), SEL);
  ok('5b 마지막에 퇴근 전 브리핑이 선다', fin.end);
  ok('5c 따라가면 점수가 오른다 (' + p0 + ' → ' + fin.p + 'P)', fin.p > p0, p0 + '→' + fin.p);

  /* [6] ★ 한 화면이 같은 물음에 두 답을 하지 않는다 — 따라가기 수 = c6Data() */
  const nums = (fin.ask.match(/\d+/g) || []).map(Number);
  ok('6a 따라가기 ' + SEL.score + ' 수 = c6Data().p', nums[0] === fin.p, fin.ask.replace(/\s+/g, ' ').trim() + ' / c6Data ' + fin.p);
  ok('6b 목표도 c6Data().goal 과 같다', nums[1] === fin.goal, nums[1] + ' / ' + fin.goal);
  /* 홈 · 600클럽 화면에서도 같은 수 */
  await pg.evaluate(() => { try { go('home'); } catch (e) {} });
  await pg.waitForTimeout(2400);
  const home = await pg.evaluate((s) => {
    const es = [...document.querySelectorAll(s.score)].filter(e => e.offsetParent);
    return { n: es.map(e => (e.innerText.match(/\d+/g) || []).map(Number)[0]), p: HOME_V2.c6Data().p };
  }, SEL);
  ok('6c 홈에 선 같은 이름표의 수도 c6Data().p 와 같다',
     home.n.every(x => x === home.p), home.n.join(',') + ' / c6Data ' + home.p);

  /* [7] 글씨 · 에러 */
  ok('7a 따라가기에 15px 아래 글씨가 없다 (판 X1071)', S.small.length === 0, S.small.join(' · '));
  ok('7b 콘솔 에러 0건', errs.length === 0, errs.slice(0, 2).join(' / '));

  /* [8] 폰 390 — 넘치지 않는다 */
  const pgm = await ctx.newPage();
  await pgm.setViewportSize({ width: 390, height: 844 });
  await pgm.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
  await pgm.waitForFunction(() => typeof window.OS !== 'undefined' && typeof window.go === 'function', { timeout: 180000 });
  await pgm.waitForTimeout(2600);
  await pgm.evaluate(SEED, { NM, DB });
  await pgm.waitForTimeout(1200);
  await pgm.evaluate(() => { try { hmStepsFresh(); HOME_V2.paint(); osGuideClose(); go('assistant'); } catch (e) {} });
  await pgm.waitForTimeout(3200);
  const M = await pgm.evaluate((s) => {
    const el = document.querySelector(s.panel);
    if (!el) return { panel: false };
    const over = [...el.querySelectorAll('*')].filter(x => x.offsetParent && x.getBoundingClientRect().right > 391).length;
    return { panel: true, over, w: Math.round(el.getBoundingClientRect().width),
      small: [...el.querySelectorAll('*')].filter(x => x.offsetParent && (x.innerText || '').trim() && parseFloat(getComputedStyle(x).fontSize) < 15).length };
  }, SEL);
  ok('8a 폰 390 에서도 판이 선다', M.panel);
  ok('8b 폰에서 오른쪽으로 넘치는 칸이 없다', M.panel && M.over === 0, M.over);
  ok('8c 폰에서도 15px 아래 글씨가 없다', M.panel && M.small === 0, M.small);

  /* [10] 🖥 오른쪽 고객 칸 <b>밑으로 들어가지 않는다</b>
     단추가 칸 밑에 깔리면 눌리지 않아 하루가 그 자리에서 멈춥니다 (6번 — 죽은 단추).
     ⚠ 너비를 못 박지 않습니다 — 본체가 칸을 세우며 적는 --cus-side-w 를 그대로 봅니다 (8번). */
  for (const W of [1280, 1440, 1600]) {
    await pg.setViewportSize({ width: W, height: 1100 });
    await pg.waitForTimeout(700);
    await pg.evaluate(() => { try { go('home'); } catch (e) {} });
    await pg.waitForTimeout(1600);
    await pg.evaluate(() => { try { go('assistant'); } catch (e) {} });
    await pg.waitForTimeout(2600);
    const O = await pg.evaluate((s) => {
      const side = document.getElementById('cusSide');
      if (!side) return { none: 1 };
      const sb = side.getBoundingClientRect();
      const box = document.querySelector(s.panel);
      if (!box) return { none: 2 };
      const over = [...box.querySelectorAll('button, h3, p')].filter(e => e.offsetParent && e.getBoundingClientRect().right > sb.left + 1).length;
      return { over, right: Math.round(box.getBoundingClientRect().right), sl: Math.round(sb.left) };
    }, SEL);
    if (O.none) { ok('10 (' + W + 'px) 고객 칸이 안 서서 건너뜀', true, 'none=' + O.none); continue; }
    ok('10 (' + W + 'px) 따라가기가 고객 칸 밑으로 안 들어간다', O.over === 0, '칸 밑에 깔린 것 ' + O.over + '개 (판 오른쪽 ' + O.right + ' · 칸 왼쪽 ' + O.sl + ')');
  }

  /* [9] ★ 폰에서 하다 PC 에서 열어도 <b>그 자리에서 이어진다</b>
     어디까지 했나(fw)는 600클럽 하루 줄(c6Ld · c6Sv)에 담깁니다. 그 열쇠는
     「apex_c6_day_<b>누구</b>_날짜」 라 밖에서 흉내 내면 <b>다른 줄</b>에 적힙니다 —
     한자리에서는 티가 안 나고, 다시 열었을 때 <b>처음으로 돌아갑니다</b>.
     그래서 화면을 <b>다시 띄워</b> 같은 카드에서 이어지는지 봅니다 (8번). */
  /* ⚠ 앞의 화면과 <b>칸을 나눕니다</b> — 같은 칸을 쓰면 이미 하루를 다 끝낸 줄을 물려받아
     「끝」 판이 서고, 이 자가 재려는 것을 못 잽니다 (8번). */
  const ctx2 = await b.newContext({ viewport: { width: 1440, height: 1100 }, deviceScaleFactor: 1 });
  await ctx2.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
  const pg2 = await ctx2.newPage();
  await pg2.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
  await pg2.waitForFunction(() => typeof window.OS !== 'undefined' && typeof window.go === 'function', { timeout: 180000 });
  await pg2.waitForTimeout(2600);
  await pg2.evaluate(SEED, { NM, DB });
  await pg2.waitForTimeout(1200);
  await pg2.evaluate(() => { (AR.db || []).forEach((r, i) => { r.client_id = 'c' + (i + 1); }); try { hmStepsFresh(); HOME_V2.paint(); osGuideClose(); } catch (e) {} });
  await pg2.waitForTimeout(1500);
  /* 첫 장을 하나 넘기고 — 어디까지 했나를 담는다 */
  await pg2.evaluate(() => { try { go('assistant'); } catch (e) {} });
  await pg2.waitForTimeout(3200);
  await pg2.evaluate(() => { const x = [...document.querySelectorAll('.bsf button')].filter(e => e.offsetParent && /첫 장부터|시작/.test(e.innerText)); if (x[0]) x[0].click(); });
  await pg2.waitForTimeout(1000);
  const at1 = await pg2.evaluate((s) => { const c = document.querySelector(s.card); return c ? (c.getAttribute('data-card') || '') : ''; }, SEL);
  await pg2.evaluate(({ s, br, nt }) => {
    const c = document.querySelector(s.card); if (!c) return;
    const y = [...c.querySelectorAll('button')].filter(e => e.offsetParent && !e.disabled && new RegExp(br).test(e.innerText) && !new RegExp(nt).test(e.innerText));
    if (y[0]) y[0].click();
  }, { s: SEL, br: BROW.source, nt: NOT.source });
  await pg2.waitForTimeout(1200);
  const at2 = await pg2.evaluate((s) => { const c = document.querySelector(s.card); return c ? (c.getAttribute('data-card') || '') : ''; }, SEL);
  /* 다시 띄웁니다 — 다른 기기에서 여는 것과 같은 자리입니다 */
  await pg2.reload({ waitUntil: 'domcontentloaded' });
  await pg2.waitForFunction(() => typeof window.OS !== 'undefined' && typeof window.go === 'function', { timeout: 180000 });
  await pg2.waitForTimeout(2600);
  await pg2.evaluate(SEED, { NM, DB });
  await pg2.waitForTimeout(1200);
  await pg2.evaluate(() => { (AR.db || []).forEach((r, i) => { r.client_id = 'c' + (i + 1); }); try { hmStepsFresh(); HOME_V2.paint(); osGuideClose(); go('assistant'); } catch (e) {} });
  await pg2.waitForTimeout(3400);
  const at3 = await pg2.evaluate((s) => {
    const c = document.querySelector(s.card);
    return { id: c ? (c.getAttribute('data-card') || '') : '', start: !![...document.querySelectorAll('.bsf button')].filter(e => e.offsetParent && /첫 장부터|시작/.test(e.innerText)).length };
  }, SEL);
  ok('9a 한 장 넘기면 다음 장으로 간다', at1 && at2 && at1 !== at2, at1 + ' → ' + at2);
  ok('9b 다시 열어도 <b>처음으로 안 돌아간다</b> (하루 줄이 같은 열쇠에 담긴다)',
     !at3.start && at3.id === at2, '다시 연 뒤 ' + (at3.start ? '「첫 장부터」 가 다시 섰습니다' : at3.id) + ' / 바라던 ' + at2);

  await b.close(); srv.close();

  const bad = out.filter(x => !x.pass);
  out.forEach(x => console.log((x.pass ? '  ✓ ' : '  ✗ ') + x.n + (x.pass ? '' : ' ← ' + x.info)));
  console.log(bad.length ? '\ncheck-bsapp: ' + bad.length + '개 틀림' : '\ncheck-bsapp: ' + out.length + '개 다 맞음');
  process.exit(bad.length ? 1 : 0);
})().catch(e => { console.error('check-bsapp: 자가 돌다 터졌습니다 — ' + e.message); process.exit(1); });
