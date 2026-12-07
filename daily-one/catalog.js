/* 오늘의 한 개 — 후보 목록을 뽑는다.

   후보를 <b>여기 손으로 적지 않는다</b> (CLAUDE.md 5번). 앱이 이미 가진 것에서 읽는다.
     ① 화면   — docs/화면목록.json (app/index.html 의 TABS 를 뽑은 것)
     ② 자료   — app/상담자료 · app/재무설계 · app/insight 의 html (제목은 <title>)
     ③ 새 판  — git log 의 「판 Xnnn」 커밋 (최근 45일)

   갈래 셋
     도움     — 화면 하나를 「언제 · 어떻게」 쓰는지      (①)
     아이디어 — 상담자료 하나로 고객 앞에서 무엇을 하나  (②)
     공유     — 이번에 새로 나온 것                       (③)

   쓰기:  node daily-one/catalog.js            → JSON 전체
          node daily-one/catalog.js --count    → 갈래별 수만                         */
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');

function screens() {
  const f = path.join(ROOT, 'docs/화면목록.json');
  if (!fs.existsSync(f)) return [];
  const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  const out = [];
  (j['갈래'] || []).forEach(g => (g.items || []).forEach(i => {
    if (!i || !i.id || i.hide) return;
    out.push({
      key: 'screen:' + i.id, kind: '도움', title: i.title, icon: i.icon || '',
      group: g.group, screen: i.id,
      source: "app/index.html — go('" + i.id + "') / renderTab 의 '" + i.id + "' 갈래",
    });
  }));
  return out;
}

const DECK_DIRS = ['app/상담자료', 'app/재무설계', 'app/insight'];
function decks() {
  const out = [];
  DECK_DIRS.forEach(d => {
    const dir = path.join(ROOT, d);
    if (!fs.existsSync(dir)) return;
    fs.readdirSync(dir).filter(n => /\.html$/.test(n)).forEach(n => {
      const rel = d + '/' + n;
      const head = fs.readFileSync(path.join(dir, n), 'utf8').slice(0, 20000);
      const m = head.match(/<title>([^<]*)/i);
      const title = (m ? m[1] : n.replace(/\.html$/, '')).replace(/&amp;/g, '&').trim();
      if (!title || /목업|데모 [A-Z0-9]|^데모/.test(title)) return;   /* 견본·시안은 고객 앞 자료가 아니다 */
      out.push({ key: 'deck:' + rel, kind: '아이디어', title, icon: '📑', file: rel, source: rel });
    });
  });
  return out;
}

function releases() {
  let log = '';
  try {
    log = execSync('git log --since="45 days ago" --pretty=format:%H%x09%ad%x09%s --date=short', { cwd: ROOT, encoding: 'utf8' });
  } catch (e) { return []; }
  const seen = {};
  const out = [];
  log.split('\n').forEach(line => {
    const [sha, date, subj] = line.split('\t');
    if (!subj) return;
    const m = subj.match(/판 (X\d+)/);
    if (!m || seen[m[1]]) return;
    seen[m[1]] = 1;
    if (/^(Merge|Revert)/i.test(subj)) return;
    if (/^\S*\s*(점검|자 |CI|ci)/.test(subj.replace(/^판 X\d+\s*—\s*/, ''))) return;   /* 자·CI 고침은 설계사 소식이 아니다 */
    out.push({
      key: 'release:' + m[1], kind: '공유', title: subj.replace(/\s*\(#\d+\)\s*$/, ''), icon: '🆕',
      date, sha, source: 'git show ' + sha.slice(0, 10) + '  (커밋 쪽지 + 바뀐 줄) · docs/말씀대장.tsv 의 ' + m[1] + ' 줄',
    });
  });
  return out;
}

function all() { return [].concat(screens(), decks(), releases()); }

module.exports = { all, screens, decks, releases };

if (require.main === module) {
  const list = all();
  if (process.argv.includes('--count')) {
    const c = {};
    list.forEach(x => { c[x.kind] = (c[x.kind] || 0) + 1; });
    console.log(JSON.stringify(c));
  } else {
    console.log(JSON.stringify(list, null, 1));
  }
}
