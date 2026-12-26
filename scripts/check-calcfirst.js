/* check-calcfirst — 발표 덱은 계산이 맨 앞, 강의는 그 뒤 (판 X866)

   사장님 말씀 (2026-12-13) 「발표덱에서 계산하는게 뒤에 있는게 그게 맨 앞으로 나오게 하고,
   뒤에 고객을 이해시킬수 있도록 강의자료 다시 다듬어줘」

   이 자가 지키는 것 (발표 차례 DECK 한 곳에서 읽습니다 — 5번)
     [1] 여섯 갈래 모두 표지 바로 뒤가 그 갈래의 계산 장이다 (CALC 표가 가리키는 장 · 교육자금은 ecalc2)
     [2] 계산 장이 강의 장보다 다 앞이다 — 계산 장 무리 뒤에 이음 장(?br)이 서고, 강의는 그 뒤
     [3] 이음 장의 목차 단추가 가리키는 장이 다 그 갈래 차례 안에, 이음 장보다 뒤에 있다 (눌러서 갈 곳이 있다)
     [4] 이음 장은 발표에서만 선다 — 스크롤 화면에는 안 선다
     [5] 설계사에게 하는 말(legacy3 · erg · ecalc 입력 폼)은 고객 발표 차례에 없다
   ★ 되돌려 보았습니다 (8번) — 판 X866 바로 전 덱을 넣으면 [1] · [2] · [3] · [4] 가 웁니다.
   ⚠ 브라우저 없이 몇 초. */
const fs = require('fs'), path = require('path');
const F = process.argv[2] || path.join(__dirname, '..', 'app', '상담자료', '통합상담_APEX.html');
const S = fs.readFileSync(F, 'utf8');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };

const dk = S.slice(S.indexOf('const DECK = {'), S.indexOf('function presList'));
const deck = {};
for (const k of 'wdtech') { const m = new RegExp('\\n\\s*' + k + ':\\[([^\\]]*)\\]').exec(dk); deck[k] = m ? (m[1].match(/'(\w+)'/g) || []).map(s => s.slice(1, -1)) : []; }
/* 갈래마다 「계산 장」 무리 — 이름으로 가려 냅니다. 걸개는 여기 한 곳 (8번) */
const CALCRE = { w: /^(calc\w*|how)$/, d: /^dcalc\w*$/, t: /^(tgrow\w*|tfund\w*)$/, e: /^ecalc\w*$/, c: /^cpcalc\w*$/, h: /^hcalc\w*$/ };
const NAME = { w: '₩연금', d: '달러', t: '투자', e: '교육자금', c: '쿠폰', h: '상속' };

console.log('[1] 표지 바로 뒤가 계산 장');
for (const k of 'wdtech') is(deck[k].length > 2 && CALCRE[k].test(deck[k][1]), NAME[k] + ' — 2번째 장 ' + deck[k][1]);

console.log('[2] 계산 장 무리 → 이음 장 → 강의');
for (const k of 'wdtech') {
  const L = deck[k], br = L.indexOf(k + 'br');
  const calcAt = L.map((id, i) => CALCRE[k].test(id) ? i : -1).filter(i => i >= 0);
  const lastCalc = Math.max.apply(null, calcAt);
  const tight = calcAt.every((x, i) => x === i + 1);
  is(br > 0 && tight && lastCalc === br - 1 && br < L.length - 2,
     NAME[k] + ' — 계산 ' + calcAt.length + '장이 붙어서 맨 앞, 이음 장(' + k + 'br)이 ' + (br + 1) + '번째, 강의 ' + (L.length - br - 2) + '장');
}

console.log('[3] 이음 장 목차가 갈 곳이 있다');
for (const k of 'wdtech') {
  const m = new RegExp('<section class="pbridge" id="' + k + 'br">([\\s\\S]*?)</section>').exec(S);
  const to = m ? (m[1].match(/data-pj="(\w+)"/g) || []).map(s => s.slice(9, -1)) : [];
  const br = deck[k].indexOf(k + 'br');
  const off = to.filter(id => deck[k].indexOf(id) <= br);
  is(to.length >= 4 && off.length === 0, NAME[k] + ' — 목차 ' + to.length + '줄' + (off.length ? ' · 갈 곳 없음: ' + off.join(',') : ''));
}
is(/closest\('\.pbr-st'\)[\s\S]{0,200}PRES\.list\.findIndex[\s\S]{0,80}presGo\(/.test(S), '목차 단추를 누르면 그 장으로 간다(PRES.list 에서 찾아 presGo)');

console.log('[4] 이음 장은 발표에서만');
is(/body:not\(\.present\) section\.pbridge\{display:none!important\}/.test(S), '스크롤 화면에서는 숨는다');

console.log('[5] 설계사에게 하는 장은 고객 발표에 없다');
const staff = ['legacy3', 'erg', 'ecalc'];
const leak = staff.filter(id => Object.values(deck).some(L => L.indexOf(id) >= 0));
is(leak.length === 0, staff.join(' · ') + ' 없음' + (leak.length ? ' — 들어감: ' + leak.join(',') : ''));

console.log('\n' + '─'.repeat(30));
if (bad) { console.log('✗ ' + bad + '가지 빨간불 — 발표 덱에서 계산이 맨 앞이 아닙니다'); process.exit(1); }
console.log('✓ 여섯 갈래 모두 계산이 맨 앞, 강의는 그 뒤입니다');
