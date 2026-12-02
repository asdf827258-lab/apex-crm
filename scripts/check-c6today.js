#!/usr/bin/env node
/* 🏆 오늘 600클럽 점수 한 줄 + 📅 주간 캘린더 (판 X668 · 사장님 말씀 2026-12-01 「오늘에서 완료하면 오늘의 점수 포인트만
   추가 표기하면 되지 너무 복잡하면 안된다」 · 2026-12-02 「캘린더 주간별로 따로 만들어서 쌓아갈수 있도록 만들어줘 600클럽 하면서」)

   브라우저 없이 봅니다 (fast). 지키는 것 —
   ① 점수가 포스터 그대로인가 — 통화(TA) 1 · 만남(얼찍) 3 · 계약체결 5 · 증권전달 3 · SNS 5 · 하루 30P(지점장 40P).
   ② ★ 실제로 돌려 셉니다(vm) — 오늘: 통화 8 · 만남 1 · 계약 1 · 증권 1 · SNS ✓ = 24P / 30P. 남의 줄은 안 셈. 못 읽으면 안 섬.
   ③ ★ 주간 캘린더 — 지난 날(12-01)을 남은 기록으로 다시 셉니다: 통화 30통 = 30P ✓ · 이번 주 54P / 120P(12/1 화요일이라 4일) · 12월 누적 54P / 600P.
      만남은 이 기기에 날짜별로 적어 둔 수만 읽고(apex_c6_met_) · 서버는 안 부릅니다.
   ④ 오늘의 미션 칸에 한 번만 서나.
   ⑤ 따로 적던 칸(club600.html · TFA 「600클럽」 칸)이 되살아나지 않았나 — 사장님이 「너무 복잡」 하다고 걷으신 것.
   ⑥ 글씨 13px 바닥.                                                                                   */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const R = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(R, f), 'utf8');
let bad = 0;
const ok = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) bad++; };

const js = read('app/home-v2.js');
const idx = read('app/index.html');

/* ① */
ok(/var C6_PT = \{ ta: 1, meet: 3, con: 5, pol: 3, sns: 5 \};/.test(js), '점수 TA 1 · 만남 3 · 계약 5 · 증권 3 · SNS 5');
ok(/=== 'branch_manager' \? 40 : 30;/.test(js), '하루 목표 30P · 지점장 40P');

/* ② ③ 돌려 보기 */
const a = js.indexOf('  var C6_PT = '), b = js.indexOf('  var MIS_ALL = null;');
const blk = a > 0 && b > a ? js.slice(a, b) : '';
ok(!!blk && /function c6Html\(\)/.test(blk) && /function c6Week\(/.test(blk), 'c6Html · c6Week 이 있다');
const TD = '2026-12-02';
const ymdPlus = n => { const d = new Date(TD + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
let out = '', none = 'x', saved = {};
const mk = calls => {
  const store = { 'apex_c6_met_me': JSON.stringify({ '2026-12-01': 0, '2026-09-01': 4 }) };
  const calls30 = []; for (let i = 0; i < 30; i++) calls30.push({ w: 'me', d: '2026-12-01' });
  for (let i = 0; i < 8; i++) calls30.push({ w: 'me', d: TD });
  calls30.push({ w: 'other', d: '2026-12-01' });
  return {
    T: (f, d) => { try { const v = f(); return (v === undefined || v === null) ? d : v; } catch (e) { return d; } },
    misCalls: () => calls, apptRows: () => ({ all: 2, left: [{}] }), who: () => '', ymdPlus,
    g: { arMyId: () => 'me', hmMsCk: () => ({ d10: true }), OS: { profile: { role: 'member' } },
      localStorage: { getItem: k => store[k] === undefined ? null : store[k], setItem: (k, v) => { store[k] = v; saved[k] = v; } },
      AR: { calls: calls30, db: [{ who: 'me', cAt: TD, pAt: '' }, { who: 'me', cAt: '', pAt: TD + 'T01:00' }, { who: 'other', cAt: TD, pAt: TD }, { who: 'me', cAt: '2026-11-30', pAt: '' }] } }
  };
};
try {
  const c1 = mk(8); vm.createContext(c1); vm.runInContext(blk + ';__o = c6Html();', c1); out = c1.__o;
  const c2 = mk(null); vm.createContext(c2); vm.runInContext(blk + ';__o = c6Html();', c2); none = c2.__o;
} catch (e) { out = 'ERR ' + e.message; }
const txt = String(out).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
ok(/오늘 600클럽 24P \/ 30P/.test(txt), '오늘 = 24P / 30P (' + txt.slice(0, 70) + ')');
ok(/통화 8×1 · 만남 1×3 · 계약 1×5 · 증권 1×3 · SNS 1×5/.test(txt), '무엇으로 셌는지 적는다');
ok(none === '', '배정 줄을 못 읽었으면 한 줄도 안 선다');
ok(/<details class="c6"/.test(out) && /📅 주간/.test(out), '한 줄을 누르면 펼쳐진다(details)');
ok(/12월 누적 54P \/ 600P/.test(txt), '12월 누적 54P / 600P (어제 30 + 오늘 24)');
ok(/12월 1주 54P \/ 120P/.test(txt), '이번 주 칸 54P / 120P (12/1 이 화요일 — 이 달 평일 4일 × 30)');
ok(/1 화 30✓/.test(txt) && /2 수 24/.test(txt), '지난 날도 다시 센다 — 12/1 화 30✓ · 12/2 수 24');
ok(/12월 1주/.test(txt) && !/12월 2주/.test(txt), '시작한 주까지만 — 아직 안 온 주(12월 2주~)는 안 그림');
ok(JSON.parse(saved['apex_c6_met_me'] || '{}')['2026-12-02'] === 1 && !('2026-09-01' in JSON.parse(saved['apex_c6_met_me'] || '{}')), '오늘 만남 수를 날짜별로 적어 둔다 · 두 달 넘은 건 지운다');

/* 서버 안 부름 · 저장은 만남 한 곳만 */
ok(!/\bsb\.|fetch\(|\.from\(|\.rpc\(|osClient/.test(blk), '서버 부름이 없다');
ok((blk.match(/setItem\(/g) || []).length === 1 && /apex_c6_met_/.test(blk), '저장은 만남 수 한 곳(apex_c6_met_)뿐');

/* ④ */
ok((js.match(/h \+= part\(c6Html\);/g) || []).length === 1, '오늘의 미션 칸에 한 번');

/* ⑤ */
ok(!fs.existsSync(path.join(R, 'club600.html')), 'club600.html 이 없다');
ok(!/function c6Html\(|\['club',/.test(idx), 'TFA 「600클럽」 칸이 없다');

/* ⑥ */
const css = (js.match(/'\.hv2 \.c6\{[^']*'/) || [''])[0];
const px = (css.match(/font-size:(\d+)px/g) || []).map(s => +s.match(/\d+/)[0]);
ok(px.length > 0 && px.every(n => n >= 13), '글씨 13px 이상 (' + px.join(',') + ')');

console.log(bad ? `\n✗ ${bad}곳` : '\n✓ 오늘 600클럽 한 줄 · 주간 캘린더 — 이상 없음');
process.exit(bad ? 1 : 0);
