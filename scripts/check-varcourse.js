/* 📈 <b>변액 과정 — 신입 4주 다음 길이 서나</b> — 판 X888

   사장님 말씀 (2026-12-14) — 「성장로드맵 다 지워버리고, 이거로(신입 4주 교과서) 하나 만들고 싶은데, 그리고
   이걸 이어서 더욱 더 전문가로 성장하도록 변액교육 보험마스터아카데미에 변액교육으로 이어지기로 해줘」.

   보험 마스터 아카데미 안 #VAR — 여덟 걸음(app/보험아카데미/varcourse.js 의 VC_STEPS 한 곳).
   걸음마다 「볼 것」 은 이미 있는 재무 마스터 덱(FM_DECKS 키 · 몇 장)과 보험 마스터 6 · 7권의 쪽만 가리킵니다.

   여기서 재는 것 (브라우저 안 띄움 — 그 파일들을 그대로 읽어 돌립니다 · 몇 초)
     [1] 걸음 여덟 — 목표 · 볼 것 · 합격이 다 있다
     [2] ★ 덱 키가 FM_DECKS 에 있고, 적은 장(특히 N장)이 그 덱 파일에 <b>정말 있다</b>.
         합격 글이 「덱 N장」 의 「…」 를 말하면, 그 장의 제목이 <b>정말 그 말</b>이다 — 덱을 고치면 웁니다 (1번)
     [3] ★ 교재 쪽(#BM7-31)이 그 권에 있다 — 쪽 제목은 books.js 의 BOOKS 그대로 (5번)
     [4] 세금 · 돈 (2번) — 한도 · 나이 · 개월 · 금액 숫자가 없다 · 「요건 충족 시」 · 「심사 결과에 따릅니다」 ·
         「원금이 보장되지 않습니다」 를 바닥에 적는다 · 「비과세 상품입니다」 라고 결론을 말하지 않는다
     [5] 교재에 붙었다 — 맨 위 탭(VAR) · 왼쪽 메뉴 · 라우터 · 탭 켜기
     [6] ★ 이어진다 — 교과서가 남긴 요약 열쇠 = 변액 과정이 읽는 열쇠 = 🌱 성장 과정이 읽는 열쇠(같은 이름 하나) ·
         변액 과정은 합격을 누를 때마다 요약을 남긴다 · 교과서 4주 구성 맨 밑과 통과 줄에서 #VAR 로 간다
     [7] 그려 보면 — 여덟 칸 · 볼 것 칩 · 부서진 값 없음 · 합격을 누르면 요약 수가 오르고 다시 누르면 지운다

   ⚠ 되돌림: 장 번호 틀리게 · 쪽 번호를 권 밖으로 · 탭 한 줄 지우기 · 요약 열쇠 이름 바꾸기 · 바닥 말 지우기 — 다 웁니다. */
const fs = require('fs'), path = require('path'), vm = require('vm');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const ROOT = path.resolve(__dirname, '..');
const AC = path.join(ROOT, 'app', '보험아카데미'), FD = path.join(ROOT, 'app', '재무설계');
const rd = f => fs.readFileSync(f, 'utf8');
const VCS = rd(path.join(AC, 'varcourse.js')), FJS = rd(path.join(AC, 'finbooks.js')), BJS = rd(path.join(AC, 'books.js'));
const HTML = rd(path.join(AC, 'index.html')), GROW = rd(path.join(ROOT, 'app', 'apex-grow.js')), SIN = rd(path.join(ROOT, 'app', 'sinip.html'));

/* 그 파일들을 그대로 돌립니다 — 걸음 · 덱 · 권을 여기 베끼지 않습니다 (5번) */
const store = {};
const box = { console, JSON, Math, Date, String, Object, Array,
  localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } },
  document: { addEventListener() {}, createElement: () => ({}), head: { appendChild() {} }, querySelector: () => null } };
box.window = box; vm.createContext(box);
let ran = true;
try {
  vm.runInContext(FJS.replace(/\(function\(\)\{\s*var css[\s\S]*$/, ''), box);
  const m = /var BOOKS = (\{.*?\});\n/s.exec(BJS); box.BOOKS = JSON.parse(m[1]);
  vm.runInContext(VCS.replace(/\(function\(\)\{\s*var css[\s\S]*$/, ''), box);
} catch (e) { ran = false; console.log('    ' + e.message); }
const S = box.VC_STEPS || [];
const title = s => String(s || '').replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, '');
const deckTitles = {};
function slides(f) {
  if (deckTitles[f]) return deckTitles[f];
  const src = rd(path.join(FD, f));
  return (deckTitles[f] = src.split(/<section\b/).slice(1).map(x => { const m = /<h[12][^>]*>([\s\S]*?)<\/h[12]>/.exec(x); return m ? title(m[1]) : ''; }));
}

console.log('📈 변액 과정 — 신입 4주 다음 길 (판 X888)');
console.log('\n[1] 걸음 여덟');
is(ran && S.length === 8, '걸음 ' + S.length + '개를 읽었다 (여덟이 아니면 이 자가 아무것도 못 보는 것입니다 · 8번)');
is(S.every(s => s.k && s.t && s.goal && s.pass && (s.see || []).length), '걸음마다 목표 · 볼 것 · 합격이 있다');
is(S.map(s => s.k).join() === 'V1,V2,V3,V4,V5,V6,V7,V8', '걸음 이름이 V1 ~ V8 차례 · 겹침 없음');

console.log('\n[2] ★ 덱 — 키 · 장 번호 · 「덱 N장」 의 말이 그 장 제목인가');
const fmMiss = [], slideMiss = [], quoteMiss = [];
S.forEach(s => (s.see || []).filter(x => x.fm).forEach(x => {
  const d = box.fmOf ? box.fmOf(x.fm) : null;
  if (!d) { fmMiss.push(s.k + ':' + x.fm); return; }
  if (!x.s) return;
  const T = slides(d.f);
  x.s.forEach(n => { if (!(n >= 1 && n <= T.length && T[n - 1])) slideMiss.push(s.k + ' ' + x.fm + ' ' + n + '장(덱은 ' + T.length + '장)'); });
}));
S.forEach(s => {
  const re = /「([^」]+)」[^「]*?\(?(?:[가-힣]+ )?덱 (\d+)장\)?/g; let m;
  while ((m = re.exec(s.pass))) {
    const n = +m[2], want = title(m[1]).slice(0, 6);
    const decks = (s.see || []).filter(x => x.fm && x.s && x.s.indexOf(n) >= 0).map(x => box.fmOf(x.fm)).filter(Boolean);
    const hit = decks.some(d => (slides(d.f)[n - 1] || '').indexOf(want) >= 0);
    if (!hit) quoteMiss.push(s.k + ' 「' + m[1] + '」 덱 ' + n + '장 ← ' + decks.map(d => slides(d.f)[n - 1]).join(' / '));
  }
});
is(!fmMiss.length, '덱 키가 모두 재무 마스터(FM_DECKS)에 있다' + (fmMiss.length ? ' ← ' + fmMiss.join(', ') : ''));
is(!slideMiss.length, '「특히 N장」 이 모두 그 덱에 있다' + (slideMiss.length ? ' ← ' + slideMiss.join(', ') : ''));
const quoted = S.filter(s => /덱 \d+장/.test(s.pass)).length;
is(quoted >= 4 && !quoteMiss.length, '합격 글이 말하는 「…」(덱 N장) ' + quoted + '곳이 그 장의 제목과 같다' + (quoteMiss.length ? ' ← ' + quoteMiss.join(' · ') : ''));

console.log('\n[3] ★ 교재 쪽 — 그 권에 있나');
const bmMiss = [];
let bmN = 0;
S.forEach(s => (s.see || []).filter(x => x.bm).forEach(x => {
  bmN++;
  const b = box.BOOKS[x.bm], pg = b && b.s && b.s[x.p - 1];
  if (!pg || !String(pg[1] || '').trim()) bmMiss.push(s.k + ' ' + x.bm + '-' + x.p + (b ? '(권은 ' + b.s.length + '쪽)' : '(없는 권)'));
}));
is(bmN >= 8 && !bmMiss.length, '교재 쪽 ' + bmN + '곳이 모두 그 권에 있고 제목이 있다' + (bmMiss.length ? ' ← ' + bmMiss.join(', ') : ''));
const v3 = (S[2] && S[2].see || []).filter(x => x.bm === 'BM7').map(x => title((box.BOOKS.BM7.s[x.p - 1] || [])[1]));
is(v3.some(t => /투자계좌/.test(t)) && v3.some(t => /최저보증/.test(t)), 'V3 변액의 구조가 7권 「변액은 보험 안에 든 투자 계좌」 · 「최저보증」 쪽을 가리킨다 ← ' + v3.join(' / '));

console.log('\n[4] 세금 · 돈 (2번)');
const txt = S.map(s => [s.t, s.goal, s.pass].join(' ')).join(' ');
const num = txt.match(/\d[\d,.]*\s*(세\b|세 |개월|년|만\s*원|억|%|원\b)/g);
is(!num, '걸음 글에 한도 · 나이 · 개월 · 금액 숫자가 없다' + (num ? ' ← ' + num.join(', ') : ''));
is(!/비과세 상품입니다|비과세 상품이에요/.test(txt), '「비과세 상품입니다」 라고 결론을 말하지 않는다');
is(/요건 충족 시/.test(txt) && /세무 전문가/.test(txt), 'V5 비과세는 「요건 충족 시」 와 「세무 전문가」 를 말한다');
const foot = (/<div class="foot">([\s\S]*?)<\/div>/.exec(VCS) || [, ''])[1];
is(/요건 충족 시/.test(foot) && /심사 결과에 따릅니다/.test(foot) && /원금이 보장되지 않습니다/.test(foot),
   '바닥에 「요건 충족 시」 · 「심사 결과에 따릅니다」 · 「원금이 보장되지 않습니다」');

console.log('\n[5] 교재에 붙었다');
is(/<script src="varcourse\.js[^"]*"><\/script>/.test(HTML), '교재(index.html)가 varcourse.js 를 싣는다');
is(/else if\(window\.vcIsRoute && vcIsRoute\(id\)\)\{ v\.innerHTML = vcView\(\); \}/.test(HTML), '라우터가 #VAR 를 변액 과정으로 그린다');
is(/vcNavHtml\(\)/.test(HTML), '왼쪽 메뉴에 「변액 과정」 한 줄');
is(/data-bktab=\\?"VAR\\?"/.test(BJS) && /vcIsRoute\(location\.hash\.replace\('#',''\)\)\) tab = 'VAR'/.test(BJS), '맨 위 탭 줄에 [📈 변액 과정] · #VAR 이면 그 탭이 켜진다');

console.log('\n[6] ★ 이어진다 — 요약 열쇠 하나');
const k = (src, re) => (re.exec(src) || [, ''])[1];
const kSin = k(SIN, /var SN_SUM='([^']+)'/), kVcS = k(VCS, /VC_SINIP = '([^']+)'/), kGrS = k(GROW, /GR_SUM_SINIP='([^']+)'/);
const kVc = k(VCS, /VC_SUM = '([^']+)'/), kGrV = k(GROW, /GR_SUM_VAR='([^']+)'/);
is(kSin && kSin === kVcS && kSin === kGrS, '교과서 요약 열쇠가 셋 다 같다 ← ' + [kSin, kVcS, kGrS].join(' · '));
is(kVc && kVc === kGrV, '변액 과정 요약 열쇠를 🌱 성장 과정이 그대로 읽는다 ← ' + [kVc, kGrV].join(' · '));
is(/function vcSave\(v\)\{[^\n]*vcSumWrite\(v\);/.test(VCS), '합격을 누를 때마다 요약을 남긴다');
is(/function snSaveLocal\(\)\{[^\n]*snSumWrite\(\);\}/.test(SIN) && /snLoad\(\);snSumWrite\(\);render\(\)/.test(SIN), '교과서는 열 때 · 저장할 때마다 요약을 남긴다');
is((SIN.match(/href="보험아카데미\/index\.html#VAR" data-govar="1"/g) || []).length >= 2 && /window\.parent\.bohumAt\('VAR'\)/.test(SIN),
   '교과서 → 변액 과정 길 — 통과 줄 · 4주 구성 맨 밑(앱 안이면 앱 교재 화면으로)');

console.log('\n[7] 그려 보면');
let h = '', h2 = '', sum1 = null, sum2 = null;
try {
  store[kSin] = JSON.stringify({ name: '홍길동', done: 44, of: 44, pass: true, text: '통과' });
  h = box.vcView();
  box.vcSave((() => { const v = box.vcState(); v.done.V1 = '2026-12-14'; return v; })());
  sum1 = JSON.parse(store[kVc] || 'null');
  box.vcSave((() => { const v = box.vcState(); delete v.done.V1; return v; })());
  sum2 = JSON.parse(store[kVc] || 'null'); h2 = box.vcView();
} catch (e) { console.log('    ' + e.message); }
is((h.match(/class="vc-st/g) || []).length === 8 && (h.match(/class="vc-see"/g) || []).length >= 16, '여덟 칸 · 볼 것 칩 ' + (h.match(/class="vc-see"/g) || []).length + '개');
is(!/undefined|NaN|\[object/.test(h + h2), '부서진 값이 없다');
is(/홍길동 · 과제 44 \/ 44 · <b>통과<\/b>/.test(h), '맨 위에 교과서 판정을 읽어 보여 준다(교과서가 남긴 그대로)');
is(sum1 && sum1.done === 1 && sum1.of === 8 && sum1.next && sum1.next.k === 'V2' && sum2 && sum2.done === 0,
   '합격 → 요약 1 / 8 · 다음 V2 · 다시 누르면 0 ← ' + JSON.stringify(sum1 && { d: sum1.done, n: sum1.next && sum1.next.k }));

console.log(bad ? ('\n✗ ' + bad + '건 어긋남') : '\n✓ 신입 4주 다음 — 변액 과정 여덟 걸음이 교재 안에 서고, 덱 · 쪽은 있는 것만 가리킵니다');
process.exit(bad ? 1 : 0);
