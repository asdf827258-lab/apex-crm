/* 🧭 보장 전·후 — 네 걸음 메뉴 · 판 X506 (app/ba-steps.js)

   사장님 말씀 2026-11-19 「담보 수정하는게 너무 복잡해 더 보기 쉽게해 전체적인 메뉴도」 → 11-20 「응 이제 그 다음거 해」.
   위 띠 누를 것 17개 → ① 고객 ② 지금 보험 ③ 바꿀 것 ④ 보여주기 + 💾 저장 ▾ · 🧰 도구 ▾.

   보는 것
     [1] 위 띠 — 늘 보이는 누를 것 6개(걸음 4 · 저장 · 도구) · ★★ 예전 17가지가 하나도 안 없어졌다(어디에 있는지 하나하나)
     [2] 걸음마다 그 칸만 보인다 · 「한 장으로 다 보기」 는 예전처럼 전부
     [3] ★ 인쇄는 걸음과 상관없이 ①②③ 칸이 다 나온다(④ 단추 칸은 안 나옴)
     [4] 띠가 지금 자리를 말한다 — 보여주기 화면이면 ④ · 요청서면 ③ · 걸음마다 건수(45세 · 4건 · 새 2건)
     [5] 「다음 →」 로 ①→④ 끝까지 · ② 계약 카드의 「담보 고치기로 ▸」 는 ③ 으로 넘어간다
     [6] 📚 보는 자료 줄 그대로 · 더보기 안 「한 장으로 다 보기」  (11-29 main 합칠 때 저장 ▾ · 도구 ▾ 는 뺌)
     [7] 폰 390 — 옆으로 안 밀림 · 띠 단추 44px · 보내는 요청 0 · 오류 0                            */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = process.cwd();
const srv = http.createServer((rq, rs) => {
  let p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  let f = path.join(ROOT, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': /\.js$/.test(f) ? 'text/javascript; charset=utf-8' : 'text/html; charset=utf-8' });
  fs.createReadStream(f).pipe(rs);
});
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = (t) => console.log('\n' + t);

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const port = srv.address().port;
  const br = await chromium.launch();
  const pg = await br.newPage({ viewport: { width: 1360, height: 900 } }); await pg.addInitScript(() => { window.BA_UI = 'pro'; });   /* 판 X746 — 이 자는 예전 네 걸음(자세히) 화면을 잽니다 · 작업대는 check-bawork */
  const errs = [], out = []; pg.on('pageerror', e => errs.push(e.message));
  pg.on('request', q => { if (q.method() !== 'GET') out.push(q.method() + ' ' + q.url()); });
  await pg.route('**://**', r => /^http:\/\/127\.0\.0\.1/.test(r.request().url()) ? r.continue() : r.abort());
  await pg.goto('http://127.0.0.1:' + port + '/app/ba.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForTimeout(800);
  await pg.evaluate(() => { localStorage.clear(); window.confirm = () => true; doSample(); go('edit'); });
  await pg.waitForTimeout(200);
  const vis = () => pg.evaluate(() => [].filter.call(document.querySelectorAll('#bsMain .card'), c => c.offsetParent).map(c => (c.querySelector('h2') || { textContent: '' }).textContent.replace(/\s+/g, ' ').trim()));

  head('[1] 위 띠 — 늘 보이는 것 · 예전 17가지');
  const bar = await pg.evaluate(() => {
    const b = document.querySelector('.bar'), shown = [].filter.call(b.querySelectorAll('button'), x => x.offsetParent && !x.closest('.moreBox'));
    return { n: shown.length, t: shown.map(x => x.textContent.replace(/\s+/g, ' ').trim()) };
  });
  is(/① 고객/.test(bar.t[0]) && /② 지금 보험/.test(bar.t[1]) && /③ 바꿀 것/.test(bar.t[2]) && /④ 보여주기/.test(bar.t[3]), '탭 셋(만들기 · 보여주기 · 요청서) 자리에 네 걸음 — ' + bar.t.slice(0, 4).join(' / '));
  /* ★ 11-29 main 을 합치며 — 사장님이 다른 판에서 「딱 보이게」 하신 단추는 네 걸음이 숨기지 않는다(X534 · X541 · X556 · X578) */
  /* 판 X787 (2026-12-08 「윤시현의 두뇌랑 AI제안서요약 / 카카오톡용 요약 이렇게만 만들자 다른 보장분석도구는 필요없어」) —
     📑 AI 리포트는 걷고 🧠 제안서 설명자료는 「📄 제안서 요약」 이 됨 · 그 자리 첫 단추는 🧠 윤시현의 두뇌 · 상담 방향 */
  const KEEP = ['윤시현의 두뇌 · 상담 방향', '제안서 요약', '엑셀로 내려받기', '담보별 분리자료', '고객 365일', '파일로 저장', '최종 보고서', '인쇄 (가로)'];
  /* ⚠ 전에는 <b>붙박이 띠(.bar) 안</b>에서만 찾았습니다. 판 X712 에서 사장님 말씀
     「메뉴 숨기지말고 다 보여주고 <b>칸 재배치해</b>」 에 따라 이 단추들이
     「📤 내보내기」·「💾 저장·불러오기」·「🧠 더 깊이」 묶음으로 내려가자 「안 보임」
     이라고 울었습니다 — <b>더 잘 보이는 자리</b>로 옮겼는데 말입니다.
     ★ 지킬 것은 「<b>그 단추가 숨지 않고 보이나</b>」 이지 「어느 상자 안에 있나」 가
       아닙니다. 그래서 <b>화면에 실제로 서 있는 단추 전부</b>에서 찾습니다 (8번).
       지우거나 뚜껑에 넣으면 <b>그대로 웁니다</b> — 느슨해지지 않았습니다. */
  const shownAll = await pg.evaluate(() => [].slice.call(document.querySelectorAll('button'))
    .filter(b => b.offsetParent !== null && !b.closest('.moreBox'))
    .map(b => (b.textContent || '').replace(/\s+/g, ' ').trim()));
  const lost = KEEP.filter(k => !shownAll.some(t => t.indexOf(k) >= 0));
  is(lost.length === 0, '★ main 이 세운 단추는 그대로 보인다' + (lost.length ? ' — 안 보임: ' + lost.join(' · ') : ' (' + KEEP.length + '개)'));
  is(!bar.t.some(t => /✍ 만들기|👤 고객에게 보여주기/.test(t)), '옛 탭 셋은 숨김(id 는 남음)');
  /* 예전 띠의 17가지 — 무엇을 부르는지(onclick)로 찾는다. 위 띠 상자 안이든 걸음 칸 안이든 */
  const OLD = [['✍ 만들기', "bsGo(1)"], ['👤 고객에게 보여주기', "go('show')"], ['📋 가입설계 요청서', "go('req')"],
    ['📋 자동 보장분석', "showPanel('fit')"], ['🧠 윤시현의 두뇌', "showPanel('brain')"], ['💾 고객 365일에 저장', 'baSaveToClient()'],
    ['💾 파일로 저장', 'doSave()'], ['📄 최종 보고서', 'frPrint()'], ['🖨 인쇄 · PDF', 'window.print()'], ['💬 요약 한 장 이미지', 'frImage()'],
    ['📘 사용방법', "showPanel('guide')"], ['🎓 보장분석 기준', "showPanel('study')"], ['👥 연령대별 기준', "showPanel('age')"],
    ['📂 불러오기', "getElementById('loadFile').click()"], ['예시 채우기', 'doSample()'], ['전부 지우기', 'doReset()'],
    /* ⚠ 여기 <b>['⋯ 더보기 (→ 도구 ▾)', 'barMore()']</b> 이 있었습니다. 판 X712 에서
       사장님 말씀 「<b>메뉴 숨기지말고 다 보여주고</b>」 에 따라 <b>뚜껑을 없앴으므로</b>
       그 길은 이제 없습니다 — 없어진 것이 아니라 <b>덮을 것이 없어진</b> 것입니다.
       ★ 뚜껑이 지키던 것은 「그 안의 여섯에 닿을 수 있나」 였습니다. 그래서 그 자리에
         <b>뚜껑 안에 있던 나머지 둘</b>을 넣습니다 — 이 목록이 여섯을 전부 덮어
         <b>전보다 세집니다</b>(넷은 이미 위에 있습니다). */
    ['📊 엑셀 — 이름 그대로', 'baXlGo(1)'], ['📜 한 장으로 다 보기', 'bsAllToggle()']];
  /* ⚠ 이 자는 <b>부르는 함수 이름</b>으로 길을 찾습니다. 판 X717 에서 🧠 두뇌 · 기준
     선반 여섯을 BK_SHELF 표 한 곳에서 세우며 단추가 showPanel('brain') 대신
     <b>bkGo('brain')</b> 을 부르게 되자, 네 자리가 <b>「빠짐」</b> 이라고 울었습니다 —
     단추는 그 자리에 그대로 있고 눌리는데 말입니다.
     ★ bkGo 는 showPanel 과 <b>같은 칸을 엽니다</b>. 다른 점은 같은 칸을 다시 눌러도
       <b>닫히지 않고</b> 맨 위로만 간다는 것뿐입니다(길을 지우지 않으려고 그랬습니다).
     ★ 그래서 <b>둘 다 받습니다</b>. 지킬 것은 「그 칸으로 가는 길이 있나」 이지
       <b>어느 함수를 부르나</b>가 아닙니다 (8번 · 사장님 말씀 「함수를 지우지 마십시오」).
     ⚠ 넓히되 <b>느슨하게는 안 합니다</b> — 칸 이름(brain · guide · study · age)이
       그대로 들어 있어야 통과합니다. 단추를 지우면 여전히 웁니다. */
  const ALT = (sel) => { const m = String(sel).match(/showPanel\('([a-z]+)'\)/);
    return m ? [sel, "bkGo('" + m[1] + "')"] : [sel]; };
  /* 판 X796 — 사장님 말씀 2026-12-09 「윤시현의 두뇌 상담방향 이거 하나로 … 나머지는 모두 지우고」 · 「카톡판 그림은,
     너무 허접해」. 셋은 <b>자리를 넘겨받은 곳</b>으로 간다 — 🧠 두뇌 · 말하기와 👥 연령대별 기준은 🧠 윤시현의 두뇌
     (도우미 · bapd:brain — 연령대 글은 AGE_GUIDE 를 그대로 읽는다), 💬 요약 한 장 이미지는 💬 카톡 정리(btkOpen).
     ⚠ 느슨하게 안 한다 — 넘겨받은 곳의 부름이 <b>그대로</b> 있어야 통과하고, 그 단추를 지우면 여전히 운다. */
  const MOVED = { "showPanel('brain')": "bapd:brain", "showPanel('age')": "bapd:brain", 'frImage()': 'btkOpen()' };
  const OLD2 = OLD.map(o => [o[0], ALT(o[1]).concat(MOVED[o[1]] ? [MOVED[o[1]]] : [])]);
  const miss = await pg.evaluate(O => O.filter(o => !o[1].some(sel =>
    [].some.call(document.querySelectorAll('[onclick]'), e => (e.getAttribute('onclick') || '').indexOf(sel) >= 0)
  )).map(o => o[0]), OLD2);
  is(miss.length === 0, '★★ 예전 17가지가 전부 아직 누를 자리가 있다' + (miss.length ? ' — 빠짐: ' + miss.join(' · ') : ''));

  head('[2] 걸음마다 그 칸만');
  /* 🎨 판 X675 — 걸음 ③ 맨 위에 <b>★ 전 · 후 한 장에서 적기</b> 가 섰습니다 (사장님 말씀
     2026-12-02 「한장에서, 쉽게 보장분석 전후 입력할 수 있도록해」). 수까지 세는 자라
     목록에 알려 줍니다 — <b>수를 세는 힘은 그대로</b> 둡니다(칸이 엉뚱한 걸음에 새면 웁니다). */
  const want = { 1: ['고객 · 가족'], 2: ['기존 보험', '자동 보장분석', '숨은'], 3: ['전 · 후 한 장', '추가 보험', '담보 고치기', '납입 보험료', '표준 담보표', '치료 기준', '가입설계 요청서'], 4: ['보여주기'] };
  for (const s of [1, 2, 3, 4]) {
    await pg.click('#bsSteps button[data-s="' + s + '"]'); await pg.waitForTimeout(120);
    const v = await vis();
    const ok = want[s].every(w => v.some(t => t.indexOf(w) >= 0)) && v.length === want[s].length;
    is(ok, s + ' 걸음 — ' + v.map(t => t.slice(0, 12)).join(' / '));
    /* 걸음 화면에만 서는 칸(자동 보장분석 · 요청서 · ④ 단추 · 다음 →)은 「한 장으로 다 보기」 로 재는 check-read 가 못 본다 — 여기서 잰다 */
    const tiny = await pg.evaluate(() => [].filter.call(document.querySelectorAll('#bsMain .bs-fit button, #bsMain .bs-sec[data-s="4"] button, .bs-next button'),
      b => b.offsetParent && Math.round(b.getBoundingClientRect().height) < 44).map(b => b.textContent.trim().slice(0, 12)));
    is(tiny.length === 0, '  ' + s + ' 걸음에만 서는 단추 44px 아래 0개' + (tiny.length ? ' — ' + tiny.join(' / ') : ''));
  }
  await pg.evaluate(() => bsAllToggle()); await pg.waitForTimeout(120);
  const all = await vis();
  is(all.length === 8 && !all.some(t => /^4 ?보여주기|자동 보장분석|가입설계 요청서/.test(t)), '「한 장으로 다 보기」 — 예전 칸 ' + all.length + '개 그대로(④ 단추 칸 · 걸음 길잡이 칸 둘은 빼고 — 예전 높이를 안 넘게)');
  is(await pg.evaluate(() => document.getElementById('bsAllBtn').textContent.indexOf('네 걸음') >= 0), '도구 ▾ 단추가 「네 걸음으로 나눠 보기」 로 바뀐다');
  await pg.evaluate(() => bsAllToggle());

  head('[3] 인쇄는 전부');
  await pg.click('#bsSteps button[data-s="1"]');
  await pg.emulateMedia({ media: 'print' });
  const pr = await pg.evaluate(() => [].map.call(document.querySelectorAll('#bsMain .bs-sec'), e => e.getAttribute('data-s') + ':' + getComputedStyle(e).display));
  is(pr.join(',') === '1:block,2:block,3:block,4:none', '① 걸음에서 인쇄해도 ①②③ 다 나옴 · ④ 단추 칸은 안 나옴 — ' + pr.join(' '));
  await pg.emulateMedia({ media: 'screen' });

  head('[4] 띠가 지금 자리를 말한다');
  const lab = await pg.evaluate(() => [].map.call(document.querySelectorAll('#bsSteps button'), b => b.textContent.replace(/\s+/g, ' ').trim()));
  is(/45세/.test(lab[0]) && /4건/.test(lab[1]) && /새 2건/.test(lab[2]), '걸음마다 건수 — ' + lab.join(' / '));
  const on = async () => pg.evaluate(() => { const b = document.querySelector('#bsSteps button.on'); return b ? b.getAttribute('data-s') : '-'; });
  await pg.evaluate(() => go('show')); await pg.waitForTimeout(150);
  is(await on() === '4', '노트북 보여주기 화면이면 ④ 가 켜진다');
  await pg.keyboard.press('Escape').catch(() => {});
  await pg.evaluate(() => go('req')); await pg.waitForTimeout(150);
  is(await on() === '3', '가입설계 요청서면 ③ 이 켜진다');
  await pg.evaluate(() => { showPanel('brain'); go('edit'); }); await pg.waitForTimeout(150);
  is(await on() === '-', '두뇌 같은 판을 열면 아무 걸음도 안 켜진다');
  await pg.evaluate(() => bsGo(1)); await pg.waitForTimeout(100);
  is(await pg.evaluate(() => !S.panel && S.mode === 'edit'), '걸음을 누르면 판이 닫히고 만들기로 돌아온다');

  head('[5] 다음 → 로 끝까지 · 걸음을 건너는 길');
  const seen = [];
  for (let n = 0; n < 4; n++) { seen.push(await on()); const nx = await pg.$('.bs-next .btn:not(.n)'); if (!nx) break; await nx.click(); await pg.waitForTimeout(100); }
  is(seen.join('') === '1234', '「다음 →」 만 눌러 ① → ④ — ' + seen.join('→'));
  is(!(await pg.$('.bs-next .btn:not(.n)')), '④ 에는 「다음」 이 없다');
  await pg.evaluate(() => bsGo(2)); await pg.waitForTimeout(100);
  await pg.evaluate(() => { S.polOpen[S.before[2].id] = true; save(); render(); });
  await pg.click('.pol.open .padshut'); await pg.waitForTimeout(200);
  is(await pg.evaluate(() => bsStep() === 3 && beCur().i === 2 && beCur().sd === 'before'), '② 계약 카드 「담보 고치기로 ▸」 → ③ 으로 넘어가 그 계약이 골라진다');
  await pg.evaluate(() => beOld()); await pg.waitForTimeout(150);
  is(await pg.evaluate(() => bsStep() === 2 && !!document.querySelector('.pol.open .pad, .pol.open .qk')), '「읽어 온 금액 고치기」 → ② 로 돌아가 그 계약 담보판이 펴진다');

  head('[6] 📚 보는 자료 줄 그대로');
  const doc = await pg.evaluate(() => { const d = document.getElementById('baDocBar'); return d ? [].map.call(d.querySelectorAll('button'), b => b.textContent.trim()).join(' / ') : ''; });
  is(/자동 보장분석/.test(doc) && /보장분석 기준/.test(doc) && !/연령대별|두뇌 · 말하기/.test(doc), '두 번째 줄(자동 보장분석 · 기준) 그대로 · 두뇌 · 연령대는 🧠 두뇌 하나로 (판 X796) — ' + doc.slice(0, 60));
  /* ⚠ 전에는 <b>⋯ 더보기를 눌러 열고</b> 그 안에 📜 한 장으로 다 보기가 있나를 봤습니다.
     판 X712 에서 사장님 말씀 「<b>메뉴 숨기지말고 다 보여주고</b>」 에 따라 <b>뚜껑을
     없앴으므로</b> 이제 눌러 열 것이 없습니다.
     ★ 지킬 것은 「그 단추에 <b>닿을 수 있나</b>」 입니다 — 이제 <b>열지 않고 바로</b>
       서 있는지를 봅니다. 뚜껑에 도로 넣으면 그대로 웁니다 — 더 센 조건입니다 (8번). */
  const one = await pg.evaluate(() => { const b = document.getElementById('bsAllBtn');
    return !!(b && b.offsetParent && !b.closest('.moreBox')); });
  is(one, '📜 한 장으로 다 보기가 <b>뚜껑 없이 바로</b> 서 있다');

  head('[7] 폰 · 44px · 조용함');
  await pg.setViewportSize({ width: 390, height: 844 }); await pg.evaluate(() => bsGo(2)); await pg.waitForTimeout(200);
  const ph = await pg.evaluate(() => ({ bar: Math.round(document.querySelector('.bar').getBoundingClientRect().height), w: document.documentElement.scrollWidth,
    tap: [].filter.call(document.querySelectorAll('.bar button'), b => b.offsetParent && !b.closest('.moreBox') && Math.round(b.getBoundingClientRect().height) < 44).length }));
  console.log('    폰 위 띠 ' + ph.bar + 'px (main 의 단추를 그대로 두어 높이는 main 이 정함)');
  is(ph.w <= 390, '옆으로 안 밀림 — ' + ph.w);
  is(ph.tap === 0, '띠 단추 44px 아래 0개');
  is(out.length === 0, '보내는 요청 0' + (out.length ? ' — ' + out.slice(0, 2).join(' / ') : ''));
  is(errs.length === 0, '오류 0' + (errs.length ? ' — ' + errs.join(' / ') : ''));

  await br.close(); srv.close();
  console.log('\n' + (bad ? '✗ ' + bad + '개 빨간불' : '네 걸음 메뉴 점검 통과'));
  process.exit(bad ? 1 : 0);
})().catch(e => { console.log('ERR', e.message); process.exit(1); });
