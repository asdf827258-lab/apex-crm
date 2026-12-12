/* 🎓 금리에서 큰 계약까지 — 1부 37장 + 2부 45장을 한 덱으로 엮는 자 (판 X811)
   사장님 말씀 2026-12-09 「37장을 45장 강의앞에 끼어줘」.

   ★ 장은 <b>새로 쓰지 않습니다.</b> 원본 두 덱의 장을 그대로 잇고, 바꾸는 것은 장 머리의 두 칸뿐입니다 —
     data-part 앞에 「1부 · 」 「2부 · 」 를 붙이고, data-from 에 어디서 왔는지(rt:N · lc:N)를 적습니다.
     원본 — app/재무설계/금리에서_비과세까지_37장.html (지키는 자 check-ratedeck)
            app/재무설계/변액비과세_통합강의_45장.html (지키는 자 check-lecture)
   그래서 원본을 고치면 <b>이것을 다시 돌려야</b> 합니다 — 안 돌리면 check-fullcourse 가 웁니다(같은 장이 두 벌로 갈라지지 않게 · 5번).

   대본 시각은 부마다 0:00 에서 다시 셉니다(1부 84분 · 2부 90분) — 원본 장을 한 글자도 안 바꾸려고 그렇게 둡니다.

   돌리기: node scripts/build-fullcourse.js            → 파일을 씁니다
           node scripts/build-fullcourse.js --check    → 쓰지 않고 지금 파일과 같은지만 봅니다 */
const fs = require('fs');
const D = 'app/재무설계/';
const OUT = D + '금리에서_큰계약까지_82장.html';
const SRC = [
  { k: 'rt', bu: '1부', f: D + '금리에서_비과세까지_37장.html', min: 84, t: '금리 · 연금 · 인구 · 비과세' },
  { k: 'lc', bu: '2부', f: D + '변액비과세_통합강의_45장.html', min: 90, t: '변액 · 비과세 · 큰 계약' }
];
const SEC = /<section class="s[^"]*"[\s\S]*?<\/section>/g;

function partsOf(h){
  const m = h.match(/window\.DECK=\{parts:\[([^\]]*)\]/);
  return m ? m[1].split(',').map(x => x.replace(/'/g, '').trim()) : [];
}

/* 장 머리만 고칩니다 — 본문은 그대로 */
function retag(sec, bu, k, n){
  return sec.replace(/^<section([^>]*)>/, (all, attrs) => {
    let a = attrs.replace(/ data-from="[^"]*"/, '');
    a = a.replace(/data-part="([^"]*)"/, (x, p) => 'data-part="' + bu + ' · ' + p + '"');
    return '<section' + a + ' data-from="' + k + ':' + n + '">';
  });
}

function build(rd){
  rd = rd || (f => fs.readFileSync(f, 'utf8'));
  const got = SRC.map(s => { const h = rd(s.f); return Object.assign({}, s, { secs: h.match(SEC) || [], parts: partsOf(h) }); });
  const total = got.reduce((a, s) => a + s.secs.length, 0);
  const mins = got.reduce((a, s) => a + s.min, 0);
  const parts = [].concat(...got.map(s => s.parts.map(p => s.bu + ' · ' + p)));
  const body = got.map(s => s.secs.map((x, i) => retag(x, s.bu, s.k, i + 1)).join('\n\n')).join('\n\n');
  const head = got.map(s => s.bu + ' ' + s.t + ' ' + s.secs.length + '장 · ' + s.min + '분').join(' → ');
  return `<!DOCTYPE html>
<html lang="ko" data-theme="light" data-skin="blue">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow">
<meta name="color-scheme" content="light">
<title>은행 금리에서 큰 계약까지 — ${total}장 · ${mins}분 · ${head} · 재무 마스터 아카데미</title>
<!-- 🎓 판 X811 · 사장님 말씀 2026-12-09 「37장을 45장 강의앞에 끼어줘」
     ⛔ 손으로 고치지 마십시오 — scripts/build-fullcourse.js 가 원본 두 덱에서 엮어 씁니다.
        장을 고치려면 원본(금리에서_비과세까지_37장.html · 변액비과세_통합강의_45장.html)을 고치고 그 자를 다시 돌리십시오.
     대본 시각은 부마다 0:00 에서 다시 셉니다 · 지키는 자 scripts/check-fullcourse.js -->
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@700;900&display=swap">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<script src="../apex_report_icons.js"></script>
<script src="finacad-core.js"></script>
<link rel="stylesheet" href="finacad-deck.css">
</head>
<body>
<div id="stage"><div id="deck">

${body}

</div></div>
<script>
(function(){
  /* 판 X811 — 이 덱만의 것은 목차 이름 · PPT 꼴 뿐입니다. 장 본문 · 그림 · 넘기기 · 발표자 보기 · 옷은 원본 두 덱 · finacad-core.js · finacad-deck.js 와 한 벌 (5번) */
  window.DECK={parts:[${parts.map(p => "'" + p + "'").join(',')}],brand:'금리에서 큰 계약까지 · 1부 + 2부',chan:'apex-fullcourse',win:'apexFullPv',rail:false};
})();
</script>
<script src="finacad-deck.js"></script>
</body>
</html>
`;
}

module.exports = { build, OUT, SRC, SEC };

if (require.main === module) {
  const html = build();
  if (process.argv.includes('--check')) {
    const now = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
    console.log(now === html ? '같습니다' : '다릅니다 — node scripts/build-fullcourse.js 로 다시 엮으십시오');
    process.exit(now === html ? 0 : 1);
  }
  fs.writeFileSync(OUT, html);
  console.log('썼습니다 — ' + OUT + ' · ' + (html.match(SEC) || []).length + '장');
}
