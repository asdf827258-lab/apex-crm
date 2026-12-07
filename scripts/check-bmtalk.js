/* ══ 🙋 캐릭터 말풍선 · 자간 한 벌 · 숨긴 메뉴 0 (판 X712) ═══════════════════

   사장님 말씀 (2026-12-03) 「<b>자간 모두 맞추고, AI가 만든티가 너무나,
   사람이 알려주고 캐릭터 알람 말풍선</b>을 만들어서 각 메뉴 테마에서 각각
   <b>지금 무엇을 하면 그 다음 뭐하면 좋을지</b> 알람을 띄워 <b>그 메뉴옆에</b>
   그리고 <b>메뉴 숨기지말고 다 보여주고 칸 재배치해</b>」.

   ── 손대기 전에 재어 본 것 ──────────────────────────────────────────
     · 자간이 <b>열여덟 가지</b> — ba.html 아홉 · ba-*.js 열, em 과 px 를 섞어서
       (-1px · -.4px · -.3px). px 는 글자가 커져도 안 따라 커집니다.
       실제로 칠해진 값은 normal 90곳 · -0.13px · -0.6px · -0.3px 로 규칙이 없었습니다.
     · 「⋯ 더보기」 뚜껑 안에 <b>여섯</b>이 가려 있었습니다 — 눌러 열지 않으면
       있는 줄도 모릅니다.
     · 붙박이 위 띠가 폰에서 <b>271px</b>(화면의 29%)를 늘 먹었습니다.
     · 「지금 뭘 하면 되나」 를 말해 주는 자리가 <b>한 곳도</b> 없었습니다.

   ── 이 자가 지키는 것 ───────────────────────────────────────────────
     [1] 자간 — 날 값(px·em)이 <b>흩어져 있지 않나</b> · 눈금은 한 곳인가
     [2] 다른 문서(덱 · 분리자료 종이)의 <b>비춘 눈금이 어긋나지 않았나</b>
     [3] 화면에 칠해진 자간에 <b>normal 이 없나</b> (단추·입력칸 포함)
     [4] 🙋 말풍선이 <b>네 걸음 옆</b>과 <b>📚 보는 자료 옆</b> 둘 다 서나
     [5] 말풍선이 <b>지어내지 않나</b> — 나이·계약 수를 바꾸면 말이 따라 바뀌나
     [6] 얼굴이 <b>직접 그린 SVG</b> 인가 (사진·바깥 그림 0) ·
         자비스 HUD 의 <b>눈금 테</b>가 있나 · <b>44px 아래로 안 줄었나</b> (판 X735)
     [7] <b>숨긴 단추 0개</b> · 뚜껑 상자 0개
     [8] 묶음마다 <b>이름표</b>가 있고 한 묶음에 몰리지 않았나
     [9] 붙박이 띠가 <b>가벼워졌나</b> (폰)
    [10] 13px · 44px 바닥 · 대비 4.5 · 콘솔 조용 · 서버 요청 0
    [11] 인쇄에 말풍선·묶음이 안 따라 나오나
                                                                       */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = path.resolve(__dirname, '..');
const BA = fs.readFileSync(path.join(ROOT, 'app/ba.html'), 'utf8');

const bad = [], say = [];
const fail = (s) => bad.push(s);

/* ── [1] 자간 눈금은 한 곳 · 날 값이 흩어져 있지 않나 ── */
const LADDER = (BA.match(/--ls[0-9w]\s*:\s*-?\.?[0-9.]+em/g) || []);
if (LADDER.length < 7) fail('[1] 자간 눈금이 ' + LADDER.length + '가지뿐입니다 — ba.html :root 에 일곱(--ls1~6 · --lsw)이 있어야 합니다');
const FILES = ['app/ba.html', 'app/ba-brainq.js', 'app/ba-steps.js', 'app/ba-one.js', 'app/ba-edit.js',
  'app/ba-pd.js', 'app/ba-art.js', 'app/ba-kakao.js', 'app/ba-ask.js', 'app/ba-xl.js'];
let raw = [];
FILES.forEach((f) => {
  const p = path.join(ROOT, f);
  if (!fs.existsSync(p)) return;
  const t = fs.readFileSync(p, 'utf8');
  (t.match(/letter-spacing\s*:\s*(-?[0-9.]+(?:em|px)|normal)/g) || []).forEach((m) => {
    /* .show 를 되돌리는 한 줄만 normal 이 허용됩니다 — 고객 화면은 안 건드립니다 */
    if (/normal/.test(m) && f === 'app/ba.html') return;
    raw.push(f + ' → ' + m);
  });
});
if (raw.length) fail('[1] 자간을 <b>날 값으로 적은 자리 ' + raw.length + '곳</b>이 남았습니다 — 눈금(var(--ls…))을 쓰십시오: ' + raw.slice(0, 3).join(' · '));
else say.push('자간 날 값 0곳 — 눈금 ' + LADDER.length + '가지가 한 곳에');

/* ── [2] 다른 문서에 비춘 눈금이 어긋나지 않았나 ── */
const want = {};
LADDER.forEach((m) => { const a = m.split(':'); want[a[0].trim()] = a[1].trim(); });
['app/ba-pd.js', 'app/ba-art.js'].forEach((f) => {
  const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
  const got = {};
  (t.match(/--ls[0-9w]\s*:\s*-?\.?[0-9.]+em/g) || []).forEach((m) => { const a = m.split(':'); got[a[0].trim()] = a[1].trim(); });
  const miss = Object.keys(want).filter((k) => got[k] !== want[k]);
  if (miss.length) fail('[2] ' + f + ' 의 비춘 눈금이 <b>ba.html 과 다릅니다</b> — ' +
    miss.map((k) => k + ':' + (got[k] || '없음') + '(원본 ' + want[k] + ')').join(' · '));
});
if (!bad.length) say.push('다른 문서 둘(덱 · 분리자료 종이)의 비춘 눈금이 원본과 같습니다');

/* ── [6] 얼굴이 직접 그린 SVG 인가 ── */
const FACE = (BA.match(/function bmFace\(\)\{[\s\S]*?\n\}/) || [''])[0];
if (!FACE) fail('[6] bmFace() 를 못 찾았습니다');
else {
  if (!/<svg/.test(FACE)) fail('[6] 얼굴이 SVG 가 아닙니다');
  /* ⚠ 판 X716 — 이 줄이 <b>헛것을 잡았습니다.</b> 얼굴을 둥글게 깎으려고
     <b>clip-path="url(#bmClip)"</b> 을 넣었는데, url( 만 보고 「밖에서 받은 그림」 이라
     울었습니다. <b>url(#…) 은 제 안을 가리키는 것</b>이지 밖이 아닙니다.
     지키려는 것은 「밖에서 그림을 끌어다 쓰지 않나」 입니다 — 거기에 맞게 좁힙니다.
     ⚠ 느슨하게 푸는 것이 아닙니다 — url(http…) · url(….png) 은 그대로 쏵니다 (8번). */
  if (/<image|url\((?!#)|\.png|\.jpg|https?:/i.test(FACE)) fail('[6] 얼굴에 <b>바깥 그림</b>이 섞였습니다 — 직접 그립니다 (9번)');
  const n = (FACE.match(/<(circle|path|rect|line|ellipse)/g) || []).length;
  if (n < 4) fail('[6] 얼굴이 도형 ' + n + '개뿐입니다 — 사람으로 안 보입니다');
  else say.push('얼굴은 직접 그린 SVG 도형 ' + n + '개');
  /* 판 X735 — 자비스(app/apex-map.html 의 HUD)에서 <b>꼴</b>을 가져왔다는 증거.
     눈금 테(stroke-dasharray)와 쓸고 가는 호가 그것입니다. 이 둘이 빠지면 그냥 로봇입니다. */
  if (!/stroke-dasharray/.test(FACE)) fail('[6] 얼굴에 자비스 HUD 의 <b>눈금 테</b>가 없습니다 (판 X735)');
}

const srv = http.createServer((rq, rs) => {
  let p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  let f = path.join(ROOT, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': /\.js$/.test(f) ? 'text/javascript; charset=utf-8' : 'text/html; charset=utf-8' });
  fs.createReadStream(f).pipe(rs);
});

(async () => {
  await new Promise((r) => srv.listen(0, r));
  const port = srv.address().port;
  const br = await chromium.launch({ args: ['--no-sandbox'] });
  const errs = [], out = [];

  for (const W of [430, 1280]) {
    const pg = await br.newPage({ viewport: { width: W, height: 932 } }); await pg.addInitScript(() => { window.BA_UI = 'pro'; });   /* 판 X746 — 이 자는 예전 네 걸음(자세히) 화면을 잽니다 · 작업대는 check-bawork */
    pg.on('pageerror', (e) => errs.push(W + 'px ' + String(e).slice(0, 110)));
    pg.on('console', (m) => { if (m.type() !== 'error') return; const t = m.text();
      if (/ERR_FAILED|ERR_BLOCKED|Failed to load resource/.test(t)) return; errs.push(W + 'px 콘솔 ' + t.slice(0, 110)); });
    /* ⚠ 처음에 바깥 요청을 <b>전부</b> 셌더니 <b>글꼴(Pretendard)</b>이 걸려 울었습니다.
       7번이 막는 것은 <b>자료를 되풀이 받는 것</b>이지 글꼴이 아닙니다 — 글꼴은 이 앱이
       처음부터 쓰던 것이고 이 판에서 더한 것이 아닙니다. 헛것을 잡는 자는 안 잡는
       자보다 나쁩니다 (8번). <b>자료를 부르는 것만</b> 셉니다. */
    await pg.route('**://**', (r) => { const u = r.request().url();
      if (u.indexOf('127.0.0.1:' + port) >= 0) return r.continue();
      /* ⚠ 판 X718 — 글꼴 주소를 <b>확장자</b>로만 걸러 두었는데, 구글 폰트는
         「/css2?family=…」 라 <b>css2</b> 입니다(확장자가 아닙니다). 그래서 제목 명조를
         받는 주소가 「바깥 부름」 으로 걸렸습니다 — 앱이 아니라 자가 틀린 것입니다 (8번).
         ★ 넓히되 <b>느슨하게는 안 합니다</b> — 글꼴 두 주소만 더 받고, 그 밖의
           바깥 부름은 여전히 그대로 걸립니다. 돈의길 덱이 쓰는 바로 그 주소입니다. */
      const FONTSRV = /^https:\/\/fonts\.(googleapis|gstatic)\.com\//i;
      if (!FONTSRV.test(u) && !/\.(woff2?|ttf|otf|css)(\?|$)/i.test(u)) out.push(u.slice(0, 60));
      return r.abort(); });
    await pg.goto('http://127.0.0.1:' + port + '/app/ba.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForTimeout(1200);

    /* [5] 빈 화면 — 나이도 계약도 없을 때 무엇을 말하나 */
    const empty = await pg.evaluate(async () => {
      localStorage.clear(); S = load(); S.step = 1; save(); render();
      await new Promise((r) => setTimeout(r, 700));
      const t = document.getElementById('bmTalk');
      return (t && t.textContent || '').replace(/\s+/g, ' ').trim();
    });
    if (!/① 고객|나이/.test(empty)) fail('[5] ' + W + 'px 빈 화면에서 말풍선이 「① 고객 · 나이」 를 안 말합니다 — ' + empty.slice(0, 50));

    const o = await pg.evaluate(async () => {
      const w = (m) => new Promise((r) => setTimeout(r, m));
      doSample(); go('edit'); await w(900); window.scrollTo(0, 0); await w(250);
      const vis = (e) => e && e.offsetParent !== null;
      const talk = document.getElementById('bmTalk'), doc = document.getElementById('bmDoc');
      const grp = [].slice.call(document.querySelectorAll('.bgs .bg'));
      const ls = {};
      [].forEach.call(document.querySelectorAll('*'), (e) => {
        if (!e.offsetParent || !e.textContent.trim() || e.children.length) return;
        if (e.closest('.show')) return;                 /* 고객 화면은 안 건드립니다 */
        const v = getComputedStyle(e).letterSpacing; ls[v] = (ls[v] || 0) + 1;
      });
      const small = [].slice.call(document.querySelectorAll('*')).filter((e) => {
        if (!e.offsetParent || !e.textContent.trim() || e.children.length) return false;
        return parseFloat(getComputedStyle(e).fontSize) < 13; });
      const tap = [].slice.call(document.querySelectorAll('button,a,input,select,textarea,summary'))
        .filter((e) => { if (!e.offsetParent) return false; const r = e.getBoundingClientRect();
          return r.height > 0 && r.height < 44; });
      return {
        talk: (talk && talk.textContent || '').replace(/\s+/g, ' ').trim(),
        talkVis: vis(talk), talkSvg: !!(talk && talk.querySelector('svg')),
        doc: (doc && doc.textContent || '').replace(/\s+/g, ' ').trim(),
        docVis: vis(doc), docSvg: !!(doc && doc.querySelector('svg')),
        /* 말풍선이 걸음 <b>앞(위)</b>에 서지 않나.
           ⚠ 처음에 <b>윗변끼리</b> 견줬다가 <b>헛것을 잡았습니다</b> — 넓은 창에서는
             말풍선이 걸음 <b>옆에 나란히</b> 서는데, 띠가 가운데 정렬이라 말풍선이
             더 높으면 윗변이 걸음보다 <b>위</b>가 됩니다. 옆에 선 것을 「앞에 섰다」 로
             읽었습니다 (8번).
           ★ 「앞에 섰다」 는 <b>한 줄 위에 통째로</b> 있다는 뜻입니다 — 그러면 말풍선의
             <b>아랫변</b>이 걸음의 <b>윗변</b>보다 위에 있습니다. 그렇게 잽니다.
             옆에 나란히 서면 세로로 겹치므로 통과합니다. */
        after: (function () { const n = document.querySelector('.bsteps'), t = talk;
          if (!n || !t) return null; const a = n.getBoundingClientRect(), b = t.getBoundingClientRect();
          /* 세로로 겹치면 <b>같은 줄</b> — 그때는 말풍선이 걸음 <b>오른쪽</b>이어야 합니다.
             안 겹치면 <b>다른 줄</b> — 그때는 걸음 <b>아래</b>여야 합니다.
             ⚠ 처음에 윗변끼리 견줬다가 「옆에 선 것」 을 「앞에 섰다」 로 읽었고(헛것),
               고쳐 놓으니 이번엔 <b>되돌려도 안 울었습니다</b>(너무 느슨). 둘 다 틀렸습니다.
               지킬 것은 <b>읽는 차례</b>(걸음 → 말풍선)이므로 그대로 잽니다 (8번). */
          const sameRow = b.top < a.bottom - 2 && b.bottom > a.top + 2;
          return sameRow ? (b.left >= a.right - 2) : (b.top >= a.bottom - 2); })(),
        grp: grp.length, lab: grp.filter((g) => ((g.querySelector('.bgl') || {}).textContent || '').trim()).length,
        max: grp.reduce((m, g) => Math.max(m, g.querySelectorAll('button').length), 0),
        btn: grp.reduce((m, g) => m + g.querySelectorAll('button').length, 0),
        hid: [].slice.call(document.querySelectorAll('.bar button,.bgs button,.bar2 button'))
               .filter((b) => !vis(b) && !b.hidden).length,
        more: document.querySelectorAll('.moreBox').length,
        barH: Math.round(document.querySelector('.bar').getBoundingClientRect().height),
        /* 판 X735 — 얼굴이 실제로 몇 px 로 서나. <b>CSS 값이 아니라 선 뒤의 크기</b>를 잽니다 */
        faceW: (function(){ var f = document.querySelector('.bm-f');
                            return f ? Math.round(f.getBoundingClientRect().width) : 0; })(),
        normal: ls.normal || 0, kinds: Object.keys(ls).length,
        small: small.length, tap: tap.length
      };
    });

    const P = W + 'px';
    if (!o.talkVis) fail('[4] ' + P + ' — 네 걸음 옆 말풍선이 안 섭니다');
    if (!o.docVis) fail('[4] ' + P + ' — 📚 보는 자료 옆 말풍선이 안 섭니다');
    if (!o.talkSvg || !o.docSvg) fail('[6] ' + P + ' — 말풍선에 얼굴이 없습니다');
    /* 판 X735 · 사장님 말씀 2026-12-04 「자비스 처럼 로봇 얼굴 <b>조금 키워서</b>」 —
       36px 이던 얼굴을 44px 로 키웠습니다. 다음 세션이 모르고 줄이지 못하게 바닥을 둡니다.
       ⚠ 꼭 44 여야 한다고는 안 합니다(더 키우는 것은 막지 않습니다) — <b>줄이는 것</b>만 막습니다.
       ⚠ 위도 둡니다 — 폰에서 60px 을 넘으면 말풍선 글이 한 줄에 안 들어갑니다. */
    if (o.faceW && o.faceW < 44)
      fail('[6] ' + P + ' — 얼굴이 <b>' + o.faceW + 'px</b> 입니다. 「조금 키워서」 하신 44px 아래로 줄었습니다 (판 X735)');
    if (o.faceW > 60)
      fail('[6] ' + P + ' — 얼굴이 <b>' + o.faceW + 'px</b> 입니다 — 폰에서 말풍선 글이 밀립니다');
    if (o.after === false) fail('[4] ' + P + ' — 말풍선이 네 걸음 <b>앞</b>에 섰습니다 (메뉴를 보고 읽는 차례여야 합니다)');
    if (!/④|③|②|①/.test(o.talk)) fail('[5] ' + P + ' — 말풍선이 어느 걸음인지 안 말합니다');
    if (!/건/.test(o.talk)) fail('[5] ' + P + ' — 말풍선이 <b>센 수</b>를 안 말합니다 (지어내지 않았다는 증거)');
    if (!o.doc) fail('[4] ' + P + ' — 자료 말풍선이 비었습니다');
    if (o.normal) fail('[3] ' + P + ' — 자간이 <b>normal 인 글자 ' + o.normal + '곳</b>이 남았습니다');
    if (o.hid) fail('[7] ' + P + ' — <b>숨은 단추 ' + o.hid + '개</b> (사장님 말씀 「메뉴 숨기지말고 다 보여주고」)');
    if (o.more) fail('[7] ' + P + ' — 「⋯ 더보기」 뚜껑 상자가 ' + o.more + '개 남았습니다');
    if (o.grp < 3) fail('[8] ' + P + ' — 묶음이 ' + o.grp + '개뿐입니다');
    if (o.lab !== o.grp) fail('[8] ' + P + ' — 이름표 없는 묶음이 ' + (o.grp - o.lab) + '개입니다');
    if (o.max > 7) fail('[8] ' + P + ' — 한 묶음에 ' + o.max + '개가 몰렸습니다');
    if (o.small) fail('[10] ' + P + ' — 13px 아래 글씨 ' + o.small + '곳');
    if (o.tap) fail('[10] ' + P + ' — 44px 아래 누를 곳 ' + o.tap + '곳');
    if (W === 430 && o.barH > 240) fail('[9] 폰 붙박이 띠가 ' + o.barH + 'px 입니다 — 전(271px)보다 가벼워야 합니다');
    if (W === 430) say.push('폰 띠 ' + o.barH + 'px · 묶음 ' + o.grp + '(단추 ' + o.btn + ') · 숨은 단추 ' + o.hid +
      ' · 자간 ' + o.kinds + '가지(normal ' + o.normal + ') · 말풍선 「' + o.talk.slice(0, 28) + '…」');

    /* [5] 말이 <b>따라 바뀌나</b> — 계약을 비우면 ② 를 가리켜야 합니다 */
    if (W === 1280) {
      const moved = await pg.evaluate(async () => {
        S.after = []; save(); render(); await new Promise((r) => setTimeout(r, 500));
        const a = (document.getElementById('bmTalk').textContent || '').replace(/\s+/g, ' ').trim();
        S.before = []; S.after = []; save(); render(); await new Promise((r) => setTimeout(r, 500));
        const b = (document.getElementById('bmTalk').textContent || '').replace(/\s+/g, ' ').trim();
        return { a: a, b: b };
      });
      if (!/③/.test(moved.a)) fail('[5] 바꿀 것을 비웠는데 말풍선이 ③ 을 안 가리킵니다 — ' + moved.a.slice(0, 44));
      if (!/②/.test(moved.b)) fail('[5] 계약을 비웠는데 말풍선이 ② 를 안 가리킵니다 — ' + moved.b.slice(0, 44));
      if (!bad.length) say.push('말이 상태를 따라 바뀝니다 — 비움 → ② · 바꿀 것 없음 → ③ · 다 넣음 → ④');

      /* [11] 인쇄 */
      await pg.evaluate(async () => { doSample(); render(); await new Promise((r) => setTimeout(r, 600)); });
      await pg.emulateMedia({ media: 'print' });
      await pg.waitForTimeout(300);
      const pr = await pg.evaluate(() => ({
        bm: getComputedStyle(document.getElementById('bmTalk')).display,
        bg: document.querySelector('.bgs') ? getComputedStyle(document.querySelector('.bgs')).display : 'none' }));
      await pg.emulateMedia({ media: 'screen' });
      if (pr.bm !== 'none') fail('[11] 인쇄에 말풍선이 따라 나옵니다 (' + pr.bm + ')');
      if (pr.bg !== 'none') fail('[11] 인쇄에 단추 묶음이 따라 나옵니다 (' + pr.bg + ')');
      if (pr.bm === 'none' && pr.bg === 'none') say.push('인쇄 — 말풍선 · 단추 묶음 안 나옴');
    }
    await pg.close();
  }
  await br.close(); srv.close();

  if (errs.length) fail('[10] 콘솔이 안 조용합니다 — ' + errs.slice(0, 2).join(' | '));
  if (out.length) fail('[10] 바깥으로 요청을 보냅니다 (7번) — ' + out.slice(0, 2).join(' · '));

  if (bad.length) {
    console.log('\n✗ 말풍선 · 자간 · 숨긴 메뉴 점검 — ' + bad.length + '곳\n');
    bad.forEach((b) => console.log('   ' + b));
    console.log('');
    process.exit(1);
  }
  console.log('✓ 🙋 사람이 알려 줍니다 — 메뉴 옆에서 지금 할 일과 그다음을 말하고, 숨긴 메뉴가 없습니다');
  say.forEach((s) => console.log('   ' + s));
})().catch((e) => { console.log('✗ 점검이 터졌습니다 — ' + e.message); try { srv.close(); } catch (x) {} process.exit(1); });
