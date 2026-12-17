/* 판 X987 — 👨‍👩‍👧 가족 설계 상담자료가 보장분석 상담자료 안에서 제대로 서는가.

   사장님 말씀 (2026-12-16) 「고객의 상황별로, 생활비로 가족 아까 피피티 만들었던걸 다듬어서
   상담자료로 HTML 로 만들거야. 내 보장분석 상담자료 메뉴에 있고, 자연스럽게 내가 원하는 방향으로
   돈의길과 합쳐서 상담하고 싶어.」

   보는 것 — 눈에 보이는 결과로 잽니다 (8번)
     [1] 보장분석 상담자료 ☰ 메뉴에서 눌러 열린다 · 덱이 그 위에 덮인다 (자리를 안 옮긴다)
     [2] 첫 PPT 흐름 그대로 — 먼저 봅니다 → 돈의 길 → 돈의 순서 → 가장 → 배치도 … → 맺음 · 15장 이내
     [3] 월급날 순서가 「대출 → 생활비 → 보험 → 저축·연금」
     [4] 상황 고르기가 숫자를 바꾼다 (50대 가장 → 가장 나이 50)
     [5] 아무것도 저장하지 않는다 — 이름 · 생활비를 바꿔도 저장칸이 그대로
     [6] 「← 보장분석」 으로 걷으면 보장분석 덱이 그대로 남아 있다
     [7] 장마다 「심사 결과 · 약관」 꼬리글이 있다 (1 · 2번)                     */
const { chromium } = require('playwright');
const http = require('http'); const fs = require('fs'); const path = require('path');
const ROOT = process.cwd(), PORT = 8873;
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}).listen(PORT);

const DECK = 'app/상담자료/가족설계_상담자료.html';
const MAIN = '/app/' + encodeURIComponent('상담자료') + '/' + encodeURIComponent('메인 상담자료.html');
/* 흐름의 걸개 — 장 제목(data-t) 차례. 이름을 바꾸면 여기 한 곳만 고칩니다 (8번) */
const FLOW = ['표지', '오늘은 이렇게', '보험이란', '두 사람 이야기', '평생을 한 장으로', '우리 집 돈의 길',
  '가장이 멈추면', '보장 배치도', '시간도 보장', '맺음'];

const fail = [];
const ok = (c, m) => { if (!c) fail.push(m); else console.log('  ✓ ' + m); };

(async () => {
  console.log('\n[0] 파일');
  ok(fs.existsSync(DECK), '덱 파일이 있다');
  const src = fs.readFileSync(DECK, 'utf8');
  ok(!/localStorage|sessionStorage|indexedDB/.test(src), '저장칸을 부르는 글자가 없다 (CLAUDE.md 3번)');
  ok(!/fetch\(|XMLHttpRequest|supabase/i.test(src), '서버를 부르지 않는다 (7번)');
  ok(!/font-feature-settings:\s*"?tnum/.test(src), 'tnum 을 안 켠다 (4-1번)');

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  /* 바깥은 막는다 — 127.0.0.1 만 (check-netblock) */
  await page.route('**://**', r => (/^https?:\/\/127\.0\.0\.1[:/]/.test(r.request().url()) ? r.continue() : r.abort()));
  const errs = [];
  page.on('pageerror', e => errs.push(e.message));
  await page.goto('http://127.0.0.1:' + PORT + MAIN, { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(1500);

  /* ══ [1] 메뉴에서 열린다 ══ */
  console.log('\n[1] 보장분석 상담자료 ☰ 메뉴에서');
  await page.evaluate(() => { window.__famMark = 'still-here'; toggleHamMenu(true); });
  const btn = page.locator('#hamPanel button', { hasText: '가족 설계 상담' });
  ok(await btn.count() === 1, '☰ 메뉴에 「가족 설계 상담」 단추가 하나 선다');
  await btn.click();
  await page.waitForSelector('#famDeck iframe', { timeout: 15000 });
  const fr = await (await page.$('#famDeck iframe')).contentFrame();
  await fr.waitForFunction(() => window.APEX && APEX.count > 0, null, { timeout: 30000 });
  const url = page.url();
  ok(/메인|%EB%A9%94%EC%9D%B8/.test(decodeURIComponent(url)) || url.indexOf(MAIN) >= 0, '자리를 옮기지 않았다 — 보장분석 덱 위에 덮었다');
  const cover = await page.evaluate(() => { const r = document.getElementById('famDeck').getBoundingClientRect(); return r.width >= innerWidth - 2 && r.height >= innerHeight - 2; });
  ok(cover, '화면을 꽉 덮는다');

  /* ══ [2] 흐름 ══ */
  console.log('\n[2] 첫 PPT 흐름 + 돈의 길');
  const titles = await fr.evaluate(() => Array.from({ length: APEX.count }, (_, i) => APEX.title(i)));
  ok(titles.length >= 10 && titles.length <= 15, '15장 이내 — ' + titles.length + '장');
  let last = -1, order = true;
  FLOW.forEach(t => { const i = titles.indexOf(t); if (i <= last) { order = false; console.log('    ✗ 차례가 어긋남: ' + t + ' (' + i + ')'); } last = i; });
  ok(order, '먼저 봅니다 → 돈의 길 → 돈의 순서 → 가장 → 배치도 → … → 맺음');
  ok(titles[0] === '표지' && titles[titles.length - 1] === '맺음', '표지로 열고 맺음으로 닫는다');

  /* ══ [3] 월급날 순서 ══ */
  console.log('\n[3] 월급날 돈이 가는 순서');
  const rc = await fr.evaluate(() => Array.from(document.querySelectorAll('#rc h3')).map(e => e.textContent));
  ok(rc.length === 4 && /대출/.test(rc[0]) && /생활비/.test(rc[1]) && /보험/.test(rc[2]) && /저축|연금/.test(rc[3]),
    '대출 → 생활비 → 보험 → 저축·연금 — ' + rc.join(' · '));

  /* ══ [4] 상황 고르기 ══ */
  console.log('\n[4] 상황 고르기');
  await fr.evaluate(() => document.getElementById('set').click());
  const pre = fr.locator('#q-pre button');
  ok(await pre.count() >= 6, '상황 단추가 선다 — ' + await pre.count() + '개');
  const h0 = await fr.evaluate(() => document.getElementById('stH').textContent);
  await fr.locator('#q-pre button[data-pre="fifty"]').click();
  await page.waitForTimeout(200);
  const age = await fr.evaluate(() => document.querySelector('#q-age button[aria-pressed="true"]')?.textContent || '');
  ok(/50/.test(age), '「50대 가장」 을 누르면 가장 나이가 50대로 — ' + age);
  const lfAge = await fr.evaluate(() => document.getElementById('lfAge').textContent);
  ok(/5\d세/.test(lfAge), '앞 장 숫자도 같이 바뀐다 — ' + lfAge);

  /* ══ [5] 저장하지 않는다 ══ */
  console.log('\n[5] 저장하지 않는다');
  const k0 = await fr.evaluate(() => Object.keys(localStorage).sort().join('|') + '#' + Object.keys(sessionStorage).sort().join('|'));
  await fr.fill('#nm', '홍길동');
  await fr.evaluate(() => { const r = document.getElementById('life'); r.value = 420; r.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForTimeout(200);
  const k1 = await fr.evaluate(() => Object.keys(localStorage).sort().join('|') + '#' + Object.keys(sessionStorage).sort().join('|'));
  ok(k0 === k1, '이름 · 생활비를 바꿔도 저장칸이 그대로다');
  const nmShown = await fr.evaluate(() => document.querySelector('.nmv').textContent);
  ok(nmShown === '홍길동', '바꾼 이름은 화면에는 바로 선다');

  /* ══ [6] 걷으면 보장분석이 그대로 ══ */
  console.log('\n[6] 「← 보장분석」');
  await fr.evaluate(() => document.getElementById('setClose').click());
  const back = fr.locator('#back');
  ok(await back.isVisible(), '「← 보장분석」 단추가 선다');
  await back.click();
  await page.waitForTimeout(300);
  const gone = await page.evaluate(() => getComputedStyle(document.getElementById('famDeck')).display === 'none');
  ok(gone, '누르면 덮개가 걷힌다');
  ok(await page.evaluate(() => window.__famMark) === 'still-here', '보장분석 덱은 그대로 남아 있다 (새로 안 열렸다)');

  /* ══ [7] 꼬리글 ══ */
  console.log('\n[7] 꼬리글');
  const ft = await fr.evaluate(() => Array.from(document.querySelectorAll('.slide')).filter(s => !s.querySelector('.ft')).length);
  ok(ft === 0, '장마다 꼬리글 칸이 있다');
  const all = await fr.evaluate(() => document.getElementById('deck').textContent);
  ok(/심사 결과/.test(all) && /약관에 따릅니다/.test(all), '「심사 결과 · 약관에 따릅니다」 가 있다');
  ok(/예시/.test(all), '숫자가 예시라고 밝힌다 (1번)');

  ok(errs.length === 0, '스크립트 오류 없음' + (errs.length ? ' — ' + errs.slice(0, 3).join(' / ') : ''));
  await browser.close(); srv.close();
  console.log('\n──────────────────────────────');
  if (fail.length) { console.log('✗ ' + fail.length + '가지 빨간불'); fail.forEach(m => console.log('  ✗ ' + m)); process.exit(1); }
  console.log('✓ 가족 설계 상담자료 — 보장분석 상담자료 안에서 그대로 섭니다.');
  process.exit(0);
})().catch(e => { console.error(e); srv.close(); process.exit(1); });
