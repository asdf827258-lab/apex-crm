/* ⏳ 구독이 <b>정말로 끝나나</b> · 끝나는 것이 <b>보이나</b> (판 X614 · fast)
   사장님 말씀 2026-11-29 「결제 구독해서, 그 기간이 지나면, 자동으로 종료되고
   관리되도록 만들고 나서 토스페이먼츠 기능을 넣어야 할거 같은데」

   ⚠ 재어 보니 자동결제가 실패하면 status 만 past_due 로 바뀌고 next_billing_at 은
     <b>그대로</b>였습니다. 고르는 조건이 status in (active,past_due) and
     next_billing_at <= now 라서 <b>카드가 죽은 고객을 매일 밤 영원히</b> 다시 긁고,
     그 구독은 <b>영원히 past_due</b> 로 남았습니다 — 자동으로 종료되지 않았습니다.
     실패 횟수를 세는 칸도 0곳이었습니다.

   ★ 이 자는 <b>chargeOne 을 실제로 돌려</b> 봅니다 — 토스와 Supabase 를 가짜로
     끼우고, 실패를 세 번 먹여 세 번째에 <b>정말 끝나는지</b> 봅니다.
   ⚠ 바깥으로 한 발도 안 나갑니다 — fetch 를 갈아 끼웁니다 (사장님 진짜 서버 0번).
   ⛔ 진짜 결제는 한 번도 안 납니다.                                              */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const SRC = fs.readFileSync(path.join(ROOT, 'netlify/functions/toss-billing.js'), 'utf8');
const IX = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
const MIG = (() => { try { return fs.readFileSync(path.join(ROOT, 'migration_88_sub_fail.sql'), 'utf8'); } catch (e) { return ''; } })();
let bad = 0, n = 0;
const is = (ok, m) => { n++; if (ok) console.log('  ✓   ' + m); else { bad++; console.log('  ✗   ' + m); } };
const head = (t) => console.log('\n' + t);

/* ── [1] 칸이 있나 ──────────────────────────────────────────────── */
head('[1] ★ <b>실패를 셀 칸</b>이 있나 (migration_88)');
is(!!MIG, '  migration_88_sub_fail.sql 이 있다');
is(/add column if not exists fail_count/.test(MIG), '  <code>fail_count</code> 를 더한다 (<b>if not exists</b> — 두 번 돌려도 안전)');
is(/add column if not exists ended_at/.test(MIG), '  <code>ended_at</code> 을 더한다 (사람이 해지한 것과 가른다)');
is(!/^\s*--/m.test(MIG), '  SQL 에 <code>--</code> 주석이 없다 (9번)');
is(!/drop column/.test(MIG.split('되돌리기')[0] || MIG), '  <b>있던 칸을 안 지운다</b> (6번 — 되돌리는 법은 주석에만)');
is(/plan_until/.test(MIG) && /안 건드립니다/.test(MIG), '  <b>이용기간은 안 건드린다</b>고 제 입으로 적었다 (이미 낸 몫)');

/* ── [2] 몇 번까지인가 — 한 곳만 안다 ──────────────────────────── */
head('[2] ★★ <b>「몇 번까지 다시 긁나」 를 아는 곳이 하나</b>인가 (5번)');
is(/const FAIL_MAX = \d+;/.test(SRC), '  <code>FAIL_MAX</code> 가 하나 있다');
is((SRC.match(/FAIL_MAX/g) || []).length >= 3, '  그 값을 <b>여러 곳이 부른다</b> — 숫자를 또 적지 않는다');
is(!/>= *3\b/.test(SRC.replace(/FAIL_MAX/g, 'X')), '  <b>3 을 손으로 또 적은 자리가 없다</b>');
/* ⚠ 처음에 이 줄이 없어 「FAIL_MAX 를 두 벌로 두기」 되돌림이 <b>안 울었습니다</b>.
     글자만 보지 말고 <b>몇 벌인가</b>를 세야 합니다 (5번 · 8번). */
is((SRC.match(/const +FAIL_MAX\w* *=/g) || []).length === 1,
  '  ★ 그 값을 선언한 자리가 <b>딱 하나</b>다 (' + (SRC.match(/const +FAIL_MAX\w* *=/g) || []).length + '벌) — 두 벌이면 한쪽만 늙습니다');

/* ── [3] chargeOne 을 실제로 돌려 본다 ─────────────────────────── */
head('[3] ★★ <b>실제로 돌려</b> — 실패 세 번에 끝나나 (가짜 토스 · 가짜 서버)');

function run(sub, tossFails) {
  /* 서버 함수를 통째로 vm 에 올리고 바깥은 전부 가짜로 끼웁니다 */
  const patched = {};
  const calls = [];
  const fakeFetch = async (url, opt) => {
    calls.push({ url: '' + url, method: (opt && opt.method) || 'GET', body: (opt && opt.body) || null });
    if (/api\.tosspayments\.com/.test('' + url)) {
      if (tossFails) return { ok: false, status: 400, json: async () => ({ message: '카드 한도 초과' }), text: async () => '{}' };
      return { ok: true, status: 200, json: async () => ({ paymentKey: 'pk_x', orderId: 'o', totalAmount: sub.amount }), text: async () => '{}' };
    }
    /* Supabase REST — 어떤 PATCH 가 날아갔는지만 적어 둔다 */
    const m = ('' + url).match(/\/rest\/v1\/([a-z_]+)/);
    if (m && opt && opt.method === 'PATCH') {
      patched[m[1]] = patched[m[1]] || [];
      try { patched[m[1]].push(JSON.parse(opt.body)); } catch (e) { patched[m[1]].push({}); }
    }
    return { ok: true, status: 200, json: async () => [], text: async () => '[]' };
  };
  const ctx = {
    process: { env: { TOSS_SECRET_KEY: 'test_sk_FAKE', SUPABASE_SERVICE_ROLE_KEY: 'fake', SUPABASE_URL: 'https://x.supabase.co' } },
    fetch: fakeFetch, console: { log() {}, error() {} },
    Buffer, URLSearchParams, TextEncoder, TextDecoder,
    module: { exports: {} }, exports: {},
    /* ★ 기간 셈은 <b>진짜 _period.js</b> 를 물려 줍니다 — 흉내 내면 그 셈을 안 재는 꼴입니다 */
    require: (m) => (/_period/.test('' + m) ? require(path.join(ROOT, 'netlify/functions/_period.js')) : {}),
    setTimeout, clearTimeout, Date, Math, JSON, Object, Array, String, Number, Promise, encodeURIComponent, isNaN,
  };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  /* chargeOne 을 꺼내 쓸 수 있게 한 줄 붙입니다 — 원본은 안 고칩니다 */
  vm.runInContext(SRC + '\n;globalThis.__chargeOne = chargeOne;', ctx, { filename: 'toss-billing.js' });
  return ctx.__chargeOne(sub, {}).then(r => ({ r, patched, calls }));
}

const base = { id: 's1', member_id: 'u1', plan: 'pro', cycle: 'month', amount: 49900, billing_key: 'bk', customer_key: 'ck', status: 'active', started_at: '2026-01-10T00:00:00Z', fail_count: 0, ended_at: null };

(async () => {
  /* ① 성공하면 — 기간을 밀고 실패 횟수를 0 으로 */
  const okRun = await run({ ...base, fail_count: 2 }, false);
  const subU = (okRun.patched.subscriptions || [])[0] || {};
  const pfU = (okRun.patched.profiles || [])[0] || {};
  is(okRun.r.ok === true, '  결제가 되면 ok 다');
  is(subU.status === 'active', '  구독을 <b>active</b> 로 둔다');
  is(!!subU.next_billing_at, '  <b>다음 결제일</b>을 밀어 둔다');
  is(subU.fail_count === 0, '  ★★ 성공하면 <b>실패 횟수를 0 으로 되돌린다</b> (' + subU.fail_count + ') — 안 되돌리면 몇 달 뒤 한 번 실패에 끝나 버립니다');
  is(!!pfU.plan_until, '  <b>이용기간(plan_until)</b>도 같이 밀어 준다 — 안 밀면 돈은 긁히고 화면은 닫힙니다');
  is(pfU.plan === 'pro', '  등급도 그 플랜으로 둔다');

  /* ② 한 번 실패 — 하루 뒤로 미루고 횟수 1 */
  const f1 = await run({ ...base, fail_count: 0 }, true);
  const s1 = (f1.patched.subscriptions || [])[0] || {};
  is(f1.r.ok === false, '  결제가 안 되면 ok 가 아니다');
  is(s1.status === 'past_due', '  첫 실패는 <b>past_due</b> — 그날 바로 끊지 않는다');
  is(s1.fail_count === 1, '  횟수를 <b>1</b> 로 센다 (' + s1.fail_count + ')');
  is(!!s1.next_billing_at, '  ★★ <b>다음 시도를 미룬다</b> — 안 미루면 매일 밤 영원히 긁습니다');
  if (s1.next_billing_at) {
    const h = (new Date(s1.next_billing_at).getTime() - Date.now()) / 3600000;
    is(h > 20 && h < 28, '  미루는 폭이 <b>하루쯤</b>이다 (' + Math.round(h) + '시간) — 지어낸 날이 아니다');
  }
  is(!(f1.patched.profiles || []).length, '  ★★ 실패했다고 <b>이용기간을 깎지 않는다</b> — 이미 낸 몫은 끝까지 씁니다');

  /* ③ 세 번째 실패 — 정말 끝난다 */
  const f3 = await run({ ...base, fail_count: 2 }, true);
  const s3 = (f3.patched.subscriptions || [])[0] || {};
  is(s3.status === 'canceled', '  ★★ <b>세 번째 실패에 끝낸다</b> — status=' + s3.status);
  is(s3.fail_count === 3, '  횟수가 3 이다 (' + s3.fail_count + ')');
  is(!!s3.ended_at, '  <b>끝낸 시각</b>을 적는다 — 사람이 해지한 것과 가른다');
  is(/자동 종료/.test('' + (s3.last_error || '')), '  까닭을 <b>우리 말로</b> 남긴다 — ' + (s3.last_error || ''));
  is(!(f3.patched.profiles || []).length, '  끝낼 때도 <b>이용기간은 안 깎는다</b>');

  /* ④ 칸이 아직 없을 때도 돌아야 한다 (migration 전) */
  const noc = await run({ id: 's1', member_id: 'u1', plan: 'pro', cycle: 'month', amount: 49900, billing_key: 'bk', customer_key: 'ck', status: 'active', started_at: '2026-01-10T00:00:00Z' }, true);
  const sn = (noc.patched.subscriptions || [])[0] || {};
  is(sn.status === 'past_due', '  ★ <b>fail_count 칸이 없어도</b> status 는 바뀐다 (migration 전에도 안 터진다 · 1번)');
  is(!('fail_count' in sn), '  없는 칸을 <b>안 보낸다</b> — 보내면 PATCH 가 통째로 실패합니다');

  /* ⑤ 끝난 구독은 다시 안 긁는다 */
  head('[4] ★ 끝난 구독을 <b>다시 안 긁나</b>');
  is(/status=in\.\(active,past_due\)/.test(SRC), '  고르는 조건이 <b>active · past_due</b> 뿐이다 (canceled 는 안 고른다)');

  /* ⑥ 앱 — 「며칠 남았나」 를 아는 곳이 하나인가 · 두 화면이 그것을 부르나 */
  head('[5] ★★ <b>끝나는 것이 보이나</b> — 묻는 곳이 하나인가 (5번)');
  is(/function osPlanLeftDays\(/.test(IX) && /function osPlanLeftTxt\(/.test(IX), '  「며칠 남았나」 를 아는 곳이 하나 있다');
  is(/if\(!u\)return null;/.test(IX.replace(/\s+/g, m => m.indexOf('\n') >= 0 ? '\n' : ' ').replace(/ /g, '')) || /if\(!u\)return null/.test(IX),
    '  ★ plan_until 이 비면 <b>null(모름)</b> 이다 — <b>0(오늘 끝남)이 아니다</b> (1번)');
  is(/기간 없음/.test(IX), '  무기한은 <b>「기간 없음」</b> 이라 적는다');
  is((IX.match(/osPlanLeftTxt\(/g) || []).length >= 3, '  <b>두 화면이 그 자를 부른다</b> — 각자 셈하지 않는다 (' + (IX.match(/osPlanLeftTxt\(/g) || []).length + '곳)');
  is(/osPlanLeftDays\(p2\)/.test(IX), '  대표 표도 같은 자를 쓴다');
  is(/결제가 안 됐습니다/.test(IX), '  고객에게 <b>우리 말로</b> 말한다 — past_due 를 그대로 안 찍는다');
  is(/결제 안 됨/.test(IX), '  대표 표도 우리 말로 적는다');
  is(/카드 다시 등록/.test(IX), '  <b>할 일을 준다</b> — 카드 다시 걸 단추 (6번)');
  /* ⚠ 처음에 글자(「7일 내 끝남」)만 보아 <b>세는 줄을 빼도 안 울었습니다.</b>
       <b>실제로 세는지</b>를 봅니다 — 글이 있어도 수가 0 이면 아무 말도 안 합니다 (8번). */
  is(/leftN<=7\)soon\+\+/.test(IX.replace(/\s+/g, '')), '  ★ <b>7일 이내를 실제로 센다</b> (soon++)');
  is(/leftN<0\)gone\+\+/.test(IX.replace(/\s+/g, '')), '  ★ <b>이미 끝난 사람도 실제로 센다</b> (gone++)');
  is(/7일 내 끝남/.test(IX) && /이미 끝남/.test(IX), '  대표 화면 맨 위에 <b>챙길 수</b>를 적는다');
  is(/soon\?\(/.test(IX) && /gone\?\(/.test(IX), '  0 이면 <b>아예 안 세운다</b> — 헛걱정을 만들지 않는다');
  is(/자동 종료/.test(IX) && /ended_at\?/.test(IX), '  <b>자동 종료</b>와 <b>해지</b>를 가려 보여 준다');

  console.log('\n' + '─'.repeat(30));
  if (bad) { console.log('✗ 구독 끝남 점검 — ' + bad + '가지가 어긋났습니다 (' + n + '가지 중).'); process.exit(1); }
  console.log('✓ ' + n + '가지 통과 — 기간이 지나면 닫히고, 결제가 세 번 실패하면 끝나고, 그것이 두 화면에 같은 말로 보입니다.');
})().catch(e => { console.log('✗ 터졌습니다 — ' + (e && e.stack || e)); process.exit(1); });
