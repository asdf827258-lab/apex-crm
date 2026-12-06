/* ══ ▶️ 발표 덱으로 들어가는 문이 종합보고서 메뉴에 선다 ══════════════

   사장님 말씀 (2026-10-28) — <b>「재무설계 계산기에서, 내가 연금부터, 달러,
   발표모드로 계산기 만들어 놓은게 다 사라졌어 복구하고 종합보고서 메뉴에
   넣어놔」</b>.

   ── 재어 보고 안 것 ────────────────────────────────────────────────
   <b>덱도 트랙도 한 번도 안 사라졌습니다.</b> 통합상담 덱(상담자료/
   통합상담_APEX.html)도, 트랙 다섯(₩ 연금 · $ 달러 · 📈 투자·세금 ·
   🎓 교육자금 · 🏢 일시납·쿠폰)도, 고르기 판(apexPickTrack)도 그대로
   있었습니다. 없어진 것은 <b>들어가는 길</b>입니다 —
     · 판 X205 에서 우하단 「발표」 단추를 뺐습니다. 그 쪽지에 그렇게
       적혀 있습니다: 「발표는 『함께 점검 상담』 정리 장의 『발표 덱으로
       이어 보기』 한 곳에서 연다」.
     · 그래서 덱에 닿으려면 🧭 함께 점검 상담을 <b>끝까지 걸어</b> 정리
       장까지 가야 했습니다.
     · 계산기를 열고 재어 보니 첫 화면에 보이는 단추 <b>23개 중 덱으로
       가는 것이 0개</b>였습니다. 사장님께는 「사라진 것」 이 맞습니다.

   ── 그래서 이 자가 보는 것 ─────────────────────────────────────────
     [1] 종합보고서 메뉴에 <b>덱으로 가는 칸</b>이 선다
     [2] 눌렀을 때 고르기 판이 서고 <b>트랙 다섯</b>이 다 있다
     [3] 트랙 이름이 <b>APEX_TRACK_NAME 한 곳</b>에서 온다 (5번) —
         메뉴 칸에 트랙 이름을 또 적어 두면 표와 갈립니다
     [4] 고르면 <b>그 트랙의 덱</b>이 발표 모드로 열린다 (present=1)
     [5] 판 X205 가 만든 <b>옛 길도 그대로</b> 있다 — 문을 하나 더 단
         것이지 바꿔 단 것이 아닙니다 (6번 · 길은 안 지운다)

   ⚠ 이 자는 <b>덱 속을 안 봅니다</b> — 덱이 무엇을 적는지는
     check-trackc · check-mkdeep 이 봅니다 (한 물음에 한 답 · 5번).
   ⚠ 바깥을 한 번도 안 부릅니다.                                      */

const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');

const ROOT = process.cwd();
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
               '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8' };
const srv = http.createServer((rq, rs) => {
  const p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) {
    rs.writeHead(404); return rs.end();
  }
  rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  rs.end(fs.readFileSync(f));
});

let bad = 0;
const is = (ok, msg) => { if (!ok) bad++; console.log('  ' + (ok ? '✓' : '✗') + '   ' + msg); };

(async () => {
  await new Promise(r => srv.listen(0, r));
  const PORT = srv.address().port;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  /* ⚠ <b>바깥으로는 한 번도 안 나갑니다</b> — 이 자가 사장님 진짜 서버를
     읽으면 안 됩니다. 우리 서버(127.0.0.1)만 통과시키고 나머지는 끊습니다.
     check-netblock 이 이것을 셉니다.                                   */
  await ctx.route('**://**', r =>
    r.request().url().indexOf('127.0.0.1:' + PORT) >= 0 ? r.continue() : r.abort());
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(String(e).slice(0, 130)));
  await p.goto('http://127.0.0.1:' + PORT + '/app/finance.html',
               { waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.waitForTimeout(4000);
  /* 판 X671 — 숫자가 비면 신입 길만 서고 메뉴는 「메뉴 전부 보기」 뒤에 접힙니다. 메뉴 칸을 재므로 펴고 잽니다 */
  await p.evaluate(() => document.body.classList.add('fe-tools')); await p.waitForTimeout(200);

  /* ══ 판 X723 — 사장님 말씀 (2026-12-01) 「발표덱이라고 하지말고, 안에 내용을 메뉴에다가 풀어줘」 ══
     「▶️ 발표 덱」 한 칸(고르기 판 apexPickTrack)을 거쳐야 보이던 트랙을 <b>메뉴에 그대로 풀었습니다</b> —
     STEP 4 실행 「보여 줄 자료」 에 재무 트랙 일곱. 그래서 이 자가 묻는 것도 바뀝니다.
       [1] 메뉴에 덱 안의 내용(재무 트랙)이 <b>칸으로</b> 서고, 「발표 덱」 이라는 말 · 한 칸은 없다
       [2] 트랙 이름이 <b>APEX_TRACKS 한 곳</b>에서 온다 (5번) — 메뉴 만드는 자리에 이름을 또 적지 않는다
       [3] 누르면 <b>그 트랙</b>이 앱 안 창으로 열린다(오늘 숫자 · 재무 묶음)
       [4] 판 X333 의 <b>옛 덱(통합상담 · 발표 모드)으로 가는 길은 그대로</b> — 트랙 끝 장 「원본 자료에서 더 깊게」 (6번) */
  /* 판 X673 — 사장님 말씀 「발표덱이 너무 허접해, 내용도 너무 흩어져있고 10장 이내로 만들어」. 메뉴의 보여 줄 자료는
     트랙 일곱이 아니라 <b>재무설계 10장의 바로 가기</b>입니다. 이름 · 장 번호는 그 장들이 들고 있습니다(APEX_FP.chapters · 5번) */
  console.log('\n[1] 📚 <b>보여 줄 자료가 메뉴에 풀려</b> 선다 (판 X723 · X673)');
  /* 판 X754 — 「발표덱을 없애고 메뉴에 녹여내줘」. 접는 판(X753 「📽 발표 · 인쇄」)을 없애고, 10장의 장은 그 이야기를 하는 칸의
     오른쪽 끝 「▶ N장」 으로 섭니다 — 펴지 않고 잽니다(처음부터 다 보여야 합니다) */
  const m = await p.evaluate(() => {
    const 보이나 = (e) => { const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 && getComputedStyle(e).visibility !== 'hidden'; };
    const want = window.APEX_FP ? APEX_FP.chapters() : [];
    const items = [...document.querySelectorAll('.top-tab-grid .fst-trk')].sort((a, b) => a.getAttribute('data-i') - b.getAttribute('data-i'));   /* 판 X754 — 칸 옆에 서므로 메뉴 차례를 따릅니다 · 장 번호로 줄 세워 견줍니다 */
    return {
      want: want.map(c => String(c.i)), got: items.map(e => e.getAttribute('data-i')), 보임: items.filter(보이나).length,
      글: items.map(e => (e.innerText || '').replace(/\s+/g, ' ').trim()), 뜻: items.map(e => e.getAttribute('aria-label') || ''), 이름: want.map(c => c.m), 장: want.map(c => (c.i + 1) + '장'),
      높이: items.map(e => Math.round(e.getBoundingClientRect().height)),
      옆: [...document.querySelectorAll('.top-tab-grid .report-tab:not(.fst-sub)')].map(e => Math.round(e.getBoundingClientRect().height)),
      칸수: document.querySelectorAll('.report-tab').length,
      말: /발표\s*덱/.test([...document.querySelectorAll('.top-tab-grid, .report-top-head')].map(e => e.innerText).join(' ')),
      한칸: !!document.querySelector('[onclick*="apexPickTrack"]')
    };
  });
  is(m.want.length >= 4 && m.got.join() === m.want.join() && m.보임 === m.want.length, '  ★★ 펴지 않아도 10장의 바로 가기가 다 보인다 — ' + m.글.join(' · '));
  is(!m.말 && !m.한칸, '  ★★ 메뉴 · 위 띠에 <b>「발표 덱」 이라는 말과 그 한 칸</b>이 없다');
  is(m.높이.length && m.높이.every(h => h >= 44) && m.옆.length && m.높이.every(h => Math.abs(h - m.옆[0]) <= 2),
     '  ★ 새 칸이 <b>옆 칸과 같은 결</b> · 44px 이상 — ' + (m.높이[0] || 0) + 'px · 옆 ' + (m.옆[0] || 0) + 'px');
  /* 판 X664 에서 보험 대시보드, 판 X723 에서 발표 덱 한 칸을 <b>시켜서</b> 뺐습니다 — 열셋 → 열하나. 그보다 줄면 시키지 않은 칸이 사라진 것입니다 (6번) */
  is(m.칸수 >= 11, '  ★ 메뉴 칸이 <b>' + m.칸수 + '개</b> — 보험 대시보드 · 발표 덱 한 칸을 뺀 열하나가 그대로 있다 (6번)');

  console.log('\n[2] 🧷 <b>이름을 두 곳에 두지 않는다</b> (5번)');
  is(m.이름.every((n, i) => (m.뜻[i] || '').indexOf(n) >= 0 && (m.글[i] || '').replace(/[^0-9장]/g, '') === m.장[i]), '  ★★ 「▶ N장」 의 장 번호 · 이름(읽어 주는 이름)이 <b>10장이 들고 있는 것 그대로</b> — ' + m.글.join(' · '));
  const src = fs.readFileSync(path.join(ROOT, 'app/finance.html'), 'utf8');
  const 짓는곳 = src.slice(src.indexOf('function finMeltHome('), src.indexOf('function finShow(i)'));   /* 판 X754 — 메뉴에 녹이는 자(finMeltHome · finMeltDecks)부터 finShow 앞까지 */
  const 베낌 = m.이름.filter(n => 짓는곳.indexOf(n) >= 0);
  is(짓는곳.length > 100 && 베낌.length === 0, '  ★ 메뉴 만드는 자리가 장 이름을 <b>안 베낀다</b> — 베낀 것 ' + (베낌.length ? 베낌.join(' · ') : '0개'));

  console.log('\n[3] ▶ 누르면 <b>그 장</b>이 오늘 숫자로 열린다');
  const last = m.want[m.want.length - 1];
  await p.click('.top-tab-grid .fst-trk[data-i="' + last + '"]'); await p.waitForTimeout(1500);
  const deck = await p.evaluate(() => { const f = document.querySelector('#apexDeckModal iframe'); return { 창: !!document.getElementById('apexDeckModal'), 주소: f ? decodeURIComponent(f.getAttribute('src') || '') : '' }; });
  is(deck.창, '  덱이 <b>앱 안 창</b>으로 열린다 (새 탭으로 안 튄다)');
  /* 판 X732 — 10장을 새 계산기 창 안에 풀었습니다. 보여 줄 자료는 그 창의 「보여 주기」 를 그 장에서 엽니다 */
  is(/재무설계\/계산기\.html\?/.test(deck.주소) && new RegExp('[?&]show=' + last + '(&|$)').test(deck.주소), '  ★★ 고른 장 그대로 · 새 계산기의 보여 주기로(오늘 숫자는 ncUrl 이 함께 실음) — ' + (deck.주소 || '(없음)'));

  console.log('\n[4] 🚪 <b>옛 덱(통합상담 · 발표 모드)으로 가는 길도 그대로</b> (6번 · 판 X333)');
  const dk = fs.readFileSync(path.join(ROOT, 'app/재무설계/상담덱.html'), 'utf8');
  is(/상담자료\/통합상담_APEX\.html\?/.test(dk) && /track:t\.deck, present:'1'/.test(dk) && /sl\.deep && A\.T\[sl\.deep\] \? deckLink\(A\.T\[sl\.deep\]\)/.test(dk), '  10장의 노후 · 목돈 장에도 「원본 자료에서 더 깊게」 — 통합상담 덱을 <b>발표 모드</b>로(판 X333 길)');
  const decks = await p.evaluate(() => { const A = window.APEX_TRACKS; return ['w', 'd', 't', 'e', 'c'].every(k => A.T[k].deck === k); });
  is(decks, '  ★ 옛 트랙 다섯(₩ · $ · 📈 · 🎓 · 🏢)이 다 「원본 자료」 짝을 가졌다');
  is(src.indexOf('wkClose();finShow()') >= 0, '  「함께 점검 상담」 정리 장의 문도 <b>보여 줄 자료</b>로 이어진다');
  is(src.indexOf('function apexPickTrack(') >= 0 && src.indexOf('function apexPresent(') >= 0, '  <b>apexPickTrack · apexPresent</b> 는 지우지 않았다');

  is(errs.length === 0, '  콘솔이 조용하다 — ' + (errs.length ? errs.join(' | ') : '0건'));

  await b.close(); srv.close();
  console.log('\n──────────────────────────────');
  if (bad) { console.log('✗ ' + bad + '가지 빨간불 — 보여 줄 자료로 가는 문이 막혔습니다'); process.exit(1); }
  console.log('✓ 메뉴에 재무설계 10장의 바로 가기가 풀려 서고, 누르면 그 장이 열리고, 옛 덱 길도 그대로입니다.');
})();
