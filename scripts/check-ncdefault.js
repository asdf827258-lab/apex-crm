/* check-ncdefault — 새 재무설계 계산기를 부르면 서고, 앱에서는 사장님 메뉴가 먼저인가 (판 X700 → 판 X815)

   사장님 말씀 (2026-12-03) 「새 계산기는 기본으로해줘」 → (2026-12-10) 「내가 만든 메뉴들 하나도 안 보이고 …
   목차나 메뉴는 그대로여야 하는데 어디에 있는지 하나도 안보이잖아」. 판 X815 부터 앱은 start=nc 를 안 붙입니다 —
   메뉴가 첫 화면이고 새 계산기는 목차 맨 위 단추로 엽니다. 주소에 start=nc 를 붙여 부르는 길은 그대로 둡니다([2]~[4]).

   재는 것
     [1] 앱이 계산기를 물 때 주소에 start=nc 를 안 붙인다(틀 · 새 창 둘 다 · 판 X815) — FIN_URL 은 파일 이름 그대로(여러 자가 그 이름으로 파일을 찾음)
     [2] finance.html?start=nc 를 열면 새 계산기(재무설계/계산기.html)가 첫 화면으로 선다 · 닫기 단추가 「전체 도구 보기」 라 말한다
     [3] 닫으면 옛 계산기(전체 도구)가 그 아래 그대로 있다
     [4] 값이 나중에 들어오면(apexFinLoad — 고객 365일 · 오늘 화면이 보내는 것) 열려 있는 새 계산기가 그 값으로 다시 선다
     [5] start=nc 없이 바로 열면 예전처럼 옛 계산기가 먼저다(다른 점검 · 직접 여는 길)
   ⚠ 바깥을 한 번도 안 부릅니다. */
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const bad = [];
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad.push(m); };
const APP = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');

console.log('[1] 앱이 사장님 메뉴를 먼저 연다 (정적 · 판 X815)');
is(/var FIN_URL *= *'finance\.html'/.test(APP), 'FIN_URL 은 파일 이름 그대로');
is(/setAttribute\('src',FIN_URL\);/.test(APP) && !/FIN_URL\+'\?start=nc'/.test(APP), '앱 안 틀(finFrame)은 start=nc 없이 문다 — 메뉴가 먼저');
is(/window\.open\(FIN_URL,'_blank'\)/.test(APP), '「새 창으로」 도 메뉴가 먼저');

(async () => {
  let chromium; try { ({ chromium } = require('playwright')); } catch (e) { is(false, 'playwright 가 없습니다'); return done(); }
  const b = await chromium.launch(), errs = [];
  const open = async q => { const p = await b.newPage({ viewport: { width: 1440, height: 900 } }); p.on('pageerror', e => errs.push(e.message));
    await p.route('**://**', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.goto('file://' + path.join(ROOT, 'app/finance.html') + q); await p.waitForTimeout(900); return p; };
  const src = p => p.evaluate(() => { const f = document.getElementById('apexDeckFrame'); return f ? f.getAttribute('src') : ''; });

  console.log('[2] start=nc 로 부르면 — 새 계산기가 선다');
  const p = await open('?start=nc');
  const s0 = await src(p);
  is(/^재무설계\/계산기\.html/.test(s0), '새 계산기가 선다 — ' + (s0 || '안 섬'));
  is(await p.evaluate(() => (document.getElementById('apexDeckX') || {}).textContent || '') === '전체 도구 보기 ✕', '닫기 단추가 「전체 도구 보기」 라 말한다');

  console.log('[4] 값이 나중에 들어오면 새 계산기도 그 값으로');
  await p.evaluate(() => window.postMessage({ type: 'apexFinLoad', inputs: { s_name: '홍길동', s_age: '41', s_rage: '63' } }, '*'));
  await p.waitForTimeout(500);
  const s1 = await src(p);
  is(/[?&]age=41(&|$)/.test(s1) && /[?&]rage=63(&|$)/.test(s1), '들어온 나이 41 · 은퇴 63 을 들고 다시 섰다 — ' + s1.slice(0, 90));

  console.log('[3] 닫으면 옛 계산기 전체 도구');
  await p.click('#apexDeckX'); await p.waitForTimeout(200);
  const old = await p.evaluate(() => ({ modal: !!document.getElementById('apexDeckModal'), tabs: document.querySelectorAll('.report-tab').length }));
  is(!old.modal && old.tabs >= 10, `닫으니 옛 계산기 탭 ${old.tabs}개가 그대로`);
  await p.close();

  console.log('[5] 주소 없이 바로 열면 예전 그대로');
  const q = await open('');
  is(!(await src(q)), '새 계산기가 저절로 뜨지 않는다(옛 계산기 먼저)');
  await q.close();

  is(errs.length === 0, '안 터졌다' + (errs.length ? ' — ' + errs[0] : ''));
  await b.close(); done();
})().catch(e => { console.error(e); process.exit(1); });
function done(){ if (bad.length) { console.error(`\n✗ check-ncdefault — 고칠 자리 ${bad.length}곳`); process.exit(1); }
  console.log('\n✓ check-ncdefault — 앱에서는 메뉴가 먼저, start=nc 로 부르면 새 계산기 · 닫으면 전체 도구'); }
