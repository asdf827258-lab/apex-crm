/* 오늘의 한 개 — 후보 목록을 뽑는다. (밖으로 내는 홍보 콘텐츠의 「재료」)

   후보를 <b>여기 손으로 적지 않는다</b> (CLAUDE.md 5번). 앱이 이미 가진 것에서 읽는다.
     ① 화면   — docs/화면목록.json (app/index.html 의 TABS 를 뽑은 것)
     ② 새 판  — git log 의 「판 Xnnn」 커밋 (최근 45일)
     ③ 자료   — app/상담자료 · app/재무설계 · app/insight 의 html (제목은 <title>)
     ④ 화법   — 화법 책 두 권의 장 제목

   갈래 넷 (밖에서 보이는 이름)
     맛보기 — CRM 의 좋은 기능을 「결과만」 감칠맛 나게. 화면은 흐리게, 한 칸만   (① ②)
     정보   — 설계사가 궁금해할 사실 · 공신력 있는 기관 통계 (자료의 주제를 실마리로) (③)
     화법   — 고객 앞 한마디를 ✗ → ✓ 로                                          (④)
     트렌드 — 이번 주 업계 소식 (목록 없음 — 그날 검색해서 찾는다. RUN.md 2단계)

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
      key: 'screen:' + i.id, kind: '맛보기', title: i.title, icon: i.icon || '',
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
      out.push({ key: 'deck:' + rel, kind: '정보', title, icon: '📑', file: rel, source: rel });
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
      key: 'release:' + m[1], kind: '맛보기', title: subj.replace(/\s*\(#\d+\)\s*$/, ''), icon: '🆕',
      made: date, sha, source: 'git show ' + sha.slice(0, 10) + '  (커밋 쪽지 + 바뀐 줄) · docs/말씀대장.tsv 의 ' + m[1] + ' 줄',
    });
  });
  return out;
}

/* 화법 — 책의 장 제목 하나가 한 편. 책 자체의 안내 장(목차·읽는 법·사용설명서…)은 뺀다 */
const TALK_FILES = ['app/재무설계/돈의전문가_상담화법_한장.html', 'app/재무설계/실전화법서.html'];
const TALK_SKIP = /목차|읽는 법|사용설명서|입력 순서|화면 조작|첨부|시간 배분|이 책|이 순서로|외워야|단계$|스크랩|검색 키워드|체크리스트/;
function talks() {
  const out = [], seen = {};
  TALK_FILES.forEach(rel => {
    const f = path.join(ROOT, rel);
    if (!fs.existsSync(f)) return;
    const src = fs.readFileSync(f, 'utf8');
    const re = /<h[23][^>]*>([^<]{6,80})</g;
    let m;
    while ((m = re.exec(src))) {
      const t = m[1].replace(/&amp;/g, '&').trim();
      if (TALK_SKIP.test(t) || /[{}+']/.test(t) || seen[t]) continue;
      seen[t] = 1;
      out.push({ key: 'talk:' + rel + '#' + t.slice(0, 24), kind: '화법', title: t, icon: '💬', file: rel, source: rel + ' 의 「' + t + '」 장' });
    }
  });
  return out;
}

/* 확신 — 고객이 스스로 「필요하네요」 하게 만드는 한 조각(piece.js)과 영상의 주제. 실전화법서 목차의 「주제별 화법 · 풀 스크립트」 묶음이
   그대로 주제 목록이다 (암 · 뇌·심 · 재가급여 · 간병인 · 연금 …). 손으로 적은 목록 없음 — 책에 장이 늘면 주제도 는다 */
const TOPIC_FILE = 'app/재무설계/실전화법서.html';
function topics() {
  const f = path.join(ROOT, TOPIC_FILE);
  if (!fs.existsSync(f)) return [];
  const src = fs.readFileSync(f, 'utf8');
  const i = src.indexOf('주제별 화법 · 풀 스크립트</h4>');
  if (i < 0) return [];
  const seg = src.slice(i, src.indexOf('<h4', i + 10) > 0 ? src.indexOf('<h4', i + 10) : i + 6000);
  const out = [];
  const re = /<a href="#(c\d+)"[^>]*><i>\d+<\/i><span>([^<]+)<small>([^<]*)<\/small>/g;
  let m;
  while ((m = re.exec(seg))) {
    const t = m[2].replace(/&amp;/g, '&').trim();
    out.push({ key: 'topic:' + TOPIC_FILE + '#' + m[1], kind: '확신', title: t.replace(/\s*화법$/, ''), sub: m[3].trim(),
      icon: '🧩', file: TOPIC_FILE, anchor: m[1], source: TOPIC_FILE + ' #' + m[1] + ' 「' + t + '」 장 · 같은 주제의 상담자료(app/상담자료/demo_*.html)' });
  }
  return out;
}

/* 공감 — 설계사의 힘든 하루 (사장님 말씀 2026-12-09 「지식전달이 아니라, 정말 설계사의 힘든 부분들을 공유하고 공감할수 있도록해」).
   목록은 daily-one/hard.json 한 곳 — 하루에 하나: 릴스(그 장면에 공감) + 작은 도구(그 순간에 손에 쥐는 것) */
function hardships() {
  const f = path.join(__dirname, 'hard.json');
  if (!fs.existsSync(f)) return [];
  return (JSON.parse(fs.readFileSync(f, 'utf8')).list || []).map(h => ({ key: h.key, kind: '공감', title: h.title, sub: h.scene,
    tool: h.tool, icon: '🫂', source: 'daily-one/hard.json 「' + h.title + '」 — 장면: ' + h.scene }));
}

/* 맛보기는 새 판을 먼저 (새 소식은 늦으면 소식이 아니다) — 그래서 releases 를 screens 앞에 둔다 */
function all() { return [].concat(hardships(), releases(), screens(), decks(), talks(), topics()); }

module.exports = { all, screens, decks, releases, talks, topics, hardships };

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
