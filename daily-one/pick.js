/* 오늘의 한 개 — 오늘 무엇을 다룰지 고른다.

   node daily-one/pick.js [--date 2026-12-07] [--done done.txt] [--key screen:mikki]

   --done : 이미 다룬 키를 한 줄에 하나씩 적은 파일 (노션 「오늘의 한 개」 표의 「키」 칸에서 받는다)
   --key  : 사람이 정해 준 것이 있으면 그것 (고르지 않는다)

   고르는 법 (같은 날짜면 언제 돌려도 같은 답 — 다시 돌려도 엉뚱한 것이 나오지 않게)
     · 갈래는 날마다 돌아간다: 도움 → 아이디어 → 공유 → 도움 …
     · 공유는 <b>가장 최근 판</b>부터 (새 소식은 늦으면 소식이 아니다)
     · 도움·아이디어는 안 다룬 것 중에서 날짜로 섞어 하나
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

const KINDS = ['도움', '아이디어', '공유'];

function pick(opts) {
  const date = opts.date || kstToday();
  const done = new Set(opts.done || []);
  const list = all();
  if (opts.key) {
    const hit = list.find(x => x.key === opts.key);
    if (!hit) throw new Error('그런 키가 없습니다: ' + opts.key);
    return Object.assign({ date }, hit);
  }
  const day = Math.floor(Date.parse(date + 'T00:00:00Z') / 86400000);
  for (let k = 0; k < KINDS.length; k++) {
    const kind = KINDS[(day + k) % KINDS.length];
    const left = list.filter(x => x.kind === kind && !done.has(x.key));
    if (!left.length) continue;
    let chosen;
    if (kind === '공유') {
      chosen = left[0];                       /* git log 는 최근 것이 먼저 */
    } else {
      const h = s => crypto.createHash('sha1').update(date + '|' + s).digest('hex');
      chosen = left.slice().sort((a, b) => (h(a.key) < h(b.key) ? -1 : 1))[0];
    }
    return Object.assign({ date, left: left.length }, chosen);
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
  console.log(JSON.stringify(pick({ date: arg('date'), key: arg('key'), done }), null, 1));
}
