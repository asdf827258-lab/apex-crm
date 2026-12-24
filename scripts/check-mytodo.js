/* ═══════════════════════════════════════════════════════════
   check-mytodo.js — 📋 <b>내 할 일 알람</b>이 말한 대로 도나 (판 X614)

   사업단장 말씀 (2026-11-29) — 「어떻게 내게 스케줄을 관리하고 공유하고 알림을 띄울지 해결해봐」.
   「📋 APEX 할 일」 앱이 apex_user_kv 「apex_biseo_todos_v1」 칸에 적은 개인 할 일을
   CRM 서버(promise-cron)가 <b>본인 폰에만</b> 울린다 — PC 가 꺼져 있어도.

   ── 보는 것 (브라우저 없이 · 몇 초) ────────────────────────────────
     [1] ★★ 판정 — 늦음(마감 지남 · 끝낼 때까지 계속 오늘 것) · 오늘 · 날짜 없이 중요 · 아직 · 끝냄 · 못 읽으면 null
     [2] ★★ 8시 글 — 「📋 오늘 할 일 N · 늦음 M」 · 칸(업무지원 · 행정 · 개인)마다 앞 두 줄 · 전화번호 · 「○○님」 가림 ·
          0건이면 안 울림 · 12 · 17시는 남았을 때만 · 그 밖 시각은 안 울림
     [3] ★★ 30분 전 — 15:00 일은 14:30 판에만 한 번
     [4] ★★ 서버 — 칸이 있는 사람 본인에게만 · 칸 글이 깨진 사람은 건너뜀(숫자 안 지어냄) · 칸은 서버 열쇠로 한 번 읽음 ·
          지점장 · 대표 보고(promisePush)는 할 일을 모름
     [5] ★  이음 — promise-cron 이 부름 · included_files · push-cron 은 모름 · sw.js 가 다른 주소를 바로 엶 · 규칙을 서버에 다시 안 적음
     [6] ★★ 되돌림 — 「늦음」 을 오늘에서 빼면 · 30분 창을 넓히면 · 본인 거름을 빼면 이 자가 웁니다 (8번)
   ═══════════════════════════════════════════════════════════ */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = p => fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const RULE = rd('app/todo-rule.js'), MRULE = rd('app/promise-rule.js'), CORE = rd('scripts/push-core.js');
const PCRON = rd('netlify/functions/promise-cron.js'), CRON = rd('netlify/functions/push-cron.js'), TOML = rd('netlify.toml'), SW = rd('app/sw.js');

function ruleOf(src) {
  const box = { module: { exports: {} } }; box.globalThis = box;
  vm.runInNewContext(MRULE, box);                       /* 가리기는 promise-rule(MPR) 것을 씀 */
  const m = { module: { exports: {} }, MPR: box.MPR }; m.globalThis = m;
  vm.runInNewContext(src, m); return m.module.exports;
}
const T = ruleOf(RULE);
const D = '2026-11-30';
const TODOS = [
  { id: 'a', text: '홍길순님 청구서류 보내기 010-1234-5678', cat: '업무지원', due: '2026-11-28', time: '', done: false, prio: 2 },
  { id: 'b', text: '신입 교육 자료 정리', cat: '업무지원', due: D, time: '15:00', done: false, prio: 2 },
  { id: 'c', text: '지점장 회의록 올리기', cat: '행정', due: D, time: '', done: false },
  { id: 'd', text: '차 정기점검', cat: '개인', due: '', time: '', done: false, prio: 1 },
  { id: 'e', text: '이미 끝낸 일', cat: '개인', due: D, done: true },
  { id: 'f', text: '다음 주 일', cat: '행정', due: '2026-12-05', done: false },
  { id: 'g', text: '날짜 없는 일', cat: '행정', due: '', done: false, prio: 2 },
  { id: 'h', text: '세 번째 업무', cat: '업무지원', due: D, done: false }
];
const leaks = t => /홍길순|1234-5678/.test(String(t));

/* ── [1] 판정 ─────────────────────────────────────────────────── */
console.log('[1] 판정');
const st = id => T.state(TODOS.filter(t => t.id === id)[0], D);
is(st('a').k === 'late' && st('a').days === 2 && T.mustToday(TODOS[0], D), '마감 지남 = 늦음(2일) · 끝낼 때까지 계속 오늘 것');
is(st('b').k === 'today' && st('d').k === 'today', '마감 오늘 · 날짜 없이 중요(prio 1) = 오늘 — 할 일 앱 「🔥 오늘」 묶음과 같음');
is(st('e').k === 'done' && st('f').k === 'open' && st('g').k === 'open', '끝냄 · 다음 주 · 날짜 없는 보통 일은 오늘 것 아님');
const c = T.count(TODOS, D);
is(c.must === 5 && c.late === 1, '오늘 할 일 5 · 늦음 1 (세는 곳 한 군데 — count)');
is(T.parse('{깨짐') === null && T.parse('{"todos":1}') === null && T.parse(null) === null && !!T.parse('{"todos":[]}'), '칸 글이 깨지면 null — 숫자를 지어내지 않음');
is(T.KEY === 'apex_biseo_todos_v1', '칸 이름 = apex_biseo_todos_v1 (할 일 앱 · 카톡 비서와 같은 칸)');

/* ── [2] 8 · 12 · 17시 글 ─────────────────────────────────────── */
console.log('[2] 정각 알람 글');
const m8 = T.slotPush(TODOS, 8, D);
is(m8 && m8.title === '📋 오늘 할 일 5 · 늦음 1', '8시 제목 — ' + (m8 && m8.title));
const L8 = (m8 && m8.body || '').split('\n');
is(L8[0].indexOf('🤝 업무지원 3 — ') === 0 && L8[0].indexOf('2일 늦음') > 0 && L8[0].indexOf('(15:00)') > 0 && L8[0].indexOf('외 1') > 0, '칸마다 앞 두 줄 · 늦음 먼저 · 시각 · 「외 N」 — ' + L8[0]);
is(L8[1].indexOf('🗂 행정 1') === 0 && L8[2].indexOf('🏠 개인 1') === 0 && L8.length === 4, '행정 · 개인 칸 · 끝에 「✓ 하면 빠져요」 한 줄');
is(!leaks(m8.body) && !leaks(m8.title) && m8.body.indexOf('홍*순님') >= 0, '잠긴 화면에 고객 실명 · 전화번호 0 (홍*순님)');
is(m8.tag === T.TAG_ME && m8.tag !== 'apex-promise-me' && m8.go === T.GO && /^https:\/\/apex-hb-todo\./.test(T.GO), '딱지는 약속 알람과 따로 · 누르면 할 일 앱');
const m12 = T.slotPush(TODOS, 12, D), m17 = T.slotPush(TODOS, 17, D);
is(m12 && m12.title === '📋 남은 할 일 5 · 늦음 1' && m17 && m17.title === m12.title, '12 · 17시 — 「남은 할 일」');
const DONE = TODOS.map(t => Object.assign({}, t, { done: true }));
is(T.slotPush(DONE, 8, D) === null && T.slotPush(DONE, 17, D) === null, '다 끝냈으면 안 울림(「0건」 알람은 방해)');
is(T.slotPush(TODOS, 10, D) === null && T.slotPush(TODOS, 9, D) === null, '8 · 12 · 17시 말고는 정각 알람 없음');
is(T.slotPush('x', 8, D) === null, '목록이 아니면 안 보냄');

/* ── [3] 30분 전 ──────────────────────────────────────────────── */
console.log('[3] 30분 전');
const s1430 = T.soonPush(TODOS, D, 14 * 60 + 30);
is(s1430 && s1430.title === '⏰ 15:00 신입 교육 자료 정리' && s1430.tag === T.TAG_SOON, '14:30 판 — 15:00 일 30분 전 — ' + (s1430 && s1430.title));
is(T.soonPush(TODOS, D, 14 * 60) === null && T.soonPush(TODOS, D, 15 * 60) === null, '같은 일은 한 번만 — 14:00 · 15:00 판에는 안 걸림');
is(T.soonPush(TODOS, '2026-12-01', 14 * 60 + 30) === null, '다른 날 일은 안 울림');

/* ── [4] 서버 ─────────────────────────────────────────────────── */
console.log('[4] 서버 (가짜 장부)');
async function serverRun(coreSrc, ruleSrc, call, kv) {
  const KV = kv || [
    { user_id: 'boss', v: JSON.stringify({ todos: TODOS, inbox: [] }) },
    { user_id: 'broken', v: '{깨진 글' },
    { user_id: 'idle', v: JSON.stringify({ todos: DONE }) }
  ];
  const FAKE = { apex_user_kv: KV, push_subs: [], team_promises: [], profiles: [{ id: 'boss', name: '단장', role: 'admin' }], teams: [], team_members: [] };
  const urls = [];
  const box = { module: { exports: {} }, require: null, process: { env: {} }, Buffer, URL, console };
  box.fetch = async (u) => {
    urls.push(u);
    const t = Object.keys(FAKE).find(k => u.indexOf('/rest/v1/' + k + '?') >= 0);
    const body = JSON.stringify(t ? FAKE[t] : []);
    return { ok: true, status: 200, text: async () => body, json: async () => JSON.parse(body) };
  };
  box.require = (m) => {
    if (m === '../app/todo-rule.js') return ruleOf(ruleSrc);
    if (m === '../app/promise-rule.js') { const b = { module: { exports: {} } }; b.globalThis = b; vm.runInNewContext(MRULE, b); return b.module.exports; }
    return require(m);
  };
  vm.runInNewContext(coreSrc, box);
  const P = box.module.exports;
  return { r: await call(P), urls };
}
(async () => {
  const S8 = await serverRun(CORE, RULE, P => P.todoPush(8, { dry: true, today: D }));
  const o8 = (S8.r && S8.r.out) || new Map();
  is(S8.r && S8.r.ok && o8.size === 1 && o8.has('boss'), '칸이 있는 사람 본인에게만(다 끝낸 사람 · 깨진 칸은 안 받음)');
  is(S8.r.bad === 1 && !o8.has('broken'), '칸 글이 깨진 사람은 건너뜀 · 몇 명인지 bad 로 남김(숫자 안 지어냄)');
  is((o8.get('boss') || [])[0] && o8.get('boss')[0].title === '📋 오늘 할 일 5 · 늦음 1', '서버 글 = 규칙 파일 글 그대로');
  is(S8.urls.length === 1 && /\/rest\/v1\/apex_user_kv\?k=eq\.apex_biseo_todos_v1&select=user_id,v/.test(S8.urls[0]), '칸은 한 번만 읽음 — k=apex_biseo_todos_v1 · user_id,v 만');
  const S1430 = await serverRun(CORE, RULE, P => P.todoPush(14, { min: 30, dry: true, today: D }));
  const b1430 = (S1430.r.out && S1430.r.out.get('boss')) || [];
  is(b1430.length === 1 && b1430[0].tag === T.TAG_SOON, '14:30 판 — 30분 전 알람만(정각 알람 아님)');
  const S10 = await serverRun(CORE, RULE, P => P.todoPush(10, { dry: true, today: D }));
  is(S10.r.ok && S10.r.people === 0, '10시 — 조용');
  const SP = await serverRun(CORE, RULE, P => P.promisePush(8, { force: true, dry: true, today: D }));
  is(SP.urls.every(u => u.indexOf('apex_user_kv') < 0), '지점장 · 대표 보고(promisePush)는 할 일 칸을 안 읽음 — 개인 할 일은 본인에게만');
  const SN = await serverRun(CORE, RULE, P => P.todoPush(8, { dry: true, today: D }), []);
  is(SN.r.ok && SN.r.people === 0 && SN.r.kv === 0, '칸이 하나도 없으면 아무에게도 안 감');

  /* ── [5] 이음 ─────────────────────────────────────────────── */
  console.log('[5] 이음');
  is(/P\.todoPush\(h,\s*\{\s*min:\s*min\s*\}\)/.test(PCRON) && /P\.promisePush\(h,\s*\{\s*min:\s*min(,\s*act:[^}\n]*)?\s*\}\)/.test(PCRON), 'promise-cron 이 약속 · 할 일을 따로 부름(하나가 실패해도 다른 하나는 돎)');
  is(!/todoPush|todo-rule/.test(CRON), 'push-cron(정각)은 할 일을 모름 — 두 번 안 울림');
  is(/included_files[^\]]*"app\/todo-rule\.js"/.test(TOML), 'netlify.toml included_files 에 todo-rule.js');
  is(/require\('\.\.\/app\/todo-rule\.js'\)/.test(CORE) && !/MEM_H\s*=\s*\[|SOON_MIN\s*=/.test(CORE), '서버는 todo-rule.js 를 불러 씀 — 규칙을 다시 안 적음(5번)');
  is(/go\.indexOf\(self\.location\.origin\)\s*!==\s*0/.test(SW) && /openWindow\(go\)/.test(SW), 'sw.js — 다른 주소(할 일 앱) 알람은 그 주소를 바로 엶');
  is(/k=eq\.'\s*\+\s*encodeURIComponent\(T\.KEY\)/.test(CORE) && /SUPABASE_SERVICE_ROLE_KEY/.test(CORE), '칸은 서버 열쇠(service role)로만 읽음 — 앱으로 안 나감');

  /* ── [6] 되돌림 ───────────────────────────────────────────── */
  console.log('[6] 되돌림 — 고장 내면 이 자가 우나');
  const R1 = ruleOf(RULE.replace("return k === 'late' || k === 'today';", "return k === 'today';"));
  const r1 = R1.slotPush(TODOS, 8, D);
  is(!(r1 && r1.title === '📋 오늘 할 일 5 · 늦음 1'), '「늦음」 을 오늘에서 빼면 → 제목이 틀렸다고 잡음');
  const R2 = ruleOf(RULE.replace('var a = nowMin + SOON_MIN, b = a + 30;', 'var a = nowMin + SOON_MIN, b = a + 60;'));
  is(R2.soonPush(TODOS, D, 14 * 60) !== null, '30분 창을 넓히면 → 같은 일이 두 번 울린다고 잡음');
  const S2 = await serverRun(CORE.replace('if (L.length) out.set(r.user_id, L);', "if (L.length) out.set('boss', L), out.set('someone', L);"), RULE, P => P.todoPush(8, { dry: true, today: D }));
  is(S2.r.out && S2.r.out.size !== 1, '본인 거름을 빼면 → 남에게도 간다고 잡음');
  const R3 = ruleOf(RULE.replace('if (m && m.maskText) t = m.maskText(t);', 'if (m && m.maskText) t = t;'));
  is(leaks(R3.slotPush(TODOS, 8, D).body), '가리기를 빼면 → 잠긴 화면에 실명이 간다고 잡음');

  console.log(bad ? '✗ ' + bad + '곳이 어긋났습니다' : '✓ 내 할 일 알람 — 다 맞습니다');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
