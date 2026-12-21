#!/usr/bin/env node
/* ════════════════════════════════════════════════════════════════
   check-upsell.js — 가족 설계 상담자료의 업셀링 두 장 (판 X1111)

   사장님 말씀 (2026-12-21) 「보장분석 상담자료에서 어떤 부분을 더 디테일하게 설명해야 보장 업셀링을
   하고 싶다는 마음이 생길까? 치료 확률을 따져서, 더 높은 가성비있는 플랜을 받자로 … 가장이 받았을때
   시뮬레이션」 → A안 「응 a로 해보자」 — 「아프면 이렇게 들어옵니다」 바로 뒤에 두 장.

   이 자는 —
     [1] ① 은 「아프면 이렇게 들어옵니다」 바로 뒤, ② 는 「치료비가 지키는 노후」 바로 앞 (덱 · fam-rail 한 줄 둘 다 · 판 X1112)
     [2] 확률 숫자는 출처 있는 것만 — 44.6 · 38.2 · 98.6 이 출처 줄과 함께 선다. 다른 퍼센트를 지어 적지 않는다 (1번)
     [3] 「1만 원당 받을 수 있는 돈」 은 예시 단가(priceOf) 그대로 셈한 값이다 — 「예시 단가」 라고 밝힌다
     [4] 가장 시뮬레이션 — 셋 중 가운데가 「추천」 · 보험료는 담보 보험료의 합 · 고객 숫자를 바꾸면 따라 바뀐다
     [5] 대본(화법)에 출처와 「한도」 를 말하게 적혀 있다
   ════════════════════════════════════════════════════════════════ */
'use strict';
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');

const ROOT = path.join(__dirname, '..');
const DECK = '/app/상담자료/가족설계_상담자료.html';
const A = '수술로 끝나지 않습니다', B = '가장이 받았을 때';
const MT = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2' };

let fails = 0;
const head = t => console.log('\n' + t);
const is = (ok, msg) => { console.log((ok ? '  ✓ ' : '  ✗ ') + msg); if (!ok) fails++; };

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
  const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.route('**://**', rt => rt.request().url().startsWith(BASE) ? rt.continue() : rt.abort());
  await p.goto(BASE + DECK.split('/').map(encodeURIComponent).join('/'), { waitUntil: 'load' });
  await p.waitForFunction(() => window.APEX && APEX.count > 0); await p.waitForTimeout(500);

  const titles = await p.evaluate(() => Array.from({ length: APEX.count }, (_, i) => APEX.title(i)));
  const ia = titles.indexOf(A), ib = titles.indexOf(B);
  const show = async i => { await p.evaluate(i => { APEX.goTo(i); APEX.full(i); }, i); await p.waitForTimeout(500); };

  /* 판 X1112 — 사장님 말씀 (2026-12-21) 「진짜 감동으로 … 마지막에 전문가적인 금액 배치와 담보 배치」 — 네 막으로 다시 짜며
     ①「수술로 끝나지 않습니다」 는 II 막(보이지 않는 곳까지 — 아프면 바로 뒤), ②「가장이 받았을 때」 는 III 막(우리 가족 — 치료비가 지키는 노후 바로 앞)으로 갈라 섰다 */
  head('[1] 자리 — ① 「아프면 이렇게 들어옵니다」 바로 뒤 · ② 「치료비가 지키는 노후」 바로 앞');
  is(ia > 0 && titles[ia - 1] === '아프면 이렇게 들어옵니다', '덱 — ① 은 아프면 바로 뒤 (' + titles.slice(Math.max(0, ia - 1), ia + 1).join(' → ') + ')');
  is(ib > ia && titles[ib + 1] === '치료비가 지키는 노후', '덱 — ② 는 치료비가 지키는 노후 바로 앞 (' + titles.slice(ib, ib + 2).join(' → ') + ')');
  const rail = await p.evaluate(() => (window.FAM_STORY || []).map(r => r.t || r.main || r.app || ''));
  const ra = rail.indexOf(A), rb = rail.indexOf(B);
  is(ra > 0 && rail[ra - 1] === '아프면 이렇게 들어옵니다' && rail[ra + 1] === 's5', '상담 이야기 한 줄(fam-rail) — ① 뒤에 💰 지급 사례(s5)로 이어진다');
  is(rb > ra && rail[rb + 1] === '치료비가 지키는 노후', '상담 이야기 한 줄(fam-rail) — ② 는 치료비가 지키는 노후 바로 앞');

  head('[2] 확률은 출처 있는 숫자만');
  await show(ia);
  const S1 = await p.evaluate(i => { const c = document.querySelectorAll('.cv')[i], ft = c.querySelector('.ft').innerText;
    const body = c.innerText.replace(ft, '');
    return { body, ft, pct: (body.match(/\d+(\.\d+)?\s*%/g) || []).map(x => x.replace(/\s/g, '')) }; }, ia);
  is(/44\.6/.test(S1.body) && /38\.2/.test(S1.body) && /98\.6/.test(S1.body), '44.6% · 38.2% · 98.6% 가 선다');
  is(/국가암정보센터/.test(S1.ft) && /건강보험심사평가원/.test(S1.ft) && /위암/.test(S1.ft), '출처 줄 — 국가암정보센터 · 건강보험심사평가원(위암 평가)');
  const extra = S1.pct.filter(x => !/^(44\.6|38\.2|98\.6)%$/.test(x));
  is(extra.length === 0, '출처 없는 퍼센트를 지어 적지 않는다' + (extra.length ? ' — ' + extra.join(', ') : ''));
  is(/위암\s*2~3기/.test(S1.body), '98.6% 는 「위암 2~3기 수술 환자」 라고 범위를 밝힌다 — 모든 암으로 넓히지 않는다');

  head('[3] 1만 원당 받을 수 있는 돈 — 예시 단가 그대로');
  const E = await p.evaluate(() => {
    const U = APEX.up, rows = [...document.querySelectorAll('#upEff .upe')].map(r => r.querySelector('.bar b').textContent);
    const want = [U.won(Math.round(10000 / U.price('a1')))];
    if (!U.old()) want.push(U.won(Math.round(5000 / U.price('a6', 5000))));
    want.push(U.won(Math.round(3000 / U.price('a2', 3000))));
    return { rows, want, note: document.querySelector('#upEff').closest('.upv').innerText };
  });
  is(E.rows.length >= 2 && E.rows.join('|') === E.want.join('|'), '막대 값 = 받는 돈 ÷ 예시 보험료 (' + E.rows.join(' · ') + ')');
  is(/예시 단가/.test(E.note), '「예시 단가」 라고 밝힌다');

  head('[4] 가장 시뮬레이션 — 셋 중 고르기');
  await show(ib);
  const P = await p.evaluate(() => {
    const cs = [...document.querySelectorAll('#up3 .upc')];
    return { n: cs.length, rec: cs.map(c => c.classList.contains('rec')), names: cs.map(c => c.querySelector('h3').textContent),
      pr: cs.map(c => c.querySelector('.pr').textContent.replace(/\s/g, '')),
      /* 따로 셈한다 — 진단비 위주: 암진단 3천 + 뇌·심 + 수술비 / 추천 · 든든은 그 칸의 담보 이름을 읽어 */
      want: (() => { const U = APEX.up, cs2 = [...document.querySelectorAll('#up3 .upc')];
        const sum = c => { const li = [...c.querySelectorAll('li')].map(l => [l.querySelector('span').textContent, l.querySelector('b').textContent]);
          const val = n => { const x = li.find(r => r[0] === n); return x ? x[1] : ''; };
          const a = s => { const m = s.match(/([\d.]+)\s*(억|천)/); return m ? +m[1] * (m[2] === '억' ? 10000 : 1000) : 0; };
          return { dx: a(val('진단 때 한 번에')), tx: /1억/.test(val('항암 · 방사선')), care: /6시간/.test(val('간병인')), bh: a(val('뇌 · 심')) }; };
        return cs2.map(c => { const x = sum(c), O = U.old();
          const v = (x.tx ? U.price('a1') : 0) + (x.care ? U.price('a5') : 0) + U.price('a4') + (x.bh ? U.price('a3', x.bh) : 0) +
            (O ? U.price('a2', x.dx) : U.price('a2', 3000) + (x.dx > 3000 ? U.price('a6', x.dx - 3000) : 0));
          return '월' + U.man(v); }); })(),
      mon: cs.map(c => c.querySelector('.upml').textContent.replace(/\s/g, '')), key: document.getElementById('upK').textContent,
      ft: document.querySelector('.slide[data-t="가장이 받았을 때"] .ft').innerText };
  });
  is(P.n === 3 && P.rec.join() === 'false,true,false' && P.names[1] === '추천', '셋이 서고 가운데가 「추천」 (' + P.names.join(' · ') + ')');
  is(P.pr.join('|') === P.want.join('|'), '월 보험료 = 담은 담보 보험료의 합 (' + P.pr.join(' · ') + ')');
  is(/예시 단가/.test(P.ft) && /한도/.test(P.ft) && /심사 결과/.test(P.ft), '아래 줄 — 예시 단가 · 1억은 한도 · 심사 결과에 따릅니다');
  is(/추천으로/.test(P.key) && /1억/.test(P.key), '아래 띠가 「진단비 위주 → 추천」 차이를 말한다');
  /* 고객 숫자를 바꾸면 따라 바뀐다 — 생활비가 커지면 갱신형이 커지고, 버티는 달 수가 바뀐다 */
  await p.evaluate(() => APEX.set({ life: 500, loan: 150 })); await show(ib);
  const P2 = await p.evaluate(() => ({ pr: [...document.querySelectorAll('#up3 .pr')].map(e => e.textContent.replace(/\s/g, '')),
    mon: [...document.querySelectorAll('#up3 .upml')].map(e => e.textContent.replace(/\s/g, '')) }));
  is(P2.pr[1] !== P.pr[1] && P2.mon.join() !== P.mon.join(), '생활비 · 대출을 바꾸면 추천 보험료와 「멈춘 월급」 이 같이 바뀐다 (' + P.pr[1] + ' → ' + P2.pr[1] + ')');

  head('[5] 대본 — 출처와 한도를 말한다');
  const NT = await p.evaluate(([a, b]) => { const t = Array.from({ length: APEX.count }, (_, i) => APEX.title(i));
    return [APEX.note(t.indexOf(a)), APEX.note(t.indexOf(b))].map(n => (n || []).join(' ')); }, [A, B]);
  is(/국가암정보센터/.test(NT[0]) && /심사평가원/.test(NT[0]) && /한도/.test(NT[0]), '「' + A + '」 대본 — 출처 둘 · 1억은 한도');
  is(/예시 단가/.test(NT[1]) && /심사 결과/.test(NT[1]) && /고르게/.test(NT[1]), '「' + B + '」 대본 — 예시 단가 · 심사 결과 · 고르게 한다(밀지 않는다)');

  head('[6] 페이지 오류');
  is(errs.length === 0, errs.length ? errs[0].slice(0, 140) : '없음');

  await b.close(); srv.close();
  console.log('\n──────────────────────────────');
  if (fails) { console.log('✗ 업셀링 두 장 점검 — ' + fails + '가지 어긋납니다'); process.exit(1); }
  console.log('✓ 업셀링 두 장 — 출처 있는 확률 · 예시 단가 그대로 · 셋 중 고르기 (판 X1111)');
});
