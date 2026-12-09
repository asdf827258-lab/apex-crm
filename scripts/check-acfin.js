/* 🎓 <b>재무 마스터 덱이 보험 마스터 아카데미 안에 섰나</b> — 판 X807

   사장님 말씀 (2026-12-09) — 「앱 메뉴에 붙여줘 - 보험마스터아카데미 안에다가」.

   재무설계 강의 덱(판 X791~X806)이 주소로만 열리고 앱 어디에서도 안 걸려 있었습니다.
   교재(app/보험아카데미) 맨 위 탭 줄 끝에 [🎓 재무 마스터] 를 세우고, 그 안에 덱 선반(#FIN)과
   덱 보기(#FM-<키>)를 두었습니다. 덱 목록은 finbooks.js 의 FM_DECKS 한 곳입니다(5번).

   여기서 재는 것 — 이름이 아니라 <b>눈에 보이는 결과</b>로 잽니다(8번)
     [1] FM_DECKS 의 덱 파일이 다 있다 · 적은 장 수가 실제 장 수와 같다 · 적은 분이 그 덱에 적혀 있다(1번)
     [2] 재무 마스터 몸(finacad-core · finacad-deck)을 쓰는 덱이 하나도 안 빠졌다 — 새 덱을 만들고 선반에 안 올리면 웁니다
     [3] 브라우저 — 교재를 #FIN 으로 열면 「재무 마스터」 탭과 왼쪽 「심화3 재무 마스터」 가 켜지고 카드가 덱 수만큼 선다 ·
         카드를 누르면 그 덱이 교재 안 틀에 실제로 열린다(덱의 장 수까지) · 다른 탭으로 가면 꺼진다 · 터짐 0 · 바깥 요청 0
     [4] 덱 목록이 한 곳(finbooks.js)에만 있다 · 탭은 bkTabsHtml 한 곳 · 바닥글에 요건 충족 시 · 심사 결과 · 원금 비보장(2번)

   ⚠ 되돌림: 탭 한 줄 지우기 · 라우터 한 줄 지우기 · 왼쪽 메뉴 줄 지우기 · 덱 하나 빼기 · 장 수 틀리게 · 파일 이름 틀리게 — 다 웁니다. */
const fs = require('fs'), path = require('path'), http = require('http');

let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };

const ROOT = path.resolve(__dirname, '..');
const AC = path.join(ROOT, 'app', '보험아카데미');
const FD = path.join(ROOT, 'app', '재무설계');
const FJS = fs.readFileSync(path.join(AC, 'finbooks.js'), 'utf8');
const BJS = fs.readFileSync(path.join(AC, 'books.js'), 'utf8');
const HTML = fs.readFileSync(path.join(AC, 'index.html'), 'utf8');

/* FM_DECKS 를 그 파일에서 그대로 읽습니다 — 목록을 여기 베끼지 않습니다(5번) */
let D = null;
try {
  const box = {};
  new Function('window', 'document', FJS.replace(/\(function\(\)\{\s*var css[\s\S]*$/, '') +
    '\nwindow.D = FM_DECKS; window.G = FM_GROUPS;')(box, { addEventListener() {} });
  D = box.D;
} catch (e) { D = null; }

console.log('🎓 재무 마스터 — 보험 마스터 아카데미 안의 탭 (판 X807)');
console.log('\n[1] 덱 목록이 실제 파일과 맞나');
is(Array.isArray(D) && D.length >= 9, 'FM_DECKS 를 읽었다 — ' + (D ? D.length : 0) + '개 (9개 아래면 이 자가 아무것도 못 보는 것입니다 · 8번)');
if (!D) { console.log('\n✗ FM_DECKS 를 못 읽었습니다'); process.exit(1); }
D.forEach(x => {
  const f = path.join(FD, x.f);
  if (!fs.existsSync(f)) { is(false, x.k + ' — 파일이 있다 (' + x.f + ' 없음)'); return; }
  const s = fs.readFileSync(f, 'utf8');
  const secs = (s.match(/<section\b/g) || []).length;
  is(!x.n || secs === x.n, x.k + ' — ' + x.f + (x.n ? ' · 적은 장 ' + x.n + ' = 실제 ' + secs : ' · 장 수는 안 적음'));
  if (x.m) is(s.indexOf(x.m + '분') >= 0, x.k + ' — 적은 ' + x.m + '분이 덱에 적혀 있다(지어 적지 않음 · 1번)');
});
const keys = D.map(x => x.k);
is(new Set(keys).size === keys.length && new Set(D.map(x => x.f)).size === D.length, '키 · 파일이 겹치지 않는다');

console.log('\n[2] 덱이 하나도 안 빠졌나');
const body = fs.readdirSync(FD).filter(n => /\.html$/.test(n) &&
  /finacad-core\.js|finacad-deck\.(js|css)/.test(fs.readFileSync(path.join(FD, n), 'utf8')));
const miss = body.filter(n => !D.some(x => x.f === n));
is(body.length >= 7, '재무 마스터 몸을 쓰는 덱 ' + body.length + '개를 찾았다 (7개 아래면 눈이 먼 것입니다)');
is(miss.length === 0, '그 덱이 모두 선반에 있다' + (miss.length ? ' ← 빠짐: ' + miss.join(' · ') : ''));
['변액비과세_강의.html', '연금변액비과세_정석.html'].forEach(n =>
  is(D.some(x => x.f === n), '처음 만든 판도 선반에 있다 — ' + n));

console.log('\n[4] 한 곳 · 바닥글');
is(/var FM_DECKS\s*=/.test(FJS) && !/FM_DECKS\s*=/.test(BJS) && !/FM_DECKS\s*=/.test(HTML), '덱 목록은 finbooks.js 한 곳에만 있다(5번)');
is((BJS.match(/data-bktab="FIN"/g) || []).length === 1, '「재무 마스터」 탭은 bkTabsHtml 한 곳에서 선다');
is(/<script src="finbooks\.js\?v=\d+[a-z]?"><\/script>/.test(HTML) &&
   HTML.indexOf('src="finbooks.js') > HTML.indexOf('src="books.js'), '교재가 books.js 다음에 finbooks.js 를 부른다');
is(/요건 충족 시/.test(FJS) && /심사 결과에 따르/.test(FJS) && /원금이 보장되지 않/.test(FJS), '바닥글 — 요건 충족 시 · 심사 결과에 따릅니다 · 원금 비보장(2번)');
is(!/fetch\(|XMLHttpRequest|supabase/i.test(FJS), '서버를 안 부른다(7번)');

/* ── [3] 브라우저 ─────────────────────────────────────────── */
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2', '.m4a': 'audio/mp4' };
const APP = path.join(ROOT, 'app');
const srv = http.createServer((q, r) => {
  let f; try { f = path.join(APP, decodeURIComponent(q.url.split('?')[0].split('#')[0])); } catch (e) { r.writeHead(400); return r.end(); }
  if (f.indexOf(APP) !== 0 || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(r);
});
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { chromium = null; }

(async () => {
  console.log('\n[3] 브라우저 — 교재 안에서 정말 열리나');
  if (!chromium) { is(false, 'playwright 를 못 불렀습니다'); return done(); }
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const PORT = srv.address().port, BASE = 'http://127.0.0.1:' + PORT;
  const br = await chromium.launch({ args: ['--no-sandbox'] });
  const ctx = await br.newContext({ viewport: { width: 1440, height: 900 } });
  let outside = 0, notFound = [];
  await ctx.route('**://**', r => { const u = r.request().url();
    if (u.indexOf(BASE) === 0) return r.continue();
    outside++; return r.abort(); });
  const pg = await ctx.newPage();
  const errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 120)));
  pg.on('response', res => { if (res.status() === 404 && /재무설계|%EC%9E%AC%EB%AC%B4/.test(res.url())) notFound.push(res.url()); });
  try {
    await pg.goto(BASE + '/' + encodeURIComponent('보험아카데미') + '/index.html#FIN', { waitUntil: 'load' });
    await pg.waitForTimeout(1200);
    const tab = await pg.$$eval('.bk-tab', a => a.filter(x => x.dataset.bktab === 'FIN').map(x => ({ on: x.classList.contains('on'), t: x.innerText })));
    is(tab.length === 1 && tab[0].on && /재무 마스터/.test(tab[0].t), '#FIN — 맨 위 탭 줄에 「🎓 재무 마스터」 가 서고 켜진다');
    /* 왼쪽 메뉴 — 사장님 말씀 「왼쪽 심화 메뉴에 넣어야 하는거 아니야?」: 보험 마스터 묶음의 심화 · 심화2 바로 다음 */
    const nav = await pg.$$eval('#nav a', a => a.map(x => ({ id: x.dataset.id, lv: (x.querySelector('.lv') || {}).textContent, on: x.classList.contains('on') })));
    const fi = nav.findIndex(x => x.id === 'FIN');
    is(fi > 0 && nav[fi - 1].id === 'BM9' && /심화/.test(nav[fi].lv || '') && fi === nav.length - 1,
       '왼쪽 메뉴 — 「심화3 재무 마스터」 가 심화2(BM9) 바로 다음 · 보험 마스터 묶음 맨 끝에 선다');
    is(fi >= 0 && nav[fi].on && nav.filter(x => x.on).length === 1, '#FIN 에서 왼쪽 메뉴도 그 줄 하나만 켜진다');
    const cards = await pg.$$eval('.fm-card a.fm-open', a => a.map(x => x.getAttribute('href')));
    is(cards.length === D.length, '카드가 덱 수만큼 선다 — ' + cards.length + ' / ' + D.length);
    for (const x of D) {
      await pg.goto(BASE + '/' + encodeURIComponent('보험아카데미') + '/index.html#FIN', { waitUntil: 'load' });
      await pg.waitForTimeout(300);
      const a = await pg.$('a.fm-open[href="#FM-' + x.k + '"]');
      if (!a) { is(false, x.k + ' — 카드가 있다'); continue; }
      await a.click();
      await pg.waitForFunction(() => { const f = document.getElementById('fmFrame');
        try { return f && f.contentDocument && f.contentDocument.readyState === 'complete' && f.contentDocument.title; } catch (e) { return false; } }, null, { timeout: 20000 }).catch(() => {});
      const got = await pg.evaluate(() => { const f = document.getElementById('fmFrame');
        try { return { t: f.contentDocument.title, n: f.contentDocument.querySelectorAll('section').length, h: location.hash }; } catch (e) { return null; } });
      is(!!got && !!got.t && got.h === '#FM-' + x.k && (!x.n || got.n === x.n),
         x.k + ' — 카드를 누르면 교재 안 틀에 그 덱이 열린다' + (got ? ' · 「' + String(got.t).slice(0, 24) + '…」' + (x.n ? ' · ' + got.n + '장' : '') : ' (못 열었습니다)'));
    }
    const on = await pg.$eval('.bk-tab.on', x => x.dataset.bktab).catch(() => '');
    is(on === 'FIN', '덱을 연 채로도 「재무 마스터」 탭이 켜져 있다');
    const navOn = await pg.$$eval('#nav a.on', a => a.map(x => x.dataset.id));
    is(navOn.length === 1 && navOn[0] === 'FIN', '덱을 연 채로도 왼쪽 메뉴의 「심화3 재무 마스터」 가 켜져 있다 — ' + navOn.join(','));
    await pg.evaluate(() => { location.hash = 'TA'; });
    await pg.waitForTimeout(500);
    const on2 = await pg.$eval('.bk-tab.on', x => x.dataset.bktab).catch(() => '');
    is(on2 === 'TA', '다른 탭(TA)으로 가면 「재무 마스터」 가 꺼진다 — 지금 ' + on2);
    const navOn2 = await pg.$$eval('#nav a.on', a => a.map(x => x.dataset.id));
    is(navOn2.indexOf('FIN') < 0, '다른 권으로 가면 왼쪽 「심화3」 도 꺼진다');
  } catch (e) { is(false, '브라우저에서 못 돌렸습니다 — ' + String(e).slice(0, 100)); }
  is(errs.length === 0, '터짐 0' + (errs.length ? ' ← ' + errs.slice(0, 2).join(' / ') : ''));
  is(notFound.length === 0, '덱 파일 404 0' + (notFound.length ? ' ← ' + notFound[0] : ''));
  console.log('      (바깥 요청은 막았습니다 — ' + outside + '번 · 글꼴 · 그림 CDN)');
  await br.close();
  done();
})();

function done() {
  try { srv.close(); } catch (e) {}
  console.log('\n──────────────────────────────');
  console.log(bad ? ('✗ ' + bad + '가지 빨간불') : '✓ 재무 마스터 덱이 보험 마스터 아카데미 안에 섰습니다.');
  process.exit(bad ? 1 : 0);
}
