/* 🎗 상담자료의 암 통계가 2023 국가암등록통계인가 (판 X781)

   사장님 말씀 2026-12-08 — 상담자료에 인용한 암 통계를 2023 국가암등록통계
   (보건복지부 보도자료 「암환자 273만 명 시대, 10명 중 7명은 5년 이상 생존」,
   작성 2026-01-20)로 바꾸라. 원문은 2026-12-07 · 12-08 에 직접 열어 대조했다.

   ── 무엇을 지키나 ───────────────────────────────────────────────
   ① 상담자료에 <b>2022 통계가 다시 들어오지 않는다</b> — 72.9% · 28만 2,047명 ·
      약 259만명 · 「기대수명까지 생존 시 38.1%」 · 「2022 국가암등록통계」.
      화법서 3장 표에 2023 의 44.6/38.2 와 2022 의 72.9 가 한 표에 나란히 서 있었다.
      해를 섞으면 고객 앞에서 「어느 해 숫자냐」 에 답할 수 없다 (1번).
   ② 원문에 <b>없는 숫자</b>를 다시 지어내지 않는다 — 보도자료에는 남녀 합친
      평생 발생 확률도, 「기대수명(N세)」 도 없다. 「가족력이 있는 암은 전체의
      5~10%」 는 출처를 못 찾아 지웠다 (1번 · 9번).
   ③ 바꾼 숫자는 <b>2023 보도자료를 가리킨다</b> — 데모 덱 · 화법서 · 질병가이드 ·
      보장분석 출처 표가 그 주소(list_no=1488742)를 단다.

   쓰는 법   node scripts/check-cancer23.js                                       */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const rd = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

/* 보는 자리 — 상담자료 둘레. 보험아카데미(책 사진 옮김 · 통계청 2019)는 보지 않는다. */
const DIRS = ['app/상담자료', 'app/재무설계'];
const FILES = ['app/질병가이드-data.js', 'app/ba-report.html', 'app/ba-3d.html', 'app/apex-deck-index.js'];
const SRC = 'list_no=1488742';

function walk(d, out) {
  for (const n of fs.readdirSync(path.join(ROOT, d))) {
    const p = d + '/' + n, st = fs.statSync(path.join(ROOT, p));
    if (st.isDirectory()) walk(p, out);
    else if (/\.(html|js|json)$/.test(n)) out.push(p);
  }
  return out;
}
const scope = DIRS.reduce((a, d) => walk(d, a), []).concat(FILES);

/* ① 2022 통계 — 암·생존 이야기 곁에 선 것만 잡는다 (38.1% 노인빈곤율 같은 헛것 X · 8번) */
const OLD = [
  [/72\.9\s*%/, /암|생존/, '5년 상대생존율 72.9% (2018~2022 진단)'],
  [/28만\s*2,047|data-count="282047"/, null, '2022 신규 암환자 28만 2,047명'],
  [/259만\s*명|258만\s*8,079/, /암/, '2022 기준 암유병자 약 259만명'],
  [/기대수명[^'"<]{0,20}암 ?발생 ?확률|38\.1%\(남/, null, '「기대수명까지 생존 시 38.1%」 (2022 통계 · 2023 보도자료에 없음)'],
  [/기대수명까지 (살면|생존)/, /암/, '「기대수명까지」 암 확률 (2023 보도자료는 「평생」 · 현재 발생률 유지 가정 — 기대수명 나이가 없음)'],
  [/국가암등록통계\([^)]{0,30}(2022년 기준|2024\.12 발표|2026\.0?2 발표)/, null, '틀린 발표 시점 (2023 통계는 2026.01.20 발표)'],
  [/2022\s*(년\s*)?국가암등록/, null, '「2022 국가암등록통계」 출처'],
  [/가족력이 있는 암은 전체의/, null, '출처 없는 「가족력 있는 암 5~10%」'],
];
const bad = [];
for (const f of scope) {
  const s = rd(f);
  for (const [re, near, what] of OLD) {
    const g = new RegExp(re.source, 'g');
    let m;
    while ((m = g.exec(s))) {
      const ctx = s.slice(Math.max(0, m.index - 80), m.index + 80);
      if (near && !near.test(ctx)) continue;
      bad.push(`${f} — ${what} : …${ctx.replace(/\s+/g, ' ').slice(40, 130)}…`);
    }
  }
}

/* ③ 바꾼 자리가 2023 을 담고 그 보도자료를 가리키나 */
const MUST = [
  ['app/상담자료/demo_cancer.html', ['73.7%', '28만 8,613명', 'data-count="288613"', '273만 2,906명', '44.6%', '38.2%', '19명당 1명', SRC]],
  ['app/재무설계/실전화법서.html', ['73.7%', '2023년 국가암등록통계', SRC]],
  ['app/재무설계/상담자료.html', ["num:'73.7%'", '2023년 국가암등록통계']],
  ['app/재무설계/돈의전문가_한세트합본.html', ['73.7%']],
  ['app/재무설계/돈의전문가_상담화법_한장.html', ['73.7%']],
  ['app/질병가이드-data.js', ['28만 8,613명', SRC]],
  ['app/ba-report.html', ['cancer23', '28만 8,613명', SRC]],
  ['app/ba-3d.html', ['cancer23', '28만 8,613명', SRC]],
  ['app/상담자료/보험의기준.html', ['2023년 국가암등록통계 (보건복지부 보도자료 2026.01.20)', SRC]],
];
for (const [f, keys] of MUST) {
  const s = rd(f);
  for (const k of keys) if (!s.includes(k)) bad.push(`${f} — 「${k}」 가 없습니다 (2023 숫자나 그 출처가 빠졌습니다)`);
}

/* 73.7% 를 적은 파일은 「2023」 출처를 함께 단다 */
for (const f of scope) {
  const s = rd(f);
  if (/73\.7\s*%/.test(s) && !/2023\s*(년\s*)?국가암등록|국가암등록통계\s*2023|2023년 국가암등록|list_no=1488742/.test(s))
    bad.push(`${f} — 73.7% 를 적었는데 2023 국가암등록통계 출처가 없습니다`);
}

if (bad.length) {
  console.log('❌ 상담자료 암 통계 — 2022 가 남았거나 2023 출처가 빠졌습니다\n');
  bad.forEach((b) => console.log('  · ' + b));
  process.exit(1);
}
console.log(`✅ 상담자료 암 통계 = 2023 국가암등록통계 (${scope.length}개 파일 · 2022 숫자 0 · 바꾼 자리 ${MUST.length}곳이 보도자료를 가리킴)`);
