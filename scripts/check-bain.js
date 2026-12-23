/* 🩺 보장분석 컨설팅 자료 안에서 — 알릴의무 · 보험금 찾아줌 · 예외질환 (판 X1115)
 * 사장님 말씀 (2026-12-21) 「알릴의무/보험금찾아줌/예외질환을 보장분석 전&후 자료만들기에도 넣어주고, 그걸, 오른쪽 메뉴칸에다가 넣어줘
 *   … 보장분석 전&후 비교자료를 보장분석 컨설팅 자료로 만들어주고, 도구에서 그거 외에는 다 안 보이게 해, 이 안에서도 충분해」
 *
 * 눈에 보이는 결과로 잽니다 —
 *  ★★ [1] 컨설팅 자료 오른쪽 메뉴에 세 단추가 <b>보이고</b>, 누르면 <b>이 화면을 떠나지 않고</b> 그 화면이 안 칸에 선다
 *         (본체의 그 화면 그대로 — 알릴의무는 「가입 경로 지도」 · 보험금 찾아줌은 내보험찾아줌 · 예외질환은 「생성하기」)
 *  ★  [2] 「← 보장분석 컨설팅 자료로」 를 누르면 적던 화면으로 돌아오고, 적어 둔 고객 · 보험은 그대로
 *  ★  [3] 안 칸의 「생성하기」 칸 id 가 한 벌 — 바깥에 같은 화면이 있어도 두 벌이 되지 않는다
 *  ★★ [4] 🛡 보장분석 묶음(도구)에는 「보장분석 컨설팅 자료」 한 줄만 — 걷은 셋(보험추천 · 제안서 비교 · 보험 해석)은 오른쪽 메뉴 「더 보기」 에
 *  ★  [5] 이름 — 메뉴 · 안쪽 머리 모두 「보장분석 컨설팅 자료」
 *  ⚠ 되돌림: ba-pd.js 의 BA_IN 을 비우거나 · 오른쪽 메뉴 세 줄을 빼거나 · an_hub 에 줄을 되돌리면 운다.
 */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const MT = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webmanifest': 'application/json' };
const srv = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (p.indexOf(ROOT) !== 0) { s.writeHead(403); s.end(''); return; }
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; } s.writeHead(200, { 'Content-Type': MT[path.extname(p)] || 'application/octet-stream' }); s.end(d); });
});
let bad = 0;
const is = (c, t) => { console.log((c ? '  ✓ ' : '  ✗ ') + t); if (!c) bad++; };
const head = (t) => console.log('\n' + t);
const THREE = [['med_disclosure', '알릴의무', /가입 경로 지도/], ['ref_hidden', '보험금 찾아줌', /내보험찾아줌/], ['ref_underwrite', '예외질환', /생성하기/]];

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const BASE = 'http://127.0.0.1:' + srv.address().port;
  const br = await chromium.launch({ args: ['--no-sandbox'] });
  const ctx = await br.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.route('**://**', r => r.request().url().indexOf(BASE) === 0 ? r.continue() : r.abort());
  const errs = [];
  const ip = await ctx.newPage();
  ip.on('pageerror', e => errs.push('index: ' + String(e).slice(0, 160)));
  ip.on('dialog', d => d.accept());
  await ip.goto(BASE + '/app/index.html', { waitUntil: 'domcontentloaded' });
  await ip.waitForFunction(() => typeof openBa === 'function' && typeof baSubOpen === 'function', null, { timeout: 90000 });
  await ip.addStyleTag({ content: '#osLoginGate{display:none!important}' });   /* 시험은 로그인 없이 — 사람 손으로 누르게 막을 걷습니다 */

  head('[4] 🛡 보장분석 묶음(도구)에는 컨설팅 자료 한 줄');
  /* 묶음 판은 「열 수 있는 것만」 세웁니다 — 로그인한 설계사로 봅니다(check-ctgroup 과 같은 자리) */
  await ip.evaluate(() => { OS.profile = { id: 'chk', name: '점검', role: 'owner', plan: 'vip' }; OS.session = { user: { id: 'chk', email: 'chk@test' } }; go('an_hub'); }); await ip.waitForTimeout(500);
  const hub = await ip.evaluate(() => Array.from(document.querySelectorAll('#dynPane .ct-board .ct-r')).map(b => ((b.getAttribute('onclick') || '').match(/'([a-z_0-9]+)'/) || [])[1] + '|' + b.textContent.replace(/\s+/g, ' ').trim().slice(0, 30)));
  is(hub.length === 1 && /^frmake\|/.test(hub[0]) && /보장분석 컨설팅 자료/.test(hub[0]), '★★ 묶음 판에 선 줄 ' + hub.length + '개 — ' + hub.join(' / '));

  head('[5] 이름');
  const nm = await ip.evaluate(() => navTitle('frmake'));
  is(nm === '보장분석 컨설팅 자료', '메뉴 이름 「' + nm + '」');

  await ip.evaluate(() => openBa());
  let fr = null;
  for (let i = 0; i < 60 && !fr; i++) { await ip.waitForTimeout(250); fr = ip.frames().find(f => /\/ba\.html/.test(f.url())); }
  await fr.waitForFunction(() => typeof doSample === 'function' && typeof bwkOn === 'function', null, { timeout: 60000 });
  await fr.evaluate(() => { localStorage.clear(); window.confirm = () => true; doSample(); save(); render(); });
  await ip.waitForTimeout(600);
  const lg = await fr.evaluate(() => { const e = document.querySelector('.lg'); return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; });
  is(/보장분석 컨설팅 자료/.test(lg), '안쪽 머리 「' + lg + '」');
  const n0 = await fr.evaluate(() => S.before.length + '/' + S.after.length);

  head('[1] 오른쪽 메뉴의 세 단추 → 이 안 칸에');
  for (const [id, label, want] of THREE) {
    const btn = fr.locator('#bwkRail_top [onclick*="baParentSub(\'' + id + '\')"]');
    const seen = await btn.count() ? await btn.first().isVisible() : false;
    is(seen, label + ' — 오른쪽 메뉴 앞쪽에 보인다');
    if (!seen) continue;
    await btn.first().click(); await ip.waitForTimeout(600);
    const r = await ip.evaluate((id) => {
      const b = document.getElementById('baSub'), on = !!b && b.classList.contains('on');
      const sc = document.getElementById('baScreen');
      const ids = b ? Array.from(b.querySelectorAll('[id]')).map(e => e.id) : [];
      const dup = ids.filter(x => document.querySelectorAll('#' + CSS.escape(x)).length > 1);
      return { on, tab: b && b.getAttribute('data-tab'), txt: b ? b.textContent : '', ba: !!sc && sc.classList.contains('on'), back: !!(b && b.querySelector('.bapd-inbar [onclick="baSubClose()"]')), dup, vis: b ? b.getBoundingClientRect().height : 0 };
    }, id);
    is(r.on && r.tab === id && r.ba && r.vis > 200 && want.test(r.txt), '★★ ' + label + ' — 컨설팅 자료를 떠나지 않고(' + r.ba + ') 안 칸에 그 화면이 선다 (' + r.tab + ')');
    is(r.back, label + ' — 「← 보장분석 컨설팅 자료로」 가 있다');
    is(r.dup.length === 0, label + ' — 안 칸의 id 가 한 벌' + (r.dup.length ? ' — 두 벌: ' + r.dup.slice(0, 4).join(', ') : ''));
    await ip.locator('#baSub .bapd-inbar button').first().click(); await ip.waitForTimeout(400);
    const back = await ip.evaluate(() => ({ on: document.getElementById('baSub').classList.contains('on'), ba: document.getElementById('baScreen').classList.contains('on') }));
    const n1 = await fr.evaluate(() => S.before.length + '/' + S.after.length);
    is(!back.on && back.ba && n1 === n0, label + ' — 돌아오면 적던 화면 그대로 (계약 ' + n1 + ')');
  }

  head('[4-2] 걷은 셋은 오른쪽 메뉴 「더 보기」 에');
  const more = await fr.evaluate(() => ['reco', 'compare', 'interpret'].map(id => !!document.querySelector('[onclick*="baParentGo(\'' + id + '\')"]')));
  is(more.every(Boolean), '🧩 보험추천 · 📊 제안서 비교 · 🧭 보험 해석 단추가 컨설팅 자료 안에 있다 — ' + more.join(','));

  is(!errs.length, '바깥 창 에러 없음' + (errs.length ? ' — ' + errs.join(' | ') : ''));
  await br.close(); srv.close();
  console.log(bad ? '\n✗ ' + bad + '가지 어긋남' : '\n✓ 알릴의무 · 보험금 찾아줌 · 예외질환이 보장분석 컨설팅 자료 안에서 열립니다');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
