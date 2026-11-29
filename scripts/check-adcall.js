#!/usr/bin/env node
/* ═══════════════════════════════════════════════════════════════════
   판 X612 · 광고 판단이 정직한가

   사장님 말씀 2026-11-29 — 「진짜 광고 전문가가 쓰는 기기처럼 전체
   재구성하고 재관리 해봐」.

   화면이 수를 늘어놓는 데서 <b>「무엇을 키우고 무엇을 끄나」를 말하는</b>
   데로 바뀌었습니다. 말을 하게 되면 <b>틀린 말을 할 수 있습니다.</b>
   그래서 이 자가 봅니다 — 판단을 지어내지 않는지, 한 곳에서만 내리는지.

   ★★ 제일 무서운 자리 — <b>광고비를 모르는데 단가를 적는 것</b>.
      지출을 0 으로 셈하면 「한 건에 $0 — 아주 싸다」 가 나옵니다.
      그 화면을 보고 예산을 올리면 그대로 돈이 샙니다 (CLAUDE.md 1번).
   ★★ 두 번째 — <b>방문 몇 명으로 비율을 말하는 것</b>. 31명 중 1명이면
      3.2%, 0명이면 0% 입니다. 한 번의 클릭이 판단을 뒤집습니다.
      그래서 적은 수에는 「보류」 라고 적어야 합니다.
   ★ 세 번째 — <b>판단을 두 곳에서 각자 내리는 것</b> (5번). 소재별과
      자리별이 저마다 세면 한 화면이 같은 물음에 두 답을 말합니다.

   ⚠️ <b>기준 숫자가 얼마인지는 안 봅니다</b> — 30·300·60 은 사장님이
      바꾸실 값입니다. 그 값을 지키는 자가 되면 기준을 고칠 때마다
      빨간불이 뜨는 헛것이 됩니다 (8번). 보는 것은 <b>규칙</b>입니다.
   ═══════════════════════════════════════════════════════════════════ */
'use strict';
const fs = require('fs');
const path = require('path');
const R = path.join(__dirname, '..');
let bad = 0, n = 0;
function ok(c, w) { n++; if (!c) { bad++; console.log('  ✗ ' + w); } }

const page = fs.readFileSync(path.join(R, '광고성과.html'), 'utf8');
const js = (page.match(/<script>([\s\S]*)<\/script>/) || ['', ''])[1];
ok(js.length > 2000, '화면의 스크립트를 못 읽었습니다');

/* ── 이름으로 조각을 떼어 옵니다 — 화면 전체를 돌리지 않습니다 ── */
function grab(name) {
  const re = new RegExp('(?:^|\\n)(?:async\\s+)?(?:function\\s+' + name +
    '\\s*\\(|(?:const|let|var)\\s+' + name + '\\s*=)');
  const m = re.exec(js);
  if (!m) return null;
  const start = m.index + (js[m.index] === '\n' ? 1 : 0);
  let i = js.indexOf(m[0].trim().endsWith('(') ? '{' : '=', start);
  i = js.indexOf(/[\[{]/.test(js[js.indexOf('=', start) + 1] || '') ? '' : '', start);
  /* 첫 여는 괄호부터 짝을 맞춥니다 */
  let j = start, open = -1;
  while (j < js.length) { if (js[j] === '{' || js[j] === '[') { open = j; break; } j++; }
  if (open < 0) return null;
  const pair = js[open] === '{' ? '}' : ']';
  let depth = 0, k = open, inS = null;
  for (; k < js.length; k++) {
    const c = js[k];
    if (inS) { if (c === '\\') k++; else if (c === inS) inS = null; continue; }
    if (c === '"' || c === "'" || c === '`') { inS = c; continue; }
    if (c === js[open]) depth++;
    else if (c === pair) { depth--; if (!depth) break; }
  }
  let end = k + 1;
  while (end < js.length && /[;\s]/.test(js[end])) { if (js[end] === ';') { end++; break; } end++; }
  return js.slice(start, end);
}

const PARTS = ['CALL', 'adCall', 'LAD_STEP', 'SRC', 'SRC_DEF', 'chgEff', 'ladDraw',
               'callCell', 'ruleSay', 'todoDraw'];
const code = {};
PARTS.forEach((p) => { code[p] = grab(p); ok(!!code[p], p + ' 를 못 떼어 왔습니다'); });

/* ── 돌려 봅니다. DOM 은 흉내만 냅니다 ─────────────────────────── */
const SET = {};
const stub = `
  var n0 = function(v){ return Number(v||0).toLocaleString(); };
  var usd = function(v){ return "$" + Number(v||0).toFixed(2); };
  var esc = function(s){ return String(s==null?"":s); };
  var label = function(c){ return c || "(모름)"; };
  var adv = function(a,b,c,d){ return c + " " + d; };
  var DAY = {};
  var $ = function(sel){ return (SET[sel] = SET[sel] || { innerHTML:"", textContent:"", hidden:false }); };
`;
const body = stub + PARTS.map((p) => code[p] || '').join('\n') +
  '\nreturn { CALL:CALL, adCall:adCall, SRC:SRC, LAD_STEP:LAD_STEP, ladDraw:ladDraw,' +
  ' chgEff:chgEff, callCell:callCell, ruleSay:ruleSay, todoDraw:todoDraw,' +
  ' setDay:function(d){ DAY = d; } };';
let M = null;
try { M = new Function('SET', body)(SET); } catch (e) {
  ok(false, '조각을 돌려 보지 못했습니다 — ' + e.message);
}
if (!M) { console.log('\n✗ 광고 판단 점검 ' + bad + '/' + n); process.exit(1); }

const C = M.CALL;
ok(typeof C.minVis === 'number' && typeof C.stopSpend === 'number' &&
   typeof C.goodCpi === 'number' && typeof C.minRead === 'number',
  '★ 기준 네 개가 한 곳(CALL)에 숫자로 모여 있지 않습니다');

/* ── 1. 수가 적으면 판단하지 않는다 ─────────────────────────────── */
console.log('\n[1] 방문이 적으면 비율로 말하지 않나');
const few = M.adCall({ 방문: C.minVis - 1, 카톡: 0, 문의: 0, 지출: 0, 읽음: 0 });
ok(few.t === '보류', '★★ 방문 ' + (C.minVis - 1) + ' 에 「' + few.t + '」 라고 판단합니다 — 한 번의 클릭이 뒤집는 수입니다');
ok(/방문/.test(few.why), '왜 보류인지 수를 들어 말하지 않습니다');
const few2 = M.adCall({ 방문: 1, 카톡: 0, 문의: 0, 지출: 9999, 읽음: 0 });
ok(few2.t === '보류', '★ 돈을 많이 썼어도 방문 1 이면 보류여야 합니다 (수가 없으면 비율도 없습니다)');

/* ── 2. 광고비를 모르면 단가를 말하지 않는다 ────────────────────── */
console.log('[2] 광고비를 모르는데 단가를 적지 않나');
const noSpend = M.adCall({ 방문: 500, 카톡: 50, 문의: 5, 지출: 0, 읽음: 200 });
ok(noSpend.t !== '키움',
  '★★ 지출 0 인데 「키움」 이라고 말합니다 — 공짜로 데려온 것처럼 보입니다');
ok(!/\$0\.00/.test(noSpend.why),
  '★★ 지출 0 을 단가로 셈해 「$0.00」 이라고 적습니다 — 그 화면을 보고 예산을 올리면 돈이 샙니다');
ok(/못 재|보류/.test(noSpend.why), '광고비를 못 재고 있다는 말을 안 합니다 (1번)');
const withSpend = M.adCall({ 방문: 500, 카톡: 50, 문의: 5, 지출: C.goodCpi * 5, 읽음: 200 });
ok(withSpend.t === '키움', '★ 단가가 기준 안인데 「키움」 이 안 나옵니다 (' + withSpend.t + ')');

/* ── 3. 남은 기준이 제 일을 하나 ────────────────────────────────── */
console.log('[3] 끔 · 문 고치기 · 글 바꾸기가 제 자리에 서나');
ok(M.adCall({ 방문: 500, 카톡: 10, 문의: 0, 지출: C.stopSpend, 읽음: 200 }).t === '끔',
  '★★ 기준만큼 쓰고 문의 0 인데 「끔」 이 안 나옵니다');
ok(M.adCall({ 방문: 500, 카톡: 0, 문의: 0, 지출: 10, 읽음: 200 }).t === '문 고치기',
  '★★ 방문이 많은데 단추를 누른 사람 0 인 것을 짚지 않습니다 — 문이 닫힌 자리입니다');
ok(M.adCall({ 방문: 500, 카톡: 10, 문의: 0, 지출: 10, 읽음: 1 }).t === '글 바꾸기',
  '★ 글을 아무도 안 읽는 것을 짚지 않습니다');
ok(M.adCall({ 방문: 500, 카톡: 50, 문의: 0, 지출: 10, 읽음: 400 }).t === '유지',
  '★ 아무 기준에도 안 걸리면 「유지」 여야 합니다');

/* ── 4. 판단하는 자가 하나뿐인가 (5번) ──────────────────────────── */
console.log('[4] 판단을 한 곳에서만 내리나');
ok((js.match(/function\s+adCall\s*\(/g) || []).length === 1,
  '★★ adCall 이 여러 벌입니다 — 한 화면이 두 답을 말합니다 (5번)');
const callers = (js.match(/callCell\s*\(/g) || []).length;
ok(callers >= 3, '★ 표들이 판단 자를 안 부릅니다 (callCell ' + callers + '곳)');
const byAd = (js.match(/#byAd"\)\.innerHTML[\s\S]{0,1400}/) || [''])[0];
const byPl = (js.match(/#byPlace"\)\.innerHTML[\s\S]{0,1400}/) || [''])[0];
ok(/callCell/.test(byAd), '★★ 소재별 표가 판단 자를 안 부릅니다');
ok(/callCell/.test(byPl), '★★ 자리별 표가 판단 자를 안 부릅니다 — 거기만 사람이 머리로 세게 됩니다');
/* 다른 데서 몰래 또 판단하지 않나 — 판단 글귀가 adCall 밖에 서 있으면 쌍둥이입니다 */
const outside = js.replace(code.adCall || '', '').replace(code.ruleSay || '', '')
  .replace(code.todoDraw || '', '');
ok(!/["'](키움|끔|문 고치기|글 바꾸기)["']/.test(outside),
  '★★ adCall 밖에서 판단 글귀를 또 적습니다 — 기준이 두 벌이 됩니다 (5번)');

/* ── 5. 사다리가 꺼진 단을 0 이라 적지 않나 ─────────────────────── */
console.log('[5] 못 잰 단을 0 으로 적지 않나');
M.SRC.meta = false;
M.ladDraw({ 지출: 0, 노출: 0, 클릭: 0, 방문: 54, 읽음: 3, 카톡: 0, 문의: 1 }, 0);
const ladOff = SET['#ladBody'].innerHTML;
ok(/못 잼/.test(ladOff), '★★ 광고비가 없는데 노출·클릭을 「못 잼」 이라 안 적습니다');
const impRow = (ladOff.match(/노출[\s\S]{0,260}/) || [''])[0];
ok(!/>0</.test(impRow), '★★ 못 잰 노출을 <b>0</b> 으로 찍습니다 — 「광고가 안 보였다」 는 뜻이 됩니다 (1번)');
/* ★ 끊긴 목만 짚습니다 — 제일 작은 비율에 깃발을 꽂으면 클릭률에 늘
   꽂힙니다(클릭률은 어느 광고에서나 제일 작습니다). 어느 비율이 나쁜지는
   업계 기준을 알아야 하고, 외운 기준을 적지 않습니다 (1번). */
ok(/여기서 끊깁니다/.test(ladOff),
  '★★ 앞 단에 154명이 왔는데 카톡 0 인 자리를 안 짚습니다 — 끊긴 목입니다');
ok(!/제일 좁은 목/.test(ladOff),
  '★★ 제일 작은 비율에 깃발을 꽂습니다 — 클릭률에 늘 꽂혀 거짓말이 됩니다');
M.SRC.meta = true;
M.ladDraw({ 지출: 100, 노출: 10000, 클릭: 200, 방문: 150, 읽음: 40, 카톡: 10, 문의: 2 }, 1);
const ladOn = SET['#ladBody'].innerHTML;
ok(!/못 잼/.test(ladOn), '★ 다 재어졌는데 「못 잼」 이라 적습니다');
ok(/한 건 \$/.test(ladOn), '★ 광고비를 아는데 단 별 단가를 안 적습니다');
/* 노출 단가는 1,000번(CPM)으로 읽습니다 — 「한 건 $0.01」 은 눈에 안 들어옵니다 */
ok(/1,000번 \$/.test(ladOn), '★ 노출 단가를 1,000번 기준으로 안 적습니다');
ok(!/여기서 끊깁니다/.test(ladOn),
  '★★ 끊긴 데가 없는데 끊겼다고 깃발을 꽂습니다 (8번 — 헛것)');
/* 앞 단보다 큰 수는 두 표가 어긋난 것입니다 — 200% 라고 찍지 않습니다 */
M.ladDraw({ 지출: 100, 노출: 1000, 클릭: 50, 방문: 40, 읽음: 20, 카톡: 10, 문의: 1 }, 5);
const ladOdd = SET['#ladBody'].innerHTML;
ok(/어긋남/.test(ladOdd) && !/500\.0%/.test(ladOdd),
  '★★ 앞 단보다 큰 수를 비율로 찍습니다 — 「500%」 는 아무 뜻도 없습니다 (1번)');

/* ── 6. 사다리 비율이 실제 수와 맞나 ────────────────────────────── */
console.log('[6] 비율을 바르게 세나');
ok(/2\.0%/.test(ladOn), '★★ 클릭/노출(200/10000 = 2.0%)이 안 보입니다 — 비율을 틀리게 셉니다');
ok(/75\.0%/.test(ladOn), '★★ 방문/클릭(150/200 = 75.0%)이 안 보입니다');

/* ── 7. 바꾼 것 — 앞뒤가 안 찼으면 단정하지 않나 ────────────────── */
console.log('[7] 바꾼 효과를 앞뒤 다 차기 전에 말하지 않나');
M.setDay({});
ok(M.chgEff('2026-11-01') === null, '★★ 날짜별 수가 없는데 효과를 말합니다');
const d14 = {};
for (let i = 0; i < 20; i++) {
  const t = new Date('2026-01-10T00:00:00Z'); t.setUTCDate(t.getUTCDate() + i);
  d14[t.toISOString().slice(0, 10)] = { 방문: 10, 카톡: 1, 문의: 0 };
}
M.setDay(d14);
ok(M.chgEff('2026-01-17') !== null, '★ 앞뒤가 다 찼는데 「못 잼」 이라 합니다');
ok(M.chgEff('2030-06-01') === null, '★★ 아직 오지도 않은 날의 효과를 말합니다');
const half = {};
['2026-01-11', '2026-01-12'].forEach((k) => half[k] = { 방문: 1, 카톡: 0, 문의: 0 });
M.setDay(half);
ok(M.chgEff('2026-01-13') === null, '★★ 이틀치로 「앞 7일」 을 셈합니다 — 그 수는 거짓입니다');

/* ── 8. 바꾼 것 표의 칸이 적힌 칸인가 ───────────────────────────── */
console.log('[8] 바꾼 것 표에 없는 칸을 넣지 않나');
const sql = fs.readdirSync(R).filter((f) => /^migration_.*\.sql$/.test(f))
  .map((f) => fs.readFileSync(path.join(R, f), 'utf8')).join('\n');
const cm = sql.match(/create table if not exists public\.ad_changes \(([\s\S]*?)\n\);/);
ok(!!cm, '★ ad_changes 의 적힌 정의가 없습니다 — migration 을 안 넣었습니다');
if (cm) {
  const cols = new Set();
  cm[1].split('\n').forEach((l) => {
    const k = l.trim().match(/^([a-z_]+)\s/); if (k) cols.add(k[1]);
  });
  const ins = (js.match(/const chgRow = \{[\s\S]*?\};/) || [''])[0];
  ok(ins !== '', '★ 바꾼 것을 넣는 자리를 못 찾았습니다');
  /* ⚠️ 줄 맨 앞에서만 거두면 <b>한 줄에 둘 적은 칸</b>을 놓칩니다.
     여는 괄호나 쉼표 뒤에 오는 것만 칸으로 봅니다 — 값 속의 「https:」 를
     칸으로 착각하지 않게 (8번 — 헛것을 잡지 않습니다). */
  const used = [...ins.matchAll(/[{,]\s*([a-z_]+)\s*:/g)].map((x) => x[1]);
  ok(used.length >= 3, '★ 넣는 칸을 못 읽었습니다 (' + used.length + '개)');
  used.forEach((c) => ok(cols.has(c),
    '★★ ad_changes 에 없는 칸 「' + c + '」 에 넣습니다 — 그 값만 조용히 빠집니다'));
  ok(!cols.has('customer_name') && !cols.has('phone'),
    '★★ 바꾼 것 표에 고객 실명·연락처 칸이 있습니다 — 거기는 우리가 한 일만 적는 곳입니다 (3번)');
}

/* ── 9. 표가 없으면 단추를 세우지 않나 (6번) ────────────────────── */
console.log('[9] 눌러도 안 되는 단추를 세우지 않나');
const chgLoad = (js.match(/async function chgLoad\(\)[\s\S]*?\n}/) || [''])[0];
ok(chgLoad !== '', 'chgLoad 를 못 찾았습니다');
ok(/SRC\.chg = false/.test(chgLoad), '★ 표가 없을 때 원천을 꺼짐으로 안 적습니다');
ok(/#chgForm"\)\.hidden = true/.test(chgLoad),
  '★★ 적을 자리가 없는데 기록 단추를 그대로 세웁니다 — 누르면 그냥 실패합니다');
ok(/migration_88/.test(chgLoad), '★ 무엇을 돌려야 서는지 말하지 않습니다');

/* ── 10. 원천이 꺼지면 화면이 그렇다고 말하나 ───────────────────── */
console.log('[10] 꺼진 원천을 숨기지 않나');
ok(/SRC\.meta = \(sp > 0 \|\| im > 0 \|\| ck > 0\)/.test(js),
  '★ 광고비 원천이 켜졌나를 수로 가리지 않습니다');
const kpi = (js.match(/#kpi"\)\.innerHTML[\s\S]{0,700}/) || [''])[0];
/* ⚠️ <b>블록 전체에서 「못 잼」 을 찾으면 안 됩니다.</b> 2026-11-29 에 그렇게
   두었더니, 「쓴 돈」 을 금액으로 되돌려도 아래 「문의」 칸의 「단가는 못 잼」
   을 보고 그냥 통과했습니다 — <b>안 울리는 알람</b>이었습니다 (8번).
   ★ 광고비를 못 잴 때 타는 <b>그 가지만</b> 떼어 봅니다. */
const metaOff = (kpi.match(/:\s*box\("쓴 돈"[\s\S]{0,120}/) || [''])[0];
ok(metaOff !== '', '★ KPI 에 「광고비를 못 잴 때」 가지가 없습니다');
ok(/못 잼/.test(metaOff) && !/usd\(/.test(metaOff),
  '★★ 광고비를 못 재는데 「쓴 돈」 칸에 금액을 찍습니다 — 0 을 쓴 돈으로 읽습니다 (1번)');

/* ★ 배정도 같습니다 — 못 셌으면 0 이 아니라 모름입니다 */
/* ⚠️ 선언 줄(let ASSIGNED = null, …)이 아니라 <b>서버 수를 받는 그 줄</b>을
   봅니다 — 처음 정규식이 선언을 집어 엉뚱한 곳을 재고 있었습니다. */
const asg = (js.match(/ASSIGNED = \(asg[^;]*;/) || [''])[0];
ok(asg !== '', '★ 넘긴 수를 받는 자리를 못 찾았습니다');
ok(/:\s*null/.test(asg),
  '★★ 설계사에게 넘긴 수를 못 셌는데 0 으로 둡니다 — 「아무도 안 넘겼다」 는 뜻이 됩니다 (1번)');
const verd = (js.match(/let v = "";[\s\S]{0,1800}/) || [''])[0];
ok(/!SRC\.meta/.test(verd),
  '★★ 광고비를 못 재는 동안에도 단가로 판정합니다 — 지출 0 으로 셈한 판정은 거짓입니다');
ok(/SRC_DEF/.test(js) && /readyDraw/.test(js), '★ 원천 상태를 적는 칸이 없습니다');
SRC_CHECK: {
  const rd = (js.match(/function readyDraw\(\)[\s\S]*?\n}/) || [''])[0];
  ok(/보는 중/.test(rd), '★ 아직 모르는 원천을 「꺼짐」 으로 단정합니다 (1번 — 모름과 꺼짐은 다릅니다)');
}

/* ── 11. 할 일이 수에서 나오나 ──────────────────────────────────── */
console.log('[11] 오늘 할 일이 수에서 나오나');
M.SRC.meta = false;
M.todoDraw({ 방문: 500, 카톡: 0, 문의: 0, 지출: 0, 읽음: 100 },
  [['1514', { 방문: 500, 카톡: 0, 문의: 0, 지출: 0, 읽음: 100 }]], 0, 3);
const todo = SET['#todo'].innerHTML;
ok(/넘기기/.test(todo), '★★ 넘길 문의가 3건인데 할 일에 안 올립니다');
ok(/단추/.test(todo), '★★ 단추가 0 인데 할 일에 안 올립니다');
ok(/토큰/.test(todo), '★ 광고비를 못 재는데 토큰 넣으라고 안 합니다');
M.SRC.meta = true;
M.todoDraw({ 방문: 500, 카톡: 50, 문의: 5, 지출: 100, 읽음: 300 }, [], 0, 0);
ok(/없습니다/.test(SET['#todo'].innerHTML),
  '★ 할 일이 없는데도 무언가 적습니다 (8번 — 헛것)');

/* ── 12. 기준 숫자가 글귀에 박혀 있지 않나 ──────────────────────── */
console.log('[12] 기준을 두 곳에 적지 않나');
const outRule = js.replace(code.CALL || '', '');
ok(!/\$300|\$60\b|60달러/.test(outRule),
  '★★ 기준 금액이 CALL 밖 글귀에 박혀 있습니다 — 기준을 고치면 화면이 옛 수를 말합니다 (5번)');
ok(/CALL\.stopSpend/.test(js) && /CALL\.goodCpi/.test(js),
  '★ 판정 글귀가 기준을 CALL 에서 안 읽어 옵니다');

console.log('\n' + '─'.repeat(30));
if (bad) { console.log('✗ 광고 판단 — ' + bad + '/' + n + ' 어긋남'); process.exit(1); }
console.log('✓ 광고 판단 — ' + n + '가지 맞음');
