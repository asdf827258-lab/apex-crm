/* 🛡️ <b>리스크 매니저 과정 — 변액 다음 길이 서나</b> — 판 X963

   사장님 말씀 (2026-12-15) 「그 다음것 해」 — 다음 할 일 ③ 「변액 다음 과정 — 보험 마스터 아카데미에 있는 교재만 엮어서」.
   정착 4주 → 📈 변액 과정(#VAR) → 🛡️ 리스크 매니저 과정(#RM). 걸음은 app/보험아카데미/rmcourse.js 의 RM_STEPS 한 곳,
   그리는 법은 varcourse.js 의 과정 표(VC_COURSES) 한 벌입니다.

   여기서 재는 것 (브라우저 안 띄움 — 그 파일들을 그대로 돌립니다 · 몇 초)
     [1] 걸음 여덟 — 목표 · 볼 것 · 합격이 다 있다 · R1 ~ R8
     [2] ★ 교재 쪽이 그 권에 있다 · 8 · 9권만 가리킨다 · <b>제목에 한도 · 금액 숫자가 박힌 쪽은 칩으로 걸지 않는다</b> (2번)
     [3] ★ 화법 — 줄마다 그 쪽에 <b>글자 그대로</b> 있다(지어낸 줄 0) · 걸음마다 말할 줄 셋 이상 · 숫자 없음
     [4] 세금 · 돈 (2번) — 걸음 글에 숫자 없음 · R5 「요건 충족 시」 · 「세무 전문가」 · R6 「세무사」 · 「비과세 상품」 결론 없음
     [5] 붙었다 — 교재가 싣는다(varcourse 다음) · 왼쪽 메뉴 · 맨 위 탭 · 🌱 길(GR_PATH) 셋째 · 기기 사이 열쇠
     [6] ★ 그리는 법은 한 벌 — rmcourse.js 는 칸을 그리지 않는다(5번)
     [7] 그려 보면 — 여덟 칸 · 볼 것 칩 · 부서진 값 없음 · 합격이 RM 요약만 올린다(변액 요약은 그대로) ·
         맨 위에 변액 과정 진도를 읽어 보여 준다 · 두 과정 끝에 「전문가 2주로 돌아가기」 문 (판 X1038)

   ⚠ 되돌림: 쪽 번호를 권 밖으로 · 화법 한 글자 바꾸기 · 숫자 쪽 칩 걸기 · 탭 한 줄 지우기 · 열쇠를 변액 것과 같게 — 다 웁니다. */
const fs = require('fs'), path = require('path'), vm = require('vm');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const ROOT = path.resolve(__dirname, '..');
const AC = path.join(ROOT, 'app', '보험아카데미');
const rd = f => fs.readFileSync(f, 'utf8');
/* ── 걸개는 여기 한 곳 (8번) ── */
const F = { vc: path.join(AC, 'varcourse.js'), rm: path.join(AC, 'rmcourse.js'), fin: path.join(AC, 'finbooks.js'), books: path.join(AC, 'books.js'),
  html: path.join(AC, 'index.html'), grow: path.join(ROOT, 'app', 'apex-grow.js'), kv: path.join(ROOT, 'app', 'apex-kv-sync.js') };
const VCS = rd(F.vc), RMS = rd(F.rm), BJS = rd(F.books), HTML = rd(F.html), GROW = rd(F.grow), KV = rd(F.kv);

const store = {};
const box = { console, JSON, Math, Date, String, Object, Array,
  localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } },
  document: { addEventListener() {}, createElement: () => ({}), head: { appendChild() {} }, querySelector: () => null } };
box.window = box; vm.createContext(box);
let ran = true;
try {
  vm.runInContext(rd(F.fin).replace(/\(function\(\)\{\s*var css[\s\S]*$/, ''), box);
  box.BOOKS = JSON.parse(/var BOOKS = (\{.*?\});\n/s.exec(BJS)[1]);
  vm.runInContext(VCS.replace(/\(function\(\)\{\s*var css[\s\S]*$/, ''), box);
  vm.runInContext(RMS, box);
  vm.runInContext(rd('app/보험아카데미/excourse.js'), box);   /* 판 X1038 — 변액 · 리스크 매니저의 끝 문이 🎓 전문가 2주로 */
} catch (e) { ran = false; console.log('    ' + e.message); }
const S = box.RM_STEPS || [], TK = box.RM_TALK || {}, C = (box.VC_COURSES || {}).RM;
const NUM = /\d[\d,.]*\s*(세\b|세 |개월|년|만\s*원|만\b|억|%|원\b)/g;
/* 「3년 안에 쓸 돈」 은 그릇을 고르는 기간이지 세법의 한도가 아닙니다 — 그 꼴만 빠져나갑니다(8번 · 넓게 잡지 않기) */
const NUMOK = /\d+년\s*(넘게|마다|동안|넣어도|뒤|안에)|\d+분/g;

console.log('🛡️ 리스크 매니저 과정 — 변액 다음 길 (판 X963)');
console.log('\n[1] 걸음 여덟');
is(ran && S.length === 8 && !!C, '걸음 ' + S.length + '개 · 과정 표에 RM 이 섰다 (여덟이 아니면 이 자가 아무것도 못 보는 것입니다 · 8번)');
is(S.every(s => s.k && s.t && s.goal && s.pass && (s.see || []).length), '걸음마다 목표 · 볼 것 · 합격이 있다');
is(S.map(s => s.k).join() === 'R1,R2,R3,R4,R5,R6,R7,R8', '걸음 이름이 R1 ~ R8 차례 · 겹침 없음');

console.log('\n[2] ★ 교재 쪽 — 그 권에 있나 · 숫자 제목 쪽은 칩으로 안 건다');
const bmMiss = [], other = [], numPg = [];
let bmN = 0;
S.forEach(s => (s.see || []).forEach(x => {
  if (!x.bm) { other.push(s.k + ' ' + JSON.stringify(x)); return; }
  bmN++;
  if (!/^BM[89]$/.test(x.bm)) other.push(s.k + ' ' + x.bm);
  const b = box.BOOKS[x.bm], pg = b && b.s && b.s[x.p - 1];
  if (!pg || typeof pg[0] !== 'number' && !/[SO]/.test(pg[0]) || !String(pg[1] || '').trim()) bmMiss.push(s.k + ' ' + x.bm + '-' + x.p + (b ? '(권은 ' + b.s.length + '쪽)' : '(없는 권)'));
  else { const n = String(pg[1]).replace(NUMOK, '').match(NUM); if (n) numPg.push(s.k + ' ' + x.bm + '-' + x.p + ' ' + n.join(',')); }
}));
is(bmN >= 30 && !bmMiss.length, '교재 쪽 ' + bmN + '곳이 모두 그 권에 있고 제목이 있다' + (bmMiss.length ? ' ← ' + bmMiss.join(', ') : ''));
is(!other.length, '8권(리스크 매니저) · 9권(케이스 스터디) 쪽만 가리킨다' + (other.length ? ' ← ' + other.join(', ') : ''));
is(!numPg.length, '칩 제목에 한도 · 금액 숫자가 없다 — 그런 쪽은 칩으로 걸지 않는다(2번)' + (numPg.length ? ' ← ' + numPg.join(' · ') : ''));
const r7 = (S[6] && S[6].see || []).filter(x => x.bm === 'BM9').length, r5 = (S[4] && S[4].see || []).map(x => (box.BOOKS[x.bm].s[x.p - 1] || [])[1] || '').join(' ');
is(r7 >= 4 && /비과세가 되는 문/.test(r5) && /끝까지 지킬 때/.test(r5), 'R7 은 9권 케이스 · R5 는 8권 「비과세가 되는 문」 · 「끝까지 지킬 때」 쪽을 가리킨다');

console.log('\n[3] ★ 화법 — 교재 쪽에 글자 그대로인가');
const flat = t => String(t || '').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
  .replace(/[\s"“”'‘’]/g, '');
const P = t => t.replace(/[.,!?…·—\-–()（）「」『』:;]/g, '');
const srcText = x => (box.BOOKS[x.bm] && flat((box.BOOKS[x.bm].s[x.p - 1] || [])[1]) + flat(box.BOOKS[x.bm].x[x.p - 1])) || '';
const lines = T => [].concat(T.say || [], T.ask || [], (T.obj || []).map(o => o.c), (T.obj || []).map(o => o.a),
  (T.no || []).map(o => o.x), (T.no || []).map(o => o.o), T.tip ? [T.tip] : []);
const miss = [], thin = [], badSrc = [], nums = [];
S.forEach(s => {
  const T = TK[s.k];
  if (!T) { thin.push(s.k + ' 없음'); return; }
  const spoken = (T.say || []).length + (T.ask || []).length + (T.obj || []).length + (T.no || []).length;
  if (spoken < 3) thin.push(s.k + ' ' + spoken + '줄');
  (T.src || []).forEach(x => { if (!srcText(x)) badSrc.push(s.k + ' ' + x.bm + '-' + x.p); });
  const pool = P((T.src || []).map(srcText).join('|'));
  lines(T).forEach(l => {
    const f = P(flat(l));
    if (!f || pool.indexOf(f) < 0) miss.push(s.k + ' 「' + l.slice(0, 24) + '…」');
    const n = l.replace(NUMOK, '').match(NUM); if (n) nums.push(s.k + ' ' + n.join(','));
  });
});
const allN = S.reduce((a, s) => a + (TK[s.k] ? lines(TK[s.k]).length : 0), 0);
is(!thin.length, '여덟 걸음 모두 화법이 있고 말할 줄이 셋 이상이다' + (thin.length ? ' ← ' + thin.join(', ') : ''));
is(!badSrc.length, '「어디서 왔나」 의 교재 쪽이 모두 있다' + (badSrc.length ? ' ← ' + badSrc.join(', ') : ''));
is(allN >= 40 && !miss.length, '★ 화법 ' + allN + '줄이 모두 그 쪽에 글자 그대로 있다 — 지어낸 줄 0' + (miss.length ? ' ← ' + miss.join(' · ') : ''));
is(!nums.length, '화법에 한도 · 금액 · 나이 숫자가 없다' + (nums.length ? ' ← ' + nums.join(' · ') : ''));

console.log('\n[4] 세금 · 돈 (2번)');
const txt = S.map(s => [s.t, s.goal, s.pass].join(' ')).join(' ');
const num = txt.replace(NUMOK, '').match(NUM);
is(!num, '걸음 글에 한도 · 나이 · 개월 · 금액 숫자가 없다' + (num ? ' ← ' + num.join(', ') : ''));
is(!/비과세 상품입니다|비과세 상품이에요/.test(txt + lines(TK.R5 || {}).join(' ')), '「비과세 상품입니다」 라고 결론을 말하지 않는다');
is(/요건 충족 시/.test(S[4] && S[4].goal + S[4].pass) && /세무 전문가/.test(S[4] && S[4].goal), 'R5 비과세 심화는 「요건 충족 시」 와 「세무 전문가」 를 말한다');
is(/세무사/.test(S[5] && S[5].goal + S[5].pass), 'R6 큰 고객 · 상속은 「세무사 확인」 으로 넘긴다');

console.log('\n[5] 교재 · 앱에 붙었다');
const iV = HTML.indexOf('<script src="varcourse.js'), iR = HTML.indexOf('<script src="rmcourse.js');
is(iV > 0 && iR > iV, '교재(index.html)가 rmcourse.js 를 varcourse.js <b>다음에</b> 싣는다(과정 표가 먼저 서야 RM 이 붙음)');
is(/vcNavHtml\('RM'\)/.test(HTML), '왼쪽 메뉴에 「리스크 매니저 과정」 한 줄');
is(/data-bktab=\\?"RM\\?"/.test(BJS), '맨 위 탭 줄에 [🛡️ 리스크 매니저]');
const k = (src, re) => (re.exec(src) || [, ''])[1];
const kRm = k(RMS, /RM_SUM = '([^']+)'/), kGr = k(GROW, /GR_SUM_RM='([^']+)'/), kVar = k(VCS, /VC_SUM = '([^']+)'/), kRmK = k(RMS, /RM_KEY = '([^']+)'/);
is(kRm && kRm === kGr && kRm !== kVar, '🌱 길이 읽는 열쇠 = 리스크 매니저 과정이 남기는 열쇠 · 변액 것과 다르다 ← ' + [kRm, kGr].join(' · '));
/* 판 X1038 — 길은 정착 4주 → 🎓 전문가 2주 한 길. 리스크 매니저는 그 8일차를 더 깊게: 8일차 칸에서 들어오고, 끝에서 전문가 2주로 돌아간다 */
const EXS = rd('app/보험아카데미/excourse.js');
const path2 = /var GR_PATH=\[[\s\S]*?\{k:'sinip'[\s\S]*?\{k:'ex'[^\n]*grOpen\('acad','EX'\)/.test(GROW) && /\{ k: 'D8'[\s\S]*?\{ go: 'RM' \}/.test(EXS) && /next: 'EX', nextLab: '전문가 2주로 돌아가기'/.test(RMS);
is(path2, '🌱 길 — 정착 4주 → 전문가 2주(#EX) · 리스크 매니저는 그 8일차 칸에서 들어오고 끝에서 돌아간다 (판 X1038)');
is(KV.indexOf("'" + kRmK + "'") > 0 && KV.indexOf("'" + kRm + "'") > 0, '합격 기록 · 요약이 기기 사이로 간다(apex-kv-sync) — 노트북에서 열면 처음부터가 되지 않게');

console.log('\n[6] ★ 그리는 법은 한 벌 (5번)');
is(!/innerHTML|class="vc-st|outerHTML|addEventListener/.test(RMS), 'rmcourse.js 는 칸을 그리지 않는다 — 걸음 · 화법 · 열쇠 · 머리글만');
is(/function vcView\(C\)/.test(VCS) && /VC_COURSES/.test(VCS), 'varcourse.js 의 vcView 가 과정 표를 받아 그린다');

console.log('\n[7] 그려 보면');
let h = '', hv = '', s1 = null, sv = null;
try {
  store[kVar] = JSON.stringify({ done: 8, of: 8, next: null });
  h = box.vcView('RM');
  box.vcSave((() => { const v = box.vcState('RM'); v.done.R1 = '2026-12-16'; return v; })(), 'RM');
  s1 = JSON.parse(store[kRm] || 'null'); sv = JSON.parse(store[kVar] || 'null');
  box.vcSave((() => { const v = box.vcState('RM'); delete v.done.R1; return v; })(), 'RM');
  hv = box.vcView();
} catch (e) { console.log('    ' + e.message); }
const chips = (h.match(/class="vc-see"/g) || []).length;
is((h.match(/class="vc-st/g) || []).length === 8 && chips >= 30, '여덟 칸 · 볼 것 칩 ' + chips + '개');
is(/data-vcc="RM"/.test(h) && /🛡️ 리스크 매니저 과정/.test(h) && !/undefined|NaN|\[object/.test(h + hv), '리스크 매니저 머리글 · 부서진 값이 없다');
is(/📈 변액 과정<\/b> — 8 \/ 8 합격 — 이제 이 길입니다/.test(h), '맨 위에 변액 과정 진도를 읽어 보여 준다(변액 과정이 남긴 그대로)');
is(s1 && s1.done === 1 && s1.of === 8 && s1.next && s1.next.k === 'R2' && sv && sv.done === 8, '합격 → RM 요약만 1 / 8 · 다음 R2 — 변액 요약은 그대로 ← ' + JSON.stringify(s1 && { d: s1.done, n: s1.next && s1.next.k }));
is(/<a class="vc-next" href="#EX"><b>전문가 2주로 돌아가기 — 🎓 전문가 2주/.test(hv) && /<a class="vc-next" href="#EX"><b>전문가 2주로 돌아가기 — 🎓 전문가 2주/.test(h) && (hv.match(/class="vc-st/g) || []).length === 8,
   '변액 · 리스크 매니저 끝에 「전문가 2주로 돌아가기」 문 (판 X1038 · 변액 여덟 칸은 그대로)');

console.log(bad ? ('\n✗ ' + bad + '건 어긋남') : '\n✓ 변액 다음 — 리스크 매니저 과정 여덟 걸음이 교재 안에 서고, 쪽은 8 · 9권에 있는 것만 가리킵니다');
process.exit(bad ? 1 : 0);
