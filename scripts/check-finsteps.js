#!/usr/bin/env node
/* ══════════════════════════════════════════════════════════════════
   check-finsteps — 재무설계 계산기가 「목표 → 진단 → 처방 → 실행」 네 단계로 서나 (판 X644)
   사장님 말씀 2026-12-01 「재무설계 계산기 안에 모든 내용을 재배치해야 하는데,
   전체적으로 재구성하고 만들어줘」.

   보는 것 (app/finance.html)
     [1] 순서표(FIN_STEPS)가 한 벌이고, 네 단계가 목표 · 진단 · 처방 · 실행 순서인가
     [2] 메뉴 칸이 <b>하나도 빠짐없이</b> 표에 들어 있나 — 표에 없는 칸은 「그 밖」 으로
         밀려나 순서에서 사라집니다. 표에 적힌 칸은 정말 있나(탭이면 tab-… 판까지)
     [3] 왼쪽 「▶ 상담 순서」 가 <b>따로 순서를 적지 않나</b> — 같은 순서가 두 벌이면
         한쪽만 고쳐집니다 (5번 · 전에는 PAIN 여섯 줄 · steps 다섯 줄이 따로 있었습니다)
     [4] 왼쪽 입력 칸이 「나와 목표 → 돈의 흐름 → 지키기·자산」 세 묶음으로 서나
         · 칸(id)이 하나도 안 사라졌나 (자리만 옮겼습니다)
     [5] (브라우저) 메뉴가 네 묶음으로 그려지고 「그 밖」 이 없나 · 보고서 맨 위에
         「STEP · 다음」 띠가 서고 「다음」 을 누르면 정말 다음 칸이 열리나 ·
         쉬운 상담이 보낸 추천이 메뉴에 「추천 n」 으로 붙나
   ⚠ 바깥을 한 번도 안 부릅니다.
   ══════════════════════════════════════════════════════════════════ */
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = process.cwd(), F = path.join(ROOT, 'app', 'finance.html');
const s = fs.readFileSync(F, 'utf8');
const bad = [];
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad.push(m); };

console.log('[1] 순서표 한 벌 · 네 단계');
const decl = s.match(/var FIN_STEPS=\[/g) || [];
is(decl.length === 1, `FIN_STEPS 가 ${decl.length}벌`);
const ks = [...s.matchAll(/\{n:(\d),k:'([^']+)'/g)].map(m => m[1] + m[2]);
is(ks.join(' ') === '1목표 2진단 3처방 4실행', '단계 순서 — ' + ks.join(' → '));
const tblStart = s.indexOf('var FIN_STEPS=['), tblEnd = s.indexOf('\n];', tblStart);
const tbl = s.slice(tblStart, tblEnd);
const tblKeys = [...tbl.matchAll(/\{key:'(\w+)'/g)].map(m => m[1]);

console.log('[2] 메뉴 칸이 빠짐없이 표에');
const gs = s.indexOf('<div class="top-tab-grid">'), ge = s.indexOf('<!-- 1. 종합 대시보드 -->', gs);
const grid = s.slice(gs, ge > 0 ? ge : gs + 20000);
const keyOf = o => { const m = /switchTab\('(\w+)'/.exec(o); return m ? m[1] : /goConsult/.test(o) ? 'consult' : /apexPickTrack/.test(o) ? 'deck' : ''; };
const menu = [...grid.matchAll(/<button class="report-tab[^"]*" onclick="([^"]+)"/g)].map(m => keyOf(m[1]));
is(menu.length >= 12, `메뉴 칸 ${menu.length}개를 찾았다 (0개면 이 자가 아무것도 못 보는 것입니다)`);
const miss = menu.filter(k => !tblKeys.includes(k));
is(miss.length === 0, '표에 없는 메뉴 칸 — ' + (miss.join(', ') || '없음'));
const ghost = tblKeys.filter(k => !menu.includes(k));
is(ghost.length === 0, '표에만 있고 메뉴에 없는 칸 — ' + (ghost.join(', ') || '없음'));
const noPane = tblKeys.filter(k => !['consult', 'deck'].includes(k) && !s.includes(`id="tab-${k}"`));
is(noPane.length === 0, '표의 칸마다 보고서 판(tab-…)이 있다' + (noPane.length ? ' — 없음: ' + noPane.join(', ') : ''));
for (const fn of ['ezOpen', 'wkOpen']) is(new RegExp(`function ${fn}\\(`).test(s), `STEP 1 의 ${fn} 이 정말 있다`);

console.log('[3] 왼쪽 「상담 순서」 가 같은 표를 읽나');
is(!/\{ id:'pension',\s+tab:'pension'/.test(s), '상담 순서에 통증 목록(PAIN)을 따로 적지 않았다');
is(!/\{ tab:'factcheck', t:'팩트체크'/.test(s), '상담 순서에 진단 칸을 따로 적지 않았다');
is(/var PAIN = stepOf\(3\)\.tabs/.test(s) && /stepOf\(2\)\.tabs/.test(s) && /stepOf\(4\)\.tabs\[0\]/.test(s), 'PAIN · 진단 · 마무리가 FIN_STEPS 에서 온다');

console.log('[4] 왼쪽 입력 칸 세 묶음');
const grp = [...s.matchAll(/<div class="sb-grp"><b>(\d)<\/b>([^<]+)</g)].map(m => m[1] + m[2]);
is(grp.length === 3 && /나와 목표/.test(grp[0]) && /돈의 흐름/.test(grp[1]) && /지키기/.test(grp[2]), '묶음 — ' + grp.join(' · '));
const order = ['<!-- 기본 정보 -->', '<!-- 은퇴/연금 설정 -->', '<!-- 소득 -->', '<!-- 필수 지출 -->', '<!-- 선택 지출 -->', '<!-- 저축/투자 -->', '<!-- 보험 대시보드 설정 -->', '<!-- 부동산 설정 -->', '<!-- 💵 달러보험 (통합) -->', '<!-- 상속·증여 설정 -->'];
const pos = order.map(m => s.indexOf(m));
is(pos.every(x => x > 0) && pos.every((x, i) => !i || x > pos[i - 1]), '입력 칸 열 묶음이 그 순서로 선다');
const gp = [...s.matchAll(/<div class="sb-grp">/g)].map(m => m.index);
is(gp.length === 3 && gp[0] < pos[0] && pos[1] < gp[1] && gp[1] < pos[2] && pos[5] < gp[2] && gp[2] < pos[6], '묶음 머리가 제 칸들 앞에 선다');
const sb = s.slice(s.indexOf('<div class="sidebar">'), s.indexOf('<!-- /sb-scroll -->'));
const ids = (sb.match(/ id="[\w-]+"/g) || []).length;
is(ids >= 80, `왼쪽 입력 칸 id ${ids}개 — 자리만 옮기고 안 지웠다(80 이상)`);

(async () => {
  console.log('[5] 브라우저 — 그려지고 · 이어지고 · 추천이 붙나');
  let chromium; try { ({ chromium } = require('playwright')); } catch (e) { is(false, 'playwright 가 없습니다'); return done(); }
  const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
  const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); r.end(fs.readFileSync(f)); });
  await new Promise(r => srv.listen(0, r));
  const b = await chromium.launch(); const errs = [];
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  p.on('pageerror', e => errs.push(e.message));
  await p.route('**://**', r => /^https?:\/\/127\.0\.0\.1[:/]/.test(r.request().url()) ? r.continue() : r.abort());
  await p.goto(`http://127.0.0.1:${srv.address().port}/app/finance.html`); await p.waitForTimeout(1500);
  const m = await p.evaluate(() => ({ grp: document.querySelectorAll('.top-tab-grid .fst-grp').length, etc: document.querySelectorAll('.fst-etc').length,
    loose: [...document.querySelectorAll('.top-tab-grid .report-tab')].filter(x => !x.closest('.fst-grp')).length,
    tabs: document.querySelectorAll('.top-tab-grid .report-tab').length, acts: document.querySelectorAll('.fst-act').length }));
  is(m.grp === 4 && m.etc === 0 && m.loose === 0, `메뉴 네 묶음 · 「그 밖」 ${m.etc} · 묶음 밖 칸 ${m.loose}`);
  is(m.acts === 2, `STEP 1 에 「쉬운 상담」 · 「함께 점검 상담」 — ${m.acts}개`);
  is(await p.evaluate(() => { const c = document.getElementById('finEmptyCard'); const f = c && c.querySelector('.fe-b button'); return !!f && /ezOpen/.test(f.getAttribute('onclick') || ''); }),
     '숫자가 비었을 때 서는 안내의 <b>첫 단추가 「🧩 쉬운 상담」</b>이다 (STEP 1 이 첫 문)');
  /* 숫자가 비면 보고서가 일부러 안 섭니다(1번) — 견본을 넣고 걷습니다 */
  await p.evaluate(() => { window.confirm = () => true; finSample(); }); await p.waitForTimeout(800);
  await p.evaluate(() => finStepBtn('factcheck').click()); await p.waitForTimeout(400);
  const seen = [];
  for (let i = 0; i < 20; i++) {
    const cur = await p.evaluate(() => { const on = document.querySelector('.top-tab-grid .report-tab.on'); const bar = document.getElementById('fstBar'); const pane = document.querySelector('.tab-pane.on');
      return { k: finTabKey(on), bar: !!bar && bar.parentNode === pane && bar.style.display !== 'none', nx: bar && bar.querySelector('.fst-nav.go') ? bar.querySelector('.fst-nav.go').getAttribute('data-go') : null }; });
    seen.push(cur.k + (cur.bar ? '' : '(띠 없음)'));
    if (!cur.nx || cur.nx === 'deck') break;
    await p.click('#fstBar .fst-nav.go'); await p.waitForTimeout(450);
    const now = await p.evaluate(() => finTabKey(document.querySelector('.top-tab-grid .report-tab.on')));
    if (now !== cur.nx) { seen.push(`✗ ${cur.nx} 를 눌렀는데 ${now}`); break; }
  }
  const want = await p.evaluate(() => finStepTabs().map(x => x.key).filter(k => k !== 'deck'));
  is(seen.join(' ') === want.join(' '), '「다음」 만 눌러 진단 → 처방 → 실행을 다 건넌다 — ' + seen.join(' → '));
  await p.evaluate(() => finStepRecommend(['insurance', 'pension', 'nope']));
  const r = await p.evaluate(() => [...document.querySelectorAll('.fst-badge')].map(x => finTabKey(x.parentNode) + '=' + x.textContent).sort().join(' '));
  is(r === 'insurance=추천 1 pension=추천 2', '추천이 메뉴에 붙고 없는 칸은 버린다 — ' + r);
  is(await p.evaluate(() => apexFlow.state().pain) === 'insurance', '추천 1 이 왼쪽 상담 순서의 「아픈 곳」 으로 간다');
  is(errs.length === 0, '안 터졌다' + (errs.length ? ' — ' + errs[0] : ''));
  await b.close(); srv.close(); done();
})().catch(e => { console.error(e); process.exit(1); });
function done(){
  if (bad.length) { console.error(`\n✗ check-finsteps — 고칠 자리 ${bad.length}곳`); process.exit(1); }
  console.log('\n✓ check-finsteps — 계산기가 목표 → 진단 → 처방 → 실행 네 단계로 서고, 순서표는 한 벌입니다');
}
