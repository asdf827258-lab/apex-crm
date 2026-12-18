/* 🎬 달러 · 투자 · 교육 · 쿠폰 덱 마무리 — 판 X1034

   사장님 말씀 (2026-12-18) 「덱 세 개 마무리」 — 대장에 「반만」 으로 남아 있던 셋을 끝냅니다.
     X959 「그림 · 위기감 · 그래프 · 도표 — 발표덱에 있는 모든 내용들이」
     X974 「연금 덱 말투 · 그림 그대로 달러 · 투자 · 교육 · 쿠폰 덱도」
     X980 「말이 어려우니 … 시그널플래너 테마로 전체적으로」 → 「단어도 자연스럽게」

   여기서 못 박는 것 (브라우저 없음 · 몇 초)

     1. ★ 네 덱 <b>모든 쪽</b>의 제목(h2)과 첫 문장(.lead · .one)이 말하듯 해요체다 —
        「…습니다 · …입니다 · …십시오 · …습니까」 로 끝나는 문장이 0개.
        ⚠ 표 칸 · 주의 문구(.ih-fine · .hint · ※)는 안 봅니다 — 「심사 결과에 따릅니다」 ·
          「원금 손실이 가능합니다」 는 일부러 그대로 둡니다(2번).
     2. ★ 글 벽이던 다섯 쪽이 <b>그림 쪽</b>이다 — .pic 옷 · 직접 그린 svg 한 장 이상
        (switch1b 갈아타는 날 · tdca6 끝까지 가기 · tfund3 펀드 숫자 · eplan 단기납 설계 · tsum2 나눠 담기).
     3. ★ 그림에 적은 숫자는 <b>이 덱에 이미 있던 값</b>만이다 — 갈아타는 날 그림의 환급률 다섯
        (37.85 · 98.21 · 113.80 · 124.80 · 129.70)이 덱 안 다른 쪽(compare 표)에도 있다.
        예시 그림은 「예시 그림 · 실제 금액 아님」 이라고 그림에 적혀 있다 (1번).
     4. ★ 한도 · 세율 숫자를 결론 쪽에 안 적는다 (2번) — tsum2 에 「만원」 · 「%」 가 없다.
     5. ★ 단정하지 않는다 — eplan2 에 「잃을 게 없」 이 없다(바로 밑 ※ 단기납 해지 손실과 어긋나는 말이었다).
     6. 차례(DECK)에 그 다섯 쪽이 그대로 있다 — 쪽을 바꾸다 차례에서 빠지면 발표에서 조용히 사라집니다. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const FILE = path.join(ROOT, 'app', '상담자료', '통합상담_APEX.html');
const s = fs.readFileSync(FILE, 'utf8');

let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };

const secs = {};
s.replace(/<section id="([^"]*)"([^>]*)>([\s\S]*?)<\/section>/g, (m, id, attr, body) => { secs[id] = { attr: attr, body: body }; return m; });
const deck = k => {
  const m = s.match(new RegExp('\\n\\s*' + k + ':\\[([^\\]]*)\\]'));
  return m ? (m[1].match(/'[^']+'/g) || []).map(x => x.slice(1, -1)) : [];
};
const txt = h => h.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&middot;/g, '·').replace(/&mdash;/g, '—')
  .replace(/&rarr;/g, '→').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const 딱딱 = /(습니다|입니다|습니까|십시오|됩니까|합니까)[.?!]?$/;
const 덱 = { d: '$ 달러', t: '📈 투자', e: '🎓 교육', c: '🏢 쿠폰' };

console.log('\n[1] ★ 네 덱 모든 쪽의 제목 · 첫 문장이 해요체다');
for (const k of Object.keys(덱)) {
  const ids = deck(k), 걸림 = [];
  let 문장 = 0;
  ids.forEach(id => {
    const b = (secs[id] || {}).body || '';
    const h = b.match(/<h2[\s\S]*?<\/h2>/);
    const ps = [];
    if (h) ps.push(txt(h[0]));
    (b.match(/<p class="(?:lead|one)[^"]*"[^>]*>[\s\S]*?<\/p>/g) || []).forEach(p =>
      txt(p).split(/(?<=[.?!])\s/).forEach(x => ps.push(x.trim())));
    ps.forEach(x => { 문장++; if (딱딱.test(x)) 걸림.push(id + ' 「' + x.slice(-24) + '」'); });
  });
  is(ids.length > 10 && 문장 > 30 && 걸림.length === 0,
     덱[k] + ' — ' + ids.length + '쪽 · 문장 ' + 문장 + '개 중 딱딱한 끝 ' + 걸림.length +
     (걸림.length ? '  ← ' + 걸림.slice(0, 4).join(' · ') : ''));
}

console.log('\n[2] ★ 글 벽이던 다섯 쪽이 그림 쪽이다');
const 그림쪽 = { switch1b: 'd', tdca6: 't', tfund3: 't', eplan: 'e', tsum2: 't' };
Object.keys(그림쪽).forEach(id => {
  const x = secs[id] || { attr: '', body: '' };
  const pic = /class="[^"]*\bpic\b/.test(x.attr);
  const svg = (x.body.match(/<svg class="ihfig"/g) || []).length;
  const aria = /<svg class="ihfig"[^>]*aria-label="[^"]{20,}"/.test(x.body);
  is(pic && svg >= 1 && aria, id + ' — .pic 옷 ' + (pic ? '있음' : '없음') + ' · 직접 그린 그림 ' + svg + '장' + (aria ? ' · 그림 설명 있음' : ' · ⚠ 그림 설명(aria-label) 없음'));
  is(deck(그림쪽[id]).indexOf(id) >= 0, '   ' + id + ' — 발표 차례(DECK.' + 그림쪽[id] + ')에 그대로 있다');
});

console.log('\n[3] ★ 그림 속 숫자는 덱에 이미 있던 값만 · 예시는 예시라고 적는다');
{
  const sw = (secs.switch1b || {}).body || '', cmp = (secs.compare || {}).body || '';
  const 수 = ['37.85', '98.21', '113.80', '124.80', '129.70'];
  const 그림에 = 수.filter(n => sw.indexOf(n + '%') >= 0);
  const 표에 = 수.filter(n => cmp.indexOf(n) >= 0);
  is(그림에.length === 5, '갈아타는 날 그림에 환급률 다섯이 적혀 있다 — ' + 그림에.join(' · '));
  is(표에.length === 5, '그 다섯이 덱의 상품 비교 표(compare)에도 있다 — 지어낸 수가 아니다 (' + 표에.length + '/5)');
  is(/제안서 값/.test(sw), '갈아타는 날 그림이 「제안서 값」 이라고 밝힌다');
  const ep = (secs.eplan || {}).body || '';
  is(/예시 그림 · 실제 금액 아님/.test(ep), '단기납 설계 그림이 「예시 그림 · 실제 금액 아님」 이라고 밝힌다');
  const tf = (secs.tfund3 || {}).body || '';
  is(['71%', '11.9%', '7.05%'].every(n => tf.indexOf(n) >= 0) && /운용 3년 남짓/.test(tf) && /22년/.test(tf),
     '펀드 숫자 그림 — 71% · 11.9% · 7.05% 와 그 기간(3년 남짓 · 22년)이 같이 선다');
}

console.log('\n[4] ★ 결론 쪽에 한도 · 세율 숫자를 안 적는다 (2번)');
{
  const t2 = txt((secs.tsum2 || {}).body || '');
  const 걸림 = (t2.match(/[\d,.]+\s*(만원|%)/g) || []);
  is(걸림.length === 0, 'tsum2 「나눠 담아요」 에 금액 · 비율 숫자 ' + 걸림.length + '개' + (걸림.length ? ' ← ' + 걸림.join(' · ') : ''));
  is(/요건 충족 시/.test(t2), 'tsum2 가 「요건 충족 시」 를 빼지 않았다');
}

console.log('\n[5] ★ 단정하지 않는다');
{
  const e2 = txt((secs.eplan2 || {}).body || '');
  is(!/잃을 게 없/.test(e2), 'eplan2 에 「잃을 게 없」 이 없다');
  is(/해지 시 손실이 큽니다/.test(e2), 'eplan2 의 단기납 해지 손실 주의는 그대로다');
  ['switch1b', 'eplan'].forEach(id => is(/심사 결과에 따릅니다/.test((secs[id] || {}).body || ''), id + ' — 「심사 결과에 따릅니다」 가 있다'));
  ['tfund3', 'tsum2'].forEach(id => is(/원금 손실이 가능합니다/.test((secs[id] || {}).body || ''), id + ' — 「원금 손실이 가능합니다」 가 있다'));
}

console.log(bad ? '\n✗ ' + bad + '곳이 어긋났습니다' : '\n✓ 덱 마무리 — 다 맞습니다');
process.exit(bad ? 1 : 0);
