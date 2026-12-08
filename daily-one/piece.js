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
    texts.push(['swaps[' + i + '].bad', d.askBad ? s.bad : null]);   /* 「고객 질문」 카드면 bad 도 우리가 쓴 말 — 같이 잰다 */
    if (s.good && !/[?？]/.test(s.good) && !s.statement) warn.push('swaps[' + i + '].good 에 질문이 없습니다 — 고객에게 묻듯이 (괜찮으면 statement:true)');
  });
  texts.push(['core', d.core], ['send', d.send]);
  (d.steps || []).forEach((st, i) => {
    if (!st.tag || !(st.say || []).length) err.push('steps[' + i + '] 는 tag 와 say[] 가 있어야 합니다');
    (st.say || []).forEach((t, j) => texts.push(['steps[' + i + '].say[' + j + ']', t]));
    texts.push(['steps[' + i + '].pause', st.pause]);
  });
  (d.stats || []).forEach((st, i) => {
    if (!st.big || !st.from) err.push('stats[' + i + '] 는 big 과 from(기관·자료) 이 있어야 합니다');
    if (!/^https:\/\//.test(st.url || '')) err.push('stats[' + i + '] 에 url(원문을 연 주소)이 없습니다 — 원문을 직접 열어 확인한 숫자만 (1번)');
    texts.push(['stats[' + i + '].big', st.big], ['stats[' + i + '].text', st.text]);
  });
  const f = d.figure;
  if (f) {
    const v = f.svg || '';
    if (!/^\s*<svg[\s>]/.test(v)) err.push('figure.svg 는 <svg 로 시작하는 직접 그린 그림이어야 합니다 (9번)');
    if (/<script|\son\w+\s*=|href\s*=\s*["']?(?!#)|<image|<foreignObject/i.test(v)) err.push('figure.svg 에 script · on… · 바깥 주소 · <image> 는 넣지 않습니다 — 선과 글자로만 그립니다');
    (v.match(/>([^<]+)</g) || []).forEach((m, i) => texts.push(['figure.svg 글자', m.slice(1, -1)]));
    texts.push(['figure.caption', f.caption]);
  }
  const c = d.calc;
  if (c) {
    ['a', 'b', 'have'].forEach(k => { if (!c[k] || !c[k].label) err.push('calc.' + k + '.label 이 없습니다 — 고객이 넣을 칸 셋(a × b − have)'); });
    if (c.a && c.a.def != null || c.b && c.b.def != null) err.push('calc 에 미리 채운 값(def)을 두지 않습니다 — 숫자는 고객이 넣습니다 (1번)');
    ['title', 'hint', 'note', 'say', 'empty', 'gapLabel', 'needLabel', 'haveShort'].forEach(k => texts.push(['calc.' + k, c[k]]));
    ['a', 'b', 'have'].forEach(k => c[k] && texts.push(['calc.' + k + '.label', c[k].label]));
  }
  const st = d.story;
  if (st) {
    if (!st.a || !st.b || !(st.a.lines || []).length || !(st.b.lines || []).length) err.push('story 는 a · b 두 편에 lines 가 있어야 합니다');
    [['a', st.a], ['b', st.b]].forEach(([k, x]) => x && (x.lines || []).forEach((t, i) => texts.push(['story.' + k + '.lines[' + i + ']', t])));
    texts.push(['story.title', st.title], ['story.hint', st.hint], ['story.close', st.close]);
  }
  ((d.show || {}).points || []).forEach((t, i) => texts.push(['show.points[' + i + ']', t]));
  texts.push(['show.title', (d.show || {}).title]);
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
