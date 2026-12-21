/* 🔢 보장 전·후 — 담보가 맞는 칸으로 가나 · 판 X628 (app/ba.html · ppRule · kbKeyOf · kbRemap)

   사장님 말씀 2026-11-29 「금액이 안맞는 부분이 많아 ppt에서, 특히 순환계 / 암주요치료비 / 비급여암주요치료비등 제대로 고쳐서」.
   이 PC 의 실제 보장분석 17부 · 제안서 89부를 지금 판과 고친 판으로 읽혀 한 줄씩 비교해서 찾은 것들이다(이름은 실제 담보명, 고객 이름 없음).

   보는 것
     [1] 제안서 이름 → 칸 (순환계 · 암 치료비 · 진단비 괄호 · 혈전 뇌/심장 · 상해 손상)
     [2] KB 큰 분류 + 이름 → 칸 (같은 갈래 안에서만 이름이 고친다 · 혈전용해 분류 · 「암진단」 분류)
     [3] ★ 예전에 맞던 것은 그대로 — 질병 1~8종 · 암 통원/입원 · 상해사망 · 종신 사망 (이름을 무조건 먼저 믿으면 틀어지던 것)
     [4] ★★ 같은 담보가 분류마다 또 적혀도 같은 칸이면 한 번만(상해사망 3억이 6억 되던 것) · 다른 칸이면 각각
     [5] ★★ 이미 넣어 둔 고객 — 손대지 않은 KB 계약만 새 규칙으로 바로잡고, 손으로 고친 계약은 그대로 · 한 번만 돈다
     [6] 오류 0 · 보내는 요청 0                                                                                 */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = process.cwd();
const srv = http.createServer((rq, rs) => {
  let p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  let f = path.join(ROOT, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': /\.js$/.test(f) ? 'text/javascript; charset=utf-8' : 'text/html; charset=utf-8' });
  fs.createReadStream(f).pipe(rs);
});
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = (t) => console.log('\n' + t);

const PP = [
  ['허혈심장질환진단및2종치료비(허혈심장질환진단비)', 'heart', '괄호 안 「…진단비」 는 진단비(치료비 칸 아님)'],
  ['뇌혈관질환진단및2종치료비(뇌혈관질환진단비)', 'brain', ''],
  ['순환계질환(3-5종)주요치료비IV(혈전용해치료시)(뇌혈관질환)(연간1회한)', 'brainT', '혈전 — 뇌'],
  ['순환계질환(3-5종)주요치료비IV(혈전용해치료시)(심혈관,기타)(연간1회한)', 'heartT', '혈전 — 심장(뇌에 더해지지 않게 · 판 X865 부터 심장 혈전용해 제 칸)'],
  ['순환계질환3~5종주요치료비IV(뇌혈관질환)(간편고지) 90세 [혈전용해치료시] 연간1회한', 'brainT', '보장내용 표의 같은 담보도 같은 칸(두 번 안 셈)'],
  ['주요순환계질환I특정치료비(수술(혈전제거술제외))(요양병원제외,연간1회한)', 'circS', '「혈전제거술 제외」 는 수술'],
  ['주요순환계질환I특정치료비(혈전제거술)(요양병원제외,연간1회한)', 'circT', ''],
  ['특정순환계질환(주요손상및질환) 통합치료비(통합간편가입)', 'cvTx', '순환계 통합치료비(진단비 아님)'],
  ['[간편]종합병원 뇌혈관·허혈성심장질환 특정치료비II(1년50%)', 'cvTx', '뇌 · 심장 둘 다 → 순환계'],
  ['고액(표적)항암치료비', 'target', '암주요치료비 아님'],
  ['[건강]종합병원 암 전액본인부담(비급여포함) 통합치료비(표준형,연간', 'cantxN', '비급여 암주요치료비'],
  ['비급여암주요치료비(전액본인부담포함)(연간', 'cantxN', ''],
  ['하이클래스암주요치료비II(수술시)(매회지급)', 'cantx', '암주요치료비 그대로(급여 · 비급여 둘 다)'],
  ['표적항암방사선치료비(항암세기조절방사선)(최초1회한)', 'radIM', '세기조절 방사선(표적 약물 아님)'],
  ['표적항암방사선치료비(항암양성자방사선)(최초1회한)', 'proton', ''],
  ['암(특정유사암포함)항암중입자방사선치료비(1회한)(간편)', 'proton', '「유사암포함」 은 유사암 치료가 아니다'],
  ['뇌,내장손상수술비(최초1회한)', '', '다쳐서 생긴 손상 — 뇌혈관 수술비 아님'],
  ['암진단비II(유사암제외)', 'cancer', '「유사암제외」 = 일반암'],
  ['갑상샘암진단', 'cancer2', '「갑상샘」 도 유사암']
];
const KB = [
  ['허혈성심장질환수술', '허혈성심장질환수술비', 'heartOp', '수술이 진단비로 가지 않게(창이 짧던 것)'],
  ['특정암수술', '다빈치레보아이로봇 암수술(수술1회당)_특정암', 'robotS', '특정암수술 → 고액암 진단비 아님'],
  ['특정암수술', '유방암으로인한유방수술비', 'canSurg', ''],
  ['기타 인보험(정액)담보', '특정순환계(수술)', 'circS', '순환계 진단비(2,200만원)로 가던 셋'],
  ['기타 인보험(정액)담보', '특정순환계(중환자실)', 'cvTx', ''],
  ['기타 인보험(정액)담보', '특정순환계(혈전제거)', 'circT', ''],
  ['혈전용해치료비 기타 인보험', '급성심근경색증(I21)', 'heartT', '혈전용해 분류 — 심장(진단비 · 뇌 아님 · 판 X865 부터 심장 혈전용해 제 칸)'],
  ['혈전용해치료비 기타 인보험', '뇌경색증(I63)', 'brainT', ''],
  ['뇌혈관질환수술', '무배당간편고지심뇌혈관질환수술특약II(3.5.5)(해약환급금미지급형_갱신형)', 'circS', '심뇌혈관 → 순환계(뇌혈관 수술비 아님)'],
  ['뇌혈관질환수술', '무배당간편고지특정심뇌혈관주요치료특약(3.5.5)(해약환급금미지급형_갱신', 'cvTx', ''],
  ['상해중환자실입원일당', '상해중환자실입원일당(1일이상)', 'icu', '순환계 중환자실 아님'],
  ['암진단', '無신암II(본인,비일시납)', 'cancer', '★ 「암진단」 분류가 아무 칸에도 안 가던 것(보장분석 17부에서 31줄)'],
  ['기타 인보험(정액)담보', '[간편]하이클래스 항암약물치료비(진단 후 10년, 연간1회한)(1년50%)', 'anticanD', '「하이클래스」 가 급여 암주요치료비로 끌던 것'],
  ['고액항암치료비', '항암양성자방사선치료비(1회한)(갱신형)', 'proton', ''],
  ['고액항암치료비', '카티(CAR-T)항암약물허가치료비(1회한)(갱신형)', '', '카티는 제안서처럼 칸에 안 넣는다(참고)'],
  ['기타 인보험(정액)담보', '[간편]기타피부암 및 갑상선암 진단후 암특정치료비(진단후10년, 연간1회한)', '', '유사암 치료는 칸에 안 넣는다(유사암 진단비로 가던 것)']
];
const KEEP = [
  ['질병종수술', '질병수술비(시술포함)(1~8종)(1종)', 'surg5D'],
  ['암통원', '암직접치료통원특약N15(갱신,무)', 'outC'],
  ['암입원일당', '신암직접치료(요양병원 제외)입원특약N15(갱신,무)', 'inpC'],
  ['상해사망', '일반상해사망 고도후유장해', 'deathA'],
  ['질병사망', '삼성 행복종신보험(2302)(무배당)[7년이후사망보험금100%형,저해약환급금형]_2형', 'deathD'],
  ['급성심근경색진단', '급성심근경색증진단비', 'mi'],
  ['뇌졸중진단', '뇌졸중진단비', 'stroke']
];

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const port = srv.address().port;
  const br = await chromium.launch();
  const pg = await br.newPage({ viewport: { width: 1280, height: 900 } });
  const errs = [], out = []; pg.on('pageerror', e => errs.push(e.message)); pg.on('dialog', d => d.accept());
  pg.on('request', q => { if (q.method() !== 'GET') out.push(q.method() + ' ' + q.url()); });
  await pg.route('**://**', r => /^http:\/\/127\.0\.0\.1/.test(r.request().url()) ? r.continue() : r.abort());
  await pg.goto('http://127.0.0.1:' + port + '/app/ba.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForTimeout(800);

  head('[1] 제안서 이름 → 칸');
  for (const [n, k, why] of PP) { const got = await pg.evaluate(n => ppRule(n).k, n); is(got === k, n.slice(0, 44) + ' → ' + (got || '(칸 없음)') + (why ? ' — ' + why : '')); }

  head('[2] KB 분류 + 이름 → 칸');
  for (const [s, n, k, why] of KB) { const got = await pg.evaluate(([s, n]) => kbKeyOf(s, n), [s, n]); is(got === k, '[' + s.slice(0, 10) + '] ' + n.slice(0, 36) + ' → ' + (got || '(칸 없음)') + (why ? ' — ' + why : '')); }

  head('[3] ★ 예전에 맞던 것은 그대로');
  for (const [s, n, k] of KEEP) { const got = await pg.evaluate(([s, n]) => kbKeyOf(s, n), [s, n]); is(got === k, '[' + s + '] ' + n.slice(0, 36) + ' → ' + got); }

  head('[4] ★★ 분류마다 또 적힌 같은 담보');
  const K = { person: { age: 45 }, contracts: [{ co: '시험손보', nm: '시험종합', issue: '2015-03', payTerm: '20년납', term: '100세만기', premWon: 50000, covs: [
    { std: '상해사망', raw: '無재해사망특약 본인형', won: 300000000 },
    { std: '상해80%이상후유장해', raw: '無재해사망특약 본인형', won: 300000000 },
    { std: '뇌졸중진단', raw: '無특정질병진단(본인,비일시납)', won: 10000000 },
    { std: '급성심근경색진단', raw: '無특정질병진단(본인,비일시납)', won: 10000000 },
    { std: '허혈성심장질환수술', raw: '허혈성심장질환수술비', won: 5000000 },
    { std: '기타 인보험(정액)담보', raw: '특정순환계(혈전제거)', won: 20000000 }] }] };
  const A = await pg.evaluate(K => { localStorage.clear(); S = blank(); kbApply(K, 't'); return S.before[0].cov; }, K);
  is(+A.deathA === 30000, '상해사망 3억 한 번 — 두 줄을 더해 6억으로 안 셈 (' + A.deathA + '만)');
  is(+A.stroke === 1000 && +A.mi === 1000, '다른 칸(뇌졸중 · 심근경색)은 각각 — 그 병마다 나오는 돈');
  is(+A.heartOp === 500 && !A.heart, '허혈성 수술 → 수술비 (진단비 0)');
  is(+A.circT === 2000 && !A.circD, '특정순환계(혈전제거) → 혈전 치료 (순환계 진단비 0)');

  head('[5] ★★ 이미 넣어 둔 고객 — 손대지 않은 계약만');
  const R = await pg.evaluate(K => {
    const K2 = JSON.parse(JSON.stringify(K)); K2.contracts.push(JSON.parse(JSON.stringify(K.contracts[0]))); K2.contracts[1].nm = '손댄계약';
    const old = c => kbCovOf(c, v => kbOldName(v.std || v.raw) || kbOldName(v.raw));
    localStorage.clear(); S = blank(); S.kbRaw = K2;
    S.before = K2.contracts.map((c, i) => ({ id: 'p' + i, co: c.co, nm: c.nm, kb: true, act: 'keep', cov: old(c), cov2: {}, premMan: '5', start: '2015-03', years: '20' }));
    S.before[1].cov.cancer = '9999';                       /* 사람이 고친 계약 */
    const before0 = JSON.stringify(S.before[0].cov), before1 = JSON.stringify(S.before[1].cov);
    save(); render();
    const r = { v: S.kbMapV, a0: JSON.parse(JSON.stringify(S.before[0].cov)), b0: before0, a1: JSON.stringify(S.before[1].cov), b1: before1, info: S.kbRemapInfo };
    S.before[0].cov.deathA = '1'; save(); render();            /* 한 번 돈 뒤에는 다시 안 건드린다 */
    r.again = S.before[0].cov.deathA; return r; }, K);
  console.log('    전 ' + R.b0 + '\n    후 ' + JSON.stringify(R.a0));
  is(R.b0.indexOf('"deathA":"60000"') >= 0 && +R.a0.deathA === 30000 && +R.a0.circT === 2000 && !R.a0.circD, '손대지 않은 계약 — 예전 규칙 값(상해사망 6억 · 순환계 진단 2천)이 새 규칙으로 바로잡힘');
  is(R.a1 === R.b1, '손으로 고친 계약은 한 칸도 안 바뀜');
  is(R.v === 'X628' && R.info && R.info.n === 1 && R.info.kept === 1, '바로잡은 1건 · 그대로 둔 1건을 적어 둠 (' + JSON.stringify(R.info) + ')');
  is(R.again === '1', '한 번만 돈다 — 그 뒤 손으로 고친 값을 다시 덮지 않음');

  head('[6] 조용함');
  is(out.length === 0, '보내는 요청 0' + (out.length ? ' — ' + out.slice(0, 2).join(' / ') : ''));
  is(errs.length === 0, '오류 0' + (errs.length ? ' — ' + errs.join(' / ') : ''));
  await br.close(); srv.close();
  console.log('\n' + (bad ? '✗ ' + bad + '개 빨간불' : '담보 칸 맞추기 점검 통과'));
  process.exit(bad ? 1 : 0);
})().catch(e => { console.log('ERR', e.message); process.exit(1); });
