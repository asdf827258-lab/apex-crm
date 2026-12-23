/* check-alim.js — 📣 알림톡 저절로 보내기가 <b>안전하게</b> 서나 (판 X898)

   사장님 말씀 (2026-12-14) 「알림톡 자동발송 서버도 만들어줘」.
   브라우저도 바깥도 안 부릅니다 — scripts/alim-core.js 를 가짜 서버(장부 · 솔라피)에 물려 잽니다.
   견본 이름은 홍길동 (3번).

   재는 것
     [1] ★★ 갖춰지지 않으면 <b>한 통도 안 보냄</b> — 채널 · 틀 번호 · 열쇠 · 장부 표 하나씩 빼 봄 · 모자란 것을 이름으로 말함
     [2] ★★ 누구에게 — 켠 설계사 · 그 사람 고객 · <b>내일(한국) 약속</b>만 · 거절 · 뺀 분 · 휴대폰 아닌 번호 · 이미 보낸 것 빼기 · 하루 상한
     [3] ★★ 무엇을 — 검수 틀 번호 그대로 · 고객 이름 안 실림(「고객님」 틀) · 문자로 바꿔 안 보냄 · 일시 글 꼴
     [4] ★★ 두 번 안 감 — 장부에 먼저 찜하고, 찜이 안 된 줄(이미 있음)은 안 보냄 · 결과를 장부에 고침
     [5] 밤에는 안 보냄 · 설정 · 약속 · 장부를 못 읽으면 안 보냄 (1번)
     [6] 설계사 설정 줄은 kv.alim 한 칸만 읽음 (같은 줄의 고객 실명표를 통째로 안 읽음)
     [7] 예약은 하루 한 번 저녁 6시 · 상태 함수는 보내지 않음 · 화면은 열릴 때 한 번만 물음
*/
const fs = require('fs');
const A = require('./alim-core.js');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };

const ME = '11111111-1111-1111-1111-111111111111', YOU = '22222222-2222-2222-2222-222222222222', OFF = '33333333-3333-3333-3333-333333333333';
const dbid = n => '00000000-0000-0000-0000-' + String(n).padStart(12, '0');
/* 지금 = 한국 2026-12-14 (월) 18:00 → 내일 = 12-15 (화) */
const NOW = Date.parse('2026-12-14T09:00:00Z');
const at = (d, hm) => new Date(Date.parse('2026-12-' + d + 'T' + hm + ':00+09:00')).toISOString();
const CFG = { pfId: 'KA01PF0000000000000000000000AA', dailyCap: 300, sendHourKst: 18,
  templates: { eve: { templateId: 'KA01TP0000000000000000000000BB', body: JSON.parse(fs.readFileSync('config/alimtalk.json', 'utf8')).templates.eve.body } } };
const ENV = { SOLAPI_API_KEY: 'k', SOLAPI_API_SECRET: 's', SUPABASE_SERVICE_ROLE_KEY: 'x', SUPABASE_URL: 'https://sb.test' };
const ROWS = [
  { id: dbid(1), assigned_to: ME, phone: '010-1234-5678', stage: 'AP', next_appt: at(15, '14:00'), next_appt_place: '강남역 카페' },
  { id: dbid(2), assigned_to: ME, phone: '01099998888', stage: 'PC', next_appt: at(15, '10:30'), next_appt_place: '' },
  { id: dbid(3), assigned_to: ME, phone: '010-5555-6666', stage: '거절', next_appt: at(15, '11:00') },
  { id: dbid(4), assigned_to: ME, phone: '010-7777-8888', stage: 'TA', next_appt: at(15, '16:00') },         /* 설계사가 뺌 */
  { id: dbid(5), assigned_to: ME, phone: '02-555-1234', stage: 'AP', next_appt: at(15, '17:00') },            /* 집 전화 */
  { id: dbid(6), assigned_to: ME, phone: '010-1111-2222', stage: 'AP', next_appt: at(14, '20:00') },          /* 오늘 약속 */
  { id: dbid(7), assigned_to: ME, phone: '010-3333-4444', stage: 'AP', next_appt: at(16, '09:00') },          /* 모레 */
  { id: dbid(8), assigned_to: ME, phone: '010-3333-5555', stage: 'AP', next_appt: at(15, '00:00') },          /* 내일 0시 정각 */
  { id: dbid(9), assigned_to: ME, phone: '010-3333-6666', stage: 'AP', next_appt: at(15, '23:59') },          /* 내일 끝 */
  { id: dbid(10), assigned_to: OFF, phone: '010-4444-5555', stage: 'AP', next_appt: at(15, '13:00') },        /* 안 켠 설계사 */
  { id: dbid(11), assigned_to: YOU, phone: '010-6666-7777', stage: 'CS', next_appt: at(15, '15:00'), next_appt_place: '고객 댁' }
];
const OWNERS = [{ id: ME, name: '홍길동', alim: { on: 1, off: [dbid(4)] } }, { id: YOU, name: '홍길순', alim: { on: true } }, { id: OFF, name: '홍길삼', alim: { on: 0 } }];

console.log('[2] 누구에게');
let P = A.plan({ owners: OWNERS, rows: ROWS, now: NOW });
const go = P.send.map(m => m.db).sort();
is(JSON.stringify(go) === JSON.stringify([dbid(1), dbid(2), dbid(8), dbid(9), dbid(11)].sort()), '켠 두 사람의 내일 약속만 — ' + go.map(x => +x.slice(-3)).join(','));
const why = {}; P.skip.forEach(s => { why[+s.db.slice(-3)] = s.why; });
is(why[3] === '거절' && why[4] === '설계사가 뺌' && why[5] === '휴대폰 번호 아님', '거절 · 뺀 분 · 휴대폰 아닌 번호는 까닭을 달고 뺌 — ' + JSON.stringify(why));
is(!P.send.some(m => m.db === dbid(10)) && why[10] === undefined, '안 켠 설계사의 고객은 셈에도 안 넣음');
is(!P.send.some(m => m.db === dbid(6) || m.db === dbid(7)), '오늘 · 모레 약속은 안 감');
P = A.plan({ owners: OWNERS, rows: ROWS, now: NOW, sent: { [dbid(1) + ':eve:' + at(15, '14:00')]: 1 } });
is(!P.send.some(m => m.db === dbid(1)) && P.skip.some(s => s.db === dbid(1) && s.why === '이미 보냄'), '이미 보낸 약속은 다시 안 감');
P = A.plan({ owners: OWNERS, rows: ROWS, now: NOW, cap: 2 });
is(P.send.length === 2 && P.skip.filter(s => s.why === '하루 상한').length === 3, '하루 상한을 넘으면 거기서 멈춤');
P = A.plan({ owners: OWNERS, rows: ROWS.concat([Object.assign({}, ROWS[0])]), now: NOW });
is(P.send.filter(m => m.db === dbid(1)).length === 1, '같은 줄이 두 번 와도 한 통');
P = A.plan({ owners: [{ id: ME, name: '', alim: { on: 1 } }], rows: ROWS, now: NOW });
is(P.send.length === 0 && P.skip.some(s => s.why === '설계사 이름 없음'), '설계사 이름을 모르면 안 보냄(「담당 설계사 님」 을 만들지 않음)');

console.log('\n[3] 무엇을');
P = A.plan({ owners: OWNERS, rows: ROWS, now: NOW });
const m1 = P.send.find(m => m.db === dbid(1)), m2 = P.send.find(m => m.db === dbid(2));
is(m1.variables['#{일시}'] === '12월 15일 (화) 오후 2시' && m2.variables['#{일시}'] === '12월 15일 (화) 오전 10시 30분', '일시 글 — ' + m1.variables['#{일시}'] + ' · ' + m2.variables['#{일시}']);
is(m1.variables['#{장소}'] === '강남역 카페' && m2.variables['#{장소}'] === '정해지는 대로 다시 알려 드리겠습니다', '장소를 모르면 지어내지 않고 「정해지는 대로」');
const S = A.solapiMsg(m1, CFG);
is(S.kakaoOptions.templateId === CFG.templates.eve.templateId && S.kakaoOptions.pfId === CFG.pfId && !('text' in S), '검수 틀 번호 그대로 — 글을 서버에서 지어 붙이지 않음');
is(S.kakaoOptions.disableSms === true && !('from' in S), '알림톡이 실패해도 문자로 바꿔 안 보냄');
const tplVars = (CFG.templates.eve.body.match(/#\{[^}]+\}/g) || []).sort();
is(JSON.stringify(Object.keys(m1.variables).sort()) === JSON.stringify(tplVars), '채우는 칸 = 틀의 칸 그대로 — ' + tplVars.join(' '));
is(/고객님/.test(CFG.templates.eve.body) && !/#\{고객|#\{이름/.test(CFG.templates.eve.body) && !JSON.stringify(P.send).match(/홍길동님|customer_name/), '고객 이름은 안 실음(「고객님」)');
is(!/비과세|보장|수익|가입|할인|이벤트|\(광고\)/.test(CFG.templates.eve.body), '틀은 정보성 — 상품 · 광고 말 없음');

console.log('\n[1] 갖춰지지 않으면');
let rd = A.readiness(CFG, ENV, true);
is(rd.ok && rd.miss.length === 0, '다 갖추면 준비됨');
const cases = [
  ['채널 번호', Object.assign({}, CFG, { pfId: '' }), ENV, true, /채널 번호/],
  ['틀 번호', Object.assign({}, CFG, { templates: { eve: Object.assign({}, CFG.templates.eve, { templateId: '' }) } }), ENV, true, /틀 번호/],
  ['솔라피 열쇠', CFG, Object.assign({}, ENV, { SOLAPI_API_SECRET: '' }), true, /솔라피 열쇠/],
  ['장부 표', CFG, ENV, false, /장부 표/]
];
cases.forEach(c => { const r = A.readiness(c[1], c[2], c[3]); is(!r.ok && r.miss.length === 1 && c[4].test(r.miss[0]), c[0] + ' — 없으면 안 됨 · 「' + (r.miss[0] || '') + '」'); });
const real = JSON.parse(fs.readFileSync('config/alimtalk.json', 'utf8'));
rd = A.readiness(real, ENV, true);
is(!rd.ok, '지금 저장소의 config/alimtalk.json 은 채널 · 틀 번호가 비어 있어 안 켜짐 — 모자란 것 ' + rd.miss.length + '가지');

/* ── 가짜 서버 — 장부(Supabase REST) · 솔라피 ── */
function fake(o) {
  o = o || {};
  const log = [], book = (o.book || []).slice(), solapi = [];
  const f = async (url, opt) => {
    opt = opt || {}; const u = decodeURIComponent(String(url)), meth = opt.method || 'GET';
    log.push(meth + ' ' + u);
    const R = (ok, j, st) => ({ ok: ok, status: st || (ok ? 200 : 500), text: async () => JSON.stringify(j) });
    if (/api\.solapi\.com/.test(u)) { const b = JSON.parse(opt.body); solapi.push(b); return o.solapiFail ? R(false, { errorCode: 'x' }, 400) : R(true, { groupInfo: { count: { registeredSuccess: b.messages.length } } }); }
    if (/alimtalk_sends\?select=id&limit=1/.test(u)) return o.noTable ? R(false, {}, 404) : R(true, []);
    if (/user_prefs\?/.test(u)) return o.prefsFail ? R(false, {}) : R(true, (o.owners || OWNERS).filter(w => w.alim && (w.alim.on === 1 || w.alim.on === true)).map(w => ({ owner_id: w.id, alim: w.alim })));
    if (/profiles\?/.test(u)) return R(true, (o.owners || OWNERS).map(w => ({ id: w.id, name: w.name })));
    if (/\/dbs\?/.test(u)) {
      if (o.dbsFail) return R(false, {});
      const g = /next_appt=gte\.([^&]+)&next_appt=lt\.([^&]+)/.exec(u), ow = /assigned_to=in\.\(([^)]*)\)/.exec(u);
      return R(true, ROWS.filter(r => r.next_appt >= g[1] && r.next_appt < g[2] && ow[1].split(',').indexOf(r.assigned_to) >= 0));
    }
    if (/alimtalk_sends\?select=db_id/.test(u)) return o.sendsFail ? R(false, {}) : R(true, book.map(x => ({ db_id: x.db_id, kind: x.kind, appt_at: x.appt_at })));
    if (/alimtalk_sends\?on_conflict/.test(u) && meth === 'POST') {
      const rows = JSON.parse(opt.body), back = [];
      rows.forEach(r => { if (!book.some(x => x.db_id === r.db_id && x.kind === r.kind && x.appt_at === r.appt_at)) { const x = Object.assign({ id: 'b' + (book.length + 1) }, r); book.push(x); back.push(x); } });
      if (o.raceAfterRead) o.raceAfterRead = 0;
      return R(true, back);
    }
    if (/alimtalk_sends\?id=in/.test(u) && meth === 'PATCH') { const st = JSON.parse(opt.body).status; const ids = /id=in\.\(([^)]*)\)/.exec(u)[1].split(','); book.forEach(x => { if (ids.indexOf(x.id) >= 0) x.status = st; }); return R(true, []); }
    return R(false, { u: u }, 404);
  };
  return { f, log, book, solapi };
}

(async () => {
  console.log('\n[4] 두 번 안 감 · 장부');
  let F = fake(), r = await A.run({ env: ENV, cfg: CFG, fetch: F.f, now: NOW });
  is(r.ok && r.sent === 5 && F.solapi.length === 1 && F.solapi[0].messages.length === 5, '한 판에 솔라피를 한 번 불러 다섯 통 — sent ' + r.sent);
  is(F.book.length === 5 && F.book.every(x => x.status === 'sent'), '장부에 다섯 줄 · 결과 sent 로 고침');
  const ci = F.log.findIndex(l => /on_conflict/.test(l)), si = F.log.findIndex(l => /solapi/.test(l));
  is(ci >= 0 && si > ci, '장부에 먼저 찜하고 그다음 보냄');
  const book = F.book.slice(); F = fake({ book: book });
  r = await A.run({ env: ENV, cfg: CFG, fetch: F.f, now: NOW + 60000 });
  is(r.sent === 0 && F.solapi.length === 0, '같은 날 다시 돌아도 한 통도 안 감(이미 보냄)');
  /* 읽을 때는 없었는데 찜할 때 이미 있는(다른 판이 먼저 찜한) 줄은 안 보냄 */
  F = fake(); const f0 = F.f; let first = true;
  const raced = async (u, o) => { if (first && /alimtalk_sends\?on_conflict/.test(decodeURIComponent(u))) { first = false; F.book.push({ id: 'z', db_id: dbid(1), kind: 'eve', appt_at: at(15, '14:00'), status: 'sent' }); } return f0(u, o); };
  r = await A.run({ env: ENV, cfg: CFG, fetch: raced, now: NOW });
  is(F.solapi.length === 1 && !F.solapi[0].messages.some(m => m.to === '01012345678'), '찜이 안 된 줄(다른 판이 먼저 적음)은 안 보냄 — ' + F.solapi[0].messages.length + '통');
  F = fake({ solapiFail: 1 }); r = await A.run({ env: ENV, cfg: CFG, fetch: F.f, now: NOW });
  is(!r.ok && r.sent === 0 && F.book.every(x => x.status === 'fail') && /거절/.test(r.reason), '솔라피가 거절하면 보냈다고 안 함 · 장부에 fail');

  console.log('\n[1] 갖춰지지 않으면 — 실제 한 판');
  for (const c of [['틀 번호 없음', Object.assign({}, CFG, { templates: { eve: Object.assign({}, CFG.templates.eve, { templateId: '' }) } }), {}],
                   ['장부 표 없음', CFG, { noTable: 1 }]]) {
    F = fake(c[2]); r = await A.run({ env: ENV, cfg: c[1], fetch: F.f, now: NOW });
    is(F.solapi.length === 0 && r.sent === 0 && /아직 안 켜졌습니다/.test(r.reason) && F.log.every(l => !/^POST .*alimtalk_sends/.test(l)), c[0] + ' — 한 통도 안 감 · 장부에도 안 적음 · 「' + r.reason.slice(0, 40) + '…」');
  }

  console.log('\n[5] 밤 · 못 읽으면');
  F = fake(); r = await A.run({ env: ENV, cfg: CFG, fetch: F.f, now: Date.parse('2026-12-14T13:00:00Z') });
  is(F.solapi.length === 0 && /밤/.test(r.reason), '밤 10시에는 안 보냄');
  F = fake(); r = await A.run({ env: ENV, cfg: CFG, fetch: F.f, now: Date.parse('2026-12-14T22:30:00Z') });
  is(F.solapi.length === 0 && /밤/.test(r.reason), '새벽 7시 반에도 안 보냄');
  for (const c of [['설정', { prefsFail: 1 }], ['약속', { dbsFail: 1 }], ['장부', { sendsFail: 1 }]]) {
    F = fake(c[1]); r = await A.run({ env: ENV, cfg: CFG, fetch: F.f, now: NOW });
    is(F.solapi.length === 0 && !r.ok && /안 보냅니다/.test(r.reason), c[0] + ' — 못 읽으면 한 통도 안 보냄');
  }
  F = fake({ owners: [{ id: ME, name: '홍길동', alim: { on: 0 } }] }); r = await A.run({ env: ENV, cfg: CFG, fetch: F.f, now: NOW });
  is(r.ok && F.solapi.length === 0 && !F.log.some(l => /\/dbs\?/.test(l)), '켠 사람이 없으면 약속도 안 읽음');

  console.log('\n[6] 설정 줄은 kv.alim 한 칸만');
  F = fake(); await A.run({ env: ENV, cfg: CFG, fetch: F.f, now: NOW });
  const pl = F.log.filter(l => /user_prefs/.test(l));
  is(pl.length === 1 && /select=owner_id,alim:kv->alim/.test(pl[0]) && !/select=[^&]*\bkv\b(?!->)/.test(pl[0]), '예약 함수 — ' + pl[0].replace(/^GET https:\/\/sb\.test\/rest\/v1\//, ''));
  const SRC = fs.readFileSync('netlify/functions/alimtalk.js', 'utf8');
  is(/user_prefs\?select=alim:kv->alim/.test(SRC) && !/select=kv\b|select=\*/.test(SRC), '상태 함수도 kv.alim 한 칸만');

  console.log('\n[7] 예약 · 상태 함수 · 화면');
  const TOML = fs.readFileSync('netlify.toml', 'utf8');
  const sch = /\[functions\."alimtalk-cron"\]\s*\n\s*schedule\s*=\s*"([^"]+)"/.exec(TOML);
  is(sch && sch[1] === '0 9 * * *' && CFG.sendHourKst === 18, '예약은 하루 한 번 UTC 09:00 = 한국 저녁 6시');
  is(!/\[functions\."alimtalk"\]/.test(TOML), '상태 함수(alimtalk)에는 예약을 안 걺 — 예약 함수는 HTTP 로 못 부름(403)');
  is(!/solapi|A\.run\(|kakaoOptions/.test(SRC) && /POST만/.test(SRC) && /로그인이 필요/.test(SRC), '상태 함수는 보내지 않음 · 로그인한 사람만 · 본인 것만');
  is(!/phone|customer_name/.test(SRC.replace(/select=id,assigned_to,phone,stage/, '')), '상태 함수는 고객 이름 · 번호를 돌려주지 않음');
  const HV = fs.readFileSync('app/home-v2.js', 'utf8');
  const calls = HV.match(/\/\.netlify\/functions\/alimtalk['"]/g) || [];
  is(calls.length === 1 && /ALIM\.asked/.test(HV), '600클럽 화면은 상태를 <b>한 번만</b> 물음(되풀이 없음 · 7번) — 부르는 자리 ' + calls.length);
  const MIG = fs.readFileSync('migration_91_alimtalk.sql', 'utf8');
  is(/unique index[^;]*alimtalk_sends\(db_id, kind, appt_at\)/.test(MIG) && /enable row level security/.test(MIG) && /grant select on public\.alimtalk_sends to authenticated/.test(MIG) && !/grant (insert|update|delete|all)[^;]*to authenticated/.test(MIG) && !/--/.test(MIG) && !/phone|customer_name/.test(MIG.replace(/\/\*[\s\S]*?\*\//g, '')),
    '장부 표 — 같은 약속 한 줄(unique) · 본인만 읽음 · 쓰기는 서버만 · 고객 이름 · 번호 칸 없음 · -- 주석 없음');

  console.log(bad ? '\n✗ ' + bad + '개 어긋남' : '\n📣 알림톡 점검 통과');
  process.exit(bad ? 1 : 0);
})();
