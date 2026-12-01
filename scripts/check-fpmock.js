#!/usr/bin/env node
/* ══════════════════════════════════════════════════════════════════
   check-fpmock — 쉬운 재무설계 계산기 + 발표 덱 목업이 약속을 지키나 (판 X642)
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
if (quiz < 5 || quiz > 6) bad.push(`[2] 퀴즈가 ${quiz}개 — 다섯~여섯이어야 합니다`);
const iConc = s.indexOf('data-t="결론'), iWhy = s.indexOf('data-t="근거');
if (iConc < 0 || iWhy < 0 || iConc > iWhy) bad.push('[2] 처방에서 결론이 근거보다 먼저 서지 않습니다');
if (secs.length && secs[secs.length - 1][2] !== '마무리') bad.push('[2] 마지막 장이 마무리(전문가 한 장)가 아닙니다');
if (!/class="rpt"/.test(s)) bad.push('[2] 전문가 한 장(.rpt)이 없습니다');

if (!/if \(S\.unk\[k\]\) return null/.test(s)) bad.push('[3] 「모름」 을 null 로 돌려주지 않습니다 — 0 으로 읽으면 「없다」 가 됩니다');
if (!/data-unk=/.test(s)) bad.push('[3] 「모름」 단추가 없습니다');

if (!/mask:true/.test(s)) bad.push('[4] 이름이 기본 가림이 아닙니다 (mask:true)');
if (/\$\{S\.name\}/.test(s)) bad.push('[4] S.name 을 가리지 않고 바로 찍는 자리가 있습니다 — who() 를 부르십시오');

if (!/심사 결과에 따릅니다/.test(s)) bad.push('[5] 「심사 결과에 따릅니다」 가 없습니다');
if (!/요건 충족 시/.test(s)) bad.push('[5] 「요건 충족 시」 가 없습니다');

if (/font-feature-settings[^;}]*tnum/.test(s)) bad.push('[6] tnum 이 있습니다 — 인쇄하면 숫자가 사라집니다');

if (!/class="mock-tag">목업</.test(s)) bad.push('[7] 화면에 「목업」 이라고 밝히지 않습니다');
if (!/세까지 수익 없이 나눠 받는다고 단순 가정/.test(s)) bad.push('[7] 노후 칸의 단순 가정(90세 · 수익 없음)을 밝히지 않습니다');

for (const k of ['w', 'd', 't', 'e', 'c']) if (!new RegExp(`\\b${k}:\\{n:'`).test(s)) bad.push(`[8] 덱 트랙 「${k}」 가 접혀 들어 있지 않습니다`);
if (!/const DECK = '\.\.\/상담자료\/통합상담_APEX\.html'/.test(s)) bad.push('[8] 원래 덱으로 가는 길(DECK)이 없습니다');
if (!/URLSearchParams\(\{track:k/.test(s)) bad.push('[8] 원래 덱으로 갈 때 트랙을 달고 가지 않습니다');
const deckF = path.join(process.cwd(), 'app', '상담자료', '통합상담_APEX.html');
if (fs.existsSync(deckF) && !/\['w','d','t','e','c'\]\.includes\(trk\)/.test(fs.readFileSync(deckF, 'utf8'))) bad.push('[8] 원래 덱이 트랙 w·d·t·e·c 를 더는 받지 않습니다 — 길이 끊겼습니다');

for (const [stat, srcWord] of [['76.5%', '통계청 사회조사'], ['57.8%', 'IMF COFER'], ['60.4만원', '사교육비 조사'], ['43%', '보건복지부']]) {
  const i = s.indexOf(stat); if (i < 0) continue;
  const near = s.slice(i, i + 2500); if (!near.includes(srcWord)) bad.push(`[9] 통계 ${stat} 근처에 출처(${srcWord})가 없습니다`);
}
if (!/APEX 상담 기준/.test(s)) bad.push('[9] 지표 기준선이 「APEX 상담 기준」 이라고 밝히지 않습니다');

if (bad.length) { console.error('✗ check-fpmock\n  ' + bad.join('\n  ')); process.exit(1); }
console.log(`✓ check-fpmock — ${pages.length}장 · 퀴즈 ${quiz} · 결론→근거 · 덱 트랙 다섯 접음 · 출처 · 모름=null · 이름 가림 · 조건 문구 · tnum 없음 · 목업 표시`);
