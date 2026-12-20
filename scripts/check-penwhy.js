/* 🧭 <b>노후 시뮬레이션이 장 안에서 바로 서나 · 첫 장에서 「왜 저에게」 를 말하나</b> — 판 X1064

   사장님 말씀 (2026-12-18) — 「전체적으로 매끄럽게 연금까지 노후시뮬레이션도 클릭해서 안들어가고
   바로 넘어갈수 있도록 테마 맞추어서 해봐.. 그리고 왜 우리에게 맡겨야 하는가를 첫 한장에 내 소개에서
   할수 있도록 하면 좋을거 같아 아이스브레이킹 하면서」

   ── 무엇이 문제였나 ────────────────────────────────────────────────
   · 노후 시뮬레이션은 「토탈 케어」 장 → 노후·퇴직 칸 → 단추 → 덮개, 세 번을 눌러야 열렸고
     옷도 덱과 달랐습니다. 이야기의 「노후까지」 장은 숫자 둘만 서 있었습니다.
   · 「왜 저희인가」 는 셋째 장부터였습니다 — 첫 장 내 소개에서는 이름만 섰습니다.

   ── 어떻게 고쳤나 ──────────────────────────────────────────────────
   · 가족 설계 덱 「노후까지」 장 안에 시뮬레이션 — 저축 여력에서 매달 넣을 돈(− · + · 끌기) →
     65세까지 쌓이는 돈 → 65세부터 20년 매달. 수익률은 「치료비가 지키는 노후」 의 예시(MG) 한 곳에서.
     국민연금 · 퇴직연금은 <b>「확인 전」</b> — 0 이 아닙니다 (1번).
   · 보장분석 표지는 한 박자 더 — 넘기면 목차 자리에 질문 하나 + 「왜 저에게」 셋. 말은 fam-rail.js 의
     FAM_WHY 한 곳에서, 가족 설계 표지도 같은 말을 읽습니다 (5번).

   ── 여기서 재는 것 (눈에 보이는 결과로 — 8번) ──────────────────────
     [1] ★★ 「노후까지」 장에 들어서면 숫자가 <b>바로</b> 서나 (아무것도 안 눌러도)
     [2] ★★ + 를 누르면 쌓이는 돈 · 매달 받는 돈이 <b>같이 오르나</b> · 저축 여력을 넘지 않나
     [3] ★  모르는 층은 「확인 전」 · 예시라고 밝히나 · 세금은 요건 충족 시 · 수익률이 치료비 장과 같은 수인가
     [4] ★★ 표지 — 넘기면 「왜 저에게」 가 서고, 한 번 더 넘기면 이야기로, 되돌리면 접히나
     [5] ★  가족 설계 표지도 같은 「왜 저에게」 를 말하나
*/
'use strict';
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');

const ROOT = path.join(__dirname, '..');
const MAIN = '/app/상담자료/' + encodeURIComponent('메인 상담자료.html');
const FAM = '/app/상담자료/' + encodeURIComponent('가족설계_상담자료.html');
const MT = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2' };

let fails = 0;
const head = t => console.log('\n' + t);
const is = (ok, msg) => { console.log((ok ? '  ✓ ' : '  ✗ ') + msg); if (!ok) fails++; };
const num = t => { const x = String(t || '').replace(/,/g, ''), e = x.match(/(\d+)억/), m = x.match(/(\d+(?:\.\d+)?)만/); return (e || m) ? (e ? +e[1] * 10000 : 0) + (m ? +m[1] : 0) : NaN; };

const srv = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (!p.startsWith(ROOT)) { s.writeHead(403); s.end(); return; }
  fs.readFile(p, (e, d) => {
    if (e) { s.writeHead(404); s.end(''); return; }
    s.writeHead(200, { 'Content-Type': MT[path.extname(p).toLowerCase()] || 'application/octet-stream' }); s.end(d);
  });
});

srv.listen(0, async () => {
  const BASE = 'http://127.0.0.1:' + srv.address().port;
  const b = await chromium.launch();
  const errs = [];
  const page = async (url, w, h) => {
    const p = await b.newPage({ viewport: { width: w || 1366, height: h || 768 } });
    await p.route('**://**', r => r.request().url().startsWith(BASE) ? r.continue() : r.abort());
    p.on('pageerror', e => errs.push(e.message));
    await p.goto(BASE + url, { waitUntil: 'load' }); await p.waitForTimeout(1500);
    return p;
  };

  /* ── 가족 설계 덱 ── */
  const f = await page(FAM);
  const at = t => f.evaluate(t => { for (let i = 0; i < APEX.count; i++) if (APEX.title(i) === t) { APEX.goTo(i, true); return i; } return -1; }, t);
  const read = () => f.evaluate(() => {
    const T = id => (document.getElementById(id) || {}).textContent || '';
    const sl = [...document.querySelectorAll('.cv')].find(c => c.querySelector('#penRg'));
    return { now: T('penNow'), inp: T('penIn'), sum: T('penSum'), out: T('penMv'), pv3: T('pv3'), note: T('penNote'),
      mg: T('mgNote'), un: sl ? [...sl.querySelectorAll('.pv.un')].map(e => e.textContent) : [], txt: sl ? sl.textContent : '',
      max: +(document.getElementById('penRg') || {}).max || 0, val: +(document.getElementById('penRg') || {}).value || 0 };
  });
  const ix = await at('노후까지'); await f.waitForTimeout(600);

  head('[1] ★★ 「노후까지」 장에 들어서면 숫자가 바로 서나');
  const r0 = await read();
  is(ix >= 0, '「노후까지」 장 ' + (ix + 1) + '번째');
  is(!!r0.sum && num(r0.sum) > 0 && !!r0.out && num(r0.out) > 0, '쌓이는 돈 ' + r0.sum + ' · 매달 ' + r0.out + ' — 누르지 않아도 섬');
  is(r0.pv3 === r0.out, '3층 개인연금 칸이 시뮬레이션과 같은 수 (' + r0.pv3 + ')');

  head('[2] ★★ + 를 누르면 같이 오르나 · 저축 여력을 넘지 않나');
  await f.click('.sim .pbt[data-d="5"]'); await f.waitForTimeout(200);
  const r1 = await read();
  is(num(r1.inp) === num(r0.inp) + 5, '넣는 돈 ' + r0.inp + ' → ' + r1.inp);
  is(num(r1.sum) > num(r0.sum) && num(r1.out) > num(r0.out), '쌓이는 돈 ' + r0.sum + ' → ' + r1.sum + ' · 매달 ' + r0.out + ' → ' + r1.out);
  for (let i = 0; i < 60; i++) await f.click('.sim .pbt[data-d="5"]');
  const r2 = await read();
  is(num(r2.inp) <= r2.max && r2.max <= num(r0.now), '끝까지 올려도 ' + r2.inp + ' (위 끝 월 ' + r2.max + '만 · 저축 여력 ' + r0.now + ')');
  const still = await f.evaluate(() => { const d = document.querySelector('.deck') || document.getElementById('deck'); return d ? Math.round(d.scrollLeft / d.clientWidth) : -1; });
  is(still === ix, '− · + 를 눌러도 장이 안 넘어감 (' + (still + 1) + '번째에 그대로)');

  head('[3] ★  모르는 층 · 예시 · 세금 · 수익률 한 곳');
  is(r0.un.length === 2 && r0.un.every(t => /확인 전/.test(t)), '국민연금 · 퇴직연금은 「확인 전」 (0 이 아님) — ' + r0.un.join(' / '));
  is(/예시/.test(r0.note) && /보장 아님|보장되지/.test(r0.note), '예시 · 수익 보장 아님을 밝힘');
  is(/요건 충족 시/.test(r0.txt) && /세무 전문가/.test(r0.txt) && !/\d+\s*만원\s*까지|\d+세\s*이상/.test(r0.txt), '세금은 요건 충족 시 · 한도 · 나이 숫자를 안 적음');
  const rt = t => (String(t).match(/연 약 ([\d.]+)%/) || [])[1];
  is(!!rt(r0.note) && rt(r0.note) === rt(r0.mg), '수익률 ' + rt(r0.note) + '% = 치료비가 지키는 노후 ' + rt(r0.mg) + '% (한 곳에서)');

  head('[5] ★  가족 설계 표지도 같은 「왜 저에게」');
  const fw = await f.evaluate(() => ({ li: [...document.querySelectorAll('#cvWhy li')].map(l => l.textContent), w: (window.FAM_WHY || { rows: [] }).rows.map(r => r[1]) }));
  is(fw.w.length === 3 && JSON.stringify(fw.li) === JSON.stringify(fw.w), '표지 담당 컨설턴트 칸 — ' + fw.li.join(' · '));
  await f.close();

  /* ── 보장분석 표지 ── */
  head('[4] ★★ 표지 — 넘기면 「왜 저에게」, 한 번 더 넘기면 이야기, 되돌리면 접힘');
  for (const [w, h] of [[1366, 768], [390, 844]]) {
    const m = await page(MAIN, w, h);
    /* 판 X1072 — 1번 장은 TFA 표지(s0), 내 소개 표지(s1)는 2번 장 — 그 장에서 넘겨 봅니다 */
    await m.evaluate(() => goToId('s1')); await m.waitForTimeout(800);
    const st = () => m.evaluate(() => { const s = document.getElementById('s1'), y = document.getElementById('s1Why'), o = document.getElementById('famDeck');
      const vis = e => !!e && getComputedStyle(e).display !== 'none' && e.getBoundingClientRect().height > 0;
      return { id: slides[cur].id, why: vis(y), toc: vis(s.querySelector('.s1-toc')), q: y ? y.textContent : '', wq: (window.FAM_WHY || {}).q || '', fam: !!o && getComputedStyle(o).display !== 'none' }; });
    const a0 = await st();
    await m.keyboard.press('ArrowRight'); await m.waitForTimeout(700);
    const a1 = await st();
    await m.keyboard.press('ArrowLeft'); await m.waitForTimeout(500);
    const a2 = await st();
    await m.keyboard.press('ArrowRight'); await m.waitForTimeout(400);
    await m.keyboard.press('ArrowRight'); await m.waitForTimeout(1200);
    const a3 = await st();
    is(!a0.why && a0.toc, w + 'px 처음 — 목차가 서고 「왜 저에게」 는 접힘');
    is(a1.id === 's1' && a1.why && !a1.toc && !!a1.wq && a1.q.indexOf(a1.wq) >= 0, w + 'px 넘기면 — 표지에 머물며 질문 「' + a1.wq.slice(0, 18) + '…」 과 세 가지가 섬');
    is(a2.id === 's1' && !a2.why && a2.toc, w + 'px 되돌리면 — 다시 목차');
    is(a3.fam || a3.id !== 's1', w + 'px 한 번 더 넘기면 — 이야기 다음 장으로');
    await m.close();
  }

  head('[6] 페이지 오류');
  is(!errs.length, errs.length ? errs.slice(0, 3).join(' | ') : '없음');

  await b.close(); srv.close();
  console.log('\n──────────────────────────────');
  console.log(fails ? '✗ ' + fails + '군데 — 노후 시뮬레이션 · 첫 장 「왜 저에게」 가 어긋납니다' : '✓ 노후 시뮬레이션은 장 안에서 바로 · 첫 장에서 「왜 저에게」 (판 X1064)');
  process.exit(fails ? 1 : 0);
});
