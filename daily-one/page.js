/* 오늘의 한 개 — 글(JSON)을 노션 페이지 본문(Notion 마크다운)으로 바꾼다.

   node daily-one/page.js <오늘.json> [릴스 마크다운] [표지 마크다운]

   릴스·표지 마크다운은 노션에 파일을 올린 뒤 받은 suggested_markdown 을 그대로 넘긴다.
   비우면 그 자리에 「(릴스 첨부 전)」 이라고 적는다 — 빈 칸을 숨기지 않는다.

   페이지 모양은 매일 같다 (읽는 사람이 어디에 무엇이 있는지 외우게):
     한 줄 → 릴스 → 언제 → 이렇게(단계) → 고객 앞 한마디 → 꼭 지킬 것 → 어디에 있나 → 릴스 올릴 때      */
const fs = require('fs');

const esc = s => String(s == null ? '' : s).replace(/</g, '&lt;').replace(/>/g, '&gt;');
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, ' ');

function build(d, reelMd, coverMd) {
  const u = d.usage || {};
  const L = [];
  L.push('<callout icon="' + (d.icon || '✨') + '" color="blue_bg">');
  L.push('<b>' + esc(String(d.hook).replace(/\*\*/g, '')).replace(/\n/g, ' ') + '</b>');
  L.push('</callout>');
  L.push('');
  L.push('## 🎬 오늘의 릴스');
  L.push('');
  L.push(reelMd || '<span color="gray">(릴스 첨부 전)</span>');
  L.push('');
  if (coverMd) { L.push(coverMd); L.push(''); }
  L.push('## 🕐 언제 쓰나요');
  L.push('');
  L.push(md(u.when));
  L.push('');
  L.push('## ✅ 이렇게 쓰세요');
  L.push('');
  (u.how || []).forEach((s, i) => L.push((i + 1) + '. ' + md(s)));
  L.push('');
  L.push('## 💬 고객 앞에서는 이렇게');
  L.push('');
  (u.talk || []).forEach(s => { L.push('<quote>'); L.push(md(s)); L.push('</quote>'); L.push(''); });
  L.push('## ⚠️ 꼭 지킬 것');
  L.push('');
  L.push('<callout icon="⚠️" color="yellow_bg">');
  L.push(md(u.caution || d.caution));
  L.push('</callout>');
  L.push('');
  L.push('## 📍 어디에 있나요');
  L.push('');
  L.push('- 앱에서: ' + md(u.where || d.title));
  L.push('- 근거: `' + String(d.source).replace(/`/g, "'") + '`');
  if ((d.numbers || []).length) {
    L.push('- 이 글의 숫자는 모두 아래에서 왔습니다');
    d.numbers.forEach(n => L.push('    - ' + md(n.v) + ' ← ' + md(n.from)));
  }
  L.push('');
  L.push('## 📲 릴스 올릴 때');
  L.push('');
  L.push('<toggle>');
  L.push('캡션 · 해시태그 (눌러서 복사)');
  L.push('');
  L.push('```plain text');
  L.push(String(d.caption).replace(/`/g, "'"));
  L.push('');
  L.push((d.hashtags || []).map(h => (h[0] === '#' ? h : '#' + h)).join(' '));
  L.push('```');
  L.push('');
  L.push('음악은 인스타그램에서 고르십시오 — 영상은 소리 없이 만들었습니다.');
  L.push('</toggle>');
  return L.join('\n');
}

module.exports = { build };

if (require.main === module) {
  const [, , f, reel, cover] = process.argv;
  if (!f) { console.error('쓰기: node daily-one/page.js <오늘.json> [릴스md] [표지md]'); process.exit(2); }
  process.stdout.write(build(JSON.parse(fs.readFileSync(f, 'utf8')), reel, cover));
}
