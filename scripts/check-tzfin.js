/* check-tzfin — 재무설계가 토스 결 · 3D 캐릭터로 서나 (판 X670)

   사장님 말씀 (2026-12-01) 「재무설계 이것도 토스 테마와 캐릭터 활용을 해줘」.
   고객 결과지(토스 테마 리포트)와 같은 옷 — 밝은 회색 바탕 · 흰 카드 · 파랑 · 둥근 모서리 · 3D 그림.

   재는 것
     [1] 그림 묶음 한 곳(app/apex_report_icons.js)에 판 X670 의 아홉(아이콘 여섯 · 캐릭터 셋)이 PNG 로 있다 ·
         계산기의 표(FIN_ICON3D)가 가리키는 이름이 다 그 묶음에 있다 (없는 이름이면 말없이 이모지로 떨어집니다)
     [2] 계산기 — 덮개(#finTossTheme)가 한 장 · 입력 기둥이 흰 판 · 그 안 글씨가 흰 바탕 4.5 이상 ·
         메뉴 칸 · 문 · 보여 줄 자료가 3D 그림 · 한 줄 결론 · 빈 화면에 캐릭터 · 인쇄에서는 캐릭터를 숨김
     [3] 쉬운 상담 — 퀴즈 넷마다 「생각하는 얼굴」 · 표지에 「안내하는 사람」
     [4] 상담 자료 — ① 질문 장은 「생각하는 얼굴」 · ⑤ 해답 장은 「안내하는 사람」 · ② 현실 장은 숫자가 주인공이라 비움
   ⚠ 토스의 캐릭터 · 그림을 떠 오지 않습니다(9번) — 그림은 Fluent Emoji 3D(MIT)이고 묶음 머리에 출처가 있습니다.
   ⚠ 바깥을 한 번도 안 부릅니다(check-netblock). */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const bad = [];
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad.push(m); };

console.log('[1] 그림 묶음 한 곳');
const IC = fs.readFileSync(path.join(ROOT, 'app', 'apex_report_icons.js'), 'utf8');
const sandbox = {}; new Function('window', IC)(sandbox);
const I = sandbox.APEX_REPORT_ICONS || {};
const NEW = ['cap', 'hall', 'dollar', 'office', 'puzzle', 'compass', 'guide', 'think', 'raise'];
is(NEW.every(k => /^data:image\/png;base64,iVBORw0KGgo/.test(I[k] || '')), '판 X670 의 아홉이 PNG 로 있다 — ' + NEW.filter(k => !I[k]).join(',') );
is(/Fluent Emoji 3D · MIT/.test(IC) && /fluentui-emoji/.test(IC), '묶음 머리에 출처 · 라이선스가 있다(9번)');
const FIN = fs.readFileSync(path.join(ROOT, 'app', 'finance.html'), 'utf8');
const tblTxt = (FIN.match(/var FIN_ICON3D=\{[\s\S]*?\};/) || [''])[0];
const names = [...tblTxt.matchAll(/:'([a-z]+)'/g)].map(m => m[1]);
/* 판 X673 — 보여 줄 자료의 그림 이름은 10장의 장들(apex-fp10.js 의 i3)이 들고 있습니다 */
const FPJ = fs.readFileSync(path.join(ROOT, 'app', '재무설계', 'apex-fp10.js'), 'utf8');
names.push(...[...FPJ.matchAll(/i3:'([a-z]+)'/g)].map(m => m[1]));
is(names.length >= 17 && names.every(n => I[n]), `계산기 표(FIN_ICON3D)의 이름 ${names.length}개가 다 묶음에 있다` + (names.filter(n => !I[n]).length ? ' — 없음: ' + names.filter(n => !I[n]).join(',') : ''));
/* 판 X831 — 사장님이 고르신 「11월 모양」(2026-12-12): 토스 덮개 · A 틀 · PB 덮개는 지우지 않고 꺼 둡니다 */
is((FIN.match(/<style id="finTossTheme"[^>]*>/g) || []).length === 1, '토스 덮개는 한 장(#finTossTheme · 11월 모양에선 꺼 둠)');
is(!/[\w-]*toss[\w-]*\.(js|html|css)/i.test(FIN.slice(FIN.indexOf('<style id="finTossTheme"'), FIN.indexOf('<style id="finTossTheme"') + 200)), '새 파일 이름에 toss 를 안 썼다(check-tossname)');

(async () => {
  const { chromium } = require('playwright');
  const b = await chromium.launch(); const errs = [];
  const page = async (rel, vp) => { const p = await b.newPage({ viewport: vp || { width: 1440, height: 900 } }); p.on('pageerror', e => errs.push(rel + ': ' + e.message));
    await p.route('**://**', r => /^file:/.test(r.request().url()) ? r.continue() : r.abort());
    await p.goto('file://' + path.join(ROOT, rel)); await p.waitForTimeout(1200); return p; };

  console.log('[2] 계산기');
  const f = await page('app/finance.html');
  const e0 = await f.evaluate(() => ({ char: !!document.querySelector('#finEmptyCard .tz-char'), ig: !!document.querySelector('.input-guide .tz-char') }));
  is(e0.char && e0.ig, '빈 화면 · 입력 안내에 캐릭터가 선다');
  await f.evaluate(() => finSample()); await f.waitForTimeout(700);
  const r = await f.evaluate(() => {
    const lum = (c) => { const m = (c || '').match(/[\d.]+/g) || [0, 0, 0]; const v = m.slice(0, 3).map(x => { x = x / 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
    const cr = (a, bg) => { const x = lum(a), y = lum(bg); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    const sb = document.querySelector('.sidebar'), bg = getComputedStyle(sb).backgroundColor;
    const low = [...document.querySelectorAll('.sidebar .sf label, .sidebar .sb-sec-head, .sidebar .ig-desc, .sidebar .sb-grp, .sidebar .pin-x, .sidebar small, .sidebar .sb-logo, .sidebar .sb-sub')]
      .filter(e => e.offsetParent && e.textContent.trim()).map(e => ({ t: e.textContent.trim().slice(0, 10), c: cr(getComputedStyle(e).color, bg) })).filter(x => x.c < 4.5);
    const inp = document.querySelector('.sidebar .sf input');
    return { bg, low, inpC: inp ? cr(getComputedStyle(inp).color, (() => { const ib = getComputedStyle(inp).backgroundColor, a = (ib.match(/[\d.]+/g) || [])[3]; if (a == null) return ib;   /* 반투명 칸은 기둥 바탕과 섞어 잽니다 */
        const x = ib.match(/[\d.]+/g).map(Number), y = (bg.match(/[\d.]+/g) || [255, 255, 255]).map(Number); return 'rgb(' + [0, 1, 2].map(i => Math.round(x[i] * x[3] + y[i] * (1 - x[3]))).join(',') + ')'; })()) : 0,
      tab: document.querySelectorAll('.top-tab-grid .report-tab .rt-ico img.ico3d').length, tabs: document.querySelectorAll('.top-tab-grid .report-tab').length,
      act: document.querySelectorAll('.fst-s1 .fst-act img.ico3d').length, trk: document.querySelectorAll('.fst-trk img.ico3d').length, trkN: document.querySelectorAll('.fst-trk').length,
      say: !!document.querySelector('#fstBar .fst-say .tz-char') };
  });
  /* 판 X831 — 11월 모양은 입력 기둥이 남색 판입니다. 지키려던 뜻(글씨가 바탕에서 읽힌다)은 아래 두 줄이 그 바탕으로 잽니다 */
  is(r.low.length === 0, '입력 기둥 글씨가 기둥 바탕에서 4.5 이상 — ' + (r.low.map(x => x.t + ' ' + x.c.toFixed(2)).join(' · ') || '다 넘음'));
  is(r.inpC >= 4.5, '입력 칸 글씨 대비 ' + r.inpC.toFixed(2));
  is(r.tab === r.tabs && r.tabs >= 11, `메뉴 칸 ${r.tabs}개가 모두 3D 그림 — ${r.tab}`);
  /* 판 X831 — 사장님 말씀 (2026-12-12) 「발표덱 … 그건 없애고, 따로 그 메뉴들을 분리해줘」 · 고르신 것 「계산기에서 빼서 본체로」 — 보여 줄 자료 바로 가기는 계산기 메뉴에서 빠졌습니다 */
  is(r.act === 2 && r.trkN === 0, `STEP 1 문 둘이 3D 그림 · 보여 줄 자료 바로 가기는 없다(판 X831) — ${r.act} · ${r.trkN}`);
  is(r.say, '한 줄 결론을 캐릭터가 말한다');
  await f.emulateMedia({ media: 'print' });
  is(await f.evaluate(() => [...document.querySelectorAll('.tz-char')].every(e => getComputedStyle(e).display === 'none')), '인쇄에서는 캐릭터를 숨긴다');
  await f.close();

  console.log('[3] 쉬운 상담');
  const z = await page('app/재무설계/쉬운계산기_목업.html');
  const zr = await z.evaluate((T) => { const think = T, n = [...document.querySelectorAll('.pg[data-c="q"]')].map(p => { const im = p.querySelector('.tz-q img.tz-char'); return !!im && im.src === think; });
    return { q: n, cover: !!document.querySelector('#p1 .cover img.tz-char') }; }, I.think);
  is(zr.q.length === 4 && zr.q.every(Boolean), '퀴즈 넷마다 「생각하는 얼굴」 — ' + zr.q.join(','));
  is(zr.cover, '표지에 「안내하는 사람」');
  await z.close();

  console.log('[4] 상담 자료');
  const d = await page('app/재무설계/상담덱.html?grp=' + encodeURIComponent('재무') + '&track=w');
  const dr = await d.evaluate((G) => { const got = k => { const i = A.T.w.s.findIndex(x => x.k === k); open_('w', i); const im = document.querySelector('.sl .L img.tz-char'); return im ? (im.src === G.think ? 'think' : im.src === G.guide ? 'guide' : '?') : ''; };
    return { hook: got('hook'), fact: got('fact'), act: got('act') }; }, { think: I.think, guide: I.guide });
  is(dr.hook === 'think' && dr.act === 'guide' && dr.fact === '', `① 질문 「생각하는 얼굴」 · ⑤ 해답 「안내하는 사람」 · ② 현실은 비움 — ${dr.hook} · ${dr.act} · ${dr.fact || '없음'}`);
  await d.close();

  is(errs.length === 0, '안 터졌다' + (errs.length ? ' — ' + errs[0] : ''));
  await b.close();
  if (bad.length) { console.error(`\n✗ check-tzfin — 고칠 자리 ${bad.length}곳`); process.exit(1); }
  console.log('\n✓ check-tzfin — 재무설계 세 화면이 토스 결 · 3D 그림 · 캐릭터로 섭니다');
})().catch(e => { console.error(e); process.exit(1); });
