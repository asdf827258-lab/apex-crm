/* 📄 빠진 보장 + 부족한 곳을 채우면 — 한장 보험료 비교 자료 (판 X844)
   사장님 말씀 2026-12-12 —
     「해지해서 빠진담보+부족한 부분들을 채웠을때 한장 보험료비교자료로 만들어서 바로 정리해줘」

   [1] 들어가는 길 — 결과 칸 ✂️ 상자의 「📄 …한장 보험료 비교 자료」 · 따라가기 ⑤ 에도 같은 단추
   [2] 채울 표 — 빠진 것 = 지금 − 바꾼 뒤(해지 · 배서한 담보) · 더 부족한 것 = 빠진 것을 채워도 필요한 만큼(fitCalc)에
       못 미치는 만큼(100만원 올림) · 채울 금액 = 둘의 합 — 화면에 찍힌 숫자가 셈과 같다
   [3] 필요한 만큼을 모르면 「더 부족한 것」 은 「모름」 — 숫자를 만들지 않고 빠진 것만 채운다 (1번)
   [4] ⚡ 한 번에 — 채울 표 그대로(needs) 한장비교에 · 전체 + 묶음별을 같은 한 창에 · 이름은 안 보낸다(3번) ·
       받으면 「채우면」 = 바꾸면 + 최저 · 묶음별 금액이 표에 선다
   [5] 나이 · 성별이 없으면 창을 열지 않는다
   [6] 표가 바뀌면 예전 금액을 「채우면」 에 쓰지 않는다
   [7] 고객용 — 한장비교 금액 · 설계사 메모가 통째로 빠진다 · 고객께 할 말엔 한장비교 금액이 없다
       ★ 판 X846 「고객용 화면도 시그널플래너처럼 더 직관적으로」 — 점수 원 셋 · 묶음 카드 판정(지금 → 바꾸면 → 채우면)이 셈과 같다 · 채우면 막대 · 쉬운 말
   [8] 한장비교에 없는 것(장해 부족 · 빠지는 수술 · 일당 …)은 금액 없이 「따로 설계」
   [9] 인쇄 — 종이만 나오고 단추 줄은 안 나온다
   [10] 새로고침 뒤에도 받은 금액이 그대로
   [11] 화살표 글자를 안 쓴다(아이콘이 글자를 바꿔 비게 만든다) · 폰 390 에서 옆으로 안 넘친다
   ⚠ 바깥은 막습니다 — 한장비교 창은 열지 않고 window.open 을 붙잡아 주소만 봅니다 (7번).
   ⚠ 되돌림 — 각 줄은 그 고침을 일부러 되돌려 울리는 것을 손으로 확인했습니다 (8번).                */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const MT = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webmanifest': 'application/json' };
const srv = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (p.indexOf(ROOT) !== 0) { s.writeHead(403); s.end(''); return; }
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; } s.writeHead(200, { 'Content-Type': MT[path.extname(p)] || 'application/octet-stream' }); s.end(d); });
});
let bad = 0;
const is = (c, t) => { console.log((c ? '  ✓ ' : '  ✗ ') + t); if (!c) bad++; };
const head = (t) => console.log('\n' + t);

/* 셈을 따로 — 화면이 아니라 calc() · fitCalc() 에서 바로 (점검이 앱 함수를 그대로 믿지 않게) */
const WANT = () => {
  const C = calc(), F = fitCalc(), X = bctAll(), d = {};
  Object.keys(X.keys).forEach(k => { const v = Math.max(0, (C.b[k] || 0) - (C.a[k] || 0)); if (v > 0) d[k] = v; });
  const out = {};
  BCT_NEED.forEach(n => { let m = 0, mk = ''; n.ks.forEach(k => { if ((d[k] || 0) > m) { m = d[k]; mk = k; } }); out[n.key] = { lost: m, mk, extra: 0, ex: null }; });
  const MAP = { cancer: 'cancer_diag', brain: 'brain', heart: 'heart', care: 'care' };
  F.rows.forEach(r => {
    let re = 0; BCT_NEED.forEach(n => { const g = out[n.key]; if (g.lost > 0 && r.keys.indexOf(g.mk) >= 0) re += g.lost; });
    const gk = MAP[r.k]; if (!gk) return;
    const ex = r.gapA === null ? null : Math.max(0, r.gapA - re);
    out[gk].ex = ex; out[gk].extra = ex === null ? 0 : (ex > 0 ? Math.ceil(ex / 100) * 100 : 0);
  });
  Object.keys(out).forEach(k => { out[k].fill = out[k].lost + out[k].extra; });
  return out;
};
/* 표에서 읽기 — 눈에 보이는 칸 */
const ROWS = () => [].slice.call(document.querySelectorAll('#bflSheet .bfl-t tbody tr')).map(tr => ({
  g: tr.getAttribute('data-g'), x: tr.children[2].textContent.trim(), gap: tr.children[3].textContent.trim(), f: tr.children[4].textContent.trim(), oc: tr.children[5].textContent.trim() }));

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const PORT = srv.address().port, BASE = 'http://127.0.0.1:' + PORT;
  const br = await chromium.launch({ args: ['--no-sandbox'] });
  const ctx = await br.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.route('**://**', r => r.request().url().indexOf(BASE) === 0 ? r.continue() : r.abort());
  const errs = [];
  const pg = await ctx.newPage();
  pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  pg.on('dialog', d => d.accept());
  await pg.goto(BASE + '/app/ba.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForFunction(() => typeof doSample === 'function' && typeof bctAll === 'function', null, { timeout: 60000 });
  const SETUP = () => {
    localStorage.clear(); window.confirm = () => true; doSample(); S.who.name = '홍길동';
    S.who.age = '45'; S.who.sex = '남'; S.who.incMan = '450'; S.who.expMan = '280';
    S.before.forEach(p => { p.act = 'keep'; }); S.before[1].act = 'cancel'; save(); render();
    window.__open = []; const fake = { closed: false, location: { set href(v) { window.__open.push(v); } } };
    window.open = (u) => { window.__open.push(u); return fake; };
  };
  await pg.evaluate(SETUP);
  if (await pg.evaluate(() => typeof bflOpen !== 'function')) { is(false, '📄 채우면 자료(bflOpen)가 없습니다 — 판 X844 가 빠졌습니다'); await br.close(); srv.close(); process.exit(1); }

  head('[1] 들어가는 길 — ✂️ 상자 · 따라가기 ⑤');
  const r1 = await pg.evaluate(() => {
    const b = [].slice.call(document.querySelectorAll('.bct-box button')).filter(x => /부족한 곳 채우면/.test(x.textContent))[0];
    if (b) b.click();
    const box = document.getElementById('bfl');
    const r = { has: !!b, t: b ? b.textContent : '', vis: box ? getComputedStyle(box).display : '', sheet: !!document.getElementById('bflSheet'),
      head: (document.querySelector('#bflSheet .bfl-hd') || {}).textContent || '' };
    bflClose();
    S.bctFlow = { ok: bctNeeds(bctLostOf('pick')).sig }; save();
    const sg = bctNeeds(bctLostOf('pick')).sig, R = bctRes(); R.pick = { at: Date.now(), sig: sg, ask: { sig: sg, at: Date.now() }, A: { best: { co: '견본', t: 30000 } } }; bctResSave(R);
    bctSumOpen();
    r.flow = [].slice.call(document.querySelectorAll('#bctFlow button')).some(x => /부족한 곳 채우면/.test(x.textContent) && /bflOpen/.test(x.getAttribute('onclick') || ''));
    bctSumClose(); localStorage.removeItem(BCT_LS); S.bctFlow = {}; save();
    return r;
  });
  is(r1.has, '★ ✂️ 상자에 「📄 빠진 것 + 부족한 곳 채우면 — 한장 보험료 비교 자료」 (' + r1.t.slice(0, 30) + ')');
  is(r1.vis === 'flex' && r1.sheet && /한장 보험료 비교/.test(r1.head), '누르면 한 장이 뜬다 — ' + r1.vis);
  is(r1.flow, '따라가기 ⑤(고객께 말씀드리기)에도 같은 단추');

  head('[2] 채울 표 — 빠진 것 + 더 부족한 것 = 채울 금액 (셈과 화면이 같다)');
  const r2 = await pg.evaluate((src) => {
    const W = new Function('return (' + src[0] + ')()')(), rows = new Function('return (' + src[1] + ')()');
    bflOpen(); const R = rows(); bflClose();
    return { W, R, man: Object.keys(W).reduce((o, k) => { o[k] = { lost: man(W[k].lost), extra: man(W[k].extra), fill: man(W[k].fill) }; return o; }, {}) };
  }, [WANT.toString(), ROWS.toString()]);
  const wantKeys = Object.keys(r2.W).filter(k => r2.W[k].fill > 0);
  is(wantKeys.length >= 2 && r2.W.care && r2.W.care.extra > 0 && wantKeys.some(k => r2.W[k].lost > 0), '견본에 빠진 것도 · 더 부족한 것(간병)도 있다 — ' + wantKeys.join(','));
  is(wantKeys.every(k => r2.R.some(x => x.g === k)), '★ 채울 묶음이 표에 다 선다 — ' + r2.R.map(x => x.g).join(','));
  const mis = r2.R.filter(x => r2.W[x.g] && r2.W[x.g].fill > 0).filter(x => x.f.indexOf(r2.man[x.g].fill) < 0 || (r2.W[x.g].lost ? x.x.indexOf(r2.man[x.g].lost) < 0 : !/—/.test(x.x)) || (r2.W[x.g].extra ? x.gap.indexOf(r2.man[x.g].extra) < 0 : !/—/.test(x.gap)));
  is(!mis.length, '★ 빠진 것 · 더 부족한 것 · 채울 금액이 셈과 같다' + (mis.length ? ' — 어긋남 ' + JSON.stringify(mis[0]) + ' 셈 ' + JSON.stringify(r2.man[mis[0].g]) : ''));
  const cr = r2.W.care;
  is(cr.extra % 100 === 0 && cr.extra >= cr.ex && cr.extra - cr.ex < 100, '더 부족한 것은 100만원 단위 올림 — ' + cr.ex + ' → ' + cr.extra);

  head('[3] 필요한 만큼을 모르면 — 「모름」 · 빠진 것만 채운다');
  const r3 = await pg.evaluate((src) => {
    const rows = new Function('return (' + src + ')()');
    const keep = JSON.stringify(S.scen); Object.keys(S.scen).forEach(k => { S.scen[k].cost = ''; }); save();
    bflOpen(); const R = rows(), P = bflPlan(); bflClose();
    S.scen = JSON.parse(keep); save(); render();
    return { R, extra: P.list.map(g => g.extra), fills: P.list.map(g => [g.d.key, g.fill, g.lost]) };
  }, ROWS.toString());
  const care3 = r3.R.filter(x => x.g === 'care')[0];
  is(!!care3 && /모름/.test(care3.gap) && /—/.test(care3.f), '★ 간병 기준이 비면 「더 부족한 것」 은 「모름」 · 채울 금액 없음 — ' + JSON.stringify(care3));
  is(r3.extra.every(v => v === 0) && r3.fills.every(f => f[1] === f[2]), '모를 때는 빠진 것만 채운다 — 숫자를 만들지 않는다 (1번)');

  head('[4] ⚡ 한 번에 — 채울 표 그대로 · 전체 + 묶음별 · 받으면 「채우면」');
  /* 뇌혈관 기준을 올려 「빠진 것 + 더 부족한 것」 이 한 줄에 같이 있게 — 보내는 금액이 둘의 합인지 잰다 */
  const want4 = await pg.evaluate((src) => { S.scen.brain.cost = String(+S.scen.brain.cost + 9000); /* 판 X861 — 견본 새 계약에 순환계 담보가 늘어 +3000 으로는 모자람이 안 생깁니다 */ save(); render();
    const W = new Function('return (' + src + ')()')();
    return { sig: BCT_NEED.filter(n => W[n.key].fill > 0).map(n => n.key + ':' + W[n.key].fill).join(','), brain: W.brain }; }, WANT.toString());
  is(want4.brain.lost > 0 && want4.brain.extra > 0, '뇌혈관 줄에 빠진 것 ' + want4.brain.lost + ' + 더 부족한 것 ' + want4.brain.extra + ' 이 같이 있다');
  const r4 = await pg.evaluate(async () => {
    bflOpen(); const P = bflPlan(); window.__open.length = 0;
    const btn = document.querySelector('.bfl-bar .bfl-go'); if (btn) btn.click();
    const first = window.__open[0] || '';
    const ids = [], amt = {};
    for (let i = 0; i < 10 && BCT.cur; i++) {
      const rid = BCT.cur; ids.push(rid); const t = rid.indexOf('|fill|') > 0 ? 61200 : 10000 + i * 1111;
      if (rid.indexOf('|fill|') < 0) amt[rid.split('|')[1]] = t;
      window.dispatchEvent(new MessageEvent('message', { origin: BCT_OC_ORIGIN, data: { type: 'apexOcResult', rid, n: 9, A: { best: { co: '견본손보', t } } } }));
      await new Promise(r => setTimeout(r, 500));
    }
    const card = document.querySelector('#bflSheet .bfl-c.fil'), Pm = premCalc();
    return { btn: !!btn, first: decodeURIComponent(first), sig: P.nd.sig, n: P.nd.n, ids, amt, fil: card ? card.textContent : '', want: fee(Pm.monA + 61200 / 10000),
      say: (document.querySelector('#bflSheet .bfl-say') || {}).textContent || '', rows: [].slice.call(document.querySelectorAll('#bflSheet .bfl-t tbody tr')).map(tr => [tr.getAttribute('data-g'), tr.children[5].textContent]),
      bar: (document.querySelector('.bfl-bar .bfl-go') || {}).textContent || '' };
  });
  is(r4.btn && r4.first.indexOf('needs=' + want4.sig + '&') >= 0, '★ 한장비교에 보낸 담보 = 채울 표(빠진 것 + 더 부족한 것) 그대로 — ' + want4.sig);
  is(!/홍길동/.test(r4.first) && /age=45/.test(r4.first) && /sex=M/.test(r4.first), '이름은 안 보내고 나이 · 성별만 (3번)');
  is(r4.ids.length === 1 + (r4.n > 1 ? r4.n : 0) && /\|fill\|/.test(r4.ids[0]) && r4.ids.slice(1).every(x => /\|fg:/.test(x)), '★ 전체 한 번 + 묶음마다 하나씩 차례로 — ' + r4.ids.length + '번');
  is(r4.fil.indexOf(r4.want) >= 0, '★ 「채우면」 = 바꾸면 + 한장비교 최저 — ' + r4.want + ' / ' + r4.fil.replace(/\s+/g, ' ').slice(0, 60));
  is(r4.rows.filter(x => r4.amt['fg:' + x[0]]).every(x => x[1].indexOf(r4.amt['fg:' + x[0]].toLocaleString() + '원') >= 0) && Object.keys(r4.amt).length === r4.n, '묶음마다 받은 금액이 그 줄에 선다');
  is(/한 번에 받아오기/.test(r4.bar), '다 받으면 단추가 「받는 중」 에 머물지 않는다 — ' + r4.bar);

  head('[5] 나이 · 성별이 없으면 창을 열지 않는다');
  const r5 = await pg.evaluate(() => { const a = S.who.age; S.who.age = ''; save(); window.__open.length = 0; const r = bflOcAll(); bflPaint();
    const w = (document.querySelector('.bfl-bar .bfl-w') || {}).textContent || ''; S.who.age = a; save(); bflPaint(); return { r, n: window.__open.length, w }; });
  is(r5.r === null && r5.n === 0 && /나이 · 성별/.test(r5.w), '★ 나이가 비면 창 0번 · 「나이 · 성별을 적어야」 — ' + r5.n);

  head('[6] 표가 바뀌면 예전 금액을 「채우면」 에 쓰지 않는다');
  const r6 = await pg.evaluate(() => { const keep = S.scen.care.cost; S.scen.care.cost = String(+keep + 1000); save(); render(); bflPaint();
    const card = (document.querySelector('#bflSheet .bfl-c.fil') || {}).textContent || '', old = !!document.querySelector('#bflSheet .bfl-old');
    S.scen.care.cost = keep; save(); render(); bflPaint(); return { card, old, back: (document.querySelector('#bflSheet .bfl-c.fil') || {}).textContent || '' }; });
  is(/받아 오면/.test(r6.card) && r6.old, '★ 간병 기준이 바뀌어 표가 바뀌면 「채우면」 금액을 비우고 ⚠ 다시 받기 — ' + r6.card.replace(/\s+/g, ' ').slice(0, 50));
  is(/원/.test(r6.back) && !/받아 오면/.test(r6.back), '되돌리면 그 금액이 다시 선다');

  head('[7] 고객용 — 한장비교 금액 · 설계사 메모가 빠진다');
  const r7 = await pg.evaluate(() => {
    const talk = (document.querySelector('#bflSheet .bfl-talk') || {}).textContent || '';
    const ocAmts = [].slice.call(document.querySelectorAll('#bflSheet .bfl-t tbody tr')).map(tr => (tr.children[5].textContent.match(/[\d,]+원/) || [''])[0]).filter(Boolean);
    bflCust();
    const sh = document.getElementById('bflSheet'), vis = el => !!el && el.getClientRects().length > 0;
    const txt = sh.innerText;
    /* 판정은 점검이 따로 — 필요한 만큼에 견주어 ○(넘음) · △(조금이라도 있음) · ✕(없음) · 필요액을 모르면 있음 · 없음 */
    const st = (v, fit) => fit > 0 ? (v >= fit ? 'o' : (v > 0 ? 'h' : 'x')) : (v > 0 ? 'y' : 'x');
    const P = bflPlan(), F = fitCalc();
    const want = P.list.filter(g => g.row).map(g => { const r = g.row, fl = r.aft + (g.refill || 0) + g.extra;
      return { k: g.d.key, b: st(r.now, r.fit), a: st(r.aft, r.fit), f: st(fl, r.fit), fill: g.fill ? man(g.fill) : '', fl: man(fl), keepNote: g.lost > 0 && r.fit > 0 && r.aft >= r.fit }; });
    const cards = want.map(w => { const c = sh.querySelector('.bfc-g[data-g="' + w.k + '"]'); if (!c || !vis(c)) return { k: w.k, miss: true };
      const sy = [].slice.call(c.querySelectorAll('.bfc-st i')).map(i => (i.className.match(/s-(\w)/) || [])[1]).join('');
      const bars = [].slice.call(c.querySelectorAll('.bfc-b')).filter(vis).map(b => b.lastElementChild.textContent.trim());
      return { k: w.k, ok: sy === w.b + w.a + w.f, sy, want: w.b + w.a + w.f, bar: bars[2] === w.fl, fill: !w.fill || c.querySelector('.nt').textContent.indexOf(w.fill) >= 0 || w.keepNote,
        keep: !w.keepNote || /함께 정해요/.test(c.textContent) }; });
    const rings = [].slice.call(sh.querySelectorAll('.bfc-3 .bsg-ring')).filter(vis).map(e => parseInt(e.textContent, 10));
    const r = { talkAmt: ocAmts.concat(['61,200원']).filter(a => talk.indexOf(a) >= 0), talkQ: (talk.match(/\?/g) || []).length, talkS: /심사 결과/.test(talk),
      oc: sh.querySelectorAll('.bfl-oc,.bfl-me,.bfl-talk,.bfl-t').length,
      leak: ocAmts.concat(['61,200원', '견본손보', '고객께 이렇게', '설계사용', '설계사 메모', '여쭤보기']).filter(a => txt.indexOf(a) >= 0),
      cards, rings, wantRing: [F.score, F.scoreA, P.scoreF], mon: txt.indexOf(fee(P.P.monB)) >= 0 && txt.indexOf(fee(P.P.monA)) >= 0, sim: /심사 결과에 따릅니다/.test(txt),
      glyph: /[○△✕→⇒➔➜]/.test(sh.innerHTML) };
    bflCust(); return r;
  });
  is(!r7.talkAmt.length && r7.talkQ >= 2 && r7.talkS, '★ 고객께 할 말엔 한장비교 금액 없음 · 물음 ' + r7.talkQ + '개 · 「심사 결과」');
  is(r7.oc === 0 && !r7.leak.length, '★ 고객용 — 한장비교 금액 · 회사 · 설계사 메모를 아예 그리지 않는다' + (r7.leak.length ? ' — 샌 것 ' + r7.leak.join(',') : '') + (r7.oc ? ' · 설계사용 칸 ' + r7.oc : ''));
  is(r7.rings.join() === r7.wantRing.join() && r7.mon, '★ 고객용 — 점수 원 셋(지금 · 바꾸면 · 채우면) ' + r7.rings.join(' · ') + ' = 셈 ' + r7.wantRing.join(' · ') + ' · 지금 · 바꾸면 보험료');
  is(r7.cards.length && r7.cards.every(c => !c.miss && c.ok), '★ 고객용 — 묶음 카드마다 판정이 지금 → 바꾸면 → 채우면 으로 셈과 같다 — ' + r7.cards.map(c => c.k + ' ' + (c.miss ? '없음' : c.sy + (c.ok ? '' : '≠' + c.want))).join(' · '));
  is(r7.cards.every(c => c.bar && c.fill && c.keep), '고객용 — 「채우면」 막대 = 바꾸면 + 채울 금액 · 쉬운 말에 채울 금액 · 바꿔도 넘는 묶음은 「함께 정해요」');
  is(r7.sim && !r7.glyph, '고객용 — 「심사 결과에 따릅니다」 · 기호 · 화살표는 글자가 아니라 그림');

  head('[8] 한장비교에 없는 것 — 금액 없이 「따로 설계」');
  const r8 = await pg.evaluate(() => { const P = bflPlan(), u = [].slice.call(document.querySelectorAll('#bflSheet .bfl-h')).filter(h => /한장비교에 없는 것/.test(h.textContent))[0];
    const ul = u ? u.nextElementSibling : null; return { has: !!ul, t: ul ? ul.textContent : '', other: P.other.map(k => bctNm(k)), disab: P.outRows.filter(o => o.r.k === 'disab').map(o => man(o.ex))[0] }; });
  is(r8.has && r8.other.length && r8.other.every(n => r8.t.indexOf(n) >= 0), '★ 한장비교에 없는 빠지는 담보(' + r8.other.join(' · ') + ')를 적는다');
  is(!!r8.disab && r8.t.indexOf(r8.disab) >= 0 && !/[\d,]+원\s*\(/.test(r8.t), '후유장해 부족 ' + r8.disab + ' — 보험료는 만들지 않는다');

  head('[9] 인쇄 — 종이만');
  await pg.emulateMedia({ media: 'print' });
  const r9 = await pg.evaluate(() => { const vis = el => !!el && getComputedStyle(el).display !== 'none' && el.getClientRects().length > 0;
    const others = [].slice.call(document.body.children).filter(el => el.id !== 'bfl' && el.tagName !== 'SCRIPT' && el.tagName !== 'STYLE').filter(vis).length;
    return { sheet: vis(document.getElementById('bflSheet')), bar: vis(document.querySelector('.bfl-bar')), others }; });
  await pg.emulateMedia({ media: 'screen' });
  is(r9.sheet && !r9.bar && r9.others === 0, '★ 인쇄엔 종이만 — 단추 줄 · 뒤 화면 안 나옴 (다른 것 ' + r9.others + ')');

  head('[10] 새로고침 뒤에도 받은 금액이 그대로');
  await pg.reload({ waitUntil: 'domcontentloaded' });
  await pg.waitForFunction(() => typeof bflOpen === 'function' && typeof S === 'object', null, { timeout: 60000 });
  await pg.waitForTimeout(600);
  const r10 = await pg.evaluate(() => { bflOpen(); return (document.querySelector('#bflSheet .bfl-c.fil') || {}).textContent || ''; });
  is(/[\d,]+원/.test(r10) && !/받아 오면/.test(r10), '★ 새로고침 뒤 「채우면」 금액이 그대로 — ' + r10.replace(/\s+/g, ' ').slice(0, 50));

  head('[11] 화살표 글자 없음 · 폰 390');
  const r11 = await pg.evaluate(() => { const h = document.getElementById('bflSheet').innerHTML; return { ar: /[→⇒➔➜]/.test(h), ic: document.querySelectorAll('#bflSheet img').length, css: document.querySelectorAll('#bflSheet .bfl-ar').length }; });
  is(!r11.ar && r11.ic === 0 && r11.css >= 2, '★ 화살표는 CSS 로 그린다 — 글자 · 아이콘 그림 없음 (그린 것 ' + r11.css + ')');
  await pg.setViewportSize({ width: 390, height: 844 });
  await pg.waitForTimeout(300);
  const r12 = await pg.evaluate(() => { const sh = document.getElementById('bflSheet'), w = sh.getBoundingClientRect().width;
    const over = [].slice.call(sh.querySelectorAll('*')).filter(el => el.getBoundingClientRect().right > sh.getBoundingClientRect().right + 1 && el.getClientRects().length).length;
    const cells = [].slice.call(sh.querySelectorAll('.bfl-t tbody tr')).map(tr => [].slice.call(tr.children).filter(td => td.getClientRects().length).map(td => td.getBoundingClientRect()));
    let lap = 0; cells.forEach(rs => { for (let i = 0; i < rs.length; i++) for (let j = i + 1; j < rs.length; j++) { const a = rs[i], b = rs[j]; if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) lap++; } });
    const spill = [].slice.call(sh.querySelectorAll('.bfl-t td')).filter(td => td.getClientRects().length && td.scrollWidth > td.clientWidth + 1).length;
    return { w, over, lap, spill, cols: getComputedStyle(sh.querySelector('.bfl-3')).gridTemplateColumns.split(' ').length };
  });
  is(r12.over === 0 && r12.lap === 0 && r12.spill === 0 && r12.cols === 1, '폰 390 — 넘침 ' + r12.over + ' · 칸 겹침 ' + r12.lap + ' · 칸 밖으로 샌 글자 ' + r12.spill + ' · 세 칸은 한 줄로 쌓임');

  const r13 = await pg.evaluate(() => { bflCust(); const sh = document.getElementById('bflSheet'), R = sh.getBoundingClientRect();
    const vis = el => el.getClientRects().length > 0;
    const over = [].slice.call(sh.querySelectorAll('*')).filter(el => vis(el) && el.getBoundingClientRect().right > R.right + 1).length;
    /* 원은 제 칸 안 · 이름(지금 · 바꾸면 · 채우면) 아래 · 보험료 위에 — 전·후 판의 폰 규칙(구석에 작게)에 끌려가지 않는다 */
    const rings = [].slice.call(sh.querySelectorAll('.bfc-3 .bfc-s')).filter(s => { const g = s.querySelector('.bsg-ring'), t = s.querySelector('.t'), m = s.querySelector('.m');
      if (!g || !vis(g)) return false; const a = g.getBoundingClientRect(), b = t.getBoundingClientRect(), c = m.getBoundingClientRect(), S = s.getBoundingClientRect();
      return a.width >= 50 && a.top >= b.bottom - 1 && a.bottom <= c.top + 1 && a.left >= S.left - 1 && a.right <= S.right + 1; }).length;
    const st = [].slice.call(sh.querySelectorAll('.bfc-st')).filter(el => vis(el) && el.scrollWidth > el.clientWidth + 1).length;
    bflCust(); return { over, rings, st }; });
  is(r13.over === 0 && r13.rings === 3 && r13.st === 0, '폰 390 고객용 — 넘침 ' + r13.over + ' · 점수 원 ' + r13.rings + '/3 이 제 크기로 선다 · 판정 칸 밖으로 샌 글자 ' + r13.st);

  head('[12] 오류');
  is(!errs.length, '페이지 오류 없음' + (errs.length ? ' — ' + errs[0] : ''));

  await br.close(); srv.close();
  console.log('\n' + (bad ? '✗ ' + bad + '가지가 어긋났습니다' : '✓ 📄 빠진 것 + 부족한 곳 채우면 — 셈 · 한장비교 · 고객용 · 인쇄 · 새로고침이 다 섭니다'));
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
