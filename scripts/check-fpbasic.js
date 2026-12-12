/* check-fpbasic — 재무설계의 기초 교육 강의 덱 + 한 장 금융로드맵 (판 X813)

   사장님 말씀 (2026-12-09) 「이 자료와 재무설계 계산기를 통해서 교육강의자료를 만들거야. 전체적 디자인을 테마에 맞춰서
   전부 재수정해주고 내용도, 최근에 내용으로 업데이트하고 마지막에 한장으로 고객의 앞으로 금융로드맵정리를 만들어줘」.

   재는 것 (이름이 아니라 <b>눈에 보이는 결과</b>로 — CLAUDE.md 8번)
     [1] 같은 옷 — 토스 옷(pb-toss) · 색은 pb-theme.css 한 곳 · 인쇄 색은 ui.css · 밝은 화면 고정
     [2] 지어내지 않는다 — 장에 찍힌 통계마다 <b>그 장 바닥에 출처</b>가 선다(언론사 · 제목 · 날짜 · 주소) ·
         그림은 직접 그린 SVG 와 아이콘뿐(남의 캡처 · 사진 0) · 세금 말은 「요건 충족 시」 곁에만 · 보험 말 곁에 「심사 결과에 따릅니다」 ·
         인쇄에 tnum 없음(4-1번)
     [3] 모름 ≠ 0 — 로드맵에 숫자를 안 주면 금액이 하나도 안 선다 · 국민연금이 「모름」 이면 빈칸을 안 센다 · 다 주면 목표 − 국민연금 − 퇴직연금
     [4] 계산기 왕복 — 계산기 실행 걸음의 「한 장 금융로드맵」 이 고객 숫자를 그대로 넘기고, 로드맵의 「계산기 열기」 가 같은 숫자로 돌려준다
     [5] 발표자 보기 — 지금 장 · 다음 장 미리보기 · 묻는 말 노트가 서고, 두 창이 같이 넘어간다 · 움직임(animation · transition) 0
     [6] 인쇄 — 모든 장이 한 쪽씩(쪽 수 = 장 수) · 「로드맵만」 은 한 쪽
     [7] 넘침 — 어느 장도 글이 장 밖으로 안 샌다
     [8] 창 크기 — 폰 · 노트북 · 큰 화면에서 장이 창 안에 다 보이고, 채우기 판이 로드맵을 안 가린다
   ⚠ 글꼴(Pretendard CDN) 말고는 바깥을 부르지 않습니다 — 부르면 빨간불. */
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const F = 'app/재무설계/재무설계기초_강의.html';
const bad = [];
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad.push(m); };
const H = fs.readFileSync(path.join(ROOT, F), 'utf8');
const URL0 = 'file://' + path.join(ROOT, F);

console.log('[1] 같은 옷 (정적)');
is(/<html[^>]*class="[^"]*\bpb-toss\b/.test(H), 'html class="pb-toss"');
is(/href="pb-theme\.css"/.test(H) && /href="\.\.\/ui\.css"/.test(H), '색은 pb-theme.css · 인쇄 색은 ../ui.css 한 곳(5번)');
is(!/prefers-color-scheme:\s*dark|data-theme="dark"/.test(H), '밝은 화면 고정');
console.log('[2] 인쇄 숫자 (정적)');
const css = (H.match(/<style>([\s\S]*?)<\/style>/) || [, ''])[1];
const outScreen = css.replace(/@media screen\{[^{}]*(\{[^{}]*\}[^{}]*)*\}/g, '');
is(!/tnum|tabular-nums/.test(outScreen), '숫자 폭 맞춤(tnum)은 @media screen 안에만 — 인쇄 PDF 숫자가 안 사라진다(4-1번)');
is(!/@keyframes|animation\s*:|transition\s*:/.test(css), '움직임 0 — 발표자 미리보기 · 인쇄가 막히지 않는다');

(async () => {
  const { chromium } = require('playwright');
  const b = await chromium.launch(); const errs = [], outside = [];
  const ctx = await b.newContext();
  await ctx.route('**://**', r => { const u = r.request().url(); if (u.startsWith('file:') || u.startsWith('data:')) return r.continue(); if (/cdn\.jsdelivr\.net\/gh\/orioncactus\/pretendard/.test(u)) return r.abort(); outside.push(u); r.abort(); });
  const open = async (u, vp) => { const p = await ctx.newPage(); if (vp) await p.setViewportSize(vp); p.on('pageerror', e => errs.push(e.message)); await p.goto(u); await p.waitForTimeout(300); return p; };

  console.log('[2] 지어내지 않는다');
  const p = await open(URL0, { width: 1600, height: 956 });
  const r2 = await p.evaluate(() => {
    const E = window.EDU, out = { miss: [], noSrc: [], srcBad: [], N: E.SL.length };
    Object.keys(E.SRC).forEach(k => { const s = E.SRC[k]; if (!s.o || !s.t || !/^https:\/\//.test(s.u)) out.srcBad.push(k); });
    Object.keys(E.STAT).forEach(k => { if (!E.SRC[E.STAT[k].s]) out.noSrc.push(k); });
    E.SL.forEach((s, j) => { if (!s.b) return; const used = [...String(s.b).matchAll(/st\('(\w+)'\)/g)].map(m => m[1]);
      /* 그림 함수가 쓰는 통계도 셉니다 */
      ['lifeBar', 'gapSVG', 'medSVG'].forEach(fn => { if (String(s.b).includes(fn + '(')) [...String(window[fn]).matchAll(/st\('(\w+)'\)/g)].forEach(m => used.push(m[1])); });
      const cites = [].concat(s.src || []); used.forEach(k => { if (!cites.includes(E.STAT[k].s)) out.miss.push((j + 1) + '장:' + k); });
      /* 바닥에 실제로 출처가 찍혔나 */
      if (used.length) { const sl = document.querySelector(`#deck .sl[data-j="${j}"] .ft .src`); if (!sl || !/출처 · /.test(sl.textContent) || !sl.querySelector('a[href^="https://"]')) out.miss.push((j + 1) + '장: 바닥 출처 없음'); } });
    const imgs = [...document.querySelectorAll('#deck img')].filter(i => !/^data:image\/png;base64,/.test(i.getAttribute('src')));
    out.extImg = imgs.length; out.svg = document.querySelectorAll('#deck svg').length;
    const txt = [...document.querySelectorAll('#deck .sl')].map(e => e.textContent).join('\n');   /* 안 보이는 장도 — innerText 는 지금 장만 줍니다 */
    out.taxBad = [...txt.matchAll(/세제 혜택|세금 혜택/g)].filter(m => !/요건 충족 시/.test(txt.slice(Math.max(0, m.index - 60), m.index + 60))).length;
    out.taxN = (txt.match(/세제 혜택|세금 혜택/g) || []).length;
    out.ins = [...txt.matchAll(/보험료|보장/g)].length; out.sim = (txt.match(/심사 결과에 따릅니다/g) || []).length;
    out.rateWord = /세율 \d|한도 \d|\d+만원까지 비과세/.test(txt);
    return out; });
  is(r2.srcBad.length === 0, '출처 표 — 모든 출처에 언론사 · 제목 · https 주소 ' + r2.srcBad.join(','));
  is(r2.noSrc.length === 0, '통계 표 — 모든 숫자가 출처 하나를 가리킨다 ' + r2.noSrc.join(','));
  is(r2.miss.length === 0, '장에 찍힌 통계마다 그 장 바닥에 출처가 선다 ' + r2.miss.join(', '));
  is(r2.extImg === 0 && r2.svg >= 10, `그림은 직접 그린 SVG(${r2.svg}개)와 아이콘뿐 — 캡처 · 사진 0(9번)`);
  is(r2.taxN > 0 && r2.taxBad === 0, `세금 혜택 말(${r2.taxN}곳)은 모두 「요건 충족 시」 곁에(2번)`);
  is(!r2.rateWord, '세율 · 한도 · 비과세 금액 숫자 0(2번)');
  is(r2.sim >= 3, `「심사 결과에 따릅니다」 ${r2.sim}곳(보장 · 로드맵 · 출처 장)`);

  console.log('[3] 모름 ≠ 0');
  const road = async q => { const pp = await open(URL0 + '?go=road' + q, { width: 1600, height: 956 }); const t = await pp.evaluate(() => document.querySelector('#deck .sl.rmsl.on') ? document.querySelector('#deck .sl.rmsl').innerText : null); await pp.close(); return t; };
  const t0 = await road('');
  is(t0 && !/\d[\d,]*만원/.test(t0) && /모름/.test(t0), '숫자를 안 주면 로드맵에 금액이 하나도 안 서고 「모름」 이 선다');
  const t1 = await road('&age=40&rage=60&goal=300&spend=400');
  is(/1,200만원 ~ 2,400만원/.test(t1) && /국민연금 예상액이 모름/.test(t1) && !/빈칸<\/b>|월 \d+만원 빈칸/.test(t1), '생활비만 알면 비상금(3~6개월)만 · 국민연금이 모름이면 빈칸을 안 센다');
  const t2 = await road('&age=40&rage=60&goal=300&nps=110&retp=40&kid=9');
  is(/월 150만원 빈칸/.test(t2) && /대학까지 10년/.test(t2) && /은퇴까지 20년/.test(t2), '다 알면 목표 300 − 국민연금 110 − 퇴직연금 40 = 월 150만원 · 대학까지 · 은퇴까지 해 수');

  console.log('[4] 계산기 왕복');
  const pc = await open('file://' + path.join(ROOT, 'app/재무설계/계산기.html') + '?age=45&rage=62&goal=280&kid=12&income=600&spend=380&nps=95', { width: 1366, height: 900 });
  await pc.click('[data-step="3"]'); await pc.waitForTimeout(200);
  const href = await pc.evaluate(() => { const a = [...document.querySelectorAll('.pane.on a')].find(x => /재무설계기초_강의\.html\?go=road/.test(x.getAttribute('href') || '')); return a ? a.getAttribute('href') : null; });
  is(href && /age=45/.test(href) && /rage=62/.test(href) && /goal=280/.test(href) && /nps=95/.test(href) && !/retp=/.test(href), '계산기 실행 걸음 → 「한 장 금융로드맵」 이 고객 숫자를 넘긴다(모르는 퇴직연금은 안 보냄) ' + href);
  if (href) {
    const pr = await open('file://' + path.join(ROOT, 'app/재무설계/') + href, { width: 1600, height: 956 });
    const got = await pr.evaluate(() => ({ on: !!document.querySelector('#deck .sl.rmsl.on'), R: window.EDU.R, back: window.EDU.calcUrl() }));
    is(got.on && got.R.age === 45 && got.R.goal === 280 && got.R.nps === 95 && got.R.retp === null, '로드맵 장이 열리고 그 숫자로 선다 · 모르는 값은 null');
    is(/age=45/.test(got.back) && /spend=380/.test(got.back) && !/retp/.test(got.back), '로드맵 → 계산기 열기가 같은 숫자로 돌려준다 ' + got.back);
    /* 채우기 판 — 칸을 고치면 장이 바로 다시 선다 */
    await pr.click('#rmBtn'); await pr.fill('#rmForm input[data-f="retp"]', '35'); await pr.waitForTimeout(100);
    const t3 = await pr.evaluate(() => document.querySelector('#deck .sl.rmsl').innerText);
    is(/월 150만원 빈칸/.test(t3), '채우기 판에서 퇴직연금 35 를 넣으면 280 − 95 − 35 = 월 150만원 빈칸이 바로 선다');
    await pr.close();
  }

  console.log('[5] 발표자 보기');
  const pa = await open(URL0, { width: 1600, height: 956 });
  const pp = await open(URL0 + '?presenter=1&i=3', { width: 1280, height: 800 });
  const pv = await pp.evaluate(() => ({ pv: document.querySelectorAll('#pres .pv .sl').length, note: !!document.querySelector('#pres .nt b'), lab: document.querySelector('#pres .lab').textContent }));
  is(pv.pv === 2 && pv.note && /^지금 · 4 \//.test(pv.lab), '지금 장 · 다음 장 미리보기 · 묻는 말 노트 ' + JSON.stringify(pv));
  await pa.evaluate(() => window.EDU.go(9)); await pp.waitForTimeout(300);
  const fol = await pp.evaluate(() => window.EDU.S.i);
  is(fol === 9, '청중 창에서 넘기면 발표자 창이 따라온다 (10장)');
  const noMove = await pa.evaluate(() => [...document.querySelectorAll('#deck *')].filter(e => { const c = getComputedStyle(e); return c.animationName !== 'none' || parseFloat(c.transitionDuration) > 0; }).length);
  is(noMove === 0, '움직이는 요소 0');

  console.log('[6] 인쇄');
  await pa.emulateMedia({ media: 'print' });
  const pdf = await pa.pdf({ preferCSSPageSize: true, printBackground: true });
  const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  is(pages === r2.N, `모든 장이 한 쪽씩 — ${pages}쪽 / ${r2.N}장`);
  await pa.evaluate(() => { document.body.classList.add('only-road'); });
  const pdf2 = await pa.pdf({ preferCSSPageSize: true, printBackground: true });
  const pages2 = (pdf2.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  is(pages2 === 1, `로드맵만 인쇄 — ${pages2}쪽`);
  await pa.emulateMedia({ media: 'screen' });

  console.log('[7] 넘침');
  for (const q of ['', '?age=42&rage=60&kid=9&houseY=3&income=650&spend=420&goal=300&nps=110&retp=40&st_emerg=ok&st_ret=no']) {
    const po = await open(URL0 + q, { width: 1600, height: 956 });
    const ov = await po.evaluate(() => { const r = []; document.querySelectorAll('#deck .sl').forEach(sl => { sl.style.display = 'block'; const sb = sl.getBoundingClientRect(); sl.querySelectorAll('*').forEach(e => { const x = e.getBoundingClientRect(); if (x.width && (x.bottom > sb.bottom + 1 || x.right > sb.right + 1)) r.push((+sl.dataset.j + 1) + '장 ' + e.tagName); }); sl.style.display = ''; });
      /* 로드맵 — 아래 두 칸이 바닥글과 겹치지 않나 */
      const rm = document.querySelector('#deck .sl.rmsl'); rm.style.display = 'block'; const low = rm.querySelector('.low').getBoundingClientRect(), ft = rm.querySelector('.ft').getBoundingClientRect(); if (low.bottom > ft.top) r.push('로드맵 아래 칸이 바닥글과 겹침'); rm.style.display = '';
      return r.slice(0, 8); });
    is(ov.length === 0, '장 밖으로 새는 글 0 ' + (q ? '(숫자 넣은 로드맵)' : '(빈 로드맵)') + ' ' + ov.join(', '));
    await po.close();
  }

  console.log('[8] 창 크기마다 장이 다 보이나');
  /* 처음에 격자 가운데(place-items)로 두었더니 1600px 장이 창보다 넓으면 왼쪽에 붙은 채 줄어 — 폰에서는 장이 아예 안 보였고
     노트북에서는 오른쪽이 잘렸습니다. 점검 [7] 은 장 「안」 만 봐서 못 잡았습니다(8번). 이제 장이 창 안에 다 들어오나를 잽니다 */
  for (const vp of [{ width: 390, height: 844 }, { width: 1366, height: 768 }, { width: 1920, height: 1080 }]) {
    const pw = await open(URL0 + '?go=road&age=42', vp);
    const inView = async () => pw.evaluate(() => { const r = document.querySelector('#deck .sl.on').getBoundingClientRect(), f = document.getElementById('rmForm'), fr = f.hidden ? null : f.getBoundingClientRect();
      return { ok: r.width > 100 && r.left >= -1 && r.top >= 55 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1, covered: fr && innerWidth > 760 ? r.right > fr.left + 1 : false, r: [r.left, r.top, r.right, r.bottom].map(Math.round) }; });
    const a = await inView();
    is(a.ok, `${vp.width}×${vp.height} — 장이 창 안에 다 보인다 ` + JSON.stringify(a.r));
    if (vp.width > 760) { await pw.click('#rmBtn'); await pw.waitForTimeout(100); const c = await inView();
      is(c.ok && !c.covered, `${vp.width}×${vp.height} — 「고객 숫자 채우기」 판을 열어도 로드맵이 안 가려진다 ` + JSON.stringify(c.r)); }
    await pw.close();
  }

  console.log('[9] 로드맵 시간 띠 — 이름표가 겹치지 않나');
  /* 2026-12-10 라이브에서 찍어 보니 막내 대학(60세)과 은퇴(60세)가 한 자리에 겹쳐 「막내 은퇴 무렵」 처럼 읽혔고,
     「몇 년 뒤」 칸에 해(2029)를 적으면 2071세에 집이 서서 「100세」 와 「2071세」 가 포개졌습니다. [7] 은 장 밖만 봐서 못 잡았습니다 */
  for (const q of ['age=42&rage=60&kid=1&houseY=2029&goal=300&nps=110', 'age=35&rage=65&kid=3&houseY=60', 'age=58&rage=60&kid=17&houseY=1']) {
    const pt = await open(URL0 + '?go=road&' + q, { width: 1600, height: 956 });
    const t = await pt.evaluate(() => { const T = [...document.querySelectorAll('#deck .sl.on .tl svg text')].map(e => { const r = e.getBoundingClientRect(); return { s: e.textContent, l: r.left, r: r.right, t: r.top, b: r.bottom }; });
      const hit = []; for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) { const A = T[i], B = T[j]; if (A.l < B.r - 1 && B.l < A.r - 1 && A.t < B.b - 1 && B.t < A.b - 1) hit.push(A.s + '↔' + B.s); }
      const big = T.filter(o => /^\d+세$/.test(o.s) && parseInt(o.s) > 100).map(o => o.s);
      return { hit, big, house: document.querySelectorAll('#deck .sl.on .seven .when')[2].textContent }; });
    is(t.hit.length === 0 && t.big.length === 0, `이름표 겹침 0 · 100세 넘는 표 0 (${q}) ` + JSON.stringify(t.hit.concat(t.big)));
    if (/houseY=2029/.test(q)) is(/^2029년 · \d+년 뒤$/.test(t.house), '「몇 년 뒤」 칸에 해를 적어도 몇 년 뒤로 읽는다 — ' + t.house);
    await pt.close();
  }

  is(errs.length === 0, '화면 오류 0 ' + (errs.length ? JSON.stringify(errs.slice(0, 3)) : ''));
  is(outside.length === 0, '바깥 부름 0 (글꼴 제외) ' + outside.slice(0, 3).join(' '));
  await b.close();
  console.log(bad.length ? `\n✗ ${bad.length}개 어긋남` : '\n교육 강의 덱 점검 통과');
  process.exit(bad.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
