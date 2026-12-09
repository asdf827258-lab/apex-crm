/* 오늘의 한 개 — 오늘 무엇을 다룰지 고른다.

   node daily-one/pick.js [--date 2026-12-07] [--done done.txt] [--key screen:mikki] [--only 화법,정보]

   --done : 이미 다룬 키를 한 줄에 하나씩 적은 파일 (노션 「오늘의 한 개」 표의 「키」 칸에서 받는다)
   --key  : 사람이 정해 준 것이 있으면 그것 (고르지 않는다)
   --only : 이 갈래에서만 — 「오늘의 한 조각」(piece.js)은 --only 확신 (실전화법서의 주제별 장)

   고르는 법 (같은 날짜면 언제 돌려도 같은 답 — 다시 돌려도 엉뚱한 것이 나오지 않게)
     · 날마다 공감 (hard.json 의 힘든 하루 하나 — 릴스 + 도구). 맛보기·확신·화법·정보·트렌드는 --only 로만
     · 맛보기는 짝수 차례엔 <b>가장 최근 판</b>, 홀수 차례엔 화면 (새 기능과 오래된 좋은 기능을 번갈아)
     · 정보·화법은 안 다룬 것 중에서 날짜로 섞어 하나
     · 트렌드는 목록이 없다 — {kind:'트렌드', key:null} 을 내고, 그날 검색으로 정한다 (RUN.md)
     · 그 갈래가 바닥나면 다음 갈래로 넘어간다                                   */
const fs = require('fs');
const crypto = require('crypto');
const { all } = require('./catalog');

function arg(name) {
  const i = process.argv.indexOf('--' + name);
  return i > 0 ? process.argv[i + 1] : null;
}

function kstToday() {
  const d = new Date(Date.now() + 9 * 3600 * 1000);
  return d.toISOString().slice(0, 10);
}

/* 사장님 말씀 (2026-12-08) 「정보가 아니라 확신을 줄 수 있는 컨텐츠를 계속 만들자」 — 정보·트렌드를 빼고 확신을 두 번 */
/* 사장님 말씀 (2026-12-09) 「지식전달이 아니라, 정말 설계사의 힘든 부분들을 공유하고 공감」 — 날마다 공감 (릴스 + 도구). 다른 갈래는 --only 로만 */
const KINDS = ['공감'];

function pick(opts) {
  const date = opts.date || kstToday();
  const done = new Set(opts.done || []);
  const list = all();
  if (opts.key) {
    const hit = list.find(x => x.key === opts.key);
    if (!hit) throw new Error('그런 키가 없습니다: ' + opts.key);
    return Object.assign({}, hit, { date });
  }
  const day = Math.floor(Date.parse(date + 'T00:00:00Z') / 86400000);
  const kinds = opts.only || KINDS;   /* --only 면 그 갈래끼리 돈다 (한 조각은 --only 확신) */
  for (let k = 0; k < kinds.length; k++) {
    const kind = kinds[(day + k) % kinds.length];
    if (kind === '트렌드') return { date, kind, key: null, title: '이번 주 업계 소식', icon: '📰', source: '그날 검색 (RUN.md 2단계)' };
    let left = list.filter(x => x.kind === kind && !done.has(x.key));
    if (!left.length) continue;
    const h = s => crypto.createHash('sha1').update(date + '|' + s).digest('hex');
    let chosen;
    if (kind === '맛보기') {
      const rel = left.filter(x => /^release:/.test(x.key)), scr = left.filter(x => /^screen:/.test(x.key));
      const turn = Math.floor(day / KINDS.length) % 2;
      chosen = (turn === 0 && rel.length) ? rel[0]
        : scr.length ? scr.slice().sort((a, b) => (h(a.key) < h(b.key) ? -1 : 1))[0] : rel[0];
    } else {
      chosen = left.slice().sort((a, b) => (h(a.key) < h(b.key) ? -1 : 1))[0];
    }
    return Object.assign({}, chosen, { date, left: left.length });   /* 판의 커밋 날짜(made)가 오늘 날짜를 덮지 않게 */
  }
  throw new Error('다룰 것이 더 없습니다 — 모두 다뤘습니다.');
}

module.exports = { pick, kstToday };

if (require.main === module) {
  const doneFile = arg('done');
  const done = doneFile && fs.existsSync(doneFile)
    ? fs.readFileSync(doneFile, 'utf8').split(/\r?\n/)
        .map(s => s.trim().replace(/\\(.)/g, '$1'))   /* 노션이 「demo\_curve」 처럼 _ 앞에 \ 를 붙여 돌려준다 */
        .filter(Boolean) : [];
  const only = arg('only') ? arg('only').split(',').map(s => s.trim()) : null;
  console.log(JSON.stringify(pick({ date: arg('date'), key: arg('key'), done, only }), null, 1));
}
