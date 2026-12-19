/* 🏛 <b>상담자료 표지가 띠에 안 가리고 한 장으로 서나</b> — 판 X1044

   사장님 말씀 (2026-12-18) — 「표지 봐봐」.

   ── 무엇이 문제였나 ────────────────────────────────────────────────
   보장분석 상담자료(메인 상담자료.html) 표지를 재어 보니 —
     · 「APEX 사업단」 머리글이 위 띠(상담/결과 보고서) 밑에 깔렸고
     · 배지 넷이 아래 점 띠(nav) 밑에 깔렸고
     · 이름 단추와 API 단추가 서로 겹쳤고
     · 내 소개(STARRING)를 넣으면 왼쪽 반이 텅 빈 검은 장이 되었고
     · 폰에서는 📎 띠가 점 띠를 덮었습니다.
   가족 설계 상담 표지는 사진이 없으면 <b>깨진 그림</b>과 「담당 컨설턴트 사진」
   글자가 찍혔습니다 — <code>.pbr .ph img{display:block}</code> 이
   <code>hidden</code> 을 이겼습니다.

   ── 어떻게 고쳤나 ──────────────────────────────────────────────────
   표지 칸(.s1pb)을 <b>붙박이 띠 사이</b>에 둡니다. 위아래 자리는 숫자로 박지
   않고 s1Fit() 이 띠를 <b>재어서</b> 줍니다 — 띠가 바뀌어도 따라옵니다.
   내 소개(STARRING)는 오른쪽 칸(#s1Me)으로 옮겨 앉힙니다.

   ── 여기서 재는 것 (이름이 아니라 <b>눈에 보이는 결과</b>로 — 8번) ──────
     [1] ★★ 표지 칸이 어떤 붙박이 띠와도 <b>안 겹치나</b> (넓은 화면 · 폰 · 소개 셋)
     [2] ★  붙박이 띠끼리도 안 겹치나 (이름 단추 · API · 📎 띠 · 점 띠)
     [3] ★  내 소개를 넣으면 <b>표지 칸 안에</b> 서나 (따로 빈 장이 안 되나)
     [4] ★  인쇄에서 표지가 키를 갖나 (떠 있으면 0 이 되어 다음 장과 겹칩니다)
     [5] ★  가족 설계 표지 — 사진이 없을 때 깨진 그림이 안 보이나
     [7] ★  (판 X1060) 「내 소개」 의 약력이 표지에 선다 — 한 줄에 하나 · 표지 칸 안 · 폰은 두 줄 · 날글은 글자 그대로
*/
'use strict';
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');

const ROOT = path.join(__dirname, '..');
const MAIN = '/app/상담자료/' + encodeURIComponent('메인 상담자료.html');
const FAM = '/app/상담자료/' + encodeURIComponent('가족설계_상담자료.html');
/* 붙박이 띠 — 걸개는 여기 한 곳 (8번) */
const CHROME = ['#nameBtn', '#apiBtn', '#sectionTabs', '#hamBtn', '#nav', '#apexDeckBar', '#famDock', '#hint'];

const MT = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.woff2': 'font/woff2' };

let fails = 0;
const head = t => console.log('\n' + t);
const is = (ok, msg) => { console.log((ok ? '  ✓ ' : '  ✗ ') + msg); if (!ok) fails++; };

const PH = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><rect width="400" height="500" fill="#8a9bb0"/></svg>');
const intro = photo => ({ photo, name: '홍길동', nameEn: 'HONG GIL DONG', title: '보장분석 전문가', org: '견본지점',
  issue: 'No.01', motto: '한 사람에게 꼭 맞는 보장을 설계합니다.', license: '생명·손해', career: '상담 7년', onair: '',
  tags: '보장분석', team: 'TEAM SAMPLE',
  /* 판 X1060 — 약력 (한 줄에 하나 · 쉼표는 안 자른다 · 날글은 글자 그대로) */
  bio: 'MDRT 3년 연속\nAFPK, CFP 보유\n보험 상담 12년\n<i>손해사정사</i>와 함께하는 보상 지원' });

const srv = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (!p.startsWith(ROOT)) { s.writeHead(403); s.end(); return; }
  fs.readFile(p, (e, d) => {
    if (e) { s.writeHead(404); s.end(''); return; }
    s.writeHead(200, { 'Content-Type': MT[path.extname(p).toLowerCase()] || 'application/octet-stream' }); s.end(d);
  });
});

srv.listen(0, async () => {
  const PORT = srv.address().port, BASE = 'http://127.0.0.1:' + PORT;
  const b = await chromium.launch();
  const open = async (url, w, h) => {
    const ctx = await b.newContext({ viewport: { width: w, height: h } });
    await ctx.route('**://**', rt => rt.request().url().startsWith(BASE) ? rt.continue() : rt.abort());
    const p = await ctx.newPage();
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(BASE + url, { waitUntil: 'load' });
    await p.waitForTimeout(1500);
    return { ctx, p, errs };
  };

  const measure = p => p.evaluate(CHROME => {
    const vis = el => { if (!el) return false; const s = getComputedStyle(el); const r = el.getBoundingClientRect();
      return s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > 0.05 && r.width > 0 && r.height > 0; };
    const box = el => { const r = el.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; };
    /* 4px 까지는 겹침으로 안 봅니다 — 점 띠 바깥 여백이 아래 띠에 2px 걸쳐 있는데 글자는 안 닿습니다 (8번 · 헛것) */
    const hit = (a, c) => a.l < c.r - 4 && c.l < a.r - 4 && a.t < c.b - 4 && c.t < a.b - 4;
    const pb = document.querySelector('#s1 .s1pb');
    const out = { pb: !!(pb && vis(pb)), covers: [], self: [], star: null, me: 0 };
    if (!out.pb) return out;
    const P = box(pb);
    const ch = CHROME.map(s => [s, document.querySelector(s)]).filter(([, e]) => vis(e)).map(([s, e]) => [s, box(e)]);
    ch.forEach(([s, c]) => { if (hit(P, c)) out.covers.push(s); });
    for (let i = 0; i < ch.length; i++) for (let j = i + 1; j < ch.length; j++)
      if (hit(ch[i][1], ch[j][1])) out.self.push(ch[i][0] + '·' + ch[j][0]);
    const st = document.querySelector('#s1 .apex-star-wrap');
    if (st && vis(st)) out.star = !!pb.contains(st);
    const me = document.getElementById('s1Me'); out.me = me && vis(me) ? Math.round(me.getBoundingClientRect().height) : 0;
    const li = [...document.querySelectorAll('#s1 .as-bio li')].filter(vis);
    out.bio = { n: li.length, txt: li.map(e => e.textContent), tag: !!document.querySelector('#s1 .as-bio li i'),
      out: li.filter(e => { const r = e.getBoundingClientRect(); return r.bottom > P.b + 4 || r.top < P.t - 4; }).length };
    return out;
  }, CHROME);

  const CASES = [
    ['넓은 화면 · 소개 없음', 1366, 768, null], ['폰 · 소개 없음', 390, 844, null],
    ['넓은 화면 · 소개(사진 없음)', 1366, 768, ''], ['폰 · 소개(사진 없음)', 390, 844, ''],
    ['넓은 화면 · 소개(사진)', 1366, 768, PH], ['좁은 노트북 · 소개 없음', 1024, 640, null]
  ];
  const R = [];
  for (const [name, w, h, photo] of CASES) {
    const { ctx, p, errs } = await open(MAIN, w, h);
    if (photo !== null) {
      await p.evaluate(d => window.postMessage({ t: 'apex:intro', data: d }, location.origin), intro(photo));
      await p.waitForTimeout(1200);
    }
    R.push([name, photo, await measure(p), errs]);
    await ctx.close();
  }

  head('[1] ★★ 표지 칸이 붙박이 띠와 <b>안 겹치나</b>');
  R.forEach(([n, , m]) => is(m.pb && !m.covers.length, n + ' — ' + (m.pb ? (m.covers.length ? '띠 밑에 깔림: ' + m.covers.join(' ') : '띠 사이에 섬') : '표지 칸(.s1pb)이 안 보임')));

  head('[2] ★  붙박이 띠끼리도 안 겹치나');
  R.forEach(([n, , m]) => is(!m.self.length, n + (m.self.length ? ' — 겹침: ' + m.self.join(' ') : '')));

  head('[3] ★  내 소개가 <b>표지 칸 안에</b> 서나 · 오른쪽 칸이 비지 않나');
  R.filter(([, ph]) => ph !== null).forEach(([n, , m]) => is(m.star === true, n + ' — ' + (m.star === null ? '소개가 안 보임' : m.star ? '표지 안' : '표지 밖에 따로 섬')));
  R.filter(([, ph]) => ph === null).forEach(([n, , m]) => is(m.me > 80, n + ' — 오른쪽 칸 ' + m.me + 'px'));

  head('[4] ★  인쇄에서 표지가 키를 갖나');
  {
    const { ctx, p } = await open(MAIN, 1366, 768);
    await p.emulateMedia({ media: 'print' });
    await p.waitForTimeout(300);
    const hh = await p.evaluate(() => { const s = document.getElementById('s1'); const c = s && s.querySelector('.s1pb');
      return { s1: s ? Math.round(s.getBoundingClientRect().height) : 0, pos: c ? getComputedStyle(c).position : '' }; });
    is(hh.s1 > 200 && hh.pos !== 'absolute', '표지 높이 ' + hh.s1 + 'px · 칸 ' + hh.pos);
    await ctx.close();
  }

  head('[5] ★  가족 설계 표지 — 사진 없을 때 깨진 그림이 안 보이나');
  for (const [w, h] of [[1366, 768], [390, 844]]) {
    const { ctx, p } = await open(FAM, w, h);
    const r = await p.evaluate(() => {
      const vis = el => { const s = getComputedStyle(el); const r = el.getBoundingClientRect();
        return s.display !== 'none' && s.visibility !== 'hidden' && r.width > 0 && r.height > 0; };
      const imgs = [...document.querySelectorAll('.pbr .ph img')];
      return { n: imgs.length, broken: imgs.filter(i => vis(i) && !(i.complete && i.naturalWidth > 0)).length };
    });
    is(r.n > 0 && r.broken === 0, w + 'px — 사진 칸 ' + r.n + ' · 깨진 채 보이는 그림 ' + r.broken);
    await ctx.close();
  }

  const errs = R.flatMap(([, , , e]) => e);
  head('[7] ★  (판 X1060) 약력이 표지에 선다');
  R.filter(([, ph]) => ph !== null).forEach(([n, , m]) => {
    const phone = /폰/.test(n), b = m.bio || { n: 0, txt: [], out: 0 };
    /* 폰은 표지 칸이 위아래로 넘겨 보는 칸이라(overflow-y:auto) 「보이는 높이 밖」 은 잴 것이 아닙니다 — 넓은 화면만 잽니다 (8번 · 헛것) */
    is(b.n === (phone ? 2 : 4) && b.txt[1] === 'AFPK, CFP 보유' && !b.tag && (phone || b.out === 0),
      n + ' — 약력 ' + b.n + '줄' + (b.out ? ' · 표지 칸 밖 ' + b.out : '') + (b.tag ? ' · 날글이 태그로 읽힘' : '') + ' (' + b.txt.join(' / ') + ')');
  });

  head('[6] 페이지 오류');
  is(!errs.length, errs.length ? errs.slice(0, 3).join(' | ') : '없음');

  await b.close(); srv.close();
  console.log('\n──────────────────────────────');
  console.log(fails ? '✗ ' + fails + '군데 — 표지가 띠에 가리거나 깨집니다' : '✓ 표지 점검 통과 — 띠 사이에 한 장으로 섭니다 (판 X1044)');
  process.exit(fails ? 1 : 0);
});
