/* 📈 <b>변액 과정 — 정착 4주 다음 길이 서나</b> — 판 X888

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

console.log('📈 변액 과정 — 정착 4주 다음 길 (판 X888)');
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
is(/else if\(window\.vcIsRoute && vcIsRoute\(id\)\)\{ v\.innerHTML = vcView\(id\); \}/.test(HTML), '라우터가 #VAR · #RM 을 그 과정으로 그린다(판 X963 — 과정 표 한 벌)');
is(/vcNavHtml\(\)/.test(HTML), '왼쪽 메뉴에 「변액 과정」 한 줄');
is(/data-bktab=\\?"VAR\\?"/.test(BJS) && /vcIsRoute\(location\.hash\.replace\('#',''\)\)\) tab = location\.hash\.replace\('#',''\)/.test(BJS), '맨 위 탭 줄에 [📈 변액 과정] · #VAR 이면 그 탭이 켜진다');

console.log('\n[6] ★ 이어진다 — 요약 열쇠 하나');
const k = (src, re) => (re.exec(src) || [, ''])[1];
const kSin = k(SIN, /var SN_SUM='([^']+)'/), kVcS = k(VCS, /VC_SINIP = '([^']+)'/), kGrS = k(GROW, /GR_SUM_SINIP='([^']+)'/);
const kVc = k(VCS, /VC_SUM = '([^']+)'/), kGrV = k(GROW, /GR_SUM_VAR='([^']+)'/);
is(kSin && kSin === kVcS && kSin === kGrS, '교과서 요약 열쇠가 셋 다 같다 ← ' + [kSin, kVcS, kGrS].join(' · '));
is(kVc && kVc === kGrV, '변액 과정 요약 열쇠를 홈 「📚 공부」 의 grNow(apex-grow.js)가 그대로 읽는다 ← ' + [kVc, kGrV].join(' · '));
is(/function vcSave\(v[^)]*\)\{[^\n]*vcSumWrite\(v\b/.test(VCS), '합격을 누를 때마다 요약을 남긴다');
is(/function snSaveLocal\(\)\{[^\n]*snSumWrite\(\);\}/.test(SIN) && /snLoad\(\);[^\n]*snSumWrite\(\);render\(\)/.test(SIN), '교과서는 열 때 · 저장할 때마다 요약을 남긴다');
/* 판 X1037 — 길은 정착 4주 → 🎓 전문가 2주(한 길). 변액 과정은 그 7일차를 더 깊게 — 전문가 2주 7일차 칸에서 이 과정으로, 끝에서 전문가 2주로 돌아갑니다 */
is((SIN.match(/class="nextc[^"]*" data-view="ex"/g) || []).length >= 2 && /bohumAt\(a\.dataset\.goex\?'EX':'VAR'\)/.test(SIN),
   '교과서 → 다음 과정은 🎓 전문가 2주 — 통과 줄 · 4주 구성 맨 밑 (판 X1037)');
is(/\{ k: 'D7'[\s\S]*?\{ go: 'VAR' \}/.test(fs.readFileSync(path.join(ROOT, 'app/보험아카데미/excourse.js'), 'utf8')) && /next: 'EX', nextLab: '전문가 2주로 돌아가기'/.test(VCS),
   '변액 과정 = 전문가 2주 7일차를 더 깊게 — 7일차 칸에서 들어오고, 끝에서 전문가 2주로 돌아간다 (판 X1037)');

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

console.log('\n[8] 🗣 걸음마다 이렇게 말해요 (판 X902) — ★ 우리 덱 · 교재 문장 그대로인가');
/* 빈칸 · 문장부호 차이만 지우고 견줍니다 — 「쓸 날 로」(교재가 <b> 로 갈라 둔 빈칸)와 「쓸 날로」 를 같게 봅니다.
   글자 하나라도 다르면 「우리 자료 그대로」 가 거짓말이 됩니다 (1번). */
const flat = t => String(t || '').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
  .replace(/[\s"“”'‘’]/g, '');
const deckBody = {};
function slideText(f, n) {
  if (!deckBody[f]) deckBody[f] = rd(path.join(FD, f)).split(/<section\b/).slice(1).map(x => flat('<x ' + x.split(/<\/section>/)[0]));
  return deckBody[f][n - 1] || '';
}
const TK = box.VC_TALK || {};
const srcText = x => x.fm ? (box.fmOf(x.fm) ? slideText(box.fmOf(x.fm).f, x.s) : '')
                          : ((box.BOOKS[x.bm] && flat((box.BOOKS[x.bm].s[x.p - 1] || [])[1]) + flat(box.BOOKS[x.bm].x[x.p - 1])) || '');
const lines = T => [].concat(T.say || [], T.ask || [], (T.obj || []).map(o => o.c), (T.obj || []).map(o => o.a),
  (T.no || []).map(o => o.x), (T.no || []).map(o => o.o), T.tip ? [T.tip] : []);
const miss = [], thin = [], badSrc = [], nums = [];
/* 「10년 넘게 안 쓸 돈」 은 그릇을 고르는 기간이지 세법의 한도가 아닙니다 — 그 꼴만 빠져나갑니다(8번 · 넓게 잡지 않기) */
const NUMOK = /\d+년\s*(넘게|마다|동안|넣어도|뒤|안에)|\d+층|\d+장/g;
S.forEach(s => {
  const T = TK[s.k];
  if (!T) { thin.push(s.k + ' 없음'); return; }
  const spoken = (T.say || []).length + (T.ask || []).length + (T.obj || []).length + (T.no || []).length;
  if (spoken < 3) thin.push(s.k + ' ' + spoken + '줄');
  (T.src || []).forEach(x => { if (!srcText(x)) badSrc.push(s.k + ' ' + (x.fm ? x.fm + ' ' + x.s + '장' : x.bm + '-' + x.p)); });
  const pool = (T.src || []).map(srcText).join('|');
  lines(T).forEach(l => {
    const f = flat(l).replace(/[.,!?…·—\-–()（）「」『』:;]/g, ''), P = pool.replace(/[.,!?…·—\-–()（）「」『』:;]/g, '');
    if (!f || P.indexOf(f) < 0) miss.push(s.k + ' 「' + l.slice(0, 24) + '…」');
    const n = l.replace(NUMOK, '').match(/\d[\d,.]*\s*(세\b|세 |개월|년|만\s*원|억|%|원\b)/g);
    if (n) nums.push(s.k + ' ' + n.join(','));
  });
});
is(!thin.length, '여덟 걸음 모두 화법이 있고 말할 줄이 셋 이상이다' + (thin.length ? ' ← ' + thin.join(', ') : ''));
is(!badSrc.length, '「어디서 왔나」 의 덱 장 · 교재 쪽이 모두 있다' + (badSrc.length ? ' ← ' + badSrc.join(', ') : ''));
const allN = S.reduce((a, s) => a + (TK[s.k] ? lines(TK[s.k]).length : 0), 0);
is(!miss.length, '★ 화법 ' + allN + '줄이 모두 그 덱 · 쪽에 글자 그대로 있다 — 지어낸 줄 0' + (miss.length ? ' ← ' + miss.join(' · ') : ''));
is(!nums.length, '화법에 한도 · 금액 · 비율 숫자가 없다 (「10년 넘게 안 쓸 돈」 같은 기간 말만)' + (nums.length ? ' ← ' + nums.join(' · ') : ''));
const t5 = TK.V5 ? lines(TK.V5).join(' ') : '';
is(/요건 충족 시/.test(t5) && /세무/.test(t5) && !/비과세 상품입니다|비과세 상품이에요/.test(t5), 'V5 화법은 「요건 충족 시」 · 세무 확인을 말하고 「비과세 상품」 이라 결론짓지 않는다');
let ht = '';
try { store[kVc] = null; delete store[kVc]; ht = box.vcView(); } catch (e) { console.log('    ' + e.message); }
const dets = (ht.match(/<details class="vc-talk"/g) || []).length, opn = (ht.match(/<details class="vc-talk" open/g) || []).length;
is(dets === 8 && opn === 1 && /<div class="vc-st here"[\s\S]*?<details class="vc-talk" open/.test(ht),
   '그려 보면 — 화법 칸 ' + dets + '개 · 지금 걸음 하나만 펼쳐 둔다(' + opn + ')');
is(/어디서 왔나 — 「[^<]+」 \d+장/.test(ht) && /어디서 왔나 — [^<]*7권 \d+쪽/.test(ht), '칸마다 「어디서 왔나」 에 덱 이름 · 장, 교재 권 · 쪽이 적힌다');

/* 판 X928 — 사장님 말씀 2026-12-14 「6권 39권 숫자고쳐줘」. V5 가 빌려 쓰는 6권 39쪽(「세금 얼마나 아껴요?」)의
   <b>고객에게 하는 말(“…”)</b> 에 납입 · 유지 기간 · 월 한도 숫자가 박혀 있었습니다 (2번 — 외운 숫자를 고객 앞에서 말하지 않기).
   공부 쪽(11 · 20 · 32 · 33쪽 등)의 세율 · 한도 표는 배우는 자리라 여기서 안 봅니다 — 이 쪽의 <b>말</b>만 봅니다(8번). */
const bm6 = rd(path.join(AC, 'books', 'bm', 'BM6.html')).split(/<section\b/).slice(1);   /* 덱 HTML(그려지는 쪽) */
const h39 = (bm6[38] || '').split(/<\/section>/)[0].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const p39 = String((box.BOOKS.BM6 && box.BOOKS.BM6.x[38]) || '') + ' ' + h39;   /* 검색 글 + 그려지는 쪽 둘 다 */
const q39 = (p39.match(/“[^”]*”/g) || []).join(' ');
const n39 = q39.match(/\d[\d,.]*\s*(세\b|세 |개월|년|만\s*원|억|%|원\b)/g);
is(q39.length > 40 && /요건/.test(q39) && !n39, '6권 39쪽 고객에게 하는 말에 기간 · 한도 숫자가 없다 (요건의 이름만)' + (n39 ? ' ← ' + n39.join(', ') : ''));

console.log(bad ? ('\n✗ ' + bad + '건 어긋남') : '\n✓ 정착 4주 다음 — 변액 과정 여덟 걸음이 교재 안에 서고, 덱 · 쪽은 있는 것만 가리킵니다');
process.exit(bad ? 1 : 0);
