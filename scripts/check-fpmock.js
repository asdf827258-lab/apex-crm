#!/usr/bin/env node
/* ══════════════════════════════════════════════════════════════════
   check-fpmock — 쉬운 재무설계 계산기 + 발표 덱 목업이 약속을 지키나 (판 X666)
   사장님 말씀 2026-12-01 「재무설계 계산기를 단순화 … 목표를 재구성하고
   퀴즈를 통해 고객 팩트파인딩 … 솔루션 전달까지 … 10~14페이지 … 마지막에
   전문가처럼 … 우선 목각으로 먼저」

   보는 것 (app/재무설계/쉬운계산기_목업.html 한 파일만)
     [1] 장 수가 10~14 인가
     [2] 흐름이 시작 → 목표 → 진단 → 처방 → 마무리 순서인가 · 퀴즈가 다섯~여섯인가
         · 처방은 결론이 먼저 서고 근거가 뒤따르나 (사장님 리포트 표준)
     [8] (2판 · 「발표덱도 재구성해야지」) 덱 다섯 트랙(w·d·t·e·c)이 다 접혀 들어 있고,
         원래 덱(통합상담_APEX.html)으로 가는 길이 트랙을 달고 서나 — 길은 안 지운다
     [9] 통계를 적은 장마다 출처가 붙나 · 지표 기준선이 「APEX 상담 기준」 이라고 밝히나
    [10] (3판 · 「a,b 같이」) 트랙이 「문제 → 해답」 두 장으로 서나 (B)
    [11] (3판 · A) 본 계산기와 이어지나 — finance.html 에 「🧩 쉬운 상담」 단추(ezBtn)가 서고
         ezOpen 이 이 파일을 여나 · 칸 짝(EZ_FIN)이 한 표뿐이고 그 칸이 양쪽에 <b>정말 있나</b>
         · 계산기가 원본인 소득 · 생활비는 적지 않나 · 노후 「준비된 돈」 을 계산기의 finReady
         로 받나(두 곳에서 따로 세지 않기 · 5번)
     [3] 「모름」 이 0 이 아니라 null 인가 (1번)
     [4] 이름은 기본 가림인가 (3번)
     [5] 「심사 결과에 따릅니다」 · 「요건 충족 시」 가 있나 (2번)
     [6] 인쇄에 tnum 이 없나 (4-1번)
     [7] 목업이라고 화면에 밝히나 · 단순 가정(90세)을 밝히나 (1번)
   ⚠ 본 계산기(finance.html)는 안 봅니다 — 이 자의 초록을 거기까지 끌어다 쓰지 마십시오.
   ══════════════════════════════════════════════════════════════════ */
const fs = require('fs'), path = require('path');
const F = path.join(process.cwd(), 'app', '재무설계', '쉬운계산기_목업.html');
const bad = [];
const is_ = (ok, m) => { if (!ok) bad.push(m); };
if (!fs.existsSync(F)) { console.error('✗ 목업 파일이 없습니다: ' + F); process.exit(1); }
const s = fs.readFileSync(F, 'utf8');

const pages = [...s.matchAll(/<section class="pg[^"]*" id="p(\d+)"/g)];
if (pages.length < 10 || pages.length > 14) bad.push(`[1] 장 수 ${pages.length} — 10~14 장이어야 합니다`);

const ORDER = ['시작', '목표', '진단', '처방', '마무리'];
let last = -1;
const secs = [...s.matchAll(/<section class="pg[^"]*" id="p(\d+)" data-sec="([^"]+)"/g)];
if (secs.length !== pages.length) bad.push(`[2] data-sec 를 단 장이 ${secs.length} — 장 수 ${pages.length} 와 다릅니다`);
secs.forEach(m => { const i = ORDER.indexOf(m[2]); if (i < 0) bad.push(`[2] p${m[1]} 갈래 「${m[2]}」 를 모릅니다`); else if (i < last) bad.push(`[2] p${m[1]} 순서가 거꾸로 — ${m[2]}`); else last = i; });
const quiz = (s.match(/class="qnum"/g) || []).length;
if (quiz < 4 || quiz > 6) bad.push(`[2] 퀴즈가 ${quiz}개 — 넷~여섯이어야 합니다`);
const iConc = s.indexOf('data-t="결론'), iWhy = s.indexOf('data-t="근거');
if (iConc < 0 || iWhy < 0 || iConc > iWhy) bad.push('[2] 처방에서 결론이 근거보다 먼저 서지 않습니다');
if (secs.length && secs[secs.length - 1][2] !== '마무리') bad.push('[2] 마지막 장이 마무리(전문가 한 장)가 아닙니다');
if (!/class="rpt"/.test(s)) bad.push('[2] 전문가 한 장(.rpt)이 없습니다');

if (!/if \(S\.unk\[k\]\) return null/.test(s)) bad.push('[3] 「모름」 을 null 로 돌려주지 않습니다 — 0 으로 읽으면 「없다」 가 됩니다');
if (!/data-unk=/.test(s)) bad.push('[3] 「모름」 단추가 없습니다');

if (!/mask:true/.test(s)) bad.push('[4] 이름이 기본 가림이 아닙니다 (mask:true)');
if (/\$\{S\.name\}/.test(s)) bad.push('[4] S.name 을 가리지 않고 바로 찍는 자리가 있습니다 — who() 를 부르십시오');

/* 판 X664 — 보험을 뺐으므로 「보험료 · 보장은 심사 결과에 따릅니다」 대신 「대출 조건은 금융기관 심사에 따릅니다」 가 그 자리입니다.
   보험 말이 다시 들어오면 옛 문구도 다시 요구합니다 */
if (!/심사(?: 결과)?에 따릅니다/.test(s)) bad.push('[5] 「… 심사에 따릅니다」 가 없습니다');
if (/보험료 합계|사망보험금|진단비/.test(s.replace(/<!--[\s\S]*?-->/g, '').replace(/\/\*[\s\S]*?\*\//g, '')) && !/심사 결과에 따릅니다/.test(s)) bad.push('[5] 보험 칸이 있는데 「심사 결과에 따릅니다」 가 없습니다');
if (!/요건 충족 시/.test(s)) bad.push('[5] 「요건 충족 시」 가 없습니다');

if (/font-feature-settings[^;}]*tnum/.test(s)) bad.push('[6] tnum 이 있습니다 — 인쇄하면 숫자가 사라집니다');

if (!/class="mock-tag">목업</.test(s)) bad.push('[7] 화면에 「목업」 이라고 밝히지 않습니다');
if (!/세까지 수익 없이 나눠 받는다고 단순 가정/.test(s)) bad.push('[7] 노후 칸의 단순 가정(90세 · 수익 없음)을 밝히지 않습니다');

/* 판 X658 — 트랙 내용은 apex-tracks.js 한 곳으로 옮겼습니다(상담 덱과 같은 것). 그 파일을 같이 읽습니다 */
const TF = path.join(process.cwd(), 'app', '재무설계', 'apex-tracks.js');
const tf = fs.existsSync(TF) ? fs.readFileSync(TF, 'utf8') : '';
is_(tf.length > 0, '[8] 트랙 파일(apex-tracks.js)이 없습니다');
is_(/<script src="apex-tracks\.js"><\/script>/.test(s), '[8] 쉬운 상담이 트랙 파일을 안 읽습니다');
for (const k of ['w', 'h', 't', 'v', 'd', 'e', 'c']) is_(new RegExp(`\\bT\\.${k} = \\{ n:'`).test(tf), `[8] 트랙 「${k}」 가 트랙 파일에 없습니다`);
is_(!/const TRK = \{\s*\n\s*w:\{n:/.test(s), '[8] 쉬운 상담에 트랙 내용을 따로 적었습니다 — 두 벌이 됩니다(5번)');
is_(/const DECK = '상담덱\.html'/.test(s) && fs.existsSync(path.join(process.cwd(), 'app', '재무설계', '상담덱.html')), '[8] 상담 덱으로 가는 길(DECK)이 없습니다');
is_(/new URLSearchParams\(\{track:k, i:'0', grp:'재무'\}\)/.test(s), '[8] 상담 덱으로 갈 때 트랙 · 「재무」 묶음을 달고 가지 않습니다(판 X664)');
/* [12] 판 X664 — 사장님 말씀 2026-12-01 「재무설계 계산기에서 보험은 전부 빼버려 이미 다른데 너무 많고 전체적인 재구성을 해줘」 */
const body12 = s.replace(/<!--[\s\S]*?-->/g, '').replace(/\/\*[\s\S]*?\*\//g, '');
is_(!/사망보험금|진단비|실손|data-f="(life|dxC|dxB|dxH|silson|insPay)"/.test(body12), '[12] 쉬운 상담에 보험 칸(사망보험금 · 진단비 · 실손 · 보험료)이 남아 있습니다');
is_(/data-t="퀴즈 3 · 집 · 대출 · 교육"/.test(s) && /data-f="loanYrs"/.test(s) && /data-f="edu"/.test(s), '[12] 퀴즈 3 이 「집 · 대출 · 교육」(대출 남은 기간 · 교육비)이 아닙니다');
/* 판 X673 — 지표 여섯은 재무설계 10장과 한 곳(apex-fp10.js)으로 옮겼습니다. 쉬운 상담은 그것을 부릅니다 */
const fp10 = fs.existsSync(path.join(process.cwd(), 'app', '재무설계', 'apex-fp10.js')) ? fs.readFileSync(path.join(process.cwd(), 'app', '재무설계', 'apex-fp10.js'), 'utf8') : '';
is_(/\{k:'loan',[^}]*은퇴 뒤 남는 해/.test(fp10) && /\{k:'edu',[^}]*은퇴 뒤 남는 해/.test(fp10) && !/\{k:'(health|family)',/.test(s + fp10) && /window\.APEX_FP/.test(s) && /<script src="apex-fp10\.js"><\/script>/.test(s), '[12] 지표가 「대출 · 교육비 — 은퇴 뒤 남는 해」 로 바뀌지 않았습니다');
is_(/id="p11"[^>]*data-t="근거 ② 대출 · 교육 · 은퇴"/.test(s) && /id="tlSvg"/.test(s), '[12] 11장이 「대출 · 교육 · 은퇴」 시간표가 아닙니다');
is_(/const TRK_ORD = AT \? AT\.ORDER\.filter\(k => TRK\[k\]\.g === '재무'\)/.test(s) && !/AT\.ORDER\.map/.test(s) && !/health:'ca'/.test(s), '[12] 맞춤 트랙 탭이 「재무」 묶음만 보이지 않습니다');
is_(/const EZ_LOCAL = \['loanYrs'\]/.test(s), '[12] 계산기에 없는 칸(대출 남은 기간)을 이어진 때 「모름」 으로 비우지 않습니다 — 견본 값이 사실처럼 섭니다(1번)');
const deckF = path.join(process.cwd(), 'app', '상담자료', '통합상담_APEX.html');
is_(/상담자료\/통합상담_APEX\.html/.test(fs.existsSync(path.join(process.cwd(), 'app', '재무설계', '상담덱.html')) ? fs.readFileSync(path.join(process.cwd(), 'app', '재무설계', '상담덱.html'), 'utf8') : '') && fs.existsSync(deckF), '[8] 상담 덱에서 원본 덱으로 가는 길이 끊겼습니다(길은 안 지운다)');

const ST = s + '\n' + tf;
for (const [stat, srcWord] of [['76.5%', '통계청 사회조사'], ['57.8%', 'IMF COFER'], ['60.4만원', '사교육비 조사'], ['43%', '보건복지부'], ['11.7배', '주거실태조사'], ['4.98%', '한국은행'], ['2.63%', '한국거래소'], ['연 11.5%', 'Fidelity'], ['39.5%', '자금순환']]) {
  const i = ST.indexOf(stat); if (i < 0) { bad.push(`[9] 통계 ${stat} 를 못 찾았습니다`); continue; }
  const near = ST.slice(i, i + 3000); if (!near.includes(srcWord)) bad.push(`[9] 통계 ${stat} 근처에 출처(${srcWord})가 없습니다`);
}
if (!/APEX 상담 기준/.test(s)) bad.push('[9] 지표 기준선이 「APEX 상담 기준」 이라고 밝히지 않습니다');

const iP = s.indexOf('data-t="근거 ③ 맞춤 트랙 · 문제"'), iS = s.indexOf('data-t="근거 ③ 맞춤 트랙 · 해답"');
if (iP < 0 || iS < 0 || iP > iS) bad.push('[10] 트랙이 「문제 → 해답」 두 장으로 서지 않습니다');
if (!/function trackProb\(/.test(s) || !/function trackSol\(/.test(s)) bad.push('[10] 트랙 문제(trackProb) · 해답(trackSol)이 따로 없습니다');

const FIN = path.join(process.cwd(), 'app', 'finance.html');
const fin = fs.existsSync(FIN) ? fs.readFileSync(FIN, 'utf8') : '';
if (!/id="ezBtn"[^>]*onclick="ezOpen\(\)"/.test(fin)) bad.push('[11] finance.html 에 「🧩 쉬운 상담」 단추(ezBtn → ezOpen)가 없습니다');
const um = /var EZ_URL='([^']+)'/.exec(fin);
if (!um) bad.push('[11] finance.html 에 EZ_URL 이 없습니다');
else if (path.join(process.cwd(), 'app', um[1]) !== F) bad.push(`[11] EZ_URL(${um[1]})이 이 파일을 가리키지 않습니다`);
if (!/function ezOpen\(\)\{ apexOpenModal\(EZ_URL\); \}/.test(fin)) bad.push('[11] ezOpen 이 여는 자(apexOpenModal) 하나를 쓰지 않습니다 (5번)');
const maps = s.match(/const EZ_FIN = \{/g) || [];
if (maps.length !== 1) bad.push(`[11] 칸 짝(EZ_FIN)이 ${maps.length}벌입니다 — 한 표여야 합니다`);
const mm = /const EZ_FIN = \{([\s\S]*?)\};/.exec(s);
if (mm) {
  const pairs = [...mm[1].matchAll(/(\w+):'([\w]+)'/g)];
  if (pairs.length < 8) bad.push(`[11] 칸 짝이 ${pairs.length}개뿐입니다`);
  for (const [, k, id] of pairs) {
    if (!s.includes(`data-f="${k}"`)) bad.push(`[11] EZ_FIN 의 「${k}」 칸이 이 화면에 없습니다`);
    if (!fin.includes(`id="${id}"`)) bad.push(`[11] EZ_FIN 의 「${id}」 칸이 finance.html 에 없습니다 — 답이 허공에 적힙니다`);
    if (/^(income|spend)$/.test(k)) bad.push(`[11] 계산기가 원본인 「${k}」 를 적고 있습니다 — 읽기만 해야 합니다`);
  }
}
if (!/const R = hostReady\(\);/.test(s) || !/HOST\.finReady\(\)/.test(s)) bad.push('[11] 노후 「준비된 돈」 을 계산기의 finReady 로 받지 않습니다 — 두 곳에서 따로 셉니다');
if (!/pacc == null \? null/.test(s)) bad.push('[11] 쌓인 돈이 「모름」 인데 노후를 판정합니다 (1번)');

if (bad.length) { console.error('✗ check-fpmock\n  ' + bad.join('\n  ')); process.exit(1); }
console.log(`✓ check-fpmock — ${pages.length}장 · 퀴즈 ${quiz} · 결론→근거 · 덱 트랙 다섯 문제→해답 · 계산기와 이음(EZ_FIN) · 출처 · 모름=null · 이름 가림 · 조건 문구 · tnum 없음 · 목업 표시`);
