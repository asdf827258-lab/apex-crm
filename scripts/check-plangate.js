/* 🔒 구독이 끝나면 <b>서버도</b> 막나 — 핵심 표 둘 (판 X615 · fast)
   사장님 말씀 2026-11-29 「2번으로 하고 sql도 돌려줘」
   (제가 드린 셋 중 ② — 「돈 받는 핵심 표 몇 개에만 · 대표·관리자는 늘 열어 둠」)

   ⚠ 그때까지 서버 규칙은 구독 만료를 <b>전혀 안 봤습니다.</b> 앱 화면만 닫히고
     (osMyTier → osPlanExpired), API 를 직접 부르면 <b>데이터가 그대로</b> 나왔습니다.

   ★ 이 자가 보는 것 — 막는 겹이 <b>더하기만</b> 했나 · 대표·관리자가 <b>늘 열리나</b> ·
     앱과 서버가 <b>같은 뜻</b>인가 · 되돌리는 법이 적혀 있나.
   ⚠ <b>사장님 진짜 서버를 읽지 않습니다</b> (8번) — 파일만 봅니다. 라이브에 실제로
     걸렸는지는 Supabase 의 pg_policies 로 사람이 한 번 봅니다(판 X615 에서 봤습니다).
   ⚠ 어느 표를 덮는지는 <b>여기 적지 않습니다</b> — 늘려도 좋은 수라 빨간불을 켜면
     헛것을 잡는 자가 됩니다. 덮은 표가 <b>줄지만</b> 못하게 셈니다.              */
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const F = path.join(ROOT, 'migration_89_plan_gate.sql');
const SQL = fs.existsSync(F) ? fs.readFileSync(F, 'utf8') : '';
const IX = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
/* ⚠ 2026-11-29 — 제 자가 두 번 틀렸습니다. ⓐ 함수 본문을 <code>$$</code> <b>하나</b>에서
     끊어(머리글만 잡아) 여는 조건 넷을 못 보았습니다. ⓑ <b>되돌리기 주석</b>에 적힌
     drop 까지 세어 「두 번 돌려도 안전한가」 가 어긋났습니다.
   ★ 그래서 <b>주석을 걷어 낸 글(BODY)</b> 로 틀을 재고, 함수는 <code>$$ … $$</code>
     <b>두 짝</b>을 잡습니다. 글이 아니라 뜻을 재야 합니다 (8번). */
const BODY = SQL.replace(/\/\*[\s\S]*?\*\//g, ' ');
/* 덮은 표 수는 줄지만 못합니다 — 늘리는 것은 사장님께 여쭙고 합니다 */
const BASE = { 덮은표: 2 };
let bad = 0, n = 0;
const is = (ok, m) => { n++; if (ok) console.log('  ✓   ' + m); else { bad++; console.log('  ✗   ' + m); } };
const head = (t) => console.log('\n' + t);

head('[1] ★ 파일이 남아 있나 (다음 세션이 읽어야 합니다)');
is(!!SQL, '  migration_89_plan_gate.sql 이 있다');
is(!/^\s*--/m.test(SQL), '  SQL 에 <code>--</code> 주석이 없다 (9번)');
is(/되돌리기/.test(SQL) && /drop policy if exists plan_gate_clients/.test(SQL),
  '  ★ <b>되돌리는 법</b>이 적혀 있다 — 두 줄이면 예전으로 돌아갑니다');

head('[2] ★★ <b>있던 규칙을 안 고치나</b> (6번) — 더하기만');
const drops = (BODY.match(/drop +policy[^;]*/gi) || []).map(x => x.trim());
is(drops.every(d => /plan_gate_/.test(d)),
  '  지우는 규칙이 <b>제가 만든 plan_gate 뿐</b>이다 (' + drops.length + '개) — 남의 규칙을 안 지운다');
is(!/alter +policy/i.test(BODY), '  있던 규칙을 <b>고쳐 쓰지 않는다</b> (alter policy 0)');
is(!/drop +table|drop +column|truncate/i.test(BODY),
  '  표·칸을 <b>지우지 않는다</b>');

head('[3] ★★ <b>RESTRICTIVE</b> 로 씌우나 — AND 로 좁혀야 뜻이 있다');
const pols = BODY.match(/create +policy +plan_gate_\w+[\s\S]*?;/gi) || [];
is(pols.length >= 1, '  막는 규칙을 만든다 (' + pols.length + '개)');
is(pols.length >= BASE.덮은표, '  덮은 표가 <b>' + BASE.덮은표 + '개 이상</b>이다 — 줄지만 못합니다 (' + pols.length + ')');
is(pols.every(p => /as +restrictive/i.test(p)),
  '  ★★ 모두 <b>as restrictive</b> 다 — permissive 면 OR 로 붙어 <b>아무것도 안 막습니다</b>');
is(pols.every(p => /for +all/i.test(p)), '  읽기·쓰기·지우기를 <b>다</b> 덮는다 (for all)');
is(pols.every(p => /to +authenticated/i.test(p)), '  로그인한 사람에게만 건다 (to authenticated)');
is(pols.every(p => /using *\( *public\.plan_ok\(\) *\)/i.test(p)), '  읽을 때 <b>plan_ok</b> 를 묻는다');
is(pols.every(p => /with +check *\( *public\.plan_ok\(\) *\)/i.test(p)),
  '  ★ <b>쓸 때도</b> 묻는다 — using 만 걸면 만료된 사람이 <b>새로 적을 수</b> 있습니다');
pols.forEach(p => { const t = (p.match(/on +public\.(\w+)/i) || [])[1]; if (t) is(/plan_gate_/.test(p), '  덮는 표 — <b>' + t + '</b>'); });

head('[4] ★★ <b>대표·관리자는 늘 열리나</b> — 사장님이 못 보는 사고를 막는다');
const fn = (BODY.match(/create or replace function +public\.plan_ok\(\)[\s\S]*?\$\$[\s\S]*?\$\$/i) || [''])[0];
is(!!fn, '  <code>plan_ok()</code> 를 만든다');
is(/role +in +\('admin','owner','master'\)/.test(fn),
  '  ★★ <b>대표·관리자·마스터</b>는 기간이 지나도 열린다');
is(/plan_until +is +null/.test(fn),
  '  ★ <b>기간이 비면 열린다</b>(무기한) — 비었다고 「오늘 끝남」 으로 읽지 않습니다 (1번)');
is(/plan_until +>= +now\(\)/.test(fn), '  기간이 안 지났으면 열린다');
is(/coalesce *\(/.test(fn), '  프로필이 없으면 <b>닫는다</b>(coalesce 로 거짓) — 열어 두는 쪽이 더 위험합니다');

head('[5] ★★ <b>비밀·권한</b> (10번 · migration_86 에서 배운 자리)');
is(/security +definer/i.test(fn), '  security definer 다 (제 구독을 보려면 profiles 를 읽어야 합니다)');
is(/set +search_path *= *public/i.test(fn), '  ★ <b>search_path 를 못 박았다</b> — 안 박으면 바꿔치기할 수 있습니다');
is(/revoke +all +on +function +public\.plan_ok\(\) +from +anon/i.test(BODY),
  '  ★★ <b>로그인 안 한 사람(anon)에게서 거뒀다</b>');
is(/revoke +all +on +function +public\.plan_ok\(\) +from +public/i.test(BODY), '  public 에게서도 거뒀다');
is(/grant +execute +on +function +public\.plan_ok\(\) +to +authenticated/i.test(BODY),
  '  로그인한 사람에게는 준다 — 안 주면 <b>규칙이 아예 안 돕니다</b>');
is(!/eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}/.test(SQL) && !/service_role +key/i.test(SQL),
  '  열쇠 값을 들고 있지 않다 (10번)');

head('[6] ★★ <b>앱과 서버가 같은 뜻</b>인가 (5번 · 0-1번)');
const ex = (IX.match(/function osPlanExpired\(pf\)\{[\s\S]*?\n\}/) || [''])[0];
is(!!ex, '  앱의 <code>osPlanExpired</code> 를 찾았다');
is(/if\(!u\)return false;/.test(ex.replace(/\s/g, '')) || /if\(!u\)returnfalse;/.test(ex.replace(/\s/g, '')),
  '  ★★ 앱도 <b>기간이 비면 「안 지났다」</b> 로 본다 — 서버의 <code>plan_until is null</code> 과 <b>같은 뜻</b>');
is(/osPlanLeftDays/.test(IX) && /기간 없음/.test(IX),
  '  화면도 그 뜻을 <b>「기간 없음」</b> 이라 적는다 (0 이라 적지 않습니다)');
is(/서버 규칙|RLS|plan_ok/.test(SQL) && /osPlanExpired/.test(SQL),
  '  ★ SQL 이 <b>제 입으로</b> 「앱의 osPlanExpired 와 같은 뜻」 이라 적어 둔다 — 한쪽만 고치면 어긋납니다');

head('[7] ★ 두 번 돌려도 안전한가');
is(/create or replace function/i.test(BODY), '  함수는 <b>create or replace</b> 다');
is((BODY.match(/drop +policy +if +exists/gi) || []).length === pols.length,
  '  규칙마다 <b>drop … if exists</b> 가 앞에 있다 — 두 번 돌려도 터지지 않습니다');

console.log('\n' + '─'.repeat(30));
if (bad) { console.log('✗ 구독 문 점검 — ' + bad + '가지가 어긋났습니다 (' + n + '가지 중).'); process.exit(1); }
console.log('✓ ' + n + '가지 통과 — 만료되면 서버도 막고, 대표·관리자는 늘 열리고, 앱과 서버가 같은 뜻입니다.');
