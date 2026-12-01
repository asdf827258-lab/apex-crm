#!/usr/bin/env node
/* ══════════════════════════════════════════════════════════════════
   check-fpmock — 쉬운 재무설계 계산기 목업이 약속을 지키나 (판 X642)
   사장님 말씀 2026-12-01 「재무설계 계산기를 단순화 … 목표를 재구성하고
   퀴즈를 통해 고객 팩트파인딩 … 솔루션 전달까지 … 10~14페이지 … 마지막에
   전문가처럼 … 우선 목각으로 먼저」

   보는 것 (app/재무설계/쉬운계산기_목업.html 한 파일만)
     [1] 장 수가 10~14 인가
     [2] 흐름이 목표 → 퀴즈 → 해답 → 마무리 순서인가 · 퀴즈가 여섯인가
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

const pages = [...s.matchAll(/<section class="pg[^"]*" id="p(\d+)" data-part="([^"]+)"/g)];
if (pages.length < 10 || pages.length > 14) bad.push(`[1] 장 수 ${pages.length} — 10~14 장이어야 합니다`);

const ORDER = ['시작', '1. 목표', '2. 퀴즈', '3. 해답', '마무리'];
let last = -1;
pages.forEach(m => { const i = ORDER.indexOf(m[2]); if (i < 0) bad.push(`[2] p${m[1]} 갈래 「${m[2]}」 를 모릅니다`); else if (i < last) bad.push(`[2] p${m[1]} 순서가 거꾸로 — ${m[2]}`); else last = i; });
const quiz = (s.match(/class="qnum"/g) || []).length;
if (quiz !== 6) bad.push(`[2] 퀴즈가 ${quiz}개 — 여섯이어야 합니다`);
if (pages.length && pages[pages.length - 1][2] !== '마무리') bad.push('[2] 마지막 장이 마무리(전문가 한 장)가 아닙니다');
if (!/class="rpt"/.test(s)) bad.push('[2] 전문가 한 장(.rpt)이 없습니다');

if (!/if \(S\.unk\[k\]\) return null/.test(s)) bad.push('[3] 「모름」 을 null 로 돌려주지 않습니다 — 0 으로 읽으면 「없다」 가 됩니다');
if (!/data-unk=/.test(s)) bad.push('[3] 「모름」 단추가 없습니다');

if (!/mask:true/.test(s)) bad.push('[4] 이름이 기본 가림이 아닙니다 (mask:true)');
if (/\$\{S\.name\}/.test(s)) bad.push('[4] S.name 을 가리지 않고 바로 찍는 자리가 있습니다 — who() 를 부르십시오');

if (!/심사 결과에 따릅니다/.test(s)) bad.push('[5] 「심사 결과에 따릅니다」 가 없습니다');
if (!/요건 충족 시/.test(s)) bad.push('[5] 「요건 충족 시」 가 없습니다');

if (/font-feature-settings[^;}]*tnum/.test(s)) bad.push('[6] tnum 이 있습니다 — 인쇄하면 숫자가 사라집니다');

if (!/class="mock-tag">목업</.test(s)) bad.push('[7] 화면에 「목업」 이라고 밝히지 않습니다');
if (!/90세까지 수익 없이 나눠 받는다고 단순 가정/.test(s)) bad.push('[7] 노후 칸의 단순 가정(90세 · 수익 없음)을 밝히지 않습니다');

if (bad.length) { console.error('✗ check-fpmock\n  ' + bad.join('\n  ')); process.exit(1); }
console.log(`✓ check-fpmock — ${pages.length}장 · 퀴즈 ${quiz} · 모름=null · 이름 가림 · 조건 문구 · tnum 없음 · 목업 표시`);
