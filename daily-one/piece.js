/* 오늘의 한 조각 — 설계사가 「조금씩 써 보는」 한 장짜리 연습 페이지를 만든다.

   사장님 말씀 (2026-12-07) 「설계사한테 도움이 되는것들은 왜 안만들어? 조금씩 써보게끔 해주고 싶은데」
   영상(reel.js)은 보여 주기만 한다. 이것은 **손에 쥐여 준다** — 하루 세 장, 누르면 뒤집히고,
   내 말투로 적어 보고, 「익혔어요」 를 누르면 점이 찬다. 다 하면 「하나 더」.

   ① CRM 을 열지 않는다 — 앱의 자료(상담 덱 대본 · 화법서 · 점검 목록)에서 **말만** 옮긴다. 화면·주소 없음.
   ② 한 링크가 자란다 — 어제 페이지(--from)의 조각을 그대로 안고 오늘 것을 맨 위에 얹는다.
      설계사는 같은 링크로 날마다 돌아오고, 지난 조각은 아래 「지난 조각」 에 쌓인다.
   ③ 글은 lint.js 의 checkText 하나로 잰다 (CLAUDE.md 5번: 같은 규칙을 두 곳에 두지 않는다).
      「입에 붙은 말」(bad) 은 **하지 말라고 보여 주는 말**이라 단정·비과세 규칙은 안 걸고,
      주소·실명만 본다.

   node daily-one/piece.js <오늘조각.json> <out.html> [--from 어제페이지.html]
   node daily-one/piece.js --keys 어제페이지.html      # 이미 낸 조각의 키 — pick.js --done 으로 넘긴다 */
const fs = require('fs');
const path = require('path');
const { checkText, plain, OPEN, NAME, NAME_OK } = require('./lint');

function lintPiece(d) {
  const err = [], warn = [];
  ['date', 'key', 'title', 'lead', 'source'].forEach(k => { if (!d[k]) err.push(k + ' 칸이 비었습니다'); });
  if (d.date && !/^\d{4}-\d{2}-\d{2}$/.test(d.date)) err.push('date 는 2026-12-07 꼴로');
  const sw = d.swaps || [];
  if (sw.length < 3) err.push('swaps 는 세 장 이상 — 하루 세 장을 보여 줍니다 (지금 ' + sw.length + ')');
  const nums = (d.numbers || []).filter(n => n && n.v);
  const texts = [['title', d.title], ['lead', d.lead], ['ctaTitle', d.ctaTitle], ['ctaSub', d.ctaSub]];
  sw.forEach((s, i) => {
    if (!s.bad || !s.good) err.push('swaps[' + i + '] 는 bad · good 둘 다');
    texts.push(['swaps[' + i + '].good', s.good], ['swaps[' + i + '].why', s.why]);
    const b = plain(s.bad);
    if (OPEN.test(b)) err.push('swaps[' + i + '].bad: 「' + b.match(OPEN)[0] + '」 — 주소·파일 이름은 밖에 내지 않습니다');
    (b.match(NAME) || []).map(m => m.replace(/^[^가-힣]/, '')).forEach(m => {
      if (!NAME_OK.test(m)) warn.push('swaps[' + i + '].bad: 「' + m + '」 — 실제 고객 이름이면 안 됩니다 (3번)');
    });
    if (s.good && !/[?？]/.test(s.good) && !s.statement) warn.push('swaps[' + i + '].good 에 질문이 없습니다 — 고객에게 묻듯이 (괜찮으면 statement:true)');
  });
  (d.checks || []).forEach((t, i) => texts.push(['checks[' + i + ']', t]));
  (d.lines || []).forEach((t, i) => texts.push(['lines[' + i + ']', t]));
  let premium = false;
  texts.filter(x => x[1]).forEach(([k, v]) => { if (checkText(k, v, null, nums, err, warn).premium) premium = true; });
  const tail = plain(d.note) + plain((d.lines || []).join(' '));
  if (premium && !/심사\s*결과에\s*따릅니다/.test(tail)) err.push('보험료·보장을 말했으니 note 나 lines 에 「심사 결과에 따릅니다」 (2번)');
  return { err, warn };
}

/* 어제 페이지에서 조각들을 꺼낸다 — 페이지 자체가 저장소다 (예약 세션은 커밋하지 않는다) */
function pastPieces(html) {
  const m = /<script type="application\/json" id="data">([\s\S]*?)<\/script>/.exec(html || '');
  if (!m) return [];
  try { return JSON.parse(m[1]).pieces || []; } catch (e) { return []; }
}

function build(d, past) {
  const brand = JSON.parse(fs.readFileSync(path.join(__dirname, 'brand.json'), 'utf8'));
  const id = 'p' + d.date.replace(/-/g, '');
  const me = Object.assign({}, d, { id });
  delete me.numbers;   /* 근거 표는 노션에만 — 페이지에는 출처 한 줄 */
  const pieces = [me].concat((past || []).filter(p => p.id !== id && p.key !== d.key));
  const data = { brand: { series: brand.series, dm: brand.dm }, pieces };
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  const tpl = fs.readFileSync(path.join(__dirname, 'piece.html'), 'utf8');
  return { html: tpl.replace('__DATA__', () => json), count: pieces.length };
}

module.exports = { lintPiece, pastPieces, build };

if (require.main === module) {
  const a = process.argv.slice(2);
  if (a[0] === '--keys') {
    const h = a[1] && fs.existsSync(a[1]) ? fs.readFileSync(a[1], 'utf8') : '';
    pastPieces(h).forEach(p => console.log(p.key));
    process.exit(0);
  }
  const fi = a.indexOf('--from');
  const from = fi >= 0 ? a.splice(fi, 2)[1] : null;
  const [src, out] = a;
  if (!src || !out) { console.error('쓰기: node daily-one/piece.js <오늘조각.json> <out.html> [--from 어제페이지.html]'); process.exit(2); }
  const d = JSON.parse(fs.readFileSync(src, 'utf8'));
  const r = lintPiece(d);
  r.warn.forEach(w => console.log('⚠ ' + w));
  r.err.forEach(e => console.log('✗ ' + e));
  if (r.err.length) { console.log('걸림 ' + r.err.length + '건 — 페이지를 만들지 않습니다'); process.exit(1); }
  const past = from && fs.existsSync(from) ? pastPieces(fs.readFileSync(from, 'utf8')) : [];
  const b = build(d, past);
  fs.writeFileSync(out, b.html);
  console.log('통과' + (r.warn.length ? ' (경고 ' + r.warn.length + ')' : '') + ' · 조각 ' + b.count + '개 → ' + out);
}
