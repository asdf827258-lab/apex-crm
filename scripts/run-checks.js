/* <b>점검을 나눠 돌린다 — CI 를 한 줄에서 여러 줄로.</b>

   점검이 133가지가 되면서 CI 한 판이 <b>22분</b>이 됐습니다. 세션을 여럿
   돌려도 PR 마다 22분씩 서니, 사람을 늘려도 빨라지지 않았습니다.
   ("카테고리가 많은데 이 세션에서만 고치면 속도가 너무 느리고")

   그래서 <b>목록을 파일로 빼고</b>(scripts/checks.tsv) CI 가 그것을 <b>여섯
   갈래로 나눠</b> 동시에 돌립니다. 22분 → 5~6분.

   덤으로 <b>부딪히는 자리 하나가 없어집니다.</b> 새 점검을 넣을 때 여태
   .github/workflows/check.yml 을 고쳐야 했고, 세션이 여럿이면 거기서
   매번 부딪혔습니다. 이제는 checks.tsv 맨 끝에 <b>한 줄</b>만 붙입니다.

   쓰는 법
     node scripts/run-checks.js --group fast      브라우저 없는 것만
     node scripts/run-checks.js --plan            갈래가 몇 개여야 하나 (CI 가 이것을 읽습니다)
     node scripts/run-checks.js --shard 2/14      web 점검을 열넷으로 나눈 2번째
     node scripts/run-checks.js --list            무엇이 어디로 가는지만 본다
     node scripts/run-checks.js --only twins,nav  이름에 그 글자가 든 것만 (내 컴퓨터용)

   나누는 방법은 <b>번갈아(round-robin)</b>입니다. 앞에서부터 뭉텅이로
   자르면 느린 것끼리 한 갈래에 몰려 그 갈래만 오래 걸립니다.           */
const fs = require('fs'), path = require('path'), cp = require('child_process');

/* 🚫 판 X1210 — 점검은 <b>바깥을 못 봅니다</b>. 사장님 규칙 「점검이 진짜 서버를 읽지 않는다」.
   재어 보니 브라우저를 띄우는 자 580개 중 114개가 안 막고 있었고, 그 가운데 여럿이
   <b>진짜 Supabase</b>(miakdhxtqofpndtlyzxa)를 불렀습니다 — 한 판이 745가지라 돌 때마다 한도를 깎습니다 (7번).
   ★ 막는 고은 <b>여기 하나</b>입니다 — 점검 114개를 하나씩 고치지 않습니다 (5번).
   빠져나가는 길은 점검 파일 안에 「바깥봄OK」 주석 한 줄 (scripts/lib-seal.js 머리글). */
const SEAL = (process.env.APEX_SEAL === 'off') ? {} : {
  APEX_SEAL: process.env.APEX_SEAL || 'block',
  /* ⚠ <b>절대 경로로 적습니다.</b> 상대 경로로 적었더니, 임시 저장소를 지어
     거기서 자식 node 를 띄우는 점검(check-planno)이 그 파일을 못 찾아 <b>시작도 못 하고</b> 끊겼습니다. */
  NODE_OPTIONS: ((process.env.NODE_OPTIONS || '') + ' --require ' + require('path').join(__dirname, 'lib-seal.js')).trim(),
};

const ROOT = path.resolve(__dirname, '..');
const LIST = path.join(__dirname, 'checks.tsv');

function readList() {
  const raw = fs.readFileSync(LIST, 'utf8').split('\n');
  const out = [];
  raw.forEach((line, i) => {
    const t = line.replace(/\r$/, '');
    if (!t.trim() || t.trim().charAt(0) === '#') return;
    const p = t.split('\t');
    if (p.length < 3) {
      console.error('✗ checks.tsv ' + (i + 1) + '줄 — 탭으로 세 칸이어야 합니다: ' + t.slice(0, 60));
      process.exit(2);
    }
    const kind = p[0].trim();
    if (kind !== 'fast' && kind !== 'web') {
      console.error('✗ checks.tsv ' + (i + 1) + '줄 — 갈래는 fast 나 web 입니다: ' + kind);
      process.exit(2);
    }
    out.push({ kind: kind, name: p[1].trim(), cmd: p.slice(2).join('\t').trim(), line: i + 1 });
  });
  return out;
}

/* ⏱ <b>한 갈래에 브라우저 점검 몇 개까지</b> — 이 한 줄이 갈래 수를 정합니다 (판 X1131).
   여태 갈래가 <b>여섯으로 못 박혀</b> 있었습니다. 점검이 133가지일 때 정한 수인데 556가지가 되자
   한 갈래에 93개가 몰려 <b>24분</b>이 걸렸고, job 제한(25분)에 닿아 「취소됨」 이 났습니다
   (2026-12-22 · main 과 #1229 의 화면 점검 1번 갈래가 둘 다 92/93 에서 잘림).
   이제 CI 가 <b>--plan</b> 으로 갈래 수를 물어 그만큼 띄웁니다 — 점검이 늘면 갈래도 저절로 늡니다.
   한 개에 평균 15초쯤이라 40개면 10분 남짓 · 준비 2분을 더해도 25분 제한의 절반입니다. */
const PER_SHARD = 40;

const argv = process.argv.slice(2);
const argOf = (k) => { const i = argv.indexOf(k); return i >= 0 ? (argv[i + 1] || '') : ''; };

const all = readList();
let pick = all, label = '전부';

if (argv.indexOf('--plan') >= 0) {
  /* CI 가 갈래 수를 묻는 자리 — check.yml 은 수를 적지 않고 이것을 읽습니다 (5번 · 한 곳만 안다) */
  const web = all.filter(x => x.kind === 'web').length;
  const n = Math.max(1, Math.ceil(web / PER_SHARD));
  const shards = Array.from({ length: n }, (_, k) => k + 1);
  console.log('브라우저 점검 ' + web + '가지 → ' + n + '갈래 (한 갈래 ' + PER_SHARD + '개까지)');
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, 'n=' + n + '\nshards=' + JSON.stringify(shards) + '\n');
  process.exit(0);
}

if (argv.indexOf('--group') >= 0) {
  const g = argOf('--group');
  pick = all.filter(x => x.kind === g);
  label = g === 'fast' ? '브라우저 없는 점검' : '브라우저 점검';
} else if (argv.indexOf('--shard') >= 0) {
  const m = /^(\d+)\/(\d+)$/.exec(argOf('--shard'));
  if (!m) { console.error('✗ --shard 는 2/6 처럼 씁니다'); process.exit(2); }
  const i = +m[1], n = +m[2];
  if (i < 1 || i > n) { console.error('✗ --shard 번호가 범위 밖입니다'); process.exit(2); }
  /* 브라우저 점검만 나눈다 — fast 는 따로 한 판에 다 돈다 */
  const web = all.filter(x => x.kind === 'web');
  pick = web.filter((_, k) => (k % n) === (i - 1));
  label = '브라우저 점검 ' + i + '/' + n + '갈래';
} else if (argv.indexOf('--only') >= 0) {
  const words = argOf('--only').split(',').map(s => s.trim()).filter(Boolean);
  pick = all.filter(x => words.some(w => x.cmd.indexOf(w) >= 0 || x.name.indexOf(w) >= 0));
  label = '「' + words.join(' · ') + '」 가 든 점검';
}

if (argv.indexOf('--list') >= 0) {
  console.log(label + ' — ' + pick.length + '가지');
  pick.forEach((x, i) => console.log('  ' + String(i + 1).padStart(3) + '. [' + x.kind + '] ' + x.name));
  process.exit(0);
}

if (!pick.length) {
  console.log('돌릴 점검이 없습니다 (' + label + '). checks.tsv 를 확인하십시오.');
  process.exit(0);
}

console.log('══ ' + label + ' — ' + pick.length + '가지 ══\n');
const t0 = Date.now();
const failed = [];
pick.forEach((x, i) => {
  const head = '[' + (i + 1) + '/' + pick.length + '] ' + x.name;
  const s = Date.now();
  try {
    /* ⏱ 자 하나가 <b>8분을 넘기면 그 자의 빨간불</b>로 적습니다 (판 X399). 여태는 하나가 멈추면
       갈래 전체가 25분에 잘려 「취소됨」 만 남고 <b>어느 자가 멈췄는지</b> 안 남았습니다 (8번). */
    const out = cp.execSync(x.cmd, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 480000,
      env: Object.assign({}, process.env, { PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD: '1' }, SEAL) });
    console.log('✓ ' + head + '  (' + Math.round((Date.now() - s) / 1000) + '초)');
    void out;
  } catch (e) {
    const body = ((e.stdout || '') + (e.stderr || '')).replace(/\n+$/, '');
    console.log('✗ ' + head + '  (' + Math.round((Date.now() - s) / 1000) + '초)');
    console.log('   └ ' + x.cmd);
    /* 왜 틀렸는지 <b>그 자리에서</b> 보여 준다 — 로그를 따로 뒤지지 않게.
       ★★ <b>운 줄을 먼저 모아 적습니다</b> (판 X345 · 2026-11-05).
         여태 <b>마지막 40줄만</b> 남겼는데, 긴 자(check-deck5 는 60줄이 넘습니다)는
         <b>빨간 줄이 그 40줄 앞</b>에 있어 <b>무엇이 울었는지 로그에 안 남았습니다.</b>
         실제로 이 판에서 CI 가 울었는데 까닭을 로그에서 못 찾았습니다 — 자는
         울렸는데 <b>무엇이</b> 인지를 안 알려 주면 반쪽입니다 (8번). */
    const 운줄 = body.split('\n').filter(l => l.indexOf('✗') >= 0);
    if (운줄.length) {
      console.log('   ├ 운 줄 ' + 운줄.length + '개 —');
      운줄.slice(0, 20).forEach(l => console.log('   │✗' + l.replace(/✗/, '')));
      console.log('   ├ 그리고 끝 40줄 —');
    }
    body.split('\n').slice(-40).forEach(l => console.log('   │ ' + l));
    console.log('');
    /* 📌 CI 에서는 <b>주석(annotation)</b>으로도 남깁니다 (판 X399) — 로그는 로그인해야 보이지만
       주석은 PR 의 Checks 화면과 공개 API 에 그대로 뜹니다. 무엇이 울었는지 바로 보입니다. */
    if (process.env.GITHUB_ACTIONS) {
      const 첫 = (운줄[0] || (e.killed ? '8분을 넘겨 멈췄습니다' : '') ||
                  body.split('\n').filter(l => /Error/.test(l))[0] || body.split('\n').slice(-1)[0] || '').replace(/[\r\n%]/g, ' ').trim().slice(0, 300);
      console.log('::error title=✗ ' + x.cmd.replace(/[\r\n:,]/g, ' ') + '::' + 첫);
    }
    failed.push(x);
  }
});

const mins = ((Date.now() - t0) / 60000).toFixed(1);
console.log('\n──────────────────────────────');
if (failed.length) {
  console.log('✗ ' + failed.length + '가지 빨간불 (' + mins + '분)');
  failed.forEach(x => console.log('   · ' + x.name + '  —  ' + x.cmd));
  process.exit(1);
}
console.log('✓ ' + pick.length + '가지 모두 통과 (' + mins + '분)');
