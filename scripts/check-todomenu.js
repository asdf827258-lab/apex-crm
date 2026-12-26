/* ═══════════════════════════════════════════════════════════
   check-todomenu.js — 📋 <b>내 할 일</b>이 메뉴에서 바로 열리나 (판 X634)

   사업단장 말씀 (2026-11-29) — 「메뉴에 넣어줘」. 몸은 따로 떨어진 「📋 APEX 할 일」 앱
   (https://apex-hb-todo.netlify.app · 같은 CRM 아이디 · 자기 칸만 보임).

     [1] ★★ 왼쪽 메뉴 다섯 자리 — TABS(하루 시작 · ak 홈 = 누구나) · TAB_META · NAV_WHEN · T_SKIN · LINKS(열기 단추)
     [2] ★★ 누르면 새 창 — go('mytodo') 가 그 클릭 자리에서 window.open(TODO_SITE, noopener) · 주소는 TODO_SITE 한 곳
     [3] ★  새 홈 「☰ 다른 메뉴」 👥 고객 묶음 · 자비스 시트 맨 위 단추(열 수 있을 때만)
     [4] ★  되돌림 — 새 창 줄을 빼면 이 자가 웁니다 (8번)
   ═══════════════════════════════════════════════════════════ */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = p => fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const IX = rd('app/index.html'), HV = rd('app/home-v2.js');

function check(ix, hv) {
  const r = {};
  /* 판 X883 — 예전에는 「내 업적 입력 바로 다음」 을 걸개로 삼았습니다. 하루 시작을 묶으며 내 업적 입력이 「🗂 하루 도구」 로
     들어가(hide) 그 줄의 글이 바뀌자, 내 할 일은 멀쩡히 서 있는데 이 줄만 울었습니다. 지키려던 것은
     「하루 시작 묶음에 내 할 일이 <b>누구나 보이게</b>(hide 없이 · 문 = 홈) 서 있나」 입니다 (CLAUDE.md 8번). */
  { const gi = ix.indexOf("{group:'하루 시작',items:["), ge = gi > 0 ? ix.indexOf("{group:'", gi + 10) : -1, blk = gi > 0 ? ix.slice(gi, ge > 0 ? ge : gi + 9000) : '';
    r.tabs = blk.indexOf("{id:'mytodo',icon:'📋',title:'내 할 일',cnt:'',ak:'홈'}") > 0; }
  r.meta = /\n mytodo:\{tag:'MY',title:'내 할 일',desc:'[^']{1,80}'\}/.test(ix);
  r.when = /myperf:'today', mytodo:'today'/.test(ix);
  r.skin = /var T_SKIN=\{myperf:1,mytodo:1,/.test(ix);
  r.site = (ix.match(/var TODO_SITE='(https:\/\/apex-hb-todo\.netlify\.app\/?)';/) || [])[1] || '';
  r.links = /\{tab:'mytodo',[^\n]*links:\[\{t:'[^']+',u:TODO_SITE\}(,\{t:'[^']+',u:'todo-widget\.html'\})?\]\}/.test(ix);   /* 둘째 단추 = 🖥 할 일 위젯(판 X672) */
  /* 주소 줄(replaceState) 바로 뒤 — 빠른 return 들보다 앞이라 어느 화면에서 와도 닿음 (check-stay 3000자 규칙 때문에 맨 앞에 못 둠) */
  const g = (ix.match(/function go\(tab\)\{[\s\S]{0,4000}/) || [''])[0];
  r.open = /history\.replaceState\(null,'','#'\+tab\); \}catch\(e\)\{\}\n[^\n]*\n\s*try\{ if\(tab==='mytodo'&&typeof TODO_SITE==='string'&&\(!navigator\.userActivation\|\|navigator\.userActivation\.isActive\)\)window\.open\(TODO_SITE,'_blank','noopener'\)/.test(g);
  r.more = /cust: \[[^\]]*'myperf', 'mytodo'/.test(hv);
  { const j = hv.indexOf('function jvSheet()'), c = hv.indexOf("can('mytodo') ? ", j), o = hv.indexOf("go(\\'mytodo\\')", c); r.jv = j > 0 && c > j && c - j < 1600 && o > c && o - c < 300; }
  return r;
}
const R = check(IX, HV);
console.log('[1] 왼쪽 메뉴 다섯 자리');
is(R.tabs, "TABS 「하루 시작」 묶음 안에 {id:'mytodo',icon:'📋',title:'내 할 일',ak:'홈'} — 숨김 없이 (누구나)");
is(R.meta && R.when && R.skin, 'TAB_META · NAV_WHEN(today) · T_SKIN');
is(R.links && !!R.site, "LINKS — 「열기」 단추가 TODO_SITE(" + R.site + ')');
console.log('[2] 누르면 새 창');
is(R.open, "go('mytodo') 가 주소 줄 바로 뒤에서 새 창(noopener) — 빠른 return 보다 앞 · 클릭 자리에서 열어 팝업이 안 막힘");
is((IX.match(/apex-hb-todo\.netlify\.app/g) || []).length === 1, '할 일 앱 주소는 TODO_SITE 한 곳(5번)');
console.log('[3] 새 홈');
is(R.more, '「☰ 다른 메뉴」 👥 고객 묶음에 내 할 일');
is(R.jv, '자비스 시트 맨 위 「📋 내 할 일」 단추 — 열 수 있을 때만(can)');
try { new Function(HV); is(true, 'home-v2.js 문법'); } catch (e) { is(false, 'home-v2.js 문법 — ' + e.message); }
console.log('[4] 되돌림');
is(!check(IX.replace("window.open(TODO_SITE,'_blank','noopener')", 'void 0'), HV).open, '새 창 줄을 빼면 → 잡음');
console.log(bad ? '✗ ' + bad + '곳이 어긋났습니다' : '✓ 내 할 일 메뉴 — 다 맞습니다');
process.exit(bad ? 1 : 0);
