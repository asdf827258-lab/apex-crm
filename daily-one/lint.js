/* 오늘의 한 개 — 글(JSON)이 이 앱의 규칙을 지키는지 본다. 걸리면 영상도 노션도 안 만든다.

   CLAUDE.md 에서 그대로 온 것
     1번 지어내지 않는다      → 금액이 나오면 「어디서 왔는지」(numbers[].from)가 있어야 한다
     2번 세금은 언제나 조건부 → 「비과세」 를 쓰면 같은 칸에 「요건 충족 시」
                                「비과세 상품입니다」 같은 결론은 안 된다
                                보험료·보장을 말하면 「심사 결과에 따릅니다」
     3번 고객 실명            → 견본 이름은 「홍길동」 만
   사장님 말씀에서 온 것
     · 고객에게 하는 말은 단정 말고 <b>질문을 섞어 다정하게</b> → 「?」 없는 한마디는 경고
     · 릴스 글은 짧게 → 칸마다 글자 수 상한 (넘으면 화면에서 글씨가 작아져 안 읽힌다)

   node daily-one/lint.js <오늘.json>                                                         */
const fs = require('fs');

const KINDS = ['도움', '아이디어', '공유'];
const MAX = { hook: 40, problem: 70, stepT: 16, stepD: 42, say: 72, cta: 36 };

const plain = s => String(s || '').replace(/\*\*/g, '').replace(/\n/g, '');
/* 금액만 잡는다 — 「제18조」·「3단계」·「30분」 은 금액이 아니다 (CLAUDE.md 8번: 헛것을 잡지 않는다) */
const MONEY = /\d[\d,.]*\s*(?:억(?:\s*원)?|만\s*원|천\s*원|원)(?![칙리인])/g;
const SURE = /(무조건|100%\s*(?:보장|지급|나옵)|반드시\s*(?:나옵|지급|보장)|보장됩니다|손해\s*없)/;
const NAME_OK = /^(홍길동|설계사|사장님|고객분|팀장님|본부장|선생님|어머님|아버님|부모님|대표님|원장님)/;
/* 이름 셋 글자 + 님·씨 (앞이 글자가 아니어야 — 「만나는 고객」 같은 말은 안 잡는다) */
const NAME = /(?:^|[^가-힣])([가-힣]{3})(?:님|씨)(?![가-힣])/g;

function texts(d) {
  const out = [['hook', d.hook], ['problem', d.problem], ['say', d.say], ['cta', d.cta], ['caution', d.caution], ['caption', d.caption]];
  (d.steps || []).forEach((s, i) => { out.push(['steps[' + i + '].t', s.t]); out.push(['steps[' + i + '].d', s.d]); });
  const u = d.usage || {};
  out.push(['usage.when', u.when], ['usage.caution', u.caution]);
  (u.how || []).forEach((s, i) => out.push(['usage.how[' + i + ']', s]));
  (u.talk || []).forEach((s, i) => out.push(['usage.talk[' + i + ']', s]));
  return out.filter(x => x[1]);
}

function lint(d) {
  const err = [], warn = [];
  ['date', 'key', 'kind', 'title', 'hook', 'problem', 'say', 'cta', 'caution', 'caption', 'source'].forEach(k => {
    if (!d[k]) err.push(k + ' 칸이 비었습니다');
  });
  if (d.date && !/^\d{4}-\d{2}-\d{2}$/.test(d.date)) err.push('date 는 2026-12-07 꼴로');
  if (d.kind && KINDS.indexOf(d.kind) < 0) err.push('kind 는 ' + KINDS.join('·') + ' 중 하나');
  if (!Array.isArray(d.steps) || d.steps.length !== 3) err.push('steps 는 꼭 셋 (릴스 한 장에 셋이 들어갑니다)');
  if (!Array.isArray(d.hashtags) || !d.hashtags.length) err.push('hashtags 가 비었습니다');
  else if (d.hashtags.length > 12) warn.push('해시태그가 ' + d.hashtags.length + '개 — 열 개 안쪽이 읽힙니다');
  const u = d.usage || {};
  if (!u.when || !Array.isArray(u.how) || u.how.length < 2 || !Array.isArray(u.talk) || !u.talk.length)
    err.push('usage(노션 사용법) 의 when · how(둘 이상) · talk 가 있어야 합니다');

  [['hook', MAX.hook], ['problem', MAX.problem], ['say', MAX.say], ['cta', MAX.cta]].forEach(([k, m]) => {
    if (d[k] && plain(d[k]).length > m) err.push(k + ' 이 ' + plain(d[k]).length + '자 — ' + m + '자 안쪽으로');
  });
  (d.steps || []).forEach((s, i) => {
    if (!s || !s.t || !s.d) { err.push('steps[' + i + '] 에 t·d 가 있어야 합니다'); return; }
    if (plain(s.t).length > MAX.stepT) err.push('steps[' + i + '].t 가 ' + plain(s.t).length + '자 — ' + MAX.stepT + '자 안쪽으로');
    if (plain(s.d).length > MAX.stepD) err.push('steps[' + i + '].d 가 ' + plain(s.d).length + '자 — ' + MAX.stepD + '자 안쪽으로');
  });

  const nums = (d.numbers || []).filter(n => n && n.v && n.from);
  const all = texts(d);
  let saysPremium = false;
  all.forEach(([k, v]) => {
    const s = plain(v);
    if (/비과세/.test(s) && !/요건\s*충족\s*시/.test(s)) err.push(k + ': 「비과세」 는 같은 칸에 「요건 충족 시」 와 함께 (CLAUDE.md 2번)');
    if (/비과세\s*(?:상품|보험)\s*(?:입니다|이에요|예요)/.test(s)) err.push(k + ': 「비과세 상품입니다」 는 결론입니다 — 요건만 보여 주십시오 (2번)');
    if (SURE.test(s)) err.push(k + ': 「' + s.match(SURE)[0] + '」 — 보장·지급을 단정하지 않습니다');
    (s.match(MONEY) || []).forEach(m => {
      if (!nums.some(n => plain(n.v).replace(/\s/g, '').indexOf(m.replace(/\s/g, '')) >= 0))
        err.push(k + ': 금액 「' + m + '」 이 어디서 왔는지 numbers[] 에 없습니다 (1번: 지어내지 않는다)');
    });
    if (/보험료|보장\s*금액|가입\s*금액|보장받/.test(s) && k.indexOf('caution') < 0) saysPremium = true;
    (s.match(NAME) || []).map(m => m.replace(/^[^가-힣]/, '')).forEach(m => { if (!NAME_OK.test(m)) warn.push(k + ': 「' + m + '」 — 실제 고객 이름이면 안 됩니다. 견본은 홍길동 (3번)'); });
  });
  const cautionAll = plain(d.caution) + ' ' + plain(u.caution);
  if (saysPremium && !/심사\s*결과에\s*따릅니다/.test(cautionAll))
    err.push('보험료·보장을 말했으니 caution 에 「심사 결과에 따릅니다」 를 (2번)');
  [d.say].concat(u.talk || []).forEach((s, i) => {
    if (s && !/[?？]/.test(s)) warn.push((i ? 'usage.talk[' + (i - 1) + ']' : 'say') + ': 질문이 없습니다 — 고객에게는 묻듯이, 다정하게');
  });
  return { err, warn };
}

module.exports = { lint };

if (require.main === module) {
  const f = process.argv[2];
  if (!f) { console.error('쓰기: node daily-one/lint.js <오늘.json>'); process.exit(2); }
  const r = lint(JSON.parse(fs.readFileSync(f, 'utf8')));
  r.warn.forEach(w => console.log('⚠ ' + w));
  r.err.forEach(e => console.log('✗ ' + e));
  console.log(r.err.length ? '걸림 ' + r.err.length + '건' : '통과' + (r.warn.length ? ' (경고 ' + r.warn.length + ')' : ''));
  process.exit(r.err.length ? 1 : 0);
}
