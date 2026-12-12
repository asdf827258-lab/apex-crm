/* 🎨 <b>재무 마스터 아카데미 — 옷(skin) 셋</b> — 옷이 한 곳에만 있나 · 바탕이 밝은가 · 글이 읽히나
   판 X796 · 사장님 말씀 2026-12-05 「테마 왜 안바꿔」
   원본 「보험 마스터 아카데미」 가 토스 파랑이라 틀을 따 온 교재 · 덱이 예전 덱과 똑같아 보였습니다.
   그래서 옷을 셋 두었습니다 — 네이비 · 골드(기본) · 차콜 · 샴페인 · 아카데미 블루(원본).
   몸: app/재무설계/finacad-core.js (SKINS) · 연금세금_아카데미.html · 부자고민_계산덱.html

   ── 보는 것 (브라우저 없음 · 몇 초) ───────────────────────────
     [1] 한 곳 — 옷의 색 값은 finacad-core.js 의 SKINS 한 벌뿐 · 두 화면의 옷 자리(data-skin)에는 색 값을 박지 않는다 (5번)
     [2] 셋 — 옷마다 같은 칸을 다 갖췄나 · 기본은 네이비 · 골드 · 두 화면 모두 그 옷으로 열린다 · 원본(blue)은 그림 칠을 안 바꾼다
     [3] 이름 — --blue 같은 색 이름이 남아 있지 않다(금색을 담은 --blue 는 거짓말) · 강조는 --ac · --hi
     [4] 고르기 — 두 화면이 점 셋(skinPicker)을 세운다 · 덱은 T 키 · 발표자 창과 같이 바뀐다
     [5] 흰색 고정 — 옷마다 바탕 · 칸이 밝다 · data-theme="light" · color-scheme (check-lightmode 의 말씀 「테마가 바뀌면 안 되니까」 — 다크로 가는 옷 0)
     [6] 읽히나 — 옷마다 글 · 바탕 대비를 실제로 잰다 (본문 7 이상 · 작은 강조 4.5 이상 · 왼쪽 띠 글 7 이상)
     [7] 바깥 — 옷 기억은 주소(?skin=)에만 · 이 기기 저장 0 · 서버 0 */
const fs = require('fs');
const vm = require('vm');
const CORE = 'app/재무설계/finacad-core.js';
const PAGES = ['app/재무설계/연금세금_아카데미.html', 'app/재무설계/부자고민_계산덱.html', 'app/재무설계/연금변액_클로징덱.html', 'app/재무설계/변액확신_40장.html'];   /* 판 X798 — 클로징 덱도 같은 옷 · 판 X799 변액 확신 40장도 */
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const core = fs.readFileSync(CORE, 'utf8');
/* 판 X798 — 덱의 틀 · 옷 · 키는 같이 쓰는 finacad-deck.css · .js 한 곳. 덱이 그것을 부르면 그 몸까지 한 화면으로 읽습니다 */
const DCSS = fs.readFileSync('app/재무설계/finacad-deck.css', 'utf8'), ENG = fs.readFileSync('app/재무설계/finacad-deck.js', 'utf8');
const pages = PAGES.map(f => { const raw = fs.readFileSync(f, 'utf8');
  const css = (raw.match(/<style>([\s\S]*?)<\/style>/g) || []).map(x => x.replace(/<\/?style>/g, '')).join('\n') + (/href="finacad-deck\.css"/.test(raw) ? '\n' + DCSS : '');
  return { f, raw, css, s: raw + (/<script src="finacad-deck\.js"><\/script>/.test(raw) ? '\n' + ENG : '') + (/href="finacad-deck\.css"/.test(raw) ? '\n' + DCSS : '') }; });
const nm = f => f.split('/').pop();

/* SKINS 를 실제로 꺼내 본다 — 글자 모양이 아니라 값으로 잰다 (8번) */
let SK = null, ORD = null;
try {
  const a = core.indexOf('var SKIN_ORDER='), b = core.indexOf('function skinCss(');
  const box = {}; vm.runInNewContext(core.slice(a, b) + ';out={S:SKINS,O:SKIN_ORDER};', box); SK = box.out.S; ORD = box.out.O;
} catch (e) { console.log('    ' + e.message); }

console.log('[1] 옷의 색 값은 한 곳');
is(!!SK && (core.match(/var SKINS=/g) || []).length === 1, 'finacad-core.js 에 SKINS 한 벌');
pages.forEach(p => {
  is(!/var SKINS=|SKIN_ORDER=/.test(p.s), nm(p.f) + ' — 옷 표를 따로 두지 않는다');
  const css = p.css;
  const rules = css.match(/html[^{]*data-skin[^{]*\{[^}]*\}/g) || [];
  const hexIn = rules.filter(r => /#[0-9a-fA-F]{3,6}\b/.test(r.replace(/^[^{]*/, '')));
  is(rules.length > 0 && hexIn.length === 0, nm(p.f) + ' — 옷 자리 ' + rules.length + '곳 · 색은 var(--…) 로만 ' + (hexIn.length ? hexIn[0].slice(0, 80) : ''));
});

console.log('[2] 옷 셋 · 기본은 네이비 · 골드');
if (SK) {
  is(ORD && ORD.length === 3 && ORD[0] === 'gold' && ORD.every(k => SK[k]), '옷 셋 (' + (ORD || []).join(' · ') + ') · 맨 앞이 기본 gold');
  const keys = Object.keys(SK.blue.v).sort().join(',');
  ORD.forEach(k => is(Object.keys(SK[k].v).sort().join(',') === keys, k + ' — 칸 ' + Object.keys(SK[k].v).length + '개 · 원본과 같은 칸'));
  is(Object.keys(SK.blue.f).length === 0, '원본(blue)은 그림 칠을 안 바꾼다');
  const gk = Object.keys(SK.gold.f).sort().join(','), ck = Object.keys(SK.char.f).sort().join(',');
  is(gk === ck && gk.length > 0, '골드 · 차콜이 같은 원본 색을 다 바꾼다 (' + Object.keys(SK.gold.f).length + '색)');
  is(ORD.every(k => Object.keys(SK[k].f).every(h => /^#[0-9A-F]{6}$/.test(h) && /^#[0-9A-Fa-f]{6}$/.test(SK[k].f[h]))), '그림 짝은 대문자 원본 → 색');
}
pages.forEach(p => is(/<html[^>]*data-skin="gold"/.test(p.raw), nm(p.f) + ' — 네이비 · 골드로 열린다'));

console.log('[3] 색 이름이 거짓말하지 않는다');
pages.forEach(p => {
  const left = p.s.match(/--blue[\w-]*|var\(--gold2?\)|class="blue"/g);
  is(!left, nm(p.f) + ' — --blue · --gold · class="blue" 0 ' + (left ? left.slice(0, 3).join(' ') : ''));
});

console.log('[4] 고르기');
pages.forEach(p => is(/skinPicker\(\)/.test(p.s) && /id=\\?"skBox\\?"/.test(p.s), nm(p.f) + ' — 점 셋을 세운다'));
const deck = pages[1].s;
is(/k==='t'\|\|k==='T'\)skinNext\(\)/.test(deck), '덱 — T 키로 옷 바꾸기');
is(/bc\.postMessage\(\{skin:k\}\)/.test(deck) && /if\(d\.skin\)\{/.test(deck), '덱 — 발표자 창과 같이 바뀐다');

console.log('[5] 흰색 고정 — 다크로 가는 옷 0');
const lum = h => { const c = h.replace('#', ''); const v = [0, 2, 4].map(i => { let x = parseInt(c.substr(i, 2), 16) / 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
if (SK) ORD.forEach(k => { const v = SK[k].v; is(lum(v.paper) > 0.8 && lum(v.card) > 0.9 && lum(v['ac-l']) > 0.75, k + ' — 바탕 ' + v.paper + ' · 칸 ' + v.card + ' 밝다'); });
pages.forEach(p => is(/<html[^>]*data-theme="light"/.test(p.raw) && /name="color-scheme" content="light"/.test(p.raw), nm(p.f) + ' — data-theme="light" · color-scheme'));

console.log('[6] 글이 읽히나 — 대비를 잰다');
if (SK) ORD.forEach(k => {
  const v = SK[k].v, r = [['ink', 'paper', 7], ['ink', 'card', 7], ['ink2', 'card', 4.5], ['kick', 'paper', 4.5], ['ac-d', 'card', 4.5], ['ac-dd', 'ac-l', 4.5], ['rail-ink', 'rail', 7], ['rail-onink', 'rail', 4.5]];
  const low = r.filter(([a, b, n]) => cr(v[a], v[b]) < n).map(([a, b, n]) => a + '/' + b + ' ' + cr(v[a], v[b]).toFixed(1));
  is(!low.length, k + ' — 글 · 바탕 대비 ' + r.length + '쌍 ' + (low.length ? low.join(' · ') : '기준 넘음'));
});

console.log('[7] 옷 기억은 주소에만');
const skinFns = core.slice(core.indexOf('var SKIN_ORDER='), core.indexOf('})();', core.indexOf('function skinBoot')) + 5);
is(skinFns.length > 500 && !/localStorage|sessionStorage|fetch\(|XMLHttpRequest|cookie/.test(skinFns), '옷 코드 — 저장 · 서버 0 (주소 ?skin= 만)');

console.log(bad ? '\n✗ ' + bad + '개' : '\n✓ 옷 셋 — 한 곳 · 밝은 바탕 · 읽히는 대비 · 저장 0');
process.exit(bad ? 1 : 0);
