#!/usr/bin/env node
/* 「설계사의 하루」 — 공감 도구를 한 링크에 쌓는 첫 화면 (인스타 프로필 링크 하나로 다 열리게).
   아티팩트 하나에 파일 여럿: index.html(이 화면) + tools/<날짜>-<이름>.html(그날 도구).
   공유는 한 번만 켜면 뒤에 쌓이는 도구도 같이 열린다 — 날마다 새 아티팩트를 만들면 날마다 공유를 켜야 한다.

   node daily-one/tools/hub.js --add <도구.html> [--from <지난 index.html>] --out <index.html>
     · 도구의 meta(date·key·title·feel)를 읽어 맨 위에 얹는다. 같은 key 가 있으면 바꾼다 (같은 것을 두 번 쌓지 않는다)
     · --from 이 없으면 처음부터
   도구 파일은 아티팩트 안에서 tools/<meta.date>-<key 의 hard: 뒤>.html 로 놓는다 (servedAs 가 그 이름을 알려 준다) */
'use strict';
const fs = require('fs');

function arg(n) { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : null; }
function metaOf(src) {
  const m = src.match(/<script type="application\/json" id="meta">([\s\S]*?)<\/script>/);
  if (!m) throw new Error('도구에 meta 가 없습니다 — daily-one/tools/check.js 를 먼저');
  return JSON.parse(m[1]);
}
function servedAs(meta) { return 'tools/' + meta.date + '-' + meta.key.replace(/^hard:/, '') + '.html'; }
function pastItems(src) {
  const m = src && src.match(/<script type="application\/json" id="data">([\s\S]*?)<\/script>/);
  return m ? JSON.parse(m[1]).items || [] : [];
}
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

function build(items) {
  items = items.slice().sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  const json = JSON.stringify({ items }).replace(/</g, '\\u003c');
  const tpl = fs.readFileSync(__dirname + '/hub.html', 'utf8');
  return tpl.replace('/*DATA*/{"items":[]}', json);
}

module.exports = { build, metaOf, servedAs, pastItems, esc };

if (require.main === module) {
  const add = arg('add'), from = arg('from'), out = arg('out');
  if (!out) { console.error('쓰는 법: node daily-one/tools/hub.js --add <도구.html> [--from <지난 index.html>] --out <index.html>'); process.exit(2); }
  let items = pastItems(from && fs.existsSync(from) ? fs.readFileSync(from, 'utf8') : '');
  if (add) {
    const meta = metaOf(fs.readFileSync(add, 'utf8'));
    const it = { date: meta.date, key: meta.key, title: meta.title, feel: meta.feel, file: servedAs(meta) };
    items = items.filter(x => x.key !== it.key && x.date !== it.date).concat([it]);
    console.error('얹음: ' + it.date + ' 「' + it.title + '」 → ' + it.file);
  }
  fs.writeFileSync(out, build(items));
  console.error('✓ ' + out + ' — 도구 ' + items.length + '개');
  if (process.argv.includes('--keys')) console.log(items.map(x => x.key).join('\n'));
}
