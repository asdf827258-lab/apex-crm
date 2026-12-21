/* 💰 구독 장부가 <b>실제로 들어온 돈</b>을 말하나 · 🔔 실패를 알리나 (판 X632 · X633 · fast)
   사장님 말씀 2026-11-29 「둘 다 만들어줘 구독 장부부터」

   ⚠ 왜 — payments 에 결제마다 한 줄이 쌓이는데 읽는 자리가 「사람마다 최근 한 건」
     뿐이었고, 📊 의 「월 예상 매출」 은 <b>지금 돌고 있는 구독 금액의 합(예상)</b>
     이라 실제로 들어온 돈이 아니었습니다. 그리고 결제가 실패해도 <b>아무도 몰랐습니다.</b>

   ★ 이 자는 <b>실제로 돌립니다</b> — 장부 셈은 vm 에 올려 가짜 줄을 먹이고,
     알림은 push-core 를 그대로 불러 가짜 서버·가짜 폰으로 보냅니다.
   ⚠ 바깥으로 한 발도 안 나갑니다 (8번 · 사장님 진짜 서버 0번).
   ⛔ 진짜 결제는 한 번도 안 납니다.                                              */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const IX = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
const TB = fs.readFileSync(path.join(ROOT, 'netlify/functions/toss-billing.js'), 'utf8');
const PC = fs.readFileSync(path.join(ROOT, 'scripts/push-core.js'), 'utf8');
let bad = 0, n = 0;
const is = (ok, m) => { n++; if (ok) console.log('  ✓   ' + m); else { bad++; console.log('  ✗   ' + m); } };
const head = (t) => console.log('\n' + t);

/* ── [1] 묻는 곳이 하나인가 (5번) ───────────────────────────────── */
head('[1] ★★ <b>베낀 자리를 안 늘렸나</b> (5번)');
is(/function osCsvDown\(/.test(IX), '  CSV 내려주는 틀이 <b>하나</b> 있다');
is((IX.match(/URL\.createObjectURL\(new Blob\(\[[^\]]*csv/g) || []).length === 1,
  '  ★★ CSV 를 Blob 으로 내려주는 자리가 <b>한 곳</b>뿐이다 (전에는 두 곳에 베껴져 있었습니다)');
is((IX.match(/osCsvDown\(/g) || []).length >= 3, '  <b>세 곳 이상</b>이 그 자를 부른다 (채용 둘 + 장부)');
is(/function osKstYm\(/.test(IX), '  한국 달(YYYY-MM)을 셈하는 곳이 <b>하나</b> 있다');
is(/function osLdgMonths\(/.test(IX), '  달별 합계를 셈하는 곳이 <b>하나</b> 있다');
is(/const BILL_DAYS = \[/.test(PC), '  「만료 며칠 전에 알리나」 를 아는 곳이 <b>하나</b> 있다');

/* ── [2] 예상과 실제를 가르나 (1번) ─────────────────────────────── */
head('[2] ★★ <b>예상 매출과 실제 들어온 돈</b>을 가르나 (1번)');
is(!/월 예상 매출</.test(IX), '  옛 이름(「월 예상 매출」)이 <b>안 남았다</b>');
is(/월 예상\(구독 합계\)</.test(IX), '  <b>「월 예상(구독 합계)」</b> 로 또렷이 적는다');
is(/실제로 들어온 돈/.test(IX), '  장부는 <b>「실제로 들어온 돈」</b> 이라 적는다');

/* ── [3] 장부 셈을 실제로 돌려 본다 ────────────────────────────── */
head('[3] ★★ <b>실제로 돌려</b> — 달별 합계 · 성공만 세나');
const pick = (name) => {
  const i = IX.indexOf('function ' + name + '(');
  if (i < 0) return '';
  let d = 0, j = IX.indexOf('{', i);
  for (let k = j; k < IX.length; k++) {
    if (IX[k] === '{') d++;
    else if (IX[k] === '}') { d--; if (!d) return IX.slice(i, k + 1); }
  }
  return '';
};
const src = pick('osKstYm') + '\n' + pick('osLdgMonths');
is(!!pick('osKstYm') && !!pick('osLdgMonths'), '  두 자를 글에서 떼어 냈다');
const ctx = { Date, Object, Math, isNaN, String, Number, Array };
vm.createContext(ctx);
vm.runInContext(src + ';globalThis.__ym=osKstYm;globalThis.__mo=osLdgMonths;', ctx);

/* 한국 달 — UTC 로 세면 틀리는 자리를 먹여 본다 */
is(ctx.__ym('2026-11-30T16:00:00Z') === '2026-12',
  '  ★★ 한국 12월 1일 새벽(UTC 11/30 16시)을 <b>2026-12</b> 로 센다 — UTC 로 세면 11월이 됩니다');
is(ctx.__ym('2026-12-01T00:00:00+09:00') === '2026-12', '  한국 시각 그대로 줘도 맞다');
is(ctx.__ym('') === '' && ctx.__ym('아무것도아님') === '', '  못 읽으면 <b>빈 칸</b>이다 — 지어내지 않습니다 (1번)');

const rows = [
  { paid_at: '2026-11-10T01:00:00Z', amount: 49900, status: 'paid' },
  { paid_at: '2026-11-20T01:00:00Z', amount: 26500, status: 'paid' },
  { paid_at: '2026-11-25T01:00:00Z', amount: 49900, status: 'failed' },
  { paid_at: '2026-10-10T01:00:00Z', amount: 119000, status: 'paid' },
  { paid_at: '2026-11-30T16:00:00Z', amount: 10000, status: 'paid' }
];
const ms = ctx.__mo(rows);
const g = (k) => ms.filter(x => x.ym === k)[0] || null;
is(ms.length === 3, '  달이 <b>셋</b>으로 갈렸다 (' + ms.map(x => x.ym).join(' · ') + ')');
is(g('2026-11') && g('2026-11').won === 76400,
  '  ★★ 11월은 <b>76,400원</b> — 실패한 49,900원을 <b>안 넣는다</b> (' + (g('2026-11') ? g('2026-11').won : '?') + ')');
is(g('2026-11') && g('2026-11').n === 2 && g('2026-11').bad === 1, '  성공 2건 · 실패 1건으로 따로 센다');
is(g('2026-12') && g('2026-12').won === 10000, '  ★ 한국 12월 결제가 <b>12월</b>에 들어갔다');
is(ms[0].ym === '2026-12', '  <b>최근 달이 먼저</b> 온다');
is(ctx.__mo([]).length === 0, '  줄이 없으면 달도 없다 (0 을 지어내지 않습니다)');

/* ── [4] 「아직 안 봤다」 와 「0원」 을 가르나 ─────────────────── */
head('[4] ★ <b>모름과 0 을 가르나</b> (1번) · 서버를 아껴 쓰나 (7번)');
is(/var OS_LDG = null;/.test(IX), '  안 불렀으면 <b>null</b> 이다');
is(/아직 불러오지 않았습니다/.test(IX), '  그러면 <b>「아직 안 불렀다」</b> 라 한다');
is(/결제된 것이 <b>아직 없습니다/.test(IX), '  진짜 0건이면 <b>「아직 없습니다」</b> 라 한다 (다른 말이다)');
is(/onclick="osLdgLoad\(\)"/.test(IX), '  <b>누를 때만</b> 읽는다');
is(!/setInterval[^)]*osLdg/.test(IX), '  되풀이해서 부르지 않는다');
is(/osLdgCardHtml\(\)\+/.test(IX), '  설정 결제·구독에서 <b>부른다</b> (베끼지 않고 한 줄)');
is(/osIsOwner/.test(pick('osLdgCardHtml')), '  <b>대표만</b> 본다 (3번)');

/* ── [5] 엑셀에 고객 자료가 안 들어가나 (3번) ──────────────────── */
head('[5] ★★ <b>엑셀에 고객 자료가 안 들어가나</b> (3번)');
const csv = pick('osLdgCsv');
is(!!csv, '  내려주는 자를 찾았다');
is(/osCsvDown\(/.test(csv), '  내려주는 틀을 <b>부른다</b> (또 베끼지 않는다)');
/* ★ 엑셀이 한글을 안 깨뜨리게 하는 표식(BOM) — <b>틀 안에</b> 있어야 합니다.
     빼면 엑셀에서 첫 칸 이름이 깨집니다. 되돌림 시험이 안 울어 알았습니다 (8번). */
/* ⚠ 처음에 파일 전체에서 찾았더니 <b>TSV 내려주는 딴 줄</b>(Blob(['BOM'+data])에
     걸려 통과했습니다. <b>보는 데를 그 자 안으로</b> 좁힙니다 (8번). */
is(pick('osCsvDown').indexOf(String.fromCharCode(0xFEFF)) >= 0,
  '  ★ CSV 틀이 <b>BOM 을 붙인다</b> — 엑셀에서 한글이 안 깨집니다');
is(!/clients|dbs|phone|rrn|주민|전화/.test(csv), '  ★★ 고객 표·전화·주민번호를 <b>한 자도 안 담는다</b>');
is(/주문번호/.test(csv) && /실패 까닭/.test(csv), '  세무에 쓸 것은 담는다 (주문번호 · 실패 까닭)');

/* ── [6] 알림 ───────────────────────────────────────────────────── */
head('[6] ★★ <b>실패를 알리나</b> — 새 예약을 안 만들었나');
is(/async function billPush\(/.test(PC), '  알림이 <b>알림 틀 안</b>에 있다 (베끼지 않았다)');
/* ⚠ 처음에 /billPush/ 로만 보았더니 <b>주석의 글자</b>에 걸려, 부르는 줄을 지워도
     안 울었습니다. <b>실제로 부르는 꼴</b>을 봅니다 (8번). */
is(/await +PC\.billPush\(/.test(TB), '  자동결제 크론이 <b>그것을 실제로 부른다</b>');
/* ⚠ 처음에 두 글자 사이의 <b>거리</b>로 재었습니다(400자 안). 가운데 설명이 길어지면
     그 줄이 거짓으로 웁니다 — <b>거리로 재지 않습니다</b>. 성질로 봅니다 (8번). */
is(/events\.push\(\{/.test(TB) && /await +PC\.billPush\(events\)/.test(TB),
  '  모은 일(events)을 <b>그 자에게 넘긴다</b>');
is(!/billing-push|bill-cron/.test(fs.readdirSync(path.join(ROOT, 'netlify/functions')).join(' ')),
  '  ★ <b>새 예약 함수를 안 만들었다</b> (5번 · 7번 — 아는 곳에서 알립니다)');
is(/try \{\s*const PC = require\("\.\.\/\.\.\/scripts\/push-core\.js"\);/.test(TB),
  '  ★★ 알림을 <b>감싸서</b> 부른다 — 터져도 결제는 멀쩡해야 합니다');
is(/push = \{ ok: false, reason:/.test(TB), '  못 보냈으면 그 까닭을 답에 적는다 (1번)');
is(/kind: r\.ended \? "ended" : "fail"/.test(TB), '  실패와 <b>자동 종료</b>를 가려 보낸다');
const bp = (() => { const i = PC.indexOf('async function billPush('); let d = 0, j = PC.indexOf('{', i);
  for (let k = j; k < PC.length; k++) { if (PC[k] === '{') d++; else if (PC[k] === '}') { d--; if (!d) return PC.slice(i, k + 1); } } return ''; })();
is(/BILL_DAYS\.indexOf\(d\) >= 0/.test(bp), '  ★★ <b>D-7 · D-1 에만</b> 보낸다 — 이레 내리 같은 말을 안 보냅니다');
is(/if \(!x\.ok \|\| !Array\.isArray\(x\.json\)\) return \{ ok: false, sent: 0/.test(bp),
  '  ★ 못 읽으면 <b>한 통도 안 보낸다</b> — 지어낸 수를 폰에 안 띄웁니다 (1번)');
is(/BILL_BOSS\.indexOf\(x\.role\) >= 0\) return;/.test(bp), '  대표는 만기 알림에서 뺀다 (늘 열려 있습니다)');
is(/if \(nf \|\| ne \|\| soon\.length\)/.test(bp), '  ★ <b>아무 일도 없으면 대표에게 안 보낸다</b> (7번)');
is(/status === 404 \|\| r\.status === 410/.test(bp), '  죽은 폰 주소는 그 자리에서 지운다 (7번)');
is(!/clients|dbs|customer_name|name_masked/.test(bp), '  ★★ 고객 자료를 <b>한 줄도</b> 안 읽는다 (3번)');
is(/plan_until\) return;/.test(bp), '  기간이 비면 <b>무기한</b>이라 안 보낸다 (1번)');

/* ── [7] 알림을 실제로 돌려 본다 (가짜 서버 · 가짜 폰) ─────────── */
head('[7] ★★ <b>실제로 보내 본다</b> — 바깥 0번');
(async () => {
  const sent = [];
  const P = require(path.join(ROOT, 'scripts/push-core.js'));
  const real = { ready: P.ready, sb: P.sb, sendOne: P.sendOne, drop: P.drop };
  const now = Date.parse('2026-11-29T01:00:00Z');
  const d7 = new Date(now + 7 * 86400000).toISOString();
  const d3 = new Date(now + 3 * 86400000).toISOString();
  /* push-core 안쪽을 바꿀 수는 없으니, 같은 꼴의 가짜를 만들어 billPush 를 그대로 돌립니다 */
  const fake = new (require('module')).Module(path.join(ROOT, 'scripts/push-core.js'));
  let src2 = PC
    .replace(/async function ready\(\)[\s\S]*?\n\}/, 'async function ready(){ return null; }')
    .replace(/async function sb\(path, opts\)[\s\S]*?\n\}/,
      'async function sb(p,o){ return globalThis.__SBFAKE(p,o); }')
    .replace(/async function sendOne\(row, msg\)[\s\S]*?\n\}/,
      'async function sendOne(row,msg){ return globalThis.__SENDFAKE(row,msg); }');
  /* ⚠ 판 X692 — 여기서 예전에 drop 을 가짜로 바꾸려 했는데, 찾는 꼴이 <b>drop(row)</b> 라 진짜 함수
       <b>drop(endpoint)</b> 와 안 맞아 <b>아무것도 안 바꿨습니다</b>. 그리고 410 을 한 번도 안 보내 봐서,
       billPush 가 drop(row) 로 「endpoint=eq.[object Object]」 를 지우던 것을 이 자가 못 봤습니다.
       이제 진짜 drop 을 그대로 두고, 그것이 가짜 장부(sb)에 <b>어느 주소를 지우라고</b> 하는지 받아 적습니다. */
  globalThis.__SBFAKE = async (p) => {
    if (/^profiles/.test(p)) return { ok: true, json: [
      { id: 'boss', name: '홍대표', role: 'owner', active: true, plan_until: null },
      { id: 'u1', name: '홍길동', role: 'advisor', active: true, plan_until: d7 },
      { id: 'u2', name: '홍길순', role: 'advisor', active: true, plan_until: d3 },
      { id: 'u3', name: '홍길중', role: 'advisor', active: true, plan_until: null }
    ], text: '' };
    return { ok: true, json: [
      { owner_id: 'boss', ua: 'A', endpoint: 'e1', p256dh: 'x', auth: 'y', created_at: '1' },
      { owner_id: 'u1', ua: 'B', endpoint: 'e2', p256dh: 'x', auth: 'y', created_at: '1' },
      { owner_id: 'u2', ua: 'C', endpoint: 'e3', p256dh: 'x', auth: 'y', created_at: '1' },
      { owner_id: 'u3', ua: 'D', endpoint: 'e4', p256dh: 'x', auth: 'y', created_at: '1' }
    ], text: '' };
  };
  globalThis.__SENDFAKE = async (row, msg) => { sent.push({ to: row.owner_id, t: msg.title, b: msg.body, tag: msg.tag, go: msg.go, url: msg.url }); return { ok: true, status: 201 }; };
  fake._compile(src2, path.join(ROOT, 'scripts/push-core.js'));
  const F = fake.exports;

  const r = await F.billPush([{ kind: 'fail', member_id: 'u3', fail_count: 2 }], { now: now });
  const to = (id) => sent.filter(x => x.to === id);
  is(r.ok === true, '  돌았습니다 (보낸 통 ' + r.sent + ')');
  is(to('u3').length === 1 && /카드 결제가 안 됐습니다/.test(to('u3')[0].t), '  ★ 실패한 분에게 <b>본인 알림</b>이 간다');
  is(/2번째/.test(to('u3')[0].b || ''), '  <b>몇 번째</b>인지 말한다');
  is(/남은 이용기간까지는/.test(to('u3')[0].b || ''), '  ★ <b>「남은 기간까지는 쓰실 수 있다」</b> 고 말한다 (1번 — 겁주지 않습니다)');
  is(to('u1').length === 1 && /7일 뒤 끝납니다/.test(to('u1')[0].t), '  ★★ <b>D-7 인 분</b>에게 만기 알림이 간다');
  is(to('u2').length === 0, '  ★★ <b>D-3 인 분에게는 안 간다</b> — D-7 · D-1 만 (이레 내리 안 보냅니다)');
  is(to('boss').length === 1, '  대표에게 <b>모아서 한 통</b>');
  is(/결제 실패 1명/.test(to('boss')[0].b || '') && /곧 끝남 1명/.test(to('boss')[0].b || ''),
    '  그 한 통에 <b>무엇이 몇 명</b>인지 적힌다 — ' + (to('boss')[0] || {}).b);
  is(!/홍길동.*전화|010/.test(JSON.stringify(sent)), '  보낸 글에 전화번호가 없다 (3번)');
  /* ★★ 판 X692 — 누르면 열 곳을 <b>go</b> 로 적나. 알람 일꾼(sw.js)은 data.go 만 읽습니다. url 로 적으면 늘 홈이 열립니다 */
  is(to('u3')[0].go === '/app/index.html#pricing' && to('u1')[0].go === '/app/index.html#pricing',
    '  ★★ 본인 알림을 누르면 <b>요금제</b>로 간다 (go = ' + to('u3')[0].go + ')');
  is((to('boss')[0] || {}).go === '/app/index.html#settings', '  ★ 대표 알림을 누르면 <b>설정</b>으로 간다');
  is(sent.every(x => x.url === undefined), '  ★★ 알람 일꾼이 안 읽는 url 칸을 안 쓴다');

  /* 아무 일도 없는 날 — 대표에게 안 보내야 한다.
     ⚠ 여기 처음에 「|| true」 를 붙인 줄을 하나 두었습니다. <b>항상 통과하는 줄</b>은
       안 울리는 알람입니다 (8번). 아래 quiet 가 제대로 재므로 그 줄을 뺐습니다. */
  const quiet = await (async () => {
    sent.length = 0;
    globalThis.__SBFAKE = async (p) => (/^profiles/.test(p)
      ? { ok: true, json: [{ id: 'boss', name: '홍대표', role: 'owner', active: true, plan_until: null },
                            { id: 'u9', name: '홍길동', role: 'advisor', active: true, plan_until: null }], text: '' }
      : { ok: true, json: [{ owner_id: 'boss', ua: 'A', endpoint: 'e1', p256dh: 'x', auth: 'y', created_at: '1' }], text: '' });
    return F.billPush([], { now: now });
  })();
  is(quiet.sent === 0, '  ★★ <b>아무 일도 없는 날은 한 통도 안 보낸다</b> (' + quiet.sent + ') — 7번');

  /* 장부를 못 읽은 날 — 한 통도 안 보내야 한다 */
  globalThis.__SBFAKE = async () => ({ ok: false, json: null, text: 'relation does not exist' });
  sent.length = 0;
  const err = await F.billPush([{ kind: 'fail', member_id: 'u1' }], { now: now });
  is(err.ok === false && sent.length === 0, '  ★★ 못 읽으면 <b>한 통도 안 보낸다</b> — ' + (err.reason || '').slice(0, 40));

  /* ★★ 죽은 주소 — 410 을 받으면 <b>그 주소를</b> 지우라고 하나 (판 X692) */
  const dels = [];
  globalThis.__SBFAKE = async (p, o) => {
    if (o && o.method === 'DELETE') { dels.push(p); return { ok: true, json: [], text: '' }; }
    if (/^profiles/.test(p)) return { ok: true, json: [
      { id: 'boss', name: '홍대표', role: 'owner', active: true, plan_until: null },
      { id: 'u3', name: '홍길중', role: 'advisor', active: true, plan_until: null }], text: '' };
    return { ok: true, json: [
      { owner_id: 'boss', ua: 'A', endpoint: 'https://push.test/live', p256dh: 'x', auth: 'y', created_at: '1' },
      { owner_id: 'u3', ua: 'D', endpoint: 'https://push.test/gone', p256dh: 'x', auth: 'y', created_at: '1' }], text: '' };
  };
  globalThis.__SENDFAKE = async (row) => (/gone$/.test(row.endpoint) ? { ok: false, status: 410 } : { ok: true, status: 201 });
  await F.billPush([{ kind: 'fail', member_id: 'u3', fail_count: 1 }], { now: now });
  is(dels.length === 1 && dels[0].indexOf('endpoint=eq.' + encodeURIComponent('https://push.test/gone')) >= 0,
    '  ★★ 410 을 준 <b>그 주소</b>를 장부에서 지운다 — ' + (dels[0] || '지우라는 말이 없음').slice(0, 70));
  is(!dels.some(d => /object%20Object|object Object/.test(d)), '  ★★ 「[object Object]」 를 지우라고 하지 않는다');
  is(!dels.some(d => /live/.test(d)), '  살아 있는 주소는 안 지운다');

  /* ★★ 한 기기에서 터져도 <b>다음 기기로</b> 가나 (판 X692) */
  sent.length = 0;
  globalThis.__SBFAKE = async (p, o) => {
    if (o && o.method) return { ok: true, json: [], text: '' };
    if (/^profiles/.test(p)) return { ok: true, json: [
      { id: 'boss', name: '홍대표', role: 'owner', active: true, plan_until: null },
      { id: 'u3', name: '홍길중', role: 'advisor', active: true, plan_until: null }], text: '' };
    return { ok: true, json: [
      { owner_id: 'boss', ua: 'A', endpoint: 'https://push.test/boom', p256dh: 'x', auth: 'y', created_at: '1' },
      { owner_id: 'u3', ua: 'D', endpoint: 'https://push.test/ok', p256dh: 'x', auth: 'y', created_at: '1' }], text: '' };
  };
  globalThis.__SENDFAKE = async (row, msg) => {
    if (/boom$/.test(row.endpoint)) throw new Error('bad p256dh');
    sent.push({ to: row.owner_id, t: msg.title }); return { ok: true, status: 201 };
  };
  let boom = null;
  try { boom = await F.billPush([{ kind: 'fail', member_id: 'u3', fail_count: 1 }], { now: now }); } catch (e) { boom = { threw: String(e && e.message) }; }
  is(!!boom && !boom.threw, '  ★★ 한 기기가 터져도 billPush 가 <b>안 터진다</b>' + (boom && boom.threw ? ' — ' + boom.threw : ''));
  is(sent.length === 1 && sent[0].to === 'u3', '  ★★ 터진 기기 다음 기기에는 <b>그대로 간다</b>');
  is(!!boom && boom.failed === 1, '  못 간 수를 센다 (failed ' + (boom && boom.failed) + ') — 1번');

  /* ★★ 알림을 누르면 <b>이미 열린 앱</b>도 그 화면으로 가나 (판 X692) — 알람 일꾼을 가짜 브라우저에서 돌립니다 */
  const SWsrc = fs.readFileSync(path.join(ROOT, 'app/sw.js'), 'utf8');
  const swClick = async (go, clientUrl) => {
    const H = {}, said = [], opened = [];
    let focused = 0;
    const cl = { url: clientUrl, focus: () => { focused++; return Promise.resolve(); }, postMessage: (m) => said.push(m) };
    const self = {
      addEventListener: (k, f) => { H[k] = f; }, skipWaiting: () => {}, location: { origin: 'https://apex.test' },
      registration: { showNotification: () => Promise.resolve() },
      clients: { claim: () => Promise.resolve(), matchAll: () => Promise.resolve(clientUrl ? [cl] : []),
                 openWindow: (u) => { opened.push(u); return Promise.resolve(); } }
    };
    require('vm').runInNewContext(SWsrc, { self: self, Promise: Promise });
    let w = null;
    H.notificationclick({ notification: { close: () => {}, data: { go: go } }, waitUntil: (p) => { w = p; } });
    await w;
    return { said: said, focused: focused, opened: opened };
  };
  const c1 = await swClick('/app/index.html#pricing', 'https://apex.test/app/index.html');
  is(c1.focused === 1 && c1.said.length === 1 && c1.said[0].t === 'go' && c1.said[0].tab === 'pricing',
    '  ★★ 앱이 열려 있으면 앞으로 가져오고 「pricing 으로」 라고 말한다 — ' + JSON.stringify(c1.said));
  const c2 = await swClick('/app/index.html', 'https://apex.test/app/index.html');
  is(c2.focused === 1 && c2.said.length === 0, '  ★ 화면을 안 가리킨 알람(아침 알람 등)은 <b>보던 화면 그대로</b>');
  const c3 = await swClick('/app/index.html#pricing', '');
  is(c3.opened[0] === '/app/index.html#pricing', '  앱이 닫혀 있으면 그 주소로 새로 연다(bootTab 이 #pricing 을 읽습니다)');
  const IX = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
  is(/function almGoListen\(\)[\s\S]{0,400}serviceWorker\.addEventListener\('message'[\s\S]{0,200}m\.t!=='go'[\s\S]{0,120}\/\^\[a-z_\]\{2,32\}\$\/i\.test\(t\)[\s\S]{0,80}go\(t\)/.test(IX),
    '  ★ 앱이 그 말을 받아 <b>그 화면으로 간다</b> — 화면 이름은 bootTab 과 같은 꼴만 받는다');

  Object.assign(P, real);
  console.log('\n' + '─'.repeat(30));
  if (bad) { console.log('✗ 장부·알림 점검 — ' + bad + '가지가 어긋났습니다 (' + n + '가지 중).'); process.exit(1); }
  console.log('✓ ' + n + '가지 통과 — 실제로 들어온 돈을 달별로 말하고, 실패를 그날 알립니다.');
})().catch(e => { console.log('✗ 터졌습니다 — ' + (e && e.stack || e)); process.exit(1); });
