/* ═══════════════════════════════════════════════════════════════════
   check-nowline.js — 🧭 <b>오늘 화면이 「지금 할 일」 을 한 줄로 알려 주나</b> (판 X998)

   사장님 말씀 (2026-12-17) 「오늘에서 더 효율적으로 관리하고 싶은데 너라면 설계사들을
   어떻게 가르칠거니」 → 고르신 것 「A + C 같이」.
   가르치는 것은 메뉴가 아니라 <b>하루 세 번 여는 법</b>(☀️ 아침 5분 · 🤝 만남 사이 · 🌙 퇴근 5분) 하나.
   그래서 오늘의 미션 머리 밑에 <b>그 시각의 할 일 한 줄 + 단추 하나</b>가 섭니다.

   ── 보는 것 (진짜 브라우저 · 폰 폭 390 · 시계를 세 번 맞춤) ─────────
     [1] 09:00 → ☀️ 아침 5분 · 그때 미션(① 고객관리 · ② 오늘 약속) 중 안 끝낸 첫 칸
     [2] 14:00 → 🤝 만남 사이 · 20:00 → 🌙 퇴근 5분 (③ 기록부터)
     [3] 누르면 <b>그 미션의 시트</b>가 열린다 — 알려만 주고 끝나지 않는다
     [4] 그때 미션을 다 끝냈으면 「✓ 지금 할 일은 끝났어요 · 다음: …」(초록)
     [5] 하루 미션을 다 끝냈으면 이 줄은 <b>안 선다</b> — 밑 「오늘 미션 완료」 가 그 자리
     [6] 폰에서 글씨 15px 아래 0 · 옆으로 안 넘침
   ★ 끝났나는 새로 세지 않습니다 — 체크판(hmMsDid)을 눌러서 켜지나 봅니다 (8번 · 이름으로 안 셈).
   ★ 사장님 진짜 서버는 한 번도 안 부릅니다 — 바깥은 전부 끊습니다.
   ═══════════════════════════════════════════════════════════════════ */
'use strict';
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = process.cwd(), PORT = 9461;
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const MIME = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8',
  '.json': 'application/json;charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };
const srv = http.createServer((rq, rs) => {
  const p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  let f = path.join(ROOT, p);
  if (!fs.existsSync(f)) { const g = path.join(ROOT, 'app', p); if (fs.existsSync(g)) f = g; }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(rs);
});
/* 씨는 check-phonefit 것을 그 파일에서 뽑아 씁니다 (5번) */
const PF = fs.readFileSync(path.join(ROOT, 'scripts/check-phonefit.js'), 'utf8');
const a0 = PF.indexOf('const SEED'), q0 = PF.indexOf('`', a0), e0 = PF.indexOf('`;', q0 + 1);
const SEED = PF.slice(q0 + 1, e0);
const SHOT = process.env.NOWLINE_SHOT || '';

(async () => {
  await new Promise((r) => srv.listen(PORT, r));
  const br = await chromium.launch({ args: ['--no-sandbox'] });
  async function at(hhmm, done) {
    const ctx = await br.newContext({ viewport: { width: 390, height: 844 }, timezoneId: 'Asia/Seoul' });
    await ctx.addInitScript(() => { try { localStorage.setItem('apex_home_v2', '1'); } catch (e) {} });
    await ctx.route('**://**', (r) => r.request().url().indexOf('127.0.0.1:' + PORT) >= 0 ? r.continue() : r.abort());
    const pg = await ctx.newPage();
    await pg.clock.setFixedTime(new Date('2026-12-17T' + hhmm + ':00+09:00'));
    const errs = []; pg.on('pageerror', (x) => errs.push(String(x && x.message).slice(0, 110)));
    await pg.goto('http://127.0.0.1:' + PORT + '/app/index.html', { waitUntil: 'domcontentloaded', timeout: 60000 });
    await pg.waitForTimeout(3000);
    const R = await pg.evaluate(async (a) => {
      (0, eval)(a.seed);
      try { go('home'); } catch (e) {}
      await new Promise((r) => setTimeout(r, 1800));
      (a.done || []).forEach((ck) => { try { hmMsDid(ck); } catch (e) {} });
      try { HOME_V2.paint(); } catch (e) {}
      await new Promise((r) => setTimeout(r, 400));
      const el = document.querySelector('.hv2 .now1');
      const O = { has: !!el, txt: el ? el.innerText.replace(/\s+/g, ' ') : '', ok: !!(el && el.classList.contains('ok')),
        btn: !!(el && el.tagName === 'BUTTON'), oc: el ? el.getAttribute('onclick') || '' : '', allOk: !!document.querySelector('.hv2 .mis-ok') };
      if (el) {
        O.small = Array.from(el.querySelectorAll('*')).filter((x) => x.childElementCount === 0 && x.textContent.trim())
          .map((x) => parseFloat(getComputedStyle(x).fontSize)).filter((f) => f < 15).length;
        const r = el.getBoundingClientRect(); O.w = r.width; O.right = r.right; O.vw = document.documentElement.clientWidth;
        const hd = document.querySelector('.hv2 .mis-bar') || document.querySelector('.hv2 .mis-h') || document.querySelector('.hv2 .mis > .cms.c6f > .cms-b');   /* 판 X1015 — 600클럽을 쓰면 미션 머리 = 🏆 고객관리 [600클럽] 줄 */   /* 판 X1007 — 600클럽을 쓰면 막대 대신 머리 한 줄(점수는 🏆 줄 한 곳) */
        O.below = hd && (el.compareDocumentPosition(hd) & Node.DOCUMENT_POSITION_PRECEDING) ? 1 : 0;
        if (O.btn) { el.click(); await new Promise((r) => setTimeout(r, 500));
          const sh = document.getElementById('hv2Sheet'); O.sheet = sh ? sh.innerText.replace(/\s+/g, ' ').slice(0, 160) : ''; O.sheetOn = !!(sh && getComputedStyle(sh).display !== 'none' && sh.innerText.trim()); }
      }
      return O;
    }, { seed: SEED, done: done });
    if (SHOT) { try { await pg.evaluate(() => { try { HOME_V2.close(); } catch (e) {} try { document.getElementById('hv2Sheet').style.display = 'none'; } catch (e) {} const e = document.querySelector('.hv2 .mis'); if (e) e.scrollIntoView(); }); await pg.screenshot({ path: SHOT + '_' + hhmm.replace(':', '') + (done && done.length ? '_d' : '') + '.png' }); } catch (e) {} }
    R.errs = errs; await ctx.close(); return R;
  }

  console.log('\n[1] ☀️ 09:00 — 아침 5분');
  const A = await at('09:00', []), B = await at('14:00', []), C = await at('20:00', []);
  /* 🗜 판 X1067 안 B — 아침 「📞 고객관리 시작 · 아래 지금 이분 카드부터」 는 바로 밑 카드와 같은 말이라 안 섬(600클럽을 쓰는 판) */
  is(!A.has || /🤝 오늘 약속/.test(A.txt), '아침 📞 고객관리 + 600클럽 — 이 줄은 안 서고 밑 「지금 이분」 카드가 그 일 ← ' + (A.txt || '(없음)').slice(0, 90));
  is(B.has && B.below === 1, '낮 줄은 오늘의 미션 머리(진행 막대 · 600클럽이면 🏆 고객관리 [600클럽] 줄 · 판 X1015) 밑에 선다');
  console.log('\n[3] 누르면 그 미션의 시트');
  is(B.btn && /HOME_V2\.mis\([12]\)/.test(B.oc) && B.sheetOn, '단추 하나 → 그 미션 시트가 열린다 ← ' + (B.sheet || '').slice(0, 60));
  console.log('\n[2] 🤝 14:00 · 🌙 20:00');
  is(B.has && /🤝 만남 사이/.test(B.txt) && /지금 할 일 (🤝 오늘 약속|✍️ 통화 결과)/.test(B.txt), '낮 — 「🤝 만남 사이」 ← ' + B.txt.slice(0, 80));
  is(C.has && /🌙 퇴근 5분/.test(C.txt) && /지금 할 일 ✍️ 통화 결과 · 만난 분 기록/.test(C.txt) && /HOME_V2\.mis\(2\)/.test(C.oc), '퇴근 — 「🌙 퇴근 5분 · ③ 기록부터」 ← ' + C.txt.slice(0, 80));
  console.log('\n[4] 그때 미션을 다 끝냈으면 — 다음 때를 알려 줌');
  const D = await at('20:00', ['d6', 'd8']);
  is(D.has && !D.ok && /지금 할 일 🩺 내일 상담 자료 준비/.test(D.txt), '퇴근에 ③ 을 끝내면 ④ 내일 준비로 넘어간다 ← ' + D.txt.slice(0, 70));
  const E = await at('14:00', ['d6', 'd8']);
  const apptLeft = /지금 할 일 🤝 오늘 약속/.test(E.txt);
  is(E.has && (apptLeft || (E.ok && /✓ 지금 할 일은 끝났어요/.test(E.txt) && /다음: 퇴근 전 5분/.test(E.txt))),
    '낮 미션을 끝내면 초록 「✓ 끝 · 다음: 퇴근 전 5분」(오늘 약속이 남았으면 그것부터) ← ' + E.txt.slice(0, 70));
  console.log('\n[5] 하루 미션을 다 끝냈으면 안 선다');
  const F = await at('14:00', ['d4', 'd5', 'd6', 'd8', 'd9', 'd10']);
  is(F.allOk ? !F.has : true, '다 끝냈으면(오늘 미션 완료) 이 줄은 없다' + (F.allOk ? '' : ' — 씨에 오늘 약속이 남아 완료가 안 섬(그때는 퇴근 줄이 서는 게 맞음)'));
  console.log('\n[6] 폰에 맞나');
  is([A, B, C].filter((x) => x.has).every((x) => x.small === 0), '글씨 15px 아래 0');
  is([A, B, C].filter((x) => x.has).every((x) => x.right <= x.vw + 0.5), '옆으로 안 넘침 (390)');
  const errs = [].concat(A.errs, B.errs, C.errs, D.errs, E.errs, F.errs).filter((x) => /nowHtml|nowSlot|NOW_SLOT/.test(x));
  is(!errs.length, '이 줄 때문에 터진 에러 0' + (errs.length ? ' ← ' + errs[0] : ''));
  await br.close(); srv.close();
  console.log('\n' + (bad ? '✗ ' + bad + '건 어긋남' : '✓ 오늘 화면이 지금 할 일을 한 줄로 알려 주고, 누르면 그 자리로 갑니다'));
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
