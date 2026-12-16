/* 📚 성장 로드맵 「전체 과목」 — 판 X644 (app/apex-grow.js GR_SUBJ · grAllHtml)
   사장님 말씀 2026-12-01 「공부도 마찬가지로 공부할 수 있는 부분들을 모두 깔끔하게 정리해줘」

   ── 보는 것 (브라우저 안 띄움 — apex-grow.js 를 가짜 창에서 돌림) ──
     [1] 넷째 장 「📚 전체 과목」 — 한 길 · 매번 · 고객 앞은 그대로
     [2] 과목 일곱 — 같은 화면이 두 과목에 안 섬 · 표의 화면은 모두 메뉴 표(TABS)에 있음 · 교재 장은 GR_ACAD 에 있음
     [3] 성장 묶음 메뉴(TABS 성장)가 전체 과목에 다 섬(빠짐 없이 한눈에 — 리더용 운영 화면 몇은 예외 없이 다른 과목에)
     [4] 체크는 한 길과 같은 자리(go:id · acad:L) — 여기서 ✓ 하면 한 길에도 ✓ · 새 저장 열쇠 없음
     [5] 한 길 Lv.1 에 📖 화법 한 권                                                                       */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = process.cwd();
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = p => { try { return fs.readFileSync(path.join(ROOT, p), 'utf8'); } catch (e) { return ''; } };
const G = rd('app/apex-grow.js'), IX = rd('app/index.html');

/* 메뉴 표 id · 묶음 */
const ids = {}, grow = [];
const tm = IX.match(/\{group:'성장',items:\[([\s\S]*?)\n \]\}/);
(IX.match(/\{id:'([a-z0-9_]+)'/g) || []).forEach(m => { ids[m.slice(5, -1)] = 1; });
/* 판 X871 — 성장 17칸을 메뉴에서 「성장 로드맵」 한 칸으로 묶었습니다. 묶인 열넷은 목록에서 숨고 <b>전체 과목으로만</b> 찾아 들어가므로
   이제 숨긴 칸이야말로 전체 과목에 다 서야 합니다. 예전처럼 숨긴 칸을 빼면 자가 0칸을 재며 눈이 멉니다(8번).
   예외 하나: helpme(무엇을 할지 모르겠다면)는 판 X871 전부터 숨어 있었고 「도와줘」 단추로 엽니다 — 공부 과목이 아닙니다. */
const GROW_EXEMPT = ['helpme'];
if (tm) (tm[1].match(/\{id:'([a-z0-9_]+)'[^\n]*/g) || []).forEach(m => { const id = m.match(/id:'([a-z0-9_]+)'/)[1]; if (GROW_EXEMPT.indexOf(id) < 0) grow.push(id); });

const store = {};
const ctx = { console, JSON, Math, Object, Array, String,
  localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
  document: { getElementById: () => null }, osEsc: s => String(s), toast() {}, go() {},
  navItemOf: id => ids[id] ? { id, icon: '•', title: 'T_' + id } : null };
ctx.window = ctx; vm.createContext(ctx);
try { vm.runInContext(G, ctx); } catch (e) { console.log('    ' + e.message); }

console.log('📚 성장 로드맵 「전체 과목」 (판 X644)');
console.log('\n[1] 🎓 신입 4주 교과서 맨 아래 — 접힌 📚 전체 과목 (판 X939 · 🌱 성장 과정 화면은 걷음)');
is(/<details class="t-card gr-all"/.test(G) && /<summary>📚 전체 과목/.test(G) && /\+grAllHtml\(\)\+'<\/details>'/.test(G), '📚 전체 과목이 접힌 칸으로 선다');
is(/function renderSinipPage\(\)\{[\s\S]{0,1600}?grAllPane\(\)/.test(IX) && !/function renderGrow\(/.test(G), '그 칸은 <b>교과서 화면 맨 아래</b>에 서고, 성장 과정 화면(renderGrow)은 없다');
is(!/var GR_LV=|var GR_KNOW=|var GR_CUST=/.test(G), '옛 로드맵 표(레벨 · 매번 · 고객 앞)가 남지 않음');

console.log('\n[2] 과목 일곱');
const S = ctx.GR_SUBJ || [];
const all = [].concat(...S.map(x => (x.it || []).map(i => i[0])));
const dup = all.filter((x, i) => all.indexOf(x) !== i), ghost = all.filter(x => !ids[x]);
const acad = [].concat(...S.map(x => x.acad || [])), noAcad = acad.filter(a => !(ctx.GR_ACAD || {})[a]);
is(S.length === 7 && S.every(x => x.e && x.t && x.s), '과목 ' + S.length + ' — ' + S.map(x => x.e + ' ' + x.t).join(' · '));
is(!dup.length, '같은 화면이 두 과목에 안 섬' + (dup.length ? ' ← ' + dup.join(', ') : ''));
is(!ghost.length, '표의 화면 ' + all.length + '개가 모두 메뉴 표에 있음' + (ghost.length ? ' ← 없는 것: ' + ghost.join(', ') : ''));
is(acad.length >= 11 && !noAcad.length, '교재 장 ' + acad.length + '개가 GR_ACAD 에 있음');
is(S.every(x => (x.it || []).every(i => i[1] && !/\d\s*(%|원|만|억|배)/.test(i[1]))), '줄마다 한 줄 설명 · 금액 · 비율 숫자 없음');

console.log('\n[3] 빠짐 없이');
const cover = grow.filter(x => x !== 'sinip' && all.indexOf(x) < 0);   /* 판 X939 — 대표 칸(교과서)은 이 목록의 주인 */
is(grow.length > 5 && !cover.length, '성장 묶음 메뉴 ' + (grow.length - 1) + '칸이 전체 과목에 다 섬' + (cover.length ? ' ← 빠짐: ' + cover.join(', ') : ''));

console.log('\n[4] 체크는 한 길과 같은 자리');
let h = '';
try { ctx.GR.subj = { 0: 1, 1: 1, 2: 1 }; h = ctx.grAllHtml(); } catch (e) { console.log('    ' + e.message); }
is(/grTick\('go:talkbook'\)/.test(h) && /grTick\('acad:L3'\)/.test(h), '✓ 단추 = grTick(go:id · acad:L) — 한 길과 같은 열쇠');
is(!/localStorage\.setItem\('apex_(?!grow_v1)/.test(G) && (G.match(/var GR_KEY='([^']+)'/) || [])[1] === 'apex_grow_v1', '새 저장 열쇠 없음 — 이 기기 apex_grow_v1 하나');
is(/📚 공부할 수 있는 것 전부/.test(h) && /class="gr-pill">0 \/ \d+/.test(h), '맨 위에 전체 진도(끝낸 수 / 전부)');

console.log('\n[5] 길 셋 — 🎓 신입 4주 → 📈 변액 과정 → 🛡️ 리스크 매니저 과정 (판 X888 · X963)');
const P = ctx.GR_PATH || [];
is(P.length === 3 && P[0].k === 'sinip' && /grOpen\('go','sinip'\)/.test(P[0].open) && P[1].k === 'var' && /grOpen\('acad','VAR'\)/.test(P[1].open)
   && P[2].k === 'rm' && /grOpen\('acad','RM'\)/.test(P[2].open),
   '① 신입 4주 교과서(go sinip) → ② 변액 과정(아카데미 #VAR) → ③ 리스크 매니저 과정(#RM) ← ' + P.map(x => x.k).join(' → '));
is(all.indexOf('sinip') < 0 && /'sinip':'';\}/.test(IX.match(/function csgHostOf[^\n]*/)[0] || ''), '신입 4주 교과서는 전체 과목의 <b>주인</b> — 목록에 또 안 서고, 숨긴 형제 화면의 띠가 교과서로 돌아간다');

console.log(bad ? ('\n✗ ' + bad + '건 어긋남') : '\n✓ 🎓 신입 4주 교과서가 대표 칸 · 공부할 수 있는 것 전부는 그 맨 아래 과목 일곱으로');
process.exit(bad ? 1 : 0);
