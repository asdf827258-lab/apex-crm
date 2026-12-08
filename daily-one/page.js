/* 오늘의 한 개 — 글(JSON)을 노션 페이지 본문(Notion 마크다운)으로 바꾼다.
   이 페이지는 <b>올리는 사람용 작업대</b>다 — 영상 · 인스타 캡션 · 유튜브 제목·설명 · 근거를 한 곳에.

   node daily-one/page.js <오늘.json> [영상 마크다운] [표지 마크다운]

   영상·표지 마크다운은 노션에 파일을 올린 뒤 받은 suggested_markdown 을 그대로 넘긴다.
   비우면 그 자리에 「(영상 첨부 전)」 이라고 적는다 — 빈 칸을 숨기지 않는다.

   모양은 매일 같다: 한 줄 → 영상 → 인스타 → 유튜브 → 장면 → 근거(숫자 출처) → 왜 이 주제 → 올리기 전 확인   */
const fs = require('fs');

const esc = s => String(s == null ? '' : s).replace(/</g, '&lt;').replace(/>/g, '&gt;');
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, ' ');
const flat = s => esc(String(s == null ? '' : s).replace(/\*\*/g, '')).replace(/\n/g, ' ');
const fence = s => String(s == null ? '' : s).replace(/```/g, "'''");
const tags = a => (a || []).map(h => (h[0] === '#' ? h : '#' + h.replace(/\s+/g, ''))).join(' ');

function sceneLine(s) {
  switch (s.type) {
    case 'hook': return '첫 3초 — ' + flat(s.text);
    case 'card': return (s.label ? flat(s.label) + ' — ' : '') + flat(s.text);
    case 'stat': return flat(s.label) + ' — <b>' + flat(s.big) + flat(s.unit) + '</b> · ' + flat(s.text) + ' (출처: ' + flat(s.from) + ')';
    case 'shot': return '🔒 화면 맛보기 (흐리게 · 한 칸만) — ' + flat(s.title);
    case 'list': return (s.label ? flat(s.label) + ' — ' : '') + (s.items || []).map(i => flat(i.t)).join(' · ');
    case 'say': return '고객 앞 한마디 — 「' + flat(s.text) + '」';
    case 'compare': return '✗ 「' + flat(s.bad) + '」 → ✓ 「' + flat(s.good) + '」';
    case 'cta': return '마지막 — ' + flat(s.text) + (s.sub ? ' · ' + flat(s.sub) : '');
    default: return flat(s.text);
  }
}

function build(d, videoMd, coverMd) {
  const y = d.youtube || {};
  const L = [];
  const hook = (d.scenes || []).find(s => s.type === 'hook') || {};
  L.push('<callout icon="' + (d.icon || '✨') + '" color="blue_bg">');
  L.push('<b>' + flat(hook.text || d.title) + '</b>');
  L.push('</callout>');
  L.push('');
  L.push('## 🎬 영상 (인스타 릴스 · 유튜브 쇼츠 같은 파일)');
  L.push('');
  L.push(videoMd || '<span color="gray">(영상 첨부 전)</span>');
  L.push('');
  if (coverMd) { L.push(coverMd); L.push(''); }
  L.push('소리 없이 만들었습니다 — 음악은 각 앱에서 고르십시오.');
  L.push('');
  L.push('## 📸 인스타그램');
  L.push('');
  L.push('```plain text');
  L.push(fence(d.caption));
  L.push('');
  L.push(tags(d.hashtags));
  L.push('```');
  L.push('');
  L.push('## ▶️ 유튜브 쇼츠');
  L.push('');
  L.push('제목');
  L.push('');
  L.push('```plain text');
  L.push(fence(y.title));
  L.push('```');
  L.push('');
  L.push('설명');
  L.push('');
  L.push('```plain text');
  L.push(fence(y.description));
  L.push('```');
  L.push('');
  if ((y.tags || []).length) { L.push('태그: ' + (y.tags || []).map(flat).join(', ')); L.push(''); }
  L.push('## 🎞️ 장면');
  L.push('');
  (d.scenes || []).forEach((s, i) => L.push((i + 1) + '. ' + sceneLine(s)));
  L.push('');
  L.push('## 📚 근거');
  L.push('');
  L.push('- 재료: ' + flat(d.source));
  if ((d.numbers || []).length) {
    L.push('- 숫자마다 원문 —');
    d.numbers.forEach(n => L.push('    - <b>' + flat(n.v) + '</b> ← ' + flat(n.from) + (n.url && /^https?:/.test(n.url) ? ' [원문](' + n.url + ')' : '')));
  } else {
    L.push('- 영상에 통계·금액이 없습니다.');
  }
  L.push('');
  L.push('## 🧭 왜 이 주제');
  L.push('');
  L.push(md(d.why));
  L.push('');
  L.push('## ✅ 올리기 전 확인');
  L.push('');
  L.push('- [ ] 영상 처음부터 끝까지 봤다 — 글자 깨짐·겹침 없음');
  L.push('- [ ] CRM 화면이 흐리게만 나온다 · 주소·고객 이름 없음');
  if ((d.numbers || []).length) L.push('- [ ] 숫자 하나하나 원문 링크를 열어 맞는지 봤다');
  L.push('- [ ] 보험 상품·회사 이야기가 있으면 광고 심의 대상인지 확인했다');
  L.push('- [ ] DM · 카톡 · 연락처로 상담을 받는 글이면 **소속 대리점 준법감시인 사전심의**를 받았다 (금융위 2026-11 · 연락처·카톡 제공은 업무광고)');
  return L.join('\n');
}

module.exports = { build };

if (require.main === module) {
  const [, , f, video, cover] = process.argv;
  if (!f) { console.error('쓰기: node daily-one/page.js <오늘.json> [영상md] [표지md]'); process.exit(2); }
  process.stdout.write(build(JSON.parse(fs.readFileSync(f, 'utf8')), video, cover));
}
