/* 오늘의 한 개 — 밖(인스타·유튜브)에 나가는 글이 규칙을 지키는지 본다. 걸리면 영상도 노션도 안 만든다.

   ① CRM 을 열지 않는다 (사장님 말씀 2026-12-07 「내 crm을 오픈 안하고 … 감칠맛나게만」)
      · 화면 그림은 언제나 흐리게 — 또렷한 곳은 한 칸(spot)만, 그림의 35% 안쪽
      · 주소·파일 이름·서버 이름을 글에 적지 않는다 (netlify · .html · app/ · http)
   ② 지어내지 않는다 (CLAUDE.md 1번)
      · 통계·금액이 나오면 하나하나 numbers[] 에 {v, from(기관·자료), url} — 원문을 연 주소
      · 숫자가 들어간 영상은 캡션에 「출처」
   ③ 세금은 조건부 · 단정 금지 · 보험료·보장은 「심사 결과에 따릅니다」 (2번)
   ④ 견본 이름은 홍길동만 (3번) · 회사·상품 이름은 경고 (광고 심의 자리)
   ⑤ 짧게 — 장면마다 글자 수 상한 · 4~8 장면 · 45초 안쪽

   node daily-one/lint.js <오늘.json>                                                       */
const fs = require('fs');

const KINDS = ['공감', '맛보기', '확신', '정보', '화법', '트렌드'];
const TYPES = ['hook', 'card', 'stat', 'shot', 'list', 'say', 'compare', 'cta'];
/* reel.html 의 BASE 와 같은 값 — 길이 상한을 미리 셈하려고만 쓴다 (영상 길이는 reel.html 이 정한다) */
const BASE = { hook: 3.6, card: 4.2, stat: 4.8, shot: 5.6, say: 4.4, compare: 6, cta: 4 };
const MAX = { 'hook.text': 40, 'card.text': 80, 'card.label': 20, 'stat.big': 10, 'stat.text': 50, 'shot.title': 30,
  'list.t': 16, 'list.d': 42, 'say.text': 72, 'compare.bad': 60, 'compare.good': 60, 'cta.text': 36, 'cta.sub': 40 };

const plain = s => String(s == null ? '' : s).replace(/\*\*/g, '').replace(/\n/g, '');
/* 통계·금액만 잡는다 — 「30초」·「3가지」·「제18조」·「1번째」 는 아니다 (CLAUDE.md 8번: 헛것을 잡지 않는다) */
const STAT = /\d[\d,.]*\s*(?:%p|%|퍼센트|만\s*명|명|건|조(?!항|원칙)|억|만\s*원|천\s*원|원(?![칙리인])|배)/g;
const SURE = /(무조건|100%\s*(?:보장|지급|나옵)|반드시\s*(?:나옵|지급|보장)|보장됩니다|손해\s*없)/;
const OPEN = /(https?:|www\.|netlify|supabase|\.html|app\/|index\.html|\.js\b)/i;
const NAME_OK = /^(홍길동|설계사|사장님|고객분|팀장님|본부장|선생님|어머님|아버님|부모님|대표님|원장님)/;
const NAME = /(?:^|[^가-힣])([가-힣]{3})(?:님|씨)(?![가-힣])/g;
const INSURER = /(삼성생명|삼성화재|한화생명|한화손보|교보생명|신한라이프|KB손보|KB손해|DB손보|DB손해|현대해상|메리츠|흥국|동양생명|ABL|AIA|메트라이프|라이나|농협생명|NH농협|미래에셋생명|롯데손보|하나손보|푸본|처브)/;

function publicTexts(d) {
  const out = [];
  (d.scenes || []).forEach((s, i) => {
    ['text', 'label', 'big', 'unit', 'bad', 'good', 'title', 'sub', 'note', 'from', 'chip', 'lock'].forEach(k => {
      if (s[k]) out.push(['scenes[' + i + '].' + k, s[k], s.type + '.' + k]);
    });
    (s.items || []).forEach((it, j) => {
      out.push(['scenes[' + i + '].items[' + j + '].t', it.t, 'list.t']);
      if (it.d) out.push(['scenes[' + i + '].items[' + j + '].d', it.d, 'list.d']);
    });
  });
  out.push(['caption', d.caption, 'caption']);
  const y = d.youtube || {};
  out.push(['youtube.title', y.title, 'yt'], ['youtube.description', y.description, 'yt']);
  (d.hashtags || []).forEach((h, i) => out.push(['hashtags[' + i + ']', h, 'tag']));
  return out.filter(x => x[1]);
}

/* 밖에 나가는 글 한 칸을 잰다 — 릴스(lint) 와 한 조각(piece.js) 이 함께 쓴다 (5번: 한 곳에만) */
function checkText(k, v, lim, nums, err, warn) {
  const r = { premium: false, num: false };
  const s = plain(v);
  if (MAX[lim] && s.length > MAX[lim]) err.push(k + ' 가 ' + s.length + '자 — ' + MAX[lim] + '자 안쪽으로');
  if (OPEN.test(s)) err.push(k + ': 「' + s.match(OPEN)[0] + '」 — 주소·파일 이름은 밖에 내지 않습니다 (CRM 비공개)');
  if (/비과세/.test(s) && !/요건\s*충족\s*시/.test(s)) err.push(k + ': 「비과세」 는 같은 칸에 「요건 충족 시」 와 함께 (CLAUDE.md 2번)');
  if (/비과세\s*(?:상품|보험)\s*(?:입니다|이에요|예요)/.test(s)) err.push(k + ': 「비과세 상품입니다」 는 결론입니다 (2번)');
  if (SURE.test(s)) err.push(k + ': 「' + s.match(SURE)[0] + '」 — 보장·지급을 단정하지 않습니다');
  if (INSURER.test(s)) warn.push(k + ': 「' + s.match(INSURER)[0] + '」 — 회사 이름이 밖에 나갑니다. 광고 심의를 확인하십시오');
  (s.match(STAT) || []).forEach(m => {
    if (/^\d\s*(?:명|건)$/.test(m)) return;   /* 「고객 3명」·「3건만」 은 셈이지 통계가 아니다 */
    r.num = true;
    const mm = m.replace(/\s/g, '');
    if (!nums.some(n => plain(n.v).replace(/\s/g, '').indexOf(mm) >= 0))
      err.push(k + ': 「' + m + '」 이 어디서 왔는지 numbers[] 에 없습니다 (1번: 지어내지 않는다)');
  });
  if (/보험료|보장\s*금액|가입\s*금액|보장받/.test(s)) r.premium = true;
  (s.match(NAME) || []).map(m => m.replace(/^[^가-힣]/, '')).forEach(m => {
    if (!NAME_OK.test(m)) warn.push(k + ': 「' + m + '」 — 실제 고객 이름이면 안 됩니다. 견본은 홍길동 (3번)');
  });
  return r;
}

function lint(d) {
  const err = [], warn = [];
  ['date', 'key', 'kind', 'title', 'caption', 'source', 'why'].forEach(k => { if (!d[k]) err.push(k + ' 칸이 비었습니다'); });
  if (d.date && !/^\d{4}-\d{2}-\d{2}$/.test(d.date)) err.push('date 는 2026-12-07 꼴로');
  if (d.kind && KINDS.indexOf(d.kind) < 0) err.push('kind 는 ' + KINDS.join('·') + ' 중 하나');
  const sc = d.scenes || [];
  if (sc.length < 4 || sc.length > 8) err.push('scenes 는 4~8 장면 (지금 ' + sc.length + ')');
  if (sc.length && sc[0].type !== 'hook') err.push('첫 장면은 hook — 첫 3초에 멈추게 해야 합니다');
  if (sc.length && sc[sc.length - 1].type !== 'cta') err.push('마지막 장면은 cta');
  let secs = 0;
  sc.forEach((s, i) => {
    if (TYPES.indexOf(s.type) < 0) { err.push('scenes[' + i + '].type 「' + s.type + '」 은 없는 꼴입니다'); return; }
    secs += s.dur || (s.type === 'list' ? 1.6 + 1.8 * (s.items || []).length : BASE[s.type]);
    if (s.type === 'list' && (!s.items || !s.items.length || s.items.length > 3)) err.push('scenes[' + i + '] list 는 1~3 줄');
    if (s.type === 'stat' && (!s.big || !s.from)) err.push('scenes[' + i + '] stat 은 big 과 from(출처) 이 있어야 합니다');
    if (s.type === 'compare' && (!s.bad || !s.good)) err.push('scenes[' + i + '] compare 는 bad·good 둘 다');
    if (s.type === 'shot') {
      if (!s.img) err.push('scenes[' + i + '] shot 에 img 가 없습니다');
      if (s.blur === false) err.push('scenes[' + i + '] shot 을 흐리지 않으면 CRM 이 열립니다 — blur 를 끄지 마십시오');
      if (s.spot) {
        const [x, y, w, h] = s.spot;
        if (!(w > 0 && h > 0) || x < 0 || y < 0 || x + w > 1.001 || y + h > 1.001) err.push('scenes[' + i + '].spot 은 [x,y,w,h] 0~1 비율');
        else if (w * h > 0.35) err.push('scenes[' + i + '].spot 이 그림의 ' + Math.round(w * h * 100) + '% — 35% 안쪽만 또렷하게');
      }
    }
  });
  if (secs > 45) err.push('영상이 약 ' + Math.round(secs) + '초 — 45초 안쪽으로 (장면을 빼십시오)');
  if (!Array.isArray(d.hashtags) || !d.hashtags.length) err.push('hashtags 가 비었습니다');
  else if (d.hashtags.length > 12) warn.push('해시태그 ' + d.hashtags.length + '개 — 열 개 안쪽이 읽힙니다');
  const y = d.youtube || {};
  if (!y.title || !y.description) err.push('youtube.title · youtube.description 이 있어야 합니다 (쇼츠로도 올립니다)');
  else {
    if (plain(y.title).length > 60) err.push('youtube.title 이 ' + plain(y.title).length + '자 — 60자 안쪽으로');
    if (!/#shorts/i.test(y.title + ' ' + y.description)) warn.push('youtube 에 #Shorts 가 없습니다');
  }

  const nums = (d.numbers || []).filter(n => n && n.v);
  nums.forEach((n, i) => {
    if (!n.from) err.push('numbers[' + i + '] 에 from(기관·자료 이름)이 없습니다');
    if (!/^https?:\/\//.test(n.url || '') && !/^(app|docs)\//.test(n.url || '')) err.push('numbers[' + i + '] 에 url(원문을 연 주소)이 없습니다');
  });
  let saysPremium = false, usedNum = false;
  publicTexts(d).forEach(([k, v, lim]) => {
    const r = checkText(k, v, lim, nums, err, warn);
    if (r.premium) saysPremium = true;
    if (r.num) usedNum = true;
  });
  const ctaAll = sc.length ? plain(sc[sc.length - 1].sub) + plain(sc[sc.length - 1].text) : '';
  if (/DM|디엠|카톡|카카오|연락|문의|상담\s*신청/.test(ctaAll + plain(d.caption)))
    warn.push('DM·카톡·연락처로 상담을 받는 글은 업무광고 — 소속 대리점 준법감시인 사전심의를 받고 올립니다 (금융위 2026-11 제재 · 노션 「올리기 전 확인」)');
  if (usedNum && !/출처/.test(plain(d.caption))) err.push('숫자가 나왔으니 caption 에 「출처: …」 를 적으십시오');
  const cta = sc.length ? sc[sc.length - 1] : {};
  if (saysPremium && !/심사\s*결과에\s*따릅니다/.test(plain(cta.note) + plain(d.caption)))
    err.push('보험료·보장을 말했으니 마지막 장면 note 나 caption 에 「심사 결과에 따릅니다」 (2번)');
  sc.forEach((s, i) => {
    const said = s.type === 'say' ? s.text : s.type === 'compare' ? s.good : null;
    if (said && !/[?？]/.test(said)) warn.push('scenes[' + i + ']: 고객에게 하는 말에 질문이 없습니다 — 묻듯이, 다정하게');
  });
  return { err, warn, secs };
}

module.exports = { lint, checkText, plain, SURE, OPEN, NAME, NAME_OK };

if (require.main === module) {
  const f = process.argv[2];
  if (!f) { console.error('쓰기: node daily-one/lint.js <오늘.json>'); process.exit(2); }
  const r = lint(JSON.parse(fs.readFileSync(f, 'utf8')));
  r.warn.forEach(w => console.log('⚠ ' + w));
  r.err.forEach(e => console.log('✗ ' + e));
  console.log((r.err.length ? '걸림 ' + r.err.length + '건' : '통과' + (r.warn.length ? ' (경고 ' + r.warn.length + ')' : '')) + ' · 약 ' + Math.round(r.secs) + '초');
  process.exit(r.err.length ? 1 : 0);
}
