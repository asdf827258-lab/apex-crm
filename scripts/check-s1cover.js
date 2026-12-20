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
   ★ 판 X1070 (2026-12-19 「원래 보장분석 상담자료 표지로 만들어줘 처음 수정전!」) — 내 소개가 있으면 다시
   <b>처음 그대로</b> STARRING 판이 표지 전체를 씁니다. 띠에 안 깔려야 하는 것은 그 판의 <b>글</b>입니다.

   ── 여기서 재는 것 (이름이 아니라 <b>눈에 보이는 결과</b>로 — 8번) ──────
     [1] ★★ 표지 칸이 어떤 붙박이 띠와도 <b>안 겹치나</b> (넓은 화면 · 폰 · 소개 셋)
     [2] ★  붙박이 띠끼리도 안 겹치나 (이름 단추 · API · 📎 띠 · 점 띠)
     [3] ★  내 소개를 넣으면 STARRING 판이 <b>표지 전체</b>로 서나 (판 X1070 · 옮겨 앉지 않나)
     [4] ★  인쇄에서 표지가 키를 갖나 (떠 있으면 0 이 되어 다음 장과 겹칩니다)
     [5] ★  가족 설계 표지 — 사진이 없을 때 깨진 그림이 안 보이나
*/
'use strict';
const { chromium, devices } = require('playwright');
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
  tags: '보장분석', team: 'TEAM SAMPLE' });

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
    /* 판 X1072 — 1번 장은 TFA 표지(s0) · 내 소개 표지(s1)는 2번 장. 1번 장을 먼저 재 두고 2번 장으로 갑니다 */
    if (url === MAIN) {
      tfa.push([w + '×' + h, await p.evaluate(CHROME => {
        const vis = el => { if (!el) return false; const s = getComputedStyle(el); const r = el.getBoundingClientRect(); return s.display !== 'none' && s.visibility !== 'hidden' && r.width > 0 && r.height > 0; };
        const box = el => { const r = el.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; };
        const hit = (a, c) => a.l < c.r - 4 && c.l < a.r - 4 && a.t < c.b - 4 && c.t < a.b - 4;
        const first = document.querySelector('.slide.active'), pb = document.querySelector('#s0 .tfa-pb');
        if (!pb || !vis(pb)) return { first: first && first.id, covers: ['(칸 안 보임)'], over: 0 };
        const P = box(pb);
        return { first: first && first.id, over: pb.scrollHeight - pb.clientHeight, sx: scrollX,
          covers: CHROME.map(s => [s, document.querySelector(s)]).filter(([, e]) => vis(e) && hit(P, box(e))).map(([s]) => s) };
      }, CHROME)]);
      await p.evaluate(() => goToId('s1'));
      await p.waitForTimeout(900);
    }
    return { ctx, p, errs };
  };

  const measure = p => p.evaluate(CHROME => {
    const vis = el => { if (!el) return false; const s = getComputedStyle(el); const r = el.getBoundingClientRect();
      return s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > 0.05 && r.width > 0 && r.height > 0; };
    const box = el => { const r = el.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; };
    /* 4px 까지는 겹침으로 안 봅니다 — 점 띠 바깥 여백이 아래 띠에 2px 걸쳐 있는데 글자는 안 닿습니다 (8번 · 헛것) */
    const hit = (a, c) => a.l < c.r - 4 && c.l < a.r - 4 && a.t < c.b - 4 && c.t < a.b - 4;
    /* 판 X1070 — 「내 소개」 가 있으면 처음 그대로의 STARRING 판이 표지 전체를 씁니다(사진은 판 끝까지 깔리는 것이 그 옷).
       그때 띠에 안 깔려야 하는 것은 <b>글</b>(STARRING · 이름 · 직함 · 이력 · 태그)입니다 — 그 글들을 한 칸으로 묶어 잽니다 */
    const pb = document.querySelector('#s1 .s1pb');
    const out = { pb: !!(pb && vis(pb)), covers: [], self: [], star: null, me: 0 };
    let P = null;
    const st = document.querySelector('#s1 .apex-star-wrap');
    if (st && vis(st)) {
      const S = st.getBoundingClientRect(), C = document.getElementById('s1').getBoundingClientRect();
      out.star = st.parentNode.id === 's1' && S.width >= C.width - 2 && S.height >= C.height - 2;
      const tx = [...st.querySelectorAll('.as-info > *:not(.as-edit)')].filter(vis).map(box);
      if (tx.length) { P = tx.reduce((a, c) => ({ l: Math.min(a.l, c.l), t: Math.min(a.t, c.t), r: Math.max(a.r, c.r), b: Math.max(a.b, c.b) })); out.pb = true; }
    } else if (out.pb) P = box(pb);
    if (!P) return out;
    const ch = CHROME.map(s => [s, document.querySelector(s)]).filter(([, e]) => vis(e)).map(([s, e]) => [s, box(e)]);
    ch.forEach(([s, c]) => { if (hit(P, c)) out.covers.push(s); });
    for (let i = 0; i < ch.length; i++) for (let j = i + 1; j < ch.length; j++)
      if (hit(ch[i][1], ch[j][1])) out.self.push(ch[i][0] + '·' + ch[j][0]);
    const me = document.getElementById('s1Me'); out.me = me && vis(me) ? Math.round(me.getBoundingClientRect().height) : 0;
    return out;
  }, CHROME);

  const CASES = [
    ['넓은 화면 · 소개 없음', 1366, 768, null], ['폰 · 소개 없음', 390, 844, null],
    ['넓은 화면 · 소개(사진 없음)', 1366, 768, ''], ['폰 · 소개(사진 없음)', 390, 844, ''],
    ['넓은 화면 · 소개(사진)', 1366, 768, PH], ['폰 · 소개(사진)', 390, 844, PH], ['좁은 노트북 · 소개 없음', 1024, 640, null]
  ];
  const R = [], tfa = [];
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

  head('[3] ★  내 소개가 <b>처음 그대로의 STARRING 판</b>으로 표지 전체에 서나 · 소개가 없으면 오른쪽 칸이 비지 않나 (판 X1070)');
  R.filter(([, ph]) => ph !== null).forEach(([n, , m]) => is(m.star === true, n + ' — ' + (m.star === null ? '소개가 안 보임' : m.star ? '표지 전체' : '판이 표지 일부만 씀(옮겨 앉음)')));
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

  head('[7] ★  1번 장 TFA 표지 — 첫 장으로 서고 · 띠에 안 깔리고 · 안 넘치고 · 옆으로 안 밀리나 (판 X1072)');
  tfa.forEach(([n, m]) => is(m.first === 's0' && !m.covers.length && m.over <= 2 && !m.sx, n + ' — 첫 장 ' + m.first + (m.covers.length ? ' · 띠 밑에 깔림: ' + m.covers.join(' ') : '') + ' · 넘침 ' + m.over + 'px · 옆 밀림 ' + (m.sx || 0) + 'px'));

  /* 판 X1074 — 진짜 폰처럼(isMobile) 열면 쉬는 장이 옆으로 비켜 선 60px 만큼 화면이 넓어지고, 주소 꼬리표 #s1 이
     판을 옆 장으로 끌어 1번 장이 왼쪽으로 잘렸습니다. 아이폰 13 사파리는 키가 664px 이라 여섯 가지도 아래가 잘렸습니다.
     위 [7] 은 폭·키만 맞춘 창이라 이것을 못 봤습니다 */
  head('[8] ★  진짜 폰으로 열면 — 1번 장이 옆으로 안 밀리고 · 여섯 가지가 안 잘리나 (판 X1074)');
  for (const dn of ['iPhone 13', 'iPhone SE', 'Galaxy S9+']) {
    const d = devices[dn], ctx = await b.newContext(d);
    await ctx.route('**://**', rt => rt.request().url().startsWith(BASE) ? rt.continue() : rt.abort());
    const p = await ctx.newPage();
    await p.goto(BASE + MAIN, { waitUntil: 'load' }); await p.waitForTimeout(3000);
    const m = await p.evaluate(async () => {
      const bgOk = await fetch('tfa-bg.jpg').then(r => r.ok, () => false);
      const pres = document.getElementById('presentation'), s0 = document.getElementById('s0'), pb = s0.querySelector('.tfa-pb');
      const li = [...pb.querySelectorAll('.tfa-six li')], last = li[li.length - 1].getBoundingClientRect().bottom;
      const imgs = [...s0.querySelectorAll('.tfa-brand img')], bg = getComputedStyle(s0).backgroundImage;
      return { art: bgOk && /tfa-bg\.jpg/.test(bg) && imgs.length === 2 && imgs.every(i => i.complete && i.naturalWidth > 0), iw: innerWidth, off: Math.round(visualViewport.offsetLeft), ps: pres.scrollLeft, left: Math.round(s0.getBoundingClientRect().left),
        cut: Math.round(last - pb.getBoundingClientRect().bottom), head: Math.round(pb.querySelector('.tfa-brand').getBoundingClientRect().top - pb.getBoundingClientRect().top) };
    });
    const w = d.viewport.width;
    is(m.art, dn + ' — 상담기록지 옷(양복 사진 배경 · 에이플러스에셋 · APEX 로고)이 ' + (m.art ? '섬' : '안 섬'));
    is(m.iw === w && !m.off && !m.ps && !m.left, dn + ' — 화면 폭 ' + m.iw + '/' + w + (m.off || m.ps || m.left ? ' · 옆으로 밀림 ' + Math.max(m.off, m.ps, -m.left) + 'px' : ' · 안 밀림'));
    /* 눈에 보이는 자리로 잽니다 — 폰은 글꼴이 커지면 판을 그만큼 줄여(tfaFit) 넣으므로 scrollHeight 는 줄이기 전 키를 셉니다 */
    is(m.head >= -1 && m.cut <= 0, dn + ' (' + w + '×' + d.viewport.height + ') — ' + (m.head < -1 ? '로고 줄이 위로 ' + (-m.head) + 'px 잘림 · ' : '') + '여섯 가지 ' + (m.cut > 0 ? m.cut + 'px 잘림' : '안 잘림 · 남는 ' + (-m.cut) + 'px'));
    await ctx.close();
  }

  /* 판 X1075 — 2번 장(소개)도 진짜 폰으로. 라이브에서 「내 소개」 가 있으면 사진이 맨 위 띠 밑으로 눌려 얼굴이 안 보였고,
     없으면 담당 컨설턴트 칸이 📎 띠 밑으로 잘렸습니다 */
  head('[9] ★  진짜 폰으로 2번 장 — 소개 사진이 띠 밑에 안 눌리고 · 담당 컨설턴트 칸이 안 잘리나 (판 X1075)');
  for (const dn of ['iPhone 13', 'iPhone SE']) for (const withIntro of [true, false]) {
    const d = devices[dn], ctx = await b.newContext(d);
    await ctx.route('**://**', rt => rt.request().url().startsWith(BASE) ? rt.continue() : rt.abort());
    const p = await ctx.newPage();
    await p.goto(BASE + MAIN, { waitUntil: 'load' }); await p.waitForTimeout(1500);
    if (withIntro) { await p.evaluate(d => window.postMessage({ t: 'apex:intro', data: d }, location.origin), intro(PH)); await p.waitForTimeout(800); }
    await p.evaluate(() => { const s = [...document.querySelectorAll('.slide')]; goTo(s.findIndex(x => x.id === 's1')); }); await p.waitForTimeout(2500);
    const m = await p.evaluate(() => {
      const s1 = document.getElementById('s1'), top = parseFloat(getComputedStyle(s1).getPropertyValue('--s1t')) || 0;
      const bot = innerHeight - (parseFloat(getComputedStyle(s1).getPropertyValue('--s1b')) || 0);
      const star = s1.classList.contains('apex-star'), ph = s1.querySelector('.apex-star-wrap .as-photo');
      const info = [...s1.querySelectorAll('.apex-star-wrap .as-info > *')].filter(e => e.getClientRects().length && getComputedStyle(e).display !== 'none' && !e.classList.contains('as-edit') && !e.classList.contains('as-issue'));
      const me = s1.querySelector('.s1-me'), pb = s1.querySelector('.s1pb');
      return { star, see: ph ? Math.round(ph.getBoundingClientRect().bottom - top) : null,
        infoBot: info.length ? Math.round(Math.max(...info.map(e => e.getBoundingClientRect().bottom)) - bot) : null,
        meCut: me && !star ? Math.round(me.getBoundingClientRect().bottom - pb.getBoundingClientRect().bottom) : null };
    });
    const tag = dn + ' (' + d.viewport.width + '×' + d.viewport.height + ') · ' + (withIntro ? '소개 있음' : '소개 없음');
    if (withIntro) {
      is(m.star && m.see >= 100, tag + ' — 맨 위 띠 밑으로 보이는 사진 ' + m.see + 'px');
      is(m.infoBot !== null && m.infoBot <= 2, tag + ' — 이력이 아래 띠에 ' + (m.infoBot > 2 ? m.infoBot + 'px 깔림' : '안 깔림'));
    } else {
      is(!m.star && m.meCut !== null && m.meCut <= 2, tag + ' — 담당 컨설턴트 칸 ' + (m.meCut > 2 ? m.meCut + 'px 잘림' : '안 잘림'));
    }
    await ctx.close();
  }

  const errs = R.flatMap(([, , , e]) => e);
  head('[6] 페이지 오류');
  is(!errs.length, errs.length ? errs.slice(0, 3).join(' | ') : '없음');

  await b.close(); srv.close();
  console.log('\n──────────────────────────────');
  console.log(fails ? '✗ ' + fails + '군데 — 표지가 띠에 가리거나 깨집니다' : '✓ 표지 점검 통과 — 띠 사이에 한 장으로 섭니다 (판 X1044)');
  process.exit(fails ? 1 : 0);
});
