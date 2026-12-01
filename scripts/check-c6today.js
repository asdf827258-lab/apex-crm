#!/usr/bin/env node
/* 🏆 오늘 600클럽 점수 한 줄 (판 X668 · 사장님 말씀 2026-12-01 「진짜 너무 많아서, 오늘에서 완료하면
   오늘의 점수 포인트만 추가 표기하면 되지 너무 복잡하면 안된다」)

   브라우저 없이 봅니다 (fast). 지키는 것 —
   ① 점수가 포스터 그대로인가 — 통화(TA) 1 · 만남(얼찍) 3 · 계약체결 5 · 증권전달 3 · SNS 5 · 하루 30P(지점장 40P).
   ② ★ 실제로 돌려 셉니다(vm) — 통화 8 · 만남 1(2곳 중 1곳 「만났어요」) · 오늘 계약 1 · 오늘 증권 1 · SNS ✓
      = 8 + 3 + 5 + 3 + 5 = 24P / 30P. 남의 줄(who 다름)은 안 셉니다. 배정 줄을 못 읽었으면 한 줄도 안 섭니다(1번).
   ③ 새로 적는 칸이 없나 — c6Html 안에 서버 부름 · 저장(localStorage · sb · fetch)이 없나 (5 · 7번).
   ④ 오늘의 미션 칸에 한 번만 서나 — misHtml 이 part(c6Html) 을 한 번.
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

/* ② 돌려 보기 */
const pt = (js.match(/var C6_PT = [^\n]*\n/) || [''])[0];
const fm = js.match(/function c6Html\(\) \{[\s\S]*?\n  \}\r?\n/);
ok(!!fm, 'c6Html 이 있다');
let out = '', none = 'x';
if (fm) {
  const TD = '2026-12-01';
  const mk = calls => ({
    T: (f, d) => { try { const v = f(); return v === undefined ? d : v; } catch (e) { return d; } },
    misCalls: () => calls, apptRows: () => ({ all: 2, left: [{}] }), who: () => '', ymdPlus: () => TD,
    g: { arMyId: () => 'me', hmMsCk: () => ({ d10: true }), OS: { profile: { role: 'member' } },
      AR: { db: [{ who: 'me', cAt: TD, pAt: '' }, { who: 'me', cAt: '', pAt: TD + 'T01:00' }, { who: 'other', cAt: TD, pAt: TD }, { who: 'me', cAt: '2026-11-30', pAt: '' }] } }
  });
  try {
    const c1 = mk(8); vm.createContext(c1); vm.runInContext(pt + fm[0] + ';__o = c6Html();', c1); out = c1.__o;
    const c2 = mk(null); vm.createContext(c2); vm.runInContext(pt + fm[0] + ';__o = c6Html();', c2); none = c2.__o;
  } catch (e) { out = 'ERR ' + e.message; }
}
ok(/오늘 600클럽 24P \/ 30P/.test(out), '견본 하루 = 24P / 30P (' + String(out).replace(/<[^>]+>/g, ' ').trim().slice(0, 80) + ')');
ok(/통화 8×1 · 만남 1×3 · 계약 1×5 · 증권 1×3 · SNS 1×5/.test(out), '무엇으로 셌는지 적는다');
ok(none === '', '배정 줄을 못 읽었으면 한 줄도 안 선다');

/* ③ */
const body = fm ? fm[0] : '';
ok(!/localStorage|sessionStorage|\bsb\.|fetch\(|\.from\(|\.rpc\(|setItem/.test(body), '새로 적는 칸 · 서버 부름이 없다');

/* ④ */
ok((js.match(/h \+= part\(c6Html\);/g) || []).length === 1, '오늘의 미션 칸에 한 번');

/* ⑤ */
ok(!fs.existsSync(path.join(R, 'club600.html')), 'club600.html 이 없다');
ok(!/function c6Html\(|\['club',/.test(idx), 'TFA 「600클럽」 칸이 없다');

/* ⑥ */
const css = (js.match(/'\.hv2 \.c6\{[^']*'/) || [''])[0];
const px = (css.match(/font-size:(\d+)px/g) || []).map(s => +s.match(/\d+/)[0]);
ok(px.length > 0 && px.every(n => n >= 13), '글씨 13px 이상 (' + px.join(',') + ')');

console.log(bad ? `\n✗ ${bad}곳` : '\n✓ 오늘 600클럽 한 줄 — 이상 없음');
process.exit(bad ? 1 : 0);
