/* 「고객에게 보여주기」 를 <b>한 장씩 넘기며</b> 볼 수 있는가.

   고객 앞에서 스크롤을 내리면 고객 눈이 <b>아래 문단으로 먼저 달아난다.</b>
   아직 설명하지 않은 숫자를 고객이 먼저 읽고, 설계사는 이미 늦는다.
   그래서 한 장씩 넘기는 판을 뒀다. 여기서 못 박는 것은 여섯 가지다.

     1. 장은 <b>화면에 실제로 선 것</b>에서 센다. 미리 적어 둔 표로 세면,
        자료가 없어 안 그려진 장(왜 나에게 맞는가·보험료 변화는 빈 글을
        돌려준다)까지 세어 <b>빈 장</b>이 생기고 「4 / 12」 가 거짓말이 된다.
     2. 한 장씩 켜면 <b>한 장만</b> 보인다. 목차에는 지금 장이 표시된다.
     3. ← → · 목차 누르기로 넘어간다. 처음·끝을 넘어가지 않는다.
     4. <b>인쇄하면 전부 나온다.</b> 이것이 제일 중요하다 — 넘겨 보다가
        그대로 뽑으면 한 장만 나오고, 나머지 열한 장은 <b>없는 것</b>이 된다.
        받은 고객은 「이게 다인가 보다」 하고 읽는다. 그건 거짓말이다.
        (같은 이유로 printAllOn 이 접힌 것을 전부 펴서 인쇄한다)
     5. 죽 이어서로 되돌리면 <b>전부</b> 보이고 넘기는 띠는 사라진다.
     6. 발표를 켜면 설계사 도구(만들기·예시 채우기·전부 지우기)가 치워지고,
        끄면 <b>돌아온다.</b> 안 돌아오면 사장님이 앱을 못 쓴다.

   그리고 손은 <b>한 번만</b> 단다. 그릴 때마다 달면 겹겹이 쌓여
   → 를 한 번 눌러도 여러 장이 넘어간다.                             */
/* 바깥봄OK: cdn.jsdelivr.net thumb.wikimedia.org upload.wikimedia.org — 덱에 실린 사진을
   받아야 「인쇄가 전부 나오나」 를 재어 봅니다. 그 셋만 열리고 사장님 서버는 막힙니다 (판 X1210). */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');

const ROOT = process.cwd();
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
               '.css': 'text/css; charset=utf-8' };
const srv = http.createServer((rq, rs) => {
  let p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  let f = path.join(ROOT, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'text/plain' });
  fs.createReadStream(f).pipe(rs);
});

const TOSS = 'rgb(49, 130, 246)';   /* 토스 블루 #3182F6 */
/* 판 X315 부터 무대(보여주기)는 보험 자산 운용보고서 색 — 남색 · 보고서 파랑 */
const NAVY = 'rgb(15, 26, 44)';     /* #0F1A2C */
const RBL = 'rgb(42, 91, 215)';     /* #2A5BD7 — ba-report.html 의 --bl */
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = (t) => console.log('\n' + t);

/* 화면에서 재는 것 — 「보이나」 는 offsetParent 로 묻는다.
   display:none 이면 offsetParent 가 null 이다. */
/* 「선 장」 은 앱이 세는 목록(deckList) 그대로 — 판 X316 부터 한 장씩 넘기기에서는 보고서 묶음 장(.rp)이
   서고 표 장(s4_3d · s5 · s8_*)은 빠지며, 죽 이어서에서는 거꾸로다. 종이에는 묶음 장(iframe)이 안 나간다. */
const SHOWN = `deckList()`;
const PRINTED = `[].slice.call(document.querySelectorAll('#app .show > section:not(.rp)'))`;

(async () => {
  await new Promise(r => srv.listen(0, r));
  const port = srv.address().port;
  const br = await chromium.launch();
  const pg = await br.newPage({ viewport: { width: 1280, height: 900 } });
  const errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));

  await pg.goto('http://127.0.0.1:' + port + '/app/ba.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForTimeout(600);
  /* 견본 자료 — 앱이 스스로 넣는 홍철호다. 실제 고객 이름이 아니다. */
  await pg.evaluate(() => { localStorage.clear(); doSample(); S.deck = true; S.slide = 'sHd'; go('show'); });
  await pg.waitForTimeout(400);

  const read = () => pg.evaluate(`(function(){
    var all=${SHOWN};
    return {
      ids: all.map(function(s){return s.id;}),
      shown: all.filter(function(s){return s.offsetParent!==null;}).map(function(s){return s.id;}),
      toc: [].slice.call(document.querySelectorAll('#baToc a')).map(function(a){return a.id||a.getAttribute('href');}),
      tocOn: [].slice.call(document.querySelectorAll('#baToc a.on')).map(function(a){return a.getAttribute('href');}),
      barTxt: (document.getElementById('deckBar').textContent||'').replace(/\\s+/g,' '),
      slide: S.slide, deck: !!S.deck
    };
  })()`);

  head('[1] 장은 <화면에 실제로 선 것>에서 센다 — 안 그려진 장을 세지 않는다');
  const full = await read();
  is(full.ids.length >= 10, '견본을 넣으면 장이 ' + full.ids.length + '개 선다');
  is(full.toc.length === full.ids.length,
     '목차 ' + full.toc.length + '칸 = 선 장 ' + full.ids.length + '개 — 남거나 모자라지 않는다');
  is(/\b1 \/ ' + full.ids.length + '\b/.test(full.barTxt) || full.barTxt.indexOf('1 / ' + full.ids.length) >= 0,
     '넘기는 띠도 같은 수를 말한다 — 「' + full.barTxt.replace(/[◀▶✕]/g, '').trim() + '」');

  /* 자료를 지우면 「왜 나에게 맞는가」·「보험료 변화」 는 빈 글을 돌려준다.
     그때 목차·장수가 <b>같이 줄어야</b> 한다. 미리 적어 둔 표로 세면 안 준다. */
  await pg.evaluate(() => { S = blank(); S.deck = true; S.mode = 'show'; save(); render(); });
  await pg.waitForTimeout(300);
  const bare = await read();
  is(bare.ids.length < full.ids.length,
     '자료를 비우면 장이 ' + full.ids.length + '개 → ' + bare.ids.length + '개로 줄어든다');
  is(bare.toc.length === bare.ids.length,
     '목차도 같이 ' + bare.toc.length + '칸으로 줄어든다 — 빈 장이 목차에 안 남는다');
  is(bare.barTxt.indexOf('/ ' + bare.ids.length) >= 0,
     '띠의 「몇 분의 몇」도 줄어든 수를 말한다 — 「' + bare.barTxt.replace(/[◀▶✕]/g, '').trim() + '」');

  /* 다시 견본으로 */
  await pg.evaluate(() => { doSample(); S.deck = true; S.slide = 'sHd'; go('show'); });
  await pg.waitForTimeout(400);

  head('[2] 한 장씩 켜면 한 장만 보인다 · 목차가 지금 장을 가리킨다');
  const one = await read();
  is(one.shown.length === 1, '보이는 장이 ' + one.shown.length + '개다');
  is(one.shown[0] === one.slide, '보이는 장이 지금 장(' + one.slide + ')과 같다');
  is(one.tocOn.length === 1 && one.tocOn[0] === '#' + one.slide,
     '목차에서 지금 장 하나만 켜져 있다 — ' + (one.tocOn[0] || '(없음)'));

  head('[3] ← → 로 넘어간다 · 처음·끝을 넘어가지 않는다');
  await pg.keyboard.press('ArrowRight'); await pg.waitForTimeout(160);
  const r1 = await read();
  is(r1.slide === one.ids[1], '→ 한 번에 한 장 넘어간다 — ' + one.slide + ' → ' + r1.slide);
  is(r1.shown.length === 1 && r1.shown[0] === r1.slide, '넘어간 뒤에도 한 장만 보인다');
  await pg.keyboard.press('ArrowLeft'); await pg.waitForTimeout(160);
  await pg.keyboard.press('ArrowLeft'); await pg.waitForTimeout(160);
  const r2 = await read();
  is(r2.slide === one.ids[0], '첫 장에서 ← 를 더 눌러도 안 넘어간다 — ' + r2.slide);
  await pg.evaluate(() => { var L = deckList(); deckJump(L.length - 1); });
  await pg.keyboard.press('ArrowRight'); await pg.waitForTimeout(160);
  const r3 = await read();
  is(r3.slide === one.ids[one.ids.length - 1], '끝 장에서 → 를 더 눌러도 안 넘어간다 — ' + r3.slide);

  head('[4] 목차를 누르면 그 장으로 간다');
  await pg.evaluate(() => { document.querySelectorAll('#baToc a')[4].click(); });
  await pg.waitForTimeout(220);
  const r4 = await read();
  is(r4.slide === one.ids[4], '목차 5번째를 누르니 ' + r4.slide + ' 가 열렸다');
  is(r4.shown.length === 1 && r4.shown[0] === one.ids[4], '그 장 하나만 보인다');

  head('[5] 인쇄하면 <전부> 나온다 — 넘겨 보던 중이라도');
  await pg.emulateMedia({ media: 'print' });
  await pg.waitForTimeout(250);
  const pr = await pg.evaluate(`(function(){
    var all=${PRINTED};
    return { n: all.length,
      vis: all.filter(function(s){return getComputedStyle(s).display!=='none';}).length,
      bar: getComputedStyle(document.getElementById('deckBar')).display };
  })()`);
  is(pr.vis === pr.n, '장 ' + pr.n + '개가 <전부> 인쇄에 나온다 (' + pr.vis + '개) — 한 장만 나가면 나머지는 없는 것이 된다');
  is(pr.bar === 'none', '넘기는 띠는 인쇄에 안 나온다');
  await pg.emulateMedia({ media: 'screen' });
  await pg.waitForTimeout(200);
  const back = await read();
  is(back.shown.length === 1, '인쇄가 끝나면 다시 한 장만 보인다');

  head('[6] 죽 이어서로 되돌리면 전부 보이고 띠가 사라진다');
  await pg.evaluate(() => setDeck(false));
  await pg.waitForTimeout(300);
  const sc = await read();
  is(sc.shown.length === sc.ids.length, '장 ' + sc.ids.length + '개가 전부 보인다');
  is(sc.barTxt === '', '넘기는 띠가 사라진다');
  is(sc.tocOn.length === 0, '목차에 켜진 칸이 없다 — 「지금 장」 이 없는 판이다');
  await pg.evaluate(() => setDeck(true));
  await pg.waitForTimeout(300);

  head('[7] 발표를 켜면 설계사 도구가 치워지고 <끄면 돌아온다>');
  const ctl = () => pg.evaluate(() => ({
    body: document.body.className,
    ctl: [].slice.call(document.querySelectorAll('.showctl')).filter(x => x.offsetParent !== null).length,
    bar: document.querySelector('.bar') ? getComputedStyle(document.querySelector('.bar')).display : 'none',
    x: !!document.querySelector('#deckBar .dnav.x')
  }));
  const c0 = await ctl();
  await pg.evaluate(() => deckShow(true));
  await pg.waitForTimeout(300);
  const c1 = await ctl();
  is(c1.ctl === 0 && c0.ctl > 0, '발표 중에는 설계사 도구 ' + c0.ctl + '줄이 다 치워진다');
  is(c1.bar === 'none', '위 띠(만들기·예시 채우기·전부 지우기)도 치워진다');
  is(c1.x, '발표를 끝내는 단추가 넘기는 띠에 있다');
  await pg.keyboard.press('Escape');
  await pg.waitForTimeout(300);
  const c2 = await ctl();
  is(c2.ctl === c0.ctl && c2.bar === c0.bar, 'Esc 로 끄면 도구가 그대로 돌아온다 (' + c2.ctl + '줄)');

  head('[8] 넘기는 손은 한 번만 달려 있다');
  /* 여러 번 다시 그린 뒤 → 를 한 번 누른다. 리스너가 쌓였으면 여러 장이 넘어간다. */
  await pg.evaluate(() => { deckJump(0); render(); render(); render(); });
  await pg.waitForTimeout(250);
  const b0 = await read();
  await pg.keyboard.press('ArrowRight');
  await pg.waitForTimeout(220);
  const b1 = await read();
  const moved = b0.ids.indexOf(b1.slide) - b0.ids.indexOf(b0.slide);
  is(moved === 1, '세 번 다시 그린 뒤에도 → 한 번에 <한 장>만 넘어간다 (' + moved + '장)');

  head('[9] 값이 바뀌어 다시 그려도 보던 장을 지킨다');
  /* 「바뀌기 전과 같다」 로만 재면, <b>늘 첫 장으로 되돌아가는</b> 버그를
     못 본다 — 앞뒤가 똑같이 첫 장이 되어 통과해 버린다. 그래서 <b>어디로
     갔는지</b>를 이름으로 못 박는다. */
  const want = (await read()).ids.slice(-3)[0];
  await pg.evaluate((w) => { deckJump(deckList().map(function (s) { return s.id; }).indexOf(w)); }, want);
  await pg.waitForTimeout(200);
  const k0 = await read();
  is(k0.slide === want, '뒤에서 세 번째 장(' + want + ')으로 옮겨 놓았다');
  await pg.evaluate(() => { setView(S.view === 'senior' ? 'full' : 'senior'); });
  await pg.waitForTimeout(350);
  const k1 = await read();
  is(k1.slide === want, '분석 모드를 바꿔도 ' + want + ' 에 그대로 있다 — 지금은 ' + k1.slide);
  is(k1.shown.length === 1 && k1.shown[0] === want, '보이는 장도 ' + want + ' 하나다');
  await pg.evaluate(() => { setView('full'); });

  head('[10] 한 장이 <PPT 한 장>이다 — 16:9 · 720px 안에 들어간다');
  /* 고객 앞에 세우는 것은 세로로 긴 문서가 아니라 <b>가로 한 장</b>이다.
     한 장이 720 을 넘으면 그건 한 장이 아니라 두 장이고, 그 순간
     「발표」가 아니라 「문서 읽기」가 된다. */
  const stage = await pg.evaluate(() => {
    /* <b>줄이기 전</b>의 크기를 잰다 — getBoundingClientRect 는 줄인 뒤 크기라
       나누어 되돌리면 소수점이 흘러 1280 이 안 나온다. offsetWidth 는 원래 크기다. */
    var box = document.querySelector('#app .show');
    var k = 1, m = (box.style.transform || '').match(/scale\(([\d.]+)\)/);
    if (m) k = parseFloat(m[1]);
    return { w: box.offsetWidth, h: box.offsetHeight, k: k,
             wrap: !!document.getElementById('deckWrap') };
  });
  is(stage.w === 1280 && stage.h === 720,
     '무대가 <1280 × 720>(16:9) 이다 — 지금 ' + stage.w + ' × ' + stage.h);
  is(stage.wrap, '화면에 맞게 통째로 줄여 앉히는 자리가 있다 (지금 ' + stage.k.toFixed(2) + '배)');
  const dense = await pg.evaluate(() => {
    return [].slice.call(document.querySelectorAll('#app .show > section')).map(function (s) {
      var was = s.className; s.classList.add('cur');
      var h = s.scrollHeight, tbl = s.querySelectorAll('table').length;
      s.className = was;
      return { id: s.id, h: h, pages: h / 720, tbl: tbl, nm: s.getAttribute('data-nm') || '' };
    });
  });
  const fat = dense.filter(d => d.h > 722);
  is(fat.length === 0, fat.length ? ('한 장에 안 들어가는 장 — ' +
      fat.map(f => f.id + ' ' + f.h + 'px').join(' / ')) :
     '장 ' + dense.length + '개 <전부> 한 장(720px) 안에 들어간다 (제일 긴 장 ' +
       Math.max.apply(null, dense.map(d => d.h)) + 'px)');
  /* 장 높이만 재면 <b>카드 안쪽에서 잘리는 것</b>을 못 본다. 세로 flex 의
     자식은 자리가 모자라면 눌리고, overflow:hidden 이 눌린 만큼을 <b>소리
     없이</b> 잘라 버린다 — 장 높이는 720 그대로다. 실제로 「병이 오면」이
     네 단계 중 두 단계 반을, 「암 치료비」가 열 줄 중 네 줄을 이렇게
     잘라 버리고 있었다. 잘린 담보는 고객에게 <b>없는 담보</b>다. */
  const clip = await pg.evaluate(() => {
    var out = [];
    [].slice.call(document.querySelectorAll('#app .show > section')).forEach(function (sec) {
      var was = sec.className; sec.classList.add('cur');
      [].slice.call(sec.querySelectorAll('*')).forEach(function (el) {
        var cs = getComputedStyle(el);
        if (cs.overflowY !== 'hidden' && cs.overflowX !== 'hidden') return;
        var d = el.scrollHeight - el.clientHeight;
        if (d > 2) out.push(sec.id + '·' + String(el.className || el.tagName).split(' ')[0] + ' ' + d + 'px');
      });
      sec.className = was;
    });
    return out;
  });
  is(clip.length === 0, clip.length ? ('카드 안에서 잘려 안 보이는 것 — ' + clip.join(' / ')) :
     '어느 장도 <카드 안에서 몰래 자르지> 않는다 — 잘린 담보는 없는 담보가 된다');
  /* 그대로 읽는 말이 장마다 있는가 — 「읽어만 줘도 되게」의 알맹이다 */
  const says = await pg.evaluate(() => {
    var out = [];
    [].slice.call(document.querySelectorAll('#app .show > section')).forEach(function (s) {
      var p = s.querySelector(':scope > .say');
      out.push({ id: s.id, has: !!p, len: p ? (p.textContent || '').trim().length : 0 });
    });
    return out;
  });
  const noSay = says.filter(x => !x.has).map(x => x.id);
  is(noSay.length === 0, noSay.length ? ('읽는 말이 없는 장 — ' + noSay.join(' ')) :
     '장 ' + says.length + '개 모두 <그대로 읽는 한 문장>을 달고 있다');
  const longSay = says.filter(x => x.len > 130).map(x => x.id + '(' + x.len + '자)');
  is(longSay.length === 0, longSay.length ? ('읽는 말이 너무 길다 — ' + longSay.join(' ')) :
     '읽는 말이 모두 한 호흡이다 (제일 긴 것 ' + Math.max.apply(null, says.map(x => x.len)) + '자)');
  /* 「표가 몰렸나」 를 개수 문턱으로만 재면, 되돌린 판이 아예 안 그려졌을 때도
     통과한다. 그래서 <b>세어야 할 수</b>를 앱에서 직접 가져와 견준다. */
  const st = await pg.evaluate(() => {
    var C = calc(), rowsWant = 0;
    STD.forEach(function (g) {
      var rows = g.rows.filter(function (r) {
        if (S.view !== 'senior' || S.printAll) return true;
        return C.b[r.k] !== undefined || C.a[r.k] !== undefined;
      });
      rowsWant += rows.length;
    });
    var got = [].slice.call(document.querySelectorAll('#app .show > section'))
      .filter(function (s) { return /^s8_/.test(s.id); });
    /* 장 수가 아니라 <b>담보 줄</b>을 센다. 묶고 나누는 것은 괜찮고,
       빠지는 것은 안 된다. 표가 두 칸이면 머리줄도 두 개다. */
    var rowsGot = 0;
    got.forEach(function (s) {
      rowsGot += s.querySelectorAll('.st table tr').length - s.querySelectorAll('.st table').length;
    });
    /* STD 의 묶음이 <b>STD_DECK 에 꼭 한 번씩</b> 들어 있는가 — 묶음을
       하나 늘리고 여기 안 적으면 그 담보는 화면에서 <b>통째로</b> 사라진다. */
    var seen = {}, dup = [], miss = [];
    STD_DECK.forEach(function (g) { g.of.forEach(function (m) {
      if (seen[m]) dup.push(m); seen[m] = 1; }); });
    STD.forEach(function (g) { if (!seen[g.mid]) miss.push(g.mid); });
    return { deck: STD_DECK.length, got: got.length,
             rowsWant: rowsWant, rowsGot: rowsGot, dup: dup, miss: miss,
             two: got.filter(function (s) { return s.querySelectorAll('.st table').length > 1; }).length,
             tbl: got.map(function (s) { return s.querySelectorAll('.st table').length; }) };
  });
  is(st.miss.length === 0 && st.dup.length === 0,
     (st.miss.length ? ('무대에 안 세운 담보 묶음 — ' + st.miss.join(' · ')) :
      st.dup.length ? ('두 번 세운 묶음 — ' + st.dup.join(' · ')) :
      'STD 의 담보 묶음이 <꼭 한 번씩> 무대에 선다 — ' + st.deck + '장으로 묶었다'));
  is(st.rowsGot === st.rowsWant && st.rowsWant > 0,
     '담보 줄 ' + st.rowsWant + '개가 <한 줄도 안 빠지고> 섰다 (지금 ' + st.rowsGot + '줄) — 묶는 건 되고, 빠지는 건 안 된다');
  is(st.got === st.deck,
     '한 장에 <한 묶음만> 선다 — ' + st.got + '장 (칸을 둘로 나눈 장 ' + st.two + '개)');
  const named = dense.filter(d => !d.nm).map(d => d.id);
  is(named.length === 0, named.length ? ('이름표(data-nm)가 없는 장 — ' + named.join(' ')) :
     '장마다 <스스로> 짧은 이름을 달고 있다 — 늘려도 목차에서 안 빠진다');
  /* 그림은 <어느 장에> 있는지까지 본다 — 총 개수만 세면 한 종류를 걷어내도 안 운다 */
  const pics = await pg.evaluate(() => ({
    cmpb: document.querySelectorAll('#app .cmpb').length,
    st8: [].slice.call(document.querySelectorAll('#app .show > section'))
      .filter(function (s) { return /^s8_/.test(s.id) && s.querySelector('.cmpb'); }).length,
    pbars: document.querySelectorAll('#app .pbars').length,
    nfill: document.querySelectorAll('#app .nfill').length,
    svg: document.querySelectorAll('#app svg').length
  }));
  is(pics.st8 >= 1 && pics.cmpb >= 1, '담보표 장 ' + pics.st8 + '개에 <표준 대비 막대>가 서 있다');
  /* 판 X319 — 보험료 장은 「해마다 내는 보험료」 그래프(.pr2c svg) + 계약별 표(.pr2t) 다.
     그래프의 해마다 합이 <b>앞으로 낼 돈과 같은지</b>(같은 자로 그렸는지), 표의 계약 줄 수가 계약 수와
     같은지, 표의 금액이 <b>카드 밖으로 밀려나지 않았는지</b>를 잰다 — 잘려 보이면 없는 값이 된다. */
  const pb = await pg.evaluate(() => {
    var sec = document.getElementById('s2'); if (!sec) return null;
    var w = sec.className; sec.classList.add('cur');
    var P = premCalc(), T = premYears(P), sumB = 0, sumA = 0;
    T.ys.forEach(function (o) { sumB += o.b; sumA += o.a; });
    var tb = sec.querySelector('.pr2t'), R = tb ? tb.getBoundingClientRect().right : 0;
    var out = tb ? [].slice.call(tb.querySelectorAll('td.n')).map(function (s) {
      var g = document.createRange(); g.selectNodeContents(s);
      return { t: (s.textContent || '').trim(), over: Math.round(g.getBoundingClientRect().right - R) };
    }) : [];
    var r = { svg: !!sec.querySelector('.pr2c svg path'), rows: tb ? tb.querySelectorAll('tbody tr').length : 0,
      want: S.before.length + S.after.length, out: out,
      sumB: Math.round(sumB), sumA: Math.round(sumA), leftB: Math.round(P.leftB), leftA: Math.round(P.leftA), skip: T.skip };
    sec.className = w; return r;
  });
  is(pb && pb.svg, '보험료 장에 <해마다 내는 보험료> 그래프가 있다');
  is(pb && pb.skip === 0 && pb.sumB === pb.leftB && pb.sumA === pb.leftA,
     pb ? ('그래프의 해마다 합 = 앞으로 낼 돈 — 지금 ' + pb.sumB + '/' + pb.leftB + ' · 조정 후 ' + pb.sumA + '/' + pb.leftA + '만원 (같은 자로 그렸다)') : '—');
  is(pb && pb.rows === pb.want, pb ? ('계약별 표가 <계약마다 한 줄> — ' + pb.rows + '/' + pb.want) : '—');
  const cut = pb ? pb.out.filter(x => x.over > 1) : [];
  is(pb && pb.out.length && cut.length === 0, !pb ? '보험료 장이 없다' : (cut.length ?
     ('금액이 표 밖으로 밀려났다 — ' + cut.map(x => x.t + '(' + x.over + 'px)').join(' / ')) :
     '표의 금액 ' + pb.out.length + '칸이 <전부 표 안에> 있다 — 잘려 보이면 없는 값이 된다'));
  is(pics.nfill >= 3, '모자란 담보마다 <얼마나 찼는지> 막대가 있다 (' + pics.nfill + '개)');
  is(pics.svg >= 1, '직접 그린 그림(SVG)이 ' + pics.svg + '개 있다');
  /* 3번 · 4번 — 화면에서는 3D(ba-3d.html) 두 장, 종이에서는 「한 바퀴 한 장」 (판 X232).
     ① 화면: s4_3d · s4_why 두 장이 서고, iframe 주소의 # 뒤에 이 고객의 지금/조정 후 보장이 실린다
        (# 뒤라 서버로 안 간다 — 쿼리(?)로 싣지 않았는지도 본다)
     ② 종이(printAll): 3D 장은 빠지고, 사건마다 「한 바퀴 한 장」 이 단계 전부를 세운다
     ③ 그림은 직접 그린 것 — 이 문서에 사진(<img>)이 한 장이라도 있으면 걸린다 (9번).
        (실제 사진은 ba-3d.html 안 「실제 모습」 에만 있고, 출처 · 라이선스를 단다) */
  const flow = await pg.evaluate(async () => {
    var keep = { deck: S.deck, sim: S.sim, view: S.view, slide: S.slide }, bad = [], n = 0, steps = 0;
    S.deck = true; S.view = 'full'; S.printAll = 0; save(); render();
    /* 판 X316 — 보고서가 <b>묶음마다 한 장</b>(BA_RP)으로 선다. 묶음 장 주소는 mode sec + 그 묶음 이름 +
       계약 한 줄씩(p — 「어느 회사에서 · 어떻게 나오나」) 을 싣는다. */
    var f3 = document.querySelector('#r_cancer iframe'), fw = document.querySelector('#r_u iframe');
    var scr = { d3: !!f3, why: BA_RP.every(function (r) { return !!document.querySelector('#' + r.id + ' iframe.rpf'); }),
      hash: !!(f3 && /ba-report\.html#d=/.test(f3.getAttribute('src'))),
      noQuery: !!(f3 && f3.getAttribute('src').indexOf('?') < 0),
      whyMode: false, cov: false, pol: false };
    try { var d = JSON.parse(decodeURIComponent(f3.getAttribute('src').split('#d=')[1])); scr.cov = !!(d.a && d.b && Object.keys(d.a).length > 3);
      scr.whyMode = d.mode === 'sec' && d.secs && d.secs[0] === 'cancer';
      scr.pol = !!(d.p && d.p.length === S.before.length + S.after.length && d.p.every(function (q) { return q.c && q.s && q.a && q.b; })); } catch (e) {}
    S.printAll = 1; render();
    for (var e = 0; e < EVENTS.length; e++) {
      var ev = EVENTS[e], s = document.getElementById('s4_' + ev.k);
      if (!s) { bad.push(ev.k + ' 종이 장 없음'); continue; }
      if (!s.querySelector('.cyc')) continue;
      n++; var cards = s.querySelectorAll('.cyc .cyk'); steps = Math.max(steps, cards.length);
      if (cards.length !== ev.sim.length) bad.push(ev.k + ' 단계 ' + cards.length + '/' + ev.sim.length);
    }
    var printBa3d = document.querySelectorAll('#app .show > section.ba3d').length;
    S.printAll = 0; S.deck = keep.deck; S.sim = keep.sim; S.view = keep.view; S.slide = keep.slide; save(); render();
    return { scr: scr, n: n, bad: bad, steps: steps, printBa3d: printBa3d, img: document.querySelectorAll('#app img').length };
  });
  is(flow.scr.d3 && flow.scr.why, '화면에 <보고서 묶음 장 ' + 8 + '개>(보장 이해 · 한눈에 · 암 · 뇌 · 심 · 재가 · 정리 · 출처)가 선다');
  is(flow.scr.hash && flow.scr.noQuery && flow.scr.cov, '보고서에 이 고객의 지금 · 조정 후 보장이 <# 뒤로> 실린다(서버로 안 감)');
  is(flow.scr.whyMode, '묶음 장은 <제 묶음만> 연다 (mode sec · 암 장은 암)');
  is(flow.scr.pol, '계약이 <한 줄씩> 실린다 — 회사 · 상태 · 지금/조정 후 담보 (어느 회사에서 · 어떻게 나오나)');
  is(flow.n > 0 && flow.bad.length === 0 && flow.printBa3d === 0,
     flow.bad.length ? ('종이용 한 바퀴가 어긋난 장 — ' + flow.bad.join(' / ')) :
     '종이에는 3D 대신 사건 ' + flow.n + '개가 <각각 한 장>에 ' + flow.steps + '단계 전부 선다 (3D 장 ' + flow.printBa3d + '개)');
  is(flow.img === 0,
     '그림을 <직접 그렸다> — 남의 자료 사진(<img>)이 ' + flow.img + '장이다 (9번)');
  /* 「더 넣을 것」은 <세어서> 본다 — 옛 문구를 찾으면 문구를 바꾸는 날 알람이 죽는다 */
  const need = await pg.evaluate(() => {
    S.view = 'full'; save(); render();
    var C = calc();
    return { want: needList(C).length, got: document.querySelectorAll('#s6 .nd').length };
  });
  await pg.waitForTimeout(200);
  is(need.got === need.want && need.want > 0,
     '「더 넣을 것」이 ' + need.want + '개 <전부> 서 있다 (지금 ' + need.got + '개) — 잘라 놓으면 나머지는 없는 것이 된다');

  /* ── [11] 테마 「플러스 블루」 ──────────────────────────────────────
     사장님이 주신 발표 자료의 결로 세운다. 여기서 재는 것은 <b>화면에
     실제로 선 모양</b>이지, CSS 에 그렇게 적혀 있는지가 아니다.

     글씨체만은 <b>선언</b>을 본다 — 파일은 CDN 에서 받아 오므로, 못 받은
     자리에서 알람이 울리면 그건 <b>헛것을 잡는 점검</b>이 된다 (8번).
     못 받으면 조용히 Pretendard 로 서는 것이 <b>맞는 동작</b>이다.     */
  /* ── [10-1] 화면 가득 발표 중에 <b>3D 장</b>으로 가도 그 자리에 있는다 ──────
     3D 는 iframe 이다. 그 장으로 옮겨도 발표가 끊기거나 표지로 튕기면 안 되고,
     장을 덮는 것은 3D 하나여야 한다(오른쪽 위 알약 · 진행 막대가 3D 를 가리지 않게). */
  head('[10-1] 화면 가득 발표 중에 3D 장으로 가도 <표지로 안 튕긴다>');
  await pg.evaluate(() => { doSample(); S.view = 'full'; S.deck = true; go('show'); });
  await pg.waitForTimeout(400);
  await pg.evaluate(() => deckShow(true));
  await pg.waitForTimeout(300);
  const d3 = await pg.evaluate(() => {
    var L = deckList(), i;
    for (i = 0; i < L.length; i++) if (L[i].id === 'r_cancer') { deckJump(i); break; }
    var s = document.getElementById('r_cancer'), f = s && s.querySelector('iframe');
    var sr = s && s.getBoundingClientRect(), fr = f && f.getBoundingClientRect();
    return { slide: S.slide, shown: [].slice.call(document.querySelectorAll('#app .show > section')).filter(x => x.offsetParent !== null).map(x => x.id),
      presenting: document.body.className.indexOf('presenting') >= 0, iframe: !!(f && f.offsetParent),
      fill: sr && fr ? Math.round(fr.width / sr.width * 100) : 0,
      badge: getComputedStyle(document.getElementById('deckShow'), '::after').display,
      hand: f ? getComputedStyle(f).pointerEvents : '' };
  });
  await pg.waitForTimeout(2500);   /* 보고서가 읽히기를 기다린다 */
  is(d3.slide === 'r_cancer' && d3.shown.length === 1 && d3.shown[0] === 'r_cancer', '암 묶음 장으로 옮기면 <그 장 하나>만 보인다 — ' + d3.shown.join(' '));
  is(d3.iframe && d3.fill >= 98, '보고서가 장 폭을 <가득> 쓴다 (' + d3.fill + '%)');
  is(d3.badge === 'none', '보고서 장에서는 오른쪽 위 알약을 걷는다 — 보고서 머리와 겹치지 않게');
  is(d3.hand === 'none', '보고서에 손이 안 닿는다 — 넘기기 · 쓸기는 바깥 무대가 든다');
  is(d3.presenting, '<화면 가득>이 그대로 유지된다 — 발표가 안 끊긴다');
  /* 묶음 안에서는 → 가 <한 쪽>, 묶음 끝에서만 다음 장 · 뒤로 들어오면 마지막 쪽부터 (판 X316) */
  const walk = await pg.evaluate(() => {
    var w = rpWin(document.getElementById('r_cancer'));
    if (!w) return { ok: false };
    var p0 = w.REP.pos(), n = p0[1], seen = [];
    deckMove(1); seen.push(S.slide + ':' + w.REP.pos()[0]);
    for (var k = 0; k < n + 2 && S.slide === 'r_cancer'; k++) deckMove(1);
    var after = S.slide;
    deckMove(-1);
    var w2 = rpWin(document.getElementById('r_cancer'));
    return { ok: true, n: n, p0: p0[0], seen: seen, after: after, backSlide: S.slide, backPos: w2 ? w2.REP.pos()[0] : -1,
      bar: (document.getElementById('deckBar').textContent || '').replace(/\s+/g, ' '),
      cop: !!w.document.querySelector('.sl.copay .cpt') };
  });
  is(walk.ok && walk.p0 === 1 && walk.seen[0] === 'r_cancer:2', '묶음 안에서 → 는 <한 쪽>만 넘긴다 — ' + (walk.seen || []).join(' '));
  is(walk.ok && walk.after === 'r_brain', '묶음 끝(' + walk.n + '쪽)에서 → 는 <다음 묶음>으로 간다 — ' + walk.after);
  is(walk.ok && walk.backSlide === 'r_cancer' && walk.backPos === walk.n, '뒤로 들어오면 <마지막 쪽>부터 — ' + walk.backSlide + ' ' + walk.backPos + '/' + walk.n);
  is(walk.ok && /\d+ \/ \d+쪽/.test(walk.bar), '띠가 묶음 안 <몇 쪽째>인지도 말한다 — 「' + (walk.bar || '').slice(0, 40) + '」');
  is(walk.ok && walk.cop, '암 묶음에 <어느 회사에서 · 어떻게 나오나> 장이 있다');
  await pg.keyboard.press('Escape');
  await pg.waitForTimeout(300);

  head('[11] 테마 — 파랑 머리띠 · 장 번호 · 오른쪽 알약, 그리고 종이에서는 걷힌다');
  await pg.evaluate(() => { doSample(); S.view = 'full'; S.deck = true; S.slide = 'sHd'; go('show'); });
  await pg.waitForTimeout(400);
  const th = await pg.evaluate(() => {
    var box = document.querySelector('#app .show');
    var L = deckList();   /* 번호는 앱이 세는 장에만 붙는다 (판 X316) */
    /* 내용 장 하나를 실제로 세워 잰다 — 안 보이는 장은 크기가 0 이다 */
    /* 파랑 전면은 <b>지금 보이는 장</b>에만 입는다 — 재려면 잠깐 세워야 한다 */
    function cur(el, k) { var w = el.className; el.classList.add('cur');
      var v = getComputedStyle(el)[k]; el.className = w; return v; }
    var body = L.filter(function (s) { return s.querySelector(':scope > h3'); })[0];
    var was = body.className; body.classList.add('cur');
    var h3 = body.querySelector(':scope > h3');
    var st = document.querySelector('#app .show > section.cur .st') ||
             (function () { var t = [].slice.call(document.querySelectorAll('#app .show > section')).filter(function (s) { return s.querySelector('.st'); })[0]; return t ? t.querySelector('.st') : null; })();
    var stIn = null;
    if (st) { var sec = st.closest('section'), w2 = sec.className; sec.classList.add('cur'); stIn = st.offsetLeft; sec.className = w2; }
    var r = {
      fam: getComputedStyle(box).fontFamily,
      badge: box.getAttribute('data-badge') || '',
      badgeShown: getComputedStyle(box, '::after').content,
      bandBg: getComputedStyle(h3).backgroundColor,
      bandFg: getComputedStyle(h3).color,
      bandPic: getComputedStyle(h3).backgroundImage,
      no: L.map(function (s) { return (s.style.getPropertyValue('--no') || '').trim(); }),
      hdBg: cur(document.getElementById('sHd'), 'backgroundColor'),
      endBg: cur(document.getElementById('sEnd'), 'backgroundColor'),
      stIn: stIn, name: (S.who.name || ''),
      /* 본문 파랑은 <b>실제로 칠해 보고</b> 잰다 — 토큰 글자를 읽으면
         「CSS 에 그렇게 적혀 있다」를 확인할 뿐이다 */
      appBl: (function () {
        var d = document.createElement('div');
        d.style.cssText = 'position:absolute;left:-9999px;width:2px;height:2px;background:var(--bl)';
        box.appendChild(d);   /* 무대 안에서 잰다 — 무대 파랑은 판 X315 부터 무대가 따로 든다 */
        var v = getComputedStyle(d).backgroundColor; d.remove(); return v;
      })()
    };
    body.className = was;
    return r;
  });
  /* 판 X315 — 무대 전체가 <b>보험 자산 운용보고서</b>(ba-report.html) 와 같은 꼴이다
     (사장님 말씀 「머지해 바꿔줘」). 글씨는 보고서와 같은 프리텐다드, 장 머리는
     흰 바탕 · 남색 제목 · 맨 위 남색→금색 띠. 값을 그대로 적어 둔다(토큰을 읽어
     견주면 「CSS 가 그렇게 적혀 있다」를 확인할 뿐이라 아무것도 안 잡는다). */
  is(/^['"]?Pretendard/.test(th.fam),
     '무대 글씨체가 <보고서와 같은 프리텐다드>로 적혀 있다 — 「' + th.fam.split(',')[0] + '」');
  is(th.bandBg === 'rgb(255, 255, 255)' && th.bandFg === NAVY,
     '제목이 <흰 바탕 · 남색 글씨> 로 선다 (보고서 장 머리) — ' + th.bandBg + ' / ' + th.bandFg);
  is(/linear-gradient/.test(th.bandPic) && th.bandPic.indexOf('url(') < 0,
     '장 머리 맨 위에 <남색→금색 띠> 가 있다 — 남의 그림을 안 쓴다');
  is(th.no[0] === '""' && th.no[1] === '"01."' &&
     th.no[th.no.length - 1] === '"' + String(th.no.length - 1).padStart(2, '0') + '."',
     '제목 앞 번호가 <표지는 없이 01. 부터> 붙는다 — 지금 ' + th.no.slice(0, 3).join(' ') + ' … ' + th.no[th.no.length - 1]);
  is(th.badge.indexOf(th.name) >= 0 && th.badge.indexOf('+') === 0 && th.badgeShown.indexOf(th.name) >= 0,
     '오른쪽 위 알약이 <이 고객의 자료>라고 말한다 — 「' + th.badge + '」');
  /* 표지는 판 X314 부터 <b>남색 · 금색</b> — 보험 자산 운용보고서 표지와 같은 한 장 (사장님 말씀) */
  is(th.endBg === NAVY, '마무리는 <남색 전면>이다 — 표지([11-1]) · 오늘 순서와 같은 바탕 (' + th.endBg + ')');
  is(th.appBl === RBL, '무대 파랑이 <보고서 파랑(#2A5BD7) 한 가지>다 — 토스 파랑이 섞이지 않는다 (' + th.appBl + ')');
  is(th.stIn !== null && th.stIn >= 30,
     '담보표가 <가장자리로 벌어지지 않는다> — 안쪽 여백 ' + th.stIn + 'px (0 이면 표만 화면 끝까지 벌어진다)');
  /* 「오늘 순서」는 <b>화면에 선 장</b>에서 그린다. 손으로 적어 두면 장을
     하나 늘리는 날 순서가 어긋나고, 고객은 <b>없는 장</b>을 기다린다.
     그래서 <b>줄 수</b>와 <b>번호</b>를 장 자신과 맞대어 본다. */
  const toc2 = await pg.evaluate(() => {
    var L = deckList();   /* 판 X316 — 앱이 세는 장 */
    var a = [].slice.call(document.querySelectorAll('#deckToc a'));
    return {
      n: a.length, want: L.length - 2 - (L.some(function (x) { return x.id === 'sSee'; }) ? 1 : 0),   /* 판 X349 — 「오늘 같이 볼 것」(고르는 장)도 목차에 안 적는다 */
      /* 목차에 적힌 번호가 그 장이 제 이마에 달고 있는 번호와 같은가 */
      same: a.every(function (x, k) {
        var el = document.querySelector(x.getAttribute('href'));
        return el && (el.style.getPropertyValue('--no') || '').trim() ===
          '"' + x.querySelector('b').textContent + '."';
      }),
      first: a.length ? a[0].textContent : ''
    };
  });
  is(toc2.n === toc2.want && toc2.n > 0,
     '「오늘 순서」가 <선 장에서> 그려진다 — ' + toc2.n + '줄 (표지·목차 자신을 뺀 ' + toc2.want + '개)');
  is(toc2.same, '목차의 번호가 <그 장이 달고 있는 번호>와 같다 — 첫 줄 「' + toc2.first + '」');
  /* 종이에서는 <b>테마를 걷는다</b> — 파랑을 그대로 뽑으면 잉크만 먹고
     글씨는 더 안 읽힌다. 사장님이 뽑아 고객에게 드리는 것은 <b>문서</b>다. */
  /* 재는 것은 <b>지금 보이는 장</b>의 머리띠다. 표지에는 제목이 없어,
     제목이 있는 장으로 옮겨 놓고 종이 모드로 바꾼다. */
  await pg.evaluate(() => {
    var L = deckList(), i;
    for (i = 0; i < L.length; i++) if (L[i].querySelector(':scope > h3')) { deckJump(i); return; }
  });
  await pg.waitForTimeout(250);
  await pg.emulateMedia({ media: 'print' });
  await pg.waitForTimeout(250);
  const thP = await pg.evaluate(() => {
    var box = document.querySelector('#app .show');
    var h3 = document.querySelector('#app .show > section.cur > h3');
    return { bandBg: getComputedStyle(h3).backgroundColor, bandFg: getComputedStyle(h3).color,
             badge: getComputedStyle(box, '::after').display,
             endBg: (function(){ var e=document.getElementById('sEnd'),w=e.className;
               e.classList.add('cur'); var v=getComputedStyle(e).backgroundColor; e.className=w; return v; })() };
  });
  await pg.emulateMedia({ media: 'screen' });
  await pg.waitForTimeout(200);
  is(thP.bandBg === 'rgba(0, 0, 0, 0)' && thP.bandFg === 'rgb(25, 31, 40)',
     '인쇄하면 머리띠를 걷고 <검은 글씨>로 돌아온다 — ' + thP.bandBg + ' / ' + thP.bandFg);
  is(thP.badge === 'none' && thP.endBg === 'rgba(0, 0, 0, 0)',
     '인쇄에는 알약도, 파랑 전면도 안 나온다');

  /* ── [12] 「앞으로 낼 돈 0원」 — 못 센 것을 0 으로 적지 않는다 ────────
     「앞으로 낼 돈」·「총 납입」은 <b>월 보험료 × 납입기간</b>이다. 납입기간을
     안 적으면 셈이 안 되는데, 그때 <b>0 을 적고</b> 있었다. 화면은 「앞으로
     낼 돈 0원」이라고 말하고 설계사는 고객 앞에서 그대로 읽는다 — 새빨간
     거짓말이다. 모름은 <b>—</b> 이어야 하고, <b>무엇을 채우면 되는지</b>를
     그 자리에 적어야 한다 (1번).                                      */
  /* ── [11-1] 표지 ────────────────────────────────────────────────
     표지는 고객이 <b>맨 처음 보는 화면</b>이다. 여기서 세 가지가 어긋나면
     그 뒤로 무엇을 말해도 반쯤만 듣는다 —

       ① 안 적힌 것을 <b>「0 건」</b>이라 적으면 「없다」는 뜻이 된다 (1번).
       ② 만화 캐릭터는 <b>없다</b> (판 X314 — 「만화캐릭터 없애고, 보험 자산
          운용보고서로」). 적힌 담보가 있으면 보고서 표지를 그대로 띄운다.
       ③ 알약·흰 칸·아래 띠가 <b>같은 값을 세 번</b> 적으면 한 화면에서
          같은 글자를 세 번 읽게 된다 (5번). 그래서 <b>알약에는 숫자를
          두지 않는다</b> — 숫자는 흰 칸이, 날짜는 아래 띠가 든다.      */
  head('[11-1] 표지 — 보험 자산 운용보고서 · 캐릭터 없음 · 같은 값을 두 곳에 안 적는다');
  const cov = await pg.evaluate(() => {
    doSample(); S.deck = true; S.slide = 'sHd'; go('show');
    var hd = document.getElementById('sHd'); if (!hd) return null;
    var was = hd.className; hd.classList.add('cur');
    var f = hd.querySelector('svg.hdfig'), fr = hd.querySelector('iframe.hdrep');
    var r = {
      cards: hd.querySelectorAll('.hdks .hdk').length,
      fig: !!f, h1: ((hd.querySelector('h1') || {}).textContent || '').replace(/\s+/g, ' ').trim(),
      rep: fr ? decodeURIComponent(fr.getAttribute('src') || '') : '', repShown: fr ? getComputedStyle(fr).display : '없음',
      img: hd.querySelectorAll('img').length,
      bg: [].slice.call(hd.querySelectorAll('*')).filter(function (el) {
        return /url\((?!["']?data:image\/svg)/.test(getComputedStyle(el).backgroundImage); }).length,
      pill: ((hd.querySelector('p') || {}).textContent || '').trim(),
      ft: ((hd.querySelector('.hdft') || {}).textContent || '').trim()
    };
    hd.className = was; return r;
  });
  await pg.waitForTimeout(200);
  is(!!cov && cov.cards === 3, '표지에 <흰 칸 셋>이 선다 — 이 종이가 무엇을 담고 있는지');
  is(!!cov && !cov.fig && cov.img === 0 && cov.bg === 0,
     '표지에 <만화 캐릭터가 없다> — 남의 삽화도 사진도 안 쓴다 (9번)');
  is(!!cov && cov.h1 === '보험 자산 운용보고서', '표지 제목이 <보험 자산 운용보고서> 다 — 「' + ((cov && cov.h1) || '') + '」');
  is(!!cov && /^ba-report\.html#d=/.test(cov.rep) && /"mode":"cover"/.test(cov.rep) && cov.repShown === 'block',
     '적힌 담보가 있으면 <보고서 표지>를 그대로 띄운다 (mode cover)');
  is(!!cov && !/\d/.test(cov.pill),
     '알약에 <숫자가 없다> — 숫자는 흰 칸이, 날짜는 아래 띠가 든다 (「' + ((cov && cov.pill) || '').slice(0, 34) + '…」)');
  is(!!cov && /\d{4}-\d{2}-\d{2}/.test(cov.ft),
     '아래 띠가 <언제·누구>를 든다 — 「' + ((cov && cov.ft) || '').slice(0, 40) + '」');
  /* 아무것도 안 적혔을 때 — <b>0 건</b>이라 적으면 「보험이 없다」가 된다 */
  const cov0 = await pg.evaluate(() => {
    localStorage.clear(); S = blank(); save(); S.deck = true; go('show');
    var k = document.querySelector('#sHd .hdks');
    return { txt: k ? (k.textContent || '').replace(/\s+/g, ' ') : '(칸이 없음)', rep: !!document.querySelector('#sHd iframe.hdrep') };
  });
  await pg.waitForTimeout(200);
  is(!cov0.rep, '아무것도 안 적혔으면 보고서 표지를 <안 띄운다> — 띄우면 「0개 → 0개」 가 그려진다 (1번)');
  is(/아직 안 적음/.test(cov0.txt) && !/\b0\s*[건개]/.test(cov0.txt),
     '안 적힌 것은 <「아직 안 적음」> 이다 — 「0건」이라 적으면 「없다」는 뜻이 된다 (1번) · 「' + cov0.txt.slice(0, 52) + '」');

  head('[12] 못 센 돈을 <0원>이라 적지 않는다 — 모름은 모름이라고 말한다');
  const money = await pg.evaluate(() => {
    function run(mode) {
      localStorage.clear(); doSample();
      if (mode === 'one') S.before[1].years = '';
      if (mode === 'none') { S.before.forEach(function (p) { p.years = ''; }); S.after.forEach(function (p) { p.years = ''; }); }
      save(); S.deck = true; S.mode = 'show'; render();
      var P = premCalc();
      var box = [].slice.call(document.querySelectorAll('#s2 .pbox'));
      return { leftB: P.leftB, totB: P.totB, monB: P.monB, noTerm: P.noTermB + P.noTermA,
               unk: box.filter(function (x) { return x.className.indexOf('unk') >= 0; }).length,
               /* <b>모름 칸의 글자만</b> 본다. 다른 칸의 「129,900원」에도
                  「0원」이 들어 있어, 통째로 훑으면 헛것을 잡는다 (8번). */
               unkTxt: box.filter(function (x) { return x.className.indexOf('unk') >= 0; })
                 .map(function (x) { return (x.textContent || '').replace(/\s+/g, ' '); }).join(' | '),
               txt: box.map(function (x) { return (x.textContent || '').replace(/\s+/g, ' '); }).join(' | '),
               save: !!document.getElementById('sSave') };
    }
    return { ok: run(''), one: run('one'), none: run('none') };
  });
  is(money.ok.leftB > 0 && money.ok.totB > 0,
     '납입기간이 적혀 있으면 「앞으로 낼 돈」 ' + money.ok.leftB + '만원 · 「총 납입」 ' + money.ok.totB + '만원이 <실제로 선다>');
  is(money.none.leftB === null && money.none.totB === null,
     '납입기간이 하나도 없으면 <0 이 아니라 모름(null)>이다 — 지금 ' + money.none.leftB + ' / ' + money.none.totB);
  is(money.none.unk >= 2 && !/\d\s*원/.test(money.none.unkTxt) && /—/.test(money.none.unkTxt),
     '그때 그 칸에 <숫자 대신 —>을 세운다 — 모름 칸 ' + money.none.unk + '개' +
       (/\d\s*원/.test(money.none.unkTxt) ? ' (그런데 금액이 찍혀 있다!)' : ''));
  is(/납입기간/.test(money.none.txt) && /적어 주시면/.test(money.none.txt),
     '<무엇을 채우면 되는지> 그 자리에 적는다 — 「가입 시기와 납입기간을 적어 주시면…」');
  is(money.none.save === false,
     '값이 없으면 「이 돈이 무엇이 되는가」 장을 <안 세운다> — 0 으로 세우면 거짓말이 된다');
  is(money.one.leftB > 0 && money.one.noTerm > 0 && /빼고/.test(money.one.txt),
     '한 건만 빠지면 값은 주되 <「N건 빼고」>라고 적는다 (' + money.one.noTerm + '건)');

  /* ── [12-1] 가족에게 남는 것 — <b>안심의 근거는 나눗셈 하나</b> ──────
     「가족은 걱정 안 하셔도 됩니다」를 말로만 하면 아무것도 아니다.
     남는 목돈 ÷ 월 생활비 = 몇 달을 사는가. 그 값이 <b>화면의 두 숫자에서
     나온 것</b>인지, 모자랄 때 <b>모자란다고</b> 적는지, 값이 없으면
     <b>장을 안 세우는지</b>를 본다.                                    */
  head('[12-1] 가족에게 남는 것 — 근거가 화면의 두 숫자에서 나온다');
  const fam = await pg.evaluate(() => {
    function run(mut) {
      /* 앞 판이 남지 않게 <b>완전히</b> 비우고 시작한다 — doSample 만으로는
         who 같은 칸이 그대로 남아 다음 판을 오염시킨다. */
      localStorage.clear(); S = blank(); save(); doSample();
      if (mut) mut();
      save(); S.deck = true; S.mode = 'show'; render();
      var el = document.getElementById('sFam');
      /* 무대에서는 지금 장만 보인다 — 재려면 잠깐 세운다 */
      var wasCls = el ? el.className : ''; if (el) el.classList.add('cur');
      var C = calc(), L = lifeCalc(C), g = null, i;
      for (i = 0; i < STD.length; i++) if (STD[i].mid === '사망 · 장해') g = STD[i];
      var a = 0; g.rows.forEach(function (r) { if (UNIT[r.k] === 'L' && C.a[r.k] !== undefined) a += C.a[r.k]; });
      var yr = el ? document.getElementById('famYr') : null;
      /* 「그냥 나눈 값」이라는 말이 <b>실제로 보이는지</b>까지 본다 —
         접혀 있으면 고객은 그 햇수를 <b>보장된 것</b>으로 듣는다. */
      var cav = el ? el.querySelector('.fam u') : null;
      var out = { has: !!el, exp: L.exp, lump: a,
               want: (L.exp > 0) ? Math.floor(Math.floor(a / L.exp) / 12) : null,
               yr: yr ? (yr.textContent || '').replace(/\s+/g, ' ').trim() : '',
               cav: cav ? (cav.textContent || '') : '',
               cavShown: !!(cav && cav.offsetParent !== null),
               txt: el ? (el.textContent || '').replace(/\s+/g, ' ') : '' };
      if (el) el.className = wasCls;
      return out;
    }
    return {
      ok: run(null),
      /* 생활비를 지우면 나눌 수가 없다 — 장을 안 세워야 한다 */
      noExp: run(function () { S.who.expMan = ''; }),
      /* 사망 보장을 크게 깎으면 「모자랍니다」가 나와야 한다 */
      thin: run(function () {
        S.after.forEach(function (p) { ['deathD','deathA','disabD','disabA'].forEach(function (k) { delete p.cov[k]; delete (p.cov2||{})[k]; }); });
        S.before.forEach(function (p) { ['deathD','deathA','disabD','disabA'].forEach(function (k) {
          if (p.cov && p.cov[k] !== undefined) p.cov[k] = 2000; }); });
      })
    };
  });
  is(fam.ok.has, '가족과 생활비가 적혀 있으면 <가족에게 남는 것> 장이 선다');
  is(fam.ok.has && fam.ok.yr.indexOf('→ ' + fam.ok.want + '년') === 0,
     '「몇 년을 지낼 수 있는가」가 <남는 목돈 ÷ 월 생활비>와 같다 — 셈하면 ' +
       fam.ok.want + '년, 화면은 「' + fam.ok.yr + '」');
  is(fam.ok.txt.indexOf('막내가') >= 0 && /독립할 때까지 \d+년/.test(fam.ok.txt),
     '<막내가 독립할 때까지>와 견준다 — 적어 두신 가족에서 가져온다');
  is(fam.ok.cavShown && /이자/.test(fam.ok.cav) && /물가/.test(fam.ok.cav),
     '<이자·물가는 안 셈했다>고 그 숫자 <b>바로 밑에</b>, 발표 화면에서도 보이게 적는다 — ' +
       (fam.ok.cavShown ? ('「' + fam.ok.cav + '」') : '(접혀 있어 고객은 못 본다)'));
  is(fam.noExp.has === false,
     '월 생활비가 없으면 이 장을 <안 세운다> — 나눌 수가 없는데 세우면 지어내는 것이 된다');
  is(fam.thin.has, '사망 보장을 줄여도 이 장은 <그대로 선다> — 모자란 자리를 말해야 하기 때문이다');
  is(fam.thin.has && /빕니다/.test(fam.thin.txt) && !/덮습니다/.test(fam.thin.txt),
     '덮지 못하면 <「N년이 빕니다」>라고만 적는다 — 좋은 쪽만 적으면 그 일이 왔을 때 무너진다');

  /* ── [12-2] <b>마지막 장</b>이 무엇인가 ──────────────────────────────
     고객이 <b>맨 마지막에 보는 것</b>이 면책 잔글이면, 발표가 「그래서
     어떻게 하시겠습니까」로 안 끝나고 <b>주의사항으로</b> 끝난다.
     마지막은 클로징이어야 하고, 거기에는 <b>오늘 정하면 얼마인지</b>와
     <b>「심사 결과에 따릅니다」</b>가 같이 있어야 한다 (2번).           */
  head('[12-2] 마지막 장이 <클로징>이다 — 면책으로 끝나지 않는다');
  const last = await pg.evaluate(() => {
    localStorage.clear(); S = blank(); save(); doSample();
    S.deck = true; S.mode = 'show'; render();
    var L = [].slice.call(document.querySelectorAll('#app .show > section'));
    var el = L[L.length - 1], was = el.className; el.classList.add('cur');
    var t = (el.textContent || '').replace(/\s+/g, ' ');
    el.className = was;
    return { id: el.id, ids: L.map(function (x) { return x.id; }).slice(-3), txt: t };
  });
  is(last.id === 'sClose',
     '마지막 장이 <클로징>이다 — 지금 ' + last.ids.join(' → '));
  is(/오늘 정하시면/.test(last.txt) && /매달/.test(last.txt),
     '거기에 <오늘 정하면 매달 얼마인지>가 숫자로 적혀 있다');
  is(/심사 결과에 따릅니다/.test(last.txt),
     '<「보험료·보장은 심사 결과에 따릅니다」>를 빼지 않는다 (2번)');
  is(/앞으로 이렇게 봐 드리겠습니다/.test(last.txt),
     '보험에서 끝내지 않는다 — <앞으로의 재무관리>까지 적는다');

  head('[13] 조용한가');
  is(errs.length === 0, errs.length ? ('콘솔 에러 — ' + errs.join(' / ')) : '콘솔에 에러가 없다');

  console.log('\n──────────────────────────────');
  console.log(bad ? ('✗ ' + bad + '가지 빨간불') :
    '보여주기 슬라이드 점검 통과 — 한 장씩 넘어가고, 인쇄는 전부 나옵니다.');
  await br.close(); srv.close();
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); srv.close(); process.exit(1); });
