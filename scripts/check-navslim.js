/* check-navslim.js — 🧰 왼쪽 메뉴(☰ 서랍) 아래 목록은 거두고, 메뉴는 「도구」 한 곳에서 (판 X623)

   사장님 말씀 (2026-11-29) 「도구에 메뉴 전부 분리 되어있으면, 왼쪽에 밑에 메뉴가 너무 많은데, 이 부분 다 안보이게 지우고,
   도구에서만 메뉴내용 볼수 있도록 하면 어떨까?」 → 「즐겨찾기 도구에서 할수 있도록해 둘다 지워」(PC · 폰 둘 다)

   재는 것
     [1] 묻는 곳은 navSlim 하나 — 자동 점검 브라우저(webdriver) · 「↩ 예전 메뉴」 고른 기기만 예전 서랍
     [2] 서랍 목록 자리(navPaintBody) — 찾지 않을 때는 「🧰 메뉴 전체는 도구에」 한 칸 · 찾을 때는 예전처럼 전부에서
     [3] 서랍 위(공지 · 자비스 · 오늘 하루 · 설치 · 🔎 찾기)는 그대로 — navFixHtml 은 안 건드림
     [4] ☆ 즐겨찾기는 도구 줄마다 — 같은 navFavToggle(같은 자리) · 줄 열기와 안 겹침 · 누르면 도구를 다시 그림
     [5] 도구 끝 「☰ 메뉴 전체」 는 예전 메뉴일 때만 · navMark 가 목록 없는 서랍을 헛되이 다시 그리지 않음
     [6] 지운 화면 없음 — 도구 묶음(NAV_WHEN)이 그대로 · 새 저장 코드 없음                           */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const IX = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = t => console.log('\n' + t);
const fn = n => { const i = IX.indexOf('function ' + n + '('); if (i < 0) return ''; const j = IX.indexOf('\nfunction ', i + 10); return IX.slice(i, j > i ? j : i + 4000); };

head('[1] navSlim 한 곳');
const SL = fn('navSlim');
let run = null;
try {
  const mk = (wd, old) => { const c = { window: { navigator: { webdriver: wd } }, localStorage: { getItem: k => (k === 'apex_nav_old' && old) ? '1' : null } }; vm.createContext(c); vm.runInContext(SL, c); return c.navSlim(); };
  run = { human: mk(false, false), robot: mk(true, false), old: mk(false, true) };
} catch (e) { console.log('    ' + e.message); }
is(run && run.human === true && run.robot === false && run.old === false, '사람 = 새 메뉴 · 자동 점검 브라우저 · 「↩ 예전 메뉴」 기기 = 예전 서랍');

head('[2] 서랍 목록 자리');
const PB = fn('navPaintBody');
is(/var slim=\(typeof navSlim==='function'\)&&navSlim\(\);\s*if\(slim&&!NAV_Q\)\{ body\.innerHTML=navSlimHtml\(\); return; \}/.test(PB), '찾지 않을 때는 목록 대신 navSlimHtml 한 칸');
is(/var h=\(slim\?'':\(navSlimBackHtml\(\)\+ezBarHtml\(\)\)\)\+navTopHtml\(\);/.test(PB) && /navVisGroups\(\)/.test(PB), '찾을 때는 예전처럼 전부에서(간편/전체 스위치만 안 세움)');
const SH = fn('navSlimHtml');
is(/onclick="navSlimTools\(\)"/.test(SH) && /메뉴 전체는 도구에/.test(SH) && /navSlimSet\(false\)/.test(SH) && /↩ 예전 메뉴/.test(SH), '「🧰 메뉴 전체는 도구에」 + 「↩ 예전 메뉴」(이 기기만)');
is(/tbGo\('tools'\)/.test(fn('navSlimTools')) && /classList\.remove\('open'\)/.test(fn('navSlimTools')), '누르면 폰 서랍을 닫고 도구 화면으로');
is(/navSlimSet\(true\)/.test(fn('navSlimBackHtml')) && /webdriver/.test(fn('navSlimBackHtml')), '예전 메뉴를 고른 기기에는 「새 메뉴로」 돌아가는 길(자동 점검에는 안 섬)');

head('[3] 서랍 위는 그대로');
const FX = fn('navFixHtml');
is(/navJvTopHtml\(\)/.test(FX) && /id="navMain"/.test(FX) && /id="navFind"/.test(FX) && /phone_app/.test(FX) && !/navSlim/.test(FX), '자비스 · 오늘 하루 · 설치 · 🔎 찾기 칸은 손 안 댐');

head('[4] ☆ 즐겨찾기 — 도구 줄마다');
const TB = fn('tlpBodyHtml');
is(/navIsFav\(it\.id\)/.test(TB) && /class="tlp-fav'/.test(TB) && /onclick="navFavToggle\(\\''\+osEsc\(it\.id\)\+'\\',event\);tlpPaint\(\)"/.test(TB), '줄마다 ☆/★ — navFavToggle(같은 자리) 뒤 도구를 다시 그림');
is(/if\(ev&&ev\.stopPropagation\)ev\.stopPropagation\(\);/.test(fn('navFavToggle')), '☆ 를 눌러도 그 화면이 안 열림(navFavToggle 이 누름을 멈춤)');
is(/'\.tlp-fav\{/.test(IX) && /\.tlp-fav\.on\{/.test(IX), '☆ 꼴은 도구 CSS 한 곳(.tlp-fav)');

head('[5] 도구 끝 · navMark');
const RT = fn('renderToolsPage');
is(/if\(\(typeof navSlim==='function'\)&&navSlim\(\)\)/.test(RT) && (RT.match(/tlp-more/g) || []).length === 1, '「☰ 메뉴 전체」 단추는 예전 메뉴일 때만(새 메뉴엔 ☆ 안내)');
is(/!NAV_Q&&!\(typeof navSlim==='function'&&navSlim\(\)\)&&typeof ezOn==='function'&&ezOn\(\)/.test(fn('navMark')), 'navMark — 목록 없는 서랍을 화면 옮길 때마다 다시 그리지 않음');

head('[6] 지운 것 없음 · 저장 없음');
is(/function tlpGroups\(/.test(IX) && /NAV_WHEN_G/.test(fn('tlpGroupsBy')) && /for\(id in NAV_WHEN\)/.test(fn('tlpGroupsBy')), '도구 묶음은 NAV_WHEN 그대로(화면 전부)');
const NEW = SL + PB + SH + fn('navSlimSet') + fn('navSlimTools') + fn('navSlimBackHtml');
is(!/sb\.|\.from\(|\.rpc\(|fetch\(/.test(NEW) && (NEW.match(/localStorage\.setItem/g) || []).length === 1, '서버 안 부름 · 이 기기 한 줄(apex_nav_old)만');

head('[7] 즐겨찾기 띠 끝 딱지 (판 X638)');
const TP = fn('tnPaint');
is(/if\(\(typeof navSlim==='function'\)&&navSlim\(\)\)\s*h\+='<button type="button" class="tn-more" onclick="navSlimTools\(\)">🧰 메뉴 전체<\/button>';\s*else\s*h\+='<button type="button" class="tn-more" onclick="toggleNav\(\)">☰ 메뉴 전체<\/button>';/.test(TP), '새 메뉴 = 「🧰 메뉴 전체」 → 도구 화면 · 예전 메뉴 · 자동 점검 = 「☰ 메뉴 전체」 → 서랍(같은 tn-more 칸)');

console.log(bad ? ('\n✗ ' + bad + '건 어긋남') : '\n✓ 메뉴는 도구 한 곳 · 서랍 위와 찾기는 그대로 · ☆ 는 도구에서');
process.exit(bad ? 1 : 0);
